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
       that lesson mastered in his saved state (only GAME skills are listed in masters);
     - EVIDENCE: every answer is an evidence row (phase 'game') under its level's skill, the same tab lessons write, for his teacher and the
       gap map.
   Calls (boys; staff may look): gcMine(token, sid, game), gcSave(token, sid, game, round). Kindergarten and Grade 1 boys: { ok:false, why:'k1' }. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
var GC = { TAB: 'MS_Games', H: ['sid', 'game', 'json', 'updated'], CAP_CENTS: 2500, FAST_MS: 400, MIN_Q: 12, ACC: 0.9, MAX_ANS: 40, KEEP_DAYS: 21 };

function gcDay_() { return moneyDay_(); }   /* tests replace this with the day of their made-up clock */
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
function gcTarget_(G, grade) { var t = 3000; try { t = Number(G.target(grade)) || 3000; } catch (e) {} return t; }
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
function gcDone_(s) { return s === 'mastered' || s === 'placed'; }
function gcCur_(G, st) { for (var i = 0; i < G.levels.length; i++) { var x = st.lv[G.levels[i].id]; if (!x || !gcDone_(x.s)) return G.levels[i].id; } return ''; }
function gcIdx_(G, id) { for (var i = 0; i < G.levels.length; i++) if (G.levels[i].id === id) return i; return -1; }
function gcMasteredSkills_(G, st) {
  var M = G.masters || {};
  return Object.keys(M).filter(function (sk) { return M[sk].length && M[sk].every(function (id) { var x = st.lv[id]; return x && gcDone_(x.s); }); });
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
    levels: G.levels.map(function (lv) { var x = st.lv[lv.id] || {}; return { id: lv.id, name: lv.name, ch: lv.ch || '', op: lv.op || '', skill: lv.skill, items: gcItemsOf_(G, lv).list, state: x.s || (lv.id === cur ? 'working' : 'new'), best: x.best || 0, days: (x.q || []).length }; }),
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

function gcSave(token, sid, game, round) {
  var sess = gcAuth_(token, sid); sid = String(sid);
  var G = gcGame_(game); G.id = String(game);
  if (gcYoung_(sid)) return { ok: false, why: 'k1' };
  round = round || {};
  var rid = String(round.id || ''); if (!/^[A-Za-z0-9_-]{6,40}$/.test(rid)) throw new Error('Bad round.');
  var mode = ['place', 'play', 'boss'].indexOf(round.mode) >= 0 ? round.mode : 'play';
  var answers = (Array.isArray(round.answers) ? round.answers : []).slice(0, GC.MAX_ANS);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var day = gcDay_(), grade = gcGrade_(sid), target = gcTarget_(G, grade), st = gcState_(sid, G.id);
    var cur = gcCur_(G, st), curIdx = cur ? gcIdx_(G, cur) : G.levels.length;
    var spent = gcTodayCents_(sid, day), paid = [], cents = 0, ev = [], stats = {}, streak = 0, bad = 0;
    var kid = sess.role === 'kid' || sess.sid === sid;   /* staff looking on a boy's page never earn him money */
    function pay(rule, key, why) {
      if (!kid) return;
      var c = Math.min(moneyRule_(rule), GC.CAP_CENTS - spent); if (c <= 0) return;
      var row = moneyPost_({ sid: sid, type: 'earn', cents: c, key: 'gc:' + sid + ':' + day + ':' + G.id + ':' + key, reason: G.name + ' · ' + why, itemId: G.id });
      if (row) { spent += row.cents; cents += row.cents; paid.push({ why: why, cents: row.cents }); }
    }
    answers.forEach(function (a, i) {
      a = a || {}; var lvId = String(a.lv || ''), right = gcRight_(G, lvId, a.d);
      if (right == null) { bad++; streak = 0; return; }
      var ms = Math.max(0, Math.min(600000, Math.round(Number(a.ms) || 0))), ok = String(a.g == null ? '' : a.g).trim() === right;
      var lv = G.levels[gcIdx_(G, lvId)], s = stats[lvId] = stats[lvId] || { n: 0, ok: 0, ms: [], allFast: true };
      s.n++; if (ok) { s.ok++; if (ms >= GC.FAST_MS) s.ms.push(ms); } if (!ok || ms > target) s.allFast = false;   /* taps too fast to be real never count toward speed or a best */
      ev.push([new Date(), sid, String(lv.skill || '').slice(0, 40), 'game', (G.id + ' ' + lvId + ' ' + JSON.stringify(a.d)).slice(0, 120), ok ? 1 : 0, a.h ? 0 : 1, 1, a.h ? 1 : 0, Math.round(ms / 1000)]);
      /* a paying answer: right, not too fast to be real, and at his level (or one below; any level in a boss round). Only paying answers
         build the 10-in-a-row streak; a wrong answer ends it. */
      var counts = mode !== 'place' && ok && ms >= GC.FAST_MS && (mode === 'boss' || gcIdx_(G, lvId) >= curIdx - 1);
      if (!ok) streak = 0;
      if (!counts) return;
      streak++;
      pay('gameRight', rid + ':' + i, 'right answer');
      if (streak % 10 === 0) pay('gameStreak', rid + ':s' + i, '10 right in a row');
    });
    var out = { ok: true, paid: paid, cents: 0, bad: bad, qualified: false, newBest: false, best: 0, mastered: [], placedNow: [] };
    if (mode === 'place') {
      /* placement: walk the levels in order; a level with 2+ answers, all right and at speed, is placed; stop at the first that is not */
      for (var k = 0; k < G.levels.length; k++) {
        var id = G.levels[k].id, s0 = stats[id];
        if (!s0) break;
        if (s0.n >= 2 && s0.allFast) { var x0 = st.lv[id] = st.lv[id] || {}; if (!gcDone_(x0.s)) { x0.s = 'placed'; out.placedNow.push(id); } }
        else break;
      }
      st.placed = true;
    } else if (mode === 'play') {
      var lvId0 = String(round.lv || ''), s1 = stats[lvId0];
      if (gcIdx_(G, lvId0) >= 0 && s1 && s1.n >= GC.MIN_Q && s1.ms.length >= Math.ceil(GC.MIN_Q * GC.ACC)) {
        var acc = s1.ok / s1.n, med = gcMedian_(s1.ms), x1 = st.lv[lvId0] = st.lv[lvId0] || {};
        out.best = x1.best || 0;
        if (acc >= GC.ACC) {
          if (x1.best && med < x1.best) { pay('gameBest', 'best:' + lvId0, 'beat your best on ' + G.levels[gcIdx_(G, lvId0)].name); out.newBest = true; }
          if (!x1.best || med < x1.best) { x1.best = med; out.best = med; }
          if (med <= target) {
            out.qualified = true; x1.q = x1.q || [];
            if (x1.q.indexOf(day) < 0) x1.q.push(day);
            if (x1.q.length >= 2 && x1.s !== 'mastered') { x1.s = 'mastered'; out.mastered.push(lvId0); }
          }
        }
        if (!x1.s) x1.s = 'working';
      }
    } else {
      var ch = String(round.lv || ''); if ((G.chapters || []).some(function (c) { return c.id === ch; }) && answers.length >= GC.MIN_Q) {
        var n = 0, okn = 0; Object.keys(stats).forEach(function (id) { n += stats[id].n; okn += stats[id].ok; });
        if (n && okn / n >= GC.ACC) { st.boss[ch] = st.boss[ch] || day; out.bossWon = ch; }
      }
    }
    var d = st.days[day] = st.days[day] || { r: 0, ms: 0 };
    if (mode !== 'place') d.r++;
    d.ms += answers.reduce(function (a, x) { return a + Math.min(60000, Math.max(0, Number(x && x.ms) || 0)); }, 0);
    gcPutState_(sid, G.id, st);
    if (ev.length) { var es = msTab_('evidence'); es.getRange(es.getLastRow() + 1, 1, ev.length, ev[0].length).setValues(ev); }
    if (cents > 0) { try { moneyStreak_(sid); } catch (e) {} }
    var view = gcView_(G, st, sid, grade, day);
    out.cents = cents; out.cur = view.cur; out.today = view.today; out.levels = view.levels; out.masteredSkills = view.masteredSkills; out.boss = view.boss;
    out.balance = msBalanceDollars_(sid);
    return out;
  } finally { lock.releaseLock(); }
}

/* ---------- Independent Study (src/ClassesBucket.js): his game line for today ----------
   { t:'game', k:'GAME', name, skill:'GAME.<id>', lesson, done } ; done = he played one round of it today; null for a K-1 boy and when he
   has built every level (nothing left to practise). ClassMode.html opens TLGAME for skill ids that start with GAME. */
function gcBucketLine_(sid, game, day) {
  var G = GC_GAMES[String(game || '')]; if (!G) return null; G.id = String(game);
  if (gcYoung_(sid)) return null;
  var st = gcState_(sid, G.id), cur = gcCur_(G, st); if (!cur) return null;
  var lv = G.levels[gcIdx_(G, cur)], d = st.days[day || gcDay_()] || {};
  return { t: 'game', k: 'GAME', name: G.name, skill: 'GAME.' + G.id, lesson: G.name + ': ' + (st.placed ? lv.name : 'find your bridge'), done: (d.r || 0) >= 1 };
}
