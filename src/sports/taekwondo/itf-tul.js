/* Teil 91 (Betreiber 08.12.2026): ITF knowledge after General Choi Hong-hi, Condensed Encyclopedia of Taekwon-Do (1999) –
   facts (names, number of movements, ready posture, meaning, techniques) taken from it, everything written in our own
   words; no text and no pictures from the book. Pure data: the Tul of the student grades up to the 1st Dan (the Tul of the
   exam FOR a grade, grades.js ITF_TUL), the theory of power, the five tenets, the stances and the system of sparring. */

/* [de, en] */
const RP = {
  par: ["Paralleler Bereitschaftsstand (Narani Junbi Sogi)", "Parallel ready stance (Narani Junbi Sogi)"],
  a: ["Geschlossener Bereitschaftsstand A (Moa Junbi Sogi A)", "Close ready stance A (Moa Junbi Sogi A)"],
  b: ["Geschlossener Bereitschaftsstand B (Moa Junbi Sogi B)", "Close ready stance B (Moa Junbi Sogi B)"],
  c: ["Geschlossener Bereitschaftsstand C (Moa Junbi Sogi C)", "Close ready stance C (Moa Junbi Sogi C)"],
};
/* the Tul by the grade of the exam: n = name, mv = movements, rp = ready posture, m = meaning, keys = typical
   techniques, cues = three points to watch (the third is the same idea for every Tul: power from the theory) */
export const TUL = {
  k8: {
    n: "Chon-Ji",
    mv: 19,
    rp: RP.par,
    m: [
      "„Himmel und Erde“ – der Anfang von allem. Das erste Tul hat zwei gleich gebaute Hälften, eine für den Himmel, eine für die Erde.",
      "“Heaven and earth” – the beginning of everything. The first tul has two halves built alike, one for heaven, one for earth.",
    ],
    keys: [
      "Gunnun Sogi mit Abwehr unten und Fauststoß Mitte, Niunja Sogi mit Innenunterarm-Block, Wendungen um 90° und 180°",
      "Walking stance with low block and middle punch, L-stance with inner forearm block, turns of 90° and 180°",
    ],
    cues: [
      ["Gunnun Sogi: vorderes Knie über der Ferse, hinteres Bein gestreckt", "Die andere Faust kommt bei jeder Technik an die Hüfte zurück", "Bei jeder Technik kurz ausatmen"],
      ["Walking stance: front knee over the heel, rear leg straight", "The other fist comes back to the hip with every technique", "Breathe out briefly with every technique"],
    ],
  },
  k7: {
    n: "Dan-Gun",
    mv: 21,
    rp: RP.par,
    m: ["Benannt nach Dan-Gun, dem sagenhaften Gründer Koreas (2333 v. Chr.).", "Named after Dan-Gun, the legendary founder of Korea (2333 BC)."],
    keys: [
      "Handkanten-Schutzblock im Niunja Sogi, Fauststöße hoch im Gunnun Sogi, Doppel-Unterarmblock, Abwehr nach oben, Handkantenschlag",
      "Knife-hand guarding block in L-stance, high punches in walking stance, twin forearm block, rising block, knife-hand strike",
    ],
    cues: [
      ["Niunja Sogi: etwa 70 % des Gewichts hinten", "Fauststoß hoch: Faust auf Höhe der eigenen Augen", "Schutzblock: beide Hände arbeiten, die hintere schützt den Körper"],
      ["L-stance: about 70 % of the weight on the rear leg", "High punch: fist at the height of your own eyes", "Guarding block: both hands work, the rear one covers the body"],
    ],
  },
  k6: {
    n: "Do-San",
    mv: 24,
    rp: RP.par,
    m: [
      "Künstlername des Patrioten Ahn Chang-Ho (1876–1938). Die 24 Bewegungen stehen für sein Leben, das er der Bildung und der Unabhängigkeit Koreas widmete.",
      "Pen name of the patriot Ahn Chang-Ho (1876–1938). The 24 movements stand for his life, given to education and to Korea's independence.",
    ],
    keys: [
      "Außenunterarm-Block hoch mit Gegenstoß, gerader Fingerspitzenstich, Faustrückenschlag seitlich hoch, Befreiung aus dem Griff mit Drehung, Keilblock, Vorwärtstritt, Handkantenschlag im Annun Sogi",
      "High outer forearm block with reverse punch, straight fingertip thrust, high back-fist side strike, release from a grab with a turn, wedging block, front snap kick, knife-hand strike in sitting stance",
    ],
    cues: [
      ["Fingerspitzenstich: die andere Hand liegt flach unter dem Ellbogen", "Befreiung: tief drehen, die Hüfte zieht die Hand heraus", "Annun Sogi: Knie nach außen, Gewicht gleich verteilt"],
      ["Fingertip thrust: the other hand lies flat under the elbow", "Release: turn low, the hip pulls the hand free", "Sitting stance: knees out, weight even"],
    ],
  },
  k5: {
    n: "Won-Hyo",
    mv: 28,
    rp: RP.a,
    m: ["Benannt nach dem Mönch Won-Hyo, der den Buddhismus 686 n. Chr. in das Silla-Reich brachte.", "Named after the monk Won-Hyo, who brought Buddhism to the Silla dynasty in 686 AD."],
    keys: [
      "Doppel-Unterarmblock, Handkantenschlag nach innen, Fauststoß im Gojung Sogi, Biegebereitschaftsstand mit Seitwärtstritt, Kreisblock, Vorwärtstritt tief",
      "Twin forearm block, knife-hand inward strike, punch in fixed stance, bending ready stance with side piercing kick, circular block, low front snap kick",
    ],
    cues: [
      ["Gojung Sogi: wie Niunja Sogi, aber Gewicht gleich verteilt", "Biegebereitschaftsstand: Standbein gebeugt, Knie des Trittbeins hoch – ruhig stehen, dann treten", "Kreisblock: die Hüfte dreht mit"],
      ["Fixed stance: like L-stance, but with even weight", "Bending ready stance: standing leg bent, kicking knee high – stand still, then kick", "Circular block: the hip turns with it"],
    ],
  },
  k4: {
    n: "Yul-Gok",
    mv: 38,
    rp: RP.par,
    m: [
      "Künstlername des Gelehrten Yi I (1536–1584), genannt „Konfuzius Koreas“. 38 Bewegungen für seinen Geburtsort auf dem 38. Breitengrad, das Diagramm steht für „Gelehrter“.",
      "Pen name of the scholar Yi I (1536–1584), called the “Confucius of Korea”. 38 movements for his birthplace on the 38th parallel, the diagram stands for “scholar”.",
    ],
    keys: [
      "Fauststöße im Annun Sogi (mit der Hand Maß nehmen), Vorwärtstritt mit Doppelstoß, Handflächen-Hakenblock, Ellbogenstoß in die eigene Handfläche, Seitwärtstritt, Faustrückenschlag im Kyocha Sogi, Doppel-Unterarmblock",
      "Punches in sitting stance (measuring with the hand), front snap kick with double punch, palm hooking block, elbow strike into your own palm, side piercing kick, back fist in X-stance, double forearm block",
    ],
    cues: [
      ["Maß nehmen: die Hand zeigt langsam das Ziel, dann folgt der Stoß", "Hakenblock: Handfläche greift und zieht, der Stoß kommt sofort", "Kyocha Sogi: Gewicht auf dem Standbein, der andere Fuß nur auf dem Ballen"],
      ["Measuring: the hand slowly shows the target, then the punch follows", "Hooking block: the palm catches and pulls, the punch comes at once", "X-stance: weight on the standing leg, the other foot only on the ball"],
    ],
  },
  k3: {
    n: "Joong-Gun",
    mv: 32,
    rp: RP.b,
    m: [
      "Benannt nach dem Unabhängigkeitskämpfer Ahn Joong-Gun. Die 32 Bewegungen stehen für sein Alter, als er 1910 im Gefängnis starb.",
      "Named after the independence fighter Ahn Joong-Gun. The 32 movements stand for his age when he died in prison in 1910.",
    ],
    keys: [
      "Handkanten-Block rückwärts im Niunja Sogi, Ellbogenstoß nach oben, Handflächenblock nach oben im Dwitbal Sogi, Faust-X-Block nach oben, U-Block, Winkelstoß, Seitwärtstritt",
      "Reverse knife-hand block in L-stance, upward elbow strike, palm upward block in rear foot stance, X-fist rising block, U-shape block, angle punch, side piercing kick",
    ],
    cues: [
      ["Dwitbal Sogi: fast das ganze Gewicht hinten, vorne nur der Ballen", "Ellbogen nach oben: aus dem Stand mit der Hüfte nach vorn", "U-Block im Gojung Sogi: beide Hände gleichzeitig, Körper seitlich"],
      ["Rear foot stance: almost all weight at the back, only the ball in front", "Upward elbow strike: drive forward from the hip", "U-shape block in fixed stance: both hands at once, body side on"],
    ],
  },
  k2: {
    n: "Toi-Gye",
    mv: 37,
    rp: RP.b,
    m: [
      "Künstlername des Gelehrten Yi Hwang (16. Jh.), eines Meisters des Neokonfuzianismus. 37 Bewegungen für seinen Geburtsort auf dem 37. Breitengrad, das Diagramm steht für „Gelehrter“.",
      "Pen name of the scholar Yi Hwang (16th century), a master of neo-Confucianism. 37 movements for his birthplace on the 37th parallel, the diagram stands for “scholar”.",
    ],
    keys: [
      "Fingerspitzenstich tief, Faustrückenschlag, Faust-X-Block nach unten, W-Block im Annun Sogi (mehrfach mit Wendung), Kreisblock, Kniestoß, Vorwärtstritt",
      "Low fingertip thrust, back fist, X-fist pressing block, W-shape block in sitting stance (several with turns), circular block, knee strike, front snap kick",
    ],
    cues: [
      ["W-Block-Reihe: bei jeder Wendung gleich tief im Annun Sogi bleiben", "Kniestoß: mit beiden Händen ziehen, das Knie kommt entgegen", "Faust-X-Block nach unten: aus der Hüfte drücken, Rücken gerade"],
      ["W-shape block row: stay equally low in sitting stance with every turn", "Knee strike: pull with both hands, the knee comes to meet it", "X-fist pressing block: press from the hip, back straight"],
    ],
  },
  k1: {
    n: "Hwa-Rang",
    mv: 29,
    rp: RP.c,
    m: [
      "Benannt nach der Hwa-Rang-Jugendgruppe des Silla-Reichs (frühes 7. Jh.). Die 29 Bewegungen erinnern an die 29. Infanteriedivision, in der Taekwon-Do heranreifte.",
      "Named after the Hwa-Rang youth group of the Silla dynasty (early 7th century). The 29 movements recall the 29th Infantry Division, where Taekwon-Do grew to maturity.",
    ],
    keys: [
      "Handflächen-Schiebeblock, Fauststoß im Annun Sogi, Halbkreistritt, Handkantenschlag nach unten, seitlicher Ellbogenstoß im Soojik Sogi, Seitwärtstritt, Fauststoß im Gojung Sogi",
      "Palm pushing block, punch in sitting stance, turning kick, downward knife-hand strike, side elbow thrust in vertical stance, side piercing kick, punch in fixed stance",
    ],
    cues: [
      ["Soojik Sogi: Beine gestreckt, 60 % des Gewichts hinten", "Halbkreistritt: Knie zuerst hoch, Hüfte dreht ein, Ballen trifft", "Schiebeblock: langsam und mit Spannung, Atem dabei kontrolliert"],
      ["Vertical stance: legs straight, 60 % of the weight at the back", "Turning kick: knee up first, hip turns over, the ball of the foot hits", "Pushing block: slow and with tension, breathing controlled"],
    ],
  },
  d1: {
    n: "Choong-Moo",
    mv: 30,
    rp: RP.par,
    m: [
      "Ehrenname des Admirals Yi Soon-Sin, dem das erste gepanzerte Schiff (Kobukson, 1592) zugeschrieben wird. Das Tul endet mit einem Angriff der linken Hand – Zeichen für seinen frühen Tod, bevor er sein Können ganz zeigen konnte.",
      "Honorary name of Admiral Yi Soon-Sin, credited with the first armoured ship (Kobukson, 1592). The tul ends with a left-hand attack – a sign of his early death, before he could show his full ability.",
    ],
    keys: [
      "Doppel-Handkantenblock, Handkantenschlag hoch nach vorn, gesprungener Seitwärtstritt, Kniestoß, Halbkreistritt hoch, Rückwärtstritt, U-Block, Doppel-Handflächenblock nach oben, Ende mit Fauststoß links",
      "Twin knife-hand block, high knife-hand front strike, flying side piercing kick, knee strike, high turning kick, back piercing kick, U-shape block, twin palm upward block, ending with a left punch",
    ],
    cues: [
      ["Gesprungener Seitwärtstritt: hoch springen, oben treten, weich landen", "Rückwärtstritt: über die Schulter schauen, dann gerade nach hinten", "Bis zur letzten Bewegung gleich viel Spannung"],
      ["Flying side kick: jump high, kick at the top, land softly", "Back piercing kick: look over the shoulder, then straight back", "The same tension up to the very last movement"],
    ],
  },
};
/* the Tul of a grade (the exam FOR it) and the next one; without a grade: one by the technique level */
export const tulPair = (cur, nxt) => [cur && TUL[cur] ? cur : null, nxt && TUL[nxt] ? nxt : null];

/* the theory of power: [name de, name en, ITF term, explanation de, explanation en] */
export const POWER = [
  ["Reaktionskraft", "Reaction force", "Bandong Ryok", "Die andere Hand zieht im selben Moment zur Hüfte zurück, in dem die Technik trifft – Zug und Stoß verstärken sich. Läuft der Gegner hinein, addiert sich seine Bewegung zu deiner.", "The other hand pulls back to the hip at the very moment the technique lands – pull and push strengthen each other. If the opponent runs in, his movement adds to yours."],
  ["Konzentration", "Concentration", "Jip Joong", "Die Kraft auf eine kleine Trefffläche bündeln (Faustknöchel, Handkante, Fußkante) und erst kurz vor dem Ziel ganz anspannen. Hüfte und Bauch bewegen sich einen Hauch vor Hand und Fuß.", "Focus the force on a small striking area (knuckles, knife-hand, footsword) and tense fully only just before the target. Hip and abdomen move a fraction before hand and foot."],
  ["Gleichgewicht", "Equilibrium", "Kyun Hyung", "Der Schwerpunkt liegt mittig zwischen den Füßen oder über dem Standfuß. Im Treffer bleibt die hintere Ferse am Boden; die Knie federn für schnellen Angriff und sicheres Zurückkommen.", "The centre of gravity lies midway between the feet or over the standing foot. At impact the rear heel stays on the floor; the knees spring for quick attack and safe recovery."],
  ["Atemkontrolle", "Breath control", "Hohup Jojul", "Kurz und scharf ausatmen, wenn die Technik trifft; nie im Treffer einatmen. Langsam einatmen bereitet die nächste Bewegung vor – eine Atmung pro Bewegung, außer bei fließenden Verbindungen.", "Breathe out short and sharp as the technique lands; never breathe in at impact. A slow breath in prepares the next movement – one breath per movement, except in flowing connections."],
  ["Masse", "Mass", "Zilyang", "Das Körpergewicht in die Technik bringen: Die Hüfte dreht in die Richtung der Technik, und über das Knie senkt sich der Körper im Treffer (Sinuswelle).", "Bring body weight into the technique: the hip turns in the direction of the technique, and through the knee the body sinks at impact (sine wave)."],
  ["Geschwindigkeit", "Speed", "Sokdo", "Geschwindigkeit zählt am meisten – sie geht im Quadrat in die Kraft ein. Locker bleiben bis kurz vor dem Ziel, dann ganz anspannen. Und: Den Gegner an den Augen lesen, denn eine schnelle Technik ist schneller als jede Reaktion.", "Speed counts most – it enters the power squared. Stay loose until just before the target, then tense fully. And read the opponent in the eyes, because a fast technique is quicker than any reaction."],
];

/* the five tenets: [name de, name en, ITF term, short de, short en] */
export const TENETS = [
  ["Höflichkeit", "Courtesy", "Ye Ui", "Höflich und rücksichtsvoll miteinander umgehen, Trainer, Ältere und Jüngere achten, fair und ehrlich handeln.", "Treat each other politely and with consideration, respect instructors, elders and juniors, act fairly and honestly."],
  ["Integrität", "Integrity", "Yom Chi", "Recht und Unrecht unterscheiden und dazu stehen: keine geschönten Bruchtests, keinen Gurt erbetteln, Worte und Taten passen zusammen.", "Know right from wrong and stand by it: no rigged breaking, no begging for a belt, words and deeds match."],
  ["Durchhaltevermögen", "Perseverance", "In Nae", "Ein Ziel setzen und geduldig dranbleiben – ob nächster Gurt oder eine einzelne Technik.", "Set a goal and stay with it patiently – be it the next belt or a single technique."],
  ["Selbstbeherrschung", "Self-control", "Guk Gi", "Im Sparring wie im Alltag: die Kontrolle behalten. Wer sie im Kampf verliert, gefährdet sich und den Partner.", "In sparring as in daily life: keep control. Losing it in a fight endangers you and your partner."],
  ["Unbezwingbarer Geist", "Indomitable spirit", "Baekjul Boolgool", "Bescheiden und ehrlich bleiben – und trotzdem ohne Zögern für das Richtige eintreten, auch gegen Übermacht.", "Stay modest and honest – and still stand up for what is right without hesitation, even against the odds."],
];

/* the stances: [name de, name en, ITF term, how de, how en] */
export const STANCES = [
  ["Vorwärtsstellung", "Walking stance", "Gunnun Sogi", "Eineinhalb Schulterbreiten lang, eine Schulterbreite breit. Vorderes Knie über der Ferse, hinteres Bein gestreckt, hinterer Fuß etwa 25° nach außen, Gewicht gleich verteilt.", "One and a half shoulder widths long, one shoulder width wide. Front knee over the heel, rear leg straight, rear foot about 25° out, weight even."],
  ["L-Stellung", "L-stance", "Niunja Sogi", "Füße fast im rechten Winkel, eineinhalb Schulterbreiten. Hinteres Knie über den Zehen, etwa 70 % des Gewichts hinten – der vordere Fuß ist frei zum Treten.", "Feet almost at right angles, one and a half shoulder widths. Rear knee over the toes, about 70 % of the weight at the back – the front foot is free to kick."],
  ["Reitstellung", "Sitting stance", "Annun Sogi", "Eineinhalb Schulterbreiten seitlich, Zehen nach vorn, Knie nach außen über die Fußballen, Gewicht gleich verteilt, Oberkörper aufrecht.", "One and a half shoulder widths to the side, toes forward, knees out over the balls of the feet, weight even, upper body upright."],
  ["Feste Stellung", "Fixed stance", "Gojung Sogi", "Wie die L-Stellung, aber das Gewicht gleich auf beiden Beinen – stark nach vorn und zur Seite.", "Like the L-stance, but with the weight even on both legs – strong to the front and side."],
  ["Hinterfußstellung", "Rear foot stance", "Dwitbal Sogi", "Eine Schulterbreite lang, hinteres Knie über den Zehen, fast das ganze Gewicht hinten, vorne nur der Ballen – der Vorderfuß tritt ohne Gewichtsverlagerung.", "One shoulder width long, rear knee over the toes, almost all the weight at the back, only the ball in front – the front foot kicks without shifting weight."],
  ["Senkrechte Stellung", "Vertical stance", "Soojik Sogi", "Eine Schulterbreite, Beine gestreckt, 60 % des Gewichts hinten, Zehen leicht nach innen.", "One shoulder width, legs straight, 60 % of the weight at the back, toes slightly in."],
  ["X-Stellung", "X-stance", "Kyocha Sogi", "Ein Fuß kreuzt vor oder hinter den anderen und berührt den Boden nur mit dem Ballen, das Gewicht liegt auf dem Standfuß.", "One foot crosses in front of or behind the other and touches the floor only with the ball, the weight is on the standing foot."],
];

/* the system of sparring by grade (prearranged sparring): [grades, de, en] */
export const MATSOGI = [
  ["k9–k7", "Sambo Matsogi (Drei-Schritt), auch allein", "Sambo Matsogi (three-step), also alone"],
  ["k7–k6", "Ibo Matsogi (Zwei-Schritt): Hand und Fuß im Wechsel", "Ibo Matsogi (two-step): hand and foot in turn"],
  ["k6–k5", "Ilbo Matsogi (Ein-Schritt): ein entscheidender Konter", "Ilbo Matsogi (one-step): one decisive counter"],
  ["k5–k3", "Ban Jayu Matsogi (Halbfrei): ein Austausch, frei gewählt", "Ban Jayu Matsogi (semi-free): one exchange, freely chosen"],
  ["k4–k1", "Jayu Matsogi (frei)", "Jayu Matsogi (free)"],
];
