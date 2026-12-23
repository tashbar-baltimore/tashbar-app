/* 2.0 TEST (run by tests/run.js): CHIZUK, the shared praise and coaching in the lesson stage (seat CHIZUK 2026-12-22, MONDAY section 1).
   Checks on a real lesson page (g1-math/coins) and a real game page (games/market): 30-50 short lines for the five moments (a right
   answer, effort, a retry, getting better, mastery); never the same line twice in a row over 60 answers; a line names what he did
   ({ what }); a miss gets warm coaching, never shame words; 3, 6 and 10 in a row are the big moments; a game's note never takes a tap;
   Calm has no sparks; the cheer never cuts off something the voice is saying; mute says nothing. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 CHIZUK: ' + m);
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2chz-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp' };
  async function open(page, o) {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: o.calm ? 'reduce' : 'no-preference' }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.__said = []; window.__busy = false;
      if (window.speechSynthesis) { const ss = window.speechSynthesis; ss.speak = u => window.__said.push(u.text);
        try { Object.defineProperty(ss, 'speaking', { get: () => window.__busy }); Object.defineProperty(ss, 'pending', { get: () => false }); } catch (e) {} } });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/' + page); await pg.waitForTimeout(500);
    return { ctx, pg, errs };
  }
  /* 1. the lines and the moments, on a lesson page */
  { const { ctx, pg, errs } = await open('g1-math/coins.html', {});
    const r = await pg.evaluate(() => {
      const S = STAGE, L = S.LINES, n = Object.keys(L).reduce((t, k) => t + L[k].length, 0), long = [];
      Object.keys(L).forEach(k => L[k].forEach(t => { if (t.split(/\s+/).length > 7) long.push(t); }));
      const el = document.querySelector('button') || document.body, seq = [], kinds = {};
      for (let i = 0; i < 60; i++) { S.item(); if (i % 9 === 5) { S.wrong(el); seq.push(S.cheerLine); kinds[S.cheerKind] = 1; } S.right(el); seq.push(S.cheerLine); kinds[S.cheerKind] = 1; }
      let rep = 0; for (let i = 1; i < seq.length; i++) if (seq[i] === seq[i - 1]) rep++;
      S.item(); S.streak = 0; const big = []; for (let i = 1; i <= 10; i++) { S.item(); S.right(el); if (S.cheerKind === 'mastery') big.push(i); }
      S.item(); S.t0 = Date.now() - 20000; S.right(el); const effort = S.cheerKind;
      let named = 0; for (let i = 0; i < 12; i++) { S.item(); S.right(el, { what: 'the clue' }); if (/the clue/i.test(S.cheerLine)) named++; }
      const coach = L.retry.filter(t => /wrong|bad|no!|oops|fail|silly|careless/i.test(t));
      return { n, long, rep, kinds: Object.keys(kinds).sort(), big, effort, named, coach, game: S.game };
    });
    if (r.n < 30 || r.n > 50) bad('there should be 30-50 lines, found ' + r.n);
    if (r.long.length) bad('lines longer than 7 words: ' + r.long.join(' | '));
    if (r.rep) bad(r.rep + ' times the same line twice in a row over 60 answers');
    ['better', 'mastery', 'retry', 'right'].forEach(k => { if (!r.kinds.includes(k)) bad('the moment "' + k + '" never came'); });
    if (r.effort !== 'effort') bad('a right answer after a long think should praise effort, got ' + r.effort);
    if (r.big.join() !== '3,6,10') bad('the big moments should be 3, 6 and 10 in a row, were ' + r.big.join());
    if (!r.named) bad('a lesson that names what he did ({ what: "the clue" }) never hears it');
    if (r.coach.length) bad('coaching lines with shame words: ' + r.coach.join(' | '));
    if (r.game) bad('a lesson page counts as a game');
    if (errs.length) bad('page errors on g1-math/coins: ' + errs.join(' | '));
    if (!out.fails.length) out.oks.push(`CHIZUK lines: ${r.n} lines, five moments, no line twice in a row in 60 answers, big moments at ${r.big.join(', ')}, names what he did (${r.named} of 12)`);
    await ctx.close(); }
  /* 2. a game: the note by his answer never takes a tap; the voice waits; mute says nothing; Calm has no sparks */
  for (const calm of [false, true]) {
    const { ctx, pg, errs } = await open('games/market/index.html', { calm });
    const r = await pg.evaluate(async () => {
      const S = STAGE; S.game = true; document.querySelectorAll('.gk-open,[role=dialog]').forEach(e => e.remove());
      const el = document.createElement('button'); el.textContent = '7'; el.style.cssText = 'position:fixed;left:300px;top:420px;width:90px;height:64px;z-index:5'; document.body.appendChild(el);
      const ins = document.createElement('p'); ins.textContent = 'Tap the longest ribbon.'; ins.style.cssText = 'position:fixed;left:200px;top:340px;width:300px;height:60px;margin:0;z-index:5;font-size:28px'; document.body.appendChild(ins);
      S.item(); S.right(el); const note = document.querySelector('.st-cheer'), nb = note && note.getBoundingClientRect(), ib = ins.getBoundingClientRect(),
        overIns = !!nb && !(nb.right <= ib.left || nb.left >= ib.right || nb.bottom <= ib.top || nb.top >= ib.bottom), pe = note ? getComputedStyle(note).pointerEvents : 'none', sparks = document.querySelectorAll('.st-spark').length;
      window.__said = []; window.__busy = true; S.item(); S.streak = 2; S.right(el); const talkedOver = window.__said.length;
      window.__busy = false; S.item(); S.streak = 5; S.right(el); const said = window.__said.slice();
      S.mute = true; window.__said = []; S.item(); S.streak = 9; S.right(el); S.item(); S.wrong(el); const muted = window.__said.length; S.mute = false;
      const box = note ? note.getBoundingClientRect() : { left: 0, right: 1, top: 0, bottom: 1 };
      return { hasNote: !!note, overIns, pe, sparks, talkedOver, said, muted, inside: box.left >= 0 && box.right <= innerWidth && box.top >= 0 && box.bottom <= innerHeight };
    });
    const tag = calm ? ' (Calm)' : '';
    if (!r.hasNote) bad('a game shows no cheer note' + tag);
    if (r.pe !== 'none') bad('the cheer note takes taps' + tag);
    if (r.overIns) bad('the cheer note covers an instruction line' + tag);
    if (!r.inside) bad('the cheer note is off the screen' + tag);
    if (calm && r.sparks) bad('Calm still shows ' + r.sparks + ' sparks');
    if (!calm && !r.sparks) bad('a right answer shows no sparks');
    if (r.talkedOver) bad('the cheer talked over a line the voice was saying' + tag);
    if (!r.said.length) bad('6 in a row in a game said nothing' + tag);
    if (r.muted) bad('muted, the stage still spoke' + tag);
    if (errs.length) bad('page errors on games/market' + tag + ': ' + errs.join(' | '));
    if (!out.fails.length) out.oks.push(`CHIZUK game${tag}: note takes no tap and never covers the instruction, ${calm ? 'no sparks' : 'sparks'}, waits for the voice, says "${r.said[0]}" at 6 in a row, silent when muted`);
    await ctx.close();
  }
  return out;
};
