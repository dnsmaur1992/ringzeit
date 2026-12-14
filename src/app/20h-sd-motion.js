  /* ============ Teil 101 (Betreiber 14.12.2026): self-defence of the kickboxing grading as a step-by-step animation ============
     Every self-defence item of the grading (except the circle with several attackers, a top view) moves through the steps
     of its suggested solution: you (light) and the attacker (grey) go from pose to pose, the step being shown is marked in
     the list below. Slow on purpose – it shows the idea of the release, the club's own solution has priority. Common
     teaching practice in our own words, checked against the release principles in Choi's Condensed Encyclopedia (Hosin Sul:
     push rather than pull, against the thumb, block the arm and not the weapon, move away from where the blade points) and
     the 19th-century savate manual of Devost/Leboucher (headlock and bear hug: head out under the arm, forearm or palm
     under the chin to make space); their rough street techniques (head butts, thumbs to the throat, hair) are left out.
     A frame: [step, { part index: changes }, props?, drawing order?] – the changes add up from the start picture (SDSK) on; "=" replaces
     the whole pose. The still picture with its arrow stays for reduced motion. */
  const sdG = (x, o = {}) => ({ h: [x + 4, 38], s: [x, 62], p: [x - 2, 96], w: [x + 14, 50], W: [x + 16, 54], f: [x + 12, 148], F: [x - 12, 148], ea: [0, 1], EA: [0, 1], ka: [1, -0.3], KA: [1, 0], ...o });
  const sdGL = (x, o = {}) => ({ h: [x - 4, 38], s: [x, 62], p: [x + 2, 96], w: [x - 14, 50], W: [x - 16, 54], f: [x - 12, 148], F: [x + 12, 148], ea: [0, 1], EA: [0, 1], ka: [-1, -0.3], KA: [-1, 0], ...o });
  // the attacker standing loose after the release (facing left / facing right)
  const sdLoose = (x) => ({ ...ATK, h: [x, 36], s: [x, 60], p: [x, 94], f: [x - 6, 148], F: [x + 6, 148], w: [x - 8, 98], W: [x - 4, 100], ea: [0, 1], EA: [0, 1] });
  const sdLooseR = (x) => st({ h: [x, 36], s: [x, 60], p: [x, 94], f: [x + 6, 148], F: [x - 6, 148], w: [x + 6, 98], W: [x + 2, 100] });
  // lying on the back (head left), getting up technically: one hand behind, the leg pulled through
  const SD_UP = { s: [72, 104], p: [86, 130], h: [66, 82], f: [110, 148], F: [72, 148], ka: [1, -1], KA: [1, -0.4], w: [60, 140], W: [100, 94], ea: [-1, 0], EA: [0, -1] };
  /* the start pictures of the four items that had none (front view where the attacker stands at your side) */
  const SD_FRONT = { h: [114, 36], s: [114, 60], p: [114, 94], f: [104, 148], F: [124, 148], ka: [-1, 0], KA: [1, 0], w: [104, 96], W: [124, 96], ea: [-1, 0], EA: [1, 0] };
  Object.assign(SDSK, {
    /* choke from the side: chin to the shoulder, the arm on his side straight up, turn towards him */
    "1.sd.2": {
      parts: [
        ["d", { ...SD_FRONT, h: [118, 40] }],
        ["a", { ...ATK, h: [150, 38], w: [124, 54], W: [128, 58], ea: [0, 1], EA: [0, 1] }],
      ],
      arrow: [
        [92, 100],
        [92, 26],
      ],
    },
    /* ear or hair grab: press the hand onto your head, go with the pull */
    "1.sd.3": {
      parts: [
        ["d", st({ h: [108, 38], s: [106, 62], p: [104, 96], w: [112, 26], W: [106, 28], ea: [0, -1], EA: [0, -1], f: [114, 148], F: [94, 148] })],
        ["a", { ...ATK, h: [148, 38], w: [114, 30], W: [146, 96], ea: [0, 1] }],
      ],
      arrow: [
        [78, 70],
        [100, 70],
      ],
    },
    /* wrist grab: elbow towards him, turn out against the thumb */
    "2.sd.3": {
      parts: [
        ["d", st({ h: [106, 38], s: [104, 62], p: [102, 96], w: [132, 78], W: [118, 52], f: [114, 148], F: [92, 148], ea: [0, 1], EA: [0, 1] })],
        ["a", { ...ATK, w: [132, 78], W: [146, 88], ea: [0, 1], EA: [0, 1] }],
      ],
      arrow: [
        [134, 100],
        [126, 56],
      ],
    },
    /* bear hug from the side: weight low, elbow into his body, push his head away */
    "3.sd.2": {
      parts: [
        ["d", { ...SD_FRONT, w: [102, 90], W: [126, 90] }],
        ["a", { ...ATK, h: [146, 40], s: [146, 64], p: [152, 98], w: [118, 88], W: [122, 90], ea: [0, 1], EA: [0, 1] }],
      ],
      arrow: [
        [76, 120],
        [76, 140],
      ],
    },
  });
  const SDA = {
    "1.sd.0": [
      [0, { 0: { h: [106, 44] } }],
      [1, { 0: { p: [98, 96], s: [100, 62], h: [102, 44], f: [90, 148], F: [106, 148], W: [100, 19], EA: [1, 0] }, 1: { w: [112, 52], W: [116, 56] } }],
      [2, { 0: { s: [104, 64], h: [108, 46], W: [132, 74], EA: [1, -1] }, 1: { w: [128, 80], W: [132, 82], h: [148, 40] } }],
      [3, { 0: { s: [108, 62], h: [112, 40], w: [146, 64], ea: [0, 1], W: [118, 50], EA: [0, 1] }, 1: { h: [154, 38], w: [140, 86], W: [144, 88] } }],
      [3, { 0: { "=": sdG(78) }, 1: { "=": sdLoose(150) } }],
    ],
    "1.sd.1": [
      [0, { 1: { w: [134, 60], W: [132, 62], ea: [0, -1], EA: [0, -1], h: [132, 42] } }],
      [1, { 1: { W: [128, 19], EA: [-1, 0] } }],
      [2, { 1: { "=": sdGL(128, { h: [126, 40], W: [104, 66], EA: [-1, -1], w: [118, 54] }) }, 0: { W: [122, 72] }, 2: { w: [118, 74] } }],
      [3, { 1: { w: [108, 76], ea: [1, 1] } }],
      [3, { 1: { "=": sdGL(164) }, 0: { "=": sdLooseR(102) }, 2: { "=": sdLooseR(102) } }],
    ],
    "1.sd.2": [
      [0, { 0: { h: [122, 42], s: [116, 62] } }],
      [1, { 0: { W: [128, 18], EA: [1, 0] } }],
      [2, { 0: { "=": sdG(112, { h: [118, 42], W: [146, 74], EA: [1, -1], w: [124, 52] }) }, 1: { w: [136, 82], W: [140, 84] } }],
      [3, { 0: { w: [150, 70], ea: [0, 1], W: [126, 52], EA: [0, 1] }, 1: { h: [154, 38] } }],
      [3, { 0: { "=": sdG(84) }, 1: { "=": sdLoose(152) } }],
    ],
    "1.sd.3": [
      [0, { 0: { w: [112, 24], W: [108, 26] } }],
      [1, { 0: { h: [116, 40], s: [112, 64], p: [106, 96], f: [120, 148] }, 1: { w: [120, 30] } }],
      [2, { 0: { f: [132, 108], ka: [1, -1] } }],
      [3, { 0: { "=": sdG(108, { w: [126, 62], W: [122, 64] }) }, 1: { w: [126, 64] } }],
      [3, { 0: { "=": sdG(80) }, 1: { "=": sdLoose(150) } }],
    ],
    "2.sd.0": [
      [0, { 1: { h: [140, 92] } }],
      [1, { 1: { w: [146, 98], ea: [0, 1] } }],
      [2, { 1: { W: [150, 36], EA: [0, -1] }, 0: { h: [152, 32], s: [148, 58] }, 2: { s: [148, 58] } }],
      [3, { 1: { "=": sdG(112, { W: [146, 42], EA: [0, -1] }) }, 2: { w: [128, 82] }, 0: { h: [150, 34] } }],
      [3, { 1: { "=": sdG(84) }, 0: { "=": sdLooseR(150) }, 2: { "=": sdLooseR(150) } }],
    ],
    "2.sd.1": [
      [0, { 1: { w: [140, 62], W: [136, 64], ea: [0, -1], EA: [0, -1], h: [132, 46] }, 2: { w: [140, 62] } }],
      [1, { 1: { p: [124, 104], s: [126, 70], h: [132, 50], f: [140, 148], F: [116, 148], ka: [1, -1] }, 2: { w: [138, 66] }, 0: { W: [124, 70] } }],
      [2, { 1: { W: [106, 82], EA: [0, 1] } }],
      [3, { 1: { h: [124, 72], s: [118, 86], p: [116, 110], ka: [1, -1], KA: [1, -1], f: [130, 148], F: [100, 148] }, 2: { w: [132, 74] } }],
      [3, { 1: { "=": sdGL(168) }, 0: { "=": sdLooseR(104) }, 2: { "=": sdLooseR(104) } }],
    ],
    "2.sd.2": [
      [0, { 1: { w: [140, 84], W: [136, 86], ea: [0, 1], EA: [0, 1] }, 2: { w: [128, 64] }, 0: { W: [128, 68] } }],
      [1, { 1: { p: [124, 104], s: [128, 70], h: [132, 48], ka: [1, -1], f: [140, 148], F: [116, 148] } }],
      [2, { 1: { W: [110, 84], EA: [0, 1] } }],
      [3, { 1: { h: [134, 76], s: [130, 92], p: [128, 116], w: [140, 50], W: [136, 50], ea: [1, 0], EA: [1, 0], f: [146, 148], F: [112, 148], ka: [1, -1], KA: [1, -1] }, 2: { w: [126, 80] }, 0: { W: [126, 82] } }],
      [3, { 1: { "=": sdGL(172) }, 0: { "=": sdLooseR(106) }, 2: { "=": sdLooseR(106) } }],
    ],
    "2.sd.3": [
      [0, { 0: { s: [110, 62], h: [112, 38], p: [106, 96] } }],
      [1, { 0: { w: [126, 52], ea: [0, 1], f: [120, 148] }, 1: { w: [134, 64] } }],
      [3, { 0: { W: [146, 50], EA: [0, 1], w: [118, 50] }, 1: { w: [140, 86], h: [154, 36] } }],
      [3, { 0: { "=": sdG(80) }, 1: { "=": sdLoose(150) } }],
    ],
    "3.sd.0": [
      [0, { 1: { p: [96, 100], s: [104, 66], h: [110, 44], ka: [1, -1], KA: [1, -1], f: [94, 148], F: [84, 148], w: [116, 80], W: [112, 82] }, 0: { w: [104, 86], W: [104, 88] }, 2: { w: [104, 86] } }],
      [1, { 1: { w: [130, 46], W: [126, 52], ea: [0, 1], EA: [0, 1] }, 0: { h: [142, 38], s: [140, 62] }, 2: { s: [140, 62] } }],
      [2, { 1: { f: [130, 110], ka: [1, -1] } }],
      [3, { 1: { "=": sdG(78) }, 0: { "=": sdLoose(150) }, 2: { "=": sdLoose(150) } }],
    ],
    "3.sd.1": [
      [0, { 0: { p: [98, 102], s: [104, 68], h: [108, 46], ka: [1, -1], KA: [1, -1], f: [92, 148], F: [82, 148] }, 1: { w: [100, 76], W: [102, 78] } }],
      [1, { 0: { w: [134, 92], W: [130, 94] }, 1: { s: [140, 64], h: [140, 40], w: [104, 76], W: [106, 78] } }],
      [2, { 0: { f: [128, 112], ka: [1, -1] } }],
      [3, { 0: { h: [104, 72], s: [100, 88], p: [96, 112], w: [84, 70], W: [130, 66], ea: [-1, 0], EA: [1, 0], ka: [1, -1], KA: [1, -1], f: [100, 148], F: [80, 148] }, 1: { w: [112, 58], W: [116, 60] } }],
      [3, { 0: { "=": sdG(76) }, 1: { "=": sdLoose(150) } }],
    ],
    "3.sd.2": [
      [0, { 0: { p: [114, 100], s: [114, 66], h: [114, 42], f: [96, 148], F: [132, 148] }, 1: { w: [118, 92], W: [122, 94] } }],
      [1, { 0: { W: [144, 82], EA: [1, 1] } }],
      [2, { 0: { w: [146, 40], ea: [0, -1] }, 1: { h: [156, 34], s: [150, 60] } }],
      [3, { 0: { "=": sdG(84) }, 1: { "=": sdLoose(152) } }],
    ],
    "4.sd.0": [
      [0, { 1: { "=": sdG(112, { w: [124, 46], W: [126, 50] }) } }, [["stick", [146, 14], [186, 0]]]],
      [1, { 1: { w: [136, 22], W: [130, 30], ea: [0, 1], EA: [0, 1], h: [116, 38] }, 0: { w: [144, 20] } }, [["stick", [144, 20], [184, 4]]]],
      [2, { 1: { w: [146, 32], W: [140, 40], f: [136, 112], ka: [1, -1] }, 0: { w: [144, 32] } }, [["stick", [144, 32], [184, 18]]]],
      [3, { 1: { "=": sdG(84, { w: [98, 44] }) }, 0: { w: [142, 92], W: [160, 92] } }, [["stick", [98, 44], [90, 6]]]],
    ],
    "5.sd.0": [
      [0, { 0: { w: [130, 86] }, 1: { "=": sdG(92, { w: [112, 64], W: [114, 70] }) } }, [["knife", [130, 86]]]],
      [1, { 0: { w: [106, 84] }, 1: { h: [92, 36], s: [92, 60], p: [90, 94], w: [116, 82], W: [110, 72], f: [100, 148], F: [82, 148] } }, [["knife", [106, 84]]]],
      [2, { 1: { w: [118, 88], W: [112, 90], ea: [0, 1] }, 0: { w: [112, 92] } }, [["knife", [112, 92]]]],
      [3, { 1: { f: [130, 112], ka: [1, -1] } }, [["knife", [112, 92]]]],
      [3, { 1: { "=": sdG(70) }, 0: { w: [132, 92] } }, [["knife", [132, 92]]]],
    ],
    "6.sd.0": [
      [0, { 0: { w: [78, 112], W: [74, 114], ea: [0, -1], EA: [0, -1] } }],
      [1, { 0: { F: [124, 148] } }],
      [2, { 0: { p: [110, 120], s: [78, 136] }, 1: { h: [86, 72], s: [100, 92], p: [120, 114] } }],
      [2, { 0: { "=": { h: [126, 86], s: [118, 104], p: [104, 124], f: [84, 148], F: [88, 148], ka: [1, 0.4], KA: [1, 0.4], w: [140, 118], W: [136, 120], ea: [0, 1], EA: [0, 1] } }, 1: { "=": { s: [146, 140], p: [114, 140], h: [170, 138], f: [88, 148], F: [92, 148], ka: [0, -1], KA: [0, -1], w: [132, 120], W: [128, 122], ea: [0, -1], EA: [0, -1] } } }, null, [1, 0]],
      [3, { 0: { "=": sdG(64) } }, null, [1, 0]],
    ],
    "6.sd.1": [
      [0, { 0: { f: [126, 110] } }, [["stick", [162, 14], [204, 2]]]],
      [1, { 0: { w: [60, 96], W: [56, 100], ea: [0, -1], EA: [0, -1] }, 1: { w: [160, 26] } }, [["stick", [160, 26], [200, 12]]]],
      [2, { 0: { f: [148, 126], ka: [0, -1] } }, [["stick", [160, 26], [200, 12]]]],
      [3, { 0: { "=": SD_UP }, 1: { w: [162, 40] } }, [["stick", [162, 40], [204, 30]]]],
      [3, { 0: { "=": sdG(70) } }, [["stick", [162, 40], [204, 30]]]],
    ],
    "6.sd.2": [
      [0, { 0: { w: [44, 108], W: [40, 112] } }],
      [1, { 0: { f: [164, 140], ka: [0, -1] } }],
      [2, { 1: { h: [178, 46], s: [174, 70], p: [168, 104], f: [146, 130] } }],
      [3, { 0: { "=": SD_UP }, 1: { "=": sdLoose(172) } }],
      [3, { 0: { "=": sdG(70) } }],
    ],
  };
  /* every frame of an item: the start picture, then the changes added up; props stay until a frame names new ones */
  const SDA_CACHE = {};
  function sdaFrames(id) {
    if (SDA_CACHE[id]) return SDA_CACHE[id];
    const src = sdaSrc(id);
    if (!src) return null;
    const fr = src.frames;
    let parts = src.parts.map(([who, q, only]) => [who, mvFull(q), only]),
      props = src.props || [];
    const out = [{ parts, props, step: -1, z: null }];
    for (const [step, ch, pr, z] of fr) {
      parts = parts.map(([who, q, only], i) => [who, ch[i] ? mvFull(ch[i]["="] ? ch[i]["="] : { ...q, ...ch[i] }) : q, only]);
      if (pr) props = pr;
      out.push({ parts, props, step, z: z || null });
    }
    return (SDA_CACHE[id] = out);
  }
  /* the timeline: a short look at the start, then every step moves in and holds, a rest at the end */
  const SDA_MOVE = 0.9,
    SDA_HOLD = 1.3,
    SDA_END = 1.6;
  function sdaAt(id, sec) {
    const F = sdaFrames(id);
    if (!F) return null;
    const T = SDA_HOLD + (F.length - 1) * (SDA_MOVE + SDA_HOLD) + SDA_END,
      x = sec % T;
    if (x < SDA_HOLD) return { f: F[0], step: -1 };
    let t = x - SDA_HOLD;
    for (let i = 1; i < F.length; i++) {
      if (t < SDA_MOVE) {
        const u = mvEase(t / SDA_MOVE),
          a = F[i - 1],
          b = F[i];
        return { f: { parts: b.parts.map(([who, q, only], j) => [who, mvLerp(a.parts[j][1], q, u), only]), props: mvProps(a.props, b.props, u), z: u < 0.5 ? a.z : b.z }, step: b.step };
      }
      t -= SDA_MOVE;
      if (t < SDA_HOLD) return { f: F[i], step: F[i].step };
      t -= SDA_HOLD;
    }
    return { f: F[F.length - 1], step: F[F.length - 1].step };
  }
  function sdaLayer(f) {
    // (who lies on top is drawn last – after the roll on the ground the order changes)
    return (f.z || f.parts.map((_, i) => i)).map((i) => f.parts[i]).map(([who, q, only]) => skFigure(q, who === "a" ? SD_PAL : null, only, false, true)).join("") + (f.props || []).map(skProp).join("");
  }
  /* drawn by the one motion loop (19b-motion.js); the step being shown is marked in the list of the same sheet */
  function sdaDraw(el, now) {
    // (a variant that is not shown is not drawn)
    if (el.getClientRects && !el.getClientRects().length) return;
    const g = el.querySelector(".fm"),
      key = el.dataset.sda,
      circle = key === "4.sd.1" || key === "5.sd.1",
      r = circle ? sdcAt(now / 1000) : sdaAt(key, now / 1000);
    if (!g || !r) return;
    g.innerHTML = circle ? sdcLayer(r) : sdaLayer(r.f);
    if (!el.classList.contains("live")) el.classList.add("live");
    const box = el.closest && (el.closest(".sdp") || el.closest(".sdbox")),
      lis = box ? box.querySelectorAll("ol.sdcues li") : [];
    lis.forEach((li, i) => li.classList.toggle("now", i === r.step));
  }

  /* ---- variants (Betreiber 14.12.2026: „vollumfänglich“): an item that names several attacks gets one animation each, with
     its own steps – the first one is the start picture above ---- */
  const SD_BEHIND_A = st({ h: [104, 38], s: [106, 62], p: [106, 96], f: [100, 148], F: [112, 148], EA: [1, 1] }),
    SD_BEHIND_D = st({ h: [130, 38], s: [128, 62], p: [126, 96], f: [136, 148], F: [120, 148], ea: [0, 1], EA: [0, 1] });
  // weapons: the attacker facing left with the weapon hand (near arm) where the attack starts, you at range
  const sdArmed = (w, W = [160, 92]) => ({ ...ATK, w, W, ea: [1, 0], EA: [0, 1] });
  const SD_TXT = {
    side: ["Von der Seite", "From the side"],
    front: ["Von vorne", "From the front"],
    back: ["Von hinten", "From behind"],
    top: ["Von oben", "Overhead"],
    in: ["Von innen", "Inside"],
    out: ["Von außen", "Outside"],
    thrust: ["Stich", "Thrust"],
  };
  const sdStick = (de2, en2) => [
    ["In die Distanz gehen – nah an seine Hand, nie an die Stockspitze.", de2, "Den Stockarm umklammern und kontrollieren, Knie oder Schläge zum Körper.", "Stock wegnehmen oder Distanz."],
    ["Step in close – near his hand, never to the tip of the stick.", en2, "Wrap and control the stick arm, knee or punches to the body.", "Take the stick away or create distance."],
  ];
  const sdKnife = (de2, en2) => [
    ["Hände vorne, Distanz halten.", de2, "Den Messerarm mit beiden Händen kontrollieren, Klinge vom Körper weg.", "Konter mit Knie oder Tritt, entwaffnen oder Distanz."],
    ["Hands up front, keep your distance.", en2, "Control the knife arm with both hands, blade away from you.", "Counter with knee or kick, disarm or create distance."],
  ];
  const SDV = {
    "2.sd.0": [
      {
        k: "side",
        steps: [
          ["Kinn einziehen, Kopf zum Angreifer drehen, damit der Hals frei bleibt.", "Mit der nahen Hand in den Körper oder Unterleib schlagen.", "Die freie Hand greift über seine Schulter ins Gesicht und zieht den Kopf nach hinten.", "Kopf herausziehen, aufrichten, Konter und Distanz."],
          ["Tuck the chin, turn the head towards the attacker to keep the throat free.", "Strike the body or groin with the near hand.", "The free hand reaches over his shoulder to the face and pulls his head back.", "Pull the head out, stand up, counter and distance."],
        ],
      },
      {
        k: "front",
        steps: [
          ["Kinn einziehen, mit beiden Händen am Unterarm ziehen, damit der Hals frei bleibt.", "Schläge zum Körper.", "Den Kopf zur Seite unter dem Arm herausdrehen.", "Aufrichten, Konter und Distanz."],
          ["Tuck the chin, pull down on the forearm with both hands to keep the throat free.", "Punches to the body.", "Turn the head out to the side under the arm.", "Stand up, counter and distance."],
        ],
        parts: [
          ["a", { ...ATK, h: [146, 44], s: [146, 68], p: [150, 100], w: [138, 98], W: [132, 100], ea: [0, 1], EA: [-1, 0] }],
          ["d", { p: [92, 100], s: [120, 94], h: [142, 94], f: [100, 148], F: [86, 148], ka: [1, 0], w: [130, 112], W: [124, 108], ea: [0, 1], EA: [0, 1] }],
          ["a", { ...ATK, s: [146, 68], w: [136, 100], ea: [-1, 0.3] }, "arm"],
        ],
        frames: [
          [0, { 1: { w: [138, 100], W: [134, 102] } }],
          [1, { 1: { w: [152, 106], ea: [0, 1] } }],
          [2, { 1: { h: [128, 110], s: [112, 102], p: [92, 104] }, 2: { w: [134, 104] } }],
          [3, { 1: { "=": sdG(104, { w: [146, 66] }) }, 2: { w: [140, 90] } }],
          [3, { 1: { "=": sdG(80) }, 0: { "=": sdLoose(152) }, 2: { "=": sdLoose(152) } }],
        ],
      },
    ],
    "3.sd.0": [
      {
        k: "front",
        steps: [
          ["Hüfte zurück, Gewicht tief – nicht ausheben lassen.", "Die Hände sind frei: Handballen unter sein Kinn und den Kopf wegdrücken.", "Knie zum Körper.", "Aus der gelockerten Umklammerung lösen, Distanz."],
          ["Hips back, weight low – don't let him lift you.", "Your hands are free: heel of the hand under his chin, push the head away.", "Knee to the body.", "Free yourself from the loosened hug, distance."],
        ],
      },
      {
        k: "back",
        steps: [
          ["Gewicht tief, nicht ausheben lassen.", "Ellbogen nach hinten in den Körper.", "Ferse auf den Fuß.", "Herausdrehen, Distanz."],
          ["Weight low, don't let him lift you.", "Elbow back into his body.", "Heel onto his foot.", "Turn out, distance."],
        ],
        parts: [
          ["a", { ...SD_BEHIND_A, W: [134, 84] }],
          ["d", { ...SD_BEHIND_D, w: [142, 70], W: [138, 72] }],
          ["a", { ...SD_BEHIND_A, w: [134, 86], ea: [1, 1] }, "arm"],
        ],
        frames: [
          [0, { 1: { p: [124, 104], s: [128, 70], h: [132, 48], ka: [1, -1], KA: [1, -1], f: [142, 148], F: [114, 148] }, 0: { W: [132, 92] }, 2: { w: [132, 94] } }],
          [1, { 1: { W: [108, 84], EA: [0, 1] } }],
          [2, { 1: { F: [114, 128], KA: [1, -1] } }],
          [2, { 1: { F: [112, 148] } }],
          [3, { 1: { "=": sdGL(168) }, 0: { "=": sdLooseR(104) }, 2: { "=": sdLooseR(104) } }],
        ],
      },
    ],
    "3.sd.1": [
      {
        k: "front",
        steps: [
          ["Gewicht tief, Hüfte zur Seite oder zurück.", "Hände an seine Hüfte bringen und Raum schaffen.", "Knie oder Hammerfaust in den Unterleib.", "Arme nach außen sprengen, nach unten herausducken, Distanz."],
          ["Weight low, hips to the side or back.", "Bring your hands to his hips and make space.", "Knee or hammer fist to the groin.", "Burst the arms outward, duck down out, distance."],
        ],
      },
      {
        k: "back",
        steps: [
          ["Gewicht tief, Hüfte zur Seite.", "Ferse auf den Fuß, Hammerfaust nach hinten in den Unterleib.", "Arme nach außen sprengen.", "Nach unten herausducken, herausdrehen, Distanz."],
          ["Weight low, hips to the side.", "Heel onto his foot, hammer fist back to the groin.", "Burst the arms outward.", "Duck down out, turn out, distance."],
        ],
        parts: [
          ["a", { ...SD_BEHIND_A, W: [134, 76] }],
          ["d", { ...SD_BEHIND_D, w: [132, 84], W: [128, 86] }],
          ["a", { ...SD_BEHIND_A, w: [136, 78], ea: [1, 1] }, "arm"],
        ],
        frames: [
          [0, { 1: { p: [124, 104], s: [128, 70], h: [132, 48], ka: [1, -1], KA: [1, -1], f: [142, 148], F: [114, 148], w: [134, 92], W: [130, 94] }, 0: { W: [134, 84] }, 2: { w: [136, 86] } }],
          [1, { 1: { F: [114, 128], KA: [1, -1], W: [112, 104], EA: [0, 1] } }],
          [2, { 1: { F: [114, 148], w: [152, 78], W: [108, 78], ea: [0, -1], EA: [0, -1] }, 0: { W: [140, 66] }, 2: { w: [152, 68] } }],
          [3, { 1: { h: [132, 74], s: [128, 90], p: [124, 114] } }],
          [3, { 1: { "=": sdGL(168) }, 0: { "=": sdLooseR(104) }, 2: { "=": sdLooseR(104) } }],
        ],
      },
    ],
    "4.sd.0": [
      { k: "top", steps: sdStick("Doppelblock mit beiden Unterarmen über dem Kopf gegen seinen Arm, nicht gegen den Stock.", "Double block with both forearms above your head against his arm, not the stick.") },
      {
        k: "in",
        steps: sdStick("Doppelblock mit beiden Unterarmen seitlich am Kopf gegen seinen Arm, nicht gegen den Stock.", "Double block with both forearms beside your head against his arm, not the stick."),
        parts: [
          ["a", sdArmed([172, 46])],
          ["d", sdG(92)],
        ],
        props: [["stick", [172, 46], [204, 26]]],
        frames: [
          [0, { 1: { "=": sdG(112, { w: [126, 46], W: [128, 50] }) } }, [["stick", [172, 46], [204, 26]]]],
          [1, { 1: { w: [140, 42], W: [134, 46], ea: [0, 1], EA: [0, 1], h: [114, 40] }, 0: { w: [146, 44] } }, [["stick", [146, 44], [108, 30]]]],
          [2, { 1: { w: [148, 50], W: [140, 54], f: [136, 112], ka: [1, -1] }, 0: { w: [146, 52] } }, [["stick", [146, 52], [118, 38]]]],
          [3, { 1: { "=": sdG(84, { w: [98, 44] }) }, 0: { w: [142, 92], W: [160, 92] } }, [["stick", [98, 44], [90, 6]]]],
        ],
      },
      {
        k: "out",
        steps: sdStick("Doppelblock mit beiden Unterarmen auf der Rückhandseite gegen seinen Arm, nicht gegen den Stock.", "Double block with both forearms on the backhand side against his arm, not the stick."),
        parts: [
          ["a", sdArmed([132, 58])],
          ["d", sdG(92)],
        ],
        props: [["stick", [132, 58], [158, 28]]],
        frames: [
          [0, { 1: { "=": sdG(112, { w: [126, 46], W: [128, 50] }) } }, [["stick", [132, 58], [158, 28]]]],
          [1, { 1: { w: [140, 60], W: [134, 64], ea: [0, 1], EA: [0, 1], h: [114, 40] }, 0: { w: [146, 62] } }, [["stick", [146, 62], [112, 66]]]],
          [2, { 1: { w: [148, 58], W: [140, 62], f: [136, 112], ka: [1, -1] }, 0: { w: [146, 58] } }, [["stick", [146, 58], [118, 70]]]],
          [3, { 1: { "=": sdG(84, { w: [98, 44] }) }, 0: { w: [142, 92], W: [160, 92] } }, [["stick", [98, 44], [90, 6]]]],
        ],
      },
      {
        k: "thrust",
        steps: [
          ["Hände vorne, Distanz halten.", "Seitlich aus der Linie, den Arm mit der Hand nach außen parieren.", "Den Stockarm kontrollieren, Knie oder Schläge zum Körper.", "Stock wegnehmen oder Distanz."],
          ["Hands up front, keep your distance.", "Step off the line, parry the arm outward with your hand.", "Control the stick arm, knee or punches to the body.", "Take the stick away or create distance."],
        ],
        parts: [
          ["a", sdArmed([140, 80])],
          ["d", sdG(92, { w: [112, 64], W: [114, 70] })],
        ],
        props: [["stick", [140, 80], [178, 84]]],
        frames: [
          [0, { 1: { w: [112, 64], W: [114, 70] } }, [["stick", [140, 80], [178, 84]]]],
          [1, { 0: { w: [112, 82] }, 1: { h: [90, 36], s: [90, 60], p: [88, 94], w: [116, 80], W: [108, 70], f: [98, 148], F: [80, 148] } }, [["stick", [112, 82], [76, 78]]]],
          [2, { 1: { w: [118, 86], W: [112, 88], f: [122, 112], ka: [1, -1] }, 0: { w: [114, 88] } }, [["stick", [114, 88], [80, 92]]]],
          [3, { 1: { "=": sdG(70, { w: [86, 44] }) }, 0: { w: [138, 92] } }, [["stick", [86, 44], [80, 6]]]],
        ],
      },
    ],
    "5.sd.0": [
      { k: "thrust", steps: sdKnife("Beim Stich seitlich aus der Linie – weg von der Seite, zu der die Klinge zeigt – und mit der Hand am Unterarm parieren, nie an der Klinge.", "Against a thrust, step off the line – away from the side the blade points to – and parry the forearm with your hand, never the blade.") },
      {
        k: "top",
        steps: sdKnife("Doppelblock mit beiden Unterarmen an seinem Unterarm über dem Kopf – nie an der Klinge.", "Double block with both forearms on his forearm above your head – never the blade."),
        parts: [
          ["a", sdArmed([146, 16])],
          ["d", sdG(92)],
        ],
        props: [["knife", [146, 16]]],
        frames: [
          [0, { 1: { w: [112, 64], W: [114, 70] } }, [["knife", [146, 16]]]],
          [1, { 1: { "=": sdG(110, { w: [134, 24], W: [128, 30], ea: [0, 1], EA: [0, 1] }) }, 0: { w: [142, 24] } }, [["knife", [142, 24]]]],
          [2, { 1: { w: [140, 40], W: [134, 46] }, 0: { w: [140, 44] } }, [["knife", [140, 44]]]],
          [3, { 1: { f: [134, 112], ka: [1, -1] } }, [["knife", [140, 44]]]],
          [3, { 1: { "=": sdG(70) }, 0: { w: [138, 92] } }, [["knife", [138, 92]]]],
        ],
      },
      {
        k: "in",
        steps: sdKnife("Doppelblock mit beiden Unterarmen seitlich an seinem Unterarm – nie an der Klinge.", "Double block with both forearms on his forearm at your side – never the blade."),
        parts: [
          ["a", sdArmed([170, 50])],
          ["d", sdG(92)],
        ],
        props: [["knife", [170, 50]]],
        frames: [
          [0, { 1: { w: [112, 64], W: [114, 70] } }, [["knife", [170, 50]]]],
          [1, { 1: { "=": sdG(108, { w: [136, 48], W: [130, 52], ea: [0, 1], EA: [0, 1] }) }, 0: { w: [142, 50] } }, [["knife", [142, 50]]]],
          [2, { 1: { w: [140, 58], W: [134, 62] }, 0: { w: [140, 60] } }, [["knife", [140, 60]]]],
          [3, { 1: { f: [132, 112], ka: [1, -1] } }, [["knife", [140, 60]]]],
          [3, { 1: { "=": sdG(70) }, 0: { w: [138, 92] } }, [["knife", [138, 92]]]],
        ],
      },
      {
        k: "out",
        steps: sdKnife("Doppelblock mit beiden Unterarmen auf der Rückhandseite an seinem Unterarm – nie an der Klinge.", "Double block with both forearms on his forearm on the backhand side – never the blade."),
        parts: [
          ["a", sdArmed([130, 62])],
          ["d", sdG(92)],
        ],
        props: [["knife", [130, 62]]],
        frames: [
          [0, { 1: { w: [112, 64], W: [114, 70] } }, [["knife", [130, 62]]]],
          [1, { 1: { "=": sdG(108, { w: [136, 66], W: [130, 70], ea: [0, 1], EA: [0, 1] }) }, 0: { w: [142, 66] } }, [["knife", [142, 66]]]],
          [2, { 1: { w: [140, 74], W: [134, 78] }, 0: { w: [140, 76] } }, [["knife", [140, 76]]]],
          [3, { 1: { f: [132, 112], ka: [1, -1] } }, [["knife", [140, 76]]]],
          [3, { 1: { "=": sdG(70) }, 0: { w: [138, 92] } }, [["knife", [138, 92]]]],
        ],
      },
    ],
  };
  /* the source of an animation: "id" = the start picture of the item (SDSK, SDA), "id|k" = one of its variants */
  function sdaSrc(key) {
    const [id, k] = key.split("|");
    if (!k) return SDSK[id] && SDA[id] ? { parts: SDSK[id].parts, props: SDSK[id].props, frames: SDA[id] } : null;
    const v = (SDV[id] || []).find((x) => x.k === k && x.frames);
    return v ? { parts: v.parts, props: v.props, frames: v.frames } : null;
  }
  // the still picture of a variant (its first pose) with the motion layer
  function sdSvgFor(key) {
    const src = sdaSrc(key);
    if (!src) return "";
    return `<svg class="sketch" data-sda="${esc(key)}" viewBox="0 0 240 156" role="img">${skProp(["floor"])}<g class="fa">${src.parts.map(([who, q, only]) => skFigure(q, who === "a" ? SD_PAL : null, only, false, true)).join("")}${(src.props || []).map(skProp).join("")}</g><g class="fm"></g></svg>`;
  }
  /* the sheet of an item with variants: one button per attack, each with its own animation and steps */
  function sdVarHtml(id) {
    const V = SDV[id],
      lg = S.profile.lang === "de" ? 0 : 1;
    return `<div class="sdbox"><div class="seg g2 sdvar" role="group">${V.map((v, i) => `<button type="button" data-sdv="${i}" aria-pressed="${i ? "false" : "true"}">${esc(SD_TXT[v.k][lg])}</button>`).join("")}</div>${V.map(
      (v, i) =>
        `<div class="sdp${i ? "" : " on"}" data-sdp="${i}"><div class="skwrap">${i ? sdSvgFor(id + "|" + v.k) : sdSketchSvg(id)}</div><span class="sub">${t("sdLegendMv")}</span><div class="lab">${t("sdSteps")}</div><ol class="cues sdcues">${v.steps[lg].map((c) => `<li>${esc(c)}</li>`).join("")}</ol></div>`,
    ).join("")}<div class="note warn">${t("sdSafe")}</div><span class="sub">${t("sdNote")}</span></div>`;
  }
  if (typeof document !== "undefined" && document.addEventListener)
    document.addEventListener("click", (ev) => {
      const b = ev.target && ev.target.closest && ev.target.closest("[data-sdv]");
      if (!b) return;
      const box = b.closest(".sdbox");
      if (!box) return;
      box.querySelectorAll("[data-sdv]").forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      box.querySelectorAll(".sdp").forEach((p) => p.classList.toggle("on", p.dataset.sdp === b.dataset.sdv));
    });

  /* ---- the circle with several attackers (top view): you keep moving and turning, one attacker after the other comes in,
     you answer him and turn on ---- */
  const SDC_ORDER = [0, 2, 4, 1, 3];
  function sdcAt(sec) {
    const T = 2 + 2.2 + SDC_ORDER.length * 2.4 + 1.6,
      x = sec % T;
    const ang = (i) => (i * 72 * Math.PI) / 180;
    let face = 0,
      dx = 0,
      dy = 0,
      att = -1,
      inn = 0,
      hit = false,
      step;
    if (x < 2) {
      step = 0;
      dx = Math.sin(x * 3) * 8;
      dy = Math.cos(x * 3) * 5;
      face = ang(0);
    } else if (x < 4.2) {
      step = 1;
      face = ang(0) + ((x - 2) / 2.2) * 2 * Math.PI;
    } else if (x < 4.2 + SDC_ORDER.length * 2.4) {
      step = 2;
      const k = Math.floor((x - 4.2) / 2.4),
        u = (x - 4.2 - k * 2.4) / 2.4;
      att = SDC_ORDER[k];
      const prev = k ? ang(SDC_ORDER[k - 1]) : ang(0);
      face = prev + (ang(att) - prev) * Math.min(1, u / 0.3);
      inn = u < 0.45 ? u / 0.45 : u < 0.7 ? 1 : 1 - (u - 0.7) / 0.3;
      hit = u >= 0.45 && u < 0.7;
    } else {
      step = 3;
      face = ang(SDC_ORDER[SDC_ORDER.length - 1]);
    }
    return { face, dx, dy, att, inn, hit, step };
  }
  function sdcLayer(r) {
    let h = "";
    [0, 72, 144, 216, 288].forEach((a, i) => {
      const rr = (a * Math.PI) / 180,
        d = 58 - (i === r.att ? r.inn * 30 : 0),
        x = 120 + Math.cos(rr) * d,
        y = 78 + Math.sin(rr) * d;
      h += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="13" ry="9" transform="rotate(${a + 90} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${SD_PAL.near}" stroke="${SK.BG}" stroke-width="3"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" fill="${SD_PAL.far}" stroke="${SK.BG}" stroke-width="2"/>`;
    });
    const cx = 120 + r.dx,
      cy = 78 + r.dy,
      deg = (r.face * 180) / Math.PI,
      nx = cx + Math.cos(r.face) * 16,
      ny = cy + Math.sin(r.face) * 16;
    h += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="15" ry="10" transform="rotate(${(deg + 90).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="${SK.W}" stroke="${SK.BG}" stroke-width="3"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7.5" fill="#d9d4cc" stroke="${SK.BG}" stroke-width="2"/>`;
    h += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="${SK.BRASS}" stroke-width="3" stroke-linecap="round"/>`;
    if (r.hit) h += `<circle cx="${(cx + Math.cos(r.face) * 26).toFixed(1)}" cy="${(cy + Math.sin(r.face) * 26).toFixed(1)}" r="5" fill="none" stroke="${SK.BAND}" stroke-width="2.5"/>`;
    return h;
  }
