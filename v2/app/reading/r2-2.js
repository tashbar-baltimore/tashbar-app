/* v2/app/reading/r2-2.js: Reading Level 2, Lesson 2: Why did he do it? The reason in the story (RDG.L02.02).
   Seat Z-READ (session_01Ngf5sXStciXEuoSfVMqNMP), 2026-12-22. SOURCE: her Stories for You and Me (canva.md section 4). Our own telling,
   docs/v2-all/pieces/reading-L2-plan.md, Lesson 2 (Avi Stays), on the library's core-math-ops0401-today (boys at a shelf of chumashim).
   Shape (TEACH-PRACTICE-DEEPEN 1b): today, warm-up, watch me then together for each way (the reason is what he saw; the word so joins
   the reason to what he did), a short try of 6, the check (fresh stories, no hints), done. Every try and check item is an act: he taps
   the words that give the reason, or sorts lines into what he did / why he did it / it does not say (3 bins, rule 12).
   Rule 11 (Level 2, Lesson 2): Level 1 and her units 1-12 (decodable.py; no oo, no -ed/-ing, no two-beat words but names and Hebrew).
   Builds on: RDG.L02.01 (who, what, where, when). */
var T = GR.tap, So = GR.sort, F = GR.find, P = GR.pick;
var B3 = ['what he did', 'why he did it', 'it does not say'];
var CH = [
  'The bell rings. The boys grab their bags and run.',
  'Avi stays. He sees a big pile of sefarim on the desk.',
  'Rebbe has a cast on his hand. He can not lift the sefarim.',
  'So Avi lifts them, one by one. He sets them back on the shelf.',
  '“Why did you stay?” asks Rebbe. “I saw your hand,” Avi says. “You can not lift them.”'
];
var SC = '/pics/core-math-ops0401-today.webp', SCA = 'Two boys point at chumashim standing in neat rows on a long bookshelf';
GRU({
  id: 'rd-r2-2', code: 'RDG.L02.02', game: { game: 'word-tower', skill: 'RDG.L02.02' }, shufPicks: true, pair: true, per: 2,
  grower: { label: 'Story cards', slots: 12 },
  scene: { pic: SC, alt: SCA, grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 7, n: 12, path: [[12, 93], [88, 93], 0] }, off: /^hook$/ },
  skill: 'I can find why he did it.',
  builds: 'Reading Lesson 1: who, what, where, when',
  hook: { label: 'Avi Stays', title: 'Why does Avi stay?',
    pic: SC, alt: SCA,
    lines: ['<b>The bell rings. The boys run.</b>', 'Avi stays. Why?', 'The words tell why.'] },
  hookb: T(CH[1], ['stays'], 'What does Avi do? Tap the word.', 'It says: Avi <b>stays</b>.', { pay: 'You got it!' }),
  warm: [
    T(CH[1], ['desk'], 'Where are the sefarim? Tap the word.', 'They are on the <b>desk</b>.')
  ],
  teach: [
    { label: 'what he sees', title: 'My turn. Just watch.', text: 'Rebbe has a cast on his hand. Avi lifts the sefarim.',
      steps: [['What does Avi do? He <b>lifts the sefarim</b>.', [8, 9, 10, 11], 'hB'], ['Why? Rebbe has <b>a cast on his hand</b>.', [2, 3, 4, 5, 6], 'hA']],
      end: 'Why: look for what he sees. Your turn! I will help.' },
    { label: 'the word so', title: 'My turn. Just watch.', text: 'Rebbe can not lift them, so Avi lifts them.',
      steps: [['Rebbe <b>can not lift them</b>. That is why.', [1, 2, 3, 4], 'hA'], ['<b>So</b> tells what comes from it.', [6], 'hD'], ['Avi <b>lifts them</b>.', [8, 9], 'hB']],
      end: 'Why comes first. So tells what he does. Your turn! I will help.' }
  ],
  we: [
    T(CH[2], ['cast'], 'Why can Rebbe not lift the sefarim? Tap the word.', 'Rebbe has a <b>cast</b> on his hand.', { hint: 'What is on his hand?' }),
    So('Sort the lines.', B3, [['Avi has a dog at home.', 2], ['Avi lifts the sefarim.', 0], ['Rebbe can not lift them.', 1]], 'He did: <b>lifts the sefarim</b>. Why: <b>Rebbe can not lift them</b>. A dog is a thing <b>it does not say</b>.', { hint: 'A thing Avi does. A reason. A thing it does not say.' })
  ],
  levels: ['Try 1: what he sees', 'Try 2: the word so', 'Try 3: why'],
  L1: [
    T(CH[4], ['hand'], 'What did Avi see? Tap the word.', '“I saw your <b>hand</b>,” Avi says.'),
    T(CH[2], ['cast'], 'Why can Rebbe not lift them? Tap the word.', 'He has a <b>cast</b> on his hand.'),
    T(CH[1], ['pile'], 'What does Avi see on the desk? Tap the word.', 'He sees a big <b>pile</b> of sefarim.')
  ],
  L2: [
    T('Eli is sad, so Avi sits with him.', ['sits'], 'What does Avi do? Tap the word.', 'Eli is sad, so Avi <b>sits</b> with him.'),
    T('The bell rings, so the boys run.', ['rings'], 'Why do the boys run? Tap the word.', 'The bell <b>rings</b>, so they run.'),
    T('It is hot, so Dov takes off his hat.', ['hot'], 'Why does Dov take off his hat? Tap the word.', 'It is <b>hot</b>, so he takes it off.')
  ],
  L3: [
    So('Sort the lines.', B3, [['The bell rings.', 1], ['The boys get a snack.', 2], ['The boys run.', 0]], 'Why: <b>the bell rings</b>. Did: <b>the boys run</b>. A snack is a thing <b>it does not say</b>.', { show: '<p class="spsent">' + CH[0] + '</p>' }),
    So('Sort the lines.', B3, [['Avi sets them on the shelf.', 0], ['Rebbe is mad at Avi.', 2], ['Rebbe can not lift them.', 1]], 'Did: <b>sets them on the shelf</b>. Why: <b>Rebbe can not lift them</b>. Mad is a thing <b>it does not say</b>.'),
    F('Why does Avi stay? Tap the 2 that tell why.', ['Rebbe has a cast on his hand.', 'Rebbe can not lift the sefarim.', 'Avi likes to run.'], ['Rebbe has a cast on his hand.', 'Rebbe can not lift the sefarim.'], 'Rebbe has <b>a cast</b>, and he <b>can not lift</b> them.')
  ],
  check: [
    T('Dov runs back to the bus. His hat is on it!', ['hat'], 'Why does Dov run back? Tap the word.', 'His <b>hat</b> is on the bus.'),
    T('The cat is thin and wet. Chaim sets a cup of milk by it.', ['thin', 'wet'], 'Why does Chaim give it milk? Tap the 2 words.', 'The cat is <b>thin</b> and <b>wet</b>.'),
    So('Sort the lines.', B3, [['The dog can not get out.', 1], ['Naftali shuts the gate.', 0], ['Naftali has a cat.', 2]], 'Did: <b>shuts the gate</b>. Why: <b>the dog can not get out</b>. A cat is a thing <b>it does not say</b>.', { show: '<p class="spsent">Naftali shuts the gate, so the dog can not get out.</p>' }),
    T('It is late, so Eli gets in bed.', ['late'], 'Why does Eli get in bed? Tap the word.', 'It is <b>late</b>.'),
    T('Avi drops his pen, so Shmuli picks it up.', ['drops'], 'Why does Shmuli pick it up? Tap the word.', 'Avi <b>drops</b> his pen.'),
    T('Zaidy can not see the line. Eli hands him his specs.', ['see'], 'Why does Eli hand him specs? Tap the word.', 'Zaidy can not <b>see</b>.'),
    So('Sort the lines.', B3, [['Shmuli rides a bike.', 2], ['Shmuli has a tree to set in it.', 1], ['Shmuli digs a hole.', 0]], 'Did: <b>digs a hole</b>. Why: <b>a tree to set in it</b>. A bike is a thing <b>it does not say</b>.', { show: '<p class="spsent">Shmuli has a tree to set in the hill, so he digs a hole.</p>' }),
    T('The rain is on the way. Dov takes the bikes in.', ['rain'], 'Why does Dov take the bikes in? Tap the word.', 'The <b>rain</b> is on the way.'),
    T(CH[2], ['lift'], 'What can Rebbe not do? Tap the word.', 'He can not <b>lift</b> them.'),
    T('The cat naps, so the boys play with no din.', ['naps'], 'Why do the boys play with no din? Tap the word.', 'The cat <b>naps</b>.'),
    So('Sort the lines.', B3, [['Avi is late for the bus.', 2], ['Avi stays to help.', 0], ['Rebbe has a cast.', 1]], 'Did: <b>stays to help</b>. Why: <b>Rebbe has a cast</b>. Late is a thing <b>it does not say</b>.'),
    P('Why does Avi stay?', CH[2], ['Rebbe can not lift the sefarim.', 'Avi is not done with his job.', 'Avi wants to play.'], 0, 'Rebbe has a cast, so he <b>can not lift</b> them.')
  ],
  done: { say: 'I can find why he did it!', pic: SC, alt: SCA,
    made: 'Avi\'s story card', home: 'At home, tell why Avi stays.' }
});
