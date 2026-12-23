/* v2/app/grammar/g4-8.js: Grammar Level 4, Lesson 8: Singular and plural nouns (GRAM.L04.08). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - Singular means one; plural means more than one. Most nouns add -s (desk, desks).
   - Nouns that end in s, x, ch or sh add -es when you hear an extra part (box-es, bench-es, dish-es, class-es). ch that says k
     (stomach) just adds -s: no such word is used.
   - A consonant before y: change y to i and add -es (story, stories). A vowel before y: just add -s (day, days; key, keys; boy, boys).
   - Many nouns that end in f or fe change to -ves (leaf, shelf, knife, wolf, half). The teach card says "many": roof and cliff
     just add -s, so no item asks about an f word outside that list. Irregular plurals (men, mice) are Lesson 9.
   Decoys are real mistakes boys make (boxs, storys, keies, leafs), never a second right spelling (no busses).
   Builds on: Level 4, Lesson 7: common and proper nouns. Engine: gr-unit.js. Story: Book B1, The Empty Silver Box. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var YN = ['Yes', 'No'];
var SE = ['Add -s', 'Add -es'];
var YS = ['-ies (story)', '-s (day)'];
var PLB = 'Build it. Pick the right plurals.';
var PL1 = 'Build it. Pick the right plural.';
var pl = function (w) { return 'Pick the plural of ' + w + '.'; };
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-8', code: 'GRAM.L04.08',
  skill: 'I can spell plural nouns: -s, -es, -ies and -ves.',
  builds: 'Level 4, Lesson 7: common and proper nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L04.08' },
  alt: { 'The custodian had many keys.': ['The custodian had two keys.'] },
  photos: [['/pics/core-c45-b1-ch3-leaves.webp', 'Leaves on the stairs going up'], ['/pics/core-c45-b1-ch4-gomez.webp', 'The custodian finds the boys on the third floor'], ['/pics/core-c45-b1-ch7.webp', 'The boys lean close over Avrumi\'s drawing of an esrog']],
  hook: { label: 'Up the stairs', title: 'One, or <em>more than one</em>?',
    pic: '/pics/core-c45-b1-ch3-leaves.webp', alt: 'Leaves on the stairs going up',
    pair: [{ text: 'One <b>leaf</b> fell.' }, { text: 'A pile of <b>leaves</b>!' }], point: 'More than one? The noun is spelled a new way.',
    lines: ['One <b>leaf</b> fell. Then a pile of <b>leaves</b>!', 'One <b>box</b>. Two <b>boxes</b>.', 'Today: spell nouns for <b>more than one</b>.'] },
  hookb: P('How do you spell two of them?', '<b>One box, two ___</b>', ['boxs', 'boxes', 'boxies'], 1, 'Say it: <b>box-es</b>. You can hear the extra part.', { pay: 'Boxes!' }),
  warm: [
    P('Which word should have a capital?', '<b>The boys searched for the esrog on thursday.</b>', ['esrog', 'thursday', 'searched'], 1, '<b>Thursday</b> is a special day: a proper noun.'),
    P('Run-on, fragment, or written right?', '<b>The hall was dark we found the light.</b>', ['A run-on', 'A fragment', 'Written right'], 0, 'Two sentences: <b>The hall was dark</b> and <b>we found the light</b>.', { keep: true })
  ],
  teach: [
    { label: 'add -s', title: 'Most nouns: add <em>-s</em>.', text: 'One desk, two desks. One boy, three boys.',
      steps: [['<b>Desk</b>: one. It is <b>singular</b>.', [1], 'hB'], ['<b>Desks</b>: more than one. It is <b>plural</b>.', [4], 'hA'], ['<b>Boy</b> has a vowel before y. Just add -s: <b>boys</b>.', [10], 'hA']],
      end: 'Singular means one. Plural means more than one.' },
    { label: 'add -es', title: 'Hear an extra part? Add <em>-es</em>.', text: 'We stacked the boxes on two benches.',
      steps: [['<b>Box</b> ends in x: <b>boxes</b>.', [3], 'hA'], ['<b>Bench</b> ends in ch: <b>benches</b>.', [6], 'hA'], ['Say it: box-es. You can hear the extra part.', []]],
      end: 'Hear an extra part, like box-es? Add -es.' },
    { label: 'y and f words', title: 'Nouns that end in <em>y</em> or <em>f</em>.', text: 'The rebbe told stories about leaves.',
      steps: [['<b>Story</b>: no vowel before y. Change y to i, add -es: <b>stories</b>.', [3], 'hA'], ['<b>Leaf</b>: change f to v, add -es: <b>leaves</b>.', [5], 'hA'], ['A vowel before y? Just add -s: <b>day, days</b>.', []], ['<b>Knife</b> ends in fe. Change fe to v, add -es: <b>knives</b>.', []]],
      end: 'Story, stories. Day, days. Leaf, leaves. Knife, knives.' }
  ],
  we: [
    So('Sort: add -s or add -es?', SE, [['desk', 0], ['bench', 1], ['key', 0], ['glass', 1]], 'You hear an extra part: <b>bench-es, glass-es</b>. Just -s: <b>desks, keys</b>.', { hint: 'Hear an extra part? Add -es.' }),
    P(pl('story'), '', ['storys', 'stories', 'storyes'], 1, 'No vowel before y: change y to i, add -es. <b>Stories</b>.', { hint: 'What comes right before the y?' }),
    B('The leaves fell on the benches.', PLB, 'Leaf: <b>leaves</b>. Bench ends in ch: <b>benches</b>.', ['leafs', 'benchs'], { show: S('The (leaf) fell on the (bench).'), hint: 'Look at the last letters.' }),
    W('Who is right?', '<b>One key, two ___</b>', ['Avrumi', 'keies'], ['Tzvi Hirsch', 'keys'], 1, 'A vowel (e) comes before y. Just add -s: <b>keys</b>.', { c: ['Yehuda', 'keyes'], hint: 'Is there a vowel before the y?', pay: 'Tzvi Hirsch got it!' })
  ],
  levels: ['Level 1: -s or -es?', 'Level 2: y and f nouns', 'Level 3: build it with plurals'],
  L1: [
    So('Sort: add -s or add -es?', SE, [['dish', 1], ['door', 0], ['fox', 1], ['book', 0]], 'Add -es: <b>dishes, foxes</b>. Just -s: <b>doors, books</b>.'),
    So('Sort: add -s or add -es?', SE, [['class', 1], ['pen', 0], ['lunch', 1], ['hat', 0]], 'Add -es: <b>classes, lunches</b>. Just -s: <b>pens, hats</b>.'),
    P(pl('box'), '', ['boxs', 'boxes', 'boxies'], 1, '<b>Box</b> ends in x: add -es. <b>Boxes</b>.'),
    P(pl('bus'), '', ['buses', 'buss', 'busies'], 0, '<b>Bus</b> ends in s: add -es. <b>Buses</b>.'),
    P(pl('brush'), '', ['brushs', 'brushies', 'brushes'], 2, '<b>Brush</b> ends in sh: add -es. <b>Brushes</b>.'),
    P(pl('chair'), '', ['chaires', 'chairs', 'chairies'], 1, '<b>Chair</b> needs only -s. <b>Chairs</b>.')
  ],
  L2: [
    So('Sort: how does the y change?', YS, [['penny', 0], ['toy', 1], ['family', 0], ['key', 1]], 'No vowel before y: <b>pennies, families</b>. A vowel before y: <b>toys, keys</b>.'),
    P(pl('party'), '', ['partys', 'partyes', 'parties'], 2, 'No vowel before y: <b>parties</b>.'),
    P(pl('day'), '', ['days', 'daies', 'dayes'], 0, 'A vowel (a) before y: just -s. <b>Days</b>.'),
    P(pl('shelf'), '', ['shelves', 'shelfs', 'shelfves'], 0, 'Change f to v, add -es: <b>shelves</b>.'),
    P(pl('knife'), '', ['knifes', 'knifves', 'knives'], 2, 'Ends in fe? Change fe to ves: <b>knives</b>.'),
    W('Who is right?', '<b>One leaf, a pile of ___</b>', ['Yehuda', 'leaves'], ['Tzvi Hirsch', 'leafes'], 0, 'Change f to v, add -es: <b>leaves</b>.', { c: ['Avrumi', 'leafs'] })
  ],
  L3: [
    B('Two boxes sat on the shelves.', PLB, 'Box: <b>boxes</b>. Shelf: <b>shelves</b>.', ['boxs', 'shelfs'], { show: S('Two (box) sat on the (shelf).') }),
    B('The boys told stories.', PLB, 'A vowel before y: <b>boys</b>. No vowel before y: <b>stories</b>.', ['storys', 'boies'], { show: S('The (boy) told (story).') }),
    B('We washed the dishes.', PL1, '<b>Dish</b> ends in sh: <b>dishes</b>.', ['dishs'], { show: S('We washed the (dish).') }),
    B('Leaves covered the stairs.', PLB, 'Leaf: <b>leaves</b>. Stair: <b>stairs</b>.', ['leafs', 'stairies'], { show: S('(Leaf) covered the (stair).') }),
    B('The families sat on benches.', PLB, 'Family: <b>families</b>. Bench: <b>benches</b>.', ['familys', 'benchs'], { show: S('The (family) sat on (bench).') }),
    B('We waited three days.', PL1, 'A vowel before y: just -s. <b>Days</b>.', ['daies'], { show: S('We waited three (day).') })
  ],
  big: { label: 'Fix the search list', pic: '/pics/core-c45-b1-ch4-gomez.webp', alt: 'The custodian finds the boys on the third floor',
    lines: ['<b>What we found on the third floor:</b>', 'We found two box. We saw three bench. We saw a pile of leaf. The custodian had many key.'],
    steps: [
      T('We found two box. We saw three bench. We saw a pile of leaf. The custodian had many key.', ['box', 'bench', 'leaf', 'key'], 'Tap the 4 nouns that should be plural.', 'More than one: <b>boxes, benches, leaves, keys</b>.', { pay: 'You found all four!' }),
      B('We found two boxes.', 'Fix it. Build it.', '<b>Box</b> ends in x: <b>boxes</b>.', ['boxs'], { from: 'We found two box.', to: 'We found two boxes.' }),
      B('We saw three benches.', 'Fix it. Build it.', '<b>Bench</b> ends in ch: <b>benches</b>.', ['benchs'], { from: 'We saw three bench.', to: 'We saw three benches.' }),
      B('We saw a pile of leaves.', 'Fix it. Build it.', 'Change f to v, add -es: <b>leaves</b>.', ['leafs'], { from: 'We saw a pile of leaf.', to: 'We saw a pile of leaves.' }),
      B('The custodian had many keys.', 'Add the last line. Pick the plural.', 'A vowel before y: just -s. <b>Keys</b>.', ['keies', 'two'], { to: '*', show: S('The custodian had many (key).') })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>We read two storys.</b>',
    opts: ['No vowel before y. It should be stories.', 'It should say two story, with no s at the end.', 'Nothing is wrong with it.'], right: 0,
    why: 'No vowel before y: change y to i, add -es. <b>Stories</b>.', pay: 'Stories!',
    fix: B('We read two stories.', 'Fix it. Build it.', 'No vowel before y: <b>stories</b>.', ['storys']) },
  mixed: [
    P('Which word should have a capital?', '<b>We traveled to baltimore in the springtime.</b>', ['traveled', 'baltimore', 'springtime'], 1, '<b>Baltimore</b> is a special place. <b>springtime</b> is a season: small.'),
    P('Which one fixes the run-on?', '<b>The bell rang we ran inside.</b>', ['The bell rang. We ran inside.', 'The bell rang, we ran inside.', 'The bell. Rang we ran inside.'], 0, 'A period after <b>rang</b>, and a capital on <b>We</b>.'),
    P('What is the simple predicate?', '<b>The custodian locked the door.</b>', ['custodian', 'locked', 'door'], 1, 'What did he do? He <b>locked</b>. That is the verb.')
  ],
  check: [
    So('Sort: add -s or add -es?', SE, [['peach', 1], ['bag', 0], ['dress', 1], ['cup', 0]], 'Add -es: <b>peaches, dresses</b>. Just -s: <b>bags, cups</b>.'),
    P(pl('city'), '', ['citys', 'cities', 'cityes'], 1, 'No vowel before y: <b>cities</b>.'),
    P(pl('leaf'), '', ['leafs', 'leafves', 'leaves'], 2, 'Change f to v, add -es: <b>leaves</b>.'),
    B('The boys carried boxes.', PLB, 'A vowel before y: <b>boys</b>. Box ends in x: <b>boxes</b>.', ['boxs', 'boies'], { show: S('The (boy) carried (box).') }),
    W('Who is right?', '<b>One monkey ran. Then two ___ ran.</b>', ['Binyamin', 'Two monkeys ran.'], ['Dovid', 'Two monkies ran.'], 0, 'A vowel (e) before y: just -s. <b>Monkeys</b>.', { c: ['Avrumi', 'Two monkeyes ran.'] }),   /* LOOK-34: over 14 letters, the cards stack in rows; 'monkeyes' spilled out of its card at 1366 */
    P(pl('wolf'), '', ['wolves', 'wolfs', 'wolfves'], 0, 'Change f to v, add -es: <b>wolves</b>.'),
    So('Sort: how does the y change?', YS, [['baby', 0], ['boy', 1], ['berry', 0], ['day', 1]], 'No vowel before y: <b>babies, berries</b>. A vowel before y: <b>boys, days</b>.'),
    P(pl('lunch'), '', ['lunchs', 'lunches', 'lunchies'], 1, '<b>Lunch</b> ends in ch: <b>lunches</b>.'),
    B('We ate the cherries.', PL1, 'No vowel before y: <b>cherries</b>.', ['cherrys'], { show: S('We ate the (cherry).') }),
    P(pl('half'), '', ['halfs', 'halfves', 'halves'], 2, 'Change f to v, add -es: <b>halves</b>.'),
    B('Two classes saw the shelves.', PLB, 'Class: <b>classes</b>. Shelf: <b>shelves</b>.', ['classs', 'shelfs'], { show: S('Two (class) saw the (shelf).') }),
    P(pl('toy'), '', ['toies', 'toys', 'toyes'], 1, 'A vowel (o) before y: just -s. <b>Toys</b>.')
  ],
  done: { say: 'I can spell plurals!', pic: '/pics/core-c45-b1-ch7.webp', alt: 'The boys lean close over Avrumi\'s drawing of an esrog',
    made: 'The search list, fixed', home: 'Count things at home and say the plural: two dishes, three boxes.' }
});
