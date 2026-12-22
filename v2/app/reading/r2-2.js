/* v2/app/reading/r2-2.js: Reading Level 2, Lesson 2: Why did he do it? The reason in the story (RDG.L02.02).
   Seat RD-BUILD (session_019CjfB7TnqrweK5ngBHPyJm). SOURCE: her Stories for You and Me and her decodable readers (canva.md section 4).
   Our own story, Avi Saves a Seat. The plan's "Avi Stays" (reading-L2-plan.md, Lesson 2: Rebbe with a cast) has no picture in the
   library; the same skill (why: a reason in the story, and in what he says) is told on the library's read-lit-new-boy-seat
   (a boy keeps the empty chair beside him for a new boy in the doorway). Avi Stays is kept for a later order.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R2-2): today, a warm-up, Watch me then Together for each way
   (the reason before "so"; the reason in what he says), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the classroom stays on every screen; a pal joins along the bottom with each first-try right answer. He taps who did it
   and the seat in the picture, and taps the words of the reason in the story.
   Rule 11 (Level 2, after spelling Unit 12): python3 docs/v2-all/program/rd-read2.py reading/r2-2. Told in the present; kept out
   by hand: boy (oy), new (ew), here (ere), chair (air), shy, know, because (two beats).
   RD-READ-OK: why, where, when, reason, erev (the lesson's question words and its own word reason, taught in Watch me)
   Break-tested: each 'tap the reason' has one reason in its text (the part before so, or what he says); spots: Moshe (left),
   Avi (middle), the empty seat, Dov at the door are far apart.
   Who's right?: Shimon (we), Naftali (L1), Yehuda (check). Builds on: r2-1 (who, what, where, when). */
var T = GR.tap, P = GR.pick, W = GR.who;
var RT = 'Who\'s right?', WHY = 'Why? Tap the reason.';
var CH = [
  'Dov comes in. He has a big bag.',
  'Dov has no pals in this class. He is sad.',
  'Avi sees him. Avi puts his hand on the seat next to him.',
  '“Sit with me, Dov!” says Avi.',
  '“Why did you save that seat?” asks Moshe.',
  '“Dov has no pals in this class,” says Avi. “I want him to be glad.”',
  'Dov sits. He smiles. Now he has a pal.'
];
var PIC = '/pics/read-lit-new-boy-seat.webp', ALT = 'A classroom: Avi saves the empty seat beside him for Dov, who stands in the doorway with a backpack';
/* spots: Moshe (glasses, left), Avi, the empty seat, Dov at the door */
var SP = [{ x: 7, y: 44, w: 11 }, { x: 28, y: 40, w: 13 }, { x: 47, y: 70, w: 13 }, { x: 87, y: 45, w: 14 }];
var NM = ['Moshe', 'Avi', 'the seat', 'Dov'];
var tapIn = function (say, ans, why) { return { kind: 'scene', act: true, say: say, spots: SP, ans: ans, n: NM[ans], why: why, short: say }; };
GRU({
  id: 'rd-r2-2', code: 'RDG.L02.02', game: { game: 'word-tower', skill: 'RDG.L02.02' }, shufPicks: true, short: true,
  grower: { label: 'Pals for Dov', slots: 24 },
  scene: { pic: PIC, alt: ALT, grows: { pieces: ['/pics/mkt-cast-eli-cut.webp', '/pics/mkt-cast-shmuli-cut.webp'], size: 6, n: 10, path: [[54, 90], [76, 90], 0] } },
  skill: 'I can find why he did it.',
  builds: 'Reading Level 2, Lesson 1: who, what, where, when',
  hook: { label: 'Avi Saves a Seat', title: 'Why did he do it?', pic: PIC, alt: ALT,
    lines: ['<b>Dov comes in. He is sad.</b>', 'Avi saves a seat. Why?'] },
  hookb: P('What does Dov have?', CH[0], ['a big bag', 'a cat in a box', 'a hat'], 0, 'It says: Dov has <b>a big bag</b>.', { pay: 'You got it!' }),
  warm: [
    T('It is Erev Shabbos. Shmuli is at home.', ['home'], 'Where is Shmuli? Tap the word.', 'Shmuli is at <b>home</b>.')
  ],
  teach: [
    { label: 'the reason', title: 'Why? Find the reason.', text: 'Dov is sad, so Avi helps him.',
      steps: [['What does Avi do? <b>Avi helps him</b>.', [5, 6, 7], 'hB'], ['Why? <b>Dov is sad</b>. That is the reason.', [0, 1, 2], 'hA'], ['The reason ends at <b>so</b>.', [4], 'hD']],
      end: 'Why? Find the reason. It is in the words.' },
    { label: 'what he says', title: 'Why? He tells us.', text: '“I want him to be glad,” says Avi.',
      steps: [['Avi tells us why.', [9, 10], 'hB'], ['<b>I want him to be glad</b>. That is the reason.', [1, 2, 3, 4, 5, 6], 'hA']],
      end: 'What a man says can tell why he did it.' }
  ],
  we: [
    T('It is hot, so Eli gets a drink.', ['It', 'is', 'hot'], 'Why does Eli get a drink? ' + 'Tap the reason.', 'The reason: <b>it is hot</b>.', { hint: 'The reason ends at so.' }),
    T(CH[5], ['I', 'want', 'him', 'to', 'be', 'glad'], 'Why does Avi save the seat? Tap what he wants.', 'Avi says: <b>I want him to be glad</b>.', { hint: 'Find: I want ...' }),
    W(RT, CH[1] + ' Why is Dov sad?', ['Shimon', 'He has no pals in this class.'], ['Moshe', 'He has a big bag.'], 0, 'It says: Dov <b>has no pals in this class</b>.', { c: ['Naftali', 'He is at home.'], hint: 'Find the reason in the words.', pay: 'Shimon got it!' })
  ],
  levels: ['Level 1: who did it, and why', 'Level 2: the reason, then so', 'Level 3: what he says'],
  L1: [
    tapIn('Who saves a seat? Tap him.', 1, '<b>Avi</b> puts his hand on the seat.'),
    tapIn('Who has no pals in this class? Tap him.', 3, '<b>Dov</b> has no pals in this class yet.'),
    tapIn('Avi saves a seat for Dov. Tap the seat.', 2, 'This is <b>the seat</b> Avi saves.'),
    tapIn('Who asks Avi why? Tap him.', 0, '<b>Moshe</b> asks why.'),
    W(RT, CH[4] + ' Who asks why?', ['Naftali', 'Moshe'], ['Shimon', 'Dov'], 0, 'It says: <b>asks Moshe</b>.', { c: ['Yehuda', 'Avi'], pay: 'Naftali got it!' })
  ],
  L2: [
    T('Zaidy has a cast, so Chaim lifts his bag.', ['Zaidy', 'has', 'a', 'cast'], WHY, 'Why does Chaim lift it? <b>Zaidy has a cast</b>.'),
    T('The dog is wet, so Abba gets a rag.', ['The', 'dog', 'is', 'wet'], WHY, 'Why a rag? <b>The dog is wet</b>.'),
    T('Dov is sad, so Avi saves a seat.', ['Dov', 'is', 'sad'], WHY, 'Why save a seat? <b>Dov is sad</b>.'),
    T('It is late, so Eli runs to shul.', ['It', 'is', 'late'], WHY, 'Why does Eli run? <b>It is late</b>.')
  ],
  L3: [
    T(CH[5], ['I', 'want', 'him', 'to', 'be', 'glad'], 'Why does Avi save the seat? Tap what he wants.', 'Avi says: <b>I want him to be glad</b>.'),
    T('“I can not lift the box,” says Zaidy. So Dov helps.', ['I', 'can', 'not', 'lift', 'the', 'box'], 'Why does Dov help? Tap what Zaidy says.', 'Zaidy says: <b>I can not lift the box</b>.'),
    T('Shmuli gets a plate. “I am glad to help,” he says.', ['I', 'am', 'glad', 'to', 'help'], 'Why does Shmuli get a plate? Tap what he says.', 'He says: <b>I am glad to help</b>.'),
    T('Eli gets a hat for Dov. “You are wet,” he says.', ['You', 'are', 'wet'], 'Why does Eli get a hat? Tap what he says.', 'Eli says: <b>you are wet</b>.')
  ],
  check: [
    tapIn('Who saves a seat? Tap him.', 1, '<b>Avi</b> saves the seat.'),
    tapIn('Who comes in? Tap him.', 3, '<b>Dov</b> comes in.'),
    tapIn('Tap the seat that Avi saves.', 2, 'This is <b>the seat</b>.'),
    T('The cat is wet, so Avi gets a rag.', ['The', 'cat', 'is', 'wet'], WHY, 'Why a rag? <b>The cat is wet</b>.'),
    T('It is hot, so Dov sits in the shade.', ['It', 'is', 'hot'], WHY, 'Why the shade? <b>It is hot</b>.'),
    T(CH[5], ['I', 'want', 'him', 'to', 'be', 'glad'], 'Why does Avi save the seat? Tap what he wants.', '<b>I want him to be glad.</b>'),
    T('Abba has a big pot. “I can not lift it,” he says.', ['I', 'can', 'not', 'lift', 'it'], 'Why does Abba need help? Tap what he says.', 'Abba says: <b>I can not lift it</b>.'),
    T(CH[1], ['He', 'is', 'sad'], 'How is Dov at the start? Tap it.', '<b>He is sad.</b>'),
    P('Why is Dov sad?', CH[1], ['He has no pals in this class.', 'He has a big bag on his back.', 'It is late.'], 0, 'It says: Dov <b>has no pals in this class</b>.'),
    P('How is Dov at the end?', CH[6], ['He has a pal.', 'He is sad and wet.', 'He runs to shul.'], 0, 'It says: <b>now he has a pal</b>.'),
    W(RT, CH[5] + ' Why does Avi save the seat?', ['Yehuda', 'Dov has no pals.'], ['Shimon', 'Dov has a big bag.'], 0, 'Avi says: <b>Dov has no pals in this class</b>.', { c: ['Naftali', 'The seat is wet.'] }),
    P('What does Avi say to Dov?', CH[3], ['Sit with me!', 'Go home!', 'Get a bag!'], 0, 'Avi says: <b>sit with me, Dov!</b>')
  ],
  done: { say: 'I can find why he did it!', pic: PIC, alt: ALT, made: '', home: 'At home: tell a thing you did, and why.' }
});
