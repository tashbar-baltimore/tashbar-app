/* v2/app/grammar/g5-60.js: Grammar Level 5, Lesson 60: Capitals and short forms in a letter (MECH.L05.12). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own lines and made-up streets (her rule).
   One step past g5-54 (capitals and end marks): an envelope and a letter.
   The rules taught (each checked against words that could break them):
   - On an envelope: names and street words get capitals (Glen Avenue, Rabbi Feldman).
   - Short forms get a period: Mr. Dr. St. Ave. Rd.
   - The state is two capitals, no period: MD.
   - A letter: a capital on the first word of the greeting and of the closing only (Dear Rabbi Feldman, / Your student,).
   Break cases kept out: months in short form; zip code rules; Mrs. and Ms. (no women named in a boys' lesson).
   Two-right test: every pick shows whole lines that differ only in capitals or a period. tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Tzvi Hirsch in the check.
   Builds on: g5-54: capitals and end marks. Engine: gr-unit.js.
   Story: Book B1, the lost esrog: Dovid writes a thank-you letter to Rabbi Feldman. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WR = 'Which one is written right?', TC = 'Tap every word that needs a capital.', RW = 'Written right or wrong?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-60', code: 'MECH.L05.12', shufPicks: true,
  skill: 'I can write an envelope and a letter.',
  builds: 'g5-54: capitals and end marks',
  game: { game: 'case', skill: 'MECH.L05.12' },
  photos: [['/pics/core-c45-b1-ch5.webp', 'Rabbi Feldman stands by his desk beside the silver box'], ['/pics/core-c45-b1-ch9b.webp', 'Rabbi Feldman and the six boys lean in, delighted']],
  hook: { label: 'The envelope', title: 'Which one is right?',
    pic: '/pics/core-c45-b1-ch5.webp', alt: 'Rabbi Feldman stands by his desk beside the silver box',
    pair: [{ text: 'rabbi feldman, 12 glen ave' }, { text: '<b>R</b>abbi <b>F</b>eldman, 12 <b>G</b>len <b>A</b>ve<b>.</b>' }], point: 'Names and street words get capitals. Ave. gets a period.',
    lines: ['rabbi feldman, 12 glen ave', 'Rabbi Feldman, 12 Glen Ave.'] },
  hookb: P(WR, '', ['12 Glen Ave.', '12 glen ave.', '12 Glen Ave'], 0, 'Street words get capitals. A short form gets a period: <b>12 Glen Ave.</b>', { pay: 'Yes!' }),
  warm: [
    P('Which word needs a capital?', S('we went to shul on monday.'), ['monday', 'shul', 'went'], 0, 'Days get capitals: <b>Monday</b>.'),
    P('Which end mark fits?', S('Did you find the esrog'), ['?', '.', '!'], 0, 'It asks: <b>?</b>')
  ],
  teach: [
    { label: 'names', title: 'Names and streets', text: 'Rabbi Feldman lives on Glen Avenue.',
      steps: [['A name: <b>Rabbi Feldman</b>. Capitals.', [0, 1], 'hA'],
        ['A street: <b>Glen Avenue</b>. Capitals.', [4, 5], 'hB']],
      end: 'Names and street words get capitals.' },
    { label: 'short forms', title: 'Short forms', text: 'Dr. Katz lives on Oak St. in Baltimore, MD',
      steps: [['<b>Dr.</b> is Doctor. <b>St.</b> is Street. Each gets a period.', [0, 1, 6, 7], 'hA'],
        ['The state: <b>MD</b>. Two capitals. No period.', [11], 'hB']],
      end: 'Mr. Dr. St. Ave. Rd. MD' },
    { label: 'the letter', title: 'Greeting and closing', text: 'Dear Rabbi Feldman, Your student, Dovid',
      steps: [['Greeting: <b>Dear</b> gets a capital. A comma after.', [0, 3], 'hA'],
        ['Closing: only <b>Your</b> gets a capital.', [4, 5, 6], 'hB']],
      end: 'Only the first word of the closing.' }
  ],
  we: [
    P(WR, '', ['Your student,', 'Your Student,', 'your student,'], 0, 'Only the first word: <b>Your student,</b>', { hint: 'Which word comes first?' }),
    T('we mailed it to rabbi feldman.', ['we', 'rabbi', 'feldman'], TC, 'The first word, and a name: <b>We</b>, <b>Rabbi Feldman</b>.', { hint: 'The first word and the name.' }),
    W('Who is right?', '', ['Yehuda', '<b>Mr. Gomez</b><br>Mr. is short, so a period.'], ['Binyamin', '<b>Mr Gomez</b><br>A name needs no period.'], 0, 'Mr. is a short form: <b>Mr. Gomez</b>.', { c: ['Tzvi Hirsch', '<b>mr. Gomez</b><br>Only the name gets a capital.'], hint: 'Is Mr. a short form?', pay: 'Yehuda got it!' }),
    So(RW, ['right', 'wrong'], [['Oak St.', 0], ['oak st', 1], ['Baltimore, MD', 0], ['Baltimore, Md.', 1]], 'Street words get capitals. St. gets a period. MD: two capitals.')
  ],
  levels: ['Level 1: the envelope', 'Level 2: the letter', 'Level 3: both'],
  L1: [
    P(WR, '', ['Dr. Katz', 'Dr Katz', 'dr. katz'], 0, 'Dr. is a short form: <b>Dr. Katz</b>.'),
    T('Nosson lives on maple road.', ['maple', 'road'], TC, 'A street name: <b>Maple Road</b>.'),
    F('Tap every one written right.', ['Elm Rd.', 'elm rd.', 'Mr. Gomez', 'Mr Gomez', 'Baltimore, MD', 'baltimore, md'], ['Elm Rd.', 'Mr. Gomez', 'Baltimore, MD'], 'Capitals on names and streets. A period after a short form. MD: two capitals.'),
    P(WR, '', ['Baltimore, MD', 'Baltimore, Md', 'Baltimore, M.D.'], 0, 'The state: two capitals, no period: <b>MD</b>.')
  ],
  L2: [
    P(WR, '', ['Dear Rabbi Feldman,', 'dear Rabbi Feldman,', 'Dear rabbi feldman,'], 0, '<b>Dear</b> gets a capital. So does the name.'),
    So(RW, ['right', 'wrong'], [['Your friend,', 0], ['Your Friend,', 1], ['With thanks,', 0], ['With Thanks,', 1]], 'Only the first word of the closing gets a capital.'),
    T('dear zeidy,', ['dear', 'zeidy'], TC, 'The first word, and a name: <b>Dear Zeidy,</b>'),
    P(WR, '', ['Your talmid,', 'Your Talmid,', 'your talmid,'], 0, 'Only the first word: <b>Your talmid,</b>')
  ],
  L3: [
    F('Tap every one written right.', ['Dear Avrumi,', 'dear Avrumi,', 'Your friend,', 'Your Friend,', 'Oak Ave.', 'oak ave'], ['Dear Avrumi,', 'Your friend,', 'Oak Ave.'], 'Dear and Your get capitals. Street words too. Ave. gets a period.'),
    W('Who is right?', '', ['Yehuda', '<b>5 Pine St.</b><br>Street words get capitals. St. gets a period.'], ['Tzvi Hirsch', '<b>5 pine st.</b><br>Only names get capitals.'], 0, 'Street words get capitals: <b>5 Pine St.</b>', { c: ['Binyamin', '<b>5 Pine St</b><br>A street needs no period.'] }),
    T('mr. gomez lives on birch road.', ['mr', 'gomez', 'birch', 'road'], TC, 'A name and a street: <b>Mr. Gomez</b>, <b>Birch Road</b>.'),
    P(WR, '', ['Dr. Levi, 8 Elm Rd.', 'Dr Levi, 8 Elm Rd', 'dr. levi, 8 elm rd.'], 0, 'Capitals, and a period after each short form.')
  ],
  big: { label: 'Write the letter to the Rav', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'Rabbi Feldman and the six boys lean in, delighted',
    lines: ['<b>Dovid\'s letter, first try:</b>', 'rabbi feldman, 12 glen ave', 'dear Rabbi Feldman,', 'Thank you for trusting us.', 'Your Student, Dovid'],
    steps: [
      P(WR, '', ['Rabbi Feldman, 12 Glen Ave.', 'Rabbi Feldman, 12 glen ave', 'rabbi feldman, 12 Glen Ave.'], 0, 'Name and street words: capitals. <b>Ave.</b>: a period.', { pay: 'On the envelope!' }),
      P(WR, '', ['Dear Rabbi Feldman,', 'dear Rabbi Feldman,', 'Dear rabbi Feldman,'], 0, '<b>Dear</b> gets a capital. So does the name.'),
      P(WR, '', ['Your student,', 'Your Student,', 'your student,'], 0, 'Only the first word of the closing.'),
      W('Who is right?', '', ['Binyamin', '<b>Baltimore, MD</b><br>The state: two capitals.'], ['Yehuda', '<b>Baltimore, md.</b><br>A state is a short form.'], 0, 'The state: <b>MD</b>, two capitals, no period.', { c: ['Tzvi Hirsch', '<b>baltimore, MD</b><br>Only the state gets capitals.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Your Friend, Avrumi</b>',
    opts: ['Only the first word: Your friend,', 'Avrumi needs no capital.', 'Nothing is wrong with it.'], right: 0,
    why: 'Only the first word of the closing: <b>Your friend,</b>', pay: 'Sharp!',
    fix: P(WR, '', ['Your friend,', 'Your Friend,', 'your friend'], 0, 'Only the first word: <b>Your friend,</b>') },
  mixed: [
    P('Which word fits?', S('Of all the clues, this one is the ___. (good)'), ['best', 'better', 'most good'], 0, 'All the clues: <b>best</b>.'),
    P('Which word is the adverb?', S('Dovid wrote the letter slowly.'), ['slowly', 'wrote', 'the letter'], 0, '<b>slowly</b> tells how he wrote.'),
    P('Which word tells how much?', S('The Rav was very glad.'), ['very', 'glad', 'the Rav'], 0, '<b>very</b> tells how glad.'),
    P('Which end mark fits?', S('What a surprise that was'), ['!', '.', '?'], 0, 'A strong feeling: <b>!</b>')
  ],
  check: [
    P(WR, '', ['Mr. Gomez', 'Mr Gomez', 'mr. gomez'], 0, 'Mr. is a short form: <b>Mr. Gomez</b>.'),
    T('we live on cedar avenue.', ['we', 'cedar', 'avenue'], TC, 'The first word and the street: <b>We</b>, <b>Cedar Avenue</b>.'),
    So(RW, ['right', 'wrong'], [['Dear Zeidy,', 0], ['dear Zeidy,', 1], ['Your grandson,', 0], ['Your Grandson,', 1]], 'Dear and Your get capitals. The next word in the closing stays small.'),
    W('Who is right?', '', ['Tzvi Hirsch', '<b>Dr. Katz</b><br>Dr. is short, so a period.'], ['Binyamin', '<b>Dr Katz</b><br>A title needs no period.'], 0, 'Dr. is a short form: <b>Dr. Katz</b>.', { c: ['Yehuda', '<b>dr. Katz</b><br>Only the name gets a capital.'] }),
    P(WR, '', ['Baltimore, MD', 'Baltimore, md', 'Baltimore, Md.'], 0, 'The state: <b>MD</b>.'),
    F('Tap every one written right.', ['14 Oak St.', '14 oak st.', 'With thanks,', 'With Thanks,', 'Dear Nosson,', 'Dear nosson,'], ['14 Oak St.', 'With thanks,', 'Dear Nosson,'], 'Street words and names get capitals. Only the first word of the closing.'),
    P(WR, '', ['Your talmid,', 'Your Talmid,', 'your talmid,'], 0, 'Only the first word: <b>Your talmid,</b>'),
    T('dear rabbi feldman,', ['dear', 'rabbi', 'feldman'], TC, '<b>Dear Rabbi Feldman,</b>'),
    P(WR, '', ['3 Elm Rd.', '3 elm rd.', '3 Elm Rd'], 0, 'Street words: capitals. <b>Rd.</b>: a period.'),
    So(RW, ['right', 'wrong'], [['Mr. Levi', 0], ['Mr Levi', 1], ['Pine Ave.', 0], ['pine ave.', 1]], 'A period after a short form. Capitals on names and streets.'),
    T('the box went to birch street.', ['the', 'birch', 'street'], TC, 'The first word and the street: <b>The</b>, <b>Birch Street</b>.'),
    P(WR, '', ['Your friend, Yehuda', 'Your Friend, Yehuda', 'your friend, Yehuda'], 0, 'Only the first word of the closing.')
  ],
  done: { say: 'I can write an envelope and a letter!', pic: '/pics/core-c45-b1-ch10.webp', alt: 'A boy shows a homemade wind alarm to Rabbi Feldman and the boys in a sukkah',
    made: 'Dovid\'s letter', home: 'Write your address on an envelope. Check each capital.' }
});
