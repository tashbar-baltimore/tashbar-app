/* 2.0 TEST: The Builders' Yard 2.0 (v2/app/games/yard/), the place-value game, played as a made-up boy.
   1. The bank: 19 levels in ladder order (A1..A8 The Little Yard, Level 1; B1..J4), every item's key is judged right and a wrong load wrong, every item has its order,
      a WHY, a "How to do it", and choices that hold the key; the item on the page never holds its key.
   2. The page: builds v2/, plays a run of B1 at 1366x768 with 2 misses on purpose and the first 4 orders of C2 at 390x844.
      Checks: no page errors; a miss on a load shows itself on the wagon (RULES 15: extra pieces tumble off, missing ones glow) with one short line, no paragraph; the run ends on its end card; one pay (preview) per first-try
      right order; no order twice in a run (re-asks aside); nothing wider than the screen.
   Run alone: node v2/tests/yard.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'yard');
  const win = {}; const run = f => new Function('window', fs.readFileSync(path.join(D, f), 'utf8'))(win);
  run('bank.js'); run('help.js'); const B = win.YARDBANK, H = win.YARDHELP;
  const want = 'K1 K8 K9 K2 K3 K6 K7 K4 K5 A1 A2 A3 A4 A5 A6 A7 A8 A9 D7 W3 AW B1 B2 B3 B4 E1 E2 E3 C1 C2 J1 J2 J3 J4 D1 D2 D3 D4 D5 D6 W1 W2 Q1 Q2 Q3 R1 R2 R3 R4 Q4 Q5 Q6 Q7 Q8 Q9 X1 V1 V2 V3 V4 M1 M2 M3 M4 M5 M6 N1 V5 V6 X2 X3 Z1 M7 G1 U1 U2 U3 U4';
  if (B.levels.map(l => l.id).join(' ') !== want) out.fails.push('Yard bank: levels are ' + B.levels.map(l => l.id).join(' ') + ', want ' + want);
  { /* the lesson order (bank.js YORDER) is remade from the lessons: LADDER.json and half.js. Mixed review comes only from levels before his in it (ingredient 11 f) */
    const lad = JSON.parse(fs.readFileSync(path.join(R, 'v2', 'app', 'lessons', 'LADDER.json'), 'utf8')).subjects.find(x => x.key === 'MATH').rungs, src = fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'half.js'), 'utf8');
    const re = /'([^']+)': \{ game: 'yard'[^}]*?skill: '([^']+)'(?:, lv: '([^']+)')?/g, Hm = {}; let m; while ((m = re.exec(src))) Hm[m[1]] = m[3] ? m[3].split(',') : B.levels.filter(l => l.skill === m[2]).map(l => l.id);
    const o = []; lad.forEach(r => { const id = r.k.replace(/^\//, '').replace(/\.html$/, ''); (Hm[id] || []).forEach(x => { if (o.indexOf(x) < 0) o.push(x); }); });
    const ids = B.levels.map(l => l.id); ids.forEach((x, i) => { if (o.indexOf(x) >= 0) return; let j = i + 1; while (j < ids.length && o.indexOf(ids[j]) < 0) j++; o.splice(j >= ids.length ? o.length : o.indexOf(ids[j]), 0, x); });
    if ((B.order || []).join(' ') !== o.join(' ')) out.fails.push('Yard order: bank.js YORDER is stale; set it to: ' + o.join(' ')); else out.oks.push('Yard order: ' + o.length + ' levels in lesson order, review only from earlier ones'); }
  let n = 0; const bad = [];
  B.levels.forEach((l, k) => {
    const L = B.level(l.id); if (l.n !== k) bad.push(l.id + ' out of order');
    const step = Math.max(1, Math.floor(L.count / 120));   /* every level, about 120 items each */
    for (let i = 0; i < L.count; i += step) { n++;
      const it = B.item(l.id, i), a = B.judge(l.id, i, '__').right;
      if (!B.judge(l.id, i, a).ok) bad.push(l.id + '#' + i + ' the key is judged wrong');
      if (B.judge(l.id, i, a + '1').ok) bad.push(l.id + '#' + i + ' a wrong load is judged right');
      if ('right' in it || 'key' in it) bad.push(l.id + '#' + i + ' the page item holds its key');
      const sh = H.show(it), h = H.howTo(it); if (!sh || !sh.html || !sh.say || !H.why(it, a) || !H.missSay(it, a) || !h.steps.length) bad.push(l.id + '#' + i + ' help');
      if (/which|has|stretch|cmp|hop/.test(it.op)) { const ch = H.choices(it).map(String); if (ch.indexOf(String(a)) < 0) bad.push(l.id + '#' + i + ' the key is not among the choices'); }
    }
  });
  if (bad.length) out.fails.push('Yard bank: ' + bad.length + ' problems, e.g. ' + bad.slice(0, 5).join('; ')); else out.oks.push('Yard bank: ' + want.split(' ').length + ' levels in order, ' + n + ' items checked, keys, judge, help and choices right');
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2yard-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Yard: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary' };
  async function play(w, h, lv, orders, miss) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.__YARD_ROBOT = { fork: 'right', speed: 8 }; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    const tag = w + 'x' + h + ' ' + lv;
    try {
      await pg.goto('http://v2.test/games/yard/index.html?lv=' + lv); await pg.waitForFunction(() => window.__yard && window.__yard.state().R, null, { timeout: 90000 });   /* past a yard's story opening (M3) */
      let seenPick = 0, seenFix = 0, missed = 0, sent = 0, sawWhy = false, seenMiss = false, keyOnPage = false; const seen = {}; let twice = false;
      for (let k = 0; k < orders; k++) {
        await pg.waitForFunction(() => { const s = window.__yard.state(); return !s.R || s.armed; }, null, { timeout: 90000 });
        const s = await pg.evaluate(() => { const s = window.__yard.state(); return { R: !!s.R, cur: s.cur, again: /Again/.test((document.querySelector('.yd-qt small') || {}).textContent || '') }; });
        if (!s.R) break;
        keyOnPage = keyOnPage || JSON.stringify(s.cur).indexOf('right') >= 0;
        const id = s.cur.lv + ':' + s.cur.i; if (!s.again && seen[id]) twice = true; seen[id] = 1;
        const right = B.judge(s.cur.lv, s.cur.i, '__').right, m = !s.again && miss.indexOf(k) >= 0;
        if (s.cur.pick) seenPick++; if (s.cur.fix != null) seenFix++;   /* REV-FLAG-BUILD MUST 3: part 2 (check the wagons) and part 3 (fix the load) */
        const v = m && s.cur.pick ? String(s.cur.pick.find(x => String(x) !== right)) : m ? (s.cur.op === 'order' ? right.split(', ').reverse().join(', ') : s.cur.op === 'near' ? String(String(s.cur.d[1]) === right ? s.cur.d[2] : s.cur.d[1]) : String(Number(right) + 10)) : right;   /* near: the farther wagon */
        if (m) missed++; sent++;
        const seq0 = await pg.evaluate(() => window.__yard.state().seq);
        await pg.evaluate(v => window.__yard.send(v), v);
        if (m) { await pg.waitForSelector('#gotit', { timeout: 30000 });
          const load = /build|est|near|sum|place|join|jump|part|hop/.test(s.cur.op) && s.cur.lv !== 'U4' && !s.cur.pick,   /* U4 is a keypad: his number crossed out on the sign */ txt = (await pg.textContent('#why')).replace('Got it', '').trim();
          if (s.cur.op === 'big' || s.cur.lv === 'U4') { await pg.waitForTimeout(800); const fx = await pg.evaluate(() => window.__yard.W.missFx()); if (!(fx.ghosts + fx.extras + fx.signs)) out.fails.push('Yard ' + tag + ': a wrong answer (' + s.cur.lv + ') shows nothing in the world (RULES 15, YARD-CS3-FIX2)'); }
          if (load) { await pg.waitForTimeout(3500); const fx = await pg.evaluate(() => window.__yard.W.missFx());
            if (fx.ghosts && !fx.marks) out.fails.push('Yard ' + tag + ': missing pieces (' + s.cur.lv + ') have no bright +n marker over them (YARD-R15)');
            if (!(fx.ghosts + fx.extras)) out.fails.push('Yard ' + tag + ': a wrong load (' + s.cur.lv + ') shows no ghost and no extra piece');
            else if (fx.fallen < fx.extras) out.fails.push('Yard ' + tag + ': extra pieces did not fall off (' + fx.fallen + ' of ' + fx.extras + ')');
          }
          if (txt.split(/\s+/).length > 10 || /Remember/.test(txt)) out.fails.push('Yard ' + tag + ': the miss line is more than one short line: ' + txt.slice(0, 80));
          if (!seenMiss && process.env.YARD_SHOT) { await pg.waitForTimeout(load ? 0 : 2500); await pg.screenshot({ path: process.env.YARD_SHOT + '-' + w + '-' + lv + '-miss.png' }); }
          seenMiss = true; sawWhy = sawWhy || !!txt;
          if (missed === 1) { await pg.click('#how'); await pg.waitForTimeout(300); }   /* How to do it over the miss card: its Got it must still move on (MISTAKES 20) */
          await pg.click('#gotit');
          await pg.waitForTimeout(400); if (await pg.isVisible('#why #gotit')) await pg.click('#why #gotit'); }   /* the same mistake twice opens the teaching card (TEACH, PRACTICE, DEEPEN 2026-12-20): its Got it moves him on */
        else await pg.waitForFunction(q => !window.__yard.state().R || window.__yard.state().seq !== q, seq0, { timeout: 60000 });
      }
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push('Yard ' + tag + ': wider than the screen');
      if (keyOnPage) out.fails.push('Yard ' + tag + ': the item on the page holds its key');
      if (lv === 'B1' && orders >= 20 && !(seenPick >= 3 && seenFix >= 3)) out.fails.push('Yard ' + tag + ': the three parts did not come (check the wagons ' + seenPick + ', fix the load ' + seenFix + '; REV-FLAG-BUILD MUST 3)');
      if (twice) out.fails.push('Yard ' + tag + ': the same order came twice in one run');
      if (miss.length && !sawWhy) out.fails.push('Yard ' + tag + ': nothing shown after a miss');
      if (orders >= 30) {
        await pg.waitForSelector('.yd-endcard', { timeout: 60000 }).catch(() => {});
        if (!await pg.$('.yd-endcard')) out.fails.push('Yard ' + tag + ': the run did not reach its end card');
        const st = await pg.evaluate(() => window.__yard.state().stage);
        if (st.firstTry !== 20 - missed) out.fails.push('Yard ' + tag + ': paid ' + st.firstTry + ' first-try orders, want ' + (20 - missed));
      }
      if (errs.length) out.fails.push('Yard ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      else out.oks.push('Yard ' + tag + ': sent ' + sent + ' loads (' + missed + ' missed on purpose), no errors');
    } catch (e) { out.fails.push('Yard ' + tag + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  /* 3. The skill is the move (2026-12-15; E1, J4 2026-12-16): J3, E2, E1 (piles) and J4 played with the real +/- buttons (across a 9 or a 0 the pieces trade in front of him), C1 by choosing the bigger wagon */
  async function taps(lv, n) {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.__YARD_ROBOT = { fork: 'right', speed: 8 }; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    let trades = 0, ok = 0;
    try {
      await pg.goto('http://v2.test/games/yard/index.html?cab=0&lv=' + lv);   /* the + / - panel (G-YARD-5: the crane cab is tested in cab() below) */
      for (let k = 0; k < n; k++) {
        await pg.waitForFunction(() => window.__yard && window.__yard.state().armed, null, { timeout: 90000 });
        const it = await pg.evaluate(() => window.__yard.state().cur), seq0 = await pg.evaluate(() => window.__yard.state().seq);
        if (it.op === 'jump') { const d = it.d[1], m = Math.abs(d), cnt = { m: Math.floor(m / 1000), h: Math.floor(m / 100) % 10, t: Math.floor(m / 10) % 10, o: m % 10 };   /* 20 more: two beams */
          for (const key of ['m', 'h', 't', 'o']) for (let c = 0; c < cnt[key]; c++) await pg.click('.yd-pm[data-k="' + key + '"][data-d="' + (d > 0 ? 1 : -1) + '"]'); }
        else if (it.op === 'part') { const g = String(it.d[0]).split('').map(Number)[it.d[1]], key = ['h', 't', 'o'][it.d[1]];   /* he loads the missing part */
          for (let j = 0; j < g; j++) await pg.click('.yd-pm[data-k="' + key + '"][data-d="1"]'); }
        else if (it.op === 'join' || it.op === 'place' || it.op === 'build') { const g = it.op === 'build' ? String(it.d[0]).padStart(3, '0').split('').map(Number) : it.d.slice(0, 3), ks = g.length === 4 ? ['m', 'h', 't', 'o'] : ['h', 't', 'o'];   /* he loads the tens and ones (The Quarry: the cubes first) */
          for (let j = 0; j < g.length; j++) for (let c = 0; c < g[j]; c++) await pg.click('.yd-pm[data-k="' + ks[j] + '"][data-d="1"]'); }
        else if (it.op === 'div' && /^V[356]$/.test(it.lv)) {   /* M3: the long-division board: he writes each answer digit over its place; the left over comes from his work */
          const r = String(B.judge(it.lv, it.i, '').right).split(' R '), A = String(it.d[0]), b = Number(it.d[1]); let s0 = 0, part = +A[0]; while (s0 < A.length - 1 && part < b) { s0++; part = part * 10 + +A[s0]; }
          if (!await pg.$('.yd-ld')) out.fails.push('Yard taps ' + lv + ': no long-division board');
          for (const c of r[0].padStart(A.length - s0, '0')) await pg.click('.yd-key[data-k="' + c + '"]');
          const left = await pg.evaluate(() => ((document.querySelector('.yd-ldr b') || {}).textContent || '').trim()); if (left !== r[1]) out.fails.push('Yard taps ' + lv + ': the board left ' + left + ', the answer is R ' + r[1]); }
        else if (it.op === 'div') { const r = String(B.judge(it.lv, it.i, '').right).split(' R ');   /* he writes how many each, then what is left */
          for (let j = 0; j < 2; j++) { await pg.click('.yd-pile[data-i="' + j + '"]'); for (const c of r[j]) await pg.click('.yd-key[data-k="' + c + '"]'); } }
        else if (it.lv === 'G1') {   /* M3: tap the number both rows share */
          const r = String(B.judge(it.lv, it.i, '').right); if (!await pg.$('.yd-g1 .yd-gn[data-v="' + r + '"]')) out.fails.push('Yard taps G1: ' + r + ' is not in the rows'); else await pg.click('.yd-g1 .yd-gn[data-v="' + r + '"]'); }
        else if (it.lv === 'N1') {   /* M3: two rows and the sum, each typed from the right (Row 2's 0 is already there) */
          if (!await pg.$('.yd-n1')) out.fails.push('Yard taps N1: no two-row board');
          const a = Number(it.d[0]), b = Number(it.d[1]), rows = [[a * (b % 10), 0], [a * (b - b % 10), 1], [a * b, 0]];
          for (let k = 0; k < 3; k++) { for (const c of String(rows[k][0]).split('').reverse().slice(rows[k][1])) await pg.click('.yd-key[data-k="' + c + '"]'); if (k < 2) await pg.click('#send'); } }
        else if (it.lv === 'X3') {   /* M3: the step board: tap the sign that comes first, write what it makes, until one number is left */
          if (!await pg.$('.yd-xs')) out.fails.push('Yard taps X3: no step board');
          for (let g = 0; g < 8 && await pg.$('.yd-xop'); g++) {
            const t = await pg.evaluate(() => [...document.querySelectorAll('#xse > *')].filter(e => !e.classList.contains('yd-xv')).map(e => e.textContent)), P = { '×': 2, '÷': 2, '+': 1, '−': 1 };
            let lo = 0, hi = t.length; for (let i = 0; i < t.length; i++) { if (t[i] === '(' || t[i] === '[') lo = i + 1; if (t[i] === ')' || t[i] === ']') { hi = i; break; } }
            let b = -1; for (let i = lo; i < hi; i++) if (P[t[i]] && (b < 0 || P[t[i]] > P[t[b]])) b = i;
            const x = +t[b - 1], y = +t[b + 1], v = t[b] === '×' ? x * y : t[b] === '÷' ? x / y : t[b] === '+' ? x + y : x - y;
            await pg.click('.yd-xop[data-i="' + b + '"]'); for (const c of String(v)) await pg.click('.yd-key[data-k="' + c + '"]'); await pg.click('#send'); }
          if (await pg.evaluate(() => document.querySelector('#xse').textContent.trim()) !== String(B.judge(it.lv, it.i, '').right)) out.fails.push('Yard taps X3: the steps did not end at the answer'); }
        else if (it.op === 'big') { const cols = await pg.$('.yd-cols'), r = String(B.judge(it.lv, it.i, '').right).replace(/\D/g, '');   /* M5/M6 (seat M3): a column board, filled from the ones column left */
          if ((it.lv === 'M5' || it.lv === 'M6') && !cols) out.fails.push('Yard taps ' + lv + ': no column board');
          const need = () => pg.evaluate(() => { const c = window.__yard.inp().cols; return c && c.need ? c.need.kind : ''; });
          let needs = 0; for (const c of (cols ? r.split('').reverse() : r.split(''))) {
            if (await need() === 'break') { needs++; await pg.click('.yd-cneed'); }   /* M6: he taps the digit to break first */
            await pg.click('.yd-key[data-k="' + c + '"]');
            if (await need() === 'carry') { needs++; await pg.click('.yd-key[data-k="2"]'); if (await need() !== 'carry') out.fails.push('Yard taps ' + lv + ': a wrong carry was taken'); await pg.click('.yd-key[data-k="1"]'); } }   /* M5: he writes the 1 up top (a 2 is refused) */
          if (cols && it.lv === 'M5' && String(it.d[0]).slice(-1) * 1 + String(it.d[1]).slice(-1) * 1 >= 10 && !needs) out.fails.push('Yard taps ' + lv + ': the ones made 10 or more, but no carry was asked');
          if (cols && await pg.evaluate(() => (document.querySelector('#slot') || {}).textContent.replace(/\D/g, '')) !== r) out.fails.push('Yard taps ' + lv + ': the column board did not make ' + r); }   /* The Big Numbers: he writes it on the slip */
        else if (it.op === 'order') { for (const v of String(B.judge(it.lv, it.i, '').right).split(', ')) await pg.keyboard.press(String(it.d.map(String).indexOf(v) + 1)); }   /* the wagons, smallest first */
        else if (it.lv === 'D5') { const k = it.d[1] - it.d[0];   /* count up: blocks and beams on until the wagon holds the second number */
          for (let c = 0; c < k % 10; c++) await pg.click('.yd-pm[data-k="o"][data-d="1"]'); for (let c = 0; c < Math.floor(k / 10); c++) await pg.click('.yd-pm[data-k="t"][data-d="1"]'); }
        else if (it.op === 'hop') { const k = it.d[1] - it.d[0], key = it.lv === 'K3' || Math.abs(k) === 1 ? 'o' : Math.abs(k) === 10 ? 't' : 'h';   /* he turns the first load into the second */
          for (let c = 0; c < (it.lv === 'K3' ? k : 1); c++) await pg.click('.yd-pm[data-k="' + key + '"][data-d="' + (k > 0 ? 1 : -1) + '"]'); }   /* K3 make ten: a block at a time until the beam */
        else if (it.op === 'stretch') { const g = String(it.d[0]).padStart(3, '0').split('').map(Number);   /* he writes what each pile is worth */
          for (let j = it.d[0] < 100 ? 1 : 0; j < 3; j++) { await pg.click('.yd-pile[data-i="' + j + '"]'); for (const c of String(g[j] * [100, 10, 1][j])) await pg.click('.yd-key[data-k="' + c + '"]'); } }
        else if (it.op === 'cmp') { if (it.d[0] === it.d[1]) await pg.click('#same'); else { const bk = it.d[0] > it.d[1] ? '1' : '2', seqB = await pg.evaluate(() => window.__yard.state().R.right); await pg.keyboard.press(bk); await pg.keyboard.press(bk); await pg.waitForTimeout(300);   /* the bigger wagon twice: nothing is paid before the place (YARD-PV-J2-FIX) */
          if (await pg.evaluate(q => window.__yard.state().R.right !== q || !document.querySelector('.yd-tile[data-q]'), seqB)) { out.fails.push('Yard taps ' + lv + ': a second tap on the wagon skipped "Which place decides?"'); break; }
          const x = String(it.d[0]).padStart(4, '0'), y = String(it.d[1]).padStart(4, '0'); let q = 0; while (q < 3 && x[q] === y[q]) q++;   /* four places: cubes 0, slabs 1, beams 2, blocks 3 (M3 review 2) */ await pg.click('.yd-tile[data-q="' + q + '"]'); } }
        else if (it.op === 'has') { const r = String(B.judge(it.lv, it.i, '').right), k = [it.d[2], it.d[3], it.d[4]].map(String).indexOf(r); await pg.keyboard.press(String(k + 1)); }   /* B4, AW: he taps the one load (key 1-3) */
        else if (it.lv === 'U1' || it.lv === 'U4') { for (const c of String(B.judge(it.lv, it.i, '').right)) await pg.click('.yd-key[data-k="' + c + '"]'); }   /* the keypad, from the crate or the plot (M3 review 3) */
        else if (it.op === 'est' || it.op === 'near' || it.op === 'sum') { const g = String(B.judge(it.lv, it.i, '').right).padStart(3, '0').split('').map(Number), ks = g.length === 4 ? ['m', 'h', 't', 'o'] : ['h', 't', 'o'];   /* he builds the estimate (R3), the rounded number (R1, R2) or the answer (sum; Q5 to 4 digits) */
          for (let j = 0; j < g.length; j++) for (let c = 0; c < g[j]; c++) await pg.click('.yd-pm[data-k="' + ks[j] + '"][data-d="1"]'); }
        if (await pg.evaluate(() => { const t = document.querySelector('#trade'); return !!(t && !t.hidden && /ten|one/i.test(t.textContent)); })) trades++;
        if (it.op !== 'cmp' && it.op !== 'has') await pg.click('#send');
        if (it.lv === 'R4') { await pg.waitForSelector('.yd-tile[data-y]', { timeout: 20000 }); const est = Number(B.judge(it.lv, it.i, '').right); await pg.click('.yd-tile[data-y="' + (Math.abs(it.d[3] - est) <= it.d[2] ? 1 : 0) + '"]'); }   /* R4: then he says if Dov is close */
        await pg.waitForFunction(q => !!document.querySelector('#gotit') || window.__yard.state().seq !== q, seq0, { timeout: 60000 });
        if (await pg.$('#gotit')) { out.fails.push('Yard taps ' + lv + ': loading ' + it.d.join(' ') + ' with the buttons was judged wrong'); break; }
        ok++;
      }
      if (lv === 'J3' && !trades) out.fails.push('Yard taps J3: no trade was shown across a 9 or a 0');
      if (errs.length) out.fails.push('Yard taps ' + lv + ': page errors: ' + errs.slice(0, 3).join(' | '));
      else out.oks.push('Yard taps ' + lv + ': ' + ok + ' loads built with the buttons, ' + trades + ' trades shown, no errors');
    } catch (e) { out.fails.push('Yard taps ' + lv + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  /* 4. Trades chain (YARD-2: '99 + 1' could not be built): + on blocks at 99 makes 100, − on blocks at 100 makes 99, with the real buttons */
  { const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.__YARD_ROBOT = { fork: 'right', speed: 8 }; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/yard/index.html?cab=0&lv=A1'); await pg.waitForFunction(() => window.__yard && window.__yard.state().armed, null, { timeout: 90000 });
      await pg.evaluate(() => { const i = window.__yard.inp(); i.h = 0; i.t = 9; i.o = 9; });
      await pg.click('.yd-pm[data-k="o"][data-d="1"]'); const up = await pg.evaluate(() => { const i = window.__yard.inp(); return [i.h, i.t, i.o].join(''); });
      await pg.click('.yd-pm[data-k="o"][data-d="-1"]'); const dn = await pg.evaluate(() => { const i = window.__yard.inp(); return [i.h, i.t, i.o].join(''); });
      if (up !== '100' || dn !== '099') out.fails.push('Yard trades: 99 + 1 gave ' + up + ' and back − 1 gave ' + dn + ', want 100 and 099');
      else if (errs.length) out.fails.push('Yard trades: page errors: ' + errs.slice(0, 2).join(' | '));
      else out.oks.push('Yard trades: 99 + 1 = 100 and 100 − 1 = 99 with the block buttons (trades chain)');
    } catch (e) { out.fails.push('Yard trades: ' + String(e).slice(0, 200)); }
    await ctx.close(); }
  /* 4b. K3 make ten cannot be won without counting on (YARD-K review, MISTAKES 67): no beam buttons, and his k blocks cannot come off */
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.__YARD_ROBOT = { fork: 'right', speed: 8 }; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/yard/index.html?cab=0&lv=K3'); await pg.waitForFunction(() => window.__yard && window.__yard.state().armed, null, { timeout: 90000 });
      const it = await pg.evaluate(() => window.__yard.state().cur), k = Number(it.d[0]);
      const beams = await pg.$$('.yd-pm[data-k="t"]');
      for (let c = 0; c < k + 1; c++) { const b = await pg.$('.yd-pm[data-k="o"][data-d="-1"]'); if (b) await b.click(); }
      const after = await pg.evaluate(() => { const i = window.__yard.inp(); return i.t * 10 + i.o; });
      await pg.click('.yd-pm[data-k="o"][data-d="1"]');
      const one = await pg.evaluate(() => { const i = window.__yard.inp(); return i.t * 10 + i.o; });
      if (beams.length) out.fails.push('Yard K3: a beam button is on the panel (the beam swap wins without counting on)');
      else if (after !== k) out.fails.push('Yard K3: his ' + k + ' blocks could be taken off (load ' + after + ')');
      else if (one !== k + 1) out.fails.push('Yard K3: one block on gave ' + one + ', want ' + (k + 1));
      else if (errs.length) out.fails.push('Yard K3: page errors: ' + errs.slice(0, 2).join(' | '));
      else out.oks.push('Yard K3 at 390: no beam buttons, his ' + k + ' blocks stay; only blocks on make the beam');
    } catch (e) { out.fails.push('Yard K3: ' + String(e).slice(0, 200)); }
    await ctx.close(); }
  /* 5. The opening is shown, not read (GDIR change 2, GKIT): a first-time Start plays 3 painted scenes by themselves, then the first level starts */
  async function opening(w, h) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = w + 'x' + h + ' opening';
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.GKIT_SPEED = 2; window.__YARD_ROBOT = { fork: 'right', speed: 8 }; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/yard/index.html'); await pg.waitForSelector('.yd-title #go', { timeout: 60000 });
      await pg.evaluate(() => { window.__seen = []; setInterval(() => { const o = window.GKIT && GKIT.state.opening; if (o && o.scene >= 0 && window.__seen.indexOf(o.scene) < 0) window.__seen.push(o.scene); }, 40); });   /* counted in the page: a busy test machine is slow */
      await pg.click('#go');
      await pg.waitForSelector('.gk-open .gk-scene.on', { timeout: 15000 });
      const t0 = Date.now(), f0 = out.fails.length;
      if (process.env.YARD_SHOT) { await pg.waitForTimeout(500); await pg.screenshot({ path: process.env.YARD_SHOT + '-' + w + '-opening.png' }); }
      while (Date.now() - t0 < 40000) { if (await pg.evaluate(() => window.__yard.state().R)) break; await pg.waitForTimeout(150); }
      const seen = await pg.evaluate(() => window.__seen.length); if (seen < 3) out.fails.push('Yard ' + tag + ': the opening showed ' + seen + ' of 3 scenes');
      if (!await pg.evaluate(() => window.__yard.state().R)) out.fails.push('Yard ' + tag + ': the first level did not start after the opening');
      if (await pg.evaluate(() => GKIT.warnings.length)) out.fails.push('Yard ' + tag + ': GKIT warnings: ' + await pg.evaluate(() => GKIT.warnings.join(' | ')));
      if (errs.length) out.fails.push('Yard ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      else if (out.fails.length === f0) out.oks.push('Yard ' + tag + ': Start plays the 3 painted scenes by themselves, then the first level');
    } catch (e) { out.fails.push('Yard ' + tag + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  /* 5. THE CRANE CAB (G-YARD-5): on a load order he runs the gantry crane. 1366 by keys only: drive to each stack, hold Space to grab,
        drive to the wagon, Space drops, Enter sends: the order is right. 390 by taps: tap the wagon lifts a piece off (his load goes down),
        Send waits while the sling holds pieces, Undo puts it back; tap a stack grabs, the button drops it in; ?cab=0 is the + / - panel. */
  async function cab(w, h) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 700 }), pg = await ctx.newPage(), errs = [], tag = 'crane cab ' + w + 'x' + h, f0 = out.fails.length;
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; localStorage.setItem('yard2', JSON.stringify({ lv: {}, miss: {}, chSeen: { c00: 1, c0: 1, c2: 1 } })); });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    const C = () => pg.evaluate(() => window.__yard.W.cab.state()), I = () => pg.evaluate(() => { const i = window.__yard.inp(); return i.h * 100 + i.t * 10 + i.o; }), wf = (f, a, t) => pg.waitForFunction(f, a, { timeout: t || 15000, polling: 150 });
    try {
      if (w >= 700) {
        await pg.goto('http://v2.test/games/yard/index.html?lv=B1'); await wf(() => window.__yard && window.__yard.state().armed && window.__yard.W.cab.state().on, null, 90000);
        const it = await pg.evaluate(() => window.__yard.state().cur), want = Number(B.judge(it.lv, it.i, '__').right), g = [Math.floor(want / 100) % 10, Math.floor(want / 10) % 10, want % 10], X = { slab: -2.4, beam: 0, block: 2.4 };
        for (const [p, kind] of [[0, 'slab'], [1, 'beam'], [2, 'block']]) { if (!g[p]) continue;
          for (let t = 0; t < 80; t++) { const c = await C(); if (c.over === kind && !c.moving) break; const kx = X[kind] > c.x + 0.3 ? 'ArrowRight' : X[kind] < c.x - 0.3 ? 'ArrowLeft' : null, kz = c.z > -2.9 ? 'ArrowUp' : null;
            if (kx) await pg.keyboard.down(kx); if (kz) await pg.keyboard.down(kz); await pg.waitForTimeout(110); if (kx) await pg.keyboard.up(kx); if (kz) await pg.keyboard.up(kz); await pg.waitForTimeout(160); }
          for (let j = 0; j < g[p]; j++) { await pg.keyboard.press(' '); await wf(n => window.__yard.W.cab.state().held.n >= n, j + 1); }
          if (!(await pg.evaluate(() => document.getElementById('send').disabled))) out.fails.push('Yard ' + tag + ': Send is open while pieces hang in the sling');
          for (let t = 0; t < 80; t++) { const c = await C(); if (c.over === 'wagon' && !c.moving) break; await pg.keyboard.down('ArrowDown'); await pg.waitForTimeout(130); await pg.keyboard.up('ArrowDown'); await pg.waitForTimeout(120); }
          await pg.keyboard.press(' '); await wf(() => window.__yard.W.cab.state().held.n === 0 && !window.__yard.W.cab.state().moving); await pg.waitForTimeout(1300); }
        const got = await I(); if (got !== want) out.fails.push('Yard ' + tag + ': by keys the crane loaded ' + got + ', the order is ' + want);
        const seq0 = await pg.evaluate(() => window.__yard.state().seq), r0 = await pg.evaluate(() => window.__yard.state().R.right); await pg.keyboard.press('Enter');
        await wf(q => window.__yard.state().seq !== q, seq0, 30000); if (await pg.evaluate(() => window.__yard.state().R.right) !== r0 + 1) out.fails.push('Yard ' + tag + ': the crane-built load was not judged right');
        if (process.env.YARD_SHOT) await pg.screenshot({ path: process.env.YARD_SHOT + '-' + w + '-cab.png' });
      } else {
        await pg.goto('http://v2.test/games/yard/index.html?lv=D1'); await wf(() => window.__yard && window.__yard.state().armed && window.__yard.W.cab.state().on, null, 90000); await pg.waitForTimeout(1500);
        const n0 = await I(), wp = await pg.evaluate(() => window.__yard.W.cab.screenOf('wagon')); await pg.touchscreen.tap(wp.x, wp.y + 10);
        await wf(() => window.__yard.W.cab.state().held.n === 1 && window.__yard.W.cab.state().held.k); const n1 = await I();
        if (!(n1 < n0)) out.fails.push('Yard ' + tag + ': a tap on the wagon did not lift a piece off (' + n0 + ' then ' + n1 + ')');
        if (!(await pg.evaluate(() => document.getElementById('send').disabled))) out.fails.push('Yard ' + tag + ': Send is open while a lifted piece hangs in the sling');
        if (await pg.textContent('#cact') !== 'Put back') out.fails.push('Yard ' + tag + ': with a lifted piece the button does not say Put back');
        await pg.tap('#cundo'); await pg.waitForTimeout(400); if (await I() !== n0) out.fails.push('Yard ' + tag + ': Undo did not put the lifted piece back');
        await pg.tap('.yd-cget[data-k="o"]'); await wf(() => window.__yard.W.cab.state().held.k === 'block');
        await pg.tap('#cact'); await wf(() => window.__yard.W.cab.state().held.n === 0 && !window.__yard.W.cab.state().moving); await pg.waitForTimeout(600);
        if (await I() !== n0 + 1) out.fails.push('Yard ' + tag + ': a tapped block did not land in the wagon (' + n0 + ' then ' + await I() + ')');
        /* REV-G-YARD-5 M1: lift twice and put each back on its stack; with a load that is not the start, Send must open again */
        for (let r = 0; r < 2; r++) { const wq = await pg.evaluate(() => window.__yard.W.cab.screenOf('wagon')); await pg.touchscreen.tap(wq.x, wq.y + 10);
          await wf(() => window.__yard.W.cab.state().held.n === 1);
          await pg.tap('#cact'); await wf(() => window.__yard.W.cab.state().held.n === 0 && !window.__yard.W.cab.state().moving, null, 20000); await pg.waitForTimeout(500); }
        const nb = await I(), sendShut = await pg.evaluate(() => document.getElementById('send').disabled);
        if (nb === n0 + 1) out.fails.push('Yard ' + tag + ': two lifts and put backs did not change the load');
        else if (nb !== n0 && sendShut) out.fails.push('Yard ' + tag + ': after Put back Send stays shut with a load of ' + nb + ' (start ' + n0 + ')');
        if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push('Yard ' + tag + ': wider than the screen');
        const cov = await pg.evaluate(() => { const r = document.querySelector('.yd-panel').getBoundingClientRect(); return [...document.querySelectorAll('.yd-cget,#cact,#cundo,#send')].filter(b => { const q = b.getBoundingClientRect(); return q.right > innerWidth + 1 || q.bottom > innerHeight + 1 || q.left < -1; }).length; });
        if (cov) out.fails.push('Yard ' + tag + ': ' + cov + ' crane buttons off the screen');
        await pg.goto('http://v2.test/games/yard/index.html?cab=0&lv=D1'); await wf(() => window.__yard && window.__yard.state().armed, null, 90000);
        if (!(await pg.$('.yd-pm')) || await pg.evaluate(() => window.__yard.W.cab.state().on)) out.fails.push('Yard ' + tag + ': ?cab=0 does not give the + / - panel');
      }
      if (errs.length) out.fails.push('Yard ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      else if (out.fails.length === f0) out.oks.push('Yard ' + tag + (w >= 700 ? ': by keys only he drove, grabbed, dropped and sent a right load' : ': tap lifts a piece off, Send waits, Undo puts it back, a tapped block lands, ?cab=0 panel'));
    } catch (e) { out.fails.push('Yard ' + tag + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  /* 6. THE PRE-READER YARD (K1-YARD, K1-GAME-OVERHAUL.md): K1 with no reading. A stand-in voice logs every line. Watch me: the crane loads by
        itself, each piece counted aloud, not scored, not paid; Together: a wrong load is fixed, not a miss; then his own order (picture card, ear),
        counted; the same miss twice brings Watch me back; 1366 by keys, 390 by taps; 390 again with no voice at all (the demo still runs);
        an unlock at 3 own rights. */
  async function pre(w, h, opt) {
    opt = opt || {}; const tag = 'Yard pre-reader ' + w + (opt.mute ? ' no voice' : '') + (opt.unlock ? ' unlock' : ''), touch = w < 700, f0 = out.fails.length;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: touch }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(o => { window.__said = [];
      if (o.mute) { if (window.speechSynthesis) { window.speechSynthesis.speak = () => {}; window.speechSynthesis.getVoices = () => []; } }   /* a voice that never speaks and never ends: the demo must go on by its own clock */
      else if (window.speechSynthesis) window.speechSynthesis.speak = u => { window.__said.push(u.text); setTimeout(() => { try { u.onend && u.onend(); } catch (e) {} }, 250); };
      localStorage.setItem('yard2', JSON.stringify({ lv: {}, miss: {}, chSeen: { c00: 1, c0: 1, c2: 1 }, pre: o.unlock ? { K1: { seen: 1, wins: 2 } } : undefined })); }, opt);
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    const wf = (f, a, t) => pg.waitForFunction(f, a, { timeout: t || 30000, polling: 150 }), Y = () => pg.evaluate(() => { const s = window.__yard.state(), i = window.__yard.inp(); return { cur: s.cur, demo: !!(s.cur && s.cur.demo), tog: !!(s.cur && s.cur.together), armed: s.armed, seq: s.seq, right: s.R && s.R.right, n: i.h * 100 + i.t * 10 + i.o, ans: s.cur ? Number(window.__yard.B.judge(s.cur.lv, s.cur.i, '__').right) : null }; });
    const said = () => pg.evaluate(() => window.__said.slice()), idle = () => wf(() => { const c = window.__yard.W.cab.state(); return !c.held.n && !c.moving; });
    async function load(k) {   /* k blocks onto his wagon: by taps (the block button, then the big button), or by keys (Space grabs over the stack, down to the wagon, Space drops) */
      if (touch) { for (let j = 0; j < k; j++) { await pg.tap('.yd-cget[data-k="o"]'); await pg.waitForTimeout(250); } await wf(n => window.__yard.W.cab.state().held.n >= n, k); await pg.tap('#cact'); }
      else { for (let t = 0; t < 40; t++) { const c = await pg.evaluate(() => window.__yard.W.cab.state()); if (c.over === 'block' && !c.moving) break; await pg.keyboard.down('ArrowUp'); await pg.waitForTimeout(130); await pg.keyboard.up('ArrowUp'); await pg.waitForTimeout(150); }
        for (let j = 0; j < k; j++) { await pg.keyboard.press(' '); await wf(n => window.__yard.W.cab.state().held.n >= n, j + 1); }
        for (let t = 0; t < 40; t++) { const c = await pg.evaluate(() => window.__yard.W.cab.state()); if (c.over === 'wagon' && !c.moving) break; await pg.keyboard.down('ArrowDown'); await pg.waitForTimeout(130); await pg.keyboard.up('ArrowDown'); await pg.waitForTimeout(150); }
        await pg.keyboard.press(' '); }
      await idle(); await pg.waitForTimeout(400);
      if (!touch) { for (let t = 0; t < 40; t++) { const c = await pg.evaluate(() => window.__yard.W.cab.state()); if (c.over === 'block' && !c.moving) break; await pg.keyboard.down('ArrowUp'); await pg.waitForTimeout(130); await pg.keyboard.up('ArrowUp'); await pg.waitForTimeout(150); } } }
    const sendIt = async () => { if (touch) await pg.tap('#send'); else await pg.keyboard.press('Enter'); };
    let step = 'open';
    try {
      await pg.goto('http://v2.test/games/yard/index.html?lv=K1'); await wf(() => window.__yard && window.__yard.state().cur, null, 90000);
      if (!opt.unlock) {
        step = 'wait Watch me'; await wf(() => window.__yard.state().cur && window.__yard.state().cur.demo, null, 30000);
        const d0 = await Y(), kinds = await pg.evaluate(() => window.__yard.W.cab.state().kinds);
        if (kinds.join() !== 'block') out.fails.push(tag + ': K1 shows the stacks ' + kinds.join(', ') + ', not only blocks');
        if (!(await pg.$('.yd-porder .yd-tf'))) out.fails.push(tag + ': the Watch me order is not a picture (ten-frame)');
        step = 'Watch me to Together'; await wf(() => window.__yard.state().cur && window.__yard.state().cur.together, null, 90000);
        const s1 = await said(), cnt = Array.from({ length: d0.ans }, (_, j) => String(j + 1));
        if (!opt.mute) { const miss = cnt.filter(c => s1.indexOf(c) < 0); if (miss.length) out.fails.push(tag + ': Watch me did not count aloud ' + miss.join(', ') + ' (said: ' + s1.slice(-8).join(' | ') + ')'); if (!s1.some(x => /Just right! Now you/.test(x))) out.fails.push(tag + ': Watch me never said "Just right! Now you."'); }
        const t0 = await Y(); if (t0.right !== 0) out.fails.push(tag + ': Watch me was scored');
        /* Together: one too many first: not a miss, the voice says how to fix it, his load stays */
        step = 'Together wrong load'; await load(t0.ans + 1); await sendIt(); await pg.waitForTimeout(900);
        const t1 = await Y(), s2 = await said();
        if (!t1.tog || t1.right !== 0) out.fails.push(tag + ': a wrong Together load moved on or counted (together ' + t1.tog + ', right ' + t1.right + ')');
        if (t1.n !== t0.ans + 1) out.fails.push(tag + ': a wrong Together load was cleared (' + t1.n + ')');
        if (!opt.mute && !s2.some(x => x === 'You have ' + (t0.ans + 1) + '. The order is ' + t0.ans + '. Take 1 off.')) out.fails.push(tag + ': Together did not say how to fix it: ' + s2.slice(-2).join(' | '));
        step = 'Together right load'; if (touch) await pg.tap('#cundo'); else await pg.click('#cundo'); await idle(); await load(t0.ans); await sendIt();
        await wf(q => window.__yard.state().seq !== q && !window.__yard.state().cur.together, t1.seq, 30000);
        const u0 = await Y(); if (u0.right !== 0) out.fails.push(tag + ': Together was scored');
        if (u0.demo || u0.tog) out.fails.push(tag + ': after Together his own order did not come');
        if (!(await pg.$('.yd-porder')) || !(await pg.$('#hear'))) out.fails.push(tag + ': his own order is not a picture card with the ear');
        /* his own order, right: counted */
        step = 'own order'; await wf(() => window.__yard.state().armed); await load(u0.ans); await sendIt(); await wf(q => window.__yard.state().seq !== q, u0.seq, 30000).catch(() => {});
        const u1 = await Y(); if (u1.right !== 1) out.fails.push(tag + ': his own right load was not counted (' + u1.right + ')');
        /* the same mistake twice: Watch me again */
        if (!opt.mute) { for (let m = 0; m < 2; m++) { step = 'miss ' + (m + 1); await wf(() => window.__yard.state().armed && !window.__yard.state().cur.demo); const a = await Y(); await load(a.ans + 1); await sendIt();
            await wf(() => document.querySelector('#gotit'), null, 20000); const s3 = await said(); if (!s3.some(x => x.indexOf('You have ' + (a.ans + 1) + '. The order is ' + a.ans + '.') === 0)) out.fails.push(tag + ': a miss did not say his load and the order: ' + s3.slice(-1));
            if (touch) await pg.tap('#gotit'); else await pg.click('#gotit'); await pg.waitForTimeout(800); }
          const r = await Y(); if (!r.demo) out.fails.push(tag + ': the same mistake twice did not bring Watch me back (now ' + JSON.stringify(r.cur) + '; said ' + (await said()).slice(-3).join(' | ') + ')'); }
      } else {
        await wf(() => window.__yard.state().armed && window.__yard.state().cur && !window.__yard.state().cur.demo); const a = await Y(); if (a.demo || a.tog) out.fails.push(tag + ': Watch me came again after it was seen');
        await load(a.ans); await sendIt(); await wf(() => document.body.innerText.indexOf('A faster crane!') >= 0, null, 15000).catch(() => out.fails.push(tag + ': 3 own right loads did not earn the faster crane'));
      }
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push(tag + ': wider than the screen');
      if (process.env.YARD_SHOT) await pg.screenshot({ path: process.env.YARD_SHOT + '-pre-' + w + (opt.mute ? '-mute' : '') + '.png' });
      if (errs.length) out.fails.push(tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      if (out.fails.length === f0) out.oks.push(tag + (opt.unlock ? ': the 3rd own right load earns the faster crane; Watch me does not come back' : ': Watch me (counted aloud, not scored), Together (a wrong load fixed, not a miss), his own picture order counted' + (opt.mute ? ' (no voice: the demo still ran)' : '; the same miss twice brings Watch me back')));
    } catch (e) { out.fails.push(tag + ' [' + step + ']: ' + String(e.message || e).slice(0, 160) + ' state ' + JSON.stringify(await Y().catch(() => null)).slice(0, 200)); }
    await ctx.close();
  }
  if (process.env.YARD_ONLY === 'pre') { const o = (process.env.PRE_ONLY || '1366,390,mute,unlock').split(','); if (o.includes('1366')) await pre(1366, 768); if (o.includes('390')) await pre(390, 844); if (o.includes('mute')) await pre(390, 844, { mute: true }); if (o.includes('unlock')) await pre(1366, 768, { unlock: true }); return out; }
  if (process.env.YARD_ONLY === 'cab') { await cab(1366, 768); await cab(390, 844); return out; }
  if (/^taps:/.test(process.env.YARD_ONLY || '')) { for (const lv of process.env.YARD_ONLY.slice(5).split(',')) await taps(lv, 3); return out; }   /* YARD_ONLY=taps:A8,A6: the bank and only those levels, played with the buttons */
  if (/^play:/.test(process.env.YARD_ONLY || '')) { for (const lv of process.env.YARD_ONLY.slice(5).split(',')) await play(390, 844, lv, 2, [0]); return out; }   /* YARD_ONLY=play:Q8,X1: each level played with a miss (the miss line and what the world shows) */
  if (process.env.YARD_ONLY === 'play') { await play(1366, 768, 'B1', 30, [2, 9]); await play(390, 844, 'C2', 4, [1]); await play(390, 844, 'J1', 3, [0]); await play(1366, 768, 'B4', 2, [0]); return out; }   /* only the rounds with misses (RULES 20) */
  if (process.env.YARD_ONLY === 'race') { await opening(1366, 768); await opening(390, 844); await race(1366, 768, [3]); await race(390, 844, []); return out; }   /* only the Gate Raising */
  await taps('J3', 3); await taps('E2', 2); await taps('C1', 3); await taps('E1', 3); await taps('J4', 3); await taps('A4', 3); await taps('A1', 4); await taps('A5', 2); await taps('A3', 2); await taps('A2', 2); await taps('A6', 3); await taps('A7', 3); await taps('A8', 3); await taps('A9', 2); await taps('D1', 3); await taps('D2', 3); await taps('D3', 2); await taps('D4', 3); await taps('D5', 3); await taps('D6', 2); await taps('W1', 2); await taps('W2', 2); await taps('Q1', 2); await taps('Q2', 3); await taps('Q3', 3); await taps('R1', 3); await taps('R2', 3); await taps('R3', 3); await taps('Q4', 2); await taps('Q5', 2); await taps('Q6', 2); await taps('Q7', 2); await taps('Q9', 2); await taps('X1', 2); await taps('V1', 2); await taps('V3', 2); await taps('V4', 2);
  await taps('K3', 3); await taps('K6', 2); await taps('K7', 2); await taps('K4', 3); await taps('K2', 2);   /* The Tiny Yard (YARD-K) */
  /* 4. The Gate Raising (GDIR suspense, 2026-12-17): the piers stand, each right load sets an arch stone, the 9th first-try right the gold keystone;
        a win shows the family walking in through the gate (Skip only), then the end card */
  async function race(w, h, miss) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = w + 'x' + h + ' Gate Raising';
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.__YARD_ROBOT = { fork: 'right', speed: 8 }; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/yard/index.html'); await pg.waitForFunction(() => window.__yard, null, { timeout: 60000 });
      await pg.evaluate(() => window.__yard.start(null, true));
      const st0 = await pg.evaluate(() => window.__yard.W.stats().stones); if (st0 !== 18) out.fails.push('Yard ' + tag + ': the piers should stand at the start (18 stones), found ' + st0);
      let keyEarly = false;
      for (let k = 0; k < 12; k++) {
        await pg.waitForFunction(() => { const s = window.__yard.state(); return !s.R || s.armed; }, null, { timeout: 90000 });
        const s = await pg.evaluate(() => { const s = window.__yard.state(); return { R: !!s.R, right: s.R && s.R.right, cur: s.cur, again: /Again/.test((document.querySelector('.yd-qt small') || {}).textContent || '') }; });
        if (!s.R) break;
        if (s.right < 9 && await pg.evaluate(() => window.__yard.W.keyIn())) keyEarly = true;
        const right = B.judge(s.cur.lv, s.cur.i, '__').right, m = !s.again && miss.indexOf(k) >= 0;
        const v = m ? (s.cur.op === 'order' ? right.split(', ').reverse().join(', ') : s.cur.op === 'near' ? String(String(s.cur.d[1]) === right ? s.cur.d[2] : s.cur.d[1]) : String(Number(right) + 10)) : right;   /* near: the farther wagon */
        const seq0 = await pg.evaluate(() => window.__yard.state().seq);
        await pg.evaluate(v => window.__yard.send(v), v);
        if (m) { await pg.waitForSelector('#gotit', { timeout: 30000 }); await pg.click('#gotit'); }
        else await pg.waitForFunction(q => !window.__yard.state().R || window.__yard.state().seq !== q, seq0, { timeout: 60000 });
      }
      if (keyEarly) out.fails.push('Yard ' + tag + ': the keystone went in before the 9th first-try right load');
      await pg.waitForSelector('.yd-walk', { timeout: 30000 }).catch(() => {});
      if (!await pg.$('.yd-walk')) out.fails.push('Yard ' + tag + ': a win did not show the family walking in');
      else { if (!await pg.evaluate(() => window.__yard.W.keyIn())) out.fails.push('Yard ' + tag + ': won, but the keystone is not in');
        await pg.waitForTimeout(3000); if (process.env.YARD_SHOT) await pg.screenshot({ path: process.env.YARD_SHOT + '-' + w + '-race-walk.png' }); }
      await pg.waitForSelector('.yd-endcard', { timeout: 15000 }).catch(() => {});
      const end = await pg.textContent('.yd-endcard').catch(() => '');
      if (!/gate is raised/.test(end)) out.fails.push('Yard ' + tag + ': the end card does not say the gate is raised: ' + end.slice(0, 80));
      if (/the The/i.test(end)) out.fails.push('Yard ' + tag + ': the end card says "the The"');
      if (process.env.YARD_SHOT) await pg.screenshot({ path: process.env.YARD_SHOT + '-' + w + '-race-end.png' });
      if (errs.length) out.fails.push('Yard ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      else out.oks.push('Yard ' + tag + ': arch stone by stone, keystone on the 9th right, the family walks in, end card');
    } catch (e) { out.fails.push('Yard ' + tag + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  await opening(1366, 768);
  await race(1366, 768, [3]);
  await race(390, 844, []);
  await play(1366, 768, 'B1', 30, [2, 9]);
  await play(390, 844, 'C2', 4, [1]);
  await play(390, 844, 'J1', 3, [0]);
  await play(1366, 768, 'B4', 2, [0]);
  await cab(1366, 768); await cab(390, 844); await pre(1366, 768); await pre(390, 844); await pre(390, 844, { mute: true }); await pre(1366, 768, { unlock: true });
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
