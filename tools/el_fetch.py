#!/usr/bin/env python3
"""ElevenLabs-Take in einen Folgen-Ordner holen: vo_raw.mp3 + vo_words.json

  python3 tools/el_fetch.py episodes/<id> <generation_id>

Die generation_id steht in der Antwort von creative_get_flow_run_status (generations[].id).
Das Skript sucht die zugehörige Antwort (words + fallback_download_url) im Claude-Code-Verlauf
dieser Sitzung (~/.claude/projects/*/*.jsonl), damit die Wortliste nicht abgeschrieben werden muss.
"""
import json, os, sys, glob, subprocess

def walk(o, gid, out):
    if isinstance(o, dict):
        if o.get('generation_id') == gid:
            if 'words' in o: out['words'] = o['words']
            if 'fallback_download_url' in o: out['url'] = o['fallback_download_url']
            elif 'download_url' in o and 'url' not in out: out['url'] = o['download_url']
        for v in o.values(): walk(v, gid, out)
    elif isinstance(o, list):
        for v in o: walk(v, gid, out)
    elif isinstance(o, str) and gid in o and o.lstrip()[:1] in '{[':
        try: walk(json.loads(o), gid, out)
        except Exception: pass

def main():
    ep, gid = sys.argv[1].rstrip('/'), sys.argv[2]
    files = sorted(glob.glob(os.path.expanduser('~/.claude/projects/**/*.jsonl'), recursive=True), key=os.path.getmtime, reverse=True)
    out = {}
    for f in files:
        for line in open(f, errors='ignore'):
            if gid in line and ('"words' in line or 'download_url' in line):
                try: walk(json.loads(line), gid, out)
                except Exception: pass
        if 'words' in out and 'url' in out: break
    if 'words' not in out or 'url' not in out:
        sys.exit(f'Nicht gefunden: {gid} (erst creative_get_flow_run_status bis all_completed abfragen)')
    os.makedirs(ep, exist_ok=True)
    json.dump(out['words'], open(os.path.join(ep, 'vo_words.json'), 'w'), ensure_ascii=False, indent=0)
    subprocess.run(['curl', '-sSf', '--retry', '3', '-o', os.path.join(ep, 'vo_raw.mp3'), out['url']], check=True)
    print(f'{ep}: vo_raw.mp3 ({os.path.getsize(os.path.join(ep, "vo_raw.mp3"))} Bytes), {len(out["words"])} Wörter')

if __name__ == '__main__':
    main()
