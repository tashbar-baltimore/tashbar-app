/* THE GAME DUEL (Games Sprint row G-E8, docs/games/designs/G-E8.md; src/GameDuel.js, src/Arena.js).
   server(): on the real server code with MADE-UP boys only:
   - every item of every level of every duel game makes a fair question: the game's own right answer is a choice exactly once, 2-3 wrong
     choices, none equal to the right answer (the same number or word), no negative numbers;
   - a boy sees only games he played and only the levels he reached, in the game's order; a Grade 1 boy sees none;
   - the server deals the duel (the page sends no right answer); a page that sends its own `game` to arOpen is ignored;
   - a guest who has not reached the level is not joined; one who has is joined; the server checks each answer;
   - a Game Duel pays no money and changes no game state. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');

function server() {
  const fails = [], oks = [], f = m => fails.push('game duel: ' + m), BOOK = 'SELFTEST_GD1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };

  /* 1. every item makes a fair question */
  const all = ev(`(function () { var bad = [], n = 0, games = gdGames_();
    games.forEach(function (g) { var G = GC_GAMES[g]; G.levels.forEach(function (lv) { if (!gdDealable_(G, lv)) return; gcItemsOf_(G, lv).list.forEach(function (d) { n++;
      var q = gdQ_(G, lv, d), right = gcRight_(G, lv.id, d), k = g + ' ' + lv.id + ' ' + JSON.stringify(d);
      if (!q) { if (G.duel(lv.id, d)) bad.push(k + ': no question'); else n--; return; }   /* a lock kind the game keeps out of duels (a flash lock) is skipped */
      if (q.o[q.a] !== right) bad.push(k + ': the right answer is not at a');
      if (q.o.length < 3 || q.o.length > 4) bad.push(k + ': ' + q.o.length + ' choices');
      if (q.o.filter(function (x) { return gcSame_(x, right) || String(x).toLowerCase() === String(right).toLowerCase(); }).length !== 1) bad.push(k + ': the right answer is a choice more than once');
      if (q.o.some(function (x) { return /^-\\d/.test(x); })) bad.push(k + ': a negative choice');
      if (!q.q || q.q.length > 200 || /\\*|_(?!__)/.test(q.q.replace(/___/g, ''))) bad.push(k + ': question text ' + JSON.stringify(q.q));
      if (!q.id) bad.push(k + ': no skill for evidence'); }); }); });
    return { n: n, games: games, bad: bad.slice(0, 8) }; })()`);
  if (all.games.indexOf('sky') < 0 || all.games.indexOf('tower') < 0) f('The Sky Bridges and The Word Tower must both have duels (got ' + all.games.join(', ') + ')');
  if (all.bad.length) f(all.bad.join('; '));
  else oks.push('game duel: all ' + all.n + ' items of ' + all.games.length + ' games make a fair question (the right answer once, no wrong one equal to it)');
  /* the Sky Bridges questions are true sums: the fact text, worked out, is the right answer */
  const sums = ev(`(function () { var G = GC_GAMES.sky, bad = [];
    G.levels.forEach(function (lv) { gcItemsOf_(G, lv).list.forEach(function (d) { var q = gdQ_(G, lv, d), t = q.q.replace('\\u2212', '-'), m = /^(\\d+) ([-+×÷]) (\\?|\\d+) = (\\?|\\d+)$/.exec(t);
      if (!m) { bad.push(lv.id + ' ' + q.q); return; } var a = +m[1], r = +q.o[q.a], x = m[3] === '?' ? r : +m[3], y = m[4] === '?' ? r : +m[4];
      var v = m[2] === '+' ? a + x : m[2] === '-' ? a - x : m[2] === '×' ? a * x : a / x; if (v !== y) bad.push(lv.id + ' ' + q.q + ' -> ' + r); }); });
    return bad.slice(0, 5); })()`);
  if (sums.length) f('a Sky Bridges duel question does not add up: ' + sums.join('; '));
  /* every Sky level and every Word Tower level but the two meaning levels can be dealt (N2 and F2 stay out until their wrong meanings match
     the right one's length: review 2026-12-08, issue 1354) */
  const deal = ev(`gdGames_().map(function (g) { var G = GC_GAMES[g]; return G.levels.filter(function (lv) { return !gdDealable_(G, lv); }).map(function (lv) { return g + ' ' + lv.id; }); }).reduce(function (a, b) { return a.concat(b); }, [])`);
  if (deal.join(',') !== 'tower N2,tower F2') f('only the Word Tower meaning levels N2 and F2 may stay out of duels (out now: ' + (deal.join(', ') || 'none') + ')');
  /* a word answer never gives itself away by length: in every dealt level the right answer is the single longest choice in at most 40% of
     its items (review 2026-12-08: the clue words' right meaning was the longest in up to 83%; on the new Tower, N2 and F2 in 47% and 92%) */
  const longest = ev(`(function () { var bad = []; gdGames_().forEach(function (g) { var G = GC_GAMES[g]; G.levels.forEach(function (lv) { if (!gdDealable_(G, lv)) return;
      var L = gcItemsOf_(G, lv).list, n = 0; L.forEach(function (d) { var q = gdQ_(G, lv, d); if (!q) return; var r = q.o[q.a]; if (!/^\\d+$/.test(r) && q.o.every(function (x, i) { return i === q.a || x.length < r.length; })) n++; });
      if (n > 0.4 * L.length) bad.push(g + ' ' + lv.id + ' ' + n + '/' + L.length); }); }); return bad; })()`);
  if (longest.length) f('the right word is the single longest choice too often: ' + longest.join('; '));
  else oks.push('game duel: no dealt level gives the right word away by its length (the meaning levels N2 and F2 held back until fixed)');
  /* the right answer's place among the numbers gives nothing away: over 5 deals of every Sky item, no place (smallest .. largest) holds it
     more than 40% of the time (review 2026-12-08: "right ±1, then ±2" always put it second) */
  const rank = ev(`(function () { var G = GC_GAMES.sky, rk = [0, 0, 0, 0], n = 0; for (var t = 0; t < 5; t++) G.levels.forEach(function (lv) { gcItemsOf_(G, lv).list.forEach(function (d) {
      var q = gdQ_(G, lv, d), s = q.o.map(Number).sort(function (x, y) { return x - y; }); rk[s.indexOf(Number(q.o[q.a]))]++; n++; }); }); return rk.map(function (x) { return x / n; }); })()`);
  if (rank.some(x => x > 0.4)) f('the right answer sits in the same place among the choices too often: ' + rank.map(x => Math.round(100 * x) + '%').join(' / '));
  else oks.push('game duel: the right answer\'s place among the numbers is spread out (' + rank.map(x => Math.round(100 * x) + '%').join(' / ') + ')');

  /* 2. made-up boys */
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTGD01', 'Made-up Host', '7521', 'grade 5'], ['TESTGD02', 'Made-up Guest', '7522', 'grade 4'], ['TESTGD03', 'Made-up Young', '7523', 'grade 1'], ['TESTGD04', 'Made-up Third', '7524', 'grade 6']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'gdsalt' + i; row[6] = H('gdsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  const A = res('msSignInFast', '7521'), B = res('msSignInFast', '7522'), Y = res('msSignInFast', '7523'), T = res('msSignInFast', '7524');
  if (!A || !A.token || !B || !B.token || !Y || !Y.token || !T || !T.token) return { fails: fails.concat('game duel: the made-up boys could not sign in'), oks };
  /* the host built the Sky Bridges up to Times 7 (A1..M6 built, on M7 now); the guest is on Times 3; the third boy built up to Times 8 */
  const put = (sid, upto) => vm.runInContext(`(function () { var G = GC_GAMES.sky, st = gcState_('${sid}', 'sky'), i = gcIdx_(G, '${upto}');
    G.levels.slice(0, i).forEach(function (lv) { st.lv[lv.id] = { s: 'built' }; }); st.days['2026-12-07'] = { f: 1 }; gcPutState_('${sid}', 'sky', st); })()`, rt.ctx);
  put('TESTGD01', 'M7'); put('TESTGD02', 'M4'); put('TESTGD04', 'M8');
  const before = ev("JSON.stringify(gcState_('TESTGD01','sky'))"), cents0 = ev("moneyRowsFor_('TESTGD01').concat(moneyRowsFor_('TESTGD04')).length");

  const L = res('arGameLevels', A.token), LY = res('arGameLevels', Y.token);
  const sky = L && L.games && L.games.filter(g => g.id === 'sky')[0];
  if (!sky || sky.levels.map(l => l.id).join(',') !== 'A2,A4,A3,A1,A5,A6,A7,S1,S2,FX,M1,M2,M3,M4,M5,M6,M7' || !sky.levels[16].now) f('the host sees exactly the Sky Bridges levels he reached, in order, M7 marked now (got ' + JSON.stringify(sky && sky.levels.map(l => l.id)) + ')');
  else if (L.games.some(g => g.id === 'tower')) f('a game he never played is not offered');
  else oks.push('game duel: a boy sees only the games he played and the levels he reached, in the game\'s order');
  if (!LY || !Array.isArray(LY.games) || LY.games.length) f('a Grade 1 boy gets no game duels');

  const no = res('arGameOpen', A.token, { game: 'sky', lv: 'M8' });
  if (!no || !no.error) f('a boy may not open a duel on a level he has not reached');
  const m = res('arGameOpen', A.token, { game: 'sky', lv: 'M7', av: '🦁' });
  if (!m || !m.code || m.n !== 10 || !m.game || m.game.id !== 'sky' || m.game.lv !== 'M7' || !/Times 7/.test(m.label)) return { fails: fails.concat('game duel: the host could not open a Times 7 duel (got ' + JSON.stringify(m).slice(0, 200) + ')'), oks };
  const LT = res('arGameOpen', A.token, { game: 'sky', lv: 'M7', mode: 'lightning' });
  const n7 = ev("gcItemsOf_(GC_GAMES.sky, GC_GAMES.sky.levels[gcIdx_(GC_GAMES.sky, 'M7')]).list.length");
  if (!LT || LT.n !== Math.min(20, n7) || LT.mode !== 'lightning') f('a Lightning game duel has 20 questions, or every item when the level has fewer (got ' + (LT && LT.n) + ' of ' + n7 + ')');
  const forged = res('arOpen', A.token, { subject: 'MATH', label: 'x', qs: [1, 2, 3, 4, 5].map(i => ({ q: 'q' + i, o: ['a', 'b'], a: 0 })), game: { id: 'sky', lv: 'D2' } });
  if (!forged || forged.error || forged.game) f('arOpen from a page must ignore a game it sends (got ' + JSON.stringify(forged && forged.game) + ')');

  const gNo = res('arJoin', B.token, m.code, '🐻');
  if (!gNo || !gNo.error || !/Times 7/.test(gNo.error)) f('a guest on Times 3 must not join a Times 7 duel (got ' + JSON.stringify(gNo).slice(0, 160) + ')');
  else oks.push('game duel: a guest who has not reached the level is told kindly and not joined');
  const gY = res('arJoin', Y.token, m.code, '🐻'); if (!gY || !gY.error) f('a Grade 1 boy must not join a game duel');
  const g = res('arJoin', T.token, m.code, '🐻');
  if (!g || g.error || g.state !== 'go') f('a guest who reached Times 7 joins (got ' + JSON.stringify(g).slice(0, 160) + ')');
  else {
    /* the answers are checked on the server against the game's own answer() */
    vm.runInContext(`(function () { var x = arGet_('${m.code}'); x.start = Date.now() - 4000; arPut_(x); })()`, rt.ctx);
    const right = ev(`arGet_('${m.code}').a`), qs = ev(`arGet_('${m.code}').qs`);
    const want = qs.map(q => { const t = /^(\d+) × (\d+) = \?$/.exec(q.q); return t ? String(+t[1] * +t[2]) : null; });
    if (want.some((w, i) => w === null || qs[i].o[right[i]] !== w)) f('every Times 7 duel answer is the real product (got ' + JSON.stringify(qs.map((q, i) => q.q + ' ' + q.o[right[i]])).slice(0, 200) + ')');
    if (qs.some(q => !/\b7\b/.test(q.q))) f('a Times 7 duel uses only Times 7 facts');
    const r0 = res('arAnswer', A.token, m.code, 0, right[0]), r1 = res('arAnswer', A.token, m.code, 1, (right[1] + 1) % qs[1].o.length);
    if (!r0 || r0.ok !== true || !r1 || r1.ok !== false) f('the server checks each duel answer (right then wrong: got ' + JSON.stringify([r0 && r0.ok, r1 && r1.ok]) + ')');
    for (let i = 2; i < 10; i++) res('arAnswer', A.token, m.code, i, right[i]);
    for (let i = 0; i < 10; i++) res('arAnswer', T.token, m.code, i, right[i]);
    const end = res('arPoll', A.token, m.code);
    if (!end || end.state !== 'done' || !end.res || end.res.hr !== 9 || end.res.gr !== 10) f('the duel ends with 9 and 10 right (got ' + JSON.stringify(end && end.res) + ')');
    else oks.push('game duel: two made-up boys played a Times 7 duel; the server dealt it and checked every answer');
  }
  if (ev("JSON.stringify(gcState_('TESTGD01','sky'))") !== before) f('a duel must not change his game state');
  if (ev("moneyRowsFor_('TESTGD01').concat(moneyRowsFor_('TESTGD04')).length") !== cents0) f('a duel pays no money');
  else oks.push('game duel: no money and no change to his game');
  return { fails, oks };
}
module.exports = { server };
if (require.main === module) { const r = server(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); }
