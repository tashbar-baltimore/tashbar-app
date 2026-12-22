/* v2/app/grammar/g5-15.js: Grammar Level 5, Lesson 15: Singular and plural nouns (GRAM.L05.12). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lessons 18-19 (joined; the review lesson goes to the game).
   Our own sentences (her rule).
   One step past Lessons 12-14 (kinds of nouns) and the Level 3-4 plurals (-s, -es): here he chooses the spelling rule
   that fits each noun, including y, f and the words that change.
   The rules taught (each checked against words that could break them):
   - Most nouns add -s (gull, boat, rope).
   - Nouns ending in s, x, z, ch or sh add -es (bus, box, bench, dish).
   - A consonant before y: change y to i and add -es (city, cities; family, families). A vowel before y: add -s (bay,
     bays; tray, trays; key, keys).
   - Some f and fe words change to v: leaf, loaf, shelf, half (+ -es), knife (+ -s). "Some", never "all" (roof, chief,
     chef: never shown).
   - Some plurals change the word: man, men; child, children; tooth, teeth; foot, feet; mouse, mice.
   Break cases kept out: fish, sheep, deer (one form for one and many: never tapped, never sorted); words with two right
   plurals (scarf, hoof, dwarf); -o words (potatoes, pianos); ch said like k (stomachs).
   Two-right test: every pick has one right spelling; every sort word fits one rule; tap sentences hold no word that is
   one or many by its look alone (MISTAKES 89); builds give the right plural and its wrong spelling as the decoy tile.
   Who's right?: Binyamin right in Together, Yehuda in the big step, Avrumi in the check (rotation plan in the
   3L3 HANDOFF).
   Builds on: Level 5, Lesson 12: common and proper nouns. Engine: gr-unit.js.
   Story: Book B5 and the shul's Chanukah party after the trip (benches, knives, trays, the children). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WP = 'Which plural is spelled right?';
var HP = 'How do you make it plural?', HPO = ['Add -s.', 'Add -es.', 'Change y to i and add -es.'];
var HQ = 'How do you make it plural?', HQO = ['Change f to v and add -es.', 'Add -s.', 'Change the whole word.'];
var MP = 'Make it more than one. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-15', code: 'GRAM.L05.12', shufPicks: true, scene: true,
  skill: 'I can spell plural nouns.',
  builds: 'Level 5, Lesson 12: common and proper nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.12' },
  alt: { 'We cut the bread with two knives.': ['With two knives we cut the bread.'], 'The keeper climbed the stairs with two buckets.': ['With two buckets the keeper climbed the stairs.'], 'We put the loaves on the shelves.': ['On the shelves we put the loaves.'], 'We saw three mice in the shed.': ['In the shed we saw three mice.'], 'Set out ten knives for the latkes.': ['For the latkes set out ten knives.', 'Set ten knives out for the latkes.', 'For the latkes set ten knives out.'], 'The gulls flew over the boxes.': ['Over the boxes the gulls flew.'] },   /* other right orders (GRAM-G5-C review, 3L4): a time or place phrase moved to the front or back; FIX4 */
  photos: [['/pics/core-c45-b5-ch10.webp', 'The crew charts four accounts in the bakery back room'], ['/pics/core-c45-b5-ch1.webp', 'The workboat Shoshana and the lighthouse on iron legs'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'One or many?', title: 'Two box? Two boxes!',
    pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    pair: [{ text: 'We carried two box.' }, { text: 'We carried two <b>boxes</b>.' }], point: 'More than one needs the plural spelling.',
    lines: ['We carried two box.', 'We carried two <b>boxes</b>.'] },
  hookb: P(WP, 'We carried two ___.', ['boxs', 'boxes', 'boxies'], 1, 'Box ends in x: add <b>-es</b>.', { pay: 'Spelled right!' }),
  warm: [
    P('Does the bold word need a capital?', 'We left on <b>sunday</b>.', ['Yes: it is a name.', 'No: it is any one of a kind.', 'Yes: it starts the sentence.'], 0, 'A day\'s name gets a capital: <b>Sunday</b>.'),
    P('What is the bold word?', 'The boys showed great <b>patience</b>.', ['a concrete noun', 'an abstract noun', 'not a noun'], 1, 'Patience is an idea: <b>abstract</b>.')
  ],
  teach: [
    { label: '-s or -es', title: 'Add -s or -es.', text: 'One gull. Two gulls. One dish. Two dishes.',
      steps: [['Most nouns just add <b>-s</b>.', [4], 'hA'],
        ['After <b>sh</b>, add <b>-es</b>.', [10], 'hB'],
        ['The same after s, x, z and ch.', [7, 10], 'hD']],
      end: 'Add -es after s, x, z, ch and sh.' },
    { label: 'words with y', title: 'Look before the y.', text: 'One city. Two cities. One bay. Two bays.',
      steps: [['A <b>t</b> before y: change y to i, add <b>-es</b>.', [4], 'hA'],
        ['An <b>a</b> before y: just add <b>-s</b>.', [10], 'hB'],
        ['Check the letter before the y.', [1, 7], 'hD']],
      end: 'Consonant and y: ies. Vowel and y: add s.' },
    { label: 'f to v', title: 'Some f words change.', text: 'One loaf. Two loaves. One knife. Two knives.',
      steps: [['<b>Loaf</b>: change f to v, add <b>-es</b>.', [4], 'hA'],
        ['<b>Knife</b>: change f to v, add <b>-s</b>.', [10], 'hB'],
        ['Learn these words by heart.', [1, 7], 'hD']],
      end: 'Some f words change: leaf, loaf, shelf, half, knife.' },
    { label: 'new words', title: 'Some plurals change the word.', text: 'One man. Two men. One child. Two children.',
      steps: [['<b>Man</b> becomes <b>men</b>.', [1, 4], 'hA'],
        ['<b>Child</b> becomes <b>children</b>.', [7, 10], 'hB'],
        ['No -s at all.', [4, 10], 'hD']],
      end: 'Some plurals change the word: men, children, teeth, feet, mice.' }
  ],
  we: [
    W('Who is right?', 'One city, two ___.', ['Tzvi Hirsch', 'Citys<br>Just add -s.'], ['Binyamin', 'Cities<br>A t before y: change y to i, add -es.'], 1, 'A consonant before y: <b>cities</b>.', { c: ['Avrumi', 'Cityes<br>Add -es to the y.'], hint: 'Look at the letter before y.', pay: 'Binyamin got it!' }),
    P(HP, 'One <b>bench</b>, two ___.', HPO, 1, 'Bench ends in ch: <b>benches</b>.', { hint: 'How does it end?' }),
    So('How does each one change?', ['Add -s', 'Add -es', 'y to ies'], [['rope', 0], ['bus', 1], ['family', 2], ['tray', 0]], 'Add -s: <b>ropes, trays</b>. Add -es: <b>buses</b>. y to ies: <b>families</b>.', { hint: 'Look at the last letters.' }),
    B('The boys packed three loaves.', MP, 'Loaf: change f to v, add -es: <b>loaves</b>.', ['loafs'], { show: S('The boys packed three ___. (loaf)'), hint: 'Loaf is an f word that changes.' })
  ],
  levels: ['Level 1: which rule?', 'Level 2: spell it right', 'Level 3: build it'],
  L1: [
    P(HP, 'One <b>box</b>, two ___.', HPO, 1, 'Box ends in x: <b>boxes</b>.'),
    P(HP, 'One <b>gull</b>, two ___.', HPO, 0, 'Most nouns add -s: <b>gulls</b>.'),
    P(HP, 'One <b>berry</b>, two ___.', HPO, 2, 'An r before y: <b>berries</b>.'),
    P(HP, 'One <b>key</b>, two ___.', HPO, 0, 'An e before y: just add -s: <b>keys</b>.'),
    P(HQ, 'One <b>shelf</b>, two ___.', HQO, 0, 'Shelf changes: <b>shelves</b>.'),
    P(HQ, 'One <b>tooth</b>, two ___.', HQO, 2, 'Tooth changes the word: <b>teeth</b>.')
  ],
  L2: [
    P(WP, 'Two ___ blew off the tree.', ['leafs', 'leaves', 'leafes'], 1, 'Leaf changes f to v: <b>leaves</b>.'),
    P(WP, 'The ___ sang in the shul.', ['childs', 'childrens', 'children'], 2, 'Child changes the word: <b>children</b>.'),
    P(WP, 'We passed three ___ on the trip.', ['cities', 'citys', 'cityes'], 0, 'A t before y: <b>cities</b>.'),
    P(WP, 'The boat sailed past two ___.', ['baies', 'bays', 'bayes'], 1, 'An a before y: just add -s: <b>bays</b>.'),
    P(WP, 'Cody washed the ___.', ['dishs', 'dishies', 'dishes'], 2, 'Dish ends in sh: <b>dishes</b>.'),
    T('Two men carried the benches past the dock.', ['men', 'benches'], 'Tap every plural noun.', 'More than one: <b>men</b> and <b>benches</b>. Dock is one.')
  ],
  L3: [
    B('We cut the bread with two knives.', MP, 'Knife: change f to v, add -s: <b>knives</b>.', ['knifes'], { show: S('We cut the bread with two ___. (knife)') }),
    B('Three families came to the party.', MP, 'An l before y: <b>families</b>.', ['familys'], { show: S('Three ___ came to the party. (family)') }),
    B('The boys stood on their feet.', MP, 'Foot changes the word: <b>feet</b>.', ['foots'], { show: S('The boys stood on their ___. (foot)') }),
    B('The gulls flew over the boxes.', MP, 'Box ends in x: <b>boxes</b>.', ['boxs'], { show: S('The gulls flew over the ___. (box)') })
  ],
  big: { label: 'Write the Chanukah party list', pic: '/pics/core-c45-b5-ch10.webp', alt: 'The crew charts four accounts in the bakery back room',
    lines: ['<b>Nosson\'s list for the shul Chanukah party, first try:</b>', 'We need five bench. Set out ten knife for the latkes. Invite all the child. Fill two tray with doughnuts.'],
    steps: [
      B('We need five benches.', MP, 'Bench ends in ch: <b>benches</b>.', ['benchs'], { from: 'We need five bench.', to: 'We need five benches.', pay: 'On the list!' }),
      B('Set out ten knives for the latkes.', MP, 'Knife changes f to v: <b>knives</b>.', ['knifes'], { from: 'Set out ten knife for the latkes.', to: 'Set out ten knives for the latkes.' }),
      B('Invite all the children.', MP, 'Child changes the word: <b>children</b>.', ['childs'], { from: 'Invite all the child.', to: 'Invite all the children.' }),
      B('Fill two trays with doughnuts.', MP, 'An a before y: just add -s: <b>trays</b>.', ['traies'], { from: 'Fill two tray with doughnuts.', to: 'Fill two trays with doughnuts.' }),
      W('Who is right?', 'Which plural is spelled right?', ['Tzvi Hirsch', 'Two monkies<br>Change y to i and add -es.'], ['Yehuda', 'Two monkeys<br>An e before y: just add -s.'], 1, 'A vowel before y: <b>monkeys</b>.', { c: ['Binyamin', 'Two monkeyes<br>Add -es to every y.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>We saw three mouses in the shed.</b>',
    opts: ['Mouse changes the word: mice.', 'It should be mousies.', 'Nothing. It is right.'], right: 0,
    why: '<b>Mouse</b> changes the word: one mouse, three <b>mice</b>.', pay: 'Sharp!',
    fix: B('We saw three mice in the shed.', 'Fix it. Build it.', 'One mouse, three <b>mice</b>.', ['mouses']) },
  mixed: [
    P('Which one is written right?', '', ['We met Cody in Baltimore.', 'We met cody in Baltimore.', 'We met Cody in baltimore.'], 0, 'Two names, two capitals.'),
    P('What is it?', '<b>The bell rang the boys came down.</b>', ['a run-on', 'a fragment', 'a whole sentence'], 0, 'Two whole sentences, no stop: a <b>run-on</b>.'),
    P('Which noun is abstract?', '<b>The boys felt joy at the party.</b>', ['boys', 'joy', 'party'], 1, '<b>Joy</b> is a feeling.'),
    P('Which word fits the meaning?', '<b>We lit the candles ___ it got dark.</b> (the same time)', ['when', 'because', 'if'], 0, 'At the same time: <b>when</b>.')
  ],
  check: [
    P(HP, 'One <b>glass</b>, two ___.', HPO, 1, 'Glass ends in s: <b>glasses</b>.'),
    P(HP, 'One <b>story</b>, two ___.', HPO, 2, 'An r before y: <b>stories</b>.'),
    P(HP, 'One <b>boat</b>, two ___.', HPO, 0, 'Most nouns add -s: <b>boats</b>.'),
    P(HQ, 'One <b>man</b>, two ___.', HQO, 2, 'Man changes the word: <b>men</b>.'),
    P(HQ, 'One <b>half</b>, two ___.', HQO, 0, 'Half changes: <b>halves</b>.'),
    P(WP, 'Cody lost two baby ___.', ['tooths', 'teeth', 'teeths'], 1, 'Tooth changes the word: <b>teeth</b>.'),
    So('How does each one change?', ['Add -s', 'Add -es', 'y to ies'], [['donkey', 0], ['fox', 1], ['penny', 2], ['lamp', 0]], 'Add -s: <b>donkeys, lamps</b>. Add -es: <b>foxes</b>. y to ies: <b>pennies</b>.'),
    B('The keeper climbed the stairs with two buckets.', MP, 'Most nouns add -s: <b>buckets</b>.', ['buckes'], { show: S('The keeper climbed the stairs with two ___. (bucket)') }),
    B('We put the loaves on the shelves.', MP, 'Loaf and shelf change f to v: <b>loaves</b>, <b>shelves</b>.', ['shelfs'], { show: S('We put the loaves on the ___. (shelf)') }),
    W('Who is right?', 'One wish, two ___.', ['Yehuda', 'Wishs<br>Most nouns add -s.'], ['Avrumi', 'Wishes<br>It ends in sh: add -es.'], 1, 'Wish ends in sh: <b>wishes</b>.', { c: ['Binyamin', 'Wishies<br>Add -ies at the end.'] })
  ],
  done: { say: 'I can spell plural nouns!', pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    made: 'Nosson\'s party list', home: 'Find three plural nouns in your kitchen.' }
});
