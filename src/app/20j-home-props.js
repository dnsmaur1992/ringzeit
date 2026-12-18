  /* ============ Teil 120 (Betreiber 16.12.2026): at home with a stable chair / the couch and small weights ============
     Only additions. Drawings and coaching for the six exercises with everyday props (src/catalog/ids.js 152–157). The
     chair carries step-ups, the feet for push-ups and the shoulders for the hip thrust (or the couch edge); small water
     bottles load the small shoulder muscles and the wrist – there the effect is real, for squats they would be too light.
     No dips on the chair: not every chair carries that safely (Betreiber). Written in our own words. */
  const X120_CHAIR = (x, y) => [
    ["rect", [x, y], [48, 6]],
    ["rect", [x + 2, y + 6], [4, 148 - y - 6]],
    ["rect", [x + 42, y + 6], [4, 148 - y - 6]],
  ];
  Object.assign(SKETCH, {
    // the step-up onto the chair: the whole foot on the seat, the top leg drives up
    "str.chair_step_ups": {
      ...SKETCH["str.step_ups"],
      props: [...X120_CHAIR(132, 126), ["rect", [176, 84], [4, 42]]],
    },
    // push-up with the feet on the seat: the body stays one line, the chest goes down between the hands
    "str.feet_elevated_push_ups": {
      a: { f: [44, 120], F: [44, 120], p: [97, 110], s: [130, 104], h: [154, 100], w: [130, 147], W: [126, 147], ea: [-1, 0] },
      b: { f: [44, 120], F: [44, 120], p: [98, 125], s: [132, 128], h: [156, 130], w: [130, 147], W: [126, 147], ea: [-1, -0.3] },
      props: [...X120_CHAIR(22, 122), ["rect", [22, 84], [4, 38]]],
      arrow: [
        [190, 100],
        [190, 126],
      ],
    },
    // hip thrust: the shoulder blades rest on the couch edge, the hips push up until shoulders, hips and knees form a line
    "str.couch_hip_thrust": {
      a: { s: [66, 118], h: [46, 112], p: [98, 140], f: [128, 148], F: [128, 148], ka: [0, -1], w: [52, 120], ea: [0, -1] },
      b: { s: [66, 118], h: [46, 112], p: [100, 116], f: [128, 148], F: [128, 148], ka: [0, -1], w: [52, 120], ea: [0, -1] },
      props: [["rect", [14, 120], [62, 28]]],
      arrow: [
        [170, 140],
        [170, 112],
      ],
    },
    // side-lying external rotation: the top elbow stays on the side, the forearm turns from the floor up to vertical
    "str.light_external_rotation": {
      a: { h: [38, 134], s: [62, 136], p: [100, 138], f: [150, 146], F: [152, 146], ka: [0, -1], KA: [0, -1], w: [88, 146], ea: [1, -1], W: [44, 146], EA: [0, 1] },
      b: { h: [38, 134], s: [62, 136], p: [100, 138], f: [150, 146], F: [152, 146], ka: [0, -1], KA: [0, -1], w: [88, 112], ea: [1, 1], W: [44, 146], EA: [0, 1] },
      props: [["bottle", [90, 140]]],
      pb: [["bottle", [90, 110]]],
      arc: [[84, 134], 22, 90, -60],
      slow: true,
    },
    // Y-T-W bent over: the back long, the arms with the bottles rise to the letter and lower slowly (here the Y)
    "str.light_ytw_raises": {
      a: { p: [108, 96], s: [140, 82], h: [162, 78], f: [112, 148], F: [116, 148], ka: [1, -0.3], KA: [1, -0.3], w: [142, 124], W: [138, 124], ea: [0, 1] },
      b: { p: [108, 96], s: [140, 82], h: [162, 78], f: [112, 148], F: [116, 148], ka: [1, -0.3], KA: [1, -0.3], w: [178, 66], W: [174, 68], ea: [1, -1] },
      props: [["bottle", [142, 126]]],
      pb: [["bottle", [178, 62]]],
      arrow: [
        [196, 120],
        [196, 72],
      ],
      slow: true,
    },
    // wrist curls: the elbow bent at the side, only the hand with the bottle moves up and down
    "str.light_wrist_curls": {
      a: st({ w: [140, 94], W: [136, 94], ea: [-1, 1], EA: [-1, 1] }),
      b: st({ w: [140, 90], W: [136, 90], ea: [-1, 1], EA: [-1, 1] }),
      props: [["bottle", [144, 98]]],
      pb: [["bottle", [144, 84]]],
      arrow: [
        [168, 102],
        [168, 82],
      ],
      slow: true,
    },
  });
  Object.assign(EXTIPS, {
    "str.chair_step_ups": [
      ["Stabiler Stuhl ohne Rollen, Lehne an die Wand", "Ganzer Fuß auf die Sitzfläche, mit dem oberen Bein hochdrücken", "Langsam und kontrolliert wieder absteigen"],
      ["Stable chair without wheels, backrest against the wall", "Whole foot on the seat, drive up with the top leg", "Step down slowly and under control"],
      "Mit dem unteren Bein abspringen oder auf die Stuhlkante treten",
      "Jumping off the bottom leg or stepping on the edge of the seat",
    ],
    "str.feet_elevated_push_ups": [
      ["Füße auf den Stuhl, Lehne an die Wand", "Körper eine Linie, Bauch und Po fest", "Brust zwischen die Hände senken, Ellbogen schräg nach hinten"],
      ["Feet on the chair, backrest against the wall", "Body one line, abs and glutes tight", "Lower the chest between the hands, elbows angled back"],
      "Die Hüfte hängt durch oder der Kopf geht zuerst nach unten",
      "Hips sagging or the head going down first",
    ],
    "str.couch_hip_thrust": [
      ["Schulterblätter auf die Couch- oder Stuhlkante, Füße hüftbreit", "Mit den Fersen drücken, Po fest anspannen", "Oben Schulter, Hüfte und Knie in einer Linie, 2 s halten"],
      ["Shoulder blades on the edge of the couch or chair, feet hip-width", "Push through the heels, squeeze the glutes", "At the top shoulders, hips and knees in line, hold 2 s"],
      "Oben ins Hohlkreuz drücken statt mit dem Po zu heben",
      "Arching the lower back at the top instead of lifting with the glutes",
    ],
    "str.light_external_rotation": [
      ["Auf der Seite liegen, kleines Handtuch zwischen Ellbogen und Körper", "Ellbogen bleibt am Körper, nur der Unterarm dreht nach oben", "Langsam, oben 1 s halten – eine kleine Flasche reicht"],
      ["Lie on your side, small towel between elbow and body", "The elbow stays at your side, only the forearm turns up", "Slowly, hold 1 s at the top – a small bottle is enough"],
      "Den Ellbogen vom Körper lösen oder mit Schwung drehen",
      "Lifting the elbow off the body or rotating with momentum",
    ],
    "str.light_ytw_raises": [
      ["Aus der Hüfte vorbeugen, Rücken lang, Knie leicht gebeugt", "Arme nacheinander als Y, T und W anheben, Daumen nach oben", "Schulterblätter zusammen und nach unten, langsam ablassen"],
      ["Hinge forward at the hips, back long, knees slightly bent", "Raise the arms into a Y, T and W in turn, thumbs up", "Shoulder blades together and down, lower slowly"],
      "Mit den Schultern zu den Ohren ziehen oder schwungvoll hochreißen",
      "Shrugging the shoulders to the ears or jerking the arms up",
    ],
    "str.light_wrist_curls": [
      ["Unterarm ruht auf dem Oberschenkel oder Tisch, Hand frei", "Nur das Handgelenk bewegt sich, voller Weg", "Einmal Handfläche oben, einmal Handfläche unten"],
      ["Forearm rests on the thigh or a table, hand free", "Only the wrist moves, full range", "Once palm up, once palm down"],
      "Den Unterarm mitbewegen oder nur halbe Bewegung",
      "Moving the forearm along or only half the range",
    ],
  });
  /* Teil 120 (Betreiber 16.12.2026): chair dips with the hands on the seat, and the forms of the bodyweight step ladders
     (12b-ladders.js) – push-up, squat, pull-up grips, bridge, leg raise and their jump and clap forms */
  const X120_GB = SKETCH["str.glute_bridges"];
  Object.assign(SKETCH, {
    "str.chair_dips": {
      a: { h: [104, 60], s: [98, 84], p: [100, 118], w: [84, 124], W: [80, 124], ea: [-1, 0], f: [162, 148], F: [158, 148], ka: [0, -1] },
      b: { h: [106, 80], s: [100, 104], p: [102, 138], w: [84, 124], W: [80, 124], ea: [-1, -1], f: [162, 148], F: [158, 148], ka: [0, -1] },
      props: [...X120_CHAIR(40, 126), ["rect", [40, 84], [4, 42]]],
      arrow: [
        [190, 80],
        [190, 104],
      ],
    },
    "str.wall_push_ups": {
      a: { ...skLine([70, 146], 62), w: [156, 70], W: [156, 74], ea: [0, 1] },
      b: { ...skLine([70, 146], 54), w: [156, 70], W: [156, 74], ea: [0, 1] },
      props: [["rect", [160, 14], [6, 134]]],
      arrow: [
        [200, 90],
        [176, 90],
      ],
    },
    "str.knee_push_ups": {
      a: { p: [100, 120], s: [132, 106], h: [154, 100], f: [52, 126], F: [52, 126], ka: [0, 1], KA: [0, 1], w: [134, 147], W: [130, 147], ea: [-1, 0] },
      b: { p: [102, 130], s: [136, 128], h: [158, 128], f: [52, 126], F: [52, 126], ka: [0, 1], KA: [0, 1], w: [134, 147], W: [130, 147], ea: [-1, -0.3] },
      arrow: [
        [190, 100],
        [190, 126],
      ],
    },
    "str.close_push_ups": SKETCH["str.push_ups"],
    "str.archer_push_ups": {
      a: { ...pu, w: [119, 147], W: [156, 147], ea: [-1, 0], EA: [1, 0] },
      b: { ...pd, w: [119, 147], W: [158, 147], ea: [-1, -0.3], EA: [1, 0] },
      arrow: [
        [200, 94],
        [200, 120],
      ],
    },
    "str.bw_squats": {
      a: st({ w: [152, 70], W: [148, 70], ea: [0, 1] }),
      b: { ...SQUAT, w: [150, 90], W: [146, 90], ea: [0, 1] },
      arrow: [
        [186, 64],
        [186, 98],
      ],
    },
    "str.split_squats": {
      a: { h: [118, 38], s: [116, 62], p: [114, 96], w: [118, 100], W: [112, 100], f: [146, 148], F: [84, 146], ka: [1, -1], KA: [0, 1] },
      b: SKETCH["str.lunges"].b,
      arrow: [
        [184, 64],
        [184, 92],
      ],
    },
    "str.half_pistol_squats": {
      a: { ...STAND, F: [174, 100], KA: [1, 0], w: [158, 66], W: [154, 66], ea: [1, 0] },
      b: { h: [128, 58], s: [118, 80], p: [100, 108], f: [118, 148], ka: [1, -1], F: [172, 122], KA: [1, 0], w: [162, 82], W: [158, 82], ea: [1, 0] },
      arrow: [
        [204, 64],
        [204, 92],
      ],
      slow: true,
    },
    "str.chin_ups": SKETCH["str.pull_ups"],
    "str.close_pull_ups": SKETCH["str.pull_ups"],
    "str.close_chin_ups": SKETCH["str.pull_ups"],
    "str.single_leg_glute_bridge": {
      a: { ...X120_GB.a, F: [150, 120], KA: [0, -1] },
      b: { ...X120_GB.b, F: [152, 100], KA: [0, -1] },
      arrow: X120_GB.arrow,
    },
    "str.tabletop_bridge": {
      a: { p: [100, 140], s: [92, 108], h: [90, 84], w: [72, 146], W: [68, 146], ea: [1, 0], f: [140, 148], F: [136, 148], ka: [0, -1] },
      b: { p: [112, 110], s: [76, 108], h: [56, 104], w: [72, 146], W: [68, 146], ea: [1, 0], f: [140, 148], F: [136, 148], ka: [0, -1] },
      arrow: [
        [180, 138],
        [180, 108],
      ],
    },
    "str.full_bridge": {
      a: { h: [44, 138], s: [66, 140], p: [100, 142], f: [130, 148], F: [126, 148], ka: [0, -1], w: [56, 128], W: [52, 128], ea: [1, 0] },
      b: { h: [58, 124], s: [72, 108], p: [110, 94], f: [142, 148], F: [138, 148], ka: [0, -1], w: [56, 146], W: [52, 146], ea: [-1, 0] },
      arrow: [
        [180, 136],
        [180, 100],
      ],
      slow: true,
    },
    "str.lying_leg_raises": {
      a: { h: [44, 138], s: [68, 140], p: [104, 142], f: [160, 144], F: [158, 144], ka: [0, -1], w: [96, 146], W: [92, 146], ea: [0, 1] },
      b: { h: [44, 138], s: [68, 140], p: [104, 142], f: [112, 88], F: [110, 88], ka: [0, -1], w: [96, 146], W: [92, 146], ea: [0, 1] },
      arc: [[104, 142], 50, -10, -80],
      slow: true,
    },
    "str.hanging_leg_raises": {
      a: HANG,
      b: { ...HANG, f: [174, 96], F: [176, 98], ka: [0, -1], KA: [0, -1] },
      props: [["pullbar", 24]],
      arrow: [
        [190, 136],
        [190, 100],
      ],
    },
    "pow.chest_clap_push_ups": {
      a: { ...pd, w: [119, 147], ea: [-1, -0.3] },
      b: { ...skLine([40, 146], 40), w: [124, 110], W: [122, 112], ea: [1, 1] },
      arrow: [
        [192, 124],
        [192, 82],
      ],
    },
    "pow.back_clap_push_ups": {
      a: { ...pd, w: [119, 147], ea: [-1, -0.3] },
      b: { ...skLine([46, 140], 34), w: [96, 102], W: [94, 104], ea: [-1, -1] },
      arrow: [
        [192, 124],
        [192, 80],
      ],
    },
    // (Teil 124, Betreiber 16.12.2026: „bei den Ausfallschritt-Sprüngen werden die Beine nicht gewechselt“) lunge → up, the
    // legs pass each other → lunge with the other leg in front → up → back; the still picture shows both lunges
    "pow.split_jumps": {
      a: SKETCH["str.lunges"].b,
      b: { ...SKETCH["str.lunges"].b, f: [84, 146], ka: [0, 1], F: [146, 148], KA: [1, -1], w: [112, 124], W: [120, 124] },
      seq: [
        SKETCH["str.lunges"].b,
        { h: [120, 30], s: [118, 54], p: [116, 88], f: [126, 132], F: [104, 134], ka: [1, -1], KA: [1, -1], w: [132, 84], W: [104, 92], ea: [0, 1], EA: [0, 1] },
        { ...SKETCH["str.lunges"].b, f: [84, 146], ka: [0, 1], F: [146, 148], KA: [1, -1], w: [112, 124], W: [120, 124] },
        { h: [120, 30], s: [118, 54], p: [116, 88], f: [104, 134], F: [126, 132], ka: [1, -1], KA: [1, -1], w: [104, 92], W: [132, 84], ea: [0, 1], EA: [0, 1] },
      ],
      arrow: [
        [186, 110],
        [186, 66],
      ],
    },
    "pow.jump_squat_180": { ...SKETCH["pow.jump_squats"], arc: [[120, 70], 46, -50, 50] },
  });
  Object.assign(EXTIPS, {
    "str.chair_dips": [
      ["Ein stabiler Stuhl, Lehne an die Wand, Hände auf die Sitzkante", "Rücken nah am Stuhl, Schultern tief", "Nur bis die Oberarme waagerecht sind, dann hochdrücken"],
      ["One stable chair, back against the wall, hands on the seat edge", "Back close to the chair, shoulders down", "Only until the upper arms are level, then press up"],
      "Zu tief hinunter oder die Schultern ziehen zu den Ohren",
      "Going too deep or shrugging the shoulders to the ears",
    ],
    "str.wall_push_ups": [
      ["Hände schulterhoch an der Wand, Körper eine Linie", "Brust zur Wand, Ellbogen schräg nach hinten", "Schwerer: Füße weiter zurück"],
      ["Hands at shoulder height on the wall, body one line", "Chest to the wall, elbows angled back", "Harder: feet further back"],
      "Die Hüfte knickt ein oder nur der Kopf geht zur Wand",
      "The hips bend or only the head goes to the wall",
    ],
    "str.knee_push_ups": [
      ["Knie auf der Matte, Hüfte gestreckt", "Knie, Hüfte und Schultern eine Linie", "Brust bis knapp über den Boden"],
      ["Knees on the mat, hips extended", "Knees, hips and shoulders one line", "Chest to just above the floor"],
      "Der Po bleibt oben und nur die Arme beugen sich",
      "The hips stay up and only the arms bend",
    ],
    "str.close_push_ups": [
      ["Hände unter den Schultern oder enger", "Ellbogen streifen den Körper", "Körper eine Linie, ganz hinunter"],
      ["Hands under the shoulders or closer", "Elbows brush the body", "Body one line, all the way down"],
      "Die Ellbogen gehen zur Seite auf",
      "The elbows flare out to the side",
    ],
    "str.archer_push_ups": [
      ["Hände weit auseinander", "Zur Seite des gebeugten Arms absenken", "Der gestreckte Arm hilft nur, abwechselnd links und rechts"],
      ["Hands wide apart", "Lower towards the bending arm", "The straight arm only assists, alternate left and right"],
      "Den Oberkörper verdrehen statt seitlich abzusenken",
      "Twisting the torso instead of lowering to the side",
    ],
    "str.bw_squats": [
      ["Füße schulterbreit, Fersen bleiben am Boden", "Hüfte nach hinten unten, Knie folgen den Fußspitzen", "Mindestens bis waagerecht, Brust aufrecht"],
      ["Feet shoulder-width, heels stay down", "Hips back and down, knees follow the toes", "At least to level, chest up"],
      "Die Knie fallen nach innen oder die Fersen heben ab",
      "The knees cave in or the heels lift",
    ],
    "str.split_squats": [
      ["Ausfallschrittstellung, beide Füße bleiben stehen", "Senkrecht nach unten, hinteres Knie knapp über den Boden", "Vorderes Knie über dem Fuß, Oberkörper aufrecht"],
      ["Split stance, both feet stay planted", "Straight down, back knee just above the floor", "Front knee over the foot, torso upright"],
      "Nach vorn kippen statt senkrecht nach unten",
      "Tipping forward instead of going straight down",
    ],
    "str.half_pistol_squats": [
      ["Auf einem Bein, das andere gestreckt nach vorn", "Arme nach vorn als Gegengewicht, langsam bis zur halben Tiefe", "Knie über dem Fuß, bei Bedarf leicht festhalten"],
      ["On one leg, the other straight in front", "Arms forward as a counterweight, slowly to half depth", "Knee over the foot, hold on lightly if needed"],
      "Das Knie fällt nach innen oder man plumpst nach unten",
      "The knee caves in or you drop down",
    ],
    "str.chin_ups": [
      ["Handflächen zu dir, schulterbreit", "Aus dem ruhigen Hang, ohne Schwung", "Kinn über die Stange, langsam ab"],
      ["Palms facing you, shoulder-width", "From a still hang, no swing", "Chin over the bar, lower slowly"],
      "Mit den Beinen Schwung holen oder nur halb hinunter",
      "Swinging with the legs or only lowering halfway",
    ],
    "str.close_pull_ups": [
      ["Hände eng, Handflächen von dir weg", "Brust zur Stange ziehen", "Langsam bis in den ganzen Hang ab"],
      ["Hands close, palms facing away", "Pull the chest to the bar", "Lower slowly into a full hang"],
      "Mit Schwung oder nur das Kinn nach vorn strecken",
      "Swinging or only pushing the chin forward",
    ],
    "str.close_chin_ups": [
      ["Hände eng, Handflächen zu dir", "Ellbogen vor dem Körper nach unten ziehen", "Kinn über die Stange, langsam ab"],
      ["Hands close, palms facing you", "Drive the elbows down in front of the body", "Chin over the bar, lower slowly"],
      "Die Schultern ziehen zu den Ohren",
      "Shrugging the shoulders to the ears",
    ],
    "str.single_leg_glute_bridge": [
      ["Ein Fuß nah am Po, das andere Bein gestreckt", "Über die Ferse hochdrücken, Becken bleibt gerade", "Oben 2 s halten, langsam ab"],
      ["One foot close to the glutes, the other leg straight", "Push up through the heel, pelvis stays level", "Hold 2 s at the top, lower slowly"],
      "Das Becken kippt zur Seite des freien Beins",
      "The pelvis drops to the side of the free leg",
    ],
    "str.tabletop_bridge": [
      ["Hände hinter dem Po, Finger zu den Füßen", "Hüfte hoch, bis Oberkörper und Oberschenkel waagerecht sind", "Kopf in Verlängerung, 2 s halten"],
      ["Hands behind the glutes, fingers towards the feet", "Hips up until torso and thighs are level", "Head in line, hold 2 s"],
      "Die Hüfte hängt durch oder der Kopf fällt nach hinten",
      "The hips sag or the head drops back",
    ],
    "str.full_bridge": [
      ["Hände neben den Ohren, Finger zu den Schultern", "Erst die Hüfte, dann mit den Armen hochdrücken", "Kurz halten, kontrolliert zurück, Kopf frei vom Boden"],
      ["Hands beside the ears, fingers towards the shoulders", "Hips first, then press up with the arms", "Hold briefly, come down under control, head off the floor"],
      "Auf den Kopf fallen oder mit Schwung hochdrücken",
      "Dropping onto the head or pushing up with momentum",
    ],
    "str.lying_leg_raises": [
      ["Unterer Rücken bleibt am Boden", "Gestreckte Beine langsam bis senkrecht", "Kontrolliert bis knapp über den Boden senken"],
      ["The lower back stays on the floor", "Straight legs slowly to vertical", "Lower under control to just above the floor"],
      "Ins Hohlkreuz gehen, wenn die Beine sinken",
      "Arching the lower back as the legs come down",
    ],
    "str.hanging_leg_raises": [
      ["Ruhiger Hang, Schultern aktiv", "Gestreckte Beine bis waagerecht oder höher", "Langsam senken, ohne Schwung"],
      ["Still hang, shoulders active", "Straight legs to level or higher", "Lower slowly, no swing"],
      "Mit dem ganzen Körper schwingen",
      "Swinging the whole body",
    ],
    "pow.chest_clap_push_ups": [
      ["So explosiv hochdrücken, dass die Hände abheben", "Einmal an die Brust klatschen", "Weich mit leicht gebeugten Ellbogen landen"],
      ["Press up so explosively that the hands lift", "Clap once against the chest", "Land softly with slightly bent elbows"],
      "Mit gestreckten Armen landen",
      "Landing with straight arms",
    ],
    "pow.back_clap_push_ups": [
      ["Nur ausgeruht und auf weichem Boden", "Ganzer Körper hebt ab, hinter dem Rücken klatschen", "Hände schnell zurück, weich landen"],
      ["Only when fresh and on a soft floor", "The whole body lifts, clap behind the back", "Hands back quickly, land softly"],
      "Zu spät zurück mit den Händen – dann lieber an der Brust klatschen",
      "Hands back too late – then clap at the chest instead",
    ],
    "pow.split_jumps": [
      ["Aus der Ausfallschrittstellung explosiv hoch", "In der Luft die Beine wechseln", "Weich landen, vorderes Knie über dem Fuß"],
      ["Explosively up out of the split stance", "Switch legs in the air", "Land softly, front knee over the foot"],
      "Hart und mit gestreckten Knien landen",
      "Landing hard with straight knees",
    ],
    "pow.jump_squat_180": [
      ["Aus der Kniebeuge explosiv hoch", "In der Luft eine halbe Drehung", "Leise in der Kniebeuge landen, Knie über den Füßen"],
      ["Explosively up out of the squat", "Half a turn in the air", "Land quietly in the squat, knees over the feet"],
      "Mit verdrehtem Knie landen, weil die Drehung nicht fertig ist",
      "Landing with a twisted knee because the turn isn't finished",
    ],
  });
  /* Teil 125 (Betreiber 17.12.2026): skippings with punches – knees half high in turn, the opposite fist punches */
  Object.assign(SKETCH, {
    "cond.skip_punches": {
      a: { ...STAND, f: [140, 128], ka: [0, -1], w: [166, 58], ea: [1, 0], W: [124, 64], EA: [-1, 1] },
      b: { ...STAND, F: [140, 128], KA: [0, -1], W: [166, 58], EA: [1, 0], w: [124, 64], ea: [-1, 1] },
    },
  });
  Object.assign(EXTIPS, {
    "cond.skip_punches": [
      ["Schnelle, kurze Schritte auf den Fußballen, Knie halbhoch", "Schläge ohne Pause in die angesagte Richtung", "Nach jedem Schlag die Faust zurück zur Deckung"],
      ["Quick, short steps on the balls of the feet, knees half high", "Punch without a break in the called direction", "After every punch the fist back to the guard"],
      "Mit den Füßen stehen bleiben, sobald die Arme schlagen",
      "Stopping the feet as soon as the arms punch",
    ],
  });
