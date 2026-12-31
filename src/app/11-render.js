  /* ============ Render ============ */
  /* what the plan is called in headers: the discipline, or the sport when it has none (boxing) */
  const discLabel = (p = S.profile) =>
    p.sport === "boxing"
      ? t("sportNames").boxing
      : p.sport === "taekwondo"
        ? `${t("sportNames").taekwondo} ${t("tkd").styles[(p.tkd && p.tkd.style) || "wt"]}`
        : t("disc")[p.disc];
  function eyebrow() {
    const p = S.profile,
      label = discLabel(p);
    const dl = weekLoad().deload;
    return `<div class="eyebrow"><i></i>${esc(label)} · ${t("phases")[phaseInfo().phase]}${dl ? ` · <em>${t("deload")}</em>` : ""}</div>`;
  }
  function header(title) {
    const lg = S.profile.lang;
    // (Teil 130) the page tip of the first visit right under the title
    return `<div class="top"><div>${eyebrow()}<h1>${esc(title)}</h1></div>
 <div class="topr">${helpBtn()}<div class="lang" role="group" aria-label="${t("lang")}"><button type="button" data-lang="de" aria-pressed="${lg === "de"}">DE</button><button type="button" data-lang="en" aria-pressed="${lg === "en"}">EN</button></div></div></div>` + pageTipHtml();
  }
  function ruleTags() {
    const p = S.profile;
    if (p.sport === "boxing" || p.sport === "taekwondo") return ""; // boxing: rules are linked in the session, not shown as kickboxing tags
    const r = t("rules")[p.disc];
    return `<div class="tags"><span class="tg ok">${r[0]}</span>${r[1].map((x) => `<span class="tg no">${x}</span>`).join("")}${r[2].map((x) => `<span class="tg">${x}</span>`).join("")}</div>`;
  }
  /* Hinweise, die man mit × dauerhaft ausblendet (Betreiber 01.12.2026); zurück im Profil unter App & Daten › Hinweise.
     "learn" nutzt dazu das alte progressInfoSeen, "starter" das alte starterHide – so bleibt ein früheres Ausblenden gültig. */
  // the reason of this week's deload (Teil 128: also started by hand)
  const dlWhyTxt = (why) => (why === "rpe" ? t("deloadRpe") : why === "acwr" ? t("deloadAcwr") : why === "proj" ? t("deloadProj") : why === "man" ? t("deloadMan") : t("deloadPlan"));
  /* (Teil 128, Betreiber 19.12.2026) the profile: this week's deload state, end it or start one by hand, the next planned one –
     always there, also when the note on Today is hidden */
  function dlProfHtml() {
    const D = t("dlSkip"),
      load = weekLoad(),
      nx = deloadNext();
    let h = `<div class="panel"><div class="field"><span class="lab">${esc(D.lab)}</span>`;
    if (load.deload) {
      h += `<b>${esc(D.now)}</b><span class="sub">${esc(dlWhyTxt(load.why))}</span>`;
      h +=
        load.why === "man"
          ? `<button type="button" class="btn sec" data-dlskip="manoff" style="align-self:flex-start">${esc(D.end)}</button>`
          : ui.dlAsk && load.why !== "plan"
            ? `<b>${esc(D.ask)}</b><span class="minirow"><button type="button" class="btn ghost" data-dlskip="force">${esc(D.force)}</button><button type="button" class="btn ghost" data-dlskip="cancel">${esc(D.cancel)}</button></span>`
            : `<button type="button" class="btn sec" data-dlskip="on" style="align-self:flex-start">${esc(D.end)}</button>`;
    } else if (load.skipped) h += `<b>${esc(D.offS)}</b><button type="button" class="btn sec" data-dlskip="undo" style="align-self:flex-start">${esc(D.undo)}</button>`;
    else {
      h += `<b>${esc(D.none)}</b>`;
      h += deloadCanStart() ? `<button type="button" class="btn sec" data-dlskip="start" style="align-self:flex-start">${esc(D.start)}</button>` : `<span class="sub">${esc(D.soft)}</span>`;
    }
    if (nx) h += `<span class="sub">${esc(D.next(fmtDate(nx)))}</span>`;
    return h + `<span class="sub">${esc(D.how)}</span></div></div>`;
  }
  // (Teil 130, Betreiber: „alles was man nicht will soll entfernt werden können“) also the page tips, the quick switches
  // of a unit, the week question, the season cards and „Was ist neu“
  const HINT_KEYS = ["tips", "starter", "chips", "weekcheck", "season", "news", "deload", "relax", "why", "learn"];
  function hintOn(k) {
    const p = S.profile;
    if (k === "starter") return !p.starterHide;
    if (k === "learn" && p.progressInfoSeen) return false;
    return !(p.hide && p.hide[k]);
  }
  function setHint(k, on) {
    if (!HINT_KEYS.includes(k)) return;
    for (const p of [S.profile, draft]) {
      if (!p) continue;
      if (k === "starter") {
        p.starterHide = !on;
        continue;
      }
      if (k === "learn") p.progressInfoSeen = !on;
      const h = { ...(p.hide || {}) };
      if (on) delete h[k];
      else h[k] = true;
      p.hide = h;
    }
  }
  const hintX = (k) => `<button type="button" class="hx" data-hidehint="${k}" aria-label="${t("hints").hide}" title="${t("hints").hide}">×</button>`;
  function hintsPanelHtml() {
    const H = t("hints");
    return `<div class="panel"><div class="field"><span class="lab">${H.lbl}</span><span class="sub">${H.sub}</span><div class="hlist">${HINT_KEYS.map((k) => {
      const on = hintOn(k);
      return `<button type="button" class="hrow" role="switch" aria-checked="${on}" data-hinton="${k}"><span><b>${H.names[k][0]}</b><small>${H.names[k][1]}</small></span><i class="sw" aria-hidden="true"></i></button>`;
    }).join("")}</div></div></div>`;
  }
  /* Regeln des Verbands und Haftungshinweis – seit 01.12.2026 im Profil statt unter dem Wochenplan */
  const rulesPanelHtml = () =>
    `<div class="panel"><div class="field"><span class="lab">${t("hints").rules}</span>${ruleTags()}<p class="foot">${t("disclaimer")}${rulesLink()}</p></div></div>`;
  /* simple view: a picture per session type instead of the short English codes (TEC, STR …) */
  // (Teil 154) C follows the sport: Formen 🥋 / Angriff & Abwehr 🛡️
  const TYPE_ICO = { T: "🥊", get C() { return mainSport() === "taekwondo" ? "🥋" : "🛡️"; }, P: "🤼", S: "🏋️", K: "🏃", M: "🧘", V: "👥" };
  /* (Teil 131, Betreiber 21.12.2026: „ich finde die Symbol-Übersicht über die Wochenübersicht besser, bitte als Standard
     verwenden“) symbols in every view; the letter codes stay as a choice in the profile (App & Daten → Ansicht) */
  const codeIco = () => S.profile.codes !== true;
  const codeOf = (ty) =>
    codeIco() ? TYPE_ICO[ty] || "" : ty === "V" ? (S.profile.lang === "de" ? "VER" : "CLB") : CODE[ty];
  const dayLbl = (ds) => `${t("weekday")[wd(ds)]}, ${parse(ds).getDate()}.${parse(ds).getMonth() + 1}.`;
  /* Week at a glance: progress ring (own + club sessions), week streak, next tournament */
  function pulseHtml() {
    const wp = weekPlan(monday(today())),
      frac = wp.planned ? Math.min(1, wp.done / wp.planned) : 0,
      C = 2 * Math.PI * 30,
      streak = weekStreak(),
      nc = nextComp();
    return `<div class="panel pulse"><div class="ring"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" fill="none" stroke="var(--line)" stroke-width="5"/><circle class="arc" cx="36" cy="36" r="30" fill="none" stroke="${frac >= 1 ? "var(--done)" : "var(--ice)"}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - frac)).toFixed(1)}"/></svg><b>${wp.done}/${wp.planned}</b></div>
 <div><div class="pv ${streak >= 2 ? "hot" : ""}">${streak}</div><div class="pk">${t("statStreak")}</div></div>
 <div><div class="pv">${nc ? daysBetween(today(), parse(nc.date)) : "–"}</div><div class="pk">${t("toComp")}</div></div></div>`;
  }
  /* The next own session that is still open (today included) */
  function nextTrainingDate() {
    for (let i = 0; i < 14; i++) {
      const ds = iso(addDays(today(), i));
      if (planOn(ds) && !doneOn(ds)) return ds;
    }
    return iso(today());
  }
  /* 7m calendar: the shown week (ui.wk weeks from the current one), month names and ISO week numbers */
  const weekMon = () => addDays(monday(today()), 7 * (ui.wk || 0));
  const monShort = (d) => d.toLocaleDateString(S.profile.lang === "de" ? "de-DE" : "en-GB", { month: "short" }).replace(".", "");
  function isoWeekNo(d) {
    const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())),
      day = x.getUTCDay() || 7;
    x.setUTCDate(x.getUTCDate() + 4 - day);
    return Math.ceil(((x - Date.UTC(x.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
  }
  /* back to the first week with a plan or a log entry, ahead 6 weeks (the plan reacts week by week; further out would only be placeholders) */
  function wkRange() {
    const m0 = monday(today()),
      first = [S.profile.planStart, ...S.log.map((e) => e.date)].filter(Boolean).sort()[0];
    return { min: first ? Math.min(0, -Math.round(daysBetween(monday(parse(first)), m0) / 7)) : 0, max: 6 };
  }
  /* "9.–15. Nov" / "30. Nov – 6. Dez" for the week starting on Monday a (year only when it is not this year) */
  function weekRangeText(a) {
    const b = addDays(a, 6),
      de = S.profile.lang === "de",
      yr = b.getFullYear() !== today().getFullYear() ? " " + b.getFullYear() : "";
    return a.getMonth() === b.getMonth()
      ? de
        ? `${a.getDate()}.–${b.getDate()}. ${monShort(b)}${yr}`
        : `${a.getDate()}–${b.getDate()} ${monShort(b)}${yr}`
      : de
        ? `${a.getDate()}. ${monShort(a)} – ${b.getDate()}. ${monShort(b)}${yr}`
        : `${a.getDate()} ${monShort(a)} – ${b.getDate()} ${monShort(b)}${yr}`;
  }
  function weekNavHtml() {
    const W = t("wkNav"),
      wk = ui.wk || 0,
      r = wkRange(),
      a = weekMon(),
      range = weekRangeText(a),
      lbl = wk === 0 ? t("thisWeekH") : wk === -1 ? W.last : wk === 1 ? W.next : W.kw(isoWeekNo(a));
    return `<div class="wknav"><button type="button" class="x" data-wk="-1" aria-label="${W.prev}" ${wk <= r.min ? "disabled" : ""}>‹</button><div class="wkt"><b>${esc(lbl)}</b><small>${esc((wk === 0 || Math.abs(wk) === 1 ? W.kw(isoWeekNo(a)) + " · " : "") + range)}</small></div>${wk ? `<button type="button" class="btn ghost wktoday" data-wk="0">${W.today}</button>` : ""}<button type="button" class="x" data-wk="1" aria-label="${W.nextA}" ${wk >= r.max ? "disabled" : ""}>›</button></div>`;
  }
  function weekStrip(selDs, attr) {
    const mon = weekMon(),
      td = iso(today());
    return (
      `<div class="week">` +
      [0, 1, 2, 3, 4, 5, 6]
        .map((i) => {
          const d = addDays(mon, i),
            ds = iso(d),
            ty = typeOn(ds),
            cl = clubOn(ds) || clubDone(ds),
            done = doneOn(ds),
            tc = ty || (cl ? "V" : null);
          const cls = [
            "day",
            tc ? "train" : "",
            done ? "done" : "",
            ds === td ? "today" : "",
            ds === selDs ? "sel" : "",
          ].join(" ");
          const k = done ? "✓" : ty ? codeOf(ty) : cl ? codeOf("V") : pausedOn(ds) ? "–" : "·";
          return `<button type="button" class="${cls}" ${attr}="${ds}"${tc ? ` style="--tc:var(--c-${tc})"` : ""} aria-label="${t("weekday")[i]}${ty ? " · " + t("types")[ty] : ""}${cl ? " · " + t("club") : ""}"><span class="d">${t("dayNames")[i]}</span><span class="n">${d.getDate()}</span><span class="m${d.getDate() === 1 ? " first" : ""}">${i === 0 || d.getDate() === 1 ? esc(monShort(d)) : ""}</span><span class="k${codeIco() && (ty || cl) && !done ? " ico" : ""}">${k}</span>${ty && cl ? `<i class="cl"></i>` : ""}</button>`;
        })
        .join("") +
      `</div>`
    );
  }

  const APP_VER = "dev";
  const ICO_T =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.6M9.5 2.5h5M19 6l1.5-1.5"/></svg>';
  const PLAY =
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg>';
  /* The first thing on the start page: today's session, club training or the next session, with one big button */
  function todayCard(nd, nty, pose) {
    const td = iso(today()),
      tty = typeOn(td),
      cl = clubOn(td),
      pz = pausedOn(td),
      ty = tty || (cl ? "V" : nty),
      dateLbl = parse(td).toLocaleDateString(S.profile.lang === "de" ? "de-DE" : "en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
      });
    let small,
      title,
      meta = "",
      btn = "";
    if (pz) {
      small = t("pauseWhy")[pz.why];
      title = pz.why === "vac" ? t("niceHoliday") : t("getWell");
    } else if (tty && !doneOn(td)) {
      small = dateLbl;
      title = t("types")[tty];
      meta = `${sessDur(td, tty)} ${t("min")}${simpleView() ? "" : ` · RPE ${rpeRange(tty, td).txt}`}${cl ? ` · + ${t("club")}` : ""}`;
      btn = `<button type="button" class="go" data-go="${td}" aria-label="${t("startBtn")}">${PLAY}</button>`;
    } else if (cl && !clubDone(td)) {
      small = dateLbl;
      title = t("club");
      meta = `${cl.min} ${t("min")}`;
      btn = `<button type="button" class="go small" data-clublog="${td}">${t("clubLog")}</button>`;
    } else {
      small = tty || clubDone(td) ? `${t("doneToday")} ✓` : t("restToday");
      title = nty && nd !== td ? `${t("weekday")[wd(nd)]} · ${t("types")[nty]}` : t("restWeek");
      meta = nty && nd !== td ? `${t("nextUp")} · ${sessDur(nd, nty)} ${t("min")}` : "";
      btn =
        nty && nd !== td ? `<button type="button" class="go small" data-open="${nd}">${t("viewNext")}</button>` : "";
    }
    // the fighters trade blows on training days; on rest days and once done they wait calmly in guard
    const calm = !!pz || !((tty && !doneOn(td)) || (cl && !clubDone(td)));
    // boxing outfits (blue/red corner) only when the shown session is set to boxing: setup choice first, then the built session, then the main sport
    const shownDs = tty && !doneOn(td) ? td : nty && nd !== td ? nd : td,
      shownSport = (ui.setup && ui.setup.ds === shownDs && ui.setup.sport) || (S.sessions[shownDs] && S.sessions[shownDs].sport) || mainSport(),
      boxHero = (shownSport === "boxing" || shownSport === "taekwondo") && !pz && !(cl && !tty) ? outfitFor(shownSport) : false;
    const greet = (season() || { greet: [] }).greet;
    return `<div class="today" style="--tc:var(--c-${ty || "S"})">${heroScene(boxHero === true ? "box" : boxHero ? "kick" : pose, ty, calm, boxHero)}${greet.length ? `<div class="greet">${esc(greet.join(" · "))}</div>` : ""}<div class="tbody"><div style="min-width:0"><small>${esc(small)}</small><b>${esc(title)}</b>${meta ? `<div class="sub">${esc(meta)}</div>` : ""}</div>${btn}</div></div>`;
  }
  /* Things that need an answer: break, KO suspension, club attendance, missed sessions, results, weight class */
  /* must: break and KO stay on top always; list: everything else, by importance (Today shows two, the rest folded) */
  function promptsList() {
    const td = iso(today()),
      start = S.profile.planStart || td,
      act = (txt, btns) => `<div class="note act"><span>${esc(txt)}</span><span class="minirow">${btns}</span></div>`,
      btn = (attr, v, label) => `<button type="button" class="btn ghost" data-${attr}="${v}">${label}</button>`;
    const must = [],
      list = [],
      season = [];
    const pz = pausedOn(td);
    if (pz) must.push(act(t("pauseNow")(t("pauseWhy")[pz.why], fmtDate(pz.from)), btn("pend", pz.id, t("pauseEnd"))));
    // (Teil 129) Form halten: a running period always on top; the season's questions first among the hints
    {
      const kh = keepTodayHtml();
      if (kh && !pz) (keepOn(td) ? must : list).push(kh);
      if (hintOn("season")) season.push(keepAskHtml(), yearCardHtml(), newYearHtml());
    }
    if (koLock(td)) {
      const until = addDays(parse(S.ko), 27);
      must.push(`<div class="note warn">${esc(t("koActive")(fmtDate(iso(until)), daysBetween(today(), until) + 1))}</div>`);
    }
    const rp = rampOn(td);
    const late = [];
    if (rp && !pz) late.push(`<div class="note">${esc(t("rampNote")(rp.left))}</div>`);
    // installed on the phone, the data only lives on this device: remind of a backup every 30 days
    const lb = S.profile.lastBackup;
    if (isStandalone() && S.log.length >= 3 && (!lb || daysBetween(parse(lb), today()) > 30))
      late.push(act(lb ? t("backupOld")(fmtDate(lb)) : t("backupNone"), btn("io", "exp", t("exp"))));
    // club attendance of the last three days – asked once per training
    for (let i = 1; i <= 3; i++) {
      const ds = iso(addDays(today(), -i));
      if (ds < start) break;
      if (clubOn(ds) && !clubDone(ds)) {
        list.push(act(t("clubAsk")(t("weekday")[wd(ds)]), btn("clubmiss", ds, t("no")) + btn("clublog", ds, t("yesLog"))));
        break;
      }
    }
    // own sessions of the last 7 days that were neither done nor moved – one card for all (01.12.2026)
    const miss = [];
    for (let i = 1; i <= 7 && miss.length < 3; i++) {
      const ds = iso(addDays(today(), -i));
      if (ds < start) break;
      const ty = typeOn(ds);
      if (ty && !doneOn(ds)) miss.push([ds, ty]);
    }
    if (miss.length === 1)
      list.push(act(t("missed")(t("weekday")[wd(miss[0][0])], t("types")[miss[0][1]]), btn("skip", miss[0][0], t("skipIt")) + btn("catch", miss[0][0], t("catchUp"))));
    else if (miss.length)
      list.push(
        `<div class="note missn"><span>${esc(t("hints").missedN(miss.length))}</span>${miss
          .map(
            ([ds, ty]) =>
              `<div class="mrow"><span class="sub">${esc(t("weekday")[wd(ds)])} · ${esc(t("types")[ty])}</span><span class="minirow">${btn("skip", ds, t("skipIt"))}${btn("catch", ds, t("catchUp"))}</span></div>`,
          )
          .join("")}</div>`,
      );
    // results of tournaments and gradings in the last three weeks
    (S.profile.comps || []).forEach((c) => {
      const n = daysBetween(parse(c.date), today());
      if (n >= 1 && n <= 21 && !c.result && !(ui.later || {})[c.id])
        list.push(
          act((c.kind === "grade" ? t("resAskG") : t("resAsk"))(fmtDate(c.date)), btn("later", c.id, t("later")) + btn("res", c.id, t("clubLog"))),
        );
    });
    // weight class of the next tournament: weekly weigh-in and factual notes only, never weight-cutting advice;
    // under 15 there are no reminders at all (logging stays possible in History). The weekly reminder holds as soon as
    // the class is set (Betreiber 15.11.2026), the over-class notes from 8 weeks before.
    const nc = nextComp(),
      ncDays = nc ? daysBetween(today(), parse(nc.date)) : 99;
    if (nc && nc.wc && !under15()) {
      const lw = S.weights[S.weights.length - 1];
      if (!lw || daysBetween(parse(lw.date), today()) >= 7)
        list.push(`<div class="note act wq"><span>${esc(t("wcWeekly")(fmtDate(nc.date)))}<br><small class="sub">${esc(t("wTip"))}</small></span><span class="minirow"><input id="wQuick" type="text" inputmode="decimal" placeholder="${t("weightPh")}" aria-label="${t("weightAdd")}"><button type="button" class="btn ghost" id="wQuickAdd">${t("add")}</button></span></div>`);
      else if (ncDays <= 56) {
        const ref = weightTrend() ?? lw.kg;
        if (ref > nc.wc) {
          const diff = Math.round((ref - nc.wc) * 10) / 10,
            big = ncDays <= 21 && diff > ref * 0.03;
          list.push(`<div class="note warn">${esc(big ? t("wcBig")(numF(diff), numF(nc.wc), ncDays) : t("wcOver")(numF(diff.toFixed(1)), numF(nc.wc), fmtDate(nc.date)))}</div>`);
        }
      }
    }
    return { must, list: list.concat(late), season };
  }
  function renderWeek() {
    const mon = weekMon(),
      ph = phaseInfo(),
      nd = nextTrainingDate(),
      nty = typeOn(nd),
      load = weekLoad();
    const pose = nty === "T" || nty === "C" || nty === "P" ? "kick" : "box";
    let h = header(t("todayTitle"));
    h += installHtml();
    h += updNoteHtml(); // a new version is waiting (21.11.2026)
    h += todayCard(nd, nty, pose);
    // Heute ruhig (Betreiber 01.12.2026): oben nur die Einheit und höchstens zwei Hinweise nach Wichtigkeit,
    // der Rest gefaltet unter „Weitere Hinweise (n)“. Pause und K.o.-Sperre stehen immer oben.
    const arc = arcCardHtml(); // 7n Winter Arc: a running challenge stays a card of its own, the offer is a hint
    if (arc && !arc.includes("arcoffer")) h += arc;
    const cards = [];
    {
      const hj = hijri(today()),
        F = t("fast");
      if (hj && hj.m === 9 && !(S.profile.fast && S.profile.fast.y === hj.y))
        cards.push(
          `<div class="blks" style="--bc:#E0A63A"><div class="bsrow"><span class="bico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></span><div><b>${F.ask}</b><span class="sub">${F.askS}</span></div></div><div class="acts2"><button type="button" class="btn" data-fast="yes">${F.yes}</button><button type="button" class="btn sec" data-fast="no">${F.no}</button></div></div>`,
        );
    }
    const bh = blockHtml(),
      blockAsk = bh.includes('data-blk="later'),
      simple = simpleView(),
      pr = promptsList();
    // (Teil 130) „Deine erste Woche“ first while it is open – in the simple view too; then the season cards
    // (Teil 147) the motivation every three months, right after „Deine erste Woche“
    cards.push(starterHtml(), motiveAskHtml(), ...pr.season, blockAsk ? bh : "", sfHtml(), fdChipHtml(), packCardHtml(), hintOn("weekcheck") ? weekCheckHtml() : "", ...pr.list);
    if (ph.phase !== "base") {
      let extra = "";
      if (isPrep(ph)) {
        if (!S.profile.birthYear) extra += `<br>${t("needBirth")}`;
        else if (!ph.official) extra += `<br>${t("noFormat")}`;
        const lt = S.tests[S.tests.length - 1];
        if (!lt || daysBetween(parse(lt.date), today()) > 70) extra += `<br>${t("noTestHint")}`;
        else if (lt.complete) {
          const weak = TCATS.filter((k) => lt.scores[k] <= 1).map((k) => t("cats")[k]);
          if (weak.length) extra += `<br>${esc(t("weakHint")(weak.join(", ")))}`;
        }
        const les = lastLesson();
        if (les) extra += `<br>${esc(t("lastLesson")(les))}`;
      }
      cards.push(`<div class="note warn">${esc(prepText(ph, "P"))}${extra}</div>`);
    }
    // a deload week can be set aside by hand (29.11.2026): planned ones directly, protective ones after a question;
    // the whole note can be hidden for good (01.12.2026)
    if (load.deload && hintOn("deload")) {
      const D = t("dlSkip");
      cards.push(
        `<div class="note warn hint">${hintX("deload")}<span>${dlWhyTxt(load.why)}</span>${
          load.why === "man"
            ? `<span class="minirow"><button type="button" class="btn ghost" data-dlskip="manoff">${esc(D.end)}</button></span>`
            : ui.dlAsk && load.why !== "plan"
            ? `<br><b>${esc(D.ask)}</b><span class="minirow"><button type="button" class="btn ghost" data-dlskip="force">${esc(D.force)}</button><button type="button" class="btn ghost" data-dlskip="cancel">${esc(D.cancel)}</button></span>`
            : `<span class="minirow"><button type="button" class="btn ghost" data-dlskip="on">${esc(D.btn)}</button></span>`
        }</div>`,
      );
    } else if (load.skipped)
      cards.push(`<div class="note">${esc(t("dlSkip").off)}<span class="minirow"><button type="button" class="btn ghost" data-dlskip="undo">${esc(t("dlSkip").undo)}</button></span></div>`);
    const ts = simple ? null : testStatus();
    if (ts)
      cards.push(
        `<div class="note act"><span>${t({ due: "testDue", first: "testFirst", pre: "testPre", post: "testPost" }[ts])}</span><button type="button" class="btn ghost" data-tab="test">${t("toTest")}</button></div>`,
      );
    if (arc && arc.includes("arcoffer")) cards.push(arc);
    // (the first-week list now comes right after the season cards)
    if (!blockAsk) cards.push(bh);
    // 7k: on rest days (nothing left to do today, no break) and in deload weeks a small offer to wind down
    {
      const td = iso(today()),
        open = (typeOn(td) && !doneOn(td)) || (clubOn(td) && !clubDone(td));
      if (!pausedOn(td) && (!open || load.deload) && hintOn("relax")) cards.push(relaxCardHtml(open && load.deload));
    }
    if (S.profile.example) cards.push(`<div class="note">${t("example")}</div>`);
    const shown = cards.filter(Boolean),
      top = simple ? 1 : 2;
    h += pr.must.join("") + shown.slice(0, top).join("");
    if (shown.length > top)
      h += `<details class="more"${ui.moreHints ? " open" : ""}><summary>${esc(t("hints").more(shown.length - top))}</summary><div class="morein">${shown.slice(top).join("")}</div></details>`;
    h += weekNavHtml() + weekStrip(null, "data-open");
    // (Teil 130) the simple view: the strip shows the week – the list of the days is folded below it
    if (simple) h += `<details class="more wlist" data-wlist="1"${ui.wlistOpen ? " open" : ""}><summary>${esc(S.profile.lang === "en" ? "The week as a list" : "Die Woche als Liste")}</summary><div class="morein">`;
    h += `<div><div class="sub" style="margin:0 2px 8px">${t("phases")[ph.phase]}${ph.days != null ? ` · ${(ph.kind === "grade" ? t("daysToGrade") : t("daysToComp"))(ph.days)}` : ""}</div><div class="panel">`;
    const rows = [];
    for (let i = 0; i < 7; i++) {
      const ds = iso(addDays(mon, i)),
        ty = typeOn(ds),
        cl = clubOn(ds),
        cd = clubDone(ds),
        ow = (S.ov || {})[ds] || {},
        lg = S.log.find((e) => e.date === ds && mainOwn(e)),
        oty = ty || (lg && lg.type);
      if (oty)
        rows.push(
          `<button type="button" class="sess" data-open="${ds}" style="--tc:var(--c-${oty})"><span class="code ${oty}${codeIco() ? " ico" : ""}" aria-hidden="true">${codeOf(oty)}</span><span class="lbl"><b>${t("weekday")[i]}</b><div class="sub">${t("types")[oty]} · ${sessDur(ds, oty)} ${t("min")}${lg || simpleView() ? "" : ` · RPE ${rpeRange(oty, ds).txt}`}${ow.from ? ` · ${t("movedFrom")(t("dayNames")[wd(ow.from)])}` : ""}</div></span>${lg ? `<span class="check">✓ ${t("doneTag")}</span>` : `<span class="chev">→</span>`}</button>`,
        );
      else if (ow.off === "moved")
        rows.push(
          `<button type="button" class="sess" data-open="${ds}" style="--tc:var(--mist)"><span class="code" aria-hidden="true">→</span><span class="lbl"><b>${t("weekday")[i]}</b><div class="sub">${t("movedTo")(t("weekday")[wd(ow.to)])}</div></span></button>`,
        );
      if (cl || cd)
        rows.push(
          `<button type="button" class="sess" data-open="${ds}" style="--tc:var(--c-V)"><span class="code V${codeIco() ? " ico" : ""}" aria-hidden="true">${codeOf("V")}</span><span class="lbl"><b>${t("weekday")[i]}</b><div class="sub">${t("club")}${cd ? ` · ${t("clubKinds")[cd.ck] || ""} · ${cd.minutes} ${t("min")}` : ` · ${cl.min} ${t("min")}`}</div></span>${cd ? `<span class="check">✓ ${t("doneTag")}</span>` : `<span class="chev">→</span>`}</button>`,
        );
    }
    h += rows.join("") || `<div class="row"><span class="sub">${t("noTraining")}</span></div>`;
    h += `</div></div>`;
    if (simple) h += `</div></details>`;
    if (!simple) h += pulseHtml();
    return h;
  }
  /* rule book link of the main sport's federation (kickboxing WAKO Germany, boxing DBV, taekwondo DTU or ITF-D) */
  function rulesLink() {
    const de = S.profile.lang === "de",
      sp = mainSport(),
      L =
        sp === "boxing"
          ? [WKB_URL, "Wettkampfbestimmungen des DBV", "DBV competition rules (German)"]
          : sp === "taekwondo"
            ? tkdStyle() === "itf"
              ? ["https://www.itf-d.de/api/public/res/file-manager/downloads/rules/63a9cc9056659.pdf", "Wettkampfordnung der ITF-D", "ITF-D competition rules (German)"]
              : ["https://www.dtu.de/fileadmin/Downloads/Ordnungen/2026/8.1_Wettkampfordnung_Zweikampf_Stand_01.01.2026.pdf", "Wettkampfordnung der DTU", "DTU competition rules (German)"]
            : ["https://www.wako-deutschland.de/downloads/", "Regelwerke der WAKO Deutschland", "WAKO Germany rulebooks (German)"];
    return `<a href="${L[0]}" target="_blank" rel="noopener">${de ? L[1] : L[2]}</a>`;
  }
  function exText(id) {
    const e = EX[id],
      lg = S.profile.lang;
    // (Teil 108, Betreiber 14.12.2026) Copenhagen plank with a knee limit: the short variant – the knee lies on the bench,
    // the long lever over the inner knee falls away (the picture shows the long variant)
    if (e.key === "str.copenhagen_plank" && (S.profile.limits || []).includes("knee"))
      return {
        name: lg === "de" ? e.de : e.en,
        desc:
          lg === "de"
            ? "Kurze Variante wegen deines Knies: Seitstütz auf dem Unterarm, das Knie des oberen Beins liegt auf der Bank (nicht der Fuß), Hüfte hoch – das Bild zeigt die lange Variante."
            : "Short variant because of your knee: side plank on the forearm, the knee of the top leg rests on the bench (not the foot), hips up – the picture shows the long variant.",
      };
    return {
      name: lg === "de" ? e.de : e.en,
      desc: lg === "de" ? e.dde : e.den,
    };
  }
  /* Hold exercises are logged in seconds instead of reps (looked up by German name in the library) */
  const TIMED = new Set([
    "str.plank",
    "str.hollow_hold",
    "str.single_leg_kick_hold",
    "str.copenhagen_plank",
    "str.neck_iso_hold",
    "str.plank_shoulder_taps",
    "str.dead_hang",
    "str.side_plank",
    "str.farmers_carry",
    // Teil 146
    "str.wall_handstand_hold",
    "str.tuck_l_sit",
    "str.long_lever_plank",
  ]);
  const tracksSets = (id) => EX[id].cat === "str";
  const hasKg = (id) => /weights|kb|bb/.test(EX[id].eq) || (EX[id].eq.includes("studio") && EX[id].cat === "str");

