# cyberlage.daily – Kanal-Standard (Stand 19.12.2026)

## Zeitplan (Video liegt fertig im Chat, gepostet wird vom Kanalbetreiber)
| Format | Wann fertig | Tage | Länge |
|---|---|---|---|
| Daily News: 5 Meldungen im Überblick | 19:00 | täglich | 45–60 s |
| Erklärvideo (WISSEN) | 17:00 | Mi, Fr, So | 30–60 s |

Zeitzone Europe/Berlin. Die Produktion startet ca. 75 Minuten vorher.

## Format
- 9:16, 1080 × 1920, 30 fps, H.264 + AAC 48 kHz, −14 LUFS
- Plattformen: TikTok + Instagram Reels

## Design: „Pop“ (freigegeben)
- Bausteine: `template/pop.js`. Beispiele:
  - Daily News (5 Meldungen): `episodes/2026-12-19-news/`
  - Erklärvideo: `episodes/2026-12-19-wissen-phishing/`
  - Einzelthema, langes Format: `episodes/2026-12-19-douglas-flaconi/`
  - 15-s-Pilot: `episodes/2026-12-19-ryanair/`
- Farbflächen je Szene (gelb, blau, koralle, creme, blau, mint, gelb), Farbwischer als Übergang
- Dicke schwarze Konturen, harte Schatten, Schrift Rubik 800/900
- Langes Format:
  - Bühne für Grafik y 280–1250
  - Untertitel Wort für Wort darunter (y ≈ 1310, aktuelles Wort gelb, `captions()`)
  - Szenen-Sticker zeigen Schlüsselwörter, nicht den ganzen Satz
- Erklärvideos: Header `WISSEN`, nummerierte Kapitel (`chapter()`), am Ende „Video speichern!“
- Daily News:
  - Header `NEWS`
  - Intro mit Datum, „5 CYBER-NEWS“ und den 5 Schlagzeilen ab Frame 0
  - Danach je Meldung eine Szene: Fortschrittspunkte, Nummer und Titel (`newsHead`), eine Illustration, höchstens 3 kurze Fakten-Sticker, Quellen klein
  - Dann „Tipp des Tages“
  - Zum Schluss eine **eigene Sequenz** für „Folg uns für die tägliche Cyberlage“ (`outroFollow`)
    - Nur „FOLG UNS!“, die Zeile darunter und die große Folgen-Karte mit Klick
    - Keine Kopfzeile, keine Untertitel, keine anderen Infos
- Frame 0 muss als Vorschaubild funktionieren (Hook sofort lesbar)
- Safe-Zone: Inhalt zwischen x 96–930, nichts Wichtiges unter y ≈ 1560
- Ende: Folgen-Karte nach dem letzten Wort, ca. 2 s Nachlauf

## Stimme (freigegeben)
- ElevenLabs „Jan – Social Media Creator“, voice_id `keqaIOtp0ePlmN5jgQfy`
- Modell `eleven_v4`, 1 Take pro Folge
- Tags: [excited] Hook, [serious] Fakten, [warmly] Tipp
- Schwierige Namen per IPA, z. B. APEXX → /ˈeɪpɛks/
- Länge (Jan spricht ca. 2,1 Wörter/s, im Schnitt schneller gemacht):
  - Daily News: 100–125 Wörter, Tempo ×1,08 → ca. 45–55 s
  - Erklärvideo: 80–120 Wörter, Tempo ×1,05
- Kosten: ca. 300–450 Credits pro Folge. Starter-Plan mit 32.300 Credits/Monat reicht für ca. 43 Folgen.
- Musikbett leise darunter, mit Ducking

## Quellen (nur sehr seriös)
- Erste Wahl:
  - Medien: heise online, Handelsblatt, golem, tagesschau, Spiegel, FAZ, SZ, Zeit
  - Behörden: BSI, CERT-Bund, Verbraucherzentrale
  - Unternehmens- und Behördenmitteilungen
- Ergänzend, international: BleepingComputer, The Record, SecurityWeek
- Mindestens 2 unabhängige Quellen, mindestens eine davon aus der ersten Wahl
- Keine Blogs oder Aggregatoren als alleinige Quelle. Paywalls werden nicht umgangen.

## Inhalt
- Nur belegte Fakten, Quelle im Bild nennen
- Immer mit Schutz-Tipp für Zuschauer enden
- Handle „@cyberlage.daily“ ist Platzhalter – Verfügbarkeit noch prüfen
