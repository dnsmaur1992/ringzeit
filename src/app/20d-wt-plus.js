  /* ============ Teil 93 (Betreiber 08.12.2026): the Taegeuk forms for WT, like the ITF Tul (20c-itf-plus.js) ============
     The form of an exam in short on the grade card, and the article "Poomsae verstehen" (Wissen, WT only). */
  function poomsaeInfoHtml(num) {
    const x = TKDT.POOMSAE[num];
    if (!x) return "";
    const de = S.profile.lang === "de",
      L = de ? 0 : 1;
    return `<div class="tulinfo"><div><b>${esc(x.n)}</b> · ${esc(x.tri[0])} – ${esc(de ? x.tri[1] : x.tri[2])}</div><span class="sub">${esc(x.m[L])}</span><span class="sub">${de ? "Typisch" : "Typical"}: ${esc(x.keys[L])}</span><span class="sub">${de ? "Worauf es ankommt" : "What matters"}: ${esc(x.cues[L].join(" · "))}</span>${poomBtn("wt:" + num)}</div>`;
  }
  function wtReads() {
    const secs = (de) => [
      [de ? "Was eine Poomsae ist" : "What a poomsae is", de ? "Eine Poomsae ist eine festgelegte Folge von Abwehr- und Angriffstechniken gegen gedachte Gegner. Sie schult Stand, Gleichgewicht, Atmung und Rhythmus – und sie zeigt, wie sauber die Grundtechniken sitzen." : "A poomsae is a set sequence of blocks and attacks against imagined opponents. It trains stance, balance, breathing and rhythm – and shows how clean the basic techniques are."],
      [de ? "Die acht Taegeuk" : "The eight Taegeuk", de ? "Jede Taegeuk-Form steht für eines der acht Trigramme (die Zeichen der koreanischen Flagge stammen aus derselben Reihe): vom Himmel (Keon) bis zur Erde (Gon). Welche Form zu welcher Prüfung gehört, regelt die Prüfungsordnung; hier steht die übliche Kukkiwon-Reihe." : "Each Taegeuk form stands for one of the eight trigrams (the signs on the Korean flag come from the same set): from heaven (Keon) to earth (Gon). Which form belongs to which exam is set by the grading regulations; the usual Kukkiwon order is shown here."],
      [de ? "So übst du" : "How to practise", de ? "Erst Bewegung für Bewegung langsam, jede Stellung kurz prüfen; dann im Rhythmus. Blick immer zuerst in die neue Richtung, Kihap an den festgelegten Stellen. Die früheren Formen gehören weiter ins Training." : "First slowly movement by movement, checking each stance; then in rhythm. The eyes always go to the new direction first, kihap at the set points. The earlier forms stay in your training."],
      ...Object.values(TKDT.POOMSAE).map((x) => [`${x.n} · ${x.tri[0]} (${de ? x.tri[1] : x.tri[2]})`, `${x.m[de ? 0 : 1]} ${de ? "Typisch" : "Typical"}: ${x.keys[de ? 0 : 1]}.`]),
    ];
    const src = (de) => (de ? "Kukkiwon-Tradition (Trigramme der Taegeuk-Formen), allgemeines Trainingswissen – in eigenen Worten; DTU-Prüfungsordnung für die Zuordnung" : "Kukkiwon tradition (trigrams of the Taegeuk forms), general training knowledge – in our own words; DTU grading regulations for the assignment");
    return [
      {
        k: "wpoom",
        ico: '<path d="M12 3v18M3 12h18"/><path d="M6 6l12 12M18 6 6 18"/>',
        de: { t: "Poomsae verstehen", sub: "Die acht Taegeuk – Bedeutung und typische Techniken", secs: secs(true), src: src(true) },
        en: { t: "Understanding poomsae", sub: "The eight Taegeuk – meaning and typical techniques", secs: secs(false), src: src(false) },
      },
    ];
  }
