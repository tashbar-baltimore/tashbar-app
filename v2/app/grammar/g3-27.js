/* v2/app/grammar/g3-27.js: Grammar Level 3, Lesson 27: Plural possessive nouns.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 32, Plural possessive nouns). Our own sentences.
   The rules taught (one point a screen): more than one owner, and the word already ends in s: add only the apostrophe (the boys' ball).
   First write the plural, then add the apostrophe. More than one owner and the word does not end in s (men, children, geese): add 's (the men's hats).
   Break-tested: owners like bus, class, glass end in s when there is one (the bus's, the class's): no singular owner ends in s;
   people, mice, teeth, feet, sheep (sheep is one or more: MISTAKES 89): left out; "childrens'" and "mens'" are offered only as wrong.
   Two-right test: "the boy's ball" and "the boys' ball" are both right English, so every item says how many owners: in the ask
   ("Two cats share a bed."), in brackets "(many men)", or in a show line ("Two boys had kites."); reverse asks ("How many owners?") read
   the apostrophe that is there. Build decoys (boy's, cat's) are pinned out by the show line; mens', childrens', geeses' are wrong for any number.
   Builds on: Level 3, Lesson 26 (one owner with 's). Engine: gr-unit.js. Story: Shaul Can Draw (g2-draw pages). Seat 3L2. */
var B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, T = GR.tap;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var BINS = ['One owner: add \'s', 'Many, ends in s: add \'', 'Many, no s: add \'s'];
var HOW = 'How many owners are there?', ONE = 'just one', MANY = 'more than one', NONE = 'no owner';
GRU({
  id: 'gr-g3-27', code: 'GRAM.L03.21', game: { game: 'switch-yard', skill: 'GRAM.L03.21' },
  alt: {},
  skill: 'I can show more than one owner.',
  builds: 'Level 3, Lesson 26: one owner with \'s',
  photos: [['/pics/g2-draw-c1p2.webp', 'The soccer ball sails over a tall brick wall while Shmuli holds his head and Dov looks sheepish'], ['/pics/g2-draw-c2p2.webp', 'Shaul kneels on a stone path and finishes a big chalk hawk with long wings'], ['/pics/g2-draw-c3p4.webp', 'Shmuli and Dov lie laughing on the lawn while Shaul grins and points over the wall to his house']],
  hook: { label: 'Over the wall', title: 'Whose ball?',
    pic: '/pics/g2-draw-cover.webp', alt: 'In a sunny backyard by a tall old brick wall, Shmuli and Dov sit with a soccer ball while Shaul draws',
    pair: [{ text: 'One boy: the <b>boy\'s</b> ball.' }, { text: 'Two boys: the <b>boys\'</b> ball.' }], point: 'Boys already ends in s. Add only the apostrophe after it: boys\'.',
    lines: ['<b>Shmuli and Dov share a ball.</b>', 'Whose ball is it?', 'Today: show more than one owner.'] },
  hookb: P('Two boys share a ball. Which is right?', '', ['the boy\'s ball', 'the boys\' ball', 'the boys ball'], 1, 'Two boys: boys ends in s. Add only the apostrophe: <b>the boys\' ball</b>.', { pay: 'The boys\' ball!' }),
  warm: [
    P('Which one shows the cup Avi has?', '', ['Avis cup', 'Avis\' cup', 'Avi\'s cup'], 2, 'One owner, Avi: <b>Avi\'s cup</b>.'),
    P('Which word fits? (one dog)', sh('The ___ tail is long.'), ['dog\'s', 'dogs\'', 'dogs'], 0, 'One dog has the tail: <b>dog\'s</b>.')
  ],
  teach: [
    { label: 'many owners', title: 'Ends in s? Add only <em>\'</em>.', text: 'The boys\' ball flew over the wall.',
      steps: [['What is it? The ball.', [2], 'hA'], ['Who owns it? Two boys. Boys ends in s. Add only the apostrophe.', [1], 'hB']],
      end: 'More than one owner, and it ends in s: add only the apostrophe.' },
    { label: 'plural first', title: 'First the <em>plural</em>.', vs: 'The boy\'s chalk is blue.', text: 'The boys\' chalk is blue.',
      steps: [['One boy: boy, then \'s.', []], ['Two boys: first write boys. Then add the apostrophe.', [1], 'hB']],
      end: 'First write the plural. Then add the apostrophe.' },
    { label: 'no s at the end', title: 'No <em>s</em>? Add \'s.', text: 'The men\'s hats were black.',
      steps: [['Men is more than one. It has no s at the end.', [1], 'hA'], ['So add \'s, as for one owner: men\'s.', [1], 'hB']],
      end: 'Men, children, geese: add \'s. They do not end in s.' }
  ],
  we: [
    P('Three boys share a lawn. Which is right?', '', ['the boys\' lawn', 'the boy\'s lawn', 'the boyses lawn'], 0, 'Three boys: boys ends in s. <b>the boys\' lawn</b>.', { hint: 'Boys ends in s. Add only the apostrophe.' }),
    W('How do you write it? Who\'s right?', sh('The toys belong to the children.'), ['Chaim', 'The children\'s toys. Children has no s at the end.'], ['Avi', 'The childrens\' toys. The apostrophe goes last.'], 0, 'Children does not end in s, so add \'s: <b>the children\'s toys</b>. Avi added an s. Dovid left out the apostrophe.', { c: ['Dovid', 'The childrens toys. No apostrophe at all.'], hint: 'Does children end in s?', pay: 'Chaim is right!' }),
    So('How do you show the owner?', BINS, [['one boy', 0], ['two boys', 1], ['three men', 2], ['one cat', 0], ['four cats', 1], ['two geese', 2]], 'One owner: boy\'s, cat\'s. Many, ends in s: boys\', cats\'. Many, no s: men\'s, geese\'s.', { hint: 'How many? Does the word end in s?' }),
    B('The boys\' chalk was blue.', 'Build it. Two boys own the chalk.', 'Two boys: <b>the boys\' chalk</b>.', ['boy\'s'], { show: sh('Two boys had chalk. It was blue.'), hint: 'Boys ends in s. Pick the word with the apostrophe last.' })
  ],
  levels: ['Level 1: pick it', 'Level 2: how many owners?', 'Level 3: build it'],
  L1: [
    P('Two cats share a bed. Which is right?', '', ['the cats\' bed', 'the cat\'s bed', 'the cats bed'], 0, 'Two cats: cats ends in s. <b>the cats\' bed</b>.'),
    P('Many men have hats. Which is right?', '', ['the mens\' hats', 'the men\'s hats', 'the mens hats'], 1, 'Men has no s at the end: <b>the men\'s hats</b>.'),
    P('One boy has a ball. Which is right?', '', ['the boys\' ball', 'the boys ball', 'the boy\'s ball'], 2, 'One boy: <b>the boy\'s ball</b>.'),
    P('Which word fits? (two farmers)', sh('The ___ shed is red.'), ['farmer\'s', 'farmers\'', 'farmers'], 1, 'Two farmers: farmers ends in s. <b>farmers\'</b>.'),
    P('Which word fits? (many geese)', sh('The ___ pond is cold.'), ['geese\'s', 'geeses\'', 'gooses\''], 0, 'Geese has no s at the end: <b>geese\'s</b>.'),
    P('Which word fits? (one child)', sh('The ___ room is neat.'), ['child\'s', 'childs\'', 'children\'s'], 0, 'One child: <b>child\'s</b>.')
  ],
  L2: [
    So('How do you show the owner?', BINS, [['two dogs', 1], ['one dog', 0], ['many children', 2], ['six birds', 1], ['one bird', 0], ['three men', 2]], 'One owner: dog\'s, bird\'s. Many, ends in s: dogs\', birds\'. Many, no s: children\'s, men\'s.'),
    P(HOW, sh('The birds\' nest was high.'), [ONE, MANY, NONE], 1, 'Birds\' has the apostrophe after the s: <b>more than one bird</b>.'),
    W('How do you write it? Who\'s right?', sh('The tent belongs to two boys.'), ['Chaim', 'The boys\' tent. Boys ends in s: add the apostrophe.'], ['Eli', 'The boy\'s tent. An owner gets \'s.'], 0, 'Two boys: <b>the boys\' tent</b>. Eli wrote one boy. Shmuli made up boyses.', { c: ['Shmuli', 'The boyses tent. Add es for two.'] }),
    P('Which word fits? (many men)', sh('The ___ coats hung up.'), ['mans\'', 'men\'s', 'mens\''], 1, 'Men has no s at the end: <b>men\'s</b>.'),
    P(HOW, sh('The bird\'s nest was high.'), [ONE, MANY, NONE], 0, 'Bird\'s has \'s on bird: <b>just one bird</b>.'),
    P('Which word fits? (many children)', sh('Abba fixed the ___ bikes.'), ['childrens\'', 'children\'s', 'childs\''], 1, 'Children has no s at the end: <b>children\'s</b>.')
  ],
  L3: [
    B('The men\'s shul was full.', 'Build it. Many men own the shul.', 'Men has no s at the end: <b>the men\'s shul</b>.', ['mens\''], { show: sh('Many men pray in the shul. It was full.') }),
    B('The cats\' bowls were empty.', 'Build it. Two cats own the bowls.', 'Two cats: <b>the cats\' bowls</b>.', ['cat\'s'], { show: sh('Two cats had bowls. The bowls were empty.') }),
    B('The children\'s game was fun.', 'Build it. Many children own the game.', 'Children has no s at the end: <b>the children\'s game</b>.', ['childrens\''], { show: sh('Many children played a game. It was fun.') }),
    P(HOW, sh('The cats played with a ball.'), [ONE, MANY, NONE], 2, 'Cats has no apostrophe. It means more than one cat, but nobody owns the ball: <b>no owner</b>.'),
    P('Which word fits? (three boys)', sh('The ___ hats blew off.'), ['boys\'', 'boy\'s', 'boys'], 0, 'Three boys: <b>boys\'</b>.'),
    B('The farmers\' barn was red.', 'Build it. Two farmers own the barn.', 'Two farmers: <b>the farmers\' barn</b>.', ['farmer\'s'], { show: sh('Two farmers own a barn. It was red.') })
  ],
  big: { label: 'The wall note', pic: '/pics/g2-draw-c3p3.webp', alt: 'Shaul gives the soccer ball a huge kick over the tall brick wall while Shmuli and Dov watch',
    lines: ['<b>Shmuli wrote about the day by the wall.</b>', 'He left out the apostrophes. Fix them.'],
    steps: [
      T('The boys ball went over the wall. We saw Shauls chalk hawk. The movers boxes sat by the gate. The mens truck was red.', ['boys', 'Shauls', 'movers', 'mens'], 'Tap the 4 owners with no apostrophe.', '<b>boys\', Shaul\'s, movers\', men\'s</b>. Boxes owns nothing: no apostrophe.', { pay: 'All four!' }),
      B('The boys\' ball went over the wall.', 'Fix it. Two boys own the ball.', 'Two boys: <b>the boys\' ball</b>.', ['boy\'s'], { from: 'The boys ball went over the wall.', to: 'The boys\' ball went over the wall.' }),
      B('We saw Shaul\'s chalk hawk.', 'Fix it. One boy drew the hawk.', 'One owner: <b>Shaul\'s</b>.', ['Shauls\''], { from: 'We saw Shauls chalk hawk.', to: 'We saw Shaul\'s chalk hawk.' }),
      B('The movers\' boxes sat by the gate.', 'Fix it. Many movers own the boxes.', 'Many movers: <b>the movers\' boxes</b>.', ['mover\'s'], { from: 'The movers boxes sat by the gate.', to: 'The movers\' boxes sat by the gate.' }),
      B('The men\'s truck was red.', 'Fix it. Men has no s at the end.', 'Men: add \'s. <b>the men\'s truck</b>.', ['mens\''], { from: 'The mens truck was red.', to: 'The men\'s truck was red.' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote about two boys. What went wrong?', wrote: 'The two <b>boy\'s</b> ball rolled away.',
    opts: ['Two boys: the apostrophe goes after boys.', 'No apostrophe at all: boys ball.', 'Ball needs it too: ball\'s.'], right: 0,
    why: 'Two boys: boys ends in s, so add only the apostrophe. <b>The two boys\' ball rolled away.</b>', pay: 'Boys\'!',
    fix: B('The two boys\' ball rolled away.', 'Fix it. Build it.', 'Two boys: <b>boys\'</b>.', ['boy\'s'], { show: fixit('The two boy\'s ball rolled away.') }) },
  mixed: [
    P('Which one shows the hat Eli has?', '', ['Elis\' hat', 'Eli\'s hat', 'Elis hat'], 1, 'One owner, Eli: <b>Eli\'s hat</b>.'),
    P('Which is the plural of child?', '', ['childs', 'childrens', 'children'], 2, 'Child changes inside: <b>children</b>.'),
    P('Which end mark fits?', '<p class="spsent">Shmuli shouts:<br><b>The ball went over the wall___</b></p>', ['.', '?', '!'], 2, 'He shouts it with strong feeling: <b>!</b>')
  ],
  check: [
    P('Two dogs share a bone. Which is right?', '', ['the dog\'s bone', 'the dogs bone', 'the dogs\' bone'], 2, 'Two dogs: <b>the dogs\' bone</b>.'),
    P('Which word fits? (many men)', sh('The ___ hats are black.'), ['men\'s', 'mens\'', 'mens'], 0, 'Men has no s at the end: <b>men\'s</b>.'),
    B('The boys\' kites flew high.', 'Build it. Two boys own the kites.', 'Two boys: <b>the boys\' kites</b>.', ['boy\'s'], { show: sh('Two boys had kites. They flew high.') }),
    So('How do you show the owner?', BINS, [['three cats', 1], ['one cat', 0], ['many geese', 2], ['two boys', 1]], 'One owner: cat\'s. Many, ends in s: cats\', boys\'. Many, no s: geese\'s.'),
    W('How do you write it? Who\'s right?', sh('The yard belongs to two dogs.'), ['Avi', 'The dog\'s yard. An owner gets \'s.'], ['Dovid', 'The dogs yard. The s is enough.'], 2, 'Two dogs: <b>the dogs\' yard</b>.', { c: ['Naftali', 'The dogs\' yard. Dogs ends in s: add the apostrophe.'] }),
    P(HOW, sh('The cats\' toys were lost.'), [ONE, MANY, NONE], 1, 'Cats\' has the apostrophe after the s: <b>more than one cat</b>.'),
    P('Which word fits? (many children)', sh('The ___ room is big.'), ['childrens\'', 'children\'s', 'childs'], 1, 'Children has no s at the end: <b>children\'s</b>.'),
    P('One boy has a bike. Which is right?', '', ['the boys\' bike', 'the boy\'s bike', 'the boys bike'], 1, 'One boy: <b>the boy\'s bike</b>.'),
    B('The geese\'s pond was cold.', 'Build it. Many geese own the pond.', 'Geese has no s at the end: <b>the geese\'s pond</b>.', ['geeses\''], { show: sh('Many geese swim in a pond. It was cold.') }),
    P(HOW, sh('The farmer\'s cows ate.'), [ONE, MANY, NONE], 0, 'Farmer\'s has \'s on farmer: <b>just one farmer</b>.'),
    P(HOW, sh('The boys ate lunch.'), [ONE, MANY, NONE], 2, 'Boys has no apostrophe. Nobody owns anything here: <b>no owner</b>.'),
    P('Which one is right?', '', ['The men\'s coats were wet.', 'The mens\' coats were wet.', 'The mens coat\'s were wet.'], 0, 'Men: add \'s. <b>The men\'s coats</b>.')
  ],
  done: { say: 'I can show more than one owner!', pic: '/pics/g2-draw-c3p4.webp', alt: 'Shmuli and Dov lie laughing on the lawn while Shaul grins and points over the wall to his house',
    made: 'The wall note', home: 'Find a thing two people share at home. Write whose it is.' }
});
