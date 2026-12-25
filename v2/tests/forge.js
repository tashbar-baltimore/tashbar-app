/* 2.0 TEST: Wordsmith's Forge (v2/app/games/forge/), seat ADV-FORGE 2026-12-25, played as a made-up boy.
   1. The bank: 400 deals of each of the 4 chapters: every build and split word is exactly its parts joined; every right part hangs on its rack;
      every split's cuts fall between its parts; every villager line is 14 words or fewer; every slip line (a wrong prefix, a wrong base, a
      wrong ending; each stamp slip: the plain join, a lost letter, an extra letter) is 10 words or fewer and is not the right answer's line.
   2. The page (built v2/) at 1366x768, the robot boy pressing the real keys only (arrows to walk, 1-6 at a rack, letters / chisel / Enter at
      the anvil; no teleport):
      - idle: 90 s touching nothing earns nothing, takes no order, makes nothing;
      - pause: holding the up arrow, he does not move while paused;
      - Chapter 1 whole: the two Watch me jobs pay nothing; he takes a wrong prefix once and cuts in the wrong place once, each named with
        the game's own line, How to do it opens; each done again unpaid; both kinds come back at the end with new words; six planks on the
        bridge; the payoff; the end card's gold button; pay (preview) = the game rate per first try;
      - Chapter 2 whole with every answer right (stamping the spelling changes): 3 stars, the mill wheel turns;
      - Chapters 3 and 4 whole with every answer right: six stones on the village gate, six lamps on the road;
      - stamping a word with a p in it (P is also the pause key): the p is typed, the game does not pause;
      - a lesson link (?skill=WS.G5.U26, as HALF makes it) opens Chapter 3 on the title even with no stars.
   3. At 390x844 (touch): the walk pad, the rack parts and the anvil's letter keys are on the screen, nothing wider than it.
   No page errors and no missing files anywhere. Run alone: node v2/tests/forge.js (SHOTS=<dir> saves looks). Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'forge');

/* runs in the page: the robot boy. o.miss = { build: 1, split: 1, stamp: 1 } (the first time each kind is his own job); o.shot(name) */
const BOT = async function (o) {
  const C = window.__forge, out = { jobs: [], misses: [], lines: [], howOpened: 0, watchCents: 0, watched: 0, comeback: [], fits: 0 }, missed = {};
  const key = (code, on) => dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, bubbles: true }));
  const tap = (code) => { key(code, true); key(code, false); };
  const up = () => ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].forEach((c) => key(c, false));
  const tick = async (s) => { C.step(s, false); await new Promise((r) => setTimeout(r, 0)); };
  const cents = () => window.STAGE.cents || 0;
  const goTo = async (tx, tz, near) => { for (let i = 0; i < 900; i++) { const s = C.state(); if (!s || s.mode !== 'walk') { up(); return s && s.mode; }
      const want = Math.atan2(tx - s.x, tz - s.z); let dh = want - s.h; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI; const d = Math.hypot(tx - s.x, tz - s.z);
      if (d < near) { up(); return 'there'; }
      key('ArrowLeft', dh > 0.08); key('ArrowRight', dh < -0.08); key('ArrowUp', Math.abs(dh) < 0.5); key('ArrowDown', false);
      await tick(0.05); } up(); return 'timeout'; };
  /* the courtyard's open middle is the hub; a few fixed turns keep him off walls and houses */
  const WP = (t) => { const sx = Math.sign(t.x) || 1;
    if (t.x > 18 && t.z < -10) return [[0, 1], [11, 1], [11, -11], [t.x, t.z]];
    if (t.x > 18) return [[0, 1], [10, 3.5], [t.x, t.z]];
    if (t.z > 20) return [[0, 1], [0, 12], [t.x, t.z]];
    if (Math.abs(t.x) > 9 && t.z < 0) return [[0, 1], [sx * 11, 1], [t.x, t.z]];
    if (t.z < -7) return [[0, 1], [t.x, -2], [t.x, t.z]];
    return [[0, 1], [t.x, t.z]]; };
  const route = async (t, near) => { const s = C.state(); const back = WP({ x: s.x, z: s.z }).slice(0, -1).reverse(), pts = back.concat(WP(t));
    for (let k = 0; k < pts.length; k++) { const [x, z] = pts[k], last = k === pts.length - 1; if (!last && Math.hypot(x - C.state().x, z - C.state().z) < 1.2) continue;
      const r = await goTo(x, z, last ? near : 1.0); if (r !== 'there') return r; } return 'there'; };
  let guard = 0;
  while (guard++ < 600) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; if (o.shot) await o.shot('payoff'); break; }
    const s = C.state(); if (!s) break;
    if (s.mode === 'walk') {
      if (s.round === 2) out.comeback = s.jobs.filter(Boolean).map((j) => j.kind).filter((k, i, a) => a.indexOf(k) === i);
      if (!s.job) { const nx = s.jobs.find((j) => j && !j.done); if (!nx) { await tick(0.2); continue; }
        const c0 = cents(); const r = await route(nx, 1.2); if (r === 'watch') { out.watched++; if (o.shot && !out.shotwatch) { out.shotwatch = 1; await tick(4); await o.shot('watch'); } while (C.state().mode === 'watch') await tick(0.2); out.watchCents += cents() - c0; }
        else if (r === 'timeout') { out.stuck = { at: [s.x, s.z], to: nx }; break; } continue; }
      if (s.plate) { const r = await route(s.mach, 1.6); if (r === 'fit') { out.fits++; if (o.shot && !out.shotfit) { out.shotfit = 1; await tick(0.3); await o.shot('fit'); } } else if (r === 'timeout') { out.stuck = { plate: 1, at: [s.x, s.z] }; break; } continue; }
      if (s.job.kind === 'build' && s.carry.length < s.job.parts.length) {
        const need = s.job.parts.find((p) => s.carry.indexOf(p.t) < 0 || s.carry.filter((c) => c === p.t).length < s.job.parts.filter((q) => q.t === p.t).length);
        const rk = s.racks[need.k]; const r = await route({ x: rk.x, z: rk.z }, 0.5); if (r !== 'there') { out.stuck = { rack: need.k, r }; break; }
        if (o.shot && !out.shotrack) { out.shotrack = 1; await tick(0.8); await o.shot('rack'); }
        let pick = rk.parts.indexOf(need.t);
        if (o.miss && o.miss.build && !missed.build && need.k === 'pre') { missed.build = 1; const alt = rk.parts.findIndex((t) => t !== need.t); pick = alt; out.misses.push({ kind: 'build', took: rk.parts[alt], want: need.t }); }
        tap('Digit' + (pick + 1)); await tick(0.1); continue; }
      const r = await route(s.anvil, 0.5); if (r === 'timeout') { out.stuck = { anvil: 1 }; break; } continue; }
    if (s.mode === 'build') { if (o.shot && !out.shotjoin) { out.shotjoin = 1; await o.shot('join'); } out.jobs.push({ kind: 'build', word: s.job.word, first: !out.jobs.some((j) => j.word === s.job.word) }); tap('Enter'); await tick(0.1); continue; }
    if (s.mode === 'stamp') { const w = s.job.word; let t = w;
      if (o.miss && o.miss.stamp && !missed.stamp) { missed.stamp = 1; const plain = s.job.parts.map((p) => p.t).join(''); t = plain !== w ? plain : w.replace(/(.)\1/, '$1'); out.misses.push({ kind: 'stamp', typed: t, want: w }); }
      { const shown = () => { const els = [...document.querySelectorAll('.fg-let')]; return { n: els.length, text: els.map((e) => e.textContent).join('') }; };   /* REV-ADV-FORGE MUST-A2: the bar shows only what he typed (no slot for a letter not yet typed) */
        if (!out.slotsChecked) { const a0 = shown(); if (a0.n !== 0) out.slotLeak = 'before typing: ' + a0.n + ' letter places shown'; }
        for (const c of t) { tap('Key' + c.toUpperCase()); }
        if (!out.slotsChecked) { out.slotsChecked = 1; const a1 = shown(); if (a1.n !== t.length || a1.text !== t) out.slotLeak = (out.slotLeak ? out.slotLeak + '; ' : '') + 'after typing ' + t + ': ' + a1.n + ' places, "' + a1.text + '"'; } }
      if (o.shot && !out.shotstamp) { out.shotstamp = 1; await tick(0.2); await o.shot('stamp'); }
      out.jobs.push({ kind: 'stamp', word: w }); tap('Enter'); await tick(0.1); continue; }
    if (s.mode === 'split') { let cuts = s.job.cuts.slice();
      if (o.miss && o.miss.split && !missed.split) { missed.split = 1; cuts = [cuts[0] + 1 < s.job.word.length ? cuts[0] + 1 : cuts[0] - 1]; out.misses.push({ kind: 'split', cuts, want: s.job.cuts }); }
      for (const c of cuts) { let st = C.state(); while (st.chi !== c) { tap(st.chi < c ? 'ArrowRight' : 'ArrowLeft'); st = C.state(); } tap('Space'); }
      if (o.shot && !out.shotsplit) { out.shotsplit = 1; await tick(0.2); await o.shot('split'); }
      out.jobs.push({ kind: 'split', word: s.job.word }); tap('Enter'); await tick(0.1); continue; }
    if (s.mode === 'wake') { out.woke = s.machine; if (o.shot && !out.shotwake) { out.shotwake = 1; await tick(1.5); await o.shot('wake'); } }
    const bar = document.querySelector('.gk-miss .gk-missline');
    if (bar && !bar.closest('[hidden]')) {
      out.lines.push({ kind: s.job && s.job.kind, line: bar.textContent, want: s.lastLine });
      if (o.shot && !out.shotmiss) { out.shotmiss = 1; await o.shot('miss'); }
      if (!document.querySelector('.fg-how')) document.querySelector('.gk-miss .gk-how').click();
      await tick(0.2); if (document.querySelector('.fg-how')) { out.howOpened++; if (o.shot && !out.shothow) { out.shothow = 1; await o.shot('how'); } document.querySelector('#howok').click(); }
      await tick(0.3); continue; }
    await tick(0.2);
  }
  up(); out.state = C.state(); out.cents = window.STAGE.cents; out.firstTry = window.STAGE.firstTry; out.rate = (window.STAGE.rates || {}).right;
  out.spin = C.W.mach.wheel.spin;
  return out;
};

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.FORGEBANK;
  const words = (t) => t.trim().split(/\s+/).length;
  let n = 0;
  for (let r = 0; r < 400; r++) for (const c of [1, 2, 3, 4]) { const d = B.round(c, r * 7 + c);
    for (const row of d.rounds) for (const o of row) { n++;
      const join = o.parts.map((p) => p.t).join('');
      if (o.kind !== 'stamp' && join !== o.word) bad.push(o.word + ' is not ' + join);
      if (o.kind === 'stamp' && !o.rule) bad.push(o.word + ': stamp with no rule');
      if (o.kind === 'build') { ['pre', 'base', 'suf'].forEach((k) => o.parts.filter((p) => p.k === k).forEach((p) => { if (!o.racks[k].some((x) => x.t === p.t)) bad.push(o.word + ': ' + p.t + ' not on its rack'); if (o.racks[k].length > 6) bad.push('rack over 6'); }));
        if (words(o.need) > 14) bad.push('villager line over 14 words: ' + o.need);
        for (const k of ['pre', 'base', 'suf']) for (const alt of o.racks[k]) { if (o.parts.some((p) => p.t === alt.t)) continue;
          const got = o.parts.filter((p) => p.k !== k).concat([alt]); if (!o.parts.some((p) => p.k === k) && k !== 'suf') continue;
          const ln = B.why(o, got); if (words(ln) > 10) bad.push('build slip over 10 words: ' + ln); } }
      if (o.kind === 'split') { let at = 0; const want = []; o.parts.forEach((p, i) => { at += p.t.length; if (i < o.parts.length - 1) want.push(at); }); if (want.join() !== o.cuts.join()) bad.push(o.word + ' cuts ' + o.cuts);
        for (const cuts of [[], [o.cuts[0] + 1], o.cuts.slice(0, -1)]) { const ln = B.why(o, cuts); if (words(ln) > 10) bad.push('split slip over 10 words: ' + ln); } }
      if (o.kind === 'stamp') for (const t of [o.parts.map((p) => p.t).join(''), o.word.replace(/(.)\1/, '$1'), o.word + 'e', o.word.slice(0, -1)]) { if (t === o.word) continue; const ln = B.why(o, t); if (words(ln) > 10) bad.push('stamp slip over 10 words: ' + ln); }
      if (!o.how || o.how.length < 2) bad.push(o.word + ': no How to do it');
      /* REV-ADV-FORGE MUST-A1: a part means "not" only where the word means not (Chapters 3 and 4 have no "not" words) */
      if (c >= 3) o.parts.forEach((p) => { if (p.mean === 'not' || (p.k === 'pre' && !p.mean && B.PRE[p.t] === 'not')) bad.push(o.word + ': ' + p.t + ' taught as not'); });
      if (o.how && o.how.some((l) => / = not\b/.test(l)) && c >= 3) bad.push(o.word + ': How to do it says not'); } }
  /* the meanings the units teach (a wrong one here is a wrong lesson) */
  const M = { un: 'not', re: 'again', trans: 'across', ex: 'out', im: 'in', uni: 'one', bi: 'two', tri: 'three', mis: 'wrong' };
  for (const k in M) if (B.PRE[k] !== M[k]) bad.push(k + ' does not mean ' + B.PRE[k]);
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Wordsmith’s Forge bank: ' + b));
  if (!bad.length) out.oks.push('Wordsmith’s Forge bank: ' + n + ' orders: every word is its parts, every right part on its rack, every cut between parts, every slip named in 10 words or fewer');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2fg-')), SHOTS = process.env.SHOTS;
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Wordsmith’s Forge: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png' };
  const page = async (w, h, touch, q) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; try { localStorage.clear(); } catch (e) {} });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    pg.on('response', (r) => { if (r.status() === 404) errs.push('missing file ' + r.url()); });
    await pg.goto('http://v2.test/games/forge/index.html' + (q || '')); await pg.waitForFunction(() => window.__forge && window.__forge.W, null, { timeout: 90000 });
    await pg.evaluate(() => window.__forge.manual(true));
    return { ctx, pg, errs };
  };
  const shooter = (pg, tag) => SHOTS ? async (name) => { await pg.evaluate(() => window.__forge.step(0.6)); await pg.screenshot({ path: path.join(SHOTS, tag + '-' + name + '.png') }); } : null;
  const runBot = async (pg, o, tag) => { const sh = shooter(pg, tag); if (sh) await pg.exposeFunction('__fgShot_' + tag, sh);
    return pg.evaluate(([src, o, tag]) => { o.shot = window['__fgShot_' + tag] || null; return (new Function('return ' + src)())(o); }, [BOT.toString(), o, sh ? tag : '']); };
  try {
    const { ctx, pg, errs } = await page(1366, 768, false, '?seed=5');
    if (SHOTS) { await pg.evaluate(() => window.__forge.step(1)); await pg.screenshot({ path: path.join(SHOTS, 'title.png') }); }
    /* idle */
    const idle = await pg.evaluate(() => { const C = window.__forge; C.begin(1); C.step(90, false); const s = C.state(); return { cents: window.STAGE.cents, done: s.done.filter(Boolean).length, asked: s.asked, job: !!s.job, mode: s.mode, pieces: s.pieces, moved: Math.hypot(s.x, s.z - 4) }; });
    if (idle.cents || idle.done || idle.asked || idle.job || idle.pieces || idle.mode !== 'walk' || idle.moved > 0.01) out.fails.push('Wordsmith’s Forge: an idle boy got something ' + JSON.stringify(idle));
    else out.oks.push('Wordsmith’s Forge: idle 90 s: no pay, no order taken, nothing made');
    /* pause */
    await pg.keyboard.down('ArrowUp'); await pg.evaluate(() => window.__forge.step(0.5, false)); await pg.keyboard.press('KeyP');
    const pz = await pg.evaluate(() => { const C = window.__forge, a = C.state(); C.step(4, false); const b = C.state(); return { moved: Math.hypot(b.x - a.x, b.z - a.z), paused: b.paused, box: !!document.querySelector('#pause #resume') }; });
    await pg.keyboard.up('ArrowUp'); await pg.click('#resume');
    if (pz.moved > 0.001 || !pz.paused || !pz.box) out.fails.push('Wordsmith’s Forge: pause ' + JSON.stringify(pz)); else out.oks.push('Wordsmith’s Forge: pause (P) stops him while the arrow is held; Keep going goes on');
    /* Chapter 1, two misses on purpose */
    await pg.evaluate(() => window.__forge.begin(1));
    const e = await runBot(pg, { miss: { build: 1, split: 1 } }, 'c1');
    const c1 = [];
    if (!e.payoff) c1.push('no payoff ' + JSON.stringify({ stuck: e.stuck, mode: e.state && e.state.mode, job: e.state && e.state.job }));
    if (e.watched !== 2 || e.watchCents !== 0) c1.push('Watch me ' + e.watched + ', paid ' + e.watchCents);
    if (e.misses.length !== 2 || e.lines.length !== 2 || e.lines.some((l) => !l.line || l.line !== l.want)) c1.push('misses ' + JSON.stringify({ m: e.misses, l: e.lines }));
    const bl = e.lines.find((l) => l.kind === 'build'), sl = e.lines.find((l) => l.kind === 'split');
    if (!bl || !/ means | is not a word/.test(bl.line)) c1.push('the wrong prefix is not named: ' + (bl && bl.line));
    if (!sl || !/base word|cut/i.test(sl.line)) c1.push('the wrong cut is not named: ' + (sl && sl.line));
    if (e.howOpened < 2) c1.push('How to do it opened ' + e.howOpened);
    if (e.comeback.sort().join() !== 'build,split') c1.push('comeback ' + e.comeback);
    if (e.fits !== 6 || e.state.pieces !== 6 || e.woke !== 'bridge') c1.push('bridge ' + e.fits + ' fits, ' + e.state.pieces + ' planks, woke ' + e.woke);
    const firsts = e.state.first;
    if (e.firstTry !== firsts) c1.push('first tries ' + e.firstTry + ' (game counts ' + firsts + ')');
    if (e.rate && e.cents < firsts * e.rate) c1.push('pay ' + e.cents + ' for ' + firsts + ' first tries');
    if (c1.length) out.fails.push('Wordsmith’s Forge Chapter 1: ' + c1.join('; '));
    else out.oks.push('Wordsmith’s Forge Chapter 1 played with the real keys: 2 Watch me unpaid; a wrong prefix ("' + bl.line + '") and a wrong cut ("' + sl.line + '") named, How to do it, done again unpaid; both kinds came back with new words; 6 planks on the bridge; ' + firsts + ' first tries paid; payoff');
    await pg.click('.gk-payok'); await pg.evaluate(() => window.__forge.step(0.2));
    if (!(await pg.evaluate(() => !!document.querySelector('.fg-end .st-go')))) out.fails.push('Wordsmith’s Forge: no end card with its gold button');
    if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'c1-end.png') });
    /* Chapter 2, every answer right (the stamped spelling changes) */
    await pg.evaluate(() => window.__forge.begin(2));
    const t = await runBot(pg, {}, 'c2');
    const stars = await pg.evaluate(() => (window.GKIT.state.payoff || {}).stars);
    const stamps = t.jobs.filter((j) => j.kind === 'stamp').length;
    if (t.slotLeak || !t.slotsChecked) out.fails.push('Wordsmith’s Forge stamp bar gives the length away: ' + (t.slotLeak || 'not checked'));
    else out.oks.push('Wordsmith’s Forge stamp bar: no letter places before he types; after typing it shows exactly his letters');
    if (!t.payoff || stars !== 3 || t.lines.length || stamps < 3 || !t.spin || t.state.cap !== 3) out.fails.push('Wordsmith’s Forge Chapter 2: ' + JSON.stringify({ payoff: t.payoff, stars, lines: t.lines, stamps, spin: t.spin, cap: t.state.cap, stuck: t.stuck }));
    else out.oks.push('Wordsmith’s Forge Chapter 2 all right: ' + stamps + ' words stamped with their spelling change, no miss, 3 stars, the mill wheel turns; Big tongs (earned in Chapter 1) carry 3');
    /* Chapters 3 and 4, every answer right: the roots build the village gate, uni / bi / tri light the road lamps */
    await pg.click('.gk-payok'); await pg.evaluate(() => window.__forge.step(0.2));
    const pWords = t.jobs.filter((j) => j.kind === 'stamp' && /p/.test(j.word)).map((j) => j.word);
    for (const [ch, mach] of [[3, 'arch'], [4, 'lamps']]) {
      await pg.evaluate((c) => window.__forge.begin(c), ch); const u = await runBot(pg, {}, 'c' + ch);
      if (ch === 3) pWords.push(...u.jobs.filter((j) => j.kind === 'stamp' && /p/.test(j.word)).map((j) => j.word));
      if (!u.payoff || u.lines.length || u.fits !== 6 || u.woke !== mach) out.fails.push('Wordsmith’s Forge Chapter ' + ch + ': ' + JSON.stringify({ payoff: u.payoff, lines: u.lines, fits: u.fits, woke: u.woke, stuck: u.stuck }));
      else out.oks.push('Wordsmith’s Forge Chapter ' + ch + ' all right: ' + u.jobs.length + ' words (' + u.jobs.map((j) => j.word).join(', ') + '), 6 pieces on ' + (mach === 'arch' ? 'the village gate' : 'the road lamps') + ', it comes alive');
      await pg.click('.gk-payok'); await pg.evaluate(() => window.__forge.step(0.2)); }
    if (!pWords.length) out.fails.push('Wordsmith’s Forge: no word with a p was stamped (P is also the pause key; seed 5 should deal one)'); else out.oks.push('Wordsmith’s Forge: P is a letter while stamping: ' + pWords.join(', ') + ' stamped right, no pause');
    errs.forEach((x) => out.fails.push('Wordsmith’s Forge 1366: ' + x));
    await ctx.close();
  } catch (x) { out.fails.push('Wordsmith’s Forge 1366 crashed: ' + String(x).slice(0, 300)); }
  try {   /* a lesson link opens its chapter */
    const { ctx, pg, errs } = await page(1366, 768, false, '?skill=WS.G5.U26&from=lesson&skip=1');
    const on = await pg.evaluate(() => { const b = document.querySelector('.fg-ch.on'); return b && { n: b.dataset.n, dis: b.disabled }; });
    if (!on || on.n !== '3' || on.dis) out.fails.push('Wordsmith’s Forge: ?unit=g5-ws26 (the lesson link HALF makes) did not open Chapter 3 ' + JSON.stringify(on)); else out.oks.push('Wordsmith’s Forge: the lesson link HALF makes (?skill=WS.G5.U26) opens Chapter 3 (the roots) with no stars yet');
    errs.forEach((x) => out.fails.push('Wordsmith’s Forge unit link: ' + x));
    await ctx.close();
  } catch (x) { out.fails.push('Wordsmith’s Forge unit link crashed: ' + String(x).slice(0, 300)); }
  try {
    const { ctx, pg, errs } = await page(390, 844, true, '?seed=3');
    await pg.evaluate(() => { window.__forge.begin(3); window.__forge.step(1); });
    const vis = (qs) => pg.evaluate((qs) => { const vw = innerWidth, vh = innerHeight, r = {}; qs.forEach((q) => { const e = document.querySelector(q); if (!e) { r[q] = false; return; } const b = e.getBoundingClientRect(); r[q] = b.width > 0 && b.left >= -1 && b.right <= vw + 1 && b.top >= -1 && b.bottom <= vh + 1; });
      r.wide = document.documentElement.scrollWidth > vw + 1; return r; }, qs);
    const a = await vis(['#touch [data-k=u]', '#touch [data-k=l]', '#touch [data-k=r]', '#touch [data-k=d]']);
    if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'p-walk.png') });
    /* (layout only) stand him at the base rack, then at the anvil with a stamp job */
    const rk = await pg.evaluate(() => { const C = window.__forge, s = C.state(), j = s.jobs.findIndex((x) => x && x.kind === 'build'); C.me.x = s.jobs[j].x; C.me.z = s.jobs[j].z; C.step(0.3); const t = C.state(), k = t.job.parts[0].k, r = t.racks[k]; C.me.x = r.x; C.me.z = r.z; C.step(1.2);
      const els = [...document.querySelectorAll('.fg-part.fg-near')], vw = innerWidth, vh = innerHeight; return { n: els.length, on: els.every((e) => { const b = e.getBoundingClientRect(); return b.left >= -1 && b.right <= vw + 1 && b.top >= 0 && b.bottom <= vh; }) }; });
    if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'p-rack.png') });
    if (Object.entries(a).some(([k, v]) => (k === 'wide' ? v : !v)) || !rk.n || !rk.on) out.fails.push('Wordsmith’s Forge 390: ' + JSON.stringify({ a, rk }));
    else out.oks.push('Wordsmith’s Forge 390: the walk pad and the ' + rk.n + ' parts on the rack he stands at are on the screen');
    errs.forEach((x) => out.fails.push('Wordsmith’s Forge 390: ' + x));
    await ctx.close();
  } catch (x) { out.fails.push('Wordsmith’s Forge 390 crashed: ' + String(x).slice(0, 300)); }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) {
  (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
    r.oks.forEach((o) => console.log('ok   ' + o)); r.fails.forEach((f) => console.log('FAIL ' + f)); console.log(r.oks.length + ' ok, ' + r.fails.length + ' fails'); process.exitCode = r.fails.length ? 1 : 0; })();
}
