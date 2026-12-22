/* v2/app/grammar/g5-17.js: Grammar Level 5, Lesson 17: Irregular plural nouns (GRAM.L05.14). Seat GR-B (plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 21. Our own sentences (her rule).
   One step past Lesson 15 (man, child, tooth, foot, mouse): more words that change (woman, goose, person), and words that stay
   the same for one and many (sheep, deer, moose), where the number word or the verb tells how many.
   The rules taught (each checked against words that could break them):
   - Some plurals change the word: goose, geese; person, people; woman, women (and Lesson 15's men, children, teeth, feet, mice).
   - Sheep, deer and moose are the same for one and many.
   - With those, another word tells how many: two, many, is, are.
   Break cases kept out: fish (two plurals), persons (a real word), oxen, cacti, a same-both word in a tap or a build
   with nothing that tells how many (MISTAKES 89).
   Two-right test: every build has its one changed word and its wrong form as the decoy; tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Tzvi Hirsch in the check.
   Builds on: Level 5, Lesson 15: singular and plural nouns. Engine: gr-unit.js.
   Story: Book B2, Ridge Trail: the deer, the geese over the lake, the people who came to help. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WP = 'Which plural is spelled right?', MP = 'Make it more than one. Build it.', FIX = 'Fix it. Build it.', PK = 'Pick the verb. Build it.', BR = 'Build it right.';
var KIND = 'What happens to it?', KB = ['It changes', 'It stays the same'], TP = 'Tap every plural noun.', HM = 'How many?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-17', code: 'GRAM.L05.14', shufPicks: true,
  skill: 'I can spell plurals like geese and sheep.',
  builds: 'Level 5, Lesson 15: singular and plural nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.14' },
  alt: { 'Two geese are by the lake.': ['By the lake are two geese.'], 'Three mice are in the tent.': ['In the tent are three mice.'], 'The sheep are on the trail.': ['On the trail are the sheep.'], 'The sheep are in the barn.': ['In the barn are the sheep.'], 'Five mice ran by the tent.': ['By the tent ran five mice.'], 'Three geese flew over the trail.': ['Over the trail flew three geese.'] },
  photos: [['/pics/core-c45-b2-ch4.webp', 'Everything from their packs laid out on a poncho; a deer runs off'], ['/pics/core-c45-b2-ch1.webp', 'The bunk on Ridge Trail; Avrumi points at an anvil cloud']],
  hook: { label: 'Gooses or geese?', title: 'Two gooses? Two geese!',
    pic: '/pics/core-c45-b2-ch4.webp', alt: 'Everything from their packs laid out on a poncho; a deer runs off',
    pair: [{ text: 'Two gooses flew by.' }, { text: 'Two <b>geese</b> flew by.' }], point: 'Some plurals change the word.',
    lines: ['Two gooses flew by.', 'Two <b>geese</b> flew by.'] },
  hookb: P(WP, 'We saw three ___ on the hill. (sheep)', ['sheeps', 'sheep', 'sheepes'], 1, 'Sheep stays the same: <b>sheep</b>.', { pay: 'Spelled right!' }),
  warm: [
    So('Add -s or -es?', ['Add -s', 'Add -es'], [['potato', 1], ['radio', 0], ['hero', 1], ['piano', 0]], 'Add -es: <b>potatoes, heroes</b>. Add -s: <b>radios, pianos</b>.'),
    B('The team is on the trail.', PK, 'One team: <b>is</b>.', ['are'], { show: S('The team ___ on the trail.') })
  ],
  teach: [
    { label: 'change the word', title: 'Some plurals change the word.', text: 'One goose. Two geese. One person. Two people.',
      steps: [['<b>Goose</b> becomes <b>geese</b>.', [1, 4], 'hA'],
        ['<b>Person</b> becomes <b>people</b>.', [7, 10], 'hB'],
        ['No -s at all.', [4, 10], 'hD']],
      end: 'These change: geese, people, women, men, children, teeth, feet, mice.' },
    { label: 'the same for many', title: 'Some stay the same.', text: 'One sheep. Two sheep. One deer. Ten deer.',
      steps: [['<b>Sheep</b> stays <b>sheep</b>.', [1, 4], 'hA'],
        ['<b>Deer</b> stays <b>deer</b>.', [7, 10], 'hB'],
        ['The number tells how many.', [3, 9], 'hD']],
      end: 'Sheep, deer and moose are the same for one and many.' },
    { label: 'the verb tells', title: 'One sheep or many?', text: 'The sheep is lost. The sheep are lost.',
      steps: [['<b>is</b>: one sheep.', [1, 2], 'hA'],
        ['<b>are</b>: many sheep.', [6, 7], 'hB']],
      end: 'Look at the other words to tell one or many.' }
  ],
  we: [
    So(KIND, KB, [['goose', 0], ['sheep', 1], ['tooth', 0], ['deer', 1]], 'They change: <b>geese, teeth</b>. They stay: <b>sheep, deer</b>.', { hint: 'Say two of each one.' }),
    B('Two women walked up the trail.', MP, 'Woman changes: <b>women</b>.', ['womans'], { show: S('Two ___ walked up the trail. (woman)'), hint: 'It changes like man, men.' }),
    W('Who is right?', 'Ten ___ ran past the camp. (deer)', ['Avrumi', 'deer<br>Deer stays the same.'], ['Binyamin', 'deers<br>Add -s for many.'], 0, 'Deer stays the same: ten <b>deer</b>.', { c: ['Yehuda', 'deeres<br>Add -es for many.'], hint: 'Is deer a word that stays the same?', pay: 'Avrumi got it!' }),
    T('Many people saw the geese.', ['people', 'geese'], TP, 'More than one: <b>people</b> and <b>geese</b>.', { hint: 'Two words name more than one.' })
  ],
  levels: ['Level 1: change or stay', 'Level 2: spell it', 'Level 3: build it'],
  L1: [
    So(KIND, KB, [['mouse', 0], ['moose', 1], ['foot', 0], ['sheep', 1]], 'They change: <b>mice, feet</b>. They stay: <b>moose, sheep</b>.'),
    F('Tap every word that stays the same.', ['sheep', 'goose', 'deer', 'moose', 'child'], ['sheep', 'deer', 'moose'], 'They stay the same: <b>sheep, deer, moose</b>.'),
    T('The children fed the geese.', ['children', 'geese'], TP, 'More than one: <b>children</b> and <b>geese</b>.'),
    B('Three geese flew over the trail.', MP, 'Goose changes: <b>geese</b>.', ['gooses'], { show: S('Three ___ flew over the trail. (goose)') }),
    P(HM, '<b>The sheep are on the hill.</b>', ['more than one', 'one', 'you cannot tell'], 0, '<b>are</b> tells more than one.'),
    T('The men and the women sat by the fire.', ['men', 'women'], TP, 'More than one: <b>men</b> and <b>women</b>.')
  ],
  L2: [
    B('Two people waited at the trailhead.', MP, 'Person changes: <b>people</b>.', ['peeple'], { show: S('Two ___ waited at the trailhead. (person)') }),
    B('The boys brushed their teeth.', MP, 'Tooth changes: <b>teeth</b>.', ['tooths'], { show: S('The boys brushed their ___. (tooth)') }),
    P(WP, 'Two ___ swam in the lake. (moose)', ['moose', 'mooses', 'meese'], 0, 'Moose stays the same: <b>moose</b>.'),
    B('We saw five sheep on the hill.', MP, 'Sheep stays the same: <b>sheep</b>.', ['sheeps'], { show: S('We saw five ___ on the hill. (sheep)') }),
    So(KIND, KB, [['person', 0], ['deer', 1], ['woman', 0], ['moose', 1]], 'They change: <b>people, women</b>. They stay: <b>deer, moose</b>.'),
    P(HM, '<b>The sheep ran away.</b>', ['one', 'more than one', 'you cannot tell'], 2, 'No number, no is or are: <b>you cannot tell</b>.'),
    B('My feet were wet.', MP, 'Foot changes: <b>feet</b>.', ['foots'], { show: S('My ___ were wet. (foot)') })
  ],
  L3: [
    B('The sheep are on the trail.', PK, '<b>are</b>: more than one sheep.', ['is'], { show: S('The sheep ___ on the trail. (three sheep)') }),
    B('Two geese are by the lake.', BR, 'Goose changes: <b>geese</b>. Two: <b>are</b>.', ['gooses', 'is'], { show: S('Two ___ ___ by the lake. (goose)') }),
    B('The deer is drinking.', PK, '<b>is</b>: one deer.', ['are'], { show: S('The deer ___ drinking. (one deer)') }),
    B('Three mice are in the tent.', BR, 'Mouse changes: <b>mice</b>. Three: <b>are</b>.', ['mouses', 'is'], { show: S('Three ___ ___ in the tent. (mouse)') })
  ],
  big: { label: 'Fix the trail note', pic: '/pics/core-c45-b2-ch4.webp', alt: 'Everything from their packs laid out on a poncho; a deer runs off',
    lines: ['<b>Tzvi Hirsch\'s trail note, first try:</b>', 'We saw two deers. Three gooses flew over us. Five mouses ran by the tent. My foots were sore.'],
    steps: [
      B('We saw two deer.', FIX, 'Deer stays the same: <b>deer</b>.', ['deers'], { from: 'We saw two deers.', to: 'We saw two deer.', pay: 'Fixed!' }),
      B('Three geese flew over us.', FIX, 'Goose changes: <b>geese</b>.', ['gooses'], { from: 'Three gooses flew over us.', to: 'Three geese flew over us.' }),
      B('Five mice ran by the tent.', FIX, 'Mouse changes: <b>mice</b>.', ['mouses'], { from: 'Five mouses ran by the tent.', to: 'Five mice ran by the tent.' }),
      B('My feet were sore.', FIX, 'Foot changes: <b>feet</b>.', ['foots'], { from: 'My foots were sore.', to: 'My feet were sore.' }),
      W('Who is right?', 'One moose, two ___.', ['Yehuda', 'moose<br>Moose stays the same.'], ['Tzvi Hirsch', 'meese<br>Like goose and geese.'], 0, 'Moose stays the same: two <b>moose</b>.', { c: ['Avrumi', 'mooses<br>Add -s for more.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>The childs fed the sheeps.</b>',
    opts: ['Child and sheep do not add -s.', 'It should be childes.', 'Nothing. It is right.'], right: 0,
    why: '<b>Child</b> changes: children. <b>Sheep</b> stays: sheep.', pay: 'Sharp!',
    fix: B('The children fed the sheep.', FIX, 'Child changes: <b>children</b>. Sheep stays: <b>sheep</b>.', ['childs', 'sheeps']) },
  mixed: [
    P('Which plural is spelled right?', 'We packed ten ___. (potato)', ['potatoes', 'potatos', 'potatoies'], 0, 'Potato adds -es: <b>potatoes</b>.'),
    P('Which one is written right?', '', ['We hiked on Ridge Trail.', 'We hiked on ridge trail.', 'We hiked on Ridge trail.'], 0, 'A place name: each word gets a capital.'),
    P('How do you make it plural?', 'One <b>knife</b>, two ___.', ['Change f to v and add -s.', 'Add -es.', 'It stays the same.'], 0, 'Knife changes: <b>knives</b>.'),
    P('Which noun is an idea?', '<b>The boys felt great hope.</b>', ['boys', 'hope', 'great'], 1, '<b>Hope</b> is an idea: you cannot touch it.')
  ],
  check: [
    So(KIND, KB, [['tooth', 0], ['sheep', 1], ['goose', 0], ['deer', 1]], 'They change: <b>teeth, geese</b>. They stay: <b>sheep, deer</b>.'),
    B('Two women sang by the fire.', MP, 'Woman changes: <b>women</b>.', ['womans'], { show: S('Two ___ sang by the fire. (woman)') }),
    T('The people fed the geese.', ['people', 'geese'], TP, 'More than one: <b>people</b> and <b>geese</b>.'),
    B('Four moose walked by.', MP, 'Moose stays the same: <b>moose</b>.', ['mooses'], { show: S('Four ___ walked by. (moose)') }),
    F('Tap every word that changes.', ['goose', 'deer', 'person', 'sheep', 'tooth'], ['goose', 'person', 'tooth'], 'They change: <b>geese, people, teeth</b>.'),
    W('Who is right?', 'Three ___ played in the snow. (child)', ['Tzvi Hirsch', 'children<br>Child changes the word.'], ['Binyamin', 'childs<br>Add -s for more.'], 0, 'Child changes: <b>children</b>.', { c: ['Yehuda', 'child<br>It stays the same.'] }),
    P(HM, '<b>The deer is eating.</b>', ['one', 'more than one', 'you cannot tell'], 0, '<b>is</b> tells one.'),
    B('The sheep are in the barn.', PK, '<b>are</b>: more than one sheep.', ['is'], { show: S('The sheep ___ in the barn. (many sheep)') }),
    B('We heard the mice.', MP, 'Mouse changes: <b>mice</b>.', ['mouses'], { show: S('We heard the ___. (mouse)') }),
    T('Two men and three women came.', ['men', 'women'], TP, 'More than one: <b>men</b> and <b>women</b>.'),
    B('My teeth are clean.', MP, 'Tooth changes: <b>teeth</b>.', ['tooths'], { show: S('My ___ are clean. (tooth)') }),
    P(WP, 'Many ___ came to the dinner. (person)', ['people', 'peeple', 'persones'], 0, 'Person changes: <b>people</b>.')
  ],
  done: { say: 'I can spell plurals like geese and sheep!', pic: '/pics/core-c45-b2-ch1.webp', alt: 'The bunk on Ridge Trail; Avrumi points at an anvil cloud',
    made: 'Tzvi Hirsch\'s trail note', home: 'At home, say two of each: foot, tooth, child.' }
});
