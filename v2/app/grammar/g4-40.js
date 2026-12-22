/* v2/app/grammar/g4-40.js: Grammar Level 4, Lesson 40: Letters: date, greeting, closing, commas (MECH.L04.06). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own letter (her rule).
   The rules taught (checked against cases that could break them):
   - The greeting starts with Dear, gets a capital on each word, and ends with a comma: Dear Ranger Morales,
   - The closing gets a capital on its first word only, and ends with a comma: Your thankful camper,
   - The date: the month, the day, a comma, then the year: July 9, 2026
   Two-right test: a colon after a business greeting (Dear Sir:) is never a choice; the date written the other way (9 July 2026)
   is never a choice; every closing in a pick has two or more words, so "only the first word" is what decides it.
   No sorts: the sort kind shows a card with no end mark in small letters (Dear would show as dear).
   Builds on: Level 4, Lesson 39: abbreviations.
   Engine: gr-unit.js. Story: Book B2, Lost on Ridge Trail (Avrumi writes to thank Ranger Morales and Scout). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var WR = 'Which one is right?';
var PM = 'Put in the right mark.';
var BL = 'Build it. Watch the capitals and the comma.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-40', code: 'MECH.L04.06',
  skill: 'I can write the parts of a letter.',
  builds: 'Level 4, Lesson 39: abbreviations',
  game: { game: 'switch-yard', skill: 'MECH.L04.06' },
  alt: {},
  photos: [['/pics/core-c45-b2-ch10.webp', 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap'], ['/pics/core-c45-b2-ch8.webp', 'Scout the search dog licks Tzvi Hirsch; the ranger arrives'], ['/pics/core-c45-b2-ch6-wide.webp', 'The white stone arrow on the bare slab, the orange poncho on the big rock']],
  hook: { label: 'Letters', title: 'A thank-you <em>letter</em>',
    pic: '/pics/core-c45-b2-ch8.webp', alt: 'Scout the search dog licks Tzvi Hirsch; the ranger arrives',
    pair: [{ text: 'Dear Ranger Morales<b>,</b>' }, { text: 'Your thankful camper<b>,</b>' }], point: 'A letter opens with a greeting and ends with a closing. Each ends with a comma.',
    lines: ['Dear Ranger Morales,', 'Your thankful camper,', 'Today: the parts of a letter.'] },
  hookb: P(WR, '', ['Dear Ranger Morales,', 'Dear Ranger Morales.', 'dear Ranger Morales,'], 0, 'A capital on Dear, and a comma: <b>Dear Ranger Morales,</b>', { pay: 'Dear Ranger Morales,' }),
  warm: [
    P('Which is the short way to write it?', '<b>Doctor</b>', ['dr.', 'Dr.', 'Dr'], 1, 'A capital and a period: <b>Dr.</b>'),
    P('What does St. stand for?', '', ['Street', 'Stone', 'Stop'], 0, '<b>St.</b> is Street.')
  ],
  teach: [
    { label: 'the greeting', title: 'The greeting ends with a <em>comma</em>.', text: 'Dear Ranger Morales,',
      steps: [['<b>Dear</b> starts it, with a capital.', [0], 'hA'], ['A comma ends it.', [3], 'hB']],
      end: 'Greeting: Dear, the name, then a comma.' },
    { label: 'the closing', title: 'The closing: <em>one</em> capital.', text: 'Your thankful camper,',
      steps: [['Only the first word gets a capital.', [0], 'hA'], ['A comma ends it.', [3], 'hB'], ['Then he signs his name under it.', []]],
      end: 'Closing: a capital on the first word only, then a comma.' },
    { label: 'the date', title: 'The date: a comma before the <em>year</em>.', text: 'July 9, 2026',
      steps: [['<b>July 9</b>: the month and the day.', [0, 1], 'hA'], ['A comma, then the year.', [2], 'hB']],
      end: 'Date: the month, the day, a comma, then the year.' }
  ],
  we: [
    P(WR, '', ['Your friend,', 'Your Friend,', 'your friend,'], 0, 'Only the first word: <b>Your friend,</b>', { hint: 'Only the first word gets a capital.' }),
    P(WR, '', ['July, 9 2026', 'July 9, 2026', 'July 9 2026,'], 1, 'The comma goes before the year: <b>July 9, 2026</b>', { hint: 'Where does the year start?' }),
    T('dear zeidy, your grandson,', ['dear', 'zeidy', 'your'], 'Tap the 3 words that need a capital.', 'Every word of the greeting: <b>Dear Zeidy,</b> Only the first word of the closing: <b>Your grandson,</b>'),
    W('Who is right?', '<b>Which closing is right?</b>', ['Binyamin', 'With thanks,<br>Only the first word gets a capital.'], ['Dovid', 'With Thanks,<br>Every word gets a capital.'], 0, 'Only the first word: <b>With thanks,</b> A closing ends with a comma, not a period.', { c: ['Avrumi', 'With thanks.<br>A closing ends with a period.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: greeting and closing', 'Level 2: the date', 'Level 3: build it'],
  L1: [
    P(WR, '', ['Dear Zeidy.', 'Dear Zeidy,', 'dear Zeidy,'], 1, 'A capital and a comma: <b>Dear Zeidy,</b>'),
    P(WR, '', ['Your grandson,', 'Your Grandson,', 'Your grandson.'], 0, 'Only the first word, then a comma: <b>Your grandson,</b>'),
    P(WR, '', ['Dear reb Akiva,', 'Dear Reb Akiva,', 'Dear Reb Akiva.'], 1, 'Every word of the greeting, then a comma: <b>Dear Reb Akiva,</b>'),
    P(WR, '', ['Your Camper,', 'your camper,', 'Your camper,'], 2, 'Only the first word: <b>Your camper,</b>'),
    P(WR, '', ['Love Always,', 'Love always,', 'love always,'], 1, 'Only the first word: <b>Love always,</b>'),
    P(WR, '', ['Thank You Again,', 'Thank you again,', 'thank you again,'], 1, 'Only the first word: <b>Thank you again,</b>'),
    T('dear ranger morales, your thankful camper,', ['dear', 'ranger', 'morales', 'your'], 'Tap the 4 words that need a capital.', 'Every word of the greeting: <b>Dear Ranger Morales,</b> Only the first word of the closing: <b>Your thankful camper,</b>', { mark: 'find', hint: 'Greeting: every word. Closing: only the first word.' }),
    T('Your Thankful Camper,', ['Thankful', 'Camper'], 'Tap the 2 words that should start small.', 'A closing has a capital on its first word only: <b>Your thankful camper,</b>', { mark: 'fix', hint: 'A closing: only the first word gets a capital.' }),
    P(PM, '<b>Dear Zeidy___</b>', [',', '.', '!'], 0, 'A greeting ends with a comma: <b>Dear Zeidy,</b>', { hint: 'How does a greeting end?' }),
    P(PM, '<b>Your grandson___</b>', ['.', ',', '!'], 1, 'A closing ends with a comma: <b>Your grandson,</b>', { hint: 'How does a closing end?' })
  ],
  L2: [
    P(WR, '', ['June 5, 2026', 'June, 5 2026', 'June 5 2026,'], 0, '<b>June 5, 2026</b>: the comma before the year.'),
    P(WR, '', ['august 1, 2026', 'August 1, 2026', 'August 1 2026'], 1, '<b>August 1, 2026</b>: a capital and a comma.'),
    P('Where does the comma go?', '<b>March 3 2026</b>', ['after March', 'after 3', 'after 2026'], 1, 'Before the year: <b>March 3, 2026</b>'),
    P(WR, '', ['May 20 2026', 'May, 20, 2026', 'May 20, 2026'], 2, '<b>May 20, 2026</b>'),
    P('Where does the comma go?', '<b>Your friend Avrumi</b>', ['after Your', 'after friend', 'after Avrumi'], 1, 'The closing ends with a comma: <b>Your friend,</b> then his name.'),
    P(WR, '', ['April 7, 2026', 'april 7, 2026', 'April, 7 2026'], 0, '<b>April 7, 2026</b>'),
    P(PM, '<b>March 3___ 2026</b>', [',', '.', ':'], 0, 'A comma goes between the day and the year: <b>March 3, 2026</b>', { hint: 'What goes between the day and the year?' }),
    B('October 12, 2026', 'Build the date.', 'The month with a capital, the day, a comma, the year.', ['.'], { show: S('october 12 2026') }),
    B('June 5, 2026', 'Build the date.', 'The month with a capital, the day, a comma, the year.', ['.'], { show: S('june 5 2026') }),
    P(PM, '<b>July 9___ 2026</b>', [':', ',', '.'], 1, 'A comma goes between the day and the year: <b>July 9, 2026</b>', { hint: 'What goes between the day and the year?' })
  ],
  L3: [
    B('Dear Zeidy,', BL, 'A capital on each word, then a comma.', ['.'], { show: S('dear zeidy') }),
    B('Your grandson,', BL, 'Only the first word, then a comma.', ['Grandson'], { show: S('your grandson') }),
    B('July 9, 2026', 'Build the date.', 'The month, the day, a comma, the year.', ['.'], { show: S('july 9 2026') }),
    B('Dear Ranger Morales,', BL, 'A capital on each word, then a comma.', ['.'], { show: S('dear ranger morales') }),
    B('Your thankful camper,', BL, 'Only the first word, then a comma.', ['Camper'], { show: S('your thankful camper') }),
    B('With thanks,', BL, 'Only the first word, then a comma.', ['Thanks'], { show: S('with thanks') })
  ],
  big: { label: 'Write the thank-you letter', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    lines: ['<b>Avrumi\'s letter:</b>', 'july 9 2026', 'dear ranger morales.', 'Thank you for finding us. Please give Scout a pat from us.', 'Your Thankful Camper.', 'Avrumi'],
    steps: [
      B('July 9, 2026', 'Fix the date. Build it.', 'The month, the day, a comma, the year.', ['.'], { from: 'july 9 2026', to: '*' }),
      B('Dear Ranger Morales,', 'Fix the greeting. Build it.', 'A capital on each word, then a comma.', ['.'], { from: 'dear ranger morales.', to: '*' }),
      P('Which line is the closing?', '', ['Your Thankful Camper.', 'dear ranger morales.', 'july 9 2026'], 0, 'The closing comes at the end, just before his name.', { pay: 'The closing!' }),
      B('Your thankful camper,', 'Fix the closing. Build it.', 'Only the first word, then a comma.', ['Thankful'], { from: 'Your Thankful Camper.', to: '*' }),
      P('Where does he sign his name?', '', ['under the closing', 'before the greeting', 'next to the date'], 0, 'He signs <b>under the closing</b>: Your thankful camper, then Avrumi.', { to: 'Avrumi' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Your Best Friend,</b>',
    opts: ['Only the first word gets a capital.', 'It needs a period, not a comma.', 'Nothing is wrong with it.'], right: 0,
    why: 'Only the first word: <b>Your best friend,</b>', pay: 'Your best friend,',
    fix: B('Your best friend,', 'Fix it. Build it.', 'Only the first word, then a comma.', ['Best']) },
  mixed: [
    P('Which is the short way to write it?', '<b>Monday</b>', ['Mon.', 'mon.', 'Mo'], 0, 'A capital and a period: <b>Mon.</b>'),
    P('Which title is right?', '', ['Scout and the Ranger', 'Scout And The Ranger', 'scout and the ranger'], 0, 'And and the stay small.'),
    P('Which words go inside the marks?', '<b>Thank you, said Avrumi.</b>', ['Thank you', 'said Avrumi', 'you, said'], 0, 'His words: <b>“Thank you,” said Avrumi.</b>')
  ],
  check: [
    P(WR, '', ['Dear Abba,', 'Dear Abba.', 'dear Abba,'], 0, '<b>Dear Abba,</b>'),
    P(WR, '', ['Your Son,', 'Your son,', 'your son,'], 1, 'Only the first word: <b>Your son,</b>'),
    P(WR, '', ['May 4 2026', 'May 4, 2026', 'May, 4 2026'], 1, '<b>May 4, 2026</b>'),
    P('Where does the comma go?', '<b>Dear Ranger Morales</b>', ['after Dear', 'after Ranger', 'after Morales'], 2, 'A greeting ends with a comma: <b>Dear Ranger Morales,</b>'),
    T('dear reb akiva, your talmid,', ['dear', 'reb', 'akiva', 'your'], 'Tap the 4 words that need a capital.', 'Every word of the greeting: <b>Dear Reb Akiva,</b> Only the first word of the closing: <b>Your talmid,</b>'),
    W('Who is right?', '<b>Which closing is right?</b>', ['Dovid', 'Your Thankful Talmid,<br>Every word gets a capital.'], ['Yehuda', 'Your thankful talmid.<br>A closing ends with a period.'], 2, 'Only the first word, then a comma: <b>Your thankful talmid,</b>', { c: ['Avrumi', 'Your thankful talmid,<br>Only the first word, then a comma.'] }),
    B('Dear Reb Akiva,', BL, 'A capital on each word, then a comma.', ['.'], { show: S('dear reb akiva') }),
    B('Your friend,', BL, 'Only the first word, then a comma.', ['Friend'], { show: S('your friend') }),
    B('August 2, 2026', 'Build the date.', 'The month, the day, a comma, the year.', ['.'], { show: S('august 2 2026') }),
    P(WR, '', ['Thank You,', 'thank you,', 'Thank you,'], 2, 'Only the first word: <b>Thank you,</b>'),
    P('Where does he sign his name?', '', ['next to the greeting', 'under the closing', 'above the date'], 1, 'He signs <b>under the closing</b>.'),
    P(WR, '', ['Dear Ranger Morales,', 'Dear ranger Morales,', 'Dear Ranger Morales'], 0, '<b>Dear Ranger Morales,</b>'),
    T('With Many Thanks,', ['Many', 'Thanks'], 'Tap the 2 words that should start small.', 'Only the first word of a closing: <b>With many thanks,</b>', { mark: 'fix' })
  ],
  done: { say: 'I can write a letter!', pic: '/pics/core-c45-b2-ch6-wide.webp', alt: 'The white stone arrow on the bare slab, the orange poncho on the big rock',
    made: 'Avrumi\'s thank-you letter', home: 'Write a short thank-you letter to someone at home.' }
});
