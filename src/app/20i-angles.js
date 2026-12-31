  /* ============ Teil 104 (Betreiber 14.12.2026): Winkel- und Schrittmuster – „Winkelarbeit“ ============
     Small fixed sequences of step, head movement and strike (L-Step, Pivot, Slip & Step, Roll in den Winkel …).
     They only work in one order, so they are a curated list (not built by the combo rules), staggered by level and
     filtered by limits. Each one: name, building blocks as chips, the steps, the typical mistake, what it brings, and an
     animation from above (feet, footprints, two figures) – from the side an angle can't be seen.
     A unit gets them as its own round kind "angle": boxing and taekwondo instead of a footwork round, kickboxing one round
     in a technique unit from 5 rounds. Descriptions in our own words, general training practice. */
  const ANG_ST = {
    circle: ["Kreisen", "Circle"],
    pivot: ["Pivot", "Pivot"],
    pull: ["Zurücklehnen", "Pull back"],
    back: ["Hinterer Fuß zurück", "Rear foot back"],
    lside: ["Vorderer Fuß zur Seite", "Lead foot to the side"],
    slip: ["Slip nach außen", "Slip outside"],
    out: ["Vorderer Fuß außen", "Lead foot outside"],
    roll: ["Unter dem Haken durch", "Roll under the hook"],
    shift: ["Shift-Schritt", "Shift step"],
    shuffle: ["Ali-Shuffle", "Ali shuffle"],
    side: ["Seitschritt raus", "Side step out"],
    // (Teil 106: getting into close range)
    in: ["Schritt hinein", "Step in"],
    // (Teil 156: against his jab it is a slip, not ducking – Betreiber „trennen auf Rollen und Slippen“)
    duckin: ["Slip nach außen und hinein", "Slip outside and in"],
    parry: ["Parieren", "Parry"],
    land: ["Kick-Fuß vorne absetzen", "Land the kicking foot forward"],
    // (Teil 113: low kicks)
    check: ["Checken", "Check"],
    outd: ["Fuß schräg außen absetzen", "Set the foot down outside"],
  };
  // what the opponent does (shown in front of the chips, not a technique of yours)
  const ANG_OPP = {
    jab: ["Er jabt", "He jabs"],
    press: ["Er drängt nach", "He presses forward"],
    hook: ["Er schlägt den Haken", "He throws the hook"],
    rush: ["Er stürmt heran", "He rushes in"],
    kick: ["Er tritt an", "He kicks"],
    lowk: ["Er tritt Low Kick", "He throws a low kick"],
  };
  /* figure states (top view, 240×156): x/y body, f facing in degrees (0 = right, clockwise), st "o" left foot forward /
     "s" right foot forward, lean = torso shift [forward, to the right], low 0–1 ducking, lh/rh straight punch, lk/rk hook,
     ru uppercut, kk kick {l: "r" rear | "l" lead leg, e}; lf/rf feet (default from the stance), keepL = lead foot stays */
  const AA = (x, y, f = 0, o = {}) => ({ x, y, f, st: "o", ...o });
  const AB = (x = 150, y = 84, f = 180, o = {}) => ({ x, y, f, st: "o", ...o });
  const orbit = (th, o = {}) => AA(150 + 56 * Math.cos((th * Math.PI) / 180), 84 + 56 * Math.sin((th * Math.PI) / 180), th - 180, o);
  /* [cue, seconds to move into it, you, opponent] */
  const ANG = [
    {
      id: "circle",
      sp: "bk",
      lvl: 0,
      kid: 1,
      nm: ["Kreisen zur Führhand-Seite", "Circle to his lead side"],
      parts: ["@circle", "jab", "@circle", "jab"],
      how: [
        [
          "Kampfstellung auf Distanz – er steht in der Mitte.",
          "Kleine Schritte zur Seite seiner Führhand, weg von seiner Schlaghand: der Fuß in Laufrichtung zuerst, der andere zieht nach – die Füße kreuzen nie.",
          "Beim Kreisen immer wieder der Jab, damit er nicht nachsetzt; dabei bleibst du zu ihm gedreht.",
        ],
        [
          "Fighting stance at range – he stands in the middle.",
          "Small steps to the side of his lead hand, away from his power hand: the foot in the direction of travel first, the other follows – the feet never cross.",
          "Keep jabbing while you circle so he can't step after you; stay turned towards him.",
        ],
      ],
      err: ["Große Schritte oder gekreuzte Füße – dann stehst du kurz ohne Stand.", "Big steps or crossed feet – for a moment you have no base."],
      gain: ["Distanz halten und weg von seiner stärksten Hand.", "Keeping the distance and staying away from his strongest hand."],
      fr: [
        [0, 0.6, orbit(180), AB()],
        [1, 0.7, orbit(171), AB(150, 84, 171)],
        [1, 0.6, orbit(163), AB(150, 84, 163)],
        [2, 0.3, orbit(161, { lh: 1 }), AB(150, 84, 161)],
        [2, 0.3, orbit(159), AB(150, 84, 159)],
        [1, 0.7, orbit(150), AB(150, 84, 150)],
        [2, 0.3, orbit(148, { lh: 1 }), AB(150, 84, 148)],
        [2, 0.35, orbit(147), AB(150, 84, 147)],
      ],
    },
    {
      id: "pivot",
      sp: "bk",
      lvl: 0,
      kid: 1,
      rot: 1,
      nm: ["Pivot raus", "Pivot out"],
      parts: ["jab", "cross", "hook", "@pivot", "cross"],
      how: [
        [
          "Jab – Cross – Haken.",
          "Mit dem Haken auf dem Ballen des vorderen Fußes drehen: der hintere Fuß schwingt im Bogen herum, bis du schräg neben seiner Linie stehst.",
          "Er drängt geradeaus ins Leere – du triffst aus dem neuen Winkel, z. B. mit dem Cross.",
        ],
        [
          "Jab – cross – hook.",
          "With the hook turn on the ball of your lead foot: the rear foot swings round in an arc until you stand at an angle beside his line.",
          "He presses straight on into nothing – you hit from the new angle, e.g. with the cross.",
        ],
      ],
      err: ["Auf der Ferse drehen oder das Knie verdrehen – immer auf dem Ballen, Knie zeigt mit dem Fuß.", "Turning on the heel or twisting the knee – always on the ball of the foot, the knee points with the foot."],
      gain: ["Nach dem eigenen Angriff nicht stehen bleiben: raus aus seiner Linie und aus der Ecke.", "Not standing still after your attack: out of his line and out of the corner."],
      fr: [
        [0, 0.6, AA(96, 84), AB()],
        [0, 0.3, AA(96, 84, 0, { lh: 1 }), AB()],
        [0, 0.3, AA(96, 84, 0, { rh: 1 }), AB()],
        [0, 0.35, AA(96, 84, 0, { lk: 1 }), AB()],
        [1, 0.3, AA(96, 84), AB(138)],
        [1, 0.7, { pivot: 75, turn: -30 }, AB(132)],
        [2, 0.35, { pivot: 75, rh: 1, turn: -38 }, AB(130, 84, 192)],
        [2, 0.35, { pivot: 75, turn: -38 }, AB(130, 84, 200)],
      ],
    },
    {
      id: "lstep",
      sp: "bk",
      lvl: 1,
      opp: "press",
      nm: ["L-Step", "L-step"],
      parts: ["@back", "@lside", "cross", "hook"],
      how: [
        [
          "Er kommt mit Druck oder dem Jab nach vorn.",
          "Hinterer Fuß ein Stück gerade zurück.",
          "Vorderer Fuß setzt seitlich nach außen – Richtung seiner Führhand – und du drehst dich zu ihm: deine Füße haben ein L gezeichnet.",
          "Er läuft geradeaus weiter: Cross und Haken aus dem Winkel.",
        ],
        [
          "He comes forward with pressure or the jab.",
          "Rear foot a little straight back.",
          "The lead foot steps out to the side – towards his lead hand – and you turn to him: your feet have drawn an L.",
          "He carries on straight ahead: cross and hook from the angle.",
        ],
      ],
      err: ["Nur zurückgehen ohne den Seitschritt – dann bleibst du in seiner Linie und er trifft weiter.", "Only stepping back without the side step – you stay in his line and he keeps hitting."],
      gain: ["Aus dem Rückwärtsgehen wird ein Konter: er läuft am Winkel vorbei.", "Moving back turns into a counter: he runs past the angle."],
      fr: [
        [0, 0.6, AA(96, 84), AB()],
        [0, 0.45, AA(96, 84), AB(138, 84, 180, { lh: 1 })],
        [1, 0.45, AA(84, 84), AB(132)],
        [2, 0.55, AA(86, 102, -26), AB(124)],
        [3, 0.32, AA(86, 102, -26, { rh: 1 }), AB(122)],
        [3, 0.32, AA(86, 102, -26, { lk: 1 }), AB(122, 84, 190)],
        [3, 0.3, AA(86, 102, -26), AB(122, 84, 196)],
      ],
    },
    {
      id: "pull",
      sp: "bk",
      lvl: 1,
      opp: "jab",
      lim: ["back"],
      nm: ["Pull-Counter", "Pull counter"],
      parts: ["@pull", "cross"],
      how: [
        [
          "Er jabt.",
          "Gewicht aufs hintere Bein, Oberkörper zurück – die Füße bleiben stehen, sein Jab endet kurz vor dir.",
          "Sofort mit dem Gewicht wieder nach vorn: Cross, während sein Arm noch zurückkommt.",
        ],
        [
          "He jabs.",
          "Weight onto the rear leg, upper body back – the feet stay where they are, his jab ends just short of you.",
          "At once forward again with the weight: cross while his arm is still coming back.",
        ],
      ],
      err: ["Den Kopf nach hinten kippen statt den ganzen Oberkörper zu verlagern – dann fehlt der Weg zurück nach vorn.", "Tipping the head back instead of shifting the whole upper body – then the way forward again is missing."],
      gain: ["Konter aus der Distanz, ohne einen Schritt zu verlieren.", "A counter from range without losing a step."],
      fr: [
        [0, 0.6, AA(96, 84), AB()],
        [1, 0.42, AA(96, 84, 0, { lean: [-10, 0] }), AB(150, 84, 180, { lh: 0.7 })],
        [2, 0.3, AA(96, 84, 0, { lean: [5, 0], rh: 1 }), AB()],
        [2, 0.4, AA(96, 84), AB()],
      ],
    },
    {
      id: "slipstep",
      sp: "bk",
      lvl: 1,
      opp: "jab",
      nm: ["Slip & Step außen", "Slip & step outside"],
      parts: ["@slip", "@out", "hook", "cross"],
      how: [
        [
          "Er jabt.",
          "Slip nach außen: Kopf und Oberkörper kurz zur Seite, außen an seinem Arm vorbei.",
          "Mit dem vorderen Fuß außen neben seinen vorderen Fuß setzen und dich zu ihm drehen.",
          "Jetzt stehst du seitlich: Haken und Cross, bevor er sich umdreht.",
        ],
        [
          "He jabs.",
          "Slip outside: head and upper body briefly to the side, past the outside of his arm.",
          "Put your lead foot outside his lead foot and turn to him.",
          "Now you stand at his side: hook and cross before he turns round.",
        ],
      ],
      err: ["Der Fuß bleibt innen stehen – dann stehst du wieder vor seiner Schlaghand.", "The foot stays inside – then you are in front of his power hand again."],
      gain: ["Angriff von der Seite, auf die er gerade nicht schaut.", "Attacking from the side he is not looking at."],
      fr: [
        [0, 0.6, AA(96, 84), AB()],
        [1, 0.4, AA(96, 84, 0, { lean: [2, 9] }), AB(150, 84, 180, { lh: 1 })],
        [2, 0.55, AA(122, 110, -45), AB()],
        [3, 0.32, AA(122, 110, -45, { lk: 1 }), AB(150, 84, 175)],
        [3, 0.32, AA(122, 110, -45, { rh: 1 }), AB(150, 84, 170)],
        [3, 0.3, AA(122, 110, -45), AB(150, 84, 165)],
      ],
    },
    {
      id: "roll",
      sp: "bk",
      lvl: 2,
      opp: "hook",
      lim: ["knee", "back"],
      nm: ["Roll in den Winkel", "Roll into the angle"],
      parts: ["@roll", "hook", "upper"],
      how: [
        [
          "Er schlägt den Haken mit der Führhand.",
          "In die Knie, Kopf in einem flachen U unter seinem Arm hindurch zur Außenseite – die Hände bleiben oben.",
          "Außen wieder hoch und dabei einen kleinen Schritt in diesen Winkel setzen.",
          "Aus dem Winkel: Haken und Uppercut.",
        ],
        [
          "He throws the hook with his lead hand.",
          "Bend the knees, take your head in a flat U under his arm to the outside – the hands stay up.",
          "Come up on the outside and take a small step into that angle as you do.",
          "From the angle: hook and uppercut.",
        ],
      ],
      err: ["Aus dem Rücken bücken statt aus den Knien – der Blick geht zum Boden und die Deckung fällt.", "Bending from the back instead of the knees – your eyes go to the floor and the guard drops."],
      gain: ["Abwehr und Winkel in einer Bewegung, du kommst neben ihm wieder hoch.", "Defence and angle in one movement, you come up beside him."],
      fr: [
        [0, 0.6, AA(98, 84), AB(144)],
        [1, 0.42, AA(98, 84, 0, { low: 0.8, lean: [2, -4] }), AB(144, 84, 180, { lk: 0.5 })],
        [1, 0.42, AA(98, 84, 0, { low: 1, lean: [4, 7] }), AB(144, 84, 180, { lk: 1 })],
        [2, 0.45, AA(106, 100, -28, { low: 0.3 }), AB(144)],
        [3, 0.32, AA(106, 100, -28, { lk: 1 }), AB(144, 84, 172)],
        [3, 0.32, AA(106, 100, -28, { ru: 1 }), AB(144, 84, 168)],
        [3, 0.3, AA(106, 100, -28), AB(144, 84, 165)],
      ],
    },
    {
      id: "checkhook",
      sp: "bk",
      lvl: 2,
      opp: "rush",
      rot: 1,
      nm: ["Check-Hook", "Check hook"],
      parts: ["hook", "@pivot", "cross"],
      how: [
        [
          "Er stürmt geradeaus auf dich zu.",
          "Haken mit der Führhand und gleichzeitig auf dem vorderen Fuß wegdrehen – der hintere Fuß schwingt herum.",
          "Er läuft an dir vorbei, du stehst seitlich hinter ihm: Cross, bevor er sich umdreht.",
        ],
        [
          "He rushes straight at you.",
          "Hook with the lead hand and at the same time turn away on the lead foot – the rear foot swings round.",
          "He runs past you, you stand at his side: cross before he turns round.",
        ],
      ],
      err: ["Erst schlagen, dann drehen – zu spät, er rennt dich um. Beides ist eine Bewegung.", "Hitting first and turning afterwards – too late, he runs you over. Both are one movement."],
      gain: ["Konter gegen einen Gegner, der nur nach vorn drückt.", "A counter against an opponent who only presses forward."],
      fr: [
        [0, 0.6, AA(96, 84), AB(156)],
        [0, 0.6, AA(96, 84), AB(126, 84, 180, { lh: 0.4 })],
        [1, 0.45, { pivot: 80, lk: 1 }, AB(110)],
        [2, 0.35, { pivot: 80, rh: 1, turn: 28 }, AB(98)],
        [2, 0.4, { pivot: 80, turn: 28 }, AB(96, 84, 230)],
      ],
    },
    {
      id: "shift",
      sp: "bk",
      lvl: 2,
      rot: 1,
      lim: ["ankle"],
      nm: ["Shift", "Shift"],
      parts: ["cross", "@shift", "hook:R"],
      how: [
        [
          "Cross mit voller Hüftdrehung.",
          "Der hintere Fuß schwingt mit dem Schlag nach vorn: du stehst jetzt in der anderen Auslage, einen Schritt näher.",
          "Sofort der Haken mit der Hand, die jetzt vorne ist.",
          "Zurück in deine Auslage – oder weiter angreifen.",
        ],
        [
          "Cross with a full turn of the hip.",
          "The rear foot swings forward with the punch: you now stand in the other stance, a step closer.",
          "At once the hook with the hand that is now in front.",
          "Back into your stance – or keep attacking.",
        ],
      ],
      err: ["Den Fuß nur nachziehen statt mitzuschwingen – dann fehlt die Wucht und der Haken kommt zu spät.", "Only dragging the foot instead of swinging it with the punch – the power is missing and the hook comes too late."],
      gain: ["Druck nach vorn und ein Haken aus der Auslage, mit der er nicht rechnet.", "Pressure forward and a hook out of a stance he doesn't expect."],
      fr: [
        [0, 0.6, AA(92, 84), AB()],
        [0, 0.32, AA(92, 84, 0, { rh: 1 }), AB()],
        [1, 0.45, AA(106, 84, 0, { st: "s" }), AB()],
        [2, 0.32, AA(106, 84, 0, { st: "s", lk: 1 }), AB()],
        [2, 0.3, AA(106, 84, 0, { st: "s" }), AB()],
        [3, 0.6, AA(92, 84), AB()],
      ],
    },
    {
      id: "shuffle",
      sp: "bk",
      lvl: 1,
      lim: ["knee", "ankle"],
      nm: ["Ali-Shuffle", "Ali shuffle"],
      parts: ["@shuffle", "jab", "cross"],
      how: [
        [
          "Locker auf den Ballen die Füße schnell vor und zurück wechseln.",
          "Mitten im Wechsel abrupt in der Kampfstellung stoppen.",
          "Sofort Jab – Cross: er hat auf deine Füße geschaut.",
        ],
        [
          "Light on the balls of the feet, switch the feet quickly back and forth.",
          "Stop abruptly in your fighting stance in the middle of it.",
          "At once jab – cross: he was watching your feet.",
        ],
      ],
      err: ["Zu nah am Gegner spielen – das ist eine Spielerei für die Distanz, in der Nähe kostet sie einen Treffer.", "Playing too close – it is a trick for range, up close it costs you a punch."],
      gain: ["Rhythmusbruch und Finte – eine Spielerei, die ihn kurz festhält.", "A break in rhythm and a feint – a trick that freezes him for a moment."],
      fr: [
        [0, 0.6, AA(92, 84), AB()],
        [0, 0.17, AA(92, 84, 0, { st: "s" }), AB()],
        [0, 0.17, AA(92, 84), AB()],
        [0, 0.17, AA(92, 84, 0, { st: "s" }), AB()],
        [0, 0.17, AA(92, 84), AB()],
        [1, 0.3, AA(94, 84), AB()],
        [2, 0.3, AA(94, 84, 0, { lh: 1 }), AB()],
        [2, 0.3, AA(94, 84, 0, { rh: 1 }), AB()],
        [2, 0.3, AA(94, 84), AB()],
      ],
    },
    {
      id: "sideround",
      sp: "k",
      lvl: 1,
      // (Teil 139, Betreiber 22.12.2026 mit Bildschirmfoto: „Kommt der Kick nicht mit der falschen Seite?“) after the step to
      // his lead side the rear leg would land on his covered lead flank, towards his back – the switch kick brings the
      // other leg round into his open front; the switch hop: not with an ankle limit (as „Shift in den Kick“)
      lim: ["ankle"],
      nm: ["Seitschritt, Kick in den Winkel", "Side step, kick into the angle"],
      parts: ["jab", "@side", "swround"],
      how: [
        [
          "Jab, um ihn zu beschäftigen.",
          "Seitschritt nach außen, zur Seite seiner Führhand – du stehst neben seiner Linie.",
          "Switch Kick: kurz die Auslage wechseln und mit dem jetzt hinteren Bein Roundhouse in seine offene Vorderseite, danach zurück in deine Kampfstellung.",
        ],
        [
          "Jab to keep him busy.",
          "Side step to the outside, towards his lead hand – you stand beside his line.",
          "Switch kick: switch stance for a moment and throw the roundhouse with the leg that is now behind into his open front, then back into your fighting stance.",
        ],
      ],
      err: ["Aus der geraden Linie kicken – dann blockt er den Kick bequem mit dem Arm.", "Kicking from the straight line – then he blocks the kick easily with his arm."],
      gain: ["Der Kick trifft die Seite, die er gerade nicht deckt.", "The kick lands on the side he is not covering."],
      fr: [
        [0, 0.6, AA(92, 84), AB()],
        [0, 0.3, AA(92, 84, 0, { lh: 1 }), AB()],
        [1, 0.5, AA(94, 104, -20), AB()],
        [2, 0.25, AA(94, 104, -20, { st: "s" }), AB()],
        [2, 0.5, AA(94, 104, -20, { st: "s", kk: { l: "r", e: 1 } }), AB(150, 84, 175)],
        [2, 0.45, AA(94, 104, -20), AB(150, 84, 170)],
      ],
    },
    {
      id: "shiftkick",
      sp: "k",
      lvl: 2,
      rot: 1,
      lim: ["ankle"],
      nm: ["Shift in den Kick", "Shift into the kick"],
      parts: ["cross", "@shift", "round"],
      how: [
        [
          "Cross.",
          "Shift: der hintere Fuß schwingt mit nach vorn – du stehst in der anderen Auslage.",
          "Jetzt ist das andere Bein hinten und hat Anlauf: Roundhouse damit zum Körper.",
          "Zurück in deine Auslage.",
        ],
        [
          "Cross.",
          "Shift: the rear foot swings forward with it – you stand in the other stance.",
          "Now the other leg is behind and has a run-up: roundhouse with it to the body.",
          "Back into your stance.",
        ],
      ],
      err: ["Nach dem Shift zu lange stehen – der Kick muss direkt aus dem Schritt kommen.", "Standing too long after the shift – the kick has to come straight out of the step."],
      gain: ["Ein Kick mit dem Bein, das er gerade nicht erwartet.", "A kick with the leg he doesn't expect right now."],
      fr: [
        [0, 0.6, AA(90, 84), AB()],
        [0, 0.32, AA(90, 84, 0, { rh: 1 }), AB()],
        [1, 0.45, AA(102, 84, 0, { st: "s" }), AB()],
        [2, 0.5, AA(102, 84, 0, { st: "s", kk: { l: "r", e: 1 } }), AB()],
        [2, 0.4, AA(102, 84, 0, { st: "s" }), AB()],
        [3, 0.6, AA(90, 84), AB()],
      ],
    },
    // (Teil 106, Betreiber 14.12.2026: Infight – how to get into close range, work there and get out again)
    {
      id: "jabin",
      sp: "bk",
      lvl: 0,
      kid: 1,
      nm: ["Hinein hinter dem Jab", "In behind the jab"],
      parts: ["jab", "@in", "hookb", "hook", "@side"],
      how: [
        [
          "Kampfstellung auf Distanz.",
          "Jab und mit ihm ein Schritt hinein – der vordere Fuß zuerst, der Jab deckt den Weg.",
          "Kopf neben seinen, nicht davor: Körperhaken, dann Haken zum Kopf.",
          "Nicht stehen bleiben: Seitschritt raus aus seiner Linie.",
        ],
        [
          "Fighting stance at range.",
          "Jab and step in with it – the lead foot first, the jab covers the way.",
          "Head beside his, not in front of it: body hook, then hook to the head.",
          "Don't stay: side step out of his line.",
        ],
      ],
      err: ["Ohne Jab mit dem Kopf voraus hineinlaufen – genau in seine Hände.", "Running in head first without the jab – straight into his hands."],
      gain: ["Die Distanz sicher überbrücken und drinnen sofort treffen.", "Closing the distance safely and scoring straight away inside."],
      fr: [
        [0, 0.6, AA(88, 84), AB()],
        [1, 0.45, AA(104, 84, 0, { lh: 1 }), AB()],
        [2, 0.32, AA(110, 84, 0, { lk: 1, low: 0.25 }), AB()],
        [2, 0.25, AA(110, 84), AB()],
        [2, 0.32, AA(110, 84, 0, { lk: 1 }), AB(150, 84, 176)],
        [3, 0.5, AA(108, 104, -28), AB(150, 84, 170)],
      ],
    },
    {
      id: "duckin",
      sp: "bk",
      lvl: 1,
      opp: "jab",
      lim: ["knee", "back"],
      nm: ["Slip nach außen und hinein", "Slip outside and in"],
      parts: ["@duckin", "upper", "hook"],
      how: [
        [
          "Er jabt.",
          "Mit einer kleinen Drehung aus Knie und Hüfte den Kopf zur Außenseite seines Jabs bringen (Slip nach außen) und dabei ein Schritt hinein – der Blick bleibt bei ihm, die Hände oben.",
          "Nah an ihm hochkommen: Uppercut und Haken.",
        ],
        [
          "He jabs.",
          "Slip your head to the outside of his jab with a small turn of knee and hip and step in as you do – your eyes stay on him, hands up.",
          "Come up close to him: uppercut and hook.",
        ],
      ],
      err: ["Aus dem Rücken bücken und zu Boden schauen – dann siehst du den nächsten Schlag nicht.", "Bending from the back and looking at the floor – then you don't see the next punch."],
      gain: ["Sein Angriff ist dein Weg hinein.", "His attack is your way in."],
      fr: [
        [0, 0.6, AA(90, 84), AB()],
        [1, 0.42, AA(98, 84, 0, { low: 0.4, lean: [3, -8] }), AB(150, 84, 180, { lh: 1 })],
        [1, 0.42, AA(110, 86, 0, { low: 0.3, lean: [2, -5] }), AB()],
        [2, 0.32, AA(112, 86, 0, { ru: 1 }), AB()],
        [2, 0.32, AA(112, 86, 0, { lk: 1 }), AB(150, 84, 175)],
        [2, 0.3, AA(112, 86), AB(150, 84, 172)],
      ],
    },
    {
      id: "parryin",
      sp: "bk",
      lvl: 1,
      opp: "jab",
      nm: ["Parieren und hinein", "Parry and step in"],
      parts: ["@parry", "@in", "cross", "hook"],
      how: [
        [
          "Er jabt.",
          "Mit der hinteren Hand seinen Jab kurz zur Seite lenken – nur ablenken, nicht ausholen.",
          "Im Moment, in dem sein Arm zurückgeht, ein Schritt hinein.",
          "Cross und Haken aus der Nahdistanz.",
        ],
        [
          "He jabs.",
          "Steer his jab aside briefly with your rear hand – only deflect, don't wind up.",
          "The moment his arm goes back, step in.",
          "Cross and hook from close range.",
        ],
      ],
      err: ["Weit nach dem Jab greifen – die Hand fehlt dann in der Deckung.", "Reaching far for the jab – then the hand is missing from your guard."],
      gain: ["Hinein im Rhythmus seines Angriffs, wenn er gerade nicht schlagen kann.", "In with the rhythm of his attack, when he can't punch."],
      fr: [
        [0, 0.6, AA(90, 84), AB()],
        [1, 0.38, AA(90, 84, 0, { pr: 1 }), AB(150, 84, 180, { lh: 0.9 })],
        [2, 0.45, AA(106, 84), AB()],
        [3, 0.32, AA(108, 84, 0, { rh: 1 }), AB()],
        [3, 0.32, AA(108, 84, 0, { lk: 1 }), AB(150, 84, 175)],
        [3, 0.3, AA(108, 84), AB(150, 84, 172)],
      ],
    },
    /* Teil 113 (goal „Low Kicks setzen und abwehren“, Kick Light and K1): check, set the foot down outside – away from his
       power hand – and answer from the angle. Only through the goal (goal), never in the automatic rotation. */
    {
      id: "checkout",
      sp: "k",
      lvl: 0,
      goal: "lowk",
      opp: "lowk",
      nm: ["Check und raus", "Check and out"],
      parts: ["@check", "@outd", "cross", "lowk:R"],
      how: [
        [
          "Er tritt den Low Kick auf dein vorderes Bein.",
          "Checken: das vordere Bein anheben, Knie leicht nach außen, das Schienbein fängt den Kick ab.",
          "Den Fuß nicht an derselben Stelle absetzen, sondern schräg nach außen, weg von seiner Schlaghand – du stehst neben seiner Linie.",
          "Aus dem Winkel Cross und Low Kick, bevor er sich zu dir dreht.",
        ],
        [
          "He throws the low kick at your lead leg.",
          "Check: lift the lead leg, knee slightly out, the shin takes the kick.",
          "Don't put the foot down in the same spot but diagonally outside, away from his power hand – you stand beside his line.",
          "Cross and low kick from the angle before he turns to you.",
        ],
      ],
      err: ["Nach dem Check an derselben Stelle stehen bleiben – dann tritt er einfach noch einmal.", "Staying on the same spot after the check – then he simply kicks again."],
      gain: ["Der Check wird zum Angriff: du stehst seitlich und triffst, während er sich noch sortiert.", "The check becomes an attack: you stand at his side and score while he is still resetting."],
      fr: [
        [0, 0.6, AA(96, 84), AB()],
        [0, 0.4, AA(96, 84, 0, { kk: { l: "l", e: 0.25 } }), AB(150, 84, 180, { kk: { l: "r", e: 0.7 } })],
        [1, 0.5, AA(108, 104, -25), AB(150, 84, 178)],
        [2, 0.32, AA(108, 104, -25, { rh: 1 }), AB(150, 84, 172)],
        [3, 0.4, AA(108, 104, -25, { kk: { l: "r", e: 0.7 } }), AB(150, 84, 166)],
        [3, 0.4, AA(108, 104, -25), AB(150, 84, 160)],
      ],
    },
    {
      id: "kickin",
      sp: "k",
      lvl: 1,
      rot: 1,
      nm: ["Über den Kick hinein", "In behind the kick"],
      parts: ["front:L", "@land", "hook", "cross", "@pivot"],
      how: [
        [
          "Frontkick vorne zum Körper – er weicht zurück oder klappt kurz zusammen.",
          "Den Kick-Fuß vorne absetzen, nicht zurückziehen – mit diesem Schritt bist du drin.",
          "Haken und Cross aus der Nahdistanz.",
          "Raus mit Pivot, bevor er kontert.",
        ],
        [
          "Lead front kick to the body – he backs off or folds for a moment.",
          "Put the kicking foot down forward, don't pull it back – with this step you are in.",
          "Hook and cross from close range.",
          "Out with a pivot before he counters.",
        ],
      ],
      err: ["Den Kick-Fuß zurückziehen – dann bist du wieder auf Distanz und musst neu anlaufen.", "Pulling the kicking foot back – then you are at range again and have to start over."],
      gain: ["Der Kick öffnet den Weg, die Hände treffen drinnen.", "The kick opens the way, the hands score inside."],
      fr: [
        [0, 0.6, AA(86, 84), AB()],
        [0, 0.5, AA(86, 84, 0, { kk: { l: "l", e: 1 } }), AB(156, 84)],
        [1, 0.45, AA(110, 84), AB(152, 84)],
        [2, 0.32, AA(110, 84, 0, { lk: 1 }), AB(152, 84)],
        [2, 0.32, AA(110, 84, 0, { rh: 1 }), AB(152, 84, 176)],
        [3, 0.6, { pivot: 70, turn: -30 }, AB(146, 84, 190)],
        [3, 0.35, { pivot: 70, turn: -30 }, AB(146, 84, 196)],
      ],
    },
    // taekwondo: no gloves, its own step techniques as chips
    {
      id: "tswitch",
      sp: "t",
      lvl: 0,
      kid: 1,
      lim: ["ankle"],
      nm: ["Auslagenwechsel mit Tritt", "Switch stance and kick"],
      parts: ["swch", "dol"],
      how: [
        [
          "Locker auf den Ballen federn.",
          "Mit einem kleinen Hüpfer die Auslage wechseln – das andere Bein steht jetzt hinten.",
          "Sofort Halbkreistritt mit dem neuen hinteren Bein: er hat sich auf die alte Auslage eingestellt.",
        ],
        [
          "Bounce lightly on the balls of the feet.",
          "Switch stance with a small hop – the other leg is behind now.",
          "At once the turning kick with the new rear leg: he had set himself to your old stance.",
        ],
      ],
      err: ["Nach dem Wechsel kurz stehen bleiben – der Tritt muss aus dem Hüpfer kommen.", "Pausing after the switch – the kick has to come out of the hop."],
      gain: ["Der Tritt kommt mit dem Bein, auf das er nicht wartet.", "The kick comes with the leg he isn't waiting for."],
      fr: [
        [0, 0.6, AA(92, 84), AB()],
        [0, 0.25, AA(92, 84, 0, { hop: 1 }), AB()],
        [1, 0.3, AA(92, 84, 0, { st: "s" }), AB()],
        [2, 0.5, AA(92, 84, 0, { st: "s", kk: { l: "r", e: 1 } }), AB()],
        [2, 0.4, AA(92, 84, 0, { st: "s" }), AB()],
        [0, 0.5, AA(92, 84), AB()],
      ],
    },
    {
      id: "tretreat",
      sp: "t",
      lvl: 0,
      kid: 1,
      opp: "kick",
      nm: ["Rückzug mit Konter-Tritt", "Retreat and counter kick"],
      parts: ["stepb", "dol"],
      how: [
        [
          "Er tritt an.",
          "Mit dem hinteren Fuß zurück, der vordere zieht nach – sein Tritt geht knapp vorbei.",
          "Er landet vorne und ist offen: sofort Halbkreistritt mit dem hinteren Bein zum Rumpf.",
        ],
        [
          "He kicks.",
          "Step back with the rear foot, the lead foot follows – his kick just misses.",
          "He lands forward and is open: at once the turning kick with the rear leg to the body.",
        ],
      ],
      err: ["Zu weit zurückgehen – dann ist er für den Konter zu weit weg.", "Stepping back too far – then he is too far away for the counter."],
      gain: ["Seinen Angriff ins Leere laufen lassen und sofort antworten.", "Letting his attack miss and answering at once."],
      fr: [
        [0, 0.6, AA(98, 84), AB(146)],
        [1, 0.45, AA(84, 84), AB(146, 84, 180, { kk: { l: "r", e: 0.9 } })],
        [2, 0.35, AA(84, 84), AB(132)],
        [2, 0.5, AA(84, 84, 0, { kk: { l: "r", e: 1 } }), AB(132)],
        [2, 0.4, AA(84, 84), AB(132)],
      ],
    },
    {
      id: "tside",
      sp: "t",
      lvl: 1,
      nm: ["Seitschritt, Tritt in den Winkel", "Side step, kick into the angle"],
      // (Teil 139, Betreiber 22.12.2026: like the kickboxing pattern) after the side step a stance switch, then the kick
      // with the leg that is now behind into his open front; not with an ankle limit
      lim: ["ankle"],
      parts: ["steps", "swch", "dol"],
      how: [
        [
          "Kampfstellung auf Distanz.",
          "Seitschritt nach außen – du stehst neben seiner Linie, er muss sich drehen.",
          "Bevor er sich gedreht hat: kurz die Auslage wechseln und Halbkreistritt mit dem jetzt hinteren Bein in seine offene Vorderseite.",
        ],
        [
          "Fighting stance at range.",
          "Side step to the outside – you stand beside his line, he has to turn.",
          "Before he has turned: switch stance for a moment and throw the turning kick with the leg that is now behind into his open front.",
        ],
      ],
      err: ["Den Seitschritt zu groß machen – dann ist die Distanz für den Tritt weg.", "Making the side step too big – then the range for the kick is gone."],
      gain: ["Treffer aus einem Winkel, den sein Block nicht abdeckt.", "Scoring from an angle his block doesn't cover."],
      fr: [
        [0, 0.6, AA(92, 84), AB()],
        [1, 0.5, AA(94, 104, -20), AB()],
        [2, 0.25, AA(94, 104, -20, { st: "s" }), AB()],
        [2, 0.5, AA(94, 104, -20, { st: "s", kk: { l: "r", e: 1 } }), AB(150, 84, 176)],
        [2, 0.45, AA(94, 104, -20), AB(150, 84, 168)],
      ],
    },
    {
      id: "tslide",
      sp: "t",
      lvl: 0,
      kid: 1,
      nm: ["Heranrutschen mit Schiebetritt", "Slide in with the push kick"],
      parts: ["stepf", "mireo"],
      how: [
        [
          "Kampfstellung, er steht etwas zu weit weg.",
          "Der hintere Fuß rutscht nah an den vorderen heran – der Oberkörper bleibt ruhig, damit er es nicht sieht.",
          "Sofort schiebt das vordere Bein den Tritt zum Rumpf, danach zurück in die Kampfstellung.",
        ],
        [
          "Fighting stance, he is a little too far away.",
          "The rear foot slides up close to the lead foot – the upper body stays calm so he doesn't see it.",
          "At once the lead leg pushes the kick to the body, then back into your fighting stance.",
        ],
      ],
      err: ["Mit dem Oberkörper nach vorn kippen – das verrät den Angriff.", "Tipping forward with the upper body – it gives the attack away."],
      gain: ["Distanz überbrücken, ohne dass er es kommen sieht.", "Closing the distance without him seeing it coming."],
      fr: [
        [0, 0.6, AA(84, 84), AB()],
        [1, 0.45, AA(92, 84, 0, { rf: [88, 86] }), AB()],
        [2, 0.5, AA(96, 84, 0, { rf: [90, 86], kk: { l: "l", e: 1 } }), AB()],
        [2, 0.45, AA(92, 84), AB()],
        [0, 0.5, AA(84, 84), AB()],
      ],
    },
  ];
  const ANG_BY = Object.fromEntries(ANG.map((p) => [p.id, p]));
  const angKnown = (id) => typeof id === "string" && !!ANG_BY[id];
  const angLg = () => (S.profile.lang === "de" ? 0 : 1);
  const angName = (id) => (ANG_BY[id] ? ANG_BY[id].nm[angLg()] : "");
  /* which patterns fit: sport, level, children, limits and – for the techniques in them – the discipline */
  function angPool(sp) {
    const lvl = techniqueLevel() || 0,
      kid = ageGroup() === "kids",
      lim = S.profile.limits || [],
      ka = lim.includes("knee") || lim.includes("ankle"),
      kb = sp === "k" ? kbAllowed() : null,
      M = sp === "t" ? tkm() : null,
      ctx = sp === "t" ? tkdCtx() : null;
    return ANG.filter((p) => {
      if (sp === "t" ? p.sp !== "t" : p.sp === "t" || (p.sp === "k" && sp !== "k")) return false;
      if (p.lvl > lvl || (kid && !p.kid) || (p.rot && ka) || (p.lim && p.lim.some((l) => lim.includes(l)))) return false;
      // (Teil 113) a pattern of a goal only while that goal shapes the unit
      if (p.goal && sfBuild !== p.goal) return false;
      const techs = p.parts.filter((x) => x[0] !== "@").map((x) => x.split(":")[0]);
      if (sp === "t") return techs.every((x) => M.TECH[x] && M.allowed(x, ctx));
      if (kb) return techs.every((x) => kb.has(x));
      return true;
    });
  }
  /* the least used pattern of the last units (ties: random), not twice in one unit */
  function angPick(pool, used) {
    const cnt = {};
    for (const s of Object.values(S.sessions || {}))
      for (const b of (s && s.blocks) || []) for (const it of (b && b.items) || []) if (it && it.ang) cnt[it.ang] = (cnt[it.ang] || 0) + 1;
    // (Teil 105) head movement and range management prefer their patterns
    const pref = sfBuild && SF_BY[sfBuild] && SF_BY[sfBuild].ang ? pool.filter((p) => SF_BY[sfBuild].ang.includes(p.id)) : [],
      pool1 = pref.length ? pref : pool,
      fresh = pool1.filter((p) => !used.has(p.id)),
      list = fresh.length ? fresh : pool1,
      min = Math.min(...list.map((p) => cnt[p.id] || 0)),
      p = rnd(list.filter((q) => (cnt[q.id] || 0) === min));
    used.add(p.id);
    return p.id;
  }
  /* boxing and taekwondo: footwork rounds carry the patterns – with one footwork round it becomes the angle round, with
     several every second one (the first stays plain footwork) */
  function angFromFoot(kinds, sp) {
    const pool = angPool(sp),
      idx = kinds.map((k, i) => (k === "foot" ? i : -1)).filter((i) => i >= 0);
    if (!pool.length || !idx.length) return kinds;
    idx.forEach((i, j) => {
      if (idx.length === 1 || j % 2 === 1) kinds[i] = "angle";
    });
    return kinds;
  }
  /* kickboxing technique units from 5 rounds: one solo round late in the unit becomes the angle round (not the
     easy start, not the fixed range or defence round) */
  function angSlot(kinds, cover, easy) {
    if (!angPool("k").length) return -1;
    const n = kinds.length,
      from = Math.min(Math.max(1, easy), n - 1);
    // (solo rounds only – with a partner every partner round stays a partner drill)
    for (let i = n - 1; i >= from; i--) if (["shadow", "bag"].includes(kinds[i]) && i !== cover.def && i !== cover.dist) return i;
    return -1;
  }
  /* ---- display: the pattern as chips (what he does in italics, steps dashed, techniques as usual) ---- */
  function angChips(p) {
    const lg = angLg();
    return p.parts
      .map((x) => {
        if (x[0] === "@") return `<span class="st">${esc(ANG_ST[x.slice(1)][lg])}</span>`;
        const [id, sd] = x.split(":");
        return techChip(id, sd || (p.sp === "t" ? oneSide(id) : SIDED.has(id) ? FIXED[id] || DEF[id] : null));
      })
      .join('<b class="arr">›</b>');
  }
  function angHtml(it) {
    const p = ANG_BY[it.ang];
    if (!p) return "";
    const lg = angLg();
    return `<div class="combo angc" data-ang="${esc(p.id)}" role="button" tabindex="0" aria-label="${esc("Animation: " + p.nm[lg])}"><span class="angn">${esc(p.nm[lg])}</span>${p.opp ? `<span class="dfn">${esc(ANG_OPP[p.opp][lg])}</span>` : ""}${angChips(p)}</div>`;
  }
  // the round text: what the round is about, with a partner how he helps
  function angDesc(it, lg) {
    const L = lg === 0;
    return (
      (L
        ? "Das Muster erst langsam einschleifen, dann mit Tempo – nach jedem Durchgang zurück in die Kampfstellung. Antippen zeigt den Ablauf von oben."
        : "Groove the pattern slowly first, then with pace – back into your stance after every go. Tap it to see it from above.") +
      (it.pt
        ? L
          ? " Mit Partner: er deutet den Angriff an bzw. bewegt sich, du machst das Muster; nach der Hälfte tauschen."
          : " With a partner: he hints at the attack or moves, you do the pattern; swap halfway."
        : "")
    );
  }
  /* ---- the sheet: animation from above, the steps (the one shown is marked), mistake, what it brings ---- */
  function angSheetHtml(id) {
    const p = ANG_BY[id];
    if (!p) return "";
    const lg = angLg(),
      L = lg === 0;
    return `<div class="angbox"><svg class="sketch angsk" viewBox="34 30 172 112" data-ang="${esc(p.id)}" role="img" aria-label="${esc(p.nm[lg])}"><g class="fa"></g><g class="fm">${angLayer(angAt(p, 0), p.sp !== "t")}</g></svg><span class="sub">${
      L
        ? "Von oben: du hell, der Gegner grau. Gestrichelt seine Angriffslinie, die hellen Abdrücke sind deine Schritte."
        : "From above: you light, the opponent grey. Dashed his line of attack, the light prints are your steps."
    }</span><div class="combo">${p.opp ? `<span class="dfn">${esc(ANG_OPP[p.opp][lg])}</span>` : ""}${angChips(p)}</div><div class="lab">${L ? "Ablauf" : "Steps"}</div><ol class="cues angcues">${p.how[lg].map((c) => `<li>${esc(c)}</li>`).join("")}</ol><dl class="cbterms angterms"><dt>${L ? "Typischer Fehler" : "Typical mistake"}</dt><dd>${esc(p.err[lg])}</dd><dt>${L ? "Bringt" : "Brings"}</dt><dd>${esc(p.gain[lg])}</dd></dl></div>`;
  }
  // (Teil 111) Enter or space on a combination or a pattern opens it like a tap
  if (typeof document !== "undefined" && document.addEventListener)
    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      const el = ev.target && ev.target.closest && ev.target.closest(".combo[data-ang],.combo[data-cb]");
      if (!el || el !== ev.target) return;
      ev.preventDefault();
      el.click();
    });
  if (typeof document !== "undefined" && document.addEventListener)
    document.addEventListener("click", (ev) => {
      const el = ev.target && ev.target.closest && ev.target.closest(".combo[data-ang]");
      if (!el || !ANG_BY[el.dataset.ang]) return;
      openSheet({ kind: "show", title: angName(el.dataset.ang), html: angSheetHtml(el.dataset.ang) });
    });
  /* ---- the animation (one motion loop, 19b-motion.js) ---- */
  const angR = (f, v) => {
    const a = (f * Math.PI) / 180;
    return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
  };
  const angAdd = (a, b) => [a[0] + b[0], a[1] + b[1]];
  // the feet of a stance: left foot forward ("o") – the lead foot on the left side of the facing
  const angFeet = (s) => {
    const k = s.st === "s" ? -1 : 1;
    return { lf: angAdd([s.x, s.y], angR(s.f, [18, -8 * k])), rf: angAdd([s.x, s.y], angR(s.f, [-16, 9 * k])) };
  };
  /* resolves the frames once: pivots turn round the planted lead foot, the feet of every state are set */
  function angFrames(p) {
    if (p._fr) return p._fr;
    let prevA = null;
    // the scene a little wider than the figures (from above the fighters stand further apart than they are broad)
    const W = (o) => {
      const q = { ...o };
      if (q.x != null) (q.x = 120 + (q.x - 120) * 1.15), (q.y = 84 + (q.y - 84) * 1.15);
      for (const k of ["lf", "rf"]) if (q[k]) q[k] = [120 + (q[k][0] - 120) * 1.15, 84 + (q[k][1] - 84) * 1.15];
      return q;
    };
    p._fr = p.fr.map(([s, d, a0, b0]) => {
      const a = W(a0),
        b = W(b0);
      let A;
      if (a.pivot != null) {
        const base = prevA && prevA.base ? prevA.base : prevA,
          lf = base.lf,
          rel = angR(a.pivot, [base.x - lf[0], base.y - lf[1]]),
          x = lf[0] + rel[0],
          y = lf[1] + rel[1],
          f = base.f + a.pivot + (a.turn || 0);
        A = { ...a, x, y, f, st: base.st, lf, rf: angAdd([x, y], angR(base.f + a.pivot, [-16, 9])), base };
        delete A.pivot;
      } else {
        A = { ...a };
        const ft = angFeet(A);
        A.lf = A.lf || ft.lf;
        A.rf = A.rf || ft.rf;
      }
      const B = { ...b, ...angFeet(b) };
      prevA = A;
      return { s, d, a: A, b: B };
    });
    return p._fr;
  }
  const ANG_HOLD = 0.3,
    ANG_END = 0.9;
  const angLen = (F) => F.reduce((t, f) => t + f.d + ANG_HOLD, 0) + ANG_END;
  const angLerp = (a, b, u) => {
    const o = { ...b },
      L = (x, y) => (x == null ? (y == null ? 0 : y * u) : y == null ? x * (1 - u) : x + (y - x) * u),
      P = (x, y) => [L(x[0], y[0]), L(x[1], y[1])];
    for (const k of ["x", "y", "f", "low", "lh", "rh", "lk", "rk", "ru", "hop", "pr"]) o[k] = L(a[k], b[k]);
    o.lean = P(a.lean || [0, 0], b.lean || [0, 0]);
    o.lf = P(a.lf, b.lf);
    o.rf = P(a.rf, b.rf);
    const ka = a.kk || null,
      kb = b.kk || null;
    if (ka || kb) o.kk = { l: (kb || ka).l, e: L(ka ? ka.e : 0, kb ? kb.e : 0) };
    // a stance change is shown when the feet arrive
    o.st = u < 0.5 ? a.st : b.st;
    return o;
  };
  /* the state at time t: moving into a frame, holding it; at the end a short hold, then from the start */
  function angAt(p, sec) {
    const F = angFrames(p),
      T = angLen(F);
    let t = sec % T;
    const ease = (u) => u * u * (3 - 2 * u);
    for (let i = 0; i < F.length; i++) {
      const prev = F[i - 1] || F[0];
      if (t < F[i].d) {
        const u = ease(i ? t / F[i].d : 1);
        return { a: angLerp(prev.a, F[i].a, u), b: angLerp(prev.b, F[i].b, u), s: F[i].s, trail: F.slice(0, i).map((f) => f.a) };
      }
      t -= F[i].d;
      if (t < ANG_HOLD) return { a: F[i].a, b: F[i].b, s: F[i].s, trail: F.slice(0, i + 1).map((f) => f.a) };
      t -= ANG_HOLD;
    }
    const l = F[F.length - 1];
    return { a: l.a, b: l.b, s: l.s, trail: F.map((f) => f.a) };
  }
  const n1 = (v) => v.toFixed(1);
  // the line of his attack (dashed) – from the side an angle can't be seen, from above you see leaving it
  const angStatic = () => `<line x1="20" y1="84" x2="220" y2="84" stroke="#4a505b" stroke-width="1.6" stroke-dasharray="5 6"/>`;
  const ANG_PAL = {
    a: { body: SK.W, head: "#d9d4cc", foot: "#cfc9c0", arm: "#e6e1d9", gl: SK.BAND },
    b: { body: SD_PAL.near, head: SD_PAL.far, foot: "#77736d", arm: "#8f8a83", gl: "#7a4a4e" },
  };
  /* one figure from above, outlined so the arms stay clear against the other figure */
  function angFig(s, pal, gloves, nose) {
    const k = s.st === "s" ? -1 : 1,
      sc = 1 - 0.2 * (s.low || 0),
      hop = s.hop || 0,
      c = angAdd([s.x, s.y], angR(s.f, s.lean || [0, 0])),
      O = (v) => angAdd(c, angR(s.f, v)),
      BG = SK.BG;
    let h = "";
    const foot = (p, dim) =>
      `<ellipse cx="${n1(p[0])}" cy="${n1(p[1])}" rx="${n1(6 - hop)}" ry="${n1(3.4 - hop * 0.5)}" transform="rotate(${n1(s.f)} ${n1(p[0])} ${n1(p[1])})" fill="${pal.foot}" stroke="${BG}" stroke-width="1.6"${dim ? ' opacity=".55"' : ""}/>`;
    // the kicking leg leaves the floor: a thick leg from the hip towards the target
    const kk = s.kk && s.kk.e > 0.05 ? s.kk : null;
    const kFoot = kk ? (kk.l === "r" ? s.rf : s.lf) : null;
    h += foot(s.lf, kk && kk.l === "l") + foot(s.rf, kk && kk.l === "r");
    if (kk) {
      // Teil 152: a side kick (sd ±1: to the right/left of the body) and a back kick (b) – the Tul use them
      const tgt = kk.sd ? O([4, 44 * kk.sd]) : kk.b ? O([-46, 0]) : O([46, kk.l === "r" ? -6 * k : 2 * k]),
        p = [kFoot[0] + (tgt[0] - kFoot[0]) * kk.e, kFoot[1] + (tgt[1] - kFoot[1]) * kk.e];
      h += `<line x1="${n1(c[0])}" y1="${n1(c[1])}" x2="${n1(p[0])}" y2="${n1(p[1])}" stroke="${BG}" stroke-width="10" stroke-linecap="round"/><line x1="${n1(c[0])}" y1="${n1(c[1])}" x2="${n1(p[0])}" y2="${n1(p[1])}" stroke="${pal.foot}" stroke-width="6" stroke-linecap="round"/>`;
      if (kk.e > 0.9 && nose) h += `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="6" fill="none" stroke="${SK.BRASS}" stroke-width="2.5"/>`;
    }
    // hands: guard, straight punches, hooks (an arc from the side), uppercut (short, from below)
    const lg = s.lk > 0.01 ? [13 + 24 * s.lk, k * (-5 - 14 * Math.sin(Math.PI * s.lk) + 5 * s.lk)] : [13 + 37 * (s.lh || 0), k * (-5 + 4 * (s.lh || 0))],
      rgBase = s.rk > 0.01 ? [10 + 26 * s.rk, k * (5 + 14 * Math.sin(Math.PI * s.rk) - 5 * s.rk)] : [10 + 40 * (s.rh || 0), k * (5 - 5 * (s.rh || 0))],
      rg0 = s.ru ? [rgBase[0] + 18 * s.ru, rgBase[1] - 4 * k * s.ru] : rgBase,
      // the parry: the rear hand a little forward and towards the middle, it steers his jab aside
      rg = s.pr ? [rg0[0] + 8 * s.pr, rg0[1] - 9 * k * s.pr] : rg0,
      ls = O([3 * sc, -10.5 * k * sc]),
      rs = O([-3 * sc, 10.5 * k * sc]),
      lgP = O(lg),
      rgP = O(rg),
      arm = (a, b) => `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="${BG}" stroke-width="7" stroke-linecap="round"/><line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="${pal.arm}" stroke-width="3.6" stroke-linecap="round"/>`;
    h += arm(ls, lgP) + arm(rs, rgP);
    h += `<ellipse cx="${n1(c[0])}" cy="${n1(c[1])}" rx="${n1(13 * sc)}" ry="${n1(6.5 * sc)}" transform="rotate(${n1(s.f + 90 + 25 * k)} ${n1(c[0])} ${n1(c[1])})" fill="${pal.body}" stroke="${BG}" stroke-width="2.6"/>`;
    const hd = O([2, 0]);
    h += `<circle cx="${n1(hd[0])}" cy="${n1(hd[1])}" r="${n1(6 * sc)}" fill="${pal.head}" stroke="${BG}" stroke-width="2"/>`;
    if (nose) {
      const nz = O([11 * sc, 0]);
      h += `<line x1="${n1(hd[0])}" y1="${n1(hd[1])}" x2="${n1(nz[0])}" y2="${n1(nz[1])}" stroke="${SK.BRASS}" stroke-width="2.4" stroke-linecap="round"/>`;
    }
    const glove = (p, hit) =>
      `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${gloves ? 4.2 : 3.2}" fill="${gloves ? pal.gl : pal.head}" stroke="${BG}" stroke-width="1.8"/>${hit ? `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="7.5" fill="none" stroke="${SK.BRASS}" stroke-width="2.2"/>` : ""}`;
    // (the ring marks your hits only – his attacks miss or are answered)
    h += glove(lgP, nose && ((s.lh || 0) > 0.9 || (s.lk || 0) > 0.9)) + glove(rgP, nose && ((s.rh || 0) > 0.9 || (s.rk || 0) > 0.9 || (s.ru || 0) > 0.9));
    return h;
  }
  function angLayer(r, gloves = true) {
    // (the line is drawn with the moving layer – the still layer is hidden while it moves)
    let h = angStatic();
    // your steps: the feet of every position so far, faint
    for (const t of r.trail || [])
      for (const p of [t.lf, t.rf]) h += `<ellipse cx="${n1(p[0])}" cy="${n1(p[1])}" rx="5" ry="3" transform="rotate(${n1(t.f)} ${n1(p[0])} ${n1(p[1])})" fill="${SK.W}" opacity=".16"/>`;
    return h + angFig(r.b, ANG_PAL.b, gloves, false) + angFig(r.a, ANG_PAL.a, gloves, true);
  }
  function angDraw(el, now) {
    if (el.getClientRects && !el.getClientRects().length) return;
    const p = ANG_BY[el.dataset.ang],
      g = el.querySelector(".fm");
    if (!p || !g) return;
    const r = angAt(p, now / 1000);
    g.innerHTML = angLayer(r, p.sp !== "t");
    if (!el.classList.contains("live")) el.classList.add("live");
    const box = el.closest && el.closest(".angbox"),
      lis = box ? box.querySelectorAll("ol.angcues li") : [];
    lis.forEach((li, i) => li.classList.toggle("now", i === r.s));
  }
