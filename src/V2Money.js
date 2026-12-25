/* V2Money.js: THE MONEY FOR 2.0 (HoS 2026-12-20; plan docs/v2-all/MONEY.md on claude/v2-all).
   HoS: "We will be using money big time in 2.0 ... all lessons and games will have money attached to it, and attendance and accomplishments
   will also have money. It will be a very central part of the experience." "It should be a very small amount for games, much less amount
   than for hard work." "We want things to be realistic and accurate ... They're working and they're earning, and they're growing."
   - ONLY 2.0 boys (role 'kid2', src/V2Boys.js) are paid here, into their OWN ledger (tab V2_Money). 1.0's ledger (TL Money) and 1.0's
     amounts are never read or changed ("everything we leave 1.0 alone"); nothing from 1.0 is copied ("everything is brand new in 2.0").
   - Every amount is set only here, in V2M.PAY. The 2.0 page shows what the server paid (v2/app/stage/server.js, stage.js).
   - LESSONS (only lessons on the approved list, v2bApproved_, from LESSONS.json): a first-try right answer in learning or practice, once per
     item of that lesson ever; 10 first-try right in a row; passing the check (once per lesson ever); passing it with no miss on the first set.
   - GAMES (every 2.0 game): a little for each right answer, 10 in a row and a new best on a level (once a day per level), and all 2.0 games
     together at most V2M.GAME_DAY_CAP a day. A whole day of games earns far less than one passed lesson (the test checks it).
   - The lesson's and the game's questions are made in the browser, so the server cannot re-work each answer: the guards are the approved list,
     once-per-item and once-per-lesson keys, the day cap on games, and time (no faster than a boy can read, never more time than really passed,
     a check passed only in a sitting open long enough to have done the lesson).
   - Money is never taken away for a wrong answer.
   Calls (a 2.0 boy pays himself; staff or a parent looking get a preview id and nothing is paid):
     v2LessonStart(token, sid, lesson) -> { ok, id, pay }                      lesson = 'g2-math/pv1' (the page without .html)
     v2LessonSave(token, sid, lesson, round) -> { ok, paid:[{why,cents}], cents, balance }
        round = { id, answers:[{ n, ok, first, phase:'learn'|'practice'|'check', ms }], check:{ set:'A'|'B'|'C', right, of } (once, when it is passed) }
     v2GameStart(token, sid, game) -> { ok, id, pay }
     v2GameSave(token, sid, game, round) -> { ok, paid, cents, balance, today:{cents,cap} }
        round = { id, level, answers:[{ n, ok, ms }], score }
     v2Money(token) -> { balance, today, pay, rows }   his own jar (the My Money door)
     v2MoneySons(token) -> { sons:[{ id, balance, week, lessons }] }   a parent: his own sons only (never staff) */
var V2M = {
  TAB: 'V2_Money', STATE: 'V2_PayState',
  H: { V2_Money: ['id', 'at', 'boy_id', 'kind', 'cents', 'why', 'what', 'key', 'day'], V2_PayState: ['boy_id', 'what', 'json', 'updated'] },
  /* THE 2.0 PAY TABLE. Integer cents. The HoS may change any number here (one place). */
  PAY: {
    lessonRight: 50,     /* a first-try right answer in learning or practice (once per item of a lesson, ever) */
    lessonRow: 100,      /* every 10 first-try right answers in a row in a lesson */
    lessonPassed: 1000,  /* he passed the lesson's check (once per lesson, ever) */
    lessonClean: 500,    /* ... and on the first set, with no miss */
    gameRight: 2,        /* a right answer in a 2.0 game */
    gameRow: 20,         /* 10 right in a row in a game */
    gameBest: 50         /* a new best on a game level (once a day per level) */
  },
  GAME_DAY_CAP: 300,     /* all 2.0 games together, one day */
  LABEL: { lessonRight: 'right on the first try', lessonRow: '10 right in a row', lessonPassed: 'passed the lesson', lessonClean: 'passed with no mistakes',
    gameRight: 'right answer', gameRow: '10 right in a row', gameBest: 'new best' },
  MAX_PAID: 40, MAX_ANS: 120, ROUND_MS: 3 * 3600 * 1000, MIN_GAP_MS: 1500, FAST_MS: 400, OPEN: 5,
  PASS_MIN_MS: 3 * 60 * 1000, PASS_MIN_CHECK: 4, PASS_MAX_CHECK: 12, PASS_MIN_WORK: 3,
  GAME_MIN_GAP_MS: 650, GAME_MAX_ANS: 80, GAME_MAX_N: 1000,
  /* the 2.0 games that pay (v2/app/games/<id>/); a game id not here is refused */
  GAMES: ['yard', 'sky-bridges', 'snowline', 'case', 'case-files', 'bakery', 'market', 'word-tower', 'switch-yard', 'midbar-dash', 'cedar-peak',
    'cable-car', 'flight', 'focus-cart', 'harbour', 'quiz-show', 'river', 'trail', 'canyon', 'k-numbers', 'k-shapes']
};

function v2mTab_(name) {
  var ss = msBook_(), sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.getRange(1, 1, 1, V2M.H[name].length).setValues([V2M.H[name]]).setFontWeight('bold'); sh.setFrozenRows(1); }
  return sh;
}
function v2mRows_(name) { var sh = msBook_().getSheetByName(name), n = sh ? sh.getLastRow() : 0; return n < 2 ? [] : sh.getRange(2, 1, n - 1, V2M.H[name].length).getValues(); }
function v2mLedger_(bid) {
  bid = String(bid);
  return v2mRows_(V2M.TAB).filter(function (r) { return String(r[2]) === bid; }).map(function (r) {
    return { id: String(r[0]), at: r[1] instanceof Date ? r[1].toISOString() : String(r[1]), kind: String(r[3]), cents: Number(r[4]) || 0, why: String(r[5]), what: String(r[6]), key: String(r[7]), day: String(r[8]).replace(/^d:/, '') };   /* the day is kept as 'd:yyyy-MM-dd' so the sheet never turns it into a date */
  });
}
function v2mBalance_(bid) { return v2mLedger_(bid).reduce(function (a, r) { return a + r.cents; }, 0); }
function v2mGameToday_(bid, day) { return v2mLedger_(bid).filter(function (r) { return r.kind === 'game' && r.day === day; }).reduce(function (a, r) { return a + r.cents; }, 0); }
/* one row, paid once per key (caller holds the lock) */
function v2mPost_(bid, kind, cents, key, why, what, day, seen) {
  cents = Math.floor(Number(cents) || 0); if (cents <= 0) return null;
  key = 'v2m:' + bid + ':' + key;
  if (seen ? seen[key] : v2mLedger_(bid).some(function (r) { return r.key === key; })) return null;
  if (seen) seen[key] = 1;
  var row = ['V2M' + Utilities.getUuid().replace(/-/g, '').slice(0, 16), new Date(gcNow_()), bid, kind, cents, String(why).slice(0, 200), String(what).slice(0, 120), key, 'd:' + day];
  v2mTab_(V2M.TAB).appendRow(row);
  return { cents: cents };
}
function v2mState_(bid, what) {
  var rows = v2mRows_(V2M.STATE);
  for (var i = 0; i < rows.length; i++) if (String(rows[i][0]) === bid && String(rows[i][1]) === what) { try { var s = JSON.parse(String(rows[i][2])); s._row = i + 2; return s; } catch (e) { return { _row: i + 2 }; } }
  return {};
}
function v2mPutState_(bid, what, st) {
  var row = st._row; delete st._row;
  var vals = [[bid, what, JSON.stringify(st), new Date(gcNow_())]], sh = v2mTab_(V2M.STATE);
  if (row) sh.getRange(row, 1, 1, 4).setValues(vals); else sh.appendRow(vals[0]);
}
/* who: a 2.0 boy pays himself; anyone else signed in (staff, a parent) only looks */
function v2mWho_(token, sid) {
  var s = msSession_(token);
  if (s.role !== 'kid2') { if (s.role === 'staff' || s.role === 'parent') return { look: true }; throw new Error('Please sign in with your code.'); }
  if (sid != null && String(sid) !== String(s.sid)) throw new Error('Not allowed.');
  var b = v2bBoys_().filter(function (x) { return x.id === String(s.sid); })[0]; if (!b || !b.active) throw new Error('Please sign in again.');
  return { bid: b.id };
}
/* COORD candidate 2026-12-25 (Meir: "use both no-money and test-only money configurations, default no-money remains live"): the server setting
   V2B_TEST_MONEY = 'on' pays (the table above); anything else (the default) pays nothing, but his sitting, answers, pass and ladder move are still
   received and saved, and the page hides the jar (start returns nopay). */
function v2mPayOn_() { try { return String(PropertiesService.getScriptProperties().getProperty('V2B_TEST_MONEY') || '') === 'on'; } catch (e) { return false; } }
function v2mLook_() { return 'look' + Utilities.getUuid().replace(/-/g, '').slice(0, 12); }
function v2mLesson_(lesson, bid) {
  lesson = String(lesson || '').replace(/^\/+|\.html$/g, '');
  /* COORD candidate (2026-12-25): a made-up test boy (V2B_TEST_BOYS) also has the candidate's ready lessons (v2bApproved_(b)); every other boy, the approved list only */
  var b = bid ? v2bBoys_().filter(function (x) { return x.id === String(bid); })[0] : null;
  var L = v2bApproved_(b).filter(function (a) { return String(a.page || '').replace(/^\/+|\.html$/g, '') === lesson; })[0];
  if (!L) throw new Error('That lesson does not pay yet.');
  return { page: lesson, id: L.id, title: L.title || lesson };
}
function v2mLessonPay_() { var P = V2M.PAY; return { right: P.lessonRight, streak: P.lessonRow, passed: P.lessonPassed, clean: P.lessonClean }; }
function v2mGamePay_() { var P = V2M.PAY; return { right: P.gameRight, streak: P.gameRow, best: P.gameBest, cap: V2M.GAME_DAY_CAP }; }
function v2mOpen_(st, prefix) {
  var id = prefix + Utilities.getUuid().replace(/-/g, '').slice(0, 20);
  st.open = st.open || {}; st.open[id] = { at: gcNow_(), seen: {}, row: 0, used: 0 };
  var ids = Object.keys(st.open).sort(function (a, b) { return st.open[a].at - st.open[b].at; }); while (ids.length > V2M.OPEN) delete st.open[ids.shift()];
  return id;
}

/* ---------- lessons ---------- */
function v2LessonStart(token, sid, lesson) {
  var w = v2mWho_(token, sid), L = w.look ? { page: String(lesson || ''), title: '' } : v2mLesson_(lesson, w.bid);   /* a staff look skips the lesson lookup (REV-COORD-RECEIPT SHOULD-3) */
  if (w.look) return { ok: true, id: v2mLook_(), pay: v2mLessonPay_() };
  return sgLock_(function () {
    var what = 'L:' + L.page, st = v2mState_(w.bid, what), id = v2mOpen_(st, 'l'); if (!st.first) st.first = gcNow_();   /* when he first opened this lesson */
    v2mPutState_(w.bid, what, st);
    return { ok: true, id: id, pay: v2mLessonPay_(), nopay: !v2mPayOn_() || undefined };
  });
}

function v2LessonSave(token, sid, lesson, round) {
  var w = v2mWho_(token, sid), L = w.look ? { page: String(lesson || ''), title: '' } : v2mLesson_(lesson, w.bid);   /* a staff look skips the lesson lookup (REV-COORD-RECEIPT SHOULD-3) */
  round = round || {};
  var rid = String(round.id || ''); if (!/^[A-Za-z0-9_-]{6,40}$/.test(rid)) throw new Error('Bad round.');
  if (w.look) return { ok: true, look: true, paid: [], cents: 0 };
  var answers = (Array.isArray(round.answers) ? round.answers : []).slice(0, V2M.MAX_ANS);
  return sgLock_(function () {
    var bid = w.bid, what = 'L:' + L.page, st = v2mState_(bid, what), now = gcNow_(), day = gcDay_(), P = V2M.PAY;
    st.open = st.open || {}; st.paid = st.paid || {};
    var R = st.open[rid]; if (!R) return { ok: false, why: 'round' };   /* not a sitting the server opened */
    if (now - R.at > V2M.ROUND_MS) { delete st.open[rid]; v2mPutState_(bid, what, st); return { ok: false, why: 'round' }; }
    var fresh = answers.filter(function (a) { return a && Number.isInteger(a.n) && a.n >= 0 && a.n < V2M.MAX_ANS && !R.seen[a.n]; })
      .sort(function (a, b) { return a.n - b.n; });
    var msOf = function (a) { return Math.max(0, Math.min(600000, Number(a.ms) || 0)); };
    var ms = fresh.reduce(function (t, a) { return t + msOf(a); }, 0);
    if (R.used + ms > now - R.at + 5000 || (now - R.at) < (Object.keys(R.seen).length + fresh.length) * V2M.MIN_GAP_MS) return { ok: false, why: 'time' };
    var seen = {}; v2mLedger_(bid).forEach(function (r) { seen[r.key] = 1; });
    var paidN = Object.keys(st.paid).length, paid = [], cents = 0, name = L.title;
    function pay(rule, key) {
      if (!v2mPayOn_()) return;
      var row = v2mPost_(bid, 'lesson', P[rule], L.page + ':' + key, name + ' · ' + V2M.LABEL[rule], L.page, day, seen);
      if (row) { cents += row.cents; paid.push({ why: V2M.LABEL[rule], cents: row.cents }); }
    }
    fresh.forEach(function (a) {
      R.seen[a.n] = 1; R.used += msOf(a);
      if (a.phase !== 'learn' && a.phase !== 'practice') return;          /* the check pays only as a whole, below */
      R.work = (R.work || 0) + 1; st.work = (st.work || 0) + 1;
      var good = a.ok === true && a.first === true && msOf(a) >= V2M.FAST_MS;
      if (!good) { R.row = 0; return; }
      if (st.paid[a.n] || paidN >= V2M.MAX_PAID) return;                   /* paid once for this item of this lesson, ever (and it does not add to the row) */
      st.paid[a.n] = day; paidN++; R.row++;
      pay('lessonRight', 'i' + a.n);
      if (R.row % 10 === 0) pay('lessonRow', 'r' + paidN);               /* keyed by how many items are paid: at most MAX_PAID / 10 a lesson, ever */
    });
    var c = round.check;
    if (c && typeof c === 'object' && !st.passed) {
      var of = Math.floor(Number(c.of) || 0), right = Math.floor(Number(c.right) || 0), set = String(c.set || '');
      var real = of >= V2M.PASS_MIN_CHECK && of <= V2M.PASS_MAX_CHECK && right <= of && right >= of - 1 && /^[ABC]$/.test(set);
      var long = now - (st.first || R.at) >= V2M.PASS_MIN_MS && (st.work || 0) >= V2M.PASS_MIN_WORK;   /* over the whole lesson: a reload near the end opens a new sitting but loses nothing */
      if (real && !long) return v2mDone_(bid, what, st, paid, cents, 'time');
      if (real) {
        st.passed = day;
        pay('lessonPassed', 'pass');
        if (typeof v2bPassedPage_ === 'function') v2bPassedPage_(bid, L.page);   /* he moves up his ladder (src/V2Boys.js; LIVE-STAFF) */
        if (set === 'A' && right === of) pay('lessonClean', 'clean');
      }
    }
    return v2mDone_(bid, what, st, paid, cents);
  });
}
function v2mDone_(bid, what, st, paid, cents, why) {
  v2mPutState_(bid, what, st);
  var o = { ok: true, paid: paid, cents: cents, balance: v2mBalance_(bid) };
  if (why) o.why = why;
  return o;
}

/* ---------- games ---------- */
var V2M_NAMES = { case: 'The Case Files', 'cedar-peak': 'The Cedar Peak Cup', 'cable-car': 'The Last Cable Car', flight: 'The Valley Flight', 'focus-cart': 'The Downhill Run',
  harbour: 'The Harbour Pilot', 'quiz-show': 'The Quiz Show', river: 'The River Run', trail: 'The Trail Riders', canyon: 'Canyon Wings', 'k-numbers': 'K Numbers', 'k-shapes': 'K Shapes' };
function v2mGameName_(game) { return (typeof V2B_GAMES === 'object' && V2B_GAMES[game]) || V2M_NAMES[game] || game; }
function v2mGame_(game) { game = String(game || ''); if (V2M.GAMES.indexOf(game) < 0) throw new Error('Unknown game.'); return game; }
function v2GameStart(token, sid, game) {
  var w = v2mWho_(token, sid); game = v2mGame_(game);
  if (w.look) return { ok: true, id: v2mLook_(), pay: v2mGamePay_() };
  return sgLock_(function () {
    var what = 'G:' + game, st = v2mState_(w.bid, what), id = v2mOpen_(st, 'g');
    v2mPutState_(w.bid, what, st);
    return { ok: true, id: id, pay: v2mGamePay_(), nopay: !v2mPayOn_() || undefined, today: { cents: v2mGameToday_(w.bid, gcDay_()), cap: V2M.GAME_DAY_CAP } };
  });
}
function v2GameSave(token, sid, game, round) {
  var w = v2mWho_(token, sid); game = v2mGame_(game);
  round = round || {};
  var rid = String(round.id || ''); if (!/^[A-Za-z0-9_-]{6,40}$/.test(rid)) throw new Error('Bad round.');
  if (w.look) return { ok: true, look: true, paid: [], cents: 0 };
  var level = String(round.level || '').replace(/[^A-Za-z0-9_.-]/g, '').slice(0, 40);
  var answers = (Array.isArray(round.answers) ? round.answers : []).slice(0, V2M.GAME_MAX_ANS);
  return sgLock_(function () {
    var bid = w.bid, what = 'G:' + game, st = v2mState_(bid, what), now = gcNow_(), day = gcDay_(), P = V2M.PAY;
    st.open = st.open || {}; st.best = st.best || {};
    var R = st.open[rid]; if (!R) return { ok: false, why: 'round' };
    if (now - R.at > V2M.ROUND_MS) { delete st.open[rid]; v2mPutState_(bid, what, st); return { ok: false, why: 'round' }; }
    var fresh = answers.filter(function (a) { return a && Number.isInteger(a.n) && a.n >= 0 && a.n < V2M.GAME_MAX_N && !R.seen[a.n]; })
      .sort(function (a, b) { return a.n - b.n; });
    var msOf = function (a) { return Math.max(0, Math.min(600000, Number(a.ms) || 0)); };
    var ms = fresh.reduce(function (t, a) { return t + msOf(a); }, 0);
    if (R.used + ms > now - R.at + 5000 || (now - R.at) < (Object.keys(R.seen).length + fresh.length) * V2M.GAME_MIN_GAP_MS) return { ok: false, why: 'time' };
    var seen = {}, ledger = v2mLedger_(bid); ledger.forEach(function (r) { seen[r.key] = 1; });
    var spent = ledger.filter(function (r) { return r.kind === 'game' && r.day === day; }).reduce(function (a, r) { return a + r.cents; }, 0);
    var paid = [], cents = 0, rights = 0;
    function pay(rule, key) {
      if (!v2mPayOn_()) return;
      var c = Math.min(P[rule], V2M.GAME_DAY_CAP - spent); if (c <= 0) return;
      var row = v2mPost_(bid, 'game', c, game + ':' + key, v2mGameName_(game) + ' · ' + V2M.LABEL[rule], game + (level ? ':' + level : ''), day, seen);
      if (row) { spent += row.cents; cents += row.cents; paid.push({ why: V2M.LABEL[rule], cents: row.cents }); }
    }
    fresh.forEach(function (a) {
      R.seen[a.n] = 1; R.used += msOf(a);
      if (!(a.ok === true && msOf(a) >= V2M.FAST_MS)) { R.row = 0; return; }
      R.row++; rights++;
      pay('gameRight', rid + ':' + a.n);
      if (R.row % 10 === 0) pay('gameRow', rid + ':r' + a.n);
    });
    var score = Math.floor(Number(round.score) || 0), seenN = Object.keys(R.seen).length;
    if (level && score > 0 && score <= seenN) {                           /* a best can only count answers the server saw in this round */
      var old = st.best[level] || 0; if (!(level in st.best) && Object.keys(st.best).length >= 60) old = Infinity;   /* at most 60 levels a game, so the saved state stays small */
      if (score > old) { st.best[level] = score; if (old > 0) pay('gameBest', 'best:' + level + ':' + day); }
    }
    v2mPutState_(bid, what, st);
    return { ok: true, paid: paid, cents: cents, balance: v2mBalance_(bid), today: { cents: spent, cap: V2M.GAME_DAY_CAP } };
  });
}

/* ---------- his jar (the My Money door) ---------- */
/* this week, Sunday to Friday: what he earned each day, and in all */
function v2mWeek_(rows, day) {
  var t = Date.parse(day + 'T12:00:00Z'), sun = t - new Date(t).getUTCDay() * 864e5, days = [], earned = 0;
  for (var i = 0; i < 6; i++) days.push({ day: new Date(sun + i * 864e5).toISOString().slice(0, 10), cents: 0 });
  rows.forEach(function (r) { for (var i = 0; i < 6; i++) if (days[i].day === r.day) { days[i].cents += r.cents; earned += r.cents; } });
  return { days: days, earned: earned };
}
function v2Money(token) {
  var w = v2mWho_(token);
  if (w.look) return { ok: true, look: true, balance: 0, today: 0, pay: { lesson: v2mLessonPay_(), game: v2mGamePay_() }, rows: [] };
  var day = gcDay_(), rows = v2mLedger_(w.bid);
  return { ok: true, balance: rows.reduce(function (a, r) { return a + r.cents; }, 0),
    today: rows.filter(function (r) { return r.day === day; }).reduce(function (a, r) { return a + r.cents; }, 0),
    gamesToday: { cents: rows.filter(function (r) { return r.kind === 'game' && r.day === day; }).reduce(function (a, r) { return a + r.cents; }, 0), cap: V2M.GAME_DAY_CAP },
    pay: { lesson: v2mLessonPay_(), game: v2mGamePay_() }, week: v2mWeek_(rows, day),
    rows: rows.slice(-40).reverse().map(function (r) { return { at: r.at, cents: r.cents, why: r.why, kind: r.kind }; }) };
}

/* ---------- a parent sees his own sons' 2.0 money (the Parent Clubhouse). Never staff: no money on staff or admin screens (CLAUDE.md). ---------- */
function v2MoneySons(token) {
  var w = v2bWho_(token); if (w.kind !== 'parent') throw new Error('Only a parent sees his sons\' money.');
  var day = gcDay_();
  return { ok: true, sons: v2bBoys_().filter(function (b) { return b.active && b.parent === w.id; }).map(function (b) {
    var rows = v2mLedger_(b.id), wk = v2mWeek_(rows, day);
    return { id: b.id, balance: rows.reduce(function (a, r) { return a + r.cents; }, 0), week: wk.earned,
      lessons: rows.filter(function (r) { return r.kind === 'lesson' && /passed the lesson$/.test(r.why); }).length };
  }) };
}
