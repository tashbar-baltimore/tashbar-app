/* v2/app/grammar/g3-18.js: Grammar Level 3, Lesson 18: Singular and plural nouns.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 22, Singular and plural nouns). Our own sentences.
   The rules taught: a singular noun names one (cup); a plural noun names more than one (cups). Most nouns add s. Nouns that end in s, x, ch or sh
   add es (boxes, benches, dishes, buses): say it and you hear an extra beat (box-es). Going deeper than Level 2, Lesson 8: a word that ends in s
   is not always plural (class, bus name one); find the plurals inside a sentence; count them.
   Kept out (MISTAKES): no nouns that end in y (next lesson: y to ies), so no toy or boy as a target; no f or fe words (leaf), no plurals that change
   (children, mice, feet: Lesson 20), no nouns that stay the same (fish, sheep), no o endings (potatoes), no z (quizzes); no glasses (one pair or many);
   every plural choice list has three spellings, each a real slip (boxs, boxes, boxies), and the right one moves.
   Builds on: Level 2, Lesson 8 (plurals with -s and -es) and Level 3, Lesson 15 (nouns). Engine: gr-unit.js. Story: Robot Rabbit (g2-robot pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find, Sp = GR.spell;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var SP = ['Singular: one', 'Plural: more than one'], SE = ['Add s', 'Add es'], BP = 'Build it. Use the plural.', SPL = 'Spell the word for more than one.';
var WP = 'Which noun is plural?', WS = 'Which noun is singular?', TP = 'Tap every plural noun.', FE = 'Tap every word that adds es.';
GRU({
  id: 'gr-g3-18', code: 'GRAM.L03.14', game: { game: 'switch-yard', skill: 'GRAM.L03.14' },
  alt: { 'We need four buttons.': ['We need two buttons.', 'We need six buttons.'] },
  skill: 'I can tell singular nouns from plural nouns.',
  builds: 'Level 2, Lesson 8: plurals with s and es',
  photos: [['/pics/g2-robot-c2p1.webp', 'At a table with a basket, two paper cups, a tin can and tape, Dov sketches a plan while Shmuli and Hop watch'], ['/pics/g2-robot-c2p2.webp', 'The boys build Robo-Hop: a tin-can body, paper-cup ears and a pink nose, while Hop watches'], ['/pics/g2-robot-c3p4.webp', 'The boys clap; the rebbi smiles and holds Hop; Shmuli hugs Robo-Hop']],
  hook: { label: 'One or more', title: 'One or <em>more</em>?',
    pic: '/pics/g2-robot-c2p1.webp', alt: 'At a table with a basket, two paper cups, a tin can and tape, Dov sketches a plan while Shmuli and Hop watch',
    pair: [{ text: 'Dov has one tin <b>can</b>.' }, { text: 'Dov has two paper <b>cups</b>.' }], point: 'Can names one: singular. Cups names more than one: plural.',
    lines: ['<b>Dov has one tin can and two paper cups.</b>', 'Can is one. Cups is more than one.', 'Today: one or more than one.'] },
  hookb: P('Which noun names more than one?', sh('Dov put two cups and a can on the table.'), ['can', 'cups', 'table'], 1, '<b>Cups</b>: two of them. Can and table name one.', { pay: 'More than one!' }),
  warm: [
    T('on sunday dov came over.', ['on', 'sunday', 'dov'], 'Tap every word that needs a capital.', 'The start: <b>On</b>. A day: <b>Sunday</b>. A name: <b>Dov</b>.', { hint: 'The start, a day, a name.' }),
    P('Which noun is abstract?', sh('Shmuli felt joy in class.'), ['Shmuli', 'joy', 'class'], 1, 'You cannot touch <b>joy</b>. It is a feeling.')
  ],
  teach: [
    { label: 'add s', title: 'Most nouns: add <em>s</em>.', text: 'Dov found a cup and two cans.',
      steps: [['Cup: one. It is singular.', [3], 'hA'], ['Cans: more than one. It is plural.', [6], 'hB'], ['Can + s = cans.', [6], 'hB']],
      end: 'Singular means one. Plural means more than one. Most nouns add s.' },
    { label: 'add es', title: 'After s, x, ch, sh: add <em>es</em>.', text: 'Shmuli stacked the boxes on the benches.',
      steps: [['Box ends in x. Box + es = boxes.', [3], 'hB'], ['Bench ends in ch. Bench + es = benches.', [6], 'hB'], ['Say it: box-es. You hear one more beat.', [3], 'hB']],
      end: 'Nouns that end in s, x, ch or sh add es.' },
    { label: 'one with s', title: 'An s does not always mean <em>more</em>.', text: 'The class has one bus.',
      steps: [['Class ends in s, but it names one class.', [1], 'hA'], ['Bus ends in s, but it is one bus.', [4], 'hA'], ['More than one: classes, buses.', []]],
      end: 'Ask: is it one, or more than one? Do not just look for an s.' }
  ],
  we: [
    So('One or more than one?', SP, [['cup', 0], ['cans', 1], ['box', 0], ['dishes', 1]], 'One: cup, box. More than one: cans, dishes.', { hint: 'Does the word name one thing, or many? Check the ending.' }),
    W('How do you make box plural? Who\'s right?', sh('Dov has two ___.'), ['Avi', 'Boxs. Just add s.'], ['Naftali', 'Boxes. Box ends in x, so add es.'], 1, 'Box ends in x. Add es: <b>boxes</b>.', { hint: 'How does box end?', pay: 'Naftali is right!' }),
    Sp('benches', SPL, 'The boys sat on the ___.', 'Bench ends in ch. Add es: <b>benches</b>.', { hint: 'bench + es.' }),
    P(WS, sh('The class made two robots for the boys.'), ['class', 'robots', 'boys'], 0, '<b>Class</b> ends in s, but it names one class. Robots is plural.', { hint: 'Which one names just one?' })
  ],
  levels: ['Level 1: one or more than one?', 'Level 2: s or es?', 'Level 3: spell the plural'],
  L1: [
    P(WP, sh('Shmuli held a basket with two cups.'), ['basket', 'cups', 'Shmuli'], 1, '<b>Cups</b> names more than one cup.'),
    P(WS, sh('The boys gave the rabbit three buttons.'), ['boys', 'rabbit', 'buttons'], 1, '<b>Rabbit</b> names one. Boys and buttons are plural.'),
    W('Is ears plural? Who\'s right?', sh('Robo-Hop has paper ears.'), ['Naftali', 'Yes. It names more than one ear.'], ['Chaim', 'No. It ends in s, so it is one.'], 0, '<b>Ears</b>: more than one ear. Plural.', { c: ['Avi', 'No. Ears is not a noun.'] }),
    So('One or more than one?', SP, [['bus', 0], ['rugs', 1], ['basket', 0], ['benches', 1]], 'One: bus, basket. More than one: rugs, benches.'),
    P(WP, sh('The class has a rug and two benches.'), ['class', 'rug', 'benches'], 2, '<b>Benches</b> is plural. Class ends in s, but it names one class.'),
    P(WS, sh('The boys packed lunches in a box.'), ['boys', 'lunches', 'box'], 2, '<b>Box</b> names one. It ends in x, but it is one box.'),
    T('Eli put two cups and three dishes on the bench.', ['cups', 'dishes'], TP, '<b>Cups</b> and <b>dishes</b> name more than one. Eli and bench name one.', { hint: 'Find the words that name more than one thing.' }),
    T('The boys found a box of buttons by the bus.', ['boys', 'buttons'], TP, '<b>Boys</b> and <b>buttons</b> are plural. Box and bus end in x and s, but each names one.', { hint: 'An s at the end is not enough. Does it name more than one?' })
  ],
  L2: [
    So('Add s or add es?', SE, [['cup', 0], ['brush', 1], ['rocket', 0], ['bus', 1], ['desk', 0], ['lunch', 1]], 'Brush, bus, lunch end in sh, s, ch: add es. The others add s.'),
    P('Which is the plural of brush?', 'Shmuli washed the paint ___.', ['brushs', 'brushies', 'brushes'], 2, 'Brush ends in sh. Add es: <b>brushes</b>.'),
    P('Which is the plural of rabbit?', 'Zeidy has two ___ in a pen.', ['rabbites', 'rabbits', 'rabbit'], 1, 'Rabbit ends in t. Just add s: <b>rabbits</b>.'),
    W('How do you make wish plural? Who\'s right?', sh('Eli made three ___.'), ['Dovid', 'Wishs. Most words add s.'], ['Avi', 'Wishes. Wish ends in sh, so add es.'], 1, 'Wish ends in sh. Add es: <b>wishes</b>.', { c: ['Chaim', 'Wish. It stays the same.'] }),
    P('Which is the plural of class?', '', ['classes', 'class', 'classs'], 0, 'Class ends in s. Add es: <b>classes</b>.'),
    F(FE, ['fox', 'cup', 'dish', 'can', 'bench', 'rug'], ['fox', 'dish', 'bench'], 'Fox, dish, bench end in x, sh, ch: <b>foxes, dishes, benches</b>.')
  ],
  L3: [
    Sp('boxes', SPL, 'Dov stacked three ___.', 'Box ends in x. Add es: <b>boxes</b>.'),
    B('The boys glued on two buttons.', BP, 'Button ends in n. Just add s: <b>buttons</b>.', ['button', 'buttones'], { show: sh('The boys glued on two ___.') }),
    Sp('brushes', SPL, 'Shmuli washed the ___.', 'Brush ends in sh. Add es: <b>brushes</b>.'),
    T('Dov and Shmuli found boxes and cans.', ['boxes', 'cans'], TP, 'More than one: <b>boxes, cans</b>. Dov and Shmuli are two names, each one boy.'),
    B('Two buses came to school.', BP, 'Bus ends in s. Add es: <b>buses</b>.', ['bus', 'buss'], { show: sh('Two ___ came to school.') }),
    P('How many plural nouns?', sh('The boys glued cups and buttons on a can.'), ['1 plural noun', '2 plural nouns', '3 plural nouns'], 2, 'Three: <b>boys, cups, buttons</b>. Can names one.')
  ],
  big: { label: 'The supply list', pic: '/pics/g2-robot-c2p2.webp', alt: 'The boys build Robo-Hop: a tin-can body, paper-cup ears (one brown) and a pink nose, while Hop watches',
    lines: ['<b>Shmuli and Dov need things to build Robo-Hop.</b>', 'Dov wrote a list. Fix each plural.'],
    steps: [
      F('Which words name more than one?', ['cups', 'can', 'buttons', 'box', 'brushes', 'basket'], ['cups', 'buttons', 'brushes'], 'More than one: <b>cups, buttons, brushes</b>.', { pay: 'All found!' }),
      B('We need two cups.', BP, 'More than one cup: <b>We need two cups.</b>', ['cup'], { from: 'We need two cup.', to: 'We need two cups.' }),
      B('We need three boxes.', BP, 'Box ends in x. Add es: <b>We need three boxes.</b>', ['boxs'], { from: 'We need three boxs.', to: 'We need three boxes.' }),
      B('We need two brushes.', BP, 'Brush ends in sh. Add es: <b>We need two brushes.</b>', ['brushs'], { from: 'We need two brushs.', to: 'We need two brushes.' }),
      B('We need four buttons.', 'Pick how many. Build it.', 'Any of them works: <b>We need four buttons.</b>', ['two', 'six'], { to: '*', show: sh('We need ___ buttons.') })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote about the benches. What went wrong?', wrote: 'Dov sat on two <b>benchs</b>.',
    opts: ['Bench ends in ch. Add es: benches.', 'It should be bench, with no s.', 'Benches ends in ies.'], right: 0,
    why: 'Bench ends in ch, so add es: <b>benches</b>.', pay: 'Benches!',
    fix: B('Dov sat on two benches.', 'Fix it. Build it.', 'Bench + es: <b>Dov sat on two benches.</b>', ['benchs'], { show: fixit('Dov sat on two benchs.') }) },
  mixed: [
    P('Which noun is proper?', sh('On Monday, the boys brought a rocket in a box.'), ['Monday', 'rocket', 'box'], 0, '<b>Monday</b> is the name of a day.'),
    P('Which noun is abstract?', sh('Shmuli felt pride in his robot.'), ['Shmuli', 'pride', 'robot'], 1, 'You cannot touch <b>pride</b>. It is a feeling.'),
    P('What kind of sentence is it?', sh('Dov made the body, and Shmuli made the ears.'), ['one simple sentence', 'a compound sentence', 'a fragment'], 1, 'Two subjects, each with its own predicate: compound.')
  ],
  check: [
    P(WP, sh('Dov put two buttons on the can.'), ['buttons', 'can', 'Dov'], 0, '<b>Buttons</b> names more than one.'),
    So('One or more than one?', SP, [['basket', 0], ['rugs', 1], ['class', 0], ['foxes', 1]], 'One: basket, class. More than one: rugs, foxes.'),
    P('Which is the plural of lunch?', '', ['lunchs', 'lunches', 'lunchies'], 1, 'Lunch ends in ch. Add es: <b>lunches</b>.'),
    W('How do you make bus plural? Who\'s right?', sh('Two ___ stopped at school.'), ['Dovid', 'Buses. Bus ends in s, so add es.'], ['Avi', 'Buss. Just add s.'], 0, 'Bus ends in s. Add es: <b>buses</b>.', { c: ['Chaim', 'Bus. It stays the same.'] }),
    B('The boys ate their lunches.', BP, 'Lunch ends in ch. Add es: <b>lunches</b>.', ['lunch', 'lunchs'], { show: sh('The boys ate their ___.') }),
    F(FE, ['dish', 'ear', 'box', 'nose'], ['dish', 'box'], 'Dish ends in sh, box in x: <b>dishes, boxes</b>.'),
    P(WS, sh('Two rabbits and a fox sat by the benches.'), ['rabbits', 'fox', 'benches'], 1, '<b>Fox</b> names one. It ends in x, but it is one fox.'),
    Sp('dishes', SPL, 'Eli dried the ___.', 'Dish ends in sh. Add es: <b>dishes</b>.'),
    P('Which is the plural of desk?', '', ['desks', 'deskes', 'desk'], 0, 'Desk ends in k. Just add s: <b>desks</b>.'),
    P('Which is the plural of fox?', '', ['foxs', 'fox', 'foxes'], 2, 'Fox ends in x. Add es: <b>foxes</b>.'),
    T('The boys put cans and cups in the basket.', ['boys', 'cans', 'cups'], TP, 'More than one: <b>boys, cans, cups</b>. Basket names one.'),
    P('How many plural nouns?', sh('Shmuli put two buttons on the can.'), ['1 plural noun', '2 plural nouns', '3 plural nouns'], 0, 'Just one: <b>buttons</b>. Shmuli and can name one.')
  ],
  done: { say: 'I can tell one from more than one!', pic: '/pics/g2-robot-c3p4.webp', alt: 'The boys clap; the rebbi smiles and holds Hop; Shmuli hugs Robo-Hop',
    made: 'The supply list', home: 'Find three things at home that come in more than one. Spell each plural.' }
});
