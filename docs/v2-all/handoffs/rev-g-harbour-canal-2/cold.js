// REV-G-HARBOUR-CANAL-2 cold play: real keyboard at 1366, real touch (tap + drag) at 390. Made-up boy, no server, no money.
const { chromium } = require('playwright'); const S = '/tmp/claude-0/s/596447695236/scratchpad/hcold/';
const [lv, W, H] = [process.argv[2], +process.argv[3], +process.argv[4]]; const phone = W < 600;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: phone, isMobile: phone });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); await p.route(/run\.app|googleapis\.com\/.*tts/, r => r.abort());
  const log = (...a) => console.log(lv + '@' + W, ...a);
  const t0 = Date.now(); await p.goto('http://localhost:8812/games/harbour/index.html?lv=' + lv + '&nodemo=1');
  // the map/title: press the start if there is one
  await p.waitForTimeout(2500); const st = await p.$('#play, .hb-title button, .st-go'); if (st) { phone ? await st.tap() : await st.click(); }
  await p.waitForFunction(() => { const s = window.__harbour && window.__harbour.state(); return s && s.cur && !s.busy && document.querySelector('#open'); }, null, { timeout: 120000 });
  log('first lock question after', ((Date.now() - t0) / 1000).toFixed(1), 's');
  const info = async () => p.evaluate(() => { const s = window.__harbour.state(), it = s.cur.it; const q = document.querySelector('.hb-card'); const o = document.querySelector('#open').getBoundingClientRect();
    const steps = [...document.querySelectorAll('.hb-step span')].map(x => x.textContent); const wv = document.querySelector('#wv');
    return { kind: it.kind, t: it.t, ans: it.ans, k: it.k, g: it.g && { max: it.g.max, step: it.g.step, pre: it.g.pre, suf: it.g.suf }, steps, water: wv && wv.textContent, card: q && q.innerText.replace(/\s+/g, ' ').slice(0, 160), openVisible: o.bottom <= innerHeight && o.top >= 0, scrollW: document.documentElement.scrollWidth }; });
  let I = await info(); log('Q', JSON.stringify(I)); await p.screenshot({ path: S + lv + '-' + W + '-1q.png' });
  const fin = async (tag) => { await p.waitForTimeout(1600); const r = await p.evaluate(() => { const c = document.querySelector('.hb-card, .hb-why, .hb-mis'); return [...document.querySelectorAll('.hb-why, .hb-mis, .hb-say, .hb-shout')].map(e => e.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' || ').slice(0, 300); }); log(tag, r); await p.screenshot({ path: S + lv + '-' + W + '-' + tag + '.png' }); };
  if (I.kind !== 'fill') { log('NOT A FILL'); }
  // a miss: one step too high
  const wrongK = I.k + I.g.step;
  if (!phone) { const wTxt = await p.evaluate(k => window.__harbour.B.fmt(k), wrongK); for (const ch of wTxt.replace('$', '').replace('%', '')) await p.keyboard.press(ch === '.' ? 'Period' : ch); await p.waitForTimeout(300);
    log('typed wrong', wTxt, 'water reads', await p.$eval('#wv', e => e.textContent)); await p.keyboard.press('Enter'); }
  else { // drag on the gauge to near the answer, then fine taps
    const gb = await p.evaluate(() => { const g = document.querySelector('.hb-gauge, #gauge, .hb-lens'); if (!g) return null; const r = g.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
    log('gauge box', JSON.stringify(gb));
    const tapsTo = async (target) => { let taps = 0; for (let guard = 0; guard < 150; guard++) { const cur = await p.evaluate(() => window.__harbour.state().cur.lvl); if (cur === target) break;
        const btns = await p.$$eval('.hb-step button', bs => bs.map(b => +b.dataset.d)); const d = target - cur; const ups = btns.filter(x => Math.sign(x) === Math.sign(d) && Math.abs(x) <= Math.abs(d)).sort((a, b) => Math.abs(b) - Math.abs(a));
        if (!ups.length) { log('cannot reach', target, 'from', cur, 'buttons', btns); break; } await p.tap('.hb-step button[data-d="' + ups[0] + '"]'); taps++; } return taps; };
    const n1 = await tapsTo(wrongK); log('taps to wrong', n1, 'water reads', await p.$eval('#wv', e => e.textContent)); await p.tap('#open'); }
  await fin('2miss');
  await p.waitForFunction(() => { const s = window.__harbour.state(); return s.cur && !s.busy && document.querySelector('#open'); }, null, { timeout: 30000 }).catch(() => log('no answer controls after the miss'));
  I = await info(); log('after miss Q', I.ans, 'water', I.water);
  if (!phone) { await p.keyboard.press('Backspace'); for (let i = 0; i < 8; i++) await p.keyboard.press('Backspace'); for (const ch of I.ans.replace('$', '').replace('%', '')) await p.keyboard.press(ch === '.' ? 'Period' : ch); await p.waitForTimeout(300); await p.keyboard.press('Enter'); }
  else { let taps = 0; for (let guard = 0; guard < 160; guard++) { const cur = await p.evaluate(() => window.__harbour.state().cur.lvl); if (cur === I.k) break; const btns = await p.$$eval('.hb-step button', bs => bs.map(b => +b.dataset.d)); const d = I.k - cur;
      const ups = btns.filter(x => Math.sign(x) === Math.sign(d) && Math.abs(x) <= Math.abs(d)).sort((a, b) => Math.abs(b) - Math.abs(a)); if (!ups.length) break; await p.tap('.hb-step button[data-d="' + ups[0] + '"]'); taps++; }
    log('taps to right', taps); await p.tap('#open'); }
  await fin('3right');
  log('errors', errs.length ? errs.slice(0, 3).join(' | ') : 0); await b.close();
})().catch(e => { console.log(lv + '@' + W, 'CRASH', e.message.slice(0, 300)); process.exit(1); });
