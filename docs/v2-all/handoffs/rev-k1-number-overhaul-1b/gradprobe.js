const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const dist = process.argv[2], PAGES = process.argv[3].split(','), W = +(process.argv[4]||1366);
let fails = 0; const bad = m => { fails++; console.log('FAIL ' + m); }, ok = m => console.log('ok   ' + m);
const STUB = `(() => { const S = { cancel(){}, getVoices(){ return [{name:'Google US English',lang:'en-US'}]; }, speak(u){ setTimeout(()=>{ u.onend && u.onend(); }, 40); }, onvoiceschanged:null };
  Object.defineProperty(window,'speechSynthesis',{value:S}); window.SpeechSynthesisUtterance = function(t){ this.text=t; }; })();`;
(async () => {
  const b = await chromium.launch();
  for (const file of PAGES) {
    const ctx = await b.newContext(W < 500 ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1366, height: 768 } }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 140))); await pg.addInitScript(STUB);
    await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
    const until = (f, t) => pg.waitForFunction(f, null, { timeout: t || 90000, polling: 50 });
    const sig = () => pg.evaluate(() => (document.getElementById('fact')||{}).innerHTML + '|' + JSON.stringify(GAME.right()) + '|' + document.querySelectorAll('#cards .numcard').length);
    async function act(acts) { for (const a of acts) { const sels = a.tap ? [a.tap] : a.drag || []; for (const s of sels) { const e = await pg.$(s); if (!e) continue; if (W < 500) await e.tap({force:true}); else await e.click({force:true}); await pg.waitForTimeout(120); } } }
    const pos = []; let items = 0, missed = 0, same = 0;
    try {
      await pg.goto('http://v2.test/k-numbers/' + file); await pg.waitForSelector('#play'); await pg.focus('#play'); await pg.keyboard.press('Enter');
      for (let n = 0; n < 200; n++) {
        await until(() => (GAME.phase === 'answer' && GAME.right) || GAME.phase === 'done');
        if (await pg.evaluate(() => GAME.phase === 'done')) break;
        await pg.waitForTimeout(100);
        if (!(await pg.evaluate(() => !!GAME.wrong))) { await act(await pg.evaluate(() => GAME.right())); continue; }
        items++;
        // keyboard order: from fresh focus on body, presses until right card focused
        if (W >= 500) { const rs = await pg.evaluate(() => { const a = GAME.right(); return a[0].tap || null; });
          if (rs && /numcard/.test(rs)) { await pg.evaluate(() => document.activeElement && document.activeElement.blur()); let k = 0; for (; k < 8; k++) { await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(20); if (await pg.evaluate(s => document.activeElement === document.querySelector(s), rs)) break; } pos.push(k); } }
        const s0 = await sig();
        if (missed < 3) { // two misses on this item
          for (let m = 0; m < 2; m++) { const before = await sig(); await act(await pg.evaluate(() => GAME.wrong()));
            await until(() => GAME.phase === 'answer' || GAME.phase === 'done'); await pg.waitForTimeout(100);
            const after = await sig(); if (after === before) { same++; bad(file + ' same item after a miss: ' + before.slice(0, 80)); } }
          missed++;
        }
        await act(await pg.evaluate(() => GAME.right()));
      }
      await until(() => GAME.phase === 'done', 60000);
      const r = await pg.evaluate(() => ({ res: FR.S.results.join(','), stars: FR.S.stars }));
      const nOk = r.res.split(',').filter(x => x === 'ok').length;
      ok(file + ' ' + W + ' items ' + items + ', missed twice on ' + missed + ', new item each miss: ' + (same === 0) + ' ' + JSON.stringify(r) + (W>=500 ? ' arrow-presses-to-right ' + pos.join('') : ''));
      if (r.res.split(',').filter(x => x !== 'ok').length < missed) bad(file + ' a missed item was counted ok');
      errs.length ? bad(file + ' page errors ' + errs) : ok(file + ' no page errors');
    } catch (e) { bad(file + ' ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  await b.close(); console.log('FAILS ' + fails);
})();
