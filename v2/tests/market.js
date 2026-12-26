/* 2.0 TEST: Market Street (v2/app/games/market/), the game for time, money, measurement, geometry and data, played as a made-up boy.
   1. The bank: one level per lesson, in skill order, each with its lesson page and skill code; 400 errands made per level: every pick
      shows 3 different choices and the judge says yes to exactly one; every clock errand is right only at its own hands; every pay is
      right for the fewest coins and wrong for one cent more or less.
   2. The page: builds v2/, opens a shop the way a lesson does (?skill=...&from=lesson), plays the opening and the whole run at 1366x768
      with 2 misses on purpose, and the first 3 errands at 390x844. Checks: no page errors; a miss rolls the wagon back one shop and shows
      the bar; a new errand comes; the run ends on the payoff and the end card; "Back to the lesson" posts half-done; one pay (preview) per
      first-try right; nothing wider than the screen. MK_SHOTS=<dir> saves pictures.
   K1-MARKET: the runs here open with ?pre=0 (the street as before); the K pre-reader street (Watch me, Together) is tested in v2/tests/market-pre.js.
   Run alone: node v2/tests/market.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'market');
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.MARKETBANK, bad = [];
  const T = B.T;
  B.levels.forEach((l, n) => {
    if (l.n !== n) bad.push(l.id + ' out of order');
    if (!fs.existsSync(path.join(R, 'v2', 'app', l.lesson + '.html'))) bad.push(l.id + ': no lesson page ' + l.lesson);
    else if (l.skill.indexOf('MKT.') !== 0 && fs.readFileSync(path.join(R, 'v2', 'app', l.lesson + '.js'), 'utf8').indexOf(l.skill) < 0) bad.push(l.id + ': ' + l.lesson + ' is not ' + l.skill);
    for (let r = 0; r < 50; r++) for (let k = 0; k < 8; k++) { const e = l.make(k), t = l.id + '#' + k + ' ' + JSON.stringify(e);
      if (!e.ask || e.ask.split(/\s+/).length > 8) bad.push(t + ': no ask, or more than 8 words');
      if ((e.kind === 'pay' && !e.change) || e.kind === 'count') {   /* MKT-DIME: How to do it is this errand's own, and true */
        const st = e.kind === 'pay' ? B.paySteps(e.n, !!e.coinset) : B.countSteps(e.coins), tx = st.join(' '), tot = e.kind === 'pay' ? e.n : B.sum(e.coins);
        const nums = (tx.match(/(?:Dimes|Quarters|Nickels|Pennies|A dime|A quarter|A nickel|A penny): [\d, ]+/g) || []).map(g => g.replace(/^[^:]+: /, '').split(', ').map(Number));
        const flat = [].concat(...nums); if (flat[flat.length - 1] !== tot || flat.some((x, i) => i && x <= flat[i - 1])) bad.push(t + ': How to do it does not count up to ' + tot + ': ' + tx);
        if (e.kind === 'pay' && e.n < 10 && /Dimes:|A dime:/.test(tx)) bad.push(t + ': a dime for a price under 10¢: ' + tx);
        if (/10, 20, 30/.test(tx) && tot < 30) bad.push(t + ': the old made-up 10, 20, 30: ' + tx); }
      if (e.kind === 'len') { if (new Set(e.lens).size !== 3) bad.push(t + ': two ribbons the same length');
        const yes = [0, 1, 2].filter(i => B.judge(e, i).ok); if (yes.length !== 1) bad.push(t + ': ' + yes.length + ' ribbons judged right'); }
      else if (e.kind === 'tread' || e.kind === 'count') { if (new Set(e.opts.map(String)).size !== 3) bad.push(t + ': not 3 different choices');
        const yes = e.opts.filter(o => B.judge(e, String(o)).ok); if (yes.length !== 1) bad.push(t + ': ' + yes.length + ' choices judged right');
        if (e.kind === 'count' && e.opts.some(o => o <= 0)) bad.push(t + ': a choice of 0 or less'); }
      else if (e.kind === 'tset') { let n = 0; for (let h = 1; h <= 12; h++) for (let m = 1; m <= 12; m++) if (B.judge(e, { hour: h, min: m }).ok) n++;
        if (n !== 1) bad.push(t + ': ' + n + ' clock settings judged right');
        if (!B.judge(e, { hour: e.h, min: B.MP(e.m) }).ok) bad.push(t + ': the right hands are judged wrong'); }
      else if (e.kind === 'put') { const yes = e.slots.filter(c => B.judge(e, c).ok); if (!yes.length || yes.length > 2 || (yes.length === 2 && e.w !== 'beside')) bad.push(t + ': ' + yes.length + ' spots judged right');
        if (e.apples.some(c => B.judge(e, c).ok)) bad.push(t + ': an apple spot judged right'); if (e.slots.length < 3) bad.push(t + ': fewer than 3 open spots'); }
      else if (e.kind === 'units') { for (let c = 1; c <= 12; c++) if (B.judge(e, c).ok !== (c === e.n)) bad.push(t + ': ' + c + ' cubes judged wrongly'); }
      else if (e.kind === 'diff') { if (new Set(e.opts).size !== 3 || e.opts.some(o => o <= 0)) bad.push(t + ': not 3 different choices above 0');
        const yes = e.opts.filter(o => B.judge(e, String(o)).ok); if (yes.length !== 1) bad.push(t + ': ' + yes.length + ' choices judged right'); }
      else if (e.kind === 'sides') { if (new Set(e.shapes.map(x => x.n)).size !== 3) bad.push(t + ': two signs with the same number of sides');
        const yes = [0, 1, 2].filter(i => B.judge(e, i).ok); if (yes.length !== 1) bad.push(t + ': ' + yes.length + ' signs judged right'); }
      else if (e.kind === 'graph' && e.q === 'set') { for (let y = 1; y <= 9; y++) if (B.judge(e, y).ok !== (y === e.n)) bad.push(t + ': the picture ' + y + ' judged wrongly'); }
      else if (e.kind === 'sname' || e.kind === 'graph') { if (new Set(e.opts.map(String)).size !== 3) bad.push(t + ': not 3 different choices');
        const yes = e.opts.filter(o => B.judge(e, String(o)).ok); if (yes.length !== 1) bad.push(t + ': ' + yes.length + ' choices judged right');
        if (e.kind === 'sname' && e.shape.name === 'square' && e.opts.indexOf('rectangle') >= 0) bad.push(t + ': a square with rectangle offered');
        if (e.kind === 'graph' && (new Set(e.v).size !== e.v.length || e.opts.some(o => typeof o === 'number' && o <= 0))) bad.push(t + ': graph columns not all different, or a choice of 0'); }
      else if (e.kind === 'pay') { const f = B.fewest(e.n); if (!B.judge(e, f).ok) bad.push(t + ': the fewest coins judged wrong');
        if (B.judge(e, f.concat('p')).ok || B.judge(e, f.slice(1)).ok) bad.push(t + ': a wrong amount judged right'); }
      else if (e.kind === 'rread' || e.kind === 'rdiff' || e.kind === 'bar') { if (new Set(e.opts.map(String)).size !== 3 || e.opts.some(o => o <= 0)) bad.push(t + ': not 3 different choices above 0');
        const yes = e.opts.filter(o => B.judge(e, String(o)).ok); if (yes.length !== 1) bad.push(t + ': ' + yes.length + ' choices judged right');
        if (e.kind === 'rread' && e.s + e.n > e.max) bad.push(t + ': the ribbon runs off the ruler'); }
      else if (e.kind === 'smake') { for (let c = 3; c <= 8; c++) if (B.judge(e, c).ok !== (c === e.n)) bad.push(t + ': ' + c + ' corners judged wrongly'); if (!e.name) bad.push(t + ': no shape name'); }
      else if (e.kind === 'rcut') { for (let c = 0; c <= e.max; c++) if (B.judge(e, c).ok !== (c === e.n)) bad.push(t + ': the mark ' + c + ' judged wrongly'); }
      else if (e.kind === 'barset') { if (e.v.length !== 4 || Math.max(...e.v) > 9) bad.push(t + ': not 4 bars of 1 to 9'); for (let y = 1; y <= 9; y++) if (B.judge(e, y).ok !== (y === e.n)) bad.push(t + ': the square ' + y + ' judged wrongly'); }
      else if (e.kind === 'jug') { if (new Set(e.opts.map(String)).size !== 3) bad.push(t + ': not 3 different choices'); if (e.n !== e.k * B.JV[e.from] / B.JV[e.to]) bad.push(t + ': wrong number of ' + e.to + 's');
        if (!B.judge(e, String(e.n)).ok || B.judge(e, String(e.k)).ok) bad.push(t + ': judged wrongly'); }
      else if (e.kind === 'jugfill') { for (let c = 1; c <= 8; c++) if (B.judge(e, c).ok !== (c * B.JV[e.w] === e.cups)) bad.push(t + ': ' + c + ' poured judged wrongly'); }
      else if (e.kind === 'jugmore') { const tt = e.o.map(x => x.k * B.JV[x.u]), want = tt[0] === tt[1] ? 'same' : tt[0] > tt[1] ? '0' : '1';
        if (['0', '1', 'same'].filter(i => B.judge(e, i).ok).join() !== want) bad.push(t + ': not exactly the right one of the three judged right'); if (Math.max(...e.o.filter(x => x.u === 'cup').map(x => x.k)) > 5) bad.push(t + ': more than 5 cups'); }
      else if (e.kind === 'heavy') { if ([0, 1, 2].filter(i => B.judge(e, i).ok).length !== 1) bad.push(t + ': not exactly one thing right'); if ((/pound|kilogram/.test(e.unit) ? 1 : 0) !== e.h || e.items[e.right].h !== e.h || e.items.filter(x => x.h === e.h).length !== 1) bad.push(t + ': the things do not fit the unit'); }
      else bad.push(t + ': unknown kind'); } });
  /* every built lesson the plan gives Market Street has its shop */
  const pw = {}; new Function('window', fs.readFileSync(path.join(R, 'v2', 'app', 'stage', 'plan.js'), 'utf8'))(pw);
  Object.keys(pw.HALF_PLAN || {}).filter(k => pw.HALF_PLAN[k].game === 'market' && fs.existsSync(path.join(R, 'v2', 'app', k + '.html')))
    .forEach(k => { if (!B.levels.some(l => l.lesson === k)) bad.push(k + ' is built but has no shop'); });
  if (bad.length) out.fails.push('Market Street bank: ' + [...new Set(bad)].slice(0, 8).join('; ')); else out.oks.push('Market Street bank: ' + B.levels.length + ' shops, 400 errands made in each; every choice on the screen judged, exactly one right');
  if (!browser) return out;
  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2market-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Market Street: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
  const SHOTS = process.env.MK_SHOTS; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  /* what a boy who knows the answer does, for each kind; wrong = a wrong one on purpose */
  const counterOk = [];   /* THE COUNTER: what each pay errand at the counter showed */
  async function act(pg, e, wrong) {
    /* the keypad (M5-REV1): he types the number, or the time as digits */
    const pad = e.kind === 'count' || e.kind === 'diff' || e.kind === 'rread' || e.kind === 'rdiff' || e.kind === 'tread' || e.kind === 'jug' || ((e.kind === 'graph' || e.kind === 'bar') && e.q !== 'most' && e.q !== 'fewest' && e.q !== 'set');
    if (pad) { const v = e.kind === 'tread' ? T(wrong ? e.h % 12 + 1 : e.h, e.m).replace(':', '') : String(wrong ? e.n + 1 : e.n);
      for (const d of v) await pg.click('.mk-key[data-k="' + d + '"]'); return pg.click('#padok'); }
    if (e.kind === 'smake') { const n = wrong ? (e.n < 8 ? e.n + 1 : e.n - 1) : e.n; for (let i = 3; i < n; i++) await pg.click('#cmore'); return pg.click('#mkok'); }
    if (e.kind === 'jugfill') { const n = wrong ? e.n + 1 : e.n; for (let i = 0; i < n; i++) await pg.click('#jmore'); return pg.click('#jok'); }
    if (e.kind === 'jugmore') { const o = ['0', '1', 'same'].find(i => B.judge(e, i).ok === !wrong); return pg.click('.mk-pick[data-v="' + o + '"]'); }
    if (e.kind === 'heavy') { return pg.click('.mk-pick[data-v="' + (wrong ? (e.right + 1) % 3 : e.right) + '"]'); }
    if (e.kind === 'len') { const t = e.most ? Math.max(...e.lens) : Math.min(...e.lens), ri = e.lens.indexOf(t); await pg.click('.mk-rib[data-v="' + (wrong ? (ri + 1) % 3 : ri) + '"]'); }
    else if (e.kind === 'put') { const ok = e.slots.filter(c => B.judge(e, c).ok), no = e.slots.filter(c => !B.judge(e, c).ok); await pg.click('.mk-cell[data-v="' + (wrong ? no[0] : ok[0]) + '"]'); }
    else if (e.kind === 'units') { const n = wrong ? e.n - 1 : e.n; for (let i = 0; i < n; i++) await pg.click('#more'); await pg.click('#done'); }
    else if (e.kind === 'sides') { const ri = e.shapes.findIndex(x => x.n === e.n); await pg.click('.mk-sign[data-v="' + (wrong ? (ri + 1) % 3 : ri) + '"]'); }
    else if (e.kind === 'sname') { const o = e.opts.find(x => wrong ? x !== e.shape.name : x === e.shape.name); await pg.click('.mk-pick[data-v="' + o + '"]'); }
    else if (e.kind === 'graph' && e.q === 'set') { const v = wrong ? (e.n > 1 ? e.n - 1 : e.n + 1) : e.n; await pg.click('.mk-gcell[data-v="' + v + '"]'); }
    else if (e.kind === 'rcut' || e.kind === 'barset') { const v = wrong ? (e.n > 1 ? e.n - 1 : e.n + 1) : e.n; await pg.click((e.kind === 'rcut' ? '.mk-tk' : '.mk-bcell') + '[data-v="' + v + '"]'); }
    else if (e.kind === 'tread' || e.kind === 'count' || e.kind === 'diff' || e.kind === 'graph' || e.kind === 'rread' || e.kind === 'rdiff' || e.kind === 'bar') { const right = e.kind === 'tread' ? T(e.h, e.m) : String(e.n); const o = e.opts.map(String).find(x => wrong ? x !== right : x === right); await pg.click('.mk-pick[data-v="' + o + '"]'); }
    else if (e.kind === 'tset') { await pg.click('.mk-hand[data-h="min"]'); await pg.click('.mk-num[data-n="' + B.MP(e.m) + '"]');
      await pg.click('.mk-hand[data-h="hour"]'); await pg.click('.mk-num[data-n="' + (wrong ? e.h % 12 + 1 : e.h) + '"]'); await pg.click('#ring'); }
    else if (e.kind === 'pay' && e.purse) {   /* THE COUNTER (G-MARKET-5): he pays from Eli's own handful of coins */
      const q = (e.coinset || []).indexOf('q') >= 0, cs = B.fewest(e.n, q), tag = 'Market Street THE COUNTER (' + e.n + '¢): ', f = m => out.fails.push(tag + m);
      const pv = e.purse.reduce((t, c) => t + B.CV[c], 0), hand = await pg.$$eval('.mk-pc', b => b.map(x => x.dataset.c));
      if (hand.join() !== e.purse.join()) f('the coins on the screen are not his handful (' + hand.join() + ' / ' + e.purse.join() + ')');
      if (!(pv > e.n)) f('his handful (' + pv + '¢) holds no more than the price: no choice to make');
      if (!e.change && !(await pg.$('#goods .mk-good'))) f('no fruit on the counter for ' + e.what);
      /* one coin on and back (catalog 084): the counter empties and the coin is his again */
      await pg.click('.mk-pc:not(.gone)'); const on1 = await pg.$$eval('#tray .mk-tc', x => x.length); await pg.click('#tray .mk-tc');
      const back = await pg.evaluate(() => ({ tray: document.querySelectorAll('#tray .mk-tc').length, gone: document.querySelectorAll('.mk-pc.gone').length }));
      if (on1 !== 1 || back.tray || back.gone) f('a coin did not go onto the counter and back with a tap (' + on1 + ', ' + JSON.stringify(back) + ')');
      for (const c of cs) await pg.click('.mk-pc:not(.gone)[data-c="' + c + '"]');
      if (wrong) await pg.click('.mk-pc:not(.gone)');   /* one coin too many */
      await pg.click('#paybtn');
      await pg.waitForFunction(() => /¢|\$1/.test((document.querySelector('#mksum') || {}).textContent || ''), null, { timeout: 8000 }).catch(() => {});
      const t = await pg.evaluate(() => ({ lab: [...document.querySelectorAll('#tray .mk-tc em')].map(x => +x.textContent), cv: [...document.querySelectorAll('#tray .mk-tc')].map(x => x.className.match(/c-(\w)/)[1]), sum: (document.querySelector('#mksum') || {}).textContent || '' }));
      let run = e.change ? e.price : 0; const want = t.cv.map(c => (run += B.CV[c]));   /* change: counted up from the price */
      if (t.lab.join() !== want.join()) f('the count-on numbers ' + t.lab.join(',') + ' are not the running total ' + want.join(','));
      if (t.cv.some((c, i) => i && (e.change ? B.CV[c] < B.CV[t.cv[i - 1]] : B.CV[c] > B.CV[t.cv[i - 1]]))) f('the shopkeeper did not count in the taught order (' + (e.change ? 'smallest first, up from the price' : 'biggest first') + '): ' + t.cv.join(''));
      if (wrong ? !/too much/.test(t.sum) : t.sum !== (e.change ? '$1' : e.n + '¢')) f('the counter total says "' + t.sum + '"');
      counterOk.push(e.n + '¢ ' + (wrong ? 'one too many: "' + t.sum + '"' : t.cv.join('') + ' counted ' + t.lab.join(',')));
      return; }
    else if (e.kind === 'pay') { const cs = B.fewest(e.n, (e.coinset || []).indexOf('q') >= 0); if (wrong) cs.push('p'); for (const c of cs) await pg.click('.mk-coin[data-c="' + c + '"]'); await pg.click('#paybtn'); }
  }
  async function play(w, h, all, misses, lv) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = w + 'x' + h + '-' + lv.id;
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.GKIT_SPEED = 8; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.__posted = []; window.parent.postMessage = function (m) { window.__posted.push(m); };
      /* GAMES 2.0 THE CORNER: the wagon waits at a corner until he picks a way, so the full runs steer to the right sign like a boy */
      setInterval(() => { const D = window.MKDRIVE; if (!D || !D.running || !D.corner || !D.corner.shown || D.corner.passed || D.paused) return; const l = D.race && D.race.lane, r = D.corner.right; if (l == null) return;
        const k = l === r ? 'ArrowRight' : l > r ? 'ArrowUp' : 'ArrowDown'; if (k === 'ArrowRight' && !D.corner.waiting) return;
        window.dispatchEvent(new KeyboardEvent('keydown', { key: k })); window.dispatchEvent(new KeyboardEvent('keyup', { key: k })); }, 150); });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    let k = 0; const shot = async n => { if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, tag + '-' + String(k++).padStart(2, '0') + '-' + n + '.png') }); };
    try {
      await pg.goto('http://v2.test/games/market/index.html?skill=' + lv.skill + '&from=lesson&pre=0'); await pg.waitForSelector('#go', { timeout: 20000 }); await shot('title');
      await pg.click('#go');
      await pg.waitForSelector('.gk-open', { timeout: 8000 }).catch(() => {}); await pg.waitForTimeout(500); await shot('opening');
      const skip = await pg.$('.gk-skip'); if (skip) await skip.click();
      let missed = 0, seen = 0, wide = 0, cover = 0, rights = 0; const mk = {};
      for (let step = 0; step < 30; step++) {
        await pg.waitForFunction(() => document.querySelector('.mk-card .mk-ask') && !document.querySelector('.gk-miss') || document.querySelector('.gk-pay') || document.querySelector('.mk-end'), null, { timeout: 15000 });
        if (await pg.$('.gk-pay, .mk-end')) break;
        if (!all && seen >= 3) break;
        const st = await pg.evaluate(() => window.__market.state());
        if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2)) wide++;
        /* G-MKT street life: an animal on the road never covers the question card */
        if (await pg.evaluate(() => { const c = document.querySelector('.mk-card'); if (!c) return false; const r = c.getBoundingClientRect();
          return [].some.call(document.querySelectorAll('.mk-critter'), x => { const q = x.getBoundingClientRect(); if (!(q.width && q.right > r.left && q.left < r.right && q.bottom > r.top && q.top < r.bottom)) return false;
            const px = (Math.max(q.left, r.left) + Math.min(q.right, r.right)) / 2, py = (Math.max(q.top, r.top) + Math.min(q.bottom, r.bottom)) / 2;
            const old = x.style.pointerEvents; x.style.pointerEvents = 'auto'; const top = document.elementFromPoint(px, py); x.style.pointerEvents = old; return top === x; }); })) cover++;   /* drawn over the card, not just touching it */
        if (seen < 2) { await pg.waitForTimeout(600); await shot('errand-' + st.cur.e.kind); }
        if (st.cur.rush && !st.cur.missed && SHOTS) { await pg.waitForTimeout(600); await shot('rush'); }
        const miss = missed < misses && seen % 3 === 1;
        await act(pg, st.cur.e, miss);
        if (miss) {
          missed++; await pg.waitForSelector('.gk-miss', { timeout: 5000 }); await pg.waitForTimeout(500); await shot('miss');
          const after = await pg.evaluate(() => window.__market.state());
          if (after.done !== Math.max(0, st.done - (lv.boss ? 2 : 1))) out.fails.push('Market Street ' + tag + ': a miss did not roll the wagon back one shop (' + st.done + ' -> ' + after.done + ')');
          const how = await pg.$('.gk-miss .gk-how'); if (how && missed === 1) { await how.click(); await pg.waitForSelector('.mk-why'); await shot('how'); await pg.click('.mk-why button'); }
          else await pg.click('.gk-miss .gk-gotit');
          await pg.waitForFunction(q => (window.__market.state().cur || {}).seq !== q || document.querySelector('.mk-again'), st.cur.seq, { timeout: 8000 });
          const hk = st.cur.key || st.cur.e.kind; mk[hk] = (mk[hk] || 0) + 1; const wantTeach = mk[hk] >= 2; if (wantTeach) mk[hk] = 0;
          if (!wantTeach && await pg.$('.mk-again')) out.fails.push('Market Street ' + tag + ': the teaching came back after one miss');
          if (await pg.$('.mk-again')) { await pg.waitForTimeout(300); await shot('teach-again'); await pg.click('.mk-again button');   /* the same mistake twice: back to the teaching */
            await pg.waitForFunction(q => (window.__market.state().cur || {}).seq !== q, st.cur.seq, { timeout: 8000 }); }
        } else { rights++; await pg.waitForTimeout(400); if (seen === 1) await shot('right');
          await pg.waitForFunction(q => (window.__market.state().cur || {}).seq !== q || document.querySelector('.gk-pay, .mk-end'), st.cur.seq, { timeout: 15000 }); }
        seen++;
      }
      if (all) {
        await pg.waitForSelector('.gk-pay', { timeout: 15000 }); await pg.waitForTimeout(600); await shot('payoff'); await pg.click('.gk-payok');
        await pg.waitForSelector('.mk-end #back', { timeout: 8000 }); await pg.waitForTimeout(1300); await shot('end');
        const s = await pg.evaluate(() => window.__market.state());
        if (!s.rushed) out.fails.push('Market Street ' + tag + ': no rush errand in the run (GREAT-GAMES 7)');
        if (!s.tricks) out.fails.push('Market Street ' + tag + ': quick right answers played no trick (ZOOM-AND-TRICKS)');
        const sl = await pg.evaluate(() => (window.MKSTREET || {}).log || []);   /* G-MKT: the goat, the kitten, the ducks, a tumble, the lamps */
        const want = ['goat', 'kitten', 'ducks', 'tumble', 'finale'].filter(x => sl.indexOf(x) < 0); if (sl.indexOf('leap') < 0 && sl.indexOf('butt') < 0) want.push('leap or butt');
        if (want.length) out.fails.push('Market Street ' + tag + ': street life missing ' + want.join(', ') + ' (log: ' + sl.join(' ') + ')');
        if (s.stage.firstTry !== s.firsts) out.fails.push('Market Street ' + tag + ': paid ' + s.stage.firstTry + ' times for ' + s.firsts + ' first-try right answers');
        /* G-MARKET THE RUN: he drove every stretch (one more than the errands: Zeidy's house to the first shop), and the end card says the race apart from the stars */
        const run = rights;   /* every right answer drives one stretch */
        if (!s.drive || s.drive.stats.stretches < run + 1) out.fails.push('Market Street ' + tag + ': drove ' + (s.drive ? s.drive.stats.stretches : 0) + ' stretches, want ' + (run + 1) + ' (THE RUN)');
        const legs = await pg.evaluate(() => window.MKDRIVE.legs), avg = f => { const x = legs.filter(f).map(l => l.secs / Math.max(1, 1 + l.bumps * 0.25)); return x.length ? x.reduce((p, q) => p + q, 0) / x.length : null; };
        const plain = avg(l => !l.boost && !l.short), boosted = avg(l => l.boost && !l.short), cut = avg(l => l.short);
        if (plain && boosted && boosted >= plain) out.fails.push('Market Street ' + tag + ': a first-try boost did not make the stretch quicker (' + boosted.toFixed(2) + ' s vs ' + plain.toFixed(2) + ' s)');
        if (cut && plain && cut >= plain) out.fails.push('Market Street ' + tag + ': the shortcut was not shorter');
        if (!(await pg.$('.mk-end .mk-race'))) out.fails.push('Market Street ' + tag + ': the end card does not say who won the race');
        await pg.click('#back'); const posted = await pg.evaluate(() => window.__posted);
        if (posted.indexOf('half-done') < 0) out.fails.push('Market Street ' + tag + ': Back to the lesson did not post half-done');
        else out.oks.push('Market Street ' + tag + ': opened at ' + lv.id + ' from the lesson, played the run with ' + missed + ' misses (the wagon rolled back each time), payoff and end card, ' + s.firsts + ' paid, Back to the lesson');
      } else out.oks.push('Market Street ' + tag + ': first ' + seen + ' errands played');
      if (cover) out.fails.push('Market Street ' + tag + ': an animal on the road covered the question card on ' + cover + ' errands');
      if (wide) out.fails.push('Market Street ' + tag + ': wider than the screen on ' + wide + ' errands');
      if (errs.length) out.fails.push('Market Street ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      if (lv.n === 0) {   /* the street map: the shops on the Royal Road ring (RULES 19), or the plain row where there is no 3D */
        await pg.goto('http://v2.test/games/market/index.html'); await pg.waitForSelector('#go'); await pg.evaluate(() => window.__market.map()); await pg.waitForTimeout(1500); await shot('map');
        const m = await pg.evaluate(() => ({ ring: !document.querySelector('.mk-map.noring'), name: (document.querySelector('#rn') || {}).textContent, n: document.querySelectorAll('.mk-shop').length }));
        if (!m.name || m.n !== B.levels.length) out.fails.push('Market Street ' + tag + ': the street map does not name the front shop or lacks a shop');
        else out.oks.push('Market Street ' + tag + ': street map ' + (m.ring ? 'on the ring' : 'as the plain row (no 3D here)') + ', front shop ' + m.name);
        if (m.ring) { await pg.mouse.click(w / 2, h / 2); await pg.waitForTimeout(600); }
      }
    } catch (e) { out.fails.push('Market Street ' + tag + ': ' + String(e).slice(0, 220)); }
    await ctx.close();
  }
  /* ---------- 3. THE RUN (drive.js, G-MARKET "GAME LOOP FIRST"): he steers, it does not drive for him, nothing moves while he thinks ---------- */
  /* G-MARKET DEPTH: the checks below test other parts of the street; at Zeidy's list stall (mission 1) and the turbo gate (mission 3) this picks the right one for them,
     the way a boy who knows it would (the stall and gate themselves are checked in g2run and g2pick). */
  function picker(pg) { let on = true; (async () => { while (on) { try {
      const c = await pg.evaluate(() => { const C = window.MKDRIVE && window.MKDRIVE.corner, r = window.MKDRIVE && window.MKDRIVE.race; return C && C.mode && C.mode !== 'corner' && C.shown && !C.passed && r ? { right: C.right, lane: r.lane } : null; });
      if (c && on) { let l = c.lane; while (l !== c.right) { await pg.keyboard.press(l > c.right ? 'ArrowUp' : 'ArrowDown'); l += l > c.right ? -1 : 1; } await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(700); }
    } catch (e) {} await new Promise(r => setTimeout(r, 200)); } })(); return () => { on = false; }; }
  async function drive(w, h, calm) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = 'THE RUN ' + w + 'x' + h + (calm ? ' Calm' : '');
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.GKIT_SPEED = 1; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.parent.postMessage = function () {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/market/index.html?skill=MATH.MEAS.L02.03&from=lesson&pre=0' + (calm ? '&calm=1' : '')); await pg.waitForSelector('#go', { timeout: 20000 }); await pg.click('#go');
      await pg.waitForTimeout(800); const skip = await pg.$('.gk-skip'); if (skip) await skip.click();
      await pg.waitForFunction(() => window.MKDRIVE && window.MKDRIVE.running, null, { timeout: 15000 });
      const vis = await pg.evaluate(() => { const c = document.querySelector('.mk-drive'), card = document.querySelector('.mk-card'); return { c: c && getComputedStyle(c).display !== 'none', card: card && +getComputedStyle(card).opacity }; });
      if (!vis.c || vis.card > 0.05) out.fails.push('Market Street ' + tag + ': the street is not shown, or the card shows during the run');
      const l0 = await pg.evaluate(() => window.MKDRIVE.race.lane);
      await pg.keyboard.press('ArrowDown'); await pg.waitForTimeout(120); const l1 = await pg.evaluate(() => window.MKDRIVE.race.lane);
      await pg.keyboard.press('ArrowUp'); await pg.keyboard.press('ArrowUp'); await pg.waitForTimeout(120); const l2 = await pg.evaluate(() => window.MKDRIVE.race.lane);
      const r = await pg.evaluate(() => document.querySelector('.mk-drive').getBoundingClientRect().toJSON());
      await pg.mouse.click(r.left + r.width * 0.5, r.top + r.height * 0.9); await pg.waitForTimeout(120); const l3 = await pg.evaluate(() => window.MKDRIVE.race.lane);
      await pg.keyboard.press('Space'); await pg.waitForTimeout(100); await pg.click('.mk-hop').catch(() => {});
      const st = await pg.evaluate(() => window.MKDRIVE.stats);
      if (!(l1 === Math.min(2, l0 + 1) && l2 === Math.max(0, l1 - 2) && l3 === 2)) out.fails.push('Market Street ' + tag + ': steering did not move the lane (' + [l0, l1, l2, l3].join(' > ') + ')');
      else if (!st.hops) out.fails.push('Market Street ' + tag + ': Space did not hop');
      else out.oks.push('Market Street ' + tag + ': he steers (keys ' + [l0, l1, l2].join('>') + ', a tap on the near lane > ' + l3 + ') and hops');
      /* at the shop: nothing moves while he thinks (Dovi waits too) */
      const stopPick = picker(pg);
      await pg.waitForFunction(() => !window.MKDRIVE.running && document.querySelector('.mk-card .mk-ask'), null, { timeout: 20000 }); stopPick();
      const a = await pg.evaluate(() => window.__market.state().race.rival); await pg.waitForTimeout(1500); const b2 = await pg.evaluate(() => window.__market.state().race.rival);
      if (a !== b2) out.fails.push('Market Street ' + tag + ': Dovi moved while he was thinking (' + a + ' > ' + b2 + ')');
      const leg = await pg.evaluate(() => window.MKDRIVE.legs[0]), fps = await pg.evaluate(() => window.MKDRIVE.fps[0]);
      out.oks.push('Market Street ' + tag + ': first stretch ' + leg.secs + ' s, ' + leg.bumps + ' bumps, ' + leg.apples + ' apples; frames (simulated, SwiftShader) ' + JSON.stringify(fps) + '; Dovi waits while he thinks');
      if (leg.secs < 2.5 || leg.secs > 16) out.fails.push('Market Street ' + tag + ': the first stretch took ' + leg.secs + ' s (want about 4 to 8, and up to 16 with Zeidy\'s list stall on it)');   /* G-MARKET DEPTH: the first stretch now has the stall (12-13 s measured at 390 and in Calm) */
    } catch (e) { out.fails.push('Market Street ' + tag + ': ' + String(e).slice(0, 220)); }
    if (errs.length) out.fails.push('Market Street ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
    await ctx.close();
  }
  /* ---------- 4. GAMES 2.0 (seat G-MARKET 2026-12-24, docs/v2-all/GAMES-2-REBUILD.md): Pause, the banked turbo, the pedals, THE CORNER ----------
     Three levels that play differently (K ribbons, Grade 1 clocks, Grade 2 coins): Pause freezes the street and the errand card;
     a first-try errand banks a turbo that he fires himself (T); hold right arrow runs faster; at the corner an idle wagon waits (no
     gain, Dovi waits too), the right sign gives the shortcut, the wrong one the long way round with the reason. */
  async function g2(w, h, lvId, wrongWay) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = 'GAMES 2.0 ' + lvId + ' ' + w + 'x' + h;
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.GKIT_SPEED = 2; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.parent.postMessage = function () {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    const st = () => pg.evaluate(() => window.__market.state()), D = () => pg.evaluate(() => ({ s: window.MKDRIVE.stats, c: window.MKDRIVE.corner, r: window.MKDRIVE.race, run: window.MKDRIVE.running }));
    const bad = m => out.fails.push('Market Street ' + tag + ': ' + m);
    try {
      await pg.goto('http://v2.test/games/market/index.html?lv=' + lvId + '&from=lesson&pre=0'); await pg.waitForSelector('#go', { timeout: 20000 }); await pg.click('#go');
      await pg.waitForTimeout(800); const skip = await pg.$('.gk-skip'); if (skip) await skip.click();
      await pg.waitForFunction(() => window.MKDRIVE && window.MKDRIVE.running, null, { timeout: 15000 }); await pg.waitForTimeout(400);
      /* Pause on the street: nothing moves for 1.5 s, no key works, Keep going goes on */
      await pg.keyboard.press('p'); const a = await D(); await pg.keyboard.press('ArrowDown'); await pg.waitForTimeout(1500); const b = await D();
      if (!(await st()).paused || !(await pg.$('.mk-pause'))) bad('P did not open the break screen');
      if (a.r.me !== b.r.me || a.r.rival !== b.r.rival || a.r.lane !== b.r.lane) bad('the street moved while paused (' + a.r.me + ' > ' + b.r.me + ', lane ' + a.r.lane + ' > ' + b.r.lane + ')');
      await pg.click('#pzgo'); await pg.waitForTimeout(500); const c = await D(); if (c.run && c.r.me === b.r.me) bad('Keep going did not go on');
      /* the first errand: Pause mid-question keeps the card; then right the first time banks a turbo */
      const stopPick = picker(pg);   /* G-MARKET DEPTH: the list stall on the way */
      await pg.waitForFunction(() => !window.MKDRIVE.running && document.querySelector('.mk-card .mk-ask'), null, { timeout: 30000 });
      await pg.click('#pz'); const card = await pg.evaluate(() => !!document.querySelector('.mk-card .mk-ask') && !!document.querySelector('.mk-pause')); await pg.keyboard.press('Escape');
      if (!card) bad('Pause during an errand lost the card or showed no break screen');
      let s0 = await st(); await act(pg, s0.cur.e, false);
      await pg.waitForFunction(() => window.MKDRIVE.running, null, { timeout: 15000 }); s0 = await st();
      if (s0.turbo !== 1) bad('a first-try errand did not bank one turbo (turbo ' + s0.turbo + ')');
      await pg.keyboard.press('t'); await pg.waitForTimeout(200); let d = await D();
      if (d.s.turbos !== 1) bad('T did not fire the banked turbo');
      await pg.keyboard.down('ArrowRight'); await pg.waitForTimeout(700); await pg.keyboard.up('ArrowRight'); d = await D();
      if (!(d.s.fastSecs > 0.3)) bad('holding the right arrow did not run faster (' + d.s.fastSecs + ' s)');
      /* ADOPTED 19:43: errands 1-3 are mission 1 (the Shop Run, no corners); the first corner is on the stretch after errand 3 (mission 2) */
      if (d.c && d.c.mode === 'corner') bad('a corner in mission 1 (the stretch after errand 1)');
      const isCorner = x => !!(x.c && x.c.mode === 'corner');
      for (let n = 0; n < 3 && !isCorner(d); n++) { await pg.waitForFunction(() => !window.MKDRIVE.running && document.querySelector('.mk-card .mk-ask'), null, { timeout: 40000 });
        await act(pg, (await st()).cur.e, false); await pg.waitForFunction(() => window.MKDRIVE.running, null, { timeout: 15000 }); await pg.waitForTimeout(300); d = await D(); }
      stopPick(); const ms = (await st()).mission; if (!ms || ms.now !== 2) bad('the corner stretch is not mission 2 (' + JSON.stringify(ms) + ')');
      if (!isCorner(d)) { bad('no corner on the stretch after errand 3 (mission 2)'); throw new Error('stop'); }
      await pg.waitForFunction(() => window.MKDRIVE.corner && window.MKDRIVE.corner.waiting, null, { timeout: 25000 });
      const w0 = await D(); await pg.waitForTimeout(2500); const w1 = await D();
      if (w0.r.me !== w1.r.me || w0.r.rival !== w1.r.rival || w1.c.passed) bad('the idle wagon (or Dovi) moved at the corner');
      await pg.keyboard.press('Space'); await pg.waitForTimeout(1500); const w2 = await D();   /* a hop is not a pick (REV-G-MARKET-G2 SHOULD 1) */
      if (w2.r.me !== w1.r.me || w2.c.passed || !w2.c.waiting) bad('a hop at the corner took a way (it must wait for ↑ ↓, → or a tap on a sign)');
      if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'g2-' + lvId + '-' + w + '-corner.png') });
      const want = wrongWay ? (w1.c.right + 1) % 3 : w1.c.right; let l = w1.r.lane;
      while (l !== want) { await pg.keyboard.press(l > want ? 'ArrowUp' : 'ArrowDown'); l += l > want ? -1 : 1; await pg.waitForTimeout(80); }
      if (w1.r.lane === want) await pg.keyboard.press('ArrowRight');
      await pg.waitForFunction(() => window.MKDRIVE.corner && window.MKDRIVE.corner.passed, null, { timeout: 10000 }); await pg.waitForTimeout(400);
      if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'g2-' + lvId + '-' + w + '-after.png') });
      d = await D();
      if (wrongWay && !d.c.still) bad('after a wrong way the wagon should stand still while the glowing sign and the reason are on screen');
      if (d.c.ok !== !wrongWay || d.c.lane !== want) bad('the corner judged the way wrong (picked ' + want + ', right ' + d.c.right + ', ok ' + d.c.ok + ')');
      else out.oks.push('Market Street ' + tag + ': Pause freezes street and card; first try banks a turbo, T fires it; hold right runs faster; the corner (' + d.c.kind + ') waits for him (idle 2.5 s: no move; a hop is not a pick), ' + (wrongWay ? 'the wrong sign takes the long way round' : 'the right sign takes the shortcut'));
    } catch (e) { if (String(e).indexOf('stop') < 0) bad(String(e).slice(0, 220)); }
    if (errs.length) bad('page errors: ' + errs.slice(0, 3).join(' | '));
    await ctx.close();
  }
  /* the corners themselves: every kind, 300 made: 3 different signs, exactly one right, the right one in every way over the run, never the same way twice in a row */
  { const cw = {}; new Function('window', 'Image', fs.readFileSync(path.join(D, 'corner.js'), 'utf8'))(cw, function () {}); const C = cw.MKCORNER, cb = [];
    Object.keys(C.BY).forEach(id => { const pos = [0, 0, 0]; let last = -1;
      for (let i = 0; i < 300; i++) { const c = C.make(id); if (!c || c.opts.length !== 3) { cb.push(id + ': no 3 signs'); break; }
        const keys = c.opts.map(o => JSON.stringify(o)); if (new Set(keys).size !== 3) { cb.push(id + ': two signs alike ' + keys.join(' ')); break; }
        const val = o => o.len != null ? o.len : o.sides != null ? o.sides : o.v != null ? o.v : o.where != null ? o.where : o.n != null ? o.n : o.h * 60 + o.m; if (new Set(c.opts.map(val)).size !== 3) { cb.push(id + ': two signs mean the same'); break; }
        if (c.opts.some(o => o.coins && o.coins.reduce((t, x) => t + { p: 1, n: 5, d: 10, q: 25 }[x], 0) !== o.v)) { cb.push(id + ': a purse does not add up'); break; }
        if (!(typeof c.why(0) === 'string' && c.ask && c.yes)) { cb.push(id + ': no words'); break; }
        if (c.right === last) { cb.push(id + ': the right sign in the same way twice'); break; } last = c.right; pos[c.right]++; }
      if (pos.some(n => n < 50)) cb.push(id + ': right sign not spread over the 3 ways ' + pos.join('/')); });
    if (cb.length) out.fails.push('Market Street corners: ' + cb.slice(0, 4).join('; ')); else out.oks.push('Market Street corners: ' + Object.keys(C.BY).length + ' shops x 300: 3 different signs, one right, spread over the ways, never twice in the same way'); }
  if (!process.env.MK_RUNONLY) {   /* MK_RUNONLY=1: only the whole runs below (a builder's quick run) */
  await g2(1366, 768, 'k-long', false); await g2(390, 844, 'c-clock', true); await g2(1366, 768, 'm2-coins', true); await g2(390, 844, 'k-long', true); await g2(1366, 768, 'c-clock', false); await g2(390, 844, 'm2-coins', false);
  }
  /* G-MARKET-5 (2026-12-25): a whole run as a boy who knows the skill. Every errand right; at each corner he steers to the right sign as
     soon as the signs show (before the wagon has to stop). Want: a corner on every other stretch (4 of the 8), all 4 the right way, the
     wagon never waits, and each corner stretch's mission ('Pick the right way before the wagon stops') done. */
  async function g2run(w, h, lvId, missFirst, forceWin) {   /* forceWin: Dovi is put back at the start before the end card, so the won card (and its star) is checked too */   /* missFirst: the first n errand cards answered wrong once each (a boy who struggles at the start) */
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = 'GAMES 2.0 run ' + lvId + ' ' + w + 'x' + h;
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.GKIT_SPEED = 2; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.parent.postMessage = function () {}; try { localStorage.setItem('mk-drove', '1'); } catch (e) {} });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    const D = () => pg.evaluate(() => ({ s: window.MKDRIVE.stats, c: window.MKDRIVE.corner, r: window.MKDRIVE.race, run: window.MKDRIVE.running }));
    const bad = m => out.fails.push('Market Street ' + tag + ': ' + m);
    let corners = 0, sure = 0, picks = { stall: 0, gate: 0 }, shotChip = 0, lastSeq = null, bgs = [], runSeen = false, cards = 0;
    try {
      await pg.goto('http://v2.test/games/market/index.html?lv=' + lvId + '&from=lesson&pre=0'); await pg.waitForSelector('#go', { timeout: 20000 }); await pg.click('#go');
      await pg.waitForTimeout(800); const skip = await pg.$('.gk-skip'); if (skip) await skip.click();
      for (let guard = 0; guard < 400; guard++) {
        if (await pg.$('.gk-pay, .mk-end')) break;
        if (await pg.isVisible('.mk-why button').catch(() => false)) { await pg.click('.mk-why button'); await pg.waitForTimeout(400); continue; }   /* the same mistake twice: Let us learn it again (TEACH, PRACTICE, DEEPEN) */
        const s = await pg.evaluate(() => window.__market.state());
        if (!(await pg.evaluate(() => window.MKDRIVE && window.MKDRIVE.running)) && s.cur && s.cur.e && s.cur.seq !== lastSeq && await pg.isVisible('.mk-card .mk-ask').catch(() => false)) { lastSeq = s.cur.seq; const wrong = !!missFirst && cards < missFirst && !s.cur.missed; cards += wrong ? 1 : 0; await act(pg, s.cur.e, wrong); if (wrong) { await pg.waitForSelector('.gk-miss .gk-gotit', { timeout: 8000 }); await pg.waitForTimeout(300); await pg.click('.gk-miss .gk-gotit'); } await pg.waitForTimeout(300); continue; }
        const d = await D();
        if (d.run && !runSeen) { runSeen = true; const m = await pg.evaluate(() => window.__market.state().mission); bgs.push(m && m.now); const sc = await pg.evaluate(() => [scrollX, scrollY, document.scrollingElement.scrollWidth, document.scrollingElement.scrollHeight, (document.activeElement || {}).className || (document.activeElement || {}).id || '']); if (sc[0] || sc[1]) bad('the page is scrolled on stretch ' + bgs.length + ' (' + JSON.stringify(sc) + ')'); if (SHOTS && !d.c) { await pg.waitForTimeout(500); await pg.screenshot({ path: path.join(SHOTS, 'g2run-' + lvId + '-' + w + '-s' + bgs.length + '.png') }); } }
        if (!d.run) runSeen = false;
        if (SHOTS && d.run && d.c && !d.c.shown && corners === 1 && !shotChip) { shotChip = 1; await pg.waitForTimeout(700); await pg.screenshot({ path: path.join(SHOTS, 'g2run-' + lvId + '-' + w + '-chip.png') }); }
        if (d.run && d.c && d.c.shown && !d.c.passed) {
          const m0 = d.s.missions; let l = d.r.lane; const want = d.c.right;
          while (l !== want) { await pg.keyboard.press(l > want ? 'ArrowUp' : 'ArrowDown'); l += l > want ? -1 : 1; await pg.waitForTimeout(60); }
          if (d.r.lane === want) await pg.keyboard.press('ArrowRight');
          await pg.waitForFunction(() => window.MKDRIVE.corner && window.MKDRIVE.corner.passed, null, { timeout: 15000 });
          const e = await D(); if (e.c.mode && e.c.mode !== 'corner') { picks[e.c.mode]++; if (!e.c.ok) bad(e.c.mode + ' ' + picks[e.c.mode] + ' judged wrong (right ' + want + ', lane ' + e.c.lane + ')'); await pg.waitForTimeout(300); continue; }   /* G-MARKET DEPTH: Zeidy's list stall (mission 1) and the turbo gate (mission 3) are picked the same way */
          corners++; if (!e.c.ok) bad('corner ' + corners + ' judged wrong (right ' + want + ', lane ' + e.c.lane + ')');
          if (e.s.missions > m0) sure++; if (SHOTS && corners === 2) await pg.screenshot({ path: path.join(SHOTS, 'g2run-' + lvId + '-' + w + '-done.png') }); await pg.waitForTimeout(300); continue; }
        await pg.waitForTimeout(150);
      }
      const z = await D();
      /* ADOPTED 19:43: three missions; the end card gives a mission star each (all right here, so 3 of 3) */
      const rc = await pg.evaluate(() => Object.assign({}, window.__market.state().race));
      if (forceWin) await pg.evaluate(() => { window.__market.state().race.rival = 0; });
      const pay = await pg.$('.gk-pay button, .gk-payoff button'); if (pay) { await pay.click().catch(() => {}); await pg.waitForSelector('.mk-end', { timeout: 10000 }).catch(() => {}); }
      const ms = (await pg.evaluate(() => (document.querySelector('.mk-mstars') || {}).textContent || '')).replace(/^\s*Mission stars:\s*/, ''), endTxt = await pg.evaluate(() => (document.querySelector('.mk-end') || {}).textContent || '');
      /* REV-G-MARKET-6 MUST 1: "Beat Dovi to Zeidy's door!" -- the Race Home star only when the end card says he won */
      const won = await pg.evaluate(() => !!document.querySelector('.mk-end .mk-race.won')), rs = won ? '⭐' : '☆';
      if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'g2run-' + lvId + '-' + w + '-end.png') });
      if (forceWin && !won) bad('Dovi was put behind, yet the end card does not say he won the race');
      else if (corners !== 3) bad('want a corner on each of the 3 stretches of mission 2, got ' + corners);
      else if (picks.stall !== 3 || picks.gate !== 2) bad('want 3 list stalls in mission 1 and 2 turbo gates in mission 3, got ' + JSON.stringify(picks));
      else if (!/Errand stars/.test(endTxt) || !/Mission stars:/.test(endTxt)) bad('the end card does not say which stars are the errands\' and which the missions\' ("' + endTxt.slice(0, 200) + '")');   /* REV-G-MARKET-DEPTH SHOULD-2 */
      else if (!/Parcels for Zeidy: 3 of 3/.test(endTxt) || !/Turbo gates: 2 of 2/.test(endTxt)) bad('the end card does not count the stalls and gates ("' + endTxt.slice(0, 200) + '")');
      else if (bgs.join(',') !== '1,1,1,2,2,2,3,3,3') bad('the 9 stretches are not missions 1,1,1,2,2,2,3,3,3 (' + bgs.join(',') + ')');
      else if (z.s.cornerWaits) bad('the wagon waited at a corner ' + z.s.cornerWaits + ' times though he picked as soon as the signs showed');
      else if (sure !== 3) bad('the corner mission (right way before the wagon stops) was done on ' + sure + ' of 3 corner stretches');
      else if (ms.trim() !== (missFirst ? '☆' : '⭐') + ' The Shop Run · ⭐ The Clock-Tower Lanes · ' + rs + ' The Race Home') bad('(race ' + (won ? 'won' : 'lost') + ') '+'the end card mission stars are wrong for ' + (missFirst ? missFirst + ' misses in mission 1' : 'a run with no misses') + ' ("' + ms + '")');
      else out.oks.push('Market Street ' + tag + ': a whole run of 3 missions' + (missFirst ? ' with ' + missFirst + ' misses in mission 1' : '') + ' (stretches ' + bgs.join(',') + '), a corner on each stretch of mission 2, 3 list stalls and 2 turbo gates picked right, all the right way with no wait, each corner mission done, race ' + (won ? 'won' : 'lost') + ' (Dovi at ' + (+rc.rival).toFixed(2) + ' of 8, ' + rc.bumps + ' bumps, ' + Math.round(rc.secs) + ' s on the road), end card "' + ms + '"');
    } catch (e) { bad('after ' + corners + ' corners: ' + String(e).split('\n')[0].slice(0, 220)); if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'g2run-' + lvId + '-' + w + '-stop.png') }).catch(() => {}); }
    if (errs.length) bad('page errors: ' + errs.slice(0, 3).join(' | '));
    await ctx.close();
  }
  /* G-MARKET DEPTH: at Zeidy's list stall he waits, then picks wrong on purpose. While he thinks, the wagon waits and Dovi waits too (no time lost to thinking);
     a wrong pick puts nothing in the wagon, the stall counts 0 of 1, and the why line is on the street. The next stall is picked right. */
  async function g2pick(w, h, lvId) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = 'GAMES 2.0 stall ' + lvId + ' ' + w + 'x' + h;
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.GKIT_SPEED = 2; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.parent.postMessage = function () {}; try { localStorage.setItem('mk-drove', '1'); } catch (e) {} });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    const D = () => pg.evaluate(() => ({ s: window.MKDRIVE.stats, c: window.MKDRIVE.corner, r: window.MKDRIVE.race, run: window.MKDRIVE.running }));
    const bad = m => out.fails.push('Market Street ' + tag + ': ' + m);
    let lastSeq = null, stalls = 0, idleOk = '', whyOk = false;
    try {
      await pg.goto('http://v2.test/games/market/index.html?lv=' + lvId + '&from=lesson&pre=0'); await pg.waitForSelector('#go', { timeout: 20000 }); await pg.click('#go');
      await pg.waitForTimeout(800); const skip = await pg.$('.gk-skip'); if (skip) await skip.click();
      for (let guard = 0; guard < 300 && stalls < 2; guard++) {
        const s = await pg.evaluate(() => window.__market.state());
        if (!(await pg.evaluate(() => window.MKDRIVE && window.MKDRIVE.running)) && s.cur && s.cur.e && s.cur.seq !== lastSeq && await pg.isVisible('.mk-card .mk-ask').catch(() => false)) { lastSeq = s.cur.seq; await act(pg, s.cur.e, false); continue; }
        const d = await D();
        if (d.run && d.c && d.c.mode === 'stall' && d.c.shown && !d.c.passed) {
          if (stalls === 0) {   /* the first stall: hands off until the wagon has waited 3 s */
            await pg.waitForFunction(() => window.MKDRIVE.corner.waiting, null, { timeout: 15000 });
            const a = (await D()).r.rival; await pg.waitForTimeout(3000); const b = await D();
            idleOk = (!b.c.passed && b.c.waiting && Math.abs(b.r.rival - a) < 0.01) ? 'ok' : 'wagon ' + (b.c.waiting ? 'waits' : 'moved') + ', Dovi ' + a.toFixed(2) + ' -> ' + b.r.rival.toFixed(2);
          }
          const want = stalls === 0 ? (d.c.right + 1) % 3 : d.c.right; let l = (await D()).r.lane;
          while (l !== want) { await pg.keyboard.press(l > want ? 'ArrowUp' : 'ArrowDown'); l += l > want ? -1 : 1; await pg.waitForTimeout(60); }
          await pg.keyboard.press('ArrowRight');
          await pg.waitForFunction(() => window.MKDRIVE.corner && window.MKDRIVE.corner.passed, null, { timeout: 15000 });
          const e = await D(); stalls++;
          if (stalls === 1) { if (e.c.ok) bad('a wrong pick at the stall was judged right'); whyOk = e.s.pickWrong === 1; if (SHOTS) { await pg.waitForTimeout(500); await pg.screenshot({ path: path.join(SHOTS, 'g2pick-' + lvId + '-' + w + '-why.png') }); } }
          else if (!e.c.ok) bad('the right pick at the second stall was judged wrong');
          await pg.waitForTimeout(300); continue; }
        await pg.waitForTimeout(150);
      }
      await pg.waitForFunction(() => window.__market.state().picks.stall[1] >= 2, null, { timeout: 25000 }).catch(() => {});   /* the stall counts when the stretch ends */
      const P = await pg.evaluate(() => window.__market.state().picks);
      if (stalls < 2) bad('reached only ' + stalls + ' stalls');
      else if (idleOk !== 'ok') bad('while he did nothing at the stall: ' + idleOk + ' (want: the wagon waits, Dovi waits)');
      else if (!whyOk) bad('the wrong pick was not counted as wrong');
      else if (!P || P.stall[0] !== 1 || P.stall[1] !== 2) bad('after one wrong and one right stall the game counts ' + JSON.stringify(P && P.stall) + ' (want [1,2])');
      else out.oks.push('Market Street ' + tag + ': 3 s with hands off at the list stall: the wagon waited, Dovi did not move; a wrong pick counted wrong (parcels 0 of 1), the next one right (1 of 2)');
    } catch (e) { bad('after ' + stalls + ' stalls: ' + String(e).split('\n')[0].slice(0, 220)); }
    if (errs.length) bad('page errors: ' + errs.slice(0, 3).join(' | '));
    await ctx.close();
  }
  await g2pick(1366, 768, 'k-long'); await g2pick(390, 844, 'c-clock');
  await g2run(1366, 768, 'k-long'); await g2run(390, 844, 'm2-coins', 0, true); await g2run(1366, 768, 'c-clock', 2);
  if (!process.env.MK_RUNONLY) { await g2(1366, 768, 'k-where', true); await g2(390, 844, 'm2-cap', false); await g2(1366, 768, 'm2-graph', false); await g2(390, 844, 'c-graph', true); }
  if (process.env.MK_ONLY === 'g2') return out;   /* a quick run of section 4 alone */
  await drive(1366, 768, false); await drive(390, 844, false); await drive(1366, 768, true);
  for (const l of B.levels) await play(1366, 768, true, 2, l);
  for (const l of B.levels) await play(390, 844, false, 1, l);
  /* THE COUNTER, dealt runs: every pay errand of every shop that has one, 3000 times each: his handful always holds the fewest coins for the
     price and more than the price (a real choice), at most 11 coins, every fruit has its picture */
  { const bad = [], kinds = {}; let n = 0;
    for (const l of B.levels) for (let r = 0; r < 3000; r++) { const k = r % 8, e = l.make(k); if (!e || e.kind !== 'pay') continue; n++; kinds[l.id] = (kinds[l.id] || 0) + 1;
      const pool = (e.purse || []).slice(), q = (e.coinset || []).indexOf('q') >= 0, need = B.fewest(e.n, q), pv = pool.reduce((t, c) => t + B.CV[c], 0);
      const has = need.every(c => { const i = pool.indexOf(c); if (i < 0) return false; pool.splice(i, 1); return true; });
      if (!e.purse || !has || !(pv > e.n) || e.purse.length > 11 || (!e.change && !/^(an apple|a pear|a peach|a bag of grapes|a plum|a banana|two apples)$/.test(e.what))) { bad.push(l.id + ' ' + JSON.stringify(e).slice(0, 140)); if (bad.length > 3) break; } }
    if (bad.length) out.fails.push('Market Street THE COUNTER dealt: ' + bad.join(' | '));
    else out.oks.push('Market Street THE COUNTER dealt: ' + n + ' pay errands (' + Object.keys(kinds).map(k => k + ' ' + kinds[k]).join(', ') + '): his handful always holds the fewest coins for the price, more than the price, at most 11 coins; every fruit has its picture'); }
  if (counterOk.length) out.oks.push('Market Street THE COUNTER played: ' + counterOk.length + ' pay errands at the counter (a coin on and back, count-on biggest first, total on the counter): ' + counterOk.slice(0, 6).join(' | '));
  return out;
};
if (require.main === module) {
  (async () => { let browser = null; try { browser = await require('playwright').chromium.launch(); } catch (e) {}
    const r = await module.exports(browser); if (browser) await browser.close();
    r.oks.forEach(x => console.log(' ok ' + x)); r.fails.forEach(x => console.log(' FAIL ' + x)); console.log('FAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
}
