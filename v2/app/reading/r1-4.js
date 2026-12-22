/* v2/app/reading/r1-4.js: Reading Level 1, Lesson 4: First, next, last (RDG.L01.04). Seat Z-READ (session_01Ngf5sXStciXEuoSfVMqNMP), 2026-12-22.
   SOURCE: her Stories for You and Me and her decodable readers (canva.md section 4). Our own telling of Nachum Ish Gamzu (Taanis 21a),
   docs/v2-all/pieces/reading-L1-plan.md, Lesson 4 (rings for the gems; "helps the king win" for the swords and arrows). KODESH: rebbe look after live.
   Shape (TEACH-PRACTICE-DEEPEN 1b, a game follows): today, warm-up, watch me then together for each way, a short try of 6, the check
   (a fresh story: no hints), done. No big moment, no What went wrong?, no mixed review. The scene: the king's room (rd-l1-gam-zu);
   a story card grows under it with each first-try right answer. Every try and check item is an act: he sorts the story's lines into
   1 first / 2 next / 3 last, or taps the words in the story.
   Rule 11 (Level 1): every word he reads is taught by the end of Word Study Level 1 (check-read.js ok(w, 16.5)), a heart word, a name
   or a Hebrew word. "first" (ir) is the word this lesson teaches: it always sits beside its number 1 and is said by the voice.
   Told in the present. Questions and why lines are spoken. Builds on: RDG.L01.01 (who and what). */
var T = GR.tap, So = GR.sort, F = GR.find, P = GR.pick;
var BINS = ['1 first', '2 next', '3 last'];
var CH = [
  'Nachum has a box of fine rings for the king.',
  'At night, bad men take the rings. They fill the box with dust.',
  'The king looks in the box. It is just dust!',
  'Nachum said, “Gam zu l’tovah. This is for the good too.”',
  'The dust is not just dust. It helps the king win the fight!'
];
var SC = '/pics/rd-l1-gam-zu.webp', SCA = 'Nachum Ish Gamzu stands before a king as a guard opens a box of gray dust, a table of fruit and challah beside them';
GRU({
  id: 'rd-r1-4', code: 'RDG.L01.04', game: { game: 'word-tower', skill: 'RDG.L01.04' }, shufPicks: true, pair: true, per: 2,
  grower: { label: 'Story cards', slots: 12 },
  scene: { pic: SC, alt: SCA, grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 7, n: 12, path: [[12, 93], [88, 93], 0] }, off: /^hook$/ },
  skill: 'I can tell what comes first, next and last.',
  builds: 'Reading Lesson 1: who and what',
  hook: { label: 'Gam Zu', title: 'What comes first? What comes next?',
    pic: SC, alt: SCA,
    lines: ['<b>Nachum has a gift for the king.</b>', 'Then bad men come.', 'Read it. Then tell it: 1, 2, 3.'] },
  hookb: T(CH[0], ['rings'], 'What is in the box for the king? Tap the word.', 'It says: a box of fine <b>rings</b>.', { pay: 'You got it!' }),
  warm: [
    T('Dov has a cat. The cat naps on the mat.', ['Dov'], 'Who has a cat? Tap the name.', 'It says: <b>Dov</b> has a cat.'),
    T('Dov has a cat. The cat naps on the mat.', ['naps'], 'What does the cat do? Tap the word.', 'It says: the cat <b>naps</b>.')
  ],
  teach: [
    { label: 'first, next, last', title: 'My turn. Just watch.', text: 'Nachum has rings. Bad men take them. The king sees dust.',
      steps: [['This comes <b>first</b>. Nachum has the rings.', [0, 1, 2], 'hA'], ['This comes <b>next</b>. Bad men take them.', [4, 5, 6, 7], 'hB'], ['This comes <b>last</b>. The king sees dust.', [9, 10, 11, 12], 'hD']],
      end: 'A story goes in order: first, next, last. Your turn! I will help.' },
    { label: 'a when word', title: 'My turn. Just watch.', text: 'At night, bad men take the rings.',
      steps: [['<b>At night</b> tells when.', [0, 1], 'hA'], ['When? At night. Then: <b>bad men take the rings</b>.', [3, 4, 5, 6, 7], 'hB']],
      end: 'When words help you tell the order: at night, then, now. Your turn! I will help.' }
  ],
  we: [
    So('Put them in order.', BINS, [['The king sees dust.', 2], ['Nachum has the rings.', 0], ['Bad men take the rings.', 1]], '1 first: <b>Nachum has the rings</b>. 2 next: <b>bad men take them</b>. 3 last: <b>the king sees dust</b>.', { hint: 'The rings come in the box. Then they go.' }),
    T(CH[1], ['night'], 'When do the bad men come? Tap the word.', 'It says: at <b>night</b>, bad men take the rings.', { hint: 'Look at the start of it.' })
  ],
  levels: ['Try 1: first and last', 'Try 2: when', 'Try 3: tell it in order'],
  L1: [
    F('Tap the one that comes first.', ['Nachum has a box of rings.', 'The king looks in the box.', 'The dust helps the king.'], ['Nachum has a box of rings.'], 'First, <b>Nachum has a box of rings</b>. The rest comes after.'),
    F('Tap the one that comes last.', ['Bad men take the rings.', 'The dust helps the king win.', 'Nachum has a box of rings.'], ['The dust helps the king win.'], 'Last, <b>the dust helps the king win</b>.'),
    F('Tap the one that comes last.', ['The king looks in the box.', 'Bad men fill the box with dust.', 'Nachum has the rings.'], ['The king looks in the box.'], 'The men fill it. Then, last, <b>the king looks in the box</b>.')
  ],
  L2: [
    T(CH[1], ['night'], 'When do the men take the rings? Tap the word.', 'It says: at <b>night</b>.'),
    T('Nachum has the rings. Then bad men come.', ['Then'], 'Tap the word that tells it is after.', '<b>Then</b> tells it comes after.'),
    T('Nachum said, “Gam zu l’tovah.” Now the king is glad.', ['Now'], 'When is the king glad? Tap the word.', '<b>Now</b> tells when.')
  ],
  L3: [
    So('Put them in order.', BINS, [['Bad men take the rings.', 1], ['The king looks in the box.', 2], ['Nachum has a box of rings.', 0]], '1: <b>Nachum has the rings</b>. 2: <b>bad men take them</b>. 3: <b>the king looks</b>.'),
    So('Put them in order.', BINS, [['The king sees dust.', 0], ['The dust helps the king win.', 2], ['Nachum said, “Gam zu l’tovah.”', 1]], '1: <b>the king sees dust</b>. 2: <b>Nachum said, Gam zu l’tovah</b>. 3: <b>the dust helps the king win</b>.'),
    So('Put them in order.', BINS, [['They fill the box with dust.', 1], ['Bad men take the rings.', 0], ['The dust helps the king win.', 2]], '1: <b>bad men take the rings</b>. 2: <b>they fill the box with dust</b>. 3: <b>the dust helps the king win</b>.')
  ],
  check: [
    So('Read it. Put them in order.', BINS, [['Now a big plant is up!', 2], ['Rain drips on it.', 1], ['Dov plants a seed.', 0]], 'Dov plants it, rain drips on it, and <b>now</b> the plant is up.', { show: '<p class="spsent">Dov plants a seed. Rain drips on it. Now a big plant is up!</p>' }),
    T('Avi gets up. Then he says Modeh Ani.', ['Then'], 'Tap the word that tells it is after.', '<b>Then</b> tells it comes after.'),
    F('Tap the one that comes first.', ['Eli eats his snack.', 'Eli makes a bracha.', 'Eli smiles. It was good!'], ['Eli makes a bracha.'], 'First, Eli <b>makes a bracha</b>. Then he eats.'),
    T('At night, Shmuli sees the moon. It is big and white.', ['night'], 'When does Shmuli see the moon? Tap the word.', 'It says: at <b>night</b>.'),
    So('Read it. Put them in order.', BINS, [['Chaim wipes it up.', 2], ['Chaim drops his cup.', 0], ['Milk spills on the mat.', 1]], 'He drops it, it spills, then <b>he wipes it up</b>.', { show: '<p class="spsent">Chaim drops his cup. Milk spills on the mat. Chaim wipes it up.</p>' }),
    F('Tap the one that comes last.', ['Naftali fills the hole.', 'Naftali digs a hole.', 'Naftali sets a tree in the hole.'], ['Naftali fills the hole.'], 'He digs, he sets the tree, and last <b>he fills the hole</b>.', { show: '<p class="spsent">Naftali digs a hole. He sets a tree in it. Last, he fills the hole.</p>' }),
    So('Read it. Put them in order.', BINS, [['He gets his hat.', 1], ['He runs to shul.', 2], ['Eli wakes up.', 0]], 'Eli wakes up, gets his hat, then <b>runs to shul</b>.', { show: '<p class="spsent">Eli wakes up. He gets his hat. Then he runs to shul.</p>' }),
    T('Dov has a kite. Now the sun is up. The kite can fly!', ['Now'], 'When is the sun up? Tap the word.', '<b>Now</b> tells when.'),
    F('Tap the one that comes first.', ['The king looks in the box.', 'Nachum has the rings.', 'The dust helps the king.'], ['Nachum has the rings.'], 'First, <b>Nachum has the rings</b>.'),
    So('Put them in order.', BINS, [['Bad men take the rings.', 0], ['The dust helps the king win.', 2], ['The king sees dust.', 1]], 'They take the rings, the king sees dust, then <b>the dust helps him win</b>.'),
    T('Shmuli cuts the cake. Then he hands Eli a bit.', ['Then'], 'Tap the word that tells it is after.', '<b>Then</b> tells it comes after.'),
    P('What comes last in the Gam Zu story?', '', ['The dust helps the king win.', 'Bad men take the rings.', 'Nachum has a box.'], 0, 'Last, <b>the dust helps the king win</b>.')
  ],
  done: { say: 'I can tell it in order!', pic: SC, alt: SCA,
    made: 'The Gam Zu story card', home: 'Tell the Gam Zu story at home: first, next, last.' }
});
