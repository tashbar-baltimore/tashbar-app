/* GAMES (Games Sprint, HoS 2026-12-02; docs/GAME-PLAN.md, docs/games/CORE-API.md).
   server(): on the real server code (server/runtime.js) with MADE-UP boys only, proves the game core's rules (src/GameCore.js) with the first
             game, The Sky Bridges (src/GameSky.js):
             - every level's every item has exactly one right answer, and the server refuses an item that is not in its level;
             - the money is exactly the HoS's (2026-12-02): 10 cents a right answer, $1 for every 10 right in a row, $3 for a new best (once a
               day per level), at most $25 a day; nothing for placement, a wrong answer, an answer under 0.4 s, a level far below his own, a
               resent round, or a staff member on his page;
             - placement marks levels placed and moves him to his gap; mastery needs 90% at speed on two different days; a skill is mastered
               when all its levels are; every answer is an evidence row (phase game);
             - a Kindergarten or Grade 1 boy is refused.
   page(pg):  a made-up boy opens The Sky Bridges, sees the story, finds his bridge, plays a round with the pad (stones are laid), sees the
             round's end with the server's money, and closes it; no page errors. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');

function server() {
  const fails = [], oks = [], f = m => fails.push('games (server): ' + m), BOOK = 'SELFTEST_GC1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTGC01', 'Made-up Boy A', '7511', 'grade 4'], ['TESTGC02', 'Made-up Boy B', '7512', 'grade 1']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'gcsalt' + i; row[6] = H('gcsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_gc-staff', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'GCT',name:'Made-up Rebbe',role:'head'}}), 600)", rt.ctx);
  const A = res('msSignInFast', '7511'), B = res('msSignInFast', '7512');
  if (!A || !A.token || !B || !B.token) return { fails: fails.concat('games (server): the made-up boys could not sign in'), oks };
  const SID = 'TESTGC01', setDay = d => vm.runInContext('gcDay_ = function () { return ' + JSON.stringify(d) + '; }', rt.ctx);
  const gcCents = () => ev("moneyRowsFor_('" + SID + "')").filter(r => /^gc:/.test(r.key)).reduce((a, r) => a + r.cents, 0);
  setDay('2026-12-03');

  /* 0. the rules are the HoS's */
  const rules = ev('[MONEY.RULES.gameRight.cents, MONEY.RULES.gameStreak.cents, MONEY.RULES.gameBest.cents, GC.CAP_CENTS, GC.FAST_MS]');
  if (JSON.stringify(rules) !== JSON.stringify([10, 100, 300, 2500, 400])) f('the game money must be 10c / $1 per 10 in a row / $3 best / $25 a day / 0.4 s (HoS 2026-12-02), got ' + JSON.stringify(rules));

  /* 1. every item has one right answer, and only items of a level are accepted */
  const check = ev(`(function(){ var G = GC_GAMES.sky, bad = [], n = 0;
    G.levels.forEach(function (lv) { lv.items().forEach(function (d) { n++; var a = gcRight_(G, lv.id, d), op = lv.op, x = d[0], y = d[1];
      var want = op === '+' ? x + y : op === '-' ? x - y : op === '×' ? x * y : x / y;
      if (a !== String(want) || !(Number(a) >= 0) || Math.floor(Number(a)) !== Number(a)) bad.push(lv.id + ' ' + JSON.stringify(d) + ' -> ' + a); }); });
    return { n: n, bad: bad.slice(0, 5), foreign: gcRight_(G, 'M7', [6, 8]), none: gcRight_(G, 'ZZ', [1, 1]) }; })()`);
  if (check.bad.length) f('wrong or non-whole answers: ' + check.bad.join('; '));
  if (check.foreign !== null || check.none !== null) f('an item not in its level (or a made-up level) must be refused');
  if (check.n < 700) f('The Sky Bridges should have every fact family (got ' + check.n + ' items)');

  /* 2. K-1 refused; a Grade 4 boy starts at the first bridge, not placed */
  const k1 = res('gcMine', B.token, 'TESTGC02', 'sky'); if (!k1 || k1.ok !== false || k1.why !== 'k1') f('a Grade 1 boy must be refused (got ' + JSON.stringify(k1).slice(0, 120) + ')');
  const m0 = res('gcMine', A.token, SID, 'sky');
  if (!m0 || !m0.ok || m0.cur !== 'A1' || m0.placed || m0.levels.length !== 20 || m0.target !== 3000) f('a new Grade 4 boy: cur A1, not placed, 20 bridges, 3 s target (got ' + JSON.stringify(m0 && { cur: m0.cur, placed: m0.placed, n: m0.levels && m0.levels.length, t: m0.target, e: m0.error }) + ')');
  const other = res('gcMine', A.token, 'TESTGC02', 'sky'); if (!other || !other.error) f('a boy may not read another boy\'s game');

  /* 3. placement: A1..A6 fast and right, S1 missed -> placed A1..A6, cur S1, no money */
  const items = id => m0.levels.find(l => l.id === id).items, rightOf = (id, d) => ev('gcRight_(GC_GAMES.sky,' + JSON.stringify(id) + ',' + JSON.stringify(d) + ')');
  const ans = (id, d, ms, wrong) => ({ lv: id, d, g: wrong ? '999' : rightOf(id, d), ms });
  const place = [];
  ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'].forEach(id => { place.push(ans(id, items(id)[1], 1500), ans(id, items(id)[2], 1800)); });
  place.push(ans('S1', items('S1')[5], 1500, true), ans('S1', items('S1')[6], 1500));
  const p = res('gcSave', A.token, SID, 'sky', { id: 'place0001', mode: 'place', answers: place });
  if (!p || !p.ok || p.cur !== 'S1' || p.placedNow.length !== 6 || p.cents !== 0 || gcCents() !== 0) f('placement must place A1-A6, move him to S1 and pay nothing (got ' + JSON.stringify(p && { cur: p.cur, placed: p.placedNow, c: p.cents, e: p.error }) + ')');

  /* 4. a round on S1: 20 right at 1.5 s = 20 x 10c + 2 x $1 = $4.00; qualified (day 1), not yet mastered */
  const round = (id, n, ms, rid, mode) => { const L = items(id), a = []; for (let i = 0; i < n; i++) a.push(ans(id, L[i % L.length], typeof ms === 'function' ? ms(i) : ms)); return { id: rid, mode: mode || 'play', lv: id, answers: a }; };
  const r1 = res('gcSave', A.token, SID, 'sky', round('S1', 20, 1500, 'round0001'));
  if (!r1 || !r1.ok || r1.cents !== 400) f('20 right answers must pay exactly $4.00 (20 x 10c + 2 x $1), got ' + JSON.stringify(r1 && (r1.cents != null ? r1.cents : r1.error)));
  if (!r1 || !r1.qualified || (r1.mastered || []).length || r1.cur !== 'S1') f('one good day qualifies but does not master (got ' + JSON.stringify(r1 && { q: r1.qualified, m: r1.mastered, cur: r1.cur }) + ')');
  if (r1 && r1.newBest) f('the first good round sets his best but is not a "beat your best"');

  /* 5. a resent round pays nothing more; wrong answers pay nothing; too-fast taps pay nothing and build no streak; staff earn him nothing */
  const before = gcCents();
  res('gcSave', A.token, SID, 'sky', round('S1', 20, 1500, 'round0001'));
  if (gcCents() !== before) f('a resent round (same id) must pay nothing more');
  const wr = round('S1', 12, 1500, 'round0002'); wr.answers.forEach(a => { a.g = String(Number(a.g) + 1); });
  const r2 = res('gcSave', A.token, SID, 'sky', wr); if (!r2 || r2.cents !== 0) f('wrong answers must pay nothing (got ' + JSON.stringify(r2 && r2.cents) + ')');
  const r3 = res('gcSave', A.token, SID, 'sky', round('S1', 20, 200, 'round0003')); if (!r3 || r3.cents !== 0) f('answers under 0.4 s must pay nothing, streaks included (got ' + JSON.stringify(r3 && r3.cents) + ')');
  const r4 = res('gcSave', A.token, SID, 'sky', round('A1', 12, 1500, 'round0004')); if (!r4 || r4.cents !== 0) f('a level far below his own must pay nothing (got ' + JSON.stringify(r4 && r4.cents) + ')');
  const r5 = res('gcSave', 'gc-staff', SID, 'sky', round('S1', 12, 1500, 'round0005')); if (!r5 || r5.cents !== 0) f('a staff member on his page earns him nothing (got ' + JSON.stringify(r5 && (r5.cents != null ? r5.cents : r5.error)) + ')');
  const fake = res('gcSave', A.token, SID, 'sky', { id: 'round0006', mode: 'play', lv: 'S1', answers: [{ lv: 'S1', d: [3, 9], g: '-6', ms: 1500 }, { lv: 'S1', d: [99, 1], g: '98', ms: 1500 }] });
  if (!fake || fake.cents !== 0 || fake.bad !== 2) f('made-up items must be refused and pay nothing (got ' + JSON.stringify(fake && { c: fake.cents, bad: fake.bad }) + ')');

  /* 6. day 2: a faster good round on S1 masters it and pays the best; S1+S2 mastered and A1-A6 placed = MATH.OPS.L03.03 mastered */
  setDay('2026-12-04');
  const r6 = res('gcSave', A.token, SID, 'sky', round('S1', 20, 1200, 'round0007'));
  if (!r6 || !(r6.mastered || []).includes('S1') || r6.cur !== 'S2') f('a second good day must master S1 and move him to S2 (got ' + JSON.stringify(r6 && { m: r6.mastered, cur: r6.cur, e: r6.error }) + ')');
  if (!r6 || !r6.newBest || !r6.paid.some(x => x.cents === 300)) f('a faster good round must pay $3 for his new best');
  const r6b = res('gcSave', A.token, SID, 'sky', round('S1', 20, 1000, 'round0008')); if (r6b && r6b.paid && r6b.paid.some(x => x.cents === 300)) f('the best pays once a day per level');
  setDay('2026-12-05'); res('gcSave', A.token, SID, 'sky', round('S2', 20, 1500, 'round0009'));
  setDay('2026-12-06'); const r7 = res('gcSave', A.token, SID, 'sky', round('S2', 20, 1500, 'round0010'));
  if (!r7 || !(r7.masteredSkills || []).includes('MATH.OPS.L03.03') || r7.cur !== 'M1') f('all of its bridges done must master MATH.OPS.L03.03 and move him to M1 (got ' + JSON.stringify(r7 && { s: r7.masteredSkills, cur: r7.cur }) + ')');

  /* 7. the $25 cap: many rounds in one day never pass it */
  setDay('2026-12-07');
  for (let i = 0; i < 16; i++) res('gcSave', A.token, SID, 'sky', round('M1', 40, 1500, 'capround' + String(i).padStart(2, '0')));
  const day7 = ev("gcTodayCents_('" + SID + "','2026-12-07')"); if (day7 !== 2500) f('a day of games must stop at exactly $25.00 (got ' + day7 + ' cents)');

  /* 8. evidence rows under the skill, phase game */
  const evRows = bk.tabs.MS_Evidence ? bk.tabs.MS_Evidence.rows.filter(r => r[1] === SID && r[3] === 'game') : [];
  if (evRows.length < 100 || !evRows.some(r => r[2] === 'MATH.OPS.L03.03')) f('every answer must be an evidence row under its skill, phase game (got ' + evRows.length + ')');

  if (!fails.length) oks.push('games (server): The Sky Bridges pays exactly the HoS rules, stops at $25, places, masters on two days, refuses K-1, staff and made-up items');
  return { fails, oks };
}


/* the page: The Sky Bridges as a made-up boy, at Chromebook and phone size. The server is faked from the REAL server's view of a new boy. */
function freshView() {
  const store = { books: {}, props: {} }, rt = createRuntime({ store });
  return JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES.sky; G.id = "sky"; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-GC9", 4, "2026-12-03"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx));
}
async function page(pg) {
  const fails = [], oks = [], view = freshView();
  for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await pg.setViewportSize(vp); const at = 'games page ' + vp.width + 'px: ';
    const r = await pg.evaluate(async (V0) => {
      const out = { bad: [], saves: [] }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
      if (!window.TLGAME || !TLGAME.has('sky')) { bad('GameCoreUI.html / GameSkyUI.html did not load (TLGAME or the sky game missing)'); return out; }
      const KEEP = { st: A.st, view: A.view, res: A.res, tok: SRV.token, run: window.google.script.run };
      const V = JSON.parse(JSON.stringify(V0)), orig = KEEP.run;
      const setState = (id, s) => { V.levels.forEach(l => { if (l.id === id) l.state = s; }); };
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => {
          if (k === 'gcMine') return okf && okf(JSON.parse(JSON.stringify(V)));
          if (k === 'gcSave') { const R = a[3]; out.saves.push(R);
            if (R.mode === 'place') { setState('A1', 'placed'); V.cur = 'A2'; V.placed = true; return okf && okf({ ok: true, paid: [], cents: 0, placedNow: ['A1'], cur: 'A2', levels: V.levels, today: V.today, boss: {}, masteredSkills: [] }); }
            const right = R.answers.filter(x => x.g === String(x.d[0] + x.d[1])).length; V.today.cents += right * 10;
            return okf && okf({ ok: true, paid: [{ why: 'right answer', cents: right * 10 }], cents: right * 10, qualified: true, newBest: false, best: 1500, mastered: [], cur: 'A2', levels: V.levels, today: V.today, boss: {}, masteredSkills: [], balance: 20 });
          }
          return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      window.google.script.run = chain(null, null);
      const tap = sel => { const b = Q('#tlg ' + sel); if (!b) return false; b.click(); return true; };
      const typeAns = s => { for (const ch of String(s)) tap('[data-tlg="k"][data-k="' + ch + '"]'); };
      const golds = () => document.querySelectorAll('#tlg .tlk-main').length;
      const fits = (sel, what) => { const e = Q(sel); if (!e) return bad(what + ' is missing'); const b = e.getBoundingClientRect(); if (b.left < -1 || b.right > innerWidth + 1 || b.top < -1 || b.bottom > innerHeight + 1) bad(what + ' does not fit the screen (' + Math.round(b.left) + ',' + Math.round(b.top) + ',' + Math.round(b.right) + ',' + Math.round(b.bottom) + ')'); };
      const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 4000)) { if (fn()) return true; await sleep(40); } return false; };
      try {
        SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GC9', name: 'Made-up Boy' }); A.st.grade = 4; A.st.skills = {}; A.st.balance = 12; A.view = 'hub';
        /* 1. open: the story, one gold button */
        if (!TLGAME.open('sky', { from: 'test' })) bad('TLGAME.open must open The Sky Bridges for a Grade 4 boy');
        if (!(await waitFor(() => Q('#tlg .tlg-panel h2') && /Sky Bridges/.test(Q('#tlg .tlg-panel').innerText) && Q('#tlg [data-tlg="go"]')))) bad('the story opening did not show');
        if (golds() !== 1) bad('the opening has exactly one gold button (got ' + golds() + ')');
        if (!Q('#tlg canvas')) bad('the 3D world (a canvas) is missing');
        /* 2. placement: A1 right twice, then A2 wrong -> his trail starts at A2 */
        tap('[data-tlg="go"]'); await waitFor(() => TLGAME.state() && TLGAME.state().round);
        for (let i = 0; i < 4; i++) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play'); const R = TLGAME.state().round; if (!R) break; typeAns(R.item.lv === 'A1' ? R.item.a : (Number(R.item.a) + 1)); await sleep(R.item.lv === 'A1' ? 400 : 2400); }
        if (!(await waitFor(() => Q('#tlg [data-tlg="play"]'), 6000))) bad('after placement the trail map with its Build button must show');
        const pl = out.saves.find(x => x.mode === 'place'); if (!pl || pl.answers.length !== 4) bad('placement must save its 4 answers (got ' + JSON.stringify(pl && pl.answers.length) + ')');
        if (!/Doubles/.test((Q('#tlg [data-tlg="play"]') || {}).textContent || '')) bad('the map must offer the next bridge, Doubles');
        if (golds() !== 1) bad('the trail map has exactly one gold button (got ' + golds() + ')');
        /* 3. a round: one miss (picture of why), How to do it, then 20 stones */
        tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
        fits('#tlg .tlg-pad', 'the number pad'); fits('#tlg .tlg-card', 'the question card');
        if (golds() !== 1) bad('the play screen has exactly one gold button, Check (got ' + golds() + ')');
        if (document.documentElement.scrollWidth > innerWidth + 1) bad('the game makes the page scroll sideways');
        tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps'));
        const steps = document.querySelectorAll('#tlg .tlg-steps li').length; if (steps < 2 || !Q('#tlg .tlg-ex')) bad('How to do it must give 2-3 steps and a worked example (got ' + steps + ' steps)');
        tap('[data-tlg="unhow"]'); await waitFor(() => TLGAME.state().screen === 'play' && Q('#tlg .tlg-pad'));
        let R = TLGAME.state().round; typeAns(Number(R.item.a) + 1);
        if (!(await waitFor(() => Q('#tlg .tlg-why svg, #tlg .tlg-why div'), 1500))) bad('a miss must show the right answer and a picture of why');
        await sleep(2400);
        let guard = 0; while (TLGAME.state() && TLGAME.state().round && guard++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); R = TLGAME.state().round; if (!R) break; typeAns(R.item.a); await sleep(330); }
        if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('the round must end with its end card after 20 stones');
        const play = out.saves.find(x => x.mode === 'play');
        if (!play || play.answers.filter(a => a.g === String(a.d[0] + a.d[1])).length !== 20) bad('the round must send 20 right answers to the server (got ' + JSON.stringify(play && play.answers.length) + ')');
        if (play && !play.answers.some(a => a.h)) bad('an answer after How to do it is marked as helped');
        const end = (Q('#tlg .tlg-panel') || {}).innerText || ''; out.end = end.replace(/\s+/g, ' ').slice(0, 200);
        if (!/\$2\.00/.test(end) || !/★/.test(end)) bad('the end card shows the stars and the server\'s money ($2.00) (got "' + out.end + '")');
        if (golds() !== 1) bad('the end card has exactly one gold button (got ' + golds() + ')');
        tap('[data-tlg="close"]'); await sleep(100); if (Q('#tlg')) bad('Close must close the game');
        /* 4. the door at the end of a math lesson, and none for a K-1 boy */
        const app = Q('#app'); const foot = document.createElement('footer'); foot.className = 'ob-foot'; app.appendChild(foot);
        A.res = { id: 'MATH.OPS.L03.03', outcome: 'mastered' }; A.view = 'result'; await sleep(900);
        if (!foot.querySelector('[data-tlgdoor="sky"].tlk-quiet')) bad('a finished math facts lesson must offer the quiet "Practice game: The Sky Bridges" button');
        foot.remove(); A.view = 'hub'; A.res = null;
        A.st.grade = 1; if (TLGAME.open('sky')) { bad('a Grade 1 boy must not get The Sky Bridges'); TLGAME.close(); }
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
      finally { try { TLGAME.close(); } catch (e) {} A.st = KEEP.st; A.view = KEEP.view; A.res = KEEP.res; SRV.token = KEEP.tok; window.google.script.run = KEEP.run; try { render(); } catch (e) {} }
      return out;
    }, view);
    r.bad.forEach(m => fails.push(at + m));
  }
  if (!fails.length) oks.push('games page: The Sky Bridges opens with its story, places him, plays a round (miss picture, How to do it, 20 stones), shows the server\'s money, the lesson door, no K-1 (1366 and 390 px)');
  return { fails, oks };
}

module.exports = { server, page };
