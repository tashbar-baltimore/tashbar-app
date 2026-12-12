/* GameGarden.js: THE SKY GARDEN, the server side (Games row G-E7; design docs/games/designs/G-E7.md; master prompt 2.3).
   Science he can try: every item is a working model in the garden set up for one "what happens if"; he predicts ON the model (a ghost
   shadow, a sun station, a bin) and that prediction IS the answer, checked here; then the model runs and shows the truth.
   The page: src/GameGardenUI.html (the world, on the kit: TLStage, TLVoice, TLDirector) on src/GameCoreUI.html (the core).
   SCI is a BOTH row (docs/GAME-PLAN.md section 3): every answer is evidence only, masters stays EMPTY, the lesson's check decides.
   Gate 2 (the 30-second sample): only A2 Shadow Clocks (SCI.SKY.L03.02) is registered; chapter 1 (A1-A10) joins at gate 3. The other
   chapter-1 banks and answer keys (A1, A3-A10) are written below in GG1_ and are NOT registered, so nothing new is playable yet.
   Every bank comes from the rung's own lesson (packs/ScienceMore.html, SCI.SKY.L03.02: practice[] p1-p7, check[] c1-c3; `from` names
   them), plus variants made by the same rule. answer() is the ONE right answer from the rung's rule; tests/lib/gamegarden.js re-derives
   every answer by a second, independent function (the sun's real geometry) and maps every lesson item to the bank. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
var GG_ = (function () {
  /* THE SUN COURT'S MODEL (the page draws the same numbers): the brass sun arc runs from the east wall up and over to the west wall,
     tilted 35 degrees toward the south (Baltimore's sun is never straight overhead); a station is the sun's angle along the arc from the
     east horizon. A shadow falls away from the sun; it is long when the sun is low, short when it is high (7a in the design page). */
  var SUN = { early: 14, am: 34, noon: 90, pm: 146, late: 166 };
  var SUN_NAME = { early: 'early morning', am: 'mid-morning', noon: 'midday', pm: 'mid-afternoon', late: 'near sunset' };   /* "late evening" reads as after sunset (review 4) */
  /* the shadow each station makes (the rung's rule in the lesson's own words: p6 "early morning: long, toward the west", "noon: short,
     under the stick", "late evening: long, toward the east"; c3 "long, shorter, shortest at noon, long again"); none: no sun, no shadow (p3) */
  var SHADOW = { early: 'long-w', am: 'mid-w', noon: 'short', pm: 'mid-e', late: 'long-e', none: 'none' };
  var LEN = { 'long-w': 3, 'long-e': 3, 'mid-w': 2, 'mid-e': 2, short: 1, none: 0 };
  var SHADOW_NAME = { 'long-w': 'long, toward the west', 'mid-w': 'shorter, toward the west', short: 'short, under the stick',
    'mid-e': 'shorter, toward the east', 'long-e': 'long, toward the east', none: 'no shadow' };
  /* what blocks the light (p4, p7; the lesson's own lists; "a parked car" is the garden's cart, the same solid thing in the sun) */
  var BLOCKS = { tree: true, fence: true, boy: true, cart: true, window: false, air: false };
  var THING_NAME = { post: 'the stick', tree: 'the apple tree', fence: 'the wooden fence', boy: 'a boy standing up', stake: 'the bean stake', gate: 'the gatepost', cart: 'the garden cart',
    window: 'the clear glass window', air: 'the open air' };
  /* the order items, the lesson's own tiles in the right order (p1, c3) */
  var TILES = { p1: ['long in the morning', 'short at midday', 'long in the evening'], c3: ['long shadow', 'shorter shadow', 'shortest at noon', 'long again'] };
  /* the dark spot (p5: a light, something to block it, a place for it to fall): it falls behind the thing, away from the light */
  var SPOT_NAME = { away: 'behind the stick, away from the sun', front: 'in front, toward the sun', side: 'off to the side, in the sun' };

  function bankA2() {
    var o = [];
    /* PREDICT the shadow: the sun is set, he taps the ghost shadow that will happen */
    /* 2, 3 or 4 ghosts in turn (review 3, g): two keeps the answer and the wrong side; four (the stick and the tree) adds "no shadow", the boy's own mistake */
    ['post', 'tree', 'boy', 'stake', 'gate'].forEach(function (ob, oi) {
      ['early', 'am', 'noon', 'pm', 'late'].forEach(function (s, si) {
        var opts = s === 'am' || s === 'pm' ? ['mid-w', 'short', 'mid-e'] : ['long-w', 'short', 'long-e'], n = (oi * 5 + si) % 3;
        if (n === 1) opts = s === 'noon' ? ['long-w', 'short'] : [opts[0], opts[2]];
        else if (n === 2 && (ob === 'post' || ob === 'tree')) opts = opts.concat(['none']);   /* only the tall things: the boy's and the stake's midday shadow is too short to stand apart from "no shadow" */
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
/* CHAPTER 1, The Spring Morning (A1, A3-A10): the banks and answer keys, written at gate 2 and NOT registered: GC_GAMES.garden.levels
   still holds only A2, so nothing here is playable until chapter 1 joins at gate 3 (with its scenes). Each level is built from its own
   lesson (packs/ScienceMore.html: practice p1-p7, check c1-c3; `from` names them) plus variants made by the same rule. An item is data:
     so  SORT: { k:'so', q:<sort>, thing:<id> }            the bins are the sort's own; the answer is the bin the level's rule puts it in
     pk  PREDICT: { k:'pk', q:<question>, opts:[ids] }       the answer is the ONE option the level's rule picks
     se  SET: { k:'se', q:<question>, notches:[ids], start } the answer is the ONE notch the rule picks; it never starts on the answer
     sq  SEQUENCE: { k:'sq', from:[ref], fixed:<i> }         the lesson's tiles in its order; a 5-tile order has one tile pre-placed
   tests/lib/gamegarden.js section ch1 re-derives every answer by a second, independent function and maps every lesson item. */
var GG1_ = (function () {
  function pickOne(opts, ok) { var h = opts.filter(ok); return h.length === 1 ? h[0] : null; }
  function sqAnswer(L, d) { var t = L.tiles[(d.from || [])[0]]; if (!t) return null; return t.filter(function (x, i) { return i !== d.fixed; }).join(', '); }
  function sqOrder(L, d) { var t = L.tiles[(d.from || [])[0]], sh = L.shown[(d.from || [])[0]]; return sh.filter(function (i) { return i !== d.fixed; }).map(function (i) { return t[i]; }); }

  /* ---------- A1 The Sun's Path (SCI.SKY.L03.01): the sun's station on the arc for each time of day ---------- */
  var A1 = { id: 'A1', skill: 'SCI.SKY.L03.01', name: "The Sun's Path",
    /* when each time comes, as a station on the arc (the lesson's words: p3 morning/midday/evening, p5 low times, p6 sides, p7 tefillos) */
    STATION: { sunrise: 'early', 'early morning': 'early', morning: 'early', midday: 'noon', noon: 'noon', lunchtime: 'noon', evening: 'late', sunset: 'late',
      Shacharis: 'early', Mincha: 'pm', Maariv: 'set', 'the sun comes up': 'early', 'we say Modeh Ani': 'early', 'the sun goes down': 'late', 'we daven Maariv': 'set' },
    PLACE: { early: 'east-low', am: 'east-high', noon: 'high', pm: 'west-high', late: 'west-low', set: 'gone' },
    NAMES: { early: 'rising in the east', am: 'climbing in the east', noon: 'high at midday', pm: 'past the top', late: 'low in the west', set: 'gone below the edge',
      'east-low': 'low in the east', high: 'high in the sky', 'west-low': 'low in the west', M: 'morning', E: 'evening', east: 'east side', west: 'west side', low: 'low in the sky', top: 'high in the sky' },
    SORTS: { me: ['M', 'E'], ew: ['east', 'west'], lh: ['low', 'top'] },
    tiles: { p1: ['it comes up in the east', 'it is high at midday', 'it goes down in the west'], c3: ['low in the east', 'high at midday', 'low in the west', 'gone below the edge'] },
    shown: { p1: [1, 2, 0], c3: [2, 0, 3, 1] },
    bank: function () { var o = [], L = this;
      [['sunrise', ['early', 'noon', 'late'], 'noon', ['p6', 'p5']], ['early morning', ['early', 'noon', 'late'], 'late', ['p5', 'p6']], ['midday', ['early', 'noon', 'late'], 'early', ['p3']],
       ['noon', ['early', 'am', 'noon', 'late'], 'am', ['p5']], ['lunchtime', ['am', 'noon', 'late'], 'late', ['p5']], ['evening', ['early', 'noon', 'late'], 'noon', ['p3', 'p6']],
       ['sunset', ['early', 'am', 'noon', 'late'], 'early', ['p5', 'p6']], ['morning', ['early', 'noon', 'pm'], 'pm', ['p3']],
       ['Shacharis', ['early', 'pm', 'set'], 'set', ['p7']], ['Mincha', ['early', 'pm', 'set'], 'early', ['p7']], ['Maariv', ['early', 'pm', 'set'], 'pm', ['p7']], ['Mincha', ['early', 'noon', 'pm', 'set'], 'noon', ['p7']]
      ].forEach(function (x) { o.push({ k: 'se', q: x[0], notches: x[1], start: x[2], from: x[3] }); });
      [['morning', ['p3', 'c1']], ['midday', ['p3']], ['evening', ['p3', 'c2']], ['sunrise', ['p4', 'c1']], ['sunset', ['p4', 'c2']], ['noon', ['p4']]].forEach(function (x) {
        o.push({ k: 'pk', q: x[0], opts: ['east-low', 'high', 'west-low'], from: x[1] }); });
      ['the sun comes up', 'we say Modeh Ani', 'the sun goes down', 'we daven Maariv'].forEach(function (t) { o.push({ k: 'so', q: 'me', thing: t, from: ['p2'] }); });
      ['sunrise', 'early morning', 'sunset', 'evening'].forEach(function (t) { o.push({ k: 'so', q: 'ew', thing: t, from: ['p6'] }); });
      ['sunrise', 'sunset', 'early morning', 'noon', 'lunchtime'].forEach(function (t) { o.push({ k: 'so', q: 'lh', thing: t, from: ['p5'] }); });
      o.push({ k: 'sq', from: ['p1'] }, { k: 'sq', from: ['c3'] }); return o; },
    answer: function (d) { var L = this, st;
      if (d.k === 'se') return pickOne(d.notches, function (n) { return n === L.STATION[d.q]; }) === d.start ? null : pickOne(d.notches, function (n) { return n === L.STATION[d.q]; });
      if (d.k === 'pk') { st = L.STATION[d.q]; return pickOne(d.opts, function (v) { return v === L.PLACE[st]; }); }
      if (d.k === 'so') { st = L.STATION[d.thing]; if (!st) return null;
        if (d.q === 'me') return st === 'early' || st === 'am' ? 'M' : st === 'late' || st === 'set' || st === 'pm' ? 'E' : null;
        if (d.q === 'ew') return st === 'early' || st === 'am' ? 'east' : st === 'late' || st === 'pm' ? 'west' : null;
        if (d.q === 'lh') return st === 'early' || st === 'late' ? 'low' : st === 'noon' ? 'top' : null; }
      if (d.k === 'sq') return sqAnswer(L, d);
      return null; } };

  /* ---------- A3 The Moon and the Jewish Calendar (SCI.SKY.L03.03): the moon's shape for a day of the month ---------- */
  var A3 = { id: 'A3', skill: 'SCI.SKY.L03.03', name: 'The Moon and the Jewish Calendar',
    DAY: { 'Rosh Chodesh': 1, 'Pesach, 15 Nissan': 15, 'Sukkos, 15 Tishrei': 15, 'the 15th day': 15, 'a thin moon': 2, 'a full moon': 15, 'day 3': 3, 'day 10': 10, 'day 20': 20, 'day 26': 26 },
    NAMES: { thin: 'a thin new moon', half: 'a half moon', full: 'a full moon', d1: 'day 1', d8: 'day 8', d15: 'day 15', d22: 'day 22', early: 'early in the month', middle: 'the middle of the month', bigger: 'getting bigger', smaller: 'getting smaller' },
    SORTS: { em: ['early', 'middle'], bs: ['bigger', 'smaller'] },
    tiles: { p1: ['thin new moon', 'half moon', 'full moon', 'shrinking moon'], c3: ['Rosh Chodesh', 'day 7', 'day 15', 'day 22', 'next Rosh Chodesh'] },
    shown: { p1: [2, 0, 3, 1], c3: [3, 1, 4, 0, 2] },
    phase: function (day) { return day <= 4 || day >= 27 ? 'thin' : day >= 12 && day <= 18 ? 'full' : 'half'; },
    bank: function () { var o = [];
      [['Pesach, 15 Nissan', ['thin', 'half', 'full'], 'thin', ['p2']], ['Sukkos, 15 Tishrei', ['thin', 'half', 'full'], 'half', ['p2']], ['Rosh Chodesh', ['thin', 'half', 'full'], 'full', ['p2', 'p7']],
       ['the 15th day', ['thin', 'half', 'full'], 'half', ['c2']], ['Rosh Chodesh', ['thin', 'half', 'full'], 'half', ['p7']]].forEach(function (x) { o.push({ k: 'se', q: x[0], notches: x[1], start: x[2], dial: 'moon', from: x[3] }); });
      [['Rosh Chodesh', ['d1', 'd8', 'd15', 'd22'], 'd15', ['c1']], ['the 15th day', ['d1', 'd8', 'd15', 'd22'], 'd22', ['c2']], ['a full moon', ['d1', 'd8', 'd15', 'd22'], 'd1', ['c2', 'p3']]].forEach(function (x) { o.push({ k: 'se', q: x[0], notches: x[1], start: x[2], dial: 'ring', from: x[3] }); });
      [['Rosh Chodesh', ['p7', 'c1']], ['Pesach, 15 Nissan', ['p2']], ['Sukkos, 15 Tishrei', ['p2']], ['the 15th day', ['c2']]].forEach(function (x) { o.push({ k: 'pk', q: x[0], opts: ['thin', 'half', 'full'], from: x[1] }); });
      ['Rosh Chodesh', 'a thin moon', 'a full moon', 'the 15th day'].forEach(function (t) { o.push({ k: 'so', q: 'em', thing: t, from: ['p3'] }); });
      ['day 3', 'day 10', 'day 20', 'day 26'].forEach(function (t) { o.push({ k: 'so', q: 'bs', thing: t, from: ['p5'] }); });
      o.push({ k: 'sq', from: ['p1'] }, { k: 'sq', from: ['c3'], fixed: 0 }, { k: 'sq', from: ['c3'], fixed: 4 }, { k: 'sq', from: ['c3'], fixed: 2 }); return o; },
    answer: function (d) { var L = this, day;
      if (d.k === 'se') { day = L.DAY[d.q]; var hit = d.dial === 'ring' ? pickOne(d.notches, function (n) { return d.q === 'a full moon' || d.q === 'the 15th day' ? n === 'd15' : n === 'd' + day; }) : pickOne(d.notches, function (n) { return n === L.phase(day); }); return hit === d.start ? null : hit; }
      if (d.k === 'pk') return pickOne(d.opts, function (v) { return v === L.phase(L.DAY[d.q]); });
      if (d.k === 'so') { day = L.DAY[d.thing]; if (day == null) return null; if (d.q === 'em') return day <= 5 ? 'early' : day >= 12 && day <= 18 ? 'middle' : null; if (d.q === 'bs') return day < 15 ? 'bigger' : day > 15 ? 'smaller' : null; }
      if (d.k === 'sq') return sqAnswer(L, d);
      return null; } };

  /* ---------- A4 Stars in the Daytime (SCI.SKY.L03.04): the stars are always there; we see them only in a dark, clear sky ---------- */
  var A4 = { id: 'A4', skill: 'SCI.SKY.L03.04', name: 'Stars in the Daytime',
    /* each sky: sun up? clouds? bright lamps? (sees stars only when all three are no) */
    SKY: { 'a dark, clear night': [0, 0, 0], 'Motzaei Shabbos': [0, 0, 0], 'a sunny afternoon': [1, 0, 0], 'a cloudy night': [0, 1, 0], 'a dark field': [0, 0, 0], 'a camp at night': [0, 0, 0], 'a clear sky after dark': [0, 0, 0],
      'a sunny beach': [1, 0, 0], 'a bright noon sky': [1, 0, 0], 'bright street lamps': [0, 0, 1], 'a cloudy sky': [0, 1, 0], 'far from city lights': [0, 0, 0], 'at noon on a sunny day': [1, 0, 0], 'on a cloudy afternoon': [1, 1, 0], 'on a dark, clear night': [0, 0, 0] },
    /* each light: its own fire? far out in space? (a star is both) */
    LIGHT: { 'the sun': [1, 1], 'the North Star': [1, 1], 'the moon': [0, 1], 'a street lamp': [1, 0] },
    NAMES: { C: 'can see stars', N: 'cannot see stars', Y: 'a star', X: 'not a star', hidden: 'still there, hidden by the sunlight', gone: 'gone away', fell: 'fallen down', day: 'in the day', night: 'at night',
      'on a dark, clear night': 'on a dark, clear night', 'at noon on a sunny day': 'at noon on a sunny day', 'on a cloudy afternoon': 'on a cloudy afternoon' },
    SORTS: { cn: ['C', 'N'], st: ['Y', 'X'] },
    tiles: { p2: ['the sun sets', 'the sky gets dark', 'the first stars appear'], c3: ['the sun sets', 'the sky gets dark', 'three stars come out', 'we make Havdalah'] },
    shown: { p2: [2, 0, 1], c3: [1, 3, 0, 2] },
    bank: function () { var o = [];
      ['a dark, clear night', 'Motzaei Shabbos', 'a sunny afternoon', 'a cloudy night'].forEach(function (t) { o.push({ k: 'so', q: 'cn', thing: t, from: ['p1'] }); });
      ['bright street lamps', 'a cloudy sky', 'far from city lights'].forEach(function (t) { o.push({ k: 'so', q: 'cn', thing: t, from: ['p4'] }); });
      ['a dark field', 'a camp at night', 'a clear sky after dark', 'a sunny beach', 'a bright noon sky'].forEach(function (t) { o.push({ k: 'so', q: 'cn', thing: t, from: ['p6'] }); });
      ['the sun', 'the North Star', 'the moon', 'a street lamp'].forEach(function (t) { o.push({ k: 'so', q: 'st', thing: t, from: ['p7'] }); });
      o.push({ k: 'pk', q: 'noon-stars', opts: ['hidden', 'gone', 'fell'], from: ['c1', 'p5'] }, { k: 'pk', q: 'noon-stars', opts: ['gone', 'hidden'], from: ['c1'] });
      o.push({ k: 'pk', q: 'best', opts: ['on a dark, clear night', 'at noon on a sunny day', 'on a cloudy afternoon'], from: ['c2'] }, { k: 'pk', q: 'see-stars', opts: ['day', 'night'], from: ['p3'] }, { k: 'pk', q: 'see-sun', opts: ['day', 'night'], from: ['p3'] });
      o.push({ k: 'pk', q: 'best', opts: ['at noon on a sunny day', 'on a dark, clear night'], from: ['c2'] }, { k: 'so', q: 'cn', thing: 'on a cloudy afternoon', from: ['p4'] });
      o.push({ k: 'sq', from: ['p2'] }, { k: 'sq', from: ['c3'] }); return o; },
    answer: function (d) { var L = this;
      if (d.k === 'so') { if (d.q === 'cn') { var s = L.SKY[d.thing]; return s ? (!s[0] && !s[1] && !s[2] ? 'C' : 'N') : null; } if (d.q === 'st') { var l = L.LIGHT[d.thing]; return l ? (l[0] && l[1] ? 'Y' : 'X') : null; } }
      if (d.k === 'pk') { if (d.q === 'noon-stars') return pickOne(d.opts, function (v) { return v === 'hidden'; });   /* the stars shine all the time; the sun's light hides them */
        if (d.q === 'best') return pickOne(d.opts, function (v) { var s = L.SKY[v]; return s && !s[0] && !s[1] && !s[2]; });
        if (d.q === 'see-stars') return pickOne(d.opts, function (v) { return v === 'night'; }); if (d.q === 'see-sun') return pickOne(d.opts, function (v) { return v === 'day'; }); }
      if (d.k === 'sq') return sqAnswer(L, d);
      return null; } };

  /* ---------- A5 Rivers Run to the Sea (SCI.LAND.L03.01): water flows downhill, from high to low, to the sea ---------- */
  var A5 = { id: 'A5', skill: 'SCI.LAND.L03.01', name: 'Rivers Run to the Sea',
    /* the sand table's heights (in its own units): the snowy peak at the top, the sea at the bottom */
    HIGH: { 'a snowy peak': 12, 'the snowy top': 12, 'the high peak': 11, 'a mountain top': 10, 'the spring': 9, 'a snowy mountain': 10, 'a long river': 4, 'a valley': 2, 'the valley': 2, 'the lake by the sea': 1, 'the seashore': 0, 'the river mouth': 0, 'the sea': 0 },
    /* where river water comes from: water falling or running from above (the lesson's p4) */
    SOURCE: { 'melting snow': 1, rain: 1, 'small streams': 1, 'the moon': 0, 'a sandy desert': 0 },
    /* moving water runs down a slope; still water lies in a bowl (p7) */
    SLOPE: { 'a river': 1, 'a waterfall': 1, 'a stream': 1, 'a pond': 0, 'a bathtub': 0, 'a lake': 0 },
    NAMES: { H: 'a high place', Lo: 'a low place', down: 'downhill from the mountain', up: 'up the mountain', yes: 'gives the river water', no: 'gives no river water', M: 'moving water', S: 'still water',
      sea: 'down the valley to the sea', peak: 'up to the peak', stay: 'it stays at the spring', 'a snowy mountain': 'the snowy mountain', 'a long river': 'the long river', 'the sea': 'the sea', 'high-low': 'from high to low', 'low-high': 'from low to high' },
    SORTS: { hl: ['H', 'Lo'], du: ['down', 'up'], src: ['yes', 'no'], ms: ['M', 'S'] },
    tiles: { p1: ['snow melts on the mountain', 'streams flow down', 'a river forms', 'it reaches the sea'], c3: ['rain and snow fall', 'streams run down', 'streams join', 'the river meets the sea'] },
    shown: { p1: [2, 0, 3, 1], c3: [3, 1, 0, 2] },
    bank: function () { var o = [], places = ['a snowy mountain', 'a long river', 'the sea'];
      ['a mountain top', 'a snowy peak', 'a valley', 'the seashore', 'the lake by the sea'].forEach(function (t) { o.push({ k: 'so', q: 'hl', thing: t, from: ['p2'] }); });
      ['the valley', 'the seashore', 'the river mouth', 'the snowy top', 'the high peak'].forEach(function (t) { o.push({ k: 'so', q: 'du', thing: t, from: ['p6'] }); });
      ['melting snow', 'rain', 'small streams', 'the moon', 'a sandy desert'].forEach(function (t) { o.push({ k: 'so', q: 'src', thing: t, from: ['p4'] }); });
      ['a river', 'a waterfall', 'a pond', 'a bathtub'].forEach(function (t) { o.push({ k: 'so', q: 'ms', thing: t, from: ['p7'] }); });
      o.push({ k: 'pk', q: 'spring', opts: ['peak', 'sea', 'stay'], from: ['c1', 'c2'] }, { k: 'pk', q: 'flow', opts: ['high-low', 'low-high'], from: ['c1'] });
      [['start', ['p5', 'p3']], ['middle', ['p5']], ['end', ['p5', 'p3', 'c2']]].forEach(function (x) { o.push({ k: 'pk', q: x[0], opts: places, from: x[1] }); });
      o.push({ k: 'sq', from: ['p1'] }, { k: 'sq', from: ['c3'] }); return o; },
    answer: function (d) { var L = this;
      if (d.k === 'so') { var h = L.HIGH[d.thing];
        if (d.q === 'hl') return h == null ? null : h >= 8 ? 'H' : h <= 3 ? 'Lo' : null;
        if (d.q === 'du') return h == null ? null : h < L.HIGH['a mountain top'] ? 'down' : 'up';
        if (d.q === 'src') return L.SOURCE[d.thing] == null ? null : L.SOURCE[d.thing] ? 'yes' : 'no';
        if (d.q === 'ms') return L.SLOPE[d.thing] == null ? null : L.SLOPE[d.thing] ? 'M' : 'S'; }
      if (d.k === 'pk') { if (d.q === 'spring') return pickOne(d.opts, function (v) { return v === 'sea'; });   /* from the spring (9) the only lower way is down the valley */
        if (d.q === 'flow') return pickOne(d.opts, function (v) { return v === 'high-low'; });
        var hs = d.opts.map(function (v) { return L.HIGH[v]; }), want = d.q === 'start' ? Math.max.apply(null, hs) : d.q === 'end' ? Math.min.apply(null, hs) : hs.slice().sort(function (a, b) { return a - b; })[1];
        return pickOne(d.opts, function (v) { return L.HIGH[v] === want; }); }
      if (d.k === 'sq') return sqAnswer(L, d);
      return null; } };

  /* ---------- A6 Kinds of Soil (SCI.LAND.L03.02): the size of its grains decides how a soil drains and feels ---------- */
  var A6 = { id: 'A6', skill: 'SCI.LAND.L03.02', name: 'Kinds of Soil',
    GRAIN: { 'sandy soil': 3, 'beach sand': 3, 'dry beach sand': 3, 'garden soil': 2, 'dark garden soil': 2, 'soil with old leaves': 2, 'clay soil': 1, 'a clay pot base': 1, 'hard dry clay': 1 },   /* 3 big grains, 1 tiny */
    RICH: { 'dark garden soil': 1, 'soil with old leaves': 1, 'dry beach sand': 0, 'hard dry clay': 0 },   /* holds plant food (old leaves, bits of plants) */
    CLAY: { 'a brick': 1, 'a flower pot': 1, 'a clay bowl': 1, 'a glass window': 0, 'a wooden chair': 0 },
    ROTS: { 'old leaves': 1, 'bits of plants': 1, worms: 1, 'plastic bags': 0, glass: 0 },   /* breaks down into plant food, or lives in the soil and mixes it */
    NAMES: { 'sandy soil': 'the sandy soil', 'garden soil': 'the garden soil', 'clay soil': 'the clay soil', H: 'holds water', T: 'lets water through', G: 'good for plants', N: 'not good for plants', CY: 'made from clay', CN: 'not made from clay', RY: 'makes soil rich', RN: 'does not make soil rich' },
    SORTS: { ht: ['H', 'T'], gn: ['G', 'N'], clay: ['CY', 'CN'], rich: ['RY', 'RN'] },
    tiles: { p3: ['sandy soil', 'garden soil', 'clay soil'], c3: ['sandy soil', 'garden soil', 'clay soil'] },
    shown: { p3: [2, 0, 1], c3: [1, 2, 0] },
    bank: function () { var o = [], pots = ['sandy soil', 'garden soil', 'clay soil'];
      [['drains', ['c3']], ['sticky', ['c1', 'p1']], ['grainy', ['c2', 'p1']], ['crumbly', ['p1']], ['seeds', ['p6']], ['pots', ['p6']], ['sandbox', ['p6']], ['slowest', ['c3']]].forEach(function (x) { o.push({ k: 'pk', q: x[0], opts: pots, from: x[1] }); });
      ['clay soil', 'a clay pot base', 'sandy soil', 'beach sand'].forEach(function (t) { o.push({ k: 'so', q: 'ht', thing: t, from: ['p2'] }); });
      ['dark garden soil', 'soil with old leaves', 'dry beach sand', 'hard dry clay'].forEach(function (t) { o.push({ k: 'so', q: 'gn', thing: t, from: ['p5'] }); });
      ['a brick', 'a flower pot', 'a clay bowl', 'a glass window', 'a wooden chair'].forEach(function (t) { o.push({ k: 'so', q: 'clay', thing: t, from: ['p4'] }); });
      ['old leaves', 'bits of plants', 'worms', 'plastic bags', 'glass'].forEach(function (t) { o.push({ k: 'so', q: 'rich', thing: t, from: ['p7'] }); });
      o.push({ k: 'sq', from: ['p3'] }, { k: 'sq', from: ['c3'] }); return o; },
    answer: function (d) { var L = this, G = L.GRAIN;
      if (d.k === 'pk') { var by = function (g) { return pickOne(d.opts, function (v) { return G[v] === g; }); };
        if (d.q === 'drains' || d.q === 'grainy' || d.q === 'sandbox') return by(3); if (d.q === 'sticky' || d.q === 'slowest' || d.q === 'pots') return by(1); if (d.q === 'crumbly' || d.q === 'seeds') return by(2); }
      if (d.k === 'so') { if (d.q === 'ht') return G[d.thing] == null ? null : G[d.thing] === 1 ? 'H' : G[d.thing] === 3 ? 'T' : null;
        if (d.q === 'gn') return L.RICH[d.thing] == null ? null : L.RICH[d.thing] ? 'G' : 'N';
        if (d.q === 'clay') return L.CLAY[d.thing] == null ? null : L.CLAY[d.thing] ? 'CY' : 'CN';
        if (d.q === 'rich') return L.ROTS[d.thing] == null ? null : L.ROTS[d.thing] ? 'RY' : 'RN'; }
      if (d.k === 'sq') return sqAnswer(L, d);
      return null; } };

  /* ---------- A7 How Seeds Travel (SCI.PLANT.L03.01): a seed's shape decides who carries it ---------- */
  var A7 = { id: 'A7', skill: 'SCI.PLANT.L03.01', name: 'How Seeds Travel',
    /* each seed: light and fluffy or winged? hooks? inside fruit an animal eats? floats in water and big? */
    SEED: { 'dandelion fluff': 'wind', 'fluffy seeds': 'wind', 'seeds with wings': 'wind', 'a maple wing': 'wind', 'a tiny light seed': 'wind', 'a burr': 'fur', 'burrs with hooks': 'fur', 'seeds in a berry': 'eaten', 'a cherry pit': 'eaten', 'a coconut': 'water', 'a big coconut': 'water', 'a heavy acorn': 'eaten' },
    FLOAT: { 'a coconut': 1, 'a leaf': 1, 'a stone': 0, 'a metal key': 0 },
    NAMES: { wind: 'the wind', fur: "an animal's fur", eaten: 'a hungry bird', water: 'the water', W: 'by wind', A: 'by animals', CW: 'the wind can carry it', CN: 'too heavy for the wind', F: 'floats', S: 'sinks',
      stick: 'it sticks and is carried away', fall: 'it falls off at once', blow: 'it blows up into the air' },
    SORTS: { wa: ['W', 'A'], cw: ['CW', 'CN'], fs: ['F', 'S'] },
    tiles: { p4: ['a burr sticks to a rabbit', 'the rabbit hops far away', 'the burr falls off', 'a new plant grows there'], c3: ['the flower turns to fluff', 'the wind blows', 'the seeds float away', 'a seed lands and grows'] },
    shown: { p4: [1, 3, 0, 2], c3: [2, 0, 3, 1] },
    bank: function () { var o = [], helpers = ['wind', 'fur', 'water'], helpers2 = ['wind', 'fur', 'eaten'];
      [['dandelion fluff', helpers, ['p1', 'p3', 'c1']], ['a burr', helpers, ['p1', 'p3', 'c2']], ['a coconut', helpers, ['p1', 'p3']], ['a burr', helpers2, ['p6']], ['a cherry pit', helpers2, ['p6']], ['a maple wing', helpers2, ['p6']], ['fluffy seeds', helpers, ['c1']], ['a tiny light seed', helpers, ['p5']], ['a big coconut', helpers, ['p5']]].forEach(function (x) {
        o.push({ k: 'pk', q: x[0], opts: x[1], from: x[2] }); });
      o.push({ k: 'pk', q: 'burr-coat', opts: ['fall', 'stick', 'blow'], from: ['c2', 'p4'] });
      ['fluffy seeds', 'seeds with wings', 'burrs with hooks', 'seeds in a berry'].forEach(function (t) { o.push({ k: 'so', q: 'wa', thing: t, from: ['p2'] }); });
      ['dandelion fluff', 'a maple wing', 'a tiny light seed', 'a big coconut', 'a heavy acorn'].forEach(function (t) { o.push({ k: 'so', q: 'cw', thing: t, from: ['p5'] }); });
      ['a coconut', 'a leaf', 'a stone', 'a metal key'].forEach(function (t) { o.push({ k: 'so', q: 'fs', thing: t, from: ['p7'] }); });
      o.push({ k: 'sq', from: ['p4'] }, { k: 'sq', from: ['c3'] }); return o; },
    answer: function (d) { var L = this, w;
      if (d.k === 'pk') { if (d.q === 'burr-coat') return pickOne(d.opts, function (v) { return v === 'stick'; });   /* hooks catch on wool */
        w = L.SEED[d.q]; return pickOne(d.opts, function (v) { return v === w; }); }
      if (d.k === 'so') { w = L.SEED[d.thing];
        if (d.q === 'wa') return w === 'wind' ? 'W' : w === 'fur' || w === 'eaten' ? 'A' : null;
        if (d.q === 'cw') return w == null ? null : w === 'wind' ? 'CW' : 'CN';
        if (d.q === 'fs') return L.FLOAT[d.thing] == null ? null : L.FLOAT[d.thing] ? 'F' : 'S'; }
      if (d.k === 'sq') return sqAnswer(L, d);
      return null; } };

  /* ---------- A8 From Seed to Plant (SCI.PLANT.L03.02): water and warmth wake a seed; the root grows first, down; the shoot grows up ---------- */
  var A8 = { id: 'A8', skill: 'SCI.PLANT.L03.02', name: 'From Seed to Plant',
    HELPS: { water: 1, 'warm soil': 1, sunlight: 1, 'a freezer': 0, 'a dry rock': 0 },
    NEEDS: { water: 1, sunlight: 1, soil: 1, candy: 0, 'loud music': 0 },
    INSIDE: { 'a tiny baby plant': 1, 'food for the plant': 1, 'a hard coat': 1, 'a little stone': 0, 'a bug': 0 },
    UNDER: { 'the root': 1, 'root hairs': 1, 'the sprout': 0, 'the leaves': 0 },
    JOB: { root: 'drink', stem: 'hold', leaves: 'catch', water: 'wake', sunlight: 'feed', soil: 'roots' },
    NAMES: { Y: 'helps', N: 'does not help', NY: 'a plant needs it', NN: 'a plant does not need it', IY: 'inside a seed', IN: 'not inside a seed', D: 'grows down', U: 'grows up',
      drink: 'drinks water from the soil', hold: 'holds the plant up', catch: 'catches the sunlight', wake: 'wakes up the seed', feed: 'feeds the leaves', roots: 'holds the roots',
      none: 'it does not sprout', sprout: 'it sprouts anyway', rock: 'it turns into a stone', r: 'the root', l: 'the leaves', f: 'the flowers', ww: 'water and warmth', nw: 'noise and wind', id: 'ice and darkness' },
    SORTS: { hn: ['Y', 'N'], need: ['NY', 'NN'], ins: ['IY', 'IN'], du: ['D', 'U'] },
    tiles: { p1: ['seed', 'root', 'sprout', 'seedling', 'plant'], c3: ['dig a little hole', 'drop in the seed', 'cover it with soil', 'water it'] },
    shown: { p1: [2, 4, 0, 3, 1], c3: [2, 0, 3, 1] },
    bank: function () { var o = [];
      ['water', 'warm soil', 'sunlight', 'a freezer', 'a dry rock'].forEach(function (t) { o.push({ k: 'so', q: 'hn', thing: t, from: ['p2'] }); });
      ['water', 'sunlight', 'soil', 'candy', 'loud music'].forEach(function (t) { o.push({ k: 'so', q: 'need', thing: t, from: ['p4'] }); });
      ['a tiny baby plant', 'food for the plant', 'a hard coat', 'a little stone', 'a bug'].forEach(function (t) { o.push({ k: 'so', q: 'ins', thing: t, from: ['p6'] }); });
      ['the root', 'root hairs', 'the sprout', 'the leaves'].forEach(function (t) { o.push({ k: 'so', q: 'du', thing: t, from: ['p5'] }); });
      o.push({ k: 'pk', q: 'no-water', opts: ['none', 'sprout', 'rock'], from: ['p7', 'c2'] }, { k: 'pk', q: 'first', opts: ['r', 'l', 'f'], from: ['c1'] }, { k: 'pk', q: 'wake', opts: ['ww', 'nw', 'id'], from: ['c2'] });
      ['root', 'stem', 'leaves'].forEach(function (p) { o.push({ k: 'pk', q: 'job-' + p, opts: ['drink', 'hold', 'catch'], from: ['p3'] }); });
      ['water', 'sunlight', 'soil'].forEach(function (p) { o.push({ k: 'pk', q: 'job-' + p, opts: ['wake', 'feed', 'roots'], from: ['p7'] }); });
      o.push({ k: 'sq', from: ['p1'], fixed: 0 }, { k: 'sq', from: ['p1'], fixed: 4 }, { k: 'sq', from: ['p1'], fixed: 2 }, { k: 'sq', from: ['c3'] }); return o; },
    answer: function (d) { var L = this, t = function (tab) { return tab[d.thing] == null ? null : tab[d.thing]; };
      if (d.k === 'so') { var v; if (d.q === 'hn') { v = t(L.HELPS); return v == null ? null : v ? 'Y' : 'N'; } if (d.q === 'need') { v = t(L.NEEDS); return v == null ? null : v ? 'NY' : 'NN'; }
        if (d.q === 'ins') { v = t(L.INSIDE); return v == null ? null : v ? 'IY' : 'IN'; } if (d.q === 'du') { v = t(L.UNDER); return v == null ? null : v ? 'D' : 'U'; } }
      if (d.k === 'pk') { if (d.q === 'no-water') return pickOne(d.opts, function (x) { return x === 'none'; }); if (d.q === 'first') return pickOne(d.opts, function (x) { return x === 'r'; });
        if (d.q === 'wake') return pickOne(d.opts, function (x) { return x === 'ww'; }); var j = L.JOB[d.q.replace('job-', '')]; return pickOne(d.opts, function (x) { return x === j; }); }
      if (d.k === 'sq') return sqAnswer(L, d);
      return null; } };

  /* ---------- A9 Ha'etz or Ha'adamah? (SCI.PLANT.L03.03): where a food grows: a tree (or vine) whose branches stay alive all winter, or the ground ---------- */
  var A9 = { id: 'A9', skill: 'SCI.PLANT.L03.03', name: "Ha'etz or Ha'adamah?",
    GROWS: { 'an apple': 'tree', 'a pear': 'tree', 'an orange': 'tree', 'a peach': 'tree', 'a plum': 'tree', cherries: 'tree', grapes: 'vine', 'a carrot': 'under', 'a potato': 'under', 'a beet': 'under', 'an onion': 'under', 'a cucumber': 'ground', 'a strawberry': 'ground', 'a watermelon': 'ground', 'a banana': 'ground' },
    WORD: { Etz: 'tree', Adamah: 'ground', Pri: 'fruit' },
    NAMES: { T: 'on a tree', G: 'from the ground', E: "Ha'etz", A: "Ha'adamah", tree: 'on a tree', vine: 'on a vine', under: 'under the ground', ground: 'in a ground bed', fruit: 'fruit' },
    SORTS: { tg: ['T', 'G'], ea: ['E', 'A'] },
    tiles: { p4: ['flowers bloom in spring', 'apples grow in summer', 'apples are picked in fall', 'the tree rests in winter'] },
    shown: { p4: [2, 0, 3, 1] },
    bank: function () { var o = [];
      [['an apple', ['p1', 'p3', 'p6']], ['a pear', ['p1', 'p3', 'p6']], ['an orange', ['p1', 'p3', 'c1']], ['a carrot', ['p1', 'p6', 'p3']], ['a potato', ['p1', 'p6', 'p3', 'c2']], ['a cucumber', ['p1', 'p6']], ['a strawberry', ['p1']], ['a banana', ['p1']], ['cherries', ['p3']], ['a watermelon', ['p6']], ['grapes', ['p2']], ['a peach', ['p1']], ['a plum', ['p1']]].forEach(function (x) { o.push({ k: 'so', q: 'tg', thing: x[0], from: x[1] }); });
      ['a peach', 'a plum', 'a beet', 'an onion'].forEach(function (t) { o.push({ k: 'so', q: 'ea', thing: t, from: ['p7'] }); });
      [['an apple', ['tree', 'vine', 'under'], ['p2']], ['grapes', ['tree', 'vine', 'under'], ['p2']], ['a carrot', ['tree', 'vine', 'under'], ['p2']], ['a potato', ['tree', 'under', 'ground'], ['p2', 'c2']], ['an orange', ['tree', 'under', 'ground'], ['c1']]].forEach(function (x) { o.push({ k: 'pk', q: x[0], opts: x[1], from: x[2] }); });
      ['Etz', 'Adamah', 'Pri'].forEach(function (w) { o.push({ k: 'pk', q: 'word-' + w, opts: ['tree', 'ground', 'fruit'], from: ['p5'] }); });
      o.push({ k: 'sq', from: ['p4'] }); return o; },
    answer: function (d) { var L = this, g;
      if (d.k === 'so') { g = L.GROWS[d.thing]; if (!g) return null; var tree = g === 'tree' || g === 'vine'; return d.q === 'tg' ? (tree ? 'T' : 'G') : d.q === 'ea' ? (tree ? 'E' : 'A') : null; }
      if (d.k === 'pk') { if (/^word-/.test(d.q)) { var w = L.WORD[d.q.slice(5)]; return pickOne(d.opts, function (v) { return v === w; }); } g = L.GROWS[d.q]; return pickOne(d.opts, function (v) { return v === g; }); }
      if (d.k === 'sq') return sqAnswer(L, d);
      return null; } };

  /* ---------- A10 Magnets Pull (SCI.MATT.L03.01): a magnet pulls iron and steel; unlike ends pull together, like ends push apart ---------- */
  var A10 = { id: 'A10', skill: 'SCI.MATT.L03.01', name: 'Magnets Pull',
    MADE: { 'a paper clip': 'steel', 'a nail': 'steel', 'an iron nail': 'iron', 'a steel key': 'steel', 'a steel pin': 'steel', 'a safety pin': 'steel', 'the fridge door': 'steel', 'a steel locker': 'steel', 'a metal filing cabinet': 'steel',
      'a wooden block': 'wood', 'a rubber ball': 'rubber', 'a leaf': 'leaf', 'a crayon': 'wax', 'a paper plate': 'paper', 'a wooden door': 'wood', 'a glass window': 'glass', paper: 'paper', 'a plastic cup': 'plastic', 'a teddy bear': 'cloth', 'aluminum foil': 'aluminum', 'a block': 'wood', 'a ball': 'rubber' },
    NAMES: { Y: 'the magnet pulls it', N: 'the magnet does not pull it', P: 'pull together', A: 'push apart', snap: 'they snap together', push: 'they push apart', none: 'nothing happens', steel: 'steel', wood: 'wood', rubber: 'rubber',
      fe: 'iron and steel', wp: 'wood and paper', gp: 'glass and plastic' },
    ENDS: { 'N near S': ['N', 'S'], 'S near N': ['S', 'N'], 'N near N': ['N', 'N'], 'S near S': ['S', 'S'] },
    SORTS: { pull: ['Y', 'N'], pp: ['P', 'A'] },
    tiles: { p4: ['hold the magnet near it', 'watch closely', 'see if it pulls', 'sort it yes or no'], c3: ['guess yes or no', 'hold the magnet close', 'watch what happens', 'sort it'] },
    shown: { p4: [2, 0, 3, 1], c3: [1, 3, 0, 2] },
    bank: function () { var o = [];
      [['a paper clip', ['p1', 'p3']], ['a nail', ['p1', 'p3']], ['a steel key', ['p1']], ['a wooden block', ['p1']], ['a rubber ball', ['p1']], ['a leaf', ['p1']], ['a steel pin', ['p3']], ['a crayon', ['p3']], ['a paper plate', ['p3']],
       ['the fridge door', ['p6']], ['a steel locker', ['p6']], ['a metal filing cabinet', ['p6']], ['a wooden door', ['p6']], ['a glass window', ['p6']], ['an iron nail', ['c1']], ['a safety pin', ['c1']], ['paper', ['c1']], ['a plastic cup', ['c1']], ['a teddy bear', ['c1']], ['aluminum foil', ['c1']]].forEach(function (x) {
        o.push({ k: 'so', q: 'pull', thing: x[0], from: x[1] }); });
      ['N near S', 'S near N', 'N near N', 'S near S'].forEach(function (t) { o.push({ k: 'so', q: 'pp', thing: t, from: ['p7', 'p2'] }); });
      [['N near S', ['p2', 'c2']], ['N near N', ['p2']], ['S near S', ['p2']]].forEach(function (x) { o.push({ k: 'pk', q: x[0], opts: ['snap', 'push', 'none'], from: x[1] }); });
      ['a nail', 'a block', 'a ball'].forEach(function (t) { o.push({ k: 'pk', q: 'made-' + t, opts: ['steel', 'wood', 'rubber'], from: ['p5'] }); });
      o.push({ k: 'pk', q: 'pulls-what', opts: ['fe', 'wp', 'gp'], from: ['c1'] });
      o.push({ k: 'sq', from: ['p4'] }, { k: 'sq', from: ['c3'] }); return o; },
    answer: function (d) { var L = this, m;
      if (d.k === 'so') { if (d.q === 'pull') { m = L.MADE[d.thing]; return m ? (m === 'iron' || m === 'steel' ? 'Y' : 'N') : null; }
        if (d.q === 'pp') { var e = L.ENDS[d.thing]; return e ? (e[0] !== e[1] ? 'P' : 'A') : null; } }
      if (d.k === 'pk') { if (/^made-/.test(d.q)) { m = L.MADE[d.q.slice(5)]; return pickOne(d.opts, function (v) { return v === m; }); }
        if (d.q === 'pulls-what') return pickOne(d.opts, function (v) { return v === 'fe'; });
        var en = L.ENDS[d.q]; return en ? pickOne(d.opts, function (v) { return v === (en[0] !== en[1] ? 'snap' : 'push'); }) : null; }
      if (d.k === 'sq') return sqAnswer(L, d);
      return null; } };

  var LEVELS = [A1, A3, A4, A5, A6, A7, A8, A9, A10];
  function level(id) { return LEVELS.filter(function (l) { return l.id === id; })[0] || null; }
  /* the names of an item's targets (every one a named part of a model the page will build at gate 3) */
  function targets(L, d) { if (d.k === 'so') return L.SORTS[d.q].map(function (b) { return { v: b, name: L.NAMES[b] }; });
    if (d.k === 'pk') return d.opts.map(function (v) { return { v: v, name: L.NAMES[v] || v }; });
    if (d.k === 'se') return d.notches.map(function (v) { return { v: v, name: L.NAMES[v] || v }; }); return []; }
  return { levels: LEVELS, level: level, answer: function (id, d) { var L = level(id); return L && d && typeof d === 'object' ? L.answer(d) : null; },
    items: function (id) { var L = level(id); return L ? L.bank() : []; }, targets: function (id, d) { var L = level(id); return L ? targets(L, d) : []; },
    order: function (id, d) { var L = level(id); return L ? sqOrder(L, d) : []; } };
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
