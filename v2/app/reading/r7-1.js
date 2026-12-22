/* v2/app/reading/r7-1.js: Reading Level 7, Lesson 1: A word part that unlocks new words (RDG.L07.01). Seat RD-BUILD-78.
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4: Tools for Literacy = vocabulary + a word part, then
   Before You Read, then the frum story). The story "The Shul Moves" is our own (her rule: never the book's text), with the
   Glen Avenue cast. Middah: kavod for seforim (a Chumash goes on top; the Sifrei Torah are carried in arms, with singing).
   Engine: ../grammar/gr-unit.js as it is (one engine; RD's choice for reading), shaped like r6-1.
   Rules taught: find the part you know (port means carry), then the other part (trans across, ex out, im in, -able can be,
   -er a person who); port is a word part only when carry fits the meaning (portion: a part; sport: a game; portrait: a
   painting; the oops item). Builds on r6-1 (pre means before, re means again), which the warm-up and mixed review bring back.
   Two-right test: every meaning pick has one choice the sentence shows; decoys are what the text rules out or the opposite
   (in/out, across/back); every "Which word has port that means carry?" offers one carry word and two just-letters words;
   the sorts were checked word by word against all three bins (port: carry / pre: before / just letters).
   Who's right?: Avrumi (we), Tzvi Hirsch (L2), Yehuda (check); oops Naftali. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WF = 'Which word fits?', PC = 'Which word has port that means carry?';
var BINS = ['port: carry', 'pre: before', 'just letters'];
var CH = [
  'The old shul on Glen Avenue was moving to a new building down the street. On Sunday morning, Yehuda and his friends came to help carry the seforim.',
  'Reb Shimon, the gabbai, gave each boy a job. He said they were his porters for the day. A porter is a person who carries things.',
  'Avrumi carried the portable shtender. It folded flat, so one boy could lift it and take it anywhere.',
  'A van would transport the big boxes across the street. But the Sifrei Torah would not go in the van. The men would carry them in their arms, with singing.',
  'Tzvi Hirsch opened a heavy box. Reb Shimon told him the seforim were imported from Eretz Yisrael. They came in on a ship last year.',
  'Binyamin stacked a Chumash under a pile of other books. Yehuda gently stopped him. A Chumash goes on top, and we carry seforim with kavod.',
  'By noon, the new shelves were full. Reb Shimon gave each boy a portion of cake. “Today you carried more than boxes,” he said. “You carried kavod for the Torah.”'
];
GRU({
  id: 'rd-r7-1', code: 'RDG.L07.01', game: { game: 'word-tower', skill: 'RDG.L07.01' }, shufPicks: true, per: 5,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can use a word part I know to unlock a new word.',
  builds: 'Level 6, Lesson 1: before you read: words and a word part',
  photos: [['/pics/core-gm-world-gemara.webp', 'A tall stack of large brown leather seforim'], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'The Shul Moves', title: 'Unlock a new word',
    pic: '/pics/core-gm-world-gemara.webp', alt: 'A tall stack of large brown leather seforim',
    lines: ['<b>The Shul Moves</b>', 'A story about carrying seforim.', 'Today: a word part that means carry.'] },
  hookb: P('What does a porter do?', 'At the train station, a porter took our heavy bags to the train.', ['He carries things for people.', 'He sells tickets at a window.', 'He drives the train to the city.'], 0, 'He took our bags to the train: a porter <b>carries things</b>.', { pay: 'Porter!' }),
  warm: [
    P('What does pre mean in prepaid?', '<b>prepaid</b>', ['before', 'again', 'across'], 0, 'Prepaid is paid <b>before</b>.'),
    P('Which word has pre that means before?', '', ['preheat', 'pretzel', 'pretty'], 0, 'Heat before: <b>preheat</b>. Tzel and tty are not words.')
  ],
  teach: [
    { label: 'port means carry', title: 'The word part port', text: 'A porter carries the boxes to the van.',
      steps: [['<b>porter</b>: port + er. Port means carry.', [1], 'hA'], ['Er means a person who. A porter is <b>a person who carries</b>.', [1, 2], 'hD']],
      end: 'The word part port means carry.' },
    { label: 'unlock the rest', title: 'Find the part you know', text: 'A van will transport the boxes across the street.',
      steps: [['Find the part you know: <b>port</b>, carry.', [3], 'hA'], ['Trans means across. <b>Transport</b>: carry across.', [3, 6], 'hD']],
      end: 'Find the part you know. Then add the other part.' },
    { label: 'does carry fit?', title: 'Not every port', text: 'He ate a portion of cake after the sport.',
      steps: [['<b>portion</b>: a part of the cake. Carry does not fit.', [3], 'hA'], ['<b>sport</b>: a game. Carry does not fit.', [8], 'hB']],
      end: 'Port means carry only when carry fits the meaning.' }
  ],
  we: [
    P('What does portable mean?', CH[2], ['easy to carry', 'too heavy to lift', 'made of wood'], 0, 'It folded flat, and one boy could take it anywhere: <b>easy to carry</b>.', { hint: 'Port means carry. Able means can be.' }),
    T(CH[1], ['person', 'who', 'carries', 'things'], 'What is a porter? Tap 4 words.', 'Reb Shimon says: <b>a person who carries things</b>.', { hint: 'Read what Reb Shimon says.' }),
    P('What does transport mean?', CH[3], ['to carry across', 'to sing on the way', 'to fold it flat'], 0, 'Trans means across: <b>carry across</b> the street.', { hint: 'Find port. Then look at trans.' }),
    W(RT, 'Look at <b>portion</b>. Does port mean carry here?', ['Avrumi', 'No. A portion is a part. Carry does not fit.'], ['Naftali', 'Yes. It starts with p, o, r, t.'], 0, 'Avrumi checks the meaning: a portion is <b>a part</b>, so carry does not fit.', { c: ['Chaim', 'Yes. You carry a portion on a plate.'], hint: 'What is a portion? Does carry fit?', pay: 'Avrumi checked the meaning!' })
  ],
  levels: ['Level 1: port means carry', 'Level 2: The Shul Moves', 'Level 3: carry, or just letters?'],
  L1: [
    T('Eretz Yisrael exports oranges. Ships carry them out to lands far away.', ['carry', 'them', 'out'], 'Export means carry out. Tap 3 words that show it.', 'Ships <b>carry them out</b>: ex means out.'),
    T('The shop imports esrogim. Each fall, they come in by plane from far away.', ['come', 'in'], 'Import means bring in. Tap 2 words that show it.', 'They <b>come in</b> by plane: im means in.'),
    T('The porter lifted our bags onto the cart.', ['lifted', 'our', 'bags'], 'What did the porter carry? Tap 3 words.', 'He <b>lifted our bags</b>: a porter carries things.'),
    P('What does portable mean?', 'This radio is portable. You can take it on a trip.', ['easy to carry', 'hard to hear', 'plugged into a wall'], 0, 'You can take it on a trip: <b>easy to carry</b>.'),
    T('Trucks transport milk across the country.', ['transport', 'across'], 'Tap the port word. Then tap which way.', '<b>Transport</b> ... <b>across</b>: carry across.'),
    P('Which part of transport means carry?', '<b>transport</b>', ['port', 'trans', 'sport'], 0, '<b>port</b> means carry. Trans means across.'),
    P('How can a word part help you?', '', ['It unlocks what a new word means.', 'It tells you how long the word is.', 'It shows where the word is on the page.'], 0, 'A part you know <b>unlocks what a new word means</b>.')
  ],
  L2: [
    T(CH[0], ['help', 'carry'], 'Why did the boys come? Tap 2 words.', 'They came <b>to help carry</b> the seforim.'),
    P('What job did Reb Shimon give the boys?', CH[1], ['He made them porters.', 'He made them drivers.', 'He made them gabbaim.'], 0, 'He said they were <b>his porters for the day</b>.'),
    T(CH[2], ['folded', 'flat'], 'Why could one boy lift it? Tap 2 words.', 'It <b>folded flat</b>: it was portable.'),
    P('How did the Sifrei Torah move?', CH[3], ['The men would carry them in their arms.', 'The van would transport them.', 'A porter would put them in a box on the big van.'], 0, 'Not in the van: <b>the men would carry them in their arms</b>.'),
    W(RT, CH[4] + ' What does imported mean here?', ['Tzvi Hirsch', 'Carried in from another land. They came on a ship.'], ['Binyamin', 'Very old. The box was heavy.'], 0, 'Tzvi Hirsch uses the clue: they <b>came in on a ship</b>.', { c: ['Yehuda', 'Sent out. They went to Eretz Yisrael.'], pay: 'Tzvi Hirsch used the clue!' }),
    T(CH[5], ['goes', 'on', 'top'], 'Where does a Chumash go? Tap 3 words.', 'A Chumash <b>goes on top</b>.', { hint: 'Read what Yehuda tells Binyamin.' }),
    P('What did Reb Shimon mean at the end?', CH[6], ['They showed respect for the Torah.', 'They carried more boxes than the men.', 'They ate too much cake.'], 0, 'Kavod is respect: <b>they showed respect for the Torah</b>.')
  ],
  L3: [
    So('Sort them.', BINS, [['porter', 0], ['transport', 0], ['preheat', 1], ['predawn', 1], ['portion', 2], ['sport', 2]], 'Carry: <b>porter, transport</b>. Before: <b>preheat, predawn</b>. Just letters: <b>portion, sport</b>.'),
    P(PC, '', ['import', 'portion', 'sport'], 0, 'Carry in: <b>import</b>. A portion is a part; a sport is a game.'),
    P(WF, '<b>The ship will ___ the cars across the sea.</b>', ['transport', 'important', 'portrait'], 0, 'Carry across: <b>transport</b>.'),
    P('What does portable mean?', '<b>portable</b>', ['can be carried', 'can be eaten', 'can be folded in half'], 0, 'Port means carry, able means can be: <b>can be carried</b>.'),
    T('The porter carried a portrait and a portable lamp after the sport.', ['porter', 'portable'], 'Tap every word where port means carry.', 'A person who carries, can be carried: <b>porter, portable</b>. A portrait is a painting; a sport is a game.'),
    P('What does exported mean?', 'Last year the farm exported its dates to Europe.', ['sent out to sell', 'brought in to sell', 'kept at home'], 0, 'Ex means out: <b>sent out to sell</b>.')
  ],
  big: { label: 'My word-part key', pic: '/pics/core-gm-world-gemara.webp', alt: 'A tall stack of large brown leather seforim',
    lines: ['<b>Make a key that unlocks port words.</b>', 'Find port. Then the other part.'],
    steps: [
      P('What does port mean?', '', ['carry', 'before', 'again'], 0, 'Port means <b>carry</b>.', { to: 'port = carry' }),
      P('Trans means across. What does transport mean?', '', ['carry across', 'carry out of a place', 'carry in'], 0, 'Trans + port: <b>carry across</b>.', { to: 'transport = carry across' }),
      P('Ex means out. What does export mean?', '', ['carry out', 'carry across', 'carry back'], 0, 'Ex + port: <b>carry out</b>.', { to: 'export = carry out' }),
      P('Im means in. What does import mean?', '', ['carry in', 'carry out', 'carry across'], 0, 'Im + port: <b>carry in</b>.', { to: 'import = carry in' }),
      P('Able means can be. What does portable mean?', '', ['can be carried', 'cannot be carried', 'was carried before'], 0, 'Port + able: <b>can be carried</b>.', { to: 'portable = can be carried' }),
      So('Sort them.', BINS, [['export', 0], ['porter', 0], ['prepaid', 1], ['precut', 1], ['portrait', 2], ['portion', 2]], 'Carry: <b>export, porter</b>. Before: <b>prepaid, precut</b>. Just letters: <b>portrait, portion</b>.')
    ] },
  oops: { who: 'Naftali', say: 'Naftali has an answer. What went wrong?', wrote: 'Naftali says: <b>Portrait means a picture you carry.</b>',
    opts: ['Carry does not fit. A portrait is a painting.', 'Portrait needs a capital letter at the very start.', 'Picture is spelled wrong in what he wrote down.'], right: 0,
    why: 'A portrait is a painting of a person. <b>Carry</b> does not fit, so port is just letters.', pay: 'Check that carry fits!',
    fix: B('Port in portrait is just letters.', 'Fix it. Build it.', 'Carry does not fit, so <b>port is just letters</b>.', ['carry'], { show: fixit('Portrait means a picture you carry.') }) },
  mixed: [
    P('What is the lesson of the story?', CH[6], ['Treat seforim with kavod.', 'Carry boxes as fast as you can.', 'Cake is the best part of a job.'], 0, 'Reb Shimon says they carried kavod for the Torah: <b>treat seforim with kavod</b>.'),
    P('What does pre mean in predawn?', '<b>predawn</b>', ['before', 'again', 'across'], 0, 'Predawn is <b>before</b> dawn.'),
    P(WF, '<b>___ the dough until it is smooth.</b>', ['Knead', 'Need', 'Kneel'], 0, 'Push and fold the dough: <b>knead</b>, with a silent k.'),
    P('What does re mean in refill?', '<b>refill</b>', ['again', 'before', 'carry'], 0, 'To refill is to fill <b>again</b>.')
  ],
  check: [
    T(CH[0], ['new', 'building'], 'Where was the shul moving? Tap 2 words.', 'To a <b>new building</b> down the street.'),
    P('What is a porter?', CH[1], ['a person who carries things', 'a person who reads the Torah', 'the boss of the shul'], 0, 'Reb Shimon says: <b>a person who carries things</b>.'),
    P('What does portable mean?', CH[2], ['easy to carry', 'very heavy and big', 'made for the new shul'], 0, 'One boy could take it anywhere: <b>easy to carry</b>.'),
    W(RT, 'Look at <b>sport</b>. Does port mean carry here?', ['Yehuda', 'No. A sport is a game. Carry does not fit.'], ['Avrumi', 'Yes. Every word with port means carry.'], 0, 'Yehuda checks the meaning: a sport is <b>a game</b>.', { c: ['Binyamin', 'Yes. You carry a ball in a sport.'] }),
    P(PC, '', ['export', 'portion', 'portrait'], 0, 'Carry out: <b>export</b>. A portion is a part; a portrait is a painting.'),
    T('The porter will transport the shtender and eat a portion of cake.', ['porter', 'transport'], 'Tap every word where port means carry.', 'A person who carries, carry across: <b>porter, transport</b>. A portion is a part.'),
    T(CH[4], ['came', 'in'], 'Imported means brought in. Tap 2 words that show it.', 'They <b>came in</b> on a ship.'),
    P('What does transport mean?', CH[3], ['carry across', 'carry back', 'keep in place'], 0, 'Across the street: <b>carry across</b>.'),
    T(CH[5], ['with', 'kavod'], 'How do we carry seforim? Tap 2 words.', 'We carry seforim <b>with kavod</b>.'),
    P('How do you unlock a word like export?', '', ['Find the part you know, then the other part.', 'Look at how many letters it has, then guess.', 'Skip it and read the next line.'], 0, '<b>Find the part you know</b> (port), <b>then the other part</b> (ex).'),
    P('What does imported mean?', CH[4], ['brought in from far away', 'sent out to far away', 'made by hand in the old shul'], 0, 'They came in on a ship: <b>brought in from far away</b>.'),
    P('What does er mean in porter?', '<b>porter</b>', ['a person who', 'a thing that is carried across', 'before'], 0, 'A porter is <b>a person who</b> carries.')
  ],
  done: { say: 'I can unlock new words!', pic: '/pics/core-gm-world-gemara.webp', alt: 'A tall stack of large brown leather seforim',
    made: 'My word-part key', home: 'At home, find 3 words with port. Does carry fit each one?' }
});
