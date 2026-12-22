/* v2/app/grammar/g5-18.js: Grammar Level 5, Lesson 18: Appositives (GRAM.L05.15). Seat GR-B (plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 22. Our own sentences (her rule).
   One step past Lesson 5 (commas around a name he talks to): here the words in commas name the noun before them again.
   (Lesson 48 comes back to it: building and joining with appositives in longer sentences.)
   The rules taught (each checked against words that could break them):
   - An appositive names the noun right before it again: Reb Shimon, the keeper, waved.
   - In the middle: a comma on each side. Take it out and the sentence still works.
   - At the end: one comma before it, then the end mark.
   Break cases kept out: the no-comma kind (my cousin Dovid, the keeper Reb Shimon: needed to say which one); a name he talks to
   (Lesson 5) inside an appositive item; a tap target that is in the sentence twice.
   Two-right test: every build lists the swapped order (The keeper, Reb Shimon, waved.) in alt; each right/wrong card differs by
   one comma.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Avrumi in the check.
   Builds on: Level 5, Lesson 5: commas. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: the crew writes about Reb Shimon, the Shoshana and Cody for the shul newsletter. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var APP = 'Tap the appositive.', CM = 'Add the commas. Build it.', JN = 'Join them. Build it.', CR = 'Which one has the commas right?',
  RN = 'Which noun does it name again?', OK2 = 'Are the commas right?', OKB = ['Right', 'Wrong'], FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-18', code: 'GRAM.L05.15', shufPicks: true,
  skill: 'I can use an appositive with commas.',
  builds: 'Level 5, Lesson 5: commas',
  game: { game: 'switch-yard', skill: 'GRAM.L05.15' },
  alt: {
    'Reb Shimon, the keeper, lit the lamp.': ['The keeper, Reb Shimon, lit the lamp.'],
    'We waved to Cody, the captain\'s son.': ['We waved to the captain\'s son, Cody.'],
    'The Shoshana, our workboat, rocked.': ['Our workboat, the Shoshana, rocked.'],
    'Dovid, our cousin, rang the bell.': ['Our cousin, Dovid, rang the bell.'],
    'We climbed the lighthouse, a tall tower.': ['We climbed a tall tower, the lighthouse.'],
    'Captain Turner, a kind man, shook hands.': ['A kind man, Captain Turner, shook hands.'],
    'Nosson, my friend, held the rope.': ['My friend, Nosson, held the rope.'],
    'Reb Shimon, the keeper, met us.': ['The keeper, Reb Shimon, met us.'],
    'We rode the Shoshana, his workboat.': ['We rode his workboat, the Shoshana.'],
    'Captain Turner, Cody\'s father, came too.': ['Cody\'s father, Captain Turner, came too.'],
    'We ate with Cody, our new friend.': ['We ate with our new friend, Cody.'],
    'The bell, an old brass one, rang.': ['An old brass one, the bell, rang.'],
    'Reb Shimon, the keeper, waved.': ['The keeper, Reb Shimon, waved.'],
    'We met Cody, the captain\'s son.': ['We met the captain\'s son, Cody.'],
    'The logbook, an old book, was on the table.': ['An old book, the logbook, was on the table.'],
    'Nosson, my cousin, rang the bell.': ['My cousin, Nosson, rang the bell.']
  },
  photos: [['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys; Cody beside him'], ['/pics/core-c45-b5-ch1.webp', 'The workboat Shoshana and the lighthouse on iron legs']],
  hook: { label: 'Tell who he is', title: 'Who is Reb Shimon?',
    pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    pair: [{ text: 'Reb Shimon waved.' }, { text: 'Reb Shimon, <b>the keeper</b>, waved.' }], point: 'The words in commas tell who he is.',
    lines: ['Reb Shimon waved.', 'Reb Shimon, <b>the keeper</b>, waved.'] },
  hookb: P('Who is the keeper?', S('Captain Turner and Cody waved to Reb Shimon, the keeper.'), ['Reb Shimon', 'Cody', 'Captain Turner'], 0, 'The keeper is <b>Reb Shimon</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which one has the commas right?', '', ['Yes, Cody, we can go.', 'Yes Cody, we, can go.', 'Yes, Cody we, can go.'], 0, 'He talks to Cody: a comma on each side.'),
    So('What happens to it?', ['It changes', 'It stays the same'], [['goose', 0], ['deer', 1], ['person', 0], ['sheep', 1]], 'They change: <b>geese, people</b>. They stay: <b>deer, sheep</b>.')
  ],
  teach: [
    { label: 'name it again', title: 'An <em>appositive</em>', text: 'Reb Shimon, the keeper, waved.',
      steps: [['<b>Reb Shimon</b> is the noun.', [0, 1], 'hA'],
        ['<b>the keeper</b> names him again.', [3, 4], 'hB'],
        ['That is an <b>appositive</b>.', [3, 4], 'hD']],
      end: 'An appositive names the noun right before it again.' },
    { label: 'commas around it', title: 'Commas around it', text: 'The Shoshana, our boat, was fast.',
      steps: [['A comma before it.', [2], 'hA'],
        ['A comma after it.', [5], 'hB'],
        ['Take it out: The Shoshana was fast.', [3, 4], 'hD']],
      end: 'In the middle: a comma on each side.' },
    { label: 'at the end', title: 'At the end of a sentence', text: 'We met Cody, the captain\'s son.',
      steps: [['<b>the captain\'s son</b> names Cody again.', [4, 5, 6], 'hA'],
        ['At the end: one comma before it.', [3], 'hB']],
      end: 'At the end: one comma, then the end mark.' }
  ],
  we: [
    T('Reb Shimon, the keeper, waved.', ['the', 'keeper'], APP, '<b>the keeper</b> names Reb Shimon again.', { hint: 'Find the words between the commas.' }),
    P(RN, S('The Shoshana, our workboat, rocked.'), ['The Shoshana', 'our workboat', 'rocked'], 0, 'Our workboat is <b>the Shoshana</b>.', { hint: 'Look right before the first comma.' }),
    So(OK2, OKB, [['Cody, our friend, waved.', 0], ['Cody our friend, waved.', 1], ['We met Cody, our friend.', 0], ['We met, Cody our friend.', 1]], 'In the middle: a comma on each side. At the end: one comma before it.', { hint: 'Find the appositive first.' }),
    W('Who is right?', 'Where do the commas go?<br><b>Dovid our cousin rang the bell.</b>', ['Yehuda', 'Dovid, our cousin, rang the bell.<br>A comma on each side.'], ['Tzvi Hirsch', 'Dovid, our cousin rang the bell.<br>One comma is enough.'], 0, 'In the middle: a comma on each side.', { c: ['Avrumi', 'Dovid our, cousin, rang the bell.<br>Commas around cousin.'], hint: 'Which words name Dovid again?', pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find it', 'Level 2: add the commas', 'Level 3: join them'],
  L1: [
    T('Cody, the captain\'s son, smiled.', ['the', 'captain\'s', 'son'], APP, '<b>the captain\'s son</b> names Cody again.'),
    T('We saw the lighthouse, a tall tower.', ['a', 'tall', 'tower'], APP, '<b>a tall tower</b> names the lighthouse again.'),
    P(RN, S('Nosson, my friend, held the rope.'), ['Nosson', 'my friend', 'the rope'], 0, 'My friend is <b>Nosson</b>.'),
    T('The bell, an old brass one, rang.', ['an', 'old', 'brass', 'one'], APP, '<b>an old brass one</b> names the bell again.'),
    So(OK2, OKB, [['Reb Shimon, the keeper, smiled.', 0], ['Reb Shimon the keeper, smiled.', 1], ['We saw the Shoshana, his boat.', 0], ['We saw the Shoshana his boat.', 1]], 'In the middle: a comma on each side. At the end: one comma before it.')
  ],
  L2: [
    B('Reb Shimon, the keeper, lit the lamp.', CM, 'A comma on each side of <b>the keeper</b>.', [], { show: S('Reb Shimon the keeper lit the lamp.') }),
    So(OK2, OKB, [['The lamp, a bright light, turned.', 0], ['The lamp, a bright light turned.', 1], ['We met Captain Turner, a kind man.', 0], ['We met Captain Turner a kind man.', 1]], 'In the middle: a comma on each side. At the end: one comma before it.'),
    B('We waved to Cody, the captain\'s son.', CM, 'At the end: one comma before <b>the captain\'s son</b>.', [], { show: S('We waved to Cody the captain\'s son.') }),
    P(CR, '', ['The fog, a thick gray cloud, came in.', 'The fog a thick, gray cloud, came in.', 'The fog, a thick gray cloud came, in.'], 0, 'In the middle: a comma on each side.'),
    B('The Shoshana, our workboat, rocked.', CM, 'A comma on each side of <b>our workboat</b>.', [], { show: S('The Shoshana our workboat rocked.') })
  ],
  L3: [
    B('Dovid, our cousin, rang the bell.', JN, 'Our cousin names Dovid again: <b>Dovid, our cousin,</b>', [], { show: S('Dovid rang the bell. He is our cousin.') }),
    B('We climbed the lighthouse, a tall tower.', JN, 'At the end: <b>, a tall tower.</b>', [], { show: S('We climbed the lighthouse. It is a tall tower.') }),
    B('Captain Turner, a kind man, shook hands.', JN, 'A comma on each side of <b>a kind man</b>.', [], { show: S('Captain Turner shook hands. He is a kind man.') }),
    B('Nosson, my friend, held the rope.', JN, 'A comma on each side of <b>my friend</b>.', [], { show: S('Nosson held the rope. He is my friend.') })
  ],
  big: { label: 'Write the newsletter story', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    lines: ['<b>The crew\'s story for the shul newsletter, first try:</b>', 'Reb Shimon met us. He is the keeper. We rode the Shoshana. It is his workboat. Captain Turner came too. He is Cody\'s father. We ate with Cody. He is our new friend.'],
    steps: [
      B('Reb Shimon, the keeper, met us.', JN, 'A comma on each side of <b>the keeper</b>.', [], { from: 'Reb Shimon met us. He is the keeper.', to: '*', pay: 'In the story!' }),
      B('We rode the Shoshana, his workboat.', JN, 'At the end: one comma before <b>his workboat</b>.', [], { from: 'We rode the Shoshana. It is his workboat.', to: '*' }),
      B('Captain Turner, Cody\'s father, came too.', JN, 'A comma on each side of <b>Cody\'s father</b>.', [], { from: 'Captain Turner came too. He is Cody\'s father.', to: '*' }),
      B('We ate with Cody, our new friend.', JN, 'At the end: one comma before <b>our new friend</b>.', [], { from: 'We ate with Cody. He is our new friend.', to: '*' }),
      W('Who is right?', 'Which one has the commas right?', ['Binyamin', 'Cody, our friend, waved.<br>A comma on each side.'], ['Yehuda', 'Cody, our friend waved.<br>One comma is enough.'], 0, 'In the middle: a comma on each side.', { c: ['Avrumi', 'Cody our friend waved.<br>No commas at all.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>The bell, an old brass one rang.</b>',
    opts: ['It needs a comma after one.', 'The comma after bell is wrong.', 'Nothing. It is right.'], right: 0,
    why: 'In the middle: a comma on each side. <b>The bell, an old brass one, rang.</b>', pay: 'Two commas!',
    fix: B('The bell, an old brass one, rang.', FIX, 'A comma on each side of <b>an old brass one</b>.', []) },
  mixed: [
    P('Which plural is spelled right?', 'Two ___ flew over the lake. (goose)', ['geese', 'gooses', 'goose'], 0, 'Goose changes the word: <b>geese</b>.'),
    P('Which verb fits?', S('The crew ___ ready.'), ['is', 'are', 'be'], 0, 'A crew is one group: <b>is</b>.'),
    P('Which one is written right?', '', ['We sailed to Hooper Island.', 'We sailed to hooper island.', 'We sailed to Hooper island.'], 0, 'A place name: each word gets a capital.'),
    P('What is it?', '<b>When the fog came in.</b>', ['a fragment', 'a run-on', 'a whole sentence'], 0, 'It starts with when and stops: a <b>fragment</b>.')
  ],
  check: [
    T('Binyamin, our captain, steered.', ['our', 'captain'], APP, '<b>our captain</b> names Binyamin again.'),
    B('Reb Shimon, the keeper, waved.', CM, 'A comma on each side of <b>the keeper</b>.', [], { show: S('Reb Shimon the keeper waved.') }),
    So(OK2, OKB, [['Nosson, my cousin, laughed.', 0], ['Nosson, my cousin laughed.', 1], ['We saw the bell, a big one.', 0], ['We saw the bell a big one.', 1]], 'In the middle: a comma on each side. At the end: one comma before it.'),
    B('We met Cody, the captain\'s son.', JN, 'At the end: one comma before <b>the captain\'s son</b>.', [], { show: S('We met Cody. He is the captain\'s son.') }),
    P(RN, S('The lamp, a bright light, turned.'), ['The lamp', 'a bright light', 'turned'], 0, 'A bright light is <b>the lamp</b>.'),
    W('Who is right?', 'Where do the commas go?<br><b>Yehuda our friend climbed up.</b>', ['Avrumi', 'Yehuda, our friend, climbed up.<br>A comma on each side.'], ['Binyamin', 'Yehuda, our friend climbed up.<br>One comma is enough.'], 0, 'In the middle: a comma on each side.', { c: ['Tzvi Hirsch', 'Yehuda our friend, climbed up.<br>One comma at the end.'] }),
    T('We saw the Shoshana, a red workboat.', ['a', 'red', 'workboat'], APP, '<b>a red workboat</b> names the Shoshana again.'),
    B('The logbook, an old book, was on the table.', CM, 'A comma on each side of <b>an old book</b>.', [], { show: S('The logbook an old book was on the table.') }),
    P(CR, '', ['We thanked Reb Shimon, our host.', 'We thanked Reb Shimon our, host.', 'We thanked, Reb Shimon our host.'], 0, 'At the end: one comma before it.'),
    B('Nosson, my cousin, rang the bell.', JN, 'A comma on each side of <b>my cousin</b>.', [], { show: S('Nosson rang the bell. He is my cousin.') }),
    T('Captain Turner, a tall man, laughed.', ['a', 'tall', 'man'], APP, '<b>a tall man</b> names Captain Turner again.'),
    So(OK2, OKB, [['The boat, a small one, rocked.', 0], ['The boat a small one, rocked.', 1], ['We met Dovid, our cousin.', 0], ['We met, Dovid our cousin.', 1]], 'In the middle: a comma on each side. At the end: one comma before it.')
  ],
  done: { say: 'I can use an appositive with commas!', pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    made: 'The newsletter story', home: 'Tell about someone at home: Zeidy, a kind man, ...' }
});
