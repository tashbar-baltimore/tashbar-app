/* v2/app/reading/r2-5.js: Reading Level 2, Lesson 5: The lesson of a middos story (RDG.L02.05).
   Seat RD-BUILD-2A (session_011zsETHq1c8ruE8eJ72u3hB; took over RD-BUILD 2026-12-22). SOURCE: her Stories for You and Me (Chazal
   and middos stories, canva.md section 4). The story: Dov Says Stop (lashon hara), as RD's plan tells it (reading-L2-plan.md,
   Lesson 5): Gavi wants to tell Dov a bad thing about Yossi; Dov says stop; after lunch Yossi drops his tray, Gavi helps him and
   tells no one. The lesson: do not say (or hear) bad things about others. Kodesh: a rebbe looks at it after it is live.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R2-5): today, a warm-up (first, next, last, Lesson 3),
   Watch me then Together for each way (what changes from start to end; say the lesson as a rule), a short try of 6, the check.
   SCENE: the lunchroom stays on every screen; a pal comes to the table with each first-try right answer. He taps who wants to
   tell, who says stop and the hand that says it; sorts what Gavi does at the start and at the end; sorts words that are lashon
   hara from words that are not; and finds the lesson of four new short stories (each lesson is right in one of them).
   Rule 11 (Level 2, after spelling Unit 30): python3 docs/v2-all/program/rd-read2.py reading/r2-5. Told in the present; what he says
   is in “ ” marks (rd-build-2a-r2 review), which gr-unit split keeps on the words.
   RD-READ-OK: lashon, hara, Gavi, Yossi, Ima, Zaidy, Kiddush, lesson (the skill's own word), story (the skill's own word), others
   Who's right?: Naftali and Yehuda (we), Shimon and Moshe (L3), Avi and Eli (check). Builds on: r2-3 (tell it in order). */
var T = GR.tap, P = GR.pick, W = GR.who;
var MIX = function (c) { return c.length === 3 ? [c[2], c[0], c[1]] : c.length === 4 ? [c[2], c[0], c[3], c[1]] : c; };
var So = function (say, bins, cards, why, o) { return GR.sort(say, bins, MIX(cards), why, o); };
var RT = 'Who\'s right?', LES = 'What is the lesson?';
var CH = [
  'At lunch, Gavi leans over to Dov. “Did you hear what Yossi did?” he says with a grin.',
  '“Stop,” says Dov. “If it is not nice, I do not want to hear it. That is lashon hara.”',
  'Gavi turns red. “You are right,” he says.',
  'After lunch, Yossi drops his tray. His lunch spills on the ground.',
  'Gavi runs to help him pick it up. He does not tell anyone.'
];
/* the four lessons; each is right in one short story */
var LA = 'Do not say bad things about others.', LB = 'Share with others.', LC = 'Help a man in need.', LD = 'Tell the truth.';
var S = {
  A: 'Moshe wants to tell a bad thing about Eli. Then he stops. He does not say it.',
  B: 'Ari has a big bag of grapes. Dov has none. Ari gives him half.',
  C: 'Zaidy drops his cane. Shmuli runs to get it for him.',
  D: 'Avi breaks a cup. “Did you do it?” asks Ima. “Yes,” says Avi. “I did it.”'
};
var PIC = '/pics/rd-l2-dov-says-stop.webp', ALT = 'In the school lunchroom Gavi leans in to whisper, and Dov holds up a hand to say stop';
/* spots: Gavi (left), Dov (right), Dov's hand that says stop, Dov's lunch tray */
var SP = [{ x: 36, y: 38, w: 14 }, { x: 72, y: 34, w: 14 }, { x: 55, y: 60, w: 10 }, { x: 80, y: 86, w: 12 }];
var NM = ['Gavi', 'Dov', 'the hand', 'the lunch'];
var tapIn = function (say, ans, why) { return { kind: 'scene', act: true, say: say, spots: SP, ans: ans, n: NM[ans], why: why, short: say }; };
/* RD-NEWCHECK2 2026-12-23 (Meir's r7-2 review: "a check on a new story"): the check is a NEW middos story he has not seen (CK,
   "The Torn Bag": Dov wants to hide the mess, Avi tells Ima the truth), on its own library picture g2-flour-bag-torn, shown on the
   check screen by scene.later, plus three NEW short stories (N, never in the practice, which uses S): he finds each lesson, sorts
   what happens at the start and at the end, and taps the words that show it; two new lashon hara sorts; 2 review questions on
   Dov Says Stop, named by its title. Unit 30 words (rd-read2.py). */
var CK = [
  'Avi and Dov help Ima bake. Avi tugs on the bag of flour.',
  'Rip! The bag tears. Flour spills on the counter and the floor.',
  'Dov stamps his foot. \u201cIma will be upset! Let us hide the mess,\u201d he says.',
  'But Avi runs to get the broom.',
  'Ima comes in. \u201cIma, I tore the bag,\u201d says Avi. \u201cI am sorry.\u201d',
  'Ima smiles. \u201cThank you for the truth,\u201d she says. Then they all sweep it up.'
];
var N = { B: 'Eli has two pens. Chaim has no pen for the test. Eli gives him one.',
  C: 'An old man drops his bags. Dov picks them up for him.',
  A: 'Shmuli hears a bad thing about Avi. He says, \u201cLet us not talk about him.\u201d' };
var sh = function (t) { return { show: '<p class="spsent">' + t + '</p>' }; };   /* the story beside the sort cards */
var PIC2 = '/pics/g2-flour-bag-torn.webp', ALT2 = 'In a kitchen a torn bag of flour spills on the counter and floor; one boy stamps his foot while the other runs to get a broom';
GRU({
  id: 'rd-r2-5', code: 'RDG.L02.05', game: { game: 'word-tower', skill: 'RDG.L02.05' }, shufPicks: true, short: true,
  grower: { label: 'Pals at the table', slots: 24 },
  scene: { pic: PIC, alt: ALT, later: { at: /^check$/, pic: PIC2, alt: ALT2 }, grows: { pieces: ['/pics/mkt-cast-eli-cut.webp', '/pics/mkt-cast-shmuli-cut.webp'], size: 6, n: 10, path: [[8, 92], [30, 92], 0] } },
  skill: 'I can tell the lesson of a story.',
  builds: 'Reading Level 2, Lesson 3: tell it in order',
  hook: { label: 'Dov Says Stop', title: 'What is the lesson?', pic: PIC, alt: ALT,
    lines: ['<b>Gavi wants to tell a bad thing.</b>', 'What does Dov do?'] },
  hookb: P('What does Dov say to Gavi?', CH[1], ['Stop.', 'Tell me!', 'Sit with me.'], 0, 'It says: <b>“Stop,”</b> says Dov.', { pay: 'You got it!' }),
  warm: [
    GR.sort('Put it in order.', ['First', 'Next', 'Last'], [['He fills it.', 1], ['He sets it on the stove.', 2], ['Zaidy gets a pot.', 0]], 'First <b>the pot</b>. Next <b>he fills it</b>. Last <b>the stove</b>.', { show: '<p class="spsent">Zaidy gets a pot. Then he fills it. Last, he sets it on the stove.</p>', same: 'the piles first, next, last are the skill' })
  ],
  teach: [
    { label: 'what changes', title: 'What changes? That is the lesson.', text: 'Gavi wants to tell. At the end, he tells no one.',
      steps: [['At the start, <b>Gavi wants to tell</b>.', [0, 1, 2, 3], 'hA'], ['At the end, <b>he tells no one</b>.', [9, 10, 11, 12], 'hB']],
      end: 'Gavi learns not to tell. That is the lesson.' },
    { label: 'a rule for us', title: 'Say the lesson as a rule.', text: 'The lesson: do not say bad things about others.',
      steps: [['<b>Do not say</b>: it is a rule.', [3, 4, 5], 'hA'], ['<b>Bad things about others</b>: that is lashon hara.', [6, 7, 8, 9], 'hB']],
      end: 'The lesson is a rule for us too.' }
  ],
  we: [
    So('Gavi. At the start, or at the end?', ['at the start', 'at the end'], [['Gavi grins.', 0], ['Gavi helps Yossi.', 1], ['Gavi wants to tell.', 0], ['Gavi tells no one.', 1]], 'At the start <b>he wants to tell</b>. At the end <b>he helps and tells no one</b>.', { hint: 'What does Gavi do after lunch?' }),
    P(LES, S.B, [LB, LA, LD], 0, 'Ari gives half: <b>' + LB + '</b>', { hint: 'What does Ari do?' }),
    W(RT, 'What is the lesson of Dov\'s story?', ['Naftali', LA], ['Yehuda', 'Eat your lunch fast.'], 0, 'Dov says stop to lashon hara: <b>' + LA + '</b>', { c: ['Shimon', 'Sit with a pal at lunch.'], hint: 'What does Dov stop?', pay: 'Naftali got it!' })
  ],
  levels: ['Level 1: who and what', 'Level 2: start and end', 'Level 3: find the lesson'],
  L1: [
    tapIn('Who wants to tell a bad thing? Tap him.', 0, '<b>Gavi</b> wants to tell.'),
    tapIn('Who says stop? Tap him.', 1, '<b>Dov</b> says stop.'),
    tapIn('Dov says stop. Tap his hand.', 2, 'His <b>hand</b> says stop.'),
    tapIn('Tap the lunch on Dov\'s tray.', 3, 'This is <b>the lunch</b>.')
  ],
  L2: [
    So('Lashon hara, or not?', ['lashon hara', 'not lashon hara'], [['Eli is a pest.', 0], ['Eli shares his snack.', 1], ['Moshe is bad at sums.', 0], ['Moshe is sick. Let us call him.', 1]], 'A bad thing about a man: <b>lashon hara</b>. A kind thing: <b>not</b>.'),
    So('Lashon hara, or not?', ['lashon hara', 'not lashon hara'], [['Avi is a big baby.', 0], ['Avi helps his Zaidy.', 1], ['Dov can not run fast. Ha!', 0], ['Dov has a new hat.', 1]], 'A bad thing about a man: <b>lashon hara</b>. A kind thing: <b>not</b>.'),
    So('Gavi. At the start, or at the end?', ['at the start', 'at the end'], [['Gavi leans over to Dov.', 0], ['Gavi runs to Yossi.', 1], ['Gavi asks Dov if he heard.', 0], ['Gavi picks up the lunch.', 1]], 'At the start <b>he wants to tell</b>. At the end <b>he helps</b>.'),
    T(CH[4], ['does', 'not', 'tell', 'anyone'], 'Gavi helps. What does he not do? Tap it.', 'He <b>does not tell anyone</b>.')
  ],
  L3: [
    P(LES, S.A, [LA, LC, LB], 0, 'Moshe stops: <b>' + LA + '</b>'),
    P(LES, S.C, [LC, LD, LA], 0, 'Shmuli gets the cane: <b>' + LC + '</b>'),
    P(LES, S.D, [LD, LB, LC], 0, 'Avi says yes: <b>' + LD + '</b>'),
    T(CH[1], ['Stop'], 'What does Dov say first? Tap it.', 'Dov says: <b>Stop</b>.'),
    W(RT, 'Gavi turns red. Why?', ['Shimon', 'He sees he did a bad thing.'], ['Moshe', 'He is hot.'], 0, 'He says: <b>you are right</b>. He sees it was bad.', { c: ['Eli', 'He has a red tray.'] })
  ],
  check: [
    So('The Torn Bag. At the start, or at the end?', ['at the start', 'at the end'], [['The bag tears.', 0], ['Avi tells Ima the truth.', 1], ['Dov wants to hide the mess.', 0], ['They all sweep it up.', 1]], 'At the start <b>the bag tears, and Dov wants to hide it</b>. At the end <b>Avi tells the truth, and they sweep it up</b>.', sh(CK[1] + ' ' + CK[2] + ' ' + CK[4] + ' ' + CK[5])),
    So('Lashon hara, or not?', ['lashon hara', 'not lashon hara'], [['Chaim is a slowpoke.', 0], ['Chaim helps his Zaidy.', 1], ['Moshe can not spell. Ha!', 0], ['Moshe has a red bike.', 1]], 'A bad thing about a man: <b>lashon hara</b>. A kind or plain thing: <b>not</b>.'),
    So('Lashon hara, or not?', ['lashon hara', 'not lashon hara'], [['Ari is a big crybaby.', 0], ['Ari brings snacks to share.', 1], ['Yossi has a messy desk. Yuck!', 0], ['Yossi sings in shul.', 1]], 'A bad thing about a man: <b>lashon hara</b>. A kind or plain thing: <b>not</b>.'),
    T(CK[2], ['hide', 'the', 'mess'], 'What does Dov want to do? Tap the words.', 'Dov wants to <b>hide the mess</b>.'),
    T(CK[4], ['tore'], 'What did Avi do to the bag? Tap the word.', 'Avi says: Ima, I <b>tore</b> the bag.'),
    T(CK[5], ['truth'], 'What does Ima thank Avi for? Tap it.', 'Thank you for the <b>truth</b>.'),
    T(CK[3], ['broom'], 'What does Avi run to get? Tap it.', 'He runs to get the <b>broom</b>.'),
    P(LES, CK[2] + ' ' + CK[3] + ' ' + CK[4], [LD, LA, LB], 0, 'Avi tells Ima what he did: <b>' + LD + '</b>'),
    P(LES, N.B, [LB, LD, LA], 0, 'Eli gives Chaim a pen: <b>' + LB + '</b>'),
    P(LES, N.C, [LC, LA, LD], 0, 'Dov picks up the bags: <b>' + LC + '</b>'),
    P(LES, N.A, [LA, LB, LC], 0, 'Shmuli will not talk about Avi: <b>' + LA + '</b>'),
    W(RT, CK[5] + ' What is the lesson of The Torn Bag?', ['Eli', LD], ['Avi', 'Bake with your Ima.'], 0, 'Avi tells the truth, and Ima thanks him: <b>' + LD + '</b>', { c: ['Shimon', 'Hide a mess fast.'] }),
    T(CH[4], ['help'], 'Back to Dov Says Stop. Yossi drops his tray. What does Gavi do? Tap it.', 'Gavi runs to <b>help</b> him.'),
    W(RT, 'What is the lesson of Dov Says Stop?', ['Avi', LA], ['Eli', 'Eat your lunch fast.'], 0, 'Dov stops lashon hara: <b>' + LA + '</b>', { c: ['Shimon', 'Sit with a pal at lunch.'] })
  ],
  done: { say: 'I can tell the lesson of a story!', pic: PIC, alt: ALT, made: '', home: 'Tell Dov\'s story, and its lesson.' }
});
