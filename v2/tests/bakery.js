/* 2.0 TEST: The Bakery (v2/app/games/bakery/), the fractions game, played as a made-up boy.
   1. The bank: one level per lesson in skill order, each lesson page built; every order has its ask and its why; THE JUDGE says yes to
      every fair way (cuts at any turn, either order) and no to everything else (a cut off the middle, uneven cuts, too few or too many
      pieces in the box, the smaller piece, uneven plates).
   2. The page: builds v2/, opens a level the way a lesson does (?skill=...&from=lesson), plays the whole morning at 1366x768 with real
      knife drags and taps (worked out from the screen: the order and the pies he sees), 2 misses on purpose, and the first 3 orders at
      390x844. Checks: no page errors; a miss costs (crumbs), shows the bar, and the same order comes back; the morning ends on the
      payoff and the end card; "Back to the lesson" posts half-done; one pay (preview) per first-try right; nothing wider than the screen.
      BK_SHOTS=<dir> saves pictures.
   Run alone: node v2/tests/bakery.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'bakery');
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.BAKEBANK, bad = [];
  const ring = (n, turn) => Array.from({ length: n }, (_, i) => turn + i * 360 / n);
  /* G-BAKE DEPTH 1 (009, 063): fresh orders. Deal 150 of every kind of every level (and 150 revisits that must not repeat the order
     missed) BEFORE the checks below, so the same two-right checks judge every fresh order too. Then: a fresh order is the level's own kind,
     its bottoms are only ones that level's hand-written orders use (its grade), the kiddush places are untouched, asks name real people. */
  const hardN = [], fb = [], dens = d => d[0] === 'cmp' || d[0] === 'same' ? [d[1][1], d[2][1]] : d[0] === 'big' ? d[1] : d[0] === 'equal' ? [d[1], d[3]] : [d[1]];
  B.levels.forEach(l => { const kid0 = JSON.stringify(l.kid), own = l.items.filter((d, i) => !(l.kid || []).includes(i)), ks = [...new Set(own.map(d => d[0]))],
      G = [...new Set(l.items.flatMap(d => dens(d)).concat(l.id === 'B1' ? [] : l.id === 'B2' ? [] : [2, 3, 4, 6, 8]))];
    if (JSON.stringify(B.kinds(l.id).sort()) !== JSON.stringify(ks.slice().sort())) fb.push(l.id + ': kinds ' + B.kinds(l.id) + ' vs ' + ks);
    ks.forEach(k => { for (let j = 0; j < 150; j++) { const i = B.fresh(l.id, k), d = l.items[i];
      if (d[0] !== k) fb.push(l.id + ': asked ' + k + ', made ' + d[0]);
      dens(d).forEach(x => { if (!G.includes(x)) fb.push(l.id + ' ' + JSON.stringify(d.slice(0, -2)) + ': bottom ' + x + ' is not this grade'); });
      if (!/^(The |Two |Three |Four |No marks|The marks|[A-Z][a-z]+ |Reb )/.test(d[d.length - 2])) fb.push(l.id + ': odd ask ' + d[d.length - 2]);
      if (/ (wants|is) .*Give (it to )?them|^The \w+s (wants|is) |^The [\w ]+ (want|are) .*Give (it to )?him/.test(d[d.length - 2])) fb.push(l.id + ': grammar ' + d[d.length - 2]);
      const r = B.fresh(l.id, k, d); if (JSON.stringify(l.items[r].slice(0, -2)) === JSON.stringify(d.slice(0, -2)) && new Set(l.items.filter(x => x.fresh && x[0] === k).map(x => JSON.stringify(x.slice(0, -2)))).size > 1) fb.push(l.id + ': a revisit repeated ' + JSON.stringify(d.slice(0, -2))); } });
    /* DEPTH 2 (066): master orders (3 stars) are the same kinds and grade, judged below too, and their bottoms are on average bigger */
    ks.forEach(k => { const avg = h => { const a = []; for (let j = 0; j < 120; j++) { const d = l.items[B.fresh(l.id, k, null, h)]; if (h && !d.hard) fb.push(l.id + ': a master order not marked'); a.push(Math.max(...dens(d))); } return a.reduce((x, y) => x + y, 0) / a.length; };
      const e = avg(false), hd = avg(true); if (hd + 1e-9 < e) fb.push(l.id + ' ' + k + ': master orders are not bigger (' + hd.toFixed(2) + ' vs ' + e.toFixed(2) + ')'); hardN.push(l.id + ' ' + k + ' ' + e.toFixed(1) + '->' + hd.toFixed(1)); });
    if (JSON.stringify(l.kid) !== kid0) fb.push(l.id + ': kiddush places moved'); });
  if (fb.length) out.fails.push('Bakery fresh orders: ' + [...new Set(fb)].slice(0, 8).join('; '));
  else out.oks.push('Bakery fresh orders: ' + B.levels.reduce((a, l) => a + l.items.filter(d => d.fresh).length, 0) + ' fresh orders and revisits dealt; each its level\'s own kind and grade; every one judged below by the two-right checks; master orders (bottom avg) ' + hardN.filter(x => !/(\d\.\d)->\1$/.test(x)).join(', '));
  B.levels.forEach((l, n) => {
    if (l.n !== n) bad.push(l.id + ' out of order');
    if (!fs.existsSync(path.join(R, 'v2', 'app', l.lesson + '.html'))) bad.push(l.id + ': no lesson page ' + l.lesson);
    if (l.items.length < 8) bad.push(l.id + ': ' + l.items.length + ' orders (want 8)');
    l.items.forEach((d, i) => { const t = l.id + '#' + i, J = x => B.judge(l.id, i, x).ok;
      if (!d[d.length - 1] || !/[a-z]/.test(String(d[d.length - 2]))) bad.push(t + ': no ask or no why');
      if (d[0] === 'cut') { const k = d[1];
        [0, 17, 90, 133, 271].forEach(turn => { if (!J({ cuts: ring(k, turn) })) bad.push(t + ': fair cuts at ' + turn + ' judged wrong'); if (!J({ cuts: ring(k, turn).reverse() })) bad.push(t + ': fair cuts in another order judged wrong'); });
        if (J({ cuts: ring(k, 0), off: true })) bad.push(t + ': a cut off the middle judged right');
        if (J({ cuts: ring(k + 1, 0) }) || J({ cuts: ring(k - 1 || 1, 0) })) bad.push(t + ': the wrong number of pieces judged right');
        const uneven = ring(k, 0); uneven[1] += 360 / k * 0.3; if (J({ cuts: uneven })) bad.push(t + ': uneven pieces judged right'); }
      else if (d[0] === 'box') { for (let x = 0; x <= d[1]; x++) if (J(x) !== (x === d[2])) bad.push(t + ': box of ' + x + ' judged ' + J(x)); if (d[2] > d[1]) bad.push(t + ': asks for more pieces than the pie has'); }
      else if (d[0] === 'big') { if (d[1][0] === d[1][1]) bad.push(t + ': two pies cut the same'); d[1].forEach(x => { if (J(x) !== (x === Math.min.apply(null, d[1]))) bad.push(t + ': piece from the pie in ' + x + ' judged ' + J(x)); }); }
      else if (d[0] === 'line') { const a = d[2] / d[1]; if (!J(a) || !J(a + 0.3 / d[1]) || !J(a - 0.3 / d[1])) bad.push(t + ': a cut at ' + d[2] + '/' + d[1] + ' judged wrong');
        for (let m = 0; m <= d[1]; m++) if (m !== d[2] && J(m / d[1])) bad.push(t + ': the mark ' + m + '/' + d[1] + ' judged right'); if (d[2] > d[1] || d[2] < 1) bad.push(t + ': ' + d[2] + '/' + d[1] + ' is off the babka'); }
      else if (d[0] === 'jumps') { const a = d[2] / d[1]; if (!J({ parts: d[1], pos: a })) bad.push(t + ': the right jumps cut judged wrong');
        for (let p = 1; p <= 12; p++) if (p !== d[1] && J({ parts: p, pos: a })) bad.push(t + ': ' + p + ' jumps judged right');
        for (let m = 0; m <= d[1]; m++) if (m !== d[2] && J({ parts: d[1], pos: m / d[1] })) bad.push(t + ': the mark ' + m + '/' + d[1] + ' judged right'); }
      else if (d[0] === 'tray') { if (!J({ parts: d[1], lifted: d[2] })) bad.push(t + ': the right tray judged wrong');
        for (let p = 1; p <= 12; p++) for (let q = 0; q <= p; q++) if ((p !== d[1] || q !== d[2]) && J({ parts: p, lifted: q })) bad.push(t + ': ' + q + ' of ' + p + ' judged right'); }
      else if (d[0] === 'equal') { const want = d[2] * d[3] / d[1]; if (want !== Math.round(want) || d[1] === d[3]) bad.push(t + ': not a whole number of pieces, or the same tray');
        for (let x = 0; x <= d[3]; x++) if (J(x) !== (x === want)) bad.push(t + ': ' + x + ' of ' + d[3] + ' judged ' + J(x)); }
      else if (d[0] === 'wholes') { if (d[2] % d[1]) bad.push(t + ': ' + d[2] + '/' + d[1] + ' is not whole trays'); for (let x = 0; x <= 5; x++) if (J(x) !== (x * d[1] === d[2])) bad.push(t + ': ' + x + ' trays judged ' + J(x)); }
      else if (d[0] === 'cmp') { const [p, q] = [d[1], d[2]]; if (p[0] * q[1] === q[0] * p[1]) bad.push(t + ': the two shares are equal'); if (p[0] !== q[0] && p[1] !== q[1]) bad.push(t + ': not the same top or the same bottom');
        const big = p[0] / p[1] > q[0] / q[1] ? p : q, small = big === p ? q : p; if (!J(big) || J(small)) bad.push(t + ': the judge does not pick ' + big.join('/')); }
      else if (d[0] === 'name') { if (d[2] < 1 || d[2] > d[1]) bad.push(t + ': the box holds ' + d[2] + ' of ' + d[1]);
        for (let b = 1; b <= 12; b++) for (let q = 0; q <= 12; q++) if (J({ top: q, bot: b }) !== (q === d[2] && b === d[1])) bad.push(t + ': ' + q + '/' + b + ' judged ' + J({ top: q, bot: b })); }
      else if (d[0] === 'same') { const [p, q] = [d[1], d[2]], c = p[0] * q[1] - q[0] * p[1];
        if (c === 0) { if (!J('same') || J(p) || J(q)) bad.push(t + ': equal shares: only Same! is right'); }
        else { const big = c > 0 ? p : q, small = big === p ? q : p; if (!J(big) || J(small) || J('same')) bad.push(t + ': the judge does not pick ' + big.join('/')); } }
      else if (d[0] === 'share') { const N = d[1], P = d[2], fair = Array(P).fill(N / P);
        if (N % P) bad.push(t + ': ' + N + ' rolls cannot be shared fairly on ' + P);
        if (!J(fair)) bad.push(t + ': a fair share judged wrong');
        const un = fair.slice(); un[0]++; un[P - 1]--; if (J(un)) bad.push(t + ': an uneven share judged right'); }
      else bad.push(t + ': unknown kind ' + d[0]); }); });
  if (bad.length) out.fails.push('Bakery bank: ' + bad.slice(0, 8).join('; '));
  else out.oks.push('Bakery bank: ' + B.levels.length + ' levels, ' + B.levels.reduce((a, l) => a + l.items.length, 0) + ' orders; the judge takes every fair way and nothing else');
  /* 1b. Ticket Rush (G-BAKE): every round has its right ticket and 2+ look-alikes; no look-alike is the same amount as the dark part
     (so a boy is never marked wrong for a true answer); the judge takes only the right ticket. */
  const rb = [], val = (t, r) => { if (r.model === 'bar') { const [a, b] = t.split('/').map(Number); return a / b; }
    const [a, u] = t.split(' '), den = { half: 2, halves: 2, third: 3, thirds: 3, quarter: 4, quarters: 4, fourth: 4, fourths: 4 }[u]; return den ? a / den : NaN; };
  B.levels.forEach(l => { for (let i = 0; i < 400; i++) { const r = B.rush(l.id);
    if (r.looks.length < 2) rb.push(l.id + ': ' + r.right + ' has ' + r.looks.length + ' look-alikes');
    if (Math.abs(val(r.right, r) - r.k / r.d) > 1e-9) rb.push(l.id + ': ' + r.right + ' is not ' + r.k + ' of ' + r.d);
    r.looks.forEach(x => { if (!(Math.abs(val(x.t, r) - r.k / r.d) > 1e-9)) rb.push(l.id + ': look-alike ' + x.t + ' is the same amount as ' + r.right); if (B.judgeRush(r, x.t).ok) rb.push(l.id + ': look-alike ' + x.t + ' judged right'); });
    if (!B.judgeRush(r, r.right).ok) rb.push(l.id + ': ' + r.right + ' judged wrong'); } });
  if (rb.length) out.fails.push('Bakery Ticket Rush bank: ' + [...new Set(rb)].slice(0, 6).join('; '));
  else out.oks.push('Bakery Ticket Rush bank: ' + B.levels.length * 400 + ' rounds; every look-alike is a real mistake, never the same amount');
  /* G-BAKE step 7: the Delivery Run rounds (BAKEBANK.ride): each Grade 3 level asks its own skill; the right label is right, no look-alike is */
  const fv = t => { const m = /^(\d+)\/(\d+)$/.exec(t); return m ? +m[1] / +m[2] : NaN; }, eq = (a, b) => Math.abs(a - b) < 1e-9, kinds = {}, db = [];
  for (const l of B.levels) for (let i = 0; i < 600; i++) { const r = B.ride(l.id), want = { B2: 'fair', B3: 'line', B3B: 'equal', B3C: 'wholes', B3D: 'more' }[l.id];
    kinds[r.kind] = (kinds[r.kind] || 0) + 1;
    if (want && r.kind !== want) db.push(l.id + ' rode ' + r.kind);
    if (!B.judgeRush(r, r.right).ok || r.looks.length < 2) db.push(l.id + ' ' + r.right + ': right not taken or fewer than 2 look-alikes');
    for (const x of r.looks) { const j = B.judgeRush(r, x.t); if (j.ok || !j.coach) db.push(l.id + ' ' + x.t + ': a look-alike taken or not coached');
      if (r.kind === 'equal' && eq(fv(x.t), fv(r.right))) db.push(l.id + ' ' + x.t + ' = ' + r.right);
      if (r.kind === 'wholes' && eq(fv(x.t), r.w)) db.push(l.id + ' ' + x.t + ' is ' + r.w + ' trays');
      if (r.kind === 'more' && fv(x.t) > r.k / r.d + 1e-9) db.push(l.id + ' ' + x.t + ' is more than ' + r.k + '/' + r.d); }
    if (r.kind === 'fair' && (r.right !== 'e' + r.d || r.looks.some(x => x.t === r.right || !/^[eu][234]$/.test(x.t)) || !r.looks.some(x => x.t === 'u' + r.d))) db.push(l.id + ' fair ' + r.right + ': wrong right pie or look-alikes ' + JSON.stringify(r.looks));
    if (r.kind === 'line' && (!eq(fv(r.right), r.k / r.d) || r.k < 1 || r.k >= r.d || r.looks.some(x => fv(x.t) < 0 || fv(x.t) > 1))) db.push(l.id + ' ' + r.right + ': not k/d inside the block, or a look-alike off the block');
    if (r.kind === 'equal' && !eq(fv(r.right), r.k / r.d)) db.push(l.id + ' ' + r.right + ' is not ' + r.k + '/' + r.d);
    if (r.kind === 'wholes' && !eq(fv(r.right), r.w)) db.push(l.id + ' ' + r.right + ' is not ' + r.w + ' trays');
    if (r.kind === 'more' && !(fv(r.right) > r.k / r.d && (r.right.split('/')[1] === String(r.d) || r.right.split('/')[0] === String(r.k)))) db.push(l.id + ' ' + r.right + ' is not more with the same top or bottom'); }
  if (!kinds.equal || !kinds.wholes || !kinds.more || !kinds.name || !kinds.line || !kinds.fair) db.push('a ride kind never came: ' + JSON.stringify(kinds));
  if (db.length) out.fails.push('Bakery Delivery Run bank: ' + [...new Set(db)].slice(0, 6).join('; '));
  else out.oks.push('Bakery Delivery Run bank: ' + B.levels.length * 600 + ' rounds ' + JSON.stringify(kinds) + '; each Grade 3 level rides its own skill, the right label only');
  if (!browser) return out;
  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2bake-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Bakery: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
  const SHOTS = process.env.BK_SHOTS; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  async function play(w, h, all, misses, lv, opt) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = w + 'x' + h + '-' + lv.id;
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    if (opt && opt.init) await pg.addInitScript(opt.init); const trace = [];
    await pg.addInitScript(() => { window.GKIT_SPEED = 8; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.__posted = []; window.parent.postMessage = function (m) { window.__posted.push(m); }; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    let k = 0; const shot = async n => { if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, tag + '-' + String(k++).padStart(2, '0') + '-' + n + '.png') }); };
    /* the knife: a drag on the pie, in the pie's own units (radius 100, the middle at 0,0) */
    const drag = async (a, b) => { const r = await pg.$eval('#pie', s => { const q = s.getBoundingClientRect(); return { x: q.left, y: q.top, w: q.width, h: q.height }; });
      const s = Math.min(r.w, r.h) / 230, cx = r.x + r.w / 2, cy = r.y + r.h / 2;
      await pg.mouse.move(cx + a[0] * s, cy + a[1] * s); await pg.mouse.down(); await pg.mouse.move(cx + (a[0] + b[0]) / 2 * s, cy + (a[1] + b[1]) / 2 * s, { steps: 3 }); await pg.mouse.move(cx + b[0] * s, cy + b[1] * s, { steps: 3 }); await pg.mouse.up(); await pg.waitForTimeout(80); };
    const P = (deg, r) => [Math.cos(deg * Math.PI / 180) * r, Math.sin(deg * Math.PI / 180) * r];
    /* what a boy does for each order, worked out from what is on the screen */
    async function doIt(d, miss) {
      if (d[0] === 'cut') { const n = d[1];
        if (miss) return drag([-95, -45], [95, -45]);   /* a cut that misses the middle */
        if (n === 3) { for (const g of [-90, 30, 150]) await drag([0, 0], P(g, 98)); return; }
        await drag(P(200, 96), P(20, 96)); if (n === 4) await drag(P(290, 96), P(110, 96)); return; }
      if (d[0] === 'box') { const pcs = await pg.$$('#pie .bk-pc'), want = miss ? (d[2] < pcs.length ? d[2] + 1 : d[2] - 1) : d[2];
        for (let i = 0; i < want; i++) await pcs[i].click(); return pg.click('#send'); }
      if (d[0] === 'big') { const pies = await pg.$$eval('.bk-two .bk-pie', ss => ss.map(s => s.querySelectorAll('.bk-pc').length));
        const pick = miss ? pies.indexOf(Math.max.apply(null, pies)) : pies.indexOf(Math.min.apply(null, pies));
        return pg.click('#pie' + pick + ' .bk-pc'); }
      if (d[0] === 'jumps') { const parts = miss ? d[1] + 1 : d[1]; for (let i = 1; i < parts; i++) await pg.click('#more'); }
      if (d[0] === 'line' || d[0] === 'jumps') { const r = await pg.$eval('#babka', e => { const q = e.getBoundingClientRect(); return { x: q.left, y: q.top + q.height / 2, w: q.width }; });
        const at = miss && d[0] === 'line' ? (d[2] < d[1] ? d[2] + 1 : d[2] - 1) / d[1] : d[2] / d[1];   /* he reads the marks: counts jumps from 0 */
        await pg.mouse.move(r.x + r.w * 0.5, r.y); await pg.mouse.down(); await pg.mouse.move(r.x + r.w * at, r.y, { steps: 5 }); await pg.mouse.up();
        return pg.click('#cutnow'); }
      if (d[0] === 'tray') { const parts = miss ? d[1] + 1 : d[1];   /* he reads the bottom number, then the top */
        for (let i = 1; i < parts; i++) await pg.click('#more');
        const pcs = await pg.$$('#mybar .bk-tp'); for (let i = 0; i < Math.min(d[2], pcs.length); i++) await pcs[i].click(); return pg.click('#send'); }
      if (d[0] === 'equal') { const sold = await pg.$$eval('#soldbar .bk-tp', x => [x.length, x.filter(e => e.classList.contains('sold')).length]), pcs = await pg.$$('#mybar .bk-tp');
        let want = sold[1] * pcs.length / sold[0]; if (miss) want = want < pcs.length ? want + 1 : want - 1;   /* worked out from the two trays on the screen */
        for (let i = 0; i < want; i++) await pcs[i].click(); return pg.click('#send'); }
      if (d[0] === 'wholes') { const trays = await pg.$$('.bk-trayb'), per = await pg.$$eval('#tb0 .bk-tp', x => x.length);
        let want = d[2] / per; if (miss) want = want + 1 <= trays.length ? want + 1 : want - 1;   /* the order's top over the pieces in a tray he sees */
        for (let i = 0; i < want; i++) await trays[i].click(); return pg.click('#send'); }
      if (d[0] === 'cmp') { const pans = await pg.$$eval('.bk-pan', ps => ps.map(p => { const t = p.querySelectorAll('.bk-tp'); return [[].filter.call(t, e => e.classList.contains('sold')).length, t.length]; }));
        const more = pans[0][0] * pans[1][1] > pans[1][0] * pans[0][1] ? 0 : 1;   /* worked out from the shaded pieces on the screen */
        return pg.click('.bk-pan[data-j="' + (miss ? 1 - more : more) + '"]'); }
      if (d[0] === 'name') { const n = await pg.$$eval('#namebar .bk-tp', x => [x.length, x.filter(e => e.classList.contains('sold')).length]);   /* read off the cake on the screen */
        const top = miss ? n[0] : n[1], bot = miss ? n[1] : n[0];   /* the miss: top and bottom swapped */
        for (let i = 1; i < bot; i++) await pg.click('#bm'); if (top === 0) await pg.click('#tl'); for (let i = 1; i < top; i++) await pg.click('#tm'); return pg.click('#send'); }
      if (d[0] === 'same') { const pans = await pg.$$eval('.bk-pan', ps => ps.map(p => { const t = p.querySelectorAll('.bk-tp'); return [[].filter.call(t, e => e.classList.contains('sold')).length, t.length]; }));
        const c = pans[0][0] * pans[1][1] - pans[1][0] * pans[0][1];   /* worked out from the shaded pieces on the screen */
        if (c === 0) return miss ? pg.click('.bk-pan[data-j="0"]') : pg.click('#same');
        return miss ? pg.click('#same') : pg.click('.bk-pan[data-j="' + (c > 0 ? 0 : 1) + '"]'); }
      if (d[0] === 'share') { const plates = await pg.$$('.bk-plate'), N = await pg.$$eval('#tray .bk-roll', x => x.length);
        for (let i = 0; i < N; i++) await plates[miss ? 0 : i % plates.length].click(); }
    }
    try {
      await pg.goto('http://v2.test/games/bakery/index.html?skill=' + lv.skill + '&from=lesson'); await pg.waitForSelector('#go', { timeout: 20000 }); await shot('title');
      await pg.click('#go');
      await pg.waitForSelector('.gk-open', { timeout: 8000 }).catch(() => {}); await pg.waitForTimeout(500); await shot('opening');
      const skip = await pg.$('.gk-skip'); if (skip) await skip.click();
      await pg.waitForSelector('.bk-counter .bk-ask', { timeout: 15000 });
      let missed = 0, seen = 0, wide = 0; const kinds = {}, mk = {};
      for (let step = 0; step < 30; step++) {
        await pg.waitForFunction(() => document.querySelector('.bk-counter.bk-in .bk-work:not(.bk-out):not(.bk-crumbs)') && !document.querySelector('.gk-miss') || document.querySelector('.gk-pay') || document.querySelector('.bk-end'), null, { timeout: 15000 });
        if (await pg.$('.gk-pay, .bk-end')) break;
        await pg.waitForTimeout(500);
        const st = await pg.evaluate(() => window.__bake.state());
        if (!all && seen >= 3) break;
        if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2 || [].some.call(document.querySelectorAll('.bk-counter, .bk-plate, .bk-pie, .bk-gold'), e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1 || r.bottom > innerHeight + 1; }))) wide++;
        kinds[st.cur.kind] = 1;
        await shot('order-' + st.cur.kind);
        const miss = missed < misses && seen % 3 === 1 && !(opt && opt.noMissOn && opt.noMissOn(st.cur));
        trace.push({ kind: st.cur.kind, d: st.cur.d, revisit: st.cur.revisit, fresh: st.cur.fresh, carry: st.cur.carry, hard: st.cur.hard, tag: await pg.$eval('#tag', e => e.textContent).catch(() => ''), miss, seen });
        const crumbs = st.crumbs;
        await doIt(st.cur.d, miss);
        if (miss) {
          missed++; await pg.waitForSelector('.gk-miss', { timeout: 5000 }); await pg.waitForTimeout(400); await shot('miss');
          const sm = await pg.evaluate(() => ({ cr: window.__bake.state().crumbs, moved: [document.documentElement, document.body, document.querySelector('#ui')].some(e => e && (e.scrollTop || e.scrollLeft)) }));
          if (sm.moved) out.fails.push('Bakery ' + tag + ': the scene scrolled away on a miss');
          if (sm.cr !== crumbs + 1) out.fails.push('Bakery ' + tag + ': a miss cost nothing (crumbs ' + crumbs + ' then ' + sm.cr + ')');
          const how = await pg.$('.gk-miss .gk-how'); if (how && missed === 1) { await how.click(); await pg.waitForSelector('.bk-why'); await shot('how'); await pg.click('.bk-why button'); }
          else await pg.click('.gk-miss .gk-gotit');
          await pg.waitForFunction(q => (window.__bake.state().cur || {}).seq !== q || document.querySelector('.bk-again'), st.cur.seq, { timeout: 8000 }).catch(() => {});
          mk[st.cur.kind] = (mk[st.cur.kind] || 0) + 1; const wantTeach = mk[st.cur.kind] >= 2; if (wantTeach) mk[st.cur.kind] = 0;
          if (!!(await pg.$('.bk-again')) !== wantTeach) out.fails.push('Bakery ' + tag + ': ' + (wantTeach ? 'the same mistake twice did not send him back to the teaching' : 'the teaching came back after one miss'));
          if (await pg.$('.bk-again')) { await pg.waitForTimeout(300); await shot('teach-again'); await pg.click('.bk-again button');   /* the same mistake twice: back to the teaching */
            await pg.waitForFunction(q => (window.__bake.state().cur || {}).seq !== q, st.cur.seq, { timeout: 8000 }).catch(() => {}); }
          const same = await pg.evaluate(() => window.__bake.state().cur);
          if (same.i !== st.cur.i) out.fails.push('Bakery ' + tag + ': after a miss the same order did not come back');
        } else {
          await pg.waitForTimeout(300); if (seen === 0) await shot('right');
          await pg.waitForFunction(q => (window.__bake.state().cur || {}).seq !== q || document.querySelector('.gk-pay, .bk-end'), st.cur.seq, { timeout: 15000 })
            .catch(() => out.fails.push('Bakery ' + tag + ': order ' + st.cur.i + ' (' + st.cur.kind + ') done right but did not move on'));
          if (await pg.$('.gk-miss')) { out.fails.push('Bakery ' + tag + ': a right ' + st.cur.kind + ' was judged a miss'); await pg.click('.gk-miss .gk-gotit'); }
        }
        seen++;
      }
      if (all) {
        await pg.waitForSelector('.gk-pay', { timeout: 15000 }); await pg.waitForTimeout(1500); await shot('payoff'); await pg.click('.gk-payok');
        await pg.waitForSelector('.bk-end #back', { timeout: 8000 }); await pg.waitForTimeout(1300); await shot('end');
        if (opt && opt.check) await opt.check(pg, trace, tag, shot);
        const s = await pg.evaluate(() => window.__bake.state());
        if (s.stage.firstTry !== s.firsts) out.fails.push('Bakery ' + tag + ': paid ' + s.stage.firstTry + ' times for ' + s.firsts + ' first-try right answers');
        const tr = s.tricks || []; if (tr.some((x, i) => i && x === tr[i - 1])) out.fails.push('Bakery ' + tag + ': the same trick twice in a row (' + tr.join(', ') + ')');
        if (!tr.length) out.fails.push('Bakery ' + tag + ': quick right answers played no trick (zoom off?)');
        if (s.firsts !== 9 - missed) out.fails.push('Bakery ' + tag + ': ' + s.firsts + ' first-try, want ' + (9 - missed) + ' (9 orders: the kiddush has 2 parts)');
        await pg.click('#back'); const posted = await pg.evaluate(() => window.__posted);
        if (posted.indexOf('half-done') < 0) out.fails.push('Bakery ' + tag + ': Back to the lesson did not post half-done');
        else out.oks.push('Bakery ' + tag + ': opened at ' + lv.id + ' from the lesson, played the morning (' + Object.keys(kinds).join(', ') + ') with ' + missed + ' misses (each cost crumbs and came back), payoff and end card, ' + s.firsts + ' paid, tricks: ' + (s.tricks || []).join(' ') + ', Back to the lesson');
      } else out.oks.push('Bakery ' + tag + ': first ' + seen + ' orders played (' + Object.keys(kinds).join(', ') + ')');
      if (wide) out.fails.push('Bakery ' + tag + ': wider than the screen on ' + wide + ' orders');
      if (errs.length) out.fails.push('Bakery ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
    } catch (e) { out.fails.push('Bakery ' + tag + ': ' + String(e).slice(0, 220)); }
    await ctx.close();
  }
  const ONLY = process.env.BK_LV ? process.env.BK_LV.split(',') : null, want = id => !ONLY || ONLY.indexOf(id) >= 0;   /* BK_LV=B1,B3 plays only those (a quick look) */
  if (want(B.levels[0].id)) await play(1366, 768, true, 2, B.levels[0]);
  if (want(B.levels[1].id)) await play(1366, 768, true, 1, B.levels[1]);
  if (want(B.levels[1].id)) await play(390, 844, false, 1, B.levels[1]);
  if (want(B.levels[0].id)) await play(390, 844, false, 0, B.levels[0]);
  /* G-BAKE DEPTH 1 (BK_LV=DEPTH): (a) a first morning: 1 fresh order; one miss brings, two orders later, a NEW order of the same kind
     ('A second look', other numbers); right the first time: 'You fixed' on the end card, the Baker's book counts it, the kind leaves the
     missed list. (b) a replay morning with that kind still missed (and 2 stars, so 3 fresh): order 2 is the carried kind, new numbers.
     (c) the bakery map: today's special, the window (2 bakes in it, the next one named), the Baker's book opens and closes. */
  if (ONLY && ONLY.indexOf('DEPTH') >= 0) {
    const lvA = B.by.B3D, dp = [];
    await play(1366, 768, true, 1, lvA, { check: async (pg, tr, tag, shot) => {
      const mi = tr.findIndex(x => x.miss), m = tr[mi], back = tr.slice(mi + 1).find(x => x.revisit);
      if (!m) dp.push('(a) no miss was made');
      else if (!back) dp.push('(a) no revisit after the miss on ' + m.kind + ' (orders: ' + tr.map(x => x.kind + (x.revisit ? '*' : '')).join(' ') + ')');
      else { if (back.kind !== m.kind) dp.push('(a) revisit kind ' + back.kind + ' after a miss on ' + m.kind);
        if (JSON.stringify(back.d.slice(0, -2)) === JSON.stringify(m.d.slice(0, -2))) dp.push('(a) the revisit repeated the same numbers ' + JSON.stringify(m.d.slice(0, -2)));
        if (tr.indexOf(back) - mi !== 3) dp.push('(a) the revisit came ' + (tr.indexOf(back) - mi) + ' orders after the miss (want 3: the missed order again, then one more... counted as orders seen)'); }
      const nf1 = new Set(tr.filter(x => x.fresh && !x.revisit).map(x => JSON.stringify(x.d))).size; if (nf1 !== 1) dp.push('(a) first morning: ' + nf1 + ' fresh orders (want 1)');
      const e = await pg.evaluate(() => ({ t: document.querySelector('.bk-end').innerText, book: JSON.parse(localStorage.getItem('bk-book') || '{}'), miss: JSON.parse(localStorage.getItem('bk-miss') || '{}') }));
      if (!/You fixed: /.test(e.t)) dp.push('(a) end card lacks "You fixed": ' + e.t.slice(0, 160));
      if (!e.book.B3D || e.book.B3D.fixed !== 1 || e.book.B3D.mornings !== 1) dp.push('(a) book ' + JSON.stringify(e.book));
      if ((e.miss.B3D || []).length) dp.push('(a) the fixed kind is still on the missed list ' + JSON.stringify(e.miss));
      dp.push('OK a: ' + tr.map(x => x.kind + (x.miss ? '!' : '') + (x.revisit ? '*' : '') + (x.fresh ? '+' : '')).join(' ')); } });
    await play(1366, 768, true, 0, lvA, { init: () => { if (!sessionStorage.getItem('bkdepth')) { sessionStorage.setItem('bkdepth', '1'); localStorage.setItem('bk-miss', JSON.stringify({ B3D: ['cmp'] })); localStorage.setItem('bk-stars', JSON.stringify({ B3D: 2 })); } },
      check: async (pg, tr, tag) => {
        const c = tr[1]; if (!c || !c.carry || c.kind !== 'cmp') dp.push('(b) order 2 is not the carried cmp: ' + JSON.stringify(c && { k: c.kind, carry: c.carry }));
        const nf = new Set(tr.filter(x => x.fresh && !x.revisit).map(x => JSON.stringify(x.d))).size; if (nf !== 3) dp.push('(b) replay morning: ' + nf + ' fresh orders (want 3)');
        const e = await pg.evaluate(() => ({ t: document.querySelector('.bk-end').innerText, miss: JSON.parse(localStorage.getItem('bk-miss') || '{}') }));
        if (!/You fixed/.test(e.t) || (e.miss.B3D || []).length) dp.push('(b) the carried kind was right first time but not fixed: ' + JSON.stringify(e.miss));
        dp.push('OK b: ' + tr.map(x => x.kind + (x.carry ? '^' : '') + (x.fresh ? '+' : '')).join(' ')); } });
    /* (d) DEPTH 2 (066): a morning he has 3 stars on: 3 master orders (marked, tagged 'Master baker order'), played right like any order */
    await play(1366, 768, true, 0, B.by.B3, { init: () => localStorage.setItem('bk-stars', JSON.stringify({ B3: 3 })),
      check: async (pg, tr) => { const hs = tr.filter(x => x.hard), n = new Set(hs.map(x => JSON.stringify(x.d))).size;
        if (n !== 3) dp.push('(d) 3-star morning: ' + n + ' master orders (want 3)');
        if (!hs.some(x => /Master baker order/.test(x.tag))) dp.push('(d) no Master baker order tag: ' + hs.map(x => x.tag).join('/'));
        dp.push('OK d: ' + hs.map(x => x.kind + ' ' + x.d[2] + '/' + x.d[1]).join(', ')); } });
    for (const [w, h] of [[1366, 768], [390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
      pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
      await pg.addInitScript(() => { window.GKIT_SPEED = 8; localStorage.setItem('bk-seen', '1'); localStorage.setItem('bk-stars', JSON.stringify({ B1: 3, B2: 2, B3E: 1 })); localStorage.setItem('bk-book', JSON.stringify({ B1: { mornings: 4, fresh: 9, fixed: 2, fixedKinds: ['box', 'cut'] } })); });
      await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); } return r.abort(); });
      await pg.goto('http://v2.test/games/bakery/index.html'); await pg.waitForTimeout(800);
      if (!(await pg.$('.bk-map'))) { const go = await pg.$('#go'); if (go) await go.click(); await pg.waitForSelector('.bk-map', { timeout: 8000 }).catch(() => {}); }
      const m = await pg.evaluate(() => ({ on: document.querySelectorAll('.bk-wslot.on img').length, nx: (document.querySelector('.bk-wnext') || {}).innerText || '', sp: (document.querySelector('.bk-special') || {}).innerText || '',
        imgs: [].every.call(document.querySelectorAll('.bk-wslot.on img'), i => i.complete && i.naturalWidth > 0), wide: document.documentElement.scrollWidth > innerWidth + 2 }));
      if (m.on !== 2 || !m.imgs) dp.push('(c) ' + w + ': window shows ' + m.on + ' bakes (want 2, pictures loaded ' + m.imgs + ')');
      if (!/Name the part/.test(m.nx)) dp.push('(c) ' + w + ': next goal ' + m.nx);
      if (!/Today's special/.test(m.sp)) dp.push('(c) ' + w + ': no special row');
      if (m.wide) dp.push('(c) ' + w + ': map wider than the screen');
      if (SHOTS) { await pg.$eval('.bk-win', e => e.scrollIntoView()); await pg.screenshot({ path: path.join(SHOTS, w + '-depth-map.png') }); }
      await pg.click('#bookgo'); await pg.waitForSelector('.bk-book table');
      const bt = await pg.$eval('.bk-book', e => e.innerText); if (!/cutting fair pieces/.test(bt) || !/boxing the right pieces/.test(bt)) dp.push('(c) ' + w + ': book ' + bt.slice(0, 120));
      if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, w + '-depth-book.png') });
      await pg.click('.bk-book button'); if (await pg.$('.bk-book')) dp.push('(c) ' + w + ': the book did not close');
      if (errs.length) dp.push('(c) ' + w + ': page errors ' + errs.join(' | '));
      dp.push('OK c ' + w + ': window ' + m.on + ', ' + m.sp.replace(/\s+/g, ' ').slice(0, 70)); await ctx.close();
    }
    const bad2 = dp.filter(x => !/^OK/.test(x));
    if (bad2.length) out.fails.push('Bakery DEPTH: ' + bad2.join('; '));
    else out.oks.push('Bakery DEPTH: ' + dp.join(' | '));
  }
  for (const id of ['B3E', 'B3', 'B3B', 'B3C', 'B3D', 'B4']) if (want(id)) { await play(1366, 768, true, 2, B.by[id]); await play(390, 844, false, 1, B.by[id]); }
  /* Ticket Rush in the browser: 12 right tickets at 1366 (one look-alike on purpose: coached, counted), the rail speeds up as he does well;
     at 390 the first 3 tickets. Tickets are tapped where they are on the screen, while they move. */
  async function rushPlay(w, h, lv, goal) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = w + 'x' + h + '-rush-' + lv;
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/bakery/index.html?rush=' + lv); await pg.waitForSelector('#go', { timeout: 20000 }); await pg.click('#go'); await pg.waitForSelector('.bk-tkt');
      if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, tag + '-0.png') });
      let missed = false, n = 0, coached = '';
      while (n++ < 600) { if (await pg.$('#ragain')) break; const st = await pg.evaluate(() => window.__bake.rq()); if (!st || st.got >= goal) break;
        const pick = await pg.evaluate(([right, miss, w]) => { const t = [].slice.call(document.querySelectorAll('.bk-tkt:not(.hit)')).filter(e => { const b = e.getBoundingClientRect(); return b.left >= 0 && b.right <= w; });
          const e = t.filter(e => miss ? e.textContent !== right : e.textContent === right)[0]; if (!e) return null; e.click(); return e.textContent; }, [st.r.right, !missed, w]);
        if (pick != null && !missed) { missed = true; await pg.waitForTimeout(120); coached = await pg.$eval('#rhint', e => e.textContent); }
        else if (pick != null && SHOTS && n < 8) await pg.screenshot({ path: path.join(SHOTS, tag + '-1.png') });
        await pg.waitForTimeout(pick != null ? 620 : 200); }
      const st = await pg.evaluate(() => window.__bake.rq());
      if (goal >= 12) { await pg.waitForSelector('#ragain', { timeout: 15000 }); if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, tag + '-end.png') });
        const d = await pg.evaluate(() => window.__bake.rushDone), sum = Object.values(d.traps).reduce((a, b) => a + b, 0);
        if (d.got !== 12 || sum !== 1 || d.firsts !== 11) out.fails.push('Bakery ' + tag + ': expected 12 tickets, 1 look-alike caught, 11 first time; got ' + JSON.stringify(d));
        else if (!/Count|count|Top|bottom/.test(coached)) out.fails.push('Bakery ' + tag + ': no coaching line after a look-alike (' + coached + ')');
        else if (!(d.adapt.length && d.adapt[d.adapt.length - 1][2] > 80)) out.fails.push('Bakery ' + tag + ': the rail never sped up: ' + JSON.stringify(d.adapt));
        else out.oks.push('Bakery ' + tag + ': 12 tickets, a look-alike coached ("' + coached + '"), rail ' + d.adapt.map(a => a[2]).join(' > ') + ' px/s, end card'); }
      else if (!st || st.got < goal) out.fails.push('Bakery ' + tag + ': only ' + (st && st.got) + ' of ' + goal + ' tickets');
      else out.oks.push('Bakery ' + tag + ': first ' + goal + ' tickets played');
      const wide = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1); if (wide) out.fails.push('Bakery ' + tag + ': wider than the screen');
      if (errs.length) out.fails.push('Bakery ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
    } catch (e) { out.fails.push('Bakery ' + tag + ': ' + String(e).slice(0, 220)); }
    await ctx.close();
  }
  if (want('RUSH')) { await rushPlay(1366, 768, 'B3E', 12); await rushPlay(390, 844, 'B1', 3); }
  /* G-BAKE step 5, THE DELIVERY RUN (ride.js) in the browser, ridden with the real keys (Up / Down) or a tap on a family's label:
     'right' rides 10 boxes to the family whose label names the dark part (one wrong family on purpose: coached, the same box rides on),
     the street speeds up, the end card, and Enter rides again at once. 'middle' never steers: it must not earn 2 stars (8 first tries),
     and after 2 misses on one box the bike waits for him. At 390 the first 3 boxes by tapping the labels. */
  async function ridePlay(w, h, lv, how, goal) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = w + 'x' + h + '-ride-' + how + '-' + lv;
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.BK_RIDE_SPEED = 3; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/bakery/index.html?ride=' + lv); await pg.waitForSelector('#go', { timeout: 20000 }); await pg.click('#go'); await pg.waitForSelector('#rcv');
      let missed = how !== 'right', waited = false, coached = '', shots = 0, n = 0;
      while (n++ < 3000) { const st = await pg.evaluate(() => window.BAKERIDE.state()); if (!st || st.mode === 'end' || st.got >= goal) break;
        if (st.waiting) { waited = true; if (SHOTS && shots < 3) await pg.screenshot({ path: path.join(SHOTS, tag + '-' + shots++ + '-wait.png') }); }
        if (how === 'middle') { if (st.waiting) { if (!/Take your time/.test(coached)) coached = await pg.$eval('#rhint', e => e.textContent);   /* rev3: he also waits to choose; keep the after-2-misses line */ await pg.keyboard.press('Enter'); await pg.waitForTimeout(400); const s3 = await pg.evaluate(() => window.BAKERIDE.state());   /* rev2 MUST 1: Enter frees the bike */
            if (s3 && s3.mode !== 'end' && s3.got === st.got && s3.misses === st.misses && s3.waiting && s3.v < 1) { out.fails.push('Bakery ' + tag + ': Enter did not free the waiting bike'); break; }
          }
          await pg.waitForTimeout(60); continue; }
        if (st.line) {   /* step 9, the number line block (B3): move jump by jump, then drop; first box dropped one jump off on purpose */
          const aim = !missed ? (st.line.k > 1 ? st.line.k - 1 : st.line.k + 1) : st.line.k, got0 = st.got, m0 = st.misses;
          if (how === 'tap') { const off = await pg.$eval('#rcv', c => { const r = c.getBoundingClientRect(); return [r.left, r.top]; }); await pg.mouse.click(off[0] + st.line.xs[aim], off[1] + st.line.y - 6); await pg.click('#rdrop'); }
          else { let g = 0; while (g++ < 20 && (await pg.evaluate(() => window.BAKERIDE.state().line.pos)) !== aim) await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('Enter'); }
          let k = 0; while (k++ < 100) { const s2 = await pg.evaluate(() => window.BAKERIDE.state()); if (!s2 || s2.got !== got0 || s2.misses !== m0 || s2.mode === 'end') break; await pg.waitForTimeout(30); }
          if (SHOTS && shots < 3) await pg.screenshot({ path: path.join(SHOTS, tag + '-' + shots++ + '-line.png') });
          if (!missed) { missed = true; coached = await pg.$eval('#rhint', e => e.textContent); }
          continue; }
        const r = st.labels.indexOf(st.right), wrong = st.labels.findIndex((t, i) => t != null && i !== r), aim = !missed ? wrong : r;
        if (st.gap != null && st.gap < w * 0.9 && aim >= 0) {
          if (how === 'tap') { const ok = await pg.evaluate(t => { const e = [].slice.call(document.querySelectorAll('.bk-rsign')).filter(x => (x.dataset.t || x.textContent) === t && x.parentNode.style.visibility !== 'hidden')[0]; if (!e) return false; e.click(); return true; }, st.labels[aim]); if (ok) { await pg.waitForTimeout(500); continue; } }
          else while ((await pg.evaluate(() => window.BAKERIDE.state().lane)) !== aim) { await pg.keyboard.press(aim < (await pg.evaluate(() => window.BAKERIDE.state().lane)) ? 'ArrowUp' : 'ArrowDown'); }
          if (SHOTS && shots < 2 && st.gap < w * 0.5) await pg.screenshot({ path: path.join(SHOTS, tag + '-' + shots++ + '-ride.png') });
          const got0 = st.got, m0 = st.misses; let k = 0; while (k++ < 200) { const s2 = await pg.evaluate(() => window.BAKERIDE.state()); if (!s2 || s2.got !== got0 || s2.misses !== m0 || s2.mode === 'end') break; if (s2.waiting) await pg.keyboard.press('Enter'); await pg.waitForTimeout(30); }
          if (!missed) { missed = true; coached = await pg.$eval('#rhint', e => e.textContent); }
        } else await pg.waitForTimeout(40); }
      if (goal >= 10) { await pg.waitForSelector('#ragain', { timeout: 20000 }); if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, tag + '-end.png') });
        const d = await pg.evaluate(() => window.__bake.rideDone), sum = Object.values(d.traps).reduce((a, b) => a + b, 0);
        if (how === 'right') {
          if (d.got !== 10 || sum !== 1 || d.firsts !== 9) out.fails.push('Bakery ' + tag + ': expected 10 boxes, 1 wrong family, 9 first time; got ' + JSON.stringify(d));
          else if (!/Count|count|Top|bottom|pieces|more/.test(coached)) out.fails.push('Bakery ' + tag + ': no coaching line after a wrong family (' + coached + ')');
          else if (!(d.adapt.length && d.adapt[d.adapt.length - 1][2] > 1)) out.fails.push('Bakery ' + tag + ': the street never sped up: ' + JSON.stringify(d.adapt));
          else { await pg.keyboard.press('Enter'); await pg.waitForTimeout(400); const again = await pg.evaluate(() => window.BAKERIDE.state());
            if (!again || again.got !== 0) out.fails.push('Bakery ' + tag + ': Enter on the end card did not ride again');
            else out.oks.push('Bakery ' + tag + ': 10 boxes in ' + d.t.toFixed(1) + ' s (test speed x3), a wrong family coached ("' + coached + '"), pace ' + d.adapt.map(a => a[2]).join(' > ') + ', Enter rides again'); } }
        else if (!/bottom|count/i.test(coached)) out.fails.push('Bakery ' + tag + ': the wait after 2 misses does not show how (' + coached + ')');
        else if (d.firsts >= 8 || !waited) out.fails.push('Bakery ' + tag + ': never steering earned ' + d.firsts + ' first tries (2 stars need 8) or the bike never waited (' + waited + ')');
        else out.oks.push('Bakery ' + tag + ': never steering: ' + d.firsts + ' of 10 first tries (cannot earn 2 stars), the bike waited after 2 misses'); }
      else { const st = await pg.evaluate(() => window.BAKERIDE.state()); if (!st || st.got < goal) out.fails.push('Bakery ' + tag + ': only ' + (st && st.got) + ' of ' + goal + ' boxes'); else out.oks.push('Bakery ' + tag + ': first ' + goal + ' boxes by tapping the labels'); }
      const wide = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1); if (wide) out.fails.push('Bakery ' + tag + ': wider than the screen');
      if (errs.length) out.fails.push('Bakery ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
    } catch (e) { out.fails.push('Bakery ' + tag + ': ' + String(e).slice(0, 220)); }
    await ctx.close();
  }
  /* G-BAKE rev3 MUSTs (bakery-gbake-rev3.json): 'idle' gives no input at all: no lane may be judged (no right, no miss), the bike waits at
     the families with the clock stopped and asks him to choose; then one steer + Enter answers. 'pause' presses P (and the Pause button):
     the street, the clock and the bike freeze under a cover, Enter / Keep going rides on from the same spot; at 390 the controls fit. */
  async function rideStill(w, h, lv, how) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 700 }), pg = await ctx.newPage(), errs = [], tag = w + 'x' + h + '-ride-' + how + '-' + lv;
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.BK_RIDE_SPEED = 3; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    const st = () => pg.evaluate(() => window.BAKERIDE.state());
    try {
      await pg.goto('http://v2.test/games/bakery/index.html?ride=' + lv); await pg.waitForSelector('#go', { timeout: 20000 }); await pg.click('#go'); await pg.waitForSelector('#rcv');
      if (how === 'idle') {
        let s = null, k = 0; while (k++ < 200) { s = await st(); if (s && (s.waiting || s.got || s.misses)) break; await pg.waitForTimeout(60); }
        if (!s || !s.waiting || s.got || s.misses) { out.fails.push('Bakery ' + tag + ': with no input the lane was judged or the bike never waited: ' + JSON.stringify(s && { got: s.got, misses: s.misses, waiting: s.waiting })); }
        else { const t0 = s.t; await pg.waitForTimeout(2500); const s2 = await st(), ask = await pg.$eval('#rhint', e => e.textContent);
          if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, tag + '-wait.png') });
          if (s2.got || s2.misses || !s2.waiting || Math.abs(s2.t - t0) > 0.01) out.fails.push('Bakery ' + tag + ': idle 2.5 s more: ' + JSON.stringify({ got: s2.got, misses: s2.misses, waiting: s2.waiting, t0: t0, t: s2.t }));
          else if (!/Which family|Which pie|Drop it at/.test(ask)) out.fails.push('Bakery ' + tag + ': the wait does not ask him to choose (' + ask + ')');
          else if (s2.line) { const off = await pg.$eval('#rcv', c => { const r = c.getBoundingClientRect(); return [r.left, r.top]; });   /* B4 may start with a number line block */
            await pg.mouse.click(off[0] + s2.line.xs[s2.line.k], off[1] + s2.line.y - 6); await pg.click('#rdrop');
            let s3 = null; k = 0; while (k++ < 100) { s3 = await st(); if (s3.got || s3.misses) break; await pg.waitForTimeout(40); }
            if (s3.got !== 1 || s3.misses) out.fails.push('Bakery ' + tag + ': the line block did not take his drop'); else out.oks.push('Bakery ' + tag + ': no input on a number line block = no answer (clock stopped at ' + t0.toFixed(1) + ' s); his drop then delivers'); }
          else { const r = s2.labels.indexOf(s2.right);
            if (w < 700) await pg.evaluate(t => { const e = [].slice.call(document.querySelectorAll('.bk-rsign')).filter(x => (x.dataset.t || x.textContent) === t && x.parentNode.style.visibility !== 'hidden')[0]; if (e) e.click(); }, s2.labels[r]);
            else { while ((await st()).lane !== r) await pg.keyboard.press(r < (await st()).lane ? 'ArrowUp' : 'ArrowDown'); await pg.keyboard.press('Enter'); }
            let s3 = null; k = 0; while (k++ < 100) { s3 = await st(); if (s3.got || s3.misses) break; await pg.waitForTimeout(40); }
            if (s3.got !== 1 || s3.misses) out.fails.push('Bakery ' + tag + ': after his choice the box did not go to the family: ' + JSON.stringify({ got: s3.got, misses: s3.misses }));
            else out.oks.push('Bakery ' + tag + ': no input = no answer (bike waits at the families, clock stopped at ' + t0.toFixed(1) + ' s, "' + ask + '"); his choice then delivers'); } } }
      else {
        let s = null, k = 0; while (k++ < 200) { s = await st(); if (s && s.mode === 'play' && s.dist > 50 && !s.waiting) break; await pg.waitForTimeout(40); }
        const bad = [];
        if (w < 700) { const fit = await pg.evaluate(() => { const bs = [].slice.call(document.querySelectorAll('.bk-rctl button')).filter(b => b.getClientRects().length).map(b => b.getBoundingClientRect());
            return bs.every(r => r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight) && bs.every((r, i) => i === 0 || r.left >= bs[i - 1].right - 0.5); });
          if (!fit) bad.push('the Pause / Hop / Stop buttons do not fit side by side at ' + w); }
        for (const via of ['key', 'button']) {
          if (via === 'key') await pg.keyboard.press('p'); else await pg.click('#rpause');
          await pg.waitForTimeout(150); const a = await st(), cover = await pg.$('#play .bk-pause'); await pg.waitForTimeout(1200); const b = await st();
          if (!a.paused || !cover) bad.push(via + ': Pause did not open');
          if (b.t !== a.t || b.dist !== a.dist) bad.push(via + ': the clock or street moved while paused (' + a.t.toFixed(2) + ' > ' + b.t.toFixed(2) + ', ' + a.dist.toFixed(0) + ' > ' + b.dist.toFixed(0) + ')');
          await pg.keyboard.press('ArrowDown'); if ((await st()).lane !== a.lane) bad.push(via + ': steering worked under the cover');
          if (SHOTS && via === 'key') await pg.screenshot({ path: path.join(SHOTS, tag + '-paused.png') });
          if (via === 'key') await pg.keyboard.press('Enter'); else await pg.click('#rgo');
          await pg.waitForTimeout(500); const c = await st();
          if (c.paused || await pg.$('#play .bk-pause')) bad.push(via + ': Keep going did not close the pause');
          else if (!(c.dist > b.dist || c.waiting)) bad.push(via + ': the ride did not go on after the pause');
          if (c.got !== a.got || c.misses !== a.misses) bad.push(via + ': the pause changed the score'); }
        if (bad.length) out.fails.push('Bakery ' + tag + ': ' + bad.join('; '));
        else out.oks.push('Bakery ' + tag + ': P and the Pause button freeze the street and the clock under a cover; Enter / Keep going rides on; no score change'); }
      if (errs.length) out.fails.push('Bakery ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
    } catch (e) { out.fails.push('Bakery ' + tag + ': ' + String(e).slice(0, 220)); }
    await ctx.close();
  }
  if (want('RIDESTILL')) { await rideStill(1366, 768, 'B3C', 'idle'); await rideStill(390, 844, 'B4', 'idle'); await rideStill(1366, 768, 'B1', 'pause'); await rideStill(390, 844, 'B3D', 'pause'); }
  if (want('RIDE')) { await ridePlay(1366, 768, 'B1', 'right', 10); await ridePlay(1366, 768, 'B3E', 'middle', 10); await ridePlay(390, 844, 'B2', 'tap', 3); await ridePlay(1366, 768, 'B2', 'right', 10); }
  /* G-BAKE step 7: each Grade 3 level rides on its own skill (BAKEBANK.ride): the same amount, whole trays, more; B4 mixes them */
  if (want('RIDE3')) { for (const lv of ['B3', 'B3B', 'B3C', 'B3D']) await ridePlay(1366, 768, lv, 'right', 10); await ridePlay(1366, 768, 'B3D', 'middle', 10); await ridePlay(390, 844, 'B4', 'tap', 4); await ridePlay(390, 844, 'B3C', 'tap', 3); await ridePlay(390, 844, 'B3', 'tap', 3); }
  return out;
};
if (require.main === module) {
  (async () => { let browser = null; try { browser = await require('playwright').chromium.launch(); } catch (e) {}
    const r = await module.exports(browser); if (browser) await browser.close();
    r.oks.forEach(x => console.log(' ok ' + x)); r.fails.forEach(x => console.log(' FAIL ' + x)); console.log('FAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
}
