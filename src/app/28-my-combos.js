  /* ============ My combos: combos from club training, mixed into own sessions ============ */
  const MYC_GROUPS = {
    hand: ["jab", "cross", "jabb", "crossb", "hook", "hookb", "upper", "sbf"],
    kick: [
      "front",
      "round",
      "roundh",
      "side",
      "back",
      "hookk",
      "axe",
      "brazil",
      "shook",
      "tornado",
      "dblk",
      "jback",
      "jshook",
      "swfront",
      "skside",
      "skround",
      "skroundh",
      "jround",
      "jfront",
      "sweep",
      "lowk",
      "lowki",
      "calf",
      "sideh",
      "incr",
      "outcr",
      "swround",
      "knee",
      "jknee",
      "sided",
    ],
    // (Teil 132) every defence and every footwork element – complete combos
    def: ["slip", "slipx", "slipin", "duck", "weave", "roll", "lean", "parry", "block", "cover", "deflect", "check", "jam"],
    move: ["step", "stepin", "stepbk", "angle", "pivot", "swst", "cut", "feint", "fakek", "legup"],
  };
  /* (Teil 132, Betreiber 21.12.2026: „Wenn ich selbst Kombis bauen möchte, kann ich nicht bei allen Techniken zwischen
     vorne und hinten unterscheiden“) in the builder a tap on a technique with V/H switches its side. Locked are only
     techniques whose side is the technique itself: jab and cross (no side mark), the skip-step kicks (lead), the switch
     jumps (rear), the switch kicks (lead after the switch), the spinning kicks (rear) and the inside low kick (lead).
     Saved as m.s next to m.c ("L"/"R"/null = automatic); rawSides() takes them for the same sequence everywhere – the
     builder preview, the list, the sessions, the calls and the animation. */
  const SIDE_LOCK = new Set(["skside", "skround", "skroundh", "jround", "jfront", "swfront", "swround", "back", "shook", "jback", "jshook", "lowki", "sbf"]);
  const sideFree = (x) => SIDED.has(x) && !SIDE_LOCK.has(x);
  let mycSideCache = { ref: null, map: null };
  // the sides of an own combo with exactly this sequence (the last saved one wins), else null
  function mycSides(c) {
    const list = S.profile.myc;
    // (Teil 136) not among my combos: a combo of the running fighter keeps his sides
    if (!list || !list.length || !c || c.length < 2) return c && c.length >= 2 ? fdSides(c) : null;
    if (mycSideCache.ref !== list) {
      const map = new Map();
      for (const m of list) if (m && Array.isArray(m.s) && m.s.some((x) => x === "L" || x === "R") && Array.isArray(m.c)) map.set(m.c.join(","), m.s);
      mycSideCache = { ref: list, map };
    }
    return mycSideCache.map.get(c.join(",")) || fdSides(c);
  }
  /* techniques the discipline allows: low kicks only in kick light and K1, knees only in K1 */
  // (Teil 132) defences against kicks not in boxing
  // (Teil 137, Betreiber 22.12.2026: „räume den Boxbaukasten auf“) boxing: no kick at all, nothing against kicks
  // (check, jam, deflect), no kick fake, no leg that stays up, no spinning backfist – only punches, defences, footwork
  const BOX_NO = new Set(["check", "jam", "deflect", "fakek", "legup", "sbf"]);
  const discOk = (x, disc = S.profile.disc) =>
    mainSport() === "boxing" && (KICKS.has(x) || BOX_NO.has(x))
      ? false
      : // (Teil 136) the spinning backfist: K1 only (WAKO forbids every backfist in the other disciplines)
        x === "sbf"
        ? disc === "k1" && mainSport() !== "boxing"
      : x === "lowk" || x === "lowki" ? disc === "kl" || disc === "k1" : x === "calf" ? disc === "k1" : x === "knee" || x === "jknee" ? disc === "k1" : x === "dblk" || x === "skside" || x === "skround" || x === "skroundh" || x === "jround" || x === "jfront" ? disc === "lc" || disc === "fc" : true;
  function myCombos(kind) {
    const p = S.profile,
      ka = kneeAnk();
    return (p.myc || [])
      .filter((m) => m.on && m.c && m.c.length >= 2)
      .map((m) => m.c)
      .filter(
        (c) =>
          c.every((x) => TECH[x] && discOk(x)) &&
          !(ka && c.some((x) => RISKY.has(x))) &&
          !(young() && c.includes("back")) &&
          !(
            kind === "bag" &&
            (p.limits.includes("wrist") || p.limits.includes("shoulder") || p.limits.includes("elbow")) &&
            c.some((x) => !KICKS.has(x) && STRIKE.has(x))
          ),
      );
  }
  function mycSheet() {
    const cb = ui.cb,
      lg = S.profile.lang === "de" ? 0 : 1,
      L = t("myc");
    const tile = (x) =>
      `<button type="button" class="ctile${KICKS.has(x) ? " k" : ""}" data-ctech="${x}">${esc(TECH[x][lg])}</button>`;
    const o = {
      kind: "raw",
      myc: 1,
      title: cb.id ? L.edit : L.new,
      html: `<div class="cprev">${cb.c.length ? mycPrevHtml(cb) : `<span class="sub">${L.tap}</span>`}</div>${cb.c.some(sideFree) ? `<span class="sub">${esc(L.sideTap)}</span>` : ""}
          <div class="acts2"><button type="button" class="btn sec" data-cact="undo" ${cb.c.length ? "" : "disabled"}>⌫ ${L.undo}</button><button type="button" class="btn sec" data-cact="clear" ${cb.c.length ? "" : "disabled"}>${L.clear}</button></div>
          ${Object.entries(MYC_GROUPS)
            .map(([g, xs]) => [g, xs.filter((x) => discOk(x))])
            // (Teil 137) a group with nothing in it (boxing: the kicks) is left out, heading included
            .filter(([, xs]) => xs.length)
            .map(([g, xs]) => `<div class="lab">${L.groups[g]}</div><div class="ctiles">${xs.map(tile).join("")}</div>`)
            .join("")}
          <label class="lab" for="cName">${L.name}</label><input id="cName" type="text" maxlength="40" value="${esc(cb.name || "")}" placeholder="${L.namePh}">
          <div class="acts2">${cb.id ? `<button type="button" class="btn sec" data-cact="del">${t("del")}</button>` : ""}<button type="button" class="btn" data-cact="save" ${cb.c.length >= 2 ? "" : "disabled"}>${t("save")}</button></div>`,
    };
    if (ui.sheet && ui.sheet.myc) {
      Object.assign(ui.sheet, o);
      renderSheet();
    } else openSheet(o);
  }
  /* the builder preview: every technique whose side can change is a button – a tap switches V ↔ H */
  function mycPrevHtml(cb) {
    const sd = sides(cb.c, cb.s || []);
    return `<div class="combo cpick">${cb.c
      .map((x, i) =>
        sideFree(x)
          ? `<button type="button" class="cside${isKickId(x) ? " k" : ""}${cb.s && cb.s[i] ? " set" : ""}" data-cside="${i}" aria-label="${esc(techNm(x))} ${sideLbl(sd[i])}">${esc(techNm(x))}<i>${sideLbl(sd[i])}</i></button>`
          : techChip(x, sd[i]),
      )
      .join("")}</div>`;
  }
  function mycHtml() {
    const L = t("myc"),
      list = S.profile.myc || [];
    return `<div class="panel"><div class="field"><span class="lab">${L.title}</span><span class="sub">${L.hint}</span>
        ${list
          .map(
            (m) =>
              `<div class="mycrow"><button type="button" class="mycbody" data-cedit="${m.id}">${m.name ? `<b>${esc(m.name)}</b>` : ""}${comboHtml(m.c)}${Array.isArray(m.c) && m.c.every((x) => TECH[x] && discOk(x)) ? "" : `<span class="sub">${esc(L.nofit)}</span>`}</button><button type="button" class="tog ${m.on ? "on" : ""}" data-con="${m.id}" aria-label="${L.active}" aria-pressed="${!!m.on}"></button></div>`,
          )
          .join("")}
        <button type="button" class="btn sec" data-cact="new">＋ ${L.new}</button></div></div>`;
  }

