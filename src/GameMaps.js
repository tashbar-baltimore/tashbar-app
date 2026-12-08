/* GameMaps.js: THE MAP TOWER, the server side of the map and timeline game (Games Sprint row G-E6, 2026-12-03; design docs/games/designs/G-E6.md).
   He is the Map Tower's flyer: every answer is a landing. He taps WHERE (a place, a spot, a compass arrow) or WHEN (a gap or a year on the
   River of Years) and the glider flies there. The page: src/GameMapsUI.html (the world, input 'world') on src/GameCoreUI.html (the core).
   Money, mastery and evidence: src/GameCore.js.
   ONE ITEM SHAPE for every kind: [op, prompt, RIGHT, targets, extra]
     op       head (a compass arrow) | place (a continent, ocean, country, city, line or pole; GM_PLACES) | landform (the coast scene) |
              year (a year or event on the river) | rel (a spot on a map, found by direction or by what is next to it) | key (a spot on the key map) |
              wheel (a day or a month on the year wheel) | slot (a gap in an order list) | word (a card: a meaning with no place or year) |
              scale (miles from the map's scale, typed on the number pad; the other targets are the two usual mistakes) |
              deliver (a traveller with a name tag, flown to his place or year; GM_DEEDS)
     prompt   what he reads and hears
     RIGHT    the one right target id (answer())
     targets  every target lit for this item, '|' between them; RIGHT is always one of them, never twice
     extra    slot: the list id and the card (list:card); deliver: the traveller's name; else ''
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
  erev: ['clean the house', 'light candles', 'make Kiddush'],
  moshe: ['he was born', 'his first bike', 'his first day of school', 'his first Chumash'],
  shabbos: ['light candles', 'Kiddush', 'Havdalah'],
  yomtov: ['Rosh Hashanah', 'Chanukah', 'Pesach'],
  baltimore: ['Fort McHenry is attacked, 1814', 'the B&O Railroad begins, 1827', 'ships still come to the harbor, today'],
  jbalt: ['Rabbi Avraham Rice arrives, 1840', 'the Lloyd Street Synagogue is built, 1845', 'Ner Israel begins, 1933']
};
/* Every place he can land on in the world scenes: id -> { n: its name, k: kind, in: what it is in }. The page draws the same ids (with their
   outlines and points, design section 6); the test re-derives "which continent / which country" answers from in. */
var GM_PLACES = {
  na: { n: 'North America', k: 'continent' }, sa: { n: 'South America', k: 'continent' }, eu: { n: 'Europe', k: 'continent' },
  af: { n: 'Africa', k: 'continent' }, as: { n: 'Asia', k: 'continent' }, au: { n: 'Australia', k: 'continent' }, an: { n: 'Antarctica', k: 'continent' },
  pacific: { n: 'the Pacific Ocean', k: 'ocean' }, atlantic: { n: 'the Atlantic Ocean', k: 'ocean' }, indian: { n: 'the Indian Ocean', k: 'ocean' },
  arctic: { n: 'the Arctic Ocean', k: 'ocean' }, southern: { n: 'the Southern Ocean', k: 'ocean' },
  england: { n: 'England', k: 'country', in: 'eu' }, belgium: { n: 'Belgium', k: 'country', in: 'eu' }, france: { n: 'France', k: 'country', in: 'eu' },
  canada: { n: 'Canada', k: 'country', in: 'na' }, america: { n: 'America', k: 'country', in: 'na' }, eretz: { n: 'Eretz Yisroel', k: 'country', in: 'as' },
  london: { n: 'London', k: 'city', in: 'england' }, antwerp: { n: 'Antwerp', k: 'city', in: 'belgium' }, toronto: { n: 'Toronto', k: 'city', in: 'canada' },
  montreal: { n: 'Montreal', k: 'city', in: 'canada' }, newyork: { n: 'New York', k: 'city', in: 'america' }, melbourne: { n: 'Melbourne', k: 'city', in: 'au' },
  yerushalayim: { n: 'Yerushalayim', k: 'city', in: 'eretz' }, bneibrak: { n: 'Bnei Brak', k: 'city', in: 'eretz' },
  equator: { n: 'the equator', k: 'line' }, northpole: { n: 'the North Pole', k: 'pole' }, southpole: { n: 'the South Pole', k: 'pole' },
  globe: { n: 'the globe', k: 'desk' }, map: { n: 'the folded map', k: 'desk' },
  /* chapter 3, The Bay Room: Maryland from the air, its neighbours, and Baltimore's own spots */
  maryland: { n: 'Maryland', k: 'state', in: 'america' }, pennsylvania: { n: 'Pennsylvania', k: 'state', in: 'america' },
  virginia: { n: 'Virginia', k: 'state', in: 'america' }, florida: { n: 'Florida', k: 'state', in: 'america' }, texas: { n: 'Texas', k: 'state', in: 'america' },
  baltimore: { n: 'Baltimore', k: 'city', in: 'maryland' }, annapolis: { n: 'Annapolis', k: 'city', in: 'maryland' },
  oceancity: { n: 'Ocean City', k: 'city', in: 'maryland' }, frederick: { n: 'Frederick', k: 'city', in: 'maryland' },
  chesapeake: { n: 'the Chesapeake Bay', k: 'bay', in: 'maryland' }, easternshore: { n: 'the Eastern Shore', k: 'region', in: 'maryland' },
  westernmd: { n: 'Western Maryland', k: 'region', in: 'maryland' },
  harbor: { n: 'the harbor', k: 'spot', in: 'baltimore' }, fortmchenry: { n: 'Fort McHenry', k: 'spot', in: 'baltimore' },
  bostation: { n: 'the B&O station', k: 'spot', in: 'baltimore' }, lloydst: { n: 'the Lloyd Street Synagogue', k: 'spot', in: 'baltimore' },
  nerisrael: { n: 'Ner Israel', k: 'spot', in: 'baltimore' },
  scale: { n: 'the scale', k: 'helper' }, key: { n: 'the key', k: 'helper' }, compass: { n: 'the compass rose', k: 'helper' }
};
/* Where the Maryland spots are, [east, north] (longitude and latitude, rounded): direction items are re-derived from these by the test. */
var GM_MD = { maryland: [-76.8, 39.0], baltimore: [-76.61, 39.29], annapolis: [-76.49, 38.98], oceancity: [-75.08, 38.34], frederick: [-77.41, 39.41],
  westernmd: [-78.76, 39.65], easternshore: [-75.9, 38.6], chesapeake: [-76.35, 38.75], pennsylvania: [-77.5, 40.9] };
/* Baltimore's years (SS.HIST.L04.01, SS.JHIST.L04.01: the pack's own years); the order lists below are built from them, oldest first. */
var GM_YEARS = { 1814: 'Fort McHenry is attacked', 1827: 'the B&O Railroad begins', 1840: 'Rabbi Avraham Rice arrives', 1845: 'the Lloyd Street Synagogue is built', 1933: 'Ner Israel begins' };
/* Travellers (deliver items): each one's place and year, the pack's own pairing. A deliver item lights exactly one target that fits him. */
var GM_DEEDS = { 'Francis Scott Key': ['fortmchenry', '1814'], 'the first B&O train': ['bostation', '1827'], 'Rabbi Avraham Rice': ['baltimore', '1840'],
  'the builders of the Lloyd Street Synagogue': ['lloydst', '1845'], 'the first Ner Israel bochurim': ['nerisrael', '1933'] };
/* The coast scene (SS.GEO.L03.02): exactly one of each landform and water. */
var GM_LANDFORMS = ['mountain', 'valley', 'island', 'peninsula', 'river', 'lake', 'bay', 'ocean'];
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
  /* B1 The seven continents (SS.GEO.L03.01) */
  var C7 = 'na|sa|eu|af|as|au|an', O5 = 'pacific|atlantic|indian|arctic|southern';
  B.B1 = C7.split('|').map(function (c) { return it('place', 'Land on ' + GM_PLACES[c].n + '.', c, C7); }).concat([
    it('place', 'We live in Baltimore. Land on our continent.', 'na', C7),
    it('place', 'Eretz Yisroel is in Asia. Land on Asia.', 'as', C7),
    it('place', 'Land on the continent covered in ice, near the South Pole.', 'an', C7),
    it('place', 'A plane flies from Baltimore to Eretz Yisroel. Land on the continent where it lands.', 'as', C7),
    it('place', 'Africa or the Atlantic: land on the one that is a continent.', 'af', 'af|atlantic'),
    it('place', 'Asia or the Pacific: land on the one that is a continent.', 'as', 'as|pacific'),
    it('place', 'Europe or the Indian Ocean: land on the one that is a continent.', 'eu', 'eu|indian'),
    it('word', 'How many continents are there?', 'seven', 'seven|five|three'),
    it('word', 'Is a continent land, or water?', 'land', 'land|water')
  ]);
  /* B2 The five oceans (SS.GEO.L03.01) */
  B.B2 = O5.split('|').map(function (o) { return it('place', 'Land on ' + GM_PLACES[o].n + '.', o, O5); }).concat([
    it('place', 'Land on the biggest ocean.', 'pacific', O5),
    it('place', 'Land on the smallest ocean.', 'arctic', O5),
    it('place', 'Land on the ocean between America and Europe.', 'atlantic', O5),
    it('place', 'Land on the ocean west of America.', 'pacific', O5),
    it('place', 'Land on the ocean between Africa and Australia.', 'indian', O5),
    it('place', 'Land on the ocean all around Antarctica.', 'southern', O5),
    it('place', 'The Pacific or North America: land on the one that is an ocean.', 'pacific', 'pacific|na'),
    it('place', 'The Atlantic or Africa: land on the one that is an ocean.', 'atlantic', 'atlantic|af'),
    it('place', 'The Indian Ocean or Asia: land on the one that is an ocean.', 'indian', 'indian|as'),
    it('word', 'How many oceans are there?', 'five', 'five|seven|two'),
    it('word', 'Is an ocean salt water, or fresh water?', 'salt water', 'salt water|fresh water')
  ]);
  /* B3 Islands, rivers and mountains (SS.GEO.L03.02): by name, and by what it is */
  var LF = GM_LANDFORMS.join('|');
  B.B3 = GM_LANDFORMS.map(function (x) { return it('landform', 'Land on the ' + x + '.', x, LF); }).concat([
    it('landform', 'Land on the very high land.', 'mountain', LF),
    it('landform', 'Land on the low land between mountains.', 'valley', LF),
    it('landform', 'Land on the land with water all around it.', 'island', LF),
    it('landform', 'Land on the land with water on three sides, like Florida.', 'peninsula', LF),
    it('landform', 'Land on the water that flows across the land to the sea.', 'river', LF),
    it('landform', 'Land on the water with land all around it.', 'lake', LF),
    it('landform', 'Land on the part of the ocean that reaches into the land, like the Chesapeake.', 'bay', LF),
    it('landform', 'Your family hikes up very high land. Land where you are.', 'mountain', LF),
    it('landform', 'The lake or the ocean: land on the bigger water.', 'ocean', 'lake|ocean'),
    it('landform', 'Land on the land shape: the mountain, the river or the lake.', 'mountain', 'mountain|river|lake'),
    it('word', 'An island has water on how many sides?', 'all sides', 'all sides|three sides|one side')
  ]);
  /* B4 Globe, map and equator (SS.GEO.L03.03): the globe's lines and poles, and the globe and the map on Reb Gedalya's desk */
  var GL = 'equator|northpole|southpole', DK = 'globe|map';
  B.B4 = [
    it('place', 'Land on the equator.', 'equator', GL), it('place', 'Land on the North Pole.', 'northpole', GL), it('place', 'Land on the South Pole.', 'southpole', GL),
    it('place', 'Land on the pretend line around the middle of the earth.', 'equator', GL),
    it('place', 'Land where it is hot all year.', 'equator', GL),
    it('place', 'Land on the top of the globe.', 'northpole', GL), it('place', 'Land on the bottom of the globe.', 'southpole', GL),
    it('place', 'Land on the middle of the globe.', 'equator', GL),
    it('place', 'Land on the one that is round like a ball.', 'globe', DK), it('place', 'Land on the one that is flat.', 'map', DK),
    it('place', 'Land on the round model of the earth.', 'globe', DK), it('place', 'Land on the one that fits in your pocket.', 'map', DK),
    it('place', 'Land on the one that shows the whole earth at once.', 'globe', DK),
    it('place', 'Abba plans a trip from Baltimore to Lakewood. Land on what he uses.', 'map', DK),
    it('place', 'You want a map of Baltimore in your pocket. Land on it.', 'map', DK),
    it('place', 'Land on the one that shows only part of the earth.', 'map', DK),
    it('word', 'Does the earth have more water, or more land?', 'more water', 'more water|more land')
  ];
  /* B5 Kehillos around the world (SS.COMM.L03.01): where the big Jewish communities are */
  var CITY = ['london', 'antwerp', 'toronto', 'newyork', 'melbourne', 'yerushalayim'];
  B.B5 = [
    it('place', 'London is a big Jewish community. Land on its country.', 'england', 'england|canada|america'),
    it('place', 'Toronto and Montreal have big Jewish communities. Land on their country.', 'canada', 'canada|england|belgium'),
    it('place', 'Antwerp is a Jewish community. Land on its continent.', 'eu', 'eu|as|au'),
    it('place', 'Bnei Brak is a Jewish city. Land on its country.', 'eretz', 'eretz|canada|france'),
    it('place', 'Land on the city in Eretz Yisroel.', 'yerushalayim', 'yerushalayim|newyork|london'),
    it('place', 'Melbourne is a Jewish community. Land on its continent.', 'au', 'au|eu|na'),
    it('place', 'Toronto is a Jewish community. Land on its continent.', 'na', 'na|eu|as'),
    it('place', 'Yerushalayim is in Eretz Yisroel. Land on its continent.', 'as', 'as|eu|na'),
    it('place', 'London is a Jewish community. Land on its continent.', 'eu', 'eu|na|au'),
    it('place', 'England or Antarctica: land on the one with a big Jewish community.', 'england', 'england|an')
  ].concat(CITY.map(function (c, i) {
    var o = [CITY[(i + 2) % 6], CITY[(i + 4) % 6]];   /* two cities on other continents (never Yerushalayim and Bnei Brak together) */
    return it('place', 'Land on ' + GM_PLACES[c].n + '.', c, [c, o[0], o[1]].join('|'));
  }));
  /* B6 Earlier and later (SS.HIST.L03.01): the first thing is on the left; a smaller year came first */
  B.B6 = slots('moshe', 'Moshe\'s timeline, oldest first.').concat(slots('shabbos', 'Shabbos in time order.'), slots('yomtov', 'The year\'s timeline, from Rosh Hashanah.'), [
    it('year', 'Land on the year that came first.', '2000', '2000|2020|2030'),
    it('year', 'Land on the later year.', '2030', '2030|2010'),
    it('year', 'Land on the earlier year.', '2010', '2010|2020'),
    it('year', 'Zaidy was born in 1955. Abba was born in 1985. Land on the one born first.', '1955', '1955|1985'),
    it('year', 'Land on the first thing on Moshe\'s timeline.', 'he was born', GM_LISTS.moshe.join('|')),
    it('year', 'Land on the newest thing on Moshe\'s timeline.', 'his first Chumash', GM_LISTS.moshe.join('|')),
    it('rel', 'On a timeline, land on the side where the first thing goes.', 'left', 'left|right')
  ]);

  /* C1 Maryland from the air (SS.GEO.L04.01): the capital, the biggest city, the bay that splits it, the Eastern Shore, the mountains in the west,
     the ocean on its east coast, the state to its north; which way to drive. One word card (the rockfish). */
  var MDC = 'annapolis|baltimore|oceancity', MDR = 'chesapeake|easternshore|westernmd';
  B.C1 = [
    it('place', 'Land on Maryland\'s capital, where its leaders work.', 'annapolis', MDC),
    it('place', 'Land on the city where Maryland\'s state leaders work.', 'annapolis', 'annapolis|baltimore|frederick'),
    it('place', 'Land on Maryland\'s biggest city.', 'baltimore', 'baltimore|annapolis|frederick'),
    it('place', 'Land on the beach town by the ocean.', 'oceancity', 'oceancity|frederick|baltimore'),
    it('place', 'Land on the bay that splits Maryland in two.', 'chesapeake', MDR),
    it('place', 'Land on the land east of the Chesapeake Bay.', 'easternshore', MDR),
    it('place', 'Land where Maryland\'s mountains are.', 'westernmd', MDR),
    it('place', 'You want to see mountains in Maryland. Land where you go.', 'westernmd', 'westernmd|easternshore|chesapeake'),
    it('place', 'Land on the water where Maryland\'s rockfish are caught.', 'chesapeake', 'chesapeake|westernmd|easternshore'),
    it('place', 'Land on the ocean that touches Maryland\'s east coast.', 'atlantic', 'atlantic|pacific|arctic'),
    it('place', 'Land on the state just north of Maryland.', 'pennsylvania', 'pennsylvania|florida|texas'),
    it('head', 'Drive from Baltimore to the beach at Ocean City. Which way?', 'E', D4),
    it('head', 'From Baltimore, which way are Maryland\'s mountains?', 'W', D4),
    it('head', 'From the Chesapeake Bay, which way is the Eastern Shore?', 'E', D4),
    it('head', 'From the Eastern Shore, which way is the Chesapeake Bay?', 'W', D4),
    it('head', 'From Maryland, which way is Pennsylvania?', 'N', D4),
    it('head', 'From Annapolis, which way is Baltimore?', 'N', D4),
    it('rel', 'On a map, land on the side that is east.', 'right', 'right|left'),
    it('word', 'Which fish is Maryland famous for?', 'the rockfish', 'the rockfish|the polar bear|the camel')
  ];
  /* C2 How far? (SS.GEO.L04.02): miles = inches x miles per inch, typed on the pad; the fuel tank fills to his number. The other targets are the
     two mistakes boys make (adding, or just the inches); a miss shows which one he made. Push mode (two steps): hours = miles / miles per hour (the mistakes: the miles, or the speed). */
  function far(per, inches, place) {
    return it('scale', '1 inch = ' + per + ' miles. ' + place + ' is ' + inches + (inches === 1 ? ' inch' : ' inches') + ' away. How many miles?',
      String(per * inches), [per * inches, per + inches, inches].map(String).join('|'));
  }
  function hours(per, inches, mph) {
    var miles = per * inches;
    return it('scale', '1 inch = ' + per + ' miles. The trip is ' + inches + ' inches. Abba drives ' + mph + ' miles an hour. How many hours?',
      String(miles / mph), [miles / mph, miles, mph].map(String).join('|'));
  }
  B.C2 = [far(10, 4, 'The next town'), far(5, 3, 'The park'), far(100, 4, 'Boston'), far(20, 1, 'The lake'), far(10, 6, 'The farm'),
    far(2, 5, 'The store'), far(50, 3, 'Ocean City'), far(10, 2, 'School'), far(25, 2, 'Annapolis'), far(10, 7, 'The bridge'),
    far(5, 6, 'The beach'), far(100, 2, 'Philadelphia'), far(50, 4, 'The mountains'), far(20, 3, 'The harbor'), far(2, 9, 'The shul'),
    hours(50, 2, 50), hours(50, 4, 50), hours(100, 2, 50),
    it('rel', 'Land on the map helper that tells how far one inch really is.', 'scale', 'scale|key|compass'),
    it('rel', 'Land on the map helper that tells what the colors mean.', 'key', 'key|scale'),
    it('word', 'Which tool helps you measure inches on a map?', 'a ruler', 'a ruler|a spoon|a clock')
  ];
  /* C3 Baltimore's years (SS.HIST.L04.01, evidence only): the order, the years, the places and who went where; the "why" stays with the lesson. */
  var BS = 'harbor|fortmchenry|bostation';
  B.C3 = slots('baltimore', 'Baltimore\'s story, oldest first.').concat([
    it('year', 'Land on the year the British attacked Fort McHenry.', '1814', '1814|1914|2014'),
    it('year', 'Land on the year the B&O Railroad began.', '1827', '1827|1814|2014'),
    it('year', 'Land on the year that came first.', '1814', '1814|1827'),
    it('year', 'Land on the later year.', '1827', '1827|1814'),
    it('year', 'Ships still come to the harbor. Land on when.', 'today', '1814|1827|today'),
    it('deliver', 'Fly Francis Scott Key to the fort where he wrote the Star-Spangled Banner.', 'fortmchenry', BS, 'Francis Scott Key'),
    it('deliver', 'Fly Francis Scott Key to the year he saw the flag over the fort.', '1814', '1814|1827|today', 'Francis Scott Key'),
    it('deliver', 'Fly the first B&O train to the year it ran.', '1827', '1814|1827|today', 'the first B&O train'),
    it('deliver', 'Fly the first B&O train to its station.', 'bostation', BS, 'the first B&O train'),
    it('place', 'Land on the place where ships load and unload.', 'harbor', BS),
    it('place', 'Your class visits a fort that guarded the harbor. Land on it.', 'fortmchenry', BS),
    it('place', 'Land on where trains took goods from the ships.', 'bostation', BS),
    it('place', 'Land on the city where Fort McHenry stands.', 'baltimore', 'baltimore|oceancity|frederick'),
    it('place', 'Ships made this city grow into a busy port. Land on it.', 'baltimore', 'baltimore|frederick|westernmd')
  ]);
  /* C4 Baltimore's shuls and yeshivos (SS.JHIST.L04.01, evidence only) */
  var JS = 'lloydst|nerisrael|fortmchenry';
  B.C4 = slots('jbalt', 'Baltimore\'s Jewish story, oldest first.').concat([
    it('year', 'Land on the year Rabbi Avraham Rice came to Baltimore.', '1840', '1840|1940|2040'),
    it('year', 'Land on the year the Lloyd Street Synagogue was built.', '1845', '1845|1745|1945'),
    it('year', 'Land on the year Ner Israel began.', '1933', '1933|1845|1840'),
    it('year', 'The Lloyd Street Synagogue, or Ner Israel? Land on the year that came first.', '1845', '1845|1933'),
    it('year', 'Land on the later year.', '1933', '1933|1840'),
    it('deliver', 'Fly Rabbi Avraham Rice to the year he came to Baltimore.', '1840', '1840|1845|1933', 'Rabbi Avraham Rice'),
    it('deliver', 'Fly Rabbi Avraham Rice to the city where he taught people to keep Shabbos.', 'baltimore', 'baltimore|annapolis|oceancity', 'Rabbi Avraham Rice'),
    it('deliver', 'Fly the first Ner Israel bochurim to their yeshiva.', 'nerisrael', JS, 'the first Ner Israel bochurim'),
    it('deliver', 'Fly the builders of the Lloyd Street Synagogue to their year.', '1845', '1840|1845|1933', 'the builders of the Lloyd Street Synagogue'),
    it('place', 'Land on the oldest shul building in Maryland.', 'lloydst', JS),
    it('place', 'Your family visits the old shul on Lloyd Street. Land on it.', 'lloydst', 'lloydst|nerisrael|bostation'),
    it('place', 'Land on the yeshiva that began in 1933.', 'nerisrael', JS),
    it('place', 'The Lloyd Street Synagogue is the oldest shul building in a state. Land on that state.', 'maryland', 'maryland|texas|florida')
  ]);
  return B;
})();

(function () {
  function bank(id) { return function () { return GM_BANK[id].map(function (d) { return d.slice(); }); }; }
  var L = [
    { id: 'A1', ch: 'm1', op: 'head', skill: 'SS.GEO.L02.01', name: 'Four ways' },
    { id: 'A2', ch: 'm1', op: 'head', skill: 'SS.GEO.L02.01', name: 'Go around' },
    { id: 'A3', ch: 'm1', op: 'key', skill: 'SS.GEO.L02.02', name: 'Read the key' },
    { id: 'A4', ch: 'm1', op: 'wheel', skill: 'SS.HIST.L02.01', name: 'The week and the year' },
    { id: 'B1', ch: 'm2', op: 'place', skill: 'SS.GEO.L03.01', name: 'The seven continents' },
    { id: 'B2', ch: 'm2', op: 'place', skill: 'SS.GEO.L03.01', name: 'The five oceans' },
    { id: 'B3', ch: 'm2', op: 'landform', skill: 'SS.GEO.L03.02', name: 'Islands, rivers and mountains' },
    { id: 'B4', ch: 'm2', op: 'place', skill: 'SS.GEO.L03.03', name: 'Globe, map and equator' },
    { id: 'B5', ch: 'm2', op: 'place', skill: 'SS.COMM.L03.01', name: 'Kehillos around the world' },
    { id: 'B6', ch: 'm2', op: 'slot', skill: 'SS.HIST.L03.01', name: 'Earlier and later' },
    { id: 'C1', ch: 'm3', op: 'place', skill: 'SS.GEO.L04.01', name: 'Maryland from the air' },
    { id: 'C2', ch: 'm3', op: 'scale', skill: 'SS.GEO.L04.02', name: 'How far?' },
    { id: 'C3', ch: 'm3', op: 'slot', skill: 'SS.HIST.L04.01', name: 'Baltimore\'s years' },
    { id: 'C4', ch: 'm3', op: 'slot', skill: 'SS.JHIST.L04.01', name: 'Baltimore\'s shuls and yeshivos' }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  GC_GAMES.maps = {
    id: 'maps',
    name: 'The Map Tower',
    levels: L,
    chapters: [{ id: 'm1', name: 'Flight School' }, { id: 'm2', name: 'The Globe Hall' }, { id: 'm3', name: 'The Bay Room' }],
    answer: function (lv, d) { return d && d.length === 5 && d[2] != null && String(d[3]).split('|').indexOf(String(d[2])) >= 0 ? String(d[2]) : null; },
    target: function (grade) { return grade != null && grade <= 3 ? 8000 : grade != null && grade <= 5 ? 7000 : 6000; },
    masters: { 'SS.GEO.L02.01': ['A1', 'A2'], 'SS.GEO.L02.02': ['A3'], 'SS.GEO.L03.01': ['B1', 'B2'], 'SS.GEO.L03.02': ['B3'], 'SS.GEO.L03.03': ['B4'], 'SS.GEO.L04.01': ['C1'], 'SS.GEO.L04.02': ['C2'] }
  };
})();
