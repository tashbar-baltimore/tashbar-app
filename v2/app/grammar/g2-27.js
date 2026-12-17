/* v2/app/grammar/g2-27.js: Grammar Level 2, Lesson 27: a, an and the (GRAM.L02.26).
   SOURCE: skill and order from her grammar books (Grade 2 map row 26). Our own sentences (her rule).
   The rule taught: use an before a word that starts with a vowel sound (a, e, i, o, u); use a before other sounds.
   Look at the very next word (an old bell, a big bell). The points to one we already know.
   Checked against breaking words: an hour, an honest, a unicorn, a one, a uniform, a European follow the sound, not the letter:
   no word that starts with h, u, y or eu ever follows a or an here (Hop is a name and takes none); every an word starts with a, e, o
   and says that vowel (apple, egg, ant, ear, owl, old, oven, orange, empty).
   Two-right test: the fits in every a/an blank, so there is no a/an blank. A/an is judged in whole sentences (the wrong ones are
   wrong English: a apple, an rope, an apples) or on cards with no sentence. The three the-blanks are pinned by a note:
   '(the same bell)' takes only the; '(It is new to us.)' takes only a or an, and the next word decides which.
   Builds on: Lesson 26, adjectives (an old bell). Engine: gr-unit.js. Story: Ding! (g1-ding). Eli writes the note. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var AA = ['a', 'an'];
var AN = 'Tap every word that takes an.';
var RIGHT = 'Which one is right?';
var SORT = 'a or an? Sort.';
var OK = 'Tap every one that is right.';
GRU({
  id: 'gr-g2-27', code: 'GRAM.L02.26',
  skill: 'I can use a, an and the.',
  builds: 'Lesson 26: adjectives',
  photos: [['/pics/g1-ding-p1.webp', 'Zeidy hangs a big brass bell'], ['/pics/g1-ding-p7.webp', 'Pita pulls the bell rope'], ['/pics/g1-ding-p8.webp', 'The family laughs at the table']],
  hook: { label: 'Ding!', title: 'A apple, or an apple?',
    pic: '/pics/g1-ding-p8.webp', alt: 'Abba, Zeidy, Shmuli and Eli laugh at the table with challah, apples and carrots while Pita, wearing a napkin, tugs the bell rope and Hop nibbles a carrot',
    pair: [{ text: 'Shmuli ate <b>a</b> apple.' }, { text: 'Shmuli ate <b>an</b> apple.' }], point: 'Apple starts with a vowel. So we say an apple.',
    lines: ['<b>Shmuli ate a apple.</b>', '<b>Shmuli ate an apple.</b>', 'Today: a, an and the.'] },
  hookb: P(RIGHT, '', ['Eli has a egg.', 'Eli has an egg.', 'Eli has an bun.'], 1, 'Egg starts with e, a vowel: <b>an egg</b>.', { pay: 'An egg, right!' }),
  warm: [
    P('Which word tells what kind?', S('Zeidy hung a big bell.'), ['hung', 'big', 'bell'], 1, 'What kind of bell? A <b>big</b> bell.'),
    P('Which word tells how many?', S('Eli ate two apples.'), ['ate', 'two', 'apples'], 1, 'How many apples? <b>Two</b>.')
  ],
  teach: [
    { label: 'a', title: 'Use <em>a</em> before most words.', text: 'Zeidy hung a bell.',
      steps: [['<b>Bell</b> starts with b. B is not a vowel.', [3], 'hA'], ['So we use <b>a</b>: a bell.', [2], 'hB']],
      end: 'a bell, a rope, a fig' },
    { label: 'an', title: 'Use <em>an</em> before a vowel sound.', text: 'Shmuli ate an apple.',
      steps: [['<b>Apple</b> starts with the sound of a. A is a vowel.', [3], 'hA'], ['So we use <b>an</b>: an apple.', [2], 'hB']],
      end: 'The vowels: a, e, i, o, u. Say the first sound.' },
    { label: 'the next word', title: 'Look at the <em>next</em> word.', text: 'Zeidy has an old bell.',
      steps: [['The next word is <b>old</b>. It starts with o.', [3], 'hA'], ['So it is <b>an</b> old bell.', [2], 'hB']],
      end: 'an old bell, but a big bell' },
    { label: 'the', title: '<em>The</em> points to one we know.', text: 'Zeidy hung a bell. The bell rang.',
      steps: [['<b>A bell</b>: a bell we did not know yet.', [2, 3], 'hA'], ['<b>The bell</b>: the one we know.', [5, 6], 'hB']],
      end: 'The is for the one we know.' }
  ],
  we: [
    F(AN, ['apple', 'bell', 'egg', 'rope', 'owl', 'carrot'], ['apple', 'egg', 'owl'], '<b>Apple, egg, owl</b> start with a vowel.', { hint: 'Does it start with a, e, i, o or u?' }),
    So(SORT, AA, [['bell', 0], ['apple', 1], ['fig', 0], ['egg', 1]], 'a <b>bell</b>, a <b>fig</b>. an <b>apple</b>, an <b>egg</b>.', { hint: 'Say the first sound.' }),
    B('Shmuli ate an apple.', 'Build it.', 'Apple starts with a vowel: <b>an apple</b>.', ['a'], { hint: 'Apple starts with a.' }),
    W('Who\'s right?', 'Which one is right?', ['Naftali', 'Zeidy has a old bell. Bell starts with b.'], ['Binyamin', 'Zeidy has an old bell. Old starts with o.'], 1, 'Look at the very next word. Old starts with o: <b>an old bell</b>.', { c: ['Dovid', 'Zeidy has an bell. A bell is old.'], hint: 'Look at the very next word.', pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: a or an?', 'Level 2: the next word', 'Level 3: build it'],
  L1: [
    F(AN, ['egg', 'cup', 'ant', 'nut', 'oven', 'fig'], ['egg', 'ant', 'oven'], '<b>Egg, ant, oven</b> start with a vowel.'),
    P(RIGHT, '', ['Pita pulled an rope.', 'Pita pulled a rope.', 'Pita pulled a ropes.'], 1, 'Rope starts with r: <b>a rope</b>.'),
    So(SORT, AA, [['owl', 1], ['carrot', 0], ['ear', 1], ['pear', 0]], 'an <b>owl</b>, an <b>ear</b>. a <b>carrot</b>, a <b>pear</b>.'),
    P(RIGHT, '', ['Eli ate a apple.', 'Eli ate an apples.', 'Eli ate an apple.'], 2, 'One apple, and it starts with a: <b>an apple</b>.'),
    F(OK, ['an egg', 'a egg', 'a bell', 'an bell', 'an owl', 'a owl'], ['an egg', 'a bell', 'an owl'], '<b>an egg, a bell, an owl</b>.'),
    P('Which word fits?', S('Zeidy hung a bell. Then ___ bell rang. (the same bell)'), ['an', 'the', 'a'], 1, 'The same bell, one we know: <b>the</b> bell.')
  ],
  L2: [
    P(RIGHT, '', ['Hop ate an carrot.', 'Hop ate a carrot.', 'Hop ate an carrots.'], 1, 'Carrot starts with c: <b>a carrot</b>.'),
    W('Who\'s right?', 'Which one is right?', ['Chaim', 'Shmuli has an hat. A hat is one thing.'], ['Avi', 'Shmuli has a hat. H is not a vowel.'], 1, 'Hat starts with h, not a vowel: <b>a hat</b>. Hats is more than one, so it takes no a.', { c: ['Yehuda', 'Shmuli has a hats. Hats starts with h.'] }),
    So(SORT, AA, [['old bell', 1], ['big bell', 0], ['egg', 1], ['bun', 0]], 'Look at the next word: an <b>old</b> bell, a <b>big</b> bell.'),
    P('Which word fits?', S('Eli found ___ egg. (It is new to us.)'), ['the', 'an', 'a'], 1, 'New to us, and egg starts with e: <b>an</b> egg.'),
    P(RIGHT, '', ['Pita has a empty bowl.', 'Pita has an empty bowl.', 'Pita has an bowl.'], 1, 'Empty starts with e: <b>an empty bowl</b>.'),
    F(OK, ['a apple', 'an apple', 'a rope', 'an rope', 'an ant', 'a ant'], ['an apple', 'a rope', 'an ant'], '<b>an apple, a rope, an ant</b>.')
  ],
  L3: [
    B('Shmuli ate an apple.', 'Build it.', '<b>an apple</b>', ['a']),
    B('Zeidy hung an old bell.', 'Build it.', 'Old starts with o: <b>an old bell</b>.', ['a']),
    B('Pita pulled a rope.', 'Build it.', 'Rope starts with r: <b>a rope</b>.', ['an']),
    B('Eli found an egg.', 'Build it.', 'Egg starts with e: <b>an egg</b>.', ['a']),
    B('Hop ate a carrot.', 'Build it.', 'Carrot starts with c: <b>a carrot</b>.', ['an']),
    B('Abba cut an orange.', 'Build it.', 'Orange starts with o: <b>an orange</b>.', ['a'])
  ],
  big: { label: 'Fix Eli\'s bell note', pic: '/pics/g1-ding-p7.webp', alt: 'Eli points and laughs as Pita the donkey pulls the bell rope with its teeth, making the bell ring, while Hop giggles on the ground',
    lines: ['<b>Eli\'s bell note:</b>', 'Zeidy hung a old bell. Pita pulled an rope. A egg fell. An carrot fell too.'],
    steps: [
      T('Zeidy hung a old bell. Pita pulled an rope. A egg fell. An carrot fell too.', ['a', 'an', 'A', 'An'], 'Four words are wrong. Tap them.', 'Look at the next word each time: <b>an</b> old, <b>a</b> rope, <b>An</b> egg, <b>A</b> carrot.', { mark: 'fix', pay: 'You found all four!' }),
      B('Zeidy hung an old bell.', 'Fix it. Build it right.', 'Old starts with o: <b>an old bell</b>.', ['a'], { from: 'Zeidy hung a old bell.', to: 'Zeidy hung an old bell.' }),
      B('Pita pulled a rope.', 'Fix it. Build it right.', 'Rope starts with r: <b>a rope</b>.', ['an'], { from: 'Pita pulled an rope.', to: 'Pita pulled a rope.' }),
      B('An egg fell.', 'Fix it. Build it right.', 'Egg starts with e: <b>An egg</b>.', ['a'], { from: 'A egg fell.', to: 'An egg fell.' }),
      B('A carrot fell too.', 'Fix it. Build it right.', 'Carrot starts with c: <b>A carrot</b>.', ['an'], { from: 'An carrot fell too.', to: 'A carrot fell too.' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>Eli ate a apple.</b>',
    opts: ['Nothing is wrong.', 'Apple starts with a vowel: an apple.', 'Apple needs a capital letter: Apple.'], right: 1,
    why: 'Apple starts with a, a vowel: <b>an apple</b>.', pay: 'An apple, right!',
    fix: B('Eli ate an apple.', 'Fix it. Build it right.', '<b>an apple</b>', ['a']) },
  mixed: [
    P('Which word tells what kind?', S('Pita pulled a long rope.'), ['pulled', 'long', 'rope'], 1, 'What kind of rope? A <b>long</b> rope.'),
    P(RIGHT, '', ['Abba ate a egg.', 'Abba ate an egg.', 'Abba ate an eggs.'], 1, 'Egg starts with e: <b>an egg</b>.'),
    P('Which short word means the same?', S('He is in the garden.'), ['he\'s', 'I\'m', 'we\'re'], 0, 'He is: <b>he\'s</b>.'),
    P('What can take the place of the bold?', S('<b>The bell</b> rang.'), ['He', 'It', 'They'], 1, 'One thing: <b>it</b>.'),
    P('Which word fits?', S('Shmuli and Eli ate ___ apples. (They belong to both boys.)'), ['his', 'their', 'my'], 1, 'Two boys own them: <b>their</b>.')
  ],
  check: [
    F(AN, ['owl', 'bun', 'egg', 'cup', 'ant', 'pear'], ['owl', 'egg', 'ant'], '<b>Owl, egg, ant</b> start with a vowel.'),
    P(RIGHT, '', ['Eli found a egg.', 'Eli found an egg.', 'Eli found an eggs.'], 1, 'Egg starts with e: <b>an egg</b>.'),
    So(SORT, AA, [['apple', 1], ['rope', 0], ['old hat', 1], ['red hat', 0]], 'an <b>apple</b>, an <b>old</b> hat. a <b>rope</b>, a <b>red</b> hat.'),
    B('Zeidy hung an old bell.', 'Build it.', 'Old starts with o: <b>an old bell</b>.', ['a']),
    P('Which word fits?', S('Pita found ___ carrot. (It is new to us.)'), ['an', 'a', 'the'], 1, 'New to us, and carrot starts with c: <b>a</b> carrot.'),
    W('Who\'s right?', 'Which one is right?', ['Avrumi', 'Hop ate a carrot. C is not a vowel.'], ['Dovid', 'Hop ate an carrot. A carrot is food.'], 0, 'Carrot starts with c, not a vowel: <b>a carrot</b>. A goes with one carrot, not carrots.', { c: ['Chaim', 'Hop ate a carrots. Carrots starts with c.'] }),
    F(OK, ['an owl', 'a owl', 'a fig', 'an fig', 'an egg', 'a egg'], ['an owl', 'a fig', 'an egg'], '<b>an owl, a fig, an egg</b>.'),
    P(RIGHT, '', ['Abba cut a orange.', 'Abba cut an orange.', 'Abba cut an oranges.'], 1, 'Orange starts with o: <b>an orange</b>.'),
    B('Pita pulled a rope.', 'Build it.', 'Rope starts with r: <b>a rope</b>.', ['an']),
    So(SORT, AA, [['ear', 1], ['nut', 0], ['oven', 1], ['can', 0]], 'an <b>ear</b>, an <b>oven</b>. a <b>nut</b>, a <b>can</b>.'),
    P(RIGHT, '', ['Shmuli has an empty cup.', 'Shmuli has a empty cup.', 'Shmuli has an cup.'], 0, 'Empty starts with e: <b>an empty cup</b>.'),
    B('Eli ate an apple.', 'Build it.', '<b>an apple</b>', ['a'])
  ],
  done: { say: 'I can use a, an and the!', pic: '/pics/g1-ding-p1.webp', alt: 'Zeidy smiles as he hangs a big brass bell on a wooden frame while Shmuli and Eli clap their hands and Hop peeks over the top',
    made: 'Eli\'s bell note you fixed', home: 'Say it at home: an apple, a cup.' }
});
