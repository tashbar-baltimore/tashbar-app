/* v2/app/grammar/g3-24.js: Grammar Level 3, Lesson 24: Commas.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 29, Commas). Our own sentences.
   The rules taught: Level 2 taught commas in a list and in a date (reviewed here). New: a comma goes between a city and its state
   (Cleveland, Ohio). In a friendly letter, a comma goes after the greeting (Dear Shimon,) and after the closing (Your friend,).
   Break-tested (two-right test): a city and state always end the sentence or stand alone, so no second comma after the state is ever
   needed (Cleveland, Ohio, is ...). Only friendly letters (a business letter may use a colon). The comma before "and" in a list is
   kept and also accepted without (alt), and no pick or tap turns on that one comma (Level 2 rule). Letter parts are never sorted
   (a sort card loses its capital). A comma or period is its own tile; the decoy is an extra comma tile (MISTAKES 34).
   Builds on: Level 2, Lesson 13 (commas in a list and in a date). Engine: gr-unit.js. Story: the Shabbos Street Club, a letter for Shimon (g3-clock pages). Seat 3L2. */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WH = 'Where does the comma go?', PART = 'Which part of the letter is it?', LP = ['the greeting', 'the closing', 'the date'], OK = 'Tap every one written right.';
GRU({
  id: 'gr-g3-24', code: 'MECH.L03.06', game: { game: 'case', skill: 'MECH.L03.06' },
  alt2: {"We need stamps, paper, and pens.": ["We need stamps, pens, and paper.", "We need paper, stamps, and pens.", "We need paper, pens, and stamps.", "We need pens, stamps, and paper.", "We need pens, paper, and stamps."]},   /* CHECK2 2026-12-23: other orders that are also right (tworight.js B2/B3) */
  alt: {
    'We need stamps, paper, and pens.': ['We need stamps, paper and pens.']
  },
  skill: 'I can put commas in places and in letters.',
  builds: 'Level 2, Lesson 13: commas in a list and in a date',
  photos: [['/pics/g3-clock-c8.webp', 'On a snowy street Shimon happily takes a letter from the mailman while four boys run up behind him'], ['/pics/g3-clock-c4.webp', 'Five boys in coats sit on a park bench across from the shul clock tower while a big moving truck pulls up'], ['/pics/g3-clock-c7.webp', 'Shimon in pajamas writes in his notebook in bed by a brass lamp on a moonlit night']],
  hook: { label: 'A letter', title: 'A letter for <em>Shimon</em>.',
    pic: '/pics/g3-clock-c8.webp', alt: 'On a snowy street Shimon happily takes a letter from the mailman while four boys run up behind him',
    pair: [{ text: 'Dear Shimon<b>,</b>' }, { text: 'Your friend<b>,</b> Yossi' }], point: 'A comma comes after the greeting and after the closing.',
    lines: ['<b>A letter came from Yossi!</b>', 'He moved to Cleveland, Ohio.', 'Today: commas in letters and in places.'] },
  hookb: P(WH, 'Cleveland Ohio', ['Cleveland Ohio,', 'Cleveland, Ohio', ',Cleveland Ohio'], 1, 'Between the city and the state: <b>Cleveland, Ohio</b>.', { pay: 'Cleveland, Ohio!' }),
  warm: [
    P('Which list is written right?', '', ['pens, glue, and tape', 'pens glue, and tape', 'pens, glue and, tape'], 0, 'A comma after each thing but the last: <b>pens, glue, and tape</b>.'),
    P(WH, 'March 3 2026', ['March, 3 2026', 'March 3, 2026', 'March 3 2026,'], 1, 'Between the day and the year: <b>March 3, 2026</b>.')
  ],
  teach: [
    { label: 'a place', title: 'A comma between the <em>city</em> and the <em>state</em>.', text: 'Yossi moved to Cleveland, Ohio.',
      steps: [['The city: <b>Cleveland</b>.', [3], 'hA'], ['The state: <b>Ohio</b>.', [5], 'hB'], ['A comma goes between them.', [4], 'hD']],
      end: 'City, comma, state: Baltimore, Maryland.' },
    { label: 'the greeting', title: 'A letter says <em>hello</em>.', text: 'Dear Shimon,',
      steps: [['<b>Dear Shimon</b> is the greeting. It says hello.', [0, 1], 'hA'], ['A comma comes after it.', [2], 'hD']],
      end: 'Dear Zeidy, Dear Abba, Dear Chaim,' },
    { label: 'the closing', title: 'A letter says <em>goodbye</em>.', text: 'Your friend, Yossi',
      steps: [['<b>Your friend</b> is the closing. It says goodbye.', [0, 1], 'hA'], ['A comma comes after it.', [2], 'hD'], ['Then he signs his name.', [3], 'hB']],
      end: 'Greeting, comma. Closing, comma.' }
  ],
  we: [
    P(WH, 'Dear Zeidy', ['Dear, Zeidy', 'Dear Zeidy,', ',Dear Zeidy'], 1, 'After the greeting: <b>Dear Zeidy,</b>', { hint: 'The comma comes after the whole greeting.' }),
    W('Where does the comma go? Who\'s right?', 'Chicago Illinois', ['Naftali', 'After Chicago.'], ['Dovid', 'No comma. It is one place.'], 0, 'City, comma, state: <b>Chicago, Illinois</b>.', { c: ['Avi', 'After Illinois.'], hint: 'Find the city and the state.', pay: 'Naftali is right!' }),
    F(OK, ['Dear Avi,', 'Dear, Avi', 'Your friend,', 'Your, friend'], ['Dear Avi,', 'Your friend,'], 'The comma comes at the end: <b>Dear Avi,</b> and <b>Your friend,</b>', { hint: 'The comma comes after the whole greeting.' }),
    B('Zeidy lives in Miami, Florida.', 'Build it with a comma.', 'City, comma, state: <b>Miami, Florida</b>.', [','], { show: S('Zeidy lives in Miami Florida.'), hint: 'Put the comma after the city.' })
  ],
  levels: ['Level 1: places and letter parts', 'Level 2: which is right?', 'Level 3: write it with commas'],
  L1: [   /* GR-FIX 2026-12-22 (S1): he puts the comma in (builds the line) or taps the parts of the letter, instead of picking a label */
    B('Dallas, Texas', 'Put the comma in. Build it.', 'Between the city and the state: <b>Dallas, Texas</b>.', [], { low: false, show: '<p class="spsent">Dallas Texas</p>' }),
    B('Dear Naftali,', 'Put the comma in. Build it.', 'After the greeting: <b>Dear Naftali,</b>', [], { low: false, show: '<p class="spsent">Dear Naftali</p>' }),
    F('Tap every closing.', ['Your friend,', 'Dear Chaim,', 'June 9, 2026', 'Love,', 'Dear Abba,'], ['Your friend,', 'Love,'], 'They say goodbye: <b>Your friend,</b> and <b>Love,</b> are closings. <b>Dear Chaim,</b> says hello (the greeting). <b>June 9, 2026</b> is the date.'),
    F('Tap every greeting.', ['Dear Chaim,', 'Your friend,', 'Dear Zeidy,', 'May 3, 2026', 'Love,'], ['Dear Chaim,', 'Dear Zeidy,'], 'They say hello: <b>Dear Chaim,</b> and <b>Dear Zeidy,</b> are greetings.'),
    P(PART, sh('June 9, 2026'), LP, 2, 'A month, a day and a year: <b>the date</b>.'),
    B('Miami, Florida', 'Put the comma in. Build it.', 'Between the city and the state: <b>Miami, Florida</b>.', [], { low: false, show: '<p class="spsent">Miami Florida</p>' })
  ],
  L2: [
    P('Which closing is written right?', '', ['Your friend,', 'Your, friend', ',Your friend'], 0, 'The comma comes after the closing: <b>Your friend,</b>'),
    P('Which place is written right?', '', ['Denver Colorado,', 'Denver, Colorado', ',Denver Colorado'], 1, 'Between the city and the state: <b>Denver, Colorado</b>.'),
    W('Where does the comma go? Who\'s right?', 'Dear Avi', ['Naftali', 'After Dear.'], ['Chaim', 'After Avi.'], 1, 'After the whole greeting: <b>Dear Avi,</b>', { c: ['Eli', 'No comma. It is just two words.'] }),
    F(OK, ['Love,', 'Dear Abba,', 'Dear, Zeidy', 'Denver, Colorado', 'Austin Texas'], ['Love,', 'Dear Abba,', 'Denver, Colorado'], '<b>Love,</b> and <b>Dear Abba,</b> have the comma at the end. <b>Denver, Colorado</b> has it between.'),
    P('Which list is written right?', '', ['stamps pens, and paper', 'stamps, pens, and paper', 'stamps, pens and, paper'], 1, 'A comma after each thing but the last: <b>stamps, pens, and paper</b>.'),
    P(WH, 'May 4 2026', ['May, 4 2026', 'May 4 2026,', 'May 4, 2026'], 2, 'Between the day and the year: <b>May 4, 2026</b>.')
  ],
  L3: [
    B('Chaim visited Denver, Colorado.', 'Build it with a comma.', 'City, comma, state: <b>Denver, Colorado</b>.', [','], { show: S('Chaim visited Denver Colorado.') }),
    B('Dear Yossi,', 'Build the greeting.', 'After the greeting: <b>Dear Yossi,</b>', [','], { show: S('Dear Yossi') }),
    B('Shimon wrote on June 9, 2026.', 'Build the date with a comma.', 'Between the day and the year: <b>June 9, 2026</b>.', [','], { show: S('on June 9 2026') }),
    B('Your friend, Shimon', 'Build the closing.', 'After the closing: <b>Your friend, Shimon</b>', [','], { show: S('Your friend Shimon') }),
    B('We need stamps, paper, and pens.', 'Build it with commas.', 'A comma after each thing but the last: <b>stamps, paper, and pens</b>.', [','], { show: S('We need stamps paper and pens.') }),
    B('Yossi lives in Cleveland, Ohio.', 'Build it with a comma.', 'City, comma, state: <b>Cleveland, Ohio</b>.', [','], { show: S('Yossi lives in Cleveland Ohio.') })
  ],
  big: { label: 'Shimon writes back', pic: '/pics/g3-clock-c7.webp', alt: 'Shimon in pajamas writes in his notebook in bed by a brass lamp on a moonlit night',
    lines: ['<b>Shimon wrote back to Yossi.</b>', 'He left out four commas. Put them in.'],
    steps: [
      T('Dear Yossi We will visit on May 4 2027. We will drive to Cleveland Ohio. Your friend Shimon', ['Yossi', '4', 'Cleveland', 'friend'], 'Tap each word before a missing comma.', 'After <b>Yossi</b>, <b>4</b>, <b>Cleveland</b> and <b>friend</b>.', { pay: 'All four!' }),
      B('Dear Yossi,', 'Fix the greeting.', 'After the greeting: <b>Dear Yossi,</b>', [','], { from: 'Dear Yossi', to: 'Dear Yossi,' }),
      B('We will visit on May 4, 2027.', 'Fix the date.', 'Between the day and the year: <b>May 4, 2027</b>.', [','], { from: 'We will visit on May 4 2027.', to: 'We will visit on May 4, 2027.' }),
      B('We will drive to Cleveland, Ohio.', 'Fix the place.', 'City, comma, state: <b>Cleveland, Ohio</b>.', [','], { from: 'We will drive to Cleveland Ohio.', to: 'We will drive to Cleveland, Ohio.' }),
      B('Your friend, Shimon', 'Fix the closing.', 'After the closing: <b>Your friend, Shimon</b>', [','], { from: 'Your friend Shimon', to: 'Your friend, Shimon' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote a letter to Zeidy. What went wrong?', wrote: 'Dear<b>,</b> Zeidy',
    opts: ['The comma goes after Zeidy: Dear Zeidy,', 'It needs a period after Zeidy.', 'Dear needs no capital.'], right: 0,
    why: 'The comma comes after the whole greeting: <b>Dear Zeidy,</b>', pay: 'Dear Zeidy,',
    fix: B('Dear Zeidy,', 'Fix it. Build it.', 'After the greeting: <b>Dear Zeidy,</b>', [','], { show: fixit('Dear, Zeidy') }) },
  mixed: [
    P('Which word fits?', sh('My glasses ___ on the shelf.'), ['is', 'are', 'was'], 1, 'Glasses is always plural: <b>are</b>.'),
    P('Which is the plural of knife?', '', ['knifes', 'knives', 'knifs'], 1, 'Knife ends in fe: <b>knives</b>.'),
    P('Which is the plural of sheep?', '', ['sheep', 'sheeps', 'sheepes'], 0, 'Sheep stays the same: <b>sheep</b>.'),
    P('Which end mark fits?', '<p class="spsent">Shimon shouts:<br><b>A letter came___</b></p>', ['.', '?', '!'], 2, 'He shouts. An exclamation mark.')
  ],
  check: [
    P(WH, 'Austin Texas', ['Austin, Texas', 'Austin Texas,', ',Austin Texas'], 0, 'Between the city and the state: <b>Austin, Texas</b>.'),
    P(PART, sh('Love,'), LP, 1, 'It says goodbye. It is <b>the closing</b>.'),
    B('Dear Naftali,', 'Build the greeting.', 'After the greeting: <b>Dear Naftali,</b>', [','], { show: S('Dear Naftali') }),
    W('Where does the comma go? Who\'s right?', 'Your friend Avi', ['Dovid', 'After friend.'], ['Shmuli', 'After Your.'], 0, 'After the closing: <b>Your friend, Avi</b>', { c: ['Chaim', 'No comma at all.'] }),
    F(OK, ['Dear Chaim,', 'Love, Avi', 'Dear, Abba', 'Austin Texas'], ['Dear Chaim,', 'Love, Avi'], '<b>Dear Chaim,</b> and <b>Love, Avi</b>. Austin needs a comma: <b>Austin, Texas</b>.'),
    P(WH, 'June 9 2026', ['June, 9 2026', 'June 9, 2026', 'June 9 2026,'], 1, 'Between the day and the year: <b>June 9, 2026</b>.'),
    B('Abba flew to Denver, Colorado.', 'Build it with a comma.', 'City, comma, state: <b>Denver, Colorado</b>.', [','], { show: S('Abba flew to Denver Colorado.') }),
    P('Which list is written right?', '', ['tape glue, and paper', 'tape, glue, and paper', 'tape, glue and, paper'], 1, 'A comma after each thing but the last: <b>tape, glue, and paper</b>.'),
    P(PART, sh('Dear Shimon,'), LP, 0, 'It says hello. It is <b>the greeting</b>.'),
    P('Which place is written right?', '', ['Tampa Florida,', ',Tampa Florida', 'Tampa, Florida'], 2, 'Between the city and the state: <b>Tampa, Florida</b>.'),
    B('Your friend, Dovid', 'Build the closing.', 'After the closing: <b>Your friend, Dovid</b>', [','], { show: S('Your friend Dovid') }),
    P('Which is written right?', '', ['We sent pens and stamps.', 'We sent pens, and stamps.', 'We sent, pens and stamps.'], 0, 'Only two things: <b>no comma</b>.')
  ],
  done: { say: 'I can put commas in places and letters!', pic: '/pics/g3-clock-cover.webp', alt: 'Five boys of the Shabbos Street Club look up at a red-brick shul clock tower',
    made: 'Shimon\'s letter', home: 'Write a short letter to someone you love. Put a comma after the greeting and the closing.' }
});
