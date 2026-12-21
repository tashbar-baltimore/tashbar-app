/* v2/app/grammar/g3-47.js: Grammar Level 3, Lesson 47: because, when, if (GRAM.L03.34).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 59). Our own sentences.
   The rules taught (one point a screen): (1) because tells why; (2) when tells the time; (3) if tells maybe: it might happen.
   Break-tested: because, when and if each fit many lines (Shmuli groaned because / when the ball flew over; If / When the ball
   flies over), so every fill-in ask names what the part tells ("This part tells why."), and the right word is the only one with that
   meaning; untagged fill-ins are never asked. A "what does it tell" pick has one meaning per word. No I, you, he, it or him (pronouns
   are Lesson 51). Builds join with the word the ask names; a swap that turns the meaning around is in notRight with the reason.
   Two-right test: each pick has one right answer; every tap target is in its line once.
   Who's right?: Shmuli (we), Eli (L2), Chaim (check).
   Builds on: Level 3, Lesson 46: complex sentences. Engine: gr-unit.js. Story: Shaul Can Draw (g2-draw pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var BWI = ['because', 'when', 'if'], WHY = 'This part tells why. Which word fits?', WHN = 'This part tells the time. Which word fits?',
  MAY = 'This part tells maybe. Which word fits?', TELL = 'What does the part tell?', TO = ['why', 'when', 'maybe'],
  TW = function (w) { return 'Tap the word that tells ' + w + '.'; };
GRU({
  id: 'gr-g3-47', shufPicks: true, code: 'GRAM.L03.34', game: { game: 'switch-yard', skill: 'GRAM.L03.34' },
  alt: {},
  notRight: { 'The ball flew over the wall because Shmuli groaned.': 'Shmuli groaned because of the ball, not the other way',
    'Shaul kicks hard if the ball will go over.': 'the ball goes over if Shaul kicks hard, not the other way',
    'The game was long because Dov yawned.': 'Dov yawned because of the long game, not the other way',
    'Shaul drew a hawk because the boys clapped.': 'the boys clapped because of the hawk, not the other way' },
  skill: 'I can use because, when and if.',
  builds: 'Level 3, Lesson 46: complex sentences',
  photos: [['/pics/g2-draw-c1p2.webp', 'A ball sails over a tall brick wall. A boy holds his head'], ['/pics/g2-draw-c2p2.webp', 'A boy kneels on a stone path and finishes a big chalk hawk'], ['/pics/g2-draw-c3p3.webp', 'A boy gives a soccer ball a huge kick over a tall brick wall']],
  hook: { label: 'Shaul Can Draw', title: 'Why? When? <em>Maybe?</em>',
    pic: '/pics/g2-draw-cover.webp', alt: 'Two boys sit with a soccer ball under a tree by a tall old brick wall',
    pair: [{ text: 'Shmuli groaned <b>because</b> the ball was gone.' }, { text: 'Shmuli groaned <b>when</b> the ball flew over.' }], point: 'Because tells why. When tells the time.',
    lines: ['<b>The ball flew over the tall wall!</b>', 'Who is on the other side?', 'Today: because, when and if.'] },
  hookb: P(WHY, S('<b>Shmuli groaned ___ the ball was gone.</b>'), BWI, 0, 'It tells why: <b>because</b>.', { pay: 'Because!' }),
  warm: [
    P('Which part can stand alone?', S('When the ball flew over, Dov groaned.'), ['Dov groaned', 'When the ball flew over', 'When the ball'], 0, '<b>Dov groaned</b> can stand alone.'),
    P('What kind of sentence is it?', S('Shmuli kicked, and the ball flew.'), ['compound', 'complex', 'simple'], 0, 'And joins two parts that stand alone: <b>compound</b>.')
  ],
  teach: [
    { label: 'because', title: '<em>Because</em> tells why.', text: 'Dov yawned because the game was long.',
      steps: [['Why did Dov yawn?', [0, 1], 'hA'], ['Because the game was long. Because tells why.', [2, 3, 4, 5, 6], 'hB']],
      end: 'Ask why? The answer starts with because.' },
    { label: 'when', title: '<em>When</em> tells the time.', text: 'When the ball flew over, Shmuli groaned.',
      steps: [['When did Shmuli groan?', [6, 7], 'hA'], ['When the ball flew over. When tells the time.', [0, 1, 2, 3, 4], 'hB']],
      end: 'Ask when? The answer starts with when.' },
    { label: 'if', title: '<em>If</em> tells maybe.', text: 'If Shaul kicks hard, the ball may go over.',
      steps: [['Will Shaul kick hard? Maybe.', [0, 1, 2, 3], 'hB'], ['If tells what may happen then.', [5, 6, 7, 8, 9], 'hA']],
      end: 'If: it might happen, or it might not.' }
  ],
  we: [
    P(WHN, S('<b>Shmuli called hello ___ Shaul looked up.</b>'), BWI, 1, 'It tells the time: <b>when</b>.', { hint: 'Try each word in the blank. Which one says at what time?' }),
    T('If the ball goes over again, Shaul will throw the ball back.', ['If'], TW('maybe'), '<b>If</b> tells maybe.', { hint: 'Which word means it might happen?' }),
    W('What does the part tell? Who\'s right?', S('Dov looked sad because the ball was gone.'), ['Dovid', 'When. It tells the time.'], ['Shmuli', 'Why. Because tells why.'], 1, '<b>Because</b> tells why.', { c: ['Avi', 'Maybe. It might happen.'], hint: 'Look at the starting word.', pay: 'Shmuli is right!' }),
    So(TELL, ['Tells why', 'Tells when', 'Tells maybe'], [['Dov yawned because the game was long.', 0], ['Shaul smiled when Shmuli waved.', 1], ['If the ball flies over, Shaul will find it.', 2]], 'Because: why. When: the time. If: maybe.', { hint: 'Look at the starting word.' })
  ],
  levels: ['Level 1: what does it tell?', 'Level 2: pick the word', 'Level 3: build them'],
  L1: [
    T('Shmuli peeked because the wall had a crack.', ['because'], TW('why'), '<b>Because</b> tells why.'),
    P(TELL, S('When Shmuli peeked, Shaul was drawing.'), TO, 1, '<b>When</b> tells the time.'),
    T('The boys listened when a scrape came.', ['when'], TW('the time'), '<b>When</b> tells the time.'),
    P(TELL, S('If Shaul comes over, the boys will play.'), TO, 2, '<b>If</b> tells maybe.'),
    T('Shaul jumped because Shmuli called hello.', ['because'], TW('why'), '<b>Because</b> tells why.'),
    P(TELL, S('Shaul drew a hawk because hawks were fun to draw.'), TO, 0, '<b>Because</b> tells why.')
  ],
  L2: [
    P(MAY, S('<b>___ the ball goes over, Shaul will pass the ball back.</b>'), ['If', 'Because', 'When'], 0, 'It tells maybe: <b>If</b>.'),
    P(WHY, S('<b>Shaul drew a hawk ___ the boys asked for one.</b>'), BWI, 0, 'It tells why: <b>because</b>.'),
    W('This part tells the time. Which word fits? Who\'s right?', S('<b>Shaul jumped ___ Shmuli called hello.</b>'), ['Naftali', 'If.'], ['Eli', 'When.'], 1, 'It tells the time: <b>when</b>.', { c: ['Avi', 'Or.'], pay: 'Eli is right!' }),
    P(MAY, S('<b>Dov will kick ___ Shaul passes the ball.</b>'), BWI, 2, 'It tells maybe: <b>if</b>.'),
    P(WHN, S('<b>___ the sun went down, the boys went home.</b>'), ['When', 'Because', 'If'], 0, 'It tells the time: <b>When</b>.'),
    P(WHY, S('<b>___ the wall was so tall, Shmuli could not see.</b>'), ['Because', 'When', 'If'], 0, 'It tells why: <b>Because</b>.')
  ],
  L3: [
    B('Shmuli groaned because the ball flew over the wall.', 'Join them with because. Build it.', 'Because tells why Shmuli groaned.', [], { show: S('Shmuli groaned. The ball flew over the wall.') }),
    P(TELL, S('Shaul kicked the ball when Dov showed the way.'), TO, 1, '<b>When</b> tells the time.'),
    B('The ball will go over if Shaul kicks hard.', 'Join them with if. Build it.', 'If tells maybe.', [], { show: S('The ball will go over. Maybe Shaul kicks hard.') }),
    P(WHY, S('<b>The boys clapped ___ the hawk looked real.</b>'), BWI, 0, 'It tells why: <b>because</b>.'),
    T('Dov fell on the grass when the ball flew up.', ['when'], TW('the time'), '<b>When</b> tells the time.'),
    P(MAY, S('<b>The boys will play again ___ Shaul can come.</b>'), BWI, 2, 'It tells maybe: <b>if</b>.')
  ],
  big: { label: 'Shaul\'s turn', pic: '/pics/g2-draw-c3p3.webp', alt: 'A boy gives a soccer ball a huge kick. Two boys watch it fly over the wall',
    lines: ['<b>Tell the story with because, when and if.</b>', 'Pick or build each line.'],
    steps: [
      B('Dov yawned because the game was long.', 'Join them with because. Build it.', 'Because tells why.', [], { from: 'Dov yawned. The game was long.', to: 'Dov yawned because the game was long.' }),
      P(WHN, S('<b>___ Shmuli peeked, Shaul was drawing.</b>'), ['When', 'Because', 'If'], 0, 'It tells the time: <b>When</b>.', { to: 'When Shmuli peeked, Shaul was drawing.' }),
      P(WHY, S('<b>The boys clapped ___ Shaul drew a hawk.</b>'), BWI, 0, 'It tells why: <b>because</b>.', { to: 'The boys clapped because Shaul drew a hawk.' }),
      P(MAY, S('<b>___ Shaul kicks hard, the ball will go over.</b>'), ['If', 'Because', 'When'], 0, 'It tells maybe: <b>If</b>.', { to: 'If Shaul kicks hard, the ball will go over.' }),
      T('Everyone laughed when the ball flew over again.', ['when'], TW('the time'), '<b>When</b> tells the time.')
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote this. What went wrong?', wrote: 'Chaim wrote <b>Dov yawned if the game was long.</b>',
    opts: ['It tells why, so it needs because.', 'Game needs a capital.', 'It needs a question mark.'], right: 0,
    why: 'Why did Dov yawn? <b>Dov yawned because the game was long.</b>', pay: 'Because!',
    fix: P('Fix it. Which one tells why?', '', ['Dov yawned because the game was long.', 'Dov yawned if the game was long.', 'Dov yawned, or the game was long.'], 0, '<b>Dov yawned because the game was long.</b>') },
  mixed: [
    P('What kind of sentence is it?', S('Shaul drew because the boys asked.'), ['compound', 'complex', 'a fragment'], 1, 'Because starts a leaning part: <b>complex</b>.'),
    P('Which one is written right?', '', ['“Look at my hawk,” said Shaul.', '“Look at my hawk.” said Shaul.', '“Look at my hawk”, said Shaul.'], 0, 'Said comes after: <b>“Look at my hawk,” said Shaul.</b>'),
    P('Which word is the helping verb?', S('Shaul was drawing a hawk.'), ['was', 'drawing', 'hawk'], 0, '<b>Was</b> helps the main verb, drawing.'),
    P('Which one is spelled right?', S('was not'), ['wasn\'t', 'was\'nt', 'wasnt'], 0, 'The apostrophe goes where the o was: <b>wasn\'t</b>.')
  ],
  check: [
    P(WHY, S('<b>Shmuli groaned ___ the ball was gone.</b>'), BWI, 0, 'It tells why: <b>because</b>.'),
    T('When the boys listened at the wall, a scrape came.', ['When'], TW('the time'), '<b>When</b> tells the time.'),
    P(TELL, S('If Shaul draws a hawk, the boys will clap.'), TO, 2, '<b>If</b> tells maybe.'),
    B('The boys clapped because Shaul drew a hawk.', 'Join them with because. Build it.', 'Because tells why the boys clapped.', [], { show: S('The boys clapped. Shaul drew a hawk.') }),
    W('What does the part tell? Who\'s right?', S('Shaul smiled when the ball came back.'), ['Chaim', 'When. It tells the time.'], ['Dovid', 'Why. It tells why.'], 0, '<b>When</b> tells the time.', { c: ['Naftali', 'Maybe. It might happen.'] }),
    P(MAY, S('<b>The boys will play ball ___ the grass is dry.</b>'), BWI, 2, 'It tells maybe: <b>if</b>.'),
    T('Dov laughed because the ball hit the tree.', ['because'], TW('why'), '<b>Because</b> tells why.'),
    P(WHN, S('<b>___ the ball came back, Shmuli cheered.</b>'), ['When', 'Because', 'If'], 0, 'It tells the time: <b>When</b>.'),
    P(TELL, S('Shmuli waved because Shaul looked lonely.'), TO, 0, '<b>Because</b> tells why.'),
    P(MAY, S('<b>___ Abba says yes, Shaul can stay.</b>'), ['If', 'Because', 'When'], 0, 'It tells maybe: <b>If</b>.'),
    So(TELL, ['Tells why', 'Tells when', 'Tells maybe'], [['Shaul smiled because the boys clapped.', 0], ['Dov kicked when Shaul passed.', 1], ['If Shmuli asks, Shaul will play.', 2]], 'Because: why. When: the time. If: maybe.'),
    P(WHY, S('<b>___ Shaul asked, the boys came over.</b>'), ['Because', 'When', 'If'], 0, 'It tells why: <b>Because</b>.')
  ],
  done: { say: 'I can use because, when and if!', pic: '/pics/g2-draw-c3p4.webp', alt: 'Two boys lie laughing on a lawn. A third boy stands and grins',
    made: 'Shaul\'s turn', home: 'Say one line with because and one with if.' }
});
