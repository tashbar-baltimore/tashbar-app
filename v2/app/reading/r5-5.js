/* v2/app/reading/r5-5.js: Reading Level 5, Lesson 5: Nonfiction: compare and sequence (building forms) (RDG.L05.05).
   Seat RD5-BUILD (WS1-CONNEC, session_01CJTs1fjDA4DPEqJgaU7aDy), built 2026-12-22 in the shape of RD-BUILD-5A's r5-1..r5-3.
   SOURCE: her Reaching Higher Parts 1-3 (canva.md section 4). Her text is not used. "Building forms" is read two ways at once:
   the nonfiction is about what bees and wasps build (comb of wax, a nest of paper), and he learns the two forms a nonfiction text
   is built in: steps in order (first, next, then, last) and a compare (both, too, but, unlike). Facts checked: worker bees make wax
   flakes from glands on their bellies, chew them soft and shape six-sided cells that hold honey and young; paper wasps chew wood
   fibre into paper for six-sided cells and store no honey. Picture: the library's core-c45-p-bees (honeybees inside a hive).
   Rules taught: order words tell the steps; compare words tell same and different; the clue words tell the form, and the form
   tells how to read it.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R5-5): today, a warm-up, Watch me then Together for each
   step (steps in order; compare; which form), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the hive stays on every screen; the note fills with his right sentences (the maker's scene.work).
   Two-right test: each order card has one place; each bees/wasps/both card is true of one bin only; "which word fits" decoys
   make the sentence false (Like bees, wasps make no honey) or break it. Tap rule: a tap word is once in its block.
   Who's right?: Yehuda (we), Dovid (L3), Binyamin (check); wrong: Chaim, Eli, Avrumi, Shmuli, Naftali. Builds on: Level 5, Lesson 4. */
var T = GR.tap, P = GR.pick, W = GR.who;
var MIX = function (c) { return c.length === 3 ? [c[2], c[0], c[1]] : c.length === 4 ? [c[2], c[0], c[3], c[1]] : c; };
var So = function (say, bins, cards, why, o) { return GR.sort(say, bins, MIX(cards), why, o); };
var RT = 'Who\'s right?', WF = 'Which word fits?', BW = ['bees', 'both', 'wasps'];
var PIC = '/pics/core-c45-p-bees.webp', ALT = 'Honeybees close together inside a hive, on the comb';
var CH = [
  'How Bees Build: A honeybee hive is full of comb. Comb is made of wax cells with six sides.',
  'First, young bees make wax. Thin flakes of wax come out of their bellies.',
  'Next, the bees chew the flakes to make them soft. Then they press the wax into six-sided cells.',
  'Last, the bees fill the cells. Some cells hold honey. Some hold baby bees.',
  'Paper wasps build cells too. But they do not make wax. They chew bits of wood into paper.',
  'Both nests have six-sided cells. Unlike a hive, a paper wasp nest has no honey in it.'
];
GRU({
  id: 'rd-r5-5', code: 'RDG.L05.05', game: { game: 'word-tower', skill: 'RDG.L05.05' }, shufPicks: true, short: true,
  grower: { label: 'Comb cells', slots: 24 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can read a fact text that tells steps or compares.',
  builds: 'Reading Level 5, Lesson 4: compare two stories',
  hook: { label: 'How Bees Build', title: 'Steps and compare', pic: PIC, alt: ALT,
    lines: ['<b>Bees build with wax. Wasps build with paper.</b>', 'How? In what order?', 'Today: read the steps and compare.'] },
  hookb: P('What are bee cells made of?', CH[0], ['wax', 'paper', 'wood'], 0, 'Comb is made of <b>wax</b> cells.', { pay: 'You read a fact!' }),
  warm: [
    P('What was the same in both stories?', 'Tenth Man: snow, a shovel, a minyan. Last Challah: an empty shelf, a challah, Shabbos.', ['The lesson: help a neighbor.', 'The place: a snowy street.', 'The problem: an empty shelf.'], 0, 'The events were different. <b>The lesson</b> was the same.'),
    T(CH[1], ['flakes'], 'Tap the word that means thin little pieces.', 'Thin <b>flakes</b> of wax.')
  ],
  teach: [
    { label: 'steps in order', title: 'Steps in order', text: 'First, bees make wax. Next, they chew it. Then they press it into cells.',
      steps: [['<b>First</b>: step 1.', [0, 1, 2, 3], 'hA'], ['<b>Next</b>: step 2.', [4, 5, 6, 7], 'hB'], ['<b>Then</b>: step 3.', [8, 9, 10, 11, 12, 13], 'hD']],
      end: 'Order words: first, next, then, last. They tell the steps.' },
    { label: 'compare', title: 'Same and different', text: 'Both build six-sided cells, but bees use wax and wasps use paper.',
      steps: [['<b>Both</b>: what is the same.', [0, 1, 2, 3], 'hA'], ['<b>But</b>: a difference comes next.', [4], 'hD'], ['Bees use <b>wax</b>. Wasps use <b>paper</b>.', [5, 6, 7, 8, 9, 10, 11], 'hB']],
      end: 'Compare words: both, too, but, unlike.' },
    { label: 'which form', title: 'Steps, or same and different?', text: 'Last, the bees fill the cells. Unlike bees, wasps make no honey.',
      steps: [['<b>Last</b> is an order word. This part tells steps.', [0], 'hA'], ['<b>Unlike</b> is a compare word. This part compares.', [6], 'hD'], ['The difference: wasps <b>make no honey</b>.', [8, 9, 10, 11], 'hB']],
      end: 'The clue words tell the form: steps, or same and different.' }
  ],
  we: [
    T(CH[2], ['Next'], 'Tap the order word for step 2.', '<b>Next</b>: step 2. They chew the wax.', { hint: 'First, next, then or last.' }),
    T(CH[4], ['But'], 'Tap the word that starts a difference.', '<b>But</b>: wasps do not make wax.', { hint: 'Both, too, but or unlike.' }),
    W('Steps, or same and different?', CH[5], ['Yehuda', 'Same and different. It says both and unlike.'], ['Chaim', 'Steps. It tells what comes first.'], 0, 'Yehuda found the clue words: <b>both</b> and <b>unlike</b>. It compares.', { c: ['Eli', 'A story about a boy.'], hint: 'Look for first or both.' })
  ],
  levels: ['Level 1: steps in order', 'Level 2: compare', 'Level 3: which form'],
  L1: [
    So('Put the steps in order.', ['first', 'next', 'then', 'last'], [['Bees make wax.', 0], ['They chew the wax.', 1], ['They press it into cells.', 2], ['They fill the cells.', 3]], 'Make wax, <b>chew</b> it, <b>press</b> cells, <b>fill</b> them.'),
    T(CH[1], ['First'], 'Tap the order word.', '<b>First</b>: the bees make wax.'),
    T(CH[3], ['Last'], 'Tap the word for the last step.', '<b>Last</b>: they fill the cells.'),
    P('What do bees do right after they chew the wax?', CH[2], ['They press it into cells.', 'They make wax.', 'They fill the cells.'], 0, 'Chew, <b>then press it into cells</b>.'),
    T(CH[1], ['bellies'], 'Where does the wax come from? Tap the word.', 'It comes out of their <b>bellies</b>.'),
    P('Which step comes first?', '', ['Bees make wax.', 'Bees fill the cells.', 'Bees press the cells.'], 0, 'First: <b>bees make wax</b>.')
  ],
  L2: [
    So('Bees, wasps, or both?', BW, [['make wax', 0], ['six-sided cells', 1], ['chew wood', 2]], 'Bees <b>make wax</b>. Wasps <b>chew wood</b>. Both have <b>six-sided cells</b>.'),
    T(CH[4], ['wood'], 'What do wasps chew? Tap the word.', 'They chew bits of <b>wood</b> into paper.'),
    T(CH[4], ['too'], 'Tap the word that tells same.', 'Wasps build cells <b>too</b>. That is the same.'),
    P(WF, 'Both bees ___ wasps build six-sided cells.', ['and', 'but', 'or'], 0, 'Both ... <b>and</b>: the same for two.'),
    P(WF, '___ bees, wasps do not make wax.', ['Unlike', 'Like', 'Both'], 0, 'Bees make wax; wasps do not: <b>unlike</b>.'),
    P('How are the nests different?', '', ['One has honey. One has none.', 'Both have six-sided cells.', 'Both are made of wax.'], 0, 'A hive has honey. <b>A wasp nest has none.</b>'),
    T(CH[5], ['Unlike'], 'Tap the word that starts a difference.', '<b>Unlike</b>: a wasp nest has no honey.'),
    P('What is the same in both nests?', '', ['six-sided cells', 'wax', 'honey'], 0, 'Both have <b>six-sided cells</b>.')
  ],
  L3: [
    So('Steps, or same and different?', ['steps', 'same and different'], [['First, bees make wax.', 0], ['Both build cells.', 1], ['Last, they fill the cells.', 0], ['Unlike bees, wasps chew wood.', 1]], '<b>First, last</b>: steps. <b>Both, unlike</b>: compare.'),
    W('Steps, or same and different?', 'Last, the bees fill the cells.', ['Dovid', 'Steps. Last is an order word.'], ['Avrumi', 'Same and different. It compares.'], 0, 'Dovid found the order word: <b>last</b>. It tells a step.', { c: ['Shmuli', 'A story. It has a problem.'], pay: 'You found the form!' }),
    P('You want to know how to build a sukkah. Which form fits?', '', ['steps in order', 'same and different', 'a story with a problem'], 0, 'Building it: <b>steps in order</b>.'),
    P('You want to know how bees and wasps are not alike. Which form fits?', '', ['same and different', 'steps in order', 'a list of names'], 0, 'Not alike: <b>same and different</b>.'),
    T(CH[3], ['honey'], 'What food do some cells hold? Tap it.', 'Some cells hold <b>honey</b>.'),
    P('A text says first, next, then. What does it tell?', '', ['steps in order', 'what is the same', 'who is right'], 0, 'Order words: <b>steps in order</b>.')
  ],
  check: [
    T(CH[2], ['Then'], 'Tap the order word for step 3.', '<b>Then</b> they press the wax into cells.'),
    So('Put the steps in order.', ['first', 'next', 'last'], [['Wax comes out of their bellies.', 0], ['Bees chew the wax soft.', 1], ['Bees fill the cells.', 2]], 'Make wax, <b>chew</b> it, <b>fill</b> the cells.'),
    T(CH[5], ['Both'], 'Tap the word that tells same.', '<b>Both</b> nests have six-sided cells.'),
    So('Bees, wasps, or both?', BW, [['wax', 0], ['six-sided cells', 1], ['paper', 2]], 'Bees: <b>wax</b>. Wasps: <b>paper</b>. Both: <b>six-sided cells</b>.'),
    T(CH[0], ['six'], 'How many sides does each cell have? Tap the word.', 'Each cell has <b>six</b> sides.'),
    P(WF, 'First, bees make wax. ___, they chew it.', ['Next', 'Unlike', 'Both'], 0, 'Step 2: <b>next</b>.'),
    P(WF, '___ bees, wasps make no honey.', ['Unlike', 'Because', 'Like'], 0, 'A difference: <b>unlike</b>.'),
    W('Steps, or same and different?', 'Bees use wax, but wasps use paper.', ['Binyamin', 'Same and different. But tells it.'], ['Naftali', 'Steps. It tells what comes next.'], 0, 'Binyamin found <b>but</b>: it compares.', { c: ['Chaim', 'A story about a boy.'] }),
    P('How do bees make the flakes soft?', CH[2], ['They chew them.', 'They fill them with honey.', 'They press them into cells.'], 0, 'They <b>chew</b> the flakes soft.'),
    P('How do you read a steps text?', '', ['Find the order words. Follow the steps.', 'Read only the last line, and skip the rest.', 'Look for a name.'], 0, '<b>Find the order words. Follow the steps.</b>'),
    P('How do you read a compare text?', '', ['Find what is the same and what is different.', 'Count how many steps there are in the text.', 'Read the title only.'], 0, '<b>Find what is the same and what is different.</b>'),
    P('What do wasps make their nest from?', CH[4], ['wood they chew into paper', 'wax that comes out of their bellies', 'honey'], 0, 'They chew <b>wood into paper</b>.')
  ],
  done: { say: 'I can read steps and compares!', pic: PIC, alt: ALT, made: 'My bee facts', home: 'Tell how you make a sandwich in steps: first, next, last.' }
});
