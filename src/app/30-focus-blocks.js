  /* ============ Focus blocks: 6 weeks in 3 stages (fight endurance, power, mobility) ============ */
  /*
   * S.profile.block:     { k: "end"|"pow"|"mob", start: date, paused: date|null }
   * S.profile.blockHist: [{ k, start, end, full }]
   * S.profile.blkSeen:   id of the test whose block suggestion was dismissed or used
   * Tournament phases win: during build, peak, taper and recovery the block content rests.
   */
  // (Teil 105: + "base" Grundlagenausdauer – easy endurance in parts that get longer stage by stage)
  // (Teil 145: + "fit" Fitness & Figur – muscle building in three stages and endurance, for a body you like to look at)
  const BLK = ["end", "pow", "mob", "base", "fit"];
  const BLK_COL = { end: "#5fb3a6", pow: "#c9a86a", mob: "#8ec9a4", base: "#7fb7f2", fit: "#e0937a" };
  const BLK_ICO = {
    end: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.5-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.5 12 20 12 20z"/></svg>',
    pow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 2.5L5 13.5h6l-1 8 8.5-11h-6z"/></svg>',
    mob: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 3.5V8h-4.5"/></svg>',
    base: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16c3 0 3-6 6-6s3 6 6 6 3-6 6-6"/></svg>',
    fit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>',
  };
  /* test areas per block (for the suggestion and the before/after comparison) */
  const BLK_CATS = { end: ["end"], pow: ["str", "spd"], mob: ["flx"], base: ["end"], fit: ["str", "end"] };
  /* (Teil 145) Fitness & Figur: the whole body with the big movements first, then shoulders, arms and glutes; the
     conditioning that burns – and the physique exercises that only this block brings (FIT_ONLY, 08-plan.js) */
  const BLK_FIT_STR = [
    "str.goblet_squats", "str.bw_squats", "str.band_squats", "str.lunges", "str.split_squats", "str.bulgarian_split_squats", "str.leg_press",
    "str.romanian_deadlift", "str.band_hip_hinge", "str.barbell_hip_thrust", "str.couch_hip_thrust", "str.glute_bridges", "str.band_glute_bridge", "str.donkey_kicks",
    "str.push_ups", "str.band_push_ups", "str.dumbbell_press", "str.bench_press", "str.chest_press_machine",
    "str.dumbbell_rows", "str.band_rows", "str.table_rows_bent", "str.ring_rows", "str.dip_negatives", "str.pull_ups", "str.dead_hang", "str.lat_pulldown", "str.seated_cable_row",
    "str.seated_dumbbell_shoulder_press", "str.machine_shoulder_press", "str.pike_push_ups", "str.lateral_raises",
    "str.dumbbell_curls", "str.band_curls", "str.overhead_triceps", "str.chair_dips",
  ];
  const BLK_FIT_COND = ["cond.jumping_jacks", "cond.burpees", "cond.mountain_climbers", "cond.kettlebell_swings", "cond.rope_intervals", "cond.high_knees", "cond.skater_jumps", "cond.bike_sprints", "cond.rowing_machine_intervals", "cond.cross_trainer_intervals"];
  const FIT_ONLY = new Set(["str.dumbbell_curls", "str.band_curls", "str.lateral_raises", "str.overhead_triceps", "str.dumbbell_rows", "str.donkey_kicks", "cond.jumping_jacks"]);
  /* basic endurance: the length of one easy part per stage (minutes) */
  const BLK_BASE_MIN = [8, 12, 18];
  /* fight-specific conditioning first in the endurance block */
  const BLK_END = ["cond.shadow_sprints", "cond.bag_sprints", "cond.kick_intervals", "cond.rope_intervals", "cond.speed_rounds"];
  /* mobility per stage: hips & adductors → dynamic kick mobility → active range */
  const BLK_MOB = [
    ["mob.quadruped_hip_circles", "mob.90_90_hip_switches", "mob.cossack_squats", "mob.frog_stretch", "mob.pigeon_stretch", "mob.deep_squat_hold"],
    ["mob.controlled_leg_swings", "mob.slow_motion_kicks", "mob.worlds_greatest_stretch", "mob.cossack_squats", "mob.90_90_hip_switches"],
    ["mob.kick_holds", "mob.active_leg_raises", "mob.slow_motion_kicks", "mob.cossack_squats", "mob.controlled_leg_swings"],
  ];
  /* (Teil 145, Betreiber 25.12.2026: „bei der Inbetriebnahme die Frage, was die Motivation ist … anhand dessen werden die
     Übungen generiert“) the motivation runs its 6-week blocks one after the other, without an end: S.profile.block
     carries auto = the motivation, its k is the first block of the cycle, and every further six weeks are the next block
     of the cycle (worked out, nothing is stored). "sport" runs no block – the plan as before. */
  const MOTIVES = ["sport", "fit", "look", "mob", "health", "balance"];
  const MOTIVE_CYCLE = { fit: ["base", "fit"], look: ["fit"], mob: ["mob"], health: ["mob", "fit"], balance: ["base", "mob"] };
  // the block of a motivation cycle n six-week rounds after its start
  function blockCyc(b, n) {
    const cyc = MOTIVE_CYCLE[b.auto] || [b.k],
      i0 = Math.max(0, cyc.indexOf(b.k));
    return cyc[(i0 + n) % cyc.length];
  }
  /* block week on a date (1–6) regardless of tournaments; null outside the block or while paused */
  function blockRaw(ds) {
    const b = S.profile.block;
    if (!b || !b.k) return null;
    const d = ds || iso(today());
    if (d < b.start || (b.paused && d >= b.paused)) return null;
    let wk = Math.floor(daysBetween(parse(b.start), parse(d)) / 7) + 1;
    if (wk > 6 && !b.auto) return null;
    // (Teil 145) a motivation cycle goes on: the round, its block and its week; cs = the start of this round
    const n = Math.floor((wk - 1) / 6);
    wk -= n * 6;
    return { k: n ? blockCyc(b, n) : b.k, wk, st: Math.floor((wk - 1) / 2), cs: iso(addDays(parse(b.start), n * 42)) };
  }
  /* the block as it shapes the plan: off during tournament phases */
  function blockInfo(ds) {
    const r = blockRaw(ds);
    if (!r) return null;
    const ph = phaseInfo(ds).phase;
    return ph === "base" || ph === "grade" ? r : null;
  }
  /* status for today: soon, run, comp (tournament prep wins), paused, done */
  function blockState() {
    const b = S.profile.block;
    if (!b || !b.k) return null;
    const td = iso(today());
    if (td < b.start) return { s: "soon", k: b.k, wk: 0, st: 0, days: 0 };
    const ref = b.paused || td;
    let days = daysBetween(parse(b.start), parse(ref)),
      wk = Math.floor(days / 7) + 1,
      k = b.k,
      cs = b.start;
    if (wk > 6 && !b.auto) return { s: "done", k: b.k, wk: 6, st: 2, days: 42 };
    // (Teil 145) a motivation cycle never ends: the block of this round
    if (b.auto && wk > 6) {
      const n = Math.floor((wk - 1) / 6);
      k = blockCyc(b, n);
      days -= n * 42;
      wk -= n * 6;
      cs = iso(addDays(parse(b.start), n * 42));
    }
    const st = Math.floor((wk - 1) / 2);
    if (b.paused) return { s: "paused", k, wk, st, days, auto: b.auto || null };
    const ph = phaseInfo(td).phase;
    return {
      s: ph === "base" || ph === "grade" ? "run" : "comp",
      k,
      wk,
      st,
      days,
      auto: b.auto || null,
      cs,
    };
  }
  /* fight endurance: round length, rest and (fixed) number of rounds per week */
  function blockRounds(bi, ds) {
    const L = fitnessLevel(),
      m = ageGroup() === "masters" ? 1 : 0,
      dl = weekLoad(ds).deload ? 1 : 0;
    if (bi.st === 0) return { w: bi.wk === 1 ? 240 : 300, b: 60, n: 0, cue: "end0" };
    // round pace: one round more each week
    if (bi.st === 1) return { w: 120, b: 60, n: Math.max(3, bi.wk + L - m - dl), cue: "end1" };
    if (bi.wk === 5) return { w: 120, b: 60, n: 0, pace: true };
    // overload: short rests (a little longer for beginners and youth)
    return {
      w: 120,
      b: dl ? 60 : L === 0 || young() ? 45 : 30,
      n: Math.max(3, 4 + (L === 2 ? 1 : 0) - (L === 0 ? 1 : 0) - m - dl),
      cue: "end2o",
    };
  }
  /* weekly session types inside a block; at most 3 hard units per week, club training included */
  function blockTypes(m, days, k) {
    const cnt = (ty) => days.filter((d) => m[d] === ty).length,
      clubN = ((S.profile.club || {}).days || []).length,
      hard = () => days.filter((d) => HARD_T.has(m[d])).length + clubN,
      swap = (from, to, skip = 0) => {
        const d = days.filter((x) => m[x] === from)[skip];
        if (d == null) return false;
        m[d] = to;
        return true;
      };
    if (k === "end") {
      if (hard() < 3) swap("T", "C");
      if (days.length >= 4 && !cnt("K") && hard() < 3) swap("T", "K", 1);
    } else if (k === "pow") {
      const want = days.length >= 4 ? 2 : 1;
      while (cnt("S") < want && (swap("K", "S") || swap("C", "S") || (cnt("T") > 1 && swap("T", "S", 1))));
    } else if (k === "base") {
      // one easy endurance unit per week, from 4 training days two (technique and conditioning give way first)
      const want = days.length >= 4 ? 2 : 1;
      while (cnt("K") < want && (swap("C", "K") || (cnt("T") > 1 && swap("T", "K", 1))));
    } else if (k === "fit") {
      // (Teil 145) two strength units (one with up to 2 training days), from 4 days one endurance unit; technique stays
      const want = days.length >= 3 ? 2 : 1;
      while (cnt("S") < want && (swap("C", "S") || swap("K", "S") || (cnt("T") > 1 && swap("T", "S", 1))));
      if (days.length >= 4 && !cnt("K")) swap("C", "K") || (cnt("T") > 1 && swap("T", "K", 1)) || swap("P", "K");
    } else if (k === "mob") {
      const want = days.length >= 5 ? 2 : days.length >= 4 ? 1 : 0;
      while (cnt("M") < want && (swap("K", "M") || swap("C", "M") || (cnt("T") > 1 && swap("T", "M", 1))));
    }
  }
  /* round cue: fight-pace intervals or the block's pace hint */
  const paceTxt = (it) => (it.cue ? t("blk").cue[it.cue] || "" : it.pace ? t("paceIv") : it.ease ? (it.pb ? t("pBlk")[isBox() ? "easeBox" : "ease"] : t(it.box ? "easeRoundBox" : "easeRound")) : "");
  /* weakest physical area of the latest test (technique doesn't pick a block) */
  function blockSuggest() {
    const tt = S.tests[S.tests.length - 1];
    if (!tt || !tt.scores) return null;
    const cand = ["end", "spd", "str", "flx"].filter((k) => tt.scores[k] != null);
    if (!cand.length) return null;
    let w = cand[0];
    cand.forEach((k) => {
      if (tt.scores[k] < tt.scores[w]) w = k;
    });
    if (tt.scores[w] >= 5) return null;
    return {
      cat: w,
      k: { end: "end", spd: "pow", str: "pow", flx: "mob" }[w],
      test: tt,
    };
  }
  /* last test before the block and the first one from week 6 on */
  function blockTests(b) {
    const cut = iso(addDays(parse(b.start), 35));
    return {
      before: S.tests.filter((x) => x.date < b.start).pop(),
      after: S.tests.find((x) => x.date >= cut),
    };
  }
  function blockWeekTxt(bi) {
    const W = t("blk").wtxt[bi.k][bi.st];
    if (bi.k !== "end") return W;
    const r = blockRounds(bi, iso(today())),
      nx = bi.wk === 3 ? blockRounds({ k: "end", wk: 4, st: 1 }, iso(addDays(today(), 7))).n : 0;
    return W(fmt(r.w), fmt(r.b), r.n, nx, bi.wk === 6);
  }
  function blockSync() {
    if (draft) {
      draft.block = S.profile.block;
      draft.blockHist = S.profile.blockHist;
      draft.blkSeen = S.profile.blkSeen;
      draft.sfoc = S.profile.sfoc;
      draft.sfocHist = S.profile.sfocHist;
    }
    // planned sessions from today on are rebuilt with the new block content
    const td = iso(today());
    dropOpenSessions(td);
    ui.setup = null;
    store.save();
  }
  function blockStart(k, when, auto) {
    const start = when === "mon" ? iso(addDays(monday(today()), 7)) : iso(today()),
      sg = blockSuggest();
    // (Teil 105) one focus at a time: a chosen technique goal ends
    if (S.profile.sfoc) sfEnd();
    // (Teil 145) auto: started by the motivation – it goes on block after block
    S.profile.block = auto && MOTIVE_CYCLE[auto] ? { k, start, paused: null, auto } : { k, start, paused: null };
    if (sg) S.profile.blkSeen = sg.test.id;
    blockSync();
  }
  /* (Teil 145) set the motivation: its cycle starts today (a running block gives way); "sport" ends a motivation cycle */
  function motiveSet(m) {
    if (!MOTIVES.includes(m)) return;
    S.profile.motive = m;
    const b = S.profile.block;
    if (m === "sport") {
      if (b && b.auto) blockFinish();
      else blockSync();
      return;
    }
    if (b && b.auto === m) return blockSync();
    blockStart(MOTIVE_CYCLE[m][0], "today", m);
  }
  function blockFinish() {
    const b = S.profile.block,
      bs = blockState();
    if (!b) return;
    S.profile.blockHist = [
      ...(S.profile.blockHist || []),
      { k: b.k, start: b.start, end: iso(today()), full: bs.s === "done" },
    ].slice(-20);
    S.profile.block = null;
    blockSync();
  }
  function blockPause(on) {
    const b = S.profile.block;
    if (!b) return;
    if (on) b.paused = iso(today());
    else if (b.paused) {
      // the paused days are added to the block, so no week is lost
      const gap = Math.max(0, daysBetween(parse(b.paused), today()));
      b.start = iso(addDays(parse(b.start), gap));
      b.paused = null;
    }
    blockSync();
  }
  function blockStages(k, cur, soon) {
    const B = t("blk");
    return `<div class="bstg">${[0, 1, 2]
      .map((i) => {
        const done = cur != null && !soon && i < cur,
          on = cur != null && !soon && i === cur;
        return `<div class="${done ? "done" : on ? "on" : ""}"><b>${done ? "✓" : on ? B.now : cur == null ? B.wk(i * 2 + 1, i * 2 + 2) : B.wkN(i * 2 + 1)}</b><small>${B.stages[k][i]}</small></div>`;
      })
      .join("")}</div>`;
  }
  /* Today: progress card during a block, otherwise a suggestion after a fitness test */
  function blockHtml() {
    const B = t("blk"),
      bs = blockState();
    if (bs) {
      const b = S.profile.block,
        head = (title) =>
          `<div class="bhd"><div><span class="bchip">${B.names[bs.k]}</span><b>${esc(title)}</b></div><span class="bico">${BLK_ICO[bs.k]}</span></div>`;
      if (bs.s === "done") {
        const tt = blockTests(b);
        let body;
        if (tt.after) {
          const rows = BLK_CATS[bs.k]
            .map((c) => {
              const a = tt.before && tt.before.scores[c],
                z = tt.after.scores[c];
              return `<div><span>${t("cats")[c]}</span><span class="${a && z > a ? "up" : ""}">${a ?? "–"} → ${z ?? "–"}</span></div>`;
            })
            .join("");
          body = `<div class="bcmp"><span class="sub">${B.doneCmp}</span>${rows}</div><div class="acts2"><button type="button" class="btn" data-blk="finish">${B.finish}</button></div>`;
        } else
          body = `<p class="sub">${B.doneS}</p><div class="acts2"><button type="button" class="btn" data-blk="test">${B.testGo}</button><button type="button" class="btn sec" data-blk="finish">${B.finish}</button></div>`;
        return `<div class="blkc" style="--bc:${BLK_COL[bs.k]}">${head(B.doneT)}<div class="pbar"><span style="width:100%"></span></div>${body}</div>`;
      }
      const soon = bs.s === "soon",
        title = soon ? B.soon(fmtDate(b.start)) : `${B.week(bs.wk)} · ${B.stages[bs.k][bs.st]}`,
        txt =
          bs.s === "comp"
            ? B.compNow
            : bs.s === "paused"
              ? B.pausedSince(fmtDate(b.paused))
              : blockWeekTxt(soon ? { k: bs.k, wk: 1, st: 0 } : bs);
      return `<div class="blkc" style="--bc:${BLK_COL[bs.k]}">${head(title)}<div class="pbar"><span style="width:${Math.round((100 * bs.days) / 42)}%"></span></div>${blockStages(bs.k, bs.st, soon)}<p class="sub">${esc(txt)}</p>${bs.auto ? `<p class="sub">${esc(motiveLbl(bs.auto))} · ${esc(t("motive").auto)}</p>${autoCmpHtml(bs)}` : ""}</div>`;
    }
    const sg = blockSuggest(),
      ph = phaseInfo().phase;
    if (!sg || S.profile.blkSeen === sg.test.id || !(ph === "base" || ph === "grade")) return "";
    return `<div class="blks" style="--bc:${BLK_COL[sg.k]}"><div class="bsrow"><span class="bico">${BLK_ICO[sg.k]}</span><div><b>${esc(B.sugT(t("cats")[sg.cat]))}</b><span class="sub">${esc(B.sugS(fmtDate(sg.test.date)))}</span></div></div><div class="acts2"><button type="button" class="btn" data-blk="view:${sg.k}">${B.view}</button><button type="button" class="btn sec" data-blk="later:${sg.test.id}">${B.later}</button></div></div>`;
  }
  /* (Teil 150) a motivation cycle never reaches „done“: in the last week of each 6-week block the card asks for the
     fitness test, and once it is done shows the comparison with the test before the block began */
  function autoCmpHtml(bs) {
    if (bs.s !== "run" || bs.wk !== 6 || !bs.cs) return "";
    const M = t("motive"),
      cut = iso(addDays(parse(bs.cs), 35)),
      before = S.tests.filter((x) => x.date < bs.cs).pop(),
      after = S.tests.filter((x) => x.date >= cut).pop();
    if (!after) return `<div class="bcmp"><span class="sub">${esc(M.cycTest)}</span></div><div class="acts2"><button type="button" class="btn sec" data-blk="test">${t("blk").testGo}</button></div>`;
    const rows = BLK_CATS[bs.k]
      .map((c) => {
        const a = before && before.scores[c],
          z = after.scores[c];
        return `<div><span>${t("cats")[c]}</span><span class="${a && z > a ? "up" : ""}">${a ?? "–"} → ${z ?? "–"}</span></div>`;
      })
      .join("");
    return `<div class="bcmp"><span class="sub">${esc(M.cycCmp)}</span>${rows}</div>`;
  }
  /* (Teil 150) the cycle of the motivation comes back: a technique goal ends the block (one focus at a time) – once no
     goal runs any more (ended, or its 4 weeks are a week past), the motivation starts its cycle again */
  function motiveResume() {
    const m = S.profile.motive;
    if (!m || m === "sport" || !MOTIVE_CYCLE[m] || S.profile.block || S.profile.example) return false;
    const f = typeof sfState === "function" ? sfState() : null;
    if (f && (f.s === "run" || f.days < SF_DAYS + 7)) return false;
    blockStart(MOTIVE_CYCLE[m][0], "today", m);
    return true;
  }
  /* (Teil 145) Profile: the motivation – the six as buttons, the sport one with the main sport's name */
  const motiveLbl = (m) => {
    const o = t("motive").opts[m];
    return typeof o[0] === "function" ? o[0](sportLabel(mainSport())) : o[0];
  };
  function motiveProfHtml() {
    const M = t("motive"),
      cur = S.profile.motive || "sport";
    return `<div class="panel"><div class="field"><span class="lab">${M.prof}</span><div class="vopts">${MOTIVES.map((m) => `<button type="button" class="sfopt vopt" data-motive="${m}" aria-pressed="${cur === m}"><b>${esc(motiveLbl(m))}</b><span class="sub">${esc(M.opts[m][1])}</span></button>`).join("")}</div><span class="sub">${M.hint}</span></div></div>`;
  }
  /* (Teil 147, Betreiber 25.12.2026: „die Idee die Motivation bei Heute zu fragen finde ich gut, dann aber nur alle 3
     Monate“) a card on Heute: once right away for everyone who has not been asked (users from before Teil 145 too),
     then every three months. A tap on a motivation sets it (motiveSet), „Passt so“ keeps it – both count as asked. */
  const MOTIVE_EVERY = 91;
  const motiveAskDue = (ds) => !S.profile.example && (!S.profile.motiveAsked || daysBetween(parse(S.profile.motiveAsked), parse(ds)) >= MOTIVE_EVERY);
  function motiveAskHtml() {
    if (!motiveAskDue(iso(today()))) return "";
    const M = t("motive"),
      cur = S.profile.motive || "sport";
    return `<div class="blks motask" style="--bc:#E0A63A"><div class="bsrow"><span class="bico" aria-hidden="true">🎯</span><div><b>${esc(S.profile.motive ? M.askT : M.q)}</b><span class="sub">${esc(M.askS)}</span></div></div><div class="chips">${MOTIVES.map((m) => `<button type="button" class="chip" data-motiveask="${m}" aria-pressed="${cur === m}">${esc(motiveLbl(m))}</button>`).join("")}</div><div class="acts2"><button type="button" class="btn sec" data-motiveask="keep">${esc(M.keep)}</button></div></div>`;
  }
  function motiveAsk(v) {
    S.profile.motiveAsked = iso(today());
    if (v !== "keep") motiveSet(v);
    else if (!S.profile.motive) S.profile.motive = "sport";
  }
  /* Profile: start, pause or end a block */
  function blockProfHtml() {
    const B = t("blk"),
      bs = blockState(),
      b = S.profile.block;
    // (Teil 105) the choice is in „Schwerpunkt“ above – here only a running block and the history
    const hist0 = (S.profile.blockHist || []).length;
    if (!bs && !hist0) return "";
    let h = `<div class="panel"><div class="field"><span class="lab">${B.prof}</span>`;
    if (!bs) h += `<span class="sub">${B.profHint}</span>`;
    else {
      const info =
        bs.s === "soon"
          ? B.soon(fmtDate(b.start))
          : bs.s === "done"
            ? B.doneT
            : bs.s === "paused"
              ? B.pausedSince(fmtDate(b.paused))
              : `${B.week(bs.wk)} · ${B.stages[bs.k][bs.st]}${bs.auto ? ` · ${t("motive").auto}` : ""}`;
      h += `<div class="bsrow" style="--bc:${BLK_COL[bs.k]}"><span class="bico">${BLK_ICO[bs.k]}</span><div><b>${B.names[bs.k]}</b><span class="sub">${esc(info)}</span></div></div><div class="acts2">${
        bs.s === "done"
          ? `<button type="button" class="btn" data-blk="finish">${B.finish}</button>`
          : `<button type="button" class="btn sec" data-blk="${bs.s === "paused" ? "resume" : "pause"}" ${bs.s === "soon" ? "disabled" : ""}>${bs.s === "paused" ? B.resume : B.pause}</button><button type="button" class="btn sec" data-blk="stop">${B.stop}</button>`
      }</div>`;
    }
    h += `</div>`;
    const hist = (S.profile.blockHist || []).slice(-3).reverse();
    if (hist.length)
      h += hist
        .map(
          (x) =>
            `<div class="row"><span style="flex:1"><b>${B.names[x.k]}</b><div class="sub">${fmtDate(x.start)} – ${fmtDate(x.end)}${x.full ? ` · ${B.hist} ✓` : ""}</div></span></div>`,
        )
        .join("");
    return h + `</div>`;
  }
  /* Bottom sheet: choose a block (the mock-up's step 2) */
  function blockSheetHtml(o) {
    const B = t("blk"),
      k = o.k,
      start = o.start === "mon" ? addDays(monday(today()), 7) : today(),
      end = addDays(start, 41),
      nc = (S.profile.comps || []).find(
        (c) => (c.kind || "comp") === "comp" && parse(c.date) >= start && parse(c.date) <= addDays(end, 7),
      );
    let h = `<h3>${B.title}</h3>`;
    h += BLK.map(
      (x) =>
        `<button type="button" class="bopt${x === k ? " on" : ""}" data-bk="${x}" style="--bc:${BLK_COL[x]}" aria-pressed="${x === k}"><span class="bico">${BLK_ICO[x]}</span><span><b>${B.names[x]}${o.rec === x ? `<em>${B.rec}</em>` : ""}</b><small>${B.subs[x]}</small></span></button>`,
    ).join("");
    h += `<div style="--bc:${BLK_COL[k]}">${blockStages(k, null)}</div>`;
    h += `<div class="lab">${B.start}</div><div class="seg">${["today", "mon"].map((x) => `<button type="button" data-bs="${x}" aria-pressed="${(o.start || "today") === x}">${x === "today" ? B.today : B.monday}</button>`).join("")}</div>`;
    h += `<p class="sub">${B.how[k]}</p>`;
    if (nc) h += `<div class="note warn">${esc(B.compWarn(fmtDate(nc.date)))}</div>`;
    if (k === "pow" && kneeAnk()) h += `<div class="note warn">${B.kaWarn}</div>`;
    h += `<div class="acts2"><button type="button" class="btn sec" data-sx="close">${t("cancel")}</button><button type="button" class="btn" data-sx="blkgo" style="background:${BLK_COL[k]}">${B.go}</button></div>`;
    return h;
  }
  function openBlockSheet(k) {
    const sg = blockSuggest();
    openSheet({
      kind: "blk",
      k: k || (sg && sg.k) || "end",
      rec: sg && sg.k,
      start: "today",
    });
  }
  /* after a fitness test: suggest a block when none is running */
  function blockAfterTest() {
    const ph = phaseInfo().phase;
    if (S.profile.block || !(ph === "base" || ph === "grade")) return;
    const sg = blockSuggest();
    if (sg && S.profile.blkSeen !== sg.test.id) openBlockSheet(sg.k);
  }
  function blockAction(a) {
    const [cmd, arg] = a.split(":"),
      B = t("blk");
    if (cmd === "view") return openBlockSheet(arg);
    if (cmd === "later") {
      S.profile.blkSeen = arg;
      if (draft) draft.blkSeen = arg;
      store.save();
      return render();
    }
    if (cmd === "test") {
      ui.tab = "test";
      ui.testView = "fit";
      ui.testOpen = true;
      ui.testDraft = {};
      render(true);
      window.scrollTo(0, 0);
      return;
    }
    if (cmd === "finish") {
      const wasAuto = !!(S.profile.block && S.profile.block.auto);
      if (wasAuto) S.profile.motive = "sport";
      blockFinish();
      // (Teil 145) a block chosen by hand is over: the motivation's cycle goes on
      if (!wasAuto && S.profile.motive && S.profile.motive !== "sport") motiveSet(S.profile.motive);
      render();
      return toast(B.ended);
    }
    if (cmd === "pause" || cmd === "resume") {
      blockPause(cmd === "pause");
      render();
      return toast(cmd === "pause" ? B.pausedT : B.resumed);
    }
    if (cmd === "stop")
      return openSheet({
        kind: "confirm",
        title: B.stop,
        lines: [B.stopAsk],
        run: () => {
          // (Teil 145) ending a motivation block: the motivation goes back to the sport (the plan as before)
          const wasAuto = !!(S.profile.block && S.profile.block.auto);
          if (wasAuto) S.profile.motive = "sport";
          blockFinish();
          if (!wasAuto && S.profile.motive && S.profile.motive !== "sport") motiveSet(S.profile.motive);
          render();
          toast(B.ended);
        },
      });
  }

