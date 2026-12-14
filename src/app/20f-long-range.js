  /* ============ Teil 99 (Betreiber 14.12.2026): long range and the lead leg – Light and Full Contact ============
     Influences from the savate (French foot boxing) inside the WAKO rules for Light and Full Contact: kicks above the belt,
     the lead leg out of the skip step, the stop kick, the hand straight after the kick. In the app only kickboxing names
     (Betreiber). Drawings and coaching for the two new exercises; the long-range shadow fight is an interval kind and
     explains itself like the others (cond.iv_*). Written in our own words. */
  Object.assign(SKETCH, {
    // the skip step: the rear foot closes up, the lead foot glides on – the body travels forward in the stance
    "warm.skip_step_footwork": {
      a: GUARD,
      b: { ...skShift(GUARD, 12, 0), F: [128, 148] },
      arrow: [
        [100, 10],
        [150, 10],
      ],
    },
    // the side kick against the band: anchored low on the side of the standing leg, the kicking leg pushes out of the
    // chamber and holds
    "str.band_side_kick": {
      a: { ...CHAMBER, f: [140, 108], ka: [1, -1] },
      b: { ...CHAMBER, h: [100, 44], s: [106, 64], f: [182, 92], ka: [1, 0] },
      props: [["band", [62, 144], [140, 108]]],
      pb: [["band", [62, 144], [182, 92]]],
      arrow: [
        [150, 76],
        [186, 76],
      ],
      slow: true,
    },
  });
  Object.assign(EXTIPS, {
    "warm.skip_step_footwork": [
      ["Hinterer Fuß schließt nur kurz auf, nie vorbei", "Leicht auf den Fußballen, Knie locker", "Jeder dritte Schritt: vorderes Knie hoch wie zum Kick"],
      ["The rear foot closes up briefly, never past", "Light on the balls of the feet, knees soft", "Every third step: lead knee up as for a kick"],
      "Die Füße kreuzen oder springen hoch",
      "Feet crossing or jumping high",
    ],
    "str.band_side_kick": [
      ["Erst das Knie in die Ausholposition, dann strecken", "Ferse führt, Hüfte eindrehen", "Oben 2 s halten, langsam zurück"],
      ["Knee into the chamber first, then extend", "Lead with the heel, turn the hip over", "Hold 2 s at the end, return slowly"],
      "Das Knie durchdrücken oder mit dem Oberkörper weit nach hinten kippen",
      "Locking the knee or tipping the upper body far back",
    ],
  });
