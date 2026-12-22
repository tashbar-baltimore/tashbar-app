/* Pictures of the write quote check (src/CoreKitActs.html, KIT-WISHLIST line 27) as a made-up TEST- boy, in the real lesson player.
   node tools/lesson-redesign/quote-shots.js OUTDIR   [W=1366 H=768]
   Plays WRIT.PARA.L04.06 Try it 2: no marks, the tag inside the marks, the comma outside, then a right line; small JPGs and an info file. */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const B = require('../../tests/lib/build.js'), FAKE = require('../audit/fake.js');
const OUT = process.argv[2], W = +(process.env.W || 1366), H = +(process.env.H || 768), tag = W < 700 ? 'phone' : 'chromebook', ID = 'WRIT.PARA.L04.06';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const K = B.kid(), br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 700 }); await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  await pg.goto('http://app.test/');
  await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(8000);
  const shot = async (name, sel) => { await pg.waitForTimeout(1600); if (sel !== '-') await pg.evaluate(sel => { const el = document.querySelector(sel || '.cka-wrin'); if (el) el.scrollIntoView({ block: sel ? 'end' : 'center' }); }, sel || null); await pg.waitForTimeout(150); await pg.screenshot({ path: path.join(OUT, tag + '-' + name + '.jpg'), type: 'jpeg', quality: 70 }); };
  const ev = (fn, arg) => pg.evaluate(fn, arg), info = [];
  info.push(['open', await ev(async (id) => { const sleep = ms => new Promise(r => setTimeout(r, ms));
    A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 3; A.view = 'hub'; render();
    await sleep(20); startMission('MATH', id, 'skill'); await sleep(40); return !!(A.play && A.play.ob); }, ID)]);
  /* forward to the longdiv: answer the steps before it, solve the activities before it */
  const toLd = () => ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < 120; i++) { const p = A.play, ob = p.ob, kit = ob.kit;
      if (kit && kit.s && kit.acts && kit.acts[kit.i] && kit.acts[kit.i].type === 'write' && kit.acts[kit.i].quote && !kit.s.over) return ob.stage + ' ' + kit.i;
      if (kit && kit.s && kit.acts && kit.acts[kit.i] && !kit.s.over) { OBK.solve(kit.acts[kit.i], kit.s); kit.s.over = true; kit.s.ok = true; render(); await sleep(20); }
      const nx = document.querySelector('#app [data-ob=knext]:not([disabled])') || document.querySelector('#app [data-ob=lnext]:not([disabled])'); if (nx) { nx.click(); await sleep(40); continue; }
      const wp = document.querySelector('#app [data-ob=wpick]:not([disabled])'); if (wp) { const c = (ob.bite.learn || [])[ob.li] || {}; document.querySelector('#app [data-ob=wpick][data-k="' + ((c.who && c.who.a) || 0) + '"]').click(); await sleep(40); continue; }
      const go = document.querySelector('#app .ob-foot .ob-go:not([disabled])') || document.querySelector('#app [data-ob=hpick]') || document.querySelector('#app .ob-foot button:not([disabled])'); if (!go) return 'stuck at ' + ob.stage; go.click(); await sleep(40); }
    return 'never reached the quote write'; });
  /* where things are: is the answer line (or the turn buttons) and Check on screen, above the footer? */
  const st = () => ev(() => { const k = A.play.ob.kit || { s: {} }, f = document.querySelector('#app .ob-foot'), ft = f ? f.getBoundingClientRect().top : innerHeight, q = s => { const e = document.querySelector('#app ' + s); if (!e) return null; const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), seen: r.top >= 0 && r.bottom <= ft + 1 }; };
    return { stage: A.play.ob.stage, text: k.s.text, ok: !!k.s.ok, self: !!k.s.selfOk, msg: (k.s.msg || '').slice(0, 120), box: q('.cka-wrin'), check: q('[data-obk=check]') || q('.ob-foot [data-ob=kcheck]'), footTop: Math.round(ft), scrollX: document.documentElement.scrollWidth > innerWidth + 1 }; });
  const key = (n) => ev(async (n) => { for (const ch of (n === 'next' ? ['next'] : String(n).split(''))) { const b = document.querySelector('#app [data-obk=key][data-k="' + ch + '"]'); if (!b) return 'no key ' + ch; b.click(); await new Promise(r => setTimeout(r, 20)); } return 'ok'; }, n);
  const down = () => ev(async () => { const b = document.querySelector('#app [data-obk=down]'); if (!b || b.disabled) return 'no bring down'; b.click(); await new Promise(r => setTimeout(r, 20)); return 'ok'; });
  const part = async (n) => { const a = await key(n); const b = await key('next'); return a + ' ' + b; };
  const check = () => ev(async () => { const b = [...document.querySelectorAll('#app button')].find(x => /^Check/.test(x.textContent.trim()) && !x.disabled); if (!b) return 'no check'; b.click(); await new Promise(r => setTimeout(r, 60)); return 'ok'; });
  const write = (t) => ev(async (t) => { const b = document.querySelector('#app textarea.cka-wrin'); if (!b) return 'no box'; b.value = t; b.dispatchEvent(new Event('input', { bubbles: true })); await new Promise(r => setTimeout(r, 60)); return 'ok'; }, t);
  info.push(['to write', await toLd()], ['', await st()]); await shot('1-start', '-');
  for (const [name, t] of [['2-no-marks', 'Tzvi said look at the duck.'], ['3-tag-inside', '“Look at the duck, Tzvi whispered.”'], ['4-comma-outside', '"Look at the duck", Tzvi whispered.'], ['5-right', '“Look at the duck!” Tzvi whispered.']]) {
    info.push([name, await write(t)], ['check', await check()], ['', await st()]); await shot(name, '-'); }
  fs.writeFileSync(path.join(OUT, tag + '-info.json'), JSON.stringify({ info, errs }, null, 1));
  console.log(JSON.stringify(info).slice(0, 3000)); console.log('page errors', errs.length, errs.slice(0, 3)); await br.close();
})();
