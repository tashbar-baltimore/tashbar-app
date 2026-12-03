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

/* the page's own help text, run in node: every "a + b = c" (and +, −, ×, half of, double) in a How to do it box or a picture of why must be
   true for EVERY item of its level, and the steps must end on the right answer */
function tipsTrue() {
  const fs = require('fs'), path = require('path'), out = [];
  const src = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'GameSkyUI.html'), 'utf8');
  const block = src.slice(src.indexOf('  var OPW ='), src.indexOf('  function example('));
  const ctx = {}; vm.createContext(ctx); vm.runInContext(block + '\nthis.TIPS = TIPS; this.why = why; this.calc = calc;', ctx);
  const store = { books: {}, props: {} }, rt = createRuntime({ store });
  const L = JSON.parse(vm.runInContext('JSON.stringify(GC_GAMES.sky.levels.map(function (l) { return { id: l.id, op: l.op, items: l.items() }; }))', rt.ctx));
  const re = /(\d+)\s*([+−×÷])\s*(\d+)\s*=\s*(\d+)/g, ops = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
  const noEnd = { A1: 1, S1: 1, M1: 1, D1: 1, D2: 1, A3: 1 };
  L.forEach(lv => lv.items.forEach(d => {
    const want = vm.runInContext('calc(' + JSON.stringify(lv.op) + ',' + d[0] + ',' + d[1] + ')', ctx);
    const tip = (ctx.TIPS[lv.id] || ctx.TIPS.A6)(d[0], d[1]).join(' '), pic = ctx.why({ lv: lv.id, d: d, op: lv.op }).replace(/<[^>]+>/g, ' ');
    [tip, pic].forEach(t => { let m; re.lastIndex = 0; while ((m = re.exec(t))) { if (ops[m[2]](+m[1], +m[3]) !== +m[4]) out.push('untrue help for ' + lv.id + ' ' + JSON.stringify(d) + ': "' + m[0] + '"'); }
      t.replace(/[Hh]alf of (\d+) is (\d+)/g, (x, a, b) => { if (+a / 2 !== +b) out.push('untrue help for ' + lv.id + ' ' + JSON.stringify(d) + ': "' + x + '"'); });
      t.replace(/Double (\d+): (\d+)/g, (x, a, b) => { if (+a * 2 !== +b) out.push('untrue help for ' + lv.id + ' ' + JSON.stringify(d) + ': "' + x + '"'); });
      if (/\b1 rows\b/.test(t)) out.push('"1 rows" in the help for ' + lv.id); });
    const nums = tip.match(/\d+/g) || []; if (!noEnd[lv.id] && +nums[nums.length - 1] !== want) out.push('the help for ' + lv.id + ' ' + JSON.stringify(d) + ' does not end on the answer ' + want + ': "' + tip + '"');
  }));
  return out.slice(0, 8).map(m => 'games (help text): ' + m);
}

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
  const boys = [['TESTGC01', 'Made-up Boy A', '7511', 'grade 4'], ['TESTGC02', 'Made-up Boy B', '7512', 'grade 1'], ['TESTGC03', 'Made-up Boy C', '7513', 'grade 5']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'gcsalt' + i; row[6] = H('gcsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_gc-staff', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'GCT',name:'Made-up Rebbe',role:'head'}}), 600)", rt.ctx);
  const A = res('msSignInFast', '7511'), B = res('msSignInFast', '7512'), C = res('msSignInFast', '7513');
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
      var want = op === '+' ? x + y : op === '+?' ? y - x : op === '-' ? x - y : op === '×' ? x * y : x / y;
      if (a !== String(want) || !(Number(a) >= 0) || Math.floor(Number(a)) !== Number(a)) bad.push(lv.id + ' ' + JSON.stringify(d) + ' -> ' + a); }); });
    return { n: n, bad: bad.slice(0, 5), foreign: gcRight_(G, 'M7', [6, 8]), none: gcRight_(G, 'ZZ', [1, 1]) }; })()`);
  if (check.bad.length) f('wrong or non-whole answers: ' + check.bad.join('; '));
  if (check.foreign !== null || check.none !== null) f('an item not in its level (or a made-up level) must be refused');
  if (check.n < 700) f('The Sky Bridges should have every fact family (got ' + check.n + ' items)');

  /* 2. K-1 refused; a Grade 4 boy starts at the first bridge, not placed */
  const k1 = res('gcMine', B.token, 'TESTGC02', 'sky'); if (!k1 || k1.ok !== false || k1.why !== 'k1') f('a Grade 1 boy must be refused (got ' + JSON.stringify(k1).slice(0, 120) + ')');
  const m0 = res('gcMine', A.token, SID, 'sky');
  if (!m0 || !m0.ok || m0.cur !== 'A1' || m0.placed || m0.levels.length !== 20 || m0.target !== 3000) f('a new Grade 4 boy: cur A1, not placed, 20 bridges, 3 s target (got ' + JSON.stringify(m0 && { cur: m0.cur, placed: m0.placed, n: m0.levels && m0.levels.length, t: m0.target, e: m0.error }) + ')');
  /* 2b. the staff preview (Curriculum Preview, Games): every level open, staff only, nothing saved */
  const pv = res('gcPreview', 'gc-staff', 'sky', 7), pk = res('gcPreview', A.token, 'sky', 5);
  if (!pv || !pv.ok || !pv.preview || !pv.placed || pv.levels.some(l => l.state !== 'open') || pv.cents || (pv.today && pv.today.cents) || pv.target !== ev('gcTarget_(GC_GAMES.sky, 7)')) f('the staff preview opens every level for the grade asked (got ' + JSON.stringify(pv && { ok: pv.ok, e: pv.error, s: (pv.levels || []).map(l => l.state).slice(0, 3), t: pv.target }) + ')');
  if (!pk || !pk.error) f('the staff preview is for staff only: a boy is refused');
  const other = res('gcMine', A.token, 'TESTGC02', 'sky'); if (!other || !other.error) f('a boy may not read another boy\'s game');

  /* the made-up clock: each round starts with a server round id, then 10 minutes pass before it is saved */
  let NOW = Date.parse('2026-12-03T15:00:00Z'); vm.runInContext('gcNow_ = function () { return ' + 'globalThis.__gcNow; };', rt.ctx);
  const tick = ms => { NOW += ms; vm.runInContext('globalThis.__gcNow = ' + NOW, rt.ctx); }; tick(0);
  const start = (tk) => { const r = res('gcStart', tk || A.token, SID, 'sky'); tick(600000); return r && r.id; };
  /* 3. placement: A1..A6 fast and right, S1 missed -> placed A1..A6, cur S1, no money */
  const items = id => m0.levels.find(l => l.id === id).items, rightOf = (id, d) => ev('gcRight_(GC_GAMES.sky,' + JSON.stringify(id) + ',' + JSON.stringify(d) + ')');
  const ans = (id, d, ms, wrong) => ({ lv: id, d, g: wrong ? '999' : rightOf(id, d), ms });
  const place = [];
  ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'].forEach(id => { place.push(ans(id, items(id)[1], 1500), ans(id, items(id)[2], 1800)); });
  place.push(ans('S1', items('S1')[5], 1500, true), ans('S1', items('S1')[6], 1500));
  const p = res('gcSave', A.token, SID, 'sky', { id: start(), mode: 'place', answers: place });
  if (!p || !p.ok || p.cur !== 'S1' || p.placedNow.length !== 6 || p.cents !== 0 || gcCents() !== 0) f('placement must place A1-A6, move him to S1 and pay nothing (got ' + JSON.stringify(p && { cur: p.cur, placed: p.placedNow, c: p.cents, e: p.error, w: p.why }) + ')');
  if (p && (p.masteredSkills || []).length) f('placement alone must never master a lesson (got ' + JSON.stringify(p.masteredSkills) + ')');
  const A3 = items('A3'); if (!A3.every(d => rightOf('A3', d) === String(10 - d[0]))) f('Make 10 must be a missing number (7 + ? = 10), never always 10');

  /* 4. a round on S1: 20 right at 1.5 s = 20 x 10c + 2 x $1 = $4.00; qualified (day 1), not yet mastered */
  const round = (id, n, ms, mode, rid) => { const L = items(id), a = []; for (let i = 0; i < n; i++) a.push(ans(id, L[i % L.length], typeof ms === 'function' ? ms(i) : ms)); return { id: rid || start(), mode: mode || 'play', lv: id, answers: a }; };
  const R1 = round('S1', 20, 1500), r1 = res('gcSave', A.token, SID, 'sky', R1);
  if (!r1 || !r1.ok || r1.cents !== 400) f('20 right answers must pay exactly $4.00 (20 x 10c + 2 x $1), got ' + JSON.stringify(r1 && (r1.cents != null ? r1.cents : r1.error || r1.why)));
  if (!r1 || !r1.qualified || (r1.mastered || []).length || r1.built !== 'S1' || r1.cur !== 'S2') f('one strong round builds the bridge and opens the next one today, without mastering it (got ' + JSON.stringify(r1 && { q: r1.qualified, m: r1.mastered, b: r1.built, cur: r1.cur }) + ')');
  if (r1 && r1.newBest) f('the first good round sets his best but is not a "beat your best"');

  /* 5. a resent or invented round pays nothing; answers longer than the real time are refused; wrong answers, too-fast taps, low levels and staff pay nothing */
  const before = gcCents();
  const again = res('gcSave', A.token, SID, 'sky', R1); if (!again || !again.again || again.cents !== 0 || gcCents() !== before) f('a resent round (same id, a lost reply) is answered as already saved and pays nothing');
  const made = res('gcSave', A.token, SID, 'sky', Object.assign({}, R1, { id: 'madeup1234' })); if (!made || made.ok !== false || gcCents() !== before) f('a round id the server did not give must be refused');
  const quick = res('gcSave', A.token, SID, 'sky', round('S1', 20, 40000)); if (!quick || quick.ok !== false || quick.why !== 'time') f('answer times longer than the real time must be refused (got ' + JSON.stringify(quick && (quick.why || quick.cents)) + ')');
  const id0 = res('gcStart', A.token, SID, 'sky').id; tick(3000); const bot = res('gcSave', A.token, SID, 'sky', round('S1', 20, 450, 'play', id0)); if (!bot || bot.ok !== false || bot.why !== 'time') f('a round saved faster than a boy can answer must be refused (got ' + JSON.stringify(bot && (bot.why || bot.cents)) + ')');
  const help = round('S1', 12, 1500); help.answers.forEach(a => { a.h = 1; }); const rh = res('gcSave', A.token, SID, 'sky', help); if (!rh || rh.cents !== 0 || rh.qualified) f('answers after How to do it pay nothing and do not count as a strong round (got ' + JSON.stringify(rh && { c: rh.cents, q: rh.qualified }) + ')');
  const look = res('gcStart', 'gc-staff', SID, 'sky'), open0 = Object.keys(ev("gcState_('" + SID + "','sky').open || {}")); if (!look || !look.ok || open0.indexOf(look.id) >= 0) f('a staff member\'s round start saves nothing in the boy\'s state');
  const wr = round('S1', 12, 1500); wr.answers.forEach(a => { a.g = String(Number(a.g) + 1); });
  const r2 = res('gcSave', A.token, SID, 'sky', wr); if (!r2 || r2.cents !== 0) f('wrong answers must pay nothing (got ' + JSON.stringify(r2 && r2.cents) + ')');
  const miss = ev("gcState_('" + SID + "','sky').lv.S1.miss"); if (!Array.isArray(miss) || !miss.length) f('the facts he missed must be kept for later rounds');
  const r3 = res('gcSave', A.token, SID, 'sky', round('S1', 20, 200)); if (!r3 || r3.cents !== 0) f('answers under 0.4 s must pay nothing, streaks included (got ' + JSON.stringify(r3 && r3.cents) + ')');
  const r4 = res('gcSave', A.token, SID, 'sky', round('A1', 12, 1500)); if (!r4 || r4.cents !== 0) f('a level far below his own must pay nothing (got ' + JSON.stringify(r4 && r4.cents) + ')');
  const sid0 = start(); const r5 = res('gcSave', 'gc-staff', SID, 'sky', round('S1', 12, 1500, 'play', sid0)); if (!r5 || r5.cents !== 0 || !r5.look) f('a staff member on his page changes nothing (got ' + JSON.stringify(r5 && (r5.cents != null ? r5.cents : r5.error)) + ')');
  { const same = (g, r) => vm.runInContext('gcSame_(' + JSON.stringify(g) + ', ' + JSON.stringify(r) + ')', rt.ctx);   /* pad with minus and point keys (core 2026-12-03) */
    [['.75', '0.75'], ['0.75', '0.75'], ['-3', '-3'], ['\u22123', '-3'], ['470', '470'], ['7.0', '7']].forEach(p => { if (!same(p[0], p[1])) f('the same number typed another way must count as right: ' + p[0] + ' for ' + p[1]); });
    [['', '0'], ['-', '0'], ['.', '0'], ['3', '-3'], ['0.7', '0.75'], ['7a', '7'], ['1e1', '10']].forEach(p => { if (same(p[0], p[1])) f('a different answer must not count as right: ' + JSON.stringify(p[0]) + ' for ' + p[1]); }); }
  const fake = res('gcSave', A.token, SID, 'sky', { id: start(), mode: 'play', lv: 'S1', answers: [{ lv: 'S1', d: [3, 9], g: '-6', ms: 1500 }, { lv: 'S1', d: [99, 1], g: '98', ms: 1500 }] });
  if (!fake || fake.cents !== 0 || fake.bad !== 2) f('made-up items must be refused and pay nothing (got ' + JSON.stringify(fake && { c: fake.cents, bad: fake.bad }) + ')');

  /* 6. day 2: a faster good round on S1 masters it and pays the best (5% faster); S1 and S2 mastered with A1-A6 only placed = no lesson mastered yet */
  setDay('2026-12-04');
  const r6 = res('gcSave', A.token, SID, 'sky', round('S1', 20, 1200));
  if (!r6 || !(r6.mastered || []).includes('S1') || r6.cur !== 'S2') f('a second good day must master S1 and move him to S2 (got ' + JSON.stringify(r6 && { m: r6.mastered, cur: r6.cur, e: r6.error, w: r6.why }) + ')');
  if (!r6 || !r6.newBest || !r6.paid.some(x => x.cents === 300)) f('a round 5% faster than his best must pay $3');
  const r6b = res('gcSave', A.token, SID, 'sky', round('S1', 20, 900)); if (r6b && r6b.paid && r6b.paid.some(x => x.cents === 300)) f('the best pays once a day per level');
  setDay('2026-12-05'); res('gcSave', A.token, SID, 'sky', round('S2', 20, 1500));
  setDay('2026-12-06'); const r7 = res('gcSave', A.token, SID, 'sky', round('S2', 20, 1500));
  if (!r7 || r7.cur !== 'M1') f('S2 mastered must move him to M1 (got ' + JSON.stringify(r7 && r7.cur) + ')');
  if (r7 && (r7.masteredSkills || []).includes('MATH.OPS.L03.03')) f('placed bridges (A1-A6) must not master the lesson before the chapter test');
  /* 7. chapter tests: the Meadow Valley test (two chapters behind) can be won but pays nothing; winning it masters the placed bridges and the lesson;
        the River Gorge test (one behind) pays once a day */
  const c1 = []; ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'].forEach(id => { for (let i = 0; i < 3; i++) c1.push(ans(id, items(id)[i + 3], 1500)); });
  const b1 = res('gcSave', A.token, SID, 'sky', { id: start(), mode: 'boss', lv: 'c1', answers: c1 });
  if (!b1 || b1.bossWon !== 'c1' || b1.cents !== 0) f('the Meadow Valley test two chapters back can be won but pays nothing (got ' + JSON.stringify(b1 && { w: b1.bossWon, c: b1.cents, e: b1.error, why: b1.why }) + ')');
  if (!b1 || (b1.masteredSkills || []).includes('MATH.OPS.L03.03')) f('a chapter test is ONE strong day for placed bridges: it must not master the lesson on its own (two-day rule)');
  setDay('2026-12-08');
  const c1b = []; ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'].forEach(id => { for (let i = 0; i < 3; i++) c1b.push(ans(id, items(id)[i + 6], 1500)); });
  const b1b = res('gcSave', A.token, SID, 'sky', { id: start(), mode: 'boss', lv: 'c1', answers: c1b });
  if (!b1b || !(b1b.masteredSkills || []).includes('MATH.OPS.L03.03') || b1b.cents !== 0) f('a second strong day (the test again, another day) masters the placed bridges and MATH.OPS.L03.03, and a won test never pays again (got ' + JSON.stringify(b1b && { s: b1b.masteredSkills, c: b1b.cents }) + ')');
  setDay('2026-12-06');
  const c2 = () => { const a = []; ['S1', 'S2'].forEach(id => { for (let i = 0; i < 7; i++) a.push(ans(id, items(id)[i + 1], 1500)); }); return a; };
  const b2 = res('gcSave', A.token, SID, 'sky', { id: start(), mode: 'boss', lv: 'c2', answers: c2() }), b3 = res('gcSave', A.token, SID, 'sky', { id: start(), mode: 'boss', lv: 'c2', answers: c2() });
  if (!b2 || !(b2.cents > 0) || !b3 || b3.cents !== 0) f('a chapter test one chapter back pays once a day (got ' + JSON.stringify([b2 && b2.cents, b3 && b3.cents]) + ')');
  const b4 = res('gcSave', A.token, SID, 'sky', { id: start(), mode: 'boss', lv: 'c2', answers: [ans('M1', items('M1')[3], 1500)].concat(c2()) });
  if (!b4 || b4.bad !== 1) f('a chapter test counts only that chapter\'s facts');
  const b5 = res('gcSave', A.token, SID, 'sky', { id: start(), mode: 'boss', lv: 'c4', answers: c2() }); if (!b5 || b5.bossWon || b5.cents) f('an unfinished chapter\'s test can be neither won nor paid');

  /* 7b. playtest #1252: one slow answer does not end placement; review facts on a later day confirm a built bridge */
  const startC = () => { const r = res('gcStart', C.token, 'TESTGC03', 'sky'); tick(600000); return r && r.id; };
  setDay('2026-12-10');
  const pc = res('gcSave', C.token, 'TESTGC03', 'sky', { id: startC(), mode: 'place', answers: [ans('A1', items('A1')[3], 1500), ans('A1', items('A1')[4], 3300), ans('A1', items('A1')[5], 1600), ans('A2', items('A2')[3], 1500, true), ans('A2', items('A2')[4], 3400)] });
  if (!pc || JSON.stringify(pc.placedNow) !== '["A1"]' || pc.cur !== 'A2') f('placement: 2 right at speed out of 3 places a level even with one slow answer; 2 slow or wrong stop it (got ' + JSON.stringify(pc && { p: pc.placedNow, cur: pc.cur, e: pc.error, w: pc.why }) + ')');
  const ca = []; for (let i = 0; i < 14; i++) ca.push(ans('A2', items('A2')[i % 11], 1500));
  const c2a = res('gcSave', C.token, 'TESTGC03', 'sky', { id: startC(), mode: 'play', lv: 'A2', answers: ca });
  if (!c2a || c2a.built !== 'A2' || c2a.cur !== 'A3') f('a strong round on A2 builds it and opens A3 the same day (got ' + JSON.stringify(c2a && { b: c2a.built, cur: c2a.cur }) + ')');
  setDay('2026-12-11');
  const cb = []; for (let i = 0; i < 14; i++) cb.push(ans('A3', items('A3')[i % 11], 1500)); for (let i = 0; i < 4; i++) cb.push(ans('A2', items('A2')[i + 2], 1400));
  const c3 = res('gcSave', C.token, 'TESTGC03', 'sky', { id: startC(), mode: 'play', lv: 'A3', answers: cb });
  if (!c3 || !(c3.mastered || []).includes('A2')) f('4 review facts on a built bridge, all right at speed on a later day, master it (got ' + JSON.stringify(c3 && c3.mastered) + ')');
  setDay('2026-12-12');
  const cw = []; for (let i = 0; i < 14; i++) cw.push(ans('A4', items('A4')[i % 11], 1500, i < 4)); for (let i = 0; i < 4; i++) cw.push(ans('A3', items('A3')[i + 2], 1400));
  const c4 = res('gcSave', C.token, 'TESTGC03', 'sky', { id: startC(), mode: 'play', lv: 'A4', answers: cw });
  if (!c4 || (c4.mastered || []).includes('A3')) f('review facts count only inside a real round (90%+ right): a weak round must not master a built bridge (got ' + JSON.stringify(c4 && { m: c4.mastered, e: c4.error }) + ')');
  const bl = ev("JSON.stringify((function(){var st=gcState_('TESTGC03','sky');GC_GAMES.sky.levels.forEach(function(l){st.lv[l.id]={s:'mastered',q:[]};});st.lv.D2={s:'built',q:['2026-12-12']};gcPutState_('TESTGC03','sky',st);return gcBucketLine_('TESTGC03','sky','2026-12-12');})())");
  if (!bl || bl === 'null' || bl.indexOf('All dividing') < 0) f('a built bridge still waiting for its second day keeps the game on Independent Study (got ' + bl + ')');

  /* 8. the $25 cap: many rounds in one day never pass it */
  setDay('2026-12-07');
  for (let i = 0; i < 16; i++) res('gcSave', A.token, SID, 'sky', round('M1', 40, 1500));
  const day7 = ev("gcTodayCents_('" + SID + "','2026-12-07')"); if (day7 !== 2500) f('a day of games must stop at exactly $25.00 (got ' + day7 + ' cents)');

  /* 9. evidence rows under the skill, phase game */
  const evRows = bk.tabs.MS_Evidence ? bk.tabs.MS_Evidence.rows.filter(r => r[1] === SID && r[3] === 'game') : [];
  if (evRows.length < 100 || !evRows.some(r => r[2] === 'MATH.OPS.L03.03')) f('every answer must be an evidence row under its skill, phase game (got ' + evRows.length + ')');

  /* 10. every How to do it box and every picture of why says only true things, and the steps end on the answer */
  tipsTrue().forEach(f);

  /* The Harbour Pilot (row G-E1X): every item's answer worked out again here with whole-number arithmetic (no floating point), every answer a
     plain number the pad can type (digits, at most one minus and one point), items only from their level, and only GAME skills mastered */
  const hb = ev(`(function(){ var G = GC_GAMES.harbour; if (!G) return { missing: true }; var bad = [], odd = [], n = 0;
    G.levels.forEach(function (lv) { lv.items().forEach(function (d) { n++; var a = gcRight_(G, lv.id, d); if (a == null) { bad.push(lv.id + ' ' + JSON.stringify(d) + ' -> null'); return; }
      if (!/^-?(0|[1-9][0-9]*)(\.[0-9]*[1-9])?$/.test(a)) odd.push(lv.id + ' ' + JSON.stringify(d) + ' -> ' + a);
      bad.push.apply(bad, []); G._chk = G._chk || []; G._chk.push([lv.op, d[0], d[1], a, lv.id]); }); });
    var need = { D1: [[60, 100]], D2: [[0.3, 0]], D3: [[7, 78]], K3: [[56.4, 10], [7.46, 100], [9.09, 1000], [29.5, 1000]], K4: [[647, 10], [5396, 1000], [8560, 1000]], K5: [[0.59, 1000]], I1: [[-7, -4]], I2: [[14, -9], [-13, -8], [11, -13]] }, miss = [];
    Object.keys(need).forEach(function (id) { var L = G.levels.filter(function (l) { return l.id === id; })[0], it = L ? L.items().map(function (d) { return d.join(','); }) : []; need[id].forEach(function (d) { if (it.indexOf(d.join(',')) < 0) miss.push(id + ' ' + d.join(',')); }); });
    return { n: n, bad: bad.slice(0, 5), odd: odd.slice(0, 5), rows: G._chk, masters: G.masters, foreign: gcRight_(G, 'K1', [3, 7]), miss: miss }; })()`);
  if (hb.miss && hb.miss.length) f('The Harbour Pilot must hold every kind of its lessons\' check questions (design page section 2); missing: ' + hb.miss.join('; '));
  if (hb.missing) f('The Harbour Pilot (GC_GAMES.harbour) did not load');
  else {
    const T = 1000000n, sc = x => BigInt(Math.round(Number(x) * 1000000));   /* the item's numbers as whole millionths, in BigInt: exact for these items */
    const wrong = hb.rows.filter(([op, x, y, a]) => { const X = sc(x), Y = sc(y), A = sc(a);
      if (op === '+') return A !== X + Y; if (op === '-') return A !== X - Y;
      if (op === '×') return A * T !== X * Y;
      if (op === '÷' || op === 'f.') return A * Y !== X * T;
      if (op === 'h') return A !== X * 100n;   /* 0.3 is 30 hundredths */
      if (op === 'm') return A !== Y;   /* $7.78: 78 hundredths */
      return true; });
    if (hb.bad.length || hb.odd.length || wrong.length) f('Harbour Pilot answers: ' + hb.bad.concat(hb.odd, wrong.slice(0, 5).map(r => r[4] + ' ' + JSON.stringify([r[1], r[2]]) + ' -> ' + r[3])).join('; '));
    if (hb.foreign !== null) f('Harbour Pilot: an item not in its level must be refused');
    if (JSON.stringify(Object.keys(hb.masters).sort()) !== JSON.stringify(['MATH.NUM.L07.01', 'MATH.PV.L06.01'])) f('Harbour Pilot may master only its GAME skills (powers of ten, integers), got ' + Object.keys(hb.masters));
    if (!fails.length) oks.push('games (server): The Harbour Pilot has ' + hb.n + ' items, every answer right (checked again in whole numbers) and typeable on the pad');
  }
  if (!fails.length) oks.push('games (server): The Sky Bridges pays exactly the HoS rules, stops at $25, refuses resent, invented and too-long rounds, places without mastering, masters on two days or a chapter test, pays chapter tests once a day near his level; every tip and picture is true');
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
          if (k === 'gcPreview') { out.pv = a; const P = JSON.parse(JSON.stringify(V0)); P.levels.forEach(l => { l.state = 'open'; }); P.placed = true; P.preview = true; P.cur = P.levels[0].id; P.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return okf && okf(P); }
          if (k === 'gcStart') out.starts = (out.starts || 0) + 1;
          if (k === 'gcStart') return okf && okf({ ok: true, id: 'rtest' + Math.random().toString(36).slice(2, 10) });
          if (k === 'gcSave') { const R = a[3]; out.saves.push(R);
            if (R.mode === 'place') { setState('A1', 'placed'); V.cur = 'A2'; V.placed = true; return okf && okf({ ok: true, paid: [], cents: 0, placedNow: ['A1'], cur: 'A2', levels: V.levels, today: V.today, boss: {}, masteredSkills: [] }); }
            const right = R.answers.filter(x => x.g === String(x.d[0] + x.d[1])).length; V.today.cents += right * 10;
            return okf && okf({ ok: true, paid: [{ why: 'right answer', cents: right * 10 }], cents: right * 10, qualified: true, newBest: false, best: 1500, mastered: [], cur: 'A2', levels: V.levels, today: V.today, boss: {}, masteredSkills: [], balance: 20 });
          }
          return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      window.google.script.run = chain(null, null);
      const tap = sel => { const b = Q('#tlg ' + sel); if (!b) return false; b.click(); return true; };
      const typeAns = s => { for (const ch of String(s)) tap('[data-tlg="k"][data-k="' + ch + '"]'); tap('[data-tlg="k"][data-k="ok"]'); };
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
        for (let i = 0; i < 4; i++) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play'); const R = TLGAME.state().round; if (!R) break; await sleep(480); typeAns(R.item.lv === 'A1' ? R.item.a : (Number(R.item.a) + 1)); await sleep(R.item.lv === 'A1' ? 400 : 2400); }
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
        else { const big = (Q('#tlg #tlg-in') || {}).textContent, typed = (Q('#tlg .tlg-typed s') || {}).textContent; if (big !== String(R.item.a) || !typed) bad('a miss shows the RIGHT answer big and his answer small and crossed out (big "' + big + '", typed "' + typed + '")'); }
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
        /* 3b. the optional hooks a game may give (docs/games/CORE-API.md): mapTop on the map, hud on the play bar, endLines on the end card */
        if (innerWidth > 1000) {
          TLGAME.register({ id: 'hooktest', name: 'Hook test', answer: (lv, d) => d[0] + d[1], show: it => ({ text: it.d[0] + ' + ' + it.d[1], say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }),
            mapTop: v => ({ html: '<div id="hk-top">' + v.levels.length + '</div>', say: 'Hook say.' }), hud: Rr => '<span id="hk-hud">' + Rr.stones + '</span>', endLines: sm => ['Hook line ' + sm.stones + ' of ' + sm.need], world: {} });
          TLGAME.open('hooktest', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('hooks: the map did not open');
          else {
            if (!Q('#tlg #hk-top') || Q('#tlg #hk-top').textContent !== '20' || !/^Hook say\./.test(TLGAME.state().say)) bad('hooks: mapTop must draw at the top of the map and add its words to read-aloud');
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            if (!Q('#tlg .tlg-top #hk-hud')) bad('hooks: hud must draw on the play screen\'s top bar');
            let g2 = 0; while (TLGAME.state() && TLGAME.state().round && g2++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R2 = TLGAME.state().round; if (!R2) break; typeAns(R2.item.a); await sleep(300); }
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000)) || !/Hook line 20 of 20/.test((Q('#tlg .tlg-panel') || {}).innerText || '')) bad('hooks: endLines must add its lines to the end card');
          }
          TLGAME.close(); await sleep(100);
          /* 3b2. CHOICES and a game's own words (G-E1W, docs/games/CORE-API.md): big key tiles instead of the pad, a tap (or the key 1-4) is the
             answer, a miss names his pick and marks the right tile; the core's screens use the game's words (door, lock), never "bridge" */
          TLGAME.register({ id: 'choicetest', name: 'Choice test', input: 'choices', answer: (lv, d) => d[0] + d[1], choices: it => [String(it.a), String(Number(it.a) + 1), String(Number(it.a) + 2)],
            words: { level: 'door', Level: 'Door', levels: 'doors', unit: 'lock', units: 'locks', Units: 'Locks', item: 'word', trail: 'tower', build: 'Open', builds: 'opens', built: 'opened', crossed: 'Door open!', higher: 'The tower wakes up!', rule: 'Each right key turns a lock. 20 locks open the door.' },
            show: it => ({ html: 'Pick: <b>' + it.d[0] + '</b> and ' + it.d[1] + ' make {in}', say: 'pick', long: true, tag: 'Twin lock' }), missSay: it => 'Choice miss ' + it.a, howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
          TLGAME.open('choicetest', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('choices: the map did not open');
          else {
            const mapTxt = Q('#tlg .tlg-panel').innerText;
            if (!/^Open: /.test(Q('#tlg [data-tlg="play"]').textContent.trim()) || /bridge|stone/i.test(mapTxt) || !/20 locks open the door/.test(mapTxt)) bad('choices: the map must use the game\'s own words (got "' + mapTxt.replace(/\s+/g, ' ').slice(0, 160) + '")');
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            const tiles = document.querySelectorAll('#tlg .tlg-keys [data-tlg="c"]').length;
            if (tiles !== 3 || Q('#tlg [data-tlg="k"]')) bad('choices: the play screen shows the 3 key tiles and no number pad (got ' + tiles + ' tiles)');
            if (!Q('#tlg .tlg-q.long b') || !Q('#tlg .tlg-tag') || !/Locks 0 of 20/.test(Q('#tlg .tlg-top').innerText)) bad('choices: the card draws the game\'s html, its tag, and "Locks 0 of 20"');
            fits('#tlg .tlg-keys', 'the key tiles');
            { const kb = Q('#tlg .tlg-keys').getBoundingClientRect(), cb = Q('#tlg .tlg-card').getBoundingClientRect(); if (kb.left < cb.right - 1 && kb.top < cb.bottom - 1 && kb.bottom > cb.top + 1) bad('choices: the key tiles must not cover the question card'); }
            let Rc = TLGAME.state().round, wrongI = Rc.choices.indexOf(String(Number(Rc.item.a) + 1));
            tap('[data-tlg="c"][data-c="' + wrongI + '"]');
            if (!(await waitFor(() => Q('#tlg .tlg-typed'), 1500)) || !/^You picked/.test(Q('#tlg .tlg-typed').textContent) || !Q('#tlg .tlg-c-right') || TLGAME.state().say !== 'Choice miss ' + Rc.item.a) bad('choices: a miss says "You picked", marks the right tile and reads the game\'s missSay');
            await sleep(2400);
            let g3 = 0; while (TLGAME.state() && TLGAME.state().round && g3++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R3 = TLGAME.state().round; if (!R3) break;
              const i3 = R3.choices.indexOf(String(R3.item.a)); if (g3 % 2) document.dispatchEvent(new KeyboardEvent('keydown', { key: String(i3 + 1), bubbles: true })); else tap('[data-tlg="c"][data-c="' + i3 + '"]'); await sleep(300); }
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('choices: 20 right keys (taps and the keys 1-4) must end the round');
            else { const et = Q('#tlg .tlg-panel').innerText; if (/bridge|stone/i.test(et) || !/Door open!|Door opened/.test(et)) bad('choices: the end card uses the game\'s words (got "' + et.replace(/\s+/g, ' ').slice(0, 160) + '")'); }
          }
          TLGAME.close(); await sleep(100);
        }
        /* 3c. THE SKY BRIDGES GROWS (G-E1G): the trail map and Reb Ezra's chapter moment on the map; the River Gorge (3 in a row lifts the
           stones high and dry) and the High Falls (a gust at stone 6: 5 in a row ties the anchor ropes) react to his answers and report on the
           end card; "Next time" ends a visit */
        if (innerWidth > 1000) {
          const into = ch => { const ids = V.levels.map(l => l.id), first = V.levels.find(l => l.ch === ch); V.levels.forEach(l => { if (ids.indexOf(l.id) < ids.indexOf(first.id)) l.state = 'mastered'; }); V.cur = first.id; V.placed = true; return first; };
          const round = async (wrongAt) => { let g3 = 0, k = 0, pills = []; while (TLGAME.state() && TLGAME.state().round && g3++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play');
              const R3 = TLGAME.state().round; if (!R3) break; pills.push(([...document.querySelectorAll('#tlg .tlg-top .tlk-pill')].map(e => e.textContent).join('|'))); typeAns(wrongAt.indexOf(k++) >= 0 ? Number(R3.item.a) + 1 : R3.item.a); await sleep(wrongAt.indexOf(k - 1) >= 0 ? 2400 : 300); }
            await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000); return { pills, end: (Q('#tlg .tlg-panel') || {}).innerText || '' }; };
          try { localStorage.removeItem('tlg-sky-seen-TEST-GC9'); } catch (e) {}
          const lvR = into('c2'); TLGAME.open('sky', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('grows: the map did not open');
          else {
            if (!Q('#tlg svg.sky-trail[aria-label*="gorges built"]')) bad('grows: the trail map must show at the top of the map');
            if (!Q('#tlg .sky-moment') || !/River Gorge/.test(Q('#tlg .sky-moment').innerText) || !/Reb Ezra says/.test(TLGAME.state().say)) bad('grows: the first visit to the River Gorge shows Reb Ezra\'s chapter moment and reads it aloud');
            if (!/Keep every stone dry/.test(Q('#tlg .tlg-panel').innerText)) bad('grows: the map names the chapter\'s goal');
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            TLGAME.state().opened = Date.now() - 9 * 60000;
            const r1 = await round([4]);
            if (!r1.pills.some(p => /High and dry: 3/.test(p))) bad('grows: the River Gorge counts the stones lifted by 3 in a row (pills ' + JSON.stringify(r1.pills.slice(0, 6)) + ')');
            if (!/a perfect crossing/.test(r1.end)) bad('grows: every stone of a run of 3 or more is lifted, so one early miss and then right answers end in a perfect crossing (got "' + r1.end.replace(/\s+/g, ' ').slice(0, 200) + '")');
            if (!/Next time: /.test(r1.end)) bad('grows: after 8 minutes the end card says what comes next time');
            tap('[data-tlg="map"]'); await waitFor(() => Q('#tlg [data-tlg="play"]'));
            if (Q('#tlg .sky-moment')) bad('grows: the chapter moment shows once, not after every round');
            TLGAME.close(); await sleep(100);
          }
          into('c4'); TLGAME.open('sky', { from: 'test' });
          if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) {
            if (!/High Falls/.test((Q('#tlg .sky-moment') || {}).innerText || '')) bad('grows: reaching the High Falls shows its chapter moment');
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            const r2 = await round([]);
            if (!r2.pills.some(p => /Wind! Steady 2 of 5/.test(p))) bad('grows: the High Falls gust at stone 6 counts his run to 5 (pills ' + JSON.stringify(r2.pills.slice(5, 10)) + ')');
            if (!/Every gust anchored/.test(r2.end)) bad('grows: 20 right in a row anchors every gust (got "' + r2.end.replace(/\s+/g, ' ').slice(0, 200) + '")');
            TLGAME.close(); await sleep(100);
          } else bad('grows: the map did not open for the High Falls');
        }
        /* 3d. the My Kingdom door (row G-META, src/GameKingdomUI.html): a quiet button on the map when the Kingdom page is loaded; it opens the
           Kingdom from this game, and the map keeps one gold button */
        if (innerWidth > 1000) {
          const KD = window.TLKINGDOM, opened = []; window.TLKINGDOM = { open: o => { opened.push(o); return true; } };
          try {
            TLGAME.open('sky', { from: 'test' });
            if (!(await waitFor(() => Q('#tlg [data-tlg="kingdom"].tlk-quiet')))) bad('kingdom door: the map must offer the quiet My Kingdom button');
            else { if (golds() !== 1) bad('kingdom door: the map keeps exactly one gold button (got ' + golds() + ')'); tap('[data-tlg="kingdom"]'); if (opened.length !== 1 || opened[0].from !== 'sky') bad('kingdom door: My Kingdom opens the Kingdom from this game (got ' + JSON.stringify(opened) + ')'); }
            TLGAME.close(); await sleep(100);
          } finally { window.TLKINGDOM = KD; }
        }
        /* 3e. the staff preview (Curriculum Preview, Games, 2026-12-02 "unlock all the features ... so that I can go in there, I can play"):
           every level and chapter test open, a round plays to the end, and nothing is sent to gcStart or gcSave */
        if (innerWidth > 1000) {
          const n0 = out.saves.length, s0n = out.starts || 0;
          try {
            TLGAME.open('sky', { from: 'preview', preview: 'staff-tok', grade: 6 });
            if (!(await waitFor(() => Q('#tlg .tlg-prev')))) bad('preview: the map must say it is a staff preview (screen ' + (TLGAME.state() && TLGAME.state().screen) + ': ' + ((Q('#tlg') || {}).textContent || 'no game').slice(0, 120) + ')');
            else {
              const nl = V0.levels.length, plays = document.querySelectorAll('#tlg [data-tlg="old"]').length, tests = document.querySelectorAll('#tlg [data-tlg="boss"]').length;
              if (plays !== nl || tests !== (V0.chapters || []).length) bad('preview: every bridge and every chapter test must be open (got ' + plays + ' of ' + nl + ' bridges, ' + tests + ' tests)');
              if (golds() !== 1) bad('preview: the map keeps exactly one gold button (got ' + golds() + ')');
              if (!out.pv || out.pv[0] !== 'staff-tok' || out.pv[2] !== 6) bad('preview: the game is read with the staff token and the grade asked (got ' + JSON.stringify(out.pv) + ')');
              const last = V0.levels[V0.levels.length - 1].id; tap('[data-tlg="old"][data-lv="' + last + '"]');
              if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'play'))) bad('preview: a bridge of the last chapter must play');
              else {
                let g5 = 0; while (TLGAME.state() && TLGAME.state().round && g5++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R5 = TLGAME.state().round; if (!R5) break; typeAns(R5.item.a); await sleep(330); }
                if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('preview: the round must reach its end card');
                else if (!/Staff preview: nothing was saved/.test(Q('#tlg').textContent)) bad('preview: the end card must say nothing was saved');
              }
              if (out.saves.length !== n0 || (out.starts || 0) !== s0n) bad('preview: nothing may be sent to gcStart or gcSave (got ' + ((out.starts || 0) - s0n) + ' starts, ' + (out.saves.length - n0) + ' saves)');
            }
            TLGAME.close(); await sleep(100);
          } catch (e) { bad('preview: ' + e.message); }
        }
        /* 4. the door at the end of a math lesson, and none for a K-1 boy */
        const app = Q('#app'); const foot = document.createElement('footer'); foot.className = 'ob-foot'; app.appendChild(foot);
        A.res = { id: 'MATH.OPS.L03.03', outcome: 'mastered' }; A.view = 'result'; await sleep(900);
        if (!foot.querySelector('[data-tlgdoor="sky"].tlk-quiet')) bad('a finished math facts lesson must offer the quiet "Practice game: The Sky Bridges" button');
        foot.innerHTML = ''; A.res = { id: 'READ.FLU.L05.03', outcome: 'mastered' }; await sleep(900);
        if (foot.querySelector('[data-tlgdoor]')) bad('a lesson no game covers must not offer a practice game');
        if (TLGAME.gameFor('MATH.OPS.L04.04') !== 'sky' || TLGAME.gameFor('READ.FLU.L05.03') !== '') bad('the core names the game that practises a lesson (TLGAME.gameFor; master prompt 1.4)');
        foot.remove(); A.view = 'hub'; A.res = null;
        A.st.grade = 1; if (TLGAME.open('sky')) { bad('a Grade 1 boy must not get The Sky Bridges'); TLGAME.close(); }
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
      finally { try { TLGAME.close(); } catch (e) {} A.st = KEEP.st; A.view = KEEP.view; A.res = KEEP.res; SRV.token = KEEP.tok; window.google.script.run = KEEP.run; try { render(); } catch (e) {} }
      return out;
    }, view);
    r.bad.forEach(m => fails.push(at + m));
  }
  try { (await harbourPage(pg)).forEach(m => fails.push(m)); } catch (e) { fails.push('harbour page check crashed: ' + String(e).slice(0, 200)); }
  if (!fails.length) oks.push('games page: The Harbour Pilot plays as a Grade 6 boy (minus and point keys, an integer round with its depth-line picture, decimals, the lesson door, no Grade 1)');
  if (!fails.length) oks.push('games page: The Sky Bridges opens with its story, places him, plays a round (miss picture, How to do it, 20 stones), shows the server\'s money, the lesson door, no K-1 (1366 and 390 px); the core hooks work; choices (key tiles, keys 1-4) and a game\'s own words work; the quiet My Kingdom door; it grows: trail map, Reb Ezra\'s chapter moment once, the River Gorge and High Falls twists, Next time');
  return { fails, oks };
}

/* the page: THE HARBOUR PILOT (G-E1X) as a made-up Grade 6 boy: the pad has its minus and point keys, an integer round (miss picture, How to do
   it, 20 gates), a decimal answer typed with the point, the lesson door after a powers-of-ten lesson. Faked from the REAL server's view. */
function harbourView() {
  const store = { books: {}, props: {} }, rt = createRuntime({ store });
  return JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES.harbour; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-GH6", 6, "2026-12-03"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 };'
    + ' v.key = {}; v.levels.forEach(function (l) { v.key[l.id] = l.items.map(function (d) { return String(G.answer(l.id, d)); }); }); return JSON.stringify(v); })()', rt.ctx));
}
async function harbourPage(pg) {
  const fs = require('fs'), path = require('path'), fails = [], view = harbourView();
  /* the page's own answer for EVERY item of every level is the server's (the page marks right and wrong as he plays; a wrong op would mark right answers wrong) */
  { let reg = null; const src = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'GameHarbourUI.html'), 'utf8').replace(/^\s*<script>/, '').replace(/<\/script>\s*$/, '');
    const ctx = { window: { TLGAME: { has: () => false, register: o => { reg = o; } } }, setInterval: () => 0, document: {}, Math, Number, String, JSON };
    try { vm.runInNewContext(src, ctx); } catch (e) { fails.push('harbour: GameHarbourUI.html did not run: ' + e.message); }
    if (reg) { let n = 0; const wrong = []; view.levels.forEach(l => l.items.forEach((d, i) => { n++; const a = String(reg.answer(l, d)); if (a !== view.key[l.id][i]) wrong.push(l.id + ' ' + JSON.stringify(d) + ': page ' + a + ', server ' + view.key[l.id][i]); }));
      const give = []; view.levels.forEach(l => l.items.forEach((d, i) => { const a = view.key[l.id][i], A = Number(a) < 0 ? '−' + a.slice(1) : a, st = (reg.howTo({ lv: l.id, d: d, op: l.op, a: a }).steps || []).slice(0, -1).join(' | ');
        if (new RegExp('(=|is) ' + A.replace(/[.]/g, '\\.') + '([^0-9]|$)').test(st)) give.push(l.id + ' ' + JSON.stringify(d) + ': ' + st); }));
      if (give.length) fails.push('harbour: How to do it must never say the answer of his own item (' + give.length + ', e.g. ' + give.slice(0, 2).join('; ') + ')');
      if (wrong.length) fails.push('harbour: the page and the server must agree on every answer (' + wrong.length + ' of ' + n + ' differ, e.g. ' + wrong.slice(0, 3).join('; ') + ')'); } }
  for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await pg.setViewportSize(vp); const at = 'harbour page ' + vp.width + 'px: ';
    const r = await pg.evaluate(async (V0) => {
      const out = { bad: [], saves: [] }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
      if (!window.TLGAME || !TLGAME.has('harbour')) { bad('GameHarbourUI.html did not load (the harbour game is missing)'); return out; }
      const KEEP = { st: A.st, view: A.view, res: A.res, tok: SRV.token, run: window.google.script.run };
      const V = JSON.parse(JSON.stringify(V0)), orig = KEEP.run, ids = V.levels.map(l => l.id);
      const at = id => { V.levels.forEach(l => { l.state = ids.indexOf(l.id) < ids.indexOf(id) ? 'mastered' : l.state; }); V.cur = id; V.placed = true; };
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => {
          if (k === 'gcMine') return okf && okf(JSON.parse(JSON.stringify(V)));
          if (k === 'gcStart') return okf && okf({ ok: true, id: 'rtest' + Math.random().toString(36).slice(2, 10) });
          if (k === 'gcSave') { const R = a[3]; out.saves.push(R); const right = R.answers.filter(x => x.ok !== false).length;
            return okf && okf({ ok: true, paid: [{ why: 'right answer', cents: 200 }], cents: 200, qualified: true, newBest: false, best: 1500, mastered: [], cur: V.cur, levels: V.levels, today: V.today, boss: {}, masteredSkills: [], balance: 20, n: right }); }
          return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      window.google.script.run = chain(null, null);
      const tap = sel => { const b = Q('#tlg ' + sel); if (!b) return false; b.click(); return true; };
      const key = ch => ch === '-' ? 'neg' : ch === '.' ? 'dot' : ch;
      const typeAns = s => { for (const ch of String(s)) if (!tap('[data-tlg="k"][data-k="' + key(ch) + '"]')) bad('the pad has no key for "' + ch + '"'); tap('[data-tlg="k"][data-k="ok"]'); };
      const golds = () => document.querySelectorAll('#tlg .tlk-main').length;
      const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 4000)) { if (fn()) return true; await sleep(40); } return false; };
      const fits = (sel, what) => { const e = Q(sel); if (!e) return bad(what + ' is missing'); const b = e.getBoundingClientRect(); if (b.left < -1 || b.right > innerWidth + 1 || b.top < -1 || b.bottom > innerHeight + 1) bad(what + ' does not fit the screen'); };
      const playRound = async (wrongFirst) => { let g = 0, k = 0; while (TLGAME.state() && TLGAME.state().round && g++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play');
          const R = TLGAME.state().round; if (!R) break; const miss = wrongFirst && k++ === 0; typeAns(miss ? Number(R.item.a) + 1 : R.item.a); await sleep(miss ? 2400 : 330); }
        return waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000); };
      try {
        SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GH6', name: 'Made-up Boy' }); A.st.grade = 6; A.st.skills = {}; A.st.balance = 12; A.view = 'hub';
        /* 1. the Ice Channel: integers, with the minus key */
        at('I1');
        try { localStorage.removeItem('tlg-harbour-seen-TEST-GH6'); } catch (e) {}
        if (!TLGAME.open('harbour', { from: 'test' })) bad('TLGAME.open must open The Harbour Pilot for a Grade 6 boy');
        if (!(await waitFor(() => Q('#tlg [data-tlg="play"]') || Q('#tlg [data-tlg="go"]')))) bad('the harbour did not open');
        if (Q('#tlg [data-tlg="go"]')) { tap('[data-tlg="go"]'); await waitFor(() => Q('#tlg [data-tlg="play"]')); }
        if (!Q('#tlg canvas')) bad('the harbour world (a canvas) is missing');
        if (golds() !== 1) bad('the map has exactly one gold button (got ' + golds() + ')');
        tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play' && Q('#tlg .tlg-pad'));
        if (!Q('#tlg [data-k="neg"]') || !Q('#tlg [data-k="dot"]')) bad('the harbour pad must have the minus and point keys');
        fits('#tlg .tlg-pad', 'the number pad'); fits('#tlg .tlg-card', 'the question card');
        if (document.documentElement.scrollWidth > innerWidth + 1) bad('the game makes the page scroll sideways');
        let R = TLGAME.state().round; if (!R || R.lv !== 'I1') bad('the round must be the Ice Channel level I1 (got ' + (R && R.lv) + ')');
        tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps'));
        const stp = [...document.querySelectorAll('#tlg .tlg-steps li')].map(e => e.textContent); if (stp.length < 2 || !Q('#tlg .tlg-ex') || (/^I/.test(R.item.lv) && !/depth line/.test(stp.join(' ')))) bad('How to do it for integers: steps on the depth line and a worked example (got ' + JSON.stringify(stp) + ')');
        tap('[data-tlg="unhow"]'); await waitFor(() => TLGAME.state().screen === 'play' && Q('#tlg .tlg-pad'));
        R = TLGAME.state().round; typeAns(Number(R.item.a) + 1);
        if (!(await waitFor(() => Q('#tlg .tlg-why svg'), 1500))) bad('a miss must show the picture of why (the depth line)');
        await sleep(2400);
        if (!(await playRound(false))) bad('20 right integers (some typed with the minus key) must end the round');
        const ps = out.saves.find(x => x.mode === 'play'); if (!ps || !ps.answers.some(x => /^-/.test(x.g))) bad('a negative answer must reach the server with its minus sign');
        if (golds() !== 1) bad('the end card has exactly one gold button (got ' + golds() + ')');
        TLGAME.close(); await sleep(100);
        /* 2. the Crane Docks, decimals: answers typed with the point key */
        if (innerWidth > 1000) {
          at('K4'); out.saves.length = 0; TLGAME.open('harbour', { from: 'test' }); await waitFor(() => Q('#tlg [data-tlg="play"]'));
          tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
          R = TLGAME.state().round; if (R && /^K/.test(R.item.lv)) { typeAns(Number(R.item.a) + 1); if (!(await waitFor(() => Q('#tlg .tlg-why svg'), 1500))) bad('a decimal miss must show the place-value picture'); await sleep(2400); }
          if (!(await playRound(false))) bad('20 decimals typed with the point key must end the round');
          const pk = out.saves.find(x => x.mode === 'play'); if (!pk || !pk.answers.some(x => /\./.test(x.g))) bad('a decimal answer must reach the server with its point');
          TLGAME.close(); await sleep(100);
        }
        /* the page's answer to the items he met is the server's */
        out.saves.forEach(sv => sv.answers.forEach(x => { const l = V0.levels.find(q => q.id === x.lv); const k = l ? l.items.findIndex(d => JSON.stringify(d) === JSON.stringify(x.d)) : -1; if (k >= 0 && x.g === V0.key[x.lv][k] && x.ok === false) bad('a right answer was marked wrong on the page: ' + x.lv + ' ' + JSON.stringify(x.d)); }));
        /* 3. the door after a powers-of-ten lesson; none for a Grade 1 boy */
        const app = Q('#app'); const foot = document.createElement('footer'); foot.className = 'ob-foot'; app.appendChild(foot);
        A.res = { id: 'MATH.PV.L06.01', outcome: 'mastered' }; A.view = 'result'; await sleep(900);
        if (!foot.querySelector('[data-tlgdoor="harbour"].tlk-quiet')) bad('a finished powers-of-ten lesson must offer the quiet "Practice game: The Harbour Pilot" button');
        foot.remove(); A.view = 'hub'; A.res = null;
        A.st.grade = 1; if (TLGAME.open('harbour')) { bad('a Grade 1 boy must not get The Harbour Pilot'); TLGAME.close(); }
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
      finally { try { TLGAME.close(); } catch (e) {} A.st = KEEP.st; A.view = KEEP.view; A.res = KEEP.res; SRV.token = KEEP.tok; window.google.script.run = KEEP.run; try { render(); } catch (e) {} }
      return out;
    }, view);
    r.bad.forEach(m => fails.push(at + m));
  }
  return fails;
}

module.exports = { server, page, harbourPage };
