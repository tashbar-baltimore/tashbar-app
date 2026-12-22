/* v2/app/reading/r3-1.js: Reading Level 3, Lesson 1: Find the detail (RDG.L03.01). Seat RD.
   SOURCE: her Reaching Higher unit shape (canva.md section 4): a story in short parts, questions after each part, one word-study strand
   (here: hunt ee and ea), the story's own words as proof. Our own story, The Snow Nose, told on the library's g1-snow pictures.
   Engine: the grammar maker gr-unit.js, used as it is (the story part goes in each question's show); nothing in it changed.
   Rule 11: every word he reads is taught by the end of Level 2 (spelling Units 1-30) or is a heart word: the story is told in the
   present with plain past forms only, so there is no -ed, -ing or -est word over 4 letters (checked with decodable.py's rules, n = 30).
   Rules taught: who is the person (or animal); what is what he does; where is the place; when is the time; the answer is in the words.
   Break-tested: a who-question about 'the boys' names them (Shmuli and Eli) in the same part; a when-question has one time in its part;
   no tap text has its target word twice (the maker's cards are single words).
   Pictures: never the cover (it shows a carrot nose; in this story the nose is a plum).
   Two-right test: each pick asks about the one part on the screen; decoys are things that are NOT in that part (the coats come later,
   so 'What do the boys put on?' (part 2 on screen) never offers coats; the hat is on the head, so 'on its face' rules it out); the oops
   build lists both swaps in alt ('A plum is the nose.', 'The plum is a nose.').
   Who's right?: Avi (we), Chaim (L2), Naftali (check). Builds on: Level 2, Lesson 1 (who, what, where, when). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?';
var CH = [
  'It is the first snow of the winter. Shmuli and Eli look out the window. Snow falls on the yard.',
  'Shmuli and Eli put on hats and mittens. They jump in the deep snow. Then they make a big snowman. Eli sets a black hat on top.',
  'Shmuli looks at the snowman. He sees two eyes. But he does not see a nose!',
  'Eli runs into the house. He comes back with a plum. Shmuli puts it on the face. Now the snowman has a purple nose!',
  'After lunch, Abba calls from the door. “Come in and get your coats!” The boys run in. They are so cold.',
  'Shmuli and Eli come back out. The nose is gone! They see little paw prints by the snowman.',
  'Then Eli spots Hop the bunny. Hop sits on the snowman\'s face. He is the new nose! The plum is in the snow, half gone.'
];
/* RD3-FIX 2026-12-22 (REV-RD3 review: the check re-asked The Snow Nose 12 of 12): the check is on a NEW story, The Paw Prints,
   told on the library picture core-f-l0303-today (Avi crouches with his cocoa by his ball and paw prints in the mud; Zeidy on a bench).
   Present tense, plain words (Rule 11), one fact per sentence so each question has one sentence that proves it. */
var NS = { title: 'The Paw Prints', pic: '/pics/core-f-l0303-today.webp',
  alt: 'Avi crouches on the grass with his drink and his soccer ball, looking at little paw prints in the mud, while Zeidy smiles on a park bench',
  text: 'It is a fall day after school. Avi and Zeidy go to the park. Zeidy sits on a bench. Avi kicks his black and white ball on the grass. Then he bends down to drink his chocolate milk. He sees little paw prints in the mud! \u201cA dog ran by here,\u201d says Zeidy.' };
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/g1-snow-p1.webp','/pics/g1-snow-p3.webp','/pics/g1-snow-p4.webp','/pics/g1-snow-p5.webp','/pics/g1-snow-p6.webp','/pics/g1-snow-p7.webp','/pics/g1-snow-p8.webp'],
  alts: ['Snow falls outside a window while Shmuli and Eli press their hands to the glass from inside, thrilled, and Hop peeks from behind the curtain', 'Shmuli and Eli in knitted hats and scarves reach up to set a black hat on a three-ball snowman with stick arms and no face; Hop peeks from behind the snowman\'s base', 'Shmuli, hand on chin and looking puzzled, stands beside a snowman with eyes but no nose while Eli points at its face; Hop peeks from a snowdrift', 'Shmuli on tiptoe presses a round purple plum onto the snowman\'s face as a nose while Eli laughs with his hands together; Hop peeks from the snow', 'Abba in the doorway holds out two warm coats with a smile as Shmuli and Eli run toward him, shivering; tiny paw prints cross the snow and Hop hides behind the snowman', 'Shmuli and Eli in coats stare in shock with hands on their cheeks at the snowman, whose nose is gone, leaving a dent; paw prints are all around and one brown ear tip shows behind the snowman', 'Hop the bunny perches on the snowman\'s face like a nose, sniffing; the half-eaten plum lies in the snow below as Shmuli and Eli laugh and point'],
  id: 'rd-r3-1', code: 'RDG.L03.01', game: { game: 'word-tower', skill: 'RDG.L03.01' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  alt: { 'The nose is a plum.': ['A plum is the nose.', 'The plum is a nose.'] },
  skill: 'I can find who, what, where and when in a story.',
  builds: 'Level 2, Lesson 1: who, what, where, when',
  photos: [['/pics/g1-snow-p2.webp', 'Shmuli and Eli in sweaters, mittens and knitted hats leap into deep fresh snow while Hop peeks from a snowdrift'], ['/pics/g1-snow-p5.webp', 'Shmuli on tiptoe presses a round purple plum onto the snowman\'s face as a nose while Eli laughs'], ['/pics/g1-snow-p7.webp', 'Shmuli and Eli stare in shock at the snowman, whose nose is gone, with paw prints all around']],
  hook: { label: 'The Snow Nose', title: 'Find it in the story.',
    pic: '/pics/g1-snow-p4.webp', alt: 'Shmuli looks puzzled beside a snowman with eyes but no nose while Eli points at its face and Hop peeks from a snowdrift',
    lines: ['<b>It snows! The boys make a snowman.</b>', 'But where is its nose?', 'Today: find who, what, where and when.'] },
  hookb: P('Who makes the snowman?', CH[1], ['Shmuli and Eli', 'Abba and Zeidy', 'Hop the bunny'], 0, 'It says: <b>they make a big snowman</b>. They are Shmuli and Eli.', { pay: 'You found it!' }),
  warm: [
    P('Who has the kite?', 'Dovid has a red kite. He runs up the hill with it.', ['Dovid', 'Abba and Zeidy', 'the hill'], 0, 'It says: <b>Dovid has a red kite</b>.'),
    P('Where does he run?', 'Dovid has a red kite. He runs up the hill with it.', ['up the hill', 'to the shop', 'into the shed'], 0, 'It says: he runs <b>up the hill</b>.')
  ],
  teach: [
    { label: 'who and what', title: 'Who does what?', text: 'Shmuli and Eli make a big snowman.',
      steps: [['Who? <b>Shmuli and Eli</b>.', [0, 1, 2], 'hA'], ['What do they do? <b>Make a big snowman</b>.', [3, 4, 5, 6], 'hB']],
      end: 'Find the person. Then find what he does.' },
    { label: 'where and when', title: 'Where? When?', text: 'After lunch, Abba calls from the door.',
      steps: [['When? <b>After lunch</b>. That is the time.', [0, 1], 'hA'], ['Where? <b>From the door</b>. That is the place.', [5, 6, 7], 'hB']],
      end: 'When tells the time. Where tells the place.' },
    { label: 'show it', title: 'Show where it says so.', text: 'Shmuli puts the plum on the face.',
      steps: [['What is the nose? <b>A plum</b>.', [3], 'hA'], ['The words show it: <b>puts the plum on the face</b>.', [1, 2, 3, 4, 5, 6], 'hD']],
      end: 'The answer is in the words. Find them.' }
  ],
  we: [
    P('What does Eli set on top?', CH[1], ['a black hat', 'a red scarf', 'a plum'], 0, 'It says: Eli sets <b>a black hat</b> on top.', { hint: 'Look at the last sentence.' }),
    W(RT, 'Shmuli looks at the snowman. He sees two eyes. But he does not see a nose! What is on the snowman\'s face?', ['Avi', 'Two eyes. It says he sees two eyes.'], ['Chaim', 'A nose. A snowman has a nose.'], 0, 'It says: he sees <b>two eyes</b>. He does not see a nose.', { c: ['Naftali', 'A hat. The snowman has a hat.'], hint: 'Read it. Do not guess.', pay: 'Avi got it!' }),
    T('Eli runs into the house. He comes back with a plum.', ['house', 'plum'], 'Where does Eli go? What does he get? Tap the 2 words.', 'He runs into the <b>house</b>. He gets a <b>plum</b>.', { hint: 'Where: a place. What: a thing.' }),
    P('When does Abba call the boys?', CH[4], ['after lunch', 'at bedtime', 'before lunch'], 0, 'It says: <b>After lunch</b>, Abba calls.', { hint: 'When tells the time.' })
  ],
  levels: ['Level 1: who and what', 'Level 2: where and when', 'Level 3: show where it says so'],
  L1: [
    P('Who looks out the window?', CH[0], ['Shmuli and Eli', 'Abba and Hop', 'Zeidy'], 0, 'It says: <b>Shmuli and Eli</b> look out the window.'),
    P('What do the boys put on?', CH[1], ['hats and mittens', 'boots and scarves', 'socks and shoes'], 0, 'It says: they put on <b>hats and mittens</b>.'),
    P('What do the boys make?', CH[1], ['a snowman', 'a snow fort', 'a sled'], 0, 'It says: they make a big <b>snowman</b>.'),
    P('Who gets the plum?', CH[3], ['Eli', 'Shmuli', 'Abba'], 0, 'It says: <b>Eli</b> runs in. He comes back with a plum.'),
    P('Who calls the boys in?', CH[4], ['Abba', 'Zeidy', 'Hop'], 0, 'It says: <b>Abba</b> calls from the door.'),
    P('Who sits on the snowman\'s face?', CH[6], ['Hop the bunny', 'Eli and Shmuli', 'Abba'], 0, 'It says: <b>Hop</b> sits on the snowman\'s face.')
  ],
  L2: [
    P('Where does the snow fall?', CH[0], ['on the yard', 'on the shed', 'on the shul'], 0, 'It says: snow falls <b>on the yard</b>.'),
    P('Where do the boys jump?', CH[1], ['in the deep snow', 'in the hay', 'on the bed'], 0, 'It says: they jump <b>in the deep snow</b>.'),
    P('Where does Eli run?', CH[3], ['into the house', 'to the shop', 'up the hill'], 0, 'It says: Eli runs <b>into the house</b>.'),
    W(RT, 'It is the first snow of the winter. Shmuli and Eli look out the window. When is it?', ['Chaim', 'The first snow of the winter. It says so.'], ['Dovid', 'In the summer. The boys are at home.'], 0, 'It says: it is <b>the first snow of the winter</b>.', { c: ['Yehuda', 'At night. They look out the window.'], pay: 'Chaim got it!' }),
    P('Where are the paw prints?', CH[5], ['by the snowman', 'on the door', 'in the house'], 0, 'It says: paw prints <b>by the snowman</b>.'),
    P('When is the nose gone?', CH[5], ['when the boys come back out', 'before they make the snowman', 'when the snow falls'], 0, 'They <b>come back out</b>. The nose is gone!')
  ],
  L3: [
    T('He sees two eyes. But he does not see a nose!', ['not', 'nose'], 'Is there a nose? Tap the 2 words that show it.', 'It says: he does <b>not</b> see a <b>nose</b>.'),
    T('Now the snowman has a purple nose!', ['purple', 'nose'], 'What is the new nose like? Tap the 2 words that show it.', 'It says: a <b>purple nose</b>.'),
    T('The boys run in. They are so cold.', ['cold'], 'How do the boys feel? Tap the word that shows it.', 'It says: they are so <b>cold</b>.'),
    T('Shmuli and Eli come back out. The nose is gone!', ['nose', 'gone'], 'What is wrong? Tap the 2 words that show it.', 'It says: the <b>nose</b> is <b>gone</b>!'),
    T('They see little paw prints by the snowman.', ['paw', 'prints'], 'What do they see? Tap the 2 words that show it.', 'It says: <b>paw prints</b>.'),
    T('The plum is in the snow, half gone.', ['half', 'gone'], 'Is the plum still whole? Tap the 2 words that show it.', 'It says: <b>half gone</b>.')
  ],
  big: { label: 'The story card', pic: '/pics/g1-snow-p8.webp', alt: 'Hop the bunny perches on the snowman\'s face like a nose as the half-eaten plum lies in the snow below and Shmuli and Eli laugh',
    lines: ['<b>Make a story card for The Snow Nose.</b>', 'Then hunt for ee and ea.'],
    steps: [
      P('Who is in the story?', '', ['Shmuli, Eli, Abba and Hop', 'Shmuli and Zeidy', 'Eli and a goat'], 0, 'The story has <b>Shmuli, Eli, Abba and Hop</b>.', { to: 'Who: Shmuli, Eli, Abba and Hop' }),
      P('Where is the story?', '', ['in the yard, in the snow', 'on a farm', 'in a bakery'], 0, 'It is <b>in the yard, in the snow</b>.', { to: 'Where: the yard, in the snow' }),
      P('When is the story?', '', ['the first snow of the winter', 'a hot summer day', 'the night of Purim'], 0, 'It is <b>the first snow of the winter</b>.', { to: 'When: the first snow' }),
      P('What is the new nose at the end?', '', ['Hop the bunny', 'a carrot', 'a black hat'], 0, 'At the end, <b>Hop</b> is the new nose!', { to: 'What: Hop is the new nose!' }),
      T('The boys see deep snow. Hop eats the plum. He is a sneaky bunny.', ['see', 'deep', 'eats', 'sneaky'], 'Tap every word with ee or ea.', 'ee: <b>see, deep</b>. ea: <b>eats, sneaky</b>.', { pay: 'All four!' }),
      So('Sort the words.', ['ee', 'ea', 'e alone'], [['sees', 0], ['deep', 0], ['eats', 1], ['sneak', 1], ['he', 2], ['we', 2]], 'ee: <b>sees, deep</b>. ea: <b>eats, sneak</b>. e alone: <b>he, we</b>.')
    ] },
  oops: { who: 'Dovid', say: 'Dovid read the story. What went wrong?', wrote: 'The nose is a <b>carrot</b>.',
    opts: ['The story says plum. He did not check the words.', 'Nose needs a capital.', 'Carrot needs an s.'], right: 0,
    why: 'The words say plum: <b>The nose is a plum.</b>', pay: 'Plum!',
    fix: B('The nose is a plum.', 'Fix it. Build it.', 'The words say plum: <b>The nose is a plum.</b>', ['carrot'], { show: fixit('The nose is a carrot.') }) },
  mixed: [
    P('What comes first?', '', ['They make a snowman.', 'Hop sits on its face.', 'The nose is gone.'], 0, 'First they <b>make a snowman</b>. The rest comes after.'),
    P('What does Abba tell them to get?', CH[4], ['their coats', 'their hats', 'a plum'], 0, 'It says: <b>Come in and get your coats!</b>'),
    P('What comes last?', '', ['Hop sits on the snowman.', 'The boys make a snowman.', 'Eli gets a plum.'], 0, 'Last, <b>Hop sits on the snowman</b>.'),
    P('Where is Hop at the end?', CH[6], ['on the snowman', 'in the house', 'by the door'], 0, 'It says: Hop sits <b>on the snowman\'s face</b>.')
  ],
  check: [
    P('When is the story?', NS.text, ['a fall day after school', 'a snowy winter night', 'Shabbos morning in shul'], 0, 'It says: <b>It is a fall day after school.</b>'),
    P('Who goes to the park?', NS.text, ['Avi and Zeidy', 'Shmuli and Eli', 'Abba and Dov'], 0, 'It says: <b>Avi and Zeidy go to the park.</b>'),
    P('Where do Avi and Zeidy go?', NS.text, ['to the park', 'to shul', 'to the shop'], 0, 'It says: they go <b>to the park</b>.'),
    P('Where does Zeidy sit?', NS.text, ['on a bench', 'on the grass', 'in the car'], 0, 'It says: <b>Zeidy sits on a bench.</b>'),
    P('Who sits on the bench?', NS.text, ['Zeidy', 'Avi', 'a dog'], 0, 'It says: <b>Zeidy sits on a bench.</b>'),
    P('What does Avi kick?', NS.text, ['his black and white ball', 'a big pile of red leaves', 'a stone'], 0, 'It says: Avi kicks <b>his black and white ball</b>.'),
    P('What does Avi drink?', NS.text, ['chocolate milk', 'water', 'juice'], 0, 'It says: he drinks his <b>chocolate milk</b>.'),
    P('What does Avi see?', NS.text, ['little paw prints', 'a big dog', 'a red kite'], 0, 'It says: he sees <b>little paw prints</b>.'),
    P('Where are the paw prints?', NS.text, ['in the mud', 'on the bench', 'in the snow'], 0, 'It says: paw prints <b>in the mud</b>.'),
    P('Who says a dog ran by?', NS.text, ['Zeidy', 'Avi', 'Abba'], 0, 'It says: <b>\u201cA dog ran by here,\u201d says Zeidy.</b>'),
    P('What color is the hat?', CH[1], ['black', 'red', 'purple'], 0, 'It says: a <b>black</b> hat.'),
    P('Who puts the plum on the face?', CH[3], ['Shmuli', 'Eli', 'Eli and Abba'], 0, 'It says: <b>Shmuli</b> puts it on the face.'),
    P('Where does Hop sit?', CH[6], ['on the snowman\'s face', 'in a box by the front door', 'by the door'], 0, 'It says: <b>on the snowman\'s face</b>.')
  ],
  done: { say: 'I can find who, what, where and when!', pic: '/pics/g1-snow-p5.webp', alt: 'Shmuli on tiptoe presses a round purple plum onto the snowman\'s face as a nose while Eli laughs',
    made: 'The story card', home: 'Tell the story to your family. Say who, what, where and when.' }
});
