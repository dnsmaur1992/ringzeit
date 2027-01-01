  /* ============ Teil 136: the fighter in detail – style, what to focus on, typical combos, tactical drills, tips ============ */
  /* (Betreiber 22.12.2026, Auftrag „Erweiterung der Fighter-Empfehlungen“, Freigabe des Konzepts: „den Rest reinmachen
     und Feuer frei“) every fighter of the style finder gets four folded sections under his proposal – Kampfstil, Worauf
     achten, Typische Kombinationen, Taktische Drills – in our own words, from interviews, coaching material and fight
     analyses (the sources stay in the concept document, not in the app). What is not documented is marked: the combos
     carry „belegt“, „Bausteine belegt“ (the techniques and the tactic are documented, the exact order is derived) or
     „abgeleitet“ (in the style of). No new menu item: everything sits in the fighter finder (Ratgeber → Fighter).
     Taekwondo ITF has no fighter whose style is described reliably in public – an ITF competition profile (no name)
     stands in for one.
     Training: while the focus was set from a fighter („Training danach ausrichten“, S.profile.sfF) and runs, at most one
     combo round of a unit takes one of his combos (at most one of four combo rounds), and a sparring unit takes at most
     one of his drills as a task round – never in a deload week, before a tournament (taper), in recovery or while Form
     halten runs. All of it goes through the same filters as everything else (discipline, level, age, limits, place). */
  // name → { st: [de, en] style, w: [[de, en] …] focus points, dr: [drill …], tp: [[de, en] …] tips }
  // drill: { n: [de, en] name, s: solo, b: bag (optional), p: partner (optional), pc: partner contact (controlled, with a
  // coach; never for children), r: not with a knee or ankle limit, adv: spinning or jumping (not for children, from
  // „Kurze Kombinationen sicher“), k1: K1 only (knees), lk: low kicks (Kick Light and K1 only) }
  const FD = {};
  const FD_ITF = "ITF";
  // the ITF competition profile as a fighter of the finder (its traits only choose the matching focus)
  const FD_ITF_F = { n: FD_ITF, d: "m", r: "b", w: "k", s: null, z: "m", t: "v", a: "f", x: "cut", b: "k", o: "o", y: null, kg: null, watch: ["", ""] };
  const FD_TXT = {
    de: {
      secs: ["Kampfstil", "Worauf achten", "Typische Kombinationen", "Taktische Drills", "Fighterspezifische Trainingsübungen", "Quellen"],
      src: { b: "belegt", t: "Bausteine belegt, Reihenfolge abgeleitet", a: "abgeleitet – im Stil von" },
      why: {
        disc: (l) => `nur in ${l}`,
        box: "nur im Kickboxen",
        lim: "nicht mit deiner Einschränkung",
        kid: "für Kinder noch nicht",
        age: "in deinem Alter noch nicht",
        lvl: "ab „Kurze Kombinationen sicher“",
        tkd: "für dein Niveau, Alter oder deine Einschränkung noch nicht frei",
      },
      modes: { s: "Solo", b: "Sandsack", p: "Partner" },
      coach: "Nur kontrolliert, mit Polster und mit Trainer.",
      drillHow: "Läuft sein Schwerpunkt, kommt in Sparring-Einheiten höchstens einer dieser Drills als Aufgabe, reihum – Woche 1 solo, Woche 2 am Sandsack, ab Woche 3 mit Partner, wenn einer da ist. Nicht in der Entlastungswoche, vor dem Turnier und beim „Form halten“.",
      cbHow: "Läuft sein Schwerpunkt, kommt in etwa zwei von drei Technik-Einheiten eine dieser Kombis in eine Schatten-, Sandsack- oder Pratzenrunde – reihum, damit jede wiederkommt, aber nicht zu oft. Nicht in der Entlastungswoche.",
      // (Teil 159) his fight in the unit „Angriff & Abwehr“
      adHow: "Läuft sein Schwerpunkt, wählt „Angriff & Abwehr“ die Angriffe und Abwehren, die zu ihm passen – seine Art der Abwehr (Kopfbewegung, Deckung oder Beinarbeit), seine Haupttechnik, seine Ziele und die Techniken seiner Kombis. Der Konter kommt aus seinen Kombis, wenn eine nach dieser Abwehr weitergeht.",
      exHow: "Läuft sein Schwerpunkt, kann eine davon pro Einheit eine Übung derselben Art ersetzen – nur, wenn sie zum Ziel der Einheit passt und Ort, Ausrüstung und Einschränkungen stimmen; sonst kommt die Ausweichübung oder gar kein Tausch.",
      exNone: "Für ihn ist keine eigene Übung belegt – sein Training läuft über die Kombis und Drills.",
      alt: "Ausweichübung",
      opt: "Möglichkeit",
      optHow: "Möglichkeiten setzt die App nicht selbst ein – du kannst sie in dein eigenes Training nehmen.",
      qMark: { b: "belegt", p: "prüfen" },
      qNone: "Keine belastbare öffentliche Quelle zu seinem Training gefunden – die Drills sind abgeleitet.",
      qHow: "Links öffnen sich erst auf Tippen im Browser. Die Beschreibungen in Ringzeit sind in eigenen Worten.",
      chip: (f, w, d) => `Im Stil von ${f} · Woche ${w} von 4 · noch ${d} ${d === 1 ? "Tag" : "Tage"}`,
      change: "Schwerpunkt ändern",
      end: "Schwerpunkt beenden",
      endQ: (f) => `Den Schwerpunkt im Stil von ${f} beenden? Die offenen Einheiten werden neu geplant.`,
      endYes: "Ja, beenden",
      back: "Zurück",
      today: "Fighter heute",
      rdCb: (n) => `Runde ${n} (Kombi)`,
      rdDr: (n) => `Runde ${n} (Drill)`,
      exIn: (x) => `Übung: ${x}`,
      first: "Dein Fighter erscheint ab jetzt in einzelnen Runden – tippe auf „Heute“ auf den Hinweis „Im Stil von …“ für sein Profil.",
      match: (a, b) => `passt in ${a} von ${b} Merkmalen`,
      // (Teil 141) the athletic profile of a fighter
      ap: {
        kr: ["Kraft & Rumpf", "Deine Krafteinheiten bekommen bis zu zwei Übungen für Kraftausdauer und Rumpf – im Nahkampf zählt, unter Druck viele Schläge zu schaffen."],
        fw: ["Beinarbeit & Ausdauer", "Deine Konditionseinheiten bekommen bis zu zwei Übungen für Ausdauer und schnelle, federnde Füße – Fußarbeit braucht Grundlage und Reaktivkraft."],
        mo: ["Hohe Kicks & Beweglichkeit", "Deine Beweglichkeits- und Krafteinheiten bekommen bis zu zwei Übungen für Kraft in der Endposition – hohe Kicks brauchen ein Bein, das oben bleibt."],
      },
      apLbl: "Athletik",
      apBlk: (b) => `Danach passt der 6-Wochen-Block „${b}“.`,
      apNext: (b) => `Passend zum Stil geht es weiter mit dem 6-Wochen-Block „${b}“.`,
      apGo: "Block ansehen",
      tkCb: "Taekwondo hat keinen Baukasten für eigene Kombis – die Kombis kommen über den Schwerpunkt ins Training.",
      itfName: "ITF-Wettkampfprofil",
      itfSub: "Grundmuster ohne Namen – abgeleitet aus Sparring-Lehrmaterial der ITF und den ITF-Wertungen.",
      tip: "Tipp",
      styleOf: (f) => `Im Stil von ${f}`,
      gen: "Fighter-Drill",
    },
    en: {
      secs: ["Fighting style", "What to focus on", "Typical combinations", "Tactical drills", "Fighter-specific exercises", "Sources"],
      src: { b: "documented", t: "parts documented, order derived", a: "derived – in the style of" },
      why: {
        disc: (l) => `only in ${l}`,
        box: "kickboxing only",
        lim: "not with your limitation",
        kid: "not for children yet",
        age: "not at your age yet",
        lvl: "from “Short combinations solid”",
        tkd: "not open yet for your level, age or limitation",
      },
      modes: { s: "Solo", b: "Bag", p: "Partner" },
      coach: "Controlled only, with pads and with a coach.",
      drillHow: "While his focus runs, sparring sessions take at most one of these drills as a task, in turn – week 1 solo, week 2 on the bag, from week 3 with a partner when there is one. Not in a deload week, before a tournament or during “Keep in shape”.",
      cbHow: "While his focus runs, about two of three technique sessions put one of these combos into a shadow, bag or pad round – in turn, so each comes back, but not too often. Not in a deload week.",
      adHow: "While his focus runs, „Attack & defence“ picks the attacks and defences that fit him – his kind of defence (head movement, guard or footwork), his signature technique, his targets and the techniques of his combos. The counter comes from his combos where one goes on after that defence.",
      exHow: "While his focus runs, one of them may take the place of an exercise of the same kind per session – only when it fits the aim of the session and the place, equipment and limitations allow it; otherwise the fallback comes, or no swap at all.",
      exNone: "No exercise of his own is documented – his training runs through the combos and drills.",
      alt: "Fallback",
      opt: "Possibility",
      optHow: "The app does not put possibilities in by itself – you can take them into your own training.",
      qMark: { b: "documented", p: "to check" },
      qNone: "No reliable public source on his training found – the drills are derived.",
      qHow: "Links open in the browser only when tapped. The descriptions in Ringzeit are in our own words.",
      chip: (f, w, d) => `In the style of ${f} · week ${w} of 4 · ${d} ${d === 1 ? "day" : "days"} left`,
      change: "Change focus",
      end: "End focus",
      endQ: (f) => `End the focus in the style of ${f}? The open sessions are planned again.`,
      endYes: "Yes, end it",
      back: "Back",
      today: "Fighter today",
      rdCb: (n) => `round ${n} (combo)`,
      rdDr: (n) => `round ${n} (drill)`,
      exIn: (x) => `exercise: ${x}`,
      first: "Your fighter now appears in single rounds – on “Today” tap the note “In the style of …” for his profile.",
      match: (a, b) => `matches ${a} of ${b} traits`,
      ap: {
        kr: ["Strength & core", "Your strength sessions get up to two exercises for strength endurance and the core – inside, what counts is landing many shots under pressure."],
        fw: ["Footwork & endurance", "Your conditioning sessions get up to two exercises for endurance and quick, springy feet – footwork needs a base and reactive strength."],
        mo: ["High kicks & flexibility", "Your flexibility and strength sessions get up to two exercises for strength at the end of the range – high kicks need a leg that stays up."],
      },
      apLbl: "Athletics",
      apBlk: (b) => `Afterwards the 6-week block “${b}” fits.`,
      apNext: (b) => `To fit the style, the 6-week block “${b}” comes next.`,
      apGo: "See the block",
      tkCb: "Taekwondo has no builder for own combos – the combos come into training through the focus.",
      itfName: "ITF competition profile",
      itfSub: "Basic pattern without a name – derived from ITF sparring teaching material and the ITF scoring.",
      tip: "Tip",
      styleOf: (f) => `In the style of ${f}`,
      gen: "Fighter drill",
    },
  };
  const fdT = () => FD_TXT[S.profile.lang === "en" ? "en" : "de"];
  const fdLi = () => (S.profile.lang === "en" ? 1 : 0);
  function fdKnown(n) {
    return typeof n === "string" && Object.prototype.hasOwnProperty.call(FD, n);
  }
  const fdNm = (n) => (n === FD_ITF ? fdT().itfName : n);
  // the sport of a fighter (the ITF profile: taekwondo)
  function fdSport(n) {
    if (n === FD_ITF) return "taekwondo";
    for (const sp of ["boxing", "kickboxing", "taekwondo"]) if (STY_F[sp].some((f) => f.n === n)) return sp;
    return null;
  }
  /* the fighter whose focus runs on this date: chosen in the finder, his focus still running, the sport of the unit
     (the ITF profile only in ITF units) */
  function fighterNow(ds) {
    const n = S.profile.sfF;
    if (!fdKnown(n) || !S.profile.sfoc || !sfOn(ds || iso(today()))) return null;
    const sp = typeof sportNow === "function" ? sportNow() : mainSport(),
      fs = fdSport(n);
    if (fs !== sp) return null;
    if (fs === "taekwondo" && (n === FD_ITF) !== (tkdUnitStyle() === "itf")) return null;
    return n;
  }
  /* why a combo of the fighter is not open to you ("" = open): discipline, kicks in boxing, limits, age, level –
     taekwondo through the release rules of its techniques */
  function fdWhy(c, sp = stySport()) {
    const W = fdT().why;
    if (sp === "taekwondo") {
      const M = tkm(),
        ctx = tkdCtx();
      return c.every((x) => M.TECH[x] && M.allowed(x, ctx)) ? "" : W.tkd;
    }
    if (sp === "boxing" && c.some((x) => KICKS.has(x) || x === "legup" || x === "sbf")) return W.box;
    const bad = c.find((x) => !discOk(x));
    if (bad) {
      const D = t("disc"),
        ds = ["lc", "kl", "fc", "k1"].filter((d) => discOk(bad, d));
      return W.disc(ds.map((d) => D[d]).join(", "));
    }
    if (kneeAnk() && c.some((x) => RISKY.has(x))) return W.lim;
    if (hipLim() && c.some((x) => RISKY.has(x) || HIGHK.has(x))) return W.lim;
    if (ageGroup() === "kids" && c.some((x) => ADV.has(x) || x === "back" || x === "sbf" || x === "legup")) return W.kid;
    if (young() && c.includes("back")) return W.age;
    if ((techniqueLevel() || 0) < 1 && c.some((x) => ADV.has(x) || x === "legup" || x === "sbf" || x === "back")) return W.lvl;
    return "";
  }
  // every combo of a fighter: [techniques, sides or null, [name de, name en], source mark]
  const fdCombos = (n) => (fdSport(n) === "taekwondo" ? STY_TK[n] || [] : STY_CB[n] || []);
  /* his combos that may come up in a round of this kind – open to you, and on the bag not with a wrist, shoulder or
     elbow limit for the punches (as „Meine Kombis“) */
  function fdPool(n, kind) {
    const sp = fdSport(n),
      p = S.profile;
    return fdCombos(n).filter(
      ([c]) =>
        !fdWhy(c, sp) &&
        !(sp === "taekwondo" && (lowTime() || p.limits.includes("shoulder") || p.limits.includes("wrist") || p.limits.includes("elbow")) && c.some((x) => tkm().HEAD.has(x) || (tkm().HANDS && tkm().HANDS.has(x)))) &&
        !(sp !== "taekwondo" && kind === "bag" && (p.limits.includes("wrist") || p.limits.includes("shoulder") || p.limits.includes("elbow")) && c.some((x) => !KICKS.has(x) && STRIKE.has(x))),
    );
  }
  // (Teil 132 sides) the sides of a combo of the running fighter with exactly this sequence – after „Meine Kombis“
  function fdSides(c) {
    // (Teil 140) only while his focus runs – after it ended or was changed, combos keep their own sides
    const n = fighterNow(buildDate || iso(today()));
    if (!n || !c) return null;
    const k = c.join(","),
      hit = fdCombos(n).find(([x, s]) => s && x.join(",") === k);
    return hit ? hit[1] : null;
  }
  /* one combo round of the unit takes one of his combos: shadow, bag or pad rounds with a combo of their own (not the
     easy opening, not my combos, not range & exit or partner blocks), never more than one per unit. (Teil 140, Betreiber
     22.12.2026: „Die Kombis sollen zwar wiederholt werden, aber nicht allzu intensiv“) In turn instead of by chance: of
     the units that could carry him since the focus started, two of three do, the third stays free; his combos come one
     after the other, so each comes back. Week 1 prefers a shadow round, week 2 the bag, from week 3 the pads. Never in a
     deload week, before a tournament, in recovery or while Form halten runs (fdCalm). */
  function fighterPlace(items, ds) {
    const f = fighterNow(ds);
    if (!f || !Array.isArray(items) || fdCalm(ds)) return;
    const rs = items.filter((it) => it && it.kind === "round" && ["shadow", "bag", "pads"].includes(it.k) && Array.isArray(it.combo) && !it.dist && !it.pb && !it.six && !it.evade && !it.ang),
      free = rs.filter((it) => !it.mine && !it.ease && !it.fc);
    if (rs.length < 2 || !free.length) return;
    const k = fdSeq(ds, "fdq");
    fdBuild = { ...(fdBuild || {}), fdq: 1 };
    if (k % 3 === 2) return;
    const wk = (sfState(ds) || {}).wk || 1,
      want = wk === 1 ? "shadow" : wk === 2 ? "bag" : "pads",
      it = free.find((x) => x.k === want) || free.find((x) => x.k === "shadow") || free[0],
      pool = fdPool(f, it.k);
    if (!pool.length) return;
    // the units before this one that carried him (two of every three)
    const n = k - Math.floor((k + 1) / 3);
    it.combo = pool[n % pool.length][0].slice();
    it.fc = f;
  }
  /* the drills of a fighter that fit you: knee/ankle limit, children, level, K1 knees, the discipline */
  function fdDrillWhy(d, sp) {
    const W = fdT().why,
      kid = ageGroup() === "kids";
    if (d.k1 && sp === "kickboxing" && S.profile.disc !== "k1") return W.disc(t("disc").k1);
    if (d.lk && sp === "kickboxing" && !EXTRA[S.profile.disc]) return W.disc(`${t("disc").kl}, ${t("disc").k1}`);
    if (d.r && kneeAnk()) return W.lim;
    if (d.adv && kid) return W.kid;
    if (d.adv && (techniqueLevel() || 0) < 1) return W.lvl;
    return "";
  }
  // the text of a drill for the mode of the round (partner → bag → solo), and the mode it ends up in
  function fdDrillText(d, m) {
    const kid = ageGroup() === "kids",
      lg = fdLi();
    if (m === "p" && d.p && !(d.pc && kid)) return { m: "p", tx: d.p[lg] + (d.pc ? " " + fdT().coach : "") };
    if (m === "b" && d.b) return { m: "b", tx: d.b[lg] };
    return { m: "s", tx: (d.s || d.b || d.p)[lg] };
  }
  /* a sparring unit: one task round becomes one of his drills – not when the unit is light, in a deload week, before a
     tournament, in recovery or while Form halten runs. (Teil 140) In turn from the start of the focus, at most three of
     his drills in one 4-week focus (which three moves on with the next focus), and the way follows the week: week 1
     solo, week 2 on the bag, from week 3 with the partner – never more than the unit has (a solo unit stays solo). */
  function fighterDrill(items, ds, soft) {
    const f = fighterNow(ds);
    if (!f || soft || !Array.isArray(items) || fdCalm(ds)) return;
    const sp = fdSport(f),
      all = ((FD[f] && FD[f].dr) || []).map((d, i) => [d, i]).filter(([d]) => !fdDrillWhy(d, sp));
    if (!all.length) return;
    const tasks = items.filter((it) => it && it.kind === "round" && it.k === "task" && it.m !== "t" && it.id !== "fdrill");
    if (!tasks.length) return;
    const st = sfState(ds) || { wk: 1 },
      start = (S.profile.sfoc && S.profile.sfoc.start) || ds,
      off = Math.floor(new Date(start + "T12:00:00").getTime() / 864e5 / SF_DAYS),
      dr = all.length > 3 ? [0, 1, 2].map((j) => all[(off + j) % all.length]) : all,
      it = tasks[tasks.length - 1],
      [d, i] = dr[fdSeq(ds, "fdp") % dr.length],
      rank = { s: 0, b: 1, p: 2 },
      want = st.wk === 1 ? "s" : st.wk === 2 ? "b" : "p",
      m = rank[it.m] != null && rank[it.m] < rank[want] ? it.m : want;
    fdBuild = { ...(fdBuild || {}), fdp: 1 };
    it.id = "fdrill";
    it.fd = f;
    it.di = i;
    it.m = fdDrillText(d, m).m;
  }
  /* name and text of a task round – a fighter drill by its fighter (an unknown fighter, e.g. from an older backup, keeps
     the general text of the task) */
  function taskView(it) {
    const q = TASKS.find((x) => x.id === it.id) || TASKS[0],
      x = q[S.profile.lang === "en" ? "en" : "de"];
    if (it.id === "fdrill") {
      const d = fdKnown(it.fd) && FD[it.fd].dr && FD[it.fd].dr[it.di];
      if (d) return { name: `${styShort(it.fd === FD_ITF ? fdT().itfName : it.fd)}: ${d.n[fdLi()]}`, desc: fdDrillText(d, it.m).tx, say: x[0] };
    }
    return { name: x[0], desc: taskDesc(q, it.m), say: x[0] };
  }
  // the tips of the running fighter (loader cards and his combo rounds)
  function fdTips(ds) {
    const f = fighterNow(ds);
    return f && FD[f] && FD[f].tp ? FD[f].tp.map((x) => x[fdLi()]) : [];
  }
  // a tip for a combo round in his style: the same round always the same tip
  function fdRoundTip(it) {
    if (!it || !fdKnown(it.fc) || !FD[it.fc].tp) return "";
    // (Teil 140) the tip that belongs to exactly this combo, when it has one
    const ci = fdCombos(it.fc).findIndex(([c]) => c.join(",") === (it.combo || []).join(",")),
      own = ci >= 0 && FD_CT[it.fc] && FD_CT[it.fc][ci];
    if (own) return own[fdLi()];
    const tp = FD[it.fc].tp,
      h = (it.combo || []).join("").length;
    return tp[h % tp.length][fdLi()];
  }
  /* the six folded sections under a proposal (Teil 140: four before) (all closed; the combos stay open after a tap on „übernehmen“) */
  function fdSecs(n, sp, o) {
    const x = FD[n];
    if (!x) return "";
    const T = fdT(),
      lg = fdLi(),
      open = o && o.fdOpen === n,
      sec = (i, body, op) => `<details class="hq fdsec"${op ? " open" : ""}><summary>${esc(T.secs[i])}</summary><div>${body}</div></details>`;
    let h = sec(0, `<p>${esc(x.st[lg])}</p>`);
    h += sec(1, `<ul class="fdl">${x.w.map((w) => `<li>${esc(w[lg])}</li>`).join("")}</ul>`);
    const cbs = fdCombos(n)
      .map(([c, s, nm, src]) => {
        const why = fdWhy(c, sp);
        return `<li class="${why ? "fdx" : ""}"><b>${esc(nm[lg])}</b><div class="combo">${chipRun(c, sides(c, s || null))}</div><small>${esc(T.src[src] || T.src.a)}${why ? ` · ${esc(why)}` : ""}</small></li>`;
      })
      .join("");
    h += sec(2, `<ul class="fdl fdc">${cbs}</ul><p class="sub">${esc(T.cbHow)}</p>${sp !== "taekwondo" ? `<p class="sub">${esc(T.adHow)}</p>` : ""}${sp === "taekwondo" ? `<p class="sub">${esc(T.tkCb)}</p>` : styCbBtn({ n }, sp)}`, open);
    const drs = (x.dr || [])
      .map((d) => {
        const why = fdDrillWhy(d, sp),
          kid = ageGroup() === "kids",
          ls = ["s", "b", "p"].filter((m) => d[m] && !(m === "p" && d.pc && kid)).map((m) => `<p><i>${esc(T.modes[m])}:</i> ${esc(d[m][lg])}${m === "p" && d.pc ? ` <small>${esc(T.coach)}</small>` : ""}</p>`);
        return `<li class="${why ? "fdx" : ""}"><b>${esc(d.n[lg])}</b>${why ? ` <small>${esc(why)}</small>` : ""}${ls.join("")}</li>`;
      })
      .join("");
    h += sec(3, `<ul class="fdl">${drs}</ul><p class="sub">${esc(T.drillHow)}</p>`);
    // (Teil 140) his training exercises, each with its fallback, the possibilities, and the sources
    h += sec(4, fdExHtml(n));
    h += sec(5, fdSrcHtml(n));
    return `<div class="fdsecs">${h}</div>`;
  }
  /* the ITF competition profile under the proposals of the finder (taekwondo ITF) */
  function fdItfHtml(o) {
    const T = fdT(),
      ST = STY_TXT[styLg()],
      fk = styFocus(FD_ITF_F, "taekwondo"),
      run = fk && sfOn(iso(today())) === fk && S.profile.sfF === FD_ITF,
      btn = fk ? (run ? `<p class="sub">${esc(ST.sfRun)}</p>` : `<button type="button" class="btn sec" data-sty="sf:${fk}" data-styf="${FD_ITF}" style="align-self:flex-start">${esc(ST.sfSet)}</button>`) : "";
    return `<div class="gsec"><b>${esc(T.itfName)}</b><p class="sub">${esc(T.itfSub)}</p>${btn}${fdSecs(FD_ITF, "taekwondo", o)}</div>`;
  }
