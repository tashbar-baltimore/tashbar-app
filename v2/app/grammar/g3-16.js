/* v2/app/grammar/g3-16.js: Grammar Level 3, Lesson 16: Concrete and abstract nouns.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 20, Concrete and abstract nouns). Our own sentences.
   The rules taught: a concrete noun names something you can see or touch (Eli, turtle, pond). An abstract noun names a feeling or an idea:
   you cannot see it or touch it (joy, kindness, courage). The test: can you put it in a box? Yes: concrete. No: abstract.
   Kept out (MISTAKES): no nouns you only hear or smell (sound, music, smell), so "see or touch" always decides; no time words (day, week);
   an abstract word is used only where it is a noun (felt joy, in fear, with patience), never as an action (we hope, they fear);
   words that are not nouns (brave, soft) are the third choice and are the answer once in practice and once in the check.
   Builds on: Level 3, Lesson 15 (nouns). Engine: gr-unit.js. Story: Pickle the turtle (g2-turtle pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var TA = 'Tap every abstract noun.', TC = 'Tap every concrete noun.', WA = 'Which noun is abstract?';
var KN = ['a concrete noun', 'an abstract noun', 'not a noun'], CA = ['Concrete: you can touch it', 'Abstract: you cannot'];
GRU({
  id: 'gr-g3-16', shufPicks: true, code: 'GRAM.L03.13', game: { game: 'switch-yard', skill: 'GRAM.L03.13' },
  alt: { 'I feel joy when I see Pickle.': ['I feel happiness when I see Pickle.', 'I feel excitement when I see Pickle.'] },
  skill: 'I can tell concrete nouns from abstract nouns.',
  builds: 'Level 3, Lesson 15: nouns',
  photos: [['/pics/g2-turtle-c1p4.webp', 'Abba explains while Eli holds the little turtle carefully in both hands and Shmuli listens'], ['/pics/g2-turtle-c3p4.webp', 'Abba, Shmuli and Eli watch from a rock as Pickle swims happily in a pond'], ['/pics/g2-turtle-c2p3.webp', 'Eli holds out a piece of apple and Pickle takes a bite while Eli and Shmuli laugh']],
  hook: { label: 'Touch it?', title: 'Can you <em>touch</em> it?',
    pic: '/pics/g2-turtle-c1p4.webp', alt: 'By the front steps, Abba explains while Eli holds the little turtle carefully in both hands and Shmuli listens',
    pair: [{ text: 'Eli held the <b>turtle</b>.' }, { text: 'Eli felt <b>joy</b>.' }], point: 'You can touch a turtle: a concrete noun. You cannot touch joy: an abstract noun.',
    lines: ['<b>Eli held the turtle. Eli felt joy.</b>', 'Turtle and joy are both nouns.', 'But only one can you touch.'] },
  hookb: P('Which noun can you not touch?', sh('Eli felt joy when he saw the turtle.'), ['turtle', 'joy', 'Eli'], 1, 'You can touch Eli and the turtle. You cannot touch <b>joy</b>. It is a feeling.', { pay: 'Joy!' }),
  warm: [
    T('Shmuli found a turtle in the puddle.', ['Shmuli', 'turtle', 'puddle'], 'Tap every noun.', 'Nouns: <b>Shmuli, turtle, puddle</b>.', { hint: 'Can a or the go in front? Names count too.' }),
    P('Which word is a noun?', sh('The boots were wet.'), ['were', 'boots', 'wet'], 1, 'The boots: yes! <b>boots</b> is a thing.')
  ],
  teach: [
    { label: 'concrete', title: 'You can <em>touch</em> it.', text: 'Eli held the turtle in his hands.',
      steps: [['Eli: you can see him.', [0], 'hA'], ['Turtle, hands: you can touch them.', [3, 6], 'hA'], ['These are concrete nouns.', []]],
      end: 'A concrete noun names something you can see or touch.' },
    { label: 'abstract', title: 'You <em>cannot</em> touch it.', text: 'Shmuli spoke with kindness to the turtle.',
      steps: [['Turtle: you can touch it. Concrete.', [6], 'hA'], ['Kindness: can you touch it? No.', [3], 'hB'], ['Kindness is an idea. It is an abstract noun.', [3], 'hB']],
      end: 'An abstract noun names a feeling or an idea. You cannot touch it.' },
    { label: 'the test', title: 'Can you put it in a <em>box</em>?', text: 'Eli felt fear when the turtle hid.',
      steps: [['A turtle in a box? Yes. Concrete.', [5], 'hA'], ['Fear in a box? No. Abstract.', [2], 'hB'], ['Feelings are abstract nouns.', []]],
      end: 'Can you put it in a box? Yes: concrete. No: abstract.' }
  ],
  we: [
    So('Sort the nouns.', CA, [['turtle', 0], ['joy', 1], ['puddle', 0], ['kindness', 1]], 'You can touch a turtle and a puddle. You cannot touch joy or kindness.', { hint: 'Can you put it in a box?' }),
    W('Is courage a concrete noun? Who\'s right?', sh('Eli had courage.'), ['Dovid', 'Yes. You can see Eli, so you can see his courage.'], ['Chaim', 'No. You cannot touch courage. It is abstract.'], 1, 'Courage is an idea. You cannot put it in a box. <b>Abstract</b>.', { hint: 'Can you put courage in a box?', pay: 'Chaim is right!' }),
    T('Eli felt joy and hope.', ['joy', 'hope'], TA, 'Feelings: <b>joy, hope</b>. You can see Eli: concrete.', { hint: 'There are two.' }),
    P(WA, sh('Shmuli had an idea about the tub.'), ['Shmuli', 'idea', 'tub'], 1, 'You cannot touch an <b>idea</b>. You can touch Shmuli and the tub.', { hint: 'Which one can you not put in a box?' })
  ],
  levels: ['Level 1: concrete or abstract?', 'Level 2: tap every abstract noun', 'Level 3: both kinds in one sentence'],
  L1: [
    P(WA, sh('Eli felt joy at the pond.'), ['Eli', 'joy', 'pond'], 1, 'You cannot touch <b>joy</b>. It is a feeling.'),
    P('What is the word kindness?', sh('Shmuli acted with kindness.'), KN, 1, 'Can you put kindness in a box? No. <b>Abstract</b>.'),
    P('What is the word tub?', sh('The tub was full of water.'), KN, 0, 'You can touch a tub. <b>Concrete</b>.'),
    P('What is the word brave?', sh('Eli was brave.'), KN, 2, 'The brave? No. Brave tells what Eli is like. It is not a noun.'),
    W('Is the word fear abstract? Who\'s right?', sh('Pickle hid in fear.'), ['Naftali', 'Yes. You cannot touch fear.'], ['Chaim', 'No. Pickle is real, so fear is concrete.'], 0, 'Fear is a feeling. You cannot touch it. <b>Abstract</b>.', { c: ['Avi', 'No. Fear is not a noun at all.'] }),
    P(WA, sh('Abba had patience with the boys.'), ['patience', 'Abba', 'boys'], 0, 'You cannot touch <b>patience</b>. It is an idea.')
  ],
  L2: [
    T('Shmuli has kindness and patience.', ['kindness', 'patience'], TA, 'Ideas: <b>kindness, patience</b>.'),
    T('The boys had fun and excitement at the pond.', ['fun', 'excitement'], TA, 'Feelings: <b>fun, excitement</b>. Boys and pond are concrete.'),
    So('Sort the nouns.', CA, [['apple', 0], ['courage', 1], ['basket', 0], ['hope', 1]], 'You can touch an apple and a basket. You cannot touch courage or hope.'),
    T('Abba spoke with love and honesty.', ['love', 'honesty'], TA, 'Ideas: <b>love, honesty</b>. Abba is concrete.'),
    F(TA, ['courage', 'rock', 'friendship', 'apple', 'idea', 'boots'], ['courage', 'friendship', 'idea'], 'You cannot touch <b>courage, friendship, idea</b>.'),
    T('Eli felt pride and joy.', ['pride', 'joy'], TA, 'Feelings: <b>pride, joy</b>.')
  ],
  L3: [
    T('Eli held Pickle with great joy.', ['Eli', 'Pickle'], TC, 'You can touch <b>Eli</b> and <b>Pickle</b>. Joy is abstract.'),
    T('Shmuli looked for Pickle with worry and sadness.', ['worry', 'sadness'], TA, 'Feelings: <b>worry, sadness</b>. Shmuli and Pickle are concrete.'),
    So('Sort the nouns.', CA, [['pond', 0], ['friendship', 1], ['window', 0], ['fun', 1]], 'You can touch a pond and a window. You cannot touch friendship or fun.'),
    P('How many abstract nouns?', sh('Shmuli felt hope and joy at the glass door.'), ['1 abstract noun', '2 abstract nouns', '3 abstract nouns'], 1, 'Two: <b>hope, joy</b>. Shmuli and the door are concrete.'),
    T('Abba spoke to the boys about courage.', ['Abba', 'boys'], TC, 'You can see <b>Abba</b> and the <b>boys</b>. Courage is abstract.'),
    P('How many abstract nouns?', sh('Eli had an idea.'), ['1 abstract noun', '2 abstract nouns', '3 abstract nouns'], 0, 'Just one: <b>idea</b>. Eli is concrete.')
  ],
  big: { label: 'Eli\'s note about Pickle', pic: '/pics/g2-turtle-c3p4.webp', alt: 'Abba, Shmuli and Eli watch from a rock as Pickle swims happily in a pond, with Hop beside them',
    lines: ['<b>Pickle is home in the pond.</b>', 'Eli writes a note about how he feels.'],
    steps: [
      F('Which words name feelings or ideas?', ['joy', 'pond', 'hope', 'rock', 'kindness', 'apple'], ['joy', 'hope', 'kindness'], 'You cannot touch <b>joy, hope, kindness</b>. They are abstract.', { pay: 'Feelings found!' }),
      B('Pickle gave me joy.', 'Build it. Use an abstract noun.', 'An abstract noun at the end: <b>Pickle gave me joy.</b>', ['pond'], { from: 'Pickle gave me ___.', to: 'Pickle gave me joy.', show: sh('Pickle gave me ___.') }),
      B('Abba taught us patience.', 'Build it. Use an abstract noun.', 'An abstract noun at the end: <b>Abba taught us patience.</b>', ['basket'], { from: 'Abba taught us ___.', to: 'Abba taught us patience.', show: sh('Abba taught us ___.') }),
      B('Shmuli had a great idea.', 'Build it. Use an abstract noun.', 'An abstract noun at the end: <b>Shmuli had a great idea.</b>', ['rock'], { from: 'Shmuli had a great ___.', to: 'Shmuli had a great idea.', show: sh('Shmuli had a great ___.') }),
      B('I feel joy when I see Pickle.', 'Pick a feeling. Build it.', 'Any of them works: <b>I feel joy when I see Pickle.</b>', ['happiness', 'excitement'], { to: '*', show: sh('I feel ___ when I see Pickle.') })
    ] },
  oops: { who: 'Avi', say: 'Avi tapped the abstract nouns. What went wrong?', wrote: '<b>Eli felt joy at the pond.</b><br>Avi tapped: <b>joy, pond</b>',
    opts: ['He tapped pond. You can touch a pond.', 'He missed Eli.', 'Joy is a concrete noun.'], right: 0,
    why: 'A pond is concrete. Only <b>joy</b> is abstract.', pay: 'Just joy!',
    fix: T('Eli felt joy at the pond.', ['joy'], 'Fix it. Tap every abstract noun.', 'Only <b>joy</b> is abstract.') },
  mixed: [
    P('Which word is a noun?', sh('The puddle was deep.'), ['deep', 'puddle', 'was'], 1, 'The puddle: yes! <b>puddle</b> is a thing.'),
    P('What kind of sentence is it?', sh('Eli looked under the table, and Shmuli looked by the door.'), ['one simple sentence', 'a compound sentence', 'a fragment'], 1, 'Two subjects, each with its own predicate: compound.'),
    P('Which is the subject part?', sh('Abba and Shmuli watched Pickle swim.'), ['Abba', 'Abba and Shmuli', 'Abba and Shmuli watched'], 1, 'Who watched? <b>Abba and Shmuli</b>.')
  ],
  check: [
    P(WA, sh('Shmuli felt hope at the door.'), ['door', 'Shmuli', 'hope'], 2, 'You cannot touch <b>hope</b>. It is a feeling.'),
    T('Eli has courage and kindness.', ['courage', 'kindness'], TA, 'Ideas: <b>courage, kindness</b>.'),
    So('Sort the nouns.', CA, [['basket', 0], ['honesty', 1], ['boots', 0], ['pride', 1]], 'You can touch a basket and boots. You cannot touch honesty or pride.'),
    W('Is the word pond abstract? Who\'s right?', sh('Pickle swam in the pond.'), ['Dovid', 'No. You can touch a pond. It is concrete.'], ['Avi', 'Yes. A pond is a place, so it is an idea.'], 0, 'You can touch the water of a pond. <b>Concrete</b>.', { c: ['Chaim', 'Yes. Pickle feels happy there.'] }),
    P('What is the word friendship?', sh('The boys have a strong friendship.'), KN, 1, 'Can you put friendship in a box? No. <b>Abstract</b>.'),
    P('What is the word soft?', sh('The apple was soft.'), KN, 2, 'The soft? No. Soft tells what the apple is like. It is not a noun.'),
    T('Abba held the basket.', ['Abba', 'basket'], TC, 'You can touch <b>Abba</b> and the <b>basket</b>.'),
    P('How many abstract nouns?', sh('Eli felt joy, pride and hope.'), ['1 abstract noun', '2 abstract nouns', '3 abstract nouns'], 2, 'Three: <b>joy, pride, hope</b>.'),
    P('What is the word rock?', sh('Pickle sat on a flat rock.'), KN, 0, 'You can touch a rock. <b>Concrete</b>.'),
    F(TA, ['fun', 'boots', 'patience', 'window'], ['fun', 'patience'], 'You cannot touch <b>fun</b> or <b>patience</b>.'),
    P(WA, sh('Eli had an idea about the tub.'), ['idea', 'Eli', 'tub'], 0, 'You cannot touch an <b>idea</b>.'),
    T('The boys felt sadness and worry.', ['sadness', 'worry'], TA, 'Feelings: <b>sadness, worry</b>.')
  ],
  done: { say: 'I can tell concrete from abstract!', pic: '/pics/g2-turtle-c2p3.webp', alt: 'Eli holds out a piece of apple and Pickle takes a bite while Eli and Shmuli laugh',
    made: 'Eli\'s note about Pickle', home: 'Name three things you can touch and three feelings.' }
});
