  /* ============ Teil 131: the profile one level deeper ============ */
  /* (Betreiber 21.12.2026: „lieber dann unter dem Profil in ‚Über mich‘ da drunter weiter verschachteln. also auch Punkte
     auswählen um dann eine Ebene tiefer zu kommen“) every profile area is a list of points; a point opens its own page
     with „‹ <area>“ back. The panels stay the same – renderProfile marks where each point begins (psm), profSubPage
     splits there. ui.profSub: null = the list, a key = that point, "*" = everything on one page (the help, „Deine erste
     Woche“ and other jumps to one control use it, so the marked spot is always there). */
  const psm = (k) => `<!--psub:${k}-->`;
  const PSUB_TXT = {
    de: {
      sport: ["Sport & Gürtel", "Sportart, Disziplin oder Stil, Gürtel oder Grad"],
      tech: ["Technikniveau", "Welche Techniken du schon sicher kannst"],
      person: ["Persönliches", "Geburtsdatum, Größe, Geschlecht"],
      limits: ["Einschränkungen", "Beschwerden – betroffene Übungen werden ersetzt"],
      club: ["Vereinstage", "Deine festen Vereinstrainings"],
      days: ["Ringzeit-Tage & Dauer", "An welchen Tagen und wie lange"],
      loc: ["Trainingsort", "Halle, Fitnessstudio, zu Hause, draußen"],
      load: ["Belastung verteilen", "Harte Tage automatisch planen"],
      motive: ["Motivation", "Warum du trainierst – danach richtet sich der Plan"],
      focus: ["Schwerpunkt & Block", "Woran du gerade arbeitest"],
      deload: ["Entlastungswoche", "Beenden oder selbst starten"],
      comps: ["Turniere & Prüfungen", "Deine nächsten Termine"],
      arc: ["Winter Arc", "Die Challenge"],
      relax: ["Entspannen", "Durchatmen und runterkommen"],
      week: ["Woche, Zeit & Arbeit", "Stressige Woche, Wenig Zeit, deine Arbeit"],
      keep: ["Form halten", "Feiertage, Urlaub, Reise"],
      pause: ["Pausen & K.o.", "Krank, verletzt, Urlaub, nach einem K.o."],
      fast: ["Fastenmonat", "Leichtere Einheiten im Ramadan"],
      view: ["Ansicht", "Einfach oder ausführlich, Symbole, Jahreszeiten"],
      voice: ["Stimme & Ton", "Ansagen und Musik"],
      combos: ["Meine Kombis", "Kombinationen aus dem Verein"],
      data: ["Sicherung & Daten", "Sichern, laden, Übersicht für den Trainer, Tour"],
      update: ["Update", "Nach einer neuen Version suchen"],
      rw: ["Ringwaage", "Abgleich mit Ringwaage"],
      hints: ["Hinweise & Extras", "Aus- und wieder einschalten"],
      about: ["Über die App", "Was ist neu, Regeln, Rechtliches, Speicher"],
    },
    en: {
      sport: ["Sport & belt", "Sport, discipline or style, belt or grade"],
      tech: ["Technique level", "Which techniques you already master"],
      person: ["Personal", "Date of birth, height, sex"],
      limits: ["Limitations", "Complaints – affected exercises are replaced"],
      club: ["Club days", "Your regular club trainings"],
      days: ["Ringzeit days & length", "Which days and how long"],
      loc: ["Training place", "Hall, gym, home, outside"],
      load: ["Spread the load", "Plan hard days automatically"],
      motive: ["Motivation", "Why you train – the plan follows it"],
      focus: ["Focus & block", "What you are working on"],
      deload: ["Deload week", "End it or start one"],
      comps: ["Tournaments & gradings", "Your next dates"],
      arc: ["Winter Arc", "The challenge"],
      relax: ["Relax", "Breathe and wind down"],
      week: ["Week, time & work", "Stressful week, short on time, your work"],
      keep: ["Keep your form", "Holidays, vacation, travel"],
      pause: ["Breaks & KO", "Ill, injured, holiday, after a KO"],
      fast: ["Month of fasting", "Lighter sessions in Ramadan"],
      view: ["View", "Simple or detailed, symbols, seasons"],
      voice: ["Voice & sound", "Calls and music"],
      combos: ["My combos", "Combinations from the club"],
      data: ["Backup & data", "Save, load, summary for your coach, tour"],
      update: ["Update", "Look for a new version"],
      rw: ["Ringwaage", "Sync with Ringwaage"],
      hints: ["Hints & extras", "Switch off and on again"],
      about: ["About the app", "What's new, rules, legal, storage"],
    },
  };
  const psubT = () => PSUB_TXT[S.profile.lang === "en" ? "en" : "de"];
  // the points of an area in their order (same key = one point); the note at the end apart
  function profParts(raw) {
    const out = [],
      bits = raw.split(/<!--psub:(\w+)-->/);
    let note = bits[0].trim() ? bits[0] : "";
    for (let i = 1; i < bits.length; i += 2) {
      const k = bits[i],
        html = bits[i + 1] || "";
      if (k === "_note") {
        note = html;
        continue;
      }
      if (!html.replace(/<[^>]*>/g, "").trim() && !/<(button|input|select)/.test(html)) continue;
      const x = out.find((q) => q.k === k);
      if (x) x.html += html;
      else out.push({ k, html });
    }
    // the order of the points: as in PSUB_TXT
    const ord = Object.keys(PSUB_TXT.de);
    out.sort((p, q) => (ord.indexOf(p.k) + 1 || 99) - (ord.indexOf(q.k) + 1 || 99));
    return { parts: out, note };
  }
  function profSubPage(sec, raw) {
    const PS = t("psec"),
      T = psubT(),
      { parts, note } = profParts(raw),
      sub = ui.profSub,
      back = (attr, v, l) => `<button type="button" class="pback" ${attr}="${v}">‹ ${esc(l)}</button>`;
    // an area without points (the guide) or everything at once
    if (!parts.length || sub === "*") return header(PS[sec][0]) + back("data-psec", "", PS.back) + (parts.length ? parts.map((x) => x.html).join("") + note : raw);
    const cur = sub && parts.find((x) => x.k === sub);
    if (cur) return header((T[cur.k] || [PS[sec][0]])[0]) + back("data-psub", "", PS[sec][0]) + cur.html + note;
    // one point only: straight to it
    if (parts.length === 1) return header(PS[sec][0]) + back("data-psec", "", PS.back) + parts[0].html + note;
    return (
      header(PS[sec][0]) +
      back("data-psec", "", PS.back) +
      `<div class="panel plist">${parts
        .map((x) => {
          const [a, b] = T[x.k] || [x.k, ""];
          return `<button type="button" class="grow psrow" data-psub="${x.k}"><span class="gtx"><b>${esc(a)}</b><small>${esc(b)}</small></span><span class="chev">›</span></button>`;
        })
        .join("")}</div>`
    );
  }
  /* „Über mich“ as four points: the sport part without the technique level, the technique level, the person without the
     limitations, the limitations */
  function profMeParts(p) {
    const sp = p.sport || mainSport(),
      tc = techniqueChoices(sp, sp === "taekwondo" ? p.tkd?.style : undefined, p),
      spH = profSportHtml(p),
      perH = profPersonHtml(p),
      lim = `<div class="field"><span class="lab">${t("limits")}</span>`,
      li = perH.indexOf(lim);
    let h = spH.includes(tc) && tc ? psm("sport") + spH.replace(tc, "") + psm("tech") + `<div class="panel">${tc}</div>` : psm("sport") + spH;
    h += li > 0 ? psm("person") + perH.slice(0, li) + `</div>` + psm("limits") + `<div class="panel">` + perH.slice(li) : psm("person") + perH;
    return h;
  }
