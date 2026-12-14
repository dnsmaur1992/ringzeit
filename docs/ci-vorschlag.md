# Vorschlag: automatische Prüfungen mit GitHub Actions

Stand 14.12.2026 (Teil 111). **Nur ein Vorschlag – nichts ist eingerichtet**, es wird nichts automatisch veröffentlicht.

## Ziel

Jeder Upload nach `ringzeit-dev` startet die Prüfungen, die heute vor jedem Paket von Hand laufen. Ein rotes Kreuz am
Commit zeigt sofort, wenn etwas nicht stimmt. Die Veröffentlichung nach `ringzeit` bleibt von Hand
(`tools/release.py` → ZIP-Upload).

## Ablauf (eine Datei `.github/workflows/pruefung.yml` in ringzeit-dev)

| Schritt | Befehl | Dauer (ca.) |
|---|---|---|
| Abhängigkeiten | `npm ci` | 1 Min. |
| Build | `python3 tools/build_pwa.py --readable` | < 1 Min. |
| Tests | `node --test tests/*.test.mjs`, zusätzlich mit `RZ_SEED` 7, 99, 2026 (parallel als Matrix) | 15–20 Min. je Lauf |
| Kickbox-Vergleich | `node tests/baseline.mjs` | 1 Min. |
| Gesamtprüfung | `node tests/final-check.mjs` | 10–20 Min. |
| Browserprüfung | `timeout 280 node tests/final-browser.cjs` (Playwright-Chromium) | 5 Min. |
| Release-Trennung | `python3 tools/release.py /tmp/rel && node tests/isolation.e2e.mjs /tmp/rel` | 5 Min. |

## Rahmen

- Öffentliches Repository: GitHub-Runner sind kostenlos. Bei einem privaten Repository zählen die Minuten gegen das
  Freikontingent (2 000 Min./Monat) – mit 4 Seeds etwa 80–100 Min. je Upload, also eher nur ein Seed pro Upload und die
  anderen nachts oder von Hand.
- Kein Zugriff auf Secrets nötig, keine Schreibrechte; `permissions: contents: read`.
- Die persönliche Sicherung wird **nicht** verwendet (sie liegt nicht im Repo und gehört nicht dorthin).
- Die Sprachpakete (`voice/`) werden nicht neu gebaut, nur geprüft, ob Index und Tondatei zusammenpassen.

## Offen vor einer Einrichtung

- Sollen Uploads, die nur `docs/` ändern, übersprungen werden (`paths-ignore`)?
- Soll ein fertiges Prod-Release als Artefakt zum Herunterladen angehängt werden (kein automatischer Upload nach
  `ringzeit`)?
