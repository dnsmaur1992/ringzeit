  /* ============ Data check (security review 25.11.2026) ============
     A backup is a file from outside: before, only the app id and a profile were checked, so a crafted file could put
     text where the app writes numbers into the page (effort, minutes, weight, test score …) and run code, or crash
     views with wrong types. Every load – import and the stored data at start – now goes through this check:
     - numbers stay numbers within a sensible range, otherwise they are left out (never a text in their place);
     - dates must be real dates (YYYY-MM-DD), kinds and keys must be ones the app knows;
     - entries that cannot be repaired (no date, unknown exercise) are left out and counted;
     - texts the person writes (notes, names) stay texts – they are escaped where they are shown;
     - "__proto__", "constructor" and "prototype" are never taken over as keys.
     Nothing valid is changed and nothing is added that was not there (older backups lack some fields), so a normal
     backup loads exactly as before. */
  const SAN_BAD_KEYS = new Set(["__proto__", "constructor", "prototype"]);
  // a real calendar day: "2026-13-45" would roll over to another date, so the day must come back unchanged
  const sanDate = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(parse(v).getTime()) && iso(parse(v)) === v;
  const sanObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  const sanArr = (v) => (Array.isArray(v) ? v : []);
  /* a number from a number or a numeric text, within lo…hi – otherwise undefined */
  function sanNum(v, lo = -Infinity, hi = Infinity) {
    if (typeof v === "string" && /^\s*-?\d+([.,]\d+)?\s*$/.test(v)) v = +v.replace(",", ".");
    return typeof v === "number" && isFinite(v) && v >= lo && v <= hi ? v : undefined;
  }
  const sanTxt = (v, max = 2000) => (typeof v === "string" ? v.slice(0, max) : undefined);
  const sanKey = (v) => typeof v === "string" && /^[A-Za-z0-9_.-]{1,60}$/.test(v);
  /* a map with date keys only (sessions, overrides …) */
  function sanDateMap(m, fix, cnt) {
    const out = {};
    if (!sanObj(m)) return out;
    for (const [k, v] of Object.entries(m)) {
      if (SAN_BAD_KEYS.has(k) || !sanDate(k)) {
        cnt.n++;
        continue;
      }
      const x = fix(v, k);
      if (x === undefined) cnt.n++;
      else out[k] = x;
    }
    return out;
  }
  /* a map with plain keys: dates in practice, older states and tests use short names – never markup */
  function sanKeyMap(m, fix, cnt) {
    const out = {};
    if (!sanObj(m)) return out;
    for (const [k, v] of Object.entries(m)) {
      if (SAN_BAD_KEYS.has(k) || !sanKey(k) || (/^\d{4}-/.test(k) && !sanDate(k))) {
        cnt.n++;
        continue;
      }
      const x = fix(v, k);
      if (x === undefined) cnt.n++;
      else out[k] = x;
    }
    return out;
  }
  /* a numeric field of an object: kept when valid, removed otherwise */
  function sanField(o, k, lo, hi) {
    if (!(k in o)) return;
    if (o[k] === null || o[k] === "") return;
    const n = sanNum(o[k], lo, hi);
    if (n === undefined) delete o[k];
    else o[k] = n;
  }
  /* Teil 98 (Auftrag Abschnitt 10): what a set can hold – repetitions or seconds (r, left/right) at most an hour, weight at
     most 500 kg, nothing below 0. A value outside (a typo, an edited file) counts as "not entered" – it would otherwise
     show as a record and could pull the progression. The same limits apply when typing (38-events.js). */
  const PERF_MAX = { r: 3600, rL: 3600, rR: 3600, kg: 500 };
  const perfVal = (f, v) => (PERF_MAX[f] != null && (v < 0 || v > PERF_MAX[f]) ? null : v);
  /* the set rows: every value a number or null */
  function sanRows(rows) {
    return sanArr(rows).map((r) => {
      if (!sanObj(r)) return { r: null, kg: null };
      const o = {};
      for (const [k, v] of Object.entries(r)) {
        if (SAN_BAD_KEYS.has(k) || !sanKey(k)) continue;
        o[k] = v === null || v === "" ? null : typeof v === "boolean" ? v : perfVal(k, sanNum(v, -1, 100000) ?? null);
      }
      return o;
    });
  }
  const TYPES_OK = ["T", "C", "P", "S", "K", "M", "V"],
    CK_OK = ["T", "P", "K", "S", "X"],
    DISC_OK = ["lc", "kl", "k1", "fc"];
  function sanProfile(p, cnt) {
    p = sanObj(p) ? p : {};
    for (const k of Object.keys(p)) if (SAN_BAD_KEYS.has(k)) delete p[k];
    if (!["de", "en"].includes(p.lang)) p.lang = "de";
    if (!(typeof p.sport === "string" && Object.prototype.hasOwnProperty.call(SPORTS, p.sport))) p.sport = "kickboxing";
    if (!DISC_OK.includes(p.disc)) p.disc = "lc";
    if (![0, 1, 2].includes(p.level)) p.level = sanNum(p.level, 0, 2) !== undefined ? Math.round(sanNum(p.level, 0, 2)) : 0;
    if (typeof p.focus !== "string" || !sanKey(p.focus)) p.focus = "bal";
    const days = (a) => [...new Set(sanArr(a).map((x) => sanNum(x, 0, 6)).filter((x) => x !== undefined && Number.isInteger(x)))];
    p.days = days(p.days);
    if (p.hardDays != null) p.hardDays = days(p.hardDays);
    p.minutes = Math.round(sanNum(p.minutes, 15, 300) ?? 75);
    p.club = sanObj(p.club) ? p.club : { days: [], minutes: 90 };
    p.club.days = days(p.club.days);
    p.club.minutes = Math.round(sanNum(p.club.minutes, 15, 300) ?? 90);
    sanField(p, "height", 120, 230);
    if (p.birthYear !== "" && p.birthYear != null) p.birthYear = sanNum(p.birthYear, 1900, 2100) ?? "";
    if (p.birth && !sanDate(p.birth)) p.birth = "";
    for (const k of ["planStart", "ackSafe", "autoLoadSince", "lastBackup"]) if (p[k] && !sanDate(String(p[k]).slice(0, 10))) delete p[k];
    p.limits = sanArr(p.limits).filter(sanKey);
    if (p.rwPromo != null && p.rwPromo !== 1) delete p.rwPromo;
    // Abgleich mit Ringwaage: Schalter und Zeitstempel (02.12.2026)
    if (p.rwSync != null) {
      const r = sanObj(p.rwSync) ? p.rwSync : {},
        o = {};
      if (r.on === true || r.on === false) o.on = r.on;
      if (r.auto === 1) o.auto = 1;
      for (const k of ["at", "last", "got"]) if (Number.isFinite(+r[k]) && +r[k] >= 0 && +r[k] < 4e12) o[k] = +r[k];
      if (typeof r.birth === "string" && (r.birth === "" || sanDate(r.birth))) o.birth = r.birth;
      if (["m", "f", "x"].includes(r.sex)) o.sex = r.sex;
      if (r.height === "" || (+r.height >= 120 && +r.height <= 230)) o.height = r.height === "" ? "" : String(+r.height);
      p.rwSync = o;
    }
    // (Teil 105) the chosen goal and its history
    // (Teil 114: with the ratings 1–5 and the measured review)
    const sfR = (o) => ({ ...(sfRate(o.r0) ? { r0: sfRate(o.r0) } : {}), ...(sfRate(o.r1) ? { r1: sfRate(o.r1) } : {}) }),
      sfMet = (m) =>
        sanObj(m)
          ? {
              n: sanNum(m.n, 0, 100) ?? 0,
              d: sanNum(m.d, 0, 100) ?? 0,
              ex: sanArr(m.ex)
                .filter((e) => sanObj(e) && EX[e.id] && typeof e.a === "string" && typeof e.b === "string")
                .slice(0, 2)
                .map((e) => ({ id: e.id, a: e.a.slice(0, 40), b: e.b.slice(0, 40) })),
            }
          : undefined;
    if (p.sfoc != null) p.sfoc = sanObj(p.sfoc) && sfKnown(p.sfoc.k) && sanDate(p.sfoc.start) ? { k: p.sfoc.k, start: p.sfoc.start, ...sfR(p.sfoc) } : null;
    // (Teil 136) the fighter the focus was set from – a name this version does not know (e.g. a fighter taken out of the
    // finder) is dropped, the focus itself stays
    if (p.sfF != null && !fdKnown(p.sfF)) delete p.sfF;
    if (p.fdHint !== undefined && p.fdHint !== 1) delete p.fdHint;
    // (Teil 145) the motivation: one of the six, else none (= the plan as before)
    if (p.motive !== undefined && !["sport", "fit", "look", "mob", "health", "balance"].includes(p.motive)) delete p.motive;
    // (Teil 149) the rounds at the bag per place
    if (p.bagMode !== undefined) {
      if (!p.bagMode || typeof p.bagMode !== "object" || Array.isArray(p.bagMode)) delete p.bagMode;
      else for (const k of Object.keys(p.bagMode)) if (!["home", "gym", "out", "studio"].includes(k) || !["mix", "more", "all"].includes(p.bagMode[k])) delete p.bagMode[k];
    }
    // (Teil 147) when the motivation was last asked on Heute
    // (Teil 153) the steps marked as difficult in the sheet of a form
    if (p.pmHard !== undefined) {
      if (!p.pmHard || typeof p.pmHard !== "object" || Array.isArray(p.pmHard)) delete p.pmHard;
      else
        for (const k of Object.keys(p.pmHard)) {
          const v = Array.isArray(p.pmHard[k]) ? [...new Set(p.pmHard[k].filter((i) => Number.isInteger(i) && i >= 1 && i <= 99))].sort((a, b) => a - b).slice(0, 12) : [];
          if (!/^(wt:\d|itf:[kd]\d)$/.test(k) || !v.length) delete p.pmHard[k];
          else p.pmHard[k] = v;
        }
    }
    if (p.motiveAsked !== undefined && !(typeof p.motiveAsked === "string" && /^\d{4}-\d{2}-\d{2}$/.test(p.motiveAsked))) delete p.motiveAsked;
    if (p.sfocHist != null)
      p.sfocHist = sanArr(p.sfocHist)
        .filter((x) => sanObj(x) && sfKnown(x.k) && sanDate(x.start) && sanDate(x.end))
        .map((x) => ({ k: x.k, start: x.start, end: x.end, ...sfR(x), ...(sfMet(x.met) ? { met: sfMet(x.met) } : {}) }))
        .slice(-20);
    if (p.sfocMig != null && p.sfocMig !== 1) delete p.sfocMig;
    // (Teil 120) the step of each bodyweight ladder: { push: { i, d } } – an unknown ladder, a step outside it or a bad date goes
    if (p.ladders != null) {
      const o = {};
      if (sanObj(p.ladders))
        for (const [k, v] of Object.entries(p.ladders))
          if (LADDERS[k] && sanObj(v) && Number.isInteger(v.i) && v.i >= 0 && v.i < LADDERS[k].steps.length && sanDate(v.d)) o[k] = { i: v.i, d: v.d, ...(v.v === 2 ? { v: 2 } : {}) };
      p.ladders = o;
    }
    // 6-week focus block (Prüfung 03.12.2026: was not checked – a wrong kind or date crashed the today page)
    if (p.block != null) {
      const b = p.block;
      if (sanObj(b) && ["end", "pow", "mob", "base", "fit"].includes(b.k) && sanDate(b.start) && (b.paused == null || sanDate(b.paused)))
        p.block = { k: b.k, start: b.start, paused: b.paused || null, ...(["fit", "look", "mob", "health", "balance"].includes(b.auto) ? { auto: b.auto } : {}) };
      else p.block = null;
    }
    if (p.blockHist != null)
      p.blockHist = sanArr(p.blockHist)
        .filter((x) => sanObj(x) && ["end", "pow", "mob", "base", "fit"].includes(x.k) && sanDate(x.start) && sanDate(x.end))
        .map((x) => ({ k: x.k, start: x.start, end: x.end, full: x.full === true }))
        .slice(-20);
    // music during round timers: false = interrupt, true = „Musik hat Vorrang“ (silent training, Teil 73)
    // 2 was „Weiterspielen, nur Glocke“ – since Teil 73 both keep-playing choices are „Musik hat Vorrang“ (true)
    if (p.mixMusic === 2) p.mixMusic = true;
    // the voice of the German calls (Teil 83): "m" Thorsten, "f" Kerstin
    if (p.callVoice != null && p.callVoice !== "m" && p.callVoice !== "f") delete p.callVoice;
    if (p.mixMusic != null && p.mixMusic !== true && p.mixMusic !== false) delete p.mixMusic;
    if (p.hide != null) {
      const h = {};
      if (sanObj(p.hide)) for (const k of ["deload", "relax", "why", "learn"]) if (p.hide[k] === true) h[k] = true;
      p.hide = h;
    }
    if (p.dlSkip != null) p.dlSkip = sanArr(p.dlSkip).filter((x) => typeof x === "string" && sanDate(x)).slice(-12);
    // (Teil 129) Form halten periods and the dates of the questions of the season
    if (p.keep != null) p.keep = sanArr(p.keep).map(keepSan).filter(Boolean).slice(-8);
    for (const k of ["keepAsk", "yrSeen", "nyAsk"]) if (p[k] != null && !(Number.isInteger(p[k]) && p[k] > 2000 && p[k] < 2200)) delete p[k];
    if (p.codes != null && typeof p.codes !== "boolean") delete p.codes; // (Teil 131) week overview: letter codes
    if (p.dlOn != null) p.dlOn = sanArr(p.dlOn).filter((x) => typeof x === "string" && sanDate(x)).slice(-12); // (Teil 128) started by hand
    p.comps = sanArr(p.comps).filter((c) => {
      if (!sanObj(c) || !sanDate(c.date)) return cnt.n++, false;
      if (typeof c.id !== "string") c.id = "c" + c.date.replace(/-/g, "");
      if (c.kind != null && !sanKey(c.kind)) c.kind = "comp";
      if (c.name != null) c.name = sanTxt(c.name, 120) ?? "";
      sanField(c, "wc", 20, 150);
      if (c.result != null) {
        // older versions kept the result as a free text ("2 von 3 gewonnen") – it stays a text
        if (typeof c.result === "string") c.result = c.result.slice(0, 500);
        else if (!sanObj(c.result)) delete c.result;
        else {
          const r = c.result;
          sanField(r, "wins", 0, 99);
          sanField(r, "bouts", 0, 99);
          if (r.place != null && !(typeof r.place === "string" || typeof r.place === "number") ) delete r.place;
          if (r.place != null) r.place = String(r.place).match(/^\s*(\d{1,3}|-)\s*$/) ? String(r.place).trim() : undefined;
          if (r.place === undefined) delete r.place;
          for (const k of ["good", "bad", "grade"]) if (r[k] != null) r[k] = sanTxt(r[k], 500) ?? "";
          if (r.passed != null && !["y", "n"].includes(r.passed)) delete r.passed;
        }
      }
      return true;
    });
    if (p.myc != null) p.myc = sanArr(p.myc).filter((m) => {
      if (!sanObj(m)) return cnt.n++, false;
      // (Teil 132) the sides set by hand stay with their technique
      const sd = Array.isArray(m.s) ? m.s : [],
        keep = sanArr(m.c)
          .map((x, i) => [x, sd[i] === "L" || sd[i] === "R" ? sd[i] : null])
          .filter(([x]) => typeof x === "string" && Object.prototype.hasOwnProperty.call(TECH, x));
      m.c = keep.map(([x]) => x);
      if (keep.some(([, s]) => s)) m.s = keep.map(([, s]) => s);
      else delete m.s;
      m.on = !!m.on;
      return true;
    });
    if (p.pack != null) {
      const pk = {};
      if (sanObj(p.pack))
        for (const [k, v] of Object.entries(p.pack))
          if (!SAN_BAD_KEYS.has(k) && sanObj(v)) pk[k] = { done: sanObj(v.done) ? Object.fromEntries(Object.entries(v.done).filter(([x]) => !SAN_BAD_KEYS.has(x))) : {}, extra: sanArr(v.extra).map((x) => sanTxt(x, 120)).filter((x) => x !== undefined) };
      p.pack = pk;
    }
    if (p.form != null) {
      const f = {};
      if (sanObj(p.form))
        for (const [d, v] of Object.entries(p.form))
          if (sanDate(d) && sanObj(v)) f[d] = { sleep: sanNum(v.sleep, 0, 2) ?? 1, energy: sanNum(v.energy, 0, 2) ?? 1 };
      p.form = f;
    }
    if (p.lowTime != null) p.lowTime = sanObj(p.lowTime) ? { on: !!p.lowTime.on, since: sanDate(p.lowTime.since) ? p.lowTime.since : iso(today()) } : null;
    if (p.ldClaims != null) {
      const c = {};
      if (sanObj(p.ldClaims))
        for (const [d, v] of Object.entries(p.ldClaims))
          if (sanDate(d) && sanObj(v)) c[d] = { to: sanDate(v.to) ? v.to : null, k: v.k === "x" ? "x" : "hard" };
      p.ldClaims = c;
    }
    if (p.tkd != null && sanObj(p.tkd)) {
      p.tkd.hist = sanArr(p.tkd.hist).filter((h) => sanObj(h) && sanDate(h.date));
      p.tkd.exams = sanArr(p.tkd.exams).filter((h) => sanObj(h) && sanDate(h.date));
    }
    return p;
  }
  function sanEntry(e, cnt) {
    if (!sanObj(e) || !sanDate(e.date)) return undefined;
    if (typeof e.id !== "string" || !e.id) e.id = "l" + e.date.replace(/-/g, "") + Math.random().toString(36).slice(2, 7);
    if (e.src != null && !["own", "club"].includes(e.src)) e.src = "own";
    if (e.type != null && !TYPES_OK.includes(e.type)) delete e.type;
    if (e.ck != null && !CK_OK.includes(e.ck)) delete e.ck;
    if (e.cv != null && !["fm", "ad"].includes(e.cv)) delete e.cv; // (Teil 154) which C unit it was
    if (e.rpe === "" || e.rpe == null) delete e.rpe;
    else sanField(e, "rpe", 0, 10);
    if (e.minutes != null) e.minutes = sanNum(e.minutes, 0, 600) ?? 0;
    if (e.note != null) e.note = sanTxt(e.note) ?? "";
    if (e.perf != null)
      e.perf = sanArr(e.perf).filter((p) => {
        if (!sanObj(p) || (!EX[p.id] && !sanKey(p.id))) return cnt.n++, false;
        // Teil 98: the sets of an exercise this version does not know are kept (a newer version may know it); every view
        // and the progression look exercises up and pass over unknown ones
        if (!EX[p.id]) cnt.bad++;
        p.sets = sanRows(p.sets);
        if (p.effort != null && !sanKey(p.effort)) delete p.effort;
        return true;
      });
    // (Teil 114) another unit of the day
    if (e.xtra != null && e.xtra !== true) delete e.xtra;
    // (Teil 129) easy movement (walk, sledging …)
    if (e.act != null && !MOVE_ACTS.includes(e.act)) delete e.act;
    // (Teil 114: a free run keeps its marker – before, every reload dropped it, so editing it lost the distance field)
    if (e.run === "free") {
      /* kept */
    } else if (e.run != null) {
      if (!sanObj(e.run)) delete e.run;
      else for (const k of Object.keys(e.run)) if (SAN_BAD_KEYS.has(k) || sanNum(e.run[k], 0, 100000) === undefined) delete e.run[k];
        else e.run[k] = sanNum(e.run[k], 0, 100000);
    }
    return e;
  }
  const SAN_ITEM_KINDS = ["ex", "round", "hard", "run", "exam"];
  /* Teil 98: an entry of a unit the app cannot show – not an object, an unknown kind, an exercise without a known id, a
     round without its kind, an exercise round / task / hardening item whose id this version does not know. Checked at
     run time, so nothing is changed in the stored data. */
  const itemBad = (it) =>
    !it ||
    typeof it !== "object" ||
    Array.isArray(it) ||
    (it.kind != null && !SAN_ITEM_KINDS.includes(it.kind)) ||
    ((it.kind == null || it.kind === "ex") && !(typeof it.id === "string" && EX[it.id])) ||
    (it.kind === "round" && (!sanKey(it.k) || (it.k === "ex" && !(typeof it.id === "string" && EX[it.id])) || (it.k === "task" && !TASKS.some((q) => q.id === it.id)) || (it.k === "form" && !(typeof it.fid === "string" && pmBuild(it.fid))) || (it.k === "ad" && (!(typeof it.pa === "string" && TECH[it.pa] && typeof it.pd === "string" && TECH[it.pd]) || [it.pa2, it.pd2].some((x) => x != null && !(typeof x === "string" && TECH[x])) || (it.sf != null && !fdKnown(it.sf)) || (it.lk != null && !(Array.isArray(it.lk) && it.lk.length <= 6 && it.lk.every((x) => typeof x === "string" && TECH[x]))))))) ||
    (it.kind === "hard" && !HARD.some((h) => h.id === it.id));
  function sanSession(s, ds, cnt) {
    // (Prüfung 03.12.2026) type null is no older shape (those lack the field) and can't be drawn – left out
    if (!sanObj(s) || s.type === null || (s.type != null && !TYPES_OK.includes(s.type)) || !Array.isArray(s.blocks)) return undefined;
    if (s.date != null && s.date !== ds && !sanDate(s.date)) delete s.date;
    if (s.sfoc != null && !sfKnown(s.sfoc)) delete s.sfoc; // (Teil 105) the goal the unit carried
    // (Teil 154) which C unit: Formen / Angriff & Abwehr
    if (s.cv != null && !["fm", "ad"].includes(s.cv)) delete s.cv;
    if (s.ad != null && !(sanObj(s.ad) && typeof s.ad.a === "string" && typeof s.ad.d === "string")) delete s.ad;
    // (Teil 153) the form unit: its forms
    if (s.fm != null && !(sanObj(s.fm) && typeof s.fm.id === "string" && sanKey(s.fm.id.replace(":", "_")))) delete s.fm;
    else if (s.fm && s.fm.rv != null && !(typeof s.fm.rv === "string" && sanKey(s.fm.rv.replace(":", "_")))) delete s.fm.rv;
    if (s.min != null) {
      const m = sanNum(s.min, 5, 300);
      if (m === undefined) delete s.min;
      else s.min = Math.round(m);
    }
    // Teil 98: a broken block keeps its place too (the ticks of the later blocks are "2.0", "3.1" …) – an empty placeholder
    s.blocks = s.blocks.map((b) => (sanObj(b) && Array.isArray(b.items) ? b : (cnt.bad++, { items: [], na: 1 })));
    for (const b of s.blocks) {
      sanField(b, "min", 0, 300);
      if (b.key != null && !sanKey(b.key)) delete b.key;
      if (b.lbl != null && !sanKey(b.lbl)) delete b.lbl;
      if (b.ivx != null && !sanKey(b.ivx)) delete b.ivx;
      if (b.sets != null) b.sets = sanTxt(b.sets, 200) ?? "";
      /* Teil 98 (Auftrag 09.12.2026, Abschnitt 10): a broken or unknown entry is no longer left out – the ticks ("0.2")
         and the entered sets hang on the position, so a gap would move them onto the next exercise. It stays where it is,
         reduced to a few safe fields, and is shown as "not available" (itemBad), cannot be started and is skipped by
         the player; the rest of the unit works as before. An id unknown to this version is kept, so a newer version
         that knows it shows the exercise again. */
      b.items = b.items.map((it) => {
        if (!sanObj(it)) return cnt.bad++, {};
        if (it.id != null && typeof it.id !== "string") delete it.id;
        if (itemBad(it) || (it.id != null && it.kind != null && it.kind !== "ex" && !sanKey(it.id))) {
          cnt.bad++;
          const o = {};
          if (sanKey(it.kind)) o.kind = it.kind;
          if (sanKey(it.id)) o.id = it.id; // (only a plain key – an id that is no plain key is no exercise of any version)
          if (sanKey(it.k)) o.k = it.k;
          return o;
        }
        for (const f of ["combo", "chain"]) if (it[f] != null) it[f] = sanArr(it[f]).filter((x) => typeof x === "string" && /^[a-z0-9_]{1,20}$/.test(x));
        if (it.k != null && !sanKey(it.k)) delete it.k;
        // (Teil 104) an angle pattern this version doesn't know: the round stays, without the pattern
        if (it.ang != null && !angKnown(it.ang)) delete it.ang;
        if (it.pt != null && it.pt !== 1) delete it.pt;
        for (const f of ["sw", "pw"]) if (it[f] != null && it[f] !== 1) delete it[f];
        // (01.12.2026: marks set by the planner – an own longer combination, a repeated partner block)
        if (it.mineLong != null && it.mineLong !== 1) delete it.mineLong;
        if (it.pb && sanObj(it.pb) && it.pb.rep != null && it.pb.rep !== 1) delete it.pb.rep;
        for (const f of ["sec", "w", "b", "sets", "reps"]) if (typeof it[f] !== "string") sanField(it, f, 0, 100000);
        // (Teil 153) the part of a form round
        if (it.k === "ad" && it.pc != null && !(Array.isArray(it.pc) && it.pc.every((x) => typeof x === "string" && TECH[x]))) it.pc = [];
        if (it.k === "form") for (const f of ["fa", "fb", "sp", "sn", "sc"]) if (it[f] != null && !(Number.isInteger(it[f]) && it[f] >= 1 && it[f] <= 99)) delete it[f];
        if (it.target != null) {
          if (!sanObj(it.target)) delete it.target;
          else for (const f of ["kg", "r", "s", "reps", "rL", "rR"]) sanField(it.target, f, 0, 100000);
        }
        return it;
      });
    }
    if (s.perf != null) {
      const pf = {};
      if (sanObj(s.perf)) for (const [k, v] of Object.entries(s.perf)) if (/^\d{1,3}\.\d{1,3}$/.test(k)) pf[k] = sanRows(v);
      s.perf = pf;
    }
    if (s.exerciseEffort != null) {
      const ef = {};
      if (sanObj(s.exerciseEffort)) for (const [k, v] of Object.entries(s.exerciseEffort)) if (/^\d{1,3}\.\d{1,3}$/.test(k) && sanKey(v)) ef[k] = v;
      s.exerciseEffort = ef;
    }
    if (s.notes != null) s.notes = sanArr(s.notes).map((x) => sanTxt(x, 500)).filter((x) => x !== undefined);
    if (s.rpe != null && !(typeof s.rpe === "string" && /^[0-9–\-. ]{1,12}$/.test(s.rpe))) delete s.rpe;
    if ("eq" in s) s.eq = sanArr(s.eq).filter(sanKey);
    for (const f of ["endu", "enduPick"]) if (s[f] != null && !sanKey(s[f])) delete s[f];
    if (s.loc != null && !sanKey(s.loc)) s.loc = "home";
    return s;
  }
  /* an override of one day: known fields checked, other simple fields kept (numbers, yes/no, short keys) */
  function sanOver(o, known) {
    if (!sanObj(o)) return undefined;
    const x = {};
    for (const [k, v] of Object.entries(o)) {
      if (SAN_BAD_KEYS.has(k)) continue;
      if (k in known) {
        const ok = known[k](v);
        if (ok !== undefined) x[k] = ok;
      } else if (typeof v === "number" ? isFinite(v) : typeof v === "boolean" || (typeof v === "string" && sanKey(v))) x[k] = v;
    }
    // (Prüfung 03.12.2026) „moved“ needs the day it moved to – without it the week could not be drawn
    if (x.off === "moved" && !x.to) return undefined;
    return Object.keys(x).length ? x : undefined;
  }
  const isIn = (list) => (v) => (list.includes(v) ? v : undefined),
    dateOr = (v) => (sanDate(v) ? v : undefined);
  /* the whole data set: returns the checked copy and how many entries were left out */
  function sanitizeData(d) {
    // (the same order of keys as the stored data, so a check never changes how the data is saved)
    const cnt = { n: 0, bad: 0 };
    d = sanObj(d) ? JSON.parse(JSON.stringify(d)) : {};
    const out = {
      v: 2,
      profile: sanProfile(d.profile, cnt),
      sessions: sanKeyMap(d.sessions, (s, ds) => sanSession(s, ds, cnt), cnt),
      log: sanArr(d.log)
        .map((e) => {
          const x = sanEntry(e, cnt);
          if (x === undefined) cnt.n++;
          return x;
        })
        .filter(Boolean),
      weights: sanArr(d.weights).filter((w) => {
        if (!sanObj(w) || !sanDate(w.date) || sanNum(w.kg, 10, 400) === undefined) return cnt.n++, false;
        w.kg = sanNum(w.kg, 10, 400);
        return true;
      }),
      tests: sanArr(d.tests).filter((x) => {
        if (!sanObj(x) || !sanDate(x.date) || sanNum(x.total, 0, 25) === undefined) return cnt.n++, false;
        x.total = sanNum(x.total, 0, 25);
        x.scores = sanObj(x.scores) ? Object.fromEntries(TCATS.map((k) => [k, sanNum(x.scores[k], 0, 5) ?? null])) : {};
        if (x.raw != null) x.raw = sanObj(x.raw) ? Object.fromEntries(Object.entries(x.raw).filter(([k]) => !SAN_BAD_KEYS.has(k) && sanKey(k)).map(([k, v]) => [k, sanNum(v, -100000, 100000) ?? null])) : {};
        return true;
      }),
      ov: sanDateMap(d.ov, (o) => sanOver(o, { t: isIn(TYPES_OK), off: isIn(["moved", "skip"]), to: dateOr, from: dateOr }), cnt),
      cov: sanDateMap(d.cov, (o) => sanOver(o, { on: (v) => (v ? true : undefined), min: (v) => sanNum(v, 15, 300), off: isIn(["moved", "cancel", "miss"]), to: dateOr, from: dateOr }), cnt),
      pauses: sanArr(d.pauses).filter((x) => {
        if (!sanObj(x) || !sanDate(x.from) || !(x.to == null || sanDate(x.to))) return cnt.n++, false;
        if (!["ill", "inj", "vac"].includes(x.why)) x.why = "ill";
        if (typeof x.id !== "string") x.id = "p" + x.from.replace(/-/g, "");
        return true;
      }),
      ko: sanDate(d.ko) ? d.ko : "",
    };
    return { data: out, dropped: cnt.n, bad: cnt.bad };
  }
