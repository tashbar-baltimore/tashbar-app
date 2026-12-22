/* v2/app/grammar/g5-40.js: Grammar Level 5, Lesson 40: Abbreviations (MECH.L05.07). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 50. Our own sentences (her rule).
   Story: Book B1, the silver esrog box (Rabbi Feldman, Mr. Gomez the custodian, the Rav): the boys keep case notes.
   The rules taught (one point a screen):
   - A title before a name is short, with a capital and a period: Mr. Gomez, Dr. Klein. Rabbi is always written out.
   - An initial is the first letter of a name, a capital and a period: Rabbi Y. Feldman, Mr. R. Gomez.
   - Time: a.m. is before noon, p.m. is after noon: small letters and two periods (10 a.m., 3 p.m.).
   - Review from Level 3: days, months and street words (Mon., Aug., Glen Ave., Oak Rd.).
   Break cases kept out (from g3-35 and new): Dr. only before a name (it is also Drive); St. only after a street name; Sept., Tues.,
   Thurs. (written two ways); May, June, July; Mrs. and Ms.; state codes; units (Level 6); AM, A.M. and am are real styles in some
   places, so never a decoy: the wrong times are a.m with one period, am. or a capital in the middle (A.m.); R. for Rabbi never offered
   (it could read as a first initial); no sentence ends with a short form (one period would do two jobs); no word-tile builds (the stage
   splits the period off a short form); no p.m. or a.m. in a tap sentence (the p and m would be tappable).
   Two-right test: each "written right" pick changes one thing per wrong line; each "stand for" pick has the short form next to its name,
   street or number; the a.m./p.m. sort cards each name a time of day a boy knows (Shacharis, supper). tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Avrumi in the check (plan grammar-3L4-G5B-PLAN.md).
   Builds on: Level 3, Lesson 35: short forms of words. Engine: gr-unit.js. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var TW = 'Tap the 2 short forms written wrong.';
var WR = 'Which one is written right?', SF = 'What is the short form?', TS = 'Tap the 2 short forms.', FIXQ = 'Fix it. Which one is right?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, sh = function (t) { return '<p class="spsent"><b>' + t + '</b></p>'; },
  fixit = function (t) { return '<p class="spsent">Fix it: <b>' + t + '</b></p>'; };
var BINS = ['Before a name', 'A time', 'A day or a month'];
GRU({
  id: 'gr-g5-40', code: 'MECH.L05.07', shufPicks: true,
  skill: 'I can write abbreviations.',
  builds: 'Level 3, Lesson 35: short forms of words',
  game: { game: 'case', skill: 'MECH.L05.07' },
  photos: [['/pics/core-c45-b1-ch4-gomez.webp', 'The custodian finds boys on the third floor'], ['/pics/core-c45-b1-ch7.webp', 'The boys lean close over Avrumi\'s drawing of an esrog as one points to a dark dot near the stem']],
  hook: { label: 'Case notes', title: 'A short way to write it',
    pic: '/pics/core-c45-b1-ch1-silverbox.webp', alt: 'The rebbe shows the esrog in a silver box',
    pair: [{ text: '<b>Mister</b> Gomez saw it at ten in the <b>morning</b> on <b>Monday</b> by the stairs.' }, { text: '<b>Mr.</b> Gomez saw it at 10 <b>a.m.</b> on <b>Mon.</b> by the stairs.' }],
    point: 'Short forms save room in a notebook. Each one ends with a period.',
    lines: ['<b>Mr. Gomez saw it at 10 a.m. on Mon. by the stairs.</b>', 'What do Mr., a.m. and Mon. mean?', 'Today: short forms, also called abbreviations.'] },
  hookb: P(SF, S('Rabbi <b>Yaakov</b> Feldman'), ['Rabbi Y. Feldman', 'Rabbi y. Feldman', 'Rabbi Y Feldman'], 0, 'One capital and a period: <b>Y.</b>', { pay: 'Y.!' }),
  warm: [
    P(SF, S('Glen <b>Avenue</b>'), ['Ave.', 'ave.', 'Avn.'], 0, 'A capital and a period: <b>Ave.</b>'),
    P('What does it mean?', S('They\'re looking for the box.'), ['They are looking for the box.', 'They were looking for the box.', 'They will look for the box.'], 0, '<b>They\'re</b> = they are.')
  ],
  teach: [
    { label: 'a title', title: 'A <em>title</em> before a name', vs: '<b>Mr.</b> Gomez', text: 'Mister Gomez has the key.',
      steps: [['Mister is a title before his name.', [0], 'hA'], ['Write it short: Mr. with a capital and a period.', [0], 'hB']],
      end: 'Doctor Klein is Dr. Klein. Rabbi is always written out.' },
    { label: 'an initial', title: 'An <em>initial</em>', vs: 'Rabbi <b>Y.</b> Feldman', text: 'Rabbi Yaakov Feldman locked the box.',
      steps: [['Yaakov is his first name.', [1], 'hA'], ['Write it short: the first letter, a capital, a period.', [1], 'hB']],
      end: 'Rabbi Y. Feldman. Mr. R. Gomez.' },
    { label: 'a.m. and p.m.', title: 'Before noon, after noon', vs: '10 <b>a.m.</b>, 3 <b>p.m.</b>', text: 'Recess ends at ten in the morning.',
      steps: [['Before noon, in the morning: a.m.', [4, 5, 6], 'hA'], ['Ten in the morning: 10 a.m. Small letters, two periods.', [3, 4, 5, 6], 'hB']],
      end: 'After noon is p.m.: Mincha at 3 p.m. Days, months and streets too: Mon., Aug., Glen Ave.' }
  ],
  we: [
    P('What does a.m. mean?', S('Recess ends at 10 <b>a.m.</b> every day.'), ['before noon', 'after noon', 'at night'], 0, '<b>a.m.</b> is before noon: the morning.', { hint: 'Recess is in the morning.' }),
    W('How is it written short? Who\'s right?', sh('Rabbi Yaakov Feldman'), ['Tzvi Hirsch', 'Rabbi Y Feldman<br>No period after one letter.'], ['Yehuda', 'Rabbi Y. Feldman<br>A capital and a period.'], 1, 'Rabbi stays written out. The initial: <b>Y.</b>', { c: ['Binyamin', 'Rabbi y. Feldman<br>An initial is small.'], hint: 'How does a short form start and end?', pay: 'Yehuda got it!' }),
    So('What kind of short form is it?', BINS, [['Mr. Gomez', 0], ['Y. Feldman', 0], ['10 a.m.', 1], ['3 p.m.', 1], ['Mon.', 2], ['Aug.', 2]], 'Before a name: Mr. Gomez, Y. Feldman. A time: 10 a.m., 3 p.m. Days and months: Mon., Aug.', { hint: 'Is it before a name, a time, or a day?' }),
    T('Mr. Gomez came on Wed. with a key.', ['Mr', 'Wed'], TS, '<b>Mr.</b> is Mister. <b>Wed.</b> is Wednesday.', { hint: 'Look for a period inside the sentence.' })
  ],
  levels: ['Level 1: what does it stand for?', 'Level 2: write it right', 'Level 3: fix the notes'],
  L1: [
    P('What does p.m. mean?', S('Mincha is at 3 <b>p.m.</b> today.'), ['after noon', 'before noon', 'at sunrise'], 0, '<b>p.m.</b> is after noon.'),
    P('What does Y. stand for?', S('Rabbi <b>Y.</b> Feldman teaches us.'), ['his first name', 'his last name', 'the word yes'], 0, 'One letter and a period: <b>his first name</b>, Yaakov.'),
    P('What does Ave. stand for?', S('Our school is on <b>Glen Ave.</b> in Baltimore.'), ['Avenue', 'Average', 'Away'], 0, '<b>Ave.</b> is short for Avenue.'),
    T('Rabbi Y. Feldman locked the box on Fri. at noon.', ['Y', 'Fri'], TS, '<b>Y.</b> is Yaakov. <b>Fri.</b> is Friday.'),
    P('What does Aug. stand for?', S('He ordered the esrog on <b>Aug.</b> 20.'), ['August', 'Again', 'Aunt'], 0, '<b>Aug.</b> is short for August.'),
    P(SF, S('ten in the <b>morning</b>'), ['10 a.m.', '10 p.m.', '10 m.a.'], 0, 'Morning is before noon: <b>10 a.m.</b>'),
    So('What does it name?', BINS, [['Mr.', 0], ['p.m.', 1], ['Aug.', 2], ['Dr.', 0], ['a.m.', 1], ['Fri.', 2]], 'Before a name: <b>Mr., Dr.</b> A time: <b>a.m., p.m.</b> A day or a month: <b>Aug., Fri.</b>', { hint: 'Does it come before a name, tell the time, or name a day or month?' }),
    T('Mr. Gomez came to Glen Ave. on Sunday.', ['Mr', 'Ave'], TS, '<b>Mr.</b> is Mister. <b>Ave.</b> is Avenue. <b>Sunday</b> is written in full.', { mark: 'find', hint: 'A short form ends with a period.' })
  ],
  L2: [
    P(WR, '', ['Mr. R. Gomez', 'Mr. r. Gomez', 'Mr R. Gomez'], 0, 'Capitals and periods: <b>Mr. R. Gomez</b>.'),
    P(WR, '', ['at 4 p.m.', 'at 4 p.m', 'at 4 P.m.'], 0, 'Small letters and two periods: <b>p.m.</b>'),
    P(SF, S('Oak <b>Road</b>'), ['Rd.', 'rd.', 'Rod.'], 0, 'A capital and a period: <b>Rd.</b>'),
    So('Before noon or after noon?', ['a.m.', 'p.m.'], [['Shacharis at 7', 0], ['recess at 10', 0], ['breakfast at 8', 0], ['Mincha at 4', 1], ['supper at 6', 1], ['bedtime at 9', 1]], 'Morning: <b>a.m.</b> (Shacharis, recess, breakfast). After noon: <b>p.m.</b> (Mincha, supper, bedtime).'),
    P(WR, '', ['Mr. Gomez came on Mon. at 7 a.m. to fix it.', 'Mr. Gomez came on mon. at 7 a.m. to fix it.', 'Mr. Gomez came on Mon. at 7 a.m to fix it.'], 0, 'Capitals and periods: <b>Mon.</b> and <b>a.m.</b>'),
    P(SF, S('<b>Doctor</b> Klein'), ['Dr. Klein', 'dr. Klein', 'Dtr. Klein'], 0, 'A capital and a period: <b>Dr. Klein</b>.'),
    T('Ask mr Gomez to come on fri. at noon.', ['mr', 'fri'], TW, 'A capital and a period: <b>Mr.</b> Gomez, <b>Fri.</b>', { mark: 'fix', hint: 'Each short form needs a capital and a period.' }),
    T('Rabbi y Feldman met Dr Klein today.', ['y', 'Dr'], TW, '<b>Y.</b> needs a capital and a period. <b>Dr.</b> needs a period.', { mark: 'fix', hint: 'Each short form needs a capital and a period.' })
  ],
  L3: [
    P(FIXQ, fixit('Ask mr Gomez for the key.'), ['Ask Mr. Gomez for the key.', 'Ask Mr Gomez for the key.', 'Ask mr. Gomez for the key.'], 0, 'A capital and a period: <b>Mr. Gomez</b>.'),
    P(FIXQ, fixit('The box was gone at 11 a.m today.'), ['The box was gone at 11 a.m. today.', 'The box was gone at 11 am. today.', 'The box was gone at 11 A.m. today.'], 0, 'Small letters and two periods: <b>a.m.</b>'),
    P(FIXQ, fixit('Rabbi y Feldman locked it.'), ['Rabbi Y. Feldman locked it.', 'Rabbi Y Feldman locked it.', 'Rabbi y. Feldman locked it.'], 0, 'A capital and a period: <b>Y.</b>'),
    T('Dr. Klein and Mr. Gomez met on Glen Ave. today.', ['Dr', 'Mr', 'Ave'], 'Tap the 3 short forms.', '<b>Dr.</b>, <b>Mr.</b> and <b>Ave.</b>'),
    P(FIXQ, fixit('Come on Fri at 2 p.m. to see it.'), ['Come on Fri. at 2 p.m. to see it.', 'Come on fri. at 2 p.m. to see it.', 'Come on Fri. at 2 pm. to see it.'], 0, 'A period after <b>Fri.</b>; <b>p.m.</b> has two.'),
    P(FIXQ, fixit('It came from Oak rd on Aug. 20.'), ['It came from Oak Rd. on Aug. 20.', 'It came from Oak Rd on Aug. 20.', 'It came from oak Rd. on Aug. 20.'], 0, 'A capital and a period: <b>Oak Rd.</b>'),
    T('We met dr. Klein on Oak rd on Monday.', ['dr', 'rd'], TW, 'A capital and a period: <b>Dr.</b> Klein, Oak <b>Rd.</b>', { mark: 'fix', hint: 'Each short form needs a capital and a period.' }),
    T('The box came on aug. 20 from Glen Ave to us.', ['aug', 'Ave'], TW, '<b>Aug.</b> needs a capital. <b>Ave.</b> needs a period.', { mark: 'fix', hint: 'Each short form needs a capital and a period.' })
  ],
  big: { label: 'Fix the case notes', pic: '/pics/core-c45-b1-ch7.webp', alt: 'The boys lean close over Avrumi\'s drawing of an esrog as one points to a dark dot near the stem',
    lines: ['<b>Binyamin wrote the case notes fast.</b>', 'The short forms are wrong. Fix each line.'],
    steps: [
      P(WR, sh('mr Gomez saw the box at 8 a.m. today.'), ['Mr. Gomez saw the box at 8 a.m. today.', 'Mr Gomez saw the box at 8 a.m. today.', 'mr. Gomez saw the box at 8 a.m. today.'], 0, '<b>Mr. Gomez</b>: a capital and a period.', { from: 'mr Gomez saw the box at 8 a.m. today.', to: 'Mr. Gomez saw the box at 8 a.m. today.', pay: 'In the notes!' }),
      P(WR, sh('At 3 pm Rabbi Y. Feldman locked it.'), ['At 3 p.m. Rabbi Y. Feldman locked it.', 'At 3 pm. Rabbi Y. Feldman locked it.', 'At 3 P.m. Rabbi Y. Feldman locked it.'], 0, 'After noon: <b>3 p.m.</b>', { from: 'At 3 pm Rabbi Y. Feldman locked it.', to: 'At 3 p.m. Rabbi Y. Feldman locked it.' }),
      P(WR, sh('The esrog came from Glen ave on Aug. 20.'), ['The esrog came from Glen Ave. on Aug. 20.', 'The esrog came from Glen ave. on Aug. 20.', 'The esrog came from Glen Ave on Aug. 20.'], 0, '<b>Glen Ave.</b>: a capital and a period.', { from: 'The esrog came from Glen ave on Aug. 20.', to: 'The esrog came from Glen Ave. on Aug. 20.' }),
      P(WR, sh('On wed at 9 a.m. Avrumi saw a dot on it.'), ['On Wed. at 9 a.m. Avrumi saw a dot on it.', 'On Wed at 9 a.m. Avrumi saw a dot on it.', 'On wed. at 9 a.m. Avrumi saw a dot on it.'], 0, '<b>Wed.</b>: a capital and a period.', { from: 'On wed at 9 a.m. Avrumi saw a dot on it.', to: 'On Wed. at 9 a.m. Avrumi saw a dot on it.' }),
      W('Who is right?', 'They saw the Rav at 2 in the afternoon. How is the time written?', ['Avrumi', '2 a.m.<br>It is still daytime.'], ['Binyamin', '2 p.m.<br>After noon is p.m.'], 1, 'After noon: <b>2 p.m.</b>', { c: ['Tzvi Hirsch', '2 P.m.<br>A time needs a capital.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>We met the Rav at 9 a.m on Sun. with the box.</b>',
    opts: ['a.m. needs a period after the m.', 'Sun. should be small.', 'Nothing. It is right.'], right: 0,
    why: 'Two periods: <b>9 a.m.</b>', pay: 'Two periods!',
    fix: P(FIXQ, fixit('We met the Rav at 9 a.m on Sun. with the box.'), ['We met the Rav at 9 a.m. on Sun. with the box.', 'We met the Rav at 9 a.m on Sun. with the box.', 'We met the Rav at 9 am. on Sun. with the box.'], 0, 'Two periods: <b>a.m.</b>') },
  mixed: [
    P('What does it mean?', S('We\'ll find it.'), ['We will find it.', 'We were finding it.', 'We are finding it.'], 0, '<b>We\'ll</b> = we will.'),
    P('Which verb fits?', S('Everyone ___ to see the box.'), ['wants', 'want', 'wanting'], 0, 'Everyone is one: <b>wants</b>.'),
    P('Which word fits?', S('Rabbi Feldman asked Dovid and ___.'), ['me', 'I', 'mine'], 0, 'Take Dovid out: asked <b>me</b>.'),
    P(WR, '', ['Dovid said, “It is gone.”', 'Dovid said, “It is gone”.', 'Dovid said “It is gone.”'], 0, 'A comma before the marks, the period inside: <b>Dovid said, “It is gone.”</b>')
  ],
  check: [
    P('What does a.m. mean?', S('The Rav learns at 6 <b>a.m.</b> every day.'), ['before noon', 'after noon', 'in the evening'], 0, '<b>a.m.</b> is before noon.'),
    P(WR, '', ['Dr. D. Klein', 'Dr. D Klein', 'Dr. d. Klein'], 0, 'A capital and a period each: <b>Dr. D. Klein</b>.'),
    T('Mr. Gomez met Dr. Klein on Oak Rd. today.', ['Mr', 'Dr', 'Rd'], 'Tap the 3 short forms.', '<b>Mr.</b>, <b>Dr.</b> and <b>Rd.</b>'),
    So('Before noon or after noon?', ['a.m.', 'p.m.'], [['Shacharis at 7', 0], ['supper at 6', 1], ['recess at 10', 0], ['Maariv at 8', 1]], 'Morning: <b>a.m.</b> After noon and night: <b>p.m.</b>'),
    P(SF, S('<b>Mister</b> Gomez'), ['Mr. Gomez', 'Mst. Gomez', 'mr. Gomez'], 0, 'A capital and a period: <b>Mr.</b>'),
    W('Who is right?', 'Write it short: <b>Oak Road, December 3</b>', ['Avrumi', 'Oak Rd., Dec. 3<br>A capital and a period each.'], ['Tzvi Hirsch', 'Oak rd., dec. 3<br>Short forms are small.'], 0, 'A capital and a period each: <b>Oak Rd.</b>, <b>Dec. 3</b>', { c: ['Binyamin', 'Oak Rd, Dec 3<br>No periods inside.'] }),
    P(FIXQ, fixit('Come at 4 p.m on Mon. to see.'), ['Come at 4 p.m. on Mon. to see.', 'Come at 4 P.m. on Mon. to see.', 'Come at 4 pm. on Mon. to see.'], 0, 'Two periods: <b>p.m.</b>'),
    P('What does Y. stand for?', S('The note was signed <b>Y.</b> Feldman.'), ['his first name', 'a street', 'yesterday'], 0, 'One letter and a period: <b>his first name</b>.'),
    P(SF, S('the month of <b>February</b>'), ['Feb.', 'feb.', 'Fe.'], 0, 'A capital and a period: <b>Feb.</b>'),
    P(WR, '', ['Mr. R. Gomez came at 8 a.m. today.', 'Mr. R Gomez came at 8 a.m. today.', 'Mr. R. Gomez came at 8 a.m today.'], 0, 'Every short form has its period: <b>Mr.</b>, <b>R.</b>, <b>a.m.</b>'),
    So('What does it name?', BINS, [['Dr.', 0], ['p.m.', 1], ['Dec.', 2], ['Mon.', 2]], 'Before a name: <b>Dr.</b> A time: <b>p.m.</b> A day or a month: <b>Dec., Mon.</b>'),
    T('Ask Mr Gomez to come on wed. at noon.', ['Mr', 'wed'], TW, '<b>Mr.</b> needs a period. <b>Wed.</b> needs a capital.', { mark: 'fix' })
  ],
  done: { say: 'I can write abbreviations!', pic: '/pics/core-c45-b1-ch8.webp', alt: 'The boys crowd the doorway of the Rav\'s office holding a notebook, a drawing and a tiny plastic bag',
    made: 'The case notes', home: 'Find a short form on a sign, a letter or a calendar at home.' }
});
