/* v2/app/reading/r7-2.js: Reading Level 7, Lesson 2: How a character changes (RDG.L07.02). Seat RD-BUILD-78.
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4: the frum story, then After You Read). The story "The Last
   Box" is our own and goes on from r7-1 "The Shul Moves" (same day, same boys). Middah: kavod for seforim, passed down.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r6-1 and r7-1.
   Rules taught: what he does and says at the start shows what he is like; find what happens that changes him (the turning
   point); then compare what he does at the end. A character change is inside him (how he acts and thinks), not a change
   around him (the oops: "the boxes got lighter"). Trait words: careless, impatient, careful, gentle.
   Two-right test: every "start or end" item is pinned to one paragraph; decoys are things the story shows at the other
   end of the story, or that never happen; the sorts were checked line by line against all three bins.
   Story paragraphs he taps have no dialogue quotes (an opening quote is left alone at a line end, r7-1 note).
   Who's right?: Tzvi Hirsch (we), Yehuda (L2), Avrumi (check); oops Chaim. Builds on: Level 7, Lesson 1 (port means carry). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', SE = 'Start or end?';
var BINS = ['at the start', 'what changed him', 'at the end'];
var CH = [
  'Binyamin did not want to help move the shul. He wanted to play ball. He dragged his feet up the steps and sighed loudly.',
  'He grabbed a box of seforim and dropped it on the van floor with a thud. He muttered that faster was better.',
  'Then Reb Shimon opened an old, worn Chumash. Inside was a name in faded ink. It was the name of Binyamin\'s great-zeidy.',
  'Binyamin held the Chumash for a long time. His great-zeidy had carried it across the sea as a boy. Binyamin\'s hands were very still.',
  'After that, Binyamin lifted each box slowly. He set every one down gently, and he checked that no sefer was upside down.',
  'A small boy named Avi tossed a Siddur onto a pile. Binyamin knelt beside him. He showed Avi how to kiss it and put it on top.',
  'At the end of the day, Binyamin was the last one to leave. He wanted to put the old Chumash on the new shelf himself.'
];
GRU({
  id: 'rd-r7-2', code: 'RDG.L07.02', game: { game: 'word-tower', skill: 'RDG.L07.02' }, shufPicks: true, per: 5,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell how a character changes and what changed him.',
  builds: 'Level 7, Lesson 1: a word part that unlocks new words',
  photos: [['/pics/core-gm-world-chumash.webp', 'A closed sefer with a blue velvet cover and gold edges'], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'The Last Box', title: 'How a character changes',
    pic: '/pics/core-gm-world-chumash.webp', alt: 'A closed sefer with a blue velvet cover and gold edges',
    lines: ['<b>The Last Box</b>', 'Binyamin did not want to help.', 'Today: how a person in a story changes.'] },
  hookb: P('Who does not want to help?', '', ['He drags his feet and sighs.', 'He runs to the door to help.', 'He asks what job he can do.'], 0, 'Dragging feet and sighing show <b>he does not want to</b>.', { pay: 'You read the clues!' }),
  warm: [
    P('What does port mean in transport?', '<b>transport</b>', ['carry', 'before', 'again'], 0, 'Transport: <b>carry</b> across.'),
    T('The porter will transport the boxes after the sport.', ['porter', 'transport'], 'Tap every word where port means carry.', 'A person who carries, carry across: <b>porter, transport</b>. A sport is a game.')
  ],
  teach: [
    { label: 'at the start', title: 'What is he like at the start?', text: 'He dragged his feet and sighed loudly.',
      steps: [['What he does: <b>dragged his feet</b>.', [1, 2, 3], 'hA'], ['What he does: <b>sighed loudly</b>. He does not want to help.', [5, 6], 'hA']],
      end: 'What he does and says shows what he is like.' },
    { label: 'what changed him', title: 'Find what changed him', text: 'Inside the old Chumash was his great-zeidy\'s name.',
      steps: [['Something happens: <b>the old Chumash</b>.', [2, 3], 'hD'], ['It has <b>his great-zeidy\'s name</b>. Now it matters to him.', [5, 6], 'hD']],
      end: 'A change has a cause. Find what happened.' },
    { label: 'at the end', title: 'What is he like at the end?', text: 'He set every box down gently.',
      steps: [['At the start: dropped it with a thud.', [], 'hB'], ['At the end: set it down <b>gently</b>. He changed.', [5], 'hA']],
      end: 'Compare the start and the end. What is different?' }
  ],
  we: [
    T(CH[0], ['dragged', 'sighed'], 'He did not want to. Tap 2 clues.', 'He <b>dragged</b> his feet and <b>sighed</b>.', { hint: 'What does he do with his feet? With his breath?' }),
    P('What changed Binyamin?', CH[2] + ' ' + CH[3], ['his great-zeidy\'s old Chumash', 'the heavy boxes they put in the van', 'a game of ball after lunch'], 0, 'He held it a long time: <b>his great-zeidy\'s old Chumash</b>.', { hint: 'What did he hold for a long time?' }),
    T(CH[4], ['slowly', 'gently'], 'He is careful now. Tap 2 clues.', 'He lifts <b>slowly</b> and sets down <b>gently</b>.', { hint: 'How does he lift? How does he set down?' }),
    W(RT, 'How did Binyamin change?', ['Tzvi Hirsch', 'He was careless with the seforim. Then he was careful.'], ['Naftali', 'He was big. Then he was small.'], 0, 'Tzvi Hirsch compares how he acts: <b>careless</b> at the start, <b>careful</b> at the end.', { c: ['Chaim', 'The boxes were heavy. Then they were light.'], hint: 'Compare what he does at the start and the end.', pay: 'Tzvi Hirsch compared!' })
  ],
  levels: ['Level 1: clues to what he is like', 'Level 2: The Last Box', 'Level 3: start, cause, end'],
  L1: [
    T('Shloimy tapped his foot and kept looking at the clock.', ['tapped', 'looking'], 'He is impatient. Tap 2 clue words.', 'He <b>tapped</b> his foot and kept <b>looking</b> at the clock.'),
    T('Dovi left his coat on the floor and lost his pencil again.', ['left', 'lost'], 'He is careless. Tap 2 clue words.', 'He <b>left</b> his coat on the floor and <b>lost</b> his pencil.'),
    P('Which word fits him?', 'Moshe held the baby bird in both hands and spoke softly.', ['gentle', 'careless', 'angry'], 0, 'Both hands, soft voice: <b>gentle</b>.'),
    P('Which word fits him?', 'Eli checked each answer two times before he handed in the test.', ['careful', 'lazy', 'forgetful'], 0, 'He checked two times: <b>careful</b>.'),
    T('At first Gedalya would not share. After his friend fell, he gave him his snack.', ['After', 'friend', 'fell'], 'What changed him? Tap 3 words.', '<b>After his friend fell</b>, he shared.'),
    P('Which is a change inside a person?', '', ['He was rude. Then he was kind.', 'It was sunny. Then it rained.', 'The box was full. Then it was empty.'], 0, 'How he acts changed: <b>rude, then kind</b>.'),
    P('To see a change, what do you compare?', '', ['the start and the end', 'the title and the picture', 'the first and last word'], 0, 'Compare <b>the start and the end</b>.')
  ],
  L2: [
    T(CH[1], ['dropped', 'thud'], 'Tap 2 words: he was careless.', 'He <b>dropped</b> it with a <b>thud</b>.'),
    T(CH[1], ['faster', 'was', 'better'], 'What did he think? Tap 3 words.', 'He thought <b>faster was better</b>.'),
    T(CH[2], ['faded', 'ink'], 'How was the name written? Tap 2 words.', 'A name in <b>faded ink</b>: his great-zeidy\'s name.'),
    W(RT, CH[3] + ' Why were his hands still?', ['Yehuda', 'He was thinking about his great-zeidy.'], ['Chaim', 'His hands were cold from the van.'], 0, 'Yehuda reads the clue: the Chumash came <b>from his great-zeidy</b>.', { c: ['Avrumi', 'He wanted to put the Chumash down fast.'], pay: 'Yehuda read the clue!' }),
    T(CH[4], ['no', 'sefer'], 'What did he check? Tap 2 words.', 'He checked that <b>no sefer</b> was upside down.'),
    T(CH[5], ['knelt', 'showed'], 'Tap 2 words: he helped Avi.', 'He <b>knelt</b> beside Avi and <b>showed</b> him.'),
    P('Why was Binyamin the last to leave?', CH[6], ['He wanted to shelve the old Chumash himself.', 'He was much too tired to walk home with the others.', 'He was waiting for someone to bring back his ball.'], 0, 'He wanted to <b>put the old Chumash on the shelf himself</b>.')
  ],
  L3: [
    So('Sort them.', BINS, [['He sighed loudly.', 0], ['He dropped a box.', 0], ['He saw a name in faded ink.', 1], ['He held the old Chumash.', 1], ['He set boxes down gently.', 2], ['He helped Avi.', 2]], 'Start: <b>sighed, dropped</b>. What changed him: <b>the name, the old Chumash</b>. End: <b>gently, helped Avi</b>.'),
    P(SE, '<b>He muttered that faster was better.</b>', ['at the start', 'at the end', 'it never happens'], 0, 'That is how he acts <b>at the start</b>.'),
    P(SE, '<b>He showed Avi how to kiss the Siddur.</b>', ['at the end', 'at the start', 'it never happens'], 0, 'That is how he acts <b>at the end</b>.'),
    P(SE, '<b>He threw the old Chumash into the van.</b>', ['it never happens', 'at the start', 'at the end'], 0, 'The story never says that. He held it a long time: <b>it never happens</b>.'),
    P('Which word fits Binyamin at the end?', '', ['careful', 'careless', 'impatient'], 0, 'He checks every sefer: <b>careful</b>.'),
    T('At first Zalmy laughed at the new boy. Then he sat alone at lunch. After that, Zalmy saved him a seat.', ['sat', 'alone'], 'What changed Zalmy? Tap 2 words.', 'He <b>sat alone</b>, so he knew how it felt.'),
    P('Which is NOT a change in Binyamin?', '', ['The van got full.', 'He became careful.', 'He began to help Avi.'], 0, 'A full van is a change <b>around him</b>, not in him.')
  ],
  big: { label: 'My change map', pic: '/pics/core-gm-world-chumash.webp', alt: 'A closed sefer with a blue velvet cover and gold edges',
    lines: ['<b>Map how Binyamin changed.</b>', 'Start, what changed him, end.'],
    steps: [
      T(CH[0], ['did', 'not', 'want'], 'At the start: tap 3 words.', 'At the start he <b>did not want</b> to help.', { to: 'Start: he did not want to help.' }),
      P('What is he like at the start?', '', ['careless', 'careful', 'thoughtful'], 0, 'He drops the box with a thud: <b>careless</b>.', { to: 'Start: careless.' }),
      T(CH[2], ['old', 'worn', 'Chumash'], 'What changed him? Tap 3 words.', 'An <b>old, worn Chumash</b> with his great-zeidy\'s name.', { to: 'Cause: his great-zeidy\'s old Chumash.' }),
      P('What is he like at the end?', '', ['careful', 'careless', 'impatient'], 0, 'He sets every box down gently: <b>careful</b>.', { to: 'End: careful.' }),
      T(CH[6], ['last', 'one'], 'When did he leave? Tap 2 words.', 'He was the <b>last one</b> to leave.', { to: 'End: the last one to leave.' }),
      So('Sort them.', BINS, [['He grabbed a box.', 0], ['He wanted to play ball.', 0], ['He saw his great-zeidy\'s name.', 1], ['He held it a long time.', 1], ['He knelt by Avi.', 2], ['He put the Chumash on the shelf.', 2]], 'Start: <b>grabbed, play ball</b>. What changed him: <b>the name, holding it</b>. End: <b>knelt by Avi, the shelf</b>.')
    ] },
  oops: { who: 'Chaim', say: 'Chaim has an answer. What went wrong?', wrote: 'Chaim says: <b>Binyamin changed because the boxes got lighter.</b>',
    opts: ['The boxes did not change him. The old Chumash did.', 'Lighter needs to be spelled with two t letters.', 'Binyamin is not in the story at all.'], right: 0,
    why: 'Nothing says the boxes got lighter. He changed after he held <b>his great-zeidy\'s Chumash</b>.', pay: 'Find the real cause!',
    fix: B('The old Chumash changed him.', 'Fix it. Build it.', 'The cause is <b>the old Chumash</b>.', ['boxes'], { show: fixit('Binyamin changed because the boxes got lighter.') }) },
  mixed: [
    P('What does portable mean?', '<b>portable</b>', ['can be carried', 'can be eaten', 'can be folded in half'], 0, 'Port + able: <b>can be carried</b>.'),
    P('What is the message?', CH[5] + ' ' + CH[6], ['Treat seforim with kavod, and teach others.', 'Always leave last.', 'Little boys should not help move a shul at all.'], 0, 'He shows Avi, and shelves the Chumash himself: <b>kavod, and teach others</b>.'),
    P('What does pre mean in preview?', '<b>preview</b>', ['before', 'again', 'across'], 0, 'Preview: look <b>before</b>.'),
    P('Which word has port that means carry?', '', ['import', 'portion', 'sport'], 0, 'Carry in: <b>import</b>.')
  ],
  check: [
    T(CH[0], ['play', 'ball'], 'What did he want to do? Tap 2 words.', 'He wanted to <b>play ball</b>.'),
    P('What is Binyamin like at the start?', CH[1], ['careless', 'gentle', 'thoughtful'], 0, 'He drops the box with a thud: <b>careless</b>.'),
    T(CH[3], ['carried', 'it', 'across'], 'What did great-zeidy do? Tap 3 words.', 'He <b>carried it across</b> the sea.'),
    W(RT, 'What changed Binyamin?', ['Avrumi', 'His great-zeidy\'s name in the old Chumash.'], ['Yehuda', 'Reb Shimon told him to stop.'], 0, 'Avrumi finds the cause: <b>his great-zeidy\'s name</b>.', { c: ['Naftali', 'He got tired of playing ball.'] }),
    T(CH[4], ['set', 'every', 'one'], 'What did he do at the end? Tap 3 words.', 'He <b>set every one</b> down gently.'),
    So('Sort them.', BINS, [['He wanted to play ball.', 0], ['He sighed loudly.', 0], ['He held the old Chumash.', 1], ['He read his great-zeidy\'s name.', 1], ['He checked each sefer.', 2], ['He knelt by Avi.', 2]], 'Start: <b>ball, sighed</b>. What changed him: <b>the Chumash, the name</b>. End: <b>checked, knelt</b>.'),
    T(CH[5], ['tossed', 'pile'], 'How was Avi careless? Tap 2 words.', 'Avi <b>tossed</b> the Siddur onto a <b>pile</b>.'),
    P('Which shows Binyamin changed?', '', ['First he dropped boxes. Then he set them down gently.', 'First it was early morning. Then it was noon, and lunch was ready.', 'First the van was empty. Then it was full.'], 0, 'How he acts: <b>dropped, then set down gently</b>.'),
    P('Who put the old Chumash on the shelf?', CH[6], ['Binyamin', 'Reb Shimon', 'little Avi'], 0, 'He wanted to do it <b>himself</b>.'),
    P(SE, '<b>He grabbed a box and dropped it.</b>', ['at the start', 'at the end', 'it never happens'], 0, 'That is how he acts <b>at the start</b>.'),
    P('Which word fits Binyamin at the end?', '', ['gentle', 'impatient', 'careless'], 0, 'He knelt and showed Avi: <b>gentle</b>.'),
    P('How do you see a character change?', '', ['Compare what he does at the start and the end.', 'Count how many times his name is in the story.', 'Look only at the last line.'], 0, '<b>Compare the start and the end</b>, and find what changed him.')
  ],
  done: { say: 'I can tell how a character changes!', pic: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf',
    made: 'My change map', home: 'Think of a story you know. How did someone in it change? What changed him?' }
});
