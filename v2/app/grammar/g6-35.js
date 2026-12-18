/* v2/app/grammar/g6-35.js: Grammar Level 6, Lesson 35: Capitalization (MECH.L06.01).
   Seat 3L4. SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note:
   the sentences carry the season and the parsha (Shemos, Teves: snow, a letter to Zeidy, Tu B'Shvat coming). Story: Gavriel's
   thank-you letter to Zeidy.
   The rules taught, each checked against words that could break it:
   - A title right before a name gets a capital (Rabbi Gold); with no name after it, it is small (the rabbi).
   - Names of people, places, days, months and holidays get capitals (Sunday, Teves, Baltimore, Chanukah).
   - Seasons and directions are small (winter, north); regions are kept out.
   - The first word of a sentence and of a quote that is a full sentence gets a capital; split quotes are kept out.
   - A book title: the first word and the big words get capitals; small words inside (a, and, the, for) stay small.
   - Breakers: "my zeidy" (a family word, not a name) is kept out; Zeidy is used only as his name. No Divine Name.
   TWO-RIGHT TEST: every build's decoy tiles differ from a right tile only by a capital, so they never make a second right
   sentence; every build whose tiles also make a true reordered sentence (On Sunday we sledded) lists it in alt; every pick
   checked with each choice. Who's right?: Binyamin right in Together, Yehuda in the check.
   Builds on: Level 6, Lesson 34 (agreement with everyone and there). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIXC = 'Fix the capitals. Build it.', NEED = 'Which word needs a capital?', TAPC = 'Tap every word that needs a capital.',
  RIGHTW = 'Which one is written right?', FIT = 'Which verb fits?';
var K = 'What kind of sentence is it?', KO = ['simple', 'compound', 'complex'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-35', code: 'MECH.L06.01', per: 5, shufPicks: true,
  skill: 'I can use capital letters the right way.',
  builds: 'Level 6, Lesson 34: agreement with everyone and there',
  game: { game: 'case', skill: 'MECH.L06.01' },
  alt: { 'Gavriel wrote to Zeidy on Sunday.': ['On Sunday Gavriel wrote to Zeidy.', 'Gavriel wrote on Sunday to Zeidy.'],
    'We light the menorah on Chanukah.': ['On Chanukah we light the menorah.'], 'Ezra was born in Shvat.': ['In Shvat Ezra was born.'],
    'Pharaoh lived in Egypt.': ['In Egypt Pharaoh lived.', 'In Egypt lived Pharaoh.'], 'Rabbi Gold lives in Baltimore.': ['In Baltimore Rabbi Gold lives.', 'In Baltimore lives Rabbi Gold.'],
    'The snow fell all winter.': ['All winter the snow fell.', 'All winter fell the snow.'], 'Last Sunday we read about Yosef.': ['We read about Yosef last Sunday.'],
    'Thank you for the sled, Zeidy.': ['Zeidy, thank you for the sled.'], 'We sledded on Sunday.': ['On Sunday we sledded.'],
    'We will visit you in Lakewood.': ['In Lakewood we will visit you.'], 'We have no school in winter.': ['In winter we have no school.'],
    'Dov came to Baltimore in Teves.': ['In Teves Dov came to Baltimore.', 'Dov came in Teves to Baltimore.'],
    'The bus to Lakewood left on Monday.': ['On Monday the bus to Lakewood left.', 'On Monday left the bus to Lakewood.'] },
  photos: [['/pics/lang-gram-thank-you-letter.webp', 'A boy at a desk rereads his thank-you letter beside a picture of Zeidy'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy with glasses marks a printed sheet with a red pen']],
  hook: { label: 'Rabbi Gold', title: '<em>rabbi gold</em> or <em>Rabbi Gold</em>?',
    pic: '/pics/lang-gram-thank-you-letter.webp', alt: 'A boy at a desk rereads his thank-you letter beside a picture of Zeidy',
    pair: [{ text: 'We saw <b>rabbi gold</b> on <b>monday</b>.' }, { text: 'We saw <b>Rabbi Gold</b> on <b>Monday</b>.' }],
    point: 'Names, titles and days get capitals.',
    lines: ['We saw rabbi gold on monday.', 'We saw Rabbi Gold on Monday.'] },
  hookb: P(RIGHTW, '', ['Rabbi Gold', 'rabbi Gold', 'Rabbi gold'], 0, 'A title before a name, and the name: <b>Rabbi Gold</b>.', { pay: 'Capitals!' }),
  warm: [
    P(FIT, S('Everyone ___ ready for the trip.'), ['is', 'are', 'were'], 0, 'Each one: <b>is</b>.'),
    P(FIT, S('There ___ two letters on the desk.'), ['are', 'is', 'was'], 0, 'The subject is letters: <b>are</b>.')
  ],
  teach: [
    { label: 'titles', title: '<em>Rabbi Gold</em>, but <em>the rabbi</em>', text: 'Rabbi Gold met the rabbi from Baltimore.',
      steps: [['A title before a name gets a capital: <b>Rabbi Gold</b>.', [0, 1], 'hA'], ['No name after it? Then it is small: <b>the rabbi</b>.', [3, 4], 'hB']],
      end: 'Rabbi Gold, Dr. Rosen. But: the rabbi, the doctor.' },
    { label: 'days and places', title: 'Days, months, places', text: 'On Sunday in Teves, we had snow in Baltimore.',
      steps: [['Days and months get capitals: <b>Sunday</b>, <b>Teves</b>.', [1, 3], 'hA'], ['Places too: <b>Baltimore</b>.', [9], 'hB']],
      end: 'Holidays too: Chanukah. But seasons are small: winter.' },
    { label: 'book titles', title: 'Titles of books', text: 'Dov read The Boy and the Sled.',
      steps: [['The book is <i>The Boy and the Sled</i>. Big words get capitals.', [2, 3, 6], 'hA'], ['Small words inside stay small: <b>and</b>, <b>the</b>.', [4, 5], 'hB']],
      end: 'A sentence and a full quote start with a capital too.' }
  ],
  we: [
    T('We saw rabbi gold on monday.', ['rabbi', 'gold', 'monday'], TAPC, 'A title, a name, a day: <b>Rabbi Gold</b>, <b>Monday</b>.', { hint: 'Look for a title, a name and a day.' }),
    P(RIGHTW, '', ['We go to Lakewood in winter.', 'We go to lakewood in winter.', 'We go to Lakewood in Winter.'], 0, 'A place gets a capital. A season is small.', { hint: 'Is winter a name?' }),
    P(NEED, S('Our grandparents visit on chanukah.'), ['chanukah', 'grandparents', 'visit'], 0, 'A holiday: <b>Chanukah</b>.', { hint: 'Which word is a name?' }),
    W('Who is right?', '<b>The snow came in ___.</b> Which is right?', ['Binyamin', 'winter. A season is small.'], ['Avrumi', 'Winter. It is a name.'], 0, 'Seasons are small: <b>winter</b>.', { c: ['Yehuda', 'WINTER. It is big news.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: names, titles, days', 'Level 2: places and quotes', 'Level 3: fix it, and book titles'],
  L1: [
    P(NEED, S('We thanked mr. Feldman for the sled.'), ['mr.', 'sled', 'thanked'], 0, 'A title before a name: <b>Mr. Feldman</b>.'),
    T('Last tuesday, rabbi gold came to our class.', ['tuesday', 'rabbi', 'gold'], TAPC, 'A day, a title, a name: <b>Tuesday</b>, <b>Rabbi Gold</b>.'),
    P(RIGHTW, '', ['the rabbi of our shul', 'the Rabbi of our shul', 'The Rabbi Of Our Shul'], 0, 'No name after it: <b>the rabbi</b>.'),
    P(NEED, S('Tu B\'Shvat comes in january this year.'), ['january', 'this', 'year'], 0, 'A month: <b>January</b>.'),
    F(TAPC, ['sunday', 'winter', 'chanukah', 'morning', 'shvat'], ['sunday', 'chanukah', 'shvat'], 'A day, a holiday, a month: <b>Sunday, Chanukah, Shvat</b>.'),
    B('Gavriel wrote to Zeidy on Sunday.', FIXC, 'A name and a day: <b>Zeidy</b>, <b>Sunday</b>.', ['zeidy', 'sunday'], { show: S('Gavriel wrote to zeidy on sunday.') }),
    P(NEED, S('The boys celebrated a siyum on thursday.'), ['thursday', 'celebrated', 'boys'], 0, 'A day: <b>Thursday</b>.')
  ],
  L2: [
    P(NEED, S('Our cousins live in yerushalayim.'), ['yerushalayim', 'cousins', 'live'], 0, 'A place: <b>Yerushalayim</b>.'),
    T('dov said, "we can sled after davening."', ['dov', 'we'], TAPC, 'The first word, and the quote\'s first word: <b>Dov</b>, <b>We</b>.'),
    P(RIGHTW, '', ['Ezra asked, "Is it snowing?"', 'Ezra asked, "is it snowing?"', 'ezra asked, "Is it snowing?"'], 0, 'Ezra is a name. The quote starts big: <b>Is</b>.'),
    P(NEED, S('We drove north to lakewood.'), ['lakewood', 'north', 'drove'], 0, 'A place: <b>Lakewood</b>. North stays small.'),
    T('in teves we visited baltimore.', ['in', 'teves', 'baltimore'], TAPC, 'The first word, a month, a place: <b>In</b>, <b>Teves</b>, <b>Baltimore</b>.'),
    B('Pharaoh lived in Egypt.', FIXC, 'A place: <b>Egypt</b>.', ['egypt'], { show: S('Pharaoh lived in egypt.') }),
    P(RIGHTW, '', ['We go to shul in the morning.', 'We go to Shul in the morning.', 'We go to shul in the Morning.'], 0, 'Shul and morning are not names: small.')
  ],
  L3: [
    B('Rabbi Gold lives in Baltimore.', FIXC, 'A name and a place: <b>Gold</b>, <b>Baltimore</b>.', ['gold', 'baltimore'], { show: S('Rabbi gold lives in baltimore.') }),
    B('We light the menorah on Chanukah.', FIXC, 'A holiday: <b>Chanukah</b>.', ['chanukah'], { show: S('We light the menorah on chanukah.') }),
    P(RIGHTW, '', ['<i>The Boy and the Sled</i>', '<i>The Boy And The Sled</i>', '<i>the boy and the sled</i>'], 0, 'Big words get capitals. <b>and</b> and <b>the</b> stay small.'),
    B('Ezra was born in Shvat.', FIXC, 'A month: <b>Shvat</b>.', ['shvat'], { show: S('Ezra was born in shvat.') }),
    B('The snow fell all winter.', FIXC, 'A season is small: <b>winter</b>.', ['Winter'], { show: S('The snow fell all Winter.') }),
    B('Last Sunday we read about Yosef.', FIXC, 'A day and a name: <b>Sunday</b>, <b>Yosef</b>.', ['sunday', 'yosef'], { show: S('Last sunday we read about yosef.') })
  ],
  big: { label: 'Fix Gavriel\'s letter', pic: '/pics/lang-gram-thank-you-letter.webp', alt: 'A boy at a desk rereads his thank-you letter beside a picture of Zeidy',
    lines: ['<b>Gavriel\'s letter has four wrong capitals:</b>', 'Thank you for the sled, zeidy. We sledded on sunday. rabbi Gold came too. We will visit you in lakewood.'],
    steps: [
      B('Thank you for the sled, Zeidy.', FIXC, 'Zeidy is his name here.', ['zeidy'], { from: 'Thank you for the sled, zeidy.', to: 'Thank you for the sled, Zeidy.' }),
      B('We sledded on Sunday.', FIXC, 'A day: <b>Sunday</b>.', ['sunday'], { from: 'We sledded on sunday.', to: 'We sledded on Sunday.' }),
      B('Rabbi Gold came too.', FIXC, 'The first word, and a title: <b>Rabbi</b>.', ['rabbi'], { from: 'rabbi Gold came too.', to: 'Rabbi Gold came too.' }),
      B('We will visit you in Lakewood.', FIXC, 'A place: <b>Lakewood</b>.', ['lakewood'], { from: 'We will visit you in lakewood.', to: 'We will visit you in Lakewood.' }),
      P('Which word stays small in a sentence?', '', ['winter', 'sunday', 'lakewood'], 0, 'A season is small: <b>winter</b>.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>We have no school in Winter.</b>',
    opts: ['Winter is a season. It stays small.', 'School needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Seasons are small: <b>We have no school in winter.</b>', pay: 'Winter!',
    fix: B('We have no school in winter.', 'Fix it. Build it.', 'A season is small: <b>winter</b>.', ['Winter']) },
  mixed: [
    P(FIT, S('Each of the boys ___ a sled.'), ['has', 'have', 'having'], 0, 'Each means one: <b>has</b>.'),
    P(K, S('Dov sledded, and Ezra skated.'), KO, 1, 'Two full sentences joined: <b>compound</b>.'),
    P(FIT, S('Neither Dov nor his brothers ___ home.'), ['are', 'is', 'be'], 0, 'Brothers are nearer: <b>are</b>.'),
    P(NEED, S('We met rabbi Stein at the bus stop.'), ['rabbi', 'bus', 'met'], 0, 'A title before a name: <b>Rabbi Stein</b>.')
  ],
  check: [
    P(NEED, S('We bake delicious cookies on fridays.'), ['fridays', 'delicious', 'cookies'], 0, 'A day: <b>Fridays</b>.'),
    T('on purim, we visited rabbi gold.', ['on', 'purim', 'rabbi', 'gold'], TAPC, 'The first word, a holiday, a title and name: <b>On</b>, <b>Purim</b>, <b>Rabbi Gold</b>.'),
    P(RIGHTW, '', ['We moved here from Chicago.', 'We moved here from chicago.', 'We Moved here from Chicago.'], 0, 'A place: <b>Chicago</b>. Moved stays small.'),
    B('Dov came to Baltimore in Teves.', FIXC, 'A place and a month: <b>Baltimore</b>, <b>Teves</b>.', ['baltimore', 'teves'], { show: S('Dov came to baltimore in teves.') }),
    W('Who is right?', '<b>We saw ___ at the bus stop.</b> Which fits?', ['Binyamin', 'the Rabbi. He is important.'], ['Yehuda', 'the rabbi. No name comes after.'], 1, 'No name after it: <b>the rabbi</b>.', { c: ['Avrumi', 'The Rabbi. It is a title.'] }),
    P(NEED, S('Shavuos comes in the spring, in sivan.'), ['sivan', 'spring', 'comes'], 0, 'A month: <b>Sivan</b>. Spring stays small.'),
    T('Abba asked, "where is my hat?"', ['where'], TAPC, 'A full quote starts big: <b>Where</b>.'),
    B('The bus to Lakewood left on Monday.', FIXC, 'A place and a day: <b>Lakewood</b>, <b>Monday</b>.', ['lakewood', 'monday'], { show: S('The bus to lakewood left on monday.') }),
    P(RIGHTW, '', ['<i>A Gift for Zeidy</i>', '<i>A Gift For Zeidy</i>', '<i>a gift for zeidy</i>'], 0, 'Big words get capitals. <b>for</b> stays small.'),
    F(TAPC, ['monday', 'summer', 'yerushalayim', 'evening', 'shavuos'], ['monday', 'yerushalayim', 'shavuos'], 'A day, a place, a holiday: <b>Monday, Yerushalayim, Shavuos</b>.'),
    B('Rabbi Stein visited our class.', FIXC, 'A title and a name: <b>Rabbi Stein</b>.', ['stein'], { show: S('Rabbi stein visited our class.') }),
    P(NEED, S('In winter, the boys traveled south to florida.'), ['florida', 'traveled', 'south'], 0, 'A place: <b>Florida</b>. South and winter stay small.')
  ],
  done: { say: 'I can use capital letters the right way!', pic: '/pics/lang-gram-thank-you-letter.webp', alt: 'A boy at a desk rereads his thank-you letter beside a picture of Zeidy',
    made: 'Gavriel\'s letter, fixed', home: 'Write a day and a place you went. Use capitals.' }
});
