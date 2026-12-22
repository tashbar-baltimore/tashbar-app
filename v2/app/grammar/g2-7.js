/* v2/app/grammar/g2-7.js: Grammar Grade 2, Lesson 7: Nouns (people, places, things).
   SOURCE: skill and order from her grammar books (Grade 3 book lesson 19 "Nouns"). Our own sentences (her rule).
   The rule taught: a noun names a person, a place, an animal or a thing. The test: can "the" or "a" go in front of it? (the stand, a plum; not "the ran").
   Builds on: Lesson 6, joining with and (and Lessons 4-5: the subject is often a noun). Engine: gr-unit.js. Story: Shmuli and Eli's snack stand. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var PPT = ['Person', 'Place', 'Thing'], NN = ['Noun', 'Not a noun'];
GRU({
  id: 'gr-g2-7', code: 'GRAM.L02.07',
  alt: { 'Eli and Shmuli opened the stand.': ['Shmuli and Eli opened the stand.'], 'Eli smiled and waved.': ['Eli waved and smiled.'], 'We sell plums and buns.': ['We sell buns and plums.'], 'Abba and Zeidy help us.': ['Zeidy and Abba help us.'], 'We also sell cups.': ['We also sell napkins.'] },
  skill: 'I can find the nouns in a sentence.',
  builds: 'Lesson 6: joining with and',
  photos: [['/pics/g1-snack-p2.webp', 'One boy holds up a plum and the other holds a bun at the stand'], ['/pics/g1-snack-p1.webp', 'Two boys carry a wooden snack stand through a courtyard'], ['/pics/g1-snack-p5.webp', 'Abba and Zeidy smile over the snack stand']],
  hook: { label: 'What is at the stand?', title: 'Naming words.',
    pic: '/pics/g1-snack-p2.webp', alt: 'One boy holds up a big plum and the other holds a warm bun at their snack stand',
    pair: [{ text: '<b>Eli</b> sold a <b>plum</b>.' }, { text: 'The <b>buns</b> are at the <b>stand</b>.' }], point: 'A noun names a person, place or thing.',
    lines: ['A <b>boy</b>. A <b>plum</b>. A <b>bun</b>. The <b>courtyard</b>.', 'Each word names something.', 'Today: <b>nouns</b>, the naming words.'] },
  hookb: P('Which word names a thing?', '<b>Eli held up a plum.</b>', ['held', 'plum', 'up'], 1, 'You can say <b>a plum</b>. It names a thing. It is a noun.', { pay: 'A plum is a thing!' }),
  warm: [
    B('Eli and Shmuli opened the stand.', 'Join them with and. Build it.', 'Join the subjects: <b>Eli and Shmuli</b>.', ['opened'], { show: '<p class="spsent">Eli opened the stand.<br>Shmuli opened the stand.</p>' }),
    P('Which part is the same?', '<p class="spsent">Abba baked buns.<br>Abba sold buns.</p>', ['the subject (naming part)', 'the predicate (telling part)', 'Neither. Every word is different.'], 0, 'Both are about <b>Abba</b>. Join the predicates.')
  ],
  teach: [
    { label: 'person, place, thing', title: 'A <em>noun</em> names a person, place or thing.', text: 'Zeidy bought a bun at the park.',
      steps: [['<b>Zeidy</b> is a person. A noun.', [0], 'hA'], ['<b>Bun</b> is a thing. A noun.', [3], 'hD'], ['<b>Park</b> is a place. A noun.', [6], 'hB']],
      end: 'Person, place or thing? It is a noun.' },
    { label: 'the a test', title: 'A test: can <em>the</em> go in front?', text: 'The boys ran to the store.',
      steps: [['<b>The boys</b>: yes! <b>Boys</b> is a noun.', [1], 'hA'], ['<b>The store</b>: yes! <b>Store</b> is a noun.', [5], 'hB'], ['<b>The ran</b>? No. <b>Ran</b> is an action, not a noun.', [2], 'hC']],
      end: 'Most nouns can have the or a in front. Names are nouns too.' },
    { label: 'animals too', title: 'Animals are nouns too.', text: 'A bird sat on the box.',
      steps: [['<b>Bird</b>: an animal. A noun.', [1], 'hA'], ['<b>Box</b>: a thing. A noun.', [5], 'hD'], ['<b>Sat</b> and <b>on</b> are not nouns.', [2, 3], 'hC']],
      end: 'People, places, animals and things are nouns.' }
  ],
  we: [
    So('Sort: person, place or thing?', PPT, [['father', 0], ['park', 1], ['coin', 2], ['store', 1], ['boy', 0], ['box', 2]], 'People: <b>father, boy</b>. Places: <b>park, store</b>. Things: <b>coin, box</b>.', { hint: 'Who? Where? What?' }),
    W('Is it a noun? Who\'s right?', '<b>jumped</b>', ['Dovid', 'Yes, it is a noun.'], ['Naftali', 'No, it is an action.'], 1, '<b>The jumped</b> makes no sense. It is an action, not a noun.', { hint: 'Try the in front of it.', pay: 'Naftali tried the test!' }),
    T('The boys sold plums at the stand.', ['boys', 'plums', 'stand'], 'Tap the three nouns.', 'Nouns: <b>boys, plums, stand</b>. You can say the boys, the plums, the stand.', { hint: 'Try the in front of each word.' }),
    So('Sort: noun or not a noun?', NN, [['bun', 0], ['sold', 1], ['street', 0], ['loudly', 1]], 'Nouns: <b>bun, street</b>. <b>the sold</b> and <b>the loudly</b> make no sense alone.', { hint: 'Try the in front.' })
  ],
  levels: ['Level 1: is it a noun?', 'Level 2: find the nouns', 'Level 3: name it'],
  L1: [
    So('Sort: noun or not a noun?', NN, [['coin', 0], ['ran', 1], ['shul', 0], ['quickly', 1]], 'Nouns: <b>coin, shul</b>.'),
    So('Sort: noun or not a noun?', NN, [['table', 0], ['ate', 1], ['uncle', 0], ['under', 1]], 'Nouns: <b>table, uncle</b>.'),
    P('Which word is a noun?', '', ['jumped', 'kitchen', 'quickly'], 1, 'You can say <b>the kitchen</b>. A place. A noun.'),
    P('Which word is a noun?', '', ['basket', 'sweetly', 'gave'], 0, 'You can say <b>a basket</b>. A thing. A noun.'),
    So('Sort: person, place or thing?', PPT, [['rebbe', 0], ['yard', 1], ['plum', 2], ['shul', 1], ['cousin', 0], ['cup', 2]], 'People: <b>rebbe, cousin</b>. Places: <b>yard, shul</b>. Things: <b>plum, cup</b>.'),
    W('Is it a noun? Who\'s right?', '<b>baker</b>', ['Chaim', 'Yes, a person.'], ['Naftali', 'No, an action.'], 0, '<b>The baker</b> makes sense. A baker is a person. A noun.', { c: ['Avi', 'Yes, a place.'] })
  ],
  L2: [
    T('Abba put the plums in a box.', ['Abba', 'plums', 'box'], 'Tap the three nouns.', 'Nouns: <b>Abba, plums, box</b>.'),
    T('A dog ran across the yard.', ['dog', 'yard'], 'Tap the two nouns.', 'Nouns: <b>dog</b> (an animal), <b>yard</b> (a place).'),
    T('Eli gave his rebbe a warm bun.', ['Eli', 'rebbe', 'bun'], 'Tap the three nouns.', 'Nouns: <b>Eli, rebbe, bun</b>.'),
    T('The coins fell into the grass.', ['coins', 'grass'], 'Tap the two nouns.', 'Nouns: <b>coins, grass</b>.'),
    T('Zeidy sat on a bench near the shul.', ['Zeidy', 'bench', 'shul'], 'Tap the three nouns.', 'Nouns: <b>Zeidy, bench, shul</b>.'),
    T('My cousin brought cups and napkins.', ['cousin', 'cups', 'napkins'], 'Tap the three nouns.', 'Nouns: <b>cousin, cups, napkins</b>.')
  ],
  L3: [
    B('Shmuli sold a plum.', 'Add a noun that names a thing.', 'A thing: <b>plum</b>. <b>Shmuli sold a plum.</b>', ['ran'], { show: '<p class="spsent">Shmuli sold a ___.</p>' }),
    B('The boys walked to the park.', 'Add a noun that names a place.', 'A place: <b>park</b>.', ['ate'], { show: '<p class="spsent">The boys walked to the ___.</p>' }),
    B('The baker gave us bread.', 'Add a noun that names a person.', 'A person: <b>baker</b>.', ['baked'], { show: '<p class="spsent">The ___ gave us bread.</p>' }),
    B('A cat slept under the stand.', 'Add a noun that names an animal.', 'An animal: <b>cat</b>.', ['slept'], { show: '<p class="spsent">A ___ slept under the stand.</p>' }),
    B('Eli counted the coins.', 'Add a noun that names a thing.', 'A thing: <b>coins</b>.', ['under'], { show: '<p class="spsent">Eli counted the ___.</p>' }),
    B('Zeidy waited at the corner.', 'Add a noun that names a place.', 'A place: <b>corner</b>.', ['waited'], { show: '<p class="spsent">Zeidy waited at the ___.</p>' })
  ],
  big: { label: 'Make the stand sign', pic: '/pics/g1-snack-cover.webp', alt: 'Two smiling boys stand behind their snack stand',
    lines: ['<b>Shmuli\'s sign needs nouns:</b>', 'We sell ___ and ___. Come to the ___!'],
    steps: [
      F('Which words can fill the sign? Tap the nouns.', ['plums', 'buns', 'yard', 'quickly', 'tasty', 'sold'], ['plums', 'buns', 'yard'], 'Nouns: <b>plums, buns, yard</b>. The others are not naming words.', { pay: 'Three nouns for the sign!' }),
      B('We sell plums and buns.', 'Fill in two things. Build it.', 'Two things (nouns): <b>plums</b> and <b>buns</b>.', ['tasty'], { from: 'We sell ___ and ___.', to: 'We sell plums and buns.' }),
      B('Come to the yard!', 'Fill in a place. Build it.', 'A place (noun): <b>yard</b>.', ['quickly'], { from: 'Come to the ___!', to: 'Come to the yard!' }),
      B('Abba and Zeidy help us.', 'Fill in two people. Build it.', 'Two people (nouns): <b>Abba</b> and <b>Zeidy</b>.', ['sold'], { from: 'Our helpers: ___ and ___.', to: 'Abba and Zeidy help us.', show: '<p class="spsent">One more line: who helps? <b>Abba</b> and <b>Zeidy</b>.</p>' }),
      B('We also sell cups.', 'Add one more thing you sell.', 'Pick a noun, a thing: <b>cups</b> or <b>napkins</b>. Not <b>quickly</b>.', ['napkins', 'quickly'], { to: '*', show: '<p class="spsent">We also sell ___.</p>' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid tapped these as nouns. What went wrong?', wrote: 'The <b>happy</b> boys <b>ran</b> to the park.',
    opts: ['Happy and ran are not nouns.', 'Boys is not a noun.', 'Park is not a noun.'], right: 0,
    why: '<b>happy</b> tells what the boys are like. It is not a person, place or thing. <b>ran</b> is an action. The nouns are <b>boys</b> and <b>park</b>.', pay: 'Use the test!',
    fix: T('The happy boys ran to the park.', ['boys', 'park'], 'Tap the two real nouns.', 'Nouns: <b>boys, park</b>.') },
  mixed: [
    B('Eli smiled and waved.', 'Join them with and. Build it.', 'Say <b>Eli</b> once: <b>Eli smiled and waved.</b>', ['Eli'], { show: '<p class="spsent">Eli smiled.<br>Eli waved.</p>' }),
    T('Zeidy tasted the sweet plum.', ['tasted', 'the', 'sweet', 'plum'], 'Tap every word of the predicate.', 'What did Zeidy do? <b>tasted the sweet plum</b>.'),
    P('Which end mark?', 'How much is a bun ___', ['.', '?', '!'], 1, '<b>How much</b> asks. A question mark.'),
    P('Which one is a fragment?', '', ['Hop hid behind the stand.', 'Behind the stand.', 'The stand is big.'], 1, '<b>Behind the stand.</b> Who? What happened? It does not say.')
  ],
  check: [
    So('Sort: noun or not a noun?', NN, [['bench', 0], ['sang', 1], ['father', 0], ['soft', 1]], 'Nouns: <b>bench, father</b>.'),
    P('Which word is a noun?', '', ['quietly', 'clapped', 'garden'], 2, '<b>The garden</b>: a place. A noun.'),
    T('The rebbe read a story to the boys.', ['rebbe', 'story', 'boys'], 'Tap the three nouns.', 'Nouns: <b>rebbe, story, boys</b>.'),
    T('A bird landed on the roof.', ['bird', 'roof'], 'Tap the two nouns.', 'Nouns: <b>bird, roof</b>.'),
    So('Sort: person, place or thing?', PPT, [['uncle', 0], ['kitchen', 1], ['spoon', 2], ['street', 1], ['neighbor', 0], ['bag', 2]], 'People: <b>uncle, neighbor</b>. Places: <b>kitchen, street</b>. Things: <b>spoon, bag</b>.'),
    B('Abba bought a lemon.', 'Add a noun that names a thing.', 'A thing: <b>lemon</b>.', ['sang'], { show: '<p class="spsent">Abba bought a ___.</p>' }),
    W('Is it a noun? Who\'s right?', '<b>slowly</b>', ['Eli', 'Yes, a thing.'], ['Shmuli', 'No. The slowly makes no sense.'], 1, '<b>The slowly</b> makes no sense. Not a noun.', { c: ['Avi', 'Yes, a person.'] }),
    T('Eli left his hat in the car.', ['Eli', 'hat', 'car'], 'Tap the three nouns.', 'Nouns: <b>Eli, hat, car</b>.'),
    P('Which word is a noun?', '', ['bakery', 'tiny', 'carried'], 0, '<b>The bakery</b>: a place. A noun.'),
    B('The boys played in the yard.', 'Add a noun that names a place.', 'A place: <b>yard</b>.', ['played'], { show: '<p class="spsent">The boys played in the ___.</p>' }),
    So('Sort: noun or not a noun?', NN, [['window', 0], ['drank', 1], ['rabbi', 0], ['over', 1]], 'Nouns: <b>window, rabbi</b>.'),
    T('My brother fed the fish.', ['brother', 'fish'], 'Tap the two nouns.', 'Nouns: <b>brother, fish</b>.')
  ],
  done: { say: 'I can find the nouns in a sentence!', pic: '/pics/g1-snack-p8.webp', alt: 'Happy boys eat plums and buns at the stand',
    made: 'The sign you filled with nouns', home: 'Name five nouns in your kitchen. Try the in front of each one.' }
});
