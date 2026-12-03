/* GameMaps.js: THE MAP TOWER, the server side of the map and timeline game (Games Sprint row G-E6, 2026-12-03; design docs/games/designs/G-E6.md).
   He is the Map Tower's flyer: every answer is a landing. He taps WHERE (a place, a spot, a compass arrow) or WHEN (a gap or a year on the
   River of Years) and the glider flies there. The page: src/GameMapsUI.html (the world, input 'world') on src/GameCoreUI.html (the core).
   Money, mastery and evidence: src/GameCore.js.
   ONE ITEM SHAPE for every kind: [op, prompt, RIGHT, targets, extra]
     op       head (a compass arrow) | rel (a spot on a map, found by direction or by what is next to it) | key (a spot on the key map) |
              wheel (a day or a month on the year wheel) | slot (a gap in an order list) | word (a card: a meaning with no place or year)
     prompt   what he reads and hears
     RIGHT    the one right target id (answer())
     targets  every target lit for this item, '|' between them; RIGHT is always one of them, never twice
     extra    slot: the list id and the card (list:card); else ''
   The valley maps and lists below are the one copy of their data: the page draws the same ids (a test checks that every spot an item uses is on
   its map and that every direction item matches the map's own positions).
   masters: only GEO rungs (GAME rows in docs/GAME-PLAN.md section 3). HIST, JHIST and COMM rungs are BOTH or lesson rows: evidence only. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};

/* The valley seen from above (SS.GEO.L02.01, the pack's map): x is east, y is north. */
var GM_VALLEY = { school: [0, 0], shul: [0, 2], house: [2, 0], store: [0, -2], park: [-2, 0] };
/* The key map (SS.GEO.L02.02, the pack's map): green park, black road, blue lake from left to right; a hospital (+) on the key. */
var GM_KEYMAP = { park: [-2, 0, 'green'], road: [0, 0, 'black'], lake: [2, 0, 'blue'], hospital: [0, 2, 'cross'] };
/* Order lists for slot items, in the right order (from the pack's order tiles). */
var GM_LISTS = {
  around: ['north', 'east', 'south', 'west'],
  erev: ['clean the house', 'light candles', 'make Kiddush']
};
var GM_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Shabbos'];
var GM_MONTHS = ['Tishrei', 'Cheshvan', 'Kislev', 'Teves', 'Shevat', 'Adar', 'Nissan', 'Iyar', 'Sivan', 'Tammuz', 'Av', 'Elul'];

var GM_BANK = (function () {
  var D4 = 'N|E|S|W', B = {};
  function it(op, prompt, right, targets, extra) { return [op, prompt, right, targets, extra || '']; }
  function dirOf(a, b) {   /* the one compass way from spot a to spot b on the valley, or '' when it is not straight N, E, S or W */
    var dx = GM_VALLEY[b][0] - GM_VALLEY[a][0], dy = GM_VALLEY[b][1] - GM_VALLEY[a][1];
    return dx === 0 && dy > 0 ? 'N' : dx === 0 && dy < 0 ? 'S' : dy === 0 && dx > 0 ? 'E' : dy === 0 && dx < 0 ? 'W' : '';
  }
  var NAME = { N: 'north', E: 'east', S: 'south', W: 'west' };
  function slots(list, prompt) {   /* one item per card: hang it in its gap, the others already hung */
    var L = GM_LISTS[list], gaps = L.map(function (x, i) { return String(i); }).join('|');
    return L.map(function (card, i) { return it('slot', prompt + ' Hang: ' + card + '.', String(i), gaps, list + ':' + card); });
  }

  /* A1 Four ways (SS.GEO.L02.01): north is up, south down, east right, west left; the sun rises in the east and sets in the west. */
  B.A1 = [
    it('head', 'Fly north.', 'N', D4), it('head', 'Fly south.', 'S', D4), it('head', 'Fly east.', 'E', D4), it('head', 'Fly west.', 'W', D4),
    it('head', 'Fly to the top of the map. Which way is that?', 'N', D4), it('head', 'Fly to the bottom of the map. Which way is that?', 'S', D4),
    it('head', 'Fly to the right side of the map. Which way is that?', 'E', D4), it('head', 'Fly to the left side of the map. Which way is that?', 'W', D4),
    it('head', 'It is morning. Fly toward the rising sun.', 'E', D4), it('head', 'It is evening. Fly toward the setting sun.', 'W', D4),
    it('head', 'A sign points right. Fly that way.', 'E', D4), it('head', 'A sign points left. Fly that way.', 'W', D4),
    it('head', 'A sign points up. Fly that way.', 'N', D4), it('head', 'A sign points down. Fly that way.', 'S', D4)
  ];
  ['shul', 'house', 'store', 'park'].forEach(function (s) {
    var d = dirOf('school', s);
    B.A1.push(it('rel', 'Fly ' + NAME[d] + ' from the school. Land on what you find.', s, 'shul|house|store|park'));
    B.A1.push(it('head', 'You are at the school. Which way is the ' + s + '?', d, D4));
  });

  /* A2 Go around (SS.GEO.L02.01): the order going around (north, east, south, west) as turns, and the pack's order card. */
  var RING = ['N', 'E', 'S', 'W'];
  B.A2 = [];
  RING.forEach(function (f, i) {
    B.A2.push(it('head', 'You face ' + NAME[f] + '. Turn right. Which way now?', RING[(i + 1) % 4], D4));
    B.A2.push(it('head', 'You face ' + NAME[f] + '. Turn left. Which way now?', RING[(i + 3) % 4], D4));
    B.A2.push(it('head', 'You face ' + NAME[f] + '. Turn all the way around. Which way now?', RING[(i + 2) % 4], D4));
  });
  B.A2 = B.A2.concat(slots('around', 'Go around the compass, north first.'));

  /* A3 Read the key (SS.GEO.L02.02): the key tells what each colour and sign means. */
  var K = 'park|road|lake|hospital';
  B.A3 = [
    it('key', 'Blue means a lake. Land on the lake.', 'lake', K), it('key', 'Green means a park. Land on the park.', 'park', K),
    it('key', 'Black means a road. Land on the road.', 'road', K), it('key', 'The key shows + for a hospital. Land on the hospital.', 'hospital', K),
    it('key', 'Read the key. Land on what blue shows.', 'lake', K), it('key', 'Read the key. Land on what green shows.', 'park', K),
    it('key', 'Read the key. Land on what black shows.', 'road', K), it('key', 'Read the key. Land on what + shows.', 'hospital', K),
    it('rel', 'Land on what is between the park and the lake.', 'road', K),
    it('rel', 'Land on what is next to the road, on its left.', 'park', K),
    it('rel', 'Land on what is next to the road, on its right.', 'lake', K),
    it('rel', 'Land on what is just north of the road.', 'hospital', K),
    it('rel', 'Land on what is just south of the hospital.', 'road', K),
    it('rel', 'The lake or the park: land on the one on the right side of the map.', 'lake', 'lake|park'),
    it('rel', 'The lake or the park: land on the one on the left side of the map.', 'park', 'lake|park'),
    it('word', 'What does a map key tell you?', 'what the colors and signs mean', 'what the colors and signs mean|the time|how hot it is'),
    it('word', 'On most maps, what color is water?', 'blue', 'blue|red|yellow'),
    it('word', 'You get a new map. Where do you look first to understand it?', 'the map key', 'the map key|the back cover')
  ];

  /* A4 The week and the year (SS.HIST.L02.01): the days in order, Shabbos the seventh; the Jewish year starts in Tishrei. */
  var W = GM_DAYS.join('|'), M = GM_MONTHS.join('|');
  B.A4 = [
    it('wheel', 'Land on the seventh day of the week.', 'Shabbos', W),
    it('wheel', 'Land on the first day of the week.', 'Sunday', W),
    it('wheel', 'Land on the month of Rosh Hashanah.', 'Tishrei', M),
    it('wheel', 'Land on the month of Pesach.', 'Nissan', M),
    it('wheel', 'Land on the month that starts the Jewish year.', 'Tishrei', M),
    it('word', 'How many days are in a week?', 'seven', 'seven|five|ten'),
    it('word', 'Your birthday is in 7 days. How long is that?', 'one week', 'one week|one month|one year'),
    it('word', 'The Jewish day starts at night. When does Shabbos start?', 'Friday at sunset', 'Friday at sunset|Shabbos morning')
  ];
  GM_DAYS.forEach(function (d, i) {
    B.A4.push(it('wheel', 'Land on the day after ' + d + '.', GM_DAYS[(i + 1) % 7], W));
    B.A4.push(it('wheel', 'Land on the day before ' + d + '.', GM_DAYS[(i + 6) % 7], W));
  });
  B.A4 = B.A4.concat(slots('erev', 'Erev Shabbos: put the jobs in order.'));
  return B;
})();

(function () {
  function bank(id) { return function () { return GM_BANK[id].map(function (d) { return d.slice(); }); }; }
  var L = [
    { id: 'A1', ch: 'm1', op: 'head', skill: 'SS.GEO.L02.01', name: 'Four ways' },
    { id: 'A2', ch: 'm1', op: 'head', skill: 'SS.GEO.L02.01', name: 'Go around' },
    { id: 'A3', ch: 'm1', op: 'key', skill: 'SS.GEO.L02.02', name: 'Read the key' },
    { id: 'A4', ch: 'm1', op: 'wheel', skill: 'SS.HIST.L02.01', name: 'The week and the year' }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  GC_GAMES.maps = {
    id: 'maps',
    name: 'The Map Tower',
    levels: L,
    chapters: [{ id: 'm1', name: 'Flight School' }],
    answer: function (lv, d) { return d && d.length === 5 && d[2] != null && String(d[3]).split('|').indexOf(String(d[2])) >= 0 ? String(d[2]) : null; },
    target: function (grade) { return grade != null && grade <= 3 ? 8000 : grade != null && grade <= 5 ? 7000 : 6000; },
    masters: { 'SS.GEO.L02.01': ['A1', 'A2'], 'SS.GEO.L02.02': ['A3'] }
  };
})();
