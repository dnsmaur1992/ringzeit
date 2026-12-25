  /* ============ Teil 120 (Betreiber 16.12.2026): bodyweight step ladders ============
     Each pattern from the easiest to the hardest form (in our own words, the usual way bodyweight training builds up).
     - which step: what you chose or reached last (S.profile.ladders), otherwise the latest fitness test (push-ups); a newer
       fitness test than your last change leads again. Without either the planner keeps its own pick – nothing changes.
     - the planner picks as before; an exercise of a ladder becomes the step for you – the highest one at or below it that
       fits place, equipment, limits, level and age (okEx), never twice in a unit
     - up: the target reps of the step done twice in a row (all sets, effort not too high) – the app suggests the next
       step; "easier" / "harder" are always there (Betreiber: "Automatisch + Knopf … durch den Fitnesstest")
     - contrast (Betreiber: "immer zuerst eine Plyo-Übung und danach die jeweilige nicht Plyo-Übung"): before push-ups and
       squats in a strength block a few explosive reps of the matching jump or clap form, straight into the strength sets –
       not for children and teens, not in deload, taper or recovery days, and not when the limits rule the jump out
     - the new forms come only through their ladder, never as a random extra pick, so the other picks stay as they were */
  /* (Teil 146, Betreiber 25.12.2026: „für Muskelaufbau noch progressives Eigengewichtstraining“) in-between steps where
     the jumps were big – hands on a chair, the slow squat, sitting down on one leg, the scapular pull-up, the knee tuck –
     and two ladders more: rows under a stable table and pressing overhead with the body. The steps of a test score stay
     the ones they were (test points at the same exercises), so nothing changes for a plan without a choice of its own. */
  const LADDERS = {
    push: {
      steps: ["str.wall_push_ups", "str.incline_push_ups", "str.knee_push_ups", "str.push_ups", "str.close_push_ups", "str.feet_elevated_push_ups", "str.archer_push_ups"],
      up: [25, 20, 15, 20, 15, 15, 0],
      test: [0, 2, 3, 3, 4, 5],
      plyo: "plyoPush",
    },
    squat: {
      steps: ["str.bw_squats", "str.tempo_squats", "str.split_squats", "str.bulgarian_split_squats", "str.chair_pistol", "str.half_pistol_squats"],
      up: [25, 15, 12, 12, 8, 0],
      test: [0, 0, 2, 2, 3, 5],
      plyo: "plyoLeg",
    },
    pull: {
      steps: ["str.dead_hang", "str.scap_pulls", "str.negative_pull_ups", "str.pull_ups"],
      up: [45, 10, 6, 0],
      test: [0, 0, 2, 3, 3, 3],
      // at the top step the grip changes from week to week: overhand, underhand, close overhand, close underhand
      top: ["str.pull_ups", "str.chin_ups", "str.close_pull_ups", "str.close_chin_ups"],
    },
    bridge: {
      steps: ["str.glute_bridges", "str.single_leg_glute_bridge", "str.tabletop_bridge", "str.full_bridge"],
      up: [20, 12, 15, 0],
      test: [0, 0, 1, 1, 2, 3],
    },
    legRaise: {
      steps: ["str.lying_knee_tucks", "str.lying_leg_raises", "str.hanging_knee_raises", "str.hanging_leg_raises"],
      up: [20, 15, 12, 0],
      test: [1, 1, 2, 2, 3, 3],
    },
    // (Teil 146) rows without a bar: under a stable table, knees bent → legs straight → feet on a chair
    row: {
      steps: ["str.table_rows_bent", "str.table_rows", "str.table_rows_feet_up"],
      up: [15, 12, 0],
      test: [0, 0, 0, 0, 0, 0],
    },
    // (Teil 146) dips: on the chair → lowering at the bars → dips at the bars
    dip: {
      steps: ["str.chair_dips", "str.dip_negatives", "str.bar_dips"],
      up: [15, 6, 0],
      test: [0, 0, 0, 0, 0, 0],
    },
    // (Teil 146) pressing overhead with the body: pike push-up → feet on a chair → handstand at the wall → lowering from it
    press: {
      steps: ["str.pike_push_ups", "str.feet_elevated_pike", "str.wall_handstand_hold", "str.wall_handstand_negatives"],
      up: [12, 10, 30, 0],
      test: [0, 0, 0, 0, 0, 0],
    },
    /* (Teil 147, Betreiber: „alles bis auf Nordic Curls – die Übung ist nicht gut“) the back of the thighs without them:
       walkouts in the bridge → leg curls with the heels on a towel → one leg with the heel on a chair */
    ham: {
      steps: ["str.hamstring_walkouts", "str.towel_leg_curls", "str.elevated_single_leg_bridge"],
      up: [10, 10, 0],
      test: [0, 0, 0, 0, 0, 0],
    },
    // (Teil 147) calves: both legs → one leg on the step → one leg deep and slow off the step
    calf: {
      steps: ["str.calf_raises", "str.single_leg_calf_raises", "str.deficit_calf_raises"],
      up: [25, 20, 0],
      test: [1, 1, 1, 1, 1, 1],
    },
    // (Teil 147) the trunk against the arched back: plank → long lever → rollout (towel at home, ab wheel anywhere)
    core: {
      steps: ["str.plank", "str.long_lever_plank", "str.towel_rollouts"],
      up: [60, 40, 0],
      test: [0, 0, 0, 0, 0, 0],
    },
    plyoPush: {
      steps: ["pow.explosive_push_ups", "pow.clap_push_ups", "pow.chest_clap_push_ups", "pow.back_clap_push_ups"],
      up: [10, 8, 6, 0],
      test: [0, 0, 0, 1, 1, 2],
    },
    plyoLeg: {
      steps: ["pow.jump_squats", "pow.split_jumps", "pow.jump_squat_180"],
      up: [12, 10, 0],
      test: [0, 0, 0, 1, 1, 2],
    },
  };
  /* (Teil 146, Betreiber: „das nötige Equipment dazunehmen“) the same step with other equipment: rings or a suspension
     trainer for the table rows, the L-sit on dip bars for the hanging knee raise */
  const LADDER_ALT = {
    "str.table_rows_bent": ["str.ring_rows"],
    "str.table_rows": ["str.ring_rows"],
    "str.table_rows_feet_up": ["str.ring_rows_feet_up"],
    "str.hanging_knee_raises": ["str.tuck_l_sit"],
    // (Teil 147)
    "str.towel_rollouts": ["str.ab_wheel_rollouts"],
  };
  const LADDER_OF = new Map();
  for (const [k, l] of Object.entries(LADDERS)) [...l.steps, ...(l.top || [])].forEach((x) => LADDER_OF.set(x, k));
  for (const [x, alts] of Object.entries(LADDER_ALT)) alts.forEach((y) => LADDER_OF.has(y) || LADDER_OF.set(y, LADDER_OF.get(x)));
  // forms that come only through their ladder (Teil 120) – the older exercises stay in the free picks as before
  const LADDER_ONLY = new Set([
    "str.wall_push_ups", "str.knee_push_ups", "str.close_push_ups", "str.feet_elevated_push_ups", "str.archer_push_ups",
    "str.bw_squats", "str.split_squats", "str.half_pistol_squats",
    "str.chin_ups", "str.close_pull_ups", "str.close_chin_ups",
    "str.single_leg_glute_bridge", "str.tabletop_bridge", "str.full_bridge",
    "str.lying_leg_raises", "str.hanging_leg_raises",
    // Teil 146
    "str.incline_push_ups", "str.tempo_squats", "str.chair_pistol", "str.scap_pulls", "str.lying_knee_tucks",
    "str.table_rows", "str.table_rows_feet_up", "str.feet_elevated_pike", "str.wall_handstand_hold", "str.wall_handstand_negatives",
    "str.ring_rows_feet_up", "str.bar_dips", "str.tuck_l_sit",
    // Teil 147
    "str.towel_leg_curls", "str.elevated_single_leg_bridge", "str.calf_raises", "str.deficit_calf_raises",
    "str.long_lever_plank", "str.towel_rollouts", "str.ab_wheel_rollouts",
    "pow.chest_clap_push_ups", "pow.back_clap_push_ups", "pow.split_jumps", "pow.jump_squat_180",
  ]);
  const ladderStepOf = (k, key) => {
    const l = LADDERS[k];
    let i = l.steps.indexOf(key);
    // (Teil 146) an alternative with other equipment stands on the highest step it belongs to
    if (i < 0) l.steps.forEach((x, j) => (LADDER_ALT[x] || []).includes(key) && (i = j));
    return i >= 0 ? i : l.top && l.top.includes(key) ? l.steps.length - 1 : -1;
  };
  // (Teil 146) a step stored before the in-between steps (no v): its index points at the old list – the same exercise now
  const LADDER_V1 = {
    push: ["str.wall_push_ups", "str.knee_push_ups", "str.push_ups", "str.close_push_ups", "str.feet_elevated_push_ups", "str.archer_push_ups"],
    squat: ["str.bw_squats", "str.split_squats", "str.bulgarian_split_squats", "str.half_pistol_squats"],
    pull: ["str.dead_hang", "str.negative_pull_ups", "str.pull_ups"],
    legRaise: ["str.lying_leg_raises", "str.hanging_knee_raises", "str.hanging_leg_raises"],
  };
  const ladderStoredI = (k, st) => (st.v === 2 || !LADDER_V1[k] ? st.i : Math.max(0, LADDERS[k].steps.indexOf(LADDER_V1[k][Math.min(st.i, LADDER_V1[k].length - 1)])));
  /* the step that leads for a ladder, or null (no choice, no test: the planner's pick stays) */
  function ladderWant(k) {
    const l = LADDERS[k],
      st = (S.profile.ladders || {})[k],
      ft = fitnessFor(S.tests).test,
      sc = ft && Number.isFinite(ft.scores?.str) ? ft.scores.str : null;
    if (st && (sc == null || !ft.date || st.d >= ft.date)) return Math.min(ladderStoredI(k, st), l.steps.length - 1);
    return sc != null ? l.test[sc] : null;
  }
  /* the form of step i that fits the unit; going down when the step does not fit; the grip of the week at the top */
  function ladderPick(k, i, loc, eq, ds, used) {
    const l = LADDERS[k];
    for (let j = i; j >= 0; j--) {
      let keys = [l.steps[j], ...(LADDER_ALT[l.steps[j]] || [])];
      if (l.top && j === l.steps.length - 1) {
        const w = Math.floor((parse(ds).getTime() / 864e5 + 3) / 7);
        keys = l.top.map((_, n) => l.top[(w + n) % l.top.length]);
      }
      for (const key of keys) if (EX[key] && !used.has(key) && okEx(EX[key], loc, eq)) return key;
    }
    return null;
  }
  /* (Teil 121) the jump or clap form that fits a strength exercise: the split squat gets the split jump, the single-leg
     squat the half turn; otherwise the step of the jump/clap ladder (or its first one) */
  const PLYO_PAIR = {
    "str.bw_squats": "pow.jump_squats",
    "str.split_squats": "pow.split_jumps",
    "str.bulgarian_split_squats": "pow.split_jumps",
    "str.half_pistol_squats": "pow.jump_squat_180",
  };
  // strength exercises outside the ladders with the same pattern
  // (Teil 122) with weights and machines too: the plyo form stays bodyweight – the weight comes after the jumps
  const PLYO_OF = {
    "str.lunges": "plyoLeg",
    "str.goblet_squats": "plyoLeg",
    "str.barbell_back_squat": "plyoLeg",
    "str.leg_press": "plyoLeg",
    "str.bench_press": "plyoPush",
    "str.dumbbell_press": "plyoPush",
    "str.chest_press_machine": "plyoPush",
  };
  PLYO_PAIR["str.lunges"] = "pow.split_jumps";
  function plyoFor(key, loc, eq, ds, used) {
    const k = LADDER_OF.get(key),
      pk = (k && LADDERS[k].plyo) || PLYO_OF[key];
    if (!pk) return null;
    const pair = PLYO_PAIR[key];
    if (pair && !used.has(pair) && okEx(EX[pair], loc, eq)) return pair;
    return ladderPick(pk, ladderWant(pk) ?? (pair ? ladderStepOf(pk, pair) : 0), loc, eq, ds, used);
  }
  /* (Teil 121) the strength unit: placeholders for the plyo part (their forms follow the strength exercises in
     ladderApply), the activation and the isometric close */
  function plyoMaxPick(loc, eq) {
    return ["pow.jump_squats", "pow.explosive_push_ups"].filter((k) => okEx(EX[k], loc, eq)).map((id) => ({ kind: "ex", id }));
  }
  const ACT_EX = ["str.glute_bridges", "str.band_external_rotation", "str.band_face_pulls", "str.light_external_rotation", "str.bird_dog", "str.dead_bugs", "str.tibialis_raises"],
    ISO_EX = ["str.plank", "str.side_plank", "str.hollow_hold", "str.copenhagen_plank", "str.dead_hang", "str.single_leg_kick_hold"];
  function fromList(list, n, loc, eq, used) {
    const out = shuffle(list.filter((k) => EX[k] && !used.has(k) && okEx(EX[k], loc, eq))).slice(0, n);
    out.forEach((k) => used.add(k));
    return out.map((id) => ({ kind: "ex", id }));
  }
  // the bands first when they are there (shoulder and hip awake), then the floor
  const actPick = (loc, eq, used) => {
    const band = fromList(ACT_EX.filter((k) => /band/.test(k)), 1, loc, eq, used);
    return band.concat(fromList(ACT_EX, 3 - band.length, loc, eq, used));
  };
  const isoPick = (loc, eq, used, n) => fromList(ISO_EX, n, loc, eq, used);
  /* applied to a freshly built unit before its targets are set (buildSessionCore) */
  function ladderApply(blocks, loc, eq, ds, soft) {
    const used = new Set(blocks.flatMap((b) => b.items.map((it) => it.id).filter(Boolean)));
    for (const b of blocks) {
      // the activation, the holds at the close and the plyo part keep their own choice
      if (b.rounds || ["warm", "cool"].includes(b.key) || ["iso", "plyoMax"].includes(b.lbl)) continue;
      for (const it of b.items) {
        const k = it.id && LADDER_OF.get(it.id);
        if (!k) continue;
        const want = ladderWant(k);
        if (want == null) continue;
        used.delete(it.id);
        const to = ladderPick(k, want, loc, eq, ds, used);
        if (to) it.id = to;
        used.add(it.id);
      }
    }
    // (Teil 121) the plyo part of the strength unit: the forms that fit its strength exercises, at most two
    const pm = blocks.find((b) => b.lbl === "plyoMax");
    if (pm) {
      // with room for one form: legs and arms in turn by the day
      const strAll = blocks.filter((b) => b.key === "str" && !b.rounds).flatMap((b) => b.items),
        odd = Math.floor(parse(ds).getTime() / 864e5) % 2 === 1,
        strIt = pm.items.length === 1 && odd ? [...strAll].reverse() : strAll,
        u = new Set(used),
        out = [];
      pm.items.forEach((it) => u.delete(it.id));
      for (const it of strIt) {
        if (out.length >= pm.items.length) break;
        const f = it.id && plyoFor(it.id, loc, eq, ds, u);
        if (f && !out.some((x) => LADDER_OF.get(x) === LADDER_OF.get(f))) {
          out.push(f);
          u.add(f);
        }
      }
      // nothing to pair with: the placeholders at the step of their ladder
      if (!out.length)
        for (const it of pm.items) {
          const k = LADDER_OF.get(it.id),
            f = ladderPick(k, ladderWant(k) ?? 0, loc, eq, ds, u);
          if (f) out.push(f), u.add(f);
        }
      if (out.length) {
        pm.min = Math.round((pm.min / Math.max(1, pm.items.length)) * out.length);
        pm.items = out.map((id) => ({ kind: "ex", id }));
      } else {
        const st = blocks.find((b) => b.key === "str" && !b.rounds);
        if (st) st.min += pm.min;
        blocks.splice(blocks.indexOf(pm), 1);
      }
    }
    // contrast: the matching jump or clap form before push-ups and squats in a strength block – not when the unit has its
    // own plyo part (Teil 121)
    if (soft || young() || pm) return;
    const inUnit = new Set(blocks.flatMap((b) => b.items.map((it) => it.id).filter(Boolean)));
    for (const b of blocks) {
      if (b.key !== "str" || b.rounds || /contrast|kontrast/i.test(b.sets || "")) continue;
      for (const it of b.items) {
        const k = it.id && LADDER_OF.get(it.id),
          pk = (k && LADDERS[k].plyo) || PLYO_OF[it.id];
        if (!pk || LADDERS[pk].steps.some((x) => inUnit.has(x))) continue;
        const pre = plyoFor(it.id, loc, eq, ds, new Set());
        if (pre) {
          it.pre = pre;
          inUnit.add(pre);
        }
      }
    }
  }
  /* the last complete performances of an exercise (newest first), as in lastBwPerf: the weaker side per set */
  function ladderPerfs(id, before, n) {
    const from = iso(addDays(parse(before), -56)),
      out = [];
    for (const e of [...S.log].sort((a, b) => b.date.localeCompare(a.date))) {
      if (out.length >= n) break;
      if (!e || e.src === "club" || !Array.isArray(e.perf) || e.date >= before || e.date < from) continue;
      if (e.completed !== true || e.inputConfirmed !== true || !validEffort(e)) continue;
      const p = e.perf.find((x) => x && x.id === id),
        reps = (p && Array.isArray(p.sets) ? p.sets : []).map((r) => {
          const lr = r ? [r.rL, r.rR].filter(Number.isFinite) : [];
          return lr.length ? Math.min(...lr) : r && r.r;
        });
      if (!reps.length || !reps.every((v) => Number.isFinite(v) && v > 0)) continue;
      out.push({ minR: Math.min(...reps), hard: e.rpe > e.tHi || p.effort === "hard" });
    }
    return out;
  }
  /* ready for the next step: the target of this step twice in a row, effort not too high */
  function ladderReady(id, ds) {
    const k = LADDER_OF.get(id);
    if (!k) return false;
    const l = LADDERS[k],
      i = ladderStepOf(k, id),
      // (Teil 146) Fitness & Figur: muscle building – all sets at the top of the stage's range (15 / 12 / 12), holds as they are
      fb = blockInfo(ds),
      thr = fb && fb.k === "fit" && !TIMED.has(id) && l.up[i] ? Math.min(l.up[i], fb.st === 0 ? 15 : 12) : l.up[i];
    if (!thr || i >= l.steps.length - 1) return false;
    const pf = ladderPerfs(id, ds, 2);
    return pf.length === 2 && pf.every((x) => x.minR >= thr && !x.hard);
  }
  const ladderTxt = () =>
    S.profile.lang === "de"
      ? { fit: "Muskelaufbau: 3 s ablassen, unten 1 s halten. Gehen alle Sätze sauber bis oben im Wiederholungsbereich, kommt die nächste Stufe.", easier: "Leichter", harder: "Schwerer", step: (i, n) => `Stufe ${i} von ${n}`, ready: (x) => `Zweimal geschafft – bereit für die nächste Stufe: ${x}`, done: (x) => `Neue Stufe: ${x}`, locked: "Schon begonnen – die Stufe wechselt ab der nächsten Einheit.", pre: (x) => `Zuerst ${x} – 3–5 explosiv, dann direkt:` }
      : { fit: "Muscle building: 3 s down, 1 s hold at the bottom. Once every set reaches the top of the rep range cleanly, the next step comes.", easier: "Easier", harder: "Harder", step: (i, n) => `Step ${i} of ${n}`, ready: (x) => `Done twice – ready for the next step: ${x}`, done: (x) => `New step: ${x}`, locked: "Already started – the step changes from the next unit.", pre: (x) => `First ${x} – 3–5 explosive, then straight into:` };
  /* the line before a strength exercise with its contrast form */
  function ladderPreHtml(it) {
    if (!it.pre || !EX[it.pre]) return "";
    return `<span class="last lkalt">⚡ ${esc(ladderTxt().pre(exText(it.pre).name))}</span> ${hasSketch(it.pre) ? `<button type="button" class="exn" data-exinfo="${it.pre}"><span class="exi" aria-hidden="true">i</span></button>` : ""}<br>`;
  }
  /* step, suggestion and the two buttons under an exercise of a ladder (not in a preview, not once the unit is done) */
  function ladderHtml(sess, bi, ni, preview) {
    const b = sess.blocks[bi],
      it = b && b.items[ni],
      k = it && it.id && LADDER_OF.get(it.id);
    if (!k || preview || b.rounds || doneOn(sess.date || ui.sel)) return "";
    const l = LADDERS[k],
      i = ladderStepOf(k, it.id),
      T = ladderTxt();
    let h = `<div class="altrow"><span class="sub">${esc(T.step(i + 1, l.steps.length))}</span>`;
    // (Teil 146) Fitness & Figur: before the next step comes the tempo, then the reps
    const fb = blockInfo(sess.date || ui.sel);
    if (fb && fb.k === "fit" && !TIMED.has(it.id)) h = `<div class="sub">${esc(T.fit)}</div>` + h;
    if (i > 0) h += ` <button type="button" class="btn sec altbtn" data-ladder="${bi}.${ni}.-1"><span aria-hidden="true">▼</span><span>${T.easier}</span></button>`;
    if (i < l.steps.length - 1) h += ` <button type="button" class="btn sec altbtn" data-ladder="${bi}.${ni}.1"><span aria-hidden="true">▲</span><span>${T.harder}</span></button>`;
    h += `</div>`;
    if (ladderReady(it.id, sess.date || ui.sel)) h = `<div class="note">${esc(T.ready(exText(l.steps[i + 1]).name))}</div>` + h;
    return h;
  }
  /* "easier" / "harder": the step is kept for the ladder; this unit changes when the exercise is not started yet, the
     open units ahead take the new step on their next build */
  function ladderAction(key) {
    const sess = S.sessions[ui.sel];
    if (!sess) return;
    const [bi, ni, dir] = String(key).split(".").map(Number),
      b = sess.blocks[bi],
      it = b && b.items[ni],
      k = it && it.id && LADDER_OF.get(it.id);
    if (!k || ![-1, 1].includes(dir)) return;
    const l = LADDERS[k],
      i = Math.max(0, Math.min(l.steps.length - 1, ladderStepOf(k, it.id) + dir));
    S.profile.ladders = { ...(S.profile.ladders || {}), [k]: { i, d: iso(today()), v: 2 } };
    if (altStarted(sess, bi, ni)) {
      store.save();
      toast(ladderTxt().locked);
      return render();
    }
    const used = new Set(sess.blocks.flatMap((x) => x.items.map((y) => y.id).filter(Boolean)));
    used.delete(it.id);
    const to = ladderPick(k, i, sess.loc, sess.eq || [], sess.date || ui.sel, used);
    if (to && to !== it.id) {
      it.id = to;
      delete it.target;
      if (S.profile.work !== "phys" && sess.progression) {
        const tg = strengthTarget(sess, b, it);
        if (tg) it.target = tg;
      }
      const rows = sess.perf && sess.perf[`${bi}.${ni}`];
      if (rows && !rows.some((r) => r && Object.values(r).some(altVal))) delete sess.perf[`${bi}.${ni}`];
    }
    // the open units ahead (nothing entered yet) follow the new step
    for (const [ds, s2] of Object.entries(S.sessions)) {
      if (ds <= (sess.date || ui.sel) || !s2 || !Array.isArray(s2.blocks) || doneOn(ds)) continue;
      if (s2.flow || Object.keys(s2.perf || {}).length || Object.keys(s2.checked || {}).length) continue;
      const u = new Set(s2.blocks.flatMap((x) => x.items.map((y) => y.id).filter(Boolean)));
      s2.blocks.forEach((b2) => {
        if (b2.rounds || ["warm", "cool"].includes(b2.key)) return;
        b2.items.forEach((x) => {
          if (LADDER_OF.get(x.id) !== k) return;
          u.delete(x.id);
          const t2 = ladderPick(k, i, s2.loc, s2.eq || [], ds, u);
          if (t2 && t2 !== x.id) {
            x.id = t2;
            delete x.target;
            if (S.profile.work !== "phys" && s2.progression) {
              const tg = strengthTarget(s2, b2, x);
              if (tg) x.target = tg;
            }
          }
          u.add(x.id);
        });
      });
    }
    store.save();
    toast(ladderTxt().done(exText(it.id).name));
    render();
  }
