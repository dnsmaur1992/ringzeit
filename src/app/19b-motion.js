  /* ============ Motion (Teil 89, 08.12.2026, Betreiber: „echte flüssige Bewegung“, Kombinationen als Animation) ============
     The exercise sketches no longer cross-fade two pictures: the joints move smoothly from pose a to pose b and back (the
     two static layers stay as the picture without motion – reduced motion, no script, the first paint). A combination
     (kickboxing and boxing) is shown by a figure in the fighting stance, technique by technique in slow motion, the
     technique of the moment named below and marked in the chips. One loop (requestAnimationFrame, about 30 frames a
     second) draws every moving picture that is on the screen; nothing runs when there is none. */
  const MV_PTS = ["h", "s", "p", "w", "W", "f", "F"],
    MV_HINT = ["ea", "EA", "ka", "KA"];
  /* a pose with every key filled in (W/F fall back on w/f, the hints on their defaults – as skFigure draws it) */
  function mvFull(q) {
    return {
      ...q,
      W: q.W || q.w,
      F: q.F || q.f,
      ea: q.ea || [0, 1],
      EA: q.EA || q.ea || [0, 1],
      ka: q.ka || [1, 0],
      KA: q.KA || q.ka || [1, 0],
    };
  }
  const mvMix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  function mvLerp(a0, b0, u) {
    const a = mvFull(a0),
      b = mvFull(b0),
      o = { ...a };
    for (const k of MV_PTS) if (a[k] && b[k]) o[k] = mvMix(a[k], b[k], u);
    for (const k of MV_HINT) o[k] = mvMix(a[k], b[k], u);
    return o;
  }
  /* equipment moves along when both pictures hold the same things (a dumbbell from the floor to the chest …) */
  function mvProps(pa, pb, u) {
    const mix = (x, y) => {
      if (typeof x === "number" && typeof y === "number") return x + (y - x) * u;
      if (Array.isArray(x) && Array.isArray(y) && x.length === y.length) return x.map((v, i) => mix(v, y[i]));
      return u < 0.5 ? x : y;
    };
    if (!pa || !pb) return u < 0.5 ? pa : pb;
    if (pa.length !== pb.length || pa.some((x, i) => x[0] !== pb[i][0])) return u < 0.5 ? pa : pb;
    return pa.map((x, i) => mix(x, pb[i]));
  }
  const mvEase = (x) => x * x * (3 - 2 * x);
  /* exercise: hold a, move, hold b, move back (as the cross-fade did) */
  function mvPhase(x) {
    if (x < 0.3) return 0;
    if (x < 0.5) return mvEase((x - 0.3) / 0.2);
    if (x < 0.8) return 1;
    return 1 - mvEase((x - 0.8) / 0.2);
  }
  function mvLayer(q, props, mate = "", gl = false) {
    return `${(props || [])
      .filter((x) => !SK_FRONT.has(x[0]))
      .map(skProp)
      .join("")}${mate}${skFigure(q, null, null, gl)}${(props || [])
      .filter((x) => SK_FRONT.has(x[0]))
      .map(skProp)
      .join("")}`;
  }

  /* ---- combinations: the fighting stance (orthodox, facing right – the lead side is the far, grey side) ---- */
  const CB_G = {
    h: [126, 44],
    s: [120, 66],
    p: [115, 100],
    w: [131, 52],
    W: [142, 55],
    f: [95, 148],
    F: [139, 148],
    ea: [-0.4, 1],
    EA: [-0.2, 1],
    ka: [1, 0],
    KA: [1, 0],
  };
  const cbShift = (q, dx, dy) => {
    const o = { ...q };
    for (const k of MV_PTS) if (o[k]) o[k] = [o[k][0] + dx, o[k][1] + dy];
    return o;
  };
  /* the frames of one technique: [{q: what changes against the stance, d: seconds to get there, hold, hop}] – side L = lead
     (far hand W / far foot F), R = rear (near hand w / near foot f) */
  function cbFrames(x, side) {
    const L = side === "L",
      H = L ? "W" : "w",
      E = L ? "EA" : "ea",
      Ft = L ? "F" : "f",
      K = L ? "KA" : "ka",
      Hother = L ? "w" : "W",
      guardOther = L ? CB_G.w : [136, 52];
    const o = (q) => q;
    switch (x) {
      case "jab":
      case "cross": {
        const rear = !L;
        return [{ q: o({ [H]: [rear ? 166 : 163, rear ? 60 : 58], [Hother]: guardOther, [E]: [0, 1], s: [rear ? 128 : 123, 67], h: [rear ? 135 : 129, rear ? 46 : 45], p: [rear ? 117 : 115, 100], f: rear ? [99, 147] : CB_G.f }), d: 0.34, hold: 0.2 }];
      }
      case "jabb":
      case "crossb": {
        const rear = !L;
        return [{ q: o({ [H]: [rear ? 163 : 160, 84], [Hother]: guardOther, [E]: [0, 1], s: [rear ? 127 : 123, 75], h: [rear ? 134 : 130, 54], p: [116, 106], f: rear ? [99, 147] : CB_G.f }), d: 0.36, hold: 0.2 }];
      }
      case "hook":
        return [{ q: { [H]: [151, 54], [E]: [0, -1], [Hother]: guardOther, s: [L ? 121 : 126, 67], h: [L ? 126 : 131, 45] }, d: 0.3, hold: 0.2 }];
      case "hookb":
        return [{ q: { [H]: [149, 86], [E]: [0.2, 1], [Hother]: guardOther, s: [L ? 121 : 125, 75], h: [L ? 127 : 131, 54], p: [115, 106] }, d: 0.32, hold: 0.2 }];
      case "upper":
        return [
          { q: { [H]: [133, 88], [E]: [0, 1], s: [119, 74], h: [125, 52], p: [115, 105] }, d: 0.22 },
          { q: { [H]: [151, 46], [E]: [0, 1], [Hother]: guardOther, s: [L ? 122 : 125, 65], h: [L ? 128 : 131, 43], p: [115, 99] }, d: 0.26, hold: 0.18 },
        ];
      case "front":
      case "swfront": {
        const sw = x === "swfront";
        const pre = sw ? [{ q: { f: [139, 148], F: [97, 148] }, d: 0.22, hop: 5 }] : [];
        const leg = sw ? "F" : Ft,
          kn = sw ? "KA" : K;
        return [
          ...pre,
          { q: { ...(sw ? { f: [139, 148] } : {}), [leg]: [146, 116], [kn]: [1, -1], s: [116, 66], h: [119, 44] }, d: 0.26 },
          { q: { ...(sw ? { f: [139, 148] } : {}), [leg]: [169, 98], [kn]: [1, -0.4], s: [112, 67], h: [113, 46] }, d: 0.2, hold: 0.18 },
        ];
      }
      case "round":
      case "roundh":
      case "brazil": {
        const hi = x !== "round",
          br = x === "brazil";
        return [
          { q: { [Ft]: br ? [128, 78] : hi ? [134, 96] : [138, 112], [K]: [1, -1], s: [110, 67], h: [107, 46] }, d: 0.28 },
          { q: { [Ft]: hi ? [160, 52] : [170, 92], [K]: [1, br ? 0.3 : -0.2], s: hi ? [100, 72] : [106, 69], h: hi ? [89, 58] : [100, 50] }, d: 0.2, hold: 0.18 },
        ];
      }
      case "dblk":
        return [
          { q: { [Ft]: [138, 112], [K]: [1, -1], s: [110, 67], h: [107, 46] }, d: 0.26 },
          { q: { [Ft]: [170, 92], [K]: [1, -0.2], s: [106, 69], h: [100, 50] }, d: 0.18, hold: 0.1 },
          { q: { [Ft]: [140, 104], [K]: [1, -1], s: [106, 69], h: [100, 50] }, d: 0.14 },
          { q: { [Ft]: [160, 52], [K]: [1, -0.2], s: [100, 72], h: [89, 58] }, d: 0.18, hold: 0.18 },
        ];
      /* Teil 99: the skip step – the rear foot closes up to the lead foot with a small hop, then the lead leg kicks (side
         kick or roundhouse); the rear foot stays where it closed up */
      case "skside":
      case "skround":
      case "skroundh": {
        const up = { f: [122, 148] },
          kick = cbFrames(x === "skside" ? "side" : x === "skround" ? "round" : "roundh", "L");
        return [{ q: { ...up, s: [118, 66], h: [122, 45] }, d: 0.2, hop: 5 }, ...kick.map((fr) => ({ ...fr, q: { ...up, ...fr.q } }))];
      }
      // Teil 103: the switch jump – the lead foot comes down, the rear leg kicks to the head in the air
      case "jround":
        return [{ q: { F: [128, 138], KA: [1, -0.6], f: [112, 136], s: [118, 64], h: [122, 44] }, d: 0.18, hop: 8 }, ...cbFrames("roundh", "R").map((f) => ({ ...f, hop: 14 }))];
      case "jfront":
        return [{ q: { F: [128, 138], KA: [1, -0.6], f: [112, 136], s: [118, 64], h: [122, 44] }, d: 0.18, hop: 8 }, ...cbFrames("front", "R").map((f) => ({ ...f, hop: 14 }))];
      case "side":
        return [
          { q: { [Ft]: [132, 104], [K]: [1, -0.7], s: [106, 70], h: [97, 56] }, d: 0.28 },
          { q: { [Ft]: [171, 92], [K]: [1, 0], s: [96, 78], h: [82, 68] }, d: 0.2, hold: 0.2 },
        ];
      case "hookk":
        return [
          { q: { [Ft]: [132, 104], [K]: [1, -0.7], s: [106, 70], h: [97, 56] }, d: 0.26 },
          { q: { [Ft]: [166, 62], [K]: [1, 0], s: [98, 76], h: [85, 66] }, d: 0.2 },
          { q: { [Ft]: [146, 54], [K]: [0, -1], s: [100, 76], h: [87, 66] }, d: 0.16, hold: 0.14 },
        ];
      case "axe":
        return [
          { q: { [Ft]: [132, 44], [K]: [1, 0], s: [110, 70], h: [104, 50] }, d: 0.32 },
          { q: { [Ft]: [160, 114], [K]: [1, 0], s: [118, 66], h: [124, 44] }, d: 0.18, hold: 0.15 },
        ];
      case "back":
      case "jback":
      case "shook":
      case "jshook":
      case "tornado": {
        const jump = x[0] === "j" || x === "tornado",
          hi = x === "shook" || x === "jshook",
          turn = { q: { h: [108, 60], s: [111, 72], p: [116, 101], w: [118, 58], W: [123, 62] }, d: 0.24 };
        if (x === "tornado")
          return [turn, { q: { [Ft]: [134, 96], [K]: [1, -1], s: [110, 67], h: [107, 46] }, d: 0.18, hop: 12 }, { q: { [Ft]: [160, 52], [K]: [1, -0.2], s: [100, 72], h: [89, 58] }, d: 0.18, hold: 0.16, hop: 12 }];
        return [
          turn,
          { q: { [Ft]: hi ? [166, 58] : [172, 92], [K]: [1, 0], h: [84, 80], s: [96, 80], w: [104, 70], W: [108, 74] }, d: 0.22, hold: hi ? 0.06 : 0.2, hop: jump ? 12 : 0 },
          ...(hi ? [{ q: { [Ft]: [146, 50], [K]: [0, -1], h: [86, 80], s: [98, 80], w: [104, 70], W: [108, 74] }, d: 0.16, hold: 0.14, hop: jump ? 12 : 0 }] : []),
        ];
      }
      /* Teil 114: the new kicks – inside low kick (lead, lower and shorter), calf kick (low to the calf), side kick to the
         head, the crescent kicks (a straight leg in an arc over head height), the switch roundhouse (switch, then the
         leg that went back) */
      case "lowki":
        return [
          { q: { [Ft]: [130, 120], [K]: [1, -0.5], s: [112, 68], h: [110, 46] }, d: 0.2 },
          { q: { [Ft]: [160, 124], [K]: [1, 0], s: [110, 69], h: [106, 48] }, d: 0.16, hold: 0.15 },
        ];
      case "calf":
        return [
          { q: { [Ft]: [128, 124], [K]: [1, -0.4], s: [112, 68], h: [110, 46] }, d: 0.22 },
          { q: { [Ft]: [166, 136], [K]: [1, 0], s: [108, 70], h: [102, 50] }, d: 0.18, hold: 0.15 },
        ];
      case "sideh":
        return [
          { q: { [Ft]: [130, 92], [K]: [1, -0.8], s: [104, 71], h: [95, 58] }, d: 0.3 },
          { q: { [Ft]: [170, 56], [K]: [1, 0], s: [94, 80], h: [78, 74] }, d: 0.22, hold: 0.2 },
        ];
      case "incr":
      case "outcr": {
        const inn = x === "incr";
        return [
          { q: { [Ft]: inn ? [150, 74] : [140, 62], [K]: [1, 0], s: [110, 68], h: [106, 47] }, d: 0.26 },
          { q: { [Ft]: [160, 44], [K]: [1, 0], s: [106, 70], h: [100, 50] }, d: 0.16, hold: 0.12 },
          { q: { [Ft]: inn ? [140, 56] : [166, 70], [K]: [1, 0], s: [108, 69], h: [103, 49] }, d: 0.16 },
        ];
      }
      case "swround":
        return [
          { q: { f: [139, 148], F: [97, 148] }, d: 0.22, hop: 5 },
          { q: { f: [139, 148], F: [138, 112], KA: [1, -1], s: [110, 67], h: [107, 46] }, d: 0.28 },
          { q: { f: [139, 148], F: [170, 92], KA: [1, -0.2], s: [106, 69], h: [100, 50] }, d: 0.2, hold: 0.18 },
        ];
      case "lowk":
        return [
          { q: { [Ft]: [128, 118], [K]: [1, -0.5], s: [112, 68], h: [110, 46] }, d: 0.22 },
          { q: { [Ft]: [166, 118], [K]: [1, 0], s: [108, 70], h: [102, 50] }, d: 0.18, hold: 0.15 },
        ];
      case "knee":
      case "jknee":
        return [{ q: { [Ft]: [136, 124], [K]: [1, -1.2], p: [118, 98], s: [126, 66], h: [133, 46], w: [154, 72], W: [156, 68], ea: [0, 1], EA: [0, 1] }, d: 0.28, hold: 0.2, hop: x === "jknee" ? 12 : 0 }];
      case "sweep":
        return [
          { q: { [Ft]: [160, 146], p: [113, 104], s: [116, 72], h: [120, 50] }, d: 0.22 },
          { q: { [Ft]: [136, 146], p: [113, 104], s: [116, 72], h: [120, 50] }, d: 0.18, hold: 0.1 },
        ];
      case "slip":
        return [{ q: { h: [134, 55], s: [125, 73], p: [116, 104] }, d: 0.22, hold: 0.12 }];
      case "block":
        return [{ q: { w: [128, 42], W: [134, 44], ea: [0, 1], EA: [0, 1] }, d: 0.18, hold: 0.15 }];
      case "step":
        return [{ q: cbShift(CB_G, -16, 0), d: 0.26, hold: 0.05 }];
      // (Teil 87/88: the feint, the cut-off and the kick fake in front of the combination)
      case "feint":
        return [{ q: { s: [124, 71], h: [131, 51], W: [149, 58] }, d: 0.14, hold: 0.1 }];
      case "cut":
        return [{ q: { ...cbShift(CB_G, 18, 2), h: [146, 48] }, d: 0.32, hold: 0.1 }];
      case "fakek":
        return [{ q: { F: [144, 118], KA: [1, -1] }, d: 0.22, hold: 0.1 }];
      // (Teil 132) the defences and the footwork of own combos
      case "slipin":
        return [{ q: { h: [119, 55], s: [117, 73], p: [114, 104] }, d: 0.22, hold: 0.12 }];
      // (Teil 155) slip to the outside with the cross at the same time (an answer of „Angriff & Abwehr“)
      case "slipx":
        return [{ q: { h: [119, 55], s: [118, 72], p: [114, 104], w: [162, 60], ea: [0, 1], W: [134, 50] }, d: 0.24, hold: 0.16 }];
      // (Teil 156) under the hook: a small roll – down, under, up on the other side
      case "duck":
        return [
          { q: { h: [131, 63], s: [124, 83], p: [115, 113], w: [134, 69], W: [144, 72] }, d: 0.2 },
          { q: { h: [123, 66], s: [119, 85], p: [114, 115], w: [129, 71], W: [139, 74] }, d: 0.2, hold: 0.1 },
        ];
      case "weave":
        return [
          { q: { h: [133, 64], s: [125, 84], p: [116, 114], w: [136, 70], W: [146, 73] }, d: 0.22 },
          { q: { h: [118, 62], s: [116, 82], p: [113, 112], w: [126, 68], W: [136, 71] }, d: 0.24, hold: 0.08 },
        ];
      case "roll":
        return [{ q: { h: [119, 52], s: [115, 70], p: [114, 101], W: [134, 46], w: [128, 54], EA: [0, 1] }, d: 0.24, hold: 0.12 }];
      case "lean":
        return [{ q: { h: [111, 46], s: [109, 68], p: [112, 101] }, d: 0.22, hold: 0.12 }];
      case "parry":
        return [{ q: { w: [149, 50], ea: [0, 1] }, d: 0.16, hold: 0.1 }];
      case "cover":
        return [{ q: { w: [126, 40], W: [131, 41], ea: [0, 1], EA: [0, 1], h: [125, 46] }, d: 0.18, hold: 0.18 }];
      case "deflect":
        return [{ q: { W: [151, 72], EA: [0, 1] }, d: 0.18, hold: 0.1 }];
      case "check":
        return [{ q: { F: [142, 126], KA: [0.6, -1.2], w: [129, 46], W: [137, 48] }, d: 0.2, hold: 0.18 }];
      case "jam":
        return [{ q: { F: [151, 116], KA: [1, -1.1], s: [118, 66], h: [124, 44] }, d: 0.2, hold: 0.15 }];
      case "stepin":
        return [{ q: cbShift(CB_G, 16, 0), d: 0.26, hold: 0.05 }];
      case "stepbk":
        return [{ q: cbShift(CB_G, -16, 0), d: 0.26, hold: 0.05 }];
      case "angle":
        return [{ q: { ...cbShift(CB_G, 10, 0), h: [134, 47] }, d: 0.28, hold: 0.06 }];
      case "pivot":
        return [{ q: { h: [118, 46], s: [116, 68], p: [114, 100], f: [104, 146], w: [126, 54], W: [136, 57] }, d: 0.28, hold: 0.06 }];
      case "swst":
        return [{ q: { f: [139, 148], F: [97, 148] }, d: 0.24, hop: 5, hold: 0.05 }];
      /* Teil 91 (Betreiber 08.12.2026): the ITF techniques – the kicks and punches take the frames of their kickboxing
         twins, crescent kick, back fist and the steps have their own */
      case "ap":
      case "mireo":
        return cbFrames("front", side);
      case "dol":
        return cbFrames("round", side);
      case "dolh":
        return cbFrames("roundh", side);
      case "yeop":
        return cbFrames("side", side);
      case "dwi":
        return cbFrames("back", side);
      case "nae":
        return cbFrames("axe", side);
      case "dhu":
        return cbFrames("shook", side);
      case "ttdol":
        return cbFrames("round", side).map((f) => ({ ...f, hop: 12 }));
      /* (Teil 136) the defensive side kick: lean back first (weight on the rear leg), then the side kick into his move;
         the leg that stays up: the knee stays chambered between two kicks; the spinning backfist: turn over the lead
         side, the rear hand swings round with the back of the fist */
      case "sided":
        return [{ q: { h: [111, 46], s: [109, 68], p: [112, 101] }, d: 0.18 }, ...cbFrames("side", side)];
      case "legup":
        return [{ q: { [Ft]: [132, 104], [K]: [1, -0.7], s: [106, 70], h: [97, 56] }, d: 0.16, hold: 0.14 }];
      case "sbf":
        return [{ q: { h: [108, 60], s: [111, 72], p: [116, 101], w: [118, 58], W: [123, 62] }, d: 0.24 }, ...cbFrames("dung", "R")];
      case "ttyeop":
        return cbFrames("side", side).map((f) => ({ ...f, hop: 14 }));
      /* (Teil 143, Betreiber 23.12.2026) the techniques of the kickboxing grading the combinations do not use: the
         backfist without the turn (the back of the lead fist), the outside crescent kick out of the turn, the side kick
         and the hook kick out of a jump */
      case "xbf":
        return cbFrames("dung", side);
      case "xsoutcr":
        return [{ q: { h: [108, 60], s: [111, 72], p: [116, 101], w: [118, 58], W: [123, 62] }, d: 0.24 }, ...cbFrames("outcr", "R")];
      case "xjside":
        return [{ q: { F: [128, 138], KA: [1, -0.6], f: [112, 136] }, d: 0.18, hop: 8 }, ...cbFrames("side", side).map((f) => ({ ...f, hop: 14 }))];
      case "xjhookk":
        return [{ q: { F: [128, 138], KA: [1, -0.6], f: [112, 136] }, d: 0.18, hop: 8 }, ...cbFrames("hookk", side).map((f) => ({ ...f, hop: 12 }))];
      case "jir":
        return cbFrames(L ? "jab" : "cross", side);
      case "ban":
        return [
          { q: { [Ft]: [118, 92], [K]: [1, -1], s: [112, 68], h: [110, 46] }, d: 0.24 },
          { q: { [Ft]: [146, 52], [K]: [1, 0], s: [106, 70], h: [100, 50] }, d: 0.2 },
          { q: { [Ft]: [168, 88], [K]: [1, 0.2], s: [108, 69], h: [103, 48] }, d: 0.18, hold: 0.12 },
        ];
      case "dung":
        return [
          { q: { [H]: [126, 48], [E]: [0, -1], [Hother]: guardOther }, d: 0.18 },
          { q: { [H]: [160, 46], [E]: [0, -1], [Hother]: guardOther, s: [L ? 121 : 125, 66], h: [L ? 127 : 131, 44] }, d: 0.2, hold: 0.18 },
        ];
      case "stepf":
        return [{ q: cbShift(CB_G, 16, 0), d: 0.26, hold: 0.05 }];
      case "stepb":
        return [{ q: cbShift(CB_G, -16, 0), d: 0.26, hold: 0.05 }];
      case "steps":
        return [{ q: cbShift(CB_G, 6, 2), d: 0.24, hold: 0.05 }];
      case "slide":
        return [{ q: cbShift(CB_G, 24, 3), d: 0.3, hold: 0.06 }];
      case "turn":
        return [{ q: { h: [108, 60], s: [111, 72], p: [116, 101], w: [118, 58], W: [123, 62] }, d: 0.3, hold: 0.06 }];
      case "swch":
        return [{ q: { f: [139, 148], F: [97, 148] }, d: 0.24, hop: 5, hold: 0.05 }];
      default: {
        // (Teil 92) a WT series: its parts one after the other, without setting down in between
        const sr = TKDT.SERIES && TKDT.SERIES[x];
        return sr ? sr.p.flatMap(([y, sd]) => cbFrames(y, sd || side)) : [];
      }
    }
  }
  // two kickboxing kicks in a row (the orange frame of the chips) – taekwondo series keep their own frames
  const cbChain = (x, y) => !!y && KICKS.has(x) && KICKS.has(y) && !tkm().TECH[x] && !tkm().TECH[y];
  /* the whole loop of a combination: keyframes with their times (the stance between the techniques, a rest at the end) */
  const CB_SLOW = 1.35;
  function cbTimeline(c, sd) {
    const keys = [{ q: CB_G, t: 0, i: -1 }];
    let t = 0.6;
    keys.push({ q: CB_G, t, i: -1 });
    c.forEach((x, i) => {
      // (Teil 136) „Bein bleibt oben“ keeps the side of the kick before it
      const side = x === "legup" && i > 0 ? sd[i - 1] || FIXED[c[i - 1]] || DEF[c[i - 1]] || "L" : sd[i] || (FIXED[x] || DEF[x] || "L"),
        fr = cbFrames(x, side);
      if (!fr.length) return;
      for (const f of fr) {
        t += f.d * CB_SLOW;
        let q = { ...CB_G, ...f.q };
        if (f.hop) q = cbShift(q, 0, -f.hop);
        keys.push({ q, t, i });
        if (f.hold) {
          t += f.hold * CB_SLOW;
          keys.push({ q, t, i });
        }
      }
      /* (Teil 125, Betreiber 18.12.2026: the orange frame – kicks in a row) the kick sets down forward and the next kick
         follows at once: the weight goes over the landing foot, no return into the stance and no pause in between */
      // (Teil 136) the leg stays up: no setting down before and after it – the next kick comes out of the chamber
      if (c[i + 1] === "legup" || x === "legup") return;
      if (cbChain(x, c[i + 1])) {
        const Ft = side === "L" ? "F" : "f";
        t += 0.22 * CB_SLOW;
        keys.push({ q: { ...CB_G, [Ft]: side === "L" ? [151, 148] : CB_G.f, s: [125, 66], h: [131, 44], p: [120, 100] }, t, i });
        return;
      }
      t += 0.32 * CB_SLOW;
      keys.push({ q: CB_G, t, i });
      t += 0.08 * CB_SLOW;
      keys.push({ q: CB_G, t, i });
    });
    t += 1.1;
    keys.push({ q: CB_G, t, i: -1 });
    return { keys, T: t };
  }
  function cbAt(tl, sec) {
    const x = sec % tl.T,
      K = tl.keys;
    let j = 1;
    while (j < K.length - 1 && K[j].t < x) j++;
    const a = K[j - 1],
      b = K[j],
      u = b.t > a.t ? Math.min(1, Math.max(0, (x - a.t) / (b.t - a.t))) : 1;
    return { q: mvLerp(a.q, b.q, mvEase(u)), i: u < 0.5 ? a.i : b.i };
  }
  /* a combination can be shown when it holds a strike – in taekwondo the ITF (Teil 91) and the WT combinations (Teil 92) */
  const TKD_CB = new Set(["ap", "dol", "dolh", "yeop", "mireo", "dwi", "nae", "ban", "dhu", "ttdol", "ttyeop", "jir", "dung"]);
  /* (Teil 93, Betreiber: "bei Boxen und Kickboxen fehlt das komplett") the decision comes from the techniques themselves,
     not from the sport in the profile – a kickboxing unit seen while taekwondo is the main sport (or the other way round)
     is animated as well; the technique keys of the sports do not overlap */
  const tkdKey = (x) => TKD_CB.has(x) || !!(TKDT.SERIES && TKDT.SERIES[x]);
  const cbOk = (c) => Array.isArray(c) && c.some((x) => STRIKE.has(x) || tkdKey(x));
  /* the unit a combination belongs to: taekwondo with its style, or kickboxing/boxing (same names and sides) */
  const cbUnit = (c) => (c.some(tkdKey) ? { sport: "taekwondo", tstyle: tkdUnitStyle() } : { sport: "kickboxing" });
  // (Teil 100: ex = the defences and the partner's attacks of the round – explained under the animation)
  function cbSheetHtml(c, ex = {}) {
    // (Teil 142) ex.sd: the sides as a grading item names them (vorne/hinten) – only where the technique has a side
    const sd0 = sides(c),
      sd = ex.sd ? sd0.map((x, i) => ((x || EXAM_X[c[i]]) && ex.sd[i] ? ex.sd[i] : x)) : sd0,
      L = S.profile.lang === "de",
      tkd = c.some(tkdKey),
      nm = c.map((x, i) => (sd[i] ? techNm(x) + " · " + sideLbl(sd[i]) : techNm(x)));
    return `<div class="cbanim"><svg class="sketch cbsk" viewBox="0 0 240 156" data-cmb="${esc(c.join(","))}" data-sd="${sd.map((x) => x || "").join(",")}" data-nm="${esc(nm.join("|"))}"${tkd ? ' data-gl="0"' : ""} role="img" aria-label="${esc(c.map((x) => techNm(x)).join(", "))}">${skProp(["floor"])}<g class="fm">${skFigure(CB_G, null, null, !tkd)}</g></svg><div class="cbnow" aria-live="off">&nbsp;</div>${comboHtml(c, ex.sd ? sd : undefined)}<p class="sub">${L ? "Zeitlupe, in Schleife. Seitenansicht, Auslage links vorn: hell = hinten, grau = vorne." : "Slow motion, on a loop. Side view, left foot forward: light = rear, grey = lead."}</p>${tkd ? "" : termsHtml(c, ex)}</div>`;
  }
  /* ---- the one loop ---- */
  const MV = { raf: 0, last: 0 };
  const mvReduce = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function mvFrame(now) {
    MV.raf = 0;
    if (typeof document === "undefined" || !document.querySelectorAll) return;
    // (Teil 101: + the self-defence items, svg[data-sda])
    // (Teil 104: + the angle patterns from above, svg[data-ang])
    // (Teil 151: + the poomsae, svg[data-poom])
    const els = document.querySelectorAll("svg[data-mv],svg[data-cmb],svg[data-sda],svg[data-ang],svg[data-poom]");
    if (!els.length) return;
    MV.raf = requestAnimationFrame(mvFrame);
    if (now - MV.last < 32) return;
    MV.last = now;
    const reduce = mvReduce();
    els.forEach((el) => {
      const g = el.querySelector(".fm");
      if (!g || (el.closest && el.closest(".is-paused"))) return;
      if (el.dataset.ang) {
        if (!reduce) angDraw(el, now);
        return;
      }
      // (Teil 151) also with reduced motion: then every step is shown at its end
      if (el.dataset.poom) {
        poomDraw(el, now);
        return;
      }
      if (el.dataset.sda) {
        if (!reduce) sdaDraw(el, now);
        return;
      }
      if (el.dataset.mv) {
        const k = SKETCH[el.dataset.mv];
        if (!k || !k.b || reduce) return;
        // (Teil 124) a movement in more than two pictures (seq): one after the other in a loop, each held a moment
        if (k.seq) {
          const n = k.seq.length,
            x = ((now % (n * 1400)) / 1400) | 0,
            f = (now % 1400) / 1400,
            v = f < 0.25 ? 0 : mvEase((f - 0.25) / 0.75);
          g.innerHTML = mvLayer(mvLerp(k.seq[x], k.seq[(x + 1) % n], v), mvProps(k.props, k.props, 0));
          if (!el.classList.contains("live")) el.classList.add("live");
          return;
        }
        const T = k.slow ? 8000 : 2800,
          u = mvPhase((now % T) / T);
        // (Teil 142) the partner moves along, grey and behind
        g.innerHTML = mvLayer(mvLerp(k.a, k.b, u), mvProps(k.props, k.pb || k.props, u), k.m ? skFigure(mvLerp(k.m.a, k.m.b || k.m.a, u), SD_PAL, null, !!k.m.gl, true) : "", !!k.gl);
        if (!el.classList.contains("live")) el.classList.add("live");
        return;
      }
      if (!el._tl) {
        const c = el.dataset.cmb.split(","),
          sd = el.dataset.sd.split(",").map((x) => x || null);
        el._c = c;
        el._tl = cbTimeline(c, sd);
        el._t0 = now;
        el._i = -2;
      }
      const sec = (now - el._t0) / 1000,
        at = cbAt(el._tl, reduce ? Math.floor(sec / 1.2) * 1.2 : sec);
      // (Teil 91: taekwondo without gloves)
      g.innerHTML = skFigure(at.q, null, null, el.dataset.gl !== "0");
      if (at.i !== el._i) {
        el._i = at.i;
        const box = el.closest(".cbanim");
        if (box) {
          box.querySelectorAll(".combo > span:not(.kch), .combo > .kch > span").forEach((sp, k) => sp.classList.toggle("now", k === at.i));
          const now2 = box.querySelector(".cbnow"),
            x = el._c[at.i];
          // (Teil 93: the names as the sheet was built – in the unit's sport and style)
          const nm = (el.dataset.nm || "").split("|");
          if (now2) now2.textContent = at.i >= 0 && x ? nm[at.i] || techNm(x) : " ";
        }
      }
    });
  }
  function mvKick() {
    if (!MV.raf && typeof requestAnimationFrame === "function") MV.raf = requestAnimationFrame(mvFrame);
  }
  /* a tap on a combination opens it as an animation (not taekwondo) – also in the full-screen timer: the sheet lies above it
     and the round goes on (Betreiber 08.12.2026) */
  if (typeof document !== "undefined" && document.addEventListener)
    document.addEventListener(
      "click",
      (ev) => {
        const el = ev.target && ev.target.closest && ev.target.closest(".combo[data-cb]");
        if (!el || el.closest(".cbanim") || ev.target.closest("button,input,a")) return;
        const c = el.dataset.cb.split(",").filter(Boolean);
        if (!cbOk(c)) return;
        ev.stopPropagation();
        const u = el.dataset.cbu ? { sport: el.dataset.cbu.split(":")[0], tstyle: el.dataset.cbu.split(":")[1] || null } : cbUnit(c);
        const ls = (v) => (v ? v.split(",").filter(Boolean) : []),
          ex = { d: ls(el.dataset.cbd), a: ls(el.dataset.cba), t: ls(el.dataset.cbt) };
        openSheet({ kind: "show", title: S.profile.lang === "de" ? "Kombination" : "Combination", html: inUnit(u, () => cbSheetHtml(c, ex)) });
        mvKick();
      },
      true,
    );
