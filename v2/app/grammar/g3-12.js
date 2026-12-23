/* v2/app/grammar/g3-12.js: Grammar Level 3, Lesson 12: Simple sentences.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 15, Simple Sentences). Our own sentences.
   The rules taught: a simple sentence has one subject part and one predicate part, and tells a whole thought.
   The subject part may have two names joined with and, and the predicate part may have two actions joined with and: it is still simple.
   Two sentences joined (Dov slept, and Eli read.) have two subjects that each do their own thing: not simple (the next lesson).
   Kept out (MISTAKES): every card is written right, so a fragment shows its period too; joined sentences show their comma, as they must be written,
   and most "which kind" items are simple ones with two-part subjects or predicates, so a boy has to count the parts, not look for and.
   Builds on: Level 3, Lesson 11: compound predicates. Engine: gr-unit.js. Story: the backyard campout (g2-camp pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var SB = ['Simple sentence', 'Two joined', 'Fragment'], MS = ['Subject part', 'Predicate part'], K3 = ['a simple sentence', 'two joined sentences', 'a fragment'];
var WK = 'What is it?', TS = 'Tap every word of the subject part.';
GRU({
  id: 'gr-g3-12', code: 'GRAM.L03.10', game: { game: 'switch-yard', skill: 'GRAM.L03.10' },
  alt: { 'Dov and Eli ate cupcakes.': ['Eli and Dov ate cupcakes.'], 'Dov and Shmuli watched the sun.': ['Shmuli and Dov watched the sun.'], 'Eli and Hop slept.': ['Eli and Abba slept.', 'Eli and Dov slept.', 'Hop and Eli slept.', 'Hop and Abba slept.', 'Hop and Dov slept.', 'Abba and Eli slept.', 'Abba and Hop slept.', 'Abba and Dov slept.', 'Dov and Eli slept.', 'Dov and Hop slept.', 'Dov and Abba slept.'] },
  notRight: { 'Eli smiled and woke up.': 'he woke up first, then he smiled', 'The boys went home and packed up.': 'they packed up first, then went home', 'We sat down and climbed the hill.': 'we climbed first, then sat down', 'Shmuli looked out and sat up.': 'he sat up first, then looked out' },   /* GR23-REPLAY 2026-12-22: two-right check */
  skill: 'I can tell a simple sentence.',
  builds: 'Level 3, Lesson 11: compound predicates',
  photos: [['/pics/g2-camp-c3p3.webp', 'Shmuli and Dov sit on a hill and watch the sun rise over red-roofed houses'], ['/pics/g2-camp-c1p1.webp', 'Dov with a backpack tells Shmuli about his campout plan at the front door'], ['/pics/g2-camp-c3p2.webp', 'Dov and Shmuli tiptoe out of the tent at sunrise toward a hillside village']],
  hook: { label: 'Two parts', title: 'Two <em>parts</em>',
    pic: '/pics/g2-camp-c3p3.webp', alt: 'Shmuli and Dov sit on a hill and watch the sun rise over red-roofed houses',
    pair: [{ text: '<b>Shmuli</b> watched the sunrise.' }, { text: '<b>Shmuli and Dov</b> watched the sunrise.' }], point: 'One subject part, one predicate part: a simple sentence. Two names can share one part.',
    lines: ['<b>Shmuli and Dov watched the sunrise.</b>', 'Two boys. Is that two sentences?', 'No! It is one simple sentence.'] },
  hookb: P('Who watched the sunrise?', sh('Shmuli and Dov watched the sunrise.'), ['just Shmuli by himself', 'Shmuli and Dov', 'only Dov'], 1, 'Both boys: <b>Shmuli and Dov</b>. That is one subject part.', { pay: 'Both of them!' }),
  warm: [
    P('How many predicates?', sh('Dov woke up and stretched.'), ['just one predicate', 'two predicates', 'no predicate at all'], 1, 'Dov did two things: <b>woke up</b> and <b>stretched</b>.'),
    B('Eli yawned and fell asleep.', 'Join them into one sentence. Build it.', 'One Eli: <b>Eli yawned and fell asleep.</b>', ['Eli'], { show: sh('Eli yawned. Eli fell asleep.') })
  ],
  teach: [
    { label: 'simple sentence', title: 'A <em>simple sentence</em> has two parts.', text: 'Dov packed a big bag.',
      steps: [['The subject part: Dov.', [0], 'hA'], ['The predicate part: packed a big bag.', [1, 2, 3, 4], 'hB'], ['One subject part, one predicate part. A simple sentence.', []]],
      end: 'A simple sentence has one subject part and one predicate part.' },
    { label: 'two names', title: 'Two names can share <em>one</em> part.', text: 'Shmuli and Dov watched the sunrise.',
      steps: [['Who watched? Shmuli and Dov.', [0, 1, 2], 'hA'], ['They did one thing together.', [3, 4, 5], 'hB'], ['It is still one subject part. Still simple.', []]],
      end: 'And can join two names in the subject part. Still simple.' },
    { label: 'two actions', title: 'Two actions can share <em>one</em> part.', text: 'Dov woke up and looked out.',
      steps: [['The subject part: Dov.', [0], 'hA'], ['The predicate part: woke up and looked out.', [1, 2, 3, 4, 5], 'hB'], ['One Dov, one predicate part. Still simple.', []], ['Not simple: Dov slept, and Eli read. Two subjects, each with its own predicate. Two sentences joined.', []]],
      end: 'Two actions, one subject part: simple. Two subjects that each do their own thing: two sentences joined.' }
  ],
  we: [
    So('Sort the parts.', MS, [['Shmuli and Eli', 0], ['packed and left', 1], ['the boys', 0], ['laughed at Hop', 1]], 'Subject parts: <b>Shmuli and Eli, the boys</b>.', { hint: 'Who? Or what did they do?' }),
    W('Simple or not? Who\'s right?', sh('Dov and Eli ate cupcakes.'), ['Dovid', 'Not simple. It has two boys in it, Dov and Eli.'], ['Chaim', 'Simple. Dov and Eli is one subject part.'], 1, 'Two names, one subject part, one predicate part: a simple sentence.', { hint: 'Count the parts, not the names.', pay: 'Chaim is right!' }),
    T('Dov and his Abba fixed the tent.', ['Dov', 'and', 'his', 'Abba'], TS, 'Who fixed it? <b>Dov and his Abba</b>.', { hint: 'Who fixed it? Take every word.' }),
    P(WK, sh('Eli hugged Hop and fell asleep.'), K3, 0, 'One subject part, Eli. One predicate part, hugged Hop and fell asleep. Simple.', { hint: 'Who? What did he do?' })
  ],
  levels: ['Level 1: find the two parts', 'Level 2: what is it?', 'Level 3: build a simple sentence'],
  L1: [
    So('Sort the parts.', MS, [['Dov and Shmuli', 0], ['tiptoed out', 1], ['Hop', 0], ['peeked and hid', 1]], 'Subject parts: <b>Dov and Shmuli, Hop</b>.'),
    T('The sun and the sky turned pink.', ['sun', 'and', 'sky', 'The', 'the'], TS, 'What turned pink? <b>The sun and the sky</b>.'),
    So('Sort the parts.', MS, [['my brother', 0], ['woke up early', 1], ['Abba and Eli', 0], ['slept late', 1]], 'Subject parts: <b>my brother, Abba and Eli</b>.'),
    T('Eli and Hop slept late.', ['Eli', 'and', 'Hop'], TS, 'Who slept late? <b>Eli and Hop</b>.'),
    P('Which is the predicate part?', sh('Shmuli sat up and rubbed his eyes.'), ['Shmuli sat up and rubbed his eyes', 'sat up and rubbed his eyes', 'rubbed his eyes'], 1, 'Every word after the subject: <b>sat up and rubbed his eyes</b>.'),
    P('Which is the subject part?', sh('Dov and Shmuli ran up the hill.'), ['Dov', 'Dov and Shmuli', 'Dov and Shmuli ran up'], 1, 'Who ran? <b>Dov and Shmuli</b>, both.')
  ],
  L2: [   /* GR-FIX 2026-12-22 (S1): he sorts the lines onto their piles instead of picking a label */
    So('Sort each line.', SB, [['Dov and Shmuli climbed the hill.', 0], ['Up the big green hill.', 2], ['Shmuli woke up, and Dov woke up too.', 1]], '<b>Dov and Shmuli climbed the hill.</b> One subject part, one predicate part: simple. <b>Up the big green hill.</b> Who? What happened? A fragment. <b>Shmuli woke up, and Dov woke up too.</b> Two sentences joined.'),
    So('Sort each line.', SB, [['The sun rose and lit the houses.', 0], ['Eli packed, and Abba drove.', 1], ['Under the tall trees.', 2]], '<b>The sun rose and lit the houses.</b> One subject part, the sun: simple. <b>Eli packed, and Abba drove.</b> Two sentences joined. <b>Under the tall trees.</b> A fragment.'),
    So('Sort each line.', SB, [['Hop and the turtle watched us.', 0], ['The fire was warm, but the wind was cold.', 1], ['Shmuli and his big brother.', 2]], '<b>Hop and the turtle watched us.</b> One subject part: simple. <b>The fire was warm, but the wind was cold.</b> Two sentences joined. <b>Shmuli and his big brother.</b> What did they do? A fragment.'),
    So('Sort each line.', SB, [['Dov found sticks for the fire.', 0], ['We hiked all day, so we slept well.', 1], ['Ran down to the lake.', 2]], '<b>Dov found sticks for the fire.</b> Simple. <b>We hiked all day, so we slept well.</b> Two sentences joined. <b>Ran down to the lake.</b> Who ran? A fragment.'),
    W('Simple or not? Who\'s right?', sh('Eli slept and snored.'), ['Naftali', 'Simple. Eli did two things in one part.'], ['Chaim', 'Not simple. It has the word and, so it is two.'], 0, 'One subject part, Eli. One predicate part, slept and snored. Simple. The word and does not make two sentences.', { c: ['Yossi', 'A fragment. It has no subject.'] }),
    P(WK, sh('Hop and the turtle watched us.'), K3, 0, 'One subject part, Hop and the turtle. Simple.')
  ],
  L3: [
    B('Dov and Shmuli watched the sun.', 'Join them into one simple sentence. Build it.', 'Two names, one subject part: <b>Dov and Shmuli watched the sun.</b>', ['watched'], { show: sh('Dov watched the sun. Shmuli watched the sun.') }),
    B('Eli woke up and smiled.', 'Join them into one simple sentence. Build it.', 'One Eli, two actions: <b>Eli woke up and smiled.</b>', ['Eli'], { show: sh('Eli woke up. Eli smiled.') }),
    P('Which is a simple sentence?', '', ['On top of the hill.', 'The boys sat on top of the hill.', 'Sat on top of the hill with the boys.'], 1, '<b>The boys sat on top of the hill.</b> has a subject part and a predicate part.'),
    B('Hop and the turtle ate crumbs.', 'Join them into one simple sentence. Build it.', 'Two names, one subject part: <b>Hop and the turtle ate crumbs.</b>', ['ate'], { show: sh('Hop ate crumbs. The turtle ate crumbs.') }),
    P('Which is a simple sentence?', '', ['Abba and Dov fixed the tent.', 'Fixed the tent and laughed at it all.', 'The tent in the yard.'], 0, '<b>Abba and Dov fixed the tent.</b> has both parts.'),
    B('The boys packed up and went home.', 'Join them into one simple sentence. Build it.', 'One subject part, two actions: <b>The boys packed up and went home.</b>', ['boys'], { show: sh('The boys packed up. The boys went home.') })
  ],
  big: { label: 'The sunrise page', pic: '/pics/g2-camp-c3p2.webp', alt: 'Dov and Shmuli tiptoe out of the tent at sunrise toward a hillside village',
    lines: ['<b>Dov\'s sunrise page</b> is choppy.', 'Make each pair one simple sentence.'],
    steps: [
      So('First, sort the parts of Dov\'s story.', MS, [['Shmuli and I', 0], ['tiptoed out', 1], ['the sky', 0], ['turned pink and gold', 1]], 'Subject parts: <b>Shmuli and I, the sky</b>.', { pay: 'All four!' }),
      B('Shmuli and I tiptoed out.', 'Join them into one simple sentence. Build it.', 'Two names, one subject part: <b>Shmuli and I tiptoed out.</b>', ['tiptoed'], { from: 'Shmuli tiptoed out. I tiptoed out.', to: 'Shmuli and I tiptoed out.', show: sh('Shmuli tiptoed out. I tiptoed out.') }),
      B('We climbed the hill and sat down.', 'Join them into one simple sentence. Build it.', 'One subject part, two actions: <b>We climbed the hill and sat down.</b>', ['We'], { from: 'We climbed the hill. We sat down.', to: 'We climbed the hill and sat down.', show: sh('We climbed the hill. We sat down.') }),
      B('The sky turned pink and gold.', 'Join them into one simple sentence. Build it.', 'One subject part: <b>The sky turned pink and gold.</b>', ['turned', 'sky'], { from: 'The sky turned pink. The sky turned gold.', to: 'The sky turned pink and gold.', show: sh('The sky turned pink. The sky turned gold.') }),
      B('Eli and Hop slept.', 'Pick who slept. Build a simple sentence.', 'Any two work: <b>Eli and Hop slept.</b>', ['Abba', 'Dov'], { to: '*', show: sh('___ and ___ slept.') })
    ] },
  oops: { who: 'Dovid', say: 'Dovid sorted a sentence. What went wrong?', wrote: '<b>Dov and Eli ate cupcakes.</b><br>Dovid said: <b>two sentences joined</b>',
    opts: ['Dov and Eli is one subject part. It is simple.', 'It is a fragment.', 'It needs a comma after Dov.'], right: 0,
    why: 'Two names can share one subject part. One subject part, one predicate part: a simple sentence.', pay: 'Good counting!',
    fix: P(WK, sh('Dov and Eli ate cupcakes.'), K3, 0, 'One subject part, one predicate part: a simple sentence.') },
  mixed: [
    T('Abba hurried over and fixed the tent.', ['hurried', 'over', 'and', 'fixed', 'the', 'tent'], 'Tap every word of the whole predicate.', 'What did Abba do? <b>hurried over and fixed the tent</b>.'),
    P('Which is the subject?', sh('Is the tent dry?'), ['dry', 'the tent', 'is the tent'], 1, 'Tell it: The tent is dry. The subject is <b>the tent</b>.'),
    P('Which end mark fits?', '<p class="spsent">Abba says it softly:<br><b>Zip up the tent___</b></p>', ['.', '?', '!'], 0, 'He says it softly. A calm command: a period.')
  ],
  check: [
    P(WK, sh('Shmuli and Eli packed the bags.'), K3, 0, 'One subject part, one predicate part. Simple.'),
    P(WK, sh('Under the warm quilt.'), K3, 2, 'Who? What happened? It does not say. A fragment.'),
    So('Sort the parts.', MS, [['Dov and I', 0], ['woke up early', 1], ['the turtle', 0], ['sat and waited', 1]], 'Subject parts: <b>Dov and I, the turtle</b>.'),
    P(WK, sh('Eli slept, and Dov read a book.'), K3, 1, 'Eli slept. Dov read a book. Each has its own subject and predicate: two sentences joined.'),
    B('Dov and Eli ate cupcakes.', 'Join them into one simple sentence. Build it.', 'Two names, one subject part: <b>Dov and Eli ate cupcakes.</b>', ['ate'], { show: sh('Dov ate cupcakes. Eli ate cupcakes.') }),
    W('Simple or not? Who\'s right?', sh('Hop hopped and hid.'), ['Dovid', 'Not simple. Hop did two things, hopped and hid.'], ['Avi', 'Simple. One subject part, one predicate part.'], 1, 'One Hop, one predicate part with two actions. Simple.', { c: ['Chaim', 'Not simple. It needs a comma before and.'] }),
    T('The lantern and the flashlight glowed.', ['lantern', 'and', 'flashlight', 'The', 'the'], TS, 'What glowed? <b>The lantern and the flashlight</b>.'),
    P(WK, sh('The sun rose over the houses.'), K3, 0, 'One subject part, one predicate part. Simple.'),
    B('Shmuli sat up and looked out.', 'Join them into one simple sentence. Build it.', 'One Shmuli, two actions: <b>Shmuli sat up and looked out.</b>', ['Shmuli'], { show: sh('Shmuli sat up. Shmuli looked out.') }),
    P('Which is a simple sentence?', '', ['Ran up the hill fast.', 'Up the hill so fast.', 'Dov ran up the hill.'], 2, '<b>Dov ran up the hill.</b> has both parts.'),
    P('Which is the predicate part?', sh('Abba smiled and waved.'), ['Abba smiled and waved', 'smiled and waved', 'waved'], 1, 'Every word after the subject: <b>smiled and waved</b>.'),
    P(WK, sh('Dov and Shmuli shook hands.'), K3, 0, 'One subject part, one predicate part. Simple.')
  ],
  done: { say: 'I can tell a simple sentence!', pic: '/pics/g2-camp-c1p1.webp', alt: 'Dov with a backpack and a rolled sleeping mat tells Shmuli about his campout plan',
    made: 'Dov\'s sunrise page, smooth and simple', home: 'Say one simple sentence about two people in your family doing the same thing.' }
});
