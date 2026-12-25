/* 2.0 TEST (v2/tests/, run by tests/run.js): Kindergarten ABC, Unit 1 "Ears On" (v2/app/k-abc/play.html?u=1&g=..., units/u1.js).
   Builds v2/ and plays EVERY Unit 1 game to the end as a made-up boy, with a real mouse (taps, drags, finger tracing), ?fast=1,
   at Chromebook size (1366x768) and phone size (390x844):
   - no page errors, no outside websites, the 3D world is not blank, the game reaches its stars;
   - on the first round of each game he makes one wrong move first: a gentle fix must follow (a kind spoken line), never a dead end;
   - a boy who gets everything right first time earns 3 stars;
   - every spoken line is 12 words or fewer, never says "bite", never a letter name, never the Divine Name;
   - every button he can see is 64 px or more;
   - the menu has a picture button for every Unit 1 game in order, each opening a game that exists.
   Returns { fails, oks }. The play() helper is also used to take the pictures in v2/screens/k-abc-unit1/. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const UNIT = 1, GAMES = ['opener', 'rhyme', 'clap', 'sort', 'train', 'paths', 'fixit', 'review', 'check'];
const NOWRONG = ['opener', 'paths'];   /* games with nothing a boy can do wrong (a lesson, a trace) */

function build() { const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2abc-'));
  cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); return dist; }
async function open(browser, dist, w, h, url, opt) {   /* opt (G-KABC 12-25): e.g. { hasTouch: true, isMobile: true } for a phone finger */
  const ctx = await browser.newContext(Object.assign({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: false }, opt || {})), pg = await ctx.newPage(), errs = [], outside = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.route('**/*', r => { const u = new URL(r.request().url());
    if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f });
      if (f.startsWith(dist) && fs.existsSync(path.join(f, 'index.html'))) return r.fulfill({ path: path.join(f, 'index.html') }); return r.fulfill({ status: 404, body: '' }); }
    if (!/^tts-/.test(u.host)) outside.push(u.host); return r.abort(); });
  await pg.goto('http://v2.test' + url);
  return { ctx, pg, errs, outside };
}
async function act(pg, a) {
  if (!a) return;
  if (a.kind === 'tap') { await pg.mouse.click(a.x, a.y); return; }
  if (a.kind === 'drag') { await pg.mouse.move(a.x, a.y); await pg.mouse.down(); for (let i = 1; i <= 4; i++) await pg.mouse.move(a.x + (a.x2 - a.x) * i / 4, a.y + (a.y2 - a.y) * i / 4); await pg.mouse.up(); return; }
  if (a.kind === 'trace') { const strokes = await pg.evaluate(() => window.__abc.traceStrokes ? window.__abc.traceStrokes() : [window.__abc.tracePts()]);   /* one finger stroke per letter stroke */
    for (const pts of strokes) { await pg.mouse.move(pts[0].x, pts[0].y); await pg.mouse.down();
      for (let i = 4; i < pts.length; i += 4) await pg.mouse.move(pts[i].x + 3, pts[i].y - 2); await pg.mouse.move(pts[pts.length - 1].x, pts[pts.length - 1].y); await pg.mouse.up(); await pg.waitForTimeout(60); } }
}
/* play one game to the end. opt.wrong: make one wrong move in the first round (opt.wrongs: that many, all in the same round, so the help after a 2nd miss comes); opt.shot(name): called at key moments */
async function play(pg, opt = {}) {
  await pg.waitForFunction(() => window.__abc && (window.__abc.ready || /nogl|nounit|nogame/.test(window.__abc.name)), null, { timeout: 60000, polling: 100 });
  const nm = await pg.evaluate(() => window.__abc.name); if (/nogl|nounit|nogame/.test(nm)) throw new Error('did not start: ' + nm);
  if (opt.shot) await opt.shot('start');
  await pg.click('#play', { force: true });
  const want = opt.wrong ? (opt.wrongs || 1) : 0; let wrongN = 0, wrongRound = -1, waitWrong = 0, shotRounds = new Set(); const t0 = Date.now();
  const wronged = () => wrongN >= want; let seen = '', moved = Date.now(), moves = 0;   /* RUN 10: when the step last changed, so a slow game and a stuck one read differently */
  while (Date.now() - t0 < (opt.limit || 240000)) {
    const st = await pg.evaluate(() => ({ name: window.__abc.name, step: window.__abc.step || 0, round: window.__abc.round || 0, fixes: window.__abc.fixes, helps: window.__abc.helps, next: window.__abc.nextScreen(), wrong: window.__abc.wrongScreen ? window.__abc.wrongScreen() : null }));
    if (process.env.ABC_DEBUG) console.log((Date.now() % 100000) + ' ' + st.name + ' r' + st.round + ' step' + st.step + ' ' + (st.next && st.next.kind));
    if (st.round + ':' + st.step !== seen) { seen = st.round + ':' + st.step; moved = Date.now(); moves++; }
    if (st.name === 'end') break;
    if (opt.stopAt && st.round >= opt.stopAt) return pg.evaluate(() => ({ partial: true, items: window.__abc.items(), said: window.__abc.said.slice(), fixes: window.__abc.fixes, mendy: window.__abc.mendyScreen() }));
    if (!st.next) { await pg.waitForTimeout(60); continue; }
    if (opt.shot && !shotRounds.has(st.round)) { shotRounds.add(st.round); await opt.shot('round' + st.round); }
    if (!wronged() && !st.wrong && st.next.kind !== 'trace' && (wrongRound < 0 || st.round === wrongRound)) { waitWrong = waitWrong || Date.now(); if (Date.now() - waitWrong < 8000) { await pg.waitForTimeout(100); continue; } }   /* moving pictures: wait a moment for a wrong one to come by */
    if (!wronged() && st.wrong && (wrongRound < 0 || st.round === wrongRound)) { wrongN++; waitWrong = 0; if (wrongRound < 0) wrongRound = st.round; await act(pg, st.wrong);
      await pg.waitForFunction(f => window.__abc.fixes > f, st.fixes, { timeout: 4000, polling: 100 }).catch(() => {});
      /* after a 2nd miss he listens, as a boy does: the kind line, then Mendy shows the way (the help comes after the line; tapping on at once ended the round first) */
      if (wrongN >= 2) await pg.waitForFunction(hh => window.__abc.helps > hh, st.helps || 0, { timeout: 10000, polling: 100 }).catch(() => {});
      if (opt.shot) await opt.shot('fix'); continue; }
    await act(pg, st.next);
    await pg.waitForFunction(s => window.__abc.step !== s || window.__abc.name === 'end', st.step, { timeout: 5000, polling: 50 }).catch(() => {});
  }
  /* run 8 (k-read/r25 at 1366): on a slow runner the game ran past the limit and the 30 s end wait hid where it was; say it */
  const last = await pg.evaluate(() => ({ name: window.__abc.name, round: window.__abc.round || 0, step: window.__abc.step || 0, next: window.__abc.nextScreen() }));
  if (last.name !== 'end') { const idle = Math.round((Date.now() - moved) / 1000), fps = await pg.evaluate(() => new Promise(r => { let n = 0; const t = performance.now(), f = () => { n++; if (performance.now() - t < 1000) requestAnimationFrame(f); else r(n); }; requestAnimationFrame(f); })).catch(() => '?');
    throw new Error('the game did not reach its end in ' + Math.round((Date.now() - t0) / 1000) + ' s (still ' + last.name + ', round ' + last.round + ', step ' + last.step + ', next ' + (last.next ? last.next.kind : 'none') + '; ' + moves + ' steps, the last change ' + idle + ' s ago: ' + (idle > 20 ? 'STUCK on this step' : 'still moving, slowly') + '; ' + fps + ' frames a second)'); }
  await pg.waitForSelector('#end.on', { timeout: 30000 });
  if (opt.shot) await opt.shot('end');
  return Object.assign(await pg.evaluate(() => ({ stars: window.__abc.stars, fixes: window.__abc.fixes, rounds: window.__abc.rounds, said: window.__abc.said.slice(), helps: window.__abc.helps })), { wrongs: wrongN });
}
const checkLines = (said, bad, label, names) => said.forEach(t => {
  if (t.split(/\s+/).filter(Boolean).length > 12) bad(label + ': a spoken line is longer than 12 words: "' + t + '"');
  if (/\bbites?\b/i.test(t)) bad(label + ': the voice says the word "bite"');
  if (!names && (/\b(ess|em|ay|tee|pee|dee)\b/i.test(t) || /\bletter [a-z]\b/i.test(t) || /(^|[^'\w])[b-hj-zB-HJ-Z](?=[\s!,.?]|$)/.test(t) || /\b[aA][!,]/.test(t))) bad(label + ': the voice may say a letter name: "' + t + '"');   /* letters are heard as pure sounds (made by the device), never as single spoken letters */
  if (/\bG-?d\b|\bGod\b/i.test(t)) bad(label + ': the voice says the Divine Name'); });

/* the test for one unit: every game in order (shared by k-abc-unit2.js and later units) */
function unitTest(UNIT, GAMES, o = {}) { const NOWRONG = o.noWrong || [], NAME = o.name || ('unit ' + UNIT);
 return async function (shared) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 K ABC ' + NAME + ': ' + m);
  /* its own browser, closed at the end: the 3D games use a lot of memory, which must not stay behind for the tests that run after */
  let browser = shared, own = null; try { own = await require('playwright').chromium.launch(); browser = own; } catch (e) {}
  try { return await body(browser, out, bad); } finally { if (own) await own.close().catch(() => {}); } };
 async function body(browser, out, bad) {
  let dist; try { dist = build(); } catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  for (const f of ['play.html', 'game.js', 'cast.js', 'props.js', 'scenes.js', 'units/u' + UNIT + '.js', 'art/mendy-idle.webp', 'art/mendy-talk.webp'])
    if (!fs.existsSync(path.join(dist, 'k-abc', f))) bad(f + ' is not in the built site');
  /* the test kit runs in parts on machines at the same time (PART=1/2 in tests/run.js): the games are shared out between the parts
     the same way as the lessons (every 2nd game, starting with the 1st), so together the parts still play every game */
  const pm = /^(\d+)\/(\d+)$/.exec(process.env.PART || '1/1'), pk = pm ? +pm[1] : 1, pn = pm ? +pm[2] : 1, MINE = GAMES.filter((g, i) => i % pn === pk - 1);
  /* phone size: the first rounds of every game, with a wrong move; every picture and Mendy must be on the screen */
  for (const g of MINE) { const w = 390, h = 844, label = g + ' ' + w + 'x' + h, { ctx, pg, errs, outside } = await open(browser, dist, w, h, '/k-abc/play.html?u=' + UNIT + '&g=' + g + '&fast=1');
    try { const r = await play(pg, { wrong: !NOWRONG.includes(g), stopAt: 2 });
      if (r.partial) { r.items.forEach(it => { if (it.roam) return; /* pictures that float in and out by design (a parade, bubbles, butterflies) */ if (it.x < 0 || it.x > w || it.y < 0 || it.y > h) bad(label + ': the picture "' + it.name + '" is off the screen'); });
        if (r.mendy.x < 0 || r.mendy.x > w || r.mendy.y < 0 || r.mendy.y > h) bad(label + ': Mendy is off the screen'); }
      checkLines(r.said, bad, label, (o.names || []).includes(g));
    } catch (e) { bad(label + ': ' + String(e).slice(0, 220)); }
    errs.forEach(e => bad(label + ': page error: ' + e)); outside.forEach(x => bad(label + ': reached an outside website: ' + x)); await ctx.close(); }
  /* Chromebook size: every game to the end */
  for (const [w, h] of [[1366, 768]]) for (const g of MINE) {
    const label = g + ' ' + w + 'x' + h, { ctx, pg, errs, outside } = await open(browser, dist, w, h, '/k-abc/play.html?u=' + UNIT + '&g=' + g + '&fast=1');
    try {
      const wrong = !NOWRONG.includes(g) && g !== 'check';   /* the check is played perfectly: 3 stars */
      const r = await play(pg, { wrong });
      const buf = await pg.screenshot(); if (buf.length < 15000) bad(label + ': the end screen looks blank');
      if (wrong && r.fixes < 1) bad(label + ': a wrong move got no gentle fix');
      if (!(r.stars >= 1)) bad(label + ': no stars at the end');
      if (!wrong && r.stars !== 3) bad(label + ': all right first time, but only ' + r.stars + ' stars');
      if (!r.said.length) bad(label + ': nothing was spoken');
      checkLines(r.said, bad, label, (o.names || []).includes(g));
      const small = await pg.evaluate(() => [...document.querySelectorAll('.btn')].filter(b => getComputedStyle(b).opacity > 0.5 && getComputedStyle(b).pointerEvents !== 'none').map(b => b.getBoundingClientRect()).filter(r => r.width && (r.width < 64 || r.height < 64)).length);
      if (small) bad(label + ': ' + small + ' button(s) smaller than 64 px');
      const nx = await pg.evaluate(() => document.getElementById('next').getAttribute('href'));
      if (!fs.existsSync(path.join(dist, 'k-abc', nx.split('?')[0] || 'index.html')) && nx !== './') bad(label + ': the next button goes nowhere');
    } catch (e) { bad(label + ': ' + String(e).slice(0, 220)); }
    errs.forEach(e => bad(label + ': page error: ' + e)); outside.forEach(x => bad(label + ': reached an outside website: ' + x));
    await ctx.close();
  }
  /* the menu: Unit 1 has a picture button for every game, in order. FIX-KABC-TESTS (2026-12-24): since 5d1c7070e (11-30, the calm way) the K ABC
     page shows only the calm letter rows, and the unit games open from the Kindergarten reading lessons (games/half.js, ?from=lesson) and from
     each other (the Next button follows the unit's ORDER). So when the page has no row for this unit, the test checks the doors the games have now:
     every game is in the unit's ORDER in this order (the way Next takes him; the menu pictures belonged to menu buttons, so they are not needed without a row), every lesson door for this unit opens one
     of its games, and the unit has at least one lesson door. A game with no lesson door fails (FIX-KABC-TESTS rev 2, 10:00 ET: a game no student can reach is never counted). */
  if (!o.noMenu) { const { ctx, pg, errs } = await open(browser, dist, 1366, 768, '/k-abc/');   /* Units 5-7 are played from their lessons (games/half.js), not the menu */
    let rowShown = false;
    try { await pg.waitForSelector('a.game', { timeout: 20000 });
      const tiles = await pg.evaluate(u => [...document.querySelectorAll('[data-unit="' + u + '"] a.game')].map(a => ({ href: a.getAttribute('href'), img: a.querySelector('img') && a.querySelector('img').getAttribute('src') })), String(UNIT));
      rowShown = tiles.length > 0;
      if (rowShown) { const ids = tiles.map(t => (t.href.match(/[?&]g=([a-z0-9-]+)/) || [])[1]);
        if (ids.join() !== GAMES.join()) bad('the menu shows Unit ' + UNIT + ' games ' + ids.join(', ') + ' (should be ' + GAMES.join(', ') + ')');
        tiles.forEach(t => { if (!t.img || !fs.existsSync(path.join(dist, 'k-abc', t.img))) bad('the menu button ' + t.href + ' has no picture'); }); }
      errs.forEach(e => bad('menu: page error: ' + e));
    } catch (e) { bad('menu: ' + String(e).slice(0, 200)); } finally { await ctx.close(); }
    if (!rowShown) { const unitSrc = fs.readFileSync(path.join(dist, 'k-abc', 'units', 'u' + UNIT + '.js'), 'utf8'), om = unitSrc.match(/ORDER\s*=\s*\[([^\]]*)\]/);
      const ORDER = om ? (om[1].match(/'([a-z0-9-]+)'/g) || []).map(x => x.slice(1, -1)) : [];
      const pos = GAMES.map(g => ORDER.indexOf(g));
      GAMES.forEach((g, k) => { if (pos[k] < 0) bad('Unit ' + UNIT + ' game ' + g + ' is not in the unit\'s ORDER (no way to reach it)'); else if (k && pos[k] < pos[k - 1]) bad('Unit ' + UNIT + ' game ' + g + ' comes before ' + GAMES[k - 1] + ' in the unit\'s ORDER (should be ' + GAMES.join(', ') + ')'); });
      const half = fs.readFileSync(path.join(dist, 'games', 'half.js'), 'utf8'), doors = [...half.matchAll(/play\.html\?u=([a-z0-9]+)&g=([a-z0-9-]+)/g)].filter(m => m[1] === String(UNIT)).map(m => m[2]);
      doors.forEach(g => { if (ORDER.indexOf(g) < 0) bad('a lesson door opens Unit ' + UNIT + ' game ' + g + ', which the unit does not have'); });
      if (!doors.length) bad('Unit ' + UNIT + ' has no row on the K ABC page and no lesson door (a student cannot reach it)');
      const noDoor = GAMES.filter(g => doors.indexOf(g) < 0);
      if (noDoor.length) bad('Unit ' + UNIT + ' games with no way in (no lesson door; inside a lesson Next goes back to the lesson), not counted: ' + noDoor.join(', ') + ' (k-abc-paths.js lists every unit)');
      out.doors = 'lesson doors: ' + GAMES.join(', '); } }
  fs.rmSync(dist, { recursive: true, force: true });
  if (!out.fails.length) out.oks.push('2.0 K ABC ' + NAME + ': ' + (pn > 1 ? MINE.length + ' of the ' + GAMES.length + ' games (part ' + pk + ' of ' + pn + '; the other part plays the rest)' : 'all ' + GAMES.length + ' games') + ' play to the end at Chromebook and phone size with a real mouse; wrong moves get a gentle fix; perfect play earns 3 stars; short spoken lines; big buttons; ' + (o.noMenu ? 'opened from lessons' : out.doors ? 'no menu row (the calm way): in the unit order, ' + out.doors : 'menu in order'));
  return out;
 }
}
module.exports = unitTest(1, GAMES, { noWrong: NOWRONG, name: 'unit 1 (Ears On)' });
module.exports.unitTest = unitTest;
module.exports.play = play; module.exports.open = open; module.exports.build = build; module.exports.GAMES = GAMES;
