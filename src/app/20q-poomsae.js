  /* ============ Teil 151 (Betreiber 30.12.2026): Poomsae Schritt für Schritt ============
     „Können wir die ganzen Poomsae und Formen im Taekwondo noch hinzufügen? Also inkl. Abfolge, inkl. Animationen für die
     Einzeltechniken und wie bei der Winkelarbeit die Laufbahnen?“ – the eight Taegeuk (the steps: TKDT.POOM_STEPS,
     sports/taekwondo/wt-poomsae-steps.js). One sheet per form:
       · from above the floor pattern: the way so far solid, the rest dashed, the footprints, the figure with its eyes
         (like the angle patterns, 20i-angles.js – angFig draws the figure),
       · from the front the figure with stance, arms and kicks – a block can't be seen from the side,
       · the step in words (stance, footwork, technique, Korean names), Kihap marked,
       · step by step („Weiter“/„Zurück“, a tap on a line of the list) or automatically with the voice, two tempi.
     The feet are worked out from the steps (which foot moves, the stance, the direction), so the pattern draws itself. */
  const PM_DIR = { N: [0, 1], E: [1, 0], S: [0, -1], W: [-1, 0] };
  const PM_DEG = { N: -90, E: 0, S: 90, W: 180 };
  // stance length (in step lengths) and the sideways offset of the moving foot
  const PM_LEN = { aps: 1, apk: 1.6, dwk: 1.1, beom: 0.7, jch: 1.5, moa: 0, nar: 0, dwikkoa: 0.4, ls: 0.6 };
  const PM_WID = { aps: 0.1, apk: 0.16, dwk: 0.04, beom: 0.08, jch: 0, moa: 0.16, nar: 0.44, dwikkoa: -0.14, ls: 0.12 };
  const PM_ST = {
    aps: ["Vorwärts-Gehstellung", "Walking stance", "Ap-seogi"],
    apk: ["Vorwärtsstellung", "Front stance", "Ap-kubi"],
    dwk: ["Rückwärtsstellung", "Back stance", "Dwit-kubi"],
    beom: ["Tigerstellung", "Tiger stance", "Beom-seogi"],
    jch: ["Reitstellung", "Horse-riding stance", "Juchum-seogi"],
    moa: ["Geschlossene Stellung", "Closed stance", "Moa-seogi"],
    nar: ["Parallelstellung", "Parallel stance", "Naranhi-seogi"],
    dwikkoa: ["Kreuzstellung", "Cross stance", "Dwikkoa-seogi"],
    ls: ["Winkelstellung", "L-stance", "Oen-/Oreun-seogi"],
  };
  const PM_TE = {
    arae: ["Abwehr unten", "Low block", "Arae-makgi"],
    jir: ["Fauststoß Mitte", "Middle punch", "Momtong-jireugi"],
    jirE: ["Fauststoß zum Gesicht", "Face punch", "Eolgul-jireugi"],
    an: ["Abwehr Mitte nach innen", "Inside middle block", "Momtong-an-makgi"],
    bakkat: ["Abwehr Mitte nach außen", "Outside middle block", "Momtong-bakkat-makgi"],
    eolgul: ["Abwehr oben", "High block", "Eolgul-makgi"],
    eolgulB: ["Abwehr oben nach außen", "High outside block", "Eolgul-bakkat-makgi"],
    mok: ["Handkantenschlag zum Hals", "Knife-hand strike to the neck", "Sonnal-mok-chigi"],
    sonnal: ["Handkantenabwehr", "Knife-hand block", "Sonnal-makgi"],
    sonnalB: ["Handkantenabwehr nach außen", "Knife-hand outside block", "Hansonnal-momtong-bakkat-makgi"],
    sonnal2: ["Doppel-Handkantenabwehr", "Double knife-hand block", "Sonnal-momtong-makgi"],
    sonnalA2: ["Doppel-Handkantenabwehr unten", "Low double knife-hand block", "Sonnal-arae-makgi"],
    spear: ["Fingerspitzenstich, die andere Hand drückt", "Spear-hand thrust, the other hand presses", "Pyeonsonkkeut-sewo-tzireugi"],
    jebi: ["Schwalbenschlag: Abwehr oben und Handkante zum Hals", "Swallow strike: high block and knife-hand to the neck", "Jebipum-mok-chigi"],
    deung: ["Faustrückenschlag nach vorn", "Backfist front strike", "Deung-jumeok-ap-chigi"],
    deungB: ["Faustrückenschlag nach außen", "Backfist outward strike", "Deung-jumeok-bakkat-chigi"],
    hammer: ["Hammerfaust abwärts", "Hammer fist downward strike", "Me-jumeok-naeryeo-chigi"],
    elbowD: ["Ellbogen-Drehschlag", "Turning elbow strike", "Palkup-dollyeo-chigi"],
    elbT: ["Ellbogen in die offene Hand", "Elbow into the open hand", "Palkup-pyojeok-chigi"],
    elbT2: ["Ellbogen in die offene Hand", "Elbow into the open hand", "Palkup-pyojeok-chigi"],
    bitureo: ["Handkanten-Drehabwehr oben", "High twisting knife-hand block", "Hansonnal-eolgul-bitureo-makgi"],
    hecheoA: ["Öffnende Abwehr unten", "Low opening block", "Arae-hecheo-makgi"],
    hecheo: ["Öffnende Abwehr Mitte", "Middle opening block", "Momtong-hecheo-makgi"],
    gawi: ["Scherenabwehr", "Scissors block", "Gawi-makgi"],
    xlow: ["Kreuzabwehr unten", "Low cross block", "Eotgeoreo-arae-makgi"],
    up2: ["Doppelter Aufwärtshaken", "Double uppercut", "Du-jumeok-jeocheo-jireugi"],
    bojumeok: ["Bedeckte Faust", "Covered fist", "Bo-jumeok"],
    oesan: ["Einseitiger Bergblock", "Single mountain block", "Oesanteul-makgi"],
    teok: ["Ziehender Haken zum Kinn", "Pulling uppercut to the chin", "Danggyeo-teok-jireugi"],
    batang: ["Handballen-Abwehr nach innen", "Palm-heel inside block", "Batangson-momtong-an-makgi"],
    batangG: ["Unterstützte Handballen-Abwehr", "Supported palm-heel block", "Batangson-geodeureo-an-makgi"],
    geoB: ["Unterstützte Abwehr nach außen", "Supported outside block", "Momtong-geodeureo-bakkat-makgi"],
    geoA: ["Unterstützte Abwehr unten", "Supported low block", "Geodeureo-arae-makgi"],
    sonnalY: ["Handkantenabwehr zur Seite", "Knife-hand side block", "Hansonnal-yeop-makgi"],
    yeopJ: ["Fauststoß zur Seite", "Side punch", "Yeop-jireugi"],
  };
  const PM_KI = {
    ap: ["Vorwärtstritt", "Front kick", "Ap-chagi"],
    yeop: ["Seitwärtstritt", "Side kick", "Yeop-chagi"],
    dol: ["Halbkreistritt", "Roundhouse kick", "Dollyeo-chagi"],
    knee: ["Kniestoß, beide Hände ziehen", "Knee strike, both hands pull", "Mureup-chigi"],
    pyo: ["Zieltritt in die eigene Hand", "Target kick into your own hand", "Pyojeok-chagi"],
    jump2: ["Gesprungener Doppel-Vorwärtstritt", "Jumping double front kick", "Dubal-dangsang-ap-chagi"],
    jumpA: ["Vorwärtstritt, dann gesprungener Vorwärtstritt", "Front kick, then jumping front kick", "Ap-chagi – Twieo-ap-chagi"],
  };
  /* ---- the arms from the front: elbow e and hand h as [out, y] – out away from the middle towards the arm's own side ---- */
  const PM_POSE = {
    ready: { e: [22, 84], h: [8, 104], g: "fist" },
    hip: { e: [25, 84], h: [19, 96], g: "fist" },
    guard: { e: [22, 76], h: [12, 62], g: "fist" },
    jir: { e: [13, 63], h: [2, 67], g: "fist" },
    jirE: { e: [12, 52], h: [2, 44], g: "fist" },
    arae: { e: [24, 88], h: [25, 118], g: "fist" },
    an: { e: [14, 80], h: [2, 55], g: "fist" },
    bakkat: { e: [24, 81], h: [22, 54], g: "fist" },
    eolgul: { e: [28, 34], h: [-8, 24], g: "fist" },
    eolgulB: { e: [25, 58], h: [22, 34], g: "fist" },
    mok: { e: [20, 58], h: [1, 50], g: "knife" },
    sonnal: { e: [24, 80], h: [23, 54], g: "knife" },
    sonnalG: { e: [18, 82], h: [-2, 76], g: "knife" },
    sonnalA: { e: [25, 90], h: [26, 114], g: "knife" },
    sonnalAr: { e: [18, 88], h: [2, 100], g: "knife" },
    spear: { e: [12, 66], h: [0, 62], g: "spear" },
    press: { e: [20, 80], h: [-8, 73], g: "palm" },
    jebiH: { e: [28, 34], h: [-8, 24], g: "knife" },
    deung: { e: [14, 58], h: [2, 44], g: "fist" },
    deungB: { e: [17, 56], h: [31, 42], g: "fist" },
    hammer: { e: [22, 62], h: [8, 71], g: "fist" },
    elbowD: { e: [-2, 60], h: [14, 60], g: "fist", el: 1 },
    tgt: { e: [14, 64], h: [-2, 60], g: "palm" },
    elbT: { e: [2, 61], h: [16, 58], g: "fist", el: 1 },
    elbT2: { e: [31, 58], h: [11, 58], g: "fist", el: 1 },
    tgt2: { e: [-12, 62], h: [-34, 58], g: "palm" },
    bitureo: { e: [14, 62], h: [5, 40], g: "knife" },
    hecheoA: { e: [24, 90], h: [29, 118], g: "fist" },
    hecheo: { e: [26, 80], h: [21, 52], g: "fist" },
    xlow: { e: [16, 92], h: [-4, 112], g: "fist" },
    up2: { e: [18, 84], h: [8, 66], g: "fist" },
    kneeP: { e: [18, 86], h: [6, 104], g: "fist" },
    bojR: { e: [22, 66], h: [1, 50], g: "fist" },
    bojL: { e: [22, 66], h: [1, 48], g: "palm" },
    oesanH: { e: [34, 54], h: [34, 31], g: "fist" },
    teokU: { e: [10, 62], h: [2, 44], g: "fist" },
    teokP: { e: [6, 68], h: [-14, 56], g: "fist" },
    batang: { e: [14, 78], h: [2, 56], g: "palm" },
    batangS: { e: [20, 86], h: [3, 80], g: "fist" },
    geoS: { e: [18, 84], h: [2, 76], g: "fist" },
    sonnalY: { e: [32, 62], h: [44, 48], g: "knife" },
    yeopJ: { e: [36, 56], h: [54, 56], g: "fist" },
  };
  // where an arm starts from (the chamber) – from the other side, from above, from the hip
  const PM_CH = {
    arae: { e: [10, 70], h: [-14, 56] },
    geoA: { e: [10, 70], h: [-14, 56] },
    an: { e: [34, 62], h: [34, 44] },
    batang: { e: [30, 60], h: [34, 46] },
    bakkat: { e: [8, 84], h: [-10, 92] },
    sonnal: { e: [8, 84], h: [-10, 92] },
    eolgul: { e: [12, 84], h: [-8, 92] },
    eolgulB: { e: [8, 84], h: [-10, 92] },
    jebiH: { e: [12, 84], h: [-8, 92] },
    hammer: { e: [24, 40], h: [20, 22] },
    mok: { e: [30, 52], h: [40, 44] },
    elbowD: { e: [32, 70], h: [30, 56] },
    deungB: { e: [8, 64], h: [-12, 58] },
    sonnalY: { e: [8, 70], h: [-12, 60] },
  };
  /* the two arms of a technique: the acting arm X and the other one */
  function pmArms(code, X) {
    const O = X === "L" ? "R" : "L",
      two = (a, b) => ({ [X]: a, [O]: b });
    switch (code) {
      case "sonnal2":
        return two("sonnal", "sonnalG");
      case "sonnalB":
        return two("sonnal", "hip");
      case "sonnalA2":
        return two("sonnalA", "sonnalAr");
      case "spear":
        return two("spear", "press");
      case "jebi":
        return two("jebiH", "mok");
      case "elbT":
        return two("elbT", "tgt");
      case "elbT2":
        return two("elbT2", "tgt2");
      case "gawi":
        return two("arae", "bakkat");
      case "oesan":
        return two("oesanH", "arae");
      case "teok":
        return two("teokU", "teokP");
      case "batangG":
        return two("batang", "batangS");
      case "geoB":
        return two("bakkat", "geoS");
      case "geoA":
        return two("arae", "geoS");
      case "hecheoA":
      case "hecheo":
      case "xlow":
      case "up2":
        return { R: code, L: code };
      case "bojumeok":
        return { R: "bojR", L: "bojL" };
      default:
        return two(PM_POSE[code] ? code : "guard", "hip");
    }
  }
  const PM_PUNCH = new Set(["jir", "jirE", "spear", "deung", "teokU", "yeopJ"]);
  /* ---- the steps as states: feet (in step lengths, x right, y forwards), facing, stance, arms, kick, words ---- */
  const pmAdd = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const pmLeft = (d) => [-d[1], d[0]];
  const pmRight = (d) => [d[1], -d[0]];
  function pmParse(s) {
    const [f, st, ld, m, te, ...fl] = s.split(" "),
      o = { f, st, ld, m, te: te === "-" ? null : te.split(".")[0], side: te === "-" ? null : te.split(".")[1] };
    for (const x of fl) {
      const [k, v] = x.split(":");
      if (k === "k") {
        const [kn, kl, back] = v.split(".");
        o.k = { n: kn, l: kl, back: back === "back" };
      } else if (k === "j") o.j = +v;
      else if (k === "sh") o.sh = v.split(",").map(Number);
      else if (k === "t") o.t = v;
      else if (k === "lk") o.lk = v;
      else if (k === "sl") o.sl = 1;
      else if (k === "ki") o.ki = 1;
    }
    return o;
  }
  const PM_CACHE = {};
  function pmBuild(id) {
    if (PM_CACHE[id]) return PM_CACHE[id];
    const src = id.startsWith("wt:") ? (TKDT.POOM_STEPS || {})[id.slice(3)] : null;
    if (!src) return null;
    let L = [-0.22, 0],
      R = [0.22, 0],
      f = "N",
      arms = { R: "ready", L: "ready" };
    const out = [{ L, R, f, st: "nar", ld: "-", arms, deg: PM_DEG.N, turn: 0, ready: 1 }];
    for (const s of src) {
      const o = pmParse(s),
        d = PM_DIR[o.f],
        prevF = f;
      // the foot that moves, around the one that stays
      const place = (X) => {
        const Y = X === "L" ? R : L,
          sideV = X === "L" ? pmLeft(d) : pmRight(d),
          len = PM_LEN[o.st],
          w = PM_WID[o.st];
        if (o.st === "moa" || o.st === "nar") return pmAdd(Y, sideV, w);
        if (o.st === "jch") return pmAdd(Y, d, X === o.ld ? len : -len);
        return pmAdd(pmAdd(Y, d, X === o.ld ? len : -len), sideV, w);
      };
      if (o.m === "L") L = place("L");
      else if (o.m === "R") R = place("R");
      if (o.sh) (L = pmAdd(L, o.sh)), (R = pmAdd(R, o.sh));
      if (o.j) (L = pmAdd(L, d, o.j)), (R = pmAdd(R, d, o.j));
      f = o.f;
      // the turn: the short way; 180° to the side of the moving foot (on the spot: right); t:270L/R the long way
      let turn = ((PM_DEG[f] - PM_DEG[prevF] + 540) % 360) - 180;
      if (Math.abs(turn) === 180) turn = o.m === "L" ? -180 : 180;
      if (o.t === "270L") turn = -270;
      if (o.t === "270R") turn = 270;
      if (o.te) arms = pmArms(o.te, o.side);
      else if (o.k && o.k.n === "knee") arms = { R: "kneeP", L: "kneeP" };
      // a horse-riding stance faces sideways: the front foot's side towards the technique
      const deg = o.st === "jch" ? PM_DEG[f] + (o.ld === "R" ? -90 : 90) : PM_DEG[f];
      out.push({ ...o, L, R, arms, deg, turn });
    }
    // the screen: the pattern fits the box, forwards is up
    const xs = out.flatMap((s) => [s.L[0], s.R[0]]),
      ys = out.flatMap((s) => [s.L[1], s.R[1]]),
      x0 = Math.min(...xs) - 0.9,
      x1 = Math.max(...xs) + 0.9,
      y0 = Math.min(...ys) - 0.9,
      y1 = Math.max(...ys) + 0.9,
      U = Math.min(226 / (x1 - x0), 182 / (y1 - y0), 30);
    const res = { id, steps: out, U, ox: 120 - ((x0 + x1) / 2) * U, oy: 112 + ((y0 + y1) / 2) * U };
    PM_CACHE[id] = res;
    return res;
  }
  const pmScr = (P, p) => [P.ox + p[0] * P.U, P.oy - p[1] * P.U];
  /* ---- words ---- */
  const pmLg = () => (S.profile.lang === "de" ? 0 : 1);
  const PM_WAY = { N: ["nach vorn", "forwards"], E: ["nach rechts", "to the right"], S: ["nach hinten", "backwards"], W: ["nach links", "to the left"] };
  const pmSideW = (x, lg) => (x === "L" ? ["links", "left"][lg] : ["rechts", "right"][lg]);
  function pmFoot(P, i, lg) {
    const s = P.steps[i],
      p = P.steps[i - 1],
      de = lg === 0;
    if (!s.m || s.m === "-") {
      if (s.turn) return de ? `Auf der Stelle drehen, Blick ${PM_WAY[s.f][0]}` : `Turn on the spot, eyes ${PM_WAY[s.f][1]}`;
      return "";
    }
    const foot = s.m === "L" ? (de ? "linker Fuß" : "left foot") : de ? "rechter Fuß" : "right foot";
    if (s.turn) {
      const a = Math.abs(s.turn),
        dir = s.turn < 0 ? (de ? "links" : "left") : de ? "rechts" : "right";
      const eye = s.lk || s.f;
      return de ? `Drehung nach ${dir} (${a}°), ${foot} – Blick ${PM_WAY[eye][0]}` : `Turn ${dir} (${a}°), ${foot} – eyes ${PM_WAY[eye][1]}`;
    }
    const d = PM_DIR[s.f],
      was = s.m === "L" ? p.L : p.R,
      now = s.m === "L" ? s.L : s.R,
      fw = (now[0] - was[0]) * d[0] + (now[1] - was[1]) * d[1];
    if (fw > 0.3) return de ? `Schritt vor, ${foot}` : `Step forwards, ${foot}`;
    if (fw < -0.3) return de ? `${foot[0].toUpperCase() + foot.slice(1)} zurück` : `${foot[0].toUpperCase() + foot.slice(1)} back`;
    return de ? `${foot[0].toUpperCase() + foot.slice(1)} heranziehen` : `Draw the ${foot} in`;
  }
  function pmStance(s, lg) {
    const x = PM_ST[s.st],
      kor = s.st === "ls" ? (s.ld === "L" ? "Oen-seogi" : "Oreun-seogi") : x[2],
      fr = s.ld === "L" || s.ld === "R" ? (s.st === "jch" ? "" : lg === 0 ? `, ${s.ld === "L" ? "links" : "rechts"} vorn` : `, ${s.ld === "L" ? "left" : "right"} foot in front`) : "";
    return `${x[lg]} (${kor})${fr}`;
  }
  function pmTech(s, lg) {
    const a = [];
    if (s.k) a.push(`${PM_KI[s.k.n][lg]} ${s.k.n === "jump2" || s.k.n === "jumpA" ? "" : pmSideW(s.k.l, lg)}`.trim() + ` (${PM_KI[s.k.n][2]})`);
    // the side goes with the technique, before a clause („Fingerspitzenstich rechts, die andere Hand drückt“)
    if (s.te) {
      const nm = PM_TE[s.te][lg],
        sw = s.te === "hecheoA" || s.te === "hecheo" || s.te === "xlow" || s.te === "up2" || s.te === "bojumeok" ? "" : pmSideW(s.side, lg);
      a.push(`${sw ? (/[,:]/.test(nm) ? nm.replace(/([,:])/, ` ${sw}$1`) : `${nm} ${sw}`) : nm} (${PM_TE[s.te][2]})`);
    }
    return a.join(lg === 0 ? ", dann " : ", then ");
  }
  function pmLine(P, i, lg = pmLg()) {
    const s = P.steps[i];
    if (s.ready) return lg === 0 ? "Bereitschaft: Parallelstellung (Naranhi-seogi), Fäuste vor dem Gürtel (Junbi)" : "Ready: parallel stance (Naranhi-seogi), fists in front of the belt (Junbi)";
    const parts = [pmFoot(P, i, lg), pmStance(s, lg), pmTech(s, lg)].filter(Boolean);
    if (s.lk && !s.turn) parts.push(lg === 0 ? `Blick ${PM_WAY[s.lk][0]}` : `eyes ${PM_WAY[s.lk][1]}`);
    if (s.sl) parts.push(lg === 0 ? "langsam, mit Spannung" : "slowly, with tension");
    return parts.join(" · ");
  }
  // what the voice says: the number and the technique (the kick first)
  function pmSay(P, i, lg = pmLg()) {
    const s = P.steps[i];
    if (s.ready) return lg === 0 ? "Junbi" : "Junbi";
    const a = [];
    if (s.k) a.push(PM_KI[s.k.n][lg]);
    if (s.te) a.push(PM_TE[s.te][lg]);
    return `${i}. ${a.join(", ") || PM_ST[s.st][lg]}${s.ki ? ". Kihap!" : ""}`;
  }
  /* ---- the timing of one step: legs (or the kick), then the arms ---- */
  const pmDur = (s, tempo) => (s.ready ? 0.6 : (s.sl ? 3.2 : s.k ? 1.7 : 1.15)) * (tempo === "slow" ? 1.7 : 1);
  const pmEase = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  const pmSeg = (u, a, b) => pmEase((u - a) / (b - a));
  const pmLerp = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  function pmPhase(s, u) {
    if (s.k) return { kick: u < 0.62 ? u / 0.62 : 1, legs: s.k.back ? (s.m && s.m !== "-" ? pmSeg(u, 0.62, 0.8) : 1) : pmSeg(u, 0.5, 0.72), ch: pmSeg(u, 0.55, 0.72), arm: pmSeg(u, 0.72, 0.96) };
    return { kick: 0, legs: pmSeg(u, 0, 0.45), ch: pmSeg(u, 0, 0.4), arm: pmSeg(u, 0.4, 0.85) };
  }
  /* ---- from above ---- */
  const PM_PAL = { body: SK.W, head: "#d9d4cc", foot: "#cfc9c0", arm: "#e6e1d9", gl: SK.BAND };
  function pmTopState(P, i, u) {
    const s = P.steps[i],
      p = P.steps[Math.max(0, i - 1)],
      ph = pmPhase(s, u),
      lf = pmScr(P, pmLerp(p.L, s.L, ph.legs)),
      rf = pmScr(P, pmLerp(p.R, s.R, ph.legs)),
      c = [(lf[0] + rf[0]) / 2, (lf[1] + rf[1]) / 2];
    // the facing turns the way the step turns (the short way, 180° to the side of the foot, or 270°); a horse-riding
    // stance adds its quarter turn
    const delta = s.ready ? 0 : s.turn + (s.deg - PM_DEG[s.f]) - (p.deg - PM_DEG[p.f]),
      f = p.deg + delta * ph.legs;
    const kk = s.k && ph.kick > 0 && ph.kick < 1 ? { l: s.k.l === "R" ? "r" : "l", e: Math.sin(Math.PI * ph.kick) } : null,
      punch = (x) => (PM_PUNCH.has(s.arms[x]) ? ph.arm * 0.5 : 0);
    return { x: c[0], y: c[1], f, st: s.ld === "R" ? "s" : "o", lf, rf, lh: punch("L"), rh: punch("R"), kk, low: s.st === "jch" || s.st === "dwikkoa" ? 0.5 : 0 };
  }
  function pmTopSvg(P, i, u) {
    let h = "";
    const n = (v) => v.toFixed(1),
      seg = (a, b, att) => `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" ${att}/>`;
    h += `<text x="120" y="12" text-anchor="middle" fill="${SK.BRASS}" font-size="9" font-weight="700" letter-spacing="1">${pmLg() === 0 ? "VORN" : "FRONT"}</text>`;
    // the floor pattern: the line of every stance (from the foot that stays to the one that moved) – together they draw
    // the pattern; still to come dashed, done in brass
    const lines = P.steps.map((s, k) => (k && s.m && s.m !== "-" ? [pmScr(P, s.m === "L" ? s.R : s.L), pmScr(P, s.m === "L" ? s.L : s.R)] : null));
    lines.forEach((l, k) => l && k > i && (h += seg(l[0], l[1], 'stroke="#4a505b" stroke-width="1.6" stroke-dasharray="3 4" stroke-linecap="round"')));
    lines.forEach((l, k) => l && k <= i && (h += seg(l[0], l[1], `stroke="${SK.BRASS}" stroke-width="2.2" opacity=".7" stroke-linecap="round"`)));
    const c0 = pmScr(P, [0, 0]);
    h += `<circle cx="${n(c0[0])}" cy="${n(c0[1])}" r="4" fill="none" stroke="${SK.BRASS}" stroke-width="1.6"/>`;
    // the footprints of the steps so far
    for (let k = 1; k < i; k++) {
      const s = P.steps[k];
      for (const p of [s.L, s.R]) {
        const q = pmScr(P, p);
        h += `<ellipse cx="${n(q[0])}" cy="${n(q[1])}" rx="4.6" ry="2.6" transform="rotate(${s.deg.toFixed(0)} ${n(q[0])} ${n(q[1])})" fill="${SK.W}" opacity=".13"/>`;
      }
    }
    // the figure a little smaller than in the angle patterns: the floor is bigger
    const st = pmTopState(P, i, u),
      sc = Math.min(1, P.U / 30) * 0.82;
    return h + `<g transform="translate(${n(st.x)} ${n(st.y)}) scale(${sc.toFixed(3)}) translate(${n(-st.x)} ${n(-st.y)})">${angFig(st, PM_PAL, false, true)}</g>`;
  }
  /* ---- from the front ---- */
  const PM_LEG = {
    nar: { dy: 0, f: 11 },
    moa: { dy: 0, f: 4 },
    aps: { dy: 2, f: 8 },
    apk: { dy: 8, f: 13 },
    dwk: { dy: 10, f: 10 },
    beom: { dy: 12, f: 7, toe: 1 },
    jch: { dy: 16, f: 27 },
    dwikkoa: { dy: 12, f: 6, cross: 1 },
    ls: { dy: 1, f: 10 },
  };
  const PM_KPOSE = {
    ch: { k: [8, 82], f: [11, 114] },
    ap: { k: [6, 84], f: [3, 92], big: 1 },
    yeop: { k: [34, 92], f: [66, 90] },
    dol: { k: [-8, 80], f: [-40, 74] },
    knee: { k: [4, 72], f: [8, 108] },
    pyo: { k: [-6, 78], f: [-20, 62] },
  };
  function pmLegs(s) {
    const g = PM_LEG[s.st] || PM_LEG.aps,
      cross = g.cross ? (s.ld === "R" ? "L" : "R") : null;
    return { dy: g.dy, R: cross === "R" ? -3 : g.f, L: cross === "L" ? -3 : g.f, toe: g.toe ? s.ld : null, front: s.ld };
  }
  const pmX = (side, out) => (side === "R" ? 80 - out : 80 + out);
  function pmKnee(hp, ft, side) {
    // two links of 34: the knee goes outwards
    const vx = ft[0] - hp[0],
      vy = ft[1] - hp[1],
      d = Math.hypot(vx, vy),
      mx = (hp[0] + ft[0]) / 2,
      my = (hp[1] + ft[1]) / 2;
    if (d >= 67.5) return [mx, my];
    const hh = Math.sqrt(34 * 34 - (d / 2) * (d / 2)),
      px = -vy / d,
      py = vx / d,
      outSign = side === "R" ? -1 : 1;
    const s1 = px * outSign >= 0 ? 1 : -1;
    return [mx + px * hh * s1, my + py * hh * s1];
  }
  function pmFrontSvg(P, i, u) {
    const s = P.steps[i],
      p = P.steps[Math.max(0, i - 1)],
      ph = pmPhase(s, u),
      la = pmLegs(p),
      lb = pmLegs(s),
      lift = s.k && (s.k.n === "jump2" || s.k.n === "jumpA" || s.j) ? -10 * Math.sin(Math.PI * Math.min(1, ph.kick)) : 0,
      dy = la.dy + (lb.dy - la.dy) * ph.legs + lift,
      BG = SK.BG,
      n = (v) => v.toFixed(1);
    let h = "";
    const line = (a, b, w, col) => `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${BG}" stroke-width="${w + 3.4}" stroke-linecap="round"/><line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    h += `<line x1="18" y1="162" x2="142" y2="162" stroke="#3a3f48" stroke-width="2"/>`;
    // legs (the kicking leg follows the kick)
    for (const side of ["R", "L"]) {
      const hp = [pmX(side, 9), 98 + dy],
        out = la[side] + (lb[side] - la[side]) * ph.legs,
        ft0 = [pmX(side, out), 160 - (lift < 0 ? -lift : 0)];
      let ft = ft0,
        kn = pmKnee(hp, ft0, side);
      if (s.k && (s.k.l === side || s.k.n === "jump2" || s.k.n === "jumpA") && ph.kick > 0 && ph.kick < 1) {
        const kname = s.k.n === "jump2" || s.k.n === "jumpA" ? "ap" : s.k.n,
          K = PM_KPOSE[kname] || PM_KPOSE.ap,
          C = PM_KPOSE.ch,
          v = ph.kick,
          // chamber – out – chamber – down; the double kicks: one leg after the other
          wv = s.k.n === "jump2" || s.k.n === "jumpA" ? (side === (s.k.l === "R" ? "R" : "L") ? Math.max(0, Math.sin(Math.PI * Math.min(1, v * 2))) : Math.max(0, Math.sin(Math.PI * Math.max(0, v * 2 - 1)))) : Math.sin(Math.PI * v),
          ext = pmEase(Math.min(1, wv * 1.3)),
          chm = pmEase(Math.min(1, wv * 3));
        const kp = pmLerp(pmLerp([pmX(side, 8), 128 + dy], [pmX(side, C.k[0]), C.k[1] + dy], chm), [pmX(side, K.k[0]), K.k[1] + dy], ext),
          fp = pmLerp(pmLerp(ft0, [pmX(side, C.f[0]), C.f[1] + dy], chm), [pmX(side, K.f[0]), K.f[1] + dy], ext);
        kn = kp;
        ft = fp;
      }
      h += line(hp, kn, 8.5, "#d6d0c6") + line(kn, ft, 7.5, "#d6d0c6");
      const toe = lb.toe === side && ph.legs > 0.5;
      h += `<ellipse cx="${n(ft[0])}" cy="${n(ft[1] + 1)}" rx="${lb.front === side ? 6.4 : 5.2}" ry="${toe ? 2 : 2.8}" fill="#cfc9c0" stroke="${BG}" stroke-width="1.4"/>`;
    }
    // trunk, belt
    const sy = 54 + dy,
      hy = 98 + dy;
    h += `<path d="M${pmX("R", 17)} ${n(sy)} L${pmX("L", 17)} ${n(sy)} L${pmX("L", 11)} ${n(hy)} L${pmX("R", 11)} ${n(hy)} Z" fill="${SK.W}" stroke="${BG}" stroke-width="2.6" stroke-linejoin="round"/>`;
    h += `<line x1="${pmX("R", 11.5)}" y1="${n(hy - 5)}" x2="${pmX("L", 11.5)}" y2="${n(hy - 5)}" stroke="#2b2d33" stroke-width="4"/>`;
    // arms: from the last end position through the chamber to the new one
    const pose = (k) => PM_POSE[k] || PM_POSE.guard;
    for (const side of ["R", "L"]) {
      const A = pose(p.arms[side]),
        B = pose(s.arms[side]),
        chK = s.arms[side] === "arae" && s.te === "geoA" ? "geoA" : s.arms[side],
        Cm = s.arms[side] !== p.arms[side] && PM_CH[chK] ? PM_CH[chK] : null;
      let e, hd;
      if (Cm) {
        const e1 = pmLerp(A.e, Cm.e, ph.ch),
          h1 = pmLerp(A.h, Cm.h, ph.ch);
        e = pmLerp(e1, B.e, ph.arm);
        hd = pmLerp(h1, B.h, ph.arm);
      } else {
        const v = s.k ? ph.arm : Math.max(ph.ch * 0.4, ph.arm);
        e = pmLerp(A.e, B.e, v);
        hd = pmLerp(A.h, B.h, v);
      }
      const sh = [pmX(side, 17), sy],
        E = [pmX(side, e[0]), e[1] + dy],
        H = [pmX(side, hd[0]), hd[1] + dy],
        g = ph.arm > 0.5 ? B.g : A.g;
      h += line(sh, E, 6.6, "#e6e1d9") + line(E, H, 5.8, "#e6e1d9");
      if (g === "fist") h += `<circle cx="${n(H[0])}" cy="${n(H[1])}" r="4.3" fill="#d9d4cc" stroke="${BG}" stroke-width="1.8"/>`;
      else {
        const ang = (Math.atan2(H[1] - E[1], H[0] - E[0]) * 180) / Math.PI;
        h += `<ellipse cx="${n(H[0])}" cy="${n(H[1])}" rx="${g === "palm" ? 4.6 : 6.4}" ry="${g === "palm" ? 3.8 : 2.4}" transform="rotate(${n(ang)} ${n(H[0])} ${n(H[1])})" fill="#d9d4cc" stroke="${BG}" stroke-width="1.6"/>`;
      }
      if (B.el && ph.arm > 0.8) h += `<circle cx="${n(E[0])}" cy="${n(E[1])}" r="6.5" fill="none" stroke="${SK.BRASS}" stroke-width="2"/>`;
      if (PM_PUNCH.has(s.arms[side]) && ph.arm > 0.9 && s.arms[side] !== p.arms[side]) h += `<circle cx="${n(H[0])}" cy="${n(H[1])}" r="7.5" fill="none" stroke="${SK.BRASS}" stroke-width="2"/>`;
    }
    // head – the eyes go along when they look elsewhere
    const lk = s.lk ? (s.lk === "E" ? -1 : 1) * 4 * ph.arm : 0;
    h += `<circle cx="${n(80 + lk)}" cy="${n(33 + dy)}" r="9.5" fill="#d9d4cc" stroke="${BG}" stroke-width="2.2"/>`;
    if (s.ki && ph.arm > 0.85) h += `<text x="128" y="${n(28 + dy)}" text-anchor="middle" fill="${SK.BRASS}" font-size="11" font-weight="800">Kihap!</text>`;
    return h;
  }
  /* ---- the sheet ---- */
  const PM_NAME = (id) => (id.startsWith("wt:") && TKDT.POOMSAE[id.slice(3)] ? TKDT.POOMSAE[id.slice(3)].n : id);
  function poomBtn(id) {
    if (!pmBuild(id)) return "";
    return `<button type="button" class="btn sec pmopen" data-poomopen="${esc(id)}">${pmLg() === 0 ? "Ablauf ansehen" : "Watch the sequence"}</button>`;
  }
  function poomSheetHtml(id) {
    const P = pmBuild(id);
    if (!P) return "";
    const lg = pmLg(),
      de = lg === 0,
      n = P.steps.length - 1;
    const list = P.steps.map((s, k) => `<li data-pmi="${k}"${k === 0 ? ' class="now"' : ""}><span class="pmn">${k || "·"}</span>${esc(pmLine(P, k, lg))}${s.ki ? ` <b class="pmki">Kihap</b>` : ""}</li>`).join("");
    return `<div class="pmbox" data-pmid="${esc(id)}"><div class="pmhead"><span class="pmcount">0 / ${n}</span><span class="sub">${de ? "Von oben die Laufbahn, rechts die Technik von vorn" : "From above the floor pattern, right the technique from the front"}</span></div><div class="pmviews"><svg class="sketch pmtop" viewBox="0 0 240 210" data-poom="${esc(id)}" role="img" aria-label="${esc(PM_NAME(id))}"><g class="fm">${pmTopSvg(P, 0, 1)}</g></svg><svg class="sketch pmfront" viewBox="0 0 160 170" aria-hidden="true"><g class="fm">${pmFrontSvg(P, 0, 1)}</g></svg></div><div class="pmnow">${esc(pmLine(P, 0, lg))}</div><div class="pmctl"><button type="button" class="btn sec" data-pmgo="prev">◀ ${de ? "Zurück" : "Back"}</button><button type="button" class="btn" data-pmgo="play">${de ? "▶ Automatisch" : "▶ Auto"}</button><button type="button" class="btn sec" data-pmgo="next">${de ? "Weiter" : "Next"} ▶</button><button type="button" class="btn sec" data-pmgo="tempo">${de ? "Tempo: normal" : "Tempo: normal"}</button></div><ol class="pmlist">${list}</ol><span class="sub">${
      de
        ? "Ein Schritt ist hier eine Technik – die offizielle Zählung (Kukkiwon) fasst manche zusammen. Kleine Unterschiede zwischen Schulen gibt es; im Zweifel gilt, was dein Trainer zeigt. Mit Ansage: das Handy nicht stumm schalten."
        : "One step here is one technique – the official count (Kukkiwon) groups some of them. Schools differ in small details; if in doubt, what your coach shows counts. With the voice: don't mute the phone."
    }</span></div>`;
  }
  // the state of a running sheet lives on its svg
  function pmStateOf(el) {
    if (!el._pm) el._pm = { id: el.dataset.poom, i: 0, t0: 0, play: false, tempo: "normal", wait: 0 };
    return el._pm;
  }
  function pmShow(el, st, now) {
    const P = pmBuild(st.id),
      box = el.closest(".pmbox");
    if (!P || !box) return;
    const s = P.steps[st.i],
      dur = pmDur(s, st.tempo) * 1000,
      u = mvReduce() ? 1 : Math.min(1, (now - st.t0) / dur);
    el.querySelector(".fm").innerHTML = pmTopSvg(P, st.i, u);
    const fr = box.querySelector(".pmfront .fm");
    if (fr) fr.innerHTML = pmFrontSvg(P, st.i, u);
    if (st.shown !== st.i) {
      st.shown = st.i;
      const n = P.steps.length - 1,
        c = box.querySelector(".pmcount"),
        t = box.querySelector(".pmnow");
      if (c) c.textContent = `${st.i} / ${n}`;
      if (t) t.textContent = pmLine(P, st.i) + (s.ki ? " · Kihap!" : "");
      box.querySelectorAll(".pmlist li").forEach((li, k) => li.classList.toggle("now", k === st.i));
      const cur = box.querySelector(".pmlist li.now");
      if (cur && cur.scrollIntoView && st.play) cur.scrollIntoView({ block: "nearest" });
    }
    // automatic: the next step after a short hold, spoken
    if (st.play && u >= 1) {
      if (!st.wait) st.wait = now;
      if (now - st.wait > (st.tempo === "slow" ? 700 : 380)) {
        st.wait = 0;
        if (st.i < P.steps.length - 1) {
          st.i++;
          st.t0 = now;
          if (typeof say === "function") say(pmSay(P, st.i));
        } else {
          st.play = false;
          pmCtl(box, st);
        }
      }
    }
  }
  function pmCtl(box, st) {
    const de = pmLg() === 0,
      pb = box.querySelector('[data-pmgo="play"]'),
      tb = box.querySelector('[data-pmgo="tempo"]');
    if (pb) pb.textContent = st.play ? (de ? "❚❚ Pause" : "❚❚ Pause") : de ? "▶ Automatisch" : "▶ Auto";
    if (tb) tb.textContent = de ? `Tempo: ${st.tempo === "slow" ? "langsam" : "normal"}` : `Tempo: ${st.tempo === "slow" ? "slow" : "normal"}`;
  }
  function poomDraw(el, now) {
    if (el.getClientRects && !el.getClientRects().length) return;
    const st = pmStateOf(el);
    if (!st.t0) st.t0 = now;
    pmShow(el, st, now);
    if (!el.classList.contains("live")) el.classList.add("live");
  }
  /* a control of the sheet: next, back, a line of the list, automatic (with the voice), the tempo */
  function pmGo(el, cmd, idx, now) {
    const st = pmStateOf(el),
      P = pmBuild(st.id),
      n = P.steps.length - 1;
    if (idx != null) {
      st.i = Math.max(0, Math.min(n, +idx));
      st.t0 = now;
      st.play = false;
    } else if (cmd === "next") {
      st.play = false;
      if (st.i < n) (st.i += 1), (st.t0 = now);
    } else if (cmd === "prev") {
      st.play = false;
      if (st.i > 0) (st.i -= 1), (st.t0 = now);
    } else if (cmd === "play") {
      st.play = !st.play;
      if (st.play) {
        if (st.i >= n) st.i = 0;
        st.t0 = now;
        st.wait = 0;
        if (typeof say === "function") say(pmSay(P, st.i));
      }
    } else if (cmd === "tempo") st.tempo = st.tempo === "slow" ? "normal" : "slow";
    return st;
  }
  if (typeof document !== "undefined" && document.addEventListener)
    document.addEventListener("click", (ev) => {
      const op = ev.target && ev.target.closest && ev.target.closest("[data-poomopen]");
      if (op) {
        const id = op.dataset.poomopen;
        if (!pmBuild(id)) return;
        openSheet({ kind: "show", title: PM_NAME(id), html: poomSheetHtml(id) });
        if (typeof mvKick === "function") mvKick();
        return;
      }
      const b = ev.target && ev.target.closest && ev.target.closest(".pmbox [data-pmgo], .pmbox [data-pmi]");
      if (!b) return;
      const box = b.closest(".pmbox"),
        el = box && box.querySelector("svg[data-poom]");
      if (!el) return;
      const st = pmGo(el, b.dataset.pmgo, b.dataset.pmi, typeof performance !== "undefined" ? performance.now() : Date.now());
      pmCtl(box, st);
      if (typeof mvKick === "function") mvKick();
    });
