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
      // (Teil 143) clearer: your lead shin goes up and out, his rear leg kicks low into it
      b: hkG(100, { f: [122, 114], ka: [1, -1.2], p: [96, 96], s: [96, 62], h: [100, 38] }),
      m: { gl: true, a: hkGL(172), b: hkGL(172, { F: [130, 118], KA: [-1, -0.5], p: [170, 98], s: [178, 66], h: [184, 46] }) },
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
  /* the falls of the grading (Teil 143, Betreiber 23.12.2026: „die Animationen für die Rollen sind schlecht“): each a
     movement in several pictures (seq) instead of two – from the stance down, the arm(s) slapping the mat, back up.
     The roll forward over the shoulder and back again (backward roll) ends where it began. */
  const FALL_ST = { p: [110, 98], s: [114, 64], h: [118, 42], f: [126, 148], F: [100, 148], w: [130, 76], W: [132, 72], ka: [1, -0.3], KA: [1, 0], ea: [0, 1], EA: [0, 1] };
  const fallSk = (lbl, seq, b, props) => ({ lbl, seq, a: seq[0], b: seq[b], ...(props ? { props } : {}) });
  Object.assign(SKETCH, {
    "fall.side": fallSk(
      ["Fallen seitlich", "Side breakfall"],
      [
        FALL_ST,
        { p: [112, 116], s: [118, 86], h: [126, 66], f: [146, 128], F: [102, 148], w: [104, 78], W: [136, 96], ka: [1, -0.4], KA: [1, -1], ea: [-1, 0], EA: [0, 1] },
        { p: [104, 138], s: [110, 108], h: [118, 90], f: [146, 130], F: [118, 146], w: [96, 104], W: [132, 110], ka: [1, -1], KA: [1, -1], ea: [-1, -1], EA: [0, 1] },
        { p: [112, 130], s: [80, 131], h: [64, 122], f: [150, 112], F: [144, 120], w: [88, 147], W: [116, 114], ka: [0, -1], KA: [0, -1], ea: [0, 1], EA: [0, -1] },
        { p: [104, 138], s: [110, 108], h: [118, 90], f: [146, 130], F: [118, 146], w: [132, 112], W: [130, 116], ka: [1, -1], KA: [1, -1], ea: [0, 1], EA: [0, 1] },
        { p: [110, 116], s: [116, 86], h: [124, 66], f: [128, 148], F: [100, 148], w: [134, 96], W: [130, 100], ka: [1, -1], KA: [1, -1], ea: [0, 1], EA: [0, 1] },
      ],
      3,
    ),
    "fall.back": fallSk(
      ["Fallen rückwärts", "Back breakfall"],
      [
        FALL_ST,
        { p: [112, 118], s: [124, 92], h: [136, 80], f: [130, 148], F: [118, 148], w: [150, 98], W: [146, 102], ka: [1, -1], KA: [1, -1], ea: [0, 1], EA: [0, 1] },
        { p: [110, 138], s: [118, 110], h: [132, 100], f: [140, 146], F: [132, 146], w: [146, 108], W: [142, 112], ka: [0, -1], KA: [0, -1], ea: [0, 1], EA: [0, 1] },
        { p: [118, 130], s: [86, 131], h: [70, 120], f: [150, 104], F: [144, 96], w: [100, 147], W: [94, 147], ka: [0, -1], KA: [0, -1], ea: [0, -1], EA: [0, -1] },
        { p: [110, 138], s: [118, 110], h: [132, 100], f: [140, 146], F: [132, 146], w: [146, 108], W: [142, 112], ka: [0, -1], KA: [0, -1], ea: [0, 1], EA: [0, 1] },
        { p: [112, 118], s: [124, 92], h: [136, 80], f: [130, 148], F: [118, 148], w: [150, 98], W: [146, 102], ka: [1, -1], KA: [1, -1], ea: [0, 1], EA: [0, 1] },
      ],
      3,
    ),
    "fall.front": fallSk(
      ["Fallen vorwärts", "Front breakfall"],
      [
        { ...FALL_ST, w: [136, 60], W: [134, 64] },
        { p: [112, 104], s: [134, 78], h: [152, 66], f: [124, 148], F: [104, 148], w: [160, 84], W: [156, 88], ka: [1, -0.2], KA: [1, 0], ea: [1, -0.5], EA: [1, -0.5] },
        { p: [110, 126], s: [148, 124], h: [170, 118], f: [62, 144], F: [68, 142], w: [168, 146], W: [162, 146], ka: [0, 1], KA: [0, 1], ea: [0, 1], EA: [0, 1] },
        { p: [108, 120], s: [140, 112], h: [160, 102], f: [80, 146], F: [86, 146], w: [162, 146], W: [156, 146], ka: [0, 1], KA: [0, 1], ea: [0, 1], EA: [0, 1] },
        { p: [104, 124], s: [116, 96], h: [126, 76], f: [78, 146], F: [90, 146], w: [132, 140], W: [128, 142], ka: [0, 1], KA: [0, 1], ea: [0, 1], EA: [0, 1] },
        { p: [108, 116], s: [116, 86], h: [124, 66], f: [126, 148], F: [98, 148], w: [132, 96], W: [128, 100], ka: [1, -1], KA: [1, -1], ea: [0, 1], EA: [0, 1] },
      ],
      2,
    ),
    "fall.roll": fallSk(
      ["Rolle vorwärts über die Schulter und rückwärts zurück", "Forward roll over the shoulder and back"],
      [
        { p: [96, 98], s: [100, 64], h: [104, 42], f: [112, 148], F: [82, 148], w: [118, 76], W: [120, 72], ka: [1, -0.3], KA: [1, 0], ea: [0, 1], EA: [0, 1] },
        { p: [102, 114], s: [128, 108], h: [140, 118], f: [114, 148], F: [96, 148], w: [146, 146], W: [138, 146], ka: [1, -1], KA: [1, -1], ea: [1, 0], EA: [1, 0] },
        { p: [144, 100], s: [150, 138], h: [134, 136], f: [120, 106], F: [112, 112], w: [166, 146], W: [156, 142], ka: [0, -1], KA: [0, -1], ea: [0, 1], EA: [0, 1] },
        { p: [184, 130], s: [156, 136], h: [146, 126], f: [206, 108], F: [200, 102], w: [170, 118], W: [166, 122], ka: [0, -1], KA: [0, -1], ea: [0, -1], EA: [0, -1] },
        { p: [190, 126], s: [204, 102], h: [216, 88], f: [218, 148], F: [206, 146], w: [228, 104], W: [224, 108], ka: [0, -1], KA: [0, -1], ea: [0, 1], EA: [0, 1] },
        { p: [196, 98], s: [200, 64], h: [204, 42], f: [212, 148], F: [182, 148], w: [216, 74], W: [218, 70], ka: [1, -0.3], KA: [1, 0], ea: [0, 1], EA: [0, 1] },
        { p: [192, 118], s: [202, 90], h: [212, 74], f: [212, 148], F: [200, 148], w: [222, 98], W: [218, 102], ka: [1, -1], KA: [1, -1], ea: [0, 1], EA: [0, 1] },
        { p: [180, 134], s: [194, 110], h: [206, 98], f: [208, 146], F: [200, 146], w: [214, 112], W: [210, 116], ka: [0, -1], KA: [0, -1], ea: [0, 1], EA: [0, 1] },
        { p: [168, 126], s: [146, 136], h: [150, 122], f: [150, 94], F: [144, 90], w: [132, 140], W: [128, 136], ka: [1, -1], KA: [1, -1], ea: [0, -1], EA: [0, -1] },
        { p: [134, 104], s: [136, 138], h: [152, 134], f: [106, 118], F: [100, 126], w: [122, 146], W: [128, 144], ka: [0, -1], KA: [0, -1], ea: [0, 1], EA: [0, 1] },
        { p: [100, 118], s: [110, 90], h: [118, 70], f: [116, 148], F: [92, 148], w: [128, 100], W: [124, 104], ka: [1, -1], KA: [1, -0.5], ea: [0, 1], EA: [0, 1] },
      ],
      2,
    ),
    "fall.obstacle": fallSk(
      ["Fallen rückwärts über ein Hindernis", "Back breakfall over an obstacle"],
      [
        { ...FALL_ST, p: [120, 98], s: [124, 64], h: [128, 42], f: [136, 148], F: [112, 148], w: [140, 76], W: [142, 72] },
        { p: [118, 116], s: [126, 88], h: [138, 76], f: [138, 148], F: [126, 148], w: [150, 94], W: [146, 98], ka: [1, -1], KA: [1, -1], ea: [0, 1], EA: [0, 1] },
        { p: [100, 112], s: [78, 100], h: [64, 92], f: [140, 120], F: [132, 112], w: [94, 92], W: [90, 96], ka: [0, -1], KA: [0, -1], ea: [0, -1], EA: [0, -1] },
        { p: [82, 114], s: [52, 132], h: [36, 124], f: [120, 96], F: [114, 90], w: [64, 147], W: [58, 147], ka: [0, -1], KA: [0, -1], ea: [0, -1], EA: [0, -1] },
        { p: [100, 112], s: [78, 100], h: [64, 92], f: [140, 120], F: [132, 112], w: [94, 92], W: [90, 96], ka: [0, -1], KA: [0, -1], ea: [0, -1], EA: [0, -1] },
        { p: [118, 116], s: [126, 88], h: [138, 76], f: [138, 148], F: [126, 148], w: [150, 94], W: [146, 98], ka: [1, -1], KA: [1, -1], ea: [0, 1], EA: [0, 1] },
      ],
      3,
      [["rect", [62, 120], [34, 28]]],
    ),
  });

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
     sides it names (vorne/vorderes Bein = lead, hinten/hinteres Bein = rear); movement and falls as pictures.
     (Teil 143) The four techniques the combinations do not use (backfist without the turn, outside crescent out of the
     turn, side and hook kick out of a jump) have frames of their own (EXAM_X, 19b-motion.js). */
  /* (Teil 143) the four techniques of the grading the combinations do not use – only in this animation, not in the plans
     and not spoken: n = name, t = how it goes / typical mistake (own words), k = a kick */
  const EXAM_X = {
    xbf: {
      n: ["Backfist Kopf", "Backfist head"],
      t: ["Backfist: Der vordere Arm schnellt angewinkelt aus der Deckung nach vorn, getroffen wird mit dem Faustrücken an der Kopfseite – locker aus dem Ellbogen, sofort zurück in die Deckung.", "Weit ausholen oder den Arm gestreckt durchschwingen.", "Backfist: the lead arm snaps forward out of the guard, bent, landing with the back of the fist on the side of the head – loose from the elbow, straight back into the guard.", "A big wind-up or swinging the arm through straight."],
    },
    xsoutcr: {
      k: true,
      n: ["Außen-Sichelkick gedreht Kopf", "Spinning outside crescent kick head"],
      t: ["Außen-Sichelkick aus der Drehung: über die vordere Seite wegdrehen, Blick zuerst über die Schulter zum Ziel, dann zieht das hintere Bein gestreckt in einem Bogen von innen nach außen über Kopfhöhe – danach kontrolliert absetzen.", "Ohne Blick drehen und das Bein angewinkelt lassen.", "Spinning outside crescent kick: turn away over the lead side, eyes over the shoulder to the target first, then the rear leg sweeps straight in an arc from inside to outside over head height – then set it down under control.", "Spinning without looking and keeping the leg bent."],
    },
    xjside: {
      k: true,
      n: ["Sidekick gesprungen Körper", "Jumping side kick body"],
      t: ["Sidekick im Sprung: kurz abspringen, in der Luft das Knie anziehen und mit der Ferse seitlich zum Körper stoßen, die Hüfte dreht dabei ein – sicher auf beiden Füßen landen und die Deckung halten.", "Im Sprung die Hände fallen lassen.", "Jumping side kick: a short take-off, pull the knee up in the air and drive the heel sideways to the body, the hip turning in – land safely on both feet with the guard up.", "Dropping the hands in the jump."],
    },
    xjhookk: {
      k: true,
      n: ["Hook-Kick gesprungen Kopf", "Jumping hook kick head"],
      t: ["Hook-Kick im Sprung: kurz abspringen, das Bein seitlich am Kopf vorbeistrecken und mit der Ferse zurückziehen – nur im Leichtkontakt, kontrolliert landen.", "Mit gestrecktem Bein ins Ziel schlagen statt zurückzuziehen.", "Jumping hook kick: a short take-off, stretch the leg past the side of the head and pull back with the heel – light contact only, land under control.", "Hitting with the straight leg instead of pulling back."],
    },
  };
  const EXAM_HAND = { jab: ["jab", "L"], punch: ["cross", "R"], "vorderer haken": ["hook", "L"], "hinterer haken": ["hook", "R"], "vorderer aufwärtshaken": ["upper", "L"], "hinterer aufwärtshaken": ["upper", "R"] };
  const EXAM_KICK = { vorwärtstritt: "front", halbkreistritt: "round", seitwärtstritt: "side", hakentritt: "hookk", axttritt: "axe", außenristtritt: "outcr" };
  const EXAM_TURN = { side: "back", hookk: "shook", outcr: "xsoutcr" },
    EXAM_JUMP = { front: "jfront", round: "jround", side: "xjside", hookk: "xjhookk" };
  function examTech(tok) {
    const s = tok
      .toLowerCase()
      .replace(/^dublette:\s*/, "")
      .replace(/vordere gerade \(jab\)/, "jab")
      .replace(/hintere gerade \(punch\)/, "punch")
      .replace(/\s*\([^)]*\)/g, "")
      .trim();
    if (EXAM_HAND[s]) return [EXAM_HAND[s]];
    if (s === "backfist" || s === "faustrückenschlag") return [["xbf", "L"]];
    if (/^fußfeger( innen| außen| innen und außen)?$/.test(s)) return [["sweep", null]];
    const m = s.match(/^(vorwärtstritt|halbkreistritt|seitwärtstritt|hakentritt|axttritt|außenristtritt)(?: (vorne|hinten|vorderes bein|hinteres bein|aus der drehung|im sprung))?$/);
    if (!m) return null;
    const k = EXAM_KICK[m[1]],
      v = m[2] || "vorne";
    if (v === "aus der drehung") return EXAM_TURN[k] ? [[EXAM_TURN[k], EXAM_X[EXAM_TURN[k]] ? "R" : null]] : null;
    if (v === "im sprung") return EXAM_JUMP[k] ? [[EXAM_JUMP[k], EXAM_X[EXAM_JUMP[k]] ? "L" : null]] : null;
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
