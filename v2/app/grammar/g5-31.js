/* v2/app/grammar/g5-31.js: Grammar Level 5, Lesson 31: Titles and product names (MECH.L05.05). Seat G5-TAIL (plan grammar-3L3-G5D-PLAN.md, rows of seat GR-B split 2026-12-22).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 37. Our own sentences (her rule).
   One step past g5-23 (capitals in a title): now the title gets its marks too, and a product name gets its capital.
   The rules taught (each checked against words that could break them):
   - A short work (a song, a short story, a chapter, a poem) goes in quotation marks: the song "Light the Lamp".
   - A long work (a book, a magazine, a newspaper) is written in slanted letters (italics): the book <i>Ships of the Old Harbor</i>.
   - A product name: a capital on the brand name, not on the plain word after it (Sea Breeze soap, Crunchy Oats cereal).
   Break cases kept out: underlining by hand; a long poem (italics); where the period goes after a closing mark (Level 6, g6-38);
   sefarim names; real titles and real brands (every title and brand here is made up).
   Two-right test: no builds with marks (the tiles cannot hold a mark alone); the marks are chosen in sorts, picks and the note.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Avrumi in the check.
   Builds on: g5-23: titles and letters. Engine: gr-unit.js. Grade 6 (g6-38) takes it further with the end marks.
   Story: Book B4, the map in Zeidy's attic: Yehuda writes the list for the history fair. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var HOW = 'How do you show it?', MK = ['quotation marks', 'slanted letters', 'no marks'], SL = 'Short work or long work?',
  SLB = ['quotation marks', 'slanted letters'], TC = 'Tap every word that needs a capital.', RT = 'Which one is right?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-31', code: 'MECH.L05.05', shufPicks: true,
  skill: 'I can mark titles and product names.',
  builds: 'g5-23: titles and letters',
  game: { game: 'case', skill: 'MECH.L05.05' },
  photos: [['/pics/core-c45-b4-ch3-microfilm.webp', 'Reading a 1904 newspaper on microfilm'], ['/pics/core-c45-b4-ch4-archive.webp', 'The archivist opens a water-stained minute book']],
  hook: { label: 'Short or long?', title: 'Which title is a whole book?',
    pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'Reading a 1904 newspaper on microfilm',
    pair: [{ text: 'the song “Light the Lamp”' }, { text: 'the book <i>Ships of the Old Harbor</i>' }], point: 'A short work gets marks. A long work gets slanted letters.',
    lines: ['the song “Light the Lamp”', 'the book Ships of the Old Harbor'] },
  hookb: P(HOW, S('a song: Light the Lamp'), MK, 0, 'A song is short: <b>quotation marks</b>.', { pay: 'Yes!' }),
  warm: [
    T('a key for the attic', ['a', 'key', 'attic'], 'It is a title. ' + TC, 'The first word and the big words. For and the stay small.'),
    P('Which word is the linking verb?', S('The old map looked torn.'), ['looked', 'torn', 'the map'], 0, 'The map was torn. <b>looked</b> links.')
  ],
  teach: [
    { label: 'short works', title: 'Quotation marks', text: 'We sang the song “Light the Lamp.”',
      steps: [['A song is short.', [3], 'hA'],
        ['Its name goes in quotation marks.', [4, 5, 6, 7, 8, 9], 'hB']],
      end: 'Song, short story, chapter, poem: quotation marks.' },
    { label: 'long works', title: 'Slanted letters', vs: 'We read the book <i>Ships of the Old Harbor</i>.', text: 'Zeidy reads The Harbor Times.',
      steps: [['A newspaper is a long work.', [2, 3, 4], 'hA'],
        ['In print it is slanted: <i>The Harbor Times</i>.', [2, 3, 4], 'hB']],
      end: 'Book, magazine, newspaper: slanted letters.' },
    { label: 'products', title: 'The brand gets the capital', text: 'Zeidy bought Sea Breeze soap.',
      steps: [['<b>Sea Breeze</b> is the brand. Capitals.', [2, 3], 'hA'],
        ['<b>soap</b> is a plain word. Small.', [4], 'hB']],
      end: 'Capital on the brand, not on the thing.' }
  ],
  we: [
    So(SL, SLB, [['a song', 0], ['a book', 1], ['a chapter', 0], ['a newspaper', 1]], 'Short works: <b>marks</b>. Long works: <b>slanted letters</b>.', { hint: 'Is it a whole book, or part of one?' }),
    T('we ate crunchy oats cereal.', ['we', 'crunchy', 'oats'], TC, 'The first word and the brand. <b>cereal</b> stays small.', { hint: 'The brand is Crunchy Oats. Cereal is the thing.' }),
    W('Who is right?', S('the chapter The Lost Key'), ['Binyamin', '<b>Quotation marks.</b><br>A chapter is short.'], ['Yehuda', '<b>Slanted letters.</b><br>A chapter is in a book.'], 0, 'A chapter is part of a book. It is short: <b>quotation marks</b>.', { c: ['Avrumi', '<b>No marks.</b><br>Capitals are enough.'], hint: 'Is a chapter a whole book?', pay: 'Binyamin got it!' }),
    P(RT, '', ['Yehuda read the chapter “The Lost Key.”', 'Yehuda read the chapter <i>“The Lost Key.”</i>', 'Yehuda read the chapter The Lost Key.'], 0, 'A chapter: <b>quotation marks</b> only.')
  ],
  levels: ['Level 1: short or long', 'Level 2: marks or slant', 'Level 3: product names'],
  L1: [
    So(SL, SLB, [['a short story', 0], ['a magazine', 1], ['a poem', 0], ['a book', 1]], 'Short works: <b>marks</b>. Long works: <b>slanted letters</b>.'),
    P(HOW, S('a book: Ships of the Old Harbor'), MK, 1, 'A book is long: <b>slanted letters</b>.'),
    F('Which ones get quotation marks? Tap each one.', ['a song', 'a book', 'a chapter', 'a poem', 'a newspaper'], ['a song', 'a chapter', 'a poem'], 'Short works: a song, a chapter, a poem.'),
    P(HOW, S('a poem: The Old Lighthouse'), MK, 0, 'A poem is short: <b>quotation marks</b>.')
  ],
  L2: [
    P(RT, '', ['Nosson reads the magazine <i>Young Sailor</i>.', 'Nosson reads the magazine “Young Sailor”.', 'Nosson reads the magazine young sailor.'], 0, 'A magazine is long: <b>slanted letters</b>.'),
    So('Written right or wrong?', ['right', 'wrong'], [['the song “Light the Lamp”', 0], ['the book “Old Ships”', 1], ['the paper <i>The Harbor Times</i>', 0], ['the chapter <i>At Sea</i>', 1]], 'Marks for short works. Slanted letters for long ones.'),
    P(RT, '', ['We sang “Home by Shabbos.”', 'We sang the song <i>Home by Shabbos</i>.', 'We sang Home by Shabbos.'], 0, 'A song is short: <b>quotation marks</b>.'),
    F('Which ones get slanted letters? Tap each one.', ['a magazine', 'a song', 'a newspaper', 'a book', 'a chapter'], ['a magazine', 'a newspaper', 'a book'], 'Long works: a magazine, a newspaper, a book.')
  ],
  L3: [
    T('zeidy uses sea breeze soap.', ['zeidy', 'sea', 'breeze'], 'Tap every word that needs a capital. The brand is Sea Breeze.',  'The first word, a name and the brand. <b>soap</b> stays small.'),
    P(RT, '', ['a box of Shine Bright crayons', 'a box of Shine Bright Crayons', 'a box of shine bright crayons'], 0, 'Capitals on the brand. <b>crayons</b> stays small.'),
    T('we packed sunny day juice.', ['we', 'sunny', 'day'], 'Tap every word that needs a capital. The brand is Sunny Day.',  'The first word and the brand. <b>juice</b> stays small.'),
    So('Capital or small?', ['capital', 'small'], [['Crunchy', 0], ['cereal', 1], ['Breeze', 0], ['soap', 1]], 'The brand gets capitals. The plain thing stays small.'),
    P(HOW, S('Sea Breeze soap'), MK, 2, 'A product name: capitals on the brand, <b>no marks</b>.')
  ],
  big: { label: 'Fix the list for the history fair', pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The archivist opens a water-stained minute book',
    lines: ['<b>Yehuda\'s list, first try:</b>', 'the paper The Harbor Times · the chapter The Key · the song Light the Lamp · we bought bright flame oil'],
    steps: [
      P(HOW, S('the paper The Harbor Times'), MK, 1, 'A newspaper is long: <b>slanted letters</b>.', { from: 'the paper The Harbor Times', to: 'the paper <i>The Harbor Times</i>', pay: 'On the list!' }),
      P(HOW, S('the chapter The Key'), MK, 0, 'A chapter is short: <b>quotation marks</b>.', { from: 'the chapter The Key', to: 'the chapter “The Key”' }),
      P(HOW, S('the song Light the Lamp'), MK, 0, 'A song is short: <b>quotation marks</b>.', { from: 'the song Light the Lamp', to: 'the song “Light the Lamp”' }),
      T('we bought bright flame oil.', ['we', 'bright', 'flame'], 'Tap every word that needs a capital. The brand is Bright Flame.',  'The first word and the brand <b>Bright Flame</b>. <b>oil</b> stays small.', { from: 'we bought bright flame oil', to: 'We bought Bright Flame oil.' }),
      W('Who is right?', S('the magazine Young Sailor'), ['Tzvi Hirsch', '<b>Slanted letters.</b><br>A magazine is long.'], ['Binyamin', '<b>Quotation marks.</b><br>Every title gets them.'], 0, 'A magazine is a long work: <b>slanted letters</b>.', { c: ['Avrumi', '<b>No marks.</b><br>Capitals are enough.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>I read the book “Ships of the Old Harbor.”</b>',
    opts: ['A book is long. It needs slanted letters.', 'The marks need to go after the period.', 'Nothing is wrong. It is right.'], right: 0,
    why: 'A book is a long work: <b>I read the book <i>Ships of the Old Harbor</i>.</b>', pay: 'You got it!',
    fix: P(HOW, S('a book: Ships of the Old Harbor'), MK, 1, 'A book: <b>slanted letters</b>.') },
  mixed: [
    P('Which title is right?', '', ['The Map in the Attic', 'The Map In The Attic', 'the map in the attic'], 0, 'Capitals on the first, last and big words.'),
    P('Which word is the linking verb?', S('The box seemed heavy.'), ['seemed', 'heavy', 'the box'], 0, 'The box was heavy. <b>seemed</b> links.'),
    P('Which word fits?', S('Zeidy has ___ the map.'), ['found', 'finding', 'find'], 0, 'Has, then the past form: <b>found</b>.'),
    P('Which greeting is right?', '', ['Dear Zeidy,', 'Dear Zeidy.', 'dear Zeidy,'], 0, 'Capitals on Dear and Zeidy. A comma after it.')
  ],
  check: [
    So(SL, SLB, [['a chapter', 0], ['a newspaper', 1], ['a song', 0], ['a magazine', 1]], 'Short works: <b>marks</b>. Long works: <b>slanted letters</b>.'),
    T('we bought shine bright crayons.', ['we', 'shine', 'bright'], 'Tap every word that needs a capital. The brand is Shine Bright.',  'The first word and the brand. <b>crayons</b> stays small.'),
    P(HOW, S('a short story: The Night Boat'), MK, 0, 'A short story: <b>quotation marks</b>.'),
    W('Who is right?', S('the newspaper The Harbor Times'), ['Avrumi', '<b>Slanted letters.</b><br>A newspaper is long.'], ['Tzvi Hirsch', '<b>Quotation marks.</b><br>It is only a few words.'], 0, 'A newspaper is a long work: <b>slanted letters</b>.', { c: ['Yehuda', '<b>No marks.</b><br>Capitals are enough.'] }),
    F('Which ones get quotation marks? Tap each one.', ['a poem', 'a magazine', 'a song', 'a short story', 'a book'], ['a poem', 'a song', 'a short story'], 'Short works: a poem, a song, a short story.'),
    So('Capital or small?', ['capital', 'small'], [['Sunny', 0], ['juice', 1], ['Shine', 0], ['crayons', 1]], 'The brand gets capitals. The plain thing stays small.'),
    P(RT, '', ['Dovid reads the magazine <i>Young Sailor</i>.', 'Dovid reads the magazine “Young Sailor.”', 'Dovid reads the magazine young sailor.'], 0, 'A magazine is long: <b>slanted letters</b>.'),
    So('Written right or wrong?', ['right', 'wrong'], [['the poem “Rain at Sea”', 0], ['the magazine “Young Sailor”', 1], ['the book <i>Old Ships</i>', 0], ['the song <i>Light the Lamp</i>', 1]], 'Marks for short works. Slanted letters for long ones.'),
    T('nosson likes crunchy oats cereal.', ['nosson', 'crunchy', 'oats'], 'Tap every word that needs a capital. The brand is Crunchy Oats.',  'The first word, a name and the brand. <b>cereal</b> stays small.'),
    P(HOW, S('Shine Bright crayons'), MK, 2, 'A product name: capitals on the brand, <b>no marks</b>.'),
    F('Which ones get slanted letters? Tap each one.', ['a book', 'a chapter', 'a magazine', 'a newspaper', 'a poem'], ['a book', 'a magazine', 'a newspaper'], 'Long works: a book, a magazine, a newspaper.'),
    P(RT, '', ['We read the chapter “Into the Fog.”', 'We read the chapter <i>Into the Fog</i>.', 'We read the chapter Into the Fog.'], 0, 'A chapter is short: <b>quotation marks</b>.')
  ],
  done: { say: 'I can mark titles and product names!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    made: 'The list for the history fair', home: 'Name a song and a book you like. Which gets marks?' }
});
