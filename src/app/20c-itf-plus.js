  /* ============ Teil 91 (Betreiber 08.12.2026): ITF after General Choi's Condensed Encyclopedia (1999), own words ============
     The fundamental exercises (Saju Jirugi, Saju Makgi) and the stance drill as ITF warm-up – drawing and coaching; the
     articles on Tul, the theory of power, the tenets, the stances and the system of sparring (Wissen, ITF only); the
     coaching note of the day in ITF technique units; the Tul of the exam on the grade card. */
  const X91_WS = { h: [112, 48], s: [110, 72], p: [108, 106], f: [140, 148], F: [74, 148], ka: [1, -0.3], KA: [1, 0] };
  Object.assign(SKETCH, {
    "warm.saju_jirugi": {
      a: { ...X90_FRONT, w: [104, 98], W: [136, 98], ea: [-1, 0], EA: [1, 0] },
      b: { ...X91_WS, w: [153, 72], ea: [0, 1], W: [100, 104], EA: [-1, 0.4] },
    },
    "warm.saju_makgi": {
      a: { ...X90_FRONT, w: [104, 98], W: [136, 98], ea: [-1, 0], EA: [1, 0] },
      b: { ...X91_WS, w: [146, 112], ea: [0, -1], W: [100, 104], EA: [-1, 0.4] },
    },
    "warm.itf_stances": {
      a: { h: [100, 52], s: [98, 76], p: [96, 108], f: [132, 148], F: [68, 148], ka: [1, -0.5], KA: [1, -0.4], w: [138, 82], W: [120, 94], ea: [0, 1], EA: [0, 1] },
      b: { h: [120, 56], s: [120, 80], p: [120, 114], f: [80, 148], F: [160, 148], ka: [-1, -0.2], KA: [1, -0.2], w: [104, 110], W: [136, 110], ea: [-1, 0], EA: [1, 0] },
      slow: true,
    },
  });
  Object.assign(EXTIPS, {
    "warm.saju_jirugi": [
      ["Gunnun Sogi: vorderes Knie über der Ferse", "Die andere Faust zieht zur Hüfte, wenn der Stoß trifft", "Bei jeder Technik kurz ausatmen"],
      ["Walking stance: front knee over the heel", "The other fist pulls to the hip as the punch lands", "Breathe out briefly with every technique"],
      "Hohe, kurze Stände und Arme, die nur nach vorn schieben",
      "High, short stances and arms that only push forward",
    ],
    "warm.saju_makgi": [
      ["Abwehr beginnt mit einer Ausholbewegung", "Hüfte dreht mit, der Block endet vor dem Körper", "Blick geht zuerst in die neue Richtung"],
      ["Every block starts with a backward motion", "The hip turns along, the block ends in front of the body", "The eyes go to the new direction first"],
      "Wenden, ohne vorher hinzuschauen",
      "Turning without looking first",
    ],
    "warm.itf_stances": [
      ["Gunnun und Annun Sogi: eineinhalb Schulterbreiten", "Niunja Sogi: etwa 70 % des Gewichts hinten", "Rücken gerade, Schultern locker, Bauch fest"],
      ["Walking and sitting stance: one and a half shoulder widths", "L-stance: about 70 % of the weight at the back", "Back straight, shoulders relaxed, abdomen firm"],
      "Zu kurze Stände und die hintere Ferse in der Luft",
      "Stances too short and the rear heel in the air",
    ],
  });

  /* the coaching note of the day in an ITF technique unit: one element of the theory of power by turns */
  function itfPowerNote(ds) {
    const P = ITFT.POWER,
      day = Math.round(new Date(ds + "T12:00:00").getTime() / 864e5),
      x = P[((day % P.length) + P.length) % P.length],
      de = S.profile.lang === "de";
    return de ? `Theorie der Kraft heute – ${x[0]} (${x[2]}): ${x[3]}` : `Theory of power today – ${x[1]} (${x[2]}): ${x[4]}`;
  }

  /* the Tul of an exam on the grade card: movements, ready posture, meaning, typical techniques */
  function tulInfoHtml(code) {
    const x = ITFT.TUL[code];
    if (!x) return "";
    const de = S.profile.lang === "de",
      L = de ? 0 : 1;
    return `<div class="tulinfo"><div><b>${esc(x.n)}</b> · ${x.mv} ${de ? "Bewegungen" : "movements"} · ${esc(x.rp[L])}</div><span class="sub">${esc(x.m[L])}</span><span class="sub">${de ? "Typisch" : "Typical"}: ${esc(x.keys[L])}</span><span class="sub">${de ? "Worauf es ankommt" : "What matters"}: ${esc(x.cues[L].join(" · "))}</span>${poomBtn("itf:" + code)}</div>`;
  }

  /* the ITF articles (Wissen) */
  const ITF_ICO = {
    tul: '<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="3"/>',
    power: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    tenets: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
    stance: '<path d="M8 21l3-7-3-4 2-6M16 21l-3-7"/><circle cx="11" cy="3" r="1.5"/>',
    spar: '<path d="M4 20l6-6M20 20l-6-6M8 4l4 4 4-4"/>',
  };
  function itfReads() {
    const lg = (de) => (de ? 0 : 1),
      src = (de) => (de ? "General Choi Hong-hi: Condensed Encyclopedia of Taekwon-Do (1999) – in eigenen Worten; ITF-D Prüfungsordnung für die Zuordnung der Tul zu den Graden" : "General Choi Hong-hi: Condensed Encyclopedia of Taekwon-Do (1999) – in our own words; ITF-D grading regulations for which tul belongs to which grade"),
      gt = (code, de) => TKDT.gradeText(code, de ? "de" : "en"),
      art = (k, ico, de, en) => ({ k, ico, de, en });
    const tulSecs = (de) => [
      [de ? "Was ein Tul ist" : "What a tul is", de ? "Ein Tul ist eine festgelegte Folge von Angriffs- und Abwehrtechniken gegen gedachte Gegner. Es schult Stand, Gleichgewicht, Atmung und das Zusammenspiel von Augen, Händen und Füßen – und es ist die Grundlage für Matsogi. Jedes Tul beginnt und endet am selben Punkt." : "A tul is a set sequence of attacking and defending techniques against imagined opponents. It trains stance, balance, breathing and the interplay of eyes, hands and feet – and it is the base for matsogi. Every tul begins and ends on the same spot."],
      [de ? "So übst du" : "How to practise", de ? "Erst Bewegung für Bewegung langsam, jede Stellung kurz prüfen; dann im Rhythmus mit einer Atmung pro Bewegung. Blick immer zuerst in die neue Richtung. Die alten Tul gehören weiter ins Training." : "First slowly movement by movement, checking each stance; then in rhythm with one breath per movement. The eyes always go to the new direction first. The earlier tul stay in your training."],
      ...Object.entries(ITFT.TUL).map(([code, x]) => [`${x.n} · ${x.mv} ${de ? "Bewegungen" : "movements"} · ${gt(code, de)}`, `${x.m[lg(de)]} ${de ? "Bereitschaft" : "Ready"}: ${x.rp[lg(de)]}. ${de ? "Typisch" : "Typical"}: ${x.keys[lg(de)]}.`]),
    ];
    const powSecs = (de) => [
      [de ? "Worum es geht" : "What it is about", de ? "Kraft entsteht nicht aus Muskelmasse allein, sondern daraus, wie du deinen Körper einsetzt. Die Theorie der Kraft beschreibt sechs Bausteine – wer sie zusammenbringt, trifft auch als Leichter hart." : "Power does not come from muscle alone but from how you use your body. The theory of power describes six elements – bring them together and you hit hard even as a light person."],
      ...ITFT.POWER.map((x) => [`${x[de ? 0 : 1]} (${x[2]})`, x[de ? 3 : 4]]),
      [de ? "Die Sinuswelle" : "The sine wave", de ? "Beim Schritt kurz über das Knie anheben, dann in den Treffer hinein absenken – das Körpergewicht geht so in die Technik. Nicht flach durchschieben und nicht in Stufen hüpfen." : "While stepping, rise briefly through the knee, then sink into the impact – this puts body weight into the technique. Don't push through flat and don't hop in steps."],
    ];
    const tenSecs = (de) => [
      [de ? "Warum Grundsätze" : "Why tenets", de ? "Taekwon-Do soll nicht nur Technik schulen, sondern auch den Charakter. Die fünf Grundsätze werden in vielen ITF-Schulen zu Beginn oder Ende des Trainings gesprochen." : "Taekwon-Do is meant to train character as well as technique. Many ITF schools recite the five tenets at the start or end of training."],
      ...ITFT.TENETS.map((x) => [`${x[de ? 0 : 1]} (${x[2]})`, x[de ? 3 : 4]]),
    ];
    const stSecs = (de) => [
      [de ? "Grundregeln" : "Basic rules", de ? "Rücken gerade, Schultern locker, Bauch fest, die richtige Ausrichtung zum Gegner (frontal, halb oder seitlich), Gleichgewicht halten und die Knie federn lassen." : "Back straight, shoulders relaxed, abdomen firm, the right facing (full, half or side), keep your balance and let the knees spring."],
      ...ITFT.STANCES.map((x) => [`${x[de ? 0 : 1]} (${x[2]})`, x[de ? 3 : 4]]),
      [de ? "Grundübungen: Saju Jirugi und Saju Makgi" : "Fundamental exercises: Saju Jirugi and Saju Makgi", de ? "Aus dem parallelen Bereitschaftsstand in alle vier Richtungen: Saju Jirugi mit Fauststoß und Abwehr unten, Saju Makgi nur mit Abwehr (Handkante unten, Innenunterarm Mitte). Im und gegen den Uhrzeigersinn üben – in den ITF-Einheiten kommen beide im Aufwärmen." : "From the parallel ready stance to all four directions: Saju Jirugi with punch and low block, Saju Makgi with blocks only (low knife-hand, middle inner forearm). Practise clockwise and anticlockwise – the ITF units use both in the warm-up."],
    ];
    const spSecs = (de) => [
      [de ? "Der Weg zum freien Kampf" : "The path to free sparring", de ? "Matsogi wächst Schritt für Schritt: " + ITFT.MATSOGI.map((x) => `${x[0].replace(/k(\d)/g, "$1.")} ${de ? "Kup" : "kup"}: ${x[de ? 1 : 2]}`).join("; ") + ". Wie schnell es weitergeht, entscheidet dein Trainer." : "Matsogi grows step by step: " + ITFT.MATSOGI.map((x) => `${x[0].replace(/k(\d)/g, "$1")} kup: ${x[2]}`).join("; ") + ". Your instructor decides how fast you move on."],
      [de ? "Grundregeln für vereinbarte Formen" : "Rules for prearranged sparring", de ? "Vor und nach jeder Übung verbeugen. Immer in die Augen schauen, nicht auf Hände oder Füße. Abwehren kurz bevor die Technik ankommt, ausweichen nur so weit, dass der Konter in einer Bewegung möglich ist. Ein Konter, sofort – und beide Seiten gleich oft." : "Bow before and after each exercise. Always look into the eyes, not at hands or feet. Block just before the technique arrives, evade only as far as lets you counter in one movement. One counter, at once – and both sides equally often."],
      [de ? "Die richtige Distanz" : "The right distance", de ? "Im Drei-Schritt-Kampf steht der Fuß des Angreifers beim Treffer etwa auf Höhe des vorderen Fußes des Partners – dann sitzen Stoß und Block. Bei großem Größenunterschied passt der Größere die Stellung an (z. B. Niunja Sogi statt Gunnun Sogi)." : "In three-step sparring the attacker's foot ends roughly level with the partner's front foot at impact – then punch and block meet. With a big difference in height the taller one adjusts the stance (e.g. L-stance instead of walking stance)."],
      [de ? "Im freien Kampf" : "In free sparring", de ? "Erst schauen, dann handeln: nach dem Gruß einen Schritt zurück und den Partner lesen. Immer in sicherer Deckung, nur angreifen, wenn sich eine echte Lücke zeigt – und Lücken auch durch Täuschung schaffen. Kontrolle vor Kraft." : "Look first, then act: after the bow take a step back and read your partner. Always in a safe guard, attack only when a real opening shows – and create openings by deception too. Control before power."],
    ];
    const mk = (k, ico, tDe, tEn, subDe, subEn, f) =>
      art(k, ico, { t: tDe, sub: subDe, secs: f(true), src: src(true) }, { t: tEn, sub: subEn, secs: f(false), src: src(false) });
    return [
      mk("itul", ITF_ICO.tul, "Tul verstehen", "Understanding tul", "Bedeutung, Bewegungen und Schwerpunkte von Chon-Ji bis Choong-Moo", "Meaning, movements and focus from Chon-Ji to Choong-Moo", tulSecs),
      mk("ipower", ITF_ICO.power, "Theorie der Kraft", "Theory of power", "Sechs Bausteine für harte, kontrollierte Techniken", "Six elements of hard, controlled techniques", powSecs),
      mk("itenets", ITF_ICO.tenets, "Die fünf Grundsätze", "The five tenets", "Was Taekwon-Do außer Technik schulen will", "What Taekwon-Do trains besides technique", tenSecs),
      mk("istance", ITF_ICO.stance, "Stellungen & Grundübungen", "Stances & fundamental exercises", "Gunnun, Niunja, Annun Sogi & Co. – und Saju Jirugi/Makgi", "Walking, L- and sitting stance & co. – and Saju Jirugi/Makgi", stSecs),
      mk("imatsogi", ITF_ICO.spar, "Matsogi: vom Drei-Schritt zum freien Kampf", "Matsogi: from three-step to free sparring", "Welche Form wann kommt – und die Regeln dahinter", "Which form comes when – and the rules behind it", spSecs),
    ];
  }
