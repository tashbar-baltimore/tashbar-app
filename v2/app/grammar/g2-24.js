/* v2/app/grammar/g2-24.js: Grammar Level 2, Lesson 24: My, his, our, their (GRAM.L02.23).
   SOURCE: skill and order from her grammar books (Grade 2 map row 23). Our own sentences (her rule).
   The rule taught: my, his, our and their tell who owns something. My: the one talking owns it. His: one boy or man.
   Our: the ones talking own it. Their: more than one owns it. His takes the place of Shmuli's.
   Checked against breaking words: her, its, your are not in the map row and are left out (its and it's come in Level 4);
   their / there / they're are never a choice (the sound-alikes are Level 4, g4-24).
   Two-right test (MISTAKES 64): every blank says whose it is in a note, "(It belongs to Shmuli.)", so a different owner
   word is wrong; my and our appear only in what someone says, so in the story's telling only his and their fit.
   Builds on: Lesson 12, owners with 's. Engine: gr-unit.js. Story: the little red ship (g1-ship). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var HT = ['his', 'their'];
var BOLD = 'What can take the place of the bold?';
var FITS = 'Which word fits?';
var OWN = 'Build it. Pick the owner word.';
GRU({
  id: 'gr-g2-24', code: 'GRAM.L02.23',
  skill: 'I can use my, his, our and their.',
  builds: 'Lesson 12: owners with \'s',
  alt: { 'Eli and Shmuli fill their tub.': ['Shmuli and Eli fill their tub.'], 'Eli and Shmuli love their tub.': ['Shmuli and Eli love their tub.'] },
  photos: [['/pics/g1-ship-p2.webp', 'Shmuli holds up a little red toy ship'], ['/pics/g1-ship-p4.webp', 'The ship zooms across the tub while the boys cheer'], ['/pics/g1-ship-p8.webp', 'Hop sleeps on a towel while the boys tiptoe away with the ship']],
  hook: { label: 'The red ship', title: 'Shmuli\'s, or his?',
    pic: '/pics/g1-ship-p2.webp', alt: 'Shmuli proudly holds up a little red toy sailboat while Hop peeks out from a bush',
    pair: [{ text: 'It is <b>Shmuli\'s</b> ship.' }, { text: 'It is <b>his</b> ship.' }], point: 'His takes the place of Shmuli\'s. It tells who owns it.',
    lines: ['<b>It is Shmuli\'s ship.</b>', '<b>It is his ship.</b>', 'Today: my, his, our, their.'] },
  hookb: P(BOLD, S('It is <b>Shmuli\'s</b> ship.'), ['their', 'his', 'our'], 1, 'One boy owns it: <b>his</b> ship.', { pay: 'His ship!' }),
  warm: [
    P('Which one is right?', '', ['Eli and me sail.', 'Eli and I sail.', 'Me and Eli sail.'], 1, 'Take away Eli: <b>I</b> sail.'),
    P('Which word needs an apostrophe?', '<b>Elis duck is yellow.</b>', ['duck', 'Elis', 'yellow'], 1, 'The duck belongs to Eli: <b>Eli\'s</b>.')
  ],
  teach: [
    { label: 'my', title: 'I own it: <em>my</em>.', text: 'I have a duck. My duck can swim.',
      steps: [['The one talking has a duck: <b>I</b> have.', [0], 'hA'], ['So: <b>my</b> duck.', [5, 6], 'hD']],
      end: 'My: the one talking owns it.' },
    { label: 'his', title: 'He owns it: <em>his</em>.', text: 'Shmuli has a ship. It is his ship.',
      steps: [['The owner: <b>Shmuli</b>, one boy.', [0], 'hA'], ['So: <b>his</b> ship.', [7, 8], 'hD']],
      end: 'His: one boy or man owns it.' },
    { label: 'our', title: 'We own it: <em>our</em>.', text: 'We have a tub. Our tub is full!',
      steps: [['The ones talking have a tub: <b>we</b> have.', [0], 'hA'], ['So: <b>our</b> tub.', [5, 6], 'hD']],
      end: 'Our: the ones talking own it.' },
    { label: 'their', title: 'They own it: <em>their</em>.', text: 'Shmuli and Eli have a tub. It is their tub.',
      steps: [['The owners: <b>Shmuli and Eli</b>.', [0, 1, 2], 'hA'], ['So: <b>their</b> tub.', [9, 10], 'hD']],
      end: 'Their: more than one owns it.' }
  ],
  we: [
    F('Tap every owner word.', ['my', 'me', 'his', 'he', 'our', 'we'], ['my', 'his', 'our'], 'Owner words: <b>my, his, our</b>.', { hint: 'Which ones say who owns it?' }),
    P(FITS, S('Shmuli sails ___ ship. (It belongs to Shmuli.)'), ['their', 'his', 'my'], 1, 'One boy owns it: <b>his</b>.', { hint: 'Who owns the ship?' }),
    B('The boys fill their tub.', OWN, 'More than one owns it: <b>their</b>.', ['his'], { show: S('The boys fill ___ tub. (It belongs to the boys.)'), hint: 'One owner, or more?' }),
    W('Who\'s right?', 'The boys say, "We love ___ tub." (It belongs to the boys.)', ['Avi', 'We love their tub.'], ['Chaim', 'We love our tub.'], 1, 'The ones talking own it: <b>our</b>.', { c: ['Dovid', 'We love his tub.'], hint: 'Who is talking?', pay: 'Chaim got it!' })
  ],
  levels: ['Level 1: find the owner word', 'Level 2: pick the owner word', 'Level 3: build it right'],
  L1: [
    P(BOLD, S('It is <b>Eli\'s</b> duck.'), ['their', 'his', 'my'], 1, 'One boy owns it: <b>his</b> duck.'),
    F('Tap every owner word.', ['their', 'they', 'my', 'I', 'our', 'we'], ['their', 'my', 'our'], 'Owner words: <b>their, my, our</b>.'),
    P(BOLD, S('It is <b>Shmuli and Eli\'s</b> tub.'), ['his', 'our', 'their'], 2, 'More than one owns it: <b>their</b> tub.'),
    So('His or their? Sort.', HT, [['Abba\'s hat', 0], ['Shmuli and Eli\'s tub', 1], ['Eli\'s duck', 0], ['Abba and Zeidy\'s yard', 1]], 'One owner: <b>his</b>. More than one: <b>their</b>.'),
    P(FITS, S('Eli says, "I love ___ duck." (It belongs to Eli.)'), ['my', 'his', 'our'], 0, 'Eli owns it and talks: <b>my</b>.'),
    So('His or their? Sort.', HT, [['Zeidy\'s cup', 0], ['Abba and Eli\'s ship', 1], ['Shmuli\'s towel', 0], ['Eli and Zeidy\'s duck', 1]], 'One owner: <b>his</b>. More than one: <b>their</b>.')
  ],
  L2: [
    P(FITS, S('Abba carries ___ tub. (It belongs to Abba.)'), ['his', 'my', 'their'], 0, 'One man owns it: <b>his</b>.'),
    W('Who\'s right?', 'Eli and Shmuli sail ___ ship. (It belongs to both boys.)', ['Naftali', 'Eli and Shmuli sail his ship.'], ['Avi', 'Eli and Shmuli sail their ship.'], 1, 'More than one owns it: <b>their</b>.', { c: ['Dovid', 'Eli and Shmuli sail my ship.'] }),
    P(FITS, S('Shmuli and Eli fill ___ tub. (It belongs to both boys.)'), ['our', 'his', 'their'], 2, 'More than one owns it: <b>their</b>.'),
    P(FITS, S('Eli says, "Hop sat on ___ duck." (It belongs to Eli.)'), ['his', 'our', 'my'], 2, 'Eli owns it and talks: <b>my</b>.'),
    P(FITS, S('The boys say, "Hop is in ___ tub!" (It belongs to the boys.)'), ['our', 'his', 'their'], 0, 'The ones talking own it: <b>our</b>.'),
    P(FITS, S('Zeidy waves ___ hat. (It belongs to Zeidy.)'), ['their', 'my', 'his'], 2, 'One man owns it: <b>his</b>.')
  ],
  L3: [
    B('Shmuli holds his ship.', OWN, 'It belongs to Shmuli: <b>his</b>.', ['their'], { show: S('Shmuli holds ___ ship. (It belongs to Shmuli.)') }),
    B('We love our tub.', OWN, 'The ones talking own it: <b>our</b>.', ['their'], { show: S('The boys say, "We love ___ tub." (It belongs to the boys.)') }),
    B('My duck can swim.', OWN, 'Eli owns it and talks: <b>my</b>.', ['his'], { show: S('Eli says, "___ duck can swim." (It belongs to Eli.)') }),
    B('Abba lifts his tub.', OWN, 'It belongs to Abba: <b>his</b>.', ['our'], { show: S('Abba lifts ___ tub. (It belongs to Abba.)') }),
    B('Their ship is red.', OWN, 'More than one owns it: <b>their</b>.', ['his'], { show: S('___ ship is red. (It belongs to Shmuli and Eli.)') }),
    B('Eli dries his duck.', OWN, 'It belongs to Eli: <b>his</b>.', ['my'], { show: S('Eli dries ___ duck. (It belongs to Eli.)') })
  ],
  big: { label: 'Fix Dovid\'s ship note', pic: '/pics/g1-ship-p5.webp', alt: 'Shmuli puts a toy fish and Eli puts a yellow duck on the little red ship in the tub while Hop watches',
    lines: ['<b>Dovid\'s ship note:</b>', 'Shmuli has a red ship. It is their ship. Eli has a duck. It is our duck. Shmuli and Eli have a tub. It is his tub.'],
    steps: [
      T('Shmuli has a red ship. It is their ship. Eli has a duck. It is our duck. Shmuli and Eli have a tub. It is his tub.', ['their', 'our', 'his'], 'Three owner words are wrong. Tap them.', 'Fix: <b>his</b> ship (Shmuli), <b>his</b> duck (Eli), <b>their</b> tub (both boys).', { pay: 'You found all three!' }),
      B('It is his ship.', 'Fix it. Build it right.', 'Shmuli owns it: <b>his</b>.', ['their'], { from: 'It is their ship.', to: 'It is his ship.' }),
      B('It is his duck.', 'Fix it. Build it right.', 'Eli owns it: <b>his</b>.', ['our'], { from: 'It is our duck.', to: 'It is his duck.' }),
      B('It is their tub.', 'Fix it. Build it right.', 'Both boys own it: <b>their</b>.', ['his'], { from: 'It is his tub.', to: 'It is their tub.' }),
      B('Hop jumps in their tub.', 'Write the end. Pick the owner word.', 'Both boys own it: <b>their</b>.', ['his'], { show: S('Hop jumps in ___ tub. (It belongs to Shmuli and Eli.)'), from: 'Hop jumps in ___ tub.', to: 'Hop jumps in their tub.' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>Eli and Shmuli love his tub.</b> (It belongs to both boys.)',
    opts: ['Nothing is wrong.', 'Both boys own it: their tub.', 'The one talking owns it: my tub.'], right: 1,
    why: 'Two boys own the tub: <b>their</b> tub.', pay: 'Their tub!',
    fix: B('Eli and Shmuli love their tub.', 'Fix it. Build it right.', 'Both boys own it: <b>their</b>.', ['his']) },
  mixed: [
    P('Which one is right?', '', ['Hop jumped at Eli and I.', 'Hop jumped at Eli and me.', 'Hop jumped at I and Eli.'], 1, 'Take away Eli: at <b>me</b>.'),
    P('What can take the place of the bold?', S('<b>The tub</b> is full.'), ['It', 'They', 'He'], 0, 'One thing: <b>it</b>.'),
    So('His or their? Sort.', HT, [['Shmuli\'s ship', 0], ['Abba and Zeidy\'s tub', 1], ['Zeidy\'s hat', 0], ['Eli and Shmuli\'s duck', 1]], 'One owner: <b>his</b>. More than one: <b>their</b>.'),
    P('Which word means is not?', S('The ship is not wet.'), ['isn\'t', 'aren\'t', 'don\'t'], 0, 'Is not: <b>isn\'t</b>.')
  ],
  check: [
    P(BOLD, S('It is <b>Abba\'s</b> tub.'), ['our', 'his', 'their'], 1, 'One man owns it: <b>his</b> tub.'),
    F('Tap every owner word.', ['our', 'we', 'his', 'he', 'my', 'I'], ['our', 'his', 'my'], 'Owner words: <b>our, his, my</b>.'),
    B('Eli and Shmuli fill their tub.', OWN, 'More than one owns it: <b>their</b>.', ['his'], { show: S('Eli and Shmuli fill ___ tub. (It belongs to both boys.)') }),
    W('Who\'s right?', 'Eli says, "I like ___ duck." (It belongs to Eli.)', ['Avi', 'I like his duck.'], ['Dovid', 'I like my duck.'], 1, 'Eli owns it and talks: <b>my</b>.', { c: ['Chaim', 'I like our duck.'] }),
    So('His or their? Sort.', HT, [['Zeidy\'s hat', 0], ['Eli and Abba\'s tub', 1], ['Shmuli\'s ship', 0], ['Shmuli and Eli\'s duck', 1]], 'One owner: <b>his</b>. More than one: <b>their</b>.'),
    P(FITS, S('Zeidy waves ___ hat. (It belongs to Zeidy.)'), ['their', 'my', 'his'], 2, 'One man owns it: <b>his</b>.'),
    P(FITS, S('The boys say, "Hop is in ___ tub!" (It belongs to the boys.)'), ['his', 'our', 'their'], 1, 'The ones talking own it: <b>our</b>.'),
    B('Shmuli dries his ship.', OWN, 'It belongs to Shmuli: <b>his</b>.', ['our'], { show: S('Shmuli dries ___ ship. (It belongs to Shmuli.)') }),
    P(BOLD, S('It is <b>Shmuli and Eli\'s</b> ship.'), ['his', 'their', 'my'], 1, 'More than one owns it: <b>their</b> ship.'),
    F('Tap every owner word.', ['their', 'they', 'my', 'me', 'his', 'he'], ['their', 'my', 'his'], 'Owner words: <b>their, my, his</b>.'),
    B('Our ship is wet.', OWN, 'The ones talking own it: <b>our</b>.', ['their'], { show: S('The boys say, "___ ship is wet." (It belongs to the boys.)') }),
    W('Who\'s right?', 'Shmuli and Eli dry ___ ship. (It belongs to both boys.)', ['Naftali', 'Shmuli and Eli dry his ship.'], ['Avi', 'Shmuli and Eli dry their ship.'], 1, 'More than one owns it: <b>their</b>.', { c: ['Dovid', 'Shmuli and Eli dry our ship.'] })
  ],
  done: { say: 'I can use my, his, our and their!', pic: '/pics/g1-ship-p8.webp', alt: 'Hop sleeps curled up on a striped towel in the sun while Shmuli and Eli tiptoe away with the ship',
    made: 'Dovid\'s ship note you fixed', home: 'Point to things at home. Say my, his, our or their.' }
});
