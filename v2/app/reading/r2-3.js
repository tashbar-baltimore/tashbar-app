/* v2/app/reading/r2-3.js: Reading Level 2, Lesson 3: Tell a Chazal story in order: first, next, last (RDG.L02.03).
   Seat RD-BUILD-2A (session_011zsETHq1c8ruE8eJ72u3hB; took over RD-BUILD 2026-12-22). SOURCE: her Stories for You and Me (Chazal
   and middos stories, canva.md section 4). The story: Choni and the Tree (Taanis 23a), as RD's plan tells it (reading-L2-plan.md,
   Lesson 3): Choni sees a man set a tree that gives its crop in 70 years; Choni sleeps 70 years; the man's grandson picks from it.
   (In the Gemara the tree is a carob, a two-beat word, so it is told as "a tree".) Kodesh: a rebbe looks at it after it is live.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R2-3): today, a warm-up (why, Lesson 2), Watch me then
   Together for each way (first, next, last; the words that tell when), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the road with Choni and the old man stays on every screen; a young tree is set along the road with each first-try right
   answer (what the man says: men set trees for me, I set trees for the ones after me). He taps who and what in the picture, puts
   the parts of a story in order (first, next, last piles, with the story on the screen), and taps the words that tell when.
   Rule 11 (Level 2, after spelling Unit 20): python3 docs/v2-all/program/rd-read2.py reading/r2-3. Told in the present; what he says
   is in “ ” marks (rd-build-2a-r2 review), which gr-unit split keeps on the words.
   RD-READ-OK: story (the skill's own word), Choni, Zaidy, Kiddush, challah, Shabbos, erev, first, next, last, order, years
   Who's right?: Shimon and Moshe (we), Naftali and Yehuda (L3), Avi and Dov (check). Builds on: r2-2 (why did he do it). */
var T = GR.tap, P = GR.pick, W = GR.who;
var MIX = function (c) { return c.length === 3 ? [c[2], c[0], c[1]] : c.length === 4 ? [c[2], c[0], c[3], c[1]] : c; };
var So = function (say, bins, cards, why, o) { return GR.sort(say, bins, MIX(cards), why, o); };
var RT = 'Who\'s right?', ORD = 'Put it in order.', FNL = ['First', 'Next', 'Last'];
var sh = function (t) { return { show: '<p class="spsent">' + t + '</p>', same: 'the piles first, next, last are the skill; the story changes' }; };
var CH = [
  'Choni is on a road. He sees a man dig a hole.',
  'The man sets a thin tree in the hole.',
  '“When will this tree give a crop?” asks Choni.',
  '“In 70 years,” says the man. “Long ago, men set trees for me. Now I set this tree for my sons.”',
  'Choni sits to rest. He sleeps for 70 years!',
  'When Choni gets up, he sees a man pick a crop from that tree.',
  '“Did you set this tree?” asks Choni. “No,” says the man. “My Zaidy did.”'
];
var E = ['The man sets a tree.', 'Choni sleeps for 70 years.', 'A man picks a crop.'];
var PIC = '/pics/rd-l2-choni-tree.webp', ALT = 'Choni with his walking stick watches an old man set a thin young tree in a hole on a dirt road between fields';
/* spots: Choni (left), the old man, the thin tree, the hole */
var SP = [{ x: 19, y: 46, w: 13 }, { x: 58, y: 56, w: 13 }, { x: 77, y: 30, w: 10 }, { x: 81, y: 84, w: 10 }];
var NM = ['Choni', 'the man', 'the tree', 'the hole'];
var tapIn = function (say, ans, why) { return { kind: 'scene', act: true, say: say, spots: SP, ans: ans, n: NM[ans], why: why, short: say }; };
GRU({
  id: 'rd-r2-3', code: 'RDG.L02.03', game: { game: 'word-tower', skill: 'RDG.L02.03' }, shufPicks: true, short: true,
  grower: { label: 'Trees for his sons', slots: 24 },
  scene: { pic: PIC, alt: ALT, grows: { pieces: ['/pics/game-tree-cypress-1.webp', '/pics/game-tree-cypress-2.webp'], size: 6, n: 10, path: [[30, 93], [52, 93], 0] } },
  skill: 'I can tell a story in order: first, next, last.',
  builds: 'Reading Level 2, Lesson 2: why did he do it',
  hook: { label: 'Choni and the Tree', title: 'What comes first?', pic: PIC, alt: ALT,
    lines: ['<b>Choni sees a man set a tree.</b>', 'What comes next?'] },
  hookb: P('What does the man set in the hole?', CH[1], ['a thin tree', 'a big red rock', 'a box'], 0, 'It says: the man sets <b>a thin tree</b> in the hole.', { pay: 'You got it!' }),
  warm: [
    T('It is late, so Dov runs to shul.', ['It', 'is', 'late'], 'Why does Dov run? Tap the reason.', 'The reason: <b>it is late</b>.')
  ],
  teach: [
    { label: 'first, next, last', title: 'Tell it in order.', text: 'First the man sets a tree. Next Choni sleeps. Last a man picks a crop.',
      steps: [['<b>First</b>: the man sets a tree.', [0], 'hA'], ['<b>Next</b>: Choni sleeps.', [7], 'hB'], ['<b>Last</b>: a man picks a crop.', [11], 'hD']],
      end: 'Tell it in order: first, next, last.' },
    { label: 'words that tell when', title: 'Some words tell when.', text: 'Choni sleeps for 70 years. When he gets up, the tree is big.',
      steps: [['<b>For 70 years</b>: he sleeps a long time.', [2, 3, 4], 'hA'], ['<b>When he gets up</b>: this comes after.', [6, 7, 8, 9], 'hB']],
      end: 'Words like when and then tell the order.' }
  ],
  we: [
    So('Choni and the tree. ' + ORD, FNL, [[E[0], 0], [E[1], 1], [E[2], 2]], 'First <b>the man sets a tree</b>. Next <b>Choni sleeps</b>. Last <b>a man picks a crop</b>.', { hint: 'What does Choni see at the start?' }),
    T(CH[5], ['When', 'Choni', 'gets', 'up'], 'Tap the words that tell when.', '<b>When Choni gets up</b> tells when.', { hint: 'Find: When ...' }),
    W(RT, 'Who tells it in order?', ['Shimon', 'Choni sleeps. Then the man sets a tree.'], ['Moshe', 'The man sets a tree. Then Choni sleeps.'], 1, 'The man sets the tree <b>first</b>. Choni sleeps <b>next</b>.', { c: ['Naftali', 'A man picks a crop. Then Choni sleeps.'], hint: 'What comes first in the story?', pay: 'Moshe got it!' })
  ],
  levels: ['Level 1: who and what', 'Level 2: first, next, last', 'Level 3: Choni, in order'],
  L1: [
    tapIn('Who sets the tree? Tap him.', 1, '<b>The man</b> sets the tree.'),
    tapIn('Who asks the man? Tap him.', 0, '<b>Choni</b> asks when it will give a crop.'),
    tapIn('The man sets it in the hole. Tap the tree.', 2, 'This is <b>the tree</b>.'),
    tapIn('The man digs it. Tap the hole.', 3, 'This is <b>the hole</b>.')
  ],
  L2: [
    So(ORD, FNL, [['Dov digs a hole.', 0], ['He sets a plant in it.', 1], ['He fills the hole.', 2]], 'First <b>he digs</b>. Next <b>he sets the plant</b>. Last <b>he fills the hole</b>.', sh('Dov digs a hole. Then he sets a plant in it. Last, he fills the hole.')),
    So(ORD, FNL, [['Eli gets up.', 0], ['He puts on his hat.', 1], ['He runs to shul.', 2]], 'First <b>he gets up</b>. Next <b>the hat</b>. Last <b>he runs to shul</b>.', sh('Eli gets up. Then he puts on his hat. Last, he runs to shul.')),
    So(ORD, FNL, [['Zaidy gets a big pot.', 0], ['He fills it.', 1], ['He sets it on the stove.', 2]], 'First <b>the pot</b>. Next <b>he fills it</b>. Last <b>the stove</b>.', sh('Zaidy gets a big pot. Then he fills it. Last, he sets it on the stove.')),
    So(ORD, FNL, [['Shmuli gets the cups.', 0], ['He gets the challah.', 1], ['He puts a cloth on it.', 2]], 'First <b>the cups</b>. Next <b>the challah</b>. Last <b>the cloth</b>.', sh('It is Erev Shabbos. Shmuli gets the cups. Then he gets the challah. Last, he puts a cloth on it.'))
  ],
  L3: [
    T(CH[4], ['70', 'years'], 'How long does Choni sleep? Tap the words.', 'He sleeps for <b>70 years</b>.'),
    P('Choni sits to rest. What does he do next?', CH[4], ['He sleeps for 70 years.', 'He sets a tree in a hole.', 'He picks a crop from it.'], 0, 'It says: <b>he sleeps for 70 years</b>.'),
    P('Who set this tree long ago?', CH[6], ['his Zaidy', 'Choni', 'the man\'s sons'], 0, 'The man says: <b>my Zaidy did</b>.'),
    W(RT, 'Who tells all of it in order?', ['Naftali', 'A man sets a tree. Choni sleeps. A man picks a crop.'], ['Yehuda', 'A man picks a crop. Choni sleeps. A man sets a tree.'], 0, 'First the tree is set, next Choni sleeps, last the crop: <b>Naftali</b>.', { c: ['Shimon', 'Choni sleeps. A man sets a tree. A man picks a crop.'] })
  ],
  check: [
    tapIn('Who sets the tree? Tap him.', 1, '<b>The man</b> sets the tree.'),
    tapIn('Who sleeps for 70 years? Tap him.', 0, '<b>Choni</b> sleeps.'),
    tapIn('Tap the thin tree.', 2, 'This is <b>the tree</b>.'),
    So('Choni and the tree. ' + ORD, FNL, [[E[0], 0], [E[1], 1], [E[2], 2]], 'First <b>the tree</b>. Next <b>Choni sleeps</b>. Last <b>the crop</b>.'),
    So(ORD, FNL, [['Avi gets a rag.', 0], ['He wets it.', 1], ['He rubs the pot.', 2]], 'First <b>the rag</b>. Next <b>he wets it</b>. Last <b>he rubs the pot</b>.', sh('Avi gets a rag. Then he wets it. Last, he rubs the pot.')),
    So(ORD, FNL, [['Dov sits.', 0], ['He sleeps.', 1], ['He gets up.', 2]], 'First <b>he sits</b>. Next <b>he sleeps</b>. Last <b>he gets up</b>.', sh('Dov sits on the bed. Then he sleeps. Last, he gets up.')),
    T(CH[5], ['When', 'Choni', 'gets', 'up'], 'Tap the words that tell when.', '<b>When Choni gets up</b> tells when.'),
    T(CH[4], ['70', 'years'], 'How long does Choni sleep? Tap the words.', 'For <b>70 years</b>.'),
    P('What comes first?', '', [E[0], E[1], E[2]], 0, 'First: <b>' + E[0] + '</b>'),
    P('What comes last?', '', [E[2], E[0], E[1]], 0, 'Last: <b>' + E[2] + '</b>'),
    W(RT, 'Who tells it in order?', ['Avi', 'The man sets a tree. Then Choni sleeps.'], ['Dov', 'Choni sleeps. Then the man sets a tree.'], 0, 'The tree comes <b>first</b>, then Choni sleeps: <b>Avi</b>.', { c: ['Shimon', 'A man picks a crop. Then Choni sleeps.'] }),
    P('Why does the man set the tree?', CH[3], ['It is for his sons.', 'It is for his lunch.', 'It is for Choni.'], 0, 'The man says: <b>I set this tree for my sons</b>.')
  ],
  done: { say: 'I can tell a story in order!', pic: PIC, alt: ALT, made: '', home: 'At home: tell what Choni sees, first, next, last.' }
});
