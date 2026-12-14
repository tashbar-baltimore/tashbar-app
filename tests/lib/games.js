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
  { /* THE GAME SOUNDS (docs/games/ART-KIT.md): every sound the core names is in the art library (.ogg and .mp3) with a catalog row */
    const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', '..'), core = fs.readFileSync(path.join(root, 'src', 'GameCoreUI.html'), 'utf8');
    const m = /var GS_IDS = \[([^\]]+)\]/.exec(core), ids = m ? (m[1].match(/'([a-z0-9-]+)'/g) || []).map(x => x.slice(1, -1)) : [], cat = fs.readFileSync(path.join(root, 'art', 'CATALOG.md'), 'utf8');
    if (ids.length < 20) f('the game core must list the kit sounds in GS_IDS (found ' + ids.length + ')');
    ids.forEach(id => { ['ogg', 'mp3'].forEach(x => { if (!fs.existsSync(path.join(root, 'art', 'sounds', id + '.' + x))) f('sound ' + id + '.' + x + ' is named by the game core but missing from art/sounds'); }); if (cat.indexOf(id) < 0) f('sound ' + id + ' has no catalog row'); });
    if (ids.length >= 20) oks.push('games: the core\'s ' + ids.length + ' kit sounds are all in the art library');
  }
  { /* C-FLOW: the game is the lesson's second half, so the lesson player's "hide everything but the lesson" rule must leave the game overlay (#tlg) showing */
    const ob = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'src', 'OneBite.html'), 'utf8'), m = /body\.ob-on > ([^{]+)\{[^}]*display:\s*none/.exec(ob);
    if (m && !/:not\(\[id="tlg"\]\)/.test(m[1])) f('C-FLOW: OneBite.html hides every page part but the lesson (body.ob-on > ...) and that hides the game that opens after Show me; add :not([id="tlg"]) (an attribute: #tlg would outrank the shows allowed on the Done screen)');
  }
  { /* the finale stays in view (G-E1X review 26 #2): after a world's finale the save shows as a small pill in the top bar, never a panel over the middle of the world */
    const core = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'src', 'GameCoreUI.html'), 'utf8'), i = core.indexOf('function endRound()'), seg = i < 0 ? '' : core.slice(i, core.indexOf('var payload', i)), fin = seg.slice(seg.indexOf('after(function () {'));
    if (!seg || fin.length === seg.length) f('the game core has no endRound finale branch to check');
    else if (/tlg-panel/.test(fin)) f('after a finale the core paints a "Saving" panel over the world; show the save as a small top-bar pill instead');
    else oks.push('games: after a finale the save is a top-bar pill, the world\'s moment stays in view'); }
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTGC01', 'Made-up Boy A', '7511', 'grade 4'], ['TESTGC02', 'Made-up Boy B', '7512', 'grade 1'], ['TESTGC03', 'Made-up Boy C', '7513', 'grade 5'], ['TESTGC04', 'Made-up Boy D', '7514', 'grade 3']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'gcsalt' + i; row[6] = H('gcsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_gc-staff', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'GCT',name:'Made-up Rebbe',role:'head'}}), 600)", rt.ctx);
  const A = res('msSignInFast', '7511'), B = res('msSignInFast', '7512'), C = res('msSignInFast', '7513'), D = res('msSignInFast', '7514');
  if (!A || !A.token || !B || !B.token) return { fails: fails.concat('games (server): the made-up boys could not sign in'), oks };
  const SID = 'TESTGC01', setDay = d => vm.runInContext('gcDay_ = function () { return ' + JSON.stringify(d) + '; }', rt.ctx);
  const gcCents = () => ev("moneyRowsFor_('" + SID + "')").filter(r => /^gc:/.test(r.key)).reduce((a, r) => a + r.cents, 0);
  setDay('2026-12-03');

  /* 0. the rules are the HoS's */
  const rules = ev('[MONEY.RULES.gameRight.cents, MONEY.RULES.gameStreak.cents, MONEY.RULES.gameBest.cents, GC.CAP_CENTS, GC.FAST_MS]');
  if (JSON.stringify(rules) !== JSON.stringify([10, 100, 300, 2500, 400])) f('the game money must be 10c / $1 per 10 in a row / $3 best / $25 a day / 0.4 s (HoS 2026-12-02), got ' + JSON.stringify(rules));

  /* 1. every item has one right answer, and only items of a level are accepted */
  /* the page's skills (GameSkyUI.html register({skills}), used to keep these skills out of plain review) are exactly the server's masters keys plus practices */
  { const ui = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'src', 'GameSkyUI.html'), 'utf8'), m = /skills: \[([^\]]*)\]/.exec(ui), page = m ? (m[1].match(/'[^']+'/g) || []).map(x => x.slice(1, -1)).sort() : [];
    const srv = ev('Object.keys(GC_GAMES.sky.masters).concat(GC_GAMES.sky.practices || [])').sort();
    if (JSON.stringify(page) !== JSON.stringify(srv)) fails.push('games: The Sky Bridges page skills ' + JSON.stringify(page) + ' must be exactly its server masters keys plus practices ' + JSON.stringify(srv)); }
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
  /* 2a. FROM A LESSON (row C-FLOW): passing a lesson opens its rung's level for a boy who has none to play yet: the levels before it
     become placed (never mastered, never paid), he counts as placed (no story, no trail), and he lands on that rung */
  { const sk = ev("(function(){ var L = GC_GAMES.sky.levels; for (var i = 1; i < L.length; i++) if (L[i].skill !== L[0].skill) return [L[i].skill, L[i].id, i]; return null; })()");
    const d0 = res('gcMine', D.token, 'TESTGC04', 'sky'), fl = sk && res('gcFromLesson', D.token, 'TESTGC04', 'sky', sk[0]);
    if (!d0 || d0.placed) f('C-FLOW: the made-up Grade 3 boy starts unplaced');
    else if (!fl || !fl.ok || !fl.placed || fl.cur !== sk[1]) f('C-FLOW: passing the lesson for ' + (sk && sk[0]) + ' must open its first level ' + (sk && sk[1]) + ' (got ' + JSON.stringify(fl && { ok: fl.ok, placed: fl.placed, cur: fl.cur }) + ')');
    else {
      const before = fl.levels.slice(0, sk[2]);
      if (!before.every(l => l.state === 'placed')) f('C-FLOW: the levels before the rung become placed (got ' + before.map(l => l.id + ':' + l.state).join(' ') + ')');
      if ((fl.masteredSkills || []).length) f('C-FLOW: opening a rung from a lesson never masters a lesson');
      if (ev("moneyRowsFor_('TESTGC04')").some(r => /^gc:/.test(r.key))) f('C-FLOW: opening a rung from a lesson never pays');
      const again = res('gcFromLesson', D.token, 'TESTGC04', 'sky', 'READ.FLU.L05.03');
      if (!again || again.cur !== sk[1]) f('C-FLOW: a lesson no level teaches changes nothing (got cur ' + (again && again.cur) + ')');
    }
    const k1f = res('gcFromLesson', B.token, 'TESTGC02', 'sky', sk && sk[0]); if (!k1f || k1f.ok !== false) f('C-FLOW: a K-1 boy is refused (his own games path)');
    let other = null; try { other = res('gcFromLesson', D.token, 'TESTGC01', 'sky', sk && sk[0]); } catch (e) { other = 'refused'; }
    if (other !== 'refused' && other && other.ok) f('C-FLOW: a boy may only open his own levels'); }
  /* 2b. the staff preview (Curriculum Preview, Games): every level open, staff only, nothing saved */
  const pv = res('gcPreview', 'gc-staff', 'sky', 7), pk = res('gcPreview', A.token, 'sky', 5);
  if (!pv || !pv.ok || !pv.preview || !pv.placed || pv.levels.some(l => l.state !== 'open') || pv.cents || (pv.today && pv.today.cents) || pv.target !== ev('gcTarget_(GC_GAMES.sky, 7)')) f('the staff preview opens every level for the grade asked (got ' + JSON.stringify(pv && { ok: pv.ok, e: pv.error, s: (pv.levels || []).map(l => l.state).slice(0, 3), t: pv.target }) + ')');
  if (!pk || !pk.error) f('the staff preview is for staff only: a boy is refused');
  /* 2c. the games on the skill ladder (master prompt 1.5): staff only, every level on the rung of its skill, in order */
  const gl = res('gcLadder', 'gc-staff'), glk = res('gcLadder', A.token);
  if (!gl || !gl['MATH.OPS.L04.05'] || gl['MATH.OPS.L04.05'][0].g !== 'sky' || !gl['MATH.OPS.L04.05'][0].m || gl['MATH.OPS.L04.05'][0].lv.join('|') !== 'Times 3|Times 4|Times 6'
    || !gl['MATH.OPS.L04.02'] || gl['MATH.OPS.L04.02'][0].m || (gl['MATH.OPS.L03.03'] || [{ lv: [] }])[0].lv.length !== 8) f('the ladder lists each game level on its rung, masters marked, division practice only (got ' + JSON.stringify(gl).slice(0, 300) + ')');
  if (!glk || !glk.error) f('the games ladder is for staff only: a boy is refused');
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
  /* the game is the review: every bridge mastered, he comes back for one round when he played none in 7 days, and not before */
  const rv = (d) => ev("JSON.stringify(gcBucketLine_('TESTGC04','sky','" + d + "'))");
  ev("(function(){var st=gcState_('TESTGC04','sky');GC_GAMES.sky.levels.forEach(function(l){st.lv[l.id]={s:'mastered',q:[]};});st.days={'2026-12-12':{r:1,f:1}};gcPutState_('TESTGC04','sky',st);return 1;})()");
  if (rv('2026-12-12').indexOf('short review round') < 0 || rv('2026-12-12').indexOf('"done":true') < 0) f('the day he played, the review line shows done (got ' + rv('2026-12-12') + ')');
  if (rv('2026-12-15') !== 'null') f('every bridge mastered and a round 3 days ago: no game line yet (got ' + rv('2026-12-15') + ')');
  const r19 = rv('2026-12-19'); if (r19.indexOf('short review round') < 0 || r19.indexOf('"done":false') < 0 || r19.indexOf('"review":true') < 0) f('every bridge mastered and no round in 7 days: the game comes back on his list for one review round (got ' + r19 + ')');

  /* 8. the $25 cap: many rounds in one day never pass it */
  setDay('2026-12-07');
  for (let i = 0; i < 16; i++) res('gcSave', A.token, SID, 'sky', round('M1', 40, 1500));
  const day7 = ev("gcTodayCents_('" + SID + "','2026-12-07')"); if (day7 !== 2500) f('a day of games must stop at exactly $25.00 (got ' + day7 + ' cents)');

  /* 9. evidence rows under the skill, phase game */
  const evRows = bk.tabs.MS_Evidence ? bk.tabs.MS_Evidence.rows.filter(r => r[1] === SID && r[3] === 'game') : [];
  if (evRows.length < 100 || !evRows.some(r => r[2] === 'MATH.OPS.L03.03')) f('every answer must be an evidence row under its skill, phase game (got ' + evRows.length + ')');

  /* 9b. skillOf (G-E3): a game's skillOf(levelId, item) decides the evidence skill; without it (The Sky Bridges above) the level's skill */
  vm.runInContext('GC_GAMES.sotest = { name: "SkillOf test", levels: [{ id: "Q1", ch: "c1", skill: "TEST.LEVEL.L01.01", items: function () { var o = []; for (var i = 1; i <= 20; i++) o.push([i, i % 2]); return o; } }], chapters: [{ id: "c1", name: "C" }], answer: function (lv, d) { return d[1]; }, target: function () { return 3000; }, masters: {}, skillOf: function (lv, d) { return d[1] ? "TEST.ODD.L01.01" : null; } };', rt.ctx);
  { const so = []; for (let i = 1; i <= 12; i++) so.push({ lv: 'Q1', d: [i, i % 2], g: String(i % 2), ms: 1500 });
    const sid0 = res('gcStart', A.token, SID, 'sotest'); tick(600000); res('gcSave', A.token, SID, 'sotest', { id: sid0 && sid0.id, mode: 'play', lv: 'Q1', answers: so });
    const sr = (bk.tabs.MS_Evidence ? bk.tabs.MS_Evidence.rows : []).filter(r => r[1] === SID && r[3] === 'game' && /^sotest /.test(r[4]));
    if (sr.length !== 12 || sr.filter(r => r[2] === 'TEST.ODD.L01.01').length !== 6 || sr.filter(r => r[2] === 'TEST.LEVEL.L01.01').length !== 6) f('skillOf decides the evidence skill, and nothing from it falls back to the level\'s skill (got ' + JSON.stringify(sr.map(r => r[2])) + ')'); }
  vm.runInContext('delete GC_GAMES.sotest;', rt.ctx);

  /* 9c. a goal per level: target(grade, levelId) lets a level played by moving tiles or a line have a longer goal than a typed one */
  vm.runInContext('GC_GAMES.lttest = { name: "Level goal test", levels: [1, 2].map(function (k) { return { id: "Q" + k, ch: "c1", skill: "TEST.LEVEL.L01.01", items: function () { var o = []; for (var i = 1; i <= 20; i++) o.push([i]); return o; } }; }), chapters: [{ id: "c1", name: "C" }], answer: function (lv, d) { return d[0]; }, target: function (g, lv) { return lv === "Q2" ? 7000 : 3000; }, masters: {} };', rt.ctx);
  { const lt = lv => { const a = []; for (let i = 1; i <= 12; i++) a.push({ lv, d: [i], g: String(i), ms: 5000 }); const s0 = res('gcStart', A.token, SID, 'lttest'); tick(600000); return res('gcSave', A.token, SID, 'lttest', { id: s0 && s0.id, mode: 'play', lv, answers: a }); };
    const q1 = lt('Q1'), q2 = lt('Q2'), mv = res('gcMine', A.token, SID, 'lttest'), tq = mv && mv.levels ? mv.levels.map(l => l.target) : [];
    if (!q1 || q1.qualified || !q2 || !q2.qualified || (q2.note || {}).target !== 7000) f('a level goal from target(grade, levelId): 5 s answers are too slow for a 3 s level and strong on a 7 s level (got ' + JSON.stringify([q1 && q1.qualified, q2 && q2.qualified, q2 && q2.note]) + ')');
    if (tq.join(',') !== '3000,7000' || !mv || mv.target !== 3000) f('the game view gives each level its goal and keeps the game goal for chapter tests (got ' + JSON.stringify([tq, mv && mv.target]) + ')'); }
  vm.runInContext('delete GC_GAMES.lttest;', rt.ctx);

  /* 10. every How to do it box and every picture of why says only true things, and the steps end on the answer */
  tipsTrue().forEach(f);

  /* The Harbour Pilot (row G-E1X): every item's answer worked out again here with whole-number arithmetic (no floating point), every answer a
     plain number the pad can type (digits, at most one minus and one point), items only from their level, and only GAME skills mastered */
  const hb = ev(`(function(){ var G = GC_GAMES.harbour; if (!G) return { missing: true }; var bad = [], odd = [], n = 0;
    G.levels.forEach(function (lv) { lv.items().forEach(function (d) { n++; var a = gcRight_(G, lv.id, d); if (a == null) { bad.push(lv.id + ' ' + JSON.stringify(d) + ' -> null'); return; }
      if (!/^-?(0|[1-9][0-9]*)(\.[0-9]*[1-9])?$/.test(a)) odd.push(lv.id + ' ' + JSON.stringify(d) + ' -> ' + a);
      bad.push.apply(bad, []); G._chk = G._chk || []; G._chk.push([lv.op, d[0], d[1], a, lv.id]); }); });
    var need = { D1: [[60, 100]], D2: [[0.3, 0]], D3: [[7, 78], [7, 178], [12, 0], [12, 100]], K3: [[56.4, 10], [7.46, 100], [9.09, 1000], [29.5, 1000]], K4: [[647, 10], [5396, 1000], [8560, 1000]], K5: [[0.59, 1000]], I1: [[-7, -4]], I2: [[14, -9], [-13, -8], [11, -13]] }, miss = [];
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
      if (op === 'm') return Y >= 100n * 1000000n ? A !== Y - 100n * 1000000n : A * 100n !== X * 100n + Y;   /* 7 bills, 7 dimes and 8 pennies: $7.78; [7, 178]: $7.78 is 7 dollars and 78 hundredths */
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
  const hookErr = [], onCon = m => { if (m.type() === 'error' && /TLGAME hook/.test(m.text())) hookErr.push(m.text().slice(0, 160)); }; pg.on('console', onCon);   /* review 29 (G-E1X): a game hook that throws is caught by the core and only logged, so the page check counts the log */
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
        /* placement counts a right answer only at speed, so on a slow test machine it may ask more than 4: answer until it ends (at most 12), each item only once it is really open */
        let placeN = 0;
        for (let i = 0; i < 12; i++) { if (!(await waitFor(() => TLGAME.state().screen !== 'play' || (TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().round.item), 15000))) break; const R = TLGAME.state().round; if (TLGAME.state().screen !== 'play' || !R || R.mode !== 'place') break; await sleep(480); typeAns(R.item.lv === 'A1' ? R.item.a : (Number(R.item.a) + 1)); placeN++; await waitFor(() => TLGAME.state().screen !== 'play' || !TLGAME.state().round || TLGAME.state().round.answers.length >= placeN, 15000); await sleep(R.item.lv === 'A1' ? 400 : 2400); }
        if (!(await waitFor(() => Q('#tlg [data-tlg="play"]'), 20000))) bad('after placement the trail map with its Build button must show');
        if (TLGAME.sounds().want !== 'game-music-kingdom') bad('sounds: the map plays the Kingdom music (docs/games/ART-KIT.md; got "' + TLGAME.sounds().want + '")');
        const pl = out.saves.find(x => x.mode === 'place'); if (!pl || placeN < 4 || pl.answers.length !== placeN) bad('placement must save every answer he gave, at least 4 (gave ' + placeN + ', saved ' + JSON.stringify(pl && pl.answers.length) + ')');
        if (!/Doubles/.test((Q('#tlg [data-tlg="play"]') || {}).textContent || '')) bad('the map must offer the next bridge, Doubles');
        if (golds() !== 1) bad('the trail map has exactly one gold button (got ' + golds() + ')');
        /* 3. a round: one miss (picture of why), How to do it, then 20 stones */
        tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
        fits('#tlg .tlg-pad', 'the number pad'); fits('#tlg .tlg-card', 'the question card');
        if (golds() !== 1) bad('the play screen has exactly one gold button, Check (got ' + golds() + ')');
        { const so = TLGAME.sounds(); if (so.want !== 'game-music-play' || so.jingle !== 'game-jingle-start') bad('sounds: a round plays the round music and the start jingle (got ' + JSON.stringify(so) + ')'); }
        if (document.documentElement.scrollWidth > innerWidth + 1) bad('the game makes the page scroll sideways');
        tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps'));
        const steps = document.querySelectorAll('#tlg .tlg-steps li').length; if (steps < 2 || !Q('#tlg .tlg-ex')) bad('How to do it must give 2-3 steps and a worked example (got ' + steps + ' steps)');
        tap('[data-tlg="unhow"]'); await waitFor(() => TLGAME.state().screen === 'play' && Q('#tlg .tlg-pad'));
        tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps')); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'play' && Q('#tlg .tlg-pad'), 1500))) bad('Escape in How to do it must go back to his question, not close the game');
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
        if (TLGAME.sounds().want || TLGAME.sounds().music) bad('sounds: closing the game stops its music (got ' + JSON.stringify(TLGAME.sounds()) + ')');
        /* 3b. the optional hooks a game may give (docs/games/CORE-API.md): mapTop on the map, hud on the play bar, endLines on the end card, the world's finale before it */
        if (innerWidth > 1000) {
          TLGAME.register({ id: 'hooktest', name: 'Hook test', answer: (lv, d) => d[0] + d[1], show: it => ({ text: it.d[0] + ' + ' + it.d[1], say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }),
            mapTop: v => ({ html: '<div id="hk-top">' + v.levels.length + '</div>', say: 'Hook say.' }), hud: Rr => '<span id="hk-hud">' + Rr.stones + '</span>', endLines: sm => ['Hook line ' + sm.stones + ' of ' + sm.need], world: { finale: o => { window.__fin = { at: Date.now(), o: o }; setTimeout(() => { window.__finBar = (Q('#tlg .tlg-top .tlk-prog') || {}).textContent || ''; window.__finTop = ((Q('#tlg .tlg-top .tlk-now') || {}).textContent || ''); const cd = Q('#tlg #tlg-card'); window.__finCard = cd ? getComputedStyle(cd).opacity : 'none'; }, 400); return 900; } } });
          TLGAME.open('hooktest', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('hooks: the map did not open');
          else {
            if (!Q('#tlg #hk-top') || Q('#tlg #hk-top').textContent !== '20' || !/^Hook say\./.test(TLGAME.state().say)) bad('hooks: mapTop must draw at the top of the map and add its words to read-aloud');
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            if (!Q('#tlg .tlg-top #hk-hud')) bad('hooks: hud must draw on the play screen\'s top bar');
            let g2 = 0; while (TLGAME.state() && TLGAME.state().round && g2++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R2 = TLGAME.state().round; if (!R2) break; typeAns(R2.item.a); await sleep(300); }
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000)) || !/Hook line 20 of 20/.test((Q('#tlg .tlg-panel') || {}).innerText || '')) bad('hooks: endLines must add its lines to the end card');
            const fin = window.__fin, endAt = Date.now(); window.__fin = null;   /* finale: the world's big moment shows before the end card */
            if (!fin || !fin.o || fin.o.stones !== 20 || fin.o.need !== 20) bad('hooks: finale must be called once the goal is reached, with { stones, need } (got ' + JSON.stringify(fin && fin.o) + ')');
            else if (/ in a row$/i.test(window.__finTop)) bad('hooks: during the finale the title pill must keep its title (got "' + window.__finTop + '")');
            else if (window.__finCard !== '0' && window.__finCard !== 'none') bad('hooks: during the finale the question card must step aside (opacity ' + window.__finCard + ')');
            else if (!/20 of 20/.test(window.__finBar || '')) bad('hooks: during the finale the top bar must show the goal reached (got "' + window.__finBar + '")');
            else if (endAt - fin.at < 800) bad('hooks: the end card must wait for the world\'s finale (900 ms asked, came after ' + (endAt - fin.at) + ' ms)');
          }
          TLGAME.close(); await sleep(100);
          /* 3b1. reviewOk (G-E3): a game decides which earlier levels mix in as review and as the easier items after two misses */
          { const keep = JSON.stringify({ lv: V.levels, cur: V.cur, placed: V.placed });
            V.levels.forEach((l, i) => { l.state = i < 5 ? 'mastered' : 'new'; }); V.cur = 'A6'; V.placed = true;
            TLGAME.register({ id: 'reviewtest', name: 'Review test', answer: (lv, d) => d[0] + d[1], reviewOk: (cur, o) => cur.id === 'A6' && o.id === 'A4', show: it => ({ text: it.d[0] + ' + ' + it.d[1], say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
            TLGAME.open('reviewtest', { from: 'test' }); const lvs = [];
            if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('reviewOk: the map did not open');
            else { tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
              let g4 = 0; while (TLGAME.state() && TLGAME.state().round && g4++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R4 = TLGAME.state().round; if (!R4) break;
                lvs.push(R4.item.lv); typeAns(g4 <= 2 ? '99' : R4.item.a); await sleep(g4 <= 2 ? 2300 : 300); } }
            if (lvs.some(x => x !== 'A6' && x !== 'A4') || lvs.indexOf('A4') < 0) bad('reviewOk: only the levels it allows mix in, and the easy items after two misses come from them (got ' + lvs.join(',') + ')');
            TLGAME.close(); await sleep(100);
            /* levelFor (G-E1X): a game names the earlier level of the next item (every third gate); a level he has not finished is ignored */
            TLGAME.register({ id: 'levelfortest', name: 'Level test', answer: (lv, d) => d[0] + d[1], levelFor: (cur, st) => st === 0 ? 'A9' : st % 3 === 2 ? 'A4' : null, show: it => ({ text: it.d[0] + ' + ' + it.d[1], say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
            TLGAME.open('levelfortest', { from: 'test' }); const lf = [], lfp = [];
            if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
              for (let g7 = 0; g7 < 9; g7++) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R7 = TLGAME.state().round; if (!R7) break; lf.push([R7.stones || 0, R7.item.lv]); await sleep(60); { const pl = Q('#tlg .tlg-tbl'), nm = ((TLGAME.state().view.levels || []).find(l => l.id === R7.item.lv) || {}).name; if (pl && nm && pl.textContent.trim() !== nm) lfp.push(R7.item.lv + ':' + pl.textContent.trim()); } typeAns(R7.item.a); await sleep(300); } }
            if (lf.length < 9 || lf.some(([st, lv]) => (st % 3 === 2 && lv !== 'A4') || lv === 'A9')) bad('levelFor: the level the game names comes next when he has finished it, never one he has not (got ' + lf.map(x => x.join(':')).join(' ') + ')');
            if (lfp.length) bad('skill pill: names the skill of the question on screen, not the round\'s (review 15, G-E1X; got ' + lfp.join(' ') + ')');
            TLGAME.close(); await sleep(100);
            /* pad rows (review 14, G-E1X): the point and the minus sit on the 0 row and Check fills the last row; no key is ever alone on a row */
            for (const pdx of [{ dot: true }, { neg: true, dot: true }]) {
              TLGAME.register({ id: 'padrowtest', name: 'Pad test', answer: (lv, d) => d[0] + d[1], pad: pdx, show: it => ({ text: it.d[0] + ' + ' + it.d[1], say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
              TLGAME.open('padrowtest', { from: 'test' });
              if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play' && Q('#tlg .tlg-pad'));
                const pr = Q('#tlg .tlg-pad').getBoundingClientRect(), bs = [...document.querySelectorAll('#tlg .tlg-pad [data-tlg="k"]')].map(b => ({ k: b.getAttribute('data-k'), r: b.getBoundingClientRect() })), rows = {};
                bs.forEach(b => { const y = Math.round(b.r.top / 8); (rows[y] = rows[y] || []).push(b); });
                const lone = Object.values(rows).filter(r => r.length === 1 && r[0].r.width < pr.width * 0.55), dot = bs.find(b => b.k === 'dot'), zero = bs.find(b => b.k === '0'), ok = bs.find(b => b.k === 'ok');
                if (lone.length) bad('pad ' + JSON.stringify(pdx) + ': a key sits alone on its row (' + lone.map(r => r[0].k).join(',') + ')');
                if (!dot || !zero || Math.abs(dot.r.top - zero.r.top) > 4) bad('pad ' + JSON.stringify(pdx) + ': the point key sits on the 0 row');
                if (!ok || ok.r.width < (pdx.neg ? 0.6 : 0.85) * (pr.width - 30)) bad('pad ' + JSON.stringify(pdx) + ': Check fills its own row (' + (ok ? Math.round(ok.r.width) : 0) + ' of ' + Math.round(pr.width) + ' px)'); }
              TLGAME.close(); await sleep(100); }
            /* the miss line (review 14, G-E1X): a long why wraps inside the card, the card does not widen, and "You typed" has room under the blank */
            TLGAME.register({ id: 'whytest', name: 'Why test', answer: (lv, d) => d[0] + d[1], show: it => ({ text: it.d[0] + ' + ' + it.d[1], say: '' }), why: it => 'Start at ' + it.d[0] + ' and count on ' + it.d[1] + ' more, one at a time, on the number line. So the answer is ' + it.a + ', not what you typed.', howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
            TLGAME.open('whytest', { from: 'test' });
            if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && Q('#tlg-card'));
              const w0 = Q('#tlg-card').getBoundingClientRect().width; typeAns('999'); await waitFor(() => Q('#tlg .tlg-why') && Q('#tlg .tlg-typed')); await sleep(400);
              const cw = Q('#tlg-card').getBoundingClientRect(), wy = Q('#tlg .tlg-why').getBoundingClientRect(), ty = Q('#tlg .tlg-typed').getBoundingClientRect(), bi = Q('#tlg-in').getBoundingClientRect();
              if (cw.width > w0 + 4 || wy.right > cw.right + 1 || wy.left < cw.left - 1) bad('miss line: a long why wraps inside the card and never widens it (card ' + Math.round(w0) + ' -> ' + Math.round(cw.width) + ' px)');
              if (ty.top < bi.bottom + 6) bad('miss line: "You typed" has room under the blank (' + Math.round(ty.top - bi.bottom) + ' px)');
              const tf = parseFloat(getComputedStyle(Q('#tlg .tlg-typed')).fontSize), fc = getComputedStyle(Q('#tlg-in')).color;   /* review 16 #12 (G-E1X): a miss never looks like a right answer: his answer is big enough to read, the right one in plain ink (green read as "you got it") */
              if (tf < 20) bad('miss line: "You typed" is big enough to read at a glance, 20 px or more (got ' + tf + ' px)');
              if (fc === 'rgb(31, 138, 76)') bad('miss line: the right answer is in plain ink, not the green of a right answer'); }
            TLGAME.close(); await sleep(100);
            /* the miss card (review 15, G-E1X): the card keeps one width from a short question to a usual one, and the worked answer (the why's last line) is big, bold and dark */
            TLGAME.register({ id: 'cardtest', name: 'Card test', answer: (lv, d) => d[0] + d[1], show: it => ({ text: it.d[0] + ' + ' + it.d[1], say: '' }), why: it => '<div>Count on from ' + it.d[0] + '.</div><div>So ' + it.d[0] + ' + ' + it.d[1] + ' = ' + it.a + '.</div>', howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
            TLGAME.open('cardtest', { from: 'test' });
            if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && Q('#tlg-card') && Q('#tlg .tlg-q'));
              const cq = Q('#tlg .tlg-q'), ws = [];
              for (const tx of ['1 + 2', '2.75 × 1,000 =']) { cq.textContent = tx; await sleep(40); ws.push(Math.round(Q('#tlg-card').getBoundingClientRect().width)); }
              if (Math.abs(ws[0] - ws[1]) > 2) bad('miss card: the card keeps one width from a short question to a usual one (' + ws.join(' -> ') + ' px)');
              typeAns('999'); await waitFor(() => Q('#tlg .tlg-why > div:last-child')); await sleep(300);
              const lw = Q('#tlg .tlg-why > div:last-child'), cs = getComputedStyle(lw), rgb = (cs.color.match(/[\d.]+/g) || [255, 255, 255]).map(Number), lum = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
              if (parseFloat(cs.fontSize) < 19 || Number(cs.fontWeight) < 700 || lum > 0.25) bad('miss card: the worked answer is big, bold and dark (' + cs.fontSize + ', weight ' + cs.fontWeight + ', ' + cs.color + ')'); }
            TLGAME.close(); await sleep(100);
            /* the blank keeps its words (review 14, G-E1X): in a long question that wraps, the blank never starts or ends a line alone; the word before and the word after stay on its line */
            TLGAME.register({ id: 'gluetest', name: 'Glue test', answer: (lv, d) => d[0] + d[1], show: it => ({ html: 'Twelve dollars plus fifty nine cents is twelve dollars and {in} hundredths of a dollar', say: '', long: true }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
            TLGAME.open('gluetest', { from: 'test' });
            if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play' && Q('#tlg-in'));
              const gq = Q('#tlg .tlg-q'), gl = [];
              for (const wd of [200, 240, 280, 320, 360]) { gq.style.width = wd + 'px'; gq.style.maxWidth = wd + 'px'; await sleep(30);
                const bi = Q('#tlg-in').getBoundingClientRect(), wr = w => { const tw = document.createTreeWalker(gq, NodeFilter.SHOW_TEXT); let nd; while ((nd = tw.nextNode())) { const ix = nd.data.indexOf(w); if (ix >= 0) { const rg = document.createRange(); rg.setStart(nd, ix); rg.setEnd(nd, ix + w.length); return rg.getBoundingClientRect(); } } return null; },
                  ra = wr('and '), rb = wr(' hundredths') || wr('hundredths'),
                lh = (parseFloat(getComputedStyle(gq).lineHeight) || 40) * 0.5;   /* an empty blank is only its 5 px line: compare against half a line */
                if (!ra || !rb || Math.abs(ra.bottom - bi.bottom) > lh || Math.abs(rb.bottom - bi.bottom) > lh) gl.push(wd); }
              if (gl.length) bad('blank: in a long question the blank keeps the word before and after it on its line (alone at ' + gl.join(',') + ' px)'); }
            TLGAME.close(); await sleep(100);
            /* review 22 (G-E1X): after a sign the blank keeps the number before the sign too (a phone line started with "= ___ hundredths") */
            TLGAME.register({ id: 'gluetest2', name: 'Glue test 2', answer: (lv, d) => d[0] + d[1], show: it => ({ html: 'Write it in hundredths: 12.34 = {in} hundredths of a dollar', say: '', long: true }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
            TLGAME.open('gluetest2', { from: 'test' });
            if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play' && Q('#tlg-in'));
              const gq = Q('#tlg .tlg-q'), gl = [];
              for (const wd of [200, 240, 280, 320, 360]) { gq.style.width = wd + 'px'; gq.style.maxWidth = wd + 'px'; await sleep(30);
                const bi = Q('#tlg-in').getBoundingClientRect(), wr = w => { const tw = document.createTreeWalker(gq, NodeFilter.SHOW_TEXT); let nd; while ((nd = tw.nextNode())) { const ix = nd.data.indexOf(w); if (ix >= 0) { const rg = document.createRange(); rg.setStart(nd, ix); rg.setEnd(nd, ix + w.length); return rg.getBoundingClientRect(); } } return null; },
                  ra = wr('12.34'), lh = (parseFloat(getComputedStyle(gq).lineHeight) || 40) * 0.5;
                if (!ra || Math.abs(ra.bottom - bi.bottom) > lh) gl.push(wd); }
              if (gl.length) bad('blank: after a sign the blank keeps the number before the sign on its line (split at ' + gl.join(',') + ' px)'); }
            TLGAME.close(); await sleep(100);
            /* a still top bar (review 14, G-E1X): from item to item the card does not move, and on a wide screen the progress pill keeps its place when the streak pill comes and the story line changes */
            TLGAME.register({ id: 'toptest', name: 'Top test', answer: (lv, d) => d[0] + d[1], show: it => ({ text: it.d[0] + ' + ' + it.d[1], say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }),
              world: { hud: Rr => window.TLK.pill('now', ['Short', 'A much longer story line for this lock', 'Mid length line'][(Rr.stones || 0) % 3]) } });
            TLGAME.open('toptest', { from: 'test' }); const tp = [];
            if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
              for (let g8 = 0; g8 < 6; g8++) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && Q('#tlg-card')); await sleep(80); const R8 = TLGAME.state().round; if (!R8) break;
                const cr = Q('#tlg-card').getBoundingClientRect(), pr8 = Q('#tlg .tlg-top .tlk-prog').getBoundingClientRect(); tp.push([Math.round(cr.top), Math.round(pr8.left + pr8.width / 2), R8.streak || 0]); typeAns(R8.item.a); await sleep(300); } }
            const wide8 = innerWidth > 600, tops8 = tp.map(x => x[0]), mids8 = tp.map(x => x[1]);
            if (tp.length < 6 || Math.max(...tops8) - Math.min(...tops8) > 2 || (wide8 && Math.max(...mids8) - Math.min(...mids8) > 2)) bad('top bar: the card and the progress pill keep their places from item to item (card tops ' + tops8.join(',') + '; progress centres ' + mids8.join(',') + ')');
            TLGAME.close(); await sleep(100);
            /* follow (G-E3): after a right answer, the item the game names comes next, marked follow; after a miss, no follow */
            TLGAME.register({ id: 'followtest', name: 'Follow test', answer: (lv, d) => d[0] + d[1], follow: it => it.d[0] === 3 ? [4, 4] : [3, 3], pace: ms => 'Storyclock ' + typeof ms, ramp: (lv, st, items) => st < 2 ? items.filter(d => d[0] === 3 || d[0] === 4) : null, show: it => ({ text: it.d[0] + ' + ' + it.d[1], say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
            V.levels.forEach(l => { l.state = 'new'; }); V.cur = 'A2';
            TLGAME.open('followtest', { from: 'test' }); const fl = [];
            if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
              for (let g5 = 0; g5 < 6; g5++) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R5 = TLGAME.state().round; if (!R5) break; fl.push([R5.item.d.join(), !!R5.item.follow]); typeAns(R5.item.a); await sleep(300); }
              await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const hudT = (Q('#tlg') || {}).textContent || '';
              if (hudT.indexOf('Storyclock number') < 0 || /seconds a /.test(hudT)) bad('pace: a game\'s pace(ms) line takes the place of the seconds pill (got ' + hudT.slice(0, 160) + ')'); }
            if (fl.length >= 2 && ['3,3', '4,4'].indexOf(fl[0][0]) < 0) bad('ramp: the first item comes from the items the game ramp gives (got ' + fl[0][0] + ')');
            if (fl.length < 6 || fl[1][0] !== (fl[0][0] === '3,3' ? '4,4' : '3,3') || !fl[1][1] || fl[0][1]) bad('follow: after a right answer the item the game names comes next, marked follow (got ' + JSON.stringify(fl) + ')');
            TLGAME.close(); await sleep(100); const k0 = JSON.parse(keep); V.levels = k0.lv; V.cur = k0.cur; V.placed = k0.placed; }
          /* 3b2. CHOICES and a game's own words (G-E1W, docs/games/CORE-API.md): big key tiles instead of the pad, a tap (or the key 1-4) is the
             answer, a miss names his pick and marks the right tile; the core's screens use the game's words (door, lock), never "bridge" */
          TLGAME.register({ id: 'choicetest', name: 'Choice test', input: 'choices', answer: (lv, d) => d[0] + d[1], choices: it => [String(it.a), String(Number(it.a) + 1), String(Number(it.a) + 2)],
            words: { level: 'door', Level: 'Door', levels: 'doors', unit: 'lock', units: 'locks', Units: 'Locks', item: 'word', trail: 'tower', build: 'Open', builds: 'opens', built: 'opened', crossed: 'Door open!', higher: 'The tower wakes up!', rule: 'Each right key turns a lock. 20 locks open the door.' },
            show: it => ({ html: 'Pick: <b>' + it.d[0] + '</b> and ' + it.d[1] + ' make {in}', say: 'pick', long: true, tag: 'Twin lock' }), missSay: it => 'Choice miss ' + it.a, why: (it, g) => 'Guessed ' + g, howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
          TLGAME.open('choicetest', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('choices: the map did not open');
          else {
            const mapTxt = Q('#tlg .tlg-panel').innerText;
            if (!/^Open: /.test(Q('#tlg [data-tlg="play"]').textContent.trim()) || /bridge|stone/i.test(mapTxt) || !/20 locks open the door/.test(mapTxt)) bad('choices: the map must use the game\'s own words (got "' + mapTxt.replace(/\s+/g, ' ').slice(0, 160) + '")');
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            { const pd = Q('#tlg .tlg-keys'), cs = pd ? pd.querySelectorAll('.tlg-c') : [];   /* 3 short tiles in two columns: the third sits centred, never beside an empty cell */
              if (pd && cs.length === 3) { pd.classList.remove('tlg-long'); const a0 = pd.getBoundingClientRect(), a3 = cs[2].getBoundingClientRect(), mid = (a0.left + a0.right) / 2, m3 = (a3.left + a3.right) / 2;
                if (Math.abs(mid - m3) > 4 || a3.width < 40) bad('choices: with 3 tiles in two columns the third must sit centred (pad middle ' + Math.round(mid) + ', tile middle ' + Math.round(m3) + ')');
                pd.classList.add('tlg-long'); } else bad('choices: expected 3 key tiles'); }
            const tiles = document.querySelectorAll('#tlg .tlg-keys [data-tlg="c"]').length;
            if (tiles !== 3 || Q('#tlg [data-tlg="k"]')) bad('choices: the play screen shows the 3 key tiles and no number pad (got ' + tiles + ' tiles)');
            if (!Q('#tlg .tlg-q.long b') || !Q('#tlg .tlg-tag') || !/Locks 0 of 20/.test(Q('#tlg .tlg-top').innerText)) bad('choices: the card draws the game\'s html, its tag, and "Locks 0 of 20"');
            fits('#tlg .tlg-keys', 'the key tiles');
            { const kb = Q('#tlg .tlg-keys').getBoundingClientRect(), cb = Q('#tlg .tlg-card').getBoundingClientRect(); if (kb.left < cb.right - 1 && kb.top < cb.bottom - 1 && kb.bottom > cb.top + 1) bad('choices: the key tiles must not cover the question card'); }
            let Rc = TLGAME.state().round, wrongI = Rc.choices.indexOf(String(Number(Rc.item.a) + 1));
            tap('[data-tlg="c"][data-c="' + wrongI + '"]');
            if (!(await waitFor(() => Q('#tlg .tlg-typed'), 1500)) || !/^You picked/.test(Q('#tlg .tlg-typed').textContent) || !Q('#tlg .tlg-c-right') || TLGAME.state().say !== 'Choice miss ' + Rc.item.a) bad('choices: a miss says "You picked", marks the right tile and reads the game\'s missSay');
            if (((Q('#tlg .tlg-why') || {}).textContent || '') !== 'Guessed ' + (Number(Rc.item.a) + 1)) bad('why: a miss passes his own answer to the game\'s why(item, his) (got ' + ((Q('#tlg .tlg-why') || {}).textContent || 'none') + ')');
            await sleep(2400);
            let g3 = 0; while (TLGAME.state() && TLGAME.state().round && g3++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R3 = TLGAME.state().round; if (!R3) break;
              const i3 = R3.choices.indexOf(String(R3.item.a)); if (g3 % 2) document.dispatchEvent(new KeyboardEvent('keydown', { key: String(i3 + 1), bubbles: true })); else tap('[data-tlg="c"][data-c="' + i3 + '"]'); await sleep(300); }
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('choices: 20 right keys (taps and the keys 1-4) must end the round');
            else { const et = Q('#tlg .tlg-panel').innerText; if (/bridge|stone/i.test(et) || !/Door open!|Door opened/.test(et)) bad('choices: the end card uses the game\'s words (got "' + et.replace(/\s+/g, ' ').slice(0, 160) + '")'); }
          }
          TLGAME.close(); await sleep(100);
          /* 3b3. SPOT and BLOCKS (G-E4, docs/games/CORE-API.md): inputFor(item) picks the input per item. spot: every word of the document is a
             big tap target plus a Clean key, the answer is the word's index or 'ok', a miss names the word he tapped and marks the right one;
             blocks: he builds the answer from letter blocks (or the keyboard) and presses Check; a curly apostrophe counts as a straight one */
          const ANS = it => (it.d[0] % 2) ? "can't" : ((it.d[0] + it.d[1]) % 4 === 3 ? 'ok' : String((it.d[0] + it.d[1]) % 4));
          TLGAME.register({ id: 'inputtest', name: 'Input test', answer: (lv, d) => ANS({ d }), inputFor: it => (it.d[0] % 2) ? 'blocks' : 'spot',
            spot: () => ['We', 'saw', 'dovid', 'today.'], blocks: () => ['c', 'a', 'n', "'", 't', 'x'],
            show: it => ({ html: (it.d[0] % 2) ? 'We {in} go.' : 'Find it', say: 'input', long: true }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
          TLGAME.open('inputtest', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('inputs: the map did not open');
          else {
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            let spotMiss = false, blocksSeen = false, spotSeen = false, g4 = 0;
            while (TLGAME.state() && TLGAME.state().round && g4++ < 80) {
              await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R4 = TLGAME.state().round; if (!R4) break;
              if (R4.spot) {
                spotSeen = true;
                const words = document.querySelectorAll('#tlg .tlg-spot [data-tlg="s"]');
                if (words.length !== 4 || !Q('#tlg .tlg-pad [data-s="ok"]') || Q('#tlg [data-tlg="k"]')) { bad('inputs: spot shows the 4 words as tap targets, a Clean key and no number pad'); break; }
                if (parseFloat(getComputedStyle(words[0]).fontSize) < 40) bad('inputs: spot words must be at least 40 px (B4)');
                if (!spotMiss) {
                  spotMiss = true; const wrong = R4.item.a === '0' ? '1' : '0';
                  tap('[data-tlg="s"][data-s="' + wrong + '"]');
                  if (!(await waitFor(() => Q('#tlg .tlg-typed'), 1500)) || Q('#tlg .tlg-typed s').textContent !== ['We', 'saw', 'dovid', 'today.'][Number(wrong)] || !Q('#tlg .tlg-c-right')) bad('inputs: a spot miss names the word he tapped and marks the right one');
                  await sleep(2400); continue;
                }
                tap('[data-tlg="s"][data-s="' + R4.item.a + '"]');
              } else if (R4.blocks) {
                blocksSeen = true;
                if (document.querySelectorAll('#tlg .tlg-blocks [data-tlg="b"]').length !== 8) { bad('inputs: blocks shows 6 blocks, delete and Check'); break; }
                tap('[data-tlg="b"][data-b="5"]'); tap('[data-tlg="b"][data-b="del"]');
                ['0', '1', '2'].forEach(b => tap('[data-tlg="b"][data-b="' + b + '"]'));
                document.dispatchEvent(new KeyboardEvent('keydown', { key: '’', bubbles: true })); document.dispatchEvent(new KeyboardEvent('keydown', { key: 't', bubbles: true }));
                if (TLGAME.state().round.typed !== 'can’t') bad('inputs: blocks and keys build the answer (got ' + TLGAME.state().round.typed + ')');
                tap('[data-tlg="b"][data-b="ok"]');
              } else { bad('inputs: inputFor must choose spot or blocks'); break; }
              await sleep(300);
            }
            if (!spotSeen || !blocksSeen) bad('inputs: one round must use both spot and blocks');
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('inputs: right spots and right blocks (a curly apostrophe too) must end the round');
          }
          TLGAME.close(); await sleep(100);
          /* 3b4. MULTI (G-E4, docs/games/CORE-API.md): he taps every word that needs a fix (a second tap lets it go), then Check; the answer is
             the indices joined by ','; a miss shows what he picked and rings every right word */
          TLGAME.register({ id: 'multitest', name: 'Multi test', answer: () => '0,2', inputFor: () => 'multi', spot: () => ['the', 'old', 'mill'],
            show: () => ({ text: 'the old mill', say: 'multi' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
          TLGAME.open('multitest', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('multi: the map did not open');
          else {
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            let missed = false, g5 = 0;
            while (TLGAME.state() && TLGAME.state().round && g5++ < 80) {
              await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R5 = TLGAME.state().round; if (!R5) break;
              const ws = document.querySelectorAll('#tlg .tlg-spot [data-tlg="m"]');
              if (ws.length !== 3 || !Q('#tlg .tlg-pad [data-m="ok"]') || Q('#tlg [data-tlg="s"][data-s="ok"]')) { bad('multi: shows the 3 words as tap targets and a Check key, no Clean key'); break; }
              if (!missed) {
                missed = true; tap('[data-tlg="m"][data-m="0"]'); tap('[data-tlg="m"][data-m="1"]'); tap('[data-tlg="m"][data-m="1"]');
                if (Q('#tlg [data-m="1"]').getAttribute('aria-pressed') !== 'false' || Q('#tlg [data-m="0"]').getAttribute('aria-pressed') !== 'true') bad('multi: a tap marks a word, a second tap lets it go');
                tap('[data-tlg="m"][data-m="ok"]');
                if (!(await waitFor(() => Q('#tlg .tlg-typed'), 1500)) || Q('#tlg .tlg-typed s').textContent !== 'the' || document.querySelectorAll('#tlg .tlg-spot .tlg-c-right').length !== 2) bad('multi: a miss shows what he picked and rings every right word');
                await sleep(2400); continue;
              }
              tap('[data-tlg="m"][data-m="2"]'); tap('[data-tlg="m"][data-m="0"]');
              if (g5 % 2) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); else tap('[data-tlg="m"][data-m="ok"]');
              await sleep(300);
            }
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('multi: right picks (in any order, Check or Enter) must end the round');
          }
          TLGAME.close(); await sleep(100);
          /* 3b5. BUILD and ORDER (G-E5, docs/games/CORE-API.md): build: one row of pegs 0-9 per place (tallies, never a numeral of what
             he built), one tap sets the place, then Check; the keys 1-4 add one, Shift takes one off; a miss says "You built" with his count by place.
             order: he taps the tiles in order (or the keys 1-4), Undo takes the last back, the last tap answers */
          const BA = d => (d[0] % 2) ? String((d[0] % 10) * 10 + (d[1] % 10)) : 'a, b, c, d';
          TLGAME.register({ id: 'buildtest', name: 'Build test', answer: (lv, d) => BA(d), inputFor: it => (it.d[0] % 2) ? 'build' : 'order',
            build: () => [{ name: 'Beams', place: 'tens', value: 10 }, { name: 'Blocks', place: 'ones', value: 1 }], order: () => ['c', 'a', 'd', 'b'],
            show: it => ({ html: 'Load {in}', say: 'build' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: { pick: (p, api) => { oPicks.push(p); oApi = api; } } });
          let oPicks = [], oPickDone = false, oApi = null, oApiDone = false;
          TLGAME.open('buildtest', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('build: the map did not open');
          else {
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            let bMiss = false, bSeen = false, oSeen = false, g5 = 0;
            const key = (k, sh) => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, code: /^\d$/.test(k) ? 'Digit' + k : '', shiftKey: !!sh, bubbles: true }));
            while (TLGAME.state() && TLGAME.state().round && g5++ < 80) {
              await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R5 = TLGAME.state().round; if (!R5) break;
              if (R5.build) {
                bSeen = true; const a = Number(R5.item.a), t = Math.floor(a / 10), o = a % 10;
                if (document.querySelectorAll('#tlg .tlg-build [data-tlg="bd"]').length !== 21) { bad('build: two rows of 10 pegs and one Check'); break; }
                if (/\d/.test(Q('#tlg .tlg-pegs').textContent)) bad('build: the pegs show no numerals'); if (document.querySelector('#tlg .tlg-pegs [title]')) bad('build: no peg has a title (it would show a numeral on hover)'); if (!document.querySelector('#tlg .tlg-pegs .tlk-quiet svg')) bad('build: the pegs are quiet keys with a tally picture');
                if (!bMiss) {
                  bMiss = true; tap('[data-bd="1"][data-bn="1"]'); key('1'); key('1'); key('1', true);
                  if ((Q('#tlg-in').textContent || '') !== '') bad('build: the number he built must never show while he builds');
                  if (TLGAME.state().round.typed !== '11') bad('build: + and the keys build the number (got ' + TLGAME.state().round.typed + ')');
                  if (a === 11) { tap('[data-bd="1"][data-bn="2"]'); }
                  tap('[data-bd="ok"]');
                  if (!(await waitFor(() => Q('#tlg .tlg-typed'), 1500)) || !/You built/.test(Q('#tlg .tlg-typed').textContent) || !/tens/.test(Q('#tlg .tlg-typed s').textContent)) bad('build: a miss says what he built by place');
                  await sleep(2400); continue;
                }
                for (let n = 0; n < t; n++) key('1'); tap('[data-bd="1"][data-bn="' + o + '"]');
                if (!Q('#tlg [data-bd="1"][data-bn="' + o + '"][aria-pressed="true"]')) bad('build: the peg he tapped shows pressed');
                if (TLGAME.state().round.typed !== String(a)) bad('build: built ' + TLGAME.state().round.typed + ' for ' + a);
                if (g5 % 2) key('Enter'); else tap('[data-bd="ok"]');
              } else if (R5.order) {
                oSeen = true;
                if (document.querySelectorAll('#tlg .tlg-pad [data-tlg="o"]').length !== 5) { bad('order: four tiles and Undo'); break; }
                if (TLGAME.isWorld() || !TLGAME.isLive()) bad('order: a game with no world input and no liveGate is not a world game and takes answers at once');
                if (oPickDone && !oApiDone && oApi) {   /* api.order (G-E7): the scene places a tile as a tap does; Undo with 'del'; a bad index is refused; the last one answers */
                  oApiDone = true; const n0 = oPicks.length;
                  if (!oApi.order(1) || !oApi.order(2) || !oApi.order('del')) bad('api.order: placing tiles and Undo from the scene');
                  if (TLGAME.state().round.typed !== 'a') bad('api.order: Undo from the scene takes the last tile back (got ' + TLGAME.state().round.typed + ')');
                  if (oApi.order(1) || oApi.order(9)) bad('api.order: a tile already placed, or one that does not exist, is refused');
                  oApi.order(3); oApi.order(0); oApi.order(2);
                  if (oPicks.length - n0 !== 6) bad('api.order: the scene hears world.pick for every step it plays (got ' + (oPicks.length - n0) + ')');
                  if (!(await waitFor(() => TLGAME.state().round && TLGAME.state().round.lock, 1000))) bad('api.order: the last tile answers');
                  await sleep(300); continue; }
                oPicks = [];
                key('2'); tap('[data-o="2"]'); tap('[data-o="del"]');
                if (TLGAME.state().round.typed !== 'a') bad('order: Undo takes the last tap back (got ' + TLGAME.state().round.typed + ')');
                if (/</.test(Q('#tlg [data-o="1"]').textContent) || !Q('#tlg [data-o="1"] .tlg-turn')) bad('order: a tapped tile shows its turn as a number, never as markup text');
                tap('[data-o="3"]'); key('1'); tap('[data-o="2"]');
                if (!oPickDone) { oPickDone = true;   /* every tap (and Undo) tells the scene, so it can play that step on the model */
                  const got = oPicks.map(p => [p.i, p.tile, p.undo, p.at, p.picked.join(''), p.n].join(':')).join(' ');
                  const want = '1:a:false:0:1:4 2:d:false:1:12:4 2:d:true:1:1:4 3:b:false:1:13:4 0:c:false:2:130:4 2:d:false:3:1302:4';
                  if (got !== want || oPicks.some(p => !p.item || p.item.a !== 'a, b, c, d')) bad('order: each tap calls world.pick({ i, tile, undo, at, picked, n, item }) (got "' + got + '", want "' + want + '")'); }
              } else { bad('build: inputFor must choose build or order'); break; }
              await sleep(300);
            }
            if (!bSeen || !oSeen) bad('build: one round must use both build and order');
            if (oSeen && !oPickDone) bad('order: the world pick hook was never checked');
            if (oPickDone && !oApiDone) bad('api.order: never checked (one round needs two order items)');
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('build: right loads and right orders must end the round');
          }
          TLGAME.close(); await sleep(100);
          /* 3b5. WORLD (G-E6, docs/games/CORE-API.md): the game's scene is the input. targets(item) names the lit targets; the scene calls
             api.answer(value) (a value that is not lit is ignored); the keys 1-9 and Tab put the keyboard on a target (the scene hears world.focus)
             and Enter lands; those keys sit off screen until focused; a miss says "You picked <name>" and marks the right one */
          const WA = d => ['n', 'e', 's'][(d[0] + d[1]) % 3], WN = { n: 'North beacon', e: 'East beacon', s: 'South beacon' };
          let wApi = null, wFocus = [];
          TLGAME.register({ id: 'worldtest', name: 'World test', answer: (lv, d) => WA(d), inputFor: () => 'world',
            targets: () => ['n', 'e', 's'].map(v => ({ v, name: WN[v] })),
            show: () => ({ text: 'Land on the beacon', pre: 'Land on the beacon', say: 'world' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }),
            world: { item: (it, api) => { wApi = api; }, focus: f => { wFocus.push(f.v); } } });
          TLGAME.open('worldtest', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('world: the map did not open');
          else {
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            let wMiss = false, wKeys = false, g6 = 0;
            const key6 = k => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
            while (TLGAME.state() && TLGAME.state().round && g6++ < 80) {
              await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R6 = TLGAME.state().round; if (!R6) break;
              if (!R6.world || R6.world.length !== 3) { bad('world: inputFor "world" gives the 3 lit targets'); break; }
              if (Q('#tlg [data-tlg="k"]') || Q('#tlg [data-tlg="c"]')) { bad('world: no number pad and no choice tiles'); break; }
              const wk = Q('#tlg .tlg-wkeys'); if (!wk || wk.getBoundingClientRect().left > -1000) bad('world: the keyboard keys sit off screen until focused');
              if (!wApi || typeof wApi.answer !== 'function') { bad('world: the scene gets api.answer'); break; }
              const ri = ['n', 'e', 's'].indexOf(R6.item.a);
              if (!wMiss) {
                wMiss = true;
                if (!TLGAME.isWorld() || !TLGAME.isLive() || Q('#tlg .tlg-pad[inert]')) bad('world: with no liveGate a world game is live at once (isWorld true, isLive true, keys not inert)');
                if (TLGAME.targetPx() !== 0) bad('world: targetPx() is 0 until the world reports a size (got ' + TLGAME.targetPx() + ')');
                wApi.px(44); if (TLGAME.targetPx() !== 44) bad('world: api.px(44) makes targetPx() 44 (got ' + TLGAME.targetPx() + ')');
                if (wApi.answer('x') !== false || TLGAME.state().round.lock) bad('world: a value that is not lit is ignored');
                const wrong = ['n', 'e', 's'][(ri + 1) % 3]; wApi.answer(wrong);
                if (!(await waitFor(() => Q('#tlg .tlg-typed'), 1500)) || !/^You picked/.test(Q('#tlg .tlg-typed').textContent) || Q('#tlg .tlg-typed s').textContent !== WN[wrong] || !Q('#tlg .tlg-c-right [data-wt="' + ri + '"]')) bad('world: a miss says "You picked" with the target\'s name and marks the right one');
                await sleep(2400); continue;
              }
              if (!wKeys) {
                wKeys = true; wFocus = [];
                key6(String(ri + 1));
                if (wFocus[wFocus.length - 1] !== R6.item.a || document.activeElement !== Q('#tlg [data-wt="' + ri + '"]')) bad('world: the key ' + (ri + 1) + ' puts the keyboard on that target and tells the scene');
                if (Q('#tlg .tlg-wkeys').getBoundingClientRect().left < -1000) bad('world: a focused key shows on screen');
                document.activeElement.click();
              } else wApi.answer(R6.item.a);
              await sleep(300);
            }
            if (!wKeys) bad('world: the keys were never tried');
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('world: right landings (scene taps and keys) must end the round');
          }
          TLGAME.close(); await sleep(100);
          /* 3b5b. THE KEY GATE and the page-check hooks (G-E7, docs/games/CORE-API.md): a game with liveGate: true takes no answer (scene tap,
             api.answer, the keys 1-9, Enter, Tab, its key buttons, TLGAME.pick) until the world calls api.live(), api.live(ms) runs out, or the
             core's own 3 s fallback; then one lands. targetPx() asks world.px(api); pick(v) lands a lit target (an unlit value lands a miss) */
          let gApi = null, gFocus = [], gItems = 0;
          TLGAME.register({ id: 'gatetest', name: 'Gate test', answer: (lv, d) => WA(d), inputFor: () => 'world', liveGate: true,
            targets: () => ['n', 'e', 's'].map(v => ({ v, name: WN[v] })),
            show: () => ({ text: 'Land on the beacon', pre: 'Land on the beacon', say: 'gate' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }),
            world: { item: (it, api) => { gApi = api; gItems++; }, focus: f => { gFocus.push(f.v); }, px: () => 52 } });
          TLGAME.open('gatetest', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('gate: the map did not open');
          else {
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play' && TLGAME.state().round && TLGAME.state().round.item);
            const key7 = k => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
            const n0 = () => TLGAME.state().round.answers.length;
            const shutNow = what => {   /* everything he could do is ignored while the gate is shut */
              const R7 = TLGAME.state().round, a = R7.item.a, ri = ['n', 'e', 's'].indexOf(a), was = n0(); gFocus = [];
              if (TLGAME.isLive()) bad('gate (' + what + '): the gate must be shut when the item is drawn');
              if (!Q('#tlg .tlg-pad[inert]')) bad('gate (' + what + '): the keys are inert while the gate is shut');
              if (gApi.answer(a) !== false) bad('gate (' + what + '): api.answer must refuse while the gate is shut');
              if (TLGAME.pick(a) !== false) bad('gate (' + what + '): TLGAME.pick must refuse while the gate is shut');
              if (key7(String(ri + 1)) !== false || key7('Enter') !== false || key7('Tab') !== false) bad('gate (' + what + '): the keys 1-9, Enter and Tab are swallowed while the gate is shut');
              const b = Q('#tlg [data-wt="' + ri + '"]'); if (b) b.click();
              if (n0() !== was || R7.lock || gFocus.length) bad('gate (' + what + '): an answer landed or a key aimed before the targets showed');
            };
            /* item 1: shut, then api.live() opens it at once and the right answer lands */
            shutNow('api.live');
            if (!TLGAME.isWorld()) bad('gate: isWorld() is true for a world game');
            if (TLGAME.targetPx() !== 52) bad('gate: targetPx() asks world.px (got ' + TLGAME.targetPx() + ')');
            gApi.live();
            if (!TLGAME.isLive() || Q('#tlg .tlg-pad[inert]')) bad('gate: api.live() opens the gate and the keys at once');
            { const was = n0(), it1 = TLGAME.state().round.item; if (TLGAME.pick(it1.a) !== true || n0() !== was + 1 || !TLGAME.state().round.answers[was].ok) bad('gate: after api.live() his answer lands'); }
            /* item 2: the world says nothing, the core's fallback opens the gate after 3 s (never shut for good) */
            await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && gItems >= 2, 3000);
            shutNow('fallback');
            await sleep(2500); if (TLGAME.isLive()) bad('gate: the fallback waits 3 s, not less');
            if (!(await waitFor(() => TLGAME.isLive(), 1500))) bad('gate: the core opens the gate by itself 3 s after the item is drawn');
            { const was = n0(); key7(String(['n', 'e', 's'].indexOf(TLGAME.state().round.item.a) + 1)); document.activeElement.click(); if (n0() !== was + 1) bad('gate: after the fallback a key lands his answer'); }
            /* item 3: api.live(600), a lead the world passes; and an unlit pick lands a miss */
            await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && gItems >= 3, 3000);
            shutNow('api.live(ms)'); gApi.live(600);
            await sleep(300); if (TLGAME.isLive()) bad('gate: api.live(600) keeps the gate shut for 600 ms');
            if (!(await waitFor(() => TLGAME.isLive(), 1200))) bad('gate: api.live(600) opens the gate after 600 ms');
            { const was = n0(), a3 = TLGAME.state().round.item.a; if (TLGAME.pick(a3 + ' (not this one)') !== true || n0() !== was + 1 || TLGAME.state().round.answers[was].ok) bad('gate: TLGAME.pick of a value that is not lit lands a miss'); }
            await sleep(2400);
            /* the rest of the round: live, then the right landing */
            let g7 = 0; while (TLGAME.state() && TLGAME.state().round && g7++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R7 = TLGAME.state().round; if (!R7) break; gApi.live(); gApi.answer(R7.item.a); await sleep(300); }
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('gate: right landings after api.live() must end the round');
            if (TLGAME.isLive()) bad('gate: isLive() is false when no item is on screen');
          }
          TLGAME.close(); await sleep(100);
          /* 3b6. FILL, STEP, SLIDE and CENTS (G-E1X, docs/games/CORE-API.md): fill and step set a value step by step (four step keys, the arrow
             keys, Enter); slide moves the load of digits along the place-value arm, zero tiles filling the empty columns (5640, 0.564); cents lays
             out coins and the tray shows only the cents laid out. While he works, his value never shows in the question; a miss names what he set */
          const HKM = new Map(); let hkn = 0; const HK = d => { const k = JSON.stringify(d); if (!HKM.has(k)) HKM.set(k, hkn++ % 4); return HKM.get(k); };   /* each new item gets the next of the four moves, so every round meets all four */
          const HA = d => HK(d) === 0 ? String(((d[0] * 7 + d[1]) % 100) / 100) : HK(d) === 1 ? String((d[0] + d[1]) % 21 - 10) : HK(d) === 2 ? (((d[0] + d[1]) % 2) ? '5640' : '5.64') : String((d[0] * 11 + d[1]) % 60 + 3);
          const HOLD = { on: 0, done: 0 };   /* a world may ask the core to hold the next item while its move plays (up to 1.6 s) */
          TLGAME.register({ id: 'harbourtest', name: 'Harbour test', answer: (lv, d) => HA(d), inputFor: it => ['fill', 'step', 'slide', 'cents'][HK(it.d)],
            fill: () => ({ min: 0, max: 1, step: 0.01, marks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(t => ({ at: t / 10, label: t === 10 ? '1' : '0.' + t })), zoomBare: true }),
            step: () => ({ min: -15, max: 15, step: 1, start: 0, big: 5, marks: [-15, -10, -5, 0, 5, 10, 15].map(t => ({ at: t, label: String(t) })) }),
            slide: () => ({ digits: '564', at: 0 }), cents: () => ({ pre: '$7 and', coins: [{ name: 'dime', value: 10 }, { name: 'penny', value: 1 }] }),
            show: it => ({ html: 'Set it {in}', say: 'harbour' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: { answer: r => (r.ok && HOLD.on ? 900 : undefined) } });
          TLGAME.open('harbourtest', { from: 'test' });
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('harbour inputs: the map did not open');
          else {
            tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
            const key = k => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
            const seen = {}, missed = {}; let g6 = 0;
            while (TLGAME.state() && TLGAME.state().round && g6++ < 90) {
              await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock); const R6 = TLGAME.state().round; if (!R6) break;
              const kind = R6.input, a = String(R6.item.a); seen[kind] = 1;
              if (kind === 'fill' || kind === 'step') {
                const L = R6.line; if (!L || !Q('#tlg .tlg-lsvg') || document.querySelectorAll('#tlg .tlg-line [data-tlg="ln"]').length !== 5) { bad(kind + ': the line, four step keys and Check'); break; }
                { const q0 = Q('#tlg .tlg-q'); if (q0 && q0.scrollWidth > q0.clientWidth + 2) bad(kind + ': the question runs off its card (' + q0.scrollWidth + ' > ' + q0.clientWidth + ')'); }
                { const sv = Q('#tlg .tlg-lsvg'), kx = sv.getBoundingClientRect().width / sv.viewBox.baseVal.width, tiny = [...sv.querySelectorAll('text')].map(e => Math.round(Number(e.getAttribute('font-size')) * kx * 10) / 10).filter(px => px < 11.5); if (tiny.length && !seen['tiny' + kind]) { seen['tiny' + kind] = 1; bad(kind + ': the line\'s numbers must be at least 12 px at ' + innerWidth + ' px (got ' + tiny.join(', ') + ')'); } }
                if (kind === 'fill' && !missed.tap) { missed.tap = 1;   /* a tap on the gauge sets the mark there; a tap on the zoom sets hundredths */
                  const tapAt = (vx, vy) => { const sv = Q('#tlg .tlg-lsvg'), rc = sv.getBoundingClientRect(), vb = sv.viewBox.baseVal; sv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: rc.left + vx / vb.width * rc.width, clientY: rc.top + vy / vb.height * rc.height })); Q('#tlg').dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); };
                  tapAt(44, 150); if (TLGAME.state().round.typed !== '0.5') bad('fill: a tap halfway up the gauge sets 0.5 (got ' + TLGAME.state().round.typed + ')');
                  tapAt(170, 260 - 220 * 3 / 10); if (TLGAME.state().round.typed !== '0.53') bad('fill: a tap 3 lines up the zoom on 0.5 to 0.6 sets 0.53 (got ' + TLGAME.state().round.typed + ')'); }
                const want = Math.round((Number(a) - L.min) / L.step), big = Math.floor(Math.abs(want - L.k) / L.big), dir = want >= L.k ? 1 : -1;
                for (let i = 0; i < big; i++) tap('[data-tlg="ln"][data-ln="' + dir * L.big + '"]');
                while (TLGAME.state().round.line.k !== want) { const before = TLGAME.state().round.line.k; key(dir > 0 ? 'ArrowUp' : 'ArrowDown'); if (TLGAME.state().round.line.k === before) break; }
                if (Number(TLGAME.state().round.typed) !== Number(a)) { bad(kind + ': set ' + TLGAME.state().round.typed + ' for ' + a); break; }
                if ((Q('#tlg-in').textContent || '') !== '') bad(kind + ': his value never shows in the question while he works');
                if (kind === 'fill') { const sv = Q('#tlg .tlg-lsvg'), zt = [...sv.querySelectorAll('path')].filter(e => /H194$/.test(e.getAttribute('d') || '')).length;
                  if (sv.getAttribute('viewBox') !== '0 0 252 300' || zt !== 11) bad('fill: hundredths get a zoom on the tenth he is in, its 11 lines wide apart (viewBox ' + sv.getAttribute('viewBox') + ', lines ' + zt + ')');
                  const mt = [...sv.querySelectorAll('path')].filter(e => /H62$/.test(e.getAttribute('d') || '')).length; if (mt !== 11) bad('fill: with the zoom, the tube shows only its 11 tenth lines, not 101 hairlines (got ' + mt + ')');
                  { const zl = sv.querySelector('.tlg-zlink'), zb = sv.querySelector('.tlg-zband'), tube = sv.querySelector('rect'), ty = +tube.getAttribute('y'), tb = ty + +tube.getAttribute('height'), ends = [...sv.querySelectorAll('text')].filter(e => e.getAttribute('x') === '76').map(e => +e.getAttribute('y') - 8);   /* review 15 (G-E1X) */
                    if (!zb || !zl || !/^M66 /.test(zl.getAttribute('d') || '')) bad('fill: the part of the tube the zoom shows is marked on the tube, and the zoom\'s link starts at the tube\'s edge (band ' + !!zb + ', link ' + (zl && zl.getAttribute('d')) + ')');
                    { const rs = [...sv.querySelectorAll('rect')].map(e => e.getBoundingClientRect()), pd = Q('#tlg .tlg-pad').getBoundingClientRect(), mid = (Math.min(...rs.map(r => r.left)) + Math.max(...rs.map(r => r.right))) / 2, pm = (pd.left + pd.right) / 2;
                      if (Math.abs(mid - pm) > 12) bad('fill: the gauge and its zoom sit centred in the panel (their middle ' + Math.round(mid) + ' px, the panel\'s ' + Math.round(pm) + ' px)'); }
                    if (!ends.length || ends.some(y => y <= ty + 6 || y >= tb - 6)) bad('fill: every gauge number sits by its own line inside the tube, not by a corner (tube ' + ty + '-' + tb + ', lines at ' + ends.join(',') + ')'); }
                  const fsz = [...sv.querySelectorAll('text')].map(e => Number(e.getAttribute('font-size'))); if (!fsz.length || Math.min(...fsz) < 20) bad('fill: the gauge numbers are drawn at 20 or more (26 when there are 5 or fewer), so a phone shows them at about 13 px (got ' + fsz.join(',') + ')'); }
                if (kind === 'fill' && [...Q('#tlg .tlg-lsvg').querySelectorAll('text')].some(e => e.getAttribute('x') === '198')) bad('fill: with zoomBare the zoom has no numbers while he works (its ends would print the tenth he must find)');
                if (!missed[kind]) { missed[kind] = 1; key(want < L.n ? 'ArrowUp' : 'ArrowDown'); key('Enter');
                  if (!(await waitFor(() => Q('#tlg .tlg-typed'), 1500)) || !/^You set/.test(Q('#tlg .tlg-typed').textContent)) bad(kind + ': a miss says "You set"');
                  if (kind === 'fill') { const zs = Q('#tlg .tlg-lsvg'), zd = zs ? [...zs.querySelectorAll('path')].filter(e => /^M140 /.test(e.getAttribute('d') || '') && e.getAttribute('stroke-dasharray')).length : 0; if (zd !== 1) bad('fill: after a miss the zoom shows the tenth the answer is in, with the right mark dashed in it (got ' + zd + ')');
                    const hm = zs ? [...zs.querySelectorAll('path')].filter(e => /^M144 /.test(e.getAttribute('d') || '')).length : 0; if (hm !== 1) bad('fill: after a miss one step off, his own mark stays in the zoom beside the right one (both tenths when they differ) (got ' + hm + ')');
                    if (!(zs && [...zs.querySelectorAll('text')].some(e => e.getAttribute('x') === '198'))) bad('fill: with zoomBare the zoom numbers come back after a miss, to explain'); }
                  await sleep(2400); continue; }
                if (g6 % 2) key('Enter'); else tap('[data-tlg="ln"][data-ln="ok"]');
              } else if (kind === 'slide') {
                if (!Q('#tlg .tlg-arm') || document.querySelectorAll('#tlg .tlg-arm .tlg-col').length !== 8) { bad('slide: the arm has 8 places, ten-thousands to thousandths'); break; }
                { const pl = [...document.querySelectorAll('#tlg .tlg-arm .tlg-col small')]; if (pl.map(e => e.getAttribute('aria-label')).join(',') !== 'ten thousands,thousands,hundreds,tens,ones,tenths,hundredths,thousandths' || pl.map(e => (e.querySelector('.tlg-pls') || {}).textContent).join(',') !== '10000,1000,100,10,1,0.1,0.01,0.001') bad('slide: each place has its full name, and on a phone its value (10 and 0.1, never T and t)'); }
                { /* the panel (review 14, G-E1X): big arrows on Check's row; every place name ends on the same line, so the header reads as one row */
                  const ab = [...document.querySelectorAll('#tlg [data-tlg="sl"]')].map(b => b.getBoundingClientRect()), lb = [...document.querySelectorAll('#tlg .tlg-arm .tlg-col small')].map(e => { const sp = [...e.children].find(c => getComputedStyle(c).display !== 'none'); const rs = sp ? sp.getClientRects() : []; return rs.length ? rs[rs.length - 1].bottom : 0; });
                  if (ab.length !== 3 || ab.some(r => Math.abs((r.top + r.height / 2) - (ab[1].top + ab[1].height / 2)) > 4) || ab.some(r => r.height < 52) || ab[0].width < 72 || ab[2].width < 72) bad('slide: the arrows are big (72 x 52 px or more) and sit on Check\'s row (got ' + ab.map(r => Math.round(r.width) + 'x' + Math.round(r.height) + '@' + Math.round(r.top)).join(' ') + ')');
                  if (Math.max(...lb) - Math.min(...lb) > 2) bad('slide: every place name ends on the same line (bottoms ' + lb.map(Math.round).join(',') + ')'); }
                if (!missed.slide) { missed.slide = 1; key('ArrowRight'); key('ArrowRight'); key('ArrowRight');
                  if (TLGAME.state().round.typed !== '0.564' || !Q('#tlg .tlg-col.one .tlg-tile.z')) bad('slide: 564 slid 3 places right is 0.564, with a 0 tile in the ones (got ' + TLGAME.state().round.typed + ')');
                  key('Enter'); if (!(await waitFor(() => Q('#tlg .tlg-typed'), 1500)) || !/^Your load spells/.test(Q('#tlg .tlg-typed').textContent)) bad('slide: a miss says "Your load spells"'); await sleep(2400); continue; }
                if (a === '5640') { tap('[data-tlg="sl"][data-sl="1"]'); if (document.querySelectorAll('#tlg .tlg-arm .tlg-tile').length !== 4 || document.querySelectorAll('#tlg .tlg-arm .tlg-tile.z').length !== 1) bad('slide: 5640 shows 5 6 4 and a 0 tile'); }
                else { key('ArrowRight'); key('ArrowRight'); }
                if (TLGAME.state().round.typed !== a) { bad('slide: the load spells ' + TLGAME.state().round.typed + ' for ' + a); break; }
                tap('[data-tlg="sl"][data-sl="ok"]');
              } else if (kind === 'cents') {
                const n = Number(a), dimes = Math.floor(n / 10), pennies = n % 10;
                if (document.querySelectorAll('#tlg .tlg-cents [data-tlg="cn"]').length !== 4) { bad('cents: two coins, Undo and Check'); break; }
                if (!/\$7 and/.test(Q('#tlg .tlg-tray').textContent)) bad('cents: the tray shows the dollars already there');
                for (let i = 0; i < dimes; i++) key('1'); tap('[data-tlg="cn"][data-cn="1"]'); tap('[data-tlg="cn"][data-cn="del"]'); for (let i = 0; i < pennies; i++) tap('[data-tlg="cn"][data-cn="1"]');
                if (TLGAME.state().round.typed !== a || !new RegExp('\\b' + n + ' cents?\\b').test(Q('#tlg .tlg-tray').textContent) || /7\.\d\d/.test(Q('#tlg .tlg-tray').textContent)) bad('cents: the tray shows the cents laid out (' + n + '), never the dollars added in (got ' + Q('#tlg .tlg-tray').textContent + ')');
                if (!missed.cents) { missed.cents = 1; key('2'); key('Enter'); if (!(await waitFor(() => Q('#tlg .tlg-typed'), 1500)) || !/^You laid out/.test(Q('#tlg .tlg-typed').textContent) || !/penn/.test(Q('#tlg .tlg-typed s').textContent)) bad('cents: a miss says "You laid out" with his coins'); await sleep(2400); continue; }
                if (!HOLD.done) { HOLD.done = 1; HOLD.on = 1; const it0 = TLGAME.state().round.item, t0 = Date.now(); key('Enter');
                  await waitFor(() => (Q('#tlg-in') || {}).textContent, 400); const wr = Q('#tlg-in'); if (!wr || wr.textContent !== String(it0.a) || !wr.classList.contains('fix')) bad('a right answer on a gauge, slide or coins writes the answer in green in the blank while the world plays (got ' + (wr && wr.textContent) + ', want ' + it0.a + ')');
                  await waitFor(() => TLGAME.state() && (TLGAME.state().screen !== 'play' || (TLGAME.state().round && TLGAME.state().round.item !== it0)), 3000); const held = Date.now() - t0; HOLD.on = 0;
                  if (held < 800 || held > 1750) bad('a world that asks to hold 900 ms gets it (the next item came after ' + held + ' ms)'); }
                else key('Enter');
              } else { bad('harbour inputs: inputFor must choose fill, step, slide or cents (got ' + kind + ')'); break; }
              await sleep(300);
            }
            ['fill', 'step', 'slide', 'cents'].forEach(k => { if (!seen[k]) bad('harbour inputs: the round never used ' + k); });
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('harbour inputs: right values must end the round');
          }
          TLGAME.close(); await sleep(100);
        }
        /* the place names read easily and line up; the number line's marker stands on its line (review 15 #23, G-E1X) */
        TLGAME.register({ id: 'pvltest', name: 'Place test', answer: () => '5640', inputFor: () => 'slide', slide: () => ({ digits: '564', at: 0 }), show: () => ({ html: 'Set it {in}', say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
        TLGAME.open('pvltest', { from: 'test' });
        if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]');
          if (await waitFor(() => Q('#tlg .tlg-col small'))) { await sleep(100); const ls = [...document.querySelectorAll('#tlg .tlg-col small')], fz = ls.map(e => parseFloat(getComputedStyle(e).fontSize)), bt = ls.map(e => Math.round(e.getBoundingClientRect().bottom));
            const wide = ls.filter(e => { const r = document.createRange(); r.selectNodeContents(e.querySelector(innerWidth < 600 ? '.tlg-pls' : '.tlg-plf') || e); return r.getBoundingClientRect().width > e.getBoundingClientRect().width + 0.5; }).map(e => { const r = document.createRange(); r.selectNodeContents(e.querySelector(innerWidth < 600 ? '.tlg-pls' : '.tlg-plf') || e); return e.getAttribute('aria-label') + ' ' + r.getBoundingClientRect().width.toFixed(1) + '/' + e.getBoundingClientRect().width.toFixed(1) + ' px'; });
            if (Math.min(...fz) < (innerWidth < 600 ? 12 : 13) || new Set(bt).size !== 1 || wide.length) bad('the place names are ' + (innerWidth < 600 ? 12 : 13) + ' px or more, line up along one line, and each fits its own column (sizes ' + [...new Set(fz)].join(',') + ', bottoms ' + [...new Set(bt)].join(',') + ', too wide: ' + wide.join('|') + ')'); }
          else bad('place test: the slide did not open'); }
        TLGAME.close(); await sleep(100);
        TLGAME.register({ id: 'mrktest', name: 'Marker test', answer: () => '3', inputFor: () => 'step', step: () => ({ min: -10, max: 10, step: 1, start: 0, big: 5, marks: [{ at: -10, label: '-10' }, { at: 0, label: '0' }, { at: 10, label: '10' }] }), show: () => ({ html: 'Go to {in}', say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
        TLGAME.open('mrktest', { from: 'test' });
        if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]');
          if (await waitFor(() => Q('#tlg .tlg-lsvg'))) { await sleep(100); const sv = Q('#tlg .tlg-lsvg'), tip = [...sv.querySelectorAll('path')].filter(e => e.getAttribute('fill') === '#e0533d').map(e => Math.max(...(e.getAttribute('d').match(/-?[\d.]+/g) || []).filter((v, i) => i % 2).map(Number)));
            if (!tip.length || Math.abs(tip[0] - 58) > 2) bad('the number line\'s marker stands on its line, a point from the marker down to it (tip at ' + (tip[0] == null ? 'none' : tip[0]) + ', line at 58)'); }
          else bad('marker test: the line did not open'); }
        TLGAME.close(); await sleep(100);
        /* Read it to me is a drawn speaker, not an emoji (review 15 #21, G-E1X): the same on every screen and system */
        TLGAME.register({ id: 'saytest', name: 'Say test', answer: () => '2', show: () => ({ text: '1 + 1', say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
        TLGAME.open('saytest', { from: 'test' });
        { const sy = () => Q('#tlg [data-tlg="say"]'), drawn = () => !!(sy() && sy().querySelector('svg') && !/\p{Extended_Pictographic}/u.test(sy().textContent));
          if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { if (!drawn()) bad('the map\'s Read it to me is a drawn speaker, not an emoji (' + (sy() ? JSON.stringify(sy().textContent) : 'no button') + ')'); tap('[data-tlg="play"]');
            if (await waitFor(() => Q('#tlg .tlg-q'))) { if (!drawn()) bad('the play screen\'s Read it to me is a drawn speaker, not an emoji (' + (sy() ? JSON.stringify(sy().textContent) : 'no button') + ')'); } } }
        TLGAME.close(); await sleep(100);
        /* the place-value strip fits its panel (review 15, G-E1X): on a phone the eight places and the point stay inside the panel, never past its edges */
        TLGAME.register({ id: 'striptest', name: 'Strip test', answer: () => '5640', inputFor: () => 'slide', slide: () => ({ digits: '564', at: 0 }), show: () => ({ html: 'Set it {in}', say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
        TLGAME.open('striptest', { from: 'test' });
        if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]');
          if (await waitFor(() => Q('#tlg .tlg-arm') && Q('#tlg .tlg-pad'))) { await sleep(100); const ar = Q('#tlg .tlg-arm').getBoundingClientRect(), pr2 = Q('#tlg .tlg-pad').getBoundingClientRect();
            if (ar.left < pr2.left - 0.5 || ar.right > pr2.right + 0.5) bad('slide: the place-value strip fits inside its panel (strip ' + Math.round(ar.left) + '-' + Math.round(ar.right) + ', panel ' + Math.round(pr2.left) + '-' + Math.round(pr2.right) + ' px)'); }
          else bad('strip test: the slide panel did not open'); }
        TLGAME.close(); await sleep(100);
        /* a short question that just misses the card shrinks a little instead of dropping to the small wrapped font (gamecheck B4 failed at 390 on CI,
           where the fallback font is wider: Sky's '100 \u00f7 10 = ___' needed more than the card's 303 px); a question that fits at the smallest size (40 px phone, 48 px wide) never wraps */
        for (const wt of ['100 \u00f7 10', '1000 \u00f7 10', '1000 \u00f7 1.5', '1000 \u00f7 100', '10000 \u00f7 100', '10000 \u00f7 1000', '100000 \u00f7 1000']) {
          TLGAME.register({ id: 'widetest', name: 'Wide test', answer: () => '10', show: () => ({ text: wt, say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
          TLGAME.open('widetest', { from: 'test' });
          if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]');
            if (await waitFor(() => Q('#tlg .tlg-q'))) { await sleep(100); const q = Q('#tlg .tlg-q'), lo = innerWidth < 600 ? 40 : 48, fs = parseFloat(getComputedStyle(q).fontSize);
              const m = document.createElement('div'); m.className = 'tlg-q'; m.style.cssText = 'position:absolute;visibility:hidden;font-size:' + lo + 'px'; m.innerHTML = q.innerHTML; q.parentNode.appendChild(m); const need = m.scrollWidth; m.remove(); const cs = getComputedStyle(q.parentNode), maxW = Math.floor(parseFloat(cs.maxWidth) - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
              if (q.scrollWidth > q.clientWidth + 2) bad('wide test: "' + wt + '" runs off its card');
              else if (q.classList.contains('long') && need <= maxW) bad('wide test: "' + wt + '" fits at ' + lo + ' px (' + need + ' of ' + maxW + ' px) but dropped to the small wrapped font (' + fs + ' px)');
              else if (!q.classList.contains('long') && fs < lo - 0.5) bad('wide test: "' + wt + '" shrank below ' + lo + ' px (' + fs + ' px)'); }
            else bad('wide test: the question did not open'); }
          TLGAME.close(); await sleep(100); }
        /* the same questions in a wide font (DejaVu Sans, GitHub's fallback): a short question that cannot fit at the smallest size wraps at that size, never the small font (gamecheck B4) */
        { const ff = document.createElement('style'); ff.textContent = '#tlg{font-family:"DejaVu Sans",sans-serif!important}'; document.head.appendChild(ff);
          for (const wt of ['100 \u00f7 10', '1000 \u00f7 1.5', '100000 \u00f7 1000', { html: '0.3 = {in} hundredths' }]) {   /* review 18 #5 (G-E1X): a short question with a blank that cannot fit on a line even when wrapped ran off the card on a phone */
            TLGAME.register({ id: 'widetest', name: 'Wide test', answer: () => '10', show: () => (typeof wt === 'string' ? { text: wt, say: '' } : { html: wt.html, say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
            TLGAME.open('widetest', { from: 'test' });
            if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]');
              if (await waitFor(() => Q('#tlg .tlg-q'))) { await sleep(100); const q = Q('#tlg .tlg-q'), lo = innerWidth < 600 ? 40 : 48, fs = parseFloat(getComputedStyle(q).fontSize);
                const rg = document.createRange(); rg.selectNodeContents(q); const tr = rg.getBoundingClientRect(), cr = Q('#tlg .tlg-card').getBoundingClientRect(), nm = typeof wt === 'string' ? wt : wt.html;
                if (q.scrollWidth > q.clientWidth + 2 || tr.left < cr.left - 1 || tr.right > cr.right + 1) bad('wide font: "' + nm + '" runs off its card (text ' + Math.round(tr.left) + '-' + Math.round(tr.right) + ', card ' + Math.round(cr.left) + '-' + Math.round(cr.right) + ' px)');
                else if (typeof wt === 'string' && fs < lo - 0.5) bad('wide font: "' + wt + '" dropped below ' + lo + ' px (' + fs + ' px); a short question wraps at ' + lo + ' px instead'); }
              else bad('wide font: the question did not open'); }
            TLGAME.close(); await sleep(100); }
          ff.remove(); }
        /* the finale fade is quick (review 18 #10, G-E1X): when the goal is reached the card and the controls step aside in 150 ms or less, so no frame shows a see-through card and a muddy Check over the world's moment */
        TLGAME.register({ id: 'fintest', name: 'Fin test', answer: () => '10', show: () => ({ text: '5 + 5', say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
        TLGAME.open('fintest', { from: 'test' });
        if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]');
          if (await waitFor(() => Q('#tlg .tlg-q') && Q('#tlg .tlg-ui'))) { const u = Q('#tlg .tlg-ui'); u.classList.add('tlg-fin'); const ms = e => { const d = getComputedStyle(e).transitionDuration.split(',')[0]; return /ms$/.test(d) ? parseFloat(d) : parseFloat(d) * 1000; };
            [['#tlg-card', 'the card fades'], ['#tlg .tlg-pad', 'the controls fade']].forEach(([sel, nm]) => { const e = Q(sel); if (e && ms(e) > 150) bad('finale: ' + nm + ' in ' + ms(e) + ' ms (150 ms or less, so no frame shows it half see-through)'); });
            await sleep(200); const c = Q('#tlg-card'); if (c && parseFloat(getComputedStyle(c).opacity) > 0.02) bad('finale: the card is still showing 200 ms after the goal (opacity ' + getComputedStyle(c).opacity + ')'); u.classList.remove('tlg-fin'); }
          else bad('finale test: the question did not open'); }
        TLGAME.close(); await sleep(100);
        /* the step keys breathe (review 15 #18, G-E1X): on a phone the four step keys of a gauge sit in one row inside the panel, each with room around its words */
        TLGAME.register({ id: 'lkeytest', name: 'Key test', answer: () => '0.37', inputFor: () => 'fill', fill: () => ({ min: 0, max: 1, step: 0.01, marks: [{ at: 0, label: '0' }, { at: 1, label: '1' }] }), show: () => ({ html: 'Set it {in}', say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
        TLGAME.open('lkeytest', { from: 'test' });
        if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]');
          if (await waitFor(() => Q('#tlg .tlg-lkeys') && Q('#tlg .tlg-pad'))) { await sleep(100); const pd = Q('#tlg .tlg-pad').getBoundingClientRect(), ks = [...document.querySelectorAll('#tlg .tlg-lkeys [data-tlg="ln"]')].filter(k => k.getAttribute('data-ln') !== 'ok');
            const tops = ks.map(k => Math.round(k.getBoundingClientRect().top)), room = ks.map(k => { const r = document.createRange(); r.selectNodeContents(k); const t = r.getBoundingClientRect(), b = k.getBoundingClientRect(); return Math.round(Math.min(t.left - b.left, b.right - t.right)); });
            if (ks.length !== 4 || new Set(tops).size !== 1 || ks.some(k => k.getBoundingClientRect().left < pd.left || k.getBoundingClientRect().right > pd.right)) bad('lines: the four step keys sit in one row inside the panel (tops ' + tops.join(',') + ')');
            if (Math.min(...room) < 8) bad('lines: each step key has room around its words, 8 px or more each side (got ' + room.join(',') + ' px at ' + innerWidth + ' px)'); }
          else bad('key test: the gauge panel did not open'); }
        TLGAME.close(); await sleep(100);
        /* on a phone the number pad leaves room for the world (review 15 #19, G-E1X: the panel took most of the screen): keys 48 to 58 px tall, the pad at most 45% of the screen */
        TLGAME.register({ id: 'padhtest', name: 'Pad height test', answer: () => '2', show: () => ({ text: '1 + 1', say: '' }), howTo: () => ({ steps: ['a', 'b'], example: 'c' }), world: {} });
        TLGAME.open('padhtest', { from: 'test' });
        if (await waitFor(() => Q('#tlg [data-tlg="play"]'))) { tap('[data-tlg="play"]');
          if (await waitFor(() => Q('#tlg .tlg-pad [data-tlg="k"][data-k="1"]'))) { await sleep(100); const kh = Q('#tlg .tlg-pad [data-tlg="k"][data-k="1"]').getBoundingClientRect().height, ph = Q('#tlg .tlg-pad').getBoundingClientRect().height;
            if (innerWidth < 600 && (kh < 48 || kh > 58 || ph > innerHeight * 0.45)) bad('a phone\'s number pad leaves room for the world: keys 48-58 px, the pad at most 45% of the screen (keys ' + Math.round(kh) + ' px, pad ' + Math.round(ph) + ' of ' + innerHeight + ' px)'); }
          else bad('pad height test: the number pad did not open'); }
        TLGAME.close(); await sleep(100);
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
        if (!foot.querySelector('[data-tlgdoor="sky"][data-skill="MATH.OPS.L03.03"]')) bad('the lesson door carries the lesson\'s skill, so the game opens that rung (master prompt 1.5)');
        { const rv = { levels: [{ id: 'A1', skill: 'MATH.OPS.L03.03', state: 'mastered' }, { id: 'A2', skill: 'MATH.OPS.L03.03', state: 'working' }, { id: 'M1', skill: 'MATH.OPS.L04.04', state: 'new' }, { id: 'M4', skill: 'MATH.OPS.L04.05', state: 'new' }] };
          if (TLGAME.rungLevel(rv, 'MATH.OPS.L03.03') !== 'A2' || TLGAME.rungLevel(rv, 'MATH.OPS.L04.04') !== '' || TLGAME.rungLevel({ levels: [rv.levels[0]] }, 'MATH.OPS.L03.03') !== 'A1')
            bad('from a lesson the game opens that rung\'s level he may play: the one he works on, else one he finished; never one he has not reached'); }
        /* C-FLOW: the game IS the lesson's second half: TLGAME.half names it, the lesson drops its YOU DO Try its, and no quiet door follows */
        if (TLGAME.half('MATH.OPS.L03.03') !== 'sky' || TLGAME.half('READ.FLU.L05.03') !== '') bad('C-FLOW: TLGAME.half names the game that is a lesson\'s second half (got ' + TLGAME.half('MATH.OPS.L03.03') + ')');
        if (!window.OB || !OB.halfSetup) bad('C-FLOW: the lesson player (OneBite.html) must offer OB.halfSetup'); else { const mk = () => ({ id: 'MATH.OPS.L03.03', ob: { bite: { band: 'E45' }, flow: [{ k: 'hook' }, { k: 'try', i: 0, help: [] }, { k: 'learn', i: 0 }, { k: 'learn', i: 1 }, { k: 'try', i: 1, help: [] }, { k: 'try', i: 2, help: [2] }, { k: 'try', i: 3, help: [] }, { k: 'check' }] } });
          const p1 = mk(); OB.halfSetup(p1); const sh = p1.ob.flow.map(x => x.k + (x.i != null ? x.i : '')).join(' ');
          if (p1.ob.half !== 'sky' || sh !== 'hook try0 learn0 learn1 try1 learn2 check') bad('C-FLOW: with a game, the lesson plays review, I do, we do and Show me; the YOU DO Try its are skipped and their help cards stay (got ' + sh + ')');
          const p2 = mk(); p2.ob.retry = true; OB.halfSetup(p2); if (p2.ob.flow.length !== 8 || p2.ob.half !== 'sky') bad('C-FLOW: the re-teach plays every Try it, then the game');
          const p3 = mk(); p3.ob.bite.band = 'K1'; OB.halfSetup(p3); if (p3.ob.half || p3.ob.flow.length !== 8) bad('C-FLOW: a K-1 lesson keeps its own YOU DO');
          const p4 = mk(); p4.id = 'READ.FLU.L05.03'; OB.halfSetup(p4); if (p4.ob.half || p4.ob.flow.length !== 8) bad('C-FLOW: a lesson no game covers keeps its own YOU DO'); }
        foot.innerHTML = ''; A.res = { id: 'MATH.OPS.L03.03', outcome: 'mastered', half: 'sky' }; await sleep(900);
        if (foot.querySelector('[data-tlgdoor]')) bad('C-FLOW: after the game played as the second half, the Done screen has no extra game door');
        foot.innerHTML = ''; A.res = { id: 'READ.FLU.L05.03', outcome: 'mastered' }; await sleep(900);
        if (foot.querySelector('[data-tlgdoor]')) bad('a lesson no game covers must not offer a practice game');
        if (TLGAME.gameFor('MATH.OPS.L04.04') !== 'sky' || TLGAME.gameFor('READ.FLU.L05.03') !== '') bad('the core names the game that practises a lesson (TLGAME.gameFor; master prompt 1.4)');
        if (!TLGAME.practises('MATH.OPS.L04.04') || TLGAME.practises('MATH.OPS.L04.02') || TLGAME.practises('READ.FLU.L05.03')) bad('TLGAME.practises names exactly the skills a game masters');
        if (window.TLREVIEW) { const d0 = Math.floor(Date.now() / 864e5) - 1, fake = { skills: { 'MATH.OPS.L04.04': { m: 1 }, 'MATH.OPS.L03.01': { m: 1 } }, rv: { 'MATH.OPS.L04.04': [1, d0, 1], 'MATH.OPS.L03.01': [1, d0, 1] } };
          const dd = TLREVIEW.due(fake); if (dd.indexOf('MATH.OPS.L04.04') >= 0 || dd.indexOf('MATH.OPS.L03.01') < 0) bad('the Daily Mix leaves out a skill a game keeps strong and keeps the others (got ' + JSON.stringify(dd) + ')'); }
        foot.remove(); A.view = 'hub'; A.res = null;
        A.st.grade = 1; if (TLGAME.open('sky')) { bad('a Grade 1 boy must not get The Sky Bridges'); TLGAME.close(); }
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
      finally { try { TLGAME.close(); } catch (e) {} A.st = KEEP.st; A.view = KEEP.view; A.res = KEEP.res; SRV.token = KEEP.tok; window.google.script.run = KEEP.run; try { render(); } catch (e) {} }
      return out;
    }, view);
    r.bad.forEach(m => fails.push(at + m));
  }
  try { (await harbourPage(pg)).forEach(m => fails.push(m)); } catch (e) { fails.push('harbour page check crashed: ' + String(e).slice(0, 200)); }
  pg.off('console', onCon); if (hookErr.length) fails.push('games page: a game hook threw while the games were played (the core caught it and logged "TLGAME hook"): ' + hookErr.slice(0, 3).join(' | ')); else oks.push('games page: no game hook threw while the games were played');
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
    const ctx = { window: { TLGAME: { has: () => false, register: o => { reg = o; }, state: () => ({ view: { levels: view.levels } }) } }, setInterval: () => 0, document: {}, Math, Number, String, JSON };
    try { vm.runInNewContext(src, ctx); } catch (e) { fails.push('harbour: GameHarbourUI.html did not run: ' + e.message); }
    if (reg) { let n = 0; const wrong = []; view.levels.forEach(l => l.items.forEach((d, i) => { n++; const a = String(reg.answer(l, d)); if (a !== view.key[l.id][i]) wrong.push(l.id + ' ' + JSON.stringify(d) + ': page ' + a + ', server ' + view.key[l.id][i]); }));
      const give = []; view.levels.forEach(l => l.items.forEach((d, i) => { const a = view.key[l.id][i], A = Number(a) < 0 ? '−' + a.slice(1) : a, h0 = reg.howTo({ lv: l.id, d: d, op: l.op, a: a }), st = (h0.steps || []).slice(0, -1).concat([0, 1, 2, 3, 4].map(() => String(reg.howTo({ lv: l.id, d: d, op: l.op, a: a }).example || '').replace(/ So [^]*$/, ''))).join(' | ');   /* the worked example too (5 draws): its inner 'Like this' must not state his answer; its last 'So ...' is the example's own fact */
        if (new RegExp('(=|is) ' + A.replace(/[.]/g, '\\.') + '([^0-9]|$)').test(st)) give.push(l.id + ' ' + JSON.stringify(d) + ': ' + st); }));
      if (give.length) fails.push('harbour: How to do it must never say the answer of his own item (' + give.length + ', e.g. ' + give.slice(0, 2).join('; ') + ')');
      if (wrong.length) fails.push('harbour: the page and the server must agree on every answer (' + wrong.length + ' of ' + n + ' differ, e.g. ' + wrong.slice(0, 3).join('; ') + ')');
      /* every item can be answered with its move: the crane's load reaches the answer on the arm (ten-thousands to thousandths), the depth line
         (-30 to 30) holds the answer, the gauge holds the decimal or the hundredths, the cents are 1-99 */
      const cant = []; view.levels.forEach(l => l.items.forEach((d, i) => { const a = Number(view.key[l.id][i]), it = { lv: l.id, d: d, op: l.op };
        if (l.op === '×' || l.op === '÷') { const ld = reg.slide(it), len = ld.digits.length; let ok = false; for (let at = -3; at + len - 1 <= 4; at++) if (Math.abs(Number(ld.digits) * Math.pow(10, at) - a) < 1e-9 * Math.max(1, a)) ok = true; if (!ok) cant.push(l.id + ' ' + JSON.stringify(d)); }
        else if (l.op === '+' || l.op === '-') { const st = reg.step(it); if (a < st.min || a > st.max || st.start < st.min || st.start > st.max) cant.push(l.id + ' ' + JSON.stringify(d)); }
        else if (l.op === 'f.' || l.op === 'h') { const f = reg.fill(it), k = f.count ? a : Math.round(a / f.step); if (!(k >= 0 && k <= Math.round((f.max - f.min) / f.step)) || (!f.count && Math.abs(k * f.step - a) > 1e-9)) cant.push(l.id + ' ' + JSON.stringify(d)); }
        else if (l.op === 'm') { if (!(a >= 0 && Math.abs(a * 100 - Math.round(a * 100)) < 1e-9 && (d[1] < 100 || (a === Math.round(a) && a < 100)) && reg.inputFor(it) === 'pad')) cant.push(l.id + ' ' + JSON.stringify(d)); }   /* bills, dimes and pennies to dollars: typed, whole cents */ }));
      if (cant.length) fails.push('harbour: every item must be answerable with its move (' + cant.length + ' are not, e.g. ' + cant.slice(0, 3).join('; ') + ')'); } }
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
      /* answer with the move the round shows (the core's inputs): the pad, the gauge or depth line (step keys), the crane's load (slide) or the cents */
      const kd = k0 => document.dispatchEvent(new KeyboardEvent('keydown', { key: k0, bubbles: true }));
      const answer = (miss) => { const R = TLGAME.state().round, a = String(R.item.a);
        if (R.line) { const L = R.line, want = L.count ? Number(a) : Math.round((Number(a) - L.min) / L.step); let g0 = 0; while (TLGAME.state().round.line.k !== want && g0++ < 1200) kd(TLGAME.state().round.line.k < want ? 'ArrowUp' : 'ArrowDown');
          if (TLGAME.state().round.line.k !== want) bad(R.input + ': could not reach ' + a); if (miss) kd(want < L.n ? 'ArrowUp' : 'ArrowDown'); kd('Enter'); return; }
        if (R.slide) { for (let g0 = 0; g0 < 9 && Number(TLGAME.state().round.typed) < Number(a); g0++) kd('ArrowLeft'); for (let g0 = 0; g0 < 9 && Number(TLGAME.state().round.typed) > Number(a); g0++) kd('ArrowRight');
          if (Number(TLGAME.state().round.typed) !== Number(a)) bad('slide: the load could not spell ' + a + ' (got ' + TLGAME.state().round.typed + ')'); if (miss) { const t0 = TLGAME.state().round.typed; kd('ArrowLeft'); if (TLGAME.state().round.typed === t0) kd('ArrowRight'); } kd('Enter'); return; }
        if (R.coins) { const n = Number(a) + (miss ? 1 : 0); for (let i = 0; i < Math.floor(n / 10); i++) kd('1'); for (let i = 0; i < n % 10; i++) kd('2'); if (TLGAME.state().round.typed !== String(n)) bad('cents: laid out ' + TLGAME.state().round.typed + ' for ' + n); kd('Enter'); return; }
        typeAns(miss ? Number(a) + 1 : a); };
      const playRound = async (wrongFirst) => { let g = 0, k = 0; while (TLGAME.state() && TLGAME.state().round && g++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play');
          const R = TLGAME.state().round; if (!R) break; const miss = wrongFirst && k++ === 0; answer(miss); await sleep(miss ? 2400 : 330); }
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
        { const R0 = TLGAME.state().round, want = { 'f.': 'fill', h: 'fill', m: 'pad', '×': 'slide', '÷': 'slide', '+': 'step', '-': 'step' }[R0.item.op];   /* the first item may be a review from an earlier level; D3 (m): he reads the tray and writes the total in dollars (G-E1X design, 2026-12-11) */
          if (R0.input !== want) bad('each item uses its own move (' + R0.item.lv + ' should be ' + want + ', got ' + R0.input + ')');
          if (R0.input === 'step' && (!Q('#tlg .tlg-line .tlg-lsvg') || document.querySelectorAll('#tlg .tlg-line [data-tlg="ln"]').length !== 5)) bad('the Ice Channel steps the boat on the depth line (the line, four step keys and Check)'); }
        fits('#tlg .tlg-pad', 'the depth line and its keys'); fits('#tlg .tlg-card', 'the question card');
        if (document.documentElement.scrollWidth > innerWidth + 1) bad('the game makes the page scroll sideways');
        let R = TLGAME.state().round; if (!R || R.lv !== 'I1') bad('the round must be the Ice Channel level I1 (got ' + (R && R.lv) + ')');
        tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps'));
        const stp = [...document.querySelectorAll('#tlg .tlg-steps li')].map(e => e.textContent); if (stp.length < 2 || !Q('#tlg .tlg-ex') || (/^I/.test(R.item.lv) && !/depth line/.test(stp.join(' ')))) bad('How to do it for integers: steps on the depth line and a worked example (got ' + JSON.stringify(stp) + ')');
        tap('[data-tlg="unhow"]'); await waitFor(() => TLGAME.state().screen === 'play' && Q('#tlg .tlg-pad'));
        R = TLGAME.state().round; answer(true);
        if (!(await waitFor(() => Q('#tlg .tlg-why svg'), 1500))) bad('a miss must show the picture of why (the depth line)');
        await sleep(2400);
        if (!(await playRound(false))) bad('20 right integers (stepped on the depth line, some below zero) must end the round');
        const ps = out.saves.find(x => x.mode === 'play'); if (!ps || !ps.answers.some(x => /^-/.test(x.g))) bad('a negative answer must reach the server with its minus sign');
        if (golds() !== 1) bad('the end card has exactly one gold button (got ' + golds() + ')');
        TLGAME.close(); await sleep(100);
        /* 2. the Crane Docks, decimals: answers typed with the point key */
        if (innerWidth > 1000) {
          at('K4'); out.saves.length = 0; TLGAME.open('harbour', { from: 'test' }); await waitFor(() => Q('#tlg [data-tlg="play"]'));
          tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
          R = TLGAME.state().round; if (R && /^K/.test(R.item.lv) && !R.slide) bad('the Crane Docks slide the load of digits along the arm');
          if (R && /^K/.test(R.item.lv)) { answer(true); if (!(await waitFor(() => Q('#tlg .tlg-why svg'), 1500))) bad('a decimal miss must show the place-value picture'); await sleep(2400); }
          if (!(await playRound(false))) bad('20 decimals spelled by the sliding load must end the round');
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
