/* v2/app/reading/r1-1.js: Reading Level 1, Lesson 1: Who and what (RDG.L01.01). Seat RD (session_01T4M7XmBPAWixA958vhZtTx).
   SOURCE: her Stories for You and Me and her decodable readers (canva.md section 4): a chesed story in decodable text, told in short
   parts with questions after each part. Our own telling (plan: docs/v2-all/pieces/reading-L1-plan.md, Lesson 1), with Shmuli in
   Dov's place so the library's g1-sukkah rain pictures fit (Shmuli and Eli in the rain).
   Engine: the grammar maker gr-unit.js, used as it is (the story part goes in each question's show), as in Levels 3-4.
   Rule 11 (Level 1): every word he reads (the story parts, the choices, the words he taps or builds, the opening lines) is taught by
   the end of Word Study Level 1 (one beat; check-read.js patterns, n = 16.5) or is a heart word or a name. The questions and the
   why lines are spoken by the voice (pv.js speaks the question), so they may use where, story and color. Told in the present:
   no -ed or -ing. Kept out by hand: gives (the i does not say its sound: 'hands it to'), lost, wrong, find, today.
   Rules taught: who is the person; what is what he has or does; the answer is in the words.
   Break-tested: each pick asks about the one part on the screen, and its decoys are not in that part; a who-question has one person
   who fits in its part ('Who is not wet now?' in part 5, not 'Who is glad?', since Shmuli smiles too); no tap text has its target
   word twice; the oops build has one true order (Eli hands Shmuli his hat), the swapped one is the mistake.
   Who's right?: Naftali (we), Dovid (L2), Avi (check). Builds on: Word Study Level 1 (reading one-beat words in sentences). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?';
var CH = [
  'Eli has a red hat. Shmuli has no hat.',
  'Rain drips on Shmuli. He is wet and sad.',
  'Eli takes off his hat. He hands it to Shmuli.',
  'Shmuli smiles. “Thank you!” he said.',
  'Now Shmuli is not wet. Eli is wet, but he is glad.'
];
RDU({
  pages: CH, pics: ['/pics/g1-sukkah-p3.webp','/pics/g1-sukkah-p3.webp','/pics/g1-sukkah-p3.webp','/pics/g1-sukkah-p5.webp','/pics/g1-sukkah-p5.webp'],
  id: 'rd-r1-1', code: 'RDG.L01.01', game: { game: 'word-tower', skill: 'RDG.L01.01' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell who and what.',
  builds: 'Word Study Level 1: reading words in a line',
  photos: [['/pics/g1-sukkah-p3.webp', 'Shmuli, Eli and Abba run through the pouring rain with a box held over their heads, laughing'], ['/pics/g1-sukkah-p5.webp', 'Shmuli and Eli lean on their hands at the table and look out at the rain']],
  hook: { label: 'The Red Hat', title: 'Read it. Who? What?',
    pic: '/pics/g1-sukkah-p3.webp', alt: 'Shmuli, Eli and Abba run through the pouring rain with a box held over their heads, laughing',
    lines: ['<b>Rain! Shmuli has no hat.</b>', 'Who can help him?', 'Look for who and what.'] },
  hookb: P('Who has a red hat?', CH[0], ['Eli', 'Shmuli', 'Abba'], 0, 'It says: <b>Eli has a red hat</b>.', { pay: 'You got it!' }),
  warm: [
    P('Who has the cat?', 'Dov has a cat. The cat naps on the mat.', ['Dov', 'the mat', 'Zeidy'], 0, 'It says: <b>Dov has a cat</b>.'),
    P('What naps on the mat?', 'Dov has a cat. The cat naps on the mat.', ['the cat', 'Dov', 'the big dog'], 0, 'It says: <b>the cat naps</b> on the mat.')
  ],
  teach: [
    { label: 'who', title: 'Who is it about?', text: 'Eli has a red hat.',
      steps: [['Who? <b>Eli</b>. He is the boy.', [0], 'hA'], ['What does he have? <b>A red hat</b>.', [2, 3, 4], 'hB']],
      end: 'Who is the boy. What is the thing.' },
    { label: 'what he does', title: 'What does he do?', text: 'Eli takes off his hat.',
      steps: [['Who? <b>Eli</b>.', [0], 'hA'], ['What does he do? <b>Takes off his hat</b>.', [1, 2, 3, 4], 'hB']],
      end: 'Find the boy. Then see what he does.' },
    { label: 'show it', title: 'Show it in the words.', text: 'Rain drips on Shmuli. He is wet.',
      steps: [['Who is wet? <b>Shmuli</b>.', [3], 'hA'], ['The words show it: <b>He is wet</b>.', [5, 6, 7], 'hD']],
      end: 'The answer is in the words. Read them.' }
  ],
  we: [
    P('What does Shmuli not have?', CH[0], ['a hat', 'a cat', 'a pet'], 0, 'It says: Shmuli has <b>no hat</b>.', { hint: 'Read the end of it.' }),
    W(RT, CH[1] + ' Why is Shmuli sad?', ['Naftali', 'He is wet. Rain drips on him.'], ['Avi', 'He has no pet.'], 0, 'It says: rain drips on him. <b>He is wet</b>.', { c: ['Chaim', 'He fell in the mud.'], hint: 'Read it. Do not guess.', pay: 'Naftali got it!' }),
    T(CH[2], ['hands', 'Shmuli'], 'What does Eli do with the hat? Who gets it? Tap the 2 words.', 'He <b>hands</b> it to <b>Shmuli</b>.', { hint: 'What: a thing he does. Who: a boy.' }),
    P('What does Shmuli say?', CH[3], ['Thank you!', 'No, no!', 'I am so wet!'], 0, 'It says: <b>“Thank you!”</b> he said.', { hint: 'Look in the marks.' })
  ],
  levels: ['Level 1: who', 'Level 2: what', 'Level 3: show it'],
  L1: [
    P('Who has no hat?', CH[0], ['Shmuli', 'Eli', 'Naftali'], 0, 'It says: <b>Shmuli</b> has no hat.'),
    P('Who is wet?', CH[1], ['Shmuli', 'Eli', 'Zeidy and Hop'], 0, 'It says: rain drips on <b>Shmuli</b>. He is wet.'),
    P('Who takes off his hat?', CH[2], ['Eli', 'Shmuli', 'Abba'], 0, 'It says: <b>Eli</b> takes off his hat.'),
    P('Who gets the hat?', CH[2], ['Shmuli', 'Eli', 'Dov'], 0, 'It says: he hands it to <b>Shmuli</b>.'),
    P('Who smiles?', CH[3], ['Shmuli', 'Eli', 'Naftali'], 0, 'It says: <b>Shmuli</b> smiles.'),
    P('Who is not wet now?', CH[4], ['Shmuli', 'Eli', 'Abba and Dov'], 0, 'It says: now <b>Shmuli</b> is not wet.')
  ],
  L2: [
    P('What does Eli have?', CH[0], ['a red hat', 'a red bag', 'a big box'], 0, 'It says: Eli has <b>a red hat</b>.'),
    P('What drips on Shmuli?', CH[1], ['rain', 'mud', 'milk'], 0, 'It says: <b>rain</b> drips on Shmuli.'),
    P('What does Eli take off?', CH[2], ['his hat', 'his coat', 'his sock'], 0, 'It says: Eli takes off <b>his hat</b>.'),
    P('What does Shmuli do?', CH[3], ['He smiles.', 'He runs home.', 'He naps.'], 0, 'It says: Shmuli <b>smiles</b>.'),
    W(RT, CH[4] + ' How is Eli now?', ['Dovid', 'Wet, but glad.'], ['Yehuda', 'Dry and sad.'], 0, 'It says: Eli is <b>wet, but he is glad</b>.', { c: ['Avi', 'Wet and mad.'], pay: 'Dovid got it!' }),
    P('What color is the hat?', CH[0], ['red', 'black', 'tan'], 0, 'It says: a <b>red</b> hat.')
  ],
  L3: [
    T(CH[0], ['no'], 'Does Shmuli have a hat? Tap the word that shows it.', 'It says: Shmuli has <b>no</b> hat.'),
    T(CH[1], ['sad'], 'How does Shmuli feel? Tap the word that shows it.', 'It says: he is wet and <b>sad</b>.'),
    T('He is wet and sad.', ['wet'], 'Is Shmuli dry? Tap the word that shows it.', 'It says: he is <b>wet</b>.'),
    T('Eli takes off his hat.', ['takes', 'off'], 'What does Eli do? Tap the 2 words that show it.', 'It says: Eli <b>takes off</b> his hat.'),
    T(CH[3], ['smiles'], 'Is Shmuli glad now? Tap the word that shows it.', 'It says: Shmuli <b>smiles</b>.'),
    T('Now Shmuli is not wet.', ['not'], 'Is Shmuli wet now? Tap the word that shows it.', 'It says: Shmuli is <b>not</b> wet.')
  ],
  big: { label: 'The hat card', pic: '/pics/g1-sukkah-p8.webp', alt: 'Eli laughs with his hands out as a drop of rain splashes on his kippah in the sukkah, while Abba, Shmuli and Zeidy laugh',
    lines: ['<b>Make a card for The Red Hat.</b>', 'Then hunt for ai.'],
    steps: [
      P('Who is in the story?', '', ['Eli and Shmuli', 'Abba and Zeidy', 'Hop and Pita'], 0, 'The story has <b>Eli and Shmuli</b>.', { to: 'Who: Eli and Shmuli' }),
      P('What is the trouble?', '', ['Rain drips on Shmuli.', 'Shmuli has no bag.', 'The hat is too big for him.'], 0, 'Rain drips on Shmuli, and <b>he has no hat</b>.', { to: 'The trouble: rain, and no hat' }),
      P('What does Eli do?', '', ['He hands Shmuli his hat.', 'He runs home.', 'He naps in his bed at home.'], 0, 'Eli <b>hands Shmuli his hat</b>.', { to: 'Eli hands him his hat.' }),
      P('How does it end?', '', ['Shmuli smiles: “Thank you!”', 'Shmuli is sad.', 'Eli is mad at Shmuli and Dov.'], 0, 'At the end, Shmuli <b>smiles</b>.', { to: 'The end: Shmuli smiles.' }),
      T('Rain drips on the tin pail. Eli waits by the gate.', ['Rain', 'pail', 'waits'], 'Tap every word with ai.', 'ai: <b>rain, pail, waits</b>.', { pay: 'All three!' }),
      So('Sort the words.', ['ai', 'a-e', 'a'], [['rain', 0], ['wait', 0], ['take', 1], ['gate', 1], ['hat', 2], ['has', 2]], 'ai: <b>rain, wait</b>. a-e: <b>take, gate</b>. a: <b>hat, has</b>.')
    ] },
  oops: { who: 'Dovid', say: 'Dovid read the story. What went wrong?', wrote: '<b>Shmuli</b> hands Eli his hat.',
    opts: ['Eli has the hat, not Shmuli.', 'Hat needs a big H.', 'It needs a dot at the end.'], right: 0,
    why: 'The words say Eli takes off his hat: <b>Eli hands Shmuli his hat.</b>', pay: 'Eli has the hat!',
    fix: B('Eli hands Shmuli his hat.', 'Fix it. Build it.', 'Eli has the hat: <b>Eli hands Shmuli his hat.</b>', ['Dov'], { show: fixit('Shmuli hands Eli his hat.') }) },
  mixed: [
    P('What comes first?', '', ['Rain drips on Shmuli.', 'Shmuli smiles.', 'Eli is wet, but glad.'], 0, 'First, <b>rain drips on Shmuli</b>. The rest comes after.'),
    P('Which word has ai?', '', ['rain', 'ran', 'ride'], 0, '<b>rain</b>: r, ai, n.'),
    P('Who has the cat?', 'Dov has a cat. The cat naps.', ['Dov', 'the cat', 'Abba'], 0, 'It says: <b>Dov</b> has a cat.'),
    P('What comes last?', '', ['Eli is wet, but glad.', 'Rain drips on Shmuli.', 'Eli has a red hat.'], 0, 'Last, <b>Eli is wet, but he is glad</b>.')
  ],
  check: [
    P('Who has a red hat?', CH[0], ['Eli', 'Shmuli', 'Dov'], 0, 'It says: <b>Eli</b> has a red hat.'),
    P('What drips on Shmuli?', CH[1], ['rain', 'snow', 'mud'], 0, 'It says: <b>rain</b> drips on him.'),
    T(CH[2], ['Shmuli'], 'Who gets the hat? Tap the word that shows it.', 'He hands it to <b>Shmuli</b>.'),
    P('What does Eli take off?', CH[2], ['his hat', 'his sock', 'his bag'], 0, 'It says: Eli takes off <b>his hat</b>.'),
    W(RT, CH[3] + ' What does Shmuli say?', ['Avi', 'Thank you!'], ['Naftali', 'Go home!'], 0, 'It says: <b>“Thank you!”</b>', { c: ['Chaim', 'No hat!'] }),
    P('Who is wet at the end?', CH[4], ['Eli', 'Shmuli', 'Dov'], 0, 'It says: <b>Eli</b> is wet.'),
    P('How is Eli at the end?', CH[4], ['wet, but glad', 'dry and sad', 'mad at the rain'], 0, 'It says: Eli is wet, but he is <b>glad</b>.'),
    T('Rain drips on Shmuli.', ['Rain'], 'What drips? Tap the word that shows it.', '<b>Rain</b> drips on him.'),
    P('Who smiles?', CH[3], ['Shmuli', 'Eli', 'Naftali'], 0, 'It says: <b>Shmuli</b> smiles.'),
    P('What does Shmuli have at the start?', CH[0], ['no hat', 'a red hat', 'a big hat'], 0, 'It says: Shmuli has <b>no hat</b>.'),
    T('Eli takes off his hat.', ['hat'], 'What does Eli take off? Tap the word that shows it.', 'He takes off his <b>hat</b>.'),
    P('Is Shmuli wet at the end?', CH[4], ['No, he is not wet.', 'Yes, he is wet.', 'He is wet and sad.'], 0, 'It says: now Shmuli is <b>not wet</b>.')
  ],
  done: { say: 'I can read who and what!', pic: '/pics/g1-sukkah-p6.webp', alt: 'Shmuli and Eli run out of the house and point up at a rainbow over the sukkah',
    made: 'The story card', home: 'Tell the story at home. Say who and what.' }
});
