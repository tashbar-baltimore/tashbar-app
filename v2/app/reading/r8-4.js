/* v2/app/reading/r8-4.js: Reading Level 8, Lesson 4: Nonfiction and story side by side (RDG.L08.04). Seat RD-BUILD-78.
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4: the frum story, then a nonfiction connection).
   Both texts are our own: "How a Sefer Torah Is Written" (nonfiction) and "One Letter" (a story: Avrumi, whose Abba is a
   sofer, C45-map section 5). Facts kept to what is known: klaf from a kosher animal; a quill and black ink; every letter
   must stand alone, not touching another; 304,805 letters; one letter missing or broken and the Torah cannot be used
   until it is fixed; about a year to write. Kodesh: reviewed by a rebbe once live.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r7-1..r8-3; the side-by-side teach card uses `vs`.
   Rules taught: nonfiction gives true facts; a story shows people, what they do and how they feel; read them side by side:
   find what is in both, what is only in one, and use the facts to explain the story (why Abba stopped).
   The oops: saying the nonfiction tells how Abba felt.
   Two-right test: every "nonfiction only, story only, in both" card was checked against both texts word by word.
   Who's right?: Tzvi Hirsch (we), Yehuda (L2), Binyamin (check); oops Chaim.
   Builds on: Level 8, Lesson 3 (history through a novel). */
/* Z-READ 2026-12-22: rebuilt against the faults Meir found in r7-2 (MONDAY START HERE, section 3). SHAPE (TEACH-PRACTICE-DEEPEN
   1b, a game follows: The Word Tower floor R8-4): warm-up, ONE walk through the two texts (Watch me then Together: 1 read the
   facts; 2 read the story; 3 side by side, the fact explains why Abba stopped), a short try of 6, the check on a NEW pair
   (NF2 How Tefillin Are Made + ST2 The Gray Spot), never the taught pair (gr-unit.js C.short). Copy taps gone ("Tap the
   word that means once more"); REV-RD78: the check no longer repeats an L1 item word for word. */

var So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var RT = 'Who\'s right?', WH = 'Where does it say so?';
var BINS = ['nonfiction only', 'story only', 'in both'];
var NF = [
  'A sofer writes a Sefer Torah on klaf, a parchment made from the skin of a kosher animal.',
  'He uses a quill and special black ink. Every letter must stand alone. No letter may touch another one.',
  'A Sefer Torah has 304,805 letters. If even one letter is missing or broken, the Torah cannot be used until it is fixed.',
  'Writing a whole Sefer Torah takes about a year.'
];
var ST = [
  'Avrumi sat very still beside Abba\'s desk. Abba dipped his quill and wrote one letter, then another.',
  'Suddenly Abba stopped. A tiny drop of ink had spread toward the next letter. He held his breath.',
  'Abba took a thin, sharp tool. Slowly, he scraped the drop away. Now each letter stood alone again.',
  'Avrumi asked why he worked so slowly. Abba smiled. He said that a Torah needs every single letter.'
];
var NFB = '<p class="spsent"><b>Nonfiction:</b> ' + NF[1] + '</p>';
/* a new pair for the check */
var NF2 = [
  'Tefillin have two boxes and leather straps. The boxes must be perfectly square.',
  'The straps must be black on the outside. If the black wears off, the strap must be painted black again.',
  'A sofer writes the parshiyos inside on klaf, by hand.'
];
var ST2 = [
  'It was the week before Shloimy\'s bar mitzvah. Zeidy helped him put on his new tefillin.',
  'Zeidy stopped and looked closely at the strap. One spot had turned gray.',
  'Zeidy took a small bottle of black paint from his drawer. Gently, he painted the gray spot black.',
  'Shloimy asked if it was really needed for one small spot. Zeidy nodded. He said every part of the mitzvah counts.'
];
var NB = function (t) { return '<p class="spsent"><b>Nonfiction:</b> ' + t + '</p>'; }, SB = function (t) { return '<p class="spsent"><b>Story:</b> ' + t + '</p>'; };
var WA = ['only in the nonfiction', 'only in the story', 'in both'];
var PIC = '/pics/lang-sent-sefer-torah-shul.webp', ALT = 'Men and boys dance in shul around a new sefer Torah in a velvet cover';
GRU({
  id: 'rd-r8-4', code: 'RDG.L08.04', game: { game: 'word-tower', skill: 'RDG.L08.04' }, shufPicks: true, short: true,
  grower: { label: 'Side by side', slots: 24 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can read nonfiction and a story side by side.',
  builds: 'Level 8, Lesson 3: history through a novel',
  photos: [[PIC, ALT], ['/pics/kkriyah-torah.webp', 'A sefer Torah in a plain blue velvet cover with gold bands']],
  hook: { label: 'One Letter', title: 'Nonfiction and story', pic: PIC, alt: ALT,
    lines: ['<b>One Letter</b>', 'Avrumi watches his Abba write a Torah.', 'Today: a true text and a story, side by side.'] },
  hookb: P('Why did Abba stop?', ST[1], ['Ink spread toward a letter.', 'He was tired of writing for so long.', 'Avrumi called him.'], 0, 'Ink spread. <b>The facts will tell why that matters.</b>', { pay: 'Now find out why!' }),
  warm: [
    P('What is historical fiction?', '', ['real history with made-up people', 'a diary someone kept every day', 'a list of dates and the kings of that time'], 0, '<b>Real history with made-up people</b>.'),
    P('Where do you check the history?', '', ['in a nonfiction book', 'in a comic book', 'in another novel about him'], 0, 'In <b>a nonfiction book</b>.')
  ],
  /* one walk through the two texts */
  teach: [
    { label: 'nonfiction', title: 'Step 1: read the facts', text: 'No letter may touch another one.',
      steps: [['First the nonfiction: How a Sefer Torah Is Written. It gives <b>true facts</b>.', [], 'hA'], ['A fact: letters must <b>not touch</b>.', [0, 1, 2, 3], 'hA']],
      end: 'Step 1: nonfiction teaches what is true.' },
    { label: 'a story', title: 'Step 2: read the story', text: 'Abba stopped and held his breath.',
      steps: [['Now the story: One Letter. It shows a person: <b>Abba</b>.', [0], 'hD'], ['And how he feels: he <b>held his breath</b>. He is worried.', [3, 4, 5], 'hB']],
      end: 'Step 2: a story shows people and how they feel.' },
    { label: 'side by side', title: 'Step 3: put them side by side', vs: 'No letter may touch another one.', text: 'Ink spread toward the next letter.',
      steps: [['Why was Abba worried? Read them side by side.', [], 'hA'], ['The ink could make <b>the letters touch</b>. The fact explains the story.', [1, 2, 3, 4, 5], 'hA']],
      end: 'Step 3: the facts explain the story.' }
  ],
  we: [
    F('Tap every fact.', ['A Sefer Torah has 304,805 letters.', 'Abba held his breath.', 'Writing a Torah takes about a year.', 'Avrumi sat very still.'], ['A Sefer Torah has 304,805 letters.', 'Writing a Torah takes about a year.'], 'Facts from the nonfiction: <b>the letters, a year</b>.', { hint: 'Step 1: what is true for every Sefer Torah?' }),
    P('How does Abba feel when the ink spreads?', ST[1], ['worried', 'bored', 'angry at Avrumi'], 0, 'He <b>held his breath</b>: he is worried.', { hint: 'Step 2: what did he do with his breath?' }),
    W(RT, 'Why did Abba scrape the drop away?', ['Tzvi Hirsch', 'Letters may not touch. The nonfiction says so.'], ['Naftali', 'He did not like the color.'], 0, 'Tzvi Hirsch uses the fact to explain the story: <b>letters may not touch</b>.', { c: ['Chaim', 'He wanted to start over.'], show: NFB + SB(ST[2]), hint: 'Step 3: what does the nonfiction say?', pay: 'Tzvi Hirsch used the fact!' })
  ],
  levels: ['Level 1: fact or story', 'Level 2: One Letter', 'Level 3: side by side'],
  L1: [
    So(WH, BINS, [['Klaf is parchment.', 0], ['Avrumi sat still.', 1], ['a quill and ink', 2], ['Abba smiled.', 1]], 'Nonfiction only: <b>klaf</b>. Story only: <b>Avrumi, smiled</b>. Both: <b>quill and ink</b>.', { show: NB(NF[0] + ' ' + NF[1]) + SB(ST[0]) }),
    P('Which is nonfiction?', '', ['How a Sefer Torah Is Written', 'One Letter, a story', 'The Road From Toledo, a novel'], 0, 'True facts: <b>How a Sefer Torah Is Written</b>.'),
    P('What does a story show?', '', ['people and how they feel', 'only true facts and numbers', 'a list of tools'], 0, 'A story shows <b>people and feelings</b>.'),
    F('Tap every part only the story shows.', ['Abba scraped the drop away.', 'Klaf is from a kosher animal.', 'Avrumi asked a question.', 'A Torah takes a year.'], ['Abba scraped the drop away.', 'Avrumi asked a question.'], 'Only the story: <b>Abba and Avrumi</b>.')
  ],
  L2: [
    So(WH, BINS, [['A Torah has 304,805 letters.', 0], ['Avrumi sat by the desk.', 1], ['A sofer uses a quill.', 2], ['Abba scraped the drop away.', 1]], 'Nonfiction only: <b>the letters count</b>. Story only: <b>Avrumi, the scraping</b>. Both: <b>a quill</b>.', { show: NB(NF[1] + ' ' + NF[2]) + SB(ST[0]) }),
    P('Why did Abba work so slowly?', SB(ST[3]) + NB(NF[2]), ['One broken letter makes the Torah unfit.', 'He was tired after a long day.', 'Avrumi asked him to go slowly.'], 0, 'The fact explains it: <b>one broken letter</b> and the Torah cannot be used.'),
    P('Why did Abba stop writing?', ST[1], ['Ink spread toward the next letter.', 'Avrumi called him to come and eat.', 'His quill broke in half.'], 0, 'A drop of <b>ink spread toward the next letter</b>.'),
    W(RT, 'What does Abba mean: a Torah needs every letter?', ['Binyamin', 'One missing letter and it cannot be used.'], ['Dovid', 'Letters are pretty.'], 0, 'Binyamin uses the fact: <b>one letter missing, it cannot be used</b>.', { c: ['Naftali', 'Abba likes to count.'], show: NB(NF[2]) })
  ],
  L3: [
    So(WH, BINS, [['Writing a Torah takes a year.', 0], ['Abba dipped his quill.', 1], ['Each letter stands alone.', 2], ['Avrumi asked a question.', 1]], 'Nonfiction only: <b>a year</b>. Story only: <b>Abba dipped, Avrumi asked</b>. Both: <b>each letter alone</b>.', { show: NB(NF[1] + ' ' + NF[3]) + SB(ST[2]) }),
    P('Why did Abba scrape the ink?', ST[2], ['So no letter would touch another.', 'So the klaf would look shiny and new.', 'So Avrumi could have a turn to try it too.'], 0, 'The fact: <b>no letter may touch another</b>.'),
    P('What do both texts teach?', '', ['Every letter matters.', 'Ink is cheap.', 'Writing a Torah is quick and fast.'], 0, 'Both show: <b>every letter matters</b>.'),
    P('Why read them side by side?', '', ['The facts explain the story.', 'Both are made up.', 'Both are long lists of facts and numbers.'], 0, '<b>The facts explain the story.</b>')
  ],
  check: [
    So(WH, BINS, [['The boxes must be square.', 0], ['Zeidy took out black paint.', 1], ['A worn strap is painted black.', 2], ['The bar mitzvah was next week.', 1]], 'Nonfiction only: <b>square boxes</b>. Story only: <b>Zeidy, the bar mitzvah</b>. Both: <b>a worn strap is painted</b>.', { show: NB(NF2[0] + ' ' + NF2[1]) + SB(ST2[2]) }),
    So(WH, BINS, [['A sofer writes the parshiyos.', 0], ['Shloimy asked a question.', 1], ['Tefillin have leather straps.', 2], ['Zeidy nodded.', 1]], 'Nonfiction only: <b>the sofer</b>. Story only: <b>Shloimy asked, Zeidy nodded</b>. Both: <b>the straps</b>.', { show: NB(NF2[0] + ' ' + NF2[2]) + SB(ST2[1] + ' ' + ST2[3]) }),
    F('Tap every fact from the nonfiction.', ['The boxes must be square.', 'Zeidy looked closely.', 'The straps must be black outside.', 'Shloimy asked a question.'], ['The boxes must be square.', 'The straps must be black outside.'], 'Facts: <b>square boxes, black straps</b>.', { show: NB(NF2[0] + ' ' + NF2[1]) }),
    F('Tap every part only the story shows.', ['Zeidy painted the spot.', 'The boxes are square.', 'Shloimy asked if it was needed.', 'The parshiyos are on klaf.'], ['Zeidy painted the spot.', 'Shloimy asked if it was needed.'], 'Only the story: <b>Zeidy and Shloimy</b>.', { show: SB(ST2[2] + ' ' + ST2[3]) }),
    W(RT, 'Why did Zeidy paint the gray spot?', ['Binyamin', 'The straps must be black. The nonfiction says so.'], ['Avrumi', 'Zeidy liked the color black.'], 0, 'Binyamin uses the fact: <b>the straps must be black</b> on the outside.', { c: ['Naftali', 'He wanted to buy new tefillin.'], show: NB(NF2[1]) + SB(ST2[1] + ' ' + ST2[2]) }),
    P('Which is nonfiction?', '', ['How Tefillin Are Made', 'The Gray Spot, a story', 'The Road From Toledo, a novel'], 0, 'True facts: <b>How Tefillin Are Made</b>.'),
    P(WH, NB(NF2[0]) + SB(ST2[0]) + '<b>The boxes must be perfectly square.</b>', WA, 0, 'The rule about square boxes is <b>only in the nonfiction</b>.'),
    P(WH, NB(NF2[1]) + SB(ST2[2]) + '<b>Zeidy took a bottle of black paint.</b>', WA, 1, 'Zeidy and his paint are <b>only in the story</b>.'),
    P('Why did Zeidy stop?', ST2[1], ['One spot on the strap had turned gray.', 'Shloimy put the box on upside down.', 'He forgot where the paint was.'], 0, '<b>One spot had turned gray.</b> The nonfiction says why that matters.'),
    P('What does Zeidy\'s answer teach?', ST2[3], ['Every part of the mitzvah counts.', 'Paint is easy to find in any drawer.', 'Tefillin are only for big boys.'], 0, 'He said it: <b>every part of the mitzvah counts</b>.'),
    P('Why read them side by side?', '', ['The facts explain the story.', 'Both are made up by the author.', 'Both are lists of numbers.'], 0, '<b>The facts explain the story.</b>')
  ],
  done: { say: 'I can read them side by side!', pic: '/pics/kkriyah-torah.webp', alt: 'A sefer Torah in a plain blue velvet cover with gold bands',
    made: 'My side by side chart', home: 'Read a true page and a story on the same topic. What is in both?' }
});
