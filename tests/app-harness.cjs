// Loads src/formwork-app.js in Node without a DOM and exposes its calculation functions.
const fs = require('fs'), vm = require('vm'), path = require('path');
module.exports = function load() {
  let src = fs.readFileSync(path.join(__dirname, '../src/formwork-app.js'), 'utf8');
  const tail = /document\.readyState === "loading"[\s\S]*?: oo\(\);\s*\}\)\(\);\s*$/;
  if (!tail.test(src)) throw new Error('bootstrap tail not found');
  src = src.replace(tail, `globalThis.__FW = { slab: oe, beam: Jt, frame: ts, column: Qe, wall: es, demo: ys, settings: de, normalize: As, newCase: vs, pressure: Ke, buckling: Ne, materials: { plywoods: At, members: kt, props: Rt, frames: us, ties: ms }, sectionCheck: bo, member: at, tie: qt };\n})();`);
  const ctx = { console, Math, JSON, Date, Number, String, Array, Object, Set, Map, URL: { createObjectURL() {} }, Blob: function () {} };
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  return ctx.__FW;
};
