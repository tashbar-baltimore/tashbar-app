/* v2/app/grammar/g3-17.js: Grammar Level 3, Lesson 17: Capitalizing proper nouns.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 21, Capitalizing proper nouns). Our own sentences.
   The rules taught: a common noun names any person, place, pet or thing (boy, pond, turtle): a small letter. A proper noun names one special one
   (Eli, Willow Pond, Pickle): it starts with a capital, and in a name of two words (Willow Pond, New York) both words get one.
   Names of days (Sunday) and of Yomim Tovim (Pesach, Sukkos) get a capital too.
   Kept out (MISTAKES): Abba, Zeidy and Rebbi are always written right, never a capital test (they are names and words, as g3-3);
   no months (Hebrew and English month names would mix); every sort and tap card is written in small letters, so the capital never gives the answer;
   the first word of a sentence still gets its capital (Level 3, Lesson 3) and the why says so when it counts.
   Builds on: Level 3, Lesson 3 (capitals) and Lesson 16 (kinds of nouns). Engine: gr-unit.js. Story: Pickle the turtle (g2-turtle pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var TC = 'Tap every word that needs a capital.', FC = 'Fix the capitals. Build it.', WP = 'Which noun is proper?', WR = 'Which one is written right?';
var CP = ['Common: any one', 'Proper: one special one'];
GRU({
  id: 'gr-g3-17', code: 'MECH.L03.04', game: { game: 'case', skill: 'MECH.L03.04' },
  alt: { 'Come visit on Sunday.': ['Come visit on Monday.', 'Come visit on Tuesday.'] },
  skill: 'I can give every proper noun a capital.',
  builds: 'Level 3, Lesson 16: concrete and abstract nouns',
  photos: [['/pics/g2-turtle-c2p2.webp', 'At the table, Eli points from a jar of pickles to the bumpy green turtle, naming him, while Shmuli laughs'], ['/pics/g2-turtle-c3p3.webp', 'Shmuli kneels at the glass door and points at Pickle, who looks out at a pond'], ['/pics/g2-turtle-c3p4.webp', 'Abba, Shmuli and Eli watch from a rock as Pickle swims happily in a pond']],
  hook: { label: 'A name', title: 'The turtle gets a <em>name</em>.',
    pic: '/pics/g2-turtle-c2p2.webp', alt: 'At the table, Eli points from a jar of pickles to the bumpy green turtle on a flat rock, naming him, while Shmuli laughs',
    pair: [{ text: 'Eli found a <b>turtle</b>.' }, { text: 'He named him <b>Pickle</b>.' }], point: 'Turtle can be any turtle: a small t. Pickle is one special turtle: a capital P.',
    lines: ['<b>Eli found a turtle. He named him Pickle.</b>', 'Turtle has a small t. Pickle has a capital P.', 'Why?'] },
  hookb: P(WR, '', ['We walked to maple street.', 'We walked to Maple street.', 'We walked to Maple Street.'], 2, 'Maple Street is the name of one street. Both words get a capital: <b>Maple Street</b>.', { pay: 'Both words!' }),
  warm: [
    P('Which noun is abstract?', sh('Shmuli showed patience with Hop.'), ['Shmuli', 'patience', 'Hop'], 1, 'You cannot touch <b>patience</b>. It is an idea.'),
    T('then i saw hop.', ['then', 'i', 'hop'], TC, 'The first word: <b>Then</b>. The word <b>I</b>. A pet\'s name: <b>Hop</b>.', { hint: 'Look at the start, the names and I.' })
  ],
  teach: [
    { label: 'common', title: 'Any one: a <em>common</em> noun.', text: 'The boy saw a turtle in the pond.',
      steps: [['Boy, turtle, pond: it can be any boy, any turtle, any pond.', [1, 4, 7], 'hA'], ['These are common nouns. They get small letters.', []]],
      end: 'A common noun names any person, place, pet or thing.' },
    { label: 'proper', title: 'One special one: a <em>proper</em> noun.', text: 'Eli saw Pickle in Willow Pond.',
      steps: [['Eli: one special boy.', [0], 'hA'], ['Pickle: one special turtle.', [2], 'hA'], ['Willow Pond: one special pond. Both words get a capital.', [4, 5], 'hA']],
      end: 'A proper noun names one special one. It starts with a capital.' },
    { label: 'days', title: 'Days and <em>Yom Tov</em> names too.', text: 'On Sunday we got ready for Pesach.',
      steps: [['Sunday: the name of a day.', [1], 'hA'], ['Pesach: the name of a Yom Tov.', [6], 'hA'], ['Their names get capitals.', []]],
      end: 'Names of days and of Yomim Tovim start with a capital.' }
  ],
  we: [
    T('Eli and shmuli fed pickle.', ['shmuli', 'pickle'], TC, 'Names: <b>Shmuli, Pickle</b>. Eli is already right.', { hint: 'Find the names.' }),
    So('Common or proper?', CP, [['turtle', 0], ['pickle', 1], ['street', 0], ['sunday', 1]], 'Any turtle, any street: common. Pickle and Sunday are names: proper.', { hint: 'Is it a name?' }),
    W('Does pond need a capital? Who\'s right?', sh('We swam in the pond.'), ['Dovid', 'Yes. A pond is a place.'], ['Avi', 'No. It can be any pond.'], 1, 'Pond is common: a small p. <b>Willow Pond</b> is a name.', { hint: 'Is pond a name here?', pay: 'Avi is right!' }),
    B('Pickle swam in Willow Pond.', FC, 'A name and a place name: <b>Pickle swam in Willow Pond.</b>', ['pickle', 'willow', 'pond'], { show: fixit('pickle swam in willow pond.'), hint: 'Both words of the pond\'s name get capitals.' })
  ],
  levels: ['Level 1: common or proper?', 'Level 2: tap the words that need capitals', 'Level 3: fix the sentence'],
  L1: [
    P(WP, sh('Shmuli and his brother found a turtle.'), ['brother', 'Shmuli', 'turtle'], 1, '<b>Shmuli</b> is one special boy. Brother and turtle are common.'),
    P(WR, '', ['We met on sunday.', 'We met on Sunday.', 'We Met on Sunday.'], 1, 'Sunday is the name of a day: <b>We met on Sunday.</b> Met is not a name.'),
    P(WP, sh('The boys walked down Oak Street to the pond.'), ['boys', 'Oak Street', 'pond'], 1, '<b>Oak Street</b> is the name of one street.'),
    W('Does turtle need a capital? Who\'s right?', sh('Eli has a turtle.'), ['Naftali', 'Yes. The turtle is Eli\'s pet.'], ['Chaim', 'No. Turtle can be any turtle.'], 1, 'Turtle is common: a small t. His name, <b>Pickle</b>, gets a capital.', { c: ['Avi', 'Yes. Every noun gets a capital.'] }),
    P(WR, '', ['Our family went to Baltimore.', 'Our Family went to Baltimore.', 'Our family went to baltimore.'], 0, 'Baltimore is the name of a city. Family is common: <b>Our family went to Baltimore.</b>'),
    P('Which noun is common?', sh('On Sunday, Eli took Pickle to the park.'), ['Sunday', 'Pickle', 'park'], 2, 'It can be any <b>park</b>. Sunday, Eli and Pickle are names.')
  ],
  L2: [
    T('We went to willow pond.', ['willow', 'pond'], TC, 'Both words of the name: <b>Willow Pond</b>.'),
    T('On sunday eli fed pickle.', ['sunday', 'eli', 'pickle'], TC, 'A day and two names: <b>Sunday, Eli, Pickle</b>.'),
    T('My brother shmuli has a dog named rex.', ['shmuli', 'rex'], TC, 'Names: <b>Shmuli, Rex</b>. Brother and dog are common.'),
    F(TC, ['pickle', 'turtle', 'sunday', 'pond', 'eli', 'street'], ['pickle', 'sunday', 'eli'], 'Names: <b>Pickle, Sunday, Eli</b>. The others can be any one.'),
    T('For pesach we visited our cousins in new york.', ['pesach', 'new', 'york'], TC, 'A Yom Tov and a city: <b>Pesach, New York</b>.'),
    So('Common or proper?', CP, [['boy', 0], ['shmuli', 1], ['day', 0], ['shabbos', 1]], 'Any boy, any day: common. Shmuli and Shabbos are names: proper.')
  ],
  L3: [
    B('Eli lives on Maple Street.', FC, 'A name and a street name: <b>Eli lives on Maple Street.</b>', ['eli', 'maple', 'street'], { show: fixit('eli lives on maple street.') }),
    B('On Shabbos we sang with Shmuli.', FC, 'The start, a Yom Tov word and a name: <b>On Shabbos we sang with Shmuli.</b>', ['on', 'shabbos', 'shmuli'], { show: fixit('on shabbos we sang with shmuli.') }),
    T('the boys took pickle to willow pond on sunday.', ['the', 'pickle', 'willow', 'pond', 'sunday'], TC, 'The start: <b>The</b>. Names: <b>Pickle, Willow Pond, Sunday</b>.'),
    W('Is it written right? Who\'s right?', sh('We swam in Willow pond.'), ['Dovid', 'Yes. Willow has a capital.'], ['Avi', 'No. Pond is part of the name too.'], 1, 'Both words of the name: <b>Willow Pond</b>.', { c: ['Chaim', 'No. Willow should be small.'] }),
    B('Pickle came home on Monday.', FC, 'A name and a day: <b>Pickle came home on Monday.</b>', ['pickle', 'monday'], { show: fixit('pickle came home on monday.') }),
    P('How many words need a capital?', sh('my cousin dov came for sukkos.'), ['2 words', '3 words', '4 words'], 1, 'Three: <b>My</b> (the start), <b>Dov</b>, <b>Sukkos</b>. Cousin is common.')
  ],
  big: { label: 'Eli\'s letter', pic: '/pics/g2-turtle-c3p3.webp', alt: 'Shmuli kneels at the glass door and points at Pickle, who stands at the door looking out at a pond',
    lines: ['<b>Eli writes a letter to his cousin about Pickle.</b>', 'Every name needs a capital!'],
    steps: [
      F('Which words in the letter need a capital?', ['pickle', 'turtle', 'sunday', 'water', 'willow', 'rock'], ['pickle', 'sunday', 'willow'], 'Names: <b>Pickle, Sunday, Willow</b>. The others can be any one.', { pay: 'Every name!' }),
      B('I found a turtle on Sunday.', FC, 'A day: <b>I found a turtle on Sunday.</b>', ['sunday'], { from: 'I found a turtle on sunday.', to: 'I found a turtle on Sunday.', show: fixit('I found a turtle on sunday.') }),
      B('His name is Pickle.', FC, 'A pet\'s name: <b>His name is Pickle.</b>', ['pickle'], { from: 'His name is pickle.', to: 'His name is Pickle.', show: fixit('His name is pickle.') }),
      B('He swims in Willow Pond.', FC, 'Both words of the name: <b>He swims in Willow Pond.</b>', ['willow', 'pond'], { from: 'He swims in willow pond.', to: 'He swims in Willow Pond.', show: fixit('He swims in willow pond.') }),
      B('Come visit on Sunday.', 'Pick a day. Build it.', 'Any day works. It gets a capital: <b>Come visit on Sunday.</b>', ['Monday', 'Tuesday'], { to: '*', show: sh('Come visit on ___.') })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote about Pickle. What went wrong?', wrote: '<b>My Turtle pickle swims.</b>',
    opts: ['He mixed them up: turtle is common, Pickle is a name.', 'Swims needs a capital.', 'My should be small.'], right: 0,
    why: 'Turtle can be any turtle. Pickle is his name: <b>My turtle Pickle swims.</b>', pay: 'Fixed!',
    fix: B('My turtle Pickle swims.', FC, 'A small t, a capital P: <b>My turtle Pickle swims.</b>', ['Turtle', 'pickle'], { show: fixit('My Turtle pickle swims.') }) },
  mixed: [
    P('Which is the subject part?', sh('Eli and Shmuli looked for Pickle.'), ['Eli', 'Eli and Shmuli', 'Eli and Shmuli looked'], 1, 'Who looked? <b>Eli and Shmuli</b>.'),
    P('Which word is a noun?', sh('The rock was flat.'), ['flat', 'was', 'rock'], 2, 'The rock: yes! <b>rock</b> is a thing.'),
    P('Which end mark does it need?', sh('Where did Pickle go'), ['.', '?', '!'], 1, 'It asks where. It needs a question mark.')
  ],
  check: [
    P(WP, sh('Shmuli put the turtle in a tub on Sunday.'), ['turtle', 'tub', 'Sunday'], 2, '<b>Sunday</b> is the name of a day.'),
    T('we visited willow pond.', ['we', 'willow', 'pond'], TC, 'The start: <b>We</b>. Both words of the name: <b>Willow Pond</b>.'),
    So('Common or proper?', CP, [['street', 0], ['eli', 1], ['turtle', 0], ['sukkos', 1]], 'Any street, any turtle: common. Eli and Sukkos are names: proper.'),
    W('Does park need a capital? Who\'s right?', sh('We played in the park.'), ['Dovid', 'No. It can be any park.'], ['Avi', 'Yes. A park is a place.'], 0, 'Park is common: a small p.', { c: ['Chaim', 'Yes. It comes right after the.'] }),
    B('Dov lives on Pine Street.', FC, 'A name and a street name: <b>Dov lives on Pine Street.</b>', ['dov', 'pine', 'street'], { show: fixit('dov lives on pine street.') }),
    P(WR, '', ['On monday, Pickle hid.', 'On Monday, pickle hid.', 'On Monday, Pickle hid.'], 2, 'A day and a name: <b>On Monday, Pickle hid.</b>'),
    T('my brother eli has a turtle.', ['my', 'eli'], TC, 'The start: <b>My</b>. A name: <b>Eli</b>. Brother and turtle are common.'),
    P('How many words need a capital?', sh('on sunday shmuli fed pickle.'), ['2 words', '3 words', '4 words'], 2, 'Four: <b>On</b> (the start), <b>Sunday</b>, <b>Shmuli</b>, <b>Pickle</b>.'),
    P('Which noun is common?', sh('Eli walked to Willow Pond with his brother.'), ['Eli', 'Willow Pond', 'brother'], 2, 'It can be any <b>brother</b>. The others are names.'),
    B('For Pesach we went to New York.', FC, 'A Yom Tov and a city: <b>For Pesach we went to New York.</b>', ['pesach', 'new', 'york'], { show: fixit('For pesach we went to new york.') }),
    F(TC, ['monday', 'rock', 'shmuli', 'water'], ['monday', 'shmuli'], 'Names: <b>Monday, Shmuli</b>.'),
    P('How many words need a capital?', sh('the turtle is named pickle.'), ['1 word', '2 words', '3 words'], 1, 'Two: <b>The</b> (the start) and <b>Pickle</b>. Turtle is common.')
  ],
  done: { say: 'I can give names a capital!', pic: '/pics/g2-turtle-c3p4.webp', alt: 'Abba, Shmuli and Eli watch from a rock as Pickle swims happily in a pond',
    made: 'Eli\'s letter', home: 'Write the names of three people and one street. Give each a capital.' }
});
