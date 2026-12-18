#!/usr/bin/env node
/* Royal Road look (Lane 6): play the whole morning as each made-up user at Chromebook and phone size,
   film every 2 seconds, and write one contact sheet per user and size plus a log of page errors and missing files.

   Use:  node v2/build.js && node tools/royal-look.js [--out DIR] [--who boy,class,crew,staff,parent,k,g1,work] [--size cb,phone] [--mode normal|reduce|flat] [--scale 1]
   It serves v2/dist itself. Extra made-up users: ROYAL_WHO='name:code,name:code'.
   Pictures are for your own look (scale 1); use --scale 2 only for a page a person sees. */
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const ROOT = path.join(__dirname, '..', 'v2', 'dist');
const OUT = path.resolve(arg('out', path.join(require('os').tmpdir(), 'royal-look')));
const SCALE = Number(arg('scale', 1));
/* the preview school's codes (v2/app/index.html signIn); k, g1 and work are added by Lanes 3 and 4 and are skipped until they exist */
const WHO = { boy: '3333', class: '1111', crew: '2222', staff: '7777', parent: '5555', k: '4401', g1: '4411', work: '4444' };
(process.env.ROYAL_WHO || '').split(',').filter(Boolean).forEach(p => { const [n, c] = p.split(':'); WHO[n] = c; });
const who = arg('who', 'boy,class,crew,staff,parent').split(',');
const SIZES = { cb: { viewport: { width: 1366, height: 768 } }, phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } };
const sizes = arg('size', 'cb,phone').split(',');
const MODE = arg('mode', 'normal');   /* reduce: "reduce motion" on; flat: no 3D (the browser has no WebGL) */

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2' };
function serve() {
  return new Promise(res => {
    const s = http.createServer((q, r) => {
      let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Content-Length': fs.statSync(f).size }); fs.createReadStream(f).pipe(r);
    }).listen(0, () => res(s));
  });
}

async function film(browser, base, name, size) {
  const ctx = await browser.newContext({ ...SIZES[size], deviceScaleFactor: SCALE, reducedMotion: MODE === 'reduce' ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage(), log = [], shots = [], dir = path.join(OUT, `${name}-${size}${MODE === 'normal' ? '' : '-' + MODE}`);
  fs.mkdirSync(dir, { recursive: true });
  page.on('pageerror', e => log.push('PAGE ERROR ' + e.message));
  page.on('console', m => { if (m.type() === 'error') log.push('console ' + m.text()); });
  page.on('response', r => { if (r.status() >= 400) log.push(`missing ${r.status()} ${r.url().replace(base, '')}`); });
  let bytes = 0; page.on('response', async r => { try { bytes += (await r.body()).length; } catch (e) {} });   /* real bytes received */
  const shot = async label => { const f = path.join(dir, String(shots.length).padStart(2, '0') + '.png'); await page.screenshot({ path: f }); shots.push({ f, label }); };
  const film2 = async (label, secs) => { for (let t = 0; t < secs; t += 2) { await shot(`${label} ${t}s`); await page.waitForTimeout(2000); } };

  await page.goto(base + '/?demo=1', { waitUntil: 'load' });
  await page.waitForTimeout(1500); await shot('first screen');
  const firstBytes = bytes;
  for (const d of WHO[name]) { await page.keyboard.press(d); await page.waitForTimeout(250); }
  await film2('sign-in, walk', 12);
  const kid = !['staff', 'parent'].includes(name);
  if (size === 'phone') {   /* a phone boy swipes one door at a time; the arrows are buttons */
    await page.keyboard.press('ArrowRight'); await page.waitForTimeout(1200); await shot('next door');
    await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(1200);
  } else { await page.mouse.move(683, 430); await page.waitForTimeout(800); await shot('pointing at the middle door'); }
  if (kid) {   /* into My Learning (the middle door), look, and back out */
    await page.keyboard.press('ArrowUp'); await film2('into My Learning', 8);
    await page.keyboard.press('Escape'); await page.waitForTimeout(2500); await shot('back at the doors');
  } else { await page.mouse.click(SIZES[size].viewport.width / 2, SIZES[size].viewport.height / 2); await film2('after a tap', 4); }
  await ctx.close();
  return { name, size, code: WHO[name], shots, log: [...new Set(log)], firstScreenKB: Math.round(firstBytes / 1024) };
}

function sheet(r) {   /* one contact sheet: every frame with its label */
  const f = path.join(OUT, `${r.name}-${r.size}${MODE === 'normal' ? '' : '-' + MODE}.png`), w = r.size === 'phone' ? 195 : 456;
  const args = [];
  r.shots.forEach(s => args.push('-label', s.label, s.f));
  execFileSync('montage', [...args, '-tile', r.size === 'phone' ? '6x' : '4x', '-geometry', `${w}x+4+4`, '-pointsize', '13', '-background', '#222', '-fill', '#eee', f]);
  return f;
}

(async () => {
  if (!fs.existsSync(path.join(ROOT, 'index.html'))) { console.error('Build first: node v2/build.js'); process.exit(2); }
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await serve(), base = `http://localhost:${srv.address().port}`;
  const browser = await chromium.launch({ args: MODE === 'flat' ? ['--disable-3d-apis', '--disable-webgl'] : ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const all = [];
  for (const n of who) for (const s of sizes) {
    if (!WHO[n]) { console.log(`skip ${n}: no code`); continue; }
    const r = await film(browser, base, n, s); r.sheet = sheet(r); all.push(r);
    console.log(`${n} ${s} ${MODE}: ${r.shots.length} frames, first screen ${r.firstScreenKB} KB, ${r.log.length ? r.log.length + ' PROBLEMS' : 'no errors'} -> ${r.sheet}`);
    r.log.slice(0, 8).forEach(l => console.log('   ' + l));
  }
  fs.writeFileSync(path.join(OUT, `look-${MODE}.json`), JSON.stringify(all.map(r => ({ ...r, shots: r.shots.map(s => s.label) })), null, 1));
  await browser.close(); srv.close();
  process.exit(all.some(r => r.log.some(l => l.startsWith('PAGE ERROR'))) ? 1 : 0);
})();
