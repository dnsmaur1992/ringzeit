  /* ============ Onboarding: three questions on the very first start ============ */
  function renderOnb() {
    const el = document.getElementById("onb");
    if (!ui.onb) {
      el.hidden = true;
      return;
    }
    if (ui.onb.birthOnly) {
      const B = t("bday"),
        old = S.profile.birthYear;
      el.innerHTML = `<svg viewBox="0 0 400 220" style="width:100%;max-width:420px;height:auto;align-self:center;flex-shrink:0" aria-hidden="true"><ellipse cx="200" cy="208" rx="150" ry="10" fill="#C9A86A" opacity=".18"/>${fightPair("box", 14, outfitFor(mainSport(), S.profile))}</svg><h1>${B.q}</h1><div class="sub">${B.why}</div><label class="lab" for="bdIn">${t("birth")}</label><input id="bdIn" type="date" min="1950-01-01" max="${birthMax()}" required value="${ui.onb.birth || ""}">${old ? `<span class="sub">${B.old(old)}</span>` : ""}<div class="acts"><button type="button" class="btn" data-onb="birth" ${validBirth(ui.onb.birth) ? "" : "disabled"}>${t("save")}</button></div>`;
      el.hidden = false;
      return;
    }
    if (ui.onb.ack) {
      const A = t("ack");
      el.innerHTML = `<svg viewBox="0 0 400 220" style="width:100%;max-width:420px;height:auto;align-self:center;flex-shrink:0" aria-hidden="true"><ellipse cx="200" cy="208" rx="150" ry="10" fill="#C9A86A" opacity=".18"/>${fightPair("box", 14, outfitFor(ui.onb.sport || mainSport(), ui.onb))}</svg><h1>${A.h}</h1><ul class="ackl">${A.pts.map((x) => `<li>${x}</li>`).join("")}</ul><div class="sub">${A.priv}</div><div class="acts"><button type="button" class="btn" data-onb="ack">${A.ok}</button></div>`;
      el.hidden = false;
      return;
    }
    const o = ui.onb,
      step = o.step;
    // no "skip" any more (15.11.2026): the plan would silently run on default values
    const X = t("onbx");
    let h = `<div class="dots">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>${step === 0 ? installHtml(true) : ""}`;
    // (Teil 130) a smaller picture: the questions come up without scrolling
    h += `<svg viewBox="0 0 400 220" style="width:100%;max-width:280px;height:auto;align-self:center;flex-shrink:0" aria-hidden="true"><ellipse cx="200" cy="208" rx="150" ry="10" fill="#C9A86A" opacity=".18"/>${fightPair((o.sport || mainSport()) === "boxing" ? "box" : (o.sport || mainSport()) === "taekwondo" ? "kick" : step === 1 || step === 3 ? "box" : "kick", 14, outfitFor(o.sport || mainSport(), o))}</svg>`;
    if (step === 0) {
      const osp = o.sport || mainSport();
      if (sportChoices().length > 1)
        h += `<h1>${t("onbSportQ")}</h1><div class="seg">${sportChoices().map((k) => `<button type="button" data-osport="${k}" aria-pressed="${osp === k}">${sportLabel(k)}</button>`).join("")}</div>`;
      if (osp === "boxing") h += `<div class="sub">${t("onbBoxS")}</div>`;
      else if (osp === "taekwondo") {
        const K = t("tkd"),
          ost = o.tstyle || "",
          og = o.tgrade != null ? o.tgrade : "";
        h += `<div class="sub">${K.onbS}</div><h1>${K.onbStyle}</h1><div class="seg">${TKDT.STYLES.map((k) => `<button type="button" data-otstyle="${k}" aria-pressed="${ost === k}">${K.styles[k]}</button>`).join("")}</div><h1>${K.onbGrade}</h1><div class="chips"><button type="button" class="chip" data-otgrade="" aria-pressed="${og === ""}">${K.onbGradeNone}</button>${TKDT.gradesFor(ost, null).map((c) => `<button type="button" class="chip" data-otgrade="${c}" aria-pressed="${og === c}">${esc(TKDT.gradeText(c, S.profile.lang === "de" ? "de" : "en"))}</button>`).join("")}</div><div class="sub">${K.onbGradeNote}</div>`;
      } else
        h += `<h1>${t("onbQ1")}</h1><div class="sub">${t("onbQ1s")}</div><div class="seg g2">${["lc", "kl", "fc", "k1"].map((k) => `<button type="button" data-od="${k}" aria-pressed="${o.disc === k}">${t("disc")[k]}</button>`).join("")}</div>`;
    } else if (step === 1) {
      h += `<h1>${t("onbClubQ")}</h1><div class="sub">${t("onbClubS")}</div><div class="chips">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<button type="button" class="chip cday" data-ocday="${i}" aria-pressed="${o.clubDays.includes(i)}">${t("dayNames")[i]}</button>`).join("")}</div><div class="chips"><button type="button" class="chip" data-oclubnone="1" aria-pressed="${!!o.clubNone}">${X.clubNone}</button></div>${o.clubDays.length ? `<span class="lab">${t("onbClubMin")}</span><div class="seg">${[60, 75, 90, 120].map((m) => `<button type="button" data-ocmin="${m}" aria-pressed="${o.clubMin === m}">${m} ${t("min")}</button>`).join("")}</div>` : ""}`;
    } else if (step === 2) {
      h += `<h1>${t("onbQ2")}</h1><div class="sub">${t("onbQ2s")}</div><div class="chips">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<button type="button" class="chip${o.clubDays.includes(i) ? " clubday" : ""}" data-oday="${i}" aria-pressed="${o.days.includes(i)}">${t("dayNames")[i]}</button>`).join("")}</div><div class="seg">${[45, 60, 75, 90].map((m) => `<button type="button" data-omin="${m}" aria-pressed="${o.minutes === m}">${m} ${t("min")}</button>`).join("")}</div><span class="lab">${X.locQ}</span><div class="seg g2">${["gym", "studio", "home", "out", ""].map((k) => `<button type="button" data-oloc="${k}" aria-pressed="${(o.loc || "") === k}">${k ? t("locs")[k] : X.locAny}</button>`).join("")}</div><span class="sub">${X.locDesc[o.loc || ""]} ${X.locHint}</span>`;
    } else if (step === 4) {
      /* (Teil 145, Betreiber 25.12.2026: „bei der Inbetriebnahme die Frage, was die Motivation ist … Besser im Hauptsport
         werden (befüllt durch die zuvor gewählte Hauptsportart), Fitter werden, besser aussehen, Beweglicher werden,
         weitere sinnvolle Motivationen“) one has to be picked; it decides the plan (MOTIVE_CYCLE, 30-focus-blocks.js) */
      const M = t("motive"),
        sp = sportLabel(o.sport || mainSport());
      h += `<h1>${esc(M.q)}</h1><div class="sub">${esc(M.s)}</div><div class="vopts">${MOTIVES.map((m) => {
        const L = M.opts[m],
          nm = typeof L[0] === "function" ? L[0](sp) : L[0];
        return `<button type="button" class="sfopt vopt" data-omotive="${m}" aria-pressed="${o.motive === m}"><b>${esc(nm)}</b><span class="sub">${esc(L[1])}</span></button>`;
      }).join("")}</div>`;
    } else if (step === 5) {
      /* (Teil 143, Betreiber 23.12.2026: „die Frage wegen der Ansicht soll nicht optional sein, sondern Pflicht – mit einer
         Erklärung, was der Unterschied ist“) a page of its own: both views explained, one has to be picked */
      const V = t("view"),
        W = V.onb;
      h += `<h1>${esc(V.onbQ)}</h1><div class="sub">${esc(W.s)}</div><div class="vopts">${[1, 0]
        .map((v) => {
          const k = v ? "simple" : "full";
          return `<button type="button" class="sfopt vopt" data-osimple="${v}" aria-pressed="${o.simple === !!v}"><b>${esc(W[k][0])}</b><span class="sub">${esc(W[k][1])}</span><ul>${W[k][2].map((x) => `<li>${esc(x)}</li>`).join("")}</ul></button>`;
        })
        .join("")}</div><div class="sub">${esc(W.later)}</div>`;
    } else if (step === 6) {
      const B = t("blk");
      h += `<h1>${B.onbT}</h1><div class="sub">${B.onbS}</div><div class="onbpts">${B.onbPts.map((x) => `<span>${x}</span>`).join("")}</div>`;
    } else {
      h += `<h1>${t("onbQ3")}</h1><div class="sub">${t("onbQ3s")}</div><input id="oBirth" type="date" min="1950-01-01" max="${birthMax()}" required value="${o.birth || ""}"><div style="margin:6px 0 2px"><b>${S.profile.lang === "en" ? "Birthday" : "Geburtstag"}</b></div><details class="more onbopt"${o.sex || o.comp ? " open" : ""}><summary>${esc(S.profile.lang === "en" ? "Optional: sex and next tournament" : "Optional: Geschlecht und nächstes Turnier")}</summary><div class="morein"><span class="lab">${t("sex")}</span><div class="seg g3">${["m", "f", "d"].map((k) => `<button type="button" data-osex="${k}" aria-pressed="${o.sex === k}">${t("sexes")[k]}</button>`).join("")}</div><span class="sub">${t("sexHint")}</span><label class="lab" for="oComp">${t("onbComp")}</label><input id="oComp" type="date" min="${iso(today())}" value="${o.comp || ""}"></div></details><span class="lab">${X.limQ}</span><div class="chips">${Object.keys(AV).map((k) => `<button type="button" class="chip" data-olim="${k}" aria-pressed="${(o.limits || []).includes(k)}">${t("lim")[k]}</button>`).join("")}<button type="button" class="chip" data-olim="none" aria-pressed="${!!o.limNone}">${X.limNone}</button></div><span class="sub">${X.limHint}</span>`;
    }
    if (step === 0) {
      const sp = o.sport || mainSport(), st = sp === "taekwondo" ? o.tstyle || "wt" : undefined;
      h += techniqueChoices(sp, st, { sport: sp, level: o.techLevel || 0, tkd: { style: st }, techLevels: {} }, true);
    }
    if (step === 6)
      h += `<div class="acts"><button type="button" class="btn sec" data-onb="back">${t("onbBack")}</button><button type="button" class="btn" data-onb="test">${t("blk").onbTest}</button></div><button type="button" class="btn ghost later" data-onb="done">${t("blk").onbLater}</button>`;
    else
      h += `${onbMissing(o) ? `<span class="sub onbneed">${onbMissing(o)}</span>` : ""}<div class="acts">${step ? `<button type="button" class="btn sec" data-onb="back">${t("onbBack")}</button>` : ""}<button type="button" class="btn" data-onb="next" ${onbMissing(o) !== "" ? "disabled" : ""}>${t("onbNext")}</button></div>`;
    el.innerHTML = h;
    el.hidden = false;
  }
  /* what still has to be answered on this step ("" = nothing): discipline or style, club days or "no fixed club
     training", own days, date of birth and limitations or "none" (15.11.2026) */
  function onbMissing(o) {
    const X = t("onbx"),
      sp = o.sport || mainSport();
    if (o.step === 0) {
      if (sp === "kickboxing" && !o.disc) return X.discPick;
      if (sp === "taekwondo" && !o.tstyle) return X.stylePick;
    }
    if (o.step === 1 && !o.clubDays.length && !o.clubNone) return X.pick;
    if (o.step === 2 && !o.days.length) return X.pick;
    if (o.step === 3 && (!validBirth(o.birth) || !((o.limits || []).length || o.limNone))) return X.pick;
    // (Teil 143) the view: a choice, not a default
    // (Teil 145) the motivation: a choice, not a default
    if (o.step === 4 && !MOTIVES.includes(o.motive)) return X.pick;
    if (o.step === 5 && typeof o.simple !== "boolean") return X.pick;
    return "";
  }
  function readOnb() {
    const b = document.getElementById("oBirth"),
      c = document.getElementById("oComp");
    if (b) {
      ui.onb.birth = validBirth(b.value) ? b.value : "";
      ui.onb.birthYear = ui.onb.birth ? +ui.onb.birth.slice(0, 4) : "";
    }
    if (c) ui.onb.comp = c.value;
  }
  /* "What's new": shown once per big update to people who already used the app.
     Raise NEWS_V (and update the texts under "news") only for updates worth telling about. */
  // 14: the changes of 14.–15.12.2026 (new goals and sparring tasks, hip/elbow limits, voice packs offline, deload)
  // 13: the changes of 03.–14.12.2026 (music, timers, focus choice, angle work, animations, long range, self-defence)
  const NEWS_V = 22; // 22 (Teil 150): motivation, bodyweight steps, rounds at the bag, fighter style, rounds that add up; 21 (Teil 130): simpler pages, what can be switched off; 20 (Teil 129): Form halten, express unit, easy movement, year in review; 19 (Teil 128): style finder in more detail and „train like this“, deload week by hand; 18 (Teil 127): combinations of the week, style finder, sparring hint; 17 (Teil 126): base load +5 %, skippings, kick chains; 16 (Teil 121): the new order of the strength unit; 15 (Teil 120): steps, contrast, home/garage, another unit, kicks and coach calls, review; 10: independent technique/fitness and final effort control; 11: more feasts, Winter Arc catch-up over 3 days;
  // 12: the changes of 25.11.–02.12.2026 (technique level and combinations, group, conditioning, calmer Today, Ringwaage)
  const needNews = () => !S.profile.example && !!S.profile.toured && hintOn("news") && (S.profile.newsSeen || 0) < NEWS_V;
  const showNews = () => openSheet({ kind: "news" });
  /* an existing profile without a full date of birth (only the year, or skipped setup) is asked for it once */
  const needBirth = () => !S.profile.example && !validBirth(S.profile.birth);
  function askBirth(after) {
    ui.onb = { birthOnly: true, birth: "", after };
    renderOnb();
  }
  async function finishOnb(skip, test) {
    // new users get setup and tour instead
    S.profile.newsSeen = NEWS_V;
    // the safety note is confirmed once before the app starts
    if (!S.profile.ackSafe) {
      ui.onb.ack = { skip, test };
      renderOnb();
      return;
    }
    const o = ui.onb;
    ui.onb = null;
    if (!skip) {
      S.profile = {
        ...S.profile,
        disc: o.disc || S.profile.disc || "lc",
        sport: o.sport || S.profile.sport || "kickboxing",
        limits: (o.limits || []).slice(),
        loc: o.loc || "",
        tkd: (() => {
          const st = o.tstyle === "itf" ? "itf" : "wt",
            T = { ...tkdOf(), style: st, hist: [...tkdOf().hist] };
          if (o.sport === "taekwondo" && o.tgrade && TKDT.isGrade(st, o.tgrade)) {
            T[st] = o.tgrade;
            T.hist.push({ id: "h" + Date.now().toString(36), date: iso(today()), style: st, from: "", to: o.tgrade, kind: "start" });
          }
          return T;
        })(),
        level: o.techLevel || 0,
        techLevels: { [trainingKey(o.sport || S.profile.sport, o.tstyle)]: o.techLevel || 0 },
        fitnessBase: 0,
        days: o.days.slice().sort((a, b) => a - b),
        minutes: o.minutes,
        club: { days: (o.clubDays || []).slice(), minutes: o.clubMin || 90 },
        simple: o.simple !== false,
        birthYear: o.birthYear || "",
        birth: o.birth || "",
        sex: o.sex || "",
        comps: o.comp ? [{ id: "c" + Date.now().toString(36), date: o.comp }] : [],
        example: false,
        planStart: iso(today()),
      };
      S.sessions = {};
      ensureExample();
      // (Teil 145) the motivation: "sport" = the plan as before, any other starts its cycle of 6-week blocks today
      if (MOTIVES.includes(o.motive)) {
        S.profile.motive = o.motive;
        S.profile.motiveAsked = iso(today()); // (Teil 147) the card on Heute comes again in three months
        if (o.motive !== "sport") blockStart(MOTIVE_CYCLE[o.motive][0], "today", o.motive);
      }
      store.save();
      await loading("loadingPlan");
    } else {
      S.profile.example = false;
      store.save();
      if (needBirth()) return askBirth(() => finishAfter(test));
    }
    finishAfter(test);
  }
  function finishAfter(test) {
    ui.tab = "week";
    // optional entry test: the tour follows once the test is saved or closed
    if (test) {
      ui.tab = "test";
      ui.testView = "fit";
      ui.testOpen = true;
      ui.testDraft = {};
      ui.tourAfter = true;
    }
    render(true);
    if (!S.profile.toured && !test) startTour();
  }

