/* v2/app/games/market/game.js: MARKET STREET (seat GAME8, PROMPT-V6 section 2 step 3.5), the game for time, money, measurement,
   geometry and data. Design: docs/v2-all/pieces/market.md. HANDOFF: docs/v2-all/pieces/market-HANDOFF.md.
   STORY: Erev Shabbos. Shmuli and Eli pull Zeidy's wagon down Market Street with his list of errands. Each errand done right rolls the
   wagon on to the next shop and lights its lamp; the last 3 are "before the clock strikes"; the payoff is the street at sunset, every lamp lit.
   THE SKILL IS THE ACTION: he taps the longest ribbon, points the hands of the tower clock and rings its bell, puts coins in the stall's tray.
   THE MISS (RULES 20): what he loves is the wagon rolling on. A miss jolts it back one shop (its lamp goes out) and the errand comes again
   as a new one; about a second, quieter than a right answer. RULES 15: the world shows what was wrong first (the ribbons slide to line up
   and the right one glows; the right hands glow on the clock; the coins count up one by one).
   PICTURES (RULES 17): library paintings g1-market-square-bg, g1-clock-tower-town-bg, g1-shabbos-street-bg, the clock kabc-pic-clock-nohands,
   the real coins g2m-coin-*, and order GAME8-MARKET (seat M5, 2026-12-20): Eli riding in Zeidy's wagon (mkt-eli-wagon), Shmuli's poses
   (think, cheer, oops, pull), the shop fronts (mkt-shopfronts: fruit, ribbons, sign-maker), the ribbon (mkt-ribbon), the cube (mkt-cube),
   the parcels (kabc-pic-gift), the evening street (mkt-street-evening) and Zeidy at his door (mkt-zeidy-door). The signs are the shape
   itself (the math model) cut from the plank picture game-tex-planks. Code draws only light, the clock's hands and the numbers he reads.
   SOUND: /sounds/game-music-city.mp3, /sounds/game-music-boss.mp3, /sounds/game-sfx-step.mp3, /sounds/sfx-bell-2.mp3, /sounds/sfx-coin-1.mp3,
   /sounds/sfx-coin-3.mp3, /sounds/game-sfx-crystal.mp3, /sounds/sfx-streak-3.mp3, /sounds/game-jingle-summit.mp3.
   Money: the stage shows the server's rates as PREVIEW only. Right or wrong: only MARKETBANK.judge says.
   THE HANDOFF (games/half.js): ?skill=<code>&from=lesson opens that lesson's shop; the end card's gold button is "Back to the lesson". */
(function () {
  var B = window.MARKETBANK, S = window.STAGE, K = window.GKIT, ST = window.MKSTREET, $ = function (q) { return document.querySelector(q); };
  var JP = { cup: '/pics/kabc-pic-milk.webp', pint: '/pics/px-milk.webp', quart: '/pics/px-pitcher.webp' }, JA = { cup: 'a glass of milk', pint: 'a bottle of milk', quart: 'a pitcher' };   /* the lesson cap1's glass, bottle and pitcher */
  var HP = { pin: '/pics/px-pin.webp', feather: '/pics/soft-white-feather.webp', melon: '/pics/watermelon-cut-open.webp', pumpkin: '/pics/kabc-pic-pumpkin.webp' };
  var PIC = { square: '/pics/g1-market-square-bg.webp', tower: '/pics/g1-clock-tower-town-bg.webp', street: '/pics/g1-shabbos-street-bg.webp',
    clock: '/pics/kabc-pic-clock-nohands.webp', shmuli: '/pics/mkt-shmuli-think.webp', eli: '/pics/mkt-eli-clap.webp',
    pose: { think: '/pics/mkt-shmuli-think.webp', happy: '/pics/mkt-shmuli-cheer.webp', sad: '/pics/mkt-shmuli-oops.webp' },
    wagon: '/pics/mkt-eli-wagon.webp', pull: '/pics/mkt-shmuli-pull.webp', list: '/pics/mkt-eli-list.webp', gift: '/pics/kabc-pic-gift.webp',
    fronts: '/pics/mkt-shopfronts.webp', ribbon: '/pics/mkt-ribbon.webp', cube: '/pics/mkt-cube.webp', wood: '/pics/game-tex-planks.webp',
    evening: '/pics/mkt-street-evening.webp', dovi: '/pics/bake-bike.webp', door: '/pics/mkt-zeidy-door.webp',
    apple: '/pics/kabc-pic-apple.webp', pear: '/pics/kabc-pic-pear.webp', banana: '/pics/kabc-pic-banana.webp', grape: '/pics/kabc-pic-grapes.webp',
    coin: { p: '/pics/g2m-coin-penny.webp', n: '/pics/g2m-coin-nickel.webp', d: '/pics/g2m-coin-dime.webp', q: '/pics/g2m-coin-quarter.webp' },
    /* THE COUNTER: what he buys sits on the counter with its price tag (library cut-outs) */
    fruit: { 'an apple': ['/pics/kabc-pic-apple.webp'], 'a pear': ['/pics/kabc-pic-pear.webp'], 'a peach': ['/pics/px-peach.webp'], 'a bag of grapes': ['/pics/kabc-pic-grapes.webp'],
      'a plum': ['/pics/px-plum.webp'], 'a banana': ['/pics/kabc-pic-banana.webp'], 'two apples': ['/pics/kabc-pic-apple.webp', '/pics/kabc-pic-apple.webp'] } };
  var SHOP = { ribbon: { bg: PIC.street, alt: 'A stone street with a shop window and a shul' }, clock: { bg: PIC.tower, alt: 'A town square with a tall clock tower' },
    stall: { bg: PIC.square, alt: 'A market square with fruit stalls under striped awnings' }, signs: { bg: PIC.street, alt: 'A stone street with a shop window and a shul' }, final: { bg: PIC.tower, alt: 'The clock tower at dusk: Shabbos is near' }, shelf: { bg: PIC.square, alt: 'A market square with fruit stalls under striped awnings' } };
  var FRONT = { stall: [0, 'The fruit shop'], shelf: [0, 'The fruit shop'], ribbon: [1, 'The ribbon shop'], signs: [2, 'The sign-maker\'s shop'] };
  /* the tower's blank clock face in g1-clock-tower-town-bg (1100x550): centre and radius as parts of the picture */
  var FACE = { x: 0.6425, y: 0.2556, r: 0.043, w: 1100, h: 550 };
  var RUN = 8, FINAL = 3, RUSH = 5;   /* ADOPTED 19:43: the rush errand is the last of mission 2, so its shortcut alley opens the race home (mission 2 keeps its 3 corners) */
  /* GAMES 2.0 (Meir 19:43 ET, ADOPTED 19:43 in GAMES-2-REBUILD.md): every run is three missions, each its own place, tool and goal,
     the shop's skill in each. The stretch that leads to errand i belongs to mission mOf(i - 1). 1 THE SHOP RUN: the market square,
     errands 1-3 at the shop counter (his hands on the ribbons, clock hands, coins, rulers, cups). 2 THE CLOCK-TOWER LANES: the old town,
     a corner on every stretch, the shop's skill picks the way. 3 THE RACE HOME: the street at sunset, the last three errands and the
     race to Zeidy's door. A mission star each for the skill (at most one miss in the errands asked in it, counted by the mission he is in, so a re-asked
     errand after the wagon rolls back counts where he is; at the corners at most one wrong way), never for time. */
  var MISSION = [null,
    { name: 'The Shop Run', bg: '/pics/g1-market-square-bg.webp', go: 'Mission 1: The Shop Run. Load 3 parcels for Zeidy.', ms: ['clean'] },
    { name: 'The Clock-Tower Lanes', bg: '/pics/g1-clock-tower-town-bg.webp', go: 'Mission 2: The Clock-Tower Lanes. Pick the right way at every corner.', ms: ['sure'] },
    { name: 'The Race Home', bg: '/pics/mkt-street-evening.webp', go: 'Mission 3: The Race Home. Steer to the right gate for turbo. Beat Dovi home!', ms: ['pass', 'clean'] }];
  function mOf(at) { return at <= 1 ? 1 : at <= 4 ? 2 : 3; }   /* the stretch after errand at+1 (at -1 = from Zeidy's house to the first shop) */
  /* REV-G-MARKET-6: a star means the words came true. Mission 2 = every corner right; Mission 3 = beat Dovi home. */
  function raceWon() { return !!(R.race && R.race.rival < RUN); }
  function mStar(m) { if (m === 1 && R.picks && R.picks.stall[1] - R.picks.stall[0] > 1) return false; if (m === 3 && R.picks && R.picks.gate[1] && R.picks.gate[0] * 2 < R.picks.gate[1]) return false;   /* G-MARKET DEPTH: the Race Home star needs at least half the turbo gates right, not only speed */ return m === 2 ? R.mCorner[1] > 0 && R.mCorner[1] === R.mCorner[0] && R.mMiss[2] <= 1 : m === 3 ? raceWon() && R.mMiss[3] <= 1 : R.mMiss[m] <= 1; }
  var Q = new URLSearchParams(location.search), FROM = Q.get('from') === 'lesson';
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var STARS = {}; try { STARS = JSON.parse(localStorage.getItem('mk-stars') || '{}'); } catch (e) {}
  var R = null, cur = null, busy = false, seen = false;
  try { seen = localStorage.getItem('mk-seen') === '1'; } catch (e) {}
  var RIGHT = ['Yes! On to the next shop!', 'Done! The wagon rolls on.', 'Right! Zeidy will be happy.', 'Good! Next errand.'];
  var AGAIN = 'You found it. On we go!';
  /* ZOOM AND TRICKS (docs/v2-all/ZOOM-AND-TRICKS.md, HoS 2026-12-18): a first-try right answer within 4 s of the errand showing (the ask is
     spoken first at Levels K-1) zooms: the next errand comes sooner and Eli's wagon does a trick, never the same one twice in a row; every
     4th quick one in a row is a big one (the street swoops past). A slow, careful boy loses nothing; no money for speed (the server pays). */
  var QUICK = 4000, TRICKS = [['hop', 'Hop!'], ['spin', 'Spin!'], ['wheelie', 'Wheelie!'], ['flip', 'Flip!'], ['zip', 'Zoom!']];
  var STREAK = { 3: '3 in a row!', 5: 'On a roll!', 7: 'Super shopper!' };
  var HOW = {
    len: ['Line up the ends at the start.', 'Look at the other ends.', 'The longest goes furthest. The shortest goes least far.'],
    tset: ['The long hand shows the minutes: 12 for o\'clock, 6 for half past.', 'The short hand shows the hour.', 'At half past, the short hand is just past the hour.', 'Tap Long hand or Short hand, then tap a number.'],
    tread: ['Look at the long hand: on 12 is o\'clock, on 6 is half past.', 'Look at the short hand: it shows the hour.', 'At half past, the hour is the number it just passed.'],
    pay: ['Start with the dimes: 10, 20, 30.', 'Then nickels: 5 more each.', 'Then pennies: 1 more each.', 'Stop when you reach the price.'],
    count: ['Biggest first: dimes, then nickels, then pennies.', 'Count on: 10, 20, then 25, then 26, 27.'],
    put: ['Find the apple.', 'Above is up. Below is down.', 'Beside is next to it, on the same shelf.', 'Between has an apple on each side.'],
    units: ['Start at the start of the ribbon.', 'Lay the cubes end to end. No gaps.', 'Stop at the end of the ribbon.'],
    sides: ['Tap your finger on each side, and count.', 'Corners: count where two sides meet.', 'Turning a shape does not change it.'],
    sname: ['Count the sides.', '3 sides: a triangle. 4 sides, all the same: a square.', '4 sides, 2 long and 2 short: a rectangle.', '5 sides: a pentagon. 6 sides: a hexagon.'],
    smake: ['Each corner you add makes one more side.', '3 is a triangle. 4 is a square or a quadrilateral.', '5 is a pentagon. 6 is a hexagon.'],
    graph: ['Count the pictures in each column.', 'Most is the tallest. Fewest is the shortest.', 'How many more: take away the smaller from the bigger.'],
    diff: ['Count the cubes under red.', 'Count the cubes under blue.', 'Red is 9. Blue is 4. Take 4 away from 9.'],
    tset5: ['The long hand shows the minutes. Count by 5s from 12: 5, 10, 15 ...', 'The short hand shows the hour it has passed.', 'Tap Long hand or Short hand, then tap a number.'],
    tread5: ['Count by 5s to the long hand: 5, 10, 15 ...', 'The short hand shows the hour it has just passed.'],
    change: ['Start at the price.', 'Add coins and count up to 100¢.', 'The coins you added are his change.'],
    rread: ['Find where the ribbon starts.', 'Find where it ends.', 'Count the jumps between the marks.'],
    rcut: ['Start at 0.', 'Count the jumps to the number.', 'Tap that mark to cut.'],
    rdiff: ['Read red. Read blue.', 'Red is 9. Blue is 4. Take 4 away from 9.'],
    bar: ['Go to the top of the bar.', 'Look across to the numbers.', 'How many more: take away the smaller from the bigger.'],
    barset: ['Find the number up the side.', 'Tap the square across from it.'],
    qpay: ['Start with the quarters: 25, 50, 75.', 'Then dimes: 10 more each.', 'Then nickels and pennies.', 'Stop when you reach the price.'],
    qcount: ['Start with the quarters: 25, 50, 75.', 'Count on the dimes: 10 more each.', 'Then nickels: 5 more. Then pennies: 1 more.'],
    sname2: ['Count the sides.', '3 sides: a triangle. 4 sides: a quadrilateral.', '5 sides: a pentagon. 6 sides: a hexagon.'],
    graphall: ['Count the pictures in each column.', 'Add all the columns together: 3 + 4 + 2.'],
    gset: ['One picture is one thing sold.', 'Start at the bottom. Count up: 1, 2, 3.', 'Stop at the number sold.'],
    barall: ['Read each bar: look across to the number.', 'Add the bars: 3 + 5 = 8.'],
    jug: ['1 pint is 2 cups. 1 quart is 2 pints.', '1 quart is 4 cups.', 'Add the same number for each one: 2 + 2 + 2.'],
    jugfill: ['1 pint is 2 cups. 1 quart is 4 cups.', 'Count up as you pour: by 2s for bottles, by 4s for pitchers.', 'Stop at the cups the urn needs.'],
    jugmore: ['Count each one in cups.', '1 pint is 2 cups. 1 quart is 4 cups.', 'More cups holds more milk. The same cups: tap The same.'],
    heavy: ['Light things are weighed in ounces or grams.', 'Heavy things are weighed in pounds or kilograms.', 'Look at each thing. Is it light or heavy?']
  };
  /* CHIZUK: the shared praise names what he did ("You found the right coins!") */
  var WHAT = { len: 'the right ribbon', tset: 'the time', tread: 'the time', pay: 'the right coins', count: 'how much he has', put: 'the right spot',
    units: 'how long it is', sides: 'the right sign', sname: 'the shape', smake: 'the shape', graph: 'it on the graph', bar: 'it on the graph',
    barset: 'the bar', diff: 'how much longer', rdiff: 'how much longer', rread: 'the length', rcut: 'the right mark',
    jug: 'the cups', jugfill: 'the cups', jugmore: 'which holds more', heavy: 'the right unit' };
  function howKey(e) { return (e.kind === 'tset' || e.kind === 'tread') && e.m % 30 ? e.kind + '5' : e.kind === 'pay' && e.change ? 'change' :
    e.kind === 'pay' && e.coinset && e.coinset.indexOf('q') >= 0 ? 'qpay' : e.kind === 'count' && e.coins.indexOf('q') >= 0 ? 'qcount' :
    e.kind === 'sname' && (e.g2 || e.opts.indexOf('quadrilateral') >= 0) ? 'sname2' : e.kind === 'graph' && e.q === 'all' ? 'graphall' : e.kind === 'graph' && e.q === 'set' ? 'gset' : e.kind === 'bar' && (e.q === 'two' || e.q === 'all') ? 'barall' : e.kind; }
  /* MKT-DIME: the steps for THIS errand (its price, his coins); the fixed lists stay for every other kind */
  function howFor(e) { return e && e.kind === 'pay' && !e.change ? B.paySteps(e.n, !!e.coinset) : e && e.kind === 'count' ? B.countSteps(e.coins) : HOW[howKey(e)] || []; }
  function hush() { if (K && K.hush) K.hush(); else S.speak(''); }

  /* ---------- the title, the story, the street map ---------- */
  function title(lv) {
    var l = lv && B.by[lv];
    $('#ui').innerHTML = '<div class="mk-title" style="background-image:url(' + PIC.square + ')"><div class="mk-title-in"><h1>Market Street</h1>' +
      '<p>' + (l ? esc(l.name) : 'Do Zeidy\'s errands before Shabbos.') + '</p><button class="mk-gold" id="go">Start</button></div></div>';
    $('#go').onclick = function () { var then = l ? function () { start(lv); } : map; if (K && (!seen || (l && l.boss))) story(then, l && l.boss); else then(); };
  }
  function story(done, boss) {
    $('#ui').innerHTML = '';
    if (boss) return K.opening({ title: 'The last street', music: 'game-music-boss',   /* REV3: the boss street has its own sunset opening */
      scenes: [{ bg: PIC.tower, focus: { x: 64, y: 26, zoom: 1.6 }, alt: 'The clock tower: its hands are near four', line: 'The tower clock is near four. Shabbos is coming!',
          who: [{ pic: PIC.wagon, alt: 'Eli rides in the wagon', side: 'right', h: 40 }] },
        { bg: PIC.evening, alt: 'Market Street at sunset, the lamps coming on', line: 'Every shop one last time. A miss rolls the wagon back two!',
          who: [{ pic: PIC.pull, alt: 'Shmuli pulls the wagon fast', side: 'left', h: 46 }] }],
      onDone: function () { done(); } });
    K.opening({ title: 'Market Street', music: 'game-music-city',
      scenes: [
        { bg: PIC.square, alt: 'A market square with fruit stalls under striped awnings', line: 'It is Friday on Market Street.',
          who: [{ pic: PIC.pull, alt: 'Shmuli pulls Zeidy\'s wagon', side: 'left', h: 46 }] },
        { bg: PIC.door, alt: 'Zeidy smiles at the door of his house', line: 'Zeidy gave Shmuli and Eli a list of errands.',
          who: [{ pic: PIC.list, alt: 'Eli holds up Zeidy\'s list', side: 'left', h: 50 }] },
        { bg: PIC.tower, focus: { x: 64, y: 26, zoom: 1.6 }, alt: 'A town square with a tall clock tower', line: 'Be home before the clock strikes Shabbos!',
          who: [{ pic: PIC.wagon, alt: 'Eli rides in the wagon', side: 'right', h: 40 }] }],
      onDone: function () { seen = true; try { localStorage.setItem('mk-seen', '1'); } catch (e) {} done(); } });
  }
  /* the street map: the shops float on the Royal Road ring (RULES 19: v2/app/royal/ring.js, never a second ring); the front one's name,
     level and stars show under it. No 3D on this device: the same icons as a plain row (the ring's own fallback). */
  var ring = null;
  function map() {
    hush(); if (K) K.music.play('game-music-city'); if (ring) { ring.dispose(); ring = null; }
    var row = B.levels.map(function (l) { var st = STARS[l.id] || 0;
      return '<button class="mk-shop' + (st ? ' done' : '') + '" data-lv="' + l.id + '" aria-label="' + esc(l.name) + '"><i style="background-image:url(' + l.icon + ')"></i>' +
        '<b>' + esc(l.name) + '</b><span class="mk-lv">Level ' + l.level + '</span>' + stars(st) + '</button>'; }).join('');
    $('#ui').innerHTML = '<div class="mk-map" style="background-image:url(' + PIC.square + ')"><canvas class="mk-rcv" id="rcv" aria-hidden="true"></canvas>' +
      '<div class="mk-maphead"><h1>Market Street</h1><p class="mk-sub">' + home() + '</p></div>' +
      '<button class="mk-rarrow l" id="rl" aria-label="Turn left">&#8249;</button><button class="mk-rarrow r" id="rr" aria-label="Turn right">&#8250;</button>' +
      '<div class="mk-rname" aria-live="polite"><b id="rn"></b><span id="rs"></span></div>' +
      '<div class="mk-shops" id="flat">' + row + '</div><button class="mk-plain mk-story" id="again">Watch the story</button></div>';
    [].forEach.call(document.querySelectorAll('.mk-shop'), function (b) { b.onclick = function () { start(b.dataset.lv); }; });
    $('#again').onclick = function () { if (ring) { ring.dispose(); ring = null; } story(map); };
    var here = Math.max(0, B.levels.findIndex(function (l) { return !STARS[l.id]; }));   /* the ring turns to the first shop he has not done */
    var flat = function () { var m = $('.mk-map'); if (m) m.classList.add('noring'); };
    var front = function (i) { var l = B.levels[i]; if (!l) return; $('#rn').textContent = l.name; $('#rs').innerHTML = 'Level ' + l.level + ' ' + stars(STARS[l.id] || 0); };
    front(here);
    var ok = false; try { var c = document.createElement('canvas'); ok = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) {}
    if (!ok) return flat();
    Promise.all([import('../../lib/three.module.min.js'), import('../../royal/ring.js')]).then(function (m) {
      var cv = $('#rcv'); if (!cv) return;
      ring = m[1].createRing(m[0], cv, { bg: PIC.square, items: B.levels.map(function (l) { return { name: l.name, pic: l.icon }; }), start: here,
        open: function (i) { var l = B.levels[i]; if (!l) return; if (ring) { ring.dispose(); ring = null; } start(l.id); }, front: front, lost: flat });
      $('#rl').onclick = function () { ring && ring.turn(-1); }; $('#rr').onclick = function () { ring && ring.turn(1); };
    }).catch(function (e) { if (window.console) console.warn('ring', e); flat(); });
  }
  function stars(st) { return '<span class="mk-st">' + [1, 2, 3].map(function (i) { return '<em class="' + (i <= st ? 'on' : '') + '">★</em>'; }).join('') + '</span>'; }
  /* progress he keeps (GREAT-GAMES 8): every shop finished lights its lamp on the street */
  function home() { var n = 0, st = 0; B.levels.forEach(function (l) { if (STARS[l.id]) { n++; st += STARS[l.id]; } });
    var pk = 0; try { pk = +localStorage.getItem('mk-parcels') || 0; } catch (e) {}
    return '<b>' + n + '</b> of ' + B.levels.length + ' shops done · <b>' + st + '</b> ★' + (pk ? ' · <img class="mk-pkic" src="' + PIC.gift + '" alt=""> <b>' + pk + '</b> parcels brought to Zeidy' : ''); }

  /* MARKET-1 note 1 (movement): Zeidy's wagon (the painted mkt-eli-wagon, Eli riding) rolls on to the next shop with a bounce,
     and rocks back when a miss rolls it back one shop. */
  var lastDone = 0;
  /* MARKET-1 note 2 (suspense): the Shabbos clock at the end of the street. Its hands move toward candle-lighting with every
     errand done (2 o'clock to 6 o'clock); in the last 3 errands it glows and swings. It never takes money or time from him. */
  var SCLOCK = '<span class="mk-sclock" id="sclock" role="img" aria-label="The clock: Shabbos is coming"><svg viewBox="-20 -20 40 40" aria-hidden="true">' +
    '<image href="' + PIC.clock + '" x="-20" y="-20" width="40" height="40"/>' +
    '<line id="sc-h" x1="0" y1="0" x2="0" y2="-8" stroke="#2e1d0e" stroke-width="3" stroke-linecap="round"/>' +
    '<line id="sc-m" x1="0" y1="0" x2="0" y2="-13" stroke="#2e1d0e" stroke-width="2" stroke-linecap="round"/><circle r="2" fill="#b86b00"/></svg><b class="mk-sc-tag" id="sctag"></b></span>';
  /* MARKET-1-FIX notes (3G): the street answers each errand. A wrapped parcel drops into the wagon, and the clock
     comes forward for a moment: "3 more errands!". */
  var PK = [0, 150, 220, 300, 90, 40, 260, 180];   /* each parcel's paper a different colour: hue turns of the one painted gift */
  function load(drop) { var l = document.getElementById('load'); if (!l) return;
    l.innerHTML = Array.apply(null, Array(Math.min(R.done, RUN))).map(function (x, k) {
      return '<img class="mk-pk' + (drop && k === R.done - 1 ? ' drop' : '') + (R.gold.indexOf(k) >= 0 ? ' gold' : '') + '" src="' + PIC.gift + '" alt="" style="--h:' + PK[k % PK.length] + 'deg;left:' + (4 + (k % 4) * 13) + 'px;bottom:' + (30 + Math.floor(k / 4) * 13) + 'px">'; }).join(''); }
  function clockPop() { var c = document.getElementById('sclock'), t = document.getElementById('sctag'), n = RUN - R.done; if (!c || !t || n <= 0) return;
    t.textContent = n + (n === 1 ? ' more errand!' : ' more errands!'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
    clearTimeout(c._t); c._t = setTimeout(function () { c.classList.remove('pop'); }, 1700); }
  function sclock() { var f = R.done / RUN, hr = 2 + 4 * f, h = document.getElementById('sc-h'), m = document.getElementById('sc-m');
    if (h) h.setAttribute('transform', 'rotate(' + (hr * 30) + ')'); if (m) m.setAttribute('transform', 'rotate(' + ((hr % 1) * 360 + 360 * Math.floor(4 * f)) + ')'); }
  /* ---------- the run ---------- */
  function start(lv) {
    var l = B.by[lv]; if (!l) return map(); if (ring) { ring.dispose(); ring = null; }
    S.mount({ grower: { label: 'Errands', slots: RUN }, key: 'market' });
    lastDone = 0;
    R = { lv: lv, l: l, done: 0, firsts: 0, misses: 0, final: false, k: 0, quick: 0, trick: -1, tricks: 0, gold: [], rushed: false,
      race: { rival: -0.65, secs: 0, apples: 0, bumps: 0 }, boost: 0, short: false, lane: 1, drove: false, turbo: 0, corners: 0, cornersRight: 0, missions: 0, paused: false, mNow: 0, mMiss: [0, 0, 0, 0], mCorner: [0, 0], picks: { stall: [0, 0], gate: [0, 0] }, pickMissed: false };   /* G-MARKET: the race to Zeidy's door (drive.js) */
    if (window.MKDRIVE) window.MKDRIVE.reset();
    var sh = SHOP[l.shop];
    $('#ui').innerHTML = '<div class="mk-play mk-s-' + l.shop + '" id="play">' +
      '<div class="mk-scene" id="scene"><img class="mk-paint" id="paint" src="' + sh.bg + '" alt="' + esc(sh.alt) + '"><div class="mk-dusk" id="dusk"></div>' + (l.shop === 'clock' || l.boss ? '<svg class="mk-tower" id="tower" viewBox="-50 -50 100 100" aria-hidden="true"></svg>' : '') +
      (FRONT[l.shop] ? '<i class="mk-front" id="front" role="img" aria-label="' + FRONT[l.shop][1] + '" style="background-image:url(' + PIC.fronts + ');background-position:' + FRONT[l.shop][0] * 50 + '% 0"><b class="mk-glint"></b></i>' : '') + '</div>' +
      '<div class="mk-top"><div id="hud"></div><div class="mk-road" id="road" aria-label="The street">' + Array.apply(null, Array(RUN)).map(function (x, i) { return '<i class="mk-lamp" data-i="' + i + '"></i>'; }).join('') +
      '<img class="mk-dovi" id="dovi" src="' + PIC.dovi + '" alt="Dovi on his bike">' + '<span class="mk-wagon" id="wagon" role="img" aria-label="Eli rides in Zeidy\'s wagon"><span class="mk-load" id="load"></span><img class="mk-eliw" src="' + PIC.wagon + '" alt=""></span>' + SCLOCK + '</div></div>' +
      '<div class="mk-guide"><img class="mk-shmuli" id="shmuli" src="' + PIC.pose.think + '" alt="Shmuli"><span class="mk-bub" id="bub"></span></div>' +
      '<img class="mk-walker" id="walker" src="' + PIC.pull + '" alt="">' +
      '<div class="mk-card" id="card"></div>' +
      '<button type="button" class="mk-pz" id="pz" aria-label="Pause: take a break">Pause</button></div>';
    (function (pl) { if (pl) pl.addEventListener('scroll', function () { if (pl.scrollLeft || pl.scrollTop) { pl.scrollLeft = 0; pl.scrollTop = 0; } }); })($('#play'));   /* G-MARKET DEPTH: the play box never scrolls (old browsers without overflow: clip) */
    if (ST) { ST.reset(); ST.pile(0, RUN); }
    $('#pz').onclick = function () { pause(true); };
    place(); road(); hud();
    if (l.boss) { R.final = true; $('#play').classList.add('mk-final', 'mk-boss'); if (K) K.music.play('game-music-boss'); S.banner('<b>Before the clock strikes!</b> Every shop, one last time.'); say('Zeidy is waiting! Every shop once more, before the tower strikes four.', 'think'); }
    else { if (K) K.music.play('game-music-city'); S.banner('<b>' + esc(l.name) + '.</b>'); }
    dovi(R.race.rival);
    setTimeout(function () { drive(-1, next); }, 1500);   /* the run starts at Zeidy's house: Shmuli runs to the first shop */
  }
  /* where the tower's clock face is on the screen, whatever the crop (object-fit: cover) */
  function place() {
    var t = $('#tower'), p = $('#paint'); if (!t || !p) return; var r = p.getBoundingClientRect(), k = Math.max(r.width / FACE.w, r.height / FACE.h);
    var ox = (r.width - FACE.w * k) / 2, oy = (r.height - FACE.h * k) / 2, rad = FACE.r * FACE.w * k;
    t.style.left = (r.left + ox + FACE.x * FACE.w * k - rad) + 'px'; t.style.top = (r.top + oy + FACE.y * FACE.h * k - rad) + 'px'; t.style.width = t.style.height = 2 * rad + 'px';
  }
  function road() {
    [].forEach.call(document.querySelectorAll('.mk-lamp'), function (m, i) { m.classList.toggle('on', i < R.done); });
    var w = $('#wagon'); if (w) { w.style.setProperty('--p', R.done / RUN);
      if (R.done !== lastDone) { var dir = R.done > lastDone ? 'go' : 'back'; w.classList.remove('go', 'back'); void w.offsetWidth; w.classList.add(dir);
        clearTimeout(w._t); w._t = setTimeout(function () { w.classList.remove('go', 'back'); }, dir === 'go' ? 850 : 400); }
      load(R.done > lastDone); if (R.done > lastDone) clockPop();
      lastDone = R.done; }
    sclock();
    var d = $('#dusk'); if (d) d.style.opacity = R.l.boss ? 0.3 + R.done / RUN * 0.4 : Math.min(0.45, R.done / RUN * 0.45);   /* the day goes toward Shabbos; on the last street night falls */
    if (R.l.boss) tower(R.done >= RUN ? { hour: 4, min: 12 } : { hour: 3, min: 4 + R.done });   /* REV2: the tower's hands creep toward four as he works */
    else if (R.l.shop !== 'clock') { var pt = $('#paint'); if (pt) pt.style.transform = 'scale(1.08) translateX(' + ((0.5 - R.done / RUN) * 5).toFixed(2) + '%)'; }   /* REV2: the street pans as the wagon moves on */
  }
  function note2(t) { var b = $('#bub'); if (b && t) b.textContent = (b.textContent ? b.textContent + ' ' : '') + t; }
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); } if (K) K.music.level(S.streak); }
  function say(line, mood) { var b = $('#bub'), f = $('#shmuli'); if (!b) return; b.textContent = line; b.classList.remove('on'); if (line) { void b.offsetWidth; b.classList.add('on'); }
    if (f) { f.className = 'mk-shmuli ' + (mood || ''); var src = PIC.pose[mood] || PIC.pose.think; if (f.getAttribute('src') !== src) f.setAttribute('src', src); } }

  /* REVIEW ONLY WHAT HE LEARNED (Meir 2026-12-22: clock questions after Coins are fine as review, so say so, and only when he has had it):
     the earlier shop comes back when its lesson's check was passed on this device (tl2-day 'learn', written by the lesson stage) or he has
     stars from that shop; its card says which lesson it is from. */
  var FROM = { long: 'long and short', clock: 'clock', coins: 'coins', where: 'where is it', meas: 'measuring', shp: 'shapes', graph: 'graph',
    time1: 'clock', money1: 'coins', money2: 'change', cap1: 'cups and pints', len1: 'inches', len2: 'centimeters', geo1: 'shapes', data1: 'graph' };
  function learned(l) { var d = {}; try { d = JSON.parse(localStorage.getItem('tl2-day') || '{}') || {}; } catch (x) {}
    return !!((d[l.lesson] || {}).learn || STARS[l.id]); }
  function next(forced, mode) {   /* K1-MARKET: forced = this errand, mode = 'watch' | 'together' (the pre-reader street) */
    if (!preOn()) hush(); busy = false; preHand(null);   /* REV-K1-MARKET MUST-1: on the pre-reader street the line he is hearing finishes (the next one waits) */ var pl = $('#play'); if (pl) pl.classList.remove('mk-missing');
    if (R.done >= RUN) return end();
    if (!R.final && R.done >= RUN - FINAL) { R.final = true; $('#play').classList.add('mk-final'); if (K) K.music.play('game-music-boss');
      S.banner(innerWidth < 600 ? '<b>Three more!</b>' : '<b>Three more errands</b> before the clock strikes!'); }
    var e = forced || B.make(R.lv, R.done), rv = null;
    /* REV-K1-MARKET SHOULD: his first own errand after Watch me and Together is a NEW example (not either one), a different ask when there is one */
    if (!forced && R.preLast) { var pl2 = R.preLast; R.preLast = null; e = preNew(pl2[0].kind, pl2, e); }
    /* F1 (UPGRADE 2026-12-20, earlier skills come back): errands 3 and 7 come from the shop before this one (the final streets already mix them all) */
    if (!forced && !R.l.boss && (R.done === 2 || R.done === 6)) { var ls = B.levels.filter(function (x) { return !x.boss; }), at = ls.indexOf(R.l);
      if (at > 0 && learned(ls[at - 1])) { rv = ls[at - 1]; e = rv.make(3 + Math.floor(Math.random() * 5)); } }   /* only a skill he has learned (else today's skill again) */
    /* SOMETHING NEW (GREAT-GAMES 7): errand 4 is a Rush errand: Eli points, the card goes gold; right the first time, a golden parcel */
    if (!forced && preWant(e)) return next(e, 'watch');   /* K1-MARKET: a new kind of errand is shown first, then done together */
    var rush = !mode && R.done === RUSH && !R.rushed;
    cur = { pre: mode || '', e: e, missed: false, seq: ++R.k, a: null, t0: Date.now(), how: false, rush: rush, rev: rv ? rv.id : null, key: howKey(e) };
    if (!mode) S.item();
    var card = $('#card');
    var remind = rv ? 'Remember the ' + (FROM[String(rv.lesson).split('/')[1]] || 'last') + ' lesson?' : '';
    card.innerHTML = (remind ? '<p class="mk-from">' + remind + '</p>' : '') + '<div class="mk-ask">' + (mode ? '<span class="mk-premode">' + (mode === 'watch' ? '\u{1F440} Watch me' : '\u{1F91D} Together') + '</span>' : '') + '<h2>' + esc(e.ask) + '</h2><button class="mk-say" aria-label="Hear it again">🔊</button></div>' + body(e);
    wire(e, card);
    card.classList.toggle('mk-rushcard', rush);
    if (mode) { card.classList.remove('mk-in'); void card.offsetWidth; card.classList.add('mk-in'); card.querySelector('.mk-say').onclick = function () { S.speak(e.ask); }; return mode === 'watch' ? preWatch(e) : preTogether(e); }
    (preOn() ? preQuiet : function (f) { f(); })(function () { S.speak((remind ? remind + ' ' : '') + e.ask); }); say(rush ? (ST && !(K && K.still && K.still()) ? 'A goat on the road! Get it right to leap over!' : 'A rush errand! Get it right for a golden parcel!') : R.done === RUN - 1 ? 'Last errand! Zeidy is at the door!' : rv ? 'Zeidy needs one from ' + rv.name.replace(/^The /, 'the ').replace(/:.*$/, '') + ' too.' : e.change ? 'Eli needs his change.' : e.kind === 'pay' ? 'Zeidy wants ' + e.what + '.' : R.done ? 'Next errand!' : 'Zeidy\'s first errand!'); preIdle();
    if (rush && ST) ST.goatIn();
    if (rush) { R.rushed = true; if (K) K.sound('sfx-bell-1', 0.5); }   /* no banner: it covered the question (M5-REV1); Shmuli says it and the card goes gold */
    card.querySelector('.mk-say').onclick = function () { S.speak(e.ask); };
    card.classList.remove('mk-in'); void card.offsetWidth; card.classList.add('mk-in');
    if (R.l.shop === 'clock' && e.kind === 'tread') tower({ hour: e.h, min: B.MP(e.m) });
  }

  /* ---------- the errands: what he sees and handles ---------- */
  var COL = [140, 0, 255];   /* hue turns of the painted blue ribbon: red, blue, green */
  /* M5-REV1 (skill is the action): number answers are typed on the keypad, never picked from three; "what time" is typed too */
  function usesPad(e) { return e.kind === 'count' || e.kind === 'diff' || e.kind === 'rread' || e.kind === 'rdiff' || e.kind === 'tread' || e.kind === 'jug' ||
    ((e.kind === 'graph' || e.kind === 'bar') && e.q !== 'most' && e.q !== 'fewest' && e.q !== 'set'); }
  function body(e) { var h = body0(e); if (!usesPad(e)) return h;
    var i = h.lastIndexOf('<div class="mk-picks">'); if (i >= 0) h = h.slice(0, i);
    var u = e.kind === 'count' ? '¢' : e.kind === 'rread' || e.kind === 'rdiff' ? ' ' + UN(e) : e.kind === 'jug' ? ' ' + B.JS[e.to] : '';
    return h + '<div class="mk-pad"><div class="mk-pvrow"><output class="mk-pv" id="pv" data-u="' + esc(u) + '"></output><button class="mk-key mk-back" id="pback" aria-label="Rub out">⌫</button></div>' +
      '<div class="mk-keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (k) { return '<button class="mk-key" data-k="' + k + '">' + k + '</button>'; }).join('') + '</div>' +
      '<button class="mk-gold" id="padok">Done</button></div>'; }
  function padShow(t, e) { return e.kind === 'tread' ? (t.length < 3 ? (t || '_') + ':__' : t.length === 3 ? t[0] + ':' + t.slice(1) : t.slice(0, 2) + ':' + t.slice(2)) : (t || '?'); }
  function body0(e) {
    if (e.kind === 'len') return '<div class="mk-ribbons"><i class="mk-start" aria-hidden="true"></i>' + e.lens.map(function (n, i) {
      return '<button class="mk-rib" data-v="' + i + '" aria-label="Ribbon ' + (i + 1) + '"><span style="--h:' + COL[i] + 'deg;--len:' + n + ';--off:' + e.offs[i] + '"></span></button>'; }).join('') + '</div>';
    if (e.kind === 'tset') return '<div class="mk-clockwrap">' + clock() + '</div><div class="mk-hands"><button class="mk-hand on" data-h="min">Long hand</button><button class="mk-hand" data-h="hour">Short hand</button></div>' +
      '<button class="mk-gold" id="ring">Ring the bell</button>';
    if (e.kind === 'tread') return '<div class="mk-clockwrap">' + clock() + '</div><div class="mk-picks">' + e.opts.map(function (o) { return '<button class="mk-pick" data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div>';
    if (e.kind === 'pay' && e.purse) return counter(e);
    if (e.kind === 'pay') return '<div class="mk-tray" id="tray" aria-label="The tray"><span class="mk-traynote">Tap a coin to put it in.</span></div>' +
      '<div class="mk-bank">' + (e.coinset || ['d', 'n', 'p']).map(function (c) { return '<button class="mk-coin c-' + c + '" data-c="' + c + '" aria-label="' + B.CN[c] + '"><img src="' + PIC.coin[c] + '" alt=""><span>' + B.CV[c] + '¢</span></button>'; }).join('') + '</div>' +
      '<button class="mk-gold" id="paybtn">Pay</button>';
    if (e.kind === 'count') return '<div class="mk-hand-coins" id="hc">' + e.coins.map(function (c) { return '<span class="mk-hc c-' + c + '"><img src="' + PIC.coin[c] + '" alt="' + B.CN[c] + '"><em></em></span>'; }).join('') + '</div>' +
      '<div class="mk-picks">' + e.opts.map(function (o) { return '<button class="mk-pick" data-v="' + o + '">' + o + '¢</button>'; }).join('') + '</div>';
    if (e.kind === 'put') { var cells = ''; for (var i = 0; i < 9; i++) { var ap = e.apples.indexOf(i) >= 0, sl = e.slots.indexOf(i) >= 0;
        cells += ap ? '<span class="mk-cell ap"><img src="' + PIC.apple + '" alt="An apple"></span>' : sl ? '<button class="mk-cell sl" data-v="' + i + '" aria-label="An empty spot"></button>' : '<span class="mk-cell no"></span>'; }
      return '<div class="mk-shelfrow"><img class="mk-pear" id="pear" src="' + PIC.pear + '" alt="The pear"><div class="mk-shelf">' + cells + '</div></div>'; }
    if (e.kind === 'units') return '<div class="mk-ruler"><i class="mk-start" aria-hidden="true"></i><div class="mk-rib one"><span style="--h:0deg;--len:' + e.n + ';--off:0"></span></div>' +
      '<div class="mk-cubes" id="cubes"></div></div><div class="mk-hands"><button class="mk-hand" id="less" aria-label="Take a cube off">−</button><button class="mk-hand mk-add" id="more">+ cube</button></div><button class="mk-gold" id="done">Done</button>';
    if (e.kind === 'diff') return '<div class="mk-ruler"><i class="mk-start" aria-hidden="true"></i>' + [[e.a, 140], [e.b, 0]].map(function (r) {
        return '<div class="mk-rib one"><span style="--h:' + r[1] + 'deg;--len:' + r[0] + ';--off:0"></span></div><div class="mk-cubes">' + cubes(r[0]) + '</div>'; }).join('') + '</div>' +
      '<div class="mk-picks">' + e.opts.map(function (o) { return '<button class="mk-pick" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div>';
    if (e.kind === 'sides') return '<div class="mk-signs">' + e.shapes.map(function (x, i) { return '<button class="mk-sign" data-v="' + i + '" aria-label="Sign ' + (i + 1) + '">' + poly(x) + '</button>'; }).join('') + '</div>';
    if (e.kind === 'smake') return '<div class="mk-signs one"><span class="mk-sign big" id="mksign"></span></div><div class="mk-hands"><button class="mk-hand" id="cless" aria-label="One corner less">−</button><span class="mk-cn" id="cn"></span><button class="mk-hand mk-add" id="cmore">+ corner</button></div><button class="mk-gold" id="mkok">Make the sign</button>';
    if (e.kind === 'sname') return '<div class="mk-signs one"><span class="mk-sign big">' + poly(e.shape) + '</span></div><div class="mk-picks">' + e.opts.map(function (o) { return '<button class="mk-pick mk-word" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div>';
    if (e.kind === 'graph') { var fr = ['apple', 'pear', 'banana', 'grape'], FRS = ['apples', 'pears', 'bananas', 'grapes'];
      var cols = e.v.map(function (n, i) { var m = '', j;
        if (e.q === 'set' && i === e.i) { for (j = 1; j <= 9; j++) m += '<button class="mk-gcell" data-v="' + j + '" aria-label="Up to ' + j + '"><img src="' + PIC[fr[i]] + '" alt=""></button>'; return '<div class="mk-col set"><div class="mk-marks">' + m + '</div><b>' + FRS[i] + '</b></div>'; }
        for (j = 0; j < n; j++) m += '<img src="' + PIC[fr[i]] + '" alt="">'; return '<div class="mk-col"><div class="mk-marks">' + m + '</div><b>' + FRS[i] + '</b></div>'; }).join('');
      if (e.q === 'set') return '<div class="mk-graph" aria-label="A picture graph of what sold">' + cols + '</div><p class="mk-rnote">Tap the top picture.</p>';
      var picks = (e.q === 'most' || e.q === 'fewest') ? e.opts.map(function (o, i) { return '<button class="mk-pick mk-fruit" data-v="' + o + '"><img src="' + PIC[fr[FRS.indexOf(o)]] + '" alt="">' + o + '</button>'; }).join('')
        : e.opts.map(function (o) { return '<button class="mk-pick" data-v="' + o + '">' + o + '</button>'; }).join('');
      return '<div class="mk-graph" aria-label="A picture graph of what sold">' + cols + '</div><div class="mk-picks">' + picks + '</div>'; }
    if (e.kind === 'rread') return ruler(e, false, [{ s: e.s, n: e.n, h: 0 }]) + pickRow(e.opts, ' ' + UN(e));
    if (e.kind === 'rcut') return '<div class="mk-rcut">' + ruler(e, true, [{ s: 0, n: e.max, h: 0, roll: true }]) + '</div><p class="mk-rnote">Tap the mark where you cut.</p>';
    if (e.kind === 'rdiff') return ruler(e, false, [{ s: 0, n: e.a, h: 140 }, { s: 0, n: e.b, h: 0 }]) + pickRow(e.opts, ' ' + UN(e));
    if (e.kind === 'jug') return '<div class="mk-jugs">' + jugs(e.from, e.k) + '</div>' + pickRow(e.opts, ' ' + B.JS[e.to]);
    if (e.kind === 'jugmore') return '<div class="mk-picks mk-jm">' + e.o.map(function (x, i) { return '<button class="mk-pick" data-v="' + i + '"><span class="mk-jugs">' + jugs(x.u, x.k) + '</span><b>' + x.k + ' ' + (x.k === 1 ? x.u : B.JS[x.u]) + '</b></button>'; }).join('') +
      '<button class="mk-pick mk-word" data-v="same">The same</button></div>';
    if (e.kind === 'jugfill') return '<div class="mk-urn"><div class="mk-jugs" id="poured"></div><b class="mk-urnlabel">The urn: ' + e.cups + ' cups. Each ' + (e.w === 'pint' ? 'bottle is 1 pint.' : 'pitcher is 1 quart.') + '</b></div>' +
      '<div class="mk-hands"><button class="mk-hand" id="jless" aria-label="Take one out">−</button><span class="mk-cn" id="jn"></span><button class="mk-hand mk-add" id="jmore">+ ' + (e.w === 'pint' ? 'bottle' : 'pitcher') + '</button></div><button class="mk-gold" id="jok">Done</button>';
    if (e.kind === 'heavy') return '<div class="mk-picks mk-jm">' + e.items.map(function (x, i) { return '<button class="mk-pick" data-v="' + i + '"><img class="mk-heavy" src="' + x.pic + '" alt=""><b>' + esc(x.w) + '</b></button>'; }).join('') + '</div>';
    if (e.kind === 'bar' || e.kind === 'barset') return bars(e) + (e.kind === 'bar' ? pickRow(e.opts, '') : '');
    return '';
  }
  /* Level 2 (seat M5): the ruler is a number line (a plain helper: marks and numbers); the ribbon on it is the painted mkt-ribbon */
  function jugs(u, k) { var h = ''; for (var i = 0; i < k; i++) h += '<img src="' + JP[u] + '" alt="' + JA[u] + '">'; return h; }
  function UN(e) { return e.u === 'in' ? 'in' : 'cm'; }
  function pickRow(o, u) { return '<div class="mk-picks">' + o.map(function (x) { return '<button class="mk-pick" data-v="' + x + '">' + x + esc(u) + '</button>'; }).join('') + '</div>'; }
  function ruler(e, tap, ribs) {
    var t = ''; for (var i = 0; i <= e.max; i++) t += (tap && i > 0 ? '<button class="mk-tk" data-v="' + i + '" aria-label="Cut at ' + i + '"' : '<span class="mk-tk"') + ' style="--i:' + i + '"><em>' + i + '</em></' + (tap && i > 0 ? 'button' : 'span') + '>';
    return '<div class="mk-rule" style="--max:' + e.max + '">' + ribs.map(function (r) { return '<div class="mk-rrib' + (r.roll ? ' roll' : '') + '"><span style="--h:' + r.h + 'deg;--s:' + r.s + ';--n:' + r.n + '"></span></div>'; }).join('') +
      '<div class="mk-rbar"><b class="mk-run">' + (e.u === 'in' ? 'inches' : 'centimeters') + '</b>' + t + '</div></div>'; }
  /* the bar graph (a chart: plain helper bars over the fruit pictures); barset: he taps the square his bar reaches */
  var BC = ['#d94b3d', '#6aa84f', '#e8b923', '#7b4fa8'];
  function bars(e) { var fr = ['apple', 'pear', 'banana', 'grape'], FRS = ['apples', 'pears', 'bananas', 'grapes'], ax = '';
    for (var y = 9; y >= 1; y--) ax += '<span>' + y + '</span>';
    return '<div class="mk-bars" aria-label="A bar graph of what sold"><div class="mk-bax">' + ax + '</div>' + e.v.map(function (n, i) {
      var set = e.kind === 'barset' && i === e.i, cells = '';
      if (set) for (var y = 9; y >= 1; y--) cells += '<button class="mk-bcell" data-v="' + y + '" aria-label="Up to ' + y + '"></button>';
      return '<div class="mk-bcol' + (set ? ' set' : '') + '"><div class="mk-bstack">' + (set ? cells : '<i class="mk-bfill" style="--v:' + n + ';--c:' + BC[i] + '"></i>') + '</div><img src="' + PIC[fr[i]] + '" alt=""><b>' + FRS[i] + '</b></div>'; }).join('') + '</div>'; }
  /* a sign of the shape: the wood is light and shading only (a stand-in until the sign pictures come: HANDOFF "Stand-ins") */
  var PID = 0;
  function poly(x) { var id = 'mkw' + (++PID);
    return '<svg viewBox="0 0 100 100"><defs><pattern id="' + id + '" patternUnits="userSpaceOnUse" width="100" height="100"><image href="' + PIC.wood + '" width="100" height="100" preserveAspectRatio="xMidYMid slice"/></pattern></defs>' +
      '<polygon style="fill:url(#' + id + ')" points="' + x.pts.map(function (p) { return p.join(','); }).join(' ') + '"/></svg>'; }
  function cubes(n) { var h = ''; for (var i = 0; i < n; i++) h += '<img class="mk-cube" src="' + PIC.cube + '" alt="">'; return h; }
  /* the hand clock: the painted clock (no hands), its 12 numbers to tap, and the two hands (light lines, RULES 17) */
  function clock() {
    var nums = ''; for (var i = 1; i <= 12; i++) { var a = i * Math.PI / 6; nums += '<button class="mk-num" data-n="' + i + '" style="left:' + (50 + 29 * Math.sin(a)).toFixed(1) + '%;top:' + (50 - 29 * Math.cos(a)).toFixed(1) + '%">' + i + '</button>'; }
    return '<div class="mk-clock"><img src="' + PIC.clock + '" alt="A round clock">' + nums +
      '<svg viewBox="-50 -50 100 100" class="mk-svg"><g class="mk-ghost" id="ghost"><line id="gh" x1="0" y1="0" x2="0" y2="-20"/><line id="gm" x1="0" y1="0" x2="0" y2="-31"/></g>' +
      '<line class="mk-hh" id="hh" x1="0" y1="4" x2="0" y2="-20"/><line class="mk-mh" id="mh" x1="0" y1="5" x2="0" y2="-31"/><circle r="3.2" class="mk-pin"/></svg></div>';
  }
  function ang(hour, min) { return { h: ((hour % 12) + (min % 12) / 12) * 30, m: (min % 12) * 30 }; }   /* min: the number the long hand is on (12 = :00) */
  function hands(a, ids) { var g = ang(a.hour, a.min); ids = ids || ['hh', 'mh'];
    var hh = document.getElementById(ids[0]), mh = document.getElementById(ids[1]); if (hh) hh.style.transform = 'rotate(' + g.h + 'deg)'; if (mh) mh.style.transform = 'rotate(' + g.m + 'deg)'; }
  /* the tower clock in the painting shows the same time as his clock */
  function tower(a) { var t = $('#tower'); if (!t) return; if (!a) a = cur && cur.a; if (!a) { t.innerHTML = ''; return; } var g = ang(a.hour, a.min);
    var ln = t.querySelectorAll('line');
    if (ln.length === 2) { ln[0].style.transform = 'rotate(' + g.h + 'deg)'; ln[1].style.transform = 'rotate(' + g.m + 'deg)'; return; }   /* the hands swing round (the CSS turns them) */
    t.innerHTML = '<line x1="0" y1="0" x2="0" y2="-24" style="transform:rotate(' + g.h + 'deg)"/><line x1="0" y1="0" x2="0" y2="-36" style="transform:rotate(' + g.m + 'deg)" class="m"/><circle r="4"/>'; }

  function wire(e, card) {
    if (usesPad(e)) { cur.typed = ''; var pv = card.querySelector('#pv'), sh = function () { pv.textContent = padShow(cur.typed, e) + (cur.typed ? pv.dataset.u : ''); };
      [].forEach.call(card.querySelectorAll('.mk-key[data-k]'), function (b) { b.onclick = function () { if (busy || cur.typed.length >= (e.kind === 'tread' ? 4 : 3)) return; cur.typed += b.dataset.k; sh(); if (K) K.sound('game-sfx-click', 0.35); }; });
      card.querySelector('#pback').onclick = function () { if (busy) return; cur.typed = cur.typed.slice(0, -1); sh(); };
      card.querySelector('#padok').onclick = function () { if (busy) return; if (!cur.typed) { say('Type your answer first.'); return; }
        answer(e.kind === 'tread' ? padShow(cur.typed, e) : cur.typed, card.querySelector('#pv')); };
      sh(); }
    if (e.kind === 'smake') { cur.n = 3; var draw = function () { $('#mksign').innerHTML = poly(B.reg(cur.n)); $('#cn').textContent = cur.n + ' corners'; };
      $('#cmore').onclick = function () { if (busy || cur.n >= 8) return; cur.n++; draw(); if (K) K.sound('game-sfx-click', 0.4); };
      $('#cless').onclick = function () { if (busy || cur.n <= 3) return; cur.n--; draw(); };
      $('#mkok').onclick = function () { answer(cur.n, $('#mksign')); }; draw(); }
    [].forEach.call(card.querySelectorAll('[data-v]'), function (b) { b.onclick = function () { answer(e.kind === 'len' ? +b.dataset.v : b.dataset.v, b); }; });
    if (e.kind === 'tset' || e.kind === 'tread') {
      if (e.kind === 'tset') {   /* both hands start away from the answer, so he moves both */
        var sh = ((e.h + 3 + Math.floor(Math.random() * 6)) % 12) + 1; if (sh === e.h || sh === e.h % 12 + 1) sh = (e.h + 6) % 12 + 1;
        cur.a = { hour: sh, min: (B.MP(e.m) + 5) % 12 + 1 }; cur.hand = 'min';
        [].forEach.call(card.querySelectorAll('.mk-hand'), function (b) { b.onclick = function () { cur.hand = b.dataset.h; [].forEach.call(card.querySelectorAll('.mk-hand'), function (x) { x.classList.toggle('on', x === b); }); }; });
        [].forEach.call(card.querySelectorAll('.mk-num'), function (b) { b.onclick = function () { if (busy) return; cur.a[cur.hand] = +b.dataset.n; hands(cur.a); if (K) K.sound('game-sfx-click', 0.4); }; });
        $('#ring').onclick = function () { if (busy) return; if (!R.l.boss) tower(); answer({ hour: cur.a.hour, min: cur.a.min }, $('#ring')); };
        hands(cur.a); if ($('#tower') && !$('#tower').innerHTML) tower();   /* the tower keeps the last time until he rings the bell (REV3 note): then it swings to his */
      } else { [].forEach.call(card.querySelectorAll('.mk-num'), function (b) { b.disabled = true; }); hands({ hour: e.h, min: B.MP(e.m) }); }
    }
    if (e.kind === 'graph' && e.q === 'set') [].forEach.call(card.querySelectorAll('.mk-gcell'), function (b) { b.onclick = function () { if (busy) return; var v = +b.dataset.v;
      [].forEach.call(card.querySelectorAll('.mk-gcell'), function (c) { c.classList.toggle('on', +c.dataset.v <= v); }); answer(v, b); }; });
    if (e.kind === 'barset') [].forEach.call(card.querySelectorAll('.mk-bcell'), function (b) { b.onclick = function () { if (busy) return; var v = +b.dataset.v;
      [].forEach.call(card.querySelectorAll('.mk-bcell'), function (c) { c.classList.toggle('on', +c.dataset.v <= v); c.style.setProperty('--c', BC[e.i]); }); answer(v, b); }; });
    if (e.kind === 'rcut') [].forEach.call(card.querySelectorAll('.mk-tk'), function (b) { b.onclick = function () { if (busy) return; var r = card.querySelector('.mk-rrib span'); if (r) r.style.setProperty('--n', +b.dataset.v); if (K) K.sound('game-sfx-carve', 0.4); answer(+b.dataset.v, b); }; });
    if (e.kind === 'jugfill') { cur.n = 0; var jd = function () { $('#poured').innerHTML = cur.n ? jugs(e.w, cur.n) : '<span class="mk-traynote">Tap + to pour.</span>'; $('#jn').textContent = cur.n + (e.w === 'pint' ? (cur.n === 1 ? ' bottle' : ' bottles') : (cur.n === 1 ? ' pitcher' : ' pitchers')); };
      $('#jmore').onclick = function () { if (busy || cur.n >= 8) return; cur.n++; jd(); if (K) K.sound('game-sfx-click', 0.4); };
      $('#jless').onclick = function () { if (busy || !cur.n) return; cur.n--; jd(); };
      $('#jok').onclick = function () { if (busy) return; if (!cur.n) { say('Pour some in first.'); return; } answer(cur.n, $('#poured')); }; jd(); }
    if (e.kind === 'put') [].forEach.call(card.querySelectorAll('.mk-cell.sl'), function (b) { b.onclick = function () { if (busy) return; b.innerHTML = '<img src="' + PIC.pear + '" alt="The pear">'; var pr = $('#pear'); if (pr) pr.style.visibility = 'hidden'; answer(+b.dataset.v, b); }; });
    if (e.kind === 'units') { cur.n = 0; var draw = function () { $('#cubes').innerHTML = cubes(cur.n); };
      $('#more').onclick = function () { if (busy || cur.n >= 12) return; cur.n++; draw(); if (K) K.sound('game-sfx-click', 0.4); };
      $('#less').onclick = function () { if (busy || !cur.n) return; cur.n--; draw(); };
      $('#done').onclick = function () { if (!cur.n) { say('Lay some cubes first.'); return; } answer(cur.n, $('#done')); }; }
    if (e.kind === 'pay' && e.purse) { cur.tray = []; cur.t0c = 0;
      [].forEach.call(card.querySelectorAll('.mk-pc'), function (b) { b.onclick = function () { if (busy || cur.tallying || b.classList.contains('gone')) return; cur.tray.push(+b.dataset.i); flyCoin(b, true); trayDraw2(); if (K) K.sound('sfx-coin-1', 0.45); }; });
      $('#paybtn').onclick = function () { if (busy || cur.tallying) return; if (!cur.tray.length) { say('Put coins on the counter first.'); return; } tally(e, $('#paybtn')); };
    } else if (e.kind === 'pay') {
      cur.tray = [];
      [].forEach.call(card.querySelectorAll('.mk-coin'), function (b) { b.onclick = function () { if (busy || cur.tray.length >= 12) return; cur.tray.push(b.dataset.c); trayDraw(); if (K) K.sound('sfx-coin-1', 0.45); }; });
      $('#paybtn').onclick = function () { if (!cur.tray.length) { say('Put coins in the tray first.'); return; } answer(cur.tray.slice(), $('#paybtn')); };
    }
  }
  /* ---------- THE COUNTER (G-MARKET-5, 2026-12-25; GAME-DEPTH-AUDIT Market L1 'shop hands place real coins'; catalog 001 002 038 029 044 047 084 085) ----------
     The fruit and its price tag sit on the counter; under it, Eli's own coins (e.purse, from the bank: one way to make the price and two more).
     He moves coins onto the counter and back (a tap). Pay: the shopkeeper counts them on, biggest first, a number over each coin; then the judge.
     Right: the fruit goes into the wagon. Too much or not enough: the total stays on the counter in red and the miss card says why. */
  function counter(e) {
    var tag = e.change ? '<span class="mk-ptag big">It costs ' + e.price + '¢</span><span class="mk-ptag big">Eli gave $1</span>' : '<span class="mk-ptag">' + e.n + '¢</span>',
      goods = e.change ? '' : (PIC.fruit[e.what] || []).map(function (u) { return '<img class="mk-good" src="' + u + '" alt="' + esc(e.what) + '">'; }).join('');
    return '<div class="mk-counter"><div class="mk-goods" id="goods">' + goods + tag + '</div>' +
      '<div class="mk-tray mk-ctop" id="tray" aria-label="The counter"><span class="mk-traynote">' + (e.change ? 'Count up from ' + e.price + '¢ to $1.' : 'Tap Eli\'s coins to put them here.') + '</span></div><div class="mk-sum" id="mksum" aria-live="polite"></div></div>' +
      '<div class="mk-purse" id="purse" aria-label="Eli\'s coins">' + e.purse.map(function (c, i) {
        return '<button class="mk-coin mk-pc c-' + c + '" data-c="' + c + '" data-i="' + i + '" aria-label="' + B.CN[c] + ', ' + B.CV[c] + ' cents"><img src="' + PIC.coin[c] + '" alt=""><span>' + B.CV[c] + '¢</span></button>'; }).join('') + '</div>' +
      '<button class="mk-gold" id="paybtn">' + (e.change ? 'Give change' : 'Pay') + '</button>';
  }
  function still() { return !!(K && K.still && K.still()); }
  /* a coin slides from where it was to where it goes (no slide in Calm) */
  function flyCoin(from, toCounter) { if (still()) return; var t = toCounter ? $('#tray') : null, r = from.getBoundingClientRect(); if (!t) return;
    var q = t.getBoundingClientRect(), g = document.createElement('img'); g.src = from.querySelector('img').src; g.className = 'mk-flycoin'; g.alt = '';
    g.style.left = r.left + 'px'; g.style.top = r.top + 'px'; g.style.width = r.width * 0.8 + 'px'; document.body.appendChild(g);
    requestAnimationFrame(function () { g.style.transform = 'translate(' + (q.left + q.width / 2 - r.left - r.width / 2) + 'px,' + (q.top + q.height / 2 - r.top - r.height / 2) + 'px) scale(.8)'; g.style.opacity = '0.2'; });
    setTimeout(function () { g.remove(); }, 380); }
  function trayDraw2() {
    var e = cur.e, t = $('#tray'); if (!t) return;
    [].forEach.call(document.querySelectorAll('.mk-pc'), function (b) { b.classList.toggle('gone', cur.tray.indexOf(+b.dataset.i) >= 0); b.disabled = cur.tray.indexOf(+b.dataset.i) >= 0; });
    t.innerHTML = cur.tray.length ? cur.tray.map(function (i, k) { var c = e.purse[i]; return '<button class="mk-tc c-' + c + '" data-k="' + k + '" aria-label="Take back a ' + B.CN[c] + '"><img src="' + PIC.coin[c] + '" alt=""><em></em></button>'; }).join('')
      : '<span class="mk-traynote">' + (e.change ? 'Count up from ' + e.price + '¢ to $1.' : 'Tap Eli\'s coins to put them here.') + '</span>';
    [].forEach.call(t.querySelectorAll('.mk-tc'), function (b) { b.onclick = function () { if (busy || cur.tallying) return; cur.tray.splice(+b.dataset.k, 1); trayDraw2(); }; });   /* catalog 084: a coin goes back with one tap */
    var s = $('#mksum'); if (s) { s.textContent = ''; s.className = 'mk-sum'; }
  }
  /* Pay: the shopkeeper counts on, biggest coin first (the way the lesson teaches), one number over each coin; then the judge decides */
  function tally(e, btn) {
    cur.tallying = true; var t0 = Date.now();
    /* REV-G-MARKET-COUNTER: change is counted UP from the price, smallest coin first (g2-math/money2): 45, 50, 75, 100 */
    var up = !!e.change; cur.tray.sort(function (a, b) { return up ? B.CV[e.purse[a]] - B.CV[e.purse[b]] : B.CV[e.purse[b]] - B.CV[e.purse[a]]; }); trayDraw2();
    var coins = cur.tray.map(function (i) { return e.purse[i]; }), els = document.querySelectorAll('#tray .mk-tc'), run = up ? e.price : 0, k = 0, gap = still() ? 0 : Math.round(330 / (window.GKIT_SPEED || 1));
    var step = function () {
      if (k < coins.length) { run += B.CV[coins[k]]; var x = els[k]; if (x) { x.querySelector('em').textContent = run; x.classList.add('on'); } if (K && gap) K.sound('sfx-coin-1', 0.35); k++; return gap ? setTimeout(step, gap) : step(); }
      var goal = up ? 100 : e.n, s = $('#mksum'), ok = run === goal; if (s) { s.textContent = (up && ok ? '$1' : run + '¢') + (ok ? '' : run > goal ? ': too much' : ': not enough'); s.className = 'mk-sum ' + (ok ? 'ok' : 'no'); }
      cur.tallying = false; if (cur.t0) cur.t0 += Date.now() - t0;   /* the count is the shopkeeper's time, not his */
      if (ok && !still()) { [].forEach.call(document.querySelectorAll('#goods .mk-good'), function (g) { g.classList.add('mk-bought'); }); if (K) K.sound('sfx-coin-stack-1', 0.5); }
      answer(coins, btn);
    };
    step();
  }
  function trayDraw() {
    var t = $('#tray'); var order = cur.tray.map(function (c, i) { return { c: c, i: i }; });
    t.innerHTML = order.length ? order.map(function (o) { return '<button class="mk-tc c-' + o.c + '" data-i="' + o.i + '" aria-label="Take out a ' + B.CN[o.c] + '"><img src="' + PIC.coin[o.c] + '" alt=""></button>'; }).join('') : '<span class="mk-traynote">Tap a coin to put it in.</span>';
    [].forEach.call(t.querySelectorAll('.mk-tc'), function (b) { b.onclick = function () { if (busy) return; cur.tray.splice(+b.dataset.i, 1); trayDraw(); }; });
  }

  /* ---------- right and wrong ---------- */
  /* ---------- THE RUN (drive.js, G-MARKET): between shops he steers Shmuli down the street and races Dovi ---------- */
  function dovi(p) { var d = $('#dovi'); if (d) d.style.setProperty('--p', Math.max(0, Math.min(RUN, p)) / RUN); }
  function drive(at, then) {
    var DR = window.MKDRIVE; if (!DR || !R || !$('#play')) return then();
    var card = $('#card'); if (card) card.innerHTML = '';
    var short = R.short; R.boost = 0; R.short = false;
    var run = R;
    /* GAMES 2.0 THE CORNER (corner.js): every other stretch forks at a corner where this shop's skill picks the way */
    /* G-MARKET-5 (2026-12-25; REV-G-MARKET-G2 SHOULD '6 of 8 stretches have no skill'): a corner every other stretch (4 of the 8, not 2);
       the home stretch stays a plain race to Zeidy's door */
    var m = mOf(at), M = MISSION[m], fresh = m !== R.mNow; R.mNow = m;
    var corner = !short && window.MKCORNER ? window.MKCORNER.make(R.lv) : null;   /* ADOPTED 19:43: a corner on every stretch of mission 2 */
    /* G-MARKET DEPTH: the skill drives every mission: mission 1 a stall of Zeidy's parcels (pick the one on his list), mission 3 a turbo gate (the right post charges a turbo) */
    var cmode = m === 1 ? 'stall' : m === 3 ? 'gate' : 'corner', again = !!(R.pickMissed && corner); R.pickMissed = false;
    if (fresh) { if (!preOn()) S.banner('<b>Mission ' + m + ':</b> ' + esc(M.name)); if (K) K.sound('sfx-bell-1', 0.4); }   /* K1-MARKET: a K boy does not read it, and on a phone it covered the corner ask (K1-AUDITION 3a SHOULD-4) */
    DR.run({ k: Math.max(0, at + 1), run: RUN, bg: M.bg, mission: m, mline: fresh ? M.go : '', ms: M.ms, boost: 0, short: short, turbo: R.turbo, corner: corner, cmode: cmode, again: again, bell: raceWins() > 0, springs: missionsAll() >= 5, newSprings: missionsAll() >= 5 && !seenSprings(), final: R.final || at >= RUN - FINAL - 1, rival: R.race.rival, at: at, home: at >= RUN - 1,
      speed: window.GKIT_SPEED || 1, pre: preOn(), preDemo: preOn() && !preSeen('corner'), first: !R.drove && !seenDrive(), lvl2: /^m2-/.test(R.lv), lane: R.lane, onTick: function (r) { dovi(r.rival); } },
      function (res) { if (R !== run) return; R.turbo = res.turbo || 0; if (res.corner && res.corner.demo) { preMark('corner'); res.corner = null; }   /* K1-MARKET: the Watch me corner counts for nothing */
        if (res.corner && res.corner.mode !== 'corner') { var pk = R.picks[res.corner.mode]; pk[1]++; if (res.corner.ok) pk[0]++; else R.pickMissed = true; }
        else if (res.corner) { R.corners++; if (res.corner.ok) R.cornersRight++; R.mCorner[1]++; if (res.corner.ok) R.mCorner[0]++; }
        if (missionsAll() >= 5) try { localStorage.setItem('mk-springs', '1'); } catch (x) {}
        if (res.mission && res.mission.done) { R.missions++; try { localStorage.setItem('mk-missions', String(missionsAll() + 1)); } catch (x) {} }
        R.race.rival = res.rival; R.race.secs += res.secs; R.race.apples += res.apples; R.race.bumps += res.bumps; R.lane = res.lane;
        R.drove = true; try { localStorage.setItem('mk-drove', '1'); } catch (x) {} dovi(res.rival); then(); });
  }
  function missionsAll() { try { return +localStorage.getItem('mk-missions') || 0; } catch (x) { return 0; } }
  function seenSprings() { try { return localStorage.getItem('mk-springs') === '1'; } catch (x) { return true; } }
  function raceWins() { var b = {}; try { b = JSON.parse(localStorage.getItem('mk-race') || '{}') || {}; } catch (x) {} return Object.keys(b).reduce(function (t, k) { return t + ((b[k] || {}).wins || 0); }, 0); }
  function seenDrive() { try { return localStorage.getItem('mk-drove') === '1'; } catch (x) { return false; } }
  function answer(a, el) {
    if (cur && cur.pre) return preAnswer(a, el);   /* K1-MARKET: Watch me and Together are never scored or sent */
    if (busy) return; busy = true;
    var v = B.judge(cur.e, a);   /* THE JUDGE decides, never the screen */
    if (v.ok) {
      el && el.classList && el.classList.add('mk-ok'); S.right(el, { what: WHAT[cur.e.kind] || 'it' }); if (!cur.missed) R.firsts++;
      if (K) { K.sound(R.l.shop === 'clock' ? 'sfx-bell-2' : R.l.shop === 'stall' ? 'sfx-coin-3' : 'game-sfx-crystal', 0.6); setTimeout(function () { K.sound('game-sfx-step', 0.4); }, 300); }
      if (cur.rush && !cur.missed) { R.gold.push(R.done); S.banner('<b>Golden parcel!</b>'); if (K) K.sound('game-sfx-crystal', 0.7); }
      var leap = cur.rush && !cur.missed && ST && ST.goat;
      R.done++; road(); hud();
      if (ST) { ST.right({ first: !cur.missed, done: R.done, milestone: !cur.missed && STREAK[S.streak] ? S.streak : 0 }); ST.pile(R.done, RUN); }
      try { localStorage.setItem('mk-parcels', String((+localStorage.getItem('mk-parcels') || 0) + 1)); } catch (x) {}
      if (K && !cur.missed && S.streak > 1) K.sound(S.streak > 4 ? 'sfx-combo-6' : 'sfx-combo-1', 0.3 + 0.05 * Math.min(4, S.streak));   /* the library has combo 1 and 6 only (review: 2-5 were missing) */   /* the streak climbs in sound */
      var lamp = document.querySelector('.mk-lamp[data-i="' + (R.done - 1) + '"]'); if (lamp) { lamp.classList.add('flare'); }
      var wk = $('#walker'); if (wk) { wk.classList.remove('go', 'hop'); void wk.offsetWidth; wk.classList.add('go'); }   /* M5-REV1: Shmuli pulls the wagon down the street itself */
      var fr = $('#front'); if (fr) { fr.classList.remove('yes'); void fr.offsetWidth; fr.classList.add('yes'); }   /* the shop in the street answers (3G's note for a 5) */
      say(cur.missed ? AGAIN : RIGHT[R.done % RIGHT.length], 'happy');
      var zoom = !cur.missed && !cur.how && Date.now() - cur.t0 < QUICK;
      if (zoom) { R.quick++; if (!leap) trick(R.quick % 4 === 0); } else R.quick = 0;   /* the goat leap is its own trick */
      if (!cur.missed && STREAK[S.streak]) { S.banner('<b>' + STREAK[S.streak] + '</b>'); if (K) K.sound('sfx-streak-3', 0.5); }
      var p = $('#play'); p.classList.remove('mk-roll'); void p.offsetWidth; p.classList.add('mk-roll');
      /* GAMES 2.0 (HoS 2:46 PM): no automatic boost. A first-try errand without How to do it BANKS a turbo (at most 2); he fires it himself on
         the street (T or the Turbo button) when he wants it. How fast he answered never counts. */
      if (!cur.missed && !cur.how && R.turbo < 2) { R.turbo++; note2(R.turbo === 2 ? 'Two turbos saved!' : 'Turbo saved for the street!'); }
      if (cur.rush && !cur.missed) R.short = true;   /* the rush errand right the first time opens the shortcut through the alley */
      setTimeout(function () { drive(R.done - 1, next); }, cur.missed ? 1400 : zoom ? 600 : 1100);
    } else {
      cur.missed = true; R.misses++; R.mMiss[R.mNow || 1]++; S.wrong(el); hud();
      if (ST) ST.miss();   /* the top parcel tumbles off; a goat on the road bumps the wagon */
      R.done = Math.max(0, R.done - (R.l.boss ? 2 : 1)); road(); if (ST) ST.pile(R.done, RUN);   /* the wagon jolts back one shop (two on the last street, REV2/REV3: the clock is against him); its lamps go out */
      var w = $('#play'); w.classList.remove('mk-jolt'); void w.offsetWidth; w.classList.add('mk-jolt');
      say('', 'sad');   /* one line of words on a miss (RULES 15): the bar's */
      setTimeout(function () { show(v, a); }, 250);
    }
  }
  /* a trick: Eli's wagon on the road moves (a movement of the picture already there, RULES 17), and its name pops up beside it */
  function trick(big) {
    var w = $('#wagon'); if (!w) return; var i; do { i = Math.floor(Math.random() * TRICKS.length); } while (i === R.trick); R.trick = i; R.tricks++;
    var t = TRICKS[i]; w.classList.remove('tk-hop', 'tk-spin', 'tk-wheelie', 'tk-flip', 'tk-zip'); void w.offsetWidth; w.classList.add('tk-' + t[0]);
    var n = document.createElement('span'); n.className = 'mk-trick' + (big ? ' big' : ''); n.textContent = big ? 'Super ' + t[1].toLowerCase() : t[1];
    var r = w.getBoundingClientRect(); n.style.left = Math.min(innerWidth - 150, r.right + 8) + 'px'; n.style.top = (r.top + 4) + 'px'; document.body.appendChild(n);
    setTimeout(function () { n.remove(); }, 1000);
    if (K) K.sound('game-sfx-sparkle', 0.5);
    var wk = $('#walker'); if (wk) { wk.classList.remove('hop'); void wk.offsetWidth; wk.classList.add('go', 'hop'); }   /* REV2: the trick is on the big Shmuli-and-wagon in the street too */
    if (big) { var p = $('#play'); p.classList.remove('mk-swoop'); void p.offsetWidth; p.classList.add('mk-swoop'); }
  }
  /* RULES 15: the world shows what was wrong, then one short line; Got it brings a new errand of the same kind */
  function show(v, a) {
    var e = cur.e, line = 'That is not it. Look again.';
    if (e.kind === 'len') { var card = $('#card'); card.classList.add('mk-lined');   /* the ribbons slide to line up at the start: now he sees it */
      var r = card.querySelector('.mk-rib[data-v="' + v.right + '"]'); if (r) r.classList.add('mk-glow');
      line = e.trap ? 'Line up the ends first!' : (e.most ? 'That one is not the longest.' : 'That one is not the shortest.'); }
    if (e.kind === 'tset') { var g = $('#ghost'); hands(v.right, ['gh', 'gm']); if (g) g.classList.add('on'); line = 'The hands go where they glow.'; }
    if (e.kind === 'tread') { var t = document.querySelector('.mk-pick[data-v="' + v.right + '"]'); if (t) t.classList.add('mk-glow'); line = 'The long hand tells the minutes. Where is it?'; }
    if (e.kind === 'pay') { line = e.change ? 'You gave ' + v.have + '¢. Count up from ' + e.price + '¢ to 100¢.' : 'You paid ' + v.have + '¢. That is ' + (v.have > e.n ? 'too much' : 'not enough') + ' for ' + e.n + '¢.'; }
    if (e.kind === 'rread' || e.kind === 'rdiff' || e.kind === 'bar') { var rp = document.querySelector('.mk-pick[data-v="' + v.right + '"]'); if (rp) rp.classList.add('mk-glow');
      line = e.kind === 'rread' ? (e.s ? 'It starts at ' + e.s + ', not 0. Count the jumps.' : 'Read the mark at the end.') : e.kind === 'rdiff' ? 'Red is ' + e.a + '. Blue is ' + e.b + '. Take ' + e.b + ' away from ' + e.a + '.' : e.q === 'more' ? 'Count from the top of the short one to the top of the tall one.' : 'Look across from the top of the bar.'; }
    if (e.kind === 'rcut') { var rt = document.querySelector('.mk-tk[data-v="' + v.right + '"]'); if (rt) rt.classList.add('mk-glow'); line = 'Start at 0 and count the jumps.'; }
    if (e.kind === 'jug') line = '1 ' + e.from + ' is ' + (B.JV[e.from] / B.JV[e.to]) + ' ' + B.JS[e.to] + '. Add ' + (B.JV[e.from] / B.JV[e.to]) + ' for each ' + e.from + '.';
    if (e.kind === 'jugfill') { line = v.have < e.n ? 'Not full yet. Count the cups.' : 'Too much: the urn spills over!'; var pp = $('#poured'); if (pp) pp.classList.add('mk-glow'); }
    if (e.kind === 'jugmore' || e.kind === 'heavy') { var jp = document.querySelector('.mk-pick[data-v="' + v.right + '"]'); if (jp) jp.classList.add('mk-glow'); line = e.kind === 'jugmore' ? 'Count each one in cups. Then look which has more.' : (e.h ? 'Heavy things are weighed in pounds or kilograms.' : 'Light things are weighed in ounces or grams.'); }
    if (e.kind === 'barset') { var bc = document.querySelector('.mk-bcell[data-v="' + v.right + '"]'); if (bc) bc.classList.add('mk-glow'); line = 'Count up the side from 0.'; }
    if (e.kind === 'count') { var run = 0; [].forEach.call(document.querySelectorAll('.mk-hc'), function (s, i) { run += B.CV[e.coins[i]]; var x = run; setTimeout(function () { s.querySelector('em').textContent = x; s.classList.add('on'); }, i * 160); });
      var c = document.querySelector('.mk-pick[data-v="' + v.right + '"]'); if (c) c.classList.add('mk-glow'); line = 'Count on, biggest first.'; }
    if (e.kind === 'put') { v.right.forEach(function (c) { var b = document.querySelector('.mk-cell[data-v="' + c + '"]'); if (b) b.classList.add('mk-glow'); });
      line = e.w === 'between' ? 'Between has an apple on each side.' : e.w === 'beside' ? 'Beside is next to it.' : e.w === 'above' ? 'Above is up.' : 'Below is down.'; }
    if (e.kind === 'units') { line = v.have < e.n ? 'Not to the end yet.' : 'Past the end of the ribbon.'; var c = $('#cubes'); if (c) c.classList.add('mk-glow'); }
    if (e.kind === 'sides') { var sg = document.querySelector('.mk-sign[data-v="' + v.right + '"]'); if (sg) sg.classList.add('mk-glow'); line = 'Count the ' + e.what + 's of each sign.'; }
    if (e.kind === 'graph' && e.q === 'set') { var gc = document.querySelector('.mk-gcell[data-v="' + v.right + '"]'); if (gc) gc.classList.add('mk-glow'); line = 'Count the pictures from the bottom: 1, 2, 3 ...'; }
    else if (e.kind === 'sname' || e.kind === 'graph') { var gp = document.querySelector('.mk-pick[data-v="' + v.right + '"]'); if (gp) gp.classList.add('mk-glow'); line = e.kind === 'sname' ? 'Count the sides.' : e.q === 'more' ? 'Count from the top of the short one to the top of the tall one.' : 'Count the pictures again.'; }
    if (e.kind === 'diff') { var dp = document.querySelector('.mk-pick[data-v="' + v.right + '"]'); if (dp) dp.classList.add('mk-glow'); line = 'Take the short one away from the long one.'; }
    if (usesPad(e)) { var pv = $('#pv'); if (pv) { pv.textContent = String(v.right) + (pv.dataset.u || ''); pv.classList.add('mk-glow'); } }
    if (e.kind === 'smake') line = 'Count the corners: a ' + e.name + ' has ' + e.n + '.';
    var pl = $('#play'); if (pl && innerWidth >= 760) pl.classList.add('mk-missing');   /* the card lifts above the bar, so he sees what glows */
    /* TEACH, PRACTICE, DEEPEN (HoS 2026-12-20): the same mistake twice in a run sends him back to the teaching for it before the next errand */
    var key = howKey(e); R.mk = R.mk || {}; R.mk[key] = (R.mk[key] || 0) + 1;
    var go = R.mk[key] >= 2 ? (preOn() && PREK[e.kind] ? function () { R.mk[key] = 0; R.taught = (R.taught || 0) + 1; R.preAgain = e.kind; next(); }   /* (REV-K1-MARKET SHOULD: no half-teach message here; nothing hears it) K1-MARKET: shown, not a list (K1-AUDITION 3a SHOULD-3) */
      : function () { R.mk[key] = 0; teachAgain(key, e); }) : function () { next(); };
    if (K) K.miss({ line: line, at: innerWidth < 760 ? 'top' : undefined, howTo: function (h) { why(h); }, onGo: go });
    else go();
  }
  function teachAgain(key, e) {
    var st = howFor(e), d = document.createElement('div'); d.className = 'mk-why mk-again';
    d.innerHTML = '<div><h3>Let us learn it again</h3><p class="mk-againline">You missed this kind two times. Here is how.</p><ol>' + st.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><button class="mk-gold">Got it</button></div>';
    document.body.appendChild(d); S.speak('Let us learn it again. ' + st.join(' '));
    if (FROM) try { window.parent.postMessage({ type: 'half-teach', game: 'market', skill: R.l.skill, kind: key }, location.origin); } catch (x) {}   /* for the shared send-back (F4): the lesson may reopen its teaching */
    R.taught = (R.taught || 0) + 1;
    d.querySelector('button').onclick = function () { d.remove(); hush(); next(); };
  }
  function why(h) {
    cur.how = true; var st = howFor(cur.e), d = document.createElement('div'); d.className = 'mk-why';
    d.innerHTML = '<div><h3>How to do it</h3><ol>' + st.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><button class="mk-gold">Got it</button></div>';
    document.body.appendChild(d); S.speak(st.join(' '));
    d.querySelector('button').onclick = function () { d.remove(); hush(); if (h) h.close(false); else next(); };
  }

  /* ---------- K1-MARKET: THE PRE-READER STREET (K1-GAME-OVERHAUL.md; audit docs/v2-all/k1-audition/MARKET.md) ----------
     On the Kindergarten shops (the ribbon shop, the fruit shelf), or any shop with ?pre=1 (?pre=0 turns it off), nothing has to be read:
     - WATCH ME: the first ribbon errand and the first shelf errand on this device (and after the same mistake twice): the ribbons slide to
       the start line, the hand taps the right one / carries the pear to its place, and the voice says what it did. Muted, it still moves.
     - TOGETHER: then a new errand of that kind with the hand on the right place; a wrong tap costs nothing ("Find the hand."), a right one
       goes on ("Now you do it."). Neither is scored, sent, paid or moves the wagon.
     - his own errands as for every boy; 12 s with no tap: the ask again and every choice pulses (never only the right one).
     - the corners (drive.js, o.pre): the how-to is said with the ask; 10 s waiting: the ask again and every sign pulses; the first corner on
       this device is a Watch me (the hand, then the wagon steers itself), not counted. No mission banner over the corner ask. */
  var PREQ = new URLSearchParams(location.search).get('pre'), PREK = { len: 1, put: 1, units: 1 };
  function preOn() { return PREQ === '1' || (PREQ !== '0' && !!(R && R.l && R.l.level === 'K')); }
  /* REV-K1-MARKET SHOULD: once per sitting (sessionStorage), not per device: a second K boy on a shared Chromebook gets his own Watch me */
  function preSeen(k) { try { return sessionStorage.getItem('mk-pre-' + k) === '1'; } catch (x) { return true; } }
  function preMark(k) { try { sessionStorage.setItem('mk-pre-' + k, '1'); } catch (x) {} }
  function preWant(e) { if (!preOn() || !PREK[e.kind]) return false; if (R.preAgain === e.kind) return true; R.preRan = R.preRan || {}; return !preSeen(e.kind) && !R.preRan[e.kind]; }
  function preHand(el) { var h = document.getElementById('mkphand'); if (!el) { if (h) h.remove(); return; }
    if (!h) { h = document.createElement('div'); h.id = 'mkphand'; h.className = 'mk-phand tap'; h.setAttribute('aria-hidden', 'true'); document.body.appendChild(h); }
    var r = el.getBoundingClientRect(); h.style.left = Math.round(r.left + r.width / 2) + 'px'; h.style.top = Math.round(r.top + r.height * 0.55) + 'px'; }
  function preRight(e) { var v = B.judge(e, -12345); return v.right; }
  function preEl(e) { if (e.kind === 'units') { var n = cur.n | 0; return $(n < e.n ? '#more' : n > e.n ? '#less' : '#done'); }   /* the cubes: + until the end, then Done */
    var rt = preRight(e); return e.kind === 'len' ? document.querySelector('#card [data-v="' + rt + '"]') : document.querySelector('#card .mk-cell[data-v="' + [].concat(rt)[0] + '"]'); }
  function preSaid(e) { if (e.kind === 'units') return 'Cubes end to end, right to the end. ' + e.n + ' cubes.';
    return e.kind === 'len' ? (e.trap ? 'I line up the ends. ' : 'I look at the ends. ') + (e.most ? 'This one is the longest.' : 'This one is the shortest.')
    : 'The pear goes ' + e.w + (e.w === 'between' ? ' the apples.' : ' the apple.'); }
  function preQuiet(fn) { var seq = cur && cur.seq; if (S.whenQuiet) S.whenQuiet(function () { if (cur && cur.seq === seq && R) fn(); }, 0, 9000); else fn(); }   /* REV-K1-MARKET MUST-1: wait for the line he is hearing */
  function preLater(ms, fn) { var seq = cur && cur.seq; setTimeout(function () { if (cur && cur.seq === seq && R) fn(); }, ms); }
  function preWatch(e) {
    busy = true; R.preRan = R.preRan || {}; R.preRan[e.kind] = 1; R.preWatched = e; var again = R.preAgain === e.kind; R.preAgain = null; say(again ? 'Let me show you.' : 'Watch me!', 'think');
    preQuiet(function () { S.speakThen((again ? 'Let me show you. ' : 'Watch me. ') + e.ask, function () {
      var card = $('#card'); if (e.kind === 'len' && card) card.classList.add('mk-lined');   /* the ribbons slide to the start line */
      if (e.kind === 'units') return preCubes(e);
      var pear = document.getElementById('pear'); if (e.kind === 'put' && pear) preHand(pear);
      preLater(1100, function () { var t = preEl(e); preHand(t);
        preLater(1100, function () { if (!t) return; if (e.kind === 'put') { t.innerHTML = '<img src="' + PIC.pear + '" alt="The pear">'; if (pear) pear.style.visibility = 'hidden'; }
          t.classList.add('mk-glow'); if (K) K.sound('game-sfx-crystal', 0.5);
          S.speakThen(preSaid(e), function () { preHand(null); preMark(e.kind); preLater(500, function () { next(preSame(e), 'together'); }); }, { min: 1600 }); }); }); }, { min: 1200 }); });
  }
  function preCubes(e) {   /* Watch me lay the cubes: the hand taps + once a cube, end to end, then Done */
    preHand($('#more')); cur.n = 0;
    (function one() { preLater(cur.n ? 520 : 900, function () { if (cur.n < e.n) { cur.n++; var c = $('#cubes'); if (c) c.innerHTML = cubes(cur.n); if (K) K.sound('game-sfx-click', 0.4); return one(); }
      preHand($('#done')); var c2 = $('#cubes'); if (c2) c2.classList.add('mk-glow'); if (K) K.sound('game-sfx-crystal', 0.5);
      S.speakThen(preSaid(e), function () { preHand(null); preMark(e.kind); preLater(500, function () { next(preSame(e), 'together'); }); }, { min: 1600 }); }); })();
  }
  /* a new example of the same kind, not any of `not`: some shops deal the same errand for the same turn (the shelf), so nearby turns are tried too;
     a different ask first, then any new one (REV-K1-MARKET SHOULD: a new example each time) */
  function preNew(kind, not, fallback) { var sig = function (x) { return JSON.stringify(x); }, ns = not.map(sig), ok = null;
    for (var t = 0; t < 60; t++) { var x = B.make(R.lv, (R.done + (t < 12 ? t : Math.floor(Math.random() * 8))) % 8); if (!x || x.kind !== kind || ns.indexOf(sig(x)) >= 0) continue;
      if (not.every(function (p) { return p.ask !== x.ask; })) return x; if (!ok) ok = x; }
    return ok || fallback; }
  function preSame(e) { return preNew(e.kind, [e], B.make(R.lv, R.done)); }
  function preTogether(e) {
    busy = true; say('Now you, with my help.', 'think');
    if (e.kind === 'units') { var card = $('#card'); if (card) card.addEventListener('click', function () { setTimeout(function () { if (cur && cur.e === e && cur.pre === 'together' && !busy) preHand(preEl(e)); }, 0); }); }   /* the hand moves on as he lays each cube */
    busy = false;   /* REV-K1-MARKET-2 NIT: a tap while it is said counts (no silent ignore); the hand comes when the line is said */
    S.speakThen('Now you, with my help. ' + e.ask, function () { if (cur && cur.e === e && cur.pre === 'together' && !busy) preHand(preEl(e)); }, { min: 900 });
  }
  function preAnswer(a, el) {
    if (busy || cur.pre !== 'together') return; busy = true; var e = cur.e, v = B.judge(e, a);
    if (v.ok) { if (el && el.classList) el.classList.add('mk-ok'); preHand(null); if (K) K.sound('game-sfx-crystal', 0.5); say('Yes!', 'happy');
      R.preLast = [R.preWatched || e, e]; S.speakThen('Yes! Now you do it.', function () { next(); }, { min: 900 }); return; }
    if (e.kind === 'put' && el) { el.innerHTML = ''; var pr = document.getElementById('pear'); if (pr) pr.style.visibility = ''; }
    if (el && el.classList) { el.classList.remove('mk-no'); void el.offsetWidth; el.classList.add('mk-no'); }
    var no = e.kind === 'units' ? (v.have < e.n ? 'Not to the end yet.' : 'Past the end.') + ' Find the hand.' : 'That is not it. Find the hand.';
    say('Find the hand.', 'think');
    S.speakThen(no, function () { busy = false; preHand(preEl(e)); }, { min: 900 });
  }
  function preIdle() {   /* his own errand: 12 s with no tap, the ask again and every choice pulses */
    if (!preOn()) return; var seq = cur.seq, n = 0;
    (function tick() { setTimeout(function () { if (!R || !cur || cur.seq !== seq || busy || document.querySelector('.mk-why')) return;
      if (R.paused || (window.speechSynthesis && speechSynthesis.speaking)) return tick();
      if (++n > 6) return; S.speak(cur.e.ask); R.preAsks = (R.preAsks || 0) + 1;
      [].forEach.call(document.querySelectorAll('#card [data-v], #card .mk-cell.sl, #card #more'), function (b) { b.classList.remove('mk-ppulse'); void b.offsetWidth; b.classList.add('mk-ppulse'); });
      tick(); }, 12000); })();
  }
  window.__mkpre = { on: function () { return preOn(); }, cur: function () { return cur && { pre: cur.pre, kind: cur.e.kind, ask: cur.e.ask, right: preRight(cur.e), sig: JSON.stringify(cur.e) }; }, R: function () { return R; } };

  /* ---------- the end: the street at sunset, stars, back to the lesson ---------- */
  function end() {
    var stars = R.misses === 0 ? 3 : R.misses <= 2 ? 2 : 1;   /* stars count misses, so a wrong answer never pays off */
    if ((STARS[R.lv] || 0) < stars) { STARS[R.lv] = stars; try { localStorage.setItem('mk-stars', JSON.stringify(STARS)); } catch (e) {} }
    if (K) { K.sound('sfx-bell-2', 0.6); K.music.play(null); }
    var card = function () {
      [].forEach.call(document.querySelectorAll('.st-banner, .mk-trick'), function (x) { x.remove(); });
      var l = R.l, nx = B.levels[l.n + 1];
      $('#ui').innerHTML = '<div class="mk-end" style="background-image:url(' + PIC.door + ')"><div class="mk-end-in"><h1>' + (stars === 3 ? 'Every errand done!' : 'The wagon is home!') + '</h1><p class="mk-lab">Errand stars</p>' + S.finish(stars) +
        '<p class="mk-sub">' + (function () { var pm = (R.picks.stall[1] - R.picks.stall[0]) + (R.picks.gate[1] - R.picks.gate[0]), n = R.misses + pm; return n ? n + (n === 1 ? ' miss' : ' misses') + ' on the way.' : 'No misses at all!'; })() + '</p>' + missionLine() + race() +
        (FROM ? '<button class="mk-gold" id="back">Back to the lesson</button>' :
          (nx ? '<button class="mk-gold" id="nx">Next shop: ' + esc(nx.name) + '</button>' : '') + '<button class="mk-plain" id="street">The street</button><button class="mk-plain" id="redo">' + (R.race.rival < RUN ? 'Play this shop again' : 'Race Dovi again') + '</button>') + '</div></div>';
      if (FROM) $('#back').onclick = backToLesson;
      else { if (nx) $('#nx').onclick = function () { start(nx.id); }; $('#street').onclick = map; $('#redo').onclick = function () { start(R.lv); }; }
    };
    var fin = function () {
    if (K) K.payoff({ bg: PIC.evening, alt: 'Market Street at sunset, every lamp lit, before Shabbos',
      who: [{ pic: PIC.pull, alt: 'Shmuli pulls the full wagon home', side: 'left', h: 44 }, { pic: PIC.pose.happy, alt: 'Shmuli cheers', side: 'right', h: 50 }],
      line: (stars === 3 ? 'Every errand is right.' : 'The wagon made it home.') + ' Mission stars: ' + [1, 2, 3].filter(mStar).length + ' of 3.', stars: stars,   /* REV-G-MARKET-DEPTH SHOULD-2: these big stars are the errands'; the line says so and gives the mission stars too */ go: 'Next', onDone: card });
    else card();
    };
    /* G-MKT: every lamp on the street flares with sparks first (about a second; none in Calm) */
    if (ST && !(K && K.still && K.still())) { ST.finale(); setTimeout(fin, 1100); } else fin();
  }
  function missionLine() { return '<p class="mk-mstars"><b class="mk-lab">Mission stars:</b> ' + [1, 2, 3].map(function (m) { return (mStar(m) ? '⭐ ' : '☆ ') + esc(MISSION[m].name); }).join(' · ') + '</p>'; }
  /* the race result: a line of its own, never instead of the stars (MONDAY: medals never stand in for getting the math right) */
  function race() { var won = raceWon(), best = {}; try { best = JSON.parse(localStorage.getItem('mk-race') || '{}') || {}; } catch (x) {}
    var b = best[R.lv] || { wins: 0, apples: 0 }, had = !!best[R.lv], rec = R.race.apples > b.apples; if (won) b.wins++; if (rec) b.apples = R.race.apples; best[R.lv] = b;
    try { localStorage.setItem('mk-race', JSON.stringify(best)); } catch (x) {}
    return '<p class="mk-race' + (won ? ' won' : '') + '"><img src="' + PIC.dovi + '" alt="">' + (won ? 'You beat Dovi to Zeidy\'s door!' : 'Dovi got there first with the challos. Race him again!') +
      '<span>' + (R.picks && R.picks.stall[1] ? 'Parcels for Zeidy: ' + R.picks.stall[0] + ' of ' + R.picks.stall[1] + ' · ' : '') + (R.corners ? 'Corners the right way: ' + R.cornersRight + ' of ' + R.corners + ' · ' : '') + (R.picks && R.picks.gate[1] ? 'Turbo gates: ' + R.picks.gate[0] + ' of ' + R.picks.gate[1] + ' · ' : '') + (R.missions ? 'Street goals: ' + R.missions + ' · ' : '') + R.race.apples + (R.race.apples === 1 ? ' apple' : ' apples') + ' picked up' + (had && rec && R.race.apples ? ' · a new best!' : '') + (b.wins ? ' · races won here: ' + b.wins : '') + '</span></p>'; }
  function backToLesson() { hush(); window.parent.postMessage('half-done', location.origin); }

  /* ---------- GAMES 2.0: PAUSE / TAKE A BREAK (HoS 2:33 PM: one obvious control; time stops; resume the very same state; nothing earned) ----------
     The Pause button, P, or Escape (to close it), and leaving the tab. The street, Dovi and the corner stand still (MKDRIVE.pause), the
     voice and music stop; an errand card stays exactly as it was under the break screen. Keep going (or P / Escape) goes on from there. */
  function pause(on) {
    if (!R || !$('#play') || !!R.paused === !!on) return;
    if (on && document.querySelector('.gk-pay, .gk-payoff, .mk-why')) return;   /* a payoff or How to do it is already a calm stop */
    R.paused = !!on; if (window.MKDRIVE) window.MKDRIVE.pause(R.paused); document.body.classList.toggle('mk-paused', R.paused);
    if (R.paused) { hush(); if (K && K.music) K.music.play(null); R.pausedAt = Date.now();
      var d = document.createElement('div'); d.className = 'mk-pause'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Paused');
      d.innerHTML = '<div><h3>Taking a break</h3><p>Shmuli and the wagon wait right here. Nothing moves until you come back.</p><button class="mk-gold" id="pzgo">Keep going</button></div>';
      document.body.appendChild(d); $('#pzgo').onclick = function () { pause(false); }; try { $('#pzgo').focus({ preventScroll: true }); } catch (e) {} return; }
    var pz = document.querySelector('.mk-pause'); if (pz) pz.remove();
    if (cur && cur.t0 && R.pausedAt) cur.t0 += Date.now() - R.pausedAt;   /* a break never counts as thinking time */
    if (K && K.music) K.music.play(R.final ? 'game-music-boss' : 'game-music-city');
  }
  document.addEventListener('keydown', function (e) { if (!R || !$('#play')) return;
    if (e.key === 'p' || e.key === 'P' || (e.key === 'Escape' && R.paused)) { e.preventDefault(); e.stopPropagation(); pause(!R.paused); return; }
    if (R.paused) { e.stopPropagation(); if (e.key !== 'Tab') e.preventDefault(); if (e.key === 'Enter' || e.key === ' ') pause(false); } }, true);   /* while paused no key reaches the game */
  document.addEventListener('visibilitychange', function () { if (document.hidden && R && $('#play') && !R.paused) pause(true); });

  window.addEventListener('resize', place);
  window.__market = { B: B, pause: function (on) { pause(on); }, state: function () { return { paused: !!(R && R.paused), turbo: R && R.turbo, picks: R && R.picks, corners: R && R.corners, cornersRight: R && R.cornersRight, mission: R && { now: R.mNow, miss: R.mMiss.slice(), corner: R.mCorner.slice(), stars: R ? [1, 2, 3].map(mStar) : null }, corner: window.MKDRIVE && window.MKDRIVE.corner, race: R && R.race, drive: window.MKDRIVE && { stats: window.MKDRIVE.stats, running: window.MKDRIVE.running, fps: window.MKDRIVE.fps, kit: window.MKDRIVE.kit() }, lv: R && R.lv, taught: R && R.taught || 0, done: R && R.done, firsts: R && R.firsts, cur: cur && { e: cur.e, rev: cur.rev, missed: cur.missed, seq: cur.seq, a: cur.a, tray: cur.tray, rush: cur.rush }, gold: R && R.gold.length, rushed: R && R.rushed, quick: R && R.quick, tricks: R && R.tricks, stage: { firstTry: S.firstTry, cents: S.cents } }; }, map: function () { map(); } };
  /* the handoff: a 2.0 lesson opens its shop by itself (?lv=<id> or ?skill=<code>) */
  var want = Q.get('lv') || '', sk = Q.get('skill') || '';
  var lv = B.by[want] ? want : (B.levels.filter(function (l) { return l.skill === sk; })[0] || {}).id;
  title(lv || null);
})();
