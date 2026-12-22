/* v2/app/grammar/g4-7.js: Grammar Level 4, Lesson 7: Common and proper nouns (GRAM.L04.07). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - A common noun names any person, place or thing (rebbe, street, box): small letter.
   - A proper noun names one special person, place, day or holiday (Rabbi Feldman, Glen Avenue, Sunday, Sukkos): each main word gets a
     capital; small words like of stay small (Fourth of July). No item asks about a name with a small word in it.
   - A capital at the start of a sentence does not make a word proper (Leaves fell ...).
   - Seasons are common (fall, winter, spring); days, months and holidays are proper.
   Sort cards are all in small letters (MISTAKES 32: a capital on screen would give the answer), so he sorts by meaning.
   Builds give both forms of a word (Sunday and sunday) so he must pick the capital. Never a title written with a period (Mr.):
   the tile maker splits it. Builds on: Level 4, Lesson 2: simple subjects (a noun is the simple subject).
   Engine: gr-unit.js. Story: Book B1, The Empty Silver Box (Rabbi Feldman and the Glen Avenue Crew). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var YN = ['Yes', 'No'];
var CP = ['Proper (capitals)', 'Common (small)'];
var SRT = 'Sort: proper or common?';
var CAP = 'Which word should have a capital?';
var NEED = 'Tap the words that need capitals.';
var PICK = 'Build it. Pick the right capitals.';
var FIXC = 'Fix the capitals. Build it.';
var RIGHT = 'Which one is written right?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-7', shufPicks: true, code: 'GRAM.L04.07',
  skill: 'I can tell common nouns from proper nouns and give proper nouns capitals.',
  builds: 'Level 4, Lesson 2: the simple subject is a noun',
  game: { game: 'switch-yard', skill: 'GRAM.L04.07' },
  alt: { 'We solved the case on Sunday.': ['We solved the case on Monday.'] },
  photos: [['/pics/core-c45-b1-ch1-silverbox.webp', 'The rebbe shows the esrog in a silver box'], ['/pics/core-c45-b1-ch3-leaves.webp', 'Leaves on the stairs going up'], ['/pics/core-c45-b1-ch10.webp', 'A boy shows a homemade wind alarm in a backyard sukkah']],
  hook: { label: 'The silver box', title: 'A word, or a <em>name</em>?',
    pic: '/pics/core-c45-b1-ch1-silverbox.webp', alt: 'The rebbe shows the esrog in a silver box',
    pair: [{ text: '<b>The rebbe</b> showed us an esrog.' }, { text: '<b>Rabbi Feldman</b> showed us an esrog.' }], point: 'Same man. Rabbi Feldman is his special name, so it gets capitals.',
    lines: ['<b>The rebbe</b> showed us an esrog.', '<b>Rabbi Feldman</b> showed us an esrog.', 'Same man. One is his special name.', 'Today: <b>common</b> and <b>proper</b> nouns.'] },
  hookb: T('Our class rebbe is rabbi feldman.', ['rabbi', 'feldman'], 'Tap the words that need capitals.', '<b>Rabbi Feldman</b> is his own special name. It gets capitals.', { pay: 'Rabbi Feldman!', keep: true }),
  warm: [
    P('Run-on, fragment, or written right?', '<b>The box was open it was empty.</b>', ['A run-on', 'A fragment', 'Written right'], 0, 'Two sentences: <b>The box was open</b> and <b>it was empty</b>, with nothing between them.', { keep: true }),
    P('What is the simple subject?', '<b>The shiny silver box sat on the desk.</b>', ['silver', 'box', 'desk'], 1, 'What sat on the desk? The <b>box</b>. It is a noun.')
  ],
  teach: [
    { label: 'common nouns', title: 'A <em>common noun</em>: any person, place or thing.', text: 'The rebbe put the box on the desk.',
      steps: [['The word <b>rebbe</b> names a person. It could be any rebbe.', [1], 'hA'], ['The words <b>box</b> and <b>desk</b> name things.', [4, 7], 'hB'], ['Common nouns start with a small letter.', []]],
      end: 'A common noun names any person, place or thing.' },
    { label: 'proper nouns', title: 'A <em>proper noun</em> names one special one.', text: 'Rabbi Feldman teaches on Glen Avenue.',
      steps: [['<b>Rabbi Feldman</b>: one special person.', [0, 1], 'hA'], ['<b>Glen Avenue</b>: one special street.', [4, 5], 'hB'], ['Each main word gets a capital. Small words like <b>of</b> stay small.', []]],
      end: 'A proper noun names one special person, place, day or holiday.' },
    { label: 'the capital trap', title: 'A first capital does <em>not</em> make it proper.', text: 'Leaves fell on the stairs on Sunday.',
      steps: [['<b>Leaves</b> has a capital only because it starts the sentence.', [0], 'hB'], ['<b>stairs</b> is common too.', [4], 'hB'], ['<b>Sunday</b> is one special day. Proper! Months are too: <b>July</b>.', [6], 'hA']],
      end: 'Ask: is it one special name? Then it is proper. Seasons like fall stay small.' }
  ],
  we: [
    So(SRT, CP, [['glen avenue', 0], ['street', 1], ['sukkos', 0], ['holiday', 1]], 'Proper: <b>Glen Avenue, Sukkos</b>. Common: <b>street, holiday</b>.', { hint: 'Is it one special name?' }),
    T('We met rabbi feldman on glen avenue.', ['rabbi', 'feldman', 'glen', 'avenue'], NEED, 'One special person and one special street: <b>Rabbi Feldman</b>, <b>Glen Avenue</b>.', { hint: 'Find the special names.' }),
    B('Nosson saw Rabbi Feldman on Tuesday.', PICK, 'A special person and a special day get capitals: <b>Rabbi Feldman</b>, <b>Tuesday</b>.', ['rabbi', 'tuesday'], { show: S('nosson saw rabbi feldman on tuesday.'), hint: 'Which words are special names?' }),
    W('Who is right?', '<b>The leaves fell in the fall.</b>', ['Tzvi Hirsch', 'fall needs a capital letter: Fall.'], ['Yehuda', 'fall is a season. It stays small.'], 1, 'Seasons are common nouns. <b>fall</b> stays small.', { c: ['Avrumi', 'leaves needs a capital letter: Leaves.'], hint: 'Is fall a special name?', pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: common or proper?', 'Level 2: tap the words written wrong', 'Level 3: build it with capitals'],
  L1: [
    So(SRT, CP, [['baltimore', 0], ['city', 1], ['tuesday', 0], ['winter', 1]], 'Proper: <b>Baltimore, Tuesday</b>. Common: <b>city, winter</b> (a season).'),
    So(SRT, CP, [['rabbi feldman', 0], ['rebbe', 1], ['israel', 0], ['country', 1]], 'Proper: <b>Rabbi Feldman, Israel</b>. Common: <b>rebbe, country</b>.'),
    P(CAP, '<b>The esrog in the beautiful box came from israel.</b>', ['esrog', 'israel', 'beautiful'], 1, '<b>Israel</b> is one special place.'),
    P(CAP, '<b>We start building the sukkah on sunday.</b>', ['sukkah', 'sunday', 'building'], 1, '<b>Sunday</b> is a special day. <b>sukkah</b> is a common noun.'),
    P(CAP, '<b>Our class went to camp in july.</b>', ['class', 'july', 'camp'], 1, '<b>July</b> is a month, a special name.'),
    W('Who is right?', '<b>We play ball in the winter.</b>', ['Avrumi', 'winter is a season. It stays small.'], ['Dovid', 'winter needs a capital letter: Winter.'], 0, 'Seasons are common nouns. <b>winter</b> stays small.', { c: ['Yehuda', 'ball needs a capital letter: Ball.'] })
  ],
  L2: [
    T('On sunday we went to baltimore.', ['sunday', 'baltimore'], NEED, 'A special day and a special city: <b>Sunday</b>, <b>Baltimore</b>.'),
    T('Yehuda and nosson came on tuesday.', ['nosson', 'tuesday'], NEED, 'A name and a day: <b>Nosson</b>, <b>Tuesday</b>.'),
    T('Leaves fell on the Stairs and in the Hall.', ['Stairs', 'Hall'], 'Tap the 2 words with wrong capitals.', '<b>stairs</b> and <b>hall</b> are common. <b>Leaves</b> starts the sentence, so its capital is right.'),
    T('In the Winter we light candles on chanukah.', ['Winter', 'chanukah'], 'Tap the 2 words written wrong.', '<b>winter</b> is a season: small. <b>Chanukah</b> is a holiday: capital.'),
    T('Avrumi drew the Esrog for rabbi feldman.', ['Esrog', 'rabbi', 'feldman'], 'Tap the 3 words written wrong.', '<b>esrog</b> is common: small. <b>Rabbi Feldman</b> is a name: capitals.'),
    T('The boys met in the Hall on friday.', ['Hall', 'friday'], 'Tap the 2 words written wrong.', '<b>hall</b> is common: small. <b>Friday</b> is a day: capital.')
  ],
  L3: [
    B('We met Rabbi Feldman on Sunday.', PICK, 'A special person and a special day: <b>Rabbi Feldman</b>, <b>Sunday</b>.', ['rabbi', 'sunday'], { show: S('we met rabbi feldman on sunday.') }),
    B('The esrog came from Israel.', PICK, 'One special place: <b>Israel</b>. <b>esrog</b> stays small.', ['israel', 'Esrog'], { show: S('the esrog came from israel.') }),
    B('Leaves fell on the stairs.', FIXC, 'The word <b>stairs</b> is common. It stays small.', ['Stairs'], { show: S('Leaves fell on the Stairs.') }),
    B('In the fall we go to Camp Pine Lake.', FIXC, '<b>fall</b> is a season: small. <b>Camp Pine Lake</b> is one special camp: capitals.', ['Fall', 'camp'], { show: S('In the Fall we go to camp Pine Lake.') }),
    B('Yehuda lives on Glen Avenue.', PICK, 'One special street: <b>Glen Avenue</b>.', ['glen', 'avenue'], { show: S('Yehuda lives on glen avenue.') }),
    B('Sukkos comes in the fall.', FIXC, '<b>Sukkos</b> is a holiday: capital. <b>fall</b> is a season: small.', ['sukkos', 'Fall'], { show: S('sukkos comes in the Fall.') })
  ],
  big: { label: 'Fix the clue list', pic: '/pics/core-c45-b1-ch3-leaves.webp', alt: 'Leaves on the stairs going up',
    lines: ['<b>Avrumi\'s clue list:</b>', 'On tuesday the silver box was empty. Leaves were on the Stairs. Nosson ran to rabbi feldman.'],
    steps: [
      T('On tuesday the silver box was empty. Leaves were on the Stairs. Nosson ran to rabbi feldman.', ['tuesday', 'Stairs', 'rabbi', 'feldman'], 'Tap the 4 words written wrong.', '<b>Tuesday</b> and <b>Rabbi Feldman</b> need capitals. <b>stairs</b> is common. <b>Leaves</b> starts a sentence, so it is right.', { pay: 'You found all four!' }),
      B('On Tuesday the silver box was empty.', FIXC, '<b>Tuesday</b> is a special day: capital.', ['tuesday'], { from: 'On tuesday the silver box was empty.', to: 'On Tuesday the silver box was empty.' }),
      B('Leaves were on the stairs.', FIXC, 'The word <b>stairs</b> is common. It stays small.', ['Stairs'], { from: 'Leaves were on the Stairs.', to: 'Leaves were on the stairs.' }),
      B('Nosson ran to Rabbi Feldman.', FIXC, '<b>Rabbi Feldman</b> is his name: capitals.', ['rabbi', 'feldman'], { from: 'Nosson ran to rabbi feldman.', to: 'Nosson ran to Rabbi Feldman.' }),
      B('We solved the case on Sunday.', 'Add the last line. Pick a day.', 'A day of the week is a proper noun: a capital.', ['sunday', 'Monday', 'monday'], { to: '*', show: S('We solved the case on ___.') })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this. What went wrong?', wrote: 'Dovid wrote: <b>In the Fall we build a Sukkah.</b>',
    opts: ['fall and sukkah are common nouns. They stay small.', 'The word we, in the middle, needs a capital letter too.', 'Nothing is wrong with it.'], right: 0,
    why: 'A season and a sukkah are common nouns: <b>In the fall we build a sukkah.</b>', pay: 'Fixed!',
    fix: B('In the fall we build a sukkah.', FIXC, 'Common nouns stay small: <b>fall</b>, <b>sukkah</b>.', ['Fall', 'Sukkah']) },
  mixed: [
    P('What is compound here?', '<b>Yehuda and Avrumi searched the hall.</b>', ['the subject', 'the predicate', 'nothing'], 0, 'Two boys share one verb: a compound <b>subject</b>.'),
    P('Which joining word fits?', '<b>The box was shut, ___ the esrog was gone.</b>', ['or', 'but', 'so'], 1, 'Shut, yet the esrog was gone: a surprise. Use <b>but</b>.'),
    P('What kind of sentence is it?', '<b>Where did the esrog go ___</b>', ['Statement', 'Question', 'Command', 'Exclamation'], 1, 'It asks something. It is a <b>question</b>.')
  ],
  check: [
    So(SRT, CP, [['shavuos', 0], ['spring', 1], ['camp pine lake', 0], ['lake', 1]], 'Proper: <b>Shavuos, Camp Pine Lake</b>. Common: <b>spring, lake</b>.'),
    P(CAP, '<b>The boys hid the notebook on friday.</b>', ['notebook', 'friday', 'boys'], 1, '<b>Friday</b> is a special day.'),
    T('On thursday yehuda read to the class.', ['thursday', 'yehuda'], NEED, 'A day and a name: <b>Thursday</b>, <b>Yehuda</b>.'),
    B('Avrumi was born in Israel.', PICK, 'One special place: <b>Israel</b>.', ['israel'], { show: S('Avrumi was born in israel.') }),
    W('Who is right?', '<b>The leaves turn red in autumn.</b>', ['Binyamin', 'autumn is a season. It stays small.'], ['Dovid', 'autumn needs a capital letter: Autumn.'], 0, 'Seasons are common nouns. <b>autumn</b> stays small.', { c: ['Avrumi', 'leaves needs a capital letter: Leaves.'] }),
    P(RIGHT, '', ['We saw Rabbi Feldman in the Summer.', 'We saw Rabbi Feldman in the summer.', 'We saw rabbi Feldman in the summer.'], 1, '<b>Rabbi Feldman</b> gets capitals. <b>summer</b> is a season: small.'),
    So(SRT, CP, [['monday', 0], ['month', 1], ['yehuda', 0], ['boy', 1]], 'Proper: <b>Monday, Yehuda</b>. Common: <b>month, boy</b>.'),
    P(CAP, '<b>The custodian locked up on monday.</b>', ['custodian', 'monday', 'locked'], 1, '<b>Monday</b> is a special day. <b>custodian</b> is common.'),
    T('In the Spring we eat matzah on pesach.', ['Spring', 'pesach'], 'Tap the 2 words written wrong.', '<b>spring</b> is a season: small. <b>Pesach</b> is a holiday: capital.'),
    B('Nosson lives in Baltimore.', PICK, 'A name and a city: <b>Nosson</b>, <b>Baltimore</b>.', ['nosson', 'baltimore'], { show: S('nosson lives in baltimore.') }),
    B('Shavuos comes in the spring.', FIXC, '<b>Shavuos</b> is a holiday: capital. <b>spring</b> is a season: small.', ['shavuos', 'Spring'], { show: S('shavuos comes in the Spring.') }),
    P(RIGHT, '', ['Our class went to Israel.', 'Our Class went to Israel.', 'Our class went to israel.'], 0, '<b>class</b> is common: small. <b>Israel</b> is a place: capital.')
  ],
  done: { say: 'I can spot proper nouns!', pic: '/pics/core-c45-b1-ch10.webp', alt: 'A boy shows a homemade wind alarm in a backyard sukkah',
    made: 'Avrumi\'s clue list, fixed', home: 'Name three proper nouns at home: a person, a street, a day.' }
});
