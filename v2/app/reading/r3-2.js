/* v2/app/reading/r3-2.js: Reading Level 3, Lesson 2: Think about it: why did it happen? (RDG.L03.02). Seat RD.
   SOURCE: her Reaching Higher unit shape (canva.md section 4): questions climb from recall to "Think about it: why ...?"; one
   word-study strand per story (here: fix the misspelled words). Our own story, The Flat Cake, on the library's g1-cake pictures.
   Engine: ../grammar/gr-unit.js as it is. Rule 11: present tense, no -ed/-ing/-est word over 4 letters (the cream is 'sweet white
   cream', never icing).
   Rules taught: why asks for the reason, what made it happen; because comes right before the reason; with no clue word, the reason can
   come first (Hop smells the cake. He jumps up.).
   Break-tested: 'since' was left out (it also tells time: since Sunday); 'so' was left out (it comes before the result, not the
   reason); Abba's laugh is never asked about (the story never says why).
   Two-right test: a why-question never offers a second true cause: 'Why does Hop jump?' never offers 'He smells the cake' (smelling
   leads to wanting a taste), and when the part on the screen holds the smell, that choice is not there. 'Which sentence tells why ...'
   offers the reason, the event itself and a sentence from elsewhere. The oops build has no comma tile, so 'Because Hop lands on it the
   cake is flat' is not a second build.
   Who's right?: Naftali (we), Dovid (L2), Avi (check). Builds on: Level 3, Lesson 1 (find the detail). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WS = 'Which sentence tells why';
var CH = [
  'Shmuli and Abba are in the bakery. They pour flour and eggs into a big bowl. Hop sits in a sack of flour.',
  'Shmuli stirs and stirs. Abba puts the pan in the hot oven. The cake must bake a long time.',
  'Now the cake is tall, with sweet white cream on top. Shmuli smiles. It is a gift for Zeidy!',
  'Hop smells the cake. He wants a taste. Hop jumps up, high in the air!',
  'Hop lands on the cake. The stand tips over. Now the cake is flat as a plate!',
  'Shmuli holds his head. Oh no! The gift is a mess. But Abba just laughs.',
  'Then the door opens. It is Zeidy! He sees the flat cake.',
  'Zeidy tastes the cake. “It is the best cake. You made it for me!”'
];
/* RD3-FIX 2026-12-22 (REV-RD3 review: the check re-asked The Flat Cake): the check is on a NEW story, The Torn Bag, told on the
   library picture g2-flour-bag-torn (flour spills off the counter; one boy stamps his foot, the other runs for the broom). */
var NS = { title: 'The Torn Bag', pic: '/pics/g2-flour-bag-torn.webp',
  alt: 'Flour spills off the kitchen counter onto the floor; one boy stamps his foot with a frown while the other runs to get the broom',
  text: 'Moshe wants to bake a cake for Shabbos, so he pulls a bag of flour off the shelf. The bag is old, so it tears. Flour spills on the counter and on the floor! Moshe stamps his foot because he is upset. Yanky runs to get the broom. He wants to help clean up.' };
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/g1-cake-p1.webp','/pics/g1-cake-p2.webp','/pics/g1-cake-p3.webp','/pics/g1-cake-p4.webp','/pics/g1-cake-p5.webp','/pics/g1-cake-p6.webp','/pics/g1-cake-p7.webp','/pics/g1-cake-p8.webp'],
  alts: ['Shmuli and Abba pour flour and eggs into a big blue-patterned mixing bowl in the bakery, with Hop peeking out of a flour sack', 'Shmuli stirs the batter hard with a wooden spoon while Abba slides a cake pan into the brick oven and Hop sniffs the air from a stool', 'Shmuli rests his chin on his hands and imagines Zeidy smiling in a thought bubble, as he looks at a tall frosted cake on a stand with Hop\'s tail peeking out behind it', 'Hop leaps through the air toward the cake as Shmuli and Abba look on, startled', 'Shmuli and Hop stare in shock at the flat cake splattered on the table, with the empty cake stand tipped over beside it', 'Shmuli throws up his arms in dismay at the flat cake while Abba laughs behind his hand and Hop peeks out from under the tablecloth', 'Zeidy opens the bakery door with his arms wide and a big smile as Shmuli and Abba look on, with the flat cake on the table and Hop peeking from behind Abba', 'Zeidy holds up a plate with a piece of the flat cake while he, Shmuli and Abba laugh, with Hop sitting in a flour sack'],
  id: 'rd-r3-2', code: 'RDG.L03.02', game: { game: 'word-tower', skill: 'RDG.L03.02' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell why something happens in a story.',
  builds: 'Level 3, Lesson 1: find the detail',
  photos: [['/pics/g1-cake-p1.webp', 'Shmuli and Abba pour flour and eggs into a big mixing bowl in the bakery while Hop peeks out of a flour sack'], ['/pics/g1-cake-p4.webp', 'Hop leaps through the air toward the cake as Shmuli and Abba look on, startled'], ['/pics/g1-cake-p7.webp', 'Zeidy opens the bakery door with his arms wide as Shmuli and Abba look on, with the flat cake on the table']],
  hook: { label: 'The Flat Cake', title: 'Why did it happen?',
    pic: '/pics/g1-cake-p3.webp', alt: 'Shmuli rests his chin on his hands and dreams of Zeidy smiling as he looks at a tall frosted cake on a stand',
    lines: ['<b>Shmuli bakes a cake for Zeidy.</b>', 'Then it is flat! Why?', 'Today: find the reason.'] },
  hookb: P('What is the cake for?', CH[2], ['a gift for Zeidy', 'a snack for Hop', 'the window of the shop'], 0, 'It says: <b>It is a gift for Zeidy!</b>', { pay: 'A gift!' }),
  warm: [
    P('Who is in the bakery?', CH[0], ['Shmuli and Abba', 'Eli and Zeidy', 'Shmuli and Eli'], 0, 'It says: <b>Shmuli and Abba</b> are in the bakery.'),
    P('Where does Hop sit?', CH[0], ['in a sack of flour', 'in the big bowl', 'on the oven'], 0, 'It says: Hop sits <b>in a sack of flour</b>.')
  ],
  teach: [
    { label: 'the reason', title: 'Why? Find the reason.', text: 'Hop wants a taste, so he jumps up.',
      steps: [['What happens? <b>He jumps up</b>.', [6, 7, 8], 'hB'], ['Why? <b>Hop wants a taste</b>. That is the reason.', [0, 1, 2, 3], 'hA']],
      end: 'Why asks for the reason. Find what made it happen.' },
    { label: 'because', title: 'Because points to it.', text: 'The cake is flat because Hop lands on it.',
      steps: [['<b>Because</b> comes right before the reason.', [4], 'hD'], ['Why is it flat? <b>Hop lands on it</b>.', [5, 6, 7, 8], 'hA']],
      end: 'Because comes right before the reason.' },
    { label: 'no clue word', title: 'No clue word? Think.', text: 'Hop smells the cake. He jumps up.',
      steps: [['What happens? <b>He jumps up</b>.', [5, 6, 7], 'hB'], ['Why? He <b>smells the cake</b>. The reason comes first.', [1, 2, 3], 'hA']],
      end: 'The reason can come before what happens. Read it all.' }
  ],
  we: [
    P('Why does the pan go in the oven?', CH[1], ['so the cake can bake', 'so the pan gets clean', 'so Hop can not get it'], 0, 'It says: <b>The cake must bake</b> a long time.', { hint: 'Read the last sentence.' }),
    W(RT, 'Now the cake is tall, with sweet white cream on top. Shmuli smiles. It is a gift for Zeidy! Why does Shmuli make the cake?', ['Naftali', 'It is a gift for Zeidy. It says so.'], ['Avi', 'He wants a snack. It looks sweet.'], 0, 'It says: <b>It is a gift for Zeidy!</b>', { c: ['Dovid', 'Abba tells him to. Abba is the baker.'], hint: 'Find the words that tell why.', pay: 'Naftali got it!' }),
    T('He wants a taste. Hop jumps up, high in the air!', ['wants', 'taste'], 'Why does Hop jump? Tap the 2 words.', 'He <b>wants</b> a <b>taste</b>. That is why he jumps.', { hint: 'The reason comes first.' }),
    P('Why is the cake flat?', CH[4], ['Hop lands on it.', 'It is not in the oven.', 'Abba sits on it.'], 0, 'It says: <b>Hop lands on the cake.</b>', { hint: 'What happens just before?' })
  ],
  levels: ['Level 1: find because', 'Level 2: think it out', 'Level 3: which sentence tells why?'],
  L1: [
    P('Why is the gift a mess?', 'The gift is a mess because the cake is flat.', ['The cake is flat.', 'Zeidy is late.', 'The oven is cold.'], 0, 'After because: <b>the cake is flat</b>.'),
    P('Why does Shmuli smile?', 'Shmuli smiles because the cake is so tall.', ['The cake is so tall.', 'Hop is in the sack of flour.', 'Abba laughs.'], 0, 'After because: <b>the cake is so tall</b>.'),
    P('Why must they wait?', 'They must wait because the cake must bake.', ['The cake must bake.', 'The door of the shop is shut.', 'Zeidy is not home.'], 0, 'After because: <b>the cake must bake</b>.'),
    P('Why does the stand tip over?', 'The stand tips over because Hop lands on the cake.', ['Hop lands on the cake.', 'Shmuli bumps it with his arm.', 'The cake is too big.'], 0, 'After because: <b>Hop lands on the cake</b>.'),
    P('Why does Hop want the cake?', 'Hop wants the cake because it smells so sweet.', ['It smells so sweet.', 'He is cold and wants to get warm.', 'It is his gift.'], 0, 'After because: <b>it smells so sweet</b>.'),
    P('Why does Zeidy come in?', 'Zeidy comes in because he wants to see Shmuli.', ['He wants to see Shmuli.', 'He smells smoke from the oven.', 'He is lost.'], 0, 'After because: <b>he wants to see Shmuli</b>.')
  ],
  L2: [
    P('Why does Hop jump up?', CH[3], ['He wants a taste.', 'He is afraid of the oven.', 'Abba calls him.'], 0, 'It says: <b>He wants a taste.</b>'),
    P('Why does Shmuli hold his head?', CH[5], ['The gift is a mess.', 'He wants a hug.', 'He sees Zeidy.'], 0, 'It says: <b>The gift is a mess.</b>'),
    P('Why will Zeidy be glad?', CH[2], ['The cake is a gift for him.', 'He likes to bake cakes at home.', 'Hop is his pet.'], 0, 'It says: <b>It is a gift for Zeidy!</b>'),
    W(RT, 'Shmuli stirs and stirs. Abba puts the pan in the hot oven. The cake must bake a long time. Why does the pan go in the oven?', ['Dovid', 'So the cake can bake. It must bake a long time.'], ['Chaim', 'So the cake gets flat. Hop likes it flat.'], 0, 'It says: <b>The cake must bake</b> a long time.', { c: ['Yehuda', 'So Hop can not reach it. Hop jumps high.'], pay: 'Dovid got it!' }),
    P('Why is it the best cake for Zeidy?', CH[7], ['Shmuli made it for him.', 'It is so tall.', 'Hop gave it to him.'], 0, 'Zeidy says: <b>You made it for me!</b>'),
    P('Why can Hop reach the cake?', CH[3], ['He jumps up high.', 'Abba gives it to him.', 'The cake is on the floor.'], 0, 'It says: Hop jumps up, <b>high in the air</b>!')
  ],
  L3: [
    P(WS + ' Hop jumps?', '', ['He wants a taste.', 'Hop jumps up, high in the air!', 'Shmuli smiles.'], 0, '<b>He wants a taste.</b> That is the reason.'),
    P(WS + ' the cake is flat?', '', ['Hop lands on the cake.', 'Now the cake is flat as a plate!', 'Shmuli holds his head.'], 0, '<b>Hop lands on the cake.</b> That made it flat.'),
    P(WS + ' Shmuli bakes it?', '', ['It is a gift for Zeidy!', 'Shmuli stirs and stirs.', 'Hop sits in a sack of flour.'], 0, '<b>It is a gift for Zeidy!</b>'),
    P(WS + ' they use the oven?', '', ['The cake must bake a long time.', 'Shmuli smiles.', 'Then the door opens.'], 0, '<b>The cake must bake a long time.</b>'),
    P(WS + ' Zeidy loves it?', '', ['You made it for me!', 'Then the door opens.', 'Zeidy tastes the cake.'], 0, 'Zeidy says: <b>You made it for me!</b>'),
    P(WS + ' Shmuli says oh no?', '', ['The gift is a mess.', 'But Abba just laughs.', 'He sees the flat cake.'], 0, '<b>The gift is a mess.</b>')
  ],
  big: { label: 'The why chain', pic: '/pics/g1-cake-p5.webp', alt: 'Shmuli and Hop stare in shock at the flat cake splattered on the table, with the empty cake stand tipped over',
    lines: ['<b>Make a why chain for The Flat Cake.</b>', 'Then fix the words with wrong letters.'],
    steps: [
      P('Why does Shmuli bake a cake?', '', ['It is a gift for Zeidy.', 'He is hungry and wants a snack.', 'Hop asks for one.'], 0, 'It is <b>a gift for Zeidy</b>.', { to: 'Shmuli bakes a gift for Zeidy.' }),
      P('Why does Hop jump?', '', ['He wants a taste.', 'He is afraid of Abba.', 'He wants to nap.'], 0, 'He <b>wants a taste</b>.', { to: 'Hop wants a taste, so he jumps.' }),
      P('Why is the cake flat?', '', ['Hop lands on it.', 'It bakes too long.', 'Abba sits on it.'], 0, '<b>Hop lands on it.</b>', { to: 'Hop lands on it. The cake is flat.' }),
      P('Why does Zeidy love the flat cake?', '', ['Shmuli made it for him.', 'He likes cakes that are flat.', 'It is still tall.'], 0, '<b>Shmuli made it for him.</b>', { to: 'Zeidy loves it: Shmuli made it.' }),
      T('Hop wantz a tayst. He jumps up.', ['wantz', 'tayst'], 'Tap the 2 words with wrong letters.', 'Wrong: <b>wantz</b> (wants) and <b>tayst</b> (taste).', { pay: 'Both!' }),
      B('The cake is sweet.', 'Fix the word. Build it.', 'Cake: a, then silent e. <b>The cake is sweet.</b>', ['caik'], { show: fixit('The caik is sweet.') })
    ] },
  oops: { who: 'Avi', say: 'Avi read the story. What went wrong?', wrote: 'The cake is flat because <b>Zeidy</b> lands on it.',
    opts: ['The story says Hop lands on it.', 'Flat needs a capital.', 'Cake needs an s.'], right: 0,
    why: 'The words say: <b>Hop lands on the cake.</b>', pay: 'Hop!',
    fix: B('The cake is flat because Hop lands on it.', 'Fix it. Build it.', 'The words say: <b>The cake is flat because Hop lands on it.</b>', ['Zeidy'], { show: fixit('The cake is flat because Zeidy lands on it.') }) },
  mixed: [
    P('Who opens the door?', CH[6], ['Zeidy', 'Abba', 'Shmuli'], 0, 'The door opens. <b>It is Zeidy!</b>'),
    P('Where is the story?', '', ['in the bakery', 'in the yard', 'on a farm'], 0, 'It is <b>in the bakery</b>.'),
    P('What comes first?', '', ['They pour flour and eggs.', 'Hop jumps up on the stand.', 'Zeidy tastes the cake.'], 0, 'First they <b>pour flour and eggs</b>.'),
    P('How does the cake look at the end?', CH[4], ['flat as a plate', 'tall and white', 'cut in half'], 0, 'It says: <b>flat as a plate</b>!')
  ],
  check: [
    P('Why does Moshe pull down the flour?', NS.text, ['He wants to bake a cake.', 'He wants to play with it.', 'Yanky asks him to.'], 0, 'It says: <b>Moshe wants to bake a cake for Shabbos</b>.'),
    P('Why does the bag tear?', NS.text, ['It is old.', 'Yanky pulls it.', 'It is too full.'], 0, 'It says: <b>The bag is old, so it tears.</b>'),
    P('What makes Moshe upset?', NS.text, ['Flour spills all over.', 'Yanky eats his cake.', 'He cannot find the broom.'], 0, 'It says: <b>Flour spills on the counter and on the floor!</b>', { also: [3] }),
    P('Why is there flour on the floor?', NS.text, ['The bag tears, and it spills.', 'Yanky throws it.', 'Moshe drops the cake.'], 0, 'It says: <b>Flour spills on the counter and on the floor!</b>', { also: [1] }),
    P('What happens because the bag tears?', NS.text, ['Flour spills.', 'Yanky laughs.', 'The cake bakes.'], 0, 'It says: <b>Flour spills on the counter and on the floor!</b>'),
    P('Why does Moshe stamp his foot?', NS.text, ['He is upset.', 'He is cold.', 'He wants to dance.'], 0, 'It says: <b>Moshe stamps his foot because he is upset.</b>'),
    P('How does Moshe feel? Find the proof.', NS.text, ['upset', 'glad', 'sleepy'], 0, 'It says: <b>Moshe stamps his foot because he is upset.</b>'),
    P('There is a mess. What does Yanky do?', NS.text, ['He runs to get the broom.', 'He sits down and laughs.', 'He goes out to play ball.'], 0, 'It says: <b>Yanky runs to get the broom.</b>'),
    P('Why does Yanky get the broom?', NS.text, ['He wants to help clean up.', 'He wants to sweep the yard.', 'Moshe tells him to.'], 0, 'It says: <b>He wants to help clean up.</b>'),
    P('What does Yanky want to do?', NS.text, ['help clean up', 'bake a cake', 'go to bed'], 0, 'It says: <b>He wants to help clean up.</b>'),
    P('Why does Shmuli bake the cake?', CH[2], ['It is a gift for Zeidy.', 'He wants to sell it in the shop.', 'Hop is hungry.'], 0, 'It says: <b>It is a gift for Zeidy!</b>'),
    P('Why must the cake stay in the oven?', CH[1], ['It must bake a long time.', 'The oven is cold and will not work.', 'Abba forgets it.'], 0, 'It says: <b>The cake must bake a long time.</b>'),
    P('Why does Shmuli say oh no?', CH[5], ['The gift is a mess.', 'He sees Zeidy at the door.', 'The oven is hot.'], 0, 'It says: <b>The gift is a mess.</b>')
  ],
  done: { say: 'I can tell why it happens!', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds up a plate with a piece of the flat cake while he, Shmuli and Abba laugh, with Hop sitting in a flour sack',
    made: 'The why chain', home: 'Tell your family one thing that happens today, and why.' }
});
