// Checks for the published tool (src/formwork-app.js). Run: node tests/app-engine.cjs
const assert = require('node:assert/strict');
const F = require('./app-harness.cjs')();
let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; };
const near = (a, b, m, tol = 1e-6) => { assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${m}: ${a} vs ${b}`); n++; };
const demo = F.demo(), S = demo.settings;
const byId = (id) => JSON.parse(JSON.stringify(demo.cases.find((c) => c.id === id)));
const check = (r, id) => r.steps.flatMap((s) => s.checks).find((c) => c.id === id);

// 1. 材料庫：所有內建型鋼滿足 I ≤ A(h/2)²、Z ≤ 2I/h；支撐 r = √(I/A)
for (const m of F.materials.members) ok(!F.sectionCheck(m, ''), `section ${m.presetId}`);
for (const p of F.materials.props) near(p.r, Math.sqrt(p.I / p.A), `r of ${p.presetId}`, 2e-3);
ok(!F.materials.members.some((m) => m.presetId === 'steel-c60x60x23'), 'C60x60 preset removed');
const c60 = F.member('steel-c60x60x23');
ok(c60.presetId === 'steel-c60x30x23-v' && c60.A === 2.872 && c60.I === 15.6 && c60.Z === 5.2, 'C60 alias -> JIS C60x30x10x2.3 strong axis');
ok(F.sectionCheck({ kind: 'steel', name: 'bad', h: 6, A: 2.5484, I: 25.308, Z: 6.173 }, 'x'), 'inconsistent section detected');

// 舊存檔轉換（保留並排支數）
const old = byId('demo-wall-45');
old.waler = { presetId: 'steel-c60x60x23', name: '鐵貫材 C60×60×2.3mm', kind: 'steel', b: 6, h: 6, A: 2.5484, I: 25.308, Z: 6.173, E: 2.1e6, Fb: 1500, Fv: 1000, count: 2 };
const proj = F.normalize({ version: 1, settings: S, cases: [old] });
const w = proj.cases[0].waler;
ok(w.presetId === 'steel-c60x30x23-v' && w.I === 15.6 && w.count === 2, 'saved C60 migrated');
ok(!F.wall(proj.cases[0], S).warnings.some((x) => x.includes('斷面性質不合理')), 'no section warning after migration');

// 2. 支柱淨高 > 350 cm：自動繫條分段 L = 200 cm；手動輸入優先；≤ 350 不變
let slab = byId('demo-slab-1f-20');
let r = F.slab(slab, S);
ok(r.meta.propNetH === 415 && r.meta.propL === 200, 'slab auto tie segment');
near(check(r, 'prop-buckling').limit * 1000, F.buckling({ K: 1, L: 200, r: 1.636, A: 3.48, E: 2.1e6, Fy: 2500 }).allowableLoadKg, 'slab Fa*A at L=200');
ok(r.steps.at(-1).notes.some((x) => x.includes('L = 200 cm')), 'tie note in report');
r = F.slab({ ...slab, bracedLengthOverride: 150 }, S);
ok(r.meta.propL === 150, 'override wins');
r = F.slab({ ...slab, floorHeight: 380 }, S);
ok(r.meta.propL === 345 && r.meta.propNetH === 345, 'no ties when <= 350');
let beam = byId('demo-beam-1f-60x90');
r = F.beam({ ...beam, floorHeight: 470 }, S);
ok(r.meta.propNetH === 365 && r.meta.propL === 200, 'beam auto tie segment');
r = F.beam(beam, S);
ok(r.meta.propL === 345 && r.warnings.some((x) => x.includes('超過 AISC 建議上限 200')), 'beam 345 cm unchanged (lambda>200 still only warned)');

// 5. 樑底貫材跨距扣除量
ok(check(r, 'bending') && r.meta.strCalcSpan === 55, 'default deduction 5');
r = F.beam({ ...beam, stringerSpanDeduct: 0 }, S);
ok(r.meta.strCalcSpan === 60, 'deduction 0 -> L = B');
r = F.beam({ ...beam, stringerSpanDeduct: 10, propRows: 3 }, S);
ok(r.meta.strCalcSpan === 25, '3 props: (B-10)/2');
r = F.beam({ ...beam, stringerSpanDeduct: 5, propRows: 4 }, S);
near(r.meta.strCalcSpan, 55 / 3, '4 props: (B-5)/3');

// 4. 柱：有／無穿柱拉桿
const col = byId('demo-col-34');
r = F.column(col, S);
near(r.meta.tieTension, 0.6204 * 40 * 50, 'through tie T unchanged');
r = F.column({ ...col, throughTie: false, columnWidth: 60 }, S);
const wb = check(r, 'bending');
const L = 60 + 2 * (1.5 + 9), wl = 0.6204 * 40;
near(r.steps[2].checks.find((c) => c.id === 'bending').value, (wl * L * L / 8) / 121.5, 'no through tie: simple span waler');
near(r.meta.tieTension, 0.6204 * 40 * 60 / 2, 'no through tie: T = p s B / 2');
ok(r.steps[2].spanInfo.includes('無穿柱拉桿'), 'span info text');
ok(F.wall({ ...byId('demo-wall-45'), throughTie: false }, S).meta.tieTension === 0.3525 * 40 * 45, 'wall ignores throughTie');

// 8. 柱牆襯板撓度檢核開關
const ids = (r) => r.steps[0].checks.map((c) => c.id);
ok(ids(F.column(col, S)).join() === 'bending,shear,deflection-abs', 'default plywood checks unchanged');
ok(ids(F.column({ ...col, plyCheckL240: true }, S)).includes('deflection-rel'), 'L/240 toggle on');
ok(!F.column({ ...col, plyCheckL240: true }, S).allOk, 'column 3.4 plywood fails L/240 (0.160 > 0.104)');
ok(!ids(F.wall({ ...byId('demo-wall-45'), plyCheckAbs: false }, S)).includes('deflection-abs'), '0.3 cm toggle off');

// 3. 剪應力公式切換
const sv = check(F.beam(beam, S), 'shear').value;
near(check(F.beam(beam, { ...S, shearFormula: 'rectangular' }), 'shear').value, 1.5 * sv, '1.5V/A toggle');

console.log(`${n} checks passed`);
