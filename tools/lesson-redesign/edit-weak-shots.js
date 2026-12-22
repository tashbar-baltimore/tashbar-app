/* Pictures of the edit activity in mode:'weak' (src/CoreKitActs.html, KIT-WISHLIST line 19) as a made-up TEST- boy, in the real lesson player.
   node tools/lesson-redesign/edit-weak-shots.js OUTDIR   [W=1366 H=768]
   Plays LANG.USE.L05.02 to its last Try it (make three plain verbs precise), with a word that is fine, a choice that does not fit,
   and an "ok" strong word picked instead of the first one; saves small JPGs. */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const B = require('../../tests/lib/build.js'), FAKE = require('../audit/fake.js');
const OUT = process.argv[2], W = +(process.env.W || 1366), H = +(process.env.H || 768), tag = W < 700 ? 'phone' : 'chromebook', ID = 'LANG.USE.L05.02';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const K = B.kid(), br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 700 }); await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  await pg.goto('http://app.test/');
  await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(8000);
  const shot = async (name, sel) => { await pg.waitForTimeout(1600); if (sel !== '-') await pg.evaluate(sel => { const el = document.querySelector(sel || '.cke-txt'); if (el) el.scrollIntoView({ block: sel ? 'end' : 'center' }); }, sel || null); await pg.waitForTimeout(150); await pg.screenshot({ path: path.join(OUT, tag + '-' + name + '.jpg'), type: 'jpeg', quality: 70 }); };
  const ev = (fn, arg) => pg.evaluate(fn, arg), info = [];
  info.push(['open', await ev(async (id) => { const sleep = ms => new Promise(r => setTimeout(r, ms));
    A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 5; A.view = 'hub'; render();
    await sleep(20); startMission('READ', id, 'skill'); await sleep(40); return !!(A.play && A.play.ob); }, ID)]);
  /* forward to the edit activity: answer the steps before it, solve the activities before it */
  info.push(['to edit', await ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < 120; i++) { const p = A.play, ob = p.ob, kit = ob.kit;
      if (kit && kit.s && kit.acts && kit.acts[kit.i] && kit.acts[kit.i].type === 'edit' && kit.acts[kit.i].mode === 'weak') return ob.stage + ' ' + kit.i;
      if (kit && kit.s && kit.acts && kit.acts[kit.i] && !kit.s.over) { OBK.solve(kit.acts[kit.i], kit.s); kit.s.over = true; kit.s.ok = true; render(); await sleep(20); }
      const nx = document.querySelector('#app [data-ob=knext]:not([disabled])') || document.querySelector('#app [data-ob=lnext]:not([disabled])'); if (nx) { nx.click(); await sleep(40); continue; }
      const wp = document.querySelector('#app [data-ob=wpick]:not([disabled])'); if (wp) { const c = (ob.bite.learn || [])[ob.li] || {}; document.querySelector('#app [data-ob=wpick][data-k="' + ((c.who && c.who.a) || 0) + '"]').click(); await sleep(40); continue; }
      const opt = document.querySelector('#app [data-ob=rpick]:not([disabled])'); if (opt && ob.bite.ready) { const q = ob.bite.ready[ob.ri]; const b = document.querySelector('#app [data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]'); if (b) { b.click(); await sleep(30); continue; } }
      const go = document.querySelector('#app .ob-foot .ob-go:not([disabled])') || document.querySelector('#app [data-ob=hpick]') || document.querySelector('#app .ob-foot button:not([disabled])'); if (!go) return 'stuck at ' + ob.stage + ': ' + [...document.querySelectorAll('#app [data-ob]')].map(x => x.dataset.ob + (x.disabled ? '(off)' : '')).join(' '); go.click(); await sleep(40); }
    return 'never reached the edit'; })]);
  const st = () => ev(() => { const k = A.play.ob.kit || { s: {} }; return { stage: A.play.ob.stage, done: Object.keys(k.s.done || {}).length, sel: k.s.sel, msg: k.s.msg || '', strip: (document.querySelector('#app .ob-now, #app .obk-msg') || {}).textContent || '', scrollX: document.documentElement.scrollWidth > innerWidth + 1 }; });
  const word = (w) => ev((w) => { const b = [...document.querySelectorAll('#app .cke-w[data-obk=w]')].find(x => x.textContent.replace(/[^A-Za-z]/g, '') === w); if (!b) return 'no word ' + w; b.click(); return 'ok'; }, w);
  const pick = (w) => ev((w) => { const b = [...document.querySelectorAll('#app .cke-tray [data-obk=fx]')].find(x => x.textContent === w); if (!b) return 'no choice ' + w; b.click(); return 'ok'; }, w);
  await shot('1-start');
  info.push(['fine word', await word('Chaim')], ['', await st()]); await shot('2-fine-word');
  info.push(['went', await word('went')]); await shot('3-tray', '-');
  info.push(['strolled', await pick('strolled')], ['', await st()]); await shot('4-no-fit', '-');
  info.push(['dashed (an ok word)', await pick('dashed')], ['', await st()]); await shot('5-dashed');
  info.push(['ate', await word('ate')], ['gobbled', await pick('gobbled')], ['said', await word('said')], ['shouted', await pick('shouted')], ['', await st()]);
  info.push(['footer', await ev(() => [...document.querySelectorAll('#app .ob-foot button')].map(b => (b.dataset.ob || '') + ':' + b.textContent.trim() + (b.disabled ? '(off)' : '')).join(' | '))]);
  await shot('6-done');
  info.push(['footer later', await ev(() => [...document.querySelectorAll('#app .ob-foot button')].map(b => (b.dataset.ob || '') + ':' + b.textContent.trim() + (b.disabled ? '(off)' : '')).join(' | '))]); await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(200); await pg.screenshot({ path: path.join(OUT, tag + '-7-done-top.jpg'), type: 'jpeg', quality: 70 });
  fs.writeFileSync(path.join(OUT, tag + '-info.json'), JSON.stringify({ info, errs }, null, 1));
  console.log(JSON.stringify(info)); console.log('page errors', errs.length, errs.slice(0, 3)); await br.close();
})();
