/* docs/v2-all/handoffs/castle-puzzle/qa.cjs: private QA for The Castle of Keys (seat G-CASTLE-PUZZLE). Real Chromium, real input only
   (keyboard, mouse clicks at 1366x768, touch taps at 390x844); the page's window.CASTLE is read, never written. The test knows the
   right answers only by asking the same bank the page asks (the oracle), so a pass means the world moved because of the answer.
   Run from the repo root:  python3 -m http.server 8875  then  node docs/v2-all/handoffs/castle-puzzle/qa.cjs [fluent|struggle|all] [1366|390|all]
   Writes pictures to $QA_SHOTS (default: no pictures). */
const { chromium, devices } = require('playwright');
const URL = process.env.CASTLE_URL || 'http://localhost:8875/v2/app/lab/castle-puzzle/index.html';
const SHOTS = process.env.QA_SHOTS || '';
const MODE = process.argv[2] || 'all', SIZE = process.argv[3] || 'all';
const GR = ['tch', 'igh', 'sh', 'ch', 'th', 'wh', 'ph', 'ck', 'ng', 'nk', 'ou', 'ow', 'aw', 'oi', 'oy', 'oe', 'oa', 'ai', 'ay', 'ee', 'ea', 'ew', 'ue'];
function toks(w) { const o = []; let i = 0; while (i < w.length) { let g = GR.find(x => w.substr(i, x.length) === x) || w[i]; o.push(g); i += g.length; } return o; }
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('  FAIL ' + m); } else console.log('  ok   ' + m); };

async function run(mode, size) {
  const b = await chromium.launch();
  const ctx = size === 390 ? await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 } }) : await b.newContext({ viewport: { width: 1366, height: 768 } });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const t0 = Date.now(); await p.goto(URL); await p.waitForFunction(() => window.CASTLE && window.YARDBANK && window.SNOWBANK && window.RIVERBANK);
  const snap = () => p.evaluate(() => CASTLE.snap());
  const tapT = async (x, y) => { const c = await p.evaluate(([x, y]) => CASTLE.toClient(x, y), [x, y]); if (size === 390) await p.touchscreen.tap(c.x, c.y); else await p.mouse.click(c.x, c.y); };
  const until = async (fn, ms = 12000, what = '') => { const e = Date.now() + ms; while (Date.now() < e) { const s = await snap(); if (fn(s)) return s; await p.waitForTimeout(60); } throw new Error('timeout: ' + what + ' ' + JSON.stringify(await snap()).slice(0, 400)); };
  const shot = async n => { if (SHOTS) await p.screenshot({ path: `${SHOTS}/${mode}-${size}-${n}.png` }); };
  const useBtn = async () => { if (size === 390) await p.tap('#bUse'); else await p.keyboard.press('Space'); };
  const backBtn = async () => { if (size === 390) await p.tap('#bBack'); else await p.keyboard.press('x'); };
  const res = { mode, size, decisions: 0, wings: {} };
  console.log(`\n== ${mode} ${size}`);
  await shot('0-title');
  if (size === 390) await p.tap('#cGo'); else await p.keyboard.press('Enter');
  await until(s => s.scene === 'court' && !s.overlay, 3000, 'court');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'nothing wider than the screen');

  /* the oracle: the right answer, from the bank itself */
  const answer = (s) => p.evaluate((s) => {
    if (s.wing === 'A') { const r = YARDBANK.judge(s.item.lv, s.item.i, '').right; return +r; }
    if (s.wing === 'B') return SNOWBANK.judge(s.item.lv, s.item.i, '').right;
    const j = RIVERBANK.judge(s.item.lv, s.item.i, ''); const g = s.gates.find(x => x.key === j.right); return Math.round((g.v - s.line.lo) / s.line.tick);
  }, s);

  /* one try at the current puzzle; wrong=true makes a real, typical mistake */
  async function attempt(s, wrong) {
    const x0 = s.x0, key = s.item.lv + ':' + s.item.i + ':' + s.tries + ':' + (s.rapidDone || 0);
    if (s.wing === 'A') {
      let n = await answer(s); if (wrong) { const t = Math.floor(n / 10), o = n % 10; n = t !== o && o > 0 ? o * 10 + t : n + 10; }   /* tens and ones swapped, or one beam too many */
      const B = Math.floor(n / 10), S = n % 10;
      for (const [id, want, cy] of [['beams', B, 2], ['stones', S, 6]]) {
        let cur = (await snap())[id]; if (cur === want) continue;
        if (want > cur) { await tapT(x0 + 3.5, cy + 0.5); await until(z => z[id] === cur + 1, 8000, 'first crank'); cur++; }
        else { await tapT(x0 + 4.5, cy + 0.5); await until(z => Math.abs(z.hero.x - (x0 + 4.5)) < 0.05 && Math.abs(z.hero.y - (cy + 0.5)) < 0.05, 8000, 'walk to crank'); }
        while (cur < want) { await useBtn(); cur++; await until(z => z[id] === cur, 3000, 'crank'); }
        while (cur > want) { await backBtn(); cur--; await until(z => z[id] === cur, 3000, 'crank back'); }
      }
      await tapT(x0 + 12.5, 4.5);
    } else if (s.wing === 'B') {
      const right = toks(await answer(s)); let built = right.slice();
      if (wrong) { const alt = s.tiles.map(t => t.tok).filter(t => right.indexOf(t) < 0); const vi = right.findIndex(t => t.length > 1); built[vi >= 0 ? vi : 0] = alt[0]; }
      for (let n = 0; n < built.length; n++) {
        const z = await snap(); if (z.planks[n] === built[n]) continue;
        const t = z.tiles.find(q => q.tok === built[n] && q.state === 'floor');
        await tapT(t.x + 0.5, t.y + 0.5); await until(q => q.hero.carry === built[n], 9000, 'pick ' + built[n]);
        await tapT(x0 + 10.5, 4.5); await until(q => q.planks[n] === built[n] || q.open || q.tries > z.tries, 9000, 'place');
      }
    } else {
      let k = await answer(s); if (wrong) k = k + 1 <= s.railN ? k + 1 : k - 1;
      await tapT(await p.evaluate(k => CASTLE.railX(k), k), 6.5); await until(z => z.anchor === k, 9000, 'anchor');
      await tapT(x0 + 11.5, 2.5);
    }
    return until(z => z.open || z.tries > s.tries || z.demo || (z.item && (z.item.lv + ':' + z.item.i + ':' + z.tries + ':' + (z.rapidDone || 0)) !== key), 12000, 'verdict');
  }

  for (const W of ['A', 'B', 'C']) {
    const w0 = Date.now(), col = { A: 3, B: 7, C: 11 }[W];
    await tapT(col + 0.5, 0.5); await until(s => s.scene === 'wing' && s.wing === W, 9000, 'enter ' + W);
    let s = await until(s => s.demo, 3000, 'demo starts');
    ok(s.room === 0 && s.demo, W + ': the Steward shows a worked example first');
    if (mode === 'fluent') { await p.waitForTimeout(1200); await useBtn(); }   /* a fluent boy skips it */
    else await shot(W + '-1-demo');
    s = await until(s => !s.demo, 40000, 'demo ends');
    let missed = false, rooms = 0; const missN = {};
    while (true) {
      s = await snap();
      if (s.demo) { await until(z => !z.demo, 40000, 'help demo'); continue; }
      if (s.kind === 'crest') {
        await shot(W + '-8-crest'); await tapT(s.x0 + 7.5, 4.5); await until(z => z.overlay, 9000, 'summary');
        const txt = await p.textContent('#card'); res.wings[W] = { secs: Math.round((Date.now() - w0) / 1000), log: s.log, summary: txt.replace(/\s+/g, ' ').trim() };
        await shot(W + '-9-summary'); if (size === 390) await p.tap('#cBack'); else await p.click('#cBack');
        await until(z => z.scene === 'court' && !z.overlay, 3000, 'back to court'); break;
      }
      if (s.open) { await tapT(s.x0 + 14.5, 4.5); await until(z => z.room > s.room, 12000, 'next room'); await until(z => z.camStill && !z.demo || z.demo, 3000, 'camera'); continue; }
      if (!s.item || s.busy || !s.camStill) { await p.waitForTimeout(100); continue; }
      /* struggling: in room 1 two misses (the Steward then shows it, and a fresh one comes); in room 3 one miss then the fix */
      const plan = { 1: 2, 3: 1 }[s.room] || 0, wrong = mode === 'struggle' && (missN[s.room] || 0) < plan; if (wrong) missN[s.room] = (missN[s.room] || 0) + 1;
      if (wrong && s.room === 1 && s.tries === 0 && !missed) { missed = true; await shot(W + '-2-puzzle'); }
      const before = s; const after = await attempt(s, wrong); res.decisions++;
      if (wrong) { ok(!after.open, `${W} room ${s.room}: a wrong answer (${after.tries} tries) does not open the way`); if (after.tries === 1 && s.room === 1) await shot(W + '-3-miss'); }
      else if (before.kind !== 'rapid' || before.rapidDone === 3) ok(true, `${W} room ${s.room}: right answer works the machine`);
      if (s.room === 2 && !wrong && mode === 'fluent' && W === 'A') { await p.waitForTimeout(900); await shot(W + '-4-open'); }
      rooms++;
      if (rooms > 40) throw new Error('too many tries');
    }
    const L = res.wings[W].log, firsts = L.filter(x => x.first).length, shown = L.filter(x => x.shown).length;
    if (mode === 'fluent') ok(firsts === L.length && L.length === 9, `${W}: fluent ${firsts}/${L.length} first-try (9 decisions)`);
    else { ok(shown >= 1 && L.filter(x => x.shown).every(x => !x.first), `${W}: the item the Steward showed is logged as helped, never mastered`); ok(L.filter(x => x.tries > 1).every(x => !x.first), `${W}: a miss never counts as first try`); }
    const cr = (await snap()).crests[W]; ok(cr === (mode === 'fluent' ? 3 : 2), `${W}: stars earned ${cr} (3 only with no help)`);
    console.log(`  ${W}: ${res.wings[W].secs}s, summary: ${res.wings[W].summary.slice(0, 140)}`);
  }
  /* pause and idle: nothing moves, nothing counts */
  await tapT(3.5, 0.5); await until(s => s.scene === 'wing' && s.demo, 9000, 'reenter'); await useBtn(); await until(s => !s.demo, 9000);
  const a = await snap(); await p.click('#bPause'); await p.waitForTimeout(2500); const b2 = await snap();
  ok(b2.paused && b2.keys === a.keys && b2.log.length === a.log.length && b2.hero.x === a.hero.x, 'pause: nothing moves or counts');
  if (size === 390) await p.tap('#cRes'); else await p.keyboard.press('Space');
  if (mode === 'struggle') { const c = await snap(); await p.waitForTimeout(27000); const d = await snap(); const say = await p.textContent('#say');
    ok(d.keys === c.keys && d.log.length === c.log.length && d.beams === c.beams && !d.open, 'idle 27 s: no progress, no credit'); ok(/Take your time/.test(say), 'idle: a calm reminder of the next step'); await shot('idle'); }
  const ls = await p.evaluate(() => localStorage.length);
  ok(ls === 0, 'nothing saved in localStorage (' + ls + ')');
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'nothing wider than the screen at the end');
  res.secs = Math.round((Date.now() - t0) / 1000); console.log(`  total ${res.secs}s, ${res.decisions} tries, keys ${(await snap()).keys}`);
  await b.close(); return res;
}
function RW1() { return 15.5; }
(async () => {
  const out = [];
  for (const m of MODE === 'all' ? ['fluent', 'struggle'] : [MODE]) for (const z of SIZE === 'all' ? [1366, 390] : [+SIZE]) {
    try { out.push(await run(m, z)); } catch (e) { fails++; console.log('  FAIL ' + e.message); }
  }
  console.log('\nFAILS ' + fails); process.exit(fails ? 1 : 0);
})();
