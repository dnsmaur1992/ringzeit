  /* ============ Plan logic ============ */
  /* Planning inputs in one place: the profile, its sport definition, the shared history and the date.
     Rules moved into src/sports read from here instead of reaching into S themselves. */
  function planContext(ds) {
    const profile = S.profile;
    return { profile, sport: sportFor((ds && S.sessions[ds] && S.sessions[ds].sport) || profile.sport), history: S.log, date: ds, today: today(), rng: Math.random };
  }
  function dayTypes(bk) {
    const p = S.profile,
      days = p.days.slice().sort((a, b) => a - b),
      sp0 = sportFor(p.sport),
      // WT plans one mobility unit more than conditioning from 4 days (docs/taekwondo-concept.md 6.2, F1 = yes, 7b)
      pat = ((p.sport === "taekwondo" && tkdStyle() === "wt" && sp0.dayPatternWt) || sp0.dayPattern)[days.length] || [];
    const m = {};
    days.forEach((d, i) => {
      let ty = pat[i];
      if ((techniqueLevel() === 0 || ageGroup() === "kids") && ty === "P") ty = "T";
      m[d] = ty;
    });
    if (bk) blockTypes(m, days, bk);
    return m;
  }

  /* The type actually used on a date: the built session's type, otherwise the plan */
  const typeOn = (ds) => planOn(ds) && ((S.sessions[ds] && S.sessions[ds].type) || planOn(ds));
  /* everyday life: week check-in (per Monday), short-on-time mode, today's form (per date), type of work */
  const weekMood = (ds) => (S.profile.weekMood || {})[iso(monday(ds ? parse(ds) : today()))] || "normal";
  const lowTime = () => !!(S.profile.lowTime && S.profile.lowTime.on);
  /* today's form: 0 = low, 1 = medium, 2 = fine (sleep + energy, each 0–2) */
  function formOn(ds) {
    const f = (S.profile.form || {})[ds];
    if (!f || f.sleep == null || f.energy == null) return 2;
    const sc = f.sleep + f.energy;
    return sc <= 1 ? 0 : sc <= 2 ? 1 : 2;
  }
  const sessMin = (ty, ds) => {
    let m = ty === "M" ? Math.min(45, S.profile.minutes) : S.profile.minutes;
    const ka = kidAge();
    if (ka != null) m = Math.min(ka <= 9 ? 30 : 45, m);
    // (Teil 129) Form halten: the length of the period
    const k = keepOn(ds);
    if (k) m = Math.min(k.min, m);
    return lowTime() ? Math.min(30, m) : m;
  };
  const sessDur = (ds, ty) => (S.sessions[ds] && S.sessions[ds].min) || sessMin(ty, ds);
  const own = (e) => e.src !== "club";
  /* Numbers with the decimal separator of the chosen language */
  // always escaped: numbers from stored data are shown as text (security review 25.11.2026)
  const numF = (n) => esc(S.profile.lang === "de" ? String(n).replace(".", ",") : String(n));
  /* log entries by date; rebuilt only when the log changes (instead of scanning the whole log per day) */
  let logIdxArr = null,
    logIdxKey = "",
    logIdxMap = new Map();
  function logIdx() {
    const n = S.log.length,
      k = n + "|" + (n ? S.log[0].id + S.log[n - 1].id : "");
    if (logIdxArr !== S.log || k !== logIdxKey) {
      logIdxMap = new Map();
      for (const e of S.log) {
        const a = logIdxMap.get(e.date);
        if (a) a.push(e);
        else logIdxMap.set(e.date, [e]);
      }
      logIdxArr = S.log;
      logIdxKey = k;
    }
    return logIdxMap;
  }
  const NO_LOG = [];
  const logOn = (ds) => logIdx().get(ds) || NO_LOG;
  /* all entries from date a to date b (inclusive) – meant for short spans such as a week */
  function logRange(a, b) {
    const out = [];
    for (let d = parse(a), s = a; s <= b; d = addDays(d, 1), s = iso(d)) {
      const x = logIdx().get(s);
      if (x) out.push(...x);
    }
    return out;
  }
  /* (Teil 114) an additional unit of the day (xtra) is training and load, but not the day's unit: the plan still counts
     that one as open */
  const mainOwn = (e) => own(e) && !e.xtra;
  const doneOn = (ds) => logOn(ds).some(mainOwn);
  const clubDone = (ds) => logOn(ds).find((e) => e.src === "club");
  /* Breaks (illness, injury, holiday): the plan rests, streaks are kept */
  const pausedOn = (ds) => (S.pauses || []).find((x) => ds >= x.from && (!x.to || ds <= x.to));
  /* Gentle return after a break of 4+ days: 7 days (14 after long breaks), the first half lighter */
  function rampOn(ds) {
    const ended = (S.pauses || []).filter((x) => x.to && x.to < ds).sort((a, b) => b.to.localeCompare(a.to))[0];
    if (!ended) return null;
    const len = daysBetween(parse(ended.from), parse(ended.to)) + 1,
      span = len >= 14 ? 14 : 7,
      d = daysBetween(parse(ended.to), parse(ds));
    if (len < 4 || d > span) return null;
    const early = d <= span / 2;
    return {
      f: early ? 0.6 : 0.8,
      rpe: early ? 1.5 : 0.75,
      left: span - d + 1,
    };
  }
  /* WAKO: no competing for at least 4 weeks after a KO or a stoppage by head blows */
  /* Sport of the session being built (set by buildSession); otherwise the main sport. Boxing has no discipline:
     discOf() is "box" there, so none of the kickboxing discipline rules apply. */
  let buildSport = null;
  const sportNow = () => buildSport || S.profile.sport || "kickboxing";
  const isBox = () => sportNow() === "boxing";
  const isTkd = () => sportNow() === "taekwondo";
  let buildDisc = null; // discipline of the unit being built (kickboxing); null = profile discipline
  const discOf = () => (isBox() ? "box" : isTkd() ? "tkd" : buildDisc || S.profile.disc);
  /* group (Betreiber 28.11.2026): a training group is always mixed – some with low kicks, some without. In Kick Light
     and K1 every low kick then has its stand-in for the others: a roundhouse kick to the body from the same side, and
     a combination with a low kick must run cleanly in both versions; the theme fits both (no low-kick theme), the
     partner does not counter with a low kick. */
  let buildGrp = false;
  const grpLk = () => buildGrp && !isBox() && !isTkd() && !!EXTRA[discOf()];
  /* Protection ban after a KO: kickboxing 4 weeks (WAKO), boxing 30 days (DBV §89) */
  const koDays = () => {
    const k = sportFor(sportNow()).rules.koDays;
    return typeof k === "function" ? (tkdStyle() === "itf" ? 30 : k(ageAt(today()))) : k || 28;
  };
  const koLock = (ds) => !!S.ko && ds >= S.ko && daysBetween(parse(S.ko), parse(ds)) < koDays();
  /* Weekly suggestion; no sparring during a KO suspension or the day after club sparring */
  /* load distribution (Teil 36): the intense types – strength, sparring, conditioning – go to the marked hard days,
     technique to the others; the week keeps the same types, only their days change (in the order of the week) */
  const INTENSE = new Set(["S", "P", "C", "K"]);
  function loadTypeWeek(ds) {
    const mon = monday(parse(ds)),
      dates = [0, 1, 2, 3, 4, 5, 6].map((i) => iso(addDays(mon, i))),
      base = dates.map((d) => {
        const b = blockInfo(d);
        return dayTypes(b && b.k)[wd(d)] || null;
      }),
      own = dates.map((d, i) => i).filter((i) => base[i] && base[i] !== "M"),
      marked = new Set(S.profile.hardDays || []),
      hot = own.filter((i) => INTENSE.has(base[i])).map((i) => base[i]),
      calm = own.filter((i) => !INTENSE.has(base[i])).map((i) => base[i]),
      out = base.slice(),
      mk = own.filter((i) => marked.has(wd(dates[i]))),
      rest = own.filter((i) => !marked.has(wd(dates[i])));
    // marked days take the intense types first; the rest of the days take what is left, technique first
    for (const i of mk) out[i] = hot.length ? hot.shift() : calm.shift();
    for (const i of rest) out[i] = calm.length ? calm.shift() : hot.shift();
    return out;
  }
  /* short on time (Betreiber 21.11.2026): what keeps the most in 30 minutes – strength is kept with little volume, short
     intervals are the most time-saving conditioning, technique comes from the club. With club days the own days alternate
     strength (body weight) and conditioning; without club the first own day of the week is strength, the others technique
     with an interval finish. Mobility stays; tournament and grading phases only get shorter; children only get shorter. */
  function lowTypeWeek(ds) {
    const mon = monday(parse(ds)),
      dates = [0, 1, 2, 3, 4, 5, 6].map((i) => iso(addDays(mon, i))),
      base = dates.map((d) => {
        const b = blockInfo(d);
        return dayTypes(b && b.k)[wd(d)] || null;
      }),
      club = ((S.profile.club || {}).days || []).length > 0;
    let k = 0;
    return base.map((ty) => {
      if (!ty || ty === "M") return ty;
      const out = club ? (k % 2 === 0 ? "S" : "K") : k === 0 ? "S" : "T";
      k++;
      return out;
    });
  }
  const lowTypesOn = (ds) => {
    if (!lowTime() || ageGroup() === "kids" || young()) return false;
    const ph = phaseInfo(ds);
    return !isPrep(ph) && !["taper", "peak", "grade", "recover"].includes(ph.phase);
  };
  function suggestOn(ds, raw) {
    // (Teil 129) Form halten: the few short units of the period instead of the week (no sparring, no mobility day)
    if (!raw && keepOn(ds)) {
      const kt = keepType(ds);
      return kt === "K" && ramadanOn(ds) ? "T" : kt;
    }
    const bi = blockInfo(ds);
    let ty = dayTypes(bi && bi.k)[wd(ds)];
    if (!ty) return null;
    if (!raw && ty !== "M" && lowTypesOn(ds)) ty = lowTypeWeek(ds)[wd(ds)] || ty;
    else if (!raw && ty !== "M" && typeof loadOn === "function" && loadOn() && (S.profile.hardDays || []).length) ty = loadTypeWeek(ds)[wd(ds)] || ty;
    if (ramadanOn(ds) && (ty === "K" || ty === "C")) ty = "T";
    // a stressful week: technique instead of sparring and hard conditioning
    if (weekMood(ds) === "hard" && (ty === "K" || ty === "C" || ty === "P")) ty = "T";
    const y = clubDone(iso(addDays(parse(ds), -1)));
    if (ty === "P" && (koLock(ds) || (y && y.ck === "P"))) ty = "T";
    return ty;
  }
  /* Own session type planned on a date: overrides (moved, added, skipped) first, then the weekly suggestion */
  function planOn(ds) {
    if (pausedOn(ds)) return null;
    const o = (S.ov || {})[ds];
    if (o && o.off) return null;
    if (o && o.t) return o.t;
    return suggestOn(ds);
  }
  /* Suggestion for an extra session on a free day: strength if the week has none yet, otherwise technique */
  function suggestExtra(ds) {
    const mon = monday(parse(ds));
    return [0, 1, 2, 3, 4, 5, 6].some((i) => planOn(iso(addDays(mon, i))) === "S") ? "T" : "S";
  }
  /* Club training on a date: club overrides (moved, cancelled, missed) first, then the fixed club days */
  function clubOn(ds) {
    if (pausedOn(ds)) return null;
    const c = (S.cov || {})[ds],
      cl = S.profile.club || {};
    if (c && c.off) return null;
    if (c && c.on) return { min: c.min || cl.minutes || 90 };
    // (Teil 129) Form halten: club training pauses unless it goes on (a club training moved in or added still counts)
    const kp = keepOn(ds);
    if (kp && !kp.club) return null;
    return (cl.days || []).includes(wd(ds)) ? { min: cl.minutes || 90 } : null;
  }
  const HARD_T = new Set(["P", "C", "K"]);
  /* A hard own session or any club training right next to a date (ignoring the session that is being moved) */
  const hardNear = (d, ignore) =>
    [-1, 1].some((k) => {
      const n = iso(addDays(parse(d), k));
      if (n === ignore) return false;
      const ty = typeOn(n);
      return (ty && HARD_T.has(ty)) || !!clubOn(n);
    });
  /* Week totals for rings and streaks: planned own + club sessions, and everything logged */
  function weekPlan(mon) {
    let planned = 0,
      paused = 0;
    for (let i = 0; i < 7; i++) {
      const ds = iso(addDays(mon, i));
      if (pausedOn(ds)) paused++;
      if (planOn(ds)) planned++;
      if (clubOn(ds)) planned++;
    }
    const a = iso(mon),
      b = iso(addDays(mon, 6)),
      done = logRange(a, b).length;
    return { planned, done, paused };
  }
  /* Consecutive weeks where everything planned was done; weeks with a break are skipped, not counted as misses */
  function weekStreak() {
    let w = monday(today()),
      n = 0;
    const cur = weekPlan(w);
    if (!cur.planned || cur.done < cur.planned) w = addDays(w, -7);
    for (let k = 0; k < 104; k++, w = addDays(w, -7)) {
      const x = weekPlan(w);
      if (x.paused >= 4) continue;
      if (!x.planned || x.done < x.planned) break;
      n++;
    }
    return n;
  }
  /* Age on a given date (by year of birth); null when no year of birth is set */
  /* age by calendar year (year of the date − year of birth): the rules' age classes, bout formats and grade lines */
  const ageAt = (d = today(), prof = S.profile) => (prof.birthYear ? d.getFullYear() - +prof.birthYear : null);
  /* a full date of birth: a real day, from 1950, at least 8 years ago */
  function validBirth(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s || "")) return false;
    const d = parse(s);
    return iso(d) === s && d.getFullYear() >= 1950 && s <= iso(addDays(today(), -365 * 8 - 2));
  }
  /* exact age in years on day d (shown age, under-15 safety); without a full date the age by calendar year */
  function ageExact(d = today(), prof = S.profile) {
    if (!prof.birth) return ageAt(d, prof);
    const b = parse(prof.birth),
      before = d.getMonth() < b.getMonth() || (d.getMonth() === b.getMonth() && d.getDate() < b.getDate());
    return d.getFullYear() - b.getFullYear() - (before ? 1 : 0);
  }
  const birthMax = () => iso(addDays(today(), -365 * 8 - 2));
  /* Youth / adult / masters – from the year of birth when known, otherwise from the stored age group */
  function ageGroup(prof = S.profile) {
    const a = ageAt(today(), prof);
    if (a == null) return prof.age || "adult";
    return a < 13 ? "kids" : a < 19 ? "youth" : a > 40 ? "masters" : "adult";
  }
  /* youth and kids share the youth adaptations; kids (8–12) get further limits (kidAge) */
  const young = (prof = S.profile) => {
    const g = ageGroup(prof);
    return g === "youth" || g === "kids";
  };
  /* age of a child (8–12), otherwise null */
  const kidAge = (prof = S.profile) => (ageGroup(prof) === "kids" ? ageAt(today(), prof) : null);
  /* bout formats (waFormat, STD_FORMAT): sports/kickboxing/rules.js, reached through planContext().sport.rules */
  const fmtText = (f) => t("fmtTxt")(f.r, f.w, f.b);
  /*
   * Periodisation around the tournament list:
   *   recover – 7 days after a tournament
   *   build   – specific preparation, up to 6 weeks before (shorter when tournaments are close together)
   *   peak    – last 3 weeks before the final week: fight simulations
   *   taper   – final 7 days
   *   base    – everything else
   */
  function compPhase(ds) {
    const d = ds ? parse(ds) : today(),
      dates = (S.profile.comps || [])
        .filter((c) => (c.kind || "comp") === "comp")
        .map((c) => c.date)
        .sort();
    const prev = dates.filter((x) => parse(x) < d).pop(),
      next = dates.find((x) => parse(x) >= d);
    if (prev && daysBetween(parse(prev), d) < 7) return { phase: "recover", days: null, comp: prev };
    if (!next) return { phase: "base", days: null };
    const n = daysBetween(d, parse(next)),
      window = Math.max(7, Math.min(42, prev ? daysBetween(addDays(parse(prev), 7), parse(next)) : 42)),
      weeks = Math.ceil(window / 7),
      week = Math.min(weeks, Math.max(1, weeks - Math.ceil(n / 7) + 1));
    const ctx = planContext(ds),
      nc = (S.profile.comps || []).find((c) => (c.kind || "comp") === "comp" && c.date === next),
      // a tournament of a sport without its own module has no known format yet; its date still drives the phases
      csp = SPORTS[(nc && nc.sport) || "kickboxing"],
      fmtNext = csp ? csp.rules.format(csp === SPORTS.taekwondo ? tkdStyle() : (nc && nc.disc) || ctx.profile.disc, ageAt(parse(next))) : null;
    const base = {
      days: n,
      comp: next,
      weeks,
      week,
      format: fmtNext || ctx.sport.rules.standardFormat,
      official: !!fmtNext,
    };
    if (n <= 7) return { ...base, phase: "taper" };
    if (n > window) return { ...base, phase: "base" };
    return { ...base, phase: n <= 21 ? "peak" : "build" };
  }
  /* Tournament phases win; otherwise up to 4 weeks of grading preparation before a belt grading */
  function phaseInfo(ds) {
    const r = compPhase(ds);
    if (r.phase !== "base") return r;
    const d = ds ? parse(ds) : today(),
      sp = (ds && S.sessions[ds] && S.sessions[ds].sport) || mainSport(),
      g = (S.profile.comps || [])
        .filter((c) => c.kind === "grade" && (c.sport || "kickboxing") === sp)
        .map((c) => c.date)
        // 7i: a planned taekwondo exam (Dates & goals) prepares like a grading entered as a date
        .concat(sp === "taekwondo" ? ((S.profile.tkd && S.profile.tkd.exams) || []).filter((x) => !x.result).map((x) => x.date) : [])
        .sort()
        .find((x) => parse(x) >= d);
    if (g && daysBetween(d, parse(g)) <= 28)
      return {
        phase: "grade",
        days: daysBetween(d, parse(g)),
        comp: g,
        kind: "grade",
      };
    return r;
  }
  const isPrep = (ph) => ph.phase === "build" || ph.phase === "peak" || ph.phase === "taper";
  function prepText(ph, type) {
    const f = ph.format ? fmtText(ph.format) : "",
      P = t("prep");
    if (ph.phase === "recover") return P.recover;
    if (ph.phase === "taper") return P.taper(f);
    if (ph.phase === "grade") return P.grade(ph.days);
    return P[ph.phase === "peak" && type !== "P" ? "build" : ph.phase](ph.week, ph.weeks, f);
  }
  /* The "what to improve" note from the most recent tournament result */
  function lastLesson() {
    const c = (S.profile.comps || [])
      .filter((x) => x.result && x.result.bad && parse(x.date) < today())
      .sort((a, b) => b.date.localeCompare(a.date))[0];
    return c ? c.result.bad : "";
  }
  function baseRpe(type, ds) {
    const { phase } = phaseInfo(ds);
    let r = { base: 6, build: 7, peak: 8, taper: 5, recover: 4, grade: 6 }[phase];
    if (fitnessLevel() === 0) r -= 1;
    if (fitnessLevel() === 2) r += 0.5;
    if (type === "M") r = 3;
    if (type === "S") r -= 0.5;
    if (type === "K") r += 0.5;
    if (ageGroup() === "masters") r -= 0.5;
    if (young()) r = Math.min(r, ageGroup() === "kids" ? 6 : 7);
    return r;
  }
  /* Load management: a deload every 5th plan week, or after clearly-too-hard sessions in the week before */
  /* weekLoad is called many times per render, so results are cached per week and reset on every render/build */
  let loadCache = {};
  function weekLoad(ds) {
    const mon = monday(ds ? parse(ds) : today()),
      key = iso(mon);
    if (loadCache[key]) return loadCache[key];
    return (loadCache[key] = computeLoad(mon));
  }
  /* The rules live in core/history.js (explicit inputs); this only gathers the inputs from the app state.
     For the current week the expected total (entries so far + sessions still to come) is passed along too. */
  /* Teil 112 (Betreiber 14.12.2026): entries without effort or minutes count with the planned values for the load
     (own: middle of the base target, club: 6 – like the sessions still to come); marked est, never "too hard" */
  function loadLog(ds) {
    const from = iso(addDays(parse(ds), -35)),
      to = iso(addDays(parse(ds), 6));
    return S.log.map((e) => {
      if (!e || e.date < from || e.date > to || entryComplete(e)) return e;
      const club = e.src === "club",
        minutes = +e.minutes > 0 ? +e.minutes : club ? (clubOn(e.date) || {}).min || 90 : sessDur(e.date, e.type || "T"),
        rpe = +e.rpe > 0 ? +e.rpe : club ? 6 : e.type === "M" ? 3 : Math.round(baseRpe(e.type || "T", e.date) * 10) / 10;
      return { ...e, minutes, rpe, est: true };
    });
  }
  /* Teil 112: the planned deload counts from the plan start or, when later, from the week after the last tournament
     (the recovery week after it is the deload) */
  function loadAnchor(ds) {
    const ps = S.profile.planStart ? iso(monday(parse(S.profile.planStart))) : "",
      last = (S.profile.comps || [])
        .filter((c) => (c.kind || "comp") === "comp" && c.date && c.date < ds)
        .map((c) => c.date)
        .sort()
        .pop(),
      after = last ? iso(monday(addDays(parse(last), 7))) : "",
      // (Teil 128) a deload week started by hand: the cycle counts again from the week after it
      man = (S.profile.dlOn || []).filter((x) => x < ds).sort().pop(),
      manAfter = man ? iso(addDays(parse(man), 7)) : "";
    return [ps, after, manAfter].sort().pop();
  }
  // weeks to the planned deload (core PLAN_WEEKS = 26); tests of other topics may set the old 5 as a fixture
  let DELOAD_EVERY = 26;
  function computeLoad(mon) {
    const ds = iso(mon),
      cur = ds === iso(monday(today())),
      log = loadLog(ds);
    // (Teil 128, Betreiber 19.12.2026: „manuell die Entlastungswoche beenden … oder durch manuelles Auswählen startet“)
    // started by hand for this week – not in taper or recovery (lighter there anyway)
    if ((S.profile.dlOn || []).includes(ds) && !["taper", "recover"].includes(phaseInfo(ds).phase)) return { deload: true, why: "man" };
    const r = deloadFor({
      log,
      mon,
      phase: phaseInfo(ds).phase,
      ramp: !!(rampOn(ds) || rampOn(iso(addDays(mon, 3)))),
      planStart: loadAnchor(ds),
      every: DELOAD_EVERY,
      projected: cur ? projectWeek({ log, monISO: ds, plannedDays: plannedAhead(mon) }) : null,
    });
    // set aside by hand for this week (29.11.2026): the week trains normally, the reason stays known for the undo
    return r.deload && (S.profile.dlSkip || []).includes(ds) ? { deload: false, skipped: r.why } : r;
  }
  /* "train normally this week" and its undo: open sessions of the week are rebuilt (started ones stay) */
  function deloadSkip(on) {
    const key = iso(monday(today()));
    return changeLog(() => {
      const l = (S.profile.dlSkip || []).filter((x) => x !== key && x >= iso(addDays(today(), -60)));
      S.profile.dlSkip = on ? l.concat(key) : l;
      if (draft) draft.dlSkip = S.profile.dlSkip.slice();
      loadCache = {};
    });
  }
  /* (Teil 128) start a deload week by hand for this week, and end it again; open sessions of the week are rebuilt.
     Ending a planned or protective one is "train normally this week" (deloadSkip) – the next planned one then comes in
     the next cycle anyway; a started one moves the cycle: the next planned one comes half a year after it. */
  function deloadMan(on) {
    const key = iso(monday(today()));
    return changeLog(() => {
      const l = (S.profile.dlOn || []).filter((x) => x !== key);
      S.profile.dlOn = on ? l.concat(key).slice(-12) : l;
      if (on) S.profile.dlSkip = (S.profile.dlSkip || []).filter((x) => x !== key);
      if (draft) Object.assign(draft, { dlOn: S.profile.dlOn.slice(), dlSkip: (S.profile.dlSkip || []).slice() });
      loadCache = {};
    });
  }
  // can a deload be started this week? (not in taper or recovery, not while easing back in after a break)
  const deloadCanStart = () => {
    const ds = iso(monday(today()));
    return !weekLoad().deload && !["taper", "recover"].includes(phaseInfo(ds).phase) && !rampOn(ds) && !rampOn(iso(addDays(parse(ds), 3)));
  };
  /* the Monday of the next planned deload (expected: a tournament in between moves it); counted from next week when this
     week is a deload, was set aside or started by hand */
  function deloadNext() {
    const cur = iso(monday(today())),
      w0 = weekLoad();
    let mon = w0.deload || w0.skipped ? addDays(parse(cur), 7) : parse(cur);
    for (let i = 0; i < 2 * DELOAD_EVERY + 2; i++, mon = addDays(mon, 7)) {
      const ds = iso(mon),
        A = loadAnchor(ds);
      if (!A) return null;
      const w = Math.round((mon - parse(A)) / (7 * 864e5));
      if (w > 0 && (w + 1) % DELOAD_EVERY === 0) return ds;
    }
    return null;
  }
  /* Planned own and club sessions from today to Sunday that have no entry yet. Planned values only – never entries.
     Own: planned minutes × middle of the base target effort; club: planned minutes × 6. */
  function plannedAhead(mon) {
    const td = iso(today()),
      out = [];
    for (let i = 0; i < 7; i++) {
      const ds = iso(addDays(mon, i));
      if (ds < td) continue;
      const ty = planOn(ds);
      if (ty && !doneOn(ds)) out.push({ minutes: sessDur(ds, ty), rpe: baseRpe(typeOn(ds) || ty, ds) });
      const cl = clubOn(ds);
      if (cl && !clubDone(ds)) out.push({ minutes: cl.min, rpe: 6 });
    }
    return out;
  }
  /* What the not-begun sessions of this week depend on from the history: the deload state and the regions that were
     hard the day before. If it changes after a new, corrected or deleted entry, those sessions are rebuilt. */
  function loadSig() {
    const td = iso(today()),
      mon = monday(today()),
      parts = [];
    loadCache = {};
    for (let i = 0; i < 7; i++) {
      const ds = iso(addDays(mon, i));
      if (ds < td) continue;
      parts.push((weekLoad(ds).deload ? 1 : 0) + lightRegions({ log: S.log, date: ds }).join(","));
    }
    // Once short-loop records exist, every own-session correction can affect the next comparable pair.
    // Legacy histories alone keep their former invalidation behaviour.
    if (S.log.some(e => e.effortDose?.v === 1)) parts.push(JSON.stringify(S.log.filter(e => e.src === "own").map(e =>
      [e.id,e.date,e.sport,e.tstyle,e.disc,e.type,e.minutes,e.rpe,e.tHi,e.completed,e.inputConfirmed,
        e.effortControl,e.effortDose,e.progression?.eligible,e.perf])));
    return parts.join("|");
  }
  /* Runs a change of the log; if it alters what open sessions depend on, they are dropped (started ones stay).
     Returns true when sessions were reset, so the caller can say so once. */
  function changeLog(fn) {
    const before = loadSig();
    fn();
    const after = loadSig();
    loadCache = {};
    if (before === after) {
      retargetOpen(iso(today())); // Teil 86: planned units learn from the new entry
      return false;
    }
    dropOpenSessions(iso(today()));
    return true;
  }
  function rpeRange(type, ds) {
    let r = baseRpe(type, ds);
    // automatic load distribution (E50): moderate up to 6, easy up to 4 – a hard day keeps the value of the phase
    const lr = type !== "M" ? loadRole(ds || iso(today())) : null;
    if (lr) r = Math.min(r, loadCap(lr.role));
    if (type !== "M" && ramadanOn(ds)) r -= 1;
    if (type !== "M" && weekMood(ds) === "hard") r -= 1;
    // the form already made today easy (load distribution swapped the hard day) – not lowered twice
    if (type !== "M" && !(lr && lr.why === "form")) r -= [1.5, 0.5, 0][formOn(ds || iso(today()))];
    if (type !== "M" && weekLoad(ds).deload) r -= 1.5;
    // a hard day before in a region (e.g. club sparring → legs): a little easier today (core/history.js lightRegions)
    if (type !== "M" && lightRegions({ log: S.log, date: ds || iso(today()) }).length) r -= 1;
    const rp = rampOn(ds || iso(today()));
    if (rp && type !== "M") r -= rp.rpe;
    const cap = ageGroup() === "kids" ? 6 : young() ? 7 : 10,
      hi = Math.min(cap, Math.ceil(r) + 1),
      lo = Math.min(hi - 1, Math.max(2, Math.floor(r)));
    return { lo, hi, txt: `${lo}–${hi}` };
  }
  /* exercises that need a lot of free floor (about 10–20 m run or a long jump): hall and outdoors only, never in the
     fitness gym (12.11.2026); at home they are already excluded by their places */
  // the modalities of the endurance kinds (29.11.2026) only come with their protocol, never into a normal circuit
  /* Kicker-Beweglichkeit (Teil 77, Betreiber 04.12.2026) – light and full contact. A fixed order after the basic idea of the
     great kickers' stretching (Bill „Superfoot“ Wallace as the model – the same aims, not a copy of his programme): warm the hip
     up first, then stretch slowly and hold – never bounce –, then lift the legs actively, and at the end the chamber: knee up,
     and every kick out of the same chamber in slow motion, the knee never locked. The same exercises every time, so the
     progress shows. The three new exercises only appear here (not in the random picks of other units). */
  const KICK_MOB = [
    ["mstat", ["mob.frog_stretch", "cool.adductors_and_splits", "cool.hamstrings", "mob.pigeon_stretch"]],
    ["mact", ["mob.active_leg_raises", "mob.wall_side_leg_raise", "mob.kick_holds"]],
    ["mkick", ["mob.chamber_holds", "mob.one_chamber_kicks", "mob.slow_motion_kicks"]],
  ];
  const KICK_MOB_ALT = {
    mstat: ["cool.hip_flexor_stretch", "mob.90_90_hip_switches", "mob.worlds_greatest_stretch"],
    mact: ["mob.worlds_greatest_stretch", "mob.open_book_rotation"],
    mkick: [],
  };
  const KICK_MOB_WARM = ["warm.joint_mobility", "mob.controlled_leg_swings", "mob.quadruped_hip_circles"];
  const KICK_MOB_LBL = new Set(KICK_MOB.map((x) => x[0]));
  const KICK_MOB_ONLY = new Set(["mob.chamber_holds", "mob.wall_side_leg_raise", "mob.one_chamber_kicks"]);
  // the kick units of light and full contact also stretch the same way in a short form: leg swings in the warm-up, slow
  // leg stretches in the cool-down – the stretching happens every time, not only in the mobility unit
  const KICK_COOL = ["cool.adductors_and_splits", "cool.hamstrings", "cool.hip_flexor_stretch"];
  const kickMobOn = () => !isBox() && !isTkd() && ["lc", "fc"].includes(discOf());
  // (Teil 120) the new forms of the bodyweight ladders come only through their ladder (12b-ladders.js)
  // (Teil 140) the side kick over a chair only comes through the fighter focus (fdSwapEx), never in the random picks
  const IV_ONLY = (e) => e.key.startsWith("cond.iv_") || KICK_MOB_ONLY.has(e.key) || LADDER_ONLY.has(e.key) || e.key === "mob.chair_side_kick";
  const NO_STUDIO = new Set(["cond.bear_crawl", "cond.sprints", "pow.broad_jumps", "cond.shuttle_runs"]);
  // Teil 91: the ITF fundamental exercises and the stance drill only in ITF units
  const ITF_ONLY_EX = new Set(["warm.saju_jirugi", "warm.saju_makgi", "warm.itf_stances"]);
  // Teil 99 (Betreiber 14.12.2026): the exercises for the long range and the lead leg (skip step) only in Light and Full
  // Contact – the other sports and disciplines keep their picks exactly
  const LCFC_ONLY_EX = new Set(["warm.skip_step_footwork", "str.band_side_kick", "cond.iv_shadow_range"]);
  // (Teil 144) the equipment of an exercise: "a|b" = one of them, "a+b" = all of them (a resistance band and a chair)
  // (Teil 145) the focus block of the unit being built (buildSession) – for the exercises only one block brings
  let blkBuild = null;
  /* (Teil 149, Betreiber 28.12.2026: „eine Einstellung bzgl der Anzahl der Schattenbox-Runden – wenn ich das ganze
     Workout am Sandsack machen möchte“) with a bag and without a partner, technique and fight rounds come
       mix  – as before (shadow, bag, range, evade, angles),
       more – about half of the rounds at the bag (shadow rounds become bag rounds; with a focus full of range,
              evade or angle rounds some of these are practised at the bag),
       all  – only the first round shadow boxing; the other shadow rounds go to the bag, range, evade & counter,
              angles and footwork are practised at the bag (r.atBag).
     In „more“ and „all“ the bag rounds carry the timing cue (r.swing). Remembered per place (S.profile.bagMode[loc]);
     with a limit of wrist, hand, elbow or shoulder at most „more“. */
  let bagBuild = "mix";
  const BAG_MODES = ["mix", "more", "all"];
  const bagLim = () => S.profile.limits.some((x) => x === "wrist" || x === "shoulder") || elbLim();
  const bagModeOf = (loc, pick) => {
    const m = BAG_MODES.includes(pick) ? pick : (S.profile.bagMode || {})[loc] || "mix";
    return m === "all" && bagLim() ? "more" : m;
  };
  function bagKinds(kinds) {
    const at = new Set();
    if (bagBuild === "mix") return at;
    const n = kinds.length;
    if (bagBuild === "all") {
      for (let i = 1; i < n; i++) {
        if (kinds[i] === "shadow") kinds[i] = "bag";
        else if (["dist", "evade", "angle", "foot"].includes(kinds[i])) at.add(i);
      }
      return at;
    }
    const want = Math.ceil((n - 1) / 2);
    let have = kinds.filter((k) => k === "bag").length;
    const sh = [];
    for (let i = 1; i < n; i++) if (kinds[i] === "shadow") sh.push(i);
    // every second shadow round from the back, then the rest
    const order = [...sh.filter((x, j) => (sh.length - 1 - j) % 2 === 0), ...sh.filter((x, j) => (sh.length - 1 - j) % 2 === 1)];
    for (const i of order) {
      if (have >= want) break;
      kinds[i] = "bag";
      have++;
    }
    // a focus with many range, evade or angle rounds: some of them at the bag, from the back
    for (let i = n - 1; i >= 1 && have < want; i--)
      if (["dist", "evade", "angle", "foot"].includes(kinds[i])) {
        at.add(i);
        have++;
      }
    return at;
  }
  function bagMark(out, at) {
    if (bagBuild === "mix") return;
    out.forEach((r, i) => {
      if (at.has(i)) r.atBag = 1;
      if (r.k === "bag" || r.atBag) r.swing = 1;
    });
  }
  const eqFits = (need, eq) => need.split("|").some((q) => q.split("+").every((r) => eq.includes(r)));
  const DROPPED_EX = new Set(["str.nordic_curls"]);
  function okEx(e, loc, eq) {
    if (ITF_ONLY_EX.has(e.key) && !(isTkd() && tkdUnitStyle() === "itf")) return false;
    if (LCFC_ONLY_EX.has(e.key) && !kickMobOn()) return false;
    // (Teil 145) the physique exercises (curls, lateral raises …) only in the block Fitness & Figur
    if (FIT_ONLY.has(e.key) && blkBuild !== "fit") return false;
    // (Teil 147, Betreiber 25.12.2026: „bis auf Nordic Curls – die Übung ist nicht gut“) out of every plan; the entry stays
    // so that older units and backups still show it
    if (DROPPED_EX.has(e.key)) return false;
    if (isBox() && BOXT.BOX_NO_EX.has(e.key)) return false; // no kick exercises in boxing
    if (isTkd() && TKDT.NO_EX.has(e.key)) return false; // no kickboxing technique exercises in taekwondo (own plans: 6b/6c)
    if (e.cat === "plyo" && !plyoFits(e.key)) return false; // Federn & Antritt: only the drills of the sport and discipline
    const av = S.profile.limits.map((l) => AV[l]).join("");
    // the fitness gym ("studio") also allows every indoor hall exercise – except those that need a long free run
    if (loc === "studio" ? !/[gf]/.test(e.locs) || NO_STUDIO.has(e.key) : !e.locs.includes(loc[0])) return false;
    // e.eq may list alternatives, e.g. "weights|kb" = dumbbells or a kettlebell; (Teil 144) "bands+chair" = both needed
    if (e.eq && !eqFits(e.eq, eq)) return false;
    for (const c of av) if (e.avoid.includes(c)) return false;
    if (e.lvl > techniqueLevel()) return false;
    if (young() && /weights|kb|bb/.test(e.eq) && (e.lvl > 0 || ageGroup() === "kids")) return false;
    return true;
  }
  /* prefer: optional scoring function – higher scores are picked first (shuffled within equal scores) */
  let buildLight = [];
  const lightPenalty = (e) => {
    const r = exRegions(e);
    return buildLight.reduce((a, k) => a + (r[k] || 0), 0);
  };
  /* Regions that were hard yesterday on a date, and whether club training was part of it (for the explanation) */
  function lightInfo(ds) {
    const regions = lightRegions({ log: S.log, date: ds }),
      prev = iso(addDays(parse(ds), -1));
    return { regions, club: S.log.some((e) => e.date === prev && e.src === "club" && e.rpe >= 7) };
  }
  /* sport focus of strength, conditioning, power and mobility picks (7b-2): preferred, never exclusive. The basic lifts
     (strengthBasics) stay the same in every sport so that the logs stay comparable; focus blocks (score 3) and the
     equipment at hand keep priority; limits, age and equipment still filter (okEx). Kickboxing has no list (unchanged). */
  const SPORT_FOCUS = {
    boxing: {
      str: ["str.cable_woodchop", "str.pallof_press", "str.russian_twists", "str.plank_shoulder_taps", "str.band_face_pulls", "str.cable_face_pulls", "str.dead_hang", "str.neck_iso_hold", "str.hollow_hold", "str.band_external_rotation", "str.farmers_carry", "str.band_pull_aparts"],
      pow: ["pow.explosive_push_ups", "pow.clap_push_ups"],
      cond: ["cond.shadow_sprints", "cond.bag_sprints", "cond.band_punches", "cond.speed_rounds", "cond.rope_intervals", "cond.bear_crawl"],
      mob: ["mob.band_dislocates", "mob.open_book_rotation", "mob.worlds_greatest_stretch", "mob.neck_mobility", "mob.cat_cow", "mob.wrist_mobility"],
    },
    wt: {
      str: ["str.bulgarian_split_squats", "str.single_leg_kick_hold", "str.step_ups", "str.single_leg_calf_raises", "str.copenhagen_plank", "str.hanging_knee_raises", "str.hamstring_walkouts", "str.single_leg_rdl", "str.tibialis_raises", "str.band_chair_knee_drive", "str.band_chair_hamstring_curl"],
      pow: ["pow.jump_squats", "pow.lateral_bounds", "pow.broad_jumps"],
      cond: ["cond.kick_intervals", "cond.skater_jumps", "cond.sprints", "cond.stair_or_bench_runs", "cond.rope_intervals", "cond.shuttle_runs"],
      mob: ["mob.kick_holds", "mob.slow_motion_kicks", "mob.controlled_leg_swings", "mob.active_leg_raises", "mob.adductor_rockbacks"],
    },
    itf: {
      str: ["str.bulgarian_split_squats", "str.single_leg_kick_hold", "str.step_ups", "str.pallof_press", "str.plank_shoulder_taps", "str.hanging_knee_raises", "str.single_leg_rdl", "str.side_plank", "str.band_chair_knee_drive"],
      pow: ["pow.jump_squats", "pow.lateral_bounds", "pow.explosive_push_ups"],
      cond: ["cond.kick_intervals", "cond.band_punches", "cond.speed_rounds", "cond.skater_jumps", "cond.sprints"],
      mob: ["mob.frog_stretch", "mob.pigeon_stretch", "mob.90_90_hip_switches", "mob.open_book_rotation", "mob.band_dislocates", "mob.adductor_rockbacks"],
      // Teil 91: Saju Jirugi, Saju Makgi and the stance drill as the ITF warm-up
      warm: ["warm.saju_jirugi", "warm.saju_makgi", "warm.itf_stances"],
    },
    /* Teil 99 (Betreiber 14.12.2026, Einflüsse aus dem Savate): Light and Full Contact fight at long range with the lead
       leg – a steady standing leg, the side kick strength of the hip, light feet and a free hip for the turn */
    lcfc: {
      str: ["str.band_side_kick", "str.single_leg_kick_hold", "str.single_leg_calf_raises", "str.copenhagen_plank", "str.side_plank", "str.bulgarian_split_squats", "str.band_chair_knee_drive", "str.band_lateral_walk"],
      cond: ["cond.kick_intervals", "cond.rope_intervals", "cond.stepping_and_light_footwork", "cond.shadow_sprints"],
      mob: ["mob.90_90_hip_switches", "mob.kick_holds", "mob.controlled_leg_swings", "mob.adductor_rockbacks", "mob.active_leg_raises"],
      warm: ["warm.skip_step_footwork", "warm.footwork_drill"],
    },
  };
  const SPORT_W = 2;
  const sportFocus = (cat) => {
    const sp = sportNow(),
      k = sp === "boxing" ? "boxing" : sp === "taekwondo" ? (tkdUnitStyle() === "itf" ? "itf" : "wt") : kickMobOn() ? "lcfc" : null;
    return k ? SPORT_FOCUS[k][cat] || null : null;
  };
  function pickEx(cat, n, loc, eq, used, prefer) {
    let pool = shuffle(EX.filter((e) => e.cat === cat && !IV_ONLY(e) && okEx(e, loc, eq) && !used.has(e.id)));
    // regions that were hard the day before: exercises that load them come later (below every explicit preference)
    if (buildLight.length) pool.sort((a, b) => lightPenalty(a) - lightPenalty(b));
    // about three in four focus exercises get the bonus in each pick, so the sport shows clearly and variety stays
    const focus = sportFocus(cat),
      bonus = focus ? new Map(pool.map((e) => [e.id, focus.includes(e.key) && Math.random() < 0.75 ? SPORT_W : 0])) : null,
      score = focus ? (e) => (prefer ? prefer(e) : 0) + (bonus.get(e.id) || 0) : prefer;
    if (score) pool.sort((a, b) => score(b) - score(a));
    if (pool.length < n)
      pool = pool.concat(shuffle(EX.filter((e) => e.cat === cat && !IV_ONLY(e) && okEx(e, loc, eq) && !pool.includes(e))));
    // Teil 91: one ITF fundamental exercise per warm-up is enough – the joints and the pulse need their part too
    let itfIn = [...used].some((id) => EX[id] && ITF_ONLY_EX.has(EX[id].key));
    pool = pool.filter((e) => !ITF_ONLY_EX.has(e.key) || (!itfIn && (itfIn = true)));
    const out = pool.slice(0, n);
    out.forEach((e) => used.add(e.id));
    return out.map((e) => ({ kind: "ex", id: e.id }));
  }
  const FOCUS_POW = 3; // weight of "more boxing/kicks" in combo picks; in the focus order: focusWeight (08b-plyo.js)
  const kneeAnk = () => S.profile.limits.some((l) => l === "knee" || l === "ankle");
  // (Teil 108) hip: no high, spinning or jumping kicks; elbow: no full-impact punching (bag), no presses/hangs (catalogue)
  const hipLim = () => S.profile.limits.includes("hip"),
    elbLim = () => S.profile.limits.includes("elbow");
  const HIP_OUT = new Set(["back", "jback", "jfront", "shook", "jshook", "tornado", "brazil", "hookk", "axe", "dblk", "jround", "incr", "outcr"]),
    HIP_LOW = { back: "side", jback: "side", jfront: "front", shook: "round", jshook: "round", tornado: "round", brazil: "round", hookk: "round", axe: "front", dblk: "round", jround: "round", incr: "round", outcr: "round", sideh: "side" },
    TKD_HIP = { dolh: "dol", nae: "ap", dhu: "dol", ttdol: "dol", ttyeop: "yeop", dwi: "yeop" };
  function chooseTheme() {
    if (isTkd()) return null; // taekwondo has no hidden themes yet
    if (isBox()) {
      const lv = techniqueLevel(),
        ok = BOXT.BOX_THEMES.filter((th) => !th.lvl || lv >= th.lvl);
      return rotatePick(ok, focusWeight);
    }
    const p = S.profile,
      ka = kneeAnk();
    const ok = THEMES.filter(
      (th) =>
        (!th.disc || th.disc.includes(discOf())) &&
        (!th.lvl || techniqueLevel() >= th.lvl) &&
        !(ka && th.risky) && !(hipLim() && (th.risky || th.id === "headFinish")) &&
        !(th.id === "sweepFinish" && p.limits.includes("ankle")) &&
        !(th.id === "lowFinish" && grpLk()) &&
        !th.goal,
    );
    return rotatePick(ok, focusWeight);
  }
  /* Technique units (type T) always have a focus (Schwerpunkt, Betreiber 14.11.2026) that gives the unit its point: chosen
     automatically and balanced over the last sessions, not shown as an extra text – the rounds and the closing block carry it. The technique themes above plus two broad ones – footwork and defence & counter –
     and in taekwondo one kick per unit. The closing block holds only strength work for the technique of the focus
     (FOCUS_STR); when nothing fits the place, equipment or limits, its minutes go to more technique rounds. */
  // the two kick holds are side-kick positions: only with side and back kicks
  // (Teil 144) + the band-and-chair exercises: they only fit with both marked, at home – otherwise nothing changes
  const KF_STR = ["str.copenhagen_plank", "mob.active_leg_raises", "str.single_leg_calf_raises", "str.hanging_knee_raises", "str.band_chair_knee_drive", "str.band_chair_hamstring_curl"],
    KF_FRONT = ["str.hanging_knee_raises", "mob.active_leg_raises", "str.dead_bugs", "str.hollow_hold", "str.band_chair_knee_drive", "str.band_chair_leg_extension"],
    KF_SIDE = ["str.single_leg_kick_hold", "str.glute_bridges", "str.copenhagen_plank", "mob.kick_holds", "str.band_side_kick"],
    ROT_STR = ["str.russian_twists", "str.pallof_press", "str.cable_woodchop", "str.plank_shoulder_taps"],
    HAND_STR = ["str.push_ups", "str.plank_shoulder_taps", "str.band_face_pulls", "str.cable_face_pulls", "pow.explosive_push_ups"];
  const FOCUS_STR = {
    startJab: HAND_STR,
    doubleJab: HAND_STR,
    hookFinish: ROT_STR,
    upperFinish: [...ROT_STR, "str.push_ups"],
    bodyHead: ["str.russian_twists", "str.pallof_press", "str.copenhagen_plank", "str.cable_woodchop"],
    frontStart: [...KF_FRONT, "str.glute_bridges"],
    sideOpener: KF_SIDE,
    headFinish: KF_STR,
    sweepFinish: ["str.copenhagen_plank", "str.single_leg_calf_raises", "str.bulgarian_split_squats"],
    lowFinish: ["str.single_leg_calf_raises", "str.russian_twists", "str.bulgarian_split_squats", "str.pallof_press"],
    // Teil 113: checking – a steady standing leg, the knee up fast; setting it up – the hip turns over
    lowDef: ["str.single_leg_calf_raises", "str.hanging_knee_raises", "mob.active_leg_raises", "str.bulgarian_split_squats", "str.band_chair_knee_drive"],
    lowSet: ["str.russian_twists", "str.pallof_press", "str.single_leg_calf_raises", "str.cable_woodchop"],
    kneeFinish: ["str.hanging_knee_raises", "str.dead_bugs", "str.hollow_hold", "str.bulgarian_split_squats", "str.band_chair_knee_drive"],
    foot: ["str.single_leg_calf_raises", "pow.lateral_bounds", "str.bulgarian_split_squats", "str.lunges", "str.band_lateral_walk"],
    // Federn & Antritt when the bounce rounds used the whole cap: no further jumps
    bounceStr: ["str.single_leg_calf_raises", "str.bulgarian_split_squats", "str.lunges", "str.step_ups"],
    tallOpp: ["str.hollow_hold", "str.dead_bugs", "str.neck_iso_hold", "str.bulgarian_split_squats"],
    shortOpp: ["str.single_leg_calf_raises", "pow.lateral_bounds", "str.plank_shoulder_taps", "str.lunges"],
    kickVsPunch: ["str.single_leg_calf_raises", "str.push_ups", "str.russian_twists", "str.pallof_press"],
    punchVsKick: ["str.copenhagen_plank", "mob.active_leg_raises", "str.single_leg_calf_raises", "str.russian_twists"],
    sameStance: ["str.pallof_press", "str.single_leg_calf_raises", "pow.lateral_bounds", "str.plank_shoulder_taps"],
    openStance: ["str.pallof_press", "str.russian_twists", "str.single_leg_calf_raises", "pow.lateral_bounds"],
    // Teil 87: quick shoulders and trunk for the feint, lateral power for cutting off
    feint: ["str.plank_shoulder_taps", "str.russian_twists", "str.pallof_press", "str.single_leg_calf_raises"],
    cutRing: ["pow.lateral_bounds", "str.single_leg_calf_raises", "str.lunges", "str.bulgarian_split_squats"],
    // Teil 88: the knee held high on a steady standing leg
    kickFake: ["str.hanging_knee_raises", "mob.active_leg_raises", "str.single_leg_calf_raises", "str.hollow_hold"],
    // Teil 99: the lead leg out of the skip step (steady standing leg, light calves), kick then hands (trunk turns over),
    // the stop kick (side kick strength of the hip)
    skipOpener: ["str.band_side_kick", "str.single_leg_kick_hold", "str.single_leg_calf_raises", "mob.kick_holds"],
    kickPunch: ["str.single_leg_calf_raises", "str.russian_twists", "str.pallof_press", "str.side_plank"],
    stopKick: ["str.band_side_kick", "str.single_leg_kick_hold", "str.copenhagen_plank", "str.glute_bridges"],
    def: ["str.neck_iso_hold", "str.dead_bugs", "str.hollow_hold", "str.pallof_press", "str.plank"],
    k_dol: KF_STR,
    k_ban: KF_STR,
    k_ap: KF_FRONT,
    k_mireo: KF_FRONT,
    k_nae: KF_FRONT,
    k_yeop: KF_SIDE,
    k_dwi: KF_SIDE,
  };
  // the broad foci change the round kinds: more footwork rounds or more evade & counter rounds
  const BROAD = [
    { id: "foot", tag: "mix", kinds: "foot" },
    { id: "def", tag: "mix", kinds: "evade" },
    // Federn & Antritt (Betreiber 17.11.2026): bounce rounds with commands, the closing block from the jump drills
    { id: "bounce", tag: "mix", kinds: "bounce" },
  ];
  /* tactical foci (Betreiber 16.11.2026): against a taller or a smaller opponent, countering kicks with punches and
     punches with kicks, against the same or the opposite stance. Taller/smaller from the start, the others from
     technique level 1. Boxing has no kick counters (its "defence & counter" covers punches), taekwondo works through
     the kicks it prefers. */
  const BODY = new Set(["jabb", "crossb", "hookb"]),
    tallAp = (c) => {
      // inside: body shots and close range, then out with a side step
      let core = c.filter((x) => x !== "step" && !["front", "side"].includes(x));
      if (!core.some((x) => BODY.has(x))) core = [...core.slice(0, 2), "hookb"];
      return [...core.slice(0, 3), "step"];
    },
    shortAp = (c) => {
      // at range: open with a long tool, nothing from close range, then out
      const core = c.filter((x) => !["step", "hookb", "upper", "knee", "jknee"].includes(x));
      return [...(["jab", "front", "side"].includes(core[0]) ? [] : ["jab"]), ...core.slice(0, 3), "step"];
    },
    sameAp = (c) => {
      // same stance: the lead hand leads, the lead hook around the guard
      const core = c.filter((x) => x !== "jab" && x !== "hook");
      return ["jab", ...core.slice(0, 2), "hook"];
    },
    openAp = (kick) => (c) => {
      // opposite stance: the rear straight down the middle, finished with the rear side
      const core = c.filter((x) => x !== "cross" && x !== "jab" && x !== "round" && x !== "hook");
      return ["cross", ...core.slice(0, 2), kick ? "round" : "hook"];
    };
  const TACTIC = {
    kickboxing: [
      { id: "tallOpp", tag: "mix", ap: tallAp },
      { id: "shortOpp", tag: "mix", ap: shortAp },
      {
        id: "kickVsPunch",
        tag: "hand",
        lvl: 1,
        kinds: "evade",
        counters: [
          { d: "block", att: "round", c: ["cross", "hook"] },
          { d: "step", att: "front", c: ["jab", "cross"] },
          { d: "block", att: "roundh", c: ["jab", "cross", "hook"] },
          { d: "check", att: "lowk", c: ["cross", "hook"], low: true },
        ],
      },
      {
        id: "punchVsKick",
        tag: "kick",
        lvl: 1,
        kinds: "evade",
        counters: [
          { d: "slip", att: "cross", c: ["round"] },
          { d: "parry", att: "jab", c: ["front"] },
          { d: "duck", att: "hook", c: ["roundh"] },
          { d: "step", att: "cross", c: ["side"] },
          { d: "slip", att: "jab", c: ["lowk"], low: true },
        ],
      },
      { id: "sameStance", tag: "hand", lvl: 1, ap: sameAp },
      { id: "openStance", tag: "mix", lvl: 1, ap: openAp(true) },
      // Teil 87 (08.12.2026): a feint before the combination; cutting off an opponent who keeps moving away
      { id: "feint", tag: "mix", lvl: 1 },
      { id: "cutRing", tag: "mix" },
      // Teil 88 (Wallace): fake a kick, then the combination – kickboxing only
      { id: "kickFake", tag: "kick", lvl: 1 },
      /* Teil 99 (Betreiber 14.12.2026, Einflüsse aus dem Savate): the partner comes in, you stop him with the lead side kick
         before he arrives, then your hands or the rear kick – Light and Full Contact (above the belt, WAKO) */
      {
        id: "stopKick",
        tag: "mix",
        lvl: 1,
        kinds: "evade",
        disc: ["lc", "fc"],
        counters: [
          { d: "stopk", att: "jab", c: ["cross", "hook"] },
          { d: "stopk", att: "cross", c: ["cross", "hook", "roundh"] },
          { d: "stopk", att: "front", c: ["cross", "hook"] },
          { d: "stopk", att: "round", c: ["cross", "round"] },
        ],
      },
      /* Teil 113 (goal „Low Kicks setzen und abwehren“, Kick Light and K1): the partner kicks low, you check, take the leg
         away or check and kick straight back; from advanced on the cross into his kick while he stands on one leg.
         Only through the goal (goal: 1). */
      {
        id: "lowDef",
        tag: "mix",
        kinds: "evade",
        goal: 1,
        disc: ["kl", "k1"],
        counters: [
          { d: "check", att: "lowk", c: ["cross", "hook"], low: true },
          { d: "check", att: "lowk", c: ["lowk"], low: true },
          { d: "step", att: "lowk", c: ["jab", "lowk"], low: true },
          { d: "lcross", att: "lowk", c: ["hook", "lowk"], low: true, lvl: 1 },
        ],
      },
    ],
    boxing: [
      { id: "tallOpp", tag: "hand", ap: tallAp },
      { id: "shortOpp", tag: "hand", ap: shortAp },
      { id: "sameStance", tag: "hand", lvl: 1, ap: sameAp },
      { id: "openStance", tag: "hand", lvl: 1, ap: openAp(false) },
      { id: "feint", tag: "hand", lvl: 1 },
      { id: "cutRing", tag: "hand" },
    ],
    taekwondo: [
      { id: "tallOpp", tag: "kick", prefer: ["stepf", "dol", "jir", "dhu"] },
      { id: "shortOpp", tag: "kick", prefer: ["ap", "yeop", "mireo", "stepb"] },
      { id: "sameStance", tag: "kick", lvl: 1, prefer: ["mireo", "swch", "ban"] },
      { id: "openStance", tag: "kick", lvl: 1, prefer: ["dol", "dolh"] },
    ],
  };
  // (Teil 113) all = also the foci that only come through a goal (goal: 1) – for the goal's choice
  const tacticFoci = (all = false) => {
    const sp = isTkd() ? "taekwondo" : isBox() ? "boxing" : "kickboxing",
      ka = kneeAnk();
    return (TACTIC[sp] || []).filter((th) => (all || !th.goal) && (!th.lvl || techniqueLevel() >= th.lvl) && (!th.disc || th.disc.includes(discOf()))).map((th) => ({ ...th, counters: th.counters && th.counters.filter((c) => !(c.low && (ka || !EXTRA[discOf()] || grpLk()))) }));
  };
  // taekwondo: one kick per unit; it shows up in most combos of the unit (tkdCombo)
  const TKD_KF = ["dol", "ap", "yeop", "nae", "dwi", "mireo", "ban"];
  const hasKick = (c, k, M) => c.some((x) => x === k || (k === "dol" && x === "dolh") || (M.SERIES && M.SERIES[x] && M.SERIES[x].p.some(([y]) => y === k)));
  function tkdFoci() {
    const M = tkm(),
      ctx = tkdCtx(),
      pool = M.COMBOS.slice(0, (techniqueLevel() || 0) + 1).flat().filter((c) => c.every((x) => M.allowed(x, ctx)));
    return TKD_KF.filter((k) => M.allowed(k, ctx) && pool.filter((c) => hasKick(c, k, M)).length >= 2).map((k) => ({ id: "k_" + k, tag: "kick", kick: k }));
  }
  function chooseFocus(noBroad) {
    let base;
    if (isTkd()) base = tkdFoci();
    else if (isBox()) base = BOXT.BOX_THEMES.filter((th) => !th.lvl || techniqueLevel() >= th.lvl);
    else {
      const p = S.profile,
        ka = kneeAnk();
      base = THEMES.filter(
        (th) => (!th.disc || th.disc.includes(discOf())) && (!th.lvl || techniqueLevel() >= th.lvl) && !(ka && th.risky) && !(hipLim() && (th.risky || th.id === "headFinish")) && !(th.id === "sweepFinish" && p.limits.includes("ankle")) && !(th.id === "lowFinish" && grpLk()),
      );
    }
    // technique units also get the tactical foci; conditioning/sparring in taekwondo keep a kick (no kinds changed)
    const ok = noBroad ? base : [...base, ...tacticFoci(true), ...BROAD.filter((th) => th.id !== "bounce" || !kneeAnk())];
    // (Teil 105) a chosen goal: about two of three technique units take their focus from its list
    sfBuild = null;
    const sf = noBroad ? null : sfChoose(ok);
    if (sf) return sf;
    // in turn (rotatePick): the one that waited longest, no extra penalty for the broad foci (E3, 17.11.2026);
    // (Teil 113) the foci that belong to a goal only come through it
    return rotatePick(ok.filter((th) => !th.goal), focusWeight);
  }
  const focusOf = (id) => [...THEMES, ...BOXT.BOX_THEMES, ...BROAD, ...Object.values(TACTIC).flat()].find((x) => x.id === id) || (id && id.startsWith("k_") ? { id, kick: id.slice(2) } : null);
  /* strength for the technique of the focus: only catalogue exercises of its list that fit place, equipment and limits */
  function focusEx(theme, loc, eq, used, n = 3) {
    if (theme && theme.id === "bounce") return plyoPick(n, loc, eq, used, "pow");
    const keys = FOCUS_STR[theme && theme.id] || [],
      pool = shuffle(EX.filter((e) => keys.includes(e.key) && okEx(e, loc, eq) && !used.has(e.id)));
    const out = pool.slice(0, n);
    out.forEach((e) => used.add(e.id));
    return out.map((e) => ({ kind: "ex", id: e.id }));
  }
  /* broad focus: about half of the rounds after the easy start become footwork or evade & counter rounds (the kinds
     with a combo give way, shadow first) */
  function focusKinds(kinds, theme, easy) {
    if (!theme || !theme.kinds) return kinds;
    const k = theme.kinds,
      from = Math.min(Math.max(1, easy), kinds.length - 1),
      want = Math.ceil((kinds.length - from) / 2);
    let have = kinds.filter((x, i) => i >= from && x === k).length;
    for (const kind of ["shadow", "bag", "partner"])
      for (let i = kinds.length - 1; i >= from && have < want; i--)
        if (kinds[i] === kind && (i === kinds.length - 1 || kinds[i + 1] !== k) && (i === from || kinds[i - 1] !== k)) {
          kinds[i] = k;
          have++;
        }
    for (let i = kinds.length - 1; i >= from && have < want; i--)
      if (["shadow", "bag", "partner"].includes(kinds[i])) {
        kinds[i] = k;
        have++;
      }
    return kinds;
  }
  /* kickboxing evade & counter rounds (broad focus "Verteidigung & Konter"): a defence, then the counter */
  const KB_COUNTER = [
    // (28.11.2026: no double guard as an answer – parry, slip, duck, footwork or an active block; after the defence the
    // side it loaded: a block against the rear kick leans onto the lead side → the rear hand)
    { d: "parry", att: "jab", c: ["jab", "cross"], lvl: 0 },
    { d: "step", att: "cross", c: ["jab", "cross", "round"], lvl: 0 },
    { d: "block", att: "round", c: ["cross", "round"], lvl: 0 },
    { d: "parry", att: "jab", c: ["cross", "hook", "round"], lvl: 1 },
    { d: "deflect", att: "front", c: ["cross", "roundh"], lvl: 1 },
    { d: "slip", att: "cross", c: ["hookb", "hook", "round"], lvl: 1 },
    { d: "check", att: "lowk", c: ["cross", "lowk"], lvl: 1, low: true },
    { d: "duck", att: "hook", c: ["cross", "hook", "roundh"], lvl: 2 },
    { d: "slipx", att: "cross", c: ["hook", "round"], lvl: 2 },
  ];
  /* one combo for a round – built by movement rules (08g-flow.js, Teil 43) instead of drawn from fixed lists */
  function combo(kind, theme) {
    // (a need gets the full 3 actions: with 2 the head kick would mostly come straight off the jab – that one stays rarer)
    const L3 = () => { const l = techSpec().len; return [l[1], l[1]]; };
    return repCombo(kind, theme, (need) => flowCombo(kind, theme, need === "body" ? { mustFn: (c) => c.some((x) => FT[x] && FT[x].body), len: L3() } : need ? { must: need, len: L3() } : {}));
  }
  /* Grundlagen festigen (Betreiber 01.12.2026): familiar tasks before new ones – a unit has three combinations that
     come back round after round (shadow, then the same on the bag), first those of this week's other units that still
     fit, then new ones. The new ones carry first what every unit needs (head kick, Kick Light/K1 low kick, K1 knee, a
     body shot) – 2–3 actions cannot hold all of it, the unit holds it. Kurze and Längere Kombinationen: as before. */
  const REP_N = 3;
  let repPool = null;
  // (only while a unit is built – a combo drawn on its own, e.g. a swap, stays a fresh one)
  const repOn = () => {
    if (!repPool) return false;
    const sp = techSpec();
    return sp.lvl === 0 && !sp.kid;
  };
  // (Teil 127, Betreiber 19.12.2026: „3 Kombis 30× statt 30 Kombis 3×“) the week's combinations come back at every level
  // now, not only at Grundlagen festigen; children keep their own playful rounds. What else Grundlagen festigen changes in
  // the unit (no angle round) stays with repOn.
  const wkOn = () => !!repPool && !techSpec().kid;
  /* (Teil 127, „Set-ups, nicht nur Kombos“) from „Kurze Kombinationen sicher“ every combination of the week carries a fixed
     set-up in front – a feint, cutting the way off or a hinted kick; the same combination always gets the same one.
     A focus that brings its own set-up keeps it. Not in taekwondo (its series have their own openings). */
  function setupFor(c) {
    if (isTkd() || techSpec().lvl < 1) return null;
    const opts = isBox() ? ["feint", "cut"] : kneeAnk() ? ["feint", "cut"] : ["feint", "fakek", "cut"],
      h = noPre(c).join().split("").reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
    return opts[h % opts.length];
  }
  function repNeeds() {
    if (isTkd()) return [];
    const ka = kneeAnk(),
      d = discOf(),
      out = [];
    if (!isBox() && !lowTime()) out.push("roundh");
    if (!isBox() && EXTRA[d] && !ka) out.push(...(d === "k1" ? ["lowk", "knee"] : ["lowk"]));
    out.push("body");
    return out;
  }
  function repCombo(kind, theme, gen, noHead) {
    if (!wkOn()) return gen();
    if (!repPool.week) repPool.week = weekCombos();
    const key = kind + (noHead ? "-" : ""),
      M = isTkd() ? tkm() : null,
      headOk = (c) => !noHead || !c.some((x) => (M ? M.HEAD.has(x) : HIGHK.has(x)));
    let P = repPool.by[key];
    if (!P) {
      // what the other rounds of this unit already use comes first (shadow → bag: the same combinations), then the week
      const seen = new Set(),
        cand = [...Object.values(repPool.by).flatMap((q) => q.list), ...repPool.week].filter((c) => {
          const k = c.join();
          if (seen.has(k)) return false;
          seen.add(k);
          return comboFits(c, kind, theme) && headOk(c);
        }).map(noPre);
      P = repPool.by[key] = { list: cand.slice(0, REP_N), i: 0 };
    }
    if (P.list.length < REP_N) {
      const has = (c, x) => (x === "body" ? c.some((y) => FT[y] && FT[y].body) : c.includes(x)),
        need = repNeeds().find((x) => !Object.values(repPool.by).some((q) => q.list.some((c) => has(c, x))));
      let c = gen(need);
      // (the theme stays the rule: at most one combination of the unit gives it up for a need – what is still missing
      // comes from the cover of the unit)
      if (c && need && repPool.off && !comboFits(c, kind, theme)) c = gen(null) || c;
      if (c && !comboFits(c, kind, theme)) repPool.off = true;
      if (c && (!P.list.length || !P.list.some((x) => x.join() === noPre(c).join()))) P.list.push(noPre(c));
    }
    // (Teil 87: the feint or the cut-off of this unit's focus in front – a combination of another unit never brings its own)
    const c = withPre(P.list[P.i++ % P.list.length].slice(), theme),
      su = !PRE.has(c[0]) && setupFor(c);
    return su ? [su, ...c] : c;
  }
  /* a defence needs a reason: the generated own combos (shadow, bag, partner, coach) hold no slip or block at all –
     defending happens only against a real counter action of the partner; a side step only as the exit at the end.
     Combos the user entered from club training stay as they are. */
  const OWN_DEF = new Set(["slip", "block", "step"]);
  function noDefFirst(c) {
    c = c.slice();
    while (c.length && OWN_DEF.has(c[0])) c.shift();
    return fill2(c);
  }
  function partnerClean(c) {
    c = noDefFirst(c.filter((x, i) => !(x === "slip" || x === "block" || (x === "step" && i < c.length - 1))));
    return fill2(c.filter((x, i) => !(x === "step" && i < c.length - 1)));
  }
  // Leichtkontakt: at most 7 techniques like everyone (26.11.2026, before 4) – the opener and the finish stay
  // (Teil 88: the feint, cut-off or kick fake in front stays and does not count – shortened behind the opener, not the opener)
  function lcShort(c0) {
    if (discOf() !== "lc") return c0;
    const p = PRE.has(c0[0]) ? c0[0] : null,
      c = noPre(c0).slice();
    while (c.length > 7) c.splice(1, 1);
    return p ? [p, ...c] : c;
  }
  function fill2(c0) {
    const p = PRE.has(c0[0]) ? c0[0] : null,
      c = noPre(c0).slice();
    if (!c.length) return p ? [p, "jab", "cross"] : ["jab", "cross"];
    if (c.length === 1 || (c.length === 2 && c[1] === "step")) c.splice(c[0] === "jab" ? 1 : 0, 0, c[0] === "jab" ? "cross" : "jab");
    return p ? [p, ...c] : c;
  }
  const RT = {
    shadow: [
      "Schattenboxen",
      "Shadowboxing",
      "Kombination sauber wiederholen, nach jeder Serie Beinarbeit.",
      "Repeat the combo cleanly, footwork after every set.",
    ],
    bag: [
      "Sandsack",
      "Heavy bag",
      "Kombination mit Kraft, danach sofort raus aus der Linie.",
      "Throw the combo with power, then step off the line.",
    ],
    // one partner round type – with or without a counter action. "pads"/"counter" only for sessions saved earlier
    partner: [
      "Partnerdrill",
      "Partner drill",
      "A schlägt die Kombination kontrolliert, B verteidigt. Ist eine Gegenaktion angegeben, kommt sie genau an dieser Stelle und der andere verteidigt. Kontrollierter Kontakt. Nach 3–5 Wiederholungen Rollen tauschen.",
      "A throws the combo with control, B defends. Where a counter action is shown, it comes exactly there and the other one defends. Controlled contact. Swap roles every 3–5 reps.",
    ],
    pads: [
      "Partnerdrill",
      "Partner drill",
      "A schlägt die Kombination kontrolliert, B verteidigt. Ist eine Gegenaktion angegeben, kommt sie genau an dieser Stelle und der andere verteidigt. Kontrollierter Kontakt. Nach 3–5 Wiederholungen Rollen tauschen.",
      "A throws the combo with control, B defends. Where a counter action is shown, it comes exactly there and the other one defends. Controlled contact. Swap roles every 3–5 reps.",
    ],
    counter: [
      "Partnerdrill",
      "Partner drill",
      "A schlägt die Kombination kontrolliert, B verteidigt. Ist eine Gegenaktion angegeben, kommt sie genau an dieser Stelle und der andere verteidigt. Kontrollierter Kontakt. Nach 3–5 Wiederholungen Rollen tauschen.",
      "A throws the combo with control, B defends. Where a counter action is shown, it comes exactly there and the other one defends. Controlled contact. Swap roles every 3–5 reps.",
    ],
    sixkick: [
      "6-Kick-Runde",
      "6-kick round",
      "Mindestens 6 Kicks in der Runde – mitzählen! (WAKO Full Contact)",
      "At least 6 kicks this round – count them! (WAKO Full Contact)",
    ],
    // boxing: footwork round and evasion round (always with an opponent action, imagined or real)
    foot: [
      "Beinarbeit-Runde",
      "Footwork round",
      "Schattenboxen mit Fokus auf Schritte: Winkel, Distanz halten, Jab als Führung. Nach jedem Schritt wieder in die Grundstellung.",
      "Shadowboxing with a focus on steps: angles, holding distance, the jab as a lead. Back into your stance after every step.",
    ],
    evade: [
      "Meiden & Kontern",
      "Slip & counter",
      "Stell dir einen Angriff vor, weiche aus und kontere sofort mit der Kombination. Kopf bewegen, Hände oben.",
      "Picture an attack, evade it and counter straight away with the combination. Move your head, hands up.",
    ],
    // Teil 104: angle & step patterns (L-step, pivot, slip & step …) – the card shows the pattern (angHtml)
    angle: [
      "Winkelarbeit",
      "Angle work",
      "Ein Schritt- und Winkelmuster: raus aus seiner Linie, aus dem Winkel treffen.",
      "A step and angle pattern: out of his line, hit from the angle.",
    ],
    // kickboxing range & exit round (Grundabdeckung, 17.11.2026): the card adds entry and exit (distTxt)
    dist: [
      "Distanz & Ausgang",
      "Range & exit",
      "Die Kombination kontrolliert, danach sofort zurück in die Kampfstellung.",
      "The combo with control, then straight back into your stance.",
    ],
    bounce: [
      "Federn & Antritt",
      "Bounce & burst",
      "In der Auslage locker federn. Auf jedes Kommando sofort reagieren, danach direkt zurück ins Federn.",
      "Bounce lightly in your stance. React at once to every command, then straight back into the bounce.",
    ],
    rope: [
      "Seil-Runde",
      "Rope round",
      "Die ganze Runde springen, letzte 20 s Vollgas.",
      "Skip the whole round, last 20 s all-out.",
    ],
  };
  /*
   * Task sparring (Aufgabensparring) for "Sparring" sessions.
   * p = with a partner, s = solo version used on the bag or as shadow sparring (null = partner only).
   * disc limits a task to disciplines, lvl is the minimum level, risky tasks are skipped with knee/ankle limits.
   */
  const TASKS = [
    {
      id: "hands",
      de: [
        "Nur Hände",
        "Beide schlagen nur mit den Fäusten, Kicks sind tabu. Fokus auf Deckung und Kopfbewegung.",
        "Nur Fausttechniken, dazwischen Kopfbewegung und Beinarbeit.",
      ],
      en: [
        "Hands only",
        "Both use punches only, no kicks. Focus on guard and head movement.",
        "Punches only, with head movement and footwork in between.",
      ],
    },
    {
      id: "kicks",
      de: [
        "Nur Kicks",
        "Nur Fußtechniken, die Hände bleiben oben zur Deckung.",
        "Nur Fußtechniken, die Hände bleiben oben zur Deckung.",
      ],
      en: ["Kicks only", "Kicks only, hands stay up as a guard.", "Kicks only, hands stay up as a guard."],
    },
    {
      id: "attdef",
      de: [
        "Angreifer & Verteidiger",
        "A greift nur an, B verteidigt nur mit Block, Ausweichen und Beinarbeit. Nach 3–5 Aktionen Rollen tauschen.",
        null,
      ],
      en: [
        "Attacker & defender",
        "A only attacks, B only defends with blocks, slips and footwork. Swap roles every 3–5 exchanges.",
        null,
      ],
    },
    {
      id: "counter",
      de: [
        "Nur Konter",
        "B darf erst kontern, wenn A angegriffen hat. Nach 3–5 Aktionen Rollen tauschen.",
        "Stell dir einen Angriff vor: erst blocken oder ausweichen, dann sofort kontern.",
      ],
      en: [
        "Counters only",
        "B may only counter after A attacks. Swap roles every 3–5 exchanges.",
        "Picture an attack: block or slip first, then counter straight away.",
      ],
    },
    {
      id: "lead",
      de: [
        "Vordere Seite",
        "Nur Techniken der vorderen Seite: Jab, Haken V, Kicks V.",
        "Nur Techniken der vorderen Seite: Jab, Haken V, Kicks V.",
      ],
      en: [
        "Lead side only",
        "Lead-side techniques only: jab, lead hook, lead kicks.",
        "Lead-side techniques only: jab, lead hook, lead kicks.",
      ],
    },
    {
      id: "kickcounter",
      lvl: 1,
      de: [
        "Kick-Konter",
        "Auf jeden Schlag des Partners antwortest du mit einem Kick.",
        "Nach jeder Hand-Kombination sofort ein Kick hinterher.",
      ],
      en: [
        "Kick counters",
        "Answer every punch from your partner with a kick.",
        "Follow every punch combination with a kick.",
      ],
    },
    {
      id: "pressure",
      de: [
        "Druck & Rückwärts",
        "A macht Druck nach vorn, B arbeitet nur rückwärts und seitlich mit Jab und Beinarbeit. Nach 3–5 Aktionen tauschen.",
        "Abwechselnd 20 s nach vorn drücken und 20 s rückwärts mit Jab und Seitschritten arbeiten.",
      ],
      en: [
        "Pressure & retreat",
        "A pushes forward, B only moves back and sideways with the jab and footwork. Swap every 3–5 exchanges.",
        "Alternate 20 s pressing forward and 20 s moving back with the jab and side steps.",
      ],
    },
    {
      id: "corner",
      de: [
        "Raus aus der Ecke",
        "B startet in der Ringecke bzw. am Mattenrand und muss sich mit Beinarbeit und Konter befreien. Danach tauschen.",
        null,
      ],
      en: [
        "Out of the corner",
        "B starts in the corner or at the mat edge and has to escape with footwork and counters. Then swap.",
        null,
      ],
    },
    {
      id: "firsthit",
      disc: ["lc", "kl"],
      de: [
        "Erster Treffer",
        "Der erste saubere Treffer zählt – kurz trennen, neu beginnen. Wer hat am Ende der Runde mehr?",
        null,
      ],
      en: [
        "First clean hit",
        "The first clean hit scores – break, then restart. Who has more at the end of the round?",
        null,
      ],
    },
    {
      id: "control",
      disc: ["lc", "kl"],
      de: ["Kontrolle", "Nur leichte, kontrollierte Treffer. Jeder zu harte Treffer kostet einen Punkt.", null],
      en: ["Control", "Light, controlled hits only. Every hit that's too hard costs a point.", null],
    },
    {
      // Full Contact (30.11.2026): power and effect instead of counting kicks
      id: "power",
      disc: ["fc"],
      de: [
        "Wirkung",
        "Jeder Treffer mit voller Drehung durch das Ziel – Kraftpaare und Körpertreffer. Lieber weniger, dafür voll. B hält fest dagegen.",
        "Jeder Treffer mit voller Drehung durch das Ziel – Kraftpaare und Körpertreffer. Lieber weniger, dafür voll.",
      ],
      en: [
        "Effect",
        "Every hit with full rotation through the target – power pairs and body shots. Fewer, but full. B holds firm.",
        "Every hit with full rotation through the target – power pairs and body shots. Fewer, but full.",
      ],
    },
    {
      id: "lowfocus",
      disc: ["kl", "k1"],
      risky: true,
      de: [
        "Low-Kick-Fokus",
        "Jede Aktion endet mit einem Low Kick zum Oberschenkel, B übt das Checken.",
        "Jede Kombination endet mit einem Low Kick zum Oberschenkel.",
      ],
      en: [
        "Low kick focus",
        "Every exchange ends with a low kick to the thigh; B practises checking.",
        "Every combination ends with a low kick to the thigh.",
      ],
    },
    {
      id: "knee",
      disc: ["k1"],
      risky: true,
      de: [
        "Knie aus der Bewegung",
        "Knie nur aus der Bewegung einsetzen – kein Halten, kein Clinch.",
        "Knie nur aus der Bewegung einsetzen, dann sofort raus aus der Distanz.",
      ],
      en: [
        "Knees on the move",
        "Use knees only on the move – no holding, no clinch.",
        "Throw knees on the move, then step straight out of range.",
      ],
    },
    {
      id: "bodyhead",
      de: [
        "Körper, dann Kopf",
        "Erst zum Körper treffen, dann zum Kopf – zum Beispiel Körperhaken, dann High Kick.",
        "Erst zum Körper, dann zum Kopf – zum Beispiel Körperhaken, dann High Kick.",
      ],
      en: [
        "Body, then head",
        "Hit the body first, then the head – e.g. body hook, then high kick.",
        "Body first, then head – e.g. body hook, then high kick.",
      ],
    },
    /* Teil 87 (08.12.2026): feints, cutting off, reading the opponent, aiming and distance – tactics instead of power */
    {
      id: "feint",
      light: true,
      de: [
        "Finten & Täuschen",
        "Jede Aktion beginnt mit einer Finte – Kopf, Schulter oder ein angedeuteter Kick oder Schlag. B versucht, nicht darauf hereinzufallen, und merkt sich, worauf er reagiert hat. Nach 3–5 Aktionen tauschen.",
        "Vor jeder Kombination eine Finte: Kopf oder Schulter zucken, einen Kick oder Schlag andeuten – dann die echte Technik.",
      ],
      en: [
        "Feints & fakes",
        "Every action starts with a feint – head, shoulder or a hinted kick or punch. B tries not to fall for it and notes what he reacted to. Swap every 3–5 exchanges.",
        "A feint before every combination: twitch your head or shoulder, hint a kick or punch – then the real technique.",
      ],
    },
    {
      id: "cutring",
      de: [
        "Ring abschneiden",
        "B weicht kreisend aus. A läuft nicht hinterher, sondern schneidet mit Seitschritten den Weg ab und stellt B am Seil oder Mattenrand – erst dann eine kurze, kontrollierte Kombination. Nach 30–40 s tauschen.",
        "Stell dir einen Gegner vor, der kreisend ausweicht: nicht hinterherlaufen, mit Seitschritten den Weg abschneiden, dann die Kombination.",
      ],
      en: [
        "Cutting off the ring",
        "B circles away. A does not chase but cuts off the way with side steps and traps B at the ropes or the mat edge – only then a short, controlled combination. Swap after 30–40 s.",
        "Picture an opponent circling away: don't chase, cut off his way with side steps, then the combination.",
      ],
    },
    {
      id: "scout",
      lvl: 1,
      de: [
        "Lesen, dann treffen",
        "Erste Rundenhälfte nur testen – Finten, Jab, angedeutete Kicks – und merken, wie B reagiert: weicht er zurück, blockt er, kontert er? Zweite Hälfte: genau diese Reaktion ausnutzen. Nächste Runde Rollen tauschen.",
        "Erste Rundenhälfte nur Finten und Jab, locker und lesend. Zweite Hälfte mit vollen Kombinationen angreifen.",
      ],
      en: [
        "Read, then hit",
        "First half of the round only test – feints, jab, hinted kicks – and note how B reacts: does he step back, block, counter? Second half: use exactly that reaction. Swap roles next round.",
        "First half of the round only feints and jab, loose and reading. Second half attack with full combinations.",
      ],
    },
    {
      id: "sharp",
      light: true,
      de: [
        "Zielschießen",
        "Ohne Kraft, nur leichter Kontakt. Vor der Runde ein Ziel festlegen – zum Beispiel nur Körper oder nur der Jab zum Kopf. A erzwingt mit Finten und Beinarbeit die Lücke und trifft genau dort. Nach 3–5 Aktionen tauschen.",
        "Ein Ziel pro Runde festlegen – Körper oder Kopf – und jede Technik genau dorthin. Genauigkeit vor Kraft.",
      ],
      en: [
        "Sharpshooting",
        "No power, light contact only. Pick one target before the round – e.g. only the body or only the jab to the head. A creates the opening with feints and footwork and hits exactly there. Swap every 3–5 exchanges.",
        "Pick one target per round – body or head – and put every technique exactly there. Accuracy before power.",
      ],
    },
    {
      id: "distance",
      lvl: 1,
      de: [
        "Distanz lesen",
        "B geht während der Aktion von A unerwartet zurück oder kommt entgegen. A passt die laufende Aktion an: Der Abstand wird größer – ein Kick, er wird kleiner – die Hände. Nach 3–5 Aktionen tauschen.",
        "Eine Kombination beginnen und mittendrin die Distanz wechseln: Schritt zurück – ein Kick, Schritt vor – ein Haken.",
      ],
      en: [
        "Reading distance",
        "B unexpectedly steps back or comes forward during A's action. A adapts what he is doing: the gap grows – a kick, it shrinks – the hands. Swap every 3–5 exchanges.",
        "Start a combination and change the distance halfway: step back – a kick, step in – a hook.",
      ],
    },
    /* Teil 88 (08.12.2026, B. Wallace: Dynamic Stretching and Kicking, 1982): fake kicks, leading the guard, keeping the
       distance, stopping the kick with the knee */
    {
      id: "kfake",
      lvl: 1,
      de: [
        "Kick antäuschen",
        "A zieht das Knie hoch wie zum Rundkick oder Hook-Kick und trifft aus derselben Knieposition mit dem anderen Kick oder mit der Hand. B merkt sich, worauf er reagiert hat. Nach 3–5 Aktionen tauschen.",
        "Knie hoch wie zum Rundkick, dann aus derselben Position Sidekick oder Hook-Kick – oder umgekehrt, ohne abzusetzen.",
      ],
      en: [
        "Fake a kick",
        "A lifts the knee as for a roundhouse or hook kick and hits from the same knee position with the other kick or with a punch. B notes what he reacted to. Swap every 3–5 exchanges.",
        "Knee up as for a roundhouse kick, then from the same position a side kick or hook kick – or the other way round, without setting down.",
      ],
    },
    {
      id: "condition",
      lvl: 1,
      de: [
        "Gegner lenken",
        "A wirft drei-, viermal dieselbe Technik zum Körper – zum Beispiel den Rundkick –, bis B die Deckung senkt. Dann aus derselben Bewegung zum Kopf. Leichter Kontakt. Nach 3–5 Aktionen tauschen.",
        "Dreimal dieselbe Technik zum Körper, beim vierten Mal aus derselben Bewegung zum Kopf.",
      ],
      en: [
        "Leading the guard",
        "A throws the same technique to the body three or four times – e.g. the roundhouse kick – until B drops his guard. Then from the same movement to the head. Light contact. Swap every 3–5 exchanges.",
        "Three times the same technique to the body, the fourth time from the same movement to the head.",
      ],
    },
    {
      id: "range",
      light: true,
      de: [
        "Distanz halten",
        "Bleib so weit weg, dass B dich ohne Schritt nicht erreicht. Nur zum Treffen kurz rein, sofort wieder raus – im Zweifel zurück. Nach einer Minute tauschen.",
        "Bleib außerhalb der Reichweite eines gedachten Gegners: nur zum Treffen rein, sofort wieder raus – im Zweifel zurück.",
      ],
      en: [
        "Keeping your distance",
        "Stay far enough away that B cannot reach you without a step. Only step in to hit, straight back out – when in doubt, back up. Swap after a minute.",
        "Stay out of an imagined opponent's reach: only step in to hit, straight back out – when in doubt, back up.",
      ],
    },
    {
      id: "jamcounter",
      lvl: 2,
      risky: true,
      de: [
        "Kick stoppen & kontern",
        "B kickt kontrolliert (Front-, Side- oder Rundkick). A stoppt den Kick früh mit hochgezogenem Knie oder geht schräg vor (V-Schritt) und kontert sofort mit einem Kick. Nach 3–5 Aktionen tauschen.",
        null,
      ],
      en: [
        "Stop the kick & counter",
        "B kicks with control (front, side or roundhouse kick). A stops the kick early with the raised knee or steps forward at an angle (V-step) and counters at once with a kick. Swap every 3–5 exchanges.",
        null,
      ],
    },
    {
      id: "free",
      lvl: 1,
      gear: true,
      de: ["Freies technisches Sparring", "Alles nach Regelwerk erlaubt, 50 % Kraft, Trainer schaut zu.", null],
      en: ["Free technical sparring", "Everything the rules allow, 50 % power, coach watching.", null],
    },
  ];
  TASKS.push(...BOX_TASKS, ...TKDT.TASKS, ...ITFT.TASKS);
  /* Teil 113 (Betreiber 15.12.2026): the sparring tasks of the goals ring control (center, tempo), ring IQ (habit, trap)
     and low kicks (lowcheck). goal: 1 – they only come through the chosen goal, never in the automatic rotation. */
  const GT = (id, o, de, en) => ({ id, goal: 1, ...o, de, en });
  TASKS.push(
    GT("center", { light: true },
      ["Die Mitte halten", "A hält die Ringmitte bzw. Mattenmitte, B bewegt sich und kreist. A läuft nicht hinterher: kleine Schritte, mit dem Jab B auf Abstand halten, sich zu ihm drehen. Nach 30–40 s tauschen.", "Stell dir einen Gegner vor, der um dich kreist: in der Mitte bleiben, kleine Schritte, Jab, immer zu ihm gedreht."],
      ["Hold the centre", "A holds the centre of the ring or mat, B moves and circles. A does not chase: small steps, keep B at range with the jab, turn towards him. Swap after 30–40 s.", "Picture an opponent circling you: stay in the centre, small steps, jab, always turned towards him."]),
    GT("tempo", {},
      ["Tempowechsel", "A baut ruhig auf – Jab, Beinarbeit –, dann 5 Sekunden Druck mit Kombinationen, dann wieder ruhig. Nach einer Abwehr geht A nach vorn oder zur Seite, nie zurück. Kontrollierter Kontakt. Nach 3–5 Aktionen tauschen.", "Ruhig aufbauen, dann 5 Sekunden Druck mit Kombinationen, wieder ruhig – der Wechsel macht den Druck."],
      ["Changing the pace", "A builds up calmly – jab, footwork – then 5 seconds of pressure with combinations, then calm again. After a defence A goes forward or to the side, never back. Controlled contact. Swap every 3–5 exchanges.", "Build up calmly, then 5 seconds of pressure with combinations, calm again – the change is the pressure."]),
    GT("habit", { lvl: 1, light: true },
      ["Seine Lieblingsaktion", "B sucht sich vor der Runde heimlich eine Lieblingsaktion aus und bringt sie öfter. A findet in der ersten Hälfte heraus, welche es ist, und kontert sie in der zweiten. Danach sagt B, ob A richtig lag. Nächste Runde tauschen.", null],
      ["His favourite move", "Before the round B secretly picks a favourite move and uses it often. A finds out in the first half which one it is and counters it in the second. Afterwards B says whether A got it right. Swap next round.", null]),
    GT("trap", { lvl: 1, light: true },
      ["Falle stellen", "A zeigt zweimal dieselbe Kombination, damit B sich darauf einstellt – beim dritten Mal beginnt A genauso und macht etwas anderes, zum Beispiel Jab, Cross und dann ein Kick statt des Hakens. Leichter Kontakt. Nach 3–5 Aktionen tauschen.", "Zweimal dieselbe Kombination, beim dritten Mal aus demselben Anfang etwas anderes."],
      ["Setting a trap", "A shows the same combination twice so that B gets used to it – the third time A starts the same way and does something else, for example jab, cross and then a kick instead of the hook. Light contact. Swap every 3–5 exchanges.", "The same combination twice, the third time something else out of the same start."]),
    GT("lowcheck", { disc: ["kl", "k1"], risky: true },
      ["Low Kick erkennen", "B mischt Handtechniken und Low Kicks unregelmäßig. A checkt nur, wenn wirklich der Kick kommt – kein Bein heben aus Gewohnheit – und antwortet sofort mit dem Low Kick oder dem Cross. Kontrollierter Kontakt. Nach 3–5 Aktionen tauschen.", "Nach jeder zweiten Kombination einmal checken und sofort mit dem Low Kick zurück."],
      ["Spotting the low kick", "B mixes punches and low kicks at random. A checks only when the kick really comes – no lifting the leg out of habit – and answers at once with a low kick or the cross. Controlled contact. Swap every 3–5 exchanges.", "After every second combination check once and fire the low kick straight back."]),
    GT("bx_center", { sport: "boxing", light: true },
      ["Die Mitte halten", "A hält die Ringmitte, B bewegt sich und kreist. A läuft nicht hinterher: kleine Schritte, mit dem Jab B auf Abstand halten, sich zu ihm drehen. Nach 30–40 s tauschen.", "Stell dir einen Gegner vor, der um dich kreist: in der Mitte bleiben, kleine Schritte, Jab, immer zu ihm gedreht."],
      ["Hold the centre", "A holds the centre of the ring, B moves and circles. A does not chase: small steps, keep B at range with the jab, turn towards him. Swap after 30–40 s.", "Picture an opponent circling you: stay in the centre, small steps, jab, always turned towards him."]),
    GT("bx_tempo", { sport: "boxing" },
      ["Tempowechsel", "A baut ruhig auf – Jab, Beinarbeit –, dann 5 Sekunden Druck mit Serien, dann wieder ruhig. Nach dem Meiden geht A nach vorn oder zur Seite, nie zurück. Kontrollierter Kontakt. Nach 3–5 Aktionen tauschen.", "Ruhig aufbauen, dann 5 Sekunden Druck mit Serien, wieder ruhig – der Wechsel macht den Druck."],
      ["Changing the pace", "A builds up calmly – jab, footwork – then 5 seconds of pressure with flurries, then calm again. After slipping A goes forward or to the side, never back. Controlled contact. Swap every 3–5 exchanges.", "Build up calmly, then 5 seconds of pressure with flurries, calm again – the change is the pressure."]),
    GT("bx_habit", { sport: "boxing", lvl: 1, light: true },
      ["Seine Lieblingsaktion", "B sucht sich vor der Runde heimlich eine Lieblingsaktion aus und bringt sie öfter. A findet in der ersten Hälfte heraus, welche es ist, und kontert sie in der zweiten. Danach sagt B, ob A richtig lag. Nächste Runde tauschen.", null],
      ["His favourite move", "Before the round B secretly picks a favourite move and uses it often. A finds out in the first half which one it is and counters it in the second. Afterwards B says whether A got it right. Swap next round.", null]),
    GT("bx_trap", { sport: "boxing", lvl: 1, light: true },
      ["Falle stellen", "A zeigt zweimal dieselbe Serie, damit B sich darauf einstellt – beim dritten Mal beginnt A genauso und macht etwas anderes, zum Beispiel Jab, Cross und dann zum Körper statt zum Kopf. Leichter Kontakt. Nach 3–5 Aktionen tauschen.", "Zweimal dieselbe Serie, beim dritten Mal aus demselben Anfang etwas anderes."],
      ["Setting a trap", "A shows the same combination twice so that B gets used to it – the third time A starts the same way and does something else, for example jab, cross and then to the body instead of the head. Light contact. Swap every 3–5 exchanges.", "The same combination twice, the third time something else out of the same start."]),
    GT("tk_center", { sport: "taekwondo", light: true },
      ["Die Mitte halten", "A hält die Mattenmitte, B bewegt sich und kreist. A läuft nicht hinterher: kleine Schritte, mit Antäuschen und einem kurzen Tritt B auf Abstand halten. Nach 30–40 s tauschen.", "Stell dir einen Gegner vor, der um dich kreist: in der Mitte bleiben, kleine Schritte, immer zu ihm gedreht."],
      ["Hold the centre", "A holds the centre of the mat, B moves and circles. A does not chase: small steps, keep B at range with feints and a short kick. Swap after 30–40 s.", "Picture an opponent circling you: stay in the centre, small steps, always turned towards him."]),
    GT("tk_tempo", { sport: "taekwondo" },
      ["Tempowechsel", "A baut ruhig mit Schritten und Antäuschen auf, dann 5 Sekunden Druck mit Tritt-Serien, dann wieder ruhig. Nach dem Ausweichen geht A nach vorn oder zur Seite, nie zurück. Kontrollierter Kontakt. Nach 3–5 Aktionen tauschen.", "Ruhig aufbauen, dann 5 Sekunden Druck mit Tritt-Serien, wieder ruhig."],
      ["Changing the pace", "A builds up calmly with steps and feints, then 5 seconds of pressure with kick series, then calm again. After evading A goes forward or to the side, never back. Controlled contact. Swap every 3–5 exchanges.", "Build up calmly, then 5 seconds of pressure with kick series, calm again."]),
    GT("tk_habit", { sport: "taekwondo", lvl: 1, light: true },
      ["Seine Lieblingsaktion", "B sucht sich vor der Runde heimlich einen Lieblingstritt oder eine Lieblingsfolge aus und bringt sie öfter. A findet in der ersten Hälfte heraus, welche es ist, und kontert sie in der zweiten. Nächste Runde tauschen.", null],
      ["His favourite move", "Before the round B secretly picks a favourite kick or sequence and uses it often. A finds out in the first half which one it is and counters it in the second. Swap next round.", null]),
  );
  /* (Teil 136) a drill in the style of the fighter whose focus runs – never drawn by sparRounds: fighterDrill() puts it in
     place of one task round and the round carries the fighter and the drill (fd, di); this entry is its spoken name and
     the text of a drill whose fighter this version no longer knows */
  TASKS.push({
    id: "fdrill",
    fd: 1,
    de: ["Fighter-Drill", "Eine typische Situation aus dem Stil deines Fighters: A stellt sie, B löst sie – kontrolliert, nach der Hälfte tauschen.", "Eine typische Situation aus dem Stil deines Fighters im Schatten: Situation vorstellen, Lösung zeigen, neu ansetzen."],
    en: ["Fighter drill", "A typical situation from your fighter's style: A sets it up, B solves it – controlled, swap halfway.", "A typical situation from your fighter's style as shadow work: picture the situation, show the answer, reset."],
  });
  const LIGHT_TASKS = ["hands", "kicks", "lead", "counter", "bodyhead", "control", "attdef"];
  function sparRounds(n, loc, eq, light, prefer = []) {
    const p = S.profile,
      ka = kneeAnk(),
      box = isBox(),
      tkd = isTkd(),
      kid = ageGroup() === "kids",
      age = ageAt(today()),
      // boxing: children never spar with a partner (solo work with an imagined opponent)
      mode = eq.includes("partner") && !(box && kid) ? "p" : eq.includes("bag") && loc !== "out" ? "b" : "s";
    const ok = TASKS.filter(
      (x) =>
        (box ? x.sport === "boxing" : tkd ? x.sport === "taekwondo" && (!x.style || x.style === tkdUnitStyle()) : x.sport !== "boxing" && x.sport !== "taekwondo") &&
        !x.tul &&
        !x.fd &&
        !(x.minAge && age != null && age < x.minAge) &&
        !(x.maxAge && age != null && age > x.maxAge) &&
        // (Teil 93: the partner forms of a coming exam are practised before the grade is reached)
        !(x.kup != null && !prefer.includes(x.id) && (tkdKup() == null ? techniqueLevel() < 1 : tkdKup() > x.kup)) &&
        !(x.touch && (kid || light)) &&
        (mode === "p" || x.de[2]) &&
        (!x.disc || x.disc.includes(discOf())) &&
        (!x.lvl || techniqueLevel() >= x.lvl) &&
        !(ka && x.risky) &&
        !(x.gear && mode !== "p") &&
        !(x.goal && !prefer.includes(x.id)) &&
        !(light && !(LIGHT_TASKS.includes(x.id) || x.light)),
    );
    // discipline-specific tasks always make the cut, the rest is shuffled
    const must = [...ok.filter((x) => prefer.includes(x.id)), ...ok.filter((x) => x.disc && !prefer.includes(x.id))],
      rest = shuffle(ok.filter((x) => !x.disc && !prefer.includes(x.id)));
    const order = [...must, ...rest].slice(0, n);
    const picked = shuffle(order);
    const out = Array.from({ length: n }, (_, i) => ({
      kind: "round",
      k: "task",
      id: picked[i % picked.length].id,
      m: mode,
    }));
    // touch sparring: at most one round per session; free hitting never repeats
    const tough = new Set(TASKS.filter((x) => x.touch).map((x) => x.id)),
      other = picked.filter((x) => !tough.has(x.id));
    let seenTouch = false;
    out.forEach((r, i) => {
      if (!tough.has(r.id)) return;
      if (!seenTouch) seenTouch = true;
      else if (other.length) r.id = other[i % other.length].id;
    });
    return out;
  }
  /* Teil 91 (Betreiber 08.12.2026, ITF encyclopedia): an ITF technique unit gets one Tul round – the Tul of the own grade
     or of the next exam, by turns from day to day (without a grade entered: two Tul by the technique level). It takes
     the place of the last footwork or shadow round, so rounds and minutes stay the same. */
  /* Teil 93: the same for WT – a Taegeuk round (tk_form_N); and in the 4 weeks before a planned exam the form of that
     exam, twice (Betreiber: "deutlich"). The form task of a grade: ITF its Tul, WT the Taegeuk of the exam FOR it. */
  const formTask = (st, code) =>
    st === "itf" ? (ITFT.TUL[code] ? "it_tul_" + code : null) : TKDT.WT_FORM[code] ? "tk_form_" + TKDT.WT_FORM[code][0] : null;
  function formCodes(st) {
    const cur = tkdGradeOf(st),
      age = ageAt(today());
    if (cur) {
      const nx = TKDT.nextGrade(st, cur, age);
      return [cur, nx].filter((c) => c && formTask(st, c));
    }
    const lv = Math.min(2, techniqueLevel());
    return st === "itf" ? [["k8", "k7"], ["k6", "k5"], ["k3", "k2"]][lv] : [["k7", "k6"], ["k5", "k4"], ["k2", "k1"]][lv];
  }
  function formRound(items, ds, st, examCode, theme) {
    // the rounds of the focus stay (a footwork focus keeps its footwork rounds); shadow rounds go first
    const keep = theme && theme.kinds ? String(theme.kinds) : "",
      // (Teil 105: the goal „clean forms“ may also take a bag round for its second form)
      cand = ["shadow", "foot", ...(sfBuild === "forms" && !examCode ? ["bag"] : [])].filter((k) => k !== keep);
    const ids = [...new Set((examCode ? [examCode] : formCodes(st)).map((c) => formTask(st, c)).filter(Boolean))],
      // (Teil 105) the goal „clean forms“: two form rounds
      n = examCode || sfBuild === "forms" ? 2 : 1;
    if (!ids.length || items.length < 4) return;
    const day = Math.round(new Date(ds + "T12:00:00").getTime() / 864e5);
    let placed = 0;
    for (const k of cand)
      for (let i = items.length - 1; i >= 1 && placed < n; i--)
        if (items[i].kind === "round" && items[i].k === k && !items[i].ease) {
          items[i] = { kind: "round", k: "task", id: examCode ? ids[0] : ids[day % ids.length], m: "t" };
          placed++;
        }
  }
  /* the taekwondo exam of the unit's style in the next 4 weeks: its grade (the target entered, else the next grade) */
  function tkdExamNow(ds) {
    if (!isTkd()) return null;
    const st = tkdUnitStyle(),
      d = parse(ds),
      x = ((S.profile.tkd && S.profile.tkd.exams) || [])
        .filter((e) => !e.result && (e.style || "wt") === st && e.date >= ds && daysBetween(d, parse(e.date)) <= 28)
        .sort((a, b) => a.date.localeCompare(b.date))[0];
    const next = () => (tkdGradeOf(st) ? TKDT.nextGrade(st, tkdGradeOf(st), ageAt(today())) : "k9");
    if (x) return { code: x.target || next(), days: daysBetween(d, parse(x.date)), style: st };
    const ph = phaseInfo(ds);
    return ph.phase === "grade" ? { code: next(), days: ph.days, style: st } : null;
  }
  /* exam parts that have a partner task of their own */
  const EXAM_TASK = { sambo: "it_sambo", ibo: "it_ibo", ilbo: "it_ilbo", jayu: "it_jayu", hosinsul: "it_hosin", step: "tk_step", pads: "tk_pad", situ: "tk_situ" };
  const examTasks = (ex) => (ex ? TKDT.examParts(ex.style, ex.code).map((p) => EXAM_TASK[p]).filter(Boolean) : []);
  /* the notes of the exam weeks: theory and breaking, when the exam has them */
  function examNotes(ex) {
    if (!ex) return [];
    const parts = TKDT.examParts(ex.style, ex.code),
      de = S.profile.lang === "de",
      out = [];
    if (parts.some((p) => p === "ilon" || p === "theory"))
      out.push(de ? `Prüfung in ${ex.days} Tagen: Theorie wiederholen – Begriffe, Grundsätze und die Bedeutung der Formen stehen im Wissen.` : `Exam in ${ex.days} days: revise the theory – terms, tenets and the meaning of the forms are in the knowledge section.`);
    if (parts.some((p) => /^(kyokpa|break)/.test(p)))
      out.push(de ? "Bruchtest: Kraft und Treffgenauigkeit am Sack üben – volle Hüftdrehung, sauberes Ziel. Gebrochen wird nur im Verein unter Aufsicht." : "Breaking: train power and accuracy on the bag – full hip turn, a clean target. Breaking itself only in your club under supervision.");
    return out;
  }
  /* head-height kicks: they need warm hips, so never in the opening round(s) */
  const HIGHK = new Set(["roundh", "axe", "hookk", "brazil", "shook", "tornado", "jknee", "dblk", "jshook", "skroundh", "jround", "sideh", "incr", "outcr"]);
  const LOWER = {
    // (Teil 114)
    sideh: "side",
    incr: "round",
    outcr: "round",
    jround: "roundh",
    skroundh: "skround",
    roundh: "round",
    axe: "front",
    hookk: "round",
    brazil: "round",
    shook: "back",
    tornado: "round",
    dblk: "round",
    jback: "back",
    jshook: "back",
    jknee: "knee",
  };
  /* Partner rounds get a counter action by the partner now and then – an exception, more with a higher level
     (reactCount): before the combo (you defend, then your combo starts), in the middle of a longer combo
     (from Fortgeschritten) or after it (you defend).
     Attack → fitting defences, with the level from which each appears. Low kicks only in Kick Light and K1. */
  const DEFS = {
    cover: ["Doppeldeckung", "Double guard"],
    step: ["Rausgehen", "Step out"],
    parry: ["Parieren", "Parry"],
    // 28.11.2026: slipping goes outside – inside only with a counter over the punch at the same time
    slip: ["Slip nach außen", "Slip outside"],
    slipx: ["Slip nach außen, dabei Cross", "Slip outside with a cross"],
    slipin: ["Slip nach innen, dabei Haken über den Jab", "Slip inside with a hook over the jab"],
    duck: ["Abtauchen unter dem Haken", "Duck under the hook"],
    block: ["Aktiv blocken (in den Schlag lehnen)", "Active block (lean into it)"],
    deflect: ["Ableiten", "Deflect"],
    check: ["Checken (Schienbein-Block)", "Check (shin block)"],
    lift: ["Fuß anheben", "Lift the foot"],
    // Teil 87 (08.12.2026): turn the body away and roll the head with the cross over the lead shoulder, counter at once
    roll: ["Schulterrolle", "Shoulder roll"],
    // Teil 88 (08.12.2026, Urquidez und Wallace): stop the kick with the raised knee before it unfolds, lean back out of
    // range and answer with the kick, step forward and out at an angle (V-step to 11 or 1 o'clock)
    jam: ["Kick mit dem Knie stoppen", "Jam the kick with your knee"],
    lean: ["Zurücklehnen", "Lean back"],
    angle: ["Schräg ausweichen (V-Schritt)", "Angle off (V-step)"],
    // Teil 99: stop the attack with the lead side kick before it arrives (stop kick)
    stopk: ["Mit dem Sidekick vorne stoppen", "Stop it with the lead side kick"],
    // Teil 113: the cross into his low kick while he stands on one leg
    lcross: ["Cross in seinen Kick", "Cross into his kick"],
  };
  Object.assign(DEFS, TKDT.DEFS, ITFT.DEFS); // taekwondo defences (Zurückweichen, Ausweichen, Abblocken, Eindrehen)
  const COUNTER_ATT = {
    // 28.11.2026: no double guard – parry, slip (outside; inside or with a cross only together with the counter), duck,
    // footwork or an active block
    jab: { lvl: 0, d: [["parry", 0], ["step", 0], ["slip", 1], ["slipin", 2], ["angle", 1], ["lean", 2]] },
    cross: { lvl: 0, d: [["parry", 0], ["step", 0], ["slip", 1], ["slipx", 2], ["roll", 2], ["angle", 1], ["lean", 2]] },
    round: { lvl: 0, d: [["block", 0], ["step", 0], ["jam", 2]] },
    hook: { lvl: 1, d: [["duck", 1], ["block", 1]] },
    front: { lvl: 1, d: [["deflect", 1], ["step", 1], ["jam", 2]] },
    roundh: { lvl: 2, d: [["block", 2], ["step", 2], ["duck", 2]] },
    upper: { lvl: 1, d: [["parry", 1], ["step", 1]] },
    hookb: { lvl: 1, d: [["block", 1]] },
    crossb: { lvl: 1, d: [["block", 1], ["step", 1]] },
    side: { lvl: 1, d: [["deflect", 1], ["step", 1], ["jam", 2]] },
    lowk: { lvl: 0, low: true, d: [["check", 0], ["step", 0]] },
    // foot sweep (foot against foot, allowed in all WAKO disciplines): from Fortgeschritten, not with ankle limits
    sweep: { lvl: 1, sweep: true, d: [["lift", 1], ["step", 1]] },
    // K1 only: a knee to the body – blocked with the forearms or by stepping out
    knee: { lvl: 1, k1: true, d: [["block", 1], ["step", 1]] },
  };
  /* your own answer after a defence (the quick exchange): what fits best after each defence */
  const ANSWER = {
    parry: ["cross", "jab"],
    slip: ["hookb", "hook", "cross", "round"],
    slipx: ["hook", "hookb"],
    slipin: ["hook", "hookb", "upper"],
    duck: ["hook", "upper"],
    block: ["cross", "hook", "round"],
    check: ["lowk", "cross"],
    deflect: ["cross", "round"],
    step: ["jab", "front"],
    lift: ["round", "cross"],
    roll: ["cross", "jab"],
    // (Teil 88: after the jam the kick of the same leg or the cross; leaning back opens the defensive side kick under the
    // guard – boxing: the pull counter with the cross; out of the V-step the hook or the rear side)
    jam: ["round", "side", "cross"],
    lcross: ["hook", "lowk"],
    lean: ["side", "front", "cross"],
    angle: ["hook", "cross", "round"],
    // (Teil 99: the lead leg lands forward out of the stop kick – the rear side follows)
    stopk: ["cross", "roundh", "round"],
  };
  // low kicks: checked and stepped out half and half – alternating within a session, random start
  let lowTurn = 0;
  // the partner's attacks vary within a session: an attack already used comes again only when all were used
  const usedAtt = new Set();
  /* what may follow a defence (Betreiber 28.11.2026): the defence leaves the body turned or leaning – the next technique
     has to use that (orthodox, V = lead, H = rear; the partner's lead-side attacks land on A's rear side):
     - slip outside the cross (to the right): weight on the rear leg – lead body hook, lead hook or a rear kick; a cross
       only together with the slip (slipx); slip outside the jab: the rear hand (cross, rear uppercut); inside the jab
       only with a hook over the jab at the same time (slipin) – after both A's rear hand has fired: the lead side next;
     - active block: A leans into the strike – against the lead hook / body hook (rear side) → lead hooks or a rear kick,
       against the rear kick / body cross (lead side) → the rear hand or a rear kick;
     - parry: in place, anything; step out: only a reaching technique next; duck: hooks, uppercut or a cross;
     - check (lead leg up): cross, jab or a kick; deflect: cross, jab or a kick; lift the foot: a kick or the cross. */
  function followOk(x, t, side) {
    if (!t) return true;
    const has = (list) => list.some(([id, sd]) => id === t && (!sd || !side || sd === side));
    switch (x.d) {
      case "parry":
        return true;
      case "step":
        return (FT[t] || {}).r !== "C";
      case "slip":
        return x.a === "cross" ? has([["hook", "L"], ["hookb", "L"], ["round", "R"], ["roundh", "R"], ["lowk", "R"]]) : has([["cross"], ["crossb"], ["upper", "R"]]);
      case "slipx":
      case "slipin":
        return side === "L" || t === "jab" || t === "jabb";
      case "duck":
        return ["hook", "hookb", "upper", "cross", "crossb"].includes(t);
      case "block":
        if (x.a === "hook" || x.a === "hookb") return has([["hook", "L"], ["hookb", "L"], ["round", "R"], ["roundh", "R"], ["lowk", "R"]]);
        if (["round", "roundh", "crossb"].includes(x.a)) return has([["cross"], ["crossb"], ["upper", "R"], ["round", "R"], ["roundh", "R"], ["lowk", "R"]]);
        return true;
      case "check":
        return ["cross", "jab", "front", "round", "roundh", "lowk", "side"].includes(t);
      case "deflect":
        return ["cross", "crossb", "jab", "round", "roundh", "lowk"].includes(t);
      case "lift":
        return ["round", "roundh", "cross", "lowk"].includes(t);
      // (Teil 99: the stop kick lands the lead leg forward – the rear hand or the rear kick next)
      case "stopk":
        return has([["cross"], ["crossb"], ["round", "R"], ["roundh", "R"]]);
      // (Teil 113) the cross has fired into his kick: the lead hook or a low kick next
      case "lcross":
        return ["hook", "hookb", "lowk", "jab"].includes(t);
      case "jam":
        return ["round", "roundh", "side", "front", "cross", "jab", "lowk"].includes(t);
      case "lean":
        return ["side", "front", "cross", "jab", "round"].includes(t);
      case "angle":
        return ["hook", "hookb", "cross", "crossb", "round", "roundh", "lowk", "upper"].includes(t);
      default:
        return true;
    }
  }
  /* E35 (17.11.2026): with a counter focus (kickVsPunch / punchVsKick) the partner attacks with exactly what the focus
     counters, and you defend as the focus says – in every counter action and in the defence round of the Grundabdeckung;
     your quick answer stays in the focus too (punches against kicks, kicks against punches). */
  function partnerReact(c, theme = null, o = {}) {
    const p = S.profile,
      kid = ageGroup() === "kids",
      ka = kneeAnk(),
      box = isBox(),
      // (a mixed group: the partner never counters with a low kick)
      lowOk = (discOf() === "kl" || discOf() === "k1") && !ka && !kid && !grpLk(),
      lvl = techniqueLevel() || 0;
    const atts = Object.keys(COUNTER_ATT).filter((a) => {
      const x = COUNTER_ATT[a];
      if (box) return BOXT.BOX_ATT.has(a) && (kid ? a === "jab" || a === "cross" : lvl >= x.lvl);
      if (kid) return a === "jab" || a === "cross";
      if (x.low) return lowOk;
      // (Teil 108: the sweep is in RISKY – not with a knee limit either, like everywhere else)
      if (x.sweep) return lvl >= x.lvl && !kneeAnk();
      if (x.k1) return discOf() === "k1" && lvl >= x.lvl;
      return lvl >= x.lvl;
    });
    const focus = theme && theme.counters && theme.counters.length ? theme.counters.filter((x) => atts.includes(x.att) && !(ka && x.d === "check") && !(x.lvl && lvl < x.lvl)) : [];
    const pick = (low) => {
      if (focus.length) {
        let pool = low && focus.some((x) => x.att === "lowk") ? focus.filter((x) => x.att === "lowk") : focus;
        const fresh = pool.filter((x) => !usedAtt.has(x.att));
        pool = fresh.length ? fresh : pool;
        const x = pool[Math.floor(Math.random() * pool.length)];
        usedAtt.add(x.att);
        return { a: x.att, d: x.d };
      }
      // low kicks come often in Kick Light/K1 – they are what those disciplines add
      let pool = low && atts.includes("lowk") ? ["lowk"] : atts;
      if (pool.length > 1) {
        const fresh = pool.filter((x) => !usedAtt.has(x));
        pool = fresh.length ? fresh : pool;
      }
      const a = pool[Math.floor(Math.random() * pool.length)],
        ds = COUNTER_ATT[a].d.filter(([d, l]) => lvl >= l && !(kid && !["parry", "step", "block"].includes(d)) && !(ka && (d === "check" || d === "jam")));
      usedAtt.add(a);
      if (a === "lowk" && ds.length === 2) {
        const d = lowTurn % 2 ? "step" : "check";
        lowTurn = d === "check" ? 1 : 0;
        return { a, d };
      }
      return { a, d: (ds[Math.floor(Math.random() * ds.length)] || [KICKS.has(a) ? "block" : "parry"])[0] };
    };
    /* in the middle of the combo (28.11.2026): the partner's counter fits the distance A is at (after a hook or uppercut
       no kick to the head or push kick, after a push kick no hook), and A's defence fits how the combo goes on */
    const NEAR = new Set(["jab", "cross", "hook", "hookb", "crossb", "upper", "knee", "lowk"]),
      FAR = new Set(["jab", "cross", "front", "side", "round", "roundh", "lowk", "sweep", "crossb"]);
    const fitsAt = (prev) => {
      const R = (FT[prev] || {}).r || "M";
      return (a) => (R === "C" ? NEAR.has(a) : R === "L" ? FAR.has(a) : a !== "knee");
    };
    // the defences that may be chosen against an attack (level, children, knee/ankle limit)
    const defsOf = (a) => COUNTER_ATT[a].d.filter(([d, l]) => lvl >= l && !(kid && !["parry", "step", "block"].includes(d)) && !(ka && (d === "check" || d === "jam"))).map(([d]) => d);
    // the candidates at one cut: every attack/defence pair whose defence loads what A throws next
    const cands = (prev, next, side) => {
      const fits = prev ? fitsAt(prev) : () => true;
      if (focus.length) return focus.filter((x) => fits(x.att) && followOk({ a: x.att, d: x.d }, next, side)).map((x) => ({ a: x.att, d: x.d }));
      const out = [];
      for (const a of atts) if (fits(a)) for (const d of defsOf(a)) if (followOk({ a, d }, next, side)) out.push({ a, d });
      return out;
    };
    // one of them: a fresh attack first (no attack twice in a unit); low kicks half checked, half stepped out
    const choose = (list) => {
      const fresh = list.filter((x) => !usedAtt.has(x.a)),
        want = lowTurn % 2 ? "step" : "check";
      let pool = fresh.length ? fresh : list;
      // (a low kick whose turn of defence does not fit here: another attack when there is one)
      if (pool.some((x) => x.a !== "lowk") && !pool.some((x) => x.a === "lowk" && x.d === want)) pool = pool.filter((x) => x.a !== "lowk");
      const a = pool[Math.floor(Math.random() * pool.length)].a,
        ds = pool.filter((x) => x.a === a).map((x) => x.d);
      usedAtt.add(a);
      if (a === "lowk") {
        // (30.11.2026: the next low kick gets the other defence than this one, also when this one was forced)
        const d = ds.includes(want) ? want : ds[0];
        lowTurn = d === "check" ? 1 : 0;
        return { a, d };
      }
      return { a, d: ds[Math.floor(Math.random() * ds.length)] };
    };
    // the quick exchange: after the defence you answer right away (Fortgeschritten about half the time, Wettkampf mostly)
    const answer = (x) => {
      if (kid || Math.random() >= [0, 0.5, 0.85][lvl]) return x;
      const ok = (ANSWER[x.d] || []).filter(
        (t) =>
          followOk(x, t, oneSide(t)) &&
          !(focus.length && theme.tag === "hand" && KICKS.has(t)) &&
          !(focus.length && theme.tag === "kick" && !KICKS.has(t)) &&
          !(box && !BOXT.BOX_ATT.has(t)) &&
          !(t === "lowk" && !lowOk) &&
          !(t === "knee" && (discOf() !== "k1" || ka)) &&
          !((t === "upper" || t === "hookb") && lvl < 1),
      );
      return ok.length ? { ...x, c: ok[Math.floor(Math.random() * ok.length)] } : x;
    };
    // one counter action – at the start, in the middle or at the end (how many rounds get one: reactCount)
    const spots = ["pre", "post"],
      cuts = c ? c.map((x, i) => i).filter((i) => i >= 1 && i <= c.length - 2 && STRIKE.has(c[i - 1])) : [];
    if (!kid && lvl >= 1 && cuts.length) spots.push("mid");
    // theme blocks (Teil 43): the partner counters in the middle of the combo – A answers it, then goes on; a combo too
    // short for that gets it at the end
    const at = o.mid ? (cuts.length ? "mid" : "post") : spots[Math.floor(Math.random() * spots.length)],
      r = {};
    const sdC = c ? rawSides(c) : [],
      spent = (focus.length ? focus.map((x) => x.att) : atts).every((x) => usedAtt.has(x));
    let at2 = at;
    if (at === "mid") {
      // a cut where the partner has a fitting attack – a fresh one first
      const order = cuts.slice().sort(() => Math.random() - 0.5),
        lists = order.map((i) => ({ i, l: cands(c[i - 1], c[i], sdC[i]) })).filter((x) => x.l.length),
        hit = lists.find((x) => x.l.some((y) => !usedAtt.has(y.a))) || lists[0];
      // (30.11.2026: no fresh attack at any cut – at the end instead, where every attack fits; once every attack has
      // come, repeats are unavoidable anyway)
      if (hit && (spent || hit.l.some((y) => !usedAtt.has(y.a)))) r.mid = { at: hit.i, ...choose(hit.l) };
      else at2 = "post";
    }
    if (at2 === "pre") {
      const l = c ? cands(null, c[0], sdC[0]) : [];
      if (l.length && (spent || l.some((y) => !usedAtt.has(y.a)))) r.pre = choose(l);
      else if (!l.length && (!c || spent)) r.pre = pick(lowOk && Math.random() < 0.5);
      else at2 = "post";
    }
    if (at2 === "post") r.post = answer(pick(lowOk && Math.random() < 0.35));
    // Wettkampf: in some rounds the partner comes in twice – before your combo and again after it
    const dbl = discOf() === "fc" ? [0, 0.25, 0.6][lvl] : lvl >= 2 ? 0.4 : 0;
    // only with an attack not used yet in this unit – no partner attack twice (17.11.2026: with 6 rounds × 2 actions
    // there can be more spots than attacks)
    if (!o.mid && !kid && !r.post && Math.random() < dbl && (focus.length ? focus : atts.map((a) => ({ att: a }))).some((x) => !usedAtt.has(x.att))) r.post = answer(pick(lowOk && Math.random() < 0.35));
    return r;
  }
  /* how many partner rounds of one session get a counter action: Grundlage (and children) exactly 1,
     Fortgeschritten 2–4, Wettkampf 3–6 – never more than there are partner rounds */
  const REACT_N = [
    [1, 1],
    [2, 4],
    [3, 6],
  ];
  function reactCount(partnerRounds) {
    const lvl = ageGroup() === "kids" ? 0 : techniqueLevel() || 0,
      [lo, hi] = REACT_N[lvl] || REACT_N[0];
    // boxing: more evasion work with a real opponent action (docs/boxing-concept.md §3.1)
    return Math.min(lo + Math.floor(Math.random() * (hi - lo + 1)) + (isBox() && lvl > 0 ? 1 : 0), partnerRounds);
  }
  /* Partner rounds with a counter action: who does what, in order, as framed groups – A (attacker, light blue)
     and B (partner, yellow). Inside the frames the usual technique chips; a defence is a plain chip. */
  function reactHtml(it) {
    if (it.ang) return angHtml(it);
    let h = reactHtml0(it);
    if (it.lk && h) h += `<div class="last lkalt">${esc(t("grpLk"))}</div>`;
    if (it.spinOn && h) h += `<div class="last lkalt">${esc(t("spinOn"))}</div>`;
    if (it.crossOn && h) h += `<div class="last lkalt">${esc(t("crossOn"))}</div>`;
    if (it.hookOn && h) h += `<div class="last lkalt">${esc(t("hookOn"))}</div>`;
    if (it.jumpOn && h) h += `<div class="last lkalt">${esc(t("jumpOn"))}</div>`;
    // (Teil 105) the goal's touches: the other stance, power
    if (it.sw && h) h += `<div class="last lkalt">${esc(sfT().swOn)}</div>`;
    if (it.pw && h) h += `<div class="last lkalt">${esc(sfT().pwOn)}</div>`;
    if (it.mineLong && h) h += `<div class="last lkalt">${esc(t("mineLong"))}</div>`;
    return h;
  }
  // (Teil 93: evade and partner rounds can be tapped too – the animation shows the own combination)
  // the unit goes along (data-cbu: taekwondo with its style), so the sheet names the techniques as the unit does
  // (Teil 100: the defences and the partner's attacks of the round go along – the sheet explains them)
  const cbAttr = (c, ex) => {
    if (!c || !cbOk(c)) return "";
    const u = cbUnit(c),
      d = ex && ex.d && ex.d.length ? ` data-cbd="${esc(ex.d.join(","))}"` : "",
      a = ex && ex.a && ex.a.length ? ` data-cba="${esc(ex.a.join(","))}"` : "",
      tt = ex && ex.t && ex.t.length ? ` data-cbt="${esc(ex.t.join(","))}"` : "";
    // (Teil 111: reachable with the keyboard and named for screen readers – a tap opens the animation)
    return ` data-cb="${esc(c.join(","))}" data-cbu="${u.sport}${u.tstyle ? ":" + u.tstyle : ""}"${d}${a}${tt} role="button" tabindex="0" aria-label="${esc("Animation: " + c.map((x) => techNm(x)).join(", "))}"`;
  };
  function reactHtml0(it) {
    const R = it.react,
      c = it.combo;
    // boxing evasion round: the defence, then the counter – nothing is said about the opponent
    if (it.evade && c) {
      const sd0 = sides(c);
      return `<div class="combo pseq"${cbAttr(c, { d: [it.evade.d] })}><span class="dfn">${esc(DEFS[it.evade.d][S.profile.lang === "de" ? 0 : 1])}</span>${chipRun(c, sd0)}</div>`;
    }
    if (!R) return c ? comboHtml(c) : "";
    const sd = sides(c),
      lg = S.profile.lang === "de" ? 0 : 1,
      chips = (from, to) => chipRun(c, sd, from, to === undefined ? c.length : to),
      def = (x) => `<span class="dfn">${esc(DEFS[x.d][lg])}</span>`,
      att = (x) => techChip(x.a, oneSide(x.a)),
      grp = (who, inner) => `<span class="pg ${who}"><b class="pgw">${who.toUpperCase()}</b>${inner}</span>`;
    let g = [];
    if (R.pre) g = [grp("b", att(R.pre)), grp("a", def(R.pre) + chips(0))];
    else if (R.mid) g = [grp("a", chips(0, R.mid.at)), grp("b", att(R.mid)), grp("a", def(R.mid) + chips(R.mid.at))];
    else g = [grp("a", chips(0))];
    // a second partner action (Wettkampf) or the counter after the combo
    if (R.post) g.push(grp("b", att(R.post)), grp("a", def(R.post) + (R.post.c ? techChip(R.post.c, oneSide(R.post.c)) : "")));
    const acts = [R.pre, R.mid, R.post].filter(Boolean);
    return `<div class="combo pseq"${cbAttr(c, { d: acts.map((x) => x.d), a: acts.map((x) => x.a), t: acts.map((x) => x.c).filter(Boolean) })}>${g.join("")}</div>`;
  }
  const PARTNER_K = new Set(["partner", "pads", "counter"]);
  // Full Contact partner rounds: a short reminder to get straight back into the guard
  const guardCue = (it) =>
    PARTNER_K.has(it.k) ? (discOf() === "fc" ? t("fcGuard") : discOf() === "lc" ? t("lcControl") : "") : "";
  // round text; the heavy bag reads differently in Full Contact (impact) and Leichtkontakt (speed)
  /* taekwondo rounds carry sp: "t" and read their own texts */
  const rtOf = (it) => (it.sp === "t" && tkm().RT[it.k]) || RT[it.k];
  // (Teil 149) a range, evade, angle or footwork round at the bag says so first; the bag rounds of „more“/„all“ add the timing
  const roundDesc = (it, lg) => (it.atBag && t("bagAt")[it.k] ? t("bagAt")[it.k] + " " : "") + roundDesc0(it, lg) + (it.swing ? " " + t("bagSwing") : "");
  const roundDesc0 = (it, lg) => it.ang ? angDesc(it, lg) : (it.pow ? t("wtPow") + " " : "") + (it.dist ? distTxt(it, lg) + " " : "") + ((it.k === "bag" && it.sp !== "t" && t("bagDisc")[discOf()]) || (rtOf(it) || [])[lg + 2] || "");
  /* rough difficulty of a combo: length, kicks, head kicks and advanced techniques */
  const comboLevel = (c) =>
    c.length + 0.5 * c.filter((x) => KICKS.has(x)).length + c.filter((x) => HIGHK.has(x)).length + 1.5 * c.filter((x) => ADV.has(x)).length;
  /* Boxing technique/conditioning rounds: shadow, bag, partner drills plus a larger share of footwork rounds and
     evasion rounds (always an opponent action first, imagined or real – never a random defence) */
  /* taekwondo (WT): kicks released by level and grade (sports/taekwondo/techniques.js); a wrist or shoulder limit drops the
     punch; children up to 3 techniques; head-height kicks never in the opening rounds (noHead) */
  const ITF_SPECT = new Set(["ttdol", "ttyeop", "dwi", "dhu"]);
  /* active flexibility in the full range of motion (WT focus, 7b) */
  const ACTIVE_MOB = ["mob.kick_holds", "mob.slow_motion_kicks", "mob.controlled_leg_swings", "mob.active_leg_raises"];
  function tkdCombo(kind, noHead, theme) {
    return repCombo(kind, theme, () => tkdFlow(kind, noHead, theme), noHead);
  }
  /* taekwondo technique and conditioning rounds: shadow kicks, bag, pad drills, footwork and evade & counter rounds */
  function tkdRounds(type, n, loc, eq, easy, theme) {
    const p = S.profile,
      partner = eq.includes("partner"),
      ka = kneeAnk(),
      lvl = techniqueLevel() || 0,
      kid = ageGroup() === "kids",
      ctx = tkdCtx(),
      bag = eq.includes("bag") && loc !== "out" && !p.limits.includes("shoulder"),
      // 7f: WT from level 1 has more chain rounds (shadow, bag, pads) between footwork and evade & counter
      more = tkdUnitStyle() === "wt" && lvl >= 1 && !kid,
      cyc = partner
        ? more ? ["partner", "partner", "foot", "partner", "evade"] : ["partner", "foot", "partner", "evade"]
        : bag
          ? more ? ["shadow", "bag", "foot", "shadow", "evade", "bag"] : ["shadow", "foot", "bag", "evade"]
          : more ? ["shadow", "foot", "shadow", "evade"] : ["shadow", "foot", "evade"],
      kinds = [];
    for (let i = 0; i < n; i++) {
      let k = cyc[i % cyc.length];
      if (type === "C" && eq.includes("rope") && i === n - 1 && !ka) k = "rope";
      kinds.push(k);
    }
    focusKinds(kinds, theme, easy);
    angFromFoot(kinds, "t");
    // (Teil 149) the rounds at the bag
    const bagAt = bag && !partner ? bagKinds(kinds) : new Set();
    const usedAng = new Set();
    const M = tkm(),
      counters = M.COUNTER.filter((c) => c.lvl <= lvl && c.c.every((x) => M.allowed(x, ctx)) && (!kid || (M.KID_DEFS.has(c.d) && c.c.length <= 2)));
    const used = new Set(),
      warm = Math.max(1, easy);
    const out = kinds.map((k, i) => {
      const r = { kind: "round", k, sp: "t" };
      if (k === "angle") Object.assign(r, { ang: angPick(angPool("t"), usedAng) }, partner ? { pt: 1 } : {});
      if (k === "shadow" || k === "bag" || k === "partner") r.combo = tkdCombo(k === "partner" ? "pads" : k, i < warm, theme);
      if (k === "evade") {
        const fresh = counters.filter((c) => !used.has(c.d + c.att)),
          pickC = rnd(fresh.length ? fresh : counters.length ? counters : M.COUNTER.slice(0, 2));
        used.add(pickC.d + pickC.att);
        r.combo = pickC.c.slice();
        // 7f: WT from level 1 – after the counter a short chain follows now and then (trunk, at level 2 up to the head)
        if (more && Math.random() < 0.5) {
          const follow = lvl >= 2 && M.allowed("dolh", ctx) ? ["dol", "dolh"] : ["dol"];
          if (follow.every((x) => M.allowed(x, ctx)) && r.combo.length + follow.length <= 6) r.combo.push(...follow);
        }
        r.evade = { d: pickC.d };
      }
      return r;
    });
    // no combo twice in one session
    const seen = new Set();
    for (const r of out) {
      if (!r.combo || r.k === "evade") continue;
      // (Grundlagen festigen: the repetition is wanted)
      for (let t = 0; t < (wkOn() ? 0 : 6) && seen.has(r.combo.join()); t++) r.combo = tkdCombo(r.k === "partner" ? "pads" : r.k, out.indexOf(r) < warm, theme);
      seen.add(r.combo.join());
    }
    // partner rounds build up from short to long
    if (partner) {
      const pr = out.filter((r) => r.k === "partner" && r.combo),
        sorted = pr.map((r) => r.combo).sort((x, y) => x.length - y.length);
      pr.forEach((r, i) => (r.combo = sorted[i]));
    }
    // ease into it: the first round(s) at 70 %
    for (let i = 0; i < Math.min(easy, out.length - 1); i++) out[i].ease = 1;
    bagMark(out, bagAt);
    return out;
  }
  function boxRounds(type, n, loc, eq, theme, easy) {
    const p = S.profile,
      partner = eq.includes("partner"),
      ka = kneeAnk(),
      lvl = techniqueLevel() || 0,
      kid = ageGroup() === "kids",
      bag = eq.includes("bag") && loc !== "out" && !p.limits.includes("wrist") && !p.limits.includes("shoulder") && !elbLim(),
      cyc = partner ? ["partner", "foot", "partner", "evade"] : bag ? ["shadow", "foot", "bag", "evade"] : ["shadow", "foot", "evade"],
      kinds = [];
    for (let i = 0; i < n; i++) {
      let k = cyc[i % cyc.length];
      if (type === "C" && eq.includes("rope") && i === n - 1 && !ka) k = "rope";
      kinds.push(k);
    }
    focusKinds(kinds, theme, easy);
    angFromFoot(kinds, "b");
    // (Teil 149) the rounds at the bag
    const bagAt = bag && !partner ? bagKinds(kinds) : new Set();
    const usedAng = new Set();
    const counters0 = BOXT.BOX_COUNTER.filter((c) => c.lvl <= lvl && (!kid || ["parry", "step", "block"].includes(c.d)) && (!kid || c.c.length <= 2)),
      // (Teil 105) head movement: the defences that move the head first
      hmc = (sfBuild === "head" || sfBuild === "inf") ? counters0.filter((c) => SF_HEAD_D.has(c.d)) : [],
      counters = hmc.length ? hmc : counters0;
    const used = new Set();
    const out = kinds.map((k) => {
      const r = { kind: "round", k };
      if (k === "angle") Object.assign(r, { ang: angPick(angPool("b"), usedAng) }, partner ? { pt: 1 } : {});
      if (k === "shadow" || k === "bag" || k === "partner") r.combo = combo(k === "partner" ? "pads" : k, theme);
      if (k === "evade") {
        const fresh = counters.filter((c) => !used.has(c.d + c.att)),
          c = rnd(fresh.length ? fresh : counters);
        used.add(c.d + c.att);
        r.combo = c.c.slice();
        // only the defence is named, what the opponent does stays open (Betreiber, 03.11.2026)
        r.evade = { d: c.d };
      }
      return r;
    });
    // no combo twice in one session
    const seen = new Set();
    for (const r of out) {
      if (!r.combo || r.k === "evade") continue;
      for (let t = 0; t < (wkOn() ? 0 : 6) && seen.has(r.combo.join()); t++) r.combo = combo(r.k === "partner" ? "pads" : r.k, theme);
      seen.add(r.combo.join());
    }
    // every session has punches to the body
    const BODY = ["jabb", "crossb", "hookb"],
      withC = out.filter((r) => r.combo && r.k !== "evade" && r.k !== "bag");
    if (!out.some((r) => r.combo && r.combo.some((x) => BODY.includes(x)))) {
      const cand = withC.filter((r) => r.combo.includes("cross") || r.combo.includes("jab"));
      if (cand.length) {
        const r = rnd(cand),
          i = r.combo.lastIndexOf("cross") >= 0 ? r.combo.lastIndexOf("cross") : r.combo.indexOf("jab");
        r.combo[i] = r.combo[i] === "cross" ? "crossb" : "jabb";
      }
    }
    // partner rounds build up from easy to hard
    if (partner) {
      const pr = out.filter((r) => r.k === "partner" && r.combo),
        sorted = pr.map((r) => r.combo).sort((x, y) => x.length - y.length);
      pr.forEach((r, i) => (r.combo = sorted[i]));
    }
    // ease into it: the first round(s) at 70 %
    for (let i = 0; i < Math.min(easy, out.length - 1); i++) out[i].ease = 1;
    if (kid) for (const r of out) if (r.combo) while (r.combo.length > 3) r.combo.splice(1, 1);
    // real counter actions of the partner on some partner rounds (more with a higher level)
    if (partner) {
      const idx = out.map((r, i) => i).filter((i) => out[i].k === "partner" && out[i].combo),
        pool = idx.length > 1 ? idx.slice(1) : idx,
        want = theme && (theme.id === "def" || theme.counters) ? pool.length : reactCount(pool.length),
        order = pool.map((i) => ({ i, w: i + Math.random() * pool.length * 0.6 })).sort((a, b) => b.w - a.w);
      usedAtt.clear();
      order.slice(0, want).forEach(({ i }) => (out[i].react = partnerReact(out[i].combo, theme)));
    }
    bagMark(out, bagAt);
    return out;
  }
  function fightRounds(type, n, loc, eq, theme, easy = 1) {
    if (isBox()) return boxRounds(type, n, loc, eq, theme, easy);
    if (isTkd()) return tkdRounds(type, n, loc, eq, easy, theme);
    const p = S.profile,
      partner = eq.includes("partner"),
      ka = kneeAnk();
    const bag = eq.includes("bag") && loc !== "out",
      cyc = [];
    if (partner) {
      cyc.push("partner"); // every partner round is a Partnerdrill: a combo with or without a counter action
    } else {
      cyc.push("shadow");
      if (bag) cyc.push("bag");
    }
    const kinds = [];
    for (let i = 0; i < n; i++) {
      let k = cyc[i % cyc.length];
      if (type === "C" && eq.includes("rope") && i === n - 1 && !ka) k = "rope";
      kinds.push(k);
    }
    // broad focus: footwork rounds; evade & counter rounds solo (with a partner the partner's counter actions do it)
    if (theme && theme.kinds && !(partner && theme.kinds === "evade")) focusKinds(kinds, theme, easy);
    // (30.11.2026: no 6-kick round any more – Full Contact trains power and effect instead, see the tone of the unit)
    // Grundabdeckung (E10/E11/E17–E19, 17.11.2026): a range & exit round and a defence round in every technique unit
    const cover = coverSlots(kinds, type, theme, easy, partner);
    // Teil 104: angle work – footwork rounds of a focus carry it, otherwise one round of a technique unit from 5 rounds
    if (kinds.includes("foot")) angFromFoot(kinds, "k");
    // (not at Grundlagen festigen: there the unit keeps to its familiar combinations; angle work comes with the footwork focus)
    else if (type === "T" && n >= 5 && !repOn()) {
      const ai = angSlot(kinds, cover, easy);
      if (ai >= 0) kinds[ai] = "angle";
    }
    // (Teil 149) the rounds at the bag
    const bagAt = bag && !partner ? bagKinds(kinds) : new Set();
    if (bag && !partner && bagBuild === "all" && cover.dist > 0) bagAt.add(cover.dist);
    const usedAng = new Set();
    const lvlK = techniqueLevel() || 0,
      kbCounters = KB_COUNTER.filter((c) => c.lvl <= lvlK && !(c.low && (ka || !EXTRA[discOf()] || grpLk())) && !(ageGroup() === "kids" && (c.lvl > 0 || c.c.length > 2))),
      usedC = new Set();
    // my combos from club training: the first suitable round always, later ones now and then
    let mi = Math.floor(Math.random() * 8),
      gotMine = false;
    const out = kinds.map((k, ki) => {
      const r = { kind: "round", k };
      if (k === "angle") {
        Object.assign(r, { ang: angPick(angPool("k"), usedAng) }, partner ? { pt: 1 } : {});
        return r;
      }
      if (k === "evade") {
        const list0 = theme && theme.counters && theme.counters.length ? theme.counters : kbCounters,
          hm = (sfBuild === "head" || sfBuild === "inf") ? list0.filter((c) => SF_HEAD_D.has(c.d)) : [],
          list = hm.length ? hm : list0,
          fresh = list.filter((c) => !usedC.has(c.d + c.att)),
          c = rnd(fresh.length ? fresh : list);
        usedC.add(c.d + c.att);
        r.combo = c.c.slice();
        r.evade = { d: c.d };
      }
      if (["shadow", "bag", "pads", "counter", "partner"].includes(k)) {
        const kk = k === "bag" || k === "shadow" ? k : "pads",
          mine = myCombos(kk);
        if (mine.length && (!gotMine || Math.random() < 0.35)) {
          r.combo = mine[mi++ % mine.length].slice();
          r.mine = 1;
          gotMine = true;
        } else r.combo = combo(kk, theme);

      }
      // range & exit: its own round, or – with a partner – a partner round carrying entry and exit (pads or a target)
      if (k === "dist" || ki === cover.dist) Object.assign(r, distRound(theme));
      return r;
    });
    // no combo twice in one session (a repeat gets a fresh one, a few tries)
    const seen = new Set();
    for (const r of out) {
      if (!r.combo || r.mine || r.k === "sixkick" || r.k === "evade") continue;
      // range & exit: a fresh one (entry, combo, exit belong together)
      if (r.dist) {
        for (let t = 0; t < 6 && seen.has(r.combo.join()); t++) Object.assign(r, distRound(theme));
        seen.add(r.combo.join());
        continue;
      }
      r.combo = lcShort(r.combo);
      if (PARTNER_K.has(r.k)) r.combo = partnerClean(r.combo);
      for (let t = 0; t < (wkOn() ? 0 : 6) && seen.has(r.combo.join()); t++) {
        const kk = r.k === "bag" || r.k === "shadow" ? r.k : r.k === "dist" ? "shadow" : "pads",
          c = combo(kk, theme);
        r.combo = lcShort(PARTNER_K.has(r.k) ? partnerClean(c) : c);
      }
      seen.add(r.combo.join());
    }
    // Kick Light & K1: every session trains the discipline's own techniques
    // every kickboxing session contains high kicks; Kick Light low kicks; K1 low kicks and knees
    const withC = out.filter(
      (r) =>
        r.combo &&
        r.k !== "sixkick" &&
        r.k !== "evade" &&
        !r.mine &&
        !(r.k === "bag" && (ka || p.limits.includes("wrist") || p.limits.includes("shoulder") || elbLim())),
    );
    // (Teil 108: with a hip limit no head kick is needed)
    const need = hipLim() ? [] : ["roundh"];
    // K1 knees – except when the focus keeps it long against a smaller opponent (no close range, 17.11.2026)
    if (EXTRA[discOf()] && !ka) need.push(...(discOf() === "k1" && !(theme && theme.id === "shortOpp") ? ["lowk", "knee"] : ["lowk"]));
    need.forEach((tech, j) => {
      const cnt = out.filter((r) => r.combo && r.combo.includes(tech)).length,
        want = tech === "roundh" ? Math.max(1, Math.round(n / 4)) : 1;
      for (let m = cnt; m < want && withC.length; m++) {
        const free = withC.filter((x) => !x.combo.some((y) => need.includes(y))),
          pool = free.length ? free : withC.filter((x) => !x.combo.includes(tech));
        if (!pool.length) break;
        // the range & exit round takes it first: its combo is free-form, so the focus rounds keep their shape (17.11.2026)
        const dr = pool.find((x) => x.dist && !(x.dist.i === "low" && tech !== "lowk") && !(x.dist.i === "knee" && tech !== "knee"));
        if (dr) {
          dr.combo = flowCombo("shadow", theme, { must: tech });
          continue;
        }
        const r = pool[(j + m * 2 + 1) % pool.length],
          have = new Set(out.map((x) => x.combo && x.combo.join()));
        // a combo of the same kind that carries the technique, built by the movement rules (Teil 43)
        r.combo = flowCombo(r.k === "bag" || r.k === "shadow" ? r.k : "pads", theme, { must: tech, avoid: have });
      }
    });
    // every session has punches to the body: without one, a cross (or jab) of one combo goes to the body
    // Full Contact: at least two combos with a body shot (impact to the body counts there)
    const BODY = ["jabb", "crossb", "hookb"],
      bodyWant = discOf() === "fc" ? 2 : 1;
    for (let m = out.filter((r) => r.combo && r.combo.some((x) => BODY.includes(x))).length; m < bodyWant; m++) {
      const cand = withC.filter((r) => !r.combo.some((x) => BODY.includes(x)) && (r.combo.includes("cross") || r.combo.includes("jab")));
      if (cand.length) {
        const r = rnd(cand),
          i = r.combo.lastIndexOf("cross") >= 0 ? r.combo.lastIndexOf("cross") : r.combo.indexOf("jab");
        r.combo[i] = r.combo[i] === "cross" ? "crossb" : "jabb";
      } else {
        // 7g: only kick combos left (kick chains, 7f) – one of them opens with a cross to the body (not the 6-kick round, not my combos)
        const kc = withC.filter((r) => !r.combo.some((x) => BODY.includes(x)) && !r.six && !r.mine);
        // a new combo with a body shot, built by the movement rules (Teil 43)
        if (kc.length) {
          const r = rnd(kc),
            kk = r.k === "bag" || r.k === "shadow" ? r.k : "pads";
          r.combo = flowCombo(kk, theme, { must: "crossb" });
          if (!r.combo.some((x) => BODY.includes(x))) r.combo = flowCombo(kk, theme, { must: "jabb" });
        }
      }
    }
    // partner rounds: no defence without a reason in the own combo (my club combos stay as they are)
    if (partner) for (const r of out) if (PARTNER_K.has(r.k) && r.combo && !r.mine) r.combo = partnerClean(r.combo);
    // partner rounds build up from easy to hard: the combos of the partner rounds are re-ordered by difficulty
    if (partner) {
      const pr = out.filter((r) => PARTNER_K.has(r.k) && r.combo),
        sorted = pr.map((r) => ({ c: r.combo, m: r.mine })).sort((x, y) => comboLevel(x.c) - comboLevel(y.c));
      pr.forEach((r, i) => {
        r.combo = sorted[i].c;
        if (sorted[i].m) r.mine = 1;
        else delete r.mine;
      });
    }
    // ease into it: the first round (the first two in short sessions) at 70 % and with kicks to the body at most;
    // a head-kick combo there swaps places with a later round of the same kind, otherwise its kicks go to body height
    const isHigh = (r) => r.combo && r.combo.some((x) => HIGHK.has(x)),
      e = Math.min(easy, out.length - 1);
    for (let i = 0; i < e; i++) {
      const r = out[i];
      r.ease = 1;
      if (!isHigh(r)) continue;
      // partner sessions are ordered easy → hard: no swap there, the kicks just go to body height
      const j = partner ? -1 : out.findIndex((x, k) => k >= e && x.k === r.k && x.combo && !isHigh(x));
      if (j >= 0) {
        const o = out[j];
        [r.combo, o.combo] = [o.combo, r.combo];
        [r.mine, o.mine] = [o.mine, r.mine];
      } else r.combo = lowerFlow(r.combo, r.k, theme, r.mine);
    }
    // short on time (21.11.2026): no head kicks at all – every kick to body height, own combos too
    if (lowTime()) for (const r of out) if (r.combo) r.combo = lowerFlow(r.combo, r.k, theme, r.mine);
    // (safety net after all changes: still no body shot – a cross or jab of a combo goes to the body; same side,
    // same distance, so the movement stays right)
    // (30.11.2026: Full Contact two, as above – the easing of the first round can take one away again)
    for (let m = out.filter((r) => r.combo && r.combo.some((x) => BODY.includes(x))).length; m < bodyWant; m++) {
      const ok = (c) => c.includes("cross") || c.slice(0, -1).includes("jab"),
        r = out.find((x) => x.combo && !x.mine && !x.combo.some((y) => BODY.includes(y)) && ok(x.combo));
      if (r) {
        const i = r.combo.lastIndexOf("cross") >= 0 ? r.combo.lastIndexOf("cross") : r.combo.slice(0, -1).lastIndexOf("jab");
        r.combo = r.combo.map((x, k) => (k === i ? (x === "cross" ? "crossb" : "jabb") : x));
      }
    }
    // kids: at most 3 techniques (the opener and the finishing technique stay)
    if (ageGroup() === "kids")
      for (const r of out) if (r.combo && !r.mine) while (r.combo.length > 3) r.combo.splice(1, 1);
    // counter actions as an exception (reactCount), on the final combos; later rounds are preferred because a
    // counter action makes a round harder – the opening round never gets one when there is a choice
    if (partner) {
      const all = out.map((r, i) => i).filter((i) => PARTNER_K.has(out[i].k) && out[i].combo),
        // the opening round never gets one – the count is capped by the rounds after it (short sessions: fewer);
        // the range & exit round (Grundabdeckung) carries entry and exit instead of a counter action
        pool = (all.length > 1 ? all.slice(1) : all).filter((i) => !out[i].dist),
        want = theme && (theme.id === "def" || theme.counters) ? pool.length : reactCount(pool.length),
        order = pool.map((i) => ({ i, w: i + Math.random() * pool.length * 0.6 })).sort((a, b) => b.w - a.w);
      lowTurn = Math.random() < 0.5 ? 0 : 1;
      usedAtt.clear();
      order.slice(0, want).forEach(({ i }) => (out[i].react = partnerReact(out[i].combo, theme)));
      // the defence slot with a partner: a real attack → defence → counter, on top of the counter actions above
      if (cover.def != null && out[cover.def] && out[cover.def].combo && !out[cover.def].react) out[cover.def].react = partnerReact(out[cover.def].combo, theme);
      if (cover.def != null && out[cover.def]) out[cover.def].cover = "def";
    }
    bagMark(out, bagAt);
    return out;
  }
  /* Equipment that is relevant per session type – everything else the user selected is ignored */
  const EQ_FOR = {
    // (Teil 120: + a stable chair / the couch and small weights – only at home, see setupFields)
    T: ["partner", "group", "bag", "pads", "rope", "weights", "kb", "bb", "bands", "bar", "rings", "dips", "abwheel", "chair", "light", "table"],
    C: ["partner", "group", "bag", "pads", "rope", "weights", "kb", "bb", "bands", "bar", "rings", "dips", "abwheel", "chair", "light", "table"],
    P: ["partner", "group", "bag"],
    // (Teil 146: + a stable table for rows – at home only)
    // (Teil 146: + rings or a suspension trainer, dip bars or parallettes – anywhere; Teil 147: + the ab wheel)
    S: ["rope", "weights", "kb", "bb", "bands", "bar", "rings", "dips", "abwheel", "chair", "light", "table"],
    K: ["rope", "weights", "kb", "bands", "bar"],
    M: ["bands"],
  };
  /* A Zone 2–3 run replaces interval conditioning outdoors (not with knee/ankle limits) */
  const canRun = (type, loc) => type === "K" && loc === "out" && !kneeAnk();
  /* Kind of endurance of a conditioning unit (Betreiber 29.11.2026): basic endurance or intervals, the interval kind
     chosen or automatic. Protocols: 4×4 (VO2max) 4 min hard / 3 min easy; threshold 10 min brisk / 2 min easy; lactic
     30 s all-out / 3 min; alactic 8 s / 60 s; fight rounds = the round circuit as before. Automatic follows the phase
     (every other week the fight rounds). Protection: children no 4×4, threshold or lactic work (alactic instead), under 16
     no lactic work; no 4×4 or lactic work in a deload week, in the recovery phase, after a KO or the day after a hard
     entry (basic endurance instead), before the tournament (taper) alactic only. */
  const IVK = ["x4", "thr", "lac", "alac", "fight"];
  const IV_PROT = {
    // (Teil 148) wMin: the shortest part that still counts when a short unit has no room for two full ones
    x4: { w: () => 240, b: 180, n: [3, 4, 4], wMin: 180, rpe: ["7–8", 8] },
    thr: { w: (lv) => (lv === 0 ? 480 : 600), b: 120, n: [2, 3, 3], wMin: 300, rpe: ["6–7", 7] },
    lac: { w: () => 30, b: 180, n: [4, 5, 6], rpe: ["8–9", 9] },
    alac: { w: () => 8, b: 60, n: [10, 15, 20], min: 6, rpe: ["6–7", 7] },
    base: { w: () => 600, b: 60, rpe: ["3–4", 4] },
  };
  function enduPlan(type, opts, dateStr, ph, load, ko) {
    if (type !== "K" || lowTime()) return null;
    // (Teil 105) the basic endurance block: its endurance units are easy – unless an interval kind was chosen by hand
    const bb = blockInfo(dateStr);
    if (bb && bb.k === "base" && !(opts.end === "iv" && opts.ivk && opts.ivk !== "auto")) return { m: "base", k: "base", pick: "base", why: null, blk: bb.st };
    const m = opts.end === "base" ? "base" : "iv",
      pick = m === "iv" && (IVK.includes(opts.ivk) || opts.ivk === "auto") ? opts.ivk : "auto";
    if (m === "base") return { m, k: "base", pick: "base", why: null };
    let k = pick;
    // (Teil 145) Fitness & Figur: easy endurance first, then threshold, then 4×4 – the safety rules below still apply
    if (k === "auto" && bb && bb.k === "fit") k = ["base", "thr", "x4"][bb.st];
    if (k === "auto") {
      const odd = Math.floor((monday(parse(dateStr)) - new Date(2026, 0, 5)) / (7 * 864e5)) % 2 !== 0;
      k = ph.phase === "recover" ? "base" : ph.phase === "taper" ? "alac" : odd ? "fight" : ph.phase === "peak" ? "lac" : ph.phase === "base" ? "thr" : "x4";
      if (ageGroup() === "kids" && k !== "fight") k = odd || k === "base" ? "base" : "alac";
    }
    let why = null;
    const hardYday = S.log.some((e) => e.date === iso(addDays(parse(dateStr), -1)) && e.rpe >= 8);
    if (ageGroup() === "kids" && ["x4", "thr", "lac"].includes(k)) (k = "alac"), (why = "kid");
    else if (young() && k === "lac") (k = "alac"), (why = "young");
    if (["x4", "lac"].includes(k)) {
      if (ph.phase === "taper") (k = "alac"), (why = "taper");
      else if (load.deload) (k = "base"), (why = "deload");
      else if (ph.phase === "recover" || ko) (k = "base"), (why = "recover");
      else if (hardYday) (k = "base"), (why = "yday");
    }
    return { m: k === "base" ? "base" : "iv", k, pick, why: pick === "auto" ? null : why };
  }
  /* the modality of an interval or endurance block: what the place, the equipment and the limits allow */
  const IV_MOD = {
    // (Teil 99: the long-range shadow fight – Light and Full Contact only, okEx; in basic endurance one of the three parts)
    base: ["cond.iv_machine", "cond.iv_shadow_range", "cond.iv_run", "cond.iv_rope", "cond.iv_bag", "cond.iv_shadow"],
    x4: ["cond.iv_machine", "cond.iv_run", "cond.iv_rope", "cond.iv_bag", "cond.iv_shadow", "cond.iv_shadow_range"],
    thr: ["cond.iv_machine", "cond.iv_run", "cond.iv_rope", "cond.iv_bag", "cond.iv_shadow", "cond.iv_shadow_range"],
    lac: ["cond.iv_bike", "cond.iv_sprint", "cond.iv_bag_max", "cond.iv_shadow_max", "cond.iv_shadow"],
    alac: ["cond.iv_bike", "cond.iv_sprint", "cond.iv_shadow_max", "cond.iv_bag_max", "cond.iv_shadow"],
  };
  // a rebuilt unit keeps its chosen kind of endurance
  // (Teil 150) the choice of the bag rounds travels along when a unit is rebuilt
  const enduOpts = (s) => ({ ...(s && s.enduPick ? (s.enduPick === "base" ? { end: "base" } : { end: "iv", ivk: s.enduPick }) : {}), ...(s && s.bagm ? { bagm: s.bagm } : {}) });
  const ivMods = (k, loc, eq) => IV_MOD[k].filter((id) => okEx(EX[id], loc, eq) && !(loc === "studio" && id === "cond.iv_sprint"));
  /*
   * Hardening (Abhärtung) closes every session except mobility. p = with partner, b = on the bag, s = solo.
   * Always light and progressive; youth athletes get the gentle variants only.
   */
  const HARD = [
    /* Fist (fist: true) – one of these is in every hardening block. strike = hitting something; wr = loads the wrist */
    {
      id: "fGlove",
      h: { de: "{rx} kräftige Geraden mit voller Wucht und fest geschlossener Faust, Treffer mit den ersten beiden Knöcheln, Handgelenk gerade.", en: "{rx} hard straights with full impact and a tight fist, land with the first two knuckles, wrist straight." },
      fist: true,
      m: "b",
      strike: true,
      wr: true,
      de: [
        "Faust fest am Sack (Handschuhe)",
        "{rx} gerade Schläge mit fest geschlossener Faust, Treffer mit den ersten beiden Knöcheln, Handgelenk gerade.",
      ],
      en: [
        "Firm fist on the bag (gloves)",
        "{rx} straight punches with a tight fist, land with the first two knuckles, wrist straight.",
      ],
    },
    {
      id: "fWraps",
      h: { de: "Nur mit Bandagen, ohne Handschuhe: {rx} gerade Schläge mit 50–70 % Kraft. Sofort stoppen, wenn etwas schmerzt.", en: "Wraps only, no gloves: {rx} straight punches at 50–70 % power. Stop at once if anything hurts." },
      fist: true,
      m: "b",
      strike: true,
      wr: true,
      adult: true,
      de: [
        "Bandagen-Schläge am Sack",
        "Nur mit Bandagen, ohne Handschuhe: {rx} gerade Schläge mit 30–50 % Kraft. Sofort stoppen, wenn etwas schmerzt.",
      ],
      en: [
        "Wraps-only bag work",
        "Wraps only, no gloves: {rx} straight punches at 30–50 % power. Stop at once if anything hurts.",
      ],
    },
    {
      id: "fBare",
      h: { de: "Ohne Bandagen und Handschuhe: {rx} Geraden mit höchstens 50 % Kraft, nur auf den Sack. Steigerung über Wochen, nicht über Tage.", en: "No wraps, no gloves: {rx} straights at no more than 50 % power, bag only. Progress over weeks, not days." },
      fist: true,
      m: "b",
      strike: true,
      wr: true,
      adult: true,
      lvl: 1,
      de: [
        "Faust ohne Schutz am Sack",
        "Ohne Bandagen und Handschuhe: {rx} lockere Geraden mit höchstens 30 % Kraft, nur auf den weichen Sack. Steigerung über Wochen, nicht über Tage.",
      ],
      en: [
        "Bare fist on the bag",
        "No wraps, no gloves: {rx} light straights at no more than 30 % power, soft bag only. Progress over weeks, not days.",
      ],
    },
    {
      id: "fPads",
      h: { de: "Partner hält fest dagegen, {rx} harte Geraden mit fester Faust und geradem Handgelenk. Dann tauschen.", en: "Partner holds firm, {rx} hard straights with a tight fist and straight wrist. Then swap." },
      fist: true,
      m: "p",
      strike: true,
      wr: true,
      de: [
        "Faust fest an den Pratzen",
        "Partner hält ruhig, {rx} Geraden mit fester Faust und geradem Handgelenk – Fokus auf saubere Knöchelfläche. Dann tauschen.",
      ],
      en: [
        "Firm fist on the pads",
        "Partner holds steady, {rx} straights with a tight fist and straight wrist – focus on a clean knuckle surface. Then swap.",
      ],
    },
    {
      id: "fPush",
      h: { de: "Auf den ersten beiden Knöcheln auf festem Boden statt Matte. 3× 10–15 Wiederholungen, Handgelenk gerade.", en: "On the first two knuckles on a hard floor instead of a mat. 3× 10–15 reps, wrist straight." },
      fist: true,
      m: "s",
      wr: true,
      de: [
        "Faust-Liegestütze",
        "Auf den ersten beiden Knöcheln, zuerst auf weicher Matte. 3× 5–10 Wiederholungen, Handgelenk gerade.",
      ],
      en: ["Knuckle push-ups", "On the first two knuckles, on a soft mat at first. 3× 5–10 reps, wrist straight."],
    },
    {
      id: "fPlank",
      h: { de: "Liegestütz-Position auf den Fäusten auf festem Boden halten, {rx}, Handgelenke gerade.", en: "Hold the push-up position on your fists on a hard floor, {rx}, wrists straight." },
      fist: true,
      m: "s",
      wr: true,
      de: ["Faust-Stütz", "Liegestütz-Position auf den Fäusten halten, {rx}, Handgelenke gerade."],
      en: ["Fist plank", "Hold the push-up position on your fists, {rx}, wrists straight."],
    },
    {
      id: "fTap",
      h: { de: "Mit der Faust kräftig auf eine feste, dünn gepolsterte Fläche klopfen, {rx}.", en: "Tap a firm, thinly padded surface hard with your fist, {rx}." },
      fist: true,
      m: "s",
      strike: true,
      adult: true,
      de: [
        "Knöchel-Klopfen",
        "Mit der Faust leicht auf eine gepolsterte Fläche klopfen (Matte, gefalteter Teppich), {rx}.",
      ],
      en: ["Knuckle tapping", "Tap a padded surface lightly with your fist (mat, folded rug), {rx}."],
    },
    {
      id: "fWring",
      fist: true,
      m: "s",
      de: [
        "Handtuch auswringen",
        "Ein Handtuch kräftig in beide Richtungen auswringen, {rx} – stärkt Finger, Faustschluss und Handgelenk.",
      ],
      en: ["Towel wring", "Wring a towel hard in both directions, {rx} – strengthens fingers, grip and wrist."],
    },
    {
      id: "fFinger",
      fist: true,
      m: "s",
      de: [
        "Faustschluss-Kraft",
        "Faust {n}× langsam maximal fest schließen und {s} s halten, dann Finger weit spreizen. {r} Durchgänge.",
      ],
      en: [
        "Grip strength",
        "Close your fist as hard as you can {n}× slowly, hold {s} s, then spread your fingers wide. {r} rounds.",
      ],
    },
    {
      id: "abs",
      h: { de: "Partner schlägt mit Handschuhen Geraden und Körperhaken mit mittlerem Druck gegen Bauch und Seiten, du spannst an und atmest scharf aus. {rx}, dann tauschen. Den Druck über Wochen steigern.", en: "Partner throws straights and body hooks with gloves at medium pressure to your stomach and sides while you brace and exhale sharply. {rx}, then swap. Build pressure over weeks." },
      m: "p",
      de: [
        "Bauch-Abhärtung",
        "Partner tippt mit Handschuhen kontrolliert gegen den Bauch, du spannst an und atmest scharf aus. {rx}, Druck nur langsam steigern. Dann tauschen.",
      ],
      en: [
        "Ab conditioning",
        "Partner taps your stomach with gloves while you brace and exhale sharply. {rx}, build pressure slowly. Then swap.",
      ],
    },
    {
      id: "arms",
      h: { de: "Partner schlägt und tritt mittelhart auf deine Deckung, du blockst mit festen Unterarmen. {rx}, dann tauschen.", en: "Partner punches and kicks at medium power into your guard, you block with firm forearms. {rx}, then swap." },
      m: "p",
      lim: "s",
      de: [
        "Unterarm-Blocks",
        "Partner schlägt leicht auf deine Deckung, du blockst mit festen Unterarmen. {rx}, dann tauschen.",
      ],
      en: [
        "Forearm blocks",
        "Partner throws light shots at your guard, you block with firm forearms. {rx}, then swap.",
      ],
    },
    {
      id: "checks",
      h: { de: "Abwechselnd Low Kicks mit mittlerem Druck und Checks Schienbein gegen Schienbein, mit Schienbeinschonern. {rx}.", en: "Take turns throwing low kicks at medium pressure and checking shin to shin, with shin guards. {rx}." },
      m: "p",
      disc: ["kl", "k1"],
      risky: true,
      de: [
        "Schienbein-Checks",
        "Abwechselnd leichte Low Kicks und Checks Schienbein gegen Schienbein, mit Schienbeinschonern. {rx}.",
      ],
      en: ["Shin checks", "Take turns throwing light low kicks and checking shin to shin, with shin guards. {rx}."],
    },
    {
      id: "shinbag",
      risky: true, // Teil 95: kicks with impact – not with knee/ankle limits ("Kicks locker")
      h: { de: "Je Seite 30 Roundhouse-Kicks mit dem Schienbein mit kräftiger Wucht – nur so fest, wie es ohne Schmerz geht.", en: "30 roundhouse kicks per side with the shin and real impact – only as hard as you can without pain." },
      m: "b",
      adult: true,
      de: [
        "Schienbein am Sandsack",
        "Je Seite 20 Roundhouse-Kicks mit dem Schienbein, locker beginnen und nur langsam fester werden.",
      ],
      en: ["Shins on the bag", "20 roundhouse kicks per side with the shin, start easy and only slowly kick harder."],
    },
    {
      id: "bodybag",
      /* (Teil 137, Betreiber 22.12.2026: „Die Abhärtung Rumpf an den Sack und anspannen kannst du rausnehmen“) never
         planned any more – the trunk is trained with „Spannung & Ausatmen“ (or the partner ab drill); the entry stays so
         that older sessions and backups still show it */
      off: true,
      h: { de: "Den Sandsack kräftig anschwingen und den angespannten Rumpf dagegen nehmen, vorne und seitlich. {rx}.", en: "Swing the bag hard and take it on your braced core, front and sides. {rx}." },
      m: "b",
      de: [
        "Rumpf an den Sack",
        "Seitlich an den Sandsack lehnen und den Rumpf anspannen, während er zurückschwingt. {rx}.",
      ],
      en: ["Core against the bag", "Brace your side against the swinging bag as it comes back. {rx}."],
    },
    {
      id: "brace",
      h: { de: "Bauch fest anspannen, scharf ausatmen und dabei mit der eigenen Faust kräftig gegen den Bauch drücken. 3× 15 Wiederholungen.", en: "Brace hard, exhale sharply and press your own fist firmly into your stomach. 3× 15 reps." },
      m: "s",
      de: [
        "Spannung & Ausatmen",
        "Bauch fest anspannen und dabei kurz und scharf ausatmen, wie bei einem Treffer. 3× 10 Wiederholungen.",
      ],
      en: ["Brace & exhale", "Tighten your abs and exhale short and sharp, as if taking a hit. 3× 10 reps."],
    },
    {
      id: "shintap",
      h: { de: "Schienbeine mit der Faust kräftig abklopfen, von unten nach oben, {rx}.", en: "Tap your shins firmly with a fist, bottom to top, {rx}." },
      m: "s",
      de: [
        "Schienbeine abklopfen",
        "Mit der Faust oder flachen Hand die Schienbeine leicht abklopfen, {rx}.",
      ],
      en: ["Shin tapping", "Lightly tap your shins with a fist or flat hand, {rx}."],
    },
    {
      id: "neck",
      sk: "str.neck_iso_hold",
      h: { de: "Hand an Stirn, Hinterkopf und beide Kopfseiten legen, je Richtung {s} s gegeneinander drücken – kontrolliert und gleichmäßig, der Kopf bleibt in Position.", en: "Hand on forehead, back of head and each side of the head, press head and hand against each other for {s} s per direction – controlled and steady, the head stays in place." },
      m: "s",
      de: ["Isometrische Nackenkräftigung – Halteübung", "Hand an Stirn, Hinterkopf und beide Kopfseiten legen, je Richtung {s} s gegeneinander drücken – der Kopf bleibt in Position."],
      en: ["Isometric neck strengthening – hold", "Hand on forehead, back of head and each side of the head, press head and hand against each other for {s} s per direction – the head stays in place."],
    },
    /* taekwondo only (hardening of hand edge, fingertips and foot, docs/taekwondo-concept.md T10): gentle, never until it hurts */
    {
      id: "tkEdge",
      tkdOnly: true,
      m: "s",
      strike: true,
      adult: true,
      de: ["Handkante klopfen", "Mit der Handkante locker auf eine dick gepolsterte Fläche klopfen (Matte, gefaltetes Handtuch), von weich zu etwas fester – nie bis es schmerzt, {rx}."],
      en: ["Hand-edge tapping", "Tap a thickly padded surface (mat, folded towel) with the edge of your hand, from soft to a little firmer – never until it hurts, {rx}."],
    },
    {
      id: "tkTips",
      tkdOnly: true,
      m: "s",
      de: ["Fingerspitzen-Druck", "Die Fingerspitzen beider Hände gegeneinander pressen, kurz halten, locker lassen, {rx}."],
      en: ["Fingertip press", "Press the fingertips of both hands against each other, hold briefly, let go, {rx}."],
    },
    {
      id: "tkFoot",
      tkdOnly: true,
      m: "s",
      de: ["Fußballen und Spann abklopfen", "Fußballen, Spann und Außenkante des Fußes mit der Faust oder flachen Hand leicht abklopfen, {rx}."],
      en: ["Foot ball and instep tapping", "Lightly tap the ball, instep and outer edge of the foot with a fist or flat hand, {rx}."],
    },
    {
      id: "tkBall",
      tkdOnly: true,
      risky: true,
      m: "b",
      strike: true,
      adult: true,
      de: ["Fußballen am Sack", "Mit dem Fußballen locker und kontrolliert gegen den Sack treten (Frontkick), nicht durchziehen, {rx}."],
      en: ["Foot ball on the bag", "Kick the bag lightly and with control with the ball of the foot (front kick), do not follow through, {rx}."],
    },
    /* boxing only (block "Handgelenk & Griff", docs/boxing-concept.md §3.4) */
    {
      id: "wristCurl",
      boxOnly: true,
      m: "s",
      wr: true,
      de: ["Handgelenk beugen und strecken", "Mit leichter Kurzhantel oder Band: Unterarm aufliegend, Handgelenk langsam beugen und strecken, 2× 15 Wiederholungen je Hand."],
      en: ["Wrist curls and extensions", "With a light dumbbell or band: forearm supported, slowly bend and extend the wrist, 2× 15 reps per hand."],
    },
    {
      id: "fingerExt",
      boxOnly: true,
      m: "s",
      de: ["Fingerstrecken gegen Gummiband", "Gummiband um die Finger legen und die Finger gegen den Widerstand weit spreizen und langsam schließen, 2× 20 Wiederholungen."],
      en: ["Finger extensions against a band", "Put a rubber band around your fingers, spread them wide against the resistance and close slowly, 2× 20 reps."],
    },
  ];
  /* name and text of a hardening item; the harder full-contact dose when the item carries h */
  function hardTxt(id, h) {
    const hd = HARD.find((x) => x.id === id) || HARD[0],
      lg = S.profile.lang;
    const text = h && hd.h ? hd.h[lg] : hd[lg][1],
      rx = rxOf(id, h);
    // numbers of the text come from the prescription the timer runs (core/prescription.js)
    return [hd[lg][0], rx ? rxFill(text, rx, lg) : text];
  }
  /* Taekwondo: one hand area (fist, hand edge, fingers) and one leg area (shin, foot), alternating from session to session;
     children and youth only the gentle solo items, taper/recovery weeks without impact (docs/taekwondo-concept.md T10, T12, T13) */
  /* WT is fought in full contact with electronic scoring (PSS counts only hits with enough impact, docs/taekwondo-concept.md
     2.1): adults and youth from 16, from level 1, never in taper/recovery/deload weeks (soft) get impact rounds, trunk
     hardening and the harder hardening dose – like full contact in kickboxing (7e). Children and free sparring stay as they are. */
  const wtFull = (soft) => {
    const age = ageAt(today());
    return isTkd() && tkdUnitStyle() === "wt" && !soft && (techniqueLevel() || 0) >= 1 && age != null && age >= 16;
  };
  function tkdHardBlock(eq, loc, soft) {
    const p = S.profile,
      yg = young(),
      kid = ageGroup() === "kids",
      modes = ["s"];
    if (!soft && !kid) {
      if (eq.includes("partner")) modes.unshift("p");
      else if (eq.includes("bag") && loc !== "out") modes.unshift("b");
    }
    const ok = (x) => modes.includes(x.m) && !(x.risky && kneeAnk()) && !(x.adult && yg) && !(soft && x.strike) && !(x.wr && (p.limits.includes("wrist") || elbLim())) && (!x.lvl || techniqueLevel() >= x.lvl);
    const byId = (ids) => HARD.filter((x) => ids.includes(x.id) && ok(x));
    const hand = [byId(["fTap"]), byId(["tkEdge"]), byId(["tkTips", "fFinger", "fWring"])].filter((g) => g.length),
      leg = [byId(["shintap", "shinbag"]), byId(["tkFoot", "tkBall"])].filter((g) => g.length);
    // the areas alternate: a random area first, the group with the equipment at hand (m != "s") preferred inside it
    const pick = (groups) => {
      const g = rnd(groups) || [],
        eqPref = g.filter((x) => x.m !== "s");
      return rnd(eqPref.length ? eqPref : g);
    };
    let a = pick(hand);
    const b = pick(leg),
      full = wtFull(soft);
    // WT full contact: every second session the trunk instead of the hand area – brace & exhale (the partner ab drill
    // speaks of gloves and body hooks, which WT does not have; Teil 137: no core against the bag any more)
    if (full && !p.limits.length && Math.random() < 0.5) a = HARD.find((x) => x.id === "brace");
    return { key: "hard", min: 6, items: [a, b].filter(Boolean).map((x) => (full && x.h ? { kind: "hard", id: x.id, h: 1 } : { kind: "hard", id: x.id })) };
  }
  /* Boxing: no hardening with hits, a fixed 6-minute block for wrists and grip instead (docs/boxing-concept.md §3.4).
     Towel and grip every time; the rest by age, level, limits and equipment; taper/recovery weeks: only the gentle ones. */
  function wristBlock(eq, soft, blocks = [], loc = "gym") {
    const p = S.profile,
      kid = ageGroup() === "kids",
      yg = young(),
      // (Teil 108: the elbow too – fist planks and push-ups, wrist curls load it)
      lim = p.limits.includes("wrist") || elbLim(),
      base = ["fWring", "fFinger"],
      more = [];
    if (!soft && !kid) {
      if (!lim) more.push("fPlank");
      if (!lim && techniqueLevel() >= 1 && !yg) more.push("fPush");
      if (!lim && eq.some((q) => ["weights", "kb", "bands"].includes(q))) more.push("wristCurl");
      if (eq.includes("bands")) more.push("fingerExt");
    }
    // the neck hold is dropped when the session already has it (strength block)
    if (!kid && !blocks.some((b) => b.items.some((it) => it.id === "str.neck_iso_hold"))) more.push("neck");
    // toughness (7b B7): from level 1, from 16 years, without limits and not in taper/recovery weeks the second half is body
    // conditioning – with a partner the ab conditioning, otherwise brace & exhale (Teil 137: no core against the bag)
    const age = ageAt(today());
    if (!soft && !kid && techniqueLevel() >= 1 && age != null && age >= 16 && !p.limits.length) {
      const body = eq.includes("partner") ? "abs" : "brace";
      return { key: "wrist", lbl: "tough", min: 6, items: [...base, body].map((id) => ({ kind: "hard", id })) };
    }
    const pick = shuffle(more).slice(0, kid ? 0 : 1);
    return { key: "wrist", min: 6, items: [...base, ...pick].map((id) => ({ kind: "hard", id })) };
  }
  function hardBlock(eq, loc, soft, blocks = []) {
    if (isBox()) return wristBlock(eq, soft, blocks, loc);
    if (isTkd()) return tkdHardBlock(eq, loc, soft);
    const p = S.profile,
      // harder only for full-contact adults and never in taper/recovery weeks (soft)
      full = (discOf() === "fc" || discOf() === "k1") && !young() && !soft,
      ka = kneeAnk(),
      modes = ["s"];
    // taper and recovery weeks: solo work without impact only
    if (!soft && eq.includes("partner")) modes.unshift("p");
    else if (!soft && eq.includes("bag") && loc !== "out") modes.unshift("b");
    const ok = HARD.filter(
      (x) =>
        modes.includes(x.m) &&
        (!x.disc || x.disc.includes(discOf())) &&
        !x.boxOnly &&
        !x.tkdOnly &&
        !(x.risky && ka) &&
        !(x.lim && p.limits.includes("shoulder")) &&
        !(x.adult && young()) &&
        !(soft && x.strike),
    );
    // the fist is always covered (with the equipment at hand first), plus one other body area
    const fists = ok.filter((x) => x.fist && (!x.lvl || techniqueLevel() >= x.lvl) && !(x.wr && (p.limits.includes("wrist") || elbLim()))),
      fistPick = shuffle(fists.filter((x) => x.m !== "s"))[0] || shuffle(fists)[0];
    const others = ok.filter((x) => !x.fist),
      // full contact (FC, K1): the area the discipline takes the hits on comes first – body in FC, shins in K1
      focusArea = full ? (discOf() === "k1" ? ["checks", "shinbag", "shintap"] : ["abs", "bodybag", "brace"]) : [], // (bodybag stays here for the draw – replaced below)
      pref = others.filter((x) => focusArea.includes(x.id)),
      other0 =
        shuffle(pref.filter((x) => x.m !== "s"))[0] ||
        shuffle(others.filter((x) => x.m !== "s"))[0] ||
        shuffle(pref)[0] ||
        shuffle(others)[0],
      // (Teil 137) a retired exercise (the core against the bag) is replaced by brace & exhale – after the draw, so the
      // rest of the unit stays exactly as it was
      other = other0 && other0.off ? HARD.find((x) => x.id === "brace") : other0;
    // same length, harder: full-contact adults get the harder dose (h) where an exercise has one
    return {
      key: "hard",
      min: 6,
      items: [fistPick, other].filter(Boolean).map((x) => (full && x.h ? { kind: "hard", id: x.id, h: 1 } : { kind: "hard", id: x.id })),
    };
  }
  /* Sport of the main setting and the choice offered per unit (only finished sports are visible) */
  const mainSport = () => S.profile.sport || "kickboxing";
  /* preview = also the sports in development (labelled); the main sport in the profile never offers them */
  const sportChoices = (preview = false) => [...visibleSports(), ...(preview ? previewSports() : [])].map((x) => x.id);
  /* the preview is marked inside the session (note with rules link), not in the label of the choice */
  const sportLabel = (k) => t("sportNames")[k] || k;
  function sportRow(attr, cur) {
    return `<div class="field"><span class="lab">${t("sportL")}</span><div class="seg">${sportChoices(true)
      .map((k) => `<button type="button" ${attr}="${k}" aria-pressed="${(cur || mainSport()) === k}">${sportLabel(k)}</button>`)
      .join("")}</div></div>`;
  }
  /* A built session carries its sport (default: main sport) and a stable id that links it to its log entry */
  // (Teil 120) exercises with jumps or landings (rope, hops, jumps, burpees)
  const HOME_JUMP = /^plyo\.|jump|rope|skater|burpee|pogo|hop|bounce/;
  function buildSession(dateStr, type, loc, eqIn, opts = {}) {
    buildSport = opts.sport || mainSport();
    buildDate = dateStr; // Federn & Antritt: the deload week of this date lowers the limits
    buildDisc = buildSport === "kickboxing" ? opts.disc || null : null;
    unitStyle = buildSport === "taekwondo" ? opts.tstyle || null : null;
    buildGrp = (eqIn || []).includes("group") && (eqIn || []).includes("partner") && !lowTime() && !koLock(dateStr);
    sfBuild = null;
    fdBuild = null;
    bagBuild = (type === "T" || type === "C") && (eqIn || []).includes("bag") && !(eqIn || []).includes("partner") ? bagModeOf(loc, opts.bagm) : "mix";
    let s;
    try {
      s = buildSessionCore(dateStr, type, loc, eqIn, opts);
      // (Teil 149) the choice of the bag rounds travels with the unit (only when it is not the usual mix)
      if (bagBuild !== "mix" && s.blocks.some((b) => b.rounds && b.items.some((it) => it.swing))) s.bagm = bagBuild;
      // (Teil 140) the fighter focus: the marks of the turn, one exercise of his, a focus point in the preparation
      if (fdBuild) Object.assign(s, fdBuild);
      // (Teil 141) his athletic profile: one exercise in the unit of its kind
      fdTilt(s, loc, s.eq || eqIn || [], dateStr);
      fdSwapEx(s, loc, s.eq || eqIn || [], dateStr);
      // (Teil 120) at home or in the garage the floor is often hard – with jumps in the unit, a mat goes underneath
      if (loc === "home" && s.blocks.some((b) => b.items.some((it) => it.id && EX[it.id] && HOME_JUMP.test(EX[it.id].key)))) (s.notes = s.notes || []).push(t("matNote"));
      // (Teil 105) the unit carries the chosen goal: marked (for the two-of-three turn), its touches on the rounds
      if (sfBuild) {
        s.sfoc = sfBuild;
        const solo = s.blocks.flatMap((b) => (b.rounds ? b.items : [])).filter((it) => it.kind === "round" && Array.isArray(it.combo) && ["shadow", "bag"].includes(it.k) && !it.ease && !it.mine);
        // the other stance: every second solo round
        if (sfBuild === "weak") solo.forEach((it, i) => i % 2 === 0 && (it.sw = 1));
        // power rounds: the bag rounds, without a bag every second shadow round
        if (sfBuild === "power") {
          const bag = solo.filter((it) => it.k === "bag");
          (bag.length ? bag : solo.filter((it, i) => i % 2 === 0)).forEach((it) => (it.pw = 1));
        }
      }
      // a spinning kick out of the turn of a rear head kick: the small step when the kicking leg comes back (30.11.2026)
      if (buildSport === "kickboxing")
        s.blocks.forEach((b) => b.items.forEach((it) => {
          if (!Array.isArray(it.combo)) return;
          const sd = rawSides(it.combo);
          const after = (set) => it.combo.some((x, i) => i > 0 && set.includes(x) && ["roundh", "brazil", "jround"].includes(it.combo[i - 1]) && sd[i - 1] === "R");
          if (after(["back", "shook", "jback", "jshook", "tornado"])) it.spinOn = 1;
          // the cross after it: its swing comes from pulling the kicking leg back
          if (after(["cross", "crossb"])) it.crossOn = 1;
          // (Teil 102) the lead hook kick after it: the kicking leg comes back first
          if (after(["hookk"])) it.hookOn = 1;
          // (Teil 103) the switch jump out of the lead roundhouse
          if (it.combo.some((x, i) => (x === "jround" || x === "jfront") && ["round", "skround", "roundh", "front"].includes(it.combo[i - 1]))) it.jumpOn = 1;
        }));
      // Light and Full Contact feel different (30.11.2026): every combo item carries the tone of the discipline –
      // Light Contact control and points, Full Contact power and effect
      if (buildSport === "kickboxing" && (discOf() === "lc" || discOf() === "fc"))
        s.blocks.forEach((b) => b.items.forEach((it) => Array.isArray(it.combo) && it.kind === "round" && (it.tone = discOf())));
      // a mixed group: every item with a low kick shows its stand-in
      if (grpLk()) {
        s.grp = 1;
        s.blocks.forEach((b) => b.items.forEach((it) => Array.isArray(it.combo) && (it.combo.includes("lowk") || (it.react && it.react.post && it.react.post.c === "lowk")) && (it.lk = 1)));
      } else if (buildGrp) s.grp = 1;
      addPrep(s); // preparation for the focus at the end of the warm-up (17.11.2026)
      fdPrep(s, dateStr);
      // short on time: no head kick anywhere – a safety net behind the round builders (also own combos, preparation)
      if (lowTime()) {
        const TKD_LOW = { dolh: "dol", nae: "ap", dhu: "dwi" };
        s.blocks.forEach((b) => b.items.forEach((it) => ["combo", "chain"].forEach((f) => Array.isArray(it[f]) && (it[f] = it[f].map((x) => LOWER[x] || TKD_LOW[x] || x)))));
      }
      // (Teil 108) a hip limit: the same safety net – no head, spinning or jumping kick anywhere (also own combos)
      if (hipLim())
        s.blocks.forEach((b) => b.items.forEach((it) => ["combo", "chain"].forEach((f) => Array.isArray(it[f]) && (it[f] = it[f].map((x) => (buildSport === "taekwondo" ? TKD_HIP[x] : LOWER[x] || HIP_LOW[x]) || x)))));
      // an own club combination longer than the level stays as entered – it is marked (Betreiber 01.12.2026)
      {
        const sp = techSpec();
        s.blocks.forEach((b) => b.items.forEach((it) => {
          if (it.mine && Array.isArray(it.combo) && actN(it.combo) > (it.pb ? sp.big[1] : sp.len[1])) it.mineLong = 1;
        }));
      }
      s.techniqueLevel = techniqueLevel();
      s.fitnessLevel = fitnessLevel();
      s.blocks.forEach(b => { b.fitnessLevel = s.fitnessLevel; });
    } finally {
      repPool = null;
      bagBuild = "mix";
      sfBuild = null;
      fdBuild = null;
      buildSport = null;
      buildDisc = null;
      unitStyle = null;
      buildGrp = false;
    }
    fitRounds(s);
    s.sport = opts.sport || mainSport();
    // boxing opening rounds name no kicks (7b B3): every easy round of a boxing unit gets the boxing text
    if (s.sport === "boxing") s.blocks.forEach((b) => b.rounds && b.items.forEach((it) => it.ease && (it.box = 1)));
    // a unit of another style/discipline than the profile keeps it (taekwondo: WT or ITF-D, kickboxing: discipline)
    if (s.sport === "taekwondo") s.tstyle = opts.tstyle || tkdStyle();
    if (s.sport === "kickboxing" && opts.disc && opts.disc !== S.profile.disc) s.disc = opts.disc;
    unitStyle = null;
    // automatic load distribution: the role it was built with (a changed role rebuilds a not begun unit, loadRefresh)
    const lr = s.type !== "M" ? loadRole(dateStr) : null;
    if (lr) s.ld = ldSig(lr);
    s.id = s.id || "s" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    return s;
  }
  /* (Teil 148, Betreiber 25.12.2026: „Rechne mal die Zeiteinteilung der Runden zusammen“) the minutes of a round block
     are what its rounds and pauses take. What is left of its time budget – the remainder of the round length, fewer
     rounds in a deload, taper or recovery week or with a low form – first makes the pauses longer, up to 2:00 (operator's
     choice 26.12.2026: „Längere Pausen, Rest ins Cool-down“), then goes to the cool-down: no load is added, the unit keeps
     its minutes. Not longer: the pauses of a fixed interval protocol, of the official competition format and of the
     density progression (DENS_BLK – a denser block ends earlier on purpose). Up to a minute stays with the block. */
  const DENS_BLK = new WeakSet();
  function roundsSec(b) {
    const w = b.w || (b.items.some((i) => i.k !== "ex") ? 180 : 120),
      r = b.b || 60;
    return b.items.reduce((n, it) => n + (it.w || w), 0) + Math.max(0, b.items.length - 1) * r;
  }
  function fitRounds(s) {
    const cool = s.blocks.find((b) => b.key === "cool");
    s.blocks.forEach((b) => {
      if (!b.rounds || !b.items.length || !b.min) return;
      let spare = b.min - Math.ceil(roundsSec(b) / 60 - 0.25);
      const to = cool || s.blocks.filter((x) => x !== b && !x.rounds).pop();
      if (spare < 2 || !to) return;
      const n = b.items.length,
        r = b.b || 60;
      if (n >= 2 && r < 120 && !b.ivx && !DENS_BLK.has(b) && !b.items.some((it) => it.pace)) {
        const r2 = Math.min(120, Math.floor((r + ((spare - 1) * 60) / (n - 1)) / 5) * 5);
        if (r2 > r) {
          b.b = r2;
          spare = b.min - Math.ceil(roundsSec(b) / 60 - 0.25);
          if (spare < 2) return;
        }
      }
      b.min -= spare;
      to.min += spare;
    });
  }
  function buildSessionCore(dateStr, type, loc, eqIn, opts = {}) {
    loadCache = {};
    repPool = { by: {} }; // Grundlagen festigen: every unit starts its own pool (filled from the week, 01.12.2026)
    // short on time (21.11.2026): body weight only – a bag or a pull-up bar if chosen, nothing else, no partner anywhere;
    // sparring needs a partner, so it becomes technique; the fitness gym brings no machines along
    // (Teil 129) Form halten builds the short-on-time units: what keeps the most in a short time
    const low = lowTime() || !!keepOn(dateStr);
    if (low && type === "P") type = "T";
    if (low && loc === "studio") loc = "gym";
    // the fitness gym only exists for strength and conditioning; it brings its standard equipment along
    if (loc === "studio" && type !== "S" && type !== "K") loc = "gym";
    const studio = loc === "studio",
      run = !!opts.run && canRun(type, loc);
    let eq = studio ? ["weights", "kb", "bb", "bar", "studio"] : eqIn.filter((x) => EQ_FOR[type].includes(x));
    // equipment that was brought along gets used first (in the gym: the machines)
    // in the fitness gym a machine (only "studio") comes before the barbell ("studio|bb") and the rest (E62)
    const machines = studio
      ? (e) => (e.eq === "studio" ? 3 : e.eq.includes("studio") ? 2 : e.eq ? 1 : 0)
      : // (Teil 144) an exercise that needs two of the things brought along (band and chair) comes before one that needs one
        (e) => (e.eq && eqFits(e.eq, eq) ? (e.eq.includes("+") ? 2 : 1) : 0);
    // after a KO: no sparring and no partner contact – solo work only
    const ko = koLock(dateStr),
      ramp = rampOn(dateStr);
    if (ko && type === "P") type = "T";
    if (ko) eq = eq.filter((x) => x !== "partner" && x !== "pads" && x !== "group");
    if (low) eq = eq.filter((x) => x === "bag" || x === "bar");
    const p = S.profile,
      D = Math.min(opts.min || sessMin(type, dateStr), type === "M" ? 45 : 240),
      used = new Set(),
      blocks = [],
      notes = [];
    const load = weekLoad(dateStr),
      ph = phaseInfo(dateStr),
      prep = isPrep(ph),
      soft = ph.phase === "taper" || ph.phase === "recover" || ko,
      taper = ph.phase === "taper",
      masters = ageGroup() === "masters",
      fasting = ramadanOn(dateStr),
      mood = weekMood(dateStr),
      form = formOn(dateStr),
      work = S.profile.work || "";
    // round length and break: the tournament bout format during preparation, otherwise training defaults
    const box = isBox(),
      bf = box ? boxStandard(ageAt(parse(dateStr))) : null,
      fmtR = prep ? ph.format : null,
      kAge = kidAge(),
      fightW = fmtR ? fmtR.w : box ? bf.w : kAge != null ? (kAge <= 9 ? 60 : 90) : 180,
      condW = fmtR ? fmtR.w : kAge != null ? (kAge <= 9 ? 45 : 60) : 120,
      restB = fmtR ? fmtR.b : 60;
    const roundsFor = (min, len = 3) => {
      let n = Math.max(2, Math.floor(min / len));
      if (masters) n = Math.max(2, n - 1);
      if (taper) n = Math.max(2, Math.round(n * 0.5));
      if (ph.phase === "recover") n = Math.max(2, Math.round(n * 0.6));
      if (load.deload) n = Math.max(2, Math.round(n * 0.7));
      if (ramp) n = Math.max(2, Math.round(n * ramp.f));
      if (prep && fitnessLevel() === 0) n = Math.max(2, Math.round(n * 0.8));
      if (fasting) n = Math.max(2, Math.round(n * 0.8));
      if (mood === "hard") n = Math.max(2, Math.round(n * 0.8));
      if (mood === "easy") n += 1;
      if (form < 2) n = Math.max(2, Math.round(n * (form === 0 ? 0.7 : 0.85)));
      return n;
    };
    const rpe = rpeRange(type, dateStr);
    // conditioning: basic endurance or the interval kind (29.11.2026); the stand-in is explained
    const endu = enduPlan(type, opts, dateStr, ph, load, ko),
      enduF = endu ? { endu: endu.k, enduPick: endu.pick } : {};
    let rpeOv = null;
    if (endu && endu.why) notes.push(t("enduWhy")(t("ivk")[endu.pick], t("ivk")[endu.k], endu.why));
    buildLight = type === "M" ? [] : lightRegions({ log: S.log, date: dateStr });
    if (buildLight.length) notes.push(t("lightNote")(buildLight, lightInfo(dateStr).club));
    if (fasting) notes.push(t("fast").note);
    {
      const N = t("life").notes;
      if (type !== "M") {
        if (mood === "hard") notes.push(N.hard);
        if (mood === "easy") notes.push(N.easy);
        if (form < 2) notes.push(form === 0 ? N.formLow : N.formMid);
      }
      if (lowTime()) notes.push(N.low);
      if (keepOn(dateStr) && type !== "M") notes.push(keepNote(dateStr));
      if (work === "sit" && type !== "M") notes.push(N.sit);
      if (work === "phys" && (type === "S" || type === "K")) notes.push(N.phys);
    }
    // focus block: adapts round lengths, exercise choice and sets; tournament phases switch it off (see blockInfo)
    const bi = blockInfo(dateStr),
      bk = bi && bi.k,
      blk = bi ? { k: bi.k, wk: bi.wk } : null,
      byName = (list, base) => (e) => (list.includes(e.key) ? 3 : 0) + (base ? base(e) : 0);
    blkBuild = bk || null;
    if (bi) notes.push(t("blk").note[bi.k][bi.st]);
    const lrole = type !== "M" ? loadRole(dateStr) : null;
    if (lrole) notes.push(t("loadDist").note[lrole.role]);
    if (lrole && lrole.why) notes.push(t("loadDist").note[lrole.why]);
    if (type === "M" && kickMobOn()) {
      const warm = 8,
        cool = 3,
        flow = D - warm - cool,
        fits = (id) => !!EX[id] && okEx(EX[id], loc, eq) && !used.has(EX[id].id),
        take = (id) => (used.add(EX[id].id), { kind: "ex", id: EX[id].id }),
        // the holds of the first phase take less time than the rounds of lifting and kicking (the doses decide the minutes)
        share = [0.25, 0.35, 0.4];
      // resistance bands that were brought along are used (6b): band activation opens the warm-up
      blocks.push({ key: "warm", min: warm, items: [...(eq.includes("bands") && fits("warm.band_activation") ? ["warm.band_activation"] : []), ...KICK_MOB_WARM.filter(fits)].map(take) });
      // with limits (knee, ankle) a phase keeps its place with gentle stand-ins; a phase without any fitting exercise
      // (the kicks with a knee limit) drops out – its exercises are then simply shorter in total, nothing is stretched to
      // fill the time (the planned length stays the setting of the unit)
      KICK_MOB.forEach(([lbl, ids], i) => {
        const min = Math.max(4, Math.round(flow * share[i])),
          n = Math.max(2, Math.min(ids.length, Math.round(min / 3.5))),
          pick = ids.filter(fits).slice(0, n);
        for (const id of KICK_MOB_ALT[lbl]) if (pick.length < n && fits(id) && !pick.includes(id)) pick.push(id);
        if (!pick.length) return;
        const items = pick.map(take);
        blocks.push({ key: "mob", lbl, min: Math.max(3, Math.round((min * pick.length) / n)), items, sets: t("kickMob").sets[i] });
      });
      // (Teil 150) the rounding of the three phases may give a minute too much: the last phase gives it back
      const over = blocks.reduce((n, b) => n + b.min, 0) + cool - D,
        lastMob = blocks.filter((b) => b.key === "mob").pop();
      if (over > 0 && lastMob) lastMob.min = Math.max(3, lastMob.min - over);
      blocks.push({ key: "cool", min: cool, items: [take("cool.breathing")] });
      notes.push(t("kickMob").note);
      return progressSession({
        date: dateStr,
        type,
        loc,
        eq,
        blocks,
        notes,
        rpe: rpe.txt,
        tHi: rpe.hi,
        min: D,
        blk,
        created: Date.now(),
      });
    }
    if (type === "M") {
      // sport focus (7b): WT active flexibility in the full range of motion, boxing loose footwork/shadow, ITF loose hand-foot links
      const wtM = isTkd() && tkdUnitStyle() === "wt",
        itfM = isTkd() && !wtM,
        warm = 8,
        cool = wtM ? 3 : itfM ? 5 : 7,
        extra = box ? Math.round(((D - warm - cool) * 8) / 30) : itfM ? Math.round(((D - warm - cool) * 4) / 32) : 0,
        flow = D - warm - cool - extra;
      blocks.push({
        key: "warm",
        min: warm,
        items: pickEx(
          "warm",
          2,
          loc,
          eq.filter((x) => x !== "rope"),
          used,
          machines, // equipment that was brought along (resistance bands) is used first
        ),
      });
      blocks.push({
        key: "mob",
        min: flow,
        items: pickEx(
          "mob",
          Math.max(5, Math.round(flow / 4)),
          loc,
          eq,
          used,
          wtM ? byName(ACTIVE_MOB, machines) : bk === "mob" ? byName(BLK_MOB[bi.st], machines) : machines,
        ),
        sets: t("holdNote"),
        ...(wtM ? { lbl: "amob" } : {}),
      });
      if (extra >= 3) {
        // easy shadow rounds: boxing footwork and shadow (3 × 2:00 / 0:30), ITF loose hand-foot links (2 × 1:30 / 0:30)
        const w = box ? 120 : 90,
          b = 30,
          n = Math.max(2, Math.floor((extra * 60) / (w + b)));
        blocks.push({ key: "main", lbl: box ? "foot" : "hf", min: extra, rounds: true, w, b, items: fightRounds("T", n, loc, [], null, n).map((r) => ({ ...r, ease: 1 })) });
      }
      const breath = EX["cool.breathing"];
      blocks.push({
        key: "cool",
        min: cool,
        items: pickEx("cool", 2, loc, eq, used).concat(used.has(breath.id) ? [] : [{ kind: "ex", id: breath.id }]),
      });
      return progressSession({
        date: dateStr,
        type,
        loc,
        eq,
        blocks,
        notes,
        rpe: rpe.txt,
        tHi: rpe.hi,
        min: D,
        blk,
        created: Date.now(),
      });
    }
    if (run) {
      // Simple run by feel: easy zone 2; outside the foundation phase with a short zone-3 block in the middle
      const warm = 8,
        cool = 7,
        main = D - warm - cool - 6,
        iv = !(endu && endu.m === "base") && fitnessLevel() > 0 && !load.deload && !soft && ph.phase !== "base" && main >= 30;
      const reps = iv ? (fitnessLevel() === 2 ? 4 : 3) : 0,
        ivMin = reps * 5,
        z2a = iv ? Math.round((main - ivMin) / 2) : main;
      const items = [{ kind: "run", zone: 2, min: z2a }];
      if (iv)
        items.push({ kind: "run", zone: 3, reps, on: 3, off: 2 }, { kind: "run", zone: 2, min: main - ivMin - z2a });
      blocks.push({
        key: "warm",
        min: warm,
        items: pickEx("warm", 2, loc, [], used),
      });
      blocks.push({ key: "run", min: main, items });
      if (ageGroup() !== "kids") blocks.push(hardBlock([], loc, soft));
      blocks.push({
        key: "cool",
        min: cool,
        items: pickEx("cool", 2, loc, [], used),
      });
      // a run by feel is easy: zone 2 ≈ RPE 3–4, with zone-3 blocks up to 6
      return progressSession({
        date: dateStr,
        type,
        loc,
        eq,
        run: true,
        ...enduF,
        blk,
        blocks,
        notes,
        rpe: iv ? "4–6" : "3–4",
        tHi: iv ? 6 : 4,
        min: D,
        created: Date.now(),
      });
    }
    // (Teil 154) the unit type C: taekwondo „Formen“ (the form unit of Teil 153), kickboxing and boxing „Angriff &
    // Abwehr“, each with a short fight-like finish (20s-attack-defence.js) – in the stamina block (and when asked for
    // with opts.tk, as that block builds it) the old technique & conditioning unit stays. (Teil 153's switch „Nur
    // Formen“ at a technique unit, opts.forms: the same C unit.) It gets the warm-up and the cool-down of every unit.
    const cNew = (type === "C" && bk !== "end" && !opts.tk) || (opts.forms && type === "T" && isTkd());
    // (Teil 129) the express unit: 15 minutes, its own short layout (36b-keep.js)
    if (D <= XP_MIN && !cNew) {
      notes.unshift(xpT().note);
      if (ramp) notes.unshift(t("rampNote")(ramp.left));
      if (ko) notes.unshift(t(box ? "koNoteBox" : isTkd() ? "koNoteTkd" : "koNote"));
      return progressSession({ date: dateStr, type: "T", loc, eq, blocks: xpBlocks(dateStr, loc, eq.filter((x) => !["partner", "pads", "group"].includes(x)), used, machines, soft), notes, rpe: rpe.txt, tHi: rpe.hi, min: D, xp: 1, created: Date.now() });
    }
    // short on time: the warm-up is never cut – 12 minutes before kicking (incl. the preparation), 10 otherwise;
    // (Teil 129) Form halten with 20 minutes: 7 / 6 minutes, otherwise nothing would be left for the main part
    const kp20 = !lowTime() && !!keepOn(dateStr) && D <= 20,
      warmMin = kp20 ? (["T", "C", "P"].includes(type) ? 7 : 6) : low ? (["T", "C", "P"].includes(type) ? 12 : 10) : Math.max(8, Math.round(D * 0.15)),
      coolMin = (kp20 ? 3 : low ? 4 : Math.max(5, Math.round(D * 0.1))) + (bk === "mob" ? 5 : 0),
      // 30-minute sessions skip the hardening block, so the main part keeps enough time; in the fitness gym the strength
      // unit has none at all – shin taps and knuckle push-ups belong to the hall and home (Betreiber 18.11.2026)
      hardMin = D <= 30 || (ageGroup() === "kids" && !box) || (studio && type === "S") ? 0 : 6,
      rest = D - warmMin - coolMin - hardMin;
    // power exercises; with knee/ankle limits the jumps drop out and strength work fills in
    const powPick = (n) => {
      const a = pickEx("pow", n, loc, eq, used);
      return a.length >= n ? a : a.concat(pickEx("str", n - a.length, loc, eq, used));
    };
    const kickWarm = kickMobOn() && ["T", "C", "P"].includes(type) && !(studio && type === "S") && okEx(EX["mob.controlled_leg_swings"], loc, eq);
    blocks.push({
      key: "warm",
      min: warmMin,
      // the strength unit in the fitness gym: a cardio machine and mobility standing – no shadowboxing, no footwork
      // drill between the machines (E61); the warm-up sets follow at the first exercise
      items: studio && type === "S"
        ? ["warm.cardio_machine", "warm.joint_mobility", "warm.dynamic_stretching"].map((id) => (used.add(id), { kind: "ex", id }))
        : [
            ...pickEx(
              "warm",
              1,
              loc,
              eq.filter((x) => x === "rope"),
              used,
            ),
            ...pickEx("warm", kickWarm ? 1 : 2, loc, eq, used),
            // light and full contact (Teil 77): the leg swings belong to every kick unit – the hip is warmed up for kicking
            ...(kickWarm ? [{ kind: "ex", id: (used.add(EX["mob.controlled_leg_swings"].id), EX["mob.controlled_leg_swings"].id) }] : []),
          ],
    });
    // before kicking sessions: a short pre-stretch after the pulse raiser, followed by dynamic work (short holds don't cost power)
    if (["T", "C", "P"].includes(type)) {
      const wb = blocks[blocks.length - 1],
        pre = EX["pre.short_pre_stretch"];
      wb.items.splice(wb.items.length - 1, 0, { kind: "ex", id: pre.id });
    }
    // (Teil 154) Formen / Angriff & Abwehr: their main part and the finish between this warm-up and the usual cool-down
    if (cNew) {
      const wb = blocks[blocks.length - 1],
        cool = D <= 20 ? 3 : coolMin;
      if (D <= 20) wb.min = Math.min(wb.min, 5);
      const cu = cUnit(dateStr, loc, eq, used, D - wb.min - cool, D);
      if (cu) {
        blocks.push(...cu.blocks, { key: "cool", min: cool, items: pickEx("cool", 3, loc, eq, used, kickMobOn() ? byName(KICK_COOL) : undefined) });
        // the minutes of the unit: what the rounds leave goes to the cool-down (at most 3 more) and the warm-up
        let diff = D - blocks.reduce((n, b) => n + b.min, 0);
        const cb = blocks[blocks.length - 1];
        if (diff > 0) {
          const x = Math.min(3, diff);
          (cb.min += x), (diff -= x), (wb.min += diff);
        } else if (diff < 0) {
          const x = Math.min(-diff, Math.max(0, cb.min - 3));
          (cb.min -= x), (wb.min = Math.max(4, wb.min + diff + x));
        }
        notes.unshift(...cu.notes);
        if (ramp) notes.unshift(t("rampNote")(ramp.left));
        if (ko) notes.unshift(t(box ? "koNoteBox" : isTkd() ? "koNoteTkd" : "koNote"));
        return progressSession({ date: dateStr, type: "C", loc, eq, blocks, notes, rpe: "5–6", tHi: 6, min: D, cv: cu.cv, ...cu.meta, created: Date.now() });
      }
    }
    // strength is maintained, not built, before a tournament: fewer, explosive reps
    const sets = taper
      ? "2× 3 " + t("explosive")
      : prep
        ? "3× 3–5 " + t("explosive")
        : load.deload || ph.phase === "recover"
          ? "2× 8–10"
          : ageGroup() === "kids"
            ? "2× 8–10"
            : young()
              ? "3× 10–12"
              : fitnessLevel() === 2
                ? "4× 5–8"
                : "3× 8–12";
    const supSets = load.deload || work === "phys" ? "2×" : "3×";
    let theme = null;
    if (type === "S") {
      // Federn & Antritt (Betreiber 17.11.2026): in about every second strength unit a short block of jumps first, while fresh
      // not in the fitness gym: the minutes go to strength (E60)
      /* (Teil 121, Betreiber 16.12.2026: „Warm-up, dann kurze Aktivierung, dann Plyo-Teil mit so viel Wdh. wie möglich,
         dann normale Kraftübung, am Ende isometrisch zum Abschluss“; „Ausdauer-Finisher nicht ersetzen, nur ergänzen“)
         adults: activation → plyo (the jump or clap form of the strength exercises, as many clean reps as possible) →
         strength → finisher → isometric holds. No plyo part in the fitness gym (E60), in deload, taper or recovery, with
         physical work or when the limits rule the jumps out; children and teens keep Federn & Antritt as before. */
      const adultS = !low && !young() && !(bk === "pow" && bi.st > 0 && !load.deload) && !((taper || prep) && !/weights|kb|bb/.test(eq.join(",")) && !studio),
        // the time: activation 3 min (from 30 min main part), plyo 4 min per exercise (two from 55, one from 25), holds 3–4 min;
        // the finisher keeps its minutes („nicht ersetzen, nur ergänzen“) – the new parts come out of the strength part, whose
        // number of exercises follows its minutes (about 5 min each)
        // (Teil 122, Betreiber 16.12.2026: „überall umsetzen“) the fitness gym too – the jumps with bodyweight, the weights after
        // (Teil 123, Betreiber 16.12.2026: „Kleiner Plyo-Teil bei Entlastung“, „Plyo auch bei Erholung“) in a deload week and in
        // the recovery after a tournament a small plyo part keeps the speed: one exercise, two sets. Not in the taper right
        // before the tournament (its strength sets are already explosive) and never after a KO.
        plyoLite = load.deload || ph.phase === "recover",
        plyoMax = adultS && !taper && !ko && work !== "phys" ? plyoMaxPick(loc, eq).slice(0, plyoLite ? (rest >= 25 ? 1 : 0) : rest >= 55 ? 2 : rest >= 25 ? 1 : 0) : [],
        plyo = !adultS && !low && !studio && !load.deload && ageGroup() !== "kids" && Math.random() < 0.5 ? plyoPick(2, loc, eq, used, "pow") : [],
        actMin = adultS && rest >= 30 ? 3 : 0,
        isoMin = adultS ? (rest >= 30 ? 4 : 3) : 0,
        plyoMin = 3 * plyo.length + (plyoLite ? 3 : 4) * plyoMax.length,
        pre = actMin + isoMin + plyoMin;
      if (actMin) {
        const act = actPick(loc, eq, used);
        if (act.length) blocks.push({ key: "warm", lbl: "act", min: actMin, items: act, sets: t("blk").sets.act });
      }
      if (plyo.length) blocks.push({ key: "plyo", lbl: "plyo", min: 3 * plyo.length, items: plyo });
      if (plyoMax.length) blocks.push({ key: "pow", lbl: "plyoMax", min: (plyoLite ? 3 : 4) * plyoMax.length, items: plyoMax, sets: (plyoLite ? "2× " : "3× ") + t("blk").sets.max });
      // boxing: a longer strength-endurance finisher (≈ 24 / 15 min of 39, 7b B7)
      const main = adultS ? rest - pre - (rest - Math.round(rest * (box ? 24 / 39 : 0.7))) : Math.round((rest - pre) * (box ? 24 / 39 : 0.7)),
        fin = rest - pre - main,
        light = fitnessLevel() === 0 || young(),
        B = t("blk").sets;
      if (low && !taper && !prep) {
        // short on time: strength is kept, not built – 3 basic exercises, 2 hard sets each, own body weight
        blocks.push({ key: "str", lbl: "lowstr", min: main, items: strengthBasics(3, loc, eq, used, machines), sets: t("life").lowSets });
      } else if (bk === "pow" && bi.st > 0 && !load.deload) {
        // explosive transfer / contrast: power work first, while fresh
        const pm = Math.round(main * 0.4);
        blocks.push({
          key: "pow",
          min: pm,
          items: powPick(3),
          sets: bi.st === 1 ? (light ? "3× 5 " : "4× 5 ") + B.expl : B.contrast,
        });
        blocks.push({
          key: "str",
          min: main - pm,
          items: strengthBasics(fitnessLevel() === 0 ? 3 : 4, loc, eq, used, machines),
          sets: light ? "3× 8–10" : "3× 4–6 · " + B.heavy,
        });
      } else {
        const fitS = bk === "fit" && !taper && !prep,
          nStr0 = (taper ? 3 : fitnessLevel() === 0 ? 4 : 5) + (fitS ? 1 : 0) - (work === "phys" ? 1 : 0),
          // (Teil 121) the strength part of the new order: about 5 min per exercise
          nStr = adultS ? Math.max(2, Math.min(nStr0, Math.floor(main / 5))) : nStr0,
          // explosive sets (taper / tournament preparation) without weights: only exercises that are explosive by nature,
          // so "3–5 explosive reps" is never asked of a plank or a slow push-up (docs/data-load-concept.md A10)
          explNoWeights = (taper || prep) && !(bk === "pow" && !load.deload) && !/weights|kb|bb/.test(eq.join(",")) && loc !== "studio";
        blocks.push({
          key: "str",
          min: main,
          items: explNoWeights ? powPick(Math.min(nStr, 4)) : strengthBasics(nStr, loc, eq, used, fitS ? byName(BLK_FIT_STR, machines) : machines),
          // (Teil 145) Fitness & Figur: the sets of its stage (beginners and a deload week stay with the light form)
          sets: bk === "pow" && !load.deload ? (light ? "3× 8–10 · " + B.clean : "4× 4–6 · " + B.heavy) : fitS ? (load.deload ? "2× 12–15" : light ? t("blk").fitSets[0] : t("blk").fitSets[bi.st]) : sets,
        });
      }
      const n = Math.max(2, Math.floor(fin / 3)),
        cpref = bk === "pow" && bi.st === 2 ? byName(["cond.speed_rounds"]) : bk === "end" ? byName(BLK_END) : bk === "fit" ? byName(BLK_FIT_COND) : null;
      blocks.push({
        key: "cond",
        min: fin,
        rounds: true,
        // fitness gym (E59): one cardio machine first, then the kettlebell at one place – one station change at most
        items: (studio ? studioCond(n, loc, eq, used) : pickEx("cond", n, loc, eq, used, cpref)).map((x) => ({
          kind: "round",
          k: "ex",
          id: x.id,
        })),
      });
      // (Teil 121) the close: isometric holds
      if (isoMin) {
        const iso = isoPick(loc, eq, used, isoMin >= 4 ? 3 : 2);
        if (iso.length) blocks.push({ key: "core", lbl: "iso", min: isoMin, items: iso, sets: "2×" });
      }
    } else if (type === "K" && endu && endu.k !== "fight") {
      // basic endurance or a fixed interval protocol (29.11.2026): the pauses belong to the protocol – no density
      // progression on them; what is left of the main part goes to the trunk
      const P = IV_PROT[endu.k],
        lv = Math.min(2, fitnessLevel() || 0),
        bb = P.b,
        mods = ivMods(endu.k, loc, eq),
        use = mods.length ? mods : ["cond.iv_shadow"],
        room = rest * 0.9 * 60;
      let n, w;
      if (endu.k === "base") {
        // (Teil 105) the basic endurance block: longer parts stage by stage (8 → 12 → 18 min), the minutes stay the same
        const pm = endu.blk != null ? BLK_BASE_MIN[endu.blk] : 10;
        n = Math.max(endu.blk === 2 ? 1 : 2, Math.round(room / 60 / (pm + 1)));
        w = Math.max(240, Math.floor((room - (n - 1) * bb) / n / 60) * 60);
        // (Teil 148, Betreiber 25.12.2026: „Rechne mal die Zeiteinteilung der Runden zusammen“) in a short unit two parts
        // of at least 4 min do not fit: one part over the minutes there are
        if (n * w + (n - 1) * bb > room) (n = 1), (w = Math.max(60, Math.floor(room / 60) * 60));
      } else {
        w = P.w(lv);
        n = P.n[lv];
        if (masters) n = Math.max(2, n - 1);
        if (load.deload) n = Math.max(2, Math.round(n * 0.7));
        if (ramp) n = Math.max(2, Math.round(n * ramp.f));
        // (Teil 148, Betreiber 25.12.2026: „Rechne mal die Zeiteinteilung der Runden zusammen“) before, the minimum count
        // (2, alactic 6) won over the room: 2 × 10:00 / 2:00 in an 11-minute block. Now the parts must fit – shorter
        // parts first (threshold not under 5 min, 4×4 not under 3 min), otherwise fewer, down to one part over the
        // minutes there are
        const nMin = P.min || 2,
          fit = Math.floor((room + bb) / (w + bb));
        if (fit >= nMin) n = Math.max(nMin, Math.min(n, fit));
        else {
          const w2 = Math.floor((room - (nMin - 1) * bb) / nMin / 60) * 60;
          if (P.wMin && w2 >= P.wMin) (n = nMin), (w = w2);
          else {
            n = Math.max(1, fit);
            if (n === 1 && w > room) w = Math.max(60, Math.floor(room / 60) * 60);
          }
        }
      }
      // (Teil 148) up to 3 minutes left over stay with the block (walking it out), so the unit keeps its minutes
      const main0 = Math.min(rest, Math.round((n * w + (n - 1) * bb) / 60)),
        main = rest - main0 > 0 && rest - main0 < 4 ? rest : main0;
      blocks.push({
        key: "cond",
        min: main,
        rounds: true,
        w,
        b: bb,
        ivx: endu.k,
        // basic endurance changes the modality every part (up to three); an interval protocol stays on one
        items: Array.from({ length: n }, (_, i) => ({ kind: "round", k: "ex", id: endu.k === "base" ? use[i % Math.min(3, use.length)] : use[0], cue: endu.k })),
      });
      // short protocols (lactic, alactic) leave time: strength endurance before the trunk, as after the fight rounds
      const left = rest - main,
        coreMax = Math.round(rest * 0.3);
      if (left > coreMax + 5) {
        blocks.push({ key: "str", min: left - coreMax, items: pickEx("str", 3, loc, eq, used), sets: supSets });
        blocks.push({ key: "core", min: coreMax, items: pickEx("str", 3, loc, eq, used), sets: supSets });
      } else if (left >= 4) blocks.push({ key: "core", min: left, items: pickEx("str", 3, loc, eq, used), sets: supSets });
      rpeOv = P.rpe;
    } else if (type === "K") {
      // boxing: conditioning in 3-minute rounds with 1 minute rest and a larger share (≈ 33 of 39 min, 7b B7)
      const br = bk === "end" ? blockRounds(bi, dateStr) : null,
        boxK = box && !br && kAge == null && !fmtR,
        w = br ? br.w : boxK ? 180 : condW,
        bb = br ? br.b : restB,
        len = (w + bb) / 60,
        kShare = boxK ? 33 / 39 : 0.75;
      let n = roundsFor(Math.round(rest * kShare), len);
      // fixed fight-pace rounds come last; in the overload week only a short lead-in before them
      if (br && br.n)
        n = Math.min(Math.max(n, br.n), bi.wk === 6 ? br.n + 2 : 99, Math.max(2, Math.floor((rest - 5) / len)));
      const main = br && br.n ? Math.round(n * len) : Math.round(rest * kShare),
        core = rest - main,
        coreMax = Math.round(rest * 0.3);
      blocks.push({
        key: "cond",
        min: main,
        rounds: true,
        w,
        b: bb,
        items: (() => {
          // (Teil 148) fewer different exercises than rounds (at home without equipment): they come round again
          const p = pickEx("cond", n, loc, eq, used, br ? byName(BLK_END, machines) : machines);
          return Array.from({ length: p.length ? n : 0 }, (_, i) => p[i % p.length]);
        })().map((x) => ({
          kind: "round",
          k: "ex",
          id: x.id,
          pace: !!fmtR || !!(br && br.pace),
        })),
      });
      const cb = blocks[blocks.length - 1];
      // Federn & Antritt: now and then one round is a footwork drill with commands (not in the fixed rounds of a block)
      if (!br && cb.items.length >= 3 && Math.random() < 0.6) {
        const d = plyoPick(1, loc, eq, used, "cmd");
        if (d.length) cb.items[1] = { ...cb.items[1], id: d[0].id };
      }
      if (br && br.cue) cb.items.forEach((it, i) => (!br.n || i >= cb.items.length - br.n) && (it.cue = br.cue));
      // a lot of time left after the fixed rounds: strength endurance before the core work
      if (core > coreMax + 5) {
        blocks.push({
          key: "str",
          min: core - coreMax,
          items: pickEx("str", 3, loc, eq, used),
          sets: supSets,
        });
        blocks.push({
          key: "core",
          min: coreMax,
          items: pickEx("str", 3, loc, eq, used),
          sets: supSets,
        });
      } else
        blocks.push({
          key: "core",
          min: core,
          items: pickEx("str", 3, loc, eq, used),
          sets: supSets,
        });
    } else {
      // technique units: a focus; conditioning and sparring keep the hidden themes – taekwondo had none there, it now
      // gets a kick (no broad focus, the round kinds stay), so every unit with technique has its guiding sentence
      theme = type === "T" ? chooseFocus() : isTkd() ? chooseFocus(true) : chooseTheme();
      // grading prep: part of the session drills the belt programme
      // (Teil 93: the kickboxing belt programme only in kickboxing units – a taekwondo exam has its own preparation)
      const exMin0 = ph.phase === "grade" && !isTkd() && targetStage() ? Math.max(10, Math.min(20, Math.round(rest * 0.25))) : 0,
        exItems = exMin0 ? examPick(Math.max(3, Math.round(exMin0 / 3)), loc, eq) : [],
        exMin = exItems.length ? exMin0 : 0;
      const share = { T: 0.65, C: 0.45, P: 0.7 }[type],
        br = bk === "end" && type === "C" ? blockRounds(bi, dateStr) : null,
        fw = br ? br.w : fightW,
        rb = br ? br.b : restB;
      // technique: about 10 min strength for the technique of the focus at the end – fewer fitting exercises, fewer minutes,
      // none at all: the whole time goes to technique rounds (Betreiber 14.11.2026)
      let tItems = type === "T" && !low ? focusEx(theme, loc, eq, used, 3) : null;
      // short on time: a short interval finish instead (about a third of what is left, at least 4 minutes)
      const tMin = type === "T" && low ? Math.max(4, Math.round((rest - exMin) * 0.3)) : tItems ? Math.min([0, 4, 7, 10][tItems.length], Math.round((rest - exMin) * 0.3)) : 0;
      let main = type === "T" ? rest - exMin - tMin : Math.round((rest - exMin) * share),
        nR = roundsFor(main, (fw + rb) / 60);
      // fixed fight-pace rounds at the end of the round block, technique rounds before them
      if (br && br.n) {
        nR = Math.min(
          Math.max(nR, br.n),
          bi.wk === 6 ? br.n + 2 : 99,
          Math.max(2, Math.floor(((rest - exMin - 5) * 60) / (fw + rb))),
        );
        main = Math.round((nR * (fw + rb)) / 60);
      }
      // automatic load distribution (E53): a missed moderate unit this week – one technique round more, the minutes come
      // from the closing block (at least 4 stay), the duration of the unit stays
      if (lrole && lrole.extra && type !== "P") {
        const x = Math.ceil((fw + rb) / 60);
        if (rest - exMin - main - x >= 4) {
          nR += 1;
          main += x;
          notes.push(t("loadDist").note.extra);
        }
      }
      // with a partner (technique and conditioning): theme blocks of 8–12 minutes in one go instead of rounds (Teil 43)
      const pbOn = (type === "T" || type === "C") && eq.includes("partner") && !lowTime(),
        // with a bag as well: 2 bag rounds after the blocks (26.11.2026)
        pbBag = pbOn && eq.includes("bag") ? 2 : 0,
        pbL = pbOn ? pbLayout(main - (pbBag * (fw + rb)) / 60, rb) : null;
      if (pbL) main = Math.round((pbL.n * pbL.w + (pbL.n - 1) * rb + pbBag * (fw + rb)) / 60);
      const sup = rest - exMin - main;
      if (type === "P" && eq.includes("partner")) {
        notes.push(t("gearNote"));
        // a mixed group: pairs spar under one rule
        if (grpLk()) notes.push(t("grpSpar"));
        notes.push(t(box ? "cornerNoteBox" : isTkd() ? "cornerNoteTkd" : "cornerNote"));
        // what "complete protective gear" means in this sport (7e; boxing keeps its own note below)
        if (!box) notes.push(t(isTkd() ? (tkdUnitStyle() === "itf" ? "gearItf" : "gearWt") : "gearKb"));
        if (isTkd() && tkdUnitStyle() === "wt") notes.push(t("wtSparNote"));
        /* (Teil 127, Betreiber 19.12.2026: „leicht sparren außerhalb, härter in der Vorbereitung“) a hint only – how hard
           the sparring is stays the coach's call; children never get the hard one */
        if (!soft && ph.phase !== "grade") notes.push(t(["build", "peak"].includes(ph.phase) && ageGroup() !== "kids" ? "sparCamp" : "sparLight"));
      }
      // partner rounds in technique units: mouthguard, firm pads, guards when there is contact (7e)
      if ((type === "T" || type === "C") && eq.includes("partner") && kAge == null) notes.push(t("gearPartner"));
      let items;
      if (type === "P" && ph.phase === "peak" && fmtR) {
        // fight simulation: two full bouts in the exact format, like two bouts on tournament day
        items = [];
        // beginners simulate one bout, as shadow or bag sparring
        for (let k = 1; k <= (fitnessLevel() === 0 ? 1 : 2); k++)
          for (let r = 1; r <= fmtR.r; r++)
            items.push({
              kind: "round",
              k: "sim",
              fight: k,
              r,
              beg: techniqueLevel() === 0,
            });
      } else if (type === "P") {
        // (Teil 93: before a taekwondo exam the partner forms of the exam come first)
        const ex = tkdExamNow(dateStr),
          // (Teil 113) the chosen goal brings its sparring tasks (not before a taekwondo exam – its forms come first)
          exT = examTasks(ex);
        items = sparRounds(nR, loc, eq, soft || ph.phase === "grade", exT.length ? exT : sfTasks(nR));
        // (Teil 136) one task round as a drill in the style of the fighter whose focus runs
        fighterDrill(items, dateStr, soft || ph.phase === "grade");
        notes.push(...examNotes(ex));
      }
      else if (pbL) {
        items = pbUnit(type, pbL, theme);
        for (let k = 0; k < pbBag; k++) items.push({ kind: "round", k: "bag", combo: combo("bag", theme), w: fw, fin: 1 });
        // tournament pace / focus block: the pace stage and the last stage at fight pace
        if ((fmtR && !taper) || (br && br.pace)) items.forEach((it) => (it.pace = true));
        if (br && br.cue) items.forEach((it) => (it.cue = br.cue));
      } else {
        // short sessions have a short warm-up: two easy opening rounds instead of one
        items = fightRounds(type, nR, loc, eq, theme, D <= 45 ? 2 : 1);
        // (Teil 136) at most one combo round in the style of the fighter whose focus runs
        fighterPlace(items, dateStr);
        // Federn & Antritt: the bounce rounds count against the cap, the closing block takes what is left
        if (theme && theme.id === "bounce") {
          // the preparation on the focus bounces too: its share is reserved before the rounds (18.11.2026)
          const reserve = prepFedPlan(type, theme, D, buildSport);
          plyoLimitRounds(items, fw, reserve);
          // (short on time there is no closing strength block – the interval finish stays)
          if (tItems) {
            tItems.forEach((x) => used.delete(x.id));
            const base = plyoBudget({ blocks: [{ rounds: true, w: fw, items }] });
            base.fed += reserve;
            tItems = plyoPick(3, loc, eq, used, "pow", base);
            // the rounds used up the cap: lower-leg strength without more jumps keeps the minutes of the closing block
            if (!tItems.length) tItems = focusEx({ id: "bounceStr" }, loc, eq, used, 3);
          }
        }
        // WT full contact: every second bag or pad round with impact (7e)
        if (wtFull(soft)) {
          let k = 0;
          items.forEach((it) => {
            if (!it.ease && ["bag", "partner", "pads"].includes(it.k) && k++ % 2 === 0) it.pow = 1;
          });
        }
        // fight-pace intervals: every round in technique & conditioning, every second round in technique
        if (fmtR && !taper) items.forEach((it, i) => (it.pace = !it.ease && (type === "C" || i % 2 === 1)));
        if (br)
          items.forEach((it, i) => {
            if (br.pace && !it.ease) it.pace = true;
            if (br.cue && !it.ease && (!br.n || i >= items.length - br.n)) it.cue = br.cue;
          });
        // bursts stage: every second technique round in 15/15 intervals
        if (bk === "end" && bi.st === 2 && type === "T") items.forEach((it, i) => (it.pace = !it.ease && i % 2 === 1));
      }
      if (type === "T" && isTkd()) {
        // (Teil 92, Betreiber: form rounds only when training alone; Teil 93: WT too, twice the exam form before an exam)
        const ex = tkdExamNow(dateStr);
        if (!pbL && !eq.includes("partner")) formRound(items, dateStr, tkdUnitStyle(), ex ? ex.code : null, theme);
        notes.push(...examNotes(ex));
        // the coaching note of the day: one element of the theory of power (20c-itf-plus.js)
        if (tkdUnitStyle() === "itf") notes.push(itfPowerNote(dateStr));
      }
      blocks.push({
        key: "main",
        min: main,
        rounds: true,
        w: pbL ? pbL.w : fw,
        b: rb,
        ...(pbL ? { pblk: 1 } : {}),
        items,
      });
      if (exItems.length) {
        blocks.push({ key: "exam", min: exMin, items: exItems });
        const pr = examProgress(targetStage());
        notes.push(t("examNote")(beltName(stageBelt(targetStage())), pr.ok, pr.n));
      }
      if (type === "T" && low) {
        if (sup > 0)
          blocks.push({
            key: "cond",
            lbl: "lowiv",
            min: sup,
            rounds: true,
            items: pickEx("cond", Math.max(2, Math.floor(sup / 2)), loc, eq, used).map((x) => ({ kind: "round", k: "ex", id: x.id })),
          });
      } else if (type === "T") {
        if (tItems.length && sup > 0)
          blocks.push(
            theme && theme.id === "bounce" && tItems.some((x) => EX[x.id] && EX[x.id].cat === "plyo")
              ? { key: "plyo", lbl: "plyo", min: sup, items: tItems.slice(0, sup >= 7 ? 3 : sup >= 4 ? 2 : 1) }
              : { key: "str", lbl: "tstr", min: sup, items: tItems.slice(0, sup >= 7 ? 3 : sup >= 4 ? 2 : 1), sets: supSets },
          );
      } else {
      const supItems =
        type === "C"
          ? pickEx("cond", 4, loc, eq, used, bk === "end" ? byName(BLK_END) : bk === "fit" ? byName(BLK_FIT_COND) : null)
          : bk === "pow" && bi.st > 0
            ? [...powPick(1), ...pickEx("cond", 1, loc, eq, used), ...pickEx("str", 2, loc, eq, used)]
            : [...pickEx("cond", 2, loc, eq, used), ...pickEx("str", 2, loc, eq, used)];
      // WT technique: strength 8 + active flexibility 6 instead of strength 14 (docs/taekwondo-concept.md 6.2, 7b B6)
      const amob = isTkd() && tkdUnitStyle() === "wt" && type === "T" && sup >= 10 ? Math.round((sup * 6) / 14) : 0;
      // Federn & Antritt: technique & conditioning now and then gets one drill before its conditioning circuit
      // with the rounds and the preparation already counted (18.11.2026)
      const cBase = type === "C" ? plyoBudget({ blocks: [{ rounds: true, w: fw, items }] }) : null;
      if (cBase) cBase.fed += prepFedPlan(type, theme, D, buildSport);
      const cPlyo = type === "C" && sup >= 8 && Math.random() < 0.6 ? plyoPick(1, loc, eq, used, null, cBase) : [],
        cPlyoMin = cPlyo.length ? 4 : 0;
      if (cPlyo.length) blocks.push({ key: "plyo", lbl: "plyo", min: cPlyoMin, items: cPlyo });
      blocks.push({
        key: type === "C" ? "cond" : "str",
        min: sup - amob - cPlyoMin,
        items: amob ? supItems.slice(0, 3) : supItems,
        sets: supSets,
      });
      if (amob) blocks.push({ key: "mob", lbl: "amob", min: amob, items: pickEx("mob", 2, loc, eq, used, byName(ACTIVE_MOB)), sets: t("holdNote") });
      }
    }
    if (hardMin) blocks.push(hardBlock(eq, loc, soft, blocks));
    blocks.push({
      key: "cool",
      min: coolMin,
      items:
        bk === "mob"
          ? [
              ...pickEx("mob", 2, loc, eq, used, byName(BLK_MOB[bi.st])),
              ...pickEx("cool", 2, loc, eq, used, byName(["cool.adductors_and_splits", "cool.hip_flexor_stretch"])),
            ]
          : pickEx("cool", 3, loc, eq, used, kickMobOn() && ["T", "C", "P"].includes(type) ? byName(KICK_COOL) : undefined),
    });
    if (work === "sit" && type !== "M") {
      const cb = blocks[blocks.length - 1];
      cb.items.push(
        ...pickEx("mob", 1, loc, eq, used, (e) =>
          ["mob.open_book_rotation", "mob.90_90_hip_switches", "mob.worlds_greatest_stretch"].includes(e.key) ? 3 : 0,
        ),
      );
      cb.min += 2;
    }
    if (ph.phase !== "base" && type !== "M") {
      notes.unshift(prepText(ph, type));
      if (prep && !S.profile.birthYear && !box) notes.push(t("needBirth"));
      else if (prep && !ph.official) notes.push(t("noFormat"));
      const les = lastLesson();
      if (prep && les) notes.push(t("lastLesson")(les));
    }
    if (ramp) notes.unshift(t("rampNote")(ramp.left));
    if (ko) notes.unshift(t(box ? "koNoteBox" : isTkd() ? "koNoteTkd" : "koNote"));
    if (box) {
      if (!prep && bf.official === false && bf.cls === "m") notes.push(t("boxMasters"));
      if (type === "P" && eq.includes("partner")) notes.push(t("boxGear"));
    }
    if (load.deload) notes.push(t("deloadNote"));
    // the hidden theme notes concern kickboxing/boxing combos only (taekwondo focus kicks are no such theme)
    if (p.limits.includes("wrist") && theme && !isTkd()) notes.push(t("wrNote"));
    if (kneeAnk()) notes.push(t("knNote"));
    if (hipLim() && theme) notes.push(t("hipNote"));
    if (elbLim() && theme && !isTkd()) notes.push(t("elbNote"));
    if (kneeAnk() && EXTRA[discOf()] && theme && !isTkd()) notes.push(t("noLowNote")(discOf()));
    // (Teil 120) the step of each bodyweight ladder and the contrast form before push-ups and squats – before the targets
    ladderApply(blocks, loc, eq, dateStr, load.deload || soft || work === "phys");
    // (Teil 148) the official competition format and the boxing format of the age class (DBV) keep their pauses when
    // the block is fitted to its rounds
    if (fmtR || box) blocks.forEach((b) => b.rounds && DENS_BLK.add(b));
    return progressSession({
      date: dateStr,
      type,
      loc,
      eq,
      blocks,
      notes,
      rpe: rpeOv ? rpeOv[0] : rpe.txt,
      tHi: rpeOv ? rpeOv[1] : rpe.hi,
      ...enduF,
      theme: theme ? theme.id : null,
      min: D,
      blk,
      created: Date.now(),
    });
  }

