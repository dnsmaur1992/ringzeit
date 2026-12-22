# Ringzeit Dev – Umsetzungsstand

## Ziel und Basis

- Ziel: `https://github.com/dnsmaur1992/ringzeit-dev`, Pages `https://dnsmaur1992.github.io/ringzeit-dev/`
- Referenz (nur lesend): `https://github.com/dnsmaur1992/ringzeit`, Stand `ff7a7d8`
- Vergleichsbasis: `ringzeit-dev` @ `914ed7deed48b045cd3b220d1c0c3dfd4c2e483b` (manuelle Kopie der stabilen App, kein Git-Klon)
- Lieferweg: Dateien als ZIP aus dem Chat, manueller Upload durch den Betreiber. Kein Push durch Claude.

## Aktueller Teil

| Paket | Teil | Modell | Status |
|---|---|---|---|
| W1 | 0 – Entwicklungskopie isolieren | Opus | ABGENOMMEN (03.11.2026, Stand `b8b6443`) |
| W1 | 1 – Architektur und Vergleichsbasis | Opus | ABGENOMMEN (03.11.2026, Stand `e708335`) |
| W2 | 2 – Gemeinsamer Kern und Kickboxmodul | Opus (statt Sonnet, wegen Umfang) | ABGENOMMEN (03.11.2026, Stand `b0c5251`) |
| W2 | 2-B – Wiederaufnahme, Sprachausgabe, klare Texte | Sonnet 5.5 | ABGENOMMEN (03.11.2026, Stand `a7e29d1`) |
| W3 | 3-Q – Daten- und Belastungskonzept | Opus 5.5 | ABGENOMMEN (03.11.2026, Stand 97bf4f1) |
| W3 | 3-U – Historie, Belastung, Auswahl | Sonnet 5.5 | ABGENOMMEN (03.11.2026, Stand `5484843`, App-Version 03.11.2026 12:27; Sicherungs-Rückladung nicht von Hand getestet, nur automatisch) |
| W3 | 3-D – Stabile IDs, strukturierte Dosierung, Timer-Text-Abweichungen | Sonnet 5.5 | ABGENOMMEN (03.11.2026, Stand `e7fb557` inkl. Korrektur „Freier Lauf“, App-Version 03.11.2026 13:50; Altdaten, Full-Contact-Abhärtung und explosive Sätze nur automatisch getestet, auf Wunsch des Betreibers nicht von Hand) |
| W4 | 4a-Q – Boxquellen und Trainingskonzept | Opus 5.5 | ABGENOMMEN (03.11.2026 15:47, Stand `278b269`; `docs/boxing-concept.md`, `docs/rules-sources.md` R2, T3–T5) |
| W4 | 4a-U – Boxpläne (Entwicklungsvorschau) | Sonnet 5.5 | ABGENOMMEN (03.11.2026, Stand `a1c2946`, App-Version 03.11.2026 16:32, 164 Tests) |
| W4 | 4b – Gemeinsame Tipps und Boxeinstieg | Sonnet 5.5 | ABGENOMMEN (03.11.2026 17:27, Stand `e3c44f2`, App-Version 03.11.2026 17:21, 169 Tests) |
| W5 | 5 – Taekwondoquellen und Grad-/Trainingsmodell | Opus 5.5 | ABGENOMMEN (03.11.2026 18:02, Stand `0d01538`; `docs/taekwondo-concept.md`, `docs/rules-sources.md` R3a–R3d, R4a–R4d; nur Konzept, kein Code) |
| W5 | 6a – Gürtelbereich und Dobok | Sonnet 5.5 | ABGENOMMEN (03.11.2026 19:45, Stand `86a9b52`, App-Version 03.11.2026 19:13, 186 Tests; Nachbesserungen siehe unten) |
| W5 | 6b – WT-Pläne | Sonnet 5.5 | ABGENOMMEN (03.11.2026 21:39, App-Version 03.11.2026 21:38, 201 Tests) |
| W7 | 6c – ITF-D-Pläne | Sonnet 5.5 | ABGENOMMEN (03.11.2026 21:59, Stand `58224bd`, App-Version 03.11.2026 21:47, 206 Tests) |
| W8 | 6d – Stilbezogene Inhalte | Sonnet 5.5 | ABGENOMMEN (03.11.2026 22:36, Stand `df2ab31`, App-Version 03.11.2026 22:31, 213 Tests; inkl. Nachbesserungen 6d-2 Tipps und 6d-3 Rundentimer) |
| W8 | 7a – Automatische Gesamtprüfung | Opus 5.5 | ABGENOMMEN (gesichtet 04.11.2026, Stand `07ff90f`) |
| W8 | 7b – Korrekturen B1–B8 | Opus 5.5 | ABGENOMMEN (04.11.2026 06:43, Stand `6799ac7`, App-Version 04.11.2026 06:24, 223 Tests) |
| W8 | 7b-2 – Kraft, Kondition, Mobility nach Hauptsport | Opus 5.5 | ABGENOMMEN (04.11.2026 08:47, Stand `11ddc02`, App-Version 04.11.2026 08:06, 227 Tests) |
| W8 | 7c – Prüflisten, Ablöse-Anleitung, Endlieferung (inkl. 7c-2 ⓘ, 7c-3 Sommer, 7c-4 Gürtelreiter, README) | Opus 5.5 | ABGENOMMEN (04.11.2026 08:47, Stand `11ddc02`) |
| **W8** | **Gesamtprojekt** | – | **ABGESCHLOSSEN – Gesamtabnahme durch den Betreiber am 04.11.2026 08:47, Stand `11ddc02`, App-Version 04.11.2026 08:06** |

## 4b – Gemeinsame Tipps und Boxeinstieg (Umsetzung)

- **B1 Tipps/Wissenswertes**: dieselbe Anzeige wie beim Kickboxen (Ladebildschirm, Übungshinweise), nach Hauptsport gefiltert. Kickbox-Tipps tragen `k`, Box-Tipps (9) und Box-Fakten (7) `b` (Quellen Olympedia/Wikipedia in den Fakten); Box-Tipps zeigen „Hinweis aus dem Training – im Zweifel mit deinem Trainer abstimmen“ (Trainerprüfung empfohlen).
- **B2 Kleidung**: blau (links)/rot (rechts) mit weißer Gürtellinie auch im Ladebildschirm und im Onboarding, wenn Hauptsport Boxen.
- **B3 Ratgeber/Inhalte**: `src/app/34b-guide-box.js` – Themen Handschuhe & Bandagen, Sandsack, Amateurboxen-Geschichte (neutral, mit Quellen), Regeln & Links (DBV-WKB, Stand 01.09.2026, nur verlinkt); Kickbox-/WAKO-Themen (Schienbein, Kampfrichter, Disziplinen, Turniertag, Handschuhe) erscheinen für Boxer nicht, allgemeine Themen bleiben; Materialpflege ohne Schienbeinschutz; Packliste Boxen aus der WKB abgeleitet (eigene Punkte weiter möglich); Tour-Einleitung, Grundlagen-Hinweis und Teilen-Text DE/EN je Sportart; Bandagenvideo des Vereins bleibt für beide Sportarten.
- **B4 Einstieg und Freigabe**: Onboarding fragt zuerst die Sportart (nur wenn mehr als eine sichtbar), Boxer überspringen die Kickbox-Disziplinfrage; Technik-Test mit Boxbeschreibung (Jab, Cross, Haken, Uppercut, Deckung, Beinarbeit) und reiner Technikbewertung für die andere Sportart ohne Wiederholung des Fitnesstests (`techBy` je Sportart, Verlaufsansicht zeigt weiter den letzten vollständigen Test); Boxen `visible: true`, kein Vorschauhinweis mehr (nur Hinweis „Boxeinheit nach DBV-Regeln“ mit Regel-Link).
- **Grenzen**: Skizzen für Meiden/Körperhaken noch nicht vorhanden; Boxtipps sind Erinnerungen an bekannte Grundlagen und nicht trainergeprüft; Flexibilitätstest-Beschreibung für Boxer neutraler formuliert (Beinschwung statt Sidekick-Höhe).

## Entscheidungen

- Projektname „Ringzeit Dev“, frische Entwicklungsdaten, kein Altimport (Gesamtauftrag 6A).
- 03.11.2026, Schritt 0: Dev-App läuft unter `/ringzeit-dev/`. Daten nur lokal auf dem Gerät; Cloud-/Claude-Host-Speicherung abgeschaltet (`CLOUD_SYNC = false`).
- 03.11.2026, Schritt 0: Sicherungen der stabilen App werden in der Dev-App abgelehnt (Durchsetzung „kein Altimport“); eigene Dev-Sicherungen lassen sich speichern und zurückladen.
- Kontingent: Wochenlimit setzt dienstags 04:00 zurück.
- 03.11.2026, Schritt 1: Ordnerstruktur `core/`, `catalog/`, `sports/`, `app/` vom Betreiber als nachvollziehbar bestätigt. Schritt 2 als ein Umbau mit einer Abnahme (2.1–2.3 nur interne Zwischenstände mit Prüfung), weil es eine Entwicklungsversion ist und Rückfallmechanismen vorhanden sind. Übergang über `RZ`-Naht empfohlen (Verträge: `architecture.md` Abschnitt 6).
- 03.11.2026, Schritt 1: Satzpause, die beim Vor-/Zurückblättern verworfen wird, bleibt in Schritt 2 unverändert; mögliche Korrektur in 2-B (umgesetzt, siehe unten).
- 03.11.2026, Schritt 2: `RT`, `okEx`/`pickEx` bleiben vorerst in `app/08-plan.js` (mit Planlogik bzw. Profilgrenzen verwoben); Umzug, wenn 3-U/4a sie ohnehin anpassen.
- 03.11.2026, 2-B (Betreiber: „Android, Deutsch, mehr weiß ich nicht“; übrige Vorschläge unwidersprochen übernommen): Wiederaufnahme mit Dialog (immer, bei Stand älter als 24 h mit Zusatzzeile), Timer pausiert, nichts wird automatisch verbucht; paginierte Satzpause bleibt erhalten, wenn man zur selben Übung zurückkommt; Nackenübung überall „Isometrische Nackenkräftigung – Halteübung“, Dosierung unverändert 4 × 10 s (Text an den Timer angepasst, keine Mehrbelastung – der Full-Contact-Text „15 s, 2 Durchgänge“ entfällt).
- 03.11.2026, 3-Q (Betreiber): E1 Sportart je Einheit = Hauptsport aus Inbetriebnahme, je Einheit umstellbar (eigene und Verein); E2 Wochenstruktur bleibt, Inhalt aus gewählter Sportart; E3 Turniere/Prüfungen mit Sportart, Turniere jeder Sportart steuern die Belastungsphasen, Gürtelprüfung nur ihr Sport; E4 keine „sonstigen Aktivitäten“, dafür „Freier Lauf“ (Minuten, km, Anstrengung); E5 Dauer und Anstrengung Pflicht, keine Vorauswahl; E6 jede Woche startet mit fester Vorlage, Nicht-Begonnenes verfällt, Ergebnisse steuern Umfang/Intensität auch unbegonnener Einheiten der laufenden Woche, nicht die Tage; E7 Mittelweg: Fitnesstest löst Level aus, Technikteil je Sportart, Level je Sportart, Wettkampfklasse frei wählbar (FC/K1-Fitnesssperre entfällt). Details: `docs/data-load-concept.md`.
- 03.11.2026, 3-Q-Sichtung: Schutzregeln (Art-Tausch bei KO/Vereins-Sparring/stressiger Woche/Ramadan) bleiben; A1–A4, A8, A9, A11 wie vorgeschlagen; A5 ein Satz = erst links, dann rechts; A6 Nackenprogression bleibt, Text „je Richtung“ + Skizze mit vier Richtungen; A7 Kick-Halten-Timer auf ca. 4 Min.; A10 explosiv bleibt explosiv, langsam bleibt langsam; A12 Satzzahl gilt (3 × 4 Sprints).
- 03.11.2026, Schritt 1: Vergleichsbasis um vier Profile (Schulter/Rücken, wenig Zeit, 5 Tage, Gürtelprüfung) und zwei Abläufe „Navigieren während des Trainings und Fortsetzen“ erweitert.

## Prüfungen

Schritt 0 (03.11.2026, automatisch, nicht auf echten Geräten):
- `node --test tests/training.test.mjs`: 105/105 bestanden (vor und nach der Änderung).
- `node tests/isolation.e2e.mjs` gegen die stabile App `ff7a7d8` in Chromium auf gemeinsamer Origin (localhost): 12/12 bestanden – getrennte Schlüssel, Caches, Service Worker und Manifest; Cloud bleibt aus; eigene Sicherung hin und zurück; stabile Sicherung abgelehnt; Reset und Update der Dev-App lassen stabile Daten und Caches unberührt; Offline-Neustart der Dev-App.
- Beobachtet: ein Update der *stabilen* App löscht den Dev-Cache (nicht die Dev-Daten); siehe `architecture.md`.

Schritt 1 (03.11.2026, automatisch):
- `node tests/baseline.mjs`: Vergleichsbasis Kickboxen aufgenommen (12 Profile × ohne/mit Historie × 9 Einheiten + 2 Navigationsabläufe), reproduziert, Empfindlichkeit gegen geänderte Dosierung, Rundenregel und nicht pausierenden Timer geprüft.
- Bestandstests unverändert 105/105.

Schritt 2 (03.11.2026, automatisch; Zwischenstände lokal geprüft):
- 2.1 Aufteilung: zusammengesetztes `build/ringzeit.html` byte-gleich zur früheren `src/ringzeit.html`; komprimierte `index.html` bis auf den Versionsstempel byte-gleich zur veröffentlichten; Bestandstests 105/105; Vergleichsbasis identisch; Isolationstest 12/12.
- 2.2 Kerndienste (`core/format`, `dates`, `random`, `storage`, `fmt`/`fmtS` zusammengeführt): Bestandstests 105/105; neue Modultests 9/9 (u. a. Speicher voll → einmal verdichten, Cloud aus, Cloud-Spiegel mit Testhost, Modulgrenzen); Vergleichsbasis identisch; Isolationstest 12/12.
- 2.3 Katalog und Kickboxmodul (`catalog/exercises.js`, `sports/kickboxing/*`, `sports/index.js`, `planContext`): Bestandstests 105/105; Modultests 9/9; Vergleichsbasis identisch (24 Profilläufe × 9 Einheiten + 2 Navigationsabläufe); Isolationstest 12/12.
- Browser-Rauchtest der komprimierten App (Chromium, 390 × 844): Start ohne Konsolenfehler, Speicher lokal unter `ringzeit-dev.v1`, Einheit starten, Aufwärm-Timer läuft.
- Nicht geprüft: echte Geräte (iOS/Android), Ton/Sprachausgabe, Bildschirmsperre.

2-B (03.11.2026, automatisch; nicht auf echten Geräten):
- `node --test tests/training.test.mjs tests/core.test.mjs`: 122/122 (113 + 9; neu: Wiederaufnahme ×4, Satzpause beim Blättern, Nackenübung, Ansagen ×2).
- `node tests/baseline.mjs`: unverändert identisch (24 Profilläufe × 9 Einheiten, 2 Abläufe). Absichtlich geändert, aber von der Vergleichsbasis nicht erfasst: Texte/Name der Nackenübung, Wiederaufnahme, Satzpause beim Blättern, Ansage-Wiederholung – dafür eigene Tests.
- `node tests/isolation.e2e.mjs ../ringzeit`: 12/12.
- Chromium (komprimierte App, 390 × 844): Einheit starten → Seite neu laden → Dialog „Training fortsetzen?“ (Dienstag, 3.11. … Schritt 1 von 15) → „Fortsetzen“ → Ablauf an derselben Stelle, Timer auf Pause; keine Konsolenfehler.
- Android-Sprachausgabe: **nicht reproduziert** (kein Gerät, keine Gerätedaten). Es wurden nur begründete Absicherungen eingebaut, kein Fehler als „behoben“ gemeldet: (1) Sprachcode `de_DE` → `de-DE` (Android meldet Unterstriche; manche Engines wählen sonst die Standardstimme), (2) Stimmenliste beim Start einmal anfordern (Chrome lädt sie verzögert), (3) bei Fehlern (`synthesis-failed`, `language-unavailable` …) bis zu zwei Wiederholungen: nächstbeste Stimme, dann nur Sprache, (4) letzter Fehler erscheint unter Profil → App & Daten → „Stimme der Ansagen“ zur Diagnose. Unverändert: Offline-Stimmen bevorzugt, Online-Stimmen abgewertet, kein Cloud-TTS.

Manuelle Abnahmen:
- 03.11.2026: 3-D vom Betreiber abgenommen („Ich nehme 3d hiermit ab“; drei Prüfpunkte bewusst nicht von Hand) – Stand `main` @ `e7fb557`, App-Version 03.11.2026 13:50. Korrektur nach Test: bei „Freier Lauf“ war „Intervalle“ mitmarkiert (Fehler aus 3-U), behoben und getestet. **Wochenpaket 3/8 abgeschlossen.**
- 03.11.2026: 2-B vom Betreiber auf dem Handy (App-Version 03.11.2026 08:34) getestet und abgenommen – Stand `main` @ `a7e29d1` (inkl. Entfernen von `docs/todo-bedienung-akku.md` und `src/core/text.txt`). **Wochenpaket 2/8 abgeschlossen.**
- 03.11.2026: Schritt 1 vom Betreiber gesichtet und abgenommen – Stand `main` @ `e708335` (`docs/architecture.md`, Vergleichsbasis). Bestätigt: Ordnerstruktur, Übergang über `RZ`, Schritt 2 als ein Umbau. **Wochenpaket 1/8 abgeschlossen.**
- 03.11.2026: Schritt 0 vom Betreiber manuell getestet und abgenommen („Alle Tests erfolgreich“) – Stand `main` @ `b8b6443`, App-Version 03.11.2026 04:47, Testliste: Dev-Version/Ladebild, frisches Profil, stabile Daten unverändert, eigene installierte App, Sicherung hin/zurück und Ablehnung stabiler Sicherung, Neu starten nur Dev, Offline-Start.

- 03.11.2026, 3-U (Betreiber): Vorauswahlen und vorbelegte Dauer bleiben wie bisher (E5 geändert); Sportwahl wird sichtbar (zurzeit nur Kickboxen); keine interne Testansicht nötig (Dev-App). Umsetzung und Abweichungen: `data-load-concept.md` Abschnitt 9. Schwelle der Bereichsregel 0,35 statt 0,4 (sonst löst hartes Sparring nie aus).
- 03.11.2026, 4a-Q (Betreiber): B1 Regeln in der App nur verlinkt (WKB-PDF), keine Unzen/Gewichtstabellen · B2 Partnertage = Aufgabensparring, höchstens eine Runde „Freies Touch-Sparring“ (30–40 % Schlaghärte, Partner + Schutz, ab Fortgeschritten, Hinweis „nur nach Absprache mit Trainer“) · B3 keine Abhärtung, dafür Handgelenk & Griff; mehr Beinarbeit und Meiden mit dem Kopf · B4 über 40: 3 × 2 Min., „kein offizielles DBV-Format“. Details `docs/boxing-concept.md`.
- 03.11.2026, 3-D (Betreiber): A10 nach Vorschlag (in explosiven Blöcken ohne Gewichte nur Schnellkraftübungen mit 3–5 Wdh.; „langsam (3 s ab)“ nur in langsamen Blöcken). Umsetzung und Abweichungen: `docs/data-load-concept.md` §10 (stabile Text-IDs mit Migration in `hydrate`, `core/prescription.js`, A1–A12 und neu A13 Schienbein-Checks). Vergleichsbasis neu aufgezeichnet.

## 4a-U – Boxpläne (Umsetzung)

- **U1 Regeln** (`src/sports/boxing/rules.js`): DBV-Altersklasse nach Kalenderjahr (U13/U15/U17/U19/Erwachsene, §46), Rundenlänge je Klasse (§47, immer 3 Runden, 1 min Pause), Trainingsstandard ohne Turnier (3 × 3 min; jüngere Klassen mit der Rundenlänge ihrer Klasse; über 40: 3 × 2 min, „kein offizielles DBV-Format“), K.o.-Sperre 30 Tage (§89, Hinweis auf Steigerung und Anhang 5), Link zur WKB. Ohne Geburtsjahr gilt „Erwachsene“ (Betreiber, 03.11.2026). Boxen ist als `visible: false, preview: true` registriert.
- **U2 Technik** (`src/sports/boxing/techniques.js`, `tasks.js`): nur Schläge und gemeinsame Bewegungen aus dem Bestand (keine neuen Skizzen; Skizzen für Meiden/Körperhaken kommen mit 4b), Kombinationen je Level, Konterbausteine mit vorgegebener Gegneraktion, neun Boxaufgaben.
- **U3 Planer** (`src/app/08-plan.js`): `buildSession` setzt die Sportart der Einheit (`buildSport`); `discOf()` liefert für Boxen „box“, damit keine Kickbox-Disziplinregel greift. Neue Rundenarten „Beinarbeit-Runde“ und „Meiden & Kontern“ (immer mit Gegneraktion, A/B-Rahmen wie bei Partnerrunden); höherer Anteil an Beinarbeit und Meiden. Block „Handgelenk & Griff“ (6 min, fest) statt Abhärtung: Handtuch und Faustschluss immer, dazu eine Übung nach Alter, Level, Einschränkung und Ausrüstung (Faust-Stütz, Faust-Liegestütze, Handgelenk beugen/strecken, Fingerstrecken, Nackenhalten – nie doppelt zur Kraft-Übung); Kinder nur Handtuch und Griff.
- **U4 Partner**: Aufgabensparring; „Freies Touch-Sparring“ höchstens einmal je Einheit, nicht für Anfänger, Kinder, in Tapering-/Erholungswochen und nicht bei K.o.-Sperre, mit Hinweis „nur nach Absprache mit deinem Trainer und unter Aufsicht“. Kinder sparren nicht mit Partner. Gegneraktionen nur Schläge.
- **U5 Tests**: Kickbox-Baseline unverändert (24 Profile × 9 Einheiten, 2 Abläufe); neue Tests für Regeln, Daten, Formate, Handgelenkblock, Touch-Sparring, K.o.-Sperre (Boxen 30 Tage, Kickboxen 4 Wochen), Wechsel Boxen ↔ Kickboxen mit gemeinsamer Belastung. Bestehende Tests, die „boxing“ als unfertige Sportart benutzten, nutzen jetzt „taekwondo“.
- **Entwicklungsvorschau**: Boxen erscheint in der Sportwahl der Einheit und (auf Wunsch des Betreibers, 03.11.2026 16:13) als Hauptsport im Profil, jeweils nur als „Boxen“ beschriftet (die Vorschau ist in der Einheit durch Hinweis und Regel-Link gekennzeichnet); in der Einheit mit Hinweis und Link zum Regelwerk; nicht im normalen Menü und nicht im Onboarding. Mit Hauptsport Boxen entfallen im Profil Disziplin und Fokus, Kopfzeile und Zusammenfassung nennen „Boxen“, Kickbox-Regelmarken werden nicht gezeigt, der Wochenplan nutzt das Boxmuster.
- **Korrektur nach erstem Test (03.11.2026 16:11)**: In Boxeinheiten tauchte „Kick-Intervalle“ (Kraft/Kondition) auf. Alle Katalogübungen, deren Text Kicks nennt, sind jetzt für Boxen ausgeschlossen (`BOX_NO_EX`: Kick-Intervalle, Einbeinstand mit Kick-Hold, Zeitlupen-Kicks, Kick-Halten, Adduktoren & Spagat, Woodchopper, Copenhagen Plank); ein Test prüft, dass jede Katalogübung mit „Kick“ im Text dort steht.
- **Meiden-Runde ohne Gegneraussage** (Betreiber, 03.11.2026 16:24): Die Runde „Meiden & Kontern“ nennt nur die Abwehr und den Konter, nicht die Aktion des Gegners (bisher A/B-Rahmen, wirkte wie eine Partnerübung). Beschriftung in der Auswahl nur noch „Boxen“ (Betreiber, 16:28). Echte Gegneraktionen gibt es weiter nur in Partnerrunden. Dehnen/Halteübungen für die Beine bleiben unverändert (Betreiber).
- **Boxkleidung der Startseiten-Figuren** (Betreiber, 03.11.2026 16:30): Ist die gezeigte Einheit auf Boxen gestellt (Auswahl in der Einheit, sonst gebaute Einheit, sonst Hauptsport), tragen die Figuren Shirt und Hose in einer Farbe mit weißer Gürtellinie: links blau, rechts rot; die Szene zeigt dann die Boxpose (Jab gegen Meiden). Bei Kickboxen unverändert. Vorgezogen aus 4b („Kleidung als Parameter“, `docs/architecture.md`); die Sommer-Badehose wird bei Boxkleidung nicht gezeichnet.
- **Bekannte Grenzen**: Das Onboarding fragt weiter nur die Kickbox-Disziplin ab (Hauptsport Boxen nur im Profil). Wettkämpfe der Sportart Boxen nutzen das DBV-Format. Keine Skizzen für Meiden/Körperhaken (4b). Keine Gewichtsklassen/Handschuhgewichte (verlinkt). Eigene Kombinationen aus dem Verein (`myCombos`) gelten nur für Kickboxen.

## Offen

- Cacheproblem der stabilen App (siehe oben) – nur per eigenem Auftrag an der stabilen App behebbar.
- `docs/rules-sources.md` angelegt (3-Q): Trainingsquellen T1/T2 für das Belastungsmodell; Verbandsregeln folgen in 4a-Q/5, WAKO-Fassung weiter unbelegt.
- 3-U: Technik-Test für eine neue Sportart (nur Technikteil) und die Frage nach dem Hauptsport in der Inbetriebnahme haben noch keine Oberfläche; beides erst sinnvoll, wenn eine zweite Sportart sichtbar ist (Kern `levelFor` ist fertig und getestet).
- Android-Sprachausgabe: Ursache nicht belegt. Für gezielte Behebung werden Gerät, Android-Version, Browser/installierte App und die Fehlermeldung unter „Stimme der Ansagen“ benötigt.
- Android-Tonprüfung aus der früheren `docs/todo-bedienung-akku.md` (entfernt) steht jetzt hier.

## 6a – Gürtelbereich und Dobok (Umsetzung)

- **Sichtbarkeit**: Taekwondo steht ab 6a ohne Zusatz „Vorschau“ in allen Sportauswahlen. Einheiten bestehen vorerst nur aus sportneutralen Blöcken (Kraft, Kondition, Beweglichkeit, Abhärtung) mit Hinweis „Taekwondo-Technik und Partnerübungen folgen mit den WT- und ITF-Plänen“; Technik, Formate und Regelprofile kommen mit 6b (WT) und 6c (ITF).
- **Style** (WT / DTU oder ITF-D) wird im Profil (Ziele → Taekwondo-Grad) und im Onboarding gewählt, nicht je Einheit. Das Onboarding fragt bei Taekwondo Style und aktuellen Grad statt der Kickbox-Disziplin.
- **Grade**: WT 10.–1. Kup, 1. Dan, unter 15 Jahren 1. Poom statt Dan; ITF-D 10.–1. Kup und 1. Dan; kein höherer Dan, kein Minikup. Grad je Style getrennt, **kein Übertrag**. Ein Grad ändert sich nur durch Ersteintrag, manuelle Korrektur oder eine bestandene Prüfung, die der Betreiber bestätigt („Grad übernehmen?“ – erst nach Ja); Einheiten, Abzeichen und Fitnesstest ändern ihn nie.
- **Prüfung**: Datum + Zielgrad, Ergebnis bestanden/nicht bestanden, Verlauf (Datum, Style, Grad, Art, Ergebnis). Übersicht je Grad „laut PO“ mit Prüfungsteilen, Formname (nur Name, kein Inhalt; WT: übliche Taegeuk-Folge mit Hinweis, PO nennt nur die Nummer) und Mindestwartezeit als Hinweis (keine Sperre). Teile ohne App-Inhalt: „im Verein vorbereiten“. Kein Bruchtest für unter 15 (WT).
- **Dobok-Figuren**: Ist Taekwondo gezeigt (Einheit, sonst Hauptsport; Ladebild, Onboarding, Startseite), tragen die Figuren einen weißen Dobok mit V-Kragen; der Gürtel entspricht dem Grad des gewählten Styles (kein Grad = weißer Standardgürtel; Poom rot/schwarz geteilt). Badehose/Saisonschmuck ersetzen den Dobok nicht, keine Logos. Gürtelfarben ITF-D = DTU (Angabe des Betreibers 03.11.2026); die zweite Farbe läuft als Längsstreifen mittig über den ganzen Gürtel (Betreiber, 03.11.2026 19:02), auch am Farbfeld im Profil und an den Gürtelenden.
- **Technik-Test** Taekwondo: eigene Beschreibung (nur Technik), Stufe je Style.
- **Sicherung**: `profile.tkd` (Style, Grade, Verlauf, Prüfungen) gehört zum Profil und damit zur Sicherung; `migrate` normalisiert.
- **Code**: `src/sports/taekwondo/{index,grades}.js`, `src/app/36-tkd-grade.js`; Tests 186 (neu: Grade/Gürtel/Wartezeiten/Formen, Normalisierung, Prüfungsablauf mit Bestätigung, Style-Trennung, Panel, Taekwondo-Einheit, Dobok-/Gürtelfarben, Onboarding, Technik-Test).
- **Nachbesserung nach erster Sichtung (Betreiber, 03.11.2026 18:56)**: (1) Taekwondo-Einheiten enthielten noch Kickbox-Übungen (Schattenboxen, Kick-Intervalle, Speed-Runden, Kick-Halten, Zeitlupen-Kicks, Beinarbeit „in Kampfstellung“ u. a.) – jetzt per Ausschlussliste `TKDT.NO_EX` (13 Übungen) aus allen Taekwondo-Einheiten entfernt, bis 6b/6c eigene Technikblöcke bringen; neutrale Übungen und die Abhärtung bleiben. (2) Der **Stil (WT/ITF-D)** ist wieder beim Hauptsport einstellbar (Profil → Training), zusätzlich im Gradbereich. (3) **Umschalter „Technik-Namen: Koreanisch / App-Sprache“** (Standard Koreanisch, `profile.tkd.names`, Sicherung/Migration) ist eingebaut; er wirkt auf die Technik-Namen, sobald die WT-/ITF-Pläne (6b/6c) Techniken enthalten, die Sprachausgabe nennt sie immer in der App-Sprache (T4/T5). (3a) **Einheitenart bei Taekwondo** (Betreiber 19:12: „Schattenboxen“ mit Jab/Cross/High Kick trotz Namenseinstellung): die Auswahl in „Einheit anpassen“ bot Technik, Kampf und Partner auch für Taekwondo an und baute damit Kickbox-Kombinationen. Jetzt nur Kraft, Kondition, Mobility; ein Wechsel auf Taekwondo setzt eine unpassende Art auf Kraft, und der Planer wandelt T/C/P bei Taekwondo in Kraft um. Die Kickbox-Technikblöcke bekommen keine koreanischen Namen – die Namen kommen mit den eigenen Technikblöcken (6b/6c). (3b) **Onboarding-Bild** (Betreiber 19:13): bei Taekwondo wurde das Bild auf Höhe 0 zusammengedrückt (fehlte), bei Boxen zeigte es die Kick-Szene – jetzt feste Höhe (`flex-shrink:0`), Boxen zeigt die Boxszene (blau/rot), Taekwondo die Dobok-Figuren, Kickboxen unverändert. (4) **Dobok deutlicher**: reinweiß mit Naht- und Kragenlinien, Weiß-Ärmel mit dunklem Rand, Kopf und Fäuste in Hautton, keine Handschuhe bei Taekwondo-Figuren.
- **Bekannte Grenzen**: keine Taekwondo-Techniken/Drills/Regelprofile (6b/6c); Tipps/Fakten nur allgemein (6d); Abhärtung: neue Bereiche kamen mit 6b; das Onboarding-Bild bei Boxen ist angepasst (3b).

## 6b – WT-Pläne (Umsetzung)

Entscheidungen 1–10 (Vorschläge des Auftragnehmers, vom Betreiber unverändert übernommen):

1. **Geltung**: 6b nur für WT / DTU. ITF-D bleibt bei Kraft, Kondition, Beweglichkeit (S/K/M) bis 6c; die Typauswahl blendet T/C/P dort aus, der Planer macht daraus S.
2. **Freischaltung** (`src/sports/taekwondo/techniques.js`, `allowed(id, ctx)`): Grundtechniken (Ap-chagi, Dollyeo-chagi Rumpf, Yeop-chagi, Mireo-chagi, Jireugi Rumpf, Schritte) von Anfang an; ab Level 1: Dollyeo Kopf, Nae-chagi, Ban-dal, Drehschritt; Dwi-chagi nicht unter 19; Dwi-huryeo-chagi ab Level 1 und höchstens 6. Kup (oder ohne Grad); Sprungtritte ab Level 1 und höchstens 4. Kup; Kinder unter 13 nur Grundtechniken; Knie-/Sprunggelenkbeschwerden entfernen die riskanten; ohne Grad zählt nur das Level.
3. **Technik (T)**: Tritttechnik mit Kombinationen aus 2–4 Techniken (Empfehlung, keine Regel); die ersten Runden ohne Kopftritte.
4. **Technik & Kondition (C)**: Tritt-Intervalle, Schattentritte, Seil, Pratzenrunden.
5. **Sparring (P)**: Pratzen, Schrittsparring, Situationssparring, Konter, freies technisches Sparring (nur Touch, höchstens 1 Runde, 50 %, Schutzausrüstung, mit Trainer, ab Level 1, nur mit Partner); Kinder nur Pratzen und Schrittsparring.
6. **Namen**: Technikname Koreanisch (WT-Umschrift) als Vorgabe, umschaltbar auf App-Sprache (Profil → Hauptsport und Taekwondo-Grad); Ansagen immer in App-Sprache; allgemeine Übungen bleiben DE/EN.
7. **Abhärtung**: pro Einheit ein Handbereich (Faust/Knöchel, Handkante, Finger) und ein Beinbereich (Schienbein, Fuß), neue Übungen `tkEdge`, `tkTips`, `tkFoot`, `tkBall` (nur Taekwondo); Kinder/Jugend nur sanfte Solo-Varianten; Schläge mit Handschuh/Pratzen („Geraden“) gehören nicht dazu.
8. **WT-Format** (`rules.js`): 3 × 2 min / 1 min Pause (Jugend B–D und Masters 3 × 1:30), Altersklassen nach WOZ 4.1; K.o.-/Kopftreffer-Sperre nach Alter 30/40/50 Tage (WOZ 17.3). ITF-D weiter 30.
9. **Wochenmuster**: wie beim Boxen (T zuerst, dann S, P, K, C, M).
10. **Tests** inkl. Beispiele (Kind 10 J./8. Kup; 16 J./4. Kup).

Weitere Änderungen:
- **Fehlerbehebung Mobility**: gewählte Ausrüstung „Widerstandsbänder“ wird in Mobility-Einheiten jeder Sportart bevorzugt (Aufwärmen und Mobility-Block). Dadurch änderte sich die Baseline Kickboxen nur bei Mobility-Einheiten zuhause (zwei Profile); die Baseline wurde neu aufgenommen, sonst identisch.
- **Sichtung 03.11.2026 20:37**: Unter Turniere wurde bei Eintragssportart Boxen noch „Gürtelprüfung“ angeboten – Boxen hat keine Gürtelprüfung, der Umschalter ist dort ausgeblendet und der Eintrag immer „Turnier“ (Tests 197).
- **Sichtung 03.11.2026 20:42**: Die Fußzeile der Heute-Seite verlinkte immer die WAKO. Jetzt je Hauptsport: Kickboxen WAKO Deutschland, Boxen DBV-Wettkampfbestimmungen (WKB), Taekwondo WT die DTU-Wettkampfordnung, ITF-D die ITF-D-Wettkampfordnung (Quellen R2, R3b, R4b); der Hinweis „Boxeinheit nach DBV-Regeln. Regelwerk (DBV-WKB)“ in der Boxeinheit entfällt deshalb; der Rechtstext nennt allgemein „Regelwerke deines Verbands“ (Tests 198).
- **Sichtung 03.11.2026 20:57**: Taekwondo-Tritte tragen jetzt V/H (vorderes/hinteres Bein) wie beim Kickboxen: Mireo-chagi vorderes Bein; Dwi-chagi, Dwi-huryeo, Ban-dal und Sprungtritte hinteres Bein; bei den übrigen wechselt die Seite in der Folge. Eigene Legende. Handtechniken (Jireugi) sind bei WT bewusst selten (unter 8 % der Techniken, WT wertet nur Faust zum Rumpf); die volle Handtechnik kommt mit ITF-D in 6c (Tests 199).
- **Sichtung 03.11.2026 20:59**: Neues Element „Stellungswechsel (kleiner Hüpfer)“, koreanisch Bal-bakkum (Quelle: nbtkda.com/footwork, US-Verband; nicht durch WT/DTU belegt), ab Level 1, in Kombis und Fußarbeit. Ein echter Sprung ohne Bodenkontakt ist in der Quelle nicht beschrieben; das Element bleibt deshalb ein flacher Wechsel mit kleinem Hüpfer.
- **Sichtung 03.11.2026 21:11**: Serien (schnelle Tritte ohne Absetzen) erscheinen als ein gestrichelt umrandeter Chip mit Pfeilen und festem V/H je Tritt: Dollyeo V → H, Ban-dal V → Dollyeo V, Yeop V → Dwi H → Bal-bakkum, Ap V → Dollyeo H, Dollyeo H → V. Ab Level 1, nie für Kinder, Freischaltung = strengste Grenze der Teile (z. B. kein Dwi-chagi unter 19, nicht mit Knie-/Sprunggelenkbeschwerden). Die Ansage nennt die Teile am Stück mit „vorne/hinten“. Daten `SERIES` in `techniques.js` (Tests 200).
- **Sichtung 03.11.2026 21:37**: Kickketten wachsen mit dem Level: Anfänger höchstens 3 Tritte, Fortgeschritten bevorzugt ab 3, Wettkampf bevorzugt ab 4 und bis 6 Tritte (Serien zählen mit ihren Teilen); Kinder höchstens 3 Elemente. Verband/Disziplin je Einheit: laut Betreiber mit 6c (Tests 201).
- Die Boxen-Legende („V vorne / H hinten, Schläge … Kopf“) erscheint nicht mehr in Taekwondo-Einheiten.
- **Code**: neu `src/sports/taekwondo/{techniques,rules,all}.js`; geändert `08-plan.js`, `13-training-flow.js`, `25-announcer.js`, `36-tkd-grade.js`, `15-player.js`, `38-events.js`, `06-storage.js`, `src/core/prescription.js`; Tests 201 (neu: Freischaltung, Einheiten je Profil, Namensumschalter, Sparringaufgaben, Format/Sperre, ITF, Abhärtung, Bänder).
- **Bekannte Grenzen**: WT Art. 14 (verbotene Handlungen) in der Fassung ab 01.06.2026 nicht gesehen (R3a bleibt); keine Gewichtsklassen, keine Wertungstabellen.

## 6c – ITF-D-Pläne (Umsetzung)

Entscheidungen 1–11 (Vorschläge des Auftragnehmers, vom Betreiber am 03.11.2026 21:40 unverändert übernommen):

1. **Typen**: ITF-D bekommt Technik, Technik & Kondition, Sparring, Kraft, Kondition, Mobility und dasselbe Wochenmuster wie WT; eigene Inhalte in `src/sports/taekwondo/itf.js`, keine umbenannten WT- oder Kickbox-Pläne.
2. **Namen**: ITF-Schreibweise nur für Begriffe der ITF-D-PO und der ITF-Wettkampfregeln (Ap Chagi, Dollyo Chagi, Yop Chagi, Dwit Chagi, Bandae Dollyo Chagi, Twimyo Dollyo/Yop Chagi, Ap Joomuk Jirugi, Sambo-/Ibo-/Ilbo-/Jayu-Matsogi, Hosinsul). Axttritt, Sicheltritt, Schiebetritt, Faustrücken-Schlag, Schritte und Stellungswechsel stehen nur auf Deutsch/Englisch (D4: keine erfundenen koreanischen Begriffe). Umschalter Koreanisch/App-Sprache gilt auch hier.
3. **Freischaltung** (`ITFT.allowed`): Grundtritte und Fauststoß von Anfang an; ab Level 1 Kopftritte, Faustrücken, Axt-, Sichel-, Drehschritt; Rückwärts- und Drehhakentritt ab Level 1 und höchstens 4. Kup, nicht unter 19; Sprungtritte (Twimyo) ab Level 1 und höchstens 2. Kup (Kyok-Pa-Liste, R4a), für Jugendliche erlaubt, für Kinder unter 13 nicht; Knie-/Sprunggelenkbeschwerden entfernen die riskanten; ohne Grad zählt nur das Level. Der Kup stammt aus dem ITF-Grad der Einheit, nicht aus dem WT-Grad.
4. **Gewichtung**: Hand-Fuß-Verbindungen, Hand ungefähr 20–50 % der Elemente (Test), Ketten wachsen mit dem Level wie bei WT; Belastungsbereiche wie im Konzept (Beine 0,40, Arme 0,25, Rumpf 0,15, Ausdauer 0,20).
5. **Partner**: Pratze Hand-Fuß, Sambo-Matsogi (ab 12 J.), Ibo-Matsogi (ab 12 J., höchstens 5. Kup), Ilbo-Matsogi (ab 12 J., höchstens 3. Kup), Jayu Matsogi (Leichtkontakt, ab 12 J., Level 1, Schutzausrüstung, höchstens eine Runde, mit Trainer); Kinder unter 12 nur Pratze und Semikontakt-Drill (Punkt-Stopp) (T11). Ohne eingetragenen Grad brauchen die Kup-abhängigen Drills Level 1.
6. **Tul und Selbstverteidigung**: Tul-Namen nur als Liste in der Prüfungsvorbereitung (6a); eine langsame Hosinsul-Aufgabe ab Level 1 und ab 12 Jahren mit dem Hinweis „im Verein vertiefen“.
7. **Format** (`itfFormat`): Erwachsene und ab 14 J. 2 × 2 min / 1 min Pause, 10–13 J. 2 × 1:30 / 45 s, 8–9 J. 2 × 1 min / 30 s, unter 8 kein Format (R4c, Fassung 22.03.2026); Altersklassen D/C/B/A-Jugend nach WO 2.5; K.o.-Sperre weiter 30 Tage.
8. **Verband/Disziplin pro Einheit** („Einheit anpassen“): Zeile „Verband (nur diese Einheit)“ bei Taekwondo (WT / DTU oder ITF-D) und „Disziplin (nur diese Einheit)“ bei Kickboxen (Full Contact und K1 nicht unter 15 Jahren); die Einheit speichert `tstyle` bzw. `disc`, das Profil bleibt unverändert; Namen, Technik, Kup, Level und Aufgaben richten sich nach dem Style der Einheit; Neuerstellen und Zurücksetzen behalten ihn.
9. **Gürtelfarben ITF-D**: unverändert aus 6a (Angabe des Betreibers).
10. **Tipps/Fakten**: weiter nur die allgemeinen Tipps; Taekwondo-spezifische Tipps und Ratgeber kommen mit 6d (nichts Unbelegtes angezeigt).
11. **Tests** (206): Freischaltung, ITF-Namen, Einheiten je Profil (Erwachsener 5. Kup, Kind 9 J., Jugendlicher 16 J. 4. Kup, Knie), Partneraufgaben nach Kup/Alter, Format, Einheitenstil/-disziplin, kein Leck nach dem Bauen.

Weitere Änderungen:
- Der Hinweis „ITF-D-Technik und Partnerübungen folgen mit den ITF-Plänen“ und die Beschränkung auf S/K/M entfallen; Onboarding-Text angepasst.
- Fehlerbehebung Anzeige: die Altersklasse des Wettkampfformats in der Turnierliste zeigte für WT und Boxen „undefined“ (fehlende Bezeichnungen); jetzt D-/C-/B-/A-Jugend, U13–U19, Erwachsene. WT-Klassen heißen intern `td`/`tc`/`tb`/`ta`/`s`/`v`.
- `src/sports/taekwondo/itf.js` (neu), `rules.js` (itfFormat), `index.js` (Muster), `08-plan.js`, `13-training-flow.js`, `14-guided-training.js`, `25-announcer.js`, `36-everyday.js`, `36-tkd-grade.js`, `37-training-mode.js`, `38-events.js`, `07-fitness-test.js`, `01-overview-i18n.js`, `src/modules.js`, `src/app/00-imports.js`.
- **Bekannte Grenzen**: Tul-Ablauf und Hosinsul-Inhalte (nur Namen/Hinweis); die Zuordnung Tul/Partnerform je Kup (D3) ist nicht am Original geprüft; ITF-Tipps, Fakten und Ratgeber folgen mit 6d.

## 6d – Stilbezogene Inhalte (Umsetzung)

Entscheidungen 1–9 (Vorschläge des Auftragnehmers, vom Betreiber am 03.11.2026 unverändert übernommen):

1. **Tipps und Fakten**: neue Markierung `tk` (`true` = beide Stile, `"wt"` / `"itf"` = nur dieser Stil) in `02-tips.js`: 6 gemeinsame, 4 WT- und 4 ITF-Tipps; 2 gemeinsame, 3 WT- und 2 ITF-Fakten mit Quelle. Taekwondo zeigt die allgemeinen Tipps plus `tk` des gewählten Stils; Kickboxen und Boxen zeigen nie `tk`-Einträge (Filter in `10-loader.js`).
2. **Faktenquellen**: Namensbedeutung und Grade (Wikipedia „Taekwondo“); WT: Gründung 1973, erste WM Seoul, Umbenennung 2017, IOC-Anerkennung 1980, Demonstrationssport 1988/1992, Medaillensport seit 2000 (taekwondonation.com, Olympedia), DTU-Mitgliedschaften (Wikipedia); ITF: 22.03.1966 Seoul, Choi Hong-hi, Sitz Wien seit 1985, ITF-D vertritt sie in Deutschland (Wikipedia). Keine Regelquellen, geprüft am 03.11.2026 per Suche.
3. **Ratgeber** (`34c-guide-tkd.js`, stilabhängig, aus den Sportmodulen gebaut): Gürtel binden & Dobok, Grade & Prüfung (Wartezeiten, Formen/Tul aus `TKDT.WAIT`/`WT_FORM`/`ITF_TUL`, kein Doppelstand), Begriffe (nur Techniken mit belegtem Namen aus `TKDT.TECH` / `ITFT.TECH`), Geschichte & Verbände (neutral, mit Quellen). Dazu die gemeinsamen Themen (Mythen, Runde, Mentales, Schlaf); ohne Kickbox-Themen (Schienbein, Kampfgericht, Disziplinen, Turniertag, Handschuhe, Anfängerfehler) und ohne Bandagieren.
4. **Verbandslinks**: Ratgeberseiten können `links` tragen (DTU-Regelwerke, ITF-D PO und WO); sie öffnen außerhalb der App.
5. **Pflege und Erste Hilfe** für Taekwondo ohne Handschuhe, Bandagen und Thai-Öl; K.o.-Zeile ohne „WAKO-Sperre“. Die Chip-Verknüpfung „Bandagieren“ in der Einheit und die Ratgeberzeile entfallen bei Taekwondo; Kickboxen und Boxen unverändert.
6. **Packliste** je Stil (`itemsWt`, `itemsItf` mit Hinweis): aus WT-Wettkampfregeln Art. 4 / DTU WOZ 2.4–2.5 und ITF-Turnierregeln / ITF-D WO 5.2.
7. **Tour, Teilen, Profilhinweis**: eigene Taekwondo-Texte (`tourIntroTkd`, `tourBasicsTkd`, `tourProfTkd`, `shareTextTkd`, `psec.guideTkd`, `guide.hintTkd`); keine WAKO-Formulierung in Taekwondo.
8. **Sicherung**: der Export enthält das ganze Profil (Stil, Grade, Historie, Prüfungen, Namensart); Stilwechsel verliert nichts (Test).
9. **Tests** (212): Tipps/Fakten nach Sport × Stil × Sprache, Ratgeber je Stil und Sprache ohne Kickbox-Wörter, Quellenlinks, Wartezeiten/Formen aus den Moduldaten, Packliste je Stil, Tour-/Share-Texte, Stilwechsel, 390-px-Ansicht (von Hand mit Playwright geprüft).

Weitere Änderungen: `02-tips.js`, `10-loader.js`, `34-guide.js`, `34b-guide-box.js`, `34c-guide-tkd.js` (neu), `35-packing.js`, `13-training-flow.js`, `15-player.js`, `18-tour.js`, `31-install-share.js`, `01-overview-i18n.js`, Tests.
- **Bekannte Grenzen**: Gürtelbinden und Dobok-Pflege sind allgemeine Praxis (Trainerprüfung empfohlen); die Namensbildung 1950er-Jahre ist bewusst ohne genaues Jahr; Tul-/Partnerform je Kup (D3) weiter nicht am Original geprüft.

Nachbesserungen nach der Sichtung:
- **6d-2** (03.11.2026 22:23): sechs Tipps mit Box-Technik (Haken ×2, Uppercut, Jab, Cross) bzw. „Füße nie kreuzen“ erscheinen bei Taekwondo nicht mehr (Markierung `nt`).
- **6d-3** (03.11.2026 22:31): Freier Rundentimer folgt dem Hauptsport. Kickboxen unverändert (WAKO, K1 …); Boxen: „Amateur“ (DBV-Format nach Alter) plus Sparring, Pratzen, HIIT, Profi; Taekwondo: „WT-Kampf“ bzw. „ITF-Kampf“ (Format nach Alter aus `wtFormat`/`itfFormat`) plus Sparring, Pratzen, HIIT. Voreinstellung = Kampfformat des Sports; gespeicherte eigene Werte bleiben. Coach-Ansagen nutzen bei Taekwondo und Boxen die Techniknamen der Sportart (vorher Kickbox-Namen). Dateien: `27-free-timer.js`, `38-events.js`, `01-overview-i18n.js`, Tests.

## 7 – Gesamtprüfung (Umsetzung)

Unterteilung (Betreiber, 03.11.2026 22:40, Empfehlungen übernommen): 7a automatische Gesamtprüfung und Prüfbericht, 7b begrenzte Korrekturen nur freigegebener Befunde, 7c Geräte- und Trainer-Prüfliste, Delta- und Komplett-ZIP, Ablöse-Anleitung (nur Doku), Stopp für die Gesamtabnahme. Android: nicht belegt (kein Gerät). iPhone: installierte App.

- **7a**: `docs/final-check.md` (Belege getrennt nach automatisch, Gerät, fachlich); neue Prüfskripte `tests/final-check.mjs` (Ablauf-Matrix, H1–H9) und `tests/final-browser.cjs` (Ansichten 390 px, Offline, frisches Profil). App-Code unverändert.

- **7b** (Freigabe „Alles ja“ 04.11.2026 06:11; Betreiber testet stichprobenartig): Korrekturen B1–B8 siehe `docs/final-check.md` Abschnitt 2b. Dateien: `core/history.js`, `sports/taekwondo/index.js` (dayPatternWt), `app/00-imports.js`, `08-plan.js`, `13-training-flow.js`, `14-guided-training.js`, `15-player.js`, `21-sheet.js`, `30-focus-blocks.js`, `33-dose.js`, `38-events.js`, `01-overview-i18n.js`, `tools/build_pwa.py`, `installieren.html`, `README.md`, Tests. Angepasste alte Tests (gewollte Änderung): Boxen ohne Körperabhärtung → nur im Zähigkeitsblock; WT-Wochenmuster T S P M; Titel „Handgelenk & Griff“ für Level 0.

- **7c** (Auftrag 04.11.2026 06:44): `docs/manuelle-tests.md` (iPhone, installierte App; Android nicht belegt), `docs/trainer-pruefliste.md` (Regelwerke A1–A5, Trainingsinhalte B1–B8, Ratgeber C1–C5), `docs/abloesung.md` (Weg 1 empfohlen: Code übernehmen, Daten bleiben; Datenübernahme-Test vor der Ablösung Pflicht; Cache-Präfix; Rückweg). Endlieferung: Delta-ZIP (nur 7c) und Komplett-ZIP des Endstands. Keine Veröffentlichung, keine Ablösung.
- **Abnahmen nach 7c**: 7c-2 (ⓘ) und 7c-4 (Gürtelreiter) vom Betreiber am 04.11.2026 08:05 bestätigt; README und Banner am 04.11.2026 08:01.
- **7b-2** (Freigabe 04.11.2026 08:04, Vorschlag 06:52): Übungsauswahl für Kraft, Kondition, Schnellkraft und Mobility bevorzugt je Sportart eine eigene Liste (`SPORT_FOCUS` in `08-plan.js`; Bonus für etwa drei von vier Fokus-Übungen je Auswahl, damit Abwechslung bleibt). Boxen: Rumpfrotation, Schulter, Griff, Nacken, explosive Liegestütze; Kondition mit Schatten- und Sacksprints, Band-Punches, Speed-Runden, Seil, Bear Crawl; Mobility Schultern/Brustwirbelsäule/Nacken. WT: Einbein, Sprungkraft dosiert, Hüfte/Adduktoren; Kondition Kick-Intervalle, Skater, Sprints, Treppen, Seil; Mobility aktiv. ITF: Einbein und Sprung wie WT plus Schlag-Explosivität und Rumpf; Mobility Hüfte und Schultern. Grundübungen (Kniebeuge, Drücken, Rudern/Stütz) bleiben in allen Sportarten gleich (Vergleichbarkeit), Fokusblöcke und Ausrüstung haben Vorrang, Einschränkungen und Alter filtern weiter. Gemessen: bei Boxen, WT und ITF 87–100 % der Zusatzplätze aus der eigenen Liste, je 4–6 verschiedene Übungen; Kickboxen unverändert (Baseline identisch). Test „7b-2“.
- **7c-2** (Fehlerbericht Betreiber 04.11.2026 06:55): Das ⓘ an den Übungen öffnete seit 3-D nichts mehr, weil die Text-ID beim Klick in eine Zahl umgewandelt wurde (`38-events.js`). Behoben, mit Test über alle Sportarten (224 Tests). Jahreszeit- und Feiertagsbilder für alle drei Outfits geprüft (Kickboxen, Boxen, Dobok): Mützen, Teilchen und Motive erscheinen bei allen; die Sommer-Badehose gibt es nur ohne Sportkleidung (so gewollt); mit ausgeschaltetem Design gibt es keine Jahreszeit-Elemente.
- **7c-3** (Wunsch Betreiber 04.11.2026 07:26): Sommer ohne Badehose; stattdessen eine Palme im Hintergrund links (höher als die Figuren) und ein gestreifter Liegestuhl rechts – bei allen Outfits, nur auf der Startseite (die Lade- und Inbetriebnahme-Bilder haben keinen Hintergrund). Test „7c-3“ (225 Tests).
- **7c-4** (beim Erzeugen der README-Bilder gefunden, 04.11.2026): Test → „Gürtelprüfung“ zeigte bei Hauptsport Taekwondo und Boxen das Kickbox-Programm (BFVKB-Gurte). Jetzt zeigt der Reiter bei Taekwondo den Taekwondo-Gürtelbereich des Stils; Boxen hat keinen Gürtelreiter (nur Fitnesstest), die Tour sagt dort „Fitnesstest“. Test „7c-4“ (226 Tests).
- **README neu** (Wunsch Betreiber 04.11.2026 07:35): Banner mit drei Sportarten, Verbands-Badges, Tabelle „Drei Sportarten auf einen Blick“, neue Screenshots aus der App (Taekwondo, Boxen, ITF, Gürtelbereich, Ratgeber, Rundentimer), Funktionen je Sportart gekennzeichnet, Gesamtprüfung bei den Prüfbefehlen, Übersicht der Dokumentation. Neue Bilder: `docs/banner.jpg` (ersetzt), `docs/{kb,box,tkd}-heute.jpg`, `docs/{tkd,itf,box}-einheit.jpg`, `docs/tkd-guertel.jpg`, `docs/tkd-ratgeber.jpg`, `docs/tkd-timer.jpg`.

## Gesamtabnahme (04.11.2026 08:47)

- Abgenommen: alle Teile 0–7 (W1–W8) einschließlich 7b-2, 7c-2, 7c-3, 7c-4, README und Banner.
- Geräteprüfung iPhone (installierte App), Betreiber 04.11.2026: G8 Wiederaufnahme, G11 Offline, G13 Trennung von der stabilen App bestanden; laufende Nutzung seit Projektbeginn ohne Fehler. Android: nicht belegt.
- Automatisch belegt am Endstand: 227 Tests, Baseline Kickboxen identisch, Isolation 12/12, Ablauf-Matrix 648 Einheiten ohne Befund, H1–H9 OK, Ansichten 390 px DE/EN, Offline-Start, Inbetriebnahme je Sportart.
- Offen und nicht blockierend: Trainer-Prüfliste (`docs/trainer-pruefliste.md`), Android, Altdaten-Test vor einer Ablösung (`docs/abloesung.md`).
- Nicht ausgeführt: keine Veröffentlichung oder Ablösung der stabilen App.

## Nach dem Abschluss

- **Altdaten-Test** (Auftrag Betreiber 04.11.2026 08:57, mit seiner Sicherung der stabilen App): bestanden. Ergebnis und Befund siehe `docs/abloesung.md` 3b. Vor dem Release müssen die Texte unter „Was ist neu“ neu geschrieben werden.
- **7d** (Wunsch Betreiber 04.11.2026 09:05): „Sparring“ ist auch in der einfachen Ansicht wählbar (bisher nur in der ausführlichen; Verhalten aus der stabilen App). Gesperrt bleibt es nach einem K.o. und bei Kindern. Test „7d“, alter Test angepasst (228 Tests).
- **7e** (Freigabe 04.11.2026 09:17; Frage des Betreibers: WT wird im Vollkontakt gekämpft): WT ab 16 Jahren und Level 1, nie in Entlastungs-, Taper- oder Erholungswochen: jede zweite Sack- bzw. Pratzenrunde als **Wirkungsrunde** („der PSS wertet nur Treffer mit Wucht“); in der Abhärtung jede zweite Einheit **Rumpf** statt Handbereich (Rumpf an den Sack, sonst Spannung & Ausatmen; die Bauch-Abhärtung mit Partner nennt Handschuhe und Körperhaken und passt nicht zu WT); die **härtere Abhärtungsdosis** wie bei Full Contact. Klarstellung: Die „härtere Kondition“ bei Full Contact/K1 ist in der App die härtere Abhärtungsdosis, Konditionseinheiten selbst sind dort nicht dichter; WT bekommt genau das. Freies Sparring bleibt bei 50 % (T14), Kinder, ITF, Boxen unverändert; Hinweis in WT-Sparring-Einheiten zum Vollkontakt im Wettkampf. **Schutzausrüstung**: in Sparring-Einheiten mit Partner zusätzlich die Liste je Sportart (Kickboxen, WT, ITF; Boxen wie bisher), in Technik-Einheiten mit Partnerrunden „Partnerübungen: Mundschutz …“; alle als Sicherheitshinweis (auch in der einfachen Ansicht). Die Kickbox-Baseline wurde neu aufgenommen: 41 Abweichungen, ausschließlich die neuen Hinweise, Pläne unverändert. Tests „7e“ (2), alter Abhärtungstest angepasst (230 Tests).
- **7f** (Freigabe 04.11.2026 09:39; Rückmeldung: zu wenige WT-Kickketten): Ursache: Die WT-Runden wechselten Schatten, Beinarbeit, Sack, Ausweichen; die erste Schattenrunde ist ohne Kopftritte und fiel kurz aus – oft hatte nur die Sackrunde eine lange Kette (gemessen L2: nur 28 % mit 3+ Kicks). Jetzt: WT ab Level 1 mehr Kettenrunden (Schatten, Sack, Beinarbeit, Schatten, Ausweichen, Sack bzw. mit Partner Pratze, Pratze, Beinarbeit, Pratze, Ausweichen), Aufwärmrunde mit Rumpf-Ketten (L1 ≥ 2, L2 ≥ 3 Kicks), nach Kontern ab Level 1 manchmal eine kurze Kette. ITF (abgeschwächt): 7 neue Hand-Fuß-Ketten, Längenregel eine Stufe milder. Kickboxen (deutlich abgeschwächt): ab Level 1 etwa jede fünfte Kombination eine Kickkette (`KICK_CHAINS`: 2 Kicks, ab Level 2 auch 3; Low Kick nur in Kick Light und K1; nicht für Kinder, nicht bei Knie/Sprunggelenk). Gemessen: WT L1 60 % mit 3+ Kicks, L2 55 % mit 4+ Kicks; ITF L2 50 % mit 3+; Kickboxen 18–23 % reine Kickketten, Level 0 unverändert. Kickbox-Baseline gewollt neu aufgenommen (nur Profile ab Level 1 betroffen). Test „7f“ (231 Tests).
- **7g** (Auftrag 04.11.2026 10:10: „mach aus allen UNDs ein ODER“): Taekwondo-Freigabe **Level ODER Gürtel**. Bisher brauchten Dreh- und Sprungtritte Fortgeschritten **und** einen Mindest-Kup. Jetzt genügt eines davon: WT Drehhakentritt ab Fortgeschritten oder 6. Kup, Sprungtritte ab Fortgeschritten oder 4. Kup; ITF Rückwärts- und Drehhakentritt ab Fortgeschritten oder 4. Kup, Sprungtritte ab Fortgeschritten oder 2. Kup (`allowed()` in `techniques.js` und `itf.js`). Ohne eingetragenen Gürtel zählt weiter nur das Level. Kopftritte und die übrigen Level-1-Techniken haben keinen Gürtelweg und bleiben ans Level gebunden; Alters-, Kinder- und Knie/Sprunggelenk-Sperren bleiben. Damit Einsteiger mit hohem Gürtel die freigegebenen Tritte auch im Plan sehen, nimmt `tkdCombo` zusätzlich die höheren Kombinationen auf, die eine nur durch den Gürtel freigegebene Technik enthalten und sonst ganz erlaubt sind (`byGrade()`). Beifang aus 7f behoben: (1) Full Contact hatte selten (≈ 0,15 %) nur eine Runde mit Körpertreffer, wenn Kickketten die Fauststoß-Kombinationen verdrängten – jetzt beginnt dann eine Kickkombination mit Cross zum Körper; (2) die Kickketten berücksichtigten den Plan-Fokus nicht, „mehr Boxen“ wirkte kaum noch (Kick-Anteil 0,42 statt 0,35) – jetzt Ketten bei „mehr Boxen“ 8 %, ausgewogen 22 %, „mehr Kicks“ 30 %. Der 7e-Test zählt 40 statt 20 Einheiten (Zufallsgrenze). Tests angepasst (6b, 6c ×2, 7b B8), neuer Test „7g“ (232 Tests); Kickbox-Baseline unverändert.
- **7h** (Freigabe 04.11.2026 11:44; Befund: WT auf Wettkampf-Level hatte Drehhaken- und Sprungtritte nur in etwa 2 % der Kombinationen, weil ab Level 2 lange Ketten bevorzugt werden und kaum eine davon solche Tritte enthielt): WT-Pools ergänzt – Level 1: „Dollyeo → Dollyeo → Dwi-huryeo“, „Ap → Dollyeo → Sprung-Dollyeo“, „Yeop → Dollyeo → Dwi-huryeo“; Level 2: „Dollyeo → Dollyeo Kopf → Dwi-huryeo → Dollyeo“, „Ap → Dollyeo → Sprung-Dollyeo → Dollyeo Kopf“. Die Zusatzkombinationen über den Gürtel (7g) kommen bei Einsteigern nur noch in etwa jeder fünften Kombination, damit der Einsteiger-Pool der Kern bleibt. Gemessen (WT, Erwachsene, Schatten): Level 1 19 %, Level 2 18 % (auch mit 10. Kup), Einsteiger mit 4. Kup 20 %, Aufwärmrunde ohne Kopftritte 7 %; unter 19, Kinder, Knie/Sprunggelenk und Einsteiger ohne Gürtel 0 %. ITF unverändert (Level 2 35 %). Neuer Test „7h“ (233 Tests); Kickbox-Baseline unverändert.
- **7i** (Freigabe 04.11.2026 12:16 nach Entwurf; Rückmeldung: Profil zu überladen mit den Gürtel-Eingaben): Profil neu gegliedert in sechs Bereiche, nur die Oberfläche (keine Datenänderung, keine Umwandlung). **Über mich**: „Sport & Gürtel“ mit „Angaben für: Kickboxen | Boxen | Taekwondo“ (beim Öffnen der Hauptsport, Abzeichen „Hauptsport“); die Auswahl zeigt nur die Fragen dieses Sports und ändert den Hauptsport **nicht** – dafür gibt es den Knopf „… als Hauptsport festlegen“. Kickboxen: Disziplin, Fokus, Gürtel (Anzeige + „Ändern“, Link zur Gürtelprüfung unter Test). Boxen: DBV-Altersklasse und Format, kein Gürtel. Taekwondo: Technik-Namen als eigener Punkt direkt unter der Sportauswahl, dann Style, dann nur der Grad dieses Styles („Ändern“, Verlauf eingeklappt). Darunter „Person“: Geburtsjahr (Hinweis je Hauptsport: WAKO/DBV/Taekwondo), Geschlecht, Level, Einschränkungen. **Trainingswoche**: Verein, eigene Tage, Minuten, Trainingsschwerpunkt (bisher unter Ziele). **Termine & Ziele**: eine Liste für Turniere und Prüfungen aller Sportarten (Abzeichen Turnier/Prüfung, nach Datum), Ergebnis von Taekwondo-Prüfungen direkt am Termin, Prüfungsteile nur für die nächste Taekwondo-Prüfung (eingeklappt), ein Formular „Neuer Termin“ (Turnier/Prüfung, Sport – bei Prüfung ohne Boxen –, bei Taekwondo der Ziel-Grad), vergangene Termine mit Ergebnis. Doppelungen entfernt (Style und Technik-Namen standen zweimal; zwei Wege zur Taekwondo-Prüfung). Eine geplante Taekwondo-Prüfung startet jetzt auch die 4-wöchige Prüfungsvorbereitung im Plan (bisher nur eine als Termin eingetragene „Gürtelprüfung“) und baut offene Einheiten neu. Erste Schritte, Tour-, Hinweis- und Newstexte auf die neuen Namen angepasst. Neue Datei `src/app/15b-profile.js`. Tests angepasst (5) und neuer Test „7i“ (234 Tests); Browserprüfung mit der Seite „Über mich“ (11 Seiten je Sport/Sprache); Kickbox-Baseline gewollt neu aufgenommen (8 Abweichungen, nur der Hinweistext „Profil → Über mich → Einschränkungen“).
- **Abnahme 7g, 7h, 7i** durch den Betreiber am 04.11.2026 13:01 („sieht alles gut aus, die Änderungen gefallen mir“).
- **Release-Paket** (Auftrag 04.11.2026 13:02): `tools/release.py` erzeugt aus dem Dev-Stand die Dateien für das stabile Repo. Es setzt App-Kennung und Name auf `ringzeit`/„Ringzeit“ und ändert Texte, Installationsseite mit QR-Code, README und Testschlüssel. Jede Ersetzung wird geprüft, übrige Dev-Kennungen werden gesucht, danach wird gebaut. „Was ist neu“ ist neu geschrieben (`NEWS_V` 7, gilt auch für Dev). Der Service Worker einer stabilen App schont beim Aufräumen die Caches von Ringzeit Dev (`tools/build_pwa.py`). Geprüft im Release-Stand: 234 Tests, Baseline, Gesamtprüfung, Browser, Isolation gegen Dev (Dev-Cache bleibt) und **Altdaten-Test 2** mit der echten Sicherung als Update der alten App unter derselben Adresse – alles bestanden. Anleitung zum Upload: `docs/release.md`. Hochgeladen wird nur durch den Betreiber.
- **7j Bereinigung vor dem Release** (Auftrag 04.11.2026 13:56): Ungenutzten Code, Altlasten und Dateien automatisch gesucht und jeden Fund von Hand nachgeprüft. Gesucht wurden Deklarationen ohne Verwendung, Exporte ohne Import, Klick-Handler ohne Auslöser, Text-Schlüssel ohne Verwendung, CSS-Klassen ohne Verwendung und Bilder ohne Verweis.
  - Entfernt: `sessionNavigationHtml` und `nextOpenExercise` samt Handler, Fortschritts-Aktualisierung und CSS (seit dem geführten Training nicht mehr angezeigt); die Profil-Reste vor 7i (`sportRowP`, `data-tk="open"`/`ui.tkdOpen`, `pmore`/`ui.profMore` mit leerem `toggle`-Listener); die Texte `previewTag`, `boxPreview`, `discLock`, `compNone`, `tecOnlyT`, `profMore` und `sportMain` sowie die Ablauf-Texte `warm`, `main`, `mainHint` und `jump` (je DE/EN); die CSS-Klassen `.vchip` und `.tb .fs`; die Exporte `DEFAULT_STYLE`, `noBreakUnder15` und `STEPS`; 6 Bilder ohne Verweis (`docs/heute.jpg`, `banner.jpg` = Kopie von `banner-sportarten.jpg`, `bandagieren.jpg`, `coach.jpg`, `rundentimer.jpg`, `test.jpg`; 336 KB).
  - Etwa 106 Zeilen und 3,7 KB im App-Paket weniger.
  - Kommentare und `architecture.md` aktualisiert (Abschnitt 2 als historisch markiert, Cache-Grenze, Testzahlen).
  - Bewusst behalten: der Mechanismus für Vorschau-Sportarten (derzeit leer, für künftige Sportarten), `DEFAULT_PROFILE` (Tests), die Doku-Historie.
  - Ein Fehlfund des Suchlaufs (`regionNames`, im Textmodul selbst genutzt) fiel durch die Tests auf und ist wiederhergestellt.
  - Offen zur Entscheidung: Test → Gürtelprüfung zeigt bei Taekwondo noch den vollen Gradbereich (Style, Namen, Grad, Prüfungsplanung, Verlauf) und doppelt damit das Profil.
  - Tests 234, Baseline gleich, Gesamtprüfung ohne Befund, Browser 13/13, Isolation 12/12.
- **Abnahme 7j** am 04.11.2026 14:36 („ich finde es bis jetzt super“). Entscheidung 14:45: Test → Gürtelprüfung bleibt bei Taekwondo so, wie es ist.
- **Release durchgeführt** am 04.11.2026: Das stabile Repo `dnsmaur1992/ringzeit` steht auf `40b42d9` (15:08) und ist Datei für Datei gleich mit dem Release-Paket (App-Version 04.11.2026 14:06). `src/ringzeit.html` und die 6 Bilder sind gelöscht. Im hochgeladenen Repo laufen 234 Tests, Baseline und Offline-Start ohne Befund. Der Betreiber hat am iPhone bestätigt, dass alles funktioniert (15:10).
- **7k Entspannen** (Auftrag 05.11.2026 05:35; aus dem Atem-Modul von Studio Care übernommen und erweitert): neue Datei `src/app/34d-relax.js` mit eigener Vollbild-Ansicht `#relax`.
  - **Atemübung:** Muster je Anwendung: Runterfahren 4-6, Box-Atmung 4-4-4-4 (vor Kampf oder Prüfung), Einschlafen 4-7-8. Dauer 2/4/6/10 Min. Die Stimme spricht eine Einleitung und führt die ersten 3 Zyklen („Einatmen – Halten – Ausatmen“). Danach sagt sie „Gut so. Halte diesen Rhythmus jetzt selbst …“, gibt etwa alle 2 Minuten einen kurzen Zuspruch, sagt „Noch drei Atemzüge“ an und spricht einen stärkenden Abschluss. Ein leiser Sinuston beim Wechsel ist abschaltbar.
  - **Meditation:** Body-Scan, **Stärken** (Mindset, stärkende Sätze) und Einschlafen (endet leise, ohne Zurückholen). Länge frei wählbar 10/15/20/30 Min. Längere Fassungen haben mehr Sätze, die übrige Zeit verteilt sich nach Gewichten auf die Pausen. Eigene Texte DE/EN, die Stimme duzt durchgehend.
  - **Anzeige:** Fast schwarze Ansicht, auf OLED-Bildschirmen sind die Pixel dann aus. Die Hintergrundbeleuchtung kann eine Web-App nicht regeln. Antippen gibt 4 Sekunden mehr Licht. Der Bildschirm bleibt wach wie beim Rundentimer (`timerRunning` enthält `relaxRunning`).
  - **Stimme:** eigener Schalter, unabhängig von der Coach-Stimme, langsamere Rate 0,85. Nach der Rückkehr in die App wird nur der aktuelle Satz gesprochen, verpasste werden übersprungen.
  - **Einstiege:** Profil → Alltag & Pausen ganz oben („Entspannen“). Heute an Ruhetagen und in Entlastungswochen eine kleine Karte (Atmen sofort / Mehr). Abends ab 20 Uhr ist beim Öffnen „Einschlafen“ vorausgewählt.
  - Die letzte Wahl wird in `S.profile.relax` gespeichert und landet damit auch in der Sicherung.
  - Neuer Test „7k relax“ (235 Tests): Pläne, Sprachablauf mit Übergabe nach 3 Zyklen, alle Meditationslängen DE/EN, Du-Form, Einstiege. Baseline gleich, Gesamtprüfung ohne Befund, Browser 13/13, Isolation 12/12.
- **7l Stimmenauswahl** (Auftrag 05.11.2026 06:00; Anlass: Die Einstellung „Markus“ in iOS griff nicht, weil Ringzeit die Stimme selbst wählt und iOS Web-Apps nicht jede Stimme gibt): Unter App & Daten → „Stimme der Ansagen“ stehen jetzt „Automatisch“ und alle Stimmen der App-Sprache, die das Gerät der App gibt. Die Liste ist nach Qualität sortiert (Premium, Erweitert, Standard), jede Stimme hat eine Probe in genau dieser Stimme. Die Wahl wird je Sprache in `S.profile.voicePick` gespeichert und gilt für Coach-Ansagen, Rundentimer und Entspannen.
  - **Ausweichen:** Die gewählte Stimme kommt zuerst. Fehlt sie (anderes Gerät, iOS-Update) oder schlägt sie fehl, nimmt Ringzeit die beste andere Stimme, zuletzt die Standardstimme der Sprache. Fehlt sie, zeigt das Profil einen Hinweis.
  - Apples Spaß- und Eloquence-Stimmen (`com.apple.speech.synthesis.voice.*`, z. B. „Grandpa“) erscheinen nicht in der Liste und werden auch automatisch nicht mehr gewählt.
  - Für iOS gibt es einen Hinweis, warum geladene Stimmen fehlen können.
  - Der Hinweistext zum Jahreszeiten-Design ist korrigiert („Palme mit Liegestuhl“ statt „Badehose“, seit 7c-3 veraltet).
  - Neuer Test „7l voice choice“ (236 Tests). Baseline gleich.
- **7m Kalender** (Auftrag 05.11.2026 06:03/06:14): Wochen blättern mit den Pfeilen ‹ › unter Heute und unter Einheit. Die Überschrift zeigt „Diese / Letzte / Nächste Woche“ bzw. „KW n“, dazu die Kalenderwoche und den Zeitraum mit Monat („KW 45 · 2.–8. Nov“, über den Monatswechsel „26. Okt – 1. Nov“, in anderen Jahren mit Jahr). „Heute“ springt zurück.
  - **Monat im Streifen:** am ersten Tag der Woche und am Monatsersten, der Erste farbig hervorgehoben.
  - **Reichweite:** zurück bis zur ersten Woche mit Plan oder Verlaufseintrag, vor höchstens **6 Wochen**. Die Planung reagiert Woche für Woche, weiter vorn stünden nur Platzhalter (Entscheidung mit dem Betreiber). Weiter entfernte Turniere und Prüfungen bleiben unter Termine & Ziele.
  - Die Liste unter dem Streifen (Heute) folgt der gezeigten Woche. Einheit öffnet auf der Woche des gewählten Tages, die Pfeile blättern von dort weiter. Heute startet immer auf der aktuellen Woche.
  - Künftige Tage zeigen den geplanten Typ. Die Einheit wird wie bisher erst beim Einrichten gebaut, das Blättern speichert also nichts.
  - Neuer Test „7m calendar“ (237 Tests), Baseline gleich, Gesamtprüfung ohne Befund, Browser 13/13, Isolation 12/12.
- **Release 2 vorbereitet** (Auftrag 05.11.2026 06:41: „Navigation und stimmgeführte Meditation, Entspannung, Atmung gefallen mir … als Release-Paket inkl. Was ist neu“): Enthalten sind 7k Entspannen, 7l Stimmenauswahl und 7m Kalender. „Was ist neu“ ist neu geschrieben (5 Punkte DE/EN), `NEWS_V` = 8.
  - Paket mit `tools/release.py` erzeugt. Geprüft im Release-Stand: 237 Tests, Baseline gleich, Gesamtprüfung ohne Befund, Browser 13/13, Cache nur `ringzeit-…`.
  - **Update-Test vom heutigen Prod-Stand** (`40b42d9`, App-Version 04.11. 14:06) auf Release 2 mit der echten Sicherung des Betreibers: 16/16 bestanden. Daten vollständig, „Was ist neu“ genau einmal, Dev-Daten unberührt.
  - Isolation gegen Dev 12/12.
  - Hochgeladen wird nur durch den Betreiber.
- **Release 2 in Prod** am 05.11.2026: `dnsmaur1992/ringzeit` steht auf `4032e23` und ist gleich mit dem Paket. Um 06:51 waren versehentlich die Dev-Dateien in Prod gelandet; die Prod-Dateien haben sie um 08:07 vollständig überschrieben. Die Prod-Daten (`ringzeit.v1`) waren nicht betroffen. Ab jetzt heißen Pakete `NUR-DEV_…` bzw. `NUR-PROD_…` und enthalten einen Ordner mit dem Ziel im Namen.
- **7n Winter Arc** (Auftrag 05.11.2026 09:58, nach Entwurf): neue Datei `src/app/34e-arc.js`, Einblendung `#arcov`.
  - **Start** nur von Oktober bis Januar; ein laufender Arc endet auch später. Länge wählbar: 6, 8, 10 oder 12 Wochen ab dem nächsten Montag.
  - **Bausteine zum Antippen:**
    - Training: Wochenziel Einheiten 2–5, Fitnesstest am Start und am Ende, 10 Min Mobility, Spaziergang.
    - Erholung: Wochenziel Entspannen 1–3, Schlaf vor 23 Uhr, 7 Stunden Schlaf, Atemübung, Handy weg.
    - Mindset: Impuls der Woche (12 Sätze DE/EN), Meditation „Stärken“ 1× pro Woche, 3 gute Dinge, 10 Min lesen.
    - Disziplin: Weckzeit, kalt duschen mit Hinweis, 2 Liter Wasser, kein Alkohol, Social-Media-Pause.
    - Körper: Gewicht 1× pro Woche, nur als Verlauf ohne Ziel.
    - Optik: Winter-Design.
  - **Heute:** Karte mit „Woche x von n“, Fortschritt und Wochenzielen. Vereinstraining zählt, Entspannen zählt über das neue Protokoll `S.profile.relaxLog`. Nur die gewählten Gewohnheiten erscheinen zum Abhaken; die Atemübung hakt sich selbst ab, die Meditation „Stärken“ und das Gewicht zählen wochenweise. Dazu Hinweis auf den End-Test, Serie in Wochen sowie Pausieren und Beenden mit Rückfrage. Wochen mit mindestens 3 Pausentagen „ruhen“ und brechen die Serie nicht.
  - **Bilanz:** Fitnesstest vorher → nachher je Bereich, Gewohnheiten (Tage bzw. Wochen), Gewichtsverlauf, Teilen. „Abschließen“ legt den Arc in `S.profile.arcs` ab, die früheren Arcs stehen unter Termine & Ziele.
  - **Einstiege:** von Oktober bis Januar eine Karte auf Heute, je Saison ausblendbar; dauerhaft unter Profil → Termine & Ziele.
  - Daten im Profil (`arc`, `arcs`, `relaxLog`), also auch in der Sicherung.
  - **Beifang:**
    - Lange Auswahlseiten (Entspannen, Winter Arc) werden nicht mehr zusammengedrückt (`flex-shrink`).
    - Ein Namenskonflikt mit der bestehenden Klasse `.win` ist umgangen (`wawin`).
  - Neuer Test „7n Winter Arc“ (238 Tests), Baseline gleich, Gesamtprüfung ohne Befund, Browser 13/13, Isolation 12/12.
  - **Nachtrag 10:20 (Rückfrage des Betreibers):**
    - Gewohnheiten lassen sich für **heute und die 2 Tage davor** abhaken, nicht früher und nicht vor dem Start. Dafür zeigen 7 Tagesfelder die Woche, die antippbaren sind gestrichelt.
    - Schlaf-Gewohnheiten „zählen für die letzte Nacht“.
    - Das Wochenziel heißt „Trainings“: Gezählt wird jedes eingetragene Training, Ringzeit oder Verein. Vorausgewählt ist die geplante Zahl (eigene Tage + Vereinstage), wählbar 1–7.
    - Neuer Test „7n+“ (239 Tests).
  - **10-Minuten-Mobility** (Wunsch 10:26): Neben „10 Min Mobility“ startet „▶ 10 Min“ eine geführte Folge. Der Plan-Generator (`buildSession`, Typ Mobility, 10 Min, zu Hause, ohne Geräte) wählt passend zu Sportart und Einschränkungen. Übernommen werden nur Mobility-, Dehn- und Gelenkübungen; Drills aus dem Aufwärmen bleiben draußen. Aufgefüllt wird auf 6 bis 10 Übungen, zusammen 10 Minuten.
    - Ansage von Übung und Beschreibung, leiser Ton beim Wechsel, „Danach: …“. Der Bildschirm bleibt wach.
    - Am Ende ist die Gewohnheit abgehakt. Plan und Verlauf bleiben unberührt, vorzeitiges Beenden hakt nicht ab.
    - Neuer Test (240 Tests).
- **Korrektur nach externer Codeprüfung (05.11.2026, Prüfbasis `971126a`)**: Beide Befunde bestanden noch und sind behoben.
  - **Gemeinsame Timer-Steuerung** (`24-timer.js`, `34d-relax.js`, `34e-arc.js`):
    - `pauseOtherTimer` kennt jetzt auch Entspannen und Mobility. Jeder Start (Einheit, Rundentimer, Übungstimer, Entspannen, Mobility) pausiert die anderen Läufe. Ihr Fortschritt bleibt erhalten.
    - Entspannen und Mobility haben dafür Pausieren und Weiter.
    - `stopAllTimers` beendet auch Entspannen und Mobility, mit Intervall und offenen Ansagen. Ein abgebrochener Lauf zählt nicht: kein Eintrag, kein Haken.
    - Wach halten und Ton folgen dem echten Zustand. Pausiert hält nichts den Bildschirm wach.
  - **Dosierung der 10-Minuten-Mobility**:
    - Die Mobility nutzt jetzt dieselbe Dosierung wie das Training (`exerciseTiming` → `core/prescription.js`, Text aus `DOSE_FIX`). Anzeige, Ansage und Uhr beschreiben also dieselbe Dosis.
    - Beidseitige Übungen laufen „Seite 1/2 → Seitenwechsel → Seite 2/2“ mit Ansage. „Kick-Halten“ läuft in Halte- und Pausenphasen.
    - Wdh.-Übungen behalten ihre Wiederholungen, ohne Uhr: Man tippt „Weiter“.
    - Die Auswahl kommt auf etwa 9–12 Minuten. Vor dem Start zeigt eine Vorschau Übungen, Dosis und Länge.
    - Einschränkungen, Sport-Schwerpunkt und Abschlussregel bleiben. Nur ein Lauf bis zum Ende hakt ab.
  - Tests: Der Mobility-Test ist neu geschrieben, dazu kommt ein Test für die Timer-Wechsel (241 Tests). Die Baseline ist gleich, die Gesamtprüfung ohne Befund, Browser 13/13, Isolation 12/12.

## Nächster Vorschlag (ohne Freigabe)

Das Gesamtprojekt ist abgeschlossen. Weitere Arbeit nur auf eigenen Auftrag: Upload des Release-Pakets durch den Betreiber nach `docs/release.md`, Rückmeldungen aus der Trainer-Prüfliste als Korrekturauftrag, Android-Prüfung mit Gerät.


## Nachtrag 08.11.2026 – Technikniveau von Fitness trennen

Auftrag nur für `dnsmaur1992/ringzeit-dev`, Basis `b3fd728`. Keine Änderungen an der stabilen App und kein Push.
Technikniveau je Sportart/WT/ITF ist frei anhand bereits erlernter Techniken wählbar; der gemeinsame Fitnesstest
steuert unabhängig davon die körperliche Dosierung. Bestehende Auswahl und bisherige Grundeinstellung werden
übernommen, neue Sportarten erhalten kein fremdes Technikniveau. Begonnene Einheiten behalten ihre Dosierung.
Profil, Einrichtung, Testauswertung, Ratgeber, Abzeichen-Texte und Trainingsdokumentation angepasst.
**Manuelle Abnahme durch den Betreiber steht noch aus.** Die frühere Gesamtabnahme gilt für den vorherigen Stand.

Validierung dieses Nachtrags: 246 Tests bestanden; Vergleichsbasis 24 Profile × 9 Einheiten + 2 Abläufe bestanden.
Gegen die vorherige Vergleichsbasis ausschließlich neue `fitnessLevel`-/`techniqueLevel`-Metadaten,
keine geänderten Pläne/Dosierungen bei identischen Ausgangseinstellungen. Vollständige Matrix 648 Einheiten
vor der letzten Mengen-Zuordnung der Kampfsimulation ohne Befund; abschließend 216 Einheiten mit allen
Zusatzprüfungen einschließlich manueller Technik-/gemeinsamer Fitness-Trennung ohne Befund.
Browser-/Geräteprüfung hier nicht ausgeführt: Der Chromium-Download war nicht verfügbar.
Handprüfung und Upload: `docs/technik-fitness-test.md`.


## Historisch, ersetzt – Früher Zusatzreiz nach zweimal „Zu leicht“ (09.11.2026)

Nur Dev-Auftrag, Basis `d2dd648`. Freiwillige Rückmeldung im Abschluss und Verlauf ergänzt; kurzer gemeinsamer
Progressionskern für alle Sportarten; ein Parameter nach zwei passenden Erfolgen, weitere Schritte erst mit
neuen Belegen und höchstens zwei je Zyklus. Vergleichsbedingungen, Belastung/Erholung und vorhandene
Periodisierung werden berücksichtigt. Begonnene Einheiten bleiben erhalten.

Validiert: 258 Tests bestanden, darunter Einheitenfolgen 1–5, widersprüchliche/fehlende/abgebrochene Angaben,
Sport/Stil-/Ausrüstungswechsel, Obergrenze, Körperlast vom Vortag, Speichern/Korrigieren und Sicherungs-Rückladung.
Ablauf-Matrix 216 Einheiten plus H1–H9 ohne Befund. Bisherige Vergleichspläne/Dosen/Timer bleiben ohne positive neue Rückmeldungen
identisch; die aktualisierte Vergleichsbasis enthält nur neue Metadaten und präzisierte Hinweise.
Kein Push/Upload, keine Änderung am stabilen Repository. **Manuelle Abnahme noch offen.**
Handprüfung und Upload: `docs/einheiten-progression-test.md`.


## Nachtrag 09.11.2026 – Pflichtbewertung mit fünf Emojis

Dev-Auftrag, Basis `6a6b4e7`. Ersetzt die vorangegangene Kurzschleife: keine separaten Übungsfragen
und keine zusätzliche Dreierauswahl beim Abschluss. Pflicht-RPE über fünf Emojis oder genaue Skala.
Sehr locker +10 %, Locker +5 % automatisch; Fordernd optional +5 %, Hart optional −5 %, Am Limit
optional −10 %, sonst Beibehalten. Emojiwechsel verwirft die vorherige Zusatzentscheidung.
Gemeinsamer Kern und sport-/stil-/gattungsspezifischer Adapter; Anpassung über Runden-/Satz-/Zirkelpausen,
Faktor 0,8–1,2, keine zusätzliche automatische Aufwärtsänderung an Gewichten/Wiederholungen.
Schutz-/Trend-/Erholungsregeln haben Vorrang. Alte RPE ohne Einverständnismarker bleiben historische Daten.
Speichern, Verlaufskorrektur, Sicherung, unbegonnene und begonnene Pläne berücksichtigt.

Validiert: 257 Tests bestanden, Vergleichsbasis 24 Profile × 9 Einheiten plus 2 Abläufe bestanden.
Baseline-Änderungen ausschließlich Metadaten: 216 neue effortDose-Felder, 49 entfernte fast-Felder;
keine geänderten Übungen oder Dosierungen ohne neue Bewertungen. Ablaufmatrix 216 Einheiten,
zusätzliche Prüfungen H1–H9 ohne Befund. Produktionsbuild erfolgreich erstellt.
Keine echte Browser-/Geräteprüfung; **manuelle Abnahme steht aus**.
Handprüfung: `docs/einheiten-progression-test.md`. Kein Push/Upload, stabiles Repository unberührt.


## Prod-Release 4 – Vorbereitung 09.11.2026

Dev 3385b8b gegen Prod e23d121 geprüft. Übernahme der Technik-/Fitness-Trennung und Abschlusssteuerung
mit Prod-Kennung, NEWS_V 10 (DE/EN) und Übergang für unbegonnene Altpläne. Begonnene/fortsetzbare
Einheiten bleiben erhalten. 261 Tests, Baseline, vollständige Matrix 648 und H1–H9 bestanden.
Synthetische Daten des vorherigen Prod-Codes geprüft, keine echten Nutzerdaten im Testfixture.
Kein Push/Upload und keine neue echte Browser-/Geräteabnahme. Aktueller Prüfbericht: `manuelle-tests.md` (Archiv Release 4).


## Prod-Korrektur 09.11.2026 – Mobility-Skizzen und Anzeige

Basis f0048fd. Vorhandene Skizzen im Winter-Arc-Player eingebunden, Haltemarkierung und Pausenstatus;
fehlende Skizze für Zeitlupen-Kicks ergänzt (langsamer CSS-Zyklus). Gemeinsame Zeitpositionsfunktion
für laufende/pausierte Anzeige. Falschen deutschen Namensschlüssel bei der kompakten Rundenskizze korrigiert.
264 Tests, Baseline und 216 Abläufe mit H1–H9 bestanden. Handprüfung steht aus, kein Push/Upload.
Details: `manuelle-tests.md` (Archiv Winter-Arc-Mobility). Keine Änderung an Datenspeicher oder Trainingsdosierungen.


## Prod-Feinschliff 10.11.2026 – Winter Arc

Basis a8d7169. Nur Darstellung und Texte, keine Änderung an Daten, Plänen oder Dosierungen.
- Heute: Die Winter-Arc-Karte ist jetzt **eine** Karte. Kopf, Wochenziele, Haken und die Fußzeile mit Serie,
  Pausieren und Beenden teilen sich Rahmen und Winter-Design. Der Impuls-Satz steht kleiner und kursiv.
- Fehlende CSS-Klasse `.row.between` ergänzt. Mobility-Vorschau und Bilanz zeigen Dosis und Werte jetzt rechts
  bündig. Die Bilanz hatte „Fitnesstest vorher → nachherFür den Vergleich …“ ohne Umbruch.
- Doppelter Punkt nach deutschen Daten entfernt („startet Mo., 16. Nov..“, „pausiert seit Mo., 9. Nov..“).
- Vor dem Start: „✎“ heißt jetzt „✎ Anpassen“ / „✎ Edit“.
- Mobility: nummerierte Vorschau, Fortschrittsbalken der Übungen, engere Abstände, Wdh.-Angabe passt in eine
  Zeile, Bedienknöpfe unten.
- Angebotskarte im Oktober bis Januar im Winter-Look. „Trainings pro Woche“ in der Einrichtung bündig.
Prüfung: 264 Tests (zweimal), Baseline gleich, 648 Abläufe ohne Befund, H1–H9, Browser 13/13, Update vom Prod-Stand
a8d7169 mit echter Sicherung (Daten vollständig; die zusätzliche Einheit ist die heute neu angelegte und tritt
genauso mit dem unveränderten Prod-Stand auf). Kein Push/Upload.

## Winter Arc kompakt und Angleich Prod ↔ Dev (10.11.2026)

- **Heute:** Die Winter-Arc-Karte zeigt nur noch die Wochenziele als schlanke Zeilen und die Haken für heute.
  Die Woche mit den Tages-Knöpfen (Nachtragen bis 2 Tage zurück), die Gewichtseingabe, die Hinweise, die Serie
  und Pausieren/Beenden öffnen sich über „Woche, Nachtragen & Optionen ▾“. Die Karte ist eingeklappt etwa halb so hoch.
- **Angleich:** Dev hat jetzt alles, was Codex direkt in Prod gebracht hatte: Release 4 (Übergang alter Planvorschauen,
  „Was ist neu“ Version 10), Mobility-Skizzen, die stehende Restzeit in der Pause und die Rundentimer-Skizze. Dazu kommt der
  Feinschliff vom 10.11. Die Release-4-Tests und der Cache-Test gelten jetzt in beiden Apps (eigene Kennung aus `APP_ID`).
  `tools/release.py` erzeugt aus Dev wieder genau den Prod-Code (geprüft: nur Version und Zeitstempel unterscheiden sich).
- Prüfung: 264 Tests in Dev und Prod, Baseline gleich, 648 Abläufe ohne Befund, Browser, Isolation, Update vom Prod-Stand
  a8d7169 mit echter Sicherung.

## Feste und Winter-Arc-Nachtragen (11.11.2026)

- **Nachtragen:** Heute und die 3 Tage davor lassen sich ändern (vorher 2). Aufgeklappt zeigt die Karte die
  letzten 7 Tage mit Wochentag und Datum statt Mo–So. Damit sind am Montag auch Samstag und Sonntag erreichbar.
  Der Fehler war: Die Regel erlaubte 2 Tage zurück, die Knöpfe zeigten aber nur die laufende Woche.
- **Neue Feste mit eigener Bewegung** (`09-illustrations-seasons.js`):
  - St. Martin: Laternenzug.
  - Nikolaus: gefüllter Stiefel, Sterne.
  - Advent: ab dem 1. Advent, auch im November, Lichterkette und Kranz mit einer Kerze mehr je Sonntag; Gruß an den
    Adventssonntagen.
  - Dreikönig: Stern mit Schweif. Pfingsten: fliegende Taube.
  - Erntedank: Garbe und Kürbisse (1. Sonntag im Oktober). Tag der Deutschen Einheit: Wimpelkette.
  - 1. Mai: Maibaum. Muttertag: aufsteigende Herzen. Weltfrauentag: Tulpen.
  - Mondneujahr: rote Laternen und Feuerwerk (chinesischer Kalender vom Gerät). Holi: Farbwolken und Farbpulver
    (Datumsliste wie Diwali).
  - Christi Himmelfahrt: nur Gruß.
- Treffen zwei Feste aufeinander, zeigt die Szene das vorrangige Motiv, die Grüße erscheinen alle. „Bewegung
  reduzieren“ hält alle neuen Bewegungen an. Ausschaltbar wie bisher über die Darstellung.
- „Was ist neu“ Version 11.
- Tests: 266, davon neu der Wochenwechsel beim Nachtragen und alle Feste mit Datum, Gruß, Motiv und Bewegung.
- **Nachtrag 11.11.:** Die Atemübung lässt sich an den änderbaren Vortagen jetzt auch von Hand abhaken (vorher nur heute).
  Ein Tag mit einer Atemübung in der App bleibt fest abgehakt. Test: 267.

## Übungen nach Platzbedarf (12.11.2026)

- Hip Thrust mit Langhantel nur noch im Fitnessstudio, auch wenn in Halle oder zuhause eine Langhantel gewählt ist.
- Bear Crawl (etwa 10 m), Sprints (20 m) und Standweitsprung nur noch in der Halle und draußen: nicht zuhause und
  nicht im Fitnessstudio. Das Fitnessstudio übernimmt sonst jede Hallen-Übung; dafür gibt es in `08-plan.js` die Liste
  `NO_STUDIO`.
- Bereits geplante Einheiten bleiben unverändert. Neu erzeugte Einheiten halten sich an die Orte.
- **Kickbox-Vergleich neu aufgezeichnet (gewollt):** Nur die Fälle „Technik zuhause“ und „Kraft im Fitnessstudio“
  ändern sich, weil die Übungsauswahl dort kleiner wird. Der alte Vergleich enthielt genau die Fehler: Sprints und
  Bear Crawl im Fitnessstudio, Bear Crawl zuhause.
- Test: Einheiten aller Sportarten, Arten und Orte erzeugen und die Orte prüfen (268 Tests).

## Pflege (13.11.2026)

- **Arbeitsregel** in README und `docs/release.md`: Änderungen nur in Dev, Prod nur über `tools/release.py`.
- **Release-Werkzeug:** Die Test-Anleitungen `technik-fitness-test.md` und `einheiten-progression-test.md` bleiben je Repo
  eigen und werden nicht mehr übertragen. Die README-Notiz der stabilen App ist jetzt dauerhaft gültig statt an ein
  einzelnes Release gebunden. `docs/release.md` listet die Updates vom 10. bis 13.11.
- **Test-Build wie die App:** Die Regel „ausgeblendet heißt unsichtbar“ (`[hidden]`) steht jetzt im App-CSS, nicht nur in
  der Hülle der installierbaren App. Browser-Prüfungen und Bildschirmfotos aus `build/ringzeit.html` sehen damit aus wie
  die echte App.
- **Dauerhafter Speicher:** Die installierte App bittet den Browser bei jedem Start einmal, ihre Daten nicht bei
  Speichermangel zu löschen (`navigator.storage.persist`). Ist das schon gewährt, fragt sie nicht erneut. Im normalen
  Browser-Tab fragt sie nicht, dort erscheint also keine Nachfrage.
- Tests: 269 (neu: Speicher-Bitte; Testrahmen kann `navigator` und `matchMedia` vorgeben).

## Übersicht für den Trainer je Kalenderwoche (13.11.2026)

- Die verschickbare Übersicht (Profil → App & Daten → Übersicht für den Trainer, als Bild oder Text) listet die letzten
  4 Kalenderwochen einschließlich der laufenden. Je Woche steht jede Einheit mit Tag, Dauer und Inhalt:
  - Art (Verein mit Trainingsart), bei eigenen Einheiten der Plan des Tages ohne Auf- und Abwärmen, also Runden mit
    ihren Arten und bis zu 5 Übungen; ohne Plan die Übungen mit eingetragenen Sätzen; dazu Lauf oder Notiz.
  - **Neue Bestleistungen** dieser Einheit: Sätze, die alle früheren Einträge derselben Übung übertreffen. Der erste
    Eintrag einer Übung zählt nicht als Bestleistung.
  - Wochen ohne Training stehen als „keine Einheit“ da.
- Oben bleiben die Summen. Unten stehen letzter Fitnesstest, nächstes Turnier, **letztes eingetragenes Gewicht** und
  Bestleistungen. Vergangene Turniere stehen nicht mehr drin.
- Das Bild ist so hoch wie nötig, lange Zeilen brechen auf zwei Zeilen um. Ø RPE auf Deutsch mit Komma.
- „Letzte 4 Wochen“ im Verlauf zählt jetzt dieselben 4 Kalenderwochen wie die Übersicht.
- **Fehler behoben:** Seit die Übungen Text-IDs haben, fand `bestSets()` keine Bestleistung mehr. Im Verlauf stand
  immer „keine Bestleistungen“, in der Übersicht „–“. Mit der echten Sicherung geprüft: jetzt 7 Bestleistungen.
- Die Wochenbeschriftung („9.–15. Nov“) kommt aus derselben Funktion wie im Kalender (`weekRangeText`).
- Tests: 270.

## Geburtsdatum vollständig und Geburtstag (13.11.2026)

- **Pflichtangabe:** Statt nur des Geburtsjahrs gibt man das vollständige Geburtsdatum ein (`profile.birth`, YYYY-MM-DD,
  ab 1950, mindestens 8 Jahre zurück). `birthYear` bleibt und folgt dem Datum, Sicherungen und Regeln arbeiten weiter
  damit.
  - Einrichtung: Datumsfeld, „Weiter“ erst mit gültigem Datum.
  - Profil → Über mich: Datumsfeld. Ein unvollständiger Wert wird nicht übernommen, das Feld lässt sich nicht leeren.
  - **Bestehende Profile** mit nur dem Jahr, oder nach übersprungener Einrichtung: Beim Start erscheint nach dem
    Sicherheitshinweis eine Abfrage im Vollbild, die sich erst mit einem gültigen Datum schließt. Danach folgen
    „Was ist neu“ und die Tour wie gewohnt. Das Beispielprofil wird nicht gefragt.
- **Alter:** Angezeigtes Alter (Profil, Übersicht für den Trainer) und die Schutzregeln unter 15 (keine
  Gewichtserinnerungen, Jugendhinweis im Training) nutzen das genaue Alter (`ageExact`). Altersklassen, Kampfformate und
  Gradfolgen zählen wie in den Regelwerken weiter nach Jahrgang (`ageAt`).
- **Geburtstag** als Fest mit höchstem Vorrang: Gruß, Partyhüte, Torte mit flackernden Kerzen, aufsteigende Ballons und
  Konfetti. Am 29. Februar Geborene feiern in anderen Jahren am 28. Februar. Ausschaltbar wie alle Feste.
- Browser-Prüfung der Einrichtung füllt das Datumsfeld und prüft, dass „Weiter“ ohne Datum gesperrt ist.
- Tests: 272.

## Technik-Einheiten mit Schwerpunkt (14.11.2026)

- Auftrag: „Bei Technik soll es um Technik gehen. Am Ende nur die Kräftigungen zur Ausführung der Technik der
  Trainingseinheit. Außerdem bei einer Technik-Einheit immer ein Schwerpunkt, automatisch generiert.“ Antworten: nur
  automatisch, sichtbar; etwa 10 Min.; dazu breitere Schwerpunkte; auch Taekwondo; gibt es keine passende Kräftigung,
  lieber mehr Technik. Nachtrag: Der Schwerpunkt wird nicht als eigener Text angezeigt – er gibt der Einheit ihren Sinn,
  sichtbar wird er über Runden und Kraftblock.
- `08-plan.js`: `chooseFocus()` (immer ein Schwerpunkt für T, gespeichert in `session.theme`), `FOCUS_STR` (Übungen je
  Schwerpunkt), `focusEx()`, `focusKinds()` (Beinarbeit-/Konterrunden), `KB_COUNTER` (Konterrunden Kickboxen), `tkdCombo()` mit
  Schwerpunkt-Tritt. C- und P-Einheiten behalten die versteckten Themen (`chooseTheme`).
- Anzeige: nur der Blockname „Kraft für die Technik“; kein eigener Schwerpunkt-Text.
- Die beiden Kick-Halte-Übungen sind Sidekick-Positionen und stehen daher nur bei Seitwärts- und Rückwärtstritt.
- Kein neues „Was ist neu“, Zähler bleibt 11.
- Test „7b B6“ (WT-Technik Kraft 8 + aktive Beweglichkeit 6) ersetzt durch zwei Tests zum Schwerpunkt; Kickbox-Vergleich
  gewollt neu aufgezeichnet (nur T-Einheiten geändert).
- Tests: 273.

## Weg zur Gewichtsklasse (15.11.2026)

- Auftrag: Hinweise zur Gewichtsklasse greifen immer, nicht erst 8 Wochen vorher; gezeigt werden das aktuell
  eingetragene Gewicht und das nächste Turnier mit Klasse – unter Verlauf, nicht auf der Heute-Seite; dazu eine
  Richtlinie in der Gewichtskurve und die Angaben in der Trainer-Übersicht. Kein Turnier oder keine Klasse: nichts.
- `07-fitness-test.js`: `wcPath()` – letztes Gewicht, Klasse, Rest, Tage bis zum Turnier, Tempo pro Woche, Hinweis ab
  mehr als 1 % des Körpergewichts pro Woche. Unter 15 nichts (wie die übrigen Gewichtshinweise).
- Heute-Seite: die wöchentliche Wiege-Erinnerung gilt, sobald eine Klasse eingetragen ist; die Hinweise „über der
  Klasse“ bleiben bei 8 Wochen.
- Verlauf: Zeile „Aktuell 79,7 kg · Nächstes Turnier … · −67 kg · noch 12,7 kg (≈ 0,85 kg/Woche)“ unter der Kurve. Die
  Kurve läuft dann nach Datum bis zum Turniertag, eine gepunktete Linie führt vom Gewicht am Tag der Klassenwahl
  (`comp.wcSet`, sonst dem ersten gezeigten Gewicht) zur Klasse am Turniertag.
- Trainer-Übersicht: hinter dem letzten Gewicht „noch … kg (≈ … kg/Woche)“.
- Weiterhin keine Anleitung zum Gewichtmachen, keine Kalorien- oder Ernährungspläne.
- Tests: 274.

## Hilfe & Fragen (15.11.2026)

- Auftrag: Die App im Vereinskontext für jeden verständlich machen; wer eine Frage hat, soll die gewünschte Funktion
  trotzdem erreichen. Baustein 1 von 3 (danach Onboarding, dann Entschlacken). Ohne Kontakt-/Trainerfunktion und ohne
  Vereinslink (Betreiber).
- `34f-help.js`: „?“ oben auf jeder Seite (neben DE/EN) öffnet „Hilfe & Fragen“: zuerst die Fragen zur aktuellen Seite,
  darunter alle 43 Fragen nach 7 Themen, Suche ohne Neuaufbau (Tastatur bleibt offen), dazu App-Tour und Ratgeber.
- Jede Antwort zu einer Funktion hat „Hinführen“: öffnet Seite, Profilbereich oder Testansicht, scrollt zur Stelle und
  markiert sie kurz (`HELP_GO`, `helpGo`, `helpMark`). Ein leerer Rundentimer wird dabei geschlossen, ein laufender nicht.
- Texte DE/EN direkt im Modul; ein Test prüft gleiche Fragen in beiden Sprachen und gültige Ziele.
- Tour-Ende verweist auf das „?“.
- Tests: 275.

## Codeprüfung 15.11.2026, Schritt 1: Hilfe führt zu einer vorhandenen Einheit

- Befund bestätigt: `helpGo()` setzte bei fehlender Auswahl heute – an Ruhetagen ohne „Training beginnen“.
- Jetzt (`helpDay`, `helpNoTrain`): Für Beginnen, Abschließen, Anpassen und Verschieben zählt ein gewählter Tag nur,
  wenn dort eine geplante, unerledigte Einheit ab heute liegt; sonst die nächste in 14 Tagen („Abschließen“ zuerst
  heute). Ist sie noch nicht erstellt, wird „Einheit erstellen“ markiert – es wird nichts im Hintergrund erzeugt.
- Keine Einheit: „Heute“ mit Hinweis – Pause (bis wann, Knopf „Zur Pause“), keine Ringzeit-Tage (Knopf
  „Trainingstage eintragen“) oder alles erledigt (nächster Termin bis 10 Wochen).
- Begonnenes Training oder laufender Rundentimer bleiben unangetastet: andere Ziele zeigen nur „Training läuft“, das
  eigene Training wird gezeigt; „Rundentimer“ zeigt den laufenden Timer. Ein leerer Timer-Bildschirm wird geschlossen.
- Tests: 276.

## Kraftziele aus eingetragenen Sätzen, Schritt 1 (15.11.2026)

- Prüfung bestätigt: Bei aktiver Emoji-Steuerung kehrte `strengthTarget()` früh zurück – Wiederholungen und Gewicht
  blieben dauerhaft gleich, die Wochenwelle entfiel. Zusätzlich: Mehrleistung wurde ignoriert (nur „Ziel erreicht“
  zählte), höchstens ein Schritt pro 5-Wochen-Zyklus, die Übungs-„hart“-Bewertung wird nirgends eingegeben.
- Umgesetzt nach Betreiber-Entscheid („alle Empfehlungen“): siehe `trainingslogik.md`, „Kraftziele aus eingetragenen
  Sätzen“. Ziele tragen jetzt `eq` (relevante Ausrüstung); alte Ziele werden über ihren Schlüssel gelesen.
- Nebenbei: Der Schwerpunkt-Tritt im Taekwondo tauscht eine Kombination nur gegen eine gleich lange
  (Kettenlängen bleiben); der Ketten-Test misst ohne Schwerpunkt und mit größerer Stichprobe (vorher selten wackelig).
- Kickbox-Vergleich neu aufgezeichnet: einziger Unterschied ist das neue Feld `target.eq`.
- Tests: 277.

## Kraftziele, Schritt 2: Übertrag nach Fitnesstest (15.11.2026)

- Ändert der Fitnesstest den Wiederholungsbereich, überträgt `strengthTarget` (`carryOver`) die letzte vollständige
  Leistung in den neuen Bereich (Epley, schwächster Satz, abgerundet, höchstens +10 %, Schutztage und zu hohe
  Anstrengung ohne Erhöhung). Grund `carry` mit eigenem Hinweis. Aus dem Protokoll abgeleitet, keine Doppelzählung.
- Tests: 278.
- Nachgeschärft nach Prüfung des Betreibers (Prod f57f464): (1) Übertrag beachtet dieselben Sperren wie eine Steigerung
  (`mayUp` jetzt vor dem Übertrag), (2) belastungserhöhender Übertrag setzt `loadUp` → Satzpause 60 s, Faktor 1,
  (3) neuere Leistung im anderen Bereich schlägt ein älteres Ziel im neuen Bereich. Je ein Regressionstest
  (schlägt auf f57f464 fehl, jetzt grün).

## Onboarding: nichts Wichtiges unbemerkt überspringen (15.11.2026)

- Auftrag: Vereinstage als bewusste Antwort und „alles unter diesem Gesichtspunkt prüfen“; umgesetzt 1–4 plus
  Standard-Trainingsort als freiwillige Frage mit Erklärung zu Platz und Ausstattung.
- (1) „Überspringen“ entfernt – der Plan lief sonst still mit Standardwerten. (2) Vereinstage: Tage **oder**
  „Kein festes Vereinstraining“, sonst bleibt „Weiter“ gesperrt. (3) Kickbox-Disziplin und Taekwondo-Stil ohne
  Vorauswahl. (4) Beschwerden/Einschränkungen (Knie, Schulter, Handgelenk, Rücken, Sprunggelenk) oder „Keine“ im
  Schritt „Ein paar Angaben zu dir“ – vorher nur im Profil. Fehlt eine Antwort, steht „Bitte wähle …“ über „Weiter“.
- (5) „Gibt es einen Ort, an dem du meistens trainierst?“ – Halle, Fitnessstudio, Zuhause, Draußen oder
  Unterschiedlich (vorausgewählt); je ein Satz zu Platz und Ausstattung, Hinweis „in jeder Einheit änderbar“.
  Profilfeld `loc`, `defLoc(type)` (Fitnessstudio nur für Kraft/Kondition, sonst Halle; leer = Halle wie bisher).
  Auch im Profil unter Trainingswoche; eine Änderung gilt für neue Einheiten, bestehende Vorschauen bleiben.
- Bestehende Profile unverändert. Browser-Inbetriebnahme beantwortet die Pflichtfragen und prüft, dass „Weiter“
  ohne sie gesperrt ist.
- Tests: 279.

## iOS: untere Leiste bleibt nach dem Scrollen mitten im Bild hängen (15.11.2026)

- Meldung: installierte App (Home-Bildschirm), ohne Tastatur, Leiste bleibt hängen. Im Chromium nicht nachstellbar.
- Gegenmaßnahmen: `.tabbar` mit eigener Ebene (`translateZ(0)`, `will-change`), kein `background-attachment: fixed`
  am `body` mehr (iOS ignoriert es, malt aber feste Ebenen fehlerhaft neu), `tabsReanchor()`: nach dem Scrollen, bei
  Größenänderung und Rückkehr in die App wird die Leiste neu gesetzt, wenn ihre Unterkante nicht am Fensterende liegt
  (nicht während einer Eingabe mit Tastatur, nicht während des Trainings).
- Wirkung muss auf dem iPhone bestätigt werden; falls nicht: App-Gerüst mit eigenem Scrollbereich (größerer Umbau).
- Tests: 280.

## Leitsatz zum Schwerpunkt und ausgeschriebene Ansagen (16.11.2026)

- Leitsatz („Schwerpunkt heute: Achte auf …, ohne … zu vernachlässigen“) für jeden Schwerpunkt bzw. jedes versteckte
  Thema aller Sportarten, DE/EN (`t("cues")`). Erscheint bei jeder Einheit mit Technikrunden (Technik, Technik +
  Kondition, Sparring) als **eigene Seite zwischen Aufwärmen und Hauptteil** (Betreiber): groß der Satz, „Zurück“ und
  „Los geht's“, beim Erscheinen einmal angesagt (`cueGate`, `cuePageHtml`). Die Schritte des Trainings bleiben
  unverändert (begonnene Trainings behalten ihren Platz); ist im Hauptteil schon eine Runde erledigt, entfällt die
  Seite. Nicht auf der Planseite, nicht im Rundenbild.
- Taekwondo Technik + Kondition und Sparring bekommen dafür einen Tritt als Schwerpunkt (`chooseFocus(true)`, ohne
  breite Schwerpunkte – die Rundenarten bleiben). Kickboxen/Boxen behalten dort die versteckten Themen.
- Ansagen: `spokenText()` schreibt für die Sprachausgabe aus – s/Sek. → Sekunden, min → Minuten, Wdh. →
  Wiederholungen, × → mal, 8–12 → 8 bis 12, kg, km, m, %, z. B., bzw., ca., à … (EN entsprechend). Angezeigt
  bleiben die Abkürzungen. Gilt für jede Ansage (`say`).
- Tests: 282.

## Taktische Schwerpunkte (16.11.2026)

- `TACTIC` je Sportart, `tacticFoci()`: größere/kleinere Gegner, Kick mit Schlag bzw. Schlag mit Kick kontern
  (Kickboxen, ab Niveau 1), gleiche/versetzte Auslage (ab Niveau 1); Leitsätze DE/EN, Kraft-Listen. Konter-Schwerpunkte
  nutzen eigene Abwehr-Konter-Paare in den Ausweichrunden; mit Partner bekommt jede Partnerrunde nach der ersten eine
  Gegenaktion. Taekwondo: bevorzugte Techniken in etwa drei von vier Kombinationen (gleiche Länge).
- Ausgleich: Fenster `max(12, Anzahl + 6)` statt 12, sonst kämen Beinarbeit/Verteidigung bei K1 (17 Schwerpunkte)
  nie dran.
- Kickbox-Vergleich gewollt neu aufgezeichnet (nur Technik-Einheiten).
- Tests: 283.

## Eine Sprachansage für alle Bereiche (16.11.2026)

- **Befund:** Die Ausschreibung (`spokenText`) lief nur über `say()` (Coach, Rundenansagen, Timer-Warteschlange, freier Timer, Leitsatz). Winter-Arc-Mobility (`mobSay`) und Atmen/Meditation (`rxSay`) riefen `speakUtterance()` direkt auf – dort hieß es z. B. „Taube. je Seite 60–90 s.“. Die Stimmprobe und der Wiederholversuch mit Ersatzstimme gingen ebenfalls daran vorbei bzw. hingen davon ab, wer aufrief.
- **Umsetzung:** Eine einzige Stelle erzeugt Äußerungen: `makeUtterance(text)` in `25-announcer.js` = `new SpeechSynthesisUtterance(spokenText(text))`. `speakUtterance` (alle Ansagen inkl. Wiederholversuch), Stimmprobe und iOS-Vorwärmen nutzen sie. Der Wiederholversuch reicht den Rohtext weiter, die Ausschreibung läuft also genau einmal je Äußerung; `spokenText` ist zusätzlich idempotent.
- **Unverändert:** Anzeige (kurz), Stimmenwahl, Ansage-Schalter (Coach `S.profile.voice`, Entspannen `ui.relax.voice`, Mobility `S.profile.relax.voice`), Reihenfolge, Pause, Abbruch und Timer-Abgleich; Technikbegriffe, koreanische Begriffe und bereits ausgeschriebene Texte.
- **Tests:** sechs Engine-Tests prüfen die tatsächlich an `speechSynthesis.speak` übergebenen Texte (Mobility, Atmen/Meditation, Coach/Timer-Warteschlange/freier Timer, abgeschaltete Ansagen, Ersatzstimmen, DE/EN Einzahl/Mehrzahl, Technik-/Koreanisch-Begriffe, genau eine Erzeugungsstelle im Build).

## Federn & Antritt (17.11.2026)

- Tests: 295 (6 neue). Beschreibung der Logik: docs/trainingslogik.md.

Stellung, Beinarbeit, Bewegungsmuster und die Kraft aus Füßen und Sprunggelenken. Chamber, Check, Slippen und Abrollen
sind Bausteine darin.

- **Katalog:** 19 Drills der Kategorie `plyo` (ids.js 88–106, exercises.js), jede mit Skizze (19-sketches.js),
  Formtipps (EXTIPS) und Dosis: Zeit-Drills über die Verschreibung (`core/prescription.js`, Text = Timer),
  gezählte Landungen über `DOSE_TXT` (ohne Timer).
- **Wo ein Drill hingehört:** `PLYO` in `08b-plyo.js` – Sportart/Disziplin (`box`, `lc kl fc k1`, `wt itf`),
  Verwendung (`pow` = Sprünge/Landungen, `cmd` = Beinarbeit mit Kommandos), Belastung (gewichtete Bodenkontakte)
  und Kommandoliste. Niveau über `lvl` des Katalogs (0: beidbeinig auf der Stelle, 1: Richtung/wechselbeinig/
  Landungen, 2: einbeinig und reaktiv). Check nur in Kick Light und K1, Absprünge für Sprungtritte nur Taekwondo,
  Slippen/Abrollen nur Boxen und Kickboxen. Knie- oder Sprunggelenkbeschwerden: kein Drill, kein Schwerpunkt.
- **Obergrenze je Einheit:** 60 / 100 / 140 gewichtete Kontakte nach Technikniveau (`plyoPick`, `plyoLoad`).
- **Einplanung:**
  - Kraft: in etwa jeder zweiten Einheit (nicht in Entlastungswochen, nicht bei Kindern) ein Block „Federn & Antritt“
    direkt nach dem Aufwärmen, 1–2 Drills (`pow`).
  - Kondition: in etwa 60 % der Einheiten wird die zweite Runde ein Beinarbeits-Drill mit Kommandos (`cmd`), nicht in
    den festen Runden eines Schwerpunktblocks.
  - Technik & Kondition: in etwa 60 % ein Drill vor dem Konditionszirkel (eigener Block, 4 Min.).
  - Schwerpunkt „Federn & Antritt“ (`BROAD`, Ausgleich wie die anderen): etwa die Hälfte der Runden nach dem
    Einstieg werden Federn-&-Antritt-Runden mit Kommandos, der Abschlussblock nimmt Sprung-Drills statt Kraft.
- **Kommandos:** `cmdTickExercise` (Übungstimer) und `cmdTickRound` (Rundentimer) rufen nur in Arbeitsphasen, frühestens
  nach 3–4 s, nicht in den letzten 2 s und nicht zur 10-Sekunden-Ansage; Abstand nach Niveau 4–6 / 3–5 / 2–4 s, nie
  zweimal dasselbe hintereinander. Angezeigt und gesagt kommt aus demselben Eintrag (Anzeige trennt mit „·“).
  Gesprochen über `say` (ausgeschrieben, Stimme, Schalter); Ansagen aus: nur Anzeige und kurzer Signalton. Pause =
  kein Tick = kein Kommando. Wörter je Sportart: Boxen ohne Auslagenwechsel und Kicks, Taekwondo mit seinen Kicks.
- **Prüfungen:** Die Sportfremd-Prüfung (H9) und der Katalogtest lassen „Antritt“ zu („Tritt“ bleibt im Boxen
  verboten). H8 vergleicht Sätze je Seite/Bein/Hand jetzt mit beiden Seiten des Timers. Kickbox-Vergleich neu
  aufgezeichnet; mit abgeschalteter Neuerung ist er identisch zum vorherigen (geprüft).

## Schritt 1 der Trainingsmatrix (17.11.2026)

Entscheidungen und Matrix: Dokument „Ringzeit – Trainingsmatrix und offene Entscheidungen“ (alle Empfehlungen angenommen).

- **Bilanz:** `plyoLoad` zählt jetzt alle Blöcke und Runden. Eine Federn-&-Antritt-Runde und ein Beinarbeits-Drill in
  einer Konditionsrunde zählen nach Länge (`bounceRoundPts`: 90 s Federn = 20 Punkte, 3 Min. = 40). Im Schwerpunkt
  „Federn & Antritt“ bleiben nur so viele Federn-Runden, wie die Grenze erlaubt (`plyoLimitRounds`), die übrigen
  bleiben Beinarbeit-Runden ohne Federn; der Abschlussblock bekommt den Rest der Grenze, und wenn nichts übrig ist,
  Unterschenkelkraft ohne weitere Sprünge (`FOCUS_STR.bounceStr`).
- **Partnerangriffe:** Die zweite Gegenaktion auf Wettkampfniveau kommt nur noch, wenn in der Einheit noch ein
  unbenutzter Angriff übrig ist (vorher: bis zu 12 Gegenaktionen bei 11 Angriffen in LC Niveau 2 → gelegentlich
  dieselbe; Ursache des schwankenden Tests). In KL/K1 kann der Lowkick bewusst mehrfach kommen.
- **Rollen** („Federn und Abrollen“) nur noch im Boxen (E6).
- **Tests mit festen Seeds** (`seedRandom`, wie `baseline.mjs`). Der K1-Test der Gegenaktionen startet jede Probe als
  eigene Einheit.
- **Kickbox-Vergleich:** 7 Einheiten (KL/FC Niveau 2, Kondition sowie Technik & Kondition) neu aufgezeichnet. Einzige
  Ursache ist die engere Rollen-Freigabe: Der kleinere Drill-Vorrat ändert die gezogene Übung (geprüft: jede der drei
  Änderungen einzeln zurückgenommen; nur das Zurücknehmen der Rollen-Freigabe stellt diese 7 wieder her, alle drei
  zusammen ergeben den alten Vergleich).

## Schritt 2: Schwerpunkt-Reihenfolge und Körpergröße (17.11.2026)

- **Reihenfolge** (`rotatePick`, 08b-plyo.js; E3/E9): Der Schwerpunkt, der am längsten nicht gewählt wurde, kommt als
  Nächstes; gezählt werden alle Einheiten mit Technikrunden (Technik, Technik & Kondition, Sparring) derselben
  Sportart, im Taekwondo desselben Stils. Nie gewählt = zuerst; Gleichstand entscheidet der Zufall. Der Aufschlag +0,6
  für allgemeine Schwerpunkte und das Fenster über alle Einheitenarten sind entfernt. Gilt für Technik-Schwerpunkte
  und die versteckten Themen von Technik & Kondition und Sparring.
- **Gewichte** (`focusWeight`) strecken nur die Wartezeit: „Mehr Boxen/Kicks“ ×1,5 für die eigene Seite (÷1,5 für die
  andere), der zum Körperbau passende Gegner-Schwerpunkt ×2.
- **Körpergröße** (E8/E15/E16): freiwilliges Feld im Profil (120–230 cm, leer = keine). `buildOf`: Ponderal-Index
  cm ÷ ∛kg mit dem Limit der Gewichtsklasse des nächsten Turniers, sonst dem letzten Gewicht; über 44,5 eher groß
  (→ „gegen kleineren Gegner“ öfter), unter 41,5 eher klein (→ „gegen größeren Gegner“ öfter). Eigene Faustregel,
  im Profil als Schätzung angezeigt. Hilfe-Frage „Wie wird der Schwerpunkt einer Einheit gewählt?“.
- **Bestand** (E14): `PLAN_LOGIC` (39-boot.js). Beim ersten Start mit neuer Logik werden geplante, nicht begonnene
  Einheiten einmal mit denselben Einstellungen neu erstellt (in Datumsreihenfolge); begonnene/erledigte bleiben.
- **Wirkung** (nachgestellt, 30 Wochen T/S/K): Kickboxen bekommt Beinarbeit, Verteidigung und Federn als Schwerpunkt
  jetzt der Reihe nach (vorher nie); die feste Grundabdeckung je Einheit folgt in Schritt 3.
- **Tests:** Reihenfolge mit festen Seeds (jede Sportart: alle Schwerpunkte einmal, bevor einer wiederkommt; im
  Wochenmix Lücke ≤ 25 Technikeinheiten), Vorliebe und Körperbau, Profilfeld, einmaliges Neuerstellen. Angepasst:
  zwei Partner-Tests (Verteidigungs-/Konter-Schwerpunkte geben jeder Partnerrunde nach der ersten eine Gegenaktion,
  Teil 25; eine einzelne Partnerrunde darf eine tragen), der Schwerpunkt-Einheiten-Test (Federn & Antritt) und der
  Release-4-Test (Logikversion wird einmal vermerkt, begonnene Einheit bleibt gleich).
- **Kickbox-Vergleich:** 96 Einheiten neu aufgezeichnet, alle Technik, Technik & Kondition und Sparring; in jeder hat
  sich der Schwerpunkt bzw. das Thema geändert, Kraft, Kondition und die Abläufe sind unverändert.

## Schritt 3: Grundabdeckung Kickboxen (17.11.2026)

Entscheidungen E10, E11, E17–E20 (Dokument „Ringzeit – Trainingsmatrix und offene Entscheidungen“). Code: `08c-cover.js`.

- **Feste Runden:** Jede Kickbox-Technikeinheit ab 4 Runden bekommt eine Runde „Distanz & Ausgang“ (früh, nach dem
  Einstieg) und eine Verteidigungsrunde (zweite Hälfte). Unter 4 Runden und in Technik & Kondition eine der beiden im
  Wechsel; maßgeblich ist die letzte Kickbox-Einheit mit Technikrunden. Deckt der Schwerpunkt eine Art ab
  (Beinarbeit/Federn → Distanz, Verteidigung & Konter/Konter-Schwerpunkte → Verteidigung), entfällt nur diese Runde.
  Nie auf der 6-Kick-, Seil- oder Schwerpunkt-Runde; reicht der Platz nach dem Einstieg nicht, nimmt sie eine
  Einstiegsrunde (nie die erste). Boxen und Taekwondo bleiben unverändert (dort feste Beinarbeits- und Meiden-Runden).
- **Distanz & Ausgang** (`distRound`): kurze Kombination (2–3 Techniken) mit Eingang und Ausgang, oder ab Niveau 1
  „Ausgang zuerst“ (E20: erst raus/Pivot, dann aus der neuen Position angreifen). Eingänge: Schritt mit Jab;
  ab Niveau 1 Nachstellschritt, schräg hinein; KL/K1 seitlich in Lowkick-Distanz (Kombination mit Lowkick); K1 in die
  Nahdistanz mit Knie, kein Clinch (WAKO K1 ab 2027). Ausgänge: zurück, seitlich in den Winkel, ab Niveau 1 Pivot.
  Knie-/Sprunggelenkbeschwerden: kein Lowkick- und Knie-Eingang; Kinder: nur der einfache Eingang, keine
  Ausgang-zuerst-Variante; „gegen kleineren Gegner“: kein Eingang in die Nahdistanz.
- **Mit Partner:** Die Distanzrunde bleibt ein Partnerdrill (Eingang und Ausgang stehen auf der Karte), die
  Verteidigungsrunde ist eine Partnerrunde mit echtem Angriff → Abwehr → Konter, zusätzlich zu den bisherigen
  Gegenaktionen. Die erste Partnerrunde bekommt weiter keine Gegenaktion, die Distanzrunde auch nicht.
- **Anzeige und Ansage:** Karte „Eingang: … · Kombination · Ausgang: …“ bzw. „Ausgang zuerst: …“; die Rundenansage
  sagt Eingang, Kombination, Ausgang in dieser Reihenfolge (über die gemeinsame Textaufbereitung).
- **Disziplin-Techniken pro Einheit** (Hochkick, KL/K1 Lowkick, K1 Knie): kommen zuerst in die Distanzrunde, damit die
  Schwerpunkt-Runden ihre Form behalten; K1-Knie entfällt bei „gegen kleineren Gegner“.
- **Tests:** Abdeckung mit festen Seeds (4 Disziplinen × 3 Niveaus × solo/Partner, 10 Einheiten im Wechsel),
  Inhalte je Disziplin/Niveau/Einschränkung/Kinder, Karte und Ansage. Angepasst: Partner-Tests (Distanzrunde ohne
  Gegenaktion, Verteidigungsrunde darf eine dazugeben), Taktik-Test mit festem Seed und 24 Einheiten.
- **Kickbox-Vergleich:** 70 Einheiten (Technik, Technik & Kondition) neu aufgezeichnet – jede enthält jetzt die
  Distanz- oder Verteidigungsrunde; mit abgeschalteter Grundabdeckung ist der Vergleich identisch zu Schritt 2.

## Schritt 4: Vorbereitung auf den Schwerpunkt (17.11.2026)

Entscheidungen E1, E12, E21–E27 (Dokument „Ringzeit – Trainingsmatrix und offene Entscheidungen“). Code: `08d-prep.js`.

- **Wo:** jede Einheit mit Technikrunden (Technik, Technik & Kondition, Sparring), alle Sportarten. Neuer Block
  „Vorbereitung auf den Schwerpunkt“ direkt nach dem Aufwärmen; die 2 Minuten kommen aus dem allgemeinen Aufwärmen
  (es behält mindestens 6). Die gewählte Dauer bleibt.
- **Inhalt:** bis 45 Min. 2 Teile × 45 s, länger 3 × 40 s, 5 s Wechsel; langsam und einzeln → verbunden →
  Arbeitstempo; abgeleitet aus demselben Schwerpunkt wie der Hauptteil (Beinarbeit/Federn, Verteidigung/Konter,
  Taekwondo-Kick mit Ausholstellung, Kombination, Sparring-Rhythmus). Allein, auch mit Partner.
- **Seite:** Leitsatz des Schwerpunkts (ersetzt die eigene Leitsatz-Seite), Teile, Timer mit Ansage über den
  gemeinsamen Sprachweg; Knopf „Direkt los“ startet den Hauptteil. Zählt nicht für die Grundabdeckung, keine
  Gewöhnungsphase.
- **Bestehende Pläne:** Logikversion 3; nicht begonnene Einheiten werden einmal neu erstellt, begonnene bleiben.
- **Kickbox-Vergleich:** alle Technik-, Technik-&-Kondition- und Sparringseinheiten mit dem neuen Block; ohne
  Vorbereitung identisch zu Schritt 3.

## Schritt 5: Zähler und Grenzen für Federn & Antritt (17.11.2026)

Entscheidungen E4, E13, E27–E29. Code: `08b-plyo.js`.

- **Drei Zähler statt Punkte:** Federzeit (Sekunden; Federrunden mit ihrer Rundenzeit), gezählte Landungen
  (Wiederholungsdrills, alle einbeinig) und davon intensive; geschätzte Bodenkontakte nur zur Anzeige
  (beidbeinig 2/s, einbeinig 1,5/s).
- **Grenzen je Fitnessstufe** (eigene Werte, keine gemessenen Sicherheitsgrenzen): Federzeit 600/900/1200 s,
  Landungen 40/80/120, intensiv 0/20/40; Entlastungswoche −30 %. Seilspringen zählt nicht. Folge: einbeinige
  Wiederholungsdrills (24–36 Landungen) kommen erst ab Fitnessstufe 2 vor.
- **Zeile in der Einheit:** „Federn & Antritt heute: Federzeit m:ss Min. · N Landungen (davon M einbeinig) · ca. X
  Bodenkontakte geschätzt“ – nur wenn die Einheit Sprünge oder Federn enthält.
- **Kickbox-Vergleich:** 13 Kraft-/Konditionseinheiten mit anderem Drill im Abschlussblock (Stufe 1: einbeinige
  Wiederholungsdrills → beidbeinige; Stufe 0: zweiter Drill, Block 3 → 6 Min., Kraft −2, Kondition −1 Min.).

## E35: Partnerangriffe passend zum Konter-Schwerpunkt (17.11.2026)

- Bei „Kick mit Schlag kontern“ bzw. „Schlag mit Kick kontern“ greift der Partner genau mit den Angriffen des
  Schwerpunkts an, die Abwehr folgt dem Schwerpunkt – in allen Gegenaktionen und in der Verteidigungsrunde der
  Grundabdeckung; die schnelle Antwort bleibt im Schwerpunkt (Schläge gegen Kicks, Kicks gegen Schläge).
  Knie-/Sprunggelenkgrenzen nehmen Check und Lowkick weiter heraus. Kickbox-Vergleich unverändert.

## Schritt 6: WAKO-Regelfassung geprüft (17.11.2026, E7)

- `docs/rules-sources.md` R1: WAKO Rules Kapitel 2 (Tatami) und 7 (Ring), Beschlüsse des Board vom 20.03.2026
  (K1 ohne Clinch ab 01.01.2027). Die Kampfzeiten in `waFormat` stimmen; jüngere Kadetten 10–12 sind für LC/KL im
  Kapitel nicht ausgewiesen (bleibt Trainingsformat). Keine Codeänderung außer `RULE_PROFILE.version`.

## Schritt 7: Steigerung bei Federn & Antritt (17.11.2026)

Entscheidungen E5, E30–E34. Code: `08b-plyo.js` (`plyoStep`, `plyoProg`, `plyoDose`, `plyoLog`).

- **Automatisch und vorsichtig**, je Drill im Abschlussblock (nicht in Runden). Nachweis: die letzten 3 eigenen
  Einheiten mit dem Drill auf der aktuellen Stufe vollständig, Anstrengung ≤ 6, keine Beschwerden (Notiz mit
  Schmerz/Beschwerden oder aktive Knie-/Sprunggelenkgrenze) → eine Stufe hoch.
- **Stufe:** +1 Wiederholung in einem Satz bzw. **+1 s je Satz** (korrigiert 18.11.2026; vorher stand hier „+5 s“). In Prozent hängt das vom Ausgangswert ab (20 → 21 s = +5 %, 30 → 31 s ≈ +3 %) – eine genaue 5-%-Steigerung wird nicht versprochen. Reihenfolge: Menge bis +4 Stufen (nur innerhalb
  der Grenzen), dann Pause −5/−10/−15 s, dann Kommandos 1 s schneller.
- **Zurück:** Anstrengung ≥ 9, Beschwerden oder Drill nicht erledigt → eine Stufe zurück. Entlastungswoche: Stufe
  bleibt, ohne Zuschläge.
- **Eine Vorgabe:** Text, Timer und Zähler nutzen `plyoRx`/`plyoReps`; die Stufe steht am Drill in der Einheit und
  im Eintrag (`plyo`: id, Stufe, erledigt). Ältere Einträge ohne Angabe beginnen bei 0; Neuerstellen ändert nichts.
- **Kickbox-Vergleich unverändert** (keine Verlaufsdaten mit Drills).
- **Hilfe:** zwei neue Fragen („Vorbereitung auf den Schwerpunkt“, „Federn & Antritt heute“).

## Energiebedarf & Gewichtsklasse im Ratgeber (18.11.2026, E37–E40)

Code: `34g-energy.js`; eingehängt in `readsFor` (letztes Thema in jeder Sportart), `guideSheetHtml`, Klick-/Eingabe-Handler in `38-events.js`.

- **Lesetext je Sport (E37):** Kickboxen (WAKO-Gewichtsklassen), Boxen (DBV), Taekwondo WT/DTU bzw. ITF (Prüfungen ohne Gewicht); gemeinsam: genug Energie (REDs), Eiweiß verteilen, Trinken. Keine Anleitungen zum Abkochen oder Entwässern.
- **Rechner:** Grundumsatz nach Mifflin-St Jeor (Geschlecht männlich/weiblich/keine Angabe = Mittelwert) × Arbeit (sitzend 1,4 · stehend 1,6 · körperlich 1,8; E40, vorbelegt aus „Alltag & Pausen“) + Training der Woche aus dem Plan (Ringzeit-Tage × Dauer, Vereinstage × Vereinsdauer; netto 5 MET). Anzeige als Spanne (±7,5 %, auf 50 kcal gerundet), Eiweiß 1,6–2,2 g/kg.
- **Ziele (E38):** Halten · Leicht abnehmen (−300 bis −500 kcal, nie unter dem Grundumsatz) · Aufbauen (+200 bis +300 kcal).
- **Nichts gespeichert (E39):** Geschlecht, Arbeit und geänderte Zahlen leben nur im offenen Blatt; Größe, Gewicht und Alter werden aus Profil und Verlauf vorbelegt.
- **Schutz:** unter 18 (oder ohne Geburtsdatum in einer jungen Altersgruppe) kein Rechner, nur der Lesetext mit Hinweis auf Trainer und Eltern; liegt das Gewicht über der Gewichtsklasse des nächsten Turniers, erscheint die bekannte Warnung – ohne Abnehm-Tempo.
- Hilfefrage „Wie viel sollte ich essen?“. Kickbox-Vergleich unverändert (der Plan ist nicht betroffen).

## Automatische Lastverteilung (18.11.2026, E41–E58)

Code: `08e-load.js`; eingehängt in `rpeRange` und `buildSessionCore` (Zielanstrengung, Hinweis, Extra-Technikrunde), `render` (Neuaufbau nicht begonnener Einheiten mit geänderter Rolle, Dialog), Profil → Training (Schalter, harte Tage), Blatt-Arten `loadask`/`loadhard`.

- **Frage statt Umstellung:** ab 5 Trainingstagen pro Woche (Ringzeit- und Vereinstage zusammen, ein Tag mit beidem einmal) einmal je Überschreiten – nach Tour und „Was ist neu“, nie für Kinder und Jugendliche; bestehende Profile mit ≥ 5 Tagen sehen sie beim nächsten Start. „Aktivieren“ schaltet ein und öffnet die Wahl der harten Tage; „Wie bisher“ lässt alles beim Alten.
- **Schalter** „Automatische Lastverteilung“ unter Profil → Training; aus = alles Neue entfällt, Ringzeit plant wie bisher.
- **Eingeschaltet:** höchstens 3 harte Tage pro Woche; hart zählt nur ein Eintrag (eigen oder Verein) mit Anstrengung ≥ 7. Die harten Ringzeit-Tage markiert die Person (höchstens 3). Würde ein hartes Vereinstraining die 3 überschreiten, wird der nächste markierte, noch nicht begonnene Tag mittel. Ein verpasster harter Tag: die nächste offene Ringzeit-Einheit der Woche wird hart (nie direkt nach einem harten Tag). Eine verpasste mittlere/lockere Einheit: die nächste Technik- bzw. Technik-&-Kondition-Einheit bekommt eine Technikrunde mehr, die Minuten kommen aus dem Abschlussblock (mind. 4 bleiben). Die übrigen Einheiten abwechselnd mittel (bis 6) und locker (bis 4), Mobility bleibt bei 3. Dauer und Art der Tage bleiben; nur dieselbe Woche zählt.
- Die Rolle steht an der Einheit (`ld`); ändert sie sich (Eintrag, verpasster Tag), wird eine nicht begonnene Einheit dieser Woche neu erstellt.
- Hilfefrage „Was ist die automatische Lastverteilung?“. Kickbox-Vergleich unverändert (Schalter aus ist Standard).

## Reihenfolge im Training: Schwerpunkt → Vorbereitung → Hauptteil (18.11.2026)

- Wunsch nach Sichtung: der Schwerpunkt wieder als eigene Vollseite. Mit Vorbereitungsblock kommt die Schwerpunkt-Seite jetzt **vor** der Vorbereitung (Kopfzeile: Hauptteil, Leitsatz, „Los geht's“), danach die Vorbereitung mit ihren Teilen (ohne Leitsatz), dann der Hauptteil. Ohne Vorbereitung bleibt die Seite vor den Runden.
- Der Leitsatz wird einmal gesagt (auf seiner Seite); der Timer der Vorbereitung sagt nur noch die Teile. Zurückblättern nach „Los geht's“ zeigt die Seite nicht erneut.

## Korrektur Lastverteilung: Nachholbedarf nur einmal (18.11.2026, Prüfauftrag Punkt 1)

- **Fehler (nachgestellt):** Montag markiert hart, ausgefallen → Dienstag übernimmt und wird erledigt → am Donnerstag wurde Montag erneut als offener Nachholbedarf gezählt und Donnerstag hart. Dasselbe galt für die Extra-Technikrunde.
- **Lösung:** ein Nachhol-Verzeichnis im Profil (`ldClaims`: verpasster Tag → Ersatztag, Art hart/Extra-Runde). Jeder verpasste Tag bekommt höchstens einmal einen Ersatz; danach wird nur noch gelesen. Ein erledigter oder selbst verpasster Ersatztag hat den Anspruch verbraucht, ein verpasster Ersatz löst keinen weiteren aus. Ohne freien Platz (Wochengrenze, Tag nach hartem Tag) wird der Anspruch als erledigt ohne Ersatz eingetragen. Einträge älter als 5 Wochen entfallen. Wochengrenze (3 harte Tage), E48 und Schutzregeln unverändert; begonnene Einheiten werden nicht neu erstellt.

## Federn-Anteil der Vorbereitung in der Bilanz (18.11.2026, Prüfauftrag Punkt 2)

- **Vorher:** Die Vorbereitung auf den Schwerpunkt „Federn & Antritt“ (und im Taekwondo das Steppen vor dem Kick-Schwerpunkt) enthielt Federn, zählte aber nicht in die Grenze je Einheit. Federzeit konnte dadurch über der Grenze liegen.
- **Jetzt:** Jeder Teil der Vorbereitung trägt seinen Federn-Anteil (`f`, 0…1). Bei Federn-Schwerpunkt und TKD-Kick-Schwerpunkt gilt die Hälfte des ersten Teils als Federzeit (`PREP_FED_SHARE = 0.5`), alle anderen Teile 0. Der Anteil wird schon bei der Planung von der Grenze reserviert (`prepFedPlan`), so dass Federn-Runden und Abschlussblock nur den Rest bekommen. Anzeige („· davon N s Federn“), Timer und Bilanz (`prepFedOf`) lesen denselben Wert; Schätzungen bleiben als Schätzung gekennzeichnet.

## Wortlaut der Steigerung (18.11.2026, Prüfauftrag Punkt 3)

- Der Text versprach „etwa 5 %“ mehr. Der Code steigert je Schritt um **eine Wiederholung in einem Satz oder 1 Sekunde je Satz**. Hilfe (DE/EN), Kommentar in 08b-plyo.js und diese Dokumente sagen jetzt genau das; ein Test vergleicht Text und Code.

## Kraft im Fitnessstudio (18.11.2026, Prüfauftrag Punkt 4, E59–E66)

Nur Ort „Fitnessstudio“ (`studio`, nicht die Sporthalle `gym`) und nur die Krafteinheit. Technik- und Konditionseinheiten im Studio bleiben unverändert.
- **Ausstattung:** feste Standardliste (Langhantel, Kurzhanteln, Kettlebell, Kabelzug, Latzug, Beinpresse, Brustpresse, Rudern am Kabel, Beinbeuger, Beinstrecker, Schulterpresse, Klimmzugstange; Rad, Laufband, Crosstrainer, Rudergerät), Matte in der Dehnecke. Kein Sack, kein Ring, keine Partner- oder Pratzenstation.
- **Aufwärmen** (E61): Cardiogerät, danach Mobilisation im Stand. **Kein Abhärtungsblock**, **kein Sprungblock** (E60) – die Minuten gehen an die Kraft.
- **Kraft** (E62, E66): Geräte zuerst je Bewegungsmuster. Grundübungen fest (Beinpresse, Brustpresse), damit der Verlauf vergleichbar bleibt; Zug wechselt Rudern am Kabel / Latzug; Hüftstreckung wechselt (Beinbeuger, rumänisches Kreuzheben, Hip Thrust). Langhantel bleibt Alternative.
- **Kondition** (E59, E64): erst ein Cardiogerät, danach Kettlebell-Swings an einem Platz – höchstens ein Stationswechsel. Einschränkungen wählen das Gerät (Knie/Sprunggelenk: kein Laufband; Rücken: kein Rudergerät, keine Swings).
- **„Gerät wechseln“** (E63; bis 18.11.2026 „Anderes Gerät“): ein Tipp tauscht eine Übung gegen die nächste Alternative desselben Bewegungsmusters, die die Standardliste hat und die Einschränkungen erlauben – nur solange für die Übung noch nichts eingetragen ist und nur im Training (die Planansicht ist eine Vorschau). Cardio tauscht alle Runden dieses Geräts. Gewichte werden nie übertragen: das Ziel kommt aus dem Verlauf der neuen Übung.
- **Katalog:** sechs neue Übungen (IDs 108–113): Brustpresse, Beinbeuger, Beinstrecker, Schulterpresse (Maschine), Crosstrainer-Intervalle, Cardiogerät zum Aufwärmen – mit Skizze, Tipps und Dosierung.
- **Bestand:** `PLAN_LOGIC = 4` – nicht begonnene Einheiten werden einmal neu erstellt; begonnene, erledigte und der Verlauf bleiben.

## Prüfauftrag 18.11.2026 (2): Nachholtage, Gerätewechsel, Leichtkontakt, Tests

- **Harte Nachholtage und die aktuelle Woche:** Die Woche wird bei jedem neuen, geänderten oder gelöschten Verlaufseintrag neu bewertet (alle Einträge der Woche mit Anstrengung gehen in die Prüfung ein, nicht nur der letzte). Feste harte Tage sind tatsächlich harte Einträge (Anstrengung ≥ 7) und begonnene, hart geplante Einheiten. Würden es mit den noch geplanten mehr als 3, wird zuerst ein nicht begonnener harter Ersatztermin herabgestuft, danach wie bisher die markierten Tage (E48). Das Nachhol-Verzeichnis bleibt dabei unverändert: der Anspruch gilt als verbraucht, wird nicht weitergereicht und löst nichts Neues aus. Wird ein Eintrag wieder gelöscht oder leichter eingetragen, ist der Ersatz wieder hart. Begonnene Einheiten bleiben unverändert; Neustart und wiederholtes Neuberechnen ergeben dieselbe Woche.
- **„Gerät wechseln“ (vorher „Anderes Gerät“):** gesperrt, sobald für die Übung irgendein Wert vorliegt – jedes Feld jedes Satzes (Wiederholungen, Gewicht, linke oder rechte Seite allein), abgehakt, Anstrengung je Übung oder ein laufender Übungstimer; bei Cardio-Runden jede erledigte Runde des Geräts. Zielwerte sind nur Platzhalter und zählen nicht. Die Sperre gilt in der Anzeige (die erste Eingabe blendet den Knopf sofort aus) und im Handler (Hinweis statt Wechsel); eingetragene Daten werden nie gelöscht. Gestaltung: sekundärer Knopf mit Rahmen, dezenter Akzentfläche, Wechselsymbol ⇄ und Text, mindestens 44 × 44 px, direkt unter Übung und Vorgabe – in der geführten Ansicht und in der Trainingsliste; die Planvorschau bleibt ohne Knopf. Englisch „Change equipment“.
- **Leichtkontakt höchstens 4 Techniken – auch nach nachträglichem Ergänzen:** Bleiben in einer Einheit nur Trittkombinationen ohne Gerade, setzt die Körpertreffer-Regel eine Gerade zum Körper vor die Kombination; im Leichtkontakt wurde danach nicht mehr gekürzt (5 Techniken). Ebenso beim nachträglich ans Ende gesetzten Hochkick. Beide Stellen kürzen jetzt wie überall (erste und letzte Technik bleiben). Regressionstest mit erzwungenem Fall.
- **Tests reproduzierbar:** Jede Test-App startet mit festen Zufallszahlen (`RZ_SEED` wählt eine andere Folge zum Durchprüfen). Das Zeitlimit je Aufruf ist ein Schutz gegen Endlosschleifen (15 s, `RZ_VM_TIMEOUT`); eine Überschreitung wird als „ZEITÜBERSCHREITUNG (Laufzeit, keine fachliche Abweichung)“ gemeldet. Die größte Prüfschleife (900 Partner-Einheiten) läuft in 9 kleineren Aufrufen. Gesamtlauf mit 5 verschiedenen Seeds ohne Befund.

## Teil 36: Lastverteilung nach tatsächlicher Belastung (18.11.2026)

Grundsatz (Betreiber): **nur eingetragene Anstrengung und Belastungen steuern die Planung** – geplante, fehlende oder nicht bewertete Einheiten zählen nicht; keine neuen Aufgaben für die Anwendenden.
- **Die letzten 3 Tage entscheiden** (nur mit Lastverteilung): harter Eintrag (≥ 7, eigen oder Verein) gestern oder zwei in den letzten 3 Tagen → höchstens locker; einer vorgestern → höchstens mittel; 3 Tage oder länger her → hart erlaubt. Die Rolle gehört zum Datum: eine verschobene Einheit wird neu bewertet, und eine harte Einheit bleibt beim Verschieben eine harte (der Wochentag ihres Ursprungs zählt als markiert). Eine eigentlich harte Einheit bekommt genau das, was die 3 Tage erlauben (Beispiel Betreiber: harte Tage So + Di → Mi locker, Do mittel, Fr hart). Ersatztermine für ausgefallene harte Tage werden nur auf Tage gelegt, die hart sein dürfen. Hinweis in der Einheit mit Grund.
- **Tagesform** (freiwillig, nur wenn angegeben): schlechte Form an einem harten Tag → heute locker, die nächste offene Einheit der Woche, die hart sein darf und nicht auf einen harten Tag folgt, wird hart; Zahl der harten Tage bleibt. Wurde trotzdem hart trainiert, wandert nichts. Die Anstrengung wird dabei nur einmal gesenkt (Rolle locker, kein zusätzlicher Tagesform-Abzug).
- **Harte Reize auf harte Tage:** Kraft, Sparring und Kondition liegen auf den markierten harten Tagen, Technik auf den übrigen; die Woche behält dieselben Arten, Mobilität bleibt. Nicht begonnene Einheiten folgen, begonnene bleiben; verschobene behalten ihre Art.
- **Vereins-Sparring** zählt nur nach seiner eingetragenen Anstrengung (Entscheidung Betreiber; Vorschlag 4 entfällt).
- **Fortschritt im Verlauf:** Belastung der letzten 4 Wochen nach eingetragener Anstrengung (hart/mittel/locker) und Kraft je Übung (erster → letzter Eintrag, mit Gewicht als geschätztes Maximum nach Epley, sonst Wiederholungen/Sekunden) seit dem Einschalten der Lastverteilung bzw. der letzten 8 Wochen. Ohne Einträge keine Karte.

## Schalter Lastverteilung immer verfügbar (18.11.2026)

- Der Schalter „Automatische Lastverteilung“ steht für alle ab 18 immer unter Profil → Trainingswoche, unabhängig von der Zahl der Trainingstage. Unter 5 Tagen (Ringzeit und Verein zusammen) steht ein Hinweis darunter, dass es ab 5 Tagen am meisten bringt. Ringzeit fragt weiterhin nur von selbst ab 5 Tagen (einmal je Überschreiten). Unter 18 gesperrt wie bisher.
- Texte: Frage und Hilfe nennen „Profil → Trainingswoche“; die Hilfe beschreibt jetzt auch die 3-Tage-Regel, die Tagesform und die harten Tagesarten aus Teil 36.

## Wenig-Zeit-Modus: Fehler behoben, leichter zu finden (21.11.2026)

- **Fehler:** Eine Einheit, die schon einmal mit „Start“ geöffnet war (auch ohne jede Eingabe), behielt beim Einschalten ihre alte Länge – genau die Einheit vor dir änderte sich also nicht. Jetzt wird jede geöffnete, aber leere Einheit ab heute sofort in der neuen Länge neu gebaut (gleiche Art, Ort und Ausstattung). Einheiten mit Eingaben (Satzwerte, Haken, Runden, Anstrengung) bleiben unverändert; eingetragene Daten gehen nie verloren. Beim Ausschalten genauso zurück zur üblichen Länge.
- **Direkt an der Einheit:** Knopf „⏱ Wenig Zeit“ unter der Überschrift der Einheit (nicht an erledigten Tagen); ein Tipp schaltet den Modus dauerhaft an oder aus.
- **Im Profil:** solange der Modus an ist, steht oben ein Eintrag „Wenig-Zeit-Modus: An (seit …)“ mit „Ausschalten“ – bis er entfernt wird. Der Schalter unter Alltag & Pausen bleibt.
- Hilfe („Ich habe heute wenig Zeit.“) DE/EN angepasst.

## Wenig-Zeit-Modus: was trainiert wird (21.11.2026, Teil 39)

- **Planart automatisch** (nicht in Turniervorbereitung, Prüfungsphase, Taper/Erholung, nicht für Kinder und Jugendliche – dort nur kürzer): mit Vereinstagen wechseln die eigenen Tage zwischen Kraft erhalten (S) und kurzen Intervallen (K); ohne Verein ist der erste eigene Tag der Woche Kraft, die übrigen Technik mit Intervall-Abschluss. Mobilität bleibt. Begründung: Kraft lässt sich mit wenig Volumen halten, kurze Intervalle sind die zeitsparendste Kondition, Technik und Sparring liefert der Verein.
- **Ausrüstung:** überall nur Körpergewicht, dazu Sandsack oder Klimmzugstange, falls gewählt – auch in Halle und Fitnessstudio (keine Geräte). **Kein Partner:** Sparring wird Technik, Partnerrunden entfallen; in „Einheit anpassen“ gibt es weder Partner noch Sparring.
- **Keine Kopfkicks** in allen Sportarten (Kickboxen: auf Körperhöhe, Taekwondo: keine Kopf-Kombinationen; Sicherheitsnetz für eigene Kombis und Vorbereitung).
- **Aufwärmen in voller Länge:** 12 Minuten vor Kick-Einheiten (inkl. Vorbereitung), sonst 10; Ausklang 4.
- **Kraft erhalten:** 3 Grundübungen, 2 schwere Sätze (schwerste saubere Variante, 1–2 Wdh. vor Schluss aufhören), kein Sprungblock. **Technik:** statt Kraftteil kurze Intervalle am Ende.
- Baseline: nur das Testprofil mit Wenig-Zeit-Modus ändert sich (Ausrüstung nur Sandsack, Aufwärmen 6→10 + 2 Vorbereitung, Intervalle statt Kraftteil).

## Update auf Wunsch (21.11.2026, Teil 40)

- **Profil → App & Daten → „App-Version“:** zeigt die installierte Version und „Nach Update suchen“. Ein Tipp fragt den Server (der Browser prüft sw.js an allen Caches vorbei); eine neue Version installiert sich, übernimmt (skipWaiting) und die Seite lädt neu – sonst „Du hast die neueste Version.“ Offline: „Keine Verbindung – später erneut versuchen.“ Sicherheitsnetz: nach 10 s wird neu geladen.
- **Ohne Tipp:** kommt die App in den Vordergrund (höchstens alle 30 Minuten), prüft sie leise; ist eine neue Version übernommen, steht auf der Startseite „Neue Version verfügbar. – Neu laden“ (kein Neuladen von selbst, eine Einheit könnte laufen). Die allererste Installation zählt nicht als Update.
- **Daten bleiben:** Verlauf, Plan und Einstellungen liegen im lokalen Speicher, nicht im App-Cache; vor dem Neuladen wird gespeichert und eine laufende Einheit gesichert (Fortsetzen wie gewohnt).
- **Service Worker:** die App-Seite wird am HTTP-Cache des Browsers vorbei geholt („no-cache“ – GitHub Pages hält Seiten 10 Minuten, sonst kam nach dem Neuladen noch die alte Version); eine neue Version legt ihre Dateien ebenso frisch ab. Geprüft mit echtem Service Worker im Browser (alte → neue Version per Knopf und per Hinweis, Daten erhalten, offline).
- Hilfe: „Wie bekomme ich die neueste Version?“ (DE/EN).

## Security-Review und Behebung (25.11.2026, Teil 41)

Geprüft: alle HTML-Ausgaben, Import, Service Worker, Netzwerk, externe Ressourcen, Links, Speicher, Build-Werkzeuge, Repos (Secrets). Mit einem manipulierten Datenbestand (je Feld ein eingeschleustes Skript) im echten Browser durch alle Bereiche geklickt.
- **Befund 1 (mittel) – behoben:** Eine manipulierte Sicherungsdatei konnte in 7 Zahlenfeldern Code ausführen (Anstrengung/Dauer im Verlauf, Wiederholungen, Gewicht, Testpunkte, Gewichtsklasse, Profil-Minuten). Jetzt: `src/app/06b-sanitize.js` prüft jeden geladenen Datenbestand (Import und gespeicherte Daten beim Start): Zahlen bleiben Zahlen im sinnvollen Bereich, Datumsangaben müssen echte Kalendertage sein, Arten/Schlüssel müssen bekannt sein, unreparierbare Einträge werden ausgelassen und gezählt, `__proto__`/`constructor`/`prototype` werden nie übernommen. Gültige Daten bleiben unverändert (geprüft mit der echten Sicherung und 672 erzeugten Einheiten aller Arten). Zusätzlich escaped an den 7 Ausgabestellen; `numF` escaped immer.
- **Befund 2 (niedrig–mittel) – behoben:** kaputte Dateien ließen Ansichten abstürzen und ersetzten alle Daten ohne Weg zurück. Jetzt: Prüfung vor der Frage (ausgelassene Einträge werden genannt), Sicherheitskopie der bisherigen Daten direkt vor dem Ersetzen, unter App & Daten „Rückgängig“/„Verwerfen“; ist keine Kopie möglich (Speicher voll), wird nochmals gefragt.
- **Befund 3 (niedrig) – behoben:** Content-Security-Policy in `pwa/index.html` (im Build erzeugt, auch im Release): Skripte nur die zwei eigenen Inline-Skripte per SHA-256, kein `unsafe-inline`/`unsafe-eval` für Skripte, Netzwerk nur zur eigenen Adresse, Bilder/Töne nur eigene und `data:`/`blob:`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`. Im Browser geprüft: normale Nutzung ohne Verstoß; eingeschleuste Inline-Handler und Skripte werden blockiert.
- **Befund 5:** esbuild 0.24.2 → 0.25.12 (Advisory betraf nur den nicht genutzten Entwicklungsserver; `npm audit`: 0); Feedback-Link kodiert die Sprache.
- **Befund 4 (Architektur, nicht im Code lösbar):** dev, prod und alle GitHub Pages des Kontos teilen den Ursprung `dnsmaur1992.github.io` und damit den Browser-Speicher. Empfehlung: Zwei-Faktor-Anmeldung bei GitHub; langfristig eigene Domain für prod.
- Positiv: keine externen Skripte/Schriften/Tracker, kein eval, keine URL-Parameter-Auswertung, Links mit `noopener`, Service Worker nur eigene Adresse/eigener Cache, keine Secrets, keine Workflows.
- Tests: drei neue Tests (manipulierter Datenbestand, Import mit Sicherheitskopie/Rückgängig, CSP passt zu den Skripten).

## Partnerdrills in Blöcken (25.11.2026, Teil 42 – ersetzt durch Teil 43)

Partnerdrills liefen kurz in 3er-Runden je Kombination mit Stufen und rotem Faden; Teil 43 hat das durch Themenblöcke am Stück ersetzt (siehe unten).

## Teil 43: Kombinationen nach Bewegung, Partner-Einheiten in Themenblöcken (25.11.2026)

Ersetzt die Partnerdrills in 3er-Runden aus Teil 42 (Blöcke, Stufen und roter Faden bleiben als Idee, jetzt als Zeitblöcke).

**Kombinationen nach Bewegung (alle drei Sportarten, `src/app/08g-flow.js`).** Keine festen Listen mehr: jede Kombination wird Schritt für Schritt gebaut, und jeder Schritt muss aus der Körperposition der vorigen Technik folgen (Rechtsauslage, V = vorne, H = hinten):
- Seiten wechseln: eine hintere Technik dreht die Hüfte und lädt die vordere Seite (Cross → Führhand-Haken, -Uppercut, -Roundhouse), der Führhand-Haken dreht zurück und lädt die hintere (→ Cross, hinterer Uppercut, Roundhouse/Low Kick hinten, Knie). Dieselbe Seite zweimal nur als echte Doppelung: Jab–Jab, Jab Körper–Jab, Jab–Führhand-Haken, Körperhaken–Kopfhaken (auch die V/H-Anzeige folgt dieser Regel).
- Distanz: nach Front-/Side-/Rückwärtstritt (schiebt weg) kein Haken, Uppercut, Knie; aus der Nahdistanz kein Front-, Side-, Rückwärts-, Axt- oder Hakentritt.
- Gewicht: nach einem hinteren Schlag kein vorderer Stoß-, Axt- oder Hakentritt.
- Drehtritte nur aus der Gegendrehung davor (Jab, Führhand-Haken, vorderer Side-/Roundhouse-Kick), nie zwei Drehungen; Sprungtechniken nur aus einer Handtechnik.
- Eröffnung mit einer reichenden Technik (Jab, Kick, selten Cross/Haken; Grundlage nie mit Kopfkick), Abschluss mit einer Wirkungstechnik oder einem Kick – nie mit dem Jab. Kicks hintereinander: Grundlage einer, sonst zwei (Trittketten ab Fortgeschritten).
- Häufigkeit nach Trainingsalltag (Jab, Cross, Haken, Roundhouse zuerst; Dreh-, Sprung- und Brazilian Kicks selten); „mehr Boxen/mehr Kicks“ verschiebt die Anteile; ITF Hand-Fuß-betont.
- Taekwondo: Tritte landen vorn, die Beine wechseln von selbst; Drehtritte aus einem drehenden Tritt (oder Drehschritt), Sprungtritte aus Tritt oder Schritt, kein Fauststoß nach einem Schiebetritt, Schritte nur am Anfang, höchstens eine Serie.
- Der Schwerpunkt der Einheit ist eine Bauregel (Eröffnung, Abschluss, Körper–Kopf …) statt einer nachträglichen Änderung; Abdeckung (Kopfkick, Low Kick, Knie, Körpertreffer) baut eine neue passende Kombination, statt Techniken anzuhängen. Eigene Vereinskombinationen bleiben unverändert.

**Partner-Einheiten in Themenblöcken (`src/app/08h-pblocks.js`).** Mit Partner (Technik und Kondition, alle Sportarten, auch Turniervorbereitung, nicht im Wenig-Zeit-Modus):
- Ein sichtbares Thema für die ganze Einheit (der Schwerpunkt, z. B. „Körper – Kopf“, „Low Kick nach der Hand“).
- Hauptteil = Blöcke am Stück von 8–12 Min. (Kinder 5–6, bis 10 Blöcke); ein kurzer Hauptteil bleibt ein Block. Pausen zwischen den Blöcken wie bisher die Rundenpausen.
- Leicht → schwer: die Blöcke bauen eine Kombination auf (Kern des Themas, je Block eine Technik mehr, zuletzt die ganze Kombination); reicht sie nicht, Kombinationen desselben Anfangs (bzw. desselben Abschlusses), nie schwerer als die letzte.
- Stufen nach Zeit im Block (ca. 30/35/35 %): langsam und sauber → mit Tempo + Eingang/Ausgang (frühere Distanzrunde) → mit Gegenaktion des Partners (frühere Abwehrrunde). Grundlage und Kinder: Gegenaktion nur im letzten Block, sonst Wettkampftempo (Kinder: zwei Stufen, ohne Wettkampftempo); Taekwondo: keine Gegenaktion, Wettkampftempo. Kondition: Rhythmus finden → hohes Tempo → Gegenaktion.
- Rollentausch unverändert nach 3–5 Wiederholungen. Einstieg: Stufe 1 des ersten Blocks mit 70 % und Kicks auf Körperhöhe. Full Contact: 6-Kick-Regel in der Tempo-Stufe eines Blocks.
- Anzeige: Thema über den Blöcken, je Block „Block 1 von 4 · 9,5 Min. am Stück“ mit Stufenplan; Training: aktuelle Stufe, beim Stufenwechsel Doppelglocke und Ansage; A/B-Rahmen erst in der Gegenaktions-Stufe.
- Progression: längere Pause → Blöcke werden kürzer, keiner fällt weg.
- **Nachtrag 30.11.2026 – Schritt A: Technik-Einstufung verständlicher, zentrale Schwierigkeitsvorgabe:** Die drei bestehenden Technikstufen (interne Werte 0/1/2, je Sportart bzw. WT/ITF getrennt gespeichert) heißen jetzt „Grundlagen festigen“, „Kurze Kombinationen sicher“, „Längere Kombinationen sicher“ (EN: Building the basics, Short combinations secure, Longer combinations secure) und beschreiben konkret, was dazugehört (2–3 Aktionen / 3–5 Aktionen / längere Abläufe und Partneraufgaben). Die Auswahl steht eine Option pro Zeile (schmale Displays). Neue zentrale Vorgabe techSpec (08g-flow.js): Grundlagen 2–3 Aktionen, Partner Aufbau 2 → 3, eine angesagte Gegenaktion am Ende; Kurze Kombinationen 3–5, Partner groß 4–5 (erster Block 3–4), kurz 3–4; Längere wie bisher (Kickboxen 4–6, Boxen/Taekwondo Partner 6–8). Gezählt werden nur Technikaktionen – Schritt raus, Abwehr und Gegenaktion zählen nicht. Kinder behalten ihre Regel. Die Vorgabe folgt nur der Technikstufe, nie Fitness oder Abschluss-Emojis; nichts stuft automatisch um, bestehende Profile behalten ihre Stufe. Schritt A definiert die Vorgabe; die Generatoren folgen ihr ab Schritt B (bis dahin unverändert).
- **Nachtrag 30.11.2026 – nur gesichert flüssige Kombinationen; Musik bleibt an:** (1) Kickboxen: Eine Kombination nimmt nur noch Übergänge aus einer festen, mit dem Betreiber abgestimmten Liste (Technik und Seite → Technik und Seite; Körper-Varianten wie die Kopf-Variante): Jab → Cross, Jab → Jab, Jab → Uppercut H, Cross → Haken V (Kopf/Körper), Cross → Uppercut V, Haken V → Cross, Haken V → Uppercut H, Körperhaken V → Haken V, Uppercut H → Haken V, Uppercut V → Cross; Jab → Roundhouse/High Kick H (seltener), Cross → Roundhouse/High Kick V, Cross → Switch-Frontkick (Switch, dann Frontkick mit dem nach hinten gewechselten Bein – ersetzt Cross → Frontkick V), Haken V → Low Kick/Roundhouse/High Kick H, Körperhaken V → High Kick H; Frontkick V → Cross, Sidekick V → Cross, Low Kick H → Haken V, Roundhouse H (Körper) → Haken V, Roundhouse V → Cross, High Kick H → Cross / Drehkicks. Abgeleitet nach derselben Mechanik (zur Bestätigung): Cross → Doppelkick V, Haken V → Doppelkick H / Knie H (K1), Knie H → Haken V, Cross → Fußfeger V, Brazilian H wie High Kick H. Raus: Jab → Haken V. Offen und darum weggelassen: High Kick V → Cross, Sidekick V → Roundhouse H. Eröffnung nur Jab, Frontkick V, Sidekick V, Low Kick H (Cross nur, wo das Thema mit ihm beginnt – Gegner in Gegenauslage). Keine Kick-Ketten mehr. Längen: groß 4–6, kurz 3–4 (Kinder 2–3; Boxen und Taekwondo wie bisher); Light/Full Contact: Schlagpaket und Kraftpaar erst ab 5 Aktionen, Höhenwechsel und Kick immer. Kinder: Gibt ein enges Thema keine flüssige kurze Kombination mehr her, wiederholt ein Block eine – das Thema bleibt. (2) Musik: Öffnen der App, Tippen, Tabwechsel und das Öffnen des freien Rundentimers wecken weder Audio noch Sprache (vorher: der erste Tipp startete Audio, stumme Gong-Wiedergabe und einen stummen Sprachpunkt – das unterbrach auf dem iPhone die Musik). Audio und Sprache werden erst mit dem Tipp geweckt, der einen Timer, ein Training oder eine Entspannung startet. Ohne laufenden Timer steht die iPhone-Audiositzung auf „ambient“ (mischt, unterbricht nie).
- **Nachtrag 30.11.2026 – nach dem hinteren Kopfkick:** Nach einem hinteren High Kick (oder Brazilian Kick) sind Hüfte und Schulter weit vorne; ein Haken mit der vorderen Seite müsste sie erst zurückholen. Darum geht es danach nur weiter mit: Cross (Schwung aus dem Zurückziehen des Kick-Beins – Hinweis an der Kombination), einem Drehkick aus der Drehung (Spinning Back Kick, Spinning Hook Kick, Tornado Kick, neu: gesprungener Backkick gedreht und gesprungener Spinning Hook Kick – die beiden gesprungenen nur aus dieser Drehung; Hinweis: beim Zurückziehen des Kick-Beins kleiner Schritt nach vorne, dann weiterdrehen) oder raus (Schritt, Ende der Kombination). Kein Haken, Uppercut oder Jab direkt danach. Nebenbei: gegen den Größeren bekommt eine Kombination ohne Körperschlag einen (letzter Cross bzw. Jab zum Körper); Full Contact hat auch nach dem Einstieg der ersten Runde zwei Runden mit Körperschlag; bei Low Kicks wechselt die Abwehr (checken/ausweichen) immer gegen die zuletzt tatsächlich gewählte.
- **Nachtrag 30.11.2026 – Light Contact und Full Contact spürbar verschieden:** Die 6-Kick-Runde, der Partner-Hinweis „6 Kicks zählen“, der Schwerpunkt „6 Kicks zählen“ und der Tipp dazu sind aus dem Training raus (Betreiber: im Training nicht sinnvoll). Das Regelwissen (Leitfaden, Prüfungstheorie, Steckbrief, Regel-Tipp) bleibt. Jede Kombinations-Runde in LC/FC trägt den Ton der Disziplin (in der Liste und im Trainingsmodus): Light Contact – Kontrolle und Punkte (schnell und sauber treffen, nicht durchschlagen, sofort zurück in die Deckung oder raus; etwa jede dritte Kombination endet mit dem Schritt raus – „treffen und raus“; Jab, Cross und High Kick etwas häufiger). Full Contact – Stärke und Wirkung (volle Drehung durch das Ziel, Kraftpaare, Körpertreffer deutlich häufiger, Roundhouse zum Körper kein seltener Füller mehr; der Partner hält fest dagegen, der Hinweis „kontrollierter Kontakt“ entfällt dort). Neuer FC-Schwerpunkt „Wirkung“ statt „6 Kicks zählen“, neuer FC-Tipp zur Kraft aus der Drehung. Nebenbei: die zweite große Kombination ist nie dieselbe wie die erste; ein Partnerangriff wiederholt sich in einer Einheit erst, wenn alle anderen schon kamen.
- **Nachtrag 30.11.2026 – Kombinationen in Light und Full Contact:** Ohne den Low Kick als Anker brauchen die Kombinationen einen Zweck. Jede LC/FC-Kombination wechselt mindestens einmal die Höhe (Körper ↔ Kopf, auch per Kick: Roundhouse zum Körper nach einer Serie zum Kopf zählt; der Fußfeger zählt als „unten“), hat ein Schlagpaket (zwei Schläge hintereinander) und mindestens einen Kick – ohne Kick wäre es Boxen. Kick auf Kick nur als Sidekick → Roundhouse oder als Doppelkick mit demselben Bein (eigene Technik „Doppelkick Körper–Kopf“, nur LC/FC, alle Stufen, nicht für Kinder und nicht mit Knie-/Sprunggelenk-Einschränkung); derselbe Kick nie zweimal; der Roundhouse zum Körper deutlich seltener (kein Lückenfüller); keine reinen Kick-Ketten in LC/FC. Light Contact: mindestens so viele Schläge wie Kicks. Full Contact: Kraftentwicklung im Vordergrund – mindestens ein Kraftpaar aus der Drehung (Cross → Haken, Haken → Cross, Haken → High Kick, Cross → Roundhouse …), Krafttechniken gewichtet. Die WAKO-Kickpflicht (6 Kicks pro Runde) gilt im Training ausdrücklich nicht (Betreiber). Kick Light und K1 unverändert.
- **Nachtrag 29.11.2026 – Kondition, Kombinationen, Entlastung:** (1) Kondition: Frage „Art der Ausdauer“ (Grundausdauer / Intervall, draußen auch Freier Lauf) und „Intervallart“ (Automatisch, 4×4, Schwelle, Laktazid, Alaktazid, Kampfrunden). Protokolle: 4×4 = 4 Min. hart (RPE 8–9, ≈ 90–95 % HFmax) / 3 Min. locker; Schwelle = 8–10 Min. zügig (RPE 7) / 2 Min.; laktazid = 30 s Vollgas / 3 Min.; alaktazid = 8 s / 60 s, 10–20×; Kampfrunden = der Runden-Zirkel wie bisher. Grundausdauer: draußen Lauf Zone 2, drinnen Teile à ≈ 10 Min. mit Seil, Sack, Schattenboxen oder Cardiogerät (Studio), Wechsel in der Pause. Eigene Katalogzeilen „… nach Vorgabe“/„… Vollgas“ (cond.iv_*), nie im normalen Zirkel. Die Pausen der Protokolle werden von der Dichte-Progression nicht verkürzt. Automatisch: Grundlage Schwelle, Aufbau/Prüfung 4×4, Wettkampfphase laktazid, Tapering alaktazid, Erholung Grundausdauer – jede zweite Woche Kampfrunden. Schutz: Kinder kein 4×4/Schwelle/laktazid (alaktazid), unter 16 kein laktazid, kein 4×4/laktazid in Entlastung, Erholung, nach KO oder am Tag nach einem harten Eintrag (RPE ≥ 8) – dann Grundausdauer; vor dem Turnier alaktazid. Der Ersatz steht als Hinweis in der Einheit. (2) Kombinationen: Prüfungskombinationen der Prüfungsordnung (Stufen 1–5) beginnen etwa jede dritte Kombination – nur die, die Seiten und Bewegungsregeln des Baukastens einhalten; der Baukasten führt sie weiter. Gewichtung nach Wettkampfmustern (Romanenko 2025, WAKO-WM 2022/EM 2023 Halbfinals und Finals): mit Low Kicks Hand–Fuß-Paare und „2 Schläge + Kick“ häufiger, LC/FC zwei Schläge und Hand–Fuß. Häufigkeiten, kein Wirksamkeitsnachweis. (3) Entlastungswoche: Knopf „Diese Woche normal trainieren“ – geplante Entlastung sofort, Schutz-Entlastung (Anstrengung, Belastungssprung) erst nach Rückfrage; Rückgängig möglich; offene Einheiten der Woche werden neu geplant.
- **Nachtrag 28.11.2026 – Gruppe:** Die Frage vor der Einheit heißt „Sandsack, Partner oder Gruppe?“. Gruppe = Partnerblöcke für alle Paare, und die Gruppe ist immer gemischt (mit und ohne Low Kicks). In Kick Light und K1: Eine Kombination mit Low Kick zeigt einmal darunter den Ersatz „Ohne Low Kicks: statt Low Kick ein Rundkick zum Körper, gleiche Seite“ – Kombinationen ohne Low Kick zeigen nichts. Der Baukasten nimmt eine Kombination mit Low Kick nur, wenn sie auch mit dem Rundkick zum Körper alle Bewegungsregeln erfüllt (auch der erste Block der großen Kombination). Das Thema passt für beide (kein „Abschluss Low Kick“, keine Low-Kick-Konter im Thema), der Partner kontert nie mit einem Low Kick. Sparring in der Gruppe: Hinweis, Paare nach einer Regel zu bilden. Light Contact und Full Contact (keine Low Kicks): Gruppe wie Partner. Kurz-Modus und KO-Sperre: keine Gruppe. Mit einem Partner bleibt alles wie bisher.
- **Nachtrag 28.11.2026 – Abwehr und Körpermechanik:** keine Doppeldeckung mehr als Reaktion auf einen Konter – stattdessen Parieren, Abducken, Beinarbeit oder aktives Blocken. Grundregel Slip: nach außen. Nach dem Slip kommt, was die Drehung hergibt: Slip nach außen gegen den Cross → Haken vorne (Kopf/Körper) oder Kick hinten (auch während des Slips), ein eigener Cross nur als Slip mit Cross zugleich (ab Stufe 2). Slip nach innen nur mit sofortigem Haken über den Jab (halbe Overhand, ab Stufe 2). Aktives Blocken = in den Schlag lehnen: danach kommt die Gegenseite (Block gegen Haken → vordere Hand oder hinteres Bein; Block gegen Rundkick → hintere Hand oder hinteres Bein); Slip nach außen gegen den Jab → hintere Hand. Abducken → Haken/Uppercut/Cross. Beinarbeit → danach keine Nahdistanz-Technik. Kombinationen: nach Jab zum Körper kein Cross zum Körper (zwei Körpertreffer hintereinander nur als Doppel vom gleichen Arm); höchstens zwei Techniken hintereinander von derselben Seite. Kinder: Parade, Schritt, Block. Low Kicks bleiben halb gecheckt, halb ausgewichen.
- **Nachtrag 28.11.2026 – zwei große Kombinationen:** Der Hauptteil hat zwei große Kombinationen von 6–8 Aktionen; jede wird in zwei Blöcken aufgebaut – Block 1 ihre ersten 3–5 Aktionen (sauberes Ende, Thema drin), Block 2 die ganze Kombination. Die übrigen Blöcke bekommen kurze Kombinationen von 3–5 Aktionen zum Thema. Platz für 2–3 Blöcke: eine große (+ eine kurze), 1 Block: die große ganz. Die zweite große trägt, was der ersten fehlt (Kopfkick, Low Kick, Körpertreffer); keine Kombination wiederholt ein Technikpaar. Gegenaktion im zweiten Block jeder großen Kombination (Grundlage: nur der letzten großen; Abwehr-Schwerpunkt: auch in den kurzen); Full Contact: 6-Kick-Regel im ersten ganzen Block. Kinder: kein Aufbau – jeder Block eine eigene kurze Kombination (2–3), Gegenaktion im letzten Block.
- **Nachtrag 28.11.2026 (Prüfung Partnertraining, B hält die Handschuhe als Pratzen):** kein Kopfkick direkt aus Uppercut oder Knie (zu nah, der Handschuh ist unter dem Kinn); der Konter des Partners passt zur Distanz (nach Haken/Uppercut kein Front-/Side-/Kopfkick, nach Front-/Sidekick kein Haken/Uppercut); folgt nach dem Konter eine Nahdistanz-Technik, wehrt A im Stand ab (Deckung, Parade, Block, Check) statt rauszugehen – Low Kicks bleiben halb gecheckt, halb ausgewichen; das Thema der Einheit bleibt in jedem Block erhalten (auch „Gegen Größere“: der Körpertreffer in jedem Block), lieber kürzer als ohne Thema.
- **Nachtrag 26.11.2026:** schon der erste Block hat mindestens 4 Aktionen (Kinder 2–3); bei „Gegen Größere/Kleinere“ endet jede Blockkombination mit dem Schritt raus (Taekwondo: Rückschritt); mit Sandsack zusätzlich 2 Sandsackrunden (3 Min.) nach den Blöcken – die Blöcke werden dafür kürzer, die Steigerung ändert nur die Blocklänge; Kinder höchstens 6 Blöcke (Einheiten 45–60 Min.); die Ansage zu Blockbeginn nennt nur Block und Stufe, die Kombination steht auf dem Bildschirm; der Timer sagt „Block 1 starten“. Die alten festen Kombinationslisten (Kickboxen, Boxen) sind entfernt.
- **Länge (Nachtrag 26.11.2026):** Kombinationen haben überall 4–7 Aktionen (alle Stufen, auch Leichtkontakt – vorher höchstens 4 –, Sandsack, Schatten, Pratzen, Distanzrunden, Taekwondo); reine Trittketten 4–5; Kinder bleiben bei 2–3. Damit eine lange Kombination sauber bleibt: höchstens eine Spezialtechnik (Dreh-, Sprung-, Axt-, Hakentritt, Feger, Brazilian Kick), in Taekwondo höchstens ein Dreh- und ein Sprungtritt, Drehhaken-/Sprungtritte in etwa jeder fünften Kette. In Partnerblöcken hat die ganze Kombination (letzter Block) mindestens so viele Aktionen, dass jeder Block eine dazunehmen kann.
- **Gegenaktionen (Nachtrag 25.11.2026):** weniger – etwa 2 von 5 Blöcken (40 %, mindestens 1; Abwehr-Schwerpunkt 3 von 5), die späteren Blöcke. Der Partner kontert mitten in der Kombination (Schlag oder Kick), A reagiert und macht dann weiter; zu kurze Kombination: am Ende. Grundlage und Kinder: eine, im letzten Block. Blöcke ohne Gegenaktion enden im Wettkampftempo (Kinder: mit Tempo).
- Baseline: neu aufgenommen – alle Kombinationen kommen aus dem Baukasten, Partner-Einheiten bestehen aus Blöcken.

## Teil 57: Abgleich mit Ringwaage (01.12.2026)

Auf Basis App-Version 202611301344 (Teil 56). Ringwaage (eigene App, `dnsmaur1992.github.io/ringwaage/`) und Ringzeit tauschen
über die Zwischenablage ein kleines Paket aus (`src/app/38c-ringwaage-sync.js`, Format oben in der Datei; Gegenstück
`src/app/19-abgleich.js` im Repo ringwaage). Ringzeit gibt absolvierte Einheiten (Datum, Minuten, Anstrengung, Typ, Sportart),
Turniere, Gewichte und Profil (Geburtsdatum, Geschlecht, Größe); Ringzeit nimmt Gewichte (am selben Tag gilt Ringwaage) und
Profil (neuere Änderung gewinnt, leere Angaben überschreiben nie). Kalorien rechnet nur Ringwaage, Ringzeit zeigt keine an.
Bedienung: Profil → App & Daten → „Ringwaage“ → „Abgleichen“; nach dem ersten Abgleich bietet ein Hinweis oben beim Öffnen und
beim Zurückkehren den Abgleich an. Geändert: `src/app/38c-ringwaage-sync.js` (neu), `src/app/15-player.js` (Feld im Profil),
`src/app/39-boot.js` (Hinweis nach dem Laden). Nichts geht an einen Server; ohne Abgleich bleibt Ringzeit unverändert.

## Teil 58: Hinweis „Mit Ringwaage abgleichen?“ nur für Ringwaage-Nutzer (01.12.2026)

Der Hinweis oben beim Öffnen erscheint nur noch, wenn Ringzeit in den letzten 30 Tagen tatsächlich Daten von Ringwaage
bekommen hat (`S.profile.rwSync.got`). Ein Abgleich, bei dem nur kopiert wurde, schaltet ihn nicht mehr ein. Wer Ringwaage
nicht nutzt, sieht nur das Feld unter Profil → App & Daten. Geändert: `src/app/38c-ringwaage-sync.js`.

## Teil 59: Schriften eingebettet (01.12.2026)

Saira Condensed (300–800), Manrope (variabel 200–800) und DM Mono (400, 500) liegen jetzt als woff2 in `src/fonts/`
(SIL Open Font License, `src/fonts/OFL.txt`, Quelle: Fontsource 5.3.0, Zeichensatz Latin inkl. Umlaute).
`src/index.html` beginnt mit `@font-face`-Regeln, deren Platzhalter `tools/build_pwa.py` beim Zusammenbauen durch
data:-URLs ersetzt. Vorher fiel die App auf Systemschriften zurück, wenn die Schriften nicht installiert waren; jetzt
sieht sie auf jedem Gerät und offline gleich aus und lädt nichts von fremden Servern. Die CSP erlaubt `font-src data:`
schon (Security-Review 25.11.2026), sie bleibt unverändert. Die App wird dadurch etwa 220 KB größer.
Geprüft: alle Schnitte laden im Browser unter der CSP, keine Anfrage an fremde Server, 349 Tests und Baseline grün.
Geändert: `src/index.html`, `tools/build_pwa.py`, `src/app/38c-ringwaage-sync.js` (Security-Review, s. u.), neu: `src/fonts/` (9 woff2 + OFL.txt).

**Security-Review 01.12.2026 (Abgleich mit Ringwaage, `src/app/38c-ringwaage-sync.js`):** Pakettext aus der Zwischenablage
über 5 MB wird ignoriert, höchstens die letzten 3000 Gewichte eines Pakets werden gelesen (vorher hätte ein riesiges Paket
die App beim Abgleich lange blockieren können). Sonst ohne Befund: Paket wird nur nach Kennung `ringwaage-sync`, Version 1
und Absender `ringwaage` angenommen, Datum/Gewicht/Größe/Geschlecht werden geprüft, in die Oberfläche gelangen nur feste
Texte und Zahlen, der Kopier-Fallback maskiert mit `esc()`. Die eingebetteten Schriften laden unter der bestehenden CSP
ohne fremde Server.

## Teil 60: Ruhigere Oberfläche, Hinweise abschaltbar, Verweis auf Ringwaage (01.12.2026)

Auf Basis Teil 59 (Stand `968cf9b`, eingebettete Schriften). Betreiberwunsch: Oberfläche aufräumen, Hinweise dauerhaft entfernbar, Verweis auf Ringwaage.

- **Hinweise mit ×:** Entlastungswoche (Erklärung + „Diese Woche normal trainieren“), Durchatmen-Karte an Ruhetagen,
  „Warum diese Einheit?“ und der Kasten „So lernt Ringzeit…“ lassen sich dauerhaft ausblenden (`S.profile.hide`,
  bereinigt in `06b-sanitize.js`: nur bekannte Schlüssel mit `true`). Profil → App & Daten → „Hinweise“ schaltet jeden einzeln
  wieder ein; „Erste Schritte“ (altes `starterHide`) und „So lernt Ringzeit“ (altes `progressInfoSeen`) stehen in derselben Liste.
  Helfer `hintOn/setHint/hintX/hintsPanelHtml` in `11-render.js`, Ereignisse `data-hidehint`/`data-hinton` in `38-events.js`.
- **Heute ruhiger:** oben nur die Einheit und höchstens zwei Hinweise nach Wichtigkeit (Fragen, verpasste Einheiten, Ergebnisse,
  Gewicht, Vorbereitung, Entlastung, Test, Winter-Arc-Angebot, Erste Schritte, Schwerpunktblock, Durchatmen, Beispiel); der Rest
  gefaltet unter „Weitere Hinweise (n)“ (Zustand bleibt beim Neuzeichnen). Pause und K.o.-Sperre stehen immer oben. Verpasste
  Einheiten der letzten 7 Tage (bis 3) in einer Karte mit Auslassen/Nachholen je Tag. Wochen-Kreis (Pulse) unter den Wochenplan;
  Regel-Chips und Haftungshinweis ins Profil (App & Daten → „Regeln & Haftung“). Ein laufender Winter Arc bleibt eigene Karte.
- **Einheit:** beide Kästen „Sieh dir den Plan an…“ entfernt. Eine Zeile „Bereitlegen: …“ (+ Ton-Hinweis iPhone/Android) und ein
  fester Knopf „Training beginnen/fortsetzen“ direkt über der Leiste (`.startbar`, nur wenn die Einheit offen ist).
- **Ringwaage:** „Ringwaage öffnen ↗“ unter „Abgleichen“ (öffnet `dnsmaur1992.github.io/ringwaage/` im Browser).
- Tests: 352 (3 neu, 2 angepasst: „Warum“-Aufklapper mit Klasse `why`; Start-Knopf nur noch einmal in der festen Leiste).
  Baseline unverändert (die Planung ist nicht berührt).

## Teil 61: Unbenutzte Schriften entfernt (01.12.2026)

Auf Basis Teil 60 (Stand `6693be6`). Seit der ruhigeren Oberfläche nutzen Überschriften und Text die Systemschrift
(`--display`/`--body` zeigen auf SF Pro, Zahlen auf SF Pro Rounded). Saira Condensed und Manrope aus Teil 59 wurden darum
nirgends mehr angezeigt und sind entfernt (`src/fonts/` und die `@font-face`-Regeln in `src/index.html`). DM Mono bleibt:
die Diagramme (Radar, Einheiten pro Woche, Verlauf) beschriften damit ausdrücklich (`font-family="DM Mono,monospace"`).
`src/fonts/OFL.txt` enthält jetzt die Lizenz von DM Mono. Die App wird dadurch etwa 175 KB kleiner (1,33 MB → 1,15 MB).
Geprüft: DM Mono lädt unter der CSP, keine Anfrage an fremde Server, 352 Tests und Baseline grün.
Geändert: `src/index.html`, `src/fonts/OFL.txt`, `docs/implementation-status.md`, `index.html`, `sw.js`;
gelöscht: `src/fonts/saira-condensed-latin-{300,400,500,600,700,800}-normal.woff2`, `src/fonts/manrope-latin-wght-normal.woff2`.

## Teil 62: Leichterer Einstieg, Schritt A – Generatoren und Partneraufbau folgen der Technik-Einstufung (01.12.2026)

Auf Basis Teil 61 (Stand `17aedad`). Auftrag „Technisch leichteren Einstieg fertigstellen“, Schritt A. Entscheidungen des Betreibers:
Wiederholung in Einheit und Woche, eigene Kombinationen unverändert mit Hinweis, beide offenen Übergänge rein, Gegenaktion bei
„Kurze Kombinationen sicher“ erst nach dem Aufbau.

- **Vorher (gemessen, 6 Wochen je Fall):** Die Stufe änderte keine Länge – Schatten/Sack 4–6, Partner Kickboxen 3–6, Boxen/TKD 3–8,
  auch bei „Grundlagen festigen“. techSpec war nur definiert (TKD-Wert 4–7 wich vom Verhalten 4–6 ab).
- **Jetzt:** `kbLen`, `flowCombo`, `tkdFlow` (inkl. Aktionen-Obergrenze für Serien), `pbCombos`/`pbUnit` lesen `techSpec`; neu
  `actN` (Aktionen zählen), `kindLimits`, `weekCombos`, `comboFits` (08g-flow.js), `repCombo`/`repNeeds` (08-plan.js),
  `mineLong` (Hinweis an eigener, längerer Kombination). Gemessen danach: Stufe 0 überall 2–3, Stufe 1 3–5, Stufe 2 wie vorher.
  Einzelheiten siehe `docs/trainingslogik.md`, Nachtrag 01.12.2026.
- **Daten:** `PLAN_LOGIC` 5 – nicht begonnene Einheiten werden einmal neu erstellt; begonnene/erledigte bleiben samt Eingaben.
  Neue Markierungen `mineLong` und `pb.rep` an Einheiten; Sicherung/Import lassen nur den Wert 1 durch (`06b-sanitize.js`).
- **Tests:** 359 (7 neu: Längen-Matrix aller Sportarten/WT/ITF/Solo/Partner/Gruppe, hohe Fitness bei niedriger Technik,
  Wiederholung + Abdeckung, Partneraufbau und Gegenaktionen, eigene Kombinationen + keine langen Suchschleifen, Planungslogik 5, Sicherung/Import der Markierungen;
  11 angepasst, wo die alte Regel „4–7 für alle“ bzw. erzwungene Dreh-/Sprungtritte ab Stufe 1 festgeschrieben war). Zufallsabhängige
  neue Tests mit festem Startwert. Seeds 7/99/2026 grün.
- **Baseline neu geschrieben, begründet:** Alle Stufe-0/1-Profile ändern sich (gewollt: Längen, Wiederholung, Gegenaktionen).
  Stufe-2- und Kinderprofile ändern sich nur durch die zwei neuen flüssigen Übergänge – mit ihnen entfernt sind sie identisch
  zur alten Baseline (geprüft).


## Teil 63: Abgleich mit Ringwaage nennt seinen Zeitraum (01.12.2026)

Auf Basis Teil 62 (Stand `b6ef7e7`). Das Paket für Ringwaage (`src/app/38c-ringwaage-sync.js`, `rwPacket`) enthält jetzt
`range: { from, to }` – den Zeitraum, den die mitgeschickten Einheiten vollständig abdecken (die letzten 120 Tage bis heute).
Ringwaage ersetzt beim Übernehmen genau diesen Zeitraum: wiederholtes Abgleichen zählt nichts doppelt, in Ringzeit geänderte
oder gelöschte Einheiten kommen an, ältere Einheiten bleiben in Ringwaage erhalten, und Tage nach `to` gelten dort als
„noch nicht abgeglichen“ statt als Ruhetage. Ältere Ringwaage-Stände ignorieren das neue Feld; Ringwaage ohne `range`
rechnet weiter mit 120 Tagen bis zum Paketdatum. Sonst keine Änderung, in Ringzeit wird nichts angezeigt.
Geändert: `src/app/38c-ringwaage-sync.js`, `docs/implementation-status.md`, `index.html`, `sw.js`.
Hinweis: Die in Teil 61 entfernten Schriftdateien (`src/fonts/saira-condensed-*.woff2`, `src/fonts/manrope-latin-wght-normal.woff2`)
liegen im Repo noch vor und können gelöscht werden – die App braucht sie nicht mehr.

## Teil 64: Korrektur zu Schritt A – Taekwondo-Dreh- und Sprungtritte ab „Kurze Kombinationen sicher“ (02.12.2026)

Auf Basis Teil 63 (Stand `7f60bc7`). Betreiber: Dreh- und Sprungtritte wieder ab Stufe 1 fest einplanen. `tkdFlow` (08g-flow.js):
„Grundlagen festigen“ (Erwachsene) keine Dreh-/Sprungtritte und keine ITF-Spezialtritte, ab „Kurze Kombinationen sicher“ wie vor
Teil 62 (WT ca. 20 %, ITF ca. 40 %); Kinder unverändert. Die Aktionen-Obergrenze der Stufe (3–5) gilt weiter. Tests 7b B8 und 7h
wieder mit Stufe 1. Tests 359, Baseline unverändert (nur Kickboxen).

## Teil 65: Abgleich mit Ringwaage nur für Ringwaage-Nutzer (02.12.2026)

Auf Basis Teil 64 (Stand `37fcafa`). Betreiber: Ringzeit bietet den Abgleich nur an, wenn Ringwaage genutzt wird.
- Profil → App & Daten: Schalter „Ringwaage nutzen“ (`S.profile.rwSync.on`), anfangs aus. Aus: kein Abgleich-Bereich, kein Link
  „Ringwaage öffnen“, keine Frage beim Öffnen. An: der bisherige Bereich (Abgleichen, Link).
- Automatisch an (nur wenn noch nie von Hand entschieden): wenn schon einmal Daten von Ringwaage kamen (`got`, Nutzer seit
  01.12.) oder der Ringwaage-Speicher (`ringwaage.v1`/`ringwaage-dev.v1`) im selben Browser-Speicher liegt – gleiche Adresse
  `dnsmaur1992.github.io`, also im Browser und auf Android; auf dem iPhone hat jede Home-Bildschirm-App ihren eigenen Speicher,
  dort bleibt es beim Schalter. Gelesen wird nur, ob es den Schlüssel gibt. Von Hand aus bleibt aus.
- Frage beim Öffnen (`rwWantBar`): nur mit Schalter an und Daten von Ringwaage in den letzten 30 Tagen.
- `06b-sanitize.js`: `rwSync` nur mit bekannten Feldern (on, auto, at, last, got, birth, sex, height).
- Hinweis für Ringwaage: Der Text „unter Profil → Ringwaage auf ‚Abgleichen‘“ sollte dort „unter Profil → App & Daten
  ‚Ringwaage nutzen‘ einschalten, dann ‚Abgleichen‘“ lauten.
- Tests 360 (1 neu, 1 angepasst), Baseline unverändert.

## Teil 66: „Was ist neu“ 12 (02.12.2026)

Auf Basis Teil 65 (Stand `fcffd6c`). Betreiber: die Änderungen der letzten Tage an die Nutzenden geben, ohne Neukonzept.
`NEWS_V` 12 – bestehende Profile sehen das vorhandene „Was ist neu“-Fenster einmal; neue Nutzer nicht (wie bisher). Neun Punkte
(DE/EN): Technikstufe und Kombinationslängen, flüssigere Kombinationen und LC/FC, Gruppe, Kondition nach Wahl, Entlastungswoche
aussetzen, ruhigeres „Heute“ und Hinweise, fester Start-Knopf, Musik läuft weiter, Ringwaage-Schalter. Test „release 4“ auf die
neuen Punkte angepasst. Tests 360, Baseline unverändert.

## Teil 67: Sonder-„Was ist neu“ – Werbung für Ringwaage (02.12.2026)

Auf Basis Teil 66 (Stand `02700fa`). Betreiber: ein eigenes „Was ist neu“ mit Werbung für Ringwaage, gern etwas übertrieben.
- Fenster „Neu im Ring: Ringwaage ⚖️🥊“ (DE/EN, `38c-ringwaage-sync.js`): kurzer Aufmacher, sechs Punkte (Training zählt mit,
  Gewicht mit Plan statt Panik inkl. Gewichtsklasse und Warnung bei zu schnellem Tempo, ca. 490 Lebensmittel, Trinken/Schlaf/Maße,
  gleicher Look, kostenlos/ohne Konto/offline, Gewicht kommt zurück). Knöpfe: „Ringwaage ansehen ↗“, „Nutze ich schon“ (schaltet
  „Ringwaage nutzen“ ein), „Nicht jetzt“. Keine Diät- oder Abnehm-Versprechen.
- Genau einmal (`S.profile.rwPromo`, schon beim Anzeigen gesetzt; Sicherung lässt nur 1 durch), beim Öffnen – nie im selben Start
  wie „Was ist neu“, nicht vor der Tour, nicht im Beispielprofil, nicht für wer Ringwaage schon nutzt (Schalter an oder Ringwaage im
  selben Browser-Speicher), nur ab 18 (Ringwaage zählt unter 18 keine Kalorien; ohne Geburtsdatum nur mit Geburtsjahr ≥ 19 Jahre
  zurück, sonst nicht).
- Tests 361 (1 neu), Baseline unverändert.

## Teil 68: Tour nennt den Abgleich mit Ringwaage (02.12.2026)

Auf Basis Teil 67 (Stand `504c30e`). Betreiber: Ringwaage in der Tour erwähnen. Kein neuer Schritt und keine Frage in der
Einrichtung; der bestehende Profil-Schritt sagt ab 18: „… dazu Ratgeber, Sicherung, der Abgleich mit Ringwaage und diese Tour.“
(Taekwondo-Profiltext: Satz „Unter „App & Daten“ gleichst du auf Wunsch mit Ringwaage ab.“; EN entsprechend). Unter 18 unverändert.
`tourProfRw` in `18-tour.js`, die Texttabelle bleibt unangetastet. Tests 362 (1 neu), Baseline unverändert.

## Teil 69: Musik läuft bei „Weiterspielen“ wirklich weiter (03.12.2026)

Auf Basis Teil 68 (Stand `72a29c4`). Betreiber: Trotz „Weiterspielen“ hielt die Musik beim Gong und bei den Ansagen an (Training
und Übergänge zwischen Übungen).
- Ursache 1: Die Glocke wurde über ein `<audio>`-Element gespielt (und beim Start stumm „aufgeweckt“). Auf dem iPhone übernimmt
  ein Medien-Element die Wiedergabe und hält andere Musik an. Beim Mischen kommt die Glocke jetzt nur aus Web Audio
  (`bellNow`), das unter `navigator.audioSession.type = "ambient"` mitläuft; die `<audio>`-Glocken werden dann auch nicht
  geweckt. „Unterbrechen“ unverändert (`<audio>`, klingt auch im Stummmodus).
- Ursache 2: Ansagen spricht die Systemstimme (`speechSynthesis`). iOS duckt dabei andere Audioquellen immer, unabhängig von
  `navigator.audioSession` (WebKit-Bug 278598); manche Musik-Apps halten dabei an. Das lässt sich aus einer Web-App nicht
  ändern. Neue dritte Wahl „Weiterspielen, nur Glocke“ (`S.profile.mixMusic = 2`): solange ein Rundentimer, der freie Timer
  oder der Übungstimer läuft, bleiben die Ansagen aus (auch das stumme Vorsprechen); Atem- und Mobility-Anleitungen sprechen
  weiter. Hinweistext DE/EN erklärt das. `06b-sanitize.js`: mixMusic nur false/true/2.
- Geprüft im echten Browser: „Unterbrechen“ spielt die `<audio>`-Glocke, beide „Weiterspielen“-Arten nur Web Audio.
- Tests 363 (1 neu), Baseline unverändert.

## Teil 70: „Weiterspielen, nur Glocke“ gilt im ganzen geführten Training (03.12.2026)

Auf Basis Teil 69 (Stand `3189131`). Betreiber-Test: Mit „nur Glocke“ hielt die Musik weiter an, wenn im Techniktraining eine
Runde losging. Ursache: Das geführte Training sagt zwischen den Schritten „Nächste Übung: …“ an – in dem Moment läuft kein
Timer, die Ansage kam also durch und die iPhone-Stimme hielt die Musik an. `quietCalls` gilt jetzt, solange das geführte
Training (`ui.workout`) offen ist oder der freie Timer offen ist, nicht nur während ein Timer läuft. Atem- und Mobility-
Anleitungen und der Stimmen-Test sprechen weiter. Tests 363 (1 erweitert), Baseline unverändert.

## Teil 71: Ton-Test in Ringzeit Dev (03.12.2026)

Auf Basis Teil 70 (Stand `b4ca756`). Betreiber-Test: Spotify hält auch mit „Weiterspielen, nur Glocke“ beim Rundenstart an.
Ein Fortsetzen der fremden Musik ist aus einer Web-App nicht möglich (kein Zugriff auf andere Apps; die Media-Session steuert
nur eigene Medien). Zur Eingrenzung auf dem echten iPhone: Profil → App & Daten → „Ton-Test (nur Dev)“ mit acht Knöpfen, die je
genau einen Baustein auslösen (Audio wecken, Piepton, Gong Web Audio, Gong `<audio>`, unhörbarer Dauerton, Ansage, Ansage
abbrechen, Wake Lock), dazu Version, Musik-Einstellung, Audio-Sitzung und AudioContext-Zustand. Nur sichtbar bei
`APP_ID.endsWith("-dev")`; die stabile App bleibt unverändert. Tests 364 (1 neu), Baseline unverändert.

## Teil 72: Audio-Baustein mit der richtigen Kategorie; feinerer Ton-Test (03.12.2026)

Auf Basis Teil 71 (Stand `4599cc5`). Betreiber: Schon Knopf 1 („Audio wecken“) hielt Spotify an.
- Vermutete Ursache: iOS behält für einen Audio-Baustein (AudioContext) die Kategorie, unter der er entstanden ist. Entstand er
  einmal unter „auto“ (z. B. bei „Unterbrechen“ während eines Timers), stoppt er die Musik auch später. Und jedes Neuschreiben
  von `navigator.audioSession.type` stellt die iPhone-Sitzung neu ein.
- `applyAudioMode` schreibt den Typ nur noch, wenn er sich ändert; ändert er sich, wird der alte Audio-Baustein geschlossen und
  beim nächsten Ton neu unter der neuen Kategorie erzeugt (`newCtx`, merkt sich Kategorie und Zeitpunkt).
- Ton-Test (nur Dev) feiner: 1 Einstellung „ambient“, 2 neuer Audio-Baustein, 3 Baustein starten, 4 stiller Ton, dann wie bisher
  Piepton … Wake Lock (11 Knöpfe); Kopfzeile zeigt, unter welcher Kategorie der Baustein entstand.
- Tests 364, Baseline unverändert.

## Teil 73: „Musik hat Vorrang“ – stilles Training mit großen Anzeigen (03.12.2026)

Auf Basis Teil 72 (Stand `7f565a3`). Betreiber-Tests auf dem iPhone (Web-App vom Home-Bildschirm, Spotify): Schon das Erzeugen
des Audio-Bausteins hält die Musik an, ebenso der Gong als Audiodatei und die iPhone-Stimme – unabhängig von
`navigator.audioSession` („ambient“ wird übergangen). Die Musik danach wieder starten kann eine Web-App nicht. Folgerung: Neben
Musik gibt es auf dem iPhone keinen Ton aus Ringzeit.
- Profil → „Musik bei den Rundentimern“ hat nur noch zwei Wahlen: „Unterbrechen“ (wie bisher: Gong, Countdown, Ansagen; die
  Musik startet man selbst wieder) und „Musik hat Vorrang“. Alte Werte `true` („mit Ansagen“) und `2` („nur Glocke“) werden zu
  „Musik hat Vorrang“ (`mixMusic: true`, Sicherung bereinigt `2` → `true`).
- „Musik hat Vorrang“: Solange trainiert wird (Runden-/Übungstimer, geführtes Training auch zwischen den Schritten, freier
  Timer offen) erzeugt Ringzeit keinen Ton: kein Gong, kein Piepton, kein unhörbarer Dauerton, keine Freischaltung beim Tippen
  (also auch kein Audio-Baustein), keine Ansage, kein Abbrechen der Sprachausgabe (`silentNow`). Der Sprach-Knopf im Timer
  entfällt dann. Atmen und Mobility sprechen weiter.
- Stattdessen große Anzeigen (`silentFx`, auch außerhalb der Vollbildansicht): Los / Letzte Runde, Runde geschafft, Geschafft,
  „Noch 10 s“, 3 · 2 · 1 in Vorlauf und Pause, „Nächste Stufe“ im Partneraufbau, im geführten Training der nächste Abschnitt
  (z. B. „Satz 2/3“, „Pause“) und „Zeit!“ am Ende eines Übungstimers. Bei „Bewegung reduzieren“ ohne Animation, aber nie
  weggelassen. Neue Anzeige verdrängt die vorige.
- Nebenbei behoben: Die „Los!“-Einblendung trug die Klasse `go` und bekam dadurch das Aussehen des runden Start-Knopfs (klein,
  oben links abgeschnitten). Die Arten heißen jetzt `k-go`, `k-end`, `k-done`, `k-warn`, `k-count`.
- Ton-Test (nur Dev) bleibt bis zur Bestätigung auf dem Gerät und wird danach entfernt.
- Tests 364 (Musik-Test ersetzt und erweitert), Baseline unverändert; Browser-Prüfung: freier Timer mit „Musik hat Vorrang“ –
  kein AudioContext, kein Medien-Element, keine Ansage, Einblendungen 3 · 2 · 1 und „Los!“ mittig.

## Teil 74: Gesamtprüfung (03./04.12.2026)

Auf Basis Teil 72 (Stand `7f565a3`) plus Teil 73 (nicht einzeln hochgeladen, in diesem Paket enthalten). Frisch geklont,
alle Prüfungen, dazu ein Durchlauf mit der echten Sicherung und gezielt beschädigte Sicherungen.
- Ende der letzten Runde (Rundentimer ohne geführtes Training) und Ende eines Übungstimers aus der Liste: Der Schlussgong
  kam auch bei „Musik hat Vorrang“, weil der Timer schon als beendet galt. Gong und Einblendung kommen jetzt, solange der
  Timer noch läuft.
- Datenprüfung: Eine beschädigte oder veränderte Sicherung konnte Ansichten abstürzen lassen – der 6-Wochen-Block
  (`profile.block`, `blockHist`) wurde gar nicht geprüft (Heute-Seite stürzte ab), außerdem Einheiten mit Typ `null`,
  `eq: null`, Übungen mit unbekannter Art, Runden ohne Rundenart (`k`) bzw. Übungsrunden ohne gültige Übung und
  „verschoben“ ohne Zieltag. Diese Teile werden jetzt repariert oder weggelassen (und gezählt). Geprüft mit gezielt
  beschädigten Varianten der echten Sicherung (alle 1 300 Datenstellen × 6 falsche Werte, alle 41 Profilfelder × 11 falsche
  Werte) über den echten Ladeweg; 648 frisch erzeugte Einheiten (alle Sportarten, Stufen, Typen, Orte, Kind/Erwachsen)
  kommen unverändert durch. Bewusst offen: Eine Übung ganz ohne id (`{}`) lässt die Einheitenansicht weiter abstürzen – solche
  Einträge gelten seit der Sicherheitsprüfung 25.11. als ältere Form und werden nicht entfernt, weil Haken („0.0“) an der
  Position hängen. Kommt nur in von Hand veränderten Dateien vor; Laden einer kaputten Datei wird sonst sauber abgelehnt.
- Ohne Befund: HTML in allen Textfeldern einer Sicherung wird nirgends ausgeführt; die eigenen Daten der App nach einem
  ganzen Trainingsdurchlauf bestehen die Prüfung ohne Verlust; Fortsetzen nach Neuladen; Durchlauf mit der echten Sicherung
  (alle Seiten, alle Einheiten, geführtes Training mit Timern, freier Timer, Atmen, Mobility) ohne JS-Fehler.
- Tests 366 (2 neu zur Datenprüfung, Musik-Test erweitert), Baseline unverändert.

## Teil 75: „Musik hat Vorrang“ mit Gong und Countdown über der Musik (04.12.2026)

Auf Basis Teil 74 (Stand Dev `3403eff`, Prod `5b68c2f`). Entscheidender Gerätetest des Betreibers (iPhone, App vom Home-Bildschirm,
Spotify): Nach einem **frischen Start** liefen Ton-Test 1 (Sitzung „ambient“), 2 (Audio-Baustein), 5 (Piepton) und 6 (Gong aus
Web Audio) über der Musik – beide Töne hörbar, die Musik lief weiter. Erst 9 (iPhone-Stimme) hielt sie an. Die früheren
Fehlschläge kamen also daher, dass die App vorher schon einmal die Wiedergabe übernommen hatte („Unterbrechen“ stellt bei
laufendem Timer auf „auto“ und spielt den Gong als `<audio>`); das bleibt auf dem iPhone bis zum Schließen der App hängen.
- „Musik hat Vorrang“: Gong und Countdown klingen wieder – nur aus Web Audio. Die Sitzung bleibt immer „ambient“ (nie „auto“),
  es wird kein `<audio>`-Element erzeugt oder abgespielt, kein unhörbarer Dauerton. Ansagen bleiben im Training aus (die
  iPhone-Stimme hält die Musik an) und werden wie in Teil 73 groß eingeblendet (`musicFx`, vorher `silentFx`; `musicTraining`,
  vorher `silentNow`).
- Hat in diesem App-Lauf schon etwas die Wiedergabe übernommen („auto“, ein `<audio>`-Gong, die iPhone-Stimme – z. B. vorher
  „Unterbrechen“, Atmen mit Stimme, Stimmtest), sagt Ringzeit einmal beim Timerstart bzw. beim Umschalten: einmal ganz
  schließen und neu öffnen (`audioTaken`, `musicHint`).
- Hinweistext der Einstellung neu (DE/EN): Stummschalter muss aus sein; nach einem Wechsel von „Unterbrechen“ neu öffnen.
- „Unterbrechen“ unverändert.
- Browser-Prüfung: Bei „Musik hat Vorrang“ wird die Sitzung nur auf „ambient“ gestellt, ein Audio-Baustein, 17 Töne aus Web
  Audio, kein Medien-Element, keine Ansage; bei „Unterbrechen“ wie bisher „auto“ und `<audio>`-Gong.
- Ton-Test (nur Dev) bleibt bis zur Bestätigung im Training.
- Tests 366 (Musik-Test umgeschrieben), Baseline unverändert.

## Teil 76: 3 · 2 · 1 für alle Timer, Ton-Test entfernt (04.12.2026)

Auf Basis Teil 75 (Stand Dev `1126fe3`, Prod `6c1ce3d`). Betreiber-Test mit Teil 75: Im Training laufen Gong und Countdown über
Spotify, die Musik hält nicht mehr an; nur die iPhone-Stimme (Ton-Test 9) stoppt sie – bei „Musik hat Vorrang“ kommt im Training
keine Stimme. Die Lösung ist damit auf dem Gerät bestätigt.
- Die großen Zahlen 3 · 2 · 1 (seit Teil 73 nur bei „Musik hat Vorrang“) kommen jetzt bei beiden Musik-Einstellungen: am Ende
  des Vorlaufs und jeder Pause im Rundentimer und im freien Timer, und neu auch vor jedem Wechsel im Übungstimer des geführten
  Trainings (Abschnitte länger als 5 s, z. B. Bereit machen, Satz, Pause; jede Zahl einmal) – `countFx`.
- Ton-Test (nur Dev, Teil 71/72) entfernt: `SND_TESTS`, `soundTestHtml`, `soundTest`, Knopf im Profil und `data-sndtest`.
- Tests 366 (Ton-Test-Test entfernt, 1 neu für 3 · 2 · 1), Baseline unverändert.

## Teil 77: Kicker-Beweglichkeit für Leicht- und Vollkontakt (04.12.2026)

Auf Basis Teil 75 (Stand Dev `1126fe3`, Prod `6c1ce3d`); Teil 76 ist in diesem Paket enthalten. Wunsch des Betreibers: Mobility nach dem Muster von Bill
„Superfoot“ Wallace, mit denselben Zielen. Umgesetzt als eigene, feste Abfolge nach den bekannten Grundgedanken (Hüfte erst warm,
langsam dehnen und halten statt wippen, Beine aktiv heben, alle Tritte aus derselben Ausholposition, Knie nie durchstrecken) –
keine Kopie seines Programms. Fragen vorab: nur Leicht- und Vollkontakt; feste Abfolge; 3 neue Übungen erlaubt; Einsatz so,
dass die Ziele erreicht werden → Mobility-Einheit plus Kurzform in jeder Kick-Einheit.
- **Mobility-Einheit (Typ M) bei LC/FC:** Aufwärmen (Gelenkmobilisation, Beinpendel kontrolliert, Hüftkreise im Vierfüßler; mit
  Bändern vorab Band-Aktivierung) → „Ruhig dehnen“ (Frosch, Grätsche/Spagat-Dehnung, Oberschenkel hinten, Taube) → „Beine aktiv
  heben“ (aktive Beinheber, Seitliches Beinheben an der Wand, Kick-Halten) → „Ausholen und Tritte in Zeitlupe“ (Ausholposition
  halten, Ein Knie – drei Tritte in Zeitlupe, Zeitlupen-Kicks) → Atmung. Immer dieselben Übungen in derselben Reihenfolge
  (`KICK_MOB`), je Phase ein Hinweis (`kickMob.sets`), dazu ein Satz zur Idee in den Hinweisen der Einheit. Anteile 25 / 35 / 40 %
  der Zeit nach dem Aufwärmen; bei 30 Min. je Phase 2 Übungen. Haltezeiten: 60 s, sobald das leicht geht 90 s (Timer bietet
  beides). Mit Einschränkungen (Knie, Sprunggelenk) fallen Tritte und kniebelastende Dehnungen weg, sanfte Ersatzübungen
  (`KICK_MOB_ALT`) halten die Reihenfolge; eine Phase ohne passende Übung entfällt, nichts wird künstlich gestreckt.
- **Kurzform in jeder Kick-Einheit (Technik, Technik & Kondition, Sparring) bei LC/FC:** im Aufwärmen „Beinpendel kontrolliert“
  statt einer zweiten allgemeinen Aufwärmübung, im Cool-down bevorzugt Grätsche/Spagat-Dehnung, Oberschenkel hinten und
  Hüftbeuger.
- **Neue Übungen** (Katalog 123–125, mit Skizze, drei Hinweisen und typischem Fehler DE/EN, Dosis): „Ausholposition halten“,
  „Seitliches Beinheben an der Wand“, „Ein Knie – drei Tritte in Zeitlupe“. Sie erscheinen nur in dieser Abfolge (nicht in
  Zufallsauswahlen anderer Einheiten), im Boxen nie.
- Kick-Light, Boxen und Taekwondo unverändert.
- Planungslogik 6 (`PLAN_LOGIC`): geplante, noch nicht begonnene Einheiten werden beim nächsten Öffnen einmal neu gebaut, damit
  die neue Abfolge sofort erscheint; begonnene und erledigte Einheiten bleiben.
- Baseline neu geschrieben, begründet: Nur die Leichtkontakt-Profile ändern sich – Mobility zu Hause (neue Abfolge), Technik
  Halle/zu Hause und Sparring Halle (Beinpendel im Aufwärmen, Bein-Dehnungen im Cool-down). Alle anderen Profile gleich.
- Tests 367 (1 neu, 3 angepasst: Katalog 126 Einträge, Bänder in Mobility, Kickboxen-Mobility nach Disziplin).

## Teil 78: Audio-Labor (nur Dev, 04.12.2026)

Auf Basis Teil 77 (Stand Dev `df67db6`). Eigenständige Testseite `labor/audio-labor.html` (vom Betreiber geliefert, Prototyp eines
anderen Modells): prüft, ob eine **vorab aufgenommene Ansage** (4 s, MP3 in der Seite eingebettet) über Web Audio
(`decodeAudioData`, `AudioBufferSourceNode`, Sitzung „ambient“, kein `<audio>`, keine Systemstimme) über Spotify klingt, ohne die
Musik anzuhalten. Knöpfe: 1 Kontrollton, 2 Sprachpuffer, 3 Ton – Sprache – Ton. Kein Netzzugriff, keine Speicherung.
- Erreichbar unter https://dnsmaur1992.github.io/ringzeit-dev/labor/audio-labor.html (der Service Worker lädt fremde Seiten zuerst
  aus dem Netz). Ringzeit selbst ist unverändert.
- `tools/release.py` nimmt den Ordner `labor/` nicht in die stabile App mit.

## Teil 79: 3 · 2 · 1 auch in der geführten Mobility (04.12.2026)

Auf Basis Teil 78 (Stand Dev `3d579b6`, Prod `67205ae`). Betreiber: Bei der Mobility fehlte das „Pulsieren“ (die großen Zahlen
3 · 2 · 1). Die geführte Mobility (Winter Arc / „Mobility starten“, `arcMobTick`) hat einen eigenen Takt und war in Teil 76 nicht
erfasst. Jetzt: 3 · 2 · 1 vor dem Start der ersten Übung und vor jedem Wechsel eines Abschnitts länger als 5 s (Seite 1/2,
Halten …), jede Zahl einmal (`countFx`). Bei „Musik hat Vorrang“ bleibt die Stimme in der Mobility wie bisher an (sie wird
dort gezielt gestartet).
- Tests 368 (1 neu), Baseline unverändert.

## Teil 80: Ansagen über Musik mit aufgenommener Stimme (04.12.2026)

Auf Basis Teil 78 (Stand Dev `3d579b6`, Prod `67205ae`); Teil 79 ist in diesem Paket enthalten. Betreiber-Test mit dem Audio-Labor (Teil 78, App vom Home-Bildschirm,
Spotify): Kontrollton, **vorab aufgenommene Sprache als Web-Audio-Puffer** und Ton–Sprache–Ton liefen über der Musik, Spotify
spielte normal weiter. Damit sind Ansagen über Musik möglich – nur nicht mit der iPhone-Stimme. Entscheidungen des Betreibers:
kurze feste Ansagen + Kombinationen (keine Übungsnamen), freie Computerstimme, Deutsch und Englisch.
- **Stimmen:** Piper (Open Source), Deutsch „Thorsten“, Englisch „Kathleen“ – beide Datensätze CC0, frei nutzbar ohne
  Namensnennung. Erzeugt mit `tools/voice/` (Werkzeug, nicht Teil der App): `inventory.mjs` sammelt mit dem echten App-Code alles,
  was das Training sagen kann (Rundenansagen vieler Einheiten aller Sportarten, Stufen, Alter, Typen und Ausrüstung, alle Stufen
  der Partnerblöcke, freier Timer, „Noch 10 Sekunden“, jede Technik jeder Sportart mit und ohne Seite) und zerlegt es in Teile;
  `build_voice.py` spricht jeden Teil ein (MP3, 16 kHz mono) und packt sie: `voice/de.bin` + `voice/de.json` (294 Teile, ca. 1,4 MB),
  `voice/en.*` (293 Teile, ca. 1,6 MB). Die Sprachmodelle selbst kommen nicht ins Repo (Download-Links im Werkzeug).
- **App (`25-announcer.js`):** Bei „Musik hat Vorrang“ im Training geht jede Ansage (`say`) an `clipSay`: der Text wird wie beim
  Aufnehmen zerlegt (`voiceSegs`), die vorderen Teile mit Aufnahme werden nacheinander über denselben Audio-Baustein („ambient“)
  gespielt; fehlt ein Teil, endet die Ansage dort (der Rest steht auf dem Bildschirm). Nie die iPhone-Stimme, nie `<audio>`.
  Das Paket der aktuellen Sprache wird beim Start bzw. beim Umschalten auf „Musik hat Vorrang“ einmal geladen und vom Service
  Worker zwischengespeichert. Ohne Paket (offline beim ersten Mal) bleiben die Ansagen aus. Der Sprach-Knopf im Timer schaltet die
  aufgenommenen Ansagen an und aus. „Unterbrechen“ und alles außerhalb des Trainings (Atmen, Mobility, Stimmtest) unverändert.
- Hinweistext der Musik-Einstellung (DE/EN) angepasst.
- Browser-Prüfung: Rundenansage „Runde 3. Sandsack. Jab, Cross, Low Kick hinten.“ → 5 Aufnahmen nacheinander, keine Systemstimme,
  kein `<audio>`, Sitzung nur „ambient“; „Noch 10 Sekunden. Als Nächstes: …“ → nur „Noch 10 Sekunden“.
- Tests 372 (4 neu in `tests/voice.test.mjs`: Pakete, Abdeckung, Weiterleitung, Zerlegung), Baseline unverändert.

## Teil 81: Stimme prüfbar machen – Zustand und „Ansage testen“ (04.12.2026)

Auf Basis Teil 80 (Stand Dev `94f4bbb`, Prod `b9c77ec`; Repos geprüft: identisch mit der Lieferung, 372 Tests grün, Baseline
gleich). Betreiber: Auf dem iPhone kamen bei „Musik hat Vorrang“ keine Ansagen. Im Browser laufen sie (Teil 80). Fehler im
Laden oder Abspielen wurden still geschluckt – deshalb jetzt sichtbar:
- Unter „Musik bei den Rundentimern“ (nur bei „Musik hat Vorrang“) steht der Zustand der Stimme: bereit (Anzahl Bausteine),
  wird geladen, noch nicht geladen (Internet nötig) oder der Fehler mit Ursache (`load: …`, `play: …`, `ctx: …`, `no clip`).
- Knopf „Ansage testen“: weckt im Tipp den Audio-Baustein, lädt die Stimme wenn nötig und spielt „Runde 1. Jab, Cross.“ über
  dieselbe Technik wie im Training (mit Spotify im Hintergrund zu testen).
- Die Aufnahmen jetzt mit 22 050 Hz wie im erfolgreichen Audio-Labor (vorher 16 000 Hz), Größe etwa gleich.
- Tests 373 (1 neu), Baseline unverändert.

## Teil 82: Ansagen lauter (04.12.2026)

Auf Basis Teil 81 (Stand Dev `64489db`, Prod `359942f`). Betreiber: Mit Teil 81 laufen auf dem iPhone die Rundenansagen über der
Musik („Ansage testen“ gut hörbar, Stimme bereit mit 294 Bausteinen, im Training über Spotify) – Wunsch: etwas lauter.
- Alle Aufnahmen neu erzeugt (`tools/voice/build_voice.py`): tiefes Brummen unter 120 Hz weg, Sprachpräsenz um 3 kHz +4 dB, dann
  +14 dB mit Begrenzer (kein Übersteuern). Mittlere Lautstärke vorher etwa −14 dB, jetzt etwa −9,5 dB (Spitze knapp unter 0 dB) –
  deutlich lauter und über Musik klarer. Gleiche Bausteine, gleiches Format (22 050 Hz).
- Tests 373, Baseline unverändert.

## Teil 83: Zügigere Männerstimme und eine Frauenstimme (04.12.2026)

Auf Basis Teil 82 (Stand Dev `37a9273`, Prod `d6914ab`). Betreiber: Die Stimme wirkt lethargisch, sie soll wie ein Coach im Gym
klingen. Hörproben (schneller, betonter, tiefer, mehr Bass) gefielen nicht; andere freie Stimmen (Hugging Face) sind in dieser
Umgebung nicht erreichbar. Entscheidung: Thorsten zügiger (Variante B) und zusätzlich eine Frauenstimme.
- Deutsch männlich: Thorsten, zügiger gesprochen (Tempo 0,88 statt 1,08, etwas lebendigere Betonung), Lautstärke wie Teil 82.
- Deutsch weiblich (neu): Kerstin (Piper, CC0), gleiche Bausteine, gleiches Tempo – `voice/de-f.*`.
- Unter „Musik bei den Rundentimern“ (bei „Musik hat Vorrang“, Sprache Deutsch): „Stimme der Ansagen – Männlich / Weiblich“
  (`S.profile.callVoice`, in der Sicherung geprüft: nur "m"/"f"). Beim Umschalten wird die Stimme geladen und gleich die
  Probe-Ansage gespielt. Englisch: unverändert Kathleen, keine Auswahl.
- `tools/voice/build_voice.py` baut die Pakete einzeln (`de`, `de-f`, `en`) mit eigenem Tempo je Stimme.
- Tests 374 (1 neu, Paket- und Abdeckungstests um `de-f` erweitert), Baseline unverändert.

## Teil 84: Die eingebaute Stimme für alles (04.12.2026)

Auf Basis Teil 83 (Stand Dev `b7898bf`, Prod `48033ad`). Betreiber: die hochgeladenen Stimmen für alles benutzen. Entscheidungen:
Training auch bei „Unterbrechen“, nächste Übung ansagen, Atmen und Mobility; fehlt eine Aufnahme, springt die iPhone-Stimme ein
(nicht bei „Musik hat Vorrang“ – dort nur Anzeige); die iPhone-Stimmenwahl bleibt eingeklappt als Reserve.
- **Aufnahmen:** `tools/voice/inventory.mjs` sammelt jetzt auch das geführte Training (jeder Schritt mit Titel und Dosis,
  „Als Nächstes: …“, Schwerpunkt-Sätze, Vorbereitungssätze, Satz-/Pausen-Ansagen), Zahlen mit Einheiten, die geführte Mobility
  (Einleitung, jede Übung mit Dosis, jeder Abschnitt, Ende) und Atmen/Meditation (alle Sätze). Atmen und Meditation werden
  ruhig und langsam gesprochen (eigene Sprechweise je Teil, `phrases.json` = [Text, Stil]). Deutsch 1 287 Teile, Englisch 1 274;
  je Stimme etwa 7–8 MB (`voice/de.*` Thorsten, `voice/de-f.*` Kerstin, `voice/en.*` Kathleen), geladen wird nur die gewählte.
- **App:** `say()` spricht mit der eingebauten Stimme, wenn jeder Teil der Ansage aufgenommen ist, sonst mit der iPhone-Stimme
  (bei „Musik hat Vorrang“ im Training: die aufgenommenen vorderen Teile, sonst nichts). Atmen und Mobility (`rxSay`, `mobSay`)
  über `speakAny`: eingebaute Stimme, Sätze nacheinander (nicht abgeschnitten), sonst iPhone-Stimme. Pause/Stopp beenden auch die
  Aufnahmen. Die Stimme wird beim Start geladen (immer, nicht nur bei „Musik hat Vorrang“). Dekodierte Bausteine höchstens 160
  im Speicher (älteste gehen).
- **Profil:** „Stimme der Ansagen“ (eingebaute Stimme: Männlich/Weiblich bei Deutsch, Zustand, „Ansage testen“) steht jetzt
  immer und zuerst; darunter eingeklappt „iPhone-Stimme (Reserve)“ (spricht nur, wo keine Aufnahme da ist). Doppelte iPhone-Stimmen
  (gleicher Name und gleiche Qualität) erscheinen einmal.
- Tests 376 (2 neu, 2 angepasst), Baseline unverändert.

## Teil 85: Ziel bei Eigengewicht folgt dir, Ringwaage-Hinweis nicht im Training (06.12.2026)

Auf Basis Teil 84 (Stand Dev `4460600`, Prod `99b0c53`). Betreiber-Foto aus dem laufenden Krafttraining: Ausfallschritte
„2 × 8–10 Wdh. pro Bein“, Ziel 8, obwohl letztes Mal 15 · 15. Ursachen: (1) an Tagen ohne Steigerung (Entlastung, Erholung,
Vorbereitung, Ramadan, Form, harte Woche – `progressionEligible` falsch) bekam keine Übung ein Ziel, es galt der feste Bereich
2× 8–10; (2) sonst zählten nur frühere Einheiten mit genau demselben Bereich (eine Leistung im Zirkel oder ohne Ziel nie),
(3) eine Steigerung brauchte zwei Einheiten und (4) das Ziel endete am oberen Rand des Bereichs. Entscheidungen des Betreibers:
bei Eigengewichtsübungen auch mehr als der Bereich, eine Einheit reicht.
- **Eigengewicht (ohne kg, nicht gehalten):** `lastBwPerf` nimmt die letzte vollständige eigene Leistung derselben Übung, egal
  wie sie verordnet war (anderer Bereich, Zirkel, ohne Ziel; 12 Wochen, alle Sätze eingetragen, Anstrengung eingetragen, nicht
  Verein); je Satz zählt das schwächere Bein, über die Sätze der schwächste. War die Anstrengung nicht über dem Ziel, folgt das
  Ziel sofort („Letztes Mal mehr geschafft: Ziel angepasst.“), auch über den Bereich (bis 60); die Welle senkt es dann nicht.
- **Tage ohne Steigerung:** Eigengewichtsübungen behalten den Stand vom letzten Mal („Heute ohne Steigerung: dein Stand vom
  letzten Mal.“), keine Welle, kein Gewicht; die Entlastung kommt weiter über weniger Sätze. Ohne passende Leistung (oder nach
  einer zu harten Einheit) bleibt es beim festen Bereich wie bisher.
- **Mit Gewicht:** unverändert (Bereich als Grenze, Gewicht steigt).
- **Ringwaage-Hinweis:** „Mit Ringwaage abgleichen?“ lag über dem Timer. Er erscheint nicht mehr während geführtem Training,
  Rundentimer, freiem Timer, Atmen, Mobility, Fokus und Inbetriebnahme; ein schon sichtbarer verschwindet beim Start
  (`rwBusy`, `rwBarCheck` in `render`, `renderRelax`, `renderArc`, `renderFt`).
- `PLAN_LOGIC` 7: noch nicht begonnene geplante Einheiten werden einmal neu gebaut, damit die Ziele gelten.
- Tests 378 (2 neu; „legacy history“ angepasst: die Entlastungseinheit hat jetzt Eigengewichts-Ziele „keep“ statt keine – so
  gewollt, keine Steigerung, kein Gewicht). Baseline unverändert.

## Teil 86: Geplante Einheiten lernen aus dem letzten Training; Testseite entfernt (07.12.2026)

Auf Basis Teil 85 (Stand Dev `72b2386`, Prod `a955b3e`). Betreiber: Teil 84 (Stimme für alles) auf dem Handy bestätigt –
„die Stimme klappt super“; die in Teil 85 gefundene Lücke schließen; `labor/` entfernen.
- **Lücke:** Ziele wurden nur beim Anlegen einer Einheit berechnet. Eine schon angelegte Einheit (z. B. vorher angesehen)
  kannte das danach gespeicherte Training nicht und zeigte das alte Ziel.
- **Jetzt:** `retargetOpen` rechnet nach jeder Änderung am Verlauf (`changeLog`: Training speichern, Vereins-/Lauf-Eintrag,
  Eintrag löschen) und beim Start der App die Kraftziele aller noch nicht begonnenen Einheiten ab heute neu – mit derselben
  Logik wie beim Anlegen (Tage ohne Steigerung: nur Eigengewicht „Stand halten“). Übungen, Sätze, Reihenfolge und Hinweise
  bleiben. Begonnene, erledigte und fortsetzbare Einheiten sowie das offene Training bleiben, wie sie gezeigt wurden. Kommt
  dadurch neu eine Steigerung dazu, gilt die Ein-Hebel-Regel (Satzpause 60 s). Ein beschädigter Eintrag wird übersprungen.
- **Entfernt:** `labor/audio-labor.html` (Testseite aus Teil 78). Der Knopf „Ansage testen“ in der App bleibt.
  `tools/release.py` überspringt `labor/` weiter (schadet nicht).
- Tests 379 (1 neu), Baseline unverändert.

## Teil 87: Taktik nach Benny Urquidez – Finten, Ring abschneiden, Lesen, Zielschießen (08.12.2026)

Auf Basis Teil 86 (Stand Dev `714cb38`, Prod `f6c915b`). Betreiber: Buch „Benny Urquidez – Training and Fighting Skills“
(1981) gelesen, „Tu alles, was notwendig ist, um das Training zu optimieren“. Übernommen in eigenen Worten und nach heutigen
Regeln (WAKO/DBV/WT/ITF), ohne Text oder Bilder des Buchs:
- **Taktische Schwerpunkte** (Kickboxen und Boxen, `TACTIC`): `feint` „Finte, dann die Kombination“ (ab Stufe 1) und
  `cutRing` „Den Weg abschneiden, dann treffen“ (ab Beginn). `focusSpec` → `pre`; `flowCombo` setzt „Finte“ bzw. „Weg
  abschneiden“ (neue Begriffe `feint`, `cut` in `TECH`, keine Schläge, keine Seite) vor jede Kombination. `flowOk`, `actN` und
  `comboFits` sehen die Kombination ohne sie (`noPre`); `withPre` gibt übernommenen Kombinationen (Wiederholung in Einheit und
  Woche, Partnerblöcke) die Aktion dieser Einheit und nimmt eine fremde weg. Satz zum Schwerpunkt, Titel, Kraftliste,
  eigene Vorbereitung (`08d-prep.js`: Finten im Stand bzw. Seitschritte, dann mit der Kombination; Boxen ohne Kick).
- **Sparringsaufgaben** (Kickboxen `TASKS`, Boxen `BOX_TASKS`): Finten & Täuschen, Ring abschneiden, Lesen dann treffen
  (Stufe 1), Zielschießen, Distanz lesen (Stufe 1) – jeweils Partner- und Solo-Fassung; Finten und Zielschießen ohne Kraft
  (`light`, auch Tapering/Erholung/Prüfung).
- **Abwehr Schulterrolle** gegen den Cross ab Fortgeschritten (`DEFS.roll`, `COUNTER_ATT.cross`, `ANSWER.roll` = Cross/Jab,
  Boxen `BOX_COUNTER` roll → Jab, Cross); nie für Kinder.
- **Partner als Ecke:** Hinweis in jeder Partnersparring-Einheit (Kickboxen, Boxen, Taekwondo je mit eigenem Beispiel).
- **Ratgeber:** Artikel „Taktik: lesen, testen, treffen“ (8 Abschnitte, alle Sportarten, ohne sportartfremde Techniken);
  13 neue Tipps (u. a. Finte als Test, nie nur blocken, Körper zuerst, Weg abschneiden, Sparringspartner mischen, Papier-Kick,
  keine Gewichte an Knöcheln, Laufen wie kämpfen) und ein Wissenshappen („The Jet“).
- **Bewusst nicht übernommen:** Abhärtung ohne Schoner, Nackenbrücke auf dem Kopf, Kopfstoß, Gelenk-/Augen-/Kehlentechniken,
  Einschüchterungs-Tricks, die Ernährungs- und Laufregeln des Buchs (zwei Mahlzeiten, warmes Trinken, B15, „Sprints reißen
  die Lunge auf“, 1 Meile je Runde).
- **Stimme:** `inventory.mjs` nimmt Seitenansagen nur noch für Techniken mit Seite und jede Abwehr mit Namen; frühere Teile
  bleiben erhalten (Vereinigung); alle drei Stimmen neu gebaut.
- Tests 382 (3 neu; angepasst: Artikelzahl 11, Schwerpunktlisten, leichte Boxaufgaben, Längenmessung ohne Vorab-Aktion,
  Wiederholung ohne die breiten Schwerpunkte, der seltene Drehkick-Hinweis wird in bis zu 120 statt 40 Einheiten gesucht –
  er hängt von der Zufallsfolge ab, Seed 7 fand ihn mit dem größeren Schwerpunktpool in 40 nicht). **Baseline neu geschrieben:** der größere Schwerpunkt- und Aufgabenpool
  verschiebt die Zufallsfolge (18 von 216 Einheiten mit anderem Schwerpunkt, z. B. Frontkick-Eröffnung → Federn & Antritt,
  daraus andere Blöcke; andere Kombinationen und Aufgaben), dazu der neue Hinweis „Partner als Ecke“ in den Partnersparring-
  Einheiten. Keine Regel für bestehende Schwerpunkte geändert.

## Teil 88: Kicken nach Bill Wallace, Abwehr nach Benny Urquidez (08.12.2026)

Auf Basis Teil 87 (Stand Dev `bc3e6f6`, Prod `e9d337a`). Betreiber: „alles, um besser zu werden“ – aber keine Spiele;
dazu das Buch „Bill Wallace – Dynamic Stretching and Kicking“ (1982). In eigenen Worten, nach heutigen Regeln:
- **Schwerpunkt `kickFake`** „Kick antäuschen, dann der echte“ (Kickboxen, ab Stufe 1): neue Vorab-Aktion `fakek`
  („Kick antäuschen“, über `PRE` wie Finte/Weg abschneiden aus Teil 87, zählt nicht zur Länge), `focusSpec` verlangt danach
  einen echten Kick; Satz, Titel, Kraftliste (Knie heben, Standbein, Rumpf), eigene Vorbereitung.
- **Abwehren** (`DEFS`, `COUNTER_ATT`, `ANSWER`, `followOk`): `jam` „Kick mit dem Knie stoppen“ gegen Front-, Side- und
  Rundkick (Stufe 2; nicht bei Knie-/Sprunggelenk-Einschränkung, nie Kinder), `lean` „Zurücklehnen“ gegen Jab/Cross
  (Stufe 2; Antwort Side-/Frontkick, im Boxen der Cross), `angle` „Schräg ausweichen (V-Schritt)“ gegen Jab/Cross (Stufe 1).
  Boxen: `BOX_COUNTER` V-Schritt gegen den Jab (Stufe 1), Zurücklehnen gegen den Cross (Stufe 2).
- **Sparringsaufgaben:** Kickboxen `kfake` (Stufe 1), `condition` „Gegner lenken“ (Stufe 1), `range` „Distanz halten“
  (ohne Kraft), `jamcounter` „Kick stoppen & kontern“ (Stufe 2, nur Partner, `risky`); Boxen `bx_condition`, `bx_range`.
- **Ratgeber:** Artikel „Kicken wie Superfoot“ (nur Kickboxen; eine Ausholbewegung für drei Kicks, Knie oben, schnappen
  statt durchdrücken – die Hüfte dreht trotzdem voll mit –, räumen/stellen/treffen, lesen und lenken, täuschen, Distanz
  statt Block, Abwehr mit dem Bein, so übst du); 10 neue Tipps, ein Wissenshappen (Wallace ungeschlagen, ~100 km/h).
- **Bewusst nicht übernommen:** Partner-Dehnungen mit Druck (Wand/Partner drückt das Bein), Nacken-Brücken, Sparring auf
  einem Bein, Spiele aus dem Urquidez-Buch (Betreiber: keine Spiele), Würfe/Kopfstoß. Die Einbein-Kickroutine und die
  Ausholposition gibt es schon in der Kicker-Beweglichkeit (Teil 77).
- **Korrektur zu Teil 87:** `lcShort` (Light Contact, höchstens 7 Teile) und `fill2` kürzten bzw. ergänzten mit der
  Vorab-Aktion an Stelle 0 die falsche Stelle – eine sehr lange Light-Contact-Kombination mit Finte/Weg abschneiden konnte
  so ohne ihren Eröffner beginnen (gefunden mit weiteren Zufallsstartwerten). Jetzt ohne die Vorab-Aktion gerechnet.
- Stimme: neue Teile (Vorab-Aktion, Abwehren, Aufgaben, Vorbereitung), alle drei Stimmen neu gebaut; Grenze im Test für
  ein Stimmpaket 9 → 10 MB (Englisch jetzt 9,0 MB; geladen wird nur die gewählte Stimme).
- Tests 384 (2 neu; angepasst: Artikelzahl 12, Schwerpunktliste Kickboxen, leichte Boxaufgaben, Längenmessung auch ohne
  „Kick antäuschen“, Federn-&-Antritt-Wechsel mit Einheitentyp – ohne ihn sah die Auswahl keinen Verlauf und zog rein
  zufällig). **Baseline neu geschrieben:** größerer Schwerpunkt-, Aufgaben- und Abwehrpool verschiebt die
  Zufallsfolge (18 von 216 Einheiten mit anderem Schwerpunkt – nur zwischen Federn & Antritt, Abwehr und Beinarbeit –,
  andere Aufgaben in 22 und andere Gegenaktionen in 28 Einheiten); keine Regel für bestehende Inhalte geändert.

## Teil 89: Flüssige Bewegung in den Übungsbildern, Kombinationen als Animation (08.12.2026)

Auf Basis Teil 88 (noch nicht hochgeladen – dieses Paket enthält Teil 88 mit). Betreiber: Animationen überarbeiten und
Kombinationen animieren; Entscheidungen: echte flüssige Bewegung, Kombination beim Antippen, zuerst Kickboxen und Boxen,
Zeitlupe mit Technikname.
- **Übungsbilder** (`19-sketches.js`, neu `19b-motion.js`): statt zwei Standbilder zu überblenden bewegen sich die Gelenke
  weich von Pose a nach b und zurück (halten – bewegen – halten – zurück, 2,8 s bzw. 8 s bei langsamen Übungen); Geräte
  wandern mit, wenn beide Posen dieselben haben. Eine Schleife (`requestAnimationFrame`, etwa 30 Bilder/s) zeichnet nur, was
  auf dem Bildschirm ist, und steht still, wenn nichts da ist; pausierte Mobility hält das Bild an. Die beiden Standbilder
  bleiben als Bild ohne Bewegung (reduzierte Bewegung, erstes Zeichnen).
- **Kombinationen:** Antippen einer Kombination (Einheit, geführtes Training, eigene Kombinationen und – Betreiber-Frage – auch im
  Vollbild-Timer: das Blatt liegt über dem Timer, die Runde läuft weiter; nicht Taekwondo) öffnet sie als Animation: Figur mit Handschuhen in Kampfstellung (Seitenansicht, Auslage links vorn –
  hell = hinten, grau = vorne), Technik für Technik in Zeitlupe, die aktuelle Technik unten benannt (mit V/H) und in den
  Chips markiert, in Schleife. Posen für alle Techniken aus `TECH` (Schläge, Körperschläge, alle Tritte inkl. gedrehter und
  gesprungener, Knie, Feger, Abwehr/Schritt, Finte, Weg abschneiden, Kick antäuschen); bei reduzierter Bewegung Schritt für
  Schritt ohne Übergang.
- Tests 385 (1 neu).

## Teil 90: Mehr Übungen, mehr Technikhinweise (08.12.2026)

Betreiber: Trainingsinhalte nur ergänzen, damit das Training umfangreicher und inhaltlich hochwertiger wird. Bestehende
Übungen, Regeln und Texte bleiben unverändert – nur angehängt.
- **20 neue Übungen** (`ids.js` 126–145, `exercises.js`, je mit Bild, drei Technikhinweisen und typischem Fehler,
  Dosierung): Kraft – Seitstütz (Halten, je Seite), Bird Dog, Nordic Hamstring Curls (ab Stufe 1, 3–6 langsame Wdh.),
  einbeiniges Kreuzheben (pro Bein), Außenrotation mit Band (12–15), Farmer's Walk (Kurzhantel/Kettlebell, Sekunden),
  Pike-Liegestütze (ab Stufe 1), Fußheben an der Wand (Tibialis, 15–20), Rückenstrecker in Bauchlage; Kondition –
  Pendelläufe 5-10-5 (Halle/draußen, nicht im Studio), Kniehebelauf; Aufwärmen – Hampelmann, Raupe; Mobility –
  Handgelenke mobilisieren, Adduktoren-Schaukel; Cool-down – Waden, Gesäß (Figur 4), Kindhaltung, Oberschenkel vorn,
  Unterarme (Zeitvorgaben in `prescription.js`, damit Timer und Text gleich sind). Einschränkungen über die
  Vermeiden-Codes (z. B. Knie: keine Nordics, Kindhaltung, Oberschenkel vorn, Adduktoren-Schaukel).
- **Technikhinweise für alle** Aufwärm-, Konditions-, Mobility- und Cool-down-Übungen, die bisher nur die Kurzbeschreibung
  hatten (33 Übungen), Bilder für Beinarbeit-Drill, Schattenboxen locker und Steppen (`20b-exercises-plus.js`).
- **Sportbezug:** Die Vorzugslisten je Sportart (`SPORT_FOCUS`) bekommen passende neue Übungen (Boxen: Außenrotation,
  Farmer's Walk, Handgelenke; WT: Nordics, einbeiniges Kreuzheben, Tibialis, Pendelläufe, Adduktoren-Schaukel; ITF:
  einbeiniges Kreuzheben, Seitstütz, Adduktoren-Schaukel) – bevorzugt, nie ausschließlich. Keine der neuen Übungen ist eine
  Kick-Übung, also gibt es alle auch im Boxen.
- Stimmpakete um die neuen Namen und Mengen ergänzt.
- Tests 386 (1 neu; angepasst: Zahl der IDs 146; ITF-Hand-Anteil mit 120 statt 40 Einheiten und Untergrenze 0,18 statt 0,2 – über 8 × 200
  Einheiten liegt der Anteil vorher wie nachher bei 0,22, einzelne Läufe streuen 0,20–0,23, die Grenze 0,2 riss zufällig; „Grundlagen festigen“ mit anderem
  festen Startwert – über 25 Startwerte verfehlte die Prüfung vorher wie nachher 9-mal, der neue hält in beiden Ständen).
  **Baseline neu geschrieben:** die größeren Auswahllisten verschieben die Zufallsfolge – in 194 von 216 Einheiten kommt
  mindestens eine neue Übung vor, andere Übungen in 202, dadurch anderer Schwerpunkt in 74, andere Runden in 75 und der
  zufällige kurze Sprungblock in 8 Einheiten anders; keine Regel für bestehende Inhalte geändert.

## Teil 91: Stoppuhr für Halteübungen, ITF-Enzyklopädie (08.12.2026)

Betreiber: Halteübungen mit Stoppuhr (reine Stoppuhr, jeder Satz zählt weiter bis zum Antippen, großer Knopf, nur
Kraft-Halteübungen); ITF-Inhalte aus General Choi, *Condensed Encyclopedia of Taekwon-Do* (1999) – Tul-Wissen, Theorie
der Kraft, Stellungen & Grundübungen, Schrittkampf, fehlende Fachbegriffe, ITF-Animationen, Grundsätze; Tul als Runde in
der Technikeinheit. Alles in eigenen Worten, keine Texte oder Bilder aus dem Buch.
- **Stoppuhr** (`15-player.js`): Kraft-Halteübungen (Plank, Seitstütz, Hollow Hold, Dead Hang, Copenhagen, Kick-Halten,
  Farmer's Walk, Schulter-Taps) zählen im Player und im Satz-Timer von 0 hoch; das Ziel steht dabei („Satz 1/3 · Ziel
  0:30“), am Ziel ein Doppelgong, dann zählt die Uhr weiter, bis „Stopp · Zeit eintragen“ gedrückt wird – eingetragen
  werden die wirklich gehaltenen Sekunden (zwei Seiten: die schwächere zählt). Obergrenze 3 × Ziel (2–5 Min.), dann
  wird die Obergrenze eingetragen. Seitenwechsel und Satzpausen bleiben Countdown; Nacken-Isometrie bleibt fester
  Countdown (nie bis an die Grenze), Mobility und Cool-down unverändert. Die Steigerung arbeitet damit mit echten Werten.
- **ITF-Begriffe** (`itf.js`): Naeryo Chagi, Bandal Chagi, Dung Joomuk Yop Taerigi, Mikulgi, Dolgi (D4 erweitert).
- **Tul** (`itf-tul.js`): Chon-Ji bis Choong-Moo mit Bewegungszahl, Bereitschaftsstellung, Bedeutung, typischen Techniken
  und drei Schwerpunkten. In ITF-Technikeinheiten (Rundenform) ersetzt eine Tul-Runde die letzte Beinarbeits-/Schatten-
  runde – im Wechsel das Tul des eigenen Gurts und der nächsten Prüfung (ohne Gurt: zwei Tul nach Technikstufe); Runden
  und Minuten bleiben gleich. Die Gurt-Übersicht zeigt das Tul der Prüfung im Kurzporträt.
- **Grundübungen**: Saju Jirugi, Saju Makgi und ein Stellungs-Drill als neue Aufwärmübungen (`ids.js` 146–148, Bild,
  Hinweise) – nur in ITF-Einheiten und höchstens eine pro Aufwärmen.
- **Schrittkampf**: neue Aufgaben Sambo Matsogi allein und Ban Jayu Matsogi (ab 5. Kup), Regeln im Artikel.
- **Theorie der Kraft**: jede ITF-Technikeinheit bekommt einen Coaching-Hinweis des Tages (Reaktionskraft, Konzentration,
  Gleichgewicht, Atmung, Masse, Geschwindigkeit im Wechsel); 10 neue ITF-Tipps (Kraft, Grundsätze).
- **Wissen**: fünf ITF-Artikel – Tul verstehen, Theorie der Kraft, Die fünf Grundsätze, Stellungen & Grundübungen,
  Matsogi vom Drei-Schritt zum freien Kampf.
- **Animation**: ITF-Kombinationen antippen → Zeitlupe wie bei Kickboxen/Boxen, eigene Bilder für Sicheltritt,
  Faustrücken und die Schritte, in Taekwondo ohne Handschuhe. WT noch ohne Animation.
- Tests 388 (2 neu; angepasst: Zahl der IDs 149; vier Timer-Tests auf Stoppuhr umgestellt – Ziel trägt nichts mehr ein,
  „Stopp“ trägt die gehaltene Zeit ein, keine „Noch 10 Sekunden“ in der Halteübung; ITF-Namenstest: Axttritt heißt jetzt
  Naeryo Chagi, der Schiebetritt prüft weiter „nichts erfunden“). Baseline unverändert.

## Teil 92: Stoppuhr für Dehnungen, Tul nur allein, WT-Animationen (08.12.2026)

Betreiber: alle drei offenen Themen; Dehnungen „Gong, weiter per Tippen“, Tul-Runden nur wenn allein, WT wie ITF.
- **Dehnungen als Stoppuhr** (`15-player.js`, `34e-arc.js`): Halte-Dehnungen im Cool-down und in der Mobility (Vorgabe
  „hold“ in `prescription.js`, ohne Atmung und lockeres Auslaufen) zählen im Player, im Timer der Liste und in der
  10-Minuten-Routine von 0 hoch, mit dem Ziel daneben („Seite 1/2 · Ziel 0:45“). Am Ziel ein Doppelgong, weiter mit
  „Weiter“; eingetragen wird nichts. Seitenwechsel bleibt Countdown, Grenze 3 × Ziel (2–5 Min.). Die gesprochenen
  Ansagen bleiben gleich (das Ziel steht nur auf dem Bildschirm).
- **Tul nur allein** (`08-plan.js`): Mit Partner keine Tul-Runde, auch nicht in Einheiten mit Runden.
- **WT-Animationen** (`19b-motion.js`): WT-Kombinationen antippen → Zeitlupe wie bei ITF, ohne Handschuhe; eine Serie
  läuft Teil für Teil ohne Absetzen.
- Tests 389 (1 neu; angepasst: Cool-down-Halten, 10-Minuten-Routine (zwei Tests) und Teil-91-Test auf Stoppuhr bei
  Dehnungen – „Weiter“ statt Ablauf; WT-Kombis haben jetzt eine Animation). Baseline und Stimmpakete unverändert.

## Teil 93: Animations-Fehler, Taegeuk-Formen, Prüfungswochen Taekwondo, Haltezeiten (08.12.2026)

Betreiber: „alles“ (WT-Formen, Prüfungsvorbereitung, Halte-Verlauf) und der gemeldete Fehler „bei WT keine Animationen
unter Technik“, „bei Boxen und Kickboxen fehlt das komplett“. Annahme (Frage nicht beantwortet): Prüfungswochen 4 Wochen,
Umfang „deutlich“.
- **Fehler behoben** (`19b-motion.js`, `08-plan.js`, `13-training-flow.js`): Ob eine Kombination animiert wird, hing vom
  Hauptsport im Profil ab – eine Kickbox- oder Box-Einheit bei Taekwondo als Hauptsport (und umgekehrt) hatte keine
  Animation. Jetzt entscheiden die Techniken (die Schlüssel der Sportarten überschneiden sich nicht); die Einheit geht als
  `data-cbu` mit, Namen und Seiten im Blatt folgen ihr. Ausweich- und Konterrunden (Partner mit Gegenaktion) lassen sich
  jetzt auch antippen – gezeigt wird die eigene Kombination.
- **Taegeuk** (`wt-forms.js`, `20d-wt-plus.js`): die acht Formen mit Trigramm, Idee, typischen Techniken und drei
  Schwerpunkten (keine Bewegungszahlen – die Zählweisen unterscheiden sich). WT-Technikeinheiten allein bekommen eine
  Formen-Runde wie ITF (eigene oder nächste Prüfungsform); Kurzporträt auf der Gurt-Seite, Artikel „Poomsae verstehen“.
  Die Formenrunde ersetzt zuerst eine Schattenrunde und nie die Runden des Schwerpunkts.
- **Prüfungswochen Taekwondo** (4 Wochen vor einer geplanten Prüfung, `08-plan.js`): allein zweimal die Prüfungsform;
  mit Partner die Partnerformen der Prüfung zuerst (ITF Sambo/Ibo/Ilbo/Jayu/Hosinsul, WT Step-Sparring/Pratze/Situation –
  auch wenn der Grad sie sonst erst später freigibt); Hinweise auf Theorie und Bruchtest, wenn die Prüfung sie hat.
  Nebenbei: Das Kickbox-Gürtelprogramm erschien vor einer Taekwondo-Prüfung in Taekwondo-Einheiten – nur noch Kickboxen.
- **Haltezeiten im Verlauf** (`15c-progress.js`): pro Halteübung der beste Satz je Einheit (seit der Stoppuhr die
  echte Zeit), erst → zuletzt mit Prozent und kleinen Balken der letzten 8 Einheiten; Nacken-Isometrie ausgenommen.
  Die Halteübungen stehen damit nicht mehr doppelt unter „Kraft“ (dort nur noch Wiederholungen und Gewichte).
- Stimmpakete: die acht Taegeuk-Namen.
- Tests 390 (1 neu, keine bestehenden geändert). Baseline unverändert.

## Teil 94: Kraftwerte mit Balken im Verlauf (08.12.2026)

Betreiber: Gewichte und Wiederholungen im Verlauf mit kleinen Balken wie die Haltezeiten.
- `15c-progress.js`: Unter „Kraft“ bekommt jede Übung die Balken der letzten 8 Einheiten (mit Gewicht das geschätzte
  Maximum des besten Satzes, ohne Gewicht die meisten Wiederholungen; Wert beim Antippen/Überfahren). Die Balken stehen
  bei Kraft und Haltezeiten unter dem Namen, damit lange Namen nicht in die Balken laufen.
- Tests 391 (1 neu; im Teil-93-Test zählen die Balken nur noch im Teil Haltezeiten, weil Kraft jetzt auch welche hat).
  Baseline und Stimmpakete unverändert.

## Teil 95: Durchsicht der ganzen App (08.12.2026)

Betreiber: „gehe nochmal die ganze App durch und optimiere wo möglich“ – Fehler & Ungereimtheiten, Bedienung & Optik,
Tempo & Größe, Trainingsinhalte; direkt beheben; gespeicherte Daten bleiben kompatibel. Geprüft am Handy-Format (390 px
und 375 × 667 px), Deutsch/Englisch, alle vier Sportarten/Stile, alle Seiten, Einheiten und der Trainingsmodus.
- **Fehler:** WT-Formenrunden hießen „Tul“ – jetzt „Poomsae“ (`sparModeLbl`, `13-training-flow.js`, `37-training-mode.js`).
  Knie-/Sprunggelenkbeschwerden: „Schienbein am Sandsack“ und „Fußballen am Sack“ (`risky`) entfallen in der Abhärtung,
  auch in Taekwondo (`08-plan.js`); Formen mit Sprüngen bekommen den Hinweis „Sprünge nur andeuten, Stellungen etwas
  höher“ (`taskDesc`). „Die Techniken einzeln“ nennt jede Technik nur einmal (`08d-prep.js`). K.-o.-Hinweis: „laut
  WAKO-Regelwerk“ nur noch bei Kickboxen, sonst neutral mit Verweis auf den Verband (`koHint` als Funktion); Tour und
  Erste Hilfe ohne WAKO-Bezug. Federzeit unter einer Minute in Sekunden. Gewichtsklassenfeld mit „kg“.
- **Bedienung & Optik:** Trainingsmodus: Kombination direkt unter dem Titel, Beschreibung danach; auf kleinen Handys
  (bis 740 px Höhe) kleinerer Ring und Schrift. Fitnesstest-Grafik: seitliche Beschriftungen neben der Grafik.
  „Sandsack, Partner oder Gruppe“ zweispaltig (kein „Sandsac/k“), Silbentrennung in Auswahlknöpfen; Tritt-Serien brechen
  nur als Ganzes um; Blockköpfe („2 min“) ohne Umbruch; DE/EN-Umschalter 30 × 38 px; „iPhone-Stimme (Reserve)“
  eingerückt; „Wenig Zeit“-Text als Angebot formuliert.
- **Tempo:** Ladebildschirm beim Start 2 s statt 3,5 s, beim Erstellen einer Einheit 2,5 s statt 3,8 s (Antippen
  schließt wie bisher). Start und Seitenaufbau gemessen (Desktop ca. 90 ms bis DOMContentLoaded, Ansichten < 10 ms);
  die Datei ist bereits verkleinert, kein gefahrloser Ballast.
- **Trainingsinhalte:** je Sportart und Einheitstyp 12 Einheiten erzeugt – keine Mischtexte DE/EN, keine
  „undefined“; die festen Grundübungen der Kraft-Einheiten sind gewollt (vergleichbare Kraftwerte).
- Tests 392 (1 neu). **Baseline neu aufgezeichnet (begründet):** 38 Abweichungen – 37 × Text „Die Techniken einzeln“
  (doppelte Techniken nur noch einmal genannt, keine Planänderung) und im Profil mit Knie-Einschränkung die Abhärtung
  „Schienbein am Sandsack“ → „Rumpf an den Sack“ (kein Aufprall mit dem Schienbein bei Kniebeschwerden).
  Stimmpakete unverändert. Dev 202612081544, Prod 202612090721.

## Teil 96: Seitstütz und Copenhagen Plank je Seite (09.12.2026)

Betreiber (Bild aus dem Trainingsmodus): Seitstütz „30–45 s je Seite“ lief nur einmal, dann kam die nächste Übung.
Entscheidungen: links und rechts einzeln eintragen, 10 s Seitenwechsel.
- **Fehler:** Im Trainingsmodus (▶ „startet alle Sätze“) bekamen nur einbeinige Halteübungen zwei Seiten. Jetzt auch
  Seitstütz und Copenhagen Plank (`SIDE_HOLD`, `lrEx`, `changeSec` in `33-dose.js`): links (Stoppuhr) → 10 s
  Seitenwechsel → rechts (Stoppuhr) → Pause/nächster Satz. Einträge `rL`/`rR`, maßgeblich die schwächere Seite (`r`,
  `legSync`); der Satz ist erst mit beiden Seiten erledigt. Planansicht-Timer ebenfalls 10 s und links/rechts. Hinweis
  „links halten, Seitenwechsel, rechts halten …“. Einbeinige Halteübungen behalten 5 s.
- **Nebenbefund:** Zwischen Abhärtungssätzen (Faust im Handschuh, Bauch, Faust-Stütz, Fingerspitzen …) stand
  „Seitenwechsel“ – jetzt „Pause“; Nacken-Richtungen „Positionswechsel“ (`prescription.js`, `rxLabel`).
- Geprüft: alle „je Seite“-Übungen mit Timer. Übrige hatten schon zwei Seiten; Mobility/Aufwärmen mit „8 je Seite ·
  ca. 4 Min.“ laufen bewusst als Gesamtzeit (Seitenwechsel nach Wiederholungszahl).
- Tests 393 (1 neu; Teil-91-Test auf 10 s und links/rechts angepasst). **Baseline begründet geändert:** Copenhagen Plank
  in 10 Profilen 5 s länger (65 → 70 s bzw. 95 → 100 s) – der Seitenwechsel dauert 10 statt 5 s. Stimmpakete
  unverändert. Dev 202612090931, Prod 202612090944.

## Teil 97: Links/Rechts im Planansicht-Timer, Richtungspfeile, Ausrüstung anschaffen (09.12.2026)

Betreiber: Punkt 4 der offenen Liste; Richtung bei Dehn- und Halteübungen ohne Animation; Ratgeber zur Anschaffung je
Sportart mit Priorität.
- **Planansicht-Timer** (`15-player.js`): einbeinige Halteübungen und Seitstütz „Links · Seitenwechsel · Rechts“ statt
  „Bein 1/2 · Bein 2/2“ bzw. „Seite 1/2“.
- **Richtungspfeile** (`20e-sketch-dirs.js`, `arrows` in `19-sketches.js`): alle 15 Skizzen ohne Bewegung (Dehnungen
  im Cool-down, tiefe Hocke, Unterarmstütz, Hollow Hold, Dead Hang, Seitstütz, Copenhagen Plank, Faust-Stütz) zeigen
  einen goldenen Pfeil – Dehnrichtung bzw. worauf man beim Halten drückt. Die Nacken-Isometrie hatte schon Pfeile.
- **Ratgeber „Ausrüstung anschaffen“** (`34h-gear-buy.js`): je Sportart/Stil drei Prioritäten (1 Schutz/Verein,
  2 größter Nutzen zuhause, 3 später), mit Nutzen und Verweis, wie Ringzeit das Gerät einplant; Pflicht im Wettkampf nur
  mit Verweis auf Regelwerk und Ausschreibung, keine Marken/Preise. Steht vor dem Energie-Thema.
- Nebenbei: Erste-Hilfe-Text bei Taekwondo nach der Teil-95-Umformulierung wieder „danach ist eine Pause nötig“.
- Tests 394 (1 neu; drei alte Tests auf Links/Rechts bzw. den neuen Artikel in der Reihenfolge angepasst). Baseline und
  Stimmpakete unverändert. Dev 202612091034, Prod 202612091046 (unabhängig geprüft: Dev `11a0020`, Prod `b683c3e`).

## Teil 98: Auftrag „Qualitätsprüfung ab Teil 98“ – Doku, Datenvalidierung (09.12.2026)

Auftrag des Betreibers (Abschnitte 2 und 10, Priorität 1). Ausgangsstand frisch geklont: Dev `11a0020`, Prod `b683c3e`.
- **Dokumentation:** Teil 95–98 hier nachgetragen; `release.md` (Tabelle bis Teil 98), README (Funktionen, Prüfbefehle,
  Stand), `trainingslogik.md` (Seiten, Einschränkungen, nicht verfügbare Einträge). Zählung am Stand Teil 98:
  **395 automatisierte Tests** (`node --test tests/*.test.mjs`: `training` 354, `core` 28, `voice` 8,
  `session-progression` 4, `release-cache` 1; die Zahlen in früheren Teilen meinen dieselbe Summe), dazu Kickbox-Vergleich (24 Profilläufe × 9 Einheiten + 2
  Abläufe), Gesamtprüfung 13, Browserprüfung 13, Isolation 12. **149 Übungen** im Katalog (Aufwärmen 13, Kondition 31,
  Kraft 47, Mobility 21, Cool-down 11, Schnellkraft 5, Vorbereitung 2, Federn & Antritt 19), 73 Sparrings-/Formaufgaben,
  23 Abhärtungs- bzw. Griffübungen, 145 Skizzen.
- **Baseline seit Teil 94:** Teil 95 und 96 wie oben begründet; Teil 97 und 98 unverändert.
- **Dev ↔ Prod:** Prod `b683c3e` entspricht genau `tools/release.py` aus Dev `11a0020` – Unterschiede nur Versionsstempel
  (`sw.js`, `APP_VER`), die daraus berechneten CSP-Hashes und die je Repo eigenen Test-Anleitungen
  (`docs/technik-fitness-test.md`, `docs/einheiten-progression-test.md`) sowie `docs/todo-bedienung-akku.md` (nur Prod,
  nicht Teil des Release-Wegs).
- **Beschädigte Übungseinträge** (`06b-sanitize.js` `itemBad`, `13-training-flow.js`, `15-player.js`,
  `37-training-mode.js`, `12-progression.js`, `38-events.js`): Eine Übung ohne id (`{}`), mit unbekannter id, unbekannter
  Art, eine Runde ohne Rundenart oder mit unbekannter Übung/Aufgabe, eine unbekannte Abhärtung, `null` oder Text
  werden **nicht mehr weggelassen** – Haken und Sätze hängen an der Position („1.2“), eine Lücke hätte sie auf die nächste
  Übung verschoben. Der Eintrag bleibt auf wenige sichere Felder gekürzt an seiner Stelle (eine id nur als einfacher
  Schlüssel), wird als „Übung nicht verfügbar“ gezeigt (kein Haken, kein Timer, keine Info), im Training übersprungen,
  hält die Einheit nicht offen und landet nicht ohne id im Verlauf. Eine unbekannte Runde bleibt eine Runde (frei im
  Rundentimer, abhakbar). Kennt eine spätere Version die id, erscheint die Übung wieder. Vorher: Absturz der
  Einheitenansicht bei `{}` (bekannt seit Teil 74), Wegfallen der übrigen Arten.
- **Beschädigte Blöcke** bleiben als leerer Platzhalter an ihrer Stelle; `hydrate`/`slimSessions`/`migrateExIds`
  stürzten bei `null` als Block ab (beim Start der App!) – abgesichert.
- **Verlauf:** Sätze einer unbekannten Übung (einfacher Schlüssel) bleiben erhalten; Verlauf, Bestleistungen und
  Progression übergehen sie.
- **Unmögliche Werte:** Wiederholungen/Sekunden über 3600, Gewicht über 500 kg oder unter 0 gelten als „nicht
  eingetragen“ (beim Laden und beim Tippen, `PERF_MAX`). Die echte Sicherung lädt unverändert (gleiche Prüfsumme wie vor
  der Änderung).
- **Beschädigte Timerdaten:** Ein gespeicherter Fortsetzungsstand wird nur angeboten, wenn Uhr, Phasen und Position die
  Form haben, die die App schreibt (`resumeSane`).
- **Nicht lesbarer Speicher beim Start:** Die App startet trotzdem; eine Kopie der Daten bleibt unter
  `<App-Kennung>.v1.rescue`, verwendet wird der lesbare Teil (ohne geplante Einheiten), Hinweis zum Laden der Sicherung
  (`hydrateLocal`, `39-boot.js`).
- **Ohne Befund:** alte Sicherungsformate (numerische ids), fehlende Profilfelder, ungültige Daten, Mehrfachimport
  (ersetzt statt anzuhängen), Ringwaage-Abgleich (prüft Datum und 25–200 kg, gleicher Tag ersetzt), getrennte Speicher
  Dev/Prod. Browser-Fuzz: 9 Sorten kaputter Übungen + 3 kaputte Blöcke × 6 Sportarten/Typen, DE/EN, jeder Knopf der
  Einheit, alle Schritte des Trainingsmodus, Abschluss, Export, Ringwaage-Paket – ohne JS-Fehler.
- Tests 395 (1 neu; angepasst: zwei Sicherheitstests erwarteten das Weglassen, drei Tests nutzten `{}` als
  Platzhalter-Übung – jetzt eine echte Übung, weil `{}` ausdrücklich „nicht verfügbar“ ist). Baseline und Stimmpakete
  unverändert.

## Teil 99: Einflüsse aus dem Savate im Leicht- und Vollkontakt (14.12.2026)

Auf Basis Teil 98 (geliefert, Repos zur Zeit der Arbeit noch auf Teil 97: Dev `11a0020`, Prod `b683c3e`). Betreiber:
Savate-Einflüsse in Leichtkontakt (LC) und Vollkontakt (FC) – nur die dort erlaubten Techniken, dazu passende Kraft-,
Dehn- und Ausdauerübungen; **in der App nur Kickbox-Namen** (keine französischen Begriffe). Entscheidungen: immer bei
LC/FC (kein Schalter), alle vier Technik-Vorschläge, alle vier Übungs-Vorschläge.

- **Regelrahmen (WAKO LC und FC):** Treffer nur über dem Gürtel, Fußfeger in Knöchelhöhe; Hook-Kick und Axe-Kick im LC nur
  mit der Sohle. Savate-Tiefschläge (Tritt gegen das Schienbein, gestoßener Tritt gegen das Bein) sind dort verboten und
  kommen deshalb nicht vor. Übernommen wird, was Savate im erlaubten Rahmen auszeichnet: lange Distanz, das vordere Bein
  aus dem Nachstellschritt, der Stopp-Tritt und die Hand sofort nach dem Kick.
- **Neue Techniken** (`src/sports/kickboxing/techniques.js`, nur LC/FC, ab „Kurze Kombinationen sicher“, nicht mit Knie- oder
  Sprunggelenk-Einschränkung, nicht in Kick Light/K1): „Sidekick mit Nachstellschritt Körper“ (`skside`), „Roundhouse mit
  Nachstellschritt Körper/Kopf“ (`skround`, `skroundh`). Immer das vordere Bein (keine Seitenansage). Sie eröffnen eine
  Kombination; flüssig weiter geht es mit dem Cross (bzw. nach dem Sidekick auch mit dem Kopfkick hinten – wie beim
  Sidekick) (`08g-flow.js` FLUENT, FLUENT_OPEN). Animation: kleiner Hüpfer, der hintere Fuß schließt auf, dann der Kick
  (`19b-motion.js`). Eigene Kombinationen aus dem Verein können sie enthalten (nur LC/FC). Grundlagen festigen bekommt sie
  bewusst nicht: Schritt und Kick müssen koordiniert sein, und die wenigen vertrauten Kombinationen der Woche sollen
  wiederkommen (mit den Techniken schon auf Stufe 0 kam die Wochen-Wiederholung über 30 Startwerte seltener vor).
- **Neue Schwerpunkte** (LC/FC, ab Stufe 1): „Mit Nachstellschritt eröffnen“ (`skipOpener`, Kombination beginnt mit einem
  Nachstellschritt-Kick), „Kick landet, sofort die Hand“ (`kickPunch`, mindestens ein Kick → Faust), taktisch „Mit dem
  Sidekick stoppen, dann kontern“ (`stopKick`, `08-plan.js` TACTIC mit neuer `disc`-Prüfung): Der Partner greift an (Jab,
  Cross, Frontkick, Roundhouse), du stoppst mit dem Sidekick vorne (`DEFS.stopk`), danach Cross, Haken bzw. hinterer Kick
  (`ANSWER.stopk`, `followOk`). Je Schwerpunkt Leitsatz (DE/EN), Titel und Kraftliste (`FOCUS_STR`).
- **Übungen** (angehängt, ids 149–151, nur LC/FC – `LCFC_ONLY_EX` in `okEx`; andere Sportarten und Disziplinen planen
  dadurch genau wie vorher): „Nachstellschritt-Fußarbeit“ (Aufwärmen), „Sidekick gegen Band“ (Kraft, pro Bein, links/rechts
  eingetragen), „Schattenkampf lange Distanz“ (Ausdauer-Intervallart, in der Grundlagenausdauer einer der drei Teile).
  Die gewünschte „90/90-Hüftrotation“ gab es schon (`mob.90_90_hip_switches`) – sie wird jetzt in LC/FC bevorzugt.
  Skizzen und Coaching-Hinweise in `20f-long-range.js`.
- **Bevorzugte Übungen LC/FC** (`SPORT_FOCUS.lcfc`, vorher hatte Kickboxen keine Liste): Kraft für Standbein und Sidekick,
  Kondition mit Kick-Intervallen und leichter Beinarbeit, Mobility mit 90/90, Kick-Halten und Beinschwüngen, Aufwärmen mit
  Nachstellschritt- und Beinarbeit-Drill.
- **Stimme:** 27 neue deutsche und 25 englische Ansageteile (Technik-Namen, Leitsätze, Abwehr). `build_voice.py` hat dafür
  einen Modus `--missing`: vorhandene Aufnahmen bleiben Byte für Byte, nur fehlende Teile werden aufgenommen und angehängt.
- **Nummerierung:** Der im Qualitätsauftrag als Teil 99 geplante Schritt (Halteübungen, Progression, Timer) ist Teil 107
  (Teil 100: Begriffe erklärt, Teil 101: Selbstverteidigung animiert, Teil 102: Savate-Kickfolgen, Teil 103: Wechselsprung-Kicks,
  Teil 104: Winkel- und Schrittmuster, Teil 105: selbst gewählter Schwerpunkt, Teil 106: Grundlagenausdauer und Infight).

## Teil 100: Techniken, Abwehren und Begriffe erklärt (14.12.2026)

Auf Basis Teil 99. Betreiber: Sind Erklärungen nötig, was z. B. ein Nachstellschritt oder andere Manöver sind? Befund:
Kickboxen und Boxen hatten nur Namen (Taekwondo hat eine eigene Begriffsseite, Übungen haben Bild und Hinweise).
Entscheidung: alles umsetzen.

- **Texte** (`src/app/20g-terms.js`, eigene Worte, DE/EN): alle 34 Kickbox-Techniken (`TERM_TECH`, auch Seitschritt,
  Abtauchen, Block, Finte, Weg abschneiden, Kick antäuschen), alle 16 Abwehren von Kickboxen und Boxen (`TERM_DEF`, auch
  Stopp-Sidekick) – je „so geht’s“ und „typischer Fehler“ – und 14 Grundbegriffe (`TERM_BASIC`: Kampfstellung/Auslage,
  vorne/hinten, Führ- und Schlaghand, gleiche/versetzte Auslage, Distanz, Deckung, Nachstellschritt, Switch, Pivot,
  Standbein/Ausholposition, Kombination, Konter/Gegenaktion, Schattenboxen, Pratzen/Thaipads).
- **Beim Antippen einer Kombination** steht unter der Animation „So geht’s“: jede Technik der Kombination einmal, in
  Partnerrunden zusätzlich der Angriff des Partners, die Abwehr und die schnelle Antwort, in Ausweich-/Konterrunden die
  Abwehr (`cbAttr` gibt sie als `data-cbd`/`data-cba`/`data-cbt` mit, `cbSheetHtml(c, ex)` → `termsHtml`). Taekwondo-Kombinationen
  unverändert (eigene Begriffsseite).
- **Wissen → „Begriffe“** (`termsRead`, Kickboxen und Boxen; Boxen ohne Tritte und kickspezifische Grundbegriffe).
- Planung unverändert: Baseline gleich, keine neuen Ansagen. Tests 397 (1 neu; angepasst: der Wissens-Test, weil „Begriffe“
  jetzt zwischen „Handschuhe erklärt“ und „Ausrüstung anschaffen“ steht).

## Teil 101: Selbstverteidigung der Kickbox-Prüfung als Animation (14.12.2026)

Auf Basis Teil 100. Betreiber: Savate-Handbuch (Devost/Leboucher, „Manuel de la boxe française et anglaise“, 19. Jh.,
gemeinfrei) geschickt – vielleicht etwas für die Selbstverteidigung im Kickboxen; diese mit Bildern bzw. Animationen
ausstatten; Teile aus dem ITF-Buch (Choi, Condensed Encyclopedia 1999) dürfen helfen.

- **Ist-Stand:** 18 SV-Punkte der Prüfungsstufen mit Lösungsvorschlag in Schritten (`SDTIPS`); 12 hatten ein Standbild mit
  Pfeil, der Kreis (Stufe 4/5) eine Draufsicht, 4 hatten kein Bild (Würgen von der Seite, Ohr/Haare, Handgelenk,
  Umklammern von der Seite).
- **Neu** (`src/app/20h-sd-motion.js`): die 4 fehlenden Startbilder; für **alle 18 Punkte** eine Animation mit beiden
  Figuren (du hell, Angreifer grau), die die Schritte des Vorschlags nacheinander zeigt – langsam (0,9 s Bewegung, 1,3 s
  Halten je Schritt); der gezeigte Schritt ist in der Liste darunter markiert. Stock und Messer bewegen sich mit; nach dem
  Wegrollen am Boden liegt der Richtige oben. Bei reduzierter Bewegung bleibt das Standbild mit Pfeil. Gezeichnet von
  derselben Bewegungsschleife wie Übungen und Kombinationen (`19b-motion.js`, `svg[data-sda]`); eine verdeckte Variante
  wird nicht gezeichnet.
- **Vollständig je Angriff** (Betreiber: „vollumfänglich“): Punkte, die mehrere Angriffe nennen, haben je Angriff eine
  eigene Animation mit eigenen Schritten, umschaltbar über Knöpfe (`SDV`): Schwitzkasten von der Seite/von vorne,
  Umklammern unter bzw. über den Armen von vorne/von hinten, Stock und Messer von oben/innen/außen/Stich (11 zusätzliche
  Abläufe). Der Kreis mit mehreren Angreifern (Draufsicht) zeigt Bewegen, Drehen und einen Angreifer nach dem anderen.
- **Umrandung** (Betreiber): In der Selbstverteidigung hat jedes Glied beider Figuren eine dunkle Kontur
  (`skFigure(…, ol)`), damit die Armposition über dem anderen Körper immer erkennbar ist; die Übungsbilder bleiben wie sie sind.
- **Inhalt geprüft:** Choi (Hosin Sul): drücken statt ziehen, gegen den Daumen lösen, beim Waffenangriff den Arm und nie
  die Waffe blocken, weg von der Seite, zu der die Klinge zeigt, beim geschlossenen Nelson beide Arme gestreckt hoch und nach
  unten herausrutschen – in drei Vorschlägen ergänzt (Handgelenk, Messer, Nelson). Savate-Handbuch: Kapitel 36–40 zu
  Befreiungen im Nahkampf; brauchbar sind Kopf unter dem Arm heraus und Unterarm/Handballen unters Kinn, um Raum zu
  schaffen (steht schon so in den Vorschlägen). Kopfstöße, Daumen in den Hals und Haare ziehen sind bewusst nicht
  übernommen. Die übrigen Kapitel (Tritte gegen das Schienbein, Bein fangen) sind im Leicht-/Vollkontakt verboten.
- Planung unverändert: Baseline gleich, keine neuen Ansagen. Tests 398 (1 neu).

## Teil 102: Typische Savate-Kickfolgen im Leicht- und Vollkontakt (14.12.2026)

Auf Basis Teil 101. Betreiber: „Sind typische Savate-Kickfolgen mit drin?“ – teilweise (Nachstellschritt-Kick → Cross,
Sidekick → Kopfkick hinten, Doppelkick gleiches Bein, Fuß–Faust–Fuß, Kick antäuschen). Entscheidung: alle vier
vorgeschlagenen Folgen aufnehmen.

- **Neue flüssige Übergänge** (`08g-flow.js` FLUENT, nur LC/FC über `SAVATE_STEP` – Kick Light und K1 bauen genau wie vorher):
  Roundhouse vorne Körper (auch mit Nachstellschritt) → Roundhouse hinten Kopf; Frontkick vorne → Roundhouse hinten Körper
  oder Kopf; Jab → Roundhouse mit Nachstellschritt vorne (Körper/Kopf, gleiche Seite – als echtes Doppel in `FLOW_DBL`,
  der Nachstellschritt-Kick ist immer vorne); Roundhouse hinten Kopf → Hook-Kick vorne (das Kick-Bein kommt zurück) und
  danach der Cross. Die Regel „Kick auf Kick nur mit Zweck“ für LC/FC kennt diese Folgen; nach dem hohen Kick hinten ist
  der Hook-Kick erlaubt (`AFTER_REAR_HIGH`).
- **Stufen:** Kick auf Kick gibt es erst ab „Kurze Kombinationen sicher“ (Grundlagen festigen: ein Kick in Folge, wie
  bisher); der Hook-Kick ab „Längere Kombinationen sicher“ (seine Stufe). Die Wochen-Wiederholung bei Grundlagen festigen
  ist über 30 Startwerte unverändert.
- **Hinweis an der Runde** (wie bei Cross bzw. Drehkick nach dem hohen Kick): „Nach dem hohen Kick hinten: das Kick-Bein
  zurück in die Auslage ziehen, dann sofort der Hook-Kick mit dem vorderen Bein.“ (`hookOn`, DE/EN).
- **Baseline geändert:** Die Leicht-/Vollkontakt-Profile ab Stufe 1 bekommen andere Kombinationen (neue Übergänge, damit
  anderer Zufallsverlauf); Kick Light, K1, Abläufe und andere Sportarten unverändert.
- Tests 399 (1 neu; angepasst: der LC/FC-Inhaltstest kennt die neuen Kick-auf-Kick-Folgen, der Teil-99-Test erlaubt den
  Nachstellschritt-Roundhouse direkt nach dem Jab; der Test „nach dem hohen Kick hinten nur Cross, Drehkick oder Ende“
  erlaubt im Leicht-/Vollkontakt zusätzlich den Hook-Kick – genau die beauftragte Folge 4).

## Teil 103: Kickfolgen mit Wechselsprung, Kickfolgen gruppiert dargestellt (14.12.2026)

Auf Basis Teil 102. Betreiber: „Gibt es auch Kickfolgen mit Sprung? z. B. Roundhouse vorne Körper → Roundhouse hinten Kopf
mit einem Wechselsprung“, dann: „Die Kickfolge war nur ein Beispiel, bitte übertragen auf andere Kombis, die
funktionieren. Und bitte passend darstellen (gruppiert und farbig eingefasst).“

- **Zwei neue Techniken** (nur Leicht-/Vollkontakt, ab „Längere Kombinationen sicher“, nicht für Kinder, nicht bei Knie-
  oder Sprunggelenk-Einschränkung – wie alle Sprungtechniken über `RISKY`):
  „Roundhouse gesprungen Kopf (Wechselsprung)“ (`jround`) und „Frontkick gesprungen Körper (Wechselsprung)“ (`jfront`).
  Ablauf: der Fuß des Kicks vorne wird abgesetzt, sofort Absprung, in der Luft wechseln die Beine, das hintere Bein tritt.
- **Folgen** (`08g-flow.js`, über `SAVATE_STEP` nur LC/FC): Roundhouse vorne Körper (auch mit Nachstellschritt) bzw.
  Roundhouse vorne Kopf bzw. Frontkick vorne → Roundhouse gesprungen Kopf; Frontkick vorne → Frontkick gesprungen Körper;
  danach nur der Cross oder Ende. Ein Wechselsprung pro Kombination (`SPECIAL`), seltener als normale Kicks (`FREQ`).
  Kick Light und K1 bauen genau wie vorher.
- **Hinweis an der Runde:** „Wechselsprung: den Fuß des Kicks vorne absetzen und sofort abspringen – das hintere Bein tritt
  in der Luft.“ (`jumpOn`, DE/EN); Erklärung unter der Animation (`TERM_TECH`), Animation mit Hüpfer, Ansage (16 neue
  Sätze, `--missing`, bestehende Clips unverändert).
- **Darstellung:** Kicks direkt hintereinander (Kickboxen) stehen in einem orange eingefassten Rahmen mit „›“ dazwischen;
  enthält die Folge einen Wechselsprung, ist der Rahmen violett und der Sprung mit „⤴“ markiert. Gilt für normale Runden,
  Partnerrunden (innerhalb der A/B-Gruppen) und Ausweichrunden. Taekwondo behält seine Serien-Klammer (gestrichelt).
  Die Markierung der gerade animierten Technik findet die Kicks auch innerhalb des Rahmens.
- **Baseline unverändert** (24 Profile × 9 Einheiten identisch).
- Tests 401 (2 neu; angepasst: Teil-103-Test kennt die weiteren Absprung-Kicks und den allgemeinen Hinweistext).

## Teil 104: Winkel- und Schrittmuster – „Winkelarbeit“ (14.12.2026)

Auf Basis Teil 103. Betreiber: Schrittfolgen „wie im Boxen, die man als Spielerei macht – L-Step, Winkelarbeit, in den
Winkel rollen“; Entscheidung: Bausteine wie Techniken (Name, Erklärung, Animation, Ansage), die Muster als feste Liste
(nicht über den Kombinationsbau – sie funktionieren nur in einer Reihenfolge). „Mach alles, was nötig ist, und erkläre die
Bewegungen.“

- **Neue Datei `src/app/20i-angles.js`:** 15 Muster mit Bausteinen (`ANG_ST`), Gegneraktion (`ANG_OPP`), Ablauf in
  Schritten (DE/EN), typischem Fehler und Nutzen.
  - Boxen und Kickboxen: Kreisen zur Führhand-Seite, Pivot raus (Grundlage); L-Step, Pull-Counter, Slip & Step außen,
    Ali-Shuffle (ab „Kurze Kombinationen sicher“); Roll in den Winkel, Check-Hook, Shift (ab „Längere Kombinationen sicher“).
  - Nur Kickboxen: Seitschritt mit Kick in den Winkel (Stufe 1), Shift in den Kick (Stufe 2).
  - Taekwondo (WT und ITF, eigene Schritt-Techniken als Bausteine): Auslagenwechsel mit Tritt, Rückzug mit Konter-Tritt,
    Heranrutschen mit Schiebetritt (Grundlage), Seitschritt mit Tritt in den Winkel (Stufe 1).
  - Filter: Kinder nur die einfachen Muster; bei Knie-/Sprunggelenk-Einschränkung keine Drehmuster (Pivot, Check-Hook,
    Shift, Shift-Kick) und kein Ali-Shuffle; Roll nicht bei Knie oder Rücken, Pull-Counter nicht bei Rücken; die
    Techniken eines Musters müssen in der Disziplin erlaubt sein.
- **Neue Rundenart `angle` („Winkelarbeit“):** Boxen und Taekwondo – eine Beinarbeit-Runde wird zur Winkel-Runde (bei
  mehreren jede zweite); Kickboxen – in Technik-Einheiten ab 5 Runden die letzte Solo-Runde (nicht die Einstiegsrunde,
  nicht die feste Distanz- bzw. Abwehrrunde; Partnerrunden bleiben Partnerdrills; nicht bei „Grundlagen festigen“, dort
  bleiben die vertrauten Kombinationen); Beinarbeit-Schwerpunkt: jede zweite Beinarbeit-Runde. Auswahl: das am wenigsten
  genutzte passende Muster, keins doppelt in der Einheit. Partner-Teamtraining (Themenblöcke) unverändert.
- **Anzeige:** Name, Gegneraktion kursiv, Schritte gestrichelt, Techniken wie gewohnt, Pfeile dazwischen; Antippen öffnet
  die Animation von oben (beide Figuren umrandet, Fußabdrücke der eigenen Schritte, gestrichelt seine Angriffslinie,
  Trefferring nur bei eigenen Treffern) mit dem Ablauf, der gerade gezeigte Schritt markiert; dazu typischer Fehler und
  Nutzen. Reduzierte Bewegung: Standbild. Im Wissen unter „Begriffe“ alle Muster (Kickboxen/Boxen).
- **Ansage:** „Runde n. Winkelarbeit. <Muster>.“ (Musternamen im Sprachpaket, `--missing`, bestehende Clips unverändert).
- **Sicherung:** ein unbekanntes Muster wird entfernt, die Runde bleibt.
- **Baseline geändert:** In den Technik-Einheiten ab Stufe 1 wird die letzte Solo-Runde zur Winkel-Runde (bzw. beim
  Beinarbeit-Schwerpunkt eine Beinarbeit-Runde); dadurch anderer Zufallsverlauf in diesen Profilen. Stufe 0, andere
  Einheitentypen und die Abläufe unverändert. Wochen-Wiederholung „Grundlagen festigen“ über 30 Startwerte: 18 statt 19
  erfüllt (Rauschen).
- Tests 402 (1 neu; angepasst mit Begründung: Boxen-Anteil Beinarbeit + Ausweichen und der Beinarbeit-Schwerpunkt zählen
  die Winkel-Runde als Beinarbeit-Runde).

## Teil 105: Selbst gewählter Schwerpunkt (14.12.2026)

Auf Basis Teil 104. Betreiber: allgemeine Schwerpunkte zum Selbst-Wählen („besseres Headmovement, höhere Kicks, längere
Kombinationen, Distanzmanagement, mehr Struktur …“), 4 Wochen, danach Abfrage „beibehalten oder Automatisch“.
Entscheidungen: alle drei Gruppen (Technik & Taktik, Athletik, Sportartspezifisch); der Schalter „Mehr Boxen / Mehr Kicks“
geht in der Auswahl auf; Wirkung „deutlich mehr“ (etwa zwei von drei Technik-Einheiten); Athletik bleibt der 6-Wochen-Block
(drei vollständige Stufen).

- **Neue Datei `src/app/30b-sfocus.js`:** Katalog `SF`, Auswahl je Sportart/Disziplin/Stufe/Alter/Einschränkung (`sfAvail`),
  Zustand (`sfState`, 28 Tage), Wirkung im Plan (`sfOn`, `sfChoose`, `sfBuild`), Profilfeld, Auswahl-Blatt, Abfrage auf
  „Heute“, Migration.
  - Technik & Taktik (4 Wochen): Besseres Headmovement (Kickboxen, Boxen), Höhere Kicks (Kickboxen, Taekwondo; nicht bei
    Hüft-Einschränkung), Längere Kombinationen, Distanzmanagement, Strukturierte Offensive, Strukturierte Defensive.
  - Sportartspezifisch (4 Wochen): Mehr Kicks / Mehr Boxen (Kickboxen ab Stufe 1 – der bisherige Schalter), Schwache Seite
    (Kickboxen, Taekwondo ab Stufe 1, nicht Kinder), Mehr Wirkung (Vollkontakt, K1, Boxen; nicht Kinder, nicht bei Schulter-
    oder Handgelenk-Einschränkung), Saubere Formen (Taekwondo).
  - Athletik: Explosiver Antritt, Kondition, Beweglichkeit = die bisherigen 6-Wochen-Blöcke (Start über deren Blatt).
- **Wirkung:** In etwa zwei von drei Technik-Einheiten (nach zwei tragenden Einheiten ist die dritte frei, nach Datum)
  kommt das Thema der Einheit aus der Liste des Schwerpunkts (`chooseFocus`), die Einheit trägt `sfoc`. Zusätzlich:
  Headmovement – Abwehren mit Kopfbewegung in den Ausweich-Runden, Winkelmuster Slip & Step, Roll, Pull, Check-Hook;
  Distanzmanagement – Winkelmuster Kreisen, L-Step, Pivot, Seitschritt; Höhere Kicks – Kopfkicks doppelt so häufig;
  Längere Kombinationen – die volle Länge der Stufe (`techSpec`); Schwache Seite – jede zweite Solo-Runde in der anderen
  Auslage (Hinweis an der Runde); Mehr Wirkung – Kraftrunden am Sandsack (Hinweis); Saubere Formen – zwei Form-Runden;
  Mehr Kicks/Mehr Boxen – das Verhältnis wie bisher der Schalter (`handFoot`). Umfang, Belastung, Erholung und alle
  Schutzregeln unverändert.
- **Ein Schwerpunkt zur Zeit:** ein gewählter beendet einen laufenden Athletik-Block und umgekehrt.
- **Nach 4 Wochen:** im Plan wieder automatisch; auf „Heute“ die Frage „4 Wochen weiter“ / „Zurück auf Automatisch“.
- **Profil:** Feld „Schwerpunkt“ unter Training (statt des Schalters bei Kickboxen); der Block-Bereich zeigt nur noch einen
  laufenden Block und den Verlauf.
- **Migration:** „Mehr Kicks“/„Mehr Boxen“ im gespeicherten Profil wird einmal zum gleichnamigen Schwerpunkt ab dem Tag
  des Updates (danach 4 Wochen); `focus` wird „bal“. Sicherung: unbekannte Schwerpunkte fallen weg.
- **Baseline unverändert** (die Vergleichsprofile haben keinen Schwerpunkt).
- Tests 403 (1 neu).

## Teil 106: Schwerpunkte „Grundlagenausdauer“ und „Infight / Nahdistanz“ (14.12.2026)

Auf Basis Teil 105. Betreiber: Frage nach einem Schwerpunkt „Abnehmen“ – Empfehlung dagegen (Gewicht ist Sache der
Ernährung und von Ringwaage, ein Trainingsschwerpunkt müsste Umfang hinzufügen), stattdessen „Grundlagenausdauer“ als
Athletik-Schwerpunkt („finde ich sehr gut“). Dann: „Brauchen wir auch einen Schwerpunkt wie Infight – Kurzdistanz und wie
man da reinkommt?“ – alle Kickbox-Disziplinen inkl. Leichtkontakt und Boxen; neue Muster zum Hineinkommen, „auch über einen
Kick“ und „die Varianten mit Abtauchen oder Parieren des Jabs“.

- **Grundlagenausdauer = vierter 6-Wochen-Block `base`** (`30-focus-blocks.js`): drei Stufen „Locker starten“, „Länger am
  Stück“, „Lange Teile“. Mindestens eine ruhige Ausdauer-Einheit pro Woche (Technik & Kondition, dann eine von mehreren
  Technik-Einheiten weicht; Sparring und Kraft bleiben). Die Ausdauer-Einheiten des Blocks sind Grundlagenausdauer im
  Gesprächstempo, die Teile werden je Stufe länger (≈ 8 → 12 → 18 Min., `BLK_BASE_MIN`), die Minuten bleiben gleich; eine
  von Hand gewählte Intervallart bleibt. Turnierphasen, Entlastungswoche, Erholung wirken wie bisher. Texte (Wochentext,
  Hinweis, Blatt) DE/EN, Vergleich über den Ausdauer-Test.
- **Infight / Nahdistanz** (Technik & Taktik, 4 Wochen; alle Kickbox-Disziplinen und Boxen): Themen gegen Größere (rein,
  Körper, raus), Körper–Kopf, „Kick landet, sofort die Hand“, Knie aus der Nahdistanz (K1) bzw. Haken/Uppercut (Boxen);
  Abwehren mit Kopfbewegung in den Ausweich-Runden; Winkelmuster zum Hineinkommen.
- **Vier neue Winkelmuster** (`20i-angles.js`, mit Ablauf, Fehler, Nutzen, Animation von oben, Ansage):
  Hinein hinter dem Jab (Grundlage, auch Kinder; raus mit Seitschritt), Abtauchen hinein (unter dem Jab; Stufe 1; nicht bei
  Knie/Rücken), Parieren und hinein (Jab mit der hinteren Hand ablenken; Stufe 1), Über den Kick hinein (Frontkick, Fuß
  vorne absetzen, Hände, raus mit Pivot; nur Kickboxen, Stufe 1; nicht bei Knie/Sprunggelenk). Neue Bausteine: Schritt
  hinein, Abtauchen hinein, Parieren, Kick-Fuß vorne absetzen; die Parade als eigene Handbewegung in der Animation.
- **Ferndistanz** (Betreiber: „wollen wir auch Ferndistanz noch einbauen? wobei das eher bei Distanzmanagement drinnen ist“
  → aufgeteilt): neuer Schwerpunkt „Ferndistanz“ (Technik & Taktik, 4 Wochen; Kickboxen, Boxen, Taekwondo) – auf Distanz
  arbeiten und ihn dort halten: Jab/Doppel-Jab, Front-/Sidekick-Eröffnung, Nachstellschritt (LK/VK), mit dem Sidekick
  stoppen, „Gegen Kleinere“; Taekwondo Front-, Seitwärts-, Schiebetritt; Winkelmuster Kreisen, Pull-Counter, Seitschritt,
  L-Step, Rückzug mit Konter-Tritt. „Distanzmanagement“ ist jetzt nur der Wechsel zwischen den Distanzen (Beinarbeit,
  rein–raus gegen Größere, Weg abschneiden; „Gegen Kleinere“ wanderte zu Ferndistanz). Infight ist die Nahdistanz.
- **„Was ist neu“ 13** (`NEWS_V` 13): zehn Punkte zu den Neuerungen vom 03.–14.12. (Schwerpunkt, Winkelarbeit,
  Kombi-Animation und Begriffe, Leicht-/Vollkontakt, Selbstverteidigung, Musik hat Vorrang, 3 · 2 · 1 und Stoppuhr,
  Taktik, Taekwondo, Verlauf) – einmal für alle, die die App schon nutzen.
- **Baseline geändert:** nur das gewählte Winkelmuster in 11 Winkel-Runden (der Pool der Kickbox-Muster ist größer);
  alles andere identisch.
- Tests 404 (1 neu; angepasst: der Teil-104-Test kennt „Hinein hinter dem Jab“ in den Grundlagen-/Kinder-Mustern, der
  Teil-105-Test die neuen Schwerpunkte, der „Was ist neu“-Test den neuen Text mit zehn Punkten).

## Teil 107: Halteübungen, Progression und Timer gegengeprüft (14.12.2026)

Qualitätsauftrag ab Teil 98, Abschnitte 4 und 5 (Betreiber 14.12.2026: „ja, als nächstes“), dazu Dead Hang „aktiv“ und der
Gong zur Halbzeit bei Mobility je Seite. Audio-Architektur unverändert (kein Fehler nachgewiesen).

**Geprüft und unverändert in Ordnung** (mit den bestehenden Tests plus Probeläufen):
- Alle Uhren rechnen mit Endzeitpunkten (`Date.now`), verzögerte Browser-Ticks und Hintergrund holen die Phasen nach;
  Gong und 3 · 2 · 1 nur, wenn sie rechtzeitig kommen (< 1 s spät), je Zahl/Phase einmal (`tm.cd`, `goalHit`).
- Pause/Fortsetzen behalten die gehaltene Zeit; Neuladen setzt pausiert fort (Snapshot mit `goalHit`, kein zweiter Gong).
- Beide Seiten werden gespeichert (`rL`/`rR`), die schwächere zählt (`legSync`), eine fehlende Seite ergibt keinen Wert;
  manuelle Korrekturen laufen über `legSync`; alte Einträge ohne Seitenwerte nutzen `r` weiter.
- Progression der Halteübungen bleibt im Bereich der Stufe (20–60 s), Eigengewicht folgt nur vollständigen,
  bestätigten Einheiten ohne „zu schwer“ (Teil 85); keine doppelte Erfassung (eine Leistung je Einheit).
- Dauer: 574 Kraft-/Rumpf-Blöcke aus allen Sportarten, Stufen und Einheitentypen durchgerechnet – mit beiden Seiten,
  Seitenwechsel und Satzpausen überschreitet keiner mit Seitstütz/Copenhagen Plank die geplante Zeit um mehr als 15 %.

**Behoben:**
- **Vergessene Haltung (bestätigter Fehler):** lief eine Stoppuhr ohne „Stopp“ bis zur Obergrenze (3 × Ziel, 2–5 Min.),
  wurde die Obergrenze als gehaltene Zeit eingetragen – unrealistisch im Verlauf. Jetzt wird nichts eingetragen, der Satz
  bleibt offen, Hinweis „Zeitlimit erreicht – bitte die gehaltene Zeit selbst eintragen“; die andere Seite bleibt erhalten.
- **Seite doppelt (Verbesserung):** war bei Seitstütz/Copenhagen/einbeinigen Haltungen eine Seite schon eingetragen
  (z. B. nach Neuladen), lief im geführten Training der ganze Satz erneut – jetzt nur noch die fehlende Seite.
- **Mobility/Aufwärmen „je Seite“** (z. B. „je Seite 8 · ca. 4 Min.“): Gong und Ansage „Seitenwechsel“ zur Halbzeit
  (Seite 1/2 · 5 s Seitenwechsel · Seite 2/2, gleiche Minuten); Übungen, die von selbst abwechseln (Cossack Squats,
  World's Greatest Stretch), behalten eine Uhr.
- **Dead Hang:** Beschreibung und Technikhinweis einheitlich „aktiv hängen“ (Arme gestreckt, Schultern leicht nach unten,
  weg von den Ohren), passend zum Pfeil im Bild.

- **Baseline geändert:** nur die Timer-Phasen der Mobility-/Aufwärmübungen „je Seite“ (eine Phase → drei); Pläne identisch.
- Tests 405 (1 neu; angepasst mit Begründung: der Test „timed strength“ erwartete, dass die Obergrenze eingetragen wird).

## Teil 108: Einschränkungsfilter über alle Bereiche (14.12.2026)

Qualitätsauftrag ab Teil 98, Abschnitt 7 (Betreiber 14.12.2026: „ja“; Copenhagen Plank bei Knie: „kurze Variante“).
Geprüft mit einem Probelauf über 2 268 Einheiten (7 Einschränkungen × Kickboxen LK/K1/VK, Boxen, Taekwondo WT/ITF ×
3 Stufen × 6 Einheitentypen × 3 Ausrüstungen): Übungen, eigene Kombinationen und Antworten, Sandsack-Runden, Abhärtung,
Prüfungsvorbereitung, Winkelmuster. Vorhandene Schutzmechanismen wurden nicht abgeschwächt. Keine medizinische Freigabe –
der Hinweis unter den Einschränkungen bleibt.

**Lücken gefunden und geschlossen:**
- **Hüfte und Ellbogen fehlten** (der Auftrag nennt beide): zwei neue Einschränkungen (`AV.hip = "h"`, `AV.elbow = "e"`),
  in Profil und Ersteinrichtung wählbar, in der Sicherung erhalten.
  - Hüfte: 27 Übungen mit Endpositionen der Hüfte, Kick-Halten und Kick-Drills, tiefen Ausfallschritten, seitlichen
    Sprüngen; Kickboxen ohne Kopf-, Dreh- und Sprungkicks (`HIP_OUT`), kein Pflicht-Kopfkick in der Einheit, kein Thema
    „Abschluss mit dem Kopfkick“, Sicherheitsnetz wie bei „wenig Zeit“ (auch eigene Kombinationen); Taekwondo ohne
    Halbkreistritt Kopf, Axttritt und die Dreh-/Sprungtritte (`high`/`risky` in `allowed`); Formen: „Tritte nur bis
    Hüfthöhe“; Hinweis in der Einheit.
  - Ellbogen: 22 Übungen (Liegestütz- und Drückvarianten, Hängen und Ziehen, Sandsack- und Schattenboxen-Vollgas, Burpees,
    Farmer's Walk); am Sandsack nur Kicks (Boxen: keine Sandsack-Runden), keine Faust-Liegestütze/-Stütz und kein
    Handgelenkbeugen in der Abhärtung; Hinweis „Schläge nicht ganz durchstrecken“; Schwerpunkt „Mehr Wirkung“ nicht.
- **Gürtelprüfung Kickboxen ignorierte Einschränkungen** (bestätigter Fehler): Fallschule wird bei jeder Einschränkung
  außer dem Sprunggelenk nicht mehr eingeplant, Sprung- und Drehtritte nicht bei Knie/Sprunggelenk/Hüfte, Axt-, Haken- und
  Außenristtritt nicht bei Hüfte, der Fußfeger nicht beim Sprunggelenk, Selbstverteidigung am Boden nicht beim Rücken
  (`examLimited`).
- **Fußfeger in Partner-Gegenaktionen bei Knie-Einschränkung** (bestätigter Fehler): nur das Sprunggelenk war
  ausgeschlossen – jetzt wie überall (`kneeAnk`).
- **Boxen-Handgelenkblock bei Ellbogen**: Faust-Stütz, Faust-Liegestütze und Handgelenkbeugen nicht mehr.
- **Copenhagen Plank bei Knie:** nicht mehr ausgeschlossen, sondern als kurze Variante beschrieben (Knie des oberen Beins
  auf der Bank) – das Bild zeigt weiter die lange Variante.

- **Baseline geändert:** nur das Knie-Profil (`k1-l2-adult-knee`, mit Verlauf): die Copenhagen Plank ist dort jetzt möglich,
  dadurch andere Übungsauswahl; alle anderen Profile identisch.
- Tests 406 (1 neu).

## Teil 109: Animationen und Richtungspfeile geprüft (14.12.2026)

Qualitätsauftrag ab Teil 98, Abschnitt 6 (Betreiber 14.12.2026: „ja“). Reine Prüfung, kein Code geändert.

- **Richtungspfeile (Teil 97):** alle Halte- und Dehnbilder als Raster durchgesehen. Die Pfeile zeigen in die Richtung, in
  die gedehnt bzw. gedrückt wird (Hüfte vor, Brust zur Wand, Fersen runter, Schultern weg von den Ohren usw.), liegen
  neben den Gelenken, sind in hell und dunkel lesbar und skalieren mit dem Bild. Einzige Halteübung ohne Pfeil ist die
  isometrische Nackenübung – bewusst, dort bewegt sich nichts. Die Texte sagen „sanft bis zum Ziehen“, kein Erzwingen.
- **Kampfsportanimationen:** die Spitzenbilder aller Kickbox- und Taekwondo-Techniken als Raster geprüft (Standbein,
  Auslage, vordere/hintere Seite, Deckung der freien Hand, Rückkehr in die Kampfstellung). Keine Unstimmigkeit gefunden.
  Die Animation richtet sich nach der Sportart der Einheit, nicht nach dem Hauptsport im Profil.
- **Technik zur externen Trainerprüfung vorgemerkt:** gedrehter Hook-Kick, Wechselsprung-Kicks, die Winkelmuster Shift und
  Roll sowie die SV-Hebel – die Figuren sind schematisch, die Feinheiten (Hüftöffnung, Drehpunkt) lassen sich darin nicht
  abschließend beurteilen.
- **Leistung:** eine einzige Animationsschleife (`requestAnimationFrame`), gezeichnet wird nur, was sichtbar ist; bei
  „Bewegung reduzieren“ stehen die Bilder still; Blätter schließen die Schleife beim Schließen.

## Teil 110: Taekwondo-Inhalte geprüft (14.12.2026)

Qualitätsauftrag ab Teil 98, Abschnitt 9 (Betreiber 14.12.2026: „ja“). Reine Prüfung, kein Code geändert.

- WT und ITF sind getrennt: Poomsae nur bei WT, Tul nur bei ITF; Wettkampfregeln, Punkte und Schutzausrüstung je Verband.
- Formen nur in Technik- bzw. Formeinheiten (und beim Schwerpunkt „Saubere Formen“).
- Gürtel und Prüfungsinhalte verweisen bei Unklarem auf die Prüfungsordnung des Verbands und den Verein.
- KO: Die Sperrzeit legt der Verband fest, die App nennt keine eigene Freigabe; der Hinweis zum Arzt bleibt.
- Koreanische Bezeichnungen: einheitlich; Koreanisch nur dort, wo die ITF-Prüfung den Begriff verlangt (`namesNote`),
  sonst deutsche Namen – bewusst so gelassen.
- Theorie der Kraft (ITF) in eigenen Worten, ohne Lehrbuchauszüge.

## Teil 111: Bedienbarkeit, Wartbarkeit, Sprachpakete (14.12.2026)

Qualitätsauftrag ab Teil 98, Abschnitte 11, 12 und 13 (Betreiber 14.12.2026: „ja“).

- **Sprachpakete gingen bei jedem Update verloren (bestätigter Fehler):** Der Service Worker löschte beim Aktivieren alle
  alten Caches, auch die etwa 27 MB Ansagen. Nach jedem Update mussten sie neu geladen werden; offline fehlten sie dann
  ganz, und Datei-Index und Tondatei konnten kurz aus verschiedenen Ständen stammen.
  - Eigener Cache `voice-<Prüfsumme>` (`VCACHE`), berechnet vom Build aus `voice/*.json` und `voice/*.bin`. Er bleibt bei
    App-Updates erhalten und wird nur ersetzt, wenn sich die Ansagen wirklich ändern.
  - Die App fragt die Pakete mit dieser Prüfsumme an (`voice/de.json?v=…`), Index und Ton passen immer zusammen.
  - Ansagen werden 8 Sekunden nach dem Start im Hintergrund geladen, wenn online und Ansagen eingeschaltet – nicht erst im
    ersten Training (Beispielprofil ausgenommen).
- **Tastatur und Bildschirmleser:** Kombinationen und Winkelmuster sind Schaltflächen mit Namen („Animation: Jab, Cross“),
  mit Enter/Leertaste zu öffnen.
- **Aufgeräumt:** fünf nicht mehr verwendete Hilfsfunktionen entfernt (`kickShare`, `boxCombo`, `pbWindows`,
  `normalizeExerciseKind`, `kbLen`).
- **Geprüft, in Ordnung:** keine Namenskollisionen im gemeinsamen Gültigkeitsbereich (keine doppelten Funktions- oder
  Konstantennamen über alle `src/app/*.js`; doppelte Funktionen würden still überschreiben), dynamische Texte laufen über `esc()`, importierte Daten
  über die Bereinigung aus Teil 98, keine externen Abhängigkeiten zur Laufzeit, Dev und Prod mit getrennten Cache-Namen.
- **Vorschlag GitHub Actions:** [ci-vorschlag.md](ci-vorschlag.md) – nur ein Vorschlag, nichts eingerichtet.
- **Für später (Modularität, kein Umbau jetzt):** `08-plan.js` (über 3 000 Zeilen) schrittweise in Planbausteine teilen,
  i18n-Texte je Bereich in eigene Dateien, gemeinsame Hilfen (Zufall, Datum) in `src/core/`.

- Baseline unverändert. Tests 407 (1 neu; der Test aus Teil 104 prüft das Winkelmuster jetzt mit den neuen Attributen).
- **Trennungsprüfung angepasst (`isolation.e2e.mjs`, Begründung):** Sie erwartete nach einem Dev-Update genau zwei
  Caches. Der neue Sprach-Cache bleibt absichtlich erhalten; er wird jetzt getrennt geprüft – er muss das Update
  überstehen und den richtigen Namen tragen (`ringzeit-dev-voice-…` bzw. `ringzeit-voice-…`).

## Teil 112: Belastungssteuerung – Bericht und zwei Änderungen (14.12.2026)

Qualitätsauftrag ab Teil 98, Abschnitt 8 („erst Bericht“, Betreiber 14.12.2026). Vorgelegt wurden vier Vorschläge:

| Vorschlag | Entscheidung |
|---|---|
| Automatischer Wiedereinstieg nach 10 Tagen ohne Eintrag (bisher nur nach einer eingetragenen Pause) | nein |
| Einträge ohne Anstrengung oder Dauer zählen mit den geplanten Werten statt mit 0 | ja |
| Geplante Entlastungswoche nicht direkt nach einem Wiedereinstieg | geändert: „Entlastung nach 6 Monaten oder nach Turnieren, Vorbereitungen zählen stärker“ |
| Zusätzlich 14 Tage vor dem Turnier keine harten Intervalle, wenn das Gewicht noch > 3 % über der Klasse liegt | nein – die Taper-Woche reicht |

**Ringwaage:** Für die Kopplung muss Ringwaage nicht geändert werden – Ringzeit kennt Gewichte (kommen beim Abgleich),
Gewichtsklasse und Turnierdatum schon; die letzte Woche vor dem Turnier ist ohnehin halbiert und ohne harte Intervalle.

**Umgesetzt:**
- **Geplante Entlastungswoche** spätestens in der 26. Woche (ein halbes Jahr) statt in jeder 5. Woche. Gezählt wird ab
  Planstart bzw. ab der Woche nach dem letzten Turnier (die Erholungswoche nach dem Turnier ist dort die Entlastung).
  In einer Vorbereitung (Aufbau, Wettkampfnähe, Gürtelprüfung) bremsen die automatischen Auslöser früher: Sprung in der
  Wochenbelastung ab 20 % statt 30 %. Die Auslöser „zu harte Einheiten“ und „Sprung“ bleiben sonst unverändert.
- **Progressionswelle:** Die fünfte Woche jeder 5-Wochen-Welle war bisher die Entlastungswoche und damit ohne Steigerung.
  Sie bleibt ohne Steigerung (hält das Niveau, `waveHold`), ist aber nicht mehr leichter – sonst würde die Progression
  ohne Pause steigen.
- **Fehlende Anstrengung:** Einträge ohne Dauer oder Anstrengung zählen für die Auslöser mit den geplanten Werten (eigene
  Einheit: Grund-Zielanstrengung und geplante Dauer, Verein: 6 und die Vereinsdauer), als „zu hart“ zählen sie nie. Die
  gespeicherten Einträge bleiben unverändert.

- **Tests angepasst, mit Begründung:** Der Kern-Test der Entlastungsregeln prüft jetzt die 26. Woche, die 20-%-Schwelle
  und geschätzte Einträge. Sieben Tests zu anderen Themen (Rundenzahlen, Intervalle, Federn & Antritt, Entlastung von
  Hand, Kraftprogression über 40 Wochen) setzten voraus, dass der 2.11.2026 die 5. Planwoche und damit Entlastung ist;
  sie behalten diesen Takt als Testaufbau (`app({ every: 5 })`), geprüft wird dort weiter dasselbe. Ein Test zur
  Gewichtsübernahme schaltet neben der Entlastung auch die fünfte Wellenwoche ab.
  Drei Kraft-Tests, die den Entlastungstag schon bisher abschalteten, schalten auch die fünfte Wellenwoche ab.
  Tests 408 (1 neu).
- **Baseline geändert:** nur das Profil mit dem 6-Wochen-Beweglichkeitsblock (mit und ohne Verlauf): die Woche ab
  26.10.2026 war dort bisher Entlastung (5. Planwoche) und fehlte deshalb in der Liste der geplanten Progressionstage;
  jetzt steht sie drin. Inhalt der Einheiten unverändert, alle anderen Profile identisch.

## Teil 113: Schwerpunkte Ringkontrolle, Ring-IQ und Low Kicks (15.12.2026)

Betreiber 15.12.2026: „Ringkontrolle und Ring-IQ beide“, „Low Kicks setzen und abwehren“ als eigener Schwerpunkt für
Kick Light und K1, keine Notiz-Frage nach dem Sparring.

| Schwerpunkt | Für | Technik-Einheiten | Sparring-Einheiten | Sonst |
|---|---|---|---|---|
| Ringkontrolle / Druck machen | Kickboxen, Boxen, Taekwondo, alle Stufen | Weg abschneiden, Finte, mit dem Jab eröffnen, Körper–Kopf, gegen Größere (TKD: Schiebetritt, gleiche Auslage) | Mitte halten*, Tempowechsel*, Ring abschneiden, Druck & Rückwärts, erster Treffer | Winkelmuster: Kreisen, Shift, hinein hinter dem Jab, L-Step |
| Ring-IQ / den Kampf lesen | alle drei Sportarten, ab Stufe 1 | Finte, Kick antäuschen, gleiche/versetzte Auslage | Lesen dann treffen, Lieblingsaktion*, Falle stellen*, Gegner lenken, Distanz lesen | Frage zu Beginn der Rundenpause nach Partner-, Aufgaben- und Kampfrunden (Bildschirm und Ansage) |
| Low Kicks setzen und abwehren | Kick Light, K1; Erwachsene und Jugendliche; nicht bei Knie, Sprunggelenk, Hüfte | Low Kicks abwehren und antworten* (checken, Bein zurücknehmen, check & return, ab Stufe 1 Cross in seinen Kick*), Low Kick vorbereiten*, Low Kick nach der Hand | Low Kick erkennen*, Low-Kick-Fokus | Winkelmuster „Check und raus“* (Animation), Kraftteil: Standbein, Knie hoch, Hüfte |

\* neu. Alles Neue kommt **nur** über den gewählten Schwerpunkt (`goal`), nie in die automatische Planung – der
Kickbox-Vergleich ist deshalb unverändert. Härte, Menge und Schutzregeln bleiben gleich.

- Sparring-Einheiten: etwa zwei von drei Aufgaben kommen aus dem Schwerpunkt (vor einer Taekwondo-Prüfung haben deren
  Partnerformen Vorrang).
- Neue Abwehr „Cross in seinen Kick“ mit Erklärung unter „Begriffe“.
- „Was ist neu“ 14 mit den Neuerungen vom 14. und 15.12.
- 23 neue Ansageteile (Aufgaben, Abwehr, Muster, die vier Fragen; dazu einige Dosierungen, die die Stichproben vorher
  nicht trafen); die vorhandenen Clips sind Byte für Byte gleich.
- Tests 409 (1 neu). Angepasst, mit Begründung: „Was ist neu“ folgt dem neuen Text; die Auswahl-Liste aus Teil 105
  enthält die zwei neuen Schwerpunkte; der Test der Fokus-Reihenfolge zählt die Schwerpunkt-Themen (`goal`) nicht mit,
  weil sie nie in der automatischen Reihenfolge kommen; die Größengrenze der Sprachpakete steigt von 10 auf 11 MB – das
  englische Paket liegt jetzt bei 10,2 MB, und seit Teil 111 wird es nur einmal je Sprachstand geladen, nicht mit jedem
  App-Update.

## Teil 114: Coach-Ansagen in der Ausdauer, weitere Einheit am Tag, Rückblick, neue Kicks (15.12.2026)

Betreiber 15.12.2026: Kombis beim Schattenboxen „wie im Rundentimer“, „Zusatzeinheit“, Rückblick „falls möglich auch eine
messbare Metrik“, „falls es weitere Kick-Techniken gibt, die wir einbauen sollen, auf geht's“.

- **Coach-Ansagen in den Ausdauer-Teilen:** Schattenboxen und Sandsack „nach Vorgabe“ (auch auf Distanz und maximal) rufen
  in den Arbeitsphasen Kombis der eigenen Stufe zu – alle 8 / 6 / 5 s wie die Coach-Ansagen des Rundentimers, auf dem
  Bildschirm und als Ansage (sonst ein kurzer Ton). Die Beschreibung sagt jetzt, was „nach Vorgabe“ heißt.
- **Weitere Einheit am Tag:** Unter dem Tag „+ Weitere Einheit“ (bis heute, nicht in einer Pause): Art (Technik,
  Kondition, Sparring, Kraft, Ausdauer, Mobility), Dauer, Anstrengung, Notiz, bei Ausdauer die Strecke. Heute zusätzlich
  „Mobility geführt“ (≈ 10 Min., die geführte Mobility aus dem Winter Arc) – sie trägt sich am Ende selbst ein. Diese
  Einheiten (`xtra`) zählen als Training und für die Belastung; die geplante Einheit des Tages bleibt offen
  (`mainOwn`). Der Plan selbst bleibt eine Einheit pro Tag.
- **Behoben:** Ein freier Lauf verlor bei jedem Laden seine Kennung (`run: "free"`) – beim Bearbeiten fehlte dann das
  Feld für die Strecke.
- **Rückblick eines Schwerpunkts:** Beim Wählen „Wie sicher fühlt sich das gerade an? 1–5“ (überspringbar), nach den
  4 Wochen dieselbe Frage. Gemessen: wie viele Schwerpunkt-Einheiten erledigt wurden, und die Kraftübungen der Themen
  des Schwerpunkts – bester Satz der ersten Woche (mit bis zu einer Woche davor) gegen die letzten zwei Wochen, höchstens
  zwei. Steht auf der Karte nach den 4 Wochen und im Profil beim letzten Schwerpunkt; „4 Wochen weiter“ startet mit der
  End-Einschätzung.
- **Neue Kicks (WAKO-Regeln):** Low Kick innen (Kick Light, K1), Calf Kick (nur K1 – im Kick Light sind Tritte unter
  dem Knie verboten), Sidekick Kopf, Außen-Sichelkick Kopf, Switch-Roundhouse Körper (ab „Kurze Kombinationen sicher“),
  Innen-Sichelkick Kopf (ab „Längere Kombinationen sicher“). Jeder mit Seite, flüssigen Übergängen, Animation, Erklärung
  unter „Begriffe“ und Ansage; Knie/Sprunggelenk: keine Low Kicks innen, Calf Kicks und Sichelkicks; Hüfte: kein Kopf-
  oder Sichelkick; Kinder: keine Sichelkicks. Auch für eigene Kombinationen wählbar.
- **Tests 410** (1 neu). Angepasst, mit Begründung: der Test „jeder Kick nennt sein Ziel“ kennt die Wade als Ziel (Calf
  Kick); der Test der flüssigen Übergänge kennt die neuen Eröffnungen aus der Distanz (Low Kick innen, Calf Kick,
  Sidekick Kopf, Außen-Sichelkick); der Test der Vorbereitung verglich die ersten vier Techniken als Text und hielt nur,
  solange die zufällige Kombination keine Technik doppelt hatte – er vergleicht jetzt die Kombination des Schritts im
  Arbeitstempo und die einzelnen Techniken des ersten Schritts.
- **Baseline geändert:** alle Profile ab „Kurze Kombinationen sicher“ (22 von 24 Profilläufen mit Verlauf): die neuen
  Kicks kommen in die Kombinationen (Switch-Roundhouse 25-mal, Sidekick Kopf 7-mal, Low Kick innen 5-mal, Außen-Sichelkick
  2-mal), und weil die Kombinationen zufällig gebaut werden, verschiebt sich dahinter die Auswahl (andere Kombis, Übungen,
  Dosierungen). Profile auf „Grundlagen festigen“ sind unverändert.
- 58 neue Ansageteile (die Kicknamen mit vorne/hinten/verbunden); die vorhandenen Clips sind Byte für Byte gleich, das
  englische Paket hat 10,4 MB.

## Teil 115: Coach-Ansagen in der Ausdauer langsamer (15.12.2026)

Betreiber 15.12.2026: „die Frequenz bei den Ausdauer-Ansagen ist viel zu schnell – Zeit zwischen den Kombos an der Anzahl
Aktionen orientieren, pro Aktion 2–3 Sekunden, bei 8 Aktionen 16–20 Sekunden; es muss ja vorgelesen werden und dann erst
ausgeführt.“

- Die nächste Kombi kommt nach 2–2,5 s je Aktion der gerade angesagten Kombi (gezählt wie die Stufen: Techniken ohne
  Schritt), mindestens 6 s – bisher fest alle 8 / 6 / 5 s.
- Die Coach-Ansagen des freien Rundentimers genauso (Betreiber: „ja“) – bisher alle 8 / 6 / 5 s je Stufe.
- Der Test aus Teil 114 prüft jetzt den Abstand je Aktion und einen laufenden Ausdauer-Teil über zwei Minuten (vorher: fester Abstand 6 s); ein neuer Test prüft den freien Rundentimer über knapp zwei Minuten. Tests 411.

## Teil 116: Ausdauer-Ansagen kürzer und ruhiger, Aufräumen (15.12.2026)

Betreiber 15.12.2026: „Außerdem werden die Kombinationen immer noch viel …“ – auf Nachfrage „zu schnell und zu lang“, bei
„Ausdauer: Schattenboxen/Sandsack nach Vorgabe“; Aufräumen: tote Texte, Test-Hülle, Testlisten bündeln.

- **Kombis in der Ausdauer kürzer:** höchstens 3 Aktionen, ab „Längere Kombinationen sicher“ 4 – die Kombi muss in der
  Bewegung gehört und ausgeführt werden.
- **Langsamer:** 2,5–3 s je Aktion, mindestens 8 s (Teil 115: 2–2,5 s, mindestens 6 s). Der freie Rundentimer bleibt bei
  Teil 115.
- **Aufgeräumt:** 7 ungenutzte Übersetzungen (u. a. vom alten Schalter „Mehr Boxen / Mehr Kicks“: `focusLock`,
  `focusOpt`, dazu `lockedL`, `onbSkip`, `pStage`, `runOpt`, `runQ`, je Deutsch und Englisch, ~1,3 KB – `regionNames`
  bleibt, es wird innerhalb der Übersetzungen selbst benutzt);
  die Hülle `promptsHtml` (die App nutzt `promptsList` direkt; die 10 Prüfungen in den Tests rufen jetzt das).
- **Testlisten gebündelt:** `docs/manuelle-tests.md` mit einer Übersicht der offenen Handtests seit Teil 95, der
  Geräte-Checkliste und den beiden alten Prüfberichten vom 09.11. als Archiv. `geraete-checkliste.md`,
  `release-4-pruefung.md` und `winterarc-mobility-test.md` fallen weg (von Hand löschen – ein ZIP-Upload löscht nicht).
  `technik-fitness-test.md` und `einheiten-progression-test.md` bleiben, weil sie je Repo verschieden sind.
- Tests 411 (der Test aus Teil 114 prüft Länge und Abstand der Ausdauer-Kombis neu); Baseline unverändert.

## Teil 117: Coach-Ansagen höchstens alle 10 Sekunden (15.12.2026)

Betreiber 15.12.2026, 19:22: „Die Kombinationen werden immer noch viel zu schnell erstellt. Alle 10 Sekunden maximal
eine.“

- Abstand zur nächsten Kombi mindestens 10 s, bei längeren Kombis 2,5–3 s je Aktion (4 Aktionen: 10–12 s) – in den
  Ausdauer-Teilen und im freien Rundentimer gleich (Teil 116: mindestens 8 s in der Ausdauer, 6 s im Rundentimer).
- Die Länge bleibt wie in Teil 116 (höchstens 3 Aktionen, ab Stufe 2 4).
- Die Tests aus Teil 114 und 115 prüfen die neue Untergrenze von 10 s. Tests 411, Baseline unverändert.

## Teil 118: Coach-Ansagen in der Ausdauer – die eigentliche Ursache (15.12.2026)

Betreiber 15.12.2026, 19:54: „Hat nicht funktioniert – er macht das nur alle 5 Sekunden. Bitte prüfe die Logik und gehe
auf Nummer sicher, dass 10 Sekunden gewartet wird.“

- **Ursache (bestätigter Fehler):** Der Ausdauer-Block ist ein Rundenblock. Im Trainingsmodus läuft er deshalb über den
  Rundentimer, nicht über den Übungstimer. Der Rundentimer nahm für die Coach-Ansagen den Abstand der „Federn &
  Antritt“-Kommandos (3–5 s). Teil 114–117 hatten nur den Übungstimer und den freien Rundentimer geändert und geprüft.
- **Behoben:** Der Rundentimer nimmt für Coach-Ansagen denselben Abstand (mindestens 10 s, 2,5–3 s je Aktion).
- **Zusätzliche Sicherung:** eine gemeinsame Uhr für alle Coach-Ansagen (Ausdauer als Übung oder als Runde, freier
  Rundentimer): nie zwei innerhalb von 10 Sekunden nach der Uhrzeit, egal welcher Weg fragt.
- Neuer Test „Teil 118“: Grundlagenausdauer und Intervalle als Runde, drei Minuten im Rundentimer – kein Abstand unter
  10 s; dazu die Uhr-Sicherung. Der Test aus Teil 114 lässt die Uhr jetzt mitlaufen (sonst hält ihn die neue Sicherung
  an). Tests 412, Baseline unverändert.

## Teil 119: Freier Rundentimer getrennt – kurze Kombis, schneller (15.12.2026)

Betreiber 15.12.2026, 21:16: „Meinst du, es ist sinnvoll, beim freien Rundentimer auch so lange zu warten? Ich hätte für
den freien Rundentimer eher gesagt maximal 3er-Kombis und dafür schneller. Kann man das trennen?“

- **Freier Rundentimer mit Coach-Ansagen:** Kombis mit höchstens 3 Aktionen, die nächste nach 2–2,5 s je Aktion,
  mindestens 5 s (2 Aktionen: 5 s, 3 Aktionen: 6–8 s). Die 10-s-Sperre der Ausdauer gilt hier nicht mehr.
- **Ausdauer-Teile** (als Übung oder als Runde im Trainingsmodus) bleiben wie in Teil 118: höchstens 3 Aktionen
  (ab Stufe 2: 4), mindestens 10 s, mit der gemeinsamen 10-s-Sperre.
- Der Test aus Teil 115 prüft den freien Rundentimer jetzt mit höchstens 3 Aktionen und 5 s Mindestabstand; die Zahl
  der Aktionen liest er aus der App (`callN`) statt aus dem angezeigten Text – beim ersten Prüflauf zählte er
  „Sidekick mit Nachstellschritt“ fälschlich als Schritt. Mit 7 Startwerten geprüft. Tests 412, Baseline unverändert.

## Teil 120: Zuhause/Garage, Stuhl und kleine Gewichte, Körpergewicht in Stufen, Kontrast (16.12.2026)

Betreiber 16.12.2026: Alltagsgegenstände zu Hause nur mit echtem Trainingseffekt (Stuhl, Couch, kleine Wasserflaschen –
kein Rucksack, kein Ersatz für Springseil oder Klimmzugstange); „Zuhause / Garage“ und „Halle / Trainingsraum“ nach
Platz; Dips nur mit den Händen auf der Sitzfläche eines Stuhls; „grundsätzlich alle möglichen plyometrischen
Bewegungsformen … als Steigerungsform“, Klimmzug-Griffe, Brücke; Stufe „automatisch + Knopf … durch den Fitnesstest“;
„immer zuerst eine Plyo-Übung und danach die jeweilige nicht Plyo-Übung dazu zum Auspumpen“.

- **Ortsnamen:** „Zuhause / Garage“ (wenig Platz) und „Halle / Trainingsraum“ (viel Platz, ab etwa 8–10 m freier
  Laufstrecke), in der Beschreibung erklärt. Zu Hause mit Sprüngen in der Einheit: Hinweis, auf hartem Boden eine Matte
  unterzulegen.
- **Neue Geräte (nur zu Hause):** „Stabiler Stuhl / Couch“ und „Kleine Gewichte (z. B. Wasserflaschen)“. Übungen:
  Step-ups auf den Stuhl, Hip Thrust an der Couch, Trizeps-Dips am Stuhl (Hände auf der Sitzfläche), Außenrotation im
  Seitliegen, Y-T-W-Heben, Handgelenk-Curls. Kleine Gewichte: Wiederholungen statt Kilo.
- **Stufenleitern** (`src/app/12b-ladders.js`): Liegestütz (Wand → kniend → normal → eng → Füße auf dem Stuhl →
  Archer), Kniebeuge (Körpergewicht → Split Squat → Bulgarian → einbeinig halbe Tiefe), Klimmzug (Hängen → negativ →
  Klimmzug, oben wöchentlich wechselnd Ober-/Untergriff/eng), Brücke (Glute Bridge → einbeinig → Tischbrücke → Brücke),
  Beinheben (liegend → hängend Knie → hängend gestreckt), Sprung- und Klatschformen (explosiv → Klatschen → an der Brust
  → hinter dem Rücken; Sprungkniebeuge → Ausfallschritt-Sprünge → mit halber Drehung). Die Stufe kommt aus der eigenen
  Wahl („Leichter“/„Schwerer“ an der Übung) oder dem letzten Fitnesstest (Liegestütz-Wert); ein neuerer Test führt
  wieder. Zweimal hintereinander das Stufenziel geschafft (Anstrengung nicht zu hoch) → Vorschlag der nächsten Stufe.
  Ohne Test und ohne Wahl bleibt die Auswahl der Planung unverändert. Die neuen Formen kommen nur über ihre Leiter.
- **Kontrast:** Vor Liegestützen und Kniebeugen im Kraftblock steht die passende Sprung- bzw. Klatschform (3–5
  explosiv, direkt danach die Kraftsätze). Nicht für Kinder und Jugendliche, nicht in Entlastung, Tapering, Erholung oder
  bei körperlicher Arbeit, nicht wenn die Einschränkungen den Sprung ausschließen.
- 26 neue Übungen (IDs 152–177, angehängt), alle mit Skizze und Technikhinweisen. Tests: der ID-Test erwartet 178
  statt 152, der Onboarding-Test den neuen Ortsnamen; neuer Test „Teil 120“. Tests 413. **Baseline geändert:** in 6
  Einheiten steht vor Liegestütz bzw. Kniebeuge jetzt die Kontrastform (`pre`), sonst identisch.

## Teil 121: Aufbau der Kraft-Einheit – Aktivierung, Plyo, Kraft, Finisher, Halten (16.12.2026)

Betreiber 16.12.2026: „Warm-up, dann kurze Aktivierung, dann Plyo-Teil mit so viel Wdh. wie möglich, dann normale
Kraftübung, am Ende isometrisch zum Abschluss“; „Ausdauer-Finisher nicht ersetzen, nur ergänzen“; „Plyo-Dosis so viele
wie möglich mit richtiger Technik“.

- **Kraft-Einheit (Typ „Kraft“), Erwachsene:** Aufwärmen → **Aktivierung** (3 min, 3 leichte Übungen, mit Band zuerst)
  → **Plyo-Teil** (1 Übung ab 25 min Hauptteil, 2 ab 45 min; „3 × so viele saubere Wdh. wie möglich – Schluss, sobald
  Höhe, Tempo oder Landung nachlassen · 60–90 s Pause“) → Kraft → Ausdauer-Finisher (Minuten unverändert) → **Halten zum
  Abschluss** (3–4 min, 2–3 Halteübungen als Zirkel) → Abhärtung/Cool-down wie bisher.
- **Plyo passend zur Kraftübung:** Split Squats, Bulgarian und Ausfallschritte → Ausfallschritt-Sprünge; Kniebeugen →
  Sprungkniebeugen; einbeinige Kniebeuge → mit halber Drehung; Liegestütz und Drücken → die Klatsch-Form der eigenen
  Stufe. Mit nur einer Plyo-Übung wechseln Beine und Arme von Tag zu Tag. Die ⚡-Zeile aus Teil 120 entfällt in diesen
  Einheiten; kürzere Einheiten und Kraftteile anderer Einheiten behalten sie (jetzt ebenfalls passend gepaart).
- **Nicht:** für Kinder und Jugendliche (Jugendliche behalten „Federn & Antritt“ wie bisher), in Entlastung, Tapering,
  Erholung, bei körperlicher Arbeit, im Fitnessstudio (E60) und wenn die Einschränkungen die Sprünge ausschließen.
  Bei wenig Zeit bleibt die bisherige Kurz-Einheit.
- Die Zeit kommt aus dem Kraftteil; die Zahl der Kraftübungen folgt seinen Minuten (etwa 5 min je Übung).
- **Tests geändert (mit Begründung):** Spieler-Zirkel (der erste Zirkel kann jetzt der Halte-Abschluss mit Seitstütz
  links/rechts sein), Federn & Antritt (Erwachsene haben in Kraft-Einheiten den Plyo-Teil statt der Drills; Jugendliche
  weiter geprüft), Boxen/Kickboxen B7 (die Kraft-Minuten umfassen jetzt Aktivierung, Plyo, Kraft und Halten; Finisher
  unverändert), Sportbezug 7b-2 (Plyo- und Halteteil haben eigene Listen; Kraft-Einheiten haben weniger freie Plätze –
  mind. 3 verschiedene statt 4), Teil 120 (Kontrastzeile nur noch ohne Plyo-Teil), „Was ist neu“ 16. Neuer Test
  „Teil 121“. Tests 414.
- **Baseline geändert:** alle Kraft-Einheiten der Erwachsenen (Aufbau wie oben), dazu 3 Technik-/Pratzen-Einheiten mit
  der gepaarten ⚡-Zeile vor Ausfallschritten. Die Kurz-Einheiten sind unverändert.
- Sprachpakete: 70 neue Sätze (Namen der neuen Übungen, Plyo-Dosis); alle bisherigen Clips unverändert.

## Teil 122: Der neue Aufbau der Kraft-Einheit auch im Fitnessstudio (16.12.2026)

Betreiber 16.12.2026: „Das mit der Krafteinheit soll überall sein, nicht nur in der Halle … vielleicht wäre es sinnvoller,
im Fitnessstudio bzw. bei der Nutzung von Langhantel das daran anzupassen? Oder ist es mit Körpergewicht besser und erst
danach die Geräte?“

- Halle, Zuhause/Garage und Draußen hatten den Aufbau schon seit Teil 121; jetzt hat auch das **Fitnessstudio** den
  Plyo-Teil (die frühere Regel E60 „kein Sprungblock im Studio“ gilt weiter für die „Federn & Antritt“-Drills).
- **Fachlich:** Plyo bleibt Körpergewicht und kommt vor den Gewichten – springen mit Zusatzlast bringt kaum mehr und
  belastet Knie und Rücken bei der Landung deutlich stärker; die schwere Übung danach profitiert von der Aktivierung.
  Gepaart wird mit der Geräteübung: Langhantel-Kniebeuge, Beinpresse und Goblet Squat → Sprungkniebeugen bzw. die Stufe
  der Sprung-Leiter; Bankdrücken, Kurzhantel-Drücken und Brustpresse → die Klatsch-Form der Stufe.
- **Zeit:** zwei Plyo-Übungen erst ab 55 min Hauptteil (vorher 45), sonst eine – so bleiben in einer 60- bzw.
  75-min-Einheit vier Kraftübungen (im Studio inkl. Hüftstreckung: Beinbeuger, rumänisches Kreuzheben oder Hip Thrust).
- Tests: Teil-121-Test prüft jetzt den Plyo-Teil im Studio (Körpergewicht, direkt vor der Kraft) und die Paarung mit
  Langhantel und Bankdrücken; im Studio-Test (18.11.) nur ein Kommentar. Tests 414. **Baseline geändert:** die
  Kraft-Einheiten im Studio (Plyo-Teil) und in der Halle (eine statt zwei Plyo-Übungen, eine Kraftübung mehr).

## Teil 123: Kleiner Plyo-Teil auch bei Entlastung und Erholung (16.12.2026)

Betreiber 16.12.2026 (Bild: Kraft-Einheit „2× 8–10 · Heute ohne Steigerung“ ohne Plyo-Teil): „Kleiner Plyo-Teil bei
Entlastung“, „Plyo auch bei Erholung“.

- In einer **Entlastungswoche** und in der **Erholung nach einem Turnier** hat die Kraft-Einheit jetzt einen kleinen
  Plyo-Teil: **1 Übung, 2 Sätze** („2 × so viele saubere Wdh. wie möglich …“, 3 min), damit die Schnellkraft erhalten
  bleibt. Kein Plyo-Teil im **Tapering** direkt vor dem Turnier (die Kraftsätze sind dort schon explosiv) und **nie nach
  einem KO**.
- Hinweis: Schon geplante Einheiten bleiben, wie sie sind (vom Betreiber so gewählt) – eine vor dem Update geplante
  Einheit bekommt den neuen Aufbau über „Einheit anpassen“ → neu erstellen.
- Tests: Federn-&-Antritt-Test (Entlastungswoche: jetzt ein kleiner Plyo-Teil statt keiner, weiter keine Drills);
  neuer Test „Teil 123“. Tests 415. **Baseline geändert:** die Kraft-Einheiten der Profile in der Entlastungswoche
  („+history“) haben jetzt den kleinen Plyo-Teil.

## Teil 124: Ausfallschritt-Sprünge – Beinwechsel in der Animation (16.12.2026)

Betreiber 16.12.2026: „Bei den Ausfallschritt-Sprüngen werden auf der Animation die Beine nicht gewechselt.“

- Die Animation läuft jetzt in vier Bildern: Ausfallschritt → in der Luft, die Beine wechseln → Ausfallschritt mit dem
  anderen Bein vorn → in der Luft → zurück. Neu dafür: Skizzen mit mehr als zwei Bildern (`seq`, 19b-motion.js); bei
  reduzierter Bewegung zeigen die beiden Standbilder die zwei Ausfallschritte.
- Neuer Test „Teil 124“. Tests 416. Baseline unverändert.

## Teil 125: Skippings mit Schlägen (17.12.2026)

Betreiber 17.12.2026: „Skippings – auf der Stelle laufen und währenddessen nach vorne, oben oder unten schlagen“,
Richtungswechsel „eher alle 20–30 Sekunden“.

- Neue Übung **„Skippings mit Schlägen“** (`cond.skip_punches`, ID 178, angehängt): schnelle, kurze Schritte auf den
  Fußballen am Ort, dazu ohne Pause Schläge in die angesagte Richtung. Kommt in Kondition, Intervallen und Finishern vor
  (etwa jede fünfte Einheit).
- Die App sagt die Richtung an – „Nach vorne“, „Nach oben“, „Nach unten“ – alle **20–30 s**, nie zweimal dieselbe
  hintereinander; bei Schulter-Einschränkung ohne „Nach oben“. Gesperrt bei Knie-, Sprunggelenk- und Hüft-Einschränkung.
  Skizze und Technikhinweise dabei.
- Sprachpakete: die Richtungen und der Name, dazu die Kommando-Wörter von „Federn & Antritt“ (Vor, Zurück, Stopp,
  Wechsel …), die bisher über Musik fehlten; 41 neue Sätze, alle bisherigen Clips unverändert.
- Tests: ID-Test 179 statt 178, der Teil-120-Test zählt nur noch seine 26 Übungen; neuer Test „Teil 125“. Tests 417.
  **Baseline geändert:** die neue Übung liegt im Konditions-Pool, dadurch fallen die Zufallszüge in 90 Einheiten anders
  aus (andere Konditionsübungen in anderer Reihenfolge); Aufbau und Minuten unverändert.

## Teil 126: Kickfolgen-Animation und Grundbelastung +5 % (18.12.2026)

Betreiber 18.12.2026: Das orange Kästchen (Kickfolge) „bitte die Animation dementsprechend anpassen“; „die
Grundbelastung für alles um 5 % erhöhen … die Einheiten etwas anstrengender“ – „Umfang + Dichte“, „fest für alle“.

- **Kickfolgen-Animation:** Zwei Kickbox-Kicks direkt hintereinander (das orange Kästchen) werden ohne Rückkehr in die
  Kampfstellung und ohne Pause gezeigt: Der erste Kick setzt vorne ab (Gewicht über dem Landefuß), der zweite folgt
  sofort. Kick → Schlag bleibt wie bisher. Taekwondo-Serien unverändert.
- **Grundbelastung +5 %** (`BASE_LOAD`, 12-progression.js) – in jeder Einheit, die steigern darf (nicht in Entlastung,
  Tapering, Erholung, nach KO, schwerer Woche …, nicht unter 18), Dauer der Einheit unverändert:
  - Wiederholungsziele mit Körpergewicht und Halteziele +5 % (auf den Grundwert des Ziels; Gewichtsübungen behalten
    ihren Weg über Wiederholungsbereich und Gewicht).
  - **Kein Aufschaukeln:** Was an einem Tag mit Grundbelastung geschafft wurde, zählt für die Steigerung ohne die 5 %
    (Merker `bl` am Ziel) – die Steigerung läuft so schnell wie bisher.
  - Konditions-Intervalle: Arbeit +5 %, Pause −5 % (im Wechsel: gleiche Gesamtzeit) – Text und Timer aus denselben Zahlen.
  - Rundenpausen (Technik/Kondition/Kampf) −5 %, Satzpause 57 statt 60 s, Zirkelpause 86 statt 90 s; die
    Abschlussbewertung wirkt zusätzlich wie bisher.
- „Was ist neu“ 17 (Grundbelastung, Skippings, Kickfolgen).
- **Tests geändert (mit Begründung):** Satzpausen 60 → 57, 50 → 48, 55 → 52 s (Grundbelastung), „Was ist neu“ 17;
  neue Tests „Teil 126“ (Animation) und „Teil 126“ (Grundbelastung). Tests 419. **Baseline geändert:** alle
  steigerungsfähigen Einheiten (kürzere Pausen, Intervall-Zeiten, Ziele, z. T. eine Runde mehr in derselben Zeit).

## Teil 127: Kombis der Woche, Set-ups, Sparring-Hinweis, „Kämpfer mit ähnlichem Stil“ (19.12.2026)

Betreiber 19.12.2026 zu „10 Dirty Striking Secrets“: übernommen 3 (3 Kombis 30× statt 30 Kombis 3×), 8 (Set-ups, nicht
nur Kombos), 4 (leicht sparren außerhalb, härter in der Vorbereitung) und 2 (Kämpfer mit ähnlichem Stil – „extra Punkt
beim Ratgeber mit Fragenkatalog und Vorschlägen“); 6 (Kombis filmen) und 7 (20 Min. früher) nicht.

- **Kombis der Woche auf jeder Stufe:** Was „Grundlagen festigen“ seit dem 01.12. macht (drei Kombinationen pro
  Einheit, die in der Woche wiederkommen), gilt jetzt auch ab „Kurze Kombinationen sicher“ (`wkOn`). Kinder behalten
  ihre Runden. Die übrigen Eigenheiten von „Grundlagen festigen“ (keine Winkelrunde) bleiben bei Stufe 0 (`repOn`).
- **Set-ups:** Ab „Kurze Kombinationen sicher“ trägt jede Kombination der Woche ein festes Set-up davor – Finte, Weg
  abschneiden oder Kick antäuschen (Boxen und bei Knie-/Sprunggelenk-Einschränkung ohne Kick antäuschen); dieselbe
  Kombination bekommt immer dasselbe (`setupFor`). Ein Schwerpunkt mit eigenem Set-up behält seins. Nicht im Taekwondo.
- **Fehler behoben:** Die Kick-Absenkung (`lowerFlow`, Eröffnungsrunde bei 70 %) zählte ein Set-up als Aktion – die
  Ersatz-Kombination wurde eine Aktion zu lang und verlor das Set-up. Jetzt zählt sie ohne und behält es.
- **Sparring-Hinweis:** In Sparring-Einheiten mit Partner: außerhalb der Wettkampfvorbereitung „technisch und leicht
  (etwa 50–60 %)“, in der Vorbereitung (Aufbau/Spitze) „wettkampfnah, aber nur mit Trainer, voller Schutzausrüstung und
  einem Partner deiner Klasse“ (Kinder immer leicht). Nur ein Hinweis – die Härte bleibt Sache des Trainers.
- **Ratgeber „Kämpfer mit ähnlichem Stil“** (`34i-styles.js`): bis zu sieben Fragen (Distanz, Druck/Konter, Hände/Kicks,
  vordere Seite, Körperbau, Tempo, Abwehr – je nach Sportart), ab drei Antworten drei Kämpfer mit Übereinstimmung,
  „Abschauen“, Suchbegriff und passendem Ringzeit-Schwerpunkt, dazu „So schaust du richtig“ und „Frag deinen Trainer“.
  **Gewicht** (Betreiber: „sollte Größe und Gewichtsklasse eine Rolle spielen?“): jeder Kämpfer mit seinem bekannten
  Gewichtsbereich (bis ~64 / 64–80 / über 80 kg); das eigene aus dem letzten Gewichtseintrag bzw. der Klasse des nächsten
  Turniers, sonst eine Frage mehr; zählt so viel wie Distanz oder Druck/Konter. Die Größe steckt in „Körperbau“.
  Listen: Boxen 14, Kickboxen 12 (K1/Kick Light zuerst passend zur Disziplin; Vollkontakt/Leichtkontakt), Taekwondo WT 5
  (ITF mit Hinweis). Stilbeschreibungen in eigenen Worten nach allgemein bekannten Merkmalen; keine Bilder, keine Links;
  nichts wird gespeichert.
- „Was ist neu“ 18 (Kombis der Woche, Kämpfer mit ähnlichem Stil, Sparring).
- **Tests geändert (mit Begründung):** Ratgeber-Kette (neuer Artikel zwischen Begriffe und Ausrüstung), taktische
  Schwerpunkte (das Set-up ist keine Eröffnung – geprüft wird der erste Schlag), Federn & Antritt Jugend (40 statt 20
  Einheiten, damit der Zufall die Prüfung nicht unterschreitet), Grundlagen festigen („Kurze Kombinationen sicher“
  wiederholt jetzt – vorher „bleibt abwechslungsreich“, Betreiber-Entscheidung geändert), „Was ist neu“ 18; neuer
  Test „Teil 127“. Tests 420. **Baseline geändert:** Technik- und Pratzen-Einheiten ab Stufe 1 (wiederkehrende
  Kombinationen mit Set-up) und die Sparring-Hinweise.

## Teil 128: Kämpfer-Stil genauer und „Training danach ausrichten“, Entlastungswoche von Hand (19.12.2026)

Betreiber 19.12.2026: „Kannst du noch mehr Fighter als Referenz nehmen, und vllt noch ein bisschen genauer fragen“.

- **Vier neue Fragen:** Lieblingstechnik (je Sportart: Boxen Jab / Gerade der Schlaghand / Haken / Körperhaken;
  Kickboxen Schläge / Low Kick / Mittelkick / High Kick / Front-Kick / Knie / Drehtechniken; Taekwondo Cut-Kick /
  Kopftritt / Rückwärts- oder Drehtritt), Trefferziel (Körper/Kopf), nach dem Angriff (raus oder zur Seite /
  dranbleiben) und Auslagenwechsel (nicht im Taekwondo, dort ist Wechseln normal). Gewichtung: Technik und „nach dem
  Angriff“ wie Tempo (2), Ziel und Auslagenwechsel 1. Wo ein Merkmal bei einem Kämpfer nicht klar ist, zählt es nicht.
  Jede angebotene Technik hat mindestens einen Kämpfer.
- **Mehr Kämpfer:** Boxen 14 → 24 (u. a. Sugar Ray Leonard, Roy Jones Jr., Marvin Hagler, Bernard Hopkins, Tyson Fury,
  Terence Crawford, Lennox Lewis, Ricky Hatton, Errol Spence Jr., Dmitry Bivol), Kickboxen 12 → 21 (u. a. Semmy Schilt,
  Rico Verhoeven, Sitthichai, Superbon, Masato, Nieky Holzken, Marat Grigorian, Yodsanklai, Andy Hug), Taekwondo WT 5 → 12
  (u. a. Cheick Sallah Cissé, Jaouad Achab, Zhao Shuai, Bianca Walkden, Kim Tae-hun, Hadi Saei, Ulugbek Rashitov).
- Datenform: ein Objekt je Kämpfer (Merkmale, Gewichtsbereich `kg`, Disziplin, „Abschauen“ de/en) statt Liste plus
  eigener Gewichtstabelle. „Gemeinsam“ nennt auch Technik, Ziel, Verhalten nach dem Angriff und Auslage.
- **Training danach ausrichten** (Betreiber: „anhand der Fighter-Auswahl auch sein Training umstellen“): jeder
  vorgeschlagene Kämpfer hat einen Knopf, der den passenden Schwerpunkt für 4 Wochen setzt – auf dem üblichen Weg (`sfAction`
  mit Selbsteinschätzung, laufender Schwerpunkt oder Athletik-Block endet, offene Einheiten neu). Der Schwerpunkt ist das
  erste Merkmal des Kämpfers, dessen Schwerpunkt dir offensteht (Sportart, Stufe, Einschränkungen, Alter): Signatur-Kick
  (High Kick/Kopftritt → Höhere Kicks, Low Kick → Low Kicks), Nah → Infight, Lang → Ferndistanz, Kopfbewegung →
  Headmovement, Konter → Ring-IQ, Druck → Ringkontrolle, Auslagenwechsel → Schwache Seite, sonst Distanzmanagement. Läuft
  der Schwerpunkt schon, steht das statt des Knopfs.
- **Entlastungswoche von Hand** (Betreiber: „manuell die Entlastungswoche beenden können, damit sie erst nach dem nächsten
  Zyklus anfängt oder durch manuelles Auswählen startet“): Im Profil (Training) immer ein Feld „Entlastungswoche“ – auch
  wenn der Hinweis auf Heute ausgeblendet ist: Zustand der Woche, „Entlastung beenden“ (wie „Diese Woche normal
  trainieren“: geplante direkt, schützende nach der Rückfrage) bzw. „Rückgängig“, „Entlastungswoche jetzt starten“ und die
  voraussichtlich nächste geplante. Selbst gestartet (`S.profile.dlOn`, Montage, höchstens 12): Die Woche ist eine
  Entlastung (`why: "man"`), der Zyklus zählt ab der Woche danach neu (`loadAnchor`) – die nächste geplante kommt ein halbes
  Jahr später; wieder beenden stellt den alten Zyklus her. Nicht in Turniervorbereitung (Taper), Erholung oder beim
  Wiedereinstieg nach einer Pause. Beendete geplante: die nächste kommt im nächsten Zyklus (wie bisher). Offene Einheiten
  der Woche werden neu geplant. Backups: `dlOn` wird wie `dlSkip` geprüft (nur gültige Daten). Der Profil-Entwurf erfährt
  beide Änderungen mit (vorher konnte „Diese Woche normal trainieren“ bei offenem Profil-Entwurf überschrieben werden).
- **Darstellung der Antworten** (Betreiber mit Bildschirmfoto: „sieht bisschen doof aus“ – sieben Techniken nebeneinander,
  Wörter in Silben zerbrochen): nebeneinander nur, solange die Beschriftungen passen; vier und mehr Antworten in zwei
  Spalten, lange Beschriftungen eine pro Zeile (`stySegCls`).
- „Was ist neu“ 19: die drei Punkte aus 18 bleiben (Teil 127 kam am selben Abend), der Stil-Punkt erweitert, dazu
  „Entlastungswoche selbst steuern“.
- **Tests geändert (mit Begründung):** Test „Teil 127“ liest Name und „Abschauen“ über die neuen Felder (`f.n`,
  `f.watch`) statt über Listenplätze – gleiche Prüfung, neue Datenform. „Was ist neu“ 4 statt 3 Punkte (neuer Punkt).
  Neue Tests „Teil 128“ (Fragen/Kämpfer, Entlastungswoche von Hand, Training danach ausrichten). Tests 423.
  Baseline unverändert (weder Ratgeber noch das neue Feld ändern Einheiten ohne Antippen).

## Teil 129: Feiertagspaket – Form halten, Express-Einheit, lockere Bewegung, Jahresrückblick, Neustart (21.12.2026)

Betreiber 21.12.2026: „bald kommen die Feiertage, da ist es mit Training schwer“ → Vorschläge 1–5 – „machen wir alles.
aber vllt wäre es sinnvoll es nicht nur Feiertags-Zeitraum zu nennen? für Urlaub würde es doch auch zutreffen“.
Neue Datei `src/app/36b-keep.js` (Texte de/en dort).

- **Form halten** (statt „Feiertags-Zeitraum“; Anlass Feiertage, Urlaub, Reise, Sonstiges): ein Zeitraum (höchstens zwei
  Monate) mit 2 oder 3 Einheiten pro Woche à 20 oder 30 Minuten, „Zu Hause, ohne Geräte“ / „Draußen, ohne Geräte“ /
  „Wie immer“, Vereinstraining pausiert oder läuft weiter. `S.profile.keep` (höchstens 8, Backups geprüft).
  - Plan (`suggestOn`): im Zeitraum nur dessen Einheiten – auf die Trainingstage verteilt, n je 7 Tage über den ganzen
    Zeitraum gerundet (eine angebrochene Woche bekommt ihren Anteil); Reihenfolge Kraft → Technik → Kondition (Kinder und
    Jugendliche Technik zuerst); kein Sparring, kein Mobility-Tag. Überschreibungen (verschoben, hinzugefügt) bleiben.
  - Einheiten: der „Wenig Zeit“-Aufbau (Kraft mit zwei harten Sätzen, Technik mit Intervall-Abschluss) – die Intensität
    bleibt, nur der Umfang sinkt. Bei 20 Minuten Aufwärmen 7/6 statt 12/10 Minuten (sonst bliebe kein Hauptteil). Ort und
    Ausrüstung als Vorgabe (`defLoc`, `defaultEq`), Hinweis in der Einheit.
  - Kein Wiedereinstieg danach (keine Pause), die Wochen-Serie zählt den kleineren Plan.
  - Heute: der laufende Zeitraum immer oben (Ändern, Beenden, Bewegung eintragen), einer in den nächsten 7 Tagen als
    Hinweis; vom 14. bis 27.12. einmal die Frage „Die Feiertage kommen …“ (24.12.–1.1. vorbelegt, „Nein danke“ gilt für
    die Saison). Profil → Alltag & Pausen: Liste und „Zeitraum eintragen“. Beenden: der Zeitraum endet gestern.
- **Express-Einheit**: bei jeder Einheit (außer Mobility, solange nicht begonnen) „⚡ Nur 15 Minuten“, Dauer 15 auch in
  der Auswahl. Aufbau: Aufwärmen 3 · Kraft 4 (zwei Grundübungen, Erwachsene mit der Sprung-/Klatschform davor wie in den
  Krafteinheiten) · drei Runden à 90 s (Kinder bis 9: 60 s), 30 s Pause · Abwärmen 2. Allein (kein Partner), Typ Technik,
  `xp: 1`. Zurück zur normalen Länge mit demselben Knopf.
- **Lockere Bewegung**: unter „Weitere Einheit“ Spaziergang, Rodeln, Eislaufen, Wandern, Schwimmen, Radfahren – ein
  Tipp füllt eine lockere Konditionseinheit (Anstrengung 2, 30 Min.), gespeichert mit `act`; zählt für die Belastung, nicht
  als Einheit des Tages; im Verlauf mit ihrem Namen.
- **Jahresrückblick** (27.12.–10.1., im Verlauf im Dezember und Januar): eigene Einheiten, Vereinstrainings, Stunden,
  Runden, längste Serie, lockere Bewegung, stärkster Monat, Lieblingstag, häufigste Art, Fitnesstest (erster → letzter
  Test des Jahres), Wettkämpfe und Siege, bestandene Prüfungen. Die Karte auf Heute einmal (`yrSeen`).
- **Neustart im Januar** (1.–14.1., ab 3 Einträgen): Fitnesstest und Schwerpunkt prüfen; weg nach einem Test im neuen
  Jahr oder „Später“ (`nyAsk`).
- „Was ist neu“ 20: die vier Neuerungen (ersetzt die Punkte von 19 – Teil 128 ist seit 19.12. auf dem Handy).
- **Tests geändert (mit Begründung):** „Was ist neu“ prüft die neuen vier Punkte statt der alten. Neue Tests „Teil 129“
  (Form halten, Express-Einheit, Bewegung/Jahresrückblick/Neustart). Tests 426. Baseline unverändert (ohne Zeitraum und
  mit Standarddauer ändert sich keine Einheit).

## Teil 130: Oberfläche stark vereinfacht, Tutorial und Hilfe ausgebaut (21.12.2026)

Betreiber 21.12.2026: „jetzt wird es Zeit die GUI STARK zu vereinfachen. ich werde die App heute dem ganzen Verein
veröffentlichen. also GUI leichter. Tutorial stärker und die Hilfen falls nötig ergänzen“ – Antworten: Einheiten-Seite,
Heute, Profil, Einstieg, „du kannst auch mehr verschachteln“; längere Tour, Tipps beim ersten Öffnen, Erste-Woche-
Checkliste, „alles was man nicht will soll entfernt werden können“; Zielgruppe Erwachsene und Jugendliche; ein Paket.
Nichts wurde entfernt – gefaltet oder abschaltbar.

- **Einheit:** jeder Abschnitt der Vorschau gefaltet (`details.block.bfold`): Name, Minuten und die Übungen in einer
  Zeile; ein Tipp öffnet ihn, offen bleibt er über ein Neuzeichnen (`ui.bOpen`). „Wenig Zeit“ und „Nur 15 Minuten“ als
  zwei kleine Knöpfe in einer Zeile, die Erklärung nur, solange einer an ist.
- **Heute (einfache Ansicht):** die Liste der Tage unter der Wochenleiste gefaltet („Die Woche als Liste“); „Deine erste
  Woche“ zuerst, solange sie offen ist (jetzt auch in der einfachen Ansicht), dann die Feiertagskarten.
- **Profil:** oben Über mich, Trainingswoche, Termine & Ziele, Alltag & Pausen (einfach: Fitnesstest, Verlauf), darunter
  gefaltet „Mehr: Ratgeber, App & Daten“.
- **Einstieg:** kleineres Bild; Geschlecht und nächstes Turnier gefaltet unter „Optional“; die Ansicht „Einfach“ ist
  gesetzt, die Wahl gefaltet; der Kasten „Training beginnen“ entfällt (die Tour zeigt es gleich danach).
- **Tour:** zehn statt sechs Schritte – Heute, Wochenleiste, Einheit anpassen, Training beginnen, Abschließen,
  Rundentimer, Profil, Hilfe „?“, Ende (mit „Deine erste Woche“ und „Hinweise & Extras“).
- **Seiten-Tipps** (`18b-tips.js`): Heute, Einheit, Profil, Fitnesstest und Verlauf erklären sich nach der Tour einmal in
  zwei Sätzen unter dem Titel; „Verstanden“ (`tipsSeen`) oder „Keine Tipps mehr“.
- **Deine erste Woche:** neuer Schritt „Eine Sicherung speichern“; „Eigene Kombi“ nur in der ausführlichen Ansicht.
- **Hinweise & Extras** (Profil → Mehr → App & Daten): zusätzlich abschaltbar Seiten-Tipps, Schnellschalter, Wochenfrage,
  Feiertage & Jahreswechsel, „Was ist neu“.
- **Hilfe:** neue Fragen mit „Hinführen“ – Hinweise ausblenden, Feiertage/Urlaub (Form halten), wenig Zeit, wo die
  Übungen sind, Bewegung eintragen; Wege mit „Mehr“ korrigiert.
- „Was ist neu“ 21: „Aufgeräumt“ dazu (Teil 129 und 130 kommen in derselben Woche), 15 Minuten und Bewegung in einem Punkt.
- **Tests geändert (mit Begründung):** Tour-Test 10 statt 6 Schritte (Betreiber: „Längere Tour“); „Was ist neu“ prüft die
  neuen Punkte. Neue Tests „Teil 130“ (2). Tests 428. Baseline unverändert (nur Oberfläche).

## Teil 131: Symbole in der Wochenübersicht als Standard, Ratgeber und App & Daten wieder sichtbar (21.12.2026)

Betreiber 21.12.2026: „ich finde die Symbol-Übersicht über die Wochenübersicht besser, bitte als Standard verwenden“ –
„außerdem dürfen Ratgeber und App & Daten dauerhaft im Profil bleiben“.

- **Profil:** kein „Mehr“ mehr – alle Bereiche in einer Liste (Über mich, Trainingswoche, Termine & Ziele, Alltag &
  Pausen, Ratgeber, App & Daten; einfach: dazu Fitnesstest und Verlauf). Tour, Seiten-Tipp, Hilfe und „Was ist neu“
  nennen die Wege wieder ohne „Mehr“ (Profil → App & Daten → …).
- **Profil eine Ebene tiefer** (Betreiber: „lieber dann unter dem Profil in ‚Über mich‘ da drunter weiter verschachteln.
  also auch Punkte auswählen um dann eine Ebene tiefer zu kommen“, `15d-profsub.js`): jeder Bereich ist eine Liste von
  Punkten, ein Punkt öffnet seine eigene Seite mit „‹ Bereich“ zurück. Über mich: Sport & Gürtel, Technikniveau,
  Persönliches, Einschränkungen. Trainingswoche: Vereinstage, Ringzeit-Tage & Dauer, Trainingsort, Belastung verteilen,
  Schwerpunkt & Block, Entlastungswoche. Termine & Ziele: Turniere & Prüfungen (Winter Arc). Alltag & Pausen: Entspannen,
  Woche/Zeit/Arbeit, Form halten, Pausen & K.o. (Fastenmonat). App & Daten: Ansicht, Stimme & Ton, Meine Kombis,
  Sicherung & Daten, Update, Ringwaage, Hinweise & Extras, Über die App. Die Bedienelemente sind unverändert – jedes steht
  auf genau einer Seite (Test). Sprünge der Hilfe und von „Deine erste Woche“ zu einer Stelle zeigen den ganzen Bereich
  (`ui.profSub = "*"`), damit die markierte Stelle da ist.

- Wochenleiste, Tagesliste und Vereinskasten zeigen in jeder Ansicht die Symbole (🥊 ⚡ 🤼 🏋️ 🏃 🧘 👥) statt der Kürzel
  (TEC, MIX, SPA, STR, CON, MOB, VER) – bisher nur in der einfachen Ansicht.
- Die Kürzel bleiben wählbar: Profil → Mehr → App & Daten → Ansicht → „Wochenübersicht: Symbole / Kürzel“
  (`S.profile.codes`, Backups prüfen nur true/false).
- **Tests geändert (mit Begründung):** „simple view: pictures instead of codes“ erwartete in der ausführlichen Ansicht
  „TEC“ – jetzt das Symbol, „TEC“ nur mit der Wahl „Kürzel“. Test „Teil 130“ prüft statt der gefalteten Profil-Bereiche die
  durchgehende Liste und die Wege ohne „Mehr“. Tests, die einen Profil-Bereich direkt aufrufen, öffnen ihn als ganze Seite
  (`ui.profSub='*'`, 27 Stellen in training.test.mjs, 3 in voice.test.mjs) – gleiche Prüfungen, nur die neue Ebene.
  Neue Tests „Teil 131“ (2). Tests 430. Baseline unverändert.

## Teil 132: Eigene Kombis – vorne/hinten bei jeder Technik, alle Abwehr- und Fußarbeitselemente (21.12.2026)

Betreiber 21.12.2026: „Wenn ich selbst Kombis bauen möchte kann ich nicht bei allen Techniken zwischen vorne und hinten
unterscheiden“ – „Baue auch alle Defensiv- und Fußarbeitselemente dazu, ich möchte komplette Kombis erstellen“.

- **Abwehr** im Baukasten: Abtauchen, Abtauchen nach innen, Abducken, Pendeln, Schulterrolle, Zurücklehnen, Parieren,
  Block, Doppeldeckung, Ableiten, Checken, Kick mit dem Knie stoppen. **Fußarbeit & Finten:** Seitschritt, Schritt vor,
  Schritt zurück, Schräg raus (V-Schritt), Drehschritt, Auslage wechseln, Weg abschneiden, Finte, Kick antäuschen. Im
  Boxen ohne Checken, Knie-Stopp und Kick antäuschen.
- Neu im Technik-Katalog (nur angehängt): `slipin, duck, weave, roll, lean, parry, cover, deflect, check, jam, stepin,
  stepbk, angle, pivot, swst` – jede mit Namen de/en, Erklärung („Begriffe“, unter der Animation), eigener Animation und
  Ansage (12 neue Teile in `tools/voice/phrases.json`, mit `build_voice.py --missing` aufgenommen; die vorhandenen Clips
  bleiben unverändert, en-Paket 10,80 MB). Die automatisch gebauten Kombis wählen sie nie (keine Bewegungsregel).

- Im Kombi-Baukasten ist jede Technik mit Seite in der Vorschau ein Knopf: ein Tipp wechselt V ↔ H (gestrichelt =
  automatisch, durchgezogen = von Hand). Die nächste Technik wechselt danach automatisch weiter (Haken hinten → Uppercut
  vorne). Jetzt auch umstellbar: Sidekick, Hook-Kick, Fußfeger, Sidekick Kopf, Außen-Sichelkick (bisher fest vorne).
  Fest bleiben nur Techniken, deren Seite die Technik selbst ist: Jab/Cross (ohne Seitenzeichen), Nachstellschritt-Kicks
  (vorne), Wechselsprung (hinten), Switch-Kicks (vorne), Drehkicks (hinten), Low Kick innen (vorne).
- Gespeichert als `m.s` neben `m.c` – nur Seiten, die von der automatischen abweichen. `rawSides()` nimmt sie für genau
  diese Folge überall: Liste, Einheiten, Ansagen (auch „Sidekick hinten“), Animation. Backups: Seiten bleiben bei ihrer
  Technik, mit einer unbekannten Technik fällt auch deren Seite weg.
- Neue Tests „Teil 132“ (2). Tests 432. Baseline unverändert (die automatischen Seiten und Kombis sind dieselben).

## Teil 133: Kombis im Stil eines Kämpfers → „Meine Kombis“ (21.12.2026)

Betreiber 21.12.2026: „könnte man vllt durch die Auswahl eines Fighters auch bestimmte Kombinationen, für die die Fighter
bekannt sind, in seinen eigenen Kombinationen-Speicher reinpacken?“

- Jeder Boxer und Kickboxer des Stil-Finders bringt zwei kurze Kombis in seinem Stil mit (`34j-style-combos.js`,
  `STY_CB`) – typische Muster in eigenen Worten, keine Originalfolgen; V/H beziehen sich auf die eigene Auslage (z. B.
  Frazier: Pendeln und Haken; Cro Cop: Low Kick, High Kick hinten; Wallace: Sidekick und Hook-Kick mit dem vorderen Bein).
- Im Vorschlag „Seine Kombis übernehmen (2)“: legt sie eingeschaltet in „Meine Kombis“ (Name „Frazier: Pendeln und
  Haken“, höchstens 40 Zeichen, mit Seiten), doppelte nicht noch einmal. Boxen ohne Kicks; Kombis mit in der Disziplin
  verbotenen Techniken (Low Kick, Knie) fallen weg – passt keine, steht das da. Taekwondo: kein Knopf (kein eigener
  Kombi-Baukasten).
- Neuer Test „Teil 133“. Tests 433. Baseline unverändert.

## Teil 134: Gong auch bei kurz verspätetem Takt (21.12.2026)

Betreiber 21.12.2026: „In manchen Momenten beim Grundlagenausdauer-Training gab es zu und nach Pausen-Timern keinen Gong,
kannst du alles nochmal diesbezüglich prüfen“.

- Ursache: Alle drei Uhren (Rundentimer, Übungstimer, freier Rundentimer) holen verpasste Sekunden nach, wenn das Handy
  die Seite kurz bremst (Bildschirm-Drosselung, Sprachausgabe, viel Arbeit beim Zeichnen). Beim Nachholen blieben sie
  bewusst still, damit nach einem gesperrten Bildschirm keine Gong-Salve kommt – aber schon ab etwa 1 Sekunde
  Verspätung. Ein Pausenbeginn oder Rundenstart, der nur 2–3 Sekunden zu spät bemerkt wurde, blieb so ohne Gong
  (bei langen Ausdauer-Teilen mit Pausen besonders oft).
- Jetzt: Ein Phasenwechsel, der höchstens 5 Sekunden alt ist (`LATE_GONG`), bekommt seinen Gong noch – einmal, nach dem
  Nachholen; beim Rundenstart auch die Ansage der Runde. Ältere Wechsel (gesperrter Bildschirm) bleiben still wie bisher.
- Grenze, die keine App im Browser umgehen kann: Bei gesperrtem iPhone hält iOS die Web-App an – dann gibt es bis zum
  Entsperren keinen Gong. Ringzeit hält den Bildschirm während des Timers wach; nicht von Hand sperren.
- Neuer Test „Teil 134“ (verspäteter Takt bei allen drei Uhren, lange Verspätung bleibt still). Tests 434. Baseline
  unverändert.

## Teil 135: Vier Kombis je Kämpfer (22.12.2026)

Betreiber 22.12.2026: „kannst du bitte die Kombinationen, die man über eine Fighter-Auswahl bekommt, auf 4 Stück
aufstocken? 2 kurze (wie bisher) und die neuen 2 etwas länger, 4–5 Aktionen“.

- Jeder der 45 Boxer und Kickboxer hat jetzt vier Kombis: die zwei kurzen aus Teil 133 und zwei längere mit 4–5
  Aktionen in seinem Stil (z. B. Frazier: Pendeln, dreifacher Haken vorne; Wallace: Finte, drei Kicks mit dem vorderen
  Bein; Cro Cop: Hände, Low Kick, High Kick hinten). Weiter typische Muster in eigenen Worten, Namen höchstens 40 Zeichen.
- Wer schon die zwei aus Teil 133 übernommen hat, sieht „Seine Kombis übernehmen (2)“ und bekommt nur die neuen.
- **Test geändert (mit Begründung):** Test „Teil 133“ erwartet 4 statt 2 Kombis je Kämpfer (Betreiber-Wunsch), prüft die
  Länge der neuen (4–5) und dass sich keine doppelt; dazu das Nachholen der zwei neuen. Tests 434. Baseline unverändert.

## Teil 136: Fighter-Erweiterung – Stil, Grundsätze, Kombis, Drills und Tipps je Kämpfer (22.12.2026)

Betreiber 22.12.2026, Auftrag „Erweiterung der Fighter-Empfehlungen“; Recherche und Konzept im Dokument
„Ringzeit – Fighter-Erweiterung: Recherche und Umsetzungskonzept“ (Quellen nur dort, nicht in der App). Freigabe:
„1, raus mit denen […] 3. habe keinen Verein, mach es halt mit rein / den Rest reinmachen und Feuer frei. auch prod“,
dazu „ok hug tornado ist nicht erlaubt“. Enthält das nicht hochgeladene Teil 135.

- **Fighter-Bereich (Ratgeber → Fighter):** unter jedem Vorschlag vier zugeklappte Abschnitte – Kampfstil, Worauf achten,
  Typische Kombinationen, Taktische Drills (DE/EN). Kein neuer Menüpunkt. Kombis, die die eigene Disziplin, eine
  Einschränkung, das Alter oder das Technikniveau nicht erlauben, stehen ausgegraut mit Grund da („nur in K1 Style“ …).
  Jede Kombi trägt ihre Herkunft: belegt / Bausteine belegt, Reihenfolge abgeleitet / abgeleitet – im Stil von.
- **Daten:** 54 Kämpfer und ein ITF-Wettkampfprofil (`src/app/34k-fighter-detail.js` Logik, `34l`/`34m`/`34n` Daten):
  Stil, 3–5 Grundsätze, mindestens 2 Drills (Solo, Sandsack, Partner), 3 Tipps, 4 recherchierte Kombis
  (`STY_CB` ersetzt die abgeleiteten aus Teil 133/135, neu `STY_TK` für Taekwondo).
- **Raus:** Ulugbek Rashitov, Hadi Saei, Cheick Sallah Cissé (keine belastbare Stilanalyse). Ein gespeicherter
  Fighter-Name, den die App nicht mehr kennt, wird beim Laden verworfen, der Schwerpunkt bleibt.
- **Nicht übernommen (Regeln):** Hug Tornado, gerader Backfist (außer ITF), Clinch, Bein fangen, Halten, Handfallen,
  Ellbogen, Schrägtritt aufs Knie; Souwer-Texte korrigiert (schnelle Hände, Low Kicks statt Knie).
- **Neue Techniken (Katalog angehängt):** `sided` Sidekick defensiv, `legup` Bein bleibt oben (Animation ohne Absetzen),
  `sbf` Backfist gedreht (nur K1). Mit Erklärung, Animation, Sprachclips; nie in generierten Kombis.
- **Training:** „Training danach ausrichten“ merkt sich den Kämpfer (`S.profile.sfF`). Solange sein Schwerpunkt läuft:
  höchstens eine seiner Kombis pro Einheit in einer Schatten-, Sandsack- oder Pratzenrunde (ab 4 Kombirunden immer, bei
  2–3 nur mit Wahrscheinlichkeit n/4 – im Mittel höchstens 1 von 4), Rundenzeile „Im Stil von …“ mit einem seiner Tipps;
  in Sparring-Einheiten eine Aufgabe als Fighter-Drill (Aufgabe `fdrill`, angehängt) – nicht leicht, nicht in der
  Entlastungswoche, nicht vor dem Turnier/in der Erholung, nicht bei „Form halten“. Ladebildschirm: jeder zweite Tipp
  von ihm. Ohne gewählten Kämpfer bleibt alles wie bisher (Baseline unverändert).
- **Tests geändert (mit Begründung):** „Teil 128 Stilfinder“: Taekwondo mindestens 9 statt 10 Kämpfer und Drehtritt-Konter
  → Tazegül (drei Kämpfer auf Betreiber-Wunsch entfernt). „Teil 133“: die recherchierten Kombis (2–6 Aktionen statt
  „2 kurze + 2 mit 4–5“, Herkunftsmarke), neue Frazier-/Cro-Cop-Erwartungen, Hoost in Light Contact 1 statt 0 Kombis;
  der Hinweis „passen nicht zu deiner Disziplin“ wird mit einem Testkämpfer weiter geprüft. Neu: 5 Tests „Teil 136“
  (Daten, Regeln & Schutz, Oberfläche, Training, neue Techniken). Tests 439.

## Teil 137: Fußfeger in allen WAKO-Disziplinen, Box-Baukasten aufgeräumt (22.12.2026)

Betreiber 22.12.2026: „Fußfeger ist bei WAKO überall erlaubt. Sonst nirgends. Ja, räume den Boxbaukasten auf“.

- **Fußfeger:** Die generierten Kombis nehmen den Feger jetzt auch in K1 (vorher „keine Feger in K1“); Boxen und
  Taekwondo kennen keinen. Schutz wie bisher: nicht bei Knie- oder Sprunggelenk-Einschränkung, ab „Kurze Kombinationen
  sicher“. Die K1-Regelkarte nennt „Fußfeger erlaubt“. Superbon bekommt seinen Konter-Fußfeger als dritten Drill
  (Fuß an Fuß, kontrolliert, nicht für Kinder, nicht mit Einschränkung). Im Konzept ist der offene Punkt geschlossen.
- **Box-Baukasten:** nur Schläge, Abwehr und Fußarbeit – keine Kicks, nichts gegen Kicks (Checken, Knie-Stopp,
  Ableiten), kein Kick antäuschen, kein „Bein bleibt oben“, kein gedrehter Backfist; die leere Gruppe „Beine“ samt
  Überschrift entfällt. Eine gespeicherte Kombi mit Kick kommt im Boxen nicht mehr ins Training (vorher rutschte sie
  durch) und trägt in der Liste den Hinweis „Passt nicht zu deiner Sportart oder Disziplin“; im Kickboxen gilt sie weiter.
- **Abhärtung „Rumpf an den Sack“ raus** (Betreiber 22.12.2026: „Die Abhärtung Rumpf an den Sack und anspannen kannst du
  rausnehmen“): wird nirgends mehr geplant. An ihre Stelle tritt „Spannung & Ausatmen“ (Boxen mit Partner weiter die
  Bauchmuskel-Abhärtung) – ausgetauscht erst nach der Auswahl, damit der Rest jeder Einheit genau gleich bleibt. Der
  Katalogeintrag bleibt (`off`), damit ältere Einheiten und Sicherungen sie weiter zeigen.
- **Test geändert (mit Begründung):** „7b B7 Boxen“ erwartet am Sack jetzt „Spannung & Ausatmen“ statt „Rumpf an den Sack“.
  Neuer Test „Teil 137“. Tests 440.
- **Baseline neu aufgenommen (mit Begründung):** In 16 Profil-Läufen steht in der Einheit „T-home“ (mit Sandsack) im
  Abhärtungsblock „Spannung & Ausatmen“ statt „Rumpf an den Sack“; deren Satz-Timer entfällt (die neue Übung hat keinen).
  Sonst ist alles identisch, auch die Kombis (die Fußfeger-Regel für K1 ändert in den Profilen nichts).

## Teil 138: „Meine Kombis“ unter „Über mich“ (22.12.2026)

Betreiber 22.12.2026: „ich würde ‚Meine Kombinationen‘ von App und Daten in ‚Über mich‘ umziehen wollen“.

- „Meine Kombis“ ist jetzt ein Punkt in Profil → Über mich (nach den Einschränkungen) und nicht mehr in „App & Daten“.
  Inhalt und Bedienung bleiben gleich (anlegen, ändern, ein/aus).
- Mitgezogen: die Zeilen der Profil-Übersicht (Über mich: „…, Meine Kombis“; App & Daten ohne), die Hilfe-Antwort
  „Kann ich eigene Kombinationen anlegen?“ und ihr Sprung („Zeig mir wo“) zu „Über mich“.
- **Test geändert (mit Begründung):** „Teil 131 Profil eine Ebene tiefer“ erwartet „Meine Kombis“ jetzt als fünften Punkt
  unter „Über mich“ und nicht mehr unter „App & Daten“ (Umzug auf Betreiber-Wunsch). Neuer Test „Teil 138“. Tests 441.
  Baseline unverändert.

## Teil 139: „Seitschritt, Kick in den Winkel“ mit Switch Kick (22.12.2026)

Betreiber 22.12.2026 (Bildschirmfoto der Winkelrunde): „Kommt der Kick nicht hier mit der falschen Seite? Warum mit dem
hinteren Bein und nicht mit dem vorderen?“ – Entscheidung: Switch Kick, Taekwondo genauso.

- Nach dem Seitschritt zur Seite seiner Führhand traf das hintere Bein seine gedeckte Führhand-Seite, eher Richtung Rücken.
  Jetzt: kurz die Auslage wechseln, dann Roundhouse mit dem jetzt hinteren Bein (dem vorherigen vorderen) in seine
  offene Vorderseite – Kickboxen „Seitschritt, Kick in den Winkel“ (Chips: Jab › Seitschritt raus › Switch-Roundhouse),
  Taekwondo „Seitschritt, Tritt in den Winkel“ (Seitschritt › Stellungswechsel › Halbkreistritt). Texte, Chips und
  Animation (Wechsel, dann Kick) angepasst; wegen des Wechselsprungs nicht bei Sprunggelenk-Einschränkung (wie „Shift in
  den Kick“). Stufe unverändert ab „Kurze Kombinationen sicher“.
- Neuer Test „Teil 139“. Tests 442. Baseline unverändert.
