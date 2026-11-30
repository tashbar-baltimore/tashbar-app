/* Pictures of scene3d "see inside" (src/CoreKitActs.html, KIT-WISHLIST line 4b: model earth and seed) as a made-up TEST- boy, in the real lesson player.
   node tools/lesson-redesign/scene3d-shots.js OUTDIR   [W=1366 H=768]
   Plays SCI.LAND.L07.01 to its scene3d earth "layers" Try it: closed, cut open, two layers found, a miss, done. Then the same screen as an
   "explore" (a layer lit, its line under the model) and the seed (cut open, explore, layers done). Taps go where a finger would (the kit's spot()).
   Saves small JPGs (quality 70) and an info file; speech is off while it plays. */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const B = require('../../tests/lib/build.js'), FAKE = require('../audit/fake.js');
const OUT = process.argv[2], W = +(process.env.W || 1366), H = +(process.env.H || 768), tag = W < 700 ? 'phone' : 'chromebook', ID = 'SCI.LAND.L07.01';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const K = B.kid(), br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 700 }); await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  await pg.goto('http://app.test/');
  await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(8000);
  await pg.evaluate(() => { if (window.speechSynthesis) window.speechSynthesis.speak = function () {}; });
  const shot = async (name, wait) => { await pg.waitForTimeout(wait == null ? 1500 : wait);
    await pg.evaluate(() => { const n = document.querySelector('#app .s3-note'), st = document.querySelector('#app [data-s3-stage]'); if (st) st.scrollIntoView({ block: 'start' }); if (n && innerWidth < 700) { const f = document.querySelector('.ob-foot'), pb = n.getBoundingClientRect().bottom - ((f ? f.getBoundingClientRect().top : innerHeight) - 8); if (pb > 0) scrollBy(0, pb); } });
    await pg.waitForTimeout(150); await pg.screenshot({ path: path.join(OUT, tag + '-' + name + '.jpg'), type: 'jpeg', quality: 70 }); };
  const ev = (fn, arg) => pg.evaluate(fn, arg), info = [];
  info.push(['open', await ev(async (id) => { const sleep = ms => new Promise(r => setTimeout(r, ms));
    A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 6; A.view = 'hub'; render();
    await sleep(20); startMission('SCI', id, 'skill'); await sleep(40); return !!(A.play && A.play.ob); }, ID)]);
  info.push(['to scene3d', await ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < 160; i++) { const p = A.play, ob = p.ob, kit = ob.kit;
      if (kit && kit.s && kit.acts && kit.acts[kit.i] && kit.acts[kit.i].type === 'scene3d') return ob.stage + ' ' + kit.i;
      if (kit && kit.s && kit.acts && kit.acts[kit.i] && !kit.s.over) { OBK.solve(kit.acts[kit.i], kit.s); kit.s.over = true; kit.s.ok = true; render(); await sleep(20); }
      const nx = document.querySelector('#app [data-ob=knext]:not([disabled])') || document.querySelector('#app [data-ob=lnext]:not([disabled])'); if (nx) { nx.click(); await sleep(40); continue; }
      const opt = document.querySelector('#app [data-ob=rpick]:not([disabled])'); if (opt && ob.bite.ready) { const q = ob.bite.ready[ob.ri]; const b = document.querySelector('#app [data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]'); if (b) { b.click(); await sleep(30); continue; } }
      const go = document.querySelector('#app .ob-foot .ob-go:not([disabled])') || document.querySelector('#app [data-ob=hpick]') || document.querySelector('#app .ob-foot button:not([disabled])'); if (!go) return 'stuck at ' + ob.stage; go.click(); await sleep(40); }
    return 'never reached the scene3d'; })]);
  /* a real finger tap where the layer is (the kit's spot), or a button */
  const finger = async (k) => { const p = await ev((k) => { const kit = A.play.ob.kit, sp = OBK.types.scene3d.spot(document.getElementById('app'), kit.acts[kit.i], kit.s, k); return sp; }, k);
    if (!p) return 'no spot ' + k; await pg.mouse.click(p.x, p.y); await pg.waitForTimeout(120); return k; };
  const button = async (a) => { const b = await pg.$('#app [data-obk="' + a + '"]'); if (!b) return 'no ' + a; await b.click(); return a; };
  const st = () => ev(() => { const k = A.play.ob.kit || { s: {} }; return { stage: A.play.ob.stage, cut: k.s.cut, found: (k.s.found || []).join(','), seen: Object.keys(k.s.seen || {}).join(','), over: !!k.s.over, note: k.s.note || '', msg: k.s.msg || '', scrollX: document.documentElement.scrollWidth > innerWidth + 1 }; });
  await shot('1-earth-closed');
  info.push(['crust', await finger('crust')], ['', await st()]);
  info.push(['cut', await button('open')]); await shot('2-earth-cut-open', 2200);
  info.push(['mantle', await finger('mantle')], ['', await st()]); await shot('3-layers-midway');
  info.push(['inner too soon', await finger('inner')], ['', await st()]); await shot('4-miss', 400);
  info.push(['outer', await finger('outer')], ['inner', await finger('inner')], ['', await st()]); await shot('5-layers-done');
  /* the same screen as explore (a made-up activity in the real player) */
  info.push(['explore', await ev(async () => { const kit = A.play.ob.kit; kit.acts[kit.i] = { type: 'scene3d', model: 'earth', task: 'explore', parts: { crust: 'The *crust* is the thin, rocky outside.', mantle: 'The *mantle* is the thickest layer of hot rock.', outer: 'The *outer core* is liquid metal.', inner: 'The *inner core* is solid metal.' } };
    kit.s = OBK.init(kit.acts[kit.i]); render(); return 'ok'; })]);
  info.push(['cut', await button('open')]); await pg.waitForTimeout(1800);
  info.push(['mantle', await finger('mantle')], ['', await st()]); await shot('6-explore-lit');
  info.push(['turn', await button('turn')]); await shot('7-explore-turned', 1200);
  /* the seed */
  info.push(['seed', await ev(async () => { const kit = A.play.ob.kit; kit.acts[kit.i] = { type: 'scene3d', model: 'seed', task: 'explore', parts: { coat: 'The *seed coat* is a thin skin. It keeps the seed safe.', food: 'The *food store* feeds the baby plant as it starts to grow.', plant: 'The *baby plant* has a tiny root and tiny leaves.' } };
    kit.s = OBK.init(kit.acts[kit.i]); render(); return 'ok'; })]);
  await shot('8-seed-closed');
  info.push(['cut', await button('open')]); await pg.waitForTimeout(1800);
  info.push(['plant', await finger('plant')], ['', await st()]); await shot('9-seed-explore');
  info.push(['seed layers', await ev(async () => { const kit = A.play.ob.kit; kit.acts[kit.i] = { type: 'scene3d', model: 'seed', task: 'layers' }; kit.s = OBK.init(kit.acts[kit.i]); render(); return 'ok'; })]);
  info.push(['coat', await finger('coat')], ['cut', await button('open')]); await pg.waitForTimeout(1800);
  info.push(['plant too soon', await finger('plant')], ['', await st()]); await shot('10-seed-miss', 400);
  info.push(['food', await finger('food')], ['plant', await finger('plant')], ['', await st()]); await shot('11-seed-done');
  fs.writeFileSync(path.join(OUT, tag + '-info.json'), JSON.stringify({ info, errs }, null, 1));
  console.log(JSON.stringify(info)); console.log('page errors', errs.length, errs.slice(0, 3)); await br.close();
})();
