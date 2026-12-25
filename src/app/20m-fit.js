  /* ============ Teil 145 (Betreiber 25.12.2026): Fitness & Figur – pictures and coaching for its own exercises ============
     Biceps curls (dumbbell and band), lateral raises, overhead triceps, one-arm rows, donkey kicks, jumping jacks. Only
     in the block (FIT_ONLY, 30-focus-blocks.js). Written in our own words. */
  Object.assign(SKETCH, {
    // elbows at the sides, the weights up to the shoulders
    "str.dumbbell_curls": {
      a: st({ w: [124, 102], W: [120, 102], ea: [0, -1], EA: [0, -1] }),
      b: st({ w: [132, 62], W: [128, 64], ea: [-0.3, 1], EA: [-0.3, 1] }),
      props: [["db", [126, 104]]],
      pb: [["db", [134, 62]]],
      arrow: [
        [164, 100],
        [164, 66],
      ],
    },
    // the same against the band under the feet
    "str.band_curls": {
      a: st({ w: [124, 102], W: [120, 102], ea: [0, -1], EA: [0, -1] }),
      b: st({ w: [132, 62], W: [128, 64], ea: [-0.3, 1], EA: [-0.3, 1] }),
      props: [["band", [130, 148], [126, 102]]],
      pb: [["band", [130, 148], [134, 62]]],
      arrow: [
        [164, 100],
        [164, 66],
      ],
    },
    // the arms out to the sides up to shoulder height (one forward, one back: seen from the side)
    "str.lateral_raises": {
      a: st({ w: [126, 100], W: [114, 100], ea: [0, 1], EA: [0, 1] }),
      b: st({ w: [158, 64], W: [82, 64], ea: [0, 1], EA: [0, 1] }),
      props: [["db", [128, 102]]],
      pb: [["db", [160, 64]]],
      arrows: [
        [
          [146, 96],
          [166, 76],
        ],
        [
          [94, 96],
          [74, 76],
        ],
      ],
    },
    // elbows up, the weight behind the head and up again
    "str.overhead_triceps": {
      a: st({ w: [110, 40], W: [108, 42], ea: [0.4, -1], EA: [0.4, -1] }),
      b: st({ w: [122, 16], W: [120, 16], ea: [0.2, -1], EA: [0.2, -1] }),
      props: [["db", [108, 38]]],
      pb: [["db", [122, 12]]],
      arrow: [
        [150, 46],
        [150, 16],
      ],
    },
    // one hand and one knee on the chair, the free hand pulls the weight to the hip
    "str.dumbbell_rows": {
      a: { p: [100, 96], s: [138, 92], h: [160, 88], f: [92, 148], F: [120, 114], ka: [0.2, -1], KA: [1, 0], w: [140, 130], W: [156, 116], ea: [0, 1], EA: [0, 1] },
      b: { p: [100, 96], s: [138, 92], h: [160, 88], f: [92, 148], F: [120, 114], ka: [0.2, -1], KA: [1, 0], w: [124, 104], W: [156, 116], ea: [-1, -0.6], EA: [0, 1] },
      props: [...X120_CHAIR(112, 118), ["db", [142, 132]]],
      pb: [...X120_CHAIR(112, 118), ["db", [126, 106]]],
      arrow: [
        [186, 130],
        [186, 104],
      ],
    },
    // on all fours: one leg, knee bent, the sole up until the thigh is level
    "str.donkey_kicks": {
      a: { p: [96, 110], s: [138, 108], h: [158, 100], w: [140, 147], W: [134, 147], f: [64, 146], F: [68, 146], ka: [0, 1], KA: [0, 1], ea: [-1, 0] },
      b: { p: [96, 108], s: [138, 108], h: [158, 100], w: [140, 147], W: [134, 147], f: [70, 82], F: [68, 146], ka: [-1, 0.9], KA: [0, 1], ea: [-1, 0] },
      arrow: [
        [44, 120],
        [44, 84],
      ],
    },
    // legs apart, arms overhead – and back (seen from the side: the legs open forward and back)
    "cond.jumping_jacks": {
      a: st({ w: [124, 102], W: [116, 102], ea: [0, 1], EA: [0, 1], f: [122, 148], F: [116, 148] }),
      b: st({ h: [120, 32], s: [120, 56], p: [120, 90], w: [130, 14], W: [110, 14], ea: [1, 0], EA: [-1, 0], f: [140, 146], F: [100, 146] }),
      arrow: [
        [170, 70],
        [170, 30],
      ],
    },
  });
  Object.assign(EXTIPS, {
    "str.dumbbell_curls": [
      ["Ellbogen bleiben am Körper, Handflächen nach vorn", "Hoch zu den Schultern, oben kurz anspannen", "Langsam ablassen, ganz strecken"],
      ["Elbows stay at your sides, palms forward", "Up to the shoulders, squeeze briefly at the top", "Lower slowly, straighten fully"],
      "Mit dem Oberkörper schwingen oder die Ellbogen nach vorn ziehen",
      "Swinging with the upper body or pulling the elbows forward",
    ],
    "str.band_curls": [
      ["Beide Füße auf dem Band, Enden in den Händen", "Ellbogen am Körper, Hände zu den Schultern", "Langsam gegen den Zug zurück"],
      ["Both feet on the band, ends in the hands", "Elbows at your sides, hands to the shoulders", "Return slowly against the pull"],
      "Das Band zurückschnalzen lassen oder ins Hohlkreuz gehen",
      "Letting the band snap back or arching the lower back",
    ],
    "str.lateral_raises": [
      ["Leichtes Gewicht, Ellbogen leicht gebeugt", "Seitlich bis auf Schulterhöhe, nicht höher", "Schultern bleiben unten, langsam ablassen"],
      ["A light weight, elbows slightly bent", "Out to the sides to shoulder height, no higher", "Shoulders stay down, lower slowly"],
      "Mit Schwung hochreißen oder die Schultern zu den Ohren ziehen",
      "Jerking the weights up or shrugging the shoulders to the ears",
    ],
    "str.overhead_triceps": [
      ["Gewicht mit beiden Händen über dem Kopf", "Ellbogen zeigen nach oben und bleiben eng", "Hinter den Kopf ablassen, wieder ganz strecken"],
      ["Weight overhead with both hands", "Elbows point up and stay close", "Lower behind the head, straighten fully again"],
      "Die Ellbogen nach außen fallen lassen oder ins Hohlkreuz gehen",
      "Letting the elbows flare out or arching the lower back",
    ],
    "str.dumbbell_rows": [
      ["Hand und Knie derselben Seite auf Stuhl oder Bank", "Rücken lang und fast waagerecht", "Gewicht zur Hüfte ziehen, Ellbogen nah am Körper"],
      ["Hand and knee of the same side on a chair or bench", "Back long and almost level", "Pull the weight to the hip, elbow close to the body"],
      "Den Oberkörper aufdrehen oder mit Schwung ziehen",
      "Twisting the upper body open or pulling with momentum",
    ],
    "str.donkey_kicks": [
      ["Vierfüßlerstand, Hände unter den Schultern", "Knie gebeugt, Fußsohle nach oben", "Oberschenkel bis waagerecht, mit dem Po drücken"],
      ["On all fours, hands under the shoulders", "Knee bent, sole to the ceiling", "Thigh up to level, squeeze with the glutes"],
      "Ins Hohlkreuz gehen oder die Hüfte zur Seite kippen",
      "Arching the lower back or tilting the hips to the side",
    ],
    "cond.jumping_jacks": [
      ["Locker auf den Fußballen", "Beine auseinander, Arme über den Kopf – und zurück", "Gleichmäßiger Rhythmus, leise landen"],
      ["Light on the balls of the feet", "Legs apart, arms overhead – and back", "A steady rhythm, land quietly"],
      "Schwer auf den Fersen landen oder die Knie durchstrecken",
      "Landing heavily on the heels or locking the knees",
    ],
  });
