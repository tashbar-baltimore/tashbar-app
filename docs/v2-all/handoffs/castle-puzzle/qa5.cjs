/* docs/v2-all/handoffs/castle-puzzle/qa5.cjs: private QA for The Castle of Keys PROOF 5 (v2/app/lab/castle-puzzle-5/), from qa4.cjs. Adds the Sorting Library and Water Lock rooms, the Chazara revisit, sound.
   Adds: the castle's width at every size (REV-G-CASTLE-PUZZLE-3 MUST W), no raw fraction to the voice, the line under the task said,
   CROSS=1: only ten-crossing Gate items (lab switch ?a1cross), each one checked.
   Adds: 150% zoom (911x512 CSS px at 1.5), a stand-in computer voice in the struggle runs (records what is said), ones stop at 9
   (7 beams + 15 stones is not accepted), 44 px buttons, an off-centre tap on a crank still works, the phone view size.
   Real Chromium, real input only (keyboard and mouse at 1366x768; touch taps and the on-screen buttons at 390x844). window.CASTLE is
   read, never written. Right answers come only from the same bank the page asks (the oracle).
   Run from the repo root:  python3 -m http.server 8875  then  node docs/v2-all/handoffs/castle-puzzle/qa5.cjs [fluent|struggle|all] [1366|390|150|all]   (CROSS=1 for ten-crossing Gate items)
   Pictures go to $QA_SHOTS when it is set. */
const { chromium, devices } = require('playwright');
const URL = process.env.CASTLE_URL || 'http://localhost:8875/v2/app/lab/castle-puzzle-5/index.html' + (process.env.CROSS ? '?a1cross' : '');
const SHOTS = process.env.QA_SHOTS || '';
const MODE = process.argv[2] || 'all', SIZE = process.argv[3] || 'all';
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('  FAIL ' + m); } else console.log('  ok   ' + m); };

async function run(mode, size) {
  const b = await chromium.launch();
  const ctx = size === 390 ? await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 } }) : size === 150 ? await b.newContext({ viewport: { width: 911, height: 512 }, deviceScaleFactor: 1.5 }) : await b.newContext({ viewport: { width: 1366, height: 768 } });
  const p = await ctx.newPage(); const errs = [], badReq = [];
  const VOICE = mode === 'struggle';   /* a stand-in voice: the page speaks to it, the test reads what was said */
  if (VOICE) await p.addInitScript(() => { window.__spoken = []; window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [{ name: 'test', lang: 'en-US' }], speak: u => window.__spoken.push(u.text), cancel: () => {}, onvoiceschanged: null } }); });
  const spoken = () => p.evaluate(() => window.__spoken || []);
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('requestfailed', r => badReq.push(r.url())); p.on('response', r => { if (r.status() >= 400) badReq.push(r.status() + ' ' + r.url()); });
  if (process.env.PERF) { const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.PERF }); console.log('  CPU slowed ' + process.env.PERF + 'x in Chromium (emulation, not a Chromebook)'); }
  const t0 = Date.now(); await p.goto(URL); await p.waitForFunction(() => window.CASTLE && window.YARDBANK && window.SNOWBANK && window.RIVERBANK);
  const snap = () => p.evaluate(() => CASTLE.snap());
  const tapAt = async (x, y) => { if (size === 390) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); };
  const tapT = async (x, y) => { await until(z => z.camStill || z.overlay || z.demo || z.scene !== 'wing', 3000, 'camera settles').catch(() => {});   /* REV-G-CASTLE-PUZZLE-4 SHOULD 1: tap only when the camera is still */
    const c = await p.evaluate(([x, y]) => CASTLE.toClient(x, y), [x, y]); const v = await p.evaluate(() => { const r = document.getElementById('cv').getBoundingClientRect(); return [r.left, r.right]; }); if (c.x < v[0] || c.x > v[1]) { if (c.x > v[1] && (await snap()).open) { await tapAt(v[1] - 14, (await p.evaluate(([x, y]) => CASTLE.toClient(x, y), [0, 4.5])).y); await until(z => z.camStill && z.hero.x > x - 3, 9000, 'walk to the arrow'); return tapT(x, y); } throw new Error('tap outside the view at ' + x + ',' + y); } if (size === 390) await p.touchscreen.tap(c.x, c.y); else await p.mouse.click(c.x, c.y); };
  const tapSel = async sel => { if (size === 390) await p.tap(sel); else await p.click(sel); };
  const until = async (fn, ms = 12000, what = '') => { const e = Date.now() + ms; while (Date.now() < e) { const s = await snap(); if (fn(s)) return s; await p.waitForTimeout(50); } throw new Error('timeout: ' + what + ' ' + JSON.stringify(await snap()).slice(0, 500)); };
  const shot = async n => { if (SHOTS) await p.screenshot({ path: `${SHOTS}/p5${process.env.CROSS ? 'x' : ''}-${mode}-${size}-${n}.png` }); };
  const useBtn = async () => { if (size === 390) await p.tap('#bUse'); else await p.keyboard.press('Space'); };
  const backBtn = async () => { if (size === 390) await p.tap('#bBack'); else await p.keyboard.press('x'); };
  const sayText = () => p.textContent('#sayText');
  console.log(`\n== proof 5 ${mode} ${size}${process.env.CROSS ? ' (ten-crossing Gate items)' : ''}`);
  await shot('0-title');
  ok(await p.evaluate(() => { const z = document.querySelector('.zbig'); return z && /dash-act-zeidy-1\.webp/.test(z.style.backgroundImage); }), 'title: Zeidy Shlomo (library art) on the card');
  await tapSel('#cGo'); await until(s => s.scene === 'court' && !s.overlay, 3000, 'court');
  const wide = async where => { const m = await p.evaluate(() => { const c = document.getElementById('cv').getBoundingClientRect(); return { x: Math.round(c.left), w: Math.round(c.width), iw: innerWidth }; });
    const need = size === 150 ? 0.55 : 0.9; ok(m.x <= 20 && m.w >= need * m.iw, `${where}: the castle fills the width (x ${m.x}, ${m.w} of ${m.iw} px)`); };
  await wide('courtyard');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 && [...document.querySelectorAll('.shell,.pad,.task,.head')].every(e => e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().right <= innerWidth + 1)), 'nothing wider than the screen');
  const answer = s => p.evaluate(s => { const lb = CASTLE.lib(), lk = CASTLE.lock();
    if (lb) return lb.gs; if (lk) { const j = RIVERBANK.judge(s.item.lv, s.item.i, ''); return +j.right.split('/')[0]; }
    if (s.wing === 'A') return +YARDBANK.judge(s.item.lv, s.item.i, '').right;
    if (s.wing === 'B') return SNOWBANK.judge(s.item.lv, s.item.i, '').right;
    const j = RIVERBANK.judge(s.item.lv, s.item.i, ''); const g = s.gates.find(x => x.key === j.right); return Math.round((g.v - s.line.lo) / s.line.tick);
  }, s);
  const toks = w => p.evaluate(w => CASTLE.toks(w), w);
  const words = new Set();

  async function crankTo(x0, id, want, cy) {
    let cur = (await snap())[id]; if (cur === want) return;
    if (want > cur) { await tapT(x0 + 3.5, cy + 0.5); await until(z => z[id] === cur + 1, 8000, 'first crank'); cur++; }
    else { await tapT(x0 + 4.5, cy + 0.5); await until(z => Math.abs(z.hero.x - (x0 + 4.5)) < 0.05 && Math.abs(z.hero.y - (cy + 0.5)) < 0.05, 8000, 'walk to crank'); }
    const s = await snap();
    if (s.have.gear && want - cur >= 4) {   /* the Crank Gear: hold it and it keeps turning */
      if (size === 390) { await p.dispatchEvent('#bUse', 'pointerdown'); await until(z => z[id] >= want - 1, 8000, 'hold crank'); await p.dispatchEvent('#bUse', 'pointerup'); }
      else { const c = await p.evaluate(([x, y]) => CASTLE.toClient(x, y), [x0 + 3.5, cy + 0.5]); await p.mouse.move(c.x, c.y); await p.mouse.down(); await until(z => z[id] >= want - 1, 8000, 'hold crank'); await p.mouse.up(); }
      cur = (await snap())[id]; res.held = true;
    }
    while (cur < want) { await useBtn(); cur++; await until(z => z[id] === cur, 3000, 'crank'); }
    while (cur > want) { await backBtn(); cur--; await until(z => z[id] === cur, 3000, 'crank back'); }
  }
  async function railTo(s, k, viaPad) {
    if (viaPad) { await tapSel(`#ticks [data-k="${k}"]`); await until(z => z.anchor === k, 9000, 'pad anchor'); }
    else { await tapT(await p.evaluate(k => CASTLE.railX(k), k), 6.5); await until(z => z.anchor === k, 9000, 'anchor'); }
  }
  /* one try; wrong = a real, typical mistake */
  async function attempt(s, wrong) {
    const x0 = s.x0, key = s.item.lv + ':' + s.item.i + ':' + s.tries + ':' + (s.rapidDone || 0), lb = await p.evaluate(() => CASTLE.lib()), lk = await p.evaluate(() => CASTLE.lock());
    if (lb) { words.add(s.item.lv + ':' + s.item.word); res.sortSeen = (res.sortSeen || 0) + 1; res.faces = res.faces || []; if (res.faces.length < 6) res.faces.push(lb.face + ' = ' + s.item.word);
      let sp = lb.gs; if (wrong) sp = lb.shelves.map(o => o.sp).find(x => x !== lb.gs);
      if (!s.hero.bag.length) { await tapT(lb.scroll.x + 0.5, lb.scroll.y + 0.5); await until(u => u.hero.bag.length === 1, 9000, 'pick scroll'); }
      const o = lb.shelves.find(q => q.sp === sp); await tapT(o.x + 0.5, o.y + 0.5);
    } else if (lk) { res.lockSeen = (res.lockSeen || 0) + 1; let n = await answer(s); if (wrong) n = n + 1 <= lk.d ? n + 1 : n - 1;
      await wheelTo(lk, n); const lv = lk.objs[1]; await tapT(lv.x + 0.5, lv.y + 0.5);
    } else if (s.wing === 'A') {
      let n = await answer(s); if (wrong) { const t = Math.floor(n / 10), o = n % 10; n = t !== o && o > 0 ? o * 10 + t : n + 10 <= 99 ? n + 10 : n - 10; }
      await crankTo(x0, 'beams', Math.floor(n / 10), 2); await crankTo(x0, 'stones', n % 10, 6); await tapT(x0 + 11.5, 4.5);
    } else if (s.wing === 'B') {
      words.add(s.item.lv + ':' + s.item.word);
      const right = await toks(await answer(s)); const built = right.slice();
      if (wrong) { const alt = s.tiles.map(t => t.tok).filter(t => right.indexOf(t) < 0); const vi = right.findIndex(t => t.length > 1); built[vi >= 0 ? vi : 0] = alt[0]; }
      for (let n = 0; n < built.length;) {
        let z = await snap(); if (z.planks[n] === built[n]) { n++; continue; }
        const take = z.have.satchel && n + 1 < built.length && z.planks[n + 1] === null ? 2 : 1, got = [];
        for (let q = 0; q < take; q++) { z = await snap(); const t = z.tiles.find(u => u.tok === built[n + q] && u.state === 'floor'); await tapT(t.x + 0.5, t.y + 0.5); await until(u => u.hero.bag.length === got.length + 1, 9000, 'pick ' + built[n + q]); got.push(t.tok); }
        if (take === 2) res.satchelUsed = true;
        for (let q = 0; q < take; q++) { const before = await snap(); await tapT(x0 + 10.5, 4.5); await until(u => u.planks[n] === built[n] || u.open || u.tries > before.tries || u.hero.bag.length < before.hero.bag.length, 9000, 'place'); n++; }
      }
    } else {
      let k = await answer(s); if (wrong) k = k + 1 <= s.railN ? k + 1 : k - 1;
      await railTo(s, k, size === 390);
      if (size === 390) await tapSel('#rPull'); else await tapT(x0 + 11.5, 2.5);
    }
    return until(z => z.open || z.tries > s.tries || z.demo || z.guide || (z.item && (z.item.lv + ':' + z.item.i + ':' + z.tries + ':' + (z.rapidDone || 0)) !== key), 12000, 'verdict');
  }
  async function wheelTo(lk, n) { let cur = (await p.evaluate(() => CASTLE.lock())).n; const w = lk.objs[0];
    if (cur < n) { await tapT(w.x + 0.5, w.y + 0.5); await p.waitForFunction(c => CASTLE.lock().n === c + 1, cur, { timeout: 9000 }); cur++; }
    while (cur < n) { await useBtn(); cur++; await p.waitForFunction(c => CASTLE.lock().n === c, cur, { timeout: 3000 }); }
    while (cur > n) { await backBtn(); cur--; await p.waitForFunction(c => CASTLE.lock().n === c, cur, { timeout: 3000 }); } }
  /* follow the guided steps, with one wrong step on purpose to see the correction */
  async function guided(s) {
    await shot(s.wing + '-5-guided');
    ok(await p.evaluate(() => document.getElementById('guide').className.indexOf('on') >= 0), `${s.wing}: the guided step list shows`); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 && [...document.querySelectorAll('.shell,.pad,.task,.head')].every(e => e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().right <= innerWidth + 1)), `${s.wing}: nothing wider than the screen during the guided steps`);
    const x0 = s.x0, lb = await p.evaluate(() => CASTLE.lib()), lk = await p.evaluate(() => CASTLE.lock());
    if (lb) { await until(z => z.guide && z.guide.i >= 2, 9000, 'auto steps'); const L = await p.evaluate(() => CASTLE.lib()); ok(L.face === s.item.word, 'library guided: the whole word shows (' + L.face + ')');
      if (!(await snap()).hero.bag.length) { await tapT(L.scroll.x + 0.5, L.scroll.y + 0.5); await until(u => u.hero.bag.length === 1, 9000, 'pick scroll'); }
      if (!res.sWrongDone) { res.sWrongDone = true; const o = L.shelves.find(q => q.sp !== L.gs); await tapT(o.x + 0.5, o.y + 0.5); await p.waitForFunction(() => /^Not the /.test(document.getElementById('sayText').textContent), null, { timeout: 9000 }).catch(() => {}); const z = await snap();
        ok(z.hero.bag.length === 1 && z.guide && /^Not the .+ shelf/.test(await sayText()), 'library guided: a wrong shelf keeps the scroll in his hands and says why: ' + (await sayText()).slice(0, 100)); }
      const o = L.shelves.find(q => q.sp === L.gs); await tapT(o.x + 0.5, o.y + 0.5); }
    else if (lk) { await until(z => z.guide && z.guide.i >= 2, 9000, 'auto steps'); const n = await answer(s), L = await p.evaluate(() => CASTLE.lock());
      if (n + 1 <= L.d && !res.lWrongDone) { res.lWrongDone = true; await wheelTo(L, n + 1); await p.waitForTimeout(200); ok(/Too much|Make it/.test(await sayText()), 'lock guided: one part too many gets an instant correction: ' + (await sayText()).slice(0, 80)); }
      await wheelTo(L, n); const cnt = await p.evaluate(() => CASTLE.snap().guide); ok(cnt && cnt.i === 3, 'lock guided: the fill step ticks off at ' + n + ' of ' + L.d); await tapT(L.objs[1].x + 0.5, L.objs[1].y + 0.5); }
    else if (s.wing === 'A') { const n = await answer(s), B = Math.floor(n / 10), O = n % 10;
      if (s.item.lv === 'A2' || s.item.lv === 'K2') { await crankTo(x0, 'beams', B + 1, 2); await p.waitForTimeout(200); { const st = await sayText(), g = await p.textContent('#guide'); ok(/Take one back/.test(st), 'A guided: one beam too many gets an instant correction: ' + st + ' || ' + g.slice(0, 120)); } }
      await crankTo(x0, 'beams', B, 2); await crankTo(x0, 'stones', O, 6); await tapT(x0 + 11.5, 4.5); }
    else if (s.wing === 'B') { await until(z => z.guide && z.guide.i >= 1, 6000, 'auto step');
      const right = await toks(await answer(s)); const z0 = await snap(); const alt = z0.tiles.map(t => t.tok).filter(t => right.indexOf(t) < 0);
      for (let n = 0; n < right.length; n++) { const z = await snap();
        if (n === right.findIndex(t => t.length > 1) && alt.length && !res.bWrongDone) { res.bWrongDone = true; const t = z.tiles.find(u => u.tok === alt[0] && u.state === 'floor'); await tapT(t.x + 0.5, t.y + 0.5); await until(u => u.hero.bag.length === 1, 9000, 'pick wrong');
          await tapT(x0 + 10.5, 4.5); const w = await until(u => u.hero.bag.length === 0, 9000, 'bounce'); ok(w.planks[n] === null && /^Not .+ in |is not/.test(await sayText()), 'B guided: a wrong block bounces back with a correction: ' + (await sayText()).slice(0, 90)); }
        const z2 = await snap(); const t = z2.tiles.find(u => u.tok === right[n] && u.state === 'floor'); await tapT(t.x + 0.5, t.y + 0.5); await until(u => u.hero.bag.length === 1, 9000, 'pick');
        await tapT(x0 + 10.5, 4.5); await until(u => u.planks[n] === right[n] || u.open || !u.guide, 9000, 'place guided'); } }
    else { const k = await answer(s), z = await snap(), k0 = z.from ? Math.round((z.from.v - z.line.lo) / z.line.tick) : Math.round((Math.max(z.line.lo, 0) - z.line.lo) / z.line.tick), d = k >= k0 ? 1 : -1;
      await tapSel(`#ticks [data-k="${k0}"]`); await until(u => u.heroK === k0, 9000, 'to start'); await tapSel('#rTitle').catch(() => {});
      if (z.anchor !== null) await backBtn();
      const over = k + d >= 0 && k + d <= z.railN;
      for (let c = k0; c !== k; c += d) { await tapSel(d > 0 ? '#rNext' : '#rPrev'); await until(u => u.heroK === c + d, 9000, 'step'); }
      if (over) { await tapSel(d > 0 ? '#rNext' : '#rPrev'); await until(u => u.heroK === k + d, 9000, 'overshoot'); await p.waitForTimeout(150); { const st = await sayText(); ok(/Past it/.test(st), 'C guided: one step too far gets an instant correction: ' + st.slice(0, 80)); }; await tapSel(d > 0 ? '#rPrev' : '#rNext'); await until(u => u.heroK === k, 9000, 'back'); }
      const cnt = await p.evaluate(() => [...document.querySelectorAll('#ticks .c')].filter(e => e.textContent).length); ok(cnt === Math.abs(k - k0), `C guided: the rail pad counts the ${Math.abs(k - k0)} steps with him (${cnt})`);
      await tapSel('#rDrop'); await until(u => u.anchor === k, 9000, 'drop'); await tapSel('#rPull'); }
    const after = await until(z => !z.guide || z.open, 15000, 'guided done');
    ok(true, `${s.wing}: guided steps finished, the machine works`);
    return after;
  }

  const res = { mode, size, wings: {} };
  for (const W of ['A', 'B', 'C']) {
    const w0 = Date.now(), col = { A: 3, B: 7, C: 11 }[W]; await p.evaluate(() => CASTLE.perf(true));
    await tapT(col + 0.5, 0.5); await until(s => s.scene === 'wing' && s.wing === W, 9000, 'enter ' + W);
    let s = await until(s => s.demo, 3000, 'demo starts'); ok(s.room === 0, W + ': Zeidy shows a worked example first');
    if (W === 'A') await shot('A-1-dark-demo'); await wide(W + ' wing');
    if (mode === 'fluent') { await p.waitForTimeout(1000); await useBtn(); }
    s = await until(s => !s.demo, 40000, 'demo ends');
    const missN = {}; let loops = 0, sawTwinDemo = false;
    while (true) {
      s = await snap();
      if (s.demo) { if (s.room === 3) sawTwinDemo = true; await until(z => !z.demo, 40000, 'help demo'); continue; }
      if (s.guide) { await guided(s); continue; }
      if (s.kind === 'crest') {
        await tapT(s.x0 + 7.5, 4.5); await until(z => z.overlay, 9000, 'summary');
        const txt = (await p.textContent('#card')).replace(/\s+/g, ' ').trim(); res.wings[W] = { secs: Math.round((Date.now() - w0) / 1000), log: s.log, summary: txt };
        await shot(W + '-9-summary'); await tapSel('#cBack'); await until(z => z.scene === 'court' && !z.overlay, 3000, 'court'); await p.waitForTimeout(700); await shot(W + '-10-court');
        break;
      }
      if (s.kind === 'rapid' && !res['mode' + W]) { res['mode' + W] = s.mode; console.log('  ' + W + ' Chazara Hall mode: ' + s.mode); if (s.mode !== 'base') await shot(W + '-8-revisit'); }
      if (s.item && !s.open && !s.demo && s.camStill && !s.busy && (s.kind === 'sort' || s.kind === 'lock') && !res['shot' + s.kind + s.room]) { res['shot' + s.kind + s.room] = 1; await shot(W + '-6-' + s.kind + s.room); }
      if (s.open) { if (s.room === 2 && W === 'A') { await p.waitForTimeout(800); await shot('A-4-lit'); } await tapT(s.x0 + 14.5, 4.5); await until(z => z.room > s.room, 12000, 'next room'); await until(z => z.camStill || z.demo, 3000, 'camera'); continue; }
      if (!s.item || s.busy || !s.camStill) { await p.waitForTimeout(80); continue; }
      const plan = mode === 'struggle' ? ((W === 'A' ? { 1: 2, 2: 1, 3: 2 } : { 1: 2, 3: 2, 4: 1 })[s.room] || 0) : 0, wrong = (missN[s.room] || 0) < plan; if (wrong) missN[s.room] = (missN[s.room] || 0) + 1;
      if (wrong && s.tries === 0 && s.room === 1) await shot(W + '-2-puzzle');
      if (++loops > 40) throw new Error('too many tries');
      const after = await attempt(s, wrong);
      if (wrong) { ok(!after.open && !(after.log.length > s.log.length && after.log[after.log.length - 1].first), `${W} room ${s.room}: a wrong answer does not open the way or earn a key`); if (s.room === 1 && after.tries === 1) await shot(W + '-3-miss'); }
    }
    const L = res.wings[W].log, own = L.filter(x => !x.guided), firsts = own.filter(x => x.first).length;
    if (W === 'A' && process.env.CROSS) { const nx = await p.evaluate(L => L.filter(x => { const d = YARDBANK.item(x.lv, x.i).d; return x.lv === 'A1' && d[1] === 1 && d[0] % 10 === 9; }).length, L);
      ok(nx === L.length && nx >= 9, `A: all ${L.length} Gate items were ten-crossing (19+1 ... 99+1): ${nx}`); }
    const cr = (await snap()).crests[W];
    if (mode === 'fluent') { ok(firsts === own.length && own.length === { A: 9, B: 13, C: 11 }[W] && !L.some(x => x.guided), `${W}: fluent ${firsts}/${own.length} first try`); ok(res['mode' + W] === 'base', `${W}: fluent: the Chazara Hall stays the wing's first machine`); ok(cr === 3, `${W}: 3 stars`); }
    else { ok(L.filter(x => x.guided).length === 2 && L.filter(x => x.guided).every(x => !x.first), `${W}: two guided items, both logged as helped, never mastered`);
      ok(L.filter(x => x.tries > 1).every(x => !x.first), `${W}: a miss never counts as first try`); ok(sawTwinDemo, `${W}: the second time, Zeidy first works a different item`); ok(cr === 2, `${W}: 2 stars (guided help)`); if (W !== 'A') ok(res['mode' + W] === { B: 'sort', C: 'lock' }[W], `${W}: struggled most in the new rooms, so the Chazara Hall revisits them (${res['mode' + W]})`); }
    const h = (await snap()).have; ok(h[{ A: 'gear', B: 'satchel', C: 'sled' }[W]], `${W}: earned its equipment (${JSON.stringify(h)})`);
    ok((await snap()).done[W], `${W}: the courtyard changed (${DEF[W]})`);
    if (W === 'A') { await tapT(7.5, 8.5); await p.waitForTimeout(300); ok(/First fix/.test(await sayText()), 'Great Hall before all three wings: says what is still to do: ' + await sayText()); }
    console.log(`  ${W}: ${res.wings[W].secs}s · ${res.wings[W].summary.slice(0, 170)}`);
    { const f = await p.evaluate(() => CASTLE.perf()); res.perf = res.perf || {}; res.perf[W] = f; console.log(`  ${W} frames: ${f.n}, ${f.fps.toFixed(1)} fps, avg ${f.avgMs.toFixed(1)} ms, p95 ${f.p95Ms.toFixed(1)} ms, max ${f.maxMs.toFixed(0)} ms`); }
  }
  if (mode === 'fluent') { ok((await snap()).have.boots, 'Swift Boots earned (3 first tries in a row)'); if (!process.env.CROSS) ok(res.held, 'Crank Gear used: holding kept the crank turning');   /* a crossing item needs one beam turn: no hold */ ok(res.satchelUsed, 'Satchel used: carried two blocks at once'); }
  ok(res.sortSeen >= 6 && res.lockSeen >= 4, `new rooms played: ${res.sortSeen} library scrolls, ${res.lockSeen} water locks; faces ${(res.faces || []).join(', ')}`);
  ok(words.size >= 9, `Rune Bridge words seen this run: ${words.size} (${[...words].join(' ')})`);
  /* the Great Hall: over the new bridge, through the raised gate */
  await tapT(7.5, 8.5); await until(z => z.overlay && z.hall, 12000, 'great hall'); const hallTxt = await p.textContent('#card'); ok(/fixed the castle/.test(hallTxt), 'the Great Hall opens: you fixed the castle'); await shot('11-hall');
  await tapSel('#cEnd'); await until(z => !z.overlay, 3000);
  /* replay: the bank pools deal fresh items (061) */
  { await tapT(7.5, 0.5); await until(z => z.scene === 'wing' && z.wing === 'B' && z.demo, 9000, 'B again'); const d = await snap(); await useBtn(); const z = await until(q => !q.demo && q.item, 9000, 'B again item');
    ok(!words.has(d.item.lv + ':' + d.item.word) && !words.has(z.item.lv + ':' + z.item.word), `B again: fresh words (${d.item.word}, ${z.item.word}) not seen in the first run`);
    await tapSel('#bPause'); await tapSel('#cOut'); await until(q => q.scene === 'court' && !q.overlay, 5000, 'court'); }
  /* sound: one button, said state, nothing breaks */
  { await tapSel('#bSound'); const a = await p.evaluate(() => [CASTLE.sound(), document.getElementById('bSound').textContent]); await tapSel('#bSound'); const b = await p.evaluate(() => [CASTLE.sound(), document.getElementById('bSound').textContent]);
    ok(!a[0].on && a[1] === 'Sound off' && b[0].on && b[1] === 'Sound on' && b[0].music, 'Sound button: off and on again, music started after the first tap: ' + JSON.stringify(b[0])); }
  /* pause and idle */
  await tapT(3.5, 0.5); await until(s => s.scene === 'wing' && s.demo, 9000, 'reenter'); await useBtn(); await until(s => !s.demo, 9000);
  const a = await snap(); await tapSel('#bPause'); await p.waitForTimeout(2500); const b2 = await snap();
  ok(b2.paused && b2.keys === a.keys && b2.log.length === a.log.length && b2.hero.x === a.hero.x, 'pause: nothing moves or counts');
  await tapSel('#cRes'); await until(z => !z.overlay, 3000, 'resume');
  /* MUST A: ones stop at 9. 7 beams, then 15 turns of the ones crank (the 2nd one tapped 20 px off the crank's middle) */
  { let z = await until(q => q.item && !q.busy && q.camStill, 9000, 'gate item'); const x0 = z.x0, want = await answer(z);
    if (process.env.CROSS) { ok(z.stones === 9, 'a crossing item starts with 9 stones (' + z.item.d.join('+') + ')'); await tapT(x0 + 3.5, 6.5); await p.waitForTimeout(1500); z = await snap();
      ok(z.stones === 9 && /10 stones make 1 beam/.test(await sayText()), 'one more stone on 9 stays 9 and says: ' + await sayText());
      if (VOICE) ok((await spoken()).some(t => /10 stones make 1 beam/.test(t)), 'the trade is said aloud'); }
    else {
    await crankTo(x0, 'beams', 7, 2); await tapT(x0 + 3.5, 6.5); await until(q => q.stones === 1, 8000, 'ones 1');
    const c = await p.evaluate(([x, y]) => CASTLE.toClient(x, y), [x0 + 3.5, 6.5]); if (size === 390) await p.touchscreen.tap(c.x + 20, c.y + 12); else await p.mouse.click(c.x + 20, c.y + 12);
    z = await until(q => q.stones === 2, 6000, 'off-centre tap turns the crank'); ok(true, 'a tap 23 px off the ones crank still turns it (tile ' + Math.round(z.tilePx) + ' px)');
    for (let k = 0; k < 13; k++) { await useBtn(); await p.waitForTimeout(60); }
    z = await snap(); ok(z.stones === 9 && z.beams === 7, `ones stop at 9: 7 beams + 15 turns leaves ${z.beams} beams, ${z.stones} stones`);
    ok(/10 stones make 1 beam/.test(await sayText()), 'a 10th stone says: ' + await sayText());
    const n0 = z.log.length, k0 = z.keys; await tapT(x0 + 11.5, 4.5); await p.waitForTimeout(1500); z = await snap();
    if (want !== 79) ok(!z.open && z.keys === k0 && !(z.log.length > n0 && z.log[z.log.length - 1].first), `7 beams + 15 stones (it stays 79) is not accepted for ${want}: no key, door shut`);
    else ok(true, 'item happened to be 79: judged by the bank');
    if (VOICE) { const sp = await spoken(); ok(sp.some(t => /10 stones make 1 beam/.test(t)), 'the 10th-stone line is said aloud'); } } }
  if (mode === 'struggle') { const c = await snap(); await p.waitForTimeout(27000); const d = await snap();
    ok(d.keys === c.keys && d.log.length === c.log.length && d.beams === c.beams && !d.open, 'idle 27 s: no progress, no credit'); ok(/Take your time/.test(await sayText()), 'idle: a calm reminder'); }
  /* said aloud (struggle runs, stand-in voice): the task, the worked example, a miss line, the spelling word */
  if (VOICE) { const sp = await spoken(); ok(sp.some(t => /^(Load the lift with \d+|The lift has \d+\. Put \d+ more)\.$/.test(t)), 'the Gate task is said aloud'); ok(sp.some(t => /^Watch me\./.test(t)), 'Zeidy\'s worked example is said aloud');
    ok(sp.some(t => /^Not yet\./.test(t)), 'a miss line is said aloud: ' + (sp.find(t => /^Not yet\./.test(t)) || ''));
    ok([...words].some(w => sp.indexOf(w.split(':')[1]) >= 0), 'the spelling word is said aloud');
    ok(!sp.some(t => /\d\/\d/.test(t)), 'no raw fraction goes to the voice' + (sp.find(t => /\d\/\d/.test(t)) || ''));
    ok(sp.some(t => /(fourth|eighth|third|half|halves|sixth|fifth|tenth)/.test(t)), 'fractions are said in words: ' + (sp.find(t => /(fourths|eighths|thirds|halves|sixths|fifths|tenths)/.test(t)) || ''));
    ok(sp.some(t => /^Walk the rail and drop the anchor|^The lamp is at/.test(t)) && sp.some(t => /The 10 crank adds a beam|crank adds/.test(t)), 'the line under the task is said');
    const long = sp.filter(t => !/^(Not yet|Sound|Say it|Here|Set the anchor at)/.test(t) && t.split(/(?<=[.!?])\s+/).some(x => x.split(/\s+/).length > 10 && !/ plus | minus /.test(x))); ok(long.length === 0, 'no own line has a sentence over 10 words ' + long.slice(0, 3).join(' | ')); }
  /* touch targets and the phone view */
  const sz = await p.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent && b.getBoundingClientRect().width).map(b => { const r = b.getBoundingClientRect(); return [b.id || b.className || b.textContent.trim(), Math.round(r.width), Math.round(r.height)]; }));
  const small = sz.filter(x => x[1] < 44 || x[2] < 44); ok(small.length === 0, `every button at least 44x44 (${sz.length} seen) ` + JSON.stringify(small));
  const vw = await p.evaluate(() => { const c = document.getElementById('cv').getBoundingClientRect(), pad = document.querySelector('.pad').getBoundingClientRect(); return { cw: Math.round(c.width), ch: Math.round(c.height), padBottom: Math.round(pad.bottom), ih: innerHeight }; });
  const tp = (await snap()).tilePx; console.log('  view: canvas ' + vw.cw + 'x' + vw.ch + ', tile ' + Math.round(tp) + ' px, controls end at ' + vw.padBottom + ' of ' + vw.ih);
  if (size === 390) ok(vw.ch >= 270 && tp >= 30, `phone: the castle view is ${vw.cw}x${vw.ch}, tiles ${Math.round(tp)} px (was 378x229, 25 px)`);
  ok(await p.evaluate(() => localStorage.length) === 0, 'nothing saved in localStorage');
  ok(errs.length === 0, 'no page errors ' + errs.join(' | ')); ok(badReq.length === 0, 'every file loaded (Zeidy art included) ' + badReq.join(' | '));
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 && [...document.querySelectorAll('.shell,.pad,.task,.head')].every(e => e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().right <= innerWidth + 1)), 'nothing wider than the screen at the end');
  console.log(`  total ${Math.round((Date.now() - t0) / 1000)}s, keys ${(await snap()).keys}`);
  await b.close();
}
const DEF = { A: 'Great Hall gate raised', B: 'stone bridge over the channel', C: 'water back in the fountain' };
(async () => {
  for (const m of MODE === 'all' ? ['fluent', 'struggle'] : [MODE]) for (const z of SIZE === 'all' ? [1366, 390, 150] : [+SIZE]) {
    try { await run(m, z); } catch (e) { fails++; console.log('  FAIL ' + e.message); }
  }
  console.log('\nFAILS ' + fails); process.exit(fails ? 1 : 0);
})();
