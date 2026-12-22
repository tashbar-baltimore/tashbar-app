/* v2/app/reading/r3-6.js: Reading Level 3, Lesson 6: A word's meaning from the words around it (RDG.L03.06). Seat RD.
   SOURCE: her Reaching Higher (canva.md section 4): context clues; her growing homophone review (this lesson: to, too, two).
   Our own story, The Bell Mystery, on the library's g1-ding pictures (Zeidy's bell, Pita the donkey pulls the rope). Engine:
   ../grammar/gr-unit.js as it is. Rule 11: present tense; no -ed/-ing/-est word over 4 letters.
   Rules taught: read the words around a new word; ask what makes sense there; put a word you know in its place and read it again.
   Two-right test: every meaning pick offers one meaning the clue on screen gives and two that the clue rules out (never two near
   meanings such as push / pull without a clue that rules one out: the rope is in his teeth and the bell rings); to/too/two blanks are
   each pinned (a place after go/run; also or very; a number before a noun).
   Who's right?: Tzvi Hirsch (we), Binyamin (L2), Dovid (check). Builds on: Level 3, Lesson 5 (the message). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var MEAN = function (w) { return 'What does ' + w + ' mean?'; };
var RT = 'Who\'s right?', WF = 'Which word fits?';
var CH = [
  'Zeidy has a big bell on a post by the barn. When the bell rings, it is time for lunch.',
  'Clang, clang! The bell rings. Shmuli and Eli dash to the bell. They run so fast, they are out of breath.',
  'But no one is there. Pita the donkey grazes. He munches the grass.',
  'Eli runs to Zeidy in the garden. “Did you ring the bell?” “No,” says Zeidy. “I am busy with my plants.”',
  'Clang, clang! The bell rings again. The boys dash back. They puff and pant.',
  'No one is there again! Shmuli is cross. He puts his hands on his hips. Eli taps his chin. “Who rings the bell?”',
  'Then they see Pita. He takes the rope in his teeth. He gives it a tug. Clang!',
  'Zeidy laughs. “Pita is hungry too! Come, it is time to eat.” They all sit down to lunch, and Pita gets two carrots.'
];
RDU({
  pages: CH, pics: ['/pics/g1-ding-p1.webp','/pics/g1-ding-p2.webp','/pics/g1-ding-p3.webp','/pics/g1-ding-p4.webp','/pics/g1-ding-p5.webp','/pics/g1-ding-p6.webp','/pics/g1-ding-p7.webp','/pics/g1-ding-p8.webp'],
  alts: ['Zeidy smiles as he hangs a big brass bell on a wooden frame while Shmuli and Eli clap their hands and Hop peeks over the top', 'Shmuli and Eli race happily toward the swinging bell on its post, with Hop peeking out of a barrel', 'Shmuli and Eli stand puzzled under the bell, shrugging and thinking, while Pita grazes nearby and Hop hides behind the post', 'Eli asks Zeidy a question in the garden while Zeidy waters the vegetables with a watering can, and Hop peeks out of the flowers', 'Shmuli and Eli run and run toward the swinging bell with their tongues out and sweating, while Hop watches from a watering can', 'Shmuli stands with his hands on his hips looking suspicious and Eli thinks with a finger on his chin, while Hop peeks over the fence and the bell hangs behind them', 'Eli points and laughs as Pita pulls the bell rope with his teeth, making the bell ring, while Hop giggles on the ground', 'Abba, Zeidy, Shmuli and Eli laugh at the table with challah, apples and carrots while Pita wearing a napkin tugs the bell rope and Hop nibbles a carrot'],
  id: 'rd-r3-6', code: 'RDG.L03.06', game: { game: 'word-tower', skill: 'RDG.L03.06' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can find what a word means from the words around it.',
  builds: 'Level 3, Lesson 5: the message of a story',
  photos: [['/pics/g1-ding-p2.webp', 'Shmuli and Eli race happily toward the swinging bell on its post, with Hop peeking out of a barrel'], ['/pics/g1-ding-p6.webp', 'Shmuli stands with his hands on his hips while Eli thinks with a finger on his chin, and the bell hangs behind them'], ['/pics/g1-ding-p7.webp', 'Pita the donkey pulls the bell rope with his teeth while Eli points and laughs']],
  hook: { label: 'The Bell Mystery', title: 'What does it mean?',
    pic: '/pics/g1-ding-cover.webp', alt: 'Shmuli and Eli run across a green meadow toward a big brass bell on a wooden post, with Zeidy at the fence and Pita beside the bell',
    lines: ['<b>A bell rings. But who rings it?</b>', 'The story has new words.', 'Today: find what a new word means.'] },
  hookb: P('What is by the barn?', CH[0], ['a big bell', 'a big clock', 'a big tree'], 0, 'It says: <b>Zeidy has a big bell</b> by the barn.', { pay: 'A bell!' }),
  warm: [
    P('What is the message?', 'Avi sees a boy fall. Avi helps him up.', ['Help others.', 'The boy is small and fast.', 'Avi can run.'], 0, 'Avi helps: <b>Help others.</b>'),
    P('Why does Eli put on a coat?', 'It is cold, so Eli puts on a coat.', ['It is cold.', 'He likes the color red.', 'It is lunch time.'], 0, 'It says: <b>It is cold</b>, so he puts it on.')
  ],
  teach: [
    { label: 'words around it', title: 'Read the words around it', text: 'Pita grazes. He munches the grass.',
      steps: [['A new word: <b>grazes</b>.', [1], 'hA'], ['The next words help: <b>munches the grass</b>.', [4, 5, 6], 'hD']],
      end: 'Read the words around a new word. They tell you what it means.' },
    { label: 'what makes sense', title: 'What makes sense?', text: 'He gives the rope a tug. Clang!',
      steps: [['What is a <b>tug</b>?', [5], 'hA'], ['He has the rope, then the bell rings. A tug is a <b>pull</b>.', [3, 7], 'hD']],
      end: 'Ask: what makes sense here?' },
    { label: 'a word you know', title: 'Put in a word you know', text: 'They puff and pant after a fast run.',
      steps: [['<b>Pant</b> is new.', [3], 'hA'], ['After a fast run, you breathe hard.', [4, 5, 6, 7], 'hD']],
      end: 'Try it: they puff and breathe hard. It makes sense! So pant means breathe hard.' }
  ],
  we: [
    P(MEAN('grazes'), CH[2], ['eats grass', 'runs fast', 'goes to sleep'], 0, 'The next words say: <b>he munches the grass</b>.', { hint: 'Read the next sentence.' }),
    T('Clang, clang! The bell rings.', ['bell', 'rings'], 'Tap 2 clue words for clang.', 'The <b>bell rings</b>: clang is the sound of a bell.', { hint: 'What makes the sound?' }),
    P(MEAN('dash'), CH[1], ['run fast', 'sit down', 'sing'], 0, 'They are so fast, they are out of breath: <b>dash</b> means run fast.', { hint: 'Look for the word fast.' }),
    W(RT, 'He takes the rope in his teeth. He gives it a tug. Clang! What is a tug?', ['Tzvi Hirsch', 'A pull. The rope is in his teeth, and the bell rings.'], ['Avi', 'A nap. Donkeys get sleepy.'], 0, 'He has the rope, and the bell rings: a tug is <b>a pull</b>.', { c: ['Avrumi', 'A snack. He is hungry.'], hint: 'What does he do with the rope?', pay: 'Tzvi Hirsch got it!' })
  ],
  levels: ['Level 1: new words in little stories', 'Level 2: new words in The Bell Mystery', 'Level 3: to, too or two?'],
  L1: [
    P(MEAN('yaps'), 'The pup yaps and yaps. It makes a lot of noise.', ['barks', 'sleeps', 'eats'], 0, 'A pup that makes noise: <b>yaps</b> means barks.'),
    P(MEAN('chilly'), 'Avi is chilly. He puts on a coat and a hat.', ['a bit cold', 'very hot', 'very hungry'], 0, 'He puts on a coat and a hat: <b>a bit cold</b>.'),
    P(MEAN('huge'), 'The box is huge. It fills the whole room!', ['very big', 'very small', 'very old'], 0, 'It fills the room: <b>very big</b>.'),
    P(MEAN('timid'), 'The pup is timid. It hides when people come near.', ['shy and afraid', 'big and loud', 'fast and strong'], 0, 'It hides: <b>shy and afraid</b>.'),
    P(MEAN('drowsy'), 'Hop is drowsy. His eyes shut, and he yawns.', ['sleepy', 'hungry', 'angry'], 0, 'Eyes shut and a yawn: <b>sleepy</b>.'),
    P(MEAN('slick'), 'The road is slick with ice. Chaim slips and falls.', ['slippery', 'dry', 'long'], 0, 'Ice, and he slips: <b>slippery</b>.'),
    P(MEAN('gobbles'), 'Naftali gobbles his soup. The bowl is empty in a flash!', ['eats fast', 'spills', 'cooks'], 0, 'Empty in a flash: <b>eats fast</b>.')
  ],
  L2: [
    P(MEAN('cross'), CH[5], ['upset', 'happy', 'sleepy'], 0, 'No one is there again, and his hands are on his hips: <b>upset</b>.'),
    P(MEAN('pant'), CH[4], ['breathe hard', 'sing a song', 'eat lunch'], 0, 'They dash back and puff: <b>breathe hard</b>.'),
    P('Zeidy is busy. What does busy mean?', CH[3], ['has a lot to do', 'is sad', 'is lost'], 0, 'He is with his plants: he <b>has a lot to do</b>.'),
    W(RT, 'Pita the donkey grazes. He munches the grass. What does munches mean?', ['Binyamin', 'Eats. Donkeys eat grass.'], ['Yehuda', 'Sings. Donkeys are loud.'], 0, 'He munches the grass: <b>eats</b>.', { c: ['Naftali', 'Sleeps. He lies on the grass.'], pay: 'Binyamin got it!' }),
    P('Out of breath. What does it mean?', CH[1], ['need air', 'need food', 'need a coat'], 0, 'They run so fast: they <b>need air</b>.'),
    P('Pita gives the rope a tug. What comes next?', CH[6], ['Clang!', 'Pita sleeps.', 'Eli eats.'], 0, 'A pull on the rope rings the bell: <b>Clang!</b>')
  ],
  L3: [
    So('Sort them.', ['to: go to a place', 'too: also, or very', 'two: the number 2'], [['Run ___ the bell.', 0], ['Pita is hungry ___.', 1], ['Pita gets ___ carrots.', 2], ['Go ___ Zeidy.', 0], ['It is ___ hot.', 1], ['I see ___ boys.', 2]], 'To a place: <b>run to, go to</b>. Also or very: <b>hungry too, too hot</b>. The number: <b>two carrots, two boys</b>.'),
    P(WF, '<b>Pita gets ___ carrots.</b>', ['two', 'to', 'too'], 0, 'A number: <b>two</b> carrots.'),
    P(WF, '<b>Pita is hungry ___!</b>', ['too', 'to', 'two'], 0, 'Also: hungry <b>too</b>.'),
    P(WF, '<b>The boys dash ___ the bell.</b>', ['to', 'too', 'two'], 0, 'To a place: <b>to</b> the bell.'),
    P(WF, '<b>The soup is ___ hot to eat.</b>', ['too', 'two', 'to'], 0, 'Very hot: <b>too</b> hot.'),
    B('Pita gets two carrots.', 'Fix it. Build it.', 'A number: <b>two</b> carrots.', ['to'], { show: fixit('Pita gets to carrots.') })
  ],
  big: { label: 'The word card', pic: '/pics/g1-ding-p8.webp', alt: 'Zeidy, Abba, Shmuli and Eli laugh at a lunch table of challah and vegetables while Pita the donkey looks on',
    lines: ['<b>Make a word card for The Bell Mystery.</b>', 'Then fix to, too and two.'],
    steps: [
      P('Pita gives the rope a tug. What is a tug?', '', ['a pull', 'a nap', 'a snack'], 0, 'The bell rings: <b>a pull</b>.', { to: 'tug: a pull' }),
      P('They puff and pant. What does pant mean?', '', ['breathe hard', 'sing a song', 'eat fast'], 0, 'After a fast run: <b>breathe hard</b>.', { to: 'pant: breathe hard' }),
      P('Pita grazes. He munches the grass. What does graze mean?', '', ['eat grass', 'roll in the grass', 'sleep in the grass'], 0, 'He munches it: <b>eat grass</b>.', { to: 'graze: eat grass' }),
      P('No one is there! Shmuli is cross. What does cross mean?', '', ['upset', 'glad', 'sleepy'], 0, 'No one is there again: <b>upset</b>.', { to: 'cross: upset' }),
      B('Pita is hungry too.', 'Fix it. Build it.', 'Also: <b>too</b>.', ['to'], { show: fixit('Pita is hungry to.') }),
      So('Sort the words.', ['means pull', 'means run', 'means eat'], [['tug', 0], ['pull', 0], ['dash', 1], ['race', 1], ['graze', 2], ['munch', 2]], 'Pull: <b>tug, pull</b>. Run: <b>dash, race</b>. Eat: <b>graze, munch</b>.')
    ] },
  oops: { who: 'Chaim', say: 'Chaim read a new word. What went wrong?', wrote: 'Chaim says: <b>grazes means runs</b>.',
    opts: ['He did not read the words around it.', 'Grazes needs a capital.', 'Runs needs an s.'], right: 0,
    why: 'The next words say: <b>He munches the grass.</b> Grazes means eats grass.', pay: 'Read around it!',
    fix: B('Grazes means eats grass.', 'Fix it. Build it.', 'He <b>munches the grass</b>: grazes means eats grass.', ['runs'], { show: fixit('Grazes means runs.') }) },
  mixed: [
    P('Who rings the bell?', CH[6], ['Pita', 'Zeidy', 'Eli'], 0, 'It says: <b>Pita</b> gives the rope a tug.'),
    P('Why do the boys run to the bell?', CH[0], ['The bell means lunch.', 'They want to ring it.', 'Zeidy has a plum for them.'], 0, 'It says: when the bell rings, <b>it is time for lunch</b>.'),
    P('What is the message?', 'Dov is sad. Avi sits with him and talks.', ['Be a good friend.', 'Dov is sad.', 'Avi can talk.'], 0, 'Avi sits with him: <b>Be a good friend.</b>'),
    P('Why is Pita at the bell?', CH[7], ['He is hungry too.', 'He is lost.', 'He is cold.'], 0, 'Zeidy says: <b>Pita is hungry too!</b>')
  ],
  check: [
    P(MEAN('dash'), CH[4], ['run fast', 'sit down', 'go to sleep'], 0, 'They dash back, then puff and pant: <b>run fast</b>.'),
    P(MEAN('timid'), 'The new boy is timid. He hides behind Abba.', ['shy', 'loud', 'tall'], 0, 'He hides: <b>shy</b>.'),
    P(WF, '<b>They go ___ lunch.</b>', ['to', 'too', 'two'], 0, 'To a place: go <b>to</b> lunch.'),
    W(RT, 'Clang, clang! The bell rings again. What is clang?', ['Dovid', 'A sound. The bell rings.'], ['Avi', 'A food. They want lunch.'], 0, 'The bell rings: <b>clang</b> is its sound.', { c: ['Chaim', 'A game. They run.'] }),
    T('The pup is soggy. It drips on the rug.', ['drips'], 'Tap the clue for soggy.', 'It <b>drips</b>: soggy means very wet.'),
    P('Pita gives the rope a tug. What is a tug?', CH[6], ['a pull', 'a push', 'a nap'], 0, 'The rope is in his teeth, and the bell rings: <b>a pull</b>.'),
    P(MEAN('slurps'), 'Avi slurps his soup. It makes a loud sound.', ['drinks with a noise', 'cooks it', 'spills it'], 0, 'A loud sound: <b>drinks with a noise</b>.'),
    P(WF, '<b>I have ___ hands.</b>', ['two', 'to', 'too'], 0, 'The number: <b>two</b> hands.'),
    P(WF, '<b>Eli is hungry ___.</b>', ['too', 'two', 'to'], 0, 'Also: <b>too</b>.'),
    P(MEAN('lugs'), 'Abba lugs a big box. It is so heavy!', ['carries', 'drops', 'opens'], 0, 'A heavy box: <b>carries</b>.'),
    B('Eli runs to the garden.', 'Fix it. Build it.', 'To a place: runs <b>to</b> the garden.', ['two'], { show: fixit('Eli runs too the garden.') }),
    P('How do you learn a new word?', '', ['Read the words around it.', 'Skip it.', 'Say it fast.'], 0, '<b>Read the words around it.</b>')
  ],
  done: { say: 'I can find what a word means!', pic: '/pics/g1-ding-p8.webp', alt: 'Zeidy, Abba, Shmuli and Eli laugh at a lunch table while Pita the donkey looks on',
    made: 'The word card', home: 'Find a new word at home. Read the words around it.' }
});
