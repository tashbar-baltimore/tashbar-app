/* v2/app/grammar/g4-29.js: Grammar Level 4, Lesson 29: Good, better, best; bad, worse, worst (GRAM.L04.28). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - Good changes: good (one), better (two), best (three or more). Bad changes: bad, worse, worst.
   - Never gooder, goodest, badder, baddest, worser, and never more or most with them (more better).
   Every item says how many things are compared (than = two; of all, of the three, in the class = three or more).
   Left out on purpose: well (an adverb: Lesson 30), many/more/most and little/less/least, "best friend" (one word
   that is not comparing), and "better" meaning well again after being sick.
   Builds on: Level 4, Lesson 28: more and most.
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (the best clue, the worst storm). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?';
var TW = 'Tap every word that is wrong.';
var CB = 'Build it. Compare them.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-29', code: 'GRAM.L04.28',
  skill: 'I can use good, better, best.',
  builds: 'Level 4, Lesson 28: more and most',
  game: { game: 'switch-yard', skill: 'GRAM.L04.28' },
  alt: {},
  photos: [['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night'], ['/pics/core-c45-b4-ch6-tape.webp', 'Two boys tape the key back under the box in the attic'], ['/pics/core-c45-b4-cover.webp', 'In the attic, Yehuda points to the star on the old map as Zeidy thinks']],
  hook: { label: 'Good, better, best', title: 'These words <em>change</em>',
    pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    pair: [{ text: 'The photo is <b>better</b> than the letter.' }, { text: 'The map is the <b>best</b> clue of all.' }], point: '<b>Good</b> changes: <b>better</b>, <b>best</b>. Never gooder.',
    lines: ['The photo is <b>better</b> than the letter.', 'The map is the <b>best</b> clue of all.', 'Today: good, better, best. Bad, worse, worst.'] },
  hookb: P(FIT, '<b>The map is the ___ clue of all.</b>', ['goodest', 'better', 'best'], 2, 'Of all: <b>best</b>.', { pay: 'Best!' }),
  warm: [
    P('Which one fits?', '<b>The map is ___ than the photo.</b>', ['more useful', 'usefuller', 'most useful'], 0, 'Two things, a long word: <b>more useful</b>.'),
    T('The box is more older than the key, and the map is the most biggest.', ['more', 'most'], 'Tap the 2 words that are wrong.', 'Never both: <b>older</b>, <b>the biggest</b>.')
  ],
  teach: [
    { label: 'good', title: '<em>Good, better, best</em>', text: 'The photo is good. The map is better.',
      steps: [['<b>Good</b>: one thing.', [3], 'hA'], ['<b>Better</b>: two things.', [8], 'hB'], ['Three or more: <b>best</b>.', []]],
      end: 'Good, better, best.' },
    { label: 'bad', title: '<em>Bad, worse, worst</em>', text: 'The rain was bad. The wind was worse.',
      steps: [['<b>Bad</b>: one thing.', [3], 'hA'], ['<b>Worse</b>: two things.', [8], 'hB'], ['Three or more: <b>worst</b>.', []]],
      end: 'Bad, worse, worst.' },
    { label: 'no more', title: 'No <em>-er</em>, no <em>more</em>.', text: 'This clue is better than that one.',
      steps: [['<b>Better</b> already compares.', [3], 'hA'], ['Not gooder. Not more better.', []], ['Just better.', []]],
      end: 'Never gooder, never more better.' }
  ],
  we: [
    P(FIT, '<b>The second storm was ___ than the first.</b>', ['worse', 'worst', 'badder'], 0, 'Two storms: <b>worse</b>.', { hint: 'Two things: bad changes to?' }),
    T('This is the goodest clue, and that one is more better.', ['goodest', 'more'], TW, 'Of all: <b>the best</b>. Two: <b>better</b>, no more.', { hint: 'Good never takes -est.' }),
    So('Sort the words.', ['One thing', 'Two things', 'Three or more'], [['good', 0], ['better', 1], ['best', 2], ['bad', 0], ['worse', 1], ['worst', 2]], 'One: <b>good, bad</b>. Two: <b>better, worse</b>. Three or more: <b>best, worst</b>.'),
    W('Who is right?', '<b>That was the ___ day of the trip.</b> (of all the days)', ['Avrumi', 'best'], ['Dovid', 'better'], 0, 'Of all the days: <b>best</b>.', { c: ['Tzvi Hirsch', 'goodest'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: good, better, best', 'Level 2: bad, worse, worst', 'Level 3: build it'],
  L1: [
    P(FIT, '<b>Yehuda is a very ___ reader.</b>', ['good', 'better', 'best'], 0, 'Very, no compare: <b>good</b>.'),
    P(FIT, '<b>This flashlight is ___ than that one.</b>', ['best', 'better', 'gooder'], 1, 'Two flashlights: <b>better</b>.'),
    P(FIT, '<b>Of all the boys, Dovid draws the ___ maps.</b>', ['better', 'goodest', 'best'], 2, 'Of all: <b>best</b>.'),
    P(FIT, '<b>Zeidy\'s story was ___ than the book.</b>', ['better', 'more better', 'best'], 0, 'Two things: <b>better</b>.'),
    P(FIT, '<b>This is the ___ seat in the room.</b>', ['better', 'best', 'more good'], 1, 'In the room, all the seats: <b>best</b>.'),
    P(FIT, '<b>The new map is ___ than the old one.</b>', ['best', 'gooder', 'better'], 2, 'Two maps: <b>better</b>.')
  ],
  L2: [
    P(FIT, '<b>The fog was ___ tonight than last night.</b>', ['worse', 'worst', 'badder'], 0, 'Two nights: <b>worse</b>.'),
    T('This is the baddest storm, and it is worser than the last one.', ['baddest', 'worser'], TW, 'Of all: <b>the worst</b>. Two: <b>worse</b>.'),
    P(FIT, '<b>Of the three roads, this one is the ___.</b>', ['worse', 'worst', 'baddest'], 1, 'Of the three: <b>worst</b>.'),
    P(FIT, '<b>The leak was very ___.</b>', ['worse', 'worst', 'bad'], 2, 'Very, no compare: <b>bad</b>.'),
    T('The wind was more worse, and the rain was the most worst.', ['more', 'most'], TW, 'Never more or most: <b>worse</b>, <b>the worst</b>.'),
    P(FIT, '<b>My cold is ___ today than yesterday.</b>', ['worst', 'badder', 'worse'], 2, 'Two days: <b>worse</b>.')
  ],
  L3: [
    B('This clue is better than that one.', CB, 'Two clues: <b>better</b>.', ['best', 'gooder'], { show: S('This clue is ___ than that one. (good)') }),
    B('That was the worst storm of all.', CB, 'Of all: <b>worst</b>.', ['worse', 'baddest'], { show: S('That was the ___ storm of all. (bad)') }),
    B('Dovid is the best artist in the class.', CB, 'The whole class: <b>best</b>.', ['better', 'goodest'], { show: S('Dovid is the ___ artist in the class. (good)') }),
    B('The second leak was worse than the first.', CB, 'Two leaks: <b>worse</b>.', ['worst', 'badder'], { show: S('The second leak was ___ than the first. (bad)') }),
    B('Zeidy makes the best latkes of all.', CB, 'Of all: <b>best</b>.', ['better'], { show: S('Zeidy makes the ___ latkes of all. (good)') }),
    B('The road was very bad.', CB, 'Very, no compare: <b>bad</b>.', ['worse', 'worst'], { show: S('The road was very ___. (bad, worse, worst)') })
  ],
  big: { label: 'Fix the attic log', pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Two boys tape the key back under the box in the attic',
    lines: ['<b>Nosson\'s attic log:</b>', 'The first box was good. The second box was gooder. The key was the goodest find of all. The dust was worse than it was last week.'],
    steps: [
      T('The first box was good. The second box was gooder. The key was the goodest find of all. The dust was worse than it was last week.', ['gooder', 'goodest'], 'Tap the 2 words that are wrong.', '<b>Better</b> and <b>the best</b>. <b>Good</b> and <b>worse than</b> are right.', { pay: 'Both!' }),
      B('The second box was better.', 'Fix it. Two boxes.', 'Two boxes: <b>better</b>.', ['gooder'], { from: 'The second box was gooder.', to: 'The second box was better.' }),
      B('The key was the best find of all.', 'Fix it. Of all.', 'Of all: <b>best</b>.', ['goodest'], { from: 'The key was the goodest find of all.', to: 'The key was the best find of all.' }),
      B('The dust was worse than it was last week.', 'Build the line that was right.', 'Two weeks: <b>worse</b>.', ['worst'], { to: 'The dust was worse than it was last week.' }),
      B('The attic was the worst room of all.', 'Add the end. Of all: bad.', 'Of all: <b>worst</b>.', ['worse', 'baddest'], { to: '*', show: S('The attic was the ___ room of all. (bad)') })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>This map is more better than that one.</b>',
    opts: ['Better already compares. Drop more.', 'It should be more best.', 'Nothing is wrong with it.'], right: 0,
    why: 'Just better: <b>This map is better than that one.</b>', pay: 'Just better!',
    fix: B('This map is better than that one.', 'Fix it. Build it.', 'Never more better: <b>better</b>.', ['more']) },
  mixed: [
    P('Which one fits?', '<b>Of all the clues, the key is the ___.</b>', ['more useful', 'most useful', 'usefullest'], 1, 'Of all: <b>most useful</b>.'),
    P('Which word fits?', '<b>The attic is ___ than the hall.</b>', ['dusty', 'dustier', 'dustiest'], 1, 'Two rooms, y to i: <b>dustier</b>.'),
    P('Which one is in the right order?', '', ['three old coins', 'old three coins', 'small three coins'], 0, 'How many first: <b>three old coins</b>.')
  ],
  check: [
    P(FIT, '<b>This pen is ___ than that one.</b>', ['better', 'best', 'gooder'], 0, 'Two pens: <b>better</b>.'),
    T('It was the baddest leak, and the goodest fix.', ['baddest', 'goodest'], TW, '<b>The worst</b> leak. <b>The best</b> fix.'),
    B('That was the best part of all.', CB, 'Of all: <b>best</b>.', ['better', 'goodest'], { show: S('That was the ___ part of all. (good)') }),
    P(FIT, '<b>The fog is ___ now than this morning.</b>', ['worst', 'worse', 'badder'], 1, 'Two times: <b>worse</b>.'),
    W('Who is right?', '<b>Of the three storms, this was the ___.</b>', ['Avrumi', 'worse'], ['Binyamin', 'baddest'], 2, 'Of the three: <b>worst</b>.', { c: ['Yehuda', 'worst'] }),
    P(FIT, '<b>Avrumi did a very ___ job.</b>', ['best', 'good', 'better'], 1, 'Very, no compare: <b>good</b>.'),
    T('My map is more better, and his is the most best.', ['more', 'most'], TW, 'Never more or most: <b>better</b>, <b>the best</b>.'),
    P(FIT, '<b>Of all the rooms, the attic is the ___.</b>', ['worse', 'baddest', 'worst'], 2, 'Of all: <b>worst</b>.'),
    B('The new key is better than the old one.', CB, 'Two keys: <b>better</b>.', ['best', 'gooder'], { show: S('The new key is ___ than the old one. (good)') }),
    P(FIT, '<b>The cold was very ___.</b>', ['bad', 'worse', 'worst'], 0, 'Very, no compare: <b>bad</b>.'),
    W('Who is right?', '<b>Zeidy tells the ___ stories in the family.</b>', ['Tzvi Hirsch', 'best'], ['Avrumi', 'better'], 0, 'The whole family: <b>best</b>.', { c: ['Dovid', 'most good'] }),
    P(FIT, '<b>Today\'s rain is ___ than yesterday\'s.</b>', ['worst', 'worser', 'worse'], 2, 'Two days: <b>worse</b>.')
  ],
  done: { say: 'I can use good, better, best!', pic: '/pics/core-c45-b4-cover.webp', alt: 'In the attic, Yehuda points to the star on the old map as Zeidy thinks',
    made: 'Nosson\'s attic log, fixed', home: 'Name your good, better and best snack.' }
});
