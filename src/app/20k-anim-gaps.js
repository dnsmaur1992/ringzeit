  /* ============ Teil 142 (Betreiber 22.12.2026: „prüfen ob jede Übung (egal welcher Art) eine Animation hat … Auch die
     Abhärtungen und alles“ – „Ergänze alle fehlenden Animationen“) ============
     The gaps that were left: the hardening (only the neck had a picture – the solo pictures keyed by name were never
     linked), the interval forms, the rounds without a combination (footwork, rope, bounce), the runs, the fitness test
     and the techniques, combinations, movement and falls of the kickboxing grading. Partner work shows the partner grey
     and behind (k.m). Sparring tasks, forms (Poomsae/Tul), model and free sparring and theory have no single movement
     to draw; they stay without. */
  const hkG = (x, o = {}) => sdG(x, o),
    hkGL = (x, o = {}) => sdGL(x, o),
    // kneeling upright (facing right), the knees on the floor
    KNEEL = { p: [108, 120], s: [112, 86], h: [116, 62], f: [70, 146], F: [76, 146], ka: [0, 1], KA: [0, 1], ea: [0, 1], EA: [0, 1] },
    // a folded mat / padded block in front of the knees
    PAD = ["rect", [140, 126], [40, 14]];
  Object.assign(SKETCH, {
    /* knuckles or the edge of the hand tapped onto a padded block */
    "hard.tap": {
      lbl: ["Klopfen auf eine gepolsterte Fläche", "Tapping onto a padded surface"],
      a: { ...KNEEL, s: [122, 90], h: [136, 72], w: [150, 98], W: [132, 112], EA: [0, 1] },
      b: { ...KNEEL, s: [124, 92], h: [138, 76], w: [156, 124], W: [132, 112], EA: [0, 1] },
      props: [PAD],
      arrow: [
        [178, 96],
        [178, 118],
      ],
    },
    /* closing the fist hard and spreading the fingers */
    "hard.fist": {
      lbl: ["Faust schließen und Finger spreizen", "Closing the fist and spreading the fingers"],
      a: st({ w: [158, 64], W: [154, 68], ea: [0, 1], EA: [0, 1] }),
      b: st({ w: [158, 64], W: [154, 68], ea: [0, 1], EA: [0, 1] }),
      props: [["hand", [166, 64], { open: false }]],
      pb: [["hand", [166, 64], { open: true }]],
    },
    /* spreading the fingers against a rubber band */
    "hard.fingerband": {
      lbl: ["Finger gegen ein Gummiband spreizen", "Spreading the fingers against a rubber band"],
      a: st({ w: [158, 64], W: [154, 68], ea: [0, 1], EA: [0, 1] }),
      b: st({ w: [158, 64], W: [154, 68], ea: [0, 1], EA: [0, 1] }),
      props: [["hand", [166, 64], { open: false, band: true }]],
      pb: [["hand", [166, 64], { open: true, band: true }]],
    },
    /* the fingertips of both hands pressed together in front of the chest */
    "hard.tips": {
      lbl: ["Fingerspitzen gegeneinander drücken", "Pressing the fingertips together"],
      a: st({ w: [142, 70], W: [140, 72], ea: [-1, 1], EA: [-1, 1] }),
      hold: true,
      arrows: [
        [
          [168, 56],
          [154, 66],
        ],
        [
          [168, 88],
          [154, 78],
        ],
      ],
    },
    /* bracing: the stomach tight, a short sharp breath out */
    "hard.brace": {
      lbl: ["Bauch anspannen und scharf ausatmen", "Bracing and a sharp breath out"],
      a: GUARD,
      b: { ...GUARD, s: [124, 66], h: [132, 44], p: [114, 98], w: [138, 52], W: [140, 56] },
      arrow: [
        [146, 40],
        [168, 34],
      ],
    },
    /* wrist curls: the forearm on the thigh, a light dumbbell up and down */
    "hard.wrist": {
      lbl: ["Handgelenk beugen und strecken", "Wrist curls"],
      a: { ...SEAT, s: [126, 82], h: [140, 62], w: [154, 104], W: [150, 106], ea: [0, 1], EA: [0, 1] },
      b: { ...SEAT, s: [126, 82], h: [140, 62], w: [154, 114], W: [150, 106], ea: [0, 1], EA: [0, 1] },
      props: [["rect", [84, 116], [44, 8]], ["db", [160, 100]]],
      pb: [["rect", [84, 116], [44, 8]], ["db", [160, 118]]],
      arrow: [
        [180, 98],
        [180, 120],
      ],
    },
    /* the ball of the foot and the instep tapped, sitting */
    "hard.foot": {
      lbl: ["Fußballen und Spann abklopfen", "Tapping the ball of the foot and the instep"],
      a: { ...SKETCH["Schienbeine abklopfen"].a, w: [142, 124] },
      b: { ...SKETCH["Schienbeine abklopfen"].a, w: [150, 140] },
      arrow: [
        [170, 118],
        [162, 138],
      ],
    },
    /* the ball of the foot against the bag: a light front kick */
    "hard.ballbag": {
      lbl: ["Fußballen gegen den Sack", "The ball of the foot against the bag"],
      a: { ...GUARD },
      b: { ...GUARD, h: [114, 40], s: [112, 64], p: [114, 98], f: [176, 96], ka: [1, -0.6] },
      props: [
        ["cable", [196, 2], [196, 22]],
        ["rect", [180, 22], [34, 100]],
      ],
    },
    /* partner work – the partner grey on the right, facing you */
    "hard.pads": {
      lbl: ["Geraden in die Pratzen", "Straights into the pads"],
      a: hkG(96, { w: [112, 48], W: [110, 52] }),
      b: hkG(96, { w: [142, 56], W: [110, 52], s: [102, 62], h: [108, 40] }),
      m: { a: hkGL(178, { w: [152, 54], W: [156, 58], ea: [0, 1], EA: [0, 1] }) },
      props: [["rect", [146, 44], [8, 22]]],
    },
    "hard.abs": {
      lbl: ["Bauch anspannen, der Partner tippt", "Bracing while the partner taps"],
      gl: true,
      a: hkG(100),
      b: hkG(100, { s: [104, 64], h: [110, 42] }),
      m: { gl: true, a: hkGL(170), b: hkGL(170, { w: [126, 84], s: [164, 64], h: [158, 42] }) },
    },
    "hard.arms": {
      lbl: ["Unterarm-Blocks gegen leichte Schläge", "Forearm blocks against light punches"],
      gl: true,
      a: hkG(100),
      b: hkG(100, { w: [116, 34], W: [120, 38], ea: [1, 0], EA: [1, 0] }),
      m: { gl: true, a: hkGL(170), b: hkGL(170, { w: [128, 40], s: [164, 62], h: [158, 40] }) },
    },
    "hard.checks": {
      lbl: ["Low Kick und Check, Schienbein gegen Schienbein", "Low kick and check, shin against shin"],
      gl: true,
      a: hkG(100),
      b: hkG(100, { F: [122, 116], KA: [1, -1] }),
      m: { gl: true, a: hkGL(172), b: hkGL(172, { f: [128, 116], ka: [-1, -0.6], h: [178, 42], s: [174, 64] }) },
    },
  });
  /* the interval forms: the picture of their movement */
  Object.assign(SKETCH, {
    "cond.iv_run": SKETCH["cond.strides"],
    "cond.iv_sprint": SKETCH["cond.sprints"],
    "cond.iv_rope": SKETCH["cond.rope_intervals"],
    "cond.iv_shadow": SKETCH["cond.shadow_sprints"],
    "cond.iv_shadow_max": SKETCH["cond.shadow_sprints"],
    "cond.iv_shadow_range": SKETCH["cond.shadow_sprints"],
    "cond.iv_bag": SKETCH["cond.bag_sprints"],
    "cond.iv_bag_max": SKETCH["cond.bag_sprints"],
    "cond.iv_bike": SKETCH["cond.bike_sprints"],
    "cond.iv_machine": SKETCH["warm.cardio_machine"],
  });
  /* every hardening exercise gets its picture (the neck keeps its own) */
  const HARD_SK = {
    fGlove: "cond.bag_sprints",
    fWraps: "cond.bag_sprints",
    fBare: "cond.bag_sprints",
    fPads: "hard.pads",
    fPush: "Faust-Liegestütze",
    fPlank: "Faust-Stütz",
    fTap: "hard.tap",
    fWring: "Handtuch auswringen",
    fFinger: "hard.fist",
    abs: "hard.abs",
    arms: "hard.arms",
    checks: "hard.checks",
    shinbag: "cond.kick_intervals",
    bodybag: "Rumpf an den Sack",
    brace: "hard.brace",
    shintap: "Schienbeine abklopfen",
    tkEdge: "hard.tap",
    tkTips: "hard.tips",
    tkFoot: "hard.foot",
    tkBall: "hard.ballbag",
    wristCurl: "hard.wrist",
    fingerExt: "hard.fingerband",
  };
  for (const h of HARD) if (!h.sk && HARD_SK[h.id]) h.sk = HARD_SK[h.id];
  /* the falls of the grading: from the low crouch onto the mat, the arm(s) slapping it */
  const CROUCH = { ...SQUAT, w: [140, 100], W: [136, 104], ea: [0, 1], EA: [0, 1] };
  Object.assign(SKETCH, {
    "fall.side": {
      lbl: ["Fallen seitlich", "Side breakfall"],
      a: { ...CROUCH, F: [150, 128], KA: [1, 0] },
      b: { p: [112, 132], s: [146, 131], h: [168, 124], f: [66, 144], F: [72, 134], ka: [0, -1], KA: [0, -1], w: [182, 146], W: [146, 108], ea: [1, 1], EA: [0, -1] },
      arrow: [
        [196, 120],
        [196, 144],
      ],
    },
    "fall.back": {
      lbl: ["Fallen rückwärts", "Back breakfall"],
      a: CROUCH,
      b: { p: [128, 133], s: [96, 134], h: [76, 124], f: [170, 114], F: [164, 108], ka: [0, -1], KA: [0, -1], w: [116, 147], W: [110, 147], ea: [0, -1], EA: [0, -1] },
      arrow: [
        [70, 104],
        [50, 124],
      ],
    },
    "fall.front": {
      lbl: ["Fallen vorwärts", "Front breakfall"],
      a: st({ w: [140, 66], W: [136, 70], ea: [0, 1], EA: [0, 1] }),
      b: { p: [100, 128], s: [142, 126], h: [164, 120], f: [50, 146], F: [56, 146], ka: [0, 1], KA: [0, 1], w: [164, 146], W: [158, 146], ea: [0, 1], EA: [0, 1] },
      arrow: [
        [190, 80],
        [196, 130],
      ],
    },
    "fall.roll": {
      lbl: ["Rolle über die Schulter", "Roll over the shoulder"],
      a: { ...CROUCH, w: [150, 128], W: [144, 132], ea: [1, 0], EA: [1, 0] },
      b: { p: [130, 104], s: [140, 136], h: [126, 140], f: [100, 74], F: [108, 70], ka: [1, 0], KA: [1, 0], w: [160, 142], W: [150, 128], ea: [0, 1], EA: [0, 1] },
      arc: [[130, 108], 34, 200, 340],
    },
    "fall.obstacle": {
      lbl: ["Fallen rückwärts über ein Hindernis", "Back breakfall over an obstacle"],
      a: { ...CROUCH, p: [118, 116], s: [130, 86], h: [138, 64], f: [146, 148], F: [140, 148] },
      props: [["rect", [76, 122], [30, 26]]],
    },
  });
  SKETCH["fall.obstacle"].b = { ...SKETCH["fall.back"].b, p: [110, 118], s: [80, 130], h: [60, 122], f: [152, 102], F: [146, 96] };
  SKETCH["fall.obstacle"].arrow = SKETCH["fall.back"].arrow;

  /* rounds without a combination and the runs: the picture of what is done */
  const ROUND_SK = { foot: "cond.stepping_and_light_footwork", rope: "cond.rope_intervals", bounce: "plyo.stance_bounce" };
  function itemSk(it) {
    if (!it) return null;
    if (it.id && EX[it.id]) return SKETCH[EX[it.id].key] ? EX[it.id].key : null;
    if (it.kind === "hard") {
      const hd = HARD.find((q) => q.id === it.id);
      return hd && SKETCH[hd.sk] ? hd.sk : null;
    }
    if (it.kind === "run") return it.zone === 3 ? "cond.strides" : "warm.easy_jog";
    if (it.kind === "round" && !it.combo && !it.ang && ROUND_SK[it.k]) return ROUND_SK[it.k];
    return null;
  }
  // the name as a button that opens the picture (title and an optional line below)
  const skShowBtn = (key, title, d) =>
    `<button type="button" class="exn" data-skshow="${esc(key)}" data-skt="${esc(title)}"${d ? ` data-skd="${esc(d)}"` : ""}><b>${esc(title)}</b><span class="exi" aria-hidden="true">i</span></button>`;
  const skShowHtml = (key, d) => {
    const k = SKETCH[key];
    return k ? `<div class="skwrap">${sketchSvg(key)}${k.hold ? `<span class="skhold">${t("skHold")}</span>` : ""}</div>${d ? `<p class="sub" style="margin:0">${esc(d)}</p>` : ""}` : "";
  };

  /* the fitness test: how each measured part is done */
  const TEST_SK = { str: "str.push_ups", spd: "cond.bag_sprints", end: "cond.strides", flx: "mob.kick_holds", flxBox: "mob.controlled_leg_swings" };

  /* the grading (kickboxing): techniques and combinations by the names of the grading – the combination animation with the
     sides it names (vorne/vorderes Bein = lead, hinten/hinteres Bein = rear); movement and falls as pictures. A part
     without an exact technique of the animation (the backfist without the turn, the outside crescent from the turn, the
     jumping side and hook kick) stays without rather than showing a different technique. */
  const EXAM_HAND = { jab: ["jab", "L"], punch: ["cross", "R"], "vorderer haken": ["hook", "L"], "hinterer haken": ["hook", "R"], "vorderer aufwärtshaken": ["upper", "L"], "hinterer aufwärtshaken": ["upper", "R"] };
  const EXAM_KICK = { vorwärtstritt: "front", halbkreistritt: "round", seitwärtstritt: "side", hakentritt: "hookk", axttritt: "axe", außenristtritt: "outcr" };
  const EXAM_TURN = { side: "back", hookk: "shook" },
    EXAM_JUMP = { front: "jfront", round: "jround" };
  function examTech(tok) {
    const s = tok
      .toLowerCase()
      .replace(/^dublette:\s*/, "")
      .replace(/vordere gerade \(jab\)/, "jab")
      .replace(/hintere gerade \(punch\)/, "punch")
      .replace(/\s*\([^)]*\)/g, "")
      .trim();
    if (EXAM_HAND[s]) return [EXAM_HAND[s]];
    if (/^fußfeger( innen| außen| innen und außen)?$/.test(s)) return [["sweep", null]];
    const m = s.match(/^(vorwärtstritt|halbkreistritt|seitwärtstritt|hakentritt|axttritt|außenristtritt)(?: (vorne|hinten|vorderes bein|hinteres bein|aus der drehung|im sprung))?$/);
    if (!m) return null;
    const k = EXAM_KICK[m[1]],
      v = m[2] || "vorne";
    if (v === "aus der drehung") return EXAM_TURN[k] ? [[EXAM_TURN[k], null]] : null;
    if (v === "im sprung") return EXAM_JUMP[k] ? [[EXAM_JUMP[k], null]] : null;
    return [[k, v === "vorne" || v === "vorderes bein" ? "L" : "R"]];
  }
  const EXAM_SK = [
    [/^Gehen in Kampfstellung/, "warm.skip_step_footwork"],
    [/^Beinarbeit/, "cond.stepping_and_light_footwork"],
    [/^Übergänge/, "warm.footwork_drill"],
    [/^Schattenkickboxen/, "warm.easy_shadowboxing"],
    [/^Fallen seitlich/, "fall.side"],
    [/^Fallen über ein Hindernis/, "fall.obstacle"],
    [/^Sturz vorwärts und rückwärts/, "fall.front"],
    [/^Rolle/, "fall.roll"],
    [/^Fallschule/, "fall.roll"],
  ];
  let EXAM_ANIM = null;
  // id → { c: techniques, sd: sides } (an animation) or { sk: picture }
  function examAnim(id) {
    if (!EXAM_ANIM) {
      EXAM_ANIM = {};
      for (const x of EXAM_ITEMS) {
        if (["hd", "hc", "ft", "hf", "db"].includes(x.b)) {
          let d = x.de;
          // doubles of the same leg without setting down: the double roundhouse is one technique of its own
          if (x.b === "db" && /^Halbkreistritt – Halbkreistritt/.test(d)) {
            EXAM_ANIM[x.id] = { c: ["dblk"], sd: ["L"] };
            continue;
          }
          if (x.b === "db") d = d.replace(/\s*\(gleiches Bein[^)]*\)/, "");
          const toks = d.split(" – "),
            parts = toks.map(examTech);
          if (parts.some((p) => !p)) continue;
          // „(gleiches Bein)“: the kick with the leg of the kick before
          toks.forEach((tk, i) => {
            if (i && /\(gleiches Bein/.test(tk) && parts[i - 1][0][1]) parts[i] = [[parts[i][0][0], parts[i - 1][0][1]]];
          });
          const fl = parts.flat();
          EXAM_ANIM[x.id] = { c: fl.map((p) => p[0]), sd: fl.map((p) => p[1]) };
        } else if (x.b === "mv" || x.b === "fa") {
          const hit = EXAM_SK.find(([re]) => re.test(x.de));
          if (hit) EXAM_ANIM[x.id] = { sk: hit[1] };
        }
      }
    }
    return EXAM_ANIM[id] || null;
  }
  function examAnimBtn(x) {
    const a = examAnim(x.id),
      lg = S.profile.lang;
    if (!a) return "";
    if (a.sk) return skShowBtn(a.sk, x[lg]);
    return `<button type="button" class="exn" data-excb="${esc(x.id)}"><b>${esc(x[lg])}</b><span class="exi" aria-hidden="true">i</span></button>`;
  }
  function examCbHtml(id) {
    const a = examAnim(id);
    return a && a.c ? inUnit({ sport: "kickboxing" }, () => cbSheetHtml(a.c, { sd: a.sd })) : "";
  }
