# cyberlage.daily

Produktions-Repo für einen faceless Cybersecurity-Kanal (TikTok + Instagram).

- **Daily News:** 15 s, jeden Tag ein aktueller Sicherheitsvorfall.
- **Erklärvideos:** 3× pro Woche, Grundlagen leicht erklärt.

Stil: Pop-Motion-Design (Farbflächen, Sticker-Captions, flache Illustrationen) mit KI-Stimme.

```
.claude/agents/   research.md · skript.md · schnitt.md   (die 3 Agenten)
template/         pop.js (Design-Bausteine) · lib.js · player.html
tools/            vo_prepare.py · render.js · sound.py · make_video.sh
episodes/<id>/    script.md · caption.md · episode.js · vo_raw.mp3 · vo_words.json · vo.json · timeline.json
research/         Themenvorschläge pro Tag
KANAL-STANDARD.md Format, Design, Stimme, Inhaltsregeln
```

## Video neu rendern
```bash
npm install
bash tools/make_video.sh episodes/2026-12-19-ryanair
```
Ergebnis:
- `episodes/<id>/final.mp4` (1080×1920, 30 fps, −14 LUFS)
- Prüfbogen in `episodes/<id>/preview/sheet.png`

Benötigt: Node 18+, Playwright mit Chromium, ffmpeg, Python 3 mit numpy.

Siehe `CLAUDE.md` für den vollständigen Ablauf.
