  /* ============ Combinations by movement (Betreiber 25.11.2026, Teil 43) ============
     Before, combos were drawn from fixed lists and changed afterwards (themes, coverage) – nothing checked whether one
     technique gets its swing from the one before. Now every combo is built step by step and each step has to follow
     from the body position the last technique left behind (orthodox stance, V = lead side, H = rear side):
     - Sides alternate: a rear technique turns the hips and loads the lead side (cross → lead hook / lead uppercut / lead
       roundhouse), the lead hook turns them back and loads the rear side (→ cross, rear uppercut, rear roundhouse, low
       kick, knee). The same side twice only as a real double: jab–jab, jab body–jab, jab–lead hook, body hook–head hook.
     - Distance: after a push kick (front kick, side kick, spinning back kick) the partner is away – no hook, uppercut or
       knee; from close range (hook, uppercut, knee) no long kick (front, side, back, axe, hook kick).
     - Weight: after a rear punch the weight is on the lead leg – no lead push, axe or hook kick right after it.
     - Spinning kicks only out of a turn the other way round before (jab, lead hook, lead side kick, lead roundhouse),
       never two spins, a jump only out of a hand technique.
     - A combo opens with a technique that reaches (jab, kick, rarely cross or hook) and ends on a finishing technique
       (power punch or kick) – never on a jab. Kicks in a row: Grundlage at most one, then at most two (kick chains).
     - Taekwondo: kicks land forward, so the legs alternate by themselves; spinning kicks out of a kick that turned the
       body, jumping kicks out of a kick or step, a punch never right after a push kick; steps only at the start.
     The sides come from rawSides() (13-training-flow.js) – the builder and the V/H labels are one rule.
     How often a technique comes up follows how common it is in training (jab, cross, hook, roundhouse first; spinning,
     jumping and Brazilian kicks now and then). */
  const FT = {
    jab: { r: "M", h: 1, open: 3 },
    jabb: { r: "M", h: 1, body: 1, open: 2 },
    cross: { r: "M", h: 1, pow: 1, open: 0.5 },
    crossb: { r: "M", h: 1, pow: 1, body: 1 },
    hook: { r: "C", h: 1, pow: 1, open: 0.4 },
    hookb: { r: "C", h: 1, pow: 1, body: 1 },
    upper: { r: "C", h: 1, pow: 1 },
    front: { r: "L", k: 1, push: 1, open: 2 },
    side: { r: "L", k: 1, push: 1, open: 2 },
    round: { r: "M", k: 1, pow: 1, body: 1, open: 1 },
    roundh: { r: "M", k: 1, pow: 1, head: 1, open: 0.6 },
    lowk: { r: "M", k: 1, pow: 1, open: 1 },
    knee: { r: "C", k: 1, pow: 1 },
    jknee: { r: "M", k: 1, pow: 1, jump: 1 },
    sweep: { r: "M", k: 1 },
    axe: { r: "L", k: 1, head: 1, open: 0.6 },
    hookk: { r: "L", k: 1, head: 1, open: 0.4 },
    back: { r: "L", k: 1, push: 1, spin: 1 },
    shook: { r: "M", k: 1, head: 1, spin: 1 },
    brazil: { r: "M", k: 1, head: 1, open: 0.4 },
    tornado: { r: "M", k: 1, head: 1, spin: 1, jump: 1 },
    // double kick with the same leg, body then head (Light and Full Contact, every level – 30.11.2026)
    dblk: { r: "M", k: 1, pow: 1, head: 1, open: 0.3 },
    // jumping spinning kicks – only out of the turn of a rear head kick (30.11.2026)
    jback: { r: "L", k: 1, push: 1, spin: 1, jump: 1 },
    jshook: { r: "M", k: 1, head: 1, spin: 1, jump: 1 },
    // switch, then the front kick with the leg that went back (instead of cross → lead front kick, 30.11.2026)
    swfront: { r: "L", k: 1, push: 1 },
    // Teil 99 (Light and Full Contact): the lead leg out of the skip step – it reaches from long range and opens
    skside: { r: "L", k: 1, push: 1, open: 1.5 },
    skround: { r: "M", k: 1, body: 1, open: 1.2 },
    skroundh: { r: "M", k: 1, head: 1, open: 0.5 },
    // Teil 103: the switch jump out of the lead roundhouse, the rear leg to the head
    jround: { r: "M", k: 1, pow: 1, head: 1, jump: 1 },
    jfront: { r: "L", k: 1, push: 1, jump: 1 },
    // Teil 114: the new kicks
    lowki: { r: "M", k: 1, pow: 1, open: 0.6 },
    calf: { r: "M", k: 1, pow: 1, open: 0.8 },
    sideh: { r: "L", k: 1, head: 1, push: 1, open: 0.7 },
    incr: { r: "M", k: 1, head: 1, open: 0.2 },
    outcr: { r: "M", k: 1, head: 1, open: 0.5 },
    swround: { r: "M", k: 1, pow: 1, body: 1 },
  };
  // the same side twice: only these real doubles (also in the V/H labels)
  const FLOW_DBL = new Set(["jround>cross", "jfront>cross", "jab>skround", "jab>skroundh", "jab>jab", "jab>jabb", "jabb>jab", "jab>hook", "hookb>hook", "hook>hookb", "roundh>cross", "brazil>cross", "roundh>back", "roundh>shook", "brazil>back", "brazil>shook", "roundh>jback", "roundh>jshook", "brazil>jback", "brazil>jshook", "roundh>tornado", "brazil>tornado", "dblk>cross"]);
  /* after a rear kick to the head (Betreiber 30.11.2026) hip and shoulder are far forward – a hook with the lead side
     would first have to bring them back. What goes on: the cross, a spinning kick that carries the turn on (land forward,
     spin on – spinning back kick or spinning hook kick with the leg that is behind then), or out (the step, or the end
     of the combo) */
  // (Teil 103: the jumping switch roundhouse lands forward like the rear head kick)
  const REAR_HIGH = new Set(["roundh", "brazil", "jround"]);
  /* Only fluent transitions (Betreiber 30.11.2026: "lieber kürzer, dafür gesichert flüssig"): a kickboxing combination
     only takes steps from this list – technique and side (L lead, R rear) → technique and side, with a weight. Checked
     with the operator; body versions count like the head version (jab body like jab …). Openers: jab, front kick, side
     kick, low kick. Everything not on the list does not come – the combination stays shorter instead. Boxing, taekwondo
     and pure kick rounds keep their own rules. */
  const FLUENT = {
    "jabL>crossR": 3, "jabL>jabL": 2, "jabL>upperR": 1.5,
    "crossR>hookL": 3, "crossR>upperL": 1.5,
    "hookL>crossR": 3, "hookL>upperR": 2,
    "hookbL>hookL": 2,
    "upperR>hookL": 2, "upperL>crossR": 2,
    "jabL>roundR": 0.5, "jabL>roundhR": 0.35,
    "crossR>roundL": 2, "crossR>roundhL": 1.5, "crossR>swfrontL": 1.2, "crossR>dblkL": 1, "crossR>sweepL": 0.6,
    "hookL>lowkR": 3, "hookL>roundR": 2, "hookL>roundhR": 1.5, "hookL>dblkR": 1, "hookL>kneeR": 2, "hookbL>roundhR": 1.5,
    "frontL>crossR": 2, "sideL>crossR": 2,
    // (Betreiber 01.12.2026: also fluent – the lead head kick lands and the cross follows; the lead side kick sets the rear
    // roundhouse kick to the head up)
    "roundhL>crossR": 1.5, "sideL>roundhR": 1,
    "lowkR>hookL": 2.5, "roundR>hookL": 2, "roundL>crossR": 2, "kneeR>hookL": 2,
    "roundhR>crossR": 2, "roundhR>backR": 1, "roundhR>shookR": 1, "roundhR>tornadoR": 0.5, "roundhR>jbackR": 0.6, "roundhR>jshookR": 0.5,
    "brazilR>crossR": 2, "brazilR>backR": 1, "brazilR>shookR": 1,
    "dblkR>crossR": 2,
    // Teil 99 (Betreiber 14.12.2026, long range like the savate): the lead leg lands forward out of the skip step and the
    // rear hand follows at once; the skip side kick sets the rear head kick up like the side kick does
    "sksideL>crossR": 2, "sksideL>roundhR": 1, "skroundL>crossR": 2, "skroundhL>crossR": 1.5,
    // Teil 102 (Betreiber 14.12.2026: typical savate kick chains, Light and Full Contact only – SAVATE_STEP): the lead
    // roundhouse to the body, then the rear one to the head; push with the lead front kick, then the rear roundhouse; the
    // jab and the lead-leg roundhouse out of the skip step (same side); after the rear head kick the leg comes back and the
    // lead hook kick follows (and the cross after it, when the foot has landed); the hook kick weighs more here because it
    // is rare (FREQ) and the combination still needs its body shot – otherwise it would hardly ever come
    "roundL>roundhR": 1, "skroundL>roundhR": 0.8, "frontL>roundR": 1, "frontL>roundhR": 0.8, "jabL>skroundL": 1, "jabL>skroundhL": 0.5, "roundhR>hookkL": 6, "hookkL>crossR": 1.5,
    // Teil 103 (Betreiber 14.12.2026): a lead kick, then the switch jump – the foot comes down, the rear leg kicks in the air
    // (roundhouse to the head or front kick to the body); it lands forward, the cross follows
    "roundL>jroundR": 1.2, "skroundL>jroundR": 1, "roundhL>jroundR": 0.8, "frontL>jroundR": 0.8, "frontL>jfrontR": 1.2, "jroundR>crossR": 2, "jfrontR>crossR": 2,
    /* Teil 114 (Betreiber 15.12.2026): the new kicks, each with the steps that load it – the cross turns the hips and loads
       the lead inside low kick and the switch roundhouse; the lead hook loads the rear calf kick and the inside crescent;
       the lead side kick to the head and the outside crescent open from range (FLUENT_OPEN), the cross follows when the
       foot has landed */
    "crossR>lowkiL": 2, "lowkiL>crossR": 2, "jabL>calfR": 1.5, "hookL>calfR": 2, "calfR>hookL": 2,
    "sidehL>crossR": 1.5, "hookL>incrR": 0.6, "incrR>hookL": 1.2, "outcrL>crossR": 1.5,
    "crossR>swroundL": 1.2, "swroundL>crossR": 2,
  };
  const SAVATE_STEP = new Set(["roundL>roundhR", "skroundL>roundhR", "frontL>roundR", "frontL>roundhR", "jabL>skroundL", "jabL>skroundhL", "roundhR>hookkL", "hookkL>crossR", "roundL>jroundR", "skroundL>jroundR", "roundhL>jroundR", "frontL>jroundR", "frontL>jfrontR", "jroundR>crossR", "jfrontR>crossR"]);
  const FLUENT_OPEN = new Set(["jab", "jabb", "front", "side", "lowk", "skside", "skround", "skroundh", "lowki", "calf", "sideh", "outcr"]);
  // (against the opposite stance the cross leads – only as the theme's own start)
  const FLUENT_OPEN_OK = new Set([...FLUENT_OPEN, "cross"]);
  const HEADV = { jabb: "jab", crossb: "cross" };
  const fluentOn = (ctx) => !ctx.box && !ctx.tkd && !ctx.kickOnly;
  // which techniques may follow a technique at all (any side) – a quick pre-filter before the full rules
  const BODYV = { jab: ["jabb"], cross: ["crossb"], hook: ["hookb"] };
  const FLUENT_NEXT = (() => {
    const m = {};
    for (const k of Object.keys(FLUENT)) {
      const [x, y] = k.split(">").map((s) => s.slice(0, -1));
      for (const a of [x, ...(BODYV[x] || [])]) for (const b of [y, ...(BODYV[y] || [])]) (m[a] = m[a] || new Set()).add(b);
    }
    return m;
  })();
  function fluentW(a, sa, b, sb) {
    const k = (x, s, y, t) => FLUENT[x + s + ">" + y + t];
    return k(a, sa, b, sb) || k(HEADV[a] || a, sa, b, sb) || k(a, sa, HEADV[b] || b, sb) || k(HEADV[a] || a, sa, HEADV[b] || b, sb) || (b === "hookb" && k(HEADV[a] || a, sa, "hook", sb)) || 0;
  }
  // (also jumping out of the turn – jumping spinning back or hook kick, tornado; a small step when the kicking leg comes
  // back, shown with the combo)
  const AFTER_REAR_HIGH = new Set(["cross", "crossb", "back", "shook", "jback", "jshook", "tornado", "step", "stepb"]);
  // (Teil 102: Light and Full Contact – the savate chains; elsewhere everything stays as it was)
  const lcfcDisc = (ctx) => !ctx.box && !ctx.tkd && (ctx.d === "lc" || ctx.d === "fc");
  const ONLY_AFTER_REAR_HIGH = new Set(["jback", "jshook"]);
  // a step that loads the next technique especially well (weight 3); everything else allowed weighs 1
  const FLOW_GOOD = new Set([
    "jab>cross", "jabb>cross", "jab>jab", "jabb>jab", "jab>hook", "cross>hook", "cross>hookb", "crossb>hook", "cross>upper",
    "hook>cross", "hookb>hook", "hook>upper", "upper>hook", "hookb>cross", "hook>round", "hook>roundh", "hook>lowk",
    "hookb>roundh", "jab>round", "jab>roundh", "jab>lowk", "front>cross", "side>cross", "jab>knee", "hook>knee",
    "knee>hook", "cross>round", "side>back", "hook>shook", "round>side", "front>round",
  ]);
  const FREQ = { lowki: 1, calf: 0.9, sideh: 0.5, incr: 0.35, outcr: 0.4, swround: 0.8, jround: 0.6, jfront: 0.5, skside: 0.9, skround: 0.8, skroundh: 0.4, dblk: 0.6, jback: 0.5, jshook: 0.4, jab: 3, cross: 3, hook: 2.5, round: 2, lowk: 2, knee: 1.5, roundh: 1.2, front: 1.2, upper: 1.2, side: 1, jabb: 1, crossb: 1, hookb: 1, axe: 0.4, back: 0.4, sweep: 0.3, brazil: 0.3, hookk: 0.3, jknee: 0.3, shook: 0.25, tornado: 0.15 };
  const FK_FREQ = { dol: 3, ap: 1.5, dolh: 1.5, yeop: 1.2, jir: 1.2, mireo: 0.8, nae: 0.7, ban: 0.6, dwi: 0.6, dhu: 0.35, ttdol: 0.25, ttyeop: 0.25, dung: 0.8, stepf: 1, slide: 1, swch: 0.6, turn: 0.5 };
  // "more boxing" / "more kicks" in the profile: the preferred side comes up clearly more often; ITF is hand-foot
  // (30.11.2026: a little stronger – the fluent list leaves fewer ways to a kick)
  // (Teil 105) the goal „higher kicks“: head kicks clearly more often in the units that carry it
  const kbFreq = (x, ctx) => (FREQ[x] || 1) * (ctx.focus === "kick" ? (KICKS.has(x) ? 2.3 : 0.55) : ctx.focus === "box" ? (KICKS.has(x) ? 0.55 : 1.6) : 1) * (sfBuild === "highk" && HIGHK.has(x) ? 2 : 1);
  const fkFreq = (x, ctx) => (isSerId(x) ? 0.3 : FK_FREQ[x] || 1) * (x === "jir" || x === "dung" ? (ctx.itf ? 8 : 0.6) : 1) * (sfBuild === "highk" && ["dolh", "nae", "dhu"].includes(x) ? 2 : 1);
  const SPECIAL = new Set(["back", "shook", "tornado", "jknee", "axe", "hookk", "sweep", "brazil", "dblk", "jback", "jshook", "jround", "jfront", "incr", "outcr", "sideh"]);
  const FLOW_SPIN_FROM = new Set(["jab", "side", "hook", "round", "roundh", "front"]);
  const REAR_PUNCH = new Set(["cross", "crossb", "upper"]);
  /* taekwondo: kicks, two hand techniques (ITF back fist), steps and series */
  const FK = {
    ap: { k: 1, r: "M", open: 2 },
    dol: { k: 1, r: "M", open: 3 },
    dolh: { k: 1, r: "M", head: 1, open: 1 },
    yeop: { k: 1, r: "L", push: 1, open: 2 },
    mireo: { k: 1, r: "L", push: 1, open: 2 },
    nae: { k: 1, r: "M", head: 1, open: 0.5 },
    ban: { k: 1, r: "M", open: 1 },
    dwi: { k: 1, r: "L", spin: 1 },
    dhu: { k: 1, r: "M", spin: 1, head: 1 },
    ttdol: { k: 1, r: "M", jump: 1 },
    ttyeop: { k: 1, r: "L", jump: 1, push: 1 },
    jir: { h: 1, r: "C", open: 1.5 },
    dung: { h: 1, r: "C", open: 1 },
    stepf: { st: 1, open: 2 },
    slide: { st: 1, open: 2 },
    swch: { st: 1, open: 1 },
    turn: { st: 1, open: 1 },
  };
  const FK_GOOD = new Set(["ap>dol", "dol>dolh", "dol>dwi", "dolh>dwi", "dol>dhu", "dolh>dhu", "yeop>dwi", "mireo>dol", "jir>dol", "dol>nae", "turn>dol", "stepf>dol", "slide>jir", "jir>dolh", "dol>dol", "ap>yeop", "dol>ttdol", "swch>dol"]);
  const isSerId = (x) => !!(tkm().SERIES && tkm().SERIES[x]);
  const fkOf = (x) => FK[x] || (isSerId(x) ? { k: 1, r: "M", ser: 1, open: 1.5 } : null);

  /* weight of the step a → b (0 = not allowed); c = the combo so far (ends with a) */
  function flowW(c, b, ctx) {
    const a = c[c.length - 1];
    // a long combo does not repeat itself: no pair of techniques twice ("jab, cross … jab, cross", 28.11.2026)
    for (let i = 1; i < c.length; i++) if (c[i - 1] === a && c[i] === b) return 0;
    if (ctx.tkd) {
      const A = fkOf(a),
        B = fkOf(b);
      if (!A || !B || B.st) return 0;
      if (c.filter((x) => x === b).length >= 2) return 0;
      if (B.spin && (A.spin || !(A.k || a === "turn"))) return 0;
      if (B.jump && (A.spin || A.h || !(A.k || A.st))) return 0;
      if (B.h && A.push) return 0;
      if (B.push && A.push) return 0;
      // a long chain stays clean: at most one spinning and one jumping kick
      if ((B.spin && c.some((x) => fkOf(x) && fkOf(x).spin)) || (B.jump && c.some((x) => fkOf(x) && fkOf(x).jump))) return 0;
      if (B.ser && c.some(isSerId)) return 0;
      if (A.ser && B.spin) return 0;
      if (a === b && !["dol", "jir"].includes(a)) return 0;
      return (FK_GOOD.has(a + ">" + b) ? 3 : 1) * fkFreq(b, ctx);
    }
    const A = FT[a],
      B = FT[b];
    if (!A || !B) return 0;
    const sd = rawSides([...c, b]),
      sa = sd[sd.length - 2],
      sb = sd[sd.length - 1];
    const rearHigh = REAR_HIGH.has(a) && sa === "R";
    // the fluent list decides (kickboxing): no entry, no step
    // (jab → rear roundhouse "darf kommen, aber seltener": short combinations reach it more easily – there it weighs less,
    // 01.12.2026)
    // (Teil 102: the savate kick chains only in Light and Full Contact)
    if (fluentOn(ctx) && SAVATE_STEP.has(a + sa + ">" + b + sb) && !lcfcDisc(ctx)) return 0;
    const fw = fluentOn(ctx) ? fluentW(a, sa, b, sb) * ((a === "jab" || a === "jabb") && (b === "round" || b === "roundh") && sb === "R" && ctx.lvl < 2 && !ctx.kid ? (ctx.lvl === 0 ? 0.25 : 0.4) : 1) : 1;
    if (!fw) return 0;
    // (Teil 102: in Light and Full Contact the lead hook kick may follow – the kicking leg comes back first)
    if (rearHigh && !AFTER_REAR_HIGH.has(b) && !(b === "hookk" && lcfcDisc(ctx))) return 0;
    if (ONLY_AFTER_REAR_HIGH.has(b) && !rearHigh) return 0;
    // (the cross after a rear head kick only out of it – not out of anything else on the right)
    if (sa && sb && sa === sb && !(FLOW_DBL.has(a + ">" + b) && (!REAR_HIGH.has(a) || rearHigh))) return 0;
    // (a double is two – never three on the same side: jab, jab, jab body)
    if (sa && sb && sa === sb && sd.length >= 3 && sd[sd.length - 3] === sb) return 0;
    if (a === b && a !== "jab" && !(a === "round" && ctx.lvl >= 1)) return 0;
    if (c.filter((x) => x === b).length >= 2) return 0;
    // a long combo stays clean (4–7 actions): at most one special technique (spinning, jumping, axe, hook kick, sweep,
    // Brazilian kick)
    if (SPECIAL.has(b) && c.some((x) => SPECIAL.has(x))) return 0;
    // (28.11.2026) two straight punches to the body in a row (jab body → cross body) – the second one has nothing to aim at
    if ((a === "jabb" || a === "crossb") && (b === "jabb" || b === "crossb")) return 0;
    if (A.push && B.r === "C") return 0;
    if (A.r === "C" && B.r === "L") return 0;
    // (28.11.2026) out of an uppercut or a knee no head kick – too close, the partner's glove is under the chin
    if ((a === "upper" || a === "knee") && B.k && B.head) return 0;
    if (B.spin && !(rearHigh && !A.spin) && (A.spin || sa !== "L" || !FLOW_SPIN_FROM.has(a) || (b === "back" && a === "hook"))) return 0;
    // (Teil 103: the switch jump comes out of the lead roundhouse)
    if (B.jump && !A.h && !rearHigh && !(SWITCH_J.has(b) && SWITCH_FROM.has(a))) return 0;
    if (b === "sweep" && sa !== "R") return 0;
    // (the switch front kick is the way out of this: switch first, then the leg that went back – 30.11.2026)
    if (REAR_PUNCH.has(a) && sb === "L" && b !== "swfront" && (B.push || b === "hookk" || b === "axe" || b === "outcr")) return 0;
    /* Light and Full Contact (30.11.2026): without the low kick as the anchor a combination needs a purpose – kick on kick
       only as side kick → roundhouse (the same-leg double is one technique, dblk), the same kick never twice, the
       roundhouse to the body no filler */
    if (lcfc(ctx)) {
      // (Teil 102: + the savate chains – lead roundhouse or front kick into the rear roundhouse, rear head kick into the lead hook kick)
      if (A.k && B.k && !((a === "side" || a === "skside") && (b === "round" || b === "roundh")) && !(rearHigh && (B.spin || b === "hookk")) && !SAVATE_STEP.has(a + sa + ">" + b + sb)) return 0;
      if (B.k && c.includes(b)) return 0;
    }
    // kicks in a row: Grundlage one, then two
    let run = B.k ? 1 : 0;
    for (let i = c.length - 1; B.k && i >= 0 && FT[c[i]] && FT[c[i]].k; i--) run++;
    if (run > (ctx.lvl >= 1 ? 2 : 1) && !ctx.kickOnly) return 0;
    // the rear hook (and rear body hook) is rare – the hook is the lead hand's punch
    const rare = (b === "hook" || b === "hookb") && sb === "R" ? 0.25 : 1;
    return (fluentOn(ctx) ? fw : FLOW_GOOD.has(a + ">" + b) ? 3 : 1) * kbFreq(b, ctx) * rare * compW(c, A, B, ctx) * (lcfc(ctx) && b === "round" ? (ctx.d === "fc" ? 0.8 : 0.45) : 1) * (ctx.d === "fc" && lcfc(ctx) ? (POWER_PAIR.has(a + ">" + b) && a !== "jab" ? 1.8 : B.pow ? 1.2 : 1) * (B.body ? 1.4 : 1) : 1) * (ctx.d === "lc" && lcfc(ctx) ? (b === "jab" || b === "cross" || b === "roundh" ? 1.3 : B.body && B.h ? 0.7 : 1) : 1);
  }
  const lcfc = (ctx) => !ctx.box && !ctx.tkd && !ctx.kickOnly && (ctx.d === "lc" || ctx.d === "fc");
  /* the height of a technique: head, body, low (sweep) – the double kick goes body to head itself */
  const lvOf = (x) => (x === "sweep" ? "L" : x === "dblk" ? "X" : FT[x] && (FT[x].body || x === "front" || x === "side" || x === "skside" || x === "back") ? "B" : "H");
  /* a whole Light or Full Contact combination (30.11.2026): it changes height at least once (punches or kicks: a
     roundhouse to the body after a series to the head counts) and carries a punch package (two punches in a row). Full
     Contact puts the power in front (Betreiber: no kick count in training): at least one power pair out of the rotation
     (cross → hook, hook → cross, hook → high kick …); Light Contact keeps the punches in front and has a kick */
  const POWER_PAIR = new Set(["cross>hook", "hook>cross", "cross>hookb", "hookb>cross", "crossb>hook", "hook>upper", "upper>hook", "cross>upper", "hook>roundh", "hook>round", "hookb>roundh", "cross>round", "cross>dblk", "hook>dblk", "jab>cross"]);
  function lcfcOk(c, ctx) {
    // (Grundlagen festigen, 01.12.2026: 2–3 actions cannot carry a change of height and a kick each – the unit carries them,
    // see the cover of the unit in fightRounds)
    if (!lcfc(ctx) || c.length < 3 || ctx.simple) return true;
    const lv = c.filter((x) => FT[x]).map(lvOf),
      kicks = c.filter((x) => FT[x] && FT[x].k).length,
      punches = c.filter((x) => FT[x] && FT[x].h).length;
    if (!lv.includes("X") && !lv.some((v, i) => i > 0 && v !== lv[i - 1])) return false;
    // (30.11.2026: shorter combinations with only fluent steps – the punch package and the power pair from 5 actions on;
    // a short one keeps the change of height and the kick)
    if (c.length >= 5 && !c.some((x, i) => i > 0 && FT[x] && FT[x].h && FT[c[i - 1]] && FT[c[i - 1]].h)) return false;
    if (c.length >= 5 && ctx.d === "fc" && !c.some((x, i) => i > 0 && POWER_PAIR.has(c[i - 1] + ">" + x) && c[i - 1] !== "jab")) return false;
    // kickboxing, not boxing: at least one kick (or the sweep) in every combination
    if (kicks < 1 || (ctx.d === "lc" && punches < kicks)) return false;
    return true;
  }
  /* competition patterns (Betreiber 29.11.2026; Romanenko 2025, semifinals and finals of the WAKO World Championships 2022
     and European Championships 2023): with leg kicks (Kick Light, K1) hand–foot and foot–hand pairs are the most frequent
     combination, then two punches and "two punches + kick"; Full Contact and Light Contact mostly two punches, then
     hand–foot. The builder weighs these steps up – frequencies, not proof of effect. */
  function compW(c, A, B, ctx) {
    if (ctx.box || ctx.kickOnly) return 1;
    const lk = ctx.d === "kl" || ctx.d === "k1",
      p2 = c.length >= 2 && FT[c[c.length - 2]] && FT[c[c.length - 2]].h && A.h;
    if (B.k && p2) return lk ? 1.6 : 1.3;
    if ((A.h && B.k) || (A.k && B.h)) return lk ? 1.4 : 1.2;
    if (A.h && B.h) return lk ? 1 : 1.25;
    return 1;
  }
  const flowEnd = (c, ctx) => {
    const x = c[c.length - 1];
    if (ctx.tkd) return !!(fkOf(x) && fkOf(x).k);
    return !!(FT[x] && (FT[x].pow || FT[x].k));
  };
  /* is a combo built by the rules? (own club combos are never checked – they stay as entered) */
  /* Teil 87 (08.12.2026, Buch „Training and Fighting Skills“, Betreiber: „alles, was das Training optimiert“): the
     tactical foci Finte and Ring abschneiden put an action before the combination – a feint (head, shoulder, a hinted
     kick or punch) or cutting off the opponent's way with side steps. It is no strike: the movement rules, the length
     and the sides see the combination without it. */
  // (Teil 88, B. Wallace: Dynamic Stretching and Kicking, 1982: the kick fake – knee up as for the kick, then the real one)
  const PRE = new Set(["feint", "cut", "fakek"]);
  const noPre = (c) => (Array.isArray(c) && PRE.has(c[0]) ? c.slice(1) : c);
  // (a combination taken over from another round or unit gets the action of this unit's focus – and only that one)
  const withPre = (c, theme) => {
    const x = noPre(c),
      p = theme && !isTkd() ? focusSpec(theme).pre : null;
    return x && p ? [p, ...x] : x;
  };
  function flowOk(c0, ctx = flowCtx()) {
    const c = noPre(c0),
      core = c[c.length - 1] === "step" || c[c.length - 1] === "stepb" ? c.slice(0, -1) : c;
    if (!core.length) return false;
    // a kick chain (only kicks: wrist limit on the bag, kick chains) may hold more kicks in a row
    if (!ctx.tkd && core.every((x) => KICKS.has(x))) ctx = { ...ctx, kickOnly: true };
    const f = ctx.tkd ? fkOf(core[0]) : FT[core[0]];
    if (!f || !(f.open || ctx.anyOpen) || (ctx.lvl === 0 && f.head && !ctx.anyOpen)) return false;
    if (!ctx.anyOpen && fluentOn(ctx) && !FLUENT_OPEN_OK.has(core[0])) return false;
    for (let i = 1; i < core.length; i++) if (!flowW(core.slice(0, i), core[i], ctx)) return false;
    return core.length === 1 ? !!ctx.single : flowEnd(core, ctx);
  }
  // a mixed group: the version for those without low kicks (roundhouse kick to the body, same side)
  const lkSub = (c) => c.map((x) => (x === "lowk" ? "round" : x));
  const flowOkG = (c, ctx) => flowOk(c, ctx) && (!grpLk() || !c.includes("lowk") || flowOk(lkSub(c), ctx));
  function flowCtx(extra = {}) {
    const lvl = techniqueLevel() || 0;
    return { lvl, kid: ageGroup() === "kids", d: discOf(), tkd: isTkd(), box: isBox(), itf: isTkd() && tkm() === ITFT, focus: lvl === 0 || isBox() || isTkd() ? "bal" : handFoot(), ...extra };
  }
  const wPick = (list) => {
    let r = Math.random() * list.reduce((s, x) => s + x.w, 0);
    for (const x of list) if ((r -= x.w) <= 0) return x.id;
    return list[list.length - 1].id;
  };
  /* build one combo: allowed = the techniques that may appear, len = [min, max] techniques (without the exit step);
     start = first technique(s) given, end = allowed last techniques, must = test on the whole combo, exit = a side step
     out at the end, kicks = [min] kick count (taekwondo), avoid = combos already in the unit (joined) */
  function flowGen(spec) {
    const ctx = flowCtx(spec.ctx || {}),
      allowed = [...spec.allowed].filter((x) => (ctx.tkd ? fkOf(x) : FT[x])),
      info = (x) => (ctx.tkd ? fkOf(x) : FT[x]);
    for (let t = 0; t < 160; t++) {
      const [lo, hi] = spec.len,
        L = lo + Math.floor(Math.random() * (hi - lo + 1)),
        c = (spec.start || []).slice();
      let ok = c.every((x) => allowed.includes(x));
      while (ok && c.length < L) {
        const last = c.length === L - 1,
          cand = (c.length
            ? (fluentOn(ctx) ? allowed.filter((x) => FLUENT_NEXT[c[c.length - 1]] && FLUENT_NEXT[c[c.length - 1]].has(x)) : allowed).map((x) => ({ id: x, w: flowW(c, x, ctx) }))
            : allowed.map((x) => ({ id: x, w: (info(x).open || 0) * (ctx.tkd ? fkFreq(x, ctx) : kbFreq(x, ctx)) * (ctx.lvl === 0 && info(x).head ? 0 : 1) * (fluentOn(ctx) && !FLUENT_OPEN.has(x) ? 0 : 1) }))
          ).filter((x) => x.w > 0 && (!last || ((!spec.end || spec.end.has(x.id)) && flowEnd([...c, x.id], ctx))));
        if (!cand.length) ok = false;
        else c.push(wPick(cand));
      }
      if (!ok || c.length < Math.max(2, lo) || !flowEnd(c, ctx)) continue;
      if (fluentOn(ctx) && !ctx.anyOpen && !(spec.start ? FLUENT_OPEN_OK : FLUENT_OPEN).has(c[0])) continue;
      if (spec.end && !spec.end.has(c[c.length - 1])) continue;
      const kc = ctx.tkd ? c.reduce((n, x) => n + (isSerId(x) ? tkm().SERIES[x].p.filter(([y]) => tkm().KICKS.has(y)).length : info(x).k ? 1 : 0), 0) : 0;
      if (spec.kicks && kc < spec.kicks) continue;
      if (spec.maxKicks && kc > spec.maxKicks) continue;
      if (spec.maxAct && actN(c) > spec.maxAct) continue;
      if (spec.must && !spec.must(c)) continue;
      if (spec.avoid && spec.avoid.has(c.join()) && t < 120) continue;
      return spec.exit ? [...c, "step"] : c;
    }
    return null;
  }

  /* ---- the specs per sport: which techniques, how long, and what the focus of the unit asks for ---- */
  const KB_LVL = [
    ["jab", "jabb", "cross", "crossb", "hook", "hookb", "front", "round", "roundh", "side", "lowk", "knee", "dblk", "swfront"],
    // (Teil 99: the skip-step kicks from Kurze Kombinationen sicher on – step and kick have to be coordinated, and
    // Grundlagen festigen keeps its few familiar combinations that come back during the week)
    // (Teil 114: the new kicks from Kurze Kombinationen sicher on, the inside crescent from Längere Kombinationen sicher)
    ["upper", "axe", "sweep", "brazil", "shook", "skside", "skround", "skroundh", "lowki", "calf", "sideh", "outcr", "swround"],
    ["back", "hookk", "tornado", "jknee", "jback", "jshook", "jround", "jfront", "incr"],
  ];
  const BOX_SET = ["jab", "jabb", "cross", "crossb", "hook", "hookb", "upper"];
  // Teil 99: the lead-leg kicks out of the skip step – Light and Full Contact only
  const SKIP_K = new Set(["skside", "skround", "skroundh"]);
  // Teil 103: the switch jumps and the lead kicks they come out of
  const SWITCH_J = new Set(["jround", "jfront"]),
    SWITCH_FROM = new Set(["round", "skround", "roundh", "front"]);
  function kbAllowed(o = {}) {
    const lvl = techniqueLevel() || 0,
      d = discOf(),
      ka = kneeAnk(),
      kid = ageGroup() === "kids";
    let s = KB_LVL.slice(0, lvl + 1).flat();
    if (isBox()) s = BOX_SET.filter((x) => x !== "upper" || lvl >= 1 || o.must === "upper");
    // the discipline: low kicks in Kick Light and K1, knees only in K1 (WAKO); (Teil 137, Betreiber 22.12.2026: „Fußfeger
    // ist bei WAKO überall erlaubt, sonst nirgends“) the foot sweep in every kickboxing discipline, K1 too – boxing and
    // taekwondo have none
    // (Teil 114: the inside low kick like the low kick; the calf kick only in K1 – Kick Light forbids kicks below the knee)
    s = s.filter((x) => (x !== "calf" || d === "k1") && (x !== "lowki" || d === "kl" || d === "k1") && (x !== "lowk" || d === "kl" || d === "k1") && (!["knee", "jknee"].includes(x) || d === "k1") && (x !== "dblk" || d === "lc" || d === "fc") && (!SKIP_K.has(x) || d === "lc" || d === "fc") && (!SWITCH_J.has(x) || d === "lc" || d === "fc"));
    if (ka) s = s.filter((x) => !RISKY.has(x));
    // (Teil 108) hip: no head kicks, no spinning or jumping kicks
    if (hipLim()) s = s.filter((x) => !HIGHK.has(x) && !HIP_OUT.has(x));
    if (young()) s = s.filter((x) => x !== "back");
    if (kid) s = s.filter((x) => !ADV.has(x) && x !== "back");
    if (o.kickOnly) s = s.filter((x) => KICKS.has(x));
    if (o.handOnly) s = s.filter((x) => !KICKS.has(x));
    if (o.noHead) s = s.filter((x) => !HIGHK.has(x));
    return new Set(s);
  }
  // length (Betreiber 26.11.2026): 4–7 actions for everyone and everywhere (also Light Contact); children 2–3
  // (30.11.2026: 4–6 – shorter, but fluent)
  const COMBO_LEN = [4, 6];
  /* The technical difficulty – one rule for bag and shadow work, partner and group blocks, the focus preparation and what
     is shown and said (Betreiber 30.11.2026, "technisch unsichere Vereinsmitglieder"). It follows only the technique level
     of the sport (or taekwondo style) – never the fitness and never the effort faces. Counted are technique actions only:
     the step out at the end, a defence and the partner's counter action do not count.
       Grundlagen festigen (0): 2–3 actions; partner blocks built up 2 → 3; one announced counter at the end.
       Kurze Kombinationen sicher (1): 3–5 actions; partner big 4–5 (first block 3–4), short 3–4.
       Längere Kombinationen sicher (2): as before – kickboxing 4–6 (partner big 4–6, short 3–4), boxing and taekwondo
       their longer combinations (partner big 6–8, short 3–5).
     Children keep their own rule (2–3 actions, no build-up). */
  // (Teil 116) a cap on the length for one call (the coach calls of an endurance part), null = the level's length
  let comboCap = null;
  function techSpec(lvl = techniqueLevel() || 0) {
    const sp = techSpec0(lvl);
    if (comboCap) return { ...sp, len: [Math.min(sp.len[0], comboCap), Math.min(sp.len[1], comboCap)] };
    // (Teil 105) the goal „longer combinations“: the full length of the level, the level itself stays
    return sfBuild === "long" ? { ...sp, len: [sp.len[1], sp.len[1]] } : sp;
  }
  function techSpec0(lvl) {
    if (ageGroup() === "kids") return { lvl: 0, kid: true, len: [2, 3], big: [3, 3], part: [2, 2], short: [2, 3], build: false };
    const long = isBox() || isTkd();
    return [
      { lvl: 0, len: [2, 3], big: [3, 3], part: [2, 2], short: [2, 3], build: true },
      { lvl: 1, len: [3, 5], big: [4, 5], part: [3, 4], short: [3, 4], build: true },
      { lvl: 2, len: COMBO_LEN.slice(), big: long ? [6, 8] : [4, 6], part: [3, 5], short: long ? [3, 5] : [3, 4], build: true },
    ][Math.max(0, Math.min(2, lvl))];
  }
  /* the actions of a combination as the level counts them: the step out at the end does not count, a taekwondo series
     counts with each of its parts */
  function actN(c0) {
    if (!Array.isArray(c0)) return 0;
    const c = noPre(c0);
    const core = c.length && ["step", "stepb"].includes(c[c.length - 1]) ? c.slice(0, -1) : c,
      M = isTkd() ? tkm() : null;
    return core.reduce((n, x) => n + (M && M.SERIES && M.SERIES[x] ? M.SERIES[x].p.length : 1), 0);
  }
  const BODY_HEAD = new Set(["jabb>jab", "hookb>hook", "crossb>hook", "hookb>roundh", "round>roundh", "crossb>roundh", "jabb>roundh", "hookb>upper", "crossb>upper"]);
  const hasPair = (c, set) => c.some((x, i) => i > 0 && set.has(c[i - 1] + ">" + x));
  /* the focus of the unit as a rule for the builder (instead of changing finished combos) */
  function focusSpec(theme) {
    const id = theme && theme.id;
    switch (id) {
      case "startJab":
      case "sameStance":
        return { start: ["jab"], end: id === "sameStance" ? new Set(["hook"]) : null };
      case "doubleJab":
        return { start: ["jab", "jab"] };
      case "bodyHead":
        return { must: (c) => hasPair(c, BODY_HEAD) };
      case "frontStart":
        return { start: ["front"] };
      case "sideOpener":
        return { start: ["side"] };
      // Teil 99: open with the lead leg out of the skip step (side kick or roundhouse); land the kick, then the hands
      case "skipOpener":
        return { must: (c) => SKIP_K.has(c[0]) };
      case "kickPunch":
        return { must: (c) => c.some((x, i) => i > 0 && FT[x] && FT[x].h && FT[c[i - 1]] && FT[c[i - 1]].k) };
      case "headFinish":
        return { end: new Set(["roundh", "axe", "hookk", "brazil", "shook"]) };
      case "sweepFinish":
        return { end: new Set(["sweep"]) };
      case "lowFinish":
        return { end: new Set(["lowk"]) };
      // (Teil 113) the hands set it up: a low kick after a hand technique, then out
      case "lowSet":
        return { must: (c) => c.some((x, i) => x === "lowk" && i > 0 && FT[c[i - 1]] && FT[c[i - 1]].h), exit: true };
      case "kneeFinish":
        return { end: new Set(["knee"]) };
      case "hookFinish":
        return { end: new Set(["hook"]) };
      case "upperFinish":
        return { end: new Set(["upper"]) };
      case "openStance":
        return { start: ["cross"], end: new Set(isBox() ? ["hook"] : ["round", "roundh", "hook"]) };
      case "tallOpp":
        // a body hit; a combination without a body punch gets one where it fits (toBody, 30.11.2026)
        return { must: (c) => c.some((x) => FT[x] && FT[x].body), exit: true };
      case "shortOpp":
        return { must: (c) => ["jab", "front", "side"].includes(c[0]) && !c.some((x) => FT[x] && FT[x].r === "C"), exit: true };
      // Teil 87: a feint before the combination; against an opponent who keeps moving away: cut off his way first
      case "feint":
        return { pre: "feint" };
      case "cutRing":
        return { pre: "cut" };
      case "kickFake":
        // (after the fake a real kick has to come)
        return { pre: "fakek", must: (c) => c.some((x) => FT[x] && FT[x].k) };
      default:
        return {};
    }
  }
  /* the combinations of the grading programme (BFVKB/WAKO, adults, stages 1–5) as the start of a combo (Betreiber
     29.11.2026): technique.side, the stage. Only those that keep the movement rules and sides of the builder are used –
     e.g. "jab – punch – rear roundhouse kick" (two on the right) does not; the builder then carries them on. */
  const EXAM_SEEDS = [
    [1, "jab.L cross.R"], [1, "cross.R jab.L"], [1, "jab.L cross.R jab.L"],
    [2, "jab.L hook.R"], [2, "hook.L cross.R"], [2, "cross.R hook.L"], [2, "hook.L hook.R"], [2, "hook.R hook.L"],
    [3, "jab.L upper.R"], [3, "hook.R upper.L"], [3, "hook.L upper.R"], [3, "upper.R hook.L"], [3, "upper.R jab.L"],
    [4, "jab.L jab.L"], [4, "jab.L hook.L"], [4, "upper.R hook.R jab.L"],
    [1, "jab.L cross.R front.R"], [1, "front.L jab.L cross.R jab.L"], [1, "jab.L cross.R jab.L front.L"],
    [2, "jab.L cross.R round.L"], [2, "round.L cross.R hook.L"], [2, "jab.L cross.R round.R"],
    [3, "side.L jab.L cross.R jab.L"], [3, "jab.L cross.R jab.L back.R"], [3, "side.L back.R"],
    [4, "axe.L cross.R"],
    [5, "jab.L sweep.R"], [5, "jab.L cross.R sweep.L"], [5, "jab.L cross.R hookk.L"], [5, "jab.L cross.R hookk.R"], [5, "jab.L cross.R jab.L shook.R"],
  ].map(([st, s]) => ({ st, c: s.split(" ").map((x) => x.split(".")[0]), sd: s.split(" ").map((x) => x.split(".")[1]) }));
  function examSeed(allowed, len, ctx, start) {
    const lvl = techniqueLevel() || 0,
      top = ageGroup() === "kids" ? 2 : lvl === 0 ? 2 : lvl === 1 ? 4 : 5,
      ok = EXAM_SEEDS.filter(({ st, c, sd }) => {
        if (st > top || c.length >= len[1] || !c.every((x) => allowed.has(x))) return false;
        if (start && start.some((x, i) => c[i] !== x)) return false;
        const rs = rawSides(c);
        if (rs.some((s, i) => s !== sd[i])) return false;
        const f = FT[c[0]];
        if (!f || !f.open || (ctx.lvl === 0 && f.head) || (fluentOn(ctx) && !FLUENT_OPEN.has(c[0]))) return false;
        for (let i = 1; i < c.length; i++) if (!flowW(c.slice(0, i), c[i], ctx)) return false;
        return true;
      });
    return ok.length ? ok[Math.floor(Math.random() * ok.length)].c : null;
  }
  /* which hands and feet a kind of round allows (a wrist or shoulder limit on the bag: kicks only; a knee or ankle
     limit on the bag: punches only) */
  function kindLimits(kind) {
    const lim = S.profile.limits,
      ka = kneeAnk(),
      kickOnly = !isBox() && ((kind === "bag" && (lim.includes("wrist") || lim.includes("elbow"))) || (lim.includes("shoulder") && (kind === "bag" || kind === "pads"))),
      handOnly = !isBox() && !kickOnly && ka && kind === "bag";
    return { kickOnly, handOnly };
  }
  /* Grundlagen festigen (Betreiber 01.12.2026): familiar tasks come back – the combinations of this week's other units of
     the same sport (and discipline or style) at the same level, most frequent first. Own club combos, defence and range
     rounds are not taken. */
  function weekCombos() {
    if (!buildDate || !S.sessions) return [];
    const mon = monday(parse(buildDate)),
      from = iso(mon),
      to = iso(addDays(mon, 6)),
      sp = buildSport || mainSport(),
      cnt = new Map();
    for (const [ds, s] of Object.entries(S.sessions)) {
      // (Teil 127: the units of the same level – every level has its combinations of the week now)
      if (ds < from || ds > to || ds === buildDate || !s || !Array.isArray(s.blocks) || (s.techniqueLevel ?? 0) !== techSpec().lvl) continue;
      if ((s.sport || mainSport()) !== sp) continue;
      if (sp === "taekwondo" && (s.tstyle || tkdStyle()) !== tkdUnitStyle()) continue;
      if (sp === "kickboxing" && (s.disc || S.profile.disc) !== discOf()) continue;
      for (const b of s.blocks)
        for (const it of b.items || []) {
          if (it.kind !== "round" || !Array.isArray(it.combo) || it.mine || it.evade || it.dist) continue;
          const c0 = noPre(it.combo),
            c = ["step", "stepb"].includes(c0[c0.length - 1]) ? c0.slice(0, -1) : c0.slice(),
            k = c.join();
          if (c.length) cnt.set(k, { c, n: ((cnt.get(k) || {}).n || 0) + 1 });
        }
    }
    return [...cnt.values()].sort((x, y) => y.n - x.n).map((x) => x.c);
  }
  /* does a combination (from another unit) still fit this round: the techniques of the kind, the movement rules, the
     theme, short on time, the mixed group; length as the level says (len = other range) */
  function comboFits(c1, kind, theme, len = techSpec().len) {
    if (!Array.isArray(c1) || !c1.length) return false;
    const c0 = noPre(c1),
      c = ["step", "stepb"].includes(c0[c0.length - 1]) ? c0.slice(0, -1) : c0;
    if (!c.length) return false;
    const n = actN(c);
    if (n < len[0] || n > len[1]) return false;
    if (isTkd()) {
      const M = tkm(),
        ctx = tkdCtx();
      if (!c.every((x) => M.allowed(x, ctx)) || ((lowTime() || S.profile.limits.includes("shoulder") || S.profile.limits.includes("wrist") || S.profile.limits.includes("elbow")) && c.some((x) => M.HEAD.has(x) || (M.HANDS && M.HANDS.has(x)))))
        return false;
      return flowOk(c) && (!theme || !theme.kick || hasKick(c, theme.kick, M));
    }
    const { kickOnly, handOnly } = kindLimits(kind),
      allowed = kbAllowed({ kickOnly, handOnly, noHead: lowTime() }),
      ctx = flowCtx(kickOnly ? { kickOnly } : {});
    if (!c.every((x) => allowed.has(x)) || !flowOk(c, ctx)) return false;
    if (grpLk() && c.includes("lowk") && !flowOk(c.map((x) => (x === "lowk" ? "round" : x)), ctx)) return false;
    if (kickOnly || handOnly) return true;
    const fs = focusSpec(theme),
      sp = techSpec();
    if (fs.start && fs.start.some((x, i) => c[i] !== x)) return false;
    if (fs.end && !fs.end.has(c[c.length - 1])) return false;
    if (fs.must && !fs.must(c)) return false;
    return !allowed.size || ![...allowed].some((x) => KICKS.has(x)) || lcfcOk(c.filter((x) => FT[x]), flowCtx({ simple: sp.lvl === 0 && !sp.kid }));
  }
  /* one combo for a kickboxing or boxing round: kind (shadow, bag, pads) and the focus of the unit; o.must = a
     technique that has to be in it, o.len = other length, o.avoid = combos the unit has already */
  function flowCombo(kind, theme, o = {}) {
    if (isTkd()) return tkdFlow(kind, !!o.noHead, theme, o);
    const p = S.profile,
      lim = p.limits,
      ka = kneeAnk(),
      { kickOnly, handOnly } = kindLimits(kind),
      allowed = kbAllowed({ kickOnly, handOnly, noHead: o.noHead || lowTime(), must: o.must });
    const fs = kickOnly || handOnly ? {} : focusSpec(theme),
      // a mixed group: a combination with a low kick also runs with the roundhouse kick to the body instead
      gOk = grpLk() ? (c) => !c.includes("lowk") || flowOk(c.map((x) => (x === "lowk" ? "round" : x)), flowCtx(kickOnly ? { kickOnly } : {})) : null,
      must1 = o.must ? (c) => c.includes(o.must) && (!fs.must || fs.must(c)) : fs.must,
      sp = techSpec(),
      lOk = (c) => kickOnly || handOnly || ![...allowed].some((x) => KICKS.has(x)) || lcfcOk(c.filter((x) => FT[x]), flowCtx({ simple: sp.lvl === 0 && !sp.kid })),
      must0 = (c) => (!gOk || gOk(c)) && lOk(c) && (!must1 || must1(c)),
      must = o.mustFn ? (c) => o.mustFn(c) && (!must0 || must0(c)) : must0,
      // boxing with a wrist or shoulder limit: light work – the short end (4 actions; never above the level, 01.12.2026)
      len = o.len || (isBox() && (lim.includes("wrist") || lim.includes("shoulder")) && ageGroup() !== "kids" ? [Math.min(4, sp.len[1]), Math.min(4, sp.len[1])] : sp.len.slice()),
      base = { allowed, len, ctx: { kickOnly }, avoid: o.avoid };
    // kick chains (7f): from level 1 about every fifth combo only kicks – not for children, not with a knee/ankle limit;
    // "more boxing" fewer, "more kicks" more; not in Light and Full Contact – there kick on kick needs a purpose (30.11.2026);
    // (30.11.2026, later: no kick chains in kickboxing at all – kick on kick is not on the fluent list)
    const chainP = p.focus === "box" ? 0.08 : p.focus === "kick" ? 0.3 : 0.22;
    if (!kickOnly && !handOnly && !isBox() && !o.must && !o.len && !fs.start && !fs.end && !fs.must && techniqueLevel() >= 1 && ageGroup() !== "kids" && !ka && !["lc", "fc"].includes(discOf()) && !fluentOn(flowCtx()) && Math.random() < chainP) {
      const kc = flowGen({ allowed: new Set([...allowed].filter((x) => KICKS.has(x))), len: [Math.min(4, sp.len[1]), Math.min(5, sp.len[1])], ctx: { kickOnly: true }, avoid: o.avoid, must: gOk });
      if (kc) return kc;
    }
    const st0 = o.start || (fs.start && fs.start.every((x) => allowed.has(x)) ? fs.start : null),
      // Light Contact (30.11.2026): hit and out – about every third combo ends with the step out
      spec0 = { ...base, start: st0, end: fs.end && [...fs.end].some((x) => allowed.has(x)) ? fs.end : null, must, exit: (fs.exit || (discOf() === "lc" && !isBox() && !isTkd() && !kickOnly && !handOnly && Math.random() < 0.35)) && !o.noExit },
      // a combination of the grading programme as the start – about every third combo
      seed = !o.start && !kickOnly && !handOnly && Math.random() < 0.35 ? examSeed(allowed, len, flowCtx(), st0) : null,
      first = () => (seed && flowGen({ ...spec0, start: seed })) || flowGen(spec0);
    // Teil 87: the feint or the cut-off before the combination
    const pre = (x) => (x && fs.pre && x[0] !== fs.pre ? [fs.pre, ...x] : x);
    // strict (partner theme blocks, 28.11.2026): the theme is never dropped – no combo rather than one without it
    if (o.strict) return pre(toBody(first(), theme));
    const one = () =>
      first() ||
      flowGen({ ...base, must: o.must ? (c) => c.includes(o.must) && (!gOk || gOk(c)) && lOk(c) : (c) => (!gOk || gOk(c)) && lOk(c) }) ||
      flowGen({ ...base, len: [2, Math.max(2, len[1])], must: gOk });
    const c = one();
    return pre(toBody(c, theme) || (kickOnly ? ["front", "round"] : handOnly || isBox() ? ["jab", "cross"] : ["jab", "cross"]));
  }
  /* against the taller opponent (30.11.2026): inside, under the long arms – a combo without a body punch gets its last
     cross (or a jab that does not end it) to the body – same side, same distance, so the movement stays right */
  function toBody(c, theme) {
    if (!c || !theme || theme.id !== "tallOpp" || c.some((x) => FT[x] && FT[x].body && FT[x].h)) return c;
    const i = c.lastIndexOf("cross") >= 0 ? c.lastIndexOf("cross") : c.slice(0, -1).lastIndexOf("jab");
    if (i < 0) return c;
    const d = c.map((x, k) => (k === i ? (x === "cross" ? "crossb" : "jabb") : x));
    return flowOk(d) ? d : c;
  }
  /* taekwondo: kick chains by the same idea (legs alternate, spins out of a turning kick, jumps out of a kick) */
  function tkdFlow(kind, noHead, theme, o = {}) {
    const M = tkm(),
      ctx = tkdCtx(),
      lim = S.profile.limits,
      lvl = techniqueLevel() || 0,
      sp = techSpec();
    let allowed = Object.keys(M.TECH).filter((x) => M.allowed(x, ctx) && fkOf(x) && !["stepb", "steps"].includes(x));
    if (lim.includes("wrist") || lim.includes("shoulder")) allowed = allowed.filter((x) => !TKDT.HANDS.has(x) && !(M.HANDS && M.HANDS.has(x)) && x !== "dung" && x !== "jir");
    if (noHead || lowTime()) allowed = allowed.filter((x) => !M.HEAD.has(x));
    // spinning hook and jumping kicks (7h): about every fifth combo – with 4–7 actions they would come in most of them
    // (01.12.2026: Grundlagen festigen without them; Betreiber 02.12.2026: from Kurze Kombinationen sicher on planned as
    // before)
    const SJ = ["dhu", "ttdol", "ttyeop"],
      sj = allowed.filter((x) => SJ.includes(x)),
      basics = sp.lvl === 0 && !sp.kid,
      wantSJ = !basics && sj.length && Math.random() < 0.2;
    if (!wantSJ) allowed = allowed.filter((x) => !SJ.includes(x));
    const need = (noHead || M === ITFT ? 1 : 2) + lvl,
      kicks = lvl >= 1 && Math.random() < 0.75 ? need : Math.max(2, need - 1),
      hi = o.len ? o.len[1] : sp.len[1];
    const allowSet = new Set(allowed),
      spect = M === ITFT && lvl >= 1 && !basics && Math.random() < 0.45 ? allowed.filter((x) => ITF_SPECT.has(x)) : [],
      pref = theme && theme.prefer && Math.random() < 0.75 ? theme.prefer.filter((x) => allowSet.has(x)) : [],
      kf = theme && theme.kick && Math.random() < 0.75 && allowSet.has(theme.kick) ? theme.kick : null,
      mustK = o.must || kf;
    const must = (c) =>
      (!spect.length || c.some((x) => spect.includes(x))) &&
      (!pref.length || c.some((x) => pref.includes(x))) &&
      (!mustK || hasKick(c, mustK, M)) &&
      (!wantSJ || c.some((x) => sj.includes(x)));
    const base = { allowed: allowSet, len: o.len || sp.len.slice(), kicks: ctx.kid ? 2 : Math.min(kicks, hi), maxKicks: ctx.kid ? 3 : hi, maxAct: sp.lvl < 2 ? hi : 0, ctx: {}, avoid: o.avoid };
    return (
      (o.start && flowGen({ ...base, start: o.start, must })) ||
      flowGen({ ...base, must }) ||
      flowGen({ ...base, must: mustK ? (c) => hasKick(c, mustK, M) : null }) ||
      flowGen({ ...base, kicks: 2 }) || ["ap", "dol"]
    );
  }
  /* kicks to body height (opening round at 70 %, short on time, safety net): the head kick becomes its body version –
     when that breaks the movement (a spinning hook kick turns into a back kick after a hook …), a combo of the same
     length without head kicks is built instead. Own club combos only get the body version. */
  function lowerFlow(c, kind, theme, mine) {
    const m = c.map((x) => LOWER[x] || x);
    if (mine || isTkd() || m.join() === c.join() || flowOk(m)) return m;
    // (Teil 127: a set-up in front is no action – it stays in front of the new one)
    const pre = PRE.has(c[0]) ? c[0] : null,
      c0 = noPre(c),
      n = c0[c0.length - 1] === "step" ? c0.length - 1 : c0.length;
    // (a body shot it had stays in the new one)
    const body = (x) => x.some((y) => FT[y] && FT[y].body),
      keep = body(c0);
    const nc = flowCombo(kind === "bag" || kind === "shadow" ? kind : "pads", theme, { noHead: true, len: [Math.max(2, n), Math.max(2, n)], mustFn: (x) => !keep || body(x) });
    return pre && nc && !PRE.has(nc[0]) ? [pre, ...nc] : nc;
  }
