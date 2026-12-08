/* Teil 93 (Betreiber 08.12.2026): the Taegeuk forms of the DTU student grades, like the ITF Tul (itf-tul.js). The grading
   regulations only number the forms (grades.js WT_FORM); the trigram of each form is the Kukkiwon tradition (I-Ching, the
   eight trigrams also on the Korean flag), the typical techniques are general training knowledge – all in our own words.
   No movement counts: the ways of counting differ between schools; the club decides. */
import { TASKS } from "./techniques.js";

/* by the number of the form: n = name, tri = trigram [Korean, de, en], m = idea [de, en], keys = typical techniques
   [de, en], cues = three points to watch [[de], [en]] */
export const POOMSAE = {
  1: {
    n: "Taegeuk Il Jang",
    tri: ["Keon", "Himmel", "heaven"],
    m: ["Keon – der Himmel, der Anfang von allem. Die erste Form ist einfach und offen: gehen, abwehren, stoßen.", "Keon – heaven, the beginning of everything. The first form is simple and open: walk, block, punch."],
    keys: ["Ap-seogi und Ap-kubi, Arae-makgi, Momtong-an-makgi, Momtong-jireugi, Eolgul-makgi, Ap-chagi", "Walking and front stance, low block, inside middle block, middle punch, high block, front kick"],
    cues: [
      ["Ap-kubi lang und tief, Ap-seogi wie ein natürlicher Schritt", "Die andere Faust zieht zur Hüfte, wenn die Technik trifft", "Blick zuerst in die neue Richtung"],
      ["Front stance long and low, walking stance like a natural step", "The other fist pulls to the hip as the technique lands", "Eyes to the new direction first"],
    ],
  },
  2: {
    n: "Taegeuk Ee Jang",
    tri: ["Tae", "See", "lake"],
    m: ["Tae – der See: innen fest, außen ruhig und freundlich. Die Techniken sind weich im Ablauf und fest im Ziel.", "Tae – the lake: firm inside, calm and gentle outside. The techniques are soft in motion and firm at the target."],
    keys: ["Ap-chagi mit Fauststoß danach, Eolgul-makgi, Momtong-an-makgi, Arae-makgi im Wechsel von Ap-seogi und Ap-kubi", "Front kick followed by a punch, high block, inside middle block, low block, changing between walking and front stance"],
    cues: [
      ["Nach dem Ap-chagi sicher landen, dann erst stoßen", "Ap-seogi und Ap-kubi klar unterscheiden", "Ruhiger Rhythmus, feste Endpunkte"],
      ["Land safely after the front kick, then punch", "Keep walking and front stance clearly apart", "Calm rhythm, firm end points"],
    ],
  },
  3: {
    n: "Taegeuk Sam Jang",
    tri: ["Ri", "Feuer", "fire"],
    m: ["Ri – das Feuer: lebendig und kraftvoll. Die Form wechselt zwischen schnellen Doppelstößen und Handkantentechniken.", "Ri – fire: lively and powerful. The form changes between quick double punches and knife-hand techniques."],
    keys: ["Ap-chagi mit Doppelstoß (Dubeon-jireugi), Sonnal-mok-chigi (Handkantenschlag zum Hals), Dwitkubi mit Handkantenblock", "Front kick with a double punch, knife-hand strike to the neck, back stance with knife-hand block"],
    cues: [
      ["Doppelstoß: zwei klare Treffer, nicht verwischen", "Dwitkubi: Gewicht hinten, vorderes Knie leicht gebeugt", "Die Handkante dreht erst im Ziel ein"],
      ["Double punch: two clear hits, don't blur them", "Back stance: weight at the back, front knee slightly bent", "The knife-hand turns over only at the target"],
    ],
  },
  4: {
    n: "Taegeuk Sa Jang",
    tri: ["Jin", "Donner", "thunder"],
    m: ["Jin – der Donner: Kraft und Mut, auch wenn es plötzlich ernst wird. Schwere und schnelle Techniken wechseln sich ab.", "Jin – thunder: power and courage, even when things get serious suddenly. Heavy and fast techniques take turns."],
    keys: ["Dwitkubi mit Sonnal-momtong-makgi, Pyeonsonkkeut-sewo-tzireugi (Fingerspitzenstich), Yeop-chagi, Jebipum-mok-chigi, Deung-jumeok-ap-chigi (Faustrücken)", "Back stance with knife-hand middle block, vertical spear-hand thrust, side kick, swallow-form neck strike, back-fist front strike"],
    cues: [
      ["Yeop-chagi: Hüfte dreht ganz ein, Fußkante trifft", "Fingerspitzenstich: die andere Hand liegt unter dem Ellbogen", "Schwere Technik ruhig, schnelle Technik scharf"],
      ["Side kick: the hip turns all the way, the footsword hits", "Spear-hand: the other hand lies under the elbow", "Heavy technique calm, fast technique sharp"],
    ],
  },
  5: {
    n: "Taegeuk Oh Jang",
    tri: ["Seon", "Wind", "wind"],
    m: ["Seon – der Wind: mal sanft, mal stürmisch. Weiche Bewegungen wechseln mit kraftvollen Schlägen.", "Seon – wind: sometimes gentle, sometimes stormy. Soft movements alternate with powerful strikes."],
    keys: ["Me-jumeok-naeryeo-chigi (Hammerfaust), Palkup-dollyeo-chigi und Palkup-pyojeok-chigi (Ellbogen), Yeop-chagi, Dwikkoa-seogi mit Deung-jumeok", "Hammer-fist downward strike, turning and target elbow strikes, side kick, cross stance with back fist"],
    cues: [
      ["Hammerfaust: aus der Höhe fallen lassen, im Ziel fest", "Ellbogen in die eigene Hand: Hüfte dreht mit", "Dwikkoa-seogi: Gewicht auf dem vorderen Bein"],
      ["Hammer fist: let it fall from above, firm at the target", "Elbow into your own hand: the hip turns with it", "Cross stance: weight on the front leg"],
    ],
  },
  6: {
    n: "Taegeuk Yuk Jang",
    tri: ["Gam", "Wasser", "water"],
    m: ["Gam – das Wasser: fließt um jedes Hindernis. Die Form verlangt ruhigen Fluss und Ausdauer.", "Gam – water: flows around every obstacle. The form asks for a calm flow and stamina."],
    keys: ["Dollyeo-chagi, Hansonnal-eolgul-bitureo-makgi (Handkanten-Drehblock), Arae-hecheo-makgi, Batangson-momtong-makgi", "Roundhouse kick, single knife-hand twist block high, low spreading block, palm block"],
    cues: [
      ["Dollyeo-chagi: Knie zuerst hoch, Standfuß dreht mit", "Langsame Abwehr mit Spannung, dann wieder Tempo", "Gleichmäßig atmen – der Fluss reißt nicht ab"],
      ["Roundhouse kick: knee up first, the standing foot turns", "Slow block with tension, then speed again", "Breathe evenly – the flow does not break"],
    ],
  },
  7: {
    n: "Taegeuk Chil Jang",
    tri: ["Gan", "Berg", "mountain"],
    m: ["Gan – der Berg: Ruhe und Standfestigkeit; wissen, wann man geht und wann man bleibt.", "Gan – the mountain: calm and steadiness; knowing when to move and when to stand."],
    keys: ["Beom-seogi (Katzenstand), Batangson-momtong-an-makgi, Mureup-chigi (Kniestoß), Gawi-makgi (Scherenblock), Juchum-seogi mit Seitstoß, Bo-jumeok", "Cat stance, palm inside block, knee strike, scissors block, horse stance with side punch, covered fist"],
    cues: [
      ["Beom-seogi: fast das ganze Gewicht hinten", "Kniestoß: mit beiden Händen ziehen, Knie kommt entgegen", "Ruhige Stellungen, dann explosive Technik"],
      ["Cat stance: almost all the weight at the back", "Knee strike: pull with both hands, the knee comes to meet it", "Calm stances, then an explosive technique"],
    ],
  },
  8: {
    n: "Taegeuk Pal Jang",
    tri: ["Gon", "Erde", "earth"],
    m: ["Gon – die Erde: Grundlage und Abschluss. Die letzte Taegeuk-Form fasst vieles zusammen und bereitet auf den Dan vor.", "Gon – the earth: foundation and completion. The last Taegeuk form brings much together and prepares for the dan."],
    keys: ["Dubal-dangsang-ap-chagi (gesprungener Doppel-Vorwärtstritt), Oesanteul-makgi (Bergblock), Dangyeo-teok-jireugi, Palkup-dollyeo-chigi, Dwitkubi mit Doppel-Unterarmblock", "Jumping double front kick, mountain block, pulling punch from below, turning elbow strike, back stance with double forearm block"],
    cues: [
      ["Gesprungener Doppeltritt: hoch springen, weich landen", "Bergblock: Kopf dreht mit in die Blockrichtung", "Bis zur letzten Bewegung gleiche Spannung"],
      ["Jumping double kick: jump high, land softly", "Mountain block: the head turns with the block", "The same tension up to the very last movement"],
    ],
  },
};

/* one form round per Taegeuk – only in technique units without a partner (08-plan.js formRound), never in the sparring
   picks (tul) */
TASKS.push(
  ...Object.entries(POOMSAE).map(([k, x]) => ({
    id: "tk_form_" + k,
    sport: "taekwondo",
    style: "wt",
    light: true,
    tul: k,
    de: [
      x.n,
      `${x.n} (${x.tri[0]} – ${x.tri[1]}): einmal langsam Bewegung für Bewegung, dann zweimal im Tempo. Worauf es ankommt: ${x.cues[0].join(" · ")}. B schaut zu und achtet auf Stand und Blick, dann tauschen.`,
      `${x.n} (${x.tri[0]} – ${x.tri[1]}): einmal langsam Bewegung für Bewegung, dann zweimal im Tempo. Worauf es ankommt: ${x.cues[0].join(" · ")}.`,
    ],
    en: [
      x.n,
      `${x.n} (${x.tri[0]} – ${x.tri[2]}): once slowly movement by movement, then twice at speed. What matters: ${x.cues[1].join(" · ")}. B watches stance and eyes, then swap.`,
      `${x.n} (${x.tri[0]} – ${x.tri[2]}): once slowly movement by movement, then twice at speed. What matters: ${x.cues[1].join(" · ")}.`,
    ],
  })),
);
