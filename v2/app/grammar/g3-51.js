/* v2/app/grammar/g3-51.js: Grammar Level 3, Lesson 51: Pronouns (GRAM.L03.37).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 64, Pronouns). Our own sentences (her rule).
   The rule taught: a pronoun takes the place of a noun. One pronoun can take the place of two nouns (Shmuli and Dov: they).
   The pronouns he learns by name: I, you, he, it, we, they, me, him, us, them.
   Break-tested (5 words that could break it): it in 'It is cold.' takes no noun's place: never used; this, that, who, his, my, our,
   their, its, your, everyone, something are pronouns too, so no "tap every pronoun" sentence has one; she and her are left out
   (boys-only cast, as in Level 2 Lesson 22 and Level 4); Hop never gets a pronoun (an animal takes it or he); you is one or more,
   so it is never asked as one or more here (Lesson 53).
   Two-right test: every ask shows the noun in bold, so the noun pins the pronoun. Every build has ONE pronoun slot, and its decoy
   is the other case (him in a doer slot, he after the action), so the decoy makes wrong English, never a second right sentence.
   Who's right? people say an answer and a reason; right: Binyamin (we), Avrumi (L2), Yehuda (check).
   Builds on: Level 3, Lesson 15 (nouns) and Level 2, Lesson 22 (pronouns). Engine: gr-unit.js. Story: Robot Rabbit (g2-robot). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var BOLD = 'Which pronoun takes the place of the bold?', TP = 'Tap every pronoun.', UP = 'Use a pronoun for the bold. Build it.';
var HIT = ['He', 'It', 'They'];
GRU({
  id: 'gr-g3-51', code: 'GRAM.L03.37', game: { game: 'switch-yard', skill: 'GRAM.L03.37' },
  alt: { 'They held the robot up.': ['They held up the robot.'], 'Then he taped them on.': ['He then taped them on.', 'He taped them on then.'] },   /* 3L4 re-review: the particle may come before the noun */
  skill: 'I can use a pronoun in place of a noun.',
  builds: 'Level 3, Lesson 15: nouns',
  photos: [['/pics/g2-robot-c2p2.webp', 'Shmuli and Dov build a robot rabbit from a tin can and paper cups while Hop watches'], ['/pics/g2-robot-c3p1.webp', 'In class Shmuli holds up the basket with the robot rabbit as Dov and Rabbi Gold watch'], ['/pics/g2-robot-c3p4.webp', 'The boys clap while Rabbi Gold smiles and holds Hop and Shmuli hugs the robot rabbit']],
  hook: { label: 'Robot Rabbit', title: 'Shmuli and Dov, or <em>they</em>?',
    pic: '/pics/g2-robot-cover.webp', alt: 'Shmuli holds a basket with a homemade tin-can robot rabbit while Dov and the class grin',
    pair: [{ text: '<b>Shmuli and Dov</b> were proud.' }, { text: '<b>They</b> were proud.' }], point: 'A pronoun takes the place of a noun. They is a pronoun.',
    lines: ['<b>Shmuli and Dov made a robot.</b>', '<b>They</b> were proud.', 'Today: pronouns.'] },
  hookb: P('Which word can take the place of Dov?', S('<b>Dov</b> taped the box.'), ['He', 'They', 'It'], 0, 'Dov is one boy: <b>he</b>.', { pay: 'He is Dov!' }),
  warm: [
    F('Tap every noun.', ['robot', 'ran', 'basket', 'loud', 'cup', 'sat'], ['robot', 'basket', 'cup'], 'A noun names a person, place or thing: <b>robot, basket, cup</b>.'),
    P('Which word names a person?', '', ['basket', 'tape', 'Dov'], 2, '<b>Dov</b> is a person. Tape and basket are things.')
  ],
  teach: [
    { label: 'one boy', title: 'Shmuli: <em>he</em>.', text: 'Shmuli has an idea. He smiles.',
      steps: [['The noun: <b>Shmuli</b>.', [0], 'hA'], ['<b>He</b> takes his place.', [5], 'hD']],
      end: 'A pronoun takes the place of a noun.' },
    { label: 'two boys', title: 'Two nouns: <em>they</em>.', text: 'Shmuli and Dov build. They work fast.',
      steps: [['The nouns: <b>Shmuli and Dov</b>.', [0, 1, 2], 'hA'], ['<b>They</b> takes the place of both.', [5], 'hD']],
      end: 'One pronoun can take the place of two nouns.' },
    { label: 'after the action', title: 'After the action: <em>him, them</em>.', text: 'Rabbi Gold sees the boys. He thanks them.',
      steps: [['<b>Rabbi Gold</b>: he.', [0, 1, 6], 'hA'], ['<b>The boys</b>: them.', [3, 4, 8], 'hB']],
      end: 'Pronouns: I, you, he, it, we, they, me, him, us, them.' }
  ],
  we: [
    P(BOLD, S('<b>The cups</b> are paper.'), HIT, 2, 'The cups are more than one: <b>they</b>.', { hint: 'One cup, or more than one?' }),
    W('Which pronoun fits? Who\'s right?', S('<b>Rabbi Gold</b> claps.'), ['Binyamin', 'He. Rabbi Gold is one man.'], ['Avi', 'They. He has a big class.'], 0, 'Rabbi Gold is one man: <b>he</b>. The class is not in the bold.', { c: ['Dovid', 'It. Rabbi Gold is a name.'], hint: 'Read only the bold words.', pay: 'Binyamin got it!' }),
    T('Dov saw it. He told them.', ['it', 'He', 'them'], TP, 'The pronouns: <b>it, He, them</b>. Dov and saw and told are not.', { hint: 'Find the words that take a noun\'s place.' }),
    B('They held the robot up.', UP, 'Shmuli and Dov: <b>They held the robot up.</b>', ['them'], { show: S('<b>Shmuli and Dov</b> held the robot up.'), hint: 'Two boys: they.' })
  ],
  levels: ['Level 1: find the pronoun', 'Level 2: pick the pronoun', 'Level 3: build with a pronoun'],
  L1: [
    T('I like it. You can try.', ['I', 'it', 'You'], TP, 'The pronouns: <b>I, it, You</b>.'),
    T('They waved at me.', ['They', 'me'], TP, 'The pronouns: <b>They</b> and <b>me</b>.'),
    So('Sort the words.', ['pronoun', 'noun', 'action word'], [['he', 0], ['robot', 1], ['built', 2], ['them', 0], ['Shmuli', 1], ['ran', 2]], '<b>He, them</b>: pronouns. <b>Robot, Shmuli</b>: nouns. <b>Built, ran</b>: action words.'),
    T('Rabbi Gold saw us. He smiled.', ['us', 'He'], TP, 'The pronouns: <b>us</b> and <b>He</b>.'),
    P('Which word is a noun?', '', ['them', 'cup', 'he'], 1, '<b>Cup</b> names a thing. Them and he are pronouns.'),
    T('You and I can fix it.', ['You', 'I', 'it'], TP, 'The pronouns: <b>You, I, it</b>.')
  ],
  L2: [
    P(BOLD, S('<b>Rabbi Gold</b> rang the bell.'), HIT, 0, 'Rabbi Gold is one man: <b>he</b>.'),
    P(BOLD, S('<b>The button</b> is red.'), HIT, 1, 'The button is one thing: <b>it</b>.'),
    P(BOLD, S('<b>Shmuli and Dov</b> sat down.'), HIT, 2, 'Two boys: <b>they</b>.'),
    W('Which pronoun fits? Who\'s right?', S('Shmuli waved at <b>the boys</b>.'), ['Avrumi', 'Them. The boys are more than one.'], ['Yehuda', 'Him. Shmuli is one boy.'], 0, 'The boys are more than one: <b>them</b>. Shmuli is not in the bold.', { c: ['Naftali', 'It. A wave is one thing.'], hint: 'Read only the bold words.', pay: 'Avrumi got it!' }),
    P(BOLD, S('Dov fixed <b>the ear</b>.'), ['them', 'him', 'it'], 2, 'The ear is one thing: <b>it</b>.'),
    P(BOLD, S('Abba helped <b>Shmuli and me</b>.'), ['us', 'them', 'him'], 0, 'Shmuli and me: <b>us</b>. Me is in it, so not them.')
  ],
  L3: [
    B('He pressed the button.', UP, 'Shmuli is one boy: <b>He pressed the button.</b>', ['him'], { show: S('<b>Shmuli</b> pressed the button.') }),
    B('It shook.', UP, 'The basket is one thing: <b>It shook.</b>', ['them'], { show: S('<b>The basket</b> shook.') }),
    B('Rabbi Gold held it.', UP, 'The basket is one thing: <b>Rabbi Gold held it.</b>', ['them'], { show: S('Rabbi Gold held <b>the basket</b>.') }),
    B('They clapped.', UP, 'The boys are more than one: <b>They clapped.</b>', ['them'], { show: S('<b>The boys</b> clapped.') }),
    B('Abba thanked him.', UP, 'Dov is one boy: <b>Abba thanked him.</b>', ['them'], { show: S('Abba thanked <b>Dov</b>.') }),
    B('We fed Hop.', UP, 'Eli and I: <b>We fed Hop.</b>', ['us'], { show: S('<b>Eli and I</b> fed Hop.') })
  ],
  big: { label: 'The Robo-Hop note', pic: '/pics/g2-robot-c3p4.webp', alt: 'The boys clap while Rabbi Gold smiles and holds Hop and Shmuli hugs the robot rabbit',
    lines: ['<b>Shmuli wrote a note about Robo-Hop.</b>', 'It says the same nouns again and again. Use pronouns.'],
    steps: [
      B('They used a can.', 'Use a pronoun for Shmuli and Dov.', 'Two boys: <b>They used a can.</b>', ['them'], { from: 'Shmuli and Dov used a can.', to: 'They used a can.', pay: 'They!' }),
      B('It was shiny.', 'Use a pronoun for the can.', 'One thing: <b>It was shiny.</b>', ['him'], { from: 'The can was shiny.', to: 'It was shiny.' }),
      B('Rabbi Gold saw it.', 'Use a pronoun for the robot.', 'One thing: <b>Rabbi Gold saw it.</b>', ['them'], { from: 'Rabbi Gold saw the robot.', to: 'Rabbi Gold saw it.' }),
      B('He laughed.', 'Use a pronoun for Rabbi Gold.', 'One man: <b>He laughed.</b>', ['him'], { from: 'Rabbi Gold laughed.', to: 'He laughed.' }),
      B('They clapped.', 'Use a pronoun for the boys.', 'More than one: <b>They clapped.</b>', ['them'], { from: 'The boys clapped.', to: 'They clapped.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim used a pronoun. What went wrong?', wrote: 'Dov cut two cups. Then he taped <b>it</b> on.',
    opts: ['Two cups are more than one: them.', 'Dov needs a small letter.', 'It needs a comma after taped.'], right: 0,
    why: 'Two cups are more than one: <b>Then he taped them on.</b>', pay: 'Them!',
    fix: B('Then he taped them on.', 'Fix it. Build it.', 'Two cups: <b>Then he taped them on.</b>', ['it'], { show: fixit('Dov cut two cups. Then he taped it on.') }) },
  mixed: [
    P('Which is the plural of party?', '', ['partys', 'parties', 'partyes'], 1, 'Change y to i and add es: <b>parties</b>.'),
    P('Where does the comma go?', 'Dear Dov', ['Dear Dov,', 'Dear, Dov', ',Dear Dov'], 0, 'After the greeting: <b>Dear Dov,</b>'),
    P(BOLD, S('<b>The boys</b> grinned.'), ['He', 'Them', 'They'], 2, 'The boys are more than one: <b>They</b> grinned.'),
    P('Which one sentence says both?', S('Dov sang. Shmuli sang.'), ['Dov sang and Shmuli.', 'Dov and Shmuli sang.', 'Dov sang Shmuli sang.'], 1, 'Same action, two doers: <b>Dov and Shmuli sang.</b>')
  ],
  check: [
    P(BOLD, S('<b>Dov</b> drew a plan.'), HIT, 0, 'Dov is one boy: <b>he</b>.'),
    T('He gave it to us.', ['He', 'it', 'us'], TP, 'The pronouns: <b>He, it, us</b>.'),
    B('They taped the box.', UP, 'Two boys: <b>They taped the box.</b>', ['them'], { show: S('<b>Shmuli and Dov</b> taped the box.') }),
    P(BOLD, S('Shmuli held <b>the cups</b>.'), ['it', 'him', 'them'], 2, 'The cups are more than one: <b>them</b>.'),
    W('Which pronoun fits? Who\'s right?', S('<b>The basket</b> shook.'), ['Avi', 'They. Two rabbits are in it.'], ['Yehuda', 'It. A basket is one thing.'], 1, 'The basket is one thing: <b>it</b>. The rabbits are not in the bold.', { c: ['Chaim', 'He. Hop is in it.'] }),
    So('Sort the words.', ['pronoun', 'noun', 'action word'], [['us', 0], ['cup', 1], ['pressed', 2], ['they', 0], ['Rabbi Gold', 1], ['fell', 2]], '<b>Us, they</b>: pronouns. <b>Cup, Rabbi Gold</b>: nouns. <b>Pressed, fell</b>: action words.'),
    P(BOLD, S('<b>The robot</b> tipped over.'), HIT, 1, 'The robot is one thing: <b>it</b>.'),
    B('Abba helped him.', UP, 'Shmuli is one boy: <b>Abba helped him.</b>', ['them'], { show: S('Abba helped <b>Shmuli</b>.') }),
    T('I see you.', ['I', 'you'], TP, 'The pronouns: <b>I</b> and <b>you</b>.'),
    P(BOLD, S('Rabbi Gold thanked <b>Dov</b>.'), ['him', 'us', 'them'], 0, 'Dov is one boy: <b>him</b>.'),
    P('Which word is a noun?', '', ['they', 'box', 'us'], 1, '<b>Box</b> names a thing. Us and they are pronouns.'),
    P(BOLD, S('<b>The boys</b> cheered.'), HIT, 2, 'The boys are more than one: <b>they</b>.')
  ],
  done: { say: 'I can use pronouns!', pic: '/pics/g2-robot-c3p3.webp', alt: 'The real Hop leaps out of the basket and the robot rabbit tips over as Shmuli and the class gasp and smile',
    made: 'The Robo-Hop note', home: 'Tell about your family. Use he, we and they.' }
});
