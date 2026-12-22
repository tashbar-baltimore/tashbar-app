/* v2/app/grammar/g5-23.js: Grammar Level 5, Lesson 23: Titles and the parts of a letter (MECH.L05.04). Seat GR-B (plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 27. Our own sentences (her rule).
   One step past Level 4, Lessons 37 and 39 (titles; the parts of a letter): he writes both in one letter to Zeidy.
   The rules taught (each checked against words that could break them):
   - A title: a capital on the first word, the last word and every big word; a, an, the, and, of, in, on, to, for stay small in the middle.
   - A letter: a comma after the greeting (Dear Zeidy,), after the closing (Your grandson,), and between the day and the year
     (December 22, 2026). Only the first word of a closing gets a capital.
   Break cases kept out: quotation marks and slanted letters (Lesson 31); a business letter (Dear Sir:); a small word that is not on
   the list (my, under, with: books differ); a comma after the year inside a sentence.
   Two-right test: title builds have the capital form of the small word (In, On) as the decoy; letter builds have a period or the
   capital form of the second word. tworight.js run.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Yehuda in the check.
   Builds on: Level 4, Lessons 37 and 39: titles and letters. Engine: gr-unit.js.
   Story: Book B4, the map in Zeidy's attic: Avrumi writes Zeidy a thank-you letter. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TC = 'Tap every word that needs a capital.', BT = 'Build the title.', GR8 = 'Write the greeting. Build it.', CL = 'Write the closing. Build it.',
  DT = 'Put the comma in the date. Build it.', MID = 'Sort the middle words of a title.', BN = ['capital', 'small'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-23', code: 'MECH.L05.04', shufPicks: true,
  skill: 'I can write titles and letters right.',
  builds: 'Level 4, Lessons 37 and 39: titles and letters',
  game: { game: 'case', skill: 'MECH.L05.04' },
  photos: [['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-ch5-box.webp', 'After Havdalah, Zeidy gives back the box']],
  hook: { label: 'Big or small?', title: 'Which title is right?',
    pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    pair: [{ text: 'the map in the attic' }, { text: '<b>The Map</b> in the <b>Attic</b>' }], point: 'The first, last and big words get capitals.',
    lines: ['the map in the attic', 'The Map in the Attic'] },
  hookb: P('Which greeting is right?', '', ['Dear Zeidy,', 'Dear Zeidy.', 'dear Zeidy,'], 0, 'Capitals on Dear and Zeidy. A comma after it.', { pay: 'Yes!' }),
  warm: [
    P('What is the subject?', 'The map of the harbor was old.', ['map', 'harbor', 'old'], 0, 'Cover <b>of the harbor</b>. The map was old.'),
    T('on sunday zeidy found the map.', ['on', 'sunday', 'zeidy'], TC, 'The first word, a day and a name.')
  ],
  teach: [
    { label: 'a title', title: 'Big words, small words', text: 'The Map in the Attic',
      steps: [['The first and last words: <b>The</b>, <b>Attic</b>.', [0, 4], 'hA'],
        ['A big word: <b>Map</b>.', [1], 'hB'],
        ['Small words in the middle: <b>in</b>, <b>the</b>.', [2, 3], 'hD']],
      end: 'Small in the middle: a, an, the, and, of, in, on, to, for.' },
    { label: 'a letter', title: 'Greeting and closing', text: 'Dear Zeidy, Your grandson, Avrumi',
      steps: [['The greeting: a comma after it.', [0, 1, 2], 'hA'],
        ['The closing: a comma after it.', [3, 4, 5], 'hB'],
        ['Only <b>Your</b> gets a capital.', [3], 'hD']],
      end: 'A comma after the greeting and the closing.' },
    { label: 'the date', title: 'The date', text: 'December 22, 2026',
      steps: [['The month and the day: <b>December 22</b>.', [0, 1], 'hA'],
        ['A comma, then the year.', [2, 3], 'hB']],
      end: 'A comma goes between the day and the year.' }
  ],
  we: [
    T('a map of the old harbor', ['a', 'map', 'old', 'harbor'], TC, '<b>A</b> is first. <b>Map, Old, Harbor</b> are big words. Of and the stay small.', { hint: 'Is it first? Is it a small word?' }),
    B('Dear Zeidy,', GR8, 'A capital on each word. A comma after it.', ['dear', 'zeidy', '.'], { low: false, show: S('dear zeidy'), hint: 'Zeidy is a name.' }),
    W('Who is right?', 'Which title is right?', ['Binyamin', '<b>A Letter for Zeidy</b><br>for stays small in the middle.'], ['Tzvi Hirsch', '<b>A Letter For Zeidy</b><br>Every word gets a capital.'], 0, 'for is a small word in the middle.', { c: ['Avrumi', '<b>a Letter for Zeidy</b><br>a is a small word.'], hint: 'Is the word in the middle?', pay: 'Binyamin got it!' }),
    So(MID, BN, [['map', 0], ['of', 1], ['key', 0], ['and', 1]], 'Map and key get capitals. Of and and stay small.', { show: S('The Map of Zeidy and the Key'), hint: 'Is it on the small list?' })
  ],
  levels: ['Level 1: titles', 'Level 2: letters', 'Level 3: the whole letter'],
  L1: [
    T('a key in an old box', ['a', 'key', 'old', 'box'], TC, '<b>A</b> is first. <b>Key, Old, Box</b> are big words. In and an stay small.'),
    So(MID, BN, [['ship', 0], ['to', 1], ['harbor', 0], ['for', 1]], 'Ship and harbor get capitals. To and for stay small.', { show: S('A Ship to the Harbor for Zeidy') }),
    B('The Map in the Attic', BT, 'In stays small in the middle.', ['In'], { low: false, show: S('the map in the attic') }),
    P('Which title is right?', '', ['Zeidy and the Old Map', 'Zeidy And the Old Map', 'Zeidy and The Old Map'], 0, 'And and the stay small in the middle.'),
    T('the story of a lost key', ['the', 'story', 'lost', 'key'], TC, '<b>The</b> is first. <b>Story, Lost, Key</b> are big words.')
  ],
  L2: [
    B('Dear Rabbi Gold,', GR8, 'Capitals on Dear and the name. A comma after it.', ['dear', 'rabbi', '.'], { low: false, show: S('dear rabbi gold') }),
    B('Your grandson,', CL, 'Only Your gets a capital. A comma after it.', ['your', 'Grandson', '.'], { low: false, show: S('your grandson') }),
    P('Which closing is right?', '', ['Your grandson,', 'Your Grandson,', 'Your grandson.'], 0, 'Only the first word gets a capital. A comma after it.'),
    B('Zeidy wrote on May 4, 1950.', DT, 'A comma between the day and the year.', [], { show: S('Zeidy wrote on May 4 1950.') }),
    P('Which date is right?', '', ['June 9, 1904', 'June, 9 1904', 'June 9 1904,'], 0, 'The comma goes between the day and the year.')
  ],
  L3: [
    T('with love, avrumi', ['with', 'avrumi'], TC, 'The first word of the closing, and the name. Love stays small.'),
    B('With thanks,', CL, 'Only With gets a capital. A comma after it.', ['with', 'Thanks'], { low: false, show: S('with thanks') }),
    P('Which greeting is right?', '', ['Dear Reb Akiva,', 'Dear reb Akiva,', 'Dear Reb Akiva.'], 0, 'Capitals on each word. A comma after it.'),
    T('one night in old baltimore', ['one', 'night', 'old', 'baltimore'], TC, '<b>One</b> is first. In stays small.')
  ],
  big: { label: 'Write the letter to Zeidy', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    lines: ['<b>Avrumi\'s letter, first try:</b>', 'December 22 2026 · dear zeidy · Thank you for the book the map of the harbor. · your Grandson'],
    steps: [
      B('December 22, 2026', 'Fix the date. Build it.', 'A comma between the day and the year.', ['.'], { from: 'December 22 2026', to: '*', pay: 'Fixed!' }),
      B('Dear Zeidy,', 'Fix the greeting. Build it.', 'Capitals on each word. A comma after it.', ['dear', 'zeidy'], { low: false, from: 'dear zeidy', to: '*' }),
      B('The Map of the Harbor', 'Fix the title. Build it.', 'Of and the stay small in the middle.', ['Of'], { low: false, from: 'the map of the harbor', to: '*' }),
      B('Your grandson,', 'Fix the closing. Build it.', 'Only Your gets a capital. A comma after it.', ['your', 'Grandson'], { low: false, from: 'your Grandson', to: '*' }),
      W('Who is right?', 'Which title is right?', ['Tzvi Hirsch', '<b>The Key and the Box</b><br>and, the: small in the middle.'], ['Yehuda', '<b>The Key And The Box</b><br>Every word gets a capital.'], 0, 'And and the stay small in the middle.', { c: ['Binyamin', '<b>the Key and the Box</b><br>the is always small.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Your Friend.</b>',
    opts: ['Friend stays small, and a comma goes after it.', 'Your stays small.', 'Nothing. It is right.'], right: 0,
    why: '<b>Your friend,</b> Only the first word gets a capital.', pay: 'You got it!',
    fix: B('Your friend,', CL, 'Only Your gets a capital. A comma after it.', ['your', 'Friend', '.'], { low: false }) },
  mixed: [
    P('What is the subject?', 'The key under the box was old.', ['key', 'box', 'was'], 0, 'Cover <b>under the box</b>. The key was old.'),
    P('Which one is a prepositional phrase?', '', ['in the attic', 'the attic', 'he ran up'], 0, '<b>in</b> starts it. <b>attic</b> ends it.'),
    P('Which one is right?', 'Six boys own the map.', ['the boys\' map', 'the boy\'s map', 'the boys map'], 0, 'Many owners that end in s: <b>boys\'</b>.'),
    P('Which one is right?', '', ['Is the map old?', 'Is the map old.', 'is the map old?'], 0, 'It asks: <b>?</b>')
  ],
  check: [
    T('a box for the attic', ['a', 'box', 'attic'], TC, '<b>A</b> is first, <b>Attic</b> is last. For and the stay small.'),
    B('Dear Shmuel,', GR8, 'Capitals on each word. A comma after it.', ['dear', '.'], { low: false, show: S('dear shmuel') }),
    So(MID, BN, [['boat', 0], ['in', 1], ['was', 0], ['an', 1]], 'Boat and was get capitals. In and an stay small.', { show: S('The Boat Was in an Old Harbor') }),
    W('Who is right?', 'Which closing is right?', ['Yehuda', '<b>Your friend,</b><br>Only the first word gets a capital.'], ['Binyamin', '<b>Your Friend,</b><br>Both words get a capital.'], 0, 'Only the first word of a closing gets a capital.', { c: ['Tzvi Hirsch', '<b>Your friend.</b><br>A closing ends with a period.'] }),
    P('Which date is right?', '', ['March 3, 2026', 'March, 3 2026', 'March 3 2026,'], 0, 'The comma goes between the day and the year.'),
    B('The Key on the Map', BT, 'On stays small in the middle.', ['On'], { low: false, show: S('the key on the map') }),
    T('the gift of a red box', ['the', 'gift', 'red', 'box'], TC, '<b>The</b> is first. <b>Gift, Red, Box</b> are big words.'),
    B('Your student,', CL, 'Only Your gets a capital. A comma after it.', ['your', 'Student'], { low: false, show: S('your student') }),
    P('Which title is right?', '', ['A Trip to the Harbor', 'A Trip To the Harbor', 'A trip to the Harbor'], 0, 'To and the stay small in the middle.'),
    B('Zeidy came home on June 9, 1950.', DT, 'A comma between the day and the year.', [], { show: S('Zeidy came home on June 9 1950.') }),
    T('with thanks, yehuda', ['with', 'yehuda'], TC, 'The first word of the closing, and the name.'),
    P('Which greeting is right?', '', ['Dear Rabbi Gold,', 'Dear rabbi Gold,', 'Dear Rabbi Gold.'], 0, 'Capitals on each word. A comma after it.')
  ],
  done: { say: 'I can write titles and letters right!', pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Taping the key back under the box in the attic',
    made: 'Avrumi\'s letter to Zeidy', home: 'Write a short letter to someone at home. Check the commas.' }
});
