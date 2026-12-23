/* v2/app/grammar/g5-48.js: Grammar Level 5, Lesson 48: Appositives in sentences (GRAM.L05.39). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 59. Our own sentences (her rule).
   Story: Book B4, The Map in Zeidy's Attic: the boys make cards for a show about the map, with help from Reb Shimon at the archive.
   The rules taught (one point a screen):
   - An appositive is a noun with words that rename the noun right before it: Zeidy, a sailor long ago, ...
   - Commas go around it. In the middle: a comma before and after. At the end: one comma before it, then the end mark.
   - Take it out and the sentence still works.
   Break cases kept out: appositives with no commas (my cousin Dovid, the archivist Reb Shimon: both ways can be right), so every
   appositive here starts with a or an, or with our and a word that could not be needed (our youngest cousin), and never "the ___"
   after a name; a sentence with "the" twice when a tap asks for "the"; Mr. inside a teach card (the stage splits its period).
   Two-right test: each comma pick changes one comma per wrong choice; builds list any other right order in alt; tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Avrumi in the check (plan grammar-3L4-G5C-PLAN.md).
   Builds on: Level 5, Lesson 8: commas (MECH.L05.02). Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var APP = 'Which words are the appositive?', CR = 'Which one has the commas right?', RN = 'Which noun does it rename?', NEED = 'Which one needs commas?',
  PUT = 'Put it right after the noun. Build it.', JOINA = 'Join them. Put it right after the noun. Build it.', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-48', code: 'GRAM.L05.39', shufPicks: true,
  alt: { 'The ship, a fishing boat, sailed at dawn.': ['At dawn the ship, a fishing boat, sailed.'], 'We met Reb Shimon, a kind man.': ['We met a kind man, Reb Shimon.'], 'We met Reb Shimon, a tall man.': ['We met a tall man, Reb Shimon.'], 'The key opened the box, an old chest.': ['The key opened an old chest, the box.'] },   /* review rev3: the same tiles make a second right appositive */
  skill: 'I can use an appositive.',
  builds: 'Level 5, Lesson 8: the comma in a compound sentence',
  game: { game: 'switch-yard', skill: 'GRAM.L05.39' },
  alt: { 'We met Reb Shimon, a kind man.': ['We met a kind man, Reb Shimon.'], 'We met Reb Shimon, a tall man.': ['We met a tall man, Reb Shimon.'], 'The key opened the box, an old chest.': ['The key opened an old chest, the box.'] },   /* REV3 must-fix (GR-B 2026-12-22): the other right order at the end */
  photos: [['/pics/core-c45-b4-ch4-archive.webp', 'The archivist opens a water-stained minute book'], ['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map']],
  hook: { label: 'Tell more', title: 'Tell more in one sentence',
    pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    pair: [{ text: 'Zeidy drew the map. Zeidy was a sailor long ago.' }, { text: 'Zeidy, <b>a sailor long ago</b>, drew the map.' }], point: 'An appositive renames a noun. Commas go around it.',
    lines: ['Zeidy, a sailor long ago, drew the map.', 'Who is Zeidy? A sailor long ago.'] },
  hookb: P(APP, S('Reb Shimon, a kind archivist, opened the book.'), ['a kind archivist', 'Reb Shimon', 'opened the book'], 0, 'It renames Reb Shimon: <b>a kind archivist</b>.', { pay: 'Found it!' }),
  warm: [
    P('Which one can stand alone?', '', ['The ship came in.', 'When the ship came in.', 'If the ship came in.'], 0, 'No joining word: <b>The ship came in.</b>'),
    P('Which word fits?', S('___ looking at the old map.'), ['They\'re', 'Their', 'There'], 0, 'They are looking: <b>They\'re</b>.')
  ],
  teach: [
    { label: 'an appositive', title: 'An <em>appositive</em>', text: 'Zeidy, a sailor, found the map.',
      steps: [['<b>a sailor</b> tells who Zeidy is.', [2, 3], 'hA'], ['It comes right after the noun it renames.', [0], 'hB']],
      end: 'Words that rename the noun right before them are an appositive.' },
    { label: 'two commas', title: 'Commas around it', text: 'The box, an old wooden chest, was heavy.',
      steps: [['A comma before it.', [2], 'hA'], ['A comma after it.', [7], 'hB']],
      end: 'Take it out and the sentence still works: The box was heavy.' },
    { label: 'at the end', title: 'At the end of a sentence', text: 'We met Reb Shimon, a kind man.',
      steps: [['At the end: one comma before it, then the period.', [4, 5, 6, 7, 8], 'hA']],
      end: 'In the middle: two commas. At the end: one comma.' }
  ],
  we: [
    T('Dovid, our youngest cousin, held a flashlight.', ['our', 'youngest', 'cousin'], 'Tap the 3 words of the appositive.', 'It renames Dovid: <b>our youngest cousin</b>.', { hint: 'Look between the commas.' }),
    P(CR, '', ['Zeidy, a sailor, told the story.', 'Zeidy, a sailor told, the story.', 'Zeidy a, sailor, told the story.'], 0, 'Commas go around it: <b>Zeidy, a sailor, told the story.</b>', { hint: 'A comma before it and after it.' }),
    B('The map, a gift from Zeidy, was old.', PUT, 'Commas go around <b>a gift from Zeidy</b>.', [], { show: S('The map was old. It was a gift from Zeidy.'), hint: 'Put it right after the map.' }),
    W('Who is right?', CR, ['Binyamin', 'The map, a gift was old.<br>One comma is enough.'], ['Yehuda', 'The map, a gift, was old.<br>Commas go around it.'], 1, 'In the middle: two commas.', { c: ['Tzvi Hirsch', 'The map a gift was old.<br>No commas needed.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find the appositive', 'Level 2: the commas', 'Level 3: build it'],
  L1: [
    P(APP, S('The harbor, a busy place, was full of ships.'), ['a busy place', 'The harbor', 'was full of ships'], 0, 'It renames the harbor: <b>a busy place</b>.'),
    T('Reb Shimon, a kind old man, found the book.', ['a', 'kind', 'old', 'man'], 'Tap the 4 words of the appositive.', 'It renames Reb Shimon: <b>a kind old man</b>.'),
    P(RN, S('We opened the box, an old wooden chest.'), ['the box', 'We', 'an old wooden chest'], 0, 'An old wooden chest is <b>the box</b>.'),
    P(APP, S('Dovid, a good reader, read the letter.'), ['a good reader', 'Dovid', 'read the letter'], 0, 'It renames Dovid: <b>a good reader</b>.'),
    So('Is there an appositive?', ['Yes', 'No'], [['Zeidy, a sailor, smiled.', 0], ['Zeidy smiled at us.', 1], ['The ship, a big one, sailed.', 0], ['The ship sailed away.', 1]], 'Yes when words between commas rename the noun.'),
    P(RN, S('Our guide, a tall man, showed us the map.'), ['Our guide', 'the map', 'showed us'], 0, 'A tall man is <b>our guide</b>.')
  ],
  L2: [
    P(CR, '', ['The key, a small brass one, was rusty.', 'The key, a small, brass one was rusty.', 'The key a small brass, one, was rusty.'], 0, 'Commas go around it.'),
    P(CR, '', ['We thanked Reb Shimon, a kind man.', 'We thanked Reb, Shimon a kind man.', 'We thanked, Reb Shimon a kind man.'], 0, 'At the end: one comma before it.'),
    B('Zeidy, a young boy, lived by the sea.', PUT, 'Commas go around <b>a young boy</b>.', [], { show: S('Zeidy lived by the sea. He was a young boy.') }),
    P(NEED, '', ['The book an old diary was torn.', 'The old diary was torn in half.', 'The book was an old torn diary.'], 0, 'An old diary renames the book: <b>The book, an old diary, was torn.</b>'),
    T('The minute book, a heavy record, sat on the shelf.', ['a', 'heavy', 'record'], 'Tap the 3 words of the appositive.', 'It renames the minute book: <b>a heavy record</b>.'),
    P(CR, '', ['The attic, a dusty room, was cold.', 'The attic, a dusty, room was cold.', 'The, attic a dusty room, was cold.'], 0, 'Commas go around it.')
  ],
  L3: [
    B('The ship, a fishing boat, sailed at dawn.', PUT, 'Commas go around <b>a fishing boat</b>.', [], { show: S('The ship sailed at dawn. It was a fishing boat.') }),
    B('We met Reb Shimon, a kind man.', 'Put the appositive at the end. Build it.', 'At the end: one comma before it.', [], { show: S('We met Reb Shimon. He was a kind man.') }),
    B('Dovid, a good reader, read the note.', PUT, 'Commas go around <b>a good reader</b>.', [], { show: S('Dovid read the note. He is a good reader.') }),
    B('The map, a very old one, was torn.', PUT, 'Commas go around <b>a very old one</b>.', [], { show: S('The map was torn. It was a very old one.') })
  ],
  big: { label: 'Make the show cards', pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The archivist opens a water-stained minute book',
    lines: ['<b>The boys made cards for a show about the map.</b>', 'Join each pair into one sentence with an appositive.'],
    steps: [
      B('Zeidy, a sailor long ago, drew the map.', JOINA, 'Commas go around <b>a sailor long ago</b>.', [], { from: 'Zeidy drew the map. He was a sailor long ago.', to: 'Zeidy, a sailor long ago, drew the map.', pay: 'Card done!' }),
      B('The harbor, a busy place, had many ships.', JOINA, 'Commas go around <b>a busy place</b>.', [], { from: 'The harbor had many ships. It was a busy place.', to: 'The harbor, a busy place, had many ships.' }),
      B('The key opened the box, an old chest.', 'Put the appositive at the end. Build it.', 'At the end: one comma before it.', [], { from: 'The key opened the box. The box was an old chest.', to: 'The key opened the box, an old chest.' }),
      B('Reb Shimon, a kind archivist, found the book.', JOINA, 'Commas go around <b>a kind archivist</b>.', [], { from: 'Reb Shimon found the book. He was a kind archivist.', to: 'Reb Shimon, a kind archivist, found the book.' }),
      W('Who is right?', 'Why do commas go around an appositive?', ['Avrumi', 'It is the main part.<br>Commas go around the main part.'], ['Binyamin', 'It adds more about a noun.<br>Take it out and it still works.'], 1, 'It adds more: <b>take it out and the sentence still works</b>.', { c: ['Tzvi Hirsch', 'It is a new sentence.<br>Commas start it.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>The box, an old chest was heavy.</b>',
    opts: ['A comma goes after chest too.', 'Box needs a capital.', 'Nothing. It is right.'], right: 0,
    why: 'Commas go around it: <b>The box, an old chest, was heavy.</b>', pay: 'Two commas!',
    fix: B('The box, an old chest, was heavy.', FIX, 'Commas go around <b>an old chest</b>.', []) },
  mixed: [
    P('Which one is a dependent clause?', '', ['when the ship came in', 'the ship came in', 'we saw the ship come in'], 0, 'It starts with when: <b>when the ship came in</b>.'),
    P('Which word fits?', S('The boys hung ___ coats up.'), ['their', 'there', 'they\'re'], 0, 'Owned by them: <b>their</b> coats.'),
    P('Which title is written right?', '', ['A Ship in the Harbor', 'A ship in the harbor', 'a Ship in the Harbor'], 0, 'First, last and big words: <b>A Ship in the Harbor</b>.'),
    P('Which word fits?', S('The ship lost ___ sail.'), ['its', 'it\'s', 'it'], 0, 'Owned by the ship: <b>its</b> sail.')
  ],
  check: [
    P(APP, S('The archive, a quiet room, was cold.'), ['a quiet room', 'The archive', 'was cold'], 0, 'It renames the archive: <b>a quiet room</b>.'),
    P(CR, '', ['Avrumi, a fast runner, won the race.', 'Avrumi, a fast runner won, the race.', 'Avrumi a fast, runner, won the race.'], 0, 'Commas go around it.'),
    T('Shmuel, our oldest cousin, read the note.', ['our', 'oldest', 'cousin'], 'Tap the 3 words of the appositive.', 'It renames Shmuel: <b>our oldest cousin</b>.'),
    B('The note, a short letter, was in the box.', PUT, 'Commas go around <b>a short letter</b>.', [], { show: S('The note was in the box. It was a short letter.') }),
    P(RN, S('We found the ship, a fishing boat.'), ['the ship', 'a fishing boat', 'found'], 0, 'A fishing boat is <b>the ship</b>.'),
    W('Who is right?', 'Where do the commas go? <b>Zeidy a sailor long ago told us the story.</b>', ['Avrumi', 'Before a and after ago.<br>Commas go around it.'], ['Yehuda', 'After ago only.<br>One comma is enough.'], 0, '<b>Zeidy, a sailor long ago, told us the story.</b>', { c: ['Tzvi Hirsch', 'Nowhere.<br>It is one long name.'] }),
    So('Is there an appositive?', ['Yes', 'No'], [['Dovid, a reader, smiled.', 0], ['Dovid read the note.', 1], ['The box, a gift, was old.', 0]], 'Yes when words between commas rename the noun.'),
    P(NEED, '', ['The map a gift from Zeidy was torn.', 'The torn map was from Zeidy.', 'The map was a gift from Zeidy.'], 0, 'A gift from Zeidy renames the map: <b>The map, a gift from Zeidy, was torn.</b>'),
    B('We met Reb Shimon, a tall man.', 'Put the appositive at the end. Build it.', 'At the end: one comma before it.', [], { show: S('We met Reb Shimon. He was a tall man.') }),
    P(CR, '', ['The ship, a big one, sailed.', 'The, ship a big one sailed.', 'The ship a, big one, sailed.'], 0, 'Commas go around it.')
  ],
  done: { say: 'I can use an appositive!', pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The archivist opens a water-stained minute book',
    made: 'The show cards', home: 'Tell Abba about someone: name, comma, who he is, comma.' }
});
