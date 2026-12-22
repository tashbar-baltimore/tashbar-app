/* v2/app/grammar/g3-45.js: Grammar Level 3, Lesson 45: Commas and quotation marks when people talk (MECH.L03.13).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 57). Our own sentences.
   The rules taught (one point a screen): (1) when said comes after his words, a comma ends his words, inside the marks
   (“We can build it,” said Dov.); (2) a question keeps its own ? and takes no comma (“Can I bring Hop?” asked Shmuli.);
   (3) a strong feeling keeps its own ! and takes no comma (“It works!” shouted Dov.). Said first (Dov said, “We can build it.”)
   is Level 2, Lesson 32: it comes back in the warm-up and the mixed review.
   Break-tested: said Dov and Dov said are both right, so they are never the only difference between choices; split quotes
   (“Look,” said Dov, “it moves!”) are left out; a told line could end with ! too, so no pick or sort asks comma or ! (the
   sort is a comma or a ? only, and every ? card starts with a question word or can, is, do); no end-mark-only picks (MISTAKES 78):
   every pick is whole written lines, each wrong one breaks one rule (a period before said, a comma outside, a comma with the ?,
   a capital on said). No quote marks on teach lines (MISTAKES 74): the teach text is his words with said, and the point box shows
   the marks. No word-tile builds.
   Two-right test: every pick has one right line; every tap target is in its line once.
   Who's right?: Dovid (we), Chaim (L2), Naftali (check).
   Builds on: Level 2, Lesson 32: marks around his words. Engine: gr-unit.js. Story: the robot rabbit (g2-robot pages). Seat 3L2. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var WR = 'Which one is written right?', FX = 'Fix it. Which one is right?';
var TW = function (n) { return 'Tap the words ' + n + ' said.'; }, WHO = 'Tap who is talking.';
var CM = function (items, why, o) { return So('A comma, or a ? at the end of his words?', ['A comma', 'A question mark'], items, why, Object.assign({ cards: items, short: items.map(function (c) { return c[0]; }).join(' / ') }, o || {})); };
GRU({
  id: 'gr-g3-45', shufPicks: true, code: 'MECH.L03.13', game: { game: 'case', skill: 'MECH.L03.13' },
  alt: {},
  skill: 'I can use commas and quotation marks when people talk.',
  builds: 'Level 2, Lesson 32: marks around his words',
  photos: [['/pics/g2-robot-c1p4.webp', 'Dov looks out of a box rocket. Shmuli kneels with an idea'], ['/pics/g2-robot-c2p2.webp', 'Two boys build a tin-can robot rabbit with paper-cup ears'], ['/pics/g2-robot-c3p2.webp', 'Shmuli presses a red button. The basket shakes']],
  hook: { label: 'The Robot Rabbit', title: 'Who said it, and <em>where</em>?',
    pic: '/pics/g2-robot-cover.webp', alt: 'Shmuli holds a basket with a tin-can robot rabbit and Hop peeking out. Dov and the class grin',
    pair: [{ text: 'Dov said, “We can build it.”' }, { text: '“We can build it<b>,</b>” said Dov.' }], point: 'In 2, said comes after. A comma ends his words.',
    lines: ['<b>Shmuli can\'t bring Hop to class.</b>', 'So he and Dov build a robot rabbit!', 'Today: commas when people talk.'] },
  hookb: P(WR, '', ['“We can build it,” said Dov.', '“We can build it.” said Dov.', '“We can build it”, said Dov.'], 0, 'A comma ends his words, inside the marks: <b>“We can build it,” said Dov.</b>', { pay: 'A comma!' }),
  warm: [
    P(WR, '', ['Abba said, “Hop stays home.”', 'Abba said, “hop stays home.”', 'Abba said, “Hop stays home”.'], 0, 'A capital, and the period inside: <b>Abba said, “Hop stays home.”</b>'),
    T('Rabbi Gold said, Bring something you made.', ['Bring', 'something', 'you', 'made'], 'Tap the words Rabbi Gold said.', 'His words: <b>Rabbi Gold said, “Bring something you made.”</b>')
  ],
  teach: [
    { label: 'said after', title: 'Said comes after? Use a <em>comma</em>.', text: 'We can build it, said Dov.',
      steps: [['These are the words Dov said.', [0, 1, 2, 3], 'hB'], ['A comma ends his words.', [4], 'hD'], ['Then comes said Dov, and a period.', [5, 6, 7], 'hA']],
      end: 'The comma goes inside the marks: <b>“We can build it,” said Dov.</b>' },
    { label: 'a question', title: 'A question keeps its <em>?</em>', text: 'Can I bring Hop? asked Shmuli.',
      steps: [['Shmuli asks. His words end with a ?', [4], 'hD'], ['No comma! And asked starts small.', [5], 'hA']],
      end: '<b>“Can I bring Hop?” asked Shmuli.</b>' },
    { label: 'a strong feeling', title: 'A strong feeling keeps its <em>!</em>', text: 'It works! shouted Dov.',
      steps: [['Dov is excited. His words end with a !', [2], 'hD'], ['No comma here, either.', [3], 'hA']],
      end: '<b>“It works!” shouted Dov.</b>' }
  ],
  we: [
    T('We need two cups, said Dov.', ['We', 'need', 'two', 'cups'], TW('Dov'), 'His words: <b>“We need two cups,” said Dov.</b>', { hint: 'Which words come before said?' }),
    P(WR, '', ['“Can we use tape?” asked Shmuli.', '“Can we use tape,” asked Shmuli.', '“Can we use tape?,” asked Shmuli.'], 0, 'A question keeps its ?, with no comma: <b>“Can we use tape?” asked Shmuli.</b>', { hint: 'Does Shmuli ask?' }),
    W('Which mark goes in the blank? Who\'s right?', S('“The robot is done___” said Dov.'), ['Shmuli', 'A period. His words are done.'], ['Dovid', 'A comma. Said comes after.'], 1, 'Said comes after: <b>“The robot is done,” said Dov.</b>', { c: ['Avi', 'A question mark. It is a robot.'], hint: 'Where is said?', pay: 'Dovid is right!' }),
    CM([['Where is the tape', 1], ['We need a basket', 0], ['Can Hop come too', 1], ['The ears are brown', 0]], 'A question gets a ?: Where is the tape? Can Hop come too? A told line gets a comma.', { hint: 'Does he ask?' })
  ],
  levels: ['Level 1: find his words', 'Level 2: pick the right one', 'Level 3: fix it'],
  L1: [
    T('Press the red button, said Shmuli.', ['Press', 'the', 'red', 'button'], TW('Shmuli'), 'His words: <b>“Press the red button,” said Shmuli.</b>'),
    T('Is that a real rabbit? asked Rabbi Gold.', ['Rabbi', 'Gold'], WHO, '<b>Rabbi Gold</b> is asking.'),
    P(WR, '', ['“The ears are cups,” said Dov.', '“The ears are cups.” said Dov.', '“The ears are cups,” Said Dov.'], 0, 'A comma, and said starts small: <b>“The ears are cups,” said Dov.</b>'),
    T('It moves! shouted the boys.', ['It', 'moves'], 'Tap the words the boys said.', 'Their words: <b>“It moves!” shouted the boys.</b>'),
    CM([['Who made it', 1], ['Hop is hiding', 0], ['Does it hop', 1], ['I made the nose', 0]], 'A question gets a ?: Who made it? Does it hop? A told line gets a comma.'),
    T('We made a robot rabbit, said Shmuli.', ['Shmuli'], WHO, '<b>Shmuli</b> is talking.')
  ],
  L2: [
    F('Tap every one that is written right.', ['“Where is Hop?” asked Abba.', '“Where is Hop,” asked Abba.', '“Where is Hop”? asked Abba.', '“I need more tape,” said Dov.', '“I need more tape”, said Dov.', '“I need more tape.” said Dov.'], ['“Where is Hop?” asked Abba.', '“I need more tape,” said Dov.'], 'A question keeps its ?, inside the marks: <b>“Where is Hop?” asked Abba.</b>' + ' ' + 'The comma goes inside: <b>“I need more tape,” said Dov.</b>'),
    W('Which one is written right? Who\'s right?', '', ['Eli', '“Look at it go,” Shouted Shmuli.'], ['Chaim', '“Look at it go!” shouted Shmuli.'], 1, 'A strong feeling keeps its !: <b>“Look at it go!” shouted Shmuli.</b>', { c: ['Naftali', '“Look at it go!,” shouted Shmuli.'], pay: 'Chaim is right!' }),
    F('Tap every one that is written right.', ['“What is in the basket?” asked Rabbi Gold.', '“What is in the basket,” asked Rabbi Gold.', '“What is in the basket?” Asked Rabbi Gold.', '“It is time to go,” said Abba.', '“It is time to go.” said Abba.', '“It is time to go”, said Abba.'], ['“What is in the basket?” asked Rabbi Gold.', '“It is time to go,” said Abba.'], 'A ?, and asked starts small: <b>“What is in the basket?” asked Rabbi Gold.</b>' + ' ' + 'A comma, inside the marks: <b>“It is time to go,” said Abba.</b>'),
    P(WR, '', ['“Can I hold it?” asked Eli.', '“Can I hold it?,” asked Eli.', '“Can I hold it.” asked Eli.'], 0, 'A question keeps its ?, with no comma: <b>“Can I hold it?” asked Eli.</b>')
  ],
  L3: [
    F('Tap every one written right.', ['“The robot is ready,” said Shmuli.', '“The robot is ready.” Said Shmuli.', '“The robot is ready”, said Shmuli.', '“Does it really hop?” asked Dov.', '“Does it really hop?,” asked Dov.', '“Does it really hop,” Asked Dov.'], ['“The robot is ready,” said Shmuli.', '“Does it really hop?” asked Dov.'], 'Said comes after, so a comma: <b>“The robot is ready,” said Shmuli.</b>' + ' ' + 'He asks: <b>“Does it really hop?” asked Dov.</b>'),
    F('Tap every one written right.', ['“We did it,” said the boys.', '“We did it”. said the boys.', '“We did it,” Said the boys.', '“Who made the ears?” asked Rabbi Gold.', '“Who made the ears,” asked Rabbi Gold.', '“Who made the ears.” Asked Rabbi Gold.'], ['“We did it,” said the boys.', '“Who made the ears?” asked Rabbi Gold.'], 'The comma goes inside: <b>“We did it,” said the boys.</b>' + ' ' + 'He asks: <b>“Who made the ears?” asked Rabbi Gold.</b>'),
    P('Look at Shmuli\'s line. What should we do?', S('“My rabbit is real!” shouted Shmuli.'), ['Keep it. It is right.', 'Put a comma after the !', 'Give shouted a capital.'], 0, 'A strong feeling keeps its !, with no comma. It is right.'),
    P(FX, S('“Hop was in the basket,” Said Dov.'), ['“Hop was in the basket,” said Dov.', '“Hop was in the basket.” said Dov.', '“Hop was in the basket”, said Dov.'], 0, 'Said starts small: <b>“Hop was in the basket,” said Dov.</b>')
  ],
  big: { label: 'Show and tell', pic: '/pics/g2-robot-c3p3.webp', alt: 'A real rabbit leaps out of a basket. A tin-can robot rabbit tips over. The class gasps',
    lines: ['<b>Write the show and tell story.</b>', 'Pick the right line each time.'],
    steps: [
      P(WR, '', ['“This is Robo-Hop,” said Shmuli.', '“This is Robo-Hop.” said Shmuli.', '“This is Robo-Hop”, said Shmuli.'], 0, '<b>“This is Robo-Hop,” said Shmuli.</b>', { to: '“This is Robo-Hop,” said Shmuli.' }),
      P(WR, '', ['“What does it do?” asked Rabbi Gold.', '“What does it do,” asked Rabbi Gold.', '“What does it do?,” asked Rabbi Gold.'], 0, '<b>“What does it do?” asked Rabbi Gold.</b>', { to: '“What does it do?” asked Rabbi Gold.' }),
      P(WR, '', ['“Press the button,” said Dov.', '“Press the button,” Said Dov.', '“Press the button.” said Dov.'], 0, '<b>“Press the button,” said Dov.</b>', { to: '“Press the button,” said Dov.' }),
      P(WR, '', ['“It is the real Hop!” shouted the boys.', '“It is the real Hop!,” shouted the boys.', '“It is the real Hop”! shouted the boys.'], 0, '<b>“It is the real Hop!” shouted the boys.</b>', { to: '“It is the real Hop!” shouted the boys.' }),
      T('You did a great job, said Rabbi Gold.', ['Rabbi', 'Gold'], WHO, '<b>Rabbi Gold</b> is talking: <b>“You did a great job,” said Rabbi Gold.</b>')
    ] },
  oops: { who: 'Shmuli', say: 'Shmuli wrote a line. What went wrong?', wrote: 'Shmuli wrote <b>“Hop is in the basket.” said Dov.</b>',
    opts: ['Said comes after, so a comma goes after basket.', 'Hop needs no capital.', 'Said needs a capital.'], right: 0,
    why: 'A comma ends his words: <b>“Hop is in the basket,” said Dov.</b>', pay: 'A comma!',
    fix: P(FX, S('“Hop is in the basket.” said Dov.'), ['“Hop is in the basket,” said Dov.', '“Hop is in the basket”, said Dov.', '“Hop is in the basket,” Said Dov.'], 0, '<b>“Hop is in the basket,” said Dov.</b>') },
  mixed: [
    P(WR, '', ['Dov said, “The ears are brown.”', 'Dov said, “the ears are brown.”', 'Dov said, “The ears are brown”.'], 0, 'Said first: a capital, and the period inside: <b>Dov said, “The ears are brown.”</b>'),
    P('Which word is the helping verb?', S('Hop was hiding in the basket.'), ['was', 'hiding', 'basket'], 0, '<b>Was</b> helps the main verb, hiding.'),
    P('Which one is spelled right?', S('cannot'), ['can\'t', 'cant', 'ca\'nt'], 0, 'The apostrophe goes where letters were left out: <b>can\'t</b>.'),
    P(WR, '', ['Shmuli\'s robot has a red button.', 'Shmulis robot has a red button.', 'Shmuli\'s robot has a red button'], 0, 'The robot belongs to Shmuli: <b>Shmuli\'s robot</b>, and a period.')
  ],
  check: [
    T('We need a basket, said Shmuli.', ['We', 'need', 'a', 'basket'], TW('Shmuli'), 'His words: <b>“We need a basket,” said Shmuli.</b>'),
    F('Tap every one that is written right.', ['“The nose is pink,” said Dov.', '“The nose is pink.” said Dov.', '“The nose is pink”, said Dov.', '“Where is my rabbit?” asked Shmuli.', '“Where is my rabbit,” asked Shmuli.', '“Where is my rabbit?,” asked Shmuli.'], ['“The nose is pink,” said Dov.', '“Where is my rabbit?” asked Shmuli.'], 'A comma, inside the marks: <b>“The nose is pink,” said Dov.</b>' + ' ' + 'A question keeps its ?: <b>“Where is my rabbit?” asked Shmuli.</b>'),
    CM([['Can it jump', 1], ['It has a button', 0], ['Who has the tape', 1]], 'A question gets a ?: Can it jump? Who has the tape? A told line gets a comma.'),
    W('Which one is written right? Who\'s right?', '', ['Naftali', '“Hooray!” shouted the class.'], ['Avi', '“Hooray!,” shouted the class.'], 0, 'A strong feeling keeps its !, with no comma: <b>“Hooray!” shouted the class.</b>', { c: ['Chaim', '“Hooray!” Shouted the class.'] }),
    F('Tap every one written right.', ['“The tin can is the body,” said Dov.', '“The tin can is the body”, said Dov.', '“The tin can is the body,” Said Dov.', '“Is Hop hungry?” asked Eli.', '“Is Hop hungry?,” asked Eli.', '“Is Hop hungry,” Asked Eli.'], ['“The tin can is the body,” said Dov.', '“Is Hop hungry?” asked Eli.'], 'A comma ends his words: <b>“The tin can is the body,” said Dov.</b>' + ' ' + 'He asks: <b>“Is Hop hungry?” asked Eli.</b>'),
    T('Can we see it again? asked Eli.', ['Eli'], WHO, '<b>Eli</b> is asking: <b>“Can we see it again?” asked Eli.</b>'),
    F('Tap every one that is written right.', ['“I like the ears,” said Rabbi Gold.', '“I like the ears.” said Rabbi Gold.', '“I like the ears,” Said Rabbi Gold.', 'Abba said, “I am proud of you.”', 'Abba said, “i am proud of you.”', 'Abba said, “I am proud of you”.'], ['“I like the ears,” said Rabbi Gold.', 'Abba said, “I am proud of you.”'], 'A comma, and said starts small: <b>“I like the ears,” said Rabbi Gold.</b>' + ' ' + 'Said first: <b>Abba said, “I am proud of you.”</b>'),
    P(FX, S('“It jumped”! shouted Eli.'), ['“It jumped!” shouted Eli.', '“It jumped!,” shouted Eli.', '“It jumped,” Shouted Eli.'], 0, 'The ! goes inside, with no comma: <b>“It jumped!” shouted Eli.</b>'),
    P('Look at Dov\'s line. What should we do?', S('“Can we make one more?” asked Dov.'), ['Keep it. It is right.', 'Put a comma after the ?', 'Give asked a capital.'], 0, 'A question keeps its ?, with no comma. It is right.')
  ],
  done: { say: 'I can write what people say!', pic: '/pics/g2-robot-c3p4.webp', alt: 'The boys clap. Rabbi Gold smiles and holds Hop. Shmuli hugs the robot rabbit',
    made: 'The show and tell story', home: 'Write two lines your family said today.' }
});
