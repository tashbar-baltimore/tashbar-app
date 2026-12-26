/* REV-K1-MARKET cold play (session_012D4Av6HF3r7TXAumKnNgpV). node mkcold.js <repo> <skill> <W> <voice:on|off> <shotdir> */
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const [R, SKILL, W, VOICE, SH] = [process.argv[2], process.argv[3], +process.argv[4], process.argv[5], process.argv[6]]; fs.mkdirSync(SH, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'mkcold-')); cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' });
  const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json' };
  const b = await require('playwright').chromium.launch(); const touch = W < 600;
  const ctx = await b.newContext({ viewport: touch ? { width: 390, height: 844 } : { width: 1366, height: 768 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(v => { window.__said = []; window.parent.postMessage = function () {};
    if (v === 'off') { try { Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); window.SpeechSynthesisUtterance = undefined; } catch (e) {} }
    else { const sy = { speaking: false, cur: null, q: [], getVoices() { return [{ lang: 'en-US', name: 'Stand-in' }]; }, speak(u) { this.q.push(u); this._n(); },
        _n() { if (this.cur || !this.q.length) return; const u = this.cur = this.q.shift(); this.speaking = true; window.__said.push((performance.now() / 1000).toFixed(1) + 's ' + String(u.text)); if (u.onstart) u.onstart({});
          u._t = setTimeout(() => { this.cur = null; this.speaking = false; if (u.onend) u.onend({}); this._n(); }, 300 + String(u.text).split(/\s+/).length * 330); },
        cancel() { this.q = []; const u = this.cur; if (!u) return; clearTimeout(u._t); this.cur = null; this.speaking = false; window.__said.push('   (cut)'); if (u.onend) u.onend({}); } };
      Object.defineProperty(window, 'speechSynthesis', { value: sy, configurable: true }); window.SpeechSynthesisUtterance = function (t) { this.text = t; }; } }, VOICE);
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { let p = decodeURIComponent(u.pathname); const f = path.join(dist, p.slice(1));
      if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: T[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
  const tap = async sel => { const e = await pg.$(sel); if (!e) return false; if (touch) await e.tap().catch(() => e.click()); else await e.click(); return true; };
  const log = []; const L = m => { log.push(m); console.log(m); };
  await pg.goto('http://v2.test/games/market/index.html?skill=' + SKILL + '&from=lesson'); await pg.waitForSelector('#go', { timeout: 30000 });
  await pg.screenshot({ path: SH + '/0-title.png' }); await tap('#go'); await sleep(1200); await tap('.gk-skip');
  let own = 0, tog = 0, lastSeq = -1, shots = {}, idleDone = false, missPlan = [2, 3], t0 = Date.now(), end = '';
  const shot = async n => { if (shots[n]) return; shots[n] = 1; await pg.screenshot({ path: SH + '/' + n + '.png' }); };
  let lastLog = 0, lastN = 0;
  while (Date.now() - t0 < 9 * 60000) {
    if (log.length !== lastN) { lastN = log.length; lastLog = Date.now(); } else if (Date.now() - lastLog > 25000) { lastLog = Date.now(); const st = await pg.evaluate(() => ({ b: [...document.querySelectorAll('button')].filter(x => x.offsetParent && !x.disabled).map(x => x.className + ':' + x.textContent.trim()).slice(0, 10), t: document.body.innerText.replace(/\s+/g, ' ').slice(0, 200) })); L('STALL? ' + JSON.stringify(st)); await pg.screenshot({ path: SH + '/stall-' + Math.round((Date.now() - t0) / 1000) + '.png' }); }
    const s = await pg.evaluate(() => { const D = window.MKDRIVE, c = window.__mkpre && __mkpre.cur(), Rr = window.__mkpre && __mkpre.R(), cs = D && D.corner;
      const endc = document.querySelector('.mk-end, .sl-end, .gk-pay'); const why = document.querySelector('.gk-miss') || document.querySelector('.mk-why');
      return { c, seq: Rr && Rr.k, misses: Rr && Rr.misses, corner: !!(cs && cs.shown && !cs.passed), demo: !!(cs && cs.demo), waiting: !!(cs && cs.waiting), right: cs && cs.right, boards: cs && cs.boards,
        end: endc ? endc.innerText.replace(/\s+/g, ' ').slice(0, 300) : '', why: why ? why.innerText.replace(/\s+/g, ' ').slice(0, 200) : '', hand: !!document.getElementById('mkphand'),
        btn: [...document.querySelectorAll('button')].filter(x => x.offsetParent && !x.disabled).map(x => x.textContent.trim()).slice(0, 8) }; });
    if (s.end && /Back to the lesson/.test(s.btn.join('|'))) { end = s.end; await shot('9-end'); L('END: ' + s.end.slice(0, 200)); await sleep(1500);
      await pg.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && /^Back to the lesson$/.test(b.textContent.trim())); if (x) x.click(); }); break; }
    { const pk = await pg.evaluate(() => { const x = [...document.querySelectorAll('.gk-payok, .gk-skip')].find(b => b.offsetParent); if (x) { const t = document.body.innerText.replace(/\s+/g, ' ').slice(0, 160); x.click(); return t; } return ''; }); if (pk) { L('payoff/story pressed: ' + pk.slice(0, 120)); await shot('8-payoff'); await sleep(1200); continue; } }
    if (s.corner) { if (s.demo) { await shot('1-corner-demo'); await sleep(400); continue; }
      await sleep(1500); await shot('2-corner-own');
      if (touch) { const p = await pg.evaluate(r => { const cv = document.querySelector('canvas'); const b = cv.getBoundingClientRect(); const LY = b.height > b.width ? [0.66, 0.765, 0.875] : [0.715, 0.815, 0.925]; return { x: b.left + b.width * 0.6, y: b.top + LY[r] * b.height }; }, s.right); await pg.touchscreen.tap(p.x, p.y); }
      else { for (let k = 0; k < 4; k++) { const l = await pg.evaluate(() => window.MKDRIVE.race.lane); if (l === s.right) break; await pg.keyboard.press(l > s.right ? 'ArrowUp' : 'ArrowDown'); await sleep(250); } await pg.keyboard.press('ArrowRight'); }
      await sleep(1500); const ok = await pg.evaluate(() => window.MKDRIVE.corner && window.MKDRIVE.corner.ok); L('corner: tapped the right way, judged ' + ok); continue; }
    if (s.why) { L('MISS CARD: ' + s.why); await shot('6-miss'); await sleep(2500); const clicked = await pg.evaluate(() => { const x = document.querySelector('.gk-miss .gk-gotit, .gk-miss button.gk-go, .gk-miss button:not(.gk-how), .mk-why button'); if (x) { x.click(); return x.textContent.trim(); } return ''; }); L('  pressed ' + clicked); await sleep(800); continue; }
    if (s.c && s.seq !== lastSeq) {
      const c = s.c; lastSeq = s.seq; const sel = v => c.kind === 'len' ? '#card [data-v="' + v + '"]' : c.kind === 'put' ? '#card .mk-cell[data-v="' + v + '"]' : null;
      if (c.pre === 'watch') { L('WATCH ME (' + c.kind + '): ' + c.ask); await sleep(1500); await shot('3-watch-' + c.kind); await sleep(500); continue; }
      if (c.pre === 'together') { tog++; L('TOGETHER (' + c.kind + '): ' + c.ask + ' hand=' + s.hand); await sleep(2500); await shot('4-together-' + c.kind);
        if (c.kind !== 'units') { const wrong = await pg.evaluate(k => { const r = String(__mkpre.cur().right); const bs = [...document.querySelectorAll(k === 'len' ? '#card [data-v]' : '#card .mk-cell[data-v]')].filter(x => x.dataset.v !== r && x.offsetParent); return bs[0] && bs[0].dataset.v; }, c.kind);
          if (wrong) { await tap(sel(wrong)); L('  together: tapped a wrong one'); await sleep(2500); }
          const st = await pg.evaluate(() => ({ c: __mkpre.cur(), m: __mkpre.R().misses, hand: !!document.getElementById('mkphand') })); L('  after wrong: still together=' + (st.c && st.c.pre) + ' misses=' + st.m + ' hand=' + st.hand);
          await tap(sel([].concat(c.right)[0])); L('  together: tapped the right one'); }
        else { for (let k = 0; k < 40; k++) { const st = await pg.evaluate(() => { const c = __mkpre.cur(); if (!c || c.pre !== 'together') return null; const h = document.getElementById('mkphand'); if (!h) return 'nohand';
              const r = h.getBoundingClientRect(); for (const id of ['#more', '#less', '#done']) { const e = document.querySelector(id); if (!e) continue; const b = e.getBoundingClientRect(); if (Math.abs(b.left + b.width / 2 - r.left) < b.width && Math.abs(b.top + b.height * 0.55 - r.top) < b.height) return id; } return 'none'; });
            if (st === null) break; if (st && st[0] === '#') { await tap(st); } await sleep(700); } L('  together cubes: followed the hand'); }
        await sleep(1500); continue; }
      own++; L('OWN #' + own + ' (' + c.kind + '): ' + c.ask);
      if (own === 1) await shot('5-own');
      if (own === 4 && !idleDone) { idleDone = true; const n0 = await pg.evaluate(() => window.__said.length); await sleep(14000); const said = await pg.evaluate(n => window.__said.slice(n), n0); const pul = await pg.evaluate(() => document.querySelectorAll('.mk-ppulse').length);
        L('  idle 14 s: said again ' + JSON.stringify(said) + ', pulsing ' + pul); await shot('7-idle'); }
      await sleep(1600);
      const miss = missPlan.includes(own);
      if (c.kind === 'units') { const want = miss ? (await pg.evaluate(() => __mkpre.R().lv)) && 1 : null; const n = miss ? 1 : +c.right || 0;
        const tgt = miss ? 1 : await pg.evaluate(() => { const e = __mkpre.cur(); return +e.right; });
        for (let k = 0; k < tgt; k++) { await tap('#more'); await sleep(250); } await tap('#done'); L('  ' + (miss ? 'MISS on purpose' : 'right') + ' (cubes ' + tgt + ')'); }
      else { let v = [].concat(c.right)[0]; if (miss) v = await pg.evaluate(k => { const r = String(__mkpre.cur().right); const bs = [...document.querySelectorAll(k === 'len' ? '#card [data-v]' : '#card .mk-cell[data-v]')].filter(x => x.dataset.v !== r && x.offsetParent); return bs[0] && bs[0].dataset.v; }, c.kind);
        await tap(sel(v)); L('  ' + (miss ? 'MISS on purpose' : 'right')); }
      await sleep(1200); continue; }
    if (!s.c && !s.corner) { const go = s.btn.find(x => /^(Start|Go|Let's go|OK|Got it|Next|Drive)/i.test(x)); if (go) { await pg.evaluate(t => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && b.textContent.trim() === t); x.click(); }, go); L('pressed ' + go); await sleep(800); } }
    await sleep(300);
  }
  const said = await pg.evaluate(() => window.__said); fs.writeFileSync(SH + '/said.txt', said.join('\n'));
  L('own ' + own + ', together ' + tog + ', errors ' + errs.length + ' ' + errs.slice(0, 3).join(' | ') + (end ? '' : ' | NO END in 9 min'));
  await b.close(); fs.rmSync(dist, { recursive: true, force: true });
})();
