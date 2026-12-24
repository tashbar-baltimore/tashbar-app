/* 2.0 TEST: The Trail Riders (v2/app/games/trail/), the dirt-bike trail (seat G-MOTO), played as a made-up student.
   1. The bank: every level names a built lesson and a skill; every item has 3 different boards with its key among them; the two wrong
      boards are each a named mistake with a WHY line of at most 10 words and a teaching for that mistake ("How to do it" when it comes
      twice); a smaller answer lands short and a bigger one overshoots; the item on the page never holds which board is right.
   2. The page: builds v2/, plays a run of Ribbon Ridge at 1366x768 to the end card, with the SAME mistake twice (the second opens the
      teaching for it); then 4 jumps at 390x844. No page errors; nothing wider than the screen. SHOTS=<dir> saves a picture of each screen.
   3. Chapter 2 (The High Trail): 3 jumps of H4 at 390x844 from its ?lv= link.
   Run alone: node v2/tests/trail.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'trail');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  /* ---------- 1. the bank ---------- */
  const win = {}; win.window = win; ['bank.js', 'help.js'].forEach(f => new Function('window', fs.readFileSync(path.join(D, f), 'utf8'))(win));
  const B = win.TRAILBANK, H = win.TRAILHELP; let n = 0, bad = 0;
  B.levels.forEach(l => {
    if (!fs.existsSync(path.join(R, 'v2', 'app', l.lesson + '.html'))) out.fails.push('Trail ' + l.id + ': no lesson page ' + l.lesson);
    if (!l.skill) out.fails.push('Trail ' + l.id + ': no skill code');
    if (l.items.length < 30) out.fails.push('Trail ' + l.id + ': only ' + l.items.length + ' items');
    if (!H.steps(l.id).length) out.fails.push('Trail ' + l.id + ': no How to do it');
    l.items.forEach((d, i) => { n++; const it = B.item(l.id, i), a = B.judge(l.id, i, '').right, tag = 'Trail ' + l.id + '#' + i + ' (' + d.t + ' ' + a + ')';
      const f0 = out.fails.length;
      if (/"right"|"v":/.test(JSON.stringify(it))) out.fails.push(tag + ': the item on the page holds its key');
      if (it.keys.length !== 3 || new Set(it.keys).size !== 3) out.fails.push(tag + ': boards ' + it.keys.join(' / '));
      if (it.keys.indexOf(a) < 0) out.fails.push(tag + ': the right answer is not a board');
      if (!B.judge(l.id, i, a).ok) out.fails.push(tag + ': the judge says its own key is wrong');
      if (!H.prompt(it).say || !H.prompt(it).html) out.fails.push(tag + ': no prompt');
      it.keys.filter(k => k !== a).forEach(k => { const j = B.judge(l.id, i, k), w = d.wrong.find(x => x.key === k);
        if (!j.slip || j.slip === 'other') out.fails.push(tag + ': board ' + k + ' is not a named mistake');
        if (String(j.why).split(/\s+/).length > 10) out.fails.push(tag + ': WHY over 10 words: ' + j.why);
        if (!H.teach(l.id, j.slip)) out.fails.push(tag + ': no teaching for the mistake ' + j.slip);
        if (!isNaN(w.v) && !isNaN(d.right.v) && j.land !== (w.v > d.right.v ? 'over' : 'short')) out.fails.push(tag + ': board ' + k + ' lands ' + j.land); });
      if (out.fails.length > f0) bad++; });
  });
  if (!bad) out.oks.push('Trail bank: ' + n + ' items in ' + B.levels.length + ' levels, every wrong board a named mistake with its line and teaching');
  /* the lesson-side lines: each lesson that half.js sends here opens a level that exists */
  try { const hs = fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'half.js'), 'utf8'); (hs.match(/'[^']+': \{ game: 'trail'[^}]*\}/g) || []).forEach(line => {
    const lv = (line.match(/lv: '([^']+)'/) || [])[1]; (lv || '').split(',').filter(Boolean).forEach(x => { if (!B.level(x)) out.fails.push('Trail half.js: no level ' + x + ' (' + line.slice(0, 60) + ')'); }); }); } catch (e) {}

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2trail-')), SHOTS = process.env.SHOTS;
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Trail: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
  async function play(w, h, jumps, full, lv) {
    const tag = 'Trail ' + w + 'x' + h + (lv ? ' ' + lv : ''), ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    const shot = async (nm) => { if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'trail-' + w + '-' + nm + '.png') }); };
    try {
      if (lv) await pg.goto('http://v2.test/games/trail/index.html?lv=' + lv);   /* a High Trail level straight from its link */
      else { await pg.goto('http://v2.test/games/trail/index.html'); await pg.waitForSelector('.tr-title #go', { timeout: 60000 }); await shot('title');
      await pg.click('#go'); await pg.waitForSelector('.gk-open, .gk-opening, .tr-mapcard', { timeout: 20000 });
      for (let k = 0; k < 6 && !(await pg.$('.tr-mapcard')); k++) { const s = await pg.$('.gk-skip, .gk-open button, .gk-opening button'); if (s) await s.click().catch(() => {}); await pg.waitForTimeout(500); }
      await pg.waitForSelector('.tr-mapcard #go', { timeout: 20000 }); await shot('map');
      await pg.click('.tr-mapcard #go'); }
      /* GAME LOOP FIRST: he rides it himself. Nothing moves until he holds Ride; then the robot holds → like a boy */
      await pg.waitForSelector('#ridebtn', { timeout: 20000 }); await pg.waitForTimeout(4200);
      const sat = await pg.evaluate(() => window.__trail.W.speedNow());
      if (sat > 0.3) out.fails.push(tag + ': the bike rode by itself (speed ' + sat.toFixed(1) + ') before he held Ride'); else out.oks.push(tag + ': the bike waits until he holds Ride');
      const pads = await pg.evaluate(() => [...document.querySelectorAll('.tr-pad:not([hidden])')].map(b => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); }));
      if (pads.length !== 2 || pads.some(x => x < 44)) out.fails.push(tag + ': Ride and Hop buttons missing or under 44px: ' + JSON.stringify(pads));
      await pg.keyboard.down('ArrowRight');
      let done = 0, misses = 0, slip = null, taught = false;
      while (done < jumps) {
        const st = await pg.waitForFunction(() => { if (!window.__trail) return 0; const s = window.__trail.state(); return (s.armed && document.querySelector('.tr-board:not(:disabled)')) || document.querySelector('.tr-end, .gk-pay') ? 1 : 0; }, null, { timeout: 60000 });
        if (await pg.$('.tr-end, .gk-pay')) break;
        const c = await pg.evaluate(() => { const s = window.__trail.state(), B = window.__trail.B, right = B.judge(s.cur.lv, s.cur.i, '').right;
          return { keys: s.cur.keys, right, slips: s.cur.keys.map(k => k === right ? null : B.judge(s.cur.lv, s.cur.i, k).slip), again: false }; });
        let pick = c.keys.indexOf(c.right);
        if (full && misses < 2 && done >= 1) { const j = c.slips.findIndex(s => s && (slip == null || s === slip)); if (j >= 0) { pick = j; slip = c.slips[j]; misses++; } }
        if (done === 0) await shot('wait');
        await pg.click('.tr-board[data-i="' + pick + '"]'); done++;
        if (pick !== c.keys.indexOf(c.right)) {
          await pg.waitForSelector('.gk-miss .gk-gotit, #why:not([hidden]) #gotit', { timeout: 30000 }); await shot('miss' + misses);
          if (await pg.$('#why:not([hidden]) #gotit')) { taught = true; await pg.click('#why #gotit'); } else await pg.click('.gk-miss .gk-gotit');
        }
      }
      if (full) {
        if (misses === 2 && taught) out.oks.push(tag + ': the same mistake twice (' + slip + ') opens its teaching'); else out.fails.push(tag + ': same mistake twice: misses ' + misses + ', teaching ' + taught);
        for (const t1 = Date.now() + 420000; Date.now() < t1 && !(await pg.$('.tr-end'));) {
          if (await pg.$('.gk-pay .gk-payok')) { await shot('payoff'); await pg.click('.gk-pay .gk-payok'); break; }
          const ok = await pg.evaluate(() => { const s = window.__trail.state(); if (!s.armed || !document.querySelector('.tr-board:not(:disabled)')) return false; const r = window.__trail.B.judge(s.cur.lv, s.cur.i, '').right; window.__trail.choose(s.cur.keys.indexOf(r)); return true; });
          await pg.waitForTimeout(ok ? 1500 : 800); const m = await pg.$('.gk-miss .gk-gotit'); if (m) await m.click().catch(() => {});
        }
        await pg.waitForSelector('.tr-end', { timeout: 60000 }).catch(() => {}); await shot('end');
        if (!await pg.$('.tr-end')) out.fails.push(tag + ': no end card'); else out.oks.push(tag + ': a full run plays to the end card');
      }
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push(tag + ': wider than the screen');
      const small = await pg.evaluate(() => [...document.querySelectorAll('.tr-board')].filter(b => { const r = b.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).length);
      if (small) out.fails.push(tag + ': ' + small + ' ramp boards smaller than 44 px');
      if (errs.length) out.fails.push(tag + ': page errors: ' + errs.slice(0, 3).join(' | ')); else out.oks.push(tag + ': ' + done + ' jumps, no page errors');
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200) + (errs.length ? ' (page: ' + errs[0] + ')' : '')); }
    await ctx.close();
  }
  await play(1366, 768, 6, true);
  await play(390, 844, 4, false);
  await play(390, 844, 3, false, 'H4');   /* chapter 2, The High Trail, on a phone */
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
