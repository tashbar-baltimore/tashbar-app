/* 2.0 TEST: The Case Files 2.0 (v2/app/games/case/), the capitals, punctuation and usage game, played as a made-up boy.
   1. The bank: 21 levels in ladder order (M1..Z1), all 536 documents: the key is judged right and a wrong answer wrong, the page item
      never holds its key, pick and fix tiles hold the key, type blocks can build it, order parts are the letter's parts, every document
      has its reason and every level its "How to do it".
   2. The page: builds v2/ and plays it with real taps (the word, the stamp, the letter blocks, the seal), never a shortcut:
      a run of M1 at 1366x768 to its end card with 2 misses on purpose; at 390x844 the first documents of Q1 (talking marks), X1 (letter
      blocks) and F1 (sealing a letter), each with a miss. Checks: no page errors; a miss is seen on the note (the fix glows) with no card over the street, one short line, and How to do it opens the full card with "Remember" (RULES 15); one pay
      (preview) per first-try right document; no document twice in a run (re-asks aside); every tap target at least 64px tall; nothing
      wider than the screen.
   Run alone: node v2/tests/case.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'case');
  const win = {}; const run = f => new Function('window', fs.readFileSync(path.join(D, f), 'utf8'))(win);
  run('bank.js'); run('help.js'); const B = win.CASEBANK, H = win.CASEHELP;
  const want = 'M1 M2 M3 S1 A1 A2 C1 Q1 U1 U2 K1 K2 T1 T2 X1 E1 F1 W1 W2 P1 Z1';
  if (B.levels.filter(l => !l.lesson).map(l => l.id).join(' ') !== want) out.fails.push('Case bank: map levels are ' + B.levels.filter(l => !l.lesson).map(l => l.id).join(' ') + ', want ' + want);
  /* lesson levels (seat 3G2): after the map's 21, one per 2.0 grammar lesson, each opened by its own MECH code and never by another */
  { const ls = B.levels.filter(l => l.lesson), seen = {}; ls.forEach(l => { if (!/^MECH\.L\d\d\.\d\d$/.test(l.skill) || seen[l.skill]) out.fails.push('Case lesson level ' + l.id + ': skill ' + l.skill + ' is not one new MECH code'); seen[l.skill] = 1; if (l.count < 20) out.fails.push('Case lesson level ' + l.id + ': ' + l.count + ' documents, want 20 (a run of 20 with no repeat)'); });
    /* a tapped word never twice on the note (CASE-LL-A pre-check): the boy could tap the right word in the wrong place */
    const core = w => w.replace(/[^A-Za-z0-9']/g, '').toLowerCase();
    ls.forEach(l => { for (let i = 0; i < l.count; i++) { const it = B.item(l.id, i), a = B._key(l.id, i); if ((it.kind !== 'spot' && it.kind !== 'multi') || a === 'ok') continue;
      const ws = it.text.split(' '); a.split(',').forEach(k => { const t = core(ws[+k]); if (ws.filter(w => core(w) === t).length > 1) out.fails.push('Case lesson level ' + l.id + '#' + i + ': the word to tap (' + ws[+k] + ') is on the note twice'); }); } });
    /* J5 REV1: one rule for the list comma, the lessons' rule: a comma after each one but the last, so the last comma goes before and.
       A list of three with no comma before and ("X, Y and Z") on a fixed copy or a clean note teaches the opposite way. */
    { const lc = []; B.levels.forEach(l => { for (let i = 0; i < l.count; i++) { const d = B._raw(l.id, i); if (!d || d[0] === 'order' || d[0] === 'pick' || d[0] === 'multi') continue;
      if (/\b[\w']+, (?:the |a )?[\w']+ and /.test(String(d[2]))) lc.push(l.id + '#' + i); } });
      if (lc.length) out.fails.push('Case bank: ' + lc.length + ' list(s) with no comma before and (the lessons put one there), e.g. ' + lc.slice(0, 6).join(', ')); else out.oks.push('Case bank: every list of three has its comma before and'); }
    if (B.levels.findIndex(l => l.lesson) >= 0 && B.levels.slice(B.levels.findIndex(l => l.lesson)).some(l => !l.lesson)) out.fails.push('Case bank: a map level comes after the lesson levels'); }
  let n = 0; const bad = [];
  B.levels.forEach((l, k) => {
    if (l.n !== k) bad.push(l.id + ' out of order');
    if (!H.howTo(l.id).steps.length || !H.STORY[l.ch] || !H.CLUE[l.ch]) bad.push(l.id + ' help');
    for (let i = 0; i < l.count; i++) { n++;
      const it = B.item(l.id, i), a = B.judge(l.id, i, '__').right, rv = B.reveal(l.id, i);
      if (a == null || !B.judge(l.id, i, a).ok) { bad.push(l.id + '#' + i + ' the key is judged wrong'); continue; }
      if (B.judge(l.id, i, a + 'x').ok) bad.push(l.id + '#' + i + ' a wrong answer is judged right');
      if ('right' in it || 'key' in it || 'fixed' in it) bad.push(l.id + '#' + i + ' the page item holds its key');
      if (!rv.why || rv.why.length < 8 || !H.ask(it)) bad.push(l.id + '#' + i + ' no reason or ask');
      if ((it.kind === 'pick' || it.kind === 'fix') && it.tiles.indexOf(a) < 0) bad.push(l.id + '#' + i + ' the key is not a tile');
      if ((it.kind === 'pick' || it.kind === 'fix') && new Set(it.tiles).size !== it.tiles.length) bad.push(l.id + '#' + i + ' two tiles the same');
      if (it.kind === 'type') { const pool = it.blocks.slice(); if (!a.split('').every(c => { const j = pool.indexOf(c); if (j < 0) return false; pool.splice(j, 1); return true; })) bad.push(l.id + '#' + i + ' the blocks cannot build the key'); }
      if (it.kind === 'order' && it.parts.slice().sort().join('|') !== a.split(' | ').sort().join('|')) bad.push(l.id + '#' + i + ' the parts are not the letter');
      if (it.kind === 'spot' && a !== 'ok' && !(Number(a) < it.text.split(' ').length)) bad.push(l.id + '#' + i + ' spot key off the page');
    }
  });
  {   /* CASE-GDIR-2 review: the build copies only sounds written out in full, so every sound the game plays must be named '/sounds/<name>.mp3' */
    const src = fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'case', 'game.js'), 'utf8'), full = new Set((src.match(/\/sounds\/([a-z0-9-]+)\.mp3/g) || []).map(x => x.slice(8, -4)));
    const used = new Set(); src.replace(/'([a-z0-9-]+)'/g, (m, n) => { if (/^(sfx|mus|game-sfx|game-jingle|game-music)-/.test(n)) used.add(n); });   /* every quoted sound name, a ternary's too (CASE-GDIR-2-FIX note) */
    const miss = [...used].filter(n => !full.has(n) || !fs.existsSync(path.join(R, 'art', 'sounds', n + '.mp3')));
    if (miss.length) out.fails.push('Case sounds: not named in full or not in art/sounds: ' + miss.join(', ')); else out.oks.push('Case sounds: all ' + used.size + ' sounds are named in full and in art/sounds (the build copies them)'); }
  {   /* MONDAY 12-22 'choices that cannot be gamed': deal real runs (20 random notes, a fresh deal each run) and tap the same habit every time:
         always first, middle, last or longest tile, or always Clean. None may pass (17 of 20), and the right tile spreads over the three spots. */
    let rnd = 12345; const rn = () => { rnd = (rnd * 1103515245 + 12345) % 2147483648; return rnd / 2147483648; };
    const habit = { first: t => t[0], middle: t => t[1], last: t => t[t.length - 1], longest: t => t.slice().sort((x, y) => y.length - x.length)[0], clean: null }, gamed = [], skew = [];
    B.levels.forEach(l => { const pos = [0, 0, 0]; for (const h in habit) { let pass = 0;
      for (let r = 0; r < 300; r++) { const deal = Math.floor(rn() * 1e9); let ok = 0;
        for (let k = 0; k < 20; k++) { const i = Math.floor(rn() * l.count), it = B.item(l.id, i, deal), a = B.judge(l.id, i, '__').right;
          if (it.tiles) { const p = it.tiles.indexOf(a); if (h === 'first' && p < 3) pos[p]++; if ((habit[h] ? habit[h](it.tiles) : it.tiles[Math.floor(rn() * it.tiles.length)]) === a) ok++; }
          else if (it.kind === 'spot') { if (h === 'clean' ? a === 'ok' : rn() < 1 / (it.text.split(' ').length + 1)) ok++; } }
        if (ok >= 17) pass++; }
      if (pass / 300 > 0.01) gamed.push(l.id + ' always ' + h + ' passes ' + Math.round(pass / 3) + '%'); }
      const t = pos[0] + pos[1] + pos[2]; if (t > 200 && pos.some(x => x / t < 0.25 || x / t > 0.42)) skew.push(l.id + ' ' + pos.map(x => Math.round(100 * x / t) + '%').join('/')); });
    if (gamed.length || skew.length) out.fails.push('Case dealing: ' + gamed.concat(skew).slice(0, 6).join('; '));
    else out.oks.push('Case dealing: ' + B.levels.length + ' levels, 300 dealt runs each: no tap habit passes, the right tile spreads over the three spots');
  }
  if (bad.length) out.fails.push('Case bank: ' + bad.length + ' problems, e.g. ' + bad.slice(0, 5).join('; ')); else out.oks.push('Case bank: ' + B.levels.length + ' levels in order (21 on the map), all ' + n + ' documents: keys, judge, tiles, blocks, parts and reasons right');
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2case-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Case: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary' };
  /* his hands: tap what a boy taps for the answer v (or a wrong one) */
  async function act(pg, cur, m) {
    const it = B.item(cur.lv, cur.i, cur.deal), a = B.judge(cur.lv, cur.i, '__').right;
    if (it.kind === 'spot') { const v = m ? (a === 'ok' ? '0' : 'ok') : a; return v === 'ok' ? pg.click('.cf-clean') : pg.click('.cf-w[data-i="' + v + '"]'); }
    if (it.kind === 'pick' || it.kind === 'fix') { const v = m ? it.tiles.find(t => t !== a) : a; return pg.click('.cf-stamp[data-a="' + v.replace(/"/g, '\\"') + '"]'); }
    if (it.kind === 'type') { const used = new Set(); const w = m ? a.split('').reverse().join('') + (a.length < 2 ? 'x' : '') : a;
      for (const c of w) { let j = it.blocks.findIndex((b, k) => b === c && !used.has(k)); if (j < 0) j = it.blocks.findIndex((b, k) => !used.has(k)); used.add(j); await pg.click('.cf-blk[data-i="' + j + '"]'); }
      if (m && w === a) await pg.click('.cf-back'); return pg.click('#send'); }
    if (it.kind === 'multi') { const ix = a.split(',').map(Number), tap = m ? ix.slice(0, -1).concat(ix.length > 1 ? [] : [ix[0] === 0 ? 1 : 0]) : ix; for (const i of tap) await pg.click('.cf-w[data-i="' + i + '"]'); return pg.click('#send'); }
    if (it.kind === 'order') { const ps = a.split(' | '); if (m) ps.reverse(); for (const p of ps) await pg.click('.cf-part[data-i="' + it.parts.indexOf(p) + '"]'); return pg.click('#send'); }
  }
  async function opening(w, h) {   /* GSHARED: the first visit opens with the story shown (3 paintings, a voice line each), then the first note */
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.GKIT_SPEED = 20; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/case/index.html?walk=1'); await pg.waitForFunction(() => window.__case && document.querySelector('#go'), null, { timeout: 60000 });
      await pg.click('#go'); await pg.waitForFunction(() => window.GKIT && GKIT.state.opening && GKIT.state.opening.scene >= 0, null, { timeout: 20000 });
      const pics = await pg.evaluate(() => [...document.querySelectorAll('img')].filter(i => i.closest('[class^="gk-"]')).map(i => i.naturalWidth));
      await pg.waitForFunction(() => window.__case.state().armed, null, { timeout: 90000 });
      const st = await pg.evaluate(() => ({ o: GKIT.state.opening, w: GKIT.warnings }));
      if (!st.o.done || st.o.of !== 3) out.fails.push('Case opening ' + w + ': ' + JSON.stringify(st.o));
      else if (st.w.length) out.fails.push('Case opening ' + w + ': kit warnings: ' + st.w.join('; '));
      else if (!pics.length || pics.some(x => !x)) out.fails.push('Case opening ' + w + ': pictures missing (' + pics.join(',') + ')');
      else if (errs.length) out.fails.push('Case opening ' + w + ': page errors: ' + errs.slice(0, 2).join(' | '));
      else out.oks.push('Case opening ' + w + ': 3 paintings play by themselves, then the first note');
    } catch (e) { out.fails.push('Case opening ' + w + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  async function play(w, h, lv, docs, miss, missAgain) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    const tag = w + 'x' + h + ' ' + lv;
    try {
      await pg.goto('http://v2.test/games/case/index.html?walk=1&lv=' + lv); await pg.waitForFunction(() => window.__case, null, { timeout: 60000 });
      let chasePts = [], cheers = new Set(), witness = false, pace = 0, big = 0, missed = 0, sent = 0, sawWhy = false, keyOnPage = false, small = ''; const seen = {}; let twice = false, teach = '';
      for (let k = 0; k < docs; k++) {
        await pg.waitForFunction(() => { const s = window.__case.state(); return !s.R || s.armed; }, null, { timeout: 90000 });
        const s = await pg.evaluate(() => { const s = window.__case.state(); return { R: !!s.R, cur: s.cur, again: /Again/.test((document.querySelector('.cf-dochead small') || {}).textContent || ''), seq: s.seq }; });
        if (!s.R) break;
        keyOnPage = keyOnPage || /"right"|"fixed"/.test(JSON.stringify(await pg.evaluate(() => window.__case.state().cur)));
        pace = Math.max(pace, await pg.evaluate(() => window.__case.W.paceNow()));
        if (await pg.evaluate(lv => window.__case.W.visitors() > 0 && (lv === 'S1' ? /The clerk/ : /The baker/).test((document.querySelector('#case') || {}).textContent || ''), lv)) witness = true;
        if (await pg.evaluate(() => /big clue/.test((document.querySelector('.cf-dochead small') || {}).textContent || ''))) { await pg.waitForTimeout(1500); big = Math.max(big, await pg.evaluate(() => window.__case.W.darkness())); }
        { const c = await pg.evaluate(() => window.__case.W.chasing()); if (typeof c === 'number' && c > 0) chasePts.push(c); }
        const id = s.cur.lv + ':' + s.cur.i; if (!s.again && seen[id]) twice = true; seen[id] = 1;
        small = small || await pg.evaluate(() => { const b = [...document.querySelectorAll('.cf-doc button:not(:disabled), .cf-hear, .cf-how')].find(b => b.getBoundingClientRect().height < 63.5); return b ? b.className + ' ' + Math.round(b.getBoundingClientRect().height) + 'px' : ''; });
        const m = (!s.again && miss.indexOf(k) >= 0) || (missAgain && s.again && missed === 1); if (m) missed++; sent++;
        await act(pg, s.cur, m);
        if (m) { await pg.waitForSelector('#gotit', { timeout: 30000 });
          /* RULES 15: the miss is seen on the note and in the street; no card covers them; one short line; the full card waits behind How to do it */
          const seenMiss = await pg.evaluate(() => ({ covered: !document.querySelector('#why').hidden, shown: !!document.querySelector('.cf-w.fixed, .cf-gap.fixed, .cf-stamp.right, .cf-seal.fixed, .cf-paper.clean, .cf-text.fixed'),
            words: (document.querySelector('.cf-short') || { textContent: '' }).textContent.trim().split(/\s+/).length }));
          if (seenMiss.covered) out.fails.push('Case ' + tag + ': a card covers the street after a miss (RULES 15)');
          if (!seenMiss.shown) out.fails.push('Case ' + tag + ': a miss does not show the fix on the note (RULES 15)');
          if (seenMiss.words > 20) out.fails.push('Case ' + tag + ': the line after a miss is ' + seenMiss.words + ' words');
          if (!sawWhy) { await pg.click('#how'); sawWhy = /Remember/.test(await pg.textContent('#why')); await pg.click('#gotwhy'); }
          await pg.click('#gotit');
          /* F1 "It teaches": the same mistake twice in a run brings the lesson's steps back before the next note */
          const tc = await pg.waitForSelector('#keepon', { timeout: 2500 }).then(() => true, () => false);
          if (tc) { teach = await pg.textContent('#why'); await pg.click('#keepon'); } }
        else await pg.waitForFunction(q => !window.__case.state().R || window.__case.state().seq !== q, s.seq, { timeout: 60000 });
        if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) { out.fails.push('Case ' + tag + ': wider than the screen at document ' + (k + 1)); break; }
      }
      if (keyOnPage) out.fails.push('Case ' + tag + ': the item on the page holds its key');
      if (twice) out.fails.push('Case ' + tag + ': the same document came twice in one run');
      if (small) out.fails.push('Case ' + tag + ': a tap target under 64px: ' + small);
      /* GDIR change 2: the street has its music (a library loop, not made-up tones), and it opens up as lanterns light */
      if (lv === 'M1') { const sd = await pg.evaluate(() => window.__case.snd ? window.__case.snd() : null);
        if (!sd || sd.want !== 'mus-silly-think' && sd.want !== 'mus-rock-think' && sd.want !== null) out.fails.push('Case ' + tag + ': no street music asked (' + JSON.stringify(sd) + ')');
        else if (!sd.loaded.includes('mus-silly-think') || !sd.loaded.includes('sfx-thunk')) out.fails.push('Case ' + tag + ': library sounds did not load: ' + JSON.stringify(sd.loaded));
        else out.oks.push('Case ' + tag + ': library music and sounds load (' + sd.loaded.length + ')'); }
      if (missAgain) { if (/same mistake again/.test(teach) && /\S/.test(teach.split('how.')[1] || '')) out.oks.push('Case ' + tag + ': the same mistake twice brings the steps back (Keep reading)'); else out.fails.push('Case ' + tag + ': the same mistake twice did not bring the teaching back (GREAT-GAMES 11)'); }
      else if (teach && missed < 2) out.fails.push('Case ' + tag + ': the teaching came back after one mistake');
      if (miss.length && !sawWhy) out.fails.push('Case ' + tag + ': How to do it after a miss has no full card with "Remember"');
      if (docs >= 30) { const wn = lv === 'S1' ? 'the clerk' : 'the baker'; if (witness) out.oks.push('Case ' + tag + ': ' + wn + ' steps into the street at the second case note, with his line'); else out.fails.push('Case ' + tag + ': no witness (' + wn + ') at the second case note'); }
      if (docs >= 30) { const rt = (await pg.evaluate(() => window.__case.snd().rates)) || [], up = rt.length >= 3 && rt.slice(0, 3).every((v, i) => !i || v > rt[i - 1]);   /* the first lanterns of a run ring higher and higher */
        if (up) out.oks.push('Case ' + tag + ': the bell climbs with each lantern (' + rt.slice(0, 4).join(', ') + ')'); else out.fails.push('Case ' + tag + ': the bell does not climb lantern by lantern (' + rt.slice(0, 6).join(', ') + ')'); }
      if (docs >= 30 && !(pace > 1.5)) out.fails.push('Case ' + tag + ': the walkers never speed up with his streak (pace ' + pace + ')'); else if (docs >= 30) out.oks.push('Case ' + tag + ': the walkers speed up with his streak (pace up to ' + pace.toFixed(2) + ')');
      if (docs >= 30) { if (big < 0.5) out.fails.push('Case ' + tag + ': the last 3 notes are not the big clue (darkness ' + big.toFixed(2) + ')'); else out.oks.push('Case ' + tag + ': the last 3 notes are the big clue (the street darkens to ' + big.toFixed(2) + ')'); }
      /* G-CASE (MONDAY 2026-12-22): the big clue is a chase: the wind takes the note, each right answer closes the gap, the last one catches it */
      if (docs >= 30) { await pg.waitForTimeout(1200); const cl = await pg.evaluate(() => window.__case.W.chaseLog()), closes = chasePts.length >= 2 && chasePts[chasePts.length - 1] < chasePts[0];
        if (cl.caught >= 1 && closes) out.oks.push('Case ' + tag + ': the runaway note: the gap closes (' + chasePts.map(x => x.toFixed(1)).join(' > ') + ') and the last right answer catches it');
        else out.fails.push('Case ' + tag + ': the runaway note chase did not close and catch (' + JSON.stringify(cl) + ' ' + chasePts.join(',') + ')'); }
      /* MEASURE (MONDAY section 2): each run logs his answer pace, idle gaps, replays and the frame rate on the device */
      if (docs >= 30) { await pg.waitForFunction(() => window.__case.log().length > 0, null, { timeout: 30000 }).catch(() => {}); const lg = (await pg.evaluate(() => window.__case.log())).pop();
        if (lg && lg.n >= 20 && lg.paceMed > 0 && lg.fps > 0 && lg.plays >= 1) out.oks.push('Case ' + tag + ': the run is measured (median ' + lg.paceMed + ' s an answer, ' + lg.idle + ' s idle, ' + lg.fps + ' fps simulated)');
        else out.fails.push('Case ' + tag + ': no pace log for the run (' + JSON.stringify(lg) + ')'); }
      /* CHAZARA OVER DAYS (MONDAY 8): the finished run stamps today on its levels; a skill not read for 2 weeks weighs most in the review notes */
      if (docs >= 30) { const cz = await pg.evaluate(() => { const c = window.__case, P = c.state().P, t = c.today(), lv = Object.keys(P.when || {}); const stamped = lv.length > 0 && lv.every(k => P.when[k] === t);
          const keep = Object.assign({}, P.when); P.when = { M1: t - 20, M2: t - 4, M3: t - 1, S1: t }; const w = ['M1', 'M2', 'M3', 'S1'].map(c.gapW); P.when = keep; return { stamped, lv: lv.length, w }; });
        if (cz.stamped && cz.w.join() === '6,3,1,0') out.oks.push('Case ' + tag + ': chazara over days: ' + cz.lv + ' levels stamped today; review weight 6/3/1/0 for 20/4/1/0 days away');
        else out.fails.push('Case ' + tag + ': chazara over days not kept (' + JSON.stringify(cz) + ')'); }
      /* CHIZUK: the shared praise names what he found (the mistake, a clean note, the missing mark ...) */
      if (docs >= 30) { (await pg.evaluate(() => (window.STAGE && STAGE.cheerLog) || [])).forEach(l => cheers.add(l)); const named = [...cheers].filter(l => /mistake|clean note|mark|word|spelling|order|every one/i.test(l));
        if (named.length) out.oks.push('Case ' + tag + ': praise names what he found ("' + named[0] + '")'); else out.fails.push('Case ' + tag + ': praise never names what he found (' + [...cheers].slice(0, 4).join(' / ') + ')'); }
      if (docs >= 30) {
        await pg.waitForSelector('.gk-payok, .cf-endcard', { timeout: 60000 }).catch(() => {});
        if (20 - missed >= 16) {   /* GSHARED: a passed run shows the payoff first: the place, its people cheering, the stars, one line */
          const py = await pg.evaluate(() => { const r = document.querySelector('.gk-pay'); return r && { imgs: [...r.querySelectorAll('img')].map(i => i.naturalWidth), line: (r.querySelector('.gk-payline') || {}).textContent || '' }; });
          if (!py) out.fails.push('Case ' + tag + ': a passed run shows no payoff');
          else if (py.imgs.length < 3 || py.imgs.some(x => !x)) out.fails.push('Case ' + tag + ': payoff pictures missing (' + py.imgs.join(',') + ')');
          else out.oks.push('Case ' + tag + ': the payoff shows the place and ' + (py.imgs.length - 1) + ' people: "' + py.line + '"');
          if (py) await pg.click('.gk-payok'); await pg.waitForSelector('.cf-endcard', { timeout: 30000 }).catch(() => {}); }
        if (!await pg.$('.cf-endcard')) out.fails.push('Case ' + tag + ': the run did not reach its end card');
        const st = await pg.evaluate(() => window.__case.state().stage);
        if (st.firstTry !== 20 - missed) out.fails.push('Case ' + tag + ': paid ' + st.firstTry + ' first-try documents, want ' + (20 - missed));
        if (process.env.CASE_SHOTS) await pg.screenshot({ path: path.join(process.env.CASE_SHOTS, 'end-' + w + '.png') });
      }
      if (errs.length) out.fails.push('Case ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      else out.oks.push('Case ' + tag + ': read ' + sent + ' documents by tapping (' + missed + ' missed on purpose), no errors');
    } catch (e) { out.fails.push('Case ' + tag + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  await opening(1366, 768); await opening(390, 844);
  await play(1366, 768, 'M1', 30, [2, 9]);
  await play(390, 844, 'S1', 30, [3]);   /* the clerk at the Post Office, at phone size */
  await play(390, 844, 'Q1', 5, [1]);
  await play(390, 844, 'X1', 4, [0]);
  await play(390, 844, 'F1', 6, [0]);
  await play(1366, 768, 'M2', 6, [0], true);
  { /* REV2 Suspense: the chapter test can be lost: two slips and the trail goes cold, the end card says so */
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } }), pg = await ctx.newPage();
    await pg.route('**/*', r => { const u = new URL(r.request().url()); const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (u.host === 'v2.test' && f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.abort(); });
    let step = 'the page';
    try { await pg.goto('http://v2.test/games/case/index.html?walk=1&lv=M1'); await pg.waitForFunction(() => window.__case, null, { timeout: 60000 });
      await pg.evaluate(() => window.__case.start(null, 'c1'));
      for (let k = 0; k < 2; k++) { await pg.waitForFunction(() => window.__case.state().armed, null, { timeout: 60000 });
        if (k === 0 && !/One slip left/.test(await pg.textContent('#case'))) out.fails.push('Case chapter test: no "One slip left" on the case strip');
        await pg.evaluate(() => window.__case.send('__wrong__')); step = 'slip ' + (k + 1) + ': its Next';
        await pg.waitForSelector('.cf-after #gotit', { timeout: 30000 }); await pg.click('.cf-after #gotit');   /* the note's own Next (the How to do it card has a Got it too) */
        step = 'slip ' + (k + 1) + ': after Next';   /* the tap moved the game on: the Next is gone, or Keep reading, or the end card */
        await pg.waitForFunction(() => !document.querySelector('.cf-after #gotit') || document.querySelector('#keepon') || document.querySelector('.cf-endcard'), null, { timeout: 30000 });
        const tc = await pg.waitForSelector('#keepon', { timeout: 1500 }).then(() => true, () => false); if (tc) await pg.click('#keepon'); }
      step = 'the end card'; await pg.waitForSelector('.cf-endcard', { timeout: 30000 });
      if (/trail went cold/.test(await pg.textContent('.cf-endcard'))) out.oks.push('Case chapter test: two slips and the trail goes cold (the test can be lost)'); else out.fails.push('Case chapter test: two slips did not end it');
    } catch (e) { /* say where it stopped and what the game was showing, so a timeout names its cause */
      const at = await pg.evaluate(() => { const st = window.__case && window.__case.state ? window.__case.state() : {}, R = st.R || {};
        return JSON.stringify({ armed: st.armed, k: R.k, slips: R.slips, cold: R.cold, boss: R.boss, nexts: document.querySelectorAll('#gotit').length, why: !(document.querySelector('#why') || {}).hidden, keepon: !!document.querySelector('#keepon'), end: !!document.querySelector('.cf-endcard'), desk: ((document.querySelector('#desk') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 80) }); }).catch(() => '?');
      out.fails.push('Case chapter test: stuck at ' + step + ': ' + String(e).split('\n')[0].slice(0, 120) + ' ' + at); }
    await ctx.close(); }   /* F1: miss a note and its re-ask: the teaching comes back */
  { /* KEYBOARD (MONDAY 12-22): a Chromebook boy plays with keys: letters + Backspace in a spelling note, 1-3 for a stamp, numbers for parts, Enter */
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } }), pg = await ctx.newPage(), got = {};
    await pg.route('**/*', r => { const u = new URL(r.request().url()); const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (u.host === 'v2.test' && f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.abort(); });
    try { await pg.goto('http://v2.test/games/case/index.html?walk=1&lv=M1&calm=1'); await pg.waitForFunction(() => window.__case, null, { timeout: 60000 });
      for (const [lv, want] of [['M2', 'type'], ['S1', 'pick'], ['F1', 'order']]) { await pg.evaluate(lv => window.__case.start(lv), lv);
        for (let n = 0; n < 14 && !got[want]; n++) { await pg.waitForFunction(() => window.__case.state().armed, null, { timeout: 60000 });
          const c = await pg.evaluate(() => { const s = window.__case.state(), c = s.cur; return { kind: c.kind, it: window.__case.B.item(c.lv, c.i, c.deal), a: window.__case.B.judge(c.lv, c.i, '__').right, r: s.R.right }; });
          if (c.kind === want) {
            if (want === 'type') { await pg.keyboard.press('x'); await pg.keyboard.press('Backspace'); for (const ch of c.a) await pg.keyboard.press(ch); await pg.keyboard.press('Enter'); }
            if (want === 'pick') await pg.keyboard.press(String(c.it.tiles.indexOf(c.a) + 1));
            if (want === 'order') { for (const p of c.a.split(' | ')) await pg.keyboard.press(String(c.it.parts.indexOf(p) + 1)); await pg.keyboard.press('Enter'); }
            await pg.waitForTimeout(400); got[want] = (await pg.evaluate(() => window.__case.state().R.right)) === c.r + 1 ? 'right' : 'wrong'; }
          else await pg.evaluate(() => { const c = window.__case.state().cur; window.__case.send(window.__case.B.judge(c.lv, c.i, '__').right, document.body); });
          await pg.waitForTimeout(1200); } }
      if (['type', 'pick', 'order'].every(k => got[k] === 'right')) out.oks.push('Case keyboard: a spelling note typed (with Backspace), a stamp by number and an order by numbers, all judged right');
      else out.fails.push('Case keyboard: ' + JSON.stringify(got));
    } catch (e) { out.fails.push('Case keyboard: ' + String(e).slice(0, 200)); }
    await ctx.close(); }
  { /* THE NOTE CHASE (G-CASE GAME LOOP FIRST 2026-12-23), the default game: played with real keys and a real swipe at 1366x768.
       The street has things to dodge; arrows steer and Space jumps; a swipe steers; a 3-choice note is three gates and the gate he runs
       through IS his answer (right: judged right; wrong: judged wrong, the right gate glows, the fix shows); a find-the-word note slows them
       to a jog and a tapped right word sends them dashing; no page errors. (The tests above play the desk game, ?walk=1.) */
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } }), pg = await ctx.newPage(), errs = [], got = {};
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; localStorage.setItem('case2', JSON.stringify({ lv: {}, miss: {}, boss: {}, docs: 0, seen: true })); });
    await pg.route('**/*', r => { const u = new URL(r.request().url()); const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (u.host === 'v2.test' && f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.abort(); });
    const S = () => pg.evaluate(() => { const s = window.__case.state(); return { armed: s.armed, cur: s.cur, c: s.chase, right: s.R ? s.R.right : -1, key: s.cur ? window.__case.B.judge(s.cur.lv, s.cur.i, '__').right : null }; });
    try { await pg.goto('http://v2.test/games/case/index.html?lv=M1'); await pg.waitForFunction(() => window.__case && window.__case.state().chase && window.__case.state().chase.obs.length, null, { timeout: 90000 });
      /* G-CASE-5 (Meir DEC24 22:16 ET "kids appear to walk backwards"): sample who faces where all through the run */
      await pg.evaluate(() => { const o = window.__orient = { n: 0, frontRun: 0, frames0: -1, frames1: 0, tzIn: 0, tzWrongWay: 0, tzBack: 0, d0: -1, d1: 999, leap: 0 };
        setInterval(() => { const c = window.__case.state().chase; if (!c || !c.boys) return; o.n++;
          if (c.v > 3 && !c.air && c.catching < 0 && c.boys.pose === 'front') o.frontRun++;
          if (c.boys.pose === 'leap') o.leap++;
          if (o.frames0 < 0) o.frames0 = c.boys.frames; o.frames1 = c.boys.frames;
          if (c.tzvi.mode === 'in') { o.tzIn++; if (c.tzvi.vx < 0) o.tzWrongWay++; } o.tzBack = c.tzvi.backwards;
          if (o.d0 < 0) o.d0 = c.place.d; o.d1 = Math.min(o.d1, c.place.d); }, 100); });
      { const a = await S(); got.obstacles = a.c.obs.map(o => o.kind).join(',');
        await pg.keyboard.press('ArrowLeft'); await pg.waitForTimeout(150); const b = await S(); await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(150); const c = await S();
        got.keys = b.c.lane === a.c.lane - 1 && c.c.lane === b.c.lane + 2; await pg.keyboard.press('Space'); await pg.waitForTimeout(120); got.jump = (await S()).c.air;
        await pg.waitForTimeout(900); const bx = await pg.locator('#world').boundingBox(), y = bx.y + bx.height * 0.8, l0 = (await S()).c.lane;
        await pg.mouse.move(bx.x + bx.width * 0.6, y); await pg.mouse.down(); await pg.mouse.move(bx.x + bx.width * 0.6 - 120, y, { steps: 4 }); await pg.mouse.up(); await pg.waitForTimeout(150);
        got.swipe = (await S()).c.lane === l0 - 1; }
      { /* PAUSE (G-CASE Games 2.0, 2026-12-24): P covers the street and holds it (no running, no steering); Escape goes on from there */
        await pg.keyboard.press('p'); await pg.waitForTimeout(300); const a = await S(), cov = await pg.locator('.cf-pause').count();
        await pg.keyboard.press('ArrowLeft'); await pg.waitForTimeout(1500); const b = await S();
        await pg.keyboard.press('Escape'); await pg.waitForTimeout(1200); const c = await S(), cov2 = await pg.locator('.cf-pause').count();
        const held = cov === 1 && b.c.z === a.c.z && b.c.lane === a.c.lane, goes = cov2 === 0 && (c.c.z !== b.c.z || c.armed);
        if (held && goes) out.oks.push('Case 1366: P pauses the chase under a cover (the street holds, a steer key does nothing), Escape goes on');
        else out.fails.push('Case pause: ' + JSON.stringify({ cov, cov2, z: [a.c.z, b.c.z, c.c.z], lane: [a.c.lane, b.c.lane] })); }
      for (let n = 0; n < 40 && !(got.gateRight && got.gateWrong && got.card); n++) {
        await pg.waitForFunction(() => window.__case.state().armed || !window.__case.state().chase, null, { timeout: 90000 }); const a = await S(); if (!a.c) break;
        if (a.c.gates) { const r = a.cur.tiles.indexOf(a.key), wrong = !!got.gateRight && !got.gateWrong, t = wrong ? (r + 1) % 3 : r;
          const lab = await pg.locator('.cf-gate').first().boundingBox(); got.label = Math.round(lab ? lab.height : 0);
          for (let k = 0; k < 4 && (await S()).c.lane !== t; k++) await pg.keyboard.press((await S()).c.lane < t ? 'ArrowRight' : 'ArrowLeft');
          if (!(await S()).c.gates.armed) await pg.keyboard.press('Space');
          await pg.waitForFunction(() => !window.__case.state().armed, null, { timeout: 30000 }); await pg.waitForTimeout(300); const b = await S();
          if (wrong) { got.gateWrong = b.right === a.right && await pg.locator('.cf-gate.ok').count() === 1 ? 'judged wrong, right gate lit' : 'bad'; await pg.waitForSelector('#gotit', { timeout: 30000 }); await pg.click('#gotit'); const tc = await pg.waitForSelector('#keepon', { timeout: 1500 }).then(() => true, () => false); if (tc) await pg.click('#keepon'); }
          else got.gateRight = b.right === a.right + 1 ? 'judged right' : 'bad'; }
        else if (a.cur.kind === 'spot' && !got.card) { await pg.waitForTimeout(600); const j = (await S()).c; const v0 = j.v;
          if (a.key === 'ok') await pg.click('.cf-clean'); else await pg.click('#paper .cf-w[data-i="' + a.key + '"]'); await pg.waitForTimeout(700); const b = await S();
          got.card = j.jog && b.right === a.right + 1 && b.c.v > v0 + 1 ? 'jog then dash' : 'bad jog ' + j.jog + ' v ' + v0 + '->' + b.c.v; }
        else await pg.evaluate(() => { const c = window.__case.state().cur; window.__case.send(window.__case.B.judge(c.lv, c.i, '__').right, document.body); });
        await pg.waitForTimeout(200); }
      { const o = await pg.evaluate(() => window.__orient), ran = o.frames1 - o.frames0;
        if (o.n > 50 && !o.frontRun && ran >= 8 && o.leap > 0 && o.tzIn > 0 && !o.tzWrongWay && !o.tzBack && o.d1 < o.d0 - 5)
          out.oks.push('Case 1366 facing: in ' + o.n + ' samples the boys run from behind every time they run (' + ran + ' stride frames, by distance; the leap from behind in the air), Reb Tzvi never moves along the street facing us and runs in from the side facing his way (' + o.tzIn + ' samples), the place came ' + Math.round(o.d0 - o.d1) + ' m nearer');
        else out.fails.push('Case facing: ' + JSON.stringify(Object.assign({ ran }, o))); }
      const ok = got.obstacles && got.keys && got.jump && got.swipe && got.gateRight === 'judged right' && got.gateWrong === 'judged wrong, right gate lit' && got.card === 'jog then dash' && got.label >= 54 && !errs.length;
      if (ok) out.oks.push('Case chase: things in the street (' + got.obstacles + '), arrows steer, Space jumps, a swipe steers; a gate run through is judged right, a wrong gate wrong with the right one lit; a find-the-word note jogs, then dashes; gate labels ' + got.label + 'px; no page errors');
      else out.fails.push('Case chase: ' + JSON.stringify(got) + (errs.length ? ' errors: ' + errs.slice(0, 2).join(' | ') : ''));
    } catch (e) { out.fails.push('Case chase: ' + String(e).slice(0, 200) + ' ' + JSON.stringify(got)); }
    await ctx.close(); }
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
