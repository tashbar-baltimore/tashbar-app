/* K1-NUMBER-OVERHAUL: Peek! to the end by keyboard only (arrows + Enter), one wrong basket on purpose. node peek-kb.js <dist> */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const dist = process.argv[2]; let fails = 0; const bad = m => { fails++; console.log('FAIL ' + m); }, ok = m => console.log('ok   ' + m);
const STUB = `(() => { const S = { cancel(){}, getVoices(){ return [{name:'Google US English',lang:'en-US'}]; }, speak(u){ setTimeout(()=>{ u.onend && u.onend(); }, 100 + (u.text||'').split(/\\s+/).length*50); }, onvoiceschanged:null };
  Object.defineProperty(window,'speechSynthesis',{value:S}); window.SpeechSynthesisUtterance = function(t){ this.text=t; }; })();`;
(async () => {
  const b = await chromium.launch(), pg = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 140))); await pg.addInitScript(STUB);
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
  const until = (f, t) => pg.waitForFunction(f, null, { timeout: t || 90000, polling: 50 });
  const focusOn = async (test) => { for (let k = 0; k < 30; k++) { if (await pg.evaluate(test)) return true; await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(30); } return false; };
  try {
    await pg.goto('http://v2.test/k-numbers/peek.html'); await pg.waitForSelector('#play'); await pg.focus('#play'); await pg.keyboard.press('Enter');
    let wrong = false;
    for (let n = 0; n < 14; n++) {
      await until(() => PEEK.phase === 'answer' || PEEK.phase === 'done'); if (await pg.evaluate(() => PEEK.phase === 'done')) break; await pg.waitForTimeout(200);
      let want = await pg.evaluate(() => PEEK.target); if (!wrong && await pg.evaluate(() => PEEK.round === 2)) { want = want + 1; wrong = true; }
      for (let k = 0; k < want; k++) { if (!(await focusOn(() => !!document.activeElement && document.activeElement.matches('#crate .pa')))) { bad('cannot reach a crate fruit'); throw 0; } await pg.keyboard.press('Enter'); await pg.waitForTimeout(380); }
      await focusOn(() => document.activeElement && document.activeElement.id === 'check'); await pg.keyboard.press('Enter');
      await until(() => PEEK.phase !== 'checking' && PEEK.phase !== 'answer' || PEEK.phase === 'fix', 30000).catch(() => {});
      if (await pg.evaluate(() => PEEK.phase === 'fix')) {   /* fix it: take one out of the basket by keys */
        await until(() => PEEK.phase === 'fix' && !document.getElementById('again').classList.contains('talk'), 30000);
        await focusOn(() => !!document.activeElement && document.activeElement.matches('#inb .ba')); await pg.keyboard.press('Enter'); await pg.waitForTimeout(380);
        await focusOn(() => document.activeElement && document.activeElement.id === 'check'); await pg.keyboard.press('Enter'); }
      await until(() => PEEK.phase !== 'checking', 30000);
    }
    await until(() => PEEK.phase === 'done', 60000);
    const r = await pg.evaluate(() => ({ res: PEEK.results.join(','), stars: PEEK.stars }));
    r.res.split(',').length === 8 && /fix/.test(r.res) ? ok('Peek played to the end by keys only, with a wrong basket fixed by keys: ' + JSON.stringify(r)) : bad('end ' + JSON.stringify(r));
    errs.length ? bad('page errors ' + errs) : ok('no page errors');
  } catch (e) { if (e) bad(String(e).slice(0, 200)); }
  await b.close(); console.log('FAILS ' + fails); process.exit(fails ? 1 : 0);
})();
