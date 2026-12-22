/* v2/app/reading/r4-6.js: Reading Level 4, Lesson 6: Nonfiction, the steps in order (RDG.L04.06). Seat RD.
   SOURCE: her Reaching Higher shape (canva.md section 4): a text in short chunks, questions that climb from recall to why,
   one word-study strand (here: base word + ing: fly, flying; sip, sipping; make, making), the big idea at the end.
   Our own nonfiction text, How Bees Make Honey (Niflaos HaBorei). Engine: ../grammar/gr-unit.js as it is.
   Facts (checked): a field bee sips nectar with its long tongue, keeps it in its honey stomach (crop), flies back, passes it
   mouth to mouth to a house bee; house bees work it, put it in wax cells, fan off the water with their wings till it is thick;
   then they cap each cell with wax.
   Rules taught: step words (first, then, next, last) show the order; with no step words, the order of the sentences shows it;
   ask: what has to happen before this?
   Two-right test: every "what comes next / first" pick offers steps from other places in the order only; ing builds pin the
   spelling with one decoy (the wrong spelling).
   Who's right?: Tzvi Hirsch (we), Avrumi (L2), Yehuda (check); oops Naftali.
   Builds on: Level 4, Lesson 5 (the message). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var ix = function (t, ph) { var w = t.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g), p = ph.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g);
  for (var i = 0; i <= w.length - p.length; i++) { if (p.every(function (x, k) { return w[i + k] === x; })) return p.map(function (_, k) { return i + k; }); }
  throw new Error('ix: ' + ph); };
var RT = 'Who\'s right?', WN = 'What happens right after this?', WF = 'Which word fits?';
var CH = [
  'First, a bee flies to a flower. It sips the sweet nectar with its long tongue.',
  'The bee keeps the nectar in a special honey stomach. Then it flies back to the hive.',
  'In the hive, it passes the nectar to a house bee, mouth to mouth.',
  'Next, the house bees work the nectar. They put it into little wax cells.',
  'They fan the cells with their wings. The water dries up, and the nectar gets thick. Now it is honey!',
  'Last, they close each cell with a wax cap. The honey stays good all winter.',
  'Who taught the tiny bee to do all of this? Hashem made it able to.'
];
var t1 = 'First, the bee flies to a flower. Then it flies back to the hive.',
  t2 = 'The bees fan the cells. The water dries up. The nectar gets thick.',
  t3 = 'The bee puts nectar in a cell. Before that, it gets nectar from a flower.';
RDU({
  pages: CH, pics: ['/pics/w48-beehive.webp','/pics/w48-beehive.webp','/pics/bees-on-flower-pollen.webp','/pics/bees-on-flower-pollen.webp','/pics/honey-bees-on-yellow-comb.webp','/pics/honey-bees-on-yellow-comb.webp','/pics/wpara3-honeycomb-dipper.webp'],
  alts: ['Two boys watch a beekeeper hold up a frame of honeycomb in a blossoming apple orchard', 'Two boys watch a beekeeper hold up a frame of honeycomb in a blossoming apple orchard', 'Two honey bees on a white flower with a yellow middle', 'Two honey bees on a white flower with a yellow middle', 'Many honey bees walking on a yellow honeycomb', 'Many honey bees walking on a yellow honeycomb', 'A wooden honey dipper on pieces of honeycomb with a drop of honey (a crop of honey-jars-and-honeycomb without the jar labels, for a label screen)'],
  id: 'rd-r4-6', code: 'RDG.L04.06', game: { game: 'word-tower', skill: 'RDG.L04.06' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell the steps of a process in order.',
  builds: 'Level 4, Lesson 5: the message',
  photos: [['/pics/bees-on-flower-pollen.webp', 'Two honey bees on a white flower with a yellow middle'], ['/pics/honey-bees-on-yellow-comb.webp', 'Many honey bees walking on a yellow honeycomb'], ['/pics/wpara3-honeycomb-dipper.webp', 'A wooden honey dipper on pieces of honeycomb']],
  hook: { label: 'How Bees Make Honey', title: 'Steps in order',
    pic: '/pics/w48-beehive.webp', alt: 'Two boys watch a beekeeper hold up a frame of honeycomb',
    lines: ['<b>A tiny bee makes sweet honey.</b>', 'How does it do it?', 'Today: tell the steps in order.'] },
  hookb: P('What does the bee drink?', CH[0], ['nectar', 'cold water', 'milk from a cow'], 0, 'It sips <b>the sweet nectar</b>.', { pay: 'Nectar!' }),
  warm: [
    P('What is the message?', 'Eli found a pen in shul. He gave it to the gabbai.', ['Give back what you find.', 'Every shul has a lot of pens.', 'Pens can write.'], 0, 'He gave it back: <b>give back what you find</b>.'),
    P(WF, '<b>“Shh!” Abba ___. “The baby is sleeping.”</b>', ['whispered', 'shouted', 'cheered'], 0, 'A sleeping baby: <b>whispered</b>.')
  ],
  teach: [
    { label: 'step words', title: 'Step words show the order', text: t1,
      steps: [['<b>First</b>: this happens before the rest.', ix(t1, 'First'), 'hA'], ['<b>Then</b>: this comes after it.', ix(t1, 'Then'), 'hD']],
      end: 'First, then, next, last: step words show the order.' },
    { label: 'no step words', title: 'Read the sentences in order', text: t2,
      steps: [['No step word. Read the sentences <b>one by one</b>.', ix(t2, 'The bees fan the cells'), 'hA'], ['Each one comes <b>after</b> the one before it.', ix(t2, 'The nectar gets thick'), 'hD']],
      end: 'No step words? The order of the sentences shows it.' },
    { label: 'before this', title: 'What has to come first?', text: t3,
      steps: [['The bee puts nectar in a cell.', ix(t3, 'The bee puts nectar in a cell'), 'hA'], ['What must come <b>before</b>? It gets nectar from a flower.', ix(t3, 'it gets nectar from a flower'), 'hD']],
      end: 'Ask: what has to happen before this?' }
  ],
  we: [
    P('Where does the bee keep the nectar?', CH[1], ['in its honey stomach', 'in a bag on its legs', 'in a flower'], 0, 'It keeps it <b>in a special honey stomach</b>.', { hint: 'Read the first sentence.' }),
    T(CH[1] + ' ' + CH[2], ['Then'], 'Tap the step word.', '<b>Then</b> is a step word.', { hint: 'First, then, next, last.' }),
    P(WN, CH[2], ['The house bees work the nectar.', 'The bee flies out to a flower.', 'They close each cell with a wax cap.'], 0, 'After it passes the nectar: <b>the house bees work it</b>.', { hint: 'What has to happen before this?' }),
    W(RT, CH[4] + ' How does nectar turn into honey?', ['Tzvi Hirsch', 'They fan it. The water dries up.'], ['Naftali', 'They mix in sugar from the store.'], 0, 'Tzvi Hirsch uses the text: <b>The water dries up, and the nectar gets thick.</b>', { c: ['Binyamin', 'It turns to honey in the flower.'], hint: 'Who uses the words in the text?', pay: 'Tzvi Hirsch used the text!' })
  ],
  levels: ['Level 1: put the steps in order', 'Level 2: How Bees Make Honey', 'Level 3: adding ing'],
  L1: [
    P('What happens first?', 'Last, Dov ate the toast. First, he put bread in the toaster. Then he spread jam.', ['He put bread in the toaster.', 'He ate the toast.', 'He spread jam on the toast.'], 0, 'The step word <b>First</b>: he put bread in.'),
    P('What comes right after the seed?', 'Eli plants a seed. A small sprout comes up. It grows into a tree.', ['a small sprout', 'a tall tree', 'a big red apple'], 0, 'Sentence order: seed, then <b>a small sprout</b>.'),
    P('What must come before this?', 'Chaim pours the milk into his cereal.', ['He opens the milk.', 'He eats the cereal.', 'He goes to school.'], 0, 'To pour it, first <b>he opens the milk</b>.'),
    P('Which word is a step word?', '', ['next', 'sweet', 'bee'], 0, '<b>Next</b> shows the order.'),
    P('No step words. What shows the order?', '', ['the order of the sentences', 'the longest word', 'the title at the top of it'], 0, '<b>The order of the sentences</b> shows it.'),
    P('What happens last?', 'First, Avrumi washed his hands. Next, he made a bracha. Last, he ate the apple.', ['He ate the apple.', 'He washed his hands.', 'He made a bracha.'], 0, '<b>Last</b>, he ate the apple.'),
    P('What do you ask to find the order?', '', ['What has to happen before this?', 'Who is the nicest one?', 'How many words are there?'], 0, 'Ask: <b>what has to happen before this?</b>')
  ],
  L2: [
    P('What does the bee use to sip?', CH[0], ['its long tongue', 'its wings', 'its six little legs'], 0, 'It sips <b>with its long tongue</b>.'),
    P('Where does the bee fly with the nectar?', CH[1], ['back to the hive', 'to a pond', 'to another bee far away'], 0, '<b>It flies back to the hive.</b>'),
    P('How does the bee pass the nectar on?', CH[2], ['mouth to mouth', 'in a little wax box', 'on its back'], 0, 'It passes it <b>mouth to mouth</b>.'),
    W(RT, CH[3] + ' What do the house bees do first?', ['Avrumi', 'They work the nectar. Then they put it in cells.'], ['Chaim', 'They close the cells with a cap.'], 0, 'Avrumi uses the step word: <b>Next, the house bees work the nectar.</b>', { c: ['Dovid', 'They fly to a flower.'], pay: 'Avrumi used the text!' }),
    P('Why do they fan the cells?', CH[4], ['to dry up the water', 'to wake up the bees', 'to make a buzzing song'], 0, '<b>The water dries up</b>, and it gets thick.'),
    P('What do they do last?', CH[5], ['close each cell with wax', 'fly out to the flowers', 'fan the cells with their wings'], 0, '<b>Last</b>, they close each cell with a wax cap.'),
    P('Who made the bee able to do this?', CH[6], ['Hashem', 'the beekeeper', 'the house bees'], 0, '<b>Hashem made it able to.</b>')
  ],
  L3: [
    So('Add ing. How?', ['just add ing', 'double the last letter', 'drop the e'], [['fly, flying', 0], ['work, working', 0], ['sip, sipping', 1], ['fan, fanning', 1], ['make, making', 2], ['close, closing', 2]], 'Just add: <b>flying, working</b>. Double: <b>sipping, fanning</b>. Drop e: <b>making, closing</b>.'),
    P(WF, '<b>The bee is ___ nectar.</b>', ['sipping', 'siping', 'sipeing'], 0, 'Short vowel, one last letter: double it. <b>sipping</b>.'),
    P(WF, '<b>The bees are ___ honey.</b>', ['making', 'makeing', 'makking'], 0, 'Drop the e: <b>making</b>.'),
    P(WF, '<b>The bee is ___ home.</b>', ['flying', 'flyying', 'fliing'], 0, 'Just add ing: <b>flying</b>.'),
    P(WF, '<b>They are ___ the cells.</b>', ['fanning', 'faning', 'fanneing'], 0, 'Double the n: <b>fanning</b>.'),
    B('The bees are closing the cells.', 'Fix it. Build it.', 'Drop the e: <b>closing</b>.', ['closeing'], { show: fixit('The bees are closeing the cells.') })
  ],
  big: { label: 'The honey steps card', pic: '/pics/honey-bees-on-yellow-comb.webp', alt: 'Many honey bees walking on a yellow honeycomb',
    lines: ['<b>Make a card: How Bees Make Honey.</b>', 'Put the steps in order.'],
    steps: [
      P('Step 1. What happens first?', '', ['A bee sips nectar from a flower.', 'The bees fan the cells.', 'They close each cell with a wax cap.'], 0, '<b>First, a bee flies to a flower.</b>', { to: '1. A bee sips nectar from a flower.' }),
      P('Step 2. What comes next?', '', ['It flies back to the hive.', 'They put a wax cap on.', 'The nectar gets thick and sweet.'], 0, '<b>Then it flies back to the hive.</b>', { to: '2. It flies back to the hive.' }),
      P('Step 3. In the hive?', '', ['It passes the nectar to a house bee.', 'It sips from a flower.', 'They close the cells.'], 0, '<b>It passes the nectar to a house bee.</b>', { to: '3. It passes it to a house bee.' }),
      P('Step 4. Then?', '', ['They put it in wax cells.', 'A bee flies to a flower.', 'The honey stays all winter.'], 0, '<b>They put it into little wax cells.</b>', { to: '4. They put it in wax cells.' }),
      B('They fan the cells with their wings.', 'Step 5. Build it.', 'Step 5: <b>they fan the cells</b>, and the water dries up.', ['sip'], { low: false }),
      So('Sort them.', ['before the hive', 'in the hive'], [['It sips nectar.', 0], ['It flies to a flower.', 0], ['They fan the cells.', 1], ['They put on a wax cap.', 1]], 'At the flower first, <b>then in the hive</b>.')
    ] },
  oops: { who: 'Naftali', say: 'Naftali has an answer. What went wrong?', wrote: 'What happens first? Naftali says: <b>They close each cell with a wax cap.</b>',
    opts: ['That is the last step, not the first.', 'Cell needs a capital.', 'Wax is not a word.'], right: 0,
    why: 'The step word <b>Last</b> tells you. First, a bee flies to a flower.', pay: 'Look for the step word!',
    fix: B('First, a bee flies to a flower.', 'Fix it. Build it.', 'The first step: <b>a bee flies to a flower</b>.', ['Last'], { low: false, show: fixit('Last, a bee flies to a flower.') }) },
  mixed: [
    P('What is the message?', 'Dov did not give up. He tried again and again. At last he could ride his bike.', ['Do not give up.', 'Bikes are fun to ride.', 'Ride fast.'], 0, 'He tried again: <b>do not give up</b>.'),
    P('How does Shmuli feel?', 'Shmuli got a new sefer. He hugs it and smiles.', ['happy', 'tired', 'cold'], 0, 'He hugs it and smiles: <b>happy</b>.'),
    P('What does “lend a hand” mean?', 'The bags are heavy. Can you lend a hand?', ['help', 'give your hand away', 'wave'], 0, 'Heavy bags: <b>help</b>.'),
    P(WF, '<b>“Can I come?” Eli ___.</b>', ['asked', 'answered', 'told'], 0, 'A question mark: <b>asked</b>.')
  ],
  check: [
    P('What does the bee sip?', CH[0], ['nectar', 'honey', 'water'], 0, 'It sips <b>the sweet nectar</b>.'),
    P(WN, CH[1], ['It passes the nectar to a house bee.', 'It sips from a flower.', 'It puts a wax cap on each cell of honey.'], 0, 'In the hive, <b>it passes the nectar to a house bee</b>.'),
    W(RT, CH[5] + ' When do they close the cells?', ['Yehuda', 'Last. The step word is last.'], ['Chaim', 'First, before the nectar comes.'], 0, 'Yehuda uses the step word: <b>Last</b>.', { c: ['Dovid', 'In the morning.'] }),
    P(WF, '<b>The bee is ___ to a flower.</b>', ['flying', 'flyying', 'fliing'], 0, 'Just add ing: <b>flying</b>.'),
    P('Which word is a step word?', '', ['first', 'bee', 'sweet'], 0, '<b>First</b> shows the order.'),
    P('What makes the nectar thick?', CH[4], ['The water dries up.', 'The bees add sugar.', 'The sun bakes it.'], 0, '<b>The water dries up</b>, and the nectar gets thick.'),
    P('What must come before the bees fan?', '', ['They put nectar in cells.', 'They close the cells with wax.', 'The honey stays good.'], 0, 'First the nectar goes <b>into the cells</b>.'),
    P(WF, '<b>He is ___ the fan.</b>', ['using', 'useing', 'ussing'], 0, 'Drop the e: <b>using</b>.'),
    B('The bee is sipping nectar.', 'Fix it. Build it.', 'Double the p: <b>sipping</b>.', ['siping'], { show: fixit('The bee is siping nectar.') }),
    P('What does the wax cap do?', CH[5], ['keeps the honey good', 'makes the honey sweet', 'calls the bees'], 0, '<b>The honey stays good all winter.</b>'),
    P('No step words. What happens second?', 'Moshe ties his shoes. He opens the door. He walks to shul.', ['He opens the door.', 'He ties his shoes.', 'He walks to shul.'], 0, 'Sentence order: shoes, then <b>he opens the door</b>.'),
    P('What happens first?', 'Next, Eli dries the cup. First, he washes it. Last, he puts it away.', ['He washes the cup.', 'He dries the cup.', 'He puts it away.'], 0, 'The step word <b>First</b>: he washes it.')
  ],
  done: { say: 'I can tell the steps in order!', pic: '/pics/wpara3-honeycomb-dipper.webp', alt: 'A wooden honey dipper on pieces of honeycomb',
    made: 'The honey steps card', home: 'At home, tell how you make a sandwich. First, then, last.' }
});
