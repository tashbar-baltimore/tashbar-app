/* v2/app/reading/r7-1.js: Reading Level 7, Lesson 1: A word part that unlocks new words (RDG.L07.01). Built by seat RD-BUILD-78;
   rebuilt 2026-12-22 by seat Z-READ against the faults Meir found in r7-2 (MONDAY START HERE, section 3).
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4: Tools for Literacy = vocabulary + a word part, then
   Before You Read, then the frum story). The stories "The Shul Moves" (taught) and "The Esrog Shop" (the check) are our own.
   Middah: kavod for seforim (a Chumash goes on top; the Sifrei Torah are carried in arms, with singing).
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R7-1): warm-up, then ONE teaching walk through one story in
   its order (Watch me then Together for each step: 1 find port in porters, 2 add the other part in transport, 3 check that carry
   fits, with portion), a short try of 6, and the check on a NEW story (CK), never the story he was taught on (gr-unit.js C.short).
   Z-READ fixes: no tap that only copies words he was just told (was "Where was the shul moving? Tap 2 words"); every "he" or "him"
   has one person it can be; nothing is asked that the story does not say; tapped paragraphs carry no quote marks; REV-RD78's
   notes (rd78-fresh.json): "which way" line gone, 'sport' is no longer offered as a part of transport, the check no longer
   repeats the Together item on the same paragraph.
   Rules taught: find the part you know (port means carry), then the other part (trans across, ex out, im in, -able can be,
   -er a person who); port is a word part only when carry fits the meaning (portion: a part; sport: a game; portrait: a painting).
   Builds on r6-1 (pre means before, re means again), which the warm-up brings back.
   Two-right test: every meaning pick has one choice the sentence shows; decoys are what the text rules out or the opposite
   (in/out, across/back); every "Which word has port that means carry?" offers one carry word and two just-letters words;
   the sorts were checked word by word against all three bins (port: carry / pre: before / just letters).
   Who's right?: Avrumi (we), Tzvi Hirsch (we), Yehuda (check); wrong: Naftali, Chaim, Binyamin, Shmuli, Dovid. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var RT = 'Who\'s right?', WF = 'Which word fits?', PC = 'Which word has port that means carry?', EV = 'Tap every word where port means carry.';
var BINS = ['port: carry', 'pre: before', 'just letters'];
var PIC = '/pics/rd7-shul-moves.webp', ALT = 'Boys carry boxes of seforim and a rolled carpet from the shul to a van, while Reb Shimon watches from the door';   /* Dot, order R78-1-1, placed 2026-12-23 */
/* on this picture the note is narrower (bottom right, under the van's open back), so the boxes in the van stay in view (step 2 is
   transport: the van carries the boxes across) and Reb Shimon and the boys are not covered; this page only (stage/pv.css: 33%) */
document.head.insertAdjacentHTML('beforeend', '<style>.pv-scene .pv-note{width:22%}@media (max-width:999px),(orientation:portrait){.pv-scene .pv-note{width:26%}}</style>');
/* the story he is taught on */
var CH = [
  'The old shul on Glen Avenue was moving to a new building down the street. On Sunday morning, Yehuda and his friends came to help carry the seforim.',
  'Reb Shimon, the gabbai, gave each boy a job. He said they were his porters for the day.',
  'Avrumi carried the portable shtender. It folded flat, so one boy could lift it and take it anywhere.',
  'A van would transport the big boxes across the street. But the Sifrei Torah would not go in the van. The men would carry them in their arms, with singing.',
  'Tzvi Hirsch opened a heavy box. Reb Shimon told Tzvi Hirsch that the seforim were imported from Eretz Yisrael. They came in on a ship last year.',
  'By noon, the porters had filled the new shelves. Reb Shimon gave each boy a portion of cake. He said that today they carried more than boxes. They carried kavod for the Torah.'
];
/* a new story for the check: the same skill, words he has not seen in a story yet */
var CK = [
  'Each fall, Mr. Gold imports esrogim from Eretz Yisrael. They come in by plane, in boxes packed with soft paper.',
  'Shmuli works in the shop after school. He is a porter there. He carries the heavy boxes from the truck to the back room.',
  'Mr. Gold keeps a portable table by the door. It folds up, so Shmuli can take it out to the sidewalk on busy days.',
  'Before Sukkos, Mr. Gold gives Shmuli a portion of the money they made. Shmuli puts part of it in the tzedakah box.',
  'After Sukkos, a truck transports the boxes that are left across the city to the shul.'
];
GRU({
  id: 'rd-r7-1', code: 'RDG.L07.01', game: { game: 'word-tower', skill: 'RDG.L07.01' }, shufPicks: true, short: true,
  grower: { label: 'Story shelf', slots: 24 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can use a word part I know to unlock a new word.',
  builds: 'Level 6, Lesson 1: before you read: words and a word part',
  photos: [[PIC, ALT], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'The Shul Moves', title: 'Unlock a new word', pic: PIC, alt: ALT,
    lines: ['<b>The Shul Moves</b>', 'A story about carrying seforim.', 'Today: a word part that means carry.'] },
  hookb: P('What does a porter do?', 'At the train station, a porter took our heavy bags to the train.', ['He carries things for people.', 'He sells tickets at a window.', 'He drives the train to the city.'], 0, 'He took our bags to the train: a porter <b>carries things</b>.', { pay: 'Porter!' }),
  warm: [
    P('What does pre mean in prepaid?', '<b>prepaid</b>', ['before', 'again', 'across'], 0, 'Prepaid is paid <b>before</b>.'),
    P('Which word has pre that means before?', '', ['preheat', 'pretzel', 'pretty'], 0, 'Heat before: <b>preheat</b>. Tzel and tty are not words.')
  ],
  /* one walk through the story, in its order: each step adds one move to the one before */
  teach: [
    { label: 'find the part you know', title: 'Step 1: find the part you know', text: 'He said they were his porters for the day.',
      steps: [['Reb Shimon gives the boys a name: <b>porters</b>. A new word!', [5], 'hA'], ['Find the part you know: <b>port</b>. Port means carry.', [5], 'hD'], ['Er means a person who. Porters are <b>people who carry</b>. That is their job today.', [5], 'hB']],
      end: 'Step 1: find the part you know. Port means carry.' },
    { label: 'add the other part', title: 'Step 2: add the other part', text: 'A van would transport the big boxes across the street.',
      steps: [['Another new word: <b>transport</b>. Step 1: port, carry.', [3], 'hA'], ['Step 2: the other part. <b>Trans</b> means across.', [3], 'hD'], ['Carry across. The story agrees: <b>across</b> the street!', [3, 7], 'hB']],
      end: 'Step 2: add the other part. Then read the sentence to see that it fits.' },
    { label: 'check that carry fits', title: 'Step 3: check that carry fits', text: 'Reb Shimon gave each boy a portion of cake.',
      steps: [['<b>portion</b> has port in it too.', [6], 'hA'], ['Try carry: a carry of cake? It does not fit.', [6], 'hD'], ['A portion is <b>a part</b> of the cake. Here port is just letters.', [6, 8], 'hB']],
      end: 'Step 3: port means carry only when carry fits the meaning.' }
  ],
  we: [
    P('What does portable mean?', CH[2], ['easy to carry', 'too heavy to lift', 'made of wood'], 0, 'Port means carry, able means can be. It folded flat and one boy took it anywhere: <b>easy to carry</b>.', { hint: 'Step 1: port. Step 2: able means can be.' }),
    W(RT, CH[4] + ' What does imported mean here?', ['Tzvi Hirsch', 'Carried in from another land. They came in on a ship.'], ['Naftali', 'Very old. The box was heavy.'], 0, 'Port is carry, im is in: <b>carried in</b>. The story agrees: they came in on a ship.', { c: ['Chaim', 'Sent out. They went to Eretz Yisrael.'], hint: 'Port means carry. Im means in. Then check the story.', pay: 'Carried in!' }),
    W(RT, 'Look at <b>sport</b>. Does port mean carry here?', ['Avrumi', 'No. A sport is a game. Carry does not fit.'], ['Binyamin', 'Yes. It has p, o, r, t in it.'], 0, 'Avrumi did step 3: a sport is <b>a game</b>, so carry does not fit.', { c: ['Shmuli', 'Yes. You carry a ball in a sport.'], hint: 'Step 3: try carry. Does it fit?', pay: 'Avrumi checked the meaning!' })
  ],
  levels: ['Level 1: port means carry', 'Level 2: The Shul Moves', 'Level 3: carry, or just letters?'],
  L1: [
    So('Sort them.', BINS, [['porter', 0], ['preheat', 1], ['portion', 2], ['transport', 0], ['sport', 2], ['predawn', 1]], 'Carry: <b>porter, transport</b>. Before: <b>preheat, predawn</b>. Just letters: <b>portion, sport</b>.'),
    T('The porter carried a portrait and a portable lamp after the sport.', ['porter', 'portable'], EV, 'A person who carries, can be carried: <b>porter, portable</b>. A portrait is a painting; a sport is a game.'),
    P('Ex means out. What does export mean?', 'Eretz Yisrael exports oranges to lands far away.', ['carry out', 'carry in', 'carry back'], 0, 'Ex + port: <b>carry out</b>, to lands far away.'),
    P('Which part of transport means across?', '<b>transport</b>', ['trans', 'port', 'ex'], 0, '<b>Trans</b> means across. Port means carry.')
  ],
  L2: [
    T(CH[5], ['porters'], EV, '<b>porters</b>: people who carry. A portion is a part, so its port is just letters.'),
    P('Why does the word porters fit the boys?', CH[1], ['They carried the seforim for him.', 'They read the seforim to him.', 'They built the new shelves for him.'], 0, 'Port means carry: the boys came to <b>carry the seforim</b>.'),
    P('How did the Sifrei Torah move?', CH[3], ['The men carried them in their arms.', 'A boy put them in a big box.', 'They stayed in the old shul.'], 0, 'Not in the van: <b>the men carried them in their arms</b>, with singing.'),
    P('What did Reb Shimon mean by kavod?', CH[5], ['They showed respect for the Torah.', 'They carried more boxes than the men.', 'They ate all the cake.'], 0, 'Kavod is respect: <b>they showed respect for the Torah</b>.')
  ],
  L3: [
    P(PC, '', ['import', 'portion', 'sport'], 0, 'Carry in: <b>import</b>. A portion is a part; a sport is a game.'),
    P(WF, '<b>The ship will ___ the cars across the sea.</b>', ['transport', 'important', 'portrait'], 0, 'Carry across: <b>transport</b>.'),
    So('Sort them.', BINS, [['portrait', 2], ['export', 0], ['prepaid', 1], ['portable', 0], ['precut', 1], ['portion', 2]], 'Carry: <b>export, portable</b>. Before: <b>prepaid, precut</b>. Just letters: <b>portrait, portion</b>.'),
    W(RT, 'What does portrait mean?', ['Yehuda', 'A painting of a person. Carry does not fit.'], ['Naftali', 'A picture you carry. It has port in it.'], 0, 'Yehuda did step 3: a portrait is <b>a painting</b>, so port is just letters.', { c: ['Dovid', 'A box you carry a picture in.'] })
  ],
  check: [
    T(CK[1], ['porter'], EV, 'A <b>porter</b> carries the boxes.'),
    T(CK[3], ['portion'], 'Tap the word where port is just letters.', 'A <b>portion</b> is a part. Carry does not fit.'),
    T('After the sport, the porter ate a portion of soup.', ['porter'], EV, 'A <b>porter</b> carries things. A sport is a game; a portion is a part.'),
    T('The porter will transport the shtender and eat a portion of cake.', ['porter', 'transport'], EV, 'A person who carries, carry across: <b>porter, transport</b>. A portion is a part.'),
    So('Sort them.', BINS, [['preview', 1], ['import', 0], ['sport', 2], ['portable', 0], ['portrait', 2], ['precut', 1]], 'Carry: <b>import, portable</b>. Before: <b>preview, precut</b>. Just letters: <b>sport, portrait</b>.'),
    T(CK[2], ['folds', 'up'], 'Which words show the table is portable? Tap 2.', 'It <b>folds up</b>, so Shmuli can carry it out.'),
    P('What does imports mean here?', CK[0], ['brings in from another land', 'sends out to another land', 'grows in his own yard'], 0, 'Im + port: carry in. They come in by plane: <b>brings in from another land</b>.'),
    P('What does transports mean here?', CK[4], ['carries across', 'carries back', 'keeps in one place'], 0, 'Trans + port: <b>carries across</b> the city.'),
    W(RT, CK[3] + ' Does port mean carry in portion?', ['Yehuda', 'No. A portion is a part of the money.'], ['Avrumi', 'Yes. Every word with port means carry.'], 0, 'Yehuda checked the meaning: <b>a part</b> of the money.', { c: ['Binyamin', 'Yes. Shmuli carries the money.'] }),
    P(PC, '', ['export', 'portion', 'portrait'], 0, 'Carry out: <b>export</b>. A portion is a part; a portrait is a painting.'),
    P('How do you unlock a word like export?', '', ['Find the part you know, add the other part, then check that it fits.', 'Count its letters, then guess.', 'Skip it and read the next line.'], 0, '<b>Find the part you know</b> (port), <b>add the other part</b> (ex), and check that carry out fits.'),
    P('What does er mean in porter?', '<b>porter</b>', ['a person who', 'a thing that is carried across', 'before'], 0, 'A porter is <b>a person who</b> carries.')
  ],
  done: { say: 'I can unlock new words!', pic: PIC, alt: ALT,
    made: 'My word-part key', home: 'Find 3 words with port. Does carry fit each one?' }
});
