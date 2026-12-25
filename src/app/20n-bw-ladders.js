  /* ============ Teil 146 (Betreiber 25.12.2026): progressive bodyweight training – the new steps ============
     Pictures and coaching for the in-between steps and the two new ladders (12b-ladders.js): hands on a chair, the slow
     squat, sitting down on one leg, the scapular pull-up, the knee tuck, rows under a table, the pike with the feet up,
     the handstand at the wall and the lowering from it. In our own words. */
  const X146_TABLE = [
      ["rect", [92, 70], [112, 6]],
      ["rect", [96, 76], [5, 72]],
      ["rect", [195, 76], [5, 72]],
    ],
    X146_WALL = ["rect", [196, 8], [6, 140]],
    X146_RINGS = [
      ["line", [130, 2], [130, 72], 2],
      ["wheel", [130, 77], 5],
    ],
    X146_BARS = [
      ["rect", [96, 101], [64, 5]],
      ["rect", [150, 106], [5, 43]],
    ],
    X146_DIP_UP = { h: [130, 36], s: [126, 60], p: [104, 92], w: [128, 102], W: [124, 102], ea: [-1, 0], EA: [-1, 0], f: [94, 134], F: [98, 134], ka: [1, 0], KA: [1, 0] },
    X146_DIP_DOWN = { h: [138, 62], s: [128, 84], p: [100, 110], w: [128, 102], W: [124, 102], ea: [-1, 0], EA: [-1, 0], f: [86, 142], F: [90, 142], ka: [1, 0], KA: [1, 0] };
  Object.assign(SKETCH, {
    // the hands on the seat, the body one line: the chest down to the edge and away
    "str.incline_push_ups": {
      a: { ...skLine([50, 146], 44), w: [118, 122], W: [114, 122], ea: [-1, 0] },
      b: { ...skLine([50, 146], 33), w: [118, 122], W: [114, 122], ea: [-1, -0.4] },
      props: [...X120_CHAIR(104, 122), ["rect", [150, 76], [4, 46]]],
      arrow: [
        [190, 88],
        [190, 110],
      ],
    },
    // the plain squat, lowered over three seconds
    "str.tempo_squats": { ...SKETCH["str.bw_squats"], slow: true },
    // on one leg, the other forward: down until the seat is touched, up on the same leg
    "str.chair_pistol": {
      a: st({ w: [146, 74], W: [142, 76], ea: [0, 1], EA: [0, 1], f: [122, 148], F: [150, 132], KA: [1, 0] }),
      b: { h: [134, 74], s: [124, 96], p: [100, 118], f: [122, 148], ka: [1, -0.4], F: [160, 124], KA: [1, 0], w: [156, 94], W: [152, 96], ea: [0, 1], EA: [0, 1] },
      props: [...X120_CHAIR(56, 122), ["rect", [56, 74], [4, 48]]],
      arrow: [
        [190, 70],
        [190, 100],
      ],
      slow: true,
    },
    // hanging with straight arms: only the shoulder blades pull down, the body rises a little
    "str.scap_pulls": {
      a: HANG,
      b: { ...HANG, h: [131, 38], s: [120, 58], p: [120, 92], f: [104, 133], F: [108, 133] },
      props: [["pullbar", 24]],
      arrow: [
        [160, 74],
        [160, 58],
      ],
    },
    // on the back: the bent knees to the chest
    "str.lying_knee_tucks": {
      a: { h: [44, 138], s: [68, 140], p: [104, 142], f: [148, 130], F: [146, 130], ka: [0, -1], w: [96, 146], W: [92, 146], ea: [0, 1] },
      b: { h: [44, 138], s: [68, 140], p: [104, 140], f: [106, 108], F: [104, 108], ka: [0.4, -1], w: [96, 146], W: [92, 146], ea: [0, 1] },
      arrow: [
        [170, 132],
        [140, 104],
      ],
    },
    // under a heavy table, hands on its edge: the chest up to the edge, the body straight from shoulders to knees
    "str.table_rows_bent": {
      a: { h: [150, 118], s: [128, 122], p: [88, 132], f: [60, 148], F: [64, 148], ka: [0, -1], w: [132, 78], W: [128, 78], ea: [0, 1] },
      b: { h: [150, 88], s: [128, 92], p: [86, 114], f: [60, 148], F: [64, 148], ka: [0, -1], w: [132, 78], W: [128, 78], ea: [-1, 0.4] },
      props: X146_TABLE,
      arrow: [
        [176, 124],
        [176, 96],
      ],
    },
    "str.table_rows": {
      a: { h: [150, 118], s: [128, 122], p: [84, 130], f: [36, 146], F: [40, 146], ka: [0, -1], w: [132, 78], W: [128, 78], ea: [0, 1] },
      b: { h: [150, 88], s: [128, 92], p: [82, 108], f: [36, 146], F: [40, 146], ka: [0, -1], w: [132, 78], W: [128, 78], ea: [-1, 0.4] },
      props: X146_TABLE,
      arrow: [
        [176, 124],
        [176, 96],
      ],
    },
    "str.table_rows_feet_up": {
      a: { h: [150, 118], s: [128, 120], p: [84, 120], f: [34, 118], F: [38, 118], ka: [0, -1], w: [132, 78], W: [128, 78], ea: [0, 1] },
      b: { h: [150, 88], s: [128, 92], p: [84, 96], f: [34, 118], F: [38, 118], ka: [0, -1], w: [132, 78], W: [128, 78], ea: [-1, 0.4] },
      props: [...X146_TABLE, ...X120_CHAIR(12, 122)],
      arrow: [
        [176, 124],
        [176, 96],
      ],
    },
    // feet on the seat, hips high: the head down in front of the hands and up
    "str.feet_elevated_pike": {
      a: { p: [100, 84], s: [126, 112], h: [138, 126], f: [60, 120], F: [64, 120], ka: [1, 0], w: [148, 147], W: [144, 147], ea: [-1, 0] },
      b: { p: [104, 90], s: [132, 122], h: [148, 136], f: [60, 120], F: [64, 120], ka: [1, 0], w: [148, 147], W: [144, 147], ea: [-0.4, -1] },
      props: X120_CHAIR(40, 122),
      arrow: [
        [190, 108],
        [190, 132],
      ],
    },
    // chest to the wall, hands a hand's length away, the body almost vertical: hold
    "str.wall_handstand_hold": {
      a: { w: [168, 147], W: [164, 147], s: [168, 106], h: [160, 124], p: [178, 70], f: [190, 20], F: [192, 24], ka: [1, 0], KA: [1, 0], ea: [0, 1], EA: [0, 1] },
      props: [X146_WALL],
      hold: true,
      // push the floor away
      arrow: [
        [140, 140],
        [140, 112],
      ],
    },
    // from the handstand the head goes down to the floor over 3–4 s
    "str.wall_handstand_negatives": {
      a: { w: [168, 147], W: [164, 147], s: [168, 106], h: [160, 124], p: [178, 70], f: [190, 20], F: [192, 24], ka: [1, 0], KA: [1, 0], ea: [0, 1], EA: [0, 1] },
      b: { w: [168, 147], W: [164, 147], s: [170, 126], h: [160, 140], p: [180, 90], f: [190, 40], F: [192, 44], ka: [1, 0], KA: [1, 0], ea: [-1, 0], EA: [-1, 0] },
      props: [X146_WALL],
      arrow: [
        [140, 96],
        [140, 128],
      ],
      slow: true,
    },
    // (Teil 146, „das nötige Equipment dazunehmen“) dip bars and parallettes; the rings follow below (they reuse the table rows)
    // dip bars: from the straight arms down until the upper arms are level, the knees bent behind
    "str.bar_dips": {
      a: X146_DIP_UP,
      b: X146_DIP_DOWN,
      props: X146_BARS,
      arrow: [
        [186, 100],
        [186, 70],
      ],
    },
    "str.dip_negatives": {
      a: X146_DIP_UP,
      b: X146_DIP_DOWN,
      props: X146_BARS,
      arrow: [
        [186, 70],
        [186, 100],
      ],
      slow: true,
    },
    // on the parallettes: arms straight, knees to the chest, the feet off the floor – hold
    "str.tuck_l_sit": {
      a: { w: [126, 118], W: [122, 118], s: [124, 78], h: [130, 54], p: [104, 106], f: [142, 114], F: [146, 114], ka: [0, -1], KA: [0, -1], ea: [-1, 0], EA: [-1, 0] },
      props: [
        ["rect", [104, 120], [40, 5]],
        ["rect", [108, 125], [4, 24]],
        ["rect", [136, 125], [4, 24]],
      ],
      hold: true,
      arrow: [
        [180, 114],
        [180, 86],
      ],
    },
  });
  Object.assign(SKETCH, {
    "str.ring_rows": { ...SKETCH["str.table_rows"], props: X146_RINGS },
    "str.ring_rows_feet_up": { ...SKETCH["str.table_rows_feet_up"], props: [...X146_RINGS, ["rect", [14, 118], [40, 31]]] },
  });
  Object.assign(EXTIPS, {
    "str.incline_push_ups": [
      ["Stabiler Stuhl, Lehne an der Wand, Hände auf die Sitzfläche", "Körper eine Linie von Kopf bis Ferse", "Brust zur Sitzkante, kraftvoll wegdrücken"],
      ["A stable chair, its back against the wall, hands on the seat", "The body one line from head to heel", "Chest to the edge of the seat, push away powerfully"],
      "Die Hüfte hängt durch oder der Po ragt nach oben",
      "The hips sagging or the backside sticking up",
    ],
    "str.tempo_squats": [
      ["3 s ablassen, unten 1 s halten", "Knie in Richtung der Zehen, Fersen am Boden", "Zügig hoch, oben ganz aufrichten"],
      ["3 s down, hold 1 s at the bottom", "Knees in line with the toes, heels on the floor", "Up briskly, stand fully tall at the top"],
      "Unten abfedern oder das Tempo nur oben langsam machen",
      "Bouncing at the bottom or slowing down only at the top",
    ],
    "str.chair_pistol": [
      ["Stuhl hinter dir, ein Bein nach vorn", "Auf dem Standbein ablassen, die Sitzfläche nur antippen", "Auf demselben Bein aufstehen, Knie über dem Fuß"],
      ["The chair behind you, one leg forward", "Lower on the standing leg, just touch the seat", "Stand up on the same leg, knee over the foot"],
      "Sich auf den Stuhl fallen lassen oder mit dem anderen Fuß abdrücken",
      "Dropping onto the chair or pushing off with the other foot",
    ],
    "str.scap_pulls": [
      ["Hängen mit gestreckten Armen", "Nur die Schulterblätter nach unten und zusammen", "Kurz halten, langsam lang werden"],
      ["Hang with straight arms", "Only the shoulder blades down and together", "Hold briefly, lengthen slowly"],
      "Mit den Armen ziehen oder den Kopf nach vorn schieben",
      "Pulling with the arms or pushing the head forward",
    ],
    "str.lying_knee_tucks": [
      ["Unterer Rücken bleibt am Boden", "Knie zur Brust, Becken leicht einrollen", "Langsam zurück, Füße bleiben in der Luft"],
      ["The lower back stays on the floor", "Knees to the chest, curl the pelvis up slightly", "Return slowly, the feet stay off the floor"],
      "Mit Schwung arbeiten oder ins Hohlkreuz fallen",
      "Swinging or dropping into an arched back",
    ],
    "str.table_rows_bent": [
      ["Nur unter einem schweren Tisch, der nicht kippen kann", "Kante schulterbreit greifen, Knie gebeugt", "Brust zur Kante, Schulterblätter zusammen, langsam ab"],
      ["Only under a heavy table that cannot tip", "Grip the edge shoulder-width, knees bent", "Chest to the edge, shoulder blades together, lower slowly"],
      "Die Hüfte hängen lassen oder mit dem Kinn zur Kante ziehen",
      "Letting the hips sag or reaching the edge with the chin",
    ],
    "str.table_rows": [
      ["Beine gestreckt, nur die Fersen am Boden", "Körper eine Linie von Kopf bis Ferse", "Brust zur Kante, oben kurz halten"],
      ["Legs straight, only the heels on the floor", "The body one line from head to heel", "Chest to the edge, hold briefly at the top"],
      "Die Hüfte hängen lassen oder nur halb hochziehen",
      "Letting the hips sag or pulling only half way",
    ],
    "str.table_rows_feet_up": [
      ["Fersen auf einen stabilen Stuhl, Körper waagerecht", "Kante schulterbreit greifen", "Brust zur Kante, oben kurz halten, langsam ab"],
      ["Heels on a stable chair, the body level", "Grip the edge shoulder-width", "Chest to the edge, hold briefly at the top, lower slowly"],
      "Die Hüfte hängen lassen oder mit Schwung ziehen",
      "Letting the hips sag or pulling with momentum",
    ],
    "str.feet_elevated_pike": [
      ["Füße auf die Sitzfläche, Hüfte hoch", "Kopf vor den Händen zum Boden", "Kraftvoll hochdrücken, die Schultern tragen"],
      ["Feet on the seat, hips high", "Head to the floor in front of the hands", "Press up powerfully, the shoulders carry"],
      "Die Hüfte sinken lassen oder den Kopf zwischen die Hände senken",
      "Letting the hips drop or lowering the head between the hands",
    ],
    "str.wall_handstand_hold": [
      ["Bauch zur Wand, Hände eine Handlänge davor", "Füße an der Wand hochlaufen, Arme gestreckt", "Bauch und Po fest, den Boden wegdrücken"],
      ["Chest to the wall, hands a hand's length from it", "Walk the feet up the wall, arms straight", "Abs and glutes tight, push the floor away"],
      "Ins Hohlkreuz fallen oder die Schultern einsinken lassen",
      "Dropping into an arched back or letting the shoulders sink",
    ],
    "str.wall_handstand_negatives": [
      ["Nur wer den Handstand sicher 30 s hält", "In 3–4 s den Kopf zum Boden ablassen", "Unten herunter und wieder hochlaufen"],
      ["Only once the handstand holds safely for 30 s", "Lower the head to the floor over 3–4 s", "At the bottom come down and walk up again"],
      "Unkontrolliert absacken oder auf dem Kopf landen",
      "Collapsing out of control or landing on the head",
    ],
    "str.ring_rows": [
      ["Griffe auf Brusthöhe, schulterbreit greifen", "Körper eine Linie, Fersen am Boden", "Brust zu den Händen, langsam ablassen"],
      ["Handles at chest height, grip shoulder-width", "The body one line, heels on the floor", "Chest to the hands, lower slowly"],
      "Die Hüfte hängen lassen oder die Schultern hochziehen",
      "Letting the hips sag or shrugging the shoulders",
    ],
    "str.ring_rows_feet_up": [
      ["Fersen auf Bank, Kasten oder stabilem Stuhl", "Körper waagerecht und gestreckt", "Oben kurz halten, langsam ablassen"],
      ["Heels on a bench, box or stable chair", "The body level and straight", "Hold briefly at the top, lower slowly"],
      "Mit Schwung aus der Hüfte hochkommen",
      "Coming up with a swing from the hips",
    ],
    "str.dip_negatives": [
      ["Oben mit gestreckten Armen stützen, Schultern tief", "In 3–4 s ablassen, bis die Oberarme waagerecht sind", "Mit den Füßen wieder hochsteigen"],
      ["Support at the top with straight arms, shoulders down", "Lower over 3–4 s until the upper arms are level", "Step back up with the feet"],
      "Unten durchfallen oder die Schultern zu den Ohren ziehen",
      "Dropping at the bottom or shrugging the shoulders to the ears",
    ],
    "str.bar_dips": [
      ["Oberkörper leicht nach vorn, Schultern tief", "Ablassen, bis die Oberarme waagerecht sind", "Kraftvoll hochdrücken, Ellbogen nach hinten"],
      ["Upper body slightly forward, shoulders down", "Lower until the upper arms are level", "Press up powerfully, elbows back"],
      "Zu tief gehen oder die Ellbogen weit nach außen",
      "Going too deep or flaring the elbows wide",
    ],
    "str.tuck_l_sit": [
      ["Arme gestreckt, Schultern nach unten drücken", "Knie zur Brust, Füße frei in der Luft", "Rücken lang, ruhig atmen"],
      ["Arms straight, press the shoulders down", "Knees to the chest, feet off the floor", "Back long, breathe calmly"],
      "In die Schultern sinken oder die Füße abstellen",
      "Sinking into the shoulders or putting the feet down",
    ],
  });
