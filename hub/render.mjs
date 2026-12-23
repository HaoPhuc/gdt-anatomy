// Transparent hub renders of this machine, using the approach of fusion-anatomy-hub/scripts/render-devices.mjs:
// serve this folder, switch the canvas to alpha in memory (nothing on disk changes), capture, trim, write WebP.
// Usage: node hub/render.mjs            needs Chrome and Python with Pillow
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HUB = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HUB, '..');
const { id, shots } = JSON.parse(fs.readFileSync(path.join(HUB, 'shots.json'), 'utf8'));
const W = 1800, H = 1000;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const swap = (s, a, b, label) => { const out = s.replace(a, b); if (out === s) throw new Error(`pattern not found: ${label}`); return out; };
function transparent(html) {
  let s = swap(html, 'canvas, antialias: false, preserveDrawingBuffer: true', 'canvas, antialias: false, alpha: true, preserveDrawingBuffer: true', 'alpha');
  s = swap(s, /function insets\(\) \{[\s\S]*?\r?\n\}/, 'function insets() { return { l: 0, r: 0, t: 0, b: 0 }; }', 'insets');
  s = swap(s, 'renderer.setRenderTarget(output); renderer.render(postScene, postCam);', 'renderer.setRenderTarget(output); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(postScene, postCam);', 'clear');
  s = swap(s, 'vec3 bg = backgroundAt(px);', 'vec3 bg = vec3(0.0);', 'background');
  s = swap(s, 'backgroundAt(px) * (1.0 - col.a) + col.rgb', 'col.rgb', 'glass');
  return swap(s, 'gl_FragColor = vec4(mix(c, selLine, line * 0.9), 1.0);', 'gl_FragColor = vec4(mix(c, selLine, line * 0.9), clamp(col.a, 0.0, 1.0));', 'post alpha');
}
const srv = http.createServer((q, r) => {
  const rel = decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html', full = path.resolve(ROOT, rel);
  if (!full.startsWith(ROOT + path.sep) || !fs.existsSync(full)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': (TYPES[path.extname(full)] || 'application/octet-stream') + '; charset=utf-8', 'cache-control': 'no-store' });
  r.end(rel === 'index.html' ? transparent(fs.readFileSync(full, 'utf8')) : fs.readFileSync(full));
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));

const CSS = 'html,body,.app,#card,#stage,#canvas{background:transparent!important;border:0!important} body>*:not(.app),.app>*:not(#card),#card>*:not(#stage),#stage>*:not(#canvas){display:none!important} .app,#card,#stage{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;display:block!important;margin:0!important;padding:0!important} #canvas{width:100vw!important;height:100vh!important;display:block!important}';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const prof = fs.mkdtempSync(path.join(os.tmpdir(), `${id}-render-`)), raw = fs.mkdtempSync(path.join(os.tmpdir(), `${id}-raw-`));
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--use-angle=d3d11', '--ignore-gpu-blocklist', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', 'about:blank'], { stdio: 'ignore' });
try {
  let url;
  for (let i = 0; i < 80 && !url; i++) {
    await sleep(200);
    try { const port = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; url = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch { /* starting */ }
  }
  if (!url) throw new Error('Chrome did not start');
  const ws = new WebSocket(url), wait = new Map(); let n = 0;
  await new Promise((r) => ws.addEventListener('open', r));
  ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } });
  const send = (method, params = {}) => new Promise((r) => { wait.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  const run = async (js) => { const r = await send('Runtime.evaluate', { expression: `(async () => { ${js} })()`, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 400)); return r.result?.result?.value; };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1.5, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await send('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/index.html#theme=lab` });
  let up = false;
  for (let i = 0; i < 100 && !up; i++) { await sleep(150); up = await run('return !!window.__app?.ready()').catch(() => false); }
  if (!up) throw new Error('the page never became ready');
  await run(`document.head.insertAdjacentHTML('beforeend', '<style>${CSS}</style>'); dispatchEvent(new Event('resize')); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));`);
  await sleep(300);
  for (const s of shots) {
    await run(s.js);
    for (let i = 0, calm = 0; i < 80 && calm < 3; i++) { await sleep(60); calm = (await run('return !!__app.still()')) ? calm + 1 : 0; }
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
    fs.writeFileSync(path.join(raw, `${s.name}.png`), Buffer.from(shot.result.data, 'base64'));
  }
  ws.close();
  execFileSync('python', ['-c', `
import os, sys, json, shutil
from PIL import Image
raw, out, dev, shots = sys.argv[1], sys.argv[2], sys.argv[3], json.loads(sys.argv[4])
for s in shots:
    im = Image.open(os.path.join(raw, s['name'] + '.png')).convert('RGBA')
    assert im.getpixel((0, 0))[3] == 0, s['name'] + ': background is not transparent'
    box = im.getchannel('A').point(lambda a: 255 if a > 6 else 0).getbbox()
    crop = im.crop(box); w, h = crop.size
    for px in s['widths']:
        suffix = '' if px == s['widths'][0] else '-%d' % px
        dst = os.path.join(out, '%s-%s%s.webp' % (dev, s['name'], suffix))
        crop.resize((px, max(1, round(h * px / w))), Image.LANCZOS).save(dst, 'WEBP', quality=88, method=6)
        if s['name'] == 'cutaway': shutil.copyfile(dst, os.path.join(out, 'hero-' + os.path.basename(dst)))
        print('wrote', os.path.basename(dst), px, 'from', w, os.path.getsize(dst), 'bytes')
`, raw, HUB, id, JSON.stringify(shots)], { stdio: 'inherit' });
} finally {
  chrome.kill(); srv.close();
  await sleep(500);
  for (const d of [prof, raw]) try { fs.rmSync(d, { recursive: true, force: true }); } catch { /* Windows may hold the profile a moment longer */ }
}
process.exit(0);
