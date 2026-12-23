/* v2/app/reading/r4-4.js: Reading Level 4, Lesson 4: Infer: what the story does not say (RDG.L04.04). Seat RD.
   SOURCE: her Reaching Higher shape (canva.md section 4): a story in short chunks, questions that climb from recall to why to
   what do you think and why, one word-study strand (her homophone review: for, four), the message at the end. Our own story,
   The Late Bus (Binyamin of the Glen Avenue Crew, the Levels 4-5 cast). Engine: ../grammar/gr-unit.js as it is.
   Rules taught: the story does not say it, the clues show it; clues plus what you know make an inference; check your guess:
   every clue must fit.
   Two-right test: every infer pick has one answer all the clues fit; no wrong choice is also true in the story (Shaya is never
   offered 'cold' or 'sad', which a careful grown-up could call right too). for/four/fur blanks: each blank pinned by its sentence.
   Who's right?: Dovid (we), Naftali (L2), Yehuda (check); oops Tzvi Hirsch. Binyamin, the story's boy, is never a Who's right? person.
   Builds on: Level 4, Lesson 3 (clues around a phrase). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var ix = function (t, ph) { var w = t.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g), p = ph.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g);
  for (var i = 0; i <= w.length - p.length; i++) { if (p.every(function (x, k) { return w[i + k] === x; })) return p.map(function (_, k) { return i + k; }); }
  throw new Error('ix: ' + ph); };
var RT = 'Who\'s right?', WF = 'Which word fits?';
var CH = [
  'Binyamin looks out the window. The street is white, and the trees are bare. He pulls on his boots and his warm hat.',
  'At the bus stop, four boys wait. They stamp their feet and blow on their hands. The bus is late.',
  'A small boy stands alone by the pole. His lip shakes. He looks up and down the street. He holds a new backpack tight.',
  'Binyamin walks over. “Hi, I am Binyamin. Is this your first day?” The boy nods. “I am Shaya,” he says in a tiny voice.',
  'Binyamin gives Shaya a big smile. “You can sit with me,” he says. “I will show you where your class is.” Shaya\'s face lights up.',
  'At last the yellow bus comes around the corner. The boys cheer and climb on. Binyamin and Shaya sit together, side by side.',
  'That night, Shaya\'s mother calls Binyamin\'s mother. “Shaya talked about Binyamin all night,” she says. “Thank you for your son.”'
];
var t1 = 'The street is white, and the trees are bare. He pulls on his boots and his warm hat.',
  t2 = 'His lip shakes. He holds a new backpack tight.',
  t3 = 'Shaya\'s face lights up. He sits with Binyamin.';
var NS = { title: 'In the Shul at Night', pic: '/pics/g3-clock-c12.webp', alt: 'On the first night of Chanukah, five boys and a row of smiling men gather around the shul’s golden menorah as the rabbi lights the shamash, with doughnuts on the table',
  text: 'It is dark and cold outside. Inside the shul, the boys stand close together. Rabbi Feld holds a small flame in his hand. He lights one candle on the golden menorah. The men begin to sing. On the table there are jelly doughnuts, dusted with sugar. Naftali licks his lips. Ari pulls a little top from his pocket and whispers, \u201cWho wants to play after?\u201d' };
RDU({
  pages: CH, pics: ['/pics/core-c45-p-snow.webp', '/pics/rd4-bus-stop-new-boy.webp', '/pics/rd4-bus-stop-new-boy.webp', '/pics/rd4-bus-stop-new-boy.webp', '/pics/rd4-bus-stop-new-boy.webp', '/pics/rd4-bus-side-by-side.webp', '/pics/rd4-bus-side-by-side.webp'],
  alts: ['Passage: a quiet snowy street of rowhouses, a father shovels', 'Boys wait at a snowy bus stop; a new boy stands apart.', 'Boys wait at a snowy bus stop; a new boy stands apart.', 'Boys wait at a snowy bus stop; a new boy stands apart.', 'Boys wait at a snowy bus stop; a new boy stands apart.', 'Binyamin sits next to the new boy on the school bus.', 'Binyamin sits next to the new boy on the school bus.'],
  id: 'rd-r4-4', code: 'RDG.L04.04', game: { game: 'word-tower', skill: 'RDG.L04.04' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell what the story does not say, from its clues.',
  builds: 'Level 4, Lesson 3: use the clues around a phrase',
  photos: [['/pics/core-c45-p-snow.webp', 'A quiet snowy street of rowhouses, a father shovels'], ['/pics/rd4-bus-stop-new-boy.webp', 'Boys wait at a snowy bus stop; a new boy stands apart'], ['/pics/rd4-bus-side-by-side.webp', 'Binyamin sits next to the new boy on the school bus']],
  hook: { label: 'The Late Bus', title: 'What do the clues show?',
    pic: '/pics/rd4-bus-stop-new-boy.webp', alt: 'Boys wait at a snowy bus stop; a new boy stands apart',
    lines: ['<b>The story does not say it is cold.</b>', 'So how do you know?', 'Today: find what the clues show.'] },
  hookb: P('What does Binyamin pull on?', CH[0], ['his boots and his warm hat', 'his sandals', 'his new tie'], 0, 'It says: <b>his boots and his warm hat</b>.', { pay: 'Boots and a hat!' }),
  warm: [
    P('What does “a piece of cake” mean?', 'The quiz was a piece of cake. Dov got every one right.', ['very easy', 'a snack', 'very hard'], 0, 'Every one right: <b>very easy</b>.'),
    P('What does “lend a hand” mean?', 'The boxes are heavy. Please lend a hand.', ['help', 'give your hand away', 'wave'], 0, 'Heavy boxes: <b>help</b>.')
  ],
  teach: [
    { label: 'the clues show it', title: 'The clues show it', text: t1,
      steps: [['Does it say <b>cold</b>? No.', ix(t1, 'The street is white'), 'hA'], ['Clues: a white street, bare trees, a warm hat. <b>It is cold and snowy.</b>', ix(t1, 'his boots and his warm hat'), 'hD']],
      end: 'The story does not say it. The clues show it.' },
    { label: 'clues and what you know', title: 'Clues plus what you know', text: t2,
      steps: [['Clue: <b>his lip shakes</b>. You know: a shaking lip often means scared.', ix(t2, 'His lip shakes'), 'hA'], ['Another clue: he holds tight. <b>He is scared.</b>', ix(t2, 'He holds a new backpack tight'), 'hD']],
      end: 'Clues plus what you know make an inference.' },
    { label: 'check it', title: 'Check your guess', text: t3,
      steps: [['Guess: Shaya is <b>happy</b>.', ix(t3, 'Shaya\'s face lights up'), 'hA'], ['Check the next clue: <b>he sits with Binyamin</b>. It fits!', ix(t3, 'He sits with Binyamin'), 'hD']],
      end: 'Check your guess: every clue must fit.' }
  ],
  we: [
    P('What is the weather like?', CH[0], ['cold and snowy', 'hot and sunny', 'warm and rainy'], 0, 'A white street and a warm hat: <b>cold and snowy</b>.', { hint: 'Look at the street and his hat.' }),
    T(CH[1], ['stamp', 'blow'], 'Tap what they do to keep warm.', 'They <b>stamp</b> their feet and <b>blow</b> on their hands.', { hint: 'What do they do with feet and hands?' }),
    P('How does the small boy feel?', CH[2], ['scared', 'silly', 'proud'], 0, 'Alone, his lip shakes: <b>scared</b>.', { hint: 'Look at his lip.' }),
    W(RT, CH[3] + ' Why does Shaya speak in a tiny voice?', ['Dovid', 'He is shy. He is new and does not know anyone.'], ['Chaim', 'He is angry at Binyamin.'], 0, 'Dovid uses the clues: <b>first day</b>, a new boy.', { c: ['Avrumi', 'He wants to sing a song.'], hint: 'Who uses the clues?', pay: 'Dovid used the clues!' })
  ],
  levels: ['Level 1: what do the clues show?', 'Level 2: The Late Bus', 'Level 3: for or four?'],
  L1: [
    P('Where is Eli?', 'Eli smells fresh bread. Rolls and cakes sit on the shelves. A man in a white apron says, “Next!”', ['at the bakery', 'at the library', 'at the doctor'], 0, 'Bread, rolls and cakes: <b>at the bakery</b>.'),
    P('What time of day is it?', 'Dov yawns. The sky is dark, and the stars are out. Ima tucks in his blanket.', ['night', 'morning', 'lunch time'], 0, 'Stars and a blanket: <b>night</b>.'),
    P('How does Avi feel?', 'Avi opens the box. It is the game he wanted! He jumps up and down.', ['excited', 'bored', 'scared'], 0, 'He jumps up and down: <b>excited</b>.'),
    P('What happened to Chaim?', 'Chaim\'s shirt is wet. His umbrella is at home. Dark clouds fill the sky.', ['He got caught in the rain.', 'He went swimming.', 'He took a bath.'], 0, 'Dark clouds, no umbrella: <b>caught in the rain</b>.'),
    P('Who is at the door?', 'Ding dong! Naftali opens the door. A man holds a big box. “Sign here, please,” he says.', ['a mailman with a box', 'Zeidy', 'a friend from his class'], 0, 'A box and “sign here”: <b>a mailman</b>.'),
    P('What is an inference?', '', ['what the clues show', 'the first line of the story', 'a word that means the same'], 0, 'An inference is <b>what the clues show</b>.'),
    P('How do you check an inference?', '', ['Every clue must fit it.', 'Ask a friend to guess it.', 'Read only the title.'], 0, '<b>Every clue must fit it.</b>')
  ],
  L2: [
    P('Why do the boys stamp their feet?', CH[1], ['Their feet are cold.', 'They want to make music.', 'Their shoes are too big.'], 0, 'It is snowy: <b>their feet are cold</b>.'),
    P('Is this Shaya\'s first day?', CH[3], ['Yes. He nods.', 'No. He knows everyone.', 'No. He rides this bus every day.'], 0, 'Binyamin asks, and <b>the boy nods</b>.'),
    P('Why does Shaya hold his backpack tight?', CH[2], ['He is scared and new.', 'He wants to throw it.', 'It is full of snow.'], 0, 'Alone, lip shaking: <b>he is scared and new</b>.'),
    W(RT, CH[4] + ' How does Shaya feel now?', ['Naftali', 'Happy. His face lights up.'], ['Tzvi Hirsch', 'Scared. He is still alone.'], 0, 'Naftali uses the clue: <b>his face lights up</b>.', { c: ['Avrumi', 'Angry. Binyamin talks to him.'], pay: 'Naftali used the clue!' }),
    P('How long did the boys wait?', CH[5], ['a long time', 'no time at all', 'one second'], 0, '<b>At last</b> the bus comes: a long time.'),
    P('Why did Shaya talk about Binyamin?', CH[6], ['Binyamin was kind to him.', 'Binyamin was his brother.', 'Binyamin was mean to him.'], 0, 'Binyamin sat with him: <b>he was kind</b>.')
  ],
  L3: [
    So('Which word fits?', ['for: to give to', 'four: the number 4', 'fur: soft hair'], [['A gift ___ Bubby.', 0], ['This cake is ___ Shabbos.', 0], ['A table has ___ legs.', 1], ['Two and two make ___.', 1], ['The cat has soft ___.', 2], ['A bear has thick brown ___.', 2]], 'To give to: <b>for</b>. The number 4: <b>four</b>. Soft hair: <b>fur</b>.'),
    P(WF, '<b>The boys wait ___ the bus.</b>', ['for', 'four', 'fur'], 0, 'Wait for something: <b>for</b>.'),
    P(WF, '<b>___ boys stand at the stop.</b>', ['Four', 'For', 'Fur'], 0, 'The number 4: <b>Four</b>.'),
    P(WF, '<b>This seat is ___ you.</b>', ['for', 'four', 'fur'], 0, 'To give to you: <b>for</b>.'),
    P(WF, '<b>The puppy has soft white ___.</b>', ['fur', 'for', 'four'], 0, 'Soft hair: <b>fur</b>.'),
    B('A dog has four legs.', 'Fix it. Build it.', 'The number 4: <b>four</b>.', ['for'], { show: fixit('A dog has for legs.') })
  ],
  big: { label: 'The clue card', pic: '/pics/rd4-bus-stop-new-boy.webp', alt: 'Boys wait at a snowy bus stop; a new boy stands apart',
    lines: ['<b>Make a clue card for The Late Bus.</b>', 'What do the clues show?'],
    steps: [
      P('What was the weather?', '', ['cold and snowy', 'windy and warm', 'sunny and hot'], 0, '<b>Cold and snowy.</b>', { to: 'Weather: cold and snowy.' }),
      P('Which clue shows it?', '', ['The street is white.', 'The bus is late.', 'Four boys wait.'], 0, 'A white street: <b>snow</b>.', { to: 'Clue: “The street is white.”' }),
      P('How did Shaya feel at the stop?', '', ['scared', 'happy', 'silly'], 0, 'At the stop: <b>scared</b>.', { to: 'At the stop: scared. His lip shakes.' }),
      P('How did Shaya feel with Binyamin?', '', ['happy', 'scared', 'angry'], 0, 'His face lights up: <b>happy</b>.', { to: 'With Binyamin: happy. His face lights up.' }),
      B('Four boys wait.', 'Fix it. Build it.', 'The number 4: <b>Four</b>.', ['for'], { show: fixit('For boys wait.') }),
      So('Sort the clues.', ['cold', 'scared', 'happy'], [['The street is white.', 0], ['They blow on their hands.', 0], ['His lip shakes.', 1], ['He holds his backpack tight.', 1], ['His face lights up.', 2], ['He talks about Binyamin all night.', 2]], 'Each clue shows what the story does not say.')
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch has an answer. What went wrong?', wrote: 'How did Shaya feel at the bus stop? Tzvi Hirsch says: <b>He felt happy.</b>',
    opts: ['A clue does not fit: at the stop, his lip shakes.', 'Happy needs a capital.', 'He needs a question mark.'], right: 0,
    why: 'His lip shakes and he stands alone: <b>he felt scared</b>. He is happy later.', pay: 'Every clue must fit!',
    fix: B('He felt scared.', 'Fix it. Build it.', 'His lip shakes: <b>He felt scared.</b>', ['happy'], { show: fixit('He felt happy.') }) },
  mixed: [
    P('What does “on cloud nine” mean?', 'Dov won the game. He is on cloud nine!', ['very happy', 'up in a plane', 'very tired'], 0, 'He won: <b>very happy</b>.'),
    P('Why did Avi close the window?', 'The wind is cold. Avi shivers. He closes the window.', ['He was cold.', 'He wanted to sleep.', 'He heard a dog.'], 0, 'He shivers: <b>he was cold</b>.'),
    P('What does ashamed mean?', 'He felt ashamed. He looked down, and his face got red.', ['feeling bad and shy', 'feeling proud', 'feeling hungry'], 0, 'He looked down: <b>feeling bad and shy</b>.'),
    P(WF, '<b>He was sick and ___.</b>', ['weak', 'week', 'wick'], 0, 'Not strong: <b>weak</b>.')
  ],
  checkStory: NS,
  check: [
    P('What holiday is it? Find a clue.', NS.text, ['Chanukah', 'Pesach', 'Sukkos'], 0, 'A menorah, doughnuts, a top: <b>He lights one candle on the golden menorah.</b>', { also: [5, 7] }),
    P('Which night of the holiday is it?', NS.text, ['the first night', 'the last night', 'the fifth night'], 0, 'Just one candle: <b>He lights one candle on the golden menorah.</b>'),
    P('Is it day or night? Find the clue.', NS.text, ['night', 'morning', 'noon'], 0, 'Dark outside: <b>It is dark and cold outside.</b>'),
    P('What is the small flame for?', NS.text, ['to light the menorah', 'to cook the doughnuts', 'to read a book'], 0, 'He uses it next: <b>Rabbi Feld holds a small flame in his hand.</b>', { also: [3] }),
    P('Naftali wants a doughnut. Find the clue.', NS.text, ['Naftali licks his lips.', 'Naftali sings.', 'Naftali goes home.'], 0, 'It says: <b>Naftali licks his lips.</b>'),
    P('Are the doughnuts sweet? Find the clue.', NS.text, ['Yes. They have sugar on them.', 'No. They are salty.', 'No. They are burnt.'], 0, 'It says: <b>On the table there are jelly doughnuts, dusted with sugar.</b>'),
    P('What is the little top?', NS.text, ['a dreidel', 'a ball', 'a pen'], 0, 'A top for Chanukah: <b>Ari pulls a little top from his pocket</b>.'),
    P('What does Ari want to play?', NS.text, ['dreidel', 'tag', 'chess'], 0, 'He whispers: <b>Who wants to play after?</b>'),
    P('Why does Ari whisper, not shout?', NS.text, ['The men are singing in shul.', 'He has a cold.', 'He is angry.'], 0, 'They are in shul, and <b>The men begin to sing.</b>', { also: [1] }),
    W(RT, CH[6] + ' How does Shaya feel about Binyamin?', ['Yehuda', 'He likes him. He talked about him all night.'], ['Chaim', 'He is scared of him.'], 0, 'Yehuda uses the clue: <b>talked about Binyamin all night</b>.', { c: ['Dovid', 'He does not know him at all.'] }),
    P('Where is Dov?', 'Dov walks in quietly. Books fill the shelves. A man stamps his card.', ['at the library', 'at the bakery', 'at the bus stop'], 0, 'Books and a card: <b>at the library</b>.'),
    P('How do you check an inference?', '', ['Every clue must fit.', 'Pick the first answer.', 'Read the title only.'], 0, '<b>Every clue must fit.</b>')
  ],
  done: { say: 'I can find what the clues show!', pic: '/pics/rd4-bus-side-by-side.webp', alt: 'Binyamin sits next to the new boy on the school bus',
    made: 'The clue card', home: 'At home, look at a picture. What do the clues show?' }
});
