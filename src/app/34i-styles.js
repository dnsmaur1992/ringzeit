  /* ============ Teil 127 (Betreiber 19.12.2026): guide "Kämpfer mit ähnlichem Stil finden" ============
     A short question list about your own way of fighting, then three well-known fighters whose style is close to it – with
     what to watch in them and which Ringzeit focus fits. Descriptions of their styles in our own words, from what is widely
     known about them; no pictures, no links (search: name + "highlights"). Nothing is saved – only the open sheet changes.
     Taekwondo ITF has no list of its own: the WT names help for distance and kicks, the ITF championships for the rest. */
  // d distance (l long, m middle, n close) · r role (p pressure, c counter, b both) · w weapons (h hands, k kicks, m mixed)
  // s lead side (o left side in front, s right side in front – only where it is clear) · z build (g tall, m, k compact)
  // t tempo (v volume, s few hard shots) · a defence (f footwork, k head movement, d guard/block)
  const STY_F = {
    boxing: [
      ["Muhammad Ali", "l", "b", "h", "o", "g", "v", "f", ["Jab aus der Bewegung, die Distanz mit den Füßen halten, nach dem Schlag sofort aus der Linie.", "Jab on the move, keeping distance with the feet, off the line right after punching."]],
      ["Oleksandr Usyk", "l", "b", "h", "s", "g", "v", "f", ["Winkel aus der Rechtsauslage, ständige Fußarbeit, hohes Tempo auch als großer Mann.", "Angles from southpaw, constant footwork, high pace even as a big man."]],
      ["Wladimir Klitschko", "l", "c", "h", "o", "g", "s", "d", ["Der Jab hält den Gegner auf Abstand, die Gerade folgt erst, wenn die Distanz stimmt.", "The jab keeps the opponent away, the straight right only comes when the distance is right."]],
      ["Floyd Mayweather Jr.", "m", "c", "h", "o", "m", "s", "d", ["Schulterrolle als Deckung, Konter mit der Schlaghand, Timing statt Masse.", "Shoulder roll as defence, counters with the rear hand, timing over volume."]],
      ["Pernell Whitaker", "m", "c", "h", "s", "k", "v", "k", ["Ausweichen mit dem Oberkörper und sofort zurückschlagen – fast nie getroffen werden.", "Slipping with the upper body and hitting back at once – hardly ever getting hit."]],
      ["Vasyl Lomachenko", "m", "b", "h", "s", "k", "v", "f", ["Kleine Schritte um den Gegner herum, neuer Winkel, dann Serien – der Gegner steht immer falsch.", "Small steps around the opponent, a new angle, then flurries – the opponent is always out of position."]],
      ["Shakur Stevenson", "l", "c", "h", "s", "m", "s", "d", ["Distanz lesen, Jab zum Körper, kaum Treffer kassieren – Geduld als Waffe.", "Reading the distance, jab to the body, taking very few shots – patience as a weapon."]],
      ["Mike Tyson", "n", "p", "h", "o", "k", "s", "k", ["Peek-a-boo: Hände hoch, Kopf in Bewegung beim Reingehen, dann Körper-Kopf-Kombinationen.", "Peek-a-boo: hands high, head moving on the way in, then body-head combinations."]],
      ["Joe Frazier", "n", "p", "h", "o", "k", "v", "k", ["Abtauchen und Pendeln unter den Schlägen hindurch, der linke Haken als Hauptwaffe.", "Bobbing and weaving under the punches, the left hook as the main weapon."]],
      ["Julio César Chávez", "n", "p", "h", "o", "m", "v", "d", ["Ständiger Druck, Körperhaken, den Gegner müde machen.", "Constant pressure, body hooks, wearing the opponent down."]],
      ["Gennady Golovkin", "m", "p", "h", "o", "m", "s", "d", ["Mit dem Jab nach vorn, den Ring abschneiden, schwere Haken.", "Walking forward behind the jab, cutting off the ring, heavy hooks."]],
      ["Canelo Álvarez", "m", "c", "h", "o", "m", "s", "k", ["Kopfbewegung und sofort kontern, viel Arbeit zum Körper.", "Head movement and an instant counter, lots of body work."]],
      ["Manny Pacquiao", "m", "p", "h", "s", "k", "v", "f", ["Schnell rein, Serie, schnell raus mit neuem Winkel – hohes Tempo aus der Rechtsauslage.", "Quick in, a flurry, quick out at a new angle – high pace from southpaw."]],
      ["Naoya Inoue", "m", "b", "h", "o", "k", "s", "f", ["Präzise Körpertreffer, Timing und Schlagkraft bei kleiner Statur.", "Precise body shots, timing and power at a small frame."]],
    ],
    kickboxing: [
      ["Giorgio Petrosyan", "m", "c", "m", "s", "m", "s", "f", ["Distanz lesen und kontern, saubere Technik, kaum Treffer kassieren.", "Reading distance and countering, clean technique, taking very few shots."], ["k1", "kl"]],
      ["Ernesto Hoost", "m", "b", "m", "o", "g", "v", "d", ["Kombinationen mit den Händen, die mit einem Low Kick enden.", "Hand combinations that finish with a low kick."], ["k1", "kl"]],
      ["Peter Aerts", "l", "p", "k", "o", "g", "s", "d", ["Lange, harte Kicks bis zum Kopf, Druck aus der Distanz.", "Long, hard kicks up to the head, pressure from range."], ["k1", "kl"]],
      ["Remy Bonjasky", "l", "b", "k", "o", "g", "s", "f", ["Kicks aus der Distanz, das fliegende Knie als Überraschung.", "Kicks from range, the flying knee as a surprise."], ["k1", "kl"]],
      ["Mirko Cro Cop", "l", "c", "k", "s", "g", "s", "f", ["Der linke High Kick aus der Rechtsauslage, vorbereitet mit Low Kicks und Fußarbeit.", "The left high kick from southpaw, set up with low kicks and footwork."], ["k1", "kl"]],
      ["Ramon Dekkers", "n", "p", "m", "o", "k", "v", "d", ["Ständiger Druck, Haken und Low Kick im Wechsel.", "Constant pressure, hooks and low kicks in turn."], ["k1", "kl"]],
      ["Buakaw Banchamek", "m", "p", "k", "o", "m", "v", "d", ["Front-Kick (Teep) und Mittelkick in hohem Tempo, dazu das Knie.", "Push kick and body kick at a high pace, plus the knee."], ["k1", "kl"]],
      ["Andy Souwer", "m", "p", "m", "o", "m", "v", "d", ["Hohes Volumen über alle Runden, Knie und Körpertreffer.", "High volume over all rounds, knees and body shots."], ["k1", "kl"]],
      ["Badr Hari", "m", "p", "h", "o", "g", "s", "d", ["Schlagkraft mit den Händen, die Kicks öffnen den Weg.", "Punching power, the kicks open the way."], ["k1", "kl"]],
      ["Bill Wallace", "l", "b", "k", null, "m", "v", "f", ["Mehrere Kicks mit dem vorderen Bein, ohne abzusetzen – Hook-, Round- und Sidekick.", "Several kicks with the lead leg without putting it down – hook, round and side kick."], ["fc", "lc"]],
      ["Benny Urquidez", "m", "p", "m", null, "k", "v", "k", ["Kombinationen aus Händen und Füßen, Drehtechniken, ständiger Druck.", "Combinations of hands and feet, spinning techniques, constant pressure."], ["fc", "lc"]],
      ["Raymond Daniels", "l", "b", "k", null, "g", "s", "f", ["Explosive Ein- und Ausgänge aus großer Distanz, Drehkicks.", "Explosive entries and exits from long range, spinning kicks."], ["lc"]],
    ],
    taekwondo: [
      ["Steven López", "l", "c", "k", null, "g", "s", "f", ["Das vordere Bein als Waffe (Cut-Kick), Distanz halten.", "The lead leg as a weapon (cut kick), keeping distance."]],
      ["Aaron Cook", "l", "b", "k", null, "g", "v", "f", ["Viel mit dem vorderen Bein, ruhige Distanzarbeit.", "Lots of lead-leg work, calm distance control."]],
      ["Lee Dae-hoon", "m", "c", "k", null, "g", "v", "f", ["Technisch sauber, Konter und Kopftritte aus der Bewegung.", "Technically clean, counters and head kicks on the move."]],
      ["Servet Tazegül", "m", "c", "k", null, "m", "s", "f", ["Warten, dann kontern – oft mit dem Rückwärts- oder Drehtritt.", "Waiting, then countering – often with the back or spinning kick."]],
      ["Jade Jones", "n", "p", "k", null, "k", "v", "f", ["Ständiger Druck, viele Aktionen, Tritte zum Kopf.", "Constant pressure, lots of actions, kicks to the head."]],
    ],
  };
  /* (Teil 127, Betreiber 19.12.2026: „sollte Größe und Gewichtsklasse eine Rolle spielen?“) the weight range where each
     fighter is best known – l up to about 64 kg, m about 64–80 kg, h above 80 kg; your own from the last weight you
     entered (or the class of your next tournament), otherwise one more question */
  const STY_KG = {
    "Muhammad Ali": "h", "Oleksandr Usyk": "h", "Wladimir Klitschko": "h", "Floyd Mayweather Jr.": "m", "Pernell Whitaker": "l", "Vasyl Lomachenko": "l", "Shakur Stevenson": "l",
    "Mike Tyson": "h", "Joe Frazier": "h", "Julio César Chávez": "l", "Gennady Golovkin": "m", "Canelo Álvarez": "m", "Manny Pacquiao": "l", "Naoya Inoue": "l",
    "Giorgio Petrosyan": "m", "Ernesto Hoost": "h", "Peter Aerts": "h", "Remy Bonjasky": "h", "Mirko Cro Cop": "h", "Ramon Dekkers": "l", "Buakaw Banchamek": "m",
    "Andy Souwer": "m", "Badr Hari": "h", "Bill Wallace": "m", "Benny Urquidez": "l", "Raymond Daniels": "m",
    "Steven López": "m", "Aaron Cook": "m", "Lee Dae-hoon": "l", "Servet Tazegül": "l", "Jade Jones": "l",
  };
  const kgBand = (kg) => (!(kg > 0) ? null : kg <= 64 ? "l" : kg <= 80 ? "m" : "h");
  function styOwnKg() {
    const w = Array.isArray(S.weights) && S.weights.length ? +S.weights[S.weights.length - 1].kg : null,
      nc = typeof nextComp === "function" ? nextComp() : null;
    return kgBand(nc && +nc.wc > 0 ? +nc.wc : w);
  }
  const STY_TXT = {
    de: {
      t: "Kämpfer mit ähnlichem Stil",
      sub: "Ein paar Fragen zu deiner Art zu kämpfen – und wen du dir abschauen kannst",
      q: [
        ["d", "Welche Distanz liegt dir?", { l: "Lang", m: "Mittel", n: "Nah (Infight)" }],
        ["r", "Wie kämpfst du am liebsten?", { p: "Druck machen", c: "Warten und kontern", b: "Mal so, mal so" }],
        ["w", "Womit triffst du am liebsten?", { h: "Hände", k: "Kicks", m: "Beides" }],
        ["s", "Welche Seite ist vorn?", { o: "Linke Seite vorn", s: "Rechte Seite vorn (Rechtsausleger)" }],
        ["z", "Dein Körperbau?", { g: "Groß, lange Reichweite", m: "Mittel", k: "Eher klein, kompakt" }],
        ["t", "Dein Tempo?", { v: "Viele Aktionen", s: "Wenige, gezielte Treffer" }],
        ["a", "Wie verteidigst du dich am liebsten?", { f: "Beinarbeit", k: "Kopfbewegung", d: "Deckung und Blocken" }],
        ["g", "Dein Gewicht?", { l: "Bis etwa 64 kg", m: "Etwa 64–80 kg", h: "Über 80 kg" }],
      ],
      need: "Beantworte mindestens drei Fragen – dann erscheinen die Vorschläge.",
      res: "Diese Kämpfer passen zu dir",
      same: "Gemeinsam",
      watch: "Abschauen",
      search: (n) => `Suche: „${n} highlights“`,
      focus: "Passender Schwerpunkt in Ringzeit",
      how: "So schaust du richtig",
      howT: "Eine Runde dreimal ansehen: 1. nur auf die Füße achten, 2. was passiert vor seinem Angriff, 3. was macht er, wenn der Gegner angreift. Danach genau eine Sache in die nächste Schattenrunde mitnehmen.",
      itf: "Für Taekwondo ITF gibt es hier keine eigene Liste: Die WT-Namen helfen bei Distanz und Tritten; für alles andere Videos von ITF-Weltmeisterschaften in deiner Gewichtsklasse ansehen.",
      intro: [
        ["Warum das hilft", "Wer sich einen Kämpfer mit ähnlicher Größe, Distanz und Art sucht, findet Lösungen, die zum eigenen Körper passen – statt etwas nachzumachen, das nur bei einem ganz anderen Typ funktioniert."],
        ["Frag deinen Trainer", "Nach dem Training kurz fragen, worauf es bei der Übung ankam – und einen Satz dazu aufschreiben. So bleibt mehr hängen als vom Zuschauen allein."],
      ],
      src: "Stilbeschreibungen in eigenen Worten nach allgemein bekannten Merkmalen; Auswahl ohne Anspruch auf Vollständigkeit.",
      m: { d: { l: "lange Distanz", m: "mittlere Distanz", n: "Infight" }, r: { p: "Druck", c: "Konter", b: "Druck und Konter" }, w: { h: "Hände", k: "Kicks", m: "Hände und Kicks" }, s: { o: "linke Seite vorn", s: "Rechtsausleger" }, z: { g: "groß", m: "mittelgroß", k: "kompakt" }, t: { v: "viele Aktionen", s: "gezielte Treffer" }, a: { f: "Beinarbeit", k: "Kopfbewegung", d: "Deckung" }, g: { l: "ähnliches Gewicht", m: "ähnliches Gewicht", h: "ähnliches Gewicht" } },
      kgFrom: (b) => `Gewicht aus deinem letzten Eintrag: ${{ l: "bis etwa 64 kg", m: "etwa 64–80 kg", h: "über 80 kg" }[b]}`,
    },
    en: {
      t: "Fighters with a similar style",
      sub: "A few questions about how you fight – and whom you can learn from",
      q: [
        ["d", "Which distance suits you?", { l: "Long", m: "Middle", n: "Close (inside)" }],
        ["r", "How do you like to fight?", { p: "Pressure", c: "Wait and counter", b: "Both" }],
        ["w", "What do you like to hit with?", { h: "Hands", k: "Kicks", m: "Both" }],
        ["s", "Which side is in front?", { o: "Left side in front", s: "Right side in front (southpaw)" }],
        ["z", "Your build?", { g: "Tall, long reach", m: "Medium", k: "Rather small, compact" }],
        ["t", "Your pace?", { v: "Lots of actions", s: "Few, well-placed shots" }],
        ["a", "How do you like to defend?", { f: "Footwork", k: "Head movement", d: "Guard and blocking" }],
        ["g", "Your weight?", { l: "Up to about 64 kg", m: "About 64–80 kg", h: "Over 80 kg" }],
      ],
      need: "Answer at least three questions – then the suggestions appear.",
      res: "These fighters suit you",
      same: "In common",
      watch: "Learn from",
      search: (n) => `Search: “${n} highlights”`,
      focus: "Matching Ringzeit focus",
      how: "How to watch",
      howT: "Watch one round three times: 1. only the feet, 2. what happens before his attack, 3. what he does when the opponent attacks. Then take exactly one thing into your next shadow round.",
      itf: "There is no list of its own for Taekwondo ITF: the WT names help with distance and kicks; for everything else watch videos of ITF world championships in your weight class.",
      intro: [
        ["Why it helps", "A fighter of similar size, distance and way of fighting shows solutions that fit your own body – instead of copying something that only works for a completely different type."],
        ["Ask your coach", "After training, briefly ask what mattered in the drill – and write one sentence about it. More sticks than from watching alone."],
      ],
      src: "Style descriptions in our own words from widely known traits; a selection, not a complete list.",
      m: { d: { l: "long range", m: "middle range", n: "inside" }, r: { p: "pressure", c: "counter", b: "pressure and counter" }, w: { h: "hands", k: "kicks", m: "hands and kicks" }, s: { o: "left side in front", s: "southpaw" }, z: { g: "tall", m: "medium build", k: "compact" }, t: { v: "lots of actions", s: "well-placed shots" }, a: { f: "footwork", k: "head movement", d: "guard" }, g: { l: "similar weight", m: "similar weight", h: "similar weight" } },
      kgFrom: (b) => `Weight from your last entry: ${{ l: "up to about 64 kg", m: "about 64–80 kg", h: "over 80 kg" }[b]}`,
    },
  };
  const STY_KEYS = ["d", "r", "w", "s", "z", "t", "a"],
    // (the weight counts like the build and the distance together: speed and power belong to the class)
    STY_W = { d: 3, r: 3, w: 2, s: 2, z: 1, t: 2, a: 2, g: 3 };
  const styLg = () => (S.profile.lang === "de" ? "de" : "en");
  const stySport = () => (mainSport() === "boxing" ? "boxing" : mainSport() === "taekwondo" ? "taekwondo" : "kickboxing");
  // the questions that fit the sport: no "hands or kicks" in boxing and taekwondo, no lead side in taekwondo (switching stances);
  // no weight question when the weight is known
  const styQs = (lg = styLg(), sp = stySport()) =>
    STY_TXT[lg].q.filter(([k]) => !(sp !== "kickboxing" && k === "w") && !(sp === "taekwondo" && k === "s") && !(k === "g" && styOwnKg()));
  /* the closest fighters: points per matching answer, weighted; a "both" answer counts half towards either side */
  function styleMatch(ans, sp = stySport(), disc = S.profile.disc) {
    const list = STY_F[sp] || [];
    return list
      .map((f) => {
        let pts = 0,
          max = 0;
        const same = [];
        [...STY_KEYS, "g"].forEach((k, i) => {
          const v = k === "g" ? ans.g || styOwnKg() : ans[k],
            fv = k === "g" ? STY_KG[f[0]] : f[i + 1];
          if (!v || fv == null) return;
          max += STY_W[k];
          if (v === fv) {
            pts += STY_W[k];
            same.push(k);
          } else if ((k === "r" && (v === "b" || fv === "b")) || (k === "w" && (v === "m" || fv === "m")) || ((k === "d" || k === "g") && [v, fv].includes("m"))) pts += STY_W[k] / 2;
        });
        const pct = max ? Math.round((100 * pts) / max) : 0;
        // kickboxing: a fighter of your own discipline comes first when it fits about as well
        return { f, pts, pct, same, rank: pct + (sp === "kickboxing" && f[9] && f[9].includes(disc) ? 5 : 0) };
      })
      .sort((a, b) => b.rank - a.rank || b.pts - a.pts)
      .slice(0, 3);
  }
  // the Ringzeit focus that fits what the fighter does best
  const styFocus = (f) => (f[1] === "n" ? "inf" : f[1] === "l" ? "far" : f[7] === "k" ? "head" : f[2] === "c" ? "iq" : f[2] === "p" ? "ring" : "dist");
  const styleRead = () => ({
    k: "styles",
    ico: '<circle cx="9" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><path d="M14 15.2c.6-.4 1.3-.6 2-.6 2.1 0 3.8 1.4 4.3 4"/>',
    get de() {
      return { t: STY_TXT.de.t, sub: STY_TXT.de.sub, secs: STY_TXT.de.intro, src: STY_TXT.de.src };
    },
    get en() {
      return { t: STY_TXT.en.t, sub: STY_TXT.en.sub, secs: STY_TXT.en.intro, src: STY_TXT.en.src };
    },
  });
  function styleSheetHtml(o, nx) {
    const lg = styLg(),
      T = STY_TXT[lg],
      G = t("guide"),
      sp = stySport(),
      v = (o.sty = o.sty || {}),
      qs = styQs(lg, sp);
    let h = `<h3>${esc(T.t)}</h3><p class="sub">${esc(T.sub)}</p>` + T.intro.map(([a, b]) => `<div class="gsec"><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join("");
    qs.forEach(([k, q, opts]) => {
      h += `<div class="field"><span class="lab">${esc(q)}</span><div class="seg">${Object.entries(opts)
        .map(([ok, l]) => `<button type="button" data-sty="${k}:${ok}" aria-pressed="${v[k] === ok}">${esc(l)}</button>`)
        .join("")}</div></div>`;
    });
    const ownKg = styOwnKg();
    if (ownKg) h += `<p class="sub">${esc(T.kgFrom(ownKg))}</p>`;
    const n = qs.filter(([k]) => v[k]).length;
    if (n < 3) h += `<div class="note">${esc(T.need)}</div>`;
    else {
      h += `<span class="glab">${esc(T.res)}</span>`;
      for (const m of styleMatch(v, sp)) {
        const f = m.f,
          same = m.same.map((k) => (k === "g" ? T.m.g.l : T.m[k][f[STY_KEYS.indexOf(k) + 1]])).filter(Boolean),
          fk = styFocus(f),
          sf = SF_BY[fk] && SF_BY[fk].sp.includes(sp) ? SF_BY[fk] : SF_BY.dist,
          fn = sf.nm[lg === "de" ? 0 : 1];
        h += `<div class="gsec"><b>${esc(f[0])}</b> <small>${m.pct} %</small>${same.length ? `<p><i>${esc(T.same)}:</i> ${esc(same.join(", "))}</p>` : ""}<p><i>${esc(T.watch)}:</i> ${esc(f[8][lg === "de" ? 0 : 1])}</p><p class="sub">${esc(T.search(f[0]))}${fn ? ` · ${esc(T.focus)}: ${esc(fn)}` : ""}</p></div>`;
      }
      if (sp === "taekwondo" && tkdStyle() === "itf") h += `<div class="note">${esc(T.itf)}</div>`;
      h += `<div class="gsec"><b>${esc(T.how)}</b><p>${esc(T.howT)}</p></div>`;
    }
    return h + `<p class="sub gsrc">${t("src")}: ${esc(T.src)}</p><div class="acts2"><button type="button" class="btn sec" data-sx="close">${t("close")}</button><button type="button" class="btn" data-guide="${nx.k}">${G.nextRead}</button></div>`;
  }
  /* taps in the question list: only the open sheet changes, nothing is saved; a second tap clears the answer */
  function styleAction(ds) {
    const o = ui.sheet;
    if (!o || o.kind !== "guide" || o.id !== "styles") return;
    const [k, val] = String(ds.sty).split(":");
    if (!STY_KEYS.includes(k) && k !== "g") return;
    o.sty = o.sty || {};
    if (o.sty[k] === val) delete o.sty[k];
    else o.sty[k] = val;
    renderSheet();
  }
