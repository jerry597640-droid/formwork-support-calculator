var $n = Object.defineProperty;
var vn = (At, kt, Rt) =>
  kt in At
    ? $n(At, kt, { enumerable: !0, configurable: !0, writable: !0, value: Rt })
    : (At[kt] = Rt);
var _ = (At, kt, Rt) => vn(At, typeof kt != "symbol" ? kt + "" : kt, Rt);
(function () {
  "use strict";
  const At = [
      {
        presetId: "ply-15",
        name: "五分版 (15mm)",
        thickness: 1.5,
        E: 7e4,
        Fb: 150,
        Fv: 12,
      },
      {
        presetId: "ply-18",
        name: "六分版 (18mm)",
        thickness: 1.8,
        E: 7e4,
        Fb: 150,
        Fv: 12,
      },
      {
        presetId: "ply-15-160",
        name: "五分版 (15mm, Fb=160)",
        thickness: 1.5,
        E: 7e4,
        Fb: 160,
        Fv: 12,
      },
      {
        presetId: "ply-18-film",
        name: "清水覆膜合板 (18mm, 高強)",
        thickness: 1.8,
        E: 85e3,
        Fb: 180,
        Fv: 15,
      },
    ],
    kt = [
      {
        presetId: "wood-90x45",
        name: "角材 9cm×4.5cm (平放)",
        kind: "wood",
        b: 9,
        h: 4.5,
        E: 7e4,
        Fb: 150,
        Fv: 12,
        count: 1,
      },
      {
        presetId: "wood-45x90",
        name: "角材 4.5cm×9cm (立放)",
        kind: "wood",
        b: 4.5,
        h: 9,
        E: 7e4,
        Fb: 150,
        Fv: 12,
        count: 1,
      },
      {
        presetId: "wood-60x60",
        name: "角材 6cm×6cm",
        kind: "wood",
        b: 6,
        h: 6,
        E: 7e4,
        Fb: 150,
        Fv: 12,
        count: 1,
      },
      {
        presetId: "wood-65x95",
        name: "角材 6.5cm×9.5cm",
        kind: "wood",
        b: 6.5,
        h: 9.5,
        E: 7e4,
        Fb: 150,
        Fv: 12,
        count: 1,
      },
      {
        presetId: "wood-45x45",
        name: "角材 4.5cm×4.5cm",
        kind: "wood",
        b: 4.5,
        h: 4.5,
        E: 7e4,
        Fb: 150,
        Fv: 12,
        count: 1,
      },
      {
        presetId: "wood-105x105",
        name: "角材 10.5cm×10.5cm",
        kind: "wood",
        b: 10.5,
        h: 10.5,
        E: 7e4,
        Fb: 150,
        Fv: 12,
        count: 1,
      },
      {
        presetId: "steel-c60x30x23",
        name: "輕量型鋼 C60×30×10×2.3 (平放·弱軸)",
        kind: "steel",
        b: 6,
        h: 3,
        A: 2.872,
        I: 3.32,
        Z: 1.71,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "steel-c60x30x23-v",
        name: "輕量型鋼 C60×30×10×2.3 (直立·強軸)",
        kind: "steel",
        b: 3,
        h: 6,
        A: 2.872,
        I: 15.6,
        Z: 5.2,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "steel-c75x45x23",
        name: "輕量型鋼 C75×45×15×2.3 (平放·弱軸)",
        kind: "steel",
        b: 7.5,
        h: 4.5,
        A: 4.137,
        I: 11.8,
        Z: 4.24,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "steel-c75x45x23-v",
        name: "輕量型鋼 C75×45×15×2.3 (直立·強軸)",
        kind: "steel",
        b: 4.5,
        h: 7.5,
        A: 4.137,
        I: 37.1,
        Z: 9.9,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "steel-c100x50x23",
        name: "輕量型鋼 C100×50×20×2.3 (平放·弱軸)",
        kind: "steel",
        b: 10,
        h: 5,
        A: 5.172,
        I: 19,
        Z: 6.06,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "steel-c100x50x23-v",
        name: "輕量型鋼 C100×50×20×2.3 (直立·強軸)",
        kind: "steel",
        b: 5,
        h: 10,
        A: 5.172,
        I: 80.7,
        Z: 16.1,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "steel-c70x40x23",
        name: "輕量型鋼 C70×40×2.3mm（側模角材）",
        kind: "steel",
        b: 4,
        h: 7,
        A: 3.98,
        I: 29.2,
        Z: 6.58,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "pipe-48.6x2.3",
        name: "圓管 φ48.6×2.3mm",
        kind: "steel",
        b: 4.86,
        h: 4.86,
        A: 3.344,
        I: 8.982,
        Z: 3.696,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "pipe-60x2.3",
        name: "圓管 φ60×2.3mm",
        kind: "steel",
        b: 6,
        h: 6,
        A: 4.167,
        I: 17.369,
        Z: 5.79,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-100x50",
        name: "H型鋼 H100×50×5×7",
        kind: "steel",
        b: 5,
        h: 10,
        A: 11.85,
        I: 187,
        Z: 37.5,
        Aw: 4.3,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-100x100",
        name: "H型鋼 H100×100×6×8",
        kind: "steel",
        b: 10,
        h: 10,
        A: 21.59,
        I: 378,
        Z: 75.6,
        Aw: 5.04,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-125x60",
        name: "H型鋼 H125×60×6×8",
        kind: "steel",
        b: 6,
        h: 12.5,
        A: 16.69,
        I: 409,
        Z: 65.5,
        Aw: 6.54,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-125x125",
        name: "H型鋼 H125×125×6.5×9",
        kind: "steel",
        b: 12.5,
        h: 12.5,
        A: 30,
        I: 839,
        Z: 134.3,
        Aw: 6.96,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-150x75",
        name: "H型鋼 H150×75×5×7",
        kind: "steel",
        b: 7.5,
        h: 15,
        A: 17.85,
        I: 666,
        Z: 88.8,
        Aw: 6.8,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-148x100",
        name: "H型鋼 H148×100×6×9",
        kind: "steel",
        b: 10,
        h: 14.8,
        A: 26.84,
        I: 1021,
        Z: 138,
        Aw: 7.8,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-150x150",
        name: "H型鋼 H150×150×7×10",
        kind: "steel",
        b: 15,
        h: 15,
        A: 39.65,
        I: 1623,
        Z: 216.3,
        Aw: 9.1,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-175x90",
        name: "H型鋼 H175×90×5×8",
        kind: "steel",
        b: 9,
        h: 17.5,
        A: 22.9,
        I: 1205,
        Z: 137.8,
        Aw: 7.95,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-175x175",
        name: "H型鋼 H175×175×7.5×11",
        kind: "steel",
        b: 17.5,
        h: 17.5,
        A: 51.43,
        I: 2895,
        Z: 330.9,
        Aw: 11.47,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-200x100",
        name: "H型鋼 H200×100×5.5×8",
        kind: "steel",
        b: 10,
        h: 20,
        A: 26.67,
        I: 1806,
        Z: 180.6,
        Aw: 10.12,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-194x150",
        name: "H型鋼 H194×150×6×9",
        kind: "steel",
        b: 15,
        h: 19.4,
        A: 39.01,
        I: 2690,
        Z: 277.3,
        Aw: 10.56,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-200x200",
        name: "H型鋼 H200×200×8×12",
        kind: "steel",
        b: 20,
        h: 20,
        A: 63.53,
        I: 4716,
        Z: 471.6,
        Aw: 14.08,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-250x125",
        name: "H型鋼 H250×125×6×9",
        kind: "steel",
        b: 12.5,
        h: 25,
        A: 36.97,
        I: 3965,
        Z: 317.2,
        Aw: 13.92,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-250x250",
        name: "H型鋼 H250×250×9×14",
        kind: "steel",
        b: 25,
        h: 25,
        A: 92.18,
        I: 10832,
        Z: 866.6,
        Aw: 19.98,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
      {
        presetId: "h-300x150",
        name: "H型鋼 H300×150×6.5×9",
        kind: "steel",
        b: 15,
        h: 30,
        A: 46.78,
        I: 7209,
        Z: 480.6,
        Aw: 18.33,
        E: 21e5,
        Fb: 1500,
        Fv: 1e3,
        count: 1,
      },
    ],
    Rt = [
      {
        presetId: "prop-stk400-48",
        name: "標準鋼管支撐 (STK400 φ60/φ48.6×2.3)",
        description: "外管φ60mm，內管φ48mm(厚度2.3mm) 材質(STK400)",
        A: 3.48,
        I: 9.319,
        Z: 3.83,
        r: 1.636,
        E: 21e5,
        Fy: 2500,
        K: 1,
        testLoadKg: 2928,
        testSafetyFactor: 2,
      },
      {
        presetId: "prop-heavy-60x30",
        name: "重型鋼管支撐 (φ60×3.0mm STK400)",
        description: "外管φ76mm，內管φ60mm(厚度3.0mm) 材質(STK400)",
        A: 5.369,
        I: 21.867,
        Z: 7.289,
        r: 2.018,
        E: 21e5,
        Fy: 2500,
        K: 1,
        testLoadKg: 4200,
        testSafetyFactor: 2,
      },
      {
        presetId: "prop-super-76x32",
        name: "特重型支撐支柱 (φ76.3×3.2mm STK400)",
        description: "外管φ89.1mm，內管φ76.3mm(厚度3.2mm) 材質(STK400)",
        A: 7.349,
        I: 49.88,
        Z: 13.07,
        r: 2.605,
        E: 21e5,
        Fy: 2500,
        K: 1,
        testLoadKg: 6e3,
        testSafetyFactor: 2,
      },
    ],
    us = [
      {
        presetId: "frame-std-427",
        name: "標準門型排架 (φ42.7×2.2mm, 寬76.2cm)",
        frameL2: 76.2,
        unbracedLength: 172.5,
        pipeOuterDia: 4.27,
        pipeThickness: 0.22,
        E: 204e4,
        Fy: 2300,
        K: 1,
        layerSelfWeight: 50,
      },
      {
        presetId: "frame-wide-1219",
        name: "寬版門型排架 (φ42.7×2.4mm, 寬121.9cm)",
        frameL2: 121.9,
        unbracedLength: 172.5,
        pipeOuterDia: 4.27,
        pipeThickness: 0.24,
        E: 21e5,
        Fy: 2400,
        K: 1,
        layerSelfWeight: 55,
      },
      {
        presetId: "frame-system-486",
        name: "系統圓盤支撐架 (φ48.6×3.2mm STK500)",
        frameL2: 120,
        unbracedLength: 150,
        pipeOuterDia: 4.86,
        pipeThickness: 0.32,
        E: 21e5,
        Fy: 3600,
        K: 1,
        layerSelfWeight: 60,
      },
      {
        presetId: "frame-heavy-605",
        name: "重型門型支撐架 (φ60.5×3.2mm STK400)",
        frameL2: 91.4,
        unbracedLength: 170,
        pipeOuterDia: 6.05,
        pipeThickness: 0.32,
        E: 21e5,
        Fy: 2500,
        K: 1,
        layerSelfWeight: 65,
      },
    ],
    ms = [
      {
        presetId: "tie-25",
        name: "螺栓桿2.5分 (W5/16)",
        allowableTensionKg: 1400,
        effectiveAreaMm2: 34.3,
      },
      {
        presetId: "tie-30",
        name: "螺栓桿3分 (W3/8)",
        allowableTensionKg: 2100,
        effectiveAreaMm2: 50.4,
      },
      {
        presetId: "tie-40",
        name: "螺栓桿4分 (W1/2)",
        allowableTensionKg: 2800,
        effectiveAreaMm2: 89.6,
      },
      {
        presetId: "tie-alloy",
        name: "合金隔件 (W3/8)",
        allowableTensionKg: 3500,
        effectiveAreaMm2: 44.2,
      },
      {
        presetId: "tie-rebar3",
        name: "#3鋼筋",
        allowableTensionKg: 1140,
        effectiveAreaMm2: 71.26,
      },
      {
        presetId: "tie-rebar4",
        name: "#4鋼筋",
        allowableTensionKg: 2027,
        effectiveAreaMm2: 126.7,
      },
      {
        presetId: "tie-wire8",
        name: "#8鐵絲 (雙條)",
        allowableTensionKg: 660,
        effectiveAreaMm2: 27.5,
      },
      {
        presetId: "tie-wire10",
        name: "#10鐵絲 (雙條)",
        allowableTensionKg: 434,
        effectiveAreaMm2: 18.1,
      },
      {
        presetId: "tie-wire12",
        name: "#12鐵絲 (雙條)",
        allowableTensionKg: 228,
        effectiveAreaMm2: 12,
      },
    ],
    uo = {
      "steel-c60x30x23": { A: 3.792, I: 5.65, Z: 3.77 },
      "steel-c75x45x23": { A: 5.172, I: 17.6, Z: 7.82 },
      "steel-c100x50x23": { A: 6.552, I: 29, Z: 11.6 },
    };
  // 舊版「鐵貫材 C60×60×2.3mm」(A=2.548, I=25.31, Z=6.173) 數值互相矛盾（I > A·(h/2)²），
  // 經確認實為 JIS G 3350 輕量型鋼 C60×30×10×2.3 直立強軸使用，舊 presetId 一律轉換。
  const PRESET_ALIASES = { "steel-c60x60x23": "steel-c60x30x23-v" };
  function presetAlias(t) {
    return PRESET_ALIASES[t] || t;
  }
  const SRC_PROGRAM_DEFAULT = "程式預設值（未附原始文件），請以核定材料或廠商型錄資料確認";
  function builtinSource(t, e) {
    const s = t || "";
    if (e === "plywood")
      return "合板 E、Fb、Fv 為程式預設值；斷面依 b×h 公式計算。請以合板供應商或核定材料資料確認（含受力方向）";
    if (e === "prop")
      return s === "prop-stk400-48"
        ? "斷面 A、I 對應 φ48.6×2.4 mm 計算值（名稱標示 2.3 mm，請以試驗報告確認壁厚）；試驗荷重為程式預設值，請附支撐試驗報告"
        : "斷面與試驗荷重為程式預設值，請附廠商型錄與支撐試驗報告";
    if (e === "frame")
      return "支柱斷面依外徑、壁厚公式計算；E、Fy、單層高為程式預設值，請以廠商型錄確認";
    if (e === "tie")
      return "容許拉力、有效斷面積為程式預設值，請依廠商型錄或試驗報告確認";
    if (s.startsWith("wood-"))
      return "斷面依 b×h 公式計算；E、Fb、Fv 為程式預設值，請依「木構造建築物設計及施工技術規範」與樹種等級確認";
    if (s.startsWith("h-"))
      return "A、I、Z 依 JIS G 3192 H 型鋼斷面表（強軸）；Aw = (H − 2tf)·tw；Fb、Fv 為程式預設容許值";
    if (/^steel-c(60x30|75x45|100x50)/.test(s))
      return "A、I、Z 依 JIS G 3350 輕量型鋼斷面表；Fb、Fv 為程式預設容許值";
    if (s === "pipe-48.6x2.3")
      return "A、I、Z 依 JIS G 3444 STK 鋼管斷面表；Fb、Fv 為程式預設容許值";
    if (s === "pipe-60x2.3")
      return "A、I、Z 依外徑 60 mm、壁厚 2.3 mm 公式計算；Fb、Fv 為程式預設容許值";
    return SRC_PROGRAM_DEFAULT;
  }
  const MAT_COMPARE_KEYS = {
    plywood: ["thickness", "E", "Fb", "Fv"],
    member: ["b", "h", "A", "I", "Z", "Aw", "E", "Fb", "Fv"],
    prop: ["A", "I", "r", "E", "Fy", "testLoadKg", "testSafetyFactor"],
    tie: ["allowableTensionKg", "effectiveAreaMm2"],
  };
  function materialSource(t, e) {
    if (!t) return "";
    const s = presetAlias(t.presetId || ""),
      o = { plywood: He, member: ze, prop: Oe, tie: De }[e],
      n = o ? o().find((i) => i.presetId === s) : void 0;
    if (!n)
      return t.source
        ? `${t.source}（使用者自訂）`
        : "使用者輸入／自訂材料（未註明來源），請於計算書附資料依據";
    const a = (MAT_COMPARE_KEYS[e] || []).some(
      (i) => n[i] !== void 0 && Number(n[i]) !== Number(t[i]),
    );
    return (
      (s.startsWith("custom-")
        ? n.source || "使用者自訂（未註明來源）"
        : builtinSource(s, e)) +
      (a ? "；本案已修改部分數值，修改值請另附依據" : "")
    );
  }
  function hs(t) {
    return t.startsWith("custom-")
      ? "★ 自訂常用材料"
      : t.startsWith("wood-")
        ? "木材角材"
        : t.startsWith("h-")
          ? "H 型鋼（強軸）"
          : t.startsWith("pipe-")
            ? "鋼管"
            : "輕量型鋼／鐵貫材";
  }
  function ct(t) {
    return JSON.parse(JSON.stringify(t));
  }
  const gs = "formwork_calculator_custom_materials_v1";
  let Ce = null;
  function bs() {
    return (
      typeof window != "undefined" && typeof window.localStorage != "undefined"
    );
  }
  function Pe() {
    return { plywoods: [], members: [], props: [], ties: [], frames: [] };
  }
  function Ct() {
    try {
      if (!bs()) return Ce ? ct(Ce) : Pe();
      const t = window.localStorage.getItem(gs);
      if (!t) return Pe();
      const e = JSON.parse(t);
      return {
        plywoods: Array.isArray(e.plywoods) ? e.plywoods : [],
        members: Array.isArray(e.members) ? e.members : [],
        props: Array.isArray(e.props) ? e.props : [],
        ties: Array.isArray(e.ties) ? e.ties : [],
        frames: Array.isArray(e.frames) ? e.frames : [],
      };
    } catch {
      return Pe();
    }
  }
  function fs(t) {
    try {
      if (!bs()) {
        Ce = ct(t);
        return;
      }
      window.localStorage.setItem(gs, JSON.stringify(t));
    } catch {}
  }
  function He() {
    return [...At, ...Ct().plywoods];
  }
  function ze() {
    return [...kt, ...Ct().members];
  }
  function Oe() {
    return [...Rt, ...Ct().props];
  }
  function De() {
    return [...ms, ...Ct().ties];
  }
  function le() {
    return [...us, ...Ct().frames];
  }
  function at(t) {
    var s;
    const e = ze();
    t = presetAlias(t);
    return ct((s = e.find((o) => o.presetId === t)) != null ? s : kt[0]);
  }
  function Pt(t) {
    var s;
    const e = He();
    return ct((s = e.find((o) => o.presetId === t)) != null ? s : At[0]);
  }
  function ce(t) {
    var s;
    const e = Oe();
    return ct((s = e.find((o) => o.presetId === t)) != null ? s : Rt[0]);
  }
  function qt(t) {
    var s;
    const e = De();
    return ct((s = e.find((o) => o.presetId === t)) != null ? s : ms[0]);
  }
  function Be(t) {
    var s;
    const e = le();
    return ct((s = e.find((o) => o.presetId === t)) != null ? s : us[0]);
  }
  let mo = 1;
  function Ht(t) {
    return `${t}-${Date.now().toString(36)}-${mo++}`;
  }
  function de() {
    const t = new Date();
    return {
      projectName: "-新中市南屯區楓溪段集合住宅新建工程-",
      reportTitle: "模板支撐應力計算書",
      date: `${t.getFullYear()}年${t.getMonth() + 1}月${t.getDate()}日`,
      designer: "",
      reviewer: "",
      shearFormula: "average",
      concreteUnitWeight: 2.4,
      lateralConcreteUnitWeight: 2350,
      liveLoad: 0.15,
      impactLoad: 0.15,
      targetMaxRatio: 0.88,
    };
  }
  function $s(t) {
    return {
      enabled: !1,
      member: at("wood-45x90"),
      spacing: 60,
      spanAdd: 1.5,
      ...t,
    };
  }
  function pe(t) {
    return {
      id: Ht("slab"),
      type: "slab",
      title: "1F 20cm 樓版模板檢核",
      slabThickness: 20,
      floorHeight: 450,
      bracedLengthOverride: 0,
      plywood: Pt("ply-15"),
      plywoodSpanAdd: 2,
      joist: at("wood-90x45"),
      joistSpacing: 35,
      joistSpanAdd: 1.5,
      stringer: at("wood-45x90"),
      stringerSpacing: 80,
      stringerSpanAdd: 1.5,
      prop: ce("prop-stk400-48"),
      propSpacing: 80,
      secondary: $s(),
      ...t,
    };
  }
  function Re(t) {
    const e = at("wood-45x90");
    return (
      (e.count = 2),
      {
        enabled: !1,
        pressureHeight: "full",
        useWaler: !0,
        checkWaler: !1,
        walerTieSpacing: 50,
        plywood: Pt("ply-15"),
        joist: at("steel-c70x40x23"),
        joistSpacing: 40,
        tieSpacing: 90,
        waler: e,
        tie: qt("tie-25"),
        ...t,
      }
    );
  }
  function ue(t) {
    return {
      id: Ht("beam"),
      type: "beam",
      title: "1F 樑寬 60cm × 樑深 80~90cm 模板檢核",
      beamWidth: 60,
      beamDepth: 90,
      slabThickness: 20,
      floorHeight: 450,
      bracedLengthOverride: 0,
      plywood: Pt("ply-15"),
      plywoodSpanAdd: 1.5,
      joist: at("wood-90x45"),
      joistCount: 3,
      joistSpanAdd: 2,
      stringer: at("wood-45x90"),
      stringerSpacing: 70,
      stringerSpanOverride: 0,
      stringerSpanDeduct: 5,
      prop: ce("prop-stk400-48"),
      propRows: 2,
      propSpacing: 70,
      sideForm: Re(),
      ...t,
    };
  }
  function me(t) {
    return {
      id: Ht("frame"),
      type: "frame",
      title: "2F (A棟) 20cm 樓版下層支撐排架分析",
      presetId: "frame-std-427",
      targetType: "slab",
      concreteDepth: 20,
      layers: 2,
      layerSelfWeight: 50,
      frameL1: 90,
      frameL2: 76.2,
      loadDivisor: 1,
      unbracedLength: 172.5,
      pipeOuterDia: 4.27,
      pipeThickness: 0.22,
      E: 204e4,
      Fy: 2300,
      K: 1,
      ...t,
    };
  }
  function he(t) {
    const e = at("wood-45x90");
    return (
      (e.count = 2),
      {
        id: Ht("col"),
        type: "column",
        title: "柱高 4.5m 模板承載分析及配置",
        height: 4.5,
        pouringRate: 9,
        upperZoneHeight: 2.25,
        plywood: Pt("ply-15"),
        joist: at("wood-45x90"),
        joistSpacing: 20,
        waler: e,
        walerSpacing: 35,
        walerUpperSpacing: 50,
        tie: qt("tie-25"),
        tieSpacing: 45,
        bottomOffset: 17.5,
        throughTie: !0,
        columnWidth: 60,
        plyCheckAbs: !0,
        plyCheckL240: !1,
        ...t,
      }
    );
  }
  function We(t) {
    return {
      id: Ht("wall"),
      type: "wall",
      title: "牆高 4.5m 模板承載分析及配置",
      height: 4.5,
      pouringRate: 9,
      upperZoneHeight: 1.5,
      plywood: Pt("ply-15"),
      joist: at("wood-45x90"),
      joistSpacing: 25,
      waler: at("steel-c60x30x23-v"),
      walerSpacing: 40,
      walerUpperSpacing: 45,
      tie: qt("tie-25"),
      tieSpacing: 45,
      bottomOffset: 20,
      plyCheckAbs: !0,
      plyCheckL240: !1,
      ...t,
    };
  }
  function vs(t) {
    switch (t) {
      case "slab":
        return pe({ title: "新樓版模板檢核 (20cm)" });
      case "beam":
        return ue({
          title: "新樑模板檢核 (50×70cm)",
          beamWidth: 50,
          beamDepth: 70,
        });
      case "frame":
        return me({ title: "新下層支撐排架分析" });
      case "column":
        return he({
          title: "新柱模板承載分析 (3.4m)",
          height: 3.4,
          upperZoneHeight: 1.7,
          joistSpacing: 25,
          walerSpacing: 40,
          tieSpacing: 50,
          bottomOffset: 20,
        });
      case "wall":
        return We({
          title: "新牆模板承載分析 (3.4m)",
          height: 3.4,
          upperZoneHeight: 1.5,
        });
    }
  }
  function ys() {
    const t = de();
    t.date = "2026年11月22日";
    const e = at("wood-45x90");
    return (
      (e.count = 2),
      {
        version: 1,
        settings: t,
        cases: [
          pe({
            id: "demo-slab-1f-20",
            title: "1F 20cm 樓版模板檢核",
            slabThickness: 20,
            floorHeight: 450,
            joistSpacing: 35,
            stringerSpacing: 80,
            propSpacing: 80,
          }),
          pe({
            id: "demo-slab-1f-25",
            title: "1F 25cm 樓版模板檢核",
            slabThickness: 25,
            floorHeight: 450,
            joistSpacing: 35,
            stringerSpacing: 75,
            propSpacing: 75,
          }),
          me({
            id: "demo-frame-2f-slab",
            title: "2F (A棟) 20cm 樓版下層支撐排架分析",
            targetType: "slab",
            concreteDepth: 20,
            layers: 2,
            loadDivisor: 1,
          }),
          ue({
            id: "demo-beam-1f-60x90",
            title: "1F 樑寬 60cm × 樑深 80~90cm 模板檢核",
            beamWidth: 60,
            beamDepth: 90,
            floorHeight: 450,
            joistCount: 3,
            stringerSpacing: 70,
            propRows: 2,
            propSpacing: 70,
          }),
          ue({
            id: "demo-beam-2f-70x100",
            title: "2F 樑寬 70cm × 樑深 100cm 模板檢核",
            beamWidth: 70,
            beamDepth: 100,
            floorHeight: 420,
            joistCount: 3,
            stringerSpacing: 55,
            propRows: 2,
            propSpacing: 55,
          }),
          me({
            id: "demo-frame-2f-beam",
            title: "2F (A棟) 樑寬 50cm × 樑深 70cm 下層支撐排架",
            targetType: "beam",
            concreteDepth: 70,
            layers: 2,
            loadDivisor: 2,
          }),
          he({
            id: "demo-col-34",
            title: "柱高 3.4m (含以下) 模板承載分析及配置",
            height: 3.4,
            upperZoneHeight: 1.7,
            joistSpacing: 25,
            waler: e,
            walerSpacing: 40,
            walerUpperSpacing: 50,
            tieSpacing: 50,
            bottomOffset: 20,
          }),
          he({
            id: "demo-col-45",
            title: "柱高 4.5m 模板承載分析及配置",
            height: 4.5,
            upperZoneHeight: 2.25,
            joistSpacing: 20,
            walerSpacing: 35,
            walerUpperSpacing: 50,
            tieSpacing: 45,
            bottomOffset: 17.5,
          }),
          We({
            id: "demo-wall-45",
            title: "牆高 4.5m 模板承載分析及配置",
            height: 4.5,
            upperZoneHeight: 1.5,
            joistSpacing: 25,
            walerSpacing: 40,
            walerUpperSpacing: 45,
            tieSpacing: 45,
            bottomOffset: 20,
          }),
        ],
      }
    );
  }
  function ho() {
    const t = de();
    return (
      (t.projectName = "新工程專案名稱"),
      { version: 1, settings: t, cases: [] }
    );
  }
  function go(t, e = 2) {
    const s = Math.pow(10, e);
    return Math.round((t + Number.EPSILON) * s) / s;
  }
  function l(t, e = 2) {
    if (!Number.isFinite(t)) return "0";
    const s = go(t, e);
    return Number(s.toFixed(e)).toString();
  }
  function St(t) {
    const e = Math.max(1, Math.round(t.count || 1)),
      s = t.kind === "steel" && t.A ? t.A : t.b * t.h,
      o = t.kind === "steel" && t.I ? t.I : (t.b * Math.pow(t.h, 3)) / 12,
      n = t.kind === "steel" && t.Z ? t.Z : (t.b * Math.pow(t.h, 2)) / 6;
    return {
      singleA: s,
      singleI: o,
      singleZ: n,
      A: s * e,
      I: o * e,
      Z: n * e,
      count: e,
      shearA: (t.kind === "steel" && t.Aw ? t.Aw : s) * e,
    };
  }
  function bo(t, e) {
    if (t.kind !== "steel" || !t.A || !t.I || !t.Z || !(t.h > 0)) return null;
    const s = t.h / 2,
      o = t.A * s * s,
      n = t.I / s,
      a = [];
    return (
      t.I > o * 1.005 &&
        a.push(`I = ${l(t.I, 2)} cm⁴ > A·(h/2)² = ${l(o, 2)} cm⁴`),
      t.Z > n * 1.005 && a.push(`Z = ${l(t.Z, 2)} cm³ > 2I/h = ${l(n, 2)} cm³`),
      a.length
        ? `${e}「${t.name}」斷面性質不合理（${a.join("；")}，以受力方向高度 h = ${t.h} cm 判斷），請以廠商型錄核對 A、I、Z 與擺放方向。`
        : null
    );
  }
  function ge(t) {
    return t.map(([e, s]) => bo(e, s)).filter((e) => !!e);
  }
  function dt(t) {
    var z;
    const e = Math.max(t.L, 0.1),
      s = Math.max((z = t.Lshear) != null ? z : e, 0.1),
      o = Math.max(t.A, 1e-6),
      n = Math.max(t.I, 1e-6),
      a = Math.max(t.Z, 1e-6),
      i = Math.max(t.E, 1);
    let r = 0,
      c = "",
      d = "",
      p = 0,
      h = "",
      g = "",
      b = 0,
      u = "",
      f = "";
    t.model === "simple"
      ? ((r = (t.w * e * e) / 8),
        (c = "M = wL² / 8"),
        (d = `(${l(t.w, 3)} × ${l(e, 2)}²) / 8 = ${l(r, 2)} kg-cm`),
        (b = (t.w * s) / 2),
        (u = "V = wL / 2"),
        (f = `${l(t.w, 3)} × ${l(s, 2)} / 2 = ${l(b, 2)} kg`),
        (p = (5 * t.w * Math.pow(e, 4)) / (384 * i * n)),
        (h = "δ = 5wL⁴ / (384EI)"),
        (g = `5 × ${l(t.w, 3)} × ${l(e, 2)}⁴ / (384 × ${i} × ${l(n, 3)}) = ${l(p, 3)} cm`))
      : t.model === "continuous"
        ? ((r = (t.w * e * e) / 10),
          (c = "M = wL² / 10"),
          (d = `(${l(t.w, 3)} × ${l(e, 2)}²) / 10 = ${l(r, 2)} kg-cm`),
          (b = (t.w * s) / 2),
          (u = "V = wL / 2"),
          (f = `${l(t.w, 3)} × ${l(s, 2)} / 2 = ${l(b, 2)} kg`),
          (p = (t.w * Math.pow(e, 4)) / (128 * i * n)),
          (h = "δ = wL⁴ / (128EI)"),
          (g = `${l(t.w, 3)} × ${l(e, 2)}⁴ / (128 × ${i} × ${l(n, 3)}) = ${l(p, 3)} cm`))
        : t.model === "twoSpan"
          ? ((r = (t.w * e * e) / 8),
            (c = "M = wL² / 8（二跨連續，中間支點）"),
            (d = `(${l(t.w, 3)} × ${l(e, 2)}²) / 8 = ${l(r, 2)} kg-cm`),
            (b = (5 * t.w * s) / 8),
            (u = "V = 5wL / 8（二跨連續）"),
            (f = `5 × ${l(t.w, 3)} × ${l(s, 2)} / 8 = ${l(b, 2)} kg`),
            (p = (t.w * Math.pow(e, 4)) / (185 * i * n)),
            (h = "δ = wL⁴ / (185EI)（二跨連續）"),
            (g = `${l(t.w, 3)} × ${l(e, 2)}⁴ / (185 × ${i} × ${l(n, 3)}) = ${l(p, 3)} cm`))
          : t.model === "threeSpan"
            ? ((r = (t.w * e * e) / 10),
              (c = "M = wL² / 10（三跨連續，內支點）"),
              (d = `(${l(t.w, 3)} × ${l(e, 2)}²) / 10 = ${l(r, 2)} kg-cm`),
              (b = 0.6 * t.w * s),
              (u = "V = 0.6wL（三跨連續）"),
              (f = `0.6 × ${l(t.w, 3)} × ${l(s, 2)} = ${l(b, 2)} kg`),
              (p = (t.w * Math.pow(e, 4)) / (145 * i * n)),
              (h = "δ = wL⁴ / (145EI)（三跨連續）"),
              (g = `${l(t.w, 3)} × ${l(e, 2)}⁴ / (145 × ${i} × ${l(n, 3)}) = ${l(p, 3)} cm`))
            : ((r = (t.w * e * e) / 2),
              (c = "M = wL² / 2 (懸臂)"),
              (d = `(${l(t.w, 3)} × ${l(e, 2)}²) / 2 = ${l(r, 2)} kg-cm`),
              (b = t.w * s),
              (u = "V = wL (懸臂最大剪力)"),
              (f = `${l(t.w, 3)} × ${l(s, 2)} = ${l(b, 2)} kg`),
              (p = (t.w * Math.pow(e, 4)) / (8 * i * n)),
              (h = "δ = wL⁴ / (8EI) (懸臂)"),
              (g = `${l(t.w, 3)} × ${l(e, 2)}⁴ / (8 × ${i} × ${l(n, 3)}) = ${l(p, 3)} cm`));
    const m = r / a,
      $ = t.shearFormula === "rectangular" && !t.isSteel,
      y = (($ ? 1.5 : 1) * b) / o,
      w = $
        ? "fv = 1.5V / A"
        : t.isSteel && t.shearFormula === "rectangular"
          ? "fv = V / A（鋼材不適用木構造矩形係數 1.5；精算請依腹板面積 Aw 檢核）"
          : "fv = V / A",
      L = $
        ? `1.5 × ${l(b, 2)} / ${l(o, 3)} = ${l(y, 2)} kg/cm²`
        : `${l(b, 2)} / ${l(o, 3)} = ${l(y, 2)} kg/cm²`,
      k = [
        {
          id: "bending",
          label: "彎曲應力檢核 (Bending Stress)",
          formula: `${c}；fb = M / Z`,
          substitution: `${d}；fb = ${l(r, 2)} / ${l(a, 3)} = ${l(m, 2)} kg/cm²`,
          value: m,
          unit: "kg/cm²",
          limit: t.Fb,
          limitLabel: `Fb = ${l(t.Fb, 1)} kg/cm²`,
          ratio: m / t.Fb,
          ok: m <= t.Fb,
          suggestion:
            m > t.Fb
              ? `請縮小${t.memberLabel}支撐間距、增加並排支數或改用較大斷面。`
              : void 0,
        },
        {
          id: "shear",
          label: "剪應力檢核 (Shear Stress)",
          formula: `${u}；${w}`,
          substitution: `${f}；${L}`,
          value: y,
          unit: "kg/cm²",
          limit: t.Fv,
          limitLabel: `Fv = ${l(t.Fv, 1)} kg/cm²`,
          ratio: y / t.Fv,
          ok: y <= t.Fv,
          suggestion:
            y > t.Fv
              ? `剪應力超限，請縮小${t.memberLabel}支距或增加斷面積（如改雙支並排）。`
              : void 0,
        },
        {
          id: "deflection-abs",
          label: "撓度檢核 (Deflection ≤ 0.3 cm)",
          formula: h,
          substitution: g,
          value: p,
          unit: "cm",
          limit: 0.3,
          limitLabel: "0.30 cm",
          ratio: p / 0.3,
          ok: p <= 0.3,
          suggestion:
            p > 0.3
              ? `變形量超過 0.3 cm，請縮小${t.memberLabel}跨距或提高慣性矩 I。`
              : void 0,
        },
      ],
      x = e / 240;
    t.checkAbs === !1 &&
      k.splice(
        k.findIndex((Z) => Z.id === "deflection-abs"),
        1,
      );
    return (
      t.checkL240 &&
        k.push({
          id: "deflection-rel",
          label: "相對撓度檢核 (Deflection ≤ L/240)",
          formula: "δ ≤ L / 240",
          substitution: `${l(p, 3)} cm vs ${l(e, 2)} / 240 = ${l(x, 3)} cm`,
          value: p,
          unit: "cm",
          limit: x,
          limitLabel: `L/240 = ${l(x, 3)} cm`,
          ratio: p / x,
          ok: p <= x,
          suggestion:
            p > x
              ? `相對撓度超過 L/240，請縮小${t.memberLabel}跨距或加勁斷面。`
              : void 0,
        }),
      {
        M: r,
        fb: m,
        V: b,
        fv: y,
        def: p,
        defLimit:
          t.checkAbs === !1
            ? t.checkL240
              ? x
              : 1 / 0
            : t.checkL240
              ? Math.min(0.3, x)
              : 0.3,
        checks: k,
        allOk: k.every((Z) => Z.ok),
      }
    );
  }
  function Ne(t) {
    const e = Math.max(t.L, 1),
      s = Math.max(t.r, 0.01),
      o = (t.K * e) / s,
      n = Math.sqrt((2 * Math.PI * Math.PI * t.E) / t.Fy),
      a = o / n,
      i = o > n;
    let r = 0,
      c = "";
    if (i)
      ((r = (12 / 23) * ((Math.PI * Math.PI * t.E) / (o * o))),
        (c = "Fa = (12/23) × (π²E) / (KL/r)²"));
    else {
      const p = (1 - (a * a) / 2) * t.Fy,
        h = 5 / 3 + (3 * a) / 8 - Math.pow(a, 3) / 8;
      ((r = p / h), (c = "Fa = (1 - m²/2)Fy / (5/3 + 3m/8 - m³/8)"));
    }
    const d = r * t.A;
    return {
      lambda: o,
      Cc: n,
      m: a,
      isSlender: i,
      Fa: r,
      allowableLoadKg: d,
      allowableLoadTon: d / 1e3,
      formulaText: c,
    };
  }
  function ws(t, e) {
    const s = [];
    return (
      t > 200 &&
        s.push(
          `支柱細長比 KL/r = ${l(t, 1)} 超過 AISC 建議上限 200，建議設置水平繫條並於「水平繫條分段 L」輸入實際分段長度後重新檢核。`,
        ),
      e > 350 &&
        s.push(
          `支柱計算長度 ${l(e, 0)} cm 超過試驗荷重量測長度 350 cm，試驗容許強度僅供參考，應以挫屈檢核為準。`,
        ),
      s
    );
  }
  // 營造安全衛生設施標準：鋼管支柱高度超過 3.5 m 者，每隔 2 m 內設置縱向、橫向水平繫條。
  // 未手動輸入分段長度時，淨高 > 350 cm 自動以繫條分段 L = 200 cm 檢核挫屈。
  const PROP_TIE_TRIGGER = 350,
    PROP_TIE_SEGMENT = 200;
  function propBracedLength(net, override) {
    if (override > 0) return { L: override, mode: "override", ties: 0 };
    if (net > PROP_TIE_TRIGGER)
      return {
        L: PROP_TIE_SEGMENT,
        mode: "auto",
        ties: Math.max(1, Math.ceil(net / PROP_TIE_SEGMENT) - 1),
      };
    return { L: net, mode: "net", ties: 0 };
  }
  function propLengthFormula(net, deductText, info) {
    return info.mode === "override"
      ? `依水平繫條分段輸入值（支柱淨高 ${deductText} = ${l(net, 1)} cm）`
      : info.mode === "auto"
        ? `淨高 ${deductText} = ${l(net, 1)} cm > 350 cm，依規定每 2 m 內設縱橫向水平繫條（約 ${info.ties} 道），分段 L = ${PROP_TIE_SEGMENT} cm`
        : deductText;
  }
  function propTieNote(net, info, label) {
    return info.mode === "auto"
      ? `${label}淨高 ${l(net, 1)} cm 超過 3.5 公尺，依營造安全衛生設施標準須每隔 2 公尺內設置足夠強度之縱向、橫向水平繫條；本計算已依此以繫條分段長 L = ${PROP_TIE_SEGMENT} cm 檢核挫屈，現場須確實設置。`
      : `${label}淨高 ${l(net, 1)} cm 超過 3.5 公尺，依營造安全衛生設施標準須每隔 2 公尺內設置足夠強度之縱向、橫向水平繫條（本計算採使用者輸入之分段長 L）。`;
  }
  function Ke(t) {
    const {
        member: e,
        heightM: s,
        upperEvalHeightM: o,
        W0: n,
        pouringRate: a,
      } = t,
      i = t.wallLengthOver3m !== !1,
      r = (p) => {
        const h = Math.max(0, p),
          g = { p: n * h, desc: `W₀ × H = ${n} × ${l(h, 2)}` };
        if (a > 20)
          return {
            p: n * h,
            desc: `W₀ × H = ${n} × ${l(h, 2)}（R > 20 m/hr，液壓分佈）`,
          };
        const b = a > 10,
          u = b ? 2 : 1.5;
        if (h <= u) return g;
        if (e === "column") {
          const $ = b ? 0.8 : 0.6;
          return {
            p: u * n + $ * n * (h - u),
            desc: `${u}W₀ + ${$}W₀(H - ${u}) = ${u}×${n} + ${$}×${n}×(${l(h, 2)} - ${u})`,
          };
        }
        if (i) return { p: u * n, desc: `${u}W₀ = ${u} × ${n}（牆長 > 3 m）` };
        const f = b ? 0.4 : 0.2;
        return {
          p: u * n + f * n * (h - u),
          desc: `${u}W₀ + ${f}W₀(H - ${u}) = ${u}×${n} + ${f}×${n}×(${l(h, 2)} - ${u})（牆長 ≤ 3 m）`,
        };
      },
      c = r(s),
      d = r(o);
    return {
      bottomPressureKgM2: c.p,
      bottomPressureKgCm2: c.p / 1e4,
      upperPressureKgM2: d.p,
      upperPressureKgCm2: d.p / 1e4,
      formulaDesc: c.desc,
      upperFormulaDesc: d.desc,
    };
  }
  const xs = "#fed7aa",
    te = "#9a3412",
    Ze = "#cbd5e1",
    zt = "#334155";
  function Ue(t) {
    if (t.kind === "wood") return "wood";
    const e = t.presetId || "";
    return e.startsWith("h-") || /H型鋼|^H\d/.test(t.name)
      ? "h"
      : e.startsWith("pipe-") || /圓管|φ/.test(t.name)
        ? "pipe"
        : /C\d/.test(t.name)
          ? "c"
          : "steel";
  }
  function qe(t) {
    const e = t.name.match(
      /H\s*(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)/,
    );
    return e
      ? { H: +e[1] / 10, B: +e[2] / 10, tw: +e[3] / 10, tf: +e[4] / 10 }
      : {
          H: t.h,
          B: t.b,
          tw: Math.max(0.4, t.h * 0.04),
          tf: Math.max(0.6, t.h * 0.06),
        };
  }
  function _e(t) {
    const e = t.name.match(
      /C\s*(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)(?:\s*[×x]\s*(\d+(?:\.\d+)?))?\s*[×x]\s*(\d+(?:\.\d+)?)/,
    );
    return e
      ? { t: +e[4] / 10, lip: e[3] ? +e[3] / 10 : 0 }
      : { t: 0.23, lip: 0 };
  }
  function Et(t) {
    const e = Math.max(1, Math.round(t.count || 1));
    return t.kind === "wood"
      ? `(${t.b}×${t.h}cm${e > 1 ? `×${e}支` : ""})`
      : `${t.name
          .replace(/^(H型鋼|輕量型鋼|鐵貫材|圓管)\s*/, "")
          .replace(/（[^）]*）/g, "")
          .replace(/\s*\(([^)]*)\)/g, (o, n) =>
            /平放|直立/.test(n) ? ` ${n.split("·")[0]}` : "",
          )
          .trim()}${e > 1 ? `×${e}支` : ""}`;
  }
  const rt = (t, e = 1.2) => Math.max(e, t);
  function fo(t, e, s, o) {
    const n = Ue(t),
      a = rt(t.b * o, 6),
      i = rt(t.h * o, 6),
      r = e - a / 2,
      c = s;
    if (n === "wood")
      return `<rect x="${r}" y="${c}" width="${a}" height="${i}" fill="${xs}" stroke="${te}" stroke-width="1.2"/>
      <line x1="${r}" y1="${c}" x2="${r + a}" y2="${c + i}" stroke="${te}" stroke-width="0.8"/>
      <line x1="${r + a}" y1="${c}" x2="${r}" y2="${c + i}" stroke="${te}" stroke-width="0.8"/>`;
    if (n === "h") {
      const d = qe(t),
        p = rt(d.B * o, 6),
        h = rt(d.H * o, 6),
        g = rt(d.tf * o, 1.6),
        b = rt(d.tw * o, 1.4);
      return `<path d="${`M${e - p / 2},${c} h${p} v${g} h${-(p - b) / 2} v${h - 2 * g} h${(p - b) / 2} v${g} h${-p} v${-g} h${(p - b) / 2} v${-(h - 2 * g)} h${-(p - b) / 2} Z`}" fill="${Ze}" stroke="${zt}" stroke-width="1" stroke-linejoin="round"/>`;
    }
    if (n === "c") {
      const { t: d, lip: p } = _e(t),
        h = rt(d * o, 1.4),
        g = p > 0 ? rt(p * o, 2) : 0;
      let b;
      return (
        t.h >= t.b
          ? (b = `M${r + a},${c} H${r} V${c + i} H${r + a} ${g ? `V${c + i - g} H${r + a - h} V${c + i - h}` : `V${c + i - h}`} H${r + h} V${c + h} H${r + a - h} ${g ? `V${c + g} H${r + a} Z` : `H${r + a} Z`}`)
          : (b = `M${r},${c + i} V${c} H${r + a} V${c + i} ${g ? `H${r + a - g} V${c + i - h} H${r + a - h}` : `H${r + a - h}`} V${c + h} H${r + h} V${c + i - h} ${g ? `H${r + g} V${c + i} Z` : `V${c + i} Z`}`),
        `<path d="${b}" fill="${Ze}" stroke="${zt}" stroke-width="1" stroke-linejoin="round"/>`
      );
    }
    if (n === "pipe") {
      const d = Math.min(a, i) / 2,
        p = rt(0.25 * o, 1.6);
      return `<circle cx="${e}" cy="${c + d}" r="${d - p / 2}" fill="none" stroke="${zt}" stroke-width="${p}"/>
      <circle cx="${e}" cy="${c + d}" r="${Math.max(1, d - p)}" fill="#f1f5f9"/>`;
    }
    return `<rect x="${r}" y="${c}" width="${a}" height="${i}" fill="${Ze}" stroke="${zt}" stroke-width="1.2"/>`;
  }
  function ee(t, e, s, o) {
    const n = Math.max(1, Math.round(t.count || 1)),
      a = rt(t.b * o, 6),
      i = 1.5,
      r = n * a + (n - 1) * i;
    return Array.from({ length: n }, (c, d) =>
      fo(t, e - r / 2 + a / 2 + d * (a + i), s, o),
    ).join("");
  }
  function ks(t, e) {
    const s = Math.max(1, Math.round(t.count || 1));
    return s * rt(t.b * e, 6) + (s - 1) * 1.5;
  }
  function jt(t, e) {
    return Ue(t) === "h" ? rt(qe(t).H * e, 6) : rt(t.h * e, 6);
  }
  function be(t, e, s, o, n) {
    const a = Ue(t),
      i = jt(t, n),
      r = s - e,
      d =
        Math.max(1, Math.round(t.count || 1)) > 1
          ? `<rect x="${e + 3}" y="${o - 2}" width="${r}" height="${i}" fill="none" stroke="${a === "wood" ? te : zt}" stroke-width="0.8" stroke-dasharray="3,2"/>`
          : "";
    if (a === "wood")
      return `${d}<rect x="${e}" y="${o}" width="${r}" height="${i}" fill="${xs}" stroke="${te}" stroke-width="1.3"/>
      <line x1="${e + 4}" y1="${o + i * 0.45}" x2="${s - 4}" y2="${o + i * 0.55}" stroke="#fdba74" stroke-width="0.8"/>`;
    if (a === "h" || (a === "c" && t.h >= t.b)) {
      const h = a === "h" ? rt(qe(t).tf * n, 1.6) : rt(_e(t).t * n, 1.4);
      return `${d}<rect x="${e}" y="${o}" width="${r}" height="${i}" fill="#e2e8f0" stroke="${zt}" stroke-width="1.1"/>
      <rect x="${e}" y="${o}" width="${r}" height="${h}" fill="#94a3b8"/>
      <rect x="${e}" y="${o + i - h}" width="${r}" height="${h}" fill="#94a3b8"/>`;
    }
    if (a === "pipe")
      return `${d}<rect x="${e}" y="${o}" width="${r}" height="${i}" rx="${i / 2}" fill="#e2e8f0" stroke="${zt}" stroke-width="1.1"/>
      <line x1="${e + i / 2}" y1="${o + i * 0.3}" x2="${s - i / 2}" y2="${o + i * 0.3}" stroke="#fff" stroke-width="1"/>`;
    const p = rt(_e(t).t * n, 1.4);
    return `${d}<rect x="${e}" y="${o}" width="${r}" height="${i}" fill="#e2e8f0" stroke="${zt}" stroke-width="1.1"/>
    <rect x="${e}" y="${o}" width="${r}" height="${p}" fill="#94a3b8"/>`;
  }
  function fe(t, e, s = 1.1, o = 2.6) {
    return Math.min(o, Math.max(s, e / Math.max(1, t)));
  }
  function Je(t, e, s = 15) {
    let o = -1 / 0;
    return t
      .map((n) => {
        const a = Math.max(n.y + 4, o + s);
        return (
          (o = a),
          `<line x1="${n.fromX}" y1="${n.y}" x2="${e - 4}" y2="${a - 4}" stroke="#94a3b8" stroke-width="0.9"/>
        <text x="${e}" y="${a}" font-size="11.5" ${n.weight ? `font-weight="${n.weight}"` : ""} fill="${n.color}">${n.text}</text>`
        );
      })
      .join("");
  }
  function yt(t) {
    return t
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function Ve(t, e, s, o) {
    if (!t) return "";
    switch (t) {
      case "slab-plywood":
        return vo(e, s);
      case "slab-shoring":
        return Ss(e, s);
      case "beam-section":
        return Fs(e, s);
      case "beam-shoring":
        return Ls(e, s);
      case "beam-side":
        return yo(e, s);
      case "frame-shoring":
        return Es(e);
      case "column-config":
        return $e(e, s, o, "column");
      case "wall-config":
        return $e(e, s, o, "wall");
      default:
        return "";
    }
  }
  function $o(t, e, s) {
    switch (t.type) {
      case "slab":
        return Ss(t, e);
      case "beam":
        return Fs(t, e) + Ls(t, e);
      case "frame":
        return Es(t);
      case "column":
        return $e(t, e, s, "column");
      case "wall":
        return $e(t, e, s, "wall");
    }
  }
  function vo(t, e) {
    var b;
    const s = Number(
        (b = e.meta.plyNetSpan) != null ? b : t.joistSpacing - t.joist.b,
      ),
      o = [60, 175, 290, 405, 520],
      n = fe(t.joist.h, 26, 1.4, 3.2),
      a = jt(t.joist, n),
      i = ks(t.joist, n),
      r = Array.from({ length: 16 }, (u, f) => {
        const m = 55 + f * 32;
        return `<line x1="${m}" y1="18" x2="${m}" y2="44" stroke="#64748b" stroke-width="1.6"/>
            <polygon points="${m},48 ${m - 4},40 ${m + 4},40" fill="#64748b"/>`;
      }).join(""),
      c = o.map((u) => ee(t.joist, u, 62, n)).join(""),
      d = 62 + a / 2,
      p = 62 + a + 28,
      h = o
        .slice(0, -1)
        .map((u, f) => {
          const m = o[f + 1],
            $ = (u + m) / 2;
          return `
        <line x1="${u + i / 2 + 2}" y1="${d}" x2="${m - i / 2 - 2}" y2="${d}" stroke="#0f172a" stroke-width="1"/>
        <text x="${$}" y="${d + 14}" text-anchor="middle" font-size="11" fill="#0f172a">${l(s, 1)}</text>
        <line x1="${u}" y1="${p}" x2="${m}" y2="${p}" stroke="#1d4ed8" stroke-width="1.2"/>
        <line x1="${u}" y1="${p - 8}" x2="${u}" y2="${p + 8}" stroke="#1d4ed8" stroke-width="1"/>
        <line x1="${m}" y1="${p - 8}" x2="${m}" y2="${p + 8}" stroke="#1d4ed8" stroke-width="1"/>
        <text x="${$}" y="${p + 18}" text-anchor="middle" font-size="12" font-weight="600" fill="#1d4ed8">L = ${t.joistSpacing} cm</text>`;
        })
        .join(""),
      g = p + 30;
    return `
  <svg viewBox="0 0 650 ${g}" class="eng-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="樓版模板受力簡圖">
    <rect x="0" y="0" width="650" height="${g}" fill="#ffffff"/>
    ${r}
    <rect x="44" y="50" width="492" height="12" fill="#d9f99d" stroke="#3f6212" stroke-width="1.4"/>
    ${c}
    ${h}
    <text x="538" y="60" font-size="11" fill="#3f6212" font-weight="600">模板 ${t.plywood.thickness}cm</text>
    <text x="538" y="${62 + a / 2 + 4}" font-size="10.5" fill="#334155">角材 ${yt(Et(t.joist))}</text>
  </svg>`;
  }
  function Ss(t, e) {
    var U, J;
    const s = (U = t.secondary) != null && U.enabled ? t.secondary : null,
      o = Number((J = e.meta.propNetH ?? e.meta.propL) != null ? J : 0),
      n = 35,
      a = 405,
      i = [60, 166, 273, 380],
      r = t.joist.h + (s ? s.member.h : 0) + t.stringer.h,
      c = fe(r, 64, 1.2, 2.6),
      d = 20,
      p = Math.min(40, Math.max(18, t.slabThickness * 1.1)),
      h = d + p,
      g = Math.max(5, t.plywood.thickness * c * 1.4),
      b = h + g,
      u = jt(t.joist, c),
      f = b + u,
      m = s ? jt(s.member, c) : 0,
      $ = f + m,
      v = jt(t.stringer, c),
      y = $ + v,
      w = 86,
      L = y + w,
      k = L + 34;
    let x,
      z = "";
    if (s) {
      x = be(t.joist, n, a, b, c);
      const O = 6,
        D = Array.from(
          { length: O },
          (j, I) => n + 22 + ((a - n - 44) * I) / (O - 1),
        );
      z =
        D.map((j) => ee(s.member, j, f, c)).join("") +
        `<text x="${(D[1] + D[2]) / 2}" y="${f + m / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#a16207">@${s.spacing}</text>`;
    } else {
      const O = [60, 140, 220, 300, 380];
      x =
        O.map((D) => ee(t.joist, D, b, c)).join("") +
        `<text x="${(O[1] + O[2]) / 2}" y="${b + u / 2 + 4}" text-anchor="middle" font-size="10" font-weight="600" fill="#1d4ed8">@${t.joistSpacing}</text>`;
    }
    const Z = be(t.stringer, n, a, $, c),
      W = i
        .map(
          (O) => `
      <rect x="${O - 7}" y="${y}" width="14" height="3" fill="#1e3a8a"/>
      <rect x="${O - 4}" y="${y + 3}" width="8" height="${w * 0.45}" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1"/>
      <rect x="${O - 5.5}" y="${y + 3 + w * 0.45}" width="11" height="${w * 0.55 - 6}" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.1"/>
      <rect x="${O - 9}" y="${y + w * 0.48}" width="18" height="6" fill="#93c5fd" stroke="#1e3a8a" stroke-width="0.9"/>
      <line x1="${O - 11}" y1="${L}" x2="${O + 11}" y2="${L}" stroke="#0f172a" stroke-width="2"/>`,
        )
        .join(""),
      E = L - 18,
      C = i
        .slice(0, -1)
        .map((O, D) => {
          const j = i[D + 1],
            I = (O + j) / 2;
          return `
        <line x1="${O + 6}" y1="${E}" x2="${j - 6}" y2="${E}" stroke="#0f172a" stroke-width="1.1"/>
        <text x="${I}" y="${E - 5}" text-anchor="middle" font-size="11" fill="#0f172a">L</text>
        <text x="${I}" y="${L + 16}" text-anchor="middle" font-size="11" font-weight="600" fill="#1d4ed8">${t.propSpacing}</text>`;
        })
        .join(""),
      P =
        o > 350
          ? `<line x1="48" y1="${y + w * 0.62}" x2="394" y2="${y + w * 0.62}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6,3"/>`
          : "",
      H = Je(
        [
          {
            y: h + g / 2,
            text: yt(t.plywood.name),
            color: "#3f6212",
            fromX: a + 1,
          },
          {
            y: b + u / 2,
            text: `角材 ${yt(Et(t.joist))} @${t.joistSpacing}cm${s ? "（垂直紙面）" : ""}`,
            color: "#1d4ed8",
            fromX: a + 1,
          },
          ...(s
            ? [
                {
                  y: f + m / 2,
                  text: `次梁墊木 ${yt(Et(s.member))} @${s.spacing}cm`,
                  color: "#a16207",
                  fromX: a - 20,
                  weight: 600,
                },
              ]
            : []),
          {
            y: $ + v / 2,
            text: `貫材 ${yt(Et(t.stringer))} @${t.stringerSpacing}cm`,
            color: "#9a3412",
            fromX: a + 1,
          },
          {
            y: y + w * 0.3,
            text: `鋼管支撐 @${t.stringerSpacing}×${t.propSpacing}cm`,
            color: "#1d4ed8",
            fromX: 386,
            weight: 600,
          },
          ...(o > 350
            ? [
                {
                  y: y + w * 0.62,
                  text: `※ 淨高 ${l(o, 0)}cm &gt; 350cm，每 2m 設水平繫條`,
                  color: "#dc2626",
                  fromX: 395,
                },
              ]
            : [
                {
                  y: y + w * 0.62,
                  text: `支柱淨高 L = ${l(o, 0)} cm`,
                  color: "#475569",
                  fromX: 386,
                },
              ]),
        ],
        418,
      );
    return `
  <svg viewBox="0 0 690 ${k}" class="eng-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="樓版支撐配置示意圖">
    <rect x="0" y="0" width="690" height="${k}" fill="#ffffff"/>
    <rect x="${n}" y="${d}" width="${a - n}" height="${p}" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
    <text x="${(n + a) / 2}" y="${d + p / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">樓版厚度 ${t.slabThickness} cm</text>
    <rect x="${n}" y="${h}" width="${a - n}" height="${g}" fill="#d9f99d" stroke="#3f6212" stroke-width="1.2"/>
    ${x}
    ${z}
    ${Z}
    ${W}
    ${P}
    ${C}
    ${H}
  </svg>`;
  }
  function Fs(t, e) {
    var k;
    const s = Number((k = e.meta.plyNetSpan) != null ? k : 20),
      o = 180,
      n = 130,
      a = t.joistCount,
      i = fe(t.joist.h + t.stringer.h, 48, 1.2, 3.2),
      r = ks(t.joist, i),
      c = jt(t.joist, i),
      d = jt(t.stringer, i),
      p = 148,
      h = p + c,
      g = h + d,
      b = 34,
      u = g + b + 10,
      f = (o - r) / Math.max(1, a - 1),
      m = (x) => n + r / 2 + x * f,
      $ = Array.from({ length: a }, (x, z) => ee(t.joist, m(z), p, i)).join(""),
      v = Array.from({ length: a - 1 }, (x, z) => {
        const Z = m(z) + r / 2,
          W = m(z + 1) - r / 2,
          E = (Z + W) / 2;
        return `
      <line x1="${Z + 2}" y1="${p + c - 2}" x2="${W - 2}" y2="${p + c - 2}" stroke="#1d4ed8" stroke-width="1.1"/>
      <text x="${E}" y="${p + c - 4}" text-anchor="middle" font-size="${c >= 13 ? 10.5 : 9}" font-weight="600" fill="#1d4ed8">${l(s, 1)}</text>`;
      }).join(""),
      y = Math.min(4, Math.max(1, Math.round(t.propRows))),
      L = (
        y === 1
          ? [n + o / 2]
          : Array.from(
              { length: y },
              (x, z) => n + 14 + ((o - 28) * z) / (y - 1),
            )
      )
        .map(
          (x) =>
            `<rect x="${x - 5}" y="${g}" width="10" height="${b}" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.1"/>`,
        )
        .join("");
    return `
  <svg viewBox="0 0 600 ${u}" class="eng-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="樑斷面配模示意圖">
    <rect x="0" y="0" width="600" height="${u}" fill="#ffffff"/>
    <line x1="${n}" y1="22" x2="${n + o}" y2="22" stroke="#1d4ed8" stroke-width="1.2"/>
    <line x1="${n}" y1="15" x2="${n}" y2="32" stroke="#1d4ed8" stroke-width="1"/>
    <line x1="${n + o}" y1="15" x2="${n + o}" y2="32" stroke="#1d4ed8" stroke-width="1"/>
    <text x="${n + o / 2}" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">樑寬 B = ${t.beamWidth} cm</text>
    <path d="M 65 36 L 375 36 L 375 64 L ${n + o} 64 L ${n + o} 138 L ${n} 138 L ${n} 64 L 65 64 Z" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
    <text x="${n + o / 2}" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">${t.beamWidth} × ${t.beamDepth} cm</text>
    <line x1="395" y1="36" x2="395" y2="64" stroke="#475569" stroke-width="1.1"/>
    <text x="404" y="54" font-size="11" fill="#475569">版厚 ${t.slabThickness} cm</text>
    <line x1="395" y1="64" x2="395" y2="138" stroke="#1d4ed8" stroke-width="1.2"/>
    <text x="404" y="104" font-size="11.5" font-weight="600" fill="#1d4ed8">樑下淨深 ${Math.max(0, t.beamDepth - t.slabThickness)} cm</text>
    <rect x="${n - 8}" y="138" width="${o + 16}" height="10" fill="#d9f99d" stroke="#3f6212" stroke-width="1.3"/>
    ${$}
    ${v}
    ${be(t.stringer, n - 24, n + o + 24, h, i)}
    ${L}
    ${Je(
      [
        {
          y: 143,
          text: `模板：${yt(t.plywood.name)}`,
          color: "#3f6212",
          fromX: n + o + 9,
        },
        {
          y: p + c / 2,
          text: `角材：共 ${a} 支 ${yt(Et(t.joist))}`,
          color: "#9a3412",
          fromX: n + o,
        },
        {
          y: h + d / 2,
          text: `貫材：${yt(Et(t.stringer))} @${t.stringerSpacing}cm`,
          color: "#0369a1",
          fromX: n + o + 25,
        },
        {
          y: g + b / 2,
          text: `支撐：一排 ${t.propRows} 支 @${t.propSpacing}cm`,
          color: "#1d4ed8",
          fromX: n + o - 8,
          weight: 600,
        },
      ],
      404,
    )}
  </svg>`;
  }
  function Ls(t, e) {
    var f;
    const s = Number((f = e.meta.propNetH ?? e.meta.propL) != null ? f : 0),
      o = [65, 155, 245, 335],
      n = fe(t.joist.h + t.stringer.h, 40, 1.2, 2.4),
      a = jt(t.joist, n),
      i = jt(t.stringer, n),
      r = 61,
      c = r + a,
      d = c + i,
      p = 72,
      h = d + p,
      g = h + 30,
      b = o
        .map(
          (m) => `
      ${ee(t.stringer, m, c, n)}
      <rect x="${m - 4}" y="${d}" width="8" height="${p}" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.1"/>
      <rect x="${m - 7}" y="${d + p * 0.45}" width="14" height="7" fill="#93c5fd" stroke="#1e3a8a" stroke-width="0.9"/>
      <line x1="${m - 9}" y1="${h}" x2="${m + 9}" y2="${h}" stroke="#0f172a" stroke-width="1.8"/>`,
        )
        .join(""),
      u = o
        .slice(0, -1)
        .map((m, $) => {
          const v = o[$ + 1],
            y = (m + v) / 2;
          return `
        <line x1="${m + 5}" y1="${h - 14}" x2="${v - 5}" y2="${h - 14}" stroke="#0f172a" stroke-width="1"/>
        <text x="${y}" y="${h + 15}" text-anchor="middle" font-size="11" font-weight="600" fill="#1d4ed8">${t.propSpacing} cm</text>`;
        })
        .join("");
    return `
  <svg viewBox="0 0 600 ${g}" class="eng-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="樑縱向支撐配置示意圖">
    <rect x="0" y="0" width="600" height="${g}" fill="#ffffff"/>
    <rect x="35" y="18" width="335" height="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="202" y="39" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">樑深 ${t.beamDepth} cm（縱向配置）</text>
    <rect x="35" y="52" width="335" height="9" fill="#d9f99d" stroke="#3f6212" stroke-width="1.1"/>
    ${be(t.joist, 35, 370, r, n)}
    ${b}
    ${u}
    ${Je(
      [
        { y: 56, text: yt(t.plywood.name), color: "#3f6212", fromX: 371 },
        {
          y: r + a / 2,
          text: `縱向角材 ${yt(Et(t.joist))} × ${t.joistCount}支`,
          color: "#9a3412",
          fromX: 371,
        },
        {
          y: c + i / 2,
          text: `橫向貫材 ${yt(Et(t.stringer))} @${t.stringerSpacing}cm`,
          color: "#0369a1",
          fromX: 345,
        },
        {
          y: d + p * 0.3,
          text: `一排 ${t.propRows} 支鋼管支撐 @${t.propSpacing}cm`,
          color: "#1d4ed8",
          fromX: 340,
          weight: 600,
        },
        {
          y: d + p * 0.6,
          text: `無側撐長 L = ${l(s, 0)} cm${s > 350 ? "（&gt;3.5m 須每 2m 設水平繫桿）" : ""}`,
          color: s > 350 ? "#dc2626" : "#475569",
          fromX: 340,
        },
      ],
      388,
    )}
  </svg>`;
  }
  function Es(t) {
    return `
  <svg viewBox="0 0 560 220" class="eng-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="門型支撐排架尺寸示意圖">
    <rect x="0" y="0" width="560" height="220" fill="#ffffff"/>
    \x3C!-- Side view (L2 width) -->
    <text x="115" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">排架側面 (寬度 L2)</text>
    <line x1="70" y1="36" x2="70" y2="176" stroke="#1d4ed8" stroke-width="3.5"/>
    <line x1="160" y1="36" x2="160" y2="176" stroke="#1d4ed8" stroke-width="3.5"/>
    <line x1="70" y1="42" x2="160" y2="42" stroke="#1d4ed8" stroke-width="3"/>
    <line x1="70" y1="156" x2="160" y2="156" stroke="#1d4ed8" stroke-width="2"/>
    <path d="M 70 72 Q 115 44 160 72" fill="none" stroke="#1d4ed8" stroke-width="2"/>
    \x3C!-- L2 dim -->
    <line x1="70" y1="194" x2="160" y2="194" stroke="#0f172a" stroke-width="1.2"/>
    <text x="115" y="210" text-anchor="middle" font-size="11.5" font-weight="600" fill="#0f172a">L2 = ${t.frameL2} cm</text>
    \x3C!-- Height dim -->
    <line x1="48" y1="36" x2="48" y2="176" stroke="#0f172a" stroke-width="1.1"/>
    <text x="42" y="110" text-anchor="end" font-size="11" fill="#0f172a">${t.unbracedLength}</text>

    \x3C!-- Front view (L1 spacing + cross braces) -->
    <text x="345" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">排架正面 (縱向間距 L1，共 ${t.layers} 層)</text>
    <line x1="255" y1="36" x2="255" y2="176" stroke="#1d4ed8" stroke-width="3.5"/>
    <line x1="435" y1="36" x2="435" y2="176" stroke="#1d4ed8" stroke-width="3.5"/>
    <line x1="255" y1="46" x2="435" y2="160" stroke="#64748b" stroke-width="1.8"/>
    <line x1="435" y1="46" x2="255" y2="160" stroke="#64748b" stroke-width="1.8"/>
    <line x1="240" y1="36" x2="450" y2="36" stroke="#9a3412" stroke-width="4"/>
    <text x="345" y="108" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">交叉拉桿</text>
    <line x1="255" y1="194" x2="435" y2="194" stroke="#0f172a" stroke-width="1.2"/>
    <text x="345" y="210" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1d4ed8">縱向間距 L1 = ${t.frameL1} cm</text>

    \x3C!-- Pipe spec callout -->
    <text x="462" y="70" font-size="11" fill="#1e293b" font-weight="600">支柱規格</text>
    <text x="462" y="88" font-size="10.5" fill="#475569">φ${t.pipeOuterDia}×${t.pipeThickness} cm</text>
    <text x="462" y="106" font-size="10.5" fill="#475569">單層高 ${t.unbracedLength} cm</text>
    <text x="462" y="124" font-size="10.5" fill="#475569">共 ${t.layers} 層排架</text>
  </svg>`;
  }
  function $e(t, e, s, o) {
    var k;
    const n = Math.max(0.5, t.height),
      a = t.upperZoneHeight <= 0 ? 0 : Math.min(n, t.upperZoneHeight),
      i = a > 1e-9 && a < n - 1e-9,
      r = Math.max(0, n - a),
      c = Number((k = e.meta.bottomPressureKgM2) != null ? k : 3525),
      d = Ke({
        member: o,
        heightM: n,
        upperEvalHeightM: i ? a : n,
        W0: s.lateralConcreteUnitWeight,
        pouringRate: t.pouringRate,
        wallLengthOver3m: o === "wall" ? t.wallLengthOver3m !== !1 : void 0,
      }),
      p = 28,
      h = 210,
      g = h - p,
      b = p + (a / n) * g,
      f = (
        i
          ? [h - 14, h - 46, h - 78, b - 12, p + 24]
          : [h - 14, h - 52, h - 90, h - 128, p + 24]
      )
        .filter((x) => x > p + 6 && x < h - 4)
        .map(
          (x) => `
      <rect x="136" y="${x - 6}" width="142" height="12" fill="${t.waler.kind === "steel" ? "#cbd5e1" : "#fed7aa"}" stroke="${t.waler.kind === "steel" ? "#334155" : "#9a3412"}" stroke-width="1.2"/>
      ${t.waler.count > 1 ? `<line x1="136" y1="${x}" x2="278" y2="${x}" stroke="#9a3412" stroke-width="1"/>` : ""}
      <circle cx="166" cy="${x}" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="248" cy="${x}" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="112" y1="${x}" x2="142" y2="${x}" stroke="#0f172a" stroke-width="1.6"/>`,
        )
        .join(""),
      m = 375,
      $ = 155,
      v = Math.max(c, 1e3),
      y = [`${m},${p}`];
    for (let x = 1; x <= 16; x++) {
      const z = (n * x) / 16,
        Z = Ke({
          member: o,
          heightM: z,
          upperEvalHeightM: z,
          W0: s.lateralConcreteUnitWeight,
          pouringRate: t.pouringRate,
          wallLengthOver3m: o === "wall" ? t.wallLengthOver3m !== !1 : void 0,
        }).bottomPressureKgM2,
        W = m + (Z / v) * $,
        E = p + (z / n) * g;
      y.push(`${l(W, 1)},${l(E, 1)}`);
    }
    y.push(`${m},${h}`);
    const w =
        o === "column" ? `柱高 H = ${t.height} m` : `牆高 H = ${t.height} m`,
      L = i
        ? `
    <line x1="78" y1="${p}" x2="78" y2="${b}" stroke="#0284c7" stroke-width="1.2"/>
    <text x="74" y="${(p + b) / 2 + 4}" text-anchor="end" font-size="10" fill="#0284c7">上${l(a, 2)}m</text>
    <text x="74" y="${(p + b) / 2 + 16}" text-anchor="end" font-size="9.5" fill="#0284c7">@${t.walerUpperSpacing}</text>

    <line x1="78" y1="${b}" x2="78" y2="${h}" stroke="#b91c1c" stroke-width="1.2"/>
    <text x="74" y="${(b + h) / 2 + 4}" text-anchor="end" font-size="10" fill="#b91c1c">下${l(r, 2)}m</text>
    <text x="74" y="${(b + h) / 2 + 16}" text-anchor="end" font-size="9.5" fill="#b91c1c">@${t.walerSpacing}</text>`
        : `
    <line x1="78" y1="${p}" x2="78" y2="${h}" stroke="#b91c1c" stroke-width="1.2"/>
    <text x="74" y="${(p + h) / 2 + 4}" text-anchor="end" font-size="10" fill="#b91c1c">全高統一</text>
    <text x="74" y="${(p + h) / 2 + 16}" text-anchor="end" font-size="9.5" fill="#b91c1c">@${t.walerSpacing}</text>`;
    return `
  <svg viewBox="0 0 580 256" class="eng-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${w}側模配置與側壓力分佈圖">
    <rect x="0" y="0" width="580" height="256" fill="#ffffff"/>
    <text x="206" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${w} 側模配置圖</text>
    <text x="455" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">JASS.5 側壓力分佈曲線</text>

    \x3C!-- Height zone dimensions -->
    <line x1="22" y1="${p}" x2="22" y2="${h}" stroke="#1d4ed8" stroke-width="1.2"/>
    <text x="27" y="${(p + h) / 2}" font-size="10.5" font-weight="600" fill="#1d4ed8">H=${t.height}m</text>
    ${L}

    \x3C!-- Plywood backing -->
    <rect x="144" y="${p}" width="126" height="${g}" fill="#ecfccb" stroke="#3f6212" stroke-width="1.3"/>
    \x3C!-- Vertical joists -->
    ${[152, 178, 204, 230, 256].map((x) => `<rect x="${x}" y="${p}" width="10" height="${g}" fill="#bfdbfe" stroke="#1e40af" stroke-width="0.9"/>`).join("")}
    \x3C!-- Horizontal walers & ties -->
    ${f}
    ${i ? `<line x1="78" y1="${b}" x2="292" y2="${b}" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>` : ""}

    \x3C!-- Bottom labels -->
    <line x1="166" y1="222" x2="248" y2="222" stroke="#1d4ed8" stroke-width="1.2"/>
    <text x="207" y="238" text-anchor="middle" font-size="11" font-weight="600" fill="#1d4ed8">${o === "column" && t.throughTie === !1 ? `無穿柱拉桿（柱寬 ${t.columnWidth} cm）` : `緊結器間距 @${t.tieSpacing} cm`}</text>
    <text x="207" y="252" text-anchor="middle" font-size="10" fill="#475569">角材 @${t.joistSpacing}cm ／ 貫材 ${t.waler.count}支 ／ 底部首道 ${t.bottomOffset}cm</text>

    \x3C!-- Pressure distribution chart -->
    <line x1="${m}" y1="${p}" x2="${m}" y2="${h + 6}" stroke="#334155" stroke-width="1.5"/>
    <line x1="${m}" y1="${h}" x2="${m + $ + 18}" y2="${h}" stroke="#334155" stroke-width="1.5"/>
    <polygon points="${y.join(" ")}" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2"/>
    ${
      i
        ? `<line x1="${m}" y1="${b}" x2="${m + $}" y2="${b}" stroke="#dc2626" stroke-width="1" stroke-dasharray="4,3"/>
           <text x="${m - 5}" y="${b + 4}" text-anchor="end" font-size="10" fill="#dc2626">${l(a, 2)}m</text>
           <text x="${m + $}" y="${b - 5}" text-anchor="end" font-size="10" fill="#dc2626">P上 = ${l(d.upperPressureKgM2, 0)} kg/m²</text>`
        : ""
    }
    <text x="${m - 5}" y="${p + 4}" text-anchor="end" font-size="10" fill="#475569">0m</text>
    <text x="${m - 5}" y="${h + 4}" text-anchor="end" font-size="10" fill="#0f172a">${t.height}m</text>
    <text x="${m + $}" y="${h + 18}" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">Pmax = ${l(c, 0)} kg/m²</text>
    <text x="${m + 4}" y="${h + 34}" font-size="9.5" fill="#64748b">W₀=${s.lateralConcreteUnitWeight} kg/m³, R=${t.pouringRate} m/hr</text>
  </svg>`;
  }
  function yo(t, e) {
    var O;
    const s = t.sideForm;
    if (!s) return "";
    const o = t.beamWidth,
      n = t.beamDepth,
      a = t.slabThickness,
      i = Math.max(1, n - a),
      r = Math.min(150 / n, 200 / (o + 70)),
      c = 215,
      d = 34,
      p = d + n * r,
      h = (o / 2) * r,
      g = Math.max(2, s.plywood.thickness * r),
      b = s.useWaler !== !1,
      u = Math.max(5, s.joist.h * r),
      f = b ? Math.max(5, s.waler.h * r) : 0,
      m = g + u + f,
      $ = Math.max(4, s.joist.b * r),
      v = Math.max(1, Math.round(s.joist.count || 1)),
      y = `側模角材 ${Et(s.joist).replace(/^\((.*)\)$/, "$1")} @${s.joistSpacing}`,
      w = c - h,
      L = c + h,
      k = [],
      x = Math.min(s.joistSpacing / 2, i / 2);
    for (let D = x; D < i - 2 && k.length < 20; D += s.joistSpacing) k.push(D);
    k.length || k.push(i / 2);
    const z = (D) => p - D * r,
      Z = k
        .map((D) => {
          const j = z(D);
          return `${Array.from({ length: v }, (R, K) => {
            const q = j - (v * $) / 2 + K * $;
            return `<rect x="${w - g - u}" y="${q}" width="${u}" height="${$}" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>
      <rect x="${L + g}" y="${q}" width="${u}" height="${$}" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>`;
          }).join("")}
      <line x1="${w - m - 8}" y1="${j}" x2="${L + m + 8}" y2="${j}" stroke="#111827" stroke-width="1.2" stroke-dasharray="5,2"/>
      <rect x="${w - m - 12}" y="${j - 4}" width="4" height="8" fill="#111827"/>
      <rect x="${L + m + 8}" y="${j - 4}" width="4" height="8" fill="#111827"/>`;
        })
        .join(""),
      W = z(i) + 4,
      E = p,
      C = Number((O = e.meta.sidePressureKgM2) != null ? O : 0),
      P = 70,
      H = 490,
      U = s.pressureHeight === "panel" ? i : n,
      J = p - U * r;
    return `
  <svg viewBox="0 0 640 ${Math.round(p + 62)}" class="eng-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="樑側模配置圖">
    <rect width="640" height="${Math.round(p + 62)}" fill="#fff"/>
    <text x="14" y="20" font-size="12.5" font-weight="700" fill="#0f172a">樑側模斷面配置（樑 ${o}×${n} cm）</text>
    \x3C!-- slab & beam -->
    <rect x="${w - 70}" y="${d}" width="${o * r + 140}" height="${a * r}" fill="#e2e8f0" stroke="#64748b"/>
    <rect x="${w}" y="${d}" width="${o * r}" height="${n * r}" fill="#e2e8f0" stroke="#64748b"/>
    <text x="${c}" y="${(d + p) / 2 + 4}" text-anchor="middle" font-size="11" fill="#475569">${o}×${n}</text>
    \x3C!-- side plywood -->
    <rect x="${w - g}" y="${z(i)}" width="${g}" height="${i * r}" fill="#e9c46a" stroke="#92400e"/>
    <rect x="${L}" y="${z(i)}" width="${g}" height="${i * r}" fill="#e9c46a" stroke="#92400e"/>
    \x3C!-- soffit -->
    <rect x="${w - g}" y="${p}" width="${o * r + 2 * g}" height="${g}" fill="#e9c46a" stroke="#92400e"/>
    \x3C!-- vertical walers -->
    ${
      b
        ? `<rect x="${w - m}" y="${W}" width="${f}" height="${E - W}" fill="#fed7aa" stroke="#9a3412"/>
    <rect x="${L + g + u}" y="${W}" width="${f}" height="${E - W}" fill="#fed7aa" stroke="#9a3412"/>`
        : ""
    }
    ${Z}
    \x3C!-- labels -->
    <text x="${L + m + 18}" y="${z(k[k.length - 1]) - 2}" font-size="10.5" fill="#334155">${yt(y)}</text>
    <text x="${L + m + 18}" y="${z(k[0]) + 14}" font-size="10.5" fill="#111827">緊結器 ${s.tie.name} @${s.tieSpacing}</text>
    <text x="${w - m - 14}" y="${W - 6}" text-anchor="end" font-size="10.5" fill="#9a3412">${b ? `直向貫材 ${s.waler.b}×${s.waler.h}×${Math.max(1, s.waler.count)}支 @${s.tieSpacing}` : "不使用直向貫材"}</text>
    <text x="${w - 4}" y="${p + 30}" font-size="10.5" fill="#92400e">${s.plywood.name}，側模高 ${l(i, 0)} cm</text>
    \x3C!-- pressure diagram -->
    <line x1="${H}" y1="${J}" x2="${H}" y2="${p}" stroke="#334155" stroke-width="1.4"/>
    <polygon points="${H},${J} ${H + P},${p} ${H},${p}" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="1.6"/>
    <text x="${H + 4}" y="${J - 6}" font-size="10.5" fill="#334155">側壓 p = γH</text>
    <text x="${H + P + 4}" y="${p + 4}" font-size="10.5" font-weight="700" fill="#1d4ed8">${l(C, 0)} kg/m²</text>
    <text x="${H}" y="${p + 30}" font-size="10" fill="#64748b">H = ${l(U / 100, 2)} m（${s.pressureHeight === "panel" ? "扣除版厚" : "樑全深"}）</text>
  </svg>`;
  }
  function B(t) {
    return String(t)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  const Ot = {
      slab: "樓版模板",
      beam: "樑模板",
      frame: "支撐排架",
      column: "柱模板",
      wall: "牆模板",
    },
    _t = (t) => t.diagramKey === "beam-side";
  function Ge(t, e = 1) {
    const s = [];
    let o = e;
    for (const n of t) {
      const a = n.steps.filter((p) => !_t(p)),
        i = n.steps.filter(_t),
        r = n.summaryConfig.filter((p) => p.startsWith("側模：")),
        c = n.summaryConfig.filter((p) => !p.startsWith("側模：")),
        d = n.warnings.filter((p) => p.includes("側模"));
      if (
        (a.length &&
          s.push({
            caseId: n.caseId,
            anchorId: `case-${n.caseId}`,
            title: n.title,
            type: n.caseType,
            typeLabel: Ot[n.caseType],
            isSide: !1,
            startPage: o,
            endPage: o + a.length - 1,
            allOk: a.every((p) => p.allOk),
            summary: c,
            warnings: n.warnings.filter((p) => !d.includes(p)),
          }),
        (o += a.length),
        i.length)
      ) {
        const p = n.meta.beamWidth,
          h = n.meta.beamDepth;
        (s.push({
          caseId: n.caseId,
          anchorId: `case-${n.caseId}-side`,
          title: `${n.title}（樑寬 ${p}cm × 樑深 ${h}cm 側模分析）`,
          type: n.caseType,
          typeLabel: "樑側模",
          isSide: !0,
          startPage: o,
          endPage: o + i.length - 1,
          allOk: i.every((g) => g.allOk),
          summary: r.length ? r.map((g) => g.replace(/^側模：/, "")) : [],
          warnings: d,
        }),
          (o += i.length));
      }
    }
    return s;
  }
  function ht(t) {
    return Math.round(t).toLocaleString("en-US");
  }
  // 計算書「材料資料來源」：逐項列出本案實際使用材料與其數值依據。
  function materialSourceList(t) {
    const e = new Map(),
      s = (o, n, a) => {
        if (!o) return;
        const i = materialSource(o, n),
          r = `${n}|${o.name}|${i}`;
        e.has(r) || e.set(r, { name: o.name, source: i });
      };
    for (const o of t)
      o.type === "frame"
        ? e.has(`支撐排架：${o.presetId}`) ||
          e.set(`支撐排架：${o.presetId}`, {
            name: `支撐排架：排架支柱 φ${l(o.pipeOuterDia * 10, 1)}×${l(o.pipeThickness * 10, 1)}mm`,
            source: builtinSource(o.presetId, "frame"),
          })
        : (s(o.plywood, "plywood", "模板："),
          s(o.joist, "member", "角材："),
          o.secondary && o.secondary.enabled && s(o.secondary.member, "member", "次梁墊木："),
          s(o.stringer, "member", "貫材："),
          s(o.waler, "member", "貫材："),
          s(o.prop, "prop", "鋼管支撐："),
          s(o.tie, "tie", "緊結器："),
          o.sideForm &&
            o.sideForm.enabled &&
            (s(o.sideForm.plywood, "plywood", "樑側模："),
            s(o.sideForm.joist, "member", "樑側模角材："),
            o.sideForm.useWaler !== !1 && s(o.sideForm.waler, "member", "樑側模貫材："),
            s(o.sideForm.tie, "tie", "樑側模緊結器：")));
    return [...e.values()];
  }
  function js(t) {
    var g, b;
    if (!t.length)
      return [
        {
          category: "模板（襯板）",
          spec: "五分版（15mm）或六分版（18mm）",
          E: "70,000",
          Fb: "150",
          Fv: "12",
        },
        {
          category: "墊角材 / 貫材",
          spec: "角木 90×45mm / 45×90mm（或自訂）",
          E: "70,000",
          Fb: "150",
          Fv: "12",
        },
        {
          category: "金屬貫材 / 型鋼",
          spec: "輕量型鋼 C60×30×10×2.3mm、H型鋼",
          E: "2,100,000",
          Fb: "1,500",
          Fv: "1,000",
        },
        {
          category: "鋼管可調支撐",
          spec: "外管 φ60mm / 內管 φ48.6×2.3mm (STK400)",
          E: "2,100,000",
          Fb: "Fy = 2,500 kg/cm²，試驗荷重 2,928 kg (F.S=2)",
        },
        {
          category: "門型支撐排架",
          spec: "標準排架支柱 φ42.7×2.2mm",
          E: "2,040,000",
          Fb: "Fy = 2,300 kg/cm²，單層無側撐長 172.5 cm",
        },
      ];
    const e = new Set(),
      s = t.filter((u) => (e.has(u.id) ? !1 : (e.add(u.id), !0))),
      o = [],
      n = new Map(),
      a = new Map(),
      i = new Map(),
      r = new Map(),
      c = new Map(),
      d = new Map(),
      p = (u) => {
        const f = `${u.E}|${u.Fb}|${u.Fv}`;
        (n.has(f) || n.set(f, { names: new Set(), p: u }),
          n.get(f).names.add(`${u.name} (${l(u.thickness, 1)}cm)`));
      },
      h = (u) => {
        const f = `${u.E}|${u.Fb}|${u.Fv}`,
          m = u.kind === "steel" ? i : a;
        (m.has(f) || m.set(f, { names: new Set(), m: u }),
          m.get(f).names.add(u.name));
      };
    for (const u of s)
      if (u.type === "slab") {
        (p(u.plywood),
          h(u.joist),
          (g = u.secondary) != null && g.enabled && h(u.secondary.member),
          h(u.stringer));
        const f = `${u.prop.name}|${u.prop.E}|${u.prop.Fy}|${u.prop.testLoadKg}|${u.prop.testSafetyFactor}`;
        r.has(f) ||
          r.set(f, {
            category: "鋼管可調支撐",
            spec: u.prop.description || u.prop.name,
            E: ht(u.prop.E),
            Fb: `Fy = ${ht(u.prop.Fy)} kg/cm²，試驗荷重 ${ht(u.prop.testLoadKg)} kg (F.S=${l(u.prop.testSafetyFactor, 1)})`,
          });
      } else if (u.type === "beam") {
        (p(u.plywood), h(u.joist), h(u.stringer));
        const f = `${u.prop.name}|${u.prop.E}|${u.prop.Fy}|${u.prop.testLoadKg}|${u.prop.testSafetyFactor}`;
        if (
          (r.has(f) ||
            r.set(f, {
              category: "鋼管可調支撐",
              spec: u.prop.description || u.prop.name,
              E: ht(u.prop.E),
              Fb: `Fy = ${ht(u.prop.Fy)} kg/cm²，試驗荷重 ${ht(u.prop.testLoadKg)} kg (F.S=${l(u.prop.testSafetyFactor, 1)})`,
            }),
          (b = u.sideForm) != null && b.enabled)
        ) {
          (p(u.sideForm.plywood),
            h(u.sideForm.joist),
            u.sideForm.useWaler !== !1 && h(u.sideForm.waler));
          const m = `${u.sideForm.tie.allowableTensionKg}|${u.sideForm.tie.effectiveAreaMm2}`;
          (d.has(m) ||
            d.set(m, {
              names: new Set(),
              allow: u.sideForm.tie.allowableTensionKg,
              area: u.sideForm.tie.effectiveAreaMm2,
            }),
            d.get(m).names.add(u.sideForm.tie.name));
        }
      } else if (u.type === "frame") {
        const f = `${u.pipeOuterDia}|${u.pipeThickness}|${u.E}|${u.Fy}|${u.unbracedLength}`;
        c.has(f) ||
          c.set(f, {
            category: "支撐排架",
            spec: `排架支柱 φ${l(u.pipeOuterDia * 10, 1)}×${l(u.pipeThickness * 10, 1)}mm（寬 L2=${l(u.frameL2, 1)}cm）`,
            E: ht(u.E),
            Fb: `Fy = ${ht(u.Fy)} kg/cm²，單層無側撐長 ${l(u.unbracedLength, 1)} cm`,
          });
      } else {
        (p(u.plywood), h(u.joist), h(u.waler));
        const f = `${u.tie.allowableTensionKg}|${u.tie.effectiveAreaMm2}`;
        (d.has(f) ||
          d.set(f, {
            names: new Set(),
            allow: u.tie.allowableTensionKg,
            area: u.tie.effectiveAreaMm2,
          }),
          d.get(f).names.add(u.tie.name));
      }
    for (const { names: u, p: f } of n.values())
      o.push({
        category: "模板（襯板）",
        spec: [...u].join("、"),
        E: ht(f.E),
        Fb: l(f.Fb, 0),
        Fv: l(f.Fv, 0),
      });
    for (const { names: u, m: f } of a.values())
      o.push({
        category: "木質角材 / 貫材",
        spec: [...u].join("、"),
        E: ht(f.E),
        Fb: l(f.Fb, 0),
        Fv: l(f.Fv, 0),
      });
    for (const { names: u, m: f } of i.values())
      o.push({
        category: "金屬角材 / 貫材",
        spec: [...u].join("、"),
        E: ht(f.E),
        Fb: ht(f.Fb),
        Fv: ht(f.Fv),
      });
    for (const u of r.values()) o.push(u);
    for (const u of c.values()) o.push(u);
    for (const { names: u, allow: f, area: m } of d.values())
      o.push({
        category: "緊結器（拉桿）",
        spec: [...u].join("、"),
        E: `Ae = ${l(m, 1)} mm²`,
        Fb: `容許抗拉強度 Ta = ${ht(f)} kg/支`,
      });
    return o;
  }
  function Is(t) {
    var s;
    const e = new Set();
    for (const o of t)
      o.type === "slab"
        ? e.add("樓版")
        : o.type === "beam"
          ? (e.add("樑"),
            (s = o.sideForm) != null && s.enabled && e.add("樑側模"))
          : o.type === "frame"
            ? e.add("挑高下層支撐排架")
            : o.type === "column"
              ? e.add("柱")
              : o.type === "wall" && e.add("牆體");
    return e.size ? [...e].join("、") : "樓版、樑、挑高下層支撐排架、柱及牆體";
  }
  function Ms(t, e, s = {}) {
    var y;
    const o = (y = s.startPage) != null ? y : 1,
      { settings: n, cases: a } = t,
      i = e.length > 0 && e.every((w) => w.allOk),
      c = 1 + e.reduce((w, L) => w + L.steps.length, 0) - 1,
      d = `
  <section class="a4-sheet cover-sheet">
    <div class="a4-frame cover-frame">
      <div class="cover-top-tag">STRUCTURAL FORMWORK &amp; SHORING CALCULATION REPORT</div>
      <div class="cover-center">
        <div class="cover-project">${B(n.projectName)}</div>
        <h1 class="cover-title">${B(n.reportTitle || "模板支撐應力計算書")}</h1>
        <div class="cover-divider"></div>
        <div class="cover-meta-grid">
          <div><span>檢核項目總數</span><strong>${a.length} 項（共 ${c} 頁計算頁）</strong></div>
          <div><span>整體檢核狀態</span><strong class="${i ? "status-ok-text" : "status-ng-text"}">${i ? "全數檢核合格 (ALL OK)" : "尚有項目需檢討 (NG)"}</strong></div>
          <div><span>剪應力檢核模式</span><strong>${n.shearFormula === "rectangular" ? "矩形斷面最大剪應力 (1.5V/A)" : "平均剪應力 (V/A)"}</strong></div>
          <div><span>計算日期</span><strong>${B(n.date)}</strong></div>
        </div>
      </div>
      <div class="cover-sign-box">
        <div><label>設計計算</label><span>${B(n.designer || "　")}</span></div>
        <div><label>複核審查</label><span>${B(n.reviewer || "　")}</span></div>
        <div><label>技師簽章</label><span>　</span></div>
      </div>
    </div>
  </section>`,
      p = js(a).map((w) =>
        w.Fv !== void 0
          ? `<tr><td>${B(w.category)}</td><td>${B(w.spec)}</td><td class="num-col">${B(w.E)}</td><td class="num-col">${B(w.Fb)}</td><td class="num-col">${B(w.Fv)}</td></tr>`
          : `<tr><td>${B(w.category)}</td><td>${B(w.spec)}</td><td class="num-col">${B(w.E)}</td><td colspan="2">${B(w.Fb)}</td></tr>`,
      ).join(`
            `),
      h = Is(a),
      g = `
  <section class="a4-sheet">
    <div class="a4-frame">
      <div class="sheet-header">
        <span>設計依據與材料載重說明</span>
        <span>${B(n.projectName)}</span>
      </div>
      <div class="sheet-body">
      <div class="basis-body">
        <h2>壹、設計參考規範</h2>
        <ol>
          <li>結構力學設計手冊，清田清司、高須治男原著，江新煌、蔡震邦編譯。</li>
          <li>最新建築技術規則及內政部頒布「木構造建築物設計及施工技術規範」第 4.2～4.5 節。</li>
          <li>鋼結構設計學（AISC ASD 容許應力設計法）及營造安全衛生設施標準。</li>
          <li>日本建築學會 JASS 5 混凝土工程標準規範（柱、牆模板混凝土側壓力計算）。</li>
        </ol>

        <h2>貳、設計範圍</h2>
        <p>本計算書針對「<strong>${B(n.projectName)}</strong>」之${B(h)}模板與支撐系統進行結構應力、撓度、挫屈承載與緊結器拉力檢核。</p>

        <h2>參、使用模板與支撐材料性質彙整</h2>
        <table class="report-table">
          <thead>
            <tr><th>構件類別</th><th>專案採用規格</th><th>彈性係數 E / 斷面</th><th>容許彎曲應力 Fb (kg/cm²)</th><th>容許剪應力 Fv (kg/cm²)</th></tr>
          </thead>
          <tbody>
            ${p}
          </tbody>
        </table>
        <p class="basis-note">註 1：上表自動彙整本專案各計算頁實際選用之材料規格，各材料之數值依據逐項列於註 3。<br/>
        註 2：本計算書剪應力檢核採 <strong>${n.shearFormula === "rectangular" ? "矩形斷面最大剪應力 fv = 1.5V / A（木材適用）" : "平均剪應力 fv = V / A（與參考計算書一致）"}</strong>。<br/>
        註 3：材料資料來源：</p>
        <ul class="basis-note material-sources">${materialSourceList(a)
          .map((w) => `<li><strong>${B(w.name)}</strong>：${B(w.source)}</li>`)
          .join("")}</ul>

        <h2>肆、參考設計載重</h2>
        <table class="report-table">
          <tbody>
            <tr><td>混凝土單位重 (D/L，水平構件)</td><td><strong>${n.concreteUnitWeight} ton/m³</strong></td></tr>
            <tr><td>混凝土澆置衝擊載重 (Impact Load)</td><td><strong>${n.impactLoad} ton/m²</strong></td></tr>
            <tr><td>人員機具模板重活載重 (L/L)</td><td><strong>${n.liveLoad} ton/m²</strong></td></tr>
            <tr><td>混凝土側壓力單位重 (W₀，JASS 5)</td><td><strong>${n.lateralConcreteUnitWeight} kg/m³</strong></td></tr>
            <tr><td>撓度容許上限 (Deflection)</td><td><strong>δ ≤ 0.3 cm 且（主構件）δ ≤ L / 240</strong></td></tr>
          </tbody>
        </table>
      </div>
      </div>
      <div class="sheet-footer">設計說明</div>
    </div>
  </section>`,
      b = Ge(e, o),
      u = b.map(
        (w, L) => `
      <tr${w.isSide ? ' class="toc-side"' : ""}>
        <td class="num-col">${L + 1}</td>
        <td><span class="type-pill type-${w.isSide ? "side" : w.type}">${B(w.typeLabel)}</span></td>
        <td><a href="#${B(w.anchorId)}" class="toc-link">${B(w.title)}</a></td>
        <td class="num-col"><span class="badge ${w.allOk ? "badge-ok" : "badge-ng"}">${w.allOk ? "OK" : "NG"}</span></td>
        <td class="num-col">第 ${w.startPage === w.endPage ? w.startPage : `${w.startPage}～${w.endPage}`} 頁</td>
      </tr>`,
      ),
      f = b.map(
        (w, L) => `
      <tr${w.isSide ? ' class="toc-side"' : ""}>
        <td class="num-col">${L + 1}</td>
        <td><strong>${B(w.title)}</strong></td>
        <td>${w.summary.map((k) => B(k)).join("；")}</td>
        <td class="num-col"><span class="badge ${w.allOk ? "badge-ok" : "badge-ng"}">${w.allOk ? "OK" : "NG"}</span></td>
      </tr>`,
      ),
      m = wo(b, u, f, n.projectName);
    let $ = o;
    const v = a
      .map((w, L) => {
        const k = e[L];
        return k.steps
          .map((x, z) => {
            const Z = $++,
              W = z === k.steps.length - 1,
              C =
                _t(x) && (z === 0 || !_t(k.steps[z - 1]))
                  ? ` id="case-${B(w.id)}-side"`
                  : z === 0
                    ? ` id="case-${B(w.id)}"`
                    : "",
              P = Ve(x.diagramKey, w, k, n),
              H = x.properties
                .map((j) => {
                  var I;
                  return `
              <tr>
                <td>${B(j.label)}</td>
                <td class="formula-cell">${B((I = j.formula) != null ? I : "—")}</td>
                <td class="num-col"><strong>${B(j.value)}</strong> ${B(j.unit)}</td>
              </tr>`;
                })
                .join(""),
              U = x.loads
                .map((j) => {
                  var I;
                  return `
              <tr>
                <td>${B(j.label)}</td>
                <td class="formula-cell">${B((I = j.formula) != null ? I : "—")}</td>
                <td class="num-col"><strong>${B(j.value)}</strong> ${B(j.unit)}</td>
              </tr>`;
                })
                .join(""),
              J = x.checks
                .map(
                  (j) => `
              <div class="report-check-row ${j.ok ? "is-ok" : "is-ng"}">
                <div class="rc-head">
                  <span class="rc-label">${B(j.label)}</span>
                  <span class="rc-verdict">${l(j.value, j.unit === "cm" ? 3 : 2)} ${B(j.unit)} ${j.ok ? "≤" : ">"} ${B(j.limitLabel)}　<strong class="badge ${j.ok ? "badge-ok" : "badge-ng"}">${j.ok ? "OK!" : "NG!"}</strong></span>
                </div>
                <div class="rc-formula">公式：${B(j.formula)}</div>
                <div class="rc-sub">計算：${B(j.substitution)}</div>
                ${j.suggestion ? `<div class="rc-suggestion">※ 建議：${B(j.suggestion)}</div>` : ""}
              </div>`,
                )
                .join(""),
              O = W
                ? `
            <div class="config-summary-box">
              <div class="csb-title">${B(k.title)} — 配模與支撐配置摘要</div>
              <ul>
                ${k.summaryConfig.map((j) => `<li>${B(j)}</li>`).join("")}
              </ul>
            </div>`
                : "",
              D =
                x.notes.length > 0
                  ? `<div class="report-notes">${x.notes.map((j) => `<div>※ ${B(j)}</div>`).join("")}</div>`
                  : "";
            return `
          <section class="a4-sheet"${C}>
            <div class="a4-frame">
              <div class="sheet-header">
                <span>${B(k.title)}</span>
                <span>${B(n.projectName)}</span>
              </div>
              <div class="sheet-body">

              <div class="step-heading">
                <h3>${B(x.stepNumber)}、${B(x.title)}</h3>
                <p>${B(x.subtitle)}</p>
              </div>

              <div class="two-col-tables">
                <div>
                  <div class="mini-title">斷面與材料性質</div>
                  <table class="report-table compact-table">
                    <tbody>${H}</tbody>
                  </table>
                </div>
                <div>
                  <div class="mini-title">設計載重與條件</div>
                  <table class="report-table compact-table">
                    <tbody>${U}</tbody>
                  </table>
                </div>
              </div>

              <div class="span-banner">${B(x.spanInfo)}</div>

              ${P ? `<div class="report-svg-wrap">${P}</div>` : ""}

              <div class="mini-title">強度與變形檢核</div>
              <div class="report-checks">
                ${J}
              </div>

              ${D}
              ${O}
              </div>

              <div class="sheet-footer">${Z}</div>
            </div>
          </section>`;
          })
          .join("");
      })
      .join("");
    return `${s.cover === !1 ? "" : d}${s.basis === !1 ? "" : g}${s.toc === !1 ? "" : m}${v}`;
  }
  function Xe(t) {
    let e = 0;
    for (const s of t) e += s.charCodeAt(0) > 11904 ? 1 : 0.55;
    return e;
  }
  function wo(t, e, s, o) {
    const r = (b) => 26 + 17 * (Math.ceil(Xe(b.title) / 26) - 1),
      c = (b) => {
        const u = Math.ceil(Xe(b.title) / 10.5),
          f = Math.ceil(Xe(b.summary.join("；")) / 31);
        return 12 + 16.5 * Math.max(1, u, f);
      },
      d = [[]],
      p = new Set();
    let h = 0;
    const g = (b, u, f) => {
      let m = null;
      (u.forEach(($, v) => {
        const y = (m ? 0 : 76) + f[v];
        (h + y > 880 && (m || h > 0) && (d.push([]), (h = 0), (m = null)),
          m ||
            ((m = { kind: b, rows: [], cont: p.has(b) }),
            p.add(b),
            d[d.length - 1].push(m),
            (h += 76)),
          m.rows.push($),
          (h += f[v]));
      }),
        u.length ||
          (d[d.length - 1].push({ kind: b, rows: [], cont: !1 }), (h += 106)));
    };
    return (
      g("toc", e, t.map(r)),
      (h += 12),
      g("sum", s, t.map(c)),
      d
        .map((b, u) => {
          const f = b
            .map((m) =>
              m.kind === "toc"
                ? `<h2 class="toc-heading">${m.cont ? "目　錄（續）" : "目　錄"}</h2>
      <table class="report-table">
        <thead><tr><th style="width:42px">#</th><th style="width:76px">類型</th><th>計算檢核項目</th><th style="width:56px">判定</th><th style="width:88px">頁次</th></tr></thead>
        <tbody>${m.rows.join("") || '<tr><td colspan="5" style="text-align:center;color:#64748b;">尚未建立任何檢核案例</td></tr>'}</tbody>
      </table>`
                : `<h2 class="toc-heading" style="margin-top:14px;">${m.cont ? "各構件配模與支撐配置彙整表（續）" : "各構件配模與支撐配置彙整表"}</h2>
      <table class="report-table compact-table">
        <thead><tr><th style="width:36px">#</th><th style="width:160px">項目名稱</th><th>配置規格摘要</th><th style="width:56px">結果</th></tr></thead>
        <tbody>${m.rows.join("") || '<tr><td colspan="4" style="text-align:center;color:#64748b;">無資料</td></tr>'}</tbody>
      </table>`,
            )
            .join("");
          return `
  <section class="a4-sheet toc-sheet">
    <div class="a4-frame">
      <div class="sheet-header">
        <span>目錄與總檢核彙整表${d.length > 1 ? `（${u + 1}/${d.length}）` : ""}</span>
        <span>${B(o)}</span>
      </div>
      <div class="sheet-body">${f}</div>
      <div class="sheet-footer">目錄${d.length > 1 ? ` ${u + 1}` : ""}</div>
    </div>
  </section>`;
        })
        .join("")
    );
  }
  function ve(t = document) {
    const e = 1.4142857142857144;
    t.querySelectorAll(".a4-sheet").forEach((s) => {
      const o = s.querySelector(".sheet-body");
      if (o) {
        o.style.removeProperty("zoom");
        for (let n = 0; n < 4; n++) {
          const a = s.offsetWidth,
            i = s.scrollHeight;
          if (!a || i / a <= e + 0.002) break;
          const r = i - a * e,
            c = o.offsetHeight,
            d = Number(o.style.getPropertyValue("zoom") || 1),
            p = Math.max(0.72, d * Math.max(0.5, (c - r - 2) / c));
          if (Math.abs(p - d) < 0.003) break;
          (o.style.setProperty("zoom", p.toFixed(3)),
            s.classList.add("is-fitted"));
        }
      }
    });
  }
  const xo = `(${ve.toString()})(document);`;
  function ko() {
    return `
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Noto Sans TC", "Microsoft JhengHei", "PingFang TC", system-ui, sans-serif; color: #0f172a; background: #e2e8f0; }
  .print-toolbar { position: sticky; top: 0; z-index: 20; background: #0f172a; color: #f8fafc; padding: 10px 20px; display: flex; align-items: center; justify-content: space-between; gap: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
  .print-toolbar button { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; font-weight: 600; cursor: pointer; font-size: 14px; }
  .print-toolbar button:hover { background: #1d4ed8; }
  .report-container { max-width: 210mm; margin: 18px auto 40px; }
  .a4-sheet { width: 210mm; min-height: 297mm; background: #ffffff; margin: 0 auto 16px; padding: 11mm 12mm; box-shadow: 0 4px 16px rgba(15,23,42,0.14); page-break-after: always; break-after: page; display: flex; flex-direction: column; }
  .a4-sheet:last-child { page-break-after: auto; break-after: auto; }
  .a4-frame { flex: 1; border: 3px double #1e293b; padding: 10px 14px 28px; position: relative; display: flex; flex-direction: column; }
  .sheet-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid #1e293b; padding-bottom: 5px; margin-bottom: 10px; font-size: 12px; font-weight: 700; color: #1e293b; }
  .sheet-footer { position: absolute; bottom: 6px; left: 0; right: 0; text-align: center; font-size: 11.5px; color: #475569; font-weight: 600; }
  .cover-frame { justify-content: space-between; padding: 28px 28px 24px; }
  .cover-top-tag { text-align: center; letter-spacing: 2px; font-size: 11px; color: #64748b; font-weight: 700; }
  .cover-center { text-align: center; margin: auto 0; }
  .cover-project { font-size: 19px; font-weight: 700; color: #1e3a8a; margin-bottom: 18px; }
  .cover-title { font-size: 34px; letter-spacing: 6px; margin: 0 0 18px; color: #0f172a; }
  .cover-divider { width: 96px; height: 4px; background: #1d4ed8; margin: 0 auto 28px; }
  .cover-meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; max-width: 480px; margin: 0 auto; text-align: left; border: 1px solid #cbd5e1; border-radius: 6px; padding: 14px 18px; background: #f8fafc; }
  .cover-meta-grid span { display: block; font-size: 11px; color: #64748b; }
  .cover-meta-grid strong { font-size: 13.5px; color: #0f172a; }
  .status-ok-text { color: #15803d !important; }
  .status-ng-text { color: #b91c1c !important; }
  .cover-sign-box { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid #334155; }
  .cover-sign-box > div { border-right: 1px solid #334155; padding: 8px 10px; min-height: 76px; display: flex; flex-direction: column; justify-content: space-between; }
  .cover-sign-box > div:last-child { border-right: none; }
  .cover-sign-box label { font-size: 11px; color: #475569; border-bottom: 1px dashed #cbd5e1; padding-bottom: 4px; }
  .cover-sign-box span { font-size: 14px; font-weight: 600; text-align: center; }
  .basis-body h2 { font-size: 14px; margin: 14px 0 6px; color: #1e3a8a; border-left: 4px solid #1d4ed8; padding-left: 8px; }
  .basis-body ol, .basis-body p { font-size: 12.5px; line-height: 1.65; margin: 4px 0 8px; }
  .basis-note { font-size: 11.5px !important; color: #475569; background: #f8fafc; padding: 7px 10px; border-radius: 4px; border: 1px solid #e2e8f0; }
  .toc-heading { font-size: 15px; margin: 6px 0 8px; text-align: center; letter-spacing: 3px; color: #0f172a; }
  .toc-link { color: #1d4ed8; text-decoration: none; font-weight: 600; }
  .type-side { background: #e0f2fe; color: #075985; }
  .toc-side td:nth-child(3) { padding-left: 14px; }
  .report-table { width: 100%; border-collapse: collapse; font-size: 11.5px; margin-bottom: 8px; }
  .report-table th, .report-table td { border: 1px solid #cbd5e1; padding: 4.5px 7px; text-align: left; }
  .report-table th { background: #f1f5f9; font-weight: 700; color: #1e293b; }
  .compact-table td, .compact-table th { padding: 3.5px 6px; font-size: 11px; }
  .num-col { text-align: right !important; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .formula-cell { color: #475569; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10.5px; }
  .step-heading h3 { margin: 2px 0 3px; font-size: 15px; color: #0f172a; }
  .step-heading p { margin: 0 0 8px; font-size: 11.5px; color: #475569; }
  .two-col-tables { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 8px; }
  .mini-title { font-size: 11.5px; font-weight: 700; color: #1e3a8a; margin: 4px 0 4px; }
  .span-banner { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 4px; padding: 5px 10px; font-size: 11.5px; font-weight: 600; color: #1e3a8a; margin-bottom: 8px; }
  .report-svg-wrap { border: 1px solid #e2e8f0; border-radius: 4px; padding: 4px; margin-bottom: 8px; background: #ffffff; text-align: center; }
  .eng-svg { max-width: 100%; height: auto; max-height: 215px; display: block; margin: 0 auto; }
  .report-checks { display: flex; flex-direction: column; gap: 6px; }
  .report-check-row { border: 1px solid #cbd5e1; border-left: 4px solid #16a34a; border-radius: 4px; padding: 6px 9px; background: #ffffff; }
  .report-check-row.is-ng { border-left-color: #dc2626; background: #fef2f2; }
  .rc-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; margin-bottom: 3px; }
  .rc-formula, .rc-sub { font-size: 11px; color: #334155; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; line-height: 1.45; }
  .rc-suggestion { font-size: 11px; color: #b91c1c; font-weight: 600; margin-top: 3px; }
  .badge { display: inline-block; padding: 1px 6px; border-radius: 3px; font-size: 10.5px; font-weight: 700; }
  .badge-ok { background: #dcfce7; color: #166534; }
  .badge-ng { background: #fee2e2; color: #991b1b; }
  .type-pill { display: inline-block; padding: 1px 6px; border-radius: 3px; font-size: 10.5px; font-weight: 600; background: #e2e8f0; color: #1e293b; }
  .report-notes { margin-top: 8px; padding: 6px 10px; background: #fffbeb; border: 1px solid #fde68a; border-radius: 4px; font-size: 11px; color: #92400e; }
  .config-summary-box { margin-top: 8px; border: 2px double #1e293b; padding: 7px 12px; background: #f8fafc; }
  .csb-title { font-size: 12px; font-weight: 700; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin-bottom: 4px; }
  .config-summary-box ul { margin: 0; padding-left: 18px; font-size: 11.5px; line-height: 1.55; }
  @page { size: A4 portrait; margin: 0; }
  @media print {
    body { background: #ffffff !important; }
    .print-toolbar { display: none !important; }
    .report-container { margin: 0 !important; max-width: none !important; }
    .a4-sheet { margin: 0 !important; box-shadow: none !important; width: 210mm; height: 297mm; min-height: 297mm; overflow: hidden; }
  }`;
  }
  function So(t, e, s = {}) {
    const o = Ms(t, e, s);
    return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${B(t.settings.projectName)} - ${B(t.settings.reportTitle)}</title>
  <style>${ko()}</style>
</head>
<body>
  <div class="print-toolbar">
    <div><strong>${B(t.settings.projectName)}</strong> — ${B(t.settings.reportTitle)}（共 ${e.length} 項案例）</div>
    <button onclick="window.print()">列印 / 另存 PDF (A4)</button>
  </div>
  <div class="report-container">${o}</div>
<script>window.addEventListener('load',function(){${xo}});<\/script>
</body>
</html>`;
  }
  function Ts(t, e, s = 1) {
    const o = [
        "編號",
        "構件類型",
        "計算項目名稱",
        "配置摘要",
        "檢核結果",
        "注意事項",
      ],
      n = [...o.slice(0, 4), "頁次", ...o.slice(4)],
      a = Ge(e, s).map((r, c) => [
        String(c + 1),
        r.typeLabel,
        r.title,
        r.summary.join(" / "),
        `第 ${r.startPage === r.endPage ? r.startPage : `${r.startPage}～${r.endPage}`} 頁`,
        r.allOk ? "OK" : "NG",
        r.warnings.join("；"),
      ]);
    return (
      "\uFEFF" +
      [
        [
          "工程名稱",
          t.settings.projectName,
          "日期",
          t.settings.date,
          "剪應力模式",
          t.settings.shearFormula === "rectangular" ? "1.5V/A" : "V/A",
        ],
        [],
        n,
        ...a,
      ].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
        .join(`\r
`)
    );
  }
  function ye(t, e, s) {
    const o = new Blob([e], { type: s }),
      n = URL.createObjectURL(o),
      a = document.createElement("a");
    ((a.href = n),
      (a.download = t),
      document.body.appendChild(a),
      a.click(),
      document.body.removeChild(a),
      setTimeout(() => URL.revokeObjectURL(n), 1e3));
  }
  function we() {
    return {
      order: [],
      excluded: [],
      cover: !0,
      basis: !0,
      toc: !0,
      startPage: 1,
    };
  }
  function Fo(t) {
    const e = we();
    if (!t || typeof t != "object") return e;
    const s = t,
      o = (n) =>
        Array.isArray(n) ? n.filter((a) => typeof a == "string") : [];
    return {
      order: o(s.order),
      excluded: o(s.excluded),
      cover: typeof s.cover == "boolean" ? s.cover : e.cover,
      basis: typeof s.basis == "boolean" ? s.basis : e.basis,
      toc: typeof s.toc == "boolean" ? s.toc : e.toc,
      startPage:
        typeof s.startPage == "number" &&
        Number.isFinite(s.startPage) &&
        s.startPage >= 1
          ? Math.floor(s.startPage)
          : e.startPage,
    };
  }
  function xe(t, e, s = ((o) => ((o = t.exportPlan) != null ? o : we()))()) {
    const n = [];
    t.cases.forEach((d, p) => {
      const h = e[p];
      if (!h) return;
      const g = h.steps.filter(($) => !_t($)),
        b = h.steps.filter(_t),
        u = h.summaryConfig.filter(($) => $.startsWith("側模：")),
        f = h.summaryConfig.filter(($) => !$.startsWith("側模：")),
        m = h.warnings.filter(($) => $.includes("側模"));
      (n.push({
        key: d.id,
        case: d,
        result: {
          ...h,
          steps: g,
          summaryConfig: f,
          warnings: h.warnings.filter(($) => !m.includes($)),
          pageCount: g.length,
          allOk: g.every(($) => $.allOk),
        },
        isSide: !1,
        included: !0,
        title: h.title,
        typeLabel: Ot[h.caseType],
        type: h.caseType,
        allOk: g.every(($) => $.allOk),
        pages: g.length,
        startPage: 0,
        endPage: 0,
      }),
        b.length &&
          n.push({
            key: `${d.id}#side`,
            case: d,
            result: {
              ...h,
              steps: b,
              summaryConfig: u,
              warnings: m,
              pageCount: b.length,
              allOk: b.every(($) => $.allOk),
            },
            isSide: !0,
            included: !0,
            title: `${h.title}（樑寬 ${h.meta.beamWidth}cm × 樑深 ${h.meta.beamDepth}cm 側模分析）`,
            typeLabel: "樑側模",
            type: h.caseType,
            allOk: b.every(($) => $.allOk),
            pages: b.length,
            startPage: 0,
            endPage: 0,
          }));
    });
    const a = new Map(n.map((d) => [d.key, d])),
      i = [];
    for (const d of s.order) {
      const p = a.get(d);
      p && !i.includes(p) && i.push(p);
    }
    n.forEach((d, p) => {
      if (i.includes(d)) return;
      const h = n
          .slice(0, p)
          .reverse()
          .find((b) => i.includes(b)),
        g = h ? i.indexOf(h) + 1 : 0;
      i.splice(g, 0, d);
    });
    const r = new Set(s.excluded);
    let c = s.startPage;
    for (const d of i)
      ((d.included = !r.has(d.key)),
        d.included &&
          ((d.startPage = c), (d.endPage = c + d.pages - 1), (c += d.pages)));
    return i;
  }
  function se(t, e, s) {
    var a;
    const o = (a = s != null ? s : t.exportPlan) != null ? a : we(),
      n = xe(t, e, o).filter((i) => i.included);
    return {
      project: { ...t, cases: n.map((i) => i.case) },
      results: n.map((i) => i.result),
      plan: o,
    };
  }
  const Lo = ["slab", "beam", "frame", "column", "wall"];
  function Wt(t) {
    return typeof t == "object" && t !== null && !Array.isArray(t);
  }
  function Ye(t, e) {
    if (!Wt(t) || !Wt(e)) {
      if (typeof t == "number") {
        const o = typeof e == "string" ? Number(e) : e;
        return typeof o == "number" && Number.isFinite(o) ? o : t;
      }
      return typeof t == "string"
        ? typeof e == "string"
          ? e
          : t
        : typeof t == "boolean" && typeof e == "boolean"
          ? e
          : t;
    }
    const s = { ...t };
    for (const o of Object.keys(t)) o in e && (s[o] = Ye(t[o], e[o]));
    for (const o of Object.keys(e))
      if (!(o in s)) {
        const n = e[o];
        (typeof n == "number"
          ? Number.isFinite(n)
          : typeof n == "string" || typeof n == "boolean") && (s[o] = n);
      }
    return s;
  }
  function ke(t, e) {
    var n;
    const s = t[e];
    if (s && s.presetId && PRESET_ALIASES[s.presetId]) {
      const a = at(s.presetId);
      return ((a.count = (n = s.count) != null ? n : 1), (t[e] = a), 1);
    }
    const o = s != null && s.presetId ? uo[s.presetId] : void 0;
    if (s && o && s.A === o.A && s.I === o.I && s.Z === o.Z) {
      const a = at(s.presetId);
      return ((a.count = (n = s.count) != null ? n : 1), (t[e] = a), 1);
    }
    return 0;
  }
  function Eo(t) {
    let e = 0;
    const s = t;
    for (const o of ["joist", "stringer", "waler"]) e += ke(s, o);
    return (
      Wt(s.secondary) && (e += ke(s.secondary, "member")),
      Wt(s.sideForm) &&
        ((e += ke(s.sideForm, "joist")), (e += ke(s.sideForm, "waler"))),
      e
    );
  }
  function jo(t) {
    if (!Wt(t) || !Lo.includes(t.type)) return null;
    const e = vs(t.type),
      s = Ye(e, t);
    return (
      (s.type = e.type),
      (typeof t.id != "string" || !t.id) && (s.id = Ht(s.type)),
      Eo(s),
      s
    );
  }
  function As(t) {
    if (!Wt(t) || !Wt(t.settings) || !Array.isArray(t.cases)) return null;
    const e = Ye(de(), t.settings);
    (e.shearFormula !== "average" &&
      e.shearFormula !== "rectangular" &&
      (e.shearFormula = "average"),
      typeof e.targetMaxRatio != "number" || !Number.isFinite(e.targetMaxRatio)
        ? (e.targetMaxRatio = 0.88)
        : (e.targetMaxRatio = Math.min(1, Math.max(0.5, e.targetMaxRatio))));
    const s = new Set(),
      o = [];
    for (const n of t.cases) {
      const a = jo(n);
      a && (s.has(a.id) && (a.id = Ht(a.type)), s.add(a.id), o.push(a));
    }
    return { version: 1, settings: e, cases: o, exportPlan: Fo(t.exportPlan) };
  }
  function Io(t, e, s) {
    const o = s.concreteUnitWeight * 1e3,
      n = Math.max(1, t.beamDepth - t.slabThickness),
      i = (e.pressureHeight === "panel" ? n : t.beamDepth) / 100,
      r = o * i,
      c = r / 1e4,
      d = e.useWaler !== !1,
      p = ge(
        d
          ? [
              [e.joist, "側模角材"],
              [e.waler, "側模直向貫材"],
            ]
          : [[e.joist, "側模角材"]],
      ),
      h =
        e.pressureHeight === "panel"
          ? `側模高 ${l(i, 2)} m（樑深 ${t.beamDepth} − 版厚 ${t.slabThickness} cm）`
          : `樑深 ${l(i, 2)} m`,
      g = e.plywood.thickness,
      b = (1 * g * g) / 6,
      u = (1 * g ** 3) / 12,
      f = g,
      m = dt({
        w: c,
        L: e.joistSpacing,
        A: f,
        I: u,
        Z: b,
        E: e.plywood.E,
        Fb: e.plywood.Fb,
        Fv: e.plywood.Fv,
        model: "continuous",
        shearFormula: s.shearFormula,
        checkL240: !1,
        memberLabel: "側模襯板（角材）",
      }),
      $ = (O, D, j) =>
        O.map((I) => ({
          ...I,
          id: `side-${D}-${I.id}`,
          label: `側模${j}－${I.label}`,
        })),
      v = {
        stepNumber: "五",
        title: `樑側模分析 — 設計襯板：(${e.plywood.name})`,
        subtitle: `設計條件：取 1 cm 寬，${h}，混凝土單位重 ${o} kg/m³`,
        properties: [
          {
            label: "剖面模數 (Z)",
            formula: `1×${g}²/6`,
            value: l(b, 3),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula: `1×${g}³/12`,
            value: l(u, 3),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula: `1×${g}`,
            value: l(f, 2),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(e.plywood.E, 0), unit: "kg/cm²" },
          { label: "容許應力 (Fb)", value: l(e.plywood.Fb, 1), unit: "kg/cm²" },
          { label: "容許剪力 (Fv)", value: l(e.plywood.Fv, 1), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: "混凝土側向壓力 (p)",
            formula: `${o} × ${l(i, 2)}`,
            value: l(r, 1),
            unit: "kg/m²",
          },
          {
            label: "單位線載重 (w)",
            formula: `${l(c, 4)} kg/cm² × 1 cm`,
            value: l(c, 4),
            unit: "kg/cm",
          },
          {
            label: "總側力 (W)",
            formula: `${l(c, 4)} × ${e.joistSpacing} cm`,
            value: l(c * e.joistSpacing, 2),
            unit: "kg",
          },
        ],
        spanInfo: `模板支距 L1 = ${e.joistSpacing} cm（側模角材間距，連續樑分析）；側模露出高度 ${l(n, 0)} cm`,
        checks: $(m.checks, "ply", "襯板"),
        notes: [],
        allOk: m.allOk,
        diagramKey: "beam-side",
      },
      y = St(e.joist),
      w = c * e.joistSpacing,
      L = dt({
        w,
        L: e.tieSpacing,
        A: y.shearA,
        I: y.I,
        Z: y.Z,
        E: e.joist.E,
        Fb: e.joist.Fb,
        Fv: e.joist.Fv,
        model: "continuous",
        shearFormula: s.shearFormula,
        isSteel: e.joist.kind === "steel",
        checkL240: !1,
        memberLabel: "側模角材（緊結器）",
      }),
      k = d && e.checkWaler === !0,
      x = k
        ? e.walerTieSpacing && e.walerTieSpacing > 0
          ? e.walerTieSpacing
          : n
        : e.joistSpacing,
      z = d ? St(e.waler) : null,
      Z = c * e.tieSpacing,
      W =
        k && z
          ? dt({
              w: Z,
              L: x,
              A: z.shearA,
              I: z.I,
              Z: z.Z,
              E: e.waler.E,
              Fb: e.waler.Fb,
              Fv: e.waler.Fv,
              model: "continuous",
              shearFormula: s.shearFormula,
              isSteel: e.waler.kind === "steel",
              checkL240: !0,
              memberLabel: "側模直向貫材",
            })
          : null,
      E = k ? x : e.joistSpacing,
      C = c * E * e.tieSpacing,
      P = e.tie.allowableTensionKg,
      H = {
        id: "side-tie",
        label: "側模緊結器容許拉力檢核",
        formula: k
          ? "T = (γ × H) × 貫材緊結器垂直間距 × 緊結器水平間距 ≤ T_allow"
          : "T = (γ × H) × 角材間距 × 緊結器間距 ≤ T_allow",
        substitution: `(${s.concreteUnitWeight} × ${l(i, 2)}) × ${l(E / 100, 2)} × ${l(e.tieSpacing / 100, 2)} = ${l(C / 1e3, 3)} t = ${l(C, 1)} kg/支 vs ${P} kg/支`,
        value: C,
        unit: "kg/支",
        limit: P,
        limitLabel: `${P} kg/支`,
        ratio: C / Math.max(P, 1),
        ok: C <= P,
        suggestion:
          C > P
            ? "側模緊結器拉力超限，請縮小緊結器間距或提升螺栓桿規格。"
            : void 0,
      },
      U = [
        ...$(L.checks, "joist", "角材"),
        ...(W ? $(W.checks, "waler", "直向貫材") : []),
        H,
      ],
      J = {
        stepNumber: "六",
        title: `樑側模分析 — 設計角材：(${e.joist.name})${k ? "、直向貫材" : ""} 與緊結器`,
        subtitle: `使用 ${y.count} 支角材 @${e.joistSpacing} cm；${k && z ? `直向貫材 ${e.waler.name}×${z.count}支 @${e.tieSpacing} cm（緊結器垂直 @${l(x, 0)} cm）；` : ""}${e.tie.name} 作為緊結器，水平間距 @${e.tieSpacing} cm`,
        properties: [
          { label: "剖面模數 (Z)", value: l(y.Z, 2), unit: "cm³" },
          { label: "慣性矩 (I)", value: l(y.I, 2), unit: "cm⁴" },
          { label: "斷面積 (A)", value: l(y.A, 2), unit: "cm²" },
          { label: "彈性係數 (E)", value: l(e.joist.E, 0), unit: "kg/cm²" },
          { label: "容許應力 (Fb)", value: l(e.joist.Fb, 1), unit: "kg/cm²" },
          { label: "容許剪力 (Fv)", value: l(e.joist.Fv, 1), unit: "kg/cm²" },
          ...(k && z
            ? [
                { label: "直向貫材模數 (Z_w)", value: l(z.Z, 2), unit: "cm³" },
                {
                  label: "直向貫材慣性矩 (I_w)",
                  value: l(z.I, 2),
                  unit: "cm⁴",
                },
              ]
            : []),
        ],
        loads: [
          {
            label: "單位長度側向力 (w)",
            formula: `${l(c, 4)} kg/cm² × ${e.joistSpacing} cm`,
            value: l(w, 3),
            unit: "kg/cm",
          },
          {
            label: "總重量 (W)",
            formula: `${l(w, 3)} × ${e.tieSpacing} cm`,
            value: l(w * e.tieSpacing, 1),
            unit: "kg",
          },
          ...(k
            ? [
                {
                  label: "直向貫材線載重 (w_w)",
                  formula: `${l(c, 4)} kg/cm² × ${e.tieSpacing} cm`,
                  value: l(Z, 3),
                  unit: "kg/cm",
                },
              ]
            : []),
          { label: "緊結器拉力 (T)", value: l(C, 1), unit: "kg/支" },
          d
            ? {
                label: k ? "直向貫材（結構檢核）" : "直向貫材（配置）",
                value: `${e.waler.name}×${Math.max(1, e.waler.count)}支 @${e.tieSpacing}${k ? `（垂直支距 ${l(x, 0)} cm）` : ""}`,
                unit: k ? "" : "cm",
              }
            : {
                label: "直向貫材",
                value: "不使用（橫向角材直接以緊結器固定）",
                unit: "",
              },
        ],
        spanInfo: k
          ? `角材支距 L = ${e.tieSpacing} cm（直向貫材水平間距）；直向貫材支距 L_w = ${l(x, 0)} cm（緊結器垂直間距，連續樑分析）`
          : `假設角材最大支距 L = ${e.tieSpacing} cm（緊結器間距，連續樑分析）`,
        checks: U,
        notes: [
          d
            ? k
              ? `已啟用直向貫材結構檢核：橫向角材支承於直向貫材，直向貫材再由垂直間距 @${l(x, 0)} cm 之緊結器拉結固定，緊結器拉力以「側壓 × ${l(x, 0)} cm × ${e.tieSpacing} cm」檢核。`
              : "緊結器拉力依寶清段計算書以「側壓 × 角材間距 × 緊結器間距」計算，即每道側模角材高度皆設一排緊結器；若緊結器改依直向貫材垂直間距設置，可於側模設計勾選「檢核直向貫材與垂直緊結器間距」。"
            : "未使用直向貫材：側模角材（橫向）直接以緊結器固定，每道角材高度皆設一排緊結器，緊結器拉力 = 側壓 × 角材間距 × 緊結器間距。",
        ],
        allOk: U.every((O) => O.ok),
        diagramKey: "beam-side",
      };
    return {
      steps: [v, J],
      warnings: p,
      summary: `側模：${e.plywood.name}、角材 ${e.joist.name} @${e.joistSpacing}、${k ? `直向貫材 ${e.waler.name}×${Math.max(1, e.waler.count)}支(垂直@${l(x, 0)})、` : ""}緊結器 ${e.tie.name} @${e.tieSpacing} cm${d ? "" : "（不使用直向貫材）"}`,
      meta: { sidePressureKgM2: r, sideTieKg: C, sidePanelH: n },
    };
  }
  function Jt(t, e) {
    var mt;
    const s = ge([
        [t.joist, "樑底角材"],
        [t.stringer, "樑底貫材"],
      ]),
      o = t.beamDepth / 100,
      n = e.concreteUnitWeight,
      a = e.liveLoad,
      i = e.impactLoad,
      r = n * o,
      c = a + i,
      d = r + c,
      p = d / 10,
      h = 1,
      g = t.plywood.thickness,
      b = (h * g * g) / 6,
      u = (h * Math.pow(g, 3)) / 12,
      f = h * g,
      m = t.joist.b * Math.max(1, Math.round(t.joist.count || 1)),
      $ = Math.max(2, (t.beamWidth - t.joistCount * m) / (t.joistCount - 1)),
      v = $ + t.plywoodSpanAdd,
      y = dt({
        w: p,
        L: v,
        Lshear: v,
        A: f,
        I: u,
        Z: b,
        E: t.plywood.E,
        Fb: t.plywood.Fb,
        Fv: t.plywood.Fv,
        model: "simple",
        shearFormula: e.shearFormula,
        checkL240: !1,
        memberLabel: "樑底模板",
      }),
      w = {
        stepNumber: "一",
        title: `設計模板：(${t.plywood.name})`,
        subtitle: `樑寬 ${t.beamWidth} cm × 樑深 ${t.beamDepth} cm，木板性質：取長 1 cm × 厚 ${g} cm 分析`,
        properties: [
          {
            label: "剖面模數 (Z)",
            formula: `bh²/6 = 1×${g}²/6`,
            value: l(b, 3),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula: `bh³/12 = 1×${g}³/12`,
            value: l(u, 3),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula: `b×h = 1×${g}`,
            value: l(f, 2),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(t.plywood.E, 0), unit: "kg/cm²" },
          { label: "容許應力 (Fb)", value: l(t.plywood.Fb, 1), unit: "kg/cm²" },
          { label: "容許剪力 (Fv)", value: l(t.plywood.Fv, 1), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: "樑混凝土重 (D/L)",
            formula: `${n} × ${l(o, 2)} m`,
            value: l(r, 3),
            unit: "ton/m²",
          },
          {
            label: "活載重 + 衝擊載重",
            formula: `${a} + ${i}`,
            value: l(c, 2),
            unit: "ton/m²",
          },
          { label: "總設計面載重 (w)", value: l(d, 3), unit: "ton/m²" },
          { label: "單位線載重 (1cm寬)", value: l(p, 4), unit: "kg/cm" },
        ],
        spanInfo: `樑底配置 ${t.joistCount} 支角材，模板最大淨支距 L_net = (${t.beamWidth} - ${t.joistCount}×${l(m, 1)}) / ${t.joistCount - 1} = ${l($, 1)} cm，採 L = ${l(v, 1)} cm 分析`,
        checks: y.checks,
        notes: s.filter((X) => X.includes("斷面性質不合理")),
        allOk: y.allOk,
        diagramKey: "beam-section",
      },
      L = St(t.joist),
      k =
        t.joistCount <= 2 ? t.beamWidth / 2 : t.beamWidth / (t.joistCount - 1),
      x = k / 100,
      z = d * x,
      Z = z * 10,
      W = Math.max(1, Math.round(t.stringer.count || 1)),
      E = Math.max(5, t.stringerSpacing - t.stringer.b * W),
      C = E + t.joistSpanAdd,
      P = dt({
        w: Z,
        L: C,
        Lshear: C,
        A: L.shearA,
        I: L.I,
        Z: L.Z,
        E: t.joist.E,
        Fb: t.joist.Fb,
        Fv: t.joist.Fv,
        model: "continuous",
        shearFormula: e.shearFormula,
        isSteel: t.joist.kind === "steel",
        checkL240: !0,
        memberLabel: "樑底角材",
      }),
      H = {
        stepNumber: "二",
        title: `設計角材：(${t.joist.b}cm × ${t.joist.h}cm)`,
        subtitle: `樑底共配置 ${t.joistCount} 支縱向角材（有效分攤寬度 ${l(k, 1)} cm）`,
        properties: [
          {
            label: "剖面模數 (Z)",
            formula:
              t.joist.kind === "wood"
                ? `${L.count}×${t.joist.b}×${t.joist.h}²/6`
                : "型鋼斷面表",
            value: l(L.Z, 2),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula:
              t.joist.kind === "wood"
                ? `${L.count}×${t.joist.b}×${t.joist.h}³/12`
                : "型鋼斷面表",
            value: l(L.I, 2),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula:
              t.joist.kind === "wood"
                ? `${L.count}×${t.joist.b}×${t.joist.h}`
                : "型鋼斷面表",
            value: l(L.A, 2),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(t.joist.E, 0), unit: "kg/cm²" },
          { label: "容許應力 (Fb)", value: l(t.joist.Fb, 1), unit: "kg/cm²" },
          { label: "容許剪力 (Fv)", value: l(t.joist.Fv, 1), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: "線載重 (ton/m)",
            formula: `${l(d, 3)} × ${l(x, 2)} m`,
            value: l(z, 3),
            unit: "ton/m",
          },
          { label: "設計線載重 (w)", value: l(Z, 2), unit: "kg/cm" },
        ],
        spanInfo: `貫材縱向間距 @${t.stringerSpacing} cm，淨支距 L_net = ${t.stringerSpacing} - ${t.stringer.b}×${W} = ${l(E, 1)} cm，計算時採 L = ${l(C, 1)} cm（連續樑分析）`,
        checks: P.checks,
        notes: [],
        allOk: P.allOk,
      },
      U = St(t.stringer),
      J = d * (t.stringerSpacing / 100),
      O = J * 10,
      D = Math.min(4, Math.max(1, Math.round(t.propRows)));
    const sd = Math.max(0, Number(t.stringerSpanDeduct) || 0);
    let j = "simple",
      I = Math.max(10, t.beamWidth - sd),
      R = "一排 2 支支撐（貫材簡支樑）";
    D === 1
      ? ((j = "cantilever"),
        (I = Math.max(15, t.beamWidth / 2 + 15)),
        (R = "一排 1 支中央支撐（貫材懸臂樑）"))
      : D === 3
        ? ((j = "twoSpan"),
          (I = Math.max(10, (t.beamWidth - sd) / 2)),
          (R = "一排 3 支支撐（貫材二跨連續樑）"))
        : D === 4 &&
          ((j = "threeSpan"),
          (I = Math.max(10, (t.beamWidth - sd) / 3)),
          (R = "一排 4 支支撐（貫材三跨連續樑）"));
    const K = t.stringerSpanOverride > 0 ? t.stringerSpanOverride : I,
      q = dt({
        w: O,
        L: K,
        Lshear: K,
        A: U.shearA,
        I: U.I,
        Z: U.Z,
        E: t.stringer.E,
        Fb: t.stringer.Fb,
        Fv: t.stringer.Fv,
        model: j,
        shearFormula: e.shearFormula,
        isSteel: t.stringer.kind === "steel",
        checkL240: !1,
        memberLabel: "樑底貫材",
      }),
      G = {
        stepNumber: "三",
        title: `設計貫材：(${t.stringer.b}cm × ${t.stringer.h}cm)`,
        subtitle: `${t.stringer.name} @${t.stringerSpacing} cm${U.count > 1 ? `（並排 ${U.count} 支）` : ""} — ${R}`,
        properties: [
          {
            label: "剖面模數 (Z)",
            formula:
              t.stringer.kind === "wood"
                ? `${U.count}×${t.stringer.b}×${t.stringer.h}²/6`
                : "型鋼斷面表",
            value: l(U.Z, 2),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula:
              t.stringer.kind === "wood"
                ? `${U.count}×${t.stringer.b}×${t.stringer.h}³/12`
                : "型鋼斷面表",
            value: l(U.I, 2),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula:
              t.stringer.kind === "wood"
                ? `${U.count}×${t.stringer.b}×${t.stringer.h}`
                : "型鋼斷面表",
            value: l(U.A, 2),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(t.stringer.E, 0), unit: "kg/cm²" },
          {
            label: "容許應力 (Fb)",
            value: l(t.stringer.Fb, 1),
            unit: "kg/cm²",
          },
          {
            label: "容許剪力 (Fv)",
            value: l(t.stringer.Fv, 1),
            unit: "kg/cm²",
          },
        ],
        loads: [
          {
            label: "分攤線載重 (ton/m)",
            formula: `${l(d, 3)} × ${l(t.stringerSpacing / 100, 2)} m`,
            value: l(J, 3),
            unit: "ton/m",
          },
          { label: "設計線載重 (w)", value: l(O, 2), unit: "kg/cm" },
        ],
        spanInfo: `${R}，貫材計算支距 L = ${l(K, 1)} cm${t.stringerSpanOverride > 0 ? "（使用者覆寫）" : D === 1 ? "" : `（樑寬 ${t.beamWidth} − 扣除 ${l(sd, 1)} cm${D === 3 ? "，÷2" : D === 4 ? "，÷3" : ""}）`}`,
        checks: q.checks,
        notes: [],
        allOk: q.allOk,
      },
      st = Math.max(
        10,
        t.floorHeight -
          t.beamDepth -
          t.plywood.thickness -
          t.joist.h -
          t.stringer.h,
      ),
      propInfo = propBracedLength(st, t.bracedLengthOverride),
      nt = propInfo.L,
      V = Ne({
        K: t.prop.K,
        L: nt,
        r: t.prop.r,
        A: t.prop.A,
        E: t.prop.E,
        Fy: t.prop.Fy,
      }),
      tt = { 1: 1, 2: 0.5, 3: 0.625, 4: 1.1 / 3 },
      N = {
        1: "k = 1（單支承受全排荷重）",
        2: "k = 1/2（簡支，兩支平均分擔）",
        3: "k = 0.625（二跨連續，中間支點反力 1.25wL ÷ 全排 2wL）",
        4: "k = 0.367（三跨連續，內支點反力 1.1wL ÷ 全排 3wL）",
      },
      Q = tt[D],
      pt = (t.beamWidth / 100) * Q,
      ut = d * pt * (t.propSpacing / 100),
      it = ut * 1e3,
      et = t.prop.testLoadKg / t.prop.testSafetyFactor,
      Bt = [];
    if (st > 350) {
      const ot = propTieNote(st, propInfo, "樑底支柱");
      (Bt.push(ot), s.push(ot));
    }
    for (const ot of ws(V.lambda, nt)) (Bt.push(ot), s.push(ot));
    const ft = [
        {
          id: "beam-prop-buckling",
          label: "樑底鋼管支撐挫屈承載檢核 (AISC ASD)",
          formula: `λ = KL/r = ${l(V.lambda, 3)} ${V.isSlender ? ">" : "≤"} Cc = ${l(V.Cc, 3)}；${V.formulaText}`,
          substitution: `Fa = ${l(V.Fa, 2)} kg/cm²；P = ${l(d, 3)} × ${l(pt, 3)} × ${l(t.propSpacing / 100, 2)} = ${l(ut, 3)} t vs Fa×A = ${l(V.allowableLoadTon, 3)} t`,
          value: ut,
          unit: "t",
          limit: V.allowableLoadTon,
          limitLabel: `Fa×A = ${l(V.allowableLoadTon, 3)} t`,
          ratio: ut / Math.max(V.allowableLoadTon, 1e-6),
          ok: ut <= V.allowableLoadTon,
          suggestion:
            ut > V.allowableLoadTon
              ? "樑底單支鋼管荷重過高，請增加每排支撐支數（1→2→3 排）、縮小縱向間距，或增設水平繫桿。"
              : void 0,
        },
        {
          id: "beam-prop-test",
          label: "試驗報告容許強度檢核",
          formula: `容許強度 = ${t.prop.testLoadKg} / ${t.prop.testSafetyFactor}`,
          substitution: `P = ${l(it, 1)} kg vs 容許強度 = ${l(et, 1)} kg`,
          value: it,
          unit: "kg",
          limit: et,
          limitLabel: `${l(et, 0)} kg`,
          ratio: it / Math.max(et, 1e-6),
          ok: it <= et,
          suggestion:
            it > et
              ? "單支荷重超過試驗容許值，請增加支撐排數或縮小間距。"
              : void 0,
        },
      ],
      wt = {
        stepNumber: "四",
        title: "設計支撐 (樑底鋼管支柱)",
        subtitle: `${t.prop.description}，一排 ${D} 支、縱向 @${t.propSpacing} cm`,
        properties: [
          { label: "剖面模數 (Z)", value: l(t.prop.Z, 3), unit: "cm³" },
          { label: "慣性矩 (I)", value: l(t.prop.I, 3), unit: "cm⁴" },
          { label: "斷面積 (A)", value: l(t.prop.A, 2), unit: "cm²" },
          {
            label: "轉動半徑 (r)",
            formula: "(I/A)^0.5",
            value: l(t.prop.r, 3),
            unit: "cm",
          },
          { label: "降伏應力 (Fy)", value: l(t.prop.Fy, 0), unit: "kg/cm²" },
          { label: "彈性係數 (E)", value: l(t.prop.E, 0), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: "支柱無側撐長 (L)",
            formula: propLengthFormula(
              st,
              `${t.floorHeight} - ${t.beamDepth} - ${t.plywood.thickness} - ${t.joist.h} - ${t.stringer.h}`,
              propInfo,
            ),
            value: l(nt, 1),
            unit: "cm",
          },
          { label: "細長比 (λ = KL/r)", value: l(V.lambda, 3), unit: "" },
          { label: "曲度係數 (Cc)", value: l(V.Cc, 3), unit: "" },
          { label: "容許壓應力 (Fa)", value: l(V.Fa, 2), unit: "kg/cm²" },
          {
            label: "支撐荷重分配係數 (k)",
            formula: N[D],
            value: l(Q, 3),
            unit: "",
          },
          {
            label: "單支最大荷重 (P)",
            formula: `k × w × B × s = ${l(Q, 3)} × ${l(d, 3)} × ${l(t.beamWidth / 100, 2)} × ${l(t.propSpacing / 100, 2)}`,
            value: l(ut, 3),
            unit: "t",
          },
        ],
        spanInfo: `樑底一排配置 ${D} 支鋼管支撐（${N[D]}，最大分攤樑寬 ${l(pt * 100, 1)} cm），沿樑縱向間距 @${t.propSpacing} cm（樓層高 ${t.floorHeight} cm，樑深 ${t.beamDepth} cm）`,
        checks: ft,
        notes: Bt,
        allOk: ft.every((ot) => ot.ok),
        diagramKey: "beam-shoring",
      },
      gt = [w, H, G, wt],
      $t =
        (mt = t.sideForm) != null && mt.enabled ? Io(t, t.sideForm, e) : null;
    $t && (gt.push(...$t.steps), s.push(...$t.warnings));
    const X = gt.flatMap((ot) => ot.checks),
      vt = Math.max(...X.map((ot) => ot.ratio));
    return {
      caseId: t.id,
      caseType: "beam",
      title: t.title,
      allOk: gt.every((ot) => ot.allOk),
      maxRatio: vt,
      summaryConfig: [
        `樑斷面：${t.beamWidth}×${t.beamDepth} cm`,
        `${t.plywood.name} (${t.plywood.thickness} cm)`,
        `角材：(${t.joist.b}×${t.joist.h}cm) 共${t.joistCount}支`,
        `貫材：(${t.stringer.b}×${t.stringer.h}cm${U.count > 1 ? `×${U.count}支` : ""}) @${t.stringerSpacing} cm`,
        `一排 ${D} 支鋼管支撐 @${t.propSpacing} cm${propInfo.mode === "net" ? "" : `（淨高 ${l(st, 0)}cm，繫條分段 L=${l(nt, 0)}cm）`}`,
        ...($t ? [$t.summary] : []),
      ],
      steps: gt,
      warnings: s,
      pageCount: gt.length,
      meta: {
        beamWidth: t.beamWidth,
        beamDepth: t.beamDepth,
        plyNetSpan: $,
        plyCalcSpan: v,
        joistTribCm: k,
        strCalcSpan: K,
        propL: nt,
        propNetH: st,
        propLoadTon: ut,
        propAllowTon: V.allowableLoadTon,
        ...($t ? $t.meta : {}),
      },
    };
  }
  function Cs(t, e, s) {
    const o = s === "column",
      n = o ? "柱" : "牆",
      a = ge([
        [t.joist, `${n}角材`],
        [t.waler, `${n}貫材`],
      ]),
      i = e.lateralConcreteUnitWeight,
      r = t.upperZoneHeight <= 0 ? 0 : Math.min(t.height, t.upperZoneHeight),
      c = r > 1e-9 && r < t.height - 1e-9,
      d = o ? void 0 : t.wallLengthOver3m !== !1,
      p = Ke({
        member: s,
        heightM: t.height,
        upperEvalHeightM: r,
        W0: i,
        pouringRate: t.pouringRate,
        wallLengthOver3m: d,
      }),
      h = p.bottomPressureKgCm2,
      g = p.upperPressureKgCm2;
    t.height > 4 &&
      a.push(
        `${n}高 ${l(t.height, 2)} m 超過 JASS 5 側壓力表適用範圍（H ≤ 4.0 m），本計算依公式外插，請確認澆置分層或改採液壓 W₀H 複核。`,
      );
    const b = (X) => `${X}【上部 ${l(r, 2)}m 範圍】`,
      u = (X, vt, mt) =>
        X.map((ot) => ({ ...ot, id: `${ot.id}-${vt}`, label: mt(ot.label) })),
      f = o ? "simple" : "continuous",
      m = 1,
      $ = t.plywood.thickness,
      v = (m * $ * $) / 6,
      y = (m * Math.pow($, 3)) / 12,
      w = m * $,
      L = h * 1,
      k = L * t.joistSpacing,
      x = dt({
        w: L,
        L: t.joistSpacing,
        Lshear: t.joistSpacing,
        A: w,
        I: y,
        Z: v,
        E: t.plywood.E,
        Fb: t.plywood.Fb,
        Fv: t.plywood.Fv,
        model: f,
        shearFormula: e.shearFormula,
        checkL240: t.plyCheckL240 === !0,
        checkAbs: t.plyCheckAbs !== !1,
        memberLabel: `${n}襯板`,
      }),
      z = {
        stepNumber: "一",
        title: `設計襯板：(${t.plywood.name})`,
        subtitle: `${n}高 H = ${t.height} m，混凝土單位重 W₀ = ${i} kg/m³，澆置速度 R = ${t.pouringRate} m/hr（JASS 5${o ? "" : d ? "，牆長 > 3 m" : "，牆長 ≤ 3 m"}）`,
        properties: [
          {
            label: "剖面模數 (Z)",
            formula: `1×${$}²/6`,
            value: l(v, 3),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula: `1×${$}³/12`,
            value: l(y, 3),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula: `1×${$}`,
            value: l(w, 2),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(t.plywood.E, 0), unit: "kg/cm²" },
          { label: "容許應力 (Fb)", value: l(t.plywood.Fb, 1), unit: "kg/cm²" },
          { label: "容許剪力 (Fv)", value: l(t.plywood.Fv, 1), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: `底部高 ${t.height}m 最大側向壓力`,
            formula: p.formulaDesc,
            value: l(p.bottomPressureKgM2, 1),
            unit: "kg/m²",
          },
          {
            label: `上部高 ${l(r, 2)}m 側向壓力`,
            formula: p.upperFormulaDesc,
            value: l(p.upperPressureKgM2, 1),
            unit: "kg/m²",
          },
          {
            label: "單位線載重 (w)",
            formula: `${l(h, 4)} kg/cm² × 1 cm`,
            value: l(L, 4),
            unit: "kg/cm",
          },
          {
            label: "總側力 (W)",
            formula: `${l(L, 4)} × ${t.joistSpacing} cm`,
            value: l(k, 2),
            unit: "kg",
          },
        ],
        spanInfo: `模板支距 L1 = ${t.joistSpacing} cm（${o ? "直" : "立"}向角材間距 @${t.joistSpacing} cm，${o ? "簡支樑" : "連續樑"}分析；襯板以底部最大側壓檢核，已涵蓋上部範圍）`,
        checks: x.checks,
        notes: a.filter((X) => X.includes("斷面性質不合理")),
        allOk: x.allOk,
      },
      Z = St(t.joist),
      W = {
        A: Z.shearA,
        I: Z.I,
        Z: Z.Z,
        E: t.joist.E,
        Fb: t.joist.Fb,
        Fv: t.joist.Fv,
        model: "continuous",
        shearFormula: e.shearFormula,
        isSteel: t.joist.kind === "steel",
        checkL240: !0,
        memberLabel: `${n}角材`,
      },
      E = h * t.joistSpacing,
      C = E * t.walerSpacing,
      P = dt({ ...W, w: E, L: t.walerSpacing, Lshear: t.walerSpacing }),
      H = g * t.joistSpacing,
      U = c
        ? dt({
            ...W,
            w: H,
            L: t.walerUpperSpacing,
            Lshear: t.walerUpperSpacing,
            memberLabel: `上部${n}角材（上部貫材）`,
          })
        : null,
      J = [...P.checks, ...(U ? u(U.checks, "upper", b) : [])],
      O = (X, vt, mt) => {
        if (X.kind === "wood") {
          const cs =
            mt === "Z"
              ? `${X.b}×${X.h}²/6`
              : mt === "I"
                ? `${X.b}×${X.h}³/12`
                : `${X.b}×${X.h}`;
          return `${vt.count}×${cs}`;
        }
        const ot =
          mt === "Z" ? vt.singleZ : mt === "I" ? vt.singleI : vt.singleA;
        return vt.count > 1 ? `${vt.count}×${l(ot, 3)}` : "型鋼斷面表";
      },
      D = {
        stepNumber: "二",
        title: `設計角材：(${t.joist.b}cm × ${t.joist.h}cm)`,
        subtitle: `${t.joist.name} @${t.joistSpacing} cm（考慮連續樑）`,
        properties: [
          {
            label: "剖面模數 (Z)",
            formula: O(t.joist, Z, "Z"),
            value: l(Z.Z, 2),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula: O(t.joist, Z, "I"),
            value: l(Z.I, 2),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula: O(t.joist, Z, "A"),
            value: l(Z.A, 2),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(t.joist.E, 0), unit: "kg/cm²" },
          { label: "容許應力 (Fb)", value: l(t.joist.Fb, 1), unit: "kg/cm²" },
          { label: "容許剪力 (Fv)", value: l(t.joist.Fv, 1), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: "單位長度側向力 (w)",
            formula: `${l(h, 4)} kg/cm² × ${t.joistSpacing} cm`,
            value: l(E, 3),
            unit: "kg/cm",
          },
          {
            label: "單跨總側力 (W)",
            formula: `${l(E, 3)} × ${t.walerSpacing} cm`,
            value: l(C, 1),
            unit: "kg",
          },
          ...(c
            ? [
                {
                  label: "上部單位長度側向力 (w_up)",
                  formula: `${l(g, 4)} kg/cm² × ${t.joistSpacing} cm`,
                  value: l(H, 3),
                  unit: "kg/cm",
                },
              ]
            : []),
        ],
        spanInfo: `下部貫材支距 L = ${t.walerSpacing} cm${c ? `；上部貫材支距 L = ${t.walerUpperSpacing} cm` : "（全高統一間距）"}（連續樑分析）`,
        checks: J,
        notes: [],
        allOk: J.every((X) => X.ok),
      },
      j = St(t.waler),
      I = {
        A: j.shearA,
        I: j.I,
        Z: j.Z,
        E: t.waler.E,
        Fb: t.waler.Fb,
        Fv: t.waler.Fv,
        model: "continuous",
        shearFormula: e.shearFormula,
        isSteel: t.waler.kind === "steel",
        checkL240: !0,
        memberLabel: `${n}貫材`,
      },
      // 柱：無穿柱拉桿時，貫材（柱箍）跨越柱寬，兩端由柱外側緊結器支承，以簡支樑檢核。
      noThru = o && t.throughTie === !1,
      colB = Math.max(1, Number(t.columnWidth) || 0),
      wSpan = noThru
        ? colB + 2 * (t.plywood.thickness + t.joist.h)
        : t.tieSpacing,
      Iw = noThru ? { ...I, model: "simple" } : I,
      R = h * t.walerSpacing,
      K = R * wSpan,
      q = dt({ ...Iw, w: R, L: wSpan, Lshear: wSpan }),
      G = g * t.walerUpperSpacing,
      st = c
        ? dt({
            ...Iw,
            w: G,
            L: wSpan,
            Lshear: wSpan,
            memberLabel: `上部${n}貫材`,
          })
        : null,
      nt = [...q.checks, ...(st ? u(st.checks, "upper", b) : [])],
      V = {
        stepNumber: "三",
        title: `設計貫材：(${t.waler.name})`,
        subtitle: c
          ? `使用 ${j.count} 支貫材，下部間距 @${t.walerSpacing} cm、上部間距 @${t.walerUpperSpacing} cm`
          : `使用 ${j.count} 支貫材，全高統一間距 @${t.walerSpacing} cm`,
        properties: [
          { label: "使用支數", value: `${j.count}`, unit: "支" },
          {
            label: "剖面模數 (Z)",
            formula: O(t.waler, j, "Z"),
            value: l(j.Z, 3),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula: O(t.waler, j, "I"),
            value: l(j.I, 3),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula: O(t.waler, j, "A"),
            value: l(j.A, 3),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(t.waler.E, 0), unit: "kg/cm²" },
          { label: "容許應力 (Fb)", value: l(t.waler.Fb, 1), unit: "kg/cm²" },
          { label: "容許剪力 (Fv)", value: l(t.waler.Fv, 1), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: "單位長度側向力 (w)",
            formula: `${l(h, 4)} kg/cm² × ${t.walerSpacing} cm`,
            value: l(R, 2),
            unit: "kg/cm",
          },
          {
            label: "單跨總側力 (W)",
            formula: `${l(R, 2)} × ${l(wSpan, 1)} cm`,
            value: l(K, 1),
            unit: "kg",
          },
          ...(c
            ? [
                {
                  label: "上部單位長度側向力 (w_up)",
                  formula: `${l(g, 4)} kg/cm² × ${t.walerUpperSpacing} cm`,
                  value: l(G, 2),
                  unit: "kg/cm",
                },
              ]
            : []),
        ],
        spanInfo: noThru
          ? `無穿柱拉桿：貫材跨越柱寬，L = B + 2(襯板厚 + 角材高) = ${l(colB, 1)} + 2×(${t.plywood.thickness} + ${t.joist.h}) = ${l(wSpan, 1)} cm（簡支樑，側壓保守以滿跨均布計）`
          : `${o ? "穿柱拉桿，" : ""}緊結器水平間距 L = ${t.tieSpacing} cm（考慮連續樑）`,
        checks: nt,
        notes: [],
        allOk: nt.every((X) => X.ok),
      },
      tt = t.tie.allowableTensionKg,
      tieTrib = noThru ? colB / 2 : t.tieSpacing,
      N = h * t.walerSpacing * tieTrib,
      Q = g * t.walerUpperSpacing * tieTrib,
      pt = Math.max(0, t.height - r),
      ut = o ? "col" : "wall",
      it = [
        {
          id: `${ut}-tie-lower`,
          label: o
            ? "下部緊結器容許拉力檢核"
            : "牆模板緊結器容許拉力檢核（下部）",
          formula: noThru
            ? "T = P_max × s_waler × B / 2 ≤ T_allow（柱外側每道兩支）"
            : "T = P_max × s_waler × s_tie ≤ T_allow",
          substitution: `${l(h, 4)} × ${t.walerSpacing} × ${noThru ? `${l(colB, 1)} / 2` : t.tieSpacing} = ${l(N, 1)} kg/支 vs ${tt} kg/支`,
          value: N,
          unit: "kg/支",
          limit: tt,
          limitLabel: `${tt} kg/支`,
          ratio: N / Math.max(tt, 1),
          ok: N <= tt,
          suggestion:
            N > tt
              ? "緊結器拉力超限，請縮小貫材垂直間距、縮小緊結器水平間距，或改用較大規格螺栓桿。"
              : void 0,
        },
      ];
    if (c) {
      const X = Q <= tt;
      it.push({
        id: `${ut}-tie-upper`,
        label: `上部範圍 (${l(r, 2)}m) 緊結器拉力檢核`,
        formula: noThru
          ? "T_upper = P_upper × s_waler_up × B / 2 ≤ T_allow"
          : "T_upper = P_upper × s_waler_up × s_tie ≤ T_allow",
        substitution: `${l(g, 4)} × ${t.walerUpperSpacing} × ${noThru ? `${l(colB, 1)} / 2` : t.tieSpacing} = ${l(Q, 1)} kg/支 vs ${tt} kg/支`,
        value: Q,
        unit: "kg/支",
        limit: tt,
        limitLabel: `${tt} kg/支`,
        ratio: Q / Math.max(tt, 1),
        ok: X,
        suggestion: X ? void 0 : "上部範圍緊結器拉力超限，請縮小上部貫材間距。",
      });
    }
    [...J, ...nt, ...it].some((X) => X.id.endsWith("-upper") && !X.ok) &&
      a.push(
        `上部範圍 (${l(r, 2)}m) 採貫材間距 @${t.walerUpperSpacing} cm 檢核未通過，請縮小上部貫材間距或降低上部範圍高度。`,
      );
    const Bt = Math.max(N, c ? Q : 0),
      ft = {
        stepNumber: "四",
        title: `緊結器檢核與${n}側模配置`,
        subtitle: noThru
          ? `使用 ${t.tie.name} 作為緊結器，無穿柱拉桿（柱寬 B = ${l(colB, 1)} cm，緊結器設於柱外側）`
          : `使用 ${t.tie.name} 作為緊結器，${o ? "穿柱拉桿，" : ""}水平間距 @${t.tieSpacing} cm`,
        properties: [
          { label: "緊結器規格", value: t.tie.name, unit: "" },
          {
            label: "有效斷面積",
            value: l(t.tie.effectiveAreaMm2, 1),
            unit: "mm²",
          },
          { label: "容許抗拉強度", value: l(tt, 0), unit: "kg/支" },
        ],
        loads: c
          ? [
              {
                label: `下部範圍 (${l(pt, 2)}m) 貫材間距`,
                value: `@${t.walerSpacing}`,
                unit: "cm",
              },
              {
                label: `上部範圍 (${l(r, 2)}m) 貫材間距`,
                value: `@${t.walerUpperSpacing}`,
                unit: "cm",
              },
              {
                label: "底部起算首道貫材距離",
                value: l(t.bottomOffset, 1),
                unit: "cm",
              },
            ]
          : [
              {
                label: `全高 (${l(t.height, 2)}m) 統一貫材間距`,
                value: `@${t.walerSpacing}`,
                unit: "cm",
              },
              {
                label: "底部起算首道貫材距離",
                value: l(t.bottomOffset, 1),
                unit: "cm",
              },
            ],
        spanInfo: c
          ? `${n}高 ${t.height} m 分為下部 ${l(pt, 2)} m（貫材 @${t.walerSpacing} cm）與上部 ${l(r, 2)} m（貫材 @${t.walerUpperSpacing} cm）`
          : `${n}高 ${t.height} m 全高採統一貫材間距 @${t.walerSpacing} cm（未劃分上部放寬區）`,
        checks: it,
        notes: [
          `單支緊結器最大拉力 ${l(Bt, 1)} kg/支（容許抗拉強度 ${tt} kg/支）。`,
        ],
        allOk: it.every((X) => X.ok),
        diagramKey: `${s}-config`,
      },
      wt = [z, D, V, ft],
      gt = wt.flatMap((X) => X.checks),
      $t = Math.max(...gt.map((X) => X.ratio));
    return {
      caseId: t.id,
      caseType: s,
      title: t.title,
      allOk: wt.every((X) => X.allOk),
      maxRatio: $t,
      summaryConfig: [
        `${n}高 H = ${t.height} m (Pmax = ${l(p.bottomPressureKgM2, 0)} kg/m²)`,
        `${t.plywood.name} (${t.plywood.thickness} cm)`,
        `角材：(${t.joist.b}×${t.joist.h}cm) @${t.joistSpacing} cm`,
        c
          ? `貫材：${t.waler.name}×${j.count}支 (下@${t.walerSpacing}/上@${t.walerUpperSpacing} cm)`
          : `貫材：${t.waler.name}×${j.count}支 (全高@${t.walerSpacing} cm)`,
        noThru
          ? `緊結器：${t.tie.name}（無穿柱拉桿，柱寬 ${l(colB, 0)} cm）`
          : `緊結器：${t.tie.name} @${t.tieSpacing} cm`,
      ],
      steps: wt,
      warnings: a,
      pageCount: 4,
      meta: {
        height: t.height,
        bottomPressureKgM2: p.bottomPressureKgM2,
        upperPressureKgM2: p.upperPressureKgM2,
        tieTension: N,
        upperTieTension: Q,
        tieAllow: tt,
        lowerZoneH: pt,
        upperEvalH: r,
      },
    };
  }
  function Qe(t, e) {
    return Cs(t, e, "column");
  }
  function ts(t, e) {
    const s = e.concreteUnitWeight,
      o = e.liveLoad * 1e3,
      n = e.impactLoad * 1e3,
      a = s * (t.concreteDepth / 100),
      i = a * 1e3,
      r = t.layers * t.layerSelfWeight,
      c = i + o + n + r,
      d = Math.max(1, t.loadDivisor || 1),
      p = (c * (t.frameL1 / 100) * (t.frameL2 / 100)) / d,
      h = t.pipeOuterDia,
      g = Math.max(0.1, h - 2 * t.pipeThickness),
      b = ((h * h - g * g) * Math.PI) / 4,
      u = ((Math.pow(h, 4) - Math.pow(g, 4)) * Math.PI) / 64,
      f = Math.sqrt(u / b),
      m = Ne({ K: t.K, L: t.unbracedLength, r: f, A: b, E: t.E, Fy: t.Fy }),
      $ = p / b,
      v = [
        {
          id: "frame-stress",
          label: "排架支柱容許壓應力檢核 (fa ≤ Fa)",
          formula: `fa = Pd / A；λ = KL/r = ${l(m.lambda, 3)} ${m.isSlender ? ">" : "≤"} Cc = ${l(m.Cc, 3)}；${m.formulaText}`,
          substitution: `fa = ${l(p, 2)} / ${l(b, 2)} = ${l($, 1)} kg/cm² vs Fa = ${l(m.Fa, 2)} kg/cm²`,
          value: $,
          unit: "kg/cm²",
          limit: m.Fa,
          limitLabel: `Fa = ${l(m.Fa, 2)} kg/cm²`,
          ratio: $ / Math.max(m.Fa, 1e-6),
          ok: $ <= m.Fa,
          suggestion:
            $ > m.Fa
              ? "排架單支支柱應力超限，請縮小排架縱向間距 L1、增加排架排數或改用較厚管壁之系統支撐架。"
              : void 0,
        },
      ],
      y =
        t.targetType === "slab"
          ? `樓版厚 ${t.concreteDepth} cm`
          : `樑深 ${t.concreteDepth} cm`,
      w = [],
      L = [
        "門型支撐架每層須裝設交叉拉桿，並於規定高度處設置水平繫條與斜撐以確保整體側向穩定。",
      ];
    if (m.lambda > 200) {
      const x = `排架支柱細長比 KL/r = ${l(m.lambda, 1)} 超過 AISC 建議上限 200，請縮短單層無側撐長或改用較大管徑之系統排架。`;
      (w.push(x), L.push(x));
    }
    const k = {
      stepNumber: "一",
      title: `下層支撐排架分析：高度共計 ${t.layers} 層`,
      subtitle: `${y}，標準排架尺寸 L1 = ${t.frameL1} cm × L2 = ${t.frameL2} cm`,
      properties: [
        {
          label: "支柱外徑 × 管厚",
          value: `φ${t.pipeOuterDia} × ${t.pipeThickness}`,
          unit: "cm",
        },
        {
          label: "斷面積 (A)",
          formula: `[${h}²-(${h}-2×${t.pipeThickness})²]π/4`,
          value: l(b, 2),
          unit: "cm²",
        },
        {
          label: "慣性矩 (I)",
          formula: `[${h}⁴-(${h}-2×${t.pipeThickness})⁴]π/64`,
          value: l(u, 2),
          unit: "cm⁴",
        },
        {
          label: "轉動半徑 (r)",
          formula: "(I/A)^0.5",
          value: l(f, 3),
          unit: "cm",
        },
        { label: "無側撐長 (L)", value: l(t.unbracedLength, 1), unit: "cm" },
        { label: "細長比 (λ = KL/r)", value: l(m.lambda, 3), unit: "" },
        {
          label: "曲度係數 (Cc)",
          formula: "(2π²E/Fy)^0.5",
          value: l(m.Cc, 3),
          unit: "",
        },
        { label: "容許壓應力 (Fa)", value: l(m.Fa, 2), unit: "kg/cm²" },
      ],
      loads: [
        {
          label: "混凝土載重",
          formula: `${s} × ${l(t.concreteDepth / 100, 2)} m = ${l(a, 2)} t/m²`,
          value: l(i, 1),
          unit: "kg/m²",
        },
        {
          label: "施工活載重 + 衝擊載重",
          formula: `${o} + ${n}`,
          value: l(o + n, 0),
          unit: "kg/m²",
        },
        {
          label: `${t.layers} 層排架自重`,
          formula: `${t.layers} × ${t.layerSelfWeight}`,
          value: l(r, 0),
          unit: "kg/m²",
        },
        { label: "設計總面載重 (W)", value: l(c, 1), unit: "kg/m²" },
        {
          label: "每支鋼管承受荷重 (Pd)",
          formula:
            d > 1
              ? `W × L1 × L2 / ${d} = ${l(c, 0)} × ${l(t.frameL1 / 100, 2)} × ${l(t.frameL2 / 100, 3)} / ${d}`
              : `W × L1 × L2 = ${l(c, 0)} × ${l(t.frameL1 / 100, 2)} × ${l(t.frameL2 / 100, 3)}`,
          value: l(p, 2),
          unit: "kg",
        },
      ],
      spanInfo: `排架配置：縱向間距 L1 = ${t.frameL1} cm、橫向寬度 L2 = ${t.frameL2} cm、單層無側撐長 L = ${t.unbracedLength} cm（共 ${t.layers} 層）`,
      checks: v,
      notes: L,
      allOk: v.every((x) => x.ok),
      diagramKey: "frame-shoring",
    };
    return {
      caseId: t.id,
      caseType: "frame",
      title: t.title,
      allOk: k.allOk,
      maxRatio: v[0].ratio,
      summaryConfig: [
        `${t.targetType === "slab" ? "樓版" : "樑"}下層排架 (${t.layers}層)`,
        `排架間距：L1=${t.frameL1}cm × L2=${t.frameL2}cm`,
        `單支荷重 Pd = ${l(p, 1)} kg`,
        `fa = ${l($, 1)} ≤ Fa = ${l(m.Fa, 2)} kg/cm²`,
      ],
      steps: [k],
      warnings: w,
      pageCount: 1,
      meta: {
        totalWKgM2: c,
        pdKg: p,
        A: b,
        I: u,
        r: f,
        lambda: m.lambda,
        Cc: m.Cc,
        Fa: m.Fa,
        fa: $,
      },
    };
  }
  function oe(t, e) {
    var no;
    const s = (no = t.secondary) != null && no.enabled ? t.secondary : null,
      o = ge([
        [t.joist, "角材"],
        ...(s ? [[s.member, "次梁墊木"]] : []),
        [t.stringer, "貫材"],
      ]),
      n = t.slabThickness / 100,
      a = e.concreteUnitWeight,
      i = e.liveLoad,
      r = e.impactLoad,
      c = 100,
      d = t.plywood.thickness,
      p = (c * d * d) / 6,
      h = (c * Math.pow(d, 3)) / 12,
      g = c * d,
      b = a * n * 1 * 10,
      u = r * 1 * 10,
      f = i * 1 * 10,
      m = b + u + f,
      $ = t.joist.b * Math.max(1, Math.round(t.joist.count || 1)),
      v = Math.max(1, t.joistSpacing - $),
      y = v + t.plywoodSpanAdd,
      w = dt({
        w: m,
        L: y,
        Lshear: t.joistSpacing,
        A: g,
        I: h,
        Z: p,
        E: t.plywood.E,
        Fb: t.plywood.Fb,
        Fv: t.plywood.Fv,
        model: "simple",
        shearFormula: e.shearFormula,
        checkL240: !0,
        memberLabel: "模板",
      }),
      L = {
        stepNumber: "一",
        title: `設計模板：(${t.plywood.name})`,
        subtitle: `採 ${t.slabThickness} cm 樓版分析，木板性質：長 100 cm × 厚 ${t.plywood.thickness} cm`,
        properties: [
          {
            label: "剖面模數 (Z)",
            formula: `bh²/6 = 100×${d}²/6`,
            value: l(p, 2),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula: `bh³/12 = 100×${d}³/12`,
            value: l(h, 2),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula: `b×h = 100×${d}`,
            value: l(g, 2),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(t.plywood.E, 0), unit: "kg/cm²" },
          { label: "容許應力 (Fb)", value: l(t.plywood.Fb, 1), unit: "kg/cm²" },
          { label: "容許剪力 (Fv)", value: l(t.plywood.Fv, 1), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: "混凝土自重 (D/L)",
            formula: `${a} × ${l(n, 2)} × 1`,
            value: l(b, 3),
            unit: "kg/cm",
          },
          {
            label: "衝擊載重 (Impact)",
            formula: `${r} × 1`,
            value: l(u, 3),
            unit: "kg/cm",
          },
          {
            label: "施工活載重 (L/L)",
            formula: `${i} × 1`,
            value: l(f, 3),
            unit: "kg/cm",
          },
          { label: "設計總線載重 (w)", value: l(m, 3), unit: "kg/cm" },
        ],
        spanInfo: `模板最大淨支距 L_net = ${t.joistSpacing} - ${l($, 1)} = ${l(v, 1)} cm，計算時採用 L = ${l(y, 1)} cm 分析（角材間距 @${t.joistSpacing} cm）`,
        checks: w.checks,
        notes: o.filter((X) => X.includes("斷面性質不合理")),
        allOk: w.allOk,
        diagramKey: "slab-plywood",
      },
      k = Math.max(1, Math.round(t.stringer.count || 1)),
      x = s
        ? s.member.b * Math.max(1, Math.round(s.member.count || 1))
        : t.stringer.b * k,
      z = s ? s.spacing : t.stringerSpacing,
      Z = s ? "次梁墊木" : "貫材",
      W = St(t.joist),
      E = t.joistSpacing / 100,
      C = a * E * n * 10,
      P = r * E * 10,
      H = i * E * 10,
      U = C + P + H,
      J = Math.max(1, z - x),
      O = J + t.joistSpanAdd,
      D = dt({
        w: U,
        L: O,
        Lshear: J,
        A: W.shearA,
        I: W.I,
        Z: W.Z,
        E: t.joist.E,
        Fb: t.joist.Fb,
        Fv: t.joist.Fv,
        model: "continuous",
        shearFormula: e.shearFormula,
        isSteel: t.joist.kind === "steel",
        checkL240: !0,
        memberLabel: "角材",
      }),
      j = {
        stepNumber: "二",
        title: `設計角材：(${t.joist.b}cm × ${t.joist.h}cm)`,
        subtitle: `${t.joist.name}，間距 @${t.joistSpacing} cm${W.count > 1 ? `，並排 ${W.count} 支` : ""}`,
        properties: [
          {
            label: "剖面模數 (Z)",
            formula:
              t.joist.kind === "wood"
                ? `${W.count}×${t.joist.b}×${t.joist.h}²/6`
                : "型鋼斷面表",
            value: l(W.Z, 2),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula:
              t.joist.kind === "wood"
                ? `${W.count}×${t.joist.b}×${t.joist.h}³/12`
                : "型鋼斷面表",
            value: l(W.I, 2),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula:
              t.joist.kind === "wood"
                ? `${W.count}×${t.joist.b}×${t.joist.h}`
                : "型鋼斷面表",
            value: l(W.A, 2),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(t.joist.E, 0), unit: "kg/cm²" },
          { label: "容許應力 (Fb)", value: l(t.joist.Fb, 1), unit: "kg/cm²" },
          { label: "容許剪力 (Fv)", value: l(t.joist.Fv, 1), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: "混凝土自重 (D/L)",
            formula: `${a} × ${l(E, 2)}m × ${l(n, 2)}m`,
            value: l(C, 3),
            unit: "kg/cm",
          },
          {
            label: "衝擊載重 (Impact)",
            formula: `${r} × ${l(E, 2)}m`,
            value: l(P, 3),
            unit: "kg/cm",
          },
          {
            label: "施工活載重 (L/L)",
            formula: `${i} × ${l(E, 2)}m`,
            value: l(H, 3),
            unit: "kg/cm",
          },
          { label: "設計總線載重 (w)", value: l(U, 3), unit: "kg/cm" },
        ],
        spanInfo: `角材最大淨支距 L_net = ${z} - ${l(x, 1)} = ${l(J, 1)} cm，計算時採用 L = ${l(O, 1)} cm（${Z}間距 @${z} cm，連續樑分析）`,
        checks: D.checks,
        notes: [],
        allOk: D.allOk,
      };
    let I = null;
    if (s) {
      const Y = s.member,
        xt = St(Y),
        Qt = s.spacing / 100,
        ao = a * Qt * n * 10,
        io = r * Qt * 10,
        ro = i * Qt * 10,
        lo = ao + io + ro,
        ds = Math.max(
          1,
          t.stringerSpacing - t.stringer.b * Math.max(1, t.stringer.count),
        ),
        co = ds + s.spanAdd,
        po = dt({
          w: lo,
          L: co,
          Lshear: ds,
          A: xt.shearA,
          I: xt.I,
          Z: xt.Z,
          E: Y.E,
          Fb: Y.Fb,
          Fv: Y.Fv,
          model: "continuous",
          shearFormula: e.shearFormula,
          isSteel: Y.kind === "steel",
          checkL240: !0,
          memberLabel: "次梁墊木",
        }),
        ps = (Ae) =>
          Y.kind === "wood" ? `${xt.count}×${Y.b}×${Y.h}${Ae}` : "型鋼斷面表";
      I = {
        stepNumber: "三",
        title: `設計次梁墊木：(${Y.b}cm × ${Y.h}cm)`,
        subtitle: `${Y.name}，間距 @${s.spacing} cm${xt.count > 1 ? `，並排 ${xt.count} 支` : ""}（位於角材與貫材之間）`,
        properties: [
          {
            label: "剖面模數 (Z)",
            formula: ps("²/6"),
            value: l(xt.Z, 2),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula: ps("³/12"),
            value: l(xt.I, 2),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula: ps(""),
            value: l(xt.A, 2),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(Y.E, 0), unit: "kg/cm²" },
          { label: "容許應力 (Fb)", value: l(Y.Fb, 1), unit: "kg/cm²" },
          { label: "容許剪力 (Fv)", value: l(Y.Fv, 1), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: "混凝土自重 (D/L)",
            formula: `${a} × ${l(Qt, 2)}m × ${l(n, 2)}m`,
            value: l(ao, 3),
            unit: "kg/cm",
          },
          {
            label: "衝擊載重 (Impact)",
            formula: `${r} × ${l(Qt, 2)}m`,
            value: l(io, 3),
            unit: "kg/cm",
          },
          {
            label: "施工活載重 (L/L)",
            formula: `${i} × ${l(Qt, 2)}m`,
            value: l(ro, 3),
            unit: "kg/cm",
          },
          { label: "設計總線載重 (w)", value: l(lo, 3), unit: "kg/cm" },
        ],
        spanInfo: `次梁墊木最大淨支距 L_net = ${t.stringerSpacing} - ${l(t.stringer.b * Math.max(1, t.stringer.count), 1)} = ${l(ds, 1)} cm，計算時採用 L = ${l(co, 1)} cm（貫材間距 @${t.stringerSpacing} cm，連續樑分析）`,
        checks: po.checks.map((Ae) => ({ ...Ae, id: `sec-${Ae.id}` })),
        notes: [],
        allOk: po.allOk,
      };
    }
    const R = St(t.stringer),
      K = t.stringerSpacing / 100,
      q = a * n * K * 10,
      G = r * K * 10,
      st = i * K * 10,
      nt = q + G + st,
      V = Math.max(1, t.propSpacing - 4.5),
      tt = V + t.stringerSpanAdd,
      N = dt({
        w: nt,
        L: tt,
        Lshear: V,
        A: R.shearA,
        I: R.I,
        Z: R.Z,
        E: t.stringer.E,
        Fb: t.stringer.Fb,
        Fv: t.stringer.Fv,
        model: "continuous",
        shearFormula: e.shearFormula,
        isSteel: t.stringer.kind === "steel",
        checkL240: !0,
        memberLabel: "貫材",
      }),
      Q = {
        stepNumber: "三",
        title: `設計貫材：(${t.stringer.b}cm × ${t.stringer.h}cm)`,
        subtitle: `${t.stringer.name}，間距 @${t.stringerSpacing} cm${R.count > 1 ? `，使用 ${R.count} 支並排` : ""}`,
        properties: [
          {
            label: "剖面模數 (Z)",
            formula:
              t.stringer.kind === "wood"
                ? `${R.count}×${t.stringer.b}×${t.stringer.h}²/6`
                : "型鋼斷面表",
            value: l(R.Z, 2),
            unit: "cm³",
          },
          {
            label: "慣性矩 (I)",
            formula:
              t.stringer.kind === "wood"
                ? `${R.count}×${t.stringer.b}×${t.stringer.h}³/12`
                : "型鋼斷面表",
            value: l(R.I, 2),
            unit: "cm⁴",
          },
          {
            label: "斷面積 (A)",
            formula:
              t.stringer.kind === "wood"
                ? `${R.count}×${t.stringer.b}×${t.stringer.h}`
                : "型鋼斷面表",
            value: l(R.A, 2),
            unit: "cm²",
          },
          { label: "彈性係數 (E)", value: l(t.stringer.E, 0), unit: "kg/cm²" },
          {
            label: "容許應力 (Fb)",
            value: l(t.stringer.Fb, 1),
            unit: "kg/cm²",
          },
          {
            label: "容許剪力 (Fv)",
            value: l(t.stringer.Fv, 1),
            unit: "kg/cm²",
          },
        ],
        loads: [
          {
            label: "混凝土自重 (D/L)",
            formula: `${a} × ${l(n, 2)}m × ${l(K, 2)}m`,
            value: l(q, 3),
            unit: "kg/cm",
          },
          {
            label: "衝擊載重 (Impact)",
            formula: `${r} × ${l(K, 2)}m`,
            value: l(G, 3),
            unit: "kg/cm",
          },
          {
            label: "施工活載重 (L/L)",
            formula: `${i} × ${l(K, 2)}m`,
            value: l(st, 3),
            unit: "kg/cm",
          },
          { label: "設計總線載重 (w)", value: l(nt, 3), unit: "kg/cm" },
        ],
        spanInfo: `貫材最大淨支距 L_net = ${t.propSpacing} - 4.5 = ${l(V, 1)} cm，計算時採用 L = ${l(tt, 1)} cm（鋼管支撐間距 @${t.propSpacing} cm，連續樑分析）`,
        checks: N.checks,
        notes: [],
        allOk: N.allOk,
      },
      pt = s ? s.member.h : 0,
      ut = Math.max(
        10,
        t.floorHeight -
          t.slabThickness -
          t.plywood.thickness -
          t.joist.h -
          pt -
          t.stringer.h,
      ),
      propInfo = propBracedLength(ut, t.bracedLengthOverride),
      it = propInfo.L,
      et = Ne({
        K: t.prop.K,
        L: it,
        r: t.prop.r,
        A: t.prop.A,
        E: t.prop.E,
        Fy: t.prop.Fy,
      }),
      Bt = a * n + i + r,
      ft = Bt * (t.stringerSpacing / 100) * (t.propSpacing / 100),
      wt = ft * 1e3,
      gt = t.prop.testLoadKg / t.prop.testSafetyFactor,
      $t = [];
    if (ut > 350) {
      const Y = propTieNote(ut, propInfo, "支柱");
      ($t.push(Y), o.push(Y));
    }
    for (const Y of ws(et.lambda, it)) ($t.push(Y), o.push(Y));
    const X = [
        {
          id: "prop-buckling",
          label: "鋼管支柱挫屈承載檢核 (AISC ASD)",
          formula: `λ = KL/r = ${l(et.lambda, 3)} ${et.isSlender ? ">" : "≤"} Cc = ${l(et.Cc, 3)}；${et.formulaText}`,
          substitution: `Fa = ${l(et.Fa, 2)} kg/cm²；P = (${a}×${l(n, 2)} + ${i} + ${r}) × ${l(t.stringerSpacing / 100, 2)} × ${l(t.propSpacing / 100, 2)} = ${l(ft, 3)} t (${l(wt, 1)} kg) vs Fa×A = ${l(et.allowableLoadTon, 3)} t (${l(et.allowableLoadKg, 1)} kg)`,
          value: ft,
          unit: "t",
          limit: et.allowableLoadTon,
          limitLabel: `Fa×A = ${l(et.allowableLoadTon, 3)} t`,
          ratio: ft / Math.max(et.allowableLoadTon, 1e-6),
          ok: ft <= et.allowableLoadTon,
          suggestion:
            ft > et.allowableLoadTon
              ? "支撐軸力超出容許挫屈載重，請縮小貫材／支撐間距、設置水平繫條降低無側撐長，或改用重型支撐／門型排架。"
              : void 0,
        },
        {
          id: "prop-test",
          label: "試驗報告容許強度檢核",
          formula: `容許強度 = 試驗荷重 / F.S. = ${t.prop.testLoadKg} / ${t.prop.testSafetyFactor}`,
          substitution: `P = ${l(wt, 1)} kg vs 容許強度 = ${l(gt, 1)} kg`,
          value: wt,
          unit: "kg",
          limit: gt,
          limitLabel: `${l(gt, 0)} kg`,
          ratio: wt / Math.max(gt, 1e-6),
          ok: wt <= gt,
          suggestion:
            wt > gt ? "超過支撐試驗容許強度，請加密支撐間距。" : void 0,
        },
      ],
      vt = {
        stepNumber: "四",
        title: "設計支撐 (鋼管可調支柱)",
        subtitle: t.prop.description,
        properties: [
          { label: "剖面模數 (Z)", value: l(t.prop.Z, 3), unit: "cm³" },
          { label: "慣性矩 (I)", value: l(t.prop.I, 3), unit: "cm⁴" },
          { label: "斷面積 (A)", value: l(t.prop.A, 2), unit: "cm²" },
          {
            label: "轉動半徑 (r)",
            formula: "(I/A)^0.5",
            value: l(t.prop.r, 3),
            unit: "cm",
          },
          { label: "降伏應力 (Fy)", value: l(t.prop.Fy, 0), unit: "kg/cm²" },
          { label: "彈性係數 (E)", value: l(t.prop.E, 0), unit: "kg/cm²" },
        ],
        loads: [
          {
            label: "支柱無側撐長 (L)",
            formula: propLengthFormula(
              ut,
              `${t.floorHeight} - ${t.slabThickness} - ${t.plywood.thickness} - ${t.joist.h}${s ? ` - ${pt}` : ""} - ${t.stringer.h}`,
              propInfo,
            ),
            value: l(it, 1),
            unit: "cm",
          },
          {
            label: "細長比 (λ = KL/r)",
            formula: `${t.prop.K} × ${l(it, 1)} / ${t.prop.r}`,
            value: l(et.lambda, 3),
            unit: "",
          },
          {
            label: "曲度係數 (Cc)",
            formula: "(2π²E/Fy)^0.5",
            value: l(et.Cc, 3),
            unit: "",
          },
          {
            label: "容許壓應力 (Fa)",
            formula: et.isSlender
              ? "λ > Cc (歐拉彈性挫屈)"
              : "λ ≤ Cc (非彈性挫屈)",
            value: l(et.Fa, 2),
            unit: "kg/cm²",
          },
          {
            label: "單支承受荷重 (P)",
            formula: `${l(Bt, 3)} × ${l(t.stringerSpacing / 100, 2)} × ${l(t.propSpacing / 100, 2)}`,
            value: l(ft, 3),
            unit: "t",
          },
        ],
        spanInfo: `鋼管支撐配置間距：@${t.stringerSpacing} cm × @${t.propSpacing} cm（樓層高度 ${t.floorHeight} cm，樓版厚 ${t.slabThickness} cm）`,
        checks: X,
        notes: $t,
        allOk: X.every((Y) => Y.ok),
        diagramKey: "slab-shoring",
      },
      mt = I ? [L, j, I, Q, vt] : [L, j, Q, vt],
      ot = ["一", "二", "三", "四", "五", "六"];
    mt.forEach((Y, xt) => (Y.stepNumber = ot[xt]));
    const cs = mt.flatMap((Y) => Y.checks),
      fn = Math.max(...cs.map((Y) => Y.ratio));
    return {
      caseId: t.id,
      caseType: "slab",
      title: t.title,
      allOk: mt.every((Y) => Y.allOk),
      maxRatio: fn,
      summaryConfig: [
        `${t.plywood.name} (${t.plywood.thickness} cm)`,
        `角材：(${t.joist.b}×${t.joist.h}cm) @${t.joistSpacing} cm`,
        ...(s
          ? [
              `次梁墊木：(${s.member.b}×${s.member.h}cm${s.member.count > 1 ? `×${s.member.count}支` : ""}) @${s.spacing} cm`,
            ]
          : []),
        `貫材：(${t.stringer.b}×${t.stringer.h}cm${R.count > 1 ? `×${R.count}支` : ""}) @${t.stringerSpacing} cm`,
        `鋼管支撐：@${t.stringerSpacing}×${t.propSpacing} cm (L=${l(ut, 0)}cm${propInfo.mode === "net" ? "" : `，繫條分段 L=${l(it, 0)}cm`})`,
      ],
      steps: mt,
      warnings: o,
      pageCount: mt.length,
      meta: {
        slabThickness: t.slabThickness,
        floorHeight: t.floorHeight,
        propL: it,
        propNetH: ut,
        propLoadTon: ft,
        propAllowTon: et.allowableLoadTon,
        plyNetSpan: v,
        plyCalcSpan: y,
      },
    };
  }
  function es(t, e) {
    return Cs(t, e, "wall");
  }
  function Nt(t, e) {
    return {
      optimizedCase: t,
      changed: !1,
      success: !1,
      summary: `在常用間距範圍內找不到全部合格的配置，已保留原設定。${e}`,
    };
  }
  function ss(t, e, s) {
    var a;
    const o = (a = s != null ? s : e.targetMaxRatio) != null ? a : 0.88,
      n = Math.min(1, Math.max(0.5, o));
    return t.type === "slab"
      ? Mo(t, e, n)
      : t.type === "beam"
        ? To(t, e, n)
        : t.type === "frame"
          ? Ao(t, e, n)
          : t.type === "column"
            ? Co(t, e, n)
            : Po(t, e, n);
  }
  function Ps(t, e, s = {}) {
    var g, b;
    const o =
        (b = (g = s.targetMaxRatio) != null ? g : e.targetMaxRatio) != null
          ? b
          : 0.88,
      n = s.onlyNg === !0;
    let a = 0,
      i = 0;
    const r = [],
      c = (u) =>
        u.type === "slab"
          ? oe(u, e)
          : u.type === "beam"
            ? Jt(u, e)
            : u.type === "frame"
              ? ts(u, e)
              : u.type === "column"
                ? Qe(u, e)
                : es(u, e),
      d = t.map((u) => {
        if (n && c(u).allOk) return u;
        const f = ss(u, e, o);
        return f.success
          ? (i++, f.changed && a++, f.optimizedCase)
          : (r.push(u.title), u);
      }),
      p = Math.round(Math.min(1, Math.max(0.5, o)) * 100),
      h = r.length
        ? `批次最佳化（目標 ≤${p}%）：已調整 ${a} 項，另有 ${r.length} 項需提升材料斷面（${r.slice(0, 2).join("、")}${r.length > 2 ? "…" : ""}）`
        : a > 0
          ? `批次最佳化完成（目標 ≤${p}%）：共調整 ${a} 項配置，全數檢核合格`
          : `所有目標項目皆已符合最佳配置（目標 ≤${p}%），無需變動`;
    return {
      cases: d,
      changedCount: a,
      optimizedCount: i,
      failedTitles: r,
      summary: h,
    };
  }
  function Mo(t, e, s) {
    var h, g, b, u, f;
    const o = JSON.parse(JSON.stringify(t));
    let n = 0;
    for (let m = 45; m >= 15; m -= 5) {
      o.joistSpacing = m;
      const $ = oe(o, e);
      if (
        $.steps[0].allOk &&
        Math.max(...$.steps[0].checks.map((v) => v.ratio)) <= s
      ) {
        n = m;
        break;
      }
    }
    if (!n) return Nt(t, "請改用較厚模板（如六分版）。");
    o.joistSpacing = n;
    let a = 40,
      i = 40,
      r = 0;
    const c = !!((h = o.secondary) != null && h.enabled);
    let d =
      (b = (g = o.secondary) == null ? void 0 : g.spacing) != null ? b : 0;
    for (let m = 120; m >= 40; m -= 5)
      for (let $ = 120; $ >= 40; $ -= 5) {
        if (Math.abs(m - $) > 20) continue;
        ((o.stringerSpacing = m), (o.propSpacing = $));
        let v = oe(o, e);
        if (c) {
          let y = !1;
          for (let w = 120; w >= 30; w -= 5)
            if (
              ((o.secondary.spacing = w),
              (v = oe(o, e)),
              v.allOk && v.maxRatio <= s)
            ) {
              y = !0;
              break;
            }
          if (!y) continue;
        }
        if (v.allOk && v.maxRatio <= s) {
          const y = m * $;
          (y > r || (y === r && m === $)) &&
            ((r = y), c && (d = o.secondary.spacing), (a = m), (i = $));
        }
      }
    if (!r)
      return Nt(
        t,
        "請改用較大斷面之貫材、雙支並排或重型支撐，並確認水平繫條分段長度。",
      );
    ((o.stringerSpacing = a),
      (o.propSpacing = i),
      c && (o.secondary.spacing = d));
    const p =
      o.joistSpacing !== t.joistSpacing ||
      o.stringerSpacing !== t.stringerSpacing ||
      o.propSpacing !== t.propSpacing ||
      ((u = o.secondary) == null ? void 0 : u.spacing) !==
        ((f = t.secondary) == null ? void 0 : f.spacing);
    return {
      optimizedCase: o,
      changed: p,
      success: !0,
      summary: `建議樓版配置：角材 @${o.joistSpacing}cm、${c ? `次梁墊木 @${o.secondary.spacing}cm、` : ""}貫材 @${o.stringerSpacing}cm、支撐 @${o.propSpacing}cm`,
    };
  }
  function To(t, e, s) {
    var r, c, d, p, h, g, b, u;
    const o = JSON.parse(JSON.stringify(t)),
      n = (f) => {
        const $ = Jt(o, e).steps.filter((v) => v.diagramKey === "beam-side")[f];
        return $ ? Math.max(...$.checks.map((v) => v.ratio)) : 0;
      };
    if ((r = o.sideForm) != null && r.enabled) {
      let f = !1;
      for (let v = 50; v >= 15; v -= 5)
        if (((o.sideForm.joistSpacing = v), n(0) <= s)) {
          f = !0;
          break;
        }
      let m = !1;
      if (o.sideForm.useWaler !== !1 && o.sideForm.checkWaler === !0) {
        let v = 0,
          y = 30,
          w = 25;
        for (let L = 100; L >= 30; L -= 5)
          for (let k = 80; k >= 25; k -= 5)
            L * k <= v ||
              ((o.sideForm.tieSpacing = L),
              (o.sideForm.walerTieSpacing = k),
              n(1) <= s && ((v = L * k), (y = L), (w = k), (m = !0)));
        m && ((o.sideForm.tieSpacing = y), (o.sideForm.walerTieSpacing = w));
      } else
        for (let v = 120; v >= 30; v -= 5)
          if (((o.sideForm.tieSpacing = v), n(1) <= s)) {
            m = !0;
            break;
          }
      if (!f || !m)
        return Nt(
          t,
          "樑側模在常用間距內無法合格，請改用較厚襯板、較大角材／貫材或較高規格緊結器。",
        );
    }
    for (const f of [2, 3, 4]) {
      o.joistCount = f;
      const m = Jt(o, e);
      if (
        m.steps[0].allOk &&
        Math.max(...m.steps[0].checks.map(($) => $.ratio)) <= s
      )
        break;
    }
    let a = !1;
    for (const f of [1, 2, 3, 4]) {
      o.propRows = f;
      for (let m = 100; m >= 40; m -= 5) {
        ((o.stringerSpacing = m), (o.propSpacing = m));
        const $ = Jt(o, e);
        if ($.allOk && $.maxRatio <= s) {
          a = !0;
          break;
        }
      }
      if (a) break;
    }
    if (!a) {
      o.stringer.count = 2;
      for (const f of [2, 3, 4]) {
        o.propRows = f;
        for (let m = 90; m >= 40; m -= 5) {
          ((o.stringerSpacing = m), (o.propSpacing = m));
          const $ = Jt(o, e);
          if ($.allOk && $.maxRatio <= s) {
            a = !0;
            break;
          }
        }
        if (a) break;
      }
    }
    if (!a)
      return Nt(t, "請改用較大斷面之貫材或重型支撐，並確認水平繫條分段長度。");
    const i =
      ((c = o.sideForm) == null ? void 0 : c.joistSpacing) !==
        ((d = t.sideForm) == null ? void 0 : d.joistSpacing) ||
      ((p = o.sideForm) == null ? void 0 : p.tieSpacing) !==
        ((h = t.sideForm) == null ? void 0 : h.tieSpacing) ||
      ((g = o.sideForm) == null ? void 0 : g.walerTieSpacing) !==
        ((b = t.sideForm) == null ? void 0 : b.walerTieSpacing) ||
      o.joistCount !== t.joistCount ||
      o.propRows !== t.propRows ||
      o.stringerSpacing !== t.stringerSpacing ||
      o.propSpacing !== t.propSpacing ||
      o.stringer.count !== t.stringer.count;
    return {
      optimizedCase: o,
      changed: i,
      success: !0,
      summary: `建議樑底配置：角材 ${o.joistCount} 支、貫材${o.stringer.count > 1 ? `(${o.stringer.count}支並排)` : ""} @${o.stringerSpacing}cm、一排 ${o.propRows} 支支撐 @${o.propSpacing}cm${(u = o.sideForm) != null && u.enabled ? `；側模角材 @${o.sideForm.joistSpacing}、緊結器 @${o.sideForm.tieSpacing}cm` : ""}`,
    };
  }
  function Ao(t, e, s) {
    const o = JSON.parse(JSON.stringify(t)),
      n = [180, 150, 120, 90, 75, 60, 45];
    let a = !1;
    for (const r of n) {
      o.frameL1 = r;
      const c = ts(o, e);
      if (c.allOk && c.maxRatio <= s) {
        a = !0;
        break;
      }
    }
    if (!a) return Nt(t, "請縮短單層無側撐長或改用較大管徑之排架。");
    const i = o.frameL1 !== t.frameL1;
    return {
      optimizedCase: o,
      changed: i,
      success: !0,
      summary: `建議排架縱向間距 L1 = ${o.frameL1} cm（橫向寬度 L2 = ${o.frameL2} cm）`,
    };
  }
  function Co(t, e, s) {
    return Hs(t, (o) => Qe(o, e), s, "柱模", 35, 55);
  }
  function Po(t, e, s) {
    return Hs(t, (o) => es(o, e), s, "牆模", 35, 60);
  }
  function Hs(t, e, s, o, n, a) {
    const i = JSON.parse(JSON.stringify(t));
    let r = 0;
    for (let p = n; p >= 15; p -= 5) {
      i.joistSpacing = p;
      const h = e(i);
      if (
        h.steps[0].allOk &&
        Math.max(...h.steps[0].checks.map((g) => g.ratio)) <= s
      ) {
        r = p;
        break;
      }
    }
    if (!r) return Nt(t, "請改用較厚模板（如六分版）。");
    i.joistSpacing = r;
    let c = null;
    for (let p = a; p >= 25; p -= 5)
      for (let h = 65; h >= 35; h -= 5) {
        if (c && p * h < c.sw * c.st) continue;
        const g = !(t.upperZoneHeight > 0 && t.upperZoneHeight < t.height);
        for (let b = g ? p : Math.min(60, p + 15); b >= p; b -= 5) {
          ((i.walerSpacing = p), (i.tieSpacing = h), (i.walerUpperSpacing = b));
          const u = e(i);
          if (u.allOk && u.maxRatio <= s) {
            (!c ||
              p * h > c.sw * c.st ||
              (p * h === c.sw * c.st && b > c.su)) &&
              (c = { sw: p, st: h, su: b });
            break;
          }
        }
      }
    if (!c)
      return Nt(t, "請改用較大斷面貫材、增加貫材並排支數或提升緊結器規格。");
    ((i.walerSpacing = c.sw),
      (i.tieSpacing = c.st),
      (i.walerUpperSpacing = c.su));
    const d =
      i.joistSpacing !== t.joistSpacing ||
      i.walerSpacing !== t.walerSpacing ||
      i.walerUpperSpacing !== t.walerUpperSpacing ||
      i.tieSpacing !== t.tieSpacing;
    return {
      optimizedCase: i,
      changed: d,
      success: !0,
      summary: `建議${o}配置：角材 @${i.joistSpacing}cm、貫材 ${t.upperZoneHeight > 0 && t.upperZoneHeight < t.height ? `下@${i.walerSpacing}/上@${i.walerUpperSpacing}cm` : `全高@${i.walerSpacing}cm`}、緊結器 @${i.tieSpacing}cm`,
    };
  }
  function Ho(t, e) {
    switch (t.type) {
      case "slab":
        return oe(t, e);
      case "beam":
        return Jt(t, e);
      case "frame":
        return ts(t, e);
      case "column":
        return Qe(t, e);
      case "wall":
        return es(t, e);
    }
  }
  const zo = 256,
    Kt = new Map();
  function It(t, e) {
    const s = JSON.stringify([t, e]),
      o = Kt.get(s);
    if (o) return (Kt.delete(s), Kt.set(s, o), o);
    const n = Ho(t, e);
    if (Kt.size >= zo) {
      const a = Kt.keys().next().value;
      a !== void 0 && Kt.delete(a);
    }
    return (Kt.set(s, n), n);
  }
  function Oo(t, e) {
    return t.map((s) => It(s, e));
  }
  const os = (t, e) => [t[0] - e[0], t[1] - e[1], t[2] - e[2]],
    Zt = (t, e) => [t[0] + e[0], t[1] + e[1], t[2] + e[2]],
    Dt = (t, e) => [t[0] * e, t[1] * e, t[2] * e],
    zs = (t, e) => t[0] * e[0] + t[1] * e[1] + t[2] * e[2],
    Os = (t, e) => [
      t[1] * e[2] - t[2] * e[1],
      t[2] * e[0] - t[0] * e[2],
      t[0] * e[1] - t[1] * e[0],
    ],
    Se = (t) => {
      const e = Math.hypot(t[0], t[1], t[2]) || 1;
      return [t[0] / e, t[1] / e, t[2] / e];
    };
  class ne {
    constructor() {
      _(this, "faces", []);
      _(this, "labels", []);
    }
    box(e, s, o, n, a, i = 45) {
      const r = os(s, e),
        c = r[0] >= r[1] && r[0] >= r[2] ? 0 : r[1] >= r[2] ? 1 : 2,
        d = Math.max(1, Math.ceil(r[c] / i));
      for (let p = 0; p < d; p++) {
        const h = [...e],
          g = [...s];
        ((h[c] = e[c] + (r[c] * p) / d),
          (g[c] = e[c] + (r[c] * (p + 1)) / d),
          this.rawBox(h, g, o, n, a, p === 0, p === d - 1, c));
      }
    }
    rawBox(e, s, o, n, a, i, r, c) {
      const [d, p, h] = e,
        [g, b, u] = s,
        f = ($, v, y) => [$, v, y],
        m = [
          [[f(g, p, h), f(g, b, h), f(g, b, u), f(g, p, u)], [1, 0, 0], 0, 1],
          [[f(d, p, u), f(d, b, u), f(d, b, h), f(d, p, h)], [-1, 0, 0], 0, -1],
          [[f(d, b, h), f(d, b, u), f(g, b, u), f(g, b, h)], [0, 1, 0], 1, 1],
          [[f(d, p, u), f(d, p, h), f(g, p, h), f(g, p, u)], [0, -1, 0], 1, -1],
          [[f(d, p, u), f(g, p, u), f(g, b, u), f(d, b, u)], [0, 0, 1], 2, 1],
          [[f(g, p, h), f(d, p, h), f(d, b, h), f(g, b, h)], [0, 0, -1], 2, -1],
        ];
      for (const [$, v, y, w] of m)
        (y === c && ((w < 0 && !i) || (w > 0 && !r))) ||
          this.faces.push({ pts: $, normal: v, color: o, layer: n, alpha: a });
    }
    rod(e, s, o, n, a, i = 8, r = 60) {
      const c = os(s, e),
        d = Math.hypot(c[0], c[1], c[2]);
      if (d < 1e-6) return;
      const p = Math.max(1, Math.ceil(d / r)),
        h = Se(c),
        g = Math.abs(h[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0],
        b = Se(Os(h, g)),
        u = Os(h, b),
        f = (m) =>
          Array.from({ length: i }, ($, v) => {
            const y = (2 * Math.PI * v) / i;
            return Zt(m, Zt(Dt(b, o * Math.cos(y)), Dt(u, o * Math.sin(y))));
          });
      for (let m = 0; m < p; m++) {
        const $ = Zt(e, Dt(c, m / p)),
          v = Zt(e, Dt(c, (m + 1) / p)),
          y = f($),
          w = f(v);
        for (let L = 0; L < i; L++) {
          const k = (L + 1) % i,
            x = (2 * Math.PI * (L + 0.5)) / i,
            z = Se(Zt(Dt(b, Math.cos(x)), Dt(u, Math.sin(x))));
          this.faces.push({
            pts: [y[L], y[k], w[k], w[L]],
            normal: z,
            color: n,
            layer: a,
          });
        }
        (m === 0 &&
          this.faces.push({
            pts: [...y].reverse(),
            normal: Dt(h, -1),
            color: n,
            layer: a,
          }),
          m === p - 1 &&
            this.faces.push({ pts: w, normal: h, color: n, layer: a }));
      }
    }
    label(e, s, o, n) {
      this.labels.push({ pos: e, text: s, layer: o, color: n });
    }
  }
  const Do = Se([0.45, 0.85, 0.35]);
  function Ds(t, e) {
    const s = t.replace("#", ""),
      o = parseInt(
        s.length === 3
          ? s
              .split("")
              .map((r) => r + r)
              .join("")
          : s,
        16,
      ),
      n = Math.min(255, Math.round(((o >> 16) & 255) * e)),
      a = Math.min(255, Math.round(((o >> 8) & 255) * e)),
      i = Math.min(255, Math.round((o & 255) * e));
    return `rgb(${n},${a},${i})`;
  }
  class Bo {
    constructor() {
      _(this, "root");
      _(this, "canvas");
      _(this, "layerBox");
      _(this, "noteEl");
      _(this, "scene", null);
      _(this, "sceneKey", "");
      _(this, "cam", { yaw: -0.75, pitch: 0.45, dist: 800, target: [0, 0, 0] });
      _(this, "home", { ...this.cam });
      _(this, "hidden", new Set());
      _(this, "raf", 0);
      _(this, "spinning", !1);
      _(this, "pointers", new Map());
      _(this, "pinchDist", 0);
      _(this, "ro", null);
      _(this, "fileBase", "3D示意圖");
      _(this, "homeParent", null);
      ((this.root = document.createElement("div")),
        (this.root.className = "v3d"),
        (this.root.innerHTML = `
      <div class="v3d-toolbar">
        <div class="v3d-views" role="group" aria-label="視角">
          <button type="button" data-view="iso" title="等角視圖（雙擊畫面也可重設）">等角</button>
          <button type="button" data-view="front">正視</button>
          <button type="button" data-view="side">側視</button>
          <button type="button" data-view="top">俯視</button>
        </div>
        <div class="v3d-actions">
          <button type="button" data-act="spin" title="自動旋轉">⟳ 旋轉</button>
          <button type="button" data-act="png" title="匯出目前畫面為 PNG">⬇ PNG</button>
          <button type="button" data-act="full" title="全螢幕 (Esc 離開)">⛶</button>
        </div>
      </div>
      <div class="v3d-stage"><canvas aria-label="3D 示意圖，可拖曳旋轉、滾輪縮放"></canvas>
        <div class="v3d-hint">拖曳旋轉 · 滾輪／雙指縮放 · Shift＋拖曳平移 · 雙擊重設</div>
      </div>
      <div class="v3d-layers" aria-label="圖層"></div>
      <div class="v3d-note"></div>`),
        (this.canvas = this.root.querySelector("canvas")),
        (this.layerBox = this.root.querySelector(".v3d-layers")),
        (this.noteEl = this.root.querySelector(".v3d-note")),
        this.bind());
    }
    attach(e) {
      (this.isFull ? (this.homeParent = e) : e.appendChild(this.root),
        !this.ro &&
          typeof ResizeObserver != "undefined" &&
          ((this.ro = new ResizeObserver(() => this.request())),
          this.ro.observe(this.canvas)),
        this.request());
    }
    setScene(e, s, o) {
      var a;
      const n = s !== this.sceneKey;
      ((this.scene = e),
        (this.fileBase = o),
        n && ((this.sceneKey = s), this.fit()),
        this.renderLayers(),
        (this.noteEl.textContent = (a = e.note) != null ? a : ""),
        this.request());
    }
    bounds() {
      const e = this.scene;
      if (!e || !e.faces.length) return { c: [0, 0, 0], r: 300 };
      const s = [1 / 0, 1 / 0, 1 / 0],
        o = [-1 / 0, -1 / 0, -1 / 0];
      for (const n of e.faces)
        for (const a of n.pts)
          for (let i = 0; i < 3; i++)
            ((s[i] = Math.min(s[i], a[i])), (o[i] = Math.max(o[i], a[i])));
      return {
        c: Dt(Zt(s, o), 0.5),
        r: Math.hypot(o[0] - s[0], o[1] - s[1], o[2] - s[2]) / 2,
      };
    }
    fit(e = "iso") {
      const { c: s, r: o } = this.bounds(),
        n = {
          iso: [-0.75, 0.42],
          front: [0, 0.02],
          side: [-Math.PI / 2, 0.02],
          top: [0, Math.PI / 2 - 0.01],
        }[e];
      ((this.cam = {
        yaw: n[0],
        pitch: n[1],
        dist: Math.max(150, o * 2.25),
        target: s,
      }),
        e === "iso" && (this.home = { ...this.cam, target: [...s] }));
    }
    renderLayers() {
      const e = this.scene;
      if (!e) return;
      const s = new Set(e.faces.map((o) => o.layer));
      ((this.layerBox.innerHTML = e.layers
        .filter((o) => s.has(o.id))
        .map(
          (
            o,
          ) => `<label class="v3d-layer"><input type="checkbox" data-layer="${o.id}" ${this.hidden.has(o.id) ? "" : "checked"}/>
          <span class="sw" style="background:${o.color}"></span>${o.name}</label>`,
        )
        .join("")),
        this.layerBox.querySelectorAll("[data-layer]").forEach((o) =>
          o.addEventListener("change", () => {
            (o.checked
              ? this.hidden.delete(o.dataset.layer)
              : this.hidden.add(o.dataset.layer),
              this.request());
          }),
        ));
    }
    bind() {
      (this.root.querySelectorAll("[data-view]").forEach((o) =>
        o.addEventListener("click", () => {
          (this.fit(o.dataset.view), this.request());
        }),
      ),
        this.root
          .querySelector('[data-act="spin"]')
          .addEventListener("click", (o) => {
            ((this.spinning = !this.spinning),
              o.currentTarget.classList.toggle("active", this.spinning),
              this.request());
          }),
        this.root
          .querySelector('[data-act="png"]')
          .addEventListener("click", () => this.exportPng()),
        this.root
          .querySelector('[data-act="full"]')
          .addEventListener("click", () => this.toggleFull()),
        document.addEventListener("keydown", (o) => {
          o.key === "Escape" &&
            this.root.classList.contains("is-full") &&
            this.toggleFull();
        }));
      const e = this.canvas;
      (e.addEventListener("pointerdown", (o) => {
        (e.setPointerCapture(o.pointerId),
          this.pointers.set(o.pointerId, { x: o.clientX, y: o.clientY }),
          this.pointers.size === 2 && (this.pinchDist = this.currentPinch()),
          this.root.classList.add("dragging"));
      }),
        e.addEventListener("pointermove", (o) => {
          const n = this.pointers.get(o.pointerId);
          if (!n) return;
          const a = o.clientX - n.x,
            i = o.clientY - n.y;
          if (
            (this.pointers.set(o.pointerId, { x: o.clientX, y: o.clientY }),
            this.pointers.size === 2)
          ) {
            const r = this.currentPinch();
            (this.pinchDist > 0 && this.zoom(this.pinchDist / r),
              (this.pinchDist = r));
          } else
            o.shiftKey || o.buttons === 4 || o.buttons === 2
              ? this.pan(a, i)
              : ((this.cam.yaw -= a * 0.008),
                (this.cam.pitch = Math.max(
                  -0.2,
                  Math.min(Math.PI / 2 - 0.01, this.cam.pitch + i * 0.008),
                )));
          this.request();
        }));
      const s = (o) => {
        (this.pointers.delete(o.pointerId),
          this.pointers.size < 2 && (this.pinchDist = 0),
          this.pointers.size || this.root.classList.remove("dragging"));
      };
      (e.addEventListener("pointerup", s),
        e.addEventListener("pointercancel", s),
        e.addEventListener("contextmenu", (o) => o.preventDefault()),
        e.addEventListener(
          "wheel",
          (o) => {
            (o.preventDefault(), this.zoom(Math.pow(1.0015, o.deltaY)));
          },
          { passive: !1 },
        ),
        e.addEventListener("dblclick", () => {
          ((this.cam = { ...this.home, target: [...this.home.target] }),
            this.request());
        }));
    }
    currentPinch() {
      const [e, s] = [...this.pointers.values()];
      return Math.hypot(e.x - s.x, e.y - s.y) || 1;
    }
    zoom(e) {
      const { r: s } = this.bounds();
      this.cam.dist = Math.max(s * 0.4, Math.min(s * 10, this.cam.dist * e));
    }
    pan(e, s) {
      const o = this.cam.dist / 900,
        n = Math.cos(this.cam.yaw),
        a = Math.sin(this.cam.yaw);
      this.cam.target = [
        this.cam.target[0] - e * o * n,
        this.cam.target[1] + s * o,
        this.cam.target[2] + e * o * a,
      ];
    }
    toggleFull() {
      var s;
      const e = !this.root.classList.contains("is-full");
      (e
        ? ((this.homeParent = this.root.parentElement),
          document.body.appendChild(this.root))
        : (s = this.homeParent) != null && s.isConnected
          ? this.homeParent.appendChild(this.root)
          : this.root.remove(),
        this.root.classList.toggle("is-full", e),
        document.body.classList.toggle("v3d-lock", e),
        this.request());
    }
    get isFull() {
      return this.root.classList.contains("is-full");
    }
    exportPng() {
      this.draw();
      const e = document.createElement("a");
      ((e.download = `${this.fileBase}.png`),
        (e.href = this.canvas.toDataURL("image/png")),
        document.body.appendChild(e),
        e.click(),
        e.remove());
    }
    request() {
      this.raf ||
        (this.raf = requestAnimationFrame(() => {
          ((this.raf = 0),
            this.spinning &&
              this.root.isConnected &&
              ((this.cam.yaw -= 0.006), this.request()),
            this.draw());
        }));
    }
    draw() {
      var z, Z, W;
      const e = this.canvas,
        s = e.clientWidth,
        o = e.clientHeight;
      if (!s || !o) return;
      const n = Math.min(2, window.devicePixelRatio || 1);
      (e.width !== Math.round(s * n) || e.height !== Math.round(o * n)) &&
        ((e.width = Math.round(s * n)), (e.height = Math.round(o * n)));
      const a = e.getContext("2d");
      a.setTransform(n, 0, 0, n, 0, 0);
      const i = a.createLinearGradient(0, 0, 0, o);
      (i.addColorStop(0, "#f8fafc"),
        i.addColorStop(1, "#e2e8f0"),
        (a.fillStyle = i),
        a.fillRect(0, 0, s, o));
      const r = this.scene;
      if (!r) return;
      const { yaw: c, pitch: d, dist: p, target: h } = this.cam,
        g = Math.cos(c),
        b = Math.sin(c),
        u = Math.cos(d),
        f = Math.sin(d),
        m = Math.min(s, o) * 1.25,
        $ = (E) => {
          const C = E[0] - h[0],
            P = E[1] - h[1],
            H = E[2] - h[2],
            U = C * g - H * b,
            J = C * b + H * g,
            O = P * u - J * f,
            D = P * f + J * u;
          return [U, O, D];
        },
        v = (E) => {
          const C = E[0] * g - E[2] * b,
            P = E[0] * b + E[2] * g;
          return [C, E[1] * u - P * f, E[1] * f + P * u];
        },
        y = (E) => {
          const C = Math.max(1, p - E[2]);
          return [s / 2 + (m * E[0]) / C, o / 2 - (m * E[1]) / C];
        };
      if (r.ground) {
        const [E, C] = r.ground.min,
          [P, H] = r.ground.max,
          U = [
            [E, 0, C],
            [P, 0, C],
            [P, 0, H],
            [E, 0, H],
          ];
        (a.beginPath(),
          U.map((O) => y($(O))).forEach(([O, D], j) =>
            j ? a.lineTo(O, D) : a.moveTo(O, D),
          ),
          a.closePath(),
          (a.fillStyle = "rgba(203,213,225,0.55)"),
          a.fill(),
          (a.strokeStyle = "rgba(148,163,184,0.5)"),
          (a.lineWidth = 0.7));
        const J = 50;
        for (let O = Math.ceil(E / J) * J; O <= P; O += J) {
          const [D, j] = [y($([O, 0, C])), y($([O, 0, H]))];
          (a.beginPath(),
            a.moveTo(D[0], D[1]),
            a.lineTo(j[0], j[1]),
            a.stroke());
        }
        for (let O = Math.ceil(C / J) * J; O <= H; O += J) {
          const [D, j] = [y($([E, 0, O])), y($([P, 0, O]))];
          (a.beginPath(),
            a.moveTo(D[0], D[1]),
            a.lineTo(j[0], j[1]),
            a.stroke());
        }
      }
      const w = [];
      for (const E of r.faces) {
        if (this.hidden.has(E.layer)) continue;
        const C = E.pts.map($),
          P = C.reduce((O, D) => Zt(O, D), [0, 0, 0]).map((O) => O / C.length),
          H = v(E.normal),
          U = os([0, 0, p], P);
        if (zs(H, U) <= 0 && !E.alpha) continue;
        const J = 0.58 + 0.42 * Math.max(0, zs(E.normal, Do));
        w.push({
          d: p - P[2],
          pts: C.map(y),
          fill: Ds(E.color, J),
          alpha: (z = E.alpha) != null ? z : 1,
          edge: Ds(E.color, 0.55),
        });
      }
      (w.sort((E, C) => C.d - E.d), (a.lineJoin = "round"));
      for (const E of w)
        (a.beginPath(),
          E.pts.forEach(([C, P], H) => (H ? a.lineTo(C, P) : a.moveTo(C, P))),
          a.closePath(),
          (a.globalAlpha = E.alpha),
          (a.fillStyle = E.fill),
          a.fill(),
          (a.globalAlpha = E.alpha < 1 ? E.alpha * 0.8 : 0.55),
          (a.strokeStyle = E.edge),
          (a.lineWidth = 0.6),
          a.stroke());
      ((a.globalAlpha = 1),
        (a.font = '600 12px "Noto Sans TC","Microsoft JhengHei",sans-serif'),
        (a.textAlign = "left"),
        (a.textBaseline = "middle"));
      for (const E of r.labels) {
        if (this.hidden.has(E.layer)) continue;
        const C = $(E.pos);
        if (p - C[2] < 1) continue;
        const [P, H] = y(C),
          U = a.measureText(E.text).width;
        ((a.fillStyle = "rgba(255,255,255,0.88)"),
          (a.strokeStyle = (Z = E.color) != null ? Z : "#334155"),
          (a.lineWidth = 1),
          a.beginPath(),
          a.roundRect
            ? a.roundRect(P + 6, H - 10, U + 10, 20, 4)
            : a.rect(P + 6, H - 10, U + 10, 20),
          a.fill(),
          a.stroke(),
          a.beginPath(),
          a.arc(P, H, 3, 0, Math.PI * 2),
          (a.fillStyle = (W = E.color) != null ? W : "#334155"),
          a.fill(),
          a.fillText(E.text, P + 11, H + 0.5));
      }
      const L = 42,
        k = o - 40,
        x = [
          [[1, 0, 0], "#dc2626", "X"],
          [[0, 1, 0], "#16a34a", "Y"],
          [[0, 0, 1], "#2563eb", "Z"],
        ];
      for (const [E, C, P] of x) {
        const H = v(E);
        ((a.strokeStyle = C),
          (a.lineWidth = 2),
          a.beginPath(),
          a.moveTo(L, k),
          a.lineTo(L + H[0] * 22, k - H[1] * 22),
          a.stroke(),
          (a.fillStyle = C),
          (a.font = "700 10px sans-serif"),
          a.fillText(P, L + H[0] * 28 - 3, k - H[1] * 28));
      }
    }
  }
  const T = {
      concrete: "#94a3b8",
      plywood: "#e9c46a",
      wood: "#d98b3a",
      woodDark: "#b45f1b",
      secondary: "#a16207",
      steel: "#7b8794",
      prop: "#2563eb",
      brace: "#16a34a",
      tie: "#1f2937",
      frame: "#0e7490",
    },
    ae = [
      { id: "concrete", name: "混凝土", color: T.concrete },
      { id: "plywood", name: "模板", color: T.plywood },
      { id: "joist", name: "角材", color: T.wood },
      { id: "secondary", name: "次梁墊木", color: T.secondary },
      { id: "stringer", name: "貫材", color: T.woodDark },
      { id: "prop", name: "鋼管支撐", color: T.prop },
      { id: "frame", name: "門型排架", color: T.frame },
      { id: "brace", name: "水平繫條／交叉拉桿", color: T.brace },
      { id: "tie", name: "緊結器", color: T.tie },
    ],
    lt = (t, e) => (t.kind === "steel" ? T.steel : e),
    bt = (t, e, s) => {
      const o = [];
      if (s <= 0) return [t];
      for (let n = t; n <= e + 1e-6; n += s) o.push(n);
      return o;
    };
  function Bs(t, e, s, o) {
    t.box([e - 7, 0, s - 7], [e + 7, 1, s + 7], T.prop, "prop");
    const n = Math.min(o - 10, Math.max(60, o * 0.55));
    (t.rod([e, 1, s], [e, n, s], 3, T.prop, "prop"),
      t.rod([e, n, s], [e, o - 1, s], 2.43, "#3b82f6", "prop"),
      t.box([e - 7, o - 1, s - 7], [e + 7, o, s + 7], T.prop, "prop"));
  }
  function ns(t, e) {
    const s = e > 0 ? e : 200;
    return e <= 0 && t <= 350 ? [] : bt(s, t - 30, s);
  }
  function Ro(t, e) {
    var x, z, Z, W;
    const s = new ne(),
      o = (x = t.secondary) != null && x.enabled ? t.secondary : null,
      n =
        t.floorHeight -
        t.slabThickness -
        t.plywood.thickness -
        t.joist.h -
        (o ? o.member.h : 0) -
        t.stringer.h,
      a = Math.max(30, n),
      i = 4,
      r = 4,
      c = bt(0, (i - 1) * t.propSpacing, t.propSpacing),
      d = bt(0, (r - 1) * t.stringerSpacing, t.stringerSpacing),
      p = 25,
      h = -p,
      g = c[c.length - 1] + p,
      b = -p,
      u = d[d.length - 1] + p;
    for (const E of c) for (const C of d) Bs(s, E, C, a);
    const f = a,
      m = f + t.stringer.h,
      $ = m + (o ? o.member.h : 0),
      v = $ + t.joist.h,
      y = v + t.plywood.thickness,
      w = t.stringer.b * Math.max(1, t.stringer.count);
    for (const E of d)
      s.box(
        [h, f, E - w / 2],
        [g, m, E + w / 2],
        lt(t.stringer, T.woodDark),
        "stringer",
      );
    const L = t.joist.b * Math.max(1, t.joist.count);
    if (o) {
      const E = o.member.b * Math.max(1, o.member.count);
      for (const C of bt(h + 12, g - 5, o.spacing))
        s.box(
          [C - E / 2, m, b],
          [C + E / 2, $, u],
          lt(o.member, T.secondary),
          "secondary",
        );
      for (const C of bt(b + 10, u - 5, t.joistSpacing))
        s.box(
          [h, $, C - L / 2],
          [g, v, C + L / 2],
          lt(t.joist, T.wood),
          "joist",
        );
      s.label(
        [h + 12, $ - o.member.h / 2, b],
        `次梁墊木 ${o.member.b}×${o.member.h} @${o.spacing}`,
        "secondary",
        T.secondary,
      );
    } else
      for (const E of bt(h + 10, g - 5, t.joistSpacing))
        s.box(
          [E - L / 2, $, b],
          [E + L / 2, v, u],
          lt(t.joist, T.wood),
          "joist",
        );
    (s.box([h, v, b], [g, y, u], T.plywood, "plywood", void 0, 60),
      s.box(
        [h, y, b],
        [g, y + t.slabThickness, u],
        T.concrete,
        "concrete",
        0.28,
        80,
      ));
    for (const E of ns(a, t.bracedLengthOverride)) {
      for (const C of d)
        s.rod([c[0], E, C], [c[c.length - 1], E, C], 2.43, T.brace, "brace", 6);
      for (const C of c)
        s.rod(
          [C, E + 5, d[0]],
          [C, E + 5, d[d.length - 1]],
          2.43,
          T.brace,
          "brace",
          6,
        );
    }
    const k = c[c.length - 1];
    return (
      s.label(
        [k, a * 0.45, d[0]],
        `鋼管支撐 @${t.propSpacing}×${t.stringerSpacing} cm（L=${l(Number((z = e.meta.propNetH ?? e.meta.propL) != null ? z : a), 0)}）`,
        "prop",
        T.prop,
      ),
      s.label(
        [g, f + t.stringer.h / 2, (Z = d[1]) != null ? Z : 0],
        `貫材 ${t.stringer.b}×${t.stringer.h} @${t.stringerSpacing}`,
        "stringer",
        T.woodDark,
      ),
      s.label(
        o ? [g, v, u] : [(W = c[1]) != null ? W : 0, v, u],
        `角材 ${t.joist.b}×${t.joist.h} @${t.joistSpacing}`,
        "joist",
        T.woodDark,
      ),
      s.label(
        [h, y + t.slabThickness, b],
        `樓版 t=${t.slabThickness} cm`,
        "concrete",
        "#475569",
      ),
      {
        faces: s.faces,
        labels: s.labels,
        layers: ae,
        ground: { min: [h - 40, b - 40], max: [g + 40, u + 40] },
        note: `示意範圍 ${i}×${r} 支撐；樓層高 ${t.floorHeight} cm。${ns(a, t.bracedLengthOverride).length ? "綠色為水平繫條位置示意。" : ""}`,
      }
    );
  }
  function Wo(t, e) {
    var z, Z, W, E, C;
    const s = new ne(),
      o = Math.max(
        30,
        t.floorHeight -
          t.beamDepth -
          t.plywood.thickness -
          t.joist.h -
          t.stringer.h,
      ),
      n = t.beamWidth,
      a = 4,
      i = bt(0, (a - 1) * t.propSpacing, t.propSpacing),
      r = i[i.length - 1],
      c = -30,
      d = r + 30,
      p = (n - 5) / 2,
      h = Math.min(4, Math.max(1, Math.round(t.propRows))),
      g =
        h === 1
          ? [0]
          : Array.from({ length: h }, (P, H) => -p + (2 * p * H) / (h - 1));
    for (const P of i) for (const H of g) Bs(s, P, H, o);
    const b = o,
      u = b + t.stringer.h,
      f = u + t.joist.h,
      m = f + t.plywood.thickness,
      $ = n / 2 + 22,
      v = t.stringer.b * Math.max(1, t.stringer.count);
    for (const P of bt(0, r, t.stringerSpacing))
      s.box(
        [P - v / 2, b, -$],
        [P + v / 2, u, $],
        lt(t.stringer, T.woodDark),
        "stringer",
      );
    const y = t.joistCount,
      w = t.joist.b * Math.max(1, t.joist.count);
    for (let P = 0; P < y; P++) {
      const H = -n / 2 + w / 2 + ((n - w) * P) / Math.max(1, y - 1);
      s.box([c, u, H - w / 2], [d, f, H + w / 2], lt(t.joist, T.wood), "joist");
    }
    const L = t.plywood.thickness;
    (s.box(
      [c, f, -n / 2 - L],
      [d, m, n / 2 + L],
      T.plywood,
      "plywood",
      void 0,
      60,
    ),
      s.box(
        [c, m, -n / 2 - L],
        [d, m + t.beamDepth - t.slabThickness, -n / 2],
        T.plywood,
        "plywood",
        0.75,
        60,
      ),
      s.box(
        [c, m, n / 2],
        [d, m + t.beamDepth - t.slabThickness, n / 2 + L],
        T.plywood,
        "plywood",
        0.75,
        60,
      ),
      s.box(
        [c, m, -n / 2],
        [d, m + t.beamDepth, n / 2],
        T.concrete,
        "concrete",
        0.3,
        80,
      ));
    const k = 70;
    (s.box(
      [c, m + t.beamDepth - t.slabThickness, -n / 2 - k],
      [d, m + t.beamDepth, -n / 2],
      T.concrete,
      "concrete",
      0.22,
      80,
    ),
      s.box(
        [c, m + t.beamDepth - t.slabThickness, n / 2],
        [d, m + t.beamDepth, n / 2 + k],
        T.concrete,
        "concrete",
        0.22,
        80,
      ));
    const x = t.sideForm;
    if (x != null && x.enabled) {
      const P = m + t.beamDepth - t.slabThickness,
        H = x.joist.h,
        U = x.joist.b * Math.max(1, x.joist.count),
        J = x.waler.h,
        O = x.waler.b,
        D = Math.max(1, Math.round(x.waler.count)),
        j = n / 2 + L,
        I = [];
      for (
        let q = m + Math.min(x.joistSpacing / 2, (P - m) / 2);
        q < P - 2;
        q += x.joistSpacing
      )
        I.push(q);
      const R = bt(c + 15, d - 10, x.tieSpacing);
      for (const q of [1, -1]) {
        for (const G of I) {
          const st = q > 0 ? j : -j - H;
          s.box(
            [c, G - U / 2, st],
            [d, G + U / 2, st + H],
            lt(x.joist, T.wood),
            "joist",
          );
        }
        for (const G of x.useWaler === !1 ? [] : R)
          for (let st = 0; st < D; st++) {
            const nt = G + (st - (D - 1) / 2) * (O + 1.5),
              V = q > 0 ? j + H : -j - H - J;
            s.box(
              [nt - O / 2, m - 2, V],
              [nt + O / 2, P, V + J],
              lt(x.waler, T.woodDark),
              "stringer",
            );
          }
      }
      const K = j + H + (x.useWaler === !1 ? 0 : J) + 4;
      for (const q of R)
        for (const G of I) s.rod([q, G, -K], [q, G, K], 0.5, T.tie, "tie", 6);
      (s.label(
        [d, (z = I[I.length - 1]) != null ? z : m, j + H],
        `側模角材 @${x.joistSpacing}`,
        "joist",
        T.woodDark,
      ),
        s.label(
          [(Z = R[1]) != null ? Z : c, (W = I[0]) != null ? W : m, K],
          `側模緊結器 @${x.tieSpacing}`,
          "tie",
          T.tie,
        ));
    }
    for (const P of ns(o, t.bracedLengthOverride)) {
      for (const H of g) s.rod([0, P, H], [r, P, H], 2.43, T.brace, "brace", 6);
      if (g.length > 1)
        for (const H of i)
          s.rod(
            [H, P + 5, g[0]],
            [H, P + 5, g[g.length - 1]],
            2.43,
            T.brace,
            "brace",
            6,
          );
    }
    return (
      s.label(
        [r, o * 0.45, g[g.length - 1]],
        `一排 ${t.propRows} 支 @${t.propSpacing} cm（L=${l(Number((E = e.meta.propNetH ?? e.meta.propL) != null ? E : o), 0)}）`,
        "prop",
        T.prop,
      ),
      s.label(
        [0, b + t.stringer.h / 2, -$],
        `貫材 ${t.stringer.b}×${t.stringer.h} @${t.stringerSpacing}`,
        "stringer",
        T.woodDark,
      ),
      s.label(
        [d, u + t.joist.h / 2, n / 2],
        `角材 ${y} 支`,
        "joist",
        T.woodDark,
      ),
      s.label(
        [c, m + t.beamDepth, 0],
        `樑 ${n}×${t.beamDepth} cm`,
        "concrete",
        "#475569",
      ),
      {
        faces: s.faces,
        labels: s.labels,
        layers: ae,
        ground: { min: [c - 40, -$ - 60], max: [d + 40, $ + 60] },
        note: `示意 ${a} 排支撐；${(C = t.sideForm) != null && C.enabled ? "含樑側模配置" : "樑側模僅示意（未勾選計算側模）"}，兩側版下支撐未繪出。`,
      }
    );
  }
  function No(t) {
    var p;
    const e = new ne(),
      s = 4,
      o = t.frameL1,
      n = t.frameL2,
      a = t.unbracedLength,
      i = t.pipeOuterDia / 2,
      r = bt(0, (s - 1) * o, o),
      c = Math.max(1, Math.round(t.layers));
    for (let h = 0; h < c; h++) {
      const g = h * a,
        b = (h + 1) * a;
      for (const u of r) {
        for (const f of [0, n])
          e.rod([u, g, f], [u, b - 0.5, f], i, T.frame, "frame", 8);
        (e.rod([u, b - 6, 0], [u, b - 6, n], i * 0.9, T.frame, "frame", 6),
          e.rod([u, b - 30, 0], [u, b - 30, n], i * 0.7, T.frame, "frame", 6));
      }
      for (let u = 0; u < r.length - 1; u++)
        for (const f of [0, n]) {
          const m = f + (f === 0 ? -i - 1 : i + 1);
          (e.rod(
            [r[u], g + 25, m],
            [r[u + 1], b - 25, m],
            1.1,
            T.brace,
            "brace",
            5,
          ),
            e.rod(
              [r[u + 1], g + 25, m],
              [r[u], b - 25, m],
              1.1,
              T.brace,
              "brace",
              5,
            ));
        }
    }
    const d = c * a;
    for (const h of r)
      for (const g of [0, n])
        e.box([h - 7, -0.5, g - 7], [h + 7, 0.5, g + 7], T.frame, "frame");
    return (
      e.box(
        [-30, d, -30],
        [r[r.length - 1] + 30, d + t.concreteDepth, n + 30],
        T.concrete,
        "concrete",
        0.25,
        80,
      ),
      e.label(
        [r[r.length - 1], d * 0.5, n],
        `${c} 層排架 L1=${o} × L2=${n} cm`,
        "frame",
        T.frame,
      ),
      e.label(
        [(p = r[1]) != null ? p : 0, a * 0.5, -i],
        "交叉拉桿",
        "brace",
        T.brace,
      ),
      e.label(
        [-30, d + t.concreteDepth, -30],
        `${t.targetType === "slab" ? "樓版" : "樑"} ${t.concreteDepth} cm`,
        "concrete",
        "#475569",
      ),
      {
        faces: e.faces,
        labels: e.labels,
        layers: ae,
        ground: { min: [-70, -70], max: [r[r.length - 1] + 70, n + 70] },
        note: `示意 ${s} 組門型架，每層高度以單層無側撐長 ${a} cm 繪製（上方頂撐與可調座未繪出）。`,
      }
    );
  }
  function Rs(t, e) {
    const s =
        t.upperZoneHeight > 0 && t.upperZoneHeight < t.height
          ? t.upperZoneHeight * 100
          : 0,
      o = e - s,
      n = [];
    let a = Math.max(5, t.bottomOffset);
    for (; a < e - 8 && n.length < 60;)
      (n.push(a),
        (a += s && a >= o - 1e-6 ? t.walerUpperSpacing : t.walerSpacing));
    return n;
  }
  function Ws(t, e, s, o, n, a, i, r, c) {
    const d = e.plywood.thickness,
      p = (k, x) => (s > 0 ? [k, k + x] : [-k - x, -k]),
      [h, g] = p(o, d);
    t.box([n, 0, h], [a, i, g], T.plywood, "plywood", void 0, 60);
    const b = e.joist.h,
      u = e.joist.b * Math.max(1, e.joist.count),
      [f, m] = p(o + d, b);
    for (const k of bt(n + u / 2 + 2, a - u / 2, e.joistSpacing))
      t.box(
        [k - u / 2, 0, f],
        [k + u / 2, i, m],
        lt(e.joist, T.wood),
        "joist",
        void 0,
        50,
      );
    const $ = e.waler.h,
      v = e.waler.b,
      y = Math.max(1, Math.round(e.waler.count)),
      [w, L] = p(o + d + b, $);
    for (const k of r) {
      for (let x = 0; x < y; x++) {
        const z = y === 1 ? 0 : (x - (y - 1) / 2) * (v + 2.5);
        t.box(
          [n - 10, k + z - v / 2, w],
          [a + 10, k + z + v / 2, L],
          lt(e.waler, T.woodDark),
          "stringer",
        );
      }
      for (const x of c) {
        const [z, Z] = p(o + d + b + $, 1.2);
        t.box([x - 4, k - 4, z], [x + 4, k + 4, Z], T.tie, "tie");
      }
    }
    return o + d + b + $ + 1.2;
  }
  function Ko(t) {
    var h, g, b;
    const e = new ne(),
      s = t.height * 100,
      o = 20,
      n = Math.max(3, Math.min(6, Math.round(240 / t.tieSpacing) + 1)),
      a = bt(0, (n - 1) * t.tieSpacing, t.tieSpacing),
      i = -t.tieSpacing / 2,
      r = a[a.length - 1] + t.tieSpacing / 2,
      c = Rs(t, s);
    e.box([i, 0, -o / 2], [r, s, o / 2], T.concrete, "concrete", 0.35, 90);
    const d = Ws(e, t, 1, o / 2, i, r, s, c, a);
    Ws(e, t, -1, o / 2, i, r, s, c, a);
    for (const u of c)
      for (const f of a)
        e.rod([f, u, -d - 3], [f, u, d + 3], 0.5, T.tie, "tie", 6);
    const p = t.upperZoneHeight > 0 && t.upperZoneHeight < t.height;
    return (
      e.label(
        [r + 10, (h = c[0]) != null ? h : 20, d],
        `貫材 下@${t.walerSpacing}${p ? ` / 上@${t.walerUpperSpacing}` : ""} cm`,
        "stringer",
        T.woodDark,
      ),
      e.label(
        [
          (g = a[1]) != null ? g : 0,
          (b = c[Math.min(c.length - 1, 4)]) != null ? b : 60,
          d + 3,
        ],
        `緊結器 ${t.tie.name} @${t.tieSpacing}`,
        "tie",
        T.tie,
      ),
      e.label([i, s * 0.75, d], `角材 @${t.joistSpacing}`, "joist", T.woodDark),
      e.label([i, s, 0], `牆高 ${t.height} m`, "concrete", "#475569"),
      {
        faces: e.faces,
        labels: e.labels,
        layers: ae,
        ground: { min: [i - 50, -d - 60], max: [r + 50, d + 60] },
        note: `牆厚以 ${o} cm、長度 ${l(r - i, 0)} cm 示意（非計算輸入值）。`,
      }
    );
  }
  function Zo(t) {
    var f, m;
    const e = new ne(),
      s = t.height * 100,
      o = 60,
      n = o / 2,
      a = Rs(t, s),
      i = t.plywood.thickness,
      r = t.joist.h,
      c = t.waler.h,
      d = t.waler.b,
      p = t.joist.b * Math.max(1, t.joist.count),
      h = Math.max(1, Math.round(t.waler.count));
    e.box([-n, 0, -n], [n, s, n], T.concrete, "concrete", 0.35, 90);
    const g = n + i + r + c + 14;
    for (const $ of [1, -1]) {
      (e.box(
        [-n - i, 0, $ > 0 ? n : -n - i],
        [n + i, s, $ > 0 ? n + i : -n],
        T.plywood,
        "plywood",
        void 0,
        60,
      ),
        e.box(
          [$ > 0 ? n : -n - i, 0, -n],
          [$ > 0 ? n + i : -n, s, n],
          T.plywood,
          "plywood",
          void 0,
          60,
        ));
      const v = bt(
        -n + p / 2,
        n - p / 2,
        Math.max(p + 1, Math.min(t.joistSpacing, o - p)),
      );
      for (const y of v) {
        const w = [y - p / 2, 0, $ > 0 ? n + i : -n - i - r];
        (e.box(
          w,
          [y + p / 2, s, $ > 0 ? n + i + r : -n - i],
          lt(t.joist, T.wood),
          "joist",
          void 0,
          50,
        ),
          e.box(
            [$ > 0 ? n + i : -n - i - r, 0, y - p / 2],
            [$ > 0 ? n + i + r : -n - i, s, y + p / 2],
            lt(t.joist, T.wood),
            "joist",
            void 0,
            50,
          ));
      }
    }
    const b = n + i + r;
    for (const $ of a) {
      for (let y = 0; y < h; y++) {
        const w = h === 1 ? 0 : (y - (h - 1) / 2) * (d + 2.5),
          L = $ + w - d / 2,
          k = $ + w + d / 2;
        (e.box([-g, L, b], [g, k, b + c], lt(t.waler, T.woodDark), "stringer"),
          e.box(
            [-g, L, -b - c],
            [g, k, -b],
            lt(t.waler, T.woodDark),
            "stringer",
          ),
          e.box(
            [b, L + d + 3, -g],
            [b + c, k + d + 3, g],
            lt(t.waler, T.woodDark),
            "stringer",
          ),
          e.box(
            [-b - c, L + d + 3, -g],
            [-b, k + d + 3, g],
            lt(t.waler, T.woodDark),
            "stringer",
          ));
      }
      const v = b + c + 4;
      for (const y of [1, -1])
        (e.rod(
          [y * (g - 6), $, -v - 3],
          [y * (g - 6), $, v + 3],
          0.55,
          T.tie,
          "tie",
          6,
        ),
          e.rod(
            [-v - 3, $ + d + 3, y * (g - 6)],
            [v + 3, $ + d + 3, y * (g - 6)],
            0.55,
            T.tie,
            "tie",
            6,
          ));
    }
    const u = t.upperZoneHeight > 0 && t.upperZoneHeight < t.height;
    return (
      e.label(
        [g, (f = a[0]) != null ? f : 20, b + c],
        `柱箍 下@${t.walerSpacing}${u ? ` / 上@${t.walerUpperSpacing}` : ""} cm`,
        "stringer",
        T.woodDark,
      ),
      e.label(
        [g - 6, (m = a[Math.min(a.length - 1, 4)]) != null ? m : 60, b + c + 6],
        `緊結器 ${t.tie.name} @${t.tieSpacing}`,
        "tie",
        T.tie,
      ),
      e.label(
        [-n, s * 0.7, n + i + r],
        `角材 @${t.joistSpacing}`,
        "joist",
        T.woodDark,
      ),
      e.label([-n, s, -n], `柱高 ${t.height} m`, "concrete", "#475569"),
      {
        faces: e.faces,
        labels: e.labels,
        layers: ae,
        ground: { min: [-g - 50, -g - 50], max: [g + 50, g + 50] },
        note: `柱斷面以 ${o}×${o} cm 示意（非計算輸入值）；緊結器位置為示意。`,
      }
    );
  }
  function Uo(t, e) {
    switch (t.type) {
      case "slab":
        return Ro(t, e);
      case "beam":
        return Wo(t, e);
      case "frame":
        return No(t);
      case "column":
        return Zo(t);
      case "wall":
        return Ko(t);
    }
  }
  const qo = (() => {
    const t = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let s = e;
      for (let o = 0; o < 8; o++) s = s & 1 ? 3988292384 ^ (s >>> 1) : s >>> 1;
      t[e] = s >>> 0;
    }
    return t;
  })();
  function _o(t) {
    let e = 4294967295;
    for (let s = 0; s < t.length; s++) e = qo[(e ^ t[s]) & 255] ^ (e >>> 8);
    return (e ^ 4294967295) >>> 0;
  }
  function Vt(t) {
    return new TextEncoder().encode(t);
  }
  async function Jo(t) {
    if (typeof CompressionStream == "undefined") return null;
    try {
      const e = new CompressionStream("deflate-raw"),
        s = e.writable.getWriter(),
        o = new Uint8Array(t.byteLength);
      (o.set(t), s.write(o), s.close());
      const n = e.readable.getReader(),
        a = [];
      let i = 0;
      for (;;) {
        const { done: d, value: p } = await n.read();
        if (d) break;
        p && (a.push(p), (i += p.byteLength));
      }
      const r = new Uint8Array(i);
      let c = 0;
      for (const d of a) (r.set(d, c), (c += d.byteLength));
      return r;
    } catch {
      return null;
    }
  }
  async function Vo(t, e = !1) {
    const s = [],
      o = [];
    let n = 0;
    for (const h of t) {
      const g = Vt(h.name),
        b = h.data,
        u = _o(b),
        f = b.length;
      let m = b,
        $ = 0;
      if (e && h.compressible && f > 256) {
        const x = await Jo(b);
        x && x.length < f && ((m = x), ($ = 8));
      }
      const v = m.length,
        y = new Uint8Array(30 + g.length),
        w = new DataView(y.buffer);
      (w.setUint32(0, 67324752, !0),
        w.setUint16(4, 20, !0),
        w.setUint16(6, 2048, !0),
        w.setUint16(8, $, !0),
        w.setUint16(10, 0, !0),
        w.setUint16(12, 21537, !0),
        w.setUint32(14, u, !0),
        w.setUint32(18, v, !0),
        w.setUint32(22, f, !0),
        w.setUint16(26, g.length, !0),
        w.setUint16(28, 0, !0),
        y.set(g, 30),
        s.push(y, m));
      const L = new Uint8Array(46 + g.length),
        k = new DataView(L.buffer);
      (k.setUint32(0, 33639248, !0),
        k.setUint16(4, 20, !0),
        k.setUint16(6, 20, !0),
        k.setUint16(8, 2048, !0),
        k.setUint16(10, $, !0),
        k.setUint16(12, 0, !0),
        k.setUint16(14, 21537, !0),
        k.setUint32(16, u, !0),
        k.setUint32(20, v, !0),
        k.setUint32(24, f, !0),
        k.setUint16(28, g.length, !0),
        k.setUint16(30, 0, !0),
        k.setUint16(32, 0, !0),
        k.setUint16(34, 0, !0),
        k.setUint16(36, 0, !0),
        k.setUint32(38, 0, !0),
        k.setUint32(42, n, !0),
        L.set(g, 46),
        o.push(L),
        (n += y.length + v));
    }
    const a = o.reduce((h, g) => h + g.length, 0),
      i = new Uint8Array(22),
      r = new DataView(i.buffer);
    (r.setUint32(0, 101010256, !0),
      r.setUint16(4, 0, !0),
      r.setUint16(6, 0, !0),
      r.setUint16(8, t.length, !0),
      r.setUint16(10, t.length, !0),
      r.setUint32(12, a, !0),
      r.setUint32(16, n, !0),
      r.setUint16(20, 0, !0));
    const c = n + a + i.length,
      d = new Uint8Array(c);
    let p = 0;
    for (const h of s) (d.set(h, p), (p += h.length));
    for (const h of o) (d.set(h, p), (p += h.length));
    return (d.set(i, p), d);
  }
  async function Go(t) {
    if (typeof document == "undefined" || typeof Image == "undefined")
      return null;
    try {
      const e = t.match(/viewBox="0\s+0\s+([\d.]+)\s+([\d.]+)"/),
        s = e ? Math.round(Number(e[1])) : 640,
        o = e ? Math.round(Number(e[2])) : 280,
        n = t.includes("xmlns=")
          ? t
          : t.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'),
        a = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(n),
        i = await new Promise((u, f) => {
          const m = new Image();
          ((m.onload = () => u(m)), (m.onerror = f), (m.src = a));
        }),
        r = 2,
        c = document.createElement("canvas");
      ((c.width = s * r), (c.height = o * r));
      const d = c.getContext("2d");
      if (!d) return null;
      ((d.fillStyle = "#ffffff"),
        d.fillRect(0, 0, c.width, c.height),
        d.drawImage(i, 0, 0, c.width, c.height));
      const h = c.toDataURL("image/png").split(",")[1];
      if (!h) return null;
      const g = atob(h),
        b = new Uint8Array(g.length);
      for (let u = 0; u < g.length; u++) b[u] = g.charCodeAt(u);
      return { bytes: b, width: s, height: o };
    } catch {
      return null;
    }
  }
  function Ns(t) {
    return String(t)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }
  function S(t, e = {}) {
    return `<w:r><w:rPr>${[e.mono ? '<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" w:eastAsia="Microsoft JhengHei"/>' : '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Microsoft JhengHei"/>', e.bold ? "<w:b/>" : "", e.size ? `<w:sz w:val="${e.size}"/><w:szCs w:val="${e.size}"/>` : "", e.color ? `<w:color w:val="${e.color}"/>` : ""].filter(Boolean).join("")}</w:rPr><w:t xml:space="preserve">${Ns(t)}</w:t></w:r>`;
  }
  function F(t, e = {}) {
    var n, a;
    const s = [
      e.leftBorder
        ? `<w:left w:val="single" w:sz="18" w:space="6" w:color="${e.leftBorder}"/>`
        : "",
      e.bottomBorder
        ? `<w:bottom w:val="single" w:sz="8" w:space="3" w:color="${e.bottomBorder}"/>`
        : "",
    ].filter(Boolean);
    return `<w:p><w:pPr>${[e.align ? `<w:jc w:val="${e.align}"/>` : "", e.keepNext ? "<w:keepNext/>" : "", s.length ? `<w:pBdr>${s.join("")}</w:pBdr>` : "", e.shading ? `<w:shd w:val="clear" w:color="auto" w:fill="${e.shading}"/>` : "", `<w:spacing w:before="${(n = e.before) != null ? n : 20}" w:after="${(a = e.after) != null ? a : 60}"${e.line ? ` w:line="${e.line}" w:lineRule="auto"` : ""}/>`].filter(Boolean).join("")}</w:pPr>${t}</w:p>`;
  }
  function Fe() {
    return '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
  }
  function Ft(t, e, s = "CBD5E1") {
    const o = e.map((i) => `<w:gridCol w:w="${i}"/>`).join(""),
      n = e.reduce((i, r) => i + r, 0),
      a = t
        .map((i) => {
          let r = 0;
          return `<w:tr><w:trPr><w:cantSplit/></w:trPr>${i
            .map((d) => {
              var b, u, f;
              const p = (b = d.colSpan) != null ? b : 1,
                h =
                  (u = d.width) != null
                    ? u
                    : e.slice(r, r + p).reduce((m, $) => m + $, 0);
              return (
                (r += p),
                `<w:tc><w:tcPr>${[`<w:tcW w:w="${h}" w:type="dxa"/>`, p > 1 ? `<w:gridSpan w:val="${p}"/>` : "", d.shading ? `<w:shd w:val="clear" w:color="auto" w:fill="${d.shading}"/>` : "", `<w:vAlign w:val="${(f = d.vAlign) != null ? f : "center"}"/>`, '<w:tcMar><w:top w:w="55" w:type="dxa"/><w:bottom w:w="55" w:type="dxa"/><w:left w:w="95" w:type="dxa"/><w:right w:w="95" w:type="dxa"/></w:tcMar>'].filter(Boolean).join("")}</w:tcPr>${d.content}</w:tc>`
              );
            })
            .join("")}</w:tr>`;
        })
        .join("");
    return `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="${n}" w:type="dxa"/>
      <w:tblLayout w:type="fixed"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="4" w:space="0" w:color="${s}"/>
        <w:left w:val="single" w:sz="4" w:space="0" w:color="${s}"/>
        <w:bottom w:val="single" w:sz="4" w:space="0" w:color="${s}"/>
        <w:right w:val="single" w:sz="4" w:space="0" w:color="${s}"/>
        <w:insideH w:val="single" w:sz="4" w:space="0" w:color="${s}"/>
        <w:insideV w:val="single" w:sz="4" w:space="0" w:color="${s}"/>
      </w:tblBorders>
    </w:tblPr>
    <w:tblGrid>${o}</w:tblGrid>
    ${a}
  </w:tbl>`;
  }
  function Xo(t, e) {
    const n = t.widthPx / Math.max(1, t.heightPx);
    let a = 5832e3,
      i = Math.round(a / n);
    return (
      i > 2304e3 && ((i = 2304e3), (a = Math.round(i * n))),
      `<w:p>
    <w:pPr><w:jc w:val="center"/><w:spacing w:before="40" w:after="60"/></w:pPr>
    <w:r>
      <w:drawing>
        <wp:inline distT="0" distB="0" distL="0" distR="0">
          <wp:extent cx="${a}" cy="${i}"/>
          <wp:docPr id="${e}" name="Diagram ${e}"/>
          <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
            <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
              <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                <pic:nvPicPr>
                  <pic:cNvPr id="${e}" name="${Ns(t.fileName)}"/>
                  <pic:cNvPicPr/>
                </pic:nvPicPr>
                <pic:blipFill>
                  <a:blip r:embed="${t.rId}"/>
                  <a:stretch><a:fillRect/></a:stretch>
                </pic:blipFill>
                <pic:spPr>
                  <a:xfrm><a:off x="0" y="0"/><a:ext cx="${a}" cy="${i}"/></a:xfrm>
                  <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                </pic:spPr>
              </pic:pic>
            </a:graphicData>
          </a:graphic>
        </wp:inline>
      </w:drawing>
    </w:r>
  </w:p>`
    );
  }
  async function Yo(t, e, s = {}) {
    var D, j;
    const o = (D = s.startPage) != null ? D : 1,
      { settings: n, cases: a } = t,
      i = s.includeImages !== !1,
      r = (j = s.compress) != null ? j : i,
      c = e.length > 0 && e.every((I) => I.allOk),
      p = 1 + e.reduce((I, R) => I + R.steps.length, 0) - 1,
      h = Ge(e, o),
      g = new Map(),
      b = [];
    let u = 1;
    async function f(I) {
      if (!i || !I) return null;
      const R = g.get(I);
      if (R) return R;
      const K = await Go(I);
      if (!K) return null;
      const q = u++,
        G = {
          rId: `rIdImg${q}`,
          fileName: `diagram_${q}.png`,
          bytes: K.bytes,
          widthPx: K.width,
          heightPx: K.height,
        };
      return (g.set(I, G), b.push(G), G);
    }
    const m = [],
      $ = 9866;
    m.push(
      F(
        S("STRUCTURAL FORMWORK & SHORING CALCULATION REPORT", {
          size: 18,
          bold: !0,
          color: "64748B",
        }),
        { align: "center", before: 400, after: 1200 },
      ),
      F(
        S(n.projectName || "（未填寫工程名稱）", {
          size: 32,
          bold: !0,
          color: "1E3A8A",
        }),
        { align: "center", before: 200, after: 320 },
      ),
      F(
        S(n.reportTitle || "模板支撐應力計算書", {
          size: 52,
          bold: !0,
          color: "0F172A",
        }),
        { align: "center", before: 80, after: 400 },
      ),
      F(S("━━━━━━━━━━━━━━━━━━━━━━", { size: 20, color: "1D4ED8" }), {
        align: "center",
        before: 0,
        after: 600,
      }),
      Ft(
        [
          [
            {
              shading: "F8FAFC",
              content:
                F(S("檢核項目總數", { size: 18, color: "64748B" }), {
                  after: 20,
                }) +
                F(
                  S(`${a.length} 項（共 ${p} 頁計算頁）`, {
                    size: 22,
                    bold: !0,
                  }),
                ),
            },
            {
              shading: "F8FAFC",
              content:
                F(S("整體檢核狀態", { size: 18, color: "64748B" }), {
                  after: 20,
                }) +
                F(
                  S(c ? "全數檢核合格 (ALL OK)" : "尚有項目需檢討 (NG)", {
                    size: 22,
                    bold: !0,
                    color: c ? "15803D" : "B91C1C",
                  }),
                ),
            },
          ],
          [
            {
              shading: "F8FAFC",
              content:
                F(S("剪應力檢核模式", { size: 18, color: "64748B" }), {
                  after: 20,
                }) +
                F(
                  S(
                    n.shearFormula === "rectangular"
                      ? "矩形斷面最大剪應力 (1.5V/A)"
                      : "平均剪應力 (V/A)",
                    { size: 22, bold: !0 },
                  ),
                ),
            },
            {
              shading: "F8FAFC",
              content:
                F(S("計算日期", { size: 18, color: "64748B" }), { after: 20 }) +
                F(S(n.date || "—", { size: 22, bold: !0 })),
            },
          ],
        ],
        [Math.floor($ / 2), $ - Math.floor($ / 2)],
      ),
      F(S(""), { before: 1600, after: 200 }),
      Ft(
        [
          [
            {
              shading: "F1F5F9",
              content: F(
                S("設計計算", { size: 19, bold: !0, color: "334155" }),
                { align: "center" },
              ),
            },
            {
              shading: "F1F5F9",
              content: F(
                S("複核審查", { size: 19, bold: !0, color: "334155" }),
                { align: "center" },
              ),
            },
            {
              shading: "F1F5F9",
              content: F(
                S("技師簽章", { size: 19, bold: !0, color: "334155" }),
                { align: "center" },
              ),
            },
          ],
          [
            {
              content: F(S(n.designer || " ", { size: 22, bold: !0 }), {
                align: "center",
                before: 360,
                after: 360,
              }),
            },
            {
              content: F(S(n.reviewer || " ", { size: 22, bold: !0 }), {
                align: "center",
                before: 360,
                after: 360,
              }),
            },
            {
              content: F(S(" ", { size: 22 }), {
                align: "center",
                before: 360,
                after: 360,
              }),
            },
          ],
        ],
        [3288, 3289, 3289],
        "334155",
      ),
      Fe(),
    );
    const v = m.length,
      y = (I) =>
        F(S(I, { size: 24, bold: !0, color: "1E3A8A" }), {
          leftBorder: "1D4ED8",
          before: 180,
          after: 80,
          keepNext: !0,
        });
    m.push(
      F(
        S(`設計依據與材料載重說明　｜　${n.projectName}`, {
          size: 19,
          bold: !0,
          color: "1E293B",
        }),
        { bottomBorder: "1E293B", after: 120 },
      ),
      y("壹、設計參考規範"),
      F(
        S("1. 結構力學設計手冊，清田清司、高須治男原著，江新煌、蔡震邦編譯。", {
          size: 20,
        }),
      ),
      F(
        S(
          "2. 最新建築技術規則及內政部頒布「木構造建築物設計及施工技術規範」第 4.2～4.5 節。",
          { size: 20 },
        ),
      ),
      F(
        S(
          "3. 鋼結構設計學（AISC ASD 容許應力設計法）及營造安全衛生設施標準。",
          { size: 20 },
        ),
      ),
      F(
        S(
          "4. 日本建築學會 JASS 5 混凝土工程標準規範（柱、牆模板混凝土側壓力計算）。",
          { size: 20 },
        ),
      ),
      y("貳、設計範圍"),
      F(
        S("本計算書針對「", { size: 20 }) +
          S(n.projectName, { size: 20, bold: !0 }) +
          S(
            `」之${Is(a)}模板與支撐系統進行結構應力、撓度、挫屈承載與緊結器拉力檢核。`,
            { size: 20 },
          ),
      ),
      y("參、使用模板與支撐材料性質彙整"),
      Ft(
        [
          [
            {
              shading: "F1F5F9",
              content: F(S("構件類別", { size: 18, bold: !0 })),
            },
            {
              shading: "F1F5F9",
              content: F(S("專案採用規格", { size: 18, bold: !0 })),
            },
            {
              shading: "F1F5F9",
              content: F(S("E / 斷面", { size: 18, bold: !0 }), {
                align: "right",
              }),
            },
            {
              shading: "F1F5F9",
              content: F(S("Fb (kg/cm²)", { size: 18, bold: !0 }), {
                align: "right",
              }),
            },
            {
              shading: "F1F5F9",
              content: F(S("Fv (kg/cm²)", { size: 18, bold: !0 }), {
                align: "right",
              }),
            },
          ],
          ...js(a).map((I) =>
            I.Fv !== void 0
              ? [
                  { content: F(S(I.category, { size: 18 })) },
                  { content: F(S(I.spec, { size: 18 })) },
                  { content: F(S(I.E, { size: 18 }), { align: "right" }) },
                  { content: F(S(I.Fb, { size: 18 }), { align: "right" }) },
                  { content: F(S(I.Fv, { size: 18 }), { align: "right" }) },
                ]
              : [
                  { content: F(S(I.category, { size: 18 })) },
                  { content: F(S(I.spec, { size: 18 })) },
                  { content: F(S(I.E, { size: 18 }), { align: "right" }) },
                  { colSpan: 2, content: F(S(I.Fb, { size: 18 })) },
                ],
          ),
        ],
        [1700, 3566, 1500, 1550, 1550],
      ),
      F(
        S(
          `註：本計算書剪應力檢核採 ${n.shearFormula === "rectangular" ? "矩形斷面最大剪應力 fv = 1.5V / A（木材適用）" : "平均剪應力 fv = V / A（與參考計算書一致）"}。`,
          { size: 18, color: "475569" },
        ),
        { shading: "F8FAFC", before: 80, after: 40 },
      ),
      F(S("材料資料來源：", { size: 18, color: "475569", bold: !0 }), {
        before: 40,
        after: 20,
      }),
      ...materialSourceList(a).map((I) =>
        F(S(`・${I.name}：${I.source}`, { size: 17, color: "475569" }), {
          before: 0,
          after: 20,
        }),
      ),
      y("肆、參考設計載重"),
      Ft(
        [
          [
            { content: F(S("混凝土單位重 (D/L，水平構件)", { size: 19 })) },
            {
              content: F(
                S(`${n.concreteUnitWeight} ton/m³`, { size: 19, bold: !0 }),
                { align: "right" },
              ),
            },
          ],
          [
            { content: F(S("混凝土澆置衝擊載重 (Impact Load)", { size: 19 })) },
            {
              content: F(S(`${n.impactLoad} ton/m²`, { size: 19, bold: !0 }), {
                align: "right",
              }),
            },
          ],
          [
            { content: F(S("人員機具模板重活載重 (L/L)", { size: 19 })) },
            {
              content: F(S(`${n.liveLoad} ton/m²`, { size: 19, bold: !0 }), {
                align: "right",
              }),
            },
          ],
          [
            { content: F(S("混凝土側壓力單位重 (W₀，JASS 5)", { size: 19 })) },
            {
              content: F(
                S(`${n.lateralConcreteUnitWeight} kg/m³`, {
                  size: 19,
                  bold: !0,
                }),
                { align: "right" },
              ),
            },
          ],
          [
            { content: F(S("撓度容許上限 (Deflection)", { size: 19 })) },
            {
              content: F(
                S("δ ≤ 0.3 cm 且（主構件）δ ≤ L / 240", { size: 19, bold: !0 }),
                { align: "right" },
              ),
            },
          ],
        ],
        [5866, 4e3],
      ),
      Fe(),
    );
    const w = m.length,
      L = [
        [
          {
            shading: "F1F5F9",
            content: F(S("#", { size: 18, bold: !0 }), { align: "center" }),
          },
          {
            shading: "F1F5F9",
            content: F(S("類型", { size: 18, bold: !0 }), { align: "center" }),
          },
          {
            shading: "F1F5F9",
            content: F(S("計算檢核項目", { size: 18, bold: !0 })),
          },
          {
            shading: "F1F5F9",
            content: F(S("判定", { size: 18, bold: !0 }), { align: "center" }),
          },
          {
            shading: "F1F5F9",
            content: F(S("頁次", { size: 18, bold: !0 }), { align: "right" }),
          },
        ],
        ...h.map(
          (
            { title: I, typeLabel: R, allOk: K, startPage: q, endPage: G },
            st,
          ) => [
            {
              content: F(S(String(st + 1), { size: 18 }), { align: "center" }),
            },
            { content: F(S(R, { size: 18 }), { align: "center" }) },
            { content: F(S(I, { size: 18, bold: !0, color: "1D4ED8" })) },
            {
              shading: K ? "DCFCE7" : "FEE2E2",
              content: F(
                S(K ? "OK" : "NG", {
                  size: 18,
                  bold: !0,
                  color: K ? "166534" : "991B1B",
                }),
                { align: "center" },
              ),
            },
            {
              content: F(
                S(`第 ${q === G ? q : `${q}～${G}`} 頁`, { size: 18 }),
                { align: "right" },
              ),
            },
          ],
        ),
      ],
      k = [
        [
          {
            shading: "F1F5F9",
            content: F(S("#", { size: 18, bold: !0 }), { align: "center" }),
          },
          {
            shading: "F1F5F9",
            content: F(S("項目名稱", { size: 18, bold: !0 })),
          },
          {
            shading: "F1F5F9",
            content: F(S("配置規格摘要", { size: 18, bold: !0 })),
          },
          {
            shading: "F1F5F9",
            content: F(S("結果", { size: 18, bold: !0 }), { align: "center" }),
          },
        ],
        ...h.map((I, R) => [
          { content: F(S(String(R + 1), { size: 17 }), { align: "center" }) },
          { content: F(S(I.title, { size: 17, bold: !0 })) },
          { content: F(S(I.summary.join("；"), { size: 17 })) },
          {
            shading: I.allOk ? "DCFCE7" : "FEE2E2",
            content: F(
              S(I.allOk ? "OK" : "NG", {
                size: 17,
                bold: !0,
                color: I.allOk ? "166534" : "991B1B",
              }),
              { align: "center" },
            ),
          },
        ]),
      ];
    m.push(
      F(
        S(`目錄與總檢核彙整表　｜　${n.projectName}`, {
          size: 19,
          bold: !0,
          color: "1E293B",
        }),
        { bottomBorder: "1E293B", after: 120 },
      ),
      F(S("目　錄", { size: 26, bold: !0, color: "0F172A" }), {
        align: "center",
        before: 80,
        after: 100,
      }),
      Ft(L, [600, 1250, 5616, 900, 1500]),
      F(
        S("各構件配模與支撐配置彙整表", {
          size: 24,
          bold: !0,
          color: "0F172A",
        }),
        { align: "center", before: 240, after: 100 },
      ),
      Ft(k, [550, 2700, 5716, 900]),
    );
    const x = m.length;
    let z = 1,
      Z = o;
    for (let I = 0; I < a.length; I++) {
      const R = a[I],
        K = e[I];
      for (let q = 0; q < K.steps.length; q++) {
        const G = K.steps[q],
          st = Z++,
          nt = q === K.steps.length - 1;
        (m.push(Fe()),
          m.push(
            F(
              S(K.title, { size: 19, bold: !0, color: "1E293B" }) +
                S(`　｜　${n.projectName}　（第 ${st} 頁）`, {
                  size: 17,
                  color: "64748B",
                }),
              { bottomBorder: "1E293B", after: 80 },
            ),
          ),
          m.push(
            F(
              S(`${G.stepNumber}、${G.title}`, {
                size: 26,
                bold: !0,
                color: "0F172A",
              }),
              { before: 40, after: 20, keepNext: !0 },
            ),
            F(S(G.subtitle, { size: 18, color: "475569" }), { after: 80 }),
          ),
          m.push(
            F(S("斷面與材料性質", { size: 19, bold: !0, color: "1E3A8A" }), {
              before: 40,
              after: 40,
              keepNext: !0,
            }),
            Ft(
              [
                [
                  {
                    shading: "F1F5F9",
                    content: F(S("項目", { size: 17, bold: !0 })),
                  },
                  {
                    shading: "F1F5F9",
                    content: F(S("計算式／依據", { size: 17, bold: !0 })),
                  },
                  {
                    shading: "F1F5F9",
                    content: F(S("數值", { size: 17, bold: !0 }), {
                      align: "right",
                    }),
                  },
                ],
                ...G.properties.map((N) => {
                  var Q;
                  return [
                    { content: F(S(N.label, { size: 17 })) },
                    {
                      content: F(
                        S((Q = N.formula) != null ? Q : "—", {
                          size: 16,
                          mono: !0,
                          color: "475569",
                        }),
                      ),
                    },
                    {
                      content: F(
                        S(`${N.value} ${N.unit}`.trim(), {
                          size: 17,
                          bold: !0,
                        }),
                        { align: "right" },
                      ),
                    },
                  ];
                }),
              ],
              [3100, 4466, 2300],
            ),
          ),
          m.push(
            F(S("設計載重與條件", { size: 19, bold: !0, color: "1E3A8A" }), {
              before: 80,
              after: 40,
              keepNext: !0,
            }),
            Ft(
              [
                [
                  {
                    shading: "F1F5F9",
                    content: F(S("項目", { size: 17, bold: !0 })),
                  },
                  {
                    shading: "F1F5F9",
                    content: F(S("計算式／依據", { size: 17, bold: !0 })),
                  },
                  {
                    shading: "F1F5F9",
                    content: F(S("數值", { size: 17, bold: !0 }), {
                      align: "right",
                    }),
                  },
                ],
                ...G.loads.map((N) => {
                  var Q;
                  return [
                    { content: F(S(N.label, { size: 17 })) },
                    {
                      content: F(
                        S((Q = N.formula) != null ? Q : "—", {
                          size: 16,
                          mono: !0,
                          color: "475569",
                        }),
                      ),
                    },
                    {
                      content: F(
                        S(`${N.value} ${N.unit}`.trim(), {
                          size: 17,
                          bold: !0,
                        }),
                        { align: "right" },
                      ),
                    },
                  ];
                }),
              ],
              [3100, 4466, 2300],
            ),
          ),
          m.push(
            F(S(G.spanInfo, { size: 18, bold: !0, color: "1E3A8A" }), {
              shading: "EFF6FF",
              leftBorder: "2563EB",
              before: 80,
              after: 80,
            }),
          ));
        const V = Ve(G.diagramKey, R, K, n),
          tt = await f(V);
        (tt && m.push(Xo(tt, z++)),
          m.push(
            F(S("強度與變形檢核", { size: 19, bold: !0, color: "1E3A8A" }), {
              before: 60,
              after: 40,
              keepNext: !0,
            }),
            Ft(
              [
                [
                  {
                    shading: "F1F5F9",
                    content: F(S("檢核項目", { size: 17, bold: !0 })),
                  },
                  {
                    shading: "F1F5F9",
                    content: F(S("公式與計算代入", { size: 17, bold: !0 })),
                  },
                  {
                    shading: "F1F5F9",
                    content: F(S("計算值 vs 容許值", { size: 17, bold: !0 }), {
                      align: "right",
                    }),
                  },
                  {
                    shading: "F1F5F9",
                    content: F(S("判定", { size: 17, bold: !0 }), {
                      align: "center",
                    }),
                  },
                ],
                ...G.checks.map((N) => {
                  const Q = `${l(N.value, N.unit === "cm" ? 3 : 2)} ${N.unit} ${N.ok ? "≤" : ">"} ${N.limitLabel}`,
                    pt =
                      F(
                        S(`公式：${N.formula}`, {
                          size: 16,
                          mono: !0,
                          color: "334155",
                        }),
                        { after: 20 },
                      ) +
                      F(
                        S(`計算：${N.substitution}`, {
                          size: 16,
                          mono: !0,
                          color: "334155",
                        }),
                        { after: N.suggestion ? 20 : 0 },
                      ) +
                      (N.suggestion
                        ? F(
                            S(`※ 建議：${N.suggestion}`, {
                              size: 16,
                              bold: !0,
                              color: "B91C1C",
                            }),
                          )
                        : "");
                  return [
                    {
                      shading: N.ok ? void 0 : "FEF2F2",
                      content: F(S(N.label, { size: 17, bold: !0 })),
                    },
                    { shading: N.ok ? void 0 : "FEF2F2", content: pt },
                    {
                      shading: N.ok ? void 0 : "FEF2F2",
                      content: F(S(Q, { size: 17, bold: !0 }), {
                        align: "right",
                      }),
                    },
                    {
                      shading: N.ok ? "DCFCE7" : "FEE2E2",
                      content: F(
                        S(N.ok ? "OK!" : "NG!", {
                          size: 18,
                          bold: !0,
                          color: N.ok ? "166534" : "991B1B",
                        }),
                        { align: "center" },
                      ),
                    },
                  ];
                }),
              ],
              [1900, 4766, 2300, 900],
            ),
          ),
          G.notes.length > 0 &&
            m.push(
              F(
                G.notes
                  .map((N, Q) =>
                    S(
                      `${
                        Q > 0
                          ? `
`
                          : ""
                      }※ ${N}`,
                      { size: 17, color: "92400E" },
                    ),
                  )
                  .join(""),
                {
                  shading: "FFFBEB",
                  leftBorder: "F59E0B",
                  before: 80,
                  after: 60,
                },
              ),
            ),
          nt &&
            m.push(
              Ft(
                [
                  [
                    {
                      shading: "F8FAFC",
                      content:
                        F(
                          S(`${K.title} — 配模與支撐配置摘要`, {
                            size: 19,
                            bold: !0,
                            color: "0F172A",
                          }),
                          { bottomBorder: "CBD5E1", after: 50 },
                        ) +
                        K.summaryConfig
                          .map((N) =>
                            F(S(`• ${N}`, { size: 18 }), { after: 20 }),
                          )
                          .join(""),
                    },
                  ],
                ],
                [$],
                "1E293B",
              ),
            ));
      }
    }
    (s.toc === !1 && m.splice(w, x - w),
      s.basis === !1 && m.splice(v, w - v),
      s.cover === !1 && m.splice(0, v));
    const W = Fe();
    for (let I = m.length - 1; I > 0; I--)
      m[I] === W && m[I - 1] === W && m.splice(I, 1);
    for (; m[0] === W;) m.shift();
    const E = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
            xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
  <w:body>
    ${m.join(`
`)}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1020" w:right="1020" w:bottom="1020" w:left="1020" w:header="567" w:footer="567" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`,
      C = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Microsoft JhengHei"/>
        <w:sz w:val="20"/>
        <w:szCs w:val="20"/>
        <w:color w:val="0F172A"/>
      </w:rPr>
    </w:rPrDefault>
  </w:docDefaults>
</w:styles>`,
      H = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  ${b.map(
    (I) =>
      `<Relationship Id="${I.rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${I.fileName}"/>`,
  ).join(`
  `)}
</Relationships>`,
      O = [
        {
          name: "[Content_Types].xml",
          data: Vt(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`),
          compressible: !0,
        },
        {
          name: "_rels/.rels",
          data: Vt(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`),
          compressible: !0,
        },
        { name: "word/document.xml", data: Vt(E), compressible: !0 },
        { name: "word/styles.xml", data: Vt(C), compressible: !0 },
        { name: "word/_rels/document.xml.rels", data: Vt(H), compressible: !0 },
        ...b.map((I) => ({
          name: `word/media/${I.fileName}`,
          data: I.bytes,
          compressible: !1,
        })),
      ];
    return Vo(O, r);
  }
  function Qo(t, e, s) {
    const o = new Uint8Array(e.byteLength);
    o.set(e);
    const n = new Blob([o.buffer], { type: s }),
      a = URL.createObjectURL(n),
      i = document.createElement("a");
    ((i.href = a),
      (i.download = t),
      document.body.appendChild(i),
      i.click(),
      document.body.removeChild(i),
      setTimeout(() => URL.revokeObjectURL(a), 1e3));
  }
  const Lt = "kg/cm²",
    Le = "(max-width: 820px)";
  function M(t) {
    return String(t)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function Gt(t, e, s) {
    const o = e.split(".");
    let n = t;
    for (let a = 0; a < o.length - 1; a++) n = n[o[a]];
    n[o[o.length - 1]] = s;
  }
  function Mt(t, e) {
    return e.split(".").reduce((s, o) => (s == null ? void 0 : s[o]), t);
  }
  function as(t, e = "", s = {}) {
    if (t && typeof t == "object")
      for (const [o, n] of Object.entries(t)) as(n, e ? `${e}.${o}` : o, s);
    else s[e] = t;
    return s;
  }
  function Xt(t, e) {
    return (t || e).replace(/[\\/:*?"<>|]/g, "_");
  }
  function A(t, e, s, o = {}) {
    var c;
    const n = o.unit ? ` <span class="unit">${M(o.unit)}</span>` : "",
      a = o.min !== void 0 ? o.min : o.allowZero ? 0 : o.int ? 1 : 0,
      i = [
        'type="number"',
        'inputmode="decimal"',
        `step="${(c = o.step) != null ? c : "any"}"`,
        `value="${s != null ? s : ""}"`,
        `data-field="${e}"`,
        o.allowZero ? 'data-allow-zero="1"' : "",
        o.int ? 'data-int="1"' : "",
        o.min !== void 0 ? `data-min="${o.min}"` : "",
        o.max !== void 0 ? `data-max="${o.max}" max="${o.max}"` : "",
        `min="${a}"`,
      ]
        .filter(Boolean)
        .join(" "),
      r = `f-${e.replace(/\./g, "-")}`;
    return `<div class="field">
    <label for="${r}">${M(t)}${n}</label>
    <input id="${r}" ${i} />
    ${o.hint ? `<span class="field-hint">${M(o.hint)}</span>` : ""}
    <span class="field-error" role="alert"></span>
  </div>`;
  }
  function ie(t, e, s, o, n = "number") {
    const a = `f-${e.replace(/\./g, "-")}`;
    return `<div class="field">
    <label for="${a}">${M(t)}</label>
    <select id="${a}" data-field="${e}" data-type="${n}">
      ${o.map(([i, r]) => `<option value="${i}" ${String(i) === String(s) ? "selected" : ""}>${M(r)}</option>`).join("")}
    </select>
  </div>`;
  }
  function is(t) {
    const e = t.value.trim(),
      s = e === "" ? NaN : Number(e);
    let o = "";
    Number.isFinite(s)
      ? t.dataset.min !== void 0 && s < Number(t.dataset.min)
        ? (o = `不可小於 ${t.dataset.min}`)
        : t.dataset.min === void 0 && (t.dataset.allowZero ? s < 0 : s <= 0)
          ? (o = t.dataset.allowZero ? "不可為負值" : "須大於 0")
          : t.dataset.int && !Number.isInteger(s)
            ? (o = "須為整數")
            : t.dataset.max &&
              s > Number(t.dataset.max) &&
              (o = `不可大於 ${t.dataset.max}`)
      : (o = "請輸入數值");
    const n = t.closest(".field");
    (n == null || n.classList.toggle("has-error", !!o),
      t.setAttribute("aria-invalid", o ? "true" : "false"));
    const a = n == null ? void 0 : n.querySelector(".field-error");
    return (a && (a.textContent = o), o ? null : s);
  }
  function Ks(t) {
    const {
      container: e,
      itemSelector: s,
      handleSelector: o,
      keyAttr: n,
      onOrderChange: a,
      onKeyboardMove: i,
    } = t;
    if (!e) return;
    const r = () =>
      [...e.querySelectorAll(s)]
        .map((c) => {
          var d;
          return (d = c.getAttribute(n)) != null ? d : "";
        })
        .filter(Boolean);
    e.querySelectorAll(o).forEach((c) => {
      (c.addEventListener("pointerdown", (d) => {
        if (d.button !== 0 && d.pointerType === "mouse") return;
        (d.preventDefault(), d.stopPropagation());
        const p = c.closest(s);
        if (!p) return;
        const h = r();
        (p.classList.add("dragging"),
          e.classList.add("is-sorting"),
          document.body.classList.add("xp-drag-lock"));
        const g = d.pointerId;
        let b = 0;
        const u = (m) => {
            if (m.pointerId !== g) return;
            m.preventDefault();
            const $ = m.clientY,
              v = [...e.querySelectorAll(`${s}:not(.dragging)`)];
            let y = null;
            for (const k of v) {
              const x = k.getBoundingClientRect();
              if ($ < x.top + x.height / 2) {
                y = k;
                break;
              }
            }
            y !== p.nextElementSibling && e.insertBefore(p, y);
            const w = e.getBoundingClientRect();
            window.clearInterval(b);
            const L = 36;
            $ < w.top + L
              ? (b = window.setInterval(() => (e.scrollTop -= 8), 16))
              : $ > w.bottom - L &&
                (b = window.setInterval(() => (e.scrollTop += 8), 16));
          },
          f = (m) => {
            if (m.pointerId !== g) return;
            (window.clearInterval(b),
              window.removeEventListener("pointermove", u),
              window.removeEventListener("pointerup", f),
              window.removeEventListener("pointercancel", f),
              p.classList.remove("dragging"),
              e.classList.remove("is-sorting"),
              document.body.classList.remove("xp-drag-lock"));
            const $ = r();
            $.join("|") !== h.join("|") && a($);
          };
        (window.addEventListener("pointermove", u, { passive: !1 }),
          window.addEventListener("pointerup", f),
          window.addEventListener("pointercancel", f));
      }),
        i &&
          c.addEventListener("keydown", (d) => {
            var h;
            const p = (h = c.closest(s)) == null ? void 0 : h.getAttribute(n);
            p &&
              (d.key === "ArrowUp"
                ? (d.preventDefault(), i(p, -1))
                : d.key === "ArrowDown" && (d.preventDefault(), i(p, 1)));
          }));
    });
  }
  class tn {
    constructor() {
      _(this, "trail", new Map());
    }
    renderDeltaHtml(e, s) {
      const o = Math.round(s * 1e3) / 10,
        n = this.trail.get(e);
      if (!n) return (this.trail.set(e, { cur: o }), "");
      if ((n.cur !== o && ((n.prev = n.cur), (n.cur = o)), n.prev === void 0))
        return "";
      const a = Math.round((n.cur - n.prev) * 10) / 10;
      if (Math.abs(a) < 0.5) return "";
      const i = a > 0;
      return `<em class="ratio-delta ${i ? "up" : "down"}" title="與上一次調整前比較（${l(n.prev, 1)}% → ${l(n.cur, 1)}%）">${i ? "▲" : "▼"}${l(Math.abs(a), 1)}</em>`;
    }
  }
  function Zs(t) {
    const e = Math.round(t.maxRatio * 100),
      s = t.steps.flatMap((o) => o.checks).filter((o) => !o.ok);
    return `<span class="status-pill ${t.allOk ? (e > 90 ? "status-warn" : "status-ok") : "status-ng"}">${t.allOk ? "ALL OK" : `${s.length} 項 NG`} · 最大 ${e}%</span>
    ${s.length ? `<span class="mini-ng">${M(s[0].label)}${s.length > 1 ? ` 等 ${s.length} 項` : ""}</span>` : ""}
    <button type="button" class="link-btn" data-tab-jump="result">看結果 →</button>`;
  }
  function Us(t, e, s) {
    var r, c;
    const n = e.steps
        .filter((d) => d.diagramKey === "beam-side")
        .flatMap((d) => d.checks),
      a = n.every((d) => d.ok),
      i = n.reduce((d, p) => (p.ratio > d.ratio ? p : d), n[0]);
    return `
    <div class="verdict-banner ${a ? "ok" : "ng"}">
      <div><div class="verdict-title">${a ? "✓ 側模檢核全部合格" : "✕ 側模有檢核項目超限"}</div>
      <div class="verdict-sub">側壓 ${l(Number((r = e.meta.sidePressureKgM2) != null ? r : 0), 0)} kg/m²；緊結器拉力 ${l(Number((c = e.meta.sideTieKg) != null ? c : 0), 1)} kg/支</div></div>
      <div class="verdict-ratio"><strong>${i ? Math.round(i.ratio * 100) : 0}%</strong><span>最大比值</span></div>
    </div>
    <div class="diagram-card">${Ve("beam-side", t, e, s)}</div>
    <div class="side-checks">
      ${n
        .map((d) => {
          const p = Math.round(d.ratio * 100);
          return `<div class="side-check ${d.ok ? "" : "is-ng"}">
            <span>${M(d.label.replace(/\s*\([A-Za-z][^)]*\)/g, ""))}</span>
            <span class="mono">${l(d.value, d.unit === "cm" ? 3 : 2)} / ${M(d.limitLabel)}</span>
            <span class="status-pill ${d.ok ? (p > 90 ? "status-warn" : "status-ok") : "status-ng"}">${d.ok ? "OK" : "NG"} ${p}%</span>
          </div>`;
        })
        .join("")}
    </div>`;
  }
  function qs(t) {
    const {
        c: e,
        res: s,
        settings: o,
        diagramMode: n,
        showFormulas: a,
        showWarnings: i,
        ratioTracker: r,
      } = t,
      c = Math.round(s.maxRatio * 100),
      d = s.maxRatio > 0 ? 1 / s.maxRatio : 99,
      p = n === "2d" ? $o(e, s, o) : "",
      h =
        s.warnings.length > 0
          ? `<details class="warning-box" id="warning-box" ${i ? "open" : ""}>
          <summary><strong>⚠ 施工提醒 ${s.warnings.length} 項</strong><span class="warn-peek">${M(s.warnings[0])}</span></summary>
          <div class="warning-list">${s.warnings.map((u) => `<div>⚠ ${M(u)}</div>`).join("")}</div>
        </details>`
          : "",
      g =
        s.steps.length > 1
          ? `<nav class="step-nav" aria-label="計算步驟快速跳轉">${s.steps
              .map((u, f) => {
                const m =
                    u.title.split(/[：:（(]/)[0].replace(/^設計/, "") ||
                    u.title,
                  $ = m.includes("緊結器")
                    ? "緊結器"
                    : m.includes("排架")
                      ? "排架"
                      : m.slice(0, 6);
                return `<button type="button" class="step-chip ${u.allOk ? "" : "is-ng"}" data-jump-step="${f}" title="${M(u.title)}"><b>${M(u.stepNumber)}</b>${M($)}<i>${u.allOk ? "OK" : "NG"}</i></button>`;
              })
              .join("")}</nav>`
          : "",
      b = s.steps
        .map((u, f) => {
          const m = [...u.properties.slice(0, 4), ...u.loads]
              .map(
                (v) =>
                  `<div class="kv-row"><span>${M(v.label)}</span><strong>${M(v.value)} ${M(v.unit)}</strong></div>`,
              )
              .join(""),
            $ = u.checks
              .map((v) => {
                const y = Math.round(v.ratio * 100),
                  w = Math.min(100, Math.max(2, y)),
                  L = v.ok
                    ? y > 90
                      ? "ratio-high"
                      : y > 70
                        ? "ratio-mid"
                        : "ratio-ok"
                    : "ratio-ng";
                return `
          <div class="check-row ${v.ok ? "" : "is-ng"}">
            <div class="check-top">
              <span class="check-label">${M(v.label)}</span>
              <span class="status-pill ${v.ok ? (y > 90 ? "status-warn" : "status-ok") : "status-ng"}">${v.ok ? "OK" : "NG"} ${y}%</span>
            </div>
            <div class="check-values">${l(v.value, v.unit === "cm" ? 3 : 2)} ${M(v.unit)} ／ 容許 ${M(v.limitLabel)}</div>
            <div class="ratio-bar-track"><div class="ratio-bar-fill ${L}" style="width:${w}%"></div></div>
            <div class="check-formula">${M(v.formula)} → ${M(v.substitution)}</div>
            ${v.suggestion ? `<div class="check-suggest">建議：${M(v.suggestion)}</div>` : ""}
          </div>`;
              })
              .join("");
          return `
      <div class="step-card ${u.allOk ? "" : "is-ng"}" id="step-card-${f}">
        <div class="step-card-head">
          <h3>${M(u.stepNumber)}、${M(u.title)}</h3>
          <div class="head-actions">
            <button type="button" class="link-btn" data-goto-step="${f}" title="捲動到對應的參數區塊">✎ 調整參數</button>
            <span class="status-pill ${u.allOk ? "status-ok" : "status-ng"}">${u.allOk ? "OK" : "NG"}</span>
          </div>
        </div>
        <div class="step-card-body">
          <div class="step-span">${M(u.spanInfo)}</div>
          <div class="kv-grid">${m}</div>
          ${$}
        </div>
      </div>`;
        })
        .join("");
    return `
    <div class="panel-head">
      <h2>即時檢核結果</h2>
      <div class="head-actions">
        <button type="button" class="btn btn-sm" id="btn-toggle-formula" aria-pressed="${a}">${a ? "隱藏計算式" : "顯示計算式"}</button>
      </div>
    </div>
    <div class="result-body">
      <div class="verdict-banner ${s.allOk ? "ok" : "ng"}">
        <div>
          <div class="verdict-title">${s.allOk ? "✓ 所有結構檢核合格" : "✕ 有檢核項目超限 (NG)"}</div>
          <div class="verdict-sub">${s.summaryConfig.map((u) => `<span>${M(u)}</span>`).join("")}</div>
        </div>
        <div class="verdict-ratio">
          <strong>${c}%${r.renderDeltaHtml(e.id, s.maxRatio)}</strong>
          <span>最大應力比<br/>餘裕 ${l(d, 2)}×</span>
        </div>
      </div>
      ${s.allOk ? "" : '<div class="ng-hint">可調整紅色項目的間距或斷面，或按「⚡ 一鍵最佳化間距」自動求解。</div>'}
      ${g}
      ${h}
      <div class="diagram-card">
        <div class="diagram-tabs" role="tablist" aria-label="配置圖檢視">
          <button type="button" role="tab" data-diagram="2d" aria-selected="${n === "2d"}" class="${n === "2d" ? "active" : ""}">2D 配置圖</button>
          <button type="button" role="tab" data-diagram="3d" aria-selected="${n === "3d"}" class="${n === "3d" ? "active" : ""}">🧊 3D 示意圖</button>
        </div>
        ${n === "2d" ? p : '<div class="view3d-host" id="view3d-host"></div>'}
      </div>
      ${b}
    </div>`;
  }
  function Ut(t) {
    return t < 0
      ? ""
      : `<button type="button" class="sec-badge" data-step-badge="${t}" data-jump-step="${t}" aria-live="polite"></button>`;
  }
  function Ee(t, e, s, o, n, a) {
    const i = o || n.has(t),
      r = a
        ? `<div class="mat-save-row"><button type="button" class="link-btn mat-save-btn" data-save-preset="${a}" data-save-path="${M(t)}" title="將目前填寫的材料規格儲存到本機常用選單">★ 存為自訂常用材料…</button></div>`
        : "";
    return `<details class="mat-details" data-mat="${M(t)}" ${i ? "open" : ""}>
    <summary>
      <span class="mat-sum-label">材料與斷面性質</span>
      <span class="mat-sum-vals" data-mat-summary="${M(t)}">${M(e)}</span>
    </summary>
    <div class="form-grid-3">${s}</div>
    ${r}
  </details>`;
  }
  function re(t, e, s, o, n) {
    const a = o.some((c) => c.presetId === s),
      i = (c) =>
        `<option value="${M(c.presetId)}" ${c.presetId === s ? "selected" : ""}>${M(c.name)}</option>`;
    let r;
    if (t === "member") {
      const c = new Map();
      for (const d of o) {
        const p = hs(d.presetId);
        (c.has(p) || c.set(p, []), c.get(p).push(d));
      }
      r = [...c]
        .map(
          ([d, p]) =>
            `<optgroup label="${M(d)}">${p.map(i).join("")}</optgroup>`,
        )
        .join("");
    } else r = o.map(i).join("");
    return `<select class="preset-select" data-preset-kind="${M(t)}" data-preset-target="${M(e)}" aria-label="${M(n)}材料預設">
    ${a ? "" : '<option value="" selected>自訂</option>'}
    ${r}
  </select>`;
  }
  function srcHint(t, e) {
    return `<div class="field full mat-source"><span class="field-hint">資料來源：${M(materialSource(t, e))}</span></div>`;
  }
  function je(t, e, s, o = "", n = 0, a = "一、模板（襯板）") {
    const i = He(),
      r = i.some((c) => c.presetId === t.presetId);
    return `
    <div class="form-section" data-step-section="${n}">
      <div class="form-section-title">
        <span class="sec-title">${a}${Ut(n)}</span>
        ${re("plywood", e, t.presetId, i, "模板")}
      </div>
      <div class="form-grid-3">
        ${A("板厚 h", `${e}.thickness`, t.thickness, { unit: "cm", step: 0.1 })}
        ${o}
      </div>
      ${Ee(
        e,
        `E ${t.E} · Fb ${t.Fb} · Fv ${t.Fv}`,
        `${A("彈性係數 E", `${e}.E`, t.E, { unit: Lt, step: 1e3 })}
        ${A("容許彎應力 Fb", `${e}.Fb`, t.Fb, { unit: Lt, step: 5 })}
        ${A("容許剪應力 Fv", `${e}.Fv`, t.Fv, { unit: Lt, step: 1 })}
        ${srcHint(t, "plywood")}`,
        !r,
        s,
        "plywood",
      )}
    </div>`;
  }
  function Tt(t, e, s, o, n, a) {
    var p, h, g, b, u, f;
    const i = ze(),
      r = e.kind === "steel",
      c = i.some((m) => m.presetId === e.presetId),
      d = r
        ? `A ${(p = e.A) != null ? p : 2.55} · I ${(h = e.I) != null ? h : 25.3} · Z ${(g = e.Z) != null ? g : 6.17}${e.Aw !== void 0 ? ` · Aw ${e.Aw}` : ""} · Fb ${e.Fb}`
        : `${e.b}×${e.h} cm · E ${e.E} · Fb ${e.Fb} · Fv ${e.Fv}`;
    return `
    <div class="form-section" data-step-section="${n}">
      <div class="form-section-title">
        <span class="sec-title">${t}${Ut(n)}</span>
        ${re("member", s, e.presetId, i, t)}
      </div>
      <div class="form-grid-3">
        ${o}
        ${A("並排支數", `${s}.count`, e.count, { unit: "支", step: 1, int: !0, max: 4 })}
      </div>
      ${Ee(
        s,
        d,
        `${
          r
            ? `${A("寬度 b", `${s}.b`, e.b, { unit: "cm", step: 0.1 })}
               ${A("高度 h（受力向）", `${s}.h`, e.h, { unit: "cm", step: 0.1 })}
               ${A("單支斷面積 A", `${s}.A`, (b = e.A) != null ? b : 2.55, { unit: "cm²", step: 0.01 })}
               ${A("單支慣性矩 I", `${s}.I`, (u = e.I) != null ? u : 25.3, { unit: "cm⁴", step: 0.01 })}
               ${A("單支斷面模數 Z", `${s}.Z`, (f = e.Z) != null ? f : 6.17, { unit: "cm³", step: 0.01 })}
               ${e.Aw !== void 0 ? A("腹板剪力面積 Aw", `${s}.Aw`, e.Aw, { unit: "cm²", step: 0.01, hint: "剪應力以 V/Aw 檢核" }) : ""}`
            : `${A("寬度 b", `${s}.b`, e.b, { unit: "cm", step: 0.5 })}
               ${A("高度 h（受力方向）", `${s}.h`, e.h, { unit: "cm", step: 0.5 })}`
        }
        ${A("彈性係數 E", `${s}.E`, e.E, { unit: Lt, step: 1e3 })}
        ${A("容許彎應力 Fb", `${s}.Fb`, e.Fb, { unit: Lt, step: 10 })}
        ${A("容許剪應力 Fv", `${s}.Fv`, e.Fv, { unit: Lt, step: 1 })}
        ${srcHint(e, "member")}`,
        !c,
        a,
        "member",
      )}
      <div class="geo-readout" data-geo="${M(s)}"></div>
    </div>`;
  }
  function _s(t, e, s, o = 3, n = "四") {
    const a = Oe(),
      i = a.some((r) => r.presetId === t.presetId);
    return `
    <div class="form-section" data-step-section="${o}">
      <div class="form-section-title">
        <span class="sec-title">${n}、鋼管支撐（可調支柱）${Ut(o)}</span>
        ${re("prop", "prop", t.presetId, a, "鋼管支撐")}
      </div>
      <div class="form-grid-3">
        ${e}
      </div>
      ${Ee(
        "prop",
        `A ${t.A} cm² · r ${t.r} cm · Fy ${t.Fy} · 試驗 ${t.testLoadKg} kg`,
        `${A("斷面積 A", "prop.A", t.A, { unit: "cm²", step: 0.01 })}
        ${A("迴轉半徑 r", "prop.r", t.r, { unit: "cm", step: 0.001 })}
        ${A("有效長度係數 K", "prop.K", t.K, { step: 0.1 })}
        ${A("彈性係數 E", "prop.E", t.E, { unit: Lt, step: 1e4 })}
        ${A("降伏應力 Fy", "prop.Fy", t.Fy, { unit: Lt, step: 50 })}
        ${A("試驗荷重", "prop.testLoadKg", t.testLoadKg, { unit: "kg", step: 10 })}
        ${A("試驗安全係數", "prop.testSafetyFactor", t.testSafetyFactor, { step: 0.1 })}
        ${srcHint(t, "prop")}`,
        !i,
        s,
        "prop",
      )}
    </div>`;
  }
  function Js(t, e, s, o = "tie", n = 3, a = "四、緊結器（拉桿／螺栓）") {
    const i = De(),
      r = i.map((d) => ({
        presetId: d.presetId,
        name: `${d.name} (${d.allowableTensionKg}kg)`,
      })),
      c = i.some((d) => d.presetId === t.presetId);
    return `
    <div class="form-section" data-step-section="${n}">
      <div class="form-section-title">
        <span class="sec-title">${a}${Ut(n)}</span>
        ${re("tie", o, t.presetId, r, "緊結器")}
      </div>
      <div class="form-grid-3">
        ${e}
      </div>
      ${Ee(
        o,
        `容許拉力 ${t.allowableTensionKg} kg · ${t.effectiveAreaMm2} mm²`,
        `${A("容許拉力", `${o}.allowableTensionKg`, t.allowableTensionKg, { unit: "kg/支", step: 50 })}
        ${A("有效斷面積", `${o}.effectiveAreaMm2`, t.effectiveAreaMm2, { unit: "mm²", step: 0.1 })}
        ${srcHint(t, "tie")}`,
        !c,
        s,
        "tie",
      )}
    </div>`;
  }
  function Vs(t) {
    return A("水平繫條分段 L", "bracedLengthOverride", t, {
      unit: "cm",
      step: 10,
      allowZero: !0,
      hint: "0 = 自動：淨高 ≤ 350 cm 以全淨高；> 350 cm 依規定每 2 m 設繫條，以 200 cm 計算",
    });
  }
  function en(t, e) {
    const s = t.secondary;
    return !!!(s != null && s.enabled) || !s
      ? `
    <div class="form-section side-toggle">
      <div class="form-section-title">
        <label class="switch-row">
          <input type="checkbox" id="secondary-toggle" />
          <span class="sec-title">增設次梁墊木（角材與貫材之間）</span>
        </label>
      </div>
      <p class="side-hint">勾選後於角材下方增加一層次梁墊木：角材改支承於次梁，次梁再支承於貫材，並自動加入計算書。</p>
    </div>`
      : Tt(
          "三、次梁墊木",
          s.member,
          "secondary.member",
          A("次梁間距", "secondary.spacing", s.spacing, {
            unit: "cm",
            step: 5,
            hint: "= 角材支距",
          }) +
            A("計算支距加值", "secondary.spanAdd", s.spanAdd, {
              unit: "cm",
              step: 0.5,
              allowZero: !0,
            }),
          2,
          e,
        ).replace(
          '<div class="form-section" data-step-section="2">',
          `<div class="form-section side-toggle is-on" data-step-section="2">
      <label class="switch-row secondary-switch"><input type="checkbox" id="secondary-toggle" checked /> <span>增設次梁墊木（取消勾選即移除此層）</span></label>`,
        );
  }
  function sn(t, e) {
    var o;
    const s = !!((o = t.secondary) != null && o.enabled);
    return `
    <div class="form-section">
      <div class="form-section-title">樓版幾何與樓層高度</div>
      <div class="form-grid-3">
        ${A("樓版厚度", "slabThickness", t.slabThickness, { unit: "cm", step: 1 })}
        ${A("樓層高度 H", "floorHeight", t.floorHeight, { unit: "cm", step: 10 })}
        ${Vs(t.bracedLengthOverride)}
      </div>
    </div>
    ${je(t.plywood, "plywood", e, A("計算支距加值", "plywoodSpanAdd", t.plywoodSpanAdd, { unit: "cm", step: 0.5, allowZero: !0 }))}
    ${Tt("二、模板墊角材", t.joist, "joist", A("角材間距", "joistSpacing", t.joistSpacing, { unit: "cm", step: 5 }), 1, e)}
    ${en(t, e)}
    ${Tt(`${s ? "四" : "三"}、貫材（主梁墊木）`, t.stringer, "stringer", A("貫材間距", "stringerSpacing", t.stringerSpacing, { unit: "cm", step: 5 }), s ? 3 : 2, e)}
    ${_s(t.prop, A("支撐間距", "propSpacing", t.propSpacing, { unit: "cm", step: 5 }), e, s ? 4 : 3, s ? "五" : "四")}`;
  }
  function on(t) {
    var o;
    const e = t.sideForm,
      s = !!(e != null && e.enabled);
    return `
    <div class="form-section side-toggle ${s ? "is-on" : ""}" data-step-section="4">
      <div class="form-section-title">
        <label class="switch-row">
          <input type="checkbox" id="side-toggle" ${s ? "checked" : ""}/>
          <span class="sec-title">五、計算樑側模（寶清段格式）${s ? Ut(4) + Ut(5) : ""}</span>
        </label>
        ${s ? '<button type="button" class="btn btn-sm btn-primary" id="btn-side-edit">✎ 側模設計</button>' : ""}
      </div>
      ${
        s && e
          ? `<div class="side-summary">
              <div><span>側壓高度</span><strong>${e.pressureHeight === "panel" ? `扣除版厚 ${t.beamDepth - t.slabThickness} cm` : `樑全深 ${t.beamDepth} cm`}</strong></div>
              <div><span>襯板</span><strong>${M(e.plywood.name)}</strong></div>
              <div><span>側模角材</span><strong>${M(e.joist.name)} @${e.joistSpacing} cm</strong></div>
              <div><span>緊結器</span><strong>${M(e.tie.name)} @${e.tieSpacing} cm</strong></div>
              <div><span>直向貫材</span><strong>${e.useWaler === !1 ? "不使用" : `${M(e.waler.name)} ×${Math.max(1, e.waler.count)} 支${e.checkWaler ? `（檢核垂直 @${(o = e.walerTieSpacing) != null ? o : 50}cm）` : ""}`}</strong></div>
            </div>`
          : '<p class="side-hint">勾選後開啟側模設計頁面，檢核側模襯板、角材、直向貫材與緊結器，並加入計算書（每項樑 +2 頁）。</p>'
      }
    </div>`;
  }
  function nn(t, e) {
    return `
    <div class="form-section">
      <div class="form-section-title">樑斷面與樓層高度</div>
      <div class="form-grid-3">
        ${A("樑寬 B", "beamWidth", t.beamWidth, { unit: "cm", step: 5 })}
        ${A("樑深 D", "beamDepth", t.beamDepth, { unit: "cm", step: 5 })}
        ${A("連接版厚", "slabThickness", t.slabThickness, { unit: "cm", step: 1, hint: "用於配置圖與側模淨深" })}
        ${A("樓層高度 H", "floorHeight", t.floorHeight, { unit: "cm", step: 10 })}
        ${Vs(t.bracedLengthOverride)}
      </div>
    </div>
    ${je(t.plywood, "plywood", e, A("計算支距加值", "plywoodSpanAdd", t.plywoodSpanAdd, { unit: "cm", step: 0.5, allowZero: !0 }))}
    ${Tt(
      "二、樑底縱向角材",
      t.joist,
      "joist",
      ie("樑底角材支數", "joistCount", t.joistCount, [
        [2, "2 支"],
        [3, "3 支"],
        [4, "4 支"],
      ]),
      1,
      e,
    )}
    ${Tt("三、樑底橫向貫材", t.stringer, "stringer", A("貫材縱向間距", "stringerSpacing", t.stringerSpacing, { unit: "cm", step: 5 }) + A("貫材跨距扣除量", "stringerSpanDeduct", t.stringerSpanDeduct, { unit: "cm", step: 0.5, allowZero: !0, hint: "自動跨距 = (樑寬 − 扣除量) ÷ 跨數；0 = 不扣除，原預設 5" }) + A("貫材跨距覆寫", "stringerSpanOverride", t.stringerSpanOverride, { unit: "cm", step: 1, allowZero: !0, hint: "0 = 依樑寬與支數自動" }), 2, e)}
    ${_s(
      t.prop,
      ie("一排支撐支數", "propRows", t.propRows, [
        [1, "一排 1 支（貫材懸臂）"],
        [2, "一排 2 支（貫材簡支）"],
        [3, "一排 3 支（貫材二跨連續）"],
        [4, "一排 4 支（貫材三跨連續）"],
      ]) +
        A("支撐縱向間距", "propSpacing", t.propSpacing, {
          unit: "cm",
          step: 5,
        }),
      e,
    )}
    ${on(t)}`;
  }
  function an(t) {
    var s;
    const e = le();
    return `
    <div class="form-section">
      <div class="form-section-title"><span class="sec-title">支撐排架載重與層數</span></div>
      <div class="form-grid-3">
        ${ie(
          "支撐對象",
          "targetType",
          t.targetType,
          [
            ["slab", "樓版排架"],
            ["beam", "樑下排架"],
          ],
          "text",
        )}
        ${A("版厚 / 樑深", "concreteDepth", t.concreteDepth, { unit: "cm", step: 5 })}
        ${A("排架層數", "layers", t.layers, { unit: "層", step: 1, int: !0, max: 20 })}
        ${A("每層排架自重", "layerSelfWeight", t.layerSelfWeight, { unit: "kg/m²", step: 5, allowZero: !0 })}
        ${A("單支載重分攤係數", "loadDivisor", t.loadDivisor, { step: 1, int: !0, max: 4, hint: "樓版 = 1；雙排樑 = 2" })}
      </div>
    </div>
    <div class="form-section" data-step-section="0">
      <div class="form-section-title">
        <span class="sec-title">門型／系統排架尺寸與支柱斷面${Ut(0)}</span>
        ${re("frame", "frame", (s = t.presetId) != null ? s : "", e, "支撐排架")}
      </div>
      <div class="form-grid-3">
        ${A("縱向間距 L1", "frameL1", t.frameL1, { unit: "cm", step: 5 })}
        ${A("橫向寬度 L2", "frameL2", t.frameL2, { unit: "cm", step: 0.2 })}
        ${A("單層無側撐長 L", "unbracedLength", t.unbracedLength, { unit: "cm", step: 0.5 })}
        ${A("支柱外徑 D", "pipeOuterDia", t.pipeOuterDia, { unit: "cm", step: 0.01 })}
        ${A("支柱管厚 t", "pipeThickness", t.pipeThickness, { unit: "cm", step: 0.01 })}
        ${A("彈性係數 E", "E", t.E, { unit: Lt, step: 1e4 })}
        ${A("降伏應力 Fy", "Fy", t.Fy, { unit: Lt, step: 50 })}
        ${A("有效長度係數 K", "K", t.K, { step: 0.1 })}
      </div>
      <div class="mat-save-row"><button type="button" class="link-btn mat-save-btn" data-save-preset="frame" data-save-path="frame">★ 將此排架規格存為自訂常用材料…</button></div>
    </div>`;
  }
  function Gs(t, e, s) {
    const o = e ? "柱" : "牆";
    return `
    ${je(t.plywood, "plywood", s)}
    <div class="form-section">
      <div class="form-section-title">襯板撓度檢核項目</div>
      <div class="form-grid-3">
        ${ie(
          "δ ≤ 0.3 cm",
          "plyCheckAbs",
          t.plyCheckAbs === !1 ? "false" : "true",
          [
            ["true", "檢核"],
            ["false", "不檢核"],
          ],
          "text",
        )}
        ${ie(
          "δ ≤ L/240",
          "plyCheckL240",
          t.plyCheckL240 === !0 ? "true" : "false",
          [
            ["true", "檢核"],
            ["false", "不檢核"],
          ],
          "text",
        )}
      </div>
    </div>
    ${Tt(e ? "二、直向角材" : "二、立向角材", t.joist, "joist", A("角材間距", "joistSpacing", t.joistSpacing, { unit: "cm", step: 5 }), 1, s)}
    ${Tt(e ? "三、橫向貫材（柱箍）" : "三、橫向貫材", t.waler, "waler", A("下部貫材間距", "walerSpacing", t.walerSpacing, { unit: "cm", step: 5 }) + A("上部貫材間距", "walerUpperSpacing", t.walerUpperSpacing, { unit: "cm", step: 5, hint: `用於${o}頂上部範圍` }), 2, s)}
    ${Js(t.tie, A("緊結器水平間距", "tieSpacing", t.tieSpacing, { unit: "cm", step: 5 }) + A("底部首道距離", "bottomOffset", t.bottomOffset, { unit: "cm", step: 2.5, allowZero: !0 }), s)}`;
  }
  function rn(t, e) {
    return `
    <div class="form-section">
      <div class="form-section-title">柱幾何與澆置條件（JASS 5）</div>
      <div class="form-grid-3">
        ${A("柱高 H", "height", t.height, { unit: "m", step: 0.1 })}
        ${A("澆置速度 R", "pouringRate", t.pouringRate, { unit: "m/hr", step: 1 })}
        ${A("上部範圍高度", "upperZoneHeight", t.upperZoneHeight, { unit: "m", step: 0.1, allowZero: !0, hint: "自柱頂向下量測；0 = 全高統一間距" })}
        ${ie(
          "緊結器配置",
          "throughTie",
          t.throughTie === !1 ? "false" : "true",
          [
            ["true", "有穿柱拉桿（貫材連續，跨距 = 緊結器間距）"],
            ["false", "無穿柱拉桿（貫材簡支跨越柱寬）"],
          ],
          "text",
        )}
        ${A("柱斷面最大邊長 B", "columnWidth", t.columnWidth, { unit: "cm", step: 5, hint: "無穿柱拉桿時用於貫材跨距與緊結器拉力" })}
      </div>
    </div>
    ${Gs(t, !0, e)}`;
  }
  function ln(t, e) {
    return `
    <div class="form-section">
      <div class="form-section-title">牆幾何與澆置條件（JASS 5）</div>
      <div class="form-grid-3">
        ${A("牆高 H", "height", t.height, { unit: "m", step: 0.1 })}
        ${A("澆置速度 R", "pouringRate", t.pouringRate, { unit: "m/hr", step: 1 })}
        ${A("上部範圍高度", "upperZoneHeight", t.upperZoneHeight, { unit: "m", step: 0.1, allowZero: !0, hint: "自牆頂向下量測；0 = 全高統一間距" })}
        ${ie(
          "牆長度（JASS 5 分類）",
          "wallLengthOver3m",
          t.wallLengthOver3m === !1 ? "false" : "true",
          [
            ["true", "長度 > 3 m"],
            ["false", "長度 ≤ 3 m"],
          ],
          "text",
        )}
      </div>
    </div>
    ${Gs(t, !1, e)}`;
  }
  function cn(t) {
    const {
      c: e,
      res: s,
      caseIdx: o,
      totalCases: n,
      targetRatioPct: a,
      openMat: i,
    } = t;
    let r = "";
    return (
      e.type === "slab"
        ? (r = sn(e, i))
        : e.type === "beam"
          ? (r = nn(e, i))
          : e.type === "frame"
            ? (r = an(e))
            : e.type === "column"
              ? (r = rn(e, i))
              : (r = ln(e, i)),
      `
    <div class="panel-head">
      <div class="head-title">
        <button type="button" class="btn btn-sm drawer-btn" id="btn-list-drawer" title="開啟計算項目清單" aria-label="開啟計算項目清單">☰</button>
        <h2>參數設定</h2>
        <span class="type-tag type-${e.type}">${Ot[e.type]}</span>
        <span class="head-pager">
          <button type="button" class="icon-btn" data-step-case="-1" title="上一項 (Alt+↑)" aria-label="上一項" ${o <= 0 ? "disabled" : ""}>‹</button>
          <span>${o + 1} / ${n}</span>
          <button type="button" class="icon-btn" data-step-case="1" title="下一項 (Alt+↓)" aria-label="下一項" ${o >= n - 1 ? "disabled" : ""}>›</button>
        </span>
      </div>
      <div class="opt-btn-group">
        <button type="button" class="btn btn-accent btn-sm" id="btn-auto-optimize" title="在 5cm 實務模數內，反推全部檢核 OK 且最大應力比 ≤ ${a}% 之經濟間距（可復原）">
          ⚡ 最佳化間距 <span class="opt-pct">≤${a}%</span>
        </button>
        <button type="button" class="btn btn-sm" id="btn-batch-optimize-open" title="全專案批次最佳化／調整目標上限">全案 ▾</button>
      </div>
    </div>
    <div class="mobile-verdict" id="mobile-verdict">${Zs(s)}</div>
    <div class="editor-body">
      <div class="form-section form-section-plain">
        <div class="field">
          <label for="case-title">項目名稱（顯示於目錄與每頁頁首）</label>
          <input id="case-title" type="text" value="${M(e.title)}" data-field="title" data-type="text" />
        </div>
      </div>
      ${r}
      <p class="editor-foot-hint">提示：各區塊「材料與斷面性質」展開後可微調並「★ 存為自訂常用材料」；點擊標題旁 OK/NG 標籤可直接跳至右側對應檢核明細。</p>
    </div>`
    );
  }
  function Xs(t, e, s, o) {
    var c;
    const n = t.sideForm,
      a = n.useWaler !== !1,
      i = a && n.checkWaler === !0,
      r = i
        ? A(
            "緊結器垂直間距",
            "sideForm.walerTieSpacing",
            (c = n.walerTieSpacing) != null ? c : 50,
            { unit: "cm", step: 5, hint: "= 直向貫材支距" },
          )
        : "";
    return `
    <div class="side-dlg-grid">
      <div class="side-dlg-form" data-side-scope>
        <div class="form-section">
          <div class="form-section-title"><span class="sec-title">設計條件</span></div>
          <div class="form-grid-3">
            ${ie(
              "側壓計算高度 H",
              "sideForm.pressureHeight",
              n.pressureHeight,
              [
                ["full", `樑全深 ${t.beamDepth} cm（寶清段）`],
                ["panel", `扣除版厚 ${t.beamDepth - t.slabThickness} cm`],
              ],
              "text",
            )}
            <div class="field"><label>混凝土單位重 γ</label><input type="text" disabled value="${s.concreteUnitWeight} t/m³（設計參數）"/></div>
            <div class="field"><label>側模露出高度</label><input type="text" disabled value="${t.beamDepth - t.slabThickness} cm（樑深 − 版厚）"/></div>
          </div>
        </div>
        ${je(n.plywood, "sideForm.plywood", o, "", 4, "一、側模襯板")}
        ${Tt("二、側模角材（橫向）", n.joist, "sideForm.joist", A("角材間距", "sideForm.joistSpacing", n.joistSpacing, { unit: "cm", step: 5, hint: "= 襯板支距" }), 5, o)}
        ${Js(n.tie, A("緊結器水平間距", "sideForm.tieSpacing", n.tieSpacing, { unit: "cm", step: 5, hint: a ? "= 角材支距 = 直向貫材水平間距" : "= 角材支距" }), o, "sideForm.tie", 5, "三、緊結器")}
        ${
          a
            ? Tt(
                i ? "四、直向貫材（結構檢核）" : "直向貫材（僅列入配置）",
                n.waler,
                "sideForm.waler",
                r,
                i ? 5 : -1,
                o,
              ).replace(
                `<div class="form-section" data-step-section="${i ? 5 : -1}">`,
                `<div class="form-section side-toggle is-on" data-step-section="${i ? 5 : -1}">
                  <div class="waler-mode-switches">
                    <label class="switch-row secondary-switch"><input type="checkbox" id="side-waler-toggle" checked /> <span>使用直向貫材</span></label>
                    <label class="switch-row secondary-switch"><input type="checkbox" id="side-check-waler-toggle" ${i ? "checked" : ""} /> <span>檢核直向貫材應力與垂直緊結器間距</span></label>
                  </div>`,
              )
            : `<div class="form-section side-toggle">
                <div class="form-section-title">
                  <label class="switch-row"><input type="checkbox" id="side-waler-toggle" /> <span class="sec-title">使用直向貫材</span></label>
                </div>
                <p class="side-hint">目前不使用直向貫材：側模僅由橫向角材與緊結器構成（每道角材設緊結器）。</p>
              </div>`
        }
      </div>
      <div class="side-dlg-live" id="side-live">${Us(t, e, s)}</div>
    </div>`;
  }
  function Ie(t, e, s) {
    const o = s != null ? s : document.getElementById("editor-pane");
    o &&
      (o.querySelectorAll("[data-step-badge]").forEach((n) => {
        const a = e.steps[Number(n.dataset.stepBadge)];
        if (!a || !a.checks.length) {
          n.textContent = "";
          return;
        }
        const i = a.checks.reduce((c, d) => (d.ratio > c.ratio ? d : c)),
          r = Math.round(i.ratio * 100);
        ((n.className = `sec-badge status-pill ${a.allOk ? (r > 90 ? "status-warn" : "status-ok") : "status-ng"}`),
          (n.textContent = `${a.allOk ? "OK" : "NG"} ${r}%`),
          (n.title = `控制項目：${i.label}`));
      }),
      o.querySelectorAll("[data-geo]").forEach((n) => {
        const a = Mt(t, n.dataset.geo);
        if (!a) return;
        const i = St(a);
        n.textContent = `合計斷面性質（${i.count} 支）：A = ${l(i.A, 2)} cm²　I = ${l(i.I, 2)} cm⁴　Z = ${l(i.Z, 2)} cm³`;
      }));
  }
  function dn(t, e) {
    const s = t.filter((i) => i.included),
      o = s.reduce((i, r) => i + r.pages, 0),
      n = s.length ? s[s.length - 1].endPage : e.startPage - 1,
      a = t
        .map(
          (i, r) => `
      <li class="xp-item ${i.included ? "" : "is-off"} ${i.isSide ? "is-side" : ""}" data-key="${M(i.key)}">
        <button type="button" class="xp-handle" aria-label="拖曳調整順序" title="按住拖曳調整順序">⋮⋮</button>
        <input type="checkbox" class="xp-check" data-key="${M(i.key)}" ${i.included ? "checked" : ""} aria-label="匯出 ${M(i.title)}" />
        <div class="xp-body">
          <div class="xp-top">
            <span class="type-tag ${i.isSide ? "type-side" : `type-${i.type}`}">${M(i.typeLabel)}</span>
            <span class="status-pill ${i.allOk ? "status-ok" : "status-ng"}">${i.allOk ? "OK" : "NG"}</span>
            <span class="xp-pages">${i.included ? `第 ${i.startPage === i.endPage ? i.startPage : `${i.startPage}～${i.endPage}`} 頁` : `不匯出（${i.pages} 頁）`}</span>
          </div>
          <div class="xp-title">${M(i.title)}</div>
        </div>
        <div class="xp-move">
          <button type="button" class="icon-btn" data-xp-up="${M(i.key)}" aria-label="上移" ${r === 0 ? "disabled" : ""}>↑</button>
          <button type="button" class="icon-btn" data-xp-down="${M(i.key)}" aria-label="下移" ${r === t.length - 1 ? "disabled" : ""}>↓</button>
        </div>
      </li>`,
        )
        .join("");
    return `
    <aside class="export-panel" aria-label="匯出設定">
      <div class="xp-head">
        <h2>匯出設定</h2>
        <span class="xp-sum">${s.length}/${t.length} 項 · 計算頁 ${o} 頁${s.length ? `（第 ${e.startPage}～${n} 頁）` : ""}</span>
      </div>
      <div class="xp-section">
        <div class="xp-label">輸出章節</div>
        <label class="xp-opt"><input type="checkbox" data-xp-sec="cover" ${e.cover ? "checked" : ""}/> 封面</label>
        <label class="xp-opt"><input type="checkbox" data-xp-sec="basis" ${e.basis ? "checked" : ""}/> 設計依據與使用材料說明</label>
        <label class="xp-opt"><input type="checkbox" data-xp-sec="toc" ${e.toc ? "checked" : ""}/> 目錄與彙整表</label>
        <label class="xp-opt xp-start">計算頁起始頁碼 <input type="number" min="1" step="1" id="xp-start" value="${e.startPage}" inputmode="numeric"/></label>
      </div>
      <div class="xp-section xp-tools">
        <div class="xp-label">計算項目（拖曳 ⋮⋮ 或按 ↑↓ 調整順序，目錄頁碼自動重排）</div>
        <div class="xp-btns">
          <button type="button" class="btn btn-sm" data-xp-act="all">全選</button>
          <button type="button" class="btn btn-sm" data-xp-act="none">全不選</button>
          <button type="button" class="btn btn-sm" data-xp-act="ng">只選 NG</button>
          <button type="button" class="btn btn-sm" data-xp-act="sides-first" title="將所有樑側模集中排在樑模板之前（寶清段目錄順序）">側模集中</button>
          <button type="button" class="btn btn-sm" data-xp-act="reset" title="恢復與計算項目清單相同之順序並全選">恢復預設</button>
        </div>
      </div>
      <ol class="xp-list" id="xp-list">${a || '<li class="xp-empty">尚無計算項目</li>'}</ol>
    </aside>`;
  }
  function pn(t, e, s) {
    const o = xe(t, e, s),
      n = se(t, e, s),
      a =
        n.results.length || s.cover || s.basis
          ? Ms(n.project, n.results, {
              cover: s.cover,
              basis: s.basis,
              toc: s.toc,
              startPage: s.startPage,
            })
          : '<div class="empty-state"><h3>沒有勾選任何匯出內容</h3><p>請於左側勾選要匯出的章節或計算項目。</p></div>',
      i = n.results.filter((r) => !r.allOk).length;
    return `
    <div class="report-view-shell">
      <div class="report-action-bar">
        <div>
          <strong>正式計算書預覽 (A4)</strong> — 匯出 ${n.results.length ? o.filter((r) => r.included).length : 0} 項，${n.results.reduce((r, c) => r + c.steps.length, 0)} 頁詳細計算
          ${i ? `<span class="status-pill status-ng" style="margin-left:6px;">${i} 項 NG，送審前請先修正</span>` : ""}
        </div>
        <div class="report-actions">
          <button type="button" class="btn btn-primary" id="btn-print-pdf">🖨 列印 / 另存 PDF</button>
          <button type="button" class="btn btn-word" id="btn-download-docx">📝 匯出 Word (.docx)</button>
          <button type="button" class="btn btn-accent" id="btn-download-html">⬇ 獨立 HTML</button>
          <button type="button" class="btn" id="btn-report-csv">⬇ CSV 彙整表</button>
        </div>
      </div>
      <div class="export-layout">
        ${dn(o, s)}
        <div class="export-preview">
          <p class="print-tip">列印提示：紙張 A4、邊界「無」、勾選「背景圖形」、取消「頁首與頁尾」。所有匯出（PDF／Word／HTML／CSV）皆依左側設定之項目與順序。</p>
          <div class="report-preview-pages" id="report-pages">${a}</div>
        </div>
      </div>
    </div>`;
  }
  function Me(t) {
    const e = [],
      s = new Set();
    for (const o of t.split(/[,，、;\s\r\n]+/)) {
      if (!o) continue;
      const n = Number(o);
      Number.isFinite(n) && n > 0 && !s.has(n) && (s.add(n), e.push(n));
    }
    return e;
  }
  function Ys(t) {
    const e = [],
      s = new Set();
    for (const o of t.split(/[,，、;\r\n]+/)) {
      const n = o.trim().match(/^(\d+(?:\.\d+)?)\s*[xX×*]\s*(\d+(?:\.\d+)?)$/);
      if (!n) continue;
      const a = Number(n[1]),
        i = Number(n[2]),
        r = `${a}x${i}`;
      a > 0 && i > 0 && !s.has(r) && (s.add(r), e.push({ width: a, depth: i }));
    }
    return e;
  }
  function Te(t, e) {
    const s = t.prefix.trim() ? `${t.prefix.trim()} ` : "",
      o = [];
    if (t.type === "slab")
      for (const n of t.thicknesses)
        o.push(
          pe({
            title: `${s}${l(n, 1)}cm 樓版模板檢核`,
            slabThickness: n,
            floorHeight: t.floorHeight,
            bracedLengthOverride: t.bracedLengthOverride,
          }),
        );
    else if (t.type === "beam")
      for (const { width: n, depth: a } of t.sizes)
        o.push(
          ue({
            title: `${s}樑寬 ${l(n, 0)}cm × 樑深 ${l(a, 0)}cm 模板檢核`,
            beamWidth: n,
            beamDepth: a,
            slabThickness: t.slabThickness,
            floorHeight: t.floorHeight,
            bracedLengthOverride: t.bracedLengthOverride,
            sideForm: Re({ enabled: t.enableSideForm }),
          }),
        );
    else if (t.type === "column" || t.type === "wall")
      for (const n of t.heights) {
        const a =
          t.upperZoneRatio > 0
            ? Math.round(n * t.upperZoneRatio * 100) / 100
            : 0;
        o.push(
          t.type === "column"
            ? he({
                title: `${s}柱高 ${l(n, 2)}m 模板承載分析及配置`,
                height: n,
                pouringRate: t.pouringRate,
                upperZoneHeight: a,
              })
            : We({
                title: `${s}牆高 ${l(n, 2)}m 模板承載分析及配置`,
                height: n,
                pouringRate: t.pouringRate,
                upperZoneHeight: a,
              }),
        );
      }
    else if (t.type === "frame") {
      const n = Be(t.presetId);
      for (const a of t.depths)
        o.push(
          me({
            title: `${s}${l(a, 0)}cm ${t.targetType === "slab" ? "樓版" : "樑"}下層支撐排架分析 (${t.layers}層)`,
            presetId: n.presetId,
            targetType: t.targetType,
            concreteDepth: a,
            layers: t.layers,
            loadDivisor: t.targetType === "beam" ? 2 : 1,
            frameL2: n.frameL2,
            unbracedLength: n.unbracedLength,
            pipeOuterDia: n.pipeOuterDia,
            pipeThickness: n.pipeThickness,
            E: n.E,
            Fy: n.Fy,
            K: n.K,
            layerSelfWeight: n.layerSelfWeight,
          }),
        );
    }
    return t.autoOptimize
      ? o.map((n) => {
          const a = ss(n, e);
          return a.success ? a.optimizedCase : n;
        })
      : o;
  }
  function un(t, e, s) {
    let o = 0;
    return {
      cases: t.map((a) => {
        var c, d;
        if (!e.has(a.id)) return a;
        const i = JSON.parse(JSON.stringify(a));
        let r = !1;
        if (
          ((i.type === "slab" || i.type === "beam") &&
            s.floorHeight !== void 0 &&
            s.floorHeight > 0 &&
            i.floorHeight !== s.floorHeight &&
            ((i.floorHeight = s.floorHeight), (r = !0)),
          (i.type === "slab" || i.type === "beam") &&
            s.bracedLengthOverride !== void 0 &&
            s.bracedLengthOverride >= 0 &&
            i.bracedLengthOverride !== s.bracedLengthOverride &&
            ((i.bracedLengthOverride = s.bracedLengthOverride), (r = !0)),
          (i.type === "column" || i.type === "wall") &&
            s.pouringRate !== void 0 &&
            s.pouringRate > 0 &&
            i.pouringRate !== s.pouringRate &&
            ((i.pouringRate = s.pouringRate), (r = !0)),
          s.plywoodPresetId &&
            i.type !== "frame" &&
            ((i.plywood = Pt(s.plywoodPresetId)),
            i.type === "beam" &&
              (c = i.sideForm) != null &&
              c.enabled &&
              (i.sideForm.plywood = Pt(s.plywoodPresetId)),
            (r = !0)),
          s.joistPresetId && i.type !== "frame")
        ) {
          const p = at(s.joistPresetId);
          ((p.count = i.joist.count), (i.joist = p), (r = !0));
        }
        if (s.stringerWalerPresetId) {
          if (i.type === "slab" || i.type === "beam") {
            const p = at(s.stringerWalerPresetId);
            ((p.count = i.stringer.count), (i.stringer = p), (r = !0));
          } else if (i.type === "column" || i.type === "wall") {
            const p = at(s.stringerWalerPresetId);
            ((p.count = i.waler.count), (i.waler = p), (r = !0));
          }
        }
        if (
          (s.propPresetId &&
            (i.type === "slab" || i.type === "beam") &&
            ((i.prop = ce(s.propPresetId)), (r = !0)),
          s.tiePresetId &&
            (i.type === "column" || i.type === "wall"
              ? ((i.tie = qt(s.tiePresetId)), (r = !0))
              : i.type === "beam" &&
                (d = i.sideForm) != null &&
                d.enabled &&
                ((i.sideForm.tie = qt(s.tiePresetId)), (r = !0))),
          s.framePresetId && i.type === "frame")
        ) {
          const p = Be(s.framePresetId);
          ((i.presetId = p.presetId),
            (i.frameL2 = p.frameL2),
            (i.unbracedLength = p.unbracedLength),
            (i.pipeOuterDia = p.pipeOuterDia),
            (i.pipeThickness = p.pipeThickness),
            (i.E = p.E),
            (i.Fy = p.Fy),
            (i.K = p.K),
            (i.layerSelfWeight = p.layerSelfWeight),
            (r = !0));
        }
        return (r && o++, r ? i : a);
      }),
      modifiedCount: o,
    };
  }
  function Yt(t) {
    typeof t.showModal == "function"
      ? t.showModal()
      : t.setAttribute("open", "");
  }
  function rs(t, e) {
    var r, c;
    const s = e.getProject().settings;
    t.innerHTML = `
    <dialog class="app-dialog" id="settings-dialog" aria-labelledby="settings-title">
      <form method="dialog" class="dialog-inner" id="settings-form" novalidate>
        <div class="dialog-head">
          <h2 id="settings-title">⚙ 設計參數（全專案共用）</h2>
          <button type="submit" class="icon-btn" aria-label="關閉">✕</button>
        </div>
        <div class="dialog-body">
          <p class="dialog-note">修改後所有計算項目即時重算，並寫入計算書「參考設計載重」章節。</p>
          <div class="form-grid">
            ${A("混凝土單位重 γ（水平構件）", "concreteUnitWeight", s.concreteUnitWeight, { unit: "t/m³", step: 0.05 })}
            ${A("側壓力單位重 W₀（JASS 5）", "lateralConcreteUnitWeight", s.lateralConcreteUnitWeight, { unit: "kg/m³", step: 50 })}
            ${A("施工活載重 L/L", "liveLoad", s.liveLoad, { unit: "t/m²", step: 0.01, allowZero: !0 })}
            ${A("衝擊載重 Impact", "impactLoad", s.impactLoad, { unit: "t/m²", step: 0.01, allowZero: !0 })}
            ${A("最佳化目標應力比上限", "targetMaxRatio", (r = s.targetMaxRatio) != null ? r : 0.88, { step: 0.01, min: 0.5, max: 1, hint: "預設 0.88（保留 12% 施工餘裕）" })}
            <div class="field">
              <label for="f-reportTitle">計算書標題</label>
              <input id="f-reportTitle" type="text" data-field="reportTitle" data-type="text" value="${M(s.reportTitle)}" />
            </div>
            <div class="field full">
              <label>剪應力公式</label>
              <div class="seg-control" role="radiogroup">
                <label><input type="radio" name="shear" value="average" ${s.shearFormula === "average" ? "checked" : ""}/> fv = V / A（平均，與參考計算書一致）</label>
                <label><input type="radio" name="shear" value="rectangular" ${s.shearFormula === "rectangular" ? "checked" : ""}/> fv = 1.5V / A（矩形斷面最大，僅木材適用）</label>
              </div>
            </div>
          </div>
        </div>
        <div class="dialog-foot">
          <button type="button" class="btn" id="settings-reset">恢復預設值</button>
          <button type="submit" class="btn btn-primary">完成</button>
        </div>
      </form>
    </dialog>`;
    const o = document.getElementById("settings-dialog"),
      n = e.snapshot();
    let a = !1;
    const i = () => {
      (a || (e.pushHistory(n), (a = !0)),
        e.saveToStorage(),
        e.refreshDynamicPanels(),
        e.syncTopbarState());
    };
    (o.querySelectorAll("[data-field]").forEach((d) => {
      d.addEventListener("input", () => {
        const p = d.dataset.field;
        if (d.dataset.type === "text") s[p] = d.value;
        else {
          const h = is(d);
          if (h === null) return;
          s[p] = h;
        }
        i();
      });
    }),
      o.querySelectorAll('input[name="shear"]').forEach((d) =>
        d.addEventListener("change", () => {
          ((s.shearFormula = d.value), i());
        }),
      ),
      (c = document.getElementById("settings-reset")) == null ||
        c.addEventListener("click", () => {
          const d = de();
          (Object.assign(s, {
            concreteUnitWeight: d.concreteUnitWeight,
            lateralConcreteUnitWeight: d.lateralConcreteUnitWeight,
            liveLoad: d.liveLoad,
            impactLoad: d.impactLoad,
            shearFormula: d.shearFormula,
            targetMaxRatio: d.targetMaxRatio,
          }),
            i(),
            o.close(),
            rs(t, e));
        }),
      o.addEventListener("close", () => {
        ((t.innerHTML = ""),
          a &&
            (e.renderFull(!0),
            e.showToast("設計參數已更新，所有項目已重新計算", "ok", !0)));
      }),
      Yt(o));
  }
  function Qs(t) {
    const s =
        typeof navigator != "undefined" &&
        /Mac|iPhone|iPad/.test(navigator.platform)
          ? "⌘"
          : "Ctrl",
      o = [
        [`${s} + Z`, "復原上一步"],
        [`${s} + Y／${s} + Shift + Z`, "重做"],
        [`${s} + B`, "開啟批次建項／批次套用工具"],
        [`${s} + S`, "確認已自動儲存（不會跳出瀏覽器存檔）"],
        [`${s} + Shift + S`, "匯出 JSON 專案檔"],
        ["Alt + ↑／↓", "切換上一項／下一項計算項目"],
        ["拖曳 ⋮⋮ 把手", "自由調整計算項目清單或匯出目錄順序"],
        ["欄位中 ↑／↓", "數值依間距單位增減"],
        ["?", "顯示本說明"],
        ["Esc", "關閉視窗／離開 3D 全螢幕"],
      ];
    t.innerHTML = `
    <dialog class="app-dialog" id="kbd-dialog" aria-labelledby="kbd-title" style="width:min(500px, calc(100vw - 24px))">
      <form method="dialog" class="dialog-inner">
        <div class="dialog-head"><h2 id="kbd-title">⌨ 快捷鍵與操作提示</h2><button type="submit" class="icon-btn" aria-label="關閉">✕</button></div>
        <div class="dialog-body">
          <table class="kbd-table">${o.map(([a, i]) => `<tr><td><kbd>${M(a)}</kbd></td><td>${M(i)}</td></tr>`).join("")}</table>
        </div>
        <div class="dialog-foot"><span></span><button type="submit" class="btn btn-primary">知道了</button></div>
      </form>
    </dialog>`;
    const n = document.getElementById("kbd-dialog");
    (n.addEventListener("close", () => (t.innerHTML = "")), Yt(n));
  }
  function mn(t, e) {
    var d, p, h;
    const s = e.getProject(),
      n = e.getResults().filter((g) => !g.allOk).length,
      a = Math.round(
        ((d = s.settings.targetMaxRatio) != null ? d : 0.88) * 100,
      );
    t.innerHTML = `
    <dialog class="app-dialog" id="batch-opt-dialog" aria-labelledby="bopt-title" style="width:min(520px, calc(100vw - 24px))">
      <div class="dialog-inner">
        <div class="dialog-head">
          <h2 id="bopt-title">⚡ 全專案批次最佳化間距</h2>
          <button type="button" class="icon-btn" data-close aria-label="關閉">✕</button>
        </div>
        <div class="dialog-body">
          <p class="dialog-note">依 5cm 施工模數自動反推最經濟且全數檢核合格之間距配置（執行後可按 Ctrl+Z 復原）。</p>
          <div class="form-grid">
            <div class="field full">
              <label for="bopt-target">目標最大應力比上限（%）</label>
              <div class="target-ratio-row">
                <input id="bopt-target" type="number" min="50" max="100" step="1" value="${a}" />
                <div class="ratio-presets">
                  ${[80, 85, 88, 92, 95].map((g) => `<button type="button" class="btn btn-sm ${g === a ? "active" : ""}" data-pct="${g}">${g}%</button>`).join("")}
                </div>
              </div>
              <span class="field-hint">建議 85%～90%（兼顧材料經濟性與現場施工誤差餘裕）</span>
            </div>
            <div class="field full">
              <label>最佳化範圍</label>
              <div class="seg-control">
                <label><input type="radio" name="bopt-scope" value="ng" ${n > 0 ? "checked" : ""} /> 僅修正目前 NG 不合格項目（共 ${n} 項）</label>
                <label><input type="radio" name="bopt-scope" value="all" ${n === 0 ? "checked" : ""} /> 全專案所有項目重新最佳化（共 ${s.cases.length} 項，含放寬過密間距）</label>
              </div>
            </div>
          </div>
        </div>
        <div class="dialog-foot">
          <button type="button" class="btn" id="bopt-save-only">僅儲存目標上限</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn" data-close>取消</button>
            <button type="button" class="btn btn-accent" id="bopt-run" ${s.cases.length === 0 ? "disabled" : ""}>⚡ 立即執行最佳化</button>
          </div>
        </div>
      </div>
    </dialog>`;
    const i = document.getElementById("batch-opt-dialog"),
      r = document.getElementById("bopt-target");
    i.querySelectorAll("[data-pct]").forEach((g) =>
      g.addEventListener("click", () => {
        ((r.value = g.dataset.pct),
          i
            .querySelectorAll("[data-pct]")
            .forEach((b) => b.classList.toggle("active", b === g)));
      }),
    );
    const c = () => {
      const g = Number(r.value);
      return Number.isFinite(g) ? Math.min(1, Math.max(0.5, g / 100)) : 0.88;
    };
    ((p = document.getElementById("bopt-save-only")) == null ||
      p.addEventListener("click", () => {
        const g = c();
        (e.pushHistory(),
          (s.settings.targetMaxRatio = g),
          e.saveToStorage(),
          i.close(),
          e.renderFull(!0),
          e.showToast(`已將最佳化目標上限設為 ${Math.round(g * 100)}%`, "ok"));
      }),
      (h = document.getElementById("bopt-run")) == null ||
        h.addEventListener("click", () => {
          var f, m;
          const g = c(),
            b =
              (m =
                (f = i.querySelector('input[name="bopt-scope"]:checked')) ==
                null
                  ? void 0
                  : f.value) != null
                ? m
                : "all";
          if (b === "ng" && n === 0) {
            e.showToast(
              "目前沒有 NG 項目需要修正；若要經濟化間距請改選「全專案所有項目」",
              "info",
            );
            return;
          }
          (e.pushHistory(), (s.settings.targetMaxRatio = g));
          const u = Ps(s.cases, s.settings, {
            targetMaxRatio: g,
            onlyNg: b === "ng",
          });
          ((s.cases = u.cases),
            e.saveToStorage(),
            i.close(),
            e.renderFull(!0),
            e.showToast(u.summary, u.failedTitles.length ? "info" : "ok", !0));
        }),
      i
        .querySelectorAll("[data-close]")
        .forEach((g) => g.addEventListener("click", () => i.close())),
      i.addEventListener("close", () => (t.innerHTML = "")),
      Yt(i));
  }
  function ls(t, e, s = "create") {
    const o = e.getProject();
    let n = s,
      a = "beam";
    const i = () => {
        const u = new Map();
        for (const f of ze()) {
          const m = hs(f.presetId);
          (u.has(m) || u.set(m, []), u.get(m).push(f));
        }
        return [...u]
          .map(
            ([f, m]) =>
              `<optgroup label="${M(f)}">${m.map(($) => `<option value="${M($.presetId)}">${M($.name)}</option>`).join("")}</optgroup>`,
          )
          .join("");
      },
      r = () => {
        const u = [
          ["slab", "樓版"],
          ["beam", "樑"],
          ["column", "柱"],
          ["wall", "牆"],
          ["frame", "支撐排架"],
        ];
        let f = "";
        return (
          a === "slab"
            ? (f = `
        <div class="field"><label>樓層／區域前綴</label><input type="text" id="bc-prefix" value="1F" placeholder="例如 1F、B1F、標準層" /></div>
        <div class="field"><label>樓層高度 H <span class="unit">cm</span></label><input type="number" id="bc-fh" value="450" min="100" step="10" /></div>
        <div class="field"><label>水平繫條分段 L <span class="unit">cm</span></label><input type="number" id="bc-br" value="0" min="0" step="10" /><span class="field-hint">0 = 全淨高</span></div>
        <div class="field full">
          <label>多組樓版厚度清單 <span class="unit">cm（以逗號、空白或換行分隔）</span></label>
          <textarea id="bc-list" rows="2" placeholder="例如：15, 18, 20, 25">15, 18, 20, 25</textarea>
        </div>`)
            : a === "beam"
              ? (f = `
        <div class="field"><label>樓層／區域前綴</label><input type="text" id="bc-prefix" value="1F" placeholder="例如 1F、2~10F" /></div>
        <div class="field"><label>樓層高度 H <span class="unit">cm</span></label><input type="number" id="bc-fh" value="450" min="100" step="10" /></div>
        <div class="field"><label>連接版厚 <span class="unit">cm</span></label><input type="number" id="bc-slab" value="15" min="5" step="1" /></div>
        <div class="field"><label>水平繫條分段 L <span class="unit">cm</span></label><input type="number" id="bc-br" value="0" min="0" step="10" /></div>
        <div class="field" style="justify-content:center;">
          <label class="switch-row" style="margin-top:18px;"><input type="checkbox" id="bc-side" /> <span>一併啟用樑側模分析</span></label>
        </div>
        <div class="field full">
          <label>多組「樑寬x樑深」清單 <span class="unit">cm（以逗號或換行分隔，例如 50x80）</span></label>
          <textarea id="bc-list" rows="3" placeholder="例如：40x70, 50x80, 60x90, 80x100">40x70, 50x80, 60x90, 80x100</textarea>
        </div>`)
              : a === "column" || a === "wall"
                ? (f = `
        <div class="field"><label>樓層／區域前綴</label><input type="text" id="bc-prefix" value="" placeholder="選填，如 B1F、1F" /></div>
        <div class="field"><label>澆置速度 R <span class="unit">m/hr</span></label><input type="number" id="bc-rate" value="9" min="1" step="1" /></div>
        <div class="field"><label>上部放寬區比例</label>
          <select id="bc-upper-ratio">
            <option value="0.5">0.5 × H（上半部放寬）</option>
            <option value="0.33">1/3 × H（頂部 1/3 放寬）</option>
            <option value="0">0（全高統一間距）</option>
          </select>
        </div>
        <div class="field full">
          <label>多組${a === "column" ? "柱" : "牆"}高清單 <span class="unit">m（以逗號、空白或換行分隔）</span></label>
          <textarea id="bc-list" rows="2" placeholder="例如：3.2, 3.6, 4.2, 4.5">3.2, 3.6, 4.2, 4.5</textarea>
        </div>`)
                : (f = `
        <div class="field"><label>樓層／區域前綴</label><input type="text" id="bc-prefix" value="2F" placeholder="例如 2F 挑高區" /></div>
        <div class="field"><label>支撐對象</label>
          <select id="bc-target"><option value="slab">樓版排架</option><option value="beam">樑下排架</option></select>
        </div>
        <div class="field"><label>排架層數 <span class="unit">層</span></label><input type="number" id="bc-layers" value="2" min="1" max="20" step="1" /></div>
        <div class="field full"><label>排架型錄規格</label>
          <select id="bc-frame-preset">${le()
            .map(
              (m) => `<option value="${M(m.presetId)}">${M(m.name)}</option>`,
            )
            .join("")}</select>
        </div>
        <div class="field full">
          <label>多組版厚／樑深清單 <span class="unit">cm（以逗號或空白分隔）</span></label>
          <textarea id="bc-list" rows="2" placeholder="例如：18, 20, 25">18, 20, 25</textarea>
        </div>`),
          `
      <div class="batch-type-bar" role="radiogroup" aria-label="選擇批次建立構件類型">
        ${u.map(([m, $]) => `<button type="button" class="filter-chip ${a === m ? "active" : ""}" data-bc-type="${m}">${$}</button>`).join("")}
      </div>
      <div class="form-grid" style="margin-top:10px;">
        ${f}
        <div class="field full">
          <label class="switch-row">
            <input type="checkbox" id="bc-opt" checked />
            <span><strong>建立後自動執行一鍵間距最佳化</strong>（直接產出合格經濟配置）</span>
          </label>
        </div>
      </div>`
        );
      },
      c = () => {
        if (o.cases.length === 0)
          return '<div class="empty-state compact"><p>目前專案尚無計算項目，請先切至「➕ 批次快速建項」建立項目。</p></div>';
        const u = He(),
          f = Oe(),
          m = De(),
          $ = le();
        return `
      <p class="dialog-note">勾選欲修改的計算項目，並填入要統一覆寫的條件（留白或「— 不變更 —」之欄位將保持原設定）。</p>
      <div class="batch-case-picker">
        <div class="bcp-bar">
          <span>套用對象：</span>
          <button type="button" class="btn btn-sm" data-bp-sel="all">全選</button>
          <button type="button" class="btn btn-sm" data-bp-sel="none">全不選</button>
          <button type="button" class="btn btn-sm" data-bp-sel="slab">樓版</button>
          <button type="button" class="btn btn-sm" data-bp-sel="beam">樑</button>
          <button type="button" class="btn btn-sm" data-bp-sel="column">柱</button>
          <button type="button" class="btn btn-sm" data-bp-sel="wall">牆</button>
          <button type="button" class="btn btn-sm" data-bp-sel="frame">排架</button>
        </div>
        <div class="bcp-list">
          ${o.cases
            .map(
              (v, y) => `
            <label class="bcp-item">
              <input type="checkbox" class="bp-case-cb" value="${M(v.id)}" data-case-type="${v.type}" checked />
              <span class="case-no">${y + 1}</span>
              <span class="type-tag type-${v.type}">${Ot[v.type]}</span>
              <span class="bcp-title">${M(v.title)}</span>
            </label>`,
            )
            .join("")}
        </div>
      </div>
      <div class="form-grid" style="margin-top:12px;">
        <div class="field">
          <label>樓層高度 H（樓版／樑）<span class="unit">cm</span></label>
          <input type="number" id="bp-fh" placeholder="不變更" min="50" step="10" />
        </div>
        <div class="field">
          <label>水平繫條分段 L（樓版／樑）<span class="unit">cm</span></label>
          <input type="number" id="bp-br" placeholder="不變更（0=全淨高）" min="0" step="10" />
        </div>
        <div class="field">
          <label>澆置速度 R（柱／牆）<span class="unit">m/hr</span></label>
          <input type="number" id="bp-rate" placeholder="不變更" min="1" step="1" />
        </div>
        <div class="field">
          <label>統一更換模板（襯板）</label>
          <select id="bp-ply"><option value="">— 不變更 —</option>${u.map((v) => `<option value="${M(v.presetId)}">${M(v.name)}</option>`).join("")}</select>
        </div>
        <div class="field">
          <label>統一更換角材規格</label>
          <select id="bp-joist"><option value="">— 不變更 —</option>${i()}</select>
        </div>
        <div class="field">
          <label>統一更換貫材／柱箍規格</label>
          <select id="bp-str"><option value="">— 不變更 —</option>${i()}</select>
        </div>
        <div class="field">
          <label>統一更換鋼管支撐（樓版／樑）</label>
          <select id="bp-prop"><option value="">— 不變更 —</option>${f.map((v) => `<option value="${M(v.presetId)}">${M(v.name)}</option>`).join("")}</select>
        </div>
        <div class="field">
          <label>統一更換緊結器（柱／牆／側模）</label>
          <select id="bp-tie"><option value="">— 不變更 —</option>${m.map((v) => `<option value="${M(v.presetId)}">${M(v.name)} (${v.allowableTensionKg}kg)</option>`).join("")}</select>
        </div>
        <div class="field">
          <label>統一更換排架規格（支撐排架）</label>
          <select id="bp-frame"><option value="">— 不變更 —</option>${$.map((v) => `<option value="${M(v.presetId)}">${M(v.name)}</option>`).join("")}</select>
        </div>
        <div class="field full">
          <label class="switch-row">
            <input type="checkbox" id="bp-reopt" />
            <span>套用後對受影響項目一併重新執行「間距最佳化」</span>
          </label>
        </div>
      </div>`;
      },
      d = () => {
        t.innerHTML = `
      <dialog class="app-dialog batch-dialog" id="batch-dialog" aria-labelledby="batch-title">
        <div class="dialog-inner">
          <div class="dialog-head">
            <h2 id="batch-title">🧰 批次建項與批次修改工具</h2>
            <button type="button" class="icon-btn" data-close aria-label="關閉">✕</button>
          </div>
          <div class="batch-tabs" role="tablist">
            <button type="button" role="tab" class="${n === "create" ? "active" : ""}" data-btab="create">➕ 批次快速建項</button>
            <button type="button" role="tab" class="${n === "patch" ? "active" : ""}" data-btab="patch">🔧 批次套用樓高／材料 (${o.cases.length})</button>
          </div>
          <div class="dialog-body" id="batch-body">
            ${n === "create" ? r() : c()}
          </div>
          <div class="dialog-foot">
            <span class="batch-preview-hint" id="batch-hint"></span>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn" data-close>取消</button>
              <button type="button" class="btn btn-primary" id="batch-submit">${n === "create" ? "➕ 批次建立項目" : "✓ 套用修改"}</button>
            </div>
          </div>
        </div>
      </dialog>`;
        const u = document.getElementById("batch-dialog");
        (h(u), Yt(u));
      },
      p = () => {
        var f, m;
        const u = document.getElementById("batch-hint");
        if (u)
          if (n === "create") {
            const $ =
                (m =
                  (f = document.getElementById("bc-list")) == null
                    ? void 0
                    : f.value) != null
                  ? m
                  : "",
              v = a === "beam" ? Ys($).length : Me($).length;
            u.textContent =
              v > 0
                ? `預計一次建立 ${v} 筆${Ot[a]}項目`
                : "請輸入至少 1 組有效尺寸數值";
          } else {
            const $ = document.querySelectorAll(".bp-case-cb:checked").length;
            u.textContent = `已勾選 ${$} / ${o.cases.length} 筆套用對象`;
          }
      },
      h = (u) => {
        var f;
        (u
          .querySelectorAll("[data-close]")
          .forEach((m) => m.addEventListener("click", () => u.close())),
          u.addEventListener("close", () => (t.innerHTML = "")),
          u.querySelectorAll("[data-btab]").forEach((m) =>
            m.addEventListener("click", () => {
              ((n = m.dataset.btab), u.close(), d());
            }),
          ),
          u.querySelectorAll("[data-bc-type]").forEach((m) =>
            m.addEventListener("click", () => {
              a = m.dataset.bcType;
              const $ = document.getElementById("batch-body");
              ($ && ($.innerHTML = r()), g(u), p());
            }),
          ),
          g(u),
          b(u),
          p(),
          (f = document.getElementById("batch-submit")) == null ||
            f.addEventListener("click", () => {
              var m, $, v, y, w, L, k, x, z, Z, W, E, C, P, H, U, J, O, D;
              if (n === "create") {
                const j =
                    ($ =
                      (m = document.getElementById("bc-prefix")) == null
                        ? void 0
                        : m.value) != null
                      ? $
                      : "",
                  I =
                    (y =
                      (v = document.getElementById("bc-list")) == null
                        ? void 0
                        : v.value) != null
                      ? y
                      : "",
                  R = !!(
                    (w = document.getElementById("bc-opt")) != null && w.checked
                  );
                let K = [];
                if (a === "slab") {
                  const q = Me(I);
                  if (!q.length)
                    return e.showToast(
                      "請輸入至少一組大於 0 的樓版厚度",
                      "error",
                    );
                  K = Te(
                    {
                      type: "slab",
                      prefix: j,
                      floorHeight:
                        Number(
                          (L = document.getElementById("bc-fh")) == null
                            ? void 0
                            : L.value,
                        ) || 450,
                      bracedLengthOverride: Math.max(
                        0,
                        Number(
                          (k = document.getElementById("bc-br")) == null
                            ? void 0
                            : k.value,
                        ) || 0,
                      ),
                      thicknesses: q,
                      autoOptimize: R,
                    },
                    o.settings,
                  );
                } else if (a === "beam") {
                  const q = Ys(I);
                  if (!q.length)
                    return e.showToast(
                      "請依「寬x深」格式輸入樑尺寸（例如 50x80, 60x90）",
                      "error",
                    );
                  K = Te(
                    {
                      type: "beam",
                      prefix: j,
                      floorHeight:
                        Number(
                          (x = document.getElementById("bc-fh")) == null
                            ? void 0
                            : x.value,
                        ) || 450,
                      slabThickness:
                        Number(
                          (z = document.getElementById("bc-slab")) == null
                            ? void 0
                            : z.value,
                        ) || 15,
                      bracedLengthOverride: Math.max(
                        0,
                        Number(
                          (Z = document.getElementById("bc-br")) == null
                            ? void 0
                            : Z.value,
                        ) || 0,
                      ),
                      enableSideForm: !!(
                        (W = document.getElementById("bc-side")) != null &&
                        W.checked
                      ),
                      sizes: q,
                      autoOptimize: R,
                    },
                    o.settings,
                  );
                } else if (a === "column" || a === "wall") {
                  const q = Me(I);
                  if (!q.length)
                    return e.showToast(
                      "請輸入至少一組大於 0 的高度 (m)",
                      "error",
                    );
                  K = Te(
                    {
                      type: a,
                      prefix: j,
                      pouringRate:
                        Number(
                          (E = document.getElementById("bc-rate")) == null
                            ? void 0
                            : E.value,
                        ) || 9,
                      upperZoneRatio: Number(
                        (P =
                          (C = document.getElementById("bc-upper-ratio")) ==
                          null
                            ? void 0
                            : C.value) != null
                          ? P
                          : 0.5,
                      ),
                      heights: q,
                      autoOptimize: R,
                    },
                    o.settings,
                  );
                } else {
                  const q = Me(I);
                  if (!q.length)
                    return e.showToast(
                      "請輸入至少一組版厚／樑深 (cm)",
                      "error",
                    );
                  K = Te(
                    {
                      type: "frame",
                      prefix: j,
                      targetType:
                        (U =
                          (H = document.getElementById("bc-target")) == null
                            ? void 0
                            : H.value) != null
                          ? U
                          : "slab",
                      layers: Math.max(
                        1,
                        Math.round(
                          Number(
                            (J = document.getElementById("bc-layers")) == null
                              ? void 0
                              : J.value,
                          ) || 2,
                        ),
                      ),
                      presetId:
                        ((O = document.getElementById("bc-frame-preset")) ==
                        null
                          ? void 0
                          : O.value) || "frame-std-427",
                      depths: q,
                      autoOptimize: R,
                    },
                    o.settings,
                  );
                }
                (e.pushHistory(),
                  o.cases.push(...K),
                  e.selectCaseId(K[0].id),
                  e.saveToStorage(),
                  u.close(),
                  e.renderFull(),
                  e.showToast(
                    `已批次新增 ${K.length} 筆${Ot[a]}檢核項目`,
                    "ok",
                    !0,
                  ));
              } else {
                const j = new Set(
                  [...u.querySelectorAll(".bp-case-cb:checked")].map(
                    (V) => V.value,
                  ),
                );
                if (!j.size)
                  return e.showToast(
                    "請至少勾選 1 筆要套用的計算項目",
                    "error",
                  );
                const I = (V) => {
                    var Q, pt;
                    const tt =
                      (pt =
                        (Q = document.getElementById(V)) == null
                          ? void 0
                          : Q.value.trim()) != null
                        ? pt
                        : "";
                    if (tt === "") return;
                    const N = Number(tt);
                    return Number.isFinite(N) ? N : void 0;
                  },
                  R = (V) => {
                    var N, Q;
                    return (
                      ((Q =
                        (N = document.getElementById(V)) == null
                          ? void 0
                          : N.value) != null
                        ? Q
                        : "") || void 0
                    );
                  },
                  K = {
                    floorHeight: I("bp-fh"),
                    bracedLengthOverride: I("bp-br"),
                    pouringRate: I("bp-rate"),
                    plywoodPresetId: R("bp-ply"),
                    joistPresetId: R("bp-joist"),
                    stringerWalerPresetId: R("bp-str"),
                    propPresetId: R("bp-prop"),
                    tiePresetId: R("bp-tie"),
                    framePresetId: R("bp-frame"),
                  };
                if (!Object.values(K).some((V) => V !== void 0))
                  return e.showToast(
                    "請至少填入或選取一項要修改的參數／材料",
                    "info",
                  );
                const { cases: G, modifiedCount: st } = un(o.cases, j, K);
                if (!st)
                  return e.showToast(
                    "所選項目無對應欄位變更（例如排架無模板欄位）",
                    "info",
                  );
                const nt = !!(
                  (D = document.getElementById("bp-reopt")) != null && D.checked
                );
                (e.pushHistory(),
                  (o.cases = nt
                    ? G.map((V) =>
                        j.has(V.id) ? Ps([V], o.settings).cases[0] : V,
                      )
                    : G),
                  e.saveToStorage(),
                  u.close(),
                  e.renderFull(!0),
                  e.showToast(
                    `已批次更新 ${st} 筆項目${nt ? "並完成間距最佳化" : ""}`,
                    "ok",
                    !0,
                  ));
              }
            }));
      },
      g = (u) => {
        var f;
        (u.querySelectorAll("[data-bc-type]").forEach(
          (m) =>
            (m.onclick = () => {
              a = m.dataset.bcType;
              const $ = document.getElementById("batch-body");
              ($ && ($.innerHTML = r()), g(u), p());
            }),
        ),
          (f = document.getElementById("bc-list")) == null ||
            f.addEventListener("input", p));
      },
      b = (u) => {
        (u.querySelectorAll("[data-bp-sel]").forEach((f) =>
          f.addEventListener("click", () => {
            const m = f.dataset.bpSel;
            (u.querySelectorAll(".bp-case-cb").forEach(($) => {
              m === "all"
                ? ($.checked = !0)
                : m === "none"
                  ? ($.checked = !1)
                  : ($.checked = $.dataset.caseType === m);
            }),
              p());
          }),
        ),
          u
            .querySelectorAll(".bp-case-cb")
            .forEach((f) => f.addEventListener("change", p)));
      };
    d();
  }
  function hn(t, e, s, o, n) {
    var p, h;
    let a = "";
    if (s === "frame" && e.type === "frame")
      a = `自訂排架 φ${(e.pipeOuterDia * 10).toFixed(1)}×${(e.pipeThickness * 10).toFixed(1)}mm (寬${e.frameL2}cm)`;
    else {
      const g = Mt(e, o);
      a = g != null && g.name ? `${g.name} (自訂)` : "自訂常用規格";
    }
    const i = s === "member",
      r = i ? Mt(e, o) : void 0;
    t.innerHTML = `
    <dialog class="app-dialog" id="save-mat-dialog" aria-labelledby="smat-title" style="width:min(440px, calc(100vw - 24px))">
      <form method="dialog" class="dialog-inner" id="save-mat-form">
        <div class="dialog-head">
          <h2 id="smat-title">★ 儲存至自訂常用材料庫</h2>
          <button type="button" class="icon-btn" data-close aria-label="關閉">✕</button>
        </div>
        <div class="dialog-body">
          <p class="dialog-note">儲存後會出現在此瀏覽器的材料下拉選單中，並寫入計算書材料說明。</p>
          <div class="form-grid">
            <div class="field full">
              <label for="smat-name">材料顯示名稱</label>
              <input id="smat-name" type="text" value="${M(a)}" required />
            </div>
            <div class="field full">
              <label for="smat-source">資料來源（型錄、規範表號或試驗報告編號，將列入計算書）</label>
              <input id="smat-source" type="text" placeholder="例：○○公司型錄 2025 版 p.12／JIS G 3350／試驗報告 No.xxx" />
            </div>
            ${
              i && r
                ? `<div class="field full">
                    <label>材質分類（影響剪應力 1.5V/A 係數與斷面計算法）</label>
                    <div class="seg-control">
                      <label><input type="radio" name="smat-kind" value="wood" ${r.kind === "wood" ? "checked" : ""}/> 木材（以 b×h 計算斷面）</label>
                      <label><input type="radio" name="smat-kind" value="steel" ${r.kind === "steel" ? "checked" : ""}/> 金屬型鋼／鋼管（以 A、I、Z 型錄值計算）</label>
                    </div>
                  </div>`
                : ""
            }
          </div>
        </div>
        <div class="dialog-foot">
          <button type="button" class="link-btn" id="smat-manage" style="margin-left:0;">管理已存材料…</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn" data-close>取消</button>
            <button type="submit" class="btn btn-primary">★ 儲存材料</button>
          </div>
        </div>
      </form>
    </dialog>`;
    const c = document.getElementById("save-mat-dialog"),
      d = document.getElementById("smat-name");
    (c
      .querySelectorAll("[data-close]")
      .forEach((g) => g.addEventListener("click", () => c.close())),
      (p = document.getElementById("smat-manage")) == null ||
        p.addEventListener("click", () => {
          (c.close(), to(t, n));
        }),
      (h = document.getElementById("save-mat-form")) == null ||
        h.addEventListener("submit", (g) => {
          var m, $;
          g.preventDefault();
          const b = d.value.trim();
          if (!b) return;
          const srcEl = document.getElementById("smat-source"),
            src = srcEl ? srcEl.value.trim() : "";
          if (s === "member") {
            const chk = ct(Mt(e, o)),
              kd = c.querySelector('input[name="smat-kind"]:checked');
            kd && (chk.kind = kd.value);
            const bad = bo(chk, "此材料");
            if (bad) {
              n.showToast(`未儲存：${bad}`, "error");
              return;
            }
          }
          const u = Ct(),
            f = `custom-${s}-${Date.now().toString(36)}`;
          if ((n.pushHistory(), s === "plywood")) {
            const v = ct(Mt(e, o));
            ((v.presetId = f),
              (v.name = b),
              u.plywoods.push(v),
              Gt(e, o, ct(v)));
          } else if (s === "member") {
            const v = ct(Mt(e, o)),
              y =
                ($ =
                  (m = c.querySelector('input[name="smat-kind"]:checked')) ==
                  null
                    ? void 0
                    : m.value) != null
                  ? $
                  : v.kind;
            ((v.presetId = f), (v.name = b), (v.kind = y));
            const w = ct(v);
            ((w.count = 1), u.members.push(w), Gt(e, o, v));
          } else if (s === "prop") {
            const v = ct(Mt(e, o));
            ((v.presetId = f),
              (v.name = b),
              (v.description = b),
              u.props.push(v),
              Gt(e, o, ct(v)));
          } else if (s === "tie") {
            const v = ct(Mt(e, o));
            ((v.presetId = f), (v.name = b), u.ties.push(v), Gt(e, o, ct(v)));
          } else if (s === "frame" && e.type === "frame") {
            const v = e,
              y = {
                presetId: f,
                name: b,
                frameL2: v.frameL2,
                unbracedLength: v.unbracedLength,
                pipeOuterDia: v.pipeOuterDia,
                pipeThickness: v.pipeThickness,
                E: v.E,
                Fy: v.Fy,
                K: v.K,
                layerSelfWeight: v.layerSelfWeight,
              };
            (u.frames.push(y), (v.presetId = f));
          }
          for (const key of ["plywoods", "members", "props", "ties", "frames"])
            for (const it of u[key])
              it.presetId === f && (it.source = src || "使用者自訂（未註明來源）");
          (fs(u),
            n.saveToStorage(),
            c.close(),
            n.renderFull(!0),
            n.showToast(`已儲存自訂材料「${b}」`, "ok"));
        }),
      c.addEventListener("close", () => {
        t.querySelector("#save-mat-dialog") && (t.innerHTML = "");
      }),
      Yt(c),
      setTimeout(() => d.select(), 40));
  }
  function to(t, e) {
    const s = () => {
      const o = Ct(),
        n = [
          {
            key: "plywoods",
            label: "模板（襯板）",
            items: o.plywoods.map((r) => ({
              presetId: r.presetId,
              name: r.name,
              desc: `厚 ${r.thickness}cm · E=${r.E} · Fb=${r.Fb} · Fv=${r.Fv}`,
            })),
          },
          {
            key: "members",
            label: "角材／貫材／型鋼",
            items: o.members.map((r) => ({
              presetId: r.presetId,
              name: r.name,
              desc:
                r.kind === "steel"
                  ? `鋼材 A=${r.A} · I=${r.I} · Z=${r.Z} · Fb=${r.Fb}`
                  : `木材 ${r.b}×${r.h}cm · Fb=${r.Fb} · Fv=${r.Fv}`
                + ` · 來源：${r.source || "未註明"}`,
            })),
          },
          {
            key: "props",
            label: "鋼管可調支撐",
            items: o.props.map((r) => ({
              presetId: r.presetId,
              name: r.name,
              desc: `A=${r.A}cm² · r=${r.r}cm · Fy=${r.Fy} · 試驗=${r.testLoadKg}kg`,
            })),
          },
          {
            key: "ties",
            label: "緊結器",
            items: o.ties.map((r) => ({
              presetId: r.presetId,
              name: r.name,
              desc: `容許拉力 ${r.allowableTensionKg} kg · Ae=${r.effectiveAreaMm2} mm²`,
            })),
          },
          {
            key: "frames",
            label: "支撐排架",
            items: o.frames.map((r) => ({
              presetId: r.presetId,
              name: r.name,
              desc: `寬 ${r.frameL2}cm · 無側撐長 ${r.unbracedLength}cm · φ${r.pipeOuterDia}×${r.pipeThickness}cm`,
            })),
          },
        ],
        a = n.reduce((r, c) => r + c.items.length, 0);
      t.innerHTML = `
      <dialog class="app-dialog" id="mat-mgr-dialog" aria-labelledby="mmgr-title" style="width:min(580px, calc(100vw - 24px))">
        <div class="dialog-inner">
          <div class="dialog-head">
            <h2 id="mmgr-title">★ 自訂常用材料庫管理（共 ${a} 項）</h2>
            <button type="button" class="icon-btn" data-close aria-label="關閉">✕</button>
          </div>
          <div class="dialog-body">
            ${
              a === 0
                ? '<div class="empty-state compact"><p>目前尚未儲存自訂材料。<br/>您可在任意計算項目的「材料與斷面性質」展開區點擊「★ 存為自訂常用材料…」新增。</p></div>'
                : n
                    .filter((r) => r.items.length > 0)
                    .map(
                      (r) => `
                      <div class="mmgr-group">
                        <div class="mmgr-title">${M(r.label)}</div>
                        ${r.items
                          .map(
                            (c) => `
                          <div class="mmgr-row">
                            <div>
                              <strong>${M(c.name)}</strong>
                              <div class="mmgr-desc">${M(c.desc)}</div>
                            </div>
                            <button type="button" class="icon-btn danger" data-del-mat="${r.key}:${M(c.presetId)}" title="刪除此自訂材料">✕</button>
                          </div>`,
                          )
                          .join("")}
                      </div>`,
                    )
                    .join("")
            }
          </div>
          <div class="dialog-foot">
            <span></span>
            <button type="button" class="btn btn-primary" data-close>完成</button>
          </div>
        </div>
      </dialog>`;
      const i = document.getElementById("mat-mgr-dialog");
      (i
        .querySelectorAll("[data-close]")
        .forEach((r) => r.addEventListener("click", () => i.close())),
        i.querySelectorAll("[data-del-mat]").forEach((r) =>
          r.addEventListener("click", () => {
            const [c, d] = r.dataset.delMat.split(":"),
              p = Ct();
            ((p[c] = p[c].filter((h) => h.presetId !== d)),
              fs(p),
              i.close(),
              s(),
              e.renderFull(!0),
              e.showToast("已移除自訂材料", "info"));
          }),
        ),
        i.addEventListener("close", () => {
          t.querySelector("#mat-mgr-dialog") && (t.innerHTML = "");
        }),
        Yt(i));
    };
    s();
  }
  const eo = "formwork_calculator_project_v1",
    so = "formwork_calculator_ui_v1",
    gn = 60;
  class bn {
    constructor(e) {
      _(this, "root");
      _(this, "project");
      _(this, "selectedCaseId");
      _(this, "mode", "editor");
      _(this, "history", []);
      _(this, "future", []);
      _(this, "pendingSnapshot", null);
      _(this, "mobileTab", "list");
      _(this, "showFormulas", !0);
      _(this, "showWarnings", !1);
      _(this, "highlightPaths", new Set());
      _(this, "openMat", new Set());
      _(this, "listQuery", "");
      _(this, "listFilter", "all");
      _(this, "ngOnly", !1);
      _(this, "ratioTracker", new tn());
      _(this, "diagramMode", "2d");
      _(this, "viewer", null);
      _(this, "lastSaved", null);
      _(this, "toastHost");
      _(this, "dialogHost");
      _(this, "toastTimer");
      var s, o, n;
      ((this.root = e),
        (this.toastHost = this.ensureHost("app-toast-host")),
        (this.dialogHost = this.ensureHost("app-dialog-host")),
        (this.project = (s = this.loadFromStorage()) != null ? s : ys()),
        (this.selectedCaseId =
          (n = (o = this.project.cases[0]) == null ? void 0 : o.id) != null
            ? n
            : null),
        this.loadUiPrefs(),
        this.bindGlobalEvents(),
        this.renderFull());
    }
    get dialogCallbacks() {
      return {
        getProject: () => this.project,
        getResults: () => this.computeAllResults(),
        pushHistory: (e) => this.pushHistory(e),
        snapshot: () => this.snapshot(),
        saveToStorage: () => this.saveToStorage(),
        renderFull: (e) => this.renderFull(e),
        refreshDynamicPanels: () => {
          this.mode === "editor" && this.refreshDynamicPanels();
        },
        syncTopbarState: () => this.syncTopbarState(),
        selectCaseId: (e) => {
          ((this.selectedCaseId = e), (this.mobileTab = "edit"));
        },
        showToast: (e, s, o) => this.showToast(e, s, o),
      };
    }
    ensureHost(e) {
      let s = document.getElementById(e);
      return (
        s ||
          ((s = document.createElement("div")),
          (s.id = e),
          document.body.appendChild(s)),
        s
      );
    }
    loadFromStorage() {
      try {
        const e = localStorage.getItem(eo);
        return e ? As(JSON.parse(e)) : null;
      } catch {
        return null;
      }
    }
    saveToStorage() {
      try {
        (localStorage.setItem(eo, JSON.stringify(this.project)),
          (this.lastSaved = new Date()));
      } catch {
        this.lastSaved = null;
      }
      const e = document.getElementById("save-state");
      e && (e.innerHTML = this.renderSaveStateHtml());
    }
    renderSaveStateHtml() {
      if (!this.lastSaved)
        return '<span title="資料存在此瀏覽器；換電腦請用「專案檔 ▾ → 匯出 JSON」">本機自動儲存</span>';
      const e = this.lastSaved,
        s = String(e.getHours()).padStart(2, "0"),
        o = String(e.getMinutes()).padStart(2, "0");
      return `<span title="已自動儲存 ${s}:${o}（資料存在此瀏覽器；換電腦請用「專案檔 ▾ → 匯出 JSON」）"><span class="ss-ico">✓</span><span class="ss-txt"> 已自動儲存 ${s}:${o}</span></span>`;
    }
    loadUiPrefs() {
      try {
        const e = localStorage.getItem(so);
        if (e) {
          const s = JSON.parse(e);
          (typeof s.showFormulas == "boolean" &&
            (this.showFormulas = s.showFormulas),
            (s.diagramMode === "3d" || s.diagramMode === "2d") &&
              (this.diagramMode = s.diagramMode),
            typeof s.showWarnings == "boolean" &&
              (this.showWarnings = s.showWarnings));
        }
      } catch {}
    }
    saveUiPrefs() {
      try {
        localStorage.setItem(
          so,
          JSON.stringify({
            showFormulas: this.showFormulas,
            diagramMode: this.diagramMode,
            showWarnings: this.showWarnings,
          }),
        );
      } catch {}
    }
    snapshot() {
      return JSON.stringify({
        project: this.project,
        selected: this.selectedCaseId,
      });
    }
    pushHistory(e = this.snapshot()) {
      this.history[this.history.length - 1] !== e &&
        (this.history.push(e),
        this.history.length > gn && this.history.shift(),
        (this.future = []),
        this.updateUndoButton());
    }
    restoreSnapshot(e) {
      var o, n;
      const s = JSON.parse(e);
      ((this.project = s.project),
        (this.selectedCaseId =
          s.selected && s.project.cases.some((a) => a.id === s.selected)
            ? s.selected
            : (n = (o = s.project.cases[0]) == null ? void 0 : o.id) != null
              ? n
              : null),
        (this.pendingSnapshot = null),
        this.highlightPaths.clear(),
        this.saveToStorage(),
        this.renderFull(!0));
    }
    undo() {
      const e = this.history.pop();
      if (!e) {
        this.showToast("沒有可復原的動作", "info");
        return;
      }
      (this.future.push(this.snapshot()),
        this.restoreSnapshot(e),
        this.showToast("已復原上一步（Ctrl+Y 可重做）", "info"));
    }
    redo() {
      const e = this.future.pop();
      if (!e) {
        this.showToast("沒有可重做的動作", "info");
        return;
      }
      (this.history.push(this.snapshot()),
        this.restoreSnapshot(e),
        this.showToast("已重做", "info"));
    }
    updateUndoButton() {
      const e = document.getElementById("btn-undo");
      e && (e.disabled = this.history.length === 0);
      const s = document.getElementById("btn-redo");
      s && (s.disabled = this.future.length === 0);
    }
    showToast(e, s = "ok", o = !1) {
      var a, i;
      window.clearTimeout(this.toastTimer);
      const n = s === "error" ? "⚠" : s === "info" ? "ℹ" : "✓";
      ((this.toastHost.innerHTML = `
      <div class="toast toast-${s}" role="status" aria-live="polite">
        <span class="toast-icon">${n}</span>
        <span class="toast-msg">${M(e)}</span>
        ${o ? '<button type="button" class="toast-action" data-toast-undo>復原</button>' : ""}
        <button type="button" class="toast-close" aria-label="關閉" data-toast-close>✕</button>
      </div>`),
        (a = this.toastHost.querySelector("[data-toast-undo]")) == null ||
          a.addEventListener("click", () => {
            (this.hideToast(), this.undo());
          }),
        (i = this.toastHost.querySelector("[data-toast-close]")) == null ||
          i.addEventListener("click", () => this.hideToast()),
        (this.toastTimer = window.setTimeout(
          () => this.hideToast(),
          o || s === "error" ? 8e3 : 4e3,
        )));
    }
    hideToast() {
      (window.clearTimeout(this.toastTimer), (this.toastHost.innerHTML = ""));
    }
    confirmReplace(e) {
      return this.project.cases.length === 0
        ? !0
        : window.confirm(`${e}將取代目前專案（${this.project.cases.length} 項計算）。

執行後仍可按「復原」還原。確定繼續？`);
    }
    getSelectedCase() {
      var e;
      return this.selectedCaseId &&
        (e = this.project.cases.find((s) => s.id === this.selectedCaseId)) !=
          null
        ? e
        : null;
    }
    computeAllResults() {
      return Oo(this.project.cases, this.project.settings);
    }
    captureScroll() {
      const e = { window: window.scrollY };
      for (const s of [
        ".case-list",
        ".editor-body",
        ".result-body",
        ".xp-list",
      ]) {
        const o = this.root.querySelector(s);
        o && (e[s] = o.scrollTop);
      }
      return e;
    }
    restoreScroll(e) {
      for (const [s, o] of Object.entries(e)) {
        if (s === "window") continue;
        const n = this.root.querySelector(s);
        n && (n.scrollTop = o);
      }
      window.scrollTo(0, e.window);
    }
    renderFull(e = !1) {
      const s = e ? this.captureScroll() : null,
        o = this.computeAllResults(),
        n = o.filter((r) => r.allOk).length,
        a = o.length > 0 && n === o.length,
        i = this.project.settings;
      ((this.root.innerHTML = `
      <header class="app-topbar">
        <div class="brand-group">
          <div class="brand-mark" aria-hidden="true">模</div>
          <div>
            <h1 class="brand-title">模板支撐應力計算工具</h1>
            <div class="brand-sub">樓版 / 樑 / 門型排架 / 柱 / 牆 — 結構檢核與 A4 正式計算書</div>
          </div>
        </div>
        <div class="topbar-actions">
          ${
            this.mode === "editor"
              ? `
          <div class="btn-group" role="group" aria-label="復原與重做">
            <button type="button" class="btn btn-ghost-dark btn-icon" id="btn-undo" title="復原 (Ctrl+Z)" ${this.history.length ? "" : "disabled"}>↶<span class="btn-label">復原</span></button>
            <button type="button" class="btn btn-ghost-dark btn-icon" id="btn-redo" title="重做 (Ctrl+Y / Ctrl+Shift+Z)" ${this.future.length ? "" : "disabled"}>↷<span class="btn-label">重做</span></button>
          </div>
          <button type="button" class="btn btn-ghost-dark" id="btn-batch-tools" title="批次建立多組尺寸項目，或批次統一套用樓高與材料 (Ctrl+B)">🧰<span class="btn-label">批次工具</span></button>
          <button type="button" class="btn btn-ghost-dark" id="btn-settings" title="混凝土單位重、活載重、衝擊載重、最佳化目標上限、剪應力公式">⚙<span class="btn-label">設計參數</span></button>
          <button type="button" class="btn btn-ghost-dark btn-icon btn-kbd" id="btn-shortcuts" title="快捷鍵說明 (?)" aria-label="快捷鍵說明">⌨</button>
          <div class="shear-switch" role="group" aria-label="剪應力計算公式">
            <span>剪應力</span>
            <button type="button" class="shear-btn ${i.shearFormula === "average" ? "active" : ""}" data-shear="average" aria-pressed="${i.shearFormula === "average"}">V/A</button>
            <button type="button" class="shear-btn ${i.shearFormula === "rectangular" ? "active" : ""}" data-shear="rectangular" aria-pressed="${i.shearFormula === "rectangular"}">1.5V/A</button>
          </div>
          <details class="menu" id="project-menu">
            <summary class="btn btn-ghost-dark">專案檔 ▾</summary>
            <div class="menu-pop" role="menu">
              <button type="button" role="menuitem" id="btn-blank">新建空白專案</button>
              <button type="button" role="menuitem" id="btn-demo">載入楓溪段示範</button>
              <button type="button" role="menuitem" id="btn-custom-mats">★ 管理自訂常用材料庫…</button>
              <hr />
              <button type="button" role="menuitem" id="btn-import-json">匯入 JSON 專案檔…</button>
              <button type="button" role="menuitem" id="btn-export-json">匯出 JSON 專案檔</button>
              <button type="button" role="menuitem" id="btn-export-docx">📝 匯出可編輯 Word (.docx)</button>
              <button type="button" role="menuitem" id="btn-export-csv">匯出 CSV 檢核彙整表</button>
            </div>
          </details>
          <input type="file" id="input-import-json" accept=".json,application/json" hidden />`
              : ""
          }
          <button type="button" class="btn btn-primary" id="btn-toggle-mode">
            ${this.mode === "editor" ? '📄<span class="btn-label">檢視／輸出</span>計算書' : "← 返回編輯器"}
          </button>
        </div>
      </header>
      ${this.mode === "editor" ? this.renderEditorView(o, n, a) : pn(this.project, o, this.getExportPlan())}
    `),
        this.measureTopbar(),
        this.bindTopbarEvents(),
        this.mode === "editor"
          ? this.bindEditorEvents()
          : this.bindReportEvents(o),
        s && this.restoreScroll(s));
    }
    measureTopbar() {
      const e = this.root.querySelector(".app-topbar");
      e &&
        document.documentElement.style.setProperty(
          "--topbar-h",
          `${e.offsetHeight}px`,
        );
    }
    syncTopbarState() {
      const e = this.project.settings.shearFormula;
      this.root.querySelectorAll("[data-shear]").forEach((o) => {
        const n = o.dataset.shear === e;
        (o.classList.toggle("active", n),
          o.setAttribute("aria-pressed", String(n)));
      });
      const s = document.getElementById("load-chip");
      s && (s.innerHTML = this.renderLoadChipHtml());
    }
    renderLoadChipHtml() {
      const e = this.project.settings;
      return `<span class="lc-full">γ ${e.concreteUnitWeight} t/m³ · L/L ${e.liveLoad} · 衝擊 ${e.impactLoad} t/m² · W₀ ${e.lateralConcreteUnitWeight}</span><span class="lc-short">⚙ 載重 γ${e.concreteUnitWeight}</span>`;
    }
    renderEditorView(e, s, o) {
      var p, h;
      const n = this.project.settings,
        a = this.getSelectedCase(),
        i = a
          ? (p = e.find((g) => g.caseId === a.id)) != null
            ? p
            : It(a, n)
          : null,
        r = e.length - s,
        c = a ? this.project.cases.findIndex((g) => g.id === a.id) : -1,
        d = Math.round(((h = n.targetMaxRatio) != null ? h : 0.88) * 100);
      return `
      <div class="project-ribbon">
        <div class="ribbon-field ribbon-grow">
          <label for="proj-name">工程名稱</label>
          <input id="proj-name" type="text" value="${M(n.projectName)}" data-setting="projectName" />
        </div>
        <div class="ribbon-field">
          <label for="proj-date">日期</label>
          <input id="proj-date" type="text" value="${M(n.date)}" class="w-date" data-setting="date" />
        </div>
        <div class="ribbon-field">
          <label for="proj-designer">設計計算</label>
          <input id="proj-designer" type="text" value="${M(n.designer)}" placeholder="姓名" class="w-name" data-setting="designer" />
        </div>
        <div class="ribbon-field">
          <label for="proj-reviewer">複核技師</label>
          <input id="proj-reviewer" type="text" value="${M(n.reviewer)}" placeholder="姓名" class="w-name" data-setting="reviewer" />
        </div>
        <button type="button" class="load-chip" id="load-chip" title="點擊修改設計參數">${this.renderLoadChipHtml()}</button>
        <div class="save-state" id="save-state">${this.renderSaveStateHtml()}</div>
        <div class="ribbon-stats" id="ribbon-stats">
          ${this.renderRibbonStatsHtml(e.length, s, o)}
        </div>
      </div>

      <nav class="mobile-tabs" aria-label="檢視切換">
        <button type="button" data-tab="list" class="${this.mobileTab === "list" ? "active" : ""}">
          <span>☰</span>清單 <em id="tab-badge-list" class="tab-badge ${r ? "ng" : ""}">${r ? `${r} NG` : e.length}</em>
        </button>
        <button type="button" data-tab="edit" class="${this.mobileTab === "edit" ? "active" : ""}" ${a ? "" : "disabled"}><span>✎</span>參數</button>
        <button type="button" data-tab="result" class="${this.mobileTab === "result" ? "active" : ""}" ${a ? "" : "disabled"}>
          <span>✓</span>結果 <em id="tab-badge-result" class="tab-badge ${i && !i.allOk ? "ng" : ""}">${i ? `${Math.round(i.maxRatio * 100)}%` : ""}</em>
        </button>
      </nav>

      <div class="drawer-scrim" id="drawer-scrim" aria-hidden="true"></div>
      <main class="workbench" data-tab="${this.mobileTab}">
        <aside class="panel-card pane-list" aria-label="計算項目清單">
          <div class="panel-head">
            <h2>計算項目 <span class="count-badge">${this.project.cases.length}</span></h2>
            <div class="head-actions">
              <button type="button" class="btn btn-sm" id="btn-list-batch" title="批次建立多組尺寸或批次套用參數">➕ 批次</button>
              <span class="kbd-hint" title="鍵盤快速鍵">Alt+↑↓</span>
            </div>
          </div>
          <div class="add-case-bar">
            <span class="add-case-label">＋ 新增</span>
            <div class="add-case-grid">
              <button type="button" class="add-case-btn" data-add="slab" title="新增樓版模板檢核">樓版</button>
              <button type="button" class="add-case-btn" data-add="beam" title="新增樑模板檢核">樑</button>
              <button type="button" class="add-case-btn" data-add="frame" title="新增下層支撐排架（挑高樓版／樑）">排架</button>
              <button type="button" class="add-case-btn" data-add="column" title="新增柱模板檢核（JASS 5 側壓）">柱</button>
              <button type="button" class="add-case-btn" data-add="wall" title="新增牆模板檢核（JASS 5 側壓）">牆</button>
            </div>
          </div>
          <div class="list-tools">
            <div class="search-wrap">
              <input type="search" id="case-search" placeholder="搜尋項目名稱…" value="${M(this.listQuery)}" aria-label="搜尋計算項目" autocomplete="off" />
            </div>
            <div class="filter-chips" id="filter-chips" role="group" aria-label="依類型篩選">${this.renderFilterChipsHtml(e)}</div>
          </div>
          <div class="case-list" id="case-list" role="listbox" aria-label="計算項目">
            ${this.renderCaseListHtml(e)}
          </div>
        </aside>

        <section class="panel-card pane-edit" id="editor-pane" aria-label="參數設定">
          ${
            a && i
              ? cn({
                  c: a,
                  res: i,
                  caseIdx: c,
                  totalCases: this.project.cases.length,
                  targetRatioPct: d,
                  openMat: this.openMat,
                })
              : `<div class="empty-state">
                  <h3>尚未建立計算案例</h3>
                  <p>點擊左側「＋ 樓版／樑／柱／牆／排架」或「➕ 批次」快速建立多筆檢核，<br/>亦可由上方「專案檔 ▾ → 載入楓溪段示範」立即體驗完整計算書。</p>
                </div>`
          }
        </section>

        <section class="panel-card result-pane pane-result ${this.showFormulas ? "" : "hide-formulas"}" id="result-pane" aria-label="檢核結果">
          ${a && i ? qs({ c: a, res: i, settings: n, diagramMode: this.diagramMode, showFormulas: this.showFormulas, showWarnings: this.showWarnings, ratioTracker: this.ratioTracker }) : '<div class="empty-state"><h3>即時計算結果區</h3><p>請從左側選擇或新增一筆模板支撐計算案例。</p></div>'}
        </section>
      </main>
    `;
    }
    renderRibbonStatsHtml(e, s, o) {
      return e === 0
        ? '<span class="status-pill status-warn">空白專案（0 項）</span>'
        : `
      <span class="status-pill ${o ? "status-ok" : "status-ng"}">
        ${o ? `全部合格 ${s}/${e}` : `通過 ${s}/${e}（${e - s} 項 NG）`}
      </span>`;
    }
    visibleCaseIndexes(e) {
      const s = this.listQuery.trim().toLowerCase();
      return this.project.cases
        .map((o, n) => ({ c: o, idx: n }))
        .filter(({ c: o, idx: n }) => {
          var a;
          return !(
            ((this.ngOnly || this.listFilter === "ng") &&
              (a = e[n]) != null &&
              a.allOk) ||
            (this.listFilter !== "all" &&
              this.listFilter !== "ng" &&
              o.type !== this.listFilter) ||
            (s &&
              !`${n + 1}. ${o.title} ${Ot[o.type]}`.toLowerCase().includes(s))
          );
        })
        .map(({ idx: o }) => o);
    }
    renderFilterChipsHtml(e) {
      const s = this.project.cases;
      if (s.length === 0) return "";
      const o = e.filter((c) => !c.allOk).length;
      this.listFilter === "ng" &&
        o === 0 &&
        ((this.listFilter = "all"), (this.ngOnly = !1));
      const n = this.ngOnly ? "ng" : this.listFilter,
        a = ["slab", "beam", "frame", "column", "wall"],
        i = {
          slab: "樓版",
          beam: "樑",
          frame: "排架",
          column: "柱",
          wall: "牆",
        },
        r = (c, d, p, h = "") =>
          `<button type="button" class="filter-chip ${h} ${n === c ? "active" : ""}" data-filter="${c}" aria-pressed="${n === c}">${d}<em>${p}</em></button>`;
      return [
        r("all", "全部", s.length),
        o ? r("ng", "NG", o, "chip-ng") : "",
        ...a.map((c) => {
          const d = s.filter((p) => p.type === c).length;
          return d ? r(c, i[c], d) : "";
        }),
      ].join("");
    }
    renderCaseListHtml(e) {
      if (this.project.cases.length === 0)
        return '<div class="empty-state compact"><p>目前無計算項目，請點擊上方「＋ 新增」或「➕ 批次」，<br/>亦可由「專案檔 ▾」載入示範專案。</p></div>';
      const s = this.project.cases.length,
        o = this.visibleCaseIndexes(e);
      if (!o.length)
        return '<div class="empty-state compact"><p>沒有符合條件的項目。</p><button type="button" class="link-btn center" data-clear-filter>清除搜尋與篩選</button></div>';
      const n = o.length === s && s > 1;
      return o
        .map((a) => {
          const i = this.project.cases[a],
            r = e[a],
            c = i.id === this.selectedCaseId,
            d = Math.round(r.maxRatio * 100),
            p = r.allOk ? (d > 90 ? "status-warn" : "status-ok") : "status-ng";
          return `
        <div class="case-item ${c ? "active" : ""} ${r.allOk ? "" : "is-ng"}" data-select-case="${M(i.id)}" role="option" tabindex="0" aria-selected="${c}">
          <div class="case-item-top">
            ${n ? '<button type="button" class="case-drag-handle" title="按住拖曳調整項目順序" aria-label="拖曳排序">⋮⋮</button>' : ""}
            <span class="case-no">${a + 1}</span>
            <span class="type-tag type-${i.type}">${Ot[i.type]}</span>
            <span class="status-pill ${p}" title="最大應力比（僅供編輯參考，不輸出至計算書）">${r.allOk ? "OK" : "NG"} ${d}%</span>
          </div>
          <div class="case-item-title">${M(i.title)}</div>
          <div class="case-item-meta">
            <span>${r.pageCount} 頁${
              r.warnings.length
                ? ` · <span class="warn-dot" title="${M(
                    r.warnings.join(`
`),
                  )}">⚠ ${r.warnings.length}</span>`
                : ""
            }</span>
            <div class="case-mini-actions">
              <button type="button" class="icon-btn" data-move-up="${M(i.id)}" title="上移" aria-label="上移" ${a === 0 ? "disabled" : ""}>↑</button>
              <button type="button" class="icon-btn" data-move-down="${M(i.id)}" title="下移" aria-label="下移" ${a === s - 1 ? "disabled" : ""}>↓</button>
              <button type="button" class="icon-btn" data-dup-case="${M(i.id)}" title="複製此項目">複製</button>
              <button type="button" class="icon-btn danger" data-del-case="${M(i.id)}" title="刪除（可復原）" aria-label="刪除">✕</button>
            </div>
          </div>
        </div>`;
        })
        .join("");
    }
    openSideDialog() {
      var n;
      const e = this.getSelectedCase();
      if (!e || e.type !== "beam" || !e.sideForm) return;
      const s = It(e, this.project.settings);
      this.dialogHost.innerHTML = `
      <dialog class="app-dialog side-dialog" id="side-dialog" aria-labelledby="side-title">
        <div class="dialog-inner">
          <div class="dialog-head">
            <h2 id="side-title">樑側模設計 — ${M(e.title)}</h2>
            <button type="button" class="icon-btn" data-close aria-label="關閉">✕</button>
          </div>
          <div class="dialog-body" id="side-body">${Xs(e, s, this.project.settings, this.openMat)}</div>
          <div class="dialog-foot">
            <button type="button" class="btn btn-danger-outline" id="side-disable">不計算側模</button>
            <button type="button" class="btn btn-primary" data-close>完成</button>
          </div>
        </div>
      </dialog>`;
      const o = document.getElementById("side-dialog");
      (this.bindSideDialogBody(),
        o
          .querySelectorAll("[data-close]")
          .forEach((a) => a.addEventListener("click", () => o.close())),
        (n = document.getElementById("side-disable")) == null ||
          n.addEventListener("click", () => {
            (this.pushHistory(),
              (e.sideForm.enabled = !1),
              this.saveToStorage(),
              o.close());
          }),
        o.addEventListener("close", () => {
          ((this.dialogHost.innerHTML = ""), this.renderFull(!0));
        }),
        typeof o.showModal == "function"
          ? o.showModal()
          : o.setAttribute("open", ""));
    }
    bindSideDialogBody() {
      const e = document.getElementById("side-body"),
        s = this.getSelectedCase();
      if (!e || !s || s.type !== "beam") return;
      const o = () => {
        const i = It(s, this.project.settings),
          r = e.scrollTop;
        ((e.innerHTML = Xs(s, i, this.project.settings, this.openMat)),
          (e.scrollTop = r),
          this.bindSideDialogBody(),
          this.refreshDynamicPanels());
      };
      (this.bindFieldInputs(
        e,
        s,
        () => {
          (this.refreshDynamicPanels(), this.refreshSideLive());
        },
        o,
      ),
        Ie(s, It(s, this.project.settings), e));
      const n = document.getElementById("side-waler-toggle");
      n == null ||
        n.addEventListener("change", () => {
          s.sideForm &&
            (this.pushHistory(),
            (s.sideForm.useWaler = n.checked),
            this.saveToStorage(),
            o());
        });
      const a = document.getElementById("side-check-waler-toggle");
      a == null ||
        a.addEventListener("change", () => {
          s.sideForm &&
            (this.pushHistory(),
            (s.sideForm.checkWaler = a.checked),
            a.checked &&
              !s.sideForm.walerTieSpacing &&
              (s.sideForm.walerTieSpacing = 50),
            this.saveToStorage(),
            o());
        });
    }
    refreshSideLive() {
      const e = document.getElementById("side-live"),
        s = document.getElementById("side-body"),
        o = this.getSelectedCase();
      if (!e || !o || o.type !== "beam") return;
      const n = It(o, this.project.settings);
      ((e.innerHTML = Us(o, n, this.project.settings)), s && Ie(o, n, s));
    }
    setListDrawer(e) {
      var s;
      (document.body.classList.toggle("list-drawer-open", e),
        e &&
          ((s = this.root.querySelector(
            ".pane-list .case-item.active, .pane-list .case-item",
          )) == null ||
            s.focus()));
    }
    refreshDynamicPanels() {
      var d;
      if (this.mode !== "editor") return;
      const e = this.computeAllResults(),
        s = e.filter((p) => p.allOk).length,
        o = e.length > 0 && s === e.length,
        n = e.length - s,
        a = document.getElementById("ribbon-stats");
      (a && (a.innerHTML = this.renderRibbonStatsHtml(e.length, s, o)),
        this.refreshCaseList(e));
      const i = document.getElementById("tab-badge-list");
      i &&
        ((i.textContent = n ? `${n} NG` : String(e.length)),
        i.classList.toggle("ng", n > 0));
      const r = this.getSelectedCase(),
        c = document.getElementById("result-pane");
      if (c && r) {
        const p =
            (d = e.find((m) => m.caseId === r.id)) != null
              ? d
              : It(r, this.project.settings),
          h = c.querySelector(".result-body"),
          g = h ? h.scrollTop : 0;
        c.innerHTML = qs({
          c: r,
          res: p,
          settings: this.project.settings,
          diagramMode: this.diagramMode,
          showFormulas: this.showFormulas,
          showWarnings: this.showWarnings,
          ratioTracker: this.ratioTracker,
        });
        const b = c.querySelector(".result-body");
        (b && (b.scrollTop = g), this.bindResultPaneEvents());
        const u = document.getElementById("mobile-verdict");
        (u && ((u.innerHTML = Zs(p)), this.bindTabJump(u)), Ie(r, p));
        const f = document.getElementById("tab-badge-result");
        f &&
          ((f.textContent = `${Math.round(p.maxRatio * 100)}%`),
          f.classList.toggle("ng", !p.allOk));
      }
    }
    gotoStep(e) {
      var a;
      const s = document.getElementById("editor-pane"),
        o =
          (a =
            s == null
              ? void 0
              : s.querySelector(`[data-step-section="${e}"]`)) != null
            ? a
            : s == null
              ? void 0
              : s.querySelector("[data-step-section]");
      if (!o) return;
      (window.matchMedia(Le).matches && this.switchTab("edit"),
        o.scrollIntoView({ behavior: "smooth", block: "start" }),
        o.classList.remove("flash"),
        o.offsetWidth,
        o.classList.add("flash"));
      const n = o.querySelector('input[type="number"]');
      window.setTimeout(
        () => (n == null ? void 0 : n.focus({ preventScroll: !0 })),
        350,
      );
    }
    mount3D() {
      const e = document.getElementById("view3d-host"),
        s = this.getSelectedCase();
      if (!e || !s) return;
      this.viewer || (this.viewer = new Bo());
      const o = It(s, this.project.settings);
      (this.viewer.setScene(
        Uo(s, o),
        `${s.id}:${s.type}`,
        Xt(`${s.title}_3D示意圖`, "3D示意圖"),
      ),
        this.viewer.attach(e));
    }
    refreshCaseList(e) {
      const s = document.getElementById("filter-chips");
      s && (s.innerHTML = this.renderFilterChipsHtml(e));
      const o = document.getElementById("case-list");
      if (o) {
        const n = o.scrollTop;
        ((o.innerHTML = this.renderCaseListHtml(e)), (o.scrollTop = n));
      }
      this.bindCaseListEvents();
    }
    stepCase(e) {
      var i;
      const s = this.computeAllResults();
      let o = this.visibleCaseIndexes(s).map((r) => this.project.cases[r].id);
      if ((o.length || (o = this.project.cases.map((r) => r.id)), !o.length))
        return;
      const n = this.selectedCaseId ? o.indexOf(this.selectedCaseId) : -1,
        a = n === -1 ? (e > 0 ? 0 : o.length - 1) : n + e;
      a < 0 ||
        a >= o.length ||
        (this.selectCase(o[a]),
        (i = this.root.querySelector(
          `[data-select-case="${CSS.escape(o[a])}"]`,
        )) == null || i.scrollIntoView({ block: "nearest" }));
    }
    jumpToStep(e) {
      var r, c;
      const s = window.matchMedia(Le).matches;
      s && this.mobileTab !== "result" && this.switchTab("result");
      const o = document.getElementById(`step-card-${e}`);
      if (!o) return;
      const n = this.root.querySelector(".result-body"),
        a = this.root.querySelector(".step-nav"),
        i = a ? a.offsetHeight + 8 : 8;
      if (!s && n && n.scrollHeight > n.clientHeight) {
        const d =
          n.scrollTop +
          o.getBoundingClientRect().top -
          n.getBoundingClientRect().top -
          i;
        n.scrollTo({ top: d, behavior: "smooth" });
      } else {
        const d =
          (c =
            (r = this.root.querySelector(".app-topbar")) == null
              ? void 0
              : r.offsetHeight) != null
            ? c
            : 0;
        window.scrollTo({
          top: window.scrollY + o.getBoundingClientRect().top - d - i,
          behavior: "smooth",
        });
      }
      (o.classList.remove("flash"), o.offsetWidth, o.classList.add("flash"));
    }
    selectCase(e) {
      (document.body.classList.remove("list-drawer-open"),
        (this.selectedCaseId = e),
        this.highlightPaths.clear(),
        (this.mobileTab = "edit"),
        this.renderFull(!window.matchMedia(Le).matches));
      const s = this.root.querySelector(".editor-body");
      s && (s.scrollTop = 0);
      const o = this.root.querySelector(".result-body");
      o && (o.scrollTop = 0);
    }
    getExportPlan() {
      return (
        this.project.exportPlan || (this.project.exportPlan = we()),
        this.project.exportPlan
      );
    }
    updateExportPlan(e) {
      (this.pushHistory(),
        e(this.getExportPlan()),
        this.saveToStorage(),
        this.renderFull(!0));
    }
    async exportWordDocx(e) {
      var o;
      const s = (o = e == null ? void 0 : e.textContent) != null ? o : "";
      e && ((e.disabled = !0), (e.textContent = "⏳ 產生 Word 中…"));
      try {
        const n = this.computeAllResults(),
          a = se(this.project, n),
          i = await Yo(a.project, a.results, {
            compress: !0,
            cover: a.plan.cover,
            basis: a.plan.basis,
            toc: a.plan.toc,
            startPage: a.plan.startPage,
          });
        (Qo(
          `${Xt(this.project.settings.projectName, "模板支撐計算書")}_正式計算書.docx`,
          i,
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ),
          this.showToast("已匯出可編輯 Word 計算書 (.docx)", "ok"));
      } catch {
        this.showToast("Word 匯出失敗，請再試一次", "error");
      } finally {
        e && ((e.disabled = !1), (e.textContent = s));
      }
    }
    bindGlobalEvents() {
      (document.addEventListener("keydown", (e) => {
        var a;
        const o = !!e.target.closest(
          "input, textarea, select, [contenteditable]",
        );
        if (this.mode !== "editor" || document.querySelector("dialog[open]"))
          return;
        const n = e.key.toLowerCase();
        if ((e.ctrlKey || e.metaKey) && n === "s") {
          (e.preventDefault(),
            e.shiftKey
              ? (a = document.getElementById("btn-export-json")) == null ||
                a.click()
              : (this.saveToStorage(),
                this.showToast(
                  "已自動儲存於本機瀏覽器（Ctrl+Shift+S 可匯出 JSON 專案檔）",
                  "info",
                )));
          return;
        }
        if ((e.ctrlKey || e.metaKey) && n === "b" && !o) {
          (e.preventDefault(), ls(this.dialogHost, this.dialogCallbacks));
          return;
        }
        if (
          e.key === "Escape" &&
          document.body.classList.contains("list-drawer-open")
        ) {
          this.setListDrawer(!1);
          return;
        }
        if (e.key === "?" && !o) {
          (e.preventDefault(), Qs(this.dialogHost));
          return;
        }
        if ((e.ctrlKey || e.metaKey) && !e.shiftKey && n === "z") {
          if (o) return;
          (e.preventDefault(), this.undo());
        } else if (
          (e.ctrlKey || e.metaKey) &&
          (n === "y" || (e.shiftKey && n === "z"))
        ) {
          if (o) return;
          (e.preventDefault(), this.redo());
        } else
          e.altKey &&
            (e.key === "ArrowDown" || e.key === "ArrowUp") &&
            (e.preventDefault(), this.stepCase(e.key === "ArrowDown" ? 1 : -1));
      }),
        document.addEventListener("click", (e) => {
          const s = document.getElementById("project-menu");
          s != null && s.open && !s.contains(e.target) && (s.open = !1);
        }),
        window.addEventListener("resize", () => {
          (this.measureTopbar(), this.fitReportPreview());
        }));
    }
    switchTab(e) {
      this.mobileTab = e;
      const s = this.root.querySelector(".workbench");
      (s && (s.dataset.tab = e),
        this.root
          .querySelectorAll(".mobile-tabs [data-tab]")
          .forEach((o) => o.classList.toggle("active", o.dataset.tab === e)),
        window.matchMedia(Le).matches && window.scrollTo({ top: 0 }));
    }
    bindTabJump(e) {
      e.querySelectorAll("[data-tab-jump]").forEach((s) =>
        s.addEventListener("click", () => this.switchTab(s.dataset.tabJump)),
      );
    }
    bindTopbarEvents() {
      var o, n, a, i, r, c, d, p, h, g, b, u, f;
      (this.root.querySelectorAll("[data-shear]").forEach((m) => {
        m.addEventListener("click", () => {
          const $ = m.dataset.shear;
          this.project.settings.shearFormula !== $ &&
            (this.pushHistory(),
            (this.project.settings.shearFormula = $),
            this.saveToStorage(),
            this.syncTopbarState(),
            this.refreshDynamicPanels(),
            this.showToast(
              `剪應力改採 ${$ === "average" ? "fv = V/A" : "fv = 1.5V/A"}，已重新計算`,
              "info",
            ));
        });
      }),
        (o = document.getElementById("btn-undo")) == null ||
          o.addEventListener("click", () => this.undo()),
        (n = document.getElementById("btn-redo")) == null ||
          n.addEventListener("click", () => this.redo()),
        (a = document.getElementById("btn-batch-tools")) == null ||
          a.addEventListener("click", () =>
            ls(this.dialogHost, this.dialogCallbacks),
          ),
        (i = document.getElementById("btn-settings")) == null ||
          i.addEventListener("click", () =>
            rs(this.dialogHost, this.dialogCallbacks),
          ),
        (r = document.getElementById("btn-shortcuts")) == null ||
          r.addEventListener("click", () => Qs(this.dialogHost)));
      const e = () => {
        const m = document.getElementById("project-menu");
        m && (m.open = !1);
      };
      ((c = document.getElementById("btn-custom-mats")) == null ||
        c.addEventListener("click", () => {
          (e(), to(this.dialogHost, this.dialogCallbacks));
        }),
        (d = document.getElementById("btn-demo")) == null ||
          d.addEventListener("click", () => {
            var m, $;
            (e(),
              this.confirmReplace("載入示範專案") &&
                (this.pushHistory(),
                (this.project = ys()),
                (this.selectedCaseId =
                  ($ = (m = this.project.cases[0]) == null ? void 0 : m.id) !=
                  null
                    ? $
                    : null),
                this.saveToStorage(),
                (this.mode = "editor"),
                this.renderFull(),
                this.showToast("已載入楓溪段示範專案（9 筆案例）", "ok", !0)));
          }),
        (p = document.getElementById("btn-blank")) == null ||
          p.addEventListener("click", () => {
            (e(),
              this.confirmReplace("新建空白專案") &&
                (this.pushHistory(),
                (this.project = ho()),
                (this.selectedCaseId = null),
                (this.mobileTab = "list"),
                this.saveToStorage(),
                (this.mode = "editor"),
                this.renderFull(),
                this.showToast("已建立空白專案", "ok", !0)));
          }),
        (h = document.getElementById("btn-export-json")) == null ||
          h.addEventListener("click", () => {
            (e(),
              ye(
                `${Xt(this.project.settings.projectName, "模板計算專案")}_專案檔.json`,
                JSON.stringify(this.project, null, 2),
                "application/json;charset=utf-8",
              ));
          }));
      const s = document.getElementById("input-import-json");
      ((g = document.getElementById("btn-import-json")) == null ||
        g.addEventListener("click", () => {
          (e(), s == null || s.click());
        }),
        s == null ||
          s.addEventListener("change", () => {
            var v;
            const m = (v = s.files) == null ? void 0 : v[0];
            if (!m) return;
            const $ = new FileReader();
            (($.onload = () => {
              var w, L;
              let y = null;
              try {
                y = As(JSON.parse(String($.result)));
              } catch {
                y = null;
              }
              if (((s.value = ""), !y)) {
                this.showToast(
                  "匯入失敗：檔案不是本工具匯出的 JSON 專案檔",
                  "error",
                );
                return;
              }
              this.confirmReplace("匯入專案檔") &&
                (this.pushHistory(),
                (this.project = y),
                (this.selectedCaseId =
                  (L = (w = y.cases[0]) == null ? void 0 : w.id) != null
                    ? L
                    : null),
                this.saveToStorage(),
                (this.mode = "editor"),
                this.renderFull(),
                this.showToast(
                  `已匯入「${y.settings.projectName}」（${y.cases.length} 項）`,
                  "ok",
                  !0,
                ));
            }),
              $.readAsText(m, "utf-8"));
          }),
        (b = document.getElementById("btn-export-docx")) == null ||
          b.addEventListener("click", () => {
            (e(), this.exportWordDocx());
          }),
        (u = document.getElementById("btn-export-csv")) == null ||
          u.addEventListener("click", () => {
            e();
            const m = this.computeAllResults(),
              $ = se(this.project, m);
            ye(
              `${Xt(this.project.settings.projectName, "模板計算")}_檢核彙整表.csv`,
              Ts($.project, $.results, $.plan.startPage),
              "text/csv;charset=utf-8",
            );
          }),
        (f = document.getElementById("btn-toggle-mode")) == null ||
          f.addEventListener("click", () => {
            ((this.mode = this.mode === "editor" ? "report" : "editor"),
              this.hideToast(),
              this.renderFull(),
              window.scrollTo({ top: 0 }));
          }));
    }
    bindEditorEvents() {
      var o, n, a, i;
      (this.root.querySelectorAll("[data-setting]").forEach((r) => {
        (r.addEventListener(
          "focus",
          () => (this.pendingSnapshot = this.snapshot()),
        ),
          r.addEventListener("input", () => {
            this.pendingSnapshot &&
              (this.pushHistory(this.pendingSnapshot),
              (this.pendingSnapshot = null));
            const c = r.dataset.setting;
            ((this.project.settings[c] = r.value), this.saveToStorage());
          }));
      }),
        (o = document.getElementById("load-chip")) == null ||
          o.addEventListener("click", () =>
            rs(this.dialogHost, this.dialogCallbacks),
          ),
        (n = document.getElementById("btn-list-batch")) == null ||
          n.addEventListener("click", () =>
            ls(this.dialogHost, this.dialogCallbacks),
          ),
        (a = document.getElementById("btn-list-drawer")) == null ||
          a.addEventListener("click", () => this.setListDrawer(!0)),
        (i = document.getElementById("drawer-scrim")) == null ||
          i.addEventListener("click", () => this.setListDrawer(!1)),
        this.root
          .querySelectorAll(".mobile-tabs [data-tab]")
          .forEach((r) =>
            r.addEventListener("click", () => this.switchTab(r.dataset.tab)),
          ),
        this.bindTabJump(this.root),
        this.root.querySelectorAll("[data-add]").forEach((r) => {
          r.addEventListener("click", () => {
            this.pushHistory();
            const c = vs(r.dataset.add);
            (this.project.cases.push(c),
              (this.selectedCaseId = c.id),
              (this.mobileTab = "edit"),
              this.saveToStorage(),
              this.renderFull(),
              this.showToast(`已新增「${c.title}」`, "ok", !0));
          });
        }));
      const e = document.getElementById("case-search");
      (e == null ||
        e.addEventListener("input", () => {
          ((this.listQuery = e.value),
            this.refreshCaseList(this.computeAllResults()));
        }),
        e == null ||
          e.addEventListener("keydown", (r) => {
            r.key === "Escape" &&
              e.value &&
              ((e.value = ""),
              (this.listQuery = ""),
              this.refreshCaseList(this.computeAllResults()));
          }),
        this.bindCaseListEvents(),
        this.bindFormEvents(),
        this.bindResultPaneEvents());
      const s = this.getSelectedCase();
      s && Ie(s, It(s, this.project.settings));
    }
    bindCaseListEvents() {
      (this.root.querySelectorAll("[data-filter]").forEach((s) =>
        s.addEventListener("click", () => {
          const o = s.dataset.filter;
          ((this.ngOnly = o === "ng"),
            (this.listFilter = o),
            this.refreshCaseList(this.computeAllResults()));
        }),
      ),
        this.root.querySelectorAll("[data-clear-filter]").forEach((s) =>
          s.addEventListener("click", () => {
            ((this.ngOnly = !1),
              (this.listFilter = "all"),
              (this.listQuery = ""));
            const o = document.getElementById("case-search");
            (o && (o.value = ""),
              this.refreshCaseList(this.computeAllResults()));
          }),
        ),
        this.root.querySelectorAll("[data-select-case]").forEach((s) => {
          (s.addEventListener("click", (o) => {
            var n;
            o.target.closest("button") ||
              this.selectCase((n = s.dataset.selectCase) != null ? n : null);
          }),
            s.addEventListener("keydown", (o) => {
              var n;
              if (!o.target.closest("button")) {
                if (o.key === "Enter" || o.key === " ")
                  (o.preventDefault(),
                    this.selectCase(
                      (n = s.dataset.selectCase) != null ? n : null,
                    ));
                else if (o.key === "ArrowDown" || o.key === "ArrowUp") {
                  o.preventDefault();
                  const a =
                    o.key === "ArrowDown"
                      ? s.nextElementSibling
                      : s.previousElementSibling;
                  a == null || a.focus();
                }
              }
            }));
        }),
        this.root.querySelectorAll("[data-del-case]").forEach((s) => {
          s.addEventListener("click", () => {
            var i, r;
            const o = s.dataset.delCase,
              n = this.project.cases.find((c) => c.id === o);
            if (!n) return;
            this.pushHistory();
            const a = this.project.cases.indexOf(n);
            (this.project.cases.splice(a, 1),
              this.selectedCaseId === o &&
                (this.selectedCaseId =
                  (r =
                    (i =
                      this.project.cases[
                        Math.min(a, this.project.cases.length - 1)
                      ]) == null
                      ? void 0
                      : i.id) != null
                    ? r
                    : null),
              this.saveToStorage(),
              this.renderFull(!0),
              this.showToast(`已刪除「${n.title}」`, "info", !0));
          });
        }),
        this.root.querySelectorAll("[data-dup-case]").forEach((s) => {
          s.addEventListener("click", () => {
            const o = s.dataset.dupCase,
              n = this.project.cases.findIndex((i) => i.id === o);
            if (n === -1) return;
            this.pushHistory();
            const a = JSON.parse(JSON.stringify(this.project.cases[n]));
            ((a.id = Ht(a.type)),
              (a.title = `${a.title} (複製)`),
              this.project.cases.splice(n + 1, 0, a),
              (this.selectedCaseId = a.id),
              this.saveToStorage(),
              this.renderFull(!0),
              this.showToast("已複製項目，可直接修改參數", "ok", !0));
          });
        }));
      const e = (s, o) => {
        var i;
        const n = this.project.cases.findIndex((r) => r.id === s),
          a = n + o;
        n < 0 ||
          a < 0 ||
          a >= this.project.cases.length ||
          (this.pushHistory(),
          ([this.project.cases[a], this.project.cases[n]] = [
            this.project.cases[n],
            this.project.cases[a],
          ]),
          this.saveToStorage(),
          this.renderFull(!0),
          (i = this.root.querySelector(
            `[data-${o < 0 ? "move-up" : "move-down"}="${CSS.escape(s != null ? s : "")}"]`,
          )) == null || i.focus());
      };
      (this.root
        .querySelectorAll("[data-move-up]")
        .forEach((s) =>
          s.addEventListener("click", () => e(s.dataset.moveUp, -1)),
        ),
        this.root
          .querySelectorAll("[data-move-down]")
          .forEach((s) =>
            s.addEventListener("click", () => e(s.dataset.moveDown, 1)),
          ),
        Ks({
          container: document.getElementById("case-list"),
          itemSelector: ".case-item",
          handleSelector: ".case-drag-handle",
          keyAttr: "data-select-case",
          onOrderChange: (s) => {
            const o = new Map(this.project.cases.map((a) => [a.id, a])),
              n = s.map((a) => o.get(a)).filter((a) => !!a);
            n.length === this.project.cases.length &&
              (this.pushHistory(),
              (this.project.cases = n),
              this.saveToStorage(),
              this.renderFull(!0),
              this.showToast("已調整計算項目順序", "ok", !0));
          },
          onKeyboardMove: (s, o) => e(s, o),
        }));
    }
    bindFieldInputs(e, s, o, n) {
      (e.querySelectorAll("[data-field]").forEach((a) => {
        const i = a.tagName === "SELECT";
        (a.addEventListener(
          "focus",
          () => (this.pendingSnapshot = this.snapshot()),
        ),
          a.addEventListener(i ? "change" : "input", () => {
            var p;
            const r = a.dataset.field,
              c =
                (p = a.dataset.type) != null
                  ? p
                  : a.getAttribute("type") === "text"
                    ? "text"
                    : "number";
            let d;
            if (c === "text")
              d =
                i && (a.value === "true" || a.value === "false")
                  ? a.value === "true"
                  : a.value;
            else if (i) d = Number(a.value);
            else if (((d = is(a)), d === null)) return;
            (this.pendingSnapshot &&
              (this.pushHistory(this.pendingSnapshot),
              (this.pendingSnapshot = null)),
              a.classList.remove("just-changed"),
              Gt(s, r, d),
              this.saveToStorage(),
              o());
          }),
          i ||
            a.addEventListener("blur", () => {
              var r;
              if (
                (r = a.closest(".field")) != null &&
                r.classList.contains("has-error")
              ) {
                const c = Mt(s, a.dataset.field);
                ((a.value = String(c != null ? c : "")), is(a));
              }
            }));
      }),
        e.querySelectorAll("[data-preset-kind]").forEach((a) => {
          a.addEventListener("change", () => {
            var p;
            const i = a.dataset.presetKind,
              r = a.dataset.presetTarget,
              c = a.value;
            if (!c) return;
            if (i === "frame" && s.type === "frame") {
              const h = Be(c);
              (this.pushHistory(),
                (s.presetId = h.presetId),
                (s.frameL2 = h.frameL2),
                (s.unbracedLength = h.unbracedLength),
                (s.pipeOuterDia = h.pipeOuterDia),
                (s.pipeThickness = h.pipeThickness),
                (s.E = h.E),
                (s.Fy = h.Fy),
                (s.K = h.K),
                (s.layerSelfWeight = h.layerSelfWeight),
                this.saveToStorage(),
                n());
              return;
            }
            let d = null;
            if (i === "plywood") d = Pt(c);
            else if (i === "member") {
              const h = Mt(s, r),
                g = at(c);
              ((g.count = (p = h == null ? void 0 : h.count) != null ? p : 1),
                (d = g));
            } else i === "prop" ? (d = ce(c)) : i === "tie" && (d = qt(c));
            d && (this.pushHistory(), Gt(s, r, d), this.saveToStorage(), n());
          });
        }),
        e.querySelectorAll("[data-save-preset]").forEach((a) => {
          a.addEventListener("click", () => {
            const i = a.dataset.savePreset,
              r = a.dataset.savePath;
            hn(this.dialogHost, s, i, r, this.dialogCallbacks);
          });
        }));
    }
    bindFormEvents() {
      var a, i, r;
      const e = this.getSelectedCase();
      if (!e) return;
      const s = document.getElementById("editor-pane");
      if (!s) return;
      (this.highlightPaths.size &&
        (this.highlightPaths.forEach((c) => {
          const d = s.querySelector(`[data-field="${c}"]`);
          d == null || d.classList.add("just-changed");
          const p = d == null ? void 0 : d.closest("details");
          p && (p.open = !0);
        }),
        this.highlightPaths.clear()),
        s
          .querySelectorAll("[data-step-case]")
          .forEach((c) =>
            c.addEventListener("click", () =>
              this.stepCase(Number(c.dataset.stepCase)),
            ),
          ),
        s.querySelectorAll("[data-jump-step]").forEach((c) =>
          c.addEventListener("click", (d) => {
            (d.preventDefault(), this.jumpToStep(Number(c.dataset.jumpStep)));
          }),
        ),
        s.querySelectorAll("details[data-mat]").forEach((c) =>
          c.addEventListener("toggle", () => {
            const d = c.dataset.mat;
            c.open ? this.openMat.add(d) : this.openMat.delete(d);
          }),
        ),
        this.bindFieldInputs(
          s,
          e,
          () => this.refreshDynamicPanels(),
          () => this.renderFull(!0),
        ));
      const o = document.getElementById("secondary-toggle");
      o == null ||
        o.addEventListener("change", () => {
          e.type === "slab" &&
            (this.pushHistory(),
            e.secondary || (e.secondary = $s()),
            (e.secondary.enabled = o.checked),
            this.saveToStorage(),
            this.renderFull(!0),
            this.showToast(
              o.checked
                ? "已增設次梁墊木層，角材改支承於次梁"
                : "已移除次梁墊木層",
              "ok",
              !0,
            ),
            o.checked && window.setTimeout(() => this.gotoStep(2), 50));
        });
      const n = document.getElementById("side-toggle");
      (n == null ||
        n.addEventListener("change", () => {
          e.type === "beam" &&
            (this.pushHistory(),
            e.sideForm || (e.sideForm = Re()),
            (e.sideForm.enabled = n.checked),
            this.saveToStorage(),
            this.renderFull(!0),
            n.checked && this.openSideDialog());
        }),
        (a = document.getElementById("btn-side-edit")) == null ||
          a.addEventListener("click", () => this.openSideDialog()),
        (i = document.getElementById("btn-auto-optimize")) == null ||
          i.addEventListener("click", () => {
            const c = this.project.cases.findIndex((g) => g.id === e.id);
            if (c === -1) return;
            const d = ss(
              e,
              this.project.settings,
              this.project.settings.targetMaxRatio,
            );
            if (!d.success) {
              this.showToast(d.summary, "error");
              return;
            }
            if (!d.changed) {
              this.showToast(`目前配置已是建議值。${d.summary}`, "info");
              return;
            }
            this.pushHistory();
            const p = as(e),
              h = as(d.optimizedCase);
            (Object.keys(h).forEach(
              (g) => p[g] !== h[g] && this.highlightPaths.add(g),
            ),
              (this.project.cases[c] = d.optimizedCase),
              this.saveToStorage(),
              this.renderFull(!0),
              this.showToast(`${d.summary}（已標示變更欄位）`, "ok", !0));
          }),
        (r = document.getElementById("btn-batch-optimize-open")) == null ||
          r.addEventListener("click", () =>
            mn(this.dialogHost, this.dialogCallbacks),
          ));
    }
    bindResultPaneEvents() {
      var s;
      this.root
        .querySelectorAll("#result-pane [data-jump-step]")
        .forEach((o) =>
          o.addEventListener("click", () =>
            this.jumpToStep(Number(o.dataset.jumpStep)),
          ),
        );
      const e = document.getElementById("warning-box");
      (e == null ||
        e.addEventListener("toggle", () => {
          ((this.showWarnings = e.open), this.saveUiPrefs());
        }),
        document.querySelectorAll("#result-pane [data-diagram]").forEach((o) =>
          o.addEventListener("click", () => {
            const n = o.dataset.diagram;
            n !== this.diagramMode &&
              ((this.diagramMode = n),
              this.saveUiPrefs(),
              this.refreshDynamicPanels());
          }),
        ),
        this.diagramMode === "3d" && this.mount3D(),
        document
          .querySelectorAll("#result-pane [data-goto-step]")
          .forEach((o) =>
            o.addEventListener("click", () =>
              this.gotoStep(Number(o.dataset.gotoStep)),
            ),
          ),
        (s = document.getElementById("btn-toggle-formula")) == null ||
          s.addEventListener("click", () => {
            ((this.showFormulas = !this.showFormulas), this.saveUiPrefs());
            const o = document.getElementById("result-pane");
            o == null ||
              o.classList.toggle("hide-formulas", !this.showFormulas);
            const n = document.getElementById("btn-toggle-formula");
            n &&
              ((n.textContent = this.showFormulas
                ? "隱藏計算式"
                : "顯示計算式"),
              n.setAttribute("aria-pressed", String(this.showFormulas)));
          }));
    }
    fitReportPreview() {
      var a, i;
      const e = document.getElementById("report-pages");
      if (!e) return;
      const s = 794,
        o =
          ((i = (a = e.parentElement) == null ? void 0 : a.clientWidth) != null
            ? i
            : window.innerWidth) - 16,
        n = o < s ? o / s : 1;
      e.style.zoom = n < 1 ? String(n) : "";
    }
    bindExportPanel(e) {
      const s = () =>
        xe(this.project, e, this.getExportPlan()).map((a) => a.key);
      (document.querySelectorAll(".xp-check").forEach((a) =>
        a.addEventListener("change", () =>
          this.updateExportPlan((i) => {
            const r = a.dataset.key;
            i.excluded = a.checked
              ? i.excluded.filter((c) => c !== r)
              : [...new Set([...i.excluded, r])];
          }),
        ),
      ),
        document.querySelectorAll("[data-xp-sec]").forEach((a) =>
          a.addEventListener("change", () =>
            this.updateExportPlan((i) => {
              i[a.dataset.xpSec] = a.checked;
            }),
          ),
        ));
      const o = document.getElementById("xp-start");
      o == null ||
        o.addEventListener("change", () => {
          const a = Math.floor(Number(o.value));
          if (!Number.isFinite(a) || a < 1) {
            o.value = String(this.getExportPlan().startPage);
            return;
          }
          this.updateExportPlan((i) => (i.startPage = a));
        });
      const n = (a, i) => {
        var p;
        const r = s(),
          c = r.indexOf(a),
          d = c + i;
        c < 0 ||
          d < 0 ||
          d >= r.length ||
          (([r[c], r[d]] = [r[d], r[c]]),
          this.updateExportPlan((h) => (h.order = r)),
          (p = document.querySelector(
            `[data-xp-${i < 0 ? "up" : "down"}="${CSS.escape(a)}"]`,
          )) == null || p.focus());
      };
      (document
        .querySelectorAll("[data-xp-up]")
        .forEach((a) =>
          a.addEventListener("click", () => n(a.dataset.xpUp, -1)),
        ),
        document
          .querySelectorAll("[data-xp-down]")
          .forEach((a) =>
            a.addEventListener("click", () => n(a.dataset.xpDown, 1)),
          ),
        document.querySelectorAll("[data-xp-act]").forEach((a) =>
          a.addEventListener("click", () => {
            const i = xe(this.project, e, this.getExportPlan()),
              r = a.dataset.xpAct;
            this.updateExportPlan((c) => {
              if (r === "all") c.excluded = [];
              else if (r === "none") c.excluded = i.map((d) => d.key);
              else if (r === "ng")
                c.excluded = i.filter((d) => d.allOk).map((d) => d.key);
              else if (r === "reset") ((c.order = []), (c.excluded = []));
              else if (r === "sides-first") {
                const d = i.filter((b) => b.isSide).map((b) => b.key),
                  p = i.filter((b) => !b.isSide).map((b) => b.key),
                  h = p.findIndex((b) => {
                    var u;
                    return (
                      ((u = i.find((f) => f.key === b)) == null
                        ? void 0
                        : u.type) === "beam"
                    );
                  }),
                  g = h < 0 ? p.length : h;
                c.order = [...p.slice(0, g), ...d, ...p.slice(g)];
              }
            });
          }),
        ),
        Ks({
          container: document.getElementById("xp-list"),
          itemSelector: ".xp-item",
          handleSelector: ".xp-handle",
          keyAttr: "data-key",
          onOrderChange: (a) => {
            (this.updateExportPlan((i) => (i.order = a)),
              this.showToast("已調整匯出順序，目錄頁碼已重新編排", "ok", !0));
          },
          onKeyboardMove: (a, i) => n(a, i),
        }));
    }
    bindReportEvents(e) {
      var n, a, i, r;
      this.fitReportPreview();
      const s = document.getElementById("report-pages");
      (s &&
        (ve(s),
        (n = document.fonts) == null ||
          n.ready.then(() => ve(s)).catch(() => {})),
        this.bindExportPanel(e),
        (a = document.getElementById("btn-print-pdf")) == null ||
          a.addEventListener("click", () => {
            const c = document.getElementById("report-pages"),
              d = c ? c.style.zoom : "";
            (c && (c.style.zoom = ""),
              c && ve(c),
              window.print(),
              c && (c.style.zoom = d));
          }));
      const o = document.getElementById("btn-download-docx");
      (o == null ||
        o.addEventListener("click", () => void this.exportWordDocx(o)),
        (i = document.getElementById("btn-download-html")) == null ||
          i.addEventListener("click", () => {
            const c = se(this.project, e),
              d = So(c.project, c.results, {
                cover: c.plan.cover,
                basis: c.plan.basis,
                toc: c.plan.toc,
                startPage: c.plan.startPage,
              });
            ye(
              `${Xt(this.project.settings.projectName, "模板支撐計算書")}_正式計算書.html`,
              d,
              "text/html;charset=utf-8",
            );
          }),
        (r = document.getElementById("btn-report-csv")) == null ||
          r.addEventListener("click", () => {
            const c = se(this.project, e);
            ye(
              `${Xt(this.project.settings.projectName, "模板支撐計算書")}_檢核彙整表.csv`,
              Ts(c.project, c.results, c.plan.startPage),
              "text/csv;charset=utf-8",
            );
          }));
    }
  }
  function oo() {
    const t = document.getElementById("app");
    if (t)
      try {
        new bn(t);
      } catch (e) {
        const s = e instanceof Error ? e.message : String(e);
        t.innerHTML = `<div style="max-width:560px;margin:48px auto;padding:24px;border:1px solid #fca5a5;background:#fef2f2;border-radius:10px;font-family:sans-serif;color:#7f1d1d;">
      <h2 style="margin:0 0 8px;">系統啟動發生異常</h2>
      <p style="margin:0 0 8px;">請使用最新版 Chrome、Edge、Safari 或 Firefox 開啟此檔案。</p>
      <pre style="white-space:pre-wrap;font-size:12px;background:#fff;padding:10px;border-radius:6px;border:1px solid #fecaca;">${s}</pre>
    </div>`;
      }
  }
  document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", oo)
    : oo();
})();
