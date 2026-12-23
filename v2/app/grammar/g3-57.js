/* v2/app/grammar/g3-57.js: Grammar Level 3, Lesson 57: Possessive pronouns (GRAM.L03.43).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 74, Possessive Pronouns). Our own sentences.
   The rules taught: a possessive pronoun tells who owns something: my, your, his, its, our, their.
   One owner: my, his, its. More than one: our, their. Your can be one or more. A possessive pronoun never has an apostrophe (its sail).
   Break-tested: her is left out (boys-only cast); it's is never a choice (Lesson 60); your can be one or more, so it is never asked
   as one or more; a word that ends in 's (Shmuli's) is a noun that owns, not a pronoun, and is never called one.
   Two-right test (MISTAKES 64): every owner blank names its owner in a note that gives the meaning, never the word ('(It is Eli's.)',
   '(They share it.)'); 'I wiped ___ own face' pins my with own. Every build has one pronoun slot; its decoy is the doer or after-the-
   action form (he, him, they, us, it), which is wrong English before a noun. The plural possessive noun (the boys') is never used here
   (3L2 teaches it in Lesson 27).
   Who's right?: Yehuda (we), Avrumi (L2), Avi (check).
   Builds on: Level 3, Lesson 54 (subject pronouns) and Lesson 26 (one owner: 's). Story: the little red ship (g1-ship). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WW = 'Which word fits?', WH = 'Which word tells whose?', TP = 'Tap every possessive pronoun.', UP = 'Use a pronoun. Build it.', RT = 'Which one is right? Who\'s right?';
var BINS = ['tells whose', 'tells who does it', 'noun'];
GRU({
  id: 'gr-g3-57', code: 'GRAM.L03.43', game: { game: 'switch-yard', skill: 'GRAM.L03.43' },
  alt: { 'Shmuli and Eli sailed their ship.': ['Eli and Shmuli sailed their ship.'] },
  skill: 'I can use pronouns that tell whose.',
  builds: 'Level 3, Lesson 54: subject pronouns',
  photos: [['/pics/g1-ship-p1.webp', 'On a hot day Abba carries a big metal tub of water as Shmuli and Eli fan themselves'], ['/pics/g1-ship-p5.webp', 'Shmuli puts a toy fish and Eli puts a yellow duck on the little red ship in the tub'], ['/pics/g1-ship-p7.webp', 'A giant splash soaks Shmuli, Eli and Hop as the ship turns upside down']],
  hook: { label: 'The little ship', title: 'Shmuli\'s ship, or <em>his</em> ship?',
    pic: '/pics/g1-ship-p2.webp', alt: 'Shmuli proudly holds up a little red toy sailboat while Hop peeks out from a bush',
    pair: [{ text: '<b>Shmuli\'s</b> ship is red.' }, { text: '<b>His</b> ship is red.' }], point: 'His tells whose ship. It is a possessive pronoun.',
    lines: ['<b>Shmuli has a little red ship.</b>', '<b>His</b> ship can float.', 'Today: possessive pronouns.'] },
  hookb: P(WH, S('Shmuli holds ___ ship. (It is Shmuli\'s.)'), ['his', 'him', 'he'], 0, 'It is Shmuli\'s: <b>his</b> ship.', { pay: 'His!' }),
  warm: [
    P('Which one is right?', '', ['They floats.', 'He float.', 'They float.'], 2, 'They: no -s. <b>They float.</b>'),
    P('Which pronoun fits?', S('Eli says: ___ pushed the ship. (Shmuli and I)'), ['Us', 'We', 'Our'], 1, 'Shmuli and I do it: <b>We</b> pushed the ship.')
  ],
  teach: [
    { label: 'his', title: 'Whose ship? <em>His</em>.', text: 'Shmuli has a ship. His ship is red.',
      steps: [['The owner: <b>Shmuli</b>.', [0], 'hA'], ['<b>His</b> tells whose ship.', [5, 6], 'hD']],
      end: 'A possessive pronoun tells who owns it.' },
    { label: 'their', title: 'Two owners: <em>their</em>.', text: 'Shmuli and Eli have a tub. Their tub is big.',
      steps: [['The owners: <b>Shmuli and Eli</b>.', [0, 1, 2], 'hA'], ['<b>Their</b> tub belongs to both.', [7, 8], 'hD']],
      end: 'One owner: my, his, its. More than one: our, their. Your can be one or more.' },
    { label: 'its', title: 'Its: no apostrophe.', text: 'The ship tipped. Its sail got wet.',
      steps: [['The owner: <b>the ship</b>.', [0, 1], 'hA'], ['<b>Its</b> sail: no apostrophe.', [4, 5], 'hD']],
      end: 'A possessive pronoun never has an apostrophe.' }
  ],
  we: [
    P(WW, S('Eli put ___ duck on the ship. (It is Eli\'s.)'), ['their', 'he', 'his'], 2, 'It is Eli\'s: <b>his</b> duck.', { hint: 'One owner, Eli.' }),
    W(RT, S('Whose tub is it? Shmuli and Eli share it.'), ['Chaim', 'His tub. Shmuli is the big brother.'], ['Naftali', 'Its tub. The tub is one thing.'], 2, 'Two owners: <b>their</b> tub.', { c: ['Yehuda', 'Their tub. It belongs to both boys.'], hint: 'How many owners?', pay: 'Yehuda got it!' }),
    T('Our tub is big. Its water is cold.', ['Our', 'Its'], TP, 'Whose? <b>Our</b> tub, <b>Its</b> water.', { hint: 'Find the words that tell whose.' }),
    B('His fish sat on the ship.', UP, 'Shmuli\'s: <b>His fish sat on the ship.</b>', ['he'], { show: S('<b>Shmuli\'s</b> fish sat on the ship.'), hint: 'One owner, Shmuli: his.' })
  ],
  levels: ['Level 1: find the possessive pronoun', 'Level 2: pick the owner word', 'Level 3: build it'],
  L1: [
    T('My duck fell. Your fish fell.', ['My', 'Your'], TP, 'Whose? <b>My</b> duck, <b>Your</b> fish.'),
    So('Sort the words.', BINS, [['his', 0], ['he', 1], ['ship', 2], ['their', 0], ['they', 1], ['tub', 2]], 'Tells whose: <b>his, their</b>. Tells who does it: <b>he, they</b>. Nouns: <b>ship, tub</b>.'),
    P(WH, '', ['our', 'us', 'she'], 0, '<b>Our</b> tells whose.'),
    T('Their ship sank. Our duck swam.', ['Their', 'Our'], TP, 'Whose? <b>Their</b> ship, <b>Our</b> duck.'),
    P(WH, '', ['them', 'their', 'these'], 1, '<b>Their</b> tells whose.'),
    P(WH, '', ['its', 'it', 'she'], 0, '<b>Its</b> tells whose.')
  ],
  L2: [
    P(WW, S('Hop jumped on ___ ship. (It is Shmuli\'s.)'), ['their', 'our', 'his'], 2, 'It is Shmuli\'s: <b>his</b> ship.'),
    P(WW, S('Shmuli and Eli dried ___ own hands.'), ['his', 'their', 'its'], 1, 'Two boys: <b>their</b> hands.'),
    P(WW, S('The ship lost ___ sail. (It is the ship\'s.)'), ['their', 'his', 'its'], 2, 'A thing owns it: <b>its</b> sail.'),
    W(RT, S('Eli says it. The tub is for Shmuli and Eli.'), ['Avrumi', 'Abba filled our tub. Our means me and others.'], ['Naftali', 'Abba filled my tub. Eli is one boy.'], 0, 'Eli and Shmuli own it, and Eli is talking: <b>our</b> tub.', { c: ['Dovid', 'Abba filled their tub. Two boys own it.'], pay: 'Avrumi got it!' }),
    P(WW, S('Eli says: I wiped ___ own face.'), ['my', 'his', 'our'], 0, 'I: <b>my</b> own face.'),
    P(WW, S('Shmuli and Eli looked for ___ duck. (They share it.)'), ['its', 'their', 'his'], 1, 'Two owners: <b>their</b> duck.')
  ],
  L3: [
    B('Their ship is red.', UP, 'Two owners: <b>Their ship is red.</b>', ['they'], { show: S('<b>Shmuli and Eli\'s</b> ship is red.') }),
    B('My duck can float.', 'Eli says it. Build it.', 'Eli is talking: <b>My duck can float.</b>', ['me'], { show: S('<b>Eli\'s</b> duck can float.') }),
    B('Its sail is wet.', UP, 'A thing owns it: <b>Its sail is wet.</b>', ['it'], { show: S('<b>The ship\'s</b> sail is wet.') }),
    B('Our tub is full.', 'Eli says it. Build it.', 'Eli and Shmuli own it: <b>Our tub is full.</b>', ['us'], { show: S('The tub is for Shmuli and Eli.') }),
    B('His fish is wet.', UP, 'Shmuli\'s: <b>His fish is wet.</b>', ['him'], { show: S('<b>Shmuli\'s</b> fish is wet.') }),
    B('Abba carried their tub.', UP, 'Two owners: <b>Abba carried their tub.</b>', ['them'], { show: S('Abba carried <b>Shmuli and Eli\'s</b> tub.') })
  ],
  big: { label: 'The ship note', pic: '/pics/g1-ship-p5.webp', alt: 'Shmuli puts a toy fish and Eli puts a yellow duck on the little red ship in the tub while Hop watches',
    lines: ['<b>Eli wrote about the ship.</b>', 'It names the owners again and again. Use possessive pronouns.'],
    steps: [
      T('Shmuli\'s ship was red. I put Eli\'s duck on it. The ship\'s sail got wet. Hop sat by Abba\'s tub.', ['Shmuli\'s', 'Eli\'s', 'ship\'s', 'Abba\'s'], 'Tap the 4 owner words.', 'The owners: <b>Shmuli\'s, Eli\'s, ship\'s, Abba\'s</b>.', { pay: 'All four!' }),
      B('His ship was red.', 'Use a pronoun for Shmuli\'s.', 'One owner: <b>His ship was red.</b>', ['he'], { from: 'Shmuli\'s ship was red.', to: 'His ship was red.' }),
      B('I put my duck on it.', 'Eli wrote it. Use a pronoun.', 'Eli is the writer: <b>I put my duck on it.</b>', ['me'], { from: 'I put Eli\'s duck on it.', to: 'I put my duck on it.' }),
      B('Its sail got wet.', 'Use a pronoun for the ship\'s.', 'A thing owns it: <b>Its sail got wet.</b>', ['it'], { from: 'The ship\'s sail got wet.', to: 'Its sail got wet.' }),
      B('Hop sat by his tub.', 'Use a pronoun for Abba\'s.', 'One owner: <b>Hop sat by his tub.</b>', ['him'], { from: 'Hop sat by Abba\'s tub.', to: 'Hop sat by his tub.' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote about the ship. What went wrong?', wrote: 'Shmuli and Eli sailed <b>they</b> ship.',
    opts: ['Two owners: their, not they.', 'Ship needs a capital.', 'Sailed needs an s.'], right: 0,
    why: 'Two owners: <b>Shmuli and Eli sailed their ship.</b>', pay: 'Their!',
    fix: B('Shmuli and Eli sailed their ship.', 'Fix it. Build it.', 'Two owners: <b>Shmuli and Eli sailed their ship.</b>', ['they'], { show: fixit('Shmuli and Eli sailed they ship.') }) },
  mixed: [
    P('Which one is right?', '', ['It floats.', 'They floats.', 'It float.'], 0, 'It: -s. <b>It floats.</b>'),
    P('Which pronoun fits?', S('Abba helped ___. (Shmuli)'), ['his', 'he', 'him'], 2, 'After helped: <b>him</b>.'),
    P('Which pronoun is singular?', '', ['they', 'he', 'we'], 1, '<b>He</b> is one.'),
    P(WW, S('The tub lost ___ handle. (It is the tub\'s.)'), ['his', 'their', 'its'], 2, 'A thing owns it: <b>its</b> handle.')
  ],
  check: [
    T('My fish and your duck float.', ['My', 'your'], TP, 'Whose? <b>My</b> fish, <b>your</b> duck.'),
    P(WW, S('Eli found ___ duck. (It is Eli\'s.)'), ['his', 'their', 'him'], 0, 'It is Eli\'s: <b>his</b> duck.'),
    B('Their tub is wet.', UP, 'Two owners: <b>Their tub is wet.</b>', ['they'], { show: S('<b>Shmuli and Eli\'s</b> tub is wet.') }),
    P(WH, '', ['we', 'our', 'she'], 1, '<b>Our</b> tells whose.'),
    W(RT, S('Shmuli says it. The ship is his.'), ['Avi', 'My ship is fast. Shmuli is talking.'], ['Chaim', 'His ship is fast. It is Shmuli\'s.'], 0, 'Shmuli is talking about his own ship: <b>my</b> ship.', { c: ['Binyamin', 'Our ship is fast. The boys share it.'] }),
    So('Sort the words.', BINS, [['my', 0], ['I', 1], ['duck', 2], ['our', 0], ['we', 1], ['towel', 2]], 'Tells whose: <b>my, our</b>. Tells who does it: <b>I, we</b>. Nouns: <b>duck, towel</b>.'),
    P(WW, S('The ship tipped on ___ side. (It is the ship\'s side.)'), ['its', 'his', 'their'], 0, 'A thing owns it: <b>its</b> side.'),
    B('His duck is yellow.', UP, 'Eli\'s: <b>His duck is yellow.</b>', ['he'], { show: S('<b>Eli\'s</b> duck is yellow.') }),
    P(WW, S('Shmuli and Eli ran to ___ tub. (They share it.)'), ['his', 'its', 'their'], 2, 'Two owners: <b>their</b> tub.'),
    T('Their towel is dry. My shirt is wet.', ['Their', 'My'], TP, 'Whose? <b>Their</b> towel, <b>My</b> shirt.'),
    P(WH, '', ['him', 'his', 'she'], 1, '<b>His</b> tells whose.'),
    B('Our ship floats.', 'Eli says it. Build it.', 'Eli and Shmuli own it: <b>Our ship floats.</b>', ['us'], { show: S('The ship is for Shmuli and Eli.') })
  ],
  done: { say: 'I can use possessive pronouns!', pic: '/pics/g1-ship-p8.webp', alt: 'Hop sleeps on a striped towel in the sun while Shmuli and Eli tiptoe away with the ship',
    made: 'The ship note', home: 'Name three things in your home. Use my, our and his.' }
});
