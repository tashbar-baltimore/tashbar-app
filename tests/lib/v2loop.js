/* THE LOOP'S TEACHER SIDE FOR 2.0 (src/V2Loop.js; TEACH-PRACTICE-DEEPEN F7), on the real server code with MADE-UP people only:
     - a 2.0 boy's page records a send-back (a game, the same mistake twice) and a stuck check (a lesson, not passed after the teaching again);
     - a stuck note names the lesson's skill from the server's own list, never the page's word; unknown kinds and pages are refused;
     - the same note sent twice in a minute is kept once; a day holds at most V2L.DAY_MAX notes per boy;
     - staff see today's notes, one row per boy and skill, stuck first; a boy and a parent cannot read them;
     - no money moves (1.0's and 2.0's ledgers stay empty);
     - both calls are on API_ALLOW; the teacher's "Needs me now" asks v2Now, and the stage sends the notes;
     - the comeback (F5): a passed lesson's skill comes back at 2 and 4 weeks (v2Comeback), a played window is done, a miss tells his teacher.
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

  /* CHAZARA OVER DAYS (F5; Meir 2026-12-22 10:59 ET): the next day, then about 3, 7, 14, 28 days, moved by how he does.
     The proof the HoS asked for (STATUS F-LOOP row): a made-up boy learns 2 x 5; the next day (another Chromebook: only the server knows)
     he gets a fresh Downhill item, misses it, sees a short model, then a DIFFERENT item with no help; that is never counted as known;
     he skips a day and the review is still due; the staff see the history. */
  const day = d => { rt.ctx.__v2lDay = d; };
  const due = () => { const x = res('v2Comeback', A.token, A.sid); return x && x.due ? x.due : (f('v2Comeback failed: ' + JSON.stringify(x)), []); };
  const dueS = () => due().map(d => d.page + '@' + d.window).join(',');
  vm.runInContext("v2mPost_('" + A.sid + "', 'lesson', 1000, 'g2-math/pv1:pass', 'made-up pass', 'g2-math/pv1', '2026-12-01')", rt.ctx);
  day('2026-12-01');
  if (dueS() !== '') f('the day he passes, nothing comes back yet (got ' + dueS() + ')'); else ok('the day he passes a lesson, nothing comes back yet');
  day('2026-12-02'); let dd = due();
  if (dueS() !== 'g2-math/pv1@1' || dd[0].game !== 'yard' || dd[0].rung !== 'MADE.UP.1' || dd[0].seen.length) f('the next day the skill comes back in its game, at its level (got ' + JSON.stringify(dd) + ')');
  else ok('the next day the skill comes back in its game, at its level, with no items seen yet');
  const notesA = () => rows().filter(x => x.bid === A.sid && x.day === rt.ctx.__v2lDay).length;
  /* day 1: a miss on a fresh item, the model, a different item right with no help: learned again, NOT known: back tomorrow */
  r = res('v2ComebackDone', A.token, A.sid, '/g2-math/pv1.html', 1, false, { item: '2x5', first: false, item2: '5x3', after: true });
  if (!r || !r.ok || r.mastered !== false || r.next !== '2026-12-03') f('a miss, then right after the model: not known, back the next day (got ' + JSON.stringify(r) + ')');
  else ok('a miss, then right on a different item after the model: never counted as known; back the next day');
  if (notesA() !== 0) f('right after the model needs no note for his teacher'); else ok('right after the model: no note for his teacher');
  if (dueS() !== '') f('played today: nothing more today (got ' + dueS() + ')'); else ok('a review played today is not due again today');
  /* he skips 12-03 (no school, or he did not play): on 12-04 it is still due, and its items are known to the server */
  day('2026-12-04'); dd = due();
  if (dueS() !== 'g2-math/pv1@1' || dd[0].late !== 1 || dd[0].seen.join() !== '2x5,5x3') f('a skipped day: the review is still due, with the items he already had (got ' + JSON.stringify(dd) + ')');
  else ok('he skips a day: the review is still due (1 day late), and the server lists 2 x 5 and 5 x 3 so the game deals a fresh one');
  r = res('v2ComebackDone', A.token, A.sid, 'g2-math/pv1', 1, true, { item: '10x2', first: true });
  if (!r || r.mastered !== true || r.next !== '2026-12-07') f('right on his own: the next gap, 3 days (got ' + JSON.stringify(r) + ')');
  else ok('right on his own: he knows it; the next review in 3 days');
  day('2026-12-06'); if (dueS() !== '') f('not due before its day'); else ok('not due before its day');
  /* late and still right: past the gaps he outlasted (due 12-07, played 12-12: 8 days since the last, so 14 days next, not 7) */
  day('2026-12-12'); r = res('v2ComebackDone', A.token, A.sid, 'g2-math/pv1', 3, true, { item: '5x7', first: true });
  if (!r || r.next !== '2026-12-26') f('late and still right: the next gap is past the time he already kept it (got ' + JSON.stringify(r) + ')');
  else ok('late and still right: the next gap moves past the time he already kept it (14 days)');
  /* a miss twice (the model did not help): back tomorrow, and his teacher hears */
  day('2026-12-26'); r = res('v2ComebackDone', A.token, A.sid, 'g2-math/pv1', 14, false, { item: '0x9', first: false, item2: '1x6', after: false });
  const nt = rows().filter(x => x.bid === A.sid && x.day === '2026-12-26').slice(-1)[0];
  if (!r || r.next !== '2026-12-27' || !nt || nt.kind !== 'back' || nt.skill !== 'made-up-pv1' && nt.skill !== '') f('missed again after the model: back tomorrow and a note for his teacher (got ' + JSON.stringify([r, nt]) + ')');
  else ok('missed again after the model: back tomorrow, and a note for his teacher');
  /* a window that is not due, and a made-up item, are refused or cleaned */
  r = res('v2ComebackDone', A.token, A.sid, 'g2-math/pv1', 7, true, { item: '<b>' });
  if (!r || r.ok) f('a window that is not due cannot be marked'); else ok('a window that is not due cannot be marked');
  /* the staff history: each review, in words */
  const card = res('v2bBoy', 'v2l-staff', A.sid);
  const lines = card && card.log ? card.log.filter(x => /^review/.test(x.why)).map(x => x.why) : [];
  if (lines.length !== 4 || !lines.some(x => /missed 2 × 5, saw the model, then right on a new one with no help \(5 × 3\); not counted as known/.test(x))
    || !card.reviews || card.reviews[0].next !== '2026-12-27' || card.reviews[0].count !== 4) f('staff see each review in his log, and the next one (got ' + JSON.stringify([lines, card && card.reviews]) + ')');
  else ok('staff see each review in his log ("' + lines.filter(x => /2 × 5/.test(x))[0] + '") and the next review day');
  /* all five gaps right: he knows it, no more reviews */
  const steps = [['2026-12-27', 1], ['2026-12-30', 3], ['2027-01-06', 7], ['2027-01-20', 14], ['2027-02-17', 28]];
  let all = true; steps.forEach(([d2, w2], j) => { day(d2); const x = res('v2ComebackDone', A.token, A.sid, 'g2-math/pv1', w2, true, { item: 'k' + j, first: true }); if (!x || !x.ok) all = false; });
  day('2027-06-01');
  if (!all || dueS() !== '') f('right at every gap: no more reviews (got ' + dueS() + ')'); else ok('right at 1, 3, 7, 14 and 28 days: he knows it; no more reviews');
  /* a lesson passed long ago comes back once (not one review per missed gap) */
  vm.runInContext("v2mPost_('" + A.sid + "', 'lesson', 1000, 'g2-math/pv2:pass', 'made-up pass', 'g2-math/pv2', '2026-11-01')", rt.ctx);
  if (dueS() !== 'g2-math/pv2@1') f('a lesson passed long ago comes back once (got ' + dueS() + ')'); else ok('a lesson passed long ago comes back once');
  /* a game that sends only its whole run: a miss comes back tomorrow, with no note (no model was shown); a second send is not due */
  { const n0 = rows().length; r = res('v2ComebackDone', A.token, A.sid, 'g2-math/pv2', 1, false); const r2 = res('v2ComebackDone', A.token, A.sid, 'g2-math/pv2', 1, true);
    if (!r || r.mastered !== false || r.next !== '2027-06-02' || rows().length !== n0 || !r2 || r2.ok) f('a whole-run miss: back tomorrow, no note; sent again: not due (got ' + JSON.stringify([r, r2]) + ')');
    else ok('a whole-run miss comes back tomorrow with no note; the same review sent again is refused'); }
  /* no money; another boy has nothing */
  day(null);
  if (ev("v2mRows_(V2M.TAB).filter(function(r){return r[3]!=='lesson';}).length") !== 0) f('reviews must not pay'); else ok('reviews move no money');
  if (res('v2Comeback', B.token, B.sid).due.length) f('another boy has nothing come back'); else ok('another boy has nothing come back');
  r = res('v2ComebackDone', B.token, A.sid, 'g2-math/pv2', 1, true);
  if (!r || !r.error) f('a boy cannot mark another boy\'s review'); else ok('a boy cannot mark another boy\'s review');
  return { fails, oks };
};
