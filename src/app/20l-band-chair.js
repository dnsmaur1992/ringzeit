  /* ============ Teil 144 (Betreiber 25.12.2026): leg exercises with a resistance band and a stable chair ============
     After a video with band exercises for the legs: the knee extension and the hamstring curl (until now only on the
     machine in the gym) and the knee drive against the band – the strength to pull the knee up into the chamber. Only
     with both a band and a chair marked (catalogue "bands+chair", 08-plan.js eqFits), at home. Written in our own words.
     The chair: X120_CHAIR (20j-home-props.js), its back as a post at the side. */
  const X144_SEAT = [...X120_CHAIR(88, 118), ["rect", [88, 70], [4, 48]]],
    // the chair in front, its back on the far side: the knee rests on the seat, the hands on the backrest
    X144_KNEEL = [...X120_CHAIR(116, 116), ["rect", [160, 62], [4, 54]], ["rect", [116, 111], [20, 5]]];
  Object.assign(SKETCH, {
    // sitting, the band from the back chair leg to the ankle: the lower leg straightens forward
    "str.band_chair_leg_extension": {
      a: { ...SEAT, w: [104, 118], W: [100, 118], ea: [0, 1], EA: [0, 1], f: [142, 146], ka: [1, -1] },
      b: { ...SEAT, w: [104, 118], W: [100, 118], ea: [0, 1], EA: [0, 1], f: [166, 118], ka: [0, -1] },
      props: [...X144_SEAT, ["band", [92, 146], [142, 144]]],
      pb: [...X144_SEAT, ["band", [92, 146], [164, 120]]],
      arrow: [
        [186, 140],
        [190, 112],
      ],
    },
    // (Betreiber 25.12.2026: „das Knie auf der Sitzfläche fixiert“) one knee on the seat, hands on the backrest, the other
    // leg stands; the band from a chair leg low down to the ankle of the resting leg: the heel comes up to the glutes
    "str.band_chair_hamstring_curl": {
      a: { h: [130, 42], s: [120, 64], p: [98, 96], f: [118, 136], F: [86, 148], ka: [1, -0.6], KA: [0.3, 0], w: [158, 64], W: [160, 66], ea: [0, 1], EA: [0, 1] },
      b: { h: [130, 42], s: [120, 64], p: [98, 96], f: [94, 102], F: [86, 148], ka: [1, 0.4], KA: [0.3, 0], w: [158, 64], W: [160, 66], ea: [0, 1], EA: [0, 1] },
      props: [...X144_KNEEL, ["band", [120, 146], [118, 136]]],
      pb: [...X144_KNEEL, ["band", [120, 146], [96, 104]]],
      arrow: [
        [68, 136],
        [68, 104],
      ],
    },
    // sitting upright, the band from the front chair leg over the instep: the knee comes up to the chest
    "str.band_chair_knee_drive": {
      a: { ...SEAT, w: [104, 118], W: [100, 118], ea: [0, 1], EA: [0, 1], f: [142, 146], ka: [1, -1] },
      b: { ...SEAT, w: [104, 118], W: [100, 118], ea: [0, 1], EA: [0, 1], f: [136, 112], ka: [1, -1] },
      props: [...X144_SEAT, ["band", [132, 146], [144, 144]]],
      pb: [...X144_SEAT, ["band", [132, 146], [138, 114]]],
      arrow: [
        [170, 124],
        [170, 92],
      ],
    },
  });
  Object.assign(EXTIPS, {
    "str.band_chair_leg_extension": [
      ["Stabiler Stuhl ohne Rollen, Lehne an der Wand", "Band hinten ums Stuhlbein und um den Knöchel", "Bein fast ganz strecken, oben 1 s halten, langsam zurück"],
      ["A stable chair without wheels, its back against the wall", "Band round a back chair leg and round the ankle", "Straighten the leg almost fully, hold 1 s at the top, return slowly"],
      "Das Knie durchschnappen lassen oder den Oberschenkel von der Sitzfläche heben",
      "Snapping the knee straight or lifting the thigh off the seat",
    ],
    "str.band_chair_hamstring_curl": [
      ["Ein Knie auf die Sitzfläche (Kissen drunter), Hände auf der Lehne", "Band unten ums Stuhlbein und um den Knöchel des aufgelegten Beins", "Ferse zum Po, das Knie bleibt liegen, langsam zurück"],
      ["One knee on the seat (a cushion under it), hands on the backrest", "Band round a chair leg low down and round the ankle of the resting leg", "Heel to the glutes, the knee stays down, return slowly"],
      "Das Knie von der Sitzfläche heben oder ins Hohlkreuz gehen",
      "Lifting the knee off the seat or arching the lower back",
    ],
    "str.band_chair_knee_drive": [
      ["Aufrecht auf der vorderen Stuhlhälfte sitzen, Hände an der Sitzfläche", "Band unten ums vordere Stuhlbein und über den Spann", "Knie zur Brust, oben 1 s halten, langsam absetzen"],
      ["Sit upright on the front half of the chair, hands on the seat", "Band round a front chair leg low down and over the instep", "Knee to the chest, hold 1 s at the top, lower slowly"],
      "Sich zurücklehnen und mit dem Oberkörper Schwung holen",
      "Leaning back and swinging with the upper body",
    ],
  });

  /* (Teil 144, Betreiber 25.12.2026: „wenn du noch mehr sinnvolle Bandübungen einbauen kannst, Feuer frei“) six with only
     the band: squat, side steps for the standing leg, pull-aparts for the guard, the hip hinge, push-ups against the band,
     the glute bridge with the band over the knees */
  const X144_PU = SKETCH["str.push_ups"],
    X144_GB = SKETCH["str.glute_bridges"];
  Object.assign(SKETCH, {
    // standing on the band, the ends at the shoulders: into the squat and up against the pull
    "str.band_squats": {
      a: st({ w: [130, 62], W: [126, 64], ea: [1, 1], EA: [1, 1], f: [124, 148], F: [114, 148] }),
      b: { ...SQUAT, w: [126, 88], W: [122, 90], ea: [1, 1], EA: [1, 1] },
      props: [["band", [138, 148], [134, 62]]],
      pb: [["band", [140, 148], [130, 88]]],
      arrow: [
        [170, 120],
        [170, 80],
      ],
    },
    // the band round the legs over the ankles, the knees bent as in the stance: small steps, the band always taut
    "str.band_lateral_walk": {
      a: { h: [122, 46], s: [118, 68], p: [112, 102], f: [124, 148], F: [104, 148], ka: [1, -0.4], KA: [1, -0.4], w: [136, 72], W: [138, 68], ea: [1, 1], EA: [1, 1] },
      b: { h: [122, 46], s: [118, 68], p: [114, 102], f: [140, 148], F: [96, 148], ka: [1, -0.4], KA: [1, -0.4], w: [136, 72], W: [138, 68], ea: [1, 1], EA: [1, 1] },
      props: [["band", [106, 138], [122, 138]]],
      pb: [["band", [98, 138], [138, 138]]],
      arrows: [
        [
          [150, 120],
          [176, 120],
        ],
        [
          [80, 120],
          [56, 120],
        ],
      ],
    },
    // arms straight in front of the chest, the band pulled apart until it touches the chest
    "str.band_pull_aparts": {
      a: st({ w: [160, 64], W: [158, 66], ea: [0, 1], EA: [0, 1] }),
      b: st({ w: [146, 66], W: [100, 70], ea: [0, 1], EA: [-1, 1] }),
      props: [["band", [158, 66], [160, 64]]],
      pb: [["band", [100, 70], [146, 66]]],
      arrows: [
        [
          [160, 44],
          [180, 44],
        ],
        [
          [86, 44],
          [66, 44],
        ],
      ],
    },
    // standing on the band, arms hanging: hinge with a long back, stand up against the pull
    "str.band_hip_hinge": {
      a: HINGE({ w: [134, 126], W: [130, 128], ea: [0, 1], EA: [0, 1] }),
      b: st({ w: [124, 102], W: [120, 102], ea: [0, 1], EA: [0, 1] }),
      props: [["band", [132, 148], [138, 126]]],
      pb: [["band", [132, 148], [128, 102]]],
      arrow: [
        [190, 110],
        [176, 70],
      ],
    },
    // push-ups, the band over the upper back and under the hands
    "str.band_push_ups": {
      ...X144_PU,
      props: [["band", [119, 146], X144_PU.a.s]],
      pb: [["band", [119, 146], X144_PU.b.s]],
    },
    // glute bridge, the band just over the knees: the knees press out a little
    "str.band_glute_bridge": {
      ...X144_GB,
      props: [...(X144_GB.props || []), ["band", [112, 118], [116, 128]]],
      pb: [...(X144_GB.pb || X144_GB.props || []), ["band", [118, 112], [124, 122]]],
    },
  });
  Object.assign(EXTIPS, {
    "str.band_squats": [
      ["Auf das Band stellen, Enden vorne an den Schultern", "Hocke bis etwa waagerecht, Knie in Richtung der Zehen", "Kraftvoll hoch gegen den Zug, langsam runter"],
      ["Stand on the band, ends in front of the shoulders", "Squat to about level, knees in line with the toes", "Drive up against the pull, lower slowly"],
      "Die Knie fallen nach innen oder die Fersen heben ab",
      "The knees caving in or the heels lifting",
    ],
    "str.band_lateral_walk": [
      ["Band über den Knöcheln oder über den Knien", "Knie leicht gebeugt, aufrecht wie in der Kampfstellung", "Kleine Schritte zur Seite, das Band bleibt gespannt"],
      ["Band above the ankles or above the knees", "Knees slightly bent, upright as in the stance", "Small steps to the side, the band stays taut"],
      "Die Füße zusammenschlagen lassen oder mit dem Oberkörper schaukeln",
      "Letting the feet snap together or rocking with the upper body",
    ],
    "str.band_pull_aparts": [
      ["Arme gestreckt vor der Brust, Band schulterbreit", "Seitlich auseinander, bis das Band die Brust berührt", "Schulterblätter zusammen und nach unten, langsam zurück"],
      ["Arms straight in front of the chest, band shoulder-width", "Pull apart to the sides until the band touches the chest", "Shoulder blades together and down, return slowly"],
      "Die Schultern zu den Ohren ziehen oder ins Hohlkreuz gehen",
      "Shrugging the shoulders to the ears or arching the lower back",
    ],
    "str.band_hip_hinge": [
      ["Hüftbreit aufs Band, Arme hängen gestreckt", "Mit langem Rücken aus der Hüfte nach vorn", "Mit Po und Beinbeugern aufrichten, oben Hüfte ganz strecken"],
      ["Feet hip-width on the band, arms hanging straight", "Hinge forward from the hips with a long back", "Stand up with glutes and hamstrings, extend the hips fully"],
      "Den Rücken rund machen oder aus den Armen ziehen",
      "Rounding the back or pulling with the arms",
    ],
    "str.band_push_ups": [
      ["Band über den oberen Rücken, Enden unter den Händen", "Der Körper bleibt eine Linie", "Oben kraftvoll gegen das Band durchdrücken"],
      ["Band across the upper back, ends under the hands", "The body stays one line", "Press through powerfully against the band at the top"],
      "Die Hüfte hängt durch oder das Band rutscht in den Nacken",
      "The hips sagging or the band slipping onto the neck",
    ],
    "str.band_glute_bridge": [
      ["Füße hüftbreit, Band knapp über den Knien", "Knie leicht nach außen gegen das Band drücken", "Becken heben bis zur Linie, oben 2 s halten"],
      ["Feet hip-width, band just above the knees", "Press the knees slightly out against the band", "Lift the hips into a line, hold 2 s at the top"],
      "Die Knie nach innen fallen lassen oder ins Hohlkreuz drücken",
      "Letting the knees cave in or arching the lower back",
    ],
  });
