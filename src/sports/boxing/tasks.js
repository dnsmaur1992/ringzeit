/* Task sparring for boxing (Aufgabensparring), same shape as the kickboxing tasks:
   de/en = [title, partner text, solo text (null = partner only)]. sport: "boxing" keeps them apart from the kickboxing
   tasks. lvl = minimum level, gear = needs a partner and full protection, light = allowed in taper/recovery weeks and
   exam preparation. Restrictions that hold for A and B alike are in the text. Pure data. */
export const BOX_TASKS = [
  {
    id: "bx_lead", sport: "boxing", light: true,
    de: ["Nur Führhand", "Beide boxen nur mit der Führhand: Jab, Führhaken, Abstand und Beinarbeit. Kontrolliert, kein Schlag mit Wucht.", "Nur Jab und Führhand mit Beinarbeit gegen einen vorgestellten Gegner."],
    en: ["Lead hand only", "Both box with the lead hand only: jab, lead hook, distance and footwork. Controlled, nothing with force.", "Jab and lead hand only, with footwork against an imagined opponent."],
  },
  {
    id: "bx_attdef", sport: "boxing", light: true,
    de: ["Angriff & Verteidigung", "A greift an, B verteidigt nur mit Meiden, Parieren und Beinarbeit. Nach 3–5 Aktionen Rollen tauschen.", "Greife einen vorgestellten Gegner an, dann verteidige gegen seine Antwort: Meiden und Beinarbeit."],
    en: ["Attack & defence", "A attacks, B defends only with slips, parries and footwork. Swap roles every 3–5 exchanges.", "Attack an imagined opponent, then defend against his answer: slips and footwork."],
  },
  {
    id: "bx_counter", sport: "boxing", light: true, lvl: 1,
    de: ["Konter nach Meiden", "A greift an, B meidet (Slip nach außen, Abtauchen unter dem Haken, Parieren) und kontert sofort. Nach 3–5 Aktionen tauschen.", "Stell dir einen Angriff vor: meiden, dann sofort kontern."],
    en: ["Counter after slipping", "A attacks, B slips or parries and counters straight away. Swap every 3–5 exchanges.", "Picture an attack: slip or parry, then counter straight away."],
  },
  {
    id: "bx_bodyhead", sport: "boxing", light: true,
    de: ["Körper, dann Kopf", "Erst zum Körper, dann zum Kopf – zum Beispiel Körperhaken, dann Führhaken. Kontrolliert.", "Erst zum Körper, dann zum Kopf – zum Beispiel Körperhaken, dann Führhaken."],
    en: ["Body, then head", "Body first, then head – e.g. body hook, then lead hook. Controlled.", "Body first, then head – e.g. body hook, then lead hook."],
  },
  {
    id: "bx_pressure", sport: "boxing", lvl: 1,
    de: ["Druck & Rückwärts", "A macht Druck nach vorn, B arbeitet rückwärts und seitlich mit Jab und Beinarbeit. Nach 3–5 Aktionen tauschen.", "Abwechselnd 20 s nach vorn drücken und 20 s rückwärts mit Jab und Seitschritten arbeiten."],
    en: ["Pressure & retreat", "A pushes forward, B moves back and sideways with the jab and footwork. Swap every 3–5 exchanges.", "Alternate 20 s pressing forward and 20 s moving back with the jab and side steps."],
  },
  {
    id: "bx_corner", sport: "boxing", lvl: 1,
    de: ["Raus aus der Ecke", "B startet in der Ringecke und befreit sich mit Beinarbeit und Konter. Danach tauschen.", null],
    en: ["Out of the corner", "B starts in the ring corner and escapes with footwork and counters. Then swap.", null],
  },
  {
    id: "bx_halfdist", sport: "boxing", lvl: 1,
    de: ["Halbdistanz", "Arbeit auf kurzer Distanz mit Haken und Uppercuts, ohne Festhalten (kein Clinch). Nach jeder Aktion lösen und Abstand herstellen.", null],
    en: ["Half distance", "Work at short range with hooks and uppercuts, no holding (no clinch). Break off and reset after every exchange.", null],
  },
  {
    id: "bx_first", sport: "boxing", light: true, lvl: 1,
    de: ["Erster Treffer", "Der erste saubere Treffer zählt – kurz trennen, neu beginnen. Leichter Kontakt, wer hat am Ende der Runde mehr?", null],
    en: ["First clean hit", "The first clean hit scores – break, then restart. Light contact, who has more at the end of the round?", null],
  },
  // Teil 87 (08.12.2026): feints, cutting off, reading the opponent, aiming and distance
  {
    id: "bx_feint", sport: "boxing", light: true,
    de: ["Finten & Täuschen", "Jede Aktion beginnt mit einer Finte – Kopf, Schulter oder ein angedeuteter Schlag. B versucht, nicht darauf hereinzufallen, und merkt sich, worauf er reagiert hat. Nach 3–5 Aktionen tauschen.", "Vor jeder Kombination eine Finte: Kopf oder Schulter zucken, einen Schlag andeuten – dann die echte Technik."],
    en: ["Feints & fakes", "Every action starts with a feint – head, shoulder or a hinted punch. B tries not to fall for it and notes what he reacted to. Swap every 3–5 exchanges.", "A feint before every combination: twitch your head or shoulder, hint a punch – then the real technique."],
  },
  {
    id: "bx_cutring", sport: "boxing",
    de: ["Ring abschneiden", "B weicht kreisend aus. A läuft nicht hinterher, sondern schneidet mit Seitschritten den Weg ab und stellt B am Seil – erst dann eine kurze, kontrollierte Kombination. Nach 30–40 s tauschen.", "Stell dir einen Gegner vor, der kreisend ausweicht: nicht hinterherlaufen, mit Seitschritten den Weg abschneiden, dann die Kombination."],
    en: ["Cutting off the ring", "B circles away. A does not chase but cuts off the way with side steps and traps B at the ropes – only then a short, controlled combination. Swap after 30–40 s.", "Picture an opponent circling away: don't chase, cut off his way with side steps, then the combination."],
  },
  {
    id: "bx_scout", sport: "boxing", lvl: 1,
    de: ["Lesen, dann treffen", "Erste Rundenhälfte nur testen – Finten und Jab – und merken, wie B reagiert: weicht er zurück, blockt er, kontert er? Zweite Hälfte: genau diese Reaktion ausnutzen. Nächste Runde Rollen tauschen.", "Erste Rundenhälfte nur Finten und Jab, locker und lesend. Zweite Hälfte mit vollen Kombinationen angreifen."],
    en: ["Read, then hit", "First half of the round only test – feints and jab – and note how B reacts: does he step back, block, counter? Second half: use exactly that reaction. Swap roles next round.", "First half of the round only feints and jab, loose and reading. Second half attack with full combinations."],
  },
  {
    id: "bx_sharp", sport: "boxing", light: true,
    de: ["Zielschießen", "Ohne Kraft, nur leichter Kontakt. Vor der Runde ein Ziel festlegen – zum Beispiel nur Körper oder nur der Jab zum Kopf. A erzwingt mit Finten und Beinarbeit die Lücke und trifft genau dort. Nach 3–5 Aktionen tauschen.", "Ein Ziel pro Runde festlegen – Körper oder Kopf – und jeden Schlag genau dorthin. Genauigkeit vor Kraft."],
    en: ["Sharpshooting", "No power, light contact only. Pick one target before the round – e.g. only the body or only the jab to the head. A creates the opening with feints and footwork and hits exactly there. Swap every 3–5 exchanges.", "Pick one target per round – body or head – and put every punch exactly there. Accuracy before power."],
  },
  {
    id: "bx_distance", sport: "boxing", lvl: 1,
    de: ["Distanz lesen", "B geht während der Aktion von A unerwartet zurück oder kommt entgegen. A passt die laufende Aktion an: Der Abstand wird größer – Schritt und Jab, er wird kleiner – Haken und Uppercut. Nach 3–5 Aktionen tauschen.", "Eine Kombination beginnen und mittendrin die Distanz wechseln: Schritt zurück – Jab, Schritt vor – Haken."],
    en: ["Reading distance", "B unexpectedly steps back or comes forward during A's action. A adapts what he is doing: the gap grows – step and jab, it shrinks – hooks and uppercut. Swap every 3–5 exchanges.", "Start a combination and change the distance halfway: step back – jab, step in – a hook."],
  },
  // Teil 88 (08.12.2026): leading the guard and keeping the distance
  {
    id: "bx_condition", sport: "boxing", lvl: 1,
    de: ["Gegner lenken", "A schlägt drei-, viermal denselben Schlag zum Körper – zum Beispiel den Jab –, bis B die Deckung senkt. Dann aus derselben Bewegung zum Kopf. Leichter Kontakt. Nach 3–5 Aktionen tauschen.", "Dreimal derselbe Schlag zum Körper, beim vierten Mal aus derselben Bewegung zum Kopf."],
    en: ["Leading the guard", "A throws the same punch to the body three or four times – e.g. the jab – until B drops his guard. Then from the same movement to the head. Light contact. Swap every 3–5 exchanges.", "Three times the same punch to the body, the fourth time from the same movement to the head."],
  },
  {
    id: "bx_range", sport: "boxing", light: true,
    de: ["Distanz halten", "Bleib so weit weg, dass B dich ohne Schritt nicht erreicht. Nur zum Treffen kurz rein, sofort wieder raus – im Zweifel zurück. Nach einer Minute tauschen.", "Bleib außerhalb der Reichweite eines gedachten Gegners: nur zum Treffen rein, sofort wieder raus – im Zweifel zurück."],
    en: ["Keeping your distance", "Stay far enough away that B cannot reach you without a step. Only step in to hit, straight back out – when in doubt, back up. Swap after a minute.", "Stay out of an imagined opponent's reach: only step in to hit, straight back out – when in doubt, back up."],
  },
  {
    id: "bx_free", sport: "boxing", lvl: 1, gear: true, touch: true,
    de: ["Freies Touch-Sparring", "Frei boxen mit höchstens 30–40 % Schlaghärte, Partner und volle Schutzausrüstung. Freies Sparring nur nach Absprache mit deinem Trainer und unter Aufsicht.", null],
    en: ["Free touch sparring", "Box freely at no more than 30–40 % hitting power, with a partner and full protective gear. Free sparring only in agreement with your coach and under supervision.", null],
  },
];
