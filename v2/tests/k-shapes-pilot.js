/* 2.0 TEST: Shape Train Town, the K1-SHAPE-OVERHAUL private pilot (v2/app/k-shapes/pilot/). Builds v2/, plays the whole game with ?fast=1
   as a made-up boy: 1366x768 by mouse drags and keys, 390x844 by taps (tap a piece, then its place). Checks, for every mission:
   a demo, a guided try and then his own items, in that order; the guided try and the demo are never scored; two misses on an own item:
   the hand shows it, it is NOT counted, and a fresh item of that same shape comes later; a boy who does nothing gets the ask again and
   nothing is counted; "hear it again" says the task, never the praise; the right piece is not in the same place 3 times running; the
   peg board judges the shape he makes (3 corners is not a square); counting touches each piece once; stars and the end card; no page errors.
   Run alone: node v2/tests/k-shapes-pilot.js. KSP_SHOTS=<dir> saves pictures. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = (m) => out.fails.push('K shapes pilot: ' + m);
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2ksp-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  for (const f of ['k-shapes/pilot/index.html', 'k-shapes/pilot/pilot.js', 'k-shapes/pilot/pilot.css', 'k-shapes/worlds/traintown.jpg', 'k-shapes/art/mendy-talk.png', 'sounds/game-sfx-couple.mp3'])
    if (!fs.existsSync(path.join(dist, f))) { bad(f + ' is not in the built site'); return out; }
  const SHOTS = process.env.KSP_SHOTS;
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const touch = w < 600, L = w + (touch ? ' touch' : ' mouse+keys');
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: touch }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    await pg.route('**/*', (r) => { const u = new URL(r.request().url()); if (u.host !== 'v2.test') return r.abort();
      const f = path.join(dist, decodeURIComponent(u.pathname.slice(1)), u.pathname.endsWith('/') ? 'index.html' : '');
      if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); });
    const S = () => pg.evaluate(() => { const W = window.__pilot; return { phase: W.phase, mission: W.mission, items: W.items, said: W.said, done: W.done, stars: W.stars, reminders: W.reminders || 0, result: W.result, misses: W.misses }; });
    const P = () => pg.evaluate(() => window.__pilot.pts ? window.__pilot.pts() : {});
    const tap = async (pt) => { if (touch) await pg.touchscreen.tap(pt.x, pt.y); else await pg.mouse.click(pt.x, pt.y); };
    const drag = async (a, b) => { if (touch) { await tap(a); await pg.waitForTimeout(60); await tap(b); return; }
      await pg.mouse.move(a.x, a.y); await pg.mouse.down(); await pg.mouse.move(a.x + 14, a.y - 14, { steps: 3 }); await pg.mouse.move(b.x, b.y, { steps: 8 }); await pg.mouse.up(); };
    const until = (fn, arg, ms = 8000) => pg.waitForFunction(fn, arg, { timeout: ms });
    const itemN = async () => (await S()).items.length;
    const waitItem = async (n) => until((n) => window.__pilot.items.length > n && window.__pilot.pts, n).catch(() => bad(L + ': no item ' + (n + 1) + ' (' + JSON.stringify((window.__pilot || {}).phase) + ')'));
    try {
      await pg.goto('http://v2.test/k-shapes/pilot/?fast=1');
      await until(() => window.__pilot && window.__pilot.ready, null, 15000);
      const words0 = await pg.evaluate(() => document.body.innerText.split(/\s+/).filter(Boolean).length);
      if (words0 > 6) bad(L + ': the first screen has ' + words0 + ' words for a boy who cannot read');
      if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'ksp-' + w + '-0-start.png') });
      if (!touch) {   /* REV-K1-SHAPE-OVERHAUL SHOULD-1: Home before the end is an exit ({half:'exit'}), never 'half-done' (played) */
        const hm = await pg.evaluate(() => new Promise((res) => { const got = []; addEventListener('message', (e) => got.push(e.data)); history.back = () => {}; document.getElementById('home').click(); setTimeout(() => res(got), 300); }));
        if (JSON.stringify(hm) !== JSON.stringify([{ half: 'exit' }])) bad(L + ": Home before the end posted " + JSON.stringify(hm)); }
      if (touch) { const b = await pg.locator('#start').boundingBox(); await pg.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); } else { await pg.focus('#start'); await pg.keyboard.press('Enter'); }
      /* ---------- mission 1 ---------- */
      let planned = { m1miss: false, idleDone: false, againDone: false, keysDone: false }, shot1 = false;
      for (let guard = 0; guard < 40; guard++) {
        const n = await itemN(); await waitItem(n - 1 < 0 ? 0 : n - 1); const st = await S(); if (st.mission !== 1) break;
        const it = st.items.at(-1); if (!it || it.m !== 1) { await pg.waitForTimeout(60); continue; }
        if (it.mode === 'demo') { await until((n) => window.__pilot.items.length > n, n).catch(() => bad(L + ': the demo never ended')); continue; }
        await until(() => window.__pilot.pts && window.__pilot.pts().pieces && window.__pilot.pts().slot);
        const pt = await P(), right = pt.pieces.find((p) => p.k === it.kind && !p.gone), wrong = pt.pieces.find((p) => p.k !== it.kind && !p.gone);
        if (SHOTS && it.mode === 'own' && !shot1) { shot1 = true; await pg.screenshot({ path: path.join(SHOTS, 'ksp-' + w + '-1-build-own.png') }); }
        if (it.mode === 'own' && !planned.idleDone) {   /* does nothing: the ask again, nothing counted */
          planned.idleDone = true; const r0 = st.reminders, said0 = st.said.length; await pg.waitForTimeout(1200); const s2 = await S();
          if (s2.reminders <= r0) bad(L + ': a boy who does nothing gets no reminder');
          if (s2.items.at(-1).first || s2.items.length !== st.items.length) bad(L + ': doing nothing changed the item');
          await pg.click('#again'); await pg.waitForTimeout(100); const s3 = await S(), ask = await pg.evaluate(() => window.__pilot.ask);
          if (JSON.stringify(s3.said.slice(-ask.length)) !== JSON.stringify(ask)) bad(L + ': "hear it again" said ' + JSON.stringify(s3.said.slice(-2)) + ', not the task');
          if (s3.said.slice(said0).some((t) => /^(Yes|Right|You got|Good eyes|That is it|Great)/.test(t))) bad(L + ': the repeat said praise');
          planned.againDone = true; }
        if (it.mode === 'own' && !planned.m1miss && wrong) {   /* two misses: reteach, not counted, a fresh one later */
          planned.m1miss = true; planned.kind = it.kind;
          await drag(wrong, pt.slot); await pg.waitForTimeout(150); const p2 = await P(), w2 = p2.pieces.find((p) => p.k !== it.kind && !p.gone);
          await drag(w2, p2.slot); await until((n) => window.__pilot.items.length > n || window.__pilot.items.at(-1).helped, st.items.length).catch(() => {});
          await until((n) => window.__pilot.items.length > n, st.items.length, 10000).catch(() => bad(L + ': after two misses the game did not go on'));
          const s4 = await S(), me = s4.items[st.items.length - 1];
          if (!me.helped || me.first) bad(L + ': two misses: the item is not marked helped, or it counted (' + JSON.stringify(me) + ')');
          if (!s4.said.some((t) => /^That is a/.test(t))) bad(L + ': a wrong piece was not explained');
          continue; }
        if (!touch && it.mode === 'own' && !planned.keysDone) {   /* keys: focus a piece with the arrows, Enter, Enter on the place */
          planned.keysDone = true; const idx = pt.pieces.indexOf(right);
          await pg.focus('.piece:not(.gone)'); for (let i = 0; i < idx; i++) await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(40); await pg.keyboard.press('Enter');
        } else await drag(right, pt.slot);
        await until((n) => window.__pilot.items.length > n || window.__pilot.mission !== 1, st.items.length, 10000).catch(() => bad(L + ': a right piece (' + it.kind + ', ' + it.mode + ') did not go in'));
      }
      let s = await S(); const m1 = s.items.filter((i) => i.m === 1);
      if (m1[0].mode !== 'demo' || m1[1].mode !== 'guided' || m1.slice(2).some((i) => i.mode !== 'own')) bad(L + ': mission 1 order is not demo, guided, own: ' + m1.map((i) => i.mode).join(','));
      if (m1.slice(0, 2).some((i) => i.first)) bad(L + ': the demo or the guided try was scored');
      const hi = m1.findIndex((i) => i.helped); if (hi < 0) bad(L + ': no helped item in mission 1');
      else if (!m1.slice(hi + 1).some((i) => i.kind === m1[hi].kind && i.mode === 'own')) bad(L + ': no fresh ' + m1[hi].kind + ' after the reteach');
      const pos = m1.filter((i) => i.mode !== 'demo').map((i) => i.pos);
      for (let i = 2; i < pos.length; i++) if (pos[i] === pos[i - 1] && pos[i] === pos[i - 2]) bad(L + ': the right piece was in place ' + pos[i] + ' three times running');
      if (new Set(pos).size < 2) bad(L + ': the right piece is always in the same place');
      if (s.stars[0] < 1) bad(L + ': mission 1 has no stars');
      /* ---------- mission 2 ---------- */
      let m2dbl = false, carMiss = false, shot2 = false;
      for (let guard = 0; guard < 80; guard++) {
        s = await S(); if (s.mission === 3 || s.done) break; if (s.mission !== 2) { await pg.waitForTimeout(60); continue; }
        const pt = await P(); if (process.env.KSP_DEBUG) console.error(s.phase, s.items.length, JSON.stringify(s.items.at(-1)), JSON.stringify(pt).slice(0, 200));
        if (s.phase === 'count' && pt.count) { const nx = pt.count.find((c) => !c.done); if (nx) { await tap(nx); await pg.waitForTimeout(40); } else await pg.waitForTimeout(60); continue; }
        if (s.phase === 'most' && pt.cars && pt.cars[0].n != null) { const few = (await pg.evaluate(() => window.__pilot.items.at(-1).kind)) === 'fewest', mx = pt.cars.reduce((a, c) => (few ? c.n < a.n : c.n > a.n) ? c : a); const n0 = s.items.length; await tap(mx); await until((n) => window.__pilot.phase !== 'most' || window.__pilot.items.length > n, n0, 6000).catch(() => {}); await pg.waitForTimeout(80); continue; }
        if (['demo', 'guided', 'own'].includes(s.phase) && pt.pieces && pt.cars) {
          const it = s.items.at(-1); if (it.m !== 2 || it.mode === 'demo' || pt.pieces[0].gone) { await pg.waitForTimeout(60); continue; }
          if (SHOTS && !shot2 && it.mode === 'own') { shot2 = true; await pg.screenshot({ path: path.join(SHOTS, 'ksp-' + w + '-2-train.png') }); }
          const car = pt.cars.find((c) => c.k === pt.pieces[0].k), wc = pt.cars.find((c) => c.k !== pt.pieces[0].k), n0 = s.items.length;
          if (it.mode === 'own' && carMiss && !m2dbl && it.misses === 0) {   /* REV-K1-SHAPE-OVERHAUL SHOULD-4: two misses in mission 2: the hand shows it, then a NEW piece of that shape later */
            m2dbl = true; await drag(pt.pieces[0], wc); await pg.waitForTimeout(150); await until(() => !window.__pilot.talking, null, 8000).catch(() => {}); await pg.waitForTimeout(300); const p2 = await P(); if (!p2.pieces[0].gone) await drag(p2.pieces[0], wc);
            await until((n) => window.__pilot.items.length > n || window.__pilot.phase === 'count', n0, 15000).catch(() => bad(L + ': the reteach in mission 2 did not go on')); continue; }
          if (it.mode === 'own' && !carMiss) { carMiss = true; await drag(pt.pieces[0], wc); await pg.waitForTimeout(120); const s2 = await S(); if (s2.items.at(-1).misses !== 1) bad(L + ': a wrong car was not a miss'); }
          await drag((await P()).pieces[0], car); await until((n) => window.__pilot.items.length > n || window.__pilot.phase === 'count', n0, 6000).catch(() => bad(L + ': a piece did not load'));
          continue; }
        await pg.waitForTimeout(60);
      }
      s = await S(); const m2 = s.items.filter((i) => i.m === 2);
      { const hi = m2.findIndex((i) => i.helped), ci = m2.findIndex((i, n) => n > hi && (i.kind === 'most' || i.kind === 'fewest'));
        if (hi < 0) bad(L + ': mission 2 had no reteach to check'); else if (!m2.slice(ci + 1).some((i) => i.kind === m2[hi].kind && i.mode === 'own' && !i.helped)) bad(L + ': no fresh ' + m2[hi].kind + ' piece after the mission 2 reteach'); }
      if (m2[0].mode !== 'demo' || m2[1].mode !== 'guided') bad(L + ': mission 2 does not start with a demo and a guided try');
      const cmp = m2.filter((i) => i.kind === 'most' || i.kind === 'fewest'); if (cmp.map((i) => i.kind).join() !== 'most,fewest' || !cmp.every((i) => i.first)) bad(L + ': most then fewest not asked, or the right car was not counted right: ' + JSON.stringify(cmp));
      const firstOwn = m2.find((i) => i.mode === 'own' && i.kind !== 'most'); if (!firstOwn || firstOwn.first) bad(L + ': the missed load counted as right');
      /* ---------- mission 3 ---------- */
      let pegMiss = false, shot3 = false;
      for (let guard = 0; guard < 60; guard++) {
        s = await S(); if (s.done) break; if (s.mission !== 3) { await pg.waitForTimeout(60); continue; }
        const it = s.items.at(-1); if (!it || it.m !== 3 || it.mode === 'demo') { await pg.waitForTimeout(60); continue; }
        const pt = await P(); if (!pt.pegs) { await pg.waitForTimeout(60); continue; }
        const at = (c, r) => pt.pegs.find((p) => p.c === c && p.r === r), n0 = s.items.length;
        const SH = { tri: [[0, 3], [3, 3], [0, 1]], square: [[2, 0], [4, 0], [4, 2], [2, 2]], rect: [[1, 0], [5, 0], [5, 2], [1, 2]] }[it.kind];
        if (it.mode === 'own' && !pegMiss && it.kind !== 'tri') {   /* a triangle when a square or rectangle is asked: a miss, explained by corners */
          pegMiss = true; for (const [c, r] of [[0, 3], [3, 3], [0, 1], [0, 3]]) { await tap(at(c, r)); await pg.waitForTimeout(30); }
          await pg.waitForTimeout(150); const s2 = await S(); if (s2.items.at(-1).misses !== 1) bad(L + ': 3 corners for a ' + it.kind + ' was not a miss');
          if (!s2.said.some((t) => /has three corners/.test(t))) bad(L + ': the wrong shape was not explained by its corners'); }
        if (SHOTS && !shot3 && it.mode === 'own') { shot3 = true; await tap(at(...SH[0])); await tap(at(...SH[1])); await pg.screenshot({ path: path.join(SHOTS, 'ksp-' + w + '-3-pegs.png') }); for (const p of SH.slice(2).concat([SH[0]])) { await tap(at(...p)); await pg.waitForTimeout(30); } }
        else for (const p of SH.concat([SH[0]])) { await tap(at(...p)); await pg.waitForTimeout(30); }
        await until((n) => window.__pilot.items.length > n || window.__pilot.done, n0, 6000).catch(() => bad(L + ': a right ' + it.kind + ' was not taken'));
      }
      await until(() => window.__pilot.done, null, 8000).catch(() => bad(L + ': the game did not end'));
      s = await S(); const m3 = s.items.filter((i) => i.m === 3);
      if (m3[0].mode !== 'demo' || m3[1].mode !== 'guided') bad(L + ': mission 3 does not start with a demo and a guided try');
      if (!pegMiss) bad(L + ': mission 3 never asked a square or rectangle of his own');
      if (!(await pg.isVisible('#end'))) bad(L + ': no end card');
      if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'ksp-' + w + '-4-end.png') });
      const credit = s.items.filter((i) => i.first && (i.mode !== 'own' || i.helped));
      if (credit.length) bad(L + ': credit for demo, guided or helped items: ' + JSON.stringify(credit));
      if (errs.length) bad(L + ': page errors: ' + errs.slice(0, 2).join(' | '));
      if (!out.fails.some((f) => f.includes(L))) out.oks.push('K shapes pilot ' + L + ': 3 missions (demo, guided, own); ' + s.result.ownRight + ' of ' + s.result.own + ' own items right first try; reteach not counted and followed by a fresh one; idle and repeat honest; stars ' + s.stars.join('/'));
    } catch (e) { bad(L + ': ' + String(e).slice(0, 240)); }
    await ctx.close();
  }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach((x) => console.log('ok   ' + x)); r.fails.forEach((x) => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
