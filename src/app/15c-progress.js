  /* ============ Progress in the history (Betreiber 18.11.2026, Teil 36, point 5) ============
     Only what was entered: no test, no question, no extra task. Two parts, each shown only when there is something:
     - load of the last 4 weeks: entries by effort – hard (7–10), moderate (5–6), easy (1–4); entries without an effort
       are not counted;
     - strength: per exercise the first and the latest entry in the window – with weight the estimated maximum of the
       best set (Epley: kg × (1 + reps / 30)), without weight the most reps (or seconds). At least 2 entries, the 3
       exercises with the most entries. Window: since the load distribution was switched on, otherwise 8 weeks. */
  const PROG_WEEKS = 4,
    PROG_WINDOW = 56;
  function progLoadWeeks() {
    const mon = monday(today());
    return [...Array(PROG_WEEKS)].map((_, k) => {
      const from = iso(addDays(mon, -7 * (PROG_WEEKS - 1 - k))),
        to = iso(addDays(parse(from), 6)),
        es = S.log.filter((e) => e && e.date >= from && e.date <= to && Number.isFinite(+e.rpe) && e.rpe !== "" && e.rpe != null);
      return {
        from,
        hard: es.filter((e) => +e.rpe >= 7).length,
        mid: es.filter((e) => +e.rpe >= 5 && +e.rpe < 7).length,
        easy: es.filter((e) => +e.rpe < 5).length,
      };
    });
  }
  function progStart() {
    const since = loadOn() && S.profile.autoLoadSince,
      win = iso(addDays(today(), -PROG_WINDOW));
    return since && since > win ? { from: since, since: true } : { from: win, since: false };
  }
  function progStrength(from) {
    const per = {};
    S.log
      .filter((e) => e && e.date >= from && Array.isArray(e.perf))
      .sort((a, b) => a.date.localeCompare(b.date))
      .forEach((e) =>
        e.perf.forEach((p) => {
          if (!p || !EX[p.id] || !Array.isArray(p.sets)) return;
          // (Teil 93: holds have their own part below – Haltezeiten; the neck isometrics stay here)
          if (TIMED.has(p.id) && EX[p.id].key !== "str.neck_iso_hold") return;
          const kg = p.sets.filter((x) => x && +x.kg > 0 && +x.r > 0);
          const v = kg.length
            ? { kg: true, v: Math.max(...kg.map((x) => +x.kg * (1 + +x.r / 30))) }
            : { kg: false, v: Math.max(0, ...p.sets.filter((x) => x && +x.r > 0).map((x) => +x.r)) };
          if (!v.v) return;
          (per[p.id] = per[p.id] || []).push({ date: e.date, ...v });
        }),
      );
    return Object.entries(per)
      .map(([id, list]) => {
        // a change between weight and no weight is not comparable: only the kind of the latest entry counts
        const last = list[list.length - 1],
          same = list.filter((x) => x.kg === last.kg);
        return { id, n: same.length, first: same[0], last, list: same };
      })
      .filter((x) => x.n >= 2)
      .sort((a, b) => b.n - a.n || exText(a.id).name.localeCompare(exText(b.id).name))
      .slice(0, 3);
  }
  /* Teil 93 (Betreiber 08.12.2026): the hold times – since Teil 91 the stopwatch enters what was really held. Per hold
     exercise the best set of each unit in the window (neck isometrics excluded: a fixed countdown), at least 2 entries,
     the 4 most recent exercises; first → latest and the course as small bars (the last 8 units). */
  function progHolds(from) {
    const per = {};
    S.log
      .filter((e) => e && e.date >= from && Array.isArray(e.perf))
      .sort((a, b) => a.date.localeCompare(b.date))
      .forEach((e) =>
        e.perf.forEach((p) => {
          if (!p || !EX[p.id] || !TIMED.has(p.id) || EX[p.id].key === "str.neck_iso_hold" || !Array.isArray(p.sets)) return;
          const v = Math.max(0, ...p.sets.filter((x) => x && +x.r > 0).map((x) => +x.r));
          if (v) (per[p.id] = per[p.id] || []).push({ date: e.date, v });
        }),
      );
    return Object.entries(per)
      .filter(([, l]) => l.length >= 2)
      .map(([id, l]) => ({ id, list: l, first: l[0], last: l[l.length - 1] }))
      .sort((a, b) => b.last.date.localeCompare(a.last.date) || b.list.length - a.list.length)
      .slice(0, 4);
  }
  /* small bars of the last 8 units (Teil 93 holds, Teil 94 strength): height relative to the best of them */
  function progBars(list, fmtV) {
    const last8 = list.slice(-8),
      mx = Math.max(...last8.map((y) => y.v));
    return `<span class="progh" aria-hidden="true">${last8.map((y) => `<i style="height:${Math.max(12, Math.round((y.v / mx) * 100))}%" title="${esc(fmtDate(y.date))}: ${esc(fmtV(y.v))}"></i>`).join("")}</span>`;
  }
  function progHoldsHtml(st) {
    const hl = progHolds(st.from);
    if (!hl.length) return "";
    const de = S.profile.lang === "de";
    let h = `<div class="field"><span class="lab">${de ? "Haltezeiten" : "Hold times"}</span><span class="sub">${de ? "Bester Satz je Einheit in Sekunden – gemessen mit der Stoppuhr" : "Best set per session in seconds – measured with the stopwatch"}</span>`;
    h += hl
      .map((x) => {
        const pct = Math.round((x.last.v / x.first.v - 1) * 100),
          last8 = x.list.slice(-8),
          mx = Math.max(...last8.map((y) => y.v)),
          bars = last8.map((y) => `<i style="height:${Math.max(12, Math.round((y.v / mx) * 100))}%" title="${esc(fmtDate(y.date))}: ${y.v} s"></i>`).join("");
        return `<div class="progw"><span class="progd"><b>${esc(exText(x.id).name)}</b><span class="sub">${x.list.length} ${t("prog").entries}</span><span class="progh" aria-hidden="true">${bars}</span></span><span class="progv">${x.first.v} s → ${x.last.v} s<span class="sub">${pct > 0 ? "+" : ""}${pct} %</span></span></div>`;
      })
      .join("");
    return h + `</div>`;
  }
  function progressHtml() {
    const P = t("prog"),
      weeks = progLoadWeeks(),
      entries = weeks.reduce((a, w) => a + w.hard + w.mid + w.easy, 0),
      st = progStart(),
      str = progStrength(st.from),
      holds = progHoldsHtml(st);
    if (entries < 3 && !str.length && !holds) return "";
    let h = `<div><h2>${P.title}</h2><div class="panel prog">`;
    if (entries >= 3) {
      h += `<div class="field"><span class="lab">${P.loadT}</span><span class="sub">${P.loadS}</span>`;
      h += weeks
        .map(
          (w) =>
            `<div class="progw"><span class="progd progs">${P.week(parse(w.from).toLocaleDateString(S.profile.lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "short" }))}</span><span class="progc"><span class="pchip h">${w.hard} ${P.hard}</span><span class="pchip m">${w.mid} ${P.mid}</span><span class="pchip e">${w.easy} ${P.easy}</span></span></div>`,
        )
        .join("");
      h += `</div>`;
    }
    if (str.length) {
      h += `<div class="field"><span class="lab">${P.strT}</span><span class="sub">${st.since ? P.since(fmtDate(st.from)) : P.weeks8}</span>`;
      h += str
        .map((x) => {
          const pct = Math.round((x.last.v / x.first.v - 1) * 100),
            unit = x.last.kg ? " kg" : TIMED.has(x.id) ? " s" : ` ${t("reps")}`,
            fmt = (v) => (x.last.kg ? Math.round(v * 2) / 2 : Math.round(v)) + unit;
          // (Teil 94, Betreiber: weights and reps with small bars like the hold times)
          return `<div class="progw"><span class="progd"><b>${esc(exText(x.id).name)}</b><span class="sub">${x.n} ${P.entries}</span>${progBars(x.list, fmt)}</span><span class="progv">${fmt(x.first.v)} → ${fmt(x.last.v)}<span class="sub">${pct > 0 ? "+" : ""}${pct} %</span></span></div>`;
        })
        .join("");
      h += `<span class="sub">${str.some((x) => x.last.kg) ? P.est : P.raw}</span></div>`;
    }
    return h + holds + `</div></div>`;
  }
