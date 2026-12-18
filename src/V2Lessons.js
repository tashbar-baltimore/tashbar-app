/* V2Lessons.js: THE MONEY FOR 2.0 LESSONS (HoS 2026-12-18, first 2.0 launch set: Grade 2 place value + The Builders' Yard).
   The 2.0 lesson stage (v2/app/stage/stage.js) fills a money jar; every amount is set only here, by the game rates of Money.js
   (docs/LESSON-STAGE.md: "10 cents a right answer, $1 per 10 in a row, at most $25 a day"; docs/v2-all/RULES.md 6: "It pays only for a
   first-try right answer in learning and practice"):
     - gameRight (10 cents) for each FIRST-TRY right answer in learning or practice (never the check, never after a miss or a hint);
     - gameStreak ($1) for every 10 first-try right answers in a row within the lesson (a miss ends the row);
     - together with the practice games, at most GC.CAP_CENTS ($25) a day (the same 'gc:<sid>:<day>:' ledger keys GameCore counts);
     - ONCE per lesson item: a lesson done again pays nothing more for items already paid (the game is where practice keeps paying);
     - at most V2L.MAX_PAID answers per lesson; only lessons on V2L.LESSONS (the ones authorized for 2.0) pay; Kindergarten and Grade 1:
       nothing here (their path is the K-1 games).
   The lesson's questions are made in the browser, so the server cannot re-work each answer (as for 1.0 lessons, Money.js msCheckPay_):
   the guards are the caps, the once-per-item keys, and time (answers no faster than a boy can read, never more time than really passed).
   Calls (boys; staff on a boy's page see the answer but nothing is paid or saved):
     v2LessonStart(token, sid, lesson) -> { ok, id }      a round id for one sitting of the lesson (good for V2L.ROUND_MS)
     v2LessonSave(token, sid, lesson, round) -> { ok, paid:[{why,cents}], cents, balance }
       round = { id, answers: [{ n, ok, first, phase, ms }] }   n = the item's number in his sitting (0, 1, 2 ...), phase 'learn' | 'practice'
       | 'check' (the check never pays), ms = time on that item. A sitting may be saved in parts; an n already counted is skipped. */
var V2L = {
  LESSONS: {   /* HoS 2026-12-18, first launch set (v2/app/lessons/LESSONS.json). A lesson pays only when it is listed here. */
    'g2-math/pv1': 'MATH.PV.L03.02', 'g2-math/pv2': 'MATH.PV.L03.03', 'g2-math/pv3': 'MATH.PV.L03.01', 'g2-math/pv4': 'MATH.PV.L03.04'
  },
  MAX_PAID: 40, MAX_ANS: 80, ROUND_MS: 3 * 3600 * 1000, MIN_GAP_MS: 1500, PHASES: ['learn', 'practice']
};

function v2lCheck_(lesson) { lesson = String(lesson || ''); if (!Object.prototype.hasOwnProperty.call(V2L.LESSONS, lesson)) throw new Error('Unknown lesson.'); return lesson; }
function v2lGameKey_(lesson) { return 'v2-' + lesson.replace(/[^A-Za-z0-9_-]/g, '-'); }   /* g2-math/pv1 -> v2-g2-math-pv1 (a key part with no ':' or '/') */

function v2LessonStart(token, sid, lesson) {
  var sess = gcAuth_(token, sid); sid = String(sid); lesson = v2lCheck_(lesson);
  if (gcYoung_(sid)) return { ok: false, why: 'k1' };
  if (sess.role !== 'kid') return { ok: true, id: 'look' + Utilities.getUuid().replace(/-/g, '').slice(0, 12) };   /* staff only look */
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var g = v2lGameKey_(lesson), st = gcState_(sid, g), id = 'l' + Utilities.getUuid().replace(/-/g, '').slice(0, 20), now = gcNow_();
    st.open = st.open || {}; st.open[id] = { at: now, seen: {}, row: 0, used: 0 };
    var ids = Object.keys(st.open).sort(function (a, b) { return st.open[a].at - st.open[b].at; }); while (ids.length > GC.OPEN) delete st.open[ids.shift()];
    gcPutState_(sid, g, st);
    return { ok: true, id: id };
  } finally { lock.releaseLock(); }
}

function v2LessonSave(token, sid, lesson, round) {
  var sess = gcAuth_(token, sid); sid = String(sid); lesson = v2lCheck_(lesson);
  if (gcYoung_(sid)) return { ok: false, why: 'k1' };
  round = round || {};
  var rid = String(round.id || ''); if (!/^[A-Za-z0-9_-]{6,40}$/.test(rid)) throw new Error('Bad round.');
  if (sess.role !== 'kid') return { ok: true, look: true, paid: [], cents: 0 };
  var answers = (Array.isArray(round.answers) ? round.answers : []).slice(0, V2L.MAX_ANS);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var g = v2lGameKey_(lesson), st = gcState_(sid, g), now = gcNow_(), day = gcDay_();
    st.open = st.open || {}; st.paid = st.paid || {};
    var R = st.open[rid]; if (!R) return { ok: false, why: 'round' };   /* not a sitting the server opened */
    if (now - R.at > V2L.ROUND_MS) { delete st.open[rid]; gcPutState_(sid, g, st); return { ok: false, why: 'round' }; }
    var fresh = answers.filter(function (a) { return a && Number.isInteger(a.n) && a.n >= 0 && a.n < V2L.MAX_ANS && !R.seen[a.n]; })
      .sort(function (a, b) { return a.n - b.n; });
    var ms = fresh.reduce(function (t, a) { return t + Math.max(0, Math.min(600000, Number(a.ms) || 0)); }, 0);
    if (R.used + ms > now - R.at + 5000 || (now - R.at) < (Object.keys(R.seen).length + fresh.length) * V2L.MIN_GAP_MS) return { ok: false, why: 'time' };
    var spent = gcTodayCents_(sid, day), paidN = Object.keys(st.paid).length, paid = [], cents = 0, name = '2.0 lesson ' + lesson;
    function pay(rule, key, why) {
      var c = Math.min(moneyRule_(rule), GC.CAP_CENTS - spent); if (c <= 0) return;
      var row = moneyPost_({ sid: sid, type: 'earn', cents: c, key: 'gc:' + sid + ':' + day + ':' + g + ':' + key, reason: name + ' · ' + why, itemId: g });
      if (row) { spent += row.cents; cents += row.cents; paid.push({ why: why, cents: row.cents }); }
    }
    fresh.forEach(function (a) {
      R.seen[a.n] = 1; R.used += Math.max(0, Math.min(600000, Number(a.ms) || 0));
      if (V2L.PHASES.indexOf(String(a.phase)) < 0) return;               /* the check (and anything else) never pays and does not touch the row */
      var good = a.ok === true && a.first === true && (Number(a.ms) || 0) >= GC.FAST_MS;
      if (!good) { R.row = 0; return; }
      R.row++;
      if (st.paid[a.n] || paidN >= V2L.MAX_PAID) return;                  /* paid once for this item of this lesson, ever */
      st.paid[a.n] = day; paidN++;
      pay('gameRight', a.n, 'right on the first try');
      if (R.row % 10 === 0) pay('gameStreak', 's' + a.n, '10 right in a row');
    });
    gcPutState_(sid, g, st);
    return { ok: true, paid: paid, cents: cents, balance: moneyBalance_(sid) };
  } finally { lock.releaseLock(); }
}
