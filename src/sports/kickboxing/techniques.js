/* Kickboxing techniques (WAKO disciplines LC, KL, FC, K1): names [de, en], technique groups, the disciplines with leg
   kicks and the technique themes. Pure data. The combos are built by movement rules in the app (08g-flow.js, Teil 43);
   the fixed combo lists are gone (26.11.2026). */
export const TECH = {
  jab: ["Jab", "Jab"],
  cross: ["Cross", "Cross"],
  jabb: ["Jab Körper", "Jab body"],
  crossb: ["Cross Körper", "Cross body"],
  hook: ["Haken", "Hook"],
  hookb: ["Körperhaken", "Body hook"],
  upper: ["Uppercut", "Uppercut"],
  front: ["Frontkick Körper", "Front kick body"],
  round: ["Roundhouse Körper", "Roundhouse body"],
  roundh: ["High Kick Kopf", "High kick head"],
  side: ["Sidekick Körper", "Side kick body"],
  back: ["Backkick gedreht Körper", "Spinning back kick body"],
  hookk: ["Hook-Kick Kopf", "Hook kick head"],
  axe: ["Axe-Kick Kopf", "Axe kick head"],
  brazil: ["Brazilian Kick Kopf", "Brazilian kick head"],
  shook: ["Spinning Hook Kick Kopf", "Spinning hook kick head"],
  tornado: ["Tornado Kick Kopf", "Tornado kick head"],
  dblk: ["Doppelkick Körper–Kopf (gleiches Bein)", "Double kick body–head (same leg)"],
  jback: ["Gesprungener Backkick gedreht Körper", "Jumping spinning back kick body"],
  swfront: ["Switch-Frontkick Körper (gewechseltes Bein)", "Switch front kick body (switched leg)"],
  jshook: ["Gesprungener Spinning Hook Kick Kopf", "Jumping spinning hook kick head"],
  jknee: ["Gesprungenes Knie Kopf", "Flying knee head"],
  sweep: ["Fußfeger", "Foot sweep"],
  lowk: ["Low Kick Oberschenkel", "Low kick thigh"],
  knee: ["Knie Körper", "Knee body"],
  // (Teil 156, Betreiber 31.12.2026: „Abtauchen ist mir zu neutral“) the slip goes against the straight punch, ducking under
  // the hook is its own defence (duck: „Abtauchen unter dem Haken“, a small roll)
  // (Teil 156, Betreiber: „diese Unterscheidung und Definition in der ganzen App“) the slip always names its side: outside
  // (the safe side, away from his other hand) or inside (between his arms – only with a counter at once)
  slip: ["Slip nach außen", "Slip outside"],
  slipx: ["Slip nach außen, dabei Cross", "Slip outside with a cross"],
  step: ["Seitschritt", "Side step"],
  block: ["Block", "Block"],
  // Teil 87 (08.12.2026): what comes before the combination in the tactical foci – no strike, no side
  feint: ["Finte", "Feint"],
  cut: ["Weg abschneiden", "Cut off"],
  // Teil 88 (Wallace): the knee comes up as for a kick – then the real technique
  fakek: ["Kick antäuschen", "Fake a kick"],
  // Teil 99 (Betreiber 14.12.2026, Einflüsse aus dem Savate, nur Kickbox-Namen): Light and Full Contact only – the lead
  // leg out of a skip step (the rear foot closes up to the lead foot, the lead foot kicks), long range
  skside: ["Sidekick mit Nachstellschritt Körper", "Skip side kick body"],
  skround: ["Roundhouse mit Nachstellschritt Körper", "Skip roundhouse body"],
  skroundh: ["Roundhouse mit Nachstellschritt Kopf", "Skip roundhouse head"],
  // Teil 103 (Betreiber 14.12.2026): out of the lead roundhouse a switch jump – the rear leg kicks to the head in the air
  jround: ["Roundhouse gesprungen Kopf (Wechselsprung)", "Jumping switch roundhouse head"],
  jfront: ["Frontkick gesprungen Körper (Wechselsprung)", "Jumping switch front kick body"],
  /* Teil 114 (Betreiber 15.12.2026: „weitere Kick-Techniken“, WAKO-Regeln): the low kick to the inside of the thigh
     (Kick Light, K1), the calf kick (K1 only – Kick Light forbids kicks below the knee), the side kick to the head, the
     crescent kicks inside and outside to the head, the switch roundhouse to the body */
  lowki: ["Low Kick innen Oberschenkel", "Inside low kick thigh"],
  calf: ["Calf Kick Wade", "Calf kick"],
  sideh: ["Sidekick Kopf", "Side kick head"],
  incr: ["Innen-Sichelkick Kopf", "Inside crescent kick head"],
  outcr: ["Außen-Sichelkick Kopf", "Outside crescent kick head"],
  swround: ["Switch-Roundhouse Körper (gewechseltes Bein)", "Switch roundhouse body (switched leg)"],
  /* Teil 132 (Betreiber 21.12.2026: „Baue auch alle Defensiv- und Fußarbeitselemente dazu, ich möchte komplette Kombis
     erstellen“) – only for own combos: the generated combos never pick them (no movement rule, 08g-flow.js) */
  slipin: ["Slip nach innen", "Slip inside"],
  duck: ["Abtauchen unter dem Haken", "Duck under the hook"],
  weave: ["Pendeln", "Bob and weave"],
  roll: ["Schulterrolle", "Shoulder roll"],
  lean: ["Zurücklehnen", "Lean back"],
  parry: ["Parieren", "Parry"],
  cover: ["Doppeldeckung", "Double guard"],
  deflect: ["Ableiten", "Deflect"],
  check: ["Checken", "Check"],
  jam: ["Kick mit dem Knie stoppen", "Jam the kick"],
  stepin: ["Schritt vor", "Step in"],
  stepbk: ["Schritt zurück", "Step back"],
  angle: ["Schräg raus (V-Schritt)", "Angle off (V-step)"],
  pivot: ["Drehschritt", "Pivot"],
  swst: ["Auslage wechseln", "Switch stance"],
  /* Teil 136 (Betreiber 22.12.2026, Fighter-Erweiterung): the defensive side kick (stop kick: lean back, knee up, the
     opponent runs into it – Wallace), the leg that stays up between two kicks of the same leg (no setting down), and the
     spinning backfist (K1 only – WAKO: Light Contact, Kick Light, Full Contact forbid every backfist). Only for own combos
     and fighter combos: the generated combos never pick them (no movement rule, 08g-flow.js) */
  sided: ["Sidekick defensiv Körper", "Defensive side kick body"],
  legup: ["Bein bleibt oben", "Leg stays up"],
  sbf: ["Backfist gedreht Kopf", "Spinning backfist head"],
};
export const KICKS = new Set([
  "front",
  "round",
  "roundh",
  "side",
  "back",
  "hookk",
  "axe",
  "brazil",
  "shook",
  "tornado",
  "dblk",
  "jback",
  "jshook",
  "swfront",
  "sweep",
  "lowk",
  "knee",
  "jknee",
  "skside",
  "skround",
  "skroundh",
  "jround",
  "jfront",
  "lowki",
  "calf",
  "sideh",
  "incr",
  "outcr",
  "swround",
  "sided",
]);
export const STRIKE = new Set(["jab", "cross", "jabb", "crossb", "hook", "hookb", "upper", "sbf", ...KICKS]);
/* (Teil 99: the skip step is a small hop on the standing leg – not with a knee or ankle limit) */
export const RISKY = new Set(["back", "hookk", "brazil", "shook", "tornado", "dblk", "jback", "jshook", "sweep", "lowk", "knee", "jknee", "skside", "skround", "skroundh", "jround", "jfront", "lowki", "calf", "incr", "outcr", "legup", "sbf"]);
/* demanding spinning and jumping techniques – not in kids mode (Teil 114: + the crescent kicks to the head) */
export const ADV = new Set(["brazil", "shook", "tornado", "jknee", "dblk", "jback", "jshook", "jround", "jfront", "incr", "outcr", "sbf"]);
/* the disciplines with leg kicks (low kick; K1 also knees) – the combos themselves come from the movement builder
   (src/app/08g-flow.js, Teil 43) */
export const EXTRA = { kl: true, k1: true };

/* Technique themes — chosen automatically and balanced; the movement builder turns them into rules (start, finish …),
   in partner units they are the visible theme of the unit (Teil 43) */
export const THEMES = [
  {
    id: "startJab",
    tag: "hand",
    ap: (c) => (c[0] === "jab" ? c : ["jab", ...c]),
  },
  {
    id: "doubleJab",
    tag: "hand",
    ap: (c) => ["jab", "jab", ...c.filter((x, i) => !(i < 2 && x === "jab"))],
  },
  {
    id: "bodyHead",
    tag: "mix",
    ap: (c) => [...c.filter((x) => !["roundh", "hookb", "round"].includes(x)).slice(0, 2), "hookb", "roundh"],
  },
  {
    id: "frontStart",
    tag: "kick",
    kick: true,
    ap: (c) => (c[0] === "front" ? c : ["front", ...c.filter((x) => x !== "front")]),
  },
  {
    id: "sideOpener",
    tag: "kick",
    kick: true,
    ap: (c) => ["side", ...c.filter((x) => x !== "side")],
  },
  {
    id: "headFinish",
    tag: "kick",
    kick: true,
    ap: (c) => [...c.filter((x) => x !== "roundh"), "roundh"],
  },
  {
    id: "sweepFinish",
    tag: "kick",
    risky: true,
    lvl: 1,
    ap: (c) => [...c.filter((x) => x !== "sweep"), "sweep"],
  },
  {
    id: "lowFinish",
    tag: "kick",
    kick: true,
    risky: true,
    disc: ["kl", "k1"],
    ap: (c) => [...c.filter((x) => x !== "lowk"), "lowk"],
  },
  /* Teil 113 (Betreiber 15.12.2026, goal „Low Kicks setzen und abwehren“): the low kick set up with the hands, then out –
     only through the goal (goal: 1), never in the automatic rotation */
  {
    id: "lowSet",
    tag: "kick",
    risky: true,
    goal: 1,
    disc: ["kl", "k1"],
  },
  /* Teil 99 (Betreiber 14.12.2026): Light and Full Contact take in the long range of the savate – open with the lead leg
     out of the skip step, and land the kick, then the hands at once (foot–fist); from Kurze Kombinationen sicher on, like
     the skip-step kicks themselves */
  {
    id: "skipOpener",
    tag: "kick",
    kick: true,
    risky: true,
    lvl: 1,
    disc: ["lc", "fc"],
    ap: (c) => ["skside", ...c.filter((x) => x !== "skside")],
  },
  {
    id: "kickPunch",
    tag: "mix",
    kick: true,
    lvl: 1,
    disc: ["lc", "fc"],
    ap: (c) => c,
  },
  {
    id: "kneeFinish",
    tag: "mix",
    risky: true,
    disc: ["k1"],
    ap: (c) => [...c.filter((x) => x !== "knee"), "knee"],
  },
];

