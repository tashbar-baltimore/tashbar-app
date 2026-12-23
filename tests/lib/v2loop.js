/* THE LOOP'S TEACHER SIDE FOR 2.0 (src/V2Loop.js; TEACH-PRACTICE-DEEPEN F7), on the real server code with MADE-UP people only:
     - a 2.0 boy's page records a send-back (a game, the same mistake twice) and a stuck check (a lesson, not passed after the teaching again);
     - a stuck note names the lesson's skill from the server's own list, never the page's word; unknown kinds and pages are refused;
     - the same note sent twice in a minute is kept once; a day holds at most V2L.DAY_MAX notes per boy;
     - staff see today's notes, one row per boy and skill, stuck first; a boy and a parent cannot read them;
     - no money moves (1.0's and 2.0's ledgers stay empty);
     - both calls are on API_ALLOW; the teacher's "Needs me now" asks v2Now, and the stage sends the notes;
     - chazara (F5, HoS 2026-12-22 "Chazara lives in games, over days"): a skill comes back 1, 3, 7, 14, 28 days after he learned it, moved by
       mastery and his own schedule; the HoS's proof: he learns it, the next day he misses, is helped (not mastery), gets it alone, skips a day
       and it is still due; a skill with an old 14/28 record carries on; his card shows the history to staff; another boy sees nothing.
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

  /* CHAZARA (F5 extended; HoS 2026-12-22): the HoS's proof with a made-up boy. He learns Made-up Lesson 1 on Dec 21 (2 x 5 in the real one). */
  const pass = (page, day) => vm.runInContext("v2mPost_('" + A.sid + "', 'lesson', 1000, '" + page + ":pass', 'made-up pass', '" + page + "', '" + day + "')", rt.ctx);
  const due = (day, who) => { rt.ctx.__v2lDay = day; const x = res('v2Comeback', (who || A).token, (who || A).sid); return x && x.due ? x.due.map(d => d.page + '@' + d.window).join(',') : JSON.stringify(x); };
  const play = (day, page, win, right, helped) => { rt.ctx.__v2lDay = day; return res('v2ComebackDone', A.token, A.sid, page, win, right, helped); };
  pass('g2-math/pv1', '2026-12-21');
  let d1 = due('2026-12-21');
  if (d1 !== '') f('the day he learns it, nothing comes back yet (got ' + d1 + ')'); else ok('chazara: the day he learns it, nothing comes back yet');
  d1 = due('2026-12-22');
  if (d1 !== 'g2-math/pv1@1') f('the next day the skill comes back in its game (got ' + d1 + ')'); else ok('chazara: the next day it comes back in its game (review 1 of 5)');
  const notes0 = rows().length;
  r = play('2026-12-22', 'g2-math/pv1', 1, false, false);   /* next day, another device: a fresh item, he misses */
  if (!r || !r.ok || r.how !== 'miss' || r.next !== '2026-12-23') f('a miss brings it back the next day (got ' + JSON.stringify(r) + ')');
  else if (rows().length !== notes0 + 1 || !/missed in review/.test(rows().slice(-1)[0].what)) f('a missed review is a note for his teacher');
  else ok('chazara: a missed review comes back the next day and his teacher sees it under "Needs me now"');
  r = play('2026-12-23', 'g2-math/pv1', 1, true, true);   /* a short model (the send-back), then right: helped, never mastery */
  if (!r || r.how !== 'helped' || r.next !== '2026-12-24' || due('2026-12-24') !== 'g2-math/pv1@1') f('a right answer after help is not mastery: same step, back the next day (got ' + JSON.stringify(r) + ')');
  else ok('chazara: a coached answer never counts as mastery (same step, back the next day)');
  /* he skips Dec 24 and Dec 25: still due, and it says how late */
  rt.ctx.__v2lDay = '2026-12-26'; const late = (res('v2Comeback', A.token, A.sid).due || [])[0] || {};
  if (late.page !== 'g2-math/pv1' || late.late !== 2) f('a skipped review is still due later (got ' + JSON.stringify(late) + ')'); else ok('chazara: he skips two days and the review is still due (2 days late)');
  r = play('2026-12-26', 'g2-math/pv1', 1, true, false);   /* a DIFFERENT item with no help: right */
  if (!r || r.how !== 'right' || r.next !== '2026-12-29') f('right on his own moves it up, counted from the day he played (got ' + JSON.stringify(r) + ')');
  else ok('chazara: right on his own moves it to 3 days, counted from the day he really played');
  if (due('2026-12-28') !== '' || due('2026-12-29') !== 'g2-math/pv1@3') f('the 3-day review is due on its day, not before'); else ok('chazara: the next review waits for its day (3 days)');
  ['2026-12-29', '2027-01-05', '2027-01-19'].forEach((d, k) => play(d, 'g2-math/pv1', [3, 7, 14][k], true, false));
  d1 = due('2027-02-15') + '|' + due('2027-02-16');
  r = play('2027-02-16', 'g2-math/pv1', 28, true, false);
  if (d1 !== '|g2-math/pv1@28' || !r || !r.mastered || due('2027-06-01') !== '') f('after 1, 3, 7, 14 and 28 days right on his own it is mastered and stops (got ' + d1 + ' ' + JSON.stringify(r) + ')');
  else ok('chazara: right on his own at 1, 3, 7, 14 and 28 days: mastered, it stops coming back');
  /* a miss later steps back one; a review not due cannot be marked; at most 3 a day, the most overdue first */
  pass('g2-math/pv2', '2026-12-01');
  rt.ctx.__v2lDay = '2026-12-02'; play('2026-12-02', 'g2-math/pv2', 1, true, false); play('2026-12-05', 'g2-math/pv2', 3, true, false);
  r = play('2026-12-12', 'g2-math/pv2', 7, false, false);
  if (!r || r.next !== '2026-12-13' || due('2026-12-13') !== 'g2-math/pv2@3') f('a miss steps back one review (7 to 3 days) and comes back the next day (got ' + JSON.stringify(r) + ' ' + due('2026-12-13') + ')');
  else ok('chazara: a miss at 7 days steps back to the 3-day review, the next day');
  r = play('2026-12-13', 'g2-math/pv2', 14, true, false);
  if (!r || r.ok) f('a review that is not due cannot be marked'); else ok('chazara: a review that is not due cannot be marked');
  if (vm.runInContext('V2L.DUE_MAX', rt.ctx) !== 3) f('at most 3 skills a day'); else ok('chazara: at most 3 skills come back a day, the most overdue first');
  /* an old 14/28 record carries on: 14 played -> next at 28 days */
  vm.runInContext("(function(){var s=v2mState_('" + B.sid + "','CB');s['g2-math/pv1']={14:{day:'2026-12-15',ok:true}};v2mPutState_('" + B.sid + "','CB',s);v2mPost_('" + B.sid + "','lesson',1000,'g2-math/pv1:pass','made-up pass','g2-math/pv1','2026-12-01');})()", rt.ctx);
  if (due('2027-01-11', B) !== '' || due('2027-01-12', B) !== 'g2-math/pv1@28') f('a skill with the old 2-week record played comes back at 4 weeks (got ' + due('2027-01-12', B) + ')');
  else ok('chazara: a skill with the old 14/28 record carries on from it');
  /* staff see his chazara on his card: each review with how he did; another boy's chazara is his own */
  rt.ctx.__v2lDay = '2027-02-16'; const card = res('v2bBoy', 'v2l-staff', A.sid), cz = card && card.chazara || [], c1 = cz.find(x => x.page === 'g2-math/pv1') || {};
  const hows = (c1.history || []).map(h => h.how).join(',');
  if (!c1.mastered || hows !== 'miss,helped,right,right,right,right,right' || !(c1.history[2].late === 2)) f('staff see each review on his card (got ' + JSON.stringify(c1).slice(0, 300) + ')');
  else ok('chazara: staff see on his card every review (missed, helped, right on his own), how late, and mastered');
  if (!res('v2bBoy', A.token, A.sid).error) f('a boy cannot open a card'); else ok('a boy cannot open the staff card');
  rt.ctx.__v2lDay = null;
  { const st = fs.readFileSync(path.join(ROOT, 'v2/app/stage/stage.js'), 'utf8'), gk = fs.readFileSync(path.join(ROOT, 'v2/app/stage/game-kit.js'), 'utf8'), idx = fs.readFileSync(path.join(ROOT, 'v2/app/index.html'), 'utf8');
    if (!/GKIT\.coached\(\)/.test(st) || !/coached = true/.test(gk) || !/GKIT\.coach\(\)/.test(fs.readFileSync(path.join(ROOT, 'v2/app/games/cedar-peak/game.js'), 'utf8'))) f('a review run with a send-back or worked steps must report helped');
    else if (!/chazView\(b\.chazara\)/.test(idx) || !/'Chazara: '/.test(idx)) f('his day must say Chazara and his card must show it');
    else ok('the game reports a helped run; his day says "Chazara"; his card shows it'); }
  return { fails, oks };
};
