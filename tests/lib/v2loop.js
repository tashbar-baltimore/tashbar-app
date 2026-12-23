/* THE LOOP'S TEACHER SIDE FOR 2.0 (src/V2Loop.js; TEACH-PRACTICE-DEEPEN F7), on the real server code with MADE-UP people only:
     - a 2.0 boy's page records a send-back (a game, the same mistake twice) and a stuck check (a lesson, not passed after the teaching again);
     - a stuck note names the lesson's skill from the server's own list, never the page's word; unknown kinds and pages are refused;
     - the same note sent twice in a minute is kept once; a day holds at most V2L.DAY_MAX notes per boy;
     - staff see today's notes, one row per boy and skill, stuck first; a boy and a parent cannot read them;
     - no money moves (1.0's and 2.0's ledgers stay empty);
     - both calls are on API_ALLOW; the teacher's "Needs me now" asks v2Now, and the stage sends the notes;
     - the comeback (F5): a passed skill comes back 1, 3, 7, 14 and 28 days later (v2Comeback); right with no help moves him on; a miss
       or a helped answer starts again from 1 day; a skipped day keeps it due; a miss tells his teacher; his teacher sees every comeback.
   Returns { fails, oks }. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), R = path.join(ROOT, 'server') + '/';
const { createRuntime } = require(R + 'runtime.js');

module.exports = function v2loop() {
  const fails = [], oks = [], f = m => fails.push('2.0 loop: ' + m), ok = m => oks.push(m), BOOK = 'SELFTEST_V2L1';
  const MADE = [1, 2].map(n => ({ id: 'made-up-pv' + n, title: 'Made-up Lesson ' + n, subject: 'MATH', page: 'g2-math/pv' + n + '.html', rung: '/g2-math/pv' + n + '.html', game: 'yard', gameRung: 'MADE.UP.' + n, approvedBy: 'Made-up', approvedAt: '2026-12-20' }));
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK, V2B_TEST_APPROVED: JSON.stringify(MADE) } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const put = (tok, o) => vm.runInContext("CacheService.getScriptCache().put('ms_tok_" + tok + "', " + JSON.stringify(JSON.stringify(o)) + ', 600)', rt.ctx);
  put('v2l-staff', { role: 'staff', sid: null, pid: null, staff: null, who: { id: 'V2LT', name: 'Made-up Rebbe', role: 'head' } });

  { const allow = ev('API_ALLOW'), miss = ['v2LoopNote', 'v2Now'].filter(n => allow.indexOf(n) < 0);
    if (miss.length) f(miss.join(', ') + ' must be on API_ALLOW'); else ok('v2LoopNote and v2Now are on API_ALLOW'); }
  { const idx = fs.readFileSync(path.join(ROOT, 'v2/app/index.html'), 'utf8'), sv = fs.readFileSync(path.join(ROOT, 'v2/app/stage/server.js'), 'utf8'),
      pv = fs.readFileSync(path.join(ROOT, 'v2/app/stage/pv.js'), 'utf8'), gk = fs.readFileSync(path.join(ROOT, 'v2/app/stage/game-kit.js'), 'utf8');
    if (!/api\('v2Now'\)/.test(idx)) f('the teacher\'s "Needs me now" must ask v2Now');
    else if (!/'v2LoopNote'/.test(sv)) f('stage/server.js must send v2LoopNote');
    else if (!/PV\.log\.stuck = true; if \(window\.TLS && TLS\.note\) TLS\.note\('stuck'/.test(pv)) f('pv.js must send a stuck check to the server');
    else if (!/TLS\.note\('back'/.test(gk)) f('game-kit.js must send a send-back to the server');
    else ok('the stage sends send-backs and stuck checks; the teacher\'s "Needs me now" shows them'); }

  const first = vm.runInContext('V2_LADDER', rt.ctx), lv = {}; first.forEach(S => { lv[S.key] = S.key === 'MATH' ? '/g2-math/pv1.html' : 'none'; });
  const boys = [['Made', 'U', '7391'], ['Also', 'M', '6284']].map(([fn, li, code]) => {
    const up = res('v2bSignUp', 'v2l-staff', { first: fn, lastInitial: li, grade: 2, code, levels: lv });
    if (!up || !up.ok) { f('a made-up 2.0 boy could not be signed up: ' + JSON.stringify(up)); return null; }
    return res('msSignInCode', code, 'v2');
  });
  if (!boys[0] || !boys[1] || boys[0].role !== 'kid2') { f('the made-up boys could not sign in'); return { fails, oks }; }
  const [A, B] = boys;
  vm.runInContext("gcDay_ = function () { return globalThis.__v2lDay || '2026-12-21'; }", rt.ctx);
  rt.ctx.__v2lNow = Date.parse('2026-12-21T15:00:00Z'); vm.runInContext('gcNow_ = function () { return globalThis.__v2lNow; };', rt.ctx);
  const tick = ms => { rt.ctx.__v2lNow += ms; };
  const rows = () => ev("v2lRows_()");

  /* a stuck check: the skill is the server's lesson id, whatever the page says */
  let r = res('v2LoopNote', A.token, A.sid, '/g2-math/pv2.html', { kind: 'stuck', skill: 'FAKE.SKILL' });
  if (!r || !r.ok || rows().length !== 1 || rows()[0].skill !== 'made-up-pv2' || rows()[0].kind !== 'stuck') f('a stuck check is kept with the lesson\'s own skill (got ' + JSON.stringify(r) + ' ' + JSON.stringify(rows()) + ')');
  else ok('a stuck check is kept, named by the server\'s lesson, not the page\'s word');
  /* two send-backs from a game; the same one again within a minute is kept once */
  tick(5000); res('v2LoopNote', A.token, A.sid, '/games/yard/', { kind: 'back', skill: 'MADE.UP.1', what: 'carry' });
  tick(5000); r = res('v2LoopNote', A.token, A.sid, '/games/yard/', { kind: 'back', skill: 'MADE.UP.1', what: 'carry' });
  tick(70000); res('v2LoopNote', A.token, A.sid, '/games/yard/', { kind: 'back', skill: 'MADE.UP.1', what: 'carry' });
  if (!r || !r.again || rows().length !== 3) f('the same send-back twice in a minute is kept once; a minute later it counts again (rows ' + rows().length + ')');
  else ok('a resend within a minute is kept once; a new send-back later counts');
  /* refused: an unknown kind, a page that is not a 2.0 page, a stuck note for a lesson not on the list, another boy's id */
  const bad = [
    res('v2LoopNote', A.token, A.sid, '/g2-math/pv1.html', { kind: 'paid' }),
    res('v2LoopNote', A.token, A.sid, 'https://elsewhere.example/x', { kind: 'back' }),
    res('v2LoopNote', A.token, A.sid, '/g9-math/nope.html', { kind: 'stuck' }),
    res('v2LoopNote', A.token, B.sid, '/games/yard/', { kind: 'back' })];
  if (bad.some(x => !x || !x.error) || rows().length !== 3) f('an unknown kind, a strange page, an unlisted lesson and another boy\'s id are refused (' + JSON.stringify(bad) + ')');
  else ok('an unknown kind, a strange page, an unlisted lesson and another boy\'s id are refused');
  /* review 2026-12-21: a skill not on the server's list (e.g. "constructor", which broke the teacher's list) is kept blank */
  tick(61000); res('v2LoopNote', A.token, A.sid, '/games/yard/', { kind: 'back', skill: 'constructor', what: 'x' });
  if (rows().slice(-1)[0].skill !== '') f('a send-back skill not on the server\'s list must be kept blank (got ' + rows().slice(-1)[0].skill + ')');
  else ok('a send-back skill not on the server\'s list is kept blank'); vm.runInContext("(function(){var sh=msBook_().getSheetByName(V2L.TAB);sh.deleteRow(sh.getLastRow());})()", rt.ctx);
  /* staff looking: nothing kept */
  r = res('v2LoopNote', 'v2l-staff', null, '/games/yard/', { kind: 'back' });
  if (!r || !r.look || rows().length !== 3) f('staff looking at a page leave no note'); else ok('staff looking at a page leave no note');
  /* a day's limit */
  const MAX = ev('V2L.DAY_MAX');
  for (let i = 0; i < MAX + 5; i++) { tick(1000); res('v2LoopNote', B.token, B.sid, '/games/yard/', { kind: 'back', skill: 'MADE.UP.2', what: 'k' + i }); }
  if (rows().filter(x => x.bid === B.sid).length !== MAX) f('one boy keeps at most ' + MAX + ' notes a day'); else ok('one boy keeps at most ' + MAX + ' notes a day');

  /* the teacher's list: today, one row per boy and skill, stuck first */
  const now = res('v2Now', 'v2l-staff');
  const a1 = now && now.list && now.list.filter(x => x.sid === A.sid);
  if (!now || !now.list || now.list[0].kind !== 'stuck' || now.list[0].sid !== A.sid || now.list[0].title !== 'Made-up Lesson 2'
    || !a1.some(x => x.skill === 'MADE.UP.1' && x.kind === 'checkin' && x.n === 2 && x.title === 'Made-up Lesson 1') || !now.list.every(x => x.v2 && /\.$/.test(x.name)))
    f('staff see today\'s notes, one row per boy and skill, stuck first (got ' + JSON.stringify(now).slice(0, 400) + ')');
  else ok('staff see today\'s notes: "' + now.list[0].name + '" stuck on ' + now.list[0].title + ', sent back twice on Made-up Lesson 1; stuck first');
  rt.ctx.__v2lDay = '2026-12-22';
  const tomorrow = res('v2Now', 'v2l-staff'); rt.ctx.__v2lDay = null;
  if (!tomorrow || !tomorrow.list || tomorrow.list.length) f('the next day starts empty'); else ok('the next day starts empty');
  /* a boy cannot read the list */
  r = res('v2Now', A.token);
  if (!r || !r.error) f('a boy cannot read the teacher\'s list'); else ok('a boy cannot read the teacher\'s list');
  /* no money */
  const m2 = ev("v2mRows_(V2M.TAB).length");
  if (m2 !== 0) f('the loop must not pay (V2_Money has ' + m2 + ' rows)'); else ok('no money moves');

  /* THE COMEBACK (F5; HoS 2026-12-22: next day, then spaced, moved by mastery): a passed skill comes back 1, 3, 7, 14 and 28 days after
     its pass; a window he has not played stays due; right with no help moves him on; a miss or a helped answer starts again from 1 day */
  vm.runInContext("v2mPost_('" + A.sid + "', 'lesson', 1000, 'g2-math/pv1:pass', 'made-up pass', 'g2-math/pv1', '2026-12-01')", rt.ctx);
  vm.runInContext("v2mPost_('" + A.sid + "', 'lesson', 1000, 'g2-math/pv2:pass', 'made-up pass', 'g2-math/pv2', '2026-11-01')", rt.ctx);
  const due = (day) => { rt.ctx.__v2lDay = day; const x = res('v2Comeback', A.token, A.sid); return x && x.due ? x.due.map(d => d.page + '@' + d.window).join(',') : JSON.stringify(x); };
  const done = (page, win, right, help) => res('v2ComebackDone', A.token, A.sid, page, win, right, help);
  const hist = (page) => (ev("v2mState_(v2mWho_('" + A.token + "', '" + A.sid + "').bid, 'CB')")[page] || {}).h || [];
  let d1 = due('2026-12-01');
  if (d1 !== 'g2-math/pv2@28') f('the day he passes, it does not come back yet; a lesson passed a month ago comes back once, its 4-week window (got ' + d1 + ')');
  else ok('the day he passes nothing comes back yet; a lesson passed a month ago comes back once (its 4-week window)');
  d1 = due('2026-12-02');
  if (d1 !== 'g2-math/pv2@28,g2-math/pv1@1') f('the next day the skill comes back (got ' + d1 + ')');
  else ok('the next day the skill comes back (1 day), oldest first, with its game and rung');
  /* the next-day proof: he misses the fresh item, gets a short model, then a DIFFERENT item right with help: a helped answer is not mastery */
  const notes0 = rows().length;
  r = done('/g2-math/pv1.html', 1, true, true);
  if (!r || !r.ok || r.mastered !== false) f('a right answer after help is not counted as mastery (got ' + JSON.stringify(r) + ')');
  else ok('a right answer after help (a coached answer) is not counted as mastery');
  d1 = due('2026-12-02');
  if (d1 !== 'g2-math/pv2@28') f('a played window is done for today (got ' + d1 + ')'); else ok('a played window is done for today');
  /* he skips a day: the review is still due */
  d1 = due('2026-12-04');
  if (d1 !== 'g2-math/pv2@28,g2-math/pv1@1') f('after help it comes back the next day, and a skipped day does not lose it (got ' + d1 + ')');
  else ok('after help it comes back again from 1 day; he skips a day and it is still due');
  /* this time a miss: it starts again from tomorrow, and his teacher gets a note */
  r = done('g2-math/pv1', 1, false, false);
  if (!r || !r.ok || r.mastered) f('a miss is not mastery (got ' + JSON.stringify(r) + ')');
  else if (rows().length !== notes0 + 1 || rows().slice(-1)[0].kind !== 'back' || !/came back after 1 day/.test(rows().slice(-1)[0].what)) f('a miss when a skill comes back is a note for his teacher');
  else ok('a miss when a skill comes back is a note for his teacher; a helped right answer is not');
  d1 = due('2026-12-05');
  if (d1 !== 'g2-math/pv2@28,g2-math/pv1@1') f('after a miss it comes back the next day (got ' + d1 + ')'); else ok('after a miss it comes back the next day');
  /* fresh mastery, with no help: the days move on (3, then 7) */
  r = done('g2-math/pv1', 1, true, false);
  if (!r || !r.ok || r.mastered !== true) f('right with no help is mastery (got ' + JSON.stringify(r) + ')'); else ok('right with no help is mastery');
  d1 = due('2026-12-06'); const d3 = due('2026-12-07');
  if (d1 !== 'g2-math/pv2@28' || d3 !== 'g2-math/pv2@28,g2-math/pv1@3') f('after mastery it waits for the 3-day window, counted from the miss (got ' + d1 + ' / ' + d3 + ')');
  else ok('after mastery it moves on to 3 days (then 7, 14, 28), counted from the last miss');
  r = done('g2-math/pv1', 3, true, false);
  d1 = due('2026-12-10'); const d7 = due('2026-12-11');
  if (d1 !== 'g2-math/pv2@28' || d7 !== 'g2-math/pv2@28,g2-math/pv1@7') f('3 days mastered: then 7 days (got ' + d1 + ' / ' + d7 + ')'); else ok('3 days mastered: next at 7 days');
  /* a late review: he is away 2 weeks; the latest window past covers the ones he missed, once */
  d1 = due('2026-12-25');
  if (d1 !== 'g2-math/pv2@28,g2-math/pv1@14') f('away two weeks: the latest window past comes back once (got ' + d1 + ')');
  else ok('a late review: away two weeks, the latest window past comes back once (it covers 7)');
  r = done('g2-math/pv1', 14, true, false);
  d1 = due('2026-12-25');
  if (d1 !== 'g2-math/pv2@28') f('a later window covers the earlier one he missed (got ' + d1 + ')'); else ok('a later window covers the earlier one he missed');
  /* his teacher sees every comeback he played */
  const h = hist('g2-math/pv1').map(x => x.win + (x.ok ? 'R' : 'X') + (x.help ? 'h' : '')).join(' ');
  if (h !== '1Rh 1X 1R 3R 14R') f('every comeback is kept for his teacher, with help marked (got ' + h + ')');
  else ok('every comeback he played is kept for his teacher, help marked (1Rh 1X 1R 3R 14R)');
  r = done('g2-math/pv2', 14, true, false);
  if (!r || r.ok) f('a window that is not due cannot be marked'); else ok('a window that is not due cannot be marked');
  rt.ctx.__v2lDay = null;
  if (res('v2Comeback', B.token, B.sid).due.length) f('another boy has nothing come back'); else ok('another boy has nothing come back');
  return { fails, oks };
};
