/* REV-K1-NUMBER-OVERHAUL-2 waiter probe: after the together item, a boy who WAITS for the hand on every item but one (MODE=wait), or who misses one then waits (MODE=miss). node miss-stays.js <dist> [page,...]; W/H env for the size. */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const dist = process.argv[2], PAGES = (process.argv[3] || 'giveme.html,more7.html,match4.html').split(',');
const W = +(process.env.W || 1366), H = +(process.env.H || 768), OUT = process.env.OUT || '/tmp/kn-coach'; fs.mkdirSync(OUT, { recursive: true });
const STUB = `(() => { const T0 = Date.now(); window.__said = []; window.__sent = []; window.__end = null;
  const S = { speaking:false, cancel(){}, getVoices(){ return [{name:'Google US English',lang:'en-US'}]; },
  speak(u){ const words=(u.text||'').split(/\\s+/).length, ms=250+words*300; window.__said.push({t:Date.now()-T0, s:u.text}); setTimeout(()=>{ u.onend && u.onend(); }, ms); }, onvoiceschanged:null };
  Object.defineProperty(window,'speechSynthesis',{value:S}); window.SpeechSynthesisUtterance = function(t){ this.text=t; };
  window.TLS = { gameAuto(){}, gameAnswer(ok){ window.__sent.push(ok); }, gameEnd(l,s){ window.__end = s; } }; window.__T0=T0; })();`;
let fails = 0; const bad = m => { fails++; console.log('FAIL ' + m); }, ok = m => console.log('ok   ' + m);
async function act(pg, list) { for (const a of list) {
  if (a.tap) { await pg.click(a.tap, { force: true }); await pg.waitForTimeout(60); }
  if (a.drag) { const s = await pg.locator(a.drag[0]).boundingBox(), t = await pg.locator(a.drag[1]).boundingBox();
    if (W < 800) { await pg.touchscreen.tap(s.x + s.width / 2, s.y + s.height / 2); await pg.waitForTimeout(80); await pg.touchscreen.tap(t.x + t.width / 2, t.y + t.height / 2); }
    else { await pg.mouse.move(s.x + s.width / 2, s.y + s.height / 2); await pg.mouse.down(); await pg.mouse.move(s.x + s.width / 2 + 15, s.y + s.height / 2 + 15, { steps: 3 }); await pg.mouse.move(t.x + t.width / 2, t.y + t.height / 2, { steps: 6 }); await pg.mouse.up(); }
    await pg.waitForTimeout(60); }
  if (a.path || a.trace) { const P = a.path || a.trace; await pg.mouse.move(P[0][0], P[0][1]); await pg.mouse.down(); for (const q of P.slice(1)) await pg.mouse.move(q[0], q[1], { steps: 2 }); await pg.mouse.up(); await pg.waitForTimeout(60); } } }
const handAt = pg => pg.evaluate(() => { const r = document.getElementById('hand').getBoundingClientRect(); return r.top < innerHeight ? [Math.round(r.left), Math.round(r.top)] : null; });
(async () => {
  const MODE = process.env.MODE || 'wait', b = await chromium.launch();
  for (const file of PAGES) {
    const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 800 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 140))); await pg.addInitScript(STUB);
    await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); } return r.abort(); });
    const tag = file + '@' + W + ' ' + MODE, t0 = Date.now();
    try {
      await pg.goto('http://v2.test/k-numbers/' + file); await pg.waitForSelector('#play'); await pg.waitForTimeout(800); await pg.click('#play', { force: true });
      const ready = () => pg.waitForFunction(() => document.getElementById('end') && !document.getElementById('end').hidden || (GAME.phase === 'answer' && typeof GAME.right === 'function' && !document.getElementById('game').classList.contains('locked')), null, { timeout: 120000, polling: 50 });
      let own = 0, waited = 0, last = -1, steps = 0;
      while (steps++ < 60) {
        await ready(); if (await pg.evaluate(() => !document.getElementById('end').hidden)) break;
        const r = await pg.evaluate(() => FR.S.round), ph = await pg.evaluate(() => GAME.phase);
        if (r < 1 || GAME_BONUS(await pg.evaluate(() => window.GAME.phase))) { await pg.waitForTimeout(300); await act(pg, await pg.evaluate(() => GAME.right())); await pg.waitForTimeout(700); continue; }
        if (r !== last) { last = r;
          if ((r === 1 && MODE === 'wait') || MODE === 'good') { own++; await pg.waitForTimeout(1500); await act(pg, await pg.evaluate(() => GAME.right())); await pg.waitForTimeout(700); continue; }   /* one item his own, right */
          if (MODE === 'miss' && r === 1) { const w = await pg.evaluate(() => GAME.wrong && GAME.wrong()); await act(pg, w); await pg.waitForTimeout(1500); }
          const h = await pg.waitForFunction(rr => FR.S.helped[rr] || FR.S.round !== rr, r, { timeout: 60000, polling: 100 }).then(() => true).catch(() => false);
          if (h) waited++;
        }
        await ready(); if (await pg.evaluate(() => !document.getElementById('end').hidden)) break;
        await pg.waitForTimeout(300); await act(pg, await pg.evaluate(() => GAME.right())); await pg.waitForTimeout(800);
      }
      await pg.waitForTimeout(1500);
      const s = await pg.evaluate(() => ({ res: FR.S.results.slice(), first: FR.S.first, helpedN: FR.S.helpedN, rounds: FR.S.rounds, stars: FR.S.stars, saved: FR.S.saved, sent: window.__sent.slice(), end: window.__end, next: !document.getElementById('next').hidden }));
      console.log(tag + ' ' + Math.round((Date.now() - t0) / 1000) + 's own-answered ' + own + ' waited ' + waited + ' ' + JSON.stringify(s));
      if ((process.env.MODE || 'wait') === 'wait' && waited >= 2 && (s.stars >= 2 || (s.saved && s.saved.passed))) bad(tag + ' waiting for the hand earned ' + s.stars + ' stars / passed ' + !!(s.saved && s.saved.passed) + ' (REV-3 SHOULD: the probe fails on it)');
    } catch (e) { bad(tag + ' ' + String(e).slice(0, 200)); }
    if (errs.length) bad(tag + ' page errors ' + errs.join('; '));
    await ctx.close();
  }
  await b.close(); console.log('FAILS ' + fails);
})();
function GAME_BONUS(p) { return p === 'bonus'; }
