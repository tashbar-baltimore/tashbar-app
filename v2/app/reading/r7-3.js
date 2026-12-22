/* v2/app/reading/r7-3.js: Reading Level 7, Lesson 3: Read a play: who speaks and what it shows (RDG.L07.03). Seat RD-BUILD-78.
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4). The play "The New Shelf" is our own and goes on
   from r7-2 "The Last Box" (the next day, the new shul; same boys). Middah: kavod for seforim, and teaching a younger boy.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r7-1 and r7-2.
   Rules taught: in a play the NAME before the line tells who speaks; the words in (brackets) are stage directions: what he
   does, never said aloud; what he says and does shows what he is like. The oops: reading a stage direction out as words.
   The tap kind cannot hold "NAME:" or "(...)" (gr-unit split keeps only plain words), so every tap item shows the play line
   head (name and stage direction) above it with `show`, and taps only the spoken words, or a stage direction written as
   plain words; picks show the whole line in play form.
   Two-right test: each "who says it" item is pinned to one line of the play; the "said or done" sorts were checked piece by
   piece against both bins. Who's right?: Yehuda (we), Avrumi (L2), Tzvi Hirsch (check); oops Chaim.
   Builds on: Level 7, Lesson 2 (how a character changes). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', SD = 'Said aloud, or what he does?';
var BINS = ['said aloud', 'what he does'];
/* the play: [name, stage direction, words he says] */
var PL = [
  ['REB SHIMON', 'pointing at the empty shelf', 'The new aron is ready. Who will carry the old Chumash?'],
  ['TZVI HIRSCH', 'grinning', 'Binyamin, of course. He has not let go of it all day.'],
  ['BINYAMIN', 'holding the Chumash close', 'I will be careful. It was my great-zeidy\'s.'],
  ['AVI', 'tugging at his sleeve', 'Can I help too? I will not toss it this time.'],
  ['BINYAMIN', 'kneeling down', 'Put your hand under mine. We will carry it together.'],
  ['REB SHIMON', 'smiling quietly', 'Now two boys know how to treat a sefer.']
];
var L = function (i) { var p = PL[i]; return '<b>' + p[0] + ':</b> <i>(' + p[1] + ')</i> ' + p[2]; };
var H = function (i) { var p = PL[i]; return '<p class="spsent"><b>' + p[0] + ':</b> <i>(' + p[1] + ')</i></p>'; };
GRU({
  id: 'rd-r7-3', code: 'RDG.L07.03', game: { game: 'word-tower', skill: 'RDG.L07.03' }, shufPicks: true, per: 5,
  grower: { label: 'Play page', slots: 40 },
  skill: 'I can read a play: who speaks, what he does, and what it shows.',
  builds: 'Level 7, Lesson 2: how a character changes',
  photos: [['/pics/core-gm-world-chumash.webp', 'A closed sefer with a blue velvet cover and gold edges'], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'The New Shelf', title: 'Read a play',
    pic: '/pics/core-gm-world-chumash.webp', alt: 'A closed sefer with a blue velvet cover and gold edges',
    lines: ['<b>The New Shelf</b>, a play', 'The old Chumash goes on the new shelf.', 'Today: how to read a play.'] },
  hookb: P('Who says these words?', L(2), ['Binyamin', 'Reb Shimon', 'Avi'], 0, 'The name before the words: <b>BINYAMIN</b>.', { pay: 'You found who speaks!' }),
  warm: [
    P('How did Binyamin change?', '', ['careless, then careful', 'careful, then careless', 'happy, then angry'], 0, 'He dropped boxes, then set them down gently: <b>careless, then careful</b>.'),
    T('After he saw the old name, he set the boxes down gently.', ['saw', 'old', 'name'], 'What changed him? Tap 3 words.', 'He <b>saw the old name</b> in the Chumash.')
  ],
  teach: [
    { label: 'who speaks', title: 'Who speaks?', text: 'BINYAMIN: I will be careful.', marks: true,
      steps: [['The name comes first: <b>BINYAMIN</b>.', [0], 'hD'], ['Then his words. You read them aloud.', [2, 3, 4, 5], 'hA']],
      end: 'The name tells who speaks.' },
    { label: 'what he does', title: 'What does he do?', text: 'AVI: (tugging at his sleeve) Can I help too?', marks: true,
      steps: [['Words in brackets: <b>tugging at his sleeve</b>.', [2, 3, 4, 5, 6, 7], 'hB'], ['He does it. He does not say it.', [], 'hB'], ['His words come after.', [8, 9, 10, 11], 'hA']],
      end: 'Words in brackets tell what he does.' },
    { label: 'what it shows', title: 'What does it show?', text: 'BINYAMIN: (kneeling down) We will carry it together.', marks: true,
      steps: [['He kneels down to little Avi.', [2, 3, 4, 5], 'hB'], ['He says <b>together</b>. He is kind and patient.', [10], 'hA']],
      end: 'What he says and does shows what he is like.' }
  ],
  we: [
    P('Who speaks first in the play?', L(0), ['Reb Shimon', 'Binyamin', 'Tzvi Hirsch'], 0, 'The first name: <b>REB SHIMON</b>.', { hint: 'Look at the name before the words.' }),
    T(PL[1][2], ['let', 'go'], 'What has he not done? Tap 2 words.', 'He has not <b>let go</b> of it all day.', { show: H(1), hint: 'Read what Tzvi Hirsch says.' }),
    So(SD, BINS, [['I will be careful.', 0], ['holding the Chumash close', 1], ['Can I help too?', 0], ['tugging at his sleeve', 1]], 'Said aloud: <b>the words</b>. What he does: <b>the words in brackets</b>.', { hint: 'Words in brackets are not said.' }),
    W(RT, L(3) + ' What does Avi do?', ['Yehuda', 'He pulls on Binyamin\'s sleeve.'], ['Naftali', 'He says the words tugging at his sleeve.'], 0, 'Yehuda knows: words in brackets are <b>done, not said</b>.', { c: ['Chaim', 'He tosses the Chumash on a pile.'], hint: 'Brackets tell what he does.', pay: 'Yehuda read the brackets!' })
  ],
  levels: ['Level 1: names and brackets', 'Level 2: The New Shelf', 'Level 3: what it shows'],
  L1: [
    P('Who speaks?', '<b>SHLOIMY:</b> <i>(running in)</i> The bus is here!', ['Shloimy', 'the bus driver', 'no one'], 0, 'The name before the words: <b>SHLOIMY</b>.'),
    T('He runs in, out of breath.', ['runs', 'in'], 'What does he do? Tap 2 words.', 'He <b>runs in</b>.', { show: '<p class="spsent"><b>SHLOIMY:</b> <i>(running in, out of breath)</i></p>' }),
    P('What does Dovi say aloud?', '<b>DOVI:</b> <i>(looking under the bed)</i> Where is my other shoe?', ['Where is my other shoe?', 'looking under the bed', 'DOVI'], 0, 'He says only the words <b>after the brackets</b>.'),
    So(SD, BINS, [['Good morning, Zeidy!', 0], ['waving from the door', 1], ['May I have a turn?', 0], ['sitting down slowly', 1]], 'Said aloud: <b>good morning, may I</b>. Done: <b>waving, sitting</b>.'),
    P('What do words in brackets tell you?', '', ['what he does', 'what he says', 'the title'], 0, 'Brackets tell <b>what he does</b>.'),
    T('I am sorry I took your seat.', ['sorry'], 'How does he feel? Tap the word.', 'He says he is <b>sorry</b>.', { show: '<p class="spsent"><b>MOSHE:</b> <i>(looking down)</i></p>' }),
    P('Which line is from a play?', '', ['<b>ELI:</b> <i>(laughing)</i> You won!', 'Eli laughed and told him he won.', 'Eli won the game.'], 0, 'A play line: <b>a name, brackets, then words</b>.')
  ],
  L2: [
    P('Who says this?', L(1), ['Tzvi Hirsch', 'Binyamin', 'Reb Shimon'], 0, 'The name before the words: <b>TZVI HIRSCH</b>.'),
    T(PL[0][2], ['aron', 'is', 'ready'], 'What is ready? Tap 3 words.', 'The new <b>aron is ready</b>.', { show: H(0) }),
    T('He holds the Chumash close.', ['holds', 'close'], 'What does he do? Tap 2 words.', 'He <b>holds</b> it <b>close</b>. It matters to him.', { show: '<p class="spsent"><b>BINYAMIN:</b> <i>(holding the Chumash close)</i></p>' }),
    W(RT, L(3) + ' Why does Avi say this time?', ['Avrumi', 'He tossed a Siddur before.'], ['Chaim', 'He never helped before.'], 0, 'Avrumi remembers: Avi <b>tossed a Siddur</b> yesterday.', { c: ['Yehuda', 'He wants to go home.'], pay: 'Avrumi remembered!' }),
    T(PL[4][2], ['under', 'mine'], 'Where does Avi put his hand? Tap 2 words.', 'He puts it <b>under mine</b>, under Binyamin\'s hand.', { show: H(4) }),
    So(SD, BINS, [['Binyamin, of course.', 0], ['grinning', 1], ['kneeling down', 1], ['We will carry it together.', 0]], 'Said aloud: <b>of course, together</b>. Done: <b>grinning, kneeling</b>.'),
    P('Who smiles at the end?', L(5), ['Reb Shimon', 'Avi', 'Tzvi Hirsch'], 0, '<b>REB SHIMON</b> is <i>(smiling quietly)</i>.')
  ],
  L3: [
    P('What does it show about Binyamin?', L(4), ['He is patient with a small boy.', 'He wants to carry it alone.', 'He is angry at Avi.'], 0, 'He kneels and says together: <b>patient</b>.'),
    P('What does it show about Avi?', L(3), ['He wants to do better now.', 'He does not like the shul.', 'He wants to go play ball.'], 0, 'I will not toss it <b>this time</b>: he wants to do better.'),
    T(PL[5][2], ['two', 'boys'], 'Who knows now? Tap 2 words.', '<b>Two boys</b>: Binyamin and Avi.', { show: H(5) }),
    So(SD, BINS, [['smiling quietly', 1], ['Who will carry it?', 0], ['pointing at the shelf', 1], ['I will be careful.', 0]], 'Said aloud: <b>who will, I will</b>. Done: <b>smiling, pointing</b>.'),
    P('How does Tzvi Hirsch feel?', L(1), ['happy for his friend', 'jealous of his friend', 'tired and cross'], 0, 'He is <i>(grinning)</i>: <b>happy for his friend</b>.'),
    T('Thank you for teaching me.', ['teaching'], 'What did Binyamin do? Tap the word.', 'Binyamin was <b>teaching</b> him.', { show: '<p class="spsent"><b>AVI:</b> <i>(looking up at Binyamin)</i></p>' }),
    P('Who is NOT in the play?', '', ['Naftali', 'Avi', 'Reb Shimon'], 0, 'The names in the play: Reb Shimon, Tzvi Hirsch, Binyamin, Avi. <b>Not Naftali</b>.')
  ],
  big: { label: 'My play page', pic: '/pics/core-gm-world-chumash.webp', alt: 'A closed sefer with a blue velvet cover and gold edges',
    lines: ['<b>Read the play like an actor.</b>', 'Who speaks, what he does, what it shows.'],
    steps: [
      P('Who speaks first?', L(0), ['Reb Shimon', 'Avi', 'Binyamin'], 0, '<b>REB SHIMON</b> speaks first.', { to: 'Reb Shimon asks who will carry it.' }),
      T('He points at the empty shelf.', ['points'], 'What does he do? Tap the word.', 'He <b>points</b> at the shelf.', { show: H(0), to: 'He points at the shelf.' }),
      T(PL[2][2], ['careful'], 'What will he be? Tap the word.', 'He will be <b>careful</b>. It was his great-zeidy\'s.', { show: H(2), to: 'Binyamin: I will be careful.' }),
      So(SD, BINS, [['tugging at his sleeve', 1], ['Can I help too?', 0], ['kneeling down', 1], ['Put your hand under mine.', 0]], 'Said: <b>can I, put your hand</b>. Done: <b>tugging, kneeling</b>.', { to: 'Avi asks. Binyamin kneels.' }),
      P('What does it show about Binyamin?', L(4), ['kind and patient', 'proud and bossy', 'bored and tired'], 0, 'He kneels and carries it with Avi: <b>kind and patient</b>.', { to: 'Binyamin is kind and patient.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim read the play aloud. What went wrong?', wrote: 'Chaim reads: <b>Pointing at the empty shelf. The new aron is ready.</b>',
    opts: ['He read the brackets aloud. They are not said.', 'He left out the word ready at the end.', 'Reb Shimon is not in this play.'], right: 0,
    why: 'Words in brackets tell <b>what he does</b>. Reb Shimon points. He does not say it.', pay: 'Brackets are done, not said!',
    fix: B('Reb Shimon points at the shelf.', 'Fix it. Build what he does.', 'He <b>points</b>. He does not say pointing.', ['says'], { show: fixit('Pointing at the empty shelf.') }) },
  mixed: [
    P('What changed Binyamin in The Last Box?', '', ['his great-zeidy\'s old Chumash', 'a game of ball', 'a new van'], 0, 'He saw <b>his great-zeidy\'s name</b> in it.'),
    P('What does port mean in porter?', '<b>porter</b>', ['carry', 'before', 'again'], 0, 'A porter <b>carries</b> things.'),
    P('Which word fits Avi now?', L(3), ['eager', 'careless', 'bored'], 0, 'Can I help too? He is <b>eager</b>.'),
    P('Who says the last line?', L(5), ['Reb Shimon', 'Binyamin', 'Avi'], 0, 'The name before the words: <b>REB SHIMON</b>.')
  ],
  check: [
    P('Who says this?', L(2), ['Binyamin', 'Tzvi Hirsch', 'Avi'], 0, 'The name before the words: <b>BINYAMIN</b>.'),
    T('He grins at his friend.', ['grins'], 'What does he do? Tap the word.', 'He <b>grins</b>. He is happy for Binyamin.', { show: H(1) }),
    So(SD, BINS, [['holding the Chumash close', 1], ['It was my great-zeidy\'s.', 0], ['smiling quietly', 1], ['Now two boys know.', 0]], 'Said: <b>it was, now two boys</b>. Done: <b>holding, smiling</b>.'),
    W(RT, L(4) + ' Why does Binyamin kneel?', ['Tzvi Hirsch', 'To be close to little Avi.'], ['Avrumi', 'He dropped the Chumash.'], 0, 'Tzvi Hirsch sees it: he kneels <b>to be at Avi\'s height</b>.', { c: ['Naftali', 'He is tired of carrying.'] }),
    T(PL[3][2], ['toss'], 'What will Avi not do? Tap the word.', 'He will not <b>toss</b> it.', { show: H(3) }),
    P('What does Avi say aloud?', L(3), ['Can I help too?', 'tugging at his sleeve', 'AVI'], 0, 'He says only the words <b>after the brackets</b>.'),
    T(PL[4][2], ['together'], 'How will they carry it? Tap the word.', 'They carry it <b>together</b>.', { show: H(4) }),
    P('What does it show about Binyamin?', L(4), ['He is kind and patient.', 'He is in a hurry.', 'He does not want Avi.'], 0, 'He kneels and shares: <b>kind and patient</b>.'),
    P('What do words in brackets tell you?', '', ['what he does', 'what he says aloud', 'who is the author'], 0, 'Brackets tell <b>what he does</b>. They are not said.'),
    P('How do you know who speaks?', '', ['The name comes before his words.', 'The words in brackets tell you.', 'The longest line is always his.'], 0, '<b>The name before the words</b> tells who speaks.'),
    P('What does Reb Shimon\'s last line show?', L(5), ['He is glad Avi learned.', 'He is cross with the boys.', 'He wants to go home now.'], 0, 'Two boys know now: <b>he is glad</b>.'),
    P('Who carries the old Chumash?', L(4), ['Binyamin and Avi', 'Reb Shimon alone', 'Tzvi Hirsch alone'], 0, 'We will carry it together: <b>Binyamin and Avi</b>.')
  ],
  done: { say: 'I can read a play!', pic: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf',
    made: 'My play page', home: 'Read a short play at home with someone. Do not read the brackets aloud. Act them!' }
});
