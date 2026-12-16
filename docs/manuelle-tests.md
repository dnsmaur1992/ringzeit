# Manuelle Tests (iPhone)

Zusammengeführt am 15.12.2026 (Teil 116) aus `geraete-checkliste.md`, `release-4-pruefung.md` und
`winterarc-mobility-test.md`. Die beiden Test-Anleitungen `technik-fitness-test.md` und `einheiten-progression-test.md`
bleiben eigene Dateien, weil sie je Repo verschieden sind (das Release-Werkzeug überträgt sie nicht).

## Offene Handtests seit Teil 95 (Stand 16.12.2026)

Kurz zusammengefasst, was seit Teil 95 nur auf dem iPhone geprüft werden kann – die Details stehen in den Berichten der
einzelnen Teile (`implementation-status.md`). Automatisch geprüft ist alles andere.

| Bereich | Prüfen | Seit |
|---|---|---|
| Ansagen | Neue Techniknamen, Winkelmuster, Aufgaben und die Ring-IQ-Fragen werden angesagt – auch mit „Musik hat Vorrang“ | 99–114 |
| Ansagen offline | Nach dem Update online öffnen, ~10 s warten, im Flugmodus ein Training mit Ansagen – die Ansagen kommen; nach dem nächsten Update kein neues Laden | 111 |
| Coach-Ansagen | Ausdauer „Schattenboxen/Sandsack nach Vorgabe“: kurze Kombis, genug Zeit zum Ausführen; Rundentimer mit Coach-Ansagen nach Länge der Kombi | 114–116 |
| Animationen | Kombinationen, Winkelmuster („Check und raus“, „Parieren und hinein“), Selbstverteidigung – Arme klar getrennt, markierter Schritt wandert mit | 100–114 |
| Seitstütz/Copenhagen | Links → 10 s Seitenwechsel → rechts, beide Felder gefüllt; nach Neuladen nur die fehlende Seite | 96, 107 |
| Halteübungen | Nicht gestoppt: Hinweis, Feld bleibt leer; Mobility „je Seite“ mit Gong zum Wechsel | 107 |
| Schwerpunkt | Auswahl, „Woche X von 4“, Frage 1–5 zu Beginn und am Ende, Rückblick im Profil | 105–114 |
| Weitere Einheit | „+ Weitere Einheit“ eintragen, Mobility geführt; die geplante Einheit bleibt offen | 114 |
| Einschränkungen | Hüfte, Ellbogen, Knie (Copenhagen kurz) – Hinweise in der Einheit | 108 |
| Entlastung | Keine automatische Entlastung mehr alle 5 Wochen | 112 |
| „Was ist neu“ | Erscheint nach dem Update einmal | 113 |
| Zuhause / Garage | Ortsnamen; Geräte „Stuhl / Couch“ und „Kleine Gewichte“ nur zu Hause; Matten-Hinweis bei Sprüngen | 120 |
| Stufen | Kraft-Einheit: „Stufe X von Y“, „Leichter/Schwerer“ wechselt die Übung; ⚡-Zeile mit der Sprung-/Klatschform vor Liegestütz bzw. Kniebeuge | 120 |
| Kraft-Einheit | Reihenfolge Aufwärmen → Aktivierung → Plyo → Kraft → Finisher → Halten; Plyo-Dosis „so viele saubere Wdh. wie möglich“; Seitstütz im Halte-Zirkel links/rechts | 121 |

## Geräte-Checkliste (Teil 7c)

Diese Liste ist für die Gesamtabnahme auf dem **iPhone mit installierter App** (Home-Bildschirm) gedacht. Hier stehen
nur Punkte, die die automatische Prüfung (`docs/final-check.md`) nicht belegen kann: Ton, Stimme, Bildschirm,
Hintergrund und Update. Ankreuzen, Datum eintragen und Abweichungen mit Screenshot melden.

Stand: App-Version 04.11.2026 06:24 (Repo `6799ac7`). **Android: nicht belegt** (kein Gerät verfügbar, Entscheidung des Betreibers vom 03.11.2026).

### Vorbereitung

- [ ] Pages-Update angekommen: App schließen (aus dem App-Umschalter wischen) und neu öffnen. Unter Profil → App & Daten steht die App-Version 04.11.2026 06:24 oder neuer.
- [ ] Eine eigene Sicherung exportieren (Profil → App & Daten → Sicherung). So geht bei den Tests nichts verloren.

### Ton, Stimme, Bildschirm

| Nr. | Prüfung | Erwartung | ✓ |
|---|---|---|---|
| G1 | Stummschalter auf **Ton**, Rundentimer starten | Ringglocke zu Rundenbeginn und -ende, kurzer Ton 10 s vor Ende | ☐ |
| G2 | Stummschalter auf **lautlos** | Hinweis „Schalter an der Seite auf Ton stellen“ ist sichtbar; Gong und Ansagen bleiben stumm (iOS-Verhalten) | ☐ |
| G3 | Coach-Ansagen im freien Rundentimer einschalten (je einmal Kickboxen, Boxen, Taekwondo) | Ansagen in der App-Sprache; bei Taekwondo Taekwondo-Kombis, auf dem Bildschirm in der gewählten Namensart | ☐ |
| G4 | Sprache auf EN, eine Runde mit Ansage | englische Stimme, englische Technikbegriffe | ☐ |
| G5 | Geführtes Training 5 Minuten laufen lassen, ohne den Bildschirm zu berühren | Bildschirm bleibt an, die Zeit läuft sichtbar weiter | ☐ |
| G6 | Musik aus einer anderen App läuft, dann Rundentimer starten | Glocke und Ansage sind hörbar; was mit der Musik passiert, bitte notieren (das hängt von iOS ab) | ☐ |

### Hintergrund, Neustart, Wiederaufnahme

| Nr. | Prüfung | Erwartung | ✓ |
|---|---|---|---|
| G7 | Mitten in einer Runde zum Home-Bildschirm, nach 1 Minute zurück | Timer zeigt die richtige Restzeit bzw. die nächste Phase; keine doppelte Glocke | ☐ |
| G8 | Mitten im geführten Training die App ganz schließen und neu öffnen | Angebot „Training fortsetzen“; die Position stimmt, der Timer kommt **pausiert** zurück; nichts wurde abgehakt oder gebucht | ☑ (04.11.2026) |
| G9 | Wiederaufnahme ablehnen | Plan bleibt, die Einheit kann neu begonnen werden | ☐ |
| G10 | Einheit vorzeitig abschließen (offene Übungen) | Rückfrage; Dauer und Anstrengung zählen im Verlauf, offene Übungen bleiben offen | ☐ |

### Offline und Update

| Nr. | Prüfung | Erwartung | ✓ |
|---|---|---|---|
| G11 | Flugmodus an, App öffnen | App startet vollständig, Training und Timer funktionieren | ☑ (04.11.2026) |
| G12 | Flugmodus aus, nach dem nächsten Upload App zweimal öffnen | Beim zweiten Start ist die neue Version da (Profil → App & Daten) | ☐ |
| G13 | Stabile App „Ringzeit“ und „Ringzeit Dev“ nacheinander öffnen | beide behalten ihre eigenen Daten; keine vermischt die andere | ☑ (04.11.2026) |

### Sportarten (je eine Stichprobe)

| Nr. | Prüfung | Erwartung | ✓ |
|---|---|---|---|
| G14 | Hauptsport Taekwondo WT: Heute, Einheit, Training beginnen, abschließen | Dobok-Bild, koreanische Namen, „Aktive Beweglichkeit“ in der Technikeinheit, Verlaufseintrag | ☐ |
| G15 | Hauptsport Boxen: dasselbe | keine Kicks, Runden 3:00, „Handgelenk & Griff“ bzw. „Handgelenk & Körperabhärtung“ | ☐ |
| G16 | Hauptsport Kickboxen: dasselbe | wie vor dem Projekt | ☐ |
| G17 | Sicherung wieder einspielen | Stand wie vor dem Test; Grade, Stil und Verlauf vollständig | ☐ |

Geprüft am: 04.11.2026 (G8, G11, G13 durch den Betreiber; übrige Punkte in der laufenden Nutzung ohne Auffälligkeit)  Gerät: iPhone, installierte App  Ergebnis: Gesamtabnahme 04.11.2026 08:47

Geprüft am: ________  Gerät/iOS-Version: ________________  Ergebnis: ☐ alles erfüllt ☐ Abweichungen (Liste anhängen)


## Archiv: Ringzeit – Prüfung und Release 4 vom 09.11.2026

### Geprüfte Stände

- Dev: `dnsmaur1992/ringzeit-dev@3385b8b`. Alle 18 Dateien des vorherigen Abschlussbewertungs-Pakets
  sind bytegleich angekommen, einschließlich Root-HTML und Service Worker. 257 Tests und Baseline bestanden.
- Prod vorher: `dnsmaur1992/ringzeit@e23d121`. 241 Tests und bisherige Baseline bestanden.
  Es fehlen dort Technik/Fitness-Trennung und die neue gemeinsame Abschlusssteuerung.
- Release-Kandidat: Dev-Funktionen auf Prod-Kennung übernommen, mit aktuellem Update-Hinweis und
  schonender Aktualisierung alter unbegonnener Planvorschauen. Anleitung: `release.md`, Abschnitt 9.

### Umsetzung

Eine abschließende Pflichtbewertung mit fünf Emojis ersetzt die Zwischenfragen. Automatische Erhöhungen
bei sehr locker (+10 %) und locker (+5 %); optionale Anpassung bei fordernd (+5 %), hart (−5 %) und
am Limit (−10 %), sonst beibehalten. Die Schritte wirken über Pausen innerhalb derselben Trainingsgattung
und Sportart/Stil/Disziplin, getrennt nach körperlicher Ausgangsstufe. Faktor auf 0,8–1,2 begrenzt;
Schutzregeln und Periodisierung vorrangig. Keine pauschal behauptete physiologische Prozentsteigerung.

### Befund beim Prod-Übergang

Ein bereits gespeicherter alter Plan hätte keine neuen Dosierungs-Metadaten. Deshalb werden nur alte,
noch vollständig unbegonnene Vorschauen ab heute einmal neu erzeugt, mit ihrer gewählten Dauer,
Ausrüstung, Ort, Sport, Stil und Gattung. Ablaufposition, Satzdaten, Haken, Rundenfortschritt und
Wiederaufnahme-Snapshot schützen bestehende Einheiten vor dieser Neuberechnung. Historische Pläne bleiben.

### Nachweise

| Prüfung | Ergebnis |
|---|---|
| Prod-Release-Tests | 261 bestanden |
| Vergleichsbasis | 24 Profile × 9 Einheiten plus 2 Abläufe bestanden |
| Gegen vorherige Prod-Baseline | Neue Technik-/Fitness-/Steuerungs-Metadaten und 49 präzisierte Hinweistexte; keine sonstigen Übungs-/Dosierungsabweichungen bei identischen Ausgangseinstellungen |
| Vollständige Ablaufmatrix | 648 Einheiten, 0 Befunde |
| Zusatzprüfungen H1–H9 | bestanden, inklusive 216 Text-/Timer-Vergleiche |
| Vorherige Daten | Synthetische Fixtures erzeugt mit tatsächlichem vorherigem Prod-Code e23d121; Kickboxen, Boxen, WT, ITF |
| Datenerhalt | Profil, Verlauf, Tests, Gewicht, Turniere, Overrides, Fortschritt und erneutes Laden geprüft |
| Kennungen | Ringzeit / ringzeit.v1 / ringzeit.resume.v1; kein Wechsel auf Dev-Schlüssel |
| Cacheaktivierung | Alte Prod-Caches entfernt; Dev-/Fremdcaches und aktueller Prod-Cache bleiben (Simulation) |
| Build/Paket | Produktionsbuild, JavaScript-Syntax, nichtleere Austauschdateien und ZIP-Inhalte geprüft |

### Praktische Grenze

Keine neue Prüfung in einem echten Browser oder auf iPhone/Android durchgeführt. Tests verwenden
Produktionscode mit ersetzten Browser-Diensten; reale Offline-Aktualisierung, Darstellung, Ansagen und
Bildschirm-Wachhalten sind nach Upload manuell zu kontrollieren. Das Paket ist vorbereitet, nicht veröffentlicht.
Es gibt keine Garantie für Trainingswirkung; die vorhandenen Grenzen und vorsichtige Steuerung bleiben aktiv.


## Archiv: Prod-Korrektur: Winter-Arc-Mobility (09.11.2026)

Basis: `dnsmaur1992/ringzeit@f0048fd` (Release 4). Dieses Paket enthält nur Austauschdateien
für die stabile App. Gleiche Ordnerpfade verwenden, nichts löschen. `index.html` und `sw.js` in
der Repository-Wurzel gemeinsam mit Quelle, Tests und Dokumentation ersetzen.

### Behobene Punkte

1. Winter-Arc-Mobility zeigt die vorhandene Skizze der aktuellen Übung, dynamisch oder als Halteposition.
   Es wird derselbe SVG-Renderer wie im regulären Training verwendet. Die Größe bleibt auf 320 px begrenzt.
2. Für Zeitlupen-Kicks fehlte bisher die Skizze: Knie anziehen / kontrolliert strecken, langsamer Zyklus.
   Die Darstellung ist schematisch; der Übungstext beschreibt weiterhin die auszuführenden Kicks.
3. In der Mobility-Pause steht die angezeigte Restzeit still, statt wieder die volle Phasendauer anzuzeigen.
   Auch nach erneutem Rendern/Seitenwechsel kommt die Anzeige aus derselben Uhr wie der Ablauf.
   Die Skizzenanimation pausiert in dieser Ansicht mit dem Training.
4. Die kleine Übungsskizze im Rundentimer verwendete in der Arbeitsphase versehentlich den deutschen
   Namen statt der stabilen Übungs-ID. Sie erscheint jetzt wie zuvor schon in der Pausenvorschau.

### Handprüfung nach Upload

- Nach der Pages-Veröffentlichung App online schließen und neu öffnen; notfalls noch einmal neu starten.
- Winter Arc → Mobility öffnen: Vorschau ansehen und starten. Aktuelle Übung hat eine passende Skizze.
- Dynamische Übung bewegt sich; Halteübung darf statisch sein und zeigt „Halten“ / „Hold“.
- Eine Zeitübung einige Sekunden laufen lassen, pausieren, warten, fortsetzen:
  Restzeit bleibt in der Pause gleich und läuft anschließend von dort weiter.
- Seitenwechsel und nächste Übung prüfen. Bei Wiederholungen bleibt „Weiter“ manuell bedienbar.
- Früh abbrechen: kein automatischer Mobility-Haken. Bis zum Ende durchführen: Haken wie bisher.
- Falls die Folge Zeitlupen-Kicks enthält, ist die Illustration langsamer als die übrigen dynamischen Skizzen.
- In einer Konditionsrunde mit Übungsskizze zeigt auch die Arbeitsphase die kleine Skizze.
- Auf dem Handy prüfen, dass die Schaltflächen erreichbar bleiben (bei kleiner Höhe scrollen).

### Prüfung im Code

264 Tests einschließlich neuer Regressionsfälle sowie Kickbox-Baseline. Ablaufmatrix mit 216 Einheiten
und H1–H9. Die neuen Tests prüfen Skizzenabdeckung im Mobility-/Cool-down-Katalog, Wiedergabe je Sport/Stil
und Sprache, echte Restzeit nach Pause/Fortsetzen und die kompakte Rundentimer-Skizze.
Produktionsbuild und ZIP werden vor Ausgabe geprüft. Keine neue echte Browser-/Geräteabnahme.
