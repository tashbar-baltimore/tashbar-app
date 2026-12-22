/* v2/app/grammar/g5-55.js: Grammar Level 5, Lesson 55: Compare with -er and -est (GRAM.L05.44). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-52 (adjectives): an adjective can compare. -er for two things, -est for three or more, with its spelling.
   The rules taught (each checked against words that could break them):
   - Two things: add -er (tall, taller). Three or more: add -est (tall, tallest).
   - Short word with one vowel then one consonant: double it (big, bigger, biggest; wet, wetter).
   - Ends in consonant + y: y turns to i (muddy, muddier, muddiest).
   - Ends in e: add only -r or -st (wide, wider, widest; safe, safer).
   Break cases kept out: more and most (g5-56); good and bad (g5-57); words that go both ways (clever, quiet, simple).
   Two-right test: every item names how many things (two boys, of the three stones, of all) so only one ending fits. tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Binyamin in the check.
   Builds on: g5-52: adjectives. Engine: gr-unit.js.
   Story: Book B2, Ridge Trail: the boys build the stone arrow and pick the stones. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WF = 'Which word fits?', TC = 'Tap the word that compares.', BC = 'Count the things. Build it.', SP = 'Which is spelled right?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-55', code: 'GRAM.L05.44', shufPicks: true,
  skill: 'I can compare with -er and -est.',
  builds: 'g5-52: adjectives',
  game: { game: 'switch-yard', skill: 'GRAM.L05.44' },
  alt: {
    'Of all the stones, this one is the whitest.': ['Of all the stones, this one is whitest.', 'This one is the whitest of all the stones.'],
    'This rock is bigger than that rock.': ['That rock is bigger than this rock.'],
    'Avrumi is taller than Tzvi Hirsch.': ['Tzvi Hirsch is taller than Avrumi.']
  },
  photos: [['/pics/core-c45-b2-ch6.webp', 'Building a giant arrow of white stones at dawn'], ['/pics/core-c45-b2-ch2.webp', 'Tzvi Hirsch slides down a slope after his red cap in the rain']],
  hook: { label: 'Two or more', title: 'Which one is right?',
    pic: '/pics/core-c45-b2-ch6.webp', alt: 'Building a giant arrow of white stones at dawn',
    pair: [{ text: 'Of the two stones, this one is biggest.' }, { text: 'Of the two stones, this one is <b>bigger</b>.' }], point: 'Two stones: -er. bigger.',
    lines: ['Of the two stones, this one is biggest.', 'Of the two stones, this one is bigger.'] },
  hookb: P(WF, S('Of all the stones, this one is the ___.'), ['whitest', 'whiter', 'white'], 0, 'All the stones: three or more. <b>whitest</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which word is an adjective?', S('Avrumi found a flat stone.'), ['flat', 'found', 'stone'], 0, '<b>flat</b> tells what kind of stone.'),
    P('Which order is right?', '', ['three big white stones', 'big three white stones', 'white three big stones'], 0, 'How many, then size, then color.')
  ],
  teach: [
    { label: 'two', title: 'Two things: -er', text: 'Avrumi is taller than Tzvi Hirsch.',
      steps: [['Two boys. Compare them.', [0, 4, 5], 'hA'],
        ['Add <b>-er</b>: <b>taller</b>.', [2], 'hB']],
      end: 'Two things: -er.' },
    { label: 'three', title: 'Three or more: -est', text: 'Of the three boys, Avrumi is the tallest.',
      steps: [['Three boys. Compare them all.', [2, 3], 'hA'],
        ['Add <b>-est</b>: <b>tallest</b>.', [8], 'hB']],
      end: 'Three or more: -est.' },
    { label: 'spell it', title: 'Spell it', text: 'big bigger muddy muddier wide wider',
      steps: [['big: double the g. <b>bigger</b>.', [0, 1], 'hA'],
        ['muddy: y turns to i. <b>muddier</b>.', [2, 3], 'hB'],
        ['wide ends in e: just <b>-r</b>. <b>wider</b>.', [4, 5], 'hC']],
      end: 'Spell it, then add -er or -est.' }
  ],
  we: [
    P(WF, S('Of the two slopes, this one is ___.'), ['steeper', 'steepest', 'steep'], 0, 'Two slopes: -er. <b>steeper</b>.', { hint: 'How many slopes?' }),
    T('Of all the boys, Tzvi Hirsch was the wettest.', ['wettest'], TC, 'All the boys: <b>wettest</b>. wet: double the t.', { hint: 'Find the word with -est.' }),
    W('Who is right?', S('Of the three stones, this one is the ___.'), ['Avrumi', '<b>flattest</b>.<br>Three stones, so -est.'], ['Yehuda', '<b>flatter</b>.<br>It is flat, so -er.'], 0, 'Three stones: -est. <b>flattest</b>.', { c: ['Binyamin', '<b>flatest</b>.<br>Just add -est.'], hint: 'Count the stones. Spell it.', pay: 'Avrumi got it!' }),
    B('This rock is bigger than that rock.', BC, 'Two rocks: -er. big: double the g. <b>bigger</b>.', ['biggest', 'biger'], { show: S('This rock is ___ than that rock. (big)'), hint: 'Two rocks.' })
  ],
  levels: ['Level 1: two or more', 'Level 2: spell it', 'Level 3: both'],
  L1: [
    So('Two things, or three and more?', ['-er', '-est'], [['Of the two caps, the red one is ___.', 0], ['Of all the caps, the red one is the ___.', 1], ['This trail is ___ than that one.', 0], ['Of the three trails, this one is the ___.', 1]], 'Two: -er. Three or more: -est.'),
    P(WF, S('The ledge was ___ than the tent.'), ['colder', 'coldest', 'cold'], 0, 'Two places: -er. <b>colder</b>.'),
    B('Of the three boys, Avrumi is the tallest.', BC, 'Three boys: -est. <b>tallest</b>.', ['taller', 'tall'], { show: S('Of the three boys, Avrumi is the ___. (tall)') }),
    T('The ledge is darker than the trail.', ['darker'], TC, 'Two places: <b>darker</b>.')
  ],
  L2: [
    P(SP, S('Tzvi Hirsch was ___ than Avrumi. (wet)'), ['wetter', 'weter', 'wettest'], 0, 'wet: double the t. <b>wetter</b>.'),
    So(SP, ['right', 'wrong'], [['muddier', 0], ['muddyer', 1], ['wider', 0], ['wideer', 1], ['biggest', 0], ['bigest', 1]], 'Double: biggest. y turns to i: muddier. e: just -r: wider.'),
    B('This path is muddier than that path.', BC, 'muddy: y turns to i. <b>muddier</b>.', ['muddyer', 'muddiest'], { show: S('This path is ___ than that path. (muddy)') }),
    P(SP, S('Of all the rocks, this one is the ___. (wide)'), ['widest', 'wideest', 'wider'], 0, 'wide ends in e: just <b>-st</b>. <b>widest</b>.')
  ],
  L3: [
    B('The bunk was safer than the ledge.', BC, 'Two places. safe ends in e: <b>safer</b>.', ['safest', 'safeer'], { show: S('The bunk was ___ than the ledge. (safe)') }),
    T('Of the three nights, this was the windiest.', ['windiest'], TC, 'Three nights. windy: y to i. <b>windiest</b>.'),
    P(WF, S('Of all the hikers, Avrumi was the ___. (hungry)'), ['hungriest', 'hungrier', 'hungryest'], 0, 'All the hikers: -est. y to i. <b>hungriest</b>.'),
    F('Tap every word spelled right.', ['bigger', 'flatest', 'wettest', 'muddyer', 'safer', 'wideer'], ['bigger', 'wettest', 'safer'], 'Double: bigger, wettest. e: just -r: safer.')
  ],
  big: { label: 'Pick the arrow stones', pic: '/pics/core-c45-b2-ch6.webp', alt: 'Building a giant arrow of white stones at dawn',
    lines: ['<b>Avrumi\'s note on the stones, first try:</b>', 'This stone is bigest than that one. Of all the stones, this one is whiter. The slab is flater than the trail.'],
    steps: [
      B('This stone is bigger than that one.', 'Fix the word. Build it.', 'Two stones: -er. big: double the g. <b>bigger</b>.', ['bigest', 'biggest'], { from: 'This stone is bigest than that one.', to: '*', pay: 'In the note!' }),
      B('Of all the stones, this one is the whitest.', 'Fix the word. Build it.', 'All the stones: -est. white ends in e: <b>whitest</b>.', ['whiter', 'whiteest'], { from: 'Of all the stones, this one is whiter.', to: '*' }),
      B('The slab is flatter than the trail.', 'Fix the word. Build it.', 'Two places: -er. flat: double the t. <b>flatter</b>.', ['flater', 'flattest'], { from: 'The slab is flater than the trail.', to: '*' }),
      W('Who is right?', S('Of the three boys, Tzvi Hirsch was the ___. (muddy)'), ['Yehuda', '<b>muddiest</b>.<br>Three boys: -est. y turns to i.'], ['Binyamin', '<b>muddier</b>.<br>He was muddy, so -er.'], 0, 'Three boys: -est. <b>muddiest</b>.', { c: ['Avrumi', '<b>muddyest</b>.<br>Just add -est.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>Of the two caps, mine is the reddest.</b>',
    opts: ['Two caps: -er. redder.', 'red needs only one d.', 'Nothing is wrong with this sentence.'], right: 0,
    why: 'Two caps: <b>Of the two caps, mine is redder.</b>', pay: 'You got it!',
    fix: B('Of the two caps, mine is redder.', BC, 'Two caps: -er. red: double the d. <b>redder</b>.', ['reddest', 'reder'], { show: S('Of the two caps, mine is ___. (red)') }) },
  mixed: [
    P('Which word is an adjective?', S('The boys slept under a wide ledge.'), ['wide', 'slept', 'boys'], 0, '<b>wide</b> tells what kind of ledge.'),
    P('Which verb fits?', S('The box of maps ___ heavy.'), ['is', 'are', 'were'], 0, 'Cover <b>of maps</b>. The box <b>is</b>.'),
    P('Which is the main verb?', S('The ranger has found the boys.'), ['found', 'has', 'the ranger'], 0, 'The last verb: <b>found</b>.'),
    P('Which verb fits the story?', S('We climbed the slope. We ___ the cap.'), ['saw', 'see', 'will see'], 0, 'climbed is the past. Stay there: <b>saw</b>.')
  ],
  check: [
    P(WF, S('Of the two trails, this one is ___.'), ['shorter', 'shortest', 'short'], 0, 'Two trails: -er. <b>shorter</b>.'),
    T('Of all the nights, this was the coldest.', ['coldest'], TC, 'All the nights: <b>coldest</b>.'),
    B('Of the three slopes, this one is the steepest.', BC, 'Three slopes: -est. <b>steepest</b>.', ['steeper', 'steep'], { show: S('Of the three slopes, this one is the ___. (steep)') }),
    W('Who is right?', S('This rock is ___ than that rock. (wide)'), ['Binyamin', '<b>wider</b>.<br>Two rocks. e: just -r.'], ['Avrumi', '<b>widest</b>.<br>It is very wide.'], 0, 'Two rocks: -er. <b>wider</b>.', { c: ['Yehuda', '<b>wideer</b>.<br>Just add -er.'] }),
    So('Two things, or three and more?', ['-er', '-est'], [['Of the two dogs, Scout is ___.', 0], ['Scout is the ___ of all the dogs.', 1], ['The poncho is ___ than the cap.', 0], ['Of the three packs, mine is the ___.', 1]], 'Two: -er. Three or more: -est.'),
    P(SP, S('My boots were ___ than his boots. (muddy)'), ['muddier', 'muddyer', 'muddiest'], 0, 'muddy: y turns to i. <b>muddier</b>.'),
    B('Avrumi is taller than Tzvi Hirsch.', BC, 'Two boys: -er. <b>taller</b>.', ['tallest', 'tall'], { show: S('Avrumi is ___ than Tzvi Hirsch. (tall)') }),
    T('The slab was flatter than the slope.', ['flatter'], TC, 'Two places: <b>flatter</b>. flat: double the t.'),
    P(SP, S('Of all the boys, Tzvi Hirsch was the ___. (wet)'), ['wettest', 'wetest', 'wetter'], 0, 'All the boys. wet: double the t. <b>wettest</b>.'),
    B('Of all the stones, this one is the biggest.', BC, 'All the stones: -est. big: double the g. <b>biggest</b>.', ['bigger', 'bigest'], { show: S('Of all the stones, this one is the ___. (big)') }),
    F('Tap every word spelled right.', ['safest', 'hottest', 'windyer', 'muddiest', 'bigest', 'safeer'], ['safest', 'hottest', 'muddiest'], 'e: just -st: safest. Double: hottest. y to i: muddiest.'),
    P(WF, S('The tent was ___ than the ledge.'), ['warmer', 'warmest', 'warm'], 0, 'Two places: -er. <b>warmer</b>.')
  ],
  done: { say: 'I can compare with -er and -est!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    made: 'The note on the stones', home: 'Find two cups at home. Which is taller?' }
});
