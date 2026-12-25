const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'royal-quest');

const KEYS = function () {
  window.__k = (code, up) => dispatchEvent(new KeyboardEvent(up ? 'keyup' : 'keydown', { code, bubbles: true }));
  /* the choice he means (right, or a planned wrong one): a number key walks him there and chooses */
  window.__pick = (c, wrong) => {
    if (c.m === 'mill') { const want = wrong ? c.placed + 1 : c.placed; const i = c.crates.findIndex((x) => !x.done && x.r === Math.min(3, want)); __k('Digit' + (i + 1)); return; }
    const i = wrong ? [0, 1, 2, 3].find((x) => x !== c.ans && x < c.opts) : c.ans; __k('Digit' + (i + 1));
  };
};
const BOT = async function (opts) {
  const E = window.__royal, miss = opts.miss || {}, out = { asked: 0, missed: [], gotit: 0, how: 0, jumps: 0, walked: 0 };
  let last = null, seen = {}, holding = false, wrongOn = null;
  for (let g = 0; g < 30000; g++) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    const how = document.querySelector('#howok'); if (how) { how.click(); out.how++; }
    const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) { gm.click(); out.gotit++; }
    const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click();
    const s = E.state();
    if (s && s.phase === 'walk') { if (!holding) { __k('ArrowRight'); holding = true; out.walked++; }
      const f = s.obs.find((o) => o.x - s.x > 30 && o.x - s.x < 60); if (f && s.h === 0) { __k('ArrowUp'); __k('ArrowUp', true); out.jumps++; } }
    else if (holding) { holding = false; __k('ArrowRight', true); }
    if (s && s.cur && !s.cur.model && !s.cur.shown && s.phase === 'ask' && !s.busy && s.goal == null && !document.querySelector('.gk-miss')) {
      const key = JSON.stringify(s.cur) + s.si; if (key !== last) { last = key; out.asked++; const c = s.cur;
        const fresh = !c.tries && (c.m !== 'mill' || !c.placed), nth = (c.coach || c.practice || !fresh) ? -1 : (seen[c.m] = (seen[c.m] || 0) + 1), bad = nth > 0 && miss[c.m] === nth;
        if (bad) { out.missed.push(c.m + ':' + c.k); wrongOn = key; } __pick(c, bad); } }
    E.step(0.1); if (g % 20 === 0) await new Promise((r) => setTimeout(r, 10));
  }
  __k('ArrowRight', true);
  return out;
};
/* run until the current stop of the wanted kind is open (answering the others right) */
const UNTIL = async function (want) {
  const E = window.__royal; let last = null;
  for (let g = 0; g < 8000; g++) {
    const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click();
    const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) gm.click();
    const s = E.state(); if (!s) return null;
    if (s.cur && !s.cur.model && !s.cur.shown && s.phase === 'ask' && !s.busy && s.goal == null && !document.querySelector('.gk-miss')) {
      if (want(s.cur)) return s;
      const k = JSON.stringify(s.cur) + s.si; if (k !== last) { last = k; __pick(s.cur, false); } }
    E.step(0.1); if (g % 40 === 0) await new Promise((r) => setTimeout(r, 5));
  }
  return null;
};

module.exports = async function (browser) { const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2rq-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Royal Quest: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        errs.push('missing file ' + u.pathname); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.__royalManual = true; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://v2.test/games/royal-quest/index.html?skipopen=1'); await pg.waitForFunction(() => window.__royal && document.querySelector('#go'), null, { timeout: 90000 });
    await pg.evaluate(KEYS); await pg.evaluate(`window.__UNTIL = ${UNTIL.toString()}`);
    return { ctx, pg, errs };
  };
  const allErrs = [];
  const SH = '/tmp/claude-0/s/625915933090/scratchpad/rq2shots/'; fs.mkdirSync(SH, { recursive: true });
  for (const [w, h, t] of [[1366, 768, false], [390, 844, true]]) {
    const { ctx, pg, errs } = await page(w, h, t); await pg.screenshot({ path: SH + w + '-0-map.png' });
    for (const m of ['gate', 'road', 'mill']) {
      await pg.evaluate((m) => { window.__royal.begin(m); for (let i = 0; i < 25; i++) window.__royal.step(0.1); }, m); await pg.waitForTimeout(300); await pg.screenshot({ path: SH + w + '-' + m + '-1walk.png' });
      const s = await pg.evaluate(async () => { const s = await __UNTIL((c) => !c.coach); return s && { q: s.cur.q, k: s.cur.k, opts: s.cur.opts, s: s.cur.s }; });
      await pg.waitForTimeout(300); await pg.screenshot({ path: SH + w + '-' + m + '-2ask.png' }); out.oks.push(w + ' ' + m + ' ask: ' + JSON.stringify(s).slice(0, 300));
      const txt = await pg.evaluate(async () => { const c = window.__royal.state().cur; __pick(c, true); for (let g = 0; g < 200 && !document.querySelector('.gk-miss'); g++) { window.__royal.step(0.05); await new Promise((r) => setTimeout(r, 5)); } return (document.querySelector('.gk-miss') || {}).innerText || 'no miss card'; });
      await pg.waitForTimeout(300); await pg.screenshot({ path: SH + w + '-' + m + '-3miss.png' }); out.oks.push(w + ' ' + m + ' miss: ' + txt.replace(/\s+/g, ' ').slice(0, 200));
    }
    out.oks.push(w + ' errs ' + errs.join('|')); await ctx.close(); }
  return out; };
