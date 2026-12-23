/* v2/app/grammar/g2-9.js: Grammar Grade 2, Lesson 9: Proper nouns (names, days, months, holidays).
   SOURCE: skill and order from her grammar books (Grade 3 book lesson 21 "Capitalize Proper Nouns"). Our own sentences (her rule).
   The rule taught: a common noun names any one (boy, day, month, city). A proper noun names one special one (Eli, Sunday, December, Baltimore)
   and starts with a capital letter. Days, months, holidays, people and places are proper nouns. Seasons (winter) are not.
   Builds on: Lesson 7, nouns (and Lesson 8). Engine: gr-unit.js. Story: Shmuli and Eli's snack stand. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var PC = ['Needs a capital (proper)', 'No capital (common)'];
GRU({
  id: 'gr-g2-9', code: 'GRAM.L02.09',
  skill: 'I can write proper nouns with a capital.',
  builds: 'Lesson 7: nouns',
  alt: { 'Zeidy comes on Friday.': ['Zeidy comes on Thursday.'], 'In the summer, we swim.': ['We swim in the summer.'], 'In the winter, we go to shul on Shabbos.': ['We go to shul on Shabbos in the winter.'],
    'We go to shul on Shabbos.': ['On Shabbos we go to shul.'], 'We sold buns on Tuesday.': ['On Tuesday we sold buns.'], 'We bake on Friday.': ['On Friday we bake.'] },
  photos: [['/pics/g1-snack-p5.webp', 'Abba and Zeidy smile over the snack stand'], ['/pics/g1-snack-p6.webp', 'Running boys turn back to the snack stand'], ['/pics/g1-snack-cover.webp', 'Two smiling boys stand behind their snack stand']],
  hook: { label: 'Special names', title: 'Special names.',
    pic: '/pics/g1-snack-p5.webp', alt: 'Three boys look up at the snack stand where Abba and Zeidy smile',
    pair: [{ text: 'A <b>boy</b> sold buns.' }, { text: '<b>Eli</b> sold buns.' }], point: 'Eli is one special boy. A special name gets a capital.',
    lines: ['A <b>boy</b> can be any boy. <b>Eli</b> is one special boy.', 'A <b>day</b> can be any day. <b>Sunday</b> is one special day.', 'Today: special names get a <b>capital</b>.'] },
  hookb: F('Tap every name of one special person.', ['boy', 'Eli', 'man', 'Zeidy', 'teacher', 'Shmuli'], ['Eli', 'Zeidy', 'Shmuli'], '<b>Eli, Zeidy, Shmuli</b> name one special person. They start with a capital.', { pay: 'Special names!' }),
  warm: [
    GR.spell('peaches', 'Spell the word for more than one.', 'Eli ate two ___.', '<b>Peach</b> ends in ch. Add -es: <b>peaches</b>.'),
    GR.spell('boxes', 'Spell the word for more than one.', 'Abba carried two ___.', '<b>box</b> + es = <b>boxes</b>.')
  ],
  teach: [
    { label: 'common and proper', title: 'Common nouns and <em>proper</em> nouns.', text: 'My cousin Avi lives in Baltimore.',
      steps: [['<b>Cousin</b> could be any cousin. A <b>common</b> noun.', [1], 'hB'], ['<b>Avi</b> is one special cousin. A <b>proper</b> noun.', [2], 'hA'], ['<b>Baltimore</b> is one special city. Proper too!', [5], 'hA']],
      end: 'A proper noun is a special name. It starts with a capital. Abba and Zeidy get one too when we use them as names.' },
    { label: 'days and months', title: 'Days and months are <em>proper</em> nouns.', text: 'We opened the stand on Sunday in June.',
      steps: [['<b>Sunday</b> is the name of a day. Capital S.', [5], 'hA'], ['<b>June</b> is the name of a month. Capital J.', [7], 'hD'], ['But <b>stand</b> is common. No capital.', [3], 'hB']],
      end: 'Every day and every month starts with a capital.' },
    { label: 'holidays, not seasons', title: 'Holidays get capitals. Seasons <em>do not</em>.', text: 'Chanukah comes in the winter.',
      steps: [['<b>Chanukah</b> is the name of a holiday. Capital C.', [0], 'hA'], ['The word <b>winter</b> is a season. No capital!', [4], 'hB'], ['Seasons: winter, spring, summer, fall. All small.', []]],
      end: 'Holidays: capital. Seasons: small letters.' }
  ],
  we: [
    So('Sort: proper or common?', PC, [['sunday', 0], ['day', 1], ['eli', 0], ['boy', 1]], 'Proper: <b>Sunday, Eli</b> (one special day, one special boy). Common: <b>day, boy</b>.', { hint: 'Is it one special name?' }),
    W('Capital or not? Who\'s right?', '<b>winter</b>', ['Dovid', 'Winter needs a capital.'], ['Avi', 'winter stays small.'], 1, '<b>winter</b> is a season. Seasons do not get capitals.', { hint: 'Is it a season or a holiday?', pay: 'Avi knows the season rule!' }),
    T('On monday, eli and shmuli sold buns.', ['monday', 'eli', 'shmuli'], 'Tap the words that need a capital.', 'Special names: <b>Monday, Eli, Shmuli</b>.', { hint: 'Find the day and the names.' }),
    B('We go to shul on Shabbos.', 'Build it. Pick the right tile.', '<b>Shabbos</b> is a special day. Capital S.', ['shabbos'], { show: '<p class="spsent">Write it right: <b>we go to shul on shabbos.</b></p>', hint: 'A special day gets a capital.' })
  ],
  levels: ['Level 1: proper or common?', 'Level 2: find the capitals', 'Level 3: write it right'],
  L1: [
    So('Sort: proper or common?', PC, [['december', 0], ['month', 1], ['purim', 0], ['holiday', 1]], 'Proper: <b>December, Purim</b>. Common: <b>month, holiday</b>.'),
    So('Sort: proper or common?', PC, [['baltimore', 0], ['city', 1], ['naftali', 0], ['summer', 1]], 'Proper: <b>Baltimore, Naftali</b>. <b>summer</b> is a season: no capital.'),
    P('Which one needs a capital?', '', ['month', 'march', 'street'], 1, '<b>March</b> is the name of a month. Capital M.'),
    P('Which one needs a capital?', '', ['tuesday', 'morning', 'spring'], 0, '<b>Tuesday</b> is the name of a day. Capital T.'),
    P('Which one stays small?', '', ['pesach', 'fall', 'friday'], 1, 'The word <b>fall</b> is a season. Seasons stay small.'),
    W('Capital or not? Who\'s right?', '<b>chanukah</b>', ['Chaim', 'A capital. It names a holiday.'], ['Naftali', 'Small. It is not a name.'], 0, '<b>Chanukah</b> is the name of a holiday. Capital C.', { c: ['Avi', 'A capital. It is a long word.'] })
  ],
  L2: [
    T('In june, we visited zeidy.', ['june', 'zeidy'], 'Tap the words that need a capital.', 'Special names: <b>June</b>, and <b>Zeidy</b> used as his name.'),
    T('On friday, abba baked challah.', ['friday', 'abba'], 'Tap the words that need a capital.', 'Special names: <b>Friday</b>, and <b>Abba</b> used as his name.'),
    T('We light candles on chanukah in december.', ['chanukah', 'december'], 'Tap the words that need a capital.', 'Special names: <b>Chanukah, December</b>.'),
    T('My uncle moshe lives in baltimore.', ['moshe', 'baltimore'], 'Tap the words that need a capital.', 'Special names: <b>Moshe, Baltimore</b>. <b>uncle</b> is common.'),
    T('We clean for pesach with zeidy.', ['pesach', 'zeidy'], 'Tap the words that need a capital.', 'Special names: <b>Pesach, Zeidy</b>.'),
    T('Last thursday, eli lost a tooth.', ['thursday', 'eli'], 'Tap the words that need a capital.', 'Special names: <b>Thursday, Eli</b>.')
  ],
  L3: [
    B('Eli was born in March.', 'Build it. Pick the right tile.', '<b>March</b> is a month. Capital M.', ['march'], { show: '<p class="spsent">Write it right: <b>eli was born in march.</b></p>' }),
    B('We sold buns on Tuesday.', 'Build it. Pick the right tile.', '<b>Tuesday</b> is a day. Capital T.', ['tuesday'], { show: '<p class="spsent">Write it right: <b>we sold buns on tuesday.</b></p>' }),
    B('Sukkos comes in the fall.', 'Build it. Pick the right tiles.', '<b>Sukkos</b>: capital. <b>fall</b>: a season, small.', ['sukkos', 'Fall'], { show: '<p class="spsent">Write it right: <b>sukkos comes in the fall.</b></p>' }),
    B('Zeidy lives in Baltimore.', 'Build it. Pick the right tile.', '<b>Baltimore</b> is a city. Capital B.', ['baltimore'], { show: '<p class="spsent">Write it right: <b>zeidy lives in baltimore.</b></p>' }),
    B('In the summer, we swim.', 'Build it. Pick the right tile.', 'The word <b>summer</b> is a season. It takes small letters.', ['Summer'], { show: '<p class="spsent">Write it right: <b>in the summer, we swim.</b></p>' }),
    B('My friend Dovid came on Sunday.', 'Build it. Pick the right tiles.', '<b>Dovid</b> and <b>Sunday</b>: special names, capitals.', ['dovid', 'sunday'], { show: '<p class="spsent">Write it right: <b>my friend dovid came on sunday.</b></p>' })
  ],
  big: { label: 'Fix the invitation', pic: '/pics/g1-snack-cover.webp', alt: 'Two smiling boys stand behind their snack stand',
    lines: ['<b>Eli\'s invitation:</b>', 'Come to our stand on sunday! It is the first day of chanukah. Bring your cousin from baltimore.'],
    steps: [
      T('Come to our stand on sunday! It is the first day of chanukah. Bring your cousin from baltimore.', ['sunday', 'chanukah', 'baltimore'], 'Three names need a capital. Tap them.', 'Special names: <b>Sunday, Chanukah, Baltimore</b>.', { pay: 'You found all three!' }),
      B('Come to our stand on Sunday!', 'Fix the day. Build it.', '<b>Sunday</b>: capital S.', ['sunday'], { from: 'on sunday', to: 'Come to our stand on Sunday!' }),
      B('It is the first day of Chanukah.', 'Fix the holiday. Build it.', '<b>Chanukah</b>: capital C.', ['chanukah'], { from: 'of chanukah', to: 'It is the first day of Chanukah.' }),
      B('Bring your cousin from Baltimore.', 'Fix the city. Build it.', '<b>Baltimore</b>: capital B. <b>cousin</b> stays small.', ['baltimore', 'Cousin'], { from: 'from baltimore', to: 'Bring your cousin from Baltimore.' }),
      B('Zeidy comes on Friday.', 'Add a line: which day does Zeidy come?', 'Pick a day. Give it a capital: <b>Friday</b> or <b>Thursday</b>.', ['Thursday', 'friday'], { to: '*', show: '<p class="spsent">Zeidy comes on ___.</p>' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this. What went wrong?', wrote: '<b>In the Winter, we go to shul on shabbos.</b>',
    opts: ['Winter should be small. Shabbos needs a capital.', 'Shul needs a capital. In should be small.', 'Nothing is wrong.'], right: 0,
    why: '<b>winter</b> is a season: small. <b>Shabbos</b> is a special day: capital.', pay: 'Seasons small, days capital!',
    fix: B('In the winter, we go to shul on Shabbos.', 'Fix it. Build it.', '<b>winter</b> small, <b>Shabbos</b> capital.', ['Winter', 'shabbos']) },
  mixed: [
    T('Abba sold three boxes of peaches.', ['boxes', 'peaches'], 'Tap the two plural nouns.', 'More than one: <b>boxes, peaches</b>.'),
    So('Sort: noun or not a noun?', ['Noun', 'Not a noun'], [['window', 0], ['laughed', 1], ['garden', 0], ['slowly', 1]], 'Nouns: <b>window, garden</b>.'),
    B('Eli and Shmuli counted the coins.', 'Join them with and. Build it.', 'Join the subjects: <b>Eli and Shmuli</b>.', ['counted'], { alt: ['Shmuli and Eli counted the coins.'], show: '<p class="spsent">Eli counted the coins.<br>Shmuli counted the coins.</p>' }),
    P('What kind of sentence is it?', '<b>Is the stand open?</b>', ['a statement', 'a question', 'a command', 'an exclamation'], 1, '<b>Is</b> is at the front. It asks.')
  ],
  check: [
    So('Sort: proper or common?', PC, [['april', 0], ['month', 1], ['sukkos', 0], ['fall', 1]], 'Proper: <b>April, Sukkos</b>. <b>fall</b> is a season.'),
    P('Which one needs a capital?', '', ['afternoon', 'wednesday', 'winter'], 1, '<b>Wednesday</b> is a day. Capital W.'),
    P('Which one stays small?', '', ['summer', 'shavuos', 'june'], 0, 'The word <b>summer</b> is a season. It stays small.'),
    T('On sunday, we drove to baltimore.', ['sunday', 'baltimore'], 'Tap the words that need a capital.', 'Special names: <b>Sunday, Baltimore</b>.'),
    T('My cousin yossi came for purim.', ['yossi', 'purim'], 'Tap the words that need a capital.', 'Special names: <b>Yossi, Purim</b>.'),
    B('Pesach comes in the spring.', 'Build it. Pick the right tiles.', '<b>Pesach</b>: capital. <b>spring</b>: small.', ['pesach', 'Spring'], { show: '<p class="spsent">Write it right: <b>pesach comes in the spring.</b></p>' }),
    B('Abba was born in May.', 'Build it. Pick the right tile.', '<b>May</b> is a month. Capital M.', ['may'], { show: '<p class="spsent">Write it right: <b>abba was born in may.</b></p>' }),
    W('Capital or not? Who\'s right?', '<b>monday</b>', ['Eli', 'A capital. It names a day.'], ['Shmuli', 'Small. A day is not a name.'], 0, '<b>Monday</b> is a day. Capital M.', { c: ['Avi', 'A capital. It starts with m.'] }),
    So('Sort: proper or common?', PC, [['moshe', 0], ['uncle', 1], ['chanukah', 0], ['holiday', 1]], 'Proper: <b>Moshe, Chanukah</b>.'),
    T('In july, zeidy visited us.', ['july', 'zeidy'], 'Tap the words that need a capital.', 'Special names: <b>July, Zeidy</b>.'),
    P('Which one needs a capital?', '', ['shavuos', 'spring', 'sidewalk'], 0, '<b>Shavuos</b> is a holiday. Capital S.'),
    B('We bake on Friday.', 'Build it. Pick the right tile.', '<b>Friday</b> is a day. Capital F.', ['friday'], { show: '<p class="spsent">Write it right: <b>we bake on friday.</b></p>' })
  ],
  done: { say: 'I can write proper nouns with a capital!', pic: '/pics/g1-snack-p6.webp', alt: 'Running boys turn back to the snack stand where Abba and Zeidy smile',
    made: 'Eli\'s invitation, fixed', home: 'Write the names of the days of the week. Give each a capital.' }
});
