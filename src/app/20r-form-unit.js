  /* ============ Teil 153 (Betreiber 30.12.2026): Formen-Einheit ============
     „Eine Möglichkeit, wo man gezielt nur Formen machen kann – didaktisch die schwierigen Parts drillen und am Ende der
     Einheit zusammenbauen.“ A taekwondo technique unit can be switched to a form unit right at the unit (the quick
     switch next to „Nur 15 Minuten“). In the 4 weeks before an exam the switch says so, as long as no form unit is in
     the week yet – nothing is switched by itself.
     The unit (the part–whole way of learning a form):
       warm-up · the form in sections, slowly, then in tempo · the difficult spots on their own · put together
       (sections 1–2, 1–3 …) · the whole form with the voice · an exam run without it · an older form to refresh
     The sections come from the floor pattern (a new line starts at a turn), the difficult spots from the steps (long turns,
     jumps, one-leg stances and side kicks, kick and landing, slow motion, the diagonals, two foot moves in one step) and
     from the steps marked in the sheet. In the rounds the voice calls the steps at their tempo, again and again; in the
     exam run it stays silent. (Teil 154: no switch any more – the form unit is the unit type C of taekwondo, „Formen“ in
     the list of the unit and planned where „Technik & Kondition“ was, 20s-attack-defence.js.) Round items: { kind: "round", k: "form", fid, ph, fa, fb, tp, cl, sp, dk } – the unit
     carries fm: { id, rv }. */
  const FM_W = 120,
    FM_B = 30;
  const FM_ORDER = { wt: ["wt:1", "wt:2", "wt:3", "wt:4", "wt:5", "wt:6", "wt:7", "wt:8"], itf: ["itf:k8", "itf:k7", "itf:k6", "itf:k5", "itf:k4", "itf:k3", "itf:k2", "itf:k1", "itf:d1"] };
  const FM_TXT = {
    de: {
      exam: (d) => `Prüfung in ${d} Tagen – eine Formen-Einheit pro Woche hilft beim Zusammenbauen: oben „Formen“ wählen.`,
      note: "Formen-Einheit: erst die Teile langsam, dann im Tempo, die schwierigen Stellen einzeln, am Ende die ganze Form – zuletzt ohne Ansage wie in der Prüfung. Die Ansage sagt die Schritte im Takt; im Prüfungsdurchgang bleibt sie still.",
      examNote: (d, nm) => `Prüfung in ${d} Tagen: ${nm} steht im Mittelpunkt.`,
      blk: "Formen",
      ph: { slow: "Langsam mit Ansage", norm: "Im Tempo mit Ansage", spot: "Schwierige Stelle", chain: "Zusammenbauen", whole: "Ganze Form mit Ansage", exam: "Prüfungsdurchgang", rv: "Wiederholung" },
      sec: (nm, k, n, a, b) => `${nm} · Abschnitt ${k}/${n}: Schritt ${a}–${b}`,
      secD: (slow) => (slow ? "Langsam und genau – Stellung, Blick, Technik. Mehrmals, nach jedem Durchgang zurück an den Anfang des Abschnitts." : "Im normalen Tempo, ohne Pause zwischen den Schritten – mehrmals."),
      spot: (nm, i) => `${nm} · Schritt ${i}`,
      chain: (nm, k, a, b) => `${nm} · Abschnitt 1–${k}: Schritt ${a}–${b}`,
      chainD: "Die Abschnitte am Stück, mehrmals. Wo es hakt: kurz anhalten, die Stelle einmal langsam, dann weiter.",
      whole: (nm) => `${nm} · die ganze Form`,
      wholeD: "Am Stück mit Ansage, von der Bereitschaft bis zurück an den Startpunkt – zwei- bis dreimal.",
      examT: (nm) => `${nm} · ohne Ansage`,
      examD: "Wie in der Prüfung: Gruß, Bereitschaft, die ganze Form, am Ende am Startpunkt stehen. Danach kurz prüfen: Wo hast du gezögert? Diese Stelle markierst du im Ablauf als schwierig – sie kommt dann beim nächsten Mal dran.",
      rvD: "Eine ältere Form zum Auffrischen – in der Prüfung wird sie oft mit verlangt. Am Stück mit Ansage.",
      dk: {
        spin: "Nur die Drehung: aus der Stellung davor 5× drehen, der Blick geht zuerst, sicher landen – dann mit der Technik.",
        jump: "Nur der Sprung: 5× aus dem Stand, weich landen und die Stellung sofort halten – dann mit der Technik.",
        bal: "Gleichgewicht: auf einem Bein 2× 20 Sekunden je Seite halten, dann den Tritt langsam aus dem angehobenen Knie, 5× je Seite.",
        kick: "Tritt und Landung: 5× den Tritt, dann kontrolliert in die Stellung setzen – nicht hineinfallen.",
        slow: "Langsame Bewegung: über 4–5 Sekunden mit voller Spannung, ruhig ausatmen.",
        diag: "Die Schräge: Füße und Blick genau in die Diagonale, 5× hin und zurück.",
        two: "Zwei Fußbewegungen in einem Schritt: 5× langsam, die Reihenfolge sauber.",
        turn: "Die Drehung: 5× langsam, der Blick geht zuerst, die Stellung am Ende sofort fest.",
        mark: "Deine markierte Stelle: 5× langsam, dann 5× im Tempo.",
      },
      spotD: (line, dk) => `${line}. ${dk} Die Ansage nimmt den Schritt davor und danach dazu.`,
      from: (a) => `Ab Schritt ${a}`,
      endS: "Ende – zurück an den Anfang",
      endW: "Ende – zurück in die Bereitschaft",
      mark: "Als schwierig markieren",
      marked: "Schwierig markiert",
      markS: "Markierte Schritte übt die Formen-Einheit als schwierige Stellen.",
    },
    en: {
      exam: (d) => `Exam in ${d} days – one form unit a week helps to put it together: choose “Forms” above.`,
      note: "Form unit: the parts slowly first, then in tempo, the difficult spots on their own, the whole form at the end – last without the voice as in the exam. The voice calls the steps in time; in the exam run it stays silent.",
      examNote: (d, nm) => `Exam in ${d} days: ${nm} is the centre of it.`,
      blk: "Forms",
      ph: { slow: "Slowly with the voice", norm: "In tempo with the voice", spot: "Difficult spot", chain: "Putting it together", whole: "The whole form with the voice", exam: "Exam run", rv: "Refresher" },
      sec: (nm, k, n, a, b) => `${nm} · section ${k}/${n}: steps ${a}–${b}`,
      secD: (slow) => (slow ? "Slowly and exactly – stance, eyes, technique. Several times, after each run back to the start of the section." : "At the usual tempo, no pause between the steps – several times."),
      spot: (nm, i) => `${nm} · step ${i}`,
      chain: (nm, k, a, b) => `${nm} · sections 1–${k}: steps ${a}–${b}`,
      chainD: "The sections in one go, several times. Where it sticks: stop briefly, the spot once slowly, then on.",
      whole: (nm) => `${nm} · the whole form`,
      wholeD: "In one go with the voice, from the ready posture back to the starting point – two or three times.",
      examT: (nm) => `${nm} · without the voice`,
      examD: "As in the exam: bow, ready posture, the whole form, finish on the starting point. Then check briefly: where did you hesitate? Mark that spot as difficult in the sequence – it comes up next time.",
      rvD: "An older form to refresh – exams often ask for it too. In one go with the voice.",
      dk: {
        spin: "The turn alone: 5× from the stance before, the eyes go first, land safely – then with the technique.",
        jump: "The jump alone: 5× from standing, land softly and hold the stance at once – then with the technique.",
        bal: "Balance: hold on one leg 2× 20 seconds per side, then the kick slowly out of the lifted knee, 5× per side.",
        kick: "Kick and landing: 5× the kick, then set down into the stance under control – don't fall into it.",
        slow: "Slow motion: over 4–5 seconds with full tension, breathe out calmly.",
        diag: "The diagonal: feet and eyes exactly on the diagonal, 5× there and back.",
        two: "Two foot moves in one step: 5× slowly, the order clean.",
        turn: "The turn: 5× slowly, the eyes go first, the stance firm at once at the end.",
        mark: "Your marked spot: 5× slowly, then 5× in tempo.",
      },
      spotD: (line, dk) => `${line}. ${dk} The voice takes the step before and after it too.`,
      from: (a) => `From step ${a}`,
      endS: "End – back to the start",
      endW: "End – back to the ready posture",
      mark: "Mark as difficult",
      marked: "Marked as difficult",
      markS: "The form unit drills marked steps as difficult spots.",
    },
  };
  const fmT = () => FM_TXT[S.profile.lang === "de" ? "de" : "en"];
  const fmSheetId = (task) => (/^tk_form_\d$/.test(task || "") ? "wt:" + task.slice(8) : /^it_tul_[a-z]\d$/.test(task || "") ? "itf:" + task.slice(7) : null);
  /* the steps marked as difficult in the sheet: S.profile.pmHard = { "itf:k5": [9, 13] } */
  const pmHardOf = (id) => {
    const h = S.profile.pmHard && S.profile.pmHard[id];
    return Array.isArray(h) ? h.filter((i) => Number.isInteger(i) && i > 0) : [];
  };
  function pmHardToggle(id, i) {
    if (!Number.isInteger(i) || i < 1) return false;
    const cur = new Set(pmHardOf(id));
    cur.has(i) ? cur.delete(i) : cur.add(i);
    const all = { ...(S.profile.pmHard || {}) };
    if (cur.size) all[id] = [...cur].sort((p, q) => p - q).slice(0, 12);
    else delete all[id];
    S.profile.pmHard = all;
    if (typeof store !== "undefined" && store.save) store.save();
    return cur.has(i);
  }
  /* the sections: a new line of the pattern starts at a turn of 90° or more; lines are joined to sections of at least 4
     steps, a short rest goes to the last section */
  function fmSections(P) {
    const n = P.steps.length - 1,
      cuts = [1];
    for (let i = 2; i <= n; i++) if (Math.abs(P.steps[i].turn || 0) >= 90) cuts.push(i);
    const lines = cuts.map((a, k) => [a, (cuts[k + 1] || n + 1) - 1]),
      out = [];
    for (const [a, b] of lines) {
      const last = out[out.length - 1];
      if (last && last[1] - last[0] + 1 < 4) last[1] = b;
      else out.push([a, b]);
    }
    if (out.length > 1 && out[out.length - 1][1] - out[out.length - 1][0] + 1 < 3) out[out.length - 2][1] = out.pop()[1];
    return out;
  }
  /* how difficult a step is, and what kind of difficulty leads */
  function fmScore(P, i, marks) {
    const s = P.steps[i],
      k = s.k && s.k.n,
      t = Math.abs(s.turn || 0),
      c = [];
    if (marks && marks.includes(i)) c.push(["mark", 4]);
    if (t >= 270 || (s.jp && !s.sh)) c.push(["spin", 3]);
    if (s.jp || s.j || ["jump2", "jumpA", "ifly"].includes(k)) c.push(["jump", 3]);
    if (s.st === "gub" || ["iyop", "yeop", "idwit"].includes(k)) c.push(["bal", 2]);
    if (k) c.push(["kick", 1]);
    if (s.sl) c.push(["slow", 1]);
    if (s.f && s.f.length === 2) c.push(["diag", 1]);
    if (s.dr || s.p1 || s.pv) c.push(["two", 1]);
    if (t === 180) c.push(["turn", 0.5]);
    if (!c.length) return { i, sc: 0, dk: null };
    c.sort((p, q) => q[1] - p[1]);
    return { i, sc: c.reduce((a, x) => a + x[1], 0), dk: c[0][0] };
  }
  function fmSpots(P, n, marks) {
    const all = P.steps.map((s, i) => (i ? fmScore(P, i, marks) : null)).filter((x) => x && x.sc >= 1);
    all.sort((p, q) => q.sc - p.sc || p.i - q.i);
    const out = [];
    // the most difficult first (the unit takes them in this order when time is short; it shows them in the order of the form)
    for (const x of all) if (out.length < n && out.every((o) => Math.abs(o.i - x.i) > 1)) out.push(x);
    return out;
  }
  /* the forms of the unit: the form for the next exam (or of the exam in the next 4 weeks) and an older one */
  function fmForms(ds, st) {
    const ex = tkdExamNow(ds),
      codes = ex && ex.style === st && formTask(st, ex.code) ? [ex.code] : formCodes(st),
      ids = codes.map((c) => fmSheetId(formTask(st, c))).filter((id) => id && pmBuild(id)),
      order = FM_ORDER[st] || [];
    let main = ids[ids.length - 1] || null;
    /* (Teil 158, Betreiber 31.12.2026: „Ich habe keinen Gürtel bei ITF und deshalb den 10. Kup eingetragen – warum bekomme
       ich bei Formen als erstes Choong-Moo?“) below the first form (10th Kup: the exam to the 9th has no form) the next form
       on the way up – Chon-Ji, Taegeuk Il Jang – and never the highest */
    if (!main) {
      const age = ageAt(today());
      let c = (ex && ex.style === st && ex.code) || tkdGradeOf(st) || null;
      for (let k = 0; c && k < 12 && !main; k++) {
        const ft = formTask(st, c),
          id = ft && fmSheetId(ft);
        if (id && pmBuild(id)) main = id;
        else c = TKDT.nextGrade(st, c, age);
      }
    }
    // no steps for the form of the grade yet (a Dan form): the highest form there are steps for
    if (!main) main = order.filter((id) => pmBuild(id)).pop() || null;
    if (!main) return null;
    const older = order.slice(0, Math.max(0, order.indexOf(main))).filter((id) => pmBuild(id)),
      day = Math.round(new Date(ds + "T12:00:00").getTime() / 864e5);
    return { main, rv: older.length ? older[day % older.length] : null, ex: ex && ex.style === st ? ex : null };
  }
  const fmAvail = (st) => (FM_ORDER[st] || []).some((id) => pmBuild(id));
  /* the rounds: everything the didactic order has, each with its weight; the most important ones that fit the time, in
     the didactic order. Short units take the sections in pairs, so the whole form still comes in parts. */
  function fmRounds(N, main, rv) {
    const P = pmBuild(main),
      n = P.steps.length - 1;
    let secs = fmSections(P);
    while (secs.length > 1 && secs.length + 3 > N) {
      const m = [];
      for (let k = 0; k < secs.length; k += 2) m.push([secs[k][0], (secs[k + 1] || secs[k])[1]]);
      secs = m;
    }
    const spots = fmSpots(P, 3, pmHardOf(main)),
      L = [],
      add = (p, it) => L.push({ p, it: { kind: "round", k: "form", fid: main, ...it } });
    secs.forEach(([a, b], k) => add(2 + k * 0.01, { ph: "sec", tp: "slow", fa: a, fb: b, cl: 1, sn: k + 1, sc: secs.length }));
    secs.forEach(([a, b], k) => add(5 + k * 0.01, { ph: "sec", tp: "norm", fa: a, fb: b, cl: 1, sn: k + 1, sc: secs.length }));
    spots.forEach((x, k) => add([1, 3, 6][k], { ph: "spot", tp: "slow", fa: Math.max(1, x.i - 1), fb: Math.min(n, x.i + 1), sp: x.i, dk: x.dk, cl: 1 }));
    for (let k = 2; k < secs.length; k++) add(4 + k * 0.01, { ph: "chain", tp: "norm", fa: 1, fb: secs[k - 1][1], cl: 1, sn: k });
    add(0, { ph: "whole", tp: "norm", fa: 1, fb: n, cl: 1 });
    add(0, { ph: "exam", tp: "norm", fa: 1, fb: n, cl: 0 });
    add(7, { ph: "exam", tp: "norm", fa: 1, fb: n, cl: 0 });
    if (rv) add(3.5, { fid: rv, ph: "rv", tp: "norm", fa: 1, fb: pmBuild(rv).steps.length - 1, cl: 1 });
    const keep = new Set(L.map((x, k) => [x.p, k]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).slice(0, N).map((x) => x[1]));
    // the didactic order: the sections (slow, then in tempo, each after its slow run), the spots, putting it together,
    // the whole form, the refresher, the exam run(s) last
    const rank = (it) => (it.ph === "sec" ? it.sn * 2 + (it.tp === "norm" ? 1 : 0) : it.ph === "spot" ? 100 + it.sp : it.ph === "chain" ? 200 + it.sn : it.ph === "whole" ? 300 : it.ph === "rv" ? 400 : 500);
    const out = L.filter((x, k) => keep.has(k)).map((x) => x.it).sort((p, q) => rank(p) - rank(q));
    // (Teil 154) more time than parts: the whole form and the hardest spot again, before the exam runs
    const ex = out.findIndex((it) => it.ph === "exam"),
      more = [{ kind: "round", k: "form", fid: main, ph: "whole", tp: "norm", fa: 1, fb: n, cl: 1 }, ...(spots[0] ? [{ kind: "round", k: "form", fid: main, ph: "spot", tp: "norm", fa: Math.max(1, spots[0].i - 1), fb: Math.min(n, spots[0].i + 1), sp: spots[0].i, dk: spots[0].dk, cl: 1 }] : [])];
    for (let k = 0; out.length < N; k++) out.splice(ex < 0 ? out.length : ex, 0, { ...more[k % more.length] });
    return out;
  }
  /* the forms block of the unit for the minutes it has (built inside buildSessionCore, with the warm-up and the
     cool-down of every unit around it) */
  function fmMain(ds, st, mins) {
    const F = fmForms(ds, st);
    if (!F) return null;
    const ka = kidAge(),
      w = ka != null && ka <= 9 ? 90 : FM_W,
      N = Math.max(3, Math.floor((mins * 60 + FM_B) / (w + FM_B))),
      items = fmRounds(N, F.main, F.rv);
    return { F, block: { key: "main", lbl: "forms", min: Math.ceil((items.length * (w + FM_B) - FM_B) / 60), rounds: true, w, b: FM_B, items } };
  }
  /* the title and text of a form round (list, training mode, the call at the start) */
  function fmRoundInfo(it) {
    const T = fmT(),
      P = pmBuild(it.fid);
    if (!P) return { title: T.blk, desc: "" };
    const n = P.steps.length - 1,
      a = Math.max(1, Math.min(n, it.fa || 1)),
      b = Math.max(a, Math.min(n, it.fb || n)),
      nm = PM_NAME(it.fid);
    let title, desc, label;
    if (it.ph === "sec") (title = T.sec(nm, it.sn || 1, it.sc || 1, a, b)), (desc = T.secD(it.tp === "slow")), (label = T.ph[it.tp === "slow" ? "slow" : "norm"]);
    else if (it.ph === "spot") {
      const i = Math.max(1, Math.min(n, it.sp || a));
      title = T.spot(nm, i);
      desc = T.spotD(pmLine(P, i), T.dk[it.dk] || T.dk.turn);
      label = T.ph.spot;
    } else if (it.ph === "chain") (title = T.chain(nm, it.sn || 2, a, b)), (desc = T.chainD), (label = T.ph.chain);
    else if (it.ph === "exam") (title = T.examT(nm)), (desc = T.examD), (label = T.ph.exam);
    else if (it.ph === "rv") (title = T.whole(nm)), (desc = T.rvD), (label = T.ph.rv);
    else (title = T.whole(nm)), (desc = T.wholeD), (label = T.ph.whole);
    // the call at the start of the round: parts the recorded voice has – the phase, the form, the section
    const say = [label, nm, it.ph === "sec" ? (S.profile.lang === "de" ? "Abschnitt " : "Section ") + (it.sn || 1) : ""].filter(Boolean).join(". ");
    return { title, desc, label, say, svg: `<svg class="sketch pmtop fmtop" viewBox="0 0 240 210" aria-hidden="true">${pmTopSvg(P, b, 1)}</svg>` };
  }
  /* the voice in a form round: the steps of the part in order at their tempo, then back to its start and again */
  function fmTick(tm, it) {
    const P = pmBuild(it.fid);
    if (!P) return;
    const T = fmT(),
      n = P.steps.length - 1,
      a = Math.max(1, Math.min(n, it.fa || 1)),
      b = Math.max(a, Math.min(n, it.fb || n));
    if (tm.fmR !== tm.round) {
      tm.fmR = tm.round;
      tm.fmI = -1;
      tm.fmNext = tm.left - 3;
    }
    if (tm.left > tm.fmNext || tm.left <= 2 || (tm.left >= 9 && tm.left <= 11)) return;
    let show, gap;
    if (tm.fmI === -1 || tm.fmI == null) {
      show = a <= 1 ? "Junbi" : T.from(a);
      gap = 3;
      tm.fmI = a;
    } else if (tm.fmI > b) {
      show = a <= 1 && b >= n ? T.endW : T.endS;
      gap = 5;
      tm.fmI = -1;
    } else {
      const s = P.steps[tm.fmI],
        d = pmDur(s, "normal");
      show = pmSay(P, tm.fmI);
      gap = it.tp === "slow" ? Math.max(3, Math.round(d * 1.8) + 1) : Math.max(2, Math.round(d) + 1);
      tm.fmI++;
    }
    tm.cmdTxt = tm.cmdLast = show;
    cmdSay({ show, speak: show });
    tm.fmNext = tm.left - gap;
  }
  /* (Teil 154) the switch „Nur Formen“ is gone – „Formen“ is the unit type C of taekwondo; before an exam a technique or
     partner unit of taekwondo still says when no form unit is in the week yet */
  const fmUnitOk = (setup) => !!setup && (setup.type === "T" || setup.type === "P") && (setup.sport || mainSport()) === "taekwondo" && fmAvail(setup.tstyle || tkdStyle());
  /* the line under the switches: on – the way back; before an exam (no form unit in the week yet) – the hint */
  function fmChipSub(ds, sess, setup) {
    const T = fmT();
    if (!fmUnitOk(setup)) return "";
    const ex = tkdExamNow(ds);
    if (!ex) return "";
    const mo = monday(parse(ds)),
      week = Array.from({ length: 7 }, (_, k) => iso(addDays(mo, k)));
    return week.some((d) => S.sessions[d] && S.sessions[d].fm) ? "" : T.exam(ex.days);
  }
