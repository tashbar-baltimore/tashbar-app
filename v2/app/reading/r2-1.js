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
GRU({
  id: 'rd-r2-1', code: 'RDG.L02.01', game: { game: 'word-tower', skill: 'RDG.L02.01' }, shufPicks: true, short: true,
  grower: { label: 'Cups for Shabbos', slots: 24 },
  scene: { pic: PIC, alt: ALT, grows: { pieces: ['/pics/kabc-pic-cups-cut.webp'], size: 7, n: 10, path: [[5, 92], [45, 92], 0] } },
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
    tapIn('Who has a list of jobs? Tap him.', 0, '<b>Shmuli</b> has the list.'),
    tapIn('Tap what Shmuli and Abba fix.', 2, 'They fix <b>the lamp</b>.'),
    tapIn('It is late. Tap what tells you so.', 4, 'The <b>sun</b> sets. It is late.'),
    tapIn('Who does Shmuli help? Tap him.', 1, 'He helps <b>Abba</b>.'),
    T(CH[0], ['home'], 'Where is Shmuli? Show where it says so.', 'Shmuli is at <b>home</b>.'),
    T(CH[5], ['At', 'six'], 'When is it Shabbos? Show where it says so.', '<b>At six</b>, it is Shabbos.'),
    T(CH[2], ['plates', 'challah'], 'What does he set? Tap 2 words.', 'The <b>plates</b> and the <b>challah</b>.'),
    T(CH[6], ['glad'], 'How is Shmuli at the end? Tap it.', 'He is <b>glad</b>.'),
    P('When is it?', CH[0], ['Erev Shabbos', 'at lunch', 'at night'], 0, 'It says: it is <b>Erev Shabbos</b>.'),
    P('Who fixes the lamp with Shmuli?', CH[3], ['Abba', 'Zaidy', 'Dov'], 0, 'It says: he helps <b>Abba</b>.'),
    W(RT, CH[5] + ' When is it Shabbos?', ['Shimon', 'at six'], ['Yehuda', 'at home'], 0, 'It says: <b>at six</b>. At home tells where.', { c: ['Moshe', 'at lunch'] }),
    P('Where is it?', CH[0], ['at home', 'in shul', 'in the park'], 0, 'It says: Shmuli is <b>at home</b>.')
  ],
  done: { say: 'I can tell who, what, where and when!', pic: PIC, alt: ALT, made: '', home: 'At home: tell who, what, where and when of your Erev Shabbos.' }
});
