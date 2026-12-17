/* v2/app/grammar/g3-15.js: Grammar Level 3, Lesson 15: Nouns.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 19, Nouns). Our own sentences.
   The rules taught: a noun names a person, a place, an animal or a thing (Level 2, Lesson 7). Going deeper: a sentence can have many nouns,
   in the subject part and in the predicate part; a name (Dov, Eli) is a noun too. The test still works for most nouns: can a or the go in front?
   Words that tell what someone did (ran), or what something is like (pink, soft), are not nouns.
   Kept out (MISTAKES): no words that can be a noun or an action in the same item (camp, fish, light, pole as a verb); no feelings or ideas (next lesson, abstract nouns);
   every tap finds 2+ nouns that are each once in the sentence; kind-of-noun items avoid places that are also things (a tent is a thing here, a backyard is a place).
   Builds on: Level 2, Lesson 7 (nouns) and Level 3, Lesson 12 (subject and predicate parts). Engine: gr-unit.js. Story: the backyard campout (g2-camp pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var TN = 'Tap every noun.', WN = 'Which word is a noun?', K4 = ['Person', 'Place', 'Animal', 'Thing'];
GRU({
  id: 'gr-g3-15', shufPicks: true, code: 'GRAM.L03.12', game: { game: 'switch-yard', skill: 'GRAM.L03.12' },
  alt: { 'Hop will sleep in the tent.': ['Hop will sleep in the backyard.', 'Hop will sleep in the house.'] },
  skill: 'I can find every noun in a sentence.',
  builds: 'Level 2, Lesson 7: nouns',
  photos: [['/pics/g2-camp-c1p3.webp', 'Shmuli kneels by a blue backpack and packs a flashlight and a sleeping bag while Eli hugs his blanket'], ['/pics/g2-camp-c2p3.webp', 'Dov, Eli and Shmuli laugh and eat cupcakes in the glowing tent'], ['/pics/g2-camp-cover.webp', 'Shmuli, Eli and Dov lie in a glowing orange tent at dusk holding cupcakes']],
  hook: { label: 'Naming words', title: 'Naming <em>words</em>',
    pic: '/pics/g2-camp-c1p3.webp', alt: 'In a cozy living room, Shmuli kneels by a blue backpack and packs a flashlight and a green sleeping bag while Eli hugs his blanket',
    pair: [{ text: '<b>Shmuli</b> packed a <b>flashlight</b>.' }, { text: 'He put it in his <b>bag</b>.' }], point: 'Words that name a person, a place, an animal or a thing are nouns.',
    lines: ['<b>Shmuli packed a flashlight in his bag.</b>', 'Shmuli, flashlight, bag: they name someone or something.', 'Naming words are nouns.'] },
  hookb: P('Which words name things?', sh('Shmuli packed a flashlight in his bag.'), ['packed, in, his', 'flashlight, bag', 'a, his, packed'], 1, '<b>Flashlight</b> and <b>bag</b> name things. Shmuli is a noun too!', { pay: 'Nouns!' }),
  warm: [
    P('Does it need a comma?', sh('Eli hugged his blanket and smiled.'), ['yes, before the joining word', 'yes, just after the joining word', 'no comma'], 2, 'Smiled has no who. One subject part: no comma.'),
    P('Which is the subject part?', sh('Dov and Eli packed the bags.'), ['Dov', 'Dov and Eli', 'Dov and Eli packed'], 1, 'Who packed? <b>Dov and Eli</b>.')
  ],
  teach: [
    { label: 'nouns', title: 'A <em>noun</em> is a naming word.', text: 'Dov saw a turtle in the backyard.',
      steps: [['Dov: a person.', [0], 'hA'], ['Turtle: an animal.', [3], 'hA'], ['Backyard: a place.', [6], 'hA'], ['Three nouns in one sentence!', []]],
      end: 'A noun names a person, a place, an animal or a thing.' },
    { label: 'both parts', title: 'Nouns hide in <em>both</em> parts.', text: 'The boys ate cupcakes in the tent.',
      steps: [['In the subject part: boys.', [1], 'hA'], ['In the predicate part: cupcakes, tent.', [3, 6], 'hB'], ['Look for nouns in the whole sentence.', []]],
      end: 'Nouns can be in the subject part and in the predicate part.' },
    { label: 'the test', title: 'Can <em>a</em> or <em>the</em> go in front?', text: 'The soft quilt was warm.',
      steps: [['The quilt? Yes! Quilt is a noun.', [2], 'hA'], ['The soft? No. Soft tells what it is like.', [1], 'hB'], ['The warm? No. Warm is not a noun.', [4], 'hB']],
      end: 'A or the can go in front of most nouns. Names are nouns too.' }
  ],
  we: [
    T('Eli hugged his blanket.', ['Eli', 'blanket'], TN, 'A person and a thing: <b>Eli, blanket</b>.', { hint: 'Can a or the go in front? Names count too.' }),
    W('Is pink a noun? Who\'s right?', sh('The sky turned pink.'), ['Naftali', 'No. Pink tells what the sky is like.'], ['Avi', 'Yes. Pink is a word in the sentence.'], 0, 'The pink? No. Pink tells what the sky is like. <b>Sky</b> is the noun.', { hint: 'Can the go in front?', pay: 'Naftali is right!' }),
    So('Sort the nouns.', K4, [['Abba', 0], ['backyard', 1], ['turtle', 2], ['lantern', 3]], 'Abba is a person, the backyard a place, the turtle an animal, the lantern a thing.', { hint: 'Who is it? Where is it? Is it alive?' }),
    T('Hop nibbled the crumbs on the blanket.', ['Hop', 'crumbs', 'blanket'], TN, 'Hop, crumbs, blanket. Hop is an animal\'s name.', { hint: 'There are three.' })
  ],
  levels: ['Level 1: which word is a noun?', 'Level 2: tap every noun', 'Level 3: every noun, both parts'],
  L1: [
    P(WN, sh('The tent glowed.'), ['the', 'tent', 'glowed'], 1, 'The tent: yes! <b>tent</b> is a thing.'),
    P(WN, sh('Dov ran fast.'), ['ran', 'fast', 'Dov'], 2, '<b>Dov</b> is a person. A name is a noun.'),
    P(WN, sh('The quilt looked cozy.'), ['looked', 'quilt', 'cozy'], 1, 'The quilt: yes! <b>quilt</b> is a thing.'),
    P(WN, sh('We slowly walked to the house.'), ['slowly', 'house', 'walked'], 1, 'The house: yes! <b>house</b> is a place.'),
    W('Is ran a noun? Who\'s right?', sh('Hop ran away.'), ['Naftali', 'Yes. It tells what Hop did.'], ['Chaim', 'No. The ran makes no sense.'], 1, 'The ran? No. Ran tells what Hop did. <b>Hop</b> is the noun.', { c: ['Avi', 'Yes. It comes right after Hop.'] }),
    P(WN, sh('A bird sang sweetly.'), ['bird', 'sweetly', 'sang'], 0, 'A bird: yes! <b>bird</b> is an animal.')
  ],
  L2: [
    T('Abba gave the boys cupcakes.', ['Abba', 'boys', 'cupcakes'], TN, 'Nouns: <b>Abba, boys, cupcakes</b>.'),
    T('The turtle sat on a stone.', ['turtle', 'stone'], TN, 'Nouns: <b>turtle, stone</b>.'),
    T('Shmuli packed a flashlight and a quilt.', ['Shmuli', 'flashlight', 'quilt'], TN, 'Nouns: <b>Shmuli, flashlight, quilt</b>.'),
    T('Dov rolled up his mat.', ['Dov', 'mat'], TN, 'Nouns: <b>Dov, mat</b>.'),
    So('Sort the nouns.', K4, [['Eli', 0], ['village', 1], ['bird', 2], ['quilt', 3]], 'Eli is a person, a village a place, a bird an animal, a quilt a thing.'),
    T('The sun rose over the village.', ['sun', 'village'], TN, 'Nouns: <b>sun, village</b>.')
  ],
  L3: [
    T('The boys and Hop slept in the tent.', ['boys', 'Hop', 'tent'], TN, 'Subject part: boys, Hop. Predicate part: tent.'),
    T('Eli held a cupcake in each hand.', ['Eli', 'cupcake', 'hand'], TN, 'Nouns: <b>Eli, cupcake, hand</b>.'),
    F('Tap every noun.', ['lantern', 'glowed', 'Shmuli', 'sleepy', 'hill', 'tiptoed'], ['lantern', 'Shmuli', 'hill'], 'Nouns: <b>lantern, Shmuli, hill</b>. The others tell what someone did or is like.'),
    T('Dov and Shmuli watched the sunrise from the hill.', ['Dov', 'Shmuli', 'sunrise', 'hill'], TN, 'Four nouns: <b>Dov, Shmuli, sunrise, hill</b>.'),
    P('How many nouns?', sh('Abba put the box down.'), ['2 nouns', '3 nouns', '4 nouns'], 0, 'Two: <b>Abba, box</b>. Down is not a noun.'),
    T('A firefly landed on the tent.', ['firefly', 'tent'], TN, 'Nouns: <b>firefly, tent</b>.')
  ],
  big: { label: 'Shmuli\'s packing list', pic: '/pics/g2-camp-cover.webp', alt: 'Shmuli, Eli and Dov lie in a glowing orange tent at dusk holding cupcakes, with a lantern above and Hop at the door',
    lines: ['<b>Shmuli is writing his packing list.</b>', 'A list needs nouns!'],
    steps: [
      F('Which words go on a packing list?', ['flashlight', 'quickly', 'quilt', 'sleepy', 'cupcakes', 'packed'], ['flashlight', 'quilt', 'cupcakes'], 'Things you can pack are nouns: <b>flashlight, quilt, cupcakes</b>.', { pay: 'Packed!' }),
      B('I will pack a flashlight.', 'Build it. Use a noun.', 'A noun at the end: <b>I will pack a flashlight.</b>', ['quickly'], { from: 'I will pack a ___.', to: 'I will pack a flashlight.', show: sh('I will pack a ___.') }),
      B('Eli will bring his quilt.', 'Build it. Use a noun.', 'A noun at the end: <b>Eli will bring his quilt.</b>', ['sleepy'], { from: 'Eli will bring his ___.', to: 'Eli will bring his quilt.', show: sh('Eli will bring his ___.') }),
      B('Abba will give us cupcakes.', 'Build it. Use a noun.', 'A noun at the end: <b>Abba will give us cupcakes.</b>', ['packed'], { from: 'Abba will give us ___.', to: 'Abba will give us cupcakes.', show: sh('Abba will give us ___.') }),
      B('Hop will sleep in the tent.', 'Pick where Hop sleeps. Build it.', 'Any of them works: <b>Hop will sleep in the tent.</b>', ['backyard', 'house'], { to: '*', show: sh('Hop will sleep in the ___.') })
    ] },
  oops: { who: 'Avi', say: 'Avi tapped the nouns. What went wrong?', wrote: '<b>Dov found a smooth stone.</b><br>Avi tapped: <b>stone</b>',
    opts: ['He missed Dov. A name is a noun too.', 'Smooth is a noun too.', 'Stone is not a noun.'], right: 0,
    why: 'Dov is a person. Names are nouns: <b>Dov, stone</b>.', pay: 'Every one!',
    fix: T('Dov found a smooth stone.', ['Dov', 'stone'], 'Fix it. Tap every noun.', 'Nouns: <b>Dov, stone</b>.') },
  mixed: [
    P('What kind of sentence is it?', sh('Eli slept, but Dov stayed up.'), ['one simple sentence', 'a compound sentence', 'a fragment'], 1, 'Two subjects, each with its own predicate: compound.'),
    P('Where does the comma go?', sh('We can read or we can sing.'), ['after or', 'after read', 'after sing'], 1, 'Before the joining word: <b>We can read, or we can sing.</b>'),
    P('How many predicates?', sh('Hop sniffed and hid.'), ['just one predicate', 'two predicates', 'no predicate at all'], 1, 'Hop did two things: <b>sniffed</b> and <b>hid</b>.')
  ],
  check: [
    P(WN, sh('The lantern flickered.'), ['flickered', 'lantern', 'the'], 1, 'The lantern: yes! <b>lantern</b> is a thing.'),
    T('Eli fed the turtle.', ['Eli', 'turtle'], TN, 'Nouns: <b>Eli, turtle</b>.'),
    So('Sort the nouns.', K4, [['Dov', 0], ['hill', 1], ['firefly', 2], ['flashlight', 3]], 'Dov is a person, a hill a place, a firefly an animal, a flashlight a thing.'),
    W('Is soft a noun? Who\'s right?', sh('The quilt was soft.'), ['Dovid', 'Yes. It is in the predicate part.'], ['Avi', 'No. The soft makes no sense.'], 1, 'Soft tells what the quilt is like. <b>Quilt</b> is the noun.', { c: ['Chaim', 'Yes. It names how the quilt feels.'] }),
    T('Shmuli put the cupcakes in a box.', ['Shmuli', 'cupcakes', 'box'], TN, 'Nouns: <b>Shmuli, cupcakes, box</b>.'),
    P(WN, sh('Dov laughed loudly.'), ['loudly', 'laughed', 'Dov'], 2, '<b>Dov</b> is a person. A name is a noun.'),
    T('The boys watched the moon.', ['boys', 'moon'], TN, 'Nouns: <b>boys, moon</b>.'),
    P('How many nouns?', sh('Dov and Eli set the lantern by the door.'), ['2 nouns', '4 nouns', '3 nouns'], 1, 'Four: <b>Dov, Eli, lantern, door</b>.'),
    T('Abba and Eli walked to the house.', ['Abba', 'Eli', 'house'], TN, 'Nouns: <b>Abba, Eli, house</b>.'),
    F('Tap every noun.', ['backyard', 'happy', 'blanket', 'yawned'], ['backyard', 'blanket'], 'Nouns: <b>backyard, blanket</b>.'),
    P(WN, sh('A turtle crawled slowly.'), ['turtle', 'crawled', 'slowly'], 0, 'A turtle: yes! <b>turtle</b> is an animal.'),
    T('Hop peeked out of the tent.', ['Hop', 'tent'], TN, 'Nouns: <b>Hop, tent</b>.')
  ],
  done: { say: 'I can find every noun!', pic: '/pics/g2-camp-c2p3.webp', alt: 'Dov, Eli and Shmuli sit in the glowing tent laughing and eating cupcakes by flashlight',
    made: 'Shmuli\'s packing list', home: 'Name five nouns in your kitchen: people, places, animals or things.' }
});
