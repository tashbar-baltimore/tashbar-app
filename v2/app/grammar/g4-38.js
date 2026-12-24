/* v2/app/grammar/g4-38.js: Grammar Level 4, Lesson 38: Titles (MECH.L04.04). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own made-up titles (her rule).
   The rules taught (checked against cases that could break them):
   - In a title, the first word and every big word get a capital: The Lost Red Cap.
   - Small words stay small inside a title: a, an, the, and, but, or, of, in, on, to, for, at.
   - The first word always gets a capital, even a small one: A Night on the Ledge.
   Two-right test: style books differ on longer small words (with, from, under, into) and on short verbs (is, are), so no title
   here has one; underline or slanted letters for a book title is never asked. A title in a tap never has the same word twice.
   No end mark on a title (they are names, not sentences).
   Builds on: Level 4, Lesson 37: quotation marks.
   Engine: gr-unit.js. Story: Book B2, Lost on Ridge Trail (the bunk names its stories). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var WT = 'Which title is right?';
var TC = 'Tap the words that need a capital.';
var BT = 'Build the title. Watch the capitals.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-38', shufPicks: true, code: 'MECH.L04.04',
  skill: 'I can write a title with the right capitals.',
  builds: 'Level 4, Lesson 37: quotation marks',
  game: { game: 'switch-yard', skill: 'MECH.L04.04' },
  alt: {},
  photos: [['/pics/core-c45-b2-cover.webp', 'Two boys on a mountain rock at dawn, an orange poncho, a white stone arrow'], ['/pics/core-c45-b2-ch10.webp', 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap'], ['/pics/core-c45-b2-ch6.webp', 'Building a giant arrow of white stones at dawn']],
  hook: { label: 'Titles', title: 'Name the <em>story</em>.',
    pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    pair: [{ text: 'the lost red cap' }, { text: '<b>The Lost Red Cap</b>' }], point: 'A title gets capitals on its big words.',
    lines: ['the lost red cap', 'The Lost Red Cap', 'Today: capitals in a title.'] },
  hookb: P(WT, '', ['The Lost Red Cap', 'The lost red cap', 'the lost red cap'], 0, 'Big words get capitals: <b>The Lost Red Cap</b>.', { pay: 'A real title!' }),
  warm: [
    P('What goes after his words?', '<b>“Can we rest___” asked Tzvi.</b>', [',', '.', '?'], 2, 'He asks: a question mark.'),
    P('Which words go inside the quotation marks?', '<b>Stay here, said Avrumi.</b>', ['Stay here', 'said Avrumi', 'here, said'], 0, 'His words: <b>“Stay here,” said Avrumi.</b>')
  ],
  teach: [
    { label: 'big words', title: 'Big words get <em>capitals</em>.', text: 'The Lost Red Cap',
      steps: [['The first word: a capital.', [0], 'hA'], ['<b>Lost, Red, Cap</b>: big words get capitals.', [1, 2, 3], 'hB']],
      end: 'A title: a capital on the first word and every big word.' },
    { label: 'small words', title: 'Small words stay <em>small</em>.', text: 'Lost on the Trail',
      steps: [['The words <b>on</b> and <b>the</b> are small.', [1, 2], 'hD'], ['Inside a title they stay small.', []]],
      end: 'Small words: a, an, the, and, but, or, of, in, on, to, for, at.' },
    { label: 'first word', title: 'The first word: <em>always</em> a capital.', text: 'A Night on the Ledge',
      steps: [['<b>A</b> is a small word.', [0], 'hA'], ['But it is first, so it gets a capital.', []], ['Inside, <b>on</b> and <b>the</b> stay small.', [2, 3], 'hD']],
      end: 'The first word always gets a capital.' }
  ],
  we: [
    P(WT, '', ['A drone in the fog', 'A Drone in the Fog', 'A Drone In The Fog'], 1, 'Big words get capitals, small words stay small: <b>A Drone in the Fog</b>.', { hint: 'In and the are small words.' }),
    T('lost on ridge trail', ['lost', 'ridge', 'trail'], TC, 'First and big words: <b>Lost on Ridge Trail</b>.', { hint: 'On is a small word.' }),
    P('Which word stays small?', '<b>Scout Finds a Cap</b>', ['Finds', 'a', 'Cap'], 1, '<b>a</b> is a small word inside the title.'),
    W('Who is right?', '<b>Which title is right?</b>', ['Yehuda', 'A Night on the Ledge<br>On and the are small words.'], ['Dovid', 'A Night On The Ledge<br>Every word gets a capital.'], 0, 'On and the stay small: <b>A Night on the Ledge</b>. Not every word gets a capital, and a title is not all small.', { c: ['Avrumi', 'a night on the ledge<br>A title needs no capitals.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: which title is right?', 'Level 2: tap the capitals', 'Level 3: build the title'],
  L1: [
    P(WT, '', ['The Arrow of White Stones', 'The Arrow Of White Stones', 'The arrow of white stones'], 0, '<b>The Arrow of White Stones</b>: of stays small.'),
    P(WT, '', ['Scout and the ranger', 'Scout And The Ranger', 'Scout and the Ranger'], 2, '<b>Scout and the Ranger</b>: and, the stay small.'),
    P(WT, '', ['Rain on the Mountain', 'Rain On the Mountain', 'rain on the Mountain'], 0, '<b>Rain on the Mountain</b>.'),
    P(WT, '', ['The Night we Saw the Dipper', 'The Night We Saw the Dipper', 'The night We saw the Dipper'], 1, '<b>We</b> and <b>Saw</b> are big words: <b>The Night We Saw the Dipper</b>.'),
    P(WT, '', ['Home For Shabbos', 'home for Shabbos', 'Home for Shabbos'], 2, '<b>Home for Shabbos</b>: for stays small.'),
    P(WT, '', ['A Deer at the Camp', 'a Deer at the Camp', 'A Deer At The Camp'], 0, '<b>A Deer at the Camp</b>: A is first.')
  ],
  L2: [
    T('a map of the trail', ['a', 'map', 'trail'], TC, '<b>A Map of the Trail</b>: A is first.'),
    T('scout and the red cap', ['scout', 'red', 'cap'], TC, '<b>Scout and the Red Cap</b>.'),
    T('two boys and a dog', ['two', 'boys', 'dog'], TC, '<b>Two Boys and a Dog</b>.'),
    T('a fire at the camp', ['a', 'fire', 'camp'], TC, '<b>A Fire at the Camp</b>: A is first.'),
    T('rain for three days', ['rain', 'three', 'days'], TC, '<b>Rain for Three Days</b>: for stays small.'),
    T('the cold dark night', ['the', 'cold', 'dark', 'night'], TC, '<b>The Cold Dark Night</b>: The is first.')
  ],
  L3: [
    B('The Lost Red Cap', BT, 'Big words get capitals: <b>The Lost Red Cap</b>.', ['red'], { show: S('the lost red cap') }),
    B('Lost on Ridge Trail', BT, 'On stays small: <b>Lost on Ridge Trail</b>.', ['On'], { show: S('lost on ridge trail') }),
    B('A Night on the Ledge', BT, 'A is first; on and the stay small.', ['On'], { show: S('a night on the ledge'), alt: ['The Night on a Ledge'] }),
    B('Scout and the Ranger', BT, 'And and the stay small.', ['And'], { show: S('scout and the ranger'), alt: ['The Ranger and Scout'] }),
    B('The Arrow of White Stones', BT, 'Of stays small.', ['Of'], { show: S('the arrow of white stones') }),
    B('Home for Shabbos', BT, 'For stays small.', ['For'], { show: S('home for shabbos') })
  ],
  big: { label: 'Fix the story titles', pic: '/pics/core-c45-b2-ch6.webp', alt: 'Building a giant arrow of white stones at dawn',
    lines: ['<b>Bunk Daled\'s story titles:</b>', 'the storm on ridge trail', 'The Dog And The Drone', 'a fire At the camp'],
    steps: [
      T('the storm on ridge trail', ['the', 'storm', 'ridge', 'trail'], TC, '<b>The Storm on Ridge Trail</b>: on stays small.', { pay: 'All four!' }),
      B('The Storm on Ridge Trail', 'Fix the first title. Build it.', 'On stays small.', ['On'], { from: 'the storm on ridge trail', to: '*' }),
      P(WT, '<b>The Dog And The Drone</b>', ['The Dog and the Drone', 'The Dog And The Drone', 'The dog and the drone'], 0, 'And and the stay small inside: <b>The Dog and the Drone</b>.', { to: 'The Dog and the Drone' }),
      B('A Fire at the Camp', 'Fix the last title. Build it.', 'A is first; at and the stay small.', ['At'], { from: 'a fire At the camp', to: '*', alt: ['The Fire at a Camp'] }),
      B('Two Boys and a Dog', 'Add a title. Build it.', 'And and a stay small.', ['And'], { to: '*', show: S('two boys and a dog') })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>The Night On The Ledge</b>',
    opts: ['On and the are small words. Keep them small.', 'Night should be small.', 'Nothing is wrong with it.'], right: 0,
    why: 'Small words stay small inside: <b>The Night on the Ledge</b>.', pay: 'Small words!',
    fix: B('The Night on the Ledge', 'Fix it. Build it.', 'On and the stay small.', ['On']) },
  mixed: [
    P('What goes after his words?', '<b>Avrumi said, “The rain stopped___”</b>', ['.', '?', ','], 0, 'Said came first, and he tells: a period.'),
    P('Which one needs a comma?', '', ['Tzvi look at this.', 'Tzvi looked at this.', 'Tzvi saw this.'], 0, 'We talk to Tzvi: <b>Tzvi, look at this.</b>'),
    P('What goes after his words?', '<b>“We need a plan___” said Tzvi.</b>', [',', '.', '?'], 0, 'Said comes after: a comma.')
  ],
  check: [
    P(WT, '', ['The Big Storm', 'The big storm', 'the Big Storm'], 0, '<b>The Big Storm</b>.'),
    P(WT, '', ['Lost In The Rain', 'Lost in the Rain', 'lost in the rain'], 1, '<b>Lost in the Rain</b>: in and the stay small.'),
    P(WT, '', ['A Hawk and a Deer', 'A hawk and a deer', 'a Hawk And a Deer'], 0, '<b>A Hawk and a Deer</b>: and, a stay small.'),
    T('a light on the hill', ['a', 'light', 'hill'], TC, '<b>A Light on the Hill</b>: A is first.'),
    T('scout finds the cap', ['scout', 'finds', 'cap'], TC, '<b>Scout Finds the Cap</b>: the stays small.'),
    P('Which word stays small?', '<b>The Boys of Bunk Daled</b>', ['Boys', 'of', 'Bunk'], 1, '<b>of</b> is a small word inside the title.'),
    B('The White Stone Arrow', BT, 'Every word here is big.', ['white'], { show: S('the white stone arrow') }),
    B('Rain on the Mountain', BT, 'On and the stay small.', ['On'], { show: S('rain on the mountain') }),
    W('Who is right?', '<b>Which title is right?</b>', ['Yehuda', 'Home For Shabbos<br>For is a big word.'], ['Dovid', 'Home for Shabbos<br>For is a small word.'], 1, 'For stays small: <b>Home for Shabbos</b>. The first word, Home, still gets a capital.', { c: ['Binyamin', 'home for Shabbos<br>Only names get capitals.'] }),
    P(WT, '', ['A Dog Named Scout', 'A dog named Scout', 'a Dog Named Scout'], 0, '<b>A Dog Named Scout</b>.'),
    T('the ranger and the dog', ['ranger', 'dog'], 'Tap the 2 big words after the first.', 'Big words: <b>Ranger, Dog</b>.'),
    B('A Map of Ridge Trail', BT, 'A is first; of stays small.', ['Of'], { show: S('a map of ridge trail') })
  ],
  done: { say: 'I can write a title!', pic: '/pics/core-c45-b2-cover.webp', alt: 'Two boys on a mountain rock at dawn, an orange poncho, a white stone arrow',
    made: 'Bunk Daled\'s story titles, fixed', home: 'Write the title of a story about your week.' }
});
