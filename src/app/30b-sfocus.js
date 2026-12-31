  /* ============ Teil 105 (Betreiber 14.12.2026): selbst gewählter Schwerpunkt ============
     One place in the profile: a goal for the next weeks instead of a single technique. Technique & tactics and the
     sport-specific goals run 4 weeks, then the app asks: keep it (another 4 weeks) or back to automatic. The athletic
     goals are the 6-week blocks (30-focus-blocks.js) – their three stages stay complete. The old switch „more boxing /
     balanced / more kicks“ is part of the list now ("hands", "kicks").
     Effect („deutlich mehr“): about two of every three technique units carry the goal – the focus of the unit comes from
     its list, some goals add their own touch (longer combinations, the other stance, power rounds, more forms, angle
     patterns, head movement defences). Volume, load, recovery and all protective rules stay as they are.
     S.profile.sfoc = { k, start } · S.profile.sfocHist = [{ k, start, end }] */
  const SF_DAYS = 28;
  const SF = [
    // technique & tactics
    { k: "head", g: "tech", sp: ["kickboxing", "boxing"], nm: ["Besseres Headmovement", "Better head movement"], d: ["Mehr Ausweichen und Kontern, Abwehren mit Kopfbewegung (Slip nach außen und innen gegen die Gerade, Abtauchen unter dem Haken, Schulterrolle), Winkelmuster aus dem Ausweichen, Nacken- und Rumpfkraft.", "More slip & counter rounds, defences with head movement (slip outside and inside against the straight, duck under the hook, shoulder roll), angle patterns out of the evasion, neck and trunk strength."], th: { kickboxing: ["def", "punchVsKick"], boxing: ["def"] }, ang: ["slipstep", "roll", "pull", "checkhook"] },
    { k: "highk", g: "tech", sp: ["kickboxing", "taekwondo"], lim: ["hip"], nm: ["Höhere Kicks", "Higher kicks"], d: ["Kopfkick-Themen, Kopfkicks häufiger in den Kombinationen, Kraft und aktive Beweglichkeit für Hüfte und Standbein.", "Head kick themes, head kicks more often in the combinations, strength and active flexibility for the hip and the standing leg."], th: { kickboxing: ["headFinish", "punchVsKick", "kickFake"], taekwondo: ["k_nae", "k_dol", "openStance"] } },
    { k: "long", g: "tech", sp: ["kickboxing", "boxing", "taekwondo"], nm: ["Längere Kombinationen", "Longer combinations"], d: ["Die Kombinationen haben die volle Länge deiner Stufe – deine Stufe selbst bleibt, mehr Hand–Fuß–Hand-Folgen.", "The combinations take the full length of your level – the level itself stays – more hand–foot–hand chains."], th: { kickboxing: ["bodyHead", "kickPunch", "headFinish", "hookFinish"], boxing: ["bodyHead", "hookFinish", "upperFinish"], taekwondo: ["k_dol", "k_ap", "k_ban"] } },
    // (Teil 106: range management is the change between far and close – working at range is its own goal „far“)
    { k: "dist", g: "tech", sp: ["kickboxing", "boxing", "taekwondo"], nm: ["Distanzmanagement", "Range management"], d: ["Der Wechsel zwischen den Distanzen: mehr Beinarbeit und Winkelarbeit (Kreisen, L-Step, Pivot, Seitschritt), rein und wieder raus, den Weg abschneiden.", "Changing between the ranges: more footwork and angle work (circling, L-step, pivot, side step), in and out again, cutting off the ring."], th: { kickboxing: ["foot", "tallOpp", "cutRing"], boxing: ["foot", "tallOpp", "cutRing"], taekwondo: ["foot", "tallOpp"] }, ang: ["circle", "lstep", "pivot", "sideround", "tside", "tretreat", "tslide"] },
    { k: "far", g: "tech", sp: ["kickboxing", "boxing", "taekwondo"], nm: ["Ferndistanz", "Long range"], d: ["Auf Distanz arbeiten und ihn dort halten: Jab und Doppel-Jab, lange Kicks (Front-, Sidekick, mit Nachstellschritt), mit dem Sidekick stoppen, nach jedem Angriff sofort wieder raus.", "Working at range and keeping him there: jab and double jab, long kicks (front, side kick, with the skip step), stopping with the side kick, straight back out after every attack."], th: { kickboxing: ["startJab", "doubleJab", "frontStart", "sideOpener", "skipOpener", "stopKick", "shortOpp"], boxing: ["startJab", "doubleJab", "shortOpp"], taekwondo: ["shortOpp", "k_ap", "k_yeop", "k_mireo"] }, ang: ["circle", "pull", "sideround", "lstep", "tretreat", "tslide", "tside"] },
    { k: "off", g: "tech", sp: ["kickboxing", "boxing", "taekwondo"], nm: ["Strukturierte Offensive", "Structured offence"], d: ["Angriffe mit Plan: eröffnen (Jab, Finte, Frontkick), treffen, rausgehen – Finten, Kick antäuschen, Körper–Kopf.", "Attacks with a plan: open (jab, feint, front kick), score, get out – feints, faking a kick, body–head."], th: { kickboxing: ["startJab", "feint", "kickFake", "frontStart", "bodyHead", "skipOpener", "sideOpener"], boxing: ["startJab", "doubleJab", "feint", "bodyHead"], taekwondo: ["sameStance", "openStance", "k_ap", "k_mireo"] } },
    { k: "inf", g: "tech", sp: ["kickboxing", "boxing"], nm: ["Infight / Nahdistanz", "Inside fighting / close range"], d: ["Hinein kommen (hinter dem Jab, mit Slip nach außen oder Abtauchen unter dem Haken, Parieren, über den Kick), innen arbeiten (Haken, Uppercut, Körper; K1 das Knie, ohne Clinch) und wieder raus (Pivot, Seitschritt).", "Getting in (behind the jab, ducking, parrying, behind the kick), working inside (hooks, uppercut, body; K1 the knee, no clinch) and getting out again (pivot, side step)."], th: { kickboxing: ["tallOpp", "bodyHead", "kickPunch", "kneeFinish"], boxing: ["tallOpp", "hookFinish", "upperFinish", "bodyHead"] }, ang: ["jabin", "duckin", "parryin", "kickin", "slipstep", "roll"] },
    /* Teil 113 (Betreiber 15.12.2026): ring control and ring IQ – they shape the technique units like the others and
       also the sparring units (task: about two of three sparring tasks come from the goal) */
    { k: "ring", g: "tech", sp: ["kickboxing", "boxing", "taekwondo"], nm: ["Ringkontrolle / Druck machen", "Ring control / pressure"], d: ["Du bestimmst, wo gekämpft wird: die Ringmitte halten, den Weg abschneiden, den ersten Schlagabtausch eröffnen, Tempowechsel – und nach einer Abwehr nie zurück. Härte und Menge bleiben gleich.", "You decide where the fight happens: hold the centre, cut off the ring, open the first exchange, change the pace – and never back off after a defence. Power and volume stay the same."], th: { kickboxing: ["cutRing", "feint", "startJab", "bodyHead", "tallOpp"], boxing: ["cutRing", "feint", "startJab", "doubleJab", "bodyHead"], taekwondo: ["tallOpp", "k_mireo", "sameStance"] }, task: { kickboxing: ["center", "tempo", "cutring", "pressure", "firsthit"], boxing: ["bx_center", "bx_tempo", "bx_cutring", "bx_pressure", "bx_first"], taekwondo: ["tk_center", "tk_tempo", "tk_dist"] }, ang: ["circle", "shift", "jabin", "lstep", "tslide", "tswitch"] },
    { k: "iq", g: "tech", sp: ["kickboxing", "boxing", "taekwondo"], lvl: 1, nm: ["Ring-IQ / den Kampf lesen", "Ring IQ / reading the fight"], d: ["Beobachten und nutzen: herausfinden, was er nach seinem Jab macht, Fallen stellen (zweimal gleich, dann anders), seine Lieblingsaktion erkennen und kontern. In der Rundenpause eine kurze Frage wie vom Trainer in der Ecke.", "Watch and use it: find out what he does after his jab, set traps (twice the same, then different), spot his favourite move and counter it. In the rest between rounds a short question like from the coach in the corner."], th: { kickboxing: ["feint", "kickFake", "sameStance", "openStance"], boxing: ["feint", "sameStance", "openStance"], taekwondo: ["sameStance", "openStance", "shortOpp"] }, task: { kickboxing: ["scout", "habit", "trap", "condition", "distance"], boxing: ["bx_scout", "bx_habit", "bx_trap", "bx_condition", "bx_distance"], taekwondo: ["tk_habit", "tk_situ", "tk_counter"] } },
    { k: "def", g: "tech", sp: ["kickboxing", "boxing", "taekwondo"], nm: ["Strukturierte Defensive", "Structured defence"], d: ["Nach jeder Abwehr eine Antwort: Abwehr & Konter, Kick blocken und mit der Hand antworten, Schlag ausweichen und kicken, mit dem Sidekick stoppen.", "An answer after every defence: defence & counter, block the kick and answer with the hands, slip the punch and kick, stop with the side kick."], th: { kickboxing: ["def", "kickVsPunch", "punchVsKick", "stopKick"], boxing: ["def"], taekwondo: ["def", "shortOpp"] } },
    // sport-specific
    { k: "kicks", g: "sport", sp: ["kickboxing"], lvl: 1, nm: ["Mehr Kicks", "More kicks"], d: ["Kicks kommen deutlich häufiger, die Kick-Themen öfter (bisher der Schalter „Mehr Kicks“).", "Kicks come up clearly more often, the kick themes more often (until now the switch „More kicks“)."], tag: "kick" },
    { k: "hands", g: "sport", sp: ["kickboxing"], lvl: 1, nm: ["Mehr Boxen", "More boxing"], d: ["Die Hände kommen deutlich häufiger, die Hand-Themen öfter (bisher der Schalter „Mehr Boxen“).", "The hands come up clearly more often, the hand themes more often (until now the switch „More boxing“)."], tag: "hand" },
    // Teil 113: low kicks – setting them up and defending them; only where they are allowed (Kick Light, K1)
    { k: "lowk", g: "sport", sp: ["kickboxing"], disc: ["kl", "k1"], adult: 1, lim: ["knee", "ankle", "hip"], nm: ["Low Kicks setzen und abwehren", "Low kicks: land and defend"], d: ["Abwehren: checken, das Bein zurücknehmen, checken und sofort zurück; ab Fortgeschritten der Cross in seinen Kick. Setzen: mit den Händen vorbereiten, innen oder außen, danach raus. Dazu Standbein und Hüfte im Kraftteil.", "Defend: check, take the leg away, check and straight back; from advanced on the cross into his kick. Land: set it up with the hands, inside or outside, then out. Plus the standing leg and the hip in the strength part."], th: { kickboxing: ["lowDef", "lowSet", "lowFinish"] }, task: { kickboxing: ["lowcheck", "lowfocus"] }, ang: ["checkout"] },
    { k: "weak", g: "sport", sp: ["kickboxing", "taekwondo"], lvl: 1, nm: ["Schwache Seite", "Weak side"], d: ["Etwa jede zweite Solo-Runde in der anderen Auslage – das schwächere Bein und die schwächere Hand führen.", "About every second solo round in the other stance – the weaker leg and hand lead."], th: { kickboxing: ["sameStance", "openStance", "sideOpener"], taekwondo: ["sameStance", "openStance"] } },
    { k: "power", g: "sport", sp: ["kickboxing", "boxing"], disc: ["fc", "k1"], adult: 1, lim: ["shoulder", "wrist", "elbow"], nm: ["Mehr Wirkung", "More power"], d: ["Kraftrunden am Sandsack mit voller Hüftdrehung, Körper–Kopf-Kraftpaare, Rotationskraft im Kraftteil.", "Power rounds on the bag with a full hip turn, body–head power pairs, rotational strength in the strength part."], th: { kickboxing: ["bodyHead", "lowFinish", "kickPunch", "kneeFinish"], boxing: ["bodyHead", "hookFinish", "upperFinish"] } },
    { k: "forms", g: "sport", sp: ["taekwondo"], nm: ["Saubere Formen", "Clean forms"], d: ["Zwei Form-Runden (Poomsae bzw. Tul) pro Technik-Einheit statt einer, Stand und Gleichgewicht.", "Two form rounds (poomsae or tul) per technique unit instead of one, stance and balance."], th: { taekwondo: ["k_ap", "k_yeop", "k_dol"] } },
    // athletics: the 6-week blocks
    { k: "pow", g: "ath", blk: "pow", nm: ["Explosiver Antritt", "Explosive burst"], d: ["6-Wochen-Block Schnellkraft in 3 Stufen, mit Fitnesstest-Vergleich am Ende.", "6-week power block in 3 stages, with a fitness test comparison at the end."] },
    { k: "end", g: "ath", blk: "end", nm: ["Kondition für die letzten Runden", "Stamina for the last rounds"], d: ["6-Wochen-Block Kampfausdauer in 3 Stufen, mit Fitnesstest-Vergleich am Ende.", "6-week fight endurance block in 3 stages, with a fitness test comparison at the end."] },
    { k: "base", g: "ath", blk: "base", nm: ["Grundlagenausdauer", "Aerobic base"], d: ["6-Wochen-Block ruhige Ausdauer im Gesprächstempo: Teile von 8 über 12 auf 18 Minuten, Technik und Kraft bleiben. Mit Fitnesstest-Vergleich am Ende.", "6-week block of easy endurance at conversation pace: parts from 8 to 12 to 18 minutes, technique and strength stay. With a fitness test comparison at the end."] },
    { k: "mob", g: "ath", blk: "mob", nm: ["Beweglichkeit", "Flexibility"], d: ["6-Wochen-Block Beweglichkeit in 3 Stufen, mit Fitnesstest-Vergleich am Ende.", "6-week flexibility block in 3 stages, with a fitness test comparison at the end."] },
  ];
  const SF_BY = Object.fromEntries(SF.map((x) => [x.k, x]));
  // the defences that move the head (head movement goal)
  const SF_HEAD_D = new Set(["slip", "slipx", "slipin", "duck", "roll", "lean"]);
  const sfKnown = (k) => typeof k === "string" && !!SF_BY[k] && !SF_BY[k].blk;
  const sfL = () => (S.profile.lang === "de" ? 0 : 1);
  const SF_T = {
    de: {
      lab: "Schwerpunkt",
      auto: "Automatisch",
      autoS: "Die App wechselt die Themen der Einheiten selbst und verteilt alles gleichmäßig.",
      choose: "Schwerpunkt wählen",
      change: "Ändern",
      title: "Schwerpunkt wählen",
      intro: "Ein Ziel für die nächsten Wochen. Etwa zwei von drei Technik-Einheiten tragen es; Umfang, Belastung und Schutzregeln bleiben gleich. Ein Schwerpunkt zur Zeit – ein laufender wird beendet.",
      grp: { tech: "Technik & Taktik · 4 Wochen", sport: "Sportartspezifisch · 4 Wochen", ath: "Athletik · 6-Wochen-Block" },
      week: (w) => `Woche ${w} von 4`,
      until: (d) => `bis ${d}`,
      none: "Für deine Sportart, Stufe oder Einschränkungen passt gerade nichts aus dieser Gruppe.",
      doneT: (n) => `4 Wochen „${n}“ sind um`,
      doneS: "Soll der Schwerpunkt bleiben oder wieder Automatisch?",
      keep: "4 Wochen weiter",
      back: "Zurück auf Automatisch",
      set: (n) => `Schwerpunkt: ${n}`,
      autoT: "Schwerpunkt: Automatisch",
      runChip: "Schwerpunkt",
      blkNote: "Ein Athletik-Block läuft – er ist dein Schwerpunkt.",
      swOn: "Schwache Seite: diese Runde in der anderen Auslage – das schwächere Bein und die schwächere Hand führen.",
      // Teil 114: the review – a self-rating at the start and after the 4 weeks, plus what can be measured
      rateQ: (n) => `Wie sicher fühlt sich „${n}“ gerade an?`,
      rateS: "1 = unsicher · 5 = sicher. Nach den 4 Wochen fragt die App noch einmal – so siehst du, was sich getan hat.",
      rateSkip: "Überspringen",
      rateEnd: "Und jetzt – wie sicher fühlt es sich an?",
      rev: "Rückblick",
      revRate: (a, b) => `Einschätzung ${a ?? "–"} → ${b ?? "–"}`,
      revUnits: (d, n) => `${d} von ${n} Schwerpunkt-Einheiten erledigt`,
      revLast: (n) => `Letzter Schwerpunkt: ${n}`,
      pwOn: "Mehr Wirkung: jede Technik mit voller Hüftdrehung durch das Ziel, danach sofort Deckung.",
    },
    en: {
      lab: "Focus",
      auto: "Automatic",
      autoS: "The app changes the themes of the units itself and spreads everything evenly.",
      choose: "Choose a focus",
      change: "Change",
      title: "Choose a focus",
      intro: "A goal for the next weeks. About two of three technique units carry it; volume, load and the protective rules stay the same. One focus at a time – a running one ends.",
      grp: { tech: "Technique & tactics · 4 weeks", sport: "Sport-specific · 4 weeks", ath: "Athletics · 6-week block" },
      week: (w) => `Week ${w} of 4`,
      until: (d) => `until ${d}`,
      none: "Nothing in this group fits your sport, level or limits right now.",
      doneT: (n) => `4 weeks of “${n}” are over`,
      doneS: "Keep the focus or back to automatic?",
      keep: "4 more weeks",
      back: "Back to automatic",
      set: (n) => `Focus: ${n}`,
      autoT: "Focus: automatic",
      runChip: "Focus",
      blkNote: "An athletics block is running – it is your focus.",
      swOn: "Weak side: this round in the other stance – the weaker leg and hand lead.",
      rateQ: (n) => `How confident does “${n}” feel right now?`,
      rateS: "1 = unsure · 5 = confident. After the 4 weeks the app asks again – so you see what has changed.",
      rateSkip: "Skip",
      rateEnd: "And now – how confident does it feel?",
      rev: "Review",
      revRate: (a, b) => `Rating ${a ?? "–"} → ${b ?? "–"}`,
      revUnits: (d, n) => `${d} of ${n} focus units done`,
      revLast: (n) => `Last focus: ${n}`,
      pwOn: "More power: every technique with a full hip turn through the target, then straight back into your guard.",
    },
  };
  const sfT = () => SF_T[S.profile.lang === "de" ? "de" : "en"];
  /* which goals fit: sport, discipline, level, age and limits (the athletic blocks fit everyone) */
  function sfAvail(sp = mainSport()) {
    const lim = S.profile.limits || [],
      lvl = techniqueLevel(sp) || 0,
      kid = ageGroup() === "kids";
    return SF.filter(
      (x) =>
        x.blk ||
        ((x.sp || []).includes(sp) &&
          !(x.lvl && lvl < x.lvl) &&
          !(x.disc && sp === "kickboxing" && !x.disc.includes(S.profile.disc)) &&
          !((x.adult || x.lvl) && kid) &&
          !(x.lim && x.lim.some((l) => lim.includes(l)))),
    );
  }
  /* the running goal (technique/sport-specific): week, and done after 4 weeks */
  function sfState(ds) {
    const f = S.profile.sfoc;
    if (!f || !sfKnown(f.k) || !f.start) return null;
    const d = ds || iso(today()),
      days = daysBetween(parse(f.start), parse(d));
    if (days < 0) return null;
    return { k: f.k, days, wk: Math.min(4, Math.floor(days / 7) + 1), s: days >= SF_DAYS ? "done" : "run" };
  }
  /* the goal that shapes a unit of this sport on this date (null outside its 4 weeks or for another sport) */
  function sfOn(ds) {
    const st = sfState(ds);
    if (!st || st.s !== "run") return null;
    const x = SF_BY[st.k],
      sp = typeof sportNow === "function" ? sportNow() : mainSport();
    return x.sp.includes(sp) ? st.k : null;
  }
  /* "more boxing / more kicks": the goal, else what an older profile still has stored */
  function handFoot() {
    const k = sfOn(buildDate || iso(today()));
    return k === "kicks" ? "kick" : k === "hands" ? "box" : S.profile.focus === "kick" || S.profile.focus === "box" ? S.profile.focus : "bal";
  }
  /* the goal carried by the unit being built (set by chooseFocus, read by the builders) */
  let sfBuild = null;
  /* about two of three technique units carry it: after two carrying units in a row the third one is free */
  function sfTurn(k) {
    const f = S.profile.sfoc,
      sp = sportNow(),
      d = buildDate || iso(today()),
      // the two technique units of this sport before this date (the plan is built ahead, so by date, not by creation)
      last = Object.keys(S.sessions)
        .filter((ds) => ds >= f.start && ds < d && S.sessions[ds] && S.sessions[ds].type === "T" && (S.sessions[ds].sport || mainSport()) === sp)
        .sort()
        .slice(-2)
        .map((ds) => S.sessions[ds]);
    return !(last.length === 2 && last.every((s) => s.sfoc === k));
  }
  /* chooseFocus: the focus of a carrying unit comes from the goal's list (in turn); null = the usual rotation */
  function sfChoose(ok) {
    sfBuild = null;
    const k = sfOn(buildDate || iso(today()));
    if (!k || !sfTurn(k)) return null;
    const x = SF_BY[k],
      sp = sportNow(),
      ids = (x.th && x.th[sp]) || null,
      pool = ids ? ok.filter((th) => ids.includes(th.id)) : x.tag ? ok.filter((th) => th.tag === x.tag) : [];
    sfBuild = k;
    return pool.length ? rotatePick(pool, focusWeight) : null;
  }
  /* (Teil 113) a sparring unit: the goal's tasks for about two of three rounds (in turn of their order, shuffled);
     sets sfBuild, so the unit carries the goal */
  function sfTasks(n) {
    const k = sfOn(buildDate || iso(today())),
      x = k && SF_BY[k],
      ids = x && x.task && x.task[sportNow()];
    if (!ids) return [];
    sfBuild = k;
    return shuffle(ids.slice()).slice(0, Math.max(1, Math.ceil((n * 2) / 3)));
  }
  /* (Teil 113) ring IQ: a short coach question in the rest after a partner or task round – spoken and shown */
  const SF_COACH = [
    ["Was hat er öfter als zweimal gemacht?", "What did he do more than twice?"],
    ["Worauf hat er reagiert?", "What did he react to?"],
    ["Wo stehst du, wenn er angreift?", "Where are you standing when he attacks?"],
    ["Was machst du in der nächsten Runde anders?", "What will you do differently next round?"],
  ];
  function sfCoach(sess, round) {
    if (!sess || sess.sfoc !== "iq") return null;
    return SF_COACH[(round - 1) % SF_COACH.length][sfL()];
  }
  /* ---- (Teil 114, Betreiber 15.12.2026) the review: the self-rating 1–5 at the start and after the 4 weeks, plus what can
     be measured – the units of the goal that were done, and the strength exercises of its themes (best set in the first
     week, with up to a week before the start, against the last two weeks) ---- */
  function sfMetric(k, start, end) {
    const x = SF_BY[k],
      sess = Object.entries(S.sessions || {}).filter(([ds, s]) => s && s.sfoc === k && ds >= start && ds <= end),
      done = sess.filter(([ds, s]) => S.log.some((e) => e.date === ds && mainOwn(e) && (e.sid ? e.sid === s.id : true) && e.completed !== false)).length;
    // the exercises of the goal's themes (all sports the goal has)
    const keys = new Set();
    for (const ids of Object.values((x && x.th) || {})) for (const id of ids) for (const kk of FOCUS_STR[id] || []) keys.add(kk);
    const score = (st) => (st && +st.kg > 0 ? +st.kg * (1 + (+st.r || 0) / 30) : +(st && st.r) || 0),
      best = (id, a, b) => {
        let top = null;
        for (const e of S.log)
          if (e && e.perf && e.date >= a && e.date <= b)
            for (const p of e.perf)
              if (p.id === id) for (const st of p.sets || []) if (score(st) > 0 && (!top || score(st) > score(top))) top = st;
        return top;
      };
    const ex = [];
    for (const id of Object.keys(EX)) {
      if (!keys.has(EX[id].key) || ex.length >= 2) continue;
      const a = best(id, iso(addDays(parse(start), -7)), iso(addDays(parse(start), 6))),
        b = best(id, iso(addDays(parse(end), -13)), end);
      if (a && b) ex.push({ id, a: fmtSets([a], id), b: fmtSets([b], id) });
    }
    return { n: sess.length, d: done, ex };
  }
  const sfRate = (v) => (Number.isInteger(+v) && +v >= 1 && +v <= 5 ? +v : undefined);
  function sfRateHtml(cmd, q) {
    const T = sfT();
    return `<div class="sfrate"><p><b>${esc(q)}</b></p><p class="sub">${esc(T.rateS)}</p><div class="chips">${[1, 2, 3, 4, 5]
      .map((n) => `<button type="button" class="chip" data-sf="${cmd}:${n}">${n}</button>`)
      .join("")}</div>${cmd === "r0" ? `<button type="button" class="btn ghost" data-sf="close" style="margin-top:8px">${esc(T.rateSkip)}</button>` : ""}</div>`;
  }
  /* one line of a finished goal: rating, units, exercises */
  function sfRevLine(h) {
    const T = sfT(),
      m = h.met || {},
      parts = [];
    if (h.r0 || h.r1) parts.push(T.revRate(h.r0, h.r1));
    if (m.n) parts.push(T.revUnits(m.d || 0, m.n));
    for (const e of m.ex || []) parts.push(`${exText(e.id).name} ${e.a} → ${e.b}`);
    return parts.join(" · ");
  }
  /* ---- setting and ending ---- */
  function sfSync() {
    if (draft) {
      draft.sfoc = S.profile.sfoc;
      draft.sfocHist = S.profile.sfocHist;
      // (Teil 136) the fighter the focus was set from
      if (S.profile.sfF) draft.sfF = S.profile.sfF;
      else delete draft.sfF;
    }
    dropOpenSessions(iso(today()));
    ui.setup = null;
    loadCache = {};
    store.save();
  }
  function sfEnd() {
    const f = S.profile.sfoc;
    if (!f) return;
    const end = iso(today()),
      last = iso(addDays(parse(f.start), SF_DAYS - 1)),
      met = sfMetric(f.k, f.start, end < last ? end : last);
    S.profile.sfocHist = [...(S.profile.sfocHist || []), { k: f.k, start: f.start, end, r0: f.r0, r1: f.r1, met }].slice(-20);
    S.profile.sfoc = null;
  }
  function sfSet(k, r0) {
    sfEnd();
    // one goal at a time: a running athletic block ends
    if (S.profile.block) blockFinish();
    if (k) S.profile.sfoc = { k, start: iso(today()), ...(sfRate(r0) ? { r0: sfRate(r0) } : {}) };
    sfSync();
    // (Teil 150) no goal any more: the motivation's cycle comes back
    if (!k) motiveResume();
  }
  /* an older profile with „more kicks / more boxing“: the switch becomes the goal of the same name (once) */
  function sfMigrate(p) {
    if (p.sfocMig) return;
    p.sfocMig = 1;
    if ((p.focus === "kick" || p.focus === "box") && !p.sfoc) p.sfoc = { k: p.focus === "kick" ? "kicks" : "hands", start: iso(today()) };
    p.focus = "bal";
  }
  /* ---- the profile: what runs, and the button to choose ---- */
  function sfProfHtml() {
    const T = sfT(),
      L = sfL(),
      st = sfState(),
      bs = blockState();
    let h = `<div class="panel"><div class="field"><span class="lab">${T.lab}</span>`;
    if (bs) h += `<b>${esc(t("blk").names[bs.k])}</b><span class="sub">${esc(T.blkNote)}</span>`;
    else if (st) h += `<b>${esc(SF_BY[st.k].nm[L])}</b><span class="sub">${esc(st.s === "done" ? T.doneS : T.week(st.wk) + " · " + T.until(fmtDate(iso(addDays(parse(S.profile.sfoc.start), SF_DAYS - 1)))))}</span>`;
    else h += `<b>${esc(T.auto)}</b><span class="sub">${esc(T.autoS)}</span>`;
    // (Teil 114) the review of the last goal
    const lh = (S.profile.sfocHist || []).slice(-1)[0],
      rl = lh && SF_BY[lh.k] && sfRevLine(lh);
    if (rl) h += `<span class="sub">${esc(T.revLast(SF_BY[lh.k].nm[L]))}: ${esc(rl)}</span>`;
    h += `<button type="button" class="btn sec" data-sf="open" style="align-self:flex-start">${esc(st || bs ? T.change : T.choose)}</button></div></div>`;
    return h;
  }
  /* the sheet: grouped, every goal with what it does; automatic on top */
  function sfSheetHtml() {
    const T = sfT(),
      L = sfL(),
      cur = (sfState() || {}).k || (S.profile.block && S.profile.block.k) || "",
      av = new Set(sfAvail().map((x) => x.k));
    const item = (x) =>
      `<button type="button" class="sfopt" data-sf="${x.blk ? "blk:" + x.blk : "pick:" + x.k}" aria-pressed="${cur === (x.blk || x.k)}"><b>${esc(x.nm[L])}</b><span class="sub">${esc(x.d[L])}</span></button>`;
    let h = `<p class="sub">${esc(T.intro)}</p><button type="button" class="sfopt" data-sf="auto" aria-pressed="${!cur}"><b>${esc(T.auto)}</b><span class="sub">${esc(T.autoS)}</span></button>`;
    for (const g of ["tech", "sport", "ath"]) {
      const xs = SF.filter((x) => x.g === g && av.has(x.k));
      h += `<div class="lab sfgrp">${esc(T.grp[g])}</div>${xs.length ? xs.map(item).join("") : `<span class="sub">${esc(T.none)}</span>`}`;
    }
    return `<div class="sfsheet">${h}</div>`;
  }
  /* today: the question after 4 weeks (while it runs, the profile shows it) */
  function sfHtml() {
    const st = sfState();
    if (!st || st.s !== "done") return "";
    const T = sfT(),
      n = SF_BY[st.k].nm[sfL()],
      f = S.profile.sfoc,
      // (Teil 114) the review: what was measured, and the rating once more
      rl = sfRevLine({ r0: f.r0, r1: f.r1, met: sfMetric(st.k, f.start, iso(addDays(parse(f.start), SF_DAYS - 1))) }),
      rate = f.r1 ? "" : sfRateHtml("r1", T.rateEnd);
    return `<div class="blks sfdone" style="--bc:#7fb7f2"><div class="bsrow"><span class="bico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/></svg></span><div><b>${esc(T.doneT(n))}</b>${rl ? `<span class="sub">${esc(T.rev)}: ${esc(rl)}</span>` : ""}<span class="sub">${esc(T.doneS)}</span></div></div>${rate}${fdApNextHtml()}<div class="acts2"><button type="button" class="btn" data-sf="keep">${esc(T.keep)}</button><button type="button" class="btn sec" data-sf="auto">${esc(T.back)}</button></div></div>`;
  }
  function sfAction(a, fighter) {
    const [cmd, arg] = a.split(":"),
      T = sfT();
    if (cmd === "open") return openSheet({ kind: "show", title: T.title, html: sfSheetHtml() });
    if (cmd === "blk") {
      closeSheet();
      return openBlockSheet(arg);
    }
    if (cmd === "pick" && sfKnown(arg)) {
      // (Teil 136) set from a fighter of the finder: his combos and drills come with it; any other way: none
      if (fdKnown(fighter)) S.profile.sfF = fighter;
      else delete S.profile.sfF;
      // (Teil 140) the first time a fighter is chosen: one sentence where he shows up and where his profile is
      const hint = fdKnown(fighter) && !S.profile.fdHint ? `<p class="sub">${esc(fdT().first)}</p>` : "";
      if (hint) S.profile.fdHint = 1;
      sfSet(arg);
      render();
      toast(T.set(SF_BY[arg].nm[sfL()]));
      // (Teil 114) how confident it feels now – asked once, can be skipped
      return openSheet({ kind: "show", title: T.rev, html: hint + sfRateHtml("r0", T.rateQ(SF_BY[arg].nm[sfL()])) });
    }
    if ((cmd === "r0" || cmd === "r1") && S.profile.sfoc && sfRate(arg)) {
      S.profile.sfoc[cmd] = sfRate(arg);
      if (draft) draft.sfoc = S.profile.sfoc;
      store.save();
      if (cmd === "r0") closeSheet();
      return render();
    }
    if (cmd === "close") return closeSheet();
    if (cmd === "keep" && S.profile.sfoc) {
      const k = S.profile.sfoc.k,
        r1 = S.profile.sfoc.r1;
      // (the next 4 weeks start where these ended: the end rating is the new start rating)
      sfSet(k, r1);
      render();
      return toast(T.set(SF_BY[k].nm[sfL()]));
    }
    if (cmd === "auto") {
      sfEnd();
      if (S.profile.block) blockFinish();
      sfSync();
      motiveResume(); // (Teil 150)
      closeSheet();
      render();
      return toast(T.autoT);
    }
  }
  if (typeof document !== "undefined" && document.addEventListener)
    document.addEventListener("click", (ev) => {
      const b = ev.target && ev.target.closest && ev.target.closest("[data-sf]");
      if (b) sfAction(b.dataset.sf);
    });
