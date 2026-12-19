#!/usr/bin/env bash
# Komplette Produktion einer Folge: Voiceover -> Sound -> Mix -> Video -> Prüfbogen
#   tools/make_video.sh episodes/<id>
# Erwartet im Ordner: vo_raw.mp3, vo_words.json, episode.js (optional vo.json)
# Ergebnis: episodes/<id>/final.mp4 und preview/sheet.png
set -euo pipefail
EP=${1%/}
cd "$(dirname "$0")/.."
[ -f "$EP/episode.js" ] || { echo "Fehlt: $EP/episode.js"; exit 1; }

echo "1/5 Voiceover schneiden + Wort-Timing"
python3 tools/vo_prepare.py "$EP"
echo "2/5 Soundeffekte aus episode.js"
node tools/render.js "$EP" sfx
echo "3/5 Musikbett + Effekte"
python3 tools/sound.py "$EP"
echo "4/5 Mix (Musik duckt unter der Stimme, -14 LUFS)"
DUR=$(python3 -c "import json;print(json.load(open('$EP/sfx.json'))['duration'])")
ffmpeg -v error -y -i "$EP/bed.wav" -i "$EP/vo_final.wav" -filter_complex \
 "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=whole_dur=$DUR,asplit=2[vo][sc];[0:a]volume=0.55[bed];\
[bed][sc]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=350[duck];\
[duck][vo]amix=inputs=2:weights='1 1.6':normalize=0,atrim=0:$DUR,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" \
 -ac 2 "$EP/mix.wav"
echo "5/5 Video rendern"
node tools/render.js "$EP" video "$EP/final.mp4" "$EP/mix.wav"
node tools/render.js "$EP" sheet
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of compact "$EP/final.mp4"
ffmpeg -hide_banner -i "$EP/final.mp4" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
echo "Fertig: $EP/final.mp4"
