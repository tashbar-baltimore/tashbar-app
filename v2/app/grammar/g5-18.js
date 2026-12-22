/* v2/app/grammar/g5-18.js: Grammar Level 5, Lesson 18: Appositives (GRAM.L05.15). Seat GR-BUILD (CORE-28).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 22. Our own sentences (her rule). Plan: grammar-3L3-G5D-PLAN.md.
   Story: Book B1, the silver esrog box: the boys write up the case for the class newsletter. Rabbi Klein, the principal, is new
   to the story (a name only, no picture); Mr. Gomez is not used, since a build cannot show the period in Mr.
   The rules taught (one point a screen):
   - An appositive is a few words right after a noun that tell who or what it is: Rabbi Feldman, our rebbe, ...
   - In the middle of a sentence it has a comma before it and a comma after it.
   - At the end of a sentence it has one comma before it, and the end mark after it.
   PLAIN-WORDS-TAUGHT: appositive
   Break cases kept out: the no-comma kind that tells which one ("my friend Dovid", "the boy Nosson"): never shown; titles
   (Mr., Dr.) in builds (the stage splits the period off); a name moved in front ("Our rebbe, Rabbi Feldman, ...") is also
   right, so every build starts with the name and its other words are small tiles that cannot start a sentence.
   Two-right test: every tap asks for the appositive's own words only; every "written right" pick changes one comma per wrong
   line; every sort card is clearly right or clearly missing a comma.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Avrumi in the check.
   Builds on: Level 5, Lesson 5: commas. Engine: gr-unit.js (scene and gap act). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var TA = 'Who is he? Tap 2 words.', WR = 'Which one is written right?', BC = 'Build it. Put in the commas.';
var BINS = ['The commas are right', 'A comma is missing'];
GRU({
  id: 'gr-g5-18', code: 'GRAM.L05.15', shufPicks: true, scene: true,
  skill: 'I can use an appositive with commas.',
  builds: 'Level 5, Lesson 5: commas',
  game: { game: 'switch-yard', skill: 'GRAM.L05.15' },
  notRight: { 'We told the a wise man, Rav.': 'the stays with Rav; the right swap, We told a wise man, the Rav., is in alt' },
  alt: { 'We told the Rav, a wise man.': ['We told a wise man, the Rav.'], 'We called Binyamin, our reader.': ['We called our reader, Binyamin.'], 'We thanked Rabbi Klein, the principal.': ['We thanked the principal, Rabbi Klein.'] },   /* the noun and its appositive swapped at the end is right too (tworight B11) */
  photos: [['/pics/core-c45-b1-ch1-silverbox.webp', 'The rebbe shows the esrog in a silver box'], ['/pics/core-c45-b1-ch5.webp', 'Rabbi Feldman stands by his desk beside the silver esrog box as the boys take notes']],
  hook: { label: 'The case', title: 'Who is Rabbi Feldman?',
    pic: '/pics/core-c45-b1-ch1-silverbox.webp', alt: 'The rebbe shows the esrog in a silver box',
    pair: [{ text: 'Rabbi Feldman held the box.' }, { text: 'Rabbi Feldman<b>, our rebbe,</b> held the box.' }],
    lines: ['Rabbi Feldman held the box.', 'Rabbi Feldman<b>, our rebbe,</b> held the box.'] },
  hookb: T('Rabbi Feldman, our rebbe, held the box.', ['our', 'rebbe'], TA, '<b>our rebbe</b> tells who Rabbi Feldman is.', { pay: 'Yes!' }),
  warm: [
    P('Which one is written right?', '', ['Yehuda, come here.', 'Yehuda come, here.', 'Yehuda come here.'], 0, 'A name you talk to gets a comma: <b>Yehuda, come here.</b>'),
    P('Which one is written right?', '', ['Wow, the box is open!', 'Wow the box, is open!', 'Wow the box is open!'], 0, 'A comma after <b>Wow</b>.')
  ],
  teach: [
    { label: 'what it is', title: 'An appositive tells who he is.', text: 'Rabbi Feldman, our rebbe, held the box.',
      steps: [['<b>Rabbi Feldman</b> is the noun.', [0, 1], 'hA'],
        ['<b>our rebbe</b> comes right after. It tells who he is.', [3, 4], 'hB'],
        ['These words are an <b>appositive</b>.', [3, 4], 'hD']],
      end: 'An appositive tells who or what the noun is.' },
    { label: 'commas in the middle', title: 'In the middle: two commas.', text: 'Rabbi Klein, the principal, found the box.',
      steps: [['A comma <b>before</b> the appositive.', [2], 'hA'],
        ['A comma <b>after</b> it.', [5], 'hB'],
        ['Take it out, and the sentence still works.', [0, 1, 6, 7, 8, 9], 'hD']],
      end: 'In the middle, an appositive has a comma on each side.' },
    { label: 'comma at the end', title: 'At the end: one comma.', text: 'We met the Rav, a wise man.',
      steps: [['<b>the Rav</b> is the noun.', [2, 3], 'hA'],
        ['One comma, then <b>a wise man</b>.', [4, 5, 6, 7], 'hB'],
        ['The period ends it.', [8], 'hD']],
      end: 'At the end, one comma before it and the end mark after it.' }
  ],
  we: [
    W('Who is right?', 'Dovid the tallest boy reached the shelf.', ['Binyamin', 'Dovid, the tallest boy reached the shelf.<br>One comma is enough.'], ['Yehuda', 'Dovid, the tallest boy, reached the shelf.<br>A comma on each side.'], 1, 'In the middle: a comma on each side of <b>the tallest boy</b>.', { c: ['Avrumi', 'Dovid the tallest boy, reached the shelf.<br>Put it after boy.'], hint: 'The appositive is in the middle.', pay: 'Yehuda got it!' }),
    T('We read the note, a page from his notebook.', ['page', 'notebook'], 'Tap the 2 nouns in the appositive.', 'The appositive is <b>a page from his notebook</b>. Its nouns: <b>page</b>, <b>notebook</b>.', { hint: 'The appositive comes after the comma.' }),
    So('Sort the sentences.', BINS, [['Nosson, the new boy, sat down.', 0], ['Nosson, the new boy sat down.', 1], ['We met Rabbi Klein, the principal.', 0], ['Rabbi Klein the principal, waved.', 1]], 'Right: <b>Nosson, the new boy, sat down.</b> <b>We met Rabbi Klein, the principal.</b>', { hint: 'In the middle: two commas. At the end: one.' }),
    B('Avrumi, our artist, drew the esrog.', BC, 'Two commas: <b>Avrumi, our artist, drew the esrog.</b>', [], { hint: 'Name, comma, who he is, comma.' })
  ],
  levels: ['Level 1: find it', 'Level 2: check the commas', 'Level 3: build it'],
  L1: [
    T('Binyamin, the best reader, read the note.', ['best', 'reader'], 'Who is he? Tap 2 words.', '<b>the best reader</b> tells who Binyamin is.'),
    T('We found the box, a small silver one.', ['small', 'silver'], 'Tap the 2 describing words in the appositive.', 'The appositive is <b>a small silver one</b>: small and silver tell about the box.'),
    T('Tzvi Hirsch, the youngest boy, ran to the office.', ['youngest', 'boy'], 'Who is he? Tap 2 words.', '<b>the youngest boy</b> tells who Tzvi Hirsch is.'),
    T('The esrog, a yellow fruit, was gone.', ['yellow', 'fruit'], 'What is it? Tap 2 words.', '<b>a yellow fruit</b> tells what the esrog is.'),
    P('What does the appositive tell about?', '<b>We asked the Rav, a wise man.</b>', ['the Rav', 'a wise man', 'we'], 0, '<b>a wise man</b> tells who <b>the Rav</b> is.'),
    P('What does the appositive tell about?', '<b>Dovid, our leader, made a plan.</b>', ['a plan', 'Dovid', 'our leader'], 1, '<b>our leader</b> tells who <b>Dovid</b> is.')
  ],
  L2: [
    So('Sort the sentences.', BINS, [['Yehuda, our captain, called us.', 0], ['Yehuda our captain, called us.', 1], ['We saw the Rav, a kind man.', 0], ['We saw the Rav a kind man.', 1]], 'Right: <b>Yehuda, our captain, called us.</b> <b>We saw the Rav, a kind man.</b>'),
    So('Sort the sentences.', BINS, [['The box, a gift, was open.', 0], ['The box, a gift was open.', 1], ['We drew the dot, a dark spot.', 0], ['The dot a dark spot, was small.', 1]], 'Right: <b>The box, a gift, was open.</b> <b>We drew the dot, a dark spot.</b>'),
    P(WR, '', ['Rabbi Klein, the principal, has a key.', 'Rabbi Klein, the principal has a key.', 'Rabbi Klein the principal, has a key.'], 0, 'In the middle: a comma on each side.'),
    P(WR, '', ['We called Avrumi, our artist.', 'We called Avrumi our artist.', 'We called, Avrumi our artist.'], 0, 'At the end: one comma before <b>our artist</b>.'),
    T('Nosson, the new boy, found a bag.', ['new', 'boy'], 'Who is he? Tap 2 words.', '<b>the new boy</b> tells who Nosson is.')
  ],
  L3: [
    B('Binyamin, our reader, read the clue.', BC, 'A comma on each side of <b>our reader</b>.', []),
    B('Yehuda, the oldest boy, held the lamp.', BC, 'A comma on each side of <b>the oldest boy</b>.', []),
    B('We thanked Rabbi Klein, the principal.', BC, 'At the end: one comma before <b>the principal</b>.', []),
    B('Dovid, our leader, ran to the Rav.', BC, 'A comma on each side of <b>our leader</b>.', [], { show: '<p class="spsent">Dovid our leader ran to the Rav.</p>' })
  ],
  big: { label: 'Write up the case', pic: '/pics/core-c45-b1-ch5.webp', alt: 'Rabbi Feldman stands by his desk beside the silver esrog box as the boys take notes',
    lines: ['<b>Nosson\'s newsletter story, first try:</b>', 'Rabbi Feldman our rebbe had a silver box. Avrumi our artist drew the esrog. Dovid our leader made a plan. We told the Rav a wise man.'],
    steps: [
      B('Rabbi Feldman, our rebbe, had a silver box.', BC, 'A comma on each side of <b>our rebbe</b>.', [], { from: 'Rabbi Feldman our rebbe had a silver box.', to: 'Rabbi Feldman, our rebbe, had a silver box.', pay: 'In the story!' }),
      B('Avrumi, our artist, drew the esrog.', BC, 'A comma on each side of <b>our artist</b>.', [], { from: 'Avrumi our artist drew the esrog.', to: 'Avrumi, our artist, drew the esrog.' }),
      B('Dovid, our leader, made a plan.', BC, 'A comma on each side of <b>our leader</b>.', [], { from: 'Dovid our leader made a plan.', to: 'Dovid, our leader, made a plan.' }),
      B('We told the Rav, a wise man.', BC, 'At the end: one comma before <b>a wise man</b>.', [], { from: 'We told the Rav a wise man.', to: 'We told the Rav, a wise man.' }),
      W('Who is right?', 'The dot a dark spot was near the stem.', ['Yehuda', 'The dot, a dark spot was near the stem.<br>One comma after dot.'], ['Binyamin', 'The dot, a dark spot, was near the stem.<br>A comma on each side.'], 1, 'In the middle: a comma on each side of <b>a dark spot</b>.', { c: ['Tzvi Hirsch', 'The dot a dark spot was, near the stem.<br>A comma after was.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>Rabbi Klein, the principal found us.</b>',
    opts: ['A comma is missing after principal.', 'There should be no commas.', 'Nothing. It is right.'], right: 0,
    why: 'In the middle, an appositive needs a comma on <b>each</b> side.', pay: 'You got it!',
    fix: B('Rabbi Klein, the principal, found us.', 'Fix it. Build it.', 'A comma on each side of <b>the principal</b>.', []) },
  mixed: [
    P('Which plural fits?', 'Two ___ came to the office.', ['mans', 'men', 'mens'], 1, 'Man changes inside: <b>men</b>.'),
    P('Which verb fits?', 'Our class ___ in the hall.', ['were', 'was', 'be'], 1, 'One group: <b>was</b>.'),
    P('What is it?', '<b>After recess the box.</b>', ['a fragment', 'a run-on', 'a whole sentence'], 0, 'It has no verb: a <b>fragment</b>.'),
    P('Which plural fits?', 'We ate baked ___ at lunch.', ['potatos', 'potatoes', 'potatose'], 1, 'Potato adds -es: <b>potatoes</b>.')
  ],
  check: [
    T('Avrumi, the boy with glasses, drew a map.', ['boy', 'glasses'], 'Tap the 2 nouns in the appositive.', 'The appositive is <b>the boy with glasses</b>: boy, glasses.'),
    T('The note, a yellow paper, was under the radiator.', ['yellow', 'paper'], 'What is it? Tap 2 words.', '<b>a yellow paper</b> tells what the note is.'),
    T('We asked Rabbi Klein, the principal, for help.', ['the', 'principal'], 'Who is he? Tap 2 words.', '<b>the principal</b> tells who Rabbi Klein is.'),
    So('Sort the sentences.', BINS, [['Dovid, the tallest boy, waved.', 0], ['Dovid, the tallest boy waved.', 1], ['We met Yehuda, our captain.', 0], ['We met Yehuda our captain.', 1]], 'Right: <b>Dovid, the tallest boy, waved.</b> <b>We met Yehuda, our captain.</b>'),
    So('Sort the sentences.', BINS, [['The Rav, a kind man, smiled.', 0], ['The Rav a kind man, smiled.', 1], ['We drew the box, a gift.', 0], ['We drew the box a gift.', 1]], 'Right: <b>The Rav, a kind man, smiled.</b> <b>We drew the box, a gift.</b>'),
    B('Tzvi Hirsch, the youngest boy, found the bag.', BC, 'A comma on each side of <b>the youngest boy</b>.', []),
    B('Yehuda, our captain, opened the door.', BC, 'A comma on each side of <b>our captain</b>.', []),
    B('We called Binyamin, our reader.', BC, 'At the end: one comma before <b>our reader</b>.', []),
    B('Nosson, the new boy, sat by the window.', BC, 'A comma on each side of <b>the new boy</b>.', []),
    P(WR, '', ['Avrumi our artist, drew a dot.', 'Avrumi, our artist, drew a dot.', 'Avrumi, our artist drew a dot.'], 1, 'A comma on each side of <b>our artist</b>.'),
    P(WR, '', ['We met the Rav a wise man.', 'We met, the Rav a wise man.', 'We met the Rav, a wise man.'], 2, 'At the end: one comma before <b>a wise man</b>.'),
    W('Who is right?', 'Binyamin our reader read it.', ['Tzvi Hirsch', 'Binyamin our reader, read it.<br>A comma after reader.'], ['Avrumi', 'Binyamin, our reader, read it.<br>A comma on each side.'], 1, 'In the middle: a comma on each side of <b>our reader</b>.', { c: ['Yehuda', 'Binyamin, our reader read it.<br>A comma after Binyamin.'] })
  ],
  done: { say: 'I can use an appositive with commas!', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'Rabbi Feldman and the six boys of the Glen Avenue Crew lean in, delighted, around his desk',
    made: 'Nosson\'s newsletter story', home: 'Tell who someone at home is: Abba, my father, ...' }
});
