/* v2/app/reading/r1-4.js: Reading Level 1, Lesson 4: Retell: first, next, last (RDG.L01.04). Seat RD-BUILD (session_019CjfB7TnqrweK5ngBHPyJm).
   SOURCE: her Stories for You and Me and her decodable readers (canva.md section 4). Our own telling (plan:
   docs/v2-all/pieces/reading-L1-plan.md, Lesson 4, Gam Zu: Nachum Ish Gamzu, Taanis 21a). In the Gemara the gift was gems and the
   dust became swords and arrows; at Level 1 it is rings and "the dust helps the king win". KODESH: a rebbe looks at it after it is live.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R1-4): today, a warm-up, Watch me then Together for each way
   (first, then next and last), a short try of 6, the check. No big moment, no What went wrong?, no mixed review (gr-unit.js C.short).
   SCENE: the story picture (rd-l1-gam-zu, order RD-1) stays on every screen; a gold ring is added to the king's gift with each
   first-try right answer. He acts on the story: puts its parts in order (sort), taps the part that comes first or last, taps the
   person in the picture, and taps the words in the story that show what came after.
   Rule 11 (Level 1): every word on screen is taught by the end of Word Study Level 1 (node docs/v2-all/program/rd-read.js reading/r1-4).
   RD-READ-OK: gam, zu, l'tovah, tovah, first
   ('first' is the lesson's own word: said and shown in Watch me)
   Break-tested: each sort has one true order (the story says it, or one thing must come before the next: dig, put in a seed, it grows);
   each 'tap what comes first' has one card that is first; the scene spots are three people or things far apart.
   Who's right?: Shimon (we), Yehuda (L1), Naftali (check). Builds on: r1-3 (bank words). */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var RT = 'Who\'s right?', ORD = 'Sort it: first, next, last.', BINS = ['First', 'Next', 'Last'];
var CH = [
  'Nachum has a box of rings.',
  'The rings are for the king.',
  'At night, bad men take the rings.',
  'They fill the box with dust.',
  'The king looks in the box. It is just dust!',
  'Nachum says, “Gam zu l’tovah. This is for the good too.”',
  'The dust is not just dust. It helps the king win!'
];
var PIC = '/pics/rd-l1-gam-zu.webp', ALT = 'Nachum stands before the king as a man opens a box of gray dust';
/* the three spots in the picture: Nachum (left), the box of dust (middle), the king (right) */
var SP = [{ x: 20, y: 50, w: 17 }, { x: 56, y: 52, w: 13 }, { x: 77, y: 30, w: 15 }];
var tapIn = function (say, ans, why) { return { kind: 'scene', act: true, say: say, spots: SP, ans: ans, n: ['Nachum', 'the box', 'the king'][ans], why: why, short: say }; };
/* a three-part story to put in order: a = [first, next, last] */
var MIX = [[2, 0, 1], [1, 2, 0], [2, 1, 0], [0, 2, 1], [1, 0, 2]], mk = 0;   /* the cards never show in story order (the sort shows them as given) */
var ord3 = function (a, why, opt) { var o = MIX[mk++ % MIX.length]; return So(ORD, BINS, o.map(function (i) { return [a[i], i]; }), why || ('First: <b>' + a[0] + '</b> Next: <b>' + a[1] + '</b> Last: <b>' + a[2] + '</b>'), opt); };   /* opt (RD-NEWCHECK2): { show } the new story beside the cards */
var shCK = { show: '<p class="spsent">' + 'Shmuli and Eli run to the tree. A card hangs on a string. Eli jumps up. He grabs the card. The card says, \u201cGo to the pen.\u201d Then the boys run to the pen.' + '</p>' };
/* RD-NEWCHECK2 2026-12-23 (Meir's r7-2 review: "a check on a new story"): the check is mostly a NEW short story he has not seen
   (CK, "The Card on the String"), on its own library picture g2-clue-c1p3 (Shmuli and Eli run into the orchard; Eli jumps for a card
   on a string), shown on the check screen by scene.later: he puts its parts in order, picks what comes first, next and last, taps the words that tell what happens, and taps the word that tells it comes next; the two short new orders (Zaidy's tree, Avi's
   pail) stay; 2 review questions on Gam Zu, named by its title. Level 1 words only (rd-read.js). */
var CK = [
  'Shmuli and Eli run to the tree.',
  'A card hangs on a string.',
  'Eli jumps up. He grabs the card.',
  'The card says, \u201cGo to the pen.\u201d',
  'Then the boys run to the pen.'
], CKT = CK.join(' ');
var PIC2 = '/pics/g2-clue-c1p3.webp', ALT2 = 'Shmuli and Eli run into the orchard; Eli jumps up toward a card that hangs on a string from a branch';
/* spots in the new picture: Shmuli (left), Eli (middle), the card (top right) */
var SP2 = [{ x: 22, y: 45, w: 15 }, { x: 52, y: 40, w: 16 }, { x: 78, y: 16, w: 10 }];
var tapIn2 = function (say, ans, why) { return { kind: 'scene', act: true, say: say, spots: SP2, ans: ans, n: ['Shmuli', 'Eli', 'the card'][ans], why: why, short: say }; };
GRU({
  id: 'rd-r1-4', code: 'RDG.L01.04', game: { game: 'word-tower', skill: 'RDG.L01.04' }, shufPicks: true, short: true,
  grower: { label: 'Rings for the king', slots: 24 },
  scene: { pic: PIC, alt: ALT, later: { at: /^check$/, pic: PIC2, alt: ALT2 }, grows: { pieces: ['/pics/kabc-pic-ring-cut.webp'], size: 6, n: 24, path: [[42, 92], [97, 92], 0] } },
  skill: 'I can tell it: first, next, last.',
  builds: 'Reading Level 1, Lesson 3: bank words',
  hook: { label: 'Gam Zu', title: 'First, next, last.', pic: PIC, alt: ALT,
    lines: ['<b>Nachum has a box of rings for the king.</b>', 'What comes next?'] },
  hookb: P('What does Nachum have?', CH[0], ['a box of rings', 'a big box of hats', 'a red hat'], 0, 'It says: Nachum has <b>a box of rings</b>.', { pay: 'You got it!' }),
  warm: [
    P('Which bank word fits?', '<b>Three ___ are in the nest.</b>', ['eggs', 'hands', 'trees'], 0, 'Three <b>eggs</b> are in the nest.')
  ],
  teach: [
    { label: 'first', title: 'What comes first?', text: 'First, Nachum has a box of rings.',
      steps: [['<b>First</b> is the start.', [0], 'hA'], ['First, Nachum has rings for the king.', [2, 3, 4, 5, 6, 7], 'hB']],
      end: 'First is the start.' },
    { label: 'next and last', title: 'Then next. Then last.', text: 'Next, men take the rings. Last, the dust helps.',
      steps: [['<b>Next</b> comes when first is done.', [0], 'hA'], ['Next, men take the rings.', [2, 3, 4, 5], 'hB'], ['<b>Last</b> is the end.', [7], 'hA'], ['Last, the dust helps the king.', [9, 10, 11], 'hD']],
      end: 'First, next, last. Tell it like that.' }
  ],
  we: [
    P('Which part is first?', '', ['Nachum has a box of rings.', 'Men take the rings.', 'The dust helps the king win.'], 0, 'It starts: <b>Nachum has a box of rings.</b>', { hint: 'Which one starts the story?' }),
    ord3(['Nachum has rings.', 'Men take the rings.', 'The dust helps the king.'], null),
    W(RT, 'What comes last?', ['Shimon', 'The dust helps the king win.'], ['Yehuda', 'Nachum has a box of rings.'], 0, 'The end: <b>the dust helps the king win</b>.', { c: ['Dovid', 'Men take the rings.'], hint: 'Last is the end.', pay: 'Shimon got it!' })
  ],
  levels: ['Level 1: first or last?', 'Level 2: sort it', 'Level 3: and then?'],
  L1: [
    P('Which part is last?', '', ['The dust helps the king win.', 'Men fill the box with dust.', 'Nachum has rings.'], 0, 'The end: <b>the dust helps the king win</b>.'),
    P('Which part is first?', '', ['Nachum has rings for the king.', 'The king looks in the box.', 'Men take the rings.'], 0, 'It starts: <b>Nachum has rings for the king.</b>'),
    tapIn('First, Nachum has the rings. Tap Nachum.', 0, 'This is <b>Nachum</b>. First, he has the rings.'),
    tapIn('Next, men fill it with dust. What do they fill? Tap it.', 1, 'They fill <b>the box</b> with dust.'),
    W(RT, 'What comes first?', ['Yehuda', 'Men take the rings.'], ['Moshe', 'Nachum has rings.'], 1, 'It starts: <b>Nachum has rings</b>. The men come next.', { c: ['Dovid', 'The king looks in the box.'], pay: 'Moshe got it!' })
  ],
  L2: [
    ord3(['Nachum has rings.', 'Men put dust in the box.', 'The king wins.']),
    ord3(['Dov digs a hole.', 'He puts in a seed.', 'It grows.']),
    ord3(['The rings are for the king.', 'Men fill the box with dust.', 'The king looks in the box.']),
    ord3(['The king looks in the box.', 'Nachum says, “Gam zu l’tovah.”', 'The dust helps the king win.'])
  ],
  L3: [
    T(CH[4], ['dust'], 'The king looks in the box. Then what does he see? Tap it.', 'He looks. Then he sees: it is just <b>dust</b>!'),
    T(CH[5], ['Gam', 'zu', 'l’tovah'], 'He sees the dust. Then what does Nachum say? Tap it.', 'Nachum says: <b>Gam zu l’tovah</b>.'),
    T('At night, bad men take the rings. They fill the box with dust.', ['dust'], 'The men take the rings. Then what do they put in? Tap it.', 'Then they fill the box with <b>dust</b>.'),
    T(CH[6], ['win'], 'What does the dust help the king do? Tap it.', 'It helps the king <b>win</b>!')
  ],
  check: [
    ord3(['The boys run to the tree.', 'Eli jumps up.', 'They run to the pen.'], null, shCK),
    ord3(['A card hangs on a string.', 'Eli grabs the card.', 'The card says, Go to the pen.'], null, shCK),
    ord3(['Zaidy plants a tree.', 'The tree gets big.', 'We sit in its shade.']),
    ord3(['Avi gets a pail.', 'He fills it.', 'He drags it home.']),
    T(CK[2], ['grabs'], 'Eli jumps up. What does he do next? Tap it.', 'He <b>grabs</b> the card.'),
    T(CK[1], ['string'], 'What does the card hang on? Tap it.', 'It hangs on a <b>string</b>.'),
    T(CK[4], ['Then'], 'Which word tells it comes next? Tap it.', '<b>Then</b> the boys run to the pen.'),
    P('What comes first?', CKT, ['Shmuli and Eli run to the tree.', 'Eli grabs the card.', 'The boys run to the pen.'], 0, 'It starts: <b>Shmuli and Eli run to the tree.</b>'),
    P('What comes last?', CKT, ['The boys run to the pen.', 'Eli jumps up.', 'Shmuli and Eli run to the tree.'], 0, 'The end: <b>the boys run to the pen</b>.'),
    P('Eli jumps up. What comes next?', CK[2], ['He grabs the card.', 'He runs to the tree.', 'He naps in the pen.'], 0, 'Next, <b>he grabs the card</b>.'),
    W(RT, CK[3] + ' What spot do the boys run to last?', ['Naftali', 'to the pen'], ['Yehuda', 'to the tree'], 0, 'The card says it, and last <b>they run to the pen</b>.', { c: ['Shimon', 'home to bed'] }),
    ord3(['Nachum has rings.', 'Men take the rings.', 'The dust helps the king.']),
    P('In Gam Zu, which part is last?', '', ['The dust helps the king win.', 'Nachum has rings.', 'The king looks in the box.'], 0, 'The end: <b>the dust helps the king win</b>.')
  ],
  done: { say: 'I can tell it: first, next, last!', pic: PIC, alt: ALT, made: '', home: 'Tell Gam Zu at home: first, next, last.' }
});
