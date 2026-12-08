  /* ============ Teil 90 (Betreiber 08.12.2026): more exercises and more coaching ============
     Only additions. Drawings for the 20 new exercises (src/catalog/ids.js 126–145) and for the three warm-up and footwork
     exercises that had none, plus the three technique cues and the typical mistake (EXTIPS) for every new exercise and
     for every warm-up, conditioning, mobility and cool-down exercise that only had its short description so far. The
     interval kinds (cond.iv_*) and the focus preparation keep their own explanations. Written in our own words. */
  const X90_FRONT = { h: [120, 36], s: [120, 60], p: [120, 94], f: [112, 148], F: [128, 148], ka: [-1, 0], KA: [1, 0] },
    X90_SUP = { s: [138, 138], p: [104, 138], h: [162, 134] },
    X90_SP = skLine([44, 146], 17),
    X90_INCH = skShift(pu, 52, 0);
  Object.assign(SKETCH, {
    "str.side_plank": {
      a: { ...X90_SP, w: [148, 146], ea: [-1, 0.6], W: [X90_SP.s[0] + 2, X90_SP.s[1] - 42], EA: [0, -1] },
      hold: true,
    },
    "str.bird_dog": {
      a: QUAD,
      b: { ...QUAD, w: [180, 100], ea: [0, -1], F: [42, 106], KA: [0, -1] },
      arrow: [
        [196, 124],
        [214, 104],
      ],
    },
    "str.nordic_curls": {
      a: { p: [108, 112], s: [110, 78], h: [112, 54], f: [82, 144], F: [78, 144], ka: [1, 1], KA: [1, 1], w: [128, 86], W: [124, 86], ea: [0, 1] },
      b: { p: [128, 120], s: [154, 99], h: [172, 85], f: [82, 144], F: [78, 144], ka: [1, 1], KA: [1, 1], w: [168, 140], W: [164, 140], ea: [1, 0] },
      props: [["rect", [62, 128], [30, 8]]],
      arc: [[108, 140], 56, -92, -48],
      slow: true,
    },
    "str.single_leg_rdl": {
      a: st({ F: [112, 140], KA: [1, 0] }),
      b: { p: [108, 96], s: [140, 88], h: [164, 84], f: [116, 148], ka: [1, -0.2], F: [54, 92], KA: [0, -1], w: [142, 128], W: [138, 128], ea: [-1, 0] },
      arc: [[108, 96], 50, -80, -16],
    },
    "str.band_external_rotation": {
      a: { ...X90_FRONT, w: [116, 90], W: [124, 90], ea: [-1, 0.4], EA: [1, 0.4] },
      b: { ...X90_FRONT, w: [96, 82], W: [144, 82], ea: [-0.2, 1], EA: [0.2, 1] },
      props: [["band2", [116, 90], [124, 90]]],
      pb: [["band2", [96, 82], [144, 82]]],
      slow: true,
    },
    "str.farmers_carry": {
      a: { ...WALK_A, w: [124, 103], W: [118, 103], ea: [1, 0], EA: [1, 0] },
      b: { ...WALK_B, w: [124, 103], W: [118, 103], ea: [1, 0], EA: [1, 0] },
      props: [["kb", [124, 101]]],
      arrow: [
        [176, 40],
        [206, 40],
      ],
    },
    "str.pike_push_ups": {
      a: { p: [100, 96], s: [124, 120], h: [138, 132], f: [76, 146], F: [80, 146], ka: [1, 0], w: [154, 147], W: [150, 147], ea: [-1, 0] },
      b: { p: [104, 100], s: [130, 126], h: [146, 136], f: [76, 146], F: [80, 146], ka: [1, 0], w: [154, 147], W: [150, 147], ea: [-0.4, -1] },
      arrow: [
        [190, 108],
        [190, 132],
      ],
    },
    "str.tibialis_raises": {
      a: { p: [106, 96], s: [102, 62], h: [104, 38], f: [128, 147], F: [124, 147], ka: [1, 0], w: [110, 98], W: [106, 98], ea: [0, 1] },
      b: { p: [106, 96], s: [102, 62], h: [104, 38], f: [128, 147], F: [124, 147], ka: [1, 0], w: [110, 98], W: [106, 98], ea: [0, 1] },
      props: [
        ["wall", 84],
        ["line", [128, 147], [146, 147], 7],
      ],
      pb: [
        ["wall", 84],
        ["line", [128, 147], [143, 134], 7],
      ],
      arrow: [
        [166, 146],
        [166, 124],
      ],
    },
    "str.superman": {
      a: { f: [44, 144], F: [44, 144], p: [96, 142], s: [130, 142], h: [152, 138], w: [172, 143], W: [168, 143], ka: [0, -1], ea: [0, -1] },
      b: { f: [47, 128], F: [47, 128], p: [96, 142], s: [128, 136], h: [150, 126], w: [168, 122], W: [164, 122], ka: [0, 1], ea: [0, 1] },
      arrow: [
        [210, 140],
        [210, 116],
      ],
    },
    "cond.shuttle_runs": {
      a: skShift(SPR_A, -40, 0),
      b: { h: [168, 94], s: [156, 106], p: [128, 112], f: [164, 148], F: [104, 148], ka: [1, -1], KA: [1, 0], w: [184, 146], W: [146, 118], ea: [0, 1], EA: [-1, 1] },
      props: [
        ["mark", 40],
        ["mark", 120],
        ["mark", 200],
      ],
      arrow: [
        [80, 18],
        [180, 18],
      ],
    },
    "cond.high_knees": {
      a: { ...STAND, f: [146, 121], ka: [0, -1], w: [140, 62], W: [104, 92], ea: [1, 1], EA: [-1, 0.3] },
      b: { ...STAND, F: [146, 121], KA: [0, -1], w: [104, 92], W: [140, 62], ea: [-1, 0.3], EA: [1, 1] },
      arrow: [
        [186, 136],
        [186, 104],
      ],
    },
    "warm.jumping_jacks": {
      a: { ...X90_FRONT, w: [112, 102], W: [128, 102], ea: [-1, 0], EA: [1, 0] },
      b: { ...X90_FRONT, h: [120, 30], s: [120, 54], p: [120, 88], f: [100, 138], F: [140, 138], w: [102, 16], W: [138, 16], ea: [-1, 0], EA: [1, 0] },
    },
    "warm.inchworms": {
      a: { p: [110, 94], s: [128, 124], h: [140, 134], f: [114, 148], F: [110, 148], ka: [1, 0], w: [136, 147], W: [132, 147], ea: [-1, 0] },
      b: { ...X90_INCH, w: [X90_INCH.s[0] + 2, 147], ea: [-1, 0] },
      arrow: [
        [140, 22],
        [190, 22],
      ],
    },
    "mob.wrist_mobility": {
      a: { ...X90_FRONT, w: [120, 70], W: [120, 70], ea: [-1, 0.3], EA: [1, 0.3] },
      b: { ...X90_FRONT, w: [120, 92], W: [120, 92], ea: [-1, -0.2], EA: [1, -0.2] },
      arrow: [
        [160, 68],
        [160, 94],
      ],
      slow: true,
    },
    "mob.adductor_rockbacks": {
      a: { ...QUAD, f: [118, 146], ka: [0, -1] },
      b: { ...QUAD, p: [76, 118], s: [118, 118], h: [140, 114], f: [118, 146], ka: [0, -1], F: [66, 146] },
      arrow: [
        [92, 84],
        [66, 92],
      ],
      slow: true,
    },
    "cool.calves": {
      a: { p: [114, 100], s: [140, 74], h: [156, 58], f: [138, 146], F: [86, 148], ka: [1, -0.3], KA: [1, 0], w: [182, 64], W: [180, 68], ea: [0, 1], EA: [0, 1] },
      props: [["wall", 186]],
      hold: true,
    },
    "cool.glutes_figure4": {
      a: { ...X90_SUP, f: [94, 100], ka: [1, -1], F: [116, 108], KA: [-1, -1], w: [114, 112], W: [110, 112], ea: [0, -1] },
      hold: true,
    },
    "cool.childs_pose": {
      a: { p: [86, 126], s: [118, 128], h: [140, 136], f: [86, 146], F: [82, 146], ka: [1, 1], KA: [1, 1], w: [160, 146], W: [156, 146], ea: [0, -1] },
      hold: true,
    },
    "cool.quad_stretch": {
      a: st({ f: [96, 110], ka: [1, 1], w: [98, 110], ea: [-1, 0], F: [120, 148], W: [170, 66], EA: [0, 1] }),
      props: [["wall", 176]],
      hold: true,
    },
    "cool.forearm_stretch": {
      a: st({ w: [163, 62], ea: [0, 1], W: [158, 58], EA: [0, 1] }),
      hold: true,
    },
    // warm-up and footwork that had no drawing: the fighting stance on the move, never jumping
    "warm.footwork_drill": {
      a: skShift(GUARD, -16, 0),
      b: skShift(GUARD, 16, 0),
      arrow: [
        [96, 10],
        [150, 10],
      ],
    },
    "warm.easy_shadowboxing": {
      a: GUARD,
      b: { ...GUARD, w: [162, 56], ea: [0, 1] },
    },
    "cond.stepping_and_light_footwork": {
      a: skShift(GUARD, -10, 0),
      b: { ...skShift(GUARD, 10, 0), F: [106, 148] },
      arrow: [
        [100, 10],
        [140, 10],
      ],
    },
  });
  Object.assign(EXTIPS, {
    /* ---- new exercises ---- */
    "str.side_plank": [
      ["Ellbogen genau unter der Schulter", "Hüfte hoch – Kopf, Becken und Füße auf einer Linie", "Ruhig weiteratmen"],
      ["Elbow right under the shoulder", "Hips up – head, pelvis and feet in one line", "Keep breathing calmly"],
      "Hüfte sackt ab oder kippt nach hinten",
      "Hips sag or tip backwards",
    ],
    "str.bird_dog": [
      ["Rücken flach wie ein Tisch", "Arm und Bein lang ziehen, nicht hoch reißen", "Oben 2 s halten, Becken bleibt waagrecht"],
      ["Back flat like a table", "Reach the arm and leg long, don't swing them up", "Hold 2 s, the pelvis stays level"],
      "Bein zu hoch heben, bis ein Hohlkreuz entsteht",
      "Lifting the leg so high that the lower back arches",
    ],
    "str.nordic_curls": [
      ["Knie bis Kopf eine Linie, Hüfte bleibt gestreckt", "So langsam wie möglich nach vorn sinken", "Mit den Händen abfangen, nicht fallen lassen"],
      ["One line from knees to head, hips stay straight", "Lower forward as slowly as you can", "Catch yourself with the hands, don't drop"],
      "In der Hüfte abknicken, um es leichter zu machen",
      "Bending at the hips to make it easier",
    ],
    "str.single_leg_rdl": [
      ["Standbein leicht gebeugt, nicht durchgedrückt", "Hüfte nach hinten schieben, Rücken gerade", "Becken bleibt waagrecht, nicht aufdrehen"],
      ["Standing knee slightly bent, not locked", "Push the hips back, keep the back straight", "Pelvis stays level, don't open it up"],
      "Rücken rund machen statt aus der Hüfte zu beugen",
      "Rounding the back instead of hinging at the hips",
    ],
    "str.band_external_rotation": [
      ["Ellbogen kleben am Körper", "Langsam nach außen, 1 s halten", "Schultern tief, Brust offen"],
      ["Elbows glued to your sides", "Rotate out slowly, hold 1 s", "Shoulders down, chest open"],
      "Ellbogen wandern vom Körper weg",
      "Elbows drifting away from the body",
    ],
    "str.farmers_carry": [
      ["Aufrecht gehen, Schultern tief", "Rumpf fest, die Gewichte schwingen nicht", "Fest greifen, kurze ruhige Schritte"],
      ["Walk tall, shoulders down", "Trunk braced, the weights don't swing", "Grip hard, short calm steps"],
      "Zur Seite oder nach vorn einknicken",
      "Leaning to one side or forward",
    ],
    "str.pike_push_ups": [
      ["Po hoch, Körper wie ein umgedrehtes V", "Kopf zwischen die Hände senken", "Ellbogen schräg nach hinten, nicht seitlich"],
      ["Hips high, body like an upside-down V", "Lower the head between the hands", "Elbows angled back, not out to the sides"],
      "Hüfte sinkt ab, daraus wird ein normaler Liegestütz",
      "Hips drop and it turns into a normal push-up",
    ],
    "str.tibialis_raises": [
      ["Rücken an der Wand, Beine gestreckt", "Zehen so hoch wie möglich ziehen", "Langsam absenken, Fersen bleiben am Boden"],
      ["Back on the wall, legs straight", "Pull the toes up as high as you can", "Lower slowly, heels stay on the floor"],
      "Mit Schwung wippen statt ganz hoch zu ziehen",
      "Bouncing instead of pulling all the way up",
    ],
    "str.superman": [
      ["Arme, Brust und Beine gleichzeitig heben", "Nur ein paar Zentimeter, Blick zum Boden", "Oben 2 s halten, Po fest"],
      ["Lift arms, chest and legs together", "Only a few centimetres, eyes on the floor", "Hold 2 s at the top, glutes tight"],
      "Kopf in den Nacken werfen und hochreißen",
      "Throwing the head back and jerking up",
    ],
    "cond.shuttle_runs": [
      ["Vor der Linie tief abbremsen", "Linie mit der Hand berühren, explosiv wenden", "Kurze schnelle Schritte aus der Wende"],
      ["Brake low before the line", "Touch the line with the hand, turn explosively", "Short quick steps out of the turn"],
      "Aufrecht in die Wende laufen und ausrutschen",
      "Running into the turn upright and slipping",
    ],
    "cond.high_knees": [
      ["Knie bis etwa Hüfthöhe", "Leicht und schnell auf den Fußballen", "Oberkörper aufrecht, Arme arbeiten mit"],
      ["Knees up to about hip height", "Light and quick on the balls of the feet", "Upper body tall, arms working"],
      "Nach hinten lehnen und auf den Fersen landen",
      "Leaning back and landing on the heels",
    ],
    "warm.jumping_jacks": [
      ["Leise auf den Fußballen landen", "Arme ganz über den Kopf", "Locker und gleichmäßig, nicht hetzen"],
      ["Land quietly on the balls of the feet", "Arms all the way overhead", "Loose and even, don't rush"],
      "Mit gestreckten Knien hart aufkommen",
      "Landing hard with locked knees",
    ],
    "warm.inchworms": [
      ["Beine so gestreckt wie angenehm", "Mit den Händen bis in den Liegestütz laufen", "Kleine Schritte zurück, dann aufrollen"],
      ["Legs as straight as is comfortable", "Walk the hands out to a push-up position", "Small steps back, then roll up"],
      "Im Liegestütz hängt die Hüfte durch",
      "Hips sag in the push-up position",
    ],
    "mob.wrist_mobility": [
      ["Langsam und in alle Richtungen", "Dehnhaltungen sanft, 20 s", "Nie in den Schmerz"],
      ["Slowly and in every direction", "Gentle stretches, 20 s", "Never into pain"],
      "Schnell und ruckartig kreisen",
      "Circling fast and jerkily",
    ],
    "mob.adductor_rockbacks": [
      ["Ganzer Fuß des gestreckten Beins am Boden", "Hüfte nach hinten schieben, nicht nach unten", "Rücken lang, hinten 2 s halten"],
      ["Whole foot of the straight leg on the floor", "Push the hips back, not down", "Long back, hold 2 s at the back"],
      "Runder Rücken, um weiter nach hinten zu kommen",
      "Rounding the back to get further back",
    ],
    "cool.calves": [
      ["Hintere Ferse fest am Boden", "Fußspitzen zeigen nach vorn", "Zweite Hälfte: hinteres Knie leicht beugen"],
      ["Back heel firmly down", "Toes point forward", "Second half: bend the back knee slightly"],
      "Ferse hebt ab oder der Fuß dreht nach außen",
      "Heel lifts or the foot turns out",
    ],
    "cool.glutes_figure4": [
      ["Knöchel liegt knapp über dem Knie", "Unteres Bein ruhig zur Brust ziehen", "Kopf und Schultern bleiben am Boden"],
      ["Ankle rests just above the knee", "Pull the lower leg calmly towards the chest", "Head and shoulders stay on the floor"],
      "Mit Kraft ziehen, bis das Knie schmerzt",
      "Pulling hard until the knee hurts",
    ],
    "cool.childs_pose": [
      ["Po Richtung Fersen sinken lassen", "Arme lang nach vorn", "Tief in den Bauch und den Rücken atmen"],
      ["Let the hips sink towards the heels", "Arms long in front", "Breathe deep into the belly and back"],
      "Schultern hochziehen und verkrampfen",
      "Hunching the shoulders and tensing up",
    ],
    "cool.quad_stretch": [
      ["Knie nebeneinander, zeigen nach unten", "Becken leicht nach vorn kippen", "Aufrecht stehen, festhalten erlaubt"],
      ["Knees side by side, pointing down", "Tilt the pelvis slightly forward", "Stand tall, holding on is fine"],
      "Hohlkreuz, das Knie wandert nach vorn",
      "Arched back, the knee drifts forward",
    ],
    "cool.forearm_stretch": [
      ["Arm gestreckt, Schulter tief", "Finger sanft zurückziehen, dann Faust nach unten", "Je Richtung ruhig halten"],
      ["Arm straight, shoulder down", "Gently pull the fingers back, then the fist down", "Hold each direction calmly"],
      "Ruckartig und bis in den Schmerz ziehen",
      "Pulling jerkily and into pain",
    ],
    /* ---- warm-up that had only the short description ---- */
    "warm.easy_jump_rope": [
      ["Handgelenke drehen, Arme bleiben nah am Körper", "Niedrig springen, leise auf den Fußballen", "Erst Grundsprung, dann Wechselschritt"],
      ["Turn from the wrists, arms stay close", "Jump low, land quietly on the balls of the feet", "Basic bounce first, then the alternate step"],
      "Zu hoch springen und mit ganzen Armen kurbeln",
      "Jumping too high and cranking with the whole arms",
    ],
    "warm.easy_jog": [
      ["Tempo, bei dem du noch sprechen kannst", "Durch die Nase atmen", "Am Ende 2–3 kurze Steigerungen"],
      ["A pace at which you can still talk", "Breathe through the nose", "2–3 short pick-ups at the end"],
      "Zu schnell loslaufen",
      "Starting too fast",
    ],
    "warm.joint_mobility": [
      ["Von unten nach oben: Füße bis Nacken", "Große, langsame Kreise", "Nacken nur neigen und drehen, nicht kreisen"],
      ["Bottom to top: feet to neck", "Big, slow circles", "Only tilt and turn the neck, no circles"],
      "Hastig und mit kleinen Bewegungen",
      "Rushing with small movements",
    ],
    "warm.footwork_drill": [
      ["Immer in Kampfstellung, Hände oben", "Der Fuß in Bewegungsrichtung geht zuerst", "Füße nie kreuzen, Abstand bleibt gleich"],
      ["Always in stance, hands up", "The foot in the direction of travel moves first", "Never cross the feet, keep the same distance"],
      "Füße kommen zusammen oder kreuzen",
      "Feet come together or cross",
    ],
    "warm.dynamic_stretching": [
      ["Kontrolliert schwingen, jede Wiederholung etwas weiter", "Aufrecht bleiben", "Nicht federn oder halten"],
      ["Swing under control, a little further each rep", "Stay tall", "No bouncing, no holding"],
      "Mit voller Wucht in die Endposition schleudern",
      "Flinging into the end position at full force",
    ],
    "warm.easy_shadowboxing": [
      ["Halbes Tempo, lockere Schultern", "Nach jedem Schlag zurück in die Deckung", "Füße bewegen sich mit"],
      ["Half speed, loose shoulders", "Back to the guard after every punch", "The feet move too"],
      "Auf der Stelle stehen und nur die Arme bewegen",
      "Standing still and moving only the arms",
    ],
    "warm.band_activation": [
      ["Leichtes Band, saubere Bewegung", "Schulterblätter nach hinten unten", "Langsam zurück, nicht schnappen lassen"],
      ["Light band, clean movement", "Shoulder blades back and down", "Return slowly, don't let it snap"],
      "Schultern zu den Ohren ziehen",
      "Shrugging the shoulders to the ears",
    ],
    /* ---- conditioning ---- */
    "cond.sprints": [
      ["Vorher gut aufgewärmt", "Aus der Hüfte nach vorn, Arme kräftig", "Gehpause zurück, erst dann der nächste"],
      ["Well warmed up first", "Drive forward from the hips, strong arms", "Walk back, only then the next one"],
      "Mit kalten Muskeln Vollgas geben",
      "Going all-out with cold muscles",
    ],
    "cond.hill_sprints": [
      ["Leicht nach vorn lehnen", "Knie hoch, kurze kräftige Schritte", "Langsam zurückgehen"],
      ["Lean slightly forward", "Knees up, short powerful steps", "Walk back down slowly"],
      "Bergab zurücklaufen statt gehen",
      "Running back down instead of walking",
    ],
    "cond.strides": [
      ["Locker anlaufen, dann steigern", "Die letzten Meter fast Sprinttempo", "Entspannt bleiben: Schultern und Gesicht locker"],
      ["Start easy, then build up", "The last metres almost at sprint pace", "Stay relaxed: shoulders and face loose"],
      "Von Anfang an voll sprinten",
      "Sprinting flat out from the start",
    ],
    "cond.stepping_and_light_footwork": [
      ["Auf den Fußballen, Knie weich", "Kleine Schritte in alle Richtungen", "Hände oben, Blick nach vorn"],
      ["On the balls of the feet, soft knees", "Small steps in every direction", "Hands up, eyes forward"],
      "Springen statt steppen",
      "Jumping instead of stepping",
    ],
    "cond.rowing_machine_intervals": [
      ["Reihenfolge: Beine, Rumpf, Arme", "Zurück: Arme, Rumpf, Beine", "Rücken gerade, Griff locker"],
      ["Order: legs, trunk, arms", "Back: arms, trunk, legs", "Straight back, loose grip"],
      "Nur mit den Armen ziehen",
      "Pulling only with the arms",
    ],
    "cond.treadmill_intervals": [
      ["Leichte Steigung, aufrecht laufen", "Nicht am Geländer festhalten", "In der Gehpause ruhig atmen"],
      ["Slight incline, run tall", "Don't hold the handrails", "Breathe calmly in the walking breaks"],
      "Am Geländer hängen",
      "Hanging on the handrails",
    ],
    "cond.bike_sprints": [
      ["Sattel so hoch, dass das Knie unten leicht gebeugt ist", "Hoher Widerstand, Vollgas", "Pause wirklich locker treten"],
      ["Saddle high enough for a slightly bent knee at the bottom", "High resistance, all-out", "Pedal really easy in the rest"],
      "Zu wenig Widerstand, die Beine wirbeln nur",
      "Too little resistance, the legs just spin",
    ],
    /* ---- mobility ---- */
    "mob.quadruped_hip_circles": [
      ["Hände unter den Schultern, Knie unter der Hüfte", "Knie groß und langsam kreisen", "Rücken bleibt ruhig"],
      ["Hands under the shoulders, knees under the hips", "Circle the knee big and slowly", "The back stays still"],
      "Das Becken kippt mit",
      "The pelvis tips along",
    ],
    "mob.90_90_hip_switches": [
      ["Beide Knie 90° gebeugt", "Aufrecht sitzen, Hände hinten abstützen erlaubt", "Knie langsam zur anderen Seite legen"],
      ["Both knees bent 90°", "Sit tall, hands behind for support are fine", "Lower the knees slowly to the other side"],
      "Rund im Rücken zusammensacken",
      "Slumping with a round back",
    ],
    "mob.cossack_squats": [
      ["Weiter Stand, Fußspitzen leicht nach außen", "Zur Seite sinken, Ferse bleibt am Boden", "Anderes Bein gestreckt, Zehen hoch"],
      ["Wide stance, toes slightly out", "Sink to one side, heel stays down", "Other leg straight, toes up"],
      "Ferse hebt ab, Knie fällt nach innen",
      "Heel lifts, knee caves in",
    ],
    "mob.worlds_greatest_stretch": [
      ["Langer Ausfallschritt, hinteres Bein gestreckt", "Ellbogen zum vorderen Fuß sinken lassen", "Dann den Arm zur Decke aufdrehen, Blick folgt"],
      ["Long lunge, back leg straight", "Sink the elbow towards the front foot", "Then rotate the arm to the ceiling, eyes follow"],
      "Vorderes Knie fällt nach innen",
      "Front knee caves in",
    ],
    "mob.open_book_rotation": [
      ["Seitlage, Knie angewinkelt übereinander", "Oberen Arm im Bogen nach hinten öffnen", "Knie bleiben zusammen am Boden"],
      ["On your side, knees bent and stacked", "Open the top arm in an arc behind you", "Knees stay together on the floor"],
      "Knie heben ab, die Drehung kommt aus der Hüfte",
      "Knees lift, the turn comes from the hips",
    ],
    "mob.knee_to_wall_ankle": [
      ["Fuß gerade zur Wand", "Knie über die zweite Zehe zur Wand", "Ferse bleibt am Boden"],
      ["Foot straight towards the wall", "Knee over the second toe to the wall", "Heel stays down"],
      "Ferse hebt ab oder das Knie fällt nach innen",
      "Heel lifts or the knee caves in",
    ],
    "mob.band_dislocates": [
      ["Weit greifen, Arme gestreckt", "Langsam über den Kopf nach hinten", "Rippen unten, kein Hohlkreuz"],
      ["Wide grip, arms straight", "Slowly over the head and back", "Ribs down, no arched back"],
      "Zu eng greifen und die Ellbogen beugen",
      "Gripping too narrow and bending the elbows",
    ],
    "mob.frog_stretch": [
      ["Knie weit auseinander, Unterschenkel parallel", "Hüfte langsam nach hinten schieben", "Ruhig atmen, nicht federn"],
      ["Knees wide, shins parallel", "Push the hips back slowly", "Breathe calmly, no bouncing"],
      "Hohlkreuz und Druck auf die Knie",
      "Arched back and pressure on the knees",
    ],
    "mob.pigeon_stretch": [
      ["Vorderes Schienbein möglichst quer", "Becken gerade nach vorn ausrichten", "Oberkörper langsam sinken lassen"],
      ["Front shin as crosswise as you can", "Square the pelvis forwards", "Let the upper body sink slowly"],
      "Becken kippt zur Seite weg",
      "Pelvis tips off to the side",
    ],
    "mob.cat_cow": [
      ["Mit dem Atem: ausatmen rund, einatmen hohl", "Wirbel für Wirbel bewegen", "Langsam, ohne Schwung"],
      ["With the breath: out round, in arched", "Move one vertebra at a time", "Slowly, no swinging"],
      "Nur den Kopf bewegen",
      "Moving only the head",
    ],
    "mob.slow_motion_kicks": [
      ["Festhalten erlaubt", "Ausholen, langsam strecken, oben 3 s halten", "Genauso langsam zurück"],
      ["Holding on is fine", "Chamber, extend slowly, hold 3 s at the top", "Return just as slowly"],
      "Schwung holen statt Kraft",
      "Using swing instead of strength",
    ],
    "mob.deep_squat_hold": [
      ["Fersen unten, Füße schulterbreit", "Brust hoch, Ellbogen drücken die Knie nach außen", "Ruhig atmen"],
      ["Heels down, feet shoulder-width", "Chest up, elbows push the knees out", "Breathe calmly"],
      "Fersen heben ab, Rücken wird rund",
      "Heels lift, back rounds",
    ],
    "mob.neck_mobility": [
      ["Langsam neigen und drehen", "Schultern bleiben tief", "Nur so weit wie angenehm"],
      ["Tilt and turn slowly", "Shoulders stay down", "Only as far as is comfortable"],
      "Den Kopf kreisen lassen",
      "Rolling the head in circles",
    ],
    /* ---- cool-down ---- */
    "cool.hip_flexor_stretch": [
      ["Hinteres Knie weich polstern", "Po anspannen, Becken nach vorn schieben", "Oberkörper aufrecht"],
      ["Pad the back knee", "Squeeze the glute, push the hips forward", "Upper body tall"],
      "Ins Hohlkreuz fallen",
      "Sinking into an arched back",
    ],
    "cool.adductors_and_splits": [
      ["Nur so weit, wie es ruhig hält", "Langsam tiefer mit dem Ausatmen", "Hände stützen ab"],
      ["Only as far as you can hold calmly", "Go slowly deeper as you exhale", "Hands support you"],
      "Federn oder in den Schmerz drücken",
      "Bouncing or pushing into pain",
    ],
    "cool.hamstrings": [
      ["Rücken lang, aus der Hüfte beugen", "Knie minimal gebeugt", "Ruhig atmen und loslassen"],
      ["Long back, bend from the hips", "Knee minimally bent", "Breathe calmly and let go"],
      "Rücken rund machen, um die Zehen zu erreichen",
      "Rounding the back to reach the toes",
    ],
    "cool.shoulder_and_chest": [
      ["Hand an der Wand, Arm auf Schulterhöhe", "Oberkörper langsam wegdrehen", "Schulter bleibt tief"],
      ["Hand on the wall, arm at shoulder height", "Turn the upper body slowly away", "Shoulder stays down"],
      "Zu weit und ruckartig drehen",
      "Turning too far and jerkily",
    ],
    "cool.breathing": [
      ["Durch die Nase einatmen, 4 s", "Langsam durch den Mund aus, 6 s", "Bauch hebt sich, Schultern bleiben ruhig"],
      ["Breathe in through the nose, 4 s", "Slowly out through the mouth, 6 s", "The belly rises, shoulders stay still"],
      "Hastig in die Brust atmen",
      "Rushed breathing into the chest",
    ],
    "cool.easy_cool_down_jog": [
      ["Sehr langsam, Gespräch möglich", "Puls ruhig runterbringen", "Am Ende ein paar Minuten gehen"],
      ["Very slow, you could talk", "Bring the pulse down calmly", "Walk a few minutes at the end"],
      "Doch wieder Tempo machen",
      "Picking up the pace again",
    ],
  });
