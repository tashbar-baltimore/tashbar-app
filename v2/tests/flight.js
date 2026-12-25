/* 2.0 TEST: The Valley Flight (v2/app/games/flight/), the Grade 4 geometry game half (g4-math/grid5, g4-math/shp5), played as a made-up boy.
   Seat G-FLIGHT (2026-12-22, MONDAY section 2); there was no test for this game before.
   1. The bank: every item of every level, through the bank's own item() and judge(): a pick item (gate, field) has exactly one right
      key and the right one is among the keys; a crossing item (drop, corner, walk) is right at exactly one of the 121 crossings, and
      that point is inside the valley (0-10); every miss line is 10 words at most (the game kit's limit); the up-first swap on a drop is
      named ('swap'); every level's lesson page exists.
   2. The page (built v2/): the lesson's run (?lv=G1,G2,G3&from=lesson) at 1366x768: the same slip twice opens the teaching with "Back to
      the lesson"; then every turn right to the payoff (the level's own painting) and the end card, whose gold "Back to the lesson"
      posts half-done; one pay (preview) per first-try right. The storm boss G4: the storm meter is on the screen and fills more on a
      miss than on a right. Zeidy's radio note shows a line from the game's list and takes no tap. The art of order GAME-FLIGHT-1 is
      on the title card. At 390x844: a field turn with a miss (the question and the Got it button both on the screen). No page errors,
      nothing wider than the screen.
   GAME LOOP FIRST (G-FLIGHT 12-23): he flies the plane himself: a held arrow and a held finger fly it, the gate he flies through is
      his answer, Space over a crossing drops there.
   THE FLOOD (G-FLIGHT rescue 12-24, chapter 4): R1 three roofs in the water, a right raft counts a family, a swap gets its line and raises the water; the
      boss R3's water meter rises more on a miss than on a right; no flood in chapter 1.
   BOUNDED RE-TEACH (12-24): every turn missed at 390 in flood stage 2 ends in at most 20 turns with an honest end card.
   Run alone: node v2/tests/flight.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'flight');
const LESSON = { c1: 'g4-math/grid5', c2: 'g4-math/shp5' };
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.FLIGHTBANK;
  let n = 0;
  Object.values(LESSON).forEach(l => { if (!fs.existsSync(path.join(R, 'v2', 'app', l + '.html'))) bad.push('no lesson page ' + l); });
  B.levels.forEach((L, k) => {
    if (L.n !== k) bad.push(L.id + ' out of order');
    L.items.forEach((_, i) => { n++;
      const it = B.item(L.id, i), t = L.id + '#' + i + ' ' + it.kind;
      if (it.keys) {
        const right = it.keys.filter(x => B.judge(L.id, i, x).ok);
        if (right.length !== 1) bad.push(t + ': ' + right.length + ' right keys');
        it.keys.forEach(x => { const v = B.judge(L.id, i, x); if (!v.ok && (!v.why || v.why.split(/\s+/).length > 10)) bad.push(t + ': miss line "' + v.why + '"'); });
      } else if (it.need) {   /* BUILD (G-FLIGHT 12-25): with the sandbags he has placed, exactly the corners still missing are right; a placed one is a miss */
        const L2 = B.level(L.id).items[i], done = [];
        for (let s2 = 0; s2 < it.need; s2++) { const r = []; for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) if (B.judge(L.id, i, x + ',' + y, { done }).ok) r.push(x + ',' + y);
          if (r.length !== it.need - s2) bad.push(t + ': step ' + (s2 + 1) + ' has ' + r.length + ' right corners (want ' + (it.need - s2) + ')');
          done.push(r[0]); if (B.judge(L.id, i, r[0], { done }).ok) bad.push(t + ': a corner already placed is judged right'); }
        const C = it.d.corners, w = C[1][0] - C[0][0], h = C[3][1] - C[0][1];
        if (w !== it.d.w || h !== it.d.h || C[2][0] !== C[1][0] || C[2][1] !== C[3][1] || (it.d.sq && w !== h)) bad.push(t + ': the corners do not make the ' + (it.d.sq ? 'square' : 'rectangle') + ' asked');
        if (L2.steps.some(k => it.d.lit.some(p => p.join(',') === k))) bad.push(t + ': a given sandbag is also asked');
        const v = B.judge(L.id, i, '0,0', { done: [] }); if (!v.why || v.why.split(/\s+/).length > 10) bad.push(t + ': miss line "' + v.why + '"');
      } else if (it.kind === 'gauge') {   /* G-FLIGHT depth: one right crossing for the next hour and one for the wall; misses named, 10 words or fewer */
        [0, 1].forEach(ph => { const r = []; for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) { const v = B.judge(L.id, i, x + ',' + y, { phase: ph }); if (v.ok) r.push(x + ',' + y); else if (!v.why || v.why.split(/\s+/).length > 10) bad.push(t + ': miss line "' + v.why + '"'); }
          const want = ph ? it.d.lev : it.d.at; if (r.length !== 1 || r[0] !== want.join(',')) bad.push(t + ' part ' + (ph + 1) + ': right ' + r.join('/') + ' (want ' + want.join(',') + ')'); });
        const P3 = it.d.lit, k = P3[1][1] - P3[0][1]; if (P3[2][1] - P3[1][1] !== k || it.d.at[1] - P3[2][1] !== k || it.d.lev[1] - it.d.at[1] !== k || it.d.lev[1] > 8) bad.push(t + ': the water does not go up the same each hour');
        if (B.judge(L.id, i, it.d.at[0] + ',' + P3[2][1]).slip !== 'same') bad.push(t + ': the same height again is not named');
      } else if (it.kind === 'rope') {   /* G-FLIGHT depth: one rope length holds; too short, too long and the posts slip are named */
        const ok = []; for (let n = 1; n <= 10; n++) if (B.judge(L.id, i, String(n)).ok) ok.push(n);
        const a = it.d.a, b = it.d.b, d = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
        if (ok.length !== 1 || ok[0] !== d) bad.push(t + ': rope lengths ' + ok.join('/') + ' hold (want ' + d + ')');
        if (!(a[0] === b[0] || a[1] === b[1]) || d < 2) bad.push(t + ': the two roofs are not on one road, 2 or more apart');
        [[d - 1, 'short'], [d + 1, 'posts'], [d + 2, 'long']].forEach(([n, sl]) => { if (n < 1) return; const v = B.judge(L.id, i, String(n)); if (v.slip !== sl) bad.push(t + ': rope ' + n + ' is not named ' + sl); if (!v.why || v.why.split(/\s+/).length > 10) bad.push(t + ': miss line "' + v.why + '"'); });
      } else {
        let right = [];
        for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) if (B.judge(L.id, i, x + ',' + y).ok) right.push(x + ',' + y);
        if (right.length !== 1) bad.push(t + ': ' + right.length + ' right crossings');
        const v = B.judge(L.id, i, right[0] === '0,0' ? '1,1' : '0,0'); if (!v.why || v.why.split(/\s+/).length > 10) bad.push(t + ': miss line "' + v.why + '"');
        if (it.d && it.d.roofs && it.d.at && it.d.roofs.some(q => q[0] === it.d.at[0] && q[1] === it.d.at[1] - 1)) bad.push(t + ': a house stands in front of the right house (one row nearer) and hides its roof');
        if (it.kind === 'drop') { const [x, y] = right[0].split(','); if (x !== y && B.judge(L.id, i, y + ',' + x).slip !== 'swap') bad.push(t + ': the up-first swap is not named'); }
        if (it.kind === 'route') { if (B.judge(L.id, i, it.d.tree.join(',')).slip !== 'tree') bad.push(t + ': the tree corner is not named');
          if (it.d.at[0] !== it.d.a[0] && it.d.at[0] !== it.d.b[0] || it.d.at[1] !== it.d.a[1] && it.d.at[1] !== it.d.b[1]) bad.push(t + ': the open turn is not on both lines');
          const r2 = it.then.keys.filter(x => B.judge(L.id, i, x, { phase: 1 }).ok), far = Math.abs(it.d.b[0] - it.d.a[0]) + Math.abs(it.d.b[1] - it.d.a[1]);
          if (r2.length !== 1 || r2[0] !== String(far)) bad.push(t + ': how far has ' + r2.join('/') + ' right (want ' + far + ')');
          it.then.keys.forEach(x => { const v = B.judge(L.id, i, x, { phase: 1 }); if (!v.ok && (!v.why || v.why.split(/\s+/).length > 10)) bad.push(t + ': miss line "' + v.why + '"'); }); }
      }
    });
  });
  if (bad.length) out.fails.push('Valley Flight bank: ' + bad.length + ' problems: ' + [...new Set(bad)].slice(0, 5).join('; '));
  else out.oks.push('Valley Flight bank: ' + B.levels.length + ' levels, ' + n + ' items: one right answer each (121 crossings tried on every drop), miss lines 10 words or fewer, the up-first swap named');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2fl-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Valley Flight: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
  /* REV-G-FLIGHT-3 MUST-F1/F2: every up board level with its own row, every across board on its own column below row 0 (origin shown),
     a tap level with up k picks row k, every board on screen and drawn over the flood water */
  const boardsLine = (pg) => pg.evaluate(() => { const W = window.__flight.W, bs = W.boardsAt(), bad = [], card = document.querySelector('.fl-qt'), cb = card ? card.getBoundingClientRect().bottom : 0;
    let ups = 0, acs = 0;
    for (const B of bs) {
      if (B.up) { ups++; const k = +B.label, p = W.screenAtPoint([0, k]), d = Math.abs(B.at.y - p.y); if (d > 1.5) bad.push('up ' + k + ' is ' + d.toFixed(1) + ' px off row ' + k);
        if (B.at.x > p.x) bad.push('up ' + k + ' sits right of column 0'); if (B.at.y < cb) bad.push('up ' + k + ' is under the question card');
        const q = W.screenAtPoint([3, k]), pk = W.pickAt(q.x, B.at.y); if (!pk || pk.x !== 3 || pk.y !== k) bad.push('a tap level with up ' + k + ' picks ' + JSON.stringify(pk)); }
      else if (B.across) { acs++; const k = +B.label, p = W.screenAtPoint([k, 0]), d = Math.abs(B.at.x - B.ground.x) + Math.abs(B.at.y - B.ground.y);
        if (d > 1.5) bad.push('across ' + k + ' is ' + d.toFixed(1) + ' px off its column'); if (B.at.y <= p.y + 2) bad.push('across ' + k + ' covers row 0'); if (B.at.y > innerHeight) bad.push('across ' + k + ' is off the screen'); }
      if (B.at.x < 0 || B.at.x > innerWidth) bad.push(B.label + ' is off the screen'); }
    if (ups !== 10 || acs !== 11) bad.push('boards: ' + ups + ' up, ' + acs + ' across');
    if (bs.some(B => B.top !== true)) bad.push('a board is not drawn over the water');
    return bad; });
  const page = async (w, h, url, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch }), errs = [];
    await ctx.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.__half = 0; window.parent.postMessage = m => { if (m === 'half-done') window.__half++; }; });
    const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('http://v2.test/' + url); await pg.waitForFunction(() => window.__flight, null, { timeout: 30000 });
    await pg.addScriptTag({ content: `window.__right = function () { const F = window.__flight, c = F.state().cur; if (!c) return null; const B = F.B;
      if (c.kind === 'rope') { for (let n = 1; n <= 10; n++) if (B.judge(c.lv, c.i, String(n), c).ok) return { key: String(n), w: { rope: n } }; return null; }
      if (c.keys) { for (let i = 0; i < c.keys.length; i++) if (B.judge(c.lv, c.i, c.keys[i], c).ok) return { key: c.keys[i], w: c.kind === 'land' ? { field: i } : { gate: i } }; }
      for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) if (B.judge(c.lv, c.i, x + ',' + y, c).ok) return { key: x + ',' + y, w: { at: [x, y] } }; return null; };
      window.__wrong = function () { const F = window.__flight, c = F.state().cur, r = window.__right(); if (c.kind === 'rope') { const n = +r.key - 1; return { key: String(n), w: { rope: n } }; } if (c.keys) { let j = c.keys.findIndex(k => k !== r.key && F.B.judge(c.lv, c.i, k, c).slip === 'swap'); if (j < 0) j = c.keys.findIndex(k => k !== r.key); return { key: c.keys[j], w: c.kind === 'land' ? { field: j } : { gate: j } }; }
        const p = r.key.split(','), sw = p[1] + ',' + p[0]; let k = sw !== r.key && !F.B.judge(c.lv, c.i, sw, c).ok ? sw : (p[0] === '0' ? '1' : '0') + ',' + p[1]; if (F.B.judge(c.lv, c.i, k, c).ok) k = '0,0'; return { key: k, w: { at: k.split(',').map(Number) } }; };` });
    return { ctx, pg: named(pg), errs };
  };
  const dbg = (...a) => { if (process.env.FL_DEBUG) console.error('[fl]', ...a); };
  /* run 8 shard 11 (fb7df0609): one 'waitForFunction: Timeout 40000ms' named no step and did not come back here (3/3 runs, CPU x4 and x8 pass): a turn
     that never comes back now says where it stalled and what the game was doing, so the next one can be fixed (the 40 s wait is unchanged) */
  const lineOf = (st) => 'line ' + ((/flight\.js:(\d+)/.exec(st.split('\n').slice(2).join(' ')) || [])[1] || '?');
  const snap = (pg) => pg.evaluate(() => { const s = window.__flight && window.__flight.state(); if (!s) return 'no game'; return { R: !!s.R, lv: s.R && s.R.lv, k: s.R && s.R.k, armed: s.armed, cur: s.cur && { kind: s.cur.kind, lv: s.cur.lv, ok: s.cur.ok }, miss: !!document.querySelector('.gk-miss'), why: !(document.querySelector('#why') || {}).hidden, pause: !!document.querySelector('.fl-pause'), end: !!document.querySelector('.fl-end'), goal: !!window.__flight.W.goal() }; }).catch(x => String(x).slice(0, 80));
  const armed = (pg) => { const at = lineOf(new Error().stack); return pg.waitForFunction(() => { const s = window.__flight.state(); return s.armed && s.cur && s.cur.ok == null; }, null, { timeout: 40000 })
    .catch(async e => { throw new Error('no turn came back in 40 s (' + at + '): ' + JSON.stringify(await snap(pg))); }); };
  /* REV-G-FLIGHT-3-R4 SHOULD-2: every other wait in this test that runs out says its line and what the game was doing (no wait is longer or shorter) */
  const named = (pg) => new Proxy(pg, { get: (t, k) => {
    if (k === 'waitForFunction' || k === 'waitForSelector') return (...a) => { const at = lineOf(new Error().stack);
      return t[k](...a).catch(async e => { if (/^no turn came back/.test(e.message) || / \(line \d+\): /.test(e.message)) throw e;
        throw new Error(k + ' ran out (' + at + '): ' + String(e.message).split('\n')[0].slice(0, 120) + ': ' + JSON.stringify(await snap(t))); }); };
    const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } });
  const answer = (pg, right) => pg.evaluate((right) => { const a = right ? window.__right() : window.__wrong(); window.__flight.choose(a.key, a.w); return a.key; }, right);
  /* one whole turn (G-FLIGHT 12-25): a BUILD or PLAN turn has more than one part; answer each part until the turn is counted */
  const playTurn = async (pg, right) => { const n0 = await pg.evaluate(() => window.__flight.state().R.answers.length);
    for (let s = 0; s < 5; s++) { await answer(pg, right);
      const r = await pg.waitForFunction((n0) => { const S = window.__flight.state(); if (!S.R) return 'end'; if (S.cur && S.cur.ok != null && (S.cur.ok === false || S.R.answers.length > n0 || S.cur.again || S.cur.more)) return 'done'; if (S.armed && S.cur && S.cur.ok == null) return 'step'; return false; }, n0, { timeout: 40000, polling: 100 }).then(h => h.jsonValue());
      if (r !== 'step') return r; } return 'stuck'; };
  const wide = (pg) => pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  try {
    /* 2a. the lesson's run at 1366: a slip twice, then every turn right */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/flight/index.html?lv=G1,G2,G3&from=lesson'); const f = [];
      await armed(pg); const lv = await pg.evaluate(() => window.__flight.state().R.lv); if (lv !== 'G1') f.push('the lesson run opens ' + lv + ', not G1');
      await answer(pg, false); await pg.waitForSelector('.gk-miss .gk-gotit', { timeout: 20000 }); await pg.click('.gk-gotit');
      await armed(pg); await pg.waitForTimeout(100);
      /* the same item comes back 2 turns later; answer the turns between right, then miss it the same way */
      let taught = false;
      for (let k = 0; k < 40 && !taught; k++) { await armed(pg); const again = await pg.evaluate(() => window.__flight.state().R.again.length);
        const s = await pg.evaluate(() => { const c = window.__flight.state().cur; return { kind: c.kind }; });
        dbg('turn', k, s.kind, again); await answer(pg, k === 0 || k === 1 ? false : true);
        if (k <= 1) { await pg.waitForSelector('.gk-miss .st-go', { timeout: 20000 }); const go = await pg.textContent('.gk-miss .st-go');
          if (/Show me how/.test(go)) { await pg.click('.gk-miss .st-go'); await pg.waitForSelector('#why:not([hidden])'); taught = true;
            if (!(await pg.$('#tolesson'))) f.push('the teaching after the same slip twice has no "Back to the lesson"');
            await pg.click('#gotit'); }
          else await pg.click('.gk-gotit'); } }
      if (!taught) f.push('the same slip twice did not open the teaching');
      let steps = 0;
      dbg('taught', taught);
      while (steps++ < 60) { dbg('step', steps);   /* wait for the next turn or the end of the level */
        await pg.waitForFunction(() => { const s = window.__flight.state(); return !s.R || (s.armed && s.cur && s.cur.ok == null); }, null, { timeout: 40000 });
        if (await pg.evaluate(() => !window.__flight.state().R)) break; await answer(pg, true); }
      await pg.waitForSelector('.gk-payoff .st-go, .gk-pay .st-go, .fl-endcard', { timeout: 30000 }).catch(() => f.push('no payoff after the level'));
      const pay = await pg.evaluate(() => { const i = document.querySelector('.gk-bg'); return i ? i.getAttribute('src') : ''; });
      if (!/game-flight-/.test(pay)) f.push('the payoff is not a GAME-FLIGHT-1 painting (' + pay + ')');
      const pgo = await pg.$('.gk-payoff .st-go, .gk-pay .st-go, [class*=gk-pay] .st-go'); if (pgo) await pgo.click();
      await pg.waitForSelector('.fl-endcard #go', { timeout: 20000 }); await pg.click('.fl-endcard #go'); await pg.waitForTimeout(200);
      if ((await pg.evaluate(() => window.__half)) !== 1) f.push('"Back to the lesson" did not post half-done');
      if (await wide(pg)) f.push('wider than the screen at 1366');
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Valley Flight 1366 lesson run: ' + f.join('; ')) : out.oks.push('Valley Flight 1366 lesson run: the same slip twice opens the teaching with Back to the lesson; every turn right to the payoff painting; Back to the lesson posts half-done');
      await ctx.close(); }
    /* 2b. the storm boss: the meter; Zeidy's radio; the title art */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/flight/index.html'); const f = [];
      await pg.waitForSelector('.fl-title .fl-tpic'); const t = await pg.getAttribute('.fl-tpic', 'src'); if (!/game-flight-title/.test(t)) f.push('the title card has no title painting');
      await pg.evaluate(() => window.__flight.start('G4')); await armed(pg);
      if (!(await pg.$('#storm b'))) f.push('the storm level has no storm meter');
      const w0 = await pg.evaluate(() => window.__flight.state().R.storm);
      await answer(pg, true);   /* the radio comes on about half the right turns; here on this one. Called and read in one step: a cloud bump's own line could come in between (run 2026-12-25) */
      const inList = await pg.evaluate(() => { window.__flight.radio(); const p = document.querySelector('.fl-radio p'), R = window.__flight.RADIO; return !!p && R.storm.some(l => p.textContent.endsWith(l)); });
      if (!inList) f.push('the storm level radio line is not one of the storm lines');
      const line = await pg.evaluate(() => { const p = document.querySelector('.fl-radio p'); return p ? p.textContent : ''; });
      if (line && line.replace(/^Zeidy on the radio/, '').split(/\s+/).length > 10) f.push('radio line over 10 words: ' + line);
      if (line && await pg.evaluate(() => getComputedStyle(document.querySelector('.fl-radio')).pointerEvents !== 'none')) f.push('the radio note takes taps');
      await pg.waitForFunction(() => !document.querySelector('.fl-radio') || 1, null);
      await armed(pg); const w1 = await pg.evaluate(() => window.__flight.state().R.storm);
      await answer(pg, false); await pg.waitForSelector('.gk-miss .gk-gotit', { timeout: 20000 }); const w2 = await pg.evaluate(() => window.__flight.state().R.storm);
      if (!(w1 > w0) || !(w2 - w1 > w1 - w0)) f.push('the storm does not come closer more on a miss (' + [w0, w1, w2].map(x => x.toFixed(2)).join(', ') + ')');
      const bw = await pg.evaluate(() => parseFloat(document.querySelector('#storm b').style.width)); if (!(bw >= 40)) f.push('the storm meter shows ' + bw + '%');
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Valley Flight storm boss: ' + f.join('; ')) : out.oks.push('Valley Flight storm boss: title painting; storm meter on screen, fills more on a miss; Zeidy\'s radio line (no tap, 10 words or fewer)');
      await ctx.close(); }
    /* 2d. GAME LOOP FIRST (G-FLIGHT 12-23): he flies the plane. A held arrow turns it; a held finger flies it toward the finger;
       the gate he flies through is judged; over the right crossing Space drops there (right); over a field Space lands there. */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/flight/index.html?lv=G1'); const f = [];
      const st = () => pg.evaluate(() => window.__flight.W.pilotState());
      await armed(pg); await pg.evaluate(() => window.__flight.W.putPlane(-6, 4, 0)); const p0 = await st(); if (!p0) f.push('the plane is not his to fly');
      /* hold right until the plane faces right (where a machine draws few frames the same turn takes longer; COORD 2026-12-24): at most 8 s, released
         as soon as it is there, the same window as before */
      const right = h => Math.abs(Math.atan2(Math.sin(h - Math.PI / 2), Math.cos(h - Math.PI / 2))) < 0.6;
      await pg.keyboard.down('ArrowRight'); { const t0 = Date.now(); while (Date.now() - t0 < 8000) { const q = await st(); if (q && right(q.h)) break; await pg.waitForTimeout(60); } } await pg.keyboard.up('ArrowRight'); const p1 = await st();
      if (!(Math.abs(Math.atan2(Math.sin(p1.h - Math.PI / 2), Math.cos(p1.h - Math.PI / 2))) < 0.6)) f.push('a held right arrow does not turn the plane right (h ' + p1.h.toFixed(2) + ')');
      if (Math.hypot(p1.x - p0.x, p1.z - p0.z) < 1) f.push('the plane does not move');
      for (let k = 0; k < 8; k++) { await armed(pg); const c = await pg.evaluate(() => window.__flight.state().cur);
        if (c.keys) { const g = await pg.evaluate(() => window.__flight.W.gatesAt()), i = k % 3, want = await pg.evaluate(([i]) => { const F = window.__flight, c = F.state().cur; return F.B.judge(c.lv, c.i, c.keys[i]).ok; }, [i]);
          await pg.evaluate(([x, z]) => window.__flight.W.putPlane(x, z, Math.PI), [g[i].x, g[i].z - 3]);
          await pg.waitForFunction(() => window.__flight.state().cur.ok != null, null, { timeout: 8000 }).catch(() => f.push('flying through a gate was not his answer'));
          const ok = await pg.evaluate(() => window.__flight.state().cur.ok); if (ok !== want) f.push('the gate he flew through was judged ' + ok + ', the judge says ' + want);
          c.gate = true; }
        else { const at = c.d.at; await pg.evaluate(([x, y]) => window.__flight.W.putPlane((x - 5) * 4, -(y - 5) * 4, 0), at); await pg.waitForTimeout(60);
          const btn = await pg.evaluate(() => !document.querySelector('#dropbar').hidden && document.querySelector('#dropgo').textContent);
          if (btn !== 'Drop') f.push('over a crossing the Drop button does not show (' + btn + ')');
          await pg.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' })));
          await pg.waitForFunction(() => window.__flight.state().cur.ok != null, null, { timeout: 8000 }).catch(() => f.push('Space over the crossing did not drop'));
          if (await pg.evaluate(() => window.__flight.state().cur.ok) !== true) f.push('a drop over the right crossing was not right'); c.drop = true; }
        const miss = await pg.waitForSelector('.gk-miss .gk-gotit, .gk-miss .st-go', { timeout: 3000 }).catch(() => null);
        if (miss) { await miss.click(); const why = await pg.waitForSelector('#why:not([hidden]) #gotit', { timeout: 1500 }).catch(() => null); if (why) await why.click(); }
        if (k >= 3 && c.drop) break; }
      await armed(pg); await pg.evaluate(() => window.__flight.W.putPlane(6, 4, 0)); const box = await pg.evaluate(() => { const r = document.querySelector('#world').getBoundingClientRect(); return { x: r.left + 60, y: r.top + r.height * 0.75 }; });
      await pg.mouse.move(box.x, box.y); await pg.mouse.down(); await pg.waitForTimeout(1200); const p2 = await st(); await pg.mouse.up();
      if (!(Math.sin(p2.h) < -0.3)) f.push('a held finger on the left does not fly the plane left (h ' + p2.h.toFixed(2) + ')');
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Valley Flight pilot: ' + f.join('; ')) : out.oks.push('Valley Flight pilot: a held arrow and a held finger fly the plane; the gate he flies through is judged; Space over the right crossing drops there (right)');
      await ctx.close(); }
    /* 2e. THE FLOOD (chapter 4, rescue in three stages): roofs at the point, its swap and one post off; a right raft brings the boat
       and counts a family; the boss's water meter rises more on a miss than on a right; the lake is off in every other chapter */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/flight/index.html?lv=G1'); const f = [];
      const armedAt = (lv) => pg.waitForFunction((lv) => { const s = window.__flight.state(); return s.armed && s.cur && s.cur.lv === lv && s.cur.ok == null; }, lv, { timeout: 40000 });
      const missed = () => pg.waitForFunction(() => { const s = window.__flight.state(); return s.cur && s.cur.ok === false && document.querySelector('.gk-miss'); }, null, { timeout: 20000 });
      const closeMiss = () => pg.evaluate(() => document.querySelectorAll('.gk-miss').forEach(x => x.remove()));
      await armed(pg); if (await pg.evaluate(() => window.__flight.W.floodNow()) !== 0) f.push('the flood shows in chapter 1');
      await pg.evaluate(() => { window.__flight.state().P.floodSeen = 1; window.__flight.start('R1'); }); await armedAt('R1');
      const r1 = await pg.evaluate(() => ({ roofs: window.__flight.W.roofsShown(), lake: window.__flight.W.floodNow(), kind: window.__flight.state().cur.kind, tag: document.querySelector('#tag') && document.querySelector('#tag').textContent }));
      if (r1.roofs !== 3) f.push('R1: ' + r1.roofs + ' roofs (want 3)'); if (!(r1.lake > 0)) f.push('R1: no flood'); if (!/^roof/.test(r1.kind)) f.push('R1 turn is ' + r1.kind); if (!/Family 1/.test(r1.tag || '')) f.push('R1 tag "' + r1.tag + '"');
      await answer(pg, true);
      try { await pg.waitForFunction(() => window.__flight.state().P.saved === 1, null, { timeout: 15000 }); } catch (e) { f.push('a right raft did not count a family'); }
      await armedAt('R1'); const w0 = await pg.evaluate(() => window.__flight.W.floodNow()); await answer(pg, false); await missed();
      const w1 = await pg.evaluate(() => window.__flight.W.floodNow()); if (!(w1 > w0)) f.push('R1: a miss did not raise the water (' + w0 + ' -> ' + w1 + ')');
      const why = await pg.evaluate(() => document.querySelector('.gk-miss').textContent); if (!/across|up/i.test(why)) f.push('R1 miss line "' + why.slice(0, 60) + '"');
      /* MISSION 2, BUILD: every sandbag is a drop; the island counts a family only when the last corner is in */
      await closeMiss(); await pg.evaluate(() => { window.__flight.start('R2'); }); await armedAt('R2');
      { const b0 = await pg.evaluate(() => { const c = window.__flight.state().cur; return { kind: c.kind, need: c.need, saved: window.__flight.state().P.saved }; });
        if (b0.kind !== 'island' || !(b0.need >= 2)) f.push('R2 turn is ' + b0.kind + ' with ' + b0.need + ' sandbags (want island, 2 or 3)');
        await answer(pg, true); await armedAt('R2');
        const b1 = await pg.evaluate(() => { const c = window.__flight.state().cur; return { done: (c.done || []).length, ok: c.ok, saved: window.__flight.state().P.saved }; });
        if (b1.done !== 1 || b1.saved !== b0.saved) f.push('R2 after one sandbag: ' + b1.done + ' placed, families ' + b0.saved + ' -> ' + b1.saved + ' (want 1 placed, none counted yet)');
        const rp = await playTurn(pg, true); const b2 = await pg.evaluate(() => window.__flight.state().P.saved);
        if (rp !== 'done' || b2 !== b0.saved + 1) f.push('R2 the closed island did not count one family (' + rp + ', ' + b0.saved + ' -> ' + b2 + ')'); }
      /* MISSION 3, PLAN: the tree corner gets its own line; the open turn sails the boat, then three gates ask how far */
      await closeMiss(); await pg.evaluate(() => { window.__flight.start('R3'); }); await armedAt('R3');
      { const bl = await boardsLine(pg); if (bl.length) f.push('1366 R3 number boards: ' + bl.slice(0, 4).join('; ')); else out.oks.push('Valley Flight 1366 R3 (flood high): every number board on its own row or column, row 0 and (0, 0) show, boards over the water'); }
      for (let k = 0; k < 6 && await pg.evaluate(() => window.__flight.state().cur.kind) !== 'route'; k++) { await playTurn(pg, true); await closeMiss(); await armedAt('R3'); }   /* R3 mixes the rope in (G-FLIGHT depth): play on to a route turn */
      { const tr = await pg.evaluate(() => { const F = window.__flight, c = F.state().cur; return F.B.judge(c.lv, c.i, c.d.tree.join(','), c); });
        if (tr.slip !== 'tree' || !/tree/i.test(tr.why)) f.push('R3 the tree corner line is "' + tr.why + '"');
        await answer(pg, true); await armedAt('R3');
        const p1 = await pg.evaluate(() => ({ kind: window.__flight.state().cur.kind, gates: window.__flight.W.gatesShown(), q: document.querySelector('.fl-qt h2').textContent }));
        if (p1.kind !== 'routefar' || p1.gates !== 3 || !/How far/.test(p1.q)) f.push('R3 after the open turn: ' + p1.kind + ', ' + p1.gates + ' gates, "' + p1.q + '" (want how far, 3 gates)');
        await playTurn(pg, true); }
      await closeMiss(); await pg.evaluate(() => { window.__flight.start('R3'); }); await armedAt('R3');
      const m0 = await pg.evaluate(() => ({ w: window.__flight.W.floodNow(), bar: (document.querySelector('#storm') || {}).textContent || '' }));
      if (!/The water/.test(m0.bar)) f.push('R3 has no water meter'); await playTurn(pg, true); await armedAt('R3');
      const m1 = await pg.evaluate(() => window.__flight.W.floodNow()); await playTurn(pg, false); await missed();
      const m2 = await pg.evaluate(() => window.__flight.W.floodNow());
      if (!(m1 > m0.w && m2 - m1 > m1 - m0.w)) f.push('R3 water ' + [m0.w, m1, m2].map(x => x.toFixed(2)).join(' -> ') + ' (a miss must raise it more)');
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Valley Flight flood: ' + f.join('; ')) : out.oks.push('Valley Flight flood: R1 three roofs in the water, a right raft counts a family, a swap gets its line and raises the water; R3 water meter rises more on a miss; no flood in chapter 1');
      await ctx.close(); }
    /* 2f. BOUNDED RE-TEACH at 390, stage 2 of the flood: a boy who misses every turn gets at most 12 + 2 x 4 turns, then an honest end
       card (not passed, the missed ones come back), on the screen; never an endless run, never a pass from re-teach turns */
    { const { ctx, pg, errs } = await page(390, 844, 'games/flight/index.html?lv=G1'); const f = [];
      await armed(pg); await pg.evaluate(() => { window.__flight.state().P.floodSeen = 1; window.__flight.start('R2'); });
      await pg.waitForFunction(() => { const s = window.__flight.state(); return s.cur && s.cur.lv !== 'G1' && s.armed; }, null, { timeout: 40000 });
      { const bl = await boardsLine(pg); if (bl.length) f.push('390 R2 number boards: ' + bl.slice(0, 4).join('; ')); else out.oks.push('Valley Flight 390 R2 (flood): every number board on its own row or column, row 0 and (0, 0) show, boards over the water'); }
      let turns = 0, end = false;
      while (turns < 30) {
        const st = await pg.waitForFunction(() => { if (document.querySelector('.fl-end')) return 'end'; const s = window.__flight.state(); if (s.armed && s.cur && s.cur.ok == null) return 'turn';
          const b = [...document.querySelectorAll('.gk-miss .gk-gotit, #gotit')].find(x => x.offsetParent); if (b) b.click(); return false; }, null, { timeout: 40000, polling: 250 }).then(h => h.jsonValue());
        if (st === 'end') { end = true; break; }
        turns++; await answer(pg, false);
        await pg.waitForFunction(() => { const s = window.__flight.state(); return !s.cur || s.cur.ok != null; }, null, { timeout: 20000 });
      }
      const v = await pg.evaluate(() => { const e = document.querySelector('.fl-endcard'), r = e && e.getBoundingClientRect(); return { txt: e ? e.textContent : '', on: !!r && r.top >= 0 && r.bottom <= innerHeight + 1, lv: window.__flight.state().P.lv.R2 }; });
      if (!end) f.push('no end card after ' + turns + ' missed turns');
      else { if (turns > 20) f.push(turns + ' turns (want at most 20)'); if (v.lv && v.lv.pass) f.push('passed with every turn missed');
        if (!/come back next time/.test(v.txt)) f.push('the end card does not say the missed ones come back'); if (/did it|got it|figured it out|fixed it/i.test(v.txt)) f.push('praise on a run with every turn missed: "' + v.txt.slice(0, 80) + '"'); if (!/Not yet/.test(v.txt)) f.push('the end card does not say Not yet'); if (!v.on) f.push('the end card is off the screen'); }
      if (await wide(pg)) f.push('wider than the screen at 390');
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Valley Flight re-teach: ' + f.join('; ')) : out.oks.push('Valley Flight re-teach: every turn missed at 390 (flood stage 2): ' + turns + ' turns, then an honest end card on the screen (not passed, missed ones come back)');
      await ctx.close(); }
    /* 2c. phone: a field turn with a miss */
    { const { ctx, pg, errs } = await page(390, 844, 'games/flight/index.html?lv=F1&from=lesson'); const f = [];
      await armed(pg); await answer(pg, false); await pg.waitForSelector('.gk-miss .gk-gotit', { timeout: 20000 });
      const v = await pg.evaluate(() => { const h = document.querySelector('.fl-qt h2').getBoundingClientRect(), g = document.querySelector('.gk-miss .gk-gotit').getBoundingClientRect(); return { q: h.top >= 0 && h.bottom <= innerHeight, g: g.top >= 0 && g.bottom <= innerHeight }; });
      if (!v.q) f.push('the question is off the screen'); if (!v.g) f.push('Got it is off the screen');
      if (await wide(pg)) f.push('wider than the screen at 390');
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Valley Flight 390: ' + f.join('; ')) : out.oks.push('Valley Flight 390: a field miss shows the question and Got it on the screen, nothing wider than the screen');
      await ctx.close(); }

    /* 2d. REV-G-FLIGHT-3-R2 MUST-F3: after a tap on a roof the plane flies there; Drop and Space on the way must not drop at the crossings it
       passes (the drop is judged at the tapped roof, right or wrong). Pause: P / the Pause button stops the world, taps and keys do nothing,
       the time away is not flight time. Phone: up numbers at least 15 px (when the rows leave room). */
    for (const [w, h, touch] of [[1366, 768, false], [390, 844, true]]) {
      const { ctx, pg, errs } = await page(w, h, 'games/flight/index.html?lv=G1', touch); const f = []; let upPx = '', pzBox = '', roofLift = [];
      try {
      await armed(pg); await pg.evaluate(() => { window.__flight.state().P.floodSeen = 1; window.__flight.start('R1'); });
      const armedR1 = () => pg.waitForFunction(() => { const s = window.__flight.state(); return s.armed && s.cur && s.cur.lv === 'R1' && s.cur.ok == null && !document.querySelector('.gk-miss'); }, null, { timeout: 40000 });
      await armedR1();
      await pg.evaluate(() => { const F = window.__flight; if (!F.B.__log) { const j = F.B.judge; F.B.judge = function (lv, i, k, st) { if (st) (window.__JL = window.__JL || []).push(k); return j.apply(this, arguments); }; F.B.__log = 1; } });
      const tapAt = async (x, y) => { if (touch) await pg.touchscreen.tap(x, y); else await pg.mouse.click(x, y); };
      for (const right of [false, true]) {
        await armedR1();
        /* MUST-F4 (REV-G-FLIGHT-3-R3): he taps the drawn red roof of the house, not the ground crossing under it */
        /* where two houses stand a row apart the front one hides part of the back roof: he taps the part of that roof he can see (the top
           half of the house's screen box, nearest the roof's middle first) */
        const t = await pg.evaluate((right) => { const F = window.__flight, r = window.__right(), rs = F.W.roofScreen(), o = right ? rs.find(q => q.p.join(',') === r.key) : rs.find(q => q.p.join(',') !== r.key);
          window.__JL = []; if (!o) return null; const key = o.p.join(','), B = o.box, pts = [];
          for (let i = 1; i < 10; i++) for (let j = 1; j < 6; j++) pts.push({ x: B.x0 + (B.x1 - B.x0) * i / 10, y: B.y0 + (B.y1 - B.y0) * j / 12 });
          pts.sort((a, b) => Math.hypot(a.x - o.roof.x, a.y - o.roof.y) - Math.hypot(b.x - o.roof.x, b.y - o.roof.y));
          const v = pts.find(q => { const pk = F.W.pickAt(q.x, q.y, true); return pk && pk.roof && pk.x + ',' + pk.y === key; });
          return v ? { key, x: v.x, y: v.y, lift: o.ground.y - v.y } : { key, hidden: true }; }, right);
        if (!t) { f.push('no drawn house for the ' + (right ? 'right' : 'wrong') + ' roof'); continue; }
        if (t.hidden) { f.push('no part of the ' + (right ? 'right' : 'wrong') + ' house at ' + t.key + ' can be tapped (hidden, or a tap on it is not that house)'); continue; }
        if (!(t.lift > 12)) f.push('the roof is drawn only ' + Math.round(t.lift) + ' px above its crossing: this check would not test the roof');
        roofLift.push(Math.round(t.lift));
        await tapAt(t.x, t.y);
        let shown = 0, pressed = 0;
        for (let k = 0; k < 40; k++) {
          const s = await pg.evaluate(() => ({ goal: !!window.__flight.W.goal(), bar: !document.querySelector('#dropbar').hidden, jl: (window.__JL || []).length }));
          if (s.jl) break; if (s.goal && s.bar) shown++;
          if (s.goal) { await pg.keyboard.press(' '); pressed++; await pg.evaluate(() => { const b = document.querySelector('#dropgo'); if (b) b.click(); }); }
          await pg.waitForTimeout(120); }
        const got = await pg.waitForFunction(() => (window.__JL || []).length ? window.__JL[0] : null, null, { timeout: 30000 }).then(x => x.jsonValue()).catch(() => 'no drop');
        if (got !== t.key) f.push((right ? 'right' : 'wrong') + ' roof tapped at ' + t.key + ' but the drop was judged at ' + got + ' (' + pressed + ' Drop/Space presses on the way)');
        if (shown) f.push('Drop showed ' + shown + ' times while flying to the tapped roof');
        if (!pressed) f.push('the plane reached the ' + (right ? 'right' : 'wrong') + ' roof before Drop could be pressed (no check made)');
        if (!right) { await pg.waitForSelector('.gk-miss', { timeout: 20000 });
          const mk = await pg.evaluate(() => ({ txt: document.querySelector('.gk-miss').innerText, marks: window.__flight.W.missMarks().map(p => p.join(',')) }));
          const named = '(' + t.key.replace(',', ', ') + ')';
          if (!mk.txt.includes('You dropped it at ' + named)) f.push('the miss card does not say where his drop went (' + named + '): ' + JSON.stringify(mk.txt.slice(0, 120)));
          if (!mk.marks.includes(t.key)) f.push('no mark on the crossing where his drop went (' + t.key + '; marks ' + JSON.stringify(mk.marks) + ')'); for (let k = 0; k < 6 && await pg.$('.gk-miss'); k++) { await pg.evaluate(() => { const b = [...document.querySelectorAll('.gk-miss .gk-gotit, #gotit')].find(x => x.offsetParent); if (b) b.click(); }); await pg.waitForTimeout(500); } }
      }
      /* Pause */
      await armedR1();
      { const q = await pg.$eval('#pz', b => { const r = b.getBoundingClientRect(); return { w: r.width, h: r.height }; }).catch(() => null);
        if (!q || q.w < 44 || q.h < 44) f.push('the Pause button is smaller than 44 x 44 px (' + JSON.stringify(q) + ')'); else pzBox = Math.round(q.w) + 'x' + Math.round(q.h); }
      const t0 = await pg.evaluate(() => window.__flight.state().R.t0);
      if (touch) { const b = await pg.$('#pz'); if (!b) f.push('no Pause button'); else { const q = await b.boundingBox(); await tapAt(q.x + q.width / 2, q.y + q.height / 2); } } else await pg.keyboard.press('p');
      const p1 = await pg.evaluate(() => ({ dlg: !!document.querySelector('.fl-pause'), world: window.__flight.W.isPaused() }));
      if (!p1.dlg || !p1.world) f.push('Pause did not stop the game (screen ' + p1.dlg + ', world ' + p1.world + ')');
      { const a = await pg.evaluate(() => { const F = window.__flight, r = window.__right(); window.__JL = []; return F.W.screenAtPoint(r.w.at); });
        await tapAt(w - 12, h - 12);   /* the dim screen, away from Keep going */ await pg.evaluate(a => { const cv = document.querySelector('#world'); ['pointerdown', 'pointerup'].forEach(t => cv.dispatchEvent(new PointerEvent(t, { clientX: a.x, clientY: a.y, pointerId: 7, bubbles: true }))); }, a);   /* and a tap that reaches the game's own canvas */ await pg.keyboard.press('ArrowLeft'); await pg.waitForTimeout(1500);
        const q = await pg.evaluate(() => ({ goal: !!window.__flight.W.goal(), jl: (window.__JL || []).length }));
        if (q.goal || q.jl) f.push('a tap or key while paused moved the plane or dropped'); }
      if (touch) { const b = await pg.$('#pzgo'); const q = await b.boundingBox(); await tapAt(q.x + q.width / 2, q.y + q.height / 2); } else await pg.keyboard.press('p');
      const p2 = await pg.evaluate((t0) => ({ dlg: !!document.querySelector('.fl-pause'), world: window.__flight.W.isPaused(), shift: window.__flight.state().R.t0 - t0, armed: window.__flight.state().armed }), t0);
      if (p2.dlg || p2.world || !p2.armed) f.push('Keep going did not bring the turn back (screen ' + p2.dlg + ', world ' + p2.world + ')');
      if (!(p2.shift >= 1400)) f.push('the time away still counts as flight time (clock moved ' + Math.round(p2.shift) + ' ms)');
      if (touch) { const u = await pg.evaluate(() => window.__flight.W.boardsAt().filter(B => B.up).map(B => +B.px.toFixed(1))); upPx = Math.min(...u) + '-' + Math.max(...u) + ' px'; if (Math.min(...u) < 12) f.push('up numbers under 12 px: ' + u.join(', ')); }   /* the rows at the far end are about 14-16 px apart on a phone: a board may not grow past them */
      } catch (e) { f.push(String(e.message || e).split('\n')[0].slice(0, 160)); }
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Valley Flight ' + w + ' tap-then-Drop and Pause: ' + f.join('; ')) : out.oks.push('Valley Flight ' + w + ': a tap on the drawn red roof (' + roofLift.join(', ') + ' px above its crossing), wrong then right, is judged at that house even with Drop and Space pressed on the way; Pause stops the world, taps and keys, and the time away is not flight time; the miss card names his drop and a ring marks it; Pause button ' + pzBox + ' px' + (touch ? '; up numbers ' + upPx : ''));
      await ctx.close(); }
    /* 2g. THE ROPE (G-FLIGHT depth, catalog 037+005), played with his own controls: number keys and Enter at 1366, the - / + buttons and
       Fire by touch at 390. A short rope falls in the water and the miss card says so; the right length holds and counts a family. */
    for (const [w, h, touch] of [[1366, 768, false], [390, 844, true]]) {
      const { ctx, pg, errs } = await page(w, h, 'games/flight/index.html?lv=G1', touch); const f = []; let seen = '';
      try {
        await armed(pg); await pg.evaluate(() => { window.__flight.state().P.floodSeen = 1; window.__flight.start('R3'); });
        const ropeTurn = async () => { for (let k = 0; k < 14; k++) { await armed(pg); const c = await pg.evaluate(() => { const s = window.__flight.state(); return s.cur && s.cur.lv === 'R3' && !document.querySelector('.gk-miss') ? s.cur.kind : 'other'; });
          if (c === 'rope') return true; const r = await playTurn(pg, true); if (r === 'end') return false;
          await pg.evaluate(() => document.querySelectorAll('.gk-miss .gk-gotit, #gotit').forEach(b => b.offsetParent && b.click())); } return false; };
        const tap = async (sel) => { const b = await pg.$(sel), x = b && await b.boundingBox(); if (!x) throw new Error('no ' + sel + ' on the screen'); if (touch) await pg.touchscreen.tap(x.x + x.width / 2, x.y + x.height / 2); else await pg.mouse.click(x.x + x.width / 2, x.y + x.height / 2); };
        const setLen = async (n) => { if (!touch) { await pg.keyboard.press(n === 10 ? '0' : String(n)); return; } let now = +(await pg.textContent('#reeln')); while (now !== n) { await tap(now < n ? '#reelup' : '#reeldn'); now = +(await pg.textContent('#reeln')); } };
        if (!await ropeTurn()) throw new Error('no rope turn in R3');
        const L = await pg.evaluate(() => { const r = window.__right(), q = [...document.querySelectorAll('.fl-reel button')].map(b => { const x = b.getBoundingClientRect(), e = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2); return { w: x.width, h: x.height, in: x.left >= 0 && x.right <= innerWidth && x.top >= 0 && x.bottom <= innerHeight, top: e === b || b.contains(e), by: e ? (e.id || e.className || e.tagName) : 'nothing' }; });
          return { d: +r.key, q, roofs: window.__flight.W.roofsShown(), saved: window.__flight.state().P.saved || 0 }; });
        if (L.q.length !== 3) f.push('the reel has ' + L.q.length + ' buttons (want -, + and Fire)');
        L.q.forEach((b, i) => { if (b.w < 44 || b.h < 44) f.push('reel button ' + i + ' is ' + Math.round(b.w) + 'x' + Math.round(b.h)); if (!b.in) f.push('reel button ' + i + ' is off the screen'); if (!b.top) f.push('reel button ' + i + ' is covered by ' + b.by); });
        if (L.roofs !== 2) f.push(L.roofs + ' roofs on a rope turn (want 2)');
        await setLen(L.d - 1); if (touch) await tap('#reelgo'); else await pg.keyboard.press('Enter');
        await pg.waitForFunction(() => window.__flight.W.ropeNow() === 2, null, { timeout: 8000 });
        await pg.waitForSelector('.gk-miss', { timeout: 15000 }); const mt = await pg.textContent('.gk-miss');
        if (!/Too short/.test(mt)) f.push('a short rope: the miss card says ' + JSON.stringify(mt.slice(0, 80)));
        if (await pg.evaluate(() => window.__flight.state().P.saved || 0) !== L.saved) f.push('a short rope counted a family');
        await tap('.gk-miss .gk-gotit');
        if (!await ropeTurn()) throw new Error('no second rope turn in R3');
        const d2 = await pg.evaluate(() => +window.__right().key), s0 = await pg.evaluate(() => window.__flight.state().P.saved || 0);
        await setLen(d2); if (touch) await tap('#reelgo'); else await pg.keyboard.press('Enter');
        await pg.waitForFunction((s0) => (window.__flight.state().P.saved || 0) === s0 + 1, s0, { timeout: 15000 });
        seen = 'short ' + (L.d - 1) + ' of ' + L.d + ' fell, right ' + d2 + ' held';
      } catch (e) { f.push(String(e.message || e).split('\n')[0].slice(0, 220)); }
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Valley Flight ' + w + ' rope: ' + f.join('; ')) : out.oks.push('Valley Flight ' + w + ' rope (' + (touch ? 'touch - / + and Fire' : 'number key and Enter') + '): ' + seen + '; the miss card says too short and counts nothing; the right length counts a family; reel buttons 44 px or more, on the screen, not covered');
      await ctx.close(); }
    /* 2h. THE RISING RIVER (G-FLIGHT depth, R4), with real taps on the crossings: the same height again is a miss and says why; the next
       hour's lantern, then the wall one hour later; then the water fills the grid up to his wall and counts a family. */
    for (const [w, h, touch] of [[1366, 768, false], [390, 844, true]]) {
      const { ctx, pg, errs } = await page(w, h, 'games/flight/index.html?lv=G1', touch); const f = []; let seen = '';
      try {
        await armed(pg); await pg.evaluate(() => { window.__flight.state().P.floodSeen = 1; window.__flight.start('R4'); });
        const ready = () => pg.waitForFunction(() => { const s = window.__flight.state(); return s.armed && s.cur && s.cur.lv === 'R4' && s.cur.ok == null && !document.querySelector('.gk-miss'); }, null, { timeout: 40000 });
        const tapPt = async (p) => { const q = await pg.evaluate((p) => window.__flight.W.screenAtPoint(p), p); if (!q) throw new Error('crossing ' + p + ' is not on the screen');
          if (touch) await pg.touchscreen.tap(q.x, q.y); else await pg.mouse.click(q.x, q.y); };
        await ready(); const g = await pg.evaluate(() => { const c = window.__flight.state().cur; return { kind: c.kind, d: c.d, q: document.querySelector('.fl-qt h2').textContent }; });
        if (g.kind !== 'gauge') throw new Error('R4 turn is ' + g.kind);
        if (!/The water each hour/.test(g.q)) f.push('the card says ' + JSON.stringify(g.q.slice(0, 60)));
        await tapPt([g.d.at[0], g.d.lit[2][1]]); await pg.waitForSelector('.gk-miss', { timeout: 20000 });
        const mt = await pg.textContent('.gk-miss'); if (!/goes up again/.test(mt)) f.push('the same height again: the miss card says ' + JSON.stringify(mt.slice(0, 80)));
        await pg.evaluate(() => document.querySelectorAll('.gk-miss .gk-gotit').forEach(b => b.click()));
        await ready(); const g2 = await pg.evaluate(() => window.__flight.state().cur.d), s0 = await pg.evaluate(() => window.__flight.state().P.saved || 0);
        await tapPt(g2.at);
        await pg.waitForFunction(() => { const s = window.__flight.state(); return s.cur && s.cur.phase === 1 && s.armed && /Build the wall/.test(document.querySelector('.fl-qt h2').textContent); }, null, { timeout: 30000 });
        await tapPt(g2.lev);
        await pg.waitForFunction((h) => window.__flight.W.riverNow() === h, g2.lev[1], { timeout: 30000 });
        await pg.waitForFunction((s0) => (window.__flight.state().P.saved || 0) === s0 + 1, s0, { timeout: 15000 });
        /* the shelter hill (catalog 057): the boys he saved stand by the shul, and are still there after a reload */
        const sh = await pg.evaluate(() => ({ n: window.__flight.W.shelterNow(), saved: window.__flight.state().P.saved || 0 }));
        if (sh.n !== Math.min(30, sh.saved)) f.push('the shelter hill shows ' + sh.n + ' boys, saved ' + sh.saved);
        await pg.waitForTimeout(1500); await pg.reload(); await pg.waitForFunction(() => window.__flight, null, { timeout: 30000 }); await armed(pg);
        const sh2 = await pg.evaluate(() => window.__flight.W.shelterNow()); if (sh2 !== Math.min(30, sh.saved)) f.push('after a reload the shelter hill shows ' + sh2 + ' (saved ' + sh.saved + ')');
        seen = 'lantern (' + g2.at.join(', ') + '), wall (' + g2.lev.join(', ') + '), water to row ' + g2.lev[1];
      } catch (e) { f.push(String(e.message || e).split('\n')[0].slice(0, 220)); }
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Valley Flight ' + w + ' river: ' + f.join('; ')) : out.oks.push('Valley Flight ' + w + ' river (' + (touch ? 'touch' : 'mouse') + ' taps on crossings): the same height again says "goes up again"; ' + seen + '; counts a family; the shelter hill shows every boy saved, also after a reload');
      await ctx.close(); }
  } catch (e) { out.fails.push('Valley Flight page: ' + String(e.message || e).slice(0, 300)); }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); })();
