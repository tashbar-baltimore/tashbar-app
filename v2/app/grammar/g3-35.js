/* v2/app/grammar/g3-35.js: Grammar Level 3, Lesson 35: Abbreviations and name titles (MECH.L03.09).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 42). Our own sentences.
   The rules taught (one point a screen): (1) some titles before a name are written short (Rabbi is written out), with a capital and a period: Mr. Katz, Dr. Fine;
   (2) street words have short forms with a capital and a period: St., Ave., Rd.; (3) many days and months have short forms too: Mon.,
   Fri., Jan., Oct. ("many": May, June and July are left out: some calendars write Jun. and Jul.).
   Break-tested: Dr. is Doctor and also Drive (MISTAKES 82): Dr. only right before a name, never in a sort or a "what does it stand for"
   pick without the name; St. is also Saint: St. only after a street name (Elm St.); Sept./Sep., Tues./Tue., Thurs./Thu. are written two
   ways: left out; May, June, July: never asked; Mo, Fr, Av, Str are real short forms in some places: never a decoy; Rabbi is always written out; Mrs. and Ms.: left out (our people are men and
   boys); state codes (MD) have no period: left out; "Mr Katz" with no period is British, not ours: every choice is our (American) way,
   and the why says a period; no sentence ends with a short form (one period would do two jobs): every short form sits mid-sentence.
   Two-right test: each "stand for" pick names the short form next to its name or street; each "written right" pick changes one thing
   only (the capital, the period, or the letters); sort cards carry their name or street (Mr. Katz, Elm St.), so each has one bin.
   Teach lines (split by the stage, MISTAKES 74) hold only long words; the short form is in `vs`. No word-tile builds: the stage splits the period off a short form, and a lone period tile could close the sentence early.
   Builds on: Level 3, Lesson 17 (proper nouns with capitals). Engine: gr-unit.js. Story: The Snack Stand (g1-snack pages). Seat 3L2. */
var T = GR.tap, P = GR.pick, W = GR.who;
/* REV-GR3B 2026-12-22: GR.sort shows a card small unless it starts with a name, and "Mr." or "Dr." (with the period) is not one, so it showed "mr. Katz"
   in the lesson that teaches the capital. Every card here is a short form written right: keep it as written. */
var So = function (say, bins, cards, why, o) { var it = GR.sort(say, bins, cards, why, o); it.cards = cards.map(function (c) { return c.slice(); }); it.short = cards.map(function (c) { return c[0]; }).join(' / '); return it; };
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WR = 'Which one is written right?', SF = 'What is the short form?', TS = 'Tap the 2 short forms.';
var BINS = ['A title before a name', 'A street', 'A day or a month'];
GRU({
  id: 'gr-g3-35', shufPicks: true, code: 'MECH.L03.09', game: { game: 'case', skill: 'MECH.L03.09' },
  alt: {},
  skill: 'I can write short forms of words.',
  builds: 'Level 3, Lesson 17: proper nouns with capitals',
  photos: [['/pics/g1-snack-p1.webp', 'Two boys carry a heavy wooden stand with a rolled-up striped awning through a sunny stone courtyard'], ['/pics/g1-snack-p2.webp', 'One boy holds up a big plum and the other holds a warm bun at their snack stand'], ['/pics/g1-snack-p5.webp', 'Three boys look up at the snack stand where Abba, Zeidy, Pita and Hop smile over baskets of plums and challah']],
  hook: { label: 'The snack stand', title: 'A short way to write it',
    pic: '/pics/g1-snack-cover.webp', alt: 'Two smiling boys stand behind a striped snack stand with a bowl of plums',
    pair: [{ text: 'Open <b>Monday</b> on Elm <b>Street</b> at noon.' }, { text: 'Open <b>Mon.</b> on Elm <b>St.</b> at noon.' }], point: 'A short form saves room on the sign. It starts with a capital and ends with a period.',
    lines: ['<b>Open Mon. on Elm St. at noon.</b>', 'What do Mon. and St. mean?', 'Today: short forms of words.'] },
  hookb: P(SF, '<p class="spsent">Open on <b>Monday</b>.</p>', ['mon.', 'Mon.', 'Mon'], 1, 'A capital and a period: <b>Mon.</b>', { pay: 'Mon.!' }),
  warm: [
    P('Which one needs a capital?', '', ['the boys', 'a snack', 'elm street'], 2, 'A street\'s name is a proper noun: <b>Elm Street</b>.'),
    P('Which one needs a capital?', '', ['monday', 'a plum', 'the stand'], 0, 'A day of the week is a proper noun: <b>Monday</b>.')
  ],
  teach: [
    { label: 'a title', title: 'A <em>title</em> before a name.', vs: '<b>Mr.</b> Katz', text: 'Mister Katz buys a plum.',
      steps: [['Mister is a title. It comes before his name.', [0], 'hA'], ['Write it short: Mr. with a capital and a period.', [0], 'hB']],
      end: 'Some titles before a name are short: Mr. Katz, Dr. Fine. They have a capital and a period.' },
    { label: 'a street', title: 'A <em>street</em> word.', vs: 'Elm <b>St.</b>', text: 'The stand is on Elm Street today.',
      steps: [['Street comes after the street name.', [5], 'hA'], ['Write it short: St. Avenue is Ave. Road is Rd.', [5], 'hB']],
      end: 'Street words have short forms: St., Ave., Rd. Each has a capital and a period.' },
    { label: 'days and months', title: 'Days and <em>months</em>.', vs: '<b>Fri.</b>, <b>Jan.</b> 5', text: 'Come on Friday, January 5.',
      steps: [['Friday is Fri.', [2], 'hA'], ['January is Jan.', [4], 'hB']],
      end: 'Many days and months have short forms too: Mon., Fri., Jan., Oct.' }
  ],
  we: [
    P('What does Ave. stand for?', '<p class="spsent">The stand is on <b>Park Ave.</b> now.</p>', ['Avenue', 'Away', 'Avery'], 0, '<b>Ave.</b> is short for Avenue.', { hint: 'It comes after a street name.' }),
    W('How should it be written? Who\'s right?', sh('Mister Katz'), ['Avi', 'mr. Katz. A title is small.'], ['Naftali', 'Mr Katz. No period is needed.'], 2, 'A capital and a period: <b>Mr. Katz</b>.', { c: ['Chaim', 'Mr. Katz. A capital, then a period.'], hint: 'How does a short form start and end?', pay: 'Chaim is right!' }),
    So('What kind of short form is it?', BINS, [['Mr. Katz', 0], ['Elm St.', 1], ['Mon.', 2], ['Dr. Fine', 0], ['Park Ave.', 1], ['Jan.', 2]], 'Titles: Mr. Katz, Dr. Fine. Streets: Elm St., Park Ave. Days and months: Mon., Jan.', { hint: 'Is it before a name, after a street name, or a day?' }),
    T('Mr. Katz came on Wed. with a bag.', ['Mr', 'Wed'], TS, '<b>Mr.</b> is Mister. <b>Wed.</b> is Wednesday.', { hint: 'Look for a period inside the sentence.' })
  ],
  levels: ['Level 1: what does it stand for?', 'Level 2: write it right', 'Level 3: fix the sign'],
  L1: [
    P('What does Dr. stand for?', '<p class="spsent"><b>Dr. Fine</b> buys a bun.</p>', ['Drive', 'Doctor', 'Dear'], 1, 'Before a name, <b>Dr.</b> is Doctor.'),
    P('What does Rd. stand for?', '<p class="spsent">We live on <b>Mill Rd.</b> in Baltimore.</p>', ['Red', 'Road', 'Ride'], 1, '<b>Rd.</b> is short for Road.'),
    T('Dr. Fine came on Mon. for a plum.', ['Dr', 'Mon'], TS, '<b>Dr.</b> is Doctor. <b>Mon.</b> is Monday.'),
    P('What does Oct. stand for?', '<p class="spsent">The stand opens <b>Oct.</b> 3.</p>', ['October', 'Octopus', 'Out'], 0, '<b>Oct.</b> is short for October.'),
    P(SF, '<p class="spsent">a <b>Friday</b> sale</p>', ['Fri.', 'Fi.', 'fri.'], 0, 'A capital and a period: <b>Fri.</b>'),
    P('What does St. stand for?', '<p class="spsent">Come to <b>Elm St.</b> at noon.</p>', ['Stop', 'Street', 'Stand'], 1, 'After a street name, <b>St.</b> is Street.'),
    T('We met Dr. Fine on Oak Rd. at noon.', ['Dr', 'Rd'], TS, '<b>Dr.</b> is Doctor. <b>Rd.</b> is Road.', { hint: 'Look for a period inside the sentence.' }),
    So('What kind of short form is it?', BINS, [['Mr. Gold', 0], ['Oak Rd.', 1], ['Oct.', 2], ['Dr. Katz', 0]], 'Titles: Mr. Gold, Dr. Katz. Street: Oak Rd. Month: Oct.', { hint: 'Is it before a name, after a street name, or a day or month?' })
  ],
  L2: [
    P(WR, '', ['Dr Fine', 'dr. Fine', 'Dr. Fine'], 2, 'A capital and a period: <b>Dr. Fine</b>.'),
    P(SF, '<p class="spsent">Park <b>Avenue</b></p>', ['Ave.', 'ave.', 'ave'], 0, 'A capital and a period: <b>Ave.</b>'),
    W('Which one is right? Who\'s right?', '', ['Dovid', 'We go to Mill Rd. on Wed. at noon. Two periods.'], ['Avi', 'We go to Mill Rd. on wed. at noon. A day is small.'], 0, 'Each short form has a capital and a period: <b>Mill Rd.</b> and <b>Wed.</b>', { c: ['Naftali', 'We go to Mill Rd on Wed at noon. No periods inside.'] }),
    P(WR, '', ['Mr. Katz paid on Sun. for plums.', 'Mr. Katz paid on sun. for plums.', 'mr. Katz paid on Sun. for plums.'], 0, 'Capitals and periods: <b>Mr. Katz</b> and <b>Sun.</b>'),
    So('What kind of short form is it?', BINS, [['Mill Rd.', 1], ['Fri.', 2], ['Mr. Gold', 0], ['Dec.', 2]], 'Title: Mr. Gold. Street: Mill Rd. Days and months: Fri., Dec.'),
    P(SF, '<p class="spsent">the month of <b>January</b></p>', ['jan.', 'Jan.', 'Ja.'], 1, 'A capital and a period: <b>Jan.</b>'),
    T('Come to Elm St. on Fri. for buns.', ['St', 'Fri'], TS, '<b>St.</b> is Street. <b>Fri.</b> is Friday.'),
    So('What kind of short form is it?', BINS, [['Park Ave.', 1], ['Mon.', 2], ['Dr. Gold', 0], ['Elm St.', 1]], 'Title: Dr. Gold. Streets: Park Ave., Elm St. Day: Mon.', { hint: 'Is it before a name, after a street name, or a day or month?' })
  ],
  L3: [
    P('Fix it. Which one is right?', fixit('Ask mr Katz for a plum.'), ['Ask Mr. Katz for a plum.', 'Ask Mr Katz for a plum.', 'Ask mr. Katz for a plum.'], 0, 'A capital and a period: <b>Mr. Katz</b>.'),
    P('Fix it. Which one is right?', fixit('We are on Elm st today.'), ['We are on Elm St today.', 'We are on Elm st. today.', 'We are on Elm St. today.'], 2, 'A capital and a period: <b>Elm St.</b>'),
    T('Mr. Katz and Dr. Fine came on Fri. to the stand.', ['Mr', 'Dr', 'Fri'], 'Tap the 3 short forms.', '<b>Mr.</b>, <b>Dr.</b> and <b>Fri.</b>'),
    P('Fix it. Which one is right?', fixit('Open mon to fri at noon.'), ['Open Mon. to Fri. at noon.', 'Open Mon to Fri at noon.', 'Open mon. to fri. at noon.'], 0, 'Capitals and periods: <b>Mon.</b> and <b>Fri.</b>'),
    W('Which one is right? Who\'s right?', '', ['Naftali', 'Dr. Fine lives on Park Ave. now. Each has a period.'], ['Chaim', 'Dr Fine lives on Park Ave. now. Only one period.'], 0, 'Each short form gets its own period: <b>Dr. Fine</b>, <b>Park Ave.</b>', { c: ['Dovid', 'dr. Fine lives on Park Ave. now. Dr. is small.'] }),
    P('Fix it. Which one is right?', fixit('Come on Dec 5 at noon.'), ['Come on dec. 5 at noon.', 'Come on Dec. 5 at noon.', 'Come on De. 5 at noon.'], 1, 'A capital and a period: <b>Dec.</b>'),
    T('Dr Fine came on Jan. 5 to Elm St for a bun.', ['Dr', 'St'], 'Tap the 2 short forms with no period.', '<b>Dr.</b> and <b>St.</b> need periods: <b>Dr. Fine</b>, <b>Elm St.</b>', { hint: 'A short form ends with a period.' }),
    T('Mr Gold paid on Mon for two plums.', ['Mr', 'Mon'], 'Tap the 2 short forms with no period.', '<b>Mr.</b> and <b>Mon.</b> need periods: <b>Mr. Gold paid on Mon. for two plums.</b>', { hint: 'A short form ends with a period.' })
  ],
  big: { label: 'Fix the snack stand sign', pic: '/pics/g1-snack-p8.webp', alt: 'A crowd of happy boys eat plums and buns at the snack stand while Abba, Zeidy and Pita laugh',
    lines: ['<b>Eli made a sign for the stand.</b>', 'The short forms are wrong. Fix each line.'],
    steps: [
      T('Open Mon to Fri on Elm St. by the shul.', ['Mon', 'Fri'], 'Tap the 2 short forms with no period.', '<b>Mon.</b> and <b>Fri.</b> need periods.', { pay: 'Found them!' }),
      P(WR, sh('Open Mon to Fri on Elm St. by the shul.'), ['Open Mon. to Fri. on Elm St. by the shul.', 'Open mon. to fri. on Elm St. by the shul.', 'Open Mon to Fri on Elm St by the shul.'], 0, '<b>Open Mon. to Fri. on Elm St. by the shul.</b>', { to: 'Open Mon. to Fri. on Elm St. by the shul.' }),
      P(WR, sh('Ask mr. Katz for plums.'), ['Ask Mr Katz for plums.', 'Ask Mr. Katz for plums.', 'Ask mister. Katz for plums.'], 1, '<b>Ask Mr. Katz for plums.</b>', { to: 'Ask Mr. Katz for plums.' }),
      P(WR, sh('Dr Fine likes the buns.'), ['dr. Fine likes the buns.', 'Dr Fine likes the buns.', 'Dr. Fine likes the buns.'], 2, '<b>Dr. Fine likes the buns.</b>', { to: 'Dr. Fine likes the buns.' }),
      P(WR, sh('The last day is oct 30.'), ['The last day is Oct. 30.', 'The last day is oct. 30.', 'The last day is Octo 30.'], 0, '<b>The last day is Oct. 30.</b>', { to: 'The last day is Oct. 30.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this line. What went wrong?', wrote: 'We are on Park <b>ave</b> today.',
    opts: ['Ave. needs a capital and a period.', 'Park should be small.', 'Today needs a capital.'], right: 0,
    why: 'A short form starts with a capital and ends with a period: <b>Park Ave.</b>', pay: 'Right!',
    fix: P('Fix it. Which one is right?', fixit('We are on Park ave today.'), ['We are on Park Ave today.', 'We are on Park Ave. today.', 'We are on park Ave. today.'], 1, 'A capital and a period: <b>Park Ave.</b>', { to: 'We are on Park Ave. today.' }) },
  mixed: [
    P('Which past verb is spelled right?', sh('Yesterday the boys ___ the stand.'), ['carryed', 'carried', 'carryd'], 1, 'r before y: <b>carried</b>.'),
    P('Which verb matches? (every day)', sh('The boys ___ plums.'), ['sells', 'sell', 'selling'], 1, 'More than one boy: <b>sell</b>.'),
    P('Which time is written right?', '<p class="spsent">It is <b>four thirty</b>.</p>', ['430', '4;30', '4:30'], 2, 'The hour, a colon, the minutes: <b>4:30</b>.'),
    P('Which one is written right?', '', ['Zeidy said, “What a stand!”', 'Zeidy said “What a stand!”', 'Zeidy said, “what a stand!”'], 0, 'A comma, a capital, the ! inside: <b>Zeidy said, “What a stand!”</b>')
  ],
  check: [
    P('What does Rd. stand for?', '<p class="spsent">The shul is on <b>Oak Rd.</b> in Baltimore.</p>', ['Road', 'Rod', 'Red'], 0, '<b>Rd.</b> is short for Road.'),
    P(SF, '<p class="spsent">see you <b>Monday</b></p>', ['Mnd.', 'mon.', 'Mon.'], 2, 'A capital and a period: <b>Mon.</b>'),
    P(WR, '', ['mr. Gold', 'Mr. Gold', 'Mr Gold'], 1, 'A capital and a period: <b>Mr. Gold</b>.'),
    T('Dr. Fine paid on Sun. for two buns.', ['Dr', 'Sun'], TS, '<b>Dr.</b> is Doctor. <b>Sun.</b> is Sunday.'),
    So('What kind of short form is it?', BINS, [['Oak Rd.', 1], ['Mr. Fine', 0], ['Oct.', 2]], 'Title: Mr. Fine. Street: Oak Rd. Month: Oct.'),
    W('What does Dr. stand for? Who\'s right?', sh('Dr. Katz has a sore arm.'), ['Avi', 'Drive. Dr. is a street word.'], ['Naftali', 'Dear. Dr. starts a letter.'], 2, 'Before a name, <b>Dr.</b> is Doctor.', { c: ['Dovid', 'Doctor. It comes before his name.'] }),
    P('What does Dec. stand for?', '<p class="spsent">The stand closes <b>Dec.</b> 20.</p>', ['December', 'Deck', 'Decide'], 0, '<b>Dec.</b> is short for December.'),
    P('Fix it. Which one is right?', fixit('Come to Oak rd on Fri. at noon.'), ['Come to Oak Rd on Fri. at noon.', 'Come to Oak Rd. on Fri. at noon.', 'Come to oak Rd. on Fri. at noon.'], 1, 'A capital and a period: <b>Oak Rd.</b>'),
    P(SF, '<p class="spsent">Elm <b>Street</b></p>', ['Stt.', 'st.', 'St.'], 2, 'A capital and a period: <b>St.</b>'),
    P('What does Wed. stand for?', '<p class="spsent">Come on <b>Wed.</b> at noon.</p>', ['Wedding', 'Wednesday', 'Weed'], 1, '<b>Wed.</b> is short for Wednesday.'),
    P(WR, '', ['Ask Dr. Katz on Wed. at noon.', 'Ask Dr Katz on Wed. at noon.', 'Ask dr. Katz on wed. at noon.'], 0, 'Capitals and periods: <b>Dr. Katz</b> and <b>Wed.</b>'),
    P('Fix it. Which one is right?', fixit('mr Fine sells buns.'), ['Mr Fine sells buns.', 'Mr. Fine sells buns.', 'mr. Fine sells buns.'], 1, 'A capital and a period: <b>Mr. Fine</b>.'),
    T('Mr. Gold lives on Park Ave. by the shul.', ['Mr', 'Ave'], TS, '<b>Mr.</b> is Mister. <b>Ave.</b> is Avenue.'),
    T('Come on Fri to Mill Rd at noon.', ['Fri', 'Rd'], 'Tap the 2 short forms with no period.', '<b>Fri.</b> and <b>Rd.</b> need periods: <b>Come on Fri. to Mill Rd. at noon.</b>')
  ],
  done: { say: 'I can write short forms of words!', pic: '/pics/g1-snack-p8.webp', alt: 'A crowd of happy boys eat plums and buns at the snack stand while Abba, Zeidy and Pita laugh',
    made: 'The snack stand sign', home: 'Find a short form on a sign or a letter at home.' }
});
