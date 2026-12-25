/* K1-NUMBER-OVERHAUL coach probe (real speed, real input). node coach.js <dist> [page,...]; W/H env for the size.
   Checks per page: together line said; the hand moves to the first move by itself in the together item; its dot is 'help' and
   nothing is sent for it; then in his own item: 8 s quiet -> the ask again (no cost); 10 s more -> the hand shows the move and the
   item turns 'help'; he finishes the game by real input; sent answers = own items only; stars from own items. Exit 1 on a fail. */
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
  const b = await chromium.launch();
  for (const file of PAGES) {
    const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 800 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 140)));
    await pg.addInitScript(STUB);
    await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
    const tag = file + '@' + W, name = OUT + '/' + file.replace(/\W+/g, '_') + '-' + W;
    try {
      await pg.goto('http://v2.test/k-numbers/' + file); await pg.waitForSelector('#play'); await pg.waitForTimeout(800);
      await pg.click('#play', { force: true });
      await pg.waitForFunction(() => GAME.phase === 'answer' && GAME.right, null, { timeout: 120000, polling: 50 });
      const said = await pg.evaluate(() => window.__said.map(x => x.s));
      said.some(s => /help you this time/i.test(s)) ? ok(tag + ' says the together line') : bad(tag + ' no together line');
      /* together: wait without touching; the hand must come to the first move */
      await pg.waitForFunction(() => !document.getElementById('again').classList.contains('talk'), null, { timeout: 30000, polling: 50 });
      await pg.waitForTimeout(2600); const h1 = await handAt(pg);
      h1 ? ok(tag + ' together: the hand shows the move by itself at ' + h1) : bad(tag + ' together: no hand');
      await pg.screenshot({ path: name + '-together.png' });
      const dot0 = await pg.evaluate(() => document.querySelector('#dots i').className);
      /help/.test(dot0) ? ok(tag + ' together dot is blue (' + dot0 + ')') : bad(tag + ' together dot ' + dot0);
      /* finish the together item by real input */
      for (let k = 0; k < 12 && await pg.evaluate(() => FR.S.round === 0 && GAME.phase !== 'done'); k++) {
        await pg.waitForFunction(() => (GAME.phase === 'answer' && GAME.right) || FR.S.round > 0, null, { timeout: 60000, polling: 50 });
        if (await pg.evaluate(() => FR.S.round > 0)) break; await act(pg, await pg.evaluate(() => GAME.right())); }
      const sent0 = await pg.evaluate(() => window.__sent.length);
      sent0 === 0 ? ok(tag + ' nothing sent for the together item') : bad(tag + ' sent ' + sent0 + ' for the together item');
      /* own item 1: stay quiet */
      await pg.waitForFunction(() => GAME.phase === 'answer' && GAME.right && FR.S.round === 1, null, { timeout: 60000, polling: 50 });
      await pg.waitForFunction(() => !document.getElementById('again').classList.contains('talk'), null, { timeout: 20000, polling: 50 });
      const ask = await pg.evaluate(() => NK.last), t0 = await pg.evaluate(() => Date.now() - window.__T0);
      await pg.waitForTimeout(6500);
      let rep = await pg.evaluate(t => window.__said.filter(x => x.t > t).map(x => x.s), t0);
      rep.length === 0 ? ok(tag + ' quiet before 8 s') : bad(tag + ' talked before 8 s: ' + rep);
      await pg.waitForTimeout(3000); rep = await pg.evaluate(t => window.__said.filter(x => x.t > t).map(x => x.s), t0);
      rep.includes(ask) ? ok(tag + ' 8 s quiet: the ask again ("' + ask + '")') : bad(tag + ' no ask at 8 s: ' + JSON.stringify(rep));
      let d1 = await pg.evaluate(() => document.querySelectorAll('#dots i')[1].className);
      !/help/.test(d1) ? ok(tag + ' the repeat costs nothing (' + d1 + ')') : bad(tag + ' repeat made it helped');
      await pg.waitForFunction(() => { const r = document.getElementById('hand').getBoundingClientRect(); return r.top < innerHeight; }, null, { timeout: 16000, polling: 100 }).catch(() => {});
      const h2 = await handAt(pg); d1 = await pg.evaluate(() => document.querySelectorAll('#dots i')[1].className);
      h2 && /help/.test(d1) ? ok(tag + ' 10 s after the repeat: the hand shows the move, item helped') : bad(tag + ' 18 s: hand ' + h2 + ' dot ' + d1);
      await pg.screenshot({ path: name + '-idle.png' });
      /* play on to the end by real input, all right */
      for (let k = 0; k < 80; k++) {
        await pg.waitForFunction(() => (GAME.phase === 'answer' && GAME.right) || GAME.phase === 'done' || GAME.phase === 'end', null, { timeout: 90000, polling: 50 });
        if (await pg.evaluate(() => GAME.phase === 'done' || GAME.phase === 'end')) break;
        await act(pg, await pg.evaluate(() => GAME.right())); await pg.waitForTimeout(150); }
      await pg.waitForFunction(() => GAME.phase === 'done', null, { timeout: 60000, polling: 100 });
      const r = await pg.evaluate(() => ({ res: FR.S.results.slice(), sent: window.__sent.slice(), stars: FR.S.stars, end: window.__end, first: FR.S.first }));
      const own = r.res.filter(x => x !== 'help').length;
      r.sent.length === own ? ok(tag + ' sent ' + r.sent.length + ' = own items (' + r.res.join(',') + ')') : bad(tag + ' sent ' + r.sent.length + ' vs own ' + own + ' ' + r.res);
      r.end === r.first && r.sent.filter(Boolean).length === r.first ? ok(tag + ' end score ' + r.end + ' = rights sent; stars ' + r.stars) : bad(tag + ' end ' + r.end + ' first ' + r.first + ' sent ' + r.sent);
      await pg.screenshot({ path: name + '-end.png' });
      errs.length ? bad(tag + ' page errors ' + errs.join(' / ')) : ok(tag + ' no page errors');
    } catch (e) { bad(tag + ' ' + String(e).slice(0, 220)); await pg.screenshot({ path: name + '-err.png' }).catch(() => {}); }
    await ctx.close();
  }
  await b.close(); console.log('FAILS ' + fails); process.exit(fails ? 1 : 0);
})();
