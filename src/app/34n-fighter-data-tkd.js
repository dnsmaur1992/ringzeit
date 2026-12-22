  /* ============ Teil 136: fighter details – taekwondo WT and the ITF competition profile ============ */
  /* in our own words after the concept document „Fighter-Erweiterung“ (22.12.2026; sources there). WT: fist only to the
     trunk, head only with the foot, no holding; clinch scoring and grabbing are left out. Ulugbek Rashitov, Hadi Saei and
     Cheick Sallah Cissé left the finder (Betreiber 22.12.2026: „raus mit denen“ – no reliable analysis of their style). */
  Object.assign(FD, {
    "Steven López": {
      st: ["Kontrollierter Taktiker, der auf die Gelegenheit wartet. Meister des Cut-Kicks, mit dem er Angriffe schon mit dem Vorderbein stoppt; sein Rückwärtstritt kam selten, aber vorbereitet und im richtigen Moment.", "A controlled tactician who waits for his chance. A master of the cut kick that stops attacks with the lead leg; his back kick came rarely, but set up and at the right moment."],
      w: [["Den Angriff schon im Ansatz mit dem Vorderbein stoppen.", "Stop the attack as it starts with the lead leg."], ["Die große Technik vorbereiten, nicht erzwingen.", "Set up the big technique, don't force it."], ["Distanz beherrschen – schnelle Tritte aus dem Vorderbein.", "Own the distance – fast kicks off the lead leg."]],
      dr: [
        { n: ["Cut-Kick-Stopp", "Cut kick stop"], s: ["Auf „kommt“ Cut-Kick, dann eigener Tritt.", "On “coming” a cut kick, then your own kick."], p: ["B setzt zum Halbkreistritt an, A hebt das Vorderbein und stoppt mit der Sohle am Bauchpolster, dann eigener Tritt.", "B starts a roundhouse kick, A lifts the lead leg and stops him with the sole on the belly pad, then his own kick."], pc: 1 },
        { n: ["Der richtige Moment", "The right moment"], s: ["Dreimal gleich angreifen (gedacht), beim dritten Mal Rückwärtstritt als Konter.", "Picture the same attack three times, on the third the back kick as a counter."], p: ["B greift dreimal gleich an, beim dritten Mal kontert A mit dem Rückwärtstritt auf die Klatsche – kontrolliert.", "B attacks the same way three times, on the third A counters with the back kick on the paddle – controlled."], pc: 1, adv: 1, r: 1 },
      ],
      tp: [["Stopp ihn im Ansatz.", "Stop him as he starts."], ["Bereite die große Technik vor.", "Set up the big technique."], ["Distanz ist alles.", "Distance is everything."]],
    },
    "Aaron Cook": {
      st: ["Bekannt für Drehtechniken und Siege damit. Er lockte aggressive Gegner, indem er zurückging, brachte die Füße in Position und drehte dann; beide Beine und beide Seiten übte er unzählige Male.", "Known for spinning techniques and wins with them. He drew aggressive opponents by backing off, set his feet and then spun; he drilled both legs and both sides countless times."],
      w: [["Fußstellung, Distanz, Bein, Körperwinkel, Balance – in dieser Reihenfolge.", "Foot position, distance, leg, body angle, balance – in that order."], ["Den Gegner kommen lassen – er läuft in den Drehtritt.", "Let him come – he runs into the spinning kick."], ["Erst gehen, dann laufen: in Stufen lernen.", "Walk before you run: learn in stages."]],
      dr: [
        { n: ["Drehtritt in Stufen", "Spinning kick in stages"], s: ["Stufe 1 nur Fußstellung und Drehung, Stufe 2 mit Tritt in die Luft, Stufe 3 an die Klatsche – beide Seiten.", "Stage 1 only foot position and turn, stage 2 with a kick into the air, stage 3 on the paddle – both sides."], r: 1 },
        { n: ["Locken und drehen", "Draw and spin"], s: ["Zwei Schritte zurück, Füße setzen, Rückwärtstritt.", "Two steps back, set the feet, back kick."], p: ["B geht aggressiv vor, A weicht zwei Schritte zurück, setzt die Füße und dreht mit dem Rückwärtstritt aufs Bauchpolster.", "B comes forward aggressively, A backs off two steps, sets his feet and spins with the back kick onto the belly pad."], pc: 1, adv: 1, r: 1 },
      ],
      tp: [["Erst die Füße, dann die Drehung.", "Feet first, then the spin."], ["Lass ihn kommen.", "Let him come."], ["Beide Seiten üben.", "Train both sides."]],
    },
    "Zhao Shuai": {
      st: ["Groß gewachsen und offensiv: Er hält mit Push-Kick und Vorderbein-Tritten die Distanz, die selteneren Hinterbein-Tritte kommen plötzlich und treffen besser. Konter nutzte er kaum – eine Lehre für das eigene Training.", "Tall and offensive: he keeps the distance with push kicks and lead-leg kicks, the rarer rear-leg kicks come suddenly and land better. He hardly used counters – a lesson for your own training."],
      w: [["Das Vorderbein hält die Distanz.", "The lead leg keeps the distance."], ["Das Hinterbein überrascht – wenn der Gegner nachlässt.", "The rear leg surprises – when he lets up."], ["Auch kontern üben, nicht nur angreifen.", "Train counters too, not only attacks."]],
      dr: [
        { n: ["Distanz mit dem Vorderbein", "Distance with the lead leg"], s: ["Auf „kommt“ Push-Kick oder Vorderbein-Tritt.", "On “coming” a push kick or lead-leg kick."], p: ["B versucht hereinzukommen, A stoppt mit Push-Kick oder Vorderbein-Tritt aufs Bauchpolster.", "B tries to come in, A stops him with a push kick or lead-leg kick on the belly pad."], pc: 1 },
        { n: ["Plötzlich hinten", "Suddenly rear"], s: ["Vorn, vorn, vorn – dann unangekündigt das Hinterbein.", "Lead, lead, lead – then the rear leg unannounced."], p: ["Nach drei Vorderbein-Aktionen kommt unangekündigt das Hinterbein auf die Klatsche.", "After three lead-leg actions the rear leg hits the paddle unannounced."] },
      ],
      tp: [["Vorne die Distanz, hinten die Überraschung.", "Lead for distance, rear for surprise."], ["Nicht nur angreifen – auch kontern.", "Don't just attack – counter too."], ["Groß sein heißt: die Distanz gehört dir.", "Being tall means: the distance is yours."]],
    },
    "Lee Dae-hoon": {
      st: ["Fast eine Trittmaschine: beidseitig, sehr beweglich und unermüdlich, mit hohen Halbkreistritten und dem gesprungenen Rückwärtstritt.", "Almost a kicking machine: two-sided, very flexible and tireless, with high roundhouse kicks and the jumping back kick."],
      w: [["Beide Beine gleich stark.", "Both legs equally strong."], ["Beweglichkeit für hohe Tritte.", "Flexibility for high kicks."], ["Tempo über alle Runden.", "Pace over all rounds."]],
      dr: [
        { n: ["Beidseitig", "Both sides"], s: ["Jede Kombi erst links, dann rechts.", "Every combo left first, then right."], b: ["Jede Kombi erst links, dann rechts.", "Every combo left first, then right."] },
        { n: ["Trittmaschine", "Kicking machine"], s: ["20 s Halbkreistritte im Wechsel, 10 s Pause.", "20 s of alternating roundhouse kicks, 10 s rest."], p: ["20 s Halbkreistritte im Wechsel auf zwei Klatschen, 10 s Pause.", "20 s of alternating roundhouse kicks on two paddles, 10 s rest."] },
      ],
      tp: [["Beide Seiten.", "Both sides."], ["Hoch braucht Beweglichkeit.", "High needs flexibility."], ["Tempo halten.", "Hold the pace."]],
    },
    "Kim Tae-hun": {
      st: ["Seine Spezialität ist ein Kopftritt, der gerade hochkommt und erst im letzten Moment eindreht – er startet unter der Deckung und ist schwer zu sehen. Er drückt gern und geht dann auf den Kopf; gezielte Beinkraft hält ihn im Nahkampf auf der Matte.", "His speciality is a head kick that comes straight up and turns over only at the last moment – it starts under the guard and is hard to see. He likes to press and then go for the head; targeted leg strength keeps him on the mat up close."],
      w: [["Kopftritt kurz und stark: erst gerade hoch, dann eindrehen.", "Head kick short and strong: straight up first, then turn over."], ["Erst drücken, dann hoch.", "Press first, then high."], ["Beinkraft für den Nahkampf.", "Leg strength for close range."]],
      dr: [
        { n: ["Unsichtbarer Kopftritt", "Invisible head kick"], s: ["Knie gerade hoch wie zum Fronttritt, erst kurz vor dem Ziel eindrehen – langsam, dann zügig.", "Knee straight up as for a front kick, turn over just before the target – slowly, then briskly."], p: ["B hält die Klatsche auf Kopfhöhe hinter der eigenen Deckung; A hebt das Knie gerade und dreht erst kurz vor dem Ziel ein.", "B holds the paddle at head height behind his own guard; A lifts the knee straight and turns over just before the target."] },
        { n: ["Nicht wegschieben lassen", "Don't get pushed off"], s: ["Kniebeugen und Ausfallschritte, danach Kopftritt aus der Auslage.", "Squats and lunges, then a head kick from your stance."], p: ["Brust an Brust ohne Greifen drücken beide 10 s; danach Kopftritt aus der Trennung. Nur gleich groß und schwer.", "Chest to chest without grabbing both push for 10 s; then a head kick from the break. Only equal size and weight."], pc: 1 },
      ],
      tp: [["Gerade hoch – spät eindrehen.", "Straight up – turn over late."], ["Erst drücken, dann hoch.", "Press first, then high."], ["Starke Beine.", "Strong legs."]],
    },
    "Jade Jones": {
      st: ["„The Headhunter“: sehr aggressiv und offensiv, kämpft um die Mitte. Klein für ihre Klasse, aber schnell, mit sehr gutem Push-Kick und einem entscheidenden Vorderbein-Kopftritt.", "“The Headhunter”: very aggressive and offensive, fights for the centre. Small for her class but fast, with a very good push kick and a decisive lead-leg head kick."],
      w: [["Die Mitte nehmen.", "Take the centre."], ["Mit Push-Kick und Seitentritt die Distanz öffnen, dann hoch.", "Open the distance with push kick and side kick, then go high."], ["Treffer wiederholen, solange er wirkt.", "Repeat a hit as long as it works."]],
      dr: [
        { n: ["Kampf um die Mitte", "Fight for the centre"], s: ["Vom Rand mit Push-Kicks zur Mitte, dort Kopftritt.", "From the edge to the centre with push kicks, head kick there."], p: ["Beide starten am Rand; A erobert mit Push-Kicks aufs Bauchpolster die Mitte und setzt von dort den Kopftritt auf die Klatsche.", "Both start at the edge; A takes the centre with push kicks on the belly pad and lands the head kick on the paddle from there."], pc: 1 },
        { n: ["Vorderbein hoch", "Lead leg high"], s: ["Nur Vorderbein-Kopftritt, jedes Mal sofort zurück in die Auslage.", "Only the lead-leg head kick, back into your stance each time."], b: ["3 × 30 s nur Vorderbein-Kopftritt, sofort zurück in die Auslage.", "3 × 30 s only the lead-leg head kick, straight back into your stance."] },
      ],
      tp: [["Nimm die Mitte.", "Take the centre."], ["Vorne öffnen – dann hoch.", "Open with the lead – then high."], ["Was trifft, wiederholen.", "Repeat what lands."]],
    },
    "Bianca Walkden": {
      st: ["Schwergewicht mit überraschender Beweglichkeit: Nach dem Vorderbein-Angriff folgen Hinterbein oder Faust, zum Kopf wie zum Rumpf. Beidseitig und stark im Positionswechsel – man braucht nicht alle Tritte, um zu gewinnen.", "A heavyweight with surprising agility: after the lead-leg attack come the rear leg or the fist, to head and trunk. Two-sided and strong at changing position – you don't need every kick to win."],
      w: [["Der Vorderbein-Angriff öffnet – dann Hinterbein oder Faust.", "The lead-leg attack opens – then rear leg or fist."], ["Wenige Techniken, die sitzen.", "Few techniques that land."], ["Das Push-Spiel nutzen.", "Use the push game."]],
      dr: [
        { n: ["Vorne öffnet", "The lead opens"], s: ["Vorderbein-Angriff, dann auf Ansage Hinterbein oder Faust.", "Lead-leg attack, then rear leg or fist on the call."], p: ["A greift mit dem Vorderbein an; B zeigt danach die Klatsche fürs Hinterbein oder das Bauchpolster für die Faust.", "A attacks with the lead leg; B then shows the paddle for the rear leg or the belly pad for the fist."] },
        { n: ["Push-Spiel", "Push game"], s: ["Push-Kick, Push-Kick, Halbkreistritt.", "Push kick, push kick, roundhouse."], p: ["Abwechselnd Push-Kicks aufs Bauchpolster; wer die Mitte verliert, wechselt.", "Push kicks on the belly pad in turn; whoever loses the centre switches."], pc: 1 },
      ],
      tp: [["Vorne auf, hinten zu.", "Open with the lead, close with the rear."], ["Wenig, aber sicher.", "Little, but sure."], ["Beide Seiten.", "Both sides."]],
    },
    "Servet Tazegül": {
      st: ["Spektakulärer Angreifer: startet ohne Abtasten und bringt Drehtritte selbst aus sehr kurzer Distanz, dazu Fersentritt zum Kopf und schnelle Kick-Serien. Sein Stil ist riskant – er trifft viel, wird aber auch leichter getroffen.", "A spectacular attacker: starts without feeling out and throws spinning kicks even from very close range, plus a heel kick to the head and fast kick series. His style is risky – he lands a lot, but gets hit more easily too."],
      w: [["Von Beginn an angreifen.", "Attack from the start."], ["Drehtritte auch aus kurzer Distanz.", "Spinning kicks from close range too."], ["Nach dem Drehtritt sofort wieder Deckung.", "Guard up again right after the spinning kick."]],
      dr: [
        { n: ["Schneller Start", "Fast start"], s: ["Gong – sofort eine Kick-Serie.", "Bell – a kick series at once."], p: ["Auf das Startsignal hat A 3 s Zeit für die erste Kombi auf die Klatschen.", "On the start signal A has 3 s for the first combo on the paddles."] },
        { n: ["Drehen aus kurzer Distanz", "Spin from close range"], s: ["Nah stehen, Rückwärtstritt, sofort Deckung.", "Stand close, back kick, guard up at once."], p: ["B steht nah; A dreht mit dem Rückwärtstritt aufs Bauchpolster und geht sofort in Deckung.", "B stands close; A spins with the back kick onto the belly pad and covers up at once."], pc: 1, adv: 1, r: 1 },
      ],
      tp: [["Kein Abtasten – los.", "No feeling out – go."], ["Drehen geht auch nah.", "Spinning works close too."], ["Nach der Drehung: Deckung.", "After the spin: guard."]],
    },
    "Jaouad Achab": {
      st: ["Eine Mischung aus alter und neuer Schule, stark und explosiv: der Push-Kick genau im richtigen Moment, dazu Drehtritte, Kopftritte und gute Beinkontrolle.", "A mix of old and new school, strong and explosive: the push kick at exactly the right moment, plus spinning kicks, head kicks and good leg control."],
      w: [["Der Push-Kick kommt im richtigen Moment, nicht dauernd.", "The push kick comes at the right moment, not all the time."], ["Beinkontrolle – das Vorderbein ist Schild und Waffe.", "Leg control – the lead leg is shield and weapon."], ["Explosiv aus der Ruhe.", "Explosive out of calm."]],
      dr: [
        { n: ["Der richtige Moment", "The right moment"], s: ["Ruhig bewegen, auf „jetzt“ Push-Kick.", "Move calmly, on “now” a push kick."], p: ["B verlagert unregelmäßig das Gewicht nach vorn; nur dann kommt A's Push-Kick aufs Bauchpolster.", "B shifts his weight forward at irregular times; only then A's push kick hits the belly pad."], pc: 1 },
        { n: ["Beinkontrolle", "Leg control"], s: ["Vorderbein heben (blocken), sofort Hinterbein-Tritt.", "Lift the lead leg (block), at once a rear-leg kick."], p: ["B setzt zum Tritt an, A blockt mit dem Vorderbein und tritt sofort mit dem Hinterbein auf die Klatsche.", "B starts a kick, A blocks with the lead leg and kicks the paddle with the rear leg at once."] },
      ],
      tp: [["Push-Kick im richtigen Moment.", "Push kick at the right moment."], ["Das Vorderbein kontrolliert.", "The lead leg controls."], ["Explosiv aus der Ruhe.", "Explosive out of calm."]],
    },
    // the ITF competition profile: no name – a basic pattern from ITF sparring teaching material and the ITF scoring
    ITF: {
      st: ["Grundmuster für den ITF-Wettkampf: stabile Stellung, Kraft vom Boden, Fußarbeit in alle Richtungen, rein und raus. Fauststoß – auch zum Kopf –, Halbkreistritt mit Vorder- und Hinterbein, Seitentritt zu den freien Rippen, Rückwärtstritt als Konter; dazu Finten, Timing, Distanz.", "A basic pattern for ITF competition: a stable stance, power from the ground, footwork in every direction, in and out. Punches – also to the head –, roundhouse kicks with lead and rear leg, the side kick to the open ribs, the back kick as a counter; plus feints, timing, distance."],
      w: [["Hand und Fuß verbinden – der Fauststoß öffnet den Tritt und umgekehrt.", "Link hand and foot – the punch opens the kick and the other way round."], ["Kontrolliert treffen: harter Kontakt kostet Punkte.", "Hit with control: hard contact costs points."], ["Rein, treffen, raus – nicht stehen bleiben.", "In, hit, out – don't stand still."]],
      dr: [
        { n: ["Rein-raus mit Fauststoß", "In and out with the punch"], s: ["Gleitschritt rein, Fauststoß, sofort raus.", "Slide in, punch, out at once."], p: ["A gleitet rein, setzt den Fauststoß kontrolliert auf die Pratze und ist sofort wieder draußen.", "A slides in, lands the punch with control on the mitt and is out again at once."], pc: 1 },
        { n: ["Konter-Rückwärtstritt", "Counter back kick"], s: ["Auf „kommt“ Rückwärtstritt.", "On “coming” a back kick."], p: ["B greift mit einem Tritt an, A kontert mit dem Rückwärtstritt aufs Bauchpolster.", "B attacks with a kick, A counters with the back kick on the belly pad."], pc: 1, adv: 1, r: 1 },
      ],
      tp: [["Hand öffnet Fuß.", "Hand opens foot."], ["Kontrolle bringt Punkte.", "Control scores."], ["Rein, treffen, raus.", "In, hit, out."]],
    },
  });
