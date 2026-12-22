/* v2/app/grammar/g2-10.js: Grammar Grade 2, Lesson 10: Irregular plural nouns (men, feet, children).
   SOURCE: skill and order from her grammar books (Grade 3 book lessons 25-26: Irregular Plural Nouns). Our own sentences (her rule).
   The rule taught: some nouns do not add -s or -es. Some change inside (man, men; foot, feet; tooth, teeth; mouse, mice; goose, geese),
   one adds -ren (child, children), and some stay the same (sheep, fish, deer). These are learned by heart.
   Builds on: Lesson 8, plurals with -s and -es. Engine: gr-unit.js. Story: Shmuli's loose tooth. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find, Sp = GR.spell;
var IR = ['Adds -s or -es', 'It changes', 'Stays the same'];
GRU({
  id: 'gr-g2-10', code: 'GRAM.L02.10',
  skill: 'I can spell plurals that change.',
  builds: 'Lesson 8: plurals with -s and -es',
  alt: { 'I lost two teeth.': ['I lost one tooth.'] },
  photos: [['/pics/g1-tooth-p1.webp', 'Shmuli wiggles a loose front tooth while Eli watches'], ['/pics/g1-tooth-p5.webp', 'Shmuli, Abba and Eli search the kitchen'], ['/pics/g1-tooth-p8.webp', 'Shmuli holds up his tiny tooth']],
  hook: { label: 'The lost tooth', title: 'Plurals that change.',
    pic: '/pics/g1-tooth-p1.webp', alt: 'Shmuli wiggles a loose front tooth with his finger while Eli watches',
    pair: [{ text: 'One <b>tooth</b>.' }, { text: 'Two <b>teeth</b>.' }], point: 'Some nouns do not add -s. They change inside.',
    lines: ['One <b>tooth</b>. Two... <b>tooths</b>? No!', 'We say two <b>teeth</b>.', 'Today: plurals that <b>change</b>.'] },
  hookb: P('One tooth, two ___?', '', ['tooths', 'teeth', 'teeths'], 1, 'Tooth does not add -s. It changes: <b>teeth</b>.', { pay: 'Teeth!' }),
  warm: [
    Sp('dishes', 'Spell the word for more than one.', 'Eli dried the ___.', '<b>Dish</b> ends in sh. Add -es: <b>dishes</b>.'),
    Sp('lunches', 'Spell the word for more than one.', 'We packed two ___.', '<b>lunch</b> + es = <b>lunches</b>.')
  ],
  teach: [
    { label: 'changes inside', title: 'Some plurals <em>change inside</em>.', text: 'Shmuli has two loose teeth.',
      steps: [['One <b>tooth</b>. The oo changes to ee: <b>teeth</b>.', [4], 'hD'], ['No -s at all!', []], ['Same with <b>foot, feet</b> and <b>goose, geese</b>.', []]],
      end: 'Tooth, teeth. Foot, feet. Goose, geese.' },
    { label: 'more that change', title: 'Learn these by <em>heart</em>.', text: 'The men and children laughed.',
      steps: [['One <b>man</b>, two <b>men</b>. The a changes to e.', [1], 'hD'], ['One <b>child</b>, two <b>children</b>. Add -ren.', [3], 'hD'], ['One <b>mouse</b>, two <b>mice</b>.', []]],
      end: 'Man, men. Child, children. Mouse, mice.' },
    { label: 'stays the same', title: 'Some plurals stay the <em>same</em>.', text: 'Zeidy saw three sheep and two fish.',
      steps: [['One <b>sheep</b>, three <b>sheep</b>. No change!', [3], 'hA'], ['One <b>fish</b>, two <b>fish</b>. No change!', [6], 'hA'], ['Also <b>deer</b>: one deer, two deer.', []]],
      end: 'Sheep, fish, deer: the same for one or more.' }
  ],
  we: [
    So('Sort: how does it make a plural?', IR, [['cup', 0], ['tooth', 1], ['sheep', 2], ['man', 1]], 'Cups (adds -s). Teeth, men (change, no -s). Sheep (stays).', { hint: 'Say one, then two.' }),
    W('One foot, two ___. Who\'s right?', '', ['Avi', 'foots'], ['Dovid', 'feet'], 1, '<b>Foot</b> changes inside: <b>feet</b>.', { hint: 'Tooth, teeth. Foot...?', pay: 'Dovid knows feet!' }),
    Sp('children', 'Spell the word for more than one.', 'All the ___ came to see.', '<b>child</b> + ren = <b>children</b>.', { hint: 'child + ren.' }),
    T('The men and the children sang.', ['men', 'children'], 'Tap the two plural nouns.', 'More than one: <b>men, children</b>.', { hint: 'Which mean more than one?' })
  ],
  levels: ['Level 1: how does it change?', 'Level 2: pick the plural', 'Level 3: spell it'],
  L1: [
    So('Sort: how does it make a plural?', IR, [['box', 0], ['foot', 1], ['fish', 2], ['mouse', 1]], 'Boxes (adds -es). Feet, mice (change). Fish (stays).'),
    So('Sort: how does it make a plural?', IR, [['deer', 2], ['goose', 1], ['plum', 0], ['child', 1]], 'Plums (adds -s). Geese, children (change, no -s). Deer (stays).'),
    P('How does it make a plural?', '<b>sheep</b>', IR, 2, 'One sheep, two <b>sheep</b>. It stays the same.'),
    P('How does it make a plural?', '<b>bench</b>', IR, 0, 'Bench ends in ch: <b>benches</b>.'),
    P('How does it make a plural?', '<b>man</b>', IR, 1, 'One man, two <b>men</b>. It changes, no -s.'),
    P('How does it make a plural?', '<b>tooth</b>', IR, 1, 'One tooth, two <b>teeth</b>. It changes, no -s.')
  ],
  L2: [
    P('One mouse. Which word means more than one?', 'Two ___ ran past the cheese.', ['mouses', 'mice', 'mices'], 1, '<b>Mouse</b> changes: <b>mice</b>.'),
    P('One child. Which word means more than one?', 'All the ___ came to shul.', ['childs', 'childrens', 'children'], 2, '<b>child</b> + ren: <b>children</b>.'),
    P('One fish. Which word means more than one?', 'Abba bought two ___ for Shabbos.', ['fish', 'fishs', 'fishies'], 0, '<b>Fish</b> stays the same: two <b>fish</b>.'),
    P('One goose. Which word means more than one?', 'Five ___ swam in the pond.', ['gooses', 'geese', 'geeses'], 1, '<b>Goose</b> changes: <b>geese</b>.'),
    W('One deer, two ___. Who\'s right?', '', ['Chaim', 'deer'], ['Naftali', 'deers'], 0, '<b>Deer</b> stays the same: two <b>deer</b>.', { c: ['Avi', 'deeres'] }),
    T('Three mice ran past my feet.', ['mice', 'feet'], 'Tap the two plural nouns.', 'More than one: <b>mice, feet</b>.')
  ],
  L3: [
    Sp('teeth', 'Spell the word for more than one.', 'Brush your ___.', '<b>Tooth</b> changes: <b>teeth</b>.'),
    Sp('feet', 'Spell the word for more than one.', 'Wipe your ___.', '<b>Foot</b> changes: <b>feet</b>.'),
    Sp('men', 'Spell the word for more than one.', 'Ten ___ came to shul.', '<b>Man</b> changes: <b>men</b>.'),
    Sp('mice', 'Spell the word for more than one.', 'Two ___ ran away.', '<b>Mouse</b> changes: <b>mice</b>.'),
    B('The children ate lunch.', 'Build it. Pick the right plural.', '<b>child</b> + ren: <b>children</b>.', ['childs'], { show: '<p class="spsent">The ___ ate lunch. (one child, many ___)</p>' }),
    B('We saw five sheep.', 'Build it. Pick the right plural.', '<b>Sheep</b> stays the same.', ['sheeps'], { show: '<p class="spsent">We saw five ___. (one sheep, five ___)</p>' })
  ],
  big: { label: 'Fix Shmuli\'s story', pic: '/pics/g1-tooth-p8.webp', alt: 'Shmuli grins with a gap in his teeth and holds up his tiny tooth',
    lines: ['<b>Shmuli\'s tooth story:</b>', 'Two of my tooths were loose. All the childs in my class saw. Even the mans in shul smiled.'],
    steps: [
      T('Two of my tooths were loose. All the childs in my class saw. Even the mans in shul smiled.', ['tooths', 'childs', 'mans'], 'Three plurals are wrong. Tap them.', 'These are wrong. Right: <b>teeth, children, men</b>.', { pay: 'You found all three!' }),
      Sp('teeth', 'Fix it. Spell it right.', 'Two of my ___ were loose.', '<b>Tooth</b> changes: <b>teeth</b>.', { from: 'tooths', to: 'teeth' }),
      Sp('children', 'Fix it. Spell it right.', 'All the ___ in my class saw.', '<b>child</b> + ren: <b>children</b>.', { from: 'childs', to: 'children' }),
      Sp('men', 'Fix it. Spell it right.', 'Even the ___ in shul smiled.', '<b>Man</b> changes: <b>men</b>.', { from: 'mans', to: 'men' }),
      B('I lost two teeth.', 'Add the last line. How many?', 'One <b>tooth</b>, two <b>teeth</b>. Both are right if they match.', ['one', 'tooth', 'tooths'], { to: '*', show: '<p class="spsent">I lost ___ ___.</p>' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>We fed the gooses.</b>',
    opts: ['Goose changes: geese.', 'He needs -es: goosees.', 'Nothing is wrong.'], right: 0,
    why: '<b>Goose</b> does not add -s. It changes inside: <b>geese</b>.', pay: 'Geese!',
    fix: B('We fed the geese.', 'Fix it. Build it.', 'One goose, many <b>geese</b>.', ['gooses']) },
  mixed: [
    T('On sunday, zeidy came to visit.', ['sunday', 'zeidy'], 'Tap the words that need a capital.', 'Special names: <b>Sunday, Zeidy</b>.'),
    Sp('boxes', 'Spell the word for more than one.', 'We packed three ___.', '<b>box</b> + es = <b>boxes</b>.'),
    T('Abba found the tooth in the jam.', ['Abba', 'tooth', 'jam'], 'Tap the three nouns.', 'Nouns: <b>Abba, tooth, jam</b>.'),
    P('Which part is the same?', '<p class="spsent">Eli looked under the table.<br>Abba looked under the table.</p>', ['the subject (naming part)', 'the predicate (telling part)', 'Neither. Every word is different.'], 1, 'Both say <b>looked under the table</b>. Join the subjects.')
  ],
  check: [
    So('Sort: how does it make a plural?', IR, [['hat', 0], ['man', 1], ['deer', 2], ['foot', 1]], 'Hats (adds -s). Men, feet (change). Deer (stays).'),
    P('One tooth. Which word means more than one?', 'Shmuli has two loose ___.', ['tooths', 'teeth', 'teeths'], 1, '<b>Tooth</b> changes: <b>teeth</b>.'),
    P('One sheep. Which word means more than one?', 'Zeidy saw three ___ on the hill.', ['sheeps', 'sheep', 'sheepes'], 1, '<b>Sheep</b> stays the same.'),
    Sp('feet', 'Spell the word for more than one.', 'My ___ are cold.', '<b>Foot</b> changes: <b>feet</b>.'),
    Sp('children', 'Spell the word for more than one.', 'The ___ played outside.', '<b>child</b> + ren: <b>children</b>.'),
    T('The men saw two geese.', ['men', 'geese'], 'Tap the two plural nouns.', 'More than one: <b>men, geese</b>.'),
    W('One mouse, two ___. Who\'s right?', '', ['Eli', 'mice'], ['Shmuli', 'mouses'], 0, '<b>Mouse</b> changes: <b>mice</b>.', { c: ['Avi', 'mices'] }),
    B('The men sat in shul.', 'Build it. Pick the right plural.', '<b>Man</b> changes: <b>men</b>.', ['mans'], { show: '<p class="spsent">The ___ sat in shul. (one man, many ___)</p>' }),
    P('How does it make a plural?', '<b>glass</b>', IR, 0, 'Glass ends in s: <b>glasses</b>.'),
    Sp('teeth', 'Spell the word for more than one.', 'He has white ___.', '<b>Tooth</b> changes: <b>teeth</b>.'),
    So('Sort: how does it make a plural?', IR, [['fish', 2], ['child', 1], ['cup', 0], ['goose', 1]], 'Cups (adds -s). Children, geese (change, no -s). Fish (stays).'),
    B('Two fish swam by.', 'Build it. Pick the right plural.', '<b>Fish</b> stays the same.', ['fishs'], { show: '<p class="spsent">Two ___ swam by. (one fish, two ___)</p>' })
  ],
  done: { say: 'I can spell plurals that change!', pic: '/pics/g1-tooth-p7.webp', alt: 'Eli holds up the bitten toast and points at the tiny tooth in the jam',
    made: 'Shmuli\'s story, fixed', home: 'Say one and two for: tooth, foot, man, child, mouse, sheep.' }
});
