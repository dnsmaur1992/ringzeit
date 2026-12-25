  /* ============ Teil 97 (Betreiber 09.12.2026): guide article "buying equipment" – one per sport, in order of priority ============
     Priority 1 = protection and what the club expects before the first partner drills / sparring, priority 2 = the
     biggest gain for training at home, priority 3 = later, when you want more. General training practice in our own
     words; what is compulsory in competition is set by the rules and the invitation, so the text points there instead
     of naming models, weights or prices (they change). The equipment Ringzeit plans with is chosen per unit under
     "Einheit anpassen". */
  const GEAR_P = { de: ["Priorität 1", "Priorität 2", "Priorität 3"], en: ["Priority 1", "Priority 2", "Priority 3"] };
  // shared items: [priority, de title, de text, en title, en text]
  const GEAR_ITEMS = {
    mouth: [1, "Mundschutz", "Schützt Zähne und Kiefer schon bei leichtem Partnertraining. Selbst anpassen (erwärmen und anbeißen) oder vom Zahnarzt anfertigen lassen – nie gebraucht kaufen.", "Mouthguard", "Protects teeth and jaw even in light partner drills. Fit it yourself (heat and bite) or have a dentist make one – never buy it used."],
    groin: [1, "Tiefschutz", "Gehört zu jedem Partnertraining mit Tritten und in jeden Wettkampf. Auf Passform achten, er darf beim Treten nicht verrutschen. Für Frauen gibt es eigene Modelle, Brustschutz ist je nach Verband erlaubt oder vorgeschrieben.", "Groin guard", "Part of every partner drill with kicks and every competition. Check the fit – it must not slip when you kick. There are models for women; a chest guard is allowed or required depending on the federation."],
    rope: [2, "Springseil", "Kostet wenig, braucht kaum Platz und trainiert Ausdauer, Rhythmus und leichte Füße. Ringzeit baut damit Seilrunden ins Aufwärmen und in die Kondition ein.", "Jump rope", "Costs little, needs hardly any space and trains stamina, rhythm and light feet. Ringzeit uses it for rope rounds in warm-ups and conditioning."],
    bands: [2, "Widerstandsbänder", "Leicht, günstig, überall dabei: für Schulter und Hüfte, Kraft ohne Hanteln und Beweglichkeit. Ein Set mit mehreren Stärken reicht lange. Ringzeit plant damit Kraft- und Mobility-Übungen.", "Resistance bands", "Light, cheap, always with you: for shoulders and hips, strength without weights and mobility. A set with several strengths lasts a long time. Ringzeit plans strength and mobility exercises with them."],
    mat: [2, "Trainingsmatte", "Für Rumpfkraft, Dehnen und Liegestütz auf hartem Boden – schont Knie, Ellbogen und Rücken.", "Exercise mat", "For core work, stretching and push-ups on a hard floor – easier on knees, elbows and back."],
    dumbbells: [3, "Kurzhanteln oder Kettlebell", "Wenn die Kraft-Einheiten mit dem eigenen Körpergewicht zu leicht werden. Verstellbare Kurzhanteln sparen Platz; eine mittelschwere Kettlebell reicht für Schwünge und Kniebeugen. Gebraucht kaufen ist hier völlig in Ordnung.", "Dumbbells or kettlebell", "When the strength units with body weight get too easy. Adjustable dumbbells save space; one medium kettlebell is enough for swings and squats. Buying used is perfectly fine here."],
    bar: [3, "Klimmzugstange", "Der Zug zum Rücken fehlt im Kampfsport oft – Klimmzüge und Hängen gleichen das aus und stärken den Griff. Für den Türrahmen gibt es Modelle ohne Bohren.", "Pull-up bar", "Pulling for the back is often missing in combat sports – pull-ups and hangs balance that and strengthen the grip. There are door-frame models without drilling."],
    // (Teil 146, Betreiber: „das nötige Equipment dazunehmen“) for the bodyweight ladders
    rings: [3, "Turnringe oder Schlingentrainer", "An Türrahmen, Balken oder Ast befestigt: Rudern und Rumpfkraft mit dem eigenen Körpergewicht, die Schwierigkeit stellst du über den Winkel ein. Ringzeit plant damit die Ruder-Stufen, wenn du „Turnringe / Schlingentrainer“ auswählst.", "Rings or suspension trainer", "Fixed to a door frame, beam or branch: rows and core strength with your own body weight, the angle sets the difficulty. Ringzeit plans the row steps with it when you choose “Rings / suspension trainer”."],
    abwheel: [3, "Bauchroller", "Klein und günstig: der Rollout ist eine der stärksten Übungen für einen Rumpf, der beim Schlagen und Treten nicht nachgibt. Ringzeit plant ihn als letzte Rumpf-Stufe, wenn du „Bauchroller“ auswählst – sonst mit einem Handtuch auf glattem Boden.", "Ab wheel", "Small and cheap: the rollout is one of the strongest exercises for a trunk that holds firm when you punch and kick. Ringzeit plans it as the last trunk step when you choose “Ab wheel” – otherwise with a towel on a smooth floor."],
    dips: [3, "Dipbarren oder Parallettes", "Für Dips, den Knie-L-Sitz und Liegestütze mit geradem Handgelenk. Parallettes sind klein und günstig, ein Dipbarren steht fest. Ringzeit plant damit die Dip-Stufen, wenn du „Dipbarren / Parallettes“ auswählst.", "Dip bars or parallettes", "For dips, the tuck L-sit and push-ups with straight wrists. Parallettes are small and cheap, dip bars stand firm. Ringzeit plans the dip steps with them when you choose “Dip bars / parallettes”."],
  };
  const gearItem = (k, lg) => {
    const x = GEAR_ITEMS[k];
    return [`${GEAR_P[lg][x[0] - 1]} · ${lg === "de" ? x[1] : x[3]}`, lg === "de" ? x[2] : x[4]];
  };
  const gearOwn = (p, lg, de, en) => [`${GEAR_P[lg][p - 1]} · ${lg === "de" ? de[0] : en[0]}`, lg === "de" ? de[1] : en[1]];
  function gearBuyRead() {
    const sp = mainSport(),
      itf = sp === "taekwondo" && tkdStyle() === "itf",
      wt = sp === "taekwondo" && !itf,
      box = sp === "boxing";
    const build = (lg) => {
      const de = lg === "de",
        start = [
          de ? "So liest du die Liste" : "How to read the list",
          de
            ? "Priorität 1 brauchst du, bevor du mit Partner trainierst oder ins Sparring gehst – Schutz zuerst. Priorität 2 bringt zuhause den größten Nutzen pro Euro. Priorität 3 lohnt sich, wenn du regelmäßig dabei bist und mehr willst. Frag vor dem Kauf im Verein: Oft gibt es Leihausrüstung, Sammelbestellungen oder Vorgaben zu Farbe und Zulassung."
            : "You need priority 1 before partner drills or sparring – protection first. Priority 2 brings the biggest gain at home for the money. Priority 3 pays off once you train regularly and want more. Ask your club before buying: there is often loan equipment, group orders or rules on colour and approval.",
        ],
        end = [
          de ? "In Ringzeit nutzen" : "Using it in Ringzeit",
          de
            ? "Was du hast, wählst du bei der Einheit unter „Einheit anpassen“ aus (Sandsack, Pratzen, Springseil, Hanteln, Bänder, Klimmzugstange, Ringe, Dipbarren …). Ringzeit plant dann Runden und Übungen damit – und ohne das Gerät eine Alternative."
            : "Choose what you have for the unit under “Adjust unit” (bag, pads, jump rope, weights, bands, pull-up bar, rings, dip bars …). Ringzeit then plans rounds and exercises with it – and an alternative without it.",
        ],
        rules = de
          ? `Was im Wettkampf Pflicht ist (Zulassung, ${sp === "taekwondo" ? "Schützer" : "Handschuhgewicht"}, Kopfschutz je Altersklasse), steht im Regelwerk deines Verbands und in der Ausschreibung.`
          : `What is compulsory in competition (approval, ${sp === "taekwondo" ? "protectors" : "glove weight"}, headguard by age class) is set by your federation's rules and the invitation.`;
      let secs;
      if (box)
        secs = [
          gearOwn(1, lg, ["Bandagen und Handschuhe", "Bandagen stützen Handgelenk und Mittelhand, Handschuhe schützen Knöchel und Partner – das erste, was du kaufst. Fürs Sparring sind schwerere, gut gepolsterte Handschuhe üblich. " + rules], ["Hand wraps and gloves", "Wraps support wrist and hand, gloves protect knuckles and partner – the first thing you buy. Heavier, well-padded gloves are usual for sparring. " + rules]),
          gearItem("mouth", lg),
          gearOwn(1, lg, ["Tiefschutz", "Gehört zu jedem Sparring und in jeden Wettkampf. Auf Passform achten, er darf bei der Beinarbeit nicht verrutschen. Für Frauen gibt es eigene Modelle, Brustschutz ist je nach Verband erlaubt oder vorgeschrieben."], ["Groin guard", "Part of every sparring session and every competition. Check the fit – it must not slip during footwork. There are models for women; a chest guard is allowed or required depending on the federation."]),
          gearOwn(1, lg, ["Kopfschutz", "Fürs Sparring – viele Vereine stellen ihn anfangs. Er muss fest sitzen und darf die Sicht nicht einschränken."], ["Headguard", "For sparring – many clubs lend one at the start. It must sit firmly and must not limit your view."]),
          gearItem("rope", lg),
          gearOwn(2, lg, ["Sandsack", "Der größte Gewinn fürs Techniktraining zuhause: Schlagkraft, Kombinationen und Runden unter Belastung. Ein hängender Sack braucht eine sichere Aufhängung, ein Standsack keine Montage. Ringzeit plant damit Sackrunden."], ["Heavy bag", "The biggest gain for technique at home: punching power, combinations and rounds under load. A hanging bag needs a safe mount, a free-standing bag needs none. Ringzeit plans bag rounds with it."]),
          gearItem("bands", lg),
          gearOwn(3, lg, ["Pratzen", "Nur sinnvoll mit einem Trainingspartner, dann aber sehr wertvoll: Timing, Distanz und echtes Reagieren. Ringzeit plant damit Pratzenrunden, wenn du „Partner“ und „Pratzen“ auswählst."], ["Focus pads", "Only useful with a training partner, but then very valuable: timing, distance and real reactions. Ringzeit plans pad rounds when you choose “partner” and “pads”."]),
          gearOwn(3, lg, ["Boxschuhe", "Leicht, mit Knöchelhalt und gutem Grip – angenehm für die Fußarbeit, im Wettkampf üblich. Am Anfang reichen flache Hallenschuhe."], ["Boxing shoes", "Light, with ankle support and good grip – nice for footwork and usual in competition. Flat indoor shoes are enough at the start."]),
          gearItem("dumbbells", lg),
          gearItem("bar", lg),
          gearItem("rings", lg),
          gearItem("dips", lg),
          gearItem("abwheel", lg),
        ];
      else if (sp === "taekwondo")
        secs = [
          gearOwn(1, lg, ["Dobok und Gürtel", "Der Anzug für Training und Prüfung. Frag im Verein, welcher Schnitt und welches Abzeichen erwartet werden – oft wird gemeinsam bestellt."], ["Dobok and belt", "The uniform for training and grading. Ask your club which cut and badge are expected – orders are often placed together."]),
          gearItem("groin", lg),
          gearItem("mouth", lg),
          itf
            ? gearOwn(1, lg, ["Hand- und Fußschützer", "Gepolsterte Schützer für Hände und Füße sind die Grundausstattung fürs ITF-Sparring. " + rules], ["Hand and foot protectors", "Padded protectors for hands and feet are the basic kit for ITF sparring. " + rules])
            : gearOwn(1, lg, ["Unterarm- und Schienbeinschützer", "Schützen beim Blocken und bei Tritten auf Arm oder Bein – im Vollkontakt-Sparring Pflicht. Kopfschutz und Rumpfschutz stellt anfangs meist der Verein. " + rules], ["Forearm and shin guards", "Protect you when blocking and when kicks land on arm or leg – compulsory in full-contact sparring. Headguard and body protector are usually lent by the club at first. " + rules]),
          gearOwn(2, lg, ["Schlagpolster (Kick-Pad)", "Das wichtigste Gerät für Tritte: Ein Partner hält es, du übst Distanz, Timing und Wucht. Ringzeit plant damit Polster-Runden, wenn du „Partner“ und „Pratzen“ auswählst."], ["Kick pad", "The key tool for kicks: a partner holds it, you train distance, timing and impact. Ringzeit plans pad rounds when you choose “partner” and “pads”."]),
          gearOwn(2, lg, ["Standsack", "Für Tritte zuhause besser als ein hängender Sack: Er steht frei, schwingt kaum und hält auch hohe Tritte aus. Ringzeit plant damit Sackrunden."], ["Free-standing bag", "For kicks at home better than a hanging bag: it stands on its own, barely swings and takes high kicks. Ringzeit plans bag rounds with it."]),
          gearItem("rope", lg),
          gearItem("mat", lg),
          gearItem("bands", lg),
          itf
            ? gearOwn(3, lg, ["Bruchtest-Übungsbretter", "Wiederverwendbare Kunststoffbretter für das Üben von Wirkung und Treffpunkt. Bruchtests nur nach Absprache mit dem Trainer und mit sauberer Technik."], ["Practice breaking boards", "Reusable plastic boards to practise power and point of impact. Breaking only after agreeing it with your coach and with clean technique."])
            : gearOwn(3, lg, ["Kopfschutz und Rumpfschutz", "Eigene sind hygienischer und passen besser, sobald du regelmäßig Sparring machst. Im Wettkampf stellt der Veranstalter oft den elektronischen Rumpfschutz – Ausschreibung lesen."], ["Headguard and body protector", "Your own are more hygienic and fit better once you spar regularly. In competition the organiser often provides the electronic body protector – read the invitation."]),
          gearItem("dumbbells", lg),
          gearItem("rings", lg),
          gearItem("dips", lg),
          gearItem("abwheel", lg),
        ];
      else
        secs = [
          gearOwn(1, lg, ["Bandagen und Handschuhe", "Bandagen stützen Handgelenk und Mittelhand, Handschuhe schützen Knöchel und Partner. Fürs Sparring sind schwerere Handschuhe üblich als im Wettkampf – mehr dazu unter „Handschuhe erklärt“. " + rules], ["Hand wraps and gloves", "Wraps support wrist and hand, gloves protect knuckles and partner. Heavier gloves are usual for sparring than in competition – more under “Gloves explained”. " + rules]),
          gearOwn(1, lg, ["Schienbein- und Spannschützer", "Pflicht in jedem Partnertraining mit Low Kicks und Checks – sie schützen dich und deinen Partner."], ["Shin and instep guards", "Compulsory in every partner drill with low kicks and checks – they protect you and your partner."]),
          gearItem("mouth", lg),
          gearItem("groin", lg),
          gearOwn(1, lg, ["Kopfschutz", "Fürs Sparring – viele Vereine stellen ihn anfangs. Er muss fest sitzen und darf die Sicht nicht einschränken."], ["Headguard", "For sparring – many clubs lend one at the start. It must sit firmly and must not limit your view."]),
          gearOwn(2, lg, ["Sandsack", "Der größte Gewinn zuhause: Schläge und Tritte mit Wucht, Kombinationen und Runden unter Belastung. Für Low Kicks ein langer Sack, der bis zum Knie reicht; ein Standsack braucht keine Montage. Ringzeit plant damit Sackrunden."], ["Heavy bag", "The biggest gain at home: punches and kicks with impact, combinations and rounds under load. For low kicks a long bag reaching down to the knee; a free-standing bag needs no mounting. Ringzeit plans bag rounds with it."]),
          gearItem("rope", lg),
          gearItem("bands", lg),
          gearOwn(3, lg, ["Pratzen und Thaipads", "Nur mit Trainingspartner sinnvoll, dann aber sehr wertvoll: Pratzen für Hände, Thaipads für Tritte und Knie. Ringzeit plant damit Pratzenrunden, wenn du „Partner“ und „Pratzen“ auswählst."], ["Focus pads and Thai pads", "Only useful with a training partner, but then very valuable: focus pads for hands, Thai pads for kicks and knees. Ringzeit plans pad rounds when you choose “partner” and “pads”."]),
          gearItem("mat", lg),
          gearItem("dumbbells", lg),
          gearItem("bar", lg),
          gearItem("rings", lg),
          gearItem("dips", lg),
          gearItem("abwheel", lg),
        ];
      // priority order (stable within a level)
      const pr = (x) => +x[0].match(/\d/)[0];
      secs = secs.map((x, i) => [x, i]).sort((a, b) => pr(a[0]) - pr(b[0]) || a[1] - b[1]).map((x) => x[0]);
      const name = box ? (de ? "Boxen" : "Boxing") : wt ? "Taekwondo (WT)" : itf ? "Taekwondo (ITF)" : de ? "Kickboxen" : "Kickboxing";
      return {
        t: de ? "Ausrüstung anschaffen" : "Buying equipment",
        sub: de ? `${name}: was sich zuerst lohnt – nach Priorität` : `${name}: what pays off first – by priority`,
        secs: [start, ...secs, end],
        src: de
          ? "Allgemeine Trainingspraxis in eigenen Worten; Pflichtausrüstung laut Regelwerk des Verbands und Ausschreibung. Trainerprüfung empfohlen."
          : "General training practice in our own words; compulsory equipment per federation rules and invitation. Coach review recommended.",
      };
    };
    return {
      k: "gearbuy",
      ico: '<path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
      de: build("de"),
      en: build("en"),
    };
  }
