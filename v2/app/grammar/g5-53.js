/* v2/app/grammar/g5-53.js: Grammar Level 5, Lesson 53: Order of adjectives (GRAM.L05.43). Seat GR-B (plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 64. Our own sentences (her rule).
   One step past Lesson 52 (find adjectives): two or three before one noun go in one order.
   The rules taught (each checked against words that could break them):
   - How many first, then what you think (nice, kind, lovely), then size, then age, then color, then the noun:
     two big old red boats; a nice little gray boat.
   Break cases kept out: shape and what it is made of (round, wooden) in the same line; commas between adjectives (lists of what you
   think: two ways); colors that are also nouns in the line; two words of one kind together (big tall).
   Two-right test: every build has one right order by the rule; the others are wrong by it. tworight.js run.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Yehuda in the check.
   Builds on: Level 5, Lesson 52: adjectives. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: the boys list what they saw from the lantern room. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var KIND = 'What does it tell?', KB2 = ['Size', 'Age', 'Color'], KB3 = ['How many', 'What you think', 'Size'], ORD = 'Put them in order. Build it.',
  RO = 'Which one is in the right order?', TA = 'Tap every adjective.', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-53', code: 'GRAM.L05.43', shufPicks: true,
  skill: 'I can put adjectives in order.',
  builds: 'Level 5, Lesson 52: adjectives',
  game: { game: 'switch-yard', skill: 'GRAM.L05.43' },
  photos: [['/pics/core-c45-b5-ch6.webp', 'The boys spot a tiny green boat light far out on the water'], ['/pics/core-c45-b5-ch1.webp', 'The workboat Shoshana and the lighthouse on iron legs']],
  hook: { label: 'Which sounds right?', title: 'Which one sounds right?',
    pic: '/pics/core-c45-b5-ch6.webp', alt: 'The boys spot a tiny green boat light far out on the water',
    pair: [{ text: 'a green tiny light' }, { text: 'a <b>tiny green</b> light' }], point: 'Adjectives go in one order.',
    lines: ['a green tiny light', 'a tiny green light'] },
  hookb: P(RO, '', ['a tiny green light', 'a green tiny light', 'a light tiny green'], 0, 'Size, then color: <b>tiny green</b>.', { pay: 'Yes!' }),
  warm: [
    B('The lamp is bright.', 'Tell it with is or was. Build it.', 'the bright lamp: <b>The lamp is bright.</b>', ['are'], { show: S('the bright lamp') }),
    T('Two tired boys sat on the wet dock.', ['Two', 'tired', 'wet'], TA, '<b>Two</b>, <b>tired</b> and <b>wet</b> tell about nouns.')
  ],
  teach: [
    { label: 'size, age, color', title: 'The order', text: 'Two big old red boats.',
      steps: [['<b>Two</b>: how many. It comes first.', [0], 'hA'],
        ['<b>big</b>: size. <b>old</b>: age.', [1, 2], 'hB'],
        ['<b>red</b>: color, right before the noun.', [3, 4], 'hD']],
      end: 'How many, size, age, color, then the noun.' },
    { label: 'what you think', title: 'What you think comes early.', text: 'A nice little gray boat.',
      steps: [['<b>nice</b> is what we think. It comes before size.', [1], 'hA'],
        ['Then size and color.', [2, 3], 'hB']],
      end: 'How many, what you think, size, age, color, noun.' },
    { label: 'say it', title: 'Say both. Hear it.', vs: 'We saw a red big boat.', text: 'We saw a big red boat.',
      steps: [['Size before color: <b>big red</b>.', [3, 4], 'hA']],
      end: 'The right order sounds right.' }
  ],
  we: [
    So(KIND, KB2, [['big', 0], ['old', 1], ['gray', 2], ['tiny', 0]], 'Size: <b>big, tiny</b>. Age: <b>old</b>. Color: <b>gray</b>.', { hint: 'Ask: how big? how old? what color?' }),
    B('We saw two big gray ships.', ORD, 'How many, size, color: <b>two big gray</b>.', [], { show: S('We saw ___ ships. (big, gray, two)'), hint: 'How many comes first.' }),
    W('Who is right?', RO, ['Binyamin', 'a small old boat<br>Size, then age.'], ['Avrumi', 'an old small boat<br>Age, then size.'], 0, 'Size, then age: <b>a small old boat</b>.', { c: ['Yehuda', 'a boat small old<br>The noun goes first.'], hint: 'Size comes before age.', pay: 'Binyamin got it!' }),
    T('Three tall young sailors waved.', ['Three', 'tall', 'young'], TA, '<b>Three</b> (how many), <b>tall</b> (size), <b>young</b> (age).', { hint: 'Which words tell about sailors?' })
  ],
  levels: ['Level 1: what it tells', 'Level 2: two in order', 'Level 3: three in order'],
  L1: [
    So(KIND, KB2, [['new', 1], ['brown', 2], ['huge', 0], ['young', 1]], 'Size: <b>huge</b>. Age: <b>new, young</b>. Color: <b>brown</b>.'),
    So(KIND, KB3, [['three', 0], ['nice', 1], ['tall', 2], ['lovely', 1]], 'How many: <b>three</b>. What you think: <b>nice, lovely</b>. Size: <b>tall</b>.'),
    P('Which comes first?', S('___ boats (old, two)'), ['two old', 'old two', 'two, old'], 0, 'How many first: <b>two old</b>.'),
    T('Four small white gulls landed.', ['Four', 'small', 'white'], TA, '<b>Four</b> (how many), <b>small</b> (size), <b>white</b> (color).')
  ],
  L2: [
    B('We found a small brown box.', ORD, 'Size, then color: <b>small brown</b>.', [], { show: S('We found a ___ box. (brown, small)') }),
    B('Reb Shimon has a big old lamp.', ORD, 'Size, then age: <b>big old</b>.', [], { show: S('Reb Shimon has a ___ lamp. (big, old)') }),
    B('Three young boys rowed.', ORD, 'How many, then age: <b>Three young</b>.', [], { show: S('___ boys rowed. (three, young)') }),
    P(RO, '', ['a nice new cap', 'a new nice cap', 'a cap nice new'], 0, 'What you think, then age: <b>nice new</b>.'),
    B('We saw a tall gray tower.', ORD, 'Size, then color: <b>tall gray</b>.', [], { show: S('We saw a ___ tower. (gray, tall)') })
  ],
  L3: [
    B('We saw two big old ships.', ORD, 'How many, size, age: <b>two big old</b>.', [], { show: S('We saw ___ ships. (big, old, two)') }),
    B('Cody has a nice little red boat.', ORD, 'What you think, size, color: <b>nice little red</b>.', [], { show: S('Cody has a ___ boat. (little, nice, red)') }),
    B('Five small white gulls flew.', ORD, 'How many, size, color: <b>Five small white</b>.', [], { show: S('___ gulls flew. (five, small, white)') }),
    B('The keeper lit a big new yellow lamp.', ORD, 'Size, age, color: <b>big new yellow</b>.', [], { show: S('The keeper lit a ___ lamp. (big, new, yellow)') })
  ],
  big: { label: 'Write what we saw', pic: '/pics/core-c45-b5-ch6.webp', alt: 'The boys spot a tiny green boat light far out on the water',
    lines: ['<b>Tzvi Hirsch\'s list of what we saw, first try:</b>', 'a green tiny light · an old big ship · gray two boats · a new nice rope'],
    steps: [
      B('We saw a tiny green light.', FIX, 'Size, then color: <b>tiny green</b>.', [], { from: 'a green tiny light', to: '*', pay: 'On the list!' }),
      B('We saw a big old ship.', FIX, 'Size, then age: <b>big old</b>.', [], { from: 'an old big ship', to: '*' }),
      B('We saw two gray boats.', FIX, 'How many first: <b>two gray</b>.', [], { from: 'gray two boats', to: '*' }),
      B('We saw a nice new rope.', FIX, 'What you think, then age: <b>nice new</b>.', [], { from: 'a new nice rope', to: '*' }),
      W('Who is right?', RO, ['Tzvi Hirsch', 'three tall young men<br>How many, size, age.'], ['Yehuda', 'tall three young men<br>Size comes first.'], 0, 'How many, size, age: <b>three tall young</b>.', { c: ['Binyamin', 'young tall three men<br>Age comes first.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>We rode in a red little boat.</b>',
    opts: ['Size comes before color: little red.', 'Red needs a capital.', 'Nothing. It is right.'], right: 0,
    why: 'Size, then color: <b>a little red boat</b>.', pay: 'You got it!',
    fix: B('We rode in a little red boat.', FIX, 'Size, then color: <b>little red</b>.', []) },
  mixed: [
    P('Which word is an adjective?', S('The sea was calm.'), ['calm', 'sea', 'was'], 0, '<b>calm</b> tells about the sea.'),
    P('Which one has the comma right?', '', ['If it snows, we will stay.', 'If it snows we, will stay.', 'If, it snows we will stay.'], 0, 'The if clause is first: a comma after it.'),
    P('Which word fits?', S('Cody laughed ___ he was wet. (a surprise)'), ['although', 'because', 'if'], 0, 'A surprise: <b>although</b>.'),
    P('Which noun does it name again?', S('Cody, the captain\'s son, waved.'), ['Cody', 'the captain', 'son'], 0, 'The captain\'s son is <b>Cody</b>.')
  ],
  check: [
    So(KIND, KB2, [['large', 0], ['old', 1], ['black', 2], ['short', 0]], 'Size: <b>large, short</b>. Age: <b>old</b>. Color: <b>black</b>.'),
    B('We met two kind old men.', ORD, 'How many, what you think, age: <b>two kind old</b>.', [], { show: S('We met ___ men. (kind, old, two)') }),
    B('Avrumi found a small gray stone.', ORD, 'Size, then color: <b>small gray</b>.', [], { show: S('Avrumi found a ___ stone. (gray, small)') }),
    W('Who is right?', RO, ['Yehuda', 'a big blue boat<br>Size, then color.'], ['Avrumi', 'a blue big boat<br>Color, then size.'], 0, 'Size, then color: <b>a big blue boat</b>.', { c: ['Tzvi Hirsch', 'a boat big blue<br>The noun goes first.'] }),
    T('Two tall old trees stood there.', ['Two', 'tall', 'old'], TA, '<b>Two</b> (how many), <b>tall</b> (size), <b>old</b> (age).'),
    B('The boys rowed a long white boat.', ORD, 'Size, then color: <b>long white</b>.', [], { show: S('The boys rowed a ___ boat. (long, white)') }),
    P(RO, '', ['four big brown dogs', 'big four brown dogs', 'brown big four dogs'], 0, 'How many, size, color: <b>four big brown</b>.'),
    B('We saw a lovely old lighthouse.', ORD, 'What you think, then age: <b>lovely old</b>.', [], { show: S('We saw a ___ lighthouse. (lovely, old)') }),
    So(KIND, KB3, [['six', 0], ['lovely', 1], ['huge', 2]], 'How many: <b>six</b>. What you think: <b>lovely</b>. Size: <b>huge</b>.'),
    B('Reb Shimon has three young sons.', ORD, 'How many, then age: <b>three young</b>.', [], { show: S('Reb Shimon has ___ sons. (three, young)') }),
    P('Where does red go?', S('two big boats (red)'), ['after big', 'before two', 'after two'], 0, 'Color comes last, right before the noun: <b>two big red boats</b>.'),
    B('A big old ship came in.', ORD, 'Size, then age: <b>big old</b>.', [], { show: S('A ___ ship came in. (big, old)') })
  ],
  done: { say: 'I can put adjectives in order!', pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    made: 'The list of what we saw', home: 'Tell about your coat with two adjectives: my big blue coat.' }
});
