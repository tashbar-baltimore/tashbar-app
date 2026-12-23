/* v2/app/grammar/g5-17.js: Grammar Level 5, Lesson 17: Irregular plural nouns (GRAM.L05.14). Seat GR-BUILD (CORE-28).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 21. Our own sentences (her rule). Plan: grammar-3L3-G5D-PLAN.md.
   Story: Book B5, the lighthouse: the boys stay with Reb Shimon; geese on the bay, mice in the shed, Captain Turner's men.
   The rules taught (one point a screen):
   - Some plurals change the word inside: man, men; foot, feet; tooth, teeth; goose, geese; mouse, mice.
   - Some plurals add a new ending: child, children; person, people (people is the plural we use).
   - Some nouns are the same for one and for many: sheep, deer, moose. The number word tells how many.
   - These plurals never add -s: no mans, foots, childs, deers.
   Break cases kept out: fish (fish and fishes), persons (a real word in some uses), oxen, cacti and other two-plural words;
   "woman" only as a word in a sentence, never in a picture; same-both words appear only with a number or "many", so one or
   many is never a guess (MISTAKES 89); tap sentences hold no other plural noun.
   Two-right test: each pick has one right form for the number shown; each build has the -s form of the same word as its decoy
   tile; every tap sentence has exactly the 2 plurals asked for.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Tzvi Hirsch in the check.
   Builds on: Level 5, Lesson 16: more plurals and collective nouns. Engine: gr-unit.js (scene and gap act). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var WP = 'Which plural fits?', MP = 'Make it more than one. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-17', code: 'GRAM.L05.14', shufPicks: true, scene: true,
  skill: 'I can spell irregular plural nouns.',
  builds: 'Level 5, Lesson 16: more plurals and collective nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.14' },
  alt: { 'They pulled six children from the boat.': ['From the boat they pulled six children.'], 'We saw five deer on the hill.': ['On the hill we saw five deer.'], 'We saw two deer in the fog.': ['In the fog we saw two deer.'], 'My feet got wet on the rocks.': ['On the rocks my feet got wet.'], 'Six geese swam by the boat.': ['By the boat six geese swam.'], 'Two men fixed the bell.': [], 'The geese flew over the lighthouse at dawn.': ['At dawn the geese flew over the lighthouse.'], 'We saw three deer by the shore.': ['By the shore we saw three deer.'], 'The children waved from the boat.': ['From the boat the children waved.'] },
  photos: [['/pics/core-c45-b5-ch1.webp', 'The workboat Shoshana and the lighthouse on iron legs'], ['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys; Cody beside him']],
  hook: { label: 'At the lighthouse', title: 'Two mans? Two men!',
    pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    pair: [{ text: 'Two mans rowed the boat.' }, { text: 'Two <b>men</b> rowed the boat.' }],
    lines: ['Two mans rowed the boat.', 'Two <b>men</b> rowed the boat.'] },
  hookb: P(WP, 'Two ___ rowed the boat.', ['mans', 'men', 'mens'], 1, '<b>Man</b> changes inside: one man, two <b>men</b>.', { pay: 'Right!' }),
  warm: [
    P('Which plural fits?', 'We packed four ___ for supper.', ['potatos', 'potatoes', 'potatoies'], 1, 'Potato adds -es: <b>potatoes</b>.'),
    P('Which verb fits?', 'The crew ___ ready at six.', ['are', 'is', 'be'], 1, 'A crew is one group: <b>is</b>.')
  ],
  teach: [
    { label: 'a new vowel', title: 'Some plurals change inside.', text: 'One foot. Two feet. One goose. Two geese.',
      steps: [['<b>Foot</b>: the oo changes to ee.', [4], 'hA'],
        ['<b>Goose</b>: the oo changes to ee too.', [10], 'hB'],
        ['No -s at the end.', [4, 10], 'hD']],
      end: 'Man, men. Foot, feet. Tooth, teeth. Goose, geese. Mouse, mice.' },
    { label: 'a new ending', title: 'Some plurals get a new ending.', text: 'One child. Two children. One person. Two people.',
      steps: [['<b>Child</b> becomes <b>children</b>.', [1, 4], 'hA'],
        ['<b>Person</b> becomes <b>people</b>.', [7, 10], 'hB'],
        ['Never childs. We say people, not persons.', [4, 10], 'hD']],
      end: 'Child, children. Person, people.' },
    { label: 'the same word', title: 'Some nouns stay the same.', text: 'One deer. Three deer. One sheep. Ten sheep.',
      steps: [['<b>Deer</b> is the same for one and many.', [1, 4], 'hA'],
        ['<b>Sheep</b> is the same too.', [7, 10], 'hB'],
        ['The number tells how many.', [3, 9], 'hD']],
      end: 'Deer, sheep and moose stay the same.' }
  ],
  we: [
    W('Who is right?', 'One tooth, two ___.', ['Binyamin', 'Tooths<br>Most nouns add -s.'], ['Avrumi', 'Teeth<br>Tooth changes inside.'], 1, 'Tooth changes inside: <b>teeth</b>.', { c: ['Yehuda', 'Teeths<br>Change it and add -s.'], hint: 'Does tooth add -s, or change?', pay: 'Avrumi got it!' }),
    P(WP, 'We saw three ___ in the shed.', ['mouses', 'mice', 'mices'], 1, 'Mouse changes inside: <b>mice</b>.', { hint: 'Mouse is like goose: it changes.' }),
    So('How does each one show more than one?', ['Changes the word', 'Stays the same'], [['goose', 0], ['deer', 1], ['child', 0], ['sheep', 1]], 'Changes: <b>geese, children</b>. Stays the same: <b>deer, sheep</b>.', { hint: 'Say "two ___". Does the word change?' }),
    T('Two men carried the children to the boat.', ['men', 'children'], 'Tap the 2 plural nouns.', '<b>Men</b> and <b>children</b> mean more than one. Boat is one.', { hint: 'Which words mean more than one?' })
  ],
  levels: ['Level 1: find the plurals', 'Level 2: pick the plural', 'Level 3: build it'],
  L1: [
    T('The geese flew over the men on the dock.', ['geese', 'men'], 'Tap the 2 plural nouns.', '<b>Geese</b> and <b>men</b> mean more than one. Dock is one.'),
    T('Three mice ran past the feet of Reb Shimon.', ['mice', 'feet'], 'Tap the 2 plural nouns.', '<b>Mice</b> and <b>feet</b> mean more than one.'),
    T('The people on the boat fed the geese.', ['people', 'geese'], 'Tap the 2 plural nouns.', '<b>People</b> and <b>geese</b> mean more than one. Boat is one.'),
    T('The children brushed their teeth in the lighthouse.', ['children', 'teeth'], 'Tap the 2 plural nouns.', '<b>Children</b> and <b>teeth</b> mean more than one.'),
    P(WP, 'Six ___ came to the shul.', ['persons', 'people', 'peoples'], 1, 'Person becomes <b>people</b>.'),
    P(WP, 'Four ___ stood on the hill.', ['deers', 'deer', 'deeres'], 1, 'Deer stays the same: four <b>deer</b>.')
  ],
  L2: [
    P(WP, 'The keeper has two cold ___.', ['foots', 'feet', 'feets'], 1, 'Foot changes inside: <b>feet</b>.'),
    P(WP, 'Five ___ swam in the bay.', ['gooses', 'geese', 'geeses'], 1, 'Goose changes inside: <b>geese</b>.'),
    P(WP, 'The ___ sang zemiros at the meal.', ['childs', 'children', 'childrens'], 1, 'Child becomes <b>children</b>.'),
    P(WP, 'We saw ten ___ on the farm by the shore.', ['sheeps', 'sheep', 'sheepes'], 1, 'Sheep stays the same: ten <b>sheep</b>.'),
    P(WP, 'Captain Turner and his ___ came to help.', ['mans', 'men', 'mens'], 1, 'Man changes inside: <b>men</b>.'),
    So('How does each one show more than one?', ['Changes the word', 'Stays the same'], [['mouse', 0], ['moose', 1], ['person', 0], ['deer', 1]], 'Changes: <b>mice, people</b>. Stays the same: <b>moose, deer</b>.')
  ],
  L3: [
    B('Two men fixed the bell.', MP, 'Man changes inside: <b>men</b>.', ['mans'], { show: S('Two ___ fixed the bell. (man)') }),
    B('The geese flew over the lighthouse at dawn.', MP, 'Goose changes inside: <b>geese</b>.', ['gooses'], { show: S('The ___ flew over the lighthouse at dawn. (goose)') }),
    B('We saw three deer by the shore.', MP, 'Deer stays the same: three <b>deer</b>.', ['deers'], { show: S('We saw three ___ by the shore. (deer)') }),
    B('The children waved from the boat.', MP, 'Child becomes <b>children</b>.', ['childs'], { show: S('The ___ waved from the boat. (child)') })
  ],
  big: { label: 'Fix the thank-you note', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    lines: ['<b>Cody\'s thank-you note to Captain Turner, first try:</b>', 'Your mans came fast. They pulled six childs from the boat. Our foots were cold. We saw two gooses fly home.'],
    steps: [
      B('Your men came fast.', MP, 'Man changes inside: <b>men</b>.', ['mans'], { from: 'Your mans came fast.', to: 'Your men came fast.', pay: 'In the note!' }),
      B('They pulled six children from the boat.', MP, 'Child becomes <b>children</b>.', ['childs'], { from: 'They pulled six childs from the boat.', to: 'They pulled six children from the boat.' }),
      B('Our feet were cold.', MP, 'Foot changes inside: <b>feet</b>.', ['foots'], { from: 'Our foots were cold.', to: 'Our feet were cold.' }),
      B('We saw two geese fly home.', MP, 'Goose changes inside: <b>geese</b>.', ['gooses'], { from: 'We saw two gooses fly home.', to: 'We saw two geese fly home.' }),
      W('Who is right?', 'One mouse, two ___.', ['Binyamin', 'Mouses<br>Most nouns add -s.'], ['Yehuda', 'Mice<br>Mouse changes inside.'], 1, 'Mouse changes inside: <b>mice</b>.', { c: ['Avrumi', 'Mices<br>Change it and add -s.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>We saw five deers on the hill.</b>',
    opts: ['Deer stays the same: five deer.', 'It should be deeres.', 'Nothing. It is right.'], right: 0,
    why: '<b>Deer</b> is the same for one and many: five <b>deer</b>.', pay: 'You got it!',
    fix: B('We saw five deer on the hill.', 'Fix it. Build it.', 'Five <b>deer</b>, with no -s.', ['deers']) },
  mixed: [
    P('Which plural fits?', 'We sang with two ___.', ['radioes', 'radios', 'radiose'], 1, 'Radio adds -s: <b>radios</b>.'),
    P('Which plural fits?', 'Reb Shimon cut two ___ of bread.', ['loafs', 'loaves', 'loavs'], 1, 'Loaf changes f to v: <b>loaves</b>.'),
    P('Which verb fits?', 'The team ___ on the boat.', ['were', 'was', 'be'], 1, 'One group: <b>was</b>.'),
    P('Which word needs a capital?', '<b>we met captain turner at the dock.</b>', ['dock', 'turner', 'met'], 1, 'A name: <b>Turner</b>. (We and Captain too.)')
  ],
  check: [
    T('The men and the children ate on the dock.', ['men', 'children'], 'Tap the 2 plural nouns.', '<b>Men</b> and <b>children</b> mean more than one.'),
    T('The mice ran under the feet of the keeper.', ['mice', 'feet'], 'Tap the 2 plural nouns.', '<b>Mice</b> and <b>feet</b> mean more than one.'),
    P(WP, 'Cody lost two baby ___.', ['tooths', 'teeth', 'teeths'], 1, 'Tooth changes inside: <b>teeth</b>.'),
    P(WP, 'Many ___ came to see the boat.', ['persons', 'people', 'peoples'], 1, 'Person becomes <b>people</b>.'),
    P(WP, 'Two ___ ate grass by the road.', ['mooses', 'moose', 'meese'], 1, 'Moose stays the same: two <b>moose</b>.'),
    P(WP, 'The cat saw four ___ in the shed.', ['mouses', 'mice', 'mices'], 1, 'Mouse changes inside: <b>mice</b>.'),
    So('How does each one show more than one?', ['Changes the word', 'Stays the same'], [['foot', 0], ['sheep', 1], ['man', 0], ['moose', 1]], 'Changes: <b>feet, men</b>. Stays the same: <b>sheep, moose</b>.'),
    B('Six geese swam by the boat.', MP, 'Goose changes inside: <b>geese</b>.', ['gooses'], { show: S('Six ___ swam by the boat. (goose)') }),
    B('The children rang the fog bell.', MP, 'Child becomes <b>children</b>.', ['childs'], { show: S('The ___ rang the fog bell. (child)') }),
    B('We saw two deer in the fog.', MP, 'Deer stays the same: two <b>deer</b>.', ['deers'], { show: S('We saw two ___ in the fog. (deer)') }),
    B('My feet got wet on the rocks.', MP, 'Foot changes inside: <b>feet</b>.', ['foots'], { show: S('My ___ got wet on the rocks. (foot)') }),
    W('Who is right?', 'One person, two ___.', ['Yehuda', 'Persons<br>Most nouns add -s.'], ['Tzvi Hirsch', 'People<br>Person becomes people.'], 1, 'Person becomes <b>people</b>.', { c: ['Binyamin', 'Peoples<br>Add -s to people.'] })
  ],
  done: { say: 'I can spell irregular plural nouns!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'Cody\'s thank-you note', home: 'Say each plural at home: man, foot, child, mouse.' }
});
