/* K1-NUMBER-OVERHAUL miss-stays probe (REV MUST-1). node miss-stays.js <dist> [page,...]; W/H env for the size. */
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
  /* MISS-STAYS (REV-K1-NUMBER-OVERHAUL MUST-1): wrong first answer, then idle until the hand comes, then right: the item stays 'fix' and false is sent */
  const b = await chromium.launch();
  for (const file of PAGES) {
    const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 800 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 140))); await pg.addInitScript(STUB);
    await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); } return r.abort(); });
    const tag = file + '@' + W;
    try {
      await pg.goto('http://v2.test/k-numbers/' + file); await pg.waitForSelector('#play'); await pg.waitForTimeout(800); await pg.click('#play', { force: true });
      const turn = async () => { await pg.waitForFunction(() => GAME.phase === 'answer' && GAME.right && !document.getElementById('game').classList.contains('locked'), null, { timeout: 120000, polling: 50 }); await pg.waitForTimeout(300); };
      for (let k = 0; k < 8 && (await pg.evaluate(() => FR.S.round)) < 1; k++) {   /* the together item (some pages have several moves in it) */
        await pg.waitForFunction(() => FR.S.round >= 1 || (GAME.phase === 'answer' && typeof GAME.right === 'function' && !document.getElementById('game').classList.contains('locked')), null, { timeout: 60000, polling: 50 });
        if ((await pg.evaluate(() => FR.S.round)) < 1) { await pg.waitForTimeout(300); await act(pg, await pg.evaluate(() => GAME.right())); await pg.waitForTimeout(700); } }
      await turn(); const r1 = await pg.evaluate(() => FR.S.round);
      const w = await pg.evaluate(() => GAME.wrong && GAME.wrong()); if (!w || !w.length) { bad(tag + ' no wrong move'); continue; }
      await act(pg, w); await pg.waitForTimeout(1500); console.log('afterwrong', JSON.stringify(w), JSON.stringify(await pg.evaluate(() => [GAME.phase, window.__said.slice(-4).map(x => x.s)])));
      await pg.waitForFunction(() => FR.S.helped[FR.S.round], null, { timeout: 45000, polling: 100 })
        .then(() => ok(tag + ' after the wrong answer, idle: the hand came')).catch(() => bad(tag + ' the hand never came after idle'));
      await turn(); await act(pg, await pg.evaluate(() => GAME.right()));
      for (let k = 0; k < 4 && !(await pg.evaluate(r => FR.S.results[r], r1)); k++) {   /* a page may add a short easy item after a missed one (jump): play it */
        await pg.waitForFunction(r => FR.S.results[r] || (GAME.phase === 'answer' && typeof GAME.right === 'function' && !document.getElementById('game').classList.contains('locked')), r1, { timeout: 30000, polling: 50 });
        if (!(await pg.evaluate(r => FR.S.results[r], r1))) { await pg.waitForTimeout(300); await act(pg, await pg.evaluate(() => GAME.right())); await pg.waitForTimeout(800); } }
      const s = await pg.evaluate(r => ({ res: FR.S.results[r], sent: window.__sent.slice() }), r1);
      s.res === 'fix' && s.sent[0] === false ? ok(tag + ' the miss stays: ' + s.res + ', sent ' + JSON.stringify(s.sent)) : bad(tag + ' miss wiped: ' + s.res + ', sent ' + JSON.stringify(s.sent));
    } catch (e) { bad(tag + ' ' + String(e).slice(0, 200)); }
    if (errs.length) bad(tag + ' page errors ' + errs.join('; '));
    await ctx.close();
  }
  await b.close(); console.log('FAILS ' + fails); process.exit(fails ? 1 : 0);
})();
