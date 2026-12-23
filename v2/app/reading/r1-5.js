/* v2/app/reading/r1-5.js: Reading Level 1, Lesson 5: The mitzvah in the story (RDG.L01.05, the middah: bikur cholim).
   Seat RD-BUILD (session_019CjfB7TnqrweK5ngBHPyJm). SOURCE: her Stories for You and Me and her decodable readers (canva.md section 4).
   Our own telling (plan: docs/v2-all/pieces/reading-L1-plan.md, Lesson 5, Dovid Is Sick).
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R1-5): today, a warm-up, Watch me then Together for each way
   (what they do; the name of the mitzvah), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the story picture (rd-l1-sick-dovid, order RD-1) stays on every screen; a muffin joins the snack with each first-try right
   answer. He acts on the story: taps who is sick and what they bring in the picture, taps the words that show what they do and
   how Dovid feels, and sorts good deeds by their mitzvah (bikur cholim, tzedakah, not good).
   Rule 11 (Level 1): node docs/v2-all/program/rd-read.js reading/r1-5.
   RD-READ-OK: bikur, cholim, mitzvah, pushka, first (taught in r1-4)
   Break-tested: each sort card has one bin (a deed for a sick person is bikur cholim; giving a coin or cash is tzedakah; grabbing,
   not letting him play is not good); the scene spots (Dovid, the game box, the plate) are far apart; the picture does not say which
   boy is Naftali, so no question asks him to find a boy by name.
   Who's right?: Moshe (we), Shimon (L1), Yehuda (check). Builds on: r1-4 (first, next, last). */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var RT = 'Who\'s right?', SRT = 'Which mitzvah is it? Sort it.', BINS = ['bikur cholim', 'tzedakah', 'not good'];
var CH = [
  'Dovid is sick in bed. He is sad.',
  'Naftali and Eli come to see him.',
  'They bring a game and a snack.',
  'They sit with Dovid and play. Dovid smiles.',
  '“This is bikur cholim,” said Eli. “We come to see a sick pal.”',
  'Dovid is not sad now. He feels good.'
];
var PIC = '/pics/rd-l1-sick-dovid.webp', ALT = 'Dovid sits up in bed while Naftali and Eli visit with a game box and a plate of cookies';
var SP = [{ x: 24, y: 42, w: 17 }, { x: 55, y: 53, w: 15 }, { x: 75, y: 56, w: 12 }];
var tapIn = function (say, ans, why) { return { kind: 'scene', act: true, say: say, spots: SP, ans: ans, n: ['Dovid', 'the game', 'the snack'][ans], why: why, short: say }; };
/* RD-NEWCHECK2 2026-12-23 (Meir's r7-2 review: "a check on a new story"): the check is mostly a NEW short story he has not seen
   (CK, "The Pushka"), on its own library picture math-ops-class-pushka (the rebbe holds the class pushka while boys drop in coins),
   shown on the check screen by scene.later. The story never names its mitzvah: he names it (tzedakah), taps the words that show what
   they do, taps the rebbe in the new picture (one picture task), names the mitzvah in one more new deed (CK2) and sorts new deeds;
   2 review questions on Dovid Is Sick, named by its title. Level 1 words only (rd-read.js; rebbe and pushka are names here). */
var CK = [
  'The rebbe has a pushka.',
  'Avi and Dov drop coins in it. Clink!',
  'Chaim has a coin too. He puts it in.',
  '\u201cThe coins help a man in need,\u201d said the rebbe.',
  'Avi smiles. \u201cI will bring a coin next week!\u201d'
], CKT = CK.join(' '), CK2 = 'Zaidy is sick in bed. Moshe sits with him and brings him soup.';
var PIC2 = '/pics/math-ops-class-pushka.webp', ALT2 = 'In class the rebbe holds a clear pushka while smiling boys drop coins into it';
var SP2 = [{ x: 20, y: 40, w: 16 }];   /* the rebbe (left) */
var tapIn2 = function (say, ans, why) { return { kind: 'scene', act: true, say: say, spots: SP2.concat([{ x: 42, y: 30, w: 12 }, { x: 60, y: 40, w: 13 }]), ans: ans, n: 'the rebbe', why: why, short: say }; };
GRU({
  id: 'rd-r1-5', code: 'RDG.L01.05', game: { game: 'word-tower', skill: 'RDG.L01.05' }, shufPicks: true, short: true,
  grower: { label: 'Snacks for Dovid', slots: 24 },
  scene: { pic: PIC, alt: ALT, later: { at: /^check$/, pic: PIC2, alt: ALT2 }, grows: { pieces: ['/pics/kabc-pic-muffin-cut.webp'], size: 6, n: 24, path: [[4, 93], [50, 93], 0] } },
  skill: 'I can find the mitzvah they do.',
  builds: 'Reading Level 1, Lesson 4: first, next, last',
  hook: { label: 'Dovid Is Sick', title: 'Find the mitzvah.', pic: PIC, alt: ALT,
    lines: ['<b>Dovid is sick in bed. He is sad.</b>', 'What will his pals do?'] },
  hookb: P('Where is Dovid?', CH[0], ['in bed', 'in the big yard', 'in shul'], 0, 'It says: Dovid is sick <b>in bed</b>.', { pay: 'You got it!' }),
  warm: [
    P('What comes first?', 'Nachum has rings. Men take the rings. The dust helps the king.', ['Nachum has rings.', 'The dust helps the king.', 'Men take the rings.'], 0, 'First, <b>Nachum has rings</b>.')
  ],
  teach: [
    { label: 'what they do', title: 'What do they do for Dovid?', text: 'They bring a game and a snack.',
      steps: [['They <b>bring</b> things for Dovid.', [1], 'hA'], ['A <b>game</b> and a <b>snack</b>.', [3, 6], 'hB']],
      end: 'Find what they do. It is in the words.' },
    { label: 'the mitzvah', title: 'The mitzvah has a name.', text: 'This is bikur cholim. We come to see a sick pal.',
      steps: [['The mitzvah: <b>bikur cholim</b>.', [2, 3], 'hA'], ['It is: <b>come to see a sick pal</b>.', [6, 7, 8, 9, 10, 11], 'hD']],
      end: 'Bikur cholim: we come to see a sick pal.' }
  ],
  we: [
    T(CH[2], ['game', 'snack'], 'What do they bring? Tap 2 words.', 'They bring a <b>game</b> and a <b>snack</b>.', { hint: 'Find the 2 things in their hands.' }),
    So(SRT, BINS, [['Dov brings soup to Zaidy in bed.', 0], ['Avi puts a coin in the box.', 1], ['Shmuli grabs a hat and runs.', 2]], 'Soup for Zaidy in bed: <b>bikur cholim</b>. A coin in the box: <b>tzedakah</b>. Grab a hat: <b>not good</b>.', { hint: 'Is he sick? Is it a gift of cash? Is it mean?' }),
    W(RT, CH[4] + ' What is the mitzvah?', ['Moshe', 'bikur cholim'], ['Yehuda', 'tzedakah'], 0, 'Eli said: this is <b>bikur cholim</b>.', { c: ['Dovid', 'Shabbos'], hint: 'Read what Eli said.', pay: 'Moshe got it!' })
  ],
  levels: ['Level 1: what do they do?', 'Level 2: which mitzvah?', 'Level 3: show it'],
  L1: [
    tapIn('Who is sick in bed? Tap him.', 0, '<b>Dovid</b> is sick in bed.'),
    tapIn('They bring a game. Tap the game.', 1, 'The <b>game</b> is in the box.'),
    tapIn('They bring a snack. Tap the snack.', 2, 'The <b>snack</b> is on the plate.'),
    T(CH[3], ['sit', 'play'], 'What do they do with Dovid? Tap 2 words.', 'They <b>sit</b> with Dovid and <b>play</b>.'),
    W(RT, CH[1] + ' What do they come to do?', ['Shimon', 'to see Dovid'], ['Moshe', 'to get a hat'], 0, 'They come <b>to see him</b>: Dovid.', { c: ['Naftali', 'to play in the yard'], pay: 'Shimon got it!' })
  ],
  L2: [
    So(SRT, BINS, [['Eli sits with a sick pal.', 0], ['Chaim hands a man some cash.', 1], ['Moshe will not let Avi play.', 2]], 'A sick pal: <b>bikur cholim</b>. Cash: <b>tzedakah</b>. Will not let him play: <b>not good</b>.'),
    So(SRT, BINS, [['Dov gets a coin for the box.', 1], ['Avi grabs the snack and runs.', 2], ['Naftali brings a game to Dovid in bed.', 0]], 'A coin for the box: <b>tzedakah</b>. Grab the snack: <b>not good</b>. A game for Dovid in bed: <b>bikur cholim</b>.'),
    So(SRT, BINS, [['Shmuli yells at a sick pal.', 2], ['Abba sits with Zaidy, who is sick.', 0], ['Ima hands lunch to a man in need.', 1]], 'Yells at him: <b>not good</b>. Zaidy is sick: <b>bikur cholim</b>. Lunch for a man in need: <b>tzedakah</b>.'),
    So(SRT, BINS, [['Eli puts cash in the pushka.', 1], ['Chaim sits by Dov, who is sick in bed.', 0], ['Dovid hides the ball from Eli.', 2]], 'The pushka: <b>tzedakah</b>. Dov is sick: <b>bikur cholim</b>. Hides the ball: <b>not good</b>.')
  ],
  L3: [
    T(CH[5], ['good'], 'How does Dovid feel at the end? Tap it.', 'He feels <b>good</b>. He is not sad now.'),
    T(CH[0], ['sad'], 'How does Dovid feel at the start? Tap it.', 'At the start, he is <b>sad</b>.'),
    T('We come to see a sick pal.', ['sick', 'pal'], 'Who do they come to see? Tap 2 words.', 'They come to see a <b>sick pal</b>.'),
    T(CH[3], ['smiles'], 'What does Dovid do when they play? Tap it.', 'Dovid <b>smiles</b>.')
  ],
  check: [
    tapIn2('Who holds the pushka? Tap him.', 0, 'It says: <b>the rebbe</b> has a pushka.'),
    T(CK[1], ['coins'], 'What do Avi and Dov drop in the pushka? Tap it.', 'They drop <b>coins</b> in it.'),
    T(CK[3], ['help'], 'What do the coins do for a man in need? Tap it.', 'The coins <b>help</b> a man in need.'),
    T(CK[2], ['puts'], 'Chaim has a coin. What does he do with it? Tap it.', 'He <b>puts</b> it in.'),
    T(CK[4], ['bring'], 'What will Avi do next week? Tap it.', 'He will <b>bring</b> a coin.'),
    So(SRT, BINS, [['Avi grabs a cake and runs.', 2], ['Dov sits by Zaidy, who is sick.', 0], ['Chaim puts a coin in the box.', 1]], 'Grabs a cake: <b>not good</b>. Zaidy is sick: <b>bikur cholim</b>. A coin: <b>tzedakah</b>.'),
    So(SRT, BINS, [['Moshe brings a sick pal a snack.', 0], ['Eli hands cash to a man in need.', 1], ['Shmuli will not let Dov sit.', 2]], 'A sick pal: <b>bikur cholim</b>. Cash: <b>tzedakah</b>. Will not let him sit: <b>not good</b>.'),
    P('Which mitzvah do the boys do?', CKT, ['tzedakah', 'bikur cholim', 'not good'], 0, 'They give coins to help a man in need: <b>tzedakah</b>.'),
    P('Who are the coins for?', CK[3], ['a man in need', 'the rebbe', 'Avi and Dov'], 0, 'It says: the coins help <b>a man in need</b>.'),
    P('Which mitzvah is it?', CK2, ['bikur cholim', 'tzedakah', 'not good'], 0, 'Zaidy is sick, and Moshe sits with him: <b>bikur cholim</b>.'),
    W(RT, CK[4] + ' How does Avi feel?', ['Yehuda', 'glad: he smiles'], ['Moshe', 'sad: he is sick'], 0, 'It says: <b>Avi smiles</b>.', { c: ['Shimon', 'mad at Chaim'] }),
    T(CH[2], ['game', 'snack'], 'In Dovid Is Sick, what do they bring? Tap 2 words.', 'A <b>game</b> and a <b>snack</b>.'),
    P('In Dovid Is Sick, what is bikur cholim?', CH[4], ['come to see a sick pal', 'put a coin in a box', 'play a game in the yard'], 0, 'Eli said it: <b>we come to see a sick pal</b>.')
  ],
  done: { say: 'I can find the mitzvah!', pic: PIC, alt: ALT, made: '', home: 'Who can you do bikur cholim for?' }
});
