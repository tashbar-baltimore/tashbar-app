/* v2/app/grammar/g2-32.js: Grammar Level 2, Lesson 32: Quotation marks for what someone says (MECH.L02.02).
   SOURCE: skill and order from her grammar books (Grade 2 map row MECH 2). Our own sentences (her rule).
   The rules taught: marks go around the exact words someone says; his first word gets a capital; the end mark goes inside the marks.
   Not his own words ('Abba said that the oven was hot') take no marks.
   Checked against breaking cases: 'said' after his words ("We can fix it," said Abba) ends his words with a comma: that is Level 4
   (g4-37), so every line here puts said first, and no ask is about the comma after said (it is in every model, never the only
   difference between choices); the end mark outside ("hot".) is the British way: wrong in the American way the app uses.
   Two-right test: no end-mark pick (MISTAKES 78: . and ! both fit many lines); every pick is whole written sentences, and each
   wrong one breaks one taught rule (no capital, mark outside, marks around the wrong words, marks on words he did not say).
   No word-tile builds and no quote marks on teach lines: the stage splits words with PV.WTOK, which drops quotation marks
   (MISTAKES 74); the point boxes and the choices show them. Level 3 is fixing lines, not building them.
   Builds on: Lesson 2, statements and questions. Engine: gr-unit.js. Story: the flat cake (g1-cake). Shmuli writes the story. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var WR = 'Which one is right?';
var IN = 'Which words go inside the marks?';
var FX = 'Fix it. Which one is right?';
var NM = 'Which one needs marks?';
GRU({
  id: 'gr-g2-32', code: 'MECH.L02.02',
  skill: 'I can use quotation marks.',
  builds: 'Lesson 2: statements and questions',
  alt: {},
  photos: [['/pics/g1-cake-p2.webp', 'Shmuli stirs the batter while Abba slides a cake pan into the oven'], ['/pics/g1-cake-p5.webp', 'Shmuli and Hop stare at the flat cake'], ['/pics/g1-cake-p8.webp', 'Zeidy, Shmuli and Abba laugh over the flat cake']],
  hook: { label: 'The flat cake', title: 'Who said <em>what</em>?',
    pic: '/pics/g1-cake-p5.webp', alt: 'Shmuli and Hop stare in shock at the flat cake splattered on the table, with the empty cake stand tipped over beside it',
    pair: [{ text: 'Shmuli said that the cake was flat.' }, { text: 'Shmuli said, <b>“</b>The cake is flat.<b>”</b>' }], point: 'In 2, we write his own words. Marks go around them.',
    lines: ['Shmuli said that the cake was flat.', 'Shmuli said, “The cake is flat.”', 'Today: marks around the words someone says.'] },
  hookb: P(IN, S('Shmuli said, The cake is flat.'), ['The cake is flat.', 'Shmuli said', 'said, The cake'], 0, 'His own words: <b>Shmuli said, “The cake is flat.”</b>', { pay: 'His own words!' }),
  warm: [
    P('Which end mark fits?', S('Is the cake ready___'), ['.', '?', ','], 1, 'It asks: <b>Is the cake ready?</b>'),
    P('Which one is right?', '', ['the cake is flat.', 'The cake is flat', 'The cake is flat.'], 2, 'A capital first, a period last: <b>The cake is flat.</b>')
  ],
  teach: [
    { label: 'his words', title: 'Marks go around <em>his own words</em>.', text: 'The cake is flat.',
      steps: [['These are the words Shmuli said.', [0, 1, 2, 3], 'hB'], ['The marks go at the start and at the end.', []], ['<b>Shmuli said</b> tells who is talking. It stays outside.', []]],
      end: '<b>Shmuli said, “The cake is flat.”</b>' },
    { label: 'a capital', title: 'His first word gets a <em>capital</em>.', text: 'We can fix it.',
      steps: [['<b>We</b> is the first word Abba said.', [0], 'hA'], ['So it starts with a capital.', []]],
      end: '<b>Abba said, “We can fix it.”</b>' },
    { label: 'end mark', title: 'The end mark goes <em>inside</em>.', text: 'Is it flat?',
      steps: [['The <b>?</b> ends his words.', [3], 'hD'], ['So it goes inside the marks.', []]],
      end: '<b>Zeidy asked, “Is it flat?”</b>' },
    { label: 'no marks', title: 'Not his own words? <em>No marks</em>.', text: 'Shmuli said that the cake was flat.',
      steps: [['<b>said that</b>: we tell what he said.', [1, 2], 'hA'], ['These are not his own words. No marks.', [3, 4, 5, 6], 'hB']],
      end: 'Marks go only around his own words.' }
  ],
  we: [
    T('Abba said, We can fix it.', ['We', 'can', 'fix', 'it'], 'Tap the words Abba said.', 'His words: <b>Abba said, “We can fix it.”</b>', { hint: 'Not Abba said. What did he say?' }),
    P(WR, '', ['Abba said, “we can fix it.”', 'Abba said, “We can fix it.”', 'Abba said, “We can fix it”.'], 1, 'A capital first, and the period inside: <b>Abba said, “We can fix it.”</b>', { hint: 'Look at the first word and the last mark.' }),
    P(IN, S('Zeidy asked, Is the cake ready?'), ['Is the cake ready?', 'Zeidy asked', 'asked, Is the cake'], 0, 'His words, with the ?: <b>Zeidy asked, “Is the cake ready?”</b>', { hint: 'What did Zeidy ask?' }),
    W('Who\'s right?', 'Which one needs marks?', ['Chaim', 'Shmuli said that he was sad. He said it.'], ['Avi', 'Shmuli said, I am sad. Those are his own words.'], 1, 'His own words, <b>I am sad</b>, get marks: <b>Shmuli said, “I am sad.”</b>', { c: ['Naftali', 'Neither one. No one is talking.'], hint: 'Which one has his own words?', pay: 'Avi got it!' })
  ],
  levels: ['Level 1: find his words', 'Level 2: pick the right one', 'Level 3: fix it'],
  L1: [
    T('Shmuli said, The cake is flat.', ['The', 'cake', 'is', 'flat'], 'Tap the words Shmuli said.', 'His words: <b>Shmuli said, “The cake is flat.”</b>'),
    P(IN, S('Abba asked, Where is Hop?'), ['Where is Hop?', 'Abba asked', 'asked, Where'], 0, 'His words: <b>Abba asked, “Where is Hop?”</b>'),
    So('Sort. Does it need marks?', ['needs marks', 'no marks'], [['Abba said, We can fix it.', 0], ['Abba said that they could fix it.', 1], ['Zeidy said, I like it.', 0], ['Zeidy said that he liked it.', 1]], 'His own words get marks. <b>Said that</b> tells about it: no marks.'),
    P(WR, '', ['Shmuli said, “The cake is flat.”', 'Shmuli said, “the cake is flat.”', 'Shmuli said, The cake “is flat.”'], 0, 'Around all his words, with a capital: <b>Shmuli said, “The cake is flat.”</b>'),
    T('Zeidy said, I like flat cake.', ['I', 'like', 'flat', 'cake'], 'Tap the words Zeidy said.', 'His words: <b>Zeidy said, “I like flat cake.”</b>'),
    P(WR, '', ['Abba asked, “Where is Hop”?', 'Abba asked, “Where is Hop?”', 'Abba asked, “where is Hop?”'], 1, 'The ? goes inside: <b>Abba asked, “Where is Hop?”</b>')
  ],
  L2: [
    P(NM, '', ['Abba said that the oven was hot.', 'Abba said, The oven is hot.', 'The oven was very hot.'], 1, 'His own words: <b>Abba said, “The oven is hot.”</b>'),
    W('Who\'s right?', 'Which one is right?', ['Naftali', 'Zeidy said, “what a cake!” No capital.'], ['Dovid', 'Zeidy said, “What a cake!” A capital, and ! inside.'], 1, 'A capital, and the ! inside: <b>Zeidy said, “What a cake!”</b>', { c: ['Chaim', 'Zeidy said, “What a cake”! The ! goes last.'] }),
    P('Which words tell who is talking?', S('Shmuli said, Hop jumped on the cake.'), ['Shmuli said', 'Hop jumped on the cake.', 'said, Hop'], 0, 'These words stay outside: <b>Shmuli said, “Hop jumped on the cake.”</b>'),
    P(WR, '', ['Zeidy said that “he liked it.”', 'Zeidy said that he liked it.', '“Zeidy said that he liked it.”'], 1, 'Not his own words: <b>no marks</b>.'),
    T('Abba said, We will bake it again.', ['We', 'will', 'bake', 'it', 'again'], 'Tap the words Abba said.', 'His words: <b>Abba said, “We will bake it again.”</b>'),
    P(WR, '', ['Eli asked, “Can I have some”?', 'Eli asked, “can I have some?”', 'Eli asked, “Can I have some?”'], 2, 'A capital, and the ? inside: <b>Eli asked, “Can I have some?”</b>')
  ],
  L3: [   /* GR-FIX 2026-12-22 (S1): he proofreads the lines (taps every one written right) in four of six; two stay fix-it picks */
    GR.find('Tap every line written right.', ['Abba said, “The oven is hot.”', 'Abba said, “the oven is hot.”', 'Shmuli said, “I made a cake.”', 'Shmuli said, “I made a cake”.'], ['Abba said, “The oven is hot.”', 'Shmuli said, “I made a cake.”'], 'His first word gets a capital: <b>“The oven is hot.”</b> The period goes inside: <b>“I made a cake.”</b>'),
    GR.find('Tap every line written right.', ['Abba said that the cake was flat.', 'Abba said that “the cake was flat.”', 'Eli said, “It is so flat!”', 'Eli said, “It is so flat”!'], ['Abba said that the cake was flat.', 'Eli said, “It is so flat!”'], 'Not his own words: <b>no marks</b>. The ! goes inside: <b>“It is so flat!”</b>'),
    GR.find('Tap every line written right.', ['Shmuli asked, “Can we bake again?”', 'Shmuli asked, “Can we bake again”?', 'Zeidy asked, Who made this cake?', 'Zeidy asked, “Who made this cake?”'], ['Shmuli asked, “Can we bake again?”', 'Zeidy asked, “Who made this cake?”'], 'The ? goes inside the marks, and the marks go around his words: <b>“Can we bake again?”</b> <b>“Who made this cake?”</b>'),
    GR.find('Tap every line written right.', ['Eli said, “The cake is flat.”', 'Eli said, The cake is “flat.”', 'Abba asked, “Who wants cake?”', 'Abba asked, “who wants cake?”'], ['Eli said, “The cake is flat.”', 'Abba asked, “Who wants cake?”'], 'Marks around all his words, and a capital first: <b>“The cake is flat.”</b> <b>“Who wants cake?”</b>'),
    P(FX, S('Zeidy asked, Who made this cake?'), ['“Zeidy asked, Who made this cake?”', 'Zeidy asked, “Who made this cake”?', 'Zeidy asked, “Who made this cake?”'], 2, 'Marks around his words: <b>Zeidy asked, “Who made this cake?”</b>'),
    P(FX, S('Eli said, “it is so flat!”'), ['Eli said, “it is so flat”!', 'Eli said, “It is so flat!”', 'Eli said, It is so “flat!”'], 1, 'A capital first: <b>Eli said, “It is so flat!”</b>')
  ],
  big: { label: 'Fix Shmuli\'s cake story', pic: '/pics/g1-cake-p7.webp', alt: 'Zeidy opens the bakery door with his arms wide and a big smile as Shmuli and Abba look on, with the flat cake on the table',
    lines: ['<b>Shmuli\'s cake story:</b>', 'Abba said, we will bake a cake. Hop jumped on it. Shmuli said, “Oh no”! Zeidy said, “I like flat cake.” Eli asked, may I have a piece?'],
    steps: [
      T('Abba said, we will bake a cake.', ['we', 'will', 'bake', 'a', 'cake'], 'Tap the words Abba said.', 'His words: <b>we will bake a cake</b>.', { pay: 'His words!' }),
      P(FX, S('Abba said, we will bake a cake.'), ['Abba said, “we will bake a cake.”', 'Abba said, “We will bake a cake.”', 'Abba said, We will bake a cake.'], 1, 'Marks, and a capital: <b>Abba said, “We will bake a cake.”</b>', { from: 'Abba said, we will bake a cake.', to: 'Abba said, “We will bake a cake.”' }),
      P(FX, S('Shmuli said, “Oh no”!'), ['Shmuli said, “Oh no!”', 'Shmuli said, Oh “no!”', 'Shmuli said, “oh no!”'], 0, 'The ! goes inside: <b>Shmuli said, “Oh no!”</b>', { from: 'Shmuli said, “Oh no”!', to: 'Shmuli said, “Oh no!”' }),
      P('Look at Zeidy\'s line. What should we do?', S('Zeidy said, “I like flat cake.”'), ['Take out the marks.', 'Keep it. It is right.', 'Put the period outside.'], 1, 'His own words, a capital, the period inside: <b>it is right</b>.', { to: 'Zeidy said, “I like flat cake.”' }),
      P('Fix Eli\'s line. Which one is right?', S('Eli asked, may I have a piece?'), ['Eli asked, “may I have a piece?”', 'Eli asked, “May I have a piece?”', 'Eli asked, May I “have a piece?”'], 1, 'Marks, a capital, and the ? inside: <b>Eli asked, “May I have a piece?”</b>', { from: 'Eli asked, may I have a piece?', to: 'Eli asked, “May I have a piece?”' })
    ] },
  oops: { who: 'Eli', say: 'Eli wrote this. What went wrong?', wrote: 'Eli wrote: <b>Abba said that “the oven was hot.”</b>',
    opts: ['Hot needs a capital: Hot.', 'These are not his own words, so no marks.', 'The period goes outside the marks.'], right: 1,
    why: 'Said that: we tell about it. <b>Abba said that the oven was hot.</b>', pay: 'No marks!',
    fix: P('Fix it. Which one is right?', '', ['Abba said that “The oven was hot.”', 'Abba said that the oven was hot.', 'Abba said that the oven “was hot.”'], 1, '<b>Abba said that the oven was hot.</b>') },
  mixed: [
    P('Which ending fits?', S('The cake was flat, but ___'), ['Zeidy liked it.', 'it was flat.', 'it was flat too.'], 0, 'Something different: <b>Zeidy liked it.</b>'),
    P(WR, '', ['Shmuli said, “Hop did it!”', 'Shmuli said, “hop did it!”', 'Shmuli said, “Hop did it”!'], 0, 'A capital, and the ! inside: <b>Shmuli said, “Hop did it!”</b>'),
    P('Which word fits?', S('Hop jumped ___ the table. (Hop was on top of it.)'), ['under', 'by', 'on'], 2, 'On top: <b>on</b>.'),
    P('Which word tells what kind?', S('Abba made a soft cake.'), ['made', 'soft', 'cake'], 1, 'What kind of cake? <b>Soft</b>.'),
    P('Which word tells how?', S('Shmuli stirred quickly.'), ['Shmuli', 'stirred', 'quickly'], 2, 'How did he stir? <b>Quickly</b>.')
  ],
  check: [
    T('Shmuli said, The oven is hot.', ['The', 'oven', 'is', 'hot'], 'Tap the words Shmuli said.', 'His words: <b>Shmuli said, “The oven is hot.”</b>'),
    P('Which words tell who is talking?', S('Zeidy asked, Can I have a piece?'), ['Zeidy asked', 'asked, Can I', 'Can I have a piece?'], 0, 'These words stay outside: <b>Zeidy asked, “Can I have a piece?”</b>'),
    So('Sort. Does it need marks?', ['needs marks', 'no marks'], [['Eli said, I see Hop.', 0], ['Eli said that he saw Hop.', 1], ['Abba said, It is good.', 0]], 'His own words get marks. <b>Said that</b>: no marks.'),
    P(WR, '', ['Abba said, “the cake is soft.”', 'Abba said, “The cake is soft.”', 'Abba said, The cake is “soft.”'], 1, '<b>Abba said, “The cake is soft.”</b>'),
    P(FX, S('Eli asked, “Is it good”?'), ['Eli asked, “Is it good?”', 'Eli asked, “is it good?”', 'Eli asked, Is it “good?”'], 0, 'The ? goes inside: <b>Eli asked, “Is it good?”</b>'),
    W('Who\'s right?', 'Which one is right?', ['Avi', 'Zeidy said, “Thank you”. The period goes last.'], ['Chaim', 'Zeidy said, “Thank you.” The period goes inside.'], 1, 'Inside: <b>Zeidy said, “Thank you.”</b>', { c: ['Dovid', 'Zeidy said, “thank you.” No capital.'] }),
    T('Abba said, Hop ate the cake.', ['Hop', 'ate', 'the', 'cake'], 'Tap the words Abba said.', 'His words: <b>Abba said, “Hop ate the cake.”</b>'),
    P(NM, '', ['Shmuli said that he was sorry.', 'Shmuli was very sorry.', 'Shmuli said, I am sorry.'], 2, 'His own words: <b>Shmuli said, “I am sorry.”</b>'),
    P(WR, '', ['Zeidy said that “it was good.”', 'Zeidy said that it was good.', '“Zeidy said that it was good.”'], 1, 'Not his own words: <b>no marks</b>.'),
    P(IN, S('Eli said, The cake is on the floor.'), ['The cake is on the floor.', 'Eli said', 'said, The cake is'], 0, 'His words: <b>Eli said, “The cake is on the floor.”</b>'),
    P(FX, S('Shmuli said, “we can try again.”'), ['Shmuli said, “we can try again”.', 'Shmuli said, We can “try again.”', 'Shmuli said, “We can try again.”'], 2, 'A capital first: <b>Shmuli said, “We can try again.”</b>'),
    P(WR, '', ['Abba asked, “Who wants cake?”', 'Abba asked, “Who wants cake”?', 'Abba asked, “who wants cake?”'], 0, 'The ? goes inside: <b>Abba asked, “Who wants cake?”</b>')
  ],
  done: { say: 'I can use quotation marks!', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds up a plate with a piece of the flat cake while he, Shmuli and Abba laugh, with Hop sitting in a flour sack',
    made: 'Shmuli\'s cake story, with every mark in', home: 'Write one thing your Abba said today. Put marks around his words.' }
});
