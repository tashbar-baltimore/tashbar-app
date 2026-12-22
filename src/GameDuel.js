/* GameDuel.js: THE GAME DUEL (Games Sprint row G-E8, design docs/games/designs/G-E8.md).
   The Chavrusa Arena (src/Arena.js, page src/ShCity.html) with the questions of every live game's levels, so two boys can duel on a game skill.
   - arGameLevels(token): the games he has played and, in each, the levels he REACHED (built, mastered or placed past, or the level he is on now),
     in the game's own ladder order. Only games with a duel(lv, d) hook on GC_GAMES are offered.
   - arGameOpen(token, { game, lv, mode, av }): the SERVER deals 10 items of that level (20 in Lightning), takes each right answer from the game's
     own answer() (the same function that checks his game answers), the wrong choices from the game's duel() hook, drops a wrong choice that
     equals the right answer, shuffles, and opens the duel through the Arena's own opener. The page never sends a right answer.
   - gdCanJoin_(sid, game): arJoin asks it; a guest who has not reached that level is not joined (no boy meets a later rung in a duel).
   A Game Duel pays NO money and masters NOTHING (a choice of 4 is easier than the game's own pad): only Arena points, as every duel
   (arPoints_). It never changes his game state. Each answer is evidence (phase 'arena') under the level's skill, through the Arena page. */
var GD = { N: 10, N_LT: 20 };

function gdGames_() { return Object.keys(GC_GAMES).filter(function (k) { return GC_GAMES[k] && typeof GC_GAMES[k].duel === 'function' && Array.isArray(GC_GAMES[k].levels); }); }
function gdGame_(id) { id = String(id || ''); if (gdGames_().indexOf(id) < 0) throw new Error('That game has no duels yet. Pick another one!'); var G = GC_GAMES[id]; G.id = id; return G; }
/* the levels he reached, in the game's order: every built, mastered or placed level, and the one he is on now */
function gdReached_(G, st) {
  var cur = gcCur_(G, st);
  return G.levels.filter(function (lv) { var x = st.lv[lv.id]; return (x && gcDone_(x.s)) || lv.id === cur; }).map(function (lv) { return lv.id; });
}
/* a level can be dealt when its game's duel() makes a question from at least 5 of its items (a game may keep a level out: duel() gives null) */
function gdDealable_(G, lv) {
  G._duelOk = G._duelOk || {};
  if (G._duelOk[lv.id] == null) { var n = 0; gcItemsOf_(G, lv).list.some(function (d) { var h = null; try { h = G.duel(lv.id, d); } catch (e) { h = null; } if (h && h.q) n++; return n >= 5; }); G._duelOk[lv.id] = n >= 5; }
  return G._duelOk[lv.id];
}
function gdPlayed_(st) { return Object.keys(st.lv || {}).length > 0 || Object.keys(st.days || {}).length > 0; }
function gdCanJoin_(sid, game) {
  var G = gdGame_(game.id), lv = G.levels.filter(function (x) { return x.id === game.lv; })[0];
  if (!lv) throw new Error('This duel has ended.');
  if (gcYoung_(sid) || gdReached_(G, gcState_(sid, G.id)).indexOf(lv.id) < 0)
    throw new Error('This duel is on ' + lv.name + '. You have not reached it in ' + G.name + ' yet. Ask for one you both did!');
  return true;
}
/* one Arena question from one game item: { q, o, a, id } with the right answer on the server only */
function gdQ_(G, lv, d) {
  var right = gcRight_(G, lv.id, d); if (right == null) return null;
  var h = null; try { h = G.duel(lv.id, d); } catch (e) { h = null; }
  if (!h || !h.q || !Array.isArray(h.o)) return null;
  var seen = [right], wrong = [];
  h.o.forEach(function (x) { x = String(x == null ? '' : x).trim(); if (x && wrong.length < 3 && !seen.some(function (y) { return gcSame_(x, y) || x.toLowerCase() === String(y).toLowerCase(); })) { seen.push(x); wrong.push(x); } });
  if (wrong.length < 2) return null;
  var o = gdShuffle_([right].concat(wrong));
  return { q: String(h.q), o: o, a: o.indexOf(right), id: gcSkillOf_(G, lv, d), pic: '' };
}
function gdShuffle_(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

function arGameLevels(token) {
  var s = arKid_(token); if (gcYoung_(s.sid)) return { ok: true, games: [] };
  var out = [];
  gdGames_().forEach(function (id) {
    var G = GC_GAMES[id], st = gcState_(s.sid, id); if (!gdPlayed_(st)) return;
    var cur = gcCur_(G, st), R = gdReached_(G, st);
    var lvs = G.levels.filter(function (lv) { return R.indexOf(lv.id) >= 0 && gdDealable_(G, lv); }); if (!lvs.length) return;
    out.push({ id: id, name: G.name, levels: lvs.map(function (lv) { return { id: lv.id, name: lv.name, now: lv.id === cur }; }) });
  });
  return { ok: true, games: out };
}
function arGameOpen(token, pack) {
  var s = arKid_(token); pack = pack || {};
  var G = gdGame_(pack.game), lv = G.levels.filter(function (x) { return x.id === String(pack.lv || ''); })[0];
  if (!lv || !gdDealable_(G, lv)) throw new Error('Pick a level first.');
  gdCanJoin_(s.sid, { id: G.id, lv: lv.id });
  var lt = pack.mode === 'lightning', want = lt ? GD.N_LT : GD.N, qs = [];
  gdShuffle_(gcItemsOf_(G, lv).list).some(function (d) { var q = gdQ_(G, lv, d); if (q) qs.push(q); return qs.length >= want; });
  var label = G.name + ': ' + lv.name;
  return arOpen_(s, { subject: String(lv.skill || '').split('.')[0], topic: label, label: (lt ? '⚡ ' : '') + label, qs: qs, mode: lt ? 'lightning' : 'classic', av: pack.av,
    game: { id: G.id, lv: lv.id, name: label } });
}
