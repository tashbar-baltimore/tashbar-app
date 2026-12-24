/* v2/app/grammar/g4-39.js: Grammar Level 4, Lesson 39: Abbreviations (MECH.L04.05). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against cases that could break them):
   - An abbreviation is a short way to write a word: Mister is Mr., Doctor is Dr.
   - A short form of a name word (Mr., Dr., St., Ave., Rd., a day, a month) starts with a capital and ends with a period.
   Two-right test: Tues./Tue., Thurs./Thu. and Sept./Sep. are both used, so only Mon., Wed., Fri., Sun., Jan., Feb., Oct., Nov.,
   Dec. are asked; May, June and July have no short form; "Dr" with no period (British) is never a choice next to "Dr." in a way
   the ask leaves open: every ask says "the short way, with its period". Mrs. is left out (the cast is boys and men).
   A sentence that ends with a short form keeps one period (We live on Elm St.); it is used only where that one period is right, never in a build or an 'add the period' pick.
   Dr. is also the short form of Drive, so Dr. is asked only next to a name (Dr. Katz) and is never a sort card (the bins name a person and a street).
   St. is also Saint (a title before a name, like Dr.), so St. is never a sort card either; it is asked only as Street next to a street name (Oak St.) or where Saint is not a choice (FIX4 re-review, MISTAKES 82).
   Builds on: Level 4, Lesson 38: titles.
   Engine: gr-unit.js. Story: Book B2, Lost on Ridge Trail (Ranger Morales, the trail office on Pine Rd.). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var SW = 'Which is the short way to write it?';
var WR = 'Which one is right?';
var BA = 'Build it. Use the short way.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-39', shufPicks: true, code: 'MECH.L04.05',
  skill: 'I can write short forms: Mr., Dr., Jan.',
  builds: 'Level 4, Lesson 38: titles',
  game: { game: 'switch-yard', skill: 'MECH.L04.05' },
  alt: {},
  photos: [['/pics/core-c45-b2-ch9.webp', 'Dovid watches the drone screen at the trailhead'], ['/pics/core-c45-b2-ch7.webp', 'A search drone over the stone arrow'], ['/pics/core-c45-b2-ch8-wide.webp', 'Scout licks Tzvi Hirsch; Ranger Morales arrives with his radio']],
  hook: { label: 'Short forms', title: 'A <em>short</em> way to write it',
    pic: '/pics/core-c45-b2-ch8-wide.webp', alt: 'Scout licks Tzvi Hirsch; Ranger Morales arrives with his radio',
    pair: [{ text: 'Mister Morales' }, { text: '<b>Mr.</b> Morales' }], point: '<b>Mr.</b> is the short way to write Mister. A short form is called an abbreviation. It ends with a period.',
    lines: ['Mister Morales', 'Mr. Morales', 'Today: short forms with a period.'] },
  hookb: P(SW, '<b>Mister</b>', ['Mr.', 'mr.', 'Mr'], 0, 'A capital and a period: <b>Mr.</b>', { pay: 'Mr.!' }),
  warm: [
    P('Which title is right?', '', ['Lost on Ridge Trail', 'Lost On Ridge Trail', 'lost on Ridge Trail'], 0, 'On stays small: <b>Lost on Ridge Trail</b>.'),
    P('Which title is right?', '', ['The Dog And the Drone', 'The Dog and the Drone', 'the Dog and the Drone'], 1, 'The first word and the big words get capitals; <b>and</b> stays small: <b>The Dog and the Drone</b>.')
  ],
  teach: [
    { label: 'people', title: 'Short forms for <em>people</em>', text: 'Mr. Morales called Dr. Katz.',
      steps: [['<b>Mr.</b> is Mister.', [0, 1], 'hA'], ['<b>Dr.</b> is Doctor.', [4, 5], 'hB']],
      end: 'A short form starts with a capital and ends with a period.' },
    { label: 'places', title: 'Short forms for <em>streets</em>', text: 'The office is on Pine Rd. now.',
      steps: [['<b>Rd.</b> is Road.', [5, 6], 'hB'], ['St. is Street. Ave. is Avenue.', []]],
      end: 'Street, Avenue, Road: St., Ave., Rd.' },
    { label: 'days and months', title: 'Short forms for <em>days</em> and <em>months</em>', text: 'In Jan. we left on Mon. at dawn.',
      steps: [['<b>Jan.</b> is January.', [1, 2], 'hA'], ['<b>Mon.</b> is Monday.', [6, 7], 'hB']],
      end: 'Days and months: the first letters, then a period.' }
  ],
  we: [
    P(SW, '<b>Doctor</b>', ['dr.', 'Dr.', 'Do'], 1, 'A capital and a period: <b>Dr.</b>', { hint: 'A capital, then a period.' }),
    P('What does Ave. stand for?', '', ['Avenue', 'Avrumi', 'Away'], 0, '<b>Ave.</b> is Avenue.'),
    So('What does it name?', ['a person', 'a street', 'a day or month'], [['Mr.', 0], ['Ave.', 1], ['Rd.', 1], ['Fri.', 2], ['Oct.', 2], ['Wed.', 2]], 'A person: <b>Mr.</b> Streets: <b>Ave., Rd.</b> Days and months: <b>Fri., Oct., Wed.</b>'),
    W('Who is right?', '<b>Which is the short way to write Wednesday?</b>', ['Avrumi', 'Wed.<br>A capital and a period.'], ['Dovid', 'wed.<br>A short form needs no capital.'], 0, 'A capital and a period: <b>Wed.</b> A day\'s short form keeps its capital and ends with a period.', { c: ['Tzvi Hirsch', 'Wed<br>It needs no period.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: the short way', 'Level 2: what does it stand for?', 'Level 3: write it right'],
  L1: [
    P(SW, '<b>Street</b>', ['st.', 'St', 'St.'], 2, 'A capital and a period: <b>St.</b>'),
    P(SW, '<b>Monday</b>', ['Mon.', 'mon.', 'Mo'], 0, 'A capital and a period: <b>Mon.</b>'),
    P(SW, '<b>January</b>', ['Ja.', 'Jan.', 'jan'], 1, 'A capital and a period: <b>Jan.</b>'),
    P(SW, '<b>Road</b>', ['Rd.', 'rd.', 'Ro'], 0, 'A capital and a period: <b>Rd.</b>'),
    P(SW, '<b>Friday</b>', ['fri.', 'Fri', 'Fri.'], 2, 'A capital and a period: <b>Fri.</b>'),
    P(SW, '<b>December</b>', ['Dec.', 'dec.', 'De'], 0, 'A capital and a period: <b>Dec.</b>'),
    T('We met mr. Morales on Pine rd. at dawn.', ['mr', 'rd'], 'Tap the 2 short forms written wrong.', 'A short form of a name word starts with a capital: <b>Mr.</b> Morales, Pine <b>Rd.</b>', { hint: 'Look at the first letter of each short form.' }),
    T('Our hike is on wed. in Dec at noon.', ['wed', 'Dec'], 'Tap the 2 short forms written wrong.', 'A capital and a period: <b>Wed.</b> and <b>Dec.</b>', { hint: 'Each short form needs a capital and a period.' }),
    T('Dr Katz lives on Elm Ave near the camp.', ['Dr', 'Ave'], 'Tap the 2 short forms written wrong.', 'Each short form ends with a period: <b>Dr.</b> Katz, Elm <b>Ave.</b>', { hint: 'Look at the end of each short form.' })
  ],
  L2: [
    P('In Dr. Katz, what does Dr. stand for?', '', ['Drive', 'Doctor', 'Dovid'], 1, 'For a person: <b>Dr. Katz</b> is Doctor Katz.'),
    P('What does St. stand for?', '', ['Street', 'Stone', 'Stop'], 0, '<b>St.</b> is Street.'),
    P('What does Feb. stand for?', '', ['Friday', 'February', 'Fence'], 1, '<b>Feb.</b> is February.'),
    P('What does Sun. stand for?', '', ['Sunday', 'Sunny', 'Summer'], 0, '<b>Sun.</b> is Sunday.'),
    So('What does it name?', ['a person', 'a street', 'a day or month'], [['Mr.', 0], ['Ave.', 1], ['Nov.', 2], ['Rd.', 1], ['Jan.', 2], ['Mon.', 2]], 'A person: <b>Mr.</b> Streets: <b>Ave., Rd.</b> Days and months: <b>Nov., Jan., Mon.</b>'),
    P('What does Oct. stand for?', '', ['October', 'Octopus', 'Often'], 0, '<b>Oct.</b> is October.'),
    So('What does it name?', ['a person', 'a street', 'a day or month'], [['Ave.', 1], ['Feb.', 2], ['Mr.', 0], ['Sun.', 2]], 'A person: <b>Mr.</b> A street: <b>Ave.</b> A month and a day: <b>Feb., Sun.</b>'),
    So('What does it name?', ['a person', 'a street', 'a day or month'], [['Oct.', 2], ['Rd.', 1], ['Wed.', 2], ['Mr.', 0]], 'A person: <b>Mr.</b> A street: <b>Rd.</b> A month and a day: <b>Oct., Wed.</b>')
  ],
  L3: [
    P(WR, '', ['We met Mr. Morales.', 'We met mr. Morales.', 'We met Mr Morales.'], 0, 'A capital and a period: <b>Mr. Morales</b>.'),
    B('Dr. Katz came to the camp.', BA, 'Doctor is <b>Dr.</b>, with a period.', [','], { show: S('Doctor Katz came to the camp.') }),
    P(WR, '', ['The office is on pine Rd. now.', 'The office is on Pine Rd. now.', 'The office is on Pine rd now.'], 1, 'Pine is a name; Road is <b>Rd.</b>'),
    B('We left on Mon. at dawn.', BA, 'Monday is <b>Mon.</b>, with a period.', ['mon'], { show: S('We left on Monday at dawn.') }),
    P(WR, '', ['The trip was in Feb. this year.', 'The trip was in feb. this year.', 'The trip was in Feb this year.'], 0, 'February is <b>Feb.</b>, with a capital and a period.'),
    B('Mr. Morales lives on Oak St. now.', BA, 'Mister is <b>Mr.</b>, Street is <b>St.</b>', ['st'], { show: S('Mister Morales lives on Oak Street now.') }),
    T('Mr Gold drove to Oak st. on fri. morning.', ['Mr', 'st', 'fri'], 'Tap the 3 short forms written wrong.', 'Each needs a capital and a period: <b>Mr.</b> Gold, Oak <b>St.</b>, <b>Fri.</b>', { hint: 'Check each short form: a capital? a period?' })
  ],
  big: { label: 'Fix the ranger\'s note', pic: '/pics/core-c45-b2-ch9.webp', alt: 'Dovid watches the drone screen at the trailhead',
    lines: ['<b>Ranger Morales\'s note:</b>', 'On sun we found the boys. dr Katz came to see them. Mr Gold drove up from Pine Rd. to get them.'],
    steps: [
      T('On sun we found the boys. dr Katz came to see them. Mr Gold drove up from Pine Rd. to get them.', ['sun', 'dr', 'Mr'], 'Tap the 3 short forms that are wrong.', '<b>Sun.</b>, <b>Dr.</b> and <b>Mr.</b> need a capital and a period. Rd. is right.', { pay: 'All three!' }),
      B('On Sun. we found the boys.', 'Fix the first line. Build it.', 'Sunday is <b>Sun.</b>', ['sun'], { from: 'On sun we found the boys.', to: '*' }),
      B('Dr. Katz came to see them.', 'Fix the next line. Build it.', 'Doctor is <b>Dr.</b>', [','], { from: 'dr Katz came to see them.', to: '*' }),
      B('Mr. Gold drove up from Pine Rd. to get them.', 'Fix the last line. Build it.', 'Mister is <b>Mr.</b>', ['mr'], { from: 'Mr Gold drove up from Pine Rd. to get them.', to: '*' }),
      B('We went home on Wed. at noon.', 'Add a line. Use the short way.', 'Wednesday is <b>Wed.</b>', ['wed'], { to: '*', show: S('We went home on Wednesday at noon.') })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>We saw dr Katz.</b>',
    opts: ['Dr. needs a capital and a period.', 'Write Doctor Katz with no capital.', 'Nothing is wrong with it.'], right: 0,
    why: 'A capital and a period: <b>We saw Dr. Katz.</b>', pay: 'Dr.!',
    fix: B('We saw Dr. Katz.', 'Fix it. Build it.', 'Doctor is <b>Dr.</b>', ['dr']) },
  mixed: [
    P('Which title is right?', '', ['The Arrow of White Stones', 'The Arrow Of White Stones', 'the arrow of white stones'], 0, 'Of stays small.'),
    P('What goes after his words?', '<b>“Is it far___” asked Dovid.</b>', [',', '.', '?'], 2, 'He asks: a question mark.'),
    P('Which one needs a comma?', '', ['Yes we found it.', 'We found it.', 'We found it here.'], 0, 'Yes opens it: <b>Yes, we found it.</b>')
  ],
  check: [
    P(SW, '<b>Wednesday</b>', ['Wed', 'Wed.', 'wed.'], 1, 'A capital and a period: <b>Wed.</b>'),
    P(SW, '<b>Avenue</b>', ['Ave.', 'ave.', 'Av'], 0, 'A capital and a period: <b>Ave.</b>'),
    P(SW, '<b>November</b>', ['Nov', 'nov.', 'Nov.'], 2, 'A capital and a period: <b>Nov.</b>'),
    P('What does Rd. stand for?', '', ['Road', 'Red', 'Ready'], 0, '<b>Rd.</b> is Road.'),
    P('What does Wed. stand for?', '', ['Wet', 'Wednesday', 'Wedding'], 1, '<b>Wed.</b> is Wednesday.'),
    So('What does it name?', ['a person', 'a street', 'a day or month'], [['Mr.', 0], ['Rd.', 1], ['Jan.', 2]], 'A person: <b>Mr.</b> A street: <b>Rd.</b> A month: <b>Jan.</b>'),
    B('Mr. Gold came on Fri. to camp.', BA, 'Mister is <b>Mr.</b>, Friday is <b>Fri.</b>', ['fri'], { show: S('Mister Gold came on Friday to camp.') }),
    P(WR, '', ['We live on Elm st.', 'We live on Elm St.', 'We live on elm St.'], 1, 'Elm is a name; Street is <b>St.</b>'),
    W('Who is right?', '<b>Which is the short way to write October?</b>', ['Dovid', 'oct.<br>A short form needs no capital.'], ['Yehuda', 'Oct<br>It needs no period.'], 2, 'A capital and a period: <b>Oct.</b> A month keeps its capital, and a short form ends with a period.', { c: ['Avrumi', 'Oct.<br>A capital and a period.'] }),
    B('Dr. Katz has a dog.', BA, 'Doctor is <b>Dr.</b>', [','], { show: S('Doctor Katz has a dog.') }),
    P(WR, '', ['The trip ends on sun. at noon.', 'The trip ends on Sun at noon.', 'The trip ends on Sun. at noon.'], 2, 'Sunday is <b>Sun.</b>'),
    P('What does Dec. stand for?', '', ['December', 'Deck', 'Dear'], 0, '<b>Dec.</b> is December.'),
    T('The camp opens on mon. near Pine rd. today.', ['mon', 'rd'], 'Tap the 2 short forms written wrong.', 'A capital and a period: <b>Mon.</b> and Pine <b>Rd.</b>')
  ],
  done: { say: 'I can write short forms!', pic: '/pics/core-c45-b2-ch7.webp', alt: 'A search drone over the stone arrow',
    made: 'Ranger Morales\'s note, fixed', home: 'Write the short way for today and this month.' }
});
