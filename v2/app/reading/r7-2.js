/* v2/app/reading/r7-2.js: Reading Level 7, Lesson 2: How a character changes (RDG.L07.02). Built by RD-BUILD-78; teaching rebuilt by
   RD78-FIX 2026-12-22 after the HoS review (STATUS F: "3 thin, disconnected teaching pieces against 40+ questions; low-value taps; the
   same story again in the final check; 'Zalmy' unclear who 'he' is; it asks who shelved the Chumash, but the story only says he wanted to").
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4: the frum story, then After You Read). The story "The Last
   Box" is our own and goes on from r7-1 "The Shul Moves" (same day, same boys). Middah: kavod for seforim, passed down.
   Engine: ../grammar/gr-unit.js as it is; the short shape (TEACH, PRACTICE, DEEPEN 1b: its Word Tower level follows): each Watch me is
   followed by its Together, a try of 6, the check.
   THE TEACHING IS ONE WALK THROUGH ONE STORY, in its order: (1) before: a clue in what he does, and the trait it shows (careless);
   (2) the cause: what happened, and why it changed him (his great-zeidy's Chumash: the seforim are his family's); (3) after: the
   signal "After that", a new clue, the new trait (careful), and the compare. Practice climbs: clue and trait in the taught story;
   the cause in new short stories (every "he" named: Zalmy, Gavi); a change inside him or around him. The check is a NEW story
   (CK, "Ari's Bike"), never the taught one.
   Two-right test: every clue tap names the trait it shows; every cause pick has one cause the story says and decoys it never says
   (no "he fell" decoy in Ari's story, where the fall only sets up the cause); start/end items are pinned to one paragraph; no
   question asks what the story does not say (Binyamin only WANTED to shelve the Chumash: nothing asks who did).
   Story paragraphs he taps have no dialogue quotes (an opening quote is left alone at a line end, r7-1 note).
   Who's right?: Tzvi Hirsch (we), Yehuda (L2), Avrumi (check). Builds on: Level 7, Lesson 1 (port means carry). */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var RT = 'Who\'s right?', SE = 'At the start or at the end?';
var BINS = ['at the start', 'what changed him', 'at the end'];
var PIC = '/pics/rd7-last-box.webp', ALT = 'In an almost empty shul room, Binyamin kneels by the last box and holds a very old Chumash; Tzvi Hirsch stops at the door';
var VAN = '/pics/rd7-shul-moves.webp', VALT = 'Boys carry boxes of seforim from the shul to a van; Binyamin, in a green jacket, lifts a box into the van';
var CH = [
  'Binyamin did not want to help move the shul. He wanted to play ball. He dragged his feet up the steps and sighed loudly.',
  'Binyamin grabbed a box of seforim and dropped it on the van floor with a thud. He muttered that faster was better.',
  'Then Reb Shimon opened an old, worn Chumash. Inside was a name in faded ink. It was the name of Binyamin\'s great-zeidy.',
  'Binyamin held the Chumash for a long time. His great-zeidy had carried it across the sea as a boy. Binyamin\'s hands were very still.',
  'After that, Binyamin lifted each box slowly. He set every box down gently. He checked that no sefer was upside down.',
  'A small boy named Avi tossed a Siddur onto a pile. Binyamin knelt beside Avi. He showed Avi how to kiss the Siddur and put it on top.',
  'At the end of the day, Binyamin was the last one to leave. He wanted to put the old Chumash on the new shelf himself.'
];
/* the check story: a new boy, a new change */
/* the check is shuffled: every check item shows the part of Ari's story it asks about */
var SP = function () { return '<p class="spsent">' + [].slice.call(arguments).join(' ') + '</p>'; };
var CK = [
  'Ari never let anyone ride his new bike. When his little brother Meir asked for a turn, Ari said no and rode away fast.',
  'Then Ari fell off the bike and hurt his knee. For a week, Ari had to stay on the couch, and the bike stood in the hall.',
  'Every day, Meir sat with Ari. Meir brought him books and gave him half of his own snack.',
  'When his knee was better, Ari wheeled the bike to Meir. Ari held the seat steady and told Meir to go first.'
];
GRU({
  id: 'rd-r7-2', code: 'RDG.L07.02', game: { game: 'word-tower', skill: 'RDG.L07.02' }, shufPicks: true, short: true,
  grower: { label: 'Story shelf', slots: 24 },
  /* FIX-R72 2026-12-23 (Dot's QA): Step 1 shows the van loading it models (Dot's r7-1 picture, the same boys); the note starts empty at each
     new example, so the warm-up's answers are never pinned beside the van box drop */
  scene: { pic: PIC, alt: ALT, pics: [{ at: /^(hookb|review1|teach1|we1)$/, pic: VAN, alt: VALT, note: false }], clear: /^(teach\d|practice|check)/ },
  skill: 'I can tell how a character changes and what changed him.',
  builds: 'Level 7, Lesson 1: a word part that unlocks new words',
  photos: [[PIC, ALT], [VAN, VALT], ['/pics/core-gm-world-chumash.webp', 'A closed sefer with a blue velvet cover and gold edges']],
  hook: { label: 'The Last Box', title: 'How a character changes', pic: PIC, alt: ALT,
    lines: ['<b>The Last Box</b>', 'Binyamin did not want to help.', 'By night, he was a different boy.'] },
  /* FIX-R72: the opening question shows the lines it asks about (it had no text), and one warm-up does the work of the two (port = carry, with sport as the trap) */
  hookb: P('What will this story show?', '<p class="spsent">Binyamin did not want to help. By night, he was a different boy.</p>', ['how Binyamin changes', 'how to pack a van', 'who wins a ball game'], 0, '<b>A different boy</b> tells you: the story shows <b>how Binyamin changes</b>. Watch for what changed him.', { pay: 'You saw where it is going!' }),
  warm: [
    T('The porter will transport the boxes after the sport.', ['porter', 'transport'], 'Port can mean carry. Tap every word where it does.', 'A <b>porter</b> carries. To <b>transport</b> is to carry across. A sport is a game: no carrying.')
  ],
  /* one walk through The Last Box: before, the cause, after */
  teach: [
    { label: 'before', title: 'Step 1: before. Find a clue.', text: 'Binyamin grabbed a box of seforim and dropped it on the van floor with a thud.', marks: true,
      steps: [['What does he do? He <b>dropped</b> a box of seforim <b>with a thud</b>.', [7, 13, 14, 15], 'hA'], ['A box of seforim, dropped. That clue shows he is <b>careless</b>.', [5], 'hD']],
      end: 'Step 1: what he does is a clue. It shows what he is like.' },
    { label: 'the cause', title: 'Step 2: what changed him, and why', text: 'Inside the old Chumash was the name of his great-zeidy.', marks: true,
      steps: [['What happens: Reb Shimon opens <b>the old Chumash</b>.', [1, 2, 3], 'hD'], ['Inside is the name of <b>his great-zeidy</b>. His great-zeidy carried it across the sea.', [8, 9], 'hD'], ['Why does it change him? This sefer is <b>his family\'s</b>. Now seforim matter to him.', [], 'hB']],
      end: 'Step 2: find what happened, and why it changed him.' },
    { label: 'after', title: 'Step 3: after. Find a new clue.', text: 'After that, Binyamin set every box down gently.', marks: true,
      steps: [['<b>After that</b> tells you: here comes the change.', [0, 1], 'hB'], ['The new clue: he sets every box down <b>gently</b>. Now he is <b>careful</b>.', [8], 'hA'], ['Before: careless. After: careful. The old Chumash changed him.', [], 'hD'], ['The change is <b>in him</b>: how he acts. The van getting full is a change <b>around him</b>.', [], 'hB']],
      end: 'Step 3: compare before and after, and say what changed him.' }
  ],
  we: [
    T(CH[0], ['dragged', 'sighed'], 'He does not want to help. Tap the 2 words that show it.', 'He <b>dragged</b> his feet and <b>sighed</b>.', { hint: 'Step 1: what does he do with his feet? With his breath?' }),
    P('What changed Binyamin?', CH[2] + ' ' + CH[3], ['his great-zeidy\'s old Chumash', 'the heavy boxes in the back of the van', 'a game of ball after lunch'], 0, 'He held it a long time: <b>his great-zeidy\'s old Chumash</b>.', { hint: 'Step 2: what did he hold for a long time?' }),
    W(RT, 'How did Binyamin change?', ['Tzvi Hirsch', 'He was careless with the seforim. Then he was careful.'], ['Naftali', 'He was tired. Then he was rested.'], 0, 'Tzvi Hirsch compares what he does: he <b>dropped</b> a box, then he set every box down <b>gently</b>.', { c: ['Chaim', 'The boxes were heavy. Then they were light.'], hint: 'Step 3: compare what he does before and after.', pay: 'Tzvi Hirsch compared!' })
  ],
  levels: ['Level 1: clue and trait', 'Level 2: what changed him', 'Level 3: a change in him'],
  L1: [
    T('Binyamin grabbed a box of seforim and dropped it on the van floor.', ['grabbed', 'dropped'], 'He is careless. What did he do to the box? Tap 2 words.', 'He <b>grabbed</b> it and <b>dropped</b> it.'),
    T('After that, Binyamin lifted each box slowly. He set every box down gently.', ['slowly', 'gently'], 'He is careful now. How did he lift and set down? Tap 2 words.', 'He lifts <b>slowly</b> and sets down <b>gently</b>.'),
    T(CH[5], ['knelt', 'showed'], 'Binyamin is patient with Avi. Tap the 2 words that show it.', 'He <b>knelt</b> beside Avi and <b>showed</b> him.'),
    P('Which word fits Binyamin at the start?', CH[0] + ' ' + CH[1], ['careless', 'careful', 'thoughtful'], 0, 'He drops a box of seforim with a thud: <b>careless</b>.')
  ],
  L2: [
    P('What changed Zalmy?', 'At first, Zalmy laughed at Gavi, the new boy. Then Zalmy was the new boy at camp, and he sat alone at lunch. Back at school, Zalmy saved Gavi a seat.', ['At camp, Zalmy was the new boy and sat alone.', 'Gavi gave Zalmy a present for his birthday.', 'Their rebbe moved Gavi\'s seat to the front of the room.'], 0, 'At camp Zalmy <b>was the new boy and sat alone</b>. Now he knew how Gavi felt.'),
    So('Sort Gedalya\'s story.', BINS, [['Gedalya would not share.', 0], ['Eli fell and cried.', 1], ['Gedalya gave Eli his snack.', 2]], 'Start: <b>would not share</b>. What changed him: <b>Eli fell and cried</b>. End: <b>gave Eli his snack</b>.', { show: '<p class="spsent">At first, Gedalya would not share his snack. Then his friend Eli fell and cried. Gedalya gave Eli his whole snack.</p>' }),
    W(RT, CH[2] + ' ' + CH[3] + ' Why did the name change Binyamin?', ['Yehuda', 'The Chumash was his family\'s. His great-zeidy carried it across the sea.'], ['Naftali', 'The faded ink was hard to read.'], 0, 'Yehuda gives the why: the sefer is <b>his family\'s</b>, so now seforim matter to him.', { c: ['Chaim', 'Reb Shimon told him to stop.'], pay: 'Yehuda found the why!' }),
    So('Sort them.', BINS, [['He sighed loudly.', 0], ['He dropped a box.', 0], ['He saw a name in faded ink.', 1], ['He held the old Chumash.', 1], ['He set boxes down gently.', 2], ['He helped Avi.', 2]], 'Start: <b>sighed, dropped</b>. What changed him: <b>the name, the old Chumash</b>. End: <b>gently, helped Avi</b>.')
  ],
  L3: [
    So('A change in Binyamin, or around him?', ['a change in him', 'a change around him'], [['He set boxes down gently.', 0], ['He showed Avi how to kiss a Siddur.', 0], ['The van got full.', 1], ['The new shelf was ready.', 1]], 'In him: <b>how he acts</b>. Around him: <b>the van, the shelf</b>.'),
    P('Chaim says: Binyamin changed because the boxes got lighter. What went wrong?', '', ['The boxes did not change him. The old Chumash did.', 'Binyamin never carried any of the boxes that day.', 'The boxes got heavier, not lighter, at the end of the day.'], 0, 'Nothing says the boxes got lighter. He changed after he held <b>his great-zeidy\'s Chumash</b>.'),
    P('Which shows Binyamin changed?', '', ['First he dropped a box. Then he set every box down gently.', 'First it was early in the morning. Then it was late at night.', 'First the new shelf was empty. Then it was full of seforim.'], 0, 'How he acts: <b>dropped, then set down gently</b>.'),
    So('Read Dovid\'s story. Sort each card.', ['a change in him', 'a change around him'], [['Dovid spoke in a soft voice.', 0], ['Dovid read stories to his sister.', 0], ['Snow fell all week.', 1], ['School was closed.', 1]], 'In him: <b>how Dovid talks and acts</b>. Around him: <b>the snow, school closed</b>.', { show: '<p class="spsent">At first, Dovid shouted at his little sister. Then snow fell all week, and school was closed. His sister got sick, and Dovid saw she was scared. At the end of the week, Dovid spoke in a soft voice. He read stories to his sister.</p>' })
  ],
  check: [
    P('Ari is selfish at the start. Which is the clue?', CK[0], ['He said no and rode away fast.', 'He had a new bike that he liked a lot.', 'Meir was his little brother and asked for a turn.'], 0, 'What he does shows it: <b>he said no and rode away</b>.'),
    P('What is Ari like at the start?', CK[0], ['selfish with his bike', 'careful with his bike', 'afraid to ride his bike'], 0, 'He would not let anyone ride it: <b>selfish</b>.'),
    P('What changed Ari?', CK[1] + ' ' + CK[2], ['Meir was kind to him while he was hurt.', 'His bike got a flat tire on the way home.', 'His rebbe told him that he has to share.'], 0, 'Every day <b>Meir sat with him and shared his snack</b>.'),
    W(RT, CK[2] + ' Why did that change Ari?', ['Avrumi', 'Meir shared with him, even after Ari would not share.'], ['Yehuda', 'Ari was bored on the couch.'], 0, 'Avrumi gives the why: Meir was kind <b>even after Ari said no</b>.', { c: ['Naftali', 'Meir wanted the bike for himself.'] }),
    P('Ari is generous at the end. Which is the clue?', CK[3], ['He told Meir to go first.', 'His knee was better after a whole week.', 'He had a bike that he liked to ride.'], 0, 'What he does shows it: <b>he told Meir to go first</b>.'),
    So('Sort them.', BINS, [['Ari rode away fast.', 0], ['Ari said no to Meir.', 0], ['Meir sat with Ari every day.', 1], ['Meir gave Ari half his snack.', 1], ['Ari held the seat steady.', 2], ['Ari let Meir go first.', 2]], 'Start: <b>rode away, said no</b>. What changed him: <b>Meir sat with him, shared his snack</b>. End: <b>held the seat, let Meir go first</b>.', { show: SP(CK[0], CK[1], CK[2], CK[3]) }),
    P('Which shows Ari changed?', CK[0] + ' ' + CK[3], ['First he would not share his bike. Then he let Meir go first.', 'First his knee hurt a lot. Then, after a whole week, it was all better.', 'First the bike was new and shiny. Then it was old and full of scratches.'], 0, 'How he acts: <b>would not share, then let Meir go first</b>.'),
    So('A change in Ari, or around him?', ['a change in him', 'a change around him'], [['Ari shared his bike.', 0], ['Ari told Meir to go first.', 0], ['The bike stood in the hall.', 1], ['A week went by.', 1]], 'In him: <b>how he acts and thinks</b>. Around him: <b>the bike in the hall, the week</b>.', { show: SP(CK[1], CK[3]) }),
    So('Which trait does each clue show?', ['selfish', 'generous'], [['Ari said no to Meir.', 0], ['Ari rode away fast.', 0], ['Ari held the seat steady.', 1], ['Ari let Meir go first.', 1]], 'Selfish: <b>said no, rode away</b>. Generous: <b>held the seat, let Meir go first</b>.', { show: SP(CK[0], CK[3]) }),
    P(SE + ' Ari held the seat steady for Meir.', CK[0] + ' ' + CK[3], ['at the end', 'at the start', 'it never happens'], 0, 'That is how he acts <b>at the end</b>.'),
    P('Which word fits Ari at the end?', CK[3], ['generous', 'selfish', 'unfriendly'], 0, 'He lets Meir go first: <b>generous</b>.')
  ],
  done: { say: 'I can tell how a character changes!', pic: PIC, alt: ALT,
    made: 'My story shelf', home: 'Think of a story you know. How did someone in it change? What changed him?' }
});
