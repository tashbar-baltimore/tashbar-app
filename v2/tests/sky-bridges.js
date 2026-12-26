/* 2.0 TEST: The Sky Bridges 2.0 (v2/app/games/sky-bridges/), the math-facts game, played as a made-up boy.
   1. The bank: 36 levels in the Math facts map's order (C1..DZ); every fact's key is judged right and a wrong number wrong; the item on the page never
      holds its key; every fact has its spoken line, its lesson step (which never says the answer), a WHY line and picture.
   2. The page: builds v2/, plays a whole road of A2 at 1366x768 with 2 misses on purpose (one short beam, one long) to the end card, and
      the first 4 facts of M4 at 390x844. Checks: no page errors; a miss falls or tips in the world (rule 15: no WHY card), one short line, then he types the right answer himself; the run ends on its end card;
      one pay (preview) per first-try right fact; the Great Gap's market is reached; no fact twice in a run (re-asks aside); nothing wider
      than the screen; the keys are at least 64 px (G4); a fact comes twice only when its level has fewer facts than the road.
   Run alone: node v2/tests/sky-bridges.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'sky-bridges');
  const win = {}; const run = f => new Function('window', fs.readFileSync(path.join(D, f), 'utf8'))(win);
  run('bank.js'); run('help.js'); const B = win.SKYBANK, H = win.SKYHELP;
  const want = 'C1 A2 A4 A3 A1 A5 A6 A7 EQ EQ2 S1 S2 FX OE R1 E1 H1 M1 M2 M3 MQ M4 M5 M6 M7 M8 M9 MX PT D0 D1 D9 D2 MT M11 M12 MZ DZ TA FP T5 F5 AA AR UN EL PL NG AN X7 P7 I7 I8 V7 Q7 AZ PU RO SD BX CH CH2 QU QU2 F7 RA RB S8 E8 NS IQ PR SC PC SI SI2 CI GV FN SL LN MS SY XP NL RT RL ES PY RD RD2 MV MV2 PA PA2 CS CS2 BP BP2 TW TW2';
  if (B.levels.map(l => l.id).join(' ') !== want) out.fails.push('Sky bank: levels are ' + B.levels.map(l => l.id).join(' ') + ', want ' + want);
  let n = 0; const bad = [];
  B.levels.forEach((l, k) => {
    const L = B.level(l.id); if (l.n !== k) bad.push(l.id + ' out of order');
    for (let i = 0; i < L.count; i++) { n++;
      const it = B.item(l.id, i), a = B.judge(l.id, i, '').right;
      if (!B.judge(l.id, i, a).ok) bad.push(l.id + '#' + i + ' the key is judged wrong');
      if (B.judge(l.id, i, String(Number(a) + 1)).ok || B.judge(l.id, i, '').ok) bad.push(l.id + '#' + i + ' a wrong number is judged right');
      if ('right' in it || 'key' in it || 'd' in it) bad.push(l.id + '#' + i + ' the page item holds its key');
      const sh = H.show(it), st = H.steps(it);
      if (!sh.html || sh.html.indexOf('{in}') < 0 || !sh.say || !st.length || !H.why(it, a) || !H.missSay(it, a, '1')) bad.push(l.id + '#' + i + ' help');
      const ch = B.choices(l.id, i, 3); if (!ch || ch.length !== 3 || ch.filter(x => x === a).length !== 1 || new Set(ch).size !== 3 || ch.some(x => !(Number(x) >= 0))) bad.push(l.id + '#' + i + ' choices');
      if (Number(a) > 10 && st.some(s => new RegExp('(^|[^0-9.])' + a + '\\.$').test(s))) bad.push(l.id + '#' + i + ' the step says the answer');
    }
  });
  if (n < 400) bad.push('only ' + n + ' facts (G2: 400 real problems)');
  if (bad.length) out.fails.push('Sky bank: ' + bad.length + ' problems, e.g. ' + bad.slice(0, 5).join('; ')); else out.oks.push('Sky bank: ' + B.levels.length + ' levels in order, ' + n + ' facts checked: keys, judge, help, steps');
  /* PROMPT-V4 section 4: the blend lands in the right place. Every row of the Math map (program.json) that names The Sky Bridges:
     its code opens a level (?skill=), and every level id it names is a real level (?lv=C1,A2,...). */
  const rows = []; (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') {
    if (/Sky Bridges/.test(String(o.game || '')) && o.code) rows.push(o); Object.values(o).forEach(walk); } })(JSON.parse(fs.readFileSync(path.join(R, 'docs', 'v2-all', 'program', 'program.json'), 'utf8')));
  const ids = new Set(B.levels.map(l => l.id)), mbad = [], toCome = [];
  /* a row the BLEND seat marks "The Sky Bridges (level to come)" is a promised level, not a broken link: counted and named, built by the Sky seat (HANDOFF) */
  rows.forEach(r => { if (/level to come/.test(String(r.game))) { if (B.levels.some(l => l.skill === r.code)) mbad.push(r.code + ' has a level now: take "(level to come)" off its row'); else toCome.push(r.code); return; } if (!B.levels.some(l => l.skill === r.code || (l.also || []).indexOf(r.code) >= 0)) mbad.push(r.code + ' opens no level');
    const named = String(r.game).replace(/^[^,]*,\s*levels?\s*/, '').match(/\b[A-Z][A-Z0-9]{1,2}\b/g) || [];
    if (!named.length) mbad.push(r.code + ' names no level');
    const rng = String(r.game).match(/\b([A-Z])(\d)-\1?(\d)\b/); if (rng) for (let k = +rng[2]; k <= +rng[3]; k++) named.push(rng[1] + k);
    named.forEach(x => { if (!ids.has(x)) mbad.push(r.code + ' names ' + x + ', not a level'); }); });
  if (rows.length < 20 || mbad.length) out.fails.push('Sky map: ' + rows.length + ' rows, ' + mbad.join('; ')); else out.oks.push('Sky map: all ' + (rows.length - toCome.length) + ' Math map rows that name The Sky Bridges open real levels (by code and by the levels they name)' + (toCome.length ? ' (' + toCome.length + ' rows marked "level to come": ' + toCome.join(', ') + ')' : ''));
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2sky-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Sky: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg' };
  async function play(w, h, lv, facts, miss, fits) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    const tag = w + 'x' + h + ' ' + lv;
    try {
      await pg.goto('http://v2.test/games/sky-bridges/index.html?lv=' + lv); await pg.waitForFunction(() => window.__sky, null, { timeout: 90000 });
      if (facts >= 30) await pg.evaluate(() => { (function f() { const W = window.__sky.W, d = W.dashStats(), bx = W.stats().boyX;   /* G-SKY 2: a boy who jumps when a crystal or a stone is just ahead */
        if (W.crossing() && d.live.some(o => !o.done && o.vis && o.x - bx > (o.kind === 'rock' ? 0.9 : 0.1) && o.x - bx < (o.kind === 'rock' ? 3.2 : 0.9))) W.jump(); requestAnimationFrame(f); })(); });
        /* FIX-KIT-FLAKES-2: a stone and the boy close at 7-11 units a second, and the world moves by real time; on a slow machine (5-10 frames a
           second) one frame moves them 1-2.5 units, so a 0.5-1.5 window was often skipped or seen only when too close (he was still low: a bump, "cleared 0").
           Jumping 0.9-3.2 ahead puts the stone under him 0.1-0.45 s into a 0.75 s jump, at any frame rate the kit sees. */
      let taught = false; const moves = {}, stg = []; let missed = 0, sent = 0, sawWhy = false, fitsSeen = false, keyOnPage = false, market = false; const seen = {}, drawn = {}; let twice = false;   /* a fact may come again only once every fact of its level has come */
      for (let k = 0; k < facts; k++) {
        await pg.waitForFunction(() => { const s = window.__sky.state(); return !s.R || s.armed; }, null, { timeout: 90000 });
        if (k === 0) {   /* M4 (GREAT-GAMES 2): on his first road of a skill the storm never creeps by the clock */
          const d0 = await pg.evaluate(() => window.__sky.W.storm(true)); await pg.waitForTimeout(2000); const d1 = await pg.evaluate(() => window.__sky.state().armed ? window.__sky.W.storm(true) : null);
          if (d1 !== null && d1 < d0 - 0.01) out.fails.push('Sky ' + tag + ': the storm crept in by the clock (G-SKY, Meir 2026-12-22: no time pressure while he is thinking, on any road; ' + d0.toFixed(2) + ' -> ' + d1.toFixed(2) + '; GREAT-GAMES 2)');
          /* G-SKY: on a road he has passed (practice) the storm also waits for his answers */
          await pg.evaluate(() => { window.__sky.state().R.practice = true; }); const p0 = await pg.evaluate(() => window.__sky.W.storm(true)); await pg.waitForTimeout(1500); const p1 = await pg.evaluate(() => window.__sky.state().armed ? window.__sky.W.storm(true) : null);
          await pg.evaluate(() => { window.__sky.state().R.practice = false; });
          if (p1 !== null && p1 < p0 - 0.01) out.fails.push('Sky ' + tag + ': the storm crept in by the clock on a passed road (G-SKY: no time pressure while he is thinking)');
        }
        const s = await pg.evaluate(() => { const s = window.__sky.state(); return { R: !!s.R, move: s.R && s.R.move, rush: s.R && s.R.rush, creaks: s.R && s.R.creaks, perched: s.R && s.R.perched, stage: s.R && s.R.stage, again2: s.cur && s.cur.again, cur: s.cur, again: /Again/.test((document.querySelector('.sk-qt small') || {}).textContent || ''), gap: s.world.gap }; });
        if (!s.R) break;
        if (k === 0 && s.cur.lv !== lv.split(',').find(x => B.level(x))) out.fails.push('Sky ' + tag + ': opened at ' + s.cur.lv + ', not the first level it was sent to');   /* PROMPT-V4 section 4 */
        if (s.gap && s.gap.kind === 'market') market = true;
        moves[s.move] = 1; (stg[s.stage || 0] = stg[s.stage || 0] || {})[s.move] = 1; if (s.rush) moves.rush = 1; if (s.creaks) moves.creak = 1; if (s.perched) moves.perch = 1;
        if (s.move === 'who' || s.move === 'pick') { const kb = await pg.evaluate(() => [...document.querySelectorAll('#panel [data-v]')].map(b => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height)));
          if (!kb.length) out.fails.push('Sky ' + tag + ': a ' + s.move + ' turn shows no choices'); else if (kb.some(x => x < 64)) out.fails.push('Sky ' + tag + ': a ' + s.move + ' choice is smaller than 64 px'); }
        if (s.move === 'check') { const kb = await pg.evaluate(() => [...document.querySelectorAll('#panel [data-c]')].map(b => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height)));
          if (kb.length !== 2) out.fails.push('Sky ' + tag + ': a check turn shows ' + kb.length + ' buttons, want It fits and Fix it'); else if (kb.some(x => x < 64)) out.fails.push('Sky ' + tag + ': a check button is smaller than 64 px'); }
        keyOnPage = keyOnPage || JSON.stringify(s.cur).indexOf('right') >= 0;
        if (k === 0) { const kb = await pg.evaluate(() => [...document.querySelectorAll('.sk-key,#send')].map(b => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height))); if (kb.some(x => x < 64)) out.fails.push('Sky ' + tag + ': a key is smaller than 64 px (' + Math.min(...kb) + ', G4)'); }
        const id = s.cur.lv + ':' + s.cur.i; if (!s.again) { if (seen[id] && (drawn[s.cur.lv] || 0) < B.level(s.cur.lv).count) twice = true; seen[id] = 1; drawn[s.cur.lv] = (drawn[s.cur.lv] || 0) + 1; }
        const right = Number(B.judge(s.cur.lv, s.cur.i, '').right), m = !s.again ? miss.indexOf(k) : -1;
        const v = m === 0 ? Math.max(0, right - 2) + (right < 2 ? 0 : 0) : m === 1 ? right + 3 : right;
        const really = String(v) !== String(right);
        if (really) missed++; sent++;
        const seq0 = await pg.evaluate(() => window.__sky.state().seq), fell0 = await pg.evaluate(() => { const w = window.__sky.state().world; return w.drops + w.tips; });
        if (fits && s.move === 'check') {   /* REV5 (RULES 12): a right It fits is a coin flip, so it pays nothing */
          const paid0 = await pg.evaluate(() => window.__sky.state().stage.cents), friend = await pg.evaluate(() => (document.querySelector('#ckf .sk-says b') || {}).textContent);
          await pg.click('#panel [data-c="fits"]'); fitsSeen = true;
          await pg.waitForFunction(q => !window.__sky.state().R || window.__sky.state().seq !== q || window.__sky.state().armed, seq0, { timeout: 60000 });
          if (String(friend) === String(right)) { const paid1 = await pg.evaluate(() => window.__sky.state().stage.cents); if (paid1 !== paid0) out.fails.push('Sky ' + tag + ': a right It fits paid ' + (paid1 - paid0) + ' cents (a coin flip, RULES 12)'); }
          else if (await pg.evaluate(() => window.__sky.state().armed && window.__sky.state().R && window.__sky.state().R.fix)) { missed++; await pg.evaluate(v => window.__sky.answer(v), right); }
          await pg.waitForFunction(q => !window.__sky.state().R || window.__sky.state().seq !== q, seq0, { timeout: 60000 }); sent++; continue;
        }
        await pg.evaluate(v => window.__sky.answer(v), v);
        if (really) {   /* rule 15: the miss shows itself in the world (a short beam gives way and he drops into the net and climbs back; a long one teeters and slides off), then one short line, and he builds it right himself */
          await pg.waitForFunction(() => { const s = window.__sky.state(); return s.armed && s.R && s.R.fix; }, null, { timeout: 30000 });
          const fell = await pg.evaluate(() => { const w = window.__sky.state().world; return w.drops + w.tips; }), whyUp = await pg.evaluate(() => !document.querySelector('#why').hidden), line = await pg.evaluate(() => { const b = document.querySelector('#banner'); return b && !b.hidden ? b.textContent : ''; });
          if (right > 0 && fell <= fell0) out.fails.push('Sky ' + tag + ': a miss (' + v + ' for ' + right + ') did not fall or tip in the world');
          if (whyUp) out.fails.push('Sky ' + tag + ': a miss still opens the WHY card over the world');
          if (!/=/.test(line) || line.split(/\s+/).length > 16) out.fails.push('Sky ' + tag + ': after a miss, want one short line with the fact, got "' + line + '"');
          sawWhy = true;
          const flip = await pg.evaluate(() => new Promise(res => { const seen = []; const t0 = performance.now(); (function f() { const c = document.querySelector('#card small'), b = document.querySelector('#banner');   /* SKY-R15 review: the fix screen stays still while he builds */
            if (!c || !/build it right/i.test(c.textContent) || !b || b.hidden) seen.push(c ? c.textContent : '-'); if (performance.now() - t0 < 1500) requestAnimationFrame(f); else res(seen[0] || ''); })(); }));
          if (flip) out.fails.push('Sky ' + tag + ': the fix screen jumped while he was to build it right ("' + flip + '")');
          await pg.evaluate(v => window.__sky.answer(v), right); }   /* he builds it right himself */
        const teachUp = () => { const w = document.querySelector('#why'); return !!(w && !w.hidden && /same mistake/i.test(w.textContent)) || !!document.querySelector('.gk-sendback'); };
        await pg.waitForFunction(([q, tf]) => !window.__sky.state().R || window.__sky.state().seq !== q || new Function('return (' + tf + ')()')(), [seq0, teachUp.toString()], { timeout: 60000 });
        /* FIX-KIT-FLAKES-2: opened on its own, the same mistake twice sends him to the lesson's own teaching ("Learn it again", GKIT.sendBack -> alone()).
           The kit's random wrong pick sometimes made the same mistake twice, and nothing closed that lesson: the wait hung (the 60 s timeout).
           Now: the lesson must be a real page for this mistake; he taps back before its end, and the game's own steps come up as before. */
        const sb = await pg.evaluate(() => { const d = document.querySelector('.gk-sendback'), f = d && d.querySelector('iframe'); return d ? (f && f.src) || '-' : null; });
        if (sb !== null) {
          if (!/\/[a-z0-9-]+\/[a-z0-9-]+\.html\?sendback=[a-z0-9]+&sbskill=MATH\./i.test(sb)) out.fails.push('Sky ' + tag + ': the same mistake twice opened "Learn it again" without a lesson for it: ' + sb);
          await pg.waitForFunction(() => { const f = document.querySelector('.gk-sendback iframe'); return !f || !!(f.contentWindow && f.contentWindow.PV); }, null, { timeout: 30000 }).catch(() => out.fails.push('Sky ' + tag + ': the "Learn it again" lesson did not load: ' + sb));
          await pg.click('.gk-sendback > button', { force: true });
          await pg.waitForFunction(() => { const w = document.querySelector('#why'); return !document.querySelector('.gk-sendback') && w && !w.hidden && /same mistake/i.test(w.textContent); }, null, { timeout: 30000 });
        }
        if (await pg.evaluate(teachUp)) { taught = true; await pg.click('#gotit'); await pg.waitForFunction(q => !window.__sky.state().R || window.__sky.state().seq !== q, seq0, { timeout: 60000 }); }   /* F1: the same mistake twice brings the teaching back; he taps Keep building */
      }
      const first = B.level(lv.split(',').find(x => B.level(x)));   /* review 2: from chapter 2 on, the road has a "Check the beam" turn (bridge 2) */
      if (sent >= 2 && first.ch !== 'c1' && !moves.check) out.fails.push('Sky ' + tag + ': a chapter ' + first.ch + ' road had no Check the beam turn');
      if (first.ch === 'c1' && moves.check) out.fails.push('Sky ' + tag + ': chapter 1 should not have a Check the beam turn yet');
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push('Sky ' + tag + ': wider than the screen');
      if (keyOnPage) out.fails.push('Sky ' + tag + ': the item on the page holds its key');
      if (twice) out.fails.push('Sky ' + tag + ': a fact came twice in one run while others of its level were unused');
      if (miss.length && !sawWhy) out.fails.push('Sky ' + tag + ': no miss was played');
      if (fits && !fitsSeen) out.fails.push('Sky ' + tag + ': no Check the beam turn to tap It fits on');
      if (facts >= 30) {
        await pg.waitForSelector('.gk-payok', { timeout: 60000 }).catch(() => {});   /* GSHARED: the payoff comes first, then the end card */
        if (!await pg.$('.gk-payok')) out.fails.push('Sky ' + tag + ': the run did not show its payoff (GKIT.payoff)'); else await pg.click('.gk-payok');
        await pg.waitForSelector('.sk-endcard', { timeout: 60000 }).catch(() => {});
        if (!await pg.$('.sk-endcard')) out.fails.push('Sky ' + tag + ': the run did not reach its end card');
        { const lg = await pg.evaluate(() => (window.__sky.state().P.log || []).slice(-1)[0]);   /* G-SKY MEASURE: pace, idle gaps, replays kept on the device */
          if (!lg || !(lg.paceMed > 0) || lg.n < 20) out.fails.push('Sky ' + tag + ': no pace log for the run (MONDAY section 2: measure his answer pace) ' + JSON.stringify(lg)); }
        ['who', 'pick'].forEach(m => { if (!moves[m]) out.fails.push('Sky ' + tag + ': the road had no ' + m + ' turn'); });
        /* GAMES 2.0 (Meir 2026-12-24 00:46 ET): three stages with their own action: 1 types only, 2 judges friends' beams, 3 is reached */
        if (facts >= 20) { const k1 = Object.keys(stg[0] || {}), k2 = Object.keys(stg[1] || {});
          if (k1.some(m => m !== 'type' && m !== 'check') || !k2.some(m => m === 'who' || m === 'pick' || m === 'check') || !stg[2]) out.fails.push('Sky ' + tag + ': the 3 stages did not play out (stage 1 ' + k1 + ', stage 2 ' + k2 + ', stage 3 ' + Object.keys(stg[2] || {}) + ')');
          else out.oks.push('Sky ' + tag + ': 3 stages: 1 ' + k1 + ' / 2 ' + k2 + ' / 3 ' + Object.keys(stg[2]) + ''); }
        if (facts >= 20 && !moves.creak) out.fails.push('Sky ' + tag + ': no creaking bridge on a whole road (G-SKY: danger with a safe way out)');
        if (facts >= 20 && !moves.perch) out.fails.push('Sky ' + tag + ': the eagle never sat on Reb Ezra\'s hat (G-SKY: humour)');
        if (moves.rush) out.fails.push('Sky ' + tag + ': a fuse ran (G-SKY, Meir 2026-12-22: no timer while he is thinking, on any road)');
        { const ds = await pg.evaluate(() => window.__sky.W.dashStats());   /* G-SKY 2, THE SKY DASH: he runs the crossings; his answers lay out crystals; stones to jump */
          if (!(ds.runs >= 8) || !(ds.offered >= 10) || !(ds.caught >= 3) || !(ds.cleared + ds.bumps >= 2) || !(ds.cleared >= 1)) out.fails.push('Sky ' + tag + ': the Sky Dash did not play out on a whole road (runs, crystals offered and caught, stones jumped): ' + JSON.stringify(ds));
          else out.oks.push('Sky ' + tag + ': Sky Dash ' + ds.runs + ' crossings run, ' + ds.caught + ' of ' + ds.offered + ' crystals jumped for, ' + ds.cleared + ' stones jumped, ' + ds.bumps + ' bumps, wind heat ' + ds.heat + ', ' + ds.pairs + ' double stones'); }
        if (!market) out.fails.push('Sky ' + tag + ': the road never reached the Great Gap\'s market');
        const st = await pg.evaluate(() => window.__sky.state().stage);
        if (st.firstTry !== 20 - missed) out.fails.push('Sky ' + tag + ': paid ' + st.firstTry + ' first-try facts, want ' + (20 - missed));
      }
      if (errs.length) out.fails.push('Sky ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      else out.oks.push('Sky ' + tag + ': built ' + sent + ' beams (' + missed + ' missed on purpose' + (taught ? ', the same mistake twice brought the teaching back' : '') + '), no errors');
    } catch (e) { out.fails.push('Sky ' + tag + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  await play(1366, 768, 'A2', 30, [3, 9]);
  await play(390, 844, 'M4', 5, [3], true);   /* bridge 2 is Check the beam: tap It fits */
  await play(1366, 768, 'MT', 5, [1, 3]);   /* times tens: a plank is a ten (seat 2G2, 2026-12-16) */
  await play(390, 844, 'DZ', 4, [2]);   /* Grade 4: divide to 12 */
  await play(390, 844, 'ZZ,H1,D0', 4, [1]);   /* fair shares, a word card on a phone; a list of levels (?lv=, the blend) opens its first real one */
  await play(1366, 768, 'TA', 4, [2]);   /* times as many: the beam is the bar model */
  await play(390, 844, 'V7', 4, [1]);   /* Level 6, a written-out fact (letters and roots): the long card wraps on a phone */
  await play(390, 844, 'XP', 4, [1]);   /* Level 8 (chapter c10): powers written with raised numbers, on a phone */
  await play(390, 844, 'RL', 4, [1]);
  await play(390, 844, 'PL', 4, [1]);   /* Level 4 (chapter c7): a list of nine heights on a phone */
  await play(1366, 768, 'CI', 4, [2]);   /* Level 7 (chapter c9): 3.14 numbers with a dot on the card */   /* Level 8 (chapter c11): roots and pi on a phone */
  await play(390, 844, 'PU', 4, [2]);   /* M6: Level 6 percent cards with $ on a phone */
  /* GAMES 2.0 (G-SKY 2026-12-24): Pause / Take a break and the banked Sky Boost. A quick first try charges the boost but never speeds him
     by itself; he fires it (B) on a crossing; P pauses: the world stops, keys do nothing, the same card waits; a card that was paused earns no charge;
     every road shows one mission. */
  { const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], bad = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; localStorage.clear(); });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/sky-bridges/index.html?lv=A2');
      /* FIX-SKY-BOOST (runs 5 and 6): a boost is charged only by a right first try within ZOOM (4.5 s) of the card. The test used to wait
         for the card, then read the page twice before answering; on a busy runner those reads took longer than 4.5 s, so the 'quick' answer
         was slow and charged nothing. The page now answers the first card in the same frame it appears (a truly quick boy). */
      const q1 = await pg.evaluate(() => new Promise(res => { const t = performance.now(); const go = () => { const S = window.__sky, s = S && S.state();
        if (s && s.armed && s.cur) { const seq = s.seq; S.answer(S.B.judge(s.cur.lv, s.cur.i, '').right); return res({ seq }); }
        if (performance.now() - t > 90000) return res(null); requestAnimationFrame(go); }; go(); }));
      if (!q1) throw new Error('the first card never came (90 s)');
      const st = () => pg.evaluate(() => { const s = window.__sky.state(); return { seq: s.seq, cur: s.cur, armed: s.armed, boost: s.P.boost || 0, zoom: s.W ? null : null, paused: window.__sky.W.isPaused(), crossing: window.__sky.W.crossing(), zooming: window.__sky.W.zooming(), mis: !!document.querySelector('.sk-mis'), pz: !!document.querySelector('.sk-pause'), boostBtn: !!document.querySelector('#boost'), pzBtn: !!document.querySelector('#pz') }; });
      const ans = async () => { const s = await st(); await pg.evaluate(v => window.__sky.answer(v), B.judge(s.cur.lv, s.cur.i, '').right); return s; };
      let s0 = await st(); s0.seq = q1.seq;
      if (!s0.mis || !s0.boostBtn || !s0.pzBtn) bad.push('the run has no mission chip, boost button or Break button');
      /* a quick right (answered above): one charge, and no automatic zoom */
      await pg.waitForFunction(() => window.__sky.W.crossing(), null, { timeout: 30000 });
      let s1 = await st(); if (s1.boost !== 1) bad.push('a quick first try charged ' + s1.boost + ' boosts, want 1'); if (s1.zooming) bad.push('the boost fired by itself');
      /* he fires it on the crossing */
      await pg.keyboard.press('b'); s1 = await st(); if (!s1.zooming || s1.boost !== 0) bad.push('B on a crossing did not fire the boost (zoom ' + s1.zooming + ', left ' + s1.boost + ')');
      await pg.waitForFunction(q => window.__sky.state().seq !== q && window.__sky.state().armed, s0.seq, { timeout: 30000 });
      /* pause mid-question: world stops, digits do nothing, the same card is there after Keep going; that card earns no charge */
      s0 = await st(); await pg.keyboard.press('p'); let s2 = await st();
      if (!s2.paused || !s2.pz) bad.push('P did not pause (world ' + s2.paused + ', screen ' + s2.pz + ')');
      await pg.keyboard.press('7'); const slot = await pg.evaluate(() => (document.querySelector('#slot') || {}).textContent);
      if (slot !== '?') bad.push('a digit typed while paused reached the card (' + slot + ')');
      await pg.waitForTimeout(1500); await pg.click('#pzgo'); s2 = await st();
      if (s2.paused || s2.pz || s2.seq !== s0.seq || !s2.armed) bad.push('Keep going did not bring back the same card (seq ' + s0.seq + ' -> ' + s2.seq + ')');
      const b0 = s2.boost; await ans(); await pg.waitForTimeout(800); s2 = await st();
      if (s2.boost !== b0) bad.push('a paused card charged a boost (' + b0 + ' -> ' + s2.boost + ')');
      if (errs.length) bad.push('page errors: ' + errs.slice(0, 2).join(' | '));
    } catch (e) { bad.push(String(e).slice(0, 200)); }
    await ctx.close();
    if (bad.length) out.fails.push('Sky 2.0 pause/boost: ' + bad.join('; ')); else out.oks.push('Sky 2.0 pause/boost: quick right charges 1 (no automatic zoom), B fires it on the crossing, P pauses (world still, keys off, same card back), a paused card earns no charge, mission chip shown'); }
  /* G6: random tapping on a 4x slower computer (G6=1: the full 5 minutes; otherwise 40 seconds) */
  { const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await pg.goto('http://v2.test/games/sky-bridges/index.html'); await pg.waitForFunction(() => window.__sky, null, { timeout: 120000 });
      const secs = process.env.G6 ? 300 : 40, t0 = Date.now(); let taps = 0, seqs = new Set();
      while (Date.now() - t0 < secs * 1000) {
        await pg.evaluate(() => { const b = [...document.querySelectorAll('#ui button:not([disabled])')].filter(x => x.offsetParent);
          if (b.length && Math.random() < 0.8) b[Math.floor(Math.random() * b.length)].click();
          else document.elementFromPoint(Math.random() * innerWidth, Math.random() * innerHeight)?.click?.(); });
        if (Math.random() < 0.3) await pg.keyboard.press(['1', '5', '9', '0', 'Enter', 'Backspace'][Math.floor(Math.random() * 6)]);
        taps++; seqs.add(await pg.evaluate(() => window.__sky.state().seq)); await pg.waitForTimeout(120);
      }
      if (errs.length) out.fails.push('Sky G6: page errors in ' + secs + ' s of random tapping (CPU 4x): ' + errs.slice(0, 3).join(' | '));
      else {   /* still alive after the tapping: a fresh road answers a right fact */
        await pg.evaluate(() => window.__sky.start('A2')); await pg.waitForFunction(() => window.__sky.state().armed, null, { timeout: 120000 });
        const q = await pg.evaluate(() => { const s = window.__sky.state(); return { seq: s.seq, lv: s.cur.lv, i: s.cur.i }; });
        await pg.evaluate(v => window.__sky.answer(v), B.judge(q.lv, q.i, '').right);
        const ok = await pg.waitForFunction(q => window.__sky.state().seq !== q, q.seq, { timeout: 120000 }).then(() => true, () => false);
        if (!ok || errs.length) out.fails.push('Sky G6: after random tapping the game did not take a right answer' + (errs.length ? ': ' + errs[0] : ''));
        else out.oks.push('Sky G6: ' + taps + ' random taps in ' + secs + ' s at CPU 4x (' + seqs.size + ' facts), no errors, still plays after'); }
    } catch (e) { out.fails.push('Sky G6: ' + String(e).slice(0, 200)); }
    await ctx.close(); }
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(process.env.NOBROWSER ? null : b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
