  /* ============ Boot ============ */
  function ensureExample() {
    const nd = nextTrainingDate(),
      ty = planOn(nd);
    if (ty && !S.sessions[nd]) S.sessions[nd] = buildSession(nd, ty, defLoc(ty, nd), defaultEq(nd));
  }
  /* Release transition: refresh only untouched legacy previews, keeping their chosen settings.
     Started/done/resumable sessions retain the exact prescriptions the user already saw in training. */
  /* version of the planning logic: a change rebuilds the planned, not begun sessions once (E14, 17.11.2026);
     begun or done sessions and every entry stay as they are */
  // 5: the technical difficulty decides the length of the combinations (01.12.2026)
  // 6: Kicker-Beweglichkeit in light and full contact – mobility sequence, leg swings and leg stretches (04.12.2026)
  // 7: bodyweight targets follow the last performance, also beyond the range and on days without progression (06.12.2026)
  // 8: the minutes of a round block are what its rounds and pauses take, intervals fit short units (Teil 148), the
  //    Kick-Mobilität unit keeps its minutes (Teil 150) – planned units still show the old minutes otherwise
  // 9: „Technik & Kondition“ becomes „Formen“ (taekwondo) and „Angriff & Abwehr“ (kickboxing, boxing) (Teil 154)
  const PLAN_LOGIC = 9; // 3: preparation for the focus (17.11.2026); 4: strength unit in the fitness gym (18.11.2026)
  function refreshLegacyPlans() {
    const from = iso(today()), resume = resumeRead(),
      newLogic = S.profile.planLogic !== PLAN_LOGIC;
    let changed = false;
    // in date order, so the focus order of the rebuilt units follows the calendar
    for (const [ds, sess] of Object.entries(S.sessions).sort(([a], [b]) => a.localeCompare(b))) {
      const started = sess.flow || sess.rdone || Object.keys(sess.perf || {}).length ||
        Object.keys(sess.checked || {}).length || Object.keys(sess.roundChecks || {}).length || resume?.ds === ds;
      if (ds < from || doneOn(ds) || started ||
          (!newLogic && [0,1,2].includes(sess.techniqueLevel) && Object.prototype.hasOwnProperty.call(sess, "effortDose"))) continue;
      S.sessions[ds] = buildSession(ds, sess.type, sess.loc, sess.eq, {
        min: sess.min, run: !!sess.run, sport: sess.sport || mainSport(), tstyle: sess.tstyle, disc: sess.disc, ...enduOpts(sess),
      });
      changed = true;
    }
    if (newLogic) {
      S.profile.planLogic = PLAN_LOGIC;
      changed = true;
    }
    return changed;
  }
  /* all data lives on this device: the installed app asks the browser once per start not to clear it under storage
     pressure (a normal tab asks nothing, so no permission prompt appears there) */
  function askPersist() {
    try {
      if (isStandalone() && navigator.storage && navigator.storage.persist)
        return navigator.storage
          .persisted()
          .then((p) => p || navigator.storage.persist())
          .catch(() => false);
    } catch (e) {}
    return null;
  }
  /* Teil 98 (Auftrag Abschnitt 10, protect the stored data): data that cannot be read at start (damaged storage, a
     version mix-up) no longer stops the app – and is never overwritten silently: a copy is kept on the device
     (<app id>.v1.rescue), then the readable part is used (everything without the planned units, at worst the start
     state). Returns the state and whether something had to be set aside. */
  function hydrateLocal(local) {
    try {
      return { st: hydrate(local), rescued: false };
    } catch (e) {
      try {
        localStorage.setItem(LS + ".rescue", JSON.stringify(local));
      } catch (x) {}
      try {
        return { st: hydrate({ ...local, sessions: {} }), rescued: true };
      } catch (e2) {
        return { st: null, rescued: true };
      }
    }
  }
  (function boot() {
    let local = store.readLocal(),
      rescued = false;
    if (local) {
      const h = hydrateLocal(local);
      rescued = h.rescued;
      if (h.st) S = h.st;
      else local = null;
    }
    if (rescued) setTimeout(() => toast(t("rescued")), 1500);
    if (!local) {
      try {
        if (!/^de\b/i.test(navigator.language || "de")) S.profile.lang = "en";
      } catch (e) {}
    }
    if (!S.profile.planStart) S.profile.planStart = iso(today());
    if (local && refreshLegacyPlans()) store.save();
    // (Teil 150) a technique goal ended the motivation's block: its cycle comes back (saves itself)
    if (local) motiveResume();
    // Teil 86: units planned earlier take the newest history (e.g. a training saved on another day or from a backup)
    if (local && retargetOpen(iso(today()))) store.save();
    askPersist();
    if (!local && S.profile.example)
      ui.onb = {
        step: 0,
        disc: "",
        days: [0, 2, 4],
        minutes: 75,
        birthYear: "",
        birth: "",
        comp: "",
        clubDays: [],
        clubMin: 90,
      };
    ensureExample();
    applyAudioMode();
    clipLoad(); // the built-in voice (Teil 80/84): loaded once, then cached by the service worker
    render();
    prepLoader("loadingApp");
    openLoader(2000).then(() => { // Teil 95: 2 s instead of 3.5 s at every start (a tap still closes it earlier)
      if (!ui.onb && !S.profile.ackSafe && !S.profile.example) {
        resumeReady = true;
        ui.onb = { ack: {}, ackOnly: true };
        renderOnb();
        return;
      }
      if (!ui.onb && needBirth()) {
        resumeReady = true;
        return askBirth(() => {
          if (needNews()) return showNews();
          if (!S.profile.toured) startTour();
        });
      }
      const next = () => {
        if (!ui.onb && needNews()) return showNews();
        if (!ui.onb && !S.profile.toured) return startTour();
        if (!ui.onb && !ui.sheet && needRwPromo()) showRwPromo(); // Sonder-„Was ist neu“: Ringwaage (02.12.2026)
      };
      if (!resumeOffer(next)) next();
      rwBanner(); // Abgleich mit Ringwaage anbieten (01.12.2026)
    });
    // keep the tab bar at the bottom (iOS): after scrolling stops, on resize and when the app comes back
    {
      let tt = 0;
      const later = () => {
        clearTimeout(tt);
        tt = setTimeout(tabsReanchor, 160);
      };
      window.addEventListener("scroll", later, { passive: true });
      window.addEventListener("resize", later);
      window.addEventListener("pageshow", later);
      document.addEventListener("visibilitychange", () => !document.hidden && later());
    }
    updInit(); // update on request and the quiet check when the app comes back (21.11.2026)
    // (Teil 111) the voice pack of the chosen language is loaded once in the background while online, so the calls also
    // work offline later (it stays in the service worker's voice cache across app updates)
    setTimeout(() => {
      try {
        if (S.profile.voice !== false && !S.profile.example && (typeof navigator === "undefined" || navigator.onLine !== false)) clipLoad();
      } catch (e) {}
    }, 8000);
    store.init().then(async () => {
      if (await store.loadCloud()) {
        if (!S.profile.planStart) S.profile.planStart = iso(today());
        ensureExample();
        store.writeLocal();
        render();
      }
    });
  })();
