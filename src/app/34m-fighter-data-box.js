  /* ============ Teil 136: fighter details – boxing ============ */
  /* in our own words after the concept document „Fighter-Erweiterung“ (22.12.2026; sources there); holding, turning the
     back, hitting below the belt and leaning on the opponent are left out (DBV / World Boxing) */
  Object.assign(FD, {
    "Muhammad Ali": {
      st: ["Bewegungsboxer mit ständig kreisender Fußarbeit und schnellem Jab; im Kern Jab-Gerade oder Jab-Jab-Gerade, aber mit wechselndem Takt. Er stellte sich scheinbar in Reichweite, lockte so den Jab des Gegners und konterte mit der Geraden darüber – überraschend auch mit der Führhand-Rechten.", "A movement boxer with constantly circling footwork and a fast jab; at heart jab-straight or jab-jab-straight, but with a changing rhythm. He seemed to stand within reach, drew the opponent's jab and countered with the straight over it – surprising also with the lead right."],
      w: [["Den Takt verändern – gleiche Schläge, andere Pausen.", "Change the rhythm – the same punches, different pauses."], ["Den Angriff provozieren, dann kontern.", "Provoke the attack, then counter."], ["Nach hinten ausweichen und Platz für die Konter-Gerade lassen.", "Evade backwards and leave room for the counter straight."], ["In Bewegung bleiben – kreisen.", "Keep moving – circle."]],
      dr: [
        { n: ["Köder-Distanz", "Bait distance"], s: ["Auf „Jab kommt“ zurücklehnen, Gerade.", "On “jab coming” lean back, straight."], p: ["A steht knapp in B's Jab-Reichweite; jabbt B, lehnt A zurück und kontert mit der Geraden auf die Pratze – langsam.", "A stands just within B's jab range; when B jabs, A leans back and counters with the straight on the mitt – slowly."], pc: 1 },
        { n: ["Takt-Spiel", "Rhythm game"], s: ["Jab – Jab – Gerade mit immer anderen Pausen; der Rhythmus ist nie gleich.", "Jab – jab – straight with ever different pauses; the rhythm is never the same."], b: ["Jab – Jab – Gerade am Sack, jedes Mal ein anderer Takt.", "Jab – jab – straight on the bag, a different rhythm each time."] },
        { n: ["Sparring ohne Sieger", "Sparring without a winner"], s: ["Nach jedem gedachten Angriff ausweichen, dann genau ein Konter.", "After every imagined attack evade, then exactly one counter."], p: ["B greift locker an, A weicht nur aus und setzt danach einen einzigen Konter aufs Polster – niemand gewinnt die Runde.", "B attacks lightly, A only evades and then puts a single counter on the pad – nobody wins the round."], pc: 1 },
      ],
      tp: [["Gleiche Schläge, anderer Takt.", "Same punches, different rhythm."], ["Lock ihn – dann kontern.", "Draw him – then counter."], ["Füße immer in Bewegung.", "Feet always moving."]],
    },
    "Oleksandr Usyk": {
      st: ["Rechtsausleger, der Jab kommt mit der starken Hand. Ständige Finten und Pendelschritte, um Reaktionen zu lesen; er kreist außerhalb des gegnerischen Jabs, schlägt in Serien und verlässt nach dem Schlagen sofort die Linie.", "A southpaw whose jab comes with the strong hand. Constant feints and pendulum steps to read reactions; he circles outside the opponent's jab, punches in flurries and leaves the line at once after punching."],
      w: [["Finten, um zu lesen, wie der Gegner reagiert.", "Feint to read how he reacts."], ["Nach außen kreisen, weg von seiner starken Hand.", "Circle outside, away from his strong hand."], ["Nach dem Schlagen raus aus der Linie.", "After punching, off the line."], ["Führhand hoch – parieren statt getroffen werden.", "Lead hand up – parry instead of getting hit."]],
      dr: [
        { n: ["Pendel und Finte", "Pendulum and feint"], s: ["Pendelschritt vor und zurück; auf „Finte“ nur zucken, auf „echt“ die Gerade.", "Pendulum step in and out; on “feint” just twitch, on “real” the straight."], p: ["B reagiert auf Finten mit Deckung; A trifft die Pratze, wenn B zu früh reagiert.", "B reacts to feints with his guard; A hits the mitt when B reacts too early."] },
        { n: ["Kreisen und treffen", "Circle and hit"], s: ["Nach außen kreisen, Gerade, raus aus der Linie.", "Circle outside, straight, off the line."], p: ["A kreist nach außen um B's Führfuß, schlägt die Gerade auf die Pratze und verlässt die Linie.", "A circles outside B's lead foot, throws the straight on the mitt and leaves the line."] },
      ],
      tp: [["Finte – lies ihn.", "Feint – read him."], ["Nach dem Schlag raus aus der Linie.", "After the punch, off the line."], ["Die Füße gewinnen.", "The feet win."]],
    },
    "Wladimir Klitschko": {
      st: ["Ein sehr jablastiger Stil: Der harte Jab hält die Distanz und bereitet Haken oder Gerade vor, die Gerade kommt mal direkt, mal aus dem Rhythmus. Fußarbeit: rein, explodieren, raus – immer in Balance, mit Seitschritten.", "A very jab-heavy style: the hard jab keeps the distance and sets up hook or straight, the straight comes now direct, now off the rhythm. Footwork: in, explode, out – always balanced, with side steps."],
      w: [["Jab, Jab, Jab – er muss nicht treffen, um zu wirken.", "Jab, jab, jab – it doesn't have to land to work."], ["Rein, explodieren, raus – in Balance.", "In, explode, out – in balance."], ["Die Gerade erst, wenn der Jab die Kontrolle hat.", "The straight only once the jab is in control."]],
      dr: [
        { n: ["Jab-Wand", "Jab wall"], s: ["Jabs im Vorwärts- und Rückwärtsgehen, nach dem Jab ein halber Schritt zurück.", "Jabs going forward and backward, half a step back after the jab."], p: ["B geht vorwärts, A hält ihn nur mit dem Jab auf Distanz; bleibt B nach drei Jabs stehen, kommt die Gerade.", "B walks forward, A keeps him at range with the jab only; when B stops after three jabs, the straight comes."], pc: 1 },
        { n: ["Rein – explodieren – raus", "In – explode – out"], s: ["Schritt rein, Eins-Zwei, sofort Schritt raus.", "Step in, one-two, step out at once."], b: ["Schritt rein, Eins-Zwei, sofort raus – Wiederholungen zählen.", "Step in, one-two, out at once – count the reps."] },
      ],
      tp: [["Jab, Jab, Jab.", "Jab, jab, jab."], ["Rein, explodieren, raus.", "In, explode, out."], ["Bleib auf den Zehen.", "Stay on your toes."]],
    },
    "Lennox Lewis": {
      st: ["Boxer-Puncher mit Größe und Reichweite: Der Jab ist das Fundament, hinter ihm versteckt kommt die schwere Gerade. Wer die Distanz schließen will, trifft auf Jab, Gerade oder Uppercut.", "A boxer-puncher with height and reach: the jab is the foundation, the heavy straight comes hidden behind it. Whoever tries to close the distance runs into jab, straight or uppercut."],
      w: [["Der Jab schafft die Bedingungen für die Gerade.", "The jab sets up the straight."], ["Wer hereinkommt, bekommt den Uppercut.", "Whoever comes in gets the uppercut."], ["Geduld – das Tempo bestimmst du.", "Patience – you set the pace."]],
      dr: [
        { n: ["Der Uppercut wartet", "The uppercut waits"], s: ["Auf „kommt rein“ Uppercut, dann zur Seite.", "On “coming in” uppercut, then to the side."], p: ["B versucht mit gesenktem Kopf hereinzukommen (Pratze vor dem Kinn), A setzt den Uppercut auf die Pratze und geht zur Seite.", "B tries to come in with his head down (mitt in front of his chin), A lands the uppercut on the mitt and moves to the side."], pc: 1 },
        { n: ["Jab verdeckt die Gerade", "The jab hides the straight"], s: ["Jab auf Augenhöhe, die Gerade genau dahinter.", "Jab at eye level, the straight right behind it."], b: ["Jab auf Augenhöhe, Gerade dahinter – 3 × 10.", "Jab at eye level, straight behind it – 3 × 10."] },
      ],
      tp: [["Der Jab macht den Weg frei.", "The jab clears the way."], ["Kommt er rein – Uppercut.", "He comes in – uppercut."], ["Du bestimmst das Tempo.", "You set the pace."]],
    },
    "Tyson Fury": {
      st: ["Passt den Stil jedem Gegner an und zuckt ständig mit Kopf, Körper, Händen und Füßen, damit der Gegner zögert. Viele Jab-Varianten, oben und unten im Wechsel; er wechselt mühelos die Auslage und geht mit L-Schritten und Seitschritten aus der Linie.", "Adapts his style to every opponent and constantly twitches head, body, hands and feet to make the opponent hesitate. Many jab variations, high and low in turn; he switches stance with ease and leaves the line with L-steps and side steps."],
      w: [["Finten stören den Rhythmus des Gegners.", "Feints disturb his rhythm."], ["Den Jab variieren – Höhe, Takt, Hand.", "Vary the jab – height, rhythm, hand."], ["Nicht geradlinig zurückgehen, sondern seitlich raus.", "Don't back up in a straight line – step off to the side."]],
      dr: [
        { n: ["Zucken", "Twitch"], s: ["Auf „Finte“ zucken, auf „echt“ treffen.", "On “feint” twitch, on “real” hit."], p: ["A macht kleine Finten mit Kopf, Schulter, Hand oder Fuß; A trifft die Pratze erst, wenn B zu früh reagiert hat.", "A makes small feints with head, shoulder, hand or foot; A hits the mitt only after B has reacted too early."] },
        { n: ["L-Schritt raus", "L-step out"], s: ["Schritt zurück, Schritt zur Seite, Gerade.", "Step back, step to the side, straight."], p: ["B drängt geradeaus, A geht einen Schritt zurück und einen zur Seite und kontert mit der Geraden aufs Polster.", "B presses straight ahead, A steps back and to the side and counters with the straight on the pad."], pc: 1 },
        { n: ["In der anderen Auslage", "In the other stance"], s: ["Eine Runde in der anderen Auslage: nur Jab, Gerade und Haken, langsam und sauber.", "One round in the other stance: only jab, straight and hook, slow and clean."], p: ["Pratzenrunde in der anderen Auslage, nur einfache Schläge – B hält ruhig.", "A mitt round in the other stance, simple punches only – B holds steady."] },
      ],
      tp: [["Lass ihn zögern.", "Make him hesitate."], ["Der Jab hat viele Gesichter.", "The jab has many faces."], ["Nie geradeaus zurück.", "Never straight back."]],
    },
    "Dmitry Bivol": {
      st: ["Sowjetische Schule: hohe Deckung, starker Jab, ständige Fußarbeit mit Pendelschritt. Seine Kombis beginnen fast immer mit dem Jab und wechseln die Höhe zwischen Kopf und Körper; er schlägt mit lockerer Schulter und in Kombinationen.", "Soviet school: high guard, strong jab, constant footwork with the pendulum step. His combos almost always start with the jab and change height between head and body; he punches with loose shoulders and in combinations."],
      w: [["Jede Kombi beginnt mit dem Jab.", "Every combo starts with the jab."], ["Lockere Schultern, feste Fußgelenke.", "Loose shoulders, firm ankles."], ["Wer sich streckt, bekommt den Konter.", "Whoever overreaches gets the counter."]],
      dr: [
        { n: ["Pendelschritt", "Pendulum step"], s: ["Pendelschritt vor und zurück, auf Ansage Jab im Hineingehen; Arme locker.", "Pendulum step in and out, on the call a jab going in; arms loose."], p: ["B kommt nach vorn, A pendelt raus und mit dem Jab wieder rein.", "B comes forward, A pendulums out and back in with the jab."] },
        { n: ["Der Gegner streckt sich", "He overreaches"], s: ["Schritt zurück, sofort Jab-Gerade.", "Step back, at once jab-straight."], p: ["B schlägt eine weite Gerade, A weicht mit einem Schritt zurück aus und kontert sofort mit Jab-Gerade aufs Polster.", "B throws a long straight, A steps back out of it and counters at once with jab-straight on the pad."], pc: 1 },
        { n: ["Zurücktreten – Eins-Zwei", "Step back – one-two"], s: ["Kleiner Schritt zurück, sofort Jab-Gerade – auch beim Rausgehen treffen.", "A small step back, straight away jab-straight – land on the way out too."], b: ["Am Sack: Schritt zurück, Jab-Gerade, wieder rein.", "On the bag: step back, jab-straight, back in."] },
      ],
      tp: [["Erst der Jab.", "The jab first."], ["Schultern locker.", "Loose shoulders."], ["Lass ihn sich strecken.", "Let him overreach."]],
    },
    "Floyd Mayweather Jr.": {
      st: ["Defensivkünstler mit Schulterrolle: Die vordere Schulter schützt das Kinn, die hintere Hand fängt ab, danach kommt eine kurze Gerade oder ein Uppercut. Pull-Konter: zurücklehnen, dann die Gerade. Gegen stürmende Gegner der Check-Haken mit Drehung.", "A defensive artist with the shoulder roll: the lead shoulder protects the chin, the rear hand catches, then comes a short straight or an uppercut. Pull counter: lean back, then the straight. Against rushing opponents the check hook with a pivot."],
      w: [["Jede Abwehr endet mit einem Konter.", "Every defence ends with a counter."], ["Wer stürmt, bekommt den Check-Haken – danach aus der Linie drehen.", "Whoever rushes gets the check hook – then pivot off the line."], ["Nach dem eigenen Angriff sofort weg.", "After your own attack, gone at once."]],
      dr: [
        { n: ["Pull-Konter", "Pull counter"], s: ["Auf „Jab“ zurücklehnen, Gerade.", "On “jab” lean back, straight."], p: ["B jabbt langsam, A lehnt zurück (Gewicht aufs hintere Bein) und kontert mit der Geraden auf die Pratze – erst Präzision, dann Tempo.", "B jabs slowly, A leans back (weight on the rear leg) and counters with the straight on the mitt – precision first, then speed."], pc: 1 },
        { n: ["Check-Haken", "Check hook"], s: ["Haken, über den Vorderfuß aus der Linie drehen.", "Hook, pivot off the line over the lead foot."], p: ["B stürmt mit Pratzen vor, A setzt den Haken auf die Pratze und dreht über den Vorderfuß aus der Linie.", "B rushes in with mitts, A lands the hook on the mitt and pivots off the line over the lead foot."], pc: 1 },
      ],
      tp: [["Schulter hoch, Kinn runter.", "Shoulder up, chin down."], ["Jede Abwehr bekommt eine Antwort.", "Every defence gets an answer."], ["Treffen – und weg.", "Hit – and gone."]],
    },
    "Bernard Hopkins": {
      st: ["Denker im Ring: seitliche Stellung, rechte Hand am Kinn, Seitbewegung; er lässt den Gegner kommen und kontert. Er kann auch zuerst angreifen – mit der Führhand-Rechten von außerhalb der Distanz, gefolgt von Uppercut oder Haken. Finten mit Ebenenwechsel öffnen die Deckung.", "A thinker in the ring: side-on stance, right hand at the chin, lateral movement; he lets the opponent come and counters. He can also attack first – with the lead right from outside the distance, followed by uppercut or hook. Level-change feints open the guard."],
      w: [["Rechte Hand am Kinn – sie pariert und lädt zugleich.", "Right hand at the chin – it parries and loads at the same time."], ["Das Tempo bestimmen, einzelne saubere Treffer.", "Set the pace, single clean hits."], ["Die „sichere“ Distanz mit der Führhand-Rechten überwinden.", "Beat his “safe” distance with the lead right."]],
      dr: [
        { n: ["Die sichere Distanz", "The safe distance"], s: ["Aus der Distanz Schritt rein, Führhand-Rechte, Haken.", "From range step in, lead right, hook."], p: ["B steht knapp außerhalb der Jab-Distanz; A überbrückt mit Führhand-Rechte und Haken auf die Pratzen.", "B stands just outside jab range; A bridges it with lead right and hook on the mitts."] },
        { n: ["Rechte Hand am Kinn", "Right hand at the chin"], s: ["Jabs und Haken andeuten, parieren, erst nach dem dritten antworten.", "Picture jabs and hooks, parry, answer only after the third."], p: ["B schlägt langsam Jabs und Haken, A pariert mit der rechten Hand oder blockt den Haken und kontert erst nach dem dritten Schlag.", "B throws slow jabs and hooks, A parries with the right hand or blocks the hook and counters only after the third punch."], pc: 1 },
      ],
      tp: [["Rechte Hand ans Kinn.", "Right hand to the chin."], ["Du bestimmst das Tempo.", "You set the pace."], ["Tief antäuschen, oben treffen.", "Feint low, hit high."]],
    },
    "Terence Crawford": {
      st: ["Der natürlichste Auslagenwechsler seiner Zeit: Er liest den Gegner in einer Auslage und wechselt, um neue Konterwege zu öffnen. Als Rechtsausleger fast immer der Konter-Haken mit der Vorderhand, dazu Uppercuts nach dem Abrollen und der Check-Haken nach einem halben Schritt zurück.", "The most natural stance switcher of his time: he reads the opponent in one stance and switches to open new counter routes. As a southpaw almost always the counter hook with the lead hand, plus uppercuts after rolling and the check hook after half a step back."],
      w: [["Auslage wechseln, um ein Problem zu lösen – nicht zur Show.", "Switch stance to solve a problem – not for show."], ["Konter erst zum Kopf, dann zum Körper.", "Counter to the head first, then to the body."], ["Ein halber Schritt zurück schafft Platz für den Konter.", "Half a step back makes room for the counter."]],
      dr: [
        { n: ["Zwei Auslagen, ein Ziel", "Two stances, one goal"], s: ["Auf „Wechsel“ die Auslage tauschen, dann Konter-Haken.", "On “switch” change stance, then counter hook."], p: ["B schlägt Geraden; A kontert eine Runde in Normalauslage, eine in Rechtsauslage und wählt danach selbst.", "B throws straights; A counters one round orthodox, one southpaw, then chooses himself."], pc: 1 },
        { n: ["Abrollen und Uppercut", "Roll and uppercut"], s: ["Unter einem Haken abrollen, Uppercut.", "Roll under a hook, uppercut."], p: ["B schlägt langsam einen Haken, A rollt darunter durch und setzt den Uppercut auf die Pratze.", "B throws a slow hook, A rolls under it and lands the uppercut on the mitt."], pc: 1 },
        { n: ["Fangen und antworten", "Catch and answer"], s: ["Auf „Jab“ mit der hinteren Hand fangen, sofort den eigenen Jab zurück.", "On “jab” catch with the rear hand, your own jab straight back."], p: ["B schlägt einen leichten Jab, A fängt ihn mit der hinteren Hand und antwortet sofort mit dem Jab auf B's Pratze.", "B throws a light jab, A catches it with the rear hand and answers at once with the jab on B's mitt."], pc: 1 },
      ],
      tp: [["Wechsle mit Plan.", "Switch with a plan."], ["Erst Kopf, dann Körper.", "Head first, then body."], ["Halber Schritt zurück – Haken.", "Half a step back – hook."]],
    },
    "Pernell Whitaker": {
      st: ["Rechtsausleger, einer der besten Verteidiger der Geschichte: Fußarbeit auf langer und mittlerer Distanz, Slips nach außen gegen die Geraden und Abtauchen unter den Haken auf kurzer. Alles baut auf dem Jab auf – er jabbt, tritt zurück und lässt den nachkommenden Gegner in die Gerade laufen.", "A southpaw, one of the best defenders in history: footwork at long and middle range, slipping, ducking and rolling up close. Everything is built on the jab – he jabs, steps back and lets the following opponent walk into the straight."],
      w: [["Der Jab stellt die Distanz ein.", "The jab sets the distance."], ["Lass ihn kommen – er verstärkt deinen Treffer.", "Let him come – he adds to your hit."], ["Nach der Abwehr drehen, damit er neu ansetzen muss.", "Pivot after the defence so he has to reset."]],
      dr: [
        { n: ["Jab und Falle", "Jab and trap"], s: ["Jab, Schritt zurück, auf „kommt“ die Gerade.", "Jab, step back, on “coming” the straight."], p: ["A jabbt und tritt zurück; B folgt mit einem Schritt; A trifft mit der Geraden aufs Polster.", "A jabs and steps back; B follows with a step; A hits the pad with the straight."], pc: 1 },
        { n: ["Ausweichen und drehen", "Slip and pivot"], s: ["Slip nach außen, drehen, Haken.", "Slip outside, pivot, hook."], p: ["B jabbt langsam, A weicht nach außen aus, dreht über den Vorderfuß und setzt den Haken auf die Pratze.", "B jabs slowly, A slips outside, pivots over the lead foot and lands the hook on the mitt."], pc: 1 },
      ],
      tp: [["Der Jab stellt die Distanz.", "The jab sets the distance."], ["Lass ihn reinlaufen.", "Let him walk in."], ["Nach der Abwehr: drehen.", "After the defence: pivot."]],
    },
    "Vasyl Lomachenko": {
      st: ["Rechtsausleger mit außergewöhnlicher Fußarbeit: Er geht mit dem Jab vor, dreht 90 Grad über den Vorderfuß und steht neben dem Gegner. Dreht der Gegner nach, trifft er ihn in der Drehung. Schnelle Serien mit vier bis sechs Schlägen und ständige Finten.", "A southpaw with extraordinary footwork: he goes in with the jab, pivots 90 degrees over the lead foot and stands beside the opponent. If the opponent turns after him, he hits him in the turn. Fast flurries of four to six punches and constant feints."],
      w: [["Winkel vor Kraft – erst die Position, dann der Schlag.", "Angle before power – position first, then the punch."], ["Nach dem Angriff aus der Linie drehen.", "Pivot off the line after the attack."], ["Lange Serien, aber jeder Schlag mit Ziel.", "Long flurries, but every punch with a target."]],
      dr: [
        { n: ["Drehen und treffen", "Pivot and hit"], s: ["Jab, Drehung, Gerade – 3 × 8 je Richtung.", "Jab, pivot, straight – 3 × 8 each way."], p: ["A jabbt und dreht über den Vorderfuß neben B; dreht B nach, trifft A mit der Geraden auf die Pratze in diese Drehung.", "A jabs and pivots over the lead foot beside B; when B turns after him, A hits the mitt with the straight into that turn."] },
        { n: ["Serie und raus", "Flurry and out"], s: ["Fünf Schläge, dann Drehung raus.", "Five punches, then pivot out."], b: ["Fünf Schläge, dann Drehung weg vom Sack.", "Five punches, then pivot away from the bag."] },
      ],
      tp: [["Erst der Winkel.", "The angle first."], ["Dreh dich raus.", "Pivot out."], ["Viele Schläge – jeder mit Ziel.", "Many punches – each with a target."]],
    },
    "Shakur Stevenson": {
      st: ["Rechtsausleger mit breiter Stellung, kontrolliert die Distanz mit einem tastenden und einem harten Jab. Er lockt mit dem Jab den Konter des Gegners und trifft ihn dabei mit dem Haken; dazu die Gerade zum Bauch und der Check-Haken.", "A southpaw with a wide stance who controls the distance with a probing and a hard jab. He draws the opponent's counter with the jab and hits him with the hook as it comes; plus the straight to the body and the check hook."],
      w: [["Alles baut auf dem Jab auf – auch das Locken.", "Everything builds on the jab – the baiting too."], ["Treffen, wenn der Gegner zum Angriff ansetzt.", "Hit when he starts his attack."], ["Nicht in eine Schlacht ziehen lassen – Kontrolle behalten.", "Don't get drawn into a brawl – keep control."]],
      dr: [
        { n: ["Jab ins Wippen", "Jab into the bounce"], s: ["Auf „jetzt“ (unregelmäßig) sofort der Jab.", "On “now” (irregular) the jab at once."], p: ["B wippt vor und zurück, bevor er angreift; A trifft mit dem Jab auf die Pratze genau beim Vorwärtswippen.", "B bounces in and out before attacking; A hits the mitt with the jab exactly as B bounces forward."] },
        { n: ["Köder-Jab", "Bait jab"], s: ["Lockerer Jab, ausweichen, Haken.", "Loose jab, slip, hook."], p: ["A jabbt locker, B antwortet mit dem Jab; A trifft im gleichen Moment mit dem Haken auf die zweite Pratze.", "A jabs loosely, B answers with his jab; A hits the second mitt with the hook at the same moment."], pc: 1 },
      ],
      tp: [["Taste, dann triff.", "Probe, then hit."], ["Triff ihn, wenn er ansetzt.", "Hit him as he starts."], ["Kontrolle statt Schlacht.", "Control, not a brawl."]],
    },
      "Sugar Ray Leonard": {
      st: ["Extrem schnelle Hände und Füße, kämpft innen wie außen und stellt den Plan im Kampf um. Greift schnell an und ist ebenso schnell wieder draußen; bekannt für die sichtbar ausgeholte Rechte als Täuschung, nach der ein schneller linker Schlag kommt.", "Extremely fast hands and feet, fights inside and outside and changes his plan during the fight. He attacks fast and is out again just as fast; known for the visibly cocked right hand as a decoy, after which a fast left comes."],
      w: [["Rein – Serie – raus, bevor er antwortet.", "In – flurry – out before he answers."], ["Mit Finten die Aufmerksamkeit lenken.", "Steer his attention with feints."], ["Plan B bereithalten – Stil wechseln, wenn es nicht läuft.", "Have a plan B – change style when it isn't working."]],
      dr: [
        { n: ["Rein – Serie – raus", "In – flurry – out"], s: ["Serie, sofort zwei Schritte raus.", "A flurry, two steps out at once."], b: ["Serie, sofort zwei Schritte raus.", "A flurry, two steps out at once."], p: ["B hält Pratzen und zählt nach jeder Serie laut bis zwei, dann schlägt er zurück – A muss vorher draußen sein.", "B holds mitts and counts out loud to two after every flurry, then punches back – A has to be out before."], pc: 1 },
        { n: ["Ablenken", "Distract"], s: ["Rechte sichtbar ausholen, dann der schnelle Jab.", "Cock the right visibly, then the fast jab."], p: ["A holt sichtbar mit der Rechten aus, B schaut darauf; der Jab trifft die andere Pratze.", "A visibly cocks the right, B looks at it; the jab hits the other mitt."] },
      ],
      tp: [["Schnell rein, schneller raus.", "Fast in, faster out."], ["Lenk seinen Blick.", "Steer his eyes."], ["Hab einen Plan B.", "Have a plan B."]],
    },
    "Roy Jones Jr.": {
      st: ["Außergewöhnliche Reflexe und Athletik: Er lockt Angriffe, weicht aus und kontert. Seine Spezialität ist der Führhand-Haken, oft springend aus der Distanz. Er bleibt außerhalb der Führschulter des Gegners und wechselt nach der Geraden kurz die Auslage, um dem Konter-Haken zu entgehen.", "Extraordinary reflexes and athleticism: he draws attacks, evades and counters. His speciality is the lead hook, often leaping in from range. He stays outside the opponent's lead shoulder and switches stance for a moment after the straight to avoid the counter hook."],
      w: [["Außerhalb seiner Führschulter bleiben – dort kann er nicht kontern.", "Stay outside his lead shoulder – he can't counter there."], ["Klug statt viel schlagen: lesen, dann treffen.", "Punch smart, not a lot: read, then hit."], ["Nach der Geraden die Position wechseln.", "Change position after the straight."]],
      dr: [
        { n: ["Außen bleiben", "Stay outside"], s: ["Immer zur Außenseite der Führschulter bewegen, Haken, Gerade.", "Keep moving to the outside of the lead shoulder, hook, straight."], p: ["B steht in Normalauslage, A bewegt sich ständig außerhalb von B's Führschulter und schlägt Haken und Gerade auf die Pratzen.", "B stands orthodox, A keeps moving outside B's lead shoulder and throws hook and straight on the mitts."] },
        { n: ["Haken aus der Distanz", "Hook from range"], s: ["Aus der Distanz mit einem Satz schließen, Haken, sofort zurück.", "Close the distance with a leap, hook, back at once."], b: ["Aus der Distanz mit einem Satz hinein, Haken, sofort zurück.", "Leap in from range, hook, back at once."], adv: 1 },
      ],
      tp: [["Bleib außerhalb seiner Schulter.", "Stay outside his shoulder."], ["Lies – dann triff.", "Read – then hit."], ["Nach der Geraden: neue Position.", "After the straight: a new position."]],
    },
    "Mike Tyson": {
      st: ["Peek-a-boo nach Cus D'Amato: enge Deckung, ständige Kopfbewegung, Angriffe aus Winkeln statt geradeaus. Die Kombinationen wurden mit Zahlen trainiert; beim Ausweichen tritt er hinein und kontert, Körper und Kopf auf derselben Seite.", "Peek-a-boo after Cus D'Amato: a tight guard, constant head movement, attacks from angles instead of straight on. The combinations were drilled with numbers; when he slips he steps in and counters, body and head on the same side."],
      w: [["Kopf immer in Bewegung – nie auf der Mittellinie stehen.", "Head always moving – never on the centre line."], ["Aus dem Ausweichen hineintreten und kontern.", "Step in out of the slip and counter."], ["Körper und Kopf auf derselben Seite verbinden.", "Link body and head on the same side."]],
      dr: [
        { n: ["Zahlen-Drill", "Number drill"], s: ["Zahlen nach D'Amato: 1 Haken V, 2 Gerade, 3 Uppercut V, 4 Uppercut H, 5 Körperhaken V, 6 Körperhaken H, 7 Jab, 8 Jab Körper – sag dir drei Zahlen vor und schlag sie sofort.", "Numbers after D'Amato: 1 lead hook, 2 straight, 3 lead uppercut, 4 rear uppercut, 5 lead body hook, 6 rear body hook, 7 jab, 8 body jab – say three numbers to yourself and throw them at once."], b: ["Drei Zahlen vorsagen (z. B. 7 – 2 – 5) und sofort schlagen.", "Say three numbers (e.g. 7 – 2 – 5) and throw them at once."], p: ["B ruft die Zahlen und zeigt die Pratzen, A schlägt sofort.", "B calls the numbers and shows the mitts, A throws at once."] },
        { n: ["Ausweichen und rein", "Slip and in"], s: ["Jab nach außen slippen, unter dem Haken abtauchen, hineintreten, Körperhaken, Uppercut.", "Slip outside, duck, step in, body hook, uppercut."], p: ["B schlägt langsam Jab und Haken, A slippt den Jab nach außen, rollt unter dem Haken durch, tritt hinein und kontert mit Körperhaken und Uppercut.", "B throws a slow jab and hook, A slips or ducks, steps in and counters with body hook and uppercut."], pc: 1 },
      ],
      tp: [["Kopf weg von der Mitte.", "Head off the centre."], ["Ausweichen und hinein.", "Slip and step in."], ["Unten – oben, gleiche Seite.", "Low – high, same side."]],
    },
    "Joe Frazier": {
      st: ["Unermüdlicher Druckkämpfer, der sich mit Slips nach außen gegen die Geraden und ständigem Pendeln unter den Haken hineinarbeitet. Zentrum ist der linke Haken – aus dem Ausweichen kommt er mit Schwung zurück.", "A tireless pressure fighter who works his way in with constant ducking and weaving. The centre is the left hook – it comes back with momentum out of the slip."],
      w: [["Kopf ständig in Bewegung, auch wenn nichts kommt.", "Head always moving, even when nothing comes."], ["Der Schwung des Ausweichens wird zum Haken.", "The momentum of the slip becomes the hook."], ["Druck über alle Runden.", "Pressure over all rounds."]],
      dr: [
        { n: ["Pendeln bis zum Haken", "Weave until the hook"], s: ["Auf „weg“ ausweichen, auf „Haken“ der Haken.", "On “away” slip, on “hook” the hook."], p: ["B schlägt langsam Jabs und Geraden, A pendelt vorwärts darunter durch; erst nach dem dritten Ausweichen kommt der Haken auf die Pratze.", "B throws slow jabs and straights, A weaves forward under them; only after the third slip the hook lands on the mitt."], pc: 1 },
        { n: ["Seil-Pendeln", "Rope weaving"], s: ["Unter einem gespannten Seil oder Band hin und her durchrollen wie unter einem Haken, vorwärts gehen; nach jedem dritten Durchrollen ein Haken.", "Weave back and forth under a stretched rope or band while moving forward; a hook after every third weave."] },
      ],
      tp: [["Kopf bewegen – immer.", "Move your head – always."], ["Aus dem Ausweichen kommt der Haken.", "The hook comes out of the slip."], ["Dranbleiben.", "Stay on him."]],
    },
    "Julio César Chávez": {
      st: ["Der Inbegriff des Druckkämpfers: geduldiger Druck, Ringmitte, kompakte Schläge, die Füße immer fest. Hauptwaffe ist der Haken zum Körper, oft gefolgt von der Geraden zum Kopf; den Haken doppelt er auch von oben nach unten.", "The epitome of the pressure fighter: patient pressure, the centre of the ring, compact punches, feet always planted. His main weapon is the hook to the body, often followed by the straight to the head; he also doubles the hook from high to low."],
      w: [["Druck mit Plan – immer schlagbereit stehen.", "Pressure with a plan – always ready to punch."], ["Der Körper ist eine Investition für spätere Runden.", "The body is an investment for later rounds."], ["Kompakt schlagen, keine Öffnungen lassen.", "Punch compactly, leave no openings."]],
      dr: [
        { n: ["Ringmitte", "Ring centre"], s: ["Mitte nehmen, Jab, Körperhaken, Mitte halten.", "Take the centre, jab, body hook, hold the centre."], p: ["Beide starten am Rand; A nimmt die Mitte und bringt B mit Jab und Körperhaken (auf die Polster) an den Rand.", "Both start at the edge; A takes the centre and drives B to the edge with jab and body hook (on the pads)."] },
        { n: ["Körper, dann Kopf", "Body, then head"], s: ["Körperhaken, Gerade Kopf – Füße fest.", "Body hook, straight to the head – feet planted."], b: ["3 × 1 min nur Körperhaken-Gerade und Haken oben-unten, Füße fest.", "3 × 1 min only body hook-straight and hook high-low, feet planted."] },
      ],
      tp: [["Die Mitte gehört dir.", "The centre is yours."], ["Erst der Körper.", "The body first."], ["Kompakt bleiben.", "Stay compact."]],
    },
    "Ricky Hatton": {
      st: ["Druckkämpfer, dessen stärkste Waffe der Haken zum Körper war. Nach eigener Anleitung eröffnet er nie mit dem Körperhaken, sondern wartet den Jab des Gegners ab oder geht erst woanders hin; sein Vorderfuß steht außen am Vorderfuß des Gegners.", "A pressure fighter whose strongest weapon was the hook to the body. By his own teaching he never opens with the body hook but waits for the opponent's jab or goes somewhere else first; his lead foot stands outside the opponent's lead foot."],
      w: [["Den Körperhaken vorbereiten – erst woanders hin.", "Set up the body hook – go somewhere else first."], ["Nach dem Treffer: Hände hoch und zur Seite wegdrehen.", "After the hit: hands up and pivot away to the side."], ["Vorderfuß außen – dann kommen Haken und Gerade.", "Lead foot outside – then hook and straight come."]],
      dr: [
        { n: ["Körperkonter auf den Jab", "Body counter on the jab"], s: ["Auf „Jab“ ausweichen, Körperhaken, Hände hoch, wegdrehen.", "On “jab” slip, body hook, hands up, pivot away."], p: ["B jabbt, A weicht nach außen aus, macht einen kleinen Schritt, Haken aufs Bauchpolster, Hände hoch, wegdrehen.", "B jabs, A slips outside, takes a small step, hook on the belly pad, hands up, pivot away."], pc: 1 },
        { n: ["Ellbogen öffnen", "Open the elbows"], s: ["Körperhaken hinten, Uppercut, Körperhaken vorne.", "Rear body hook, uppercut, lead body hook."], p: ["B hält die Ellbogen eng; A öffnet mit Körperhaken und Uppercut, dann Körperhaken aufs seitliche Polster.", "B keeps his elbows tight; A opens them with body hook and uppercut, then a body hook on the side pad."] },
      ],
      tp: [["Nie mit dem Körperhaken eröffnen.", "Never open with the body hook."], ["Erst woanders hin.", "Go somewhere else first."], ["Nach dem Treffer: Hände hoch, raus.", "After the hit: hands up, out."]],
    },
    "Marvin Hagler": {
      st: ["Rechtsausleger mit einem sehr harten Jab, der im Kampf auch in die Normalauslage wechselt. Sein gefährlichster Schlag war der Haken mit der Vorderhand; vor dem Jab spielt er mit Fußarbeit und Finten.", "A southpaw with a very hard jab who also switches to orthodox during the fight. His most dangerous punch was the lead hook; before the jab he plays with footwork and feints."],
      w: [["Der Jab ist ein Machtschlag, kein Tasten.", "The jab is a power punch, not a probe."], ["Kein Handgefecht – nicht nach seiner Führhand greifen.", "No hand fighting – don't reach for his lead hand."], ["Auslage wechseln, wenn es nützt.", "Switch stance when it helps."]],
      dr: [
        { n: ["Finte und Jab", "Feint and jab"], s: ["Schulter- oder Fußfinte, dann harter Jab.", "Shoulder or foot feint, then a hard jab."], p: ["A täuscht mit Schulter oder Fuß, dann der Jab auf die Pratze; B hebt die Pratze erst, wenn er auf die Finte reagiert hat.", "A feints with shoulder or foot, then the jab on the mitt; B raises the mitt only once he has reacted to the feint."] },
        { n: ["Zwei Auslagen", "Two stances"], s: ["Erst Rechtsauslage, dann Normalauslage, dann Wechsel auf Ansage.", "First southpaw, then orthodox, then switch on the call."], b: ["Runde 1 Rechtsauslage, Runde 2 Normalauslage, Runde 3 Wechsel auf Ansage.", "Round 1 southpaw, round 2 orthodox, round 3 switch on the call."] },
      ],
      tp: [["Der Jab ist ein Schlag.", "The jab is a punch."], ["Kein Handgefecht.", "No hand fighting."], ["Wechsle, wenn es hilft.", "Switch when it helps."]],
    },
    "Gennady Golovkin": {
      st: ["Druck mit Ruhe: Er schneidet den Ring mit Seit- und Kreuzschritten ab und empfängt den ausweichenden Gegner mit Gerade oder Haken. Der Jab ist das Fundament, aus ihm kommen auch die Haken; gegen eine hohe Deckung Uppercuts hinein, dann der Körperhaken.", "Calm pressure: he cuts off the ring with side and cross steps and meets the escaping opponent with straight or hook. The jab is the foundation, the hooks come out of it too; against a high guard uppercuts through the middle, then the body hook."],
      w: [["Den Weg abschneiden, nicht hinterherlaufen.", "Cut off the way, don't chase."], ["Alles aus dem Jab – auch die Haken.", "Everything from the jab – the hooks too."], ["Hohe Deckung? Durch die Mitte öffnen, dann Körper.", "High guard? Open through the middle, then the body."]],
      dr: [
        { n: ["Ring abschneiden", "Cut off the ring"], s: ["Seit- und Kreuzschritte im Viereck, auf Ansage Haken.", "Side and cross steps in a square, a hook on the call."], p: ["B kreist, A läuft nicht hinterher, sondern macht einen Seitschritt in B's Laufweg und setzt Haken oder Gerade auf die Pratze.", "B circles, A doesn't chase but steps into B's path and lands hook or straight on the mitt."] },
        { n: ["Durch die Deckung", "Through the guard"], s: ["Zwei Uppercuts durch die Mitte, dann Körperhaken.", "Two uppercuts through the middle, then a body hook."], p: ["B hält eine hohe Doppeldeckung mit Pratzen; zwei Uppercuts in die Mitte, dann Körperhaken aufs seitliche Polster.", "B holds a high double guard with mitts; two uppercuts into the middle, then a body hook on the side pad."] },
      ],
      tp: [["Schneid den Weg ab.", "Cut off the way."], ["Alles aus dem Jab.", "Everything from the jab."], ["Durch die Mitte, dann zur Seite.", "Through the middle, then to the side."]],
    },
    "Errol Spence Jr.": {
      st: ["Rechtsausleger, methodisch und zermürbend: scharfer, tastender Jab, beständige Körpertreffer, hohe Deckung. Der Jab – auch als Up-Jab – öffnet den Weg für die Körperarbeit; das Gewicht bleibt mittig oder hinten.", "A southpaw, methodical and grinding: a sharp probing jab, steady body shots, a high guard. The jab – also as an up-jab – opens the way for the body work; the weight stays centred or back."],
      w: [["Der Jab öffnet den Körper.", "The jab opens the body."], ["Körpertreffer wirken in den späten Runden.", "Body shots work in the late rounds."], ["Gewicht nicht nach vorn kippen – der Kopf bleibt außer Reichweite.", "Don't tip your weight forward – the head stays out of range."]],
      dr: [
        { n: ["Jab öffnet, Körper trifft", "Jab opens, body hits"], s: ["Jab hoch, Haken tief.", "Jab high, hook low."], b: ["Jab hoch, Haken tief – 3 × 1 min.", "Jab high, hook low – 3 × 1 min."], p: ["A jabbt auf die obere Pratze, B hebt die Deckung; sofort Haken aufs Bauchpolster.", "A jabs the high mitt, B raises his guard; at once a hook on the belly pad."] },
        { n: ["Zermürben", "Grind"], s: ["Jede Runde mindestens 20 Körpertreffer (angedeutet) zählen.", "Count at least 20 body shots (shadowed) every round."], b: ["Jede Runde mindestens 20 Körpertreffer, mitzählen.", "At least 20 body shots every round, count them."] },
        { n: ["Jab anpassen", "Adjust the jab"], s: ["Jab lang, Schritt rein, Jab kurz – die Länge passt zur Distanz.", "Long jab, step in, short jab – the length fits the distance."], p: ["B hält die Pratze weit weg, A jabbt; dann tritt B näher, A jabbt kürzer – nie mit gestrecktem Arm drücken.", "B holds the mitt far away, A jabs; then B steps closer and A jabs shorter – never pushing with a locked arm."] },
      ],
      tp: [["Der Jab öffnet den Körper.", "The jab opens the body."], ["Körper ist eine Investition.", "The body is an investment."], ["Gewicht bleibt hinten.", "Weight stays back."]],
    },
    "Canelo Álvarez": {
      st: ["Konterboxer mit hervorragender Kopfbewegung, die den Gegner ins Leere schlagen lässt. Lieblingsschlag ist der Haken zum Körper; die Führhand doppelt er oft – erst Kopf, dann Körper. Mit einer Finte der Schlaghand lockt er den Gegner in den Uppercut.", "A counter puncher with excellent head movement that makes the opponent miss. His favourite punch is the hook to the body; he often doubles the lead hand – head first, then body. With a feint of his rear hand he draws the opponent into the uppercut."],
      w: [["Ausweichen, damit er sich streckt – dann kontern.", "Evade so he overreaches – then counter."], ["Der erste Haken hebt die Deckung, der zweite trifft den Körper.", "The first hook lifts the guard, the second hits the body."], ["Finten mit der freien Hand öffnen die Mitte.", "Feints with the free hand open the middle."]],
      dr: [
        { n: ["Doppelter Haken", "Double hook"], s: ["Haken Kopf, Haken Körper.", "Hook head, hook body."], b: ["Haken Kopf, Haken Körper – 3 × 1 min.", "Hook head, hook body – 3 × 1 min."], p: ["Haken auf die obere Pratze, B hebt die Deckung, sofort Haken aufs seitliche Bauchpolster.", "Hook on the high mitt, B lifts his guard, at once a hook on the side belly pad."] },
        { n: ["Ins Leere schlagen lassen", "Make him miss"], s: ["Gerade über die Schulter abrollen oder unter dem Haken abtauchen, Uppercut.", "Roll or duck, uppercut."], p: ["B schlägt langsam Gerade und Haken, A nimmt die Gerade mit der Schulterrolle, rollt unter dem Haken durch und kontert mit dem Uppercut auf die Pratze.", "B throws a slow straight and hook, A rolls or ducks and counters with the uppercut on the mitt."], pc: 1 },
      ],
      tp: [["Lass ihn sich strecken.", "Let him overreach."], ["Oben öffnen, unten treffen.", "Open high, hit low."], ["Die freie Hand täuscht.", "The free hand feints."]],
    },
    "Manny Pacquiao": {
      st: ["Rechtsausleger mit explosiver Fußarbeit und Winkeln: Er bewegt sich außerhalb des gegnerischen Vorderfußes und bringt von dort die Gerade. Typisch: Doppel-Jab, dann Gerade; dazu der Konter-Haken über den gegnerischen Jab.", "A southpaw with explosive footwork and angles: he moves outside the opponent's lead foot and throws the straight from there. Typical: double jab, then straight; plus the counter hook over the opponent's jab."],
      w: [["Vorderfuß außen – dann ist der Weg für die Gerade frei.", "Lead foot outside – then the way is clear for the straight."], ["Nicht geradeaus folgen – seitlich versetzen.", "Don't follow straight – shift to the side."], ["Sein Jab ist deine Chance für den Haken.", "His jab is your chance for the hook."]],
      dr: [
        { n: ["Fuß außen", "Foot outside"], s: ["Auf „außen – jetzt“ kleiner Schritt, sofort Gerade.", "On “outside – now” a small step, straight at once."], p: ["B in Normalauslage, A arbeitet den Vorderfuß mit kleinen Schritten außen vorbei und schlägt sofort die Gerade auf die Pratze.", "B orthodox, A works his lead foot outside with small steps and throws the straight on the mitt at once."] },
        { n: ["Blitz", "Blitz"], s: ["Aus der Distanz hinein, Doppel-Jab, Gerade, seitlich raus.", "In from range, double jab, straight, out to the side."], b: ["Mit einem Schritt hinein, Doppel-Jab, Gerade, sofort seitlich raus.", "One step in, double jab, straight, out to the side at once."] },
        { n: ["Weiche Schnellserie", "Soft speed flurry"], s: ["10 s kurze, lockere Serien in hohem Tempo, 10 s Fußarbeit – im Wechsel.", "10 s of short, loose flurries at high pace, 10 s of footwork – in turn."], b: ["Am Sack kurze, lockere Serien in hohem Tempo – schnell, nicht hart.", "Short, loose flurries at high pace on the bag – fast, not hard."], p: ["B hält die Pratzen nah, A schlägt kurze, lockere Serien in hohem Tempo – nicht hart.", "B holds the mitts close, A throws short, loose flurries at high pace – not hard."] },
      ],
      tp: [["Fuß außen, dann die Gerade.", "Foot outside, then the straight."], ["Nie geradeaus hinterher.", "Never follow straight on."], ["Sein Jab ist deine Chance.", "His jab is your chance."]],
    },
    "Naoya Inoue": {
      st: ["Hervorragende Distanzkontrolle, schnelle Füße rein und raus. Er löst mit dem Jab Reaktionen aus und kontert sie: Gerade über den Jab, Check-Haken gegen Hineinstürmende. Körpertreffer sind ein Schwerpunkt; der Körper-Jab bereitet sie vor.", "Excellent distance control, fast feet in and out. He triggers reactions with the jab and counters them: straight over the jab, check hook against those who rush in. Body shots are a focus; the body jab sets them up."],
      w: [["Mit dem Jab eine Reaktion auslösen – und sie kontern.", "Trigger a reaction with the jab – and counter it."], ["Wo du triffst, öffnet sich etwas anderes.", "Where you hit, something else opens."], ["Rein und raus, ohne die Distanz zu verlieren.", "In and out without losing the distance."]],
      dr: [
        { n: ["Jab-Auslöser", "Jab trigger"], s: ["Jab, dann je nach Ansage Gerade oder Check-Haken.", "Jab, then straight or check hook depending on the call."], p: ["A jabbt, B reagiert mit eigenem Jab oder einem Schritt; A kontert je nach Reaktion – Gerade über den Jab oder Check-Haken. Langsam.", "A jabs, B reacts with his own jab or a step; A counters depending on the reaction – straight over the jab or check hook. Slowly."], pc: 1 },
        { n: ["Körper öffnet Kopf", "Body opens head"], s: ["Körper-Jab, dann Gerade oben.", "Body jab, then straight high."], b: ["Körper-Jab, Gerade oben – 3 × 1 min.", "Body jab, straight high – 3 × 1 min."] },
      ],
      tp: [["Löse etwas aus – und triff.", "Trigger something – and hit."], ["Unten öffnet oben.", "Low opens high."], ["Rein, raus, Distanz halten.", "In, out, keep the distance."]],
    },
  });
