  /* ============ Teil 154 (Betreiber 31.12.2026): „Technik & Kondition“ wird ersetzt ============
     „Am Ende des Tages zweifle ich die Trainingsform allgemein an, in Taekwondo würde ich sie insgesamt durch Formen
     ersetzen“ – „oder es werden nur speziell 1 Schlag oder 1 Tritt zusammen mit einer Verteidigung geübt?“ – „Ja, Feuer
     frei“. The unit type C (planned where „Technik & Kondition“ was) now builds
       taekwondo:           „Formen“ – the form unit of Teil 153 (20r-form-unit.js)
       kickboxing, boxing:  „Angriff & Abwehr“ – one attack and its defence, then the counter (the pairs of the evade &
                            counter rounds, KB_COUNTER / BOXT.BOX_COUNTER: no double guard as an answer, low kicks only
                            in Kick Light and K1, levels)
     both with a short fight-like finish at the end, so the week keeps its load (the conditioning moves there, it is not
     mixed into the learning any more). The plan stays as it is (the type code C, its place in the week, its load); its
     name follows the sport. One exception: in the 6-week block „Kondition für die letzten Runden“ the C unit stays the
     technique & conditioning unit – that block is chosen for exactly that.
     The unit carries cv: "fm" | "ad" (and the log entry too), so a done „Technik & Kondition“ unit keeps its name in the
     history. Round items: { kind: "round", k: "ad", ph, tp, cl, pa, pd, pc }. */
  const AD_W = 120,
    AD_B = 30;
  const AD_TXT = {
    de: {
      lbl: { kickboxing: "Angriff & Abwehr", boxing: "Angriff & Abwehr", taekwondo: "Formen" },
      old: "Technik & Kondition",
      code: { kickboxing: "A+A", boxing: "A+A", taekwondo: "FRM" },
      note: (a, d) => `Angriff & Abwehr: heute ${a} und die Abwehr ${d} – erst jedes für sich, dann als Paar, dann mit Konter, zum Schluss frei. Danach ein kurzer kampfnaher Abschluss.`,
      noteP: "Mit Partner: A greift an, B wehrt ab, nach 5 Wiederholungen tauschen. Kontrolliert, die Abwehr ist wichtiger als die Wucht.",
      fin: "Zum Schluss ein kurzer kampfnaher Abschluss – die Kondition dieser Einheit, getrennt vom Lernen.",
      ph: { atk: "Angriff allein", def: "Abwehr allein", pair: "Angriff und Abwehr", ctr: "Abwehr mit Konter", free: "Freie Runde" },
      tp: { slow: "langsam", norm: "im Tempo" },
      atkT: (a) => a,
      defT: (d, a) => `${d} gegen ${a}`,
      pairT: (a, d) => `${a} – dann ${d}`,
      ctrT: (d, c) => `${d}, dann ${c}`,
      freeT: (a, d) => `Frei, mit ${a} und ${d}`,
      atkD: (cue, slow, bag) => `${cue}${bag ? " Am Sandsack oder als Schattenboxen." : ""} ${slow ? "Langsam, jede Wiederholung genau gleich." : "Im Tempo, locker und schnell zurück in die Deckung."}`,
      defD: (cue, slow) => `Stell dir den Angriff vor und wehr ihn ab: ${cue} ${slow ? "Langsam und genau." : "Schneller, wie im Kampf."}`,
      pairD: (p) => (p ? "A greift an, B wehrt ab – nach 5 Wiederholungen tauschen." : "Erst dein Angriff, dann wehrst du seinen ab – im Wechsel, die Deckung bleibt oben."),
      ctrD: (p, slow) => `${p ? "B wehrt ab und kontert sofort, A hält danach die Deckung. Nach 5 Wiederholungen tauschen." : "Abwehren und ohne Pause antworten – die Abwehr ist schon der Anfang des Konters."} ${slow ? "Erst langsam." : "Im Tempo."}`,
      freeD: (p) => (p ? "Lockeres Sparring mit Aufgabe: A greift mit dem Angriff an, B antwortet mit Abwehr und Konter, frei bewegen. Ohne Ansage." : "Freies Schattenboxen, das Paar und der Konter kommen immer wieder. Ohne Ansage – du entscheidest den Moment."),
      ready: "Bereit",
    },
    en: {
      lbl: { kickboxing: "Attack & defence", boxing: "Attack & defence", taekwondo: "Forms" },
      old: "Technique & conditioning",
      code: { kickboxing: "A+D", boxing: "A+D", taekwondo: "FRM" },
      note: (a, d) => `Attack & defence: today ${a} and the defence ${d} – first each on its own, then as a pair, then with a counter, free at the end. Then a short fight-like finish.`,
      noteP: "With a partner: A attacks, B defends, swap after 5 repetitions. Controlled, the defence matters more than the power.",
      fin: "At the end a short fight-like finish – the conditioning of this unit, apart from the learning.",
      ph: { atk: "The attack alone", def: "The defence alone", pair: "Attack and defence", ctr: "Defence with a counter", free: "Free round" },
      tp: { slow: "slowly", norm: "in tempo" },
      atkT: (a) => a,
      defT: (d, a) => `${d} against the ${a}`,
      pairT: (a, d) => `${a} – then ${d}`,
      ctrT: (d, c) => `${d}, then ${c}`,
      freeT: (a, d) => `Free, with ${a} and ${d}`,
      atkD: (cue, slow, bag) => `${cue}${bag ? " On the heavy bag or as shadowboxing." : ""} ${slow ? "Slowly, every repetition exactly the same." : "In tempo, loose and quickly back into the guard."}`,
      defD: (cue, slow) => `Picture the attack and defend it: ${cue} ${slow ? "Slowly and exactly." : "Faster, as in a fight."}`,
      pairD: (p) => (p ? "A attacks, B defends – swap after 5 repetitions." : "Your attack first, then you defend his – in turn, the guard stays up."),
      ctrD: (p, slow) => `${p ? "B defends and counters at once, A keeps the guard afterwards. Swap after 5 repetitions." : "Defend and answer without a pause – the defence is already the start of the counter."} ${slow ? "Slowly first." : "In tempo."}`,
      freeD: (p) => (p ? "Light sparring with a task: A attacks with the attack, B answers with defence and counter, moving freely. No voice." : "Free shadowboxing, the pair and the counter come again and again. No voice – you choose the moment."),
      ready: "Ready",
    },
  };
  const adT = () => AD_TXT[S.profile.lang === "de" ? "de" : "en"];
  /* how to do the attack and the defence – our own short words */
  const AD_CUE = {
    de: {
      jab: "Gerade aus der Schulter, die Faust dreht am Ende ein, die hintere Hand bleibt am Kinn.",
      cross: "Aus dem hinteren Fuß drehen, Hüfte und Schulter mitnehmen, das Kinn hinter der Schulter.",
      hook: "Ellbogen auf Schulterhöhe, aus der Hüfte drehen, der Arm bleibt angewinkelt.",
      hookb: "In die Knie gehen, aus der Hüfte zum Körper, der Kopf bleibt neben der Deckung.",
      upper: "Leicht in die Knie, aus Beinen und Hüfte nach oben, nicht ausholen.",
      front: "Knie hoch, dann der Fußballen nach vorn, schnell zurück in die Auslage.",
      round: "Aus dem Standbein drehen, mit dem Schienbein treffen, die Hände bleiben oben.",
      roundh: "Standbein weit aufdrehen, Hüfte über das Knie, schnell zurück.",
      lowk: "Schräg nach unten durch den Oberschenkel, das Standbein dreht mit, die Hände oben.",
      side: "Knie anziehen, Ferse vorn, Hüfte eindrehen und gerade durchstoßen.",
      parry: "Mit der offenen Hand kurz zur Seite ablenken – nicht ausholen, nicht greifen.",
      slip: "Aus den Knien und der Hüfte den Kopf knapp neben die Gerade bringen, Blick nach vorn.",
      slipx: "Nach außen abtauchen, der Kopf bleibt außerhalb seiner Schlaghand.",
      duck: "Unter dem Haken durch in die Knie, nicht nach vorn beugen, Hände oben.",
      block: "Den Arm kurz an den Kopf bzw. den Ellbogen an den Körper, Spannung beim Treffer.",
      check: "Das Knie heben und das Schienbein nach außen drehen, der Treffer landet auf dem Schienbein.",
      deflect: "Mit dem Unterarm den Tritt zur Seite schieben, schräg raus aus der Linie.",
      step: "Mit einem Schritt schräg aus der Linie, die Füße bleiben unter dir.",
      roll: "Unter der Geraden über die Schulter abrollen, der Blick bleibt beim Gegner.",
      angle: "Ein V-Schritt schräg nach vorn außen, du stehst neben seiner Linie.",
      lean: "Kurz zurücklehnen, das Gewicht auf den hinteren Fuß – dann sofort wieder vor.",
    },
    en: {
      jab: "Straight out of the shoulder, the fist turns at the end, the rear hand stays at the chin.",
      cross: "Turn from the rear foot, take hip and shoulder along, the chin behind the shoulder.",
      hook: "Elbow at shoulder height, turn from the hip, the arm stays bent.",
      hookb: "Bend the knees, from the hip to the body, the head stays beside the guard.",
      upper: "Bend the knees slightly, up from legs and hip, no wind-up.",
      front: "Knee up, then the ball of the foot forward, quickly back into the stance.",
      round: "Turn on the standing leg, land with the shin, the hands stay up.",
      roundh: "Turn the standing foot wide, hip over the knee, quickly back.",
      lowk: "Diagonally down through the thigh, the standing leg turns along, hands up.",
      side: "Knee up, heel in front, turn the hip in and push straight through.",
      parry: "Deflect briefly to the side with the open hand – no wind-up, no grabbing.",
      slip: "From knees and hip move the head just beside the straight punch, eyes forward.",
      slipx: "Slip to the outside, the head stays outside his punching hand.",
      duck: "Under the hook into the knees, don't bend forward, hands up.",
      block: "The arm briefly to the head or the elbow to the body, tense on impact.",
      check: "Lift the knee and turn the shin out, the kick lands on the shin.",
      deflect: "Push the kick aside with the forearm, step diagonally off the line.",
      step: "One step diagonally off the line, the feet stay under you.",
      roll: "Roll under the straight over the shoulder, the eyes stay on him.",
      angle: "A V-step diagonally forward and out, you stand beside his line.",
      lean: "Lean back briefly, the weight on the rear foot – then forward again at once.",
    },
  };
  /* the name of C: by the sport of the unit; in the stamina block (and a done unit without cv) the old unit */
  function cLbl(sport, ds) {
    const T = adT();
    if (ds && typeof blockInfo === "function") {
      const bi = blockInfo(ds);
      if (bi && bi.k === "end") return T.old;
    }
    return T.lbl[sport] || T.lbl.kickboxing;
  }
  /* the types with C named after the main sport (week, lists) – t("types") goes through here */
  function typesNow(base) {
    return { ...base, C: cLbl(typeof mainSport === "function" ? mainSport() : "kickboxing") };
  }
  /* the name of a type: an entry of the log or a unit keeps what it was (cv), a plan goes by sport and date */
  function typeLbl(ty, x, sport, ds) {
    if (ty !== "C") return t("types")[ty] || "";
    if (x && (x.src || x.minutes != null || x.blocks)) return x.cv ? adT().lbl[x.cv === "fm" ? "taekwondo" : "kickboxing"] : adT().old;
    return cLbl(sport || (typeof mainSport === "function" ? mainSport() : "kickboxing"), ds);
  }
  /* the pairs: from the evade & counter table of the sport, as the evade rounds filter them */
  function adPairs() {
    const box = isBox(),
      src = box ? BOXT.BOX_COUNTER : KB_COUNTER,
      lvl = techniqueLevel(),
      ka = kidAge() != null,
      low = ["kl", "k1"].includes(discOf()),
      lim = kneeAnk() || hipLim(),
      seen = new Set();
    return src.filter((x) => {
      const key = x.att + "/" + x.d;
      if (seen.has(key)) return false;
      if ((x.lvl || 0) > lvl || (x.low && !low) || (ka && x.d === "check") || (lim && (KICKS.has(x.att) || x.d === "check")) || !AD_CUE.de[x.att] || !AD_CUE.de[x.d]) return false;
      seen.add(key);
      return true;
    });
  }
  /* the pair of a unit: in turn by the week; a chosen goal brings its kind of pair */
  function adPick(ds) {
    let pool = adPairs();
    if (!pool.length) return null;
    const g = typeof sfOn === "function" ? sfOn(ds) : null,
      by = {
        lowk: (x) => x.att === "lowk",
        head: (x) => SF_HEAD_D.has(x.d),
        kicks: (x) => KICKS.has(x.att),
        hands: (x) => !KICKS.has(x.att),
        inf: (x) => ["hook", "hookb", "upper"].includes(x.att),
      }[g];
    if (by && pool.some(by)) pool = pool.filter(by);
    const wk = Math.floor(Math.round(new Date(ds + "T12:00:00").getTime() / 864e5) / 7);
    return pool[wk % pool.length];
  }
  /* the rounds: weights as in the form unit – what fits the time, in the order of learning */
  function adRounds(N, p, partner) {
    const L = [],
      add = (w, it) => L.push({ w, it: { kind: "round", k: "ad", pa: p.att, pd: p.d, pc: p.c.slice(0, 3), ...it } });
    add(3, { ph: "atk", tp: "slow", cl: 1 });
    add(4, { ph: "atk", tp: "norm", cl: 1 });
    add(2, { ph: "def", tp: "slow", cl: 1 });
    add(6, { ph: "def", tp: "norm", cl: 1 });
    add(1, { ph: "pair", tp: "slow", cl: 1 });
    add(7, { ph: "pair", tp: "norm", cl: 1 });
    add(0, { ph: "ctr", tp: "slow", cl: 1 });
    add(5, { ph: "ctr", tp: "norm", cl: 1 });
    add(0, { ph: "free", tp: "norm", cl: 0 });
    add(8, { ph: "free", tp: "norm", cl: 0, n2: 1 });
    const keep = new Set(L.map((x, k) => [x.w, k]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, N).map((x) => x[1])),
      out = L.filter((x, k) => keep.has(k)).map((x) => x.it);
    // more time than parts: the pair and the counter in tempo again, before the free rounds
    const fr = out.findIndex((it) => it.ph === "free"),
      more = [L[7].it, L[5].it];
    for (let k = 0; out.length < N; k++) out.splice(fr < 0 ? out.length : fr, 0, { ...more[k % 2] });
    return out.map((it) => (partner ? { ...it, pt: 1 } : it));
  }
  /* the fight-like finish: short conditioning rounds (the block kind of the short-time interval finish) */
  // a short circuit of conditioning exercises, as the conditioning circuit of the old unit (key cond, sets)
  function adFinish(min, loc, eq, used) {
    if (min < 4) return null;
    const items = pickEx("cond", min >= 8 ? 4 : 3, loc, eq, used);
    return items.length ? { key: "cond", lbl: "fin", min, items, sets: min >= 8 ? "3×" : "2×" } : null;
  }
  const adFinMin = (D) => (kidAge() != null && kidAge() <= 9 ? (D >= 30 ? 4 : 0) : D >= 45 ? 8 : D >= 30 ? 6 : 0);
  /* the C unit inside buildSessionCore, after its warm-up: { blocks (main part and finish), notes, cv, meta } for the
     minutes between warm-up and cool-down – null: build the old unit */
  function cUnit(ds, loc, eq, used, mins, D) {
    // (the forms need their time for the parts: their finish from 45 minutes on, a little shorter)
    const fin = Math.min(isTkd() ? (D >= 60 ? 8 : D >= 45 ? 6 : 0) : adFinMin(D), Math.max(0, mins - 7)),
      soloEq = eq.filter((x) => !["partner", "pads", "group", "bag"].includes(x)),
      T = adT();
    if (isTkd()) {
      const fm = fmMain(ds, tkdUnitStyle(), mins - fin);
      if (!fm) return null;
      const f = adFinish(fin, loc, soloEq, used);
      const notes = [fmT().note, ...(f ? [T.fin] : [])];
      if (fm.F.ex) notes.unshift(fmT().examNote(fm.F.ex.days, PM_NAME(fm.F.main)));
      return { blocks: [fm.block, ...(f ? [f] : [])], notes, cv: "fm", meta: { fm: { id: fm.F.main, ...(fm.F.rv ? { rv: fm.F.rv } : {}) } } };
    }
    const p = adPick(ds);
    if (!p) return null;
    const ka = kidAge(),
      w = ka != null && ka <= 9 ? 90 : D >= 75 ? 180 : AD_W,
      partner = eq.includes("partner") && !koLock(ds),
      N = Math.max(3, Math.floor(((mins - fin) * 60 + AD_B) / (w + AD_B))),
      items = adRounds(N, p, partner).map((it) => (eq.includes("bag") ? { ...it, bag: 1 } : it)),
      f = adFinish(fin, loc, eq.filter((x) => x !== "partner"), used),
      notes = [T.note(techNm(p.att), techNm(p.d)), ...(partner ? [T.noteP] : []), ...(f ? [T.fin] : [])];
    return { blocks: [{ key: "main", lbl: "ad", min: Math.ceil((items.length * (w + AD_B) - AD_B) / 60), rounds: true, w, b: AD_B, items }, ...(f ? [f] : [])], notes, cv: "ad", meta: { ad: { a: p.att, d: p.d } } };
  }
  /* the title and text of a round of „Angriff & Abwehr“ */
  function adRoundInfo(it) {
    const T = adT(),
      lg = S.profile.lang === "de" ? "de" : "en",
      a = techNm(it.pa),
      d = techNm(it.pd),
      c = (it.pc || []).map((x) => techNm(x)).join(" · "),
      slow = it.tp === "slow",
      tp = it.ph === "free" ? "" : ` · ${T.tp[slow ? "slow" : "norm"]}`;
    let title, desc;
    if (it.ph === "atk") (title = T.atkT(a)), (desc = T.atkD(AD_CUE[lg][it.pa] || "", slow, it.bag));
    else if (it.ph === "def") (title = T.defT(d, a)), (desc = T.defD(AD_CUE[lg][it.pd] || "", slow));
    else if (it.ph === "pair") (title = T.pairT(a, d)), (desc = T.pairD(it.pt));
    else if (it.ph === "ctr") (title = T.ctrT(d, c)), (desc = T.ctrD(it.pt, slow));
    else (title = T.freeT(a, d)), (desc = T.freeD(it.pt));
    const label = T.ph[it.ph] + tp,
      // the call at the start of the round: parts the recorded voice has – the phase, the tempo, the techniques
      w1 = (x) => comboWords([x]),
      sayT = it.ph === "atk" ? w1(it.pa) : it.ph === "def" ? w1(it.pd) : it.ph === "pair" ? `${w1(it.pa)}. ${w1(it.pd)}` : it.ph === "ctr" ? `${w1(it.pd)}. ${comboWords(it.pc || [])}` : "";
    return { title, desc, label, svg: adAnimHtml(it), say: [T.ph[it.ph] + (it.ph === "free" ? "" : `, ${T.tp[slow ? "slow" : "norm"]}`), sayT].filter(Boolean).join(". ") };
  }
  /* the voice in a round of „Angriff & Abwehr“: the attack, the defence (with the attack it answers), the pair in turn,
     the defence with its counter – again and again at the tempo of the round; the free round stays silent */
  function adTick(tm, it) {
    const say1 = (x) => comboWords([x]),
      slow = it.tp === "slow";
    if (tm.adR !== tm.round) {
      tm.adR = tm.round;
      tm.adK = 0;
      tm.adNext = tm.left - 3;
    }
    if (tm.left > tm.adNext || tm.left <= 2 || (tm.left >= 9 && tm.left <= 11)) return;
    let show, speak, gap;
    if (it.ph === "atk") (show = techNm(it.pa)), (speak = say1(it.pa)), (gap = slow ? 4 : 2);
    else if (it.ph === "def") (show = `${techNm(it.pa)} → ${techNm(it.pd)}`), (speak = `${say1(it.pa)} – ${say1(it.pd)}`), (gap = slow ? 5 : 3);
    else if (it.ph === "pair") {
      const mine = tm.adK % 2 === 0;
      show = mine ? techNm(it.pa) : `${techNm(it.pa)} → ${techNm(it.pd)}`;
      speak = mine ? say1(it.pa) : `${say1(it.pa)} – ${say1(it.pd)}`;
      gap = slow ? 4 : 3;
    } else if (it.ph === "ctr") {
      const pc = it.pc || [];
      show = [techNm(it.pd), ...pc.map((x) => techNm(x))].join(" · ");
      speak = `${say1(it.pd)}, ${comboWords(pc)}`;
      gap = (slow ? 5 : 3) + Math.max(0, pc.length - 1);
    } else return;
    tm.adK++;
    tm.cmdTxt = tm.cmdLast = show;
    cmdSay({ show, speak });
    tm.adNext = tm.left - gap;
  }

  /* (Teil 155, Betreiber 31.12.2026: „Mir fehlen die Animationen bei Angriff und Abwehr – bitte auch für die Verteidigungen“)
     every round shows what it trains as the moving figure of the combinations (19b-motion.js, data-cmb): the attack, the
     defence, both in turn, the defence with its counter – the free round the whole chain. The technique of the moment is
     named below and marked in the chips. */
  function adAnimSeq(it) {
    const pc = (it.pc || []).filter((x) => TECH[x]);
    if (it.ph === "atk") return [it.pa];
    if (it.ph === "def") return [it.pd];
    if (it.ph === "pair") return [it.pa, it.pd];
    if (it.ph === "ctr") return [it.pd, ...pc];
    return [it.pa, it.pd, ...pc];
  }
  function adAnimHtml(it) {
    const c = adAnimSeq(it).filter((x) => TECH[x]);
    if (!c.length) return "";
    const L = S.profile.lang === "de",
      sd = sides(c),
      nm = c.map((x, i) => (sd[i] ? techNm(x) + " · " + sideLbl(sd[i]) : techNm(x)));
    return `<div class="cbanim adanim"><svg class="sketch cbsk" viewBox="0 0 240 156" data-cmb="${esc(c.join(","))}" data-sd="${sd.map((x) => x || "").join(",")}" data-nm="${esc(nm.join("|"))}" role="img" aria-label="${esc((L ? "Animation: " : "Animation: ") + c.map((x) => techNm(x)).join(", "))}">${skProp(["floor"])}<g class="fm">${skFigure(CB_G, null, null, true)}</g></svg><div class="cbnow" aria-live="off">&nbsp;</div>${comboHtml(c, sd)}</div>`;
  }
