/* THE SKY GARDEN (Games row G-E7; docs/games/designs/G-E7.md section 7; src/GameGarden.js, src/GameGardenUI.html).
   server(): on the real server code (server/runtime.js), for every registered level (gate 2: A2 Shadow Clocks only):
     (a) every item's answer, re-derived by a second, independent function (the sun's real geometry: the station's angle on the tilted
         arc gives the sun's direction; the shadow points away from it, h / tan(elevation) long), equals answer() on the server and on the page;
     (b) the lesson's own right answers (read live from packs/ScienceMore.html: practice[] p1-p7 and check[] c1-c3) are the game's answers
         through the stored map (the lesson's words -> the game's outcome ids);
     (c) every world item has 2-9 targets, all different, exactly one of them right;
     (d) every practice and check item of the rung's lesson is mapped to at least one game item (`from`), except the 32 excused by id
         (design section 1e); every `from` names a real lesson item;
     (e) no level uses a later rung (each level's skill is its own rung, in ladder order);
     (f) every why line (missSay), for EVERY wrong pick, is 4 words or fewer and at most 2.0 s by TLVoice's estimate (words x 0.42 s + 0.3 s),
         and answers that pick: a wrong side says the shadow goes away from the sun, too short a shadow says lower sun, SET longest/shortest name it;
     (g) every spoken line (question, story) is 6 words or fewer, with the full text on the card; every SET item has 3-5 notches and starts on
         a notch that is not the answer;
     (h) no bank string has a Kodesh word outside the section 15 list, and no Divine Name;
     plus: masters is empty (SCI is BOTH), the server refuses an item that is not in its level, every target is a named model part, and
     every item has a How to do it box with steps. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const { createRuntime } = require(path.join(ROOT, 'server', 'runtime.js'));
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const est = s => Math.max(0.8, words(s) * 0.42 + 0.3);   /* TLVoice's own estimate (src/GameKitPlay.html) */
/* the 32 items the design page excuses by id (section 1e / 10): Torah and calendar (8), safety behaviour (8), Round 2 write/proof/edit (8), review items of rungs not earlier in the game (8) */
const EXCUSED = ['A3.p4', 'A3.p6', 'A9.c3', 'B3.p2', 'B6.p6', 'B9.p5', 'C10.p5', 'D5.p1',
  'B6.p1', 'B6.c3', 'C1.p5', 'C4.p5', 'C12.p4', 'E6.p4', 'E6.c3', 'E10.p3',
  'C1.play2', 'C2.play2', 'C3.play4', 'D5.play4', 'C1.play3', 'C4.play1', 'D4.play1', 'E5.play2',
  'E8.review', 'F1.review', 'F9.review', 'G12.review', 'G1.review', 'G5.review', 'G6.review', 'G8.review'];
/* the section 15 Kodesh list (the only Kodesh words a bank string may hold) and the words a scan looks for */
const KODESH_OK = ['tefillah', 'daven', 'shacharis', 'mincha', 'maariv', 'modeh ani', 'motzaei shabbos', 'havdalah', 'shabbos', 'rosh chodesh', 'pesach', 'sukkos', 'shavuos', 'challah',
  'yamim tovim', 'purim', 'nissan', 'tishrei', 'sivan', 'adar', "chodesh ha'aviv", 'yom tov', 'kesil', 'bracha', "ha'etz", "ha'adamah", 'etz', 'adamah', 'pri', 'eretz yisrael', 'yerushalayim', 'niflaos haborei'];
const KODESH_SCAN = KODESH_OK.concat(['hashem', 'torah', 'pasuk', 'pesukim', 'rosh hashanah', "tu b'shvat", 'erev shabbos', 'lag baomer', 'elul', 'adar sheni', 'borei', 'kiddush', 'mitzvah', 'brachos', 'rebbe', 'tehillim', 'chumash', 'rashi', 'halacha', 'yom kippur', 'chanukah']);
const DIVINE = /[י][ה][ו][ה]|\bG-?d\b|\bGod\b|\bLord\b|\bElohim\b/;

/* (a) the second function: the sun's real geometry, written apart from the game's tables */
const ANG = { early: 14, am: 34, noon: 90, pm: 146, late: 166 }, TILT = 35, R = 8.4, CY = 0.6, CZ = 0;   /* the arc: radius, the height of its feet, its feet due east and west of the stick (the spring sun), leaning south by TILT */
function geo(n, h) {
  if (!(n in ANG)) return { kind: 'none' };
  const a = ANG[n] * Math.PI / 180, t = TILT * Math.PI / 180, up = Math.sin(a), sx = -Math.cos(a) * R, sy = CY + up * Math.cos(t) * R, sz = CZ - up * Math.sin(t) * R;   /* the sun's place, seen from the stick's foot */
  const elev = Math.atan2(sy, Math.hypot(sx, sz)), len = (h || 1) / Math.tan(elev), dx = -sx;   /* the shadow points away from the sun; +x is west */
  const ratio = len / (h || 1), size = ratio >= 2.5 ? 'long' : ratio > 1 ? 'mid' : 'short';
  if (size === 'short') return { kind: 'short', ratio };
  return { kind: size + '-' + (dx > 0 ? 'w' : 'e'), ratio };
}
const BLOCKS2 = { tree: 1, fence: 1, boy: 1, cart: 1, window: 0, air: 0 };   /* light passes through glass and air; not through wood, leaves or a boy */
function second(d) {
  if (d.k === 'pr') return geo(d.sun, 2).kind;
  if (d.k === 'sp') return 'away';
  if (d.k === 'st') { const r = d.notches.map(n => ({ n, g: geo(n, 2) }));
    const pick = d.want === 'longest' ? r.filter(x => x.g.ratio === Math.max(...r.map(y => y.g.ratio))) : d.want === 'shortest' ? r.filter(x => x.g.ratio === Math.min(...r.map(y => y.g.ratio))) : r.filter(x => x.g.kind === d.want);
    return pick.length === 1 ? pick[0].n : null; }
  if (d.k === 'sl') { const g = geo(d.sun, 2); return g.kind === 'short' ? 'short' : /^long/.test(g.kind) ? 'long' : null; }
  if (d.k === 'sb') return BLOCKS2[d.ob] ? 'shadow' : 'light';
  return null;
}

function lessonBank(id) {   /* the rung's live practice[] and check[] (packs/ScienceMore.html) */
  const src = fs.readFileSync(path.join(ROOT, 'tools', 'game-garden', 'lesson-kinds.js'), 'utf8');
  const fn = src.slice(src.indexOf('function objsAt'), src.indexOf('const fs='));
  const objsAt = vm.runInNewContext('(' + fn.replace(/^function objsAt/, 'function') + ')', { RegExp, JSON, Function });
  const SM = fs.readFileSync(path.join(ROOT, 'packs', 'ScienceMore.html'), 'utf8');
  return objsAt(SM, id).map(z => z.o).find(z => z && z.practice && z.check);
}
function uiText() {   /* the page's text functions, read in node (src/GameGardenUI.html returns before the world when there is no document) */
  const t = fs.readFileSync(path.join(ROOT, 'src', 'GameGardenUI.html'), 'utf8').replace(/^\s*<script>/, '').replace(/<\/script>\s*$/, '');
  const w = { TLGAME: { register: () => {} } }; w.window = w;
  vm.runInNewContext(t, { window: w, TLGAME: w.TLGAME, Math, JSON, String, Object, Array });
  const T = w.TLGARDEN_TEXT;
  return { T, reg: T && { missSay: it => T.why(it.d, it.pick), howTo: it => T.howTo(it.d), order: it => T.order(it.d), skills: [] } };
}

/* CHAPTER 1 (A1, A3-A10): written at gate 2 and NOT registered (GG1_ in src/GameGarden.js). The same checks as a live level:
   (a) every answer re-derived by a second, independent function (below, its own facts: hours of the day, the moon's lit part, the sky's
   brightness, heights, grain sizes, seed weights, where food grows, which metals a magnet pulls); (b) the lesson's own right answers;
   (c) 2-9 named targets, exactly one right; (d) every practice and check item mapped (or excused by id), every `from` real;
   (g) SET 3-5 notches never starting on the answer, order tiles never already right and at most 4 to tap; (h) Kodesh words and no
   Divine Name; and none of these levels is registered yet. */
const LESSON1 = { A1: 'SCI.SKY.L03.01', A3: 'SCI.SKY.L03.03', A4: 'SCI.SKY.L03.04', A5: 'SCI.LAND.L03.01', A6: 'SCI.LAND.L03.02', A7: 'SCI.PLANT.L03.01', A8: 'SCI.PLANT.L03.02', A9: 'SCI.PLANT.L03.03', A10: 'SCI.MATT.L03.01' };
const HOUR = { sunrise: 6, 'early morning': 7, morning: 7.5, Shacharis: 7, 'the sun comes up': 6, 'we say Modeh Ani': 6.5, midday: 12, noon: 12, lunchtime: 12.5, Mincha: 15, sunset: 18, evening: 18.3, 'the sun goes down': 18, 'we daven Maariv': 20, Maariv: 20 };
const ST_HOUR = { early: 7, am: 9.5, noon: 12, pm: 15, late: 18, set: 20 };
const lit = day => (1 - Math.cos(2 * Math.PI * (day - 1) / 29.5)) / 2;   /* the moon's lit part on a day of the month */
function second1(id, d, X) {
  if (id === 'A1') { const h = HOUR[d.k === 'so' ? d.thing : d.q];
    if (d.k === 'se') { const near = d.notches.map(n => [n, Math.abs(ST_HOUR[n] - h)]).sort((a, b) => a[1] - b[1]); return near[0][1] <= 1 && near[1][1] > near[0][1] + 0.5 ? near[0][0] : null; }
    if (d.k === 'pk') return h < 10 ? 'east-low' : h <= 14 ? 'high' : 'west-low';
    if (d.q === 'me') return h < 12 ? 'M' : 'E'; if (d.q === 'ew') return h < 12 ? 'east' : 'west'; if (d.q === 'lh') return Math.abs(h - 12.2) < 2 ? 'top' : 'low'; }
  if (id === 'A3') { const DAY = { 'Rosh Chodesh': 1, 'Pesach, 15 Nissan': 15, 'Sukkos, 15 Tishrei': 15, 'the 15th day': 15, 'a thin moon': 2, 'a full moon': 15, 'day 3': 3, 'day 10': 10, 'day 20': 20, 'day 26': 26 }, day = DAY[d.k === 'so' ? d.thing : d.q];
    const shape = x => x < 0.2 ? 'thin' : x > 0.85 ? 'full' : 'half';
    if (d.k === 'se' && d.dial === 'moon') return d.notches.filter(n => n === shape(lit(day)))[0];
    if (d.k === 'se') return d.notches.filter(n => Math.abs(Number(n.slice(1)) - day) < 3)[0];
    if (d.k === 'pk') return shape(lit(day));
    if (d.q === 'em') return day <= 7 ? 'early' : 'middle'; if (d.q === 'bs') return lit(day + 1) > lit(day) ? 'bigger' : 'smaller'; }
  if (id === 'A4') { const SKYB = { sun: 1000, lamp: 50, night: 1 }, STAR = 10;   /* the sky's brightness against a star's: a star shows when the sky is darker and no cloud covers it */
    const sky = { 'a dark, clear night': 'night', 'Motzaei Shabbos': 'night', 'a sunny afternoon': 'sun', 'a cloudy night': 'night+cloud', 'a dark field': 'night', 'a camp at night': 'night', 'a clear sky after dark': 'night', 'a sunny beach': 'sun', 'a bright noon sky': 'sun',
      'bright street lamps': 'lamp', 'a cloudy sky': 'night+cloud', 'far from city lights': 'night', 'at noon on a sunny day': 'sun', 'on a cloudy afternoon': 'sun+cloud', 'on a dark, clear night': 'night' };
    const shows = k => { const s = sky[k]; return !!s && SKYB[s.split('+')[0]] < STAR && s.indexOf('cloud') < 0; };
    if (d.q === 'cn') return shows(d.thing) ? 'C' : 'N';
    if (d.q === 'st') return { 'the sun': 'Y', 'the North Star': 'Y', 'the moon': 'X', 'a street lamp': 'X' }[d.thing];
    if (d.q === 'best') return d.opts.filter(shows)[0]; if (d.q === 'noon-stars') return 'hidden'; if (d.q === 'see-stars') return 'night'; if (d.q === 'see-sun') return 'day'; }
  if (id === 'A5') { const M = { 'a snowy peak': 1800, 'the snowy top': 1800, 'the high peak': 1700, 'a mountain top': 1500, 'a snowy mountain': 1500, 'a long river': 300, 'a valley': 100, 'the valley': 100, 'the lake by the sea': 5, 'the seashore': 0, 'the river mouth': 0, 'the sea': 0 };
    if (d.q === 'hl') return M[d.thing] > 1000 ? 'H' : 'Lo'; if (d.q === 'du') return M[d.thing] < 1500 ? 'down' : 'up';
    if (d.q === 'src') return ['melting snow', 'rain', 'small streams'].indexOf(d.thing) >= 0 ? 'yes' : 'no'; if (d.q === 'ms') return ['a river', 'a waterfall'].indexOf(d.thing) >= 0 ? 'M' : 'S';
    if (d.q === 'spring') return 'sea'; if (d.q === 'flow') return 'high-low';
    const hs = d.opts.slice().sort((a, b) => M[b] - M[a]); return d.q === 'start' ? hs[0] : d.q === 'end' ? hs[hs.length - 1] : hs[1]; }
  if (id === 'A6') { const MM = { 'sandy soil': 0.5, 'beach sand': 0.6, 'dry beach sand': 0.6, 'garden soil': 0.05, 'dark garden soil': 0.05, 'soil with old leaves': 0.05, 'clay soil': 0.001, 'a clay pot base': 0.001, 'hard dry clay': 0.001 };   /* grain size in mm */
    if (d.k === 'pk') { const s = d.opts.slice().sort((a, b) => MM[b] - MM[a]); return { drains: s[0], grainy: s[0], sandbox: s[0], sticky: s[2], slowest: s[2], pots: s[2], crumbly: s[1], seeds: s[1] }[d.q]; }
    if (d.q === 'ht') return MM[d.thing] < 0.01 ? 'H' : 'T'; if (d.q === 'gn') return /garden|leaves/.test(d.thing) ? 'G' : 'N';
    if (d.q === 'clay') return /brick|pot|clay/.test(d.thing) ? 'CY' : 'CN'; if (d.q === 'rich') return /leaves|plants|worms/.test(d.thing) ? 'RY' : 'RN'; }
  if (id === 'A7') { const G = { 'dandelion fluff': [0.001, 0, 0, 0], 'fluffy seeds': [0.001, 0, 0, 0], 'seeds with wings': [0.1, 0, 0, 0], 'a maple wing': [0.1, 0, 0, 0], 'a tiny light seed': [0.01, 0, 0, 0], 'a burr': [0.5, 1, 0, 0], 'burrs with hooks': [0.5, 1, 0, 0],
      'seeds in a berry': [0.5, 0, 1, 0], 'a cherry pit': [1, 0, 1, 0], 'a coconut': [1500, 0, 0, 1], 'a big coconut': [1500, 0, 0, 1], 'a heavy acorn': [5, 0, 0, 0] };   /* grams, hooks, inside fruit, floats */
    const how = s => { const g = G[s]; return g[1] ? 'fur' : g[2] ? 'eaten' : g[3] ? 'water' : g[0] < 0.2 ? 'wind' : 'heavy'; };
    if (d.k === 'pk') return d.q === 'burr-coat' ? 'stick' : how(d.q);
    if (d.q === 'wa') return how(d.thing) === 'wind' ? 'W' : 'A'; if (d.q === 'cw') return G[d.thing][0] < 0.2 ? 'CW' : 'CN'; if (d.q === 'fs') return ['a coconut', 'a leaf'].indexOf(d.thing) >= 0 ? 'F' : 'S'; }
  if (id === 'A8') { const yes = { hn: ['water', 'warm soil', 'sunlight'], need: ['water', 'sunlight', 'soil'], ins: ['a tiny baby plant', 'food for the plant', 'a hard coat'], du: ['the root', 'root hairs'] }, bins = { hn: ['Y', 'N'], need: ['NY', 'NN'], ins: ['IY', 'IN'], du: ['D', 'U'] };
    if (d.k === 'so') return bins[d.q][yes[d.q].indexOf(d.thing) >= 0 ? 0 : 1];
    return { 'no-water': 'none', first: 'r', wake: 'ww', 'job-root': 'drink', 'job-stem': 'hold', 'job-leaves': 'catch', 'job-water': 'wake', 'job-sunlight': 'feed', 'job-soil': 'roots' }[d.q]; }
  if (id === 'A9') { const WOODY = ['an apple', 'a pear', 'an orange', 'a peach', 'a plum', 'cherries', 'grapes'], ROOT = ['a carrot', 'a potato', 'a beet', 'an onion'];   /* branches alive all winter; the part we eat under the soil */
    if (d.k === 'so') { const t = WOODY.indexOf(d.thing) >= 0; return d.q === 'tg' ? (t ? 'T' : 'G') : (t ? 'E' : 'A'); }
    if (/^word-/.test(d.q)) return { Etz: 'tree', Adamah: 'ground', Pri: 'fruit' }[d.q.slice(5)];
    return d.q === 'grapes' ? 'vine' : WOODY.indexOf(d.q) >= 0 ? 'tree' : ROOT.indexOf(d.q) >= 0 ? 'under' : 'ground'; }
  if (id === 'A10') { const FERRO = /clip|nail|steel|safety pin|fridge|locker|cabinet/;   /* iron and steel things (aluminum foil is not iron) */
    if (d.q === 'pull') return FERRO.test(d.thing) && !/foil/.test(d.thing) ? 'Y' : 'N';
    if (d.q === 'pp') return d.thing[0] !== d.thing[d.thing.length - 1] ? 'P' : 'A';
    if (/^made-/.test(d.q)) return { 'a nail': 'steel', 'a block': 'wood', 'a ball': 'rubber' }[d.q.slice(5)];
    if (d.q === 'pulls-what') return 'fe'; return d.q[0] !== d.q[d.q.length - 1] ? 'snap' : 'push'; }
  return undefined;
}
/* (b) the lesson's own right answers: sort bins, spotall cells, pairs and check choices, mapped to the game's answer ids */
const BIN1 = { A1: { p2: { M: 'M', E: 'E' }, p6: { E: 'east', W: 'west' } }, A3: { p3: { E: 'early', M: 'middle' }, p5: { G: 'bigger', S: 'smaller' } }, A4: { p1: { C: 'C', N: 'N' }, p7: { Y: 'Y', N: 'X' } },
  A5: { p2: { H: 'H', L: 'Lo' }, p7: { M: 'M', S: 'S' } }, A6: { p2: { H: 'H', T: 'T' }, p5: { G: 'G', N: 'N' } }, A7: { p2: { W: 'W', A: 'A' }, p7: { F: 'F', S: 'S' } }, A8: { p2: { Y: 'Y', N: 'N' }, p5: { D: 'D', U: 'U' } },
  A9: { p1: { T: 'T', G: 'G' }, p7: { E: 'E', A: 'A' } }, A10: { p1: { Y: 'Y', N: 'N' }, p7: { P: 'P', A: 'A' } } };
const CELL1 = { A1: { p5: ['low', 'top'] }, A4: { p4: ['C', 'N'], p6: ['C', 'N'] }, A5: { p4: ['yes', 'no'], p6: ['down', 'up'] }, A6: { p4: ['CY', 'CN'], p7: ['RY', 'RN'] }, A7: { p5: ['CW', 'CN'] },
  A8: { p4: ['NY', 'NN'], p6: ['IY', 'IN'] }, A9: { p3: ['T', 'G'], p6: ['G', 'T'] }, A10: { p3: ['Y', 'N'], p6: ['Y', 'N'] } };
const CELLMAP1 = { A1: { 'at sunrise': 'sunrise', 'at sunset': 'sunset', 'early morning': 'early morning', 'at noon': 'noon', 'at lunchtime': 'lunchtime' }, A4: { 'a dark sky': 'a dark, clear night', 'no clouds': 'a dark, clear night' } };
/* pairs and check choices: [lesson item, the game question it becomes, the game answer the lesson's right answer means] */
const PAIR1 = { A1: [['p3', 'morning', 'east-low'], ['p3', 'midday', 'high'], ['p3', 'evening', 'west-low'], ['p7', 'Shacharis', 'early'], ['p7', 'Mincha', 'pm'], ['p7', 'Maariv', 'set'], ['c1', 'sunrise', 'east-low'], ['c2', 'sunset', 'west-low'], ['p4', 'sunrise', 'east-low'], ['p4', 'noon', 'high']],
  A3: [['p2', 'Pesach, 15 Nissan', 'full'], ['p2', 'Sukkos, 15 Tishrei', 'full'], ['p2', 'Rosh Chodesh', 'thin'], ['c1', 'Rosh Chodesh', 'd1'], ['c2', 'the 15th day', 'full'], ['p7', 'Rosh Chodesh', 'thin']],
  A4: [['c1', 'noon-stars', 'hidden'], ['c2', 'best', 'on a dark, clear night'], ['p3', 'see-stars', 'night'], ['p3', 'see-sun', 'day'], ['p5', 'noon-stars', 'hidden']],
  A5: [['p5', 'start', 'a snowy mountain'], ['p5', 'middle', 'a long river'], ['p5', 'end', 'the sea'], ['p3', 'start', 'a snowy mountain'], ['p3', 'end', 'the sea'], ['c1', 'flow', 'high-low'], ['c2', 'end', 'the sea']],
  A6: [['p1', 'grainy', 'sandy soil'], ['p1', 'sticky', 'clay soil'], ['p1', 'crumbly', 'garden soil'], ['p6', 'pots', 'clay soil'], ['p6', 'sandbox', 'sandy soil'], ['p6', 'seeds', 'garden soil'], ['c1', 'sticky', 'clay soil'], ['c2', 'grainy', 'sandy soil']],
  A7: [['p1', 'dandelion fluff', 'wind'], ['p1', 'a burr', 'fur'], ['p1', 'a coconut', 'water'], ['p6', 'a burr', 'fur'], ['p6', 'a cherry pit', 'eaten'], ['p6', 'a maple wing', 'wind'], ['c1', 'dandelion fluff', 'wind'], ['c2', 'a burr', 'fur']],
  A8: [['p3', 'job-root', 'drink'], ['p3', 'job-stem', 'hold'], ['p3', 'job-leaves', 'catch'], ['p7', 'job-water', 'wake'], ['p7', 'job-sunlight', 'feed'], ['p7', 'job-soil', 'roots'], ['c1', 'first', 'r'], ['c2', 'wake', 'ww']],
  A9: [['p2', 'an apple', 'tree'], ['p2', 'grapes', 'vine'], ['p2', 'a carrot', 'under'], ['p5', 'word-Etz', 'tree'], ['p5', 'word-Adamah', 'ground'], ['p5', 'word-Pri', 'fruit'], ['c1', 'an orange', 'tree'], ['c2', 'a potato', 'under']],
  A10: [['p2', 'N near S', 'snap'], ['p2', 'N near N', 'push'], ['p2', 'S near S', 'push'], ['p5', 'made-a nail', 'steel'], ['p5', 'made-a block', 'wood'], ['p5', 'made-a ball', 'rubber'], ['c1', 'pulls-what', 'fe'], ['c2', 'N near S', 'snap']] };
function ch1(rt, ev, f) {
  const C = ev('(function () { return GG1_.levels.map(function (l) { var it = l.bank(); return { id: l.id, skill: l.skill, items: it, ans: it.map(function (d) { return GG1_.answer(l.id, d); }), tg: it.map(function (d) { return GG1_.targets(l.id, d); }), ord: it.map(function (d) { return d.k === "sq" ? GG1_.order(l.id, d) : null; }), tiles: l.tiles }; }); })()');
  const reg = ev('GC_GAMES.garden.levels.map(function (l) { return l.id; })');
  const ladder = ev('(function () { plCore_(); return SCI_K8.map(function (x) { return x[0]; }); })()');
  let n = 0;
  C.forEach(l => {
    if (reg.indexOf(l.id) >= 0) f('ch1 ' + l.id + ' is registered before gate 3 (only A2 may be playable)');
    if (l.skill !== LESSON1[l.id] || ladder.indexOf(l.skill) < 0) f('ch1 ' + l.id + ': skill ' + l.skill + ' is not its rung');
    if (l.items.length < 24) f('ch1 ' + l.id + ' has ' + l.items.length + ' items (at least 24)');
    const seen = {};
    l.items.forEach((d, i) => { n++; const key = l.id + ' ' + JSON.stringify(d), a = l.ans[i];
      if (seen[key]) f('ch1 item twice: ' + key); seen[key] = 1;
      if (a == null || a === '') { f('ch1 no answer: ' + key); return; }
      if (d.k === 'sq') { const t = l.tiles[d.from[0]], want = t.filter((x, j) => j !== d.fixed).join(', ');
        if (a !== want) f('(a) ch1 ' + key + ' sequence answer is not the lesson\'s order'); if (l.ord[i].join(', ') === a) f('ch1 ' + key + ': the tiles are laid out already in order'); if (l.ord[i].length > 4) f('ch1 ' + key + ': more than 4 tiles to tap');
        return; }
      const b = second1(l.id, d); if (String(b) !== String(a)) f('(a) ch1 ' + key + ': the second function says ' + b + ', answer() ' + a);
      const tg = l.tg[i], vs = tg.map(t => t.v);
      if (tg.length < 2 || tg.length > 9) f('(c) ch1 ' + key + ' has ' + tg.length + ' targets'); if (new Set(vs).size !== vs.length) f('(c) ch1 ' + key + ' has two targets the same');
      if (vs.filter(v => v === a).length !== 1) f('(c) ch1 ' + key + ' does not have exactly one right target'); if (tg.some(t => !t.name)) f('(c) ch1 ' + key + ' has a target with no name');
      if (d.k === 'se' && (d.notches.length < 3 || d.notches.length > 5 || d.start === a || d.notches.indexOf(d.start) < 0)) f('(g) ch1 ' + key + ': 3-5 notches, never starting on the answer');
      [d.q, d.thing].concat(tg.map(t => t.name)).forEach(s => { if (!s) return; const low = ' ' + String(s).toLowerCase().replace(/[^a-z' ]/g, ' ') + ' ';
        KODESH_SCAN.forEach(kw => { if (low.indexOf(' ' + kw + ' ') >= 0 && KODESH_OK.indexOf(kw) < 0) f('(h) ch1 "' + kw + '" is not on the Kodesh list: ' + s); }); if (DIVINE.test(s)) f('(h) ch1 a Divine Name in: ' + s); });
    });
    /* (b) and (d) */
    const L = lessonBank(LESSON1[l.id]); if (!L) { f('ch1 ' + l.id + ': its lesson was not found'); return; }
    const ref = []; L.practice.forEach((x, i) => ref.push(['p' + (i + 1), x])); L.check.forEach((x, i) => ref.push(['c' + (i + 1), x]));
    const froms = {}; l.items.forEach(d => (d.from || []).forEach(r => { froms[r] = 1; }));
    Object.keys(froms).forEach(r => { if (!ref.some(x => x[0] === r)) f('(d) ch1 ' + l.id + ' names lesson item ' + r + ', which does not exist'); });
    ref.forEach(([r]) => { if (!froms[r] && EXCUSED.indexOf(l.id + '.' + r) < 0) f('(d) ch1 ' + l.id + ' lesson item ' + r + ' has no game item'); });
    const ansOf = d => l.ans[l.items.indexOf(d)], by = r => l.items.filter(d => (d.from || []).indexOf(r) >= 0);
    ref.forEach(([r, x]) => {
      if (x.t === 'order' && EXCUSED.indexOf(l.id + '.' + r) < 0) { const its = by(r).filter(d => d.k === 'sq'); if (!its.length) f('(b) ch1 ' + l.id + ' ' + r + ': no SEQUENCE item'); }
      if (x.t === 'sort' && BIN1[l.id][r]) x.items.forEach(it => { const its = by(r).filter(d => d.k === 'so' && d.thing === it.label); if (!its.length) f('(b) ch1 ' + l.id + ' ' + r + ' "' + it.label + '": no SORT item');
        its.forEach(d => { if (ansOf(d) !== BIN1[l.id][r][it.bin]) f('(b) ch1 ' + l.id + ' ' + r + ' "' + it.label + '": ' + ansOf(d) + ', the lesson says ' + it.bin); }); });
      if (x.t === 'spotall' && CELL1[l.id] && CELL1[l.id][r]) x.cells.forEach(c => { const th = (CELLMAP1[l.id] || {})[c.label] || c.label, its = by(r).filter(d => d.k === 'so' && d.thing === th);
        if (!its.length) { if (!(CELLMAP1[l.id] || {})[c.label]) f('(b) ch1 ' + l.id + ' ' + r + ' "' + c.label + '": no SORT item'); return; }
        its.forEach(d => { if (ansOf(d) !== CELL1[l.id][r][c.ok ? 0 : 1]) f('(b) ch1 ' + l.id + ' ' + r + ' "' + c.label + '": ' + ansOf(d) + ', the lesson says ' + (c.ok ? 'yes' : 'no')); }); });
    });
    (PAIR1[l.id] || []).forEach(([r, q, want]) => { const its = by(r).filter(d => d.q === q && (d.k === 'pk' || d.k === 'se' || d.k === 'so'));
      if (!its.length) f('(b) ch1 ' + l.id + ' ' + r + ' "' + q + '": no item'); else if (!its.some(d => ansOf(d) === want)) f('(b) ch1 ' + l.id + ' ' + r + ' "' + q + '": no item gives ' + want); });
  });
  return n;
}

function server() {
  const fails = [], oks = [], f = m => fails.push('sky garden: ' + m);
  const rt = createRuntime({ store: { books: {}, props: {} } });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const G = ev('(function () { var G = GC_GAMES.garden; return { levels: G.levels.map(function (l) { var it = l.items(); return { id: l.id, ch: l.ch, skill: l.skill, items: it, ans: it.map(function (d) { return gcRight_(G, l.id, d); }) }; }), masters: G.masters, chapters: G.chapters }; })()');
  const { T, reg } = uiText();
  if (!T || !reg) { f('the page text did not load (TLGARDEN_TEXT / TLGAME.register)'); return { fails, oks }; }
  if (Object.keys(G.masters || {}).length) f('masters must be empty (SCI is BOTH: evidence only)');
  { const ui = fs.readFileSync(path.join(ROOT, 'src', 'GameGardenUI.html'), 'utf8'); if (!/skills: \[\]/.test(ui)) f('register.skills must be empty like the server\'s masters'); if (/\/\//.test(ui)) f('src/GameGardenUI.html has a double slash (HtmlService rule)'); }
  /* the server refuses an item that is not in its level */
  if (ev('gcRight_(GC_GAMES.garden, "A2", { k: "pr", ob: "post", sun: "noon", opts: ["short", "long-w"], from: ["c1"] })') !== null) f('the server gives an answer for an item that is not in A2');
  /* (e) ladder: each level's skill is a SCI rung, in SCI_K8 order */
  const ladder = ev('(function () { plCore_(); return SCI_K8.map(function (x) { return x[0]; }); })()');
  let at = -1; G.levels.forEach(l => { const i = ladder.indexOf(l.skill); if (i < 0) f(l.id + ': ' + l.skill + ' is not a SCI rung'); if (i < at) f(l.id + ' comes before an earlier rung'); at = Math.max(at, i); });
  let n = 0, nWorld = 0;
  const LESSON = { A2: 'SCI.SKY.L03.02' };
  G.levels.forEach(l => {
    if (l.items.length < 24) f(l.id + ' has ' + l.items.length + ' items (at least 24, design section 8)');
    const seen = {};
    l.items.forEach((d, i) => {
      n++; const key = JSON.stringify(d), a = l.ans[i];
      if (seen[key]) f(l.id + ' item twice: ' + key); seen[key] = 1;
      if (a == null || a === '') { f(l.id + ' no answer: ' + key); return; }
      const page = T.answer(l.id, d); if (String(page) !== String(a)) f(l.id + ' the page says ' + page + ', the server ' + a + ': ' + key);
      if (d.k !== 'sq') { const b = second(d); if (String(b) !== String(a)) f('(a) ' + l.id + ' the geometry says ' + b + ', answer() ' + a + ': ' + key); }
      else if (a !== T.TILES[d.from[0]].join(', ')) f('(a) ' + l.id + ' sequence answer is not the lesson\'s order: ' + key);
      /* (c) targets */
      if (d.k !== 'sq') { nWorld++; const tg = T.targets(d), vs = tg.map(t => t.v);
        if (tg.length < 2 || tg.length > 9) f('(c) ' + key + ' has ' + tg.length + ' targets (2-9)');
        if (new Set(vs).size !== vs.length) f('(c) ' + key + ' has two targets the same');
        if (vs.filter(v => v === a).length !== 1) f('(c) ' + key + ' does not have exactly one right target');
        if (tg.some(t => !t.name)) f('(c) ' + key + ' has a target with no name');
        const parts = T.parts(d); if (parts.length !== tg.length || parts.some(p => !/^(ghost-shadow|spot|sun-station|bin):/.test(p))) f(key + ': every target must be a named part of the model'); }
      else { const sh = reg.order({ d }); if (sh.join(', ') === a) f(key + ': the order tiles are laid out already in the right order'); if (sh.length > 4) f(key + ': more than 4 tiles to tap'); }
      /* (g) SET */
      if (d.k === 'st') { if (d.notches.length < 3 || d.notches.length > 5) f('(g) ' + key + ' has ' + d.notches.length + ' notches (3-5)'); if (d.start === a || d.notches.indexOf(d.start) < 0) f('(g) ' + key + ' starts on the answer or off the dial'); }
      /* (f) why line; (g) spoken line; How to do it */
      const why = reg.missSay({ d, a }), sp = T.speak(d), card = T.card(d), how = reg.howTo({ d });
      const picks = d.k === 'sq' ? [''] : T.targets(d).map(t => t.v).filter(v => v !== a);
      picks.forEach(p => { const w = reg.missSay({ d, a, pick: p }), pk = key + ' (picked ' + p + ')';
        if (!w || words(w) > 4 || est(w) > 2.0) f('(f) why line "' + w + '" (' + words(w) + ' words, ' + est(w).toFixed(2) + ' s; at most 4 words and 2.0 s): ' + pk);
        if (d.k === 'pr') { const sa = T.sideOf(a), sp2 = T.sideOf(p);
          if (a === 'none' && w !== T.WHY.none) f('(f) a hidden sun must say "No sun, no shadow.": ' + pk);
          else if (a !== 'none' && p === 'none' && w !== T.WHY.out) f('(f) "no shadow" picked in the sun must say "' + T.WHY.out + '": ' + pk);
          else if (sa && sp2 && sa !== sp2 && w !== T.WHY.side) f('(f) the wrong side must say "' + T.WHY.side + '", not "' + w + '": ' + pk);
          else if (p === 'short' && T.LEN[a] === 2 && w !== T.WHY.lower) f('(f) short picked at mid-morning or mid-afternoon must say "' + T.WHY.lower + '": ' + pk);
          else if (a === 'short' && p !== 'none' && w !== T.WHY.short) f('(f) a midday miss must say "' + T.WHY.short + '": ' + pk); }
        if (d.k === 'st' && d.want === 'longest' && w !== T.WHY.longest) f('(f) SET longest must say "' + T.WHY.longest + '": ' + pk);
        if (d.k === 'st' && d.want === 'shortest' && w !== T.WHY.shortest) f('(f) SET shortest must say "' + T.WHY.shortest + '": ' + pk);
        if (d.k === 'sp' && w !== T.WHY.spot) f('(f) the dark spot must say "' + T.WHY.spot + '": ' + pk); });
      if ((card.match(/stick's/g) || []).length > 1 || /the stick's (west|east)/.test(card)) f(key + ': garbled card "' + card + '"');
      if (!sp || words(sp) > 6) f('(g) spoken line "' + sp + '" (' + words(sp) + ' words; at most 6): ' + key);
      if (!card || card.length < sp.length) f(key + ': the card must carry the full question');
      if (!how || !how.steps || how.steps.length < 2) f(key + ': no How to do it steps');
      /* (h) Kodesh words and the Divine Name in every string the boy sees or hears */
      const strings = [why, sp, card, (how.steps || []).join(' '), how.example || ''].concat(d.k !== 'sq' ? T.targets(d).map(t => t.name) : T.TILES[d.from[0]]);
      strings.forEach(s => { const low = ' ' + String(s).toLowerCase().replace(/[^a-z' ]/g, ' ') + ' ';
        KODESH_SCAN.forEach(kw => { if (low.indexOf(' ' + kw + ' ') >= 0 && KODESH_OK.indexOf(kw) < 0) f('(h) "' + kw + '" is not on the Kodesh list: ' + s); });
        if (DIVINE.test(s)) f('(h) a Divine Name in: ' + s); });
    });
    /* (b) and (d): the lesson's own items and answers */
    const L = lessonBank(LESSON[l.id]); if (!L) { f(l.id + ': its lesson bank was not found in packs/ScienceMore.html'); return; }
    const ref = []; L.practice.forEach((x, i) => ref.push(['p' + (i + 1), x])); L.check.forEach((x, i) => ref.push(['c' + (i + 1), x]));
    const froms = {}; l.items.forEach(d => (d.from || []).forEach(r => { froms[r] = (froms[r] || 0) + 1; }));
    Object.keys(froms).forEach(r => { if (!ref.some(x => x[0] === r)) f('(d) ' + l.id + ' names lesson item ' + r + ', which does not exist'); });
    ref.forEach(([r]) => { if (!froms[r] && EXCUSED.indexOf(l.id + '.' + r) < 0) f('(d) ' + l.id + ' lesson item ' + r + ' has no game item'); });
    const byFrom = r => l.items.filter(d => (d.from || []).indexOf(r) >= 0);
    const SUN_OF = { 'early morning': 'early', noon: 'noon', 'late evening': 'late', 'sun low in the east': 'early', 'sun high in the sky': 'noon', 'no sun at all': 'none', midday: 'noon', lunchtime: 'noon' };
    const SH_OF = { 'long, toward the west': 'long-w', 'short, under the stick': 'short', 'long, toward the east': 'long-e', 'long shadow': ['long-w', 'long-e'], 'short shadow': 'short', 'no shadow': 'none' };
    const OB_OF = { 'a tree': 'tree', 'a fence': 'fence', 'a boy standing up': 'boy', 'a clear glass window': 'window', 'the open air': 'air', 'a wooden fence': 'fence', 'a parked car': 'cart', 'a clear window': 'window', 'clean air': 'air' };
    ref.forEach(([r, x]) => {
      if (x.t === 'pairs') x.pairs.forEach(([c, e]) => { const s = SUN_OF[c], want = [].concat(SH_OF[e]); const its = byFrom(r).filter(d => d.k === 'pr' && d.sun === s);
        if (!its.length) f('(b) ' + r + ' "' + c + ' -> ' + e + '": no PREDICT item with the sun at ' + s); its.forEach(d => { if (want.indexOf(T.answer(l.id, d)) < 0) f('(b) ' + r + ' "' + c + '" gives ' + T.answer(l.id, d) + ', the lesson says ' + e); }); });
      if (x.t === 'sort' && r === 'p2') x.items.forEach(it => { const s = SUN_OF[it.label], want = it.bin === 'L' ? 'long' : 'short', its = byFrom(r).filter(d => d.k === 'sl' && d.sun === s);
        if (!its.length) f('(b) ' + r + ' "' + it.label + '": no SORT item'); its.forEach(d => { if (T.answer(l.id, d) !== want) f('(b) ' + r + ' "' + it.label + '" gives ' + T.answer(l.id, d) + ', the lesson says ' + want); }); });
      if (x.t === 'sort' && r === 'p7') x.items.forEach(it => { const ob = OB_OF[it.label], want = it.bin === 'S' ? 'shadow' : 'light', its = byFrom(r).filter(d => d.k === 'sb' && d.ob === ob);
        if (!its.length) f('(b) ' + r + ' "' + it.label + '": no SORT item'); its.forEach(d => { if (T.answer(l.id, d) !== want) f('(b) ' + r + ' "' + it.label + '": ' + T.answer(l.id, d) + ' vs ' + want); }); });
      if (x.t === 'spotall' && r === 'p4') x.cells.forEach(cl => { const ob = OB_OF[cl.label], want = cl.ok ? 'shadow' : 'light', its = byFrom(r).filter(d => d.k === 'sb' && d.ob === ob);
        if (!its.length) f('(b) ' + r + ' "' + cl.label + '": no SORT item'); its.forEach(d => { if (T.answer(l.id, d) !== want) f('(b) ' + r + ' "' + cl.label + '": ' + T.answer(l.id, d) + ' vs ' + want); }); });
      if (x.t === 'spotall' && r === 'p5') { if (!byFrom(r).every(d => d.k === 'sp' && T.answer(l.id, d) === 'away')) f('(b) p5: the dark spot falls behind the thing, away from the light'); }
      if (x.t === 'order') { const its = byFrom(r).filter(d => d.k === 'sq'); if (!its.length) f('(b) ' + r + ': no SEQUENCE item'); its.forEach(d => { if (T.answer(l.id, d) !== x.tiles.join(', ')) f('(b) ' + r + ': the order is not the lesson\'s tiles'); }); }
      if (!x.t && x.o) { const rightW = x.o[0], its = byFrom(r); const ok = its.some(d => d.k === 'pr' && (rightW === 'short' ? T.answer(l.id, d) === 'short' : /^long/.test(T.answer(l.id, d))));
        if (!ok) f('(b) ' + r + ' "' + x.q + '" (' + rightW + '): no PREDICT item gives that answer'); }
    });
  });
  /* chapter 1, written and not yet registered */
  const n1 = ch1(rt, ev, f);
  /* (g) the story's spoken lines */
  (T.story || []).forEach(s => { if (words(s) > 6) f('(g) story line "' + s + '" is over 6 words'); });
  if (!fails.length) oks.push('sky garden chapter 1 (A1, A3-A10, not registered): ' + n1 + ' items, each answer re-derived by a second function, the lessons\' answers mapped, 2-9 named targets with one right');
  if (!fails.length) oks.push('sky garden: ' + n + ' items in ' + G.levels.length + ' level(s) (' + G.levels.map(l => l.id).join(', ') + '), each answer re-derived from the sun\'s geometry and equal on the server and the page; ' + nWorld + ' world items with 2-9 named model targets and one right; every lesson practice and check item mapped; why lines 4 words / 2.0 s; spoken lines 6 words; SET 3-5 notches off the answer; Kodesh list kept; masters empty');
  return { fails, oks };
}
module.exports = { server };
if (require.main === module) { const r = server(); r.fails.forEach(x => console.log('FAIL', x)); r.oks.forEach(x => console.log('ok', x)); process.exit(r.fails.length ? 1 : 0); }
