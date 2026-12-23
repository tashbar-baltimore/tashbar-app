/* v2/app/reading/r2-1.js: Reading Level 2, Lesson 1: Who, what, where, when, and show where it says so (RDG.L02.01).
   Seat RD-BUILD (session_019CjfB7TnqrweK5ngBHPyJm). SOURCE: her Stories for You and Me and her decodable readers (canva.md section 4).
   Our own telling (plan: docs/v2-all/pieces/reading-L2-plan.md, Lesson 1, Shmuli's Job), set in the library picture
   read-comp-shabbos-lamp-timers (Erev Shabbos at sunset: Abba sets the lamp timer, Shmuli holds a list, the challah on the table).
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R2-1): today, a warm-up, Watch me then Together for each way
   (who and what; where and when, and show where it says so), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the picture stays on every screen; a cup is set out with each first-try right answer. He taps the person, the thing,
   the place or the time in the picture that the words tell, and taps the words in the story that show it.
   Rule 11 (Level 2, after spelling Unit 6): python3 docs/v2-all/program/rd-read2.py reading/r2-1. Told in the present.
   RD-READ-OK: erev, hachnasas, orchim, bikur, cholim, mitzvah, tzedakah, where, when (the lesson's own question words, said and shown in Watch me)
   Break-tested: each 'tap the words' has one place in its text that answers; who/what/where/when spots are far apart in the picture
   (Shmuli, Abba, the lamp, the table, the window with the sun).
   Who's right?: Moshe (we), Yehuda (L1), Shimon (check). Builds on: Reading Level 1, Lesson 5 (the mitzvah in the story). */
var T = GR.tap, P = GR.pick, W = GR.who;
var RT = 'Who\'s right?';
var CH = [
  'It is Erev Shabbos. Shmuli is at home.',
  'Shmuli has a list of jobs.',
  'He sets the plates and the challah.',
  'Then he helps Abba. They fix the lamp.',
  'The sun sets. It is late.',
  'At six, it is Shabbos. The home is still.',
  'Shmuli is glad he did his jobs.'
];
var PIC = '/pics/read-comp-shabbos-lamp-timers.webp', ALT = 'Erev Shabbos at sunset: Abba sets the lamp timer while Shmuli holds a list; challah waits on the table';
/* spots: Shmuli, Abba, the lamp timer, the table with the challah, the window with the sun */
var SP = [{ x: 41, y: 48, w: 15 }, { x: 74, y: 45, w: 16 }, { x: 93, y: 52, w: 11 }, { x: 15, y: 47, w: 16 }, { x: 24, y: 20, w: 13 }];
var NM = ['Shmuli', 'Abba', 'the lamp', 'the challah', 'the sun'];
var tapIn = function (say, ans, why) { return { kind: 'scene', act: true, say: say, spots: SP, ans: ans, n: NM[ans], why: why, short: say }; };
/* RD-NEWCHECK2 2026-12-23 (Meir's r7-2 review: "a check on a new story"): the check is a NEW short story he has not seen (CK,
   "A Card on the Cloth"), on its own library picture g2-clue-c1p1 (breakfast at Zeidy's farm: Shmuli and Eli lift their plates,
   Zeidy sips from his cup), shown on the check screen by scene.later. He taps who says it is a hunt in the new picture (one picture task, read to answer) and taps
   the words that show who, what, where and when; 2 review questions on Shmuli's Job, named by its title. Unit 6 words (rd-read2.py). */
var CK = [
  'The sun is up. Shmuli and Eli are at Zeidy\'s farm.',
  'They sit with Zeidy to eat.',
  'Zeidy sips tea from his cup.',
  'Shmuli lifts his plate. Then Eli lifts his plate.',
  'A card is on the cloth!',
  'Zeidy grins. \u201cIt is a hunt,\u201d he said.'
];
var PIC2 = '/pics/g2-clue-c1p1.webp', ALT2 = 'Breakfast at Zeidy\'s farm: Shmuli and Eli lift their plates and find cards on the cloth while Zeidy sips from his cup';
/* spots in the new picture: Shmuli (left), Zeidy (middle, his cup), Eli (right); each check item asks a different fact */
var SP2 = [{ x: 20, y: 52, w: 16 }, { x: 52, y: 30, w: 14 }, { x: 83, y: 54, w: 15 }];
var tapIn2 = function (say, ans, why) { return { kind: 'scene', act: true, say: say, spots: SP2, ans: ans, n: ['Shmuli', 'Zeidy', 'Eli'][ans], why: why, short: say }; };
GRU({
  id: 'rd-r2-1', code: 'RDG.L02.01', game: { game: 'word-tower', skill: 'RDG.L02.01' }, shufPicks: true, short: true,
  grower: { label: 'Cups for Shabbos', slots: 24 },
  scene: { pic: PIC, alt: ALT, later: { at: /^check$/, pic: PIC2, alt: ALT2 }, grows: { pieces: ['/pics/kabc-pic-cups-cut.webp'], size: 7, n: 10, path: [[5, 92], [45, 92], 0] } },
  skill: 'I can tell who, what, where and when, and show where it says so.',
  builds: 'Reading Level 1, Lesson 5: the mitzvah in the story',
  hook: { label: 'Shmuli\'s Job', title: 'Who? What? Where? When?', pic: PIC, alt: ALT,
    lines: ['<b>It is Erev Shabbos. Shmuli has a job.</b>', 'Then show where it says so.'] },
  hookb: P('Who has a job?', 'It is Erev Shabbos. Shmuli has a job.', ['Shmuli', 'Zaidy and Abba', 'Ima'], 0, 'It says: <b>Shmuli</b> has a job.', { pay: 'You got it!' }),
  warm: [
    P('Which mitzvah is it?', 'Eli is sick. Dov comes to see him.', ['bikur cholim', 'hachnasas orchim', 'tzedakah'], 0, 'Eli is sick, and Dov comes: <b>bikur cholim</b>.')
  ],
  teach: [
    { label: 'who and what', title: 'Who? What?', text: 'Then he helps Abba. They fix the lamp.',
      steps: [['Who? <b>He</b> is Shmuli. And <b>Abba</b>.', [1, 3], 'hA'], ['What do they do? They <b>fix the lamp</b>.', [6, 7, 8], 'hB']],
      end: 'Who: a name, like Shmuli. What: what he does.' },
    { label: 'where and when', title: 'Where? When?', text: 'At six, it is Shabbos. Shmuli is at home.',
      steps: [['When? <b>At six</b>.', [0, 1], 'hA'], ['Where? <b>At home</b>.', [9, 10], 'hD'], ['Show where it says so: tap the words.', [], 'hB']],
      end: 'Tap the words that tell it.' }
  ],
  we: [
    tapIn('Who has the list? Tap him.', 0, 'It says: <b>Shmuli</b> has a list of jobs.'),
    T(CH[5], ['At', 'six'], 'When is it Shabbos? Tap the words that say so.', 'It says: <b>At six</b>, it is Shabbos.', { hint: 'Find the time.' }),
    W(RT, CH[3] + ' What do they fix?', ['Moshe', 'the lamp'], ['Yehuda', 'the plates'], 0, 'It says: they fix <b>the lamp</b>.', { c: ['Naftali', 'the challah'], hint: 'Tap the words that tell it.', pay: 'Moshe got it!' })
  ],
  levels: ['Level 1: who and what', 'Level 2: where and when', 'Level 3: show where it says so'],
  L1: [
    tapIn('Shmuli helps Abba. Tap Abba.', 1, 'This is <b>Abba</b>. Shmuli helps him.'),
    tapIn('They fix the lamp. Tap what they fix.', 2, 'They fix <b>the lamp</b>.'),
    T(CH[3], ['Abba'], 'Who does Shmuli help? Tap the name.', 'He helps <b>Abba</b>.'),
    T(CH[2], ['plates', 'challah'], 'What does Shmuli set? Tap 2 words.', 'He sets the <b>plates</b> and the <b>challah</b>.'),
    W(RT, CH[1] + ' What does Shmuli have?', ['Yehuda', 'a list of jobs'], ['Shimon', 'a lamp'], 0, 'It says: Shmuli has <b>a list of jobs</b>.', { c: ['Naftali', 'a big dog'], pay: 'Yehuda got it!' })
  ],
  L2: [
    tapIn('He sets the challah. Where is it? Tap it.', 3, 'This is <b>the challah</b>.'),
    tapIn('The sun sets. Tap the sun.', 4, 'The <b>sun</b> sets. It is late.'),
    T(CH[0], ['home'], 'Where is Shmuli? Tap the word.', 'Shmuli is at <b>home</b>.'),
    T(CH[4], ['late'], 'The sun sets. When is it? Tap the word.', 'It is <b>late</b>.')
  ],
  L3: [
    T(CH[0], ['Erev', 'Shabbos'], 'When is it? Show where it says so.', 'It is <b>Erev Shabbos</b>.'),
    T(CH[3], ['fix', 'the', 'lamp'], 'What do they do? Show where it says so.', 'They <b>fix the lamp</b>.'),
    T(CH[6], ['glad'], 'How is Shmuli at the end? Show where it says so.', 'Shmuli is <b>glad</b>.'),
    T(CH[5], ['still'], 'How is the home at six? Show where it says so.', 'The home is <b>still</b>.')
  ],
  check: [
    tapIn2('Who says, It is a hunt? Tap him.', 1, 'It says: Zeidy grins. <b>\u201cIt is a hunt,\u201d he said.</b>'),
    T(CK[3], ['Then', 'Eli'], 'Who lifts his plate next? Show where it says so.', '<b>Then Eli</b> lifts his plate.'),
    T(CK[1], ['eat'], 'What do they sit with Zeidy to do? Show where it says so.', 'They sit with Zeidy to <b>eat</b>.'),
    T(CK[0], ['farm'], 'Where are they? Show where it says so.', 'They are at Zeidy\'s <b>farm</b>.'),
    T(CK[0], ['sun', 'is', 'up'], 'When is it? Show where it says so.', 'The <b>sun is up</b>.'),
    T(CK[3], ['Shmuli'], 'Who lifts his plate first? Show where it says so.', '<b>Shmuli</b> lifts his plate. Then Eli.'),
    T(CK[4], ['card'], 'What is on the cloth? Show where it says so.', 'A <b>card</b> is on the cloth!'),
    T(CK[2], ['tea'], 'What does Zeidy sip? Show where it says so.', 'Zeidy sips <b>tea</b>.'),
    T(CK[5], ['hunt'], 'What does Zeidy say it is? Show where it says so.', 'It is a <b>hunt</b>!'),
    P('Who do the boys sit with?', CK[1], ['Zeidy', 'Abba', 'Dov'], 0, 'It says: they sit <b>with Zeidy</b> to eat.'),
    P('What does Shmuli lift?', CK[3], ['his plate', 'his cup', 'the cloth'], 0, 'It says: Shmuli lifts <b>his plate</b>.'),
    W(RT, CK[4] + ' Where is the card?', ['Shimon', 'on the cloth'], ['Yehuda', 'in the cup'], 0, 'It says: a card is <b>on the cloth</b>!', { c: ['Moshe', 'on the farm'] }),
    T(CH[5], ['At', 'six'], 'In Shmuli\'s Job, when is it Shabbos? Show where it says so.', '<b>At six</b>, it is Shabbos.'),
    P('In Shmuli\'s Job, where is Shmuli?', CH[0], ['at home', 'in shul', 'in the park'], 0, 'It says: Shmuli is <b>at home</b>.')
  ],
  done: { say: 'I can tell who, what, where and when!', pic: PIC, alt: ALT, made: '', home: 'Tell who, what, where and when of your Erev Shabbos.' }
});
