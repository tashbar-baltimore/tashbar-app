/* v2/app/grammar/g5-54.js: Grammar Level 5, Lesson 54: Capitalization and punctuation (MECH.L05.11). Seat GR-B (plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 65. Our own sentences (her rule).
   One step past Lesson 14 (names of two words) and Lesson 2 (end marks): he fixes both in one line, and learns which words
   stay small (seasons, a title with no name).
   The rules taught (each checked against words that could break them):
   - Capitals: the first word, names, places, days, months, and a title with a name (Captain Turner, Rabbi Feldman).
   - Small: seasons (winter, spring), and a title with no name (the captain).
   - End marks: it tells: . ; it asks: ? ; strong feeling: !
   Break cases kept out: a title used as a name when he talks to someone (Hi, Captain!: two ways); a strong command (! or .:
   two ways); North, South; names of school subjects.
   Two-right test: every build's decoys are the same word with the wrong capital, or the wrong end mark; a moved time phrase is in
   alt. tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Binyamin in the check.
   Builds on: Level 5, Lesson 14: capitalizing proper nouns. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: Avrumi writes a note to Cody after the trip. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TC = 'Tap every word that needs a capital.', EM = 'Put the right end mark. Build it.', FB = 'Fix the capitals and end mark. Build it.',
  EB = ['.', '?', '!'], WE = 'Which end mark?', RT = 'Which one is right?', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-54', code: 'MECH.L05.11', shufPicks: true,
  skill: 'I can fix capitals and end marks.',
  builds: 'Level 5, Lesson 14: capitalizing proper nouns',
  game: { game: 'case', skill: 'MECH.L05.11' },
  alt: {
    'On Monday Cody went to Baltimore.': ['Cody went to Baltimore on Monday.'],
    'In the spring we visit Zeidy.': ['We visit Zeidy in the spring.'],
    'In April we went to Boston.': ['We went to Boston in April.']
  },
  photos: [['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys; Cody beside him'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'Big or small?', title: 'Which one is right?',
    pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    pair: [{ text: 'on monday, captain turner came.' }, { text: '<b>On Monday, Captain Turner</b> came.' }], point: 'Names, days and the first word get capitals.',
    lines: ['on monday, captain turner came.', 'On Monday, Captain Turner came.'] },
  hookb: P(RT, '', ['We sailed in July.', 'We sailed in july.', 'we sailed in July.'], 0, 'The first word and the month get capitals.', { pay: 'Yes!' }),
  warm: [
    B('We found a small brown box.', 'Put them in order. Build it.', 'Size, then color: <b>small brown</b>.', [], { show: S('We found a ___ box. (brown, small)') }),
    P('Which one has the comma right?', '', ['When the bell rang, we ran.', 'When the bell rang we, ran.', 'When, the bell rang we ran.'], 0, 'The when clause is first: a comma after it.')
  ],
  teach: [
    { label: 'capitals', title: 'Which words get capitals?', text: 'On Monday, Captain Turner sailed to Baltimore.',
      steps: [['The first word: <b>On</b>.', [0], 'hA'],
        ['A day: <b>Monday</b>. A title with a name: <b>Captain Turner</b>.', [1, 3, 4], 'hB'],
        ['A place: <b>Baltimore</b>.', [7], 'hD']],
      end: 'Capitals: the first word, names, places, days, months, and a title with a name.' },
    { label: 'small', title: 'These stay small.', text: 'In the winter, the captain stayed home.',
      steps: [['<b>winter</b> is a season: small.', [2], 'hA'],
        ['<b>captain</b> with no name: small.', [5], 'hB']],
      end: 'Seasons stay small. A title with no name stays small.' },
    { label: 'end marks', title: 'The end mark', text: 'Is the boat late? What a storm! We waited.',
      steps: [['It asks: <b>?</b>', [4], 'hA'],
        ['Strong feeling: <b>!</b>', [8], 'hB'],
        ['It tells: <b>.</b>', [11], 'hD']],
      end: 'It asks: ?   Strong feeling: !   It tells: .' }
  ],
  we: [
    T('on tuesday reb shimon went to baltimore.', ['on', 'tuesday', 'reb', 'shimon', 'baltimore'], TC, 'The first word, a day, a name and a place: <b>On Tuesday Reb Shimon</b> ... <b>Baltimore</b>.', { hint: 'Find the first word, the day, the name and the place.' }),
    F(TC, ['friday', 'spring', 'cody', 'captain', 'march'], ['friday', 'cody', 'march'], 'Capitals: <b>Friday, Cody, March</b>. Spring and captain stay small.', { hint: 'Is it a name, a day or a month?' }),
    W('Who is right?', RT, ['Tzvi Hirsch', 'We sailed in the spring.<br>A season stays small.'], ['Avrumi', 'We sailed in the Spring.<br>A season gets a capital.'], 0, 'Seasons stay small: <b>spring</b>.', { c: ['Yehuda', 'We Sailed in the spring.<br>Every verb gets a capital.'], hint: 'Is spring a name?', pay: 'Tzvi Hirsch got it!' }),
    B('Is the boat late?', EM, 'It asks: <b>?</b>', ['.'], { show: S('is the boat late'), hint: 'Does it ask or tell?' })
  ],
  levels: ['Level 1: capitals', 'Level 2: end marks', 'Level 3: fix both'],
  L1: [
    T('in july captain turner came to hooper island.', ['in', 'july', 'captain', 'turner', 'hooper', 'island'], TC, 'The first word, a month, a title with a name, a place.'),
    F(TC, ['sunday', 'summer', 'dovid', 'rabbi', 'april'], ['sunday', 'dovid', 'april'], 'Capitals: <b>Sunday, Dovid, April</b>. Summer and rabbi (no name) stay small.'),
    T('last winter the captain sailed to boston.', ['last', 'boston'], TC, 'The first word and the place. Winter and captain stay small.'),
    P(RT, '', ['We met Rabbi Feldman.', 'We met rabbi Feldman.', 'We met Rabbi feldman.'], 0, 'A title with a name: <b>Rabbi Feldman</b>.'),
    T('on friday reb shimon lit the lamp.', ['on', 'friday', 'reb', 'shimon'], TC, 'The first word, a day and a name.')
  ],
  L2: [
    So(WE, EB, [['is the lamp on', 1], ['what a huge wave', 2], ['we rang the bell', 0], ['where is Cody', 1]], 'Asks: <b>?</b>  Strong feeling: <b>!</b>  Tells: <b>.</b>'),
    B('What a storm that was!', EM, 'Strong feeling: <b>!</b>', ['.'], { show: S('what a storm that was') }),
    B('Where did the boat go?', EM, 'It asks: <b>?</b>', ['.'], { show: S('where did the boat go') }),
    So(WE, EB, [['did you see the light', 1], ['the fog is thick', 0], ['how dark it is', 2]], 'Asks: <b>?</b>  Strong feeling: <b>!</b>  Tells: <b>.</b>'),
    B('We waited by the dock.', EM, 'It tells: <b>.</b>', ['?'], { show: S('we waited by the dock') })
  ],
  L3: [
    B('On Monday Cody went to Baltimore.', FB, 'Capitals: <b>On, Monday, Cody, Baltimore</b>. It tells: <b>.</b>', ['on', 'monday', 'baltimore'], { low: false, show: S('on monday cody went to baltimore.') }),
    B('Did Captain Turner come in July?', FB, 'A title with a name, a month. It asks: <b>?</b>', ['did', 'captain', 'july', '.'], { low: false, show: S('did captain turner come in july.') }),
    B('In the spring we visit Zeidy.', FB, 'Spring stays small. Zeidy is a name.', ['in', 'Spring', 'zeidy'], { low: false, show: S('in the Spring we visit zeidy.') }),
    B('What a big wave that was!', FB, 'Wave stays small. Strong feeling: <b>!</b>', ['what', 'Wave', '.'], { low: false, show: S('what a big Wave that was.') })
  ],
  big: { label: 'Fix the note to Cody', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    lines: ['<b>Avrumi\'s note to Cody, first try:</b>', 'we will come back in july. Can captain turner take us out. what a great trip that was. see you on sunday.'],
    steps: [
      B('We will come back in July.', FB, 'The first word and the month.', ['we', 'july'], { low: false, from: 'we will come back in july.', to: '*', pay: 'Fixed!' }),
      B('Can Captain Turner take us out?', FB, 'A title with a name. It asks: <b>?</b>', ['can', 'captain', 'turner', '.'], { low: false, from: 'Can captain turner take us out.', to: '*' }),
      B('What a great trip that was!', FB, 'The first word. Strong feeling: <b>!</b>', ['what', '.'], { low: false, from: 'what a great trip that was.', to: '*' }),
      B('See you on Sunday.', FB, 'The first word and the day.', ['see', 'sunday'], { low: false, from: 'see you on sunday.', to: '*' }),
      W('Who is right?', RT, ['Avrumi', 'Our captain came in June.<br>No name: captain stays small.'], ['Yehuda', 'Our Captain came in June.<br>A title gets a capital.'], 0, 'No name after it: <b>captain</b> stays small.', { c: ['Binyamin', 'Our captain came in june.<br>Months stay small.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Where is the Lighthouse.</b>',
    opts: ['Lighthouse stays small, and it asks: ?', 'It needs a ! at the end.', 'Nothing. It is right.'], right: 0,
    why: '<b>Where is the lighthouse?</b> It is not a name, and it asks.', pay: 'You got it!',
    fix: B('Where is the lighthouse?', FIX, 'Lighthouse stays small. It asks: <b>?</b>', ['Lighthouse', '.']) },
  mixed: [
    P('Which one is in the right order?', '', ['a big old ship', 'an old big ship', 'a ship big old'], 0, 'Size, then age: <b>big old</b>.'),
    P('Which word is an adjective?', S('The night was cold.'), ['cold', 'night', 'was'], 0, '<b>cold</b> tells about the night.'),
    P('Which one has the comma right?', '', ['If it rains, we stay in.', 'If it rains we, stay in.', 'If, it rains we stay in.'], 0, 'The if clause is first: a comma after it.'),
    P('Which one is right?', '', ['We sailed on Chesapeake Bay.', 'We sailed on chesapeake Bay.', 'We sailed on Chesapeake bay.'], 0, 'A name of two words: both get capitals.')
  ],
  check: [
    T('on wednesday we met captain turner.', ['on', 'wednesday', 'captain', 'turner'], TC, 'The first word, a day, a title with a name.'),
    F(TC, ['monday', 'fall', 'baltimore', 'keeper', 'june'], ['monday', 'baltimore', 'june'], 'Capitals: <b>Monday, Baltimore, June</b>. Fall and keeper stay small.'),
    B('Is the lamp still on?', EM, 'It asks: <b>?</b>', ['.'], { show: S('is the lamp still on') }),
    W('Who is right?', RT, ['Binyamin', 'In the summer, Rabbi Feldman came.<br>Summer small. Rabbi with a name: capital.'], ['Tzvi Hirsch', 'In the Summer, Rabbi Feldman came.<br>Summer gets a capital.'], 0, 'Seasons stay small. A title with a name: capital.', { c: ['Avrumi', 'In the summer, rabbi Feldman came.<br>Rabbi stays small.'] }),
    So(WE, EB, [['what a cold night', 2], ['where is the key', 1], ['the bell rang', 0]], 'Asks: <b>?</b>  Strong feeling: <b>!</b>  Tells: <b>.</b>'),
    B('In April we went to Boston.', FB, 'A month and a place.', ['in', 'april', 'boston'], { low: false, show: S('in april we went to boston.') }),
    T('last summer the keeper went to ocean city.', ['last', 'ocean', 'city'], TC, 'The first word and the place. Summer and keeper stay small.'),
    B('What a loud bell!', EM, 'Strong feeling: <b>!</b>', ['.'], { show: S('what a loud bell') }),
    P(RT, '', ['We met the captain on Monday.', 'We met the Captain on Monday.', 'We met the captain on monday.'], 0, 'No name: captain stays small. Monday is a day.'),
    B('Did Reb Shimon call on Friday?', FB, 'A name and a day. It asks: <b>?</b>', ['did', 'friday', '.'], { low: false, show: S('did reb shimon call on friday.') }),
    P(WE, S('can we climb up'), ['?', '.', '!'], 0, 'It asks: <b>?</b>'),
    B('We sailed home in the fall.', FB, 'Fall is a season: small.', ['we', 'Fall'], { low: false, show: S('we sailed home in the Fall.') })
  ],
  done: { say: 'I can fix capitals and end marks!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'Avrumi\'s note to Cody', home: 'Write the date and one line about today. Check every capital.' }
});
