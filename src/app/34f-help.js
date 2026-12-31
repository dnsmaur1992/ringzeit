  /* ============ Help & questions (Betreiber 15.11.2026) ============
     A "?" on every page opens the help: the questions for this page first, then all of them by topic, with a search.
     Every answer that belongs to a function has a button that goes there and marks the spot – so the function can be
     used even if you don't find it yourself. Texts live here (DE/EN side by side), the targets in HELP_GO. */
  const HELP_GO = {
    tour: { run: () => startTour() },
    guide: { tab: "profile", sec: "guide" },
    sport: { tab: "profile", sec: "me", sel: "[data-psport], [data-p]" },
    belt: { tab: "profile", sec: "me", sel: "[data-belt], [data-pedit], [data-tk]" },
    limits: { tab: "profile", sec: "me", sel: "[data-lim]" },
    birth: { tab: "profile", sec: "me", sel: "#pBirth" },
    height: { tab: "profile", sec: "me", sel: "#pHeight" },
    lang: { sel: ".lang" },
    simple: { tab: "profile", sec: "app", sel: "[data-simple]" },
    upd: { tab: "profile", sec: "app", sel: "[data-upd]" },
    club: { tab: "profile", sec: "train", sel: ".cday" },
    days: { tab: "profile", sec: "train", sel: "#pMin" },
    low: { tab: "profile", sec: "life", sel: "[data-low]" },
    week: { tab: "profile", sec: "life", sel: "[data-mood], [data-work]" },
    pause: { tab: "profile", sec: "life", sel: "[data-pnew]" },
    ko: { tab: "profile", sec: "life", sel: "[data-konew], [data-kodel]" },
    relax: { tab: "profile", sec: "life", sel: "[data-rx]" },
    adjust: { tab: "session", sel: "details.session-settings" },
    move: { tab: "session", sel: "[data-move]" },
    // a planned day without a prepared session shows "Create session" instead – that is marked then
    start: { tab: "session", sel: '[data-workout="start"], #buildSess' },
    finish: { tab: "session", sel: '#sessionFinish, [data-workout="start"], #buildSess' },
    plan: { tab: "week", sel: ".strip, .wkstrip, [data-wk]" },
    clublog: { tab: "week", sel: "[data-clublog], .clubbox" },
    ftimer: { run: () => openFt() },
    voice: { tab: "profile", sec: "app", sel: "[data-vtest]" },
    combos: { tab: "profile", sec: "me", sel: '[data-cact="new"], [data-cedit], [data-con]' },
    weight: { tab: "log", sel: "#wIn" },
    comp: { tab: "profile", sec: "goals", sel: "#pCompNew" },
    wc: { tab: "profile", sec: "goals", sel: "[data-wc], #pCompNew" },
    progress: { tab: "log" },
    summary: { tab: "profile", sec: "app", sel: '[data-io="txt"]' },
    fit: { tab: "test", view: "fit", sel: "#tOpen" },
    exam: { tab: "test", view: "exam" },
    examDate: { tab: "profile", sec: "goals", sel: "[data-gotoexam], #tkDate, #pCompNew" },
    backup: { tab: "profile", sec: "app", sel: '[data-io="exp"]' },
    restore: { tab: "profile", sec: "app", sel: '[data-io="imp"]' },
    arc: { tab: "profile", sec: "goals", sel: "#parc, [data-arc]" },
    season: { tab: "profile", sec: "app", sel: "[data-season]" },
    // (Teil 130) the new places
    keep: { tab: "profile", sec: "life", sel: '[data-keep="new"]' },
    quick: { tab: "session", sel: ".lowrow" },
    fold: { tab: "session", sel: "details.bfold" },
    hide: { tab: "profile", sec: "app", sel: "[data-hinton]" },
    walk: { tab: "session", sel: "[data-xtra]" },
    // (Teil 150) motivation, steps, rounds at the bag
    motive: { tab: "profile", sec: "train", sel: "[data-motive]" },
    ladder: { tab: "session", sel: "[data-ladder]" },
  };
  /* [id, topic, pages where it comes first, target] – the words are in HELP_TXT */
  const HELP_Q = [
    ["what", "start", ["week"], "tour"],
    ["firstDo", "start", ["week"], "start"],
    ["install", "start", ["week"], null],
    ["sport", "start", ["profile"], "sport"],
    ["belt", "start", ["profile", "test"], "belt"],
    ["lang", "start", [], "lang"],
    ["hide", "start", ["week", "profile"], "hide"],
    ["simple", "start", ["profile"], "simple"],
    ["upd", "start", ["profile"], "upd"],
    ["club", "plan", ["week", "profile"], "club"],
    ["days", "plan", ["week", "profile"], "days"],
    ["move", "plan", ["week", "session"], "move"],
    ["missed", "plan", ["week"], "plan"],
    ["clublog", "plan", ["week"], "clublog"],
    ["keep", "plan", ["week", "profile"], "keep"],
    ["quick", "train", ["session", "week"], "quick"],
    ["fold", "train", ["session"], "fold"],
    ["walk", "train", ["session"], "walk"],
    ["adjust", "plan", ["session"], "adjust"],
    ["focus", "plan", ["session"], "height"],
    ["load", "plan", ["profile"], "start"],
    ["prep", "train", ["session"], "start"],
    ["plyo", "train", ["session"], "start"],
    ["low", "plan", ["week"], "low"],
    ["week", "plan", [], "week"],
    ["pause", "plan", ["week", "profile"], "pause"],
    ["block", "plan", [], "comp"],
    // (Teil 150) motivation, Fitness & Figur, the steps, the rounds at the bag
    ["motive", "plan", ["week", "profile"], "motive"],
    ["fitblk", "plan", ["profile"], "motive"],
    ["ladder", "train", ["session"], "ladder"],
    ["bagm", "train", ["session"], "adjust"],
    // (Teil 153) the form unit
    ["forms", "train", ["session"], "adjust"],
    // (Teil 154) the unit instead of technique & conditioning
    ["ad", "train", ["session"], "adjust"],
    ["start", "train", ["session", "week"], "start"],
    ["info", "train", ["session"], "start"],
    ["finish", "train", ["session"], "finish"],
    ["effort", "train", ["session"], "finish"],
    ["ftimer", "train", ["session"], "ftimer"],
    ["voice", "train", [], "voice"],
    ["combos", "train", [], "combos"],
    // (Teil 140) the fighter focus
    ["fighter", "train", [], "guide"],
    ["relax", "train", [], "relax"],
    ["weight", "progress", ["log"], "weight"],
    ["comp", "progress", ["log", "profile"], "comp"],
    ["wc", "progress", ["log"], "wc"],
    ["energy", "safety", [], "guide"],
    ["prs", "progress", ["log"], "progress"],
    ["summary", "progress", ["log"], "summary"],
    ["arc", "progress", [], "arc"],
    ["fit", "tests", ["test"], "fit"],
    ["exam", "tests", ["test"], "exam"],
    ["examDate", "tests", ["test"], "examDate"],
    ["backup", "data", ["profile"], "backup"],
    ["phone", "data", [], "restore"],
    ["offline", "data", [], null],
    ["privacy", "data", [], null],
    ["season", "data", [], "season"],
    ["pain", "safety", ["session"], "limits"],
    ["ko", "safety", [], "ko"],
    ["kids", "safety", [], "birth"],
    ["guide", "safety", [], "guide"],
  ];
  const HELP_TXT = {
    de: {
      btn: "Hilfe",
      title: "Hilfe & Fragen",
      search: "Suchen, z. B. Turnier oder Sicherung",
      here: "Zu dieser Seite",
      none: "Dazu habe ich nichts gefunden. Versuch ein anderes Wort – oder schau die Themen unten durch.",
      go: "Hinführen",
      tour: "App-Tour noch einmal ansehen",
      guide: "Ratgeber öffnen",
      busy: ["Training läuft", "Beende oder pausiere zuerst dein Training bzw. den Rundentimer – danach führt dich die Hilfe dorthin."],
      noTrain: {
        h: "Gerade keine Einheit geplant",
        pause: (d) => (d ? `Deine Pause läuft bis ${d}. Danach plant Ringzeit wieder Einheiten.` : "Deine Pause läuft noch. Beende sie, wenn du wieder trainieren willst."),
        pauseBtn: "Zur Pause",
        noDays: "Du hast noch keine Ringzeit-Tage gewählt. Trag sie ein, dann plant Ringzeit deine Einheiten.",
        daysBtn: "Trainingstage eintragen",
        done: (d) => (d ? `Alles erledigt. Deine nächste Einheit ist am ${d}.` : "Alles erledigt – in den nächsten Wochen ist keine Einheit geplant."),
      },
      topics: {
        start: "Loslegen",
        plan: "Planen & Woche",
        train: "Trainieren",
        progress: "Verlauf, Gewicht & Turniere",
        tests: "Tests & Prüfungen",
        data: "Daten & Handy",
        safety: "Sicherheit & Ratgeber",
      },
      q: {
        what: ["Was macht Ringzeit eigentlich?", "Ringzeit ergänzt dein Vereinstraining. Es plant deine eigenen Einheiten rund um die Vereinstage, führt dich mit Gong und Ansage durch das Training und passt die Belastung an das an, was du einträgst. Die App-Tour zeigt dir in einer Minute, wo was ist."],
        firstDo: ["Was mache ich als Erstes?", "Öffne „Einheit“ und tippe auf „Training beginnen“ – die App führt dich Übung für Übung durch. Am Ende trägst du ein, wie anstrengend es war. Mehr ist für den Start nicht nötig."],
        install: ["Wie lege ich die App auf den Startbildschirm?", "iPhone: in Safari auf „Teilen“ und dann „Zum Home-Bildschirm“. Android: in Chrome über das Menü ⋮ „App installieren“ oder „Zum Startbildschirm hinzufügen“. Danach startet Ringzeit wie eine normale App und funktioniert auch offline."],
        sport: ["Wie ändere ich Sportart oder Disziplin?", "Profil → Über mich → Sport & Gürtel. Dein Plan wird danach automatisch angepasst."],
        belt: ["Wo trage ich meinen Gürtel oder Grad ein?", "Profil → Über mich → Sport & Gürtel. Dort stellst du auch dein Technikniveau ein – davon hängt ab, welche Techniken vorkommen."],
        lang: ["Kann ich die Sprache wechseln?", "Ja, oben rechts auf jeder Seite: DE oder EN."],
        upd: ["Wie bekomme ich die neueste Version?", "Ringzeit lädt neue Versionen von selbst beim nächsten Start. Sofort geht es unter Profil → App & Daten → „Nach Update suchen“; ist eine neue Version da, lädt die App neu. Kommt die App aus dem Hintergrund zurück, prüft sie auch von selbst und zeigt dann auf der Startseite „Neue Version verfügbar – Neu laden“. Deine Daten bleiben dabei immer erhalten."],
        simple: ["Mir ist das zu viel – geht es einfacher?", "Ja. Unter Profil → App & Daten → Ansicht „Einfach“ wählen. Dann siehst du nur das Wichtigste; Tests und Verlauf findest du im Profil."],
        club: ["Wie trage ich meine Vereinstage ein?", "Profil → Trainingswoche → Vereinstage antippen und die Dauer wählen. Ringzeit plant deine eigenen Einheiten dann drumherum."],
        days: ["Wie ändere ich meine Trainingstage oder die Dauer?", "Profil → Trainingswoche: Tage antippen und unten die Dauer pro Einheit einstellen. Der Plan wird sofort neu berechnet."],
        move: ["Wie verschiebe ich eine Einheit?", "Tippe in der Woche auf die Einheit und dann auf „Verschieben“. Du siehst, welche Tage frei sind."],
        missed: ["Ich habe eine Einheit verpasst – was nun?", "Verpasste Einheiten erscheinen auf „Heute“ mit „Nachholen“ oder „Auslassen“. Beides ist in Ordnung – der Plan rechnet damit."],
        clublog: ["Wie trage ich ein Vereinstraining ein?", "Am Vereinstag steht auf „Heute“ das Vereinstraining mit „Eintragen“. Dort wählst du, was ihr gemacht habt, und wie anstrengend es war. So zählt es bei der Belastung mit."],
        adjust: ["Wie ändere ich Art, Ort oder Ausrüstung einer Einheit?", "In der Einheit oben „Einheit anpassen“ öffnen: Art, Dauer, Ort und Ausrüstung wählen und den Plan neu erstellen."],
        prep: ["Was ist die „Vorbereitung auf den Schwerpunkt“?", "Die letzten 2 Minuten des Aufwärmens in jeder Einheit mit Technikrunden: Leitsatz des Schwerpunkts, dann 2 oder 3 kurze Teile mit Timer und Ansage – langsam und einzeln, verbunden, im Arbeitstempo. Allein, auch wenn ein Partner da ist. Mit „Direkt los“ geht es sofort in den Hauptteil. Die Gesamtdauer bleibt gleich."],
        plyo: ["Was bedeutet die Zeile „Federn & Antritt heute“?", "Sie zählt, was die Einheit an Sprüngen und Federn enthält: Federzeit, gezählte Landungen (einbeinig) und geschätzte Bodenkontakte. Je Fitnessstufe gibt es feste Obergrenzen, in Entlastungswochen 30 % weniger; Seilspringen zählt nicht. Wer eine Sprungübung dreimal in Folge vollständig mit Anstrengung höchstens 6 und ohne Beschwerden schafft, bekommt eine kleine Stufe mehr: eine Wiederholung mehr in einem Satz oder 1 Sekunde mehr je Satz – erst Menge, dann kürzere Pause, dann schnellere Kommandos. Anstrengung ab 9, Beschwerden oder eine abgebrochene Übung nehmen eine Stufe zurück."],
        load: ["Was ist die automatische Lastverteilung?", "Ringzeit verteilt die Härte: höchstens 3 harte Tage, die du unter Profil → Trainingswoche markierst, die übrigen abwechselnd mittel (bis 6) und locker (bis 4). Kraft, Sparring und Kondition liegen auf den harten Tagen. Gezählt wird nur, was eingetragen ist: nach einem harten Eintrag gestern (oder zwei in 3 Tagen) wird es locker, nach einem vorgestern mittel – auch wenn du eine Einheit verschiebst. Ist deine Tagesform schlecht, wandert der harte Tag auf die nächste passende Einheit. Fällt ein harter Tag aus, wird eine spätere Einheit der Woche hart; fällt eine mittlere aus, bekommt die nächste Technikeinheit eine Runde mehr. Ein- und ausschalten unter Profil → Trainingswoche (ab 18); ab 5 Trainingstagen pro Woche (mit Verein) fragt Ringzeit von selbst. Ausgeschaltet plant Ringzeit wie bisher."],
        focus: ["Wie wird der Schwerpunkt einer Einheit gewählt?", "Der Reihe nach: Der Schwerpunkt, der am längsten nicht dran war, kommt als Nächstes – auch Beinarbeit, Verteidigung und Federn & Antritt. „Mehr Boxen“ bzw. „Mehr Kicks“ verschiebt das leicht. Trägst du im Profil freiwillig deine Körpergröße ein, kommt „gegen größeren“ bzw. „gegen kleineren Gegner“ passend zu deinem Körperbau etwas öfter."],
        low: ["Ich habe heute wenig Zeit.", "Tippe in der Einheit auf „Wenig Zeit“ (oder unter Profil → Alltag & Pausen). Dann dauern alle Einheiten höchstens 30 Minuten – auch die heutige, solange noch nichts eingetragen ist. Der Modus bleibt an, bis du ihn ausschaltest; solange steht er oben im Profil. Was du dann trainierst, stellt Ringzeit selbst um: mit Vereinstraining abwechselnd Kraft erhalten und kurze Intervalle, ohne Verein einmal Kraft und sonst Technik mit kurzen Intervallen zum Schluss – nur mit dem eigenen Körpergewicht (Sandsack oder Klimmzugstange, falls gewählt), ohne Partner, alle Kicks auf Körperhöhe, das Aufwärmen in voller Länge. Vor einem Turnier und für Kinder bleibt der Plan, nur kürzer."],
        week: ["Stressige Woche oder viel Arbeit?", "Unter Profil → Alltag & Pausen gibst du an, wie deine Woche läuft und wie anstrengend deine Arbeit ist. Ringzeit passt die Einheiten daran an."],
        pause: ["Ich bin krank, verletzt oder im Urlaub.", "Profil → Alltag & Pausen → „Pause eintragen“. Während der Pause ruht der Plan und deine Serie bleibt erhalten; danach steigst du sanft wieder ein."],
        block: ["Was bedeutet „Grundlage“ oder „Aufbau“ oben auf der Seite?", "Das ist die Trainingsphase. Mit einem Turnier- oder Prüfungstermin läuft der Plan in Phasen darauf hin – von Grundlage über Aufbau bis Tapering –, ohne Termin bleibt es bei Grundlage."],
        start: ["Wie starte ich das Training?", "„Einheit“ öffnen und „Training beginnen“ tippen. Zeitübungen laufen mit Gong und Ansage, sonst tippst du ✓; bei Kraftübungen trägst du Wiederholungen ein."],
        info: ["Wie geht eine Übung?", "Tippe in der Einheit auf ⓘ neben der Übung: Skizze, Ausführung und der typische Fehler."],
        finish: ["Wie schließe ich eine Einheit ab?", "Am Ende des Trainings – oder unten in der Einheit – trägst du Dauer und Anstrengung ein und speicherst."],
        effort: ["Was bedeutet die Anstrengung (RPE)?", "Du wählst, wie hart es war – von ganz leicht bis Maximum (RPE 1–10). Ehrlich eintragen: daran richtet Ringzeit die nächsten Einheiten aus."],
        ftimer: ["Ich brauche nur einen Rundentimer.", "Der Timer in der Mitte der unteren Leiste ist ein freier Rundentimer – unabhängig vom Plan, z. B. fürs Vereinstraining."],
        voice: ["Wie stelle ich die Ansage ein?", "Profil → App & Daten → Runden-Ansage: Stimme wählen und probehören."],
        combos: ["Kann ich eigene Kombinationen anlegen?", "Ja, unter Profil → Über mich → Meine Kombis. Sie kommen dann in deinen Einheiten vor."],
        motive: ["Was bewirkt meine Motivation?", "Sie entscheidet, wofür die Woche gebaut wird: „Besser im … werden“ plant wie bisher für deine Sportart. „Fitter werden“, „Besser aussehen“, „Beweglicher werden“, „Gesund & schmerzfrei bleiben“ und „Ausgleich & Kopf frei“ starten passende 6-Wochen-Blöcke nacheinander (z. B. Grundlage → Fitness & Figur) und ändern damit Kraft-, Ausdauer- und Mobilitätseinheiten. Ändern kannst du sie unter Profil → Trainingswoche; auf „Heute“ fragt Ringzeit alle drei Monate nach. Am Ende jedes 6-Wochen-Blocks zeigt ein Fitnesstest, was er gebracht hat."],
        fitblk: ["Was ist der Block „Fitness & Figur“?", "Sechs Wochen mit mehr Kraft für den ganzen Körper (eine Übung mehr, Sätze im Muskelaufbau-Bereich) und gleichmäßiger Ausdauer, dazu Übungen wie Curls, Seitheben oder Hampelmann, die nur hier vorkommen. Bei Übungen mit Stufen heißt es zuerst: langsam ablassen (3 s), erst dann die nächste Stufe."],
        ladder: ["Was heißt „Stufe 3 von 7“ bei einer Übung?", "Viele Eigengewichtsübungen haben eine Leiter von leicht nach schwer, z. B. Liegestütze von der Wand bis zum Archer. Mit „Leichter“ und „Schwerer“ wechselst du die Stufe, Ringzeit merkt sie sich. Schaffst du zweimal hintereinander in allen Sätzen das obere Ende des Bereichs, schlägt Ringzeit die nächste Stufe vor. Fehlt das Gerät einer Stufe (Stuhl, Tisch, Ringe, Dipbarren …), nimmt Ringzeit dieselbe Stufe mit anderem Gerät oder eine darunter."],
        ad: ["Was ist „Angriff & Abwehr“?", "Die Einheit, die im Kickboxen und Boxen an die Stelle von „Technik & Kondition“ getreten ist: ein Angriff und seine Abwehr, z. B. Low Kick und Checken oder Jab und Parieren. Erst jedes für sich, dann als Paar, dann die Abwehr mit Konter, zum Schluss eine freie Runde ohne Ansage. Danach ein kurzer kampfnaher Abschluss – die Kondition, getrennt vom Lernen. Das Paar wechselt jede Woche und passt zu deiner Stufe; mit einem Ziel (z. B. Low Kicks, Headmovement) kommt es aus dem Ziel. Mit Partner wechselt ihr euch ab. Im 6-Wochen-Block „Kondition für die letzten Runden“ bleibt die alte Technik-&-Kondition-Einheit."],
        forms: ["Kann ich gezielt nur Formen üben?", "Ja, im Taekwondo: In der Einheit unter „Was trainierst du heute?“ „Formen“ wählen – der Plan setzt sie auch selbst ein, wo früher „Technik & Kondition“ stand. Die Formen-Einheit übt die Form in Abschnitten erst langsam, dann im Tempo, die schwierigen Stellen einzeln, baut sie danach Stück für Stück zusammen und läuft die ganze Form, zuletzt ohne Ansage wie in der Prüfung. In jeder Runde sagt die Ansage die Schritte im Takt. In „Ablauf ansehen“ markierst du Schritte als schwierig, sie kommen dann als eigene Runde dran. In den Wochen vor einer Prüfung erinnert Ringzeit daran."],
        bagm: ["Kann ich die ganze Einheit am Sandsack machen?", "Ja. In der Einheit „Einheit anpassen“ öffnen, „Sandsack“ wählen und unter „Runden am Sandsack“ „Alles am Sack“ (oder „Mehr Sack“) nehmen, dann neu erstellen. Nur die erste Runde bleibt Schattenboxen; Distanz, Ausweichen und Winkel übst du am Sack. Ringzeit merkt sich die Wahl für diesen Ort. Mit einer Einschränkung an Hand, Schulter oder Ellbogen geht höchstens „Mehr Sack“."],
        fighter: ["Wie wirkt der Fighter-Schwerpunkt?", "Im Ratgeber unter „Kämpfer mit ähnlichem Stil“ einen Fighter wählen und „Training danach ausrichten“ tippen. 4 Wochen lang kommt in etwa zwei von drei Technik-Einheiten eine seiner Kombis, in Sparring-Einheiten einer seiner Drills und ab und zu eine seiner Übungen – nie in der Entlastungswoche. Auf „Heute“ öffnet der Hinweis „Im Stil von …“ sein Profil mit Quellen; dort kannst du den Schwerpunkt auch ändern oder beenden."],
        relax: ["Gibt es etwas zum Runterkommen?", "Unter Profil → Alltag & Pausen findest du Atmen und Entspannen – auch an Ruhetagen."],
        weight: ["Wo trage ich mein Gewicht ein?", "Unter „Verlauf“ → Gewicht. Am besten immer gleich wiegen: morgens, vor dem Frühstück."],
        comp: ["Wie trage ich ein Turnier ein?", "Profil → Termine & Ziele → Datum wählen und hinzufügen. Der Plan läuft dann darauf hin."],
        energy: ["Wie viel sollte ich essen?", "Im Ratgeber unter „Energiebedarf & Gewichtsklasse“: Lesetext zu deinem Sport und ein Rechner für deinen Tagesbedarf als Spanne – aus Größe, Gewicht, Alter, Arbeit und deinen Trainingstagen. Nichts davon wird gespeichert. Bis 18 gibt es nur den Lesetext."],
        wc: ["Wo gebe ich meine Gewichtsklasse an?", "Beim Turnier unter Profil → Termine & Ziele. Danach erinnert Ringzeit wöchentlich ans Wiegen und zeigt unter Verlauf, wie weit es noch ist."],
        prs: ["Wo sehe ich meinen Fortschritt?", "Unter „Verlauf“: Woche, Serie, Kalender, Abzeichen, Gewicht und Bestleistungen."],
        summary: ["Wie zeige ich meinem Trainer, was ich gemacht habe?", "Profil → App & Daten → Übersicht für den Trainer: als Bild oder Text, mit den letzten 4 Kalenderwochen."],
        arc: ["Was ist der Winter Arc?", "Eine freiwillige Challenge für die dunkle Jahreszeit mit kleinen täglichen Gewohnheiten. Starten und einstellen unter Profil → Termine & Ziele."],
        fit: ["Wie mache ich den Fitnesstest?", "Unter „Test“ → Fitnesstest → „Test starten“. Er dauert etwa 30 Minuten; mach ihn ausgeruht. Danach passt Ringzeit die Belastung an."],
        exam: ["Wie bereite ich mich auf die Gürtelprüfung vor?", "Unter „Test“ → Gürtelprüfung findest du, was verlangt wird, und kannst üben."],
        examDate: ["Wo trage ich einen Prüfungstermin ein?", "Profil → Termine & Ziele. Mit Termin plant Ringzeit die Vorbereitung ein."],
        backup: ["Wie sichere ich meine Daten?", "Profil → App & Daten → „Sicherung speichern“. Die Datei am besten in die Cloud oder an dich selbst schicken. Ringzeit erinnert dich regelmäßig."],
        phone: ["Ich habe ein neues Handy.", "Auf dem alten Handy „Sicherung speichern“, die Datei aufs neue Handy bringen und dort unter Profil → App & Daten „Sicherung laden“."],
        offline: ["Funktioniert die App ohne Internet?", "Ja. Nach dem ersten Laden läuft Ringzeit komplett offline."],
        privacy: ["Wer sieht meine Daten?", "Niemand. Alles bleibt auf deinem Handy, es gibt kein Konto und keinen Server. Deshalb ist die Sicherung wichtig."],
        season: ["Kann ich Feste und Jahreszeiten-Design ausschalten?", "Ja, unter Profil → App & Daten → Jahreszeiten-Design."],
        pain: ["Ich habe Schmerzen oder eine Verletzung.", "Training sofort abbrechen. Bei länger anhaltenden Beschwerden zum Arzt. Unter Profil → Über mich kannst du Einschränkungen angeben – Ringzeit lässt belastende Übungen dann weg."],
        ko: ["Ich hatte einen K.-o. oder Kopftreffer.", "Unter Profil → Alltag & Pausen eintragen. Ringzeit sperrt dann Sparring und harte Einheiten für die vorgeschriebene Zeit. Bei Kopfschmerz, Schwindel oder Übelkeit: ärztlich abklären."],
        kids: ["Was ist anders für Kinder und Jugendliche?", "Ringzeit richtet sich nach dem Geburtsdatum: Übungen, Belastung und erlaubte Techniken passen sich dem Alter an, Gewichtshinweise gibt es erst ab 15. Das Geburtsdatum steht unter Profil → Über mich."],
        hide: ["Kann ich Hinweise und Extras ausblenden?", "Ja. Profil → App & Daten → Hinweise & Extras: Seiten-Tipps, „Deine erste Woche“, die Schnellschalter bei der Einheit, die Wochenfrage, die Feiertagskarten und „Was ist neu“ einzeln aus- und jederzeit wieder einschalten."],
        keep: ["Feiertage oder Urlaub – wie trainiere ich weniger?", "Profil → Alltag & Pausen → Form halten → Zeitraum eintragen. Ringzeit plant dann nur 2 oder 3 kurze Einheiten pro Woche, zu Hause ohne Geräte, das Vereinstraining pausiert. Danach geht es normal weiter. Gar nicht trainieren? Dann eine Pause eintragen."],
        quick: ["Ich habe heute wenig Zeit – was tun?", "Bei der Einheit oben: „Nur 15 Minuten“ macht nur diese Einheit zur kurzen Express-Einheit. „Wenig Zeit“ kürzt alle Einheiten auf höchstens 30 Minuten, bis du es wieder ausschaltest."],
        fold: ["Wo sind die Übungen meiner Einheit?", "Die Abschnitte der Einheit sind gefaltet – tipp auf einen Abschnitt, dann siehst du die Übungen mit Erklärung. Nach „Training beginnen“ kommen sie Schritt für Schritt."],
        walk: ["Spaziergang oder Rodeln eintragen?", "Einheit → „+ Weitere Einheit“ → unter „Lockere Bewegung“ antippen, Dauer prüfen, speichern. Das zählt für die Belastung, aber nicht als Einheit des Tages."],
        guide: ["Wo lerne ich Bandagieren oder Erste Hilfe?", "Im Ratgeber: Bandagieren, Materialpflege, Erste Hilfe und Lesestoff zu deinem Sport."],
      },
    },
    en: {
      btn: "Help",
      title: "Help & questions",
      search: "Search, e.g. tournament or backup",
      here: "On this page",
      none: "Nothing found. Try another word – or browse the topics below.",
      go: "Take me there",
      tour: "Watch the app tour again",
      guide: "Open the guide",
      busy: ["Training in progress", "Finish or pause your training or the round timer first – then the help takes you there."],
      noTrain: {
        h: "No session planned right now",
        pause: (d) => (d ? `Your break lasts until ${d}. After that Ringzeit plans sessions again.` : "Your break is still on. End it when you want to train again."),
        pauseBtn: "Go to the break",
        noDays: "You haven't chosen any Ringzeit days yet. Add them and Ringzeit plans your sessions.",
        daysBtn: "Add training days",
        done: (d) => (d ? `All done. Your next session is on ${d}.` : "All done – no session planned in the coming weeks."),
      },
      topics: {
        start: "Getting started",
        plan: "Planning & week",
        train: "Training",
        progress: "History, weight & tournaments",
        tests: "Tests & gradings",
        data: "Data & phone",
        safety: "Safety & guide",
      },
      q: {
        what: ["What does Ringzeit do?", "Ringzeit adds to your club training. It plans your own sessions around your club days, guides you through each session with bell and voice, and adjusts the load to what you log. The app tour shows you where everything is in a minute."],
        firstDo: ["What do I do first?", "Open “Session” and tap “Start training” – the app guides you exercise by exercise. At the end you log how hard it was. That's all you need to start."],
        install: ["How do I put the app on my home screen?", "iPhone: in Safari tap “Share”, then “Add to Home Screen”. Android: in Chrome use the menu ⋮ → “Install app” or “Add to Home screen”. Afterwards Ringzeit starts like any app and also works offline."],
        sport: ["How do I change sport or discipline?", "Profile → About me → Sport & belt. Your plan is adjusted automatically."],
        belt: ["Where do I enter my belt or grade?", "Profile → About me → Sport & belt. There you also set your technique level – it decides which techniques come up."],
        lang: ["Can I change the language?", "Yes, top right on every page: DE or EN."],
        upd: ["How do I get the newest version?", "Ringzeit loads new versions by itself on the next start. Right away: Profile → App & data → “Check for updates”; if there is a new version, the app reloads. When the app comes back from the background it also checks by itself and then shows “New version available – Reload” on the home page. Your data always stays."],
        simple: ["This is too much – is there a simpler view?", "Yes. Choose the “Simple” view under Profile → App & data. You'll only see what matters; tests and history are in the profile."],
        club: ["How do I enter my club days?", "Profile → Training week → tap your club days and pick the length. Ringzeit plans your own sessions around them."],
        days: ["How do I change my training days or length?", "Profile → Training week: tap the days and set the length per session below. The plan is recalculated right away."],
        move: ["How do I move a session?", "Tap the session in the week, then “Move”. You'll see which days are free."],
        missed: ["I missed a session – now what?", "Missed sessions show up on “Today” with “Catch up” or “Skip”. Both are fine – the plan expects it."],
        clublog: ["How do I log a club session?", "On a club day “Today” shows the club session with “Log”. Pick what you did and how hard it was, so it counts towards your load."],
        adjust: ["How do I change type, place or equipment of a session?", "Open “Adjust session” at the top of the session: choose type, length, place and equipment and build the plan again."],
        prep: ["What is “Preparing the focus”?", "The last 2 minutes of the warm-up in every unit with technique rounds: the guiding sentence of the focus, then 2 or 3 short parts with timer and calls – slow and one by one, linked, at working pace. Solo, even with a partner. “Start now” goes straight into the main part. The total time stays the same."],
        plyo: ["What does the line “Bounce & burst today” mean?", "It counts the jumps and bouncing in the unit: bounce time, counted landings (on one leg) and estimated ground contacts. Each fitness level has fixed upper limits, 30 % less in deload weeks; rope skipping does not count. Finish a jump drill three times in a row completely, with effort 6 or lower and no complaints, and it grows by one small step: one more repetition in one set or 1 second more per set – first the amount, then a shorter rest, then faster commands. Effort 9 or more, complaints or an aborted drill take one step back."],
        load: ["What is automatic load distribution?", "Ringzeit spreads the load: at most 3 hard days, which you mark under Profile → Training week, the others alternate moderate (up to 6) and easy (up to 4). Strength, sparring and conditioning sit on the hard days. Only what is logged counts: after a hard entry yesterday (or two in 3 days) it gets easy, after one the day before yesterday moderate – also when you move a unit. If your form is bad, the hard day moves to the next fitting unit. If a hard day is missed, a later unit of the week becomes hard; if a moderate one is missed, the next technique unit gets one round more. Switch it on and off under Profile → Training week (from 18); from 5 training days a week (with club) Ringzeit asks by itself. Switched off, Ringzeit plans as before."],
        focus: ["How is the focus of a unit chosen?", "In turn: the focus that has waited longest comes next – footwork, defence and bounce & burst too. “More boxing” or “more kicks” shifts this slightly. If you add your height in your profile (optional), “against a taller” or “against a smaller opponent” comes a little more often to fit your build."],
        low: ["I'm short on time today.", "Tap “Short on time” in the unit (or under Profile → Everyday life & breaks). All units then last 30 minutes at most – today's too, as long as nothing is entered yet. The mode stays on until you switch it off; meanwhile it is shown at the top of the profile. Ringzeit then changes what you train: with club sessions strength upkeep and short intervals alternate, without a club strength once and otherwise technique with short intervals at the end – body weight only (a bag or a pull-up bar if chosen), no partner, all kicks to body height, the full warm-up. Before a tournament and for children the plan stays, only shorter."],
        week: ["Stressful week or lots of work?", "Under Profile → Daily life & breaks you tell Ringzeit how your week is going and how demanding your work is. It adjusts the sessions to it."],
        pause: ["I'm ill, injured or on holiday.", "Profile → Daily life & breaks → “Add break”. During the break the plan rests and your streak is kept; afterwards you ease back in."],
        block: ["What does “Foundation” or “Build” at the top mean?", "That is the training phase. With a tournament or grading date the plan runs through phases towards it – from foundation through build to taper –, without a date it stays at foundation."],
        start: ["How do I start training?", "Open “Session” and tap “Start training”. Timed exercises run with bell and voice, otherwise tap ✓; for strength you log the reps."],
        info: ["How is an exercise done?", "Tap ⓘ next to the exercise in the session: sketch, how to do it and the typical mistake."],
        finish: ["How do I finish a session?", "At the end of the training – or at the bottom of the session – enter length and effort and save."],
        effort: ["What does effort (RPE) mean?", "You choose how hard it was – from very easy to max (RPE 1–10). Be honest: Ringzeit sets the next sessions by it."],
        ftimer: ["I only need a round timer.", "The timer in the middle of the bottom bar is a free round timer – separate from the plan, e.g. for club training."],
        voice: ["How do I set the announcer?", "Profile → App & data → Round announcer: pick a voice and listen to a sample."],
        combos: ["Can I create my own combinations?", "Yes, under Profile → About me → My combos. They then come up in your sessions."],
        motive: ["What does my motivation do?", "It decides what the week is built for: “Get better at …” plans for your sport as before. “Get fitter”, “Look better”, “Become more flexible”, “Stay healthy & pain-free” and “Balance & clear head” start matching 6-week blocks one after another (e.g. aerobic base → Fitness & physique) and so change the strength, endurance and mobility sessions. Change it under Profile → Training week; on “Today” Ringzeit asks again every three months. At the end of every 6-week block a fitness test shows what it brought."],
        fitblk: ["What is the “Fitness & physique” block?", "Six weeks with more strength for the whole body (one exercise more, sets in the muscle-building range) and steady endurance, plus exercises such as curls, lateral raises or jumping jacks that only come up here. With exercises that have steps the first rule is: lower slowly (3 s), only then the next step."],
        ladder: ["What does “Step 3 of 7” at an exercise mean?", "Many bodyweight exercises have a ladder from easy to hard, e.g. push-ups from the wall to the archer. “Easier” and “Harder” change the step, Ringzeit remembers it. When you reach the top of the range in every set twice in a row, Ringzeit suggests the next step. If the equipment of a step is missing (chair, table, rings, dip bars …), Ringzeit takes the same step with other equipment or one below."],
        ad: ["What is “Attack & defence”?", "The unit that took the place of “Technique & conditioning” in kickboxing and boxing: one attack and its defence, e.g. low kick and check or jab and parry. First each on its own, then as a pair, then the defence with a counter, a free round without the voice at the end. Then a short fight-like finish – the conditioning, apart from the learning. The pair changes every week and fits your level; with a goal (e.g. low kicks, head movement) it comes from the goal. With a partner you take turns. In the 6-week block “Stamina for the last rounds” the old technique & conditioning unit stays."],
        forms: ["Can I practise just the forms?", "Yes, in taekwondo: in the session under “What are you training today?” choose “Forms” – the plan also sets it where “Technique & conditioning” used to be. The form unit practises the form in sections, slowly first, then in tempo, the difficult spots on their own, then put together piece by piece and the whole form, last without the voice as in the exam. In every round the voice calls the steps in time. In “Watch the sequence” you mark steps as difficult, they then get a round of their own. In the weeks before an exam Ringzeit reminds you."],
        bagm: ["Can I do the whole session on the heavy bag?", "Yes. Open “Adjust session”, choose “Bag” and under “Rounds at the heavy bag” take “All on the bag” (or “More bag”), then rebuild. Only the first round stays shadowboxing; range, evading and angles happen at the bag. Ringzeit remembers the choice for this place. With a limit at hand, shoulder or elbow at most “More bag”."],
        fighter: ["How does the fighter focus work?", "In the guide under “Fighters with a similar style” choose a fighter and tap “Train like this”. For 4 weeks about two of three technique sessions bring one of his combos, sparring sessions one of his drills and now and then one of his exercises – never in a deload week. On “Today” the note “In the style of …” opens his profile with sources; there you can also change or end the focus."],
        relax: ["Is there something to wind down?", "Profile → Daily life & breaks has breathing and relaxation – on rest days too."],
        weight: ["Where do I log my weight?", "Under “History” → Weight. Best weigh the same way each time: in the morning, before breakfast."],
        comp: ["How do I add a tournament?", "Profile → Dates & goals → pick the date and add it. The plan then leads up to it."],
        energy: ["How much should I eat?", "In the guide under “Energy needs & weight class”: a text for your sport and a calculator for your daily needs as a range – from height, weight, age, job and your training days. Nothing is stored. Under 18 there is only the text."],
        wc: ["Where do I set my weight class?", "With the tournament under Profile → Dates & goals. Ringzeit then reminds you weekly to weigh in and shows under History how far there is to go."],
        prs: ["Where do I see my progress?", "Under “History”: week, streak, calendar, badges, weight and personal bests."],
        summary: ["How do I show my coach what I did?", "Profile → App & data → Summary for your coach: as image or text, with the last 4 calendar weeks."],
        arc: ["What is the Winter Arc?", "A voluntary challenge for the dark season with small daily habits. Start and set it up under Profile → Dates & goals."],
        fit: ["How do I do the fitness test?", "Under “Test” → Fitness test → “Start test”. It takes about 30 minutes; do it rested. Ringzeit then adjusts the load."],
        exam: ["How do I prepare for my belt grading?", "Under “Test” → Grading you find what is asked and can practise."],
        examDate: ["Where do I enter a grading date?", "Profile → Dates & goals. With a date Ringzeit plans the preparation."],
        backup: ["How do I back up my data?", "Profile → App & data → “Save backup”. Best send the file to your cloud or to yourself. Ringzeit reminds you regularly."],
        phone: ["I have a new phone.", "On the old phone “Save backup”, bring the file to the new phone and use “Load backup” under Profile → App & data there."],
        offline: ["Does the app work without internet?", "Yes. After the first load Ringzeit runs fully offline."],
        privacy: ["Who sees my data?", "Nobody. Everything stays on your phone – no account, no server. That's why the backup matters."],
        season: ["Can I turn off feasts and the seasonal design?", "Yes, under Profile → App & data → Seasonal design."],
        pain: ["I have pain or an injury.", "Stop training right away. See a doctor if it lasts. Under Profile → About me you can enter limits – Ringzeit then leaves out exercises that strain them."],
        ko: ["I had a KO or head blows.", "Enter it under Profile → Daily life & breaks. Ringzeit then blocks sparring and hard sessions for the required time. With headache, dizziness or nausea: see a doctor."],
        kids: ["What is different for children and teens?", "Ringzeit goes by the date of birth: exercises, load and allowed techniques fit the age, weight notes only from 15. The date of birth is under Profile → About me."],
        hide: ["Can I switch off hints and extras?", "Yes. Profile → App & data → Hints & extras: page tips, “Your first week”, the quick switches at the session, the week question, the holiday cards and “What's new” – each off and back on any time."],
        keep: ["Holidays or vacation – how do I train less?", "Profile → Everyday life & breaks → Keep your form → add a period. Ringzeit then plans just 2 or 3 short sessions a week, at home without equipment, club training paused. Afterwards training goes on normally. Not training at all? Then log a break."],
        quick: ["I'm short on time today – what now?", "At the session at the top: “Just 15 minutes” turns only this session into a short express session. “Short on time” cuts all sessions to 30 minutes at most until you switch it off again."],
        fold: ["Where are the exercises of my session?", "The parts of the session are folded – tap a part to see its exercises with explanations. After “Begin training” they come step by step."],
        walk: ["How do I log a walk or sledging?", "Session → “+ Another unit” → tap it under “Easy movement”, check the length, save. It counts towards the load, not as the session of the day."],
        guide: ["Where do I learn hand wrapping or first aid?", "In the guide: hand wrapping, gear care, first aid and reading about your sport."],
      },
    },
  };
  const helpT = () => HELP_TXT[S.profile.lang === "de" ? "de" : "en"];
  const helpBtn = () => `<button type="button" class="helpbtn" data-help="1" aria-label="${helpT().title}">?</button>`;
  function helpItem(q, open) {
    const H = helpT(),
      [qq, a] = H.q[q[0]];
    return `<details class="hq" data-hq="${q[0]}" data-q="${esc((qq + " " + a).toLowerCase())}"${open ? " open" : ""}><summary>${esc(qq)}</summary><div><p>${esc(a)}</p>${q[3] ? `<button type="button" class="btn sec" data-help-go="${q[3]}">${H.go} ›</button>` : ""}</div></details>`;
  }
  function helpHtml() {
    const H = helpT(),
      page = ui.tab,
      here = HELP_Q.filter((q) => q[2].includes(page));
    let h = `<h3>${H.title}</h3><input id="helpQ" type="search" placeholder="${esc(H.search)}" autocomplete="off" aria-label="${esc(H.search)}"><p class="sub hnone" hidden>${esc(H.none)}</p>`;
    if (here.length) h += `<div class="hsec hhere"><div class="lab">${H.here}</div>${here.map((q) => helpItem(q)).join("")}</div>`;
    h += Object.entries(H.topics)
      .map(([k, l]) => `<details class="hgrp" data-hg="${k}"><summary>${l}</summary>${HELP_Q.filter((q) => q[1] === k).map((q) => helpItem(q)).join("")}</details>`)
      .join("");
    h += `<div class="acts2"><button type="button" class="btn sec" data-help-go="tour">${H.tour}</button><button type="button" class="btn sec" data-help-go="guide">${H.guide}</button></div><div class="acts2"><button type="button" class="btn" data-sx="close">${t("close")}</button></div>`;
    return h;
  }
  const openHelp = () => openSheet({ kind: "help" });
  /* search: filters in place (no re-render, so the keyboard stays open) */
  function helpFilter(v) {
    const box = document.getElementById("sheet");
    if (!box) return;
    const q = (v || "").trim().toLowerCase(),
      words = q.split(/\s+/).filter(Boolean),
      here = box.querySelector(".hhere");
    if (here) here.hidden = !!q;
    let n = 0;
    box.querySelectorAll(".hgrp").forEach((g) => {
      let m = 0;
      g.querySelectorAll(".hq").forEach((it) => {
        const hit = !q || words.every((w) => it.dataset.q.includes(w));
        it.hidden = !hit;
        if (hit) m++;
      });
      g.hidden = !m;
      g.open = !!q && m > 0;
      n += m;
    });
    const none = box.querySelector(".hnone");
    if (none) none.hidden = !q || n > 0;
  }
  /* go to the function: the right page or profile section, the spot scrolled into view and marked for a moment */
  /* targets that need a session: the help leads to one that is really there (Codeprüfung 15.11.2026) */
  const HELP_SESS = new Set(["start", "finish", "adjust", "move"]);
  // the day for a session target: a chosen day that fits, else the next planned and not yet done session (14 days);
  // "finish" looks at today first
  function helpDay(key) {
    const td = iso(today()),
      fits = (ds) => !!ds && ds >= td && !!planOn(ds) && !doneOn(ds);
    if (key === "finish" && fits(td)) return td;
    if (fits(ui.sel)) return ui.sel;
    for (let i = 0; i < 14; i++) {
      const ds = iso(addDays(today(), i));
      if (fits(ds)) return ds;
    }
    return null;
  }
  // no session to lead to: say why, with the button that helps
  function helpNoTrain() {
    const N = helpT().noTrain,
      td = iso(today()),
      pz = pausedOn(td) || (S.pauses || []).find((x) => x.from > td && x.from <= iso(addDays(today(), 13)));
    let msg, btn;
    if (pz) {
      msg = N.pause(pz.to ? fmtDate(pz.to) : "");
      btn = ["pause", N.pauseBtn];
    } else if (!(S.profile.days || []).length) {
      msg = N.noDays;
      btn = ["days", N.daysBtn];
    } else {
      let next = "";
      for (let i = 14; i < 70 && !next; i++) {
        const ds = iso(addDays(today(), i));
        if (planOn(ds) && !doneOn(ds)) next = ds;
      }
      msg = N.done(next ? fmtDate(next) : "");
    }
    ui.tab = "week";
    render(true);
    openSheet({ kind: "show", title: N.h, html: `<p class="sub">${esc(msg)}</p>${btn ? `<div class="acts2"><button type="button" class="btn sec" data-help-go="${btn[0]}">${esc(btn[1])} ›</button></div>` : ""}` });
  }
  function helpGo(key) {
    const g = HELP_GO[key];
    if (!g) return;
    closeSheet();
    // a begun training or a running round timer is kept: only its own session can be shown, nothing else
    const ftBusy = ui.ft && ui.ft.phase !== "setup";
    if (key === "ftimer" && ui.ft) return openFt();
    if (ui.workout || ftBusy) {
      if (!(ui.workout && !ftBusy && HELP_SESS.has(key))) {
        const B = helpT().busy;
        return openSheet({ kind: "show", title: B[0], html: `<p class="sub">${esc(B[1])}</p>` });
      }
      ui.tab = "session";
      ui.sel = ui.workout.ds;
      render(true);
      return setTimeout(() => helpMark(g.sel), 80);
    }
    // an idle timer screen is closed
    if (ui.ft) closeFt();
    if (g.run) return g.run();
    if (HELP_SESS.has(key)) {
      const ds = helpDay(key);
      if (!ds) return helpNoTrain();
      ui.sel = ds;
    }
    if (g.tab) {
      ui.tab = g.tab;
      if (g.tab === "profile") ui.profSec = g.sec || null;
      ui.profSub = g.sel ? "*" : null; // (Teil 131) the whole area on one page, so the marked spot is there
      if (g.view) ui.testView = g.view;
      if (g.tab === "test") ui.testOpen = false;
      render(true);
    }
    // after the page has settled (render may still swap parts in)
    setTimeout(() => helpMark(g.sel), 80);
  }
  function helpMark(sel) {
    // the alternatives in the order given (the first one that exists), not in page order
    let el = null;
    for (const part of (sel || "").split(/,\s*/)) if (part && !el) el = document.querySelector(part);
    if (!el) {
      if (typeof scrollTo === "function") scrollTo(0, 0);
      return;
    }
    const d = el.closest("details");
    if (d) d.open = true;
    if (el.tagName === "DETAILS") el.open = true;
    // a button is marked itself (in a long open panel the frame would be off screen), other spots with their panel
    const box = el.tagName === "BUTTON" ? el : el.closest(".panel") || el.closest(".field, details") || el;
    if (box.scrollIntoView) box.scrollIntoView({ block: "center", behavior: "smooth" });
    box.classList.add("hlp");
    setTimeout(() => box.classList.remove("hlp"), 2600);
  }
