/* K1-NUMBER-OVERHAUL: Peek! coach probe, real speed. node peek-coach.js <dist>  (W/H env). Exit 1 on a fail. */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const dist = process.argv[2], W = +(process.env.W || 1366), H = +(process.env.H || 768);
let fails = 0; const bad = m => { fails++; console.log('FAIL ' + m); }, ok = m => console.log('ok   ' + m);
const STUB = `(() => { const T0 = Date.now(); window.__said = []; window.__sent = [];
  const S = { cancel(){}, getVoices(){ return [{name:'Google US English',lang:'en-US'}]; }, speak(u){ const ms=250+(u.text||'').split(/\\s+/).length*300; window.__said.push({t:Date.now()-T0, s:u.text}); setTimeout(()=>{ u.onend && u.onend(); }, ms); }, onvoiceschanged:null };
  Object.defineProperty(window,'speechSynthesis',{value:S}); window.SpeechSynthesisUtterance = function(t){ this.text=t; };
  window.TLS = { gameAuto(){}, gameAnswer(ok){ window.__sent.push(ok); }, gameEnd(){} }; window.__T0=T0; })();`;
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: W < 800 }), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 140))); await pg.addInitScript(STUB);
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
  const until = (f, t) => pg.waitForFunction(f, null, { timeout: t || 90000, polling: 50 });
  const quiet = () => until(() => !document.getElementById('again').classList.contains('talk'), 30000);
  const fill = async n => { for (let i = 0; i < n; i++) { await pg.click('#crate .pa >> nth=0', { force: true }); await pg.waitForTimeout(320); } await pg.click('#check', { force: true }); };
  try {
    await pg.goto('http://v2.test/k-numbers/peek.html'); await pg.waitForSelector('#play'); await pg.click('#play', { force: true });
    await until(() => PEEK.phase === 'answer', 120000);
    const said = await pg.evaluate(() => window.__said.map(x => x.s));
    said.includes("Let's look again together.") ? ok('together: we look at the shape again before his first answer') : bad('no together look');
    (await pg.evaluate(() => PEEK.helped)) ? ok('together item is helped') : bad('together item not helped');
    await quiet(); await fill(await pg.evaluate(() => PEEK.target));
    await until(() => PEEK.round === 1 && PEEK.phase === 'answer'); await quiet();
    const r0 = await pg.evaluate(() => [PEEK.results[0], window.__sent.length]);
    r0[0] === 'help' && r0[1] === 0 ? ok('together item: blue dot, nothing sent') : bad('together item ' + r0);
    const t0 = await pg.evaluate(() => Date.now() - window.__T0); await pg.waitForTimeout(6500);
    let rep = await pg.evaluate(t => window.__said.filter(x => x.t > t).map(x => x.s), t0);
    rep.length ? bad('talked before 8 s: ' + rep) : ok('quiet before 8 s');
    await pg.waitForTimeout(2500); rep = await pg.evaluate(t => window.__said.filter(x => x.t > t).map(x => x.s), t0);
    rep.length && /How many/.test(rep[0]) ? ok('8 s: the ask again (' + rep[0] + ')') : bad('8 s: ' + JSON.stringify(rep));
    (await pg.evaluate(() => PEEK.helped)) ? bad('the repeat made it helped') : ok('the repeat costs nothing');
    await until(() => PEEK.helped, 20000).then(() => ok('10 s after the repeat: we look at the shape again, item helped')).catch(() => bad('no idle look'));
    await pg.waitForTimeout(400); await pg.screenshot({ path: (process.env.OUT || '/tmp') + '/peek-idle-' + W + '.png' });
    await until(() => PEEK.phase === 'answer' && !document.getElementById('again').classList.contains('talk'), 30000);
    await fill(await pg.evaluate(() => PEEK.target));
    await until(() => PEEK.round === 2 && PEEK.phase === 'answer');
    const r1 = await pg.evaluate(() => [PEEK.results[1], window.__sent.length]);
    r1[0] === 'help' && r1[1] === 0 ? ok('idle-helped item: blue dot, nothing sent') : bad('idle-helped item ' + r1);
    for (let k = 0; k < 14; k++) {   /* the rest, all right, real taps (bonus included) */
      await until(() => PEEK.phase === 'answer' || PEEK.phase === 'done'); if (await pg.evaluate(() => PEEK.phase === 'done')) break;
      await quiet(); await fill(await pg.evaluate(() => PEEK.target)); await until(() => PEEK.phase !== 'answer', 20000); }
    await until(() => PEEK.phase === 'done', 60000);
    const e = await pg.evaluate(() => ({ res: PEEK.results.join(','), sent: window.__sent.length, first: PEEK.firstTry, stars: PEEK.stars }));
    e.sent === 8 && e.first === 6 && e.stars === 3 ? ok('end: ' + JSON.stringify(e) + ' (6 own right of 6, stars from own items)') : bad('end ' + JSON.stringify(e));
    errs.length ? bad('page errors ' + errs) : ok('no page errors');
  } catch (e) { bad(String(e).slice(0, 200)); }
  await b.close(); console.log('FAILS ' + fails); process.exit(fails ? 1 : 0);
})();
