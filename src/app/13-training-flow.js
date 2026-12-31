  /* ============ Training flow: explicit input, compact navigation and shared timer ownership ============ */
  const flowText = () =>
    S.profile.lang === "de"
      ? {
          adjust: "Einheit anpassen",
          why: "Warum diese Einheit?",
          next: "Als Nächstes",
          progress: (n, total) => `${n} von ${total} Übungen erledigt`,
          check: "Hakenfläche antippen zum Abhaken · i öffnet die Übungserklärung.",
          chooseEffort: "Wie anstrengend war die Einheit? (Pflicht)",
          effortFine: "Genauer: Skala 1–10",
          effortHelp: "1–3 leicht · 4–6 mittel · 7–8 schwer · 9–10 sehr schwer",
          durationHint: "Vorgeschlagen ist die geplante Dauer – ändere sie, wenn du kürzer oder länger trainiert hast.",
          durationEarly: (m) =>
            `Eingetragen sind ${m} Minuten. Wenn du früher aufgehört hast: Abbrechen tippen und die Dauer anpassen.`,
          missingEffort: "Bitte wähle deine tatsächliche Anstrengung von 1 bis 10.",
          missingDuration: "Bitte trage eine Dauer von 1 bis 300 Minuten ein.",
          pausedSession: "Trainings-Timer pausiert. Du kannst ihn später fortsetzen.",
          pausedFree: "Freier Rundentimer pausiert.",
          overview: "Zur Trainingsübersicht",
          previous: "Vorherige Runde",
          nextRound: "Nächste Runde auswählen",
          start: "Runde starten",
          resume: "Fortsetzen",
          pause: "Timer pausieren",
          anchors: "Diese Grundübungen bleiben für vergleichbare Kraftprotokolle wiederkehrend im Plan.",
        }
      : {
          adjust: "Adjust session",
          why: "Why this session?",
          next: "Up next",
          progress: (n, total) => `${n} of ${total} exercises completed`,
          check: "Tap the check control to mark complete · i opens exercise details.",
          chooseEffort: "How hard was the session? (required)",
          effortFine: "More precise: scale 1–10",
          effortHelp: "1–3 easy · 4–6 moderate · 7–8 hard · 9–10 very hard",
          durationHint: "The planned duration is suggested – change it if you trained shorter or longer.",
          durationEarly: (m) => `${m} minutes are entered. If you stopped early, tap Cancel and adjust the duration.`,
          missingEffort: "Please choose your actual effort from 1 to 10.",
          missingDuration: "Please enter a duration from 1 to 300 minutes.",
          pausedSession: "Session timer paused. You can resume it later.",
          pausedFree: "Free round timer paused.",
          overview: "Back to session overview",
          previous: "Previous round",
          nextRound: "Select next round",
          start: "Start round",
          resume: "Resume",
          pause: "Pause timer",
          anchors: "These basic exercises recur in your plan so strength performances stay comparable.",
        };
  function finishDraft() {
    if (!ui.finishDraft || ui.finishDraft.ds !== ui.sel)
      ui.finishDraft = {
        ds: ui.sel,
        minutes: S.sessions[ui.sel]?.min || S.profile.minutes,
        // the suggested duration counts as actual unless changed; an early finish asks about it (see fSave)
        minutesConfirmed: true,
        minutesTouched: false,
        rpe: null,
        doseChoice: "hold",
        note: "",
      };
    return ui.finishDraft;
  }
  function readFinishDraft() {
    const draft = finishDraft(),
      min = document.getElementById("fMin"),
      effort = document.getElementById("fRpe"),
      note = document.getElementById("fNote");
    if (min) draft.minutes = Number(min.value);
    if (effort) draft.rpe = effort.value === "" ? null : Number(effort.value);
    if (min && Number(min.value) !== (S.sessions[ui.sel]?.min || S.profile.minutes)) draft.minutesTouched = true;
    if (note) draft.note = note.value.slice(0, 300);
    return draft;
  }
  function validateFinish() {
    const draft = readFinishDraft(),
      txt = flowText(),
      errors = [];
    if (!Number.isInteger(draft.rpe) || draft.rpe < 1 || draft.rpe > 10) errors.push(txt.missingEffort);
    if (!Number.isInteger(draft.minutes) || draft.minutes < 1 || draft.minutes > 300)
      errors.push(txt.missingDuration);
    const el = document.getElementById("finishError");
    if (el) {
      el.textContent = errors.join(" ");
      el.hidden = !errors.length;
    }
    return errors.length === 0;
  }
  function finishFormHtml(sess) {
    const draft = finishDraft(),
      txt = flowText(),
      completed = sessionCompletion(sess).complete;
    return `<div id="sessionFinish"><h2>${t("finish")}</h2><div class="panel"><div class="field"><label class="lab" for="fMin">${t("duration")}</label><input id="fMin" type="number" inputmode="numeric" min="1" max="300" value="${Number.isFinite(draft.minutes) ? draft.minutes : ""}"><span class="sub">${txt.durationHint}</span></div>
        <div class="field"><span class="lab" id="effortLabel">${txt.chooseEffort}</span><div class="effort-faces" role="group" aria-labelledby="effortLabel">${effortFaces()
          .map(
            ([n, f, l]) =>
              `<button type="button" data-effort="${n}" data-face="1" aria-pressed="${faceOf(draft.rpe) === n}" aria-label="${esc(l)}"><span aria-hidden="true">${f}</span><small>${esc(l)}</small></button>`,
          )
          .join("")}</div>${
          simpleView()
            ? ""
            : `<details class="effort-fine"><summary>${txt.effortFine}</summary><div class="effort-options" role="group" aria-labelledby="effortLabel">${Array.from(
                { length: 10 },
                (_, i) => i + 1,
              )
                .map(
                  (n) =>
                    `<button type="button" data-effort="${n}" aria-pressed="${draft.rpe === n}" aria-label="${n} / 10">${n}</button>`,
                )
                .join("")}</div><span class="sub">${txt.effortHelp}</span></details>`
        }<input id="fRpe" type="hidden" value="${draft.rpe ?? ""}"><div id="doseAdvice">${effortControlHtml(sess,draft)}</div></div>
        <div class="field"><label class="lab" for="fNote">${t("note")}</label><textarea id="fNote" placeholder="${esc(t("notePh"))}">${esc(draft.note)}</textarea></div><div class="field"><div id="finishError" role="alert" class="note warn" hidden></div><button type="button" class="btn${completed ? " all-done" : ""}" id="fSave">${completed ? trainingText().ready : trainingText().complete}</button></div></div></div>`;
  }
  function effortControlHtml(sess, d, sheet = false) {
    const de = S.profile.lang === "de", f = effortFace(d.rpe), dose = sess?.effortDose;
    if (!f) return "";
    if (!dose?.eligible) return `<p class="sub">${de ? "Bewertung gespeichert für Belastung und Verlauf. Die heutigen Schutz- und Erholungsvorgaben haben Vorrang." : "Rating counts towards load and history. Today's protection and recovery rules take priority."}</p>`;
    const choice = d.doseChoice || "hold", percent = effortRequest(d.rpe, choice), type = typeLbl(sess.type, sess);
    const question = f === 6 ? (de ? "Nächste Einheit dieser Art etwas fordernder?" : "Make the next session of this type a little harder?")
      : (de ? "Nächste Einheit dieser Art etwas leichter?" : "Make the next session of this type a little easier?");
    const controls = f >= 6 ? `<span class="lab">${question}</span><div class="chips">${["hold","change"].map(v => `<button type="button" class="chip" data-dose-choice="${v}"${sheet ? ' data-dose-sheet="1"' : ''} aria-pressed="${choice === v}">${v === "hold" ? (de ? "Beibehalten" : "Keep it") : f === 6 ? "+5 %" : f === 8 ? "−5 %" : "−10 %"}</button>`).join("")}</div>` : "";
    const next = Math.max(.8, Math.min(1.2, dose.factor * (1 + (percent || 0) / 100)));
    const info = !percent || next === dose.factor
      ? (de ? "Die bisherige Anpassung bleibt. Tagesform und Periodisierung werden weiter berücksichtigt." : "Keep the current adjustment. Readiness and periodisation still apply.")
      : (de ? `Für die nächste Einheit „${type}“: Steuerimpuls ${percent > 0 ? "+" : ""}${percent} %, umgesetzt über die Pausen. Gerundet und auf ±20 % begrenzt.`
        : `For the next “${type}” session: ${percent > 0 ? "+" : ""}${percent}% planning impulse, applied through rests. Rounded and capped at ±20%.`);
    return `${controls}<p class="sub" role="status">${info}</p>`;
  }
  const finishEffortControl = d => ({v:1,face:effortFace(d.rpe),choice:d.doseChoice || "hold"});
  function itemTitle(sess, bi, ni) {
    const it = sess.blocks[bi].items[ni];
    if (it.kind === "hard") return hardTxt(it.id, it.h)[0];
    if (it.kind === "run") return t("run");
    if (it.kind === "exam") return examItem(it.id)?.[S.profile.lang] || t("main");
    if (EX[it.id]) return exText(it.id).name;
    if (it.kind === "round") return roundInfo(it).title;
    return `${t("main")} ${ni + 1}`;
  }
  function relevantEquipment(id, eq) {
    const alternatives = (EX[id]?.eq || "").split(/[|+]/).filter(Boolean);
    return eq
      .filter((x) => alternatives.includes(x))
      .sort()
      .join(",");
  }
  // Repeated basic movements provide comparable logs; remaining slots retain the existing exercise variety.
  function strengthBasics(n, loc, eq, used, prefer) {
    const groups = loc === "studio" ? studioBasics() : [
        ["str.barbell_back_squat", "str.goblet_squats", "str.leg_press", "str.lunges"],
        ["str.bench_press", "str.dumbbell_press", "str.push_ups"],
        [
          "str.seated_cable_row",
          "str.band_rows",
          "str.pull_ups",
          "str.negative_pull_ups",
          "str.plank",
          "str.dead_bugs",
        ],
      ],
      selected = [];
    for (const group of groups) {
      const candidates = EX.filter(
        (e) => e.cat === "str" && group.includes(e.key) && okEx(e, loc, eq) && !used.has(e.id),
      ).sort((a, b) => (prefer && !group.free ? prefer(b) - prefer(a) : 0) || group.indexOf(a.key) - group.indexOf(b.key));
      if (candidates[0] && selected.length < n) {
        selected.push({ kind: "ex", id: candidates[0].id, basic: true });
        used.add(candidates[0].id);
      }
    }
    return selected.concat(pickEx("str", Math.max(0, n - selected.length), loc, eq, used, prefer));
  }

  function saveTrainingSession() {
    const sess = S.sessions[ui.sel],
      ty = sess ? sess.type : planOn(ui.sel);
    if (doneOn(ui.sel) || !validateFinish()) return;
    const actual = readFinishDraft();
    stopAllTimers();
    ui.workout = null;
    ui.focus = false;
    const completion = sessionCompletion(sess),
      minutes = actual.minutes;
    const replanned = changeLog(() => S.log.push({
      id: "e" + Date.now().toString(36),
      date: ui.sel,
      src: "own",
      type: ty,
      minutes,
      perf: collectPerf(sess),
      // (Teil 154) which C unit it was (Formen / Angriff & Abwehr; without: the old technique & conditioning)
      ...(sess && sess.cv ? { cv: sess.cv } : {}),
      plannedRounds: (roundBlock(sess) || { items: [] }).items.length,
      rounds: sess ? (roundBlock(sess)?.items || []).filter((it, i) => roundDone(sess, i + 1)).length : 0,
      completedRounds: sess
        ? (roundBlock(sess)?.items || []).filter((it, i) => roundDone(sess, i + 1)).length
        : 0,
      completed: completion.complete,
      openExercises: completion.open,
      progression: sess?.progression,
      effortDose: sess?.effortDose,
      effortControl: finishEffortControl(actual),
      rpe: actual.rpe,
      inputConfirmed: true,
      tHi: sess ? sess.tHi : rpeRange(ty, ui.sel).hi,
      note: actual.note,
      sport: sess?.sport || mainSport(),
      // style (taekwondo) or discipline (kickboxing) of the unit, for the history and the load areas (7b B2)
      tstyle: (sess?.sport || mainSport()) === "taekwondo" ? sess?.tstyle || tkdStyle() : undefined,
      disc: (sess?.sport || mainSport()) === "kickboxing" ? sess?.disc || S.profile.disc : undefined,
      sid: sess?.id,
      reg: sessionRegions(sess),
      plyo: plyoLog(sess),
    }));
    store.save();
    ui.win = true;
    render();
    showWin(S.log[S.log.length - 1]);
    if (replanned) toast(t("replanned"));
  }
  /* Shares of an own session from its exercises (warm-up, cool-down, mobility and hardening blocks do not count);
     without enough exercises the entry falls back to the table of its type (core/history.js) */
  function sessionRegions(sess) {
    // taekwondo technique, sparring and fight-conditioning units: the kick rounds carry the load – style table (7b B1)
    if (sess && sess.sport === "taekwondo" && ["T", "P", "C"].includes(sess.type)) return tkdRegions(sess.tstyle || tkdStyle());
    const list = [];
    (sess?.blocks || []).forEach((b) => {
      if (!["warm", "cool", "mob", "hard", "wrist"].includes(b.key))
        b.items.forEach((it) => {
          if (it.kind === "ex" && EX[it.id]) list.push(exRegions(EX[it.id]));
        });
    });
    return list.length >= 3 ? meanRegions(list) || undefined : undefined;
  }
  /* free run: km and pace shown behind minutes */
  const runInfo = (e) =>
    e.run === "free" && e.km > 0
      ? ` · ${numF(e.km)} km · ${paceOf(e.minutes, e.km)} /km`
      : "";
  function paceOf(min, km) {
    const sec = Math.round((min * 60) / km);
    return `${Math.floor(sec / 60)}:${pad(sec % 60)}`;
  }
  const freeRunSel = (setup, ty) => ty === "K" && setup.loc === "out" && setup.run === "free";

  function lastPerf(id, before) {
    const logs = S.log.filter((e) => e.perf && e.date < before).sort((a, b) => b.date.localeCompare(a.date));
    for (const e of logs) {
      const p = e.perf.find((x) => x.id === id);
      if (p && p.sets.length) return p.sets;
    }
    return null;
  }
  const fmtSets = (sets, id) =>
    sets.map((x) => `${x.r ?? "–"}${TIMED.has(id) ? "s" : ""}${x.kg ? ` × ${x.kg} kg` : ""}`).join(" · ");
  /* Returns (and lazily creates) the logged sets for one exercise; key = "<blockIndex>.<itemIndex>" */
  function perfRows(sess, key, b) {
    sess.perf = sess.perf || {};
    if (!sess.perf[key]) {
      const n = b.items ? blockSets(b) : parseInt(b.sets) || 3;
      sess.perf[key] = Array.from({ length: n }, () => ({ r: null, kg: null }));
    }
    return sess.perf[key];
  }
  /* one-legged exercises: left and right are entered separately; the set counts (r) once both legs are in,
     as the weaker leg – so progression, "last time" and completion keep working on one number */
  const legLabels = () => (S.profile.lang === "de" ? ["Links", "Rechts"] : ["Left", "Right"]);
  /* One-legged sets: the set value r is the weaker side and only exists while BOTH sides are entered.
     Deleting one side reopens the set. Old logs with only a shared r (no rL/rR yet) stay as they are. */
  function legSync(row) {
    if (!("rL" in row) && !("rR" in row)) return;
    const has = (v) => v != null && v !== "";
    row.r = has(row.rL) && has(row.rR) ? Math.min(+row.rL, +row.rR) : null;
  }
  function legInputs(key, i, row, ph, timed) {
    const LR = legLabels();
    return ["rL", "rR"]
      .map((f, k) => {
        const v = row[f] ?? (row.rL == null && row.rR == null ? row.r : null);
        return `<input class="si${v != null && v !== "" ? " ok" : ""}" type="text" inputmode="numeric" data-k="${key}" data-i="${i}" data-f="${f}" value="${v ?? ""}" placeholder="${ph}" aria-label="${t("setL")} ${i + 1} ${LR[k]} ${timed ? t("secs") : t("reps")}">`;
      })
      .join("");
  }
  function setsHtml(sess, bi, n, b, id, rounds, preview = false) {
    if (preview) return "";
    const key = `${bi}.${n}`,
      kg = hasKg(id);
    if (rounds) {
      const rows = perfRows(sess, key, { sets: "1" });
      return `<div class="sets nokg" style="grid-template-columns:auto minmax(0,1fr)"><span class="sl">${t("kg")}</span><input class="si" type="text" inputmode="decimal" data-k="${key}" data-i="0" data-f="kg" value="${rows[0].kg ?? ""}" aria-label="${t("kg")}"></div>`;
    }
    const rows = perfRows(sess, key, b),
      target = b.items[n].target,
      timed = TIMED.has(id),
      hold = [
        [20, 30],
        [30, 45],
        [45, 60],
      ][doseLevel(b)] || [30, 45],
      ph = timed ? String(hold[0]) : ((b.sets || "").match(/(\d+)[–-](\d+)/) || [, "10"])[1];
    let h = timed ? `<div class="last" style="margin-top:6px">${t("holdTarget")(rows.length, hold)}</div>` : "";
    const leg = lrEx(EX[id]?.key),
      LR = legLabels();
    h += leg
      ? `<div class="sets leg ${kg ? "" : "nokg"}"><span></span><span class="hd">${LR[0]} · ${timed ? t("secs") : t("reps")}</span><span class="hd">${LR[1]}</span>${kg ? `<span class="hd">${t("kg")}</span>` : ""}<span></span>`
      : `<div class="sets ${kg ? "" : "nokg"}"><span></span><span class="hd">${timed ? t("secs") : t("reps")}</span>${kg ? `<span class="hd">${t("kg")}</span>` : ""}<span></span>`;
    rows.forEach((r, i) => {
      const ok = r.r != null && r.r !== "" ? " ok" : "";
      h += `<span class="sl${ok}" data-sl="${key}.${i}">${t("setL")} ${i + 1}</span>${leg ? legInputs(key, i, r, `${S.profile.lang === "de" ? "Ziel" : "Goal"} ${target ? target.r : ph}`, timed) : `<input class="si${ok}" type="text" inputmode="numeric" data-k="${key}" data-i="${i}" data-f="r" value="${r.r ?? ""}" placeholder="${S.profile.lang === "de" ? "Ziel" : "Goal"} ${target ? target.r : ph}" aria-label="${t("setL")} ${i + 1} ${timed ? t("secs") : t("reps")}">`}${kg ? `<input class="si" type="text" inputmode="decimal" data-k="${key}" data-i="${i}" data-f="kg" value="${r.kg ?? ""}" placeholder="${target?.kg ?? "kg"}" aria-label="${t("setL")} ${i + 1} kg">` : ""}<button type="button" class="x" data-rmset="${key}" data-i="${i}" aria-label="−">−</button>`;
    });
    const last = lastPerf(id, sess.date);
    return (
      h +
      `</div><div class="setfoot"><span class="last">${last ? `${t("lastTime")}: ${esc(fmtSets(last, id))}` : ""}</span><button type="button" class="btn ghost" data-addset="${key}">${t("addSet")}</button></div>`
    );
  }
  /* Lead/rear side for hooks, uppercuts and kicks: hands alternate; a kick comes from the side opposite the last strike */
  const FIXED = {
    jab: "L",
    cross: "R",
    jabb: "L",
    crossb: "R",
    side: "L",
    hookk: "L",
    sweep: "L",
    back: "R",
    shook: "R",
    jback: "R",
    jshook: "R",
    swfront: "L",
    // Teil 99: the skip step always kicks with the lead leg
    skside: "L",
    skround: "L",
    skroundh: "L",
    // Teil 103: the switch jump kicks with the rear leg
    jround: "R",
    jfront: "R",
    // Teil 114: the inside low kick, the side kick to the head, the outside crescent and the switch roundhouse with the lead leg
    lowki: "L",
    sideh: "L",
    outcr: "L",
    swround: "L",
    // Teil 136: the defensive side kick with the lead leg, the spinning backfist with the rear hand (turning away over the lead side)
    sided: "L",
    sbf: "R",
  };
  const DEF = {
    calf: "R",
    incr: "R",
    hook: "L",
    hookb: "L",
    upper: "R",
    front: "L",
    round: "R",
    roundh: "R",
    axe: "L",
    lowk: "R",
    knee: "R",
    brazil: "R",
    tornado: "R",
    dblk: "L",
    jknee: "R",
  };
  const SIDED = new Set([
    "hook",
    "hookb",
    "upper",
    "front",
    "round",
    "roundh",
    "side",
    "back",
    "hookk",
    "axe",
    "brazil",
    "shook",
    "tornado",
    "dblk",
    "jback",
    "jshook",
    "swfront",
    "sweep",
    "lowk",
    "knee",
    "jknee",
    "skside",
    "skround",
    "skroundh",
    "jround",
    "jfront",
    "lowki",
    "calf",
    "sideh",
    "incr",
    "outcr",
    "swround",
    "sided",
    "sbf",
  ]);
  /* the side of every strike (straight punches too) – the movement rules of the combo builder use it (08g-flow.js) */
  // (Teil 132) ov: the sides set by hand in an own combo (null = automatic) – the next strike alternates from them
  function rawSides(c, ov = mycSides(c)) {
    let last = null,
      prev = null;
    return c.map((x, i) => {
      if (!STRIKE.has(x) && !tkm().SIDED.has(x)) return null;
      // a real double stays on its side: jab–jab, jab–lead hook, body hook–head hook (Teil 43)
      // (Teil 136) taekwondo: the sides of a fighter combo too – never against a fixed side
      const s = (ov && (SIDED.has(x) ? !SIDE_LOCK.has(x) : tkm().SIDED.has(x) && !tkm().FIXED[x]) && (ov[i] === "L" || ov[i] === "R") && ov[i]) || FIXED[x] || tkm().FIXED[x] || (last ? (FLOW_DBL.has(prev + ">" + x) ? last : last === "L" ? "R" : "L") : DEF[x] || tkm().SIDE_DEF[x]);
      last = s;
      prev = x;
      return s;
    });
  }
  function sides(c, ov) {
    const sd = rawSides(c, ov === undefined ? mycSides(c) : ov);
    return c.map((x, i) => (SIDED.has(x) || tkm().SIDED.has(x) ? sd[i] : null));
  }
  // a single technique outside a combo (partner attack, quick answer): its usual side, so every kick says V or H
  const oneSide = (x) => (SIDED.has(x) ? FIXED[x] || DEF[x] : tkm().SIDED.has(x) ? tkm().FIXED[x] || tkm().SIDE_DEF[x] : null);
  const sideLbl = (s) => (S.profile.lang === "de" ? (s === "L" ? "V" : "H") : s);
  /* one technique chip (kicks red, V/H side mark) – also used inside the partner groups */
  function techChip(x, sd) {
    const sr = tkm().SERIES[x];
    // series: one bracketed chip around the parts, arrows between them (fast sequence without setting down)
    if (sr) return `<span class="ser">${sr.p.map(([y, s]) => techChip(y, s)).join('<b class="arr">›</b>')}</span>`;
    return `<span class="${isKickId(x) ? "k" : ""}">${esc(techNm(x))}${sd ? `<i>${sideLbl(sd)}</i>` : ""}</span>`;
  }
  /* technique name in the display; taekwondo: Korean (WT transliteration) or the app language by the name switch, speech always app language */
  function techNm(x, speech) {
    const lg = S.profile.lang === "de" ? 0 : 1,
      k = tkm().TECH[x];
    if (k && tkm().SERIES[x] && speech) return tkm().SERIES[x].p.map(([y, s]) => techNm(y, true) + (s ? (lg === 0 ? (s === "L" ? " vorne" : " hinten") : s === "L" ? " lead" : " rear") : "")).join(", ");
    if (k) return !speech && tkdNames() === "ko" && k[2] ? k[2] : k[lg];
    // (Teil 143) the grading techniques the animation shows only there
    if (!TECH[x] && EXAM_X[x]) return EXAM_X[x].n[lg];
    return TECH[x][lg];
  }
  const isKickId = (x) => KICKS.has(x) || TKDT.KICKS.has(x) || !!(EXAM_X[x] && EXAM_X[x].k);
  /* Teil 103 (Betreiber 14.12.2026): kicks in a row (kickboxing) as one framed group – an arrow between them,
     a switch jump marked with its own arrow and colour; taekwondo keeps its series bracket */
  const SWJ_IDS = new Set(["jround", "jfront"]);
  const kbKickId = (x) => KICKS.has(x) && !tkm().TECH[x];
  function chipRun(c, sd, from = 0, to = c.length) {
    let h = "",
      i = from;
    while (i < to) {
      let j = i;
      while (j < to && kbKickId(c[j])) j++;
      if (j - i >= 2) {
        const jump = c.slice(i + 1, j).some((x) => SWJ_IDS.has(x));
        h += `<span class="kch${jump ? " j" : ""}">${c
          .slice(i, j)
          .map((x, k) => (k ? `<b class="arr">${SWJ_IDS.has(x) ? "⤴" : "›"}</b>` : "") + techChip(x, sd[i + k]))
          .join("")}</span>`;
        i = j;
      } else h += techChip(c[i], sd[i++]);
    }
    return h;
  }
  function comboHtml(c, sdOv) {
    // (Teil 142) sdOv: the sides a grading part names
    const sd = sdOv || sides(c);
    // (Teil 89: a tap opens the combination as an animation – kickboxing and boxing)
    return `<div class="combo"${cbAttr(c)}>${chipRun(c, sd)}</div>`;
  }
  /* Settings form of an existing session; "dirty" = the form was changed but the session not rebuilt yet */
  const setupOf = (sess, ds) => ({
    ds,
    loc: sess.loc,
    // the simple view only offers partner/bag – hidden extra equipment must not stick to a rebuilt session
    eq: sess.eq.filter(
      (x) => !(x === "bag" && sess.eq.includes("partner")) && (!simpleView() || ["partner", "group", "bag", "pads"].includes(x)),
    ),
    type: sess.type,
    run: !!sess.run,
    // kind of endurance (29.11.2026); an older run unit counts as basic endurance
    end: sess.enduPick === "base" || (sess.run && !sess.enduPick) ? "base" : "iv",
    ivk: sess.enduPick && sess.enduPick !== "base" ? sess.enduPick : "auto",
    // (Teil 149) the rounds at the bag
    bagm: sess.bagm || "mix",
    sport: sess.sport || mainSport(),
    tstyle: sess.tstyle || tkdStyle(),
    disc: sess.disc || S.profile.disc,
    min: sess.min || sessMin(sess.type),
  });
  function setupDirty(ds) {
    const sess = S.sessions[ds],
      su = ui.setup;
    if (!sess || !su || su.ds !== ds) return false;
    const base = setupOf(sess, ds),
      // only equipment the session type can use counts; the fitness gym brings its own
      eqKey = (e, ty, loc) =>
        loc === "studio" ? "studio" : [...new Set(e.filter((x) => (EQ_FOR[ty] || []).includes(x)))].sort().join();
    return (
      su.type !== base.type ||
      su.loc !== base.loc ||
      su.min !== base.min ||
      (su.sport || mainSport()) !== base.sport ||
      ((su.sport || mainSport()) === "taekwondo" && (su.tstyle || tkdStyle()) !== base.tstyle) ||
      ((su.sport || mainSport()) === "kickboxing" && (su.disc || S.profile.disc) !== base.disc) ||
      !!su.run !== base.run ||
      (su.type === "K" && ((su.end || "iv") !== base.end || ((su.end || "iv") === "iv" && (su.ivk || "auto") !== base.ivk))) ||
      ((su.type === "T" || su.type === "C") && su.eq.includes("bag") && !su.eq.includes("partner") && (su.bagm || "mix") !== base.bagm) ||
      eqKey(su.eq, su.type, su.loc) !== eqKey(base.eq, base.type, base.loc)
    );
  }
  /* Style (taekwondo: WT or ITF-D) or discipline (kickboxing) of this unit only – the default comes from the profile and the profile stays untouched */
  function unitSubRow(setup) {
    const sp = setup.sport || mainSport();
    if (sp === "taekwondo") {
      const cur = setup.tstyle || tkdStyle();
      return `<div class="field"><span class="lab">${t("unitStyleL")}</span><div class="seg">${TKDT.STYLES.map((k) => `<button type="button" data-ustyle="${k}" aria-pressed="${cur === k}">${t("tkd").styles[k]}</button>`).join("")}</div></div>`;
    }
    if (sp === "kickboxing") {
      const cur = setup.disc || S.profile.disc,
        young = ageExact(today()) != null && ageExact(today()) < 15;
      return `<div class="field"><span class="lab">${t("unitDiscL")}</span><div class="seg g2">${["lc", "kl", "fc", "k1"].filter((k) => !(young && (k === "fc" || k === "k1"))).map((k) => `<button type="button" data-udisc="${k}" aria-pressed="${cur === k}">${t("disc")[k]}</button>`).join("")}</div></div>`;
    }
    return "";
  }
  /* The setup form only asks what matters for the chosen session type */
  function setupFields(setup, ty) {
    const has = (k) => setup.eq.includes(k),
      fight = ty === "T" || ty === "C" || ty === "P";
    let h = "";
    // short on time: no partner, only a bag or a pull-up bar (21.11.2026)
    const low = lowTime();
    if (low) h += `<div class="field"><span class="sub">${t("life").lowSetup}</span></div>`;
    if (fight)
      h += `<div class="field"><span class="lab">${t("pbQ")}</span><div class="seg${low ? "" : " g2"}">${(low ? ["bag", "none"] : ["bag", "partner", "group", "none"]).map((k) => `<button type="button" data-pb="${k}" aria-pressed="${k === "none" ? !has("partner") && !has("bag") : k === "partner" ? has(k) && !has("group") : has(k)}">${t("pb")[k]}</button>`).join("")}</div>${has("group") && !low ? `<span class="sub">${t("grpHint")}</span>` : ""}</div>`;
    // (Teil 149) with a bag and without a partner: how many rounds at the bag
    if ((ty === "T" || ty === "C") && !low && has("bag") && !has("partner") && setup.loc !== "out") {
      const bm = setup.bagm || "mix",
        lim = bagLim();
      h += `<div class="field"><span class="lab">${t("bagmQ")}</span><div class="seg g3">${BAG_MODES.map((k) => `<button type="button" data-bagm="${k}" aria-pressed="${bm === k}" ${k === "all" && lim ? "disabled" : ""}>${t("bagm")[k]}</button>`).join("")}</div><span class="sub">${esc(lim && bm !== "mix" ? t("bagmLim") : t("bagmSub")[bm])}</span></div>`;
    }
    // conditioning (29.11.2026): basic endurance or intervals (with the kind), outdoors also the free run
    if (ty === "K" && !low) {
      const es = setup.run === "free" ? "free" : setup.end === "base" ? "base" : "iv",
        ik = setup.ivk || "auto",
        out = setup.loc === "out";
      h += `<div class="field"><span class="lab">${t("enduQ")}</span><div class="seg">${(out ? ["base", "iv", "free"] : ["base", "iv"]).map((k) => `<button type="button" data-endu="${k}" aria-pressed="${es === k}" ${k === "free" && kneeAnk() ? "disabled" : ""}>${t("enduOpt")[k]}</button>`).join("")}</div>${es === "free" ? `<span class="sub">${t("freeRunHint")}</span>` : es === "base" ? `<span class="sub">${t("ivkHint").base}</span>` : ""}${out && kneeAnk() ? `<span class="sub">${t("runLock")}</span>` : ""}</div>`;
      if (es === "iv")
        h += `<div class="field"><span class="lab">${t("ivkQ")}</span><div class="seg g3">${["auto", "x4", "thr", "lac", "alac", "fight"].map((k) => `<button type="button" data-ivk="${k}" aria-pressed="${ik === k}">${t("ivk")[k]}</button>`).join("")}</div><span class="sub">${t("ivkHint")[ik]}</span></div>`;
    }
    const runOnly = !!setup.run && setup.run !== "free" && canRun(ty, setup.loc),
      studio = !low && setup.loc === "studio" && (ty === "S" || ty === "K");
    if (studio) h += `<div class="field"><span class="sub">${t("studioNote")}</span></div>`;
    const chips =
      ty === "P" || runOnly || studio || simpleView()
        ? []
        : EQ_FOR[ty].filter((k) => t("equip")[k] && (k !== "pads" || has("partner")) && (!low || k === "bar") && (!["chair", "light", "table"].includes(k) || setup.loc === "home"));
    if (chips.length)
      h += `<div class="field"><span class="lab">${ty === "T" || ty === "C" ? t("suppEq") : t("equipQ")}</span><div class="chips">${chips.map((k) => `<button type="button" class="chip" data-eq="${k}" aria-pressed="${has(k)}">${t("equip")[k]}</button>`).join("")}</div></div>`;
    return h;
  }

  /* (Teil 114, Betreiber 15.12.2026) more units on one day – mobility in the evening, a training camp: the additional units of
     the day, and the button to add one (up to today; not on a break). They count as training and load, the plan's unit
     of the day stays as it is. */
  function extraPanel(ds) {
    if (ds > iso(today()) || pausedOn(ds)) return "";
    const xs = S.log.filter((e) => e.date === ds && e.xtra);
    let h = xs
      .map(
        (e) =>
          `<div class="clubbox xtrabox"><span>+ ${esc(moveName(e) || typeLbl(e.type, e))} · ${e.minutes} ${t("min")}${e.rpe ? " · " + esc(effortTxt(e.rpe)) : ""}${e.km ? ` · ${e.km} km` : ""}</span><span class="minirow"><button type="button" class="btn ghost" data-edit="${e.id}">${t("edit")}</button><button type="button" class="btn ghost" data-del="${e.id}">${t("del")}</button></span></div>`,
      )
      .join("");
    h += `<div class="minirow" style="justify-content:flex-end"><button type="button" class="btn ghost" data-xtra="${ds}">+ ${t("xtraAdd")}</button></div>`;
    return h;
  }
  /* Club training on the selected day: log it, move it, mark it as cancelled – or add one that wasn't planned */
  function clubPanel(ds) {
    const cl = clubOn(ds),
      cd = clubDone(ds),
      c = (S.cov || {})[ds] || {},
      past = ds <= iso(today());
    if (!cl && !cd && !c.off)
      return past && !pausedOn(ds) && !(simpleView() && !(S.profile.club && S.profile.club.days.length))
        ? `<div class="minirow" style="justify-content:flex-end"><button type="button" class="btn ghost" data-clublog="${ds}">+ ${t("clubAdd")}</button></div>`
        : "";
    let body,
      acts = "";
    if (cd) {
      body = `✓ ${t("clubKinds")[cd.ck] || ""} · ${cd.minutes} ${t("min")} · ${effortTxt(cd.rpe)}`;
      acts = `<button type="button" class="btn ghost" data-edit="${cd.id}">${t("edit")}</button><button type="button" class="btn ghost" data-del="${cd.id}">${t("del")}</button>`;
    } else if (c.off) {
      body = c.off === "moved" ? t("movedTo")(dayLbl(c.to)) : c.off === "miss" ? t("clubMissed") : t("clubCancelled");
      acts = `<button type="button" class="btn ghost" data-cundo="${ds}">${t("undo")}</button>`;
    } else {
      body = `${cl.min} ${t("min")}${c.from ? ` · ${t("movedFrom")(dayLbl(c.from))}` : ""}`;
      if (past) acts += `<button type="button" class="btn ghost" data-clublog="${ds}">${t("clubLog")}</button>`;
      if (ds >= iso(today()))
        acts += `<button type="button" class="btn ghost" data-cmove="${ds}">${t("move")}</button><button type="button" class="btn ghost" data-ccancel="${ds}">${t("clubCancel")}</button>`;
    }
    return `<div class="panel clubbox" style="--tc:var(--c-V)"><div class="sess"><span class="code V${codeIco() ? " ico" : ""}" aria-hidden="true">${codeOf("V")}</span><span class="lbl"><b>${t("club")}</b><div class="sub">${esc(body)}</div></span></div><div class="minirow" style="padding:0 12px 10px;justify-content:flex-end">${acts}</div></div>`;
  }
  /* Teil 95: a form with a knee or ankle limit – jumps only hinted, stances a little higher (Taegeuk 8 and several Tul
     have jumping kicks; the limit says "keine Sprünge") */
  const taskDesc = (x, m) => {
    const tx = x[S.profile.lang],
      d = m === "p" ? tx[1] : tx[2] || tx[1];
    const de = S.profile.lang === "de",
      kn = x.tul && kneeAnk() ? (de ? " Wegen Knie/Sprunggelenk: Sprünge nur andeuten, Stellungen etwas höher." : " Because of knee/ankle: only hint at jumps, stances a little higher.") : "",
      // (Teil 108) hip: the kicks of the form only to hip height
      hp = x.tul && hipLim() ? (de ? " Wegen der Hüfte: Tritte nur bis Hüfthöhe, Sprung- und Drehtritte nur andeuten." : " Because of the hip: kicks only to hip height, only hint at jumping and spinning kicks.") : "";
    return d + kn + hp;
  };
  /* Teil 95: the form rounds of WT are Poomsae, not Tul */
  const sparModeLbl = (it) => (it.m === "t" && /^tk_form_/.test(it.id) ? "Poomsae" : t("sparMode")[it.m]);
  function renderSession() {
    const ds = ui.sel || nextTrainingDate();
    ui.sel = ds;
    const i = wd(ds),
      planned = planOn(ds),
      lg = S.profile.lang === "de" ? 0 : 1,
      ow = (S.ov || {})[ds] || {},
      recent = ds >= iso(addDays(today(), -7));
    // 7m: the strip opens on the week of the chosen day; the arrows may then show other weeks
    if (ui.wkFor !== ds) {
      ui.wk = Math.round(daysBetween(monday(today()), monday(parse(ds))) / 7);
      ui.wkFor = ds;
    }
    let h = header(t("sessTitle")) + weekNavHtml() + weekStrip(ds, "data-sel");
    h += clubPanel(ds) + extraPanel(ds);
    const pz = pausedOn(ds);
    if (pz) return h + `<div class="empty"><b>${t("pauseWhy")[pz.why]}</b>${t("pausedDay")}</div>`;
    if (!planned) {
      const lgd = S.log.find((e) => e.date === ds && mainOwn(e));
      if (lgd)
        return (
          h +
          `<div class="note ok">✓ ${t("already")} ${typeLbl(lgd.type, lgd)} · ${effortTxt(lgd.rpe)} · ${lgd.minutes} ${t("min")}</div>`
        );
      const info =
        ow.off === "moved" ? t("movedTo")(dayLbl(ow.to)) : ow.off === "skip" ? t("skipped") : t("noTraining");
      return (
        h +
        `<div class="empty"><b>${ow.off ? t("weekday")[i] : t("rest")}</b>${esc(info)}<div class="minirow" style="justify-content:center;margin-top:12px">${ow.off ? `<button type="button" class="btn ghost" data-undo="${ds}">${t("undo")}</button>` : ""}${!ow.off && recent ? `<button type="button" class="btn sec" data-add="${ds}" style="width:auto">${t("addTraining")}</button>` : ""}</div></div>`
      );
    }
    const sess = S.sessions[ds];
    const setup =
      ui.setup && ui.setup.ds === ds
        ? ui.setup
        : sess
          ? setupOf(sess, ds)
          : {
              ds,
              loc: defLoc(planned, ds),
              eq: defaultEq(ds),
              type: planned,
              run: false,
              sport: mainSport(),
              min: sessMin(planned, ds),
            };
    ui.setup = setup;
    const ty = setup.type;
    h += `<h2>${t("weekday")[i]} · ${esc(sess && sess.type === ty ? typeLbl(ty, sess) : typeLbl(ty, null, setup.sport, ds))} · ${setup.min} ${t("min")}</h2>`;
    // short on time: right at the unit, visible without opening the settings (not for a day already done)
    /* (Teil 130: the two quick switches in one compact row right at the unit – the explanation in one line below only
       while one of them is on; both can be switched off in the profile) */
    if (ds >= iso(today()) && !doneOn(ds) && hintOn("chips")) {
      const xpOk = ty !== "M" && !(sess && (sess.flow || (sess.perf && Object.keys(sess.perf).length)));
      // (Teil 153/154) before a taekwondo exam: the hint to the form unit (now „Formen“ in the list of the unit)
      const fmOk = xpOk && fmUnitOk(setup);
      h += `<div class="lowrow">${lowChipBtn()}${xpOk ? xpChipBtn(sess) : ""}</div>`;
      const on = [lowTime() ? t("life").lowChipOnS : "", sess && sess.xp ? xpT().onS : "", fmOk ? fmChipSub(ds, sess, setup) : ""].filter(Boolean);
      if (on.length) h += `<span class="sub lowsub">${esc(on.join(" "))}</span>`;
    }
    h += `<details class="panel session-settings" data-session-settings="${ds}" ${!sess || ui.sessionSettings?.[ds]?"open":""}><summary>${flowText().adjust}</summary><div>`;
    h += formHtml(ds, sess);
    // duration options: 30/45/60 and the usual length; mobility never longer than 45 minutes
    // (Teil 129) 15 = the express unit; 20 in a Form-halten period
    const durs = [...new Set([...(ty !== "M" ? [XP_MIN] : []), ...(lowTime() || keepOn(ds) ? [20, 30] : [30, 45, 60, S.profile.minutes])])]
      .filter((m) => (ty !== "M" || m <= 45) && (kidAge() == null || m <= (kidAge() <= 9 ? 30 : 45)))
      .sort((a, b) => a - b);
    h += `<div class="panel">${sportRow("data-usport", setup.sport)}${unitSubRow(setup)}<div class="field"><span class="lab">${t("sessType")}</span><div class="seg g3">${(lowTime() ? ["T", "C", "S", "K", "M"] : ["T", "C", "P", "S", "K", "M"]).map((k) => `<button type="button" data-stype="${k}" aria-pressed="${ty === k}" ${k === "P" && (koLock(ds) || ageGroup() === "kids") ? "disabled" : ""}>${esc(typeLbl(k, null, setup.sport, ds))}${k === planned ? `<small>${t("suggested")}</small>` : ""}</button>`).join("")}</div>${koLock(ds) ? `<span class="sub">${t("koNote")}</span>` : ""}</div>
 <div class="field"><span class="lab">${t("dur")}</span><div class="seg">${durs.map((m) => `<button type="button" data-dur="${m}" aria-pressed="${setup.min === m}">${m}</button>`).join("")}</div></div>
 <div class="field"><span class="lab">${t("where")}</span><div class="seg ${ty === "S" || ty === "K" ? "g2" : ""}">${(ty === "S" || ty === "K" ? ["gym", "studio", "home", "out"] : ["gym", "home", "out"]).map((l) => `<button type="button" data-loc="${l}" aria-pressed="${setup.loc === l}">${t("locs")[l]}</button>`).join("")}</div></div>
${setupFields(setup, ty)}
 <div class="field">${sess && setupDirty(ds) ? `<span class="sub setup-dirty">● ${t("setupChanged")}</span>` : ""}<button class="btn${sess && !setupDirty(ds) ? " sec" : ""}" type="button" id="buildSess">${freeRunSel(setup, ty) ? t("freeRunLog") : sess ? t("recreate") : t("create")}</button><div class="minirow" style="justify-content:space-between">${recent && !doneOn(ds) ? `<button type="button" class="btn ghost" data-move="${ds}">${t("move")}</button>` : ""}${ow.t && !ow.from && !doneOn(ds) ? `<button type="button" class="btn ghost" data-unplan="${ds}">${t("removeExtra")}</button>` : ""}${ow.from ? `<span class="sub">${t("movedFrom")(dayLbl(ow.from))}</span>` : ""}</div></div></div>`;
    h += `</div></details>`;
    if (!sess) {
      const dn = S.log.find((e) => e.date === ds && mainOwn(e));
      return dn ? h + `<div class="note ok">✓ ${t("already")} ${effortTxt(dn.rpe)} · ${dn.minutes} ${t("min")}${runInfo(dn)}</div>` : h;
    }
    // Vorbereitung als eine ruhige Zeile; der Start-Knopf steht fest unten über der Leiste (01.12.2026)
    const doneTop = S.log.find((e) => e.date === ds && mainOwn(e)),
      de = S.profile.lang === "de";
    if (doneTop) h += `<div class="note ok">✓ ${t("already")} ${effortTxt(doneTop.rpe)} · ${doneTop.minutes} ${t("min")}${runInfo(doneTop)}</div>`;
    else {
      const gear = sess.eq.filter((k) => k !== "group").map((k) => t("equip")[k] || t("pb")?.[k] || k).join(", "),
        snd = isIOS()
          ? de
            ? "iPhone: Schalter an der Seite auf Ton stellen, sonst bleiben Gong und Ansagen stumm."
            : "iPhone: set the side switch to ring, otherwise gong and calls stay silent."
          : isAndroid()
            ? de
              ? "Android: Medienlautstärke hochdrehen (Lautstärketaste → Musiknote), sonst sind Gong und Ansagen leise."
              : "Android: turn up the media volume (volume key → music note), otherwise gong and calls are quiet."
            : "";
      h += `<div class="prep"><span>🎒 ${de ? "Bereitlegen" : "Prepare"}: ${esc(gear || (de ? "keine zusätzliche Ausrüstung" : "no extra equipment"))}</span>${snd ? `<span>🔔 ${snd}</span>` : ""}</div>`;
    }
    if (!simpleView()) h += progressionInfoHtml(true);
    const rbS = roundBlock(sess);
    h += `<div class="tags">${simpleView() ? "" : `<span class="tg ok">${t("rpeTarget")} ${sess.rpe}</span>`}${sess.blk ? `<span class="tg blk">${t("blk").tag} · ${t("blk").names[sess.blk.k]} · ${t("blk").wkN(sess.blk.wk)}</span>` : ""}${rbS && rbS.w === 120 && rbS.items.some((i) => i.k !== "ex") ? `<span class="tg ok">${t("fmtTag")} ${fmt(rbS.w)} / ${fmt(rbS.b)}</span>` : ""}<span class="tg">${t("locs")[sess.loc]}</span>${sess.grp ? `<span class="tg">${t("grpTag")}</span>` : ""}${!isTkdMain() && sess.eq.some((x) => x === "bag" || x === "pads" || x === "partner") ? `<button type="button" class="tg tgbtn" data-guide="wrap">🩹 ${t("guide").wrapLink} ›</button>` : ""}${S.profile.limits.length ? `<span class="tg no">${t("adapted")}: ${S.profile.limits.map((l) => t("lim")[l]).join(", ")}</span>` : ""}</div>`;
    // (Teil 140) where the fighter of the focus comes in today
    h += fdTodayHtml(sess);
    let dataLine = "";
    if (sess.progression?.data) {
      const data = sess.progression.data,
        de = S.profile.lang === "de",
        labels = de
          ? {
              collecting: "im Aufbau",
              sufficient: "ausreichend",
              reliable: "gut belegt",
            }
          : {
              collecting: "building up",
              sufficient: "sufficient",
              reliable: "well supported",
            };
      // shown inside "Why this session?" instead of as its own line
      dataLine = `${de ? "Datengrundlage" : "Training data"}: ${labels[data.level] || labels.collecting}`;
    }
    if ((sess.notes && sess.notes.length) || dataLine) {
      const notes = sess.notes || [];
      const safety = ["koNote", "koNoteBox", "koNoteTkd", "gearNote", "gearKb", "gearWt", "gearItf", "gearPartner", "boxGear", "wtSparNote", "wrNote", "knNote"]
        .flatMap((key) => [L.de[key], L.en[key]])
        .filter((x) => typeof x === "string");
      const critical = notes.filter((n) => safety.includes(n));
      if (critical.length) h += `<div class="note warn">${critical.map(esc).join("<br>")}</div>`;
      if (!simpleView() && hintOn("why")) h += `<details class="note why"><summary><span>${flowText().why}</span>${hintX("why")}</summary><div>${[...notes, dataLine].filter(Boolean).map(esc).join("<br>")}</div></details>`;
    }
    sess.blocks.forEach((b, bi) => {
      h += sessionBlockHtml(sess, bi, true);
    });
    // Federn & Antritt: one small line with the counters of the unit (E28, 17.11.2026)
    const pl = plyoLine(sess);
    if (pl) h += `<p class="sub plyobal">${esc(pl)}</p>`;
    if (!doneTop)
      h += `<div class="startbar"><button type="button" class="btn" data-workout="start">${PLAY}<span>${sess.flow ? workoutText().resume : workoutText().start}</span></button></div>`;
    return h;
  }
  function sessionBlockHtml(sess, bi, preview = false) {
    unitStyle = sess.sport === "taekwondo" ? sess.tstyle || null : null;
    const b = sess.blocks[bi],
      lg = S.profile.lang === "de" ? 0 : 1;
    let h = "";
    // Teil 98: a block that could not be read from a backup – kept in place, shown as not available
    if (b.na) return `<div class="block" data-block="${bi}"><div class="ex na"><div class="tx"><b>${esc(t("exNA").t)}</b><div>${esc(t("exNA").d)}</div></div></div></div>`;
    /* (Teil 130, Betreiber 21.12.2026: „GUI stark vereinfachen … mehr verschachteln, damit die Seiten nicht mehr so voll
       aussehen“) in the plan preview every block is folded: its name, minutes and the exercises in one line – the details
       open with a tap and come again one by one in the guided training */
    if (preview) {
      const key = `${sess.id || sess.date}:${bi}`,
        names = b.rounds ? "" : [...new Set(b.items.map((it) => (it.id && EX[it.id] ? exText(it.id).name : "")).filter(Boolean))],
        line = names ? names.slice(0, 4).join(" · ") + (names.length > 4 ? " …" : "") : "";
      h += `<details class="block bfold" data-block="${bi}" data-bkey="${esc(key)}"${(ui.bOpen || {})[key] ? " open" : ""}>${blockHead(b, sess).replace(/^<div class="bhead">([\s\S]*?)<\/div>/, `<summary class="bhead">$1${line ? `<small class="bnames">${esc(line)}</small>` : ""}</summary>`)}`;
    } else h += `<div class="block" data-block="${bi}">${blockHead(b, sess)}`;
    // partner theme blocks (Teil 43): the theme of the unit above them
    if (b.pblk) h += `<div class="pbtheme"><span class="sub">${esc(t("pBlk").theme)}</span><b>${esc(pbTheme(sess))}</b></div>`;
    if (b.items.some((it) => it.combo))
      h += `<div class="legend">${[sess.sport === "taekwondo" ? t("legendTkd") : t("legend"), b.items.some((it) => it.react) ? t("legendReact") : "", b.items.some((it) => PARTNER_K.has(it.k)) ? esc(pNote(b.items.find((it) => it.tone))) : "", esc(toneTxt(b.items.find((it) => it.tone))), (() => { const g = b.items.map(guardCue).find(Boolean); return g ? esc(g) : ""; })()].filter(Boolean).join("<br>")}</div>`;
    b.items.forEach((it, n) => {
      const checked = itemDone(sess, bi, n),
        itemAttr = `data-item="${bi}.${n}"`;
      // Teil 98: a placeholder for an entry this version cannot show – no tick, no timer, no info, not startable
      if (itemBad(it)) {
        const na = t("exNA");
        // (a round stays a round: the round timer runs it as a free round, so it can be ticked like the others)
        h += `<div class="ex na${b.rounds && checked ? " past" : ""}" ${itemAttr}>${b.rounds ? checkButton(sess, bi, n, t("roundAbbr") + (n + 1), preview) : `<span class="num">${pad(n + 1)}</span>`}<div class="tx"><b>${esc(na.t)}</b><div>${esc(na.d)}</div></div></div>`;
        return;
      }
      if (it.kind === "round" && it.k === "ex") {
        const x = exText(it.id);
        h += `<div class="ex${checked ? " past" : ""}" ${itemAttr} ${preview ? "" : `data-rd="${n + 1}"`}>${checkButton(sess, bi, n, t("roundAbbr") + (n + 1), preview)}<div class="tx">${exName(it.id, x.name)}<div>${esc(x.desc)}</div>${paceTxt(it) ? `<div class="last">${paceTxt(it)}</div>` : ""}${altBtn(sess, bi, n, preview)}${hasKg(it.id) ? setsHtml(sess, bi, n, b, it.id, true, preview) : ""}</div></div>`;
      } else if (it.kind === "run") {
        const z3 = it.zone === 3;
        h += `<div class="ex${checked ? " past" : ""}" ${itemAttr}>${checkButton(sess, bi, n, "Z" + it.zone, preview)}<div class="tx">${preview ? `<b>${z3 ? t("z3set")(it.reps, it.on, it.off) : `${it.min} ${t("min")} · ${t("z2")}`}</b>` : skShowBtn(itemSk(it), z3 ? t("z3set")(it.reps, it.on, it.off) : `${it.min} ${t("min")} · ${t("z2")}`, z3 ? t("z3d") : t("z2d"))}<div>${z3 ? t("z3d") : t("z2d")}</div></div></div>`;
      } else if (it.kind === "hard") {
        const hd = HARD.find((q) => q.id === it.id) || HARD[0],
          x = hardTxt(hd.id, it.h);
        h += `<div class="ex${checked ? " past" : ""}" ${itemAttr}>${checkButton(sess, bi, n, pad(n + 1), preview)}<div class="tx">${SKETCH[hd.sk] ? `<button type="button" class="exn" data-hardinfo="${hd.id}${it.h ? "|h" : ""}"><b>${esc(x[0])}</b><span class="exi" aria-hidden="true">i</span></button>` : `<b>${esc(x[0])}</b>`}<div>${esc(x[1])}</div></div></div>`;
      } else if (it.k === "sim") {
        h += `<div class="ex${checked ? " past" : ""}" ${itemAttr} ${preview ? "" : `data-rd="${n + 1}"`}>${checkButton(sess, bi, n, t("roundAbbr") + (n + 1), preview)}<div class="tx"><b>${t("simT")(it.fight, it.r)}</b><div>${it.fight > 1 && it.r === 1 ? t("simD2") : t("simD1")}${it.beg ? t("simBeg") : ""}</div></div></div>`;
      } else if (it.k === "ad") {
        // (Teil 154) a round of „Angriff & Abwehr“
        const ai = adRoundInfo(it);
        h += `<div class="ex${checked ? " past" : ""}" ${itemAttr} ${preview ? "" : `data-rd="${n + 1}"`}>${checkButton(sess, bi, n, t("roundAbbr") + (n + 1), preview)}<div class="tx"><span class="last">${esc(ai.label)}</span><br><b>${esc(ai.title)}</b><div>${esc(ai.desc)}</div>${ai.svg}</div></div>`;
      } else if (it.k === "form") {
        // (Teil 153) a round of the form unit: what it is, the part, the way – and the sequence from the start of the part
        const fi = fmRoundInfo(it);
        h += `<div class="ex${checked ? " past" : ""}" ${itemAttr} ${preview ? "" : `data-rd="${n + 1}"`}>${checkButton(sess, bi, n, t("roundAbbr") + (n + 1), preview)}<div class="tx"><span class="last">${esc(fi.label)}</span><br><b>${esc(fi.title)}</b><div>${esc(fi.desc)}</div>${poomBtn(it.fid, it.fa)}</div></div>`;
      } else if (it.k === "task") {
        // (Teil 136) a fighter drill shows the fighter and the drill
        const tv = taskView(it);
        h += `<div class="ex${checked ? " past" : ""}" ${itemAttr} ${preview ? "" : `data-rd="${n + 1}"`}>${checkButton(sess, bi, n, t("roundAbbr") + (n + 1), preview)}<div class="tx"><span class="last">${sparModeLbl(it)}</span><br><b>${esc(tv.name)}</b><div>${esc(tv.desc)}</div>${/^tk_form_\d$/.test(it.id) ? poomBtn("wt:" + it.id.slice(8)) : /^it_tul_[a-z]\d$/.test(it.id) ? poomBtn("itf:" + it.id.slice(7)) : ""}</div></div>`;
      } else if (it.kind === "exam") {
        const x = examItem(it.id);
        if (x)
          h += `<div class="ex${checked ? " past" : ""}" ${itemAttr}>${checkButton(sess, bi, n, pad(n + 1), preview)}<div class="tx">${preview ? `<b>${esc(x[S.profile.lang])}</b>` : examRow(x, n, sess.eq)}</div></div>`;
      } else if (it.kind === "round") {
        const r = rtOf(it);
        h += `<div class="ex${checked ? " past" : ""}" ${itemAttr} ${preview ? "" : `data-rd="${n + 1}"`}>${checkButton(sess, bi, n, t("roundAbbr") + (n + 1), preview)}<div class="tx">${it.mine ? `<span class="last mine">★ ${t("myc").lbl}</span><br>` : it.fc ? `<span class="last mine">${esc(fdT().styleOf(styShort(fdNm(it.fc))))}</span><br>` : ""}${!it.pb && !preview && itemSk(it) ? skShowBtn(itemSk(it), r[lg], roundDesc(it, lg)) : `<b>${esc(it.pb ? pbHead(it) : r[lg])}</b>`}${it.pb ? `<ol class="pbplan">${pbPlan(it, lg).map((l) => `<li>${esc(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>` : PARTNER_K.has(it.k) ? (it.dist ? `<div class="last pstage">${esc(distTxt(it, lg))}</div>` : "") : `<div>${esc(roundDesc(it, lg))}</div>`}${it.six ? `<div class="last">${esc(it.pb ? t("pBlk").six : t("sixPartner"))}</div>` : ""}${paceTxt(it) ? `<div class="last">${paceTxt(it)}</div>` : ""}${it.fc && fdRoundTip(it) ? `<div class="last">${esc(fdT().tip)}: ${esc(fdRoundTip(it))}</div>` : ""}${it.pb && it.react ? `<div class="last pstage">${esc(t("pBlk").reactFrom)}</div>` : ""}${it.combo || it.ang ? reactHtml(it) : ""}</div></div>`;
      } else {
        const x = exText(it.id),
          tr = tracksSets(it.id) && b.key !== "warm" && b.key !== "cool";
        const dz = it.target ? targetText(it.target, it.id) : doseTxt(it.id, b);
        h += `<div class="ex${checked ? " past" : ""}" ${itemAttr}>${tr ? `<span class="num">${pad(n + 1)}</span>` : checkButton(sess, bi, n, pad(n + 1), preview)}<div class="tx">${ladderPreHtml(it)}${exName(it.id, x.name)}${dz ? `<br><span class="dose">${esc(dz)}</span>` : ""}${altBtn(sess, bi, n, preview)}${ladderHtml(sess, bi, n, preview)}<div>${esc(x.desc)}</div>${isFocusPrep(it) ? `<ol class="prepl">${prepLines(sess, it).map((l) => `<li>${esc(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>` : ""}${tr ? setsHtml(sess, bi, n, b, it.id, false, preview) : hasKg(it.id) ? setsHtml(sess, bi, n, b, it.id, true, preview) : ""}</div></div>`;
      }
      if (!preview && !b.rounds) h += exerciseTimerHtml(sess, bi, n);
    });
    h += preview ? `</details>` : `</div>`;
    return h;
  }
