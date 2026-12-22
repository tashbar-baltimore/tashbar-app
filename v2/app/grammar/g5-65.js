/* v2/app/grammar/g5-65.js: Grammar Level 5, Lesson 65: Commas and colons (MECH.L05.13). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past Level 5, Lesson 5 (commas in a list): commas after an opening word, and the colon.
   The rules taught (each checked against words that could break them):
   - A list of three or more: a comma after each one, with a comma before and (map, key, and box), as in Lesson 5.
   - Yes, No, Well or First at the start: a comma after it.
   - A colon comes after a whole sentence, before its list (We packed three things: a map, a key, and a lamp.).
   - A colon in a time: 7:30.
   Break cases kept out: a colon right after a verb (We need: ...) appears only as the mistake to fix; semicolons.
   Two-right test: every pick shows one line that differs only in its marks. tworight.js run.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Avrumi in the check.
   Builds on: Level 5, Lesson 5: commas in a list. Engine: gr-unit.js.
   Story: Book B4, the map in Zeidy's attic: the boys plan the trip to the archive. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WR = 'Which one is right?', RW = 'Marks right or wrong?', TW = 'Tap the word the comma goes after.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-65', code: 'MECH.L05.13', shufPicks: true,
  skill: 'I can use commas and colons.',
  builds: 'Level 5, Lesson 5: commas in a list',
  game: { game: 'case', skill: 'MECH.L05.13' },
  notRight: { 'We found two clues.': 'the ask is to keep the list', 'We need three things.': 'the ask is to add the three things' },
  alt: {
    'We found two clues: a date and a name.': ['We found two clues: a name and a date.'],
    'We need three things: a pen, a pad, and the map.': ['We need three things: a pen, the map, and a pad.', 'We need three things: a pad, a pen, and the map.', 'We need three things: a pad, the map, and a pen.', 'We need three things: the map, a pen, and a pad.', 'We need three things: the map, a pad, and a pen.']
  },
  photos: [['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-ch4-archive.webp', 'The archivist opens a water-stained minute book']],
  hook: { label: 'The colon', title: 'Which one is right?',
    pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    pair: [{ text: 'We need: a map, a lamp, and a key.' }, { text: 'We need three things<b>:</b> a map, a lamp, and a key.' }], point: 'A colon comes after a whole sentence.',
    lines: ['We need, colon, a map, a lamp, and a key.', 'We need three things, colon, a map, a lamp, and a key.'] },
  hookb: P(WR, '', ['We leave at 7:30.', 'We leave at 7,30.', 'We leave at 7;30.'], 0, 'A time gets a colon: <b>7:30</b>.', { pay: 'Yes!' }),
  warm: [
    P(WR, '', ['We took a map, a key, and a lamp.', 'We took a map a key and a lamp.', 'We took, a map, a key and a lamp.'], 0, 'A comma after each one, and before and.'),
    P('Which one is written right?', '', ['Dear Zeidy,', 'dear Zeidy,', 'Dear zeidy,'], 0, '<b>Dear</b> and the name get capitals.')
  ],
  teach: [
    { label: 'opening word', title: 'Yes, No, Well, First', text: 'Yes, we can go.',
      steps: [['<b>Yes</b> opens the sentence.', [0], 'hA'],
        ['A comma after it.', [1], 'hB']],
      end: 'Yes, No, Well, First: a comma after.' },
    { label: 'colon', title: 'Before a list', text: 'We packed three things: a map, a key, and a lamp.',
      steps: [['<b>We packed three things</b> is a whole sentence.', [0, 1, 2, 3], 'hA'],
        ['Then a colon. Then the list.', [4], 'hB']],
      end: 'A whole sentence, a colon, a list.' },
    { label: 'time', title: 'In a time', text: 'The archive opens at 9:30.',
      steps: [['Hours, then minutes.', [4, 6], 'hA'],
        ['A colon between them.', [5], 'hB']],
      end: 'A time: 9:30.' }
  ],
  we: [
    P(WR, '', ['Well, the map is old.', 'Well the map is old.', 'Well: the map is old.'], 0, '<b>Well</b> opens it: a comma after.', { hint: 'What comes after Well?' }),
    T('First we read the paper.', ['First'], TW, '<b>First</b> opens it: <b>First, we read the paper.</b>', { hint: 'Which word opens it?' }),
    W('Who is right?', '', ['Binyamin', '<b>We need two things: a pen and a pad.</b><br>A whole sentence, then the colon.'], ['Tzvi Hirsch', '<b>We need: a pen and a pad.</b><br>A colon before every list.'], 0, 'A colon comes after a whole sentence.', { c: ['Avrumi', '<b>We need two things, a pen: and a pad.</b><br>The colon goes in the list.'], hint: 'Is We need a whole sentence?', pay: 'Binyamin got it!' }),
    So(RW, ['right', 'wrong'], [['No, the box is locked.', 0], ['No the box is locked.', 1], ['We meet at 4:15.', 0], ['We meet at 4,15.', 1]], 'No: a comma after. A time: a colon.')
  ],
  levels: ['Level 1: commas', 'Level 2: colons', 'Level 3: both'],
  L1: [
    T('Yes we found the map.', ['Yes'], TW, '<b>Yes</b> opens it: <b>Yes, we found the map.</b>'),
    P(WR, '', ['Zeidy kept a box, a map, and a key.', 'Zeidy kept a box a map and a key.', 'Zeidy kept, a box, a map, and a key.'], 0, 'A comma after each one, and before and.'),
    F('Tap every one that is right.', ['No, it is gone.', 'No it is gone.', 'First, we ate.', 'First we, ate.', 'Well, I see it.', 'Well I see it.'], ['No, it is gone.', 'First, we ate.', 'Well, I see it.'], 'A comma right after the opening word.'),
    T('Well the key fits.', ['Well'], TW, '<b>Well</b> opens it: <b>Well, the key fits.</b>')
  ],
  L2: [
    P(WR, '', ['Bring three things: a pen, a pad, and a lamp.', 'Bring: a pen, a pad, and a lamp.', 'Bring three things, a pen: a pad, and a lamp.'], 0, 'A whole sentence, then the colon, then the list.'),
    So(RW, ['right', 'wrong'], [['The bus comes at 8:10.', 0], ['The bus comes at 8,10.', 1], ['We saw three ships: two boats and a barge.', 0], ['We saw: two boats and a barge.', 1]], 'A colon in a time, and after a whole sentence.'),
    W('Who is right?', '', ['Binyamin', '<b>Havdalah is at 7:45.</b><br>A time gets a colon.'], ['Avrumi', '<b>Havdalah is at 7,45.</b><br>A comma splits numbers.'], 0, 'A time: <b>7:45</b>.', { c: ['Tzvi Hirsch', '<b>Havdalah is at: 7 45.</b><br>The colon goes after at.'] }),
    B('We found two clues: a date and a name.', 'Add the colon. Keep the list. Build it.', 'A whole sentence, then the colon.', ['three'], { show: S('We found two clues a date and a name.') })
  ],
  L3: [
    F('Tap every one that is right.', ['We leave at 6:00.', 'We leave at 6,00.', 'Yes, I will come.', 'Yes I will come.', 'He had two things: a cap and a coat.', 'He had: a cap and a coat.'], ['We leave at 6:00.', 'Yes, I will come.', 'He had two things: a cap and a coat.'], 'A time: a colon. Yes: a comma. A colon after a whole sentence.'),
    T('No the paper was not there.', ['No'], TW, '<b>No</b> opens it: <b>No, the paper was not there.</b>'),
    P(WR, '', ['First, we went to the archive.', 'First we, went to the archive.', 'First: we went to the archive.'], 0, '<b>First</b> opens it: a comma after.'),
    P(WR, '', ['We asked for three things: the map, the book, and the paper.', 'We asked for: the map, the book, and the paper.', 'We asked for three things, the map the book and the paper.'], 0, 'A whole sentence, the colon, then the list with commas.')
  ],
  big: { label: 'Plan the trip', pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The archivist opens a water-stained minute book',
    lines: ['<b>Yehuda\'s plan, first try:</b>', 'Yes we can go. We leave at 9,30. We need: a pen, a pad, and the map.'],
    steps: [
      B('Yes, we can go.', 'Fix the marks. Build it.', '<b>Yes</b> opens it: a comma after.', ['no'], { from: 'Yes we can go.', to: '*', pay: 'In the plan!' }),
      P(WR, '', ['We leave at 9:30.', 'We leave at 9,30.', 'We leave at 9 30.'], 0, 'A time: <b>9:30</b>.'),
      B('We need three things: a pen, a pad, and the map.', 'Add three things and the colon. Build it.', 'A whole sentence first, then the colon.', ['four'], { from: 'We need: a pen, a pad, and the map.', to: '*' }),
      W('Who is right?', '', ['Tzvi Hirsch', '<b>Well, the archive is open.</b><br>Well opens it, so a comma.'], ['Avrumi', '<b>Well the archive, is open.</b><br>The comma goes before is.'], 0, '<b>Well</b> opens it: a comma after.', { c: ['Binyamin', '<b>Well: the archive is open.</b><br>Well gets a colon.'] })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this. What went wrong?', wrote: 'Dovid wrote: <b>Bring: a lamp, a rope, and a box.</b>',
    opts: ['Bring is not a whole sentence. Take the colon out.', 'The colon goes after lamp.', 'Nothing is wrong with this sentence.'], right: 0,
    why: 'A colon comes after a whole sentence: <b>Bring three things: a lamp, a rope, and a box.</b>', pay: 'You got it!',
    fix: P(WR, '', ['Bring three things: a lamp, a rope, and a box.', 'Bring: a lamp, a rope, and a box.', 'Bring three things, a lamp: a rope, and a box.'], 0, 'A whole sentence, then the colon.') },
  mixed: [
    P('Which one sentence is right?', S('The map was old. It was on the shelf.'), ['The map on the shelf was old.', 'On the map shelf was old.', 'The map was old it was on the shelf.'], 0, 'The phrase goes after map.'),
    P('Which word fits?', S('We didn\'t find ___. (one no-word only)'), ['anything', 'nothing', 'nobody'], 0, 'didn\'t is the no-word: <b>anything</b>.'),
    P('Which one is written right?', '', ['12 Glen Ave.', '12 glen ave.', '12 Glen Ave'], 0, 'Capitals, and a period after Ave.'),
    P('Which words fit?', S('Of all the boys, Nosson read the ___. (slowly)'), ['most slowly', 'more slowly', 'slowliest'], 0, 'All. -ly: <b>most slowly</b>.')
  ],
  check: [
    P(WR, '', ['No, the book is gone.', 'No the book is gone.', 'No: the book is gone.'], 0, '<b>No</b> opens it: a comma after.'),
    T('Yes the date matches.', ['Yes'], TW, '<b>Yes</b> opens it: <b>Yes, the date matches.</b>'),
    P(WR, '', ['Mincha is at 4:20.', 'Mincha is at 4,20.', 'Mincha is at 4;20.'], 0, 'A time: <b>4:20</b>.'),
    W('Who is right?', '', ['Avrumi', '<b>Zeidy kept two things: a map and a key.</b><br>A whole sentence, then the colon.'], ['Binyamin', '<b>Zeidy kept: a map and a key.</b><br>A colon before every list.'], 0, 'A colon comes after a whole sentence.', { c: ['Tzvi Hirsch', '<b>Zeidy kept two things, a map: and a key.</b><br>The colon goes in the list.'] }),
    So(RW, ['right', 'wrong'], [['First, we ate.', 0], ['First we, ate.', 1], ['We need two things: a pen and a pad.', 0], ['We need: a pen and a pad.', 1]], 'First: a comma after. A colon after a whole sentence.'),
    P(WR, '', ['We read the map, the paper, and the book.', 'We read the map the paper and the book.', 'We read, the map, the paper, and the book.'], 0, 'A comma after each one, and before and.'),
    T('Well we can try again.', ['Well'], TW, '<b>Well</b> opens it: <b>Well, we can try again.</b>'),
    F('Tap every one that is right.', ['The train left at 5:05.', 'The train left at 5,05.', 'No, I did not.', 'No I did not.', 'Pack two things: a cap and a coat.', 'Pack: a cap and a coat.'], ['The train left at 5:05.', 'No, I did not.', 'Pack two things: a cap and a coat.'], 'A time: a colon. No: a comma. A colon after a whole sentence.'),
    P(WR, '', ['We saw three names: Pollack, Benaim, and Turner.', 'We saw: Pollack, Benaim, and Turner.', 'We saw three names, Pollack: Benaim, and Turner.'], 0, 'A whole sentence, then the colon.'),
    T('First Zeidy opened the box.', ['First'], TW, '<b>First</b> opens it: <b>First, Zeidy opened the box.</b>'),
    P(WR, '', ['Shacharis is at 7:15.', 'Shacharis is at 7,15.', 'Shacharis is at: 7 15.'], 0, 'A time: <b>7:15</b>.'),
    P(WR, '', ['Yes, the key fits.', 'Yes the key fits.', 'Yes: the key fits.'], 0, '<b>Yes</b> opens it: a comma after.')
  ],
  done: { say: 'I can use commas and colons!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    made: 'Yehuda\'s plan', home: 'Say what time Shabbos starts. Where does the colon go?' }
});
