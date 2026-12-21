  /* ============ Teil 130: page tips on the first visit, „Deine erste Woche“, what can be switched off ============ */
  /* (Betreiber 21.12.2026: „GUI STARK vereinfachen … Tutorial stärker und die Hilfen falls nötig ergänzen“ – „Längere
     Tour, Tipps beim ersten Öffnen, Erste-Woche-Checkliste, und alles was man nicht will soll entfernt werden können“)
     Every main page explains itself once in two sentences, after the tour; „Verstanden“ hides it for that page, „Keine
     Tipps mehr“ for all (Profil → App & Daten → Hinweise & Extras switches them on again). */
  const TIP_TXT = {
    de: {
      week: "Oben steht deine nächste Einheit – ▶ öffnet sie. Darunter höchstens ein Hinweis (der Rest liegt gefaltet) und deine Woche als Leiste: Tipp auf einen Tag zeigt ihn.",
      session: "Die Abschnitte der Einheit sind gefaltet – ein Tipp zeigt die Übungen. „Einheit anpassen“ ändert Dauer, Ort und Ausrüstung. „Training beginnen“ führt dich Schritt für Schritt durch.",
      profile: "Alles hier gilt sofort, speichern musst du nichts. Für Feiertage und Urlaub: Alltag & Pausen → Form halten. Lesestoff steht im Ratgeber, Einstellungen unter App & Daten.",
      test: "Der Fitnesstest besteht aus kurzen Prüfungen. Das Ergebnis stellt ein, wie hart deine Einheiten sind – wiederhole ihn etwa alle sechs Wochen.",
      log: "Hier siehst du deine Einheiten, deine Serie und Bestleistungen. Einträge kannst du nachträglich ändern.",
      ok: "Verstanden",
      off: "Keine Tipps mehr",
      lbl: "Tipp",
    },
    en: {
      week: "Your next session is at the top – ▶ opens it. Below it one hint at most (the rest is folded) and your week as a strip: tap a day to see it.",
      session: "The parts of the session are folded – tap one to see the exercises. “Adjust session” changes length, place and equipment. “Begin training” guides you step by step.",
      profile: "Everything here applies at once, there is nothing to save. For holidays and vacation: Everyday life & breaks → Keep your form. Reading is in the guide, settings under App & data.",
      test: "The fitness test is a few short checks. The result sets how hard your sessions are – repeat it about every six weeks.",
      log: "Here you see your sessions, your streak and your bests. You can change entries afterwards.",
      ok: "Got it",
      off: "No more tips",
      lbl: "Tip",
    },
  };
  const tipT = () => TIP_TXT[S.profile.lang === "en" ? "en" : "de"];
  // the page of the moment: the main views only (not the profile sections, not during the tour or a training)
  function pageTipHtml() {
    const k = ui.tab,
      T = tipT();
    if (!T[k] || (k === "profile" && ui.profSec) || ui.tour != null || ui.workout || ui.onb) return "";
    if (!S.profile.toured || S.profile.example || !hintOn("tips") || (S.profile.tipsSeen || {})[k]) return "";
    return `<div class="note act ptip"><span><b>${esc(T.lbl)}:</b> ${esc(T[k])}</span><span class="minirow"><button type="button" class="btn ghost" data-tipok="${k}">${esc(T.ok)}</button><button type="button" class="btn ghost" data-hidehint="tips">${esc(T.off)}</button></span></div>`;
  }
  function tipOk(k) {
    for (const p of [S.profile, draft]) if (p) p.tipsSeen = { ...(p.tipsSeen || {}), [k]: 1 };
    store.save();
    render();
  }
