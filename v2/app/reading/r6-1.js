/* v2/app/reading/r6-1.js: Reading Level 6, Lesson 1: Before you read: words and a word part (RDG.L06.01). Seat RD2.
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4: Tools for Literacy = vocabulary + a word part,
   then Before You Read, then the frum story). The story "The Friday Before Dawn" is our own (her rule: never the book's text),
   set at the Glen Avenue bakery of the C45 cast pictures. Middah: a gift given quietly (matan b'seser).
   Engine: ../grammar/gr-unit.js as it is (RD's choice for reading; RULES: one engine).
   Rules taught: before you read, look at the title and learn the key words; the words around a new word help; the word part
   pre- means before; pre is a word part only when the rest is a word AND "before" fits (pretty, pretzel, press: just letters;
   present, pretend: the rest is a word, but before does not fit; the oops item).
   Two-right test: every meaning pick has one choice the sentence around it shows; decoys are what the text rules out (weigh,
   heat) or the opposite; "Which word fits?" blanks offer need, knead and kneel, each pinned by the sentence; the pre sorts and
   taps were checked word by word against all three bins (reheat/repaint/refill/retell: again; precut/predawn/prepaid/preheat:
   before; pretty/press/pretzel: just letters). Every word list ask names the meaning, never only the letters.
   Who's right?: Yehuda (we), Binyamin (L2), Avrumi (check); oops Chaim. Builds on: Level 5, Lesson 7 (the message). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WF = 'Which word fits?', PB = 'Which word has pre that means before?';
var BINS = ['pre: before', 're: again', 'pre is just letters'];
var CH = [
  'Every Friday, Tzvi Hirsch woke at four in the morning. It was predawn, and the street was still dark. He walked with Abba to the bakery on Glen Avenue.',
  'Abba turned on the big oven to preheat it. Tzvi Hirsch weighed the flour. Then he began to knead the dough, pushing and folding it until it was smooth.',
  'Abba always made one extra batch of challos. Tzvi Hirsch had never asked why. Today he did. “Those are not for the shelf,” Abba said quietly.',
  'At six, before the shop opened, they wrapped the extra challos. They drove to five homes. At each door, Abba left a bag and walked away without knocking.',
  '“Why don\'t we knock?” asked Tzvi Hirsch. Abba smiled. “A gift is best when it is anonymous. Then no one has to feel shy. Hashem knows who gave it.”',
  'Back at the bakery, the first customers came in. Mr. Rosen had prepaid for his order on Thursday, so his challos were ready in a box.',
  'On Shabbos, a neighbor told everyone in shul, “Someone left us fresh challos! We never found out who.” Tzvi Hirsch did not say a word. He just felt warm inside.'
];
RDU({
  pages: CH, pics: ['/pics/core-c45-p-bakery.webp','/pics/core-c45-p-bakery.webp','/pics/bakery-bread-shelves.webp','/pics/bakery-bread-shelves.webp','/pics/bowl-of-flour.webp','/pics/bowl-of-flour.webp','/pics/braided-challah-sesame.webp'],
  id: 'rd-r6-1', code: 'RDG.L06.01', game: { game: 'word-tower', skill: 'RDG.L06.01' }, shufPicks: true, per: 5,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can get ready to read: learn the key words and a word part first.',
  builds: 'Level 5, Lesson 7: the message, and how the story shows it',
  photos: [['/pics/bakery-bread-shelves.webp', 'Wooden bakery shelves full of fresh loaves and rolls'], ['/pics/bowl-of-flour.webp', 'A metal bowl full of flour'], ['/pics/braided-challah-sesame.webp', 'A braided challah with sesame seeds']],
  hook: { label: 'The Friday Before Dawn', title: 'Get ready to read',
    pic: '/pics/core-c45-p-bakery.webp', alt: 'Friday morning in a kosher bakery',
    lines: ['<b>The Friday Before Dawn</b>', 'A story about a quiet gift.', 'Today: learn the key words first.'] },
  hookb: P('What is dawn?', 'At dawn, the sun comes up and the sky turns pink.', ['when the sun comes up', 'when the sun goes down', 'the middle of the night'], 0, 'The sun comes up: that is <b>dawn</b>.', { pay: 'Dawn!' }),
  warm: [
    P('What is the message?', 'Eli\'s friend dropped his books. Eli stopped and helped him. He was late, but he was glad.', ['Stop to help a friend.', 'Books can be heavy to carry.', 'Always walk fast.'], 0, 'Eli was late but glad he helped: <b>stop to help a friend</b>.'),
    P('What does re mean in reread?', '<b>reread</b>', ['again', 'before', 'not'], 0, 'To reread is to read it <b>again</b>.')
  ],
  teach: [
    { label: 'key words first', title: 'Learn the key words', text: 'Abba turned on the big oven to preheat it.',
      steps: [['A key word: <b>preheat</b>. Learn it before you read.', [7], 'hA'], ['The words around it help: <b>big oven</b>.', [4, 5], 'hD']],
      end: 'Before you read, find the key words. The words around them help.' },
    { label: 'pre means before', title: 'The word part pre', text: 'Mr. Rosen prepaid for his challos on Thursday.',
      steps: [['<b>pre</b> + <b>paid</b>: paid before.', [3], 'hA'], ['He paid on <b>Thursday</b>, before he got them on Friday.', [7, 8], 'hD']],
      end: 'The word part pre means before.' },
    { label: 'just letters', title: 'Not every pre', text: 'Tzvi Hirsch made a pretzel and a pretty braid.',
      steps: [['<b>pretzel</b>: take off pre. Tzel is not a word.', [4], 'hA'], ['<b>pretty</b>: take off pre. Tty is not a word.', [7], 'hB']],
      end: 'Pre is a word part only when the rest is a word and before fits.' }
  ],
  we: [
    P('What does preheat mean?', CH[1], ['to heat it before you bake', 'to heat it again after you bake', 'to keep it cold all day'], 0, 'Pre means before: <b>heat it before you bake</b>.', { hint: 'Pre means before.' }),
    T(CH[0], ['four', 'predawn', 'dark'], 'Tap three clues that the sun was down.', '<b>Four</b> in the morning, <b>predawn</b>, <b>dark</b>: the sun was not up.', { hint: 'Look in the first two sentences.' }),
    P('What does knead mean?', CH[1], ['to push and fold dough', 'to weigh the flour on a scale', 'to turn on the oven'], 0, 'The words around it say: <b>pushing and folding it</b>.', { hint: 'Read the words right after knead.' }),
    W(RT, 'Look at <b>pretzel</b>. Is pre a word part here?', ['Yehuda', 'No. Tzel is not a word, so pre is just letters.'], ['Avrumi', 'Yes. It starts with p, r, e.'], 0, 'Yehuda takes off pre: <b>tzel</b> is not a word.', { c: ['Binyamin', 'Yes. A pretzel is baked before bread.'], hint: 'Take off pre. Is the rest a word?', pay: 'Yehuda checked the rest!' })
  ],
  levels: ['Level 1: clues to a new word', 'Level 2: The Friday Before Dawn', 'Level 3: the word part pre'],
  L1: [
    P('What does anonymous mean?', 'The gift was anonymous. No one knew who gave it.', ['no one knows who did it', 'everyone knows who did it', 'it cost a lot of money'], 0, 'The next sentence says: <b>No one knew who gave it.</b>'),
    P('What does predawn mean?', 'We left at predawn. The sky was black, and the sun was not up yet.', ['before the sun comes up', 'just after the sun sets', 'in the middle of the day'], 0, 'The sun was not up yet: <b>before the sun comes up</b>.'),
    P('What does knead mean?', 'Knead the dough. Push it, fold it, and push it again.', ['to press and fold dough', 'to bake dough in an oven', 'to cut dough into rolls'], 0, 'Push it, fold it: <b>press and fold dough</b>.'),
    P('What does generous mean?', 'Reb Shimon is generous. He gives his time and money to anyone who asks.', ['glad to give', 'slow to share', 'very tall'], 0, 'He gives to anyone who asks: <b>glad to give</b>.'),
    P('What does batch mean?', 'Abba baked a batch of twelve rolls at one time.', ['a group made at one time', 'one roll baked all by itself', 'a kind of oven'], 0, 'Twelve rolls at one time: <b>a group made at one time</b>.'),
    P('What helps you learn a new word?', '', ['the words around it', 'the page number at the bottom', 'the longest word on the page'], 0, '<b>The words around it</b> give clues.'),
    P('Before you read, what should you do?', '', ['Look at the title and learn the key words.', 'Skip every hard word you see.', 'Count the pages to see how long it is.'], 0, 'Get ready: <b>look at the title and learn the key words</b>.')
  ],
  L2: [
    P('Why did Tzvi Hirsch get up so early?', CH[0], ['to go with Abba to the bakery', 'to learn in shul before davening', 'to catch the school bus'], 0, 'It says: <b>He walked with Abba to the bakery.</b>'),
    P('What did Abba do to preheat the oven?', CH[1], ['He turned it on before baking.', 'He turned it off after baking.', 'He opened its door to let it cool down.'], 0, 'Pre means before: he <b>turned it on before baking</b>.'),
    P('Who were the extra challos for?', CH[2] + ' ' + CH[3], ['five homes they drove to', 'the shelf at the front of the shop', 'Abba and Tzvi Hirsch'], 0, '<b>Not for the shelf.</b> They drove them to <b>five homes</b>.'),
    W(RT, CH[4] + ' What does anonymous mean here?', ['Binyamin', 'No one knows who gave it. Abba did not even knock.'], ['Chaim', 'Very big. The challos were big.'], 0, 'Binyamin uses the words around it: <b>no one has to feel shy</b>, and Abba did not knock.', { c: ['Naftali', 'Very early. It was four in the morning.'], pay: 'Binyamin used the clues!' }),
    P('Why was Mr. Rosen\'s order ready?', CH[5], ['He had prepaid for them on Thursday.', 'He came in at four in the morning.', 'Tzvi Hirsch forgot to put them on the shelf.'], 0, 'He <b>prepaid</b>: he paid before, on Thursday.'),
    T(CH[6], ['never', 'found', 'out', 'who'], 'Tap 4 words in a row: nobody knew.', '<b>We never found out who</b>: no one knew.', { hint: 'What does the neighbor say?' }),
    P('How did Tzvi Hirsch feel at the end?', CH[6], ['warm inside and glad', 'sad that no one thanked him', 'angry at the neighbor'], 0, 'It says: <b>He just felt warm inside.</b>')
  ],
  L3: [
    So('Sort them.', BINS, [['preheat', 0], ['prepaid', 0], ['reheat', 1], ['repaint', 1], ['pretty', 2], ['press', 2]], 'Before: <b>preheat, prepaid</b>. Again: <b>reheat, repaint</b>. Just letters: <b>pretty, press</b>.'),
    P('What does preview mean?', 'Before you read, preview the book: look at its title and pictures.', ['to look at it before', 'to look at it again', 'to look away from it quickly'], 0, 'Pre means before: <b>look at it before</b>.'),
    P(PB, '', ['precut', 'pretzel', 'pretty'], 0, 'Cut before: <b>precut</b>. Tzel and tty are not words.'),
    P(WF, '<b>The oven was cold. Abba ___ it before the first batch.</b>', ['preheated', 'pretended', 'pressed'], 0, 'Heated before: <b>preheated</b>.'),
    P('What does predawn mean?', '<b>predawn</b>', ['before dawn', 'after dawn', 'dawn again'], 0, 'Pre means before: <b>before dawn</b>.'),
    T('Abba preheats the oven and precuts the dough by the pretty pretzels.', ['preheats', 'precuts'], 'Tap every word where pre means before.', 'Heats before, cuts before: <b>preheats, precuts</b>. Pretty and pretzels are just letters.')
  ],
  big: { label: 'My before-you-read card', pic: '/pics/core-c45-p-bakery.webp', alt: 'Friday morning in a kosher bakery',
    lines: ['<b>Make a card to get ready for the story.</b>', 'Predict, learn the key words, then the word part.'],
    steps: [
      P('The title is The Friday Before Dawn. What will it be about?', '', ['something done early on a Friday', 'a long trip by boat in the middle of the night', 'a game played after school'], 0, 'Before dawn on a Friday: <b>something done early</b>.', { to: 'Predict: something done early on Friday.' }),
      P('Which key word means before sunrise?', '', ['predawn', 'preheat', 'prepaid'], 0, 'Pre + dawn: <b>predawn</b>.', { to: 'Key word: predawn, before dawn.' }),
      P('Which key word means press and fold dough?', '', ['knead', 'need', 'batch'], 0, 'With a silent k: <b>knead</b>.', { to: 'Key word: knead, press and fold dough.' }),
      P('Which key word means given by someone unknown?', '', ['anonymous', 'generous', 'prepaid'], 0, '<b>anonymous</b>.', { to: 'Key word: anonymous, no one knows who.' }),
      P('What does the word part pre mean?', '', ['before', 'again', 'not'], 0, 'Pre means <b>before</b>.', { to: 'Word part: pre means before.' }),
      So('Sort them.', BINS, [['predawn', 0], ['precut', 0], ['retell', 1], ['refill', 1], ['pretzel', 2], ['press', 2]], 'Before: <b>predawn, precut</b>. Again: <b>retell, refill</b>. Just letters: <b>pretzel, press</b>.')
    ] },
  oops: { who: 'Chaim', say: 'Chaim has an answer. What went wrong?', wrote: 'Chaim says: <b>Present means sent before.</b>',
    opts: ['Before does not fit. A present is a gift.', 'Present needs a capital letter at the start.', 'Sent is not a real word.'], right: 0,
    why: 'Sent is a word, but <b>before</b> does not fit. A present is a gift, so pre is just letters.', pay: 'Check that before fits!',
    fix: B('Pre in present is just letters.', 'Fix it. Build it.', 'Before does not fit, so <b>pre is just letters</b>.', ['before'], { show: fixit('Present means sent before.') }) },
  mixed: [
    P('What is the message?', CH[4], ['Give quietly, so no one feels shy.', 'Bake your bread very early on a Friday morning.', 'Always knock on a door.'], 0, 'Abba says a gift is best when it is anonymous: <b>give quietly</b>.'),
    P('What does precut mean?', 'The rolls are precut, so you can fill them right away.', ['cut before', 'cut again', 'not cut'], 0, 'Pre means before: <b>cut before</b>.'),
    P(WF, '<b>___ the dough until it is smooth.</b>', ['Knead', 'Need', 'Kneel'], 0, 'Push and fold the dough: <b>knead</b>, with a silent k.'),
    P('What does un mean in unkind?', '<b>unkind</b>', ['not', 'again', 'before'], 0, 'Unkind is <b>not</b> kind.')
  ],
  check: [
    P('When did Tzvi Hirsch wake up?', CH[0], ['at four in the morning', 'at six, when the shop opened', 'at noon'], 0, 'It says: <b>at four in the morning</b>.'),
    P('What does predawn mean?', CH[0], ['before the sun is up', 'just after the sun sets', 'in the middle of the day'], 0, 'Pre means before: <b>before dawn</b>, when the sun is not up.'),
    P('What does knead mean?', CH[1], ['to push and fold dough', 'to weigh the flour on a scale', 'to heat the oven'], 0, 'It says: <b>pushing and folding it</b>.'),
    W(RT, 'Look at <b>preheat</b>. Is pre a word part here?', ['Avrumi', 'Yes. Heat is a word, and heat before fits.'], ['Yehuda', 'No. Pre is never a word part.'], 0, 'Avrumi checks both: <b>heat</b> is a word, and <b>heat before</b> fits.', { c: ['Chaim', 'Yes. Every word that starts with pre has it.'] }),
    P(PB, '', ['prepaid', 'pretty', 'press'], 0, 'Paid before: <b>prepaid</b>.'),
    T('The pretty rolls are precut, and the oven is preheated.', ['precut', 'preheated'], 'Tap every word where pre means before.', 'Cut before, heated before: <b>precut, preheated</b>.'),
    P('Why did Abba not knock?', CH[4], ['He wanted the gift to be anonymous.', 'He had to hurry back to open the shop.', 'The family was away.'], 0, 'Abba says: <b>A gift is best when it is anonymous.</b>'),
    P('What does prepaid mean?', CH[5], ['paid before', 'paid again', 'not paid'], 0, 'He paid on Thursday: <b>paid before</b>.'),
    P(WF, '<b>Do you ___ help with the bags?</b>', ['need', 'knead', 'kneel'], 0, 'Do you want help? <b>need</b>.'),
    P('Before a new story, what helps most?', '', ['Learn its key words first.', 'Read only the last line of the story.', 'Skip every long word.'], 0, '<b>Learn its key words first.</b>'),
    P('What does anonymous mean?', CH[4], ['no one knows who did it', 'everyone in shul saw who did it', 'it was very late'], 0, 'No one has to feel shy: <b>no one knows who gave it</b>.'),
    P('Which part of preview means before?', '<b>preview</b>', ['pre', 'view', 'iew'], 0, '<b>pre</b> means before. View is the rest of the word.')
  ],
  done: { say: 'I can get ready to read!', pic: '/pics/challah-on-shabbos-tray.webp', alt: 'A big braided challah on a silver challah tray, on a dining table',
    made: 'My before-you-read card', home: 'Before you read a book at home, find 3 key words. Learn them first.' }
});
