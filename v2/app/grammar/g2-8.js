/* v2/app/grammar/g2-8.js: Grammar Grade 2, Lesson 8: Plural nouns with -s and -es.
   SOURCE: skill and order from her grammar books (Grade 3 book lessons 22 and 27: Singular and Plural Nouns, Spelling Plural Nouns). Our own sentences (her rule).
   The rule taught: singular = one, plural = more than one. Most nouns add -s. Nouns that end in s, x, z, ch or sh add -es;
   you can hear the extra beat (box, box-es). Builds on: Lesson 7, nouns. Engine: gr-unit.js. Story: Shmuli and Eli's snack stand. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find, Sp = GR.spell;
var SE = ['Add -s', 'Add -es'];   /* rule 12: no 2-choice '-s or -es?' pick: he taps every word that takes -es (or just -s) from 6, or spells it */
GRU({
  id: 'gr-g2-8', code: 'GRAM.L02.08',
  skill: 'I can make nouns plural with -s and -es.',
  builds: 'Lesson 7: nouns',
  alt: { 'We sell bags of plums.': ['We sell bags of buns.'], 'Abba washed and dried the cups.': ['Abba dried and washed the cups.'] },
  photos: [['/pics/g1-snack-p2.webp', 'One boy holds up a plum and the other holds a bun at the stand'], ['/pics/g1-snack-p8.webp', 'Happy boys eat plums and buns at the stand'], ['/pics/g1-snack-p1.webp', 'Two boys carry a wooden snack stand through a courtyard']],
  hook: { label: 'More than one', title: 'One, or more than one?',
    pic: '/pics/g1-snack-p8.webp', alt: 'A crowd of happy boys eat plums and buns at the stand',
    pair: [{ text: 'One <b>plum</b>. Ten <b>plums</b>.' }, { text: 'One <b>box</b>. Two <b>boxes</b>.' }], point: 'Most nouns add -s. Ends in s, x, z, ch or sh? Add -es.',
    lines: ['One <b>plum</b>. Ten <b>plums</b>.', 'One <b>box</b>. Two <b>boxes</b>.', 'Today: how to write <b>more than one</b>.'] },
  hookb: F('Tap every word that means more than one.', ['plums', 'coin', 'buns', 'box', 'cups'], ['plums', 'buns', 'cups'], '<b>Plums, buns, cups</b> end in -s. They mean more than one.', { pay: 'The -s means more!' }),
  warm: [
    T('Abba put the buns on a tray.', ['Abba', 'buns', 'tray'], 'Tap the three nouns.', 'Nouns: <b>Abba, buns, tray</b>.'),
    So('Sort: noun or not a noun?', ['Noun', 'Not a noun'], [['basket', 0], ['jumped', 1], ['corner', 0], ['softly', 1]], 'Nouns: <b>basket, corner</b>.')
  ],
  teach: [
    { label: 'one or more', title: 'One is <em>singular</em>. More is <em>plural</em>.', text: 'Eli sold one plum and two buns.',
      steps: [['<b>Plum</b>: just one. It is <b>singular</b>.', [3], 'hA'], ['<b>Buns</b>: more than one. It is <b>plural</b>.', [6], 'hB'], ['Most nouns just add <b>-s</b>: bun, buns.', []]],
      end: 'One: singular. More than one: plural. Most add -s.' },
    { label: 'add -es', title: 'Some nouns need <em>-es</em>.', text: 'Abba packed two boxes of peaches.',
      steps: [['<b>Box</b> ends in <b>x</b>. Add <b>-es</b>: boxes.', [3], 'hD'], ['<b>Peach</b> ends in <b>ch</b>. Add <b>-es</b>: peaches.', [5], 'hD'], ['Say box-es. You hear an extra beat!', []]],
      end: 'Ends in x or ch? Add -es. You hear an extra beat.' },
    { label: 's, x, z, ch, sh', title: 'Learn the five <em>-es</em> endings.', text: 'The dishes and glasses are clean.',
      steps: [['<b>Dish</b> ends in <b>sh</b>: dishes.', [1], 'hD'], ['<b>Glass</b> ends in <b>s</b>: glasses.', [3], 'hD'], ['After <b>s, x, z, sh</b>, or <b>ch</b> as in peach: add -es. One quiz, two quizzes.', []]],
      end: 'Ends in s, x, z, sh, or ch as in peach? Add -es. Most other nouns add -s.' }
  ],
  we: [
    So('Sort: add -s or add -es?', SE, [['cup', 0], ['box', 1], ['coin', 0], ['dish', 1]], 'Add -s: <b>cups, coins</b>. Add -es: <b>boxes, dishes</b> (x, sh).', { hint: 'Look at the last letters.' }),
    W('Two of them. Who\'s right?', 'one dish, two ___', ['Dovid', 'dishs'], ['Chaim', 'dishes'], 1, '<b>Dish</b> ends in sh. Add -es: <b>dishes</b>.', { hint: 'Does it end in sh?', pay: 'Chaim heard the extra beat!' }),
    Sp('benches', 'Spell the word for more than one.', 'Zeidy sat on one of the ___.', '<b>Bench</b> ends in ch. Add -es: <b>benches</b>.', { hint: 'Bench ends in ch.' }),
    T('The boys carried cups and boxes.', ['boys', 'cups', 'boxes'], 'Tap the three plural nouns.', 'More than one: <b>boys, cups, boxes</b>.', { hint: 'Which nouns mean more than one?' })
  ],
  levels: ['Level 1: -s or -es?', 'Level 2: find the plurals', 'Level 3: spell it'],
  L1: [
    So('Sort: add -s or add -es?', SE, [['bun', 0], ['lunch', 1], ['plum', 0], ['glass', 1]], 'Add -es after ch and s: <b>lunches, glasses</b>.'),
    So('Sort: add -s or add -es?', SE, [['fox', 1], ['bag', 0], ['brush', 1], ['tray', 0]], 'Add -es after x and sh: <b>foxes, brushes</b>.'),
    F('Tap every word that takes -es.', ['bench', 'coin', 'bus', 'napkin', 'dish', 'cup'], ['bench', 'bus', 'dish'], 'They end in ch, s, sh: <b>benches, buses, dishes</b>. The others take just -s.'),
    F('Tap every word that takes just -s.', ['coin', 'fox', 'napkin', 'dress', 'plum', 'wish'], ['coin', 'napkin', 'plum'], 'They end in n and m: <b>coins, napkins, plums</b>. The others take -es.'),
    F('Tap every word that takes -es.', ['hat', 'peach', 'bun', 'glass', 'box', 'pen'], ['peach', 'glass', 'box'], 'They end in ch, s, x: <b>peaches, glasses, boxes</b>. The others take just -s.'),
    F('Tap every word that takes just -s.', ['lunch', 'coat', 'book', 'fox', 'bus', 'cup'], ['coat', 'book', 'cup'], 'They end in t, k, p: <b>coats, books, cups</b>. The others take -es.')
  ],
  L2: [
    T('Two boys ate three peaches.', ['boys', 'peaches'], 'Tap the two plural nouns.', 'More than one: <b>boys, peaches</b>.'),
    T('Eli washed the dishes and one cup.', ['Eli', 'cup'], 'Tap the two singular nouns.', 'Just one: <b>Eli, cup</b>. <b>dishes</b> is plural.'),
    T('The foxes ran past the benches.', ['foxes', 'benches'], 'Tap the two plural nouns.', 'More than one: <b>foxes, benches</b>.'),
    F('Tap every word that means more than one.', ['glasses', 'glass', 'dishes', 'dish', 'boxes', 'box'], ['glasses', 'dishes', 'boxes'], '<b>Glasses, dishes, boxes</b> end in -es: more than one. <b>glass</b> ends in s but is just one.'),
    P('Which is spelled right?', '', ['three boxs', 'three boxes', 'three boxxes'], 1, '<b>Box</b> ends in x. Add -es: <b>boxes</b>.'),
    P('Which is spelled right?', '', ['two lunches', 'two lunchs', 'two lunnches'], 0, '<b>Lunch</b> ends in ch. Add -es: <b>lunches</b>.')
  ],
  L3: [
    Sp('boxes', 'Spell the word for more than one.', 'Abba packed two ___.', '<b>box</b> + es = <b>boxes</b>.'),
    Sp('dishes', 'Spell the word for more than one.', 'Eli dried the ___.', '<b>dish</b> + es = <b>dishes</b>.'),
    Sp('plums', 'Spell the word for more than one.', 'We sold ten ___.', '<b>plum</b> + s = <b>plums</b>.'),
    Sp('glasses', 'Spell the word for more than one.', 'Zeidy filled two ___.', '<b>glass</b> + es = <b>glasses</b>.'),
    B('The foxes ran away.', 'Build it. Pick the right plural.', '<b>Fox</b> ends in x: <b>foxes</b>.', ['foxs'], { show: '<p class="spsent">The ___ ran away. (one fox, many ___)</p>' }),
    B('We need two brushes.', 'Build it. Pick the right plural.', '<b>Brush</b> ends in sh: <b>brushes</b>.', ['brushs'], { show: '<p class="spsent">We need two ___. (one brush, two ___)</p>' })
  ],
  big: { label: 'Fix the price list', pic: '/pics/g1-snack-p2.webp', alt: 'One boy holds up a plum and the other holds a bun at the stand',
    lines: ['<b>Shmuli\'s price list:</b>', 'Bunchs of grapes. Glasss of juice. Boxs of crackers.'],
    steps: [
      T('Bunchs of grapes. Glasss of juice. Boxs of crackers.', ['Bunchs', 'Glasss', 'Boxs'], 'Three plurals are spelled wrong. Tap them.', 'They need -es: <b>bunches, glasses, boxes</b>.', { pay: 'You found all three!' }),
      Sp('bunches', 'Fix it. Spell it right.', 'We sell ___ of grapes.', '<b>Bunch</b> ends in ch: <b>bunches</b>.', { from: 'bunchs', to: 'bunches' }),
      Sp('glasses', 'Fix it. Spell it right.', 'We sell ___ of juice.', '<b>Glass</b> ends in s: <b>glasses</b>.', { from: 'glasss', to: 'glasses' }),
      Sp('boxes', 'Fix it. Spell it right.', 'We sell ___ of crackers.', '<b>Box</b> ends in x: <b>boxes</b>.', { from: 'boxs', to: 'boxes' }),
      B('We sell bags of plums.', 'Add one more line to the list.', 'Plums or buns: both just add -s.', ['buns', 'bunes'], { to: '*', show: '<p class="spsent">We sell bags of ___.</p>' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote two lunchs. What went wrong?', wrote: 'Chaim wrote: <b>We packed two lunchs.</b>',
    opts: ['Lunch ends in ch. It needs -es.', 'Lunch has no plural.', 'He should write two lunch.'], right: 0,
    why: '<b>Lunch</b> ends in ch. You hear lunch-es. Add -es: <b>lunches</b>.', pay: 'It ends in ch, so it takes -es!',
    fix: Sp('lunches', 'Fix it. Spell it right.', 'We packed two ___.', '<b>lunch</b> + es = <b>lunches</b>.') },
  mixed: [
    T('Zeidy gave the rebbe a cake.', ['Zeidy', 'rebbe', 'cake'], 'Tap the three nouns.', 'Nouns: <b>Zeidy, rebbe, cake</b>.'),
    B('Abba washed and dried the cups.', 'Join them with and. Build it.', 'Say <b>Abba</b> once. Join the predicates.', ['Abba'], { show: '<p class="spsent">Abba washed the cups.<br>Abba dried the cups.</p>' }),
    P('Which is the action word?', '<b>Eli counted the pennies.</b>', ['pennies', 'counted', 'Eli'], 1, 'What did Eli do? He <b>counted</b>.'),
    So('Sort: sentence or fragment?', ['Sentence', 'Fragment'], [['The buns sold out.', 0], ['Two boxes of plums.', 1], ['Eli clapped.', 0], ['At the stand.', 1]], 'Sentences: <b>The buns sold out. Eli clapped.</b>')
  ],
  check: [
    So('Sort: add -s or add -es?', SE, [['spoon', 0], ['peach', 1], ['hat', 0], ['wish', 1]], 'Add -es after ch and sh: <b>peaches, wishes</b>.'),
    F('Tap every word that takes -es.', ['class', 'book', 'lunch', 'pen', 'box', 'hat'], ['class', 'lunch', 'box'], 'They end in s, ch, x: <b>classes, lunches, boxes</b>. The others take just -s.'),
    F('Tap every word that takes just -s.', ['book', 'dish', 'bun', 'bus', 'cup', 'peach'], ['book', 'bun', 'cup'], 'They end in k, n, p: <b>books, buns, cups</b>. The others take -es.'),
    Sp('benches', 'Spell the word for more than one.', 'The boys sat on the ___.', '<b>bench</b> + es = <b>benches</b>.'),
    Sp('cups', 'Spell the word for more than one.', 'Abba filled the ___.', '<b>cup</b> + s = <b>cups</b>.'),
    T('The boxes and the bags fell.', ['boxes', 'bags'], 'Tap the two plural nouns.', 'More than one: <b>boxes, bags</b>.'),
    W('Two of them. Who\'s right?', 'one wish, two ___', ['Chaim', 'wishs'], ['Naftali', 'wishes'], 1, '<b>Wish</b> ends in sh. Add -es: <b>wishes</b>.', { c: ['Avi', 'wish'] }),
    P('Which is spelled right?', '', ['two foxes', 'two foxs', 'two foxxes'], 0, '<b>Fox</b> ends in x: <b>foxes</b>.'),
    B('Eli bought three peaches.', 'Build it. Pick the right plural.', '<b>Peach</b> ends in ch: <b>peaches</b>.', ['peachs'], { show: '<p class="spsent">Eli bought three ___. (one peach, three ___)</p>' }),
    Sp('dishes', 'Spell the word for more than one.', 'We washed all the ___.', '<b>dish</b> + es = <b>dishes</b>.'),
    So('Sort: add -s or add -es?', SE, [['bus', 1], ['coat', 0], ['wish', 1], ['chair', 0]], 'Add -es after s and sh: <b>buses, wishes</b>.'),
    T('Three foxes hid behind the benches.', ['foxes', 'benches'], 'Tap the two plural nouns.', 'More than one: <b>foxes, benches</b>.')
  ],
  done: { say: 'I can add -s and -es to nouns!', pic: '/pics/g1-snack-p7.webp', alt: 'Boys share plums and challah at the stand while Abba and Zeidy laugh',
    made: 'The price list you fixed', home: 'Find three things at home with more than one. Do they take -s or -es?' }
});
