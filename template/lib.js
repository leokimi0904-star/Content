// Gemeinsame Helfer für alle Video-Templates (1080x1920, Zeit t in Sekunden)
const W = 1080, H = 1920, SAFE_L = 96, SAFE_R = 930, MAXW = SAFE_R - SAFE_L;
// Einheitlicher Ablauf (Sounddesign ist darauf synchronisiert)
const T = { B: 2.2, C: 4.4, D: 8.6, E: 12.0, END: 15 };
const cv = document.getElementById('c'), ctx = cv.getContext('2d');

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const eOut = x => 1 - Math.pow(1 - x, 3);
const eInOut = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eBack = x => { const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
// Szenen überlappen leicht (kein leerer Bildschirm beim Wechsel)
const vis = (t, a, b) => Math.min(a < 0 ? 1 : eOut(prog(t, a - .1, a + .18)), 1 - eOut(prog(t, b - .18, b)));
// deterministisches Rauschen
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

function setFont(sz, w, f) { ctx.font = `${w} ${sz}px ${f}`; }
function txt(s, x, y, { sz = 60, w = 700, f = 'Inter', col = '#fff', a = 1, align = 'left', ls = 0 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; setFont(sz, w, f); ctx.letterSpacing = ls + 'px';
  ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.fillText(s, x, y); ctx.restore();
}
function measure(s, sz, w = 700, f = 'Inter', ls = 0) {
  ctx.save(); setFont(sz, w, f); ctx.letterSpacing = ls + 'px'; const m = ctx.measureText(s).width; ctx.restore(); return m;
}
function fit(s, sz, maxW, w = 700, f = 'Inter', ls = 0) { while (measure(s, sz, w, f, ls) > maxW && sz > 16) sz -= 2; return sz; }
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function textIn(s, x, y, t, t0, o = {}) {
  const k = eOut(prog(t, t0, t0 + .35)); if (k <= 0) return;
  txt(s, x, y + (1 - k) * (o.dy ?? 28), { ...o, a: (o.a ?? 1) * k });
}
// Text, der von unten aus einer Maske gleitet (Zeitungs-/Editorial-Look)
function maskUp(s, x, y, t, t0, o = {}) {
  const k = eOut(prog(t, t0, t0 + .45)); if (k <= 0) return;
  const sz = o.sz ?? 60;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 10, y - sz * 1.05, (o.clipW ?? 2000), sz * 1.35); ctx.clip();
  txt(s, x, y + (1 - k) * sz * 1.2, o); ctx.restore();
}
function typed(s, t, t0, cps = 38) { const n = Math.floor(clamp((t - t0) * cps, 0, s.length)); return s.slice(0, n); }
function shadowBox(x, y, w, h, r, fill, { stroke = '#141414', lw = 6, off = 10 } = {}) {
  rrect(x + off, y + off, w, h, r); ctx.fillStyle = stroke; ctx.fill();
  rrect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke();
}

async function loadFonts(list) {
  for (const [name, file, weight] of list) {
    const f = new FontFace(name, `url(node_modules/@fontsource/${file})`, { weight: String(weight) });
    await f.load(); document.fonts.add(f);
  }
}
