  /* ============ Teil 129: Form halten, Express-Einheit, Bewegung, Jahresrückblick, Neustart im Januar ============ */
  /* (Betreiber 21.12.2026: „bald kommen die Feiertage, da ist es mit Training schwer“ – „machen wir alles“; „nicht nur
     Feiertags-Zeitraum nennen … für Urlaub würde es doch auch zutreffen“)

     Form halten: a period with less training – not a break. n short units per week (2 or 3) of 20 or 30 minutes, at home
     or outside without equipment (or as usual); club training pauses unless it goes on. The units are the short-on-time
     ones (strength kept with two hard sets, technique with an interval finish, conditioning) – the intensity stays, only
     the volume goes down: that keeps strength and conditioning over a few weeks. The week streak counts the reduced plan,
     afterwards training goes on normally (no gentle return as after a break, the training never stopped).
     S.profile.keep: [{ id, from, to, why: fest|vac|trip|other, n: 2|3, min: 20|30, loc: home|out|norm, club: 0|1 }] */
  const KEEP_WHY = ["fest", "vac", "trip", "other"],
    KEEP_LOC = ["home", "out", "norm"],
    KEEP_MAX_DAYS = 62;
  const kpLg = () => (S.profile.lang === "en" ? "en" : "de");
  const KEEP_TXT = {
    de: {
      name: "Form halten",
      sub: "Feiertage, Urlaub, Reise: weniger trainieren, Form behalten",
      why: { fest: "Feiertage", vac: "Urlaub", trip: "Reise", other: "Sonstiges" },
      whyQ: "Wofür?",
      from: "Von",
      to: "Bis",
      nQ: "Einheiten pro Woche",
      minQ: "Dauer einer Einheit",
      locQ: "Wo?",
      loc: { home: "Zu Hause, ohne Geräte", out: "Draußen, ohne Geräte", norm: "Wie immer" },
      clubQ: "Vereinstraining",
      club: { 0: "Pausiert", 1: "Läuft weiter" },
      how: "Kein Pausieren: Du trainierst weiter, nur weniger und kürzer. Die Intensität bleibt, nur der Umfang sinkt – so hältst du Kraft und Kondition über ein paar Wochen. Deine Wochen-Serie zählt den kleineren Plan, danach geht es normal weiter.",
      save: "Speichern",
      del: "Löschen",
      add: "Zeitraum eintragen",
      edit: "Ändern",
      end: "Beenden",
      move: "Bewegung eintragen",
      errDates: "Bitte Beginn und Ende angeben (höchstens zwei Monate, das Ende nicht in der Vergangenheit).",
      saved: "Gespeichert – die offenen Einheiten wurden neu geplant.",
      ended: "Beendet – ab jetzt wieder der normale Plan.",
      now: (k, to) => `${KEEP_TXT.de.why[k.why]}: Form halten bis ${to} – ${k.n} kurze Einheiten pro Woche à ${k.min} Min.${kpLoc(k, "de")}${k.club ? "" : ", Vereinstraining pausiert"}. Danach geht es normal weiter.`,
      soon: (k, from) => `Ab ${from}: ${KEEP_TXT.de.why[k.why]} – Form halten.`,
      list: (k, a, b) => `${KEEP_TXT.de.why[k.why]} · ${a} – ${b} · ${k.n}× ${k.min} Min.`,
      ask: "Die Feiertage kommen: Willst du in der Zeit weniger und kürzer trainieren? Mit „Form halten“ plant Ringzeit nur ein paar kurze Einheiten – zu Hause, ohne Geräte.",
      askYes: "Eintragen",
      askNo: "Nein danke",
      note: (n, m) => `Form halten: ${n} kurze Einheiten pro Woche à ${m} Min. – das Wichtigste bleibt, die Intensität auch.`,
    },
    en: {
      name: "Keep your form",
      sub: "Holidays, vacation, travel: train less, keep your form",
      why: { fest: "Holidays", vac: "Vacation", trip: "Travel", other: "Other" },
      whyQ: "What for?",
      from: "From",
      to: "To",
      nQ: "Sessions per week",
      minQ: "Length of a session",
      locQ: "Where?",
      loc: { home: "At home, no equipment", out: "Outside, no equipment", norm: "As usual" },
      clubQ: "Club training",
      club: { 0: "Paused", 1: "Goes on" },
      how: "Not a break: you keep training, just less and shorter. The intensity stays, only the volume goes down – that keeps strength and conditioning over a few weeks. Your week streak counts the smaller plan, afterwards training goes on normally.",
      save: "Save",
      del: "Delete",
      add: "Add a period",
      edit: "Change",
      end: "End",
      move: "Log movement",
      errDates: "Please set a start and an end (two months at most, the end not in the past).",
      saved: "Saved – the open sessions were planned again.",
      ended: "Ended – back to the normal plan.",
      now: (k, to) => `${KEEP_TXT.en.why[k.why]}: keeping your form until ${to} – ${k.n} short sessions a week of ${k.min} min${kpLoc(k, "en")}${k.club ? "" : ", club training paused"}. Afterwards training goes on normally.`,
      soon: (k, from) => `From ${from}: ${KEEP_TXT.en.why[k.why]} – keeping your form.`,
      list: (k, a, b) => `${KEEP_TXT.en.why[k.why]} · ${a} – ${b} · ${k.n}× ${k.min} min`,
      ask: "The holidays are coming: do you want to train less and shorter during that time? With “Keep your form” Ringzeit plans just a few short sessions – at home, without equipment.",
      askYes: "Set it up",
      askNo: "No thanks",
      note: (n, m) => `Keeping your form: ${n} short sessions a week of ${m} min – the essentials stay, and so does the intensity.`,
    },
  };
  const kpT = () => KEEP_TXT[kpLg()];
  // the place in a sentence: „, zu Hause, ohne Geräte“ – nothing for „as usual“
  const kpLoc = (k, lg) => (k.loc === "norm" ? "" : ", " + KEEP_TXT[lg].loc[k.loc].charAt(0).toLowerCase() + KEEP_TXT[lg].loc[k.loc].slice(1));
  const keepList = () => (Array.isArray(S.profile.keep) ? S.profile.keep : []);
  const keepOn = (ds) => (ds ? keepList().find((x) => ds >= x.from && ds <= x.to) || null : null);
  /* the units of the week of ds inside the period: spread over the training days in it (other days only when the period
     covers at least 3 days of the week and none of them is a training day) */
  function keepDays(ds) {
    const k = keepOn(ds);
    if (!k) return null;
    const mon = monday(parse(ds)),
      inK = [0, 1, 2, 3, 4, 5, 6].map((i) => iso(addDays(mon, i))).filter((d) => keepOn(d) === k),
      base = dayTypes();
    let cand = inK.filter((d) => base[wd(d)]);
    if (!cand.length && inK.length >= 3) cand = inK;
    // n per 7 days of the period, rounded over the whole period: a week gets what the period up to its end is due minus
    // what the weeks before got (a part week at the start or the end takes its share, no more)
    const before = Math.max(0, daysBetween(parse(k.from), mon)),
      due = (d) => Math.round((k.n * d) / 7),
      n = Math.min(cand.length, due(before + inK.length) - due(before)),
      pick = n <= 0 ? [] : n === 1 ? [cand[Math.floor((cand.length - 1) / 2)]] : Array.from({ length: n }, (_, i) => cand[Math.round((i * (cand.length - 1)) / (n - 1))]),
      // strength first (kept with little volume), then technique with an interval finish, then conditioning; children
      // and teens technique first
      order = ageGroup() === "kids" || young() ? ["T", "S", "T"] : ["S", "T", "K"],
      m = {};
    pick.forEach((d, i) => (m[d] = order[i % 3]));
    return m;
  }
  const keepType = (ds) => (keepDays(ds) || {})[ds] || null;
  function keepNote(ds) {
    const k = keepOn(ds);
    return k ? kpT().note(k.n, k.min) : "";
  }
  function keepSan(x) {
    if (!sanObj(x)) return null;
    const from = sanDate(x.from) ? x.from : null,
      to = sanDate(x.to) ? x.to : null;
    if (!from || !to || to < from) return null;
    return {
      id: typeof x.id === "string" && /^[\w-]{1,24}$/.test(x.id) ? x.id : "k" + from.replace(/-/g, ""),
      from,
      to,
      why: KEEP_WHY.includes(x.why) ? x.why : "other",
      n: x.n === 3 ? 3 : 2,
      min: x.min === 30 ? 30 : 20,
      loc: KEEP_LOC.includes(x.loc) ? x.loc : "home",
      club: x.club ? 1 : 0,
    };
  }
  /* Today: the running period (always on top), one that starts within a week */
  function keepTodayHtml() {
    const td = iso(today()),
      T = kpT(),
      k = keepOn(td);
    const btn = (v, l) => `<button type="button" class="btn ghost" data-keep="${v}">${esc(l)}</button>`;
    if (k)
      return `<div class="note act"><span>${esc(T.now(k, fmtDate(k.to)))}</span><span class="minirow">${btn("edit:" + k.id, T.edit)}${btn("end:" + k.id, T.end)}<button type="button" class="btn ghost" data-xtra="${td}">${esc(T.move)}</button></span></div>`;
    const nx = keepList().find((x) => x.from > td && daysBetween(today(), parse(x.from)) <= 7);
    return nx ? `<div class="note"><span>${esc(T.soon(nx, fmtDate(nx.from)))}</span><span class="minirow">${btn("edit:" + nx.id, T.edit)}</span></div>` : "";
  }
  /* the holiday season: from 14 to 27 December one question, unless a period covers the days around Christmas */
  function keepAskHtml() {
    const d = today(),
      m = d.getMonth() + 1,
      day = d.getDate(),
      y = d.getFullYear();
    if (m !== 12 || day < 14 || day > 27 || S.profile.keepAsk === y || S.profile.example) return "";
    if (keepList().some((x) => x.to >= `${y}-12-24` && x.from <= `${y + 1}-01-01`)) return "";
    const T = kpT();
    return `<div class="note act"><span>${esc(T.ask)}</span><span class="minirow"><button type="button" class="btn ghost" data-keep="ask">${esc(T.askYes)}</button><button type="button" class="btn ghost" data-keep="no">${esc(T.askNo)}</button></span></div>`;
  }
  /* the profile (Alltag & Pausen): the periods from today on, a button for a new one */
  function keepProfHtml() {
    const T = kpT(),
      td = iso(today()),
      cur = keepList().filter((x) => x.to >= td);
    return `<div class="panel"><div class="field"><span class="lab">${esc(T.name)}</span><span class="sub">${esc(T.sub)}</span>${cur
      .map((x) => `<div class="row"><span style="flex:1">${esc(T.list(x, fmtDate(x.from), fmtDate(x.to)))}</span><button type="button" class="btn ghost" data-keep="edit:${x.id}">${esc(T.edit)}</button></div>`)
      .join("")}<button type="button" class="btn sec" data-keep="new" style="align-self:flex-start">${esc(T.add)}</button></div></div>`;
  }
  function keepSheetHtml(o) {
    const T = kpT(),
      seg = (k, opts, cls = "") =>
        `<div class="seg${cls}">${opts.map(([v, l]) => `<button type="button" data-keep="${k}:${v}" aria-pressed="${String(o[k]) === String(v)}">${esc(l)}</button>`).join("")}</div>`;
    let h = `<h3>${esc(T.name)}</h3><p class="sub">${esc(T.how)}</p>`;
    h += `<div class="lab">${esc(T.whyQ)}</div>${seg("why", KEEP_WHY.map((k) => [k, T.why[k]]), " g2")}`;
    h += `<label class="lab" for="kpFrom">${esc(T.from)}</label><input id="kpFrom" type="date" value="${esc(o.from || "")}"><label class="lab" for="kpTo">${esc(T.to)}</label><input id="kpTo" type="date" value="${esc(o.to || "")}">`;
    h += `<div class="lab">${esc(T.nQ)}</div>${seg("n", [[2, "2"], [3, "3"]])}`;
    h += `<div class="lab">${esc(T.minQ)}</div>${seg("min", [[20, "20 " + t("min")], [30, "30 " + t("min")]])}`;
    h += `<div class="lab">${esc(T.locQ)}</div>${seg("loc", KEEP_LOC.map((k) => [k, T.loc[k]]), " g1")}`;
    if (((S.profile.club || {}).days || []).length) h += `<div class="lab">${esc(T.clubQ)}</div>${seg("club", [[0, T.club[0]], [1, T.club[1]]])}`;
    if (o.err) h += `<div class="note warn" role="alert">${esc(o.err)}</div>`;
    h += `<div class="acts2">${o.id ? `<button type="button" class="btn sec" data-keep="del">${esc(T.del)}</button>` : `<button type="button" class="btn sec" data-sx="close">${esc(t("cancel"))}</button>`}<button type="button" class="btn" data-keep="save">${esc(T.save)}</button></div>`;
    return h;
  }
  function keepRead(o) {
    const v = (id) => {
      const e = document.getElementById(id);
      return e ? e.value : undefined;
    };
    // (an empty field keeps the value – the date pickers never send an empty date on purpose)
    if (v("kpFrom")) o.from = v("kpFrom");
    if (v("kpTo")) o.to = v("kpTo");
  }
  function keepStore(list) {
    S.profile.keep = list;
    if (draft) draft.keep = JSON.parse(JSON.stringify(list));
    loadCache = {};
    dropOpenSessions(iso(today()));
    ui.setup = null;
    store.save();
  }
  function keepOpen(x) {
    const td = iso(today()),
      y = today().getFullYear();
    openSheet(
      x
        ? { kind: "keep", ...JSON.parse(JSON.stringify(x)) }
        : { kind: "keep", id: null, why: "vac", from: td, to: iso(addDays(today(), 13)), n: 2, min: 20, loc: "home", club: 0, ...(ui.keepFest ? { why: "fest", from: td > `${y}-12-24` ? td : `${y}-12-24`, to: `${y + 1}-01-01` } : {}) },
    );
    ui.keepFest = false;
  }
  function keepAction(v) {
    const T = kpT(),
      [a, val] = String(v).split(":"),
      td = iso(today()),
      o = ui.sheet;
    if (a === "new") return keepOpen(null);
    if (a === "ask") {
      ui.keepFest = true;
      return keepOpen(null);
    }
    if (a === "no") {
      S.profile.keepAsk = today().getFullYear();
      if (draft) draft.keepAsk = S.profile.keepAsk;
      store.save();
      return render();
    }
    if (a === "edit") {
      const x = keepList().find((q) => q.id === val);
      return x ? keepOpen(x) : undefined;
    }
    if (a === "end") {
      const x = keepList().find((q) => q.id === val);
      if (!x) return;
      // ended today: the period stops yesterday (or goes when it began today or later)
      keepStore(x.from >= td ? keepList().filter((q) => q !== x) : keepList().map((q) => (q === x ? { ...q, to: iso(addDays(today(), -1)) } : q)));
      toast(T.ended);
      return render();
    }
    if (!o || o.kind !== "keep") return;
    keepRead(o);
    if (["why", "n", "min", "loc", "club"].includes(a)) {
      o[a] = a === "n" || a === "min" || a === "club" ? +val : val;
      o.err = "";
      return renderSheet();
    }
    if (a === "del") {
      keepStore(keepList().filter((q) => q.id !== o.id));
      closeSheet();
      toast(T.ended);
      return render();
    }
    if (a === "save") {
      let from = sanDate(o.from) ? o.from : null,
        to = sanDate(o.to) ? o.to : null;
      if (from && to && to < from) [from, to] = [to, from];
      if (!from || !to || to < td || daysBetween(parse(from), parse(to)) > KEEP_MAX_DAYS) {
        o.err = T.errDates;
        return renderSheet();
      }
      const x = keepSan({ ...o, from, to, id: o.id || "k" + Date.now().toString(36) });
      // a period overlapping another one replaces it; finished ones older than a year go
      const old = keepList().filter((q) => q.id !== x.id && !(q.from <= to && q.to >= from) && q.to >= iso(addDays(today(), -365)));
      keepStore(old.concat(x).sort((p, q) => p.from.localeCompare(q.from)).slice(-8));
      closeSheet();
      toast(T.saved);
      return render();
    }
  }

  /* ---------- Express unit (15 minutes) ----------
     The jump form first, then the strength exercise to pump out (as in the strength units, Teil 122), then three short
     shadow or bag rounds. On the unit page one tap: „Nur 15 Minuten“; back to the usual length the same way. */
  const XP_MIN = 15;
  const XP_TXT = {
    de: {
      chip: "Nur 15 Minuten",
      chipS: "Express: Sprung und Kraft, dann drei kurze Runden",
      on: "Express-Einheit",
      onS: "Zurück zur normalen Länge",
      note: "Express-Einheit: 15 Minuten, das Wichtigste – zuerst Sprung und Kraft, solange du frisch bist, dann drei kurze Runden. Lieber kurz als gar nicht.",
    },
    en: {
      chip: "Just 15 minutes",
      chipS: "Express: jumps and strength, then three short rounds",
      on: "Express session",
      onS: "Back to the usual length",
      note: "Express session: 15 minutes of the essentials – jumps and strength first while you are fresh, then three short rounds. Short beats nothing.",
    },
  };
  const xpT = () => XP_TXT[kpLg()];
  function xpChipBtn(sess) {
    const X = xpT(),
      on = !!(sess && sess.xp);
    return `<button type="button" class="btn sec lowchip" data-xp="${on ? "off" : "on"}" aria-pressed="${on}"><span class="lowic" aria-hidden="true">⚡</span><span>${esc(on ? X.on : X.chip)}</span></button>`;
  }
  function xpChipHtml(ds, sess) {
    const X = xpT(),
      on = !!(sess && sess.xp);
    return `<div class="lowrow"><button type="button" class="btn sec lowchip" data-xp="${on ? "off" : "on"}" aria-pressed="${on}"><span class="lowic" aria-hidden="true">⚡</span><span>${esc(on ? X.on : X.chip)}</span></button><span class="sub">${esc(on ? X.onS : X.chipS)}</span></div>`;
  }
  function xpAction(v) {
    const d = ui.sel;
    if (!d || !ui.setup || doneOn(d)) return;
    const s = S.sessions[d];
    if (s && (s.flow || (s.perf && Object.keys(s.perf).length))) return; // a begun unit stays as it is
    if (v === "on") {
      if (ui.setup.type === "M") ui.setup.type = "T";
      ui.setup.min = XP_MIN;
    } else ui.setup.min = sessMin(ui.setup.type, d);
    return rebuildFromSetup(d);
  }
  /* built inside buildSessionCore (D ≤ 15, not mobility): warm-up 3 · strength with the jump form before 4 · three rounds
     6 · cool-down 2 minutes */
  function xpBlocks(dateStr, loc, eq, used, machines, soft) {
    const ka = kidAge(),
      w = ka != null && ka <= 9 ? 60 : 90,
      b = 30,
      warm = pickEx("warm", 2, loc, eq, used),
      lift = strengthBasics(2, loc, eq, used, machines);
    // the jump or clap form before the exercise – adults, not in the taper/recovery or after a KO, not with physical work
    if (!soft && !young() && ageGroup() !== "kids" && (S.profile.work || "") !== "phys")
      for (const it of lift) {
        const pre = plyoFor(it.id, loc, eq, dateStr, used);
        if (pre) {
          it.pre = pre;
          used.add(pre);
        }
      }
    const rounds = fightRounds("T", 3, loc, eq, null, 1);
    return [
      { key: "warm", min: 3, items: warm },
      { key: "str", min: 4, items: lift, sets: "2×" },
      { key: "main", min: Math.ceil((rounds.length * (w + b) - b) / 60), rounds: true, w, b, items: rounds },
      { key: "cool", min: 2, items: pickEx("cool", 2, loc, eq, used) },
    ];
  }

  /* ---------- Movement on a free day ----------
     A walk, sledging, skating, hiking, swimming, cycling: logged as an easy additional unit (conditioning, effort 2,
     marked act) – it counts for the load, not as the unit of the day. */
  const MOVE_ACTS = ["walk", "sled", "skate", "hike", "swim", "bike"];
  const MOVE_TXT = {
    de: { lab: "Lockere Bewegung", sub: "Spaziergang, Rodeln & Co. zählen als lockere Bewegung – für die Belastung, nicht als Einheit des Tages.", acts: { walk: "Spaziergang", sled: "Rodeln", skate: "Eislaufen", hike: "Wandern", swim: "Schwimmen", bike: "Radfahren" } },
    en: { lab: "Easy movement", sub: "A walk, sledging and the like count as easy movement – towards the load, not as the session of the day.", acts: { walk: "Walk", sled: "Sledging", skate: "Skating", hike: "Hiking", swim: "Swimming", bike: "Cycling" } },
  };
  const mvT = () => MOVE_TXT[kpLg()];
  const moveName = (e) => (e && e.act && mvT().acts[e.act]) || "";
  function moveChipsHtml(o) {
    const M = mvT();
    return `<div class="lab">${esc(M.lab)}</div><div class="seg g3">${MOVE_ACTS.map((k) => `<button type="button" data-mvact="${k}" aria-pressed="${o.act === k}">${esc(M.acts[k])}</button>`).join("")}</div><span class="sub">${esc(M.sub)}</span>`;
  }

  /* ---------- Year in review (27 December – 10 January) ---------- */
  const YR_TXT = {
    de: {
      card: (y) => `Dein Trainingsjahr ${y} – schau dir deinen Rückblick an.`,
      open: "Ansehen",
      title: (y) => `Dein Jahr ${y}`,
      own: "Eigene Einheiten",
      club: "Vereinstrainings",
      hours: "Stunden Training",
      rounds: "Runden",
      streak: "Längste Serie (Wochen)",
      move: "Mal lockere Bewegung",
      month: "Stärkster Monat",
      day: "Lieblingstag",
      type: "Am häufigsten",
      test: (d) => `Fitnesstest: ${d > 0 ? "+" : ""}${d} Punkte vom ersten bis zum letzten Test des Jahres.`,
      comps: (n, w) => `Wettkämpfe: ${n}${w != null ? ` · ${w} gewonnene Kämpfe` : ""}.`,
      grades: (n) => `Bestandene Prüfungen: ${n}.`,
      none: "In diesem Jahr ist noch keine Einheit eingetragen.",
      bye: (y) => `Danke fürs Dranbleiben. Auf ein starkes ${y}!`,
      prog: (y) => `Jahresrückblick ${y}`,
    },
    en: {
      card: (y) => `Your training year ${y} – have a look at your review.`,
      open: "Open",
      title: (y) => `Your year ${y}`,
      own: "Own sessions",
      club: "Club trainings",
      hours: "Hours of training",
      rounds: "Rounds",
      streak: "Longest streak (weeks)",
      move: "Times easy movement",
      month: "Strongest month",
      day: "Favourite day",
      type: "Most often",
      test: (d) => `Fitness test: ${d > 0 ? "+" : ""}${d} points from the first to the last test of the year.`,
      comps: (n, w) => `Competitions: ${n}${w != null ? ` · ${w} bouts won` : ""}.`,
      grades: (n) => `Gradings passed: ${n}.`,
      none: "No session logged this year yet.",
      bye: (y) => `Thanks for sticking with it. Here's to a strong ${y}!`,
      prog: (y) => `Year in review ${y}`,
    },
  };
  const yrT = () => YR_TXT[kpLg()];
  // the year shown: December → this year, January → last year
  const yrYear = (d = today()) => (d.getMonth() === 11 ? d.getFullYear() : d.getFullYear() - 1);
  const yrWindow = (d = today()) => (d.getMonth() === 11 && d.getDate() >= 27) || (d.getMonth() === 0 && d.getDate() <= 10);
  function yearStats(y) {
    const a = `${y}-01-01`,
      b = `${y}-12-31`,
      log = S.log.filter((e) => e && e.date >= a && e.date <= b),
      own = log.filter(mainOwn),
      club = log.filter((e) => e.src === "club"),
      move = log.filter((e) => e.act),
      mins = log.reduce((s, e) => s + (Number.isFinite(e.minutes) ? e.minutes : 0), 0),
      rounds = own.reduce((s, e) => s + (Number.isFinite(e.rounds) ? e.rounds : 0), 0),
      byM = new Array(12).fill(0),
      byD = new Array(7).fill(0),
      byT = {};
    for (const e of own.concat(club)) {
      byM[+e.date.slice(5, 7) - 1]++;
      byD[wd(e.date)]++;
    }
    for (const e of own) byT[e.type] = (byT[e.type] || 0) + 1;
    const top = (arr) => (Math.max(...arr) > 0 ? arr.indexOf(Math.max(...arr)) : -1),
      tTop = Object.entries(byT).sort((p, q) => q[1] - p[1])[0];
    // the longest run of complete weeks in the year (weeks with a break are skipped, as in the week streak)
    let best = 0,
      run = 0;
    const end = parse(b < iso(today()) ? b : iso(today()));
    for (let w = monday(parse(a)); w <= end; w = addDays(w, 7)) {
      const x = weekPlan(w);
      if (x.paused >= 4) continue;
      if (x.planned && x.done >= x.planned) best = Math.max(best, ++run);
      else run = 0;
    }
    // fitness test: the shared areas of the first and the last complete test of the year
    const SH = ["str", "spd", "end", "flx"],
      tests = (S.tests || []).filter((x) => x && x.date >= a && x.date <= b && x.scores && SH.every((k) => Number.isFinite(x.scores[k]))).sort((p, q) => p.date.localeCompare(q.date)),
      sum = (x) => SH.reduce((s, k) => s + x.scores[k], 0),
      comps = (S.profile.comps || []).filter((c) => c && c.date >= a && c.date <= b && c.date <= iso(today())),
      fights = comps.filter((c) => c.kind !== "grade"),
      wins = fights.filter((c) => c.result && Number.isFinite(c.result.wins)),
      grades = comps.filter((c) => c.kind === "grade" && c.result && c.result.passed === "y").length;
    return {
      own: own.length,
      club: club.length,
      hours: Math.round(mins / 6) / 10,
      rounds,
      streak: best,
      move: move.length,
      month: top(byM),
      day: top(byD),
      type: tTop ? tTop[0] : null,
      test: tests.length >= 2 ? sum(tests[tests.length - 1]) - sum(tests[0]) : null,
      comps: fights.length,
      wins: wins.length ? wins.reduce((s, c) => s + c.result.wins, 0) : null,
      grades,
    };
  }
  function yearCardHtml() {
    const y = yrYear();
    if (!yrWindow() || S.profile.yrSeen === y || S.profile.example || !S.log.some((e) => e && e.date && e.date.startsWith(String(y)))) return "";
    return `<div class="note act"><span>${esc(yrT().card(y))}</span><span class="minirow"><button type="button" class="btn ghost" data-yr="${y}">${esc(yrT().open)}</button></span></div>`;
  }
  function yearSheetHtml(o) {
    const Y = yrT(),
      y = o.y,
      s = yearStats(y),
      de = kpLg() === "de",
      months = de ? ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"] : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    let h = `<h3>${esc(Y.title(y))}</h3>`;
    if (!s.own && !s.club) return h + `<p class="sub">${esc(Y.none)}</p><div class="acts2"><button type="button" class="btn" data-sx="close">${t("close")}</button></div>`;
    const tile = (v, k) => `<div class="stat"><div class="v">${esc(v)}</div><div class="k">${esc(k)}</div></div>`;
    h += `<div class="stats">${tile(s.own, Y.own)}${tile(s.club, Y.club)}${tile(numF(s.hours), Y.hours)}</div>`;
    h += `<div class="stats">${tile(s.rounds, Y.rounds)}${tile(s.streak, Y.streak)}${tile(s.move, Y.move)}</div>`;
    const rows = [];
    if (s.month >= 0) rows.push(`${Y.month}: ${months[s.month]}`);
    if (s.day >= 0) rows.push(`${Y.day}: ${t("weekday")[s.day]}`);
    if (s.type) rows.push(`${Y.type}: ${t("types")[s.type] || s.type}`);
    if (s.test != null) rows.push(Y.test(s.test));
    if (s.comps) rows.push(Y.comps(s.comps, s.wins));
    if (s.grades) rows.push(Y.grades(s.grades));
    h += rows.map((r) => `<p class="sub" style="margin:4px 0">${esc(r)}</p>`).join("");
    h += `<p><b>${esc(Y.bye(y + 1))}</b></p><div class="acts2"><button type="button" class="btn" data-sx="close">${t("close")}</button></div>`;
    return h;
  }
  function yearOpen(y) {
    S.profile.yrSeen = +y;
    if (draft) draft.yrSeen = +y;
    store.save();
    openSheet({ kind: "year", y: +y });
    render();
  }

  /* ---------- A new start in January (1 – 14 January) ----------
     After the holidays the form has changed: the fitness test sets the units to it again, and the focus can be checked. */
  const NY_TXT = {
    de: { card: "Neues Jahr, neuer Start: Mach den Fitnesstest – dann passen die Einheiten wieder zu deiner Form nach den Feiertagen. Und schau, ob dein Schwerpunkt noch stimmt.", test: "Zum Test", focus: "Schwerpunkt", later: "Später" },
    en: { card: "New year, new start: take the fitness test – then the sessions fit your form after the holidays again. And check whether your focus still fits.", test: "To the test", focus: "Focus", later: "Later" },
  };
  function newYearHtml() {
    const d = today(),
      y = d.getFullYear();
    if (d.getMonth() !== 0 || d.getDate() > 14 || S.profile.nyAsk === y || S.profile.example || S.log.length < 3) return "";
    if ((S.tests || []).some((x) => x && x.date >= `${y}-01-01`)) return "";
    const N = NY_TXT[kpLg()];
    return `<div class="note act"><span>${esc(N.card)}</span><span class="minirow"><button type="button" class="btn ghost" data-tab="test">${esc(N.test)}</button><button type="button" class="btn ghost" data-ny="focus">${esc(N.focus)}</button><button type="button" class="btn ghost" data-ny="later">${esc(N.later)}</button></span></div>`;
  }
  function newYearAction(v) {
    if (v === "later") {
      S.profile.nyAsk = today().getFullYear();
      if (draft) draft.nyAsk = S.profile.nyAsk;
      store.save();
      return render();
    }
    if (v === "focus") {
      ui.tab = "profile";
      ui.profSec = "train";
      ui.profSub = "focus";
      draft = null;
      render(true);
      window.scrollTo(0, 0);
    }
  }
