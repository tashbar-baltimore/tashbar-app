/* REV-FIX-FRAC3B-SETB-5 copy of the REV-FIX-FRAC3B-SETB-4 driver (+ a JSON dump of every question, the Learn it again moment, page errors).
   REV-FIX-FRAC3B-SETB-4 real-input play (reviewer). 1366: mouse clicks + real keyboard digits/Enter; 390: touch taps only.
   PV.ask is wrapped only to READ the current question (answers are not changed). Misses every question of check sets A and B, then
   'Learn it again', then set C right. Logs every question. Usage: node frplay.cjs <root> <1366|390> <seed> */
const { chromium, devices } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.argv[2], size = +(process.argv[3] || 1366), seed = process.argv[4] || '1', port = 8898 + (size === 390 ? 1 : 0);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.startsWith('/pics/')) p = '/../../art' + p; const f = path.join(ROOT, 'v2', 'app', p); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); }).listen(port);
const log = (...a) => console.log(...a);
(async () => {
  const b = await chromium.launch();
  const ctx = size === 390 ? await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }) : await b.newContext({ viewport: { width: 1366, height: 768 } });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.addInitScript(() => { window.__q = []; let set = 0; const hook = () => { if (window.PV && PV.ask && !PV.ask.__r) { const ask = PV.ask; PV.ask = function (sc, it, mode, done, extra) { const head = extra && extra.head || '';
      if (mode === 'check' && /· 1 of/.test(head)) set++; window.__q.push({ it, mode, sec: sc && sc.sec, id: sc && sc.id, set: mode === 'check' ? set : 0, head }); return ask.apply(this, arguments); }; PV.ask.__r = 1; } setTimeout(hook, 20); }; hook(); });
  await pg.goto(`http://localhost:${port}/g3-math/frac3b.html?seed=${seed}`);
  const tap = async (sel) => { const l = pg.locator(sel).first(); if (!(await l.count())) return false; try { if (size === 390) await l.tap({ timeout: 5000 }); else await l.click({ timeout: 5000 }); } catch (e) { log('  tap fail ' + sel); return false; } await pg.waitForTimeout(60); return true; };
  const vis = s => pg.evaluate(s => { const e = document.querySelector(s); return !!(e && e.offsetParent && !e.disabled); }, s);
  const asked = []; let done = 0, lastSig = '', same = 0, retaught = false; const t0 = Date.now();
  for (let step = 0; step < 900; step++) {
    await pg.waitForTimeout(450);
    const st = await pg.evaluate(() => { const q = window.__q[window.__q.length - 1]; const say = (document.querySelector('.say, .st-say, h2') || {}).textContent || '';
      return { n: window.__q.length, q: q ? { kind: q.it.kind, mode: q.mode, set: q.set, id: q.id, sec: q.sec, short: q.it.short, n: q.it.n, a: q.it.a, d: q.it.d, right: q.it.right, fmode: q.it.mode, then: q.it.then ? { say: q.it.then.say, right: q.it.then.right } : null, say: q.it.say } : null,
        pk: [...document.querySelectorAll('.pk[data-c]')].filter(b => b.offsetParent).length, pkDone: !!document.querySelector('.pk.pick, .pk.nope'), cards: [...document.querySelectorAll('.card[data-c]')].filter(b => b.offsetParent).length,
        fbk: !!(document.querySelector('#fbk') && document.querySelector('#fbk').offsetParent), fbOn: document.querySelectorAll('#fbm .fbp.on').length,
        pad: !!(window.PV && PV.pad && PV.pad.on && document.body.contains(PV.pad.on) && PV.pad.on.offsetParent), fm: document.querySelectorAll('[data-fm]').length, fs: document.querySelectorAll('[data-fs]').length,
        next: (() => { const e = document.getElementById('next'); return e && e.offsetParent ? e.textContent : ''; })(), body: document.body.innerText.replace(/\s+/g, ' ').slice(0, 160),
        pageTxt: document.body.innerText.slice(0, 4000) }; });
    if (/Learn it again/.test(st.next) && !retaught) { retaught = true; asked.push({ btn: 'Learn it again', at: asked.length }); }
    const q = st.q, wrong = q && q.mode === 'check' && q.set <= 2;
    if (q && st.n > asked.length) { for (let i = asked.length; i < st.n; i++) { const e = await pg.evaluate(i => { const x = window.__q[i]; return { kind: x.it.kind, mode: x.mode, set: x.set, id: x.id, sec: x.sec, short: x.it.short || '', say: x.it.say, then: !!x.it.then }; }, i); asked.push(e); log(JSON.stringify(e)); } }
    const sig = JSON.stringify([st.n, st.pk, st.pkDone, st.fbk, st.fbOn, st.pad, st.next, st.cards]); if (sig === lastSig) { if (++same > 40) { log('STUCK', st.body); await pg.screenshot({ path: `stuck-${size}.png` }); break; } } else { same = 0; lastSig = sig; }
    if (/stars|Done!|You did it|Lesson done/i.test(st.body) && !st.pad && !st.fbk && !st.pk && !st.next) { log('END', st.body); break; }
    if (st.next) { if (size === 1366 && step % 2) { await pg.focus('#next'); await pg.keyboard.press('Enter'); } else await tap('#next'); continue; }
    if (st.pk && !st.pkDone && q) { const isThen = q.then && st.pageTxt.indexOf(q.then.say) >= 0; let r = isThen ? q.then.right : q.right; if (wrong) r = (r + 1) % st.pk; await tap(`.pk[data-c="${r}"]`); continue; }
    if (st.cards && q && q.kind === 'who') { await tap(`.card[data-c="${q.right}"]`); continue; }
    if (st.fbk && q && st.fbOn === 0) { const k = wrong ? q.n + 1 : q.n; for (let i = 1; i <= k; i++) await tap(`#fbm [data-fb="${i}"]`); await tap('#fbk'); continue; }
    if (st.pad && q && q.kind === 'pad') { const v = String(wrong ? q.n + 1 : q.n);
      if (size === 390) { for (const c of v) await tap(`[data-k="${c}"]`); await tap('[data-k="ck"]'); } else { for (const c of v) await pg.keyboard.press(c); await pg.keyboard.press('Enter'); } continue; }
    if (st.fm && q && q.kind === 'fline' && q.fmode === 'place') { await tap(`[data-fm="${q.a}"]`); continue; }
    if (st.fs && q && q.kind === 'fline') { for (let i = 1; i <= q.a; i++) await tap(`[data-fs="${i}"]`); await tap('#flk'); continue; }
  }
  const sets = [1, 2, 3].map(s => asked.filter(e => e.set === s).map(e => e.short));
  log('SETS', JSON.stringify(sets)); if (process.env.FRDUMP) fs.writeFileSync(process.env.FRDUMP, JSON.stringify({ size, seed, asked, errs, retaught })); log('retaught', retaught, 'secs', ((Date.now() - t0) / 1000).toFixed(0), 'page errors', errs.length, errs.slice(0, 2).join(' | '));
  await pg.screenshot({ path: `end-${size}-${seed}.png` }); await b.close(); srv.close();
})().catch(e => { console.log('ERR', String(e).slice(0, 300)); process.exit(1); });
