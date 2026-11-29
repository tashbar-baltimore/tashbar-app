/* Pictures of the clock activity (src/CoreKitActs.html, KIT-WISHLIST line 10) as a made-up TEST- boy, in the real lesson player.
   node tools/lesson-redesign/clock-shots.js OUTDIR   [W=1366 H=768]
   Plays MATH.MEAS.L03.03 (set the hands, with one real drag and one wrong try) and an elapsed-time clock, and saves small JPGs. */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const B = require('../../tests/lib/build.js'), FAKE = require('../audit/fake.js');
const OUT = process.argv[2], W = +(process.env.W || 1366), H = +(process.env.H || 768), tag = W < 700 ? 'phone' : 'chromebook';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const K = B.kid(), br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 700 }); await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  await pg.goto('http://app.test/');
  await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(8000);
  const shot = async (name, sel) => { await pg.waitForTimeout(350); await pg.evaluate(sel => { const el = document.querySelector(sel || '.ckc-wrap'); if (el) el.scrollIntoView({ block: sel ? 'end' : 'center' }); }, sel || null); await pg.waitForTimeout(150); await pg.screenshot({ path: path.join(OUT, tag + '-' + name + '.jpg'), type: 'jpeg', quality: 70 }); };
  const ev = (fn, arg) => pg.evaluate(fn, arg);
  const info = [];
  /* open a lesson; `over` replaces its do/your for this run only */
  const open = (id, over) => ev(async ([id, over]) => { const sleep = ms => new Promise(r => setTimeout(r, ms));
    window.__keep = window.__keep || {}; if (!(id in window.__keep)) window.__keep[id] = ONE_BITE[id]; ONE_BITE[id] = over ? Object.assign({}, window.__keep[id], over) : window.__keep[id];
    A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 2; A.view = 'hub'; render();
    await sleep(20); startMission('MATH', id, 'skill'); await sleep(40); return !!(A.play && A.play.ob); }, [id, over || null]);
  /* forward through the steps before the activities */
  const toKit = (stage) => ev(async (stage) => { const sleep = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < 60; i++) { const p = A.play; if (p.ob.stage === stage) return true;
      const opt = document.querySelector('#app [data-ob=rpick]:not([disabled])'); if (opt) { const q = p.ob.bite.ready[p.ob.ri]; document.querySelector('#app [data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]').click(); await sleep(30); continue; }
      const go = document.querySelector('#app .ob-foot .ob-go'); if (!go) return 'stuck at ' + p.ob.stage; go.click(); await sleep(30); } return 'never reached ' + stage; }, stage);
  const tap = (a, n) => ev(async ([a, n]) => { for (let i = 0; i < (n || 1); i++) { const b = document.querySelector('#app [data-obk="' + a + '"]'); if (!b || b.disabled) return 'no ' + a; b.click(); await new Promise(r => setTimeout(r, 20)); } return 'ok'; }, [a, n]);
  const state = () => ev(() => { const k = A.play.ob.kit, sv = document.querySelector('.ckc-face'), r = sv && sv.getBoundingClientRect(); return { stage: A.play.ob.stage, t: k.s.t, e: k.s.e, over: k.s.over, msg: k.s.msg, face: r ? Math.round(r.width) : 0, scrollX: document.documentElement.scrollWidth > innerWidth + 1, read: (document.querySelector('.ckc-read') || {}).textContent || '' }; });
  /* drag the long hand with the mouse (or a finger) to a minute */
  const drag = async (min) => { const sv = await pg.$('.ckc-face'); const b = await sv.boundingBox(), cx = b.x + b.width / 2, cy = b.y + b.height / 2, R = b.width * 0.38;
    const at = m => { const a = m * 6 * Math.PI / 180; return [cx + R * Math.sin(a), cy - R * Math.cos(a)]; };
    await pg.mouse.move(...at(0)); await pg.mouse.down(); for (let m = 1; m <= min; m++) await pg.mouse.move(...at(m), { steps: 1 }); await pg.mouse.up(); };

  /* 1. Do it with me: set 4:15 for Mincha. He drags the long hand to the 3, then the short hand by the arrows */
  info.push(['open', await open('MATH.MEAS.L03.03')]); info.push(['to do', await toKit('do')]);
  await shot('1-set-start'); await drag(15); info.push(['after drag to 15', await state()]);
  info.push(['hours', await tap('hf', 4)]); info.push(['set 4:15', await state()]); await shot('2-set-guided');
  info.push(['check', await tap('check')]); info.push(['done', await state()]); await shot('6-set-done');
  /* 2. Your turn: set 7:35. A wrong try first: 8:35 (the next-hour mistake), then Check */
  /* the second guided one: solve it and go on to Your turn */
  for (let k = 0; k < 2; k++) await ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); const kit = A.play.ob.kit; if (A.play.ob.stage !== 'do') return;
    if (!kit.s.over) { OBK.solve(kit.acts[kit.i], kit.s); kit.s.over = true; kit.s.ok = true; render(); await sleep(20); } const nx = document.querySelector('#app .ob-foot [data-ob=knext]'); if (nx) nx.click(); await sleep(40); });
  info.push(['to your', await toKit('your')]); info.push(['your', await state()]);
  info.push(['minutes', await tap('mf', 7)]); info.push(['hours', await tap('hf', 8)]); info.push(['wrong', await tap('check')]); info.push(['miss', await state()]);
  await shot('3-set-miss', '.obk-msg');
  /* 3. Elapsed: it is 2:15, show 45 minutes later; after 30 minutes the arc is shaded */
  info.push(['open', await open('MATH.MEAS.L03.03', { do: [{ type: 'clock', h: 2, m: 15, add: 45, q: 'Seder starts at 2:15. It lasts 45 minutes.', say: 'It is 2:15. Show the time 45 minutes later.', how: 'Move the long hand forward. Jump to the next hour first. Then count on the rest.' }, { type: 'sort', bins: ['a.m.', 'p.m.'], cards: [['Shacharis', 0], ['Mincha', 1]], say: 'Sort them.', how: 'a.m. is morning.' }] })]);
  info.push(['to do', await toKit('do')]);
  await ev(() => { const k = A.play.ob.kit; k.list = 'your'; });   /* show it as Your turn: no digital time */
  info.push(['30 min', await tap('mf', 2)]); info.push(['elapsed', await state()]); await shot('4-elapsed-arc');
  info.push(['15 more', await tap('mf', 1)]); info.push(['check', await tap('check')]); info.push(['elapsed done', await state()]); await shot('5-elapsed-done');
  fs.writeFileSync(path.join(OUT, tag + '-info.json'), JSON.stringify({ info, errs }, null, 1));
  console.log(JSON.stringify(info)); console.log('page errors', errs.length, errs.slice(0, 3)); await br.close();
})();
