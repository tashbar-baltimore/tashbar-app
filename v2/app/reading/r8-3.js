/* v2/app/reading/r8-3.js: Reading Level 8, Lesson 3: History through a real Jewish novel (RDG.L08.03). Seat RD-BUILD-78.
   SOURCE: her Teacher Recommended Literature (canva.md section 4: a leveled list of real Jewish historical novels; 2.0: a
   Gr 6-8 books-to-read shelf, history taught through the novels). No novel's text is copied: "The Road From Toledo" is our
   own short piece of historical fiction, in the way those novels tell history, beside a short history-book box.
   History kept to what is known of 1492: King Ferdinand and Queen Isabella ordered the Jews out of Spain; they could not
   take gold or silver; houses were sold for almost nothing; many sailed to North Africa, Italy and Turkey, where Sultan
   Bayezid welcomed them. Yosef, his Zeidy's Gemara and the bread in the cart are made up. Reviewed by a rebbe once live.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r7-1..r8-2.
   Rules taught: a historical novel mixes real history with made-up people; find the setting (time and place) first; check
   the history in a nonfiction book; the novel lets you feel what the history book only tells. Follows r8-2 (1492).
   The oops: taking a made-up character for a real person in history.
   Two-right test: every "real or made up" card was checked against the history box: real = in the box; made up = only
   about Yosef's family. Who's right?: Yehuda (we), Tzvi Hirsch (L2), Avrumi (check); oops Chaim.
   Builds on: Level 8, Lesson 2 (explain a quote). */
/* Z-READ 2026-12-22: rebuilt against the faults Meir found in r7-2 (MONDAY START HERE, section 3). SHAPE (TEACH-PRACTICE-DEEPEN
   1b, a game follows: The Word Tower floor R8-3): warm-up, ONE walk through the novel in its order (Watch me then Together:
   1 the time and the place; 2 check what it says in a history book; 3 the people the author made up), a short try of 6, the
   check on a NEW novel page and a NEW history box (CK, HB2: New Amsterdam, 1654), never the taught one (gr-unit.js C.short).
   Fixes: the history box now names King Ferdinand and Queen Isabella (REV-RD78); no card says a false thing about the story
   (REV-RD78); "Is this real history?" shows the sentence it asks about AND the box (before, the box hid the sentence); six
   copy taps gone ("How old was Yosef? Tap the word"). */

var So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var RT = 'Who\'s right?', RM = 'Real history, or made up?';
var BINS = ['real history', 'made up'];
var RO = ['no, it is about a made-up person', 'yes, the history book says so', 'real people, but the book does not say it'];
/* the novel page he is taught on, and its history box */
var CH = [
  'Toledo, Spain, in the summer of 1492. Yosef was twelve. The king and queen had ordered every Jew to leave Spain.',
  'The family could not take gold or silver with them. Abba sold their house for a donkey and a cart.',
  'That night, Yosef wrapped Zeidy\'s old Gemara in a cloth. He hid it under the bread in the cart.',
  'On the road to the sea, thousands of Jews walked together. Some sang to keep their courage up.',
  'At the port, a ship was going to Turkey. Abba had heard that the Sultan there welcomed Jews.',
  'Yosef looked back at Spain one last time. Then he held the Gemara close and climbed aboard.'
];
var HB = '<p class="spsent"><b>History book:</b> In 1492, King Ferdinand and Queen Isabella ordered the Jews out of Spain. They could not take gold or silver. Many sailed to Italy and to Turkey, where the Sultan welcomed them.</p>';
/* a new novel page and a new history box for the check */
var CK = [
  'New Amsterdam, in the fall of 1654. Avraham was ten. His family had sailed all the way from Recife, in Brazil.',
  'Twenty-three Jews stepped off the small ship. They had almost nothing left.',
  'Avraham carried his little sister. Her shoes had been lost at sea.',
  'The governor did not want the Jews to stay. All winter, the families waited and davened.',
  'In the spring, the answer came. The Jews could stay. Avraham ran to tell his sister.'
];
var HB2 = '<p class="spsent"><b>History book:</b> In 1654, twenty-three Jews came to New Amsterdam from Recife, Brazil. The governor, Peter Stuyvesant, did not want them to stay. In 1655 the Dutch West India Company let them stay.</p>';
var N = function () { return '<p class="spsent"><b>Novel:</b> ' + [].slice.call(arguments).join(' ') + '</p>'; };
var IS = function (stmt, hb, right, why) { return P('Is this real history?', '', RO, right, why, { show: '<p class="spsent">' + stmt + '</p>' + hb }); };
var PIC = '/pics/ss-jhist-leaving-spain-1492.webp', ALT = 'In 1492 Jewish families climb onto a ship, a boy holding a sefer wrapped in cloth';
GRU({
  id: 'rd-r8-3', code: 'RDG.L08.03', game: { game: 'word-tower', skill: 'RDG.L08.03' }, shufPicks: true, short: true,
  grower: { label: 'Books shelf', slots: 24 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can learn history from a novel, and tell what is real.',
  builds: 'Level 8, Lesson 2: explain a quote',
  photos: [[PIC, ALT], ['/pics/core-gm-world-chumash.webp', 'A closed sefer with a blue velvet cover and gold edges']],
  hook: { label: 'The Road From Toledo', title: 'History through a novel', pic: PIC, alt: ALT,
    lines: ['<b>The Road From Toledo</b>', 'Yosef must leave Spain in 1492.', 'Today: what is real, and what is made up.'] },
  hookb: P('What happened to Spain\'s Jews in 1492?', CH[0], ['They had to leave Spain.', 'They built a new shul.', 'They all moved to Toledo.'], 0, 'They had to leave Spain in <b>1492</b>. Now a novel tells it.', { pay: 'You remembered!' }),
  warm: [
    P('What do quote marks show?', '', ['a person\u2019s exact words', 'the name of the book', 'where a chapter ends in a book'], 0, 'Quote marks hold <b>exact words</b>.'),
    P('Which can never be taken?', '', ['the tzedakah he gave', 'his gold', 'his big houses and his fields'], 0, 'Tzedakah given is <b>truly his</b>.')
  ],
  /* one walk through the novel page, in its order */
  teach: [
    { label: 'time and place', title: 'Step 1: find the time and place', text: 'Toledo, Spain, in the summer of 1492.', marks: true,
      steps: [['The novel opens. Where: <b>Toledo, Spain</b>.', [0, 2], 'hD'], ['When: <b>the summer of 1492</b>. A real time and place.', [5, 6, 7, 8], 'hD']],
      end: 'Step 1: find the time and the place first.' },
    { label: 'check it', title: 'Step 2: check it in a history book', text: 'The family could not take gold or silver with them.',
      steps: [['The novel says: no <b>gold or silver</b>.', [5, 6, 7], 'hA'], ['The history book says it too. So it is <b>real history</b>.', [], 'hA']],
      end: 'Step 2: check the history in a nonfiction book.' },
    { label: 'made-up people', title: 'Step 3: who did the author make up?', text: 'That night, Yosef wrapped Zeidy\'s old Gemara in a cloth.',
      steps: [['Is <b>Yosef</b> in the history book? No.', [3], 'hB'], ['The author made him up, to show what it felt like.', [3, 7], 'hB'], ['Real history, made-up people: a <b>historical novel</b>.', [], 'hD']],
      end: 'Step 3: a historical novel puts made-up people in real history.' }
  ],
  we: [
    P('When and where does the novel happen?', CH[0], ['Toledo, Spain, in 1492', 'Turkey, in 1592', 'Italy, in our time'], 0, 'Step 1: <b>Toledo, Spain, in 1492</b>.', { hint: 'Step 1: look at the first sentence.' }),
    So(RM, BINS, [['Jews had to leave Spain.', 0], ['Yosef was twelve.', 1], ['Jews could not take gold.', 0], ['Yosef hid a Gemara.', 1]], 'Real: <b>in the history book</b>. Made up: <b>about Yosef</b>.', { hint: 'Step 2: is it in the history book?', show: N(CH[0]) + HB }),
    W(RT, 'Was Yosef a real boy?', ['Yehuda', 'No. The author made him up.'], ['Naftali', 'Yes. He is in the novel.'], 0, 'Yehuda checks the history book: Yosef is not there. <b>He is made up.</b>', { c: ['Chaim', 'Yes. He went to Turkey.'], hint: 'Step 3: is he in the history book?', pay: 'Yehuda checked!' })
  ],
  levels: ['Level 1: real or made up', 'Level 2: The Road From Toledo', 'Level 3: check it'],
  L1: [
    F('Tap every made-up part.', ['Yosef wrapped the Gemara.', 'Jews could not take gold.', 'Abba sold the house for a donkey.', 'Many Jews sailed to Turkey.'], ['Yosef wrapped the Gemara.', 'Abba sold the house for a donkey.'], 'Made up: <b>Yosef and his Abba</b>. Real: gold, Turkey.', { show: N(CH[1]) + HB }),
    P('What is historical fiction?', '', ['real history with made-up people', 'only true facts and dates', 'a story with no time or place in it'], 0, '<b>Real history with made-up people</b>.'),
    So(RM, BINS, [['The king ordered Jews out.', 0], ['Yosef held the Gemara close.', 1], ['Jews sailed to Italy.', 0], ['Abba heard about Turkey.', 1]], 'Real: <b>the order, Italy</b>. Made up: <b>Yosef, Abba</b>.', { show: N(CH[4]) + HB }),
    P('Where do you check the history?', '', ['in a nonfiction book', 'in the same novel again', 'in a book of riddles'], 0, 'In <b>a nonfiction book</b>.')
  ],
  L2: [
    So(RM, BINS, [['The Sultan welcomed Jews.', 0], ['Yosef looked back at Spain.', 1], ['Jews could not take silver.', 0], ['Yosef hid the Gemara under the bread.', 1]], 'Real: <b>the Sultan, no silver</b>. Made up: <b>Yosef</b>.', { show: N(CH[5]) + HB }),
    P('Why did Yosef hide the Gemara?', CH[1] + ' ' + CH[2], ['To keep it safe on the road.', 'To sell it when they got to Turkey.', 'He did not want to read it.'], 0, 'They could take almost nothing. He hid it <b>to keep it safe</b>.'),
    P('Why did Abba choose the ship to Turkey?', CH[4], ['The Sultan there welcomed Jews.', 'It was the biggest ship in the port.', 'Yosef had family in Turkey.'], 0, 'Abba heard <b>the Sultan welcomed Jews</b>. The history book says so too.'),
    IS('Some Jews sang on the road.', N(CH[3]) + HB, 2, 'Jews are real, but the history book does not say they sang: <b>real people, but the book does not say it</b>.')
  ],
  L3: [
    W(RT, 'How do you know Jews could not take gold?', ['Avrumi', 'The history book says so too.'], ['Dovid', 'Yosef said it.'], 0, 'Avrumi checks <b>the history book</b>.', { c: ['Naftali', 'The donkey was small.'], show: HB }),
    IS('Yosef wrapped the Gemara in a cloth.', N(CH[2]) + HB, 0, 'Yosef is a made-up person: <b>made up</b>.'),
    F('Tap every real history part.', ['Yosef was twelve.', 'Jews had to leave Spain in 1492.', 'Yosef climbed aboard.', 'Many Jews sailed to Turkey.'], ['Jews had to leave Spain in 1492.', 'Many Jews sailed to Turkey.'], 'Real: <b>in the history book</b>. Yosef is made up.', { show: N(CH[0]) + HB }),
    P('Why read a historical novel?', '', ['to feel what it was like', 'to skip all of the history', 'because it is always short'], 0, 'To <b>feel what it was like</b>, and learn the history.')
  ],
  check: [
    So(RM, BINS, [['Twenty-three Jews came in 1654.', 0], ['Avraham was ten.', 1], ['The governor did not want them.', 0], ['His sister lost her shoes.', 1]], 'Real: <b>in the history box</b>. Made up: <b>Avraham and his sister</b>.', { show: N(CK[2], CK[3]) + HB2 }),
    So(RM, BINS, [['They came from Recife, Brazil.', 0], ['Avraham ran to tell his sister.', 1], ['The company let them stay.', 0], ['Avraham carried his sister.', 1]], 'Real: <b>Recife, the company</b>. Made up: <b>Avraham</b>.', { show: N(CK[4]) + HB2 }),
    F('Tap every made-up part.', ['Avraham carried his sister.', 'The governor was Peter Stuyvesant.', 'Her shoes were lost at sea.', 'The Jews came from Recife.'], ['Avraham carried his sister.', 'Her shoes were lost at sea.'], 'Made up: <b>Avraham and his sister</b>.', { show: N(CK[2]) + HB2 }),
    F('Tap every real history part.', ['Avraham was ten.', 'Jews came to New Amsterdam in 1654.', 'Avraham ran home.', 'The company let them stay.'], ['Jews came to New Amsterdam in 1654.', 'The company let them stay.'], 'Real: <b>in the history box</b>.', { show: N(CK[0]) + HB2 }),
    P('When and where does it happen?', CK[0], ['New Amsterdam, 1654', 'Recife, in our time', 'Spain, 1492'], 0, 'The first sentence: <b>New Amsterdam, 1654</b>.'),
    IS('Avraham\u2019s sister lost her shoes at sea.', N(CK[2]) + HB2, 0, 'Avraham and his sister are made-up people: <b>made up</b>.'),
    IS('The ship from Recife was small.', N(CK[1]) + HB2, 2, 'The ship was real, but the box does not say it was small: <b>real, but the book does not say it</b>.'),
    IS('The governor did not want the Jews to stay.', HB2, 1, 'The box says it: <b>real history</b>.'),
    W(RT, 'Was Avraham a real boy?', ['Tzvi Hirsch', 'No. He is not in the history book.'], ['Avrumi', 'Yes. He is in the novel.'], 0, 'Tzvi Hirsch checks the box: Avraham is not there. <b>He is made up.</b>', { c: ['Naftali', 'Yes. He came in 1654.'], show: HB2 }),
    P('Who is real?', '', ['Peter Stuyvesant', 'Avraham', 'Avraham\u2019s little sister'], 0, '<b>Peter Stuyvesant</b> is in the history book.', { show: HB2 }),
    P('What is historical fiction?', '', ['real history with made-up people', 'only true facts and dates', 'a story with no time or place'], 0, '<b>Real history with made-up people</b>.'),
    P('Where do you check the history?', '', ['in a nonfiction book', 'in the same novel again', 'in a book of riddles'], 0, 'In <b>a nonfiction book</b>.')
  ],
  done: { say: 'I can learn history from a novel!', pic: '/pics/core-gm-world-chumash.webp', alt: 'A closed sefer with a blue velvet cover and gold edges',
    made: 'My books shelf', home: 'Ask someone at home about a time in history. What was real? What would a novel add?' }
});
