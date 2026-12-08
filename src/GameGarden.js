/* GameGarden.js: THE SKY GARDEN, the server side (Games row G-E7; design docs/games/designs/G-E7.md; master prompt 2.3).
   Science he can try: every item is a working model in the garden set up for one "what happens if"; he predicts ON the model (a ghost
   shadow, a sun station, a bin) and that prediction IS the answer, checked here; then the model runs and shows the truth.
   The page: src/GameGardenUI.html (the world, on the kit: TLStage, TLVoice, TLDirector) on src/GameCoreUI.html (the core).
   SCI is a BOTH row (docs/GAME-PLAN.md section 3): every answer is evidence only, masters stays EMPTY, the lesson's check decides.
   Gate 2 (the 30-second sample): only A2 Shadow Clocks (SCI.SKY.L03.02) is registered; chapter 1 (A1-A10) joins at gate 3.
   Every bank comes from the rung's own lesson (packs/ScienceMore.html, SCI.SKY.L03.02: practice[] p1-p7, check[] c1-c3; `from` names
   them), plus variants made by the same rule. answer() is the ONE right answer from the rung's rule; tests/lib/gamegarden.js re-derives
   every answer by a second, independent function (the sun's real geometry) and maps every lesson item to the bank. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
var GG_ = (function () {
  /* THE SUN COURT'S MODEL (the page draws the same numbers): the brass sun arc runs from the east wall up and over to the west wall,
     tilted 35 degrees toward the south (Baltimore's sun is never straight overhead); a station is the sun's angle along the arc from the
     east horizon. A shadow falls away from the sun; it is long when the sun is low, short when it is high (7a in the design page). */
  var SUN = { early: 18, am: 50, noon: 90, pm: 130, late: 162 };
  var SUN_NAME = { early: 'early morning', am: 'mid-morning', noon: 'midday', pm: 'mid-afternoon', late: 'late evening' };
  /* the shadow each station makes (the rung's rule in the lesson's own words: p6 "early morning: long, toward the west", "noon: short,
     under the stick", "late evening: long, toward the east"; c3 "long, shorter, shortest at noon, long again"); none: no sun, no shadow (p3) */
  var SHADOW = { early: 'long-w', am: 'mid-w', noon: 'short', pm: 'mid-e', late: 'long-e', none: 'none' };
  var LEN = { 'long-w': 3, 'long-e': 3, 'mid-w': 2, 'mid-e': 2, short: 1, none: 0 };
  var SHADOW_NAME = { 'long-w': 'long, toward the west', 'mid-w': 'shorter, toward the west', short: 'short, under the stick',
    'mid-e': 'shorter, toward the east', 'long-e': 'long, toward the east', none: 'no shadow' };
  /* what blocks the light (p4, p7; the lesson's own lists; "a parked car" is the garden's cart, the same solid thing in the sun) */
  var BLOCKS = { tree: true, fence: true, boy: true, cart: true, window: false, air: false };
  var THING_NAME = { post: 'the stick', tree: 'the apple tree', fence: 'the wooden fence', boy: 'a boy standing up', cart: 'the garden cart',
    window: 'the clear glass window', air: 'the open air' };
  /* the order items, the lesson's own tiles in the right order (p1, c3) */
  var TILES = { p1: ['long in the morning', 'short at midday', 'long in the evening'], c3: ['long shadow', 'shorter shadow', 'shortest at noon', 'long again'] };
  /* the dark spot (p5: a light, something to block it, a place for it to fall): it falls behind the thing, away from the light */
  var SPOT_NAME = { away: 'behind the stick, away from the sun', front: 'in front, toward the sun', side: 'off to the side, in the sun' };

  function bankA2() {
    var o = [];
    /* PREDICT the shadow: the sun is set, he taps the ghost shadow that will happen */
    ['post', 'tree', 'boy'].forEach(function (ob) {
      ['early', 'am', 'noon', 'pm', 'late'].forEach(function (s) {
        var opts = s === 'am' || s === 'pm' ? ['mid-w', 'short', 'mid-e'] : ['long-w', 'short', 'long-e'];
        var from = s === 'early' ? ['p3', 'p6', 'c2'] : s === 'late' ? ['p6', 'c2'] : s === 'noon' ? ['p3', 'p6', 'c1'] : ['c3'];
        o.push({ k: 'pr', ob: ob, sun: s, opts: opts, from: from });
      });
    });
    o.push({ k: 'pr', ob: 'post', sun: 'none', opts: ['long-w', 'short', 'none'], from: ['p3'] });
    o.push({ k: 'pr', ob: 'tree', sun: 'none', opts: ['none', 'short', 'long-e'], from: ['p3'] });
    /* PREDICT the dark spot (p5) */
    ['early', 'am', 'pm', 'late'].forEach(function (s) { o.push({ k: 'sp', ob: 'post', sun: s, opts: ['front', 'away', 'side'], from: ['p5'] }); });
    /* SET the sun: the shadow is asked; he taps the station the sun must stand at (3-5 notches, never 2, never starting on the answer) */
    [['longest', ['early', 'am', 'noon'], 'noon'], ['longest', ['noon', 'pm', 'late'], 'pm'], ['shortest', ['early', 'am', 'noon'], 'early'],
     ['shortest', ['noon', 'pm', 'late'], 'late'], ['shortest', ['am', 'noon', 'pm'], 'am'], ['shortest', ['early', 'am', 'noon', 'pm', 'late'], 'late'],
     ['long-w', ['early', 'noon', 'late'], 'noon'], ['long-e', ['early', 'noon', 'late'], 'noon'], ['long-w', ['early', 'am', 'noon', 'pm'], 'pm'],
     ['long-e', ['am', 'noon', 'pm', 'late'], 'am']].forEach(function (x) {
      o.push({ k: 'st', ob: 'post', want: x[0], notches: x[1], start: x[2], from: x[0] === 'longest' ? ['c2', 'p3'] : x[0] === 'shortest' ? ['c1', 'p3'] : ['p6'] });
    });
    /* SORT the time: long shadow, or short shadow? (p2, the lesson's four times) */
    [['early', 'early'], ['late', 'late'], ['midday', 'noon'], ['lunch', 'noon']].forEach(function (x) {
      ['post', 'tree'].forEach(function (ob) { o.push({ k: 'sl', ob: ob, t: x[0], sun: x[1], from: ['p2'] }); });
    });
    /* SORT the thing: makes a shadow, or lets light through? (p4, p7) */
    [['tree', ['p4']], ['fence', ['p4', 'p7']], ['boy', ['p4']], ['cart', ['p7']], ['window', ['p4', 'p7']], ['air', ['p4', 'p7']]].forEach(function (x) {
      o.push({ k: 'sb', ob: x[0], sun: 'am', from: x[1] });
    });
    /* SEQUENCE: the stick's shadow through the day (p1, c3; the core's order input) */
    o.push({ k: 'sq', ob: 'post', from: ['p1'] }, { k: 'sq', ob: 'post', from: ['c3'] });
    return o;
  }

  function lenOf(n) { return LEN[SHADOW[n]]; }
  function answerA2(d) {
    if (!d || typeof d !== 'object') return null;
    if (d.k === 'pr') { var a = SHADOW[d.sun]; return a && (d.opts || []).indexOf(a) >= 0 ? a : null; }
    if (d.k === 'sp') return SUN[d.sun] != null ? 'away' : null;
    if (d.k === 'st') {
      var ns = (d.notches || []).filter(function (n) { return SUN[n] != null; }), hit;
      if (d.want === 'longest' || d.want === 'shortest') {
        var best = d.want === 'longest' ? Math.max.apply(null, ns.map(lenOf)) : Math.min.apply(null, ns.map(lenOf));
        hit = ns.filter(function (n) { return lenOf(n) === best; });
      } else hit = ns.filter(function (n) { return SHADOW[n] === d.want; });
      return hit.length === 1 && hit[0] !== d.start ? hit[0] : null;
    }
    if (d.k === 'sl') { var L = lenOf(d.sun); return L === 3 ? 'long' : L === 1 ? 'short' : null; }
    if (d.k === 'sb') return BLOCKS[d.ob] == null ? null : BLOCKS[d.ob] ? 'shadow' : 'light';
    if (d.k === 'sq') { var t = TILES[(d.from || [])[0]]; return t ? t.join(', ') : null; }
    return null;
  }
  /* the item in a teacher's plain words ("Most missed this week") */
  function plain(d) {
    if (!d) return '';
    if (d.k === 'pr') return 'Sun at ' + (SUN_NAME[d.sun] || 'none (hidden)') + ': where does the shadow of ' + THING_NAME[d.ob] + ' fall?';
    if (d.k === 'sp') return 'Sun at ' + SUN_NAME[d.sun] + ': where does the dark spot fall?';
    if (d.k === 'st') return 'Set the sun to make the ' + (d.want === 'longest' ? 'longest shadow' : d.want === 'shortest' ? 'shortest shadow' : SHADOW_NAME[d.want] + ' shadow');
    if (d.k === 'sl') return SUN_NAME[d.sun] + ': long shadow or short shadow?';
    if (d.k === 'sb') return THING_NAME[d.ob] + ': makes a shadow, or lets light through?';
    if (d.k === 'sq') return 'Order: ' + TILES[d.from[0]].join(', ');
    return '';
  }
  return { SUN: SUN, SUN_NAME: SUN_NAME, SHADOW: SHADOW, LEN: LEN, SHADOW_NAME: SHADOW_NAME, BLOCKS: BLOCKS, THING_NAME: THING_NAME, TILES: TILES, SPOT_NAME: SPOT_NAME,
    bankA2: bankA2, answerA2: answerA2, plain: plain };
})();
GC_GAMES.garden = {
  id: 'garden',
  name: 'The Sky Garden',
  subj: 'Science',
  levels: [
    { id: 'A2', ch: 'c1', skill: 'SCI.SKY.L03.02', name: 'Shadow Clocks', items: function () { return GG_.bankA2(); } }
  ],
  chapters: [{ id: 'c1', name: 'The Spring Morning' }],
  answer: function (lv, d) { return lv === 'A2' ? GG_.answerA2(d) : null; },
  show: function (lv, d) { return GG_.plain(d); },
  target: function (grade) { return grade != null && grade <= 4 ? 9000 : 8000; },   /* includes the 3 s voice lead (design section 9) */
  masters: {}   /* SCI is BOTH: evidence only; the lesson's check passes the skill */
};
