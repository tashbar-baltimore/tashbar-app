/* v2/app/reading/r2-1.js: Reading Level 2, Lesson 1: Who, what, where, when, and show where it says so (RDG.L02.01).
   Seat Z-READ (session_01Ngf5sXStciXEuoSfVMqNMP), 2026-12-22. SOURCE: her Stories for You and Me and her decodable readers (canva.md
   section 4). Our own telling, docs/v2-all/pieces/reading-L2-plan.md, Lesson 1 (Shmuli's Job), on the library's challah-on-shabbos-tray.
   Shape (TEACH-PRACTICE-DEEPEN 1b, a game follows): today, warm-up, watch me then together for each way (who and what; where and when),
   a short try of 6, the check (fresh stories, no hints), done. Every try and check item is an act: he taps the words that say it
   (show where it says so) or sorts story words into who / what / where / when.
   The four question words (who, what, where, when) are the words this lesson teaches: said by the voice, shown as bin names. Rule 11 (Level 2, Lesson 1): Level 1 and her Level 2 spelling units 1-6 only (decodable.py rules: no ai/ay, no oo, no -ed/-ing, no two-beat
   words but names and Hebrew words). Told in the present. Builds on: RDG.L01.01 (who and what, Level 1). */
var T = GR.tap, So = GR.sort, F = GR.find, P = GR.pick;
var W4 = ['who', 'what', 'where', 'when'];
var CH = [
  'It is Erev Shabbos. Shmuli is at home. He has a job.',
  'He sets out the cups and the plates.',
  'Then he helps Abba. They fix the lamp.',
  'At six, it is Shabbos. The home is still. Shmuli is glad he did his job.'
];
var SC = '/pics/challah-on-shabbos-tray.webp', SCA = 'Two challahs under a cover on a Shabbos tray';
GRU({
  id: 'rd-r2-1', code: 'RDG.L02.01', game: { game: 'word-tower', skill: 'RDG.L02.01' }, shufPicks: true, pair: true, per: 2,
  grower: { label: 'Story cards', slots: 12 },
  scene: { pic: SC, alt: SCA, grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 7, n: 12, path: [[12, 93], [88, 93], 0] }, off: /^hook$/ },
  skill: 'I can find who, what, where and when, and show the words.',
  builds: 'Reading Level 1: who and what',
  hook: { label: 'Shmuli\'s Job', title: 'Who? What? Where? When?',
    pic: SC, alt: SCA,
    lines: ['<b>It is Erev Shabbos.</b>', 'Shmuli has a job.', 'The words tell it all.'] },
  hookb: T(CH[0], ['job'], 'What does Shmuli have? Tap the word.', 'It says: he has a <b>job</b>.', { pay: 'You got it!' }),
  warm: [
    T('Dov has a red cap. He hands it to Eli.', ['Eli'], 'Who gets the cap? Tap the name.', 'He hands it to <b>Eli</b>.')
  ],
  teach: [
    { label: 'who and what', title: 'My turn. Just watch.', text: 'Shmuli sets out the cups.',
      steps: [['Who? <b>Shmuli</b>.', [0], 'hA'], ['What does he do? <b>Sets out the cups</b>.', [1, 2, 3, 4], 'hB']],
      end: 'Who is the boy. What is what he does. Your turn! I will help.' },
    { label: 'where and when', title: 'My turn. Just watch.', text: 'It is Erev Shabbos. Shmuli is at home.',
      steps: [['When? <b>Erev Shabbos</b>.', [2, 3], 'hA'], ['Where? <b>At home</b>.', [7, 8], 'hD']],
      end: 'When is the time. Where is the spot. Your turn! I will help.' }
  ],
  we: [
    T(CH[2], ['helps', 'Abba'], 'What does Shmuli do? Who with? Tap the 2 words.', 'He <b>helps Abba</b>.', { hint: 'What: a thing he does. Who: a man.' }),
    So('Sort the words.', W4, [['at six', 3], ['Shmuli', 0], ['at home', 2], ['fix the lamp', 1]], 'Who: <b>Shmuli</b>. What: <b>fix the lamp</b>. Where: <b>at home</b>. When: <b>at six</b>.', { hint: 'A time is when. A spot is where.' })
  ],
  levels: ['Try 1: who and what', 'Try 2: where and when', 'Try 3: show the words'],
  L1: [
    T(CH[1], ['sets', 'out'], 'What does Shmuli do? Tap the 2 words.', 'He <b>sets out</b> the cups and the plates.'),
    T(CH[2], ['lamp'], 'What do they fix? Tap the word.', 'They fix the <b>lamp</b>.'),
    T(CH[2], ['Abba'], 'Who does Shmuli help? Tap the name.', 'He helps <b>Abba</b>.')
  ],
  L2: [
    T(CH[0], ['home'], 'Where is Shmuli? Tap the word.', 'Shmuli is at <b>home</b>.'),
    T(CH[3], ['six'], 'When is it Shabbos? Tap the word.', 'At <b>six</b>, it is Shabbos.'),
    So('Sort the words.', W4, [['at home', 2], ['sets out the plates', 1], ['Erev Shabbos', 3], ['Abba', 0]], 'Who: <b>Abba</b>. What: <b>sets out the plates</b>. Where: <b>at home</b>. When: <b>Erev Shabbos</b>.')
  ],
  L3: [
    T(CH[3], ['glad'], 'Is Shmuli sad at the end? Tap the word that shows it.', 'No. It says he is <b>glad</b>.'),
    T(CH[3], ['still'], 'Is the home loud at six? Tap the word that shows it.', 'No. It says the home is <b>still</b>.'),
    T(CH[1], ['cups', 'plates'], 'What does he set out? Tap the 2 words that show it.', 'He sets out the <b>cups</b> and the <b>plates</b>.')
  ],
  check: [
    T('Dov is at the pond with his dog. It is hot. The dog digs in the mud.', ['pond'], 'Where is Dov? Tap the word.', 'Dov is at the <b>pond</b>.'),
    T('Dov is at the pond with his dog. It is hot. The dog digs in the mud.', ['digs'], 'What does the dog do? Tap the word.', 'The dog <b>digs</b> in the mud.'),
    T('At five, Dov and the dog go home. The dog is wet!', ['five'], 'When do they go home? Tap the word.', 'At <b>five</b>, they go home.'),
    So('Sort the words.', W4, [['in the den', 2], ['Avi', 0], ['at nine', 3], ['hums a tune', 1]], 'Who: <b>Avi</b>. What: <b>hums a tune</b>. Where: <b>in the den</b>. When: <b>at nine</b>.', { show: '<p class="spsent">At nine, Avi is in the den. He hums a tune.</p>' }),
    T('It is late. Eli is in bed. He hugs his pet cat.', ['late'], 'Is it a time to get up? Tap the word that shows it.', 'No. It says it is <b>late</b>.'),
    T('Chaim and Zaidy fix the gate. The sun sets.', ['Zaidy'], 'Who helps Chaim? Tap the name.', '<b>Chaim and Zaidy</b> fix the gate.'),
    T('Naftali is at the lake. He sits on a rock. He is not sad.', ['rock'], 'What does Naftali sit on? Tap the word.', 'He sits on a <b>rock</b>.'),
    So('Sort the words.', W4, [['Naftali', 0], ['at the lake', 2], ['sits on a rock', 1], ['at six', 3]], 'Who: <b>Naftali</b>. What: <b>sits on a rock</b>. Where: <b>at the lake</b>. When: <b>at six</b>.', { show: '<p class="spsent">At six, Naftali is at the lake. He sits on a rock.</p>' }),
    T(CH[2], ['fix'], 'What do they do to the lamp? Tap the word.', 'They <b>fix</b> the lamp.'),
    T('Eli has a big box. He gets it up the hill. He is hot.', ['hot'], 'Is Eli cold? Tap the word that shows it.', 'No. It says he is <b>hot</b>.'),
    T('It is Erev Shabbos. Dov and Avi set out the plates.', ['Erev', 'Shabbos'], 'When is it? Tap the 2 words.', 'It is <b>Erev Shabbos</b>.'),
    P('Where does Shmuli do his job?', CH[0], ['at home', 'at the pond', 'at the lake'], 0, 'It says: Shmuli is <b>at home</b>.')
  ],
  done: { say: 'I can find who, what, where and when!', pic: SC, alt: SCA,
    made: 'Shmuli\'s story card', home: 'Read a story at home. Say who, what, where and when.' }
});
