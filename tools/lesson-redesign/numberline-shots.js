/* Pictures of the number line activity (src/CoreKitActs.html, KIT-WISHLIST line 21) as a made-up TEST- boy, in the real lesson player.
   node tools/lesson-redesign/numberline-shots.js OUTDIR   [W=1366 H=768]
   1. MATH.FRAC.L05.04 Try it 4: Avi's 80/100 and Yehuda's 0.8 on a line of tenths (a real tap on the line, a real drag, a wrong try, then compare: =).
   2. A fraction line he cuts into fourths first, then places 3/4 (shown as "Do it with me").
   3. Rounding 247 to the nearest ten, and a learn-card picture of 1 1/2 and 5/2 on a line of halves. Saves small JPGs and a JSON log. */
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
    A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 4; A.view = 'hub'; render();
    await sleep(20); startMission('MATH', id, 'skill'); await sleep(40); return !!(A.play && A.play.ob); }, [id, over || null]);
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
  /* x on screen of mark k of the live line */
  const markXY = async (k) => { const sv = await pg.$('svg.ckn-svg.live'); const b = await sv.boundingBox(); const n = await ev(() => { const kk = A.play.ob.kit; return OBK.types.numberline.n(kk.acts[kk.i]); });
    const vb = await ev(() => { const v = document.querySelector('svg.ckn-svg.live').getAttribute('viewBox').split(' ').map(Number); return { width: v[2], height: v[3] }; }); const sc = b.width / vb.width; return [b.x + (30 + k * (420 - 60) / n) * sc, b.y + (vb.height - 68) * sc]; };
  const pointer = async (k) => { const [x, y] = await markXY(k); if (W < 700) await pg.touchscreen.tap(x, y); else await pg.mouse.click(x, y); await pg.waitForTimeout(120); };
  const drag = async (k0, k1) => { const a = await markXY(k0), b = await markXY(k1); await pg.mouse.move(a[0], a[1]); await pg.mouse.down(); for (let t = 1; t <= 8; t++) await pg.mouse.move(a[0] + (b[0] - a[0]) * t / 8, a[1]); await pg.mouse.up(); await pg.waitForTimeout(120); };

  /* 1. the real lesson: MATH.FRAC.L05.04, Try it 4 */
  info.push(['open', await open('MATH.FRAC.L05.04')]); info.push(['to play', await toKit('your')]); info.push(['to numberline', await toType('numberline')]);
  await shot('1-start'); info.push(['start', await state()]);
  await pointer(7); info.push(['tap line at 7 (0.7) for 80/100', await state()]);
  await drag(4, 8); info.push(['drag Yehuda to 8', await state()]); await shot('2-placed-one-off');
  info.push(['check (80/100 one off)', await tap('.ob-foot [data-obk=check]')]); info.push(['miss', await state()]); await shot('3-miss', '.ob-foot');
  info.push(['arrow right', await tap('[data-obk=mv][data-k="1"]')]); info.push(['check', await tap('.ob-foot [data-obk=check]')]); info.push(['to compare', await state()]); await shot('4-compare');
  info.push(['sign =', await tap('[data-obk=cmp][data-k="eq"]')]); info.push(['done', await state()]); await shot('5-done');

  /* 2. cut first, as "Do it with me" (the guided count of spaces shows) */
  info.push(['open cut', await open('MATH.FRAC.L05.04', { play: [{ type: 'numberline', from: 0, to: 2, d: 4, pts: ['3/4', '1 3/4'], cut: true, q: 'Bubby made 2 kugels. She cuts them for Shabbos.' }, { type: 'cloze', t: '4/10 = ___/100', o: ['40', '4'], a: '40' }, { type: 'findall', grid: ['0.3', '0.03', '30/100', '3/100'], find: ['0.3', '30/100'] }] })]);
  info.push(['to play', await toKit('your')]); await ev(() => { A.play.ob.kit.list = 'do'; render(); });
  await shot('6-cut-start'); info.push(['cut +3', await tap('[data-obk=cut][data-k="1"]', 3)]); await shot('7-cut-fourths');
  info.push(['check cut', await tap('.ob-foot [data-obk=check]')]); info.push(['cut done', await state()]);
  info.push(['arrow x3', await tap('[data-obk=mv][data-k="1"]', 3)]); info.push(['pick 1 3/4', await tap('[data-obk=pt][data-k="1"]')]); await pointer(7); await shot('8-fractions-guided');
  info.push(['check', await tap('.ob-foot [data-obk=check]')]); info.push(['fractions done', await state()]); await shot('9-fractions-done');

  /* 3. rounding, then a learn-card picture */
  info.push(['open round', await open('MATH.FRAC.L05.04', { play: [{ type: 'numberline', from: 240, to: 250, step: 1, pts: [247], then: 'round', q: 'The shul needs 247 chairs.', say: 'Put 247 on the line. Then round it.' }, { type: 'cloze', t: '4/10 = ___/100', o: ['40', '4'], a: '40' }, { type: 'findall', grid: ['0.3', '0.03', '30/100', '3/100'], find: ['0.3', '30/100'] }] })]);
  info.push(['to play', await toKit('your')]); await pointer(7); info.push(['check', await tap('.ob-foot [data-obk=check]')]); await shot('10-round');
  info.push(['pick 240 (wrong)', await tap('[data-obk=rnd][data-k="0"]')]); info.push(['round miss', await state()]); await shot('11-round-miss', '.ob-foot');
  info.push(['learn picture', await open('MATH.FRAC.L05.04', { learn: [{ t: 'Count by *halves*: 1/2, 1, 1 1/2, 2, 5/2.', m: { type: 'numberline', from: 0, to: 3, step: '1/2', pts: ['1 1/2', '5/2'] } }] })]);
  await ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)), q = s => document.querySelector('#app ' + s); for (let i = 0; i < 12 && A.play.ob.stage !== 'learn'; i++) { const h = q('[data-ob=hpick]:not([disabled])'); if (h) { h.click(); await sleep(40); continue; } const go = q('.ob-foot .ob-go'); if (go) go.click(); await sleep(40); } });
  await shot('12-learn-picture', '.ckn');
  fs.writeFileSync(path.join(OUT, tag + '-info.json'), JSON.stringify({ info, errs }, null, 1));
  console.log(JSON.stringify(info, null, 0).slice(0, 6000)); console.log('page errors', errs.length, errs.slice(0, 5)); await br.close();
})();
