/* v2/tests/focus-cart.js: THE FRUIT CART (row C-FOCUS) and the shared focus parts (v2/app/stage/focus.js), by docs/games/FOCUS-TRAINING.md.
   Bank (no browser): every row of every level has exactly one right gate (THE JUDGE), the look-alikes are real mistakes with a reason of
   10 words or fewer, the lessons' numbers (times3: no 1 × 8); the pressure dial: no pressure before 8 of the first 10, up after 4 right,
   down after misses, "stuck" at the easiest step; no ADHD or health words in the game or the shared parts.
   Page (browser): plays rows at 1366x768 and 390x844 by steering, a right catch pays the preview jar, a look-alike shows its reason, the
   calm way (steering and speed off) catches by a tap. Run alone: node v2/tests/focus-cart.js */
const path = require('path'), fs = require('fs'), vm = require('vm'), cp = require('child_process'), os = require('os');
const R = path.join(__dirname, '..', '..'), APP = path.join(R, 'v2', 'app');
function load() {
  const w = { Math, console, location: { search: '' }, addEventListener() {}, document: { addEventListener() {} }, localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} } }; w.window = w; vm.createContext(w);
  for (const f of ['games/sky-bridges/bank.js', 'stage/focus.js', 'games/focus-cart/bank.js']) vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), w);
  return w;
}
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, w = load(), B = w.CARTBANK, F = w.FOCUS;
  /* 1. the bank */
  let rows = 0, bad = [];
  for (const l of B.levels) {
    if (!l.count) bad.push(l.id + ': no facts');
    for (let i = 0; i < l.count; i++) { const it = B.item(l.id, i);
      if (Math.min(it.a, it.b) < ({ T2: 2, T3: 3 }[l.id] || 0)) bad.push(l.id + ' ' + it.a + ' × ' + it.b + ': not the lesson\'s numbers');
      for (const [n, c] of [[1, 1], [2, 2], [2, 3]]) { const r = B.row(l.id, i, n, c); rows++;
        const right = r.filter(o => B.judge(l.id, i, o.v).ok);
        if (right.length !== 1 || Number(right[0].v) !== it.a * it.b) bad.push(l.id + ' ' + it.a + ' × ' + it.b + ': ' + right.length + ' right gates');
        if (new Set(r.map(o => o.v)).size !== r.length) bad.push(l.id + ' ' + it.a + ' × ' + it.b + ': two gates the same');
        if (r.length !== n + 1) bad.push(l.id + ' ' + it.a + ' × ' + it.b + ': ' + (r.length - 1) + ' look-alikes, wanted ' + n);
        r.filter(o => o.why).forEach(o => { if (o.why.split(/\s+/).length > 10) bad.push('reason too long: ' + o.why); }); } } }
  if (bad.length) out.fails.push('Downhill Run bank: ' + bad.slice(0, 5).join(' | ')); else out.oks.push(`Downhill Run bank: ${B.levels.length} levels, ${rows} rows, one right gate each, real look-alikes with short reasons`);
  /* the look-alikes for the other signs (C-SKI uses them) are never the answer */
  const lb = [];
  for (const [a, b, op, r] of [[38, 5, '+', 43], [42, 7, '-', 35], [56, 8, '÷', 7], [7, 8, '×', 56]]) { const L = F.lures({ a, b, op, right: r });
    if (L.length < 3 || L.some(x => x.v === r)) lb.push(`${a} ${op} ${b}`); }
  if (op54() !== true) lb.push('7 × 8 has no 54');
  function op54() { return F.lures({ a: 7, b: 8, op: '×', right: 56 }).some(x => x.v === 54); }
  if (lb.length) out.fails.push('FOCUS.lures: ' + lb.join(', ')); else out.oks.push('FOCUS.lures: 3+ real mistakes for +, −, ×, ÷, never the answer (54 for 7 × 8)');
  /* 2. the pressure dial */
  const P = F.pressure({ steps: [{}, {}, {}], every: 4, warm: { first: 10, need: 8 } }), pb = [];
  for (let k = 0; k < 9; k++) P.answer(true); if (P.step !== 0) pb.push('pressure before the warm-up ended');
  P.answer(true); for (let k = 0; k < 4; k++) P.answer(true); if (P.step !== 1) pb.push('no step up after 4 right');
  for (let k = 0; k < 4; k++) P.answer(k % 2 === 0); if (P.step !== 0) pb.push('no step down after 2 of 4');
  let stuck = false; for (let k = 0; k < 5; k++) stuck = P.answer(false).stuck || stuck; if (!stuck) pb.push('no "How to do it" after 3 of 5 missed at the easiest step');
  if (pb.length) out.fails.push('FOCUS.pressure: ' + pb.join(', ')); else out.oks.push('FOCUS.pressure: easy until 8 of 10, up after 4 right, down after misses, "How to do it" when stuck');
  /* 3. what we may say: never a health claim (FOCUS-TRAINING "What we may say") */
  const words = /\bADHD\b|attention (problem|disorder|deficit)|\btreat(s|ment)?\b|\btherap|\bdiagnos|\bcure\b/i, hits = [];
  for (const f of ['games/focus-cart/game.js', 'games/focus-cart/index.html', 'games/focus-cart/classic.html', 'games/focus-cart/cart.css', 'games/focus-cart/run.js', 'games/focus-cart/forms.js', 'games/focus-cart/run.css']) {
    const t = fs.readFileSync(path.join(APP, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''); if (words.test(t)) hits.push(f + ': ' + t.match(words)[0]); }
  if (hits.length) out.fails.push('Downhill Run words: ' + hits.join(', ')); else out.oks.push('Downhill Run words: no health or ADHD words on any screen');
  if (!browser) return out;
  /* 4. the page, as a student */
  const site = fs.mkdtempSync(path.join(os.tmpdir(), 'fc-'));
  cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: site }), stdio: 'ignore' });
  const http = require('http'), srv = http.createServer((q, s) => { let f = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
    fs.readFile(f, (e, d) => { if (e) { s.statusCode = 404; return s.end(); } s.setHeader('Content-Type', { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' }[path.extname(f)] || 'application/octet-stream'); s.end(d); }); });
  await new Promise(r => srv.listen(0, r)); const base = 'http://localhost:' + srv.address().port;
  try {
    for (const [W, H, q] of [[1366, 768, ''], [390, 844, ''], [1366, 768, '&steer=0&speed=0']]) {
      const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
      pg.on('pageerror', e => errs.push(e.message));
      await pg.goto(base + '/games/focus-cart/classic.html?lv=T3&skip=1&fresh=1' + q);
      await pg.waitForSelector('.st-go:not([disabled])', { timeout: 15000 }); await pg.click('.st-go');
      const tag = W + 'x' + H + (q ? ' calm way' : ''), got = [];
      for (let k = 0; k < 3; k++) {
        await pg.waitForFunction(() => window.__fc.G.row && !window.__fc.G.row.done, null, { timeout: 15000 });
        const row = await pg.evaluate(() => window.__fc.row()), f = await pg.evaluate(() => window.__fc.fact()), wantRight = k < 2;
        const pick = row.find(o => (Number(o.v) === f.a * f.b) === wantRight);
        if (q) await pg.click(`.fc-crate[data-v="${pick.v}"]`, { force: true }); else await pg.evaluate(l => window.__fc.steer(l), pick.lane);
        await pg.waitForFunction(() => window.__fc.G.row && window.__fc.G.row.done, null, { timeout: 15000 });
        got.push(await pg.evaluate(() => ({ cents: window.STAGE.cents, why: (document.querySelector('.fc-why b') || {}).textContent || '', trick: (document.querySelector('.fc-trick') || {}).textContent || '' })));
        await pg.waitForTimeout(1900);
      }
      const p = [];
      if (got[1].cents !== 2 * 2) p.push('2 right catches paid ' + got[1].cents + '¢ in the preview jar, not 4¢ (a game pays 2¢ a right answer, src/V2Money.js)');
      if (!got[2].why) p.push('a look-alike showed no reason');
      if (!got[0].trick && !got[1].trick) p.push('a quick right steer played no zoom trick');
      if (errs.length) p.push('errors: ' + errs.slice(0, 2).join(' | '));
      if (p.length) out.fails.push('Downhill Run ' + tag + ': ' + p.join('; ')); else out.oks.push(`Downhill Run ${tag}: 2 quick right catches (4¢ preview, trick "${got[0].trick || got[1].trick}"), a look-alike shows "${got[2].why}"`);
      await ctx.close();
    }
  } finally { srv.close(); fs.rmSync(site, { recursive: true, force: true }); }
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); })();
