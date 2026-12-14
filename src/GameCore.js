/* GameCore.js: THE GAME CORE, the server (Games Sprint, HoS 2026-12-02; docs/GAME-PLAN.md, docs/games/CORE-API.md).
   HoS: "if the sheets are only going to have the kid review 20 and the game will do 200, and it's the same quality or above, let's definitely
   invest more energy into making games ... link the money into the game part". One brain under every practice game: each game (GC_GAMES.<id>,
   in its own src/Game<Name>.js) gives its levels in skill order and the ONE right answer for each item; this file does the rest:
     - his state per game (tab MS_Games, one row per boy + game): each level new / working / placed / mastered, his best, the days he qualified;
     - placement ("find my level"): two quick right answers at speed on a level mark it placed; it never pays;
     - THE MONEY (HoS DECISION 2026-12-02, set ONLY here and in Money.js RULES): 10 cents a right answer (gameRight), $1 for every 10 right
       in a row (gameStreak), $3 for a new best on a level, once a day per level (gameBest), at most $25 a day from all games (GC.CAP_CENTS).
       No pay for placement, for an answer under 0.4 seconds (GC.FAST_MS), or for a level more than one below his current level. Every answer
       is re-checked here with the game's own answer(); the page's "right" is never trusted. Each answer pays once (ledger key
       gc:<sid>:<day>:<game>:<round>:<n>), so a resent round pays nothing more;
     - MASTERY (HoS DECISION 2026-12-02): a level is mastered when a round on it is 90%+ right (at least GC.MIN_Q answers on it) at the game's
       target speed on two different days; a skill is mastered when all its levels (game.masters) are mastered or placed. The page then marks
       that lesson mastered in his saved state (only GAME skills are listed in masters; a BOTH skill goes in the game's practices list instead,
       which never masters anything here: the lesson's check decides, and src/DailyPlan.js tdlPracticeFor_ puts the game on his list as practice);
     - EVIDENCE: every answer is an evidence row (phase 'game') under its level's skill, the same tab lessons write, for his teacher and the
       gap map.
   Calls (boys; staff may look): gcMine(token, sid, game), gcStart(token, sid, game) -> a single-use round id, gcSave(token, sid, game, round). Kindergarten and Grade 1 boys: { ok:false, why:'k1' }. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
var GC = { TAB: 'MS_Games', H: ['sid', 'game', 'json', 'updated'], CAP_CENTS: 2500, FAST_MS: 400, MIN_Q: 12, ACC: 0.9, MAX_ANS: 40, KEEP_DAYS: 21, ROUND_ACC: 0.8, REVIEW_GAP: 7, OPEN: 5, MISS: 8, MIN_GAP_MS: 650 };

function gcDay_() { return moneyDay_(); }   /* tests replace this with the day of their made-up clock */
function gcNow_() { return Date.now(); }    /* and this with their made-up clock in ms */
function gcTab_() {
  var ss = msBook_(), sh = ss.getSheetByName(GC.TAB);
  if (!sh) { sh = ss.insertSheet(GC.TAB); sh.getRange(1, 1, 1, GC.H.length).setValues([GC.H]).setFontWeight('bold'); sh.setFrozenRows(1); }
  return sh;
}
function gcRowIdx_(sh, sid, game) {
  var n = sh.getLastRow(); if (n < 2) return -1;
  var v = sh.getRange(2, 1, n - 1, 2).getValues();
  for (var i = 0; i < v.length; i++) if (String(v[i][0]) === sid && String(v[i][1]) === game) return i + 2;
  return -1;
}
function gcState_(sid, game) {
  var sh = gcTab_(), r = gcRowIdx_(sh, sid, game), st = null;
  if (r > 0) { try { st = JSON.parse(sh.getRange(r, 3).getValue() || '{}'); } catch (e) { st = null; } }
  st = st || {}; st.lv = st.lv || {}; st.days = st.days || {}; st.boss = st.boss || {};
  return st;
}
function gcPutState_(sid, game, st) {
  var keys = Object.keys(st.days).sort(); while (keys.length > GC.KEEP_DAYS) delete st.days[keys.shift()];
  var sh = gcTab_(), r = gcRowIdx_(sh, sid, game), line = [sid, game, JSON.stringify(st), new Date().toISOString()];
  if (r > 0) sh.getRange(r, 1, 1, 4).setValues([line]); else sh.appendRow(line);
}
function gcGame_(game) { var G = GC_GAMES[String(game || '')]; if (!G) throw new Error('Unknown game.'); return G; }
function gcGrade_(sid) { var g = null; try { g = kmGradeOf_(sid); } catch (e) { g = null; } return g; }
function gcYoung_(sid) { var g = gcGrade_(sid); return g != null && g >= 0 && g <= 1; }
function gcTarget_(G, grade, lvId) { var t = 3000; try { t = Number(G.target(grade, lvId)) || 3000; } catch (e) {} return t; }   /* lvId (optional): a game may give each level its own goal (moving tiles or stepping a line takes longer than typing); without it, the game's one goal */
function gcItemsOf_(G, lv) {   /* cached per level: the game's item list and a set of its keys */
  G._items = G._items || {};
  if (!G._items[lv.id]) { var list = lv.items(), set = {}; list.forEach(function (d) { set[JSON.stringify(d)] = 1; }); G._items[lv.id] = { list: list, set: set }; }
  return G._items[lv.id];
}
function gcRight_(G, lvId, d) {   /* the one right answer, or null when d is not an item of that level */
  var lv = G.levels.filter(function (x) { return x.id === lvId; })[0]; if (!lv) return null;
  if (!gcItemsOf_(G, lv).set[JSON.stringify(d)]) return null;
  var a = null; try { a = G.answer(lvId, d); } catch (e) { a = null; }
  return a == null ? null : String(a);
}
/* the same number: "0.75" and ".75", "-3" and "−3" (the page uses the same rule); anything else must match exactly */
function gcSame_(g, right) { g = String(g == null ? '' : g).replace(/\u2212/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').trim(); right = String(right).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"'); if (g === right) return true;   /* curly and straight quotes and apostrophes are the same (G-E4) */
  var num = /^-?(\d+\.?\d*|\.\d+)$/; if (!num.test(g) || !num.test(right)) return false; return Math.abs(Number(g) - Number(right)) < 1e-9; }
function gcDone_(s) { return s === 'mastered' || s === 'placed' || s === 'built'; }   /* built = one strong day: the next level opens; mastered needs a second day */
function gcCur_(G, st) { for (var i = 0; i < G.levels.length; i++) { var x = st.lv[G.levels[i].id]; if (!x || !gcDone_(x.s)) return G.levels[i].id; } return ''; }
function gcIdx_(G, id) { for (var i = 0; i < G.levels.length; i++) if (G.levels[i].id === id) return i; return -1; }
/* the skill an answer is evidence for: the game's optional skillOf(levelId, item) (a level whose items practise several rungs, e.g. a
   sorting game), else the level's own skill. A hook that throws or gives nothing falls back to the level's skill. */
function gcSkillOf_(G, lv, d) { var s = null; if (typeof G.skillOf === 'function') { try { s = G.skillOf(lv.id, d); } catch (e) { s = null; } } return s ? String(s) : String(lv.skill || ''); }
function gcMasteredSkills_(G, st) {
  var M = G.masters || {};
  return Object.keys(M).filter(function (sk) { return M[sk].length && M[sk].every(function (id) { var x = st.lv[id]; return x && x.s === 'mastered'; });   /* placed alone never masters a lesson */ });
}
function gcTodayCents_(sid, day) {
  var pre = 'gc:' + sid + ':' + day + ':';
  return moneyRowsFor_(sid).reduce(function (a, r) { return a + (String(r.key || '').indexOf(pre) === 0 ? r.cents : 0); }, 0);
}
function gcMedian_(a) { if (!a.length) return 0; var b = a.slice().sort(function (x, y) { return x - y; }); return b[Math.floor((b.length - 1) / 2)]; }
function gcAuth_(token, sid) {
  tlGuard_(token, sid);
  var sess = msSession_(token); sid = String(sid || '');
  if (!msCanSee_(sess, sid)) throw new Error('Not allowed.');
  if (!msRoster_().some(function (r) { return r.id === sid; })) throw new Error('Unknown student.');
  return sess;
}
function gcView_(G, st, sid, grade, day) {
  var cur = gcCur_(G, st), today = st.days[day] || {};
  return {
    ok: true, game: G.id, name: G.name, grade: grade, cur: cur, placed: !!st.placed, target: gcTarget_(G, grade),
    levels: G.levels.map(function (lv) { var x = st.lv[lv.id] || {}; return { id: lv.id, name: lv.name, ch: lv.ch || '', op: lv.op || '', skill: lv.skill, items: gcItemsOf_(G, lv).list, state: x.s || (lv.id === cur ? 'working' : 'new'), best: x.best || 0, days: (x.q || []).length, miss: x.miss || [], target: gcTarget_(G, grade, lv.id) }; }),
    chapters: G.chapters || [], boss: st.boss,
    today: { cents: gcTodayCents_(sid, day), cap: GC.CAP_CENTS, rounds: today.r || 0, ms: today.ms || 0 },
    rates: { right: moneyRule_('gameRight'), streak: moneyRule_('gameStreak'), best: moneyRule_('gameBest') },
    masteredSkills: gcMasteredSkills_(G, st)
  };
}

/* ---------- calls from the page ---------- */
function gcMine(token, sid, game) {
  gcAuth_(token, sid); sid = String(sid);
  var G = gcGame_(game); G.id = String(game);
  if (gcYoung_(sid)) return { ok: false, why: 'k1' };
  return gcView_(G, gcState_(sid, G.id), sid, gcGrade_(sid), gcDay_());
}

/* FROM A LESSON (row C-FLOW, games master prompt 3.0 Part 1, item 3): the lesson's SHOW ME was the first half of his day; the game is the
   YOU DO. When he has no level he may play for the lesson's rung yet (a first visit, or he has not reached it on his trail), passing that
   lesson opens it: every level before the rung's first level that is not done yet becomes placed (as "find my level" would; placed never
   masters a lesson and never pays), and he counts as placed, so the game skips the story and the trail and opens on that rung. A rung no
   level of this game teaches, or a level he already has, changes nothing. */
function gcFromLesson(token, sid, game, skill) {
  gcAuth_(token, sid); sid = String(sid); skill = String(skill || '');
  var G = gcGame_(game); G.id = String(game);
  if (gcYoung_(sid)) return { ok: false, why: 'k1' };
  var at = -1; for (var i = 0; i < G.levels.length; i++) if (String(G.levels[i].skill) === skill) { at = i; break; }
  if (at < 0) return gcView_(G, gcState_(sid, G.id), sid, gcGrade_(sid), gcDay_());
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var st = gcState_(sid, G.id), ch = false;
    for (var j = 0; j < at; j++) { var x = st.lv[G.levels[j].id] = st.lv[G.levels[j].id] || {}; if (!gcDone_(x.s)) { x.s = 'placed'; ch = true; } }
    if (!st.placed) { st.placed = true; ch = true; }
    if (ch) gcPutState_(sid, G.id, st);
    return gcView_(G, st, sid, gcGrade_(sid), gcDay_());
  } finally { lock.releaseLock(); }
}

/* STAFF PREVIEW (2026-12-02: "unlock all the features ... so that I can go in there, I can play ... people to test them"): the Curriculum Preview
   (?cp=1, src/CurriculumPreview.html) opens a game with EVERY level and chapter test open, for a made-up boy of the grade asked (default 5).
   Staff session only; read-only: no state, no money, no evidence (the preview page never calls gcStart or gcSave). */
function gcPreview(token, game, grade) {
  sgStaff_(token);
  var G = gcGame_(game); G.id = String(game);
  var g = Number(grade); if (!(g >= 2 && g <= 8)) g = 5;
  var v = gcView_(G, { lv: {}, days: {}, boss: {} }, '', g, gcDay_());
  v.levels.forEach(function (l) { l.state = 'open'; });
  v.cur = G.levels[0].id; v.placed = true; v.preview = true; v.today = { cents: 0, cap: GC.CAP_CENTS, rounds: 0, ms: 0 }; v.masteredSkills = [];
  return v;
}

/* A round starts with a single-use round id from the server (review 2026-12-02: a page-made id could be resent or invented to be paid again).
   It is kept in his state with the time it was given; gcSave takes it once, and refuses answers whose times add up to more than the time that
   really passed. At most GC.OPEN unfinished rounds are kept. */
function gcStart(token, sid, game) {
  var sess = gcAuth_(token, sid); sid = String(sid);
  var G = gcGame_(game); G.id = String(game);
  if (gcYoung_(sid)) return { ok: false, why: 'k1' };
  if (sess.role !== 'kid') return { ok: true, id: 'look' + Utilities.getUuid().replace(/-/g, '').slice(0, 12) };   /* staff only look: nothing is saved */
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var st = gcState_(sid, G.id), id = 'r' + Utilities.getUuid().replace(/-/g, '').slice(0, 20);
    st.open = st.open || {}; st.open[id] = gcNow_();
    var ids = Object.keys(st.open).sort(function (a, b) { return st.open[a] - st.open[b]; }); while (ids.length > GC.OPEN) delete st.open[ids.shift()];
    gcPutState_(sid, G.id, st);
    return { ok: true, id: id };
  } finally { lock.releaseLock(); }
}

function gcSave(token, sid, game, round) {
  var sess = gcAuth_(token, sid); sid = String(sid);
  var G = gcGame_(game); G.id = String(game);
  if (gcYoung_(sid)) return { ok: false, why: 'k1' };
  round = round || {};
  var rid = String(round.id || ''); if (!/^[A-Za-z0-9_-]{6,40}$/.test(rid)) throw new Error('Bad round.');
  var mode = ['place', 'play', 'boss'].indexOf(round.mode) >= 0 ? round.mode : 'play';
  var answers = (Array.isArray(round.answers) ? round.answers : []).slice(0, GC.MAX_ANS);
  var kid = sess.role === 'kid';   /* staff looking on a boy's page change nothing: no money, no state, no evidence */
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var day = gcDay_(), grade = gcGrade_(sid), target = gcTarget_(G, grade), st = gcState_(sid, G.id);
    if (!kid) { var v0 = gcView_(G, st, sid, grade, day); return { ok: true, look: true, paid: [], cents: 0, bad: 0, qualified: false, newBest: false, best: 0, mastered: [], placedNow: [], cur: v0.cur, today: v0.today, levels: v0.levels, masteredSkills: v0.masteredSkills, boss: v0.boss, balance: msBalanceDollars_(sid) }; }
    st.open = st.open || {};
    st.done = st.done || {};
    if (st.done[rid]) { var v1 = gcView_(G, st, sid, grade, day); return { ok: true, again: true, paid: [], cents: 0, bad: 0, qualified: false, newBest: false, best: 0, mastered: [], placedNow: [], cur: v1.cur, today: v1.today, levels: v1.levels, masteredSkills: v1.masteredSkills, bossDays: v1.boss, balance: msBalanceDollars_(sid) }; }   /* the same round again (a lost reply): already saved, nothing more */
    var issued = st.open[rid]; if (!issued) return { ok: false, why: 'round' };   /* not a round the server gave */
    delete st.open[rid];
    var used = answers.reduce(function (a, x) { return a + Math.max(0, Number(x && x.ms) || 0); }, 0);
    if (used > gcNow_() - issued + 5000 || gcNow_() - issued < answers.length * GC.MIN_GAP_MS) return { ok: false, why: 'time' };   /* longer than the real time, or faster than a boy can answer and see each stone */
    st.done[rid] = 1; var dk = Object.keys(st.done); while (dk.length > 8) delete st.done[dk.shift()];
    var cur = gcCur_(G, st), curIdx = cur ? gcIdx_(G, cur) : G.levels.length;
    var spent = gcTodayCents_(sid, day), paid = [], cents = 0, ev = [], stats = {}, streak = 0, bad = 0;
    var chOf = function (id) { var l = G.levels[gcIdx_(G, id)]; return l ? l.ch : ''; };
    var chIdx = function (c) { for (var i = 0; i < (G.chapters || []).length; i++) if (G.chapters[i].id === c) return i; return -1; };
    var bossCh = mode === 'boss' ? String(round.lv || '') : '';
    /* a chapter test: any chapter he has finished (all its levels built or placed) may be taken and won; it PAYS only for his current
       chapter or the one just before, once a day */
    var bossOk = mode === 'boss' && chIdx(bossCh) >= 0 && G.levels.filter(function (l) { return l.ch === bossCh; }).every(function (l) { var x = st.lv[l.id]; return x && gcDone_(x.s); });
    st.bossPaid = st.bossPaid || {};
    var bossPays = bossOk && !st.boss[bossCh] && (!cur || chIdx(bossCh) >= chIdx(chOf(cur)) - 1) && st.bossPaid[bossCh] !== day;
    function pay(rule, key, why) {
      var c = Math.min(moneyRule_(rule), GC.CAP_CENTS - spent); if (c <= 0) return;
      var row = moneyPost_({ sid: sid, type: 'earn', cents: c, key: 'gc:' + sid + ':' + day + ':' + G.id + ':' + key, reason: G.name + ' · ' + why, itemId: G.id });
      if (row) { spent += row.cents; cents += row.cents; paid.push({ why: why, cents: row.cents }); }
    }
    answers.forEach(function (a, i) {
      a = a || {}; var lvId = String(a.lv || ''), right = gcRight_(G, lvId, a.d);
      if (right == null || (mode === 'boss' && chOf(lvId) !== bossCh)) { bad++; streak = 0; return; }
      var ms = Math.max(0, Math.min(600000, Math.round(Number(a.ms) || 0))), ok = gcSame_(a.g, right);
      var lv = G.levels[gcIdx_(G, lvId)], s = stats[lvId] = stats[lvId] || { n: 0, ok: 0, ms: [], allFast: true };
      var helped = !!a.h; s.n++; if (ok && !helped && ms >= GC.FAST_MS) s.ms.push(ms); if (ok && !helped) s.ok++;   /* after How to do it: practice, not proof (no pay, no strong-round count) */
      if (ok && ms <= gcTarget_(G, grade, lvId) && ms >= GC.FAST_MS) s.good = (s.good || 0) + 1;   /* placement counts right answers at speed (not slower than the goal, not too fast to be real) */
      ev.push([new Date(), sid, String(gcSkillOf_(G, lv, a.d) || '').slice(0, 40), 'game', (G.id + ' ' + lvId + ' ' + JSON.stringify(a.d)).slice(0, 120), ok ? 1 : 0, a.h ? 0 : 1, 1, a.h ? 1 : 0, Math.round(ms / 1000)]);
      /* the facts he missed come back in later rounds (kept per level, at most GC.MISS) until he gets them right */
      var xl = st.lv[lvId] = st.lv[lvId] || {}, key = JSON.stringify(a.d); xl.miss = (xl.miss || []).filter(function (m) { return JSON.stringify(m) !== key; });
      if (!ok) { xl.miss.push(a.d); if (xl.miss.length > GC.MISS) xl.miss.shift(); }
      /* a paying answer: right, not too fast to be real, and at his level (or one below); in a chapter test, a chapter that may pay today.
         Only paying answers build the 10-in-a-row streak; a wrong answer ends it. */
      var counts = mode !== 'place' && ok && !helped && ms >= GC.FAST_MS && (mode === 'boss' ? bossPays : gcIdx_(G, lvId) >= curIdx - 1);
      if (!ok) streak = 0;
      if (!counts) return;
      streak++;
      pay('gameRight', rid + ':' + i, 'right answer');
      if (streak % 10 === 0) pay('gameStreak', rid + ':s' + i, '10 right in a row');
    });
    if (bossPays && cents > 0) st.bossPaid[bossCh] = day;
    var out = { ok: true, paid: paid, cents: 0, bad: bad, qualified: false, newBest: false, best: 0, mastered: [], placedNow: [], target: target };
    if (mode === 'place') {
      /* placement: walk the levels in order; a level with 2+ answers, all right and at speed, is placed (he starts after it); stop at the first
         that is not. Placed is NOT mastered: a placed level counts toward a lesson only after he wins that chapter's test. */
      for (var k = 0; k < G.levels.length; k++) {
        var id = G.levels[k].id, s0 = stats[id];
        if (!s0) break;
        if ((s0.good || 0) >= 2 && s0.n - (s0.good || 0) <= 1) {   /* 2 right at speed out of at most 3: one slow or wrong answer may pass (playtest #1252) */ var x0 = st.lv[id] = st.lv[id] || {}; if (!gcDone_(x0.s)) { x0.s = 'placed'; out.placedNow.push(id); } }
        else break;
      }
      st.placed = true;
    } else if (mode === 'play') {
      var lvId0 = String(round.lv || ''), s1 = stats[lvId0], i0 = gcIdx_(G, lvId0);
      if (i0 >= 0) {
        var x1 = st.lv[lvId0] = st.lv[lvId0] || {}, acc = s1 && s1.n ? s1.ok / s1.n : 0, med = s1 ? gcMedian_(s1.ms) : 0, tg0 = gcTarget_(G, grade, lvId0);
        out.best = x1.best || 0; out.note = { n: s1 ? s1.n : 0, need: GC.MIN_Q, acc: Math.round(acc * 100), med: med, target: tg0 };
        if (s1 && s1.n >= GC.MIN_Q && s1.ms.length >= Math.ceil(GC.MIN_Q * GC.ACC) && acc >= GC.ACC) {
          var mine = i0 >= curIdx - 1;   /* his level, or the one just below */
          if (mine && x1.best && med <= x1.best * 0.95) { pay('gameBest', 'best:' + lvId0, 'beat your best on ' + G.levels[i0].name); out.newBest = true; }
          if (med <= tg0 && (!x1.best || med < x1.best)) { x1.best = med; out.best = med; }   /* a best is saved only at the goal speed or faster */
          if (med <= tg0) {
            out.qualified = true; x1.q = x1.q || [];
            if (x1.q.indexOf(day) < 0) x1.q.push(day);
            if (x1.q.length >= 2 && x1.s !== 'mastered') { x1.s = 'mastered'; out.mastered.push(lvId0); }
            else if (x1.s !== 'mastered' && x1.s !== 'built') { x1.s = 'built'; out.built = lvId0; }   /* HoS: no busy work: the next bridge opens today (playtest #1252) */
          }
        }
        if (!x1.s) x1.s = 'working';
      }
    }
    var rn = 0, rok = 0; Object.keys(stats).forEach(function (id) { rn += stats[id].n; rok += stats[id].ok; });
    if (mode === 'play' && rn >= GC.MIN_Q && rok / rn >= GC.ACC) {   /* review counts only inside a real round: 12+ answers, 90%+ right (review 2026-12-02) */
      Object.keys(stats).forEach(function (id) {
        var sx = stats[id], xl = st.lv[id]; if (!xl || xl.s !== 'built' || id === String(round.lv || '')) return;
        if (sx.n >= 4 && sx.ok === sx.n && sx.ms.length === sx.n && gcMedian_(sx.ms) <= gcTarget_(G, grade, id)) {   /* review facts in a later round: a second strong day for that bridge */
          xl.q = xl.q || []; if (xl.q.indexOf(day) < 0) xl.q.push(day);
          if (xl.q.length >= 2) { xl.s = 'mastered'; out.mastered.push(id); }
        }
      });
    }
    if (mode === 'boss' && bossOk) {
      var n = 0, okn = 0, all = []; Object.keys(stats).forEach(function (id) { n += stats[id].n; okn += stats[id].ok; all = all.concat(stats[id].ms); });
      out.boss = { n: n, right: okn, need: GC.MIN_Q };
      if (n >= GC.MIN_Q && okn / n >= GC.ACC && all.length && gcMedian_(all) <= target) {
        st.boss[bossCh] = st.boss[bossCh] || day; out.bossWon = bossCh; st.bossTry = st.bossTry || {};
        /* the chapter test is one strong day for each placed level: a second strong day (another round or test, another day) masters it */
        G.levels.forEach(function (l) { var x = st.lv[l.id]; if (l.ch === bossCh && x && (x.s === 'placed' || x.s === 'built')) { x.q = x.q || []; if (x.q.indexOf(day) < 0) x.q.push(day); if (x.q.length >= 2) { x.s = 'mastered'; out.mastered.push(l.id); } } });
      }
    }
    var d = st.days[day] = st.days[day] || { r: 0, ms: 0 };
    if (mode !== 'place') d.r++;
    if (mode !== 'place' && rn >= GC.MIN_Q && rok / rn >= GC.ROUND_ACC) d.f = (d.f || 0) + 1;   /* a FULL round (12+ answers, 80%+ right): covers one thing on today's list (DailyPlan.js) */
    d.ms += answers.reduce(function (a, x) { return a + Math.min(60000, Math.max(0, Number(x && x.ms) || 0)); }, 0);
    gcPutState_(sid, G.id, st);
    if (ev.length) { var es = msTab_('evidence'); es.getRange(es.getLastRow() + 1, 1, ev.length, ev[0].length).setValues(ev); }
    if (cents > 0) { try { moneyStreak_(sid); } catch (e) {} }
    var view = gcView_(G, st, sid, grade, day);
    out.cents = cents; out.cur = view.cur; out.today = view.today; out.levels = view.levels; out.masteredSkills = view.masteredSkills; out.bossDays = view.boss;
    out.balance = msBalanceDollars_(sid);
    return out;
  } finally { lock.releaseLock(); }
}

/* ---------- Independent Study (src/ClassesBucket.js): his game line for today ----------
   { t:'game', k:'GAME', name, skill:'GAME.<id>', lesson, done } ; done = he played one round of it today; null for a K-1 boy and when every
   level is mastered or placed (a built level still waiting for its second day keeps the line). ClassMode.html opens TLGAME for skill ids that start with GAME. */
/* THE GAMES ON THE SKILL LADDER (master prompt 1.5, section 1c): for each ladder rung (skill id), the game levels that practise it,
   in the game's order: { skill: [{ g: game id, name, m: true when the game can master the rung, lv: [level names] }] }. Staff only, read-only, no money. */
function gcLadder(token) { sgStaff_(token); return gcLadder_(); }
function gcLadder_() {
  var o = {};
  Object.keys(GC_GAMES).forEach(function (k) { var G = GC_GAMES[k], M = G.masters || {};
    (G.levels || []).forEach(function (l) { if (!l.skill) return; var a = o[l.skill] = o[l.skill] || [], e = null;
      a.forEach(function (x) { if (x.g === k) e = x; });
      if (!e) { e = { g: k, name: String(G.name || k), m: Object.prototype.hasOwnProperty.call(M, l.skill), lv: [] }; a.push(e); }
      e.lv.push(String(l.name || l.id)); }); });
  return o;
}
function gcBucketLine_(sid, game, day) {
  var G = GC_GAMES[String(game || '')]; if (!G) return null; G.id = String(game);
  if (gcYoung_(sid)) return null;
  var st = gcState_(sid, G.id), cur = gcCur_(G, st);
  if (!cur) G.levels.some(function (l) { var x = st.lv[l.id]; if (x && x.s === 'built') { cur = l.id; return true; } return false; });   /* every bridge built, one still waits for its second day */
  day = day || gcDay_(); var d = st.days[day] || {};
  if (!cur) {   /* THE GAME IS THE REVIEW (master prompt 1.4): every level done, so he comes back for one round when he has played none in GC.REVIEW_GAP days */
    var from = moneyShift_(day, -GC.REVIEW_GAP), recent = Object.keys(st.days).some(function (k) { var x = st.days[k] || {}; return k < day && k > from && (x.r || 0) >= 1; });
    if (recent || !G.levels.length) return null;
    return { t: 'game', k: 'GAME', name: G.name, subj: G.subj || '', skill: 'GAME.' + G.id, review: true, lesson: G.name + ': a short review round', done: (d.r || 0) >= 1 };
  }
  var lv = G.levels[gcIdx_(G, cur)];
  return { t: 'game', k: 'GAME', name: G.name, subj: G.subj || '', skill: 'GAME.' + G.id, lesson: G.name + ': ' + (st.placed ? lv.name : 'find your bridge'), done: (d.r || 0) >= 1 };
}
