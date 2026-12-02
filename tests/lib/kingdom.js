/* MY KINGDOM (Games Sprint row G-META, docs/games/designs/G-META.md): the map that ties every practice game together.
   server(): on the real server code with MADE-UP boys only (src/GameKingdom.js gcKingdom over src/GameCore.js):
             - a new boy sees the Sky Bridges island asleep, every region with no live game in mist and unnamed;
             - only a MASTERED level lights a lantern; placed or built only wakes a chapter; a chapter is alive when every level is mastered;
             - "fresh" lists what came alive since his last look, once; the day streak counts school days (Shabbos skipped);
             - staff looking change nothing; a Kindergarten or Grade 1 boy is refused; it never pays money.
   page(pg):  a made-up boy opens My Kingdom: one gold button (his next step), the moment for a fresh mastery, the island's card and its
             Play button (opens the game), a misty island has no name, it fits 1366 and 390 px; the core's map has the quiet My Kingdom door. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');

function server() {
  const fails = [], oks = [], f = m => fails.push('kingdom (server): ' + m), BOOK = 'SELFTEST_GK1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTGK01', 'Made-up Boy K', '7521', 'grade 4'], ['TESTGK02', 'Made-up Boy L', '7522', 'grade 1']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'gksalt' + i; row[6] = H('gksalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_gk-staff', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'GKT',name:'Made-up Rebbe',role:'head'}}), 600)", rt.ctx);
  const A = res('msSignInFast', '7521'), B = res('msSignInFast', '7522');
  if (!A || !A.token || !B || !B.token) return { fails: fails.concat('kingdom (server): the made-up boys could not sign in'), oks };
  const SID = 'TESTGK01', setDay = d => vm.runInContext('gcDay_ = function () { return ' + JSON.stringify(d) + '; }', rt.ctx);
  const put = (lv) => vm.runInContext('(function(){ var st = gcState_(' + JSON.stringify(SID) + ', "sky"); ' + Object.keys(lv).map(k => 'st.lv[' + JSON.stringify(k) + '] = { s: ' + JSON.stringify(lv[k]) + ' };').join(' ') + ' st.placed = true; gcPutState_(' + JSON.stringify(SID) + ', "sky", st); })()', rt.ctx);
  const playDay = (d) => vm.runInContext('(function(){ var st = gcState_(' + JSON.stringify(SID) + ', "sky"); st.days[' + JSON.stringify(d) + '] = { r: 1, ms: 60000 }; gcPutState_(' + JSON.stringify(SID) + ', "sky", st); })()', rt.ctx);
  const money = () => ev("moneyRowsFor_('" + SID + "')").reduce((a, r) => a + r.cents, 0);
  const bridges = v => (v.regions || []).find(r => r.id === 'bridges') || {};
  setDay('2026-12-03');
  const cents0 = money();

  /* 1. K-1 refused; another boy's kingdom refused */
  const k1 = res('gcKingdom', B.token, 'TESTGK02'); if (!k1 || k1.ok !== false || k1.why !== 'k1') f('a Grade 1 boy must be refused (got ' + JSON.stringify(k1).slice(0, 120) + ')');
  const other = res('gcKingdom', A.token, 'TESTGK02'); if (!other || !other.error) f('a boy may not read another boy\'s kingdom');

  /* 2. a new boy: the Sky Bridges asleep, 6 chapter parts, 0 of 20 lit; regions with no live game unnamed */
  const v0 = res('gcKingdom', A.token, SID), b0 = bridges(v0);
  if (!v0.ok || !b0.live || b0.parts.length !== 6 || b0.parts.some(p => p.state !== 'asleep') || b0.lit !== 0 || b0.of !== 20) f('a new boy sees the Sky Bridges asleep: 6 chapters, 0 of 20 lanterns (got ' + JSON.stringify(b0).slice(0, 200) + ')');
  const dark = (v0.regions || []).filter(r => !r.live); if (dark.length < 6 || dark.some(r => r.name || r.parts)) f('a region with no live game is in mist with no name (got ' + JSON.stringify(dark).slice(0, 160) + ')');
  if (!v0.first || (v0.fresh || []).length) f('the first look says first and has nothing fresh');
  if (!v0.next || v0.next.game !== 'sky') f('his next step is The Sky Bridges (got ' + JSON.stringify(v0.next) + ')');

  /* 3. placed and built only wake; a mastered level lights one lantern; a whole chapter mastered is alive */
  put({ A1: 'placed', A2: 'built', S1: 'mastered' });
  const v1 = res('gcKingdom', A.token, SID), b1 = bridges(v1), c1 = b1.parts[0], c2 = b1.parts[1];
  if (c1.state !== 'waking' || c1.lit !== 0) f('placed and built levels wake a chapter but light nothing (got ' + JSON.stringify({ s: c1.state, lit: c1.lit }) + ')');
  if (c2.state !== 'waking' || c2.lit !== 1 || b1.lit !== 1 || v1.light.lit !== 1) f('one mastered level lights one lantern (got ' + JSON.stringify({ s: c2.state, lit: c2.lit, all: b1.lit }) + ')');
  if (!(v1.fresh || []).some(x => x.what === 'lantern' && x.name === 'Take away within 10')) f('a level mastered since his last look is fresh (got ' + JSON.stringify(v1.fresh) + ')');
  const v1b = res('gcKingdom', A.token, SID); if ((v1b.fresh || []).length) f('fresh shows once, not on the next look (got ' + JSON.stringify(v1b.fresh) + ')');
  put({ S2: 'mastered' });
  const v2 = res('gcKingdom', A.token, SID), c2b = bridges(v2).parts[1];
  if (c2b.state !== 'alive' || !(v2.fresh || []).some(x => x.what === 'landmark' && x.name === 'The River Gorge') || v2.fresh[0].what !== 'landmark') f('a chapter with every level mastered is alive, and its landmark is fresh first (got ' + JSON.stringify({ s: c2b.state, fresh: v2.fresh }) + ')');

  /* 4. staff looking change nothing */
  put({ M1: 'mastered' });
  const sv = res('gcKingdom', 'gk-staff', SID); if (!sv || !sv.ok || !sv.fresh.some(x => x.name === 'Times 0 and 1')) f('staff may look and see what is fresh (got ' + JSON.stringify(sv).slice(0, 160) + ')');
  const kv = res('gcKingdom', A.token, SID); if (!kv.fresh.some(x => x.name === 'Times 0 and 1')) f('a staff look must not use up the boy\'s fresh moment');

  /* 5. the day streak: school days in a row, Shabbos skipped (Fri 2026-12-04, Sun 12-06, Mon 12-07) */
  ['2026-12-03', '2026-12-04', '2026-12-06', '2026-12-07'].forEach(playDay); setDay('2026-12-07');
  const sk = res('gcKingdom', A.token, SID); if (sk.streak !== 4 || sk.today.rounds !== 1) f('the day streak counts school days in a row, Shabbos skipped (got streak ' + sk.streak + ', today ' + JSON.stringify(sk.today) + ')');
  setDay('2026-12-08'); const sk2 = res('gcKingdom', A.token, SID); if (sk2.streak !== 4 || sk2.today.rounds !== 0) f('a streak still counts until today is over (got ' + sk2.streak + ')');
  setDay('2026-12-10'); const sk3 = res('gcKingdom', A.token, SID); if (sk3.streak !== 0) f('a missed school day ends the streak (got ' + sk3.streak + ')');

  /* 6. never money */
  if (money() !== cents0) f('My Kingdom must never pay money');

  if (!fails.length) oks.push('kingdom (server): the Sky Bridges island wakes on placed or built and lights a lantern only on mastery, a chapter mastered is alive, fresh shows once (staff looks keep it), the streak skips Shabbos, unnamed mist for regions with no game, K-1 refused, no money');
  return { fails, oks };
}

module.exports = { server };
