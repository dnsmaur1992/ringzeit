# Ringzeit Dev – Trainingslogik (Stand 3-U, 03.11.2026; fortgeschrieben bis Teil 99, 14.12.2026)

Kurz und nur das, was die App heute tut. Die Herleitung steht in `data-load-concept.md`, Quellen in `rules-sources.md`.

## Belastung
- Belastung eines Eintrags = **Dauer in Minuten × Anstrengung (1–10)**. Eigenes Training, Vereinstraining und Freie Läufe zählen gleich, alle Sportarten gemeinsam. Eine abgebrochene Einheit zählt mit der angegebenen Dauer.
- Einträge ohne Dauer oder Anstrengung zählen für diese Auslöser mit den geplanten Werten (eigene Einheit: Mitte der Grund-Zielanstrengung und geplante Dauer, Verein: 6 und die Vereinsdauer); als „zu hart“ zählen sie nie (Teil 112).
- Geplante, ausgelassene oder verfallene Einheiten sind keine Einträge und haben keine Belastung. Jede Woche beginnt mit derselben festen Vorlage (Tage und Art).
- Die Strecke eines Freien Laufs wird nur angezeigt (Tempo), sie ändert die Belastung nicht.

## Wann die App „etwas leichter“ plant
1. Geplante Entlastungswoche spätestens in der 26. Woche (ein halbes Jahr) ab Planstart bzw. ab der Woche nach dem letzten Turnier – die Erholungswoche nach dem Turnier ist dort die Entlastung (Teil 112, Betreiber 14.12.2026; vorher jede 5. Planwoche).
2. Die Woche davor war deutlich zu hart (mindestens zwei Einheiten klar über dem Ziel).
3. Die Vorwoche lag mehr als 30 % über dem Mittel der drei Wochen davor (und über 600) – in einer Vorbereitung (Turnier, Gürtelprüfung) schon ab 20 %.
4. Die laufende Woche wird mit dem, was schon war und noch geplant ist, mehr als 30 % (in einer Vorbereitung 20 %) über das Mittel der drei Vorwochen steigen (und über 600). Dann werden nur die noch nicht begonnenen Einheiten leichter; Trainingstage und Art bleiben.
- Nicht in Tapering, Erholungswoche und beim Wiedereinstieg nach einer Pause.
- Das Verhältnis akut/chronisch ist **keine Verletzungsprognose**, sondern nur ein einfacher Auslöser (Quelle T2).

## Der Tag danach
- Jeder Eintrag verteilt seine Belastung auf fünf Bereiche: Beine/Tritte, Schultern/Arme/Schläge, Rumpf, Ausdauer, Beweglichkeit.
- War gestern ein Eintrag mit Anstrengung ≥ 7 und mindestens 0,35 Anteil in einem Bereich, wird die Einheit heute etwas leichter (Zielanstrengung −1, Übungen für diesen Bereich später gewählt). Die App nennt den Grund in „Warum diese Einheit?“.
- Bestehende Schutzregeln (Sparring → Technik nach KO-Sperre, nach Vereins-Sparring, in stressiger Woche, im Ramadan) bleiben.

## Bearbeiten und Löschen
- Einträge lassen sich ändern (Sportart, Art, Dauer, Anstrengung, Strecke, Notiz) und löschen.
- Ändert sich dadurch der Zustand der Woche, werden die noch nicht begonnenen Einheiten bis Sonntag neu erstellt. Begonnene und abgeschlossene Einheiten bleiben unverändert.

## Level
- Technikniveau (Grundlagen/Geübt/Erfahren) wird je Sportart bzw. WT/ITF nach bereits im Verein erlernten Techniken gewählt. Es wird durch keinen Fitnesswert gesperrt. Die vier körperlichen Testbereiche steuern getrennt die Dosierung; die Technikbewertung im Test bleibt eine Verlaufsinformation. Full Contact und K1 sind nicht mehr an das Level gebunden, nur an das Mindestalter (15 Jahre).

## Dosierung und Timer
- Jede zeitbehaftete Übung hat eine strukturierte Verordnung (`core/prescription.js`). Dosierungstext, Timerphasen und Zeitangaben werden daraus abgeleitet – es gibt keine zweite Zahlenquelle.
- Halten je Seite: erst Seite 1, 5 s Wechsel, dann Seite 2. Einbeinstand mit Kick-Hold im Kraftblock: ein Satz = erst links, dann rechts („3 × 30 s pro Bein“ = 3 Sätze).
  Seit Teil 96/97: Seitstütz und Copenhagen Plank laufen wie die einbeinigen Halteübungen – links (Stoppuhr), **10 s**
  Seitenwechsel (Zeit zum Umlegen), rechts (Stoppuhr), erst dann der nächste Satz bzw. die nächste Übung. Beide Seiten
  werden eingetragen (`rL`/`rR`), für Satz und Verlauf zählt die **schwächere** Seite (`r`); ein Satz gilt erst mit beiden
  Seiten als erledigt. Timer der Planansicht und Trainingsmodus zeigen gleich „Links · Seitenwechsel · Rechts“.
  Zwischen zwei Abhärtungssätzen heißt die kurze Lücke „Pause“, zwischen den Nacken-Richtungen „Positionswechsel“ –
  „Seitenwechsel“ nur, wo wirklich die Seite wechselt.
- Intervalle („3 × (20 s / 10 s)“), Wechsel (Seil, Rudergerät, Laufband: „2 Min. im Wechsel“ = 30 s zügig / 30 s locker) und Kick-Halten (Durchgänge je Seite, bis ca. 4–5 Min. gefüllt sind) laufen genau so im Timer.
- Mobility: „je Übung ca. 3–4 Min., Halteübungen 60–90 s“; Halteübungen nennen ihre Gesamtzeit aus dem Timer.
- Full-Contact-Abhärtung: harte Stufe mit eigener Zahl (z. B. Faust-Stütz 3 × 30–45 s, Knöchel-Klopfen 45 s pro Hand, Schienbein-Checks 3 Durchgänge); der Timer folgt dem Text.
- Explosive Sätze ohne Gewichte nehmen Schnellkraftübungen (3–5 Wdh.); „langsam (3 s ab)“ gibt es nur in langsamen Kraftblöcken mit schweren Wiederholungszahlen.
- Übungen haben stabile Text-IDs (`str.plank` …); gespeicherte Einheiten und der Verlauf mit alten Zahlen-IDs werden beim Laden umgeschrieben.

## Boxen

Seit 4b regulär wählbar (Hauptsport im Profil/Onboarding, Sportwahl je Einheit). Maßgeblich ist das Alter nach Kalenderjahr: DBV-Klassen U13 (10–12), U15 (13–14), U17 (15–16), U19 (17–18), Erwachsene (19 bis zum Jahr des 40. Geburtstags); ohne Geburtsjahr gelten Erwachsene. Ohne Turnier trainiert die App Runden von 3 min (Erwachsene, U19), sonst in der Rundenlänge der Klasse (U13 1 min, U15 1,5, U17 2); über 40 gilt 3 × 2 min als Trainingsstandard („kein offizielles DBV-Format“). Vor einem Turnier gilt das Format der Altersklasse (3 Runden, 1 min Pause). Regeln werden nur verlinkt (WKB-PDF).

- **Techniken:** nur Schläge, Meiden, Parieren, Seitschritt. Mehr Beinarbeit und Meiden: eigene Runden „Beinarbeit“ und „Meiden & Kontern“; Meiden hat immer eine Gegneraktion (vorgestellt oder vom Partner), keine zufälligen Blocks.
- **Partnertage:** Aufgabensparring. „Freies Touch-Sparring“ (30–40 % Schlaghärte, Partner und volle Schutzausrüstung) höchstens einmal je Einheit, ab Fortgeschritten, nie für Kinder, nie in Tapering-/Erholungswochen oder bei K.o.-Sperre; Hinweis „nur nach Absprache mit deinem Trainer und unter Aufsicht“. Kinder trainieren ohne Partnersparring.
- **Statt Abhärtung:** Block „Handgelenk & Griff“ (6 min): Handtuch auswringen und Faustschluss immer; dazu je nach Alter, Level, Einschränkung und Ausrüstung eine weitere Übung. Kinder nur Handtuch und Griff.
- **K.o.:** Sperre 30 Tage (nur Solo ohne Treffer), Hinweis auf Steigerung bei Wiederholung (§89) und Stufenplan (Anhang 5); keine automatische Stufensteuerung, keine medizinische Bewertung.


## Abschlussbewertung und nächste Einheit (09.11.2026, ersetzt die frühere Zweimal-„Zu leicht“-Schleife)

Die fünf Emojis am Abschluss sind verpflichtend. Zusätzliche Fragen pro Übung und die separate
Dreierauswahl entfallen. Die genaue RPE-Skala bleibt alternativ nutzbar (1–2, 3–4, 5–6, 7–8, 9–10).

| Bewertung | Planungsimpuls |
|---|---|
| Sehr locker | automatisch +10 % |
| Locker | automatisch +5 % |
| Fordernd | Beibehalten (Vorauswahl) oder +5 % |
| Hart | Beibehalten (Vorauswahl) oder −5 % |
| Am Limit | Beibehalten (Vorauswahl) oder −10 % |

- Ein Wechsel des Emojis setzt die Zusatzentscheidung auf Beibehalten zurück.
- Gilt getrennt nach Sport/Stil/Disziplin, Einheitstyp und körperlicher Ausgangsstufe; Ort und
  Ausrüstung müssen nicht identisch sein. T/C/K/S sind unterstützt, nicht Lauf, Mobility oder Sparring.
- Der Faktor wird aus der tatsächlich erlebten letzten Einheit fortgeschrieben, auf 0,8–1,2 begrenzt.
  Prozentwerte sind Planungsimpulse für die Dichte, keine gemessenen physiologischen Belastungsprozente.
  Rundenpause = Grundpause / Faktor / Periodisierungswelle, mindestens 30 Sekunden.
  Kraft: Satzpause = 60 / Faktor (45–90 s), Zirkelpause = 90 / Faktor (60–135 s), gerundet.
- Sobald die neue Steuerung aktiv ist, ersetzt sie die unabhängige bisherige Aufwärtskorrektur der
  Pausendichte. Gewichte und Wiederholungen werden nie um Emoji-Prozente erhöht – sie folgen seit
  15.11.2026 den eingetragenen Sätzen (siehe „Kraftziele aus eingetragenen Sätzen“). Bestehende
  Reduktionsregeln bleiben wirksam.
- Automatische Erhöhung nur nach vollständiger, bestätigter Einheit mit positiver Dauer und RPE nicht
  über deren Ziel, außerhalb der Schutzphasen. Abbrüche erlauben ausdrücklich gewünschte Reduktionen.
- Tagesform, Vorbelastung, Entlastung, Wiedereinstieg, Kinder/Jugend, Wettkampfvorbereitung und andere
  bestehende Schutzregeln haben Vorrang. Bei gesperrter Erhöhung wird kein zusätzlicher Druck erzeugt.
- Nach mehr als 42 Tagen ohne passenden Eintrag greift wieder die normale Planung. Alte RPE-Einträge
  und frühere `difficulty`-/`fast`-Daten werden nicht nachträglich als Einverständnis umgedeutet.
- Neuaufbau wendet dieselbe Antwort nicht mehrfach an. Begonnene Einheiten bleiben unverändert;
  unbegonnene werden nach relevanten Verlaufskorrekturen neu erzeugt. Zukünftige Einträge zählen nicht.
- Kern: `src/core/session-progression.js`; Adapter: `effortDoseState` und `applyStrengthRestDose`.

## Technik-Einheiten mit Schwerpunkt (14.11.2026)

Bei Technik geht es um Technik. Jede Technik-Einheit (T) hat deshalb einen **Schwerpunkt**, den die App beim Erstellen
automatisch wählt. Er gibt der Einheit ihren Sinn – Ergebnis ist, dass man diese Technik geübt hat. Er steht nicht als
eigener Text in der Einheit; man erkennt ihn an den Runden und am Kraftblock (Betreiber 14.11.2026).

- **Auswahl:** über die letzten 12 Einheiten ausgeglichen, mit etwas Zufall. Das Profil „Mehr Boxen / Mehr Kicks“ zieht
  Hand- bzw. Kick-Schwerpunkte vor. Knie-/Sprunggelenk-Einschränkung, Disziplin und Level sperren wie bisher
  (z. B. kein Feger mit Sprunggelenk, Knie nur K1).
- **Kickboxen:** Jab als Eröffnung, Doppel-Jab, Erst Körper dann Kopf, Frontkick oder Sidekick als Eröffnung, Kopfkick,
  Feger, Lowkick (KL/K1) oder Knie (K1) zum Abschluss.
- **Boxen:** Jab als Eröffnung, Doppel-Jab, Erst Körper dann Kopf, Haken oder Aufwärtshaken (ab Level 1) zum Abschluss.
- **Taekwondo (WT und ITF):** ein Tritt – Halbkreistritt, Frontkick, Seitwärtstritt, Axttritt, Rückwärtstritt,
  Schiebetritt oder Sicheltritt –, soweit Level, Grad und Einschränkungen ihn freigeben. Etwa drei von vier
  Kombinationen enthalten ihn.
- **Taktische Schwerpunkte (16.11.2026):** *Gegen größere Gegner* (Körpertreffer und Nahdistanz, raus mit
  Seitschritt) und *Gegen kleinere Gegner* (lange Techniken als Eröffnung, nichts aus der Nahdistanz, raus) ab
  Einsteiger; ab Technikniveau 1 *Kick mit Schlag kontern* und *Schlag mit Kick kontern* (Konterrunden mit passenden
  Abwehr-Konter-Paaren, nur Kickboxen; Lowkick-Konter nur KL/K1, nicht bei Knie/Sprunggelenk) sowie *Gegen gleiche
  Auslage* (Führhand führt, Haken außen) und *Gegen versetzte Auslage* (Schlaghand durch die Mitte, Abschluss mit
  Schlaghand bzw. Kick). Boxen ohne Kick-Konter, Taekwondo über bevorzugte Techniken (groß: Vorwärtsschritt, Halbkreis,
  Faust; klein: Front-, Seitwärts-, Schiebetritt, Rückwärtsschritt; gleiche Auslage: Schiebetritt, Wechsel, Sichel;
  versetzte Auslage: Halbkreistritt). Bei vielen Schwerpunkten wächst das Ausgleichsfenster mit, damit jeder dran kommt.
- **Taktik nach Urquidez (Teil 87, 08.12.2026):** zwei weitere taktische Schwerpunkte für Kickboxen und Boxen –
  *Finte, dann die Kombination* (ab Technikstufe 1) und *Den Weg abschneiden, dann treffen* (ab Beginn). Vor jede
  Kombination der Einheit kommt „Finte“ bzw. „Weg abschneiden“; das ist kein Schlag: Bewegungsregeln, Länge (Technikstufe)
  und Seiten sehen die Kombination ohne sie, übernommene Kombinationen anderer Einheiten bekommen die Aktion dieser Einheit
  (und nie eine fremde). Eigene Vorbereitung (Finten im Stand / Seitschritte, dann mit der Kombination). Sparringsaufgaben
  (Kickboxen und Boxen): Finten & Täuschen und Zielschießen (ohne Kraft, auch in Tapering-/Erholungs-/Prüfungswochen),
  Ring abschneiden, Lesen dann treffen und Distanz lesen (ab Stufe 1). Abwehr *Schulterrolle* gegen den Cross ab
  Fortgeschritten (Antwort Cross oder Jab). Partnersparring: Hinweis „Partner als Ecke“ (er nennt nach jeder Runde, was
  durchkam; die Lücke dahinter wird in der nächsten Runde geschlossen). Nicht übernommen (veraltet, riskant oder verboten):
  Abhärtung ohne Schoner, Nackenbrücke auf dem Kopf, Kopfstoß, Gelenk-/Augen-/Kehlentechniken, Einschüchterungs-Tricks,
  Ernährungs- und Laufregeln des Buchs.
- **Kicken nach Wallace, Abwehr nach Urquidez (Teil 88, 08.12.2026):** Schwerpunkt *Kick antäuschen, dann der echte*
  (nur Kickboxen, ab Stufe 1): „Kick antäuschen“ vor jeder Kombination, danach muss ein echter Kick kommen; eigene
  Vorbereitung. Neue Abwehren in der Gegenaktion des Partners: *Kick mit dem Knie stoppen* gegen Front-, Side- und Rundkick
  (ab Wettkampf, nicht bei Knie-/Sprunggelenkbeschwerden, nie Kinder; Antwort Rundkick, Sidekick oder Cross),
  *Zurücklehnen* gegen Jab/Cross (ab Wettkampf; Antwort Sidekick/Frontkick unter die Deckung, Boxen: Cross) und
  *Schräg ausweichen (V-Schritt)* gegen Jab/Cross (ab Fortgeschritten; Antwort Haken, Cross, Rundkick); Boxen zusätzlich
  in den Ausweichrunden. Sparringsaufgaben: Kick antäuschen (Stufe 1), Gegner lenken (Stufe 1, auch Boxen), Distanz halten
  (ohne Kraft, auch Boxen), Kick stoppen & kontern (Stufe 2, nur mit Partner, nicht bei Knie-/Sprunggelenkbeschwerden).
  Nicht übernommen: Partner-Dehnungen mit Druck an der Wand, Nackenbrücken, Sparring auf einem Bein, Kopfstoß.
- **Breite Schwerpunkte in allen Sportarten:** *Beinarbeit* (etwa die Hälfte der Runden nach dem Einstieg sind
  Beinarbeit-Runden) und *Verteidigung & Konter* (Ausweich- und Konterrunden; im Kickboxen mit Partner bekommt jede
  Partnerrunde nach der ersten eine Gegenaktion). Kinder bekommen nur Doppeldeckung, Rausgehen und Block.
- **Am Ende nur Kraft für die Technik:** statt Kondition plus Kraft (bisher ≈ 14–17 Min.) höchstens etwa 10 Min. mit bis
  zu drei Übungen, die genau die Technik des Schwerpunkts stützen (z. B. Lowkick: einbeiniges Wadenheben, Bulgarian
  Split Squats; Sidekick: Einbeinstand mit Kick-Hold, Kick-Halten; Beinarbeit: Wadenheben, seitliche Sprünge;
  Verteidigung: Nackenkräftigung, Dead Bugs). Es gelten Ort, Ausrüstung, Level und Einschränkungen. Drei passende
  Übungen = 10 Min., zwei = 7, eine = 4, keine = kein Block: **die Minuten gehen dann in zusätzliche Technikrunden.**
- Abhärtung bzw. Handgelenk & Griff bleiben, Kondition (C), Sparring (P), Kraft (S) und Mobility (M) sind unverändert.

## Kraftziele aus eingetragenen Sätzen (15.11.2026)

Drei Quellen, drei Aufgaben: **eingetragene Sätze** ergeben den Leistungsstand je Übung, die
**Abschlussbewertung** steuert die Pausendichte und sperrt Steigerungen, wenn es zu hart war, der **Fitnesstest**
legt die Wiederholungsbereiche fest. Das Technikniveau bleibt davon getrennt.

- **Vergleichbar:** gleiche Übung, gleiche relevante Ausrüstung, gleicher Wiederholungsbereich – Ort, Einheitstyp und
  Disziplin egal. Gilt auch, wenn die Emoji-Steuerung aktiv ist (bisher fror sie die Ziele ein).
- **Nachweis:** Einheit abgeschlossen, Anstrengung eingetragen, alle Zielsätze mit Wiederholungen (und Gewicht bei
  Gewichtsübungen). Pro Einheit zählt der schwächste Satz – ein einzelner starker Satz löst nichts aus. Eine Steigerung
  braucht 2 der letzten 3 vergleichbaren Einheiten (höchstens 6 Wochen alt), keine davon über dem Anstrengungsziel.
- **Schritte, immer nur einer:** mehr Wiederholungen bis zur Obergrenze (auf das in beiden Einheiten erreichte Niveau);
  an der Obergrenze +2,5 % Gewicht und zurück an die Untergrenze; ein in allen Sätzen nachgewiesenes höheres Gewicht
  wird übernommen (höchstens +10 % pro Schritt), ebenfalls zurück an die Untergrenze. Höchstens eine Änderung je Übung
  in 14 Tagen. Der bisherige stetige Weg (Ziel im abgeschlossenen Zyklus erreicht → ein Schritt) bleibt bestehen.
- **Ein Hebel:** In einer Krafteinheit mit Steigerung bleibt die Satzpause bei 60 s, der Emoji-Faktor startet wieder
  bei 1; danach darf die Bewertung die Pausen wieder anpassen.
- **Mehrleistung, aber zu hart:** Ziel bleibt, mit Hinweis „Mehr geschafft, aber die Anstrengung war hoch: Ziel bleibt.“
  Zweimal deutlich zu hart (RPE ≥ Ziel + 2) senkt das Ziel (−5 % Gewicht bzw. −1 Wiederholung) – auch in Schutzphasen.
- **Keine Steigerung an geschützten Tagen:** Entlastungswoche, Wiedereinstieg, K.-o.-Sperre, schlechte Tagesform,
  Fastenzeit, harte Woche, Tapering und Erholung, unter 15, Leistungsabfall im Trend, schwere Vorbelastung am Vortag.
  Aufbauphasen dürfen Kraft weiter steigern (wie bisher).
- **Nachvollziehbar und ohne Doppelzählung:** Alles wird bei jedem Planen neu aus dem Protokoll berechnet, nichts
  wird aufaddiert. Begonnene Einheiten behalten ihre Ziele. Code: `strengthTarget`, `applyStrengthRestDose`.
- **Fitnesstest ändert den Wiederholungsbereich (Schritt 2):** Die letzte vollständige Leistung derselben Übung mit
  derselben Ausrüstung (höchstens 12 Wochen alt) wird übertragen statt neu zu beginnen. Mit Gewicht: geschätztes
  Maximum nach Epley aus dem schwächsten Satz, auf den neuen Bereich umgerechnet und auf 0,1 kg abgerundet,
  Wiederholungen an der Untergrenze; höchstens +10 % gegenüber dem bisherigen Gewicht, an Schutztagen oder nach einer
  Einheit über dem Anstrengungsziel gar keine Erhöhung. Ohne Gewicht: die erreichten Wiederholungen, in den neuen
  Bereich eingepasst. Hinweis: „Neuer Wiederholungsbereich: aus deiner letzten Leistung umgerechnet.“ Ohne vollständige
  Leistung beginnt die Übung wie bisher beim Ausgangsziel, ein Gewicht wird nie erfunden.
  Nachgeschärft nach Prüfung (15.11.2026): Die Übertragung erhöht nur, wenn auch eine normale Steigerung erlaubt wäre
  (Schutztage, Leistungsabfall, Reduktionssignal, schwere Vorbelastung, Änderung in den letzten 14 Tagen sperren);
  erhöht sie das Gewicht (bzw. ohne Gewicht die Wiederholungen), gilt sie als der eine Hebel des Tages – Satzpause
  60 s. Liegt im neuen Bereich nur ein älteres Ziel vor, entscheidet die Zeit: die neuere vollständige Leistung im
  anderen Bereich wird übertragen.

## Federn & Antritt (17.11.2026)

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

## Automatische Lastverteilung (18.11.2026, E41–E58)

Code: `08e-load.js`; eingehängt in `rpeRange` und `buildSessionCore` (Zielanstrengung, Hinweis, Extra-Technikrunde), `render` (Neuaufbau nicht begonnener Einheiten mit geänderter Rolle, Dialog), Profil → Training (Schalter, harte Tage), Blatt-Arten `loadask`/`loadhard`.

- **Frage statt Umstellung:** ab 5 Trainingstagen pro Woche (Ringzeit- und Vereinstage zusammen, ein Tag mit beidem einmal) einmal je Überschreiten – nach Tour und „Was ist neu“, nie für Kinder und Jugendliche; bestehende Profile mit ≥ 5 Tagen sehen sie beim nächsten Start. „Aktivieren“ schaltet ein und öffnet die Wahl der harten Tage; „Wie bisher“ lässt alles beim Alten.
- **Schalter** „Automatische Lastverteilung“ unter Profil → Training; aus = alles Neue entfällt, Ringzeit plant wie bisher.
- **Eingeschaltet:** höchstens 3 harte Tage pro Woche; hart zählt nur ein Eintrag (eigen oder Verein) mit Anstrengung ≥ 7. Die harten Ringzeit-Tage markiert die Person (höchstens 3). Würde ein hartes Vereinstraining die 3 überschreiten, wird der nächste markierte, noch nicht begonnene Tag mittel. Ein verpasster harter Tag: die nächste offene Ringzeit-Einheit der Woche wird hart (nie direkt nach einem harten Tag). Eine verpasste mittlere/lockere Einheit: die nächste Technik- bzw. Technik-&-Kondition-Einheit bekommt eine Technikrunde mehr, die Minuten kommen aus dem Abschlussblock (mind. 4 bleiben). Die übrigen Einheiten abwechselnd mittel (bis 6) und locker (bis 4), Mobility bleibt bei 3. Dauer und Art der Tage bleiben; nur dieselbe Woche zählt.
- Die Rolle steht an der Einheit (`ld`); ändert sie sich (Eintrag, verpasster Tag), wird eine nicht begonnene Einheit dieser Woche neu erstellt.
- Hilfefrage „Was ist die automatische Lastverteilung?“. Kickbox-Vergleich unverändert (Schalter aus ist Standard).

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
- **Nachtrag 01.12.2026 – Leichterer Einstieg, Schritt A umgesetzt: die Generatoren folgen der Technik-Einstufung:** techSpec gilt jetzt für Schatten und Sandsack, Partner- und Gruppenblöcke, Distanzrunden, die Vorbereitung auf den Schwerpunkt (sie nimmt aus den Runden der Einheit) und damit für Anzeige und Ansagen. Längen in Aktionen (Schritt raus zählt nicht, eine Taekwondo-Serie mit ihren Teilen): Grundlagen festigen 2–3 (Partner Aufbau 2 → 3), Kurze Kombinationen sicher 3–5 (Partner groß 4–5, erster Block 3–4, kurz 3–4), Längere Kombinationen sicher exakt wie bisher (Kickboxen und Boxen 4–6, Taekwondo 4–6 Chips; Partner Kickboxen 4–6, Boxen/Taekwondo 6–8). Kinder unverändert. Widersprüche: (1) Grundlagen festigen – Light/Full Contact verlangen Höhenwechsel und Kick nicht mehr je Kombination, die Einheit trägt sie; Kopfkick, Körpertreffer, Low Kick (KL/K1) und Knie (K1) trägt die Einheit (die ersten neuen Kombinationen nehmen sie mit, sonst die Abdeckung der Einheit). (2) Das Thema bleibt Regel; höchstens eine Kombination der Einheit gibt es für eine Pflichttechnik auf. Ein Aufbau behält Regel und Eröffnung des Themas (ein Abschluss-Thema bekommt den Abschluss im ganzen Block); geht das nicht, nimmt der erste Block die ganze Kombination langsam – keine neue Kombination, nie länger. Den Doppel-Jab baut Grundlagen festigen aus genau seiner Eröffnung auf. Lässt ein enges Thema nur eine Kombination zu, hat die Einheit eine große, die übrigen Blöcke wiederholen sie. (3) Grundlagen festigen ohne Spinning Hook Kick und Sprungtritte (auch bei hohem Grad); ab Kurze Kombinationen sicher wie bisher eingeplant (ITF ca. 40 %, WT ca. 20 %) – Betreiber 02.12.2026. (4) Wiederholung (Grundlagen festigen): je Einheit drei Kombinationen, die Runde für Runde wiederkehren (Schatten → dieselbe am Sack), zuerst die der anderen Einheiten derselben Woche, die noch passen (Sportart, Disziplin/Stil, Stufe, Thema, Einschränkungen); Partner: die übrigen Blöcke wiederholen die großen Kombinationen, nur eine fehlende Pflichttechnik bekommt einen eigenen kurzen Block. (5) Gegenaktionen: Grundlagen festigen eine angesagte im letzten Block; Kurze Kombinationen sicher keine während des ersten Aufbaus, danach wie bisher (nur die erste große Kombination: im kurzen Block danach bzw. im letzten Block, damit jede Einheit ihre Abwehrarbeit behält). (6) Eigene Vereinskombinationen bleiben unverändert; länger als die Stufe: Hinweis „länger als deine Technikstufe vorsieht“. (7) Neue flüssige Übergänge (Betreiber): High Kick V → Cross, Sidekick V → Roundhouse/High Kick H. Jab → Roundhouse H wiegt bei den kürzeren Stufen weniger (bleibt seltener). Planungslogik 5: nicht begonnene Einheiten werden einmal neu erstellt, begonnene und erledigte bleiben samt Eingaben.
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
- **Nachtrag 04.12.2026 – Kicker-Beweglichkeit (Leicht- und Vollkontakt):** Die Mobility-Einheit ist eine feste Abfolge nach
  dem Muster der großen Kicker (Vorbild Bill Wallace, eigene Umsetzung): warm → ruhig dehnen (halten statt wippen) → Beine aktiv
  heben → Ausholposition und Tritte aus derselben Ausholposition in Zeitlupe. Immer dieselben Übungen, damit der Fortschritt
  sichtbar wird. Jede Kick-Einheit enthält eine Kurzform: Beinpendel im Aufwärmen, Bein-Dehnungen im Cool-down.

## Teil 90: Übungskatalog ergänzt (08.12.2026)

Nur Ergänzungen, keine bestehende Übung oder Regel geändert. Die neuen Übungen gehen in die normalen Zufallsauswahlen
ihrer Kategorie (Kraft, Kondition, Aufwärmen, Mobility, Cool-down) mit denselben Filtern wie alle anderen: Ort, Ausrüstung,
Einschränkungen (Vermeiden-Codes, daraus auch die Körperregionen der Lastverteilung), Technikstufe, Alter. Die festen
Grundübungen der Krafteinheit, die Schwerpunkt-Kraftlisten und die Kicker-Beweglichkeit bleiben, wie sie sind.
- **Auswahl der Inhalte:** was Kampfsportlern oft fehlt und gut belegt ist – seitliche und gegen Streckung arbeitende
  Rumpfkraft (Seitstütz, Bird Dog, Rückenstrecker), exzentrische Kraft der hinteren Oberschenkel (Nordic Curls; gilt als
  wirksamer Schutz vor Zerrungen bei Sprints), einbeinige Stabilität (einbeiniges Kreuzheben), Schulterschutz für viele
  Schläge (Außenrotation), Griff und Rumpf unter Last (Farmer's Walk), Kraft über Kopf (Pike-Liegestütze),
  Unterschenkel-Vorderseite gegen Überlastung (Tibialis), Richtungswechsel (Pendelläufe 5-10-5) und Dehnungen, die nach
  Beinarbeit, Sack- und Pratzenarbeit fehlten (Waden, Gesäß, Oberschenkel vorn, Unterarme, Kindhaltung).
- **Dosierung:** Halteübungen in Sekunden (Seitstütz, Farmer's Walk, Ziel wie bei den anderen Halteübungen nach
  Niveau), Nordics bewusst wenig (3–6 Wdh., langsam ablassen), Außenrotation und Tibialis mit festen höheren
  Wiederholungen (kleine Muskeln, keine Steigerungsziele), Dehnungen mit fester Zeit aus `prescription.js`.
- **Coaching:** jede Übung des Aufwärmens, der Kondition, der Mobility und des Cool-downs hat jetzt drei Hinweise und den
  typischen Fehler im Info-Blatt (ausgenommen die Intervall-Modalitäten und die Schwerpunkt-Vorbereitung, die ihre
  eigene Erklärung haben).

## Teil 91: Stoppuhr und ITF-Inhalte (08.12.2026)

- **Halteübungen als Stoppuhr:** Bisher lief die Zielzeit herunter und wurde eingetragen, auch wenn früher abgesetzt
  wurde – die Steigerung sah immer „Ziel erreicht“. Jetzt zählt die Uhr hoch, zeigt das Ziel, gongt am Ziel und läuft
  weiter, bis „Stopp“ gedrückt wird; eingetragen wird die gehaltene Zeit. Die Steigerung der Halteziele arbeitet damit
  mit echten Werten. Grenze 3 × Ziel (2–5 Min.) gegen eine vergessene Uhr. Nacken-Isometrie bleibt ein fester Countdown.
- **Tul in der Technikeinheit (ITF):** eine Runde pro Einheit (Rundenform, nicht in Partner-Themenblöcken), im Wechsel
  eigenes und nächstes Prüfungs-Tul: einmal langsam Bewegung für Bewegung, dann zweimal im Tempo, mit drei Schwerpunkten.
  Sparring-Einheiten nehmen nie eine Tul-Runde.
- **Grundübungen (ITF):** Saju Jirugi, Saju Makgi und der Stellungs-Drill werden im Aufwärmen bevorzugt (Sportbezug),
  höchstens eine pro Einheit, damit Gelenke und Puls ihren Teil bekommen.
- **Schrittkampf nach Grad:** Sambo (allein) → Ibo → Ilbo → Ban Jayu (ab 5. Kup) → Jayu; Grundregeln (Blick, Distanz,
  ein Konter, beide Seiten) im Artikel.
- **Theorie der Kraft:** pro ITF-Technikeinheit ein Baustein als Hinweis des Tages.

## Teil 92: Dehnungen als Stoppuhr, Tul nur allein (08.12.2026)

- **Dehnungen:** Wie lange gedehnt wird, entscheidet das Körpergefühl – die Vorgabe ist ein Ziel, kein Abbruch. Die Uhr
  zählt hoch, gongt am Ziel und wartet auf „Weiter“. Atmung und lockeres Auslaufen bleiben feste Zeiten.
- **Tul:** nur in Einheiten ohne Partner; mit Partner gehört die Zeit den Partnerformen.

## Teil 93: Formen, Prüfungswochen, Haltezeiten (08.12.2026)

- **Formen (WT und ITF):** eine Runde pro Technikeinheit ohne Partner, im Wechsel eigene und nächste Prüfungsform; sie
  ersetzt zuerst eine Schattenrunde, die Runden des Schwerpunkts bleiben.
- **Prüfungswochen Taekwondo:** die letzten 4 Wochen vor einer geplanten Prüfung – zweimal die Prüfungsform, die
  Partnerformen der Prüfung zuerst (auch vor ihrer normalen Freigabe, denn genau dafür wird geübt), Hinweise auf
  Theorie und Bruchtest. Ohne Zielgrad: der nächste Grad.
- **Haltezeiten:** der Verlauf zeigt die echten Haltezeiten (bester Satz je Einheit), damit die Steigerung sichtbar wird.

## Teil 95–98 (09.12.2026): Einschränkungen, Seiten, Daten

- **Knie/Sprunggelenk und Abhärtung** (Teil 95): Übungen mit Aufprall am Sack (Schienbein am Sandsack, Fußballen am
  Sack) sind als `risky` markiert und entfallen bei Knie-/Sprunggelenkbeschwerden – in allen Sportarten. Stattdessen
  kommt eine ruhigere Abhärtung (z. B. Schienbeine abklopfen; „Rumpf an den Sack“ seit Teil 137 entfernt). Formenrunden (Tul/Poomsae) bekommen bei diesen Beschwerden den
  Zusatz „Sprünge nur andeuten, Stellungen etwas höher“ – die Prüfungsform selbst bleibt.
- **Vorbereitung auf den Schwerpunkt** (Teil 95): Im Schritt „Die Techniken einzeln“ wird jede Technik nur einmal
  genannt (aus Jab, Jab, Cross wird „Jab, Cross“); der zweite Schritt übt die ganze Kombination wie bisher.
- **Seitstütz und Copenhagen Plank je Seite** (Teil 96) – siehe „Dosierung und Timer“.
- **Nicht verfügbare Einträge** (Teil 98): Eine Übung, Runde oder ein Block aus einer Sicherung, den diese Version nicht
  kennt, bleibt an seiner Stelle (Haken und Sätze hängen an der Position „Block.Übung“) und wird als „Übung nicht
  verfügbar“ angezeigt. Er hat keinen Haken, keinen Timer, wird im Training übersprungen und hält die Einheit nicht
  offen; eine unbekannte Runde bleibt eine Runde (freie Runde im Rundentimer). Unmögliche Satzwerte (unter 0, mehr als
  3600 Wiederholungen/Sekunden, mehr als 500 kg) gelten als „nicht eingetragen“ und beeinflussen weder Bestleistungen
  noch Ziele.

## Teil 99: Lange Distanz im Leicht- und Vollkontakt (14.12.2026)

- Nur Light Contact und Full Contact, nur Techniken über dem Gürtel (WAKO); in der App ausschließlich Kickbox-Namen.
- **Techniken** ab „Kurze Kombinationen sicher“: Sidekick bzw. Roundhouse (Körper, Kopf) mit dem vorderen Bein aus dem
  Nachstellschritt. Sie eröffnen eine Kombination; danach folgt der Cross (nach dem Sidekick auch der Kopfkick hinten).
  Nicht mit Knie- oder Sprunggelenk-Einschränkung (kleiner Hüpfer auf dem Standbein), nicht für Kick Light und K1.
- **Schwerpunkte** ab Stufe 1: „Mit Nachstellschritt eröffnen“, „Kick landet, sofort die Hand“ und taktisch „Mit dem
  Sidekick stoppen, dann kontern“ (Partner greift mit Jab, Cross, Frontkick oder Roundhouse an; Stopp mit dem Sidekick
  vorne, dann Cross/Haken oder der hintere Kick).
- **Übungen** (nur LC/FC): Nachstellschritt-Fußarbeit im Aufwärmen, Sidekick gegen Band (Kraft, pro Bein), Schattenkampf
  lange Distanz als ein Teil der Grundlagenausdauer. Bevorzugt werden in LC/FC außerdem Standbein- und Sidekick-Kraft
  (Kick-Hold, Wadenheben einbeinig, Copenhagen, Seitstütz), Kick-Intervalle und leichte Beinarbeit, 90/90-Hüftwechsel,
  Kick-Halten und kontrollierte Beinschwünge.

## Teil 140: Fighter-Vertiefung (22.12.2026)

Grundlage ist das Konzeptdokument „Fighter-Vertiefung“. Freigegeben am 22.12.2026 um 12:54. Entscheidungen von 12:53: Steven López kommt raus; Kombis werden wiederholt, aber nicht zu intensiv; Fighter-Übungen kommen nur, wenn sie dem Gesamtziel dienen; Möglichkeiten erscheinen jeweils mit Ausweichübung.

- **Reihum statt Zufall:** Von den Technik-Einheiten, die eine Fighter-Kombi tragen könnten, tragen sie zwei von dreien, die dritte bleibt frei. Die Kombis kommen nacheinander, so kommt jede wieder. Pro Einheit gibt es höchstens eine.
  - Woche 1 bevorzugt die Schattenrunde, Woche 2 den Sandsack, ab Woche 3 die Pratzen.
  - Gezählt wird ab dem Start des Schwerpunkts, mit den Markierungen `fdq`/`fdp`/`fdx` an der Einheit.
- **Drills:** Sie kommen reihum. Pro 4-Wochen-Schwerpunkt sind höchstens 3 Drills eines Fighters in der Rotation. Der Modus folgt der Woche: Woche 1 solo, Woche 2 Sandsack, ab Woche 3 Partner, aber nie mehr, als die Einheit hat.
- **Ruhe:** In der Entlastungswoche, im Taper, in der Erholung, in der Prüfungsphase und bei „Form halten“ gibt es keine Fighter-Inhalte. Das gilt jetzt auch für die Kombis; vorher galt es nur für die Drills.
- **Übungen:** Eine Übung pro Einheit kann eine Fighter-Übung werden, und das nur in jeder zweiten Einheit, in der es möglich wäre.
  - Getauscht wird nur innerhalb derselben Art.
  - Die Fighter-Übung muss dem Ziel dienen. Das heißt: Sie steht in FOCUS_STR, SPORT_FOCUS oder der Kicker-Beweglichkeit. Außerdem muss sie zu Ort, Ausrüstung, Einschränkungen und Alter passen (`okEx`).
  - Passt sie nicht, kommt ihre Ausweichübung oder gar nichts.
  - Unangetastet bleiben die Grundübungen, die Kraft des Technik-Schwerpunkts, die feste Reihenfolge der Kicker-Beweglichkeit, die Vorbereitung und die Intervallformen.
- **Neue Übung** `mob.chair_side_kick` (Katalog-Id 179): Sidekick über den Stuhl, nach Vorgabe des Betreibers. Sie kommt nur zu Hause, mit Stuhl und nur über den Fighter-Schwerpunkt (Wallace). Nicht mit Hüft- oder Knieeinschränkung, nie im Boxen. Ausweichübung: Ausholposition halten.
- **Tipps:** Der Tipp einer Fighter-Kombirunde gehört zu genau dieser Kombi (`FD_CT`). Ohne eigenen Tipp bleibt einer seiner allgemeinen Tipps.
- **Vorbereitung:** Sie nennt einen seiner „Worauf achten“-Punkte, an jedem Tag einen anderen.
- **Seiten:** Die Seiten einer Fighter-Kombi gelten nur, solange sein Schwerpunkt läuft.
- **Fragebogen:** Ein Merkmal, das beim Fighter nicht belegt ist, zählt halb statt gar nicht. Angezeigt wird „passt in x von y Merkmalen“. Bei Gleichstand gewinnt der Fighter mit mehr bekannten Merkmalen.
- **Oberfläche:**
  - Auf „Heute“ erscheint der Hinweis „Im Stil von … · Woche x von 4 · noch n Tage“. Er öffnet das Profil mit „Schwerpunkt ändern“ und „Schwerpunkt beenden“ (mit Rückfrage).
  - Die Einheit zeigt die Zeile „Fighter heute“.
  - Das Profil hat 6 Abschnitte: dazu kommen „Fighterspezifische Trainingsübungen“ (jeweils mit Ausweichübung und den Möglichkeiten) und „Quellen“ (Links mit `rel="noopener noreferrer"`, belegt/prüfen).
  - Nach der ersten Fighter-Wahl erscheint einmal ein Satz dazu.
- **Lesetext WAKO-Disziplinen:** K1 Style ab 01.01.2027 ohne Clinch und Halten (Beschluss vom 20.03.2026).

## Teil 141: Athletik-Profil des Fighters (22.12.2026)

Auftrag des Betreibers vom 22.12.2026 (20:07/20:09): Je nach Fighter sollen die Einheiten Vorrang bekommen, die am meisten bringen. Infight heißt mehr Kraft, Beinarbeit mehr Ausdauer, Beweglichkeit mehr Mobility. Kein Konzeptdokument, direkt umsetzen.

- **Profil aus den Merkmalen (`fdAp`), abgeleitet, ohne eigene Quelle:**
  - Kicker mit Kopftreffern oder Dreh-, Axt- und Rückwärtstechnik als Markenzeichen: **Hohe Kicks & Beweglichkeit** (mo).
  - Nahdistanz oder Druck, der mit den Händen vorne stehen bleibt: **Kraft & Rumpf** (kr).
  - Alle anderen, auch unbekannte und ITF-Profile: **Beinarbeit & Ausdauer** (fw).
- **Einheiten (`fdTilt`):** Die Einheit seiner Art bekommt bis zu zwei Übungen seiner Liste (`FD_AP`), getauscht innerhalb derselben Art:
  - kr: die Krafteinheiten (Kraftausdauer und Rumpf);
  - fw: die Konditions- und Kick-Einheiten (Ausdauer, federnde Füße);
  - mo: die Beweglichkeits- und Krafteinheiten (Kraft in der Endposition).
  - Jeden Tag kommt eine andere Übung zuerst.
- **Was unangetastet bleibt:** die Aufwärmung, die Vorbereitung, die Grundübungen, die Kraft des Technik-Schwerpunkts, die Kicker-Beweglichkeit und die Intervallformen. Technik-Einheiten bleiben wie bisher, denn ihr Ende ist die Kraft des eigenen Technik-Schwerpunkts. Anzahl und Arten der Einheiten ändern sich nicht. In ruhigen Wochen (`fdCalm`) gibt es nichts davon. Ohne Fighter-Schwerpunkt plant alles wie bisher (Baseline unverändert).
- **Der eigentliche Schwerpunkt danach:** Sein Profil nennt den passenden 6-Wochen-Block: kr „Explosiver Antritt“, fw „Kondition für die letzten Runden“, mo „Beweglichkeit“. Nach den 4 Wochen schlägt die Abschlusskarte diesen Block mit einem Knopf vor, aber nicht, wenn schon ein Block läuft.

## Teil 142: Jede Übung mit Bild (22.12.2026)

Auftrag des Betreibers vom 22.12.2026, 23:05: Prüfen, ob jede Übung eine Animation hat, auch die Abhärtungen. Dann alle fehlenden Animationen ergänzen.

- **Befund:**
  - Im Katalog hatten alle 180 Übungen ein Bild, aber keine der 10 Intervallformen.
  - Von den 23 Abhärtungen hatte nur der Nacken ein Bild. Die nach dem deutschen Namen benannten Solo-Bilder waren nie verknüpft (`hd.sk`). „Faust-Liegestütze“ zeigte auf ein Bild, das es nicht gab (`SKETCH.Liegestütze`).
  - Ohne Bild waren außerdem die Runden ohne Kombi (Beinarbeit, Seil, Federn), die Läufe, der Fitnesstest und die meisten Teile der Gürtelprüfung.
- **Ergänzt** (`20k-anim-gaps.js`):
  - **Abhärtung:** alle 22 mit Bild.
    - Neu gezeichnet: Klopfen auf eine gepolsterte Fläche (Knöchel, Handkante), Faustschluss, Fingerstrecken gegen ein Band, Fingerspitzen-Druck, Spannung & Ausatmen, Handgelenk-Curls, Fuß abklopfen, Fußballen gegen den Sack.
    - Partnerübungen mit dem Partner in Grau (`k.m`): Pratzen, Bauch, Unterarm-Blocks, Schienbein-Checks.
    - Die übrigen zeigen ihr vorhandenes Bild (Sack-Geraden, Roundhouse am Sack, Faust-Stütz, Handtuch, Schienbeine).
  - **Intervallformen:** das Bild ihrer Bewegung (Lauf, Sprint, Seil, Schatten, Sack, Rad, Gerät).
  - **Runden ohne Kombi und Läufe:** Der Name öffnet das Bild (Beinarbeit, Seil, Federn; Z2 locker laufen, Z3 Steigerungsläufe). Das Bild erscheint auch in der geführten Einheit und im Vollbild-Timer.
  - **Fitnesstest:** Liegestütze, Jab-Cross am Sack, Lauf und Sidekick-Höhe (im Boxen der Beinschwung). Die Technikbewertung macht der Trainer, sie hat kein Bild.
  - **Gürtelprüfung Kickboxen:**
    - Techniken, Kombinationen, Fußtechniken, Hand-Fuß-Kombinationen und Doubletten laufen als Kombi-Animation, mit den Seiten aus der Prüfungsordnung („vorne/vorderes Bein“ ist die Auslage, „hinten“ die Schlaghand bzw. das hintere Bein, „gleiches Bein“ das Bein davor).
    - Beinarbeit und Schattenboxen sowie die Fallschule (seitlich, rückwärts, vorwärts, Rolle, über ein Hindernis) erscheinen als Skizze.
- **Bewusst ohne Bild:**
  - Prüfungsteile, für die die Animation keine genaue Technik hat: Backfist ohne Drehung, Außenristtritt aus der Drehung, Seitwärts- und Hakentritt im Sprung. Hier gilt: lieber kein Bild als eine andere Technik.
  - Abwehr + Konter (der Konter ist frei), Modell- und Freikampf, Theorie, die Aufgaben im Sparring, Poomsae/Tul: Das sind keine einzelnen Bewegungen, die sich zeichnen lassen.

## Teil 143: Backfist, Rollen, Ansicht in der Einrichtung (23.12.2026)

Aufträge des Betreibers vom 23.12.2026:
- 07:17: „Die Animationen bei der Backfist fehlen in der Gürtelprüfung, die Animationen für die Rollen sind schlecht“.
- 07:21: „Geburtstag“ fett unter dem Geburtsdatum.
- 07:23: Die Ansichtsfrage soll Pflicht sein, mit einer Erklärung.

- **Prüfungstechniken mit eigener Animation (`EXAM_X`):** Backfist ohne Drehung (Faustrücken der Führhand), Außen-Sichelkick aus der Drehung, Sidekick und Hook-Kick im Sprung.
  - Sie haben eigene Bewegungsbilder (`19b-motion.js`) und eigene „So geht's“-Texte.
  - Sie stehen nicht in den Techniktabellen, kommen also in keinem Plan und keiner Ansage vor.
  - Damit haben alle Techniken, Kombinationen, Fußtechniken, Hand-Fuß-Kombinationen und Doubletten der Kickbox-Prüfung eine Animation.
- **Fallschule als Bewegungsfolge (`seq`)** statt zweier Bilder: Aus der Kampfstellung geht es hinunter, die Arme schlagen ab, dann wieder hoch.
  - Die Rolle geht vorwärts über die Schulter und rückwärts zurück zum Ausgangspunkt.
- **Schienbein-Checks** deutlicher: Das eigene vordere Schienbein geht hoch, der Partner tritt mit dem hinteren Bein tief dagegen.
- **Einrichtung:**
  - Die Ansicht (Einfach/Ausführlich) hat eine eigene Seite (Schritt 5 von 6).
  - Beide Ansichten werden mit ihren Unterschieden erklärt. Es gibt keine Vorauswahl, „Weiter“ bleibt gesperrt, bis eine gewählt ist.
  - Unter dem Datumsfeld steht fett „Geburtstag“.

## Teil 144: Beinübungen mit Band und Stuhl (25.12.2026)

Auftrag des Betreibers vom 25.12.2026, nach einem Video mit Band-Übungen für die Beine: Die passenden Übungen mit Animation aufnehmen, und zwar nur, wenn Widerstandsband und Stuhl beide markiert sind.

- **Neu im Katalog** (IDs 180–182, angehängt):
  - **Knie strecken mit Band:** Ersatz für den Beinstrecker an der Maschine. Bei einer Knie-Einschränkung entfällt sie.
  - **Beinbeuger mit Band:** Ein Knie liegt auf der Sitzfläche, auf einem Kissen, die Hände sind auf der Lehne, das andere Bein steht. Das Knie bleibt fixiert, die Ferse geht zum Po. Ersatz für den Beinbeuger an der Maschine, leichter als Nordic Curls. Bei einer Knie-Einschränkung entfällt sie.
  - **Knie hochziehen gegen Band:** Kraft fürs Ausholen zum Kick und für Kniestöße. Bei einer Hüft-Einschränkung entfällt sie, im Boxen kommt sie nicht vor.
  - Alle drei sind nur für zu Hause, werden je Bein protokolliert und haben Animation, Tipps und Sprachansage.
- **Beides nötig:** Die Ausrüstung schreibt sich `bands+chair`. „+“ heißt, dass alles da sein muss, „|“ bleibt „eines davon“ (`eqFits`).
- **Wo sie vorkommen:**
  - in den freien Plätzen einer Krafteinheit nach den drei Grundübungen, also ab etwa 75 Minuten. Eine Übung, die zwei mitgebrachte Dinge nutzt, kommt dort vor einer, die nur eins nutzt.
  - in der Kick-Kraft der Technik-Einheiten (`KF_STR`, `KF_FRONT`, Low-Kick-Abwehr, Knie);
  - in der Sportart-Kraft von WT, ITF sowie Light und Full Contact.
- **Ohne Band oder ohne Stuhl ändert sich nichts.**
- **Sechs weitere Übungen nur mit Band** (IDs 183–188; Betreiber 10:38: „mehr sinnvolle Bandübungen … Feuer frei“). Alle haben Animation, Tipps und Sprachansage.
  - **Kniebeuge mit Band** (bei Knie-Einschränkung nicht).
  - **Seitschritte mit Band:** für Hüfte, Standbein und Beinarbeit, je Richtung 10–12 Schritte. Sie stehen auch in der Light/Full-Contact-Kraft und beim Fußarbeits-Schwerpunkt. Bei Hüft-Einschränkung nicht.
  - **Band auseinanderziehen:** für Haltung und Deckung, auch in der Box-Kraft. Bei Schulter-Einschränkung nicht.
  - **Hüftbeuge mit Band** (bei Rücken-Einschränkung nicht).
  - **Liegestütze mit Band:** ab Stufe 1, nicht bei Schulter-, Handgelenk- oder Ellbogen-Einschränkung.
  - **Glute Bridge mit Band.**
- **Baseline neu geschrieben (Grund: neue Übungen im Pool).** Das betrifft nur die zwei Light-Contact-Profile mit Band in der Krafteinheit im Gym. Dort kommen jetzt die Seitschritte mit Band dazu, die Reihenfolge der übrigen Übungen ändert sich mit. Alle anderen Profile bleiben gleich.

## Teil 145: Motivation in der Einrichtung, Block „Fitness & Figur“ (25.12.2026)

Aufträge des Betreibers vom 25.12.2026:
- 11:00: Trainingsfokus „Schöner Körper“ bzw. Fitness mit passenden Kraft- und Ausdauerübungen.
- 11:16: In der Einrichtung soll gefragt werden, was die Motivation ist; danach werden die Übungen erzeugt. Die Auswahl: besser im Hauptsport, fitter, Optik, beweglicher, dazu weitere sinnvolle.

- **Motivation** (`S.profile.motive`, Einrichtung Schritt 5 von 7, Pflicht; Profil → Trainingswoche → Motivation). Die Zyklen stehen in `MOTIVE_CYCLE`:

  | Motivation | Plan |
  |---|---|
  | Besser im <Hauptsport> werden (`sport`) | wie bisher, kein Block |
  | Fitter werden (`fit`) | Grundlagenausdauer → Fitness & Figur → … |
  | Besser aussehen (`look`) | Fitness & Figur, durchgehend |
  | Beweglicher werden (`mob`) | Beweglichkeit, durchgehend |
  | Gesund & schmerzfrei bleiben (`health`) | Beweglichkeit → Fitness & Figur → … |
  | Ausgleich & Kopf frei (`balance`) | Grundlagenausdauer → Beweglichkeit → … |

  - Der Block der Motivation trägt `auto`. Er endet nicht: Jede weitere 6-Wochen-Runde ist der nächste Block im Zyklus. Das wird ausgerechnet, nicht gespeichert (`blockRaw`, `blockState`, Zyklusstart `cs` für die Progression).
  - Turnierphasen haben weiter Vorrang.
  - Wer den Block beendet, ist wieder bei „Sport“.
  - Nach einem selbst gewählten Block läuft der Zyklus der Motivation weiter.
  - Bisherige Nutzer haben keine Motivation gespeichert, bei ihnen ändert sich nichts.
- **Block „Fitness & Figur“** (`fit`):
  - Woche: zwei Krafteinheiten pro Woche, ab 4 Trainingstagen eine Ausdauer-Einheit. Technik bleibt.
  - Krafteinheit: eine Übung mehr, zuerst die großen Bewegungen sowie Schultern, Arme und Po (`BLK_FIT_STR`).
  - Sätze je Stufe: 3× 12–15 mit 60 s Pause, 4× 8–12 mit 90 s, 3× 10–12 mit 45 s. Für Einsteiger und in der Entlastungswoche bleibt es leichter.
  - Finisher und Kondition: `BLK_FIT_COND`.
  - Ausdauer-Einheit: locker → Schwelle → 4×4. Die Sicherheitsregeln bleiben (Entlastung, harter Vortag, Jugend).
- **Neue Übungen** (IDs 189–195), nur im Block (`FIT_ONLY`), damit die Kampfsportpläne gleich bleiben: Bizeps-Curls, Bizeps-Curls mit Band, Seitheben (auch mit Wasserflaschen), Trizepsstrecken über Kopf, einarmiges Rudern, Donkey Kicks und Hampelmann.
  - Die Donkey Kicks fallen im Boxen weg, weil ihr Name „Kick“ enthält und die Boxliste nach dem Text geht.
- **Baseline unverändert**, weil keine Motivation gespeichert ist.
- **Testanpassungen:** Die Teil-130- und Teil-143-Tests zählen einen Einrichtungsschritt mehr. Der Teil-131-Test hat den neuen Profilpunkt „Motivation“. Die Browser-Prüfung beantwortet die Motivation mit „Sport“.

## Teil 146: Progressives Eigengewichtstraining (25.12.2026)

Aufträge des Betreibers vom 25.12.2026:
- 12:06: Für den Muskelaufbau progressives Eigengewichtstraining ergänzen (Plan um 12:11 freigegeben).
- 12:19: „Aber auch das nötige Equipment dazunehmen.“

Die Inhalte beruhen auf allgemeinen Trainingsgrundsätzen, in eigenen Worten. Ein hochgeladenes Buch wurde nicht verwendet.

- **Zwischenstufen in den bestehenden Leitern** (`LADDERS`, gleiche Übungen, neue Indizes):
  - Liegestütze: Wand → **Hände auf dem Stuhl** → Knie → normal → eng → Füße erhöht → Archer.
  - Kniebeuge: Kniebeuge → **Tempo-Kniebeuge (3 s ab)** → Ausfallschritt → Bulgarian → **einbeinig auf den Stuhl** → halbe Pistol.
  - Klimmzug: Hängen → **Schulterblatt-Klimmzug** → nur ablassen → Klimmzug.
  - Beinheben: **Knie zur Brust im Liegen** → Beine im Liegen → Knie hängend → Beine hängend.
- **Neue Leitern:**
  - Rudern: Tischrudern mit gebeugten Knien → Beine gestreckt → Füße auf dem Stuhl. Mit Turnringen oder Schlingentrainer: Ringrudern → Ringrudern mit erhöhten Füßen.
  - Drücken über Kopf: Pike-Liegestütze → Füße auf dem Stuhl → Handstand an der Wand halten → aus dem Handstand ablassen.
  - Dips: Stuhl-Dips → am Barren nur ablassen → Dips am Barren.
  - Am Dipbarren oder an Parallettes ersetzt der Knie-L-Sitz die hängenden Knieheber, wenn keine Stange da ist.
- **Gleiche Stufe, anderes Gerät** (`LADDER_ALT`): Ringrudern steht für die Tischrudern-Stufen, der Knie-L-Sitz für die hängenden Knieheber. Passt die Stufe nicht zum Gerät, geht es wie bisher eine Stufe hinunter.
- **Neue Geräte** in der Geräteauswahl:
  - Stabiler Tisch (`table`), nur zu Hause;
  - Turnringe / Schlingentrainer (`rings`) und Dipbarren / Parallettes (`dips`), überall.
  - Die neuen Übungen kommen nur, wenn das Gerät markiert ist.
- **Gespeicherte Stufen** von vor Teil 146 (ohne `v`) werden über `LADDER_V1` auf dieselbe Übung umgerechnet. Neue Stufen werden mit `v: 2` gespeichert; die Prüfung beim Laden behält `v`.
- **Fitness & Figur:** Die Leitern laufen auch dort. Unter der Übung steht der Hinweis „3 s ablassen, unten 1 s halten“. Die nächste Stufe kommt, wenn alle Sätze zweimal hintereinander oben im Wiederholungsbereich der Stufe liegen (Grundlage 15, danach 12). Haltezeiten bleiben bei ihren Sekunden.
- **Kampfsportpläne:** Die schwereren Formen (z. B. Tischrudern mit erhöhten Füßen, Handstand-Ablassen, Dips am Barren, Knie-L-Sitz) kommen nur über ihre Leiter (`LADDER_ONLY`). Ohne gespeicherte Stufe und ohne Test bleibt die Auswahl des Planers.
- **Neue Übungen:** IDs 196–211, jede mit Skizze, Richtung, Tipps und deutscher Ansage. Die englischen Namen dieser Stufen spricht die Gerätestimme, weil das englische Sprachpaket sonst über die Größengrenze käme.
- **Testanpassungen:**
  - Der Teil-120-Test erwartet die neuen Indizes (gleiche Übungen).
  - Der Kerntest zählt 212 Übungen.
  - Neuer Teil-146-Test.

## Teil 147: Motivation auf „Heute“, Leitern für Beinrückseite, Waden und Rumpf, ohne Nordic Curls (25.12.2026)

Aufträge des Betreibers vom 25.12.2026:
- 13:33: Die Motivation auf „Heute“ abfragen, aber nur alle 3 Monate.
- 13:34 und 13:39: Die weiteren Leitern ja, aber ohne Nordic Curls („die Übung ist nicht gut“).

- **Karte „Was ist deine Motivation?“ auf Heute** (`motiveAskHtml`, direkt nach „Deine erste Woche“):
  - Wer noch nie gefragt wurde, sieht sie sofort. Das betrifft auch alle, die die App schon vor Teil 145 genutzt haben.
  - Danach kommt sie alle 91 Tage wieder, mit der Frage „Passt deine Motivation noch?“ (`S.profile.motiveAsked`). Die Einrichtung zählt als gefragt.
  - Ein Tipp auf eine Motivation setzt sie (`motiveSet`, startet deren Zyklus). „Passt so“ behält sie; ohne gespeicherte Motivation ist das „Sport“.
  - Nicht im Beispielprofil. Ein ungültiges Datum aus einer Sicherung wird verworfen.
- **Neue Leitern:**
  - Beinrückseite (`ham`): Hamstring-Walkouts → Beinbeuger mit Handtuch (zu Hause, glatter Boden) → Glute Bridge einbeinig mit der Ferse auf dem Stuhl.
  - Waden (`calf`): beidbeinig → einbeinig auf der Stufe → einbeinig tief von der Stufe, langsam.
  - Rumpf (`core`): Unterarmstütz → langer Hebel → Rollout mit Handtuch (zu Hause) oder mit Bauchroller (überall).
  - Ein Test führt bei Waden und Rumpf zur bisherigen Übung (einbeiniges Wadenheben, Unterarmstütz). Die Pläne bleiben also gleich, bis man „Schwerer“ wählt oder die nächste Stufe erreicht.
- **Neues Gerät:** Bauchroller (`abwheel`), überall; dazu ein Eintrag im Ratgeber „Ausrüstung anschaffen“.
- **Nordic Curls** kommen in keinem Plan mehr vor (`DROPPED_EX`, geprüft in `okEx`). Der Eintrag mit Skizze bleibt, damit ältere Einheiten und Sicherungen ihn weiter zeigen. In der WT-Kraftliste stehen an ihrer Stelle die Hamstring-Walkouts (frei wählbar). Die übrigen neuen Formen kommen nur über ihre Leiter.
- **Neue Übungen:** IDs 212–219 mit Skizze, Richtung, Tipps und deutscher Ansage. Die englischen Namen spricht die Gerätestimme (siehe Teil 146).
- **Baseline neu geschrieben (Grund: Nordic Curls aus dem Pool, Hamstring-Walkouts neu im Pool).** Das verschiebt die Zufallsauswahl. Geändert hat sich nur eine Finisher-Übung im Profil Light Contact, Einsteiger, Krafteinheit im Gym: leichte Beinarbeit → Kick-Intervalle. Alle anderen Profile bleiben gleich.
- **Testanpassungen:** Der Kerntest zählt 220 Übungen. Neuer Teil-147-Test.

## Teil 148: Runden passen in die Blockzeit (26.12.2026)

Anlass: Der Betreiber hat am 25.12.2026 per Screenshot gemeldet: „Kondition 11 min · 2 × 10:00 / 2:00 Pause“, also 22 Minuten Inhalt in 11 Minuten Blockzeit.

- **Ursache:** Bei den festen Ausdauer-Protokollen (4×4, Schwelle, laktazid, alaktazid, Grundlage) galt eine Mindestzahl von Teilen: 2, bei alaktazid 6. Diese Mindestzahl ging vor die verfügbare Zeit. Die Blockzeit wurde gekappt, die Teile blieben gleich. Betroffen waren kurze Einheiten: Schwelle bis 40 Minuten Einheit, 4×4 und Grundlage bei 20 Minuten.
- **Jetzt:**
  - Passen die Teile nicht, werden sie zuerst kürzer: Schwelle nicht unter 5 Minuten, 4×4 nicht unter 3 Minuten, Grundlage nicht unter 4 Minuten.
  - Reicht das nicht, gibt es weniger Teile, bis hin zu einem Teil über die vorhandenen Minuten.
  - Ein einzelner Teil zeigt keine Pause im Kopf („1 × 10:00“).
  - Bleiben bis zu 3 Minuten übrig, gehören sie zum Block (auslaufen), damit die Einheit ihre Minuten behält. Bei mehr Zeit greift wie bisher der Rumpf- bzw. Kraftausdauer-Teil.
- **Beispiele:**

  | Einheit | Schwelle | 4×4 |
  |---|---|---|
  | 20 min | 1 × 6:00 | 1 × 4:00 |
  | 25 min | 1 × 10:00 | |
  | 30 min | 2 × 6:00 / 2:00 | 2 × 4:00 / 3:00 |
  | 40 min | 2 × 8:00 / 2:00 | |
  | 60 min | 3 × 10:00 / 2:00 (unverändert) | |

- **Alle Rundenblöcke** (Technik, Sparring, Kondition, Hauptteil) zeigen jetzt, was Runden und Pausen wirklich dauern (`fitRounds`). Bisher stand dort das geplante Zeitbudget, auch wenn die App weniger Runden eingeteilt hatte: bei schlechter Form, in Entlastungs-, Turnier- und Erholungswochen, als Rest der Rundenlänge. Im Extremfall waren das 38 Minuten angezeigt bei 23 Minuten Inhalt.
- **Wohin die übrige Zeit geht** (Entscheidung des Betreibers am 26.12.2026: „Längere Pausen, Rest ins Cool-down“):
  - Zuerst werden die Pausen länger, in 5-s-Schritten bis höchstens 2:00.
  - Was dann noch übrig ist, wird Cool-down.
  - Die Einheit bleibt gleich lang, die Belastung steigt nicht. Bis zu 1 Minute Rest bleibt im Block.
  - Nicht verlängert werden die Pausen fester Intervall-Protokolle, des offiziellen Wettkampfformats, des Box-Formats der Altersklasse (DBV) und der Dichte-Steigerung. Ein dichterer Block endet bewusst früher; die gewonnene Zeit wird Cool-down.
- **Kondition zu Hause ohne Geräte:** Gibt es weniger verschiedene Übungen als Runden, kommen sie wieder dran. Bisher blieben dann Runden einfach weg.
- **Baseline neu geschrieben.** Grund: die Blockminuten der Rundenblöcke, die Pausen und die Cool-down-Minuten. Rundenanzahl und Übungen sind unverändert, außer zu Hause bei der Kondition (siehe oben).
- **Testanpassungen:**
  - Der Technik-Test „14.11.2026 technique units“ vergleicht jetzt Hauptteil + Cool-down, also das Zeitbudget.
  - Der Test „7b B7“ prüft das Budget von etwa 33 Minuten als Konditionsblock + übrige Cool-down-Zeit.
- **Test:** Neuer Teil-148-Test. Er prüft für alle Protokolle und Längen von 20 bis 90 Minuten, dass die Teile samt Pausen in die Blockzeit passen. Dazu kommen der Fall aus dem Screenshot, die längeren Pausen und, für alle Sportarten und Einheitentypen, dass Blockzeit und Inhalt übereinstimmen.

## Teil 149: Runden am Sandsack (28.12.2026)

Auftrag des Betreibers vom 28.12.2026: eine Einstellung für die Zahl der Schattenbox-Runden, damit das ganze Workout am Sandsack laufen kann.

- **„Runden am Sandsack“** in „Einheit anpassen“. Erscheint bei Technik- und Kampfeinheiten, wenn „Sandsack“ gewählt ist und kein Partner da ist; nicht draußen und nicht bei wenig Zeit. Drei Stufen:
  - **Gemischt** (wie bisher): Schattenboxen, Sack, Distanz, Ausweichen, Winkel im Wechsel.
  - **Mehr Sack:** Schattenbox-Runden nach der ersten werden zu Sackrunden, bis etwa die Hälfte der Runden am Sack ist. Hat ein Schwerpunkt viele Distanz-, Ausweich- oder Winkelrunden, werden einige davon am Sack geübt.
  - **Alles am Sack:** Nur die erste Runde bleibt Schattenboxen. Alle anderen Schattenbox-Runden werden Sackrunden. Distanz, Meiden & Kontern, Winkel und Beinarbeit bleiben als Themen und werden am Sack geübt (`atBag`): Die Beschreibung beginnt mit „Am Sandsack: …“, etwa Abstand mit dem Jab messen, vor der Kombi abtauchen, nach der Kombi seitlich raus und den Sack umkreisen.
- Bei „Mehr Sack“ und „Alles am Sack“ tragen die Sackrunden den Hinweis „Triff ihn, wenn er zurückschwingt, und bewege dich nach jedem Schlag“ (`swing`).
- **Gilt für Kickboxen, Boxen und Taekwondo** (`fightRounds`, `boxRounds`, `tkdRounds` → `bagKinds`/`bagMark`). Partnerrunden bleiben unverändert.
- **Merken pro Ort:** Beim Neu-Erstellen speichert die App die Wahl in `S.profile.bagMode[ort]`. Der Plan dieses Orts folgt ihr, z. B. zu Hause „Alles am Sack“, in der Halle gemischt. Die Einheit trägt `bagm`, solange es nicht „Gemischt“ ist.
- **Einschränkung** an Handgelenk, Schulter oder Ellbogen: höchstens „Mehr Sack“. Das Formular sagt warum.
- Die Prüfung beim Laden behält gültige Werte und verwirft alles andere.
- **Baseline unverändert:** Ohne Wahl bleibt es „Gemischt“. Neuer Teil-149-Test.

## Teil 150: Neuigkeiten, Hilfe, Motivations-Zyklus, Kick-Mobilität, Intervall-Tipps (28.12.2026)

Auftrag des Betreibers vom 28.12.2026: „Prüfe die App und sage mir, was noch angepasst werden sollte“. Ergebnis der Prüfung: 17.280 erzeugte Einheiten ohne Fehler und Lücken, Texte DE/EN vollständig, keine Konsolenfehler. Danach am selben Tag: Punkte 1–5 umsetzen („Ja“).

1. **„Was ist neu“ 22** (`NEWS_V`): Motivation mit Fitness & Figur, Stufen beim Eigengewicht samt neuen Geräten, Runden am Sandsack, Training im Stil eines Kämpfers mit eigenen Kombinationen und Animationen, Runden und Minuten passen. Die Punkte von 21 sind ersetzt, sie wurden mit 21 gesehen.
2. **Hilfe:** vier neue Fragen.
   - Was bewirkt meine Motivation? → Profil → Trainingswoche
   - Was ist Fitness & Figur?
   - Was heißt „Stufe 3 von 7“? → zu „Leichter/Schwerer“
   - Kann ich die ganze Einheit am Sandsack machen? → „Einheit anpassen“
3. **Motivations-Zyklus:**
   - **Er kommt zurück** (`motiveResume`). Ein Technik-Ziel beendet den Block, weil nur ein Schwerpunkt auf einmal läuft. Sobald kein Ziel mehr läuft, startet die Motivation ihren Zyklus neu: wenn das Ziel beendet oder auf „automatisch“ gestellt wird, oder beim App-Start eine Woche nach Ablauf seiner 4 Wochen. Nicht bei „Sport“, nicht bei einem von Hand gewählten Block, nicht im Beispielprofil.
   - **Vergleich am Blockende** (`autoCmpHtml`): Ein Motivations-Zyklus erreicht nie „fertig“. Deshalb fragt die Karte auf „Heute“ in der letzten Woche jedes 6-Wochen-Blocks nach dem Fitnesstest. Danach zeigt sie den Vergleich mit dem Test vor diesem Block. `blockState` liefert dafür den Beginn der aktuellen Runde (`cs`).
4. **Kick-Mobilität:** Durch die Rundung der drei Phasen war die Einheit eine Minute länger als angegeben (46 statt 45). Die letzte Phase gibt die Minute jetzt zurück. Die Baseline ist deshalb neu geschrieben: Nur die Einheiten „Kick-Mobilität zu Hause“ der LC/FC-Profile ändern sich, die letzte Phase hat 1 Minute weniger.
5. **Tipps** für die Intervallformen der Kondition (Laufen, Seil, Schattenboxen, Sandsack, Gerät, Sprint, Rad, Distanz) und für die Vorbereitung auf den Schwerpunkt. Jetzt hat jede Übung ihre drei Kurztipps.

Außerdem:
- **`PLAN_LOGIC` 8:** Geplante, nicht begonnene Einheiten werden einmal neu gebaut, damit sie die Rundenzeiten aus Teil 148 und die Kick-Mobilität zeigen. Begonnene und erledigte Einheiten bleiben, wie sie sind.
- **Die Sandsack-Wahl bleibt** (`bagm`), wenn eine Einheit neu gebaut wird (`enduOpts`).
- **Testanpassung:** Der Test „release 4: new information“ erwartet die 5 neuen Punkte von „Was ist neu“ 22. Neuer Teil-150-Test.

## Teil 151: Poomsae Schritt für Schritt – die acht Taegeuk (30.12.2026)

Auftrag des Betreibers vom 30.12.2026: „die ganzen Poomsae und Formen im Taekwondo … inkl. Abfolge, inkl. Animationen für die Einzeltechniken und wie bei der Winkelarbeit die Laufbahnen“.

Umfang laut Antwort des Betreibers: WT Taegeuk 1–8, WT-Dan-Formen und ITF-Tul bis zum 1. Dan; Schritt für Schritt, automatisch mit Ansage und als Übung im Training; direkt in Dev und Prod. Teil 151 bringt das Grundgerüst und die **Taegeuk 1–8**. Auf Wunsch des Betreibers („Mach zuerst die ITF Tuls“) folgen in Teil 152 die Tul, danach die Dan-Formen.

**Abfolgen** (`sports/taekwondo/wt-poomsae-steps.js`, `POOM_STEPS`): in eigener Kurzschrift, ein Schritt pro Technik.
- Jeder Schritt enthält: Richtung, Stellung, vorderer Fuß, bewegter Fuß, Technik mit Seite, Tritt davor, Sprung, Drehung über 270°, Blick, langsam, Kihap.
- Geprüft gegen mehrere Quellen; bei Abweichungen gilt die Mehrheit:
  - die NBTKDA-Formtafeln (Kukkiwon-Zählung, Technik und Arm je Zählzeit);
  - die Schrittblätter des Taekwondo-Clubs der Universität Bristol (Richtungen);
  - das Taekwondo-Wiki (Kukkiwon-Formulierung, Drehrichtungen);
  - die schriftlichen Formen der Schule Yonggi.
- Beispiel für eine Mehrheitsentscheidung: Beim Bergblock in Taegeuk 8 geht der rechte Arm hoch und der linke nach unten (Bristol und Wiki, gegen NBTKDA).
- Die Zählung weicht von der offiziellen ab, weil Kukkiwon manche Techniken zusammenfasst. Das steht im Blatt.

**Laufbahn von oben** (`pmTopSvg`):
- Die Füße werden aus den Schritten errechnet: Der stehende Fuß bleibt, der bewegte setzt je nach Stellung vor oder hinter ihn (Länge und Breite je Stellung).
- Jede Stellung ist eine Linie vom stehenden zum bewegten Fuß. Zusammen ergeben sie das Muster: Kommendes ist gestrichelt, Erledigtes messingfarben.
- Dazu kommen die Fußabdrücke, der Startpunkt und die Figur mit Blickrichtung (die Figur der Winkelarbeit, `angFig`, etwas kleiner).
- „VORN“ ist die Seite der Prüfer.

**Technik von vorn** (`pmFrontSvg`): eine neue Figur, weil eine Abwehr von der Seite nicht zu erkennen ist.
- Stellung: Hüfthöhe, Fußbreite, Knie über einfache Zwei-Glieder-Rechnung.
- Arme: Ellbogen und Hand je Technik (`PM_POSE`), von der Ausgangshaltung (`PM_CH`: von der anderen Seite, von oben, von der Hüfte) in die Endhaltung.
- Faust, Handkante und Handballen sind unterschieden.
- Tritte: Knie anziehen, strecken, zurück. Doppeltritte ein Bein nach dem anderen, gesprungen mit angehobenem Körper.
- Kihap wird angezeigt.

**Blatt** (`poomSheetHtml`):
- Zähler, beide Ansichten, der Schritt in Worten (Fußarbeit, Stellung mit koreanischem Namen, Technik mit Seite und koreanischem Namen, Blick, „langsam, mit Spannung“).
- „Zurück“, „Weiter“, ein Tipp auf eine Zeile der Liste.
- **„Automatisch“** spielt Schritt für Schritt ab und sagt jeden an (Nummer und Technik, Kihap), in den Tempi normal und langsam (`pmGo`).
- Die Ansage nutzt die Gerätestimme, eigene Aufnahmen gibt es dafür nicht.
- Bei „Bewegung reduzieren“ steht jeder Schritt gleich in der Endhaltung.

**Wo es aufgeht:**
- „Ablauf ansehen“ auf der Gürtelkarte einer WT-Prüfung (`poomsaeInfoHtml`);
- in der Taegeuk-Runde einer Technik-Einheit (`tk_form_N`).

**Prüfung:** Baseline unverändert. Neuer Teil-151-Test:
- alle Codes bekannt, Schrittzahlen, Kihap-Stellen;
- keine Lücken in Text und Bild;
- das Muster von Taegeuk 1, die Drehungen, die Texte;
- die Steuerung mit Ansage, die Einstiege.

## Teil 152: ITF-Tul Schritt für Schritt – Chon-Ji bis Choong-Moo (30.12.2026)

Auftrag des Betreibers vom 30.12.2026: „Mach zuerst die ITF Tuls“. Dasselbe Blatt wie bei den Taegeuk (Teil 151) für die neun Tul der Schülergrade bis zur Prüfung zum 1. Dan.

**Abfolgen** (`sports/taekwondo/itf-tul-steps.js`, `TUL_STEPS`, `TUL_READY`, `TUL_END`): dieselbe Kurzschrift, aber **ein Schritt = eine Bewegung der offiziellen Zählung** (Encyclopedia: 19, 21, 24, 28, 38, 32, 37, 29, 30 – gleich der Zahl auf der Gürtelkarte).
- Geprüft gegen mehrere schriftliche Abläufe, bei Abweichungen gilt die Mehrheit; in eigener Kurzschrift, kein Text übernommen:
  - die Tul-Seiten von ITF Taekwondo (itftaekwondo.com, nach der Encyclopedia);
  - die Kurzübersicht von ITF Neuseeland (Stellungen, Techniken, schnelle, langsame, fließende Bewegungen);
  - die Seiten von R. Parris zu Dan-Gun und Do-San, dotaekwondo.net zu Chon-Ji (Richtungen);
  - die Hyong-Beschreibungen von K. Steinberger (Toi-Gye 13–18), Black Belt Wiki (Choong-Moo).
- Richtungen wie in der Encyclopedia: D vorn, C hinten, A und E rechts, B und F links, dazu die Schrägen AD, BD, CE, CF (Yul-Gok, Do-San).
- Neu in der Kurzschrift: ITF-Stellungen (Gunnun, Niunja, Annun, Gojung, Dwitbal, Kyocha, Guburyo Junbi A, Nachuo, Soojik, Moa Sogi), die Drehrichtung (`t:cw`/`t:ccw`, auch 270° und der 360°-Sprung in Choong-Moo 19), „erst der andere Fuß heran“ (`dr`), Drehen auf einem Fuß (`pv`), Drehung vor dem Tritt (`tf`), der getretene Fuß landet zuerst (`p1`), Sprung (`jp`), rutschend/gleitend/stampfend, schnell/langsam/fließend/verbunden, Befreiung.
- ITF benennt die L-Stellung, die Hinterfußstellung und die senkrechte Stellung nach dem hinteren Bein („rechte L-Stellung“ = links vorn); das Blatt sagt immer, welcher Fuß vorn ist.
- Ein Tul beginnt und endet am selben Punkt. Wo die Schrittlängen der Rechnung das nicht von selbst treffen, landet der Schritt auf der Linie AB bzw. CD, die die Encyclopedia nennt (`o:y`/`o:x`; Do-San 23, Yul-Gok 36, Joong-Gun 31, Toi-Gye 37, Hwa-Rang 26).
- Kihap: Die Encyclopedia setzt in diesen Tul keinen – das Blatt sagt „so, wie es deine Schule hält“.

**Bilder:**
- Seitwärtstritte gehen von oben zur Seite des Beins, der Rückwärtstritt nach hinten (`angFig`: `kk.sd`, `kk.b` – die Winkelarbeit nutzt sie nicht).
- Die Beuge-Bereitschaftsstellung hebt das Bein von vorn ans Knie; der gesprungene Seitwärtstritt und der Drehsprung heben den Körper.
- Neue Armhaltungen für die ITF-Techniken (Doppelunterarm, Keil, W-, U-, X-Abwehren, Ellbogen, Fingerspitzen, Befreiung).

**Worte:** ITF-Namen der Encyclopedia; wo sie für eine Bewegung keinen eigenen Namen hat (Faust ausstrecken in Yul-Gok, Kopf greifen, Vorbereitung in Hwa-Rang 11), steht nur Deutsch/Englisch. Bei einem Tritt steht der Tritt vorn, dann wo der Fuß landet. Die Ansage sagt Nummer und Technik ohne den Nachsatz. Die Seite steht vor dem Nachsatz („Kniestoß aufwärts rechts, beide Hände ziehen“ – das gilt jetzt auch für die Taegeuk).

**Wo es aufgeht:** „Ablauf ansehen“ auf der Gürtelkarte einer ITF-Prüfung (`tulInfoHtml`) und in der Tul-Runde einer Technik-Einheit (`it_tul_<Grad>`).

**Prüfung:** Baseline unverändert. Neuer Teil-152-Test: Zahl der Bewegungen = offizielle Zählung, alle Codes bekannt, keine Lücken in Text und Bild, Ende nahe am Start, das Kreuz von Chon-Ji, die langen Drehungen, die Schrägen, die Texte, die Ansage, die Tritte von oben, das Blatt, die Einstiege, die Taegeuk unverändert.

## Teil 153: Formen-Einheit – Teile üben, schwierige Stellen drillen, zusammenbauen (30.12.2026)

Auftrag des Betreibers vom 30.12.2026: „Eine Möglichkeit, wo man gezielt nur Formen machen kann – didaktisch die schwierigen Parts drillen und am Ende der Einheit zusammenbauen.“ Danach („Feuer frei“) als eigener Teil vor den WT-Dan-Formen.

**Einstieg** (`20r-form-unit.js`): In einer Taekwondo-Technik- oder Partner-Einheit steht neben „Nur 15 Minuten“ der Schalter **„Nur Formen“** (`data-fmu`). Er baut die Einheit als Technik-Einheit neu (`opts.forms`, die Einheit trägt `fm: { id, rv }`); derselbe Schalter führt zurück. In den 4 Wochen vor einer Prüfung steht darunter ein Hinweis, solange in der Woche noch keine Formen-Einheit liegt. Von selbst wird nichts umgestellt, der Plan bleibt, wie er ist (Baseline unverändert).

**Welche Form:** die Form für die nächste Prüfung (bzw. die der Prüfung in den nächsten 4 Wochen), wie bei der Form-Runde (`formCodes`/`formTask`). Gibt es für diese Form noch keine Schritte (Dan-Formen), nimmt die Einheit die höchste vorhandene. Dazu eine ältere Form zum Auffrischen, von Tag zu Tag wechselnd.

**Aufbau (Teil-Ganz-Methode):** Aufwärmen · Formen (Runden zu 2:00, 0:30 Pause; Kinder bis 9 Jahre 1:30) · Cool-down.
- **Abschnitte** aus der Laufbahn: Bei einer Drehung um 90° oder mehr beginnt eine neue Linie; Linien werden zu Abschnitten von mindestens 4 Schritten zusammengefasst (Chon-Ji: 1–4, 5–8, 9–12, 13–19). Kurze Einheiten nehmen die Abschnitte paarweise, damit die ganze Form in Teilen vorkommt.
- **Schwierige Stellen** aus den Schritten:
  - lange Drehungen (≥ 270°, Drehsprung) und Sprünge zählen 3;
  - Beuge-Bereitschaftsstellung und Seit-/Rückwärtstritt (Gleichgewicht) zählen 2;
  - Tritt mit Landung, langsame Bewegung, Schräge und zwei Fußbewegungen in einem Schritt zählen 1;
  - im Blatt markierte Schritte zählen 4.
  - Je Stelle ein eigener Drill-Hinweis (z. B. „Nur die Drehung …“, „Gleichgewicht: auf einem Bein …“); die Ansage nimmt den Schritt davor und danach dazu.
- **Reihenfolge:** jeder Abschnitt langsam, dann im Tempo · die schwierigen Stellen · zusammenbauen (Abschnitt 1–2, 1–3 …) · die ganze Form mit Ansage · die ältere Form · der Prüfungsdurchgang ohne Ansage zuletzt.
- **Was in die Zeit passt:** Jede Runde hat ein Gewicht. Immer dabei sind die ganze Form und der Prüfungsdurchgang, dann die schwierigste Stelle, die Abschnitte langsam, die zweite Stelle, die ältere Form, das Zusammenbauen, die Abschnitte im Tempo, ein zweiter Prüfungsdurchgang. 15 Minuten: schwierigste Stelle, ganze Form, Prüfungsdurchgang; 60 Minuten: alles.
- Die Formen-Einheit ist Lernen, keine Dichte: kein Belastungszyklus, die Pausen bleiben (`progressSession` lässt sie aus).

**Ansage im Takt:** In jeder Runde mit Ansage sagt der Runden-Timer die Schritte des Teils nacheinander. Er beginnt mit „Junbi“ bzw. „Ab Schritt N“, dann folgen die Schritte, dann kommt „Ende – zurück an den Anfang“, dann wieder von vorn (`cmdOf` → `"form"`, `fmTick`). Langsam mit etwa doppeltem Abstand. Im Prüfungsdurchgang bleibt sie still. Im Vollbild zeigt die Runde die Laufbahn bis zum Ende des Teils.

**Markieren:** Im Ablauf („Ablauf ansehen“) markiert „⚑ Als schwierig markieren“ den gezeigten Schritt (`S.profile.pmHard`, höchstens 12 je Form, in der Sicherung enthalten und beim Laden geprüft). „Ablauf ansehen“ in einer Formen-Runde öffnet den Ablauf am Anfang des Teils.

**Hilfe:** neuer Eintrag „Kann ich gezielt nur Formen üben?“.

**Prüfung:** Baseline unverändert. Neuer Teil-153-Test: Form und ältere Form, Aufbau, Reihenfolge, Prüfungsdurchgang ohne Ansage, keine Dichte-Progression, Abschnitte von Chon-Ji, schwierige Stellen von Won-Hyo, 15/30/45 Minuten, Markieren, Worte, Ansage im Takt, WT, Schalter, Prüfungshinweis, Sicherung, Blatt.

## Teil 154: „Technik & Kondition“ wird „Formen“ und „Angriff & Abwehr“ (31.12.2026)

Auftrag des Betreibers vom 31.12.2026. Er zweifelt die Trainingsform „Technik & Kondition“ allgemein an:
- im Taekwondo soll sie insgesamt durch „Formen“ ersetzt werden;
- in Boxen und Kickboxen wird „nur speziell 1 Schlag oder 1 Tritt zusammen mit einer Verteidigung“ geübt;
- Freigabe: „Ja, Feuer frei“; im Anschluss die Prod-Fassung.

**Grundsatz:** Technik lernt man frisch, Kondition braucht Belastung – beides gemischt ist ein Kompromiss. Die Einheit lernt jetzt, und ein kurzer kampfnaher Abschluss trägt die Kondition, getrennt vom Lernen. So verliert die Woche keine Belastung.

**Was bleibt:** Der Typ-Code C bleibt. Damit bleiben sein Platz im Wochenplan, die Regeln für harte Einheiten, die Last und die Farben gleich. Neu sind Inhalt und Name (`20s-attack-defence.js`):
- **Taekwondo: „Formen“** – die Formen-Einheit aus Teil 153.
  - Abschluss erst ab 45 Minuten (45: 6, ab 60: 8 Minuten), damit kürzere Einheiten ihre Zeit für die Teile behalten.
  - Der Schalter „Nur Formen“ aus Teil 153 entfällt; „Formen“ steht in der Auswahl „Was trainierst du heute?“. Der Prüfungshinweis bleibt.
- **Kickboxen und Boxen: „Angriff & Abwehr“** – ein Paar aus Angriff und Abwehr mit Konter.
  - Die Paare kommen aus der Tabelle der Abwehr-&-Konter-Runden (`KB_COUNTER`, `BOXT.BOX_COUNTER`), also mit den bisherigen Regeln: keine Doppeldeckung als Antwort, Low Kicks nur in Kick Light und K1, Stufen. Kinder bekommen kein Checken, Knie-/Knöchel-/Hüft-Einschränkungen keine Tritte und kein Checken.
  - Je Woche ein Paar; ein Ziel bringt seine Art (Low Kicks → Low Kick/Checken, Headmovement → Kopfbewegung, mehr Kicks/mehr Boxen, Infight).
  - Runden zu 2 Minuten (ab 75 Minuten 3, Kinder bis 9 Jahre 1:30), 30 s Pause. Reihenfolge: Angriff allein (langsam, Tempo) · Abwehr allein (langsam, Tempo) · Angriff und Abwehr im Wechsel · Abwehr mit Konter (langsam, Tempo) · freie Runde ohne Ansage.
  - Kurze Einheiten behalten zuerst Konter und freie Runde, dann das Paar, die Abwehr, den Angriff. Lange wiederholen Konter und Paar im Tempo.
  - Mit Partner wechseln A und B; mit Sack: Angriff am Sack oder als Schattenboxen.
- **Kampfnaher Abschluss** (`lbl: "fin"`): ein Zirkel aus 3–4 Konditionsübungen (`key: "cond"`, Sätze wie der Konditionszirkel der alten Einheit), 6 Minuten ab 30, 8 ab 45 Minuten. Er ist bewusst keine zweite Rundengruppe, denn der Runden-Timer führt eine Rundengruppe je Einheit.
- Aufwärmen und Cool-down sind die jeder Einheit (mit Kicker-Beweglichkeit, Vorbereitung auf den Schwerpunkt usw.); die Minuten gehen genau auf.
- Keine Dichte-Progression (`progressSession` lässt Einheiten mit `cv` aus).

**Ausnahme:** Im 6-Wochen-Block „Kondition für die letzten Runden“ bleibt die alte Technik-&-Kondition-Einheit samt ihren kampfnahen Runden, denn der Block ist genau dafür gewählt. Dort heißt sie weiter so. Tests, die diesen Baustein prüfen, rufen ihn mit `opts.tk` auf.

**Namen:**
- `typeLbl()`: In Plan und Auswahl richtet sich der Name nach der Sportart (der Einheit bzw. der Hauptsportart).
- Eine Einheit und ein Eintrag im Verlauf behalten, was sie waren (`cv: "fm" | "ad"`; ohne `cv`: „Technik & Kondition“).
- `t("types").C` folgt der Hauptsportart; Kürzel „FRM“/„A+D“, Symbol 🥋/🛡️.

**Ansage:**
- In jeder Runde sagt der Timer im Takt den Angriff, die Abwehr gegen ihn, im Wechsel das Paar oder die Abwehr mit Konter (`cmdOf` → `"ad"`, `adTick`).
- Die Rundenansage setzt sich aus aufgenommenen Teilen zusammen (Phase, Tempo, Techniken bzw. Form und Abschnitt).
- 38 neue Teile je Stimme aufgenommen (`build_voice.py --missing`, die bestehenden Clips bleiben Byte für Byte). Das englische Paket liegt damit bei 11,16 MB; die Grenze im Test ist begründet auf 11,5 MB angehoben, wie in Teil 113 (es wird einmal je Stimmen-Version geladen).

**Planlogik 9:** Geplante, nicht begonnene C-Einheiten werden einmal neu gebaut.

**Hilfe:** neuer Eintrag „Was ist „Angriff & Abwehr“?“, der Eintrag zu den Formen ist angepasst; der Onboarding-Text für Taekwondo sagt „Technik, Formen und Sparring“.

**Prüfung:**
- Baseline neu geschrieben. Begründung: Nur die C-Einheiten ändern sich, wie beauftragt.
- Angepasste Tests, jeweils begründet:
  - Tests des alten Bausteins bekommen `opts.tk`, denn sie prüfen weiter die Einheit des Ausdauer-Blocks.
  - Die 15-Minuten-Express-Einheit gilt nicht für C, weil C jetzt eine eigene Kurzform hat.
  - Teil 153 prüft die Formen-Einheit als C mit 60 Minuten, der Schalter-Test ist entfallen.
  - Planlogik 9.
  - Grenze des englischen Sprachpakets auf 11,5 MB.
- Neuer Teil-154-Test.

## Teil 155: Animationen bei „Angriff & Abwehr“ (31.12.2026)

Auftrag des Betreibers vom 31.12.2026: „Mir fehlen die Animationen bei Angriff und Abwehr – bitte auch für die Verteidigungen.“

- Jede Runde zeigt, was sie übt, als bewegte Figur der Kombinationen (`adAnimHtml`, die Figur aus `19b-motion.js`, `data-cmb`):
  - Angriff allein: der Angriff;
  - Abwehr allein: die Abwehr;
  - Angriff und Abwehr: beide nacheinander;
  - Abwehr mit Konter: die Abwehr, dann der Konter;
  - freie Runde: die ganze Kette.
- Darunter stehen der Name der Technik des Moments und die Chips, die mitlaufen.
- Im Trainingsmodus zeigt die Runde die Figur kompakt (ohne Chips); die Bewegtbild-Schleife wird nach jedem Aufbau des Vollbilds angestoßen.
- Neu bewegt: „Slip nach außen, dabei Cross“ (`slipx`). Damit hat jede Technik der Abwehr-&-Konter-Paare ihre Bewegung, das prüft der Test.
- **Prüfung:** Baseline unverändert (nur Darstellung). Neuer Teil-155-Test.


## Teil 156: „Abtauchen“ eindeutig – Slip gegen die Gerade, Abtauchen unter dem Haken (31.12.2026)

Betreiber: „Abtauchen ist mir zu neutral.“ Ab jetzt gibt es zwei klar getrennte Abwehren:

- **Slip** (`slip`, früher „Abtauchen“): gegen die Gerade den Kopf mit einer kleinen Drehung aus Knie und Hüfte knapp neben die Schlaglinie bringen. `slipin` heißt „Slip nach innen“.
- **Abtauchen unter dem Haken** (`duck`, früher „Abducken“): eine kleine Rollbewegung aus den Knien unter dem Haken oder hohen Kick durch und auf der anderen Seite wieder hoch. Die Figur rollt jetzt sichtbar (zwei Bilder: runter zur einen Seite, unten durch, hoch auf der anderen).
- Angepasst: Technik-Namen (de/en), Begriffserklärungen, Hinweise bei „Angriff & Abwehr“, Tipps, Partneraufgabe im Boxen, Kämpfer-Kombis (kurz „durchrollen“, damit die Namen ≤ 40 Zeichen bleiben, z. B. Masato „Durchrollen, Haken, Körper“).
- Nachgezogen (Betreiber: „überall, wo es um Abtauchen geht, trennen auf Rollen und Slippen“): alle freien Texte. Gegen die Gerade heißt es jetzt „slippen“, unter dem Haken „abtauchen unter dem Haken“ bzw. „durchrollen“, die Schulterrolle heißt „Schulterrolle“. Betroffen: Kämpfer-Stile und -Übungen (Boxen und Kickboxen), Trainingsschwerpunkte, Tipps, Sandsack-Hinweis, Fehlerbilder der Begriffe, der Hinweis zu „Slip nach außen“. Die Winkel-Übung „Abtauchen hinein“ geht unter dem Jab hindurch – sie heißt jetzt „Slip hinein“, Text und Figur slippen seitlich statt tief abzutauchen.
- „Angriff & Abwehr“ (Betreiber: „Auch die Kombination nach einem Slip direkt in die andere Richtung zu rollen ist legitim“): zwei neue Paarungen mit zwei Angriffen und zwei Abwehren – Jab → Haken (ab Grundlage+) und Cross → Haken (ab Fortgeschritten): erst die Gerade slippen, dann direkt in die andere Richtung unter dem Haken durchrollen, Konter Haken → Cross. Nur in dieser Einheit, nicht in den Konter-Tabellen der anderen Einheiten. Titel, Hinweise, Ansagen und Animation zeigen beide Abwehren („Slip → Abtauchen unter dem Haken gegen Jab → Haken“; im Paar Jab, Slip, Haken, Durchrollen). Die Figur rollt von der Slip-Seite zur anderen Seite.
- Dabei gefunden: Die Paarung „Slip nach außen, dabei Cross“ (`slipx`) war keine eigene Technik und hätte die Einheit ab Fortgeschritten mit Knie-, Sprunggelenk- oder Hüftgrenze abbrechen lassen. Jetzt ist sie eine eigene Technik; Paarungen, deren Teile keine Technik sind, werden nie gewählt.
- Baseline neu geschrieben: Mit den neuen Paarungen dreht die Wochen-Rotation weiter, nur die Einheiten „Angriff & Abwehr“ (C-gym) zeigen eine andere Paarung. Test Teil 154 lässt dafür die Paarungen aus beiden Tabellen zu; Test Teil 133 erwartet „Frazier: Slip außen, Haken“.
- Slip immer mit Richtung (Betreiber: „diese Unterscheidung und Definition in der ganzen App“): Der einfache Slip heißt überall **„Slip nach außen“** (Kombis, Kombi-Editor, „Angriff & Abwehr“, Ansagen, Plyo-Kommando, Kämpfer-Kombis wie „Slip außen, Haken“), dazu **„Slip nach innen“** und neu als eigene Technik **„Slip nach außen, dabei Cross“** (`slipx`, auch im Kombi-Editor und wieder bei „Angriff & Abwehr“). Freie Texte nennen die Richtung. Die Winkel-Übung heißt „Slip nach außen und hinein“.
- Definition (Begriffe, neuer Grundbegriff „Slip nach außen und nach innen“): außen = der Kopf geht zur Außenseite seines Schlagarms, sein Arm geht an deiner Schulter vorbei, seine andere Hand ist weit weg – die sichere Seite und der normale Slip; innen = zur Innenseite, zwischen seine Arme, nah an seiner anderen Hand – darum nur mit sofortigem Konter (Haken über den Jab).
- Bewusst geblieben: „herausducken“ in der Selbstverteidigung (Befreiung aus einer Umklammerung, keine Abwehr gegen Schläge) und „Pendeln“ als eigene Technik.
- Interne Codes bleiben gleich, alte Sicherungen und Kombis funktionieren unverändert.
- Sprachclips: zwei neue je Stimme („Abtauchen unter dem Haken“, „Duck under the hook“).
- Test Teil 132 erwartet den neuen Namen in den Kombi-Wörtern (Begründung: Umbenennung durch den Betreiber; Code `duck` unverändert). Baseline neu geschrieben: nur zwei Hinweistexte („Abwehr Abtauchen“ → „Abwehr Slip“) haben sich geändert.

## Teil 158: Ohne Gürtel (10. Kup) beginnt die Formen-Einheit mit der ersten Form (31.12.2026)

Betreiber: „Ich habe keinen Gürtel bei ITF und auch deshalb den 10. Kup eingetragen. Warum bekomme ich bei Formen als erstes Choong-Moo?“

- Ursache: Die Prüfung vom 10. zum 9. Kup hat keine Form. Die Formen-Einheit fand für den eigenen und den nächsten Grad keine Form und nahm dann die höchste, für die es einen Ablauf gibt – gedacht nur für Dan-Grade.
- Jetzt: Gibt es für den eigenen, den nächsten oder den Prüfungsgrad keine Form, geht die Einheit den Weg nach oben bis zur ersten Form mit Ablauf – ITF Chon-Ji, WT Taegeuk Il Jang. Nur wenn oben keine mehr kommt (1. Dan, die Dan-Formen haben noch keinen Ablauf), bleibt es bei der höchsten.
- Unverändert: alle Grade mit eigener Form, die Wiederholungsform, die Technik-Einheiten. Neuer Test Teil 158.

## Teil 159: Der Fighter bestimmt Angriff, Abwehr und Konter bei „Angriff & Abwehr“ (01.01.2027)

Betreiber: „Bitte kümmere dich darum, dass die Fighter-Auswahl auch die Elemente für Angriff und Verteidigung beeinflusst.“

- Läuft der Schwerpunkt eines Fighters (Boxen, Kickboxen), bewertet „Angriff & Abwehr“ jede Paarung nach ihm: seine Art der Abwehr aus dem Stil-Profil (Kopfbewegung, Deckung oder Beinarbeit, +3), seine Haupttechnik als Angriff (+2) oder im Konter (+1), Abwehr (+2) und Angriff (+1) aus seinen offenen Kombis, Körpertreffer bei Körperkämpfern (+1).
- Gewählt wird weiter reihum nach Woche – aber nur unter den besten Paarungen (ein Punkt weniger zählt mit), mindestens zwei, damit nicht der ganze Schwerpunkt eine einzige Paarung übt.
- Der Konter kommt aus seinen Kombis, wenn eine nach dieser Abwehr weitergeht (nur Schläge und Tritte, höchstens drei) – z. B. Petrosyan: Block, dann Jab, Cross.
- Die Einheit sagt es im Hinweis („Im Stil von …: Angriff und Abwehr passen zu seiner Art zu kämpfen, der Konter kommt aus seinen Kombis“), Konter- und freie Runden nennen ihn. Sein Profil erklärt es bei den Kombis.
- Beispiele: Frazier Slip und Abtauchen unter dem Haken, Mayweather Parieren und Schulterrolle, Ali Seitschritt und Schräg raus, Buakaw Block und Ableiten gegen Kicks, Verhoeven Parieren und Checken.
- Ohne Fighter bleibt alles wie bisher; Baseline unverändert. Neuer Test Teil 159.

## Teil 160: Kicks bei „Angriff & Abwehr“ (01.01.2027)

Betreiber: „Gibt es auch Kicks bei Angriff und Verteidigung? Habe das bisher nur mit Jab und Cross gesehen … z. B. bekomme ich bei Bill Wallace nur Jab als Bewegung und Parieren.“

- Ursache: Mit einer Knie- oder Hüftgrenze strich „Angriff & Abwehr“ jede Paarung mit Kick-Angriff – strenger als die übrige App. Dazu wechselte die Paarung nur wöchentlich, und nur 3 von 9 Paarungen hatten einen Kick als Angriff.
- Grenzen wie überall (eigene Kombis, Fighter-Kombis): Knie – keine Low Kicks, Calf Kicks, Knie, gesprungenen oder gedrehten Kicks, kein Checken; Hüfte zusätzlich keine hohen Kicks. Das gilt jetzt auch im Konter: er endet vor einem Kick, den die Grenze nicht erlaubt (vorher konnte mit Hüftgrenze ein High Kick im Konter kommen). Dazu die Disziplin (Calf Kick nur K-1) und bei Kindern keine fortgeschrittenen Techniken.
- Neue Kick-Paarungen (nur Kickboxen, nur in dieser Einheit): High Kick → Doppeldeckung (ab Grundlage), Sidekick → Schritt zurück (ab Grundlage), Calf Kick → Checken (ab Grundlage, K-1), High Kick → Zurücklehnen (ab Fortgeschritten) – mit Hinweisen, Animation und Ansage.
- Kickboxen ohne eigenes Ziel und ohne Fighter: im Wechsel eine Woche mit Kick-Angriff, eine Woche mit den Händen.
- Mit Fighter zählt weiter seine Bewertung (Teil 159) – Bill Wallace bekommt mit Kniegrenze jetzt Sidekick → Schritt zurück (seine Beinarbeit und seine Kombis), Petrosyan ebenso; Test Teil 159 erwartet darum bei Petrosyan den Konter „Haken“ nach dem Schritt zurück (vorher Block – Jab, Cross). Test Teil 154 kennt die neuen Paarungen.
- Baseline neu geschrieben: nur die Kickbox-Einheit „Angriff & Abwehr“ des Einsteigerprofils (Wochenwechsel Kick/Hände). Neuer Test Teil 160.
- Nachgezogen (Betreiber: „Gilt das für die Schwerpunkte aller Fighter?“): Mit Fighter filtert das Ziel seines Schwerpunkts nicht mehr vorab, es zählt in seiner Bewertung (+3). Vorher blieb für den ganzen Schwerpunkt eine einzige Paarung (Hoost, Dekkers, Masato in K-1 nur Low Kick → Checken; Dekkers, Grigorian mit Kniegrenze nur Haken → Abtauchen). Der Low-Kick-Schwerpunkt zählt jetzt jeden Low Kick (auch Calf Kick, Low Kick innen), der High-Kick-Schwerpunkt hat einen eigenen Filter. Ein zweiter Test Teil 160 prüft alle 24 Box- und 21 Kickbox-Fighter mit ihrem eigenen Schwerpunkt: vier Wochen in seinem Stil, mindestens zwei Paarungen, mindestens eine mit Passung.

## Teil 161: Bill Wallace – seine Art der Abwehr zuerst, das vordere Bein, Woche ab Montag (01.01.2027)

Betreiber mit Bildschirmfotos: „Ich habe Bill Wallace – warum diese Übungen?“ (High Kick hinten → Doppeldeckung, Konter Cross, Haken, Roundhouse hinten).

- Ursache: Seine Art der Abwehr (Beinarbeit) zählte nur als Pluspunkt; der Schwerpunkt „High Kick“ (+3) holte damit die Doppeldeckung nach vorn. Die Seite der Kicks kam nicht aus seinen Kombis, darum hinteres Bein. Und die Woche des Wechsels lief intern von Donnerstag bis Mittwoch.
- Jetzt: Mit Fighter bleibt die Abwehr bei seiner Art (Kopfbewegung, Deckung, Beinarbeit), solange es mindestens zwei solche Paarungen gibt; Schwerpunkt und übrige Bewertung wählen darunter.
- Neue Kick-Paarung High Kick → Schritt zurück (ab Grundlage): raus aus seiner Reichweite, sofort wieder rein mit Jab, Cross, Roundhouse.
- Das vordere Bein: Kicks, die ein Fighter in seinen Kombis nur mit dem vorderen Bein tritt (Round- und High Kick zählen zusammen), kommen bei „Angriff & Abwehr“ im Angriff und im Konter vorne – Chips und Figur zeigen V, die Ansage sagt „vorne“. Wer beidseitig kickt (Aerts), behält die übliche Seite.
- Der Wochenwechsel läuft von Montag bis Sonntag.
- Für alle Fighter geprüft (Betreiber: „Bitte prüfe die Anpassungen für Wallace auch für alle anderen Fighter“): 24 Box- und 21 Kickbox-Fighter, jeweils mit ihrem eigenen Schwerpunkt, in Leichtkontakt mit Kniegrenze und in K-1 ohne Grenze. Überall bleibt die Abwehr bei seiner Art, mindestens zwei Paarungen wechseln, die Konter aus seinen Kombis greifen. Gefunden und behoben: Das vordere Bein galt auch im Konter und machte dort unnatürliche Doppel auf einer Seite (Hoost: Haken vorne, Roundhouse vorne). Jetzt gilt es nur im Angriff; der Konter folgt dem Ablauf seiner Kombination (nach dem Cross ist der Roundhouse ohnehin vorne, nach dem Haken vorne hinten). Ebenfalls gefunden: Die Schulterrolle zählte für jeden Deckungs-Boxer (Klitschko, Lewis, Hagler, Spence) – sie zählt jetzt nur für die, die sie in ihren Kombis haben (Mayweather, Crawford, Canelo); die übrigen parieren und blocken.
- Bill Wallace mit Kniegrenze, Leichtkontakt: im Wechsel High Kick vorne → Schritt zurück und Sidekick → Schritt zurück, Konter Jab, Cross, Roundhouse vorne.
- Tests: Teil 154 (der Low-Kick-Schwerpunkt bringt jeden Low Kick, auch den Calf Kick) und Teil 159 (Petrosyan: auch High Kick → Schritt zurück, Konter aus seiner Kombi) angepasst; neuer Test Teil 161. Baseline neu geschrieben: nur die Einheiten „Angriff & Abwehr“ (Woche ab Montag).
