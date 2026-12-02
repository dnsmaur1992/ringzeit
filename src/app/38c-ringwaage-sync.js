  /* ============ Abgleich mit Ringwaage (Zwischenablage) – Betreiber 01.12.2026 ============
     Ringwaage ist eine eigene App (dnsmaur1992.github.io/ringwaage/). Auf dem iPhone hat jede Home-Bildschirm-App ihren
     eigenen Speicher; ausgetauscht wird deshalb per Zwischenablage. Ein Tipp auf „Abgleichen“ liest ein Paket von Ringwaage
     (falls vorhanden) und legt das eigene hinein. Paketformat – in Ringwaage gleich (src/app/19-abgleich.js im Repo ringwaage):
     { sync: "ringwaage-sync", v: 1, from: "ringzeit"|"ringwaage", at, profile: { birth, sex, height, at }, weights: [{date,kg}],
       log: [{date, minutes, rpe, type, src, sport}], comps: [{date, name, wc, kind}] }  – log und comps schickt nur Ringzeit.
     Ringzeit gibt: absolvierte Einheiten (Ringwaage rechnet daraus den Trainings-Verbrauch), Turniere, Gewichte, Profil.
     Ringzeit nimmt: Gewichte (am selben Tag gilt der Wert aus Ringwaage) und Profil (die neuere Änderung gewinnt).
     Kalorien rechnet nur Ringwaage aus; Ringzeit zeigt keine an. Nichts geht an einen Server. Ohne Abgleich ändert sich an Ringzeit nichts. */
  const RW_URL = "https://dnsmaur1992.github.io/ringwaage/", // Verweis „Ringwaage öffnen“ im Profil (01.12.2026)
    RW_TAG = "ringwaage-sync",
    RW_TXT = {
      de: {
        lbl: "Ringwaage",
        hint: "Gleicht mit der App Ringwaage ab: Ringwaage bekommt deine Einheiten (für den Kalorienverbrauch), Ringzeit bekommt dein Gewicht. Geburtsdatum, Geschlecht und Größe bleiben in beiden gleich. Alles über die Zwischenablage, nichts geht ins Internet.",
        btn: "Abgleichen",
        title: "Abgleich mit Ringwaage",
        got: (w, p) => `Von Ringwaage übernommen: ${w} neue oder geänderte Gewichte${p ? ", Profil (Geburtsdatum/Größe)" : ""}.`,
        none: "In der Zwischenablage lagen keine Daten von Ringwaage – das ist beim ersten Mal normal.",
        noRead: "Die Zwischenablage ließ sich nicht lesen.",
        copied: "Deine Einheiten, Turniere und dein Profil liegen jetzt in der Zwischenablage. Öffne Ringwaage und tippe dort auf „Abgleichen“. Danach hier noch einmal, damit dein Gewicht ankommt.",
        copy: "Für Ringwaage kopieren",
        copyDone: "Kopiert – jetzt in Ringwaage abgleichen",
        paste: "Klappt nicht? Text einfügen",
        pasteGo: "Übernehmen",
        pasteBad: "Das ist kein Abgleich-Text aus Ringwaage.",
        bar: "Mit Ringwaage abgleichen?",
        later: "Später",
        use: "Ringwaage nutzen",
        useSub: "Nur wenn du auch die App Ringwaage nutzt: dann kannst du hier Gewicht und Einheiten abgleichen. Aus – Ringzeit zeigt nichts davon.",
      },
      en: {
        lbl: "Ringwaage",
        hint: "Syncs with the Ringwaage app: Ringwaage gets your sessions (for the calories burned), Ringzeit gets your weight. Date of birth, sex and height stay the same in both. Everything goes through the clipboard, nothing goes online.",
        btn: "Sync",
        title: "Sync with Ringwaage",
        got: (w, p) => `Taken from Ringwaage: ${w} new or changed weights${p ? ", profile (date of birth/height)" : ""}.`,
        none: "There was no data from Ringwaage on the clipboard – that's normal the first time.",
        noRead: "The clipboard could not be read.",
        copied: "Your sessions, tournaments and profile are now on the clipboard. Open Ringwaage and tap “Sync” there. Then once more here so your weight arrives.",
        copy: "Copy for Ringwaage",
        copyDone: "Copied – now sync in Ringwaage",
        paste: "Not working? Paste text",
        pasteGo: "Apply",
        pasteBad: "This is not sync text from Ringwaage.",
        bar: "Sync with Ringwaage?",
        later: "Later",
        use: "Use Ringwaage",
        useSub: "Only if you also use the Ringwaage app: then you can sync weight and sessions here. Off – Ringzeit shows nothing of it.",
      },
    };
  const rwT = () => RW_TXT[S.profile.lang === "de" ? "de" : "en"];
  /* merkt sich, wann Geburtsdatum/Geschlecht/Größe hier zuletzt geändert wurden */
  function rwStamp() {
    const p = S.profile,
      cur = { birth: p.birth || "", sex: p.sex === "m" || p.sex === "f" ? p.sex : "x", height: +p.height >= 120 && +p.height <= 230 ? String(+p.height) : "" },
      l = p.rwSync || {};
    // leere Angaben zählen nicht als Änderung (at 0), damit sie nie Werte der anderen App überschreiben
    if (l.birth !== cur.birth || l.sex !== cur.sex || String(l.height || "") !== cur.height) p.rwSync = { ...l, ...cur, at: cur.birth || cur.height ? Date.now() : 0 };
    return p.rwSync;
  }
  function rwPacket() {
    const cut = iso(addDays(today(), -120)), st = rwStamp();
    return JSON.stringify({
      sync: RW_TAG, v: 1, from: "ringzeit", at: new Date().toISOString(),
      // Teil 62: Zeitraum, den „log“ vollständig abdeckt – Ringwaage ersetzt genau diesen Zeitraum (nichts doppelt, Älteres bleibt)
      range: { from: cut, to: iso(today()) },
      profile: { birth: st.birth, sex: st.sex, height: st.height, at: st.at },
      weights: S.weights.slice(-400),
      log: S.log.filter((e) => e && e.date >= cut && e.date <= iso(today())).map((e) => ({ date: e.date, minutes: +e.minutes || 0, rpe: e.rpe ?? null, type: e.type || "", src: e.src === "club" ? "club" : "own", sport: e.sport || mainSport() })),
      comps: (S.profile.comps || []).map((c) => ({ date: c.date, name: c.name || "", wc: c.wc ?? null, kind: c.kind || "comp" })),
    });
  }
  function rwParse(txt) {
    if (String(txt || "").length > 5e6) return null; // Security-Review 01.12.2026: kein Riesen-Text aus der Zwischenablage
    try {
      const o = JSON.parse(String(txt || "").trim());
      return o && o.sync === RW_TAG && o.v === 1 ? o : null;
    } catch (e) {
      return null;
    }
  }
  /* Paket von Ringwaage übernehmen: Gewichte (Ringwaage gewinnt am selben Tag), Profil (neuere Änderung gewinnt) */
  function rwMerge(o) {
    if (!o || o.from !== "ringwaage") return null;
    let nw = 0;
    for (const w of Array.isArray(o.weights) ? o.weights.slice(-3000) : []) {
      if (!w || !sanDate(w.date) || !(+w.kg >= 25 && +w.kg <= 200)) continue;
      const kg = Math.round(+w.kg * 10) / 10, old = S.weights.find((x) => x.date === w.date);
      if (old && old.kg === kg) continue;
      S.weights = S.weights.filter((x) => x.date !== w.date);
      S.weights.push({ date: w.date, kg });
      nw++;
    }
    S.weights.sort((a, b) => a.date.localeCompare(b.date));
    let prof = false;
    const mine = rwStamp(),
      rp = o.profile;
    const p = S.profile,
      newer = rp && +rp.at > (+mine.at || 0);
    // fehlende Angaben hier immer auffüllen, vorhandene nur durch eine neuere Änderung ersetzen
    if (rp && !newer) {
      if (!p.birth && typeof rp.birth === "string" && validBirth(rp.birth)) (p.birth = rp.birth), (p.birthYear = +rp.birth.slice(0, 4)), (prof = true);
      if (!(+p.height >= 120) && +rp.height >= 120 && +rp.height <= 230) (p.height = +rp.height), (prof = true);
      if (!p.sex && (rp.sex === "m" || rp.sex === "f")) (p.sex = rp.sex), (prof = true);
      if (prof) p.rwSync = { ...rwStamp(), at: +mine.at || 0 };
    }
    if (newer) {
      if (typeof rp.birth === "string" && validBirth(rp.birth)) {
        p.birth = rp.birth;
        p.birthYear = +rp.birth.slice(0, 4);
      }
      if (rp.sex === "m" || rp.sex === "f") p.sex = rp.sex;
      else if (p.sex === "m" || p.sex === "f") p.sex = ""; // „keine Angabe“ in Ringwaage; „Divers“ bleibt
      if (+rp.height >= 120 && +rp.height <= 230) p.height = +rp.height;
      p.rwSync = { ...rwStamp(), at: +rp.at };
      prof = true;
    }
    // got: wann zuletzt wirklich Daten von Ringwaage ankamen – nur dann fragt Ringzeit beim Öffnen nach (Betreiber 01.12.2026)
    S.profile.rwSync = { ...S.profile.rwSync, on: true, last: Date.now(), got: Date.now() };
    if (draft) Object.assign(draft, { birth: S.profile.birth, birthYear: S.profile.birthYear, sex: S.profile.sex, height: S.profile.height });
    store.save();
    return { nw, prof };
  }
  function rwSheet(res, copied, noRead) {
    const T = rwT();
    openSheet({
      kind: "show",
      title: T.title,
      html: `<span class="sub">${res ? T.got(res.nw, res.prof) : noRead ? T.noRead : T.none}</span>${copied ? `<span class="sub">${T.copied}</span>` : `<button type="button" class="btn" data-rwsync="copy">${T.copy}</button>`}<details><summary class="sub">${T.paste}</summary><textarea id="rwTxt" style="min-height:110px"></textarea><button type="button" class="btn sec" data-rwsync="paste">${T.pasteGo}</button></details>`,
    });
    render();
  }
  /* ein Tipp: lesen → übernehmen → eigenes Paket kopieren; verweigert iOS das Schreiben nach dem Lesen, kommt ein zweiter Knopf */
  async function rwRun() {
    let txt = null;
    try {
      txt = await navigator.clipboard.readText();
    } catch (e) {
      /* kein Zugriff */
    }
    const res = rwMerge(rwParse(txt));
    let copied = false;
    try {
      await navigator.clipboard.writeText(rwPacket());
      copied = true;
      S.profile.rwSync = { ...rwStamp(), last: Date.now() };
      store.save();
    } catch (e) {
      /* zweiter Tipp */
    }
    rwSheet(res, copied, txt == null);
  }
  /* Nur wer Ringwaage nutzt, bekommt den Abgleich angeboten (Betreiber 02.12.2026): Schalter „Ringwaage nutzen“, anfangs aus.
     Er geht von selbst an, wenn schon einmal Daten von Ringwaage kamen oder Ringwaage im selben Browser-Speicher liegt
     (gleiche Adresse dnsmaur1992.github.io – im Browser und auf Android; auf dem iPhone hat jede Home-Bildschirm-App ihren
     eigenen Speicher, dort bleibt es beim Schalter). Von Hand ausgeschaltet bleibt aus. Gelesen wird nur, ob es den
     Ringwaage-Speicher gibt – keine Inhalte. */
  const RW_KEYS = ["ringwaage.v1", "ringwaage-dev.v1"];
  const rwOn = () => !!(S.profile.rwSync && S.profile.rwSync.on === true);
  function rwDetect() {
    const rs = S.profile.rwSync || {};
    if (rs.on === true || rs.on === false) return rwOn();
    let found = !!rs.got;
    if (!found)
      try {
        found = RW_KEYS.some((k) => !!localStorage.getItem(k));
      } catch (e) {
        /* kein Speicherzugriff */
      }
    if (found) {
      S.profile.rwSync = { ...rs, on: true, auto: 1 };
      if (draft) draft.rwSync = { ...S.profile.rwSync };
      store.save();
    }
    return found;
  }
  function rwSetOn(on) {
    for (const p of [S.profile, draft]) if (p) p.rwSync = { ...(p.rwSync || {}), on: !!on };
    const bar = !on && document.getElementById("rwBar");
    if (bar && bar.remove) bar.remove();
    store.save();
  }
  const rwPanelHtml = () => {
    const on = rwOn() || rwDetect(),
      sw = `<button type="button" class="hrow" role="switch" aria-checked="${on}" data-rwon="${on ? 0 : 1}"><span><b>${rwT().use}</b><small>${rwT().useSub}</small></span><i class="sw" aria-hidden="true"></i></button>`;
    if (!on) return `<div class="panel"><div class="field"><div class="hlist">${sw}</div></div></div>`;
    return `<div class="panel"><div class="field"><div class="hlist">${sw}</div><span class="sub">${rwT().hint}</span><button type="button" class="btn sec" data-rwsync="run">${rwT().btn}</button><a class="btn ghost rwopen" href="${RW_URL}" target="_blank" rel="noopener">${t("hints").rwOpen} ↗</a><span class="sub">${t("hints").rwOpenHint}</span></div></div>`;
  };
  /* Hinweis oben beim Öffnen und beim Zurückkehren – nur wer Ringwaage nutzt: in den letzten 30 Tagen kamen Daten von dort */
  const RW_ACTIVE_DAYS = 30;
  function rwWantBar() {
    const rs = S.profile.rwSync;
    return !!(rs && rs.got && (rwOn() || rwDetect()) && Date.now() - rs.got <= RW_ACTIVE_DAYS * 864e5 && !(rs.last && Date.now() - rs.last < 5 * 60 * 1000));
  }
  function rwBanner() {
    if (!rwWantBar() || ui.sheet || document.getElementById("rwBar")) return;
    const el = document.createElement("div");
    el.id = "rwBar";
    el.style.cssText = "position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 10px);z-index:60;max-width:536px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--panel2);border:1px solid var(--ice);border-radius:14px;padding:10px 12px;font-weight:600;font-size:14px;box-shadow:0 8px 30px rgba(0,0,0,.5)";
    el.innerHTML = `<span>${rwT().bar}</span><span style="display:flex;gap:6px"><button type="button" class="btn" style="min-height:36px;padding:6px 12px" data-rwsync="bar">${rwT().btn}</button><button type="button" class="btn ghost" style="min-height:36px;padding:6px 10px" data-rwsync="barx" aria-label="${rwT().later}">×</button></span>`;
    document.body.appendChild(el);
  }
  document.addEventListener("click", async (ev) => {
    const sw = ev.target.closest && ev.target.closest("[data-rwon]");
    if (sw) {
      rwSetOn(sw.dataset.rwon === "1");
      return render();
    }
    const b = ev.target.closest && ev.target.closest("[data-rwsync]");
    if (!b) return;
    const k = b.dataset.rwsync,
      bar = document.getElementById("rwBar");
    if (k === "barx" || k === "bar") bar && bar.remove();
    if (k === "run" || k === "bar") return rwRun();
    if (k === "copy") {
      try {
        await navigator.clipboard.writeText(rwPacket());
        toast(rwT().copyDone);
        closeSheet();
        render();
      } catch (e) {
        openSheet({ kind: "show", title: rwT().copy, html: `<textarea readonly style="min-height:160px">${esc(rwPacket())}</textarea>` });
      }
    }
    if (k === "paste") {
      const o = rwParse((document.getElementById("rwTxt") || {}).value);
      if (!o || o.from !== "ringwaage") return toast(rwT().pasteBad);
      rwSheet(rwMerge(o), false, false);
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") rwBanner();
  });
