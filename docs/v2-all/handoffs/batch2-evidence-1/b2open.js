// node b2open.js W H : open each batch-2 game URL exactly as half.js builds it; log page errors, visible start button, 'Coming soon'/'no level' text
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'); const ROOT = '/tmp/claude-0/s/324797888978/scratchpad/mkb';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
(async () => { const [W, H] = process.argv.slice(2).map(Number); const B = JSON.parse(fs.readFileSync('/tmp/claude-0/s/324797888978/scratchpad/rm/b2.json', 'utf8')).filter(r => r.n > 1);
  const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const res = [];
  for (const r of B) { const ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: W < 500, isMobile: W < 500 }); const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(String(e).slice(0, 140))); await p.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    const m = r.map; const url = 'http://localhost:' + srv.address().port + '/games/' + m.game + '/index.html?skill=' + encodeURIComponent(m.skill) + (m.lv ? '&lv=' + encodeURIComponent(m.lv) : '') + '&from=lesson';
    await p.goto(url).catch(e => errs.push('goto ' + e)); await p.waitForTimeout(4500);
    const st = await p.evaluate(() => ({ btns: [...document.querySelectorAll('button')].filter(x => x.offsetParent).map(x => x.innerText.trim()).filter(Boolean).slice(0, 6), soon: /coming soon|no level|not ready/i.test(document.body.innerText), wide: document.documentElement.scrollWidth > innerWidth + 1 })).catch(e => ({ err: String(e) }));
    // try to start: press a visible Start/Play/Go button, then see the game is running (some text/canvas changes, no error)
    const go = st.btns && st.btns.find(x => /^(Start|Play|Go|Let.s go|Begin)/i.test(x)); if (go) { await p.locator('button:visible', { hasText: go }).first().click({ timeout: 4000 }).catch(e => errs.push('start ' + String(e).slice(0, 60))); await p.waitForTimeout(3500); }
    const after = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 120)).catch(() => '');
    res.push({ id: r.id, game: m.game, skill: m.skill, lv: m.lv || '', errs, soon: st.soon, wide: st.wide, start: go || null, after }); await ctx.close(); }
  fs.writeFileSync('/tmp/claude-0/s/324797888978/scratchpad/b2open-' + W + '.json', JSON.stringify(res, null, 1));
  for (const x of res) if (x.errs.length || x.soon || x.wide || !x.start) console.log('LOOK', x.id, x.game, x.skill, x.lv, JSON.stringify({ errs: x.errs, soon: x.soon, wide: x.wide, start: x.start, after: x.after.slice(0, 80) }));
  console.log('opened', res.length, 'clean', res.filter(x => !x.errs.length && !x.soon && !x.wide && x.start).length); await b.close(); srv.close(); })();
