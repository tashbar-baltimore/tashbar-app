/* v2/app/grammar/g4-9.js: Grammar Level 4, Lesson 9: Irregular and collective nouns (GRAM.L04.09). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - Some plurals change the word: man, men; foot, feet; tooth, teeth; mouse, mice; goose, geese; child, children.
   - Some plurals stay the same: fish, sheep, deer.
   - A collective noun names a group as one thing (crew, flock, fleet, school of fish, herd, team, class), so it takes
     the verb for one: The crew is ready. The flock flies south.
   Decoys are mistakes, never another right form: no "fishes" (a word for kinds of fish), no "persons" or "peoples"
   (both real words), so person is not used. "children" is offered against "childrens", never against "childs" alone.
   Builds on: Level 4, Lesson 8: plural nouns. Engine: gr-unit.js. Story: Book B5, the lighthouse and the 1904 log. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var YN = ['Yes', 'No'];
var CS = ['Word changes', 'Stays the same'];
var GN = ['Group word', 'Not a group'];
var PL1 = 'Build it. Pick the right plural.';
var PLB = 'Build it. Pick the right plurals.';
var VB = 'Build it. Pick the right verb.';
var GRP = 'Which word names a group?';
var FITG = 'Which group word fits?';
var pl = function (w) { return 'Pick the plural of ' + w + '.'; };
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-9', shufPicks: true, code: 'GRAM.L04.09',
  skill: 'I can spell plurals that change and use group nouns.',
  builds: 'Level 4, Lesson 8: plural nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L04.09' },
  alt: { 'The crew is safe.': ['The whole crew is safe.'] },
  photos: [['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys; Cody beside him'], ['/pics/core-c45-b5-ch11.webp', 'Two boys read the old 1904 logbook'], ['/pics/core-c45-b5-ch10.webp', 'The crew charts four accounts in the bakery back room']],
  hook: { label: 'Men of the sea', title: 'Not every plural ends in <em>s</em>',
    pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    pair: [{ text: 'One <b>man</b>. Two <b>men</b>.' }, { text: 'The boys are a <b>crew</b>.' }], point: 'Some plurals change. Some words name a whole group.',
    lines: ['One <b>man</b>. Two <b>men</b>, not mans!', 'The boys are a <b>crew</b>: one group.', 'Today: plurals that change, and <b>group</b> nouns.'] },
  hookb: P('How do you say two of them?', '<b>One man, two ___</b>', ['mans', 'men', 'mannes'], 1, '<b>Man</b> changes to <b>men</b>. No -s at all.', { pay: 'Men!' }),
  warm: [
    P(pl('bench'), '', ['benchs', 'benches', 'benchies'], 1, '<b>Bench</b> ends in ch: add -es. <b>Benches</b>.'),
    P('Which word should have a capital?', '<b>Captain turner fixed the engine.</b>', ['engine', 'turner', 'fixed'], 1, '<b>Captain Turner</b> is his name. Both words get capitals.')
  ],
  teach: [
    { label: 'words that change', title: 'Some plurals <em>change</em> the word.', text: 'Two men had big feet.',
      steps: [['<b>Man</b> becomes <b>men</b>. No -s!', [1], 'hA'], ['<b>Foot</b> becomes <b>feet</b>.', [4], 'hA'], ['Learn these by heart: tooth and teeth, mouse and mice, child and children.', []]],
      end: 'Man, men. Foot, feet. Tooth, teeth. Mouse, mice. Goose, geese.' },
    { label: 'words that stay', title: 'Some plurals stay the <em>same</em>.', text: 'We saw one fish, then ten fish.',
      steps: [['One <b>fish</b>.', [3], 'hB'], ['Ten <b>fish</b>. The same word!', [7], 'hA'], ['<b>Sheep</b> and <b>deer</b> stay the same too.', []]],
      end: 'Fish, sheep, deer: one or many, the same word.' },
    { label: 'group nouns', title: 'A <em>collective noun</em> names a group.', text: 'The crew is ready to sail.',
      steps: [['<b>Crew</b>: many boys, one group.', [1], 'hA'], ['One group, so it takes <b>is</b>, not are.', [2], 'hD'], ['A flock of geese. A fleet of boats. A school of fish.', []]],
      end: 'A collective noun names a group as one thing.' }
  ],
  we: [
    So('Sort: does the word change?', CS, [['man', 0], ['fish', 1], ['tooth', 0], ['sheep', 1]], 'Changes: <b>men, teeth</b>. Stays the same: <b>fish, sheep</b>.', { hint: 'Say two of them out loud.' }),
    P(pl('mouse'), '', ['mouses', 'mice', 'mices'], 1, '<b>Mouse</b> changes to <b>mice</b>. No -s.', { hint: 'Say: two little ...' }),
    B('Three geese flew over the boat.', PL1, '<b>Goose</b> changes to <b>geese</b>.', ['gooses'], { show: S('Three (goose) flew over the boat.'), hint: 'It changes like foot and feet.' }),
    W('Who is right?', '<b>The crew ___ ready.</b>', ['Avrumi', 'is'], ['Dovid', 'are'], 0, 'A crew is one group: <b>The crew is ready.</b>', { c: ['Yehuda', 'be'], hint: 'Is a crew one group?', pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: plurals that change', 'Level 2: group nouns', 'Level 3: build it right'],
  L1: [
    So('Sort: does the word change?', CS, [['child', 0], ['deer', 1], ['foot', 0], ['fish', 1]], 'Changes: <b>children, feet</b>. Stays the same: <b>deer, fish</b>.'),
    P(pl('tooth'), '', ['tooths', 'teeth', 'teeths'], 1, '<b>Tooth</b> changes to <b>teeth</b>.'),
    P(pl('child'), '', ['childs', 'childrens', 'children'], 2, '<b>Child</b> changes to <b>children</b>. It is already plural: no -s.'),
    P(pl('foot'), '', ['feet', 'foots', 'feets'], 0, '<b>Foot</b> changes to <b>feet</b>.'),
    P(pl('sheep'), '', ['sheeps', 'sheep', 'sheepies'], 1, '<b>Sheep</b> stays the same: one sheep, ten <b>sheep</b>.'),
    W('Who is right?', '<b>We saw five ___ in the woods.</b>', ['Yehuda', 'deers'], ['Binyamin', 'deer'], 1, '<b>Deer</b> stays the same: five <b>deer</b>.', { c: ['Avrumi', 'deeres'] })
  ],
  L2: [
    P(GRP, '<b>A flock of gulls flew by.</b>', ['flock', 'gulls', 'flew'], 0, 'A <b>flock</b> is a group of birds.'),
    P(GRP, '<b>The fleet of boats came home.</b>', ['boats', 'fleet', 'home'], 1, 'A <b>fleet</b> is a group of boats.'),
    P(FITG, '<b>A ___ of fish swam under the boat.</b>', ['crew', 'school', 'herd'], 1, 'A group of fish is a <b>school</b>.'),
    P(FITG, '<b>A ___ of sailors ran the ship.</b>', ['crew', 'herd', 'flock'], 0, 'A group of sailors is a <b>crew</b>.'),
    P('Which verb fits?', '<b>The team ___ ready.</b>', ['is', 'are', 'be'], 0, 'A team is one group: <b>is</b>.', { keep: true }),
    P('Which verb fits?', '<b>The flock ___ south every winter.</b>', ['flies', 'fly', 'flying'], 0, 'A flock is one group: <b>flies</b>, like it flies.', { keep: true })
  ],
  L3: [
    B('Two men rowed the boat.', PL1, '<b>Man</b> changes to <b>men</b>.', ['mans'], { show: S('Two (man) rowed the boat.') }),
    B('The children ate fish.', PLB, '<b>Children</b>, and <b>fish</b> stays the same.', ['childs', 'fishs'], { show: S('The (child) ate (fish).') }),
    B('The crew is tired.', VB, 'A crew is one group: <b>is</b>.', ['are'], { show: S('The crew ___ tired.') }),
    B('Our feet were wet.', PL1, '<b>Foot</b> changes to <b>feet</b>.', ['foots'], { show: S('Our (foot) were wet.') }),
    B('Mice ran under the stairs.', PL1, '<b>Mouse</b> changes to <b>mice</b>.', ['mouses'], { show: S('(Mouse) ran under the stairs.') }),
    B('A flock of geese landed.', PL1, '<b>Goose</b> changes to <b>geese</b>.', ['gooses'], { show: S('A flock of (goose) landed.') })
  ],
  big: { label: 'Copy the old log', pic: '/pics/core-c45-b5-ch11.webp', alt: 'Two boys read the old 1904 logbook',
    lines: ['<b>From the 1904 log:</b>', 'Three man came in a storm. Their foot were wet. A flock of goose flew low. The crew are safe.'],
    steps: [
      T('Three man came in a storm. Their foot were wet. A flock of goose flew low. The crew are safe.', ['man', 'foot', 'goose', 'are'], 'Tap the 4 words written wrong.', 'Fix: <b>men, feet, geese</b>, and <b>The crew is</b> (one group).', { pay: 'You found all four!' }),
      B('Three men came in a storm.', 'Fix it. Build it.', '<b>Man</b> changes to <b>men</b>.', ['mans'], { from: 'Three man came in a storm.', to: 'Three men came in a storm.' }),
      B('Their feet were wet.', 'Fix it. Build it.', '<b>Foot</b> changes to <b>feet</b>.', ['foots'], { from: 'Their foot were wet.', to: 'Their feet were wet.' }),
      B('A flock of geese flew low.', 'Fix it. Build it.', '<b>Goose</b> changes to <b>geese</b>.', ['gooses'], { from: 'A flock of goose flew low.', to: 'A flock of geese flew low.' }),
      B('The crew is safe.', 'Fix the last line. Pick the verb.', 'A crew is one group: <b>is</b>. You may add <b>whole</b>.', ['are', 'whole'], { from: 'The crew are safe.', to: '*' })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Two childrens ran to the dock.</b>',
    opts: ['Children is already plural. It needs no -s.', 'It should say two child, with the ren taken off.', 'Nothing is wrong with it.'], right: 0,
    why: '<b>Children</b> already means more than one: <b>Two children ran to the dock.</b>', pay: 'Children!',
    fix: B('Two children ran to the dock.', 'Fix it. Build it.', '<b>Children</b> is already plural.', ['childrens']) },
  mixed: [
    P(pl('dish'), '', ['dishs', 'dishes', 'dishies'], 1, '<b>Dish</b> ends in sh: add -es. <b>Dishes</b>.'),
    P('Which word should have a capital?', '<b>We sailed on the bay on sunday.</b>', ['bay', 'sunday', 'sailed'], 1, '<b>Sunday</b> is a special day.'),
    P('Run-on, fragment, or written right?', '<b>The fog lifted, the sun came out.</b>', ['A run-on', 'A fragment', 'Written right'], 0, 'Two sentences with only a comma. A comma alone is not enough.', { keep: true })
  ],
  check: [
    So('Sort: does the word change?', CS, [['mouse', 0], ['sheep', 1], ['goose', 0], ['deer', 1]], 'Changes: <b>mice, geese</b>. Stays the same: <b>sheep, deer</b>.'),
    P(pl('man'), '', ['men', 'mans', 'meen'], 0, '<b>Man</b> changes to <b>men</b>.'),
    P(GRP, '<b>The herd of cows walked slowly.</b>', ['cows', 'herd', 'slowly'], 1, 'A <b>herd</b> is a group of cows.'),
    B('Two children waved at us.', PL1, '<b>Child</b> changes to <b>children</b>.', ['childs'], { show: S('Two (child) waved at us.') }),
    W('Who is right?', '<b>The class ___ quiet.</b>', ['Avrumi', 'is'], ['Tzvi Hirsch', 'are'], 0, 'A class is one group: <b>The class is quiet.</b>', { c: ['Dovid', 'be'] }),
    P(pl('fish'), '', ['fish', 'fishs', 'fishies'], 0, '<b>Fish</b> stays the same.'),
    So('Sort: is it a group word?', GN, [['crew', 0], ['sailor', 1], ['fleet', 0], ['boat', 1]], 'Groups: <b>crew, fleet</b>. One thing: <b>sailor, boat</b>.'),
    P(pl('foot'), '', ['foots', 'feet', 'feets'], 1, '<b>Foot</b> changes to <b>feet</b>.'),
    B('Our teeth were cold.', PL1, '<b>Tooth</b> changes to <b>teeth</b>.', ['tooths'], { show: S('Our (tooth) were cold.') }),
    P(FITG, '<b>A ___ of birds sat on the roof.</b>', ['flock', 'school', 'crew'], 0, 'A group of birds is a <b>flock</b>.'),
    B('The team is here.', VB, 'A team is one group: <b>is</b>.', ['are'], { show: S('The team ___ here.') }),
    P(pl('mouse'), '', ['mouses', 'mices', 'mice'], 2, '<b>Mouse</b> changes to <b>mice</b>.')
  ],
  done: { say: 'I know the tricky plurals!', pic: '/pics/core-c45-b5-ch10.webp', alt: 'The crew charts four accounts in the bakery back room',
    made: 'The 1904 log, copied right', home: 'Find a group at home: a family, a set of dishes, a pile of books.' }
});
