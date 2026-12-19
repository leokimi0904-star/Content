#!/usr/bin/env python3
"""Musikbett + Soundeffekte für eine Folge.

  python3 tools/sound.py episodes/<id>   # liest sfx.json (von render.js sfx), schreibt bed.wav

Effekt-Typen in sfx.json: {"t":s, "type":..., "g":gain, "pan":-1..1, ...}
  boom          tiefer Einschlag (Hook)
  pop  f,d      Sticker-Pop (f = Tonhöhe)
  whoosh d      Szenenwechsel
  clack         Schloss/Klick metallisch
  click f       kurzer Klick (z. B. Folgen-Button)
  ticks until   Zähler-Ticks von t bis until
  ding          heller Abschluss-Ton (Zähler fertig)
Musik: C-Dur-Pad, Kick, Hats, Marimba-Arpeggio, 120 BPM (Pop-Standard).
"""
import json, wave, sys, os
import numpy as np

SR = 48000
rng = np.random.default_rng(3)

def tt(d): return np.arange(int(SR * d)) / SR
def lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); acc = 0.0
    for i, v in enumerate(x): acc = (1 - a) * v + a * acc; y[i] = acc
    return y
def hp(x, fc): return x - lp(x, fc)
def kick(): t = tt(0.3); return np.sin(2 * np.pi * np.cumsum(48 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 10)
def hat(): t = tt(0.05); return hp(rng.standard_normal(len(t)), 7000) * np.exp(-t * 80)
def marimba(f, d=0.25): t = tt(d); return (np.sin(2*np.pi*f*t) + 0.25*np.sin(2*np.pi*4*f*t)*np.exp(-t*40)) * np.exp(-t*14)
def pop(f=500, d=0.1): t = tt(d); return np.sin(2 * np.pi * np.cumsum(f * (1 + 1.8 * t / d)) / SR) * np.exp(-t * 30)
def click(f=2400): t = tt(0.018); return np.sin(2 * np.pi * f * t) * np.exp(-t * 300)
def whoosh(d=0.45):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros_like(n); seg = len(n) // 5
    for k in range(5):
        a, b = k * seg, (k + 1) * seg if k < 4 else len(n)
        out[a:b] = hp(lp(n[a:b], 500 + (k + 1) * 1000), 200)
    return out * np.sin(np.pi * (t / d) ** 0.7) ** 2
def boom(): t = tt(1.2); return np.sin(2 * np.pi * np.cumsum(40 + 60 * np.exp(-t * 6)) / SR) * np.exp(-t * 3)
def clack(): t = tt(0.12); return hp(rng.standard_normal(len(t)), 1200) * np.exp(-t * 60) + np.sin(2*np.pi*900*t) * np.exp(-t*50) * 0.6

def main():
    ep = sys.argv[1].rstrip('/')
    data = json.load(open(os.path.join(ep, 'sfx.json')))
    dur = data.get('duration', 15.0); N = int(SR * dur)
    L = np.zeros(N); R = np.zeros(N)

    def add(s, t0, g=1.0, pan=0.0):
        i = int(t0 * SR); j = min(N, i + len(s))
        if i >= N or j <= 0 or i < 0: return
        s = s[:j - i] * g; L[i:j] += s * np.sqrt((1 - pan) / 2) * 1.414; R[i:j] += s * np.sqrt((1 + pan) / 2) * 1.414

    # Musikbett
    t = np.arange(N) / SR; pad = np.zeros(N)
    for f, g in [(65.4, .8), (130.8, .4), (164.8, .35), (196, .35), (261.6, .2)]:
        pad += g * np.sin(2 * np.pi * f * t + 0.3 * np.sin(2 * np.pi * 0.2 * t))
    pad = lp(pad, 1200) * np.minimum(1, t / 0.05) * np.minimum(1, (dur - t) / 0.5); L += pad * 0.08; R += pad * 0.08
    notes = [261.6, 329.6, 392, 523.3, 392, 329.6]
    for k in range(int(dur * 4)):
        tb = k * 0.25
        if tb > dur - 0.4: break
        if k % 2 == 0: add(kick(), tb, 0.5)
        else: add(hat(), tb, 0.08, pan=0.3 if k % 4 == 1 else -0.3)
        add(marimba(notes[k % 6], 0.22), tb, 0.09, pan=-0.2 if k % 2 else 0.2)

    # Effekte
    for e in data['events']:
        ty, t0, g, pan = e['type'], e['t'], e.get('g', 0.2), e.get('pan', 0.0)
        if ty == 'boom': add(boom(), t0, g, pan)
        elif ty == 'pop': add(pop(e.get('f', 500), e.get('d', 0.12)), t0, g, pan)
        elif ty == 'whoosh': add(whoosh(e.get('d', 0.45)), t0, g, pan)
        elif ty == 'clack': add(clack(), t0, g, pan)
        elif ty == 'click': add(click(e.get('f', 3200)), t0, g, pan)
        elif ty == 'ding': add(marimba(e.get('f', 1046), 0.4), t0, g, pan)
        elif ty == 'ticks':
            tc, i = t0, 0
            while tc < e['until']: add(click(1800 + i * 30), tc, g, 0.15); i += 1; tc += 0.05
        else: print('Unbekannter Effekt:', ty, file=sys.stderr)

    mix = np.stack([L, R], 1); mix *= 0.9 / np.max(np.abs(mix))
    with wave.open(os.path.join(ep, 'bed.wav'), 'wb') as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype('<i2').tobytes())
    print(f'bed.wav {dur}s, {len(data["events"])} Effekte')

if __name__ == '__main__':
    main()
