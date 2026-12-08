/* GameMaps.js: THE MAP TOWER, the server side of the map and timeline game (Games Sprint row G-E6, 2026-12-03; design docs/games/designs/G-E6.md).
   He is the Map Tower's flyer: every answer is a landing. He taps WHERE (a place, a spot, a compass arrow) or WHEN (a gap or a year on the
   River of Years) and the glider flies there. The page: src/GameMapsUI.html (the world, input 'world') on src/GameCoreUI.html (the core).
   Money, mastery and evidence: src/GameCore.js.
   ONE ITEM SHAPE for every kind: [op, prompt, RIGHT, targets, extra]
     op       head (a compass arrow) | place (a continent, ocean, country, city, line or pole; GM_PLACES) | landform (the coast scene) |
              year (a year or event on the river) | rel (a spot on a map, found by direction or by what is next to it) | key (a spot on the key map) |
              wheel (a day or a month on the year wheel) | slot (a gap in an order list) | word (a card: a meaning with no place or year) |
              scale (miles from the map's scale, typed on the number pad; the other targets are the two usual mistakes) |
              deliver (a traveller with a name tag, flown to his place or year; GM_DEEDS) |
              grid (a line of latitude or longitude, lat<deg> / lon<deg>, or a crossing <lat>N<lon>W) |
              compare (two places or lines: the one farther north or south, or closer to the equator or the North Pole; GM_LL)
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
  jbalt: ['Rabbi Avraham Rice arrives, 1840', 'the Lloyd Street Synagogue is built, 1845', 'Ner Israel begins, 1933'],
  explore: ['Columbus sails west, 1492', 'Magellan\'s trip begins, 1519', 'the Pilgrims land, 1620'],
  jamerica: ['Jews forced out of Spain, 1492', '23 Jews arrive in New Amsterdam, 1654', 'the Touro Synagogue opens, 1763'],
  pilgrims: ['sail on the Mayflower, 1620', 'a hard, cold winter', 'Squanto teaches corn in the spring', 'the harvest feast, 1621'],
  revolution: ['the Stamp Act, 1765', 'the Boston Tea Party, 1773', 'fighting begins, 1775', 'the Declaration of Independence, 1776'],
  gratz: ['a home for orphans, 1815', 'the Hebrew Sunday School, 1838', 'a Jewish foster home, 1855'],
  nation: ['the Louisiana Purchase, 1803', 'the Civil War begins, 1861', 'the 13th Amendment ends slavery, 1865'],
  exile: ['Bavel destroys the first Beis Hamikdash', 'Persia conquers Bavel', 'Koresh lets the Jews return'],
  empires: ['Bavel', 'Persia', 'Greece'],
  chanukah: ['Antiochus bans the Torah', 'the Chashmonaim fight back', 'the Beis Hamikdash is rededicated'],
  mishnah: ['Torah learning continues at Yavneh', 'Rabbi Yehuda HaNasi writes down the Mishnah', 'the Gemara is completed in Bavel'],
  rishonim: ['the Gemara is completed', 'the Geonim lead the yeshivos of Bavel', 'Rashi is born, 1040', 'the Rambam is born, 1138'],
  feudal: ['the king', 'the lords', 'the knights', 'the peasants'],
  expel: ['Jews forced out of England, 1290', 'Jews forced out of France, 1306', 'Jews forced out of Spain, 1492', 'Jews forced out of Portugal, 1497'],
  poland: ['the Baal Shem Tov is born, 1698', 'the Vilna Gaon is born, 1720', 'the first Bais Yaakov opens, 1917'],
  ww1: ['World War I begins, 1914', 'America joins World War I, 1917', 'World War I ends, 1918'],
  ww2: ['Germany invades Poland, 1939', 'Pearl Harbor is attacked, 1941', 'D-Day, 1944', 'World War II ends, 1945'],
  israel: ['the Balfour Declaration, 1917', 'the State of Israel is declared, 1948', 'the Six-Day War, 1967', 'the Yom Kippur War, 1973'],
  coldwar: ['the rally for Soviet Jews, 1987', 'the Berlin Wall falls, 1989', 'the Soviet Union ends, 1991'],
  chronicle: ['Columbus sails west, 1492', 'the Declaration of Independence, 1776', 'World War I begins, 1914', 'the State of Israel is declared, 1948']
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
  scale: { n: 'the scale', k: 'helper' }, key: { n: 'the key', k: 'helper' }, compass: { n: 'the compass rose', k: 'helper' },
  /* chapter 4, The American Wing: the five regions, more states, the colonies and the old sea routes */
  northeast: { n: 'the Northeast', k: 'region', in: 'america' }, southeast: { n: 'the Southeast', k: 'region', in: 'america' },
  midwest: { n: 'the Midwest', k: 'region', in: 'america' }, southwest: { n: 'the Southwest', k: 'region', in: 'america' }, west: { n: 'the West', k: 'region', in: 'america' },
  arizona: { n: 'Arizona', k: 'state', in: 'america' }, illinois: { n: 'Illinois', k: 'state', in: 'america' }, hawaii: { n: 'Hawaii', k: 'state', in: 'america' },
  massachusetts: { n: 'Massachusetts', k: 'state', in: 'america' }, rhodeisland: { n: 'Rhode Island', k: 'state', in: 'america' },
  plymouth: { n: 'Plymouth', k: 'city', in: 'massachusetts' }, boston: { n: 'Boston', k: 'city', in: 'massachusetts' },
  jamestown: { n: 'Jamestown', k: 'city', in: 'virginia' }, newport: { n: 'Newport', k: 'city', in: 'rhodeisland' },
  newengland: { n: 'New England', k: 'region', in: 'america' }, southcolonies: { n: 'the Southern colonies', k: 'region', in: 'america' },
  eastcoast: { n: 'the east coast', k: 'coast', in: 'america' }, westcoast: { n: 'the west coast', k: 'coast', in: 'america' },
  spain: { n: 'Spain', k: 'country', in: 'eu' }, turkey: { n: 'Turkey', k: 'country', in: 'as' }, japan: { n: 'Japan', k: 'country', in: 'as' },
  brazil: { n: 'Brazil', k: 'country', in: 'sa' }, recife: { n: 'Recife', k: 'city', in: 'brazil' },
  /* chapter 5, The Hall of Travellers: the Revolution, the Jews of the Revolution, Philadelphia, a growing nation */
  philadelphia: { n: 'Philadelphia', k: 'city', in: 'pennsylvania' }, southcarolina: { n: 'South Carolina', k: 'state', in: 'america' },
  poland: { n: 'Poland', k: 'country', in: 'eu' }, louisiana: { n: 'the Louisiana Territory', k: 'region', in: 'america' },
  union: { n: 'the Union (the North)', k: 'side', in: 'america' }, confederacy: { n: 'the Confederacy (the South)', k: 'side', in: 'america' },
  /* chapter 6, The Ancient Wing: Eretz Yisroel's neighbours and waters, and the old empires */
  lebanon: { n: 'Lebanon', k: 'country', in: 'as' }, syria: { n: 'Syria', k: 'country', in: 'as' }, jordan: { n: 'Jordan', k: 'country', in: 'as' },
  egypt: { n: 'Mitzrayim (Egypt)', k: 'country', in: 'af' }, iraq: { n: 'Iraq', k: 'country', in: 'as' }, iran: { n: 'Iran', k: 'country', in: 'as' },
  italy: { n: 'Italy', k: 'country', in: 'eu' }, cairo: { n: 'Cairo', k: 'city', in: 'egypt' },
  med: { n: 'the Mediterranean Sea', k: 'sea' }, deadsea: { n: 'the Dead Sea', k: 'sea', in: 'eretz' }, redsea: { n: 'the Red Sea', k: 'sea' },
  kinneret: { n: 'the Kinneret', k: 'lake', in: 'eretz' }, jordanriver: { n: 'the Jordan River', k: 'river', in: 'eretz' }, hermon: { n: 'Mount Hermon', k: 'mountain', in: 'eretz' },
  nile: { n: 'the Nile', k: 'river', in: 'egypt' }, twinrivers: { n: 'the Tigris and the Euphrates', k: 'river', in: 'iraq' }, pyramids: { n: 'the pyramids', k: 'spot', in: 'egypt' },
  bavel: { n: 'Bavel', k: 'empire', in: 'as' }, persia: { n: 'Persia', k: 'empire', in: 'as' }, greece: { n: 'Greece', k: 'empire', in: 'eu' }, rome: { n: 'Rome', k: 'empire', in: 'eu' },
  athens: { n: 'Athens', k: 'city', in: 'greece' }, kosel: { n: 'the Kosel', k: 'spot', in: 'yerushalayim' }, yavneh: { n: 'Yavneh', k: 'town', in: 'eretz' },
  sura: { n: 'Sura', k: 'city', in: 'bavel' }, pumbedisa: { n: 'Pumbedisa', k: 'city', in: 'bavel' },
  /* chapter 7, The Wandering: the Rishonim, the Middle Ages, the expulsions, Poland and Lithuania, the great wave, World War I */
  germany: { n: 'Germany', k: 'country', in: 'eu' }, portugal: { n: 'Portugal', k: 'country', in: 'eu' }, lithuania: { n: 'Lithuania', k: 'country', in: 'eu' },
  britain: { n: 'Britain', k: 'country', in: 'eu' }, ottoman: { n: 'the Ottoman Empire', k: 'empire', in: 'as' }, easterneurope: { n: 'Eastern Europe', k: 'region', in: 'eu' },
  mainz: { n: 'Mainz', k: 'city', in: 'germany' }, vilna: { n: 'Vilna', k: 'city', in: 'lithuania' }, krakow: { n: 'Krakow', k: 'city', in: 'poland' },
  castle: { n: 'the castle', k: 'spot' }, ellisisland: { n: 'Ellis Island', k: 'spot', in: 'newyork' },
  liberty: { n: 'the Statue of Liberty', k: 'spot', in: 'newyork' }, lowereastside: { n: 'the Lower East Side', k: 'spot', in: 'newyork' },
  /* chapter 8, The Chronicle Gallery: World War II as places and years only, Eretz Yisroel's years, the Cold War */
  pearlharbor: { n: 'Pearl Harbor', k: 'spot', in: 'hawaii' }, normandy: { n: 'Normandy', k: 'region', in: 'france' },
  sovietunion: { n: 'the Soviet Union', k: 'country' }, moscow: { n: 'Moscow', k: 'city', in: 'sovietunion' },
  washingtondc: { n: 'Washington, D.C.', k: 'city', in: 'america' }, berlinwall: { n: 'the Berlin Wall', k: 'spot', in: 'germany' },
  oldcity: { n: 'the Old City of Yerushalayim', k: 'spot', in: 'yerushalayim' }
};
/* Where the Middle East places sit on the chapter 6 map, [east, north] in degrees (rounded, placed so each way is clear): 8-way heading and
   "the country north of ..." answers are re-derived from these (the way must be within 15 degrees of one of the 8). */
var GM_ME = { eretz: [35.0, 31.5], lebanon: [35.5, 33.9], syria: [38.5, 35.0], jordan: [36.5, 31.2], egypt: [30.5, 26.5], med: [31.5, 32.0],
  redsea: [36.0, 22.0], deadsea: [35.5, 31.5], kinneret: [35.6, 32.8], hermon: [35.7, 33.4], bavel: [44.4, 32.5] };
/* Latitude and longitude of the places compare items use, [north, east] in degrees (rounded): compare answers are re-derived from these. */
var GM_LL = { baltimore: [39.3, -76.6], yerushalayim: [31.8, 35.2], london: [51.5, -0.1], recife: [-8.1, -34.9], plymouth: [42.0, -70.7],
  jamestown: [37.2, -76.8], melbourne: [-37.8, 145.0], newyork: [40.7, -74.0], cairo: [30.0, 31.2], hermon: [33.4, 35.7], redsea: [22.0, 38.0] };
/* Where the Maryland spots are, [east, north] (longitude and latitude, rounded): direction items are re-derived from these by the test. */
var GM_MD = { maryland: [-76.8, 39.0], baltimore: [-76.61, 39.29], annapolis: [-76.49, 38.98], oceancity: [-75.08, 38.34], frederick: [-77.41, 39.41],
  westernmd: [-78.76, 39.65], easternshore: [-75.9, 38.6], chesapeake: [-76.35, 38.75], pennsylvania: [-77.5, 40.9] };
/* Baltimore's years (SS.HIST.L04.01, SS.JHIST.L04.01: the pack's own years); the order lists below are built from them, oldest first. */
var GM_YEARS = { 1492: ['Columbus sails west', 'Jews forced out of Spain'], 1519: ['Magellan\'s trip begins'], 1620: ['the Pilgrims land', 'sail on the Mayflower'],
  1621: ['the harvest feast'], 1634: ['Maryland is started'], 1654: ['23 Jews arrive in New Amsterdam'], 1763: ['the Touro Synagogue opens'],
  1814: ['Fort McHenry is attacked'], 1827: ['the B&O Railroad begins'], 1840: ['Rabbi Avraham Rice arrives'], 1845: ['the Lloyd Street Synagogue is built'],
  1863: ['Thanksgiving becomes a national holiday'], 1933: ['Ner Israel begins'],
  1765: ['the Stamp Act'], 1773: ['the Boston Tea Party'], 1775: ['fighting begins'], 1776: ['the Declaration of Independence', 'Francis Salvador is killed'],
  1783: ['the war ends'], 1803: ['the Louisiana Purchase'], 1815: ['a home for orphans'], 1838: ['the Hebrew Sunday School'], 1855: ['a Jewish foster home'],
  1861: ['the Civil War begins'], 1865: ['the 13th Amendment ends slavery'], 70: ['the second Beis Hamikdash is destroyed'],
  1040: ['Rashi is born'], 1096: ['the First Crusade'], 1138: ['the Rambam is born'], 1290: ['Jews forced out of England'], 1306: ['Jews forced out of France'],
  1497: ['Jews forced out of Portugal'], 1698: ['the Baal Shem Tov is born'], 1720: ['the Vilna Gaon is born'], 1880: ['the great wave of immigrants begins'],
  1914: ['World War I begins'], 1917: ['the first Bais Yaakov opens', 'America joins World War I', 'the Balfour Declaration'], 1918: ['World War I ends'], 1924: ['the great wave of immigrants ends'],
  1939: ['Germany invades Poland'], 1941: ['Pearl Harbor is attacked'], 1944: ['D-Day'], 1945: ['World War II ends'], 1947: ['the UN votes to divide the land'],
  1948: ['the State of Israel is declared'], 1967: ['the Six-Day War'], 1973: ['the Yom Kippur War'], 1979: ['peace with Egypt'],
  1987: ['the rally for Soviet Jews'], 1989: ['the Berlin Wall falls'], 1991: ['the Soviet Union ends'] };
/* Travellers (deliver items): each one's place and year, the pack's own pairing. A deliver item lights exactly one target that fits him. */
var GM_DEEDS = { 'Francis Scott Key': ['fortmchenry', '1814'], 'the first B&O train': ['bostation', '1827'], 'Rabbi Avraham Rice': ['baltimore', '1840'],
  'the builders of the Lloyd Street Synagogue': ['lloydst', '1845'], 'the first Ner Israel bochurim': ['nerisrael', '1933'],
  'Christopher Columbus': ['spain', '1492'], 'Ferdinand Magellan': ['1519'], 'the Jews of Spain': ['1492', 'ottoman'],
  'the 23 Jews from Recife': ['newyork', '1654'], 'Asser Levy': ['newyork'],
  'the Pilgrims': ['plymouth', '1620'], 'Squanto': ['plymouth'], 'Abraham Lincoln': ['1863', '1861', '1865', 'union'],
  'the colonists of Boston': ['boston', '1773'], 'Thomas Jefferson': ['1776', 'philadelphia'], 'George Washington': ['1775', '1783'],
  'the signers of the Declaration': ['philadelphia', '1776'], 'Haym Salomon': ['poland', 'newyork', 'philadelphia'],
  'Francis Salvador': ['southcarolina', '1776'], 'Rebecca Gratz': ['philadelphia', '1815', '1838', '1855'], 'Lewis and Clark': ['louisiana', 'pacific'],
  'the Pharaohs': ['pyramids', 'egypt', 'nile'], 'the farmers of Mitzrayim': ['nile', 'egypt', 'af'], 'the Rosetta Stone': ['egypt'],
  'today\'s visitors to Egypt': ['pyramids'], 'Nevuchadnetzar': ['bavel', 'iraq'], 'Koresh': ['persia', 'iran'], 'the Jews who returned': ['eretz'],
  'the exiles of the first Churban': ['bavel'], 'Mordechai and Esther': ['persia'], 'Alexander the Great': ['greece'], 'the Chashmonaim': ['yerushalayim'],
  'Antiochus': ['greece'], 'the citizens of Athens': ['athens'], 'the first Olympic runners': ['greece'], 'Titus': ['rome', 'yerushalayim', '70'],
  'the Arch of Titus': ['rome'], 'Jews who daven at the Kosel': ['yerushalayim', 'kosel'], 'Rabban Yochanan ben Zakkai': ['yavneh'],
  'Rabbi Yehuda HaNasi': ['eretz'], 'the Amoraim': ['bavel', 'sura', 'pumbedisa'],
  'Rashi': ['france', '1040'], 'the Rambam': ['spain', 'egypt', '1138'], 'the Geonim': ['bavel'], 'the Crusaders': ['eretz'], 'the lords': ['castle'],
  'Doña Gracia Nasi': ['ottoman'], 'the Vilna Gaon': ['vilna', 'lithuania', '1720'], 'the Baal Shem Tov': ['poland', '1698'], 'Sarah Schenirer': ['krakow', '1917'],
  'the immigrants of the great wave': ['ellisisland', 'newyork', 'lowereastside', '1880'], 'the British army': ['eretz'],
  'David Ben-Gurion': ['eretz', '1948'], 'Natan Sharansky': ['sovietunion', 'eretz'], 'the marchers of 1987': ['washingtondc', '1987'] };
/* The coast scene (SS.GEO.L03.02): exactly one of each landform and water. */
var GM_LANDFORMS = ['mountain', 'valley', 'island', 'peninsula', 'river', 'lake', 'bay', 'ocean'];
var GM_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Shabbos'];
var GM_MONTHS = ['Tishrei', 'Cheshvan', 'Kislev', 'Teves', 'Shevat', 'Adar', 'Nissan', 'Iyar', 'Sivan', 'Tammuz', 'Av', 'Elul'];

var GM_BANK = (function () {
  var D4 = 'N|E|S|W', D8 = 'N|NE|E|SE|S|SW|W|NW', B = {};
  function it(op, prompt, right, targets, extra) { return [op, prompt, right, targets, extra || '']; }
  function dirOf(a, b) {   /* the one compass way from spot a to spot b on the valley, or '' when it is not straight N, E, S or W */
    var dx = GM_VALLEY[b][0] - GM_VALLEY[a][0], dy = GM_VALLEY[b][1] - GM_VALLEY[a][1];
    return dx === 0 && dy > 0 ? 'N' : dx === 0 && dy < 0 ? 'S' : dy === 0 && dx > 0 ? 'E' : dy === 0 && dx < 0 ? 'W' : '';
  }
  var NAME = { N: 'north', E: 'east', S: 'south', W: 'west' };
  function slots(list, prompt) {   /* one item per card: hang it in its gap, the others already hung */
    var L = GM_LISTS[list], gaps = L.map(function (x, i) { return String(i); }).join('|');
    return L.map(function (card, i) { return it('slot', prompt + ' Hang: ' + card + '.', String(i), gaps, list + ':' + card); })
      .filter(function (x) { return prompt.toLowerCase().indexOf(x[4].split(':')[1].toLowerCase()) < 0; });   /* never a card the prompt itself names (it would give its own answer) */
  }

  /* A1 Four ways (SS.GEO.L02.01): north is up, south down, east right, west left; the sun rises in the east and sets in the west. */
  B.A1 = [
    it('head', 'Fly north.', 'N', D4), it('head', 'Fly south.', 'S', D4), it('head', 'Fly east.', 'E', D4), it('head', 'Fly west.', 'W', D4),
    it('head', 'Fly to the top of the map. Which way is that?', 'N', D4), it('head', 'Fly to the bottom of the map. Which way is that?', 'S', D4),
    it('head', 'Fly to the right side of the map. Which way is that?', 'E', D4), it('head', 'Fly to the left side of the map. Which way is that?', 'W', D4),
    it('head', 'It is morning. Fly toward the rising sun.', 'E', D4), it('head', 'It is evening. Fly toward the setting sun.', 'W', D4),
    it('head', 'A road sign points right on the map. Fly that way.', 'E', D4), it('head', 'A road sign points left on the map. Fly that way.', 'W', D4),
    it('head', 'A road sign points up the map. Fly that way.', 'N', D4), it('head', 'A road sign points down the map. Fly that way.', 'S', D4)
  ];
  ['shul', 'house', 'store', 'park'].forEach(function (s) {
    var d = dirOf('school', s);
    B.A1.push(it('rel', 'Fly ' + NAME[d] + ' from the school. Land on what you find.', s, 'shul|house|store|park'));
    B.A1.push(it('head', 'You are at the school. Which way is the ' + s + '?', d, D4));
  });

  [['store', 'shul'], ['shul', 'store'], ['park', 'house'], ['house', 'park']].forEach(function (q) {   /* harder: from one place to another, not from the school */
    B.A1.push(it('head', 'You are at the ' + q[0] + '. Which way is the ' + q[1] + '?', dirOf(q[0], q[1]), D4));
  });

  /* A2 Go around (SS.GEO.L02.01): the order going around (north, east, south, west) as turns, and the pack's order card. */
  var RING = ['N', 'E', 'S', 'W'];
  B.A2 = [];
  RING.forEach(function (f, i) {
    B.A2.push(it('head', 'You face ' + NAME[f] + '. Turn right. Which way now?', RING[(i + 1) % 4], D4));
    B.A2.push(it('head', 'You face ' + NAME[f] + '. Turn left. Which way now?', RING[(i + 3) % 4], D4));
    B.A2.push(it('head', 'You face ' + NAME[f] + '. Turn all the way around. Which way now?', RING[(i + 2) % 4], D4));
    B.A2.push(it('head', 'You face ' + NAME[f] + '. Turn left, then left again. Which way now?', RING[(i + 2) % 4], D4));
  });
  B.A2 = B.A2.concat(slots('around', 'Go around the compass, north first.'));

  /* A3 Read the key (SS.GEO.L02.02): the key tells what each colour and sign means. */
  var K = 'park|road|lake|hospital';
  B.A3 = [
    it('key', 'Use the key. Land on the lake.', 'lake', K), it('key', 'Use the key. Land on the park.', 'park', K),
    it('key', 'Use the key. Land on the road.', 'road', K), it('key', 'Use the key. Land on the hospital.', 'hospital', K),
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
    it('wheel', 'Count the days of the week to the seventh day. Land on it.', 'Shabbos', W),
    it('wheel', 'Today is Sunday. Your birthday is in 7 days. Land on its day.', 'Sunday', W),
    it('wheel', 'The Jewish day starts at night. Land on the day when Shabbos starts at sunset.', 'Friday', W)
  ];   /* a HIST rung: no word cards (design section 1); the week's facts are landings on the wheel */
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
    it('place', 'England or Antarctica: land on the one with a big Jewish community.', 'england', 'england|an'),
    it('place', 'Eretz Yisroel or Antarctica: land on the one where many Jews live.', 'eretz', 'eretz|an'),
    it('place', 'New York is a Jewish community. Land on its continent.', 'na', 'na|eu|as')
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

  /* D1 The five regions (SS.GEO.L05.01): each region by what it is like, and states in their regions. Two word cards (how many states, regions). */
  var R5 = 'northeast|southeast|midwest|southwest|west';
  B.D1 = [
    it('place', 'Land on the region with deserts and cactus.', 'southwest', R5),
    it('place', 'Land on the region with the Rocky Mountains.', 'west', R5),
    it('place', 'Florida has warm weather and beaches. Land on its region.', 'southeast', R5),
    it('place', 'Land on the region with big farms and the Great Lakes.', 'midwest', R5),
    it('place', 'New York City is in which region? Land on it.', 'northeast', R5),
    it('place', 'Arizona has deserts. Land on its region.', 'southwest', R5),
    it('place', 'Land on the region with the Pacific coast and Alaska.', 'west', R5),
    it('place', 'Your cousin in Chicago has big farms and a Great Lake. Land on his region.', 'midwest', R5),
    it('place', 'Land on the dry region, with little rain.', 'southwest', R5),
    it('place', 'Land on the region with palm trees and beaches.', 'southeast', R5),
    it('place', 'Land on the state made of islands in the Pacific Ocean.', 'hawaii', 'hawaii|texas|illinois'),
    it('place', 'Land on the ocean on America\'s east coast.', 'atlantic', 'atlantic|pacific'),
    it('place', 'Land on the ocean on America\'s west coast.', 'pacific', 'pacific|atlantic'),
    it('place', 'Land on Arizona, a desert state.', 'arizona', 'arizona|florida|hawaii'),
    it('place', 'Land on Illinois, a farm state with a Great Lake.', 'illinois', 'illinois|arizona|florida'),
    it('place', 'Land on Florida, a warm state with beaches.', 'florida', 'florida|illinois|arizona'),
    it('word', 'How many states are in the United States?', '50', '50|13|100'),
    it('word', 'How many regions do we use for the United States?', '5', '5|50|2')
  ];
  /* D2 The grid lines (SS.GEO.L05.02): latitude lines run east to west and tell how far north or south; longitude lines run north to south and tell
     how far east or west; 0° latitude is the equator, 0° longitude the Prime Meridian (through England). Line ids: lat<degrees>, lon<degrees>. */
  var LL = 'lat40|lon80';
  B.D2 = [
    it('grid', 'Land on a line of latitude.', 'lat40', LL), it('grid', 'Land on a line of longitude.', 'lon80', LL),
    it('grid', 'Land on the line that goes east to west.', 'lat40', LL), it('grid', 'Land on the line that goes north to south.', 'lon80', LL),
    it('grid', 'Land on the line that tells how far north or south.', 'lat40', LL),
    it('grid', 'Land on the line that tells how far east or west.', 'lon80', LL),
    it('grid', 'Land on 0° latitude.', 'lat0', 'lat0|lon0'), it('grid', 'Land on 0° longitude.', 'lon0', 'lon0|lat0'),
    it('grid', 'Land on the equator.', 'lat0', 'lat0|lon0|lat60'), it('grid', 'Land on the Prime Meridian.', 'lon0', 'lon0|lat0|lon80'),
    it('grid', 'Land on the line that runs through England.', 'lon0', 'lon0|lat0'),
    it('grid', 'A ship\'s captain says, "We are at 0° latitude." Land on that line.', 'lat0', 'lat0|lon0|lat60'),
    it('grid', 'Land where it is usually hot all year.', 'lat0', 'lat0|lat60'),
    it('compare', 'The North Pole is at 90° north. Land on the line closer to it.', 'lat60', 'lat60|lat20'),
    it('compare', 'Land on the line closer to the equator.', 'lat10', 'lat10|lat70'),
    it('compare', 'Land on the line closer to the North Pole.', 'lat50', 'lat50|lat30'),
    it('word', 'Can two lines find one exact place?', 'yes', 'yes|no')
  ];
  /* D3 Land on the crossing (SS.GEO.L05.02): a latitude and a longitude meet at one place. Every crossing lights 3 others that share a line with it. */
  var LATS = [30, 40, 50], LONS = [70, 80, 100, 120];
  function X(a, b) { return a + 'N' + b + 'W'; }
  B.D3 = [];
  LATS.forEach(function (a, i) {
    LONS.forEach(function (b, j) {
      var a2 = LATS[(i + 1) % 3], b2 = LONS[(j + 1) % 4];
      B.D3.push(it('grid', 'Land at ' + a + '° N, ' + b + '° W.', X(a, b), [X(a, b), X(a, b2), X(a2, b), X(a2, b2)].join('|')));
    });
  });
  B.D3 = B.D3.concat([
    it('compare', 'Baltimore is about 39° north. Yerushalayim is about 32° north. Land on the one farther north.', 'baltimore', 'baltimore|yerushalayim'),
    it('compare', 'Land on the city farther north: London or Baltimore.', 'london', 'london|baltimore'),
    it('compare', 'Land on the city closer to the equator: Recife or New York.', 'recife', 'recife|newyork'),
    it('compare', 'Land on the town farther north: Plymouth or Jamestown.', 'plymouth', 'plymouth|jamestown'),
    it('compare', 'Land on the city closer to the equator: Yerushalayim or London.', 'yerushalayim', 'yerushalayim|london'),
    it('compare', 'Land on the city farther south: Melbourne or London.', 'melbourne', 'melbourne|london')
  ]);
  /* D4 The sea routes (SS.HIST.L05.01, evidence only) */
  B.D4 = slots('explore', 'The explorers, oldest first.').concat([
    it('year', 'Land on the year Columbus sailed.', '1492', '1492|1776|1620'),
    it('year', 'Land on the year Spain forced the Jews to leave.', '1492', '1492|1654|1814'),
    it('year', 'Land on the year that came first.', '1492', '1492|1620'),
    it('year', 'Land on the later year.', '1519', '1519|1492'),
    it('deliver', 'Fly Christopher Columbus to the year he sailed west.', '1492', '1492|1519|1620', 'Christopher Columbus'),
    it('deliver', 'Fly Christopher Columbus to the land he sailed from.', 'spain', 'spain|england|eretz', 'Christopher Columbus'),
    it('deliver', 'Fly Ferdinand Magellan to the year his trip began.', '1519', '1492|1519|1620', 'Ferdinand Magellan'),
    it('deliver', 'Fly the Jews of Spain to the year they had to leave.', '1492', '1492|1654|1763', 'the Jews of Spain'),
    it('head', 'Columbus sails from Spain toward Asia. Which way does he go?', 'W', D4),
    it('place', 'Land on where Columbus thought he was going.', 'as', 'as|an|au'),
    it('place', 'Land on the ocean Columbus sailed across.', 'atlantic', 'atlantic|pacific|indian'),
    it('place', 'Land on the country the Jews had to leave in 1492.', 'spain', 'spain|america|eretz'),
    it('place', 'Some Jews who left Spain went to the Ottoman Empire. Land on that land today.', 'turkey', 'turkey|canada|japan')
  ]);
  /* D5 The colonies (SS.HIST.L05.02, evidence only) */
  B.D5 = [
    it('year', 'Land on the year Maryland was started.', '1634', '1634|1776|1492'),
    it('year', 'Land on the year that came first.', '1492', '1492|1634'),
    it('year', 'Land on the later year.', '1776', '1776|1634'),
    it('place', 'Land on the first English colony town that lasted.', 'jamestown', 'jamestown|baltimore|newyork'),
    it('place', 'Land on Jamestown, in Virginia.', 'jamestown', 'jamestown|plymouth|baltimore'),
    it('place', 'Land on the country that ruled the 13 colonies.', 'england', 'england|spain|canada'),
    it('place', 'Land on the country Lord Baltimore came from.', 'england', 'england|spain|eretz'),
    it('place', 'Land on the ocean the 13 colonies were along.', 'atlantic', 'atlantic|pacific|indian'),
    it('place', 'Land on the coast where the 13 colonies were.', 'eastcoast', 'eastcoast|westcoast'),
    it('place', 'Land on the northern colonies, called New England.', 'newengland', 'newengland|southcolonies'),
    it('place', 'Maryland was one of the Southern colonies. Land on that group.', 'southcolonies', 'southcolonies|newengland'),
    it('place', 'Land on the colony started by Lord Baltimore\'s family.', 'maryland', 'maryland|pennsylvania|virginia'),
    it('place', 'Land on the city named after Lord Baltimore.', 'baltimore', 'baltimore|annapolis|jamestown'),
    it('place', 'Land on the state that was the colony of Maryland.', 'maryland', 'maryland|florida|texas'),
    it('place', 'The 13 colonies became the first 13 states. Land on the country they became.', 'america', 'america|england|spain'),
    it('place', 'Land on Virginia, the colony where Jamestown was.', 'virginia', 'virginia|maryland|pennsylvania')
  ];
  /* D6 Recife to New Amsterdam (SS.JHIST.L05.01, evidence only) */
  B.D6 = slots('jamerica', 'The first Jews in America, oldest first.').concat([
    it('year', 'Land on the year the 23 Jews reached New Amsterdam.', '1654', '1654|1492|1845'),
    it('year', 'Land on the year the Touro Synagogue opened.', '1763', '1763|1654|1845'),
    it('year', 'Land on the year that came first.', '1654', '1654|1763'),
    it('year', 'Land on the later year.', '1763', '1763|1492'),
    it('place', 'Land on where the 23 Jews came from.', 'recife', 'recife|london|yerushalayim'),
    it('place', 'Recife is in Brazil. Land on its continent.', 'sa', 'sa|eu|af'),
    it('place', 'Land on New Amsterdam, called New York today.', 'newyork', 'newyork|baltimore|boston'),
    it('place', 'Land on the city with the oldest shul building in America.', 'newport', 'newport|baltimore|recife'),
    it('place', 'Land on the ocean the 23 Jews sailed across.', 'atlantic', 'atlantic|pacific|indian'),
    it('place', 'Land on the country the Jews had to leave in 1492.', 'spain', 'spain|brazil|america'),
    it('deliver', 'Fly the 23 Jews from Recife to the city they reached in 1654.', 'newyork', 'newyork|newport|baltimore', 'the 23 Jews from Recife'),
    it('deliver', 'Fly the 23 Jews from Recife to their year.', '1654', '1492|1654|1763', 'the 23 Jews from Recife'),
    it('deliver', 'Fly Asser Levy to the city where he stood guard.', 'newyork', 'newyork|newport|recife', 'Asser Levy')
  ]);
  /* D7 Plymouth (SS.HIST.L05.03, evidence only) */
  B.D7 = slots('pilgrims', 'The Pilgrims\' story, in order.').concat([
    it('year', 'Land on the year the Pilgrims landed.', '1620', '1620|1492|1776'),
    it('year', 'Land on the year of the harvest feast.', '1621', '1621|1620|1863'),
    it('year', 'Land on the year that came first.', '1620', '1620|1863'),
    it('year', 'Land on the later year.', '1863', '1863|1621'),
    it('place', 'Land on where the Pilgrims landed.', 'plymouth', 'plymouth|baltimore|recife'),
    it('place', 'Plymouth is in Massachusetts. Land on Massachusetts.', 'massachusetts', 'massachusetts|maryland|florida'),
    it('place', 'Land on the ocean the Mayflower crossed.', 'atlantic', 'atlantic|pacific|indian'),
    it('place', 'Land on the country the Pilgrims sailed from.', 'england', 'england|spain|eretz'),
    it('deliver', 'Fly Squanto to the place where he taught the Pilgrims corn.', 'plymouth', 'plymouth|jamestown|newyork', 'Squanto'),
    it('deliver', 'Fly the Pilgrims to the year they sailed on the Mayflower.', '1620', '1492|1620|1776', 'the Pilgrims'),
    it('deliver', 'Fly the Pilgrims to where they landed.', 'plymouth', 'plymouth|recife|baltimore', 'the Pilgrims'),
    it('deliver', 'Fly Abraham Lincoln to the year he made Thanksgiving a national holiday.', '1863', '1863|1621|1776', 'Abraham Lincoln')
  ]);
  /* E1 The road to 1776 (SS.HIST.L06.01, evidence only) */
  B.E1 = slots('revolution', 'The road to revolution, oldest first.').concat([
    it('year', 'Land on the year of the Stamp Act.', '1765', '1765|1773|1776'),
    it('year', 'Land on the year of the Boston Tea Party.', '1773', '1773|1765|1775'),
    it('year', 'Land on the year fighting with Britain began.', '1775', '1775|1773|1765'),
    it('year', 'Land on the year of the Declaration of Independence.', '1776', '1776|1775|1620'),
    it('year', 'Land on the year that came first.', '1765', '1765|1773'), it('year', 'Land on the later year.', '1775', '1775|1773'),
    it('year', 'Land on the year that came first.', '1773', '1773|1776'), it('year', 'Land on the later year.', '1776', '1776|1765'),
    it('place', 'Land on the city where colonists threw tea into the harbor.', 'boston', 'boston|baltimore|newyork'),
    it('place', 'Land on the country whose king ruled the 13 colonies.', 'england', 'england|spain|france'),
    it('place', 'Land on the ocean the British ships crossed to the colonies.', 'atlantic', 'atlantic|pacific|indian'),
    it('deliver', 'Fly the colonists of Boston to the year of their Tea Party.', '1773', '1765|1773|1776', 'the colonists of Boston'),
    it('deliver', 'Fly the colonists of Boston to the city of their Tea Party.', 'boston', 'boston|newyork|baltimore', 'the colonists of Boston')
  ]);
  /* E2 July 4, 1776 (SS.HIST.L06.02, evidence only) */
  B.E2 = [
    it('year', 'Land on the year the Declaration was signed.', '1776', '1776|1492|1863'),
    it('year', 'Land on the year the colonies said they were free.', '1776', '1776|1773|1765'),
    it('year', 'Land on the year the war with Britain ended.', '1783', '1783|1776|1765'),
    it('year', 'Land on the year fighting with Britain began.', '1775', '1775|1783|1776'),
    it('year', 'Land on the year that came first.', '1776', '1776|1783'), it('year', 'Land on the later year.', '1783', '1783|1775'),
    it('deliver', 'Fly Thomas Jefferson to the year he wrote the Declaration.', '1776', '1776|1783|1620', 'Thomas Jefferson'),
    it('deliver', 'Fly Thomas Jefferson to the city where the Declaration was signed.', 'philadelphia', 'philadelphia|boston|baltimore', 'Thomas Jefferson'),
    it('deliver', 'Fly George Washington to the year the war he led ended.', '1783', '1783|1765|1620', 'George Washington'),
    it('deliver', 'Fly George Washington to the year he took command of the army.', '1775', '1775|1765|1620', 'George Washington'),
    it('deliver', 'Fly the signers of the Declaration to their city.', 'philadelphia', 'philadelphia|boston|plymouth', 'the signers of the Declaration'),
    it('deliver', 'Fly the signers of the Declaration to their year.', '1776', '1776|1773|1783', 'the signers of the Declaration'),
    it('place', 'Land on the city where the Declaration was signed.', 'philadelphia', 'philadelphia|boston|newyork'),
    it('place', 'Land on the country the colonies broke away from.', 'england', 'england|spain|france'),
    it('place', 'Land on the country that was born on July 4, 1776.', 'america', 'america|england|spain'),
    it('place', 'Land on the ocean between the new country and England.', 'atlantic', 'atlantic|pacific|indian')
  ];
  /* E3 Patriots (SS.JHIST.L06.01, evidence only) */
  B.E3 = [
    it('deliver', 'Fly Haym Salomon to the land he came from.', 'poland', 'poland|spain|brazil', 'Haym Salomon'),
    it('deliver', 'Fly Haym Salomon to the city where the British arrested him.', 'newyork', 'newyork|boston|plymouth', 'Haym Salomon'),
    it('deliver', 'Fly Haym Salomon to the city where he raised money for the army.', 'philadelphia', 'philadelphia|boston|baltimore', 'Haym Salomon'),
    it('deliver', 'Fly Francis Salvador to his colony.', 'southcarolina', 'southcarolina|maryland|massachusetts', 'Francis Salvador'),
    it('deliver', 'Fly Francis Salvador to the year he was killed.', '1776', '1776|1654|1845', 'Francis Salvador'),
    it('deliver', 'Fly Asser Levy to his city.', 'newyork', 'newyork|southcarolina|boston', 'Asser Levy'),
    it('deliver', 'Fly the 23 Jews from Recife to the year they reached New Amsterdam.', '1654', '1654|1776|1845', 'the 23 Jews from Recife'),
    it('place', 'Land on the country Haym Salomon came from.', 'poland', 'poland|spain|brazil'),
    it('place', 'Haym Salomon came from Poland. Land on its continent.', 'eu', 'eu|as|sa'),
    it('place', 'Land on the colony where Francis Salvador lived.', 'southcarolina', 'southcarolina|maryland|newyork'),
    it('place', 'Land on the city where Haym Salomon was arrested as a spy.', 'newyork', 'newyork|philadelphia|boston'),
    it('place', 'Land on the city where Haym Salomon raised money for the army.', 'philadelphia', 'philadelphia|newport|boston'),
    it('place', 'Land on the ocean Haym Salomon crossed to reach America.', 'atlantic', 'atlantic|pacific|indian'),
    it('place', 'Land on the country whose army Haym Salomon helped pay for.', 'america', 'america|england|poland'),
    it('year', 'Land on the year Francis Salvador was killed.', '1776', '1776|1654|1845'),
    it('year', 'Land on the year the 23 Jews reached New Amsterdam.', '1654', '1654|1776')
  ];
  /* E4 Jewish Philadelphia (SS.JHIST.L06.02, evidence only) */
  B.E4 = slots('gratz', 'Rebecca Gratz\'s work, oldest first.').concat([
    it('year', 'Land on the year the Hebrew Sunday School started.', '1838', '1838|1776|1654'),
    it('year', 'Land on the year of the home for orphans.', '1815', '1815|1838|1855'),
    it('year', 'Land on the year of the Jewish foster home.', '1855', '1855|1815|1838'),
    it('year', 'Land on the year that came first.', '1815', '1815|1838'), it('year', 'Land on the year that came first.', '1838', '1838|1855'),
    it('year', 'Land on the later year.', '1855', '1855|1815'), it('year', 'Land on the later year.', '1838', '1838|1776'),
    it('deliver', 'Fly Rebecca Gratz to her city.', 'philadelphia', 'philadelphia|baltimore|newport', 'Rebecca Gratz'),
    it('deliver', 'Fly Rebecca Gratz to the year she started the Hebrew Sunday School.', '1838', '1838|1776|1654', 'Rebecca Gratz'),
    it('deliver', 'Fly Rebecca Gratz to the year she opened a home for orphans.', '1815', '1815|1776|1654', 'Rebecca Gratz'),
    it('place', 'Land on the city where Rebecca Gratz lived.', 'philadelphia', 'philadelphia|baltimore|newport'),
    it('place', 'Philadelphia is in Pennsylvania. Land on Pennsylvania.', 'pennsylvania', 'pennsylvania|maryland|virginia'),
    it('place', 'Land on the city of the first Jewish Sunday school in America.', 'philadelphia', 'philadelphia|newyork|newport')
  ]);
  /* E5 A growing nation (SS.HIST.L06.03, evidence only) */
  B.E5 = slots('nation', 'A growing nation, oldest first.').concat([
    it('year', 'Land on the year of the Louisiana Purchase.', '1803', '1803|1776|1865'),
    it('year', 'Land on the year the Civil War began.', '1861', '1861|1776|1803'),
    it('year', 'Land on the year slavery ended in all of the United States.', '1865', '1865|1776|1803'),
    it('year', 'Land on the year that came first.', '1803', '1803|1865'), it('year', 'Land on the later year.', '1865', '1865|1861'),
    it('year', 'Land on the year that came first.', '1776', '1776|1803'),
    it('place', 'Land on the country America bought the Louisiana Territory from.', 'france', 'france|england|spain'),
    it('place', 'Land on the Louisiana Territory.', 'louisiana', 'louisiana|newengland|eastcoast'),
    it('place', 'Lewis and Clark explored all the way to an ocean. Land on it.', 'pacific', 'pacific|atlantic|indian'),
    it('place', 'Land on the side that won the Civil War.', 'union', 'union|confederacy'),
    it('place', 'The Confederacy was which side? Land on it.', 'confederacy', 'confederacy|union'),
    it('deliver', 'Fly Abraham Lincoln to the side he led in the Civil War.', 'union', 'union|confederacy', 'Abraham Lincoln'),
    it('deliver', 'Fly Abraham Lincoln to the year the Civil War began.', '1861', '1861|1776|1803', 'Abraham Lincoln'),
    it('deliver', 'Fly Lewis and Clark to the land they explored.', 'louisiana', 'louisiana|newengland|eastcoast', 'Lewis and Clark'),
    it('deliver', 'Fly Lewis and Clark to the ocean they reached.', 'pacific', 'pacific|atlantic|indian', 'Lewis and Clark')
  ]);
  /* F1 The neighbors (SS.GEO.L07.01): 8 ways from Eretz Yisroel (GM_ME), the three continents. One word card (how many continents meet). */
  B.F1 = [
    it('head', 'Fly from Eretz Yisroel to Lebanon. Which way?', 'N', D8), it('head', 'Fly from Eretz Yisroel to Jordan. Which way?', 'E', D8),
    it('head', 'Fly from Eretz Yisroel to Mitzrayim. Which way?', 'SW', D8), it('head', 'Fly from Eretz Yisroel to Syria. Which way?', 'NE', D8),
    it('head', 'Fly from Eretz Yisroel to the Mediterranean Sea. Which way?', 'W', D8), it('head', 'Fly from Eretz Yisroel to the Red Sea. Which way?', 'S', D8),
    it('place', 'Land on the country north of Eretz Yisroel.', 'lebanon', 'lebanon|egypt|jordan'),
    it('place', 'Land on the country east of Eretz Yisroel.', 'jordan', 'jordan|lebanon|egypt'),
    it('place', 'Land on the country southwest of Eretz Yisroel.', 'egypt', 'egypt|syria|lebanon'),
    it('place', 'Land on the country northeast of Eretz Yisroel.', 'syria', 'syria|egypt|jordan'),
    it('place', 'Land on the sea west of Eretz Yisroel.', 'med', 'med|deadsea|redsea'),
    it('place', 'Land on the land where Asia, Africa and Europe meet.', 'eretz', 'eretz|america|au'),
    it('place', 'Land on Asia.', 'as', 'as|af|eu'), it('place', 'Land on Africa.', 'af', 'af|as|eu'), it('place', 'Land on Europe.', 'eu', 'eu|af|as'),
    it('compare', 'Land on the one farther north: Yerushalayim or Recife.', 'yerushalayim', 'yerushalayim|recife'),
    it('compare', 'Land on the city closer to the equator: Cairo or London.', 'cairo', 'cairo|london'),
    it('word', 'How many continents meet at Eretz Yisroel?', '3', '3|7|1')
  ];
  /* F2 The waters of Eretz Yisroel (SS.GEO.L07.01) */
  B.F2 = [
    it('place', 'Land on the lowest place on land on earth.', 'deadsea', 'deadsea|kinneret|hermon'),
    it('place', 'Land on the sea so salty that people float in it.', 'deadsea', 'deadsea|kinneret|jordanriver'),
    it('place', 'Land on the freshwater lake.', 'kinneret', 'kinneret|deadsea|med'),
    it('place', 'Land on the river that flows from the Kinneret to the Dead Sea.', 'jordanriver', 'jordanriver|deadsea|kinneret'),
    it('place', 'Land on the sea where the Jordan River ends.', 'deadsea', 'deadsea|med|redsea'),
    it('place', 'Land on the tall mountain in the north.', 'hermon', 'hermon|deadsea|kinneret'),
    it('place', 'Land on the Dead Sea.', 'deadsea', 'deadsea|kinneret|redsea'), it('place', 'Land on the Kinneret.', 'kinneret', 'kinneret|deadsea|med'),
    it('place', 'Land on the Mediterranean Sea.', 'med', 'med|redsea|deadsea'), it('place', 'Land on the Red Sea.', 'redsea', 'redsea|med|kinneret'),
    it('place', 'Land on the Jordan River.', 'jordanriver', 'jordanriver|kinneret|deadsea'),
    it('head', 'Fly from the Kinneret to the Dead Sea. Which way?', 'S', D8), it('head', 'Fly from the Dead Sea to the Kinneret. Which way?', 'N', D8),
    it('head', 'Fly from the Dead Sea to the Mediterranean Sea. Which way?', 'W', D8), it('head', 'Fly from Mount Hermon to the Kinneret. Which way?', 'S', D8),
    it('head', 'Follow the Jordan River from the Kinneret to the Dead Sea. Which way does it flow?', 'S', D8),
    it('compare', 'Land on the one farther north: Mount Hermon or the Red Sea.', 'hermon', 'hermon|redsea')
  ];
  /* F3 Along the Nile (SS.HIST.L07.01, evidence only) */
  B.F3 = [
    it('place', 'Land on the river Mitzrayim grew along.', 'nile', 'nile|jordanriver'),
    it('place', 'Mitzrayim\'s farmers needed the river\'s flood. Land on that river.', 'nile', 'nile|jordanriver|kinneret'),
    it('place', 'Land on where most people in ancient Mitzrayim lived.', 'nile', 'nile|pyramids'),
    it('place', 'Land on the continent Mitzrayim is on.', 'af', 'af|eu|sa'),
    it('place', 'Land on Mitzrayim, called Egypt today.', 'egypt', 'egypt|lebanon|jordan'),
    it('place', 'Land on the tombs built for the Pharaohs.', 'pyramids', 'pyramids|kinneret|hermon'),
    it('place', 'Land on the sea north of Mitzrayim.', 'med', 'med|redsea|deadsea'),
    it('place', 'Land on the land northeast of Mitzrayim.', 'eretz', 'eretz|med|redsea'),
    it('place', 'Land on the sea southeast of Mitzrayim.', 'redsea', 'redsea|med|deadsea'),
    it('place', 'Land on the Nile.', 'nile', 'nile|jordanriver|redsea'),
    it('deliver', 'Fly the Pharaohs to their tombs.', 'pyramids', 'pyramids|hermon|kinneret', 'the Pharaohs'),
    it('deliver', 'Fly the Pharaohs to the land they ruled.', 'egypt', 'egypt|lebanon|syria', 'the Pharaohs'),
    it('deliver', 'Fly the farmers of Mitzrayim to the river that gave them rich mud.', 'nile', 'nile|jordanriver|deadsea', 'the farmers of Mitzrayim'),
    it('deliver', 'Fly the farmers of Mitzrayim to their continent.', 'af', 'af|eu|as', 'the farmers of Mitzrayim'),
    it('deliver', 'Fly the Rosetta Stone to the land whose writing it helped us read.', 'egypt', 'egypt|lebanon|jordan', 'the Rosetta Stone'),
    it('deliver', 'Fly today\'s visitors to Egypt to what they come to see.', 'pyramids', 'pyramids|hermon|deadsea', 'today\'s visitors to Egypt')
  ];
  /* F4 The empires in order (SS.HIST.L07.02, evidence only) */
  B.F4 = slots('exile', 'Bavel and Persia, in order.').concat([
    it('place', 'Land on the country where Bavel was.', 'iraq', 'iraq|iran|egypt'),
    it('place', 'Land on the country that was Persia.', 'iran', 'iran|iraq|egypt'),
    it('place', 'Land on the two rivers Bavel was between.', 'twinrivers', 'twinrivers|nile|jordanriver'),
    it('place', 'Land on the empire that came first.', 'bavel', 'bavel|persia'),
    it('place', 'Land on the empire that conquered Bavel.', 'persia', 'persia|egypt'),
    it('place', 'Land on the land the Jews returned to.', 'eretz', 'eretz|bavel|egypt'), it('place', 'Land on Bavel.', 'bavel', 'bavel|persia|egypt'),
    it('head', 'Fly from Eretz Yisroel to Bavel. Which way?', 'E', D8),
    it('deliver', 'Fly Nevuchadnetzar to the empire he ruled.', 'bavel', 'bavel|persia|egypt', 'Nevuchadnetzar'),
    it('deliver', 'Fly Koresh to the empire he ruled.', 'persia', 'persia|bavel|egypt', 'Koresh'),
    it('deliver', 'Fly the Jews who returned to their land.', 'eretz', 'eretz|bavel|persia', 'the Jews who returned'),
    it('deliver', 'Fly the exiles of the first Churban to the land of their exile.', 'bavel', 'bavel|egypt|eretz', 'the exiles of the first Churban'),
    it('deliver', 'Fly Mordechai and Esther to the empire of the Purim story.', 'persia', 'persia|bavel|egypt', 'Mordechai and Esther')
  ]);
  /* F5 Greece (SS.HIST.L07.03, evidence only) */
  B.F5 = slots('empires', 'The empires so far, in order.').concat(slots('chanukah', 'The Chanukah story, in order.')).concat([
    it('deliver', 'Fly Alexander the Great to the empire he built.', 'greece', 'greece|persia|bavel', 'Alexander the Great'),
    it('deliver', 'Fly the Chashmonaim to the city where they rededicated the Beis Hamikdash.', 'yerushalayim', 'yerushalayim|athens|bavel', 'the Chashmonaim'),
    it('deliver', 'Fly Antiochus to the empire whose king he was.', 'greece', 'greece|persia|egypt', 'Antiochus'),
    it('deliver', 'Fly the citizens of Athens to their city.', 'athens', 'athens|bavel|cairo', 'the citizens of Athens'),
    it('deliver', 'Fly the first Olympic runners to their land.', 'greece', 'greece|egypt|persia', 'the first Olympic runners'),
    it('place', 'Land on the empire that came right after Persia.', 'greece', 'greece|bavel'),
    it('place', 'Land on the empire that ruled Eretz Yisroel in the Chanukah story.', 'greece', 'greece|bavel|persia'),
    it('place', 'Land on Athens, the city of democracy.', 'athens', 'athens|yerushalayim|cairo'),
    it('place', 'Land on Greece.', 'greece', 'greece|egypt|iraq'),
    it('place', 'Land on the sea between Greece and Eretz Yisroel.', 'med', 'med|redsea|deadsea')
  ]);
  /* F6 Rome (SS.HIST.L07.04, evidence only) */
  B.F6 = [
    it('year', 'Land on the year the second Beis Hamikdash was destroyed.', '70', '70|1492|1776'),
    it('year', 'Land on the year that came first.', '70', '70|1492'), it('year', 'Land on the later year.', '1776', '1776|70'),
    it('place', 'Land on the Kosel.', 'kosel', 'kosel|pyramids|hermon'),
    it('place', 'Land on the wall that still stands from the Har Habayis.', 'kosel', 'kosel|pyramids'),
    it('place', 'Land on the empire that destroyed the second Beis Hamikdash.', 'rome', 'rome|bavel|persia'),
    it('place', 'Land on the empire that destroyed the first Beis Hamikdash.', 'bavel', 'bavel|rome'),
    it('place', 'Land on the last empire in our order.', 'rome', 'rome|greece|persia'),
    it('place', 'Rome is in Italy. Land on Italy.', 'italy', 'italy|greece|egypt'),
    it('place', 'Land on the continent where Rome was.', 'eu', 'eu|af|as'),
    it('deliver', 'Fly Titus to the empire he fought for.', 'rome', 'rome|greece|bavel', 'Titus'),
    it('deliver', 'Fly Titus to the year of the Churban.', '70', '70|1492|1776', 'Titus'),
    it('deliver', 'Fly the Arch of Titus to its city.', 'rome', 'rome|athens|bavel', 'the Arch of Titus'),
    it('deliver', 'Fly Jews who daven at the Kosel to their city.', 'yerushalayim', 'yerushalayim|athens|cairo', 'Jews who daven at the Kosel'),
    it('deliver', 'Fly Nevuchadnetzar to the empire he ruled.', 'bavel', 'bavel|rome|greece', 'Nevuchadnetzar'),
    it('deliver', 'Fly the Chashmonaim to their city.', 'yerushalayim', 'yerushalayim|rome|athens', 'the Chashmonaim')
  ];
  /* F7 Yavneh to Bavel (SS.JHIST.L07.01, evidence only) */
  B.F7 = slots('mishnah', 'Torah learning after the Churban, in order.').concat([
    it('place', 'Land on where Torah learning continued after the Churban.', 'yavneh', 'yavneh|rome|athens'),
    it('place', 'Land on the land where the Talmud Bavli was completed.', 'bavel', 'bavel|greece|egypt'),
    it('place', 'Land on Sura, a city in Bavel with a great yeshiva.', 'sura', 'sura|athens|plymouth'),
    it('place', 'Land on Pumbedisa, a yeshiva city.', 'pumbedisa', 'pumbedisa|athens|rome'),
    it('place', 'Land on the land of Pumbedisa\'s yeshiva.', 'bavel', 'bavel|rome|greece'),
    it('place', 'Yavneh is in Eretz Yisroel. Land on its continent.', 'as', 'as|eu|af'),
    it('place', 'Sura is in Bavel. Land on its continent.', 'as', 'as|eu|af'),
    it('head', 'Fly from Eretz Yisroel to Bavel. Which way?', 'E', D8),
    it('deliver', 'Fly Rabban Yochanan ben Zakkai to the town he asked for.', 'yavneh', 'yavneh|rome|athens', 'Rabban Yochanan ben Zakkai'),
    it('deliver', 'Fly Rabbi Yehuda HaNasi to the land where he wrote down the Mishnah.', 'eretz', 'eretz|bavel|greece', 'Rabbi Yehuda HaNasi'),
    it('deliver', 'Fly the Amoraim to the land where they learned the Mishnah deeply.', 'bavel', 'bavel|rome|egypt', 'the Amoraim'),
    it('deliver', 'Fly the Amoraim to their yeshiva city.', 'sura', 'sura|athens|plymouth', 'the Amoraim'),
    it('deliver', 'Fly Titus to the empire he came from.', 'rome', 'rome|persia|greece', 'Titus')
  ]);
  /* G1 Geonim and Rishonim (SS.JHIST.L08.01, evidence only) */
  B.G1 = slots('rishonim', 'From the Gemara to the Rishonim, in order.').concat([
    it('year', 'Land on the year Rashi was born.', '1040', '1040|1492|1776'), it('year', 'Land on the year the Rambam was born.', '1138', '1138|1040|1492'),
    it('year', 'Land on the year that came first.', '1040', '1040|1138'), it('year', 'Land on the later year.', '1138', '1138|1040'),
    it('year', 'Land on the later year.', '1492', '1492|1138'),
    it('place', 'Land on the country where Rashi lived.', 'france', 'france|egypt|bavel'),
    it('place', 'Land on the country where the Rambam was born.', 'spain', 'spain|france|egypt'),
    it('place', 'Land on the land where the Rambam was a doctor.', 'egypt', 'egypt|france|spain'),
    it('place', 'Land on the land of the Geonim\'s yeshivos.', 'bavel', 'bavel|france|rome'),
    it('place', 'Land on the land where the Gemara was completed.', 'bavel', 'bavel|france'),
    it('deliver', 'Fly Rashi to his country.', 'france', 'france|egypt|bavel', 'Rashi'),
    it('deliver', 'Fly the Rambam to the land where he was born.', 'spain', 'spain|france|bavel', 'the Rambam'),
    it('deliver', 'Fly the Geonim to their yeshivos.', 'bavel', 'bavel|france|spain', 'the Geonim'),
    it('deliver', 'Fly Rashi to the year he was born.', '1040', '1040|1138|1492', 'Rashi')
  ]);
  /* G2 The Middle Ages (SS.HIST.L08.01, evidence only). The attacks on Jews stay in the lesson (no cheers on them). */
  B.G2 = slots('feudal', 'The feudal ladder, top to bottom.').concat([
    it('place', 'Land on the land the Crusaders were marching to.', 'eretz', 'eretz|america|england'),
    it('place', 'Land on where lords lived.', 'castle', 'castle|pyramids|kosel'),
    it('place', 'Land on Mainz, a town on the Rhine.', 'mainz', 'mainz|baltimore|athens'),
    it('place', 'Mainz is in Germany. Land on Germany.', 'germany', 'germany|france|spain'),
    it('place', 'Land on the country where Rashi lived in the Middle Ages.', 'france', 'france|germany|egypt'),
    it('year', 'Land on the year of the First Crusade.', '1096', '1096|1492|1040'), it('year', 'Land on the year Rashi was born.', '1040', '1040|1096|1492'),
    it('year', 'Land on the year that came first.', '1040', '1040|1096'), it('year', 'Land on the later year.', '1096', '1096|1040'),
    it('deliver', 'Fly the Crusaders to the land they marched to.', 'eretz', 'eretz|england|america', 'the Crusaders'),
    it('deliver', 'Fly the lords to their castle.', 'castle', 'castle|pyramids|kosel', 'the lords'),
    it('deliver', 'Fly Rashi to his country.', 'france', 'france|germany|egypt', 'Rashi')
  ]);
  /* G3 The wandering (SS.JHIST.L08.02, evidence only): the land and the year, alternating (design chapter 7) */
  B.G3 = slots('expel', 'The expulsions, oldest first.').concat([
    it('year', 'Land on the year the Jews were forced out of England.', '1290', '1290|1492|1654'),
    it('year', 'Land on the year the Jews were forced out of France.', '1306', '1306|1290|1492'),
    it('year', 'Land on the year the Jews were forced out of Spain.', '1492', '1492|1306|1290'),
    it('year', 'Land on the year the Jews were forced out of Portugal.', '1497', '1497|1492|1306'),
    it('year', 'Land on the year that came first.', '1290', '1290|1306'), it('year', 'Land on the later year.', '1497', '1497|1492'),
    it('place', 'Land on the country that forced its Jews out first.', 'england', 'england|spain|portugal'),
    it('place', 'Land on the country that forced its Jews out in 1306.', 'france', 'france|portugal|england'),
    it('place', 'Land on the country that forced its Jews out the year Columbus sailed.', 'spain', 'spain|england|france'),
    it('place', 'Land on the country that forced its Jews out in 1497.', 'portugal', 'portugal|spain|france'),
    it('place', 'Land on where many Jews found safety after Spain and Portugal.', 'ottoman', 'ottoman|england|france'),
    it('deliver', 'Fly Doña Gracia Nasi to the safe land she helped Jews reach.', 'ottoman', 'ottoman|england|france', 'Doña Gracia Nasi'),
    it('deliver', 'Fly the Jews of Spain to a safe land.', 'ottoman', 'ottoman|england|france', 'the Jews of Spain')
  ]);
  /* G4 Poland and Lithuania (SS.JHIST.L08.03, evidence only). Tach v'Tat stays in the lesson (no cheers on it). */
  B.G4 = slots('poland', 'Poland and Lithuania, oldest first.').concat([
    it('place', 'Land on the city of the Vilna Gaon.', 'vilna', 'vilna|krakow|mainz'),
    it('place', 'Land on the city of the first Bais Yaakov.', 'krakow', 'krakow|vilna|baltimore'),
    it('place', 'Land on Lithuania.', 'lithuania', 'lithuania|poland|france'), it('place', 'Land on Poland.', 'poland', 'poland|lithuania|spain'),
    it('place', 'Vilna is in Lithuania. Land on its continent.', 'eu', 'eu|as|af'),
    it('place', 'Land on the country many Jews moved to after the expulsions.', 'poland', 'poland|england|spain'),
    it('year', 'Land on the year Sarah Schenirer opened Bais Yaakov.', '1917', '1917|1776|1492'),
    it('year', 'Land on the year the Baal Shem Tov was born.', '1698', '1698|1720|1492'),
    it('year', 'Land on the year that came first.', '1698', '1698|1720'),
    it('deliver', 'Fly the Vilna Gaon to his city.', 'vilna', 'vilna|krakow|mainz', 'the Vilna Gaon'),
    it('deliver', 'Fly the Vilna Gaon to his country.', 'lithuania', 'lithuania|poland|france', 'the Vilna Gaon'),
    it('deliver', 'Fly the Baal Shem Tov to the land where he began Chassidus.', 'poland', 'poland|lithuania|spain', 'the Baal Shem Tov'),
    it('deliver', 'Fly Sarah Schenirer to the city of the first Bais Yaakov.', 'krakow', 'krakow|vilna|baltimore', 'Sarah Schenirer'),
    it('deliver', 'Fly Sarah Schenirer to her year.', '1917', '1917|1776|1492', 'Sarah Schenirer')
  ]);
  /* G5 Across the ocean (SS.HIST.L08.02, evidence only) */
  B.G5 = [
    it('year', 'Land on the year the great wave of immigrants began.', '1880', '1880|1654|1776'),
    it('year', 'Land on the year the great wave of immigrants ended.', '1924', '1924|1880|1776'),
    it('year', 'Land on the year that came first.', '1654', '1654|1880'), it('year', 'Land on the later year.', '1924', '1924|1880'),
    it('year', 'Land on the year the 23 Jews reached New Amsterdam.', '1654', '1654|1880'),
    it('place', 'Land on the island where immigrants were checked.', 'ellisisland', 'ellisisland|hawaii|plymouth'),
    it('place', 'Land on the statue immigrants saw in New York Harbor.', 'liberty', 'liberty|pyramids|kosel'),
    it('place', 'Land on where many Jewish immigrants lived in New York.', 'lowereastside', 'lowereastside|plymouth|newport'),
    it('place', 'Land on the part of the world most of them came from.', 'easterneurope', 'easterneurope|sa|au'),
    it('place', 'Land on the ocean they crossed by ship.', 'atlantic', 'atlantic|pacific|indian'),
    it('place', 'Land on New Amsterdam, called New York today.', 'newyork', 'newyork|boston|baltimore'),
    it('place', 'Land on the city where Ellis Island is.', 'newyork', 'newyork|boston|plymouth'),
    it('place', 'Land on Ellis Island.', 'ellisisland', 'ellisisland|hawaii|liberty'),
    it('place', 'Land on Poland, a land many immigrants left.', 'poland', 'poland|america|au'),
    it('deliver', 'Fly the immigrants of the great wave to the island where they were checked.', 'ellisisland', 'ellisisland|hawaii|plymouth', 'the immigrants of the great wave'),
    it('deliver', 'Fly the immigrants of the great wave to the year it began.', '1880', '1880|1654|1776', 'the immigrants of the great wave')
  ];
  /* G6 1914 to 1918 (SS.HIST.L08.03, evidence only) */
  B.G6 = slots('ww1', 'World War I, in order.').concat([
    it('year', 'Land on the year World War I began.', '1914', '1914|1861|1775'), it('year', 'Land on the year World War I ended.', '1918', '1918|1865|1776'),
    it('year', 'Land on the year America joined World War I.', '1917', '1917|1914|1918'),
    it('year', 'Land on the year that came first.', '1914', '1914|1918'), it('year', 'Land on the later year.', '1918', '1918|1917'),
    it('place', 'Land on the empire that was a Central Power and ruled Eretz Yisroel.', 'ottoman', 'ottoman|britain|france'),
    it('place', 'Land on the country that took Eretz Yisroel in 1917-1918.', 'britain', 'britain|germany|france'),
    it('place', 'Land on the land Britain ruled after 1918.', 'eretz', 'eretz|america|au'),
    it('place', 'Land on Germany, a Central Power.', 'germany', 'germany|america|britain'),
    it('place', 'Land on the country that joined the Allies in 1917.', 'america', 'america|germany|ottoman'),
    it('place', 'Land on the ocean American soldiers crossed to the war.', 'atlantic', 'atlantic|pacific|indian'),
    it('place', 'Land on the continent where most of the war was fought.', 'eu', 'eu|na|au'),
    it('deliver', 'Fly the British army to the land it took in 1917-1918.', 'eretz', 'eretz|germany|america', 'the British army')
  ]);
  /* H1 1939 to 1945 (SS.HIST.L09.01, evidence only). Calm rules (design scene notes): places and years only, plain facts, no war words. */
  B.H1 = slots('ww2', 'World War II, in order.').concat([
    it('year', 'Land on the year Germany invaded Poland.', '1939', '1939|1914|1918'),
    it('year', 'Land on the year Pearl Harbor was attacked.', '1941', '1941|1944|1776'),
    it('year', 'Land on the year of D-Day.', '1944', '1944|1941|1939'),
    it('year', 'Land on the year World War II ended.', '1945', '1945|1918|1939'),
    it('year', 'Land on the year that came first.', '1939', '1939|1945'), it('year', 'Land on the later year.', '1945', '1945|1918'),
    it('year', 'Land on the year that came first.', '1914', '1914|1939'),
    it('place', 'Land on Pearl Harbor.', 'pearlharbor', 'pearlharbor|baltimore|plymouth'),
    it('place', 'Pearl Harbor is in Hawaii. Land on Hawaii.', 'hawaii', 'hawaii|maryland|texas'),
    it('place', 'Land on Normandy, where D-Day landed.', 'normandy', 'normandy|mainz|vilna'),
    it('place', 'Normandy is in France. Land on France.', 'france', 'france|germany|japan'),
    it('place', 'Land on the country Germany invaded in 1939.', 'poland', 'poland|england|japan'),
    it('place', 'Land on Japan, on the Axis side.', 'japan', 'japan|britain|america'),
    it('place', 'Land on Britain, an Allied power.', 'britain', 'britain|italy|japan'),
    it('place', 'Land on the ocean where Pearl Harbor is.', 'pacific', 'pacific|atlantic|indian')
  ]);
  /* H2 Eretz Yisroel's years (SS.JHIST.L09.02, evidence only). The wars are years on the river only. */
  B.H2 = slots('israel', 'Eretz Yisroel\'s years, in order.').concat([
    it('year', 'Land on the year of the Balfour Declaration.', '1917', '1917|1948|1967'),
    it('year', 'Land on the year the State of Israel was declared.', '1948', '1948|1947|1776'),
    it('year', 'Land on the year the UN voted to divide the land.', '1947', '1947|1948|1917'),
    it('year', 'Land on the year of the Six-Day War.', '1967', '1967|1948|1973'),
    it('year', 'Land on the year of the Yom Kippur War.', '1973', '1973|1967|1948'),
    it('year', 'Land on the year of peace with Egypt.', '1979', '1979|1948|1917'),
    it('year', 'Land on the year that came first.', '1948', '1948|1967'), it('year', 'Land on the later year.', '1967', '1967|1948'),
    it('year', 'Land on the later year.', '1979', '1979|1973'),
    it('place', 'Land on the country that ruled the land from 1920 until 1948.', 'britain', 'britain|france|japan'),
    it('place', 'Land on the Old City of Yerushalayim.', 'oldcity', 'oldcity|pyramids|ellisisland'),
    it('place', 'Land on the empire Britain took the land from.', 'ottoman', 'ottoman|rome'),
    it('deliver', 'Fly David Ben-Gurion to the year he declared the State.', '1948', '1948|1917|1967', 'David Ben-Gurion')
  ]);
  /* H3 The Cold War (SS.HIST.L09.02, evidence only), with the Chronicle: events from earlier chapters, in order */
  B.H3 = slots('coldwar', 'The end of the Cold War, in order.').concat(slots('chronicle', 'The Chronicle, oldest first.')).concat([
    it('year', 'Land on the year the Soviet Union ended.', '1991', '1991|1945|1776'),
    it('year', 'Land on the year the Berlin Wall fell.', '1989', '1989|1991|1987'),
    it('year', 'Land on the year of the rally for Soviet Jews.', '1987', '1987|1989|1991'),
    it('year', 'Land on the year that came first.', '1987', '1987|1991'), it('year', 'Land on the later year.', '1991', '1991|1989'),
    it('place', 'Land on the city of the 1987 rally for Soviet Jews.', 'washingtondc', 'washingtondc|moscow|rome'),
    it('place', 'Land on the Berlin Wall.', 'berlinwall', 'berlinwall|kosel|pyramids'),
    it('place', 'Land on the Soviet Union.', 'sovietunion', 'sovietunion|america|france'),
    it('place', 'Land on the Cold War rival of the United States.', 'sovietunion', 'sovietunion|france|egypt'),
    it('place', 'Land on the land about one million Soviet Jews moved to.', 'eretz', 'eretz|japan|au'),
    it('deliver', 'Fly Natan Sharansky to the land that put him in prison.', 'sovietunion', 'sovietunion|america|britain', 'Natan Sharansky'),
    it('deliver', 'Fly the marchers of 1987 to their city.', 'washingtondc', 'washingtondc|moscow|rome', 'the marchers of 1987'),
    it('deliver', 'Fly the marchers of 1987 to their year.', '1987', '1987|1991|1945', 'the marchers of 1987')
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
    { id: 'C4', ch: 'm3', op: 'slot', skill: 'SS.JHIST.L04.01', name: 'Baltimore\'s shuls and yeshivos' },
    { id: 'D1', ch: 'm4', op: 'place', skill: 'SS.GEO.L05.01', name: 'The five regions' },
    { id: 'D2', ch: 'm4', op: 'grid', skill: 'SS.GEO.L05.02', name: 'The grid lines' },
    { id: 'D3', ch: 'm4', op: 'grid', skill: 'SS.GEO.L05.02', name: 'Land on the crossing' },
    { id: 'D4', ch: 'm4', op: 'slot', skill: 'SS.HIST.L05.01', name: 'The sea routes' },
    { id: 'D5', ch: 'm4', op: 'place', skill: 'SS.HIST.L05.02', name: 'The colonies' },
    { id: 'D6', ch: 'm4', op: 'slot', skill: 'SS.JHIST.L05.01', name: 'Recife to New Amsterdam' },
    { id: 'D7', ch: 'm4', op: 'slot', skill: 'SS.HIST.L05.03', name: 'Plymouth' },
    { id: 'E1', ch: 'm5', op: 'slot', skill: 'SS.HIST.L06.01', name: 'The road to 1776' },
    { id: 'E2', ch: 'm5', op: 'deliver', skill: 'SS.HIST.L06.02', name: 'July 4, 1776' },
    { id: 'E3', ch: 'm5', op: 'deliver', skill: 'SS.JHIST.L06.01', name: 'Patriots' },
    { id: 'E4', ch: 'm5', op: 'slot', skill: 'SS.JHIST.L06.02', name: 'Jewish Philadelphia' },
    { id: 'E5', ch: 'm5', op: 'deliver', skill: 'SS.HIST.L06.03', name: 'A growing nation' },
    { id: 'F1', ch: 'm6', op: 'head', skill: 'SS.GEO.L07.01', name: 'The neighbors' },
    { id: 'F2', ch: 'm6', op: 'place', skill: 'SS.GEO.L07.01', name: 'The waters of Eretz Yisroel' },
    { id: 'F3', ch: 'm6', op: 'place', skill: 'SS.HIST.L07.01', name: 'Along the Nile' },
    { id: 'F4', ch: 'm6', op: 'slot', skill: 'SS.HIST.L07.02', name: 'The empires in order' },
    { id: 'F5', ch: 'm6', op: 'slot', skill: 'SS.HIST.L07.03', name: 'Greece' },
    { id: 'F6', ch: 'm6', op: 'deliver', skill: 'SS.HIST.L07.04', name: 'Rome' },
    { id: 'F7', ch: 'm6', op: 'slot', skill: 'SS.JHIST.L07.01', name: 'Yavneh to Bavel' },
    { id: 'G1', ch: 'm7', op: 'slot', skill: 'SS.JHIST.L08.01', name: 'Geonim and Rishonim' },
    { id: 'G2', ch: 'm7', op: 'slot', skill: 'SS.HIST.L08.01', name: 'The Middle Ages' },
    { id: 'G3', ch: 'm7', op: 'slot', skill: 'SS.JHIST.L08.02', name: 'The wandering' },
    { id: 'G4', ch: 'm7', op: 'slot', skill: 'SS.JHIST.L08.03', name: 'Poland and Lithuania' },
    { id: 'G5', ch: 'm7', op: 'place', skill: 'SS.HIST.L08.02', name: 'Across the ocean' },
    { id: 'G6', ch: 'm7', op: 'year', skill: 'SS.HIST.L08.03', name: '1914 to 1918' },
    { id: 'H1', ch: 'm8', op: 'slot', skill: 'SS.HIST.L09.01', name: '1939 to 1945' },
    { id: 'H2', ch: 'm8', op: 'slot', skill: 'SS.JHIST.L09.02', name: 'Eretz Yisroel\'s years' },
    { id: 'H3', ch: 'm8', op: 'slot', skill: 'SS.HIST.L09.02', name: 'The Cold War' }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  GC_GAMES.maps = {
    id: 'maps',
    name: 'The Map Tower',
    levels: L,
    chapters: [{ id: 'm1', name: 'Flight School' }, { id: 'm2', name: 'The Globe Hall' }, { id: 'm3', name: 'The Bay Room' }, { id: 'm4', name: 'The American Wing' }, { id: 'm5', name: 'The Hall of Travellers' }, { id: 'm6', name: 'The Ancient Wing' }, { id: 'm7', name: 'The Wandering' }, { id: 'm8', name: 'The Chronicle Gallery' }],
    answer: function (lv, d) { return d && d.length === 5 && d[2] != null && String(d[3]).split('|').indexOf(String(d[2])) >= 0 ? String(d[2]) : null; },
    target: function (grade) { return grade != null && grade <= 3 ? 8000 : grade != null && grade <= 5 ? 7000 : 6000; },
    masters: { 'SS.GEO.L02.01': ['A1', 'A2'], 'SS.GEO.L02.02': ['A3'], 'SS.GEO.L03.01': ['B1', 'B2'], 'SS.GEO.L03.02': ['B3'], 'SS.GEO.L03.03': ['B4'], 'SS.GEO.L04.01': ['C1'], 'SS.GEO.L04.02': ['C2'], 'SS.GEO.L05.01': ['D1'], 'SS.GEO.L05.02': ['D2', 'D3'], 'SS.GEO.L07.01': ['F1', 'F2'] }
  };
})();
