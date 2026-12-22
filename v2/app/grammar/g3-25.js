/* v2/app/grammar/g3-25.js: Grammar Level 3, Lesson 25: Combining sentences.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 30, Combining Sentences). Our own sentences.
   The rules taught: two short sentences that say the same thing can become one. Same action, two doers: join the doers with and
   (Shmuli and Eli made a snowman.). Same doer and action, two things: join the things with and (Eli wore a hat and a scarf.).
   Three things: commas, like a list (Lesson 24). When everything is different, the two ideas join with a comma and and (Lesson 13).
   Break-tested (two-right test): every sentence is past tense, so the verb never changes when doers join (Level 4: agreement).
   Joined names or things may come in either order, so every build accepts both (alt), and no pick offers both orders; a three-thing
   build says "Keep the order." The comma before "and" in a list is kept and also accepted without (alt). No "Eli wore a hat, and Eli
   wore a scarf." decoy is called wrong (it is a correct compound sentence): the oops turns on words in the wrong place.
   Builds on: Level 3, Lesson 24 (commas) and Lesson 13 (compound sentences). Engine: gr-unit.js. Story: the snowman (g1-snow pages). Seat 3L2. */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var DIF = 'What is different?', DO3 = ['the doer', 'the thing', 'everything'], JN = 'Which one sentence says both?', JB = 'Join them. Build one sentence.';
GRU({
  id: 'gr-g3-25', code: 'GRAM.L03.19', game: { game: 'switch-yard', skill: 'GRAM.L03.19' },
  alt: {
    'Abba and Zeidy smiled.': ['Zeidy and Abba smiled.'],
    'Eli lost a mitten and a hat.': ['Eli lost a hat and a mitten.'],
    'Abba brought coats and hats.': ['Abba brought hats and coats.'],
    'Shmuli and Eli jumped in the snow.': ['Eli and Shmuli jumped in the snow.'],
    'Abba and Zeidy carried coats.': ['Zeidy and Abba carried coats.'],
    'Eli found a stick and a stone.': ['Eli found a stone and a stick.'],
    'Shmuli and Eli laughed.': ['Eli and Shmuli laughed.'],
    'Hop ate a plum and a carrot.': ['Hop ate a carrot and a plum.'],
    'Eli wore a hat, a scarf, and mittens.': ['Eli wore a hat, a scarf and mittens.'],
    'Chaim and Avi threw snow.': ['Avi and Chaim threw snow.'],
    'Shmuli and Eli dug.': ['Eli and Shmuli dug.'],
    'They found a plum and a stick.': ['They found a stick and a plum.'],
    'Chaim and Avi came.': ['Avi and Chaim came.'],
    'Abba and Zeidy laughed.': ['Zeidy and Abba laughed.'],
    'Abba and Zeidy shoveled snow.': ['Zeidy and Abba shoveled snow.'],
    'Dovid and Naftali sang.': ['Naftali and Dovid sang.'],
    'Shmuli ate soup and bread.': ['Shmuli ate bread and soup.'],
    'Eli wore a coat, a hat, and boots.': ['Eli wore a coat, a hat and boots.']
  },
  skill: 'I can join two short sentences into one.',
  builds: 'Level 3, Lesson 24: commas',
  photos: [['/pics/g1-snow-p2.webp', 'Shmuli and Eli in sweaters and knitted hats leap into deep fresh snow'], ['/pics/g1-snow-p3.webp', 'Shmuli and Eli reach up to set a black hat on a three-ball snowman'], ['/pics/g1-snow-p6.webp', 'Abba in the doorway holds out two warm coats as Shmuli and Eli run toward him, shivering']],
  hook: { label: 'Snow day', title: 'Two sentences, <em>one</em> sentence.',
    pic: '/pics/g1-snow-cover.webp', alt: 'Shmuli and Eli in hats and coats stand proudly beside a snowman with a black hat, carrot nose and red scarf',
    pair: [{ text: 'Shmuli made a snowman. Eli made a snowman.' }, { text: '<b>Shmuli and Eli</b> made a snowman.' }], point: 'Same action, two doers: join the doers with and.',
    lines: ['<b>Shmuli and Eli made a snowman.</b>', 'Why say it two times?', 'Today: join two short sentences into one.'] },
  hookb: P(JN, sh('Shmuli ran. Eli ran.'), ['Shmuli ran and Eli.', 'Shmuli and Eli ran.', 'Shmuli ran Eli ran.'], 1, 'Same action, two doers: <b>Shmuli and Eli ran.</b>', { pay: 'One sentence!' }),
  warm: [
    P('Where does the comma go?', 'Dear Abba', ['Dear Abba,', 'Dear, Abba', ',Dear Abba'], 0, 'After the greeting: <b>Dear Abba,</b>'),
    P('Which word fits?', sh('His snow pants ___ wet.'), ['is', 'are', 'was'], 1, 'Pants is always plural: <b>are</b>.')
  ],
  teach: [
    { label: 'two doers', title: 'Same action? Join the <em>doers</em>.', text: 'Shmuli and Eli made a snowman.',
      steps: [['Shmuli made a snowman. Eli made a snowman.', []], ['Join the two doers with and.', [0, 1, 2], 'hA'], ['Say the action one time.', [3, 4, 5], 'hB']],
      end: 'Abba shoveled. Zeidy shoveled. Abba and Zeidy shoveled.' },
    { label: 'two things', title: 'Same doer? Join the <em>things</em>.', text: 'Eli wore a hat and a scarf.',
      steps: [['Eli wore a hat. Eli wore a scarf.', []], ['Say Eli wore one time.', [0, 1], 'hA'], ['Join the two things with and.', [3, 4, 6], 'hB']],
      end: 'Two things: join them with and.' },
    { label: 'three things', title: 'Three things? Use <em>commas</em>.', text: 'Eli found sticks, stones, and a plum.',
      steps: [['Three things make a list.', [2, 4, 8], 'hB'], ['A comma after each one but the last.', [3, 5], 'hD'], ['And goes before the last thing.', [6], 'hA']],
      end: 'Two things: and. Three things: commas and and.' }
  ],
  we: [
    P(DIF, sh('Shmuli made a snowman. Eli made a snowman.'), DO3, 0, 'Only the doer is different: join <b>Shmuli and Eli</b>.', { hint: 'Find the words that are not the same.' }),
    W('How do you join them? Who\'s right?', sh('Eli wore a hat. Eli wore a scarf.'), ['Avi', 'Eli wore a hat and a scarf.'], ['Dovid', 'Eli wore a hat and Eli.'], 0, 'Same doer: join the things. <b>Eli wore a hat and a scarf.</b>', { c: ['Chaim', 'Eli and a scarf wore a hat.'], hint: 'Say Eli wore one time.', pay: 'Avi is right!' }),
    T('Shmuli rolled the snow. Eli rolled the snow.', ['Shmuli', 'Eli'], 'Tap the two doers.', 'The doers: <b>Shmuli</b> and <b>Eli</b>. Shmuli and Eli rolled the snow.', { hint: 'Who rolled the snow?' }),
    B('Shmuli and Eli jumped in the snow.', JB, 'Same action: <b>Shmuli and Eli jumped in the snow.</b>', ['jumped'], { show: sh('Shmuli jumped in the snow. Eli jumped in the snow.'), hint: 'Say jumped one time.' })
  ],
  levels: ['Level 1: what is different?', 'Level 2: pick the one sentence', 'Level 3: join them'],
  L1: [
    P(DIF, sh('Abba shoveled snow. Zeidy shoveled snow.'), DO3, 0, 'The doers are different: <b>Abba and Zeidy</b> shoveled snow.'),
    P(DIF, sh('Eli found a stick. Eli found a stone.'), DO3, 1, 'The things are different: Eli found <b>a stick and a stone</b>.'),
    P(DIF, sh('Shmuli threw snow. Eli ate a plum.'), DO3, 2, 'Everything is different. Join with a comma and and: <b>Shmuli threw snow, and Eli ate a plum.</b>'),
    T('Eli wanted a carrot. Eli wanted a plum.', ['carrot', 'plum'], 'Tap the two things.', 'The things: <b>carrot</b> and <b>plum</b>. Eli wanted a carrot and a plum.'),
    P(DIF, sh('Hop ate the plum. Hop ate the carrot.'), DO3, 1, 'The things are different: Hop ate <b>the plum and the carrot</b>.'),
    P(DIF, sh('Shmuli wore mittens. Abba wore mittens.'), DO3, 0, 'The doers are different: <b>Shmuli and Abba</b> wore mittens.'),
    T('Abba shoveled snow. Zeidy shoveled snow.', ['Abba', 'Zeidy'], 'Tap the two doers.', 'The doers: <b>Abba</b> and <b>Zeidy</b>. Abba and Zeidy shoveled snow.', { hint: 'Who did it? Find a name in each sentence.' }),
    T('Eli lost a mitten. Eli lost a hat.', ['mitten', 'hat'], 'Tap the two things.', 'The things: <b>mitten</b> and <b>hat</b>. Eli lost a mitten and a hat.', { hint: 'What did Eli lose? Find it in each sentence.' })
  ],
  L2: [
    P(JN, sh('Shmuli slid. Eli slid.'), ['Shmuli and Eli slid.', 'Shmuli slid and slid.', 'Shmuli slid Eli.'], 0, 'Same action, two doers: <b>Shmuli and Eli slid.</b>'),
    P(JN, sh('Eli made a ball. Eli made a hill.'), ['Eli made a ball and Eli.', 'Eli made a ball and a hill.', 'Eli and a hill made a ball.'], 1, 'Same doer, two things: <b>Eli made a ball and a hill.</b>'),
    P(JN, sh('Eli found sticks. Eli found stones. Eli found a plum.'), ['Eli found sticks stones and a plum.', 'Eli found sticks, stones, and, a plum.', 'Eli found sticks, stones, and a plum.'], 2, 'Three things: <b>sticks, stones, and a plum</b>.'),
    W('How do you join them? Who\'s right?', sh('Abba smiled. Zeidy smiled.'), ['Naftali', 'Abba smiled and Zeidy.'], ['Chaim', 'Abba and Zeidy smiled.'], 1, 'Join the doers: <b>Abba and Zeidy smiled.</b>', { c: ['Avi', 'Abba smiled Zeidy smiled.'] }),
    P(DIF, sh('Eli lost a mitten. Eli lost a hat.'), DO3, 1, 'The things are different: Eli lost <b>a mitten and a hat</b>.'),
    P(JN, sh('Abba brought coats. Abba brought hats.'), ['Abba brought coats and hats.', 'Abba and coats brought hats.', 'Abba brought coats and Abba.'], 0, 'Same doer, two things: <b>Abba brought coats and hats.</b>'),
    B('Abba and Zeidy smiled.', JB, 'Same action, two doers: <b>Abba and Zeidy smiled.</b>', ['smiled'], { show: sh('Abba smiled. Zeidy smiled.'), hint: 'The action is the same. Join the two doers with and.' }),
    B('Eli lost a mitten and a hat.', JB, 'Same doer, two things: <b>Eli lost a mitten and a hat.</b>', ['lost'], { show: sh('Eli lost a mitten. Eli lost a hat.'), hint: 'Eli did both. Join the two things with and.' }),
    B('Abba brought coats and hats.', JB, 'Same doer, two things: <b>Abba brought coats and hats.</b>', ['brought'], { show: sh('Abba brought coats. Abba brought hats.'), hint: 'Abba did both. Join the two things with and.' })
  ],
  L3: [
    B('Abba and Zeidy carried coats.', JB, 'Same action: <b>Abba and Zeidy carried coats.</b>', ['carried'], { show: sh('Abba carried coats. Zeidy carried coats.') }),
    B('Eli found a stick and a stone.', JB, 'Same doer: <b>Eli found a stick and a stone.</b>', ['found'], { show: sh('Eli found a stick. Eli found a stone.') }),
    B('Shmuli and Eli laughed.', JB, 'Same action: <b>Shmuli and Eli laughed.</b>', ['laughed'], { show: sh('Shmuli laughed. Eli laughed.') }),
    B('Hop ate a plum and a carrot.', JB, 'Same doer: <b>Hop ate a plum and a carrot.</b>', ['ate'], { show: sh('Hop ate a plum. Hop ate a carrot.') }),
    B('Eli wore a hat, a scarf, and mittens.', 'Join them. Keep the order.', 'Three things: <b>a hat, a scarf, and mittens</b>.', [','], { show: sh('Eli wore a hat. Eli wore a scarf. Eli wore mittens.'), one: 'the ask says: keep the order' }),
    B('Chaim and Avi threw snow.', JB, 'Same action: <b>Chaim and Avi threw snow.</b>', ['threw'], { show: sh('Chaim threw snow. Avi threw snow.') })
  ],
  big: { label: 'The snow day note', pic: '/pics/g1-snow-p8.webp', alt: 'Hop the bunny perches on the snowman\'s face like a nose while Shmuli and Eli laugh and point',
    lines: ['<b>Shmuli wrote a note about the snow day.</b>', 'It says things two times. Make it shorter.'],
    steps: [
      T('Shmuli dug. Eli dug. They found a plum. They found a stick. Chaim came. Avi came. Abba laughed. Zeidy laughed.', ['Shmuli', 'Eli', 'plum', 'stick', 'Chaim', 'Avi', 'Abba', 'Zeidy'], 'Tap the 8 words that are different.', '<b>Shmuli, Eli; plum, stick; Chaim, Avi; Abba, Zeidy.</b> Join each pair with and.', { pay: 'All eight!' }),
      B('Shmuli and Eli dug.', 'Join the first two.', 'Same action: <b>Shmuli and Eli dug.</b>', ['dug'], { from: 'Shmuli dug. Eli dug.', to: 'Shmuli and Eli dug.' }),
      B('They found a plum and a stick.', 'Join the next two.', 'Same doer: <b>They found a plum and a stick.</b>', ['found'], { from: 'They found a plum. They found a stick.', to: 'They found a plum and a stick.' }),
      B('Chaim and Avi came.', 'Join the next two.', 'Same action: <b>Chaim and Avi came.</b>', ['came'], { from: 'Chaim came. Avi came.', to: 'Chaim and Avi came.' }),
      B('Abba and Zeidy laughed.', 'Join the last two.', 'Same action: <b>Abba and Zeidy laughed.</b>', ['laughed'], { from: 'Abba laughed. Zeidy laughed.', to: 'Abba and Zeidy laughed.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim joined two sentences. What went wrong?', wrote: 'Abba shoveled <b>and Zeidy</b> snow.',
    opts: ['And Zeidy goes next to Abba.', 'It needs a comma after Abba.', 'Snow needs a capital letter.'], right: 0,
    why: 'Join the doers side by side: <b>Abba and Zeidy shoveled snow.</b>', pay: 'Side by side!',
    fix: B('Abba and Zeidy shoveled snow.', 'Fix it. Build it.', 'Join the doers: <b>Abba and Zeidy shoveled snow.</b>', ['shoveled'], { show: fixit('Abba shoveled and Zeidy snow.') }) },
  mixed: [
    P('Where does the comma go?', 'Boston Massachusetts', ['Boston, Massachusetts', 'Boston Massachusetts,', ',Boston Massachusetts'], 0, 'Between the city and the state: <b>Boston, Massachusetts</b>.'),
    P('Which is the plural of leaf?', '', ['leafs', 'leaves', 'leafes'], 1, 'Leaf ends in f: <b>leaves</b>.'),
    P('One, or more than one?', sh('Two moose walked by.'), ['one', 'more than one', 'you cannot tell'], 1, '<b>Two</b> tells you: more than one.'),
    P('Which part of the letter is it?', sh('Your friend,'), ['the greeting', 'the date', 'the closing'], 2, 'It says goodbye: <b>the closing</b>.')
  ],
  check: [
    P(DIF, sh('Avi built a fort. Chaim built a fort.'), DO3, 0, 'The doers are different: <b>Avi and Chaim</b> built a fort.'),
    P(JN, sh('Eli drank cocoa. Eli drank tea.'), ['Eli and tea drank cocoa.', 'Eli drank cocoa and Eli.', 'Eli drank cocoa and tea.'], 2, 'Same doer, two things: <b>Eli drank cocoa and tea.</b>'),
    B('Dovid and Naftali sang.', JB, 'Same action: <b>Dovid and Naftali sang.</b>', ['sang'], { show: sh('Dovid sang. Naftali sang.') }),
    P(DIF, sh('Shmuli found a mitten. Shmuli found a hat.'), DO3, 1, 'The things are different: Shmuli found <b>a mitten and a hat</b>.'),
    W('How do you join them? Who\'s right?', sh('Abba sang. Zeidy sang.'), ['Dovid', 'Abba and Zeidy sang.'], ['Avi', 'Abba sang and Zeidy.'], 0, 'Join the doers: <b>Abba and Zeidy sang.</b>', { c: ['Chaim', 'Abba sang Zeidy sang.'] }),
    T('Eli wanted cocoa. Eli wanted a cookie.', ['cocoa', 'cookie'], 'Tap the two things.', 'The things: <b>cocoa</b> and <b>cookie</b>. Eli wanted cocoa and a cookie.'),
    P(DIF, sh('Abba read a book. Eli built a fort.'), DO3, 2, 'Everything is different. Join with a comma and and: <b>Abba read a book, and Eli built a fort.</b>'),
    B('Shmuli ate soup and bread.', JB, 'Same doer: <b>Shmuli ate soup and bread.</b>', ['ate'], { show: sh('Shmuli ate soup. Shmuli ate bread.') }),
    P(JN, sh('Eli saw a bird. Eli saw a squirrel. Eli saw a cat.'), ['Eli saw a bird a squirrel and a cat.', 'Eli saw a bird, a squirrel, and a cat.', 'Eli saw, a bird, a squirrel, and a cat.'], 1, 'Three things: <b>a bird, a squirrel, and a cat</b>.'),
    P(DIF, sh('Chaim threw snow. Avi threw snow.'), DO3, 0, 'The doers are different: <b>Chaim and Avi</b> threw snow.'),
    B('Eli wore a coat, a hat, and boots.', 'Join them. Keep the order.', 'Three things: <b>a coat, a hat, and boots</b>.', [','], { show: sh('Eli wore a coat. Eli wore a hat. Eli wore boots.'), one: 'the ask says: keep the order' }),
    P(JN, sh('Zeidy smiled. Abba smiled.'), ['Zeidy smiled and Abba.', 'Zeidy and Abba smiled.', 'Zeidy smiled Abba smiled.'], 1, 'Join the doers: <b>Zeidy and Abba smiled.</b>')
  ],
  done: { say: 'I can join sentences!', pic: '/pics/g1-snow-p5.webp', alt: 'Shmuli on tiptoe presses a round purple plum onto the snowman\'s face as a nose while Eli laughs',
    made: 'The snow day note', home: 'Say two short sentences about your day. Then join them into one.' }
});
