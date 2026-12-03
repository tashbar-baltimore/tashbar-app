/* THE GAME CHECKS (games master prompt 2.0, Part 4, gate 0 d; board row G-KIT). Run on every pull request against EVERY game, so a new
   game gets them by registering itself; nothing here names a game.
   server(): on the real server code, for every game in GC_GAMES:
     - B11 LADDER ORDER: every level's skill is a real rung of its subject's ladder (src/Placement.js: the K-8 lists, and for a subject with
       no list of its own, e.g. Lashon Kodesh LK.*, the curriculum index in id order, plIdxList_), and the levels run in the ladder's order
       (a level never comes after a level on a later rung of the same ladder);
     - ANSWER KEY: every level has items, no item twice, and the server gives every item ONE right answer (a non-empty string), the same
       one the page will be told; masters only names real rungs and real levels;
     - its target speed is a number of milliseconds for every grade 2-8.
   Games that were live before these checks and break one are listed in tests/gamecheck-baseline.json with what they break; that list may
   only shrink (never add a game or a break to it), and a listed game may not break anything new.
   page(pg): the browser part (B1, B3, B4, B5, B6, B7 played by a simulated boy) is added game by game as each game exposes its check log
   (window.GAMECHECK); see docs/games/GAME-KIT-PLAN.md. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm'), fs = require('fs'), path = require('path');

function server() {
  const fails = [], oks = [];
  const rt = createRuntime({ store: { books: {}, props: {} } });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const all = JSON.parse(vm.runInContext(`(function () {
    plCore_();
    var lists = [MATH_K8, READ_K8, SCI_K8, LANG_K8, SS_K12], out = {};
    function ladderOf(skill) {
      for (var i = 0; i < lists.length; i++) { var ids = (lists[i] || []).map(function (x) { return x[0]; }), n = ids.indexOf(skill); if (n >= 0) return { lad: 'K8-' + i, at: n }; }
      var seg = String(skill).split('.')[0], ix = plIdxList_(seg).map(function (x) { return x[0]; }), m = ix.indexOf(skill);
      return m >= 0 ? { lad: 'IDX-' + seg, at: m } : null;
    }
    Object.keys(GC_GAMES).forEach(function (g) {
      var G = GC_GAMES[g], o = { levels: [], masters: G.masters || {}, target: [] };
      for (var gr = 2; gr <= 8; gr++) o.target.push(G.target ? G.target(gr) : null);
      (G.levels || []).forEach(function (l) {
        var items = [], keys = {}, dup = 0, noAns = 0;
        try { items = l.items() || []; } catch (e) { items = []; }
        items.forEach(function (d) { var k = JSON.stringify(d); if (keys[k]) dup++; keys[k] = 1; var a = gcRight_(G, l.id, d); if (a == null || String(a) === '') noAns++; });
        o.levels.push({ id: l.id, skill: l.skill, rung: ladderOf(l.skill), n: items.length, dup: dup, noAns: noAns });
      });
      out[g] = o;
    });
    return JSON.stringify(out);
  })()`, rt.ctx));
  let base = {};
  try { base = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'gamecheck-baseline.json'), 'utf8')).games || {}; } catch (e) { base = {}; }
  const ids = Object.keys(all);
  ids.forEach(g => {
    const G = all[g], bad = [];
    G.levels.forEach(l => {
      if (!l.rung) bad.push('B11 ' + l.id + ': ' + l.skill + ' is not a rung of any ladder');
      if (!l.n) bad.push('KEY ' + l.id + ': no items');
      if (l.dup) bad.push('KEY ' + l.id + ': ' + l.dup + ' items twice');
      if (l.noAns) bad.push('KEY ' + l.id + ': ' + l.noAns + ' items with no right answer');
    });
    /* order: on each ladder, a level never comes after a level on a later rung */
    const top = {};
    G.levels.forEach(l => {
      if (!l.rung) return; const t = top[l.rung.lad];
      if (t && l.rung.at < t.at) bad.push('B11 ' + l.id + ' (' + l.skill + ') comes after ' + t.id + ' (' + t.skill + '), a later rung');
      if (!t || l.rung.at > t.at) top[l.rung.lad] = { at: l.rung.at, id: l.id, skill: l.skill };
    });
    const lvIds = G.levels.map(l => l.id), skills = G.levels.map(l => l.skill);
    Object.keys(G.masters).forEach(sk => {
      if (skills.indexOf(sk) < 0) bad.push('KEY masters names ' + sk + ', which no level teaches');
      (G.masters[sk] || []).forEach(id => { if (lvIds.indexOf(id) < 0) bad.push('KEY masters ' + sk + ' names level ' + id + ', which does not exist'); });
    });
    if (G.target.some(t => !(t > 0))) bad.push('KEY target(grade) must give milliseconds for grades 2-8 (got ' + G.target.join(',') + ')');
    const known = base[g] || [], fresh = bad.filter(b => known.indexOf(b) < 0);
    fresh.forEach(b => fails.push('game checks: ' + g + ': ' + b));
    const gone = known.filter(b => bad.indexOf(b) < 0);
    if (gone.length) fails.push('game checks: ' + g + ' no longer breaks ' + gone.length + ' line(s) of tests/gamecheck-baseline.json: take them out (the list only shrinks): ' + gone.slice(0, 3).join(' | '));
  });
  Object.keys(base).forEach(g => { if (ids.indexOf(g) < 0) fails.push('game checks: tests/gamecheck-baseline.json lists ' + g + ', which is not a game: take it out'); });
  oks.push('game checks (server): ' + ids.length + ' games (' + ids.join(', ') + '): every level a real rung in ladder order, every item one right answer, masters real' + (Object.keys(base).length ? ' (known breaks of live games held in tests/gamecheck-baseline.json)' : ''));
  return { fails, oks };
}

module.exports = { server };
