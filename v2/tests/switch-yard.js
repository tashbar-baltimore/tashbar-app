/* 2.0 TEST: The Switch Yard 2.0 (v2/app/games/switch-yard/), the grammar game, played as a made-up boy.
   1. The bank: every line in order, every car: the key is one of its levers and is judged right, every other lever is judged wrong,
      the page item never holds its key, every car has its reason, every line its "How to do it"; two-word lines put the right word on
      either lever; every 2.0 grammar lesson (grammar/g2-1 .. g2-12) opens at least one line; games/half.js names only lines that exist.
   2. The page: builds v2/ and plays with real taps on the levers, never a shortcut: a line from a lesson (?skill=GRAM.L02.01&from=lesson)
      at 1366x768 to its end card with 2 misses, then "Back to the lesson" posts 'half-done'; at 390x844 S5 (two words), E10 (pick the
      word for the gap) and J3 (4 tracks), each with a miss. Checks: no page errors; a miss shows the WHY card and the car comes back (no pay);
      one pay (preview) per first-try right car; every lever at least 64px tall; nothing wider than the screen.
   Run alone: node v2/tests/switch-yard.js (NOBROWSER=1 for the bank only; SWONLY=1366,g6,EX3 for some parts, see PARTS). Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
/* every browser part, in order (tests/v2shard.js shares these out: require('v2/tests/switch-yard.js').PARTS) */
const SW_L390 = ['S5', 'E10', 'J3', 'K4', 'SS4', 'CP4', 'CS4', 'CX4', 'PL4', 'V14', 'RO4', 'PO4', 'W17', 'IS2', 'HH2', 'Y3', 'AG4', 'HV4', 'LV4', 'CM4', 'CT2', 'OW2', 'CP2', 'AV2', 'JN2', 'CB3', 'CF3', 'EX3', 'TP3', 'SM3', 'JV3', 'LK3', 'CN3', 'HV3', 'CX3', 'BW3', 'HD3', 'PN3', 'PA3', 'SP3', 'ED3', 'PL5', 'SN3', 'PP3', 'VB3', 'IR3', 'PR3', 'TF3'];
const SW_PARTS = ['1366', 'g6'].concat(SW_L390);
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'switch-yard');
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.SWBANK;
  const bad = []; let n = 0;
  B.levels.forEach((l, k) => {
    if (l.n !== k) bad.push(l.id + ' out of order');
    const h = B.howTo(l.id); if (!h || h.steps.length < 3 || !h.example) bad.push(l.id + ' no How to do it');
    if (!B.chapters.some(c => c.id === l.ch)) bad.push(l.id + ' no platform');
    let first = 0;
    for (let i = 0; i < l.count; i++) { n++;
      const it = B.item(l.id, i), a = B.judge(l.id, i, '__').right;
      if (!it || a == null || it.levers.indexOf(a) < 0) { bad.push(l.id + '#' + i + ' the key is not a lever'); continue; }
      if (!B.judge(l.id, i, a).ok) bad.push(l.id + '#' + i + ' the key is judged wrong');
      it.levers.filter(v => v !== a).forEach(v => { if (B.judge(l.id, i, v).ok) bad.push(l.id + '#' + i + ' a wrong lever is judged right'); });
      if (new Set(it.levers).size !== it.levers.length) bad.push(l.id + '#' + i + ' two levers the same');
      if (/"right"|"key"/.test(JSON.stringify(it))) bad.push(l.id + '#' + i + ' the page item holds its key');
      const rv = B.reveal(l.id, i); if (!rv || !rv.why || rv.why.length < 8) bad.push(l.id + '#' + i + ' no reason');
      if (it.pair && it.levers[0] === a) first++;
      if (it.pair && l.op !== 'find' && it.text.split('_').length !== 2) bad.push(l.id + '#' + i + ' needs one gap');
      if (/[\u{1F300}-\u{1FAFF}]/u.test(it.text + rv.why)) bad.push(l.id + '#' + i + ' an emoji');
    }
    if (B.PAIR[l.op] && l.op !== 'agr' && l.op !== 'form' && (first < l.count * 0.3 || first > l.count * 0.7)) bad.push(l.id + ' the right word sits on one lever ' + first + ' of ' + l.count);
  });
  for (let g = 1; g <= 12; g++) { const code = 'GRAM.L02.' + String(g).padStart(2, '0'); if (!B.rung(code).length) bad.push('no line opens ' + code + ' (grammar/g2-' + g + ')'); }
  /* NO SHORTCUTS (G-SWITCH 2026-12-23): a look on the surface of the car (an ending like -ly or -ed, a capital, a comma, "because") must
     never sort a whole track by itself, or a boy learns the look, not the grammar (F1/F2 had "every -ed is a mistake" until today).
     Lines where the look IS the lesson's own rule are listed with why; this list may only shrink. */
  { const OK_CUE = { AV2: 'g2-29 teaches only -ly how words', A1: 'g3-66: -ly turns the describing word into the how word', T1: '-ed is the past', TF3: '-ed is the past',
      SM3: 'g3-12: the comma joins two sentences', CX3: 'g3-46: and joins, because leans', FR5: 'because starts a part that cannot stand alone', IC5: 'the joining word is the skill',
      CP6: 'the comma joins two sentences', NN6: 'a proper noun has a capital', NC6: 'because starts an adverb clause' };
    const F = { ly: t => /ly$/i.test(t), ed: t => /ed$/i.test(t), ing: t => /ing$/i.test(t), cap: t => /^[A-Z]/.test(t), comma: t => /,/.test(t),
      join: t => /\b(and|but|or|so)\b/i.test(t), lean: t => /\b(because|when|if|after|before|while|since|although)\b/i.test(t) };
    B.levels.forEach(l => { if (B.PAIR[l.op] || OK_CUE[l.id]) return; const rows = [];
      for (let i = 0; i < l.count; i++) { const it = B.item(l.id, i); rows.push({ r: B.judge(l.id, i, '').right, p: String(it.plate || ''), t: String(it.text || '') }); }
      Object.keys(F).forEach(f => ['p', 't'].forEach(src => { const yes = rows.filter(x => F[f](x[src])), no = rows.filter(x => !F[f](x[src]));
        if (yes.length < 4 || no.length < 3) return; const tr = [...new Set(yes.map(x => x.r))];
        if (tr.length === 1 && !no.some(x => x.r === tr[0])) bad.push(l.id + ': every car with "' + f + '" goes to ' + tr[0] + ' and no other car does (a shortcut, not the skill)'); })); });
    Object.keys(OK_CUE).forEach(id => { if (!B.level(id)) bad.push('OK_CUE names a line that is gone: ' + id); }); }
  const hw = { location: { pathname: '/x' } }; new Function('window', 'location', fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'half.js'), 'utf8'))(hw, hw.location);
  /* every program skill whose game names a Switch Yard line opens that very line (SWBANK.rung) */
  { const pj = JSON.parse(fs.readFileSync(path.join(R, 'docs', 'v2-all', 'program', 'program.json'), 'utf8')), walk = o => { if (Array.isArray(o)) return o.forEach(walk); if (!o || typeof o !== 'object') return;
      const m = /^The Switch Yard, line (\w+)/.exec(o.game || ''); if (m && o.code && !B.rung(o.code).some(l => l.id === m[1])) bad.push('program.json ' + o.code + ' names line ' + m[1] + ' but rung() opens ' + (B.rung(o.code).map(l => l.id).join(',') || 'nothing'));
      Object.keys(o).forEach(k => walk(o[k])); }; walk(pj); }
  Object.keys(hw.HALF.map).filter(k => hw.HALF.map[k].game === 'switch-yard').forEach(k => { if (!B.rung(hw.HALF.map[k].skill).length) bad.push('half.js ' + k + ': no line for ' + hw.HALF.map[k].skill); });
  if (bad.length) out.fails.push('Switch Yard bank: ' + bad.length + ' problems, e.g. ' + bad.slice(0, 6).join('; '));
  else out.oks.push('Switch Yard bank: ' + B.levels.length + ' lines in order, all ' + n + ' cars: keys, levers, judge and reasons right; every Level 2 grammar lesson opens a line');
  if (!browser) return out;
  if (process.env.SWONLY !== undefined && !process.env.SWONLY.trim()) { out.oks.push('Switch Yard: no browser parts in this share (SWONLY empty): the bank only'); return out; }

  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2sw-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Switch Yard: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary' };
  async function open(w, h, url, frame) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    if (frame) {   /* a lesson page that holds the game in a frame, as games/half.js does */
      await pg.route('http://v2.test/host.html', r => r.fulfill({ contentType: 'text/html', body: '<!DOCTYPE html><body style="margin:0"><iframe id="g" src="' + url + '" style="border:0;width:100vw;height:100vh"></iframe><script>window.got=[];addEventListener("message",e=>got.push(e.data))</script></body>' }));
      await pg.goto('http://v2.test/host.html'); const f = await (await pg.waitForSelector('#g')).contentFrame(); await f.waitForFunction(() => window.__sw, null, { timeout: 60000 }); return { ctx, pg, f, errs };
    }
    await pg.goto(url); await pg.waitForFunction(() => window.__sw, null, { timeout: 60000 }); return { ctx, pg, f: pg, errs };
  }
  /* the WHY card after a miss: the reason, and the right answer named ("It goes to ...", "It ends with ?", or the whole right sentence) */
  const WHY = ([a, lab]) => { const c = document.querySelector('.sw-why.no'); if (!c) return false; const p = c.querySelector('p'), r = c.querySelector('.sw-right'), w = c.querySelector('.sw-whole');
    const names = r && [a, lab].some(x => x && r.textContent.indexOf(x) >= 0), whole = w && w.textContent.trim().slice(-a.length) === a;
    return !!p && p.textContent.trim().length >= 8 && !!(names || whole); };
  /* plays cars with real taps; miss: the car numbers (0 = first) he gets wrong on purpose. Stops at the end card or after max cars. */
  async function play(f, tag, miss, max) {
    let k = 0, missed = 0, small = '', wide = false, again = 0, sawWhy = false, golds = 0, cuts = 0, cutSmall = '', cutC0 = 0, cutMiss = false, cutAgain = false; const firstRight = [];
    for (; k < max; k++) {
      await f.waitForFunction(() => { const s = window.__sw.state(); return !s.lv || s.armed; }, null, { timeout: 90000 });
      const s = await f.evaluate(() => window.__sw.state()); if (!s.lv) break;
      if (s.cur.again) again++;
      if (await f.evaluate(() => /Golden car/.test((document.querySelector('.sw-tag') || {}).textContent || ''))) golds++;
      if (s.cur.cut) {   /* NEVER BEND 12 (SW-GDIR-4): a cut of 4-5 cars, one lever pull per car; it pays once, only when every car is right the first time */
        const cut = s.cur.cut, tracks = new Set(cut.cars.map(c => B.judge(c.lv, c.i, '').right));
        if (cut.k === 0) { cuts++; cutC0 = s.stage.cents; cutMiss = false; cutAgain = cut.cars.every(c => c.again);
          if (cut.n < 4 || (!B.PAIR[B.level(s.lv).op] && tracks.size < 2)) cutSmall = cutSmall || cut.n + ' cars, ' + tracks.size + ' tracks'; }
        const a = B.judge(s.cur.lv, s.cur.i, '').right, it = B.item(s.cur.lv, s.cur.i);
        const m = !s.cur.again && cut.k === 0 && miss.indexOf(k) >= 0, pick = m ? it.levers.find(v => v !== a) : a;   /* k counts cuts here: a miss is the cut's first car */
        small = small || await f.evaluate(() => { const b = [...document.querySelectorAll('.sw-lv')].find(b => b.getBoundingClientRect().height < 63.5); return b ? Math.round(b.getBoundingClientRect().height) + 'px' : ''; });
        if (it.levers.length < 2) cutSmall = cutSmall || 'a car with ' + it.levers.length + ' levers';
        await f.click('.sw-lv[data-k="' + it.levers.indexOf(pick) + '"]');
        if (m) { missed++; cutMiss = true; await f.waitForSelector('#nextcar', { timeout: 60000 }); sawWhy = sawWhy || await f.evaluate(WHY, [a, B.label(a)]);
          const mid = await f.evaluate(() => window.__sw.state().stage.cents); if (cut.k < cut.n - 1 && mid !== cutC0) firstRight.push(false);   /* nothing is paid in the middle of a cut */
          await f.click('#nextcar'); }
        else { if (cut.k < cut.n - 1) { const mid = await f.evaluate(() => window.__sw.state().stage.cents); if (mid !== cutC0) firstRight.push(false); }
          await f.waitForFunction(q => window.__sw.state().seq !== q || !window.__sw.state().lv, s.seq, { timeout: 60000 }); }
        if (cut.k === cut.n - 1 && !cutMiss) { const c1 = await f.evaluate(() => window.__sw.state().stage.cents); firstRight.push(cutAgain ? c1 === cutC0 : c1 > cutC0); }
        wide = wide || await f.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
        if (cut.k < cut.n - 1) k--;   /* the cut goes on: k counts it once */
        continue;
      }
      const a = B.judge(s.cur.lv, s.cur.i, '').right, it = B.item(s.cur.lv, s.cur.i);
      const m = !s.cur.again && miss.indexOf(k) >= 0, pick = m ? it.levers.find(v => v !== a) : a;
      small = small || await f.evaluate(() => { const b = [...document.querySelectorAll('.sw-lv')].find(b => b.getBoundingClientRect().height < 63.5); return b ? Math.round(b.getBoundingClientRect().height) + 'px' : ''; });
      const c0 = s.stage.cents;
      await f.click('.sw-lv[data-k="' + it.levers.indexOf(pick) + '"]');
      if (m) { missed++; await f.waitForSelector('#nextcar', { timeout: 30000 }); sawWhy = sawWhy || await f.evaluate(WHY, [a, B.label(a)]);
        await f.click('#nextcar'); }
      else { await f.waitForFunction(q => window.__sw.state().seq !== q || !window.__sw.state().lv, s.seq, { timeout: 60000 });
        const c1 = await f.evaluate(() => window.__sw.state().stage.cents); firstRight.push(s.cur.again ? c1 === c0 : c1 > c0); }
      wide = wide || await f.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    }
    if (small) out.fails.push('Switch Yard ' + tag + ': a lever under 64px tall (' + small + ')');
    if (wide) out.fails.push('Switch Yard ' + tag + ': wider than the screen');
    if (missed && !sawWhy) out.fails.push('Switch Yard ' + tag + ': no WHY card after a miss');
    if (missed && !again) out.fails.push('Switch Yard ' + tag + ': a missed car did not come back');
    if (cutSmall) out.fails.push('Switch Yard ' + tag + ': a cut too small to count (' + cutSmall + ')');
    if (firstRight.some(x => !x)) out.fails.push('Switch Yard ' + tag + ': pay wrong (a first-try right car unpaid, or a car that came back paid)');
    return { cars: k, missed, golds, cuts };
  }
  /* SHARING OUT (FIX-SWITCH-YARD-TEST 2026-12-24: alone it did not end in 50 min on GitHub): PARTS is every browser part, the 1366 line, the
     G6 tapping and each 390 line. SWONLY=1366,g6,S5,EX3 runs only those parts (tests/v2shard.js SPLIT gives each shard its share of PARTS, so
     the shards together play every part once); SWONLY set but empty: the bank only (a shard with no share). Unset: every part.
     SW_ONLY (older): 1366 | 390:S5,J3 | g6. */
  const L390 = SW_L390;
  const PARTS = SW_PARTS;
  const old = process.env.SW_ONLY || '', share = process.env.SWONLY;
  const want = share !== undefined ? share.split(',').map(x => x.trim()).filter(Boolean)
    : old === '1366' || old === 'g6' ? [old] : old.startsWith('390:') ? old.slice(4).split(',') : PARTS;
  const unknown = want.filter(x => PARTS.indexOf(x) < 0); if (unknown.length) out.fails.push('Switch Yard: SWONLY names parts that do not exist: ' + unknown.join(','));
  const has = x => want.indexOf(x) >= 0;
  if (has('1366')) try {   /* 1366x768: from a lesson, a whole line to the end card, then back to the lesson */
    const { ctx, pg, f, errs } = await open(1366, 768, 'http://v2.test/games/switch-yard/index.html?skill=GRAM.L02.01&from=lesson', true);
    await f.waitForSelector('#go'); const t = await f.textContent('.sw-intro h1'); await f.click('#go');
    const r = await play(f, '1366 S1', [1, 5], 40);
    await f.waitForSelector('.sw-end #go', { timeout: 60000 }); const res = await f.$$eval('.sw-end .sw-res', x => x.map(e => e.textContent).join(' · ')), gold = await f.textContent('.sw-end #go'), stars = await f.$$eval('.st-stars span.on', x => x.length);
    await f.click('.sw-end #go'); await pg.waitForTimeout(300); const got = await pg.evaluate(() => window.got);
    if (errs.length) out.fails.push('Switch Yard 1366: page errors: ' + errs.slice(0, 3).join(' | '));
    else if (!r.golds || !/golden cars: \d+ of \d+/.test(res)) out.fails.push('Switch Yard 1366: the Level 2 line has no golden car twist (' + r.golds + ' seen; end card "' + res + '")');
    else if (!/Sentence or Fragment/.test(t)) out.fails.push('Switch Yard 1366: ?skill=GRAM.L02.01 opened "' + t + '"');
    else if (!/Back to the lesson/.test(gold) || got.indexOf('half-done') < 0) out.fails.push('Switch Yard 1366: the end card does not take him back to the lesson (' + gold + ', ' + JSON.stringify(got) + ')');
    else out.oks.push('Switch Yard 1366x768: from the lesson (GRAM.L02.01) ' + r.cars + ' cars with ' + r.missed + ' misses and ' + r.golds + ' golden cars to the end card (' + stars + ' stars), back to the lesson');
    await ctx.close();
  } catch (e) { out.fails.push('Switch Yard 1366: ' + String(e).slice(0, 200)); }
  const run390 = L390.filter(has);
  /* lines at a time: 4 when one machine plays all 48; ONE in a shard's share (SWONLY), because run 51662898584 showed 4 heavy 3D pages at once on a
     GitHub machine time out everywhere, even page.goto (SWPAR=n sets it) */
  const PAR = Math.max(1, Number(process.env.SWPAR) || (share !== undefined ? 1 : 4));
  for (let q = 0; q < run390.length; q += PAR) await Promise.all(run390.slice(q, q + PAR).map(async lv => {
    try {
      const { ctx, f, errs } = await open(390, 844, 'http://v2.test/games/switch-yard/index.html?lv=' + lv);
      await f.waitForSelector('.sw-intro #go'); await f.click('.sw-intro #go');
      const r = await play(f, '390 ' + lv, [0], lv === 'J3' ? 6 : 4);   /* J3's twin cars can each push the car that comes back one place later */
      const n = await f.$$eval('.sw-lv', x => x.length);
      if (errs.length) out.fails.push('Switch Yard 390 ' + lv + ': page errors: ' + errs.slice(0, 3).join(' | '));
      else out.oks.push('Switch Yard 390x844 ' + lv + ': ' + r.cars + ' cars with a miss, ' + n + ' levers');
      await ctx.close();
    } catch (e) { out.fails.push('Switch Yard 390 ' + lv + ': ' + String(e).slice(0, 200)); }
  }));
  /* G6: random tapping on a 4x slower computer (G6=1: the full 5 minutes; otherwise 30 seconds), then a right lever still works */
  if (has('g6')) try {
    const { ctx, pg, f, errs } = await open(1366, 768, 'http://v2.test/games/switch-yard/index.html');
    const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const secs = process.env.G6 ? 300 : 30, t0 = Date.now(); let taps = 0; const seqs = new Set();
    while (Date.now() - t0 < secs * 1000) {
      await f.evaluate(() => { const b = [...document.querySelectorAll('button:not([disabled])')].filter(x => x.offsetParent);
        if (b.length && Math.random() < 0.8) b[Math.floor(Math.random() * b.length)].click();
        else { const e = document.elementFromPoint(Math.random() * innerWidth, Math.random() * innerHeight); if (e && e.click) e.click(); } });
      if (Math.random() < 0.3) await pg.keyboard.press(['1', '2', '3', '4', 'Enter'][Math.floor(Math.random() * 5)]);
      taps++; seqs.add(await f.evaluate(() => window.__sw.state().seq)); await pg.waitForTimeout(120);
    }
    if (errs.length) out.fails.push('Switch Yard G6: page errors in ' + secs + ' s of random tapping (CPU 4x): ' + errs.slice(0, 3).join(' | '));
    else {
      await f.evaluate(() => window.__sw.start('N1')); await f.waitForFunction(() => window.__sw.state().armed, null, { timeout: 120000 });
      const s = await f.evaluate(() => window.__sw.state()), it = B.item(s.cur.lv, s.cur.i), a = B.judge(s.cur.lv, s.cur.i, '').right;
      await f.click('.sw-lv[data-k="' + it.levers.indexOf(a) + '"]');
      const ok = await f.waitForFunction(q => window.__sw.state().seq !== q, s.seq, { timeout: 120000 }).then(() => true, () => false);
      if (!ok || errs.length) out.fails.push('Switch Yard G6: after random tapping the game did not take a right lever' + (errs.length ? ': ' + errs[0] : ''));
      else out.oks.push('Switch Yard G6: ' + taps + ' random taps in ' + secs + ' s at CPU 4x (' + seqs.size + ' cars), no errors, still plays after');
    }
    await ctx.close();
  } catch (e) { out.fails.push('Switch Yard G6: ' + String(e).slice(0, 200)); }
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
module.exports.PARTS = SW_PARTS;
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = process.env.NOBROWSER ? null : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); if (b) await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
