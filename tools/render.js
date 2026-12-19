// Rendert eine Folge Frame für Frame über template/player.html.
//   node tools/render.js episodes/<id> preview 0.5 3.2 ...   -> episodes/<id>/preview/t_<zeit>.png
//   node tools/render.js episodes/<id> sheet                 -> preview/sheet.png (Prüfbogen, 10 Zeitpunkte)
//   node tools/render.js episodes/<id> sfx                   -> sfx.json (Effektliste für tools/sound.py)
//   node tools/render.js episodes/<id> video out.mp4 [audio] -> 1080x1920, 30 fps, H.264
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const { spawn, execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..'), FPS = 30;
const types = { '.html':'text/html', '.js':'text/javascript', '.json':'application/json', '.woff2':'font/woff2' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

(async () => {
  const [epArg, mode, ...args] = process.argv.slice(2);
  if (!epArg || !mode) { console.log('node tools/render.js episodes/<id> preview|sheet|sfx|video ...'); process.exit(1); }
  const EP = path.relative(ROOT, path.resolve(epArg)).split(path.sep).join('/');
  const EPDIR = path.join(ROOT, EP);
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  let errors = 0;
  page.on('console', m => console.log('[page]', m.text()));
  page.on('pageerror', e => { errors++; console.log('[pageerror]', e.message); });
  await page.goto(`http://127.0.0.1:${server.address().port}/template/player.html?ep=${encodeURIComponent(EP)}`);
  await page.evaluate(() => window.ready);
  const DUR = await page.evaluate(() => window.duration);
  const canvas = await page.$('#c');
  const shot = async (t, file) => { await page.evaluate(t => window.render(t), t); return canvas.screenshot(file ? { path: file } : { type: 'png' }); };

  if (mode === 'preview' || mode === 'sheet') {
    const dir = path.join(EPDIR, 'preview'); fs.mkdirSync(dir, { recursive: true });
    const ts = mode === 'sheet' ? Array.from({ length: 10 }, (_, i) => +(i * (DUR - 0.2) / 9).toFixed(2)) : args.map(Number);
    const files = [];
    for (const t of ts) { const f = path.join(dir, `t_${t.toFixed(2)}.png`); await shot(t, f); files.push(f); }
    if (mode === 'sheet') {
      const inputs = files.flatMap(f => ['-i', f]);
      const fc = files.map((_, i) => `[${i}]`).join('') + `hstack=${files.length},scale=2700:-1`;
      execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', fc, path.join(dir, 'sheet.png')]);
      console.log('Prüfbogen:', path.join(EP, 'preview', 'sheet.png'), 'Zeitpunkte:', ts.join(' '));
    }
  } else if (mode === 'sfx') {
    const events = await page.evaluate(() => window.getSfx());
    fs.writeFileSync(path.join(EPDIR, 'sfx.json'), JSON.stringify({ duration: DUR, events }, null, 1));
    console.log(`sfx.json: ${events.length} Effekte`);
  } else if (mode === 'video') {
    const out = path.resolve(args[0] || path.join(EPDIR, 'final.mp4')), audio = args[1];
    const ff = ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-'];
    if (audio) ff.push('-i', audio);
    ff.push('-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
            '-r', String(FPS), '-movflags', '+faststart');
    if (audio) ff.push('-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest');
    ff.push(out);
    const p = spawn('ffmpeg', ff, { stdio: ['pipe', 'inherit', 'inherit'] });
    const N = Math.round(FPS * DUR);
    for (let i = 0; i < N; i++) {
      const buf = await shot(i / FPS);
      if (!p.stdin.write(buf)) await new Promise(r => p.stdin.once('drain', r));
      if (i % 90 === 0) console.log(`frame ${i}/${N}`);
    }
    p.stdin.end();
    await new Promise(r => p.on('close', r));
    console.log('Video:', out);
  }
  await browser.close(); server.close();
  if (errors) { console.error(`${errors} Fehler auf der Seite`); process.exit(2); }
})();
