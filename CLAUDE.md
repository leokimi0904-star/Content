# cyberlage.daily – Arbeitsanweisung für Claude

Faceless Cybersecurity-Kanal auf TikTok und Instagram, deutschsprachig, 9:16, Pop-Motion-Design mit KI-Stimme.
Claude recherchiert, schreibt das Skript, animiert, schneidet und liefert das Video im Chat. Gepostet wird vom Kanalbetreiber selbst.

Verbindlich: `KANAL-STANDARD.md` (Format, Design, Stimme, Inhaltsregeln).

## Ablauf einer Folge (3 Agenten in `.claude/agents/`)
1. **research**: 3 geprüfte Themen (≥ 2 Quellen), Ergebnis in `research/JJJJ-MM-TT.md`.
2. Der Kanalbetreiber wählt ein Thema. Ohne Wahl nimm die Empfehlung.
3. **skript**: Legt `episodes/<datum>-<stichwort>/` an mit `script.md` (Voiceover-Prompt + Szenenplan) und `caption.md`.
4. **schnitt**: ElevenLabs-Voiceover, `episode.js`, `tools/make_video.sh`, Prüfbogen, Ergebnis `final.mp4`.
5. Video und Caption im Chat übergeben (SendUserFile).

Zeitplan (Details in `KANAL-STANDARD.md`):
- **Daily News**: täglich, um 19:00 fertig im Chat, 5 Meldungen im Überblick, 45–60 s, Header `NEWS`.
- **Erklärvideo**: Mi, Fr, So, um 17:00 fertig im Chat, 30–60 s, Header `WISSEN`.
  - Themen z. B. BSI IT-Grundschutz, Phishing, Malware, NIS2, ISO 27001.

Automatischer Lauf: Alle Schritte ohne Rückfrage durchziehen. Research nimmt seine Empfehlung.
Am Ende `final.mp4` und `caption.md` mit SendUserFile in den Chat schicken.
Die Folge auf `main` committen und pushen (ohne mp4).

## Technik
- `template/pop.js`: Design-Bausteine (Sticker, Zähler, Checkliste, Illustrationen).
- `template/lib.js`: Grundfunktionen.
- `template/player.html?ep=episodes/<id>` lädt eine Folge.
- `tools/el_fetch.py <ep> <generation_id>`: ElevenLabs-Take + Wort-Zeitstempel in den Folgen-Ordner holen.
- `tools/vo_prepare.py`: Voiceover schneiden/straffen → `vo_final.wav`, `timeline.json` (Wort → Sekunde), `captions.json` (Untertitel).
- `tools/render.js <ep> preview|sheet|sfx|video`: Headless Chromium (Playwright), Canvas 1080×1920.
- `tools/sound.py`: Musikbett + Effekte.
- `tools/make_video.sh`: alles in einem Durchgang, Mix mit Ducking auf −14 LUFS.

Voraussetzungen:
- `npm install` (Schrift Rubik)
- Playwright + Chromium, ffmpeg, Python 3 mit numpy

Testlauf:
```bash
bash tools/make_video.sh episodes/2026-12-19-ryanair
```

## Regeln
- Nur belegte Fakten, Quelle im Bild, Schutz-Tipp am Ende.
- ElevenLabs:
  - Stimme `keqaIOtp0ePlmN5jgQfy`, Modell `eleven_v4`, je 1 Take.
  - Generierungen kosten Credits, also nicht wiederholen, nur um es nochmal zu versuchen.
- Fertige `.mp4` werden nicht eingecheckt (`.gitignore`).
- Eingecheckt werden: `vo_raw.mp3`, `vo_words.json`, `vo.json`, `episode.js`. Damit lässt sich jede Folge ohne neue Credits neu rendern.
