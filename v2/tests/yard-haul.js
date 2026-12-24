/* 2.0 TEST: THE HAUL in The Builders' Yard (v2/app/games/yard/haul.js; seat G-YARD, MONDAY "GAME LOOP FIRST", 2026-12-22).
   1. The fork's numbers (YDHAUL.deal, 3000 deals per range): the load is always one of the three signs, no two signs alike, all in the
      level's range; the right sign falls in each lane about a third of the time and is not always the middle number in size (so always-left,
      always-middle, always-right and "pick the middle number" cannot pass); the real near misses are there (14 and 4, 34 and 43).
   2. A boy at 1366x768 (K1): three right orders send him out; he steers (lane changes) and hops (keys); at the fork the mule waits for him
      (nothing moves for 3 seconds with no input); a wrong site is crossed out and he goes round; the right site delivers; the yard's next
      order comes; no page errors; the frame rate is reported.
   3. A phone (390x844, A3, the robot drives): all three signs are on the screen at the fork and the load card covers none of them.
   4. no haul unless ?haul=1 (Meir 00:44). ?calm=1: the haul runs calm.
   Run alone: node v2/tests/yard-haul.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'yard');
  /* 1. the numbers at the fork */
  { const win = { addEventListener() {} }; new Function('window', 'document', 'addEventListener', fs.readFileSync(path.join(D, 'haul.js'), 'utf8').replace(/import\(/g, 'Promise.reject('))(win, {}, () => {});
    const H = win.YDHAUL, bad = [];
    for (const r of [10, 20, 99, 999]) { const lane = [0, 0, 0], rank = [0, 0, 0]; let miss = 0, N = 3000, lo = r <= 10 ? 1 : r <= 20 ? 1 : 10;
      for (let i = 0; i < N; i++) { const d = H.deal(r, 5), p = d.picks; lane[p.indexOf(d.n)]++; rank[p.filter(x => x < d.n).length]++;
        if (p.indexOf(d.n) < 0 || new Set(p).size !== 3 || p.some(x => x < lo || x > (r <= 20 ? 20 : r))) bad.push(r + ': ' + d.n + ' in ' + p.join('/'));
        if (r === 20 && p.indexOf(d.n - 10) >= 0) miss++;
        if (r === 99 && d.n % 10 !== Math.floor(d.n / 10) && p.indexOf((d.n % 10) * 10 + Math.floor(d.n / 10)) >= 0) miss++; }
      if (lane.some(x => x < N * 0.27 || x > N * 0.4)) out.fails.push('Yard haul fork (' + r + '): the right sign by lane ' + lane.join('/') + ' (each lane about a third)');
      if (rank.some(x => x < N * 0.2)) out.fails.push('Yard haul fork (' + r + '): the right number is smallest/middle/biggest ' + rank.join('/') + ' (a guess at the middle number must not pass)');
      if ((r === 20 || r === 99) && miss < N * 0.4) out.fails.push('Yard haul fork (' + r + '): the real near miss (' + (r === 20 ? '14 and 4' : '34 and 43') + ') in only ' + miss + ' of ' + N);
      if (!lane.some(x => x < N * 0.27 || x > N * 0.4) && !rank.some(x => x < N * 0.2)) out.oks.push('Yard haul fork (' + r + '): right sign by lane ' + lane.join('/') + ', by size ' + rank.join('/') + (miss ? ', real near miss ' + miss : ''));
    }
    if (bad.length) out.fails.push('Yard haul fork: ' + bad.length + ' bad deals, e.g. ' + bad.slice(0, 3).join('; '));
    const s = H.loadSvg(34); if (!/viewBox/.test(s) || /<text/.test(s) || (s.match(/#2f6ea8/g) || []).length !== 30 || (s.match(/#f2b632/g) || []).length !== 4) out.fails.push('Yard haul: the load card for 34 is not 3 beams and 4 blocks with no number on it');
  }
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2haul-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Yard haul: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary' };
  const B = (() => { const w = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(w); return w.YARDBANK; })();
  async function open(w, h, q, robot) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 600 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(r => { if (r) window.__YARD_ROBOT = r; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; }, robot || null);
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/games/yard/index.html?' + q);
    await pg.waitForFunction(() => window.__yard && window.__yard.state().R && window.__yard.state().armed, null, { timeout: 90000 });
    return { ctx, pg, errs };
  }
  async function three(pg) {   /* three right orders: the third sends him out */
    for (let k = 0; k < 3; k++) { const s = await pg.evaluate(() => window.__yard.state()), q = s.seq;
      await pg.evaluate(v => window.__yard.send(v), B.judge(s.cur.lv, s.cur.i, '__').right);
      if (k < 2) await pg.waitForFunction(q => window.__yard.state().seq !== q && window.__yard.state().armed, q, { timeout: 60000 }); }
  }
  /* 2. the boy drives */
  try { const { ctx, pg, errs } = await open(1366, 768, 'lv=K1&haul=1');
    await three(pg);
    await pg.waitForFunction(() => window.YDHAUL && window.YDHAUL.running && window.YDHAUL.state, null, { timeout: 30000 });
    const l0 = await pg.evaluate(() => window.YDHAUL.state.lane);
    await pg.keyboard.press(l0 === 0 ? 'ArrowDown' : 'ArrowUp'); await pg.waitForTimeout(400);
    const l1 = await pg.evaluate(() => window.YDHAUL.state.lane);
    await pg.keyboard.press(' '); await pg.waitForTimeout(200);
    const st1 = await pg.evaluate(() => window.YDHAUL.stats);
    if (l1 === l0 || !st1.steers) out.fails.push('Yard haul 1366: the arrow key did not steer the wagon (lane ' + l0 + ' then ' + l1 + ')');
    if (!st1.hops) out.fails.push('Yard haul 1366: Space did not hop');
    await pg.waitForFunction(() => window.YDHAUL.state.phase === 'fork', null, { timeout: 60000 });
    const f0 = await pg.evaluate(() => window.YDHAUL.state); await pg.waitForTimeout(3000); const f1 = await pg.evaluate(() => window.YDHAUL.state);
    if (f1.phase !== 'fork' || Math.abs(f1.me - f0.me) > 0.01) out.fails.push('Yard haul 1366: at the fork the wagon moved on without him (' + f0.me + ' -> ' + f1.me + ', ' + f1.phase + ')');
    if (!await pg.isVisible('.yh-go')) out.fails.push('Yard haul 1366: no Go button at the fork');
    const n = await pg.evaluate(() => window.YDHAUL.legs.length);   /* the load is not on the page as a number: read it from the pieces on the card */
    const load = await pg.evaluate(() => { const s = document.querySelector('.yh-load svg'); if (!s) return null; const c = x => (s.innerHTML.match(new RegExp(x, 'g')) || []).length; return c('#c8432f') + c('#2f6ea8') + c('#f2b632'); });
    const picks = f1.fork.picks, right = picks.indexOf(load), wrong = [0, 1, 2].find(l => l !== right);
    if (right < 0) out.fails.push('Yard haul 1366: the pieces on the load card (' + load + ') match no sign (' + picks.join('/') + ')');
    const steerTo = async l => { for (let g = 0; g < 4; g++) { const cur = await pg.evaluate(() => window.YDHAUL.state.lane); if (cur === l) return; await pg.keyboard.press(cur < l ? 'ArrowDown' : 'ArrowUp'); await pg.waitForTimeout(150); } };
    await steerTo(wrong); await pg.keyboard.press(' ');
    await pg.waitForFunction(() => window.YDHAUL.stats.forkWrong === 1 && window.YDHAUL.state.phase === 'fork', null, { timeout: 20000 });
    const gone = await pg.evaluate(() => window.YDHAUL.state.fork.gone);
    if (gone.indexOf(wrong) < 0) out.fails.push('Yard haul 1366: the wrong site is not crossed out');
    const tip = await pg.textContent('.yh-hint'); if (!/needs \d+/.test(tip) || tip.split(/\s+/).length > 12) out.fails.push('Yard haul 1366: after a wrong site the line is "' + tip + '" (want "This site needs N." and one short line)');
    if (right >= 0) { await steerTo(right); await pg.click('.yh-go'); }
    await pg.waitForFunction(() => window.YDHAUL.stats.forkRight === 1, null, { timeout: 20000 });
    await pg.waitForFunction(() => !window.YDHAUL.running && window.__yard.state().armed, null, { timeout: 30000 });
    const fps = await pg.evaluate(() => window.YDHAUL.fps.slice(-1)[0]);
    if (errs.length) out.fails.push('Yard haul 1366: page errors: ' + errs.slice(0, 3).join(' | '));
    else out.oks.push('Yard haul 1366: steered, hopped, the mule waited at the fork, a wrong site crossed out, the right one delivered, back to the yard (' + (fps ? fps.fps + ' fps simulated, ' + fps.slowFrames + ' slow frames' : 'no frame report') + ')');
    await ctx.close();
  } catch (e) { out.fails.push('Yard haul 1366: ' + String(e).slice(0, 200)); }
  /* 3. a phone: every sign on the screen, none under the load card */
  try { const { ctx, pg, errs } = await open(390, 844, 'lv=A3&haul=1', { fork: 'right', speed: 1 });
    await three(pg);
    await pg.waitForFunction(() => window.YDHAUL && window.YDHAUL.state && window.YDHAUL.state.phase === 'fork', null, { timeout: 60000 });
    const st = await pg.evaluate(() => window.YDHAUL.state), card = await pg.evaluate(() => { const r = document.querySelector('.yh-load').getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; });
    const off = st.signs.filter(p => p.x < 20 || p.x > 370 || p.y < 60 || p.y > 830), under = st.signs.filter(p => p.x > card.l && p.x < card.r && p.y > card.t && p.y < card.b);
    if (off.length) out.fails.push('Yard haul 390: a sign is off the screen at the fork: ' + JSON.stringify(st.signs));
    if (under.length) out.fails.push('Yard haul 390: the load card covers a sign');
    await pg.waitForFunction(() => !window.YDHAUL.running && window.__yard.state().armed, null, { timeout: 30000 });
    if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push('Yard haul 390: wider than the screen');
    if (errs.length) out.fails.push('Yard haul 390: page errors: ' + errs.slice(0, 3).join(' | ')); else if (!off.length && !under.length) out.oks.push('Yard haul 390: all three signs on the screen, clear of the load card');
    await ctx.close();
  } catch (e) { out.fails.push('Yard haul 390: ' + String(e).slice(0, 200)); }
  /* 4. off, and calm */
  try { const { ctx, pg } = await open(1366, 768, 'lv=K1');
    await three(pg); await pg.waitForFunction(() => window.__yard.state().armed && window.__yard.state().R.right === 3, null, { timeout: 30000 }).catch(() => {});
    if (await pg.evaluate(() => !!(window.YDHAUL && window.YDHAUL.stats.hauls))) out.fails.push('Yard haul: with no ?haul=1 it still sent him out'); else out.oks.push('Yard haul: off unless ?haul=1');
    await ctx.close();
    const c2 = await open(1366, 768, 'lv=K1&haul=1&calm=1', { fork: 'right', speed: 4 });
    await three(c2.pg); await c2.pg.waitForFunction(() => window.YDHAUL && window.YDHAUL.legs.length === 1, null, { timeout: 60000 });
    const leg = await c2.pg.evaluate(() => window.YDHAUL.legs[0]); if (!leg.calm) out.fails.push('Yard haul: ?calm=1 did not make the haul calm'); else out.oks.push('Yard haul: calm haul ran (' + leg.secs + ' s)');
    await c2.ctx.close();
  } catch (e) { out.fails.push('Yard haul off/calm: ' + String(e).slice(0, 200)); }
  try {   /* Pause / Take a break (HoS 2026-12-23): on an order, mid-load and on the quarry road nothing moves; Keep building goes on from the same place */
    const { ctx, pg, errs } = await open(1366, 768, 'lv=K1&haul=1');
    const seq = () => pg.evaluate(() => window.__yard.state().seq);
    await pg.keyboard.press('p'); const a0 = await seq(); await pg.waitForTimeout(3000);
    if (!(await pg.$('.yd-pause')) || await seq() !== a0) out.fails.push('Yard pause: P did not hold the order');
    await pg.keyboard.press('Escape'); if (await pg.$('.yd-pause')) out.fails.push('Yard pause: Escape did not resume');
    const s = await pg.evaluate(() => window.__yard.state()), v = String(B.judge(s.cur.lv, s.cur.i, '__').right);
    await pg.evaluate(v => { window.__yard.send(v); document.getElementById('ydpz').click(); }, v); await pg.waitForTimeout(4000);
    if (await seq() !== s.seq) out.fails.push('Yard pause: the next order came during a break (mid-load)');
    await pg.click('#pzgo'); await pg.waitForFunction(q => window.__yard.state().seq !== q && window.__yard.state().armed, s.seq, { timeout: 30000 });
    for (let k = 0; k < 2; k++) { const t = await pg.evaluate(() => window.__yard.state()); await pg.evaluate(v => window.__yard.send(v), String(B.judge(t.cur.lv, t.cur.i, '__').right));
      await pg.waitForFunction(q => (window.__yard.state().seq !== q && window.__yard.state().armed) || (window.YDHAUL && window.YDHAUL.running), t.seq, { timeout: 60000 }); }
    await pg.waitForFunction(() => window.YDHAUL && window.YDHAUL.running && window.YDHAUL.state.phase === 'drive', null, { timeout: 30000 }); await pg.waitForTimeout(800);
    await pg.click('#ydpz'); const m0 = await pg.evaluate(() => window.YDHAUL.state.me); await pg.keyboard.press('ArrowDown'); await pg.waitForTimeout(2500);
    const m1 = await pg.evaluate(() => window.YDHAUL.state.me); await pg.keyboard.press('p'); await pg.waitForTimeout(1200); const m2 = await pg.evaluate(() => window.YDHAUL.state.me);
    { const b0 = await pg.evaluate(() => window.YDHAUL.state);   /* Games 2.0 (HoS Dec 23): the trot is banked and fired by him, never automatic */
      if (!(b0.trots >= 1) || b0.trot !== 0) out.fails.push('Yard trot: 3 first tries should bank a trot he has not fired yet (trots ' + b0.trots + ', trotting ' + b0.trot + ')');
      else if (b0.phase === 'drive') { await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(150); const b1 = await pg.evaluate(() => window.YDHAUL.state);
        if (!(b1.trot > 0) || b1.trots !== b0.trots - 1) out.fails.push('Yard trot: → did not fire a trot from his bag'); else out.oks.push('Yard trot: banked (' + b0.trots + ' in his bag, not trotting) until he presses →; then it fires and the bag goes down'); } }
    if (m1 !== m0 || !(m2 > m0)) out.fails.push('Yard pause: the haul did not hold and resume (' + [m0, m1, m2].map(x => (+x).toFixed(1)).join(' -> ') + ')');
    if (errs.length) out.fails.push('Yard pause: page errors ' + errs.join(' | '));
    if (!out.fails.some(f => /Yard pause/.test(f))) out.oks.push('Yard pause: P / the Pause button hold an order, a load in the air and the quarry road; Escape, P and Keep building go on from the same place');
    await ctx.close();
  } catch (e) { out.fails.push('Yard pause: ' + String(e).slice(0, 200)); }
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close(); console.log(JSON.stringify(r, null, 1)); process.exit(r.fails.length ? 1 : 0); })();
