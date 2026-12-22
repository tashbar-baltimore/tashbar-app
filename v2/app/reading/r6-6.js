/* v2/app/reading/r6-6.js: Reading Level 6, Lesson 6: Unknown words: guess from the words around them (RDG.L06.06). Seat RD2.
   SOURCE: her Context Words booklet (DAFI1EvI57A) and canva.md section 4 (Reading routines). The story "The Missing Siddur" is our
   own: Eli loses the siddur his Zeidy gave him; the gabbai, Reb Hillel, finds it in the crammed lost-and-found box.
   Rules taught (her routine): 1. find the hard word; 2. read the words and sentences around it; 3. find the clue words (a word
   that means the same, an opposite, examples, or what someone does); 4. guess the meaning; 5. put your meaning back in the
   sentence: does it make sense?
   Hard words, each with its clue in the text: precious (a gift from Zeidy, would not trade it for anything), vanished (it was
   gone), crammed (not one more thing could fit), pristine (not torn or worn at all), dejected (head down, did not say a word),
   grateful (thank you so much); in the big step misplace (kept it on his shelf) and diligent (checked the box every single day).
   Two-right test: every meaning pick has one choice that fits the clue; the wrong meanings are the opposite or not in the text;
   "which word fits" picks use the six story words, and each sentence's clue fits only one of them.
   Who's right?: Binyamin (we; Avi, Dovid wrong), Dovid (L2), Yehuda (big), Naftali (check); oops Avrumi.
   Builds on: Level 6, Lesson 5 (a nonfiction connection: Why Salt Melts Ice). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WF = 'Which word fits?';
var S = [
  'On Sunday, Eli could not find his siddur. It was a gift from his Zeidy, so it was precious to him. He would not trade it for anything.',
  'Eli searched everywhere. He looked under his bed, in his backpack and in the car. Still, the siddur had vanished. It was gone, and no one knew where.',
  'At shul, Reb Hillel the gabbai pointed to a big box. It was crammed with things: hats, gloves, a scarf and three umbrellas. Not one more thing could fit.',
  'Eli dug through the box. At the bottom, he found a blue siddur! But his siddur had a torn corner. This one was pristine, not torn or worn at all.',
  'It was not his. Eli felt dejected. He sat on the bench with his head down and did not say a word.',
  'Then Reb Hillel reached deep into the box. He lifted out a dark blue siddur with a torn corner. “I am so grateful!” Eli said. “Thank you so much!”'
];
RDU({
  pages: S, pics: ['/pics/read-comp-lost-siddur.webp','/pics/read-comp-lost-siddur.webp','/pics/read-comp-lost-siddur.webp','/pics/old-shul-interior-wooden-benches.webp','/pics/old-shul-interior-wooden-benches.webp','/pics/old-shul-interior-wooden-benches.webp'],
  id: 'rd-r6-6', code: 'RDG.L06.06', game: { game: 'word-tower', skill: 'RDG.L06.06' }, shufPicks: true, per: 5,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can figure out a hard word from the words around it.',
  builds: 'Level 6, Lesson 5: a nonfiction connection (Why Salt Melts Ice)',
  photos: [['/pics/old-shul-interior-wooden-benches.webp', 'Inside an old shul: rows of wooden benches, white pillars and a balcony all around']],
  hook: { label: 'The Missing Siddur', title: 'A word you do not know',
    pic: '/pics/read-comp-lost-siddur.webp', alt: 'In a shul lobby an older man with a white beard lifts a dark blue siddur out of a lost-and-found box for a happy boy',
    lines: ['<b>Eli felt dejected. He sat with his head down.</b>', 'What is dejected? The words around it tell you.', 'Today: be a word detective.'] },
  hookb: P('Why did Eli want his siddur so much?', S[0], ['It was a gift from his Zeidy.', 'It had very big letters.', 'He needed it for a test.'], 0, 'The story says: <b>a gift from his Zeidy</b>.', { pay: 'A gift from Zeidy!' }),
  warm: [
    P('What does nonfiction give you?', '', ['true facts you can check', 'a made-up story about a boy', 'only pictures'], 0, 'Nonfiction gives <b>true facts</b>.'),
    P('Which fact explains it?', 'Story: Shmuli spread salt, and the ice on the steps melted.', ['Salt water freezes at a lower temperature.', 'Sand gives shoes something rough to grip.', 'Snow is white and soft when it falls.'], 0, 'Salt water must get <b>colder</b> to freeze.')
  ],
  teach: [
    { label: 'clue words', title: 'The words around it are clues', text: 'The siddur had vanished. It was gone.',
      steps: [['A hard word: <b>vanished</b>.', [3], 'hA'], ['The next sentence has a clue: <b>gone</b>.', [7], 'hD'], ['So vanished means <b>gone</b>.', [3], 'hA']],
      end: 'Read the words and sentences around a hard word. Look for clues.' },
    { label: 'an opposite', title: 'A clue can be an opposite', text: 'This one was pristine, not torn or worn at all.',
      steps: [['A hard word: <b>pristine</b>.', [3], 'hA'], ['<b>not torn or worn</b>: the clue tells what it is not.', [5, 6, 7, 8], 'hD']],
      end: 'Pristine means like new. Clues can be the same, an opposite, examples, or what someone does.' },
    { label: 'put it back', title: 'Guess, then put it back', text: 'Eli felt dejected and sat with his head down.',
      steps: [['What he does is the clue: <b>head down</b>.', [7, 8], 'hD'], ['Guess: dejected means <b>sad</b>.', [2], 'hA'], ['Put it back: Eli felt sad. It makes sense!', [0, 1], 'hA']],
      end: 'Find the clues, guess, then put your meaning back in the sentence.' }
  ],
  we: [
    T(S[1], ['gone'], 'Tap the clue word for vanished.', 'It was <b>gone</b>: vanished means gone.', { hint: 'Look in the last sentence.' }),
    P('What does crammed mean?', S[2], ['packed very full', 'empty and clean', 'full of holes'], 0, 'Not one more thing could fit: <b>packed very full</b>.', { hint: 'Read the last sentence.' }),
    W(RT, S[4] + ' What does dejected mean?', ['Binyamin', 'Sad. He sat with his head down.'], ['Avi', 'Happy. He found a siddur.'], 0, 'Binyamin is right: his head was down, so dejected means <b>sad</b>.', { c: ['Dovid', 'Angry. He did not say a word.'], hint: 'What does he do with his head?', pay: 'Binyamin used the clue!' }),
    P('Which meaning makes sense here?', 'The siddur was <b>precious</b> to him. He would not trade it for anything.', ['very dear', 'very heavy', 'very easy to lose'], 0, 'He would not trade it for anything: <b>very dear</b>.', { hint: 'Put each one back in the sentence.' })
  ],
  levels: ['Level 1: find the clues', 'Level 2: The Missing Siddur', 'Level 3: put it back'],
  L1: [
    P('Which words are the clue to vanished?', 'Still, the siddur had vanished. It was gone, and no one knew where.', ['It was gone', 'Still, the siddur had', 'the siddur'], 0, 'The clue: <b>it was gone</b>.'),
    T('The box was crammed with things: hats, gloves, a scarf and three umbrellas.', ['hats', 'gloves', 'scarf', 'umbrellas'], 'Tap the four things in the box.', 'The examples: <b>hats, gloves, a scarf, umbrellas</b>.'),
    P('What does the clue tell you?', 'This one was pristine, not torn or worn at all.', ['Pristine is the opposite of torn.', 'Pristine means torn.', 'Pristine is the name of a dark color.'], 0, '<b>Not torn</b>: pristine is the opposite.'),
    P('Where do you look for clue words?', '', ['in the sentences around the word', 'only in the title of the book', 'only in the pictures on the cover'], 0, 'Clues are <b>around the word</b>.'),
    P('What does sturdy mean?', 'The old bench was sturdy. Ten boys sat on it, and it did not even creak.', ['strong', 'about to break', 'short'], 0, 'Ten boys, and no creak: <b>strong</b>.'),
    P('What does weary mean?', 'Reb Hillel was weary. He yawned and rubbed his eyes.', ['tired', 'angry', 'hungry'], 0, 'He yawned: <b>tired</b>.'),
    P('Which word do the clues explain?', 'The siddur was tattered. Its cover was torn, and its pages were loose.', ['tattered', 'Its cover', 'its pages'], 0, 'Torn and loose explain <b>tattered</b>.')
  ],
  L2: [
    P('What does precious mean here?', S[0], ['very dear to him', 'very small', 'very new'], 0, 'He would not trade it: <b>very dear</b>.'),
    P('What does vanished mean?', S[1], ['gone', 'found', 'opened'], 0, 'It was <b>gone</b>.'),
    P('What does crammed mean?', S[2], ['packed very full', 'half empty', 'very old'], 0, 'Not one more thing could fit: <b>packed very full</b>.'),
    P('What does pristine mean?', S[3], ['like new, with no marks', 'torn at the corner', 'dark blue'], 0, 'Not torn or worn at all: <b>like new</b>.'),
    W(RT, S[4] + ' Which clue shows how Eli felt?', ['Dovid', 'He sat with his head down.'], ['Naftali', 'He sat on the bench.'], 0, 'Dovid is right: <b>his head was down</b>.', { c: ['Chaim', 'It was Sunday.'], pay: 'Dovid found the clue!' }),
    P('What does grateful mean?', S[5], ['thankful', 'sorry', 'scared'], 0, 'Thank you so much: <b>thankful</b>.'),
    P('How did Eli get his siddur back?', S[5], ['Reb Hillel lifted it out of the box.', 'He found it under his bed.', 'His Zeidy brought it.'], 0, 'Reb Hillel <b>lifted it out of the box</b>.')
  ],
  L3: [
    P(WF, '<b>The shelf was ___: books, cups and a lamp were squeezed on it.</b>', ['crammed', 'pristine', 'grateful'], 0, 'Squeezed on it: <b>crammed</b>.'),
    P(WF, '<b>My new shoes were ___, with not one scratch.</b>', ['pristine', 'crammed', 'dejected'], 0, 'Not one scratch: <b>pristine</b>.'),
    P(WF, '<b>We lost the game. The team felt ___ and walked off slowly.</b>', ['dejected', 'grateful', 'pristine'], 0, 'Lost and slow: <b>dejected</b>.'),
    P(WF, '<b>Say thank you, and show that you are ___.</b>', ['grateful', 'vanished', 'crammed'], 0, 'Thank you: <b>grateful</b>.'),
    P(WF, '<b>The rabbit ran into its hole and ___ from sight.</b>', ['vanished', 'grateful', 'crammed'], 0, 'From sight: <b>vanished</b>.'),
    P(WF, '<b>This old letter from Zeidy is ___ to me. I keep it safe.</b>', ['precious', 'dejected', 'vanished'], 0, 'I keep it safe: <b>precious</b>.')
  ],
  big: { label: 'My word detective card', pic: '/pics/read-comp-lost-siddur.webp', alt: 'In a shul lobby an older man with a white beard lifts a dark blue siddur out of a lost-and-found box for a happy boy',
    lines: ['<b>That night: two hard words.</b>', 'Eli did not want to misplace his siddur again, so he kept it on his shelf. He thought of Reb Hillel, who was so diligent: he checked the box every single day.'],
    steps: [
      P('Hard word 1: misplace. Which clue is near it?', '', ['so he kept it on his shelf', 'He thought of Reb Hillel, who was so diligent', 'he checked the box every single day'], 0, 'He kept it <b>on his shelf</b>, so it would not get lost.', { to: 'misplace: clue, he kept it on his shelf.', pay: 'On the card!' }),
      P('Guess: what does misplace mean?', '', ['to lose', 'to keep it safe', 'to read'], 0, 'He kept it safe so he would not <b>lose</b> it.', { to: 'misplace: to lose' }),
      B('Eli did not want to lose his siddur again.', 'Put your meaning back. Build it.', 'It makes sense: <b>he did not want to lose it</b>.', ['keep'], { from: 'Eli did not want to misplace his siddur again.', to: 'Eli did not want to lose his siddur again. It makes sense!' }),
      P('Hard word 2: diligent. Which clue explains it?', '', ['he checked the box every single day', 'Eli did not want to misplace his siddur', 'That night'], 0, 'Every single day: <b>he works hard</b>.', { to: 'diligent: clue, he checked the box every single day.' }),
      W(RT, 'Put a meaning back. <b>Reb Hillel was so ___.</b> Which one makes sense?', ['Yehuda', 'hard-working: he checked every day'], ['Avrumi', 'lazy: he sat all day'], 0, 'Yehuda is right: he checked every day, so diligent means <b>hard-working</b>.', { c: ['Binyamin', 'lost: he could not find the box'], to: 'diligent: hard-working and careful' })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi has an answer. What went wrong?', wrote: 'Avrumi says: <b>Crammed means empty.</b>',
    opts: ['Not one more thing could fit, so crammed means packed full.', 'Crammed needs a capital letter.', 'Nothing. It is right.'], right: 0,
    why: 'The clue: <b>not one more thing could fit</b>. Crammed means packed very full.', pay: 'Use the clue!',
    fix: B('Crammed means packed very full.', 'Fix it. Build it.', 'The clue: not one more thing could fit. <b>Packed very full</b>.', ['empty'], { show: fixit('Crammed means empty.') }) },
  mixed: [
    P('Which line is a fact you can check?', '', ['Plain water freezes at 32 degrees.', 'Eli felt dejected on the bench.', 'Reb Hillel smiled at Eli and gave him the siddur.'], 0, 'A thermometer can check it: <b>32 degrees</b>.'),
    P('Which line shows, not tells?', '', ['He sat with his head down and said nothing.', 'He was very, very sad that whole Sunday morning.', 'He was sad.'], 0, 'You <b>see</b> his head down.'),
    P('Which kind of beginning is it?', 'Eli ran down the stairs, two at a time.', ['an action', 'a question', 'someone talking'], 0, 'He runs: <b>an action</b>.'),
    P('What does unhappy mean?', '<b>unhappy</b>', ['not happy', 'happy again', 'full of happy'], 0, 'Un means not: <b>not happy</b>.')
  ],
  check: [
    P('Stuck on a word? What do you do?', '', ['Look for clue words around it.', 'Skip that whole page and go on to the next one.', 'Read only the title.'], 0, 'Look for <b>clue words</b> around it.'),
    P('What does vanished mean?', 'The cat ran under the porch and vanished. We could not see it anymore.', ['disappeared', 'jumped up on the roof', 'slept'], 0, 'We could not see it: <b>disappeared</b>.'),
    P('What does crammed mean?', 'His backpack was crammed with books. The zipper would not close.', ['packed very full', 'wet from the rain', 'empty'], 0, 'The zipper would not close: <b>packed very full</b>.'),
    P('Which words are the clue to spotless?', 'The room was spotless. There was not one crumb or speck of dust.', ['not one crumb or speck of dust', 'The room was', 'There was'], 0, 'The clue: <b>not one crumb or speck of dust</b>.'),
    W(RT, 'Moshe was famished. He ate three sandwiches and a bowl of soup. What does famished mean?', ['Naftali', 'very hungry'], ['Avi', 'very tired'], 0, 'Naftali is right: he ate a lot, so famished means <b>very hungry</b>.', { c: ['Yehuda', 'very cold'] }),
    P('What does pristine mean?', '<b>pristine</b>: not torn or worn at all', ['like new', 'very old and dusty', 'torn'], 0, 'Not torn or worn: <b>like new</b>.'),
    P(WF, '<b>He was ___ for the gift and said thank you.</b>', ['grateful', 'dejected', 'crammed'], 0, 'Thank you: <b>grateful</b>.'),
    P('What does dejected mean?', 'Shimon felt dejected. His shoulders drooped, and he stared at the floor.', ['sad', 'excited', 'proud'], 0, 'Drooped shoulders, eyes on the floor: <b>sad</b>.'),
    P('Which clue shows the watch was precious?', 'Zeidy\'s watch was precious to him. He never took it off.', ['He never took it off.', 'Zeidy\'s watch was precious', 'to him'], 0, 'He never took it off: <b>very dear</b>.'),
    B('The box was packed very full.', 'Put the meaning back. Build it.', 'Crammed means <b>packed very full</b>.', ['empty'], { show: '<p class="spsent">The box was crammed.</p>' }),
    P('What is the last step?', '', ['Put your meaning back in the sentence.', 'Find the hard word in the sentence first.', 'Look for clue words.'], 0, 'Last: <b>put it back</b> and see if it makes sense.'),
    P('What does diligent mean?', 'Chaim was diligent. He did his homework first and checked every answer.', ['hard-working and careful', 'lazy', 'late for school every day'], 0, 'Homework first, every answer checked: <b>hard-working and careful</b>.')
  ],
  done: { say: 'I can find what a hard word means!', pic: '/pics/lang-gram-siddur-shelf.webp', alt: 'A neat wooden classroom shelf of matching siddurim and velvet tefillin bags in cubbies; one boy puts his siddur back while another reads a small blue booklet; morning light',
    made: 'My word detective card', home: 'Find a hard word in a book at home. Show someone its clue words.' }
});
