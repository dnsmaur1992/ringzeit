  /* ============ Teil 147 (Betreiber 25.12.2026: „alles bis auf Nordic Curls“) ============
     Pictures and coaching for the ladders of the back of the thighs, the calves and the trunk (12b-ladders.js): walkouts
     in the bridge, leg curls with the heels on a towel, one leg with the heel on a chair, calf raises on both legs and
     deep off the step, the long-lever plank and the rollout with a towel or an ab wheel. In our own words. */
  const X147_GB = SKETCH["str.glute_bridges"],
    X147_CALF = SKETCH["str.single_leg_calf_raises"],
    X147_FP = skLine([40, 146], 10),
    // kneeling, hands under the shoulders → long body, the arms reaching forward
    X147_RO_A = { p: [96, 112], s: [124, 104], h: [146, 100], f: [60, 146], F: [64, 146], ka: [1, 1], KA: [1, 1], w: [126, 142], W: [122, 142], ea: [0, 1], EA: [0, 1] },
    X147_RO_B = { p: [104, 124], s: [146, 126], h: [166, 120], f: [60, 146], F: [64, 146], ka: [1, 1], KA: [1, 1], w: [190, 142], W: [186, 142], ea: [1, 0], EA: [1, 0] };
  Object.assign(SKETCH, {
    // at the top of the bridge the heels walk forward until the legs are almost straight
    "str.hamstring_walkouts": {
      a: X147_GB.b,
      b: { ...X147_GB.b, p: [104, 126], f: [158, 148], F: [158, 148] },
      arrow: [
        [150, 136],
        [176, 136],
      ],
    },
    // the heel on the seat, the other leg up: the hips up through the heel
    "str.elevated_single_leg_bridge": {
      a: { s: [66, 140], h: [44, 138], p: [98, 142], f: [146, 120], F: [112, 92], ka: [0, -1], KA: [1, -1], w: [90, 146], ea: [0, -1] },
      b: { s: [66, 140], h: [44, 138], p: [106, 120], f: [146, 120], F: [128, 76], ka: [0, -1], KA: [1, -1], w: [90, 146], ea: [0, -1] },
      props: X120_CHAIR(132, 124),
      arrow: [
        [200, 140],
        [200, 112],
      ],
    },
    // the heels on a towel, the hips up: slide out until the legs are almost straight and pull back in
    "str.towel_leg_curls": {
      a: X147_GB.b,
      b: { ...X147_GB.b, p: [104, 126], f: [158, 148], F: [158, 148] },
      props: [["towel", [120, 147], [140, 147]]],
      pb: [["towel", [148, 147], [168, 147]]],
      arrow: [
        [176, 136],
        [150, 136],
      ],
    },
    // both feet on the floor: up onto the balls of the feet and down
    "str.calf_raises": {
      a: { h: [120, 30], s: [120, 54], p: [120, 88], w: [123, 94], W: [117, 94], f: [124, 146], F: [116, 146] },
      b: { h: [120, 22], s: [120, 46], p: [120, 80], w: [123, 86], W: [117, 86], f: [126, 140], F: [118, 140] },
      arrow: [
        [170, 70],
        [170, 48],
      ],
    },
    // one leg on the step: the heel deep below the edge over three seconds, then all the way up
    "str.deficit_calf_raises": {
      a: { ...X147_CALF.a, h: [120, 30], s: [120, 54], p: [120, 88], w: [123, 94], W: [117, 94], f: [122, 142], F: [98, 112] },
      b: X147_CALF.b,
      props: X147_CALF.props,
      arrow: [
        [170, 70],
        [170, 40],
      ],
      slow: true,
    },
    // the elbows a hand's width in front of the shoulders: hold
    "str.long_lever_plank": {
      a: { ...X147_FP, w: [X147_FP.s[0] + 38, 146], ea: [1, 1] },
      hold: true,
      arrows: [
        [
          [163, 110],
          [181, 105],
        ],
        [
          [34, 140],
          [16, 145],
        ],
      ],
    },
    // the towel slides forward under the hands, the back stays straight
    "str.towel_rollouts": {
      a: X147_RO_A,
      b: X147_RO_B,
      props: [["towel", [114, 146], [134, 146]]],
      pb: [["towel", [178, 146], [198, 146]]],
      arrow: [
        [150, 92],
        [184, 92],
      ],
    },
    "str.ab_wheel_rollouts": {
      a: X147_RO_A,
      b: X147_RO_B,
      props: [["wheel", [124, 141], 7]],
      pb: [["wheel", [188, 141], 7]],
      arrow: [
        [150, 92],
        [184, 92],
      ],
    },
  });
  Object.assign(EXTIPS, {
    "str.hamstring_walkouts": [
      ["Oben in der Glute Bridge bleiben", "Fersen in kleinen Schritten nach vorn, bis die Beine fast gestreckt sind", "Genauso zurück, die Hüfte bleibt oben"],
      ["Stay at the top of the glute bridge", "Walk the heels forward in small steps until the legs are almost straight", "Back the same way, the hips stay up"],
      "Die Hüfte sinkt ab oder der Rücken geht ins Hohlkreuz",
      "The hips drop or the lower back arches",
    ],
    "str.elevated_single_leg_bridge": [
      ["Ferse auf die Sitzfläche, das andere Bein nach oben", "Über die Ferse hochdrücken, bis Knie, Hüfte und Schulter eine Linie bilden", "Oben kurz halten, langsam ablassen"],
      ["Heel on the seat, the other leg pointing up", "Press up through the heel until knee, hip and shoulder form one line", "Hold briefly at the top, lower slowly"],
      "Mit dem unteren Rücken hochdrücken statt mit Po und Oberschenkel",
      "Pushing up with the lower back instead of the glutes and thighs",
    ],
    "str.towel_leg_curls": [
      ["Glatter Boden, Fersen auf dem Handtuch, Hüfte hoch", "Fersen langsam nach vorn schieben, bis die Beine fast gestreckt sind", "Mit der Rückseite der Oberschenkel heranziehen, die Hüfte bleibt oben"],
      ["A smooth floor, heels on the towel, hips up", "Slide the heels slowly forward until the legs are almost straight", "Pull them in with the back of the thighs, the hips stay up"],
      "Die Hüfte sinkt ab, sobald die Beine lang werden",
      "The hips drop as soon as the legs get long",
    ],
    "str.calf_raises": [
      ["Hüftbreit stehen, eine Hand leicht an der Wand", "Langsam hoch auf die Ballen, oben kurz halten", "Kontrolliert ab, bis die Fersen den Boden berühren"],
      ["Stand hip-width, one hand lightly on the wall", "Rise slowly onto the balls of the feet, hold briefly", "Lower under control until the heels touch the floor"],
      "Wippen statt ganz hoch und ganz runter",
      "Bouncing instead of going all the way up and down",
    ],
    "str.deficit_calf_raises": [
      ["Fußballen auf der Stufenkante, Hand am Geländer", "Ferse in 3 s tief unter die Kante sinken lassen", "Unten kurz halten, ganz hoch auf den Ballen"],
      ["Ball of the foot on the edge of the step, hand on the rail", "Lower the heel well below the edge over 3 s", "Pause at the bottom, rise all the way onto the ball of the foot"],
      "Unten abfedern oder das Knie beugen",
      "Bouncing at the bottom or bending the knee",
    ],
    "str.long_lever_plank": [
      ["Ellbogen eine Handbreit vor den Schultern", "Bauch und Po fest, Becken leicht eingerollt", "Rücken gerade, ruhig atmen"],
      ["Elbows a hand's width in front of the shoulders", "Brace stomach and glutes, tuck the pelvis slightly", "Back straight, breathe calmly"],
      "Ins Hohlkreuz fallen oder den Po hochschieben",
      "Arching the lower back or pushing the backside up",
    ],
    "str.towel_rollouts": [
      ["Glatter Boden, Hände auf einem kleinen Handtuch", "Hände nach vorn gleiten lassen, der Rücken bleibt gerade", "Mit festem Bauch zurückziehen"],
      ["A smooth floor, hands on a small towel", "Slide the hands forward, the back stays straight", "Pull back with a braced stomach"],
      "Zu weit hinaus und ins Hohlkreuz fallen",
      "Going too far and dropping into an arched back",
    ],
    "str.ab_wheel_rollouts": [
      ["Im Kniestand, Hände am Roller unter den Schultern", "Langsam nach vorn rollen, der Rücken bleibt gerade", "Mit festem Bauch zurückrollen"],
      ["Kneeling, hands on the wheel under the shoulders", "Roll forward slowly, the back stays straight", "Roll back with a braced stomach"],
      "Zu weit hinaus und ins Hohlkreuz fallen",
      "Going too far and dropping into an arched back",
    ],
  });
