  /* ============ Teil 133: combos in the style of a fighter → „Meine Kombis“ ============ */
  /* (Betreiber 21.12.2026: „könnte man vllt durch die Auswahl eines Fighters auch bestimmte Kombinationen, für die die
     Fighter bekannt sind, in seinen eigenen Kombinationen-Speicher reinpacken?“) every boxer and kickboxer of the style
     finder brings two short combos in his style – typical patterns described in own words (no recordings, no claim
     that he threw exactly this), sides relative to YOUR stance. One tap puts them into „Meine Kombis“ (on, so they come
     up in the shadow, bag and partner rounds), named „<fighter>: <pattern>“; there you change or switch them off.
     Taekwondo has no own-combo builder – no button there. [combo, sides or null, [name de, name en]] */
  const STY_CB = {
    // boxing
    "Muhammad Ali": [[["jab", "jab", "cross", "stepbk"], null, ["Doppel-Jab und raus", "Double jab and out"]], [["lean", "jab", "cross"], null, ["Zurücklehnen und kontern", "Lean back and counter"]]],
    "Oleksandr Usyk": [[["jab", "angle", "cross"], null, ["Jab, Winkel, Gerade", "Jab, angle, straight"]], [["feint", "jabb", "cross", "pivot"], null, ["Finte, Körper, Gerade, Drehen", "Feint, body, straight, pivot"]]],
    "Wladimir Klitschko": [[["jab", "jab", "cross"], null, ["Jab, Jab, Gerade", "Jab, jab, straight"]], [["jab", "cross", "hook"], null, ["Jab, Gerade, Haken", "Jab, straight, hook"]]],
    "Lennox Lewis": [[["jab", "cross", "hook"], null, ["Jab, Gerade, Haken", "Jab, straight, hook"]], [["jab", "stepin", "upper", "cross"], [null, null, "R", null], ["Reingehen mit Uppercut", "Step in with the uppercut"]]],
    "Tyson Fury": [[["jab", "jab", "swst", "cross"], null, ["Jab und Auslage wechseln", "Jab and switch stance"]], [["jab", "stepbk", "jab", "cross"], null, ["Jab, raus, Jab, Gerade", "Jab, out, jab, straight"]]],
    "Dmitry Bivol": [[["jab", "jab", "cross", "stepbk"], null, ["Jab-Serie und raus", "Jab series and out"]], [["jabb", "jab", "cross"], null, ["Körper-Jab, Jab, Gerade", "Body jab, jab, straight"]]],
    "Floyd Mayweather Jr.": [[["roll", "cross"], null, ["Schulterrolle, Konter-Gerade", "Shoulder roll, counter"]], [["roll", "cross", "hook"], null, ["Rolle, Gerade, Haken", "Roll, straight, hook"]]],
    "Bernard Hopkins": [[["feint", "cross", "hook"], null, ["Führende Gerade", "Lead right"]], [["parry", "cross"], null, ["Parieren und Gerade", "Parry and straight"]]],
    "Terence Crawford": [[["swst", "jab", "cross"], null, ["Auslage wechseln, Jab, Gerade", "Switch, jab, straight"]], [["slip", "cross", "hook"], null, ["Abtauchen und kontern", "Slip and counter"]]],
    "Pernell Whitaker": [[["slip", "jab", "cross"], null, ["Abtauchen, Jab, Gerade", "Slip, jab, straight"]], [["slipin", "hookb", "hook"], [null, "L", "L"], ["Innen abtauchen, Körper-Kopf", "Inside slip, body-head"]]],
    "Vasyl Lomachenko": [[["jab", "pivot", "cross", "hook"], null, ["Jab, Drehschritt, Serie", "Jab, pivot, flurry"]], [["angle", "jab", "cross", "hookb"], null, ["Winkel und Serie", "Angle and flurry"]]],
    "Shakur Stevenson": [[["jabb", "stepbk", "cross"], null, ["Körper-Jab, raus, Gerade", "Body jab, out, straight"]], [["parry", "jab", "cross"], null, ["Parieren und antworten", "Parry and answer"]]],
    "Sugar Ray Leonard": [[["jab", "cross", "hook", "cross"], null, ["Schnelle Viererserie", "Fast four-punch flurry"]], [["feint", "jab", "cross", "upper"], null, ["Finte und Serie", "Feint and flurry"]]],
    "Roy Jones Jr.": [[["hook", "hook", "cross"], ["L", "L", null], ["Doppelter Führhand-Haken", "Double lead hook"]], [["stepbk", "hook"], [null, "L"], ["Raus und Konter-Haken", "Out and counter hook"]]],
    "Mike Tyson": [[["weave", "hookb", "hook"], null, ["Pendeln, Körper, Kopf", "Weave, body, head"]], [["slip", "upper", "hook"], null, ["Abtauchen, Uppercut, Haken", "Slip, uppercut, hook"]]],
    "Joe Frazier": [[["weave", "hook"], null, ["Pendeln und Haken", "Weave and hook"]], [["weave", "hookb", "hook"], [null, "L", "L"], ["Doppelter Haken Körper-Kopf", "Double hook body-head"]]],
    "Julio César Chávez": [[["hookb", "hook"], ["L", "L"], ["Körperhaken, Kopfhaken", "Body hook, head hook"]], [["jab", "cross", "hookb"], [null, null, "L"], ["Gerade und Körperhaken", "Straights and body hook"]]],
    "Ricky Hatton": [[["jab", "hookb"], [null, "L"], ["Jab und Leberhaken", "Jab and liver hook"]], [["hookb", "hook", "cross"], ["L", "L", null], ["Körper, Kopf, Gerade", "Body, head, straight"]]],
    "Marvin Hagler": [[["swst", "jab", "cross"], null, ["Auslage wechseln und Druck", "Switch and pressure"]], [["jab", "jab", "cross", "hook"], null, ["Harter Jab und Serie", "Hard jab and flurry"]]],
    "Gennady Golovkin": [[["jab", "jab", "hookb", "hook"], [null, null, "L", "L"], ["Jab und doppelter Haken", "Jab and double hook"]], [["jab", "cross", "hook"], null, ["Jab, Gerade, Haken", "Jab, straight, hook"]]],
    "Errol Spence Jr.": [[["jabb", "jab", "cross"], null, ["Körper-Jab und Gerade", "Body jab and straight"]], [["jab", "hookb", "cross"], null, ["Jab, Körperhaken, Gerade", "Jab, body hook, straight"]]],
    "Canelo Álvarez": [[["slip", "cross", "hookb"], null, ["Abtauchen, Gerade, Körper", "Slip, straight, body"]], [["parry", "hookb", "hook"], [null, "L", "L"], ["Parieren, Körper-Kopf", "Parry, body-head"]]],
    "Manny Pacquiao": [[["jab", "cross", "angle"], null, ["Jab, Gerade, Winkel", "Jab, straight, angle"]], [["stepin", "jab", "cross", "stepbk"], null, ["Rein, Serie, raus", "In, flurry, out"]]],
    "Naoya Inoue": [[["jab", "hookb"], [null, "L"], ["Jab und Leberhaken", "Jab and liver hook"]], [["feint", "cross", "hookb"], [null, null, "L"], ["Finte, Gerade, Körper", "Feint, straight, body"]]],
    // kickboxing
    "Giorgio Petrosyan": [[["slip", "cross", "round"], null, ["Abtauchen, Gerade, Kick", "Slip, straight, kick"]], [["parry", "cross", "lowk"], null, ["Parieren, Gerade, Low Kick", "Parry, straight, low kick"]]],
    "Ernesto Hoost": [[["jab", "cross", "hook", "lowk"], null, ["Hände und Low Kick", "Hands and low kick"]], [["jab", "cross", "lowk"], null, ["Jab, Gerade, Low Kick", "Jab, straight, low kick"]]],
    "Peter Aerts": [[["jab", "cross", "roundh"], null, ["Hände und High Kick", "Hands and high kick"]], [["lowk", "roundh"], ["R", "R"], ["Unten, oben", "Low, high"]]],
    "Remy Bonjasky": [[["jab", "cross", "jknee"], null, ["Hände und fliegendes Knie", "Hands and flying knee"]], [["front", "roundh"], null, ["Frontkick und High Kick", "Front kick and high kick"]]],
    "Semmy Schilt": [[["front", "jab", "knee"], null, ["Teep, Jab, Knie", "Teep, jab, knee"]], [["jab", "front", "roundh"], null, ["Jab, Teep, High Kick", "Jab, teep, high kick"]]],
    "Mirko Cro Cop": [[["lowk", "roundh"], ["R", "R"], ["Low Kick, High Kick", "Low kick, high kick"]], [["jab", "cross", "roundh"], [null, null, "R"], ["Hände und High Kick", "Hands and high kick"]]],
    "Andy Hug": [[["jab", "axe"], null, ["Jab und Axe-Kick", "Jab and axe kick"]], [["cross", "shook"], null, ["Gerade und Drehkick", "Straight and spinning kick"]]],
    "Rico Verhoeven": [[["jab", "cross", "hook", "lowk"], null, ["Hände und Low Kick", "Hands and low kick"]], [["jab", "cross", "round"], null, ["Jab, Gerade, Kick", "Jab, straight, kick"]]],
    "Badr Hari": [[["jab", "cross", "hook"], null, ["Harte Handserie", "Hard hand flurry"]], [["cross", "hook", "roundh"], null, ["Gerade, Haken, High Kick", "Straight, hook, high kick"]]],
    "Ramon Dekkers": [[["hook", "lowk"], null, ["Haken und Low Kick", "Hook and low kick"]], [["jab", "cross", "hook", "lowk"], null, ["Druck mit Low Kick", "Pressure with low kick"]]],
    "Buakaw Banchamek": [[["front", "round"], null, ["Teep und Mittelkick", "Teep and body kick"]], [["round", "knee"], null, ["Mittelkick und Knie", "Body kick and knee"]]],
    "Yodsanklai Fairtex": [[["jab", "round"], null, ["Jab und harter Mittelkick", "Jab and hard body kick"]], [["parry", "round"], null, ["Parieren und Mittelkick", "Parry and body kick"]]],
    "Sitthichai Sitsongpeenong": [[["check", "round"], null, ["Checken und Mittelkick", "Check and body kick"]], [["jab", "cross", "round"], null, ["Hände und Mittelkick", "Hands and body kick"]]],
    "Superbon": [[["front", "roundh"], null, ["Teep und High Kick", "Teep and high kick"]], [["feint", "roundh"], null, ["Finte und High Kick", "Feint and high kick"]]],
    "Andy Souwer": [[["jab", "cross", "knee"], null, ["Hände und Knie", "Hands and knee"]], [["hookb", "hook", "knee"], ["L", "L", null], ["Körper, Kopf, Knie", "Body, head, knee"]]],
    "Masato": [[["hook", "lowk"], null, ["Haken und Low Kick", "Hook and low kick"]], [["slip", "hook", "cross", "lowk"], null, ["Abtauchen, Hände, Low Kick", "Slip, hands, low kick"]]],
    "Nieky Holzken": [[["jab", "cross", "hook"], null, ["Saubere Handserie", "Clean hand flurry"]], [["slip", "cross", "hook"], null, ["Abtauchen und kontern", "Slip and counter"]]],
    "Marat Grigorian": [[["jab", "cross", "hookb", "lowk"], null, ["Hände, Körper, Low Kick", "Hands, body, low kick"]], [["cross", "round"], null, ["Gerade und Mittelkick", "Straight and body kick"]]],
    "Bill Wallace": [[["side", "hookk"], ["L", "L"], ["Sidekick und Hook-Kick vorne", "Lead side and hook kick"]], [["round", "hookk"], ["L", "L"], ["Roundhouse und Hook-Kick vorne", "Lead round and hook kick"]]],
    "Benny Urquidez": [[["jab", "cross", "back"], null, ["Hände und Drehkick", "Hands and spinning kick"]], [["hook", "cross", "round"], null, ["Haken, Gerade, Kick", "Hook, straight, kick"]]],
    "Raymond Daniels": [[["skside", "back"], null, ["Nachstellschritt und Drehkick", "Skip step and spinning kick"]], [["feint", "shook"], null, ["Finte und Spinning Hook Kick", "Feint and spinning hook kick"]]],
  };
  const STYC_TXT = {
    de: {
      add: (n) => `Seine Kombis übernehmen (${n})`,
      have: "Seine Kombis sind in „Meine Kombis“.",
      none: "Seine Kombis passen nicht zu deiner Disziplin.",
      added: (n, f) => `${n} Kombi${n === 1 ? "" : "s"} im Stil von ${f} in „Meine Kombis“ – dort kannst du sie ändern oder ausschalten.`,
      how: "Die Kombis sind typische Muster im Stil des Kämpfers, in eigenen Worten beschrieben – keine Originalfolgen. V und H beziehen sich auf deine Auslage.",
    },
    en: {
      add: (n) => `Take his combos (${n})`,
      have: "His combos are in “My combos”.",
      none: "His combos don't fit your discipline.",
      added: (n, f) => `${n} combo${n === 1 ? "" : "s"} in the style of ${f} in “My combos” – change or switch them off there.`,
      how: "The combos are typical patterns in the fighter's style, described in our own words – not his exact sequences. L and R refer to your stance.",
    },
  };
  const stycT = () => STYC_TXT[S.profile.lang === "en" ? "en" : "de"];
  // the combos of a fighter that fit the sport and discipline (boxing: no kicks), with their sides
  function styCombos(name, sp = stySport()) {
    if (sp === "taekwondo") return [];
    return (STY_CB[name] || []).filter(([c]) => c.length >= 2 && c.every((x) => TECH[x] && discOk(x) && !(sp === "boxing" && KICKS.has(x))));
  }
  const mycKey = (c, s) => c.join(",") + "|" + (s || []).map((x) => x || "").join(",");
  // already saved: same techniques and the same sides
  const styHave = (c, s) => (S.profile.myc || []).some((m) => mycKey(m.c, m.s) === mycKey(c, s));
  function styCbBtn(f, sp) {
    const T = stycT(),
      cs = styCombos(f.n, sp);
    if (sp === "taekwondo" || !STY_CB[f.n]) return "";
    if (!cs.length) return `<p class="sub">${esc(T.none)}</p>`;
    const open = cs.filter(([c, s]) => !styHave(c, s));
    return open.length ? `<button type="button" class="btn sec" data-sty="cb:${esc(f.n)}" style="align-self:flex-start">${esc(T.add(open.length))}</button>` : `<p class="sub">${esc(T.have)}</p>`;
  }
  // the short name in front of the pattern: the last name (the Thai fighters and Canelo by their ring name)
  const STY_SHORT = { "Buakaw Banchamek": "Buakaw", "Yodsanklai Fairtex": "Yodsanklai", "Sitthichai Sitsongpeenong": "Sitthichai", "Canelo Álvarez": "Canelo", "Mirko Cro Cop": "Cro Cop" };
  const styShort = (n) => STY_SHORT[n] || n.split(" ").filter((w) => w !== "Jr.").pop();
  const styCbName = (n, nm) => `${styShort(n)}: ${nm}`;
  function styCbAdd(name) {
    const lg = S.profile.lang === "en" ? 1 : 0,
      add = styCombos(name)
        .filter(([c, s]) => !styHave(c, s))
        .map(([c, s, nm], i) => ({ id: "m" + Date.now().toString(36) + i, c: c.slice(), ...(s ? { s: s.slice() } : {}), name: styCbName(name, nm[lg]).slice(0, 40), on: true }));
    if (!add.length) return;
    S.profile.myc = [...(S.profile.myc || []), ...add];
    if (draft) draft.myc = JSON.parse(JSON.stringify(S.profile.myc));
    store.save();
    toast(stycT().added(add.length, name));
    renderSheet();
  }
