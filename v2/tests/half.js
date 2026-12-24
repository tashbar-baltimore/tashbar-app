/* v2/tests/half.js: THE HANDOFF (v2/app/games/half.js). Every line of HALF.map names a real lesson and a real game level for its rung;
   every rung of a mapped game has its lesson (part one); a passed SHOW ME turns the lesson's gold button into "On to <game>"; a missed one
   never does; the game opens over the lesson on the first level of his rung, plays to its end card, and "Back to the lesson" closes it and
   hands control back to the lesson; a SHOW ME missed twice teaches it again, and a third miss ends with Finish. Run alone: node v2/tests/half.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), APP = path.join(R, 'v2', 'app');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const win = { location: { pathname: '/' } }; new Function('window', 'location', fs.readFileSync(path.join(APP, 'games', 'half.js'), 'utf8'))(win, win.location);
  const MAP = win.HALF.map, banks = {};
  const bank = g => { if (banks[g]) return banks[g]; const w = {}; const f = path.join(APP, 'games', g, 'bank.js');
    if (!fs.existsSync(f)) return null; ['ws-bank.js', 'rr-bank.js'].forEach(x => { const e = path.join(APP, 'games', g, x); if (fs.existsSync(e)) new Function('window', fs.readFileSync(e, 'utf8'))(w); });   /* Snowline's Word Study levels */
    new Function('window', fs.readFileSync(f, 'utf8'))(w); return (banks[g] = Object.values(w).find(v => v && v.levels)); };
  const bad = [], GAMES = win.HALF.games || {};
  /* every game folder with a bank, so a built lesson whose rung is ready is caught even before its first line in HALF.map */
  fs.readdirSync(path.join(APP, 'games')).forEach(g => { if (fs.existsSync(path.join(APP, 'games', g, 'bank.js')) && GAMES[g]) bank(g); });
  /* a game named in HALF.map must hand back ('half-done'), or be marked back: false (then its lines show "Coming soon"): it must never trap him */
  /* a game half outside games/ (h.page, e.g. the K Numbers games, K1M): its page must exist and its folder's kit must hand back */
  Object.keys(MAP).filter(k => MAP[k].page).forEach(k => { const h = MAP[k], pf = path.join(APP, h.page.replace(/^\//, '').split('?')[0]);
    if (!fs.existsSync(pf)) bad.push(k + ': no game page ' + h.page);
    else { const dir = path.dirname(pf), src = fs.readdirSync(dir).filter(f => /\.js$/.test(f)).map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('') + fs.readFileSync(pf, 'utf8');
      if (!/half-done/.test(src)) bad.push(k + ': ' + h.page + ' never posts half-done, so a boy could not get back to the lesson'); } });
  [...new Set(Object.values(MAP).filter(h => !h.page).map(h => h.game))].forEach(g => { const f = path.join(APP, 'games', g, 'game.js');
    const back = fs.existsSync(f) && /half-done/.test(fs.readFileSync(f, 'utf8'));
    if (!back && !(GAMES[g] && GAMES[g].back === false)) bad.push(g + ': never posts half-done, so a boy could not get back to the lesson (mark it back: false in HALF.games until it does)');
    if (back && GAMES[g] && GAMES[g].back === false) bad.push(g + ': now posts half-done; remove back: false in HALF.games so its lessons open it'); });
  /* a level opens for its own code and for each 2.0 lesson code in its `also` (the game's rung(code) does the same) */
  const opens = (l, code) => l.skill === code || (l.also || []).indexOf(code) >= 0;
  Object.keys(MAP).forEach(k => { const h = MAP[k], B = h.page ? { levels: [{ skill: h.skill }] } : bank(h.game);
    if (!fs.existsSync(path.join(APP, k + '.html'))) bad.push(k + ': no lesson page');
    else if (!/games\/half\.js|stage\/pv\.js/.test(fs.readFileSync(path.join(APP, k + '.html'), 'utf8'))) bad.push(k + ': the lesson page loads neither games/half.js nor the stage (stage/pv.js loads it)');
    if (!B) bad.push(k + ': no game ' + h.game); else if (!(B.every || B.levels).some(l => opens(l, h.skill))) bad.push(k + ': ' + h.game + ' has no level for ' + h.skill); });
  /* THE GAME HALF (seat BLEND): a rung whose lesson is BUILT (stage/plan.js, from program.json) must be in HALF.map, so that lesson
     opens the real game and not "Coming soon". A rung whose lesson is not built yet waits for it (listed, not a fail). */
  const pw = {}; new Function('window', fs.readFileSync(path.join(APP, 'stage', 'plan.js'), 'utf8'))(pw); const PLAN = pw.HALF_PLAN || {}, waiting = [];
  Object.keys(banks).forEach(g => { const mapped = Object.values(MAP).filter(h => h.game === g);
    (banks[g].every || banks[g].levels).forEach(l => {
      const built = Object.keys(PLAN).filter(k => PLAN[k].game === g && opens(l, PLAN[k].skill) && !MAP[k]);
      if (!built.length && mapped.some(h => opens(l, h.skill))) return;
      if (built.length && !(GAMES[g] && GAMES[g].back === false)) bad.push(g + ' ' + l.id + ': its rung ' + l.skill + ' is ready and its lesson ' + built[0] + ' is built, but HALF.map does not name it');
      else waiting.push(g + ' ' + l.id); }); });
  /* built lessons the map gives no game (no game in program.json, or not in it at all): listed for the map's owner, not a fail */
  const nogame = [];
  ['g0-math', 'g1-math', 'g2-math', 'g3-math', 'g4-math', 'g5-math', 'g6-math', 'g7-math', 'g8-math', 'g1-words', 'g2-words', 'g3-words', 'g4-words', 'g5-words', 'grammar'].forEach(d => { const dir = path.join(APP, d); if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'index.html').forEach(f => { const k = d + '/' + f.slice(0, -5);
      if (!MAP[k] && !PLAN[k] && !/^(g\d-words|grammar)\//.test(k)) nogame.push(k); }); });
  if (nogame.length) out.oks.push('Game half: ' + nogame.length + ' built lessons have no game in program.json yet, so they end with Finish (' + nogame.join(', ') + ')');
  /* built lessons that show "Coming soon" because their game has no line for the skill yet: each game seat's next lines (seat BLEND, 2026-12-17) */
  const soonBy = {}; Object.keys(PLAN).forEach(k => { if (MAP[k] || PLAN[k].game === 'none' || !fs.existsSync(path.join(APP, k + '.html'))) return; (soonBy[PLAN[k].game] = soonBy[PLAN[k].game] || []).push(k); });
  Object.keys(soonBy).forEach(g => out.oks.push('Coming soon, ' + g + ': ' + soonBy[g].length + ' built lessons wait for a line in the game (' + soonBy[g].slice(0, 6).join(', ') + (soonBy[g].length > 6 ? ', ...' : '') + ')'));
  if (waiting.length) out.oks.push('Handoff map: ' + waiting.length + ' game rungs wait for their lesson (' + waiting.slice(0, 8).join(', ') + (waiting.length > 8 ? ', ...' : '') + ')');
  if (bad.length) out.fails.push('Handoff map: ' + bad.slice(0, 6).join('; ')); else out.oks.push('Handoff map: ' + Object.keys(MAP).length + ' lessons, each with its game level; every built lesson of ' + Object.keys(banks).join(', ') + ' opens its ready rung');
  out.data = { MAP, GAMES, waiting, soonBy, nogame };   /* for --doc (docs/games/GAME-HALVES.md) */
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2half-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Handoff: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg' };
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await ctx.route('**/*', r => { const u = new URL(r.request().url());
    if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
    return r.abort(); });
  const tag = 'g2-math/pv1';
  try {
    await pg.goto('http://v2.test/' + tag + '.html'); await pg.waitForFunction(() => window.PV && window.HALF && document.querySelector('#next'), null, { timeout: 30000 });
    /* SHOW ME with every answer right, then with every answer wrong (both sets): only the first may open the game */
    const label = await pg.evaluate(right => new Promise(res => {
      const set = () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n }));
      PV.ask = (sc, it, k, cb) => cb(right, it, it.n);
      PV.check({ id: 'check' }, set, () => {});
      const go = () => { const b = document.querySelector('#next'); if (/new set/i.test(b.textContent)) { b.click(); setTimeout(go, 50); } else res(b.textContent); };
      setTimeout(go, 50);
    }), true);
    if (!/^On to The Cedar Peak Cup/.test(label)) out.fails.push('Handoff ' + tag + ': a passed SHOW ME shows "' + label + '", not the game');
    /* a missed set A gives set B; a missed set B never opens the game: "Learn it again" (UPGRADE-PROMPT-2026-12-20: the same mistake twice
       sends him back to the teaching), and tapping it starts the lesson's teaching again (PV.reteach) */
    const label2 = await pg.evaluate(() => new Promise(res => {
      const set = () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n }));
      PV.ask = (sc, it, k, cb) => cb(false, it, it.n);
      PV.check({ id: 'check' }, set, () => {});
      const go = () => { const b = document.querySelector('#next'); if (/new set/i.test(b.textContent)) { b.click(); setTimeout(go, 50); } else res(b.textContent); };
      setTimeout(go, 50);
    }));
    if (label2 !== 'Learn it again') out.fails.push('Handoff ' + tag + ': a SHOW ME missed twice shows "' + label2 + '"; it must show "Learn it again", not the game');
    else {
      await pg.click('#next');
      const re = await pg.evaluate(() => ({ say: (document.querySelector('#stage, main, body').textContent || ''), btn: (document.querySelector('#next') || {}).textContent }));
      if (!/learn it again/i.test(re.say) || re.btn !== 'Show me') out.fails.push('Handoff ' + tag + ': "Learn it again" did not start the teaching again (button "' + re.btn + '")');
    }
    /* after the teaching again, a missed set C ends with Finish and 1 star, still not the game (the lesson's own reteach is stood in for here) */
    const end3 = await pg.evaluate(() => new Promise(res => {
      const set = () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n })), keep = PV.L.reteach; let stars = null;
      PV.L.reteach = (sc, back) => back();
      PV.ask = (sc, it, k, cb) => cb(false, it, it.n);
      PV.check({ id: 'check' }, set, st => { stars = st; });
      const go = () => { const b = document.querySelector('#next'); if (/new set|learn it again/i.test(b.textContent)) { b.click(); setTimeout(go, 50); }
        else { const lab = b.textContent; b.click(); setTimeout(() => { PV.L.reteach = keep; res({ lab: lab, stars: stars }); }, 50); } };
      setTimeout(go, 50);
    }));
    if (end3.lab !== 'Finish' || end3.stars !== 1) out.fails.push('Handoff ' + tag + ': a missed set C shows "' + end3.lab + '" and gives ' + end3.stars + ' stars; want Finish and 1 star');
    /* the real door: pass, tap the gold button, the yard opens over the lesson */
    await pg.evaluate(() => { window.__back = 0; const set = () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n })); PV.ask = (sc, it, k, cb) => cb(true, it, it.n); PV.check({ id: 'check' }, set, () => { window.__back++; }); });
    await pg.waitForFunction(() => /^On to/.test((document.querySelector('#next') || {}).textContent || ''));
    await pg.click('#next');
    await pg.waitForSelector('.half-game iframe', { timeout: 10000 });
    const fr = await (await pg.$('.half-game iframe')).contentFrame();
    /* G-SKI 2026-12-20: g2-math/pv1 now opens The Cedar Peak Cup (the ski race took the Builders' Yard's whole-number lessons) */
    await fr.waitForFunction(() => window.__peak && window.__peak.state().R, null, { timeout: 90000 });
    const lv = await fr.evaluate(() => window.__peak.state().R.lv);
    if (lv !== 'P1') out.fails.push('Handoff ' + tag + ': the Cup opened on ' + lv + ', want P1 (the level of g2-math/pv1)');
    await fr.evaluate(() => window.__peak.W.speed(40));
    const w = {}; w.window = w; new Function('window', fs.readFileSync(path.join(APP, 'games', 'cedar-peak', 'bank.js'), 'utf8'))(w); const B = w.PEAKBANK;
    for (let k = 0; k < 40; k++) {
      await fr.waitForFunction(() => { const s = window.__peak.state(); return !s.R || (s.armed && window.__peak.W.gatesUp()); }, null, { timeout: 90000 });
      const s = await fr.evaluate(() => { const s = window.__peak.state(); return { R: !!s.R, cur: s.cur, seq: s.seq, gates: window.__peak.W.stats().gates }; }); if (!s.R) break;
      if (s.cur && s.cur.build) {   /* SUPPLY RUN (G-SKI stage 2, 3b71ee935): one row per non-zero digit, ski to the flag that digit is worth (as cedar-peak.js plays it) */
        const b = s.cur.build, pl = b.places[b.row], want = String(b.dig[pl] * [100, 10, 1][pl]), lane = s.gates.indexOf(want);
        if (lane < 0) { out.fails.push('Handoff ' + tag + ': a Supply Run row has no flag worth ' + want + ' (' + s.gates.join('/') + ')'); break; }
        await fr.evaluate(l => window.__peak.choose(l), lane);
        await fr.waitForFunction(([q, r]) => { const s = window.__peak.state(); return !s.R || s.seq !== q || (s.cur && s.cur.build && s.cur.build.row > r && s.armed); }, [s.seq, b.row], { timeout: 30000 });
        continue; }
      const lane = s.gates.indexOf(B.judge(s.cur.lv, s.cur.i, '').right);
      if (lane < 0) { out.fails.push('Handoff ' + tag + ': the right answer is not on a gate (' + s.gates.join('/') + ')'); break; }
      await fr.evaluate(l => window.__peak.choose(l), lane);
      await fr.waitForFunction(q => !window.__peak.state().R || window.__peak.state().seq !== q, s.seq, { timeout: 60000 });
    }
    await fr.waitForFunction(() => document.querySelector('.gk-pay, .sl-end'), null, { timeout: 90000 });
    if (!await fr.$('.sl-end')) { await fr.click('.gk-pay button, .gk-go').catch(() => {}); }
    await fr.waitForSelector('.sl-end', { timeout: 60000 });
    const gold = await fr.textContent('#go');
    if (gold !== 'Back to the lesson') out.fails.push('Handoff ' + tag + ': the end card\'s gold button says "' + gold + '"');
    await fr.click('#go');
    await pg.waitForFunction(() => !document.querySelector('.half-game') && window.__back === 1, null, { timeout: 10000 }).catch(() => {});
    if (await pg.$('.half-game')) out.fails.push('Handoff ' + tag + ': "Back to the lesson" did not close the game');
    else if (await pg.evaluate(() => window.__back) !== 1) out.fails.push('Handoff ' + tag + ': the lesson did not go on to Done after the game');
    if (errs.length) out.fails.push('Handoff ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
    else out.oks.push('Handoff ' + tag + ': passed SHOW ME → "' + label + '" → the Cup on P1 → 20 gates → "Back to the lesson" → Done; a missed set B → "Learn it again" → the teaching again; a missed set C → Finish, 1 star, never the game');
  } catch (e) { out.fails.push('Handoff ' + tag + ': ' + String(e).slice(0, 240)); }
  /* THE GAME HALF placeholder (seat BLEND): a lesson whose game level is not ready (it does not load games/half.js itself: the stage does)
     shows the game's name and picture and "Coming soon" after a passed SHOW ME, and Finish still ends with stars; a lesson that is the
     whole job ("none" in the map) goes straight to Finish. */
  /* a lesson that still waits (was g2-math/add1, which opens D1 since YARD-3): the first lesson on any game's Coming soon list */
  const soonG = Object.keys(soonBy).find(g => soonBy[g].length && win.HALF.games && win.HALF.games[g]), soonOne = soonG ? [[soonBy[soonG][0], win.HALF.games[soonG].name]] : [];
  /* 2026-12-22 (G-SKY-MATCH seat): every math lesson has a game now (g0-math/miss opens K Numbers since MK-FIX), so the no-game case takes any
     built lesson the map marks "none"; with none left it is reported as not applicable, never checked on a page that has a game */
  const noneOne = Object.keys(PLAN).sort().find(k => PLAN[k].game === 'none' && fs.existsSync(path.join(APP, k + '.js')));
  if (!noneOne) out.oks.push('Game half: no built lesson is marked "none" in the map (every lesson has a game half); the Finish-only case is not applicable');
  for (const [soon, want] of soonOne.concat(noneOne ? [[noneOne, '']] : [])   /* a lesson with no game yet (was g2-math/num1, which opens Sky OE since M6) */) {
    try {
      const p2 = await ctx.newPage(), e2 = []; p2.on('pageerror', e => e2.push(e.message));
      await p2.goto('http://v2.test/' + soon + '.html'); await p2.waitForFunction(() => window.PV && window.HALF && window.HALF_PLAN && document.querySelector('#next'), null, { timeout: 30000 });
      const lab = await p2.evaluate(() => new Promise(res => { window.__stars = null; PV.ask = (sc, it, k, cb) => cb(true, it, it.n);
        PV.check({ id: 'check', sec: 'check', label: 'On your own' }, () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n })), st => { window.__stars = st; });
        setTimeout(() => res(document.querySelector('#next').textContent), 100); }));
      if (!want) { if (lab !== 'Finish') out.fails.push('Game half ' + soon + ': a lesson with no game shows "' + lab + '", want Finish'); else out.oks.push('Game half ' + soon + ': no game in the map → Finish'); await p2.close(); continue; }
      if (lab !== 'On to ' + want) { out.fails.push('Game half ' + soon + ': a passed SHOW ME shows "' + lab + '", want "On to ' + want + '"'); await p2.close(); continue; }
      await p2.click('#next'); await p2.waitForSelector('.soon img', { timeout: 5000 });
      const v = await p2.evaluate(() => ({ h: document.querySelector('.st-cmd h1').textContent, cap: document.querySelector('.soon figcaption').textContent, img: document.querySelector('.soon img').naturalWidth > 0 || !document.querySelector('.soon img').complete, game: !!document.querySelector('.half-game'), btn: document.querySelector('#next').textContent }));
      if (v.game || v.h.indexOf(want) < 0 || v.cap !== 'Coming soon' || v.btn !== 'Finish') out.fails.push('Game half ' + soon + ': the placeholder shows ' + JSON.stringify(v));
      else { await p2.click('#next'); const st = await p2.evaluate(() => window.__stars);
        if (st !== 3) out.fails.push('Game half ' + soon + ': Finish after "Coming soon" gave stars ' + st + ', want 3');
        else out.oks.push('Game half ' + soon + ': passed SHOW ME → "On to ' + want + '" → its picture and "Coming soon" → Finish → 3 stars'); }
      if (e2.length) out.fails.push('Game half ' + soon + ': page errors: ' + e2.slice(0, 2).join(' | '));
      await p2.close();
    } catch (e) { out.fails.push('Game half ' + soon + ': ' + String(e).slice(0, 200)); }
  }
  /* Snowline from a Grade 2 spelling lesson (g2-words/ws1 -> WS.G2.U01): a whole run of 20 gates to its end card, whose gold
     "Back to the lesson" closes the game and gives the lesson its stars (REV3, BLEND-1: before, Snowline could not hand back) */
  try {
    const w2 = {}; ['ws-bank.js', 'bank.js'].forEach(x => new Function('window', fs.readFileSync(path.join(APP, 'games', 'snowline', x), 'utf8'))(w2)); const SB = w2.SNOWBANK;
    const p4 = await ctx.newPage(), e4 = []; p4.on('pageerror', e => e4.push(e.message));
    await p4.goto('http://v2.test/g2-words/ws1.html'); await p4.waitForFunction(() => window.PV && window.HALF && window.HALF_PLAN && document.querySelector('#next'), null, { timeout: 30000 });
    const lab = await p4.evaluate(() => new Promise(res => { window.__stars = null; PV.ask = (sc, it, k, cb) => cb(true, it, it.n);
      PV.check({ id: 'check', sec: 'check', label: 'On your own' }, () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n })), st => { window.__stars = st; });
      setTimeout(() => res(document.querySelector('#next').textContent), 100); }));
    if (lab !== 'On to Snowline') throw new Error('a passed check shows "' + lab + '"');
    await p4.click('#next'); await p4.waitForSelector('.half-game iframe', { timeout: 5000 });
    const fr = await (await p4.$('.half-game iframe')).contentFrame();
    await fr.waitForFunction(() => window.__snow && window.__snow.state().R, null, { timeout: 90000 });
    const lv = await fr.evaluate(() => window.__snow.state().R.lv); await fr.evaluate(() => window.__snow.W.speed(40));
    if (SB.level(lv).skill !== 'WS.G2.U01') out.fails.push('Game half g2-words/ws1: Snowline opened ' + lv + ' (' + SB.level(lv).skill + '), want WS.G2.U01');
    for (let g = 0; g < 40; g++) {
      await fr.waitForFunction(() => { const s = window.__snow.state(); return !s.R || (s.armed && window.__snow.W.gatesUp()); }, null, { timeout: 60000 });
      const s = await fr.evaluate(() => { const s = window.__snow.state(); return { R: !!s.R, cur: s.cur, seq: s.seq }; }); if (!s.R) break;
      const words = await fr.evaluate(() => window.__snow.W.stats().gates), lane = words.indexOf(SB.judge(s.cur.lv, s.cur.i, '').right);
      await fr.evaluate(l => window.__snow.choose(l), lane);
      await fr.waitForFunction(q => !window.__snow.state().R || window.__snow.state().seq !== q, s.seq, { timeout: 30000 });
    }
    /* a marked slope is shown first (GKIT.payoff, SNOW-STORY-1): its Next leads on to the run card (1G 2026-12-18: the test waited behind it) */
    await fr.waitForSelector('.gk-payok, .sl-endcard #go', { timeout: 120000 });
    if (await fr.$('.gk-payok')) { await fr.click('.gk-payok'); }
    await fr.waitForSelector('.sl-endcard #go', { timeout: 120000 });
    const gold = await fr.textContent('.sl-endcard #go'); await fr.click('.sl-endcard #go');
    await p4.waitForFunction(() => !document.querySelector('.half-game') && window.__stars != null, null, { timeout: 10000 }).catch(() => {});
    const st = await p4.evaluate(() => ({ open: !!document.querySelector('.half-game'), stars: window.__stars }));
    if (gold !== 'Back to the lesson' || st.open || st.stars !== 3) out.fails.push('Game half g2-words/ws1: Snowline end card "' + gold + '" left ' + JSON.stringify(st));
    else out.oks.push('Game half g2-words/ws1: "On to Snowline" → ' + lv + ' (WS.G2.U01) → a whole run → "Back to the lesson" → 3 stars');
    if (e4.length) out.fails.push('Game half g2-words/ws1: page errors: ' + e4.slice(0, 2).join(' | '));
    await p4.close();
  } catch (e) { out.fails.push('Game half g2-words/ws1 (Snowline): ' + String(e).slice(0, 200)); }
  /* a ready game from another family opens on its rung (grammar/g2-1 -> The Switch Yard), and the overlay's safety exit closes it and
     hands back to the lesson even if the game never says 'half-done' */
  try {
    const p3 = await ctx.newPage(), e3 = []; p3.on('pageerror', e => e3.push(e.message));
    await p3.goto('http://v2.test/grammar/g2-1.html'); await p3.waitForFunction(() => window.PV && window.HALF && window.HALF_PLAN && document.querySelector('#next'), null, { timeout: 30000 });
    const lab = await p3.evaluate(() => new Promise(res => { window.__stars = null; PV.ask = (sc, it, k, cb) => cb(true, it, it.n);
      PV.check({ id: 'check', sec: 'check', label: 'On your own' }, () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n })), st => { window.__stars = st; });
      setTimeout(() => res(document.querySelector('#next').textContent), 100); }));
    await p3.click('#next'); await p3.waitForSelector('.half-game iframe', { timeout: 5000 });
    const src = await p3.evaluate(() => document.querySelector('.half-game iframe').getAttribute('src'));
    if (lab !== 'On to The Switch Yard' || !/games\/switch-yard\/index\.html\?skill=GRAM\.L02\.01&from=lesson/.test(src)) out.fails.push('Game half grammar/g2-1: "' + lab + '" opened ' + src);
    await p3.evaluate(() => { document.querySelector('.half-exit').hidden = false; });   /* the exit shows after 20 s unloaded or 6 minutes of play */
    await p3.click('.half-exit'); await p3.waitForTimeout(200);
    const st = await p3.evaluate(() => ({ open: !!document.querySelector('.half-game'), stars: window.__stars }));
    if (st.open || st.stars !== 3) out.fails.push('Game half grammar/g2-1: the safety exit left ' + JSON.stringify(st));
    else out.oks.push('Game half grammar/g2-1: "On to The Switch Yard" opens its rung GRAM.L02.01; the overlay\'s safety exit closes it → 3 stars');
    if (e3.length) out.fails.push('Game half grammar/g2-1: page errors: ' + e3.slice(0, 2).join(' | '));
    await p3.close();
  } catch (e) { out.fails.push('Game half grammar/g2-1: ' + String(e).slice(0, 200)); }
  await ctx.close();
  return out;
};
if (require.main === module) (async () => {
  if (process.argv.includes('--doc')) {   /* node v2/tests/half.js --doc: rewrite docs/games/GAME-HALVES.md from HALF.map (no browser) */
    const r = await module.exports(null), d = r.data, by = {};
    Object.keys(d.MAP).forEach(k => { const h = d.MAP[k], g = h.page ? h.page.split('?')[0] : h.game; (by[g] = by[g] || []).push([k, h]); });
    const L = ['# Game halves: which lesson opens which game', '',
      'Made by `node v2/tests/half.js --doc` from `v2/app/games/half.js` (HALF.map) and `v2/app/stage/plan.js`. Do not edit by hand; run it again after each batch.', '',
      'A lesson opens its game only after a passed SHOW ME. Set A missed: set B. Set B missed: "Learn it again" (the teaching again), then set C. Set C missed: Finish, 1 star, never the game.', '',
      '## Ready now (' + Object.keys(d.MAP).length + ' lessons)', '', '| Game | Lessons | First lessons |', '|---|---|---|'];
    Object.keys(by).sort().forEach(g => { const n = by[g]; L.push('| ' + (n[0][1].name || g) + ' (' + g + ')' + (d.GAMES[g] && d.GAMES[g].back === false ? ', Coming soon until it hands back' : '') + ' | ' + n.length + ' | ' + n.slice(0, 5).map(x => x[0]).join(', ') + (n.length > 5 ? ', ...' : '') + ' |'); });
    L.push('', '## Built lessons that show "Coming soon" (the game has no line for the skill yet)', '');
    const sk = Object.keys(d.soonBy).sort(); if (!sk.length) L.push('None.'); sk.forEach(g => L.push('- **' + g + '** (' + d.soonBy[g].length + '): ' + d.soonBy[g].join(', ')));
    L.push('', '## Game rungs that wait for their lesson (' + d.waiting.length + ')', '', d.waiting.length ? d.waiting.join(', ') : 'None.');
    L.push('', '## Built lessons with no game in program.json (they end with Finish)', '', d.nogame.length ? d.nogame.join(', ') : 'None.');
    L.push('', '## Open problems', '', r.fails.length ? r.fails.map(f => '- ' + f).join('\n') : 'None: the map check passes.', '');
    fs.writeFileSync(path.join(R, 'docs', 'games', 'GAME-HALVES.md'), L.join('\n')); console.log('wrote docs/games/GAME-HALVES.md (' + r.fails.length + ' map problems)'); process.exit(0);
  }
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
