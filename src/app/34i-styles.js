  /* ============ Teil 127 (Betreiber 19.12.2026): guide "Kämpfer mit ähnlichem Stil finden" ============
     A short question list about your own way of fighting, then three well-known fighters whose style is close to it – with
     what to watch in them and which Ringzeit focus fits. Descriptions of their styles in our own words, from what is widely
     known about them; no pictures, no links (search: name + "highlights"). Nothing is saved – only the open sheet changes.
     Taekwondo ITF has no list of its own: the WT names help for distance and kicks, the ITF championships for the rest. */
  // one entry per fighter: d distance (l long, m middle, n close) · r role (p pressure, c counter, b both) · w weapons (h hands,
  // k kicks, m mixed) · s lead side (o left in front, s right in front – only where it is clear) · z build (g tall, m, k compact)
  // · t tempo (v volume, s few hard shots) · a defence (f footwork, k head movement, d guard) · x signature technique
  // · b target (k body, h head) · o after the attack (o out or off the line, s stays and follows up) · y switches stance (y/n)
  // · kg the weight range where the fighter is best known (l up to ~64, m ~64–80, h above 80 kg). null: not clear, then it
  // does not count. (Teil 128, Betreiber 19.12.2026: „mehr Fighter als Referenz … ein bisschen genauer fragen“)
  const STY_F = {
    boxing: [
      {"n": "Muhammad Ali", "d": "l", "r": "b", "w": "h", "s": "o", "z": "g", "t": "v", "a": "f", "x": "jab", "b": "h", "o": "o", "y": "n", "kg": "h", "watch": ["Jab aus der Bewegung, die Distanz mit den Füßen halten, nach dem Schlag sofort aus der Linie.", "Jab on the move, keeping distance with the feet, off the line right after punching."]},
      {"n": "Oleksandr Usyk", "d": "l", "r": "b", "w": "h", "s": "s", "z": "g", "t": "v", "a": "f", "x": "cross", "b": "h", "o": "o", "y": "n", "kg": "h", "watch": ["Winkel aus der Rechtsauslage, ständige Fußarbeit, hohes Tempo auch als großer Mann.", "Angles from southpaw, constant footwork, high pace even as a big man."]},
      {"n": "Wladimir Klitschko", "d": "l", "r": "c", "w": "h", "s": "o", "z": "g", "t": "s", "a": "d", "x": "jab", "b": "h", "o": "o", "y": "n", "kg": "h", "watch": ["Der Jab hält den Gegner auf Abstand, die Gerade folgt erst, wenn die Distanz stimmt.", "The jab keeps the opponent away, the straight right only comes when the distance is right."]},
      {"n": "Lennox Lewis", "d": "l", "r": "b", "w": "h", "s": "o", "z": "g", "t": "s", "a": "d", "x": "cross", "b": "h", "o": "o", "y": "n", "kg": "h", "watch": ["Der Jab baut alles auf, die Gerade der Schlaghand beendet es – die Reichweite ausnutzen.", "The jab builds everything, the rear straight finishes it – using the reach."]},
      {"n": "Tyson Fury", "d": "l", "r": "b", "w": "h", "s": "o", "z": "g", "t": "v", "a": "f", "x": "jab", "b": "h", "o": "o", "y": "y", "kg": "h", "watch": ["Große Statur beweglich nutzen, Jab, Auslagenwechsel, den Gegner ins Leere laufen lassen.", "Using a big frame with mobility, jab, stance switches, making the opponent miss."]},
      {"n": "Dmitry Bivol", "d": "l", "r": "b", "w": "h", "s": "o", "z": "m", "t": "v", "a": "f", "x": "jab", "b": "h", "o": "o", "y": "n", "kg": "m", "watch": ["Hohe Schlagzahl mit dem Jab, Fußarbeit, die Distanz halten, kaum Treffer kassieren.", "High output with the jab, footwork, keeping distance, taking very few shots."]},
      {"n": "Floyd Mayweather Jr.", "d": "m", "r": "c", "w": "h", "s": "o", "z": "m", "t": "s", "a": "d", "x": "cross", "b": null, "o": "o", "y": "n", "kg": "m", "watch": ["Schulterrolle als Deckung, Konter mit der Schlaghand, Timing statt Masse.", "Shoulder roll as defence, counters with the rear hand, timing over volume."]},
      {"n": "Bernard Hopkins", "d": "m", "r": "c", "w": "h", "s": "o", "z": "m", "t": "s", "a": "d", "x": "cross", "b": null, "o": null, "y": "n", "kg": "m", "watch": ["Ruhe, Timing und die führende Gerade der Schlaghand – Erfahrung statt Tempo.", "Calm, timing and the lead right – experience over pace."]},
      {"n": "Terence Crawford", "d": "m", "r": "c", "w": "h", "s": null, "z": "m", "t": "s", "a": "f", "x": null, "b": null, "o": "o", "y": "y", "kg": "m", "watch": ["Auslagenwechsel, den Gegner in den ersten Runden lesen, dann mit Kontern übernehmen.", "Switching stances, reading the opponent early, then taking over with counters."]},
      {"n": "Pernell Whitaker", "d": "m", "r": "c", "w": "h", "s": "s", "z": "k", "t": "v", "a": "k", "x": "jab", "b": null, "o": "o", "y": "n", "kg": "l", "watch": ["Ausweichen mit dem Oberkörper und sofort zurückschlagen – fast nie getroffen werden.", "Slipping with the upper body and hitting back at once – hardly ever getting hit."]},
      {"n": "Vasyl Lomachenko", "d": "m", "r": "b", "w": "h", "s": "s", "z": "k", "t": "v", "a": "f", "x": null, "b": null, "o": "o", "y": "n", "kg": "l", "watch": ["Kleine Schritte um den Gegner herum, neuer Winkel, dann Serien – der Gegner steht immer falsch.", "Small steps around the opponent, a new angle, then flurries – the opponent is always out of position."]},
      {"n": "Shakur Stevenson", "d": "l", "r": "c", "w": "h", "s": "s", "z": "m", "t": "s", "a": "d", "x": "jab", "b": "k", "o": "o", "y": "n", "kg": "l", "watch": ["Distanz lesen, Jab zum Körper, kaum Treffer kassieren – Geduld als Waffe.", "Reading the distance, jab to the body, taking very few shots – patience as a weapon."]},
      {"n": "Sugar Ray Leonard", "d": "m", "r": "b", "w": "h", "s": "o", "z": "m", "t": "v", "a": "f", "x": null, "b": null, "o": "o", "y": "n", "kg": "m", "watch": ["Schnelle Kombinationen und Fußarbeit, das Tempo wechseln, im richtigen Moment explodieren.", "Fast combinations and footwork, changing the pace, exploding at the right moment."]},
      {"n": "Roy Jones Jr.", "d": "m", "r": "c", "w": "h", "s": "o", "z": "m", "t": "v", "a": "f", "x": "hook", "b": "h", "o": "o", "y": "n", "kg": "m", "watch": ["Reflexe und Handgeschwindigkeit, der Haken der Führhand aus ungewohnten Winkeln.", "Reflexes and hand speed, the lead hook from unusual angles."]},
      {"n": "Mike Tyson", "d": "n", "r": "p", "w": "h", "s": "o", "z": "k", "t": "s", "a": "k", "x": "hook", "b": null, "o": "s", "y": "n", "kg": "h", "watch": ["Peek-a-boo: Hände hoch, Kopf in Bewegung beim Reingehen, dann Körper-Kopf-Kombinationen.", "Peek-a-boo: hands high, head moving on the way in, then body-head combinations."]},
      {"n": "Joe Frazier", "d": "n", "r": "p", "w": "h", "s": "o", "z": "k", "t": "v", "a": "k", "x": "hook", "b": null, "o": "s", "y": "n", "kg": "h", "watch": ["Abtauchen und Pendeln unter den Schlägen hindurch, der linke Haken als Hauptwaffe.", "Bobbing and weaving under the punches, the left hook as the main weapon."]},
      {"n": "Julio César Chávez", "d": "n", "r": "p", "w": "h", "s": "o", "z": "m", "t": "v", "a": "d", "x": "body", "b": "k", "o": "s", "y": "n", "kg": "l", "watch": ["Ständiger Druck, Körperhaken, den Gegner müde machen.", "Constant pressure, body hooks, wearing the opponent down."]},
      {"n": "Ricky Hatton", "d": "n", "r": "p", "w": "h", "s": "o", "z": "k", "t": "v", "a": "d", "x": "body", "b": "k", "o": "s", "y": "n", "kg": "l", "watch": ["Ständiger Druck in der Nahdistanz, der linke Körperhaken.", "Constant pressure inside, the left hook to the body."]},
      {"n": "Marvin Hagler", "d": "m", "r": "p", "w": "h", "s": null, "z": "m", "t": "s", "a": "d", "x": null, "b": null, "o": "s", "y": "y", "kg": "m", "watch": ["Auslagenwechsel mitten in der Runde, Druck mit hartem Jab, zäh in der Nahdistanz.", "Stance switches mid-round, pressure behind a hard jab, tough inside."]},
      {"n": "Gennady Golovkin", "d": "m", "r": "p", "w": "h", "s": "o", "z": "m", "t": "s", "a": "d", "x": "hook", "b": null, "o": "s", "y": "n", "kg": "m", "watch": ["Mit dem Jab nach vorn, den Ring abschneiden, schwere Haken.", "Walking forward behind the jab, cutting off the ring, heavy hooks."]},
      {"n": "Errol Spence Jr.", "d": "m", "r": "p", "w": "h", "s": "s", "z": "m", "t": "v", "a": "d", "x": "body", "b": "k", "o": "s", "y": "n", "kg": "m", "watch": ["Druck aus der Rechtsauslage, Jab und Körperarbeit, den Gegner müde machen.", "Pressure from southpaw, jab and body work, wearing the opponent down."]},
      {"n": "Canelo Álvarez", "d": "m", "r": "c", "w": "h", "s": "o", "z": "m", "t": "s", "a": "k", "x": "body", "b": "k", "o": null, "y": "n", "kg": "m", "watch": ["Kopfbewegung und sofort kontern, viel Arbeit zum Körper.", "Head movement and an instant counter, lots of body work."]},
      {"n": "Manny Pacquiao", "d": "m", "r": "p", "w": "h", "s": "s", "z": "k", "t": "v", "a": "f", "x": "cross", "b": "h", "o": "o", "y": "n", "kg": "l", "watch": ["Schnell rein, Serie, schnell raus mit neuem Winkel – hohes Tempo aus der Rechtsauslage.", "Quick in, a flurry, quick out at a new angle – high pace from southpaw."]},
      {"n": "Naoya Inoue", "d": "m", "r": "b", "w": "h", "s": "o", "z": "k", "t": "s", "a": "f", "x": "body", "b": "k", "o": null, "y": "n", "kg": "l", "watch": ["Präzise Körpertreffer, Timing und Schlagkraft bei kleiner Statur.", "Precise body shots, timing and power at a small frame."]},
    ],
    kickboxing: [
      {"n": "Giorgio Petrosyan", "d": "m", "r": "c", "w": "m", "s": "s", "z": "m", "t": "s", "a": "f", "x": null, "b": null, "o": "o", "y": "n", "kg": "m", "watch": ["Distanz lesen und kontern, saubere Technik, kaum Treffer kassieren.", "Reading distance and countering, clean technique, taking very few shots."], "disc": ["k1", "kl"]},
      {"n": "Ernesto Hoost", "d": "m", "r": "b", "w": "m", "s": "o", "z": "g", "t": "v", "a": "d", "x": "lowk", "b": null, "o": "s", "y": "n", "kg": "h", "watch": ["Kombinationen mit den Händen, die mit einem Low Kick enden.", "Hand combinations that finish with a low kick."], "disc": ["k1", "kl"]},
      {"n": "Peter Aerts", "d": "l", "r": "p", "w": "k", "s": "o", "z": "g", "t": "s", "a": "d", "x": "highk", "b": "h", "o": null, "y": "n", "kg": "h", "watch": ["Lange, harte Kicks bis zum Kopf, Druck aus der Distanz.", "Long, hard kicks up to the head, pressure from range."], "disc": ["k1", "kl"]},
      {"n": "Remy Bonjasky", "d": "l", "r": "b", "w": "k", "s": "o", "z": "g", "t": "s", "a": "f", "x": "knee", "b": null, "o": "o", "y": "n", "kg": "h", "watch": ["Kicks aus der Distanz, das fliegende Knie als Überraschung.", "Kicks from range, the flying knee as a surprise."], "disc": ["k1", "kl"]},
      {"n": "Semmy Schilt", "d": "l", "r": "b", "w": "k", "s": "o", "z": "g", "t": "s", "a": "d", "x": "teep", "b": "k", "o": null, "y": "n", "kg": "h", "watch": ["Die Länge nutzen: Front-Kick und Knie halten den Gegner weg, bevor er nah genug ist.", "Using the length: push kick and knee keep the opponent away before he gets close."], "disc": ["k1", "kl"]},
      {"n": "Mirko Cro Cop", "d": "l", "r": "c", "w": "k", "s": "s", "z": "g", "t": "s", "a": "f", "x": "highk", "b": "h", "o": "o", "y": "n", "kg": "h", "watch": ["Der linke High Kick aus der Rechtsauslage, vorbereitet mit Low Kicks und Fußarbeit.", "The left high kick from southpaw, set up with low kicks and footwork."], "disc": ["k1", "kl"]},
      {"n": "Andy Hug", "d": "m", "r": "b", "w": "k", "s": null, "z": "m", "t": "s", "a": "f", "x": "spin", "b": "h", "o": null, "y": "n", "kg": "h", "watch": ["Axt- und Drehkicks als Überraschung, beweglich trotz kleiner Statur unter Schweren.", "Axe and spinning kicks as a surprise, mobile despite a small frame among heavyweights."], "disc": ["k1", "kl"]},
      {"n": "Rico Verhoeven", "d": "m", "r": "p", "w": "m", "s": "o", "z": "g", "t": "v", "a": "d", "x": null, "b": null, "o": "s", "y": "n", "kg": "h", "watch": ["Hohes Tempo über alle Runden, Druck mit Händen und Kicks, Kondition als Waffe.", "High pace over all rounds, pressure with hands and kicks, conditioning as a weapon."], "disc": ["k1", "kl"]},
      {"n": "Badr Hari", "d": "m", "r": "p", "w": "h", "s": "o", "z": "g", "t": "s", "a": "d", "x": "punch", "b": "h", "o": "s", "y": "n", "kg": "h", "watch": ["Schlagkraft mit den Händen, die Kicks öffnen den Weg.", "Punching power, the kicks open the way."], "disc": ["k1", "kl"]},
      {"n": "Ramon Dekkers", "d": "n", "r": "p", "w": "m", "s": "o", "z": "k", "t": "v", "a": "d", "x": "lowk", "b": null, "o": "s", "y": "n", "kg": "l", "watch": ["Ständiger Druck, Haken und Low Kick im Wechsel.", "Constant pressure, hooks and low kicks in turn."], "disc": ["k1", "kl"]},
      {"n": "Buakaw Banchamek", "d": "m", "r": "p", "w": "k", "s": "o", "z": "m", "t": "v", "a": "d", "x": "midk", "b": "k", "o": "s", "y": "n", "kg": "m", "watch": ["Front-Kick (Teep) und Mittelkick in hohem Tempo, dazu das Knie.", "Push kick and body kick at a high pace, plus the knee."], "disc": ["k1", "kl"]},
      {"n": "Yodsanklai Fairtex", "d": "m", "r": "p", "w": "k", "s": "s", "z": "m", "t": "s", "a": "d", "x": "midk", "b": "k", "o": "s", "y": "n", "kg": "m", "watch": ["Der harte Mittelkick aus der Rechtsauslage, der die Arme des Gegners zermürbt.", "The hard body kick from southpaw that wears the opponent's arms down."], "disc": ["k1", "kl"]},
      {"n": "Sitthichai Sitsongpeenong", "d": "m", "r": "c", "w": "k", "s": "s", "z": "m", "t": "s", "a": "f", "x": "midk", "b": "k", "o": "o", "y": "n", "kg": "m", "watch": ["Mittelkick und Konter aus der Rechtsauslage, sehr ruhig in der Distanz.", "Body kick and counters from southpaw, very calm at range."], "disc": ["k1", "kl"]},
      {"n": "Superbon", "d": "m", "r": "c", "w": "k", "s": "o", "z": "m", "t": "s", "a": "f", "x": "midk", "b": null, "o": "o", "y": "n", "kg": "m", "watch": ["Saubere Kicks mit Timing, Geduld, dann ein Treffer im richtigen Moment.", "Clean kicks with timing, patience, then a shot at the right moment."], "disc": ["k1", "kl"]},
      {"n": "Andy Souwer", "d": "m", "r": "p", "w": "m", "s": "o", "z": "m", "t": "v", "a": "d", "x": "knee", "b": "k", "o": "s", "y": "n", "kg": "m", "watch": ["Hohes Volumen über alle Runden, Knie und Körpertreffer.", "High volume over all rounds, knees and body shots."], "disc": ["k1", "kl"]},
      {"n": "Masato", "d": "m", "r": "b", "w": "m", "s": "o", "z": "m", "t": "v", "a": "k", "x": "lowk", "b": null, "o": null, "y": "n", "kg": "m", "watch": ["Boxerische Hände mit Kopfbewegung, dazu harte Low Kicks.", "Boxing hands with head movement, plus hard low kicks."], "disc": ["k1", "kl"]},
      {"n": "Nieky Holzken", "d": "m", "r": "c", "w": "h", "s": "o", "z": "m", "t": "s", "a": "d", "x": "punch", "b": null, "o": null, "y": "n", "kg": "m", "watch": ["Boxen im Kickboxen: Hände, Timing und Konter, Kicks nur gezielt.", "Boxing inside kickboxing: hands, timing and counters, kicks only when it pays."], "disc": ["k1", "kl"]},
      {"n": "Marat Grigorian", "d": "n", "r": "p", "w": "m", "s": "o", "z": "m", "t": "v", "a": "d", "x": null, "b": "k", "o": "s", "y": "n", "kg": "m", "watch": ["Ständiger Druck nach vorn, Hände und Kicks zum Körper.", "Constant forward pressure, hands and kicks to the body."], "disc": ["k1", "kl"]},
      {"n": "Bill Wallace", "d": "l", "r": "b", "w": "k", "s": null, "z": "m", "t": "v", "a": "f", "x": "highk", "b": "h", "o": "o", "y": "n", "kg": "m", "watch": ["Mehrere Kicks mit dem vorderen Bein, ohne abzusetzen – Hook-, Round- und Sidekick.", "Several kicks with the lead leg without putting it down – hook, round and side kick."], "disc": ["fc", "lc"]},
      {"n": "Benny Urquidez", "d": "m", "r": "p", "w": "m", "s": null, "z": "k", "t": "v", "a": "k", "x": "spin", "b": null, "o": "s", "y": "n", "kg": "l", "watch": ["Kombinationen aus Händen und Füßen, Drehtechniken, ständiger Druck.", "Combinations of hands and feet, spinning techniques, constant pressure."], "disc": ["fc", "lc"]},
      {"n": "Raymond Daniels", "d": "l", "r": "b", "w": "k", "s": null, "z": "g", "t": "s", "a": "f", "x": "spin", "b": null, "o": "o", "y": null, "kg": "m", "watch": ["Explosive Ein- und Ausgänge aus großer Distanz, Drehkicks.", "Explosive entries and exits from long range, spinning kicks."], "disc": ["lc"]},
    ],
    taekwondo: [
      {"n": "Steven López", "d": "l", "r": "c", "w": "k", "s": null, "z": "g", "t": "s", "a": "f", "x": "cut", "b": null, "o": "o", "y": null, "kg": "m", "watch": ["Das vordere Bein als Waffe (Cut-Kick), Distanz halten.", "The lead leg as a weapon (cut kick), keeping distance."]},
      {"n": "Aaron Cook", "d": "l", "r": "b", "w": "k", "s": null, "z": "g", "t": "v", "a": "f", "x": "cut", "b": null, "o": "o", "y": null, "kg": "m", "watch": ["Viel mit dem vorderen Bein, ruhige Distanzarbeit.", "Lots of lead-leg work, calm distance control."]},
      {"n": "Zhao Shuai", "d": "l", "r": "b", "w": "k", "s": null, "z": "g", "t": "v", "a": "f", "x": "cut", "b": null, "o": "o", "y": null, "kg": "l", "watch": ["Lange Beine nutzen: Cut-Kick mit dem vorderen Bein, Distanz halten.", "Using long legs: cut kick with the lead leg, keeping distance."]},
      {"n": "Kim Tae-hun", "d": "m", "r": "b", "w": "k", "s": null, "z": "g", "t": "v", "a": "f", "x": "cut", "b": null, "o": null, "y": null, "kg": "l", "watch": ["Schnelles vorderes Bein, viele Punkte aus kleinen Aktionen.", "A fast lead leg, many points from small actions."]},
      {"n": "Lee Dae-hoon", "d": "m", "r": "c", "w": "k", "s": null, "z": "g", "t": "v", "a": "f", "x": "head", "b": "h", "o": "o", "y": null, "kg": "m", "watch": ["Technisch sauber, Konter und Kopftritte aus der Bewegung.", "Technically clean, counters and head kicks on the move."]},
      {"n": "Ulugbek Rashitov", "d": "m", "r": "b", "w": "k", "s": null, "z": "g", "t": "v", "a": "f", "x": "head", "b": "h", "o": null, "y": null, "kg": "m", "watch": ["Schnelle Kopftritte, ruhig und mit Timing.", "Fast head kicks, calm and with timing."]},
      {"n": "Jaouad Achab", "d": "m", "r": "b", "w": "k", "s": null, "z": "g", "t": "v", "a": "f", "x": null, "b": null, "o": "o", "y": null, "kg": "l", "watch": ["Technisch saubere Distanzarbeit, Tritte aus der Bewegung.", "Technically clean distance work, kicks on the move."]},
      {"n": "Servet Tazegül", "d": "m", "r": "c", "w": "k", "s": null, "z": "m", "t": "s", "a": "f", "x": "back", "b": null, "o": null, "y": null, "kg": "m", "watch": ["Warten, dann kontern – oft mit dem Rückwärts- oder Drehtritt.", "Waiting, then countering – often with the back or spinning kick."]},
      {"n": "Cheick Sallah Cissé", "d": "m", "r": "c", "w": "k", "s": null, "z": "g", "t": "s", "a": "f", "x": "back", "b": null, "o": null, "y": null, "kg": "m", "watch": ["Geduldig bleiben und im richtigen Moment mit dem Drehtritt kontern – auch in der letzten Sekunde.", "Staying patient and countering with the spinning kick at the right moment – even in the last second."]},
      {"n": "Hadi Saei", "d": "m", "r": "p", "w": "k", "s": null, "z": "m", "t": "s", "a": "f", "x": null, "b": null, "o": "s", "y": null, "kg": "m", "watch": ["Angriffslustig, schnelle Tritte zum Körper und zum Kopf.", "Attacking, fast kicks to the body and the head."]},
      {"n": "Jade Jones", "d": "n", "r": "p", "w": "k", "s": null, "z": "k", "t": "v", "a": "f", "x": "head", "b": "h", "o": "s", "y": null, "kg": "l", "watch": ["Ständiger Druck, viele Aktionen, Tritte zum Kopf.", "Constant pressure, lots of actions, kicks to the head."]},
      {"n": "Bianca Walkden", "d": "n", "r": "p", "w": "k", "s": null, "z": "g", "t": "v", "a": "f", "x": null, "b": null, "o": "s", "y": null, "kg": "h", "watch": ["Druck nach vorn, viele Aktionen, körperlich dominant in der schwersten Klasse.", "Forward pressure, lots of actions, physically dominant in the heaviest class."]},
    ],
  };

  /* (Teil 127, Betreiber 19.12.2026: „sollte Größe und Gewichtsklasse eine Rolle spielen?“) the weight range where each
     fighter is best known – l up to about 64 kg, m about 64–80 kg, h above 80 kg; your own from the last weight you
     entered (or the class of your next tournament), otherwise one more question */
  const kgBand = (kg) => (!(kg > 0) ? null : kg <= 64 ? "l" : kg <= 80 ? "m" : "h");
  function styOwnKg() {
    const w = Array.isArray(S.weights) && S.weights.length ? +S.weights[S.weights.length - 1].kg : null,
      nc = typeof nextComp === "function" ? nextComp() : null;
    return kgBand(nc && +nc.wc > 0 ? +nc.wc : w);
  }
  const STY_TXT = {
    de: {
      t: "Kämpfer mit ähnlichem Stil",
      sub: "Ein paar Fragen zu deiner Art zu kämpfen – und wen du dir abschauen kannst",
      q: [
        ["d", "Welche Distanz liegt dir?", { l: "Lang", m: "Mittel", n: "Nah (Infight)" }],
        ["r", "Wie kämpfst du am liebsten?", { p: "Druck machen", c: "Warten und kontern", b: "Mal so, mal so" }],
        ["w", "Womit triffst du am liebsten?", { h: "Hände", k: "Kicks", m: "Beides" }],
        ["s", "Welche Seite ist vorn?", { o: "Linke Seite vorn", s: "Rechte Seite vorn (Rechtsausleger)" }],
        ["z", "Dein Körperbau?", { g: "Groß, lange Reichweite", m: "Mittel", k: "Eher klein, kompakt" }],
        ["t", "Dein Tempo?", { v: "Viele Aktionen", s: "Wenige, gezielte Treffer" }],
        ["a", "Wie verteidigst du dich am liebsten?", { f: "Beinarbeit", k: "Kopfbewegung", d: "Deckung und Blocken" }],
        ["x", "Deine Lieblingstechnik?", {
          boxing: { jab: "Jab", cross: "Gerade der Schlaghand", hook: "Haken", body: "Körperhaken" },
          kickboxing: { punch: "Schläge mit den Händen", lowk: "Low Kick", midk: "Mittelkick", highk: "High Kick", teep: "Front-Kick (Teep)", knee: "Knie", spin: "Drehtechniken" },
          taekwondo: { cut: "Cut-Kick mit dem vorderen Bein", head: "Kopftritt", back: "Rückwärts- oder Drehtritt" },
        }],
        ["b", "Wohin triffst du am liebsten?", { k: "Zum Körper", h: "Zum Kopf" }],
        ["o", "Was machst du nach deinem Angriff?", { o: "Sofort raus oder zur Seite", s: "Dranbleiben und nachsetzen" }],
        ["y", "Wechselst du die Auslage?", { y: "Ja, oft", n: "Selten oder nie" }],
        ["g", "Dein Gewicht?", { l: "Bis etwa 64 kg", m: "Etwa 64–80 kg", h: "Über 80 kg" }],
      ],
      need: "Beantworte mindestens drei Fragen – dann erscheinen die Vorschläge.",
      res: "Diese Kämpfer passen zu dir",
      same: "Gemeinsam",
      watch: "Abschauen",
      search: (n) => `Suche: „${n} highlights“`,
      focus: "Passender Schwerpunkt in Ringzeit",
      sfSet: "Training danach ausrichten",
      sfRun: "Läuft gerade als dein Schwerpunkt.",
      sfHow: "„Training danach ausrichten“ setzt den passenden Schwerpunkt für 4 Wochen: Etwa zwei von drei Technik-Einheiten tragen ihn, Umfang, Belastung und Schutzregeln bleiben gleich. Ein laufender Schwerpunkt oder Athletik-Block endet, offene Einheiten werden neu geplant. Ändern oder beenden jederzeit im Profil.",
      how: "So schaust du richtig",
      howT: "Eine Runde dreimal ansehen: 1. nur auf die Füße achten, 2. was passiert vor seinem Angriff, 3. was macht er, wenn der Gegner angreift. Danach genau eine Sache in die nächste Schattenrunde mitnehmen.",
      itf: "Für Taekwondo ITF gibt es hier keine eigene Liste: Die WT-Namen helfen bei Distanz und Tritten; für alles andere Videos von ITF-Weltmeisterschaften in deiner Gewichtsklasse ansehen.",
      intro: [
        ["Warum das hilft", "Wer sich einen Kämpfer mit ähnlicher Größe, Distanz und Art sucht, findet Lösungen, die zum eigenen Körper passen – statt etwas nachzumachen, das nur bei einem ganz anderen Typ funktioniert."],
        ["Frag deinen Trainer", "Nach dem Training kurz fragen, worauf es bei der Übung ankam – und einen Satz dazu aufschreiben. So bleibt mehr hängen als vom Zuschauen allein."],
      ],
      src: "Stilbeschreibungen in eigenen Worten nach allgemein bekannten Merkmalen; Auswahl ohne Anspruch auf Vollständigkeit.",
      m: { d: { l: "lange Distanz", m: "mittlere Distanz", n: "Infight" }, r: { p: "Druck", c: "Konter", b: "Druck und Konter" }, w: { h: "Hände", k: "Kicks", m: "Hände und Kicks" }, s: { o: "linke Seite vorn", s: "Rechtsausleger" }, z: { g: "groß", m: "mittelgroß", k: "kompakt" }, t: { v: "viele Aktionen", s: "gezielte Treffer" }, a: { f: "Beinarbeit", k: "Kopfbewegung", d: "Deckung" }, b: { k: "Treffer zum Körper", h: "Treffer zum Kopf" }, o: { o: "nach dem Angriff raus", s: "nachsetzen" }, y: { y: "Auslagenwechsel", n: "feste Auslage" }, g: { l: "ähnliches Gewicht", m: "ähnliches Gewicht", h: "ähnliches Gewicht" } },
      kgFrom: (b) => `Gewicht aus deinem letzten Eintrag: ${{ l: "bis etwa 64 kg", m: "etwa 64–80 kg", h: "über 80 kg" }[b]}`,
    },
    en: {
      t: "Fighters with a similar style",
      sub: "A few questions about how you fight – and whom you can learn from",
      q: [
        ["d", "Which distance suits you?", { l: "Long", m: "Middle", n: "Close (inside)" }],
        ["r", "How do you like to fight?", { p: "Pressure", c: "Wait and counter", b: "Both" }],
        ["w", "What do you like to hit with?", { h: "Hands", k: "Kicks", m: "Both" }],
        ["s", "Which side is in front?", { o: "Left side in front", s: "Right side in front (southpaw)" }],
        ["z", "Your build?", { g: "Tall, long reach", m: "Medium", k: "Rather small, compact" }],
        ["t", "Your pace?", { v: "Lots of actions", s: "Few, well-placed shots" }],
        ["a", "How do you like to defend?", { f: "Footwork", k: "Head movement", d: "Guard and blocking" }],
        ["x", "Your favourite technique?", {
          boxing: { jab: "Jab", cross: "Rear straight", hook: "Hook", body: "Body hook" },
          kickboxing: { punch: "Punches", lowk: "Low kick", midk: "Body kick", highk: "High kick", teep: "Push kick (teep)", knee: "Knee", spin: "Spinning techniques" },
          taekwondo: { cut: "Cut kick with the lead leg", head: "Head kick", back: "Back or spinning kick" },
        }],
        ["b", "Where do you like to land?", { k: "To the body", h: "To the head" }],
        ["o", "What do you do after your attack?", { o: "Out or off to the side at once", s: "Stay and follow up" }],
        ["y", "Do you switch stances?", { y: "Yes, often", n: "Rarely or never" }],
        ["g", "Your weight?", { l: "Up to about 64 kg", m: "About 64–80 kg", h: "Over 80 kg" }],
      ],
      need: "Answer at least three questions – then the suggestions appear.",
      res: "These fighters suit you",
      same: "In common",
      watch: "Learn from",
      search: (n) => `Search: “${n} highlights”`,
      focus: "Matching Ringzeit focus",
      sfSet: "Train like this",
      sfRun: "Running as your focus right now.",
      sfHow: "“Train like this” sets the matching focus for 4 weeks: about two of three technique sessions carry it, volume, load and protective rules stay the same. A running focus or athletic block ends, open sessions are planned again. Change or end it any time in the profile.",
      how: "How to watch",
      howT: "Watch one round three times: 1. only the feet, 2. what happens before his attack, 3. what he does when the opponent attacks. Then take exactly one thing into your next shadow round.",
      itf: "There is no list of its own for Taekwondo ITF: the WT names help with distance and kicks; for everything else watch videos of ITF world championships in your weight class.",
      intro: [
        ["Why it helps", "A fighter of similar size, distance and way of fighting shows solutions that fit your own body – instead of copying something that only works for a completely different type."],
        ["Ask your coach", "After training, briefly ask what mattered in the drill – and write one sentence about it. More sticks than from watching alone."],
      ],
      src: "Style descriptions in our own words from widely known traits; a selection, not a complete list.",
      m: { d: { l: "long range", m: "middle range", n: "inside" }, r: { p: "pressure", c: "counter", b: "pressure and counter" }, w: { h: "hands", k: "kicks", m: "hands and kicks" }, s: { o: "left side in front", s: "southpaw" }, z: { g: "tall", m: "medium build", k: "compact" }, t: { v: "lots of actions", s: "well-placed shots" }, a: { f: "footwork", k: "head movement", d: "guard" }, b: { k: "body shots", h: "head shots" }, o: { o: "out after the attack", s: "follows up" }, y: { y: "stance switches", n: "fixed stance" }, g: { l: "similar weight", m: "similar weight", h: "similar weight" } },
      kgFrom: (b) => `Weight from your last entry: ${{ l: "up to about 64 kg", m: "about 64–80 kg", h: "over 80 kg" }[b]}`,
    },
  };
  const STY_KEYS = ["d", "r", "w", "s", "z", "t", "a", "x", "b", "o", "y"],
    // (the weight counts like the build and the distance together: speed and power belong to the class; Teil 128: the
    // favourite technique and what you do after the attack like the tempo, the target and stance switching a little less)
    STY_W = { d: 3, r: 3, w: 2, s: 2, z: 1, t: 2, a: 2, x: 2, b: 1, o: 2, y: 1, g: 3 };
  const styLg = () => (S.profile.lang === "de" ? "de" : "en");
  const stySport = () => (mainSport() === "boxing" ? "boxing" : mainSport() === "taekwondo" ? "taekwondo" : "kickboxing");
  // the questions that fit the sport: no "hands or kicks" in boxing and taekwondo, no lead side and no stance switching in
  // taekwondo (switching is normal there); no weight question when the weight is known; the techniques of your own sport
  const styQs = (lg = styLg(), sp = stySport()) =>
    STY_TXT[lg].q
      .filter(([k]) => !(sp !== "kickboxing" && k === "w") && !(sp === "taekwondo" && (k === "s" || k === "y")) && !(k === "g" && styOwnKg()))
      .map(([k, q, o]) => [k, q, k === "x" ? o[sp] : o]);
  /* the closest fighters: points per matching answer, weighted; a "both" answer counts half towards either side */
  function styleMatch(ans, sp = stySport(), disc = S.profile.disc) {
    const list = STY_F[sp] || [];
    return list
      .map((f) => {
        let pts = 0,
          max = 0;
        const same = [];
        [...STY_KEYS, "g"].forEach((k) => {
          const v = k === "g" ? ans.g || styOwnKg() : ans[k],
            fv = k === "g" ? f.kg : f[k];
          if (!v || fv == null) return;
          max += STY_W[k];
          if (v === fv) {
            pts += STY_W[k];
            same.push(k);
          } else if ((k === "r" && (v === "b" || fv === "b")) || (k === "w" && (v === "m" || fv === "m")) || ((k === "d" || k === "g") && [v, fv].includes("m"))) pts += STY_W[k] / 2;
        });
        const pct = max ? Math.round((100 * pts) / max) : 0;
        // kickboxing: a fighter of your own discipline comes first when it fits about as well
        return { f, pts, pct, same, rank: pct + (sp === "kickboxing" && f.disc && f.disc.includes(disc) ? 5 : 0) };
      })
      .sort((a, b) => b.rank - a.rank || b.pts - a.pts)
      .slice(0, 3);
  }
  /* the Ringzeit focus that fits what the fighter does best – the first of his traits whose focus is open to you (sport,
     level, limits, age); Teil 128: the signature kick first, stance switching → the weak side */
  function styFocus(f, sp = stySport()) {
    const av = new Set(sfAvail(sp).map((x) => x.k)),
      c = [
        f.x === "highk" || f.x === "head" ? "highk" : null,
        f.x === "lowk" ? "lowk" : null,
        f.d === "n" ? "inf" : null,
        f.d === "l" ? "far" : null,
        f.a === "k" ? "head" : null,
        f.r === "c" ? "iq" : null,
        f.r === "p" ? "ring" : null,
        f.y === "y" ? "weak" : null,
        f.r === "c" ? "def" : null,
        f.o === "o" ? "off" : null,
        "dist",
      ];
    return c.find((k) => k && av.has(k)) || null;
  }
  const styleRead = () => ({
    k: "styles",
    ico: '<circle cx="9" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><path d="M14 15.2c.6-.4 1.3-.6 2-.6 2.1 0 3.8 1.4 4.3 4"/>',
    get de() {
      return { t: STY_TXT.de.t, sub: STY_TXT.de.sub, secs: STY_TXT.de.intro, src: STY_TXT.de.src };
    },
    get en() {
      return { t: STY_TXT.en.t, sub: STY_TXT.en.sub, secs: STY_TXT.en.intro, src: STY_TXT.en.src };
    },
  });
  /* (Teil 128, Betreiber 19.12.2026 mit Bildschirmfoto: „sieht bisschen doof aus“) the layout of an answer row: side by side
     only while the labels fit; many options in two columns, long labels one per row – never words broken into syllables */
  function stySegCls(labels) {
    const n = labels.length,
      m = Math.max(...labels.map((l) => l.length));
    if (m > 24 || (n === 3 && m > 14) || (n === 2 && m > 18)) return " g1";
    return n >= 4 ? " g2" : "";
  }
  function styleSheetHtml(o, nx) {
    const lg = styLg(),
      T = STY_TXT[lg],
      G = t("guide"),
      sp = stySport(),
      v = (o.sty = o.sty || {}),
      qs = styQs(lg, sp);
    let h = `<h3>${esc(T.t)}</h3><p class="sub">${esc(T.sub)}</p>` + T.intro.map(([a, b]) => `<div class="gsec"><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join("");
    qs.forEach(([k, q, opts]) => {
      h += `<div class="field"><span class="lab">${esc(q)}</span><div class="seg${stySegCls(Object.values(opts))}">${Object.entries(opts)
        .map(([ok, l]) => `<button type="button" data-sty="${k}:${ok}" aria-pressed="${v[k] === ok}">${esc(l)}</button>`)
        .join("")}</div></div>`;
    });
    const ownKg = styOwnKg();
    if (ownKg) h += `<p class="sub">${esc(T.kgFrom(ownKg))}</p>`;
    const n = qs.filter(([k]) => v[k]).length;
    if (n < 3) h += `<div class="note">${esc(T.need)}</div>`;
    else {
      h += `<span class="glab">${esc(T.res)}</span>`;
      for (const m of styleMatch(v, sp)) {
        const f = m.f,
          xo = (qs.find(([k]) => k === "x") || [])[2] || {},
          same = m.same.map((k) => (k === "g" ? T.m.g.l : k === "x" ? xo[f.x] : T.m[k][f[k]])).filter(Boolean),
          fk = styFocus(f, sp),
          fn = fk ? SF_BY[fk].nm[lg === "de" ? 0 : 1] : "",
          // (Teil 128, Betreiber 19.12.2026: „anhand der Fighter-Auswahl auch sein Training umstellen“) the focus in one tap
          run = fk && sfOn(iso(today())) === fk,
          btn = fk ? (run ? `<p class="sub">${esc(T.sfRun)}</p>` : `<button type="button" class="btn sec" data-sty="sf:${fk}" style="align-self:flex-start">${esc(T.sfSet)}</button>`) : "";
        h += `<div class="gsec"><b>${esc(f.n)}</b> <small>${m.pct} %</small>${same.length ? `<p><i>${esc(T.same)}:</i> ${esc(same.join(", "))}</p>` : ""}<p><i>${esc(T.watch)}:</i> ${esc(f.watch[lg === "de" ? 0 : 1])}</p><p class="sub">${esc(T.search(f.n))}${fn ? ` · ${esc(T.focus)}: ${esc(fn)}` : ""}</p>${btn}${styCbBtn(f, sp)}</div>`;
      }
      h += `<p class="sub">${esc(T.sfHow)}</p>`;
      // (Teil 133) the combos in the style of the fighters
      if (sp !== "taekwondo") h += `<p class="sub">${esc(stycT().how)}</p>`;
      if (sp === "taekwondo" && tkdStyle() === "itf") h += `<div class="note">${esc(T.itf)}</div>`;
      h += `<div class="gsec"><b>${esc(T.how)}</b><p>${esc(T.howT)}</p></div>`;
    }
    return h + `<p class="sub gsrc">${t("src")}: ${esc(T.src)}</p><div class="acts2"><button type="button" class="btn sec" data-sx="close">${t("close")}</button><button type="button" class="btn" data-guide="${nx.k}">${G.nextRead}</button></div>`;
  }
  /* taps in the question list: only the open sheet changes, nothing is saved; a second tap clears the answer */
  function styleAction(ds) {
    const o = ui.sheet;
    if (!o || o.kind !== "guide" || o.id !== "styles") return;
    const [k, val] = String(ds.sty).split(":");
    // (Teil 128) train like him: the matching focus for 4 weeks – the usual way of setting a focus (with its rating question)
    if (k === "sf") return sfAvail().some((x) => x.k === val) ? sfAction("pick:" + val) : undefined;
    // (Teil 133) his combos into „Meine Kombis“ (the name may hold a colon? – no: everything after the first colon)
    if (k === "cb") return styCbAdd(String(ds.sty).slice(3));
    if (!STY_KEYS.includes(k) && k !== "g") return;
    o.sty = o.sty || {};
    if (o.sty[k] === val) delete o.sty[k];
    else o.sty[k] = val;
    renderSheet();
  }
