/* Pictures of the write order check (src/CoreKitActs.html, KIT-WISHLIST "write: order check") as a made-up TEST- boy, in the real lesson player.
   node tools/lesson-redesign/writeorder-shots.js OUTDIR   [W=1366 H=768]
   READ.LIT.L03.01 Try it 3 (Shalom's puzzle): a retell told backwards, a retell whose only lesson word is in the middle, then a fair retell in order. */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const B = require('../../tests/lib/build.js'), FAKE = require('../audit/fake.js');
const OUT = process.argv[2], W = +(process.env.W || 1366), H = +(process.env.H || 768), tag = W < 700 ? 'phone' : 'chromebook';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const K = B.kid(), br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 700 }); await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  pg.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text().slice(0, 200)); });
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  await pg.goto('http://app.test/');
  await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(8000);
  const shot = async (name, sel) => { await pg.waitForTimeout(350); await pg.evaluate(sel => { const el = document.querySelector(sel || '.ckn'); if (el && innerWidth < 700) { el.scrollIntoView({ block: 'end' }); scrollBy(0, (document.querySelector('.ob-foot') || { offsetHeight: 0 }).offsetHeight + 12); } else scrollTo(0, 0); }, sel || null); await pg.waitForTimeout(150); await pg.screenshot({ path: path.join(OUT, tag + '-' + name + '.jpg'), type: 'jpeg', quality: 70 }); };
  const ev = (fn, arg) => pg.evaluate(fn, arg);
  const info = [];
  const open = (id, over) => ev(async ([id, over]) => { const sleep = ms => new Promise(r => setTimeout(r, ms));
    window.__keep = window.__keep || {}; if (!(id in window.__keep)) window.__keep[id] = ONE_BITE[id]; ONE_BITE[id] = over ? Object.assign({}, window.__keep[id], over) : window.__keep[id];
    A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 2; A.view = 'hub'; render();
    await sleep(20); startMission('READ', id, 'skill'); await sleep(40); return !!(A.play && A.play.ob); }, [id, over || null]);
  await ev(src => { window.__obkStep = (0, eval)('(' + src + ')'); }, require('../../tests/lib/onebite.js').obkStep.toString());   /* the tests' own one-tap player */
  const toKit = (stage) => ev(async (stage) => { const sleep = ms => new Promise(r => setTimeout(r, ms)), q = s => document.querySelector('#app ' + s);
    for (let i = 0; i < 200; i++) { const p = A.play; if (!p || !p.ob) return 'no lesson'; if (p.ob.stage === stage && p.ob.kit) return true;
      const w = p.ob.who; if (w && q('[data-ob=wpick]:not([disabled])')) { q('[data-ob=wpick][data-k="' + (+w.a) + '"]').click(); await sleep(20); continue; }
      if (q('[data-ob=hpick]:not([disabled])')) { q('[data-ob=hpick]:not([disabled])').click(); await sleep(20); continue; }
      if (p.ob.kit && !p.ob.kit.s.over) { window.__obkStep(false); await sleep(15); continue; }
      const nx = q('.ob-foot [data-ob=knext]'); if (nx) { nx.click(); await sleep(20); continue; }
      const opt = q('[data-ob=rpick]:not([disabled])'); if (opt) { const r = p.ob.bite.ready[p.ob.ri]; q('[data-ob=rpick][data-k="' + r.o.indexOf(r.a) + '"]').click(); await sleep(20); continue; }
      const go = q('.ob-foot .ob-go'); if (!go) return 'stuck at ' + p.ob.stage; go.click(); await sleep(20); } return 'never reached ' + stage; }, stage);
  const toType = (type) => ev(async (type) => { const sleep = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < 12; i++) { const k = A.play.ob.kit; if (!k) return 'no kit'; if (k.acts[k.i].type === type) return true;
      if (!k.s.over) { OBK.solve(k.acts[k.i], k.s); k.s.over = true; k.s.ok = true; render(); await sleep(20); } const nx = document.querySelector('#app .ob-foot [data-ob=knext]'); if (!nx) return 'no next'; nx.click(); await sleep(40); } return 'no ' + type; }, type);
  const tap = (sel, n) => ev(async ([sel, n]) => { for (let i = 0; i < (n || 1); i++) { const b = document.querySelector('#app ' + sel); if (!b || b.disabled) return 'no ' + sel; b.click(); await new Promise(r => setTimeout(r, 40)); } return 'ok'; }, [sel, n]);
  const state = () => ev(() => { const k = A.play.ob.kit; return k ? { stage: A.play.ob.stage, i: k.i, type: k.acts[k.i].type, at: k.s.at, sel: k.s.sel, phase: k.s.phase, parts: k.s.parts, over: k.s.over, msg: k.s.msg, misses: k.s.misses } : { stage: A.play.ob.stage }; });

  const shotW = async (name) => { await pg.waitForTimeout(500); info.push([name + ' message on screen', await pg.evaluate(() => { const m = [...document.querySelectorAll('#app *')].filter(e => e.children.length === 0 && /Look again|check yours/.test(e.textContent)).map(e => e.className + ': ' + e.textContent.trim().slice(0, 80)); const el = document.querySelector('.cka-wrtip') || document.querySelector('.cka-wrbox'); if (el) el.scrollIntoView({ block: 'center' }); return m; })]); await pg.waitForTimeout(150); await pg.screenshot({ path: path.join(OUT, tag + '-' + name + '.jpg'), type: 'jpeg', quality: 70 }); };
  const type = async (t) => { await pg.fill('#app textarea.cka-wrin', t); await pg.waitForTimeout(80); };
  const check = () => tap('.ob-foot [data-obk=check]');
  info.push(['open', await open('READ.LIT.L03.01')]); info.push(['to play', await toKit('your')]); info.push(['to write', await toType('write')]);
  await type('Keep trying. At the end Tuvia helped and they finished it. Then nothing fit. First Shalom got a puzzle.'); info.push(['check backwards', await check()]); info.push(['backwards', await state()]); await shotW('1-backwards');
  await type('Shalom got a puzzle and nothing fit, so he tried again. Tuvia helped and they finished it.'); info.push(['check no lesson', await check()]); info.push(['lesson in middle only', await state()]); await shotW('2-lesson-in-middle');
  await type('Shalom had a hard puzzle. Tuvia helped him, and they finished it. Never give up.'); info.push(['check fair', await check()]); info.push(['fair in order', await state()]); await shotW('3-fair-in-order');
  fs.writeFileSync(path.join(OUT, tag + '-info.json'), JSON.stringify({ info, errs }, null, 1));
  console.log(JSON.stringify(info, null, 0).slice(0, 3000)); console.log('page errors', errs.length, errs.slice(0, 5)); await br.close();
})();
