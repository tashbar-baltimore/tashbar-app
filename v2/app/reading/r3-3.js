/* v2/app/reading/r3-3.js: Reading Level 3, Lesson 3: Infer: what the clues tell you (RDG.L03.03). Seat RD.
   SOURCE: her Reaching Higher (canva.md section 4: "new question kinds: Infer:"); her strand here: nouns, and capitals on the names.
   Our own story, The New Goat, on the library's g1-barn pictures. Engine: ../grammar/gr-unit.js as it is.
   Rule 11: present tense; no -ed/-ing/-est word over 4 letters ('afraid', never 'scared'; 'noon', never 'morning').
   Rules taught: to infer, put a clue in the story with what you know; the story does not say it, the clues show it; two clues make you
   more sure.
   Break-tested: the story never says 'one hour old' (that would make 'just born' a detail, not an inference); feelings are asked only
   where one clue points one way (grabs an arm: afraid; laughs: happy); the time of day is asked only on a part with the sky and a lamp.
   Two-right test: decoys are feelings or things the clue rules out (they just ate, so 'hungry' is not right at the barn door; Zeidy holds
   the lamp, so he is not the sound in the hay); the noun sort has 3 bins and never a word that is both a noun and a verb.
   Who's right?: Chaim (we), Avi (L2), Dovid (check). Builds on: Level 3, Lesson 2 (why did it happen?). */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who, B = GR.build;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WC = 'Which clue shows';
var CH = [
  'Abba, Shmuli and Eli go to Zeidy\'s farm. They run down the dirt path. Zeidy has a big red barn.',
  'They eat corn at a long table. There is jam and challah too. Hop hides in a basket of corn.',
  'Zeidy winks. “Come and see what is in the barn!” The boys look at the dark door. Eli grabs Shmuli\'s arm.',
  'Inside, it is dark. Zeidy lifts a lamp. They hear a soft sound in the hay, maa, maa.',
  'In the hay, a mother goat lies down. Next to her is a baby goat. It is tiny and still wet.',
  'Shmuli pets the little goat. Its fur is so soft. Eli claps his hands.',
  'Now Shmuli and Eli are not afraid at all. They laugh with Zeidy. “Can we give it a name?” asks Eli.'
];
/* RD-NEWCHECK2: the check is on a NEW story, "Who Bit the Card?" (library picture g2-clue-c2p2, unused elsewhere): the story never
   says who bit it; the clues (bite marks, bits by Hop's box, he does not look up) show it. Then 2 questions back on The New Goat. */
var NS = { title: 'Who Bit the Card?', pic: '/pics/g2-clue-c2p2.webp',
  alt: 'Shmuli and Eli frown at a torn, chewed card with only a few gray squiggles left, and Shmuli scratches his head',
  text: 'Shmuli and Eli find a card on the rug. It is torn, and it has bite marks. Only a few gray lines are left. Shmuli scratches his head. Little bits of card are by Hop\'s box. Hop sits in his box. He does not look up. \u201cHop!\u201d says Eli. Then Shmuli laughs. \u201cNext time, we put cards up high,\u201d he says.' };
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/g1-barn-p2.webp','/pics/g1-barn-p3.webp','/pics/g1-barn-p4.webp','/pics/g1-barn-p5.webp','/pics/g1-barn-p6.webp','/pics/g1-barn-p7.webp','/pics/g1-barn-p8.webp'],
  alts: ['Abba, Shmuli and Eli run happily down a dirt path toward the farm with their arms out, while Hop peeks out of the tall grass', 'Shmuli, Eli and Abba laugh and eat corn on the cob at a table with jam jars and challah, while Hop peeks out of a basket of corn', 'Zeidy winks and points into the open barn full of hay while Shmuli and Eli look nervous and Abba stands behind them, with Hop peeking from the doorway', 'Eli holds on to Shmuli\'s arm in the dark barn as Zeidy lifts a lantern, with Hop peeking out of a pile of hay', 'Shmuli and Eli kneel in the hay with wide eyes as Zeidy holds up a lantern, and a mother goat lies with her new baby goat, while Hop peeks over the hay', 'Shmuli gently pets a soft baby goat while Eli claps his hands and the mother goat smiles, with Hop peeking over the hay', 'Shmuli, Eli and Zeidy laugh together in the barn beside the mother goat and her little ones, while a donkey in a party hat looks in at the window'],
  id: 'rd-r3-3', code: 'RDG.L03.03', game: { game: 'word-tower', skill: 'RDG.L03.03' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  alt: { 'Eli is afraid at the barn door.': ['At the barn door Eli is afraid.'] },
  skill: 'I can use clues to tell what the story does not say.',
  builds: 'Level 3, Lesson 2: why did it happen?',
  photos: [['/pics/g1-barn-p2.webp', 'Abba, Shmuli and Eli run happily down a dirt path toward the farm while Hop peeks out of the tall grass'], ['/pics/g1-barn-p5.webp', 'Eli holds on to Shmuli\'s arm in the dark barn as Zeidy lifts a lantern'], ['/pics/g1-barn-p7.webp', 'Shmuli gently pets a soft baby goat while Eli claps his hands and the mother goat smiles']],
  hook: { label: 'The New Goat', title: 'Read the clues.',
    pic: '/pics/g1-barn-p4.webp', alt: 'Zeidy winks and points into the open barn full of hay while Shmuli and Eli look nervous and Abba stands behind them',
    lines: ['<b>Zeidy winks at the barn door.</b>', 'What is inside? The story does not say. Yet.', 'Today: use the clues.'] },
  hookb: P('Zeidy winks. What does that tell you?', CH[2], ['He has a surprise.', 'He is sad.', 'He wants to go home.'], 0, 'A wink and <b>come and see</b>: he has a surprise.', { pay: 'A surprise!' }),
  warm: [
    P('Why does Eli grab Shmuli\'s arm?', 'Eli grabs Shmuli\'s arm because the barn is so dark.', ['The barn is so dark.', 'He wants corn.', 'Shmuli is lost.'], 0, 'After because: <b>the barn is so dark</b>.'),
    P('Where is the story?', CH[0], ['on Zeidy\'s farm', 'in the bakery', 'at school'], 0, 'It says: they go <b>to Zeidy\'s farm</b>.')
  ],
  teach: [
    { label: 'a clue', title: 'A clue and what you know', text: 'Eli grabs Shmuli\'s arm.',
      steps: [['The clue: <b>Eli grabs Shmuli\'s arm</b>.', [0, 1, 2, 3], 'hA'], ['You know: we grab on when we are afraid. So <b>Eli is afraid</b>.', [1], 'hD']],
      end: 'The story does not say it. The clues show it.' },
    { label: 'a sound', title: 'A sound can be a clue.', text: 'They hear a soft sound, maa, maa.',
      steps: [['The clue: <b>maa, maa</b>.', [6, 8], 'hA'], ['You know: a goat says maa. So <b>a goat is in the hay</b>.', [6, 8], 'hD']],
      end: 'Put the clue with what you know.' },
    { label: 'two clues', title: 'Two clues are better.', text: 'The goat is tiny and still wet.',
      steps: [['Clue 1: <b>tiny</b>.', [3], 'hA'], ['Clue 2: <b>still wet</b>. So it is <b>just born</b>.', [5, 6], 'hB']],
      end: 'Two clues make you more sure.' }
  ],
  we: [
    P('How does Eli feel at the barn door?', CH[2], ['afraid', 'hungry', 'sleepy'], 0, 'He <b>grabs Shmuli\'s arm</b>. He is afraid.', { hint: 'What does Eli do?' }),
    W(RT, 'Inside, it is dark. Zeidy lifts a lamp. They hear a soft sound in the hay, maa, maa. What makes the sound?', ['Chaim', 'A goat. Maa is what a goat says.'], ['Yehuda', 'The wind. Barns are windy.'], 0, 'The clue is <b>maa, maa</b>. A goat says maa.', { c: ['Dovid', 'Zeidy. He likes a joke.'], hint: 'What says maa?', pay: 'Chaim got it!' }),
    T('The goat is tiny. Its fur is wet.', ['tiny', 'wet'], 'Tap the 2 clues that it is new.', 'Clues: <b>tiny</b> and <b>wet</b>. It is just born.', { hint: 'What is a new goat like?' }),
    P('Why does Zeidy wink?', CH[2], ['He has a surprise.', 'He is cross.', 'He is sleepy.'], 0, 'A wink and <b>come and see</b>: a surprise.', { hint: 'What does he say next?' })
  ],
  levels: ['Level 1: how does he feel?', 'Level 2: what is it?', 'Level 3: which clue shows it?'],
  L1: [
    P('How does Shmuli feel?', 'Shmuli claps and jumps up and down.', ['glad', 'sad', 'sleepy'], 0, 'He claps and jumps: he is <b>glad</b>.'),
    P('How does Eli feel?', 'Eli hides his face and shakes.', ['afraid', 'glad', 'hungry'], 0, 'He hides and shakes: he is <b>afraid</b>.'),
    P('How does Abba feel?', 'Abba yawns and rubs his eyes.', ['sleepy', 'angry', 'afraid'], 0, 'He yawns: he is <b>sleepy</b>.'),
    P('How does Zeidy feel?', 'Zeidy smiles a big smile and hugs the boys.', ['glad', 'cross', 'afraid'], 0, 'A big smile and a hug: he is <b>glad</b>.'),
    P('How does the goat feel?', 'The goat lies down and shuts its eyes.', ['sleepy', 'angry', 'hungry'], 0, 'It shuts its eyes: it is <b>sleepy</b>.'),
    P('How does Eli feel?', 'Eli rubs his tummy and looks at the corn.', ['hungry', 'sleepy', 'afraid'], 0, 'He rubs his tummy and looks at food: he is <b>hungry</b>.')
  ],
  L2: [
    P('Where are they?', 'Hens peck the dirt. A goat is in the hay. A big red barn stands by them.', ['on a farm', 'in a shop', 'at school'], 0, 'Hens, a goat, a barn: they are <b>on a farm</b>.'),
    P('What is in the hay?', CH[3], ['an animal', 'a toy', 'a lamp'], 0, 'It goes <b>maa, maa</b>: an animal.'),
    P('What time of day is it?', 'Zeidy lifts a lamp. The sky is black. Stars shine.', ['night', 'noon', 'lunch time'], 0, 'A black sky and stars: it is <b>night</b>.'),
    W(RT, 'Zeidy winks. “Come and see what is in the barn!” Does Zeidy know what is in the barn?', ['Avi', 'Yes. He winks and says come and see.'], ['Naftali', 'No. The barn is dark.'], 0, 'He winks and says <b>come and see</b>. He knows.', { c: ['Binyamin', 'No. He is afraid too.'], pay: 'Avi got it!' }),
    P('How old is the little goat?', CH[4], ['just born', 'one year old', 'very old'], 0, 'Tiny and <b>still wet</b>: just born.'),
    P('How do the boys feel at the end?', CH[6], ['happy', 'afraid', 'cross'], 0, 'They <b>laugh</b>. They are happy.')
  ],
  L3: [
    P(WC + ' Eli is afraid?', '', ['Eli grabs Shmuli\'s arm.', 'Eli claps his hands.', 'They eat corn.'], 0, '<b>Eli grabs Shmuli\'s arm.</b>'),
    P(WC + ' a goat is near?', '', ['They hear maa, maa.', 'Zeidy lifts a lamp.', 'The barn is red.'], 0, '<b>They hear maa, maa.</b>'),
    P(WC + ' Zeidy has a surprise?', '', ['Zeidy winks.', 'Zeidy eats corn.', 'Zeidy has a red barn.'], 0, '<b>Zeidy winks.</b>'),
    P(WC + ' the goat is just born?', '', ['It is tiny and still wet.', 'It is in the hay.', 'Its fur is soft.'], 0, '<b>It is tiny and still wet.</b>'),
    P(WC + ' the boys are happy?', '', ['They laugh with Zeidy.', 'The barn is dark.', 'They hear a sound.'], 0, '<b>They laugh with Zeidy.</b>'),
    P(WC + ' it is dark?', '', ['Zeidy lifts a lamp.', 'They run down the path.', 'The boys look at the door.'], 0, 'You need a lamp in the dark: <b>Zeidy lifts a lamp.</b>')
  ],
  big: { label: 'The clue card', pic: '/pics/g1-barn-p6.webp', alt: 'Shmuli and Eli kneel in the hay with wide eyes as Zeidy holds up a lantern, and a mother goat lies with her new baby goat',
    lines: ['<b>Make a clue card for The New Goat.</b>', 'Then hunt for nouns.'],
    steps: [
      P('Eli grabs Shmuli\'s arm. So Eli is ...', '', ['afraid', 'hungry', 'sleepy'], 0, 'He grabs on: <b>afraid</b>.', { to: 'Clue: he grabs an arm. So: Eli is afraid.' }),
      P('Maa, maa in the hay. So it is ...', '', ['a goat', 'a dog', 'the wind'], 0, 'Maa: <b>a goat</b>.', { to: 'Clue: maa, maa. So: a goat.' }),
      P('Tiny and still wet. So the goat is ...', '', ['just born', 'old', 'sick'], 0, 'Tiny and wet: <b>just born</b>.', { to: 'Clue: tiny and wet. So: just born.' }),
      P('They laugh with Zeidy. So they are ...', '', ['happy', 'afraid', 'cross'], 0, 'They laugh: <b>happy</b>.', { to: 'Clue: they laugh. So: happy.' }),
      T('Zeidy and Eli go to the barn. The goat is in the hay.', ['Zeidy', 'Eli', 'barn', 'goat', 'hay'], 'Tap every noun.', 'Nouns: <b>Zeidy, Eli, barn, goat, hay</b>.', { pay: 'All five!' }),
      So('Sort the words.', ['a name: capital', 'a noun: no capital', 'not a noun'], [['Zeidy', 0], ['Hop', 0], ['barn', 1], ['goat', 1], ['soft', 2], ['tiny', 2]], 'Names: <b>Zeidy, Hop</b>. Nouns: <b>barn, goat</b>. Not nouns: <b>soft, tiny</b>.')
    ] },
  oops: { who: 'Naftali', say: 'Naftali read the story. What went wrong?', wrote: 'Eli is <b>glad</b> at the barn door.',
    opts: ['The clue says afraid: he grabs an arm.', 'Door needs a capital.', 'Barn needs an s.'], right: 0,
    why: 'He grabs Shmuli\'s arm: <b>Eli is afraid at the barn door.</b>', pay: 'Afraid!',
    fix: B('Eli is afraid at the barn door.', 'Fix it. Build it.', 'The clue: he grabs an arm. <b>Eli is afraid at the barn door.</b>', ['glad'], { show: fixit('Eli is glad at the barn door.') }) },
  mixed: [
    P('Who lifts the lamp?', CH[3], ['Zeidy', 'Abba', 'Eli'], 0, 'It says: <b>Zeidy</b> lifts a lamp.'),
    P('Why is it hard to see?', CH[3], ['It is dark inside.', 'Eli shuts his eyes.', 'The hay is high.'], 0, 'It says: <b>Inside, it is dark.</b>'),
    P('Where is the little goat?', CH[4], ['in the hay', 'at the table', 'on the path'], 0, 'It says: <b>in the hay</b>.'),
    P('What does Eli ask at the end?', CH[6], ['Can we give it a name?', 'Can we go home?', 'Can we eat corn?'], 0, 'He asks: <b>Can we give it a name?</b>')
  ],
  check: [
    P('Who bit the card?', NS.text, ['Hop', 'Eli', 'Shmuli'], 0, 'The clue: <b>Little bits of card are by Hop\'s box.</b>'),
    P('Which clue shows a pet bit it?', NS.text, ['It has bite marks.', 'It is on the rug.', 'Eli finds it.'], 0, 'The clue: <b>it has bite marks</b>.'),
    P('Shmuli scratches his head. So he ...', NS.text, ['is not sure what went on', 'is sleepy', 'is glad'], 0, 'You scratch your head when you are not sure: <b>Shmuli scratches his head.</b>'),
    P('Why does Hop not look up?', NS.text, ['He knows he did a bad thing.', 'He wants to play.', 'He is cold.'], 0, 'He hides his eyes: <b>He does not look up.</b>'),
    P('Does Eli know who did it?', NS.text, ['Yes, he does.', 'No, he does not.', 'The story says Hop told him.'], 0, 'He calls the one who did it: <b>\u201cHop!\u201d says Eli.</b>'),
    P('Is Shmuli mad at the end?', NS.text, ['No, he is not.', 'Yes, he is very mad.', 'Yes, he yells at Hop.'], 0, 'He is not mad: <b>Then Shmuli laughs.</b>'),
    W(RT, 'Hop bit the card. \u201cNext time, we put cards up high,\u201d says Shmuli. Why up high?', ['Dovid', 'So Hop can not get them.'], ['Chaim', 'So they can see them.'], 0, 'Up high, Hop can not bite them: <b>we put cards up high</b>.', { c: ['Avi', 'So the cards stay dry.'] }),
    T(NS.text, ['bits', 'look'], 'Tap 2 clues that Hop bit it.', 'Clues: <b>bits</b> by his box, and he does not <b>look</b> up.'),
    T('Eli hides his face. He shakes.', ['hides', 'shakes'], 'Tap the 2 clues that Eli is afraid.', 'Clues: he <b>hides</b> and he <b>shakes</b>.'),
    P('What time of day is it?', 'The sky is black. Zeidy lifts a lamp to see.', ['night', 'noon', 'lunch time'], 0, 'A black sky and a lamp: <b>night</b>.'),
    P('Back to The New Goat. What makes the sound?', CH[3], ['a goat', 'Zeidy', 'the wind'], 0, 'Maa, maa: <b>a goat</b>.'),
    P('Back to The New Goat. Which clue shows it is new?', CH[4], ['It is tiny and still wet.', 'The barn is red.', 'Zeidy winks.'], 0, '<b>It is tiny and still wet.</b>')
  ],
  done: { say: 'I can use clues to infer!', pic: '/pics/g1-barn-p8.webp', alt: 'Shmuli, Eli and Zeidy laugh together in the barn beside the mother goat and her little ones',
    made: 'The clue card', home: 'At home, find a clue. Tell what it shows.' }
});
