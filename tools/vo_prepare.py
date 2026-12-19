#!/usr/bin/env python3
"""Voiceover vorbereiten: schneiden, straffen, Wort-Timing auf die Videozeit umrechnen.

  python3 tools/vo_prepare.py episodes/<id> --analyze   # Wörter, Pausen, nötiges Tempo anzeigen
  python3 tools/vo_prepare.py episodes/<id>             # -> vo_final.wav + timeline.json

Eingaben im Folgen-Ordner:
  vo_raw.mp3      Take von ElevenLabs
  vo_words.json   'words'-Liste aus creative_get_flow_run_status ([{text,start,end}, ...])
  vo.json         optional: {"cuts": [[von,bis],...], "gap": 0.10, "tempo": "auto"|1.06,
                             "aliases": {"/ˈeɪpɛks/": "APEXX"}, "target": 15.0}
Schlüssel in timeline.json = Wort genau wie im Skript (mit Satzzeichen), Audio-Tags [..] entfallen,
doppelte Wörter bekommen 2, 3, ... angehängt (z. B. "sind2"), "_ende" = Ende der letzten Silbe.
"""
import json, re, subprocess, sys, os

def load_words(path):
    d = json.load(open(path))
    if isinstance(d, dict): d = d.get('words', d)
    return [w for w in d if not re.fullmatch(r'\[.*\]', w['text'].strip()) and w.get('type', 'word') == 'word']

def silences(mp3):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', mp3, '-af', 'silencedetect=n=-38dB:d=0.06', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r)]
    en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r)]
    return list(zip(st, en))

def duration(f):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f],
                                capture_output=True, text=True).stdout)

def main():
    ep = sys.argv[1].rstrip('/'); analyze = '--analyze' in sys.argv
    raw = os.path.join(ep, 'vo_raw.mp3')
    words = load_words(os.path.join(ep, 'vo_words.json'))
    cfg = {'cuts': [], 'gap': 0.10, 'tempo': 'auto', 'aliases': {}, 'target': 15.0}
    if os.path.exists(os.path.join(ep, 'vo.json')): cfg.update(json.load(open(os.path.join(ep, 'vo.json'))))
    target = cfg['target']; src_len = duration(raw)
    end = min(src_len, words[-1]['end'] + 0.12)

    if analyze:
        print(f'Take: {src_len:.2f}s, Sprache bis {words[-1]["end"]:.2f}s, Ziel {target}s')
        sil = silences(raw)
        for i, w in enumerate(words):
            gap = (words[i + 1]['start'] - w['end']) if i + 1 < len(words) else 0
            mark = '   <- Pause %.2fs' % gap if gap > 0.15 else ''
            print(f'{w["start"]:6.2f}-{w["end"]:6.2f}  {w["text"]}{mark}')
        print('Stille (ffmpeg, für saubere Schnitte):', ', '.join(f'{a:.2f}-{b:.2f}' for a, b in sil))
        need = (words[-1]['end'] + 0.12) / (target - 0.3)
        print(f'Tempo ohne Schnitt nötig: {need:.3f}  (über 1.10 klingt gehetzt -> Satz streichen oder Skript kürzen)')
        return

    # Segmente = Take ohne Schnittbereiche
    segs, pos = [], 0.0
    for a, b in sorted(cfg['cuts']):
        segs.append((pos, a)); pos = b
    segs.append((pos, end))
    gap = cfg['gap'] if cfg['cuts'] else 0.0
    speech = sum(b - a for a, b in segs) + gap * (len(segs) - 1)
    tempo = cfg['tempo']
    if tempo == 'auto':
        tempo = round(min(1.10, max(1.0, speech / (target - 0.3))), 3)
    final_len = speech / tempo
    if final_len > target - 0.15:
        print(f'WARNUNG: Voiceover {final_len:.2f}s ist zu lang für {target}s. Skript kürzen oder cuts setzen.', file=sys.stderr)

    def remap(t):
        off = 0.0
        for i, (a, b) in enumerate(segs):
            if a - 0.05 <= t < b: return round((off + max(0.0, t - a)) / tempo, 3)
            off += (b - a) + gap
        return None  # liegt in einem Schnitt

    tl, seen, caps = {}, {}, []
    for w in words:
        key = cfg['aliases'].get(w['text'], w['text'])
        t = remap(w['start'])
        if t is None: continue
        e = remap(min(w['end'], w['start'] + 1.5) - 0.001)
        caps.append({'w': re.sub(r'[,.:;\u2013\u201e\u201c"]+$', '', re.sub(r'^[\u201e\u201c"]+', '', key)) or key,
                     's': t, 'e': e if e is not None and e > t else round(t + 0.25, 3),
                     'b': 1 if re.search(r'[.!?:,\u2013]["\u201c]?$', key) else 0})
        seen[key] = seen.get(key, 0) + 1
        if seen[key] > 1: key = f'{key}{seen[key]}'
        tl[key] = t
    tl['_ende'] = round(final_len - 0.1, 3)
    json.dump(tl, open(os.path.join(ep, 'timeline.json'), 'w'), indent=1, ensure_ascii=False)
    # Untertitel: Wort (wie angezeigt), Start, Ende – für captions() in pop.js
    json.dump([c for c in caps if c['w'] not in ('\u2013', '-')], open(os.path.join(ep, 'captions.json'), 'w'), ensure_ascii=False)

    parts, labels = [], []
    for i, (a, b) in enumerate(segs):
        fi = ',afade=t=in:d=0.02' if i > 0 else ''
        parts.append(f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS{fi},afade=t=out:st={max(0, b - a - 0.03)}:d=0.03[s{i}]')
        labels.append(f'[s{i}]')
        if i < len(segs) - 1:
            parts.append(f'aevalsrc=0:d={gap}:s=44100[g{i}]'); labels.append(f'[g{i}]')
    f = ';'.join(parts) + ';' + ''.join(labels) + f'concat=n={len(labels)}:v=0:a=1,atempo={tempo},highpass=f=70,' \
        'acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,aresample=48000[out]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-filter_complex', f, '-map', '[out]', '-ac', '1',
                    os.path.join(ep, 'vo_final.wav')], check=True)
    print(f'vo_final.wav {duration(os.path.join(ep, "vo_final.wav")):.2f}s, Tempo {tempo}, {len(tl) - 1} Wörter -> timeline.json')

if __name__ == '__main__':
    main()
