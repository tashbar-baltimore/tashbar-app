/* v2/app/reading/r1-5.js: Reading Level 1, Lesson 5: The middah in the story (RDG.L01.05). Seat Z-READ (session_01Ngf5sXStciXEuoSfVMqNMP), 2026-12-22.
   SOURCE: her Stories for You and Me and her decodable readers (canva.md section 4). Our own telling, docs/v2-all/pieces/reading-L1-plan.md,
   Lesson 5 (bikur cholim), on the library picture rd-l1-sick-dovid (Naftali and Eli visit Dovid with a game box and a plate of snacks).
   Shape (TEACH-PRACTICE-DEEPEN 1b, a game follows): today, warm-up, watch me then together for each way, a short try of 6, the check
   (fresh stories, no hints), done. The scene stays Dovid's room; a story card grows with each first-try right answer.
   The skill, in plain words: the good thing a boy does in the story has a name (chesed, bikur cholim, saying thank you), and the words
   show it. He taps the words that show it, and sorts what boys do into the middah it shows. "Middah" is the word this lesson teaches
   (PLAIN-WORDS-TAUGHT: middah), shown with its picture in the hook and the first watch me.
   Rule 11 (Level 1): as r1-4 (check-read.js ok(w, 16.5), heart words, names, Hebrew words). Builds on: RDG.L01.04 (first, next, last). */
var T = GR.tap, So = GR.sort, F = GR.find, P = GR.pick;
var M3 = ['bikur cholim', 'chesed', 'thank you'];
var CH = [
  'Dovid is sick in bed. He is sad. He has no fun.',
  'Naftali and Eli come to see him.',
  'They bring a game and a snack.',
  'They sit with Dovid and play. Dovid smiles.',
  '“This is bikur cholim,” said Eli. “We come to see a sick pal.”',
  'Dovid is not sad now. He feels good.'
];
var SC = '/pics/rd-l1-sick-dovid.webp', SCA = 'Dovid sits up in bed while Naftali and Eli visit with a game box and a plate of cookies';
GRU({
  id: 'rd-r1-5', code: 'RDG.L01.05', game: { game: 'word-tower', skill: 'RDG.L01.05' }, shufPicks: true, pair: true, per: 2,
  grower: { label: 'Story cards', slots: 12 },
  scene: { pic: SC, alt: SCA, grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 7, n: 12, path: [[12, 93], [88, 93], 0] }, off: /^hook$/ },
  skill: 'I can tell the middah in a story.',
  builds: 'Reading Lesson 4: first, next, last',
  hook: { label: 'Dovid Is Sick', title: 'What good thing do they do?',
    pic: SC, alt: SCA,
    lines: ['<b>Dovid is sick in bed.</b>', 'His pals come to see him.', 'That is a <b>middah</b>: a good way to act.'] },
  hookb: T(CH[1], ['see'], 'Why do Naftali and Eli come? Tap the word.', 'They come to <b>see</b> him.', { pay: 'You got it!' }),
  warm: [
    So('Put them in order.', ['1 first', '2 next', '3 last'], [['Dovid smiles.', 2], ['Dovid is sick in bed.', 0], ['Eli and Naftali come.', 1]], '1: <b>Dovid is sick</b>. 2: <b>his pals come</b>. 3: <b>Dovid smiles</b>.')
  ],
  teach: [
    { label: 'what they do', title: 'My turn. Just watch.', text: 'Dovid is sick. Naftali and Eli come to see him.',
      steps: [['Dovid is <b>sick</b>.', [2], 'hA'], ['His pals <b>come to see him</b>. That is a good thing to do.', [7, 8, 9, 10], 'hB']],
      end: 'Find the good thing they do. Your turn! I will help.' },
    { label: 'its name', title: 'My turn. Just watch.', text: 'They see a sick pal. This is bikur cholim.',
      steps: [['They <b>see a sick pal</b>.', [1, 2, 3, 4], 'hA'], ['It has a name: <b>bikur cholim</b>. It is a middah.', [8, 9], 'hD']],
      end: 'A good thing to do has a name. That name is the middah. Your turn! I will help.' }
  ],
  we: [
    T(CH[2], ['bring', 'snack'], 'What good thing do they do? Tap the 2 words.', 'They <b>bring</b> a game and a <b>snack</b>.', { hint: 'What do they bring him to eat?' }),
    So('Which middah is it?', M3, [['Chaim says, “Thank you, Abba!”', 2], ['Eli sits with a sick pal.', 0], ['Dov hands his hat to a wet boy.', 1]], 'A sick pal: <b>bikur cholim</b>. He hands his hat: <b>chesed</b>. <b>Thank you</b> to Abba.', { hint: 'Who is sick? Who says thank you?' })
  ],
  levels: ['Try 1: what they do', 'Try 2: the words show it', 'Try 3: name the middah'],
  L1: [
    T(CH[3], ['sit', 'play'], 'What do they do with Dovid? Tap the 2 words.', 'They <b>sit</b> with Dovid and <b>play</b>.'),
    T(CH[1], ['come'], 'What do Naftali and Eli do? Tap the word.', 'They <b>come</b> to see him.'),
    F('Tap the 2 good things they do.', ['They bring a snack.', 'They play with Dovid.', 'They run home fast.'], ['They bring a snack.', 'They play with Dovid.'], 'They <b>bring a snack</b> and <b>play with Dovid</b>.')
  ],
  L2: [
    T(CH[5], ['good'], 'How does Dovid feel at the end? Tap the word.', 'It says: he feels <b>good</b>.'),
    T(CH[0], ['sad'], 'How does Dovid feel at the start? Tap the word.', 'It says: he is <b>sad</b>.'),
    T(CH[4], ['bikur', 'cholim'], 'Tap the name of the middah.', '<b>Bikur cholim</b>: to see a sick pal.')
  ],
  L3: [
    So('Which middah is it?', M3, [['Avi says, “Thank you!” for a snack.', 2], ['Naftali brings a game to a sick pal.', 0], ['Eli hands his lunch to a boy with no lunch.', 1]], 'A sick pal: <b>bikur cholim</b>. Lunch for a boy with no lunch: <b>chesed</b>. <b>Thank you</b> for a snack.'),
    So('Which middah is it?', M3, [['Shmuli helps a man with a big box.', 1], ['Dov says, “Thank you, Ima!”', 2], ['Chaim sits by a sick pal in bed.', 0]], 'Help with a box: <b>chesed</b>. <b>Thank you</b>, Ima. A sick pal: <b>bikur cholim</b>.'),
    F('Tap the 2 that are bikur cholim.', ['Eli sees a sick pal.', 'Avi brings a snack to a sick boy.', 'Dov eats his snack.'], ['Eli sees a sick pal.', 'Avi brings a snack to a sick boy.'], 'Bikur cholim is to <b>see a sick pal</b>.')
  ],
  check: [
    T('Zaidy is sick. Shmuli sits by his bed and reads to him.', ['sits', 'reads'], 'What good thing does Shmuli do? Tap the 2 words.', 'He <b>sits</b> by Zaidy and <b>reads</b> to him.'),
    So('Which middah is it?', M3, [['Dov helps a boy pick up his pens.', 1], ['Naftali says, “Thank you!” to Rebbe.', 2], ['Eli sees Avi, who is sick in bed.', 0]], 'Pick up pens: <b>chesed</b>. <b>Thank you</b> to Rebbe. Sick in bed: <b>bikur cholim</b>.'),
    T('Avi has no lunch. Chaim cuts his bun and hands Avi a bit.', ['hands'], 'What good thing does Chaim do? Tap the word.', 'He <b>hands</b> Avi a bit.'),
    F('Tap the 2 that are chesed.', ['Eli helps Zaidy with his coat.', 'Dov hands a wet boy his hat.', 'Shmuli naps in bed.'], ['Eli helps Zaidy with his coat.', 'Dov hands a wet boy his hat.'], 'Help with a coat and a hat for a wet boy: <b>chesed</b>.'),
    T('Eli is sick. Dov and Avi come with a game. Eli smiles.', ['smiles'], 'How does Eli feel? Tap the word.', 'It says: Eli <b>smiles</b>.'),
    So('Which middah is it?', M3, [['Shmuli says, “Thank you!” to the man.', 2], ['Avi brings a snack to a sick pal.', 0], ['Chaim hands a coin to a man in need.', 1]], '<b>Thank you</b> to the man. A snack for a sick pal: <b>bikur cholim</b>. A coin: <b>chesed</b>.'),
    T(CH[4], ['bikur', 'cholim'], 'Tap the name of the middah.', '<b>Bikur cholim</b>.'),
    T('Naftali drops his books. Dov helps him pick them up.', ['helps'], 'What good thing does Dov do? Tap the word.', 'Dov <b>helps</b> him.'),
    F('Tap the 2 that are bikur cholim.', ['Eli sits with a sick pal.', 'Dov brings a sick boy a snack.', 'Avi plays tag with Chaim.'], ['Eli sits with a sick pal.', 'Dov brings a sick boy a snack.'], 'A <b>sick pal</b>: bikur cholim.'),
    So('Which middah is it?', M3, [['Eli says, “Thank you!” for the gift.', 2], ['Avi helps Abba lift a box.', 1], ['Naftali comes to see sick Zaidy.', 0]], '<b>Thank you</b> for the gift. Help lift: <b>chesed</b>. Sick Zaidy: <b>bikur cholim</b>.'),
    T(CH[5], ['good'], 'How does Dovid feel at the end? Tap the word.', 'He feels <b>good</b>.'),
    P('Why is it bikur cholim?', CH[1], ['Dovid is sick, and they come to see him.', 'They like to play a game.', 'It is a fun day at home.'], 0, 'Dovid is <b>sick</b>, and they come to <b>see</b> him.')
  ],
  done: { say: 'I can tell the middah!', pic: SC, alt: SCA,
    made: 'The bikur cholim story card', home: 'Tell the story at home. Say the middah.' }
});
