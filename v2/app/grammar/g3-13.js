/* v2/app/grammar/g3-13.js: Grammar Level 3, Lesson 13: Compound sentences.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 16, Compound Sentences). Our own sentences.
   The rules taught: a compound sentence is two simple sentences joined with a comma and a joining word: and, but or or.
   and adds one more thing; but shows something different or a surprise; or gives a choice.
   Each part has its own subject and predicate (Eli slept, and Dov read.). A sentence with one subject part (Eli slept and snored.) is simple.
   Kept out (MISTAKES): every joining-word item has one word that fits (and: things that go together; but: a turn; or: a choice);
   every sentence is written right (a compound one shows its comma; the next lesson is about the comma); the comma is a tile he places.
   Builds on: Level 3, Lesson 12: simple sentences. Engine: gr-unit.js. Story: the backyard campout (g2-camp pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var SC = ['one simple sentence', 'a compound sentence', 'a fragment'], JW = ['and', 'but', 'or'], WJ = 'Which joining word fits best?', SQ = 'What kind of sentence is it?';
var JN = 'Join them. Use a comma and the joining word.';
GRU({
  id: 'gr-g3-13', code: 'GRAM.L03.11', game: { game: 'switch-yard', skill: 'GRAM.L03.11' },
  alt: {},
  skill: 'I can join two sentences into a compound sentence.',
  builds: 'Level 3, Lesson 12: simple sentences',
  photos: [['/pics/g2-camp-c2p4.webp', 'Dov and Shmuli shake hands in the tent while Eli sleeps under a plaid quilt'], ['/pics/g2-camp-c3p1.webp', 'Shmuli, sleepy, rubs his eyes in the tent as Hop pats his arm'], ['/pics/g2-camp-c3p4.webp', 'Dov and Shmuli look fondly at Eli, who sleeps in the tent cuddling Hop']],
  hook: { label: 'Two in one', title: 'Two in <em>one</em>',
    pic: '/pics/g2-camp-c2p4.webp', alt: 'At night in the tent, Dov and Shmuli shake hands while Eli sleeps under a plaid quilt',
    pair: [{ text: '<b>Eli slept. Dov and Shmuli made a plan.</b>' }, { text: '<b>Eli slept, but Dov and Shmuli made a plan.</b>' }], point: 'A comma and a joining word join two sentences: a compound sentence.',
    lines: ['<b>Eli slept. Dov and Shmuli made a plan.</b>', 'Two sentences, two different subjects.', 'We can join them into one big sentence!'] },
  hookb: P('Which joins them?', sh('Eli slept. Dov and Shmuli made a plan.'), ['Eli slept, but Dov and Shmuli made a plan.', 'Eli slept Dov and Shmuli made a plan.', 'Eli slept and. Dov and Shmuli made a plan.'], 0, 'A comma and a joining word: <b>Eli slept, but Dov and Shmuli made a plan.</b>', { pay: 'Joined!' }),
  warm: [
    P('What is it?', sh('Did Dov and Shmuli shake hands?'), ['a sentence', 'a fragment', 'a question'], 2, 'It asks something. It ends with a question mark: a question.'),
    B('Eli yawned and closed his eyes.', 'Join them into one simple sentence. Build it.', 'One Eli: <b>Eli yawned and closed his eyes.</b>', ['Eli'], { show: sh('Eli yawned. Eli closed his eyes.') })
  ],
  teach: [
    { label: 'compound', title: 'A <em>compound sentence</em> joins two sentences.', text: 'Eli slept, and Dov read a book.',
      steps: [['Eli slept. That is one simple sentence.', [0, 1], 'hA'], ['Dov read a book. That is another.', [4, 5, 6, 7], 'hA'], ['A comma and the word and join them.', [2, 3], 'hB']],
      end: 'Two simple sentences + a comma + a joining word = a compound sentence.' },
    { label: 'and, but, or', title: 'Pick the <em>joining word</em> that fits.', text: 'Dov wanted to stay up, but he fell asleep.',
      steps: [['And adds one more thing.', []], ['But shows a turn. He wanted to stay up. Then he fell asleep!', [6], 'hB'], ['Or gives a choice: We can sleep, or we can talk.', []]],
      end: 'And: one more thing. But: a turn. Or: a choice.' },
    { label: 'Simple or compound?', title: 'Count the <em>subjects</em>.', text: 'Eli slept and snored.',
      steps: [['Who slept? Eli. Who snored? Eli.', [0], 'hA'], ['One subject part, Eli. It has and, but it is simple.', [2], 'hB'], ['A compound sentence has two subjects that each do their own thing.', []]],
      end: 'Two subjects, each with its own predicate: compound. One subject part: simple.' }
  ],
  we: [
    P(WJ, sh('The tent was dark, ___ we were not scared.'), JW, 1, 'Dark, but not scared: a turn. <b>but</b>.', { hint: 'Is it one more thing, a turn, or a choice?' }),
    W('What kind is it? Who\'s right?', sh('Shmuli woke up and looked out.'), ['Avi', 'Compound. It has the word and in it.'], ['Dovid', 'Simple. Shmuli is the only subject.'], 1, 'One subject part, Shmuli. It is a simple sentence.', { hint: 'How many subjects?', pay: 'Dovid is right!' }),
    B('Dov packed snacks, and Shmuli packed a flashlight.', JN, 'A comma, then and: <b>Dov packed snacks, and Shmuli packed a flashlight.</b>', ['but'], { show: sh('Dov packed snacks. Shmuli packed a flashlight. (and)'), hint: 'The comma goes before and.' }),
    P(WJ, sh('We can eat now, ___ we can eat later.'), JW, 2, 'Now or later: a choice. <b>or</b>.', { hint: 'Is it a choice?' })
  ],
  levels: ['Level 1: simple or compound?', 'Level 2: pick the joining word', 'Level 3: build it'],
  L1: [
    P(SQ, sh('The sun came up, and the birds sang.'), SC, 1, 'The sun came up. The birds sang. Two subjects, each with its own predicate: compound.'),
    P(SQ, sh('Dov and Shmuli climbed the hill.'), SC, 0, 'One subject part, Dov and Shmuli. Simple.'),
    P(SQ, sh('Eli hugged Hop and fell asleep.'), SC, 0, 'One subject part, Eli. Simple.'),
    P(SQ, sh('Shmuli was tired, but Dov was wide awake.'), SC, 1, 'Two subjects, Shmuli and Dov, each with its own predicate: compound.'),
    W('What kind is it? Who\'s right?', sh('Hop ate a crumb, and the turtle ate a leaf.'), ['Naftali', 'Compound. Hop ate, and the turtle ate.'], ['Chaim', 'Simple. It is about eating the whole time.'], 0, 'Two subjects, Hop and the turtle, each with its own predicate: compound.', { c: ['Avi', 'Simple. The comma makes it one sentence.'] }),
    P(SQ, sh('After the long hike.'), SC, 2, 'Who? What happened? It does not say. A fragment.')
  ],
  L2: [
    P(WJ, sh('Dov brought cupcakes, ___ Eli brought milk.'), JW, 0, 'One more thing to bring: <b>and</b>.'),
    P(WJ, sh('The tent fell down, ___ nobody got hurt.'), JW, 1, 'It fell, but no one got hurt. A turn: <b>but</b>.'),
    P(WJ, sh('Do you want a cupcake, ___ do you want a pretzel?'), JW, 2, 'Cupcake or pretzel: a choice. <b>or</b>.'),
    P(WJ, sh('Eli wanted to stay up, ___ he fell asleep fast.'), JW, 1, 'He wanted to stay up. Then he fell asleep! A turn: <b>but</b>.'),
    P(WJ, sh('The lantern glowed, ___ the fireflies blinked.'), JW, 0, 'One more nice thing: <b>and</b>.'),
    P(WJ, sh('We can sleep in the tent, ___ we can sleep inside.'), JW, 2, 'Tent or inside: a choice. <b>or</b>.')
  ],
  L3: [
    B('Eli slept, and Hop slept too.', JN, 'A comma, then and: <b>Eli slept, and Hop slept too.</b>', ['but'], { show: sh('Eli slept. Hop slept too. (and)') }),
    B('Dov was sleepy, but Shmuli was awake.', JN, 'A comma, then but: <b>Dov was sleepy, but Shmuli was awake.</b>', ['and'], { show: sh('Dov was sleepy. Shmuli was awake. (but)') }),
    P('Which joins them right?', sh('The sky was dark. The stars came out.'), ['The sky was dark and. The stars came out.', 'The sky was dark the stars came out and.', 'The sky was dark, and the stars came out.'], 2, 'A comma, then and: <b>The sky was dark, and the stars came out.</b>'),
    B('We can go now, or we can wait.', JN, 'A comma, then or: <b>We can go now, or we can wait.</b>', ['and'], { show: sh('We can go now. We can wait. (or)') }),
    P('Which joins them right?', sh('Dov woke up. Eli kept sleeping.'), ['Dov woke up, but Eli kept sleeping.', 'Dov woke up but, Eli kept sleeping.', 'Dov woke up, Eli but kept sleeping.'], 0, 'A comma, then but: <b>Dov woke up, but Eli kept sleeping.</b>'),
    B('The sun rose, and the sky turned pink.', JN, 'A comma, then and: <b>The sun rose, and the sky turned pink.</b>', ['or'], { show: sh('The sun rose. The sky turned pink. (and)') })
  ],
  big: { label: 'Shmuli\'s morning note', pic: '/pics/g2-camp-c3p1.webp', alt: 'Shmuli, sleepy in a striped shirt, rubs his eyes in the tent as Hop pats his arm and a lantern glows',
    lines: ['<b>Shmuli\'s morning note</b> has short, choppy sentences.', 'Join each pair into a compound sentence.'],
    steps: [
      P('First: which joining word fits best?', sh('I wanted to sleep more. Dov pulled me up.'), JW, 1, 'I wanted to sleep, then I got pulled up! A turn: <b>but</b>.', { pay: 'Good ear!' }),
      B('I wanted to sleep more, but Dov pulled me up.', JN, 'A comma, then but: <b>I wanted to sleep more, but Dov pulled me up.</b>', ['and'], { from: 'I wanted to sleep more. Dov pulled me up.', to: 'I wanted to sleep more, but Dov pulled me up.', show: sh('I wanted to sleep more. Dov pulled me up. (but)') }),
      B('Hop patted my arm, and the lantern glowed.', JN, 'A comma, then and: <b>Hop patted my arm, and the lantern glowed.</b>', ['or'], { from: 'Hop patted my arm. The lantern glowed.', to: 'Hop patted my arm, and the lantern glowed.', show: sh('Hop patted my arm. The lantern glowed. (and)') }),
      B('We could wake Eli, or we could let him sleep.', JN, 'A comma, then or: <b>We could wake Eli, or we could let him sleep.</b>', ['but'], { from: 'We could wake Eli. We could let him sleep.', to: 'We could wake Eli, or we could let him sleep.', show: sh('We could wake Eli. We could let him sleep. (or)') }),
      B('Eli slept, and we watched the sun.', 'Pick the joining word. Build it.', 'And or but both work: <b>Eli slept, and we watched the sun.</b>', ['but'], { to: '*', alt: ['Eli slept, but we watched the sun.'], show: sh('Eli slept. We watched the sun.') })
    ] },
  oops: { who: 'Naftali', say: 'Naftali joined two sentences. What went wrong?', wrote: 'Naftali wrote:<br><b>The tent was cold, or we were warm.</b>',
    opts: ['Or is for a choice. Cold, then warm is a turn: but.', 'It needs a question mark.', 'It needs a period after cold.'], right: 0,
    why: 'There is no choice here. Cold, then warm: a turn. <b>The tent was cold, but we were warm.</b>', pay: 'Good thinking!',
    fix: B('The tent was cold, but we were warm.', 'Fix it. Build it.', 'A turn: <b>The tent was cold, but we were warm.</b>', ['or']) },
  mixed: [
    P('What is it?', sh('Dov and Shmuli shook hands.'), ['a sentence', 'a fragment', 'a question'], 0, 'Who? Dov and Shmuli. What happened? They shook hands. A sentence.'),
    T('Dov grabbed a pole and held it up.', ['grabbed', 'a', 'pole', 'and', 'held', 'it', 'up'], 'Tap every word of the whole predicate.', 'What did Dov do? <b>grabbed a pole and held it up</b>.'),
    P('Which is the main word of the subject?', sh('The soft plaid quilt slipped.'), ['plaid', 'quilt', 'soft'], 1, 'The thing itself is the <b>quilt</b>.')
  ],
  check: [
    P(SQ, sh('Dov read, and Eli drew a picture.'), SC, 1, 'Two subjects, each with its own predicate: compound.'),
    P(SQ, sh('Up on the hill at sunrise.'), SC, 2, 'Who? What happened? It does not say. A fragment.'),
    P(WJ, sh('The tent was small, ___ we all fit inside.'), JW, 1, 'Small, but we fit! A turn: <b>but</b>.'),
    P(WJ, sh('Shall we sing, ___ shall we tell a story?'), JW, 2, 'Sing or tell a story: a choice. <b>or</b>.'),
    B('Hop hid, and Eli looked for him.', JN, 'A comma, then and: <b>Hop hid, and Eli looked for him.</b>', ['but'], { show: sh('Hop hid. Eli looked for him. (and)') }),
    W('What kind is it? Who\'s right?', sh('Eli laughed and clapped.'), ['Dovid', 'Simple. Eli is the only subject.'], ['Avi', 'Compound. It has two actions in it.'], 0, 'One subject part, Eli. Simple.', { c: ['Chaim', 'Compound. It needs a comma before and.'] }),
    P(WJ, sh('Abba made cocoa, ___ we drank it all.'), JW, 0, 'One more thing that happened: <b>and</b>.'),
    B('Dov wanted to sleep, but Shmuli talked.', JN, 'A comma, then but: <b>Dov wanted to sleep, but Shmuli talked.</b>', ['and'], { show: sh('Dov wanted to sleep. Shmuli talked. (but)') }),
    P(SQ, sh('The birds sang, but Eli kept sleeping.'), SC, 1, 'Two subjects, each with its own predicate: compound.'),
    P('Which joins them right?', sh('We can walk. We can run.'), ['We can walk or, we can run.', 'We can walk, or we can run.', 'We can walk, we or can run.'], 1, 'A comma, then or: <b>We can walk, or we can run.</b>'),
    P(SQ, sh('Hop sniffed the crumbs and ate them.'), SC, 0, 'One subject part, Hop. Simple.'),
    B('The sky was gray, but the sun came out.', JN, 'A comma, then but: <b>The sky was gray, but the sun came out.</b>', ['or'], { show: sh('The sky was gray. The sun came out. (but)') })
  ],
  done: { say: 'I can build compound sentences!', pic: '/pics/g2-camp-c3p4.webp', alt: 'Dov and Shmuli look fondly at Eli, who sleeps in the tent cuddling Hop under a quilt',
    made: 'Shmuli\'s morning note, joined', home: 'Say a compound sentence about your morning with and, but or or.' }
});
