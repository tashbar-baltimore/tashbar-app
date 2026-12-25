/* K1-NUMBER-OVERHAUL keyboard probe: play a coached K Numbers page to the end with the KEYBOARD ONLY (arrow keys to move, Enter to press;
   a wrong answer on purpose once). node kb.js <dist> page,... ; exit 1 on a fail. Speech stubbed; real speed (no ?fast). */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const dist = process.argv[2], PAGES = (process.argv[3] || 'giveme.html,more7.html,match4.html,grad-mixed.html').split(',');
let fails = 0; const bad = m => { fails++; console.log('FAIL ' + m); }, ok = m => console.log('ok   ' + m);
const STUB = `(() => { const S = { cancel(){}, getVoices(){ return [{name:'Google US English',lang:'en-US'}]; }, speak(u){ setTimeout(()=>{ u.onend && u.onend(); }, 120 + (u.text||'').split(/\\s+/).length*60); }, onvoiceschanged:null };
  Object.defineProperty(window,'speechSynthesis',{value:S}); window.SpeechSynthesisUtterance = function(t){ this.text=t; }; })();`;
(async () => {
  const b = await chromium.launch();
  for (const file of PAGES) {
    const ctx = await b.newContext({ viewport: { width: 1366, height: 768 } }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 140))); await pg.addInitScript(STUB);
    await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
    const until = (f, t) => pg.waitForFunction(f, null, { timeout: t || 90000, polling: 50 });
    let presses = 0, wrongDone = false;
    async function reach(sel) {   /* arrow keys until the element is focused, then Enter */
      for (let k = 0; k < 40; k++) {
        if (await pg.evaluate(s => { const e = document.querySelector(s); return !!e && document.activeElement === e; }, sel)) { await pg.keyboard.press('Enter'); presses++; await pg.waitForTimeout(260); return true; }
        await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(25);
      }
      return false;
    }
    try {
      await pg.goto('http://v2.test/k-numbers/' + file); await pg.waitForSelector('#play');
      await pg.focus('#play'); await pg.keyboard.press('Enter');
      for (let n = 0; n < 200; n++) {
        await until(() => (GAME.phase === 'answer' && GAME.right) || GAME.phase === 'done');
        if (await pg.evaluate(() => GAME.phase === 'done')) break;
        await pg.waitForTimeout(150);
        const useWrong = !wrongDone && await pg.evaluate(() => FR.S.round >= 1 && !!GAME.wrong);
        const acts = await pg.evaluate(w => (w ? GAME.wrong() : GAME.right()), useWrong); if (useWrong) wrongDone = true;
        for (const a of acts) {
          const sels = a.tap ? [a.tap] : a.drag ? a.drag : [];
          if (!sels.length) { bad(file + ' a move with no selector: ' + JSON.stringify(a)); break; }
          for (const s of sels) { const real = await pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; e.dataset.kbTarget = '1'; return true; }, s);
            if (!real) continue; if (!(await reach('[data-kb-target="1"]'))) { bad(file + ' could not reach ' + s + ' with the arrow keys'); throw new Error('stuck'); }
            await pg.evaluate(() => document.querySelectorAll('[data-kb-target]').forEach(e => e.removeAttribute('data-kb-target'))); }
        }
        await until(() => GAME.phase !== 'answer' || true); await pg.waitForTimeout(200);
      }
      await until(() => GAME.phase === 'done', 60000);
      const r = await pg.evaluate(() => ({ res: FR.S.results.join(','), stars: FR.S.stars }));
      ok(file + ' played to the end by keys only (' + presses + ' presses, wrong once: ' + wrongDone + ') ' + JSON.stringify(r));
      errs.length ? bad(file + ' page errors ' + errs) : ok(file + ' no page errors');
    } catch (e) { if (!/stuck/.test(e)) bad(file + ' ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  await b.close(); console.log('FAILS ' + fails); process.exit(fails ? 1 : 0);
})();
