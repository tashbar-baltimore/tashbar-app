/* v2/app/grammar/g3-53.js: Grammar Level 3, Lesson 53: Singular and plural pronouns (GRAM.L03.39).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 67, Singular and Plural Pronouns). Our own sentences.
   The rules taught: a singular pronoun stands for one: I, me, he, him, it. A plural pronoun stands for more than one: we, us, they, them.
   You can stand for one or for more than one.
   Break-tested: you is never asked as singular or plural in a sentence (Eli, can you ... is one; Boys, can you ... is more), only as
   a card in the 'one or more' pile; they for one person is never used; she, her left out (boys-only cast); animals never the noun.
   Two-right test: 'make it plural' builds have one pronoun slot and a decoy of the other case (us in a doer slot, we after the action),
   so the decoy is wrong English. Fill-in asks name who: 'Eli and I ... ___' takes we, never they; after 'Eli and me' a him blank is
   never offered (him could be Eli), the third choice is a doer word (we, they). 'Make them singular' is pinned ('Now it is one plate').
   Who's right?: Naftali (we), Avrumi (L2), Dovid (check).
   Builds on: Level 3, Lesson 52 (pronoun agreement) and Lesson 18 (singular and plural nouns). Story: the missing cupcake (g2-cup). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var FT = 'Which pronoun fits?', PL = 'Which pronoun is plural?', SG = 'Which pronoun is singular?', SP = 'Singular or plural? Who\'s right?';
var BINS = ['one', 'more than one', 'one or more'];
GRU({
  id: 'gr-g3-53', code: 'GRAM.L03.39', game: { game: 'switch-yard', skill: 'GRAM.L03.39' },
  skill: 'I can tell singular and plural pronouns.',
  builds: 'Level 3, Lesson 52: pronouns that match',
  photos: [['/pics/g2-cup-p1.webp', 'Abba sets a big plate with six pink and green cupcakes on a long wooden bench in a sunny kitchen'], ['/pics/g2-cup-p3.webp', 'Eli looks at a dab of pink frosting in the empty spot on the plate'], ['/pics/g2-cup-p9.webp', 'Abba walks into the kitchen holding a small plate with one pink cupcake as Eli and Shmuli turn to look']],
  hook: { label: 'The missing cupcake', title: 'One, or more?',
    pic: '/pics/g2-cup-p2.webp', alt: 'Eli runs in and stops at the kitchen bench, mouth open: the plate has five cupcakes and one empty spot',
    pair: [{ text: '<b>He</b> ate a cupcake.' }, { text: '<b>They</b> ate a cupcake.' }], point: 'He stands for one. They stands for more than one.',
    lines: ['<b>One cupcake is gone!</b>', 'Did <b>he</b> eat it, or did <b>they</b>?', 'Today: singular and plural pronouns.'] },
  hookb: P(PL, '', ['he', 'they', 'it'], 1, '<b>They</b> stands for more than one.', { pay: 'They is plural!' }),
  warm: [
    P('Which pronoun matches?', S('The plate was full. ___ had six cupcakes.'), ['He', 'It', 'They'], 1, 'A plate is a thing: <b>It</b> had six cupcakes.'),
    P('Which word is plural?', '', ['cake', 'plates', 'bench'], 1, '<b>Plates</b> is more than one.')
  ],
  teach: [
    { label: 'singular', title: 'Singular: one.', text: 'Eli looked. He saw a drip.',
      steps: [['<b>He</b> stands for one boy, Eli.', [0, 3], 'hA'], ['One: a singular pronoun.', [3], 'hD']],
      end: 'Singular pronouns: I, me, he, him, it.' },
    { label: 'plural', title: 'Plural: more than one.', text: 'Eli and Shmuli looked. They saw Hop.',
      steps: [['<b>They</b> stands for two boys.', [0, 1, 2, 5], 'hA'], ['More than one: a plural pronoun.', [5], 'hD']],
      end: 'Plural pronouns: we, us, they, them.' },
    { label: 'you', title: 'You: one or more.', text: 'Eli, you can look. Boys, you can help.',
      steps: [['To one boy: <b>you</b>.', [0, 2], 'hA'], ['To many boys: <b>you</b>.', [6, 8], 'hB']],
      end: 'You can stand for one, or for more than one.' }
  ],
  we: [
    P('Which bold pronoun is plural?', S('<b>He</b> saw <b>them</b> by <b>it</b>.'), ['He', 'them', 'it'], 1, '<b>Them</b> is more than one. He and it are one.', { hint: 'Which one means more than one?' }),
    W(SP, S('Abba gave <b>us</b> a plate.'), ['Naftali', 'Plural. Us means me and others.'], ['Dovid', 'Singular. Abba is one man.'], 0, '<b>Us</b> is me and others: plural. Abba is not the bold word.', { c: ['Chaim', 'Singular. A plate is one thing.'], hint: 'Read only the bold word.', pay: 'Naftali got it!' }),
    T('We saw him. He saw us.', ['We', 'us'], 'Tap every plural pronoun.', 'Plural: <b>We</b> and <b>us</b>. Him and He are one.', { hint: 'Find the ones that mean more than one.' }),
    B('They ate a cupcake.', 'Make he plural. Build it.', 'More than one: <b>They ate a cupcake.</b>', ['them'], { show: S('<b>He</b> ate a cupcake.'), hint: 'He for more than one: they.' })
  ],
  levels: ['Level 1: one or more?', 'Level 2: make it plural', 'Level 3: pick the pronoun that fits'],
  L1: [
    So('Sort the pronouns.', BINS, [['he', 0], ['they', 1], ['it', 0], ['us', 1], ['you', 2], ['me', 0]], 'One: <b>he, it, me</b>. More than one: <b>they, us</b>. One or more: <b>you</b>.'),
    T('I asked them. They told me.', ['I', 'me'], 'Tap every singular pronoun.', 'Singular: <b>I</b> and <b>me</b>. Them and They are more than one.'),
    P(PL, '', ['me', 'we', 'him'], 1, '<b>We</b> is more than one.'),
    T('We found it. They found him.', ['We', 'They'], 'Tap every plural pronoun.', 'Plural: <b>We</b> and <b>They</b>.'),
    P(SG, '', ['they', 'we', 'him'], 2, '<b>Him</b> is one.'),
    P(PL, '', ['it', 'I', 'them'], 2, '<b>Them</b> is more than one.')
  ],
  L2: [
    B('We found a trail.', 'Make I plural. Build it.', 'More than one: <b>We found a trail.</b>', ['us'], { show: S('<b>I</b> found a trail.') }),
    B('Abba called them.', 'Make him plural. Build it.', 'More than one: <b>Abba called them.</b>', ['they'], { show: S('Abba called <b>him</b>.') }),
    B('Shmuli helped us.', 'Make me plural. Build it.', 'More than one: <b>Shmuli helped us.</b>', ['we'], { show: S('Shmuli helped <b>me</b>.') }),
    W(SP, S('Eli told <b>them</b>.'), ['Yehuda', 'Singular. Eli is one boy.'], ['Avrumi', 'Plural. Them is more than one.'], 1, '<b>Them</b> is more than one: plural. Eli is not the bold word.', { c: ['Binyamin', 'Singular. He told it one time.'], pay: 'Avrumi got it!' }),
    B('They sat down.', 'Make he plural. Build it.', 'More than one: <b>They sat down.</b>', ['them'], { show: S('<b>He</b> sat down.') }),
    B('Abba saw it.', 'Now it is one plate. Build it.', 'One thing: <b>Abba saw it.</b>', ['they'], { show: S('Abba saw <b>them</b>.') })
  ],
  L3: [
    P(FT, S('Eli and I ran in. ___ looked at the plate.'), ['We', 'They', 'He'], 0, 'Eli and I: <b>We</b> looked at the plate.'),
    P(FT, S('Abba smiled at Eli and me. He called ___ both.'), ['us', 'them', 'him'], 0, 'Eli and me: He called <b>us</b> both.'),
    P(FT, S('The cupcakes were pink. ___ were sweet.'), ['It', 'They', 'He'], 1, 'The cupcakes are more than one: <b>They</b> were sweet.'),
    P(FT, S('Shmuli and Eli asked Abba. ___ told them.'), ['They', 'He', 'We'], 1, 'Abba is one man: <b>He</b> told them.'),
    P(FT, S('Zeidy got a cupcake. Abba gave ___ to him.'), ['it', 'them', 'us'], 0, 'One cupcake: Abba gave <b>it</b> to him.'),
    P(FT, S('Eli and I asked. Abba told ___.'), ['we', 'they', 'us'], 2, 'Eli and me: Abba told <b>us</b>.')
  ],
  big: { label: 'The cupcake note', pic: '/pics/g2-cup-p9.webp', alt: 'Abba walks into the kitchen holding a small plate with one pink cupcake as Eli and Shmuli turn to look',
    lines: ['<b>Eli wrote about the cupcakes.</b>', 'Shmuli was with him the whole time. Make each pronoun plural.'],
    steps: [
      B('We ran in.', 'Make I plural.', 'Eli and Shmuli: <b>We ran in.</b>', ['us'], { from: 'I ran in.', to: 'We ran in.', pay: 'We!' }),
      B('We saw the plate.', 'Make I plural.', 'More than one: <b>We saw the plate.</b>', ['us'], { from: 'I saw the plate.', to: 'We saw the plate.' }),
      B('Abba called us.', 'Make me plural.', 'More than one: <b>Abba called us.</b>', ['we'], { from: 'Abba called me.', to: 'Abba called us.' }),
      B('He gave us a cupcake.', 'Make me plural.', 'More than one: <b>He gave us a cupcake.</b>', ['we'], { from: 'He gave me a cupcake.', to: 'He gave us a cupcake.' }),
      B('We ate it.', 'Make I plural.', 'More than one: <b>We ate it.</b>', ['us'], { from: 'I ate it.', to: 'We ate it.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote about Zeidy\'s cupcake. What went wrong?', wrote: 'Abba made one cupcake. He gave <b>them</b> to Zeidy.',
    opts: ['One cupcake: it, a singular pronoun.', 'Zeidy needs a small letter.', 'Gave needs an s.'], right: 0,
    why: 'One cupcake is singular: <b>He gave it to Zeidy.</b>', pay: 'It!',
    fix: B('He gave it to Zeidy.', 'Fix it. Build it.', 'One cupcake: <b>He gave it to Zeidy.</b>', ['them'], { show: fixit('Abba made one cupcake. He gave them to Zeidy.') }) },
  mixed: [
    P('Which pronoun matches?', S('The bench was long. ___ was by the wall.'), ['He', 'It', 'They'], 1, 'A bench is a thing: <b>It</b> was by the wall.'),
    P('Which is the plural of cherry?', '', ['cherrys', 'cherries', 'cherryes'], 1, 'Change y to i and add es: <b>cherries</b>.'),
    P('Where does the comma go?', 'Dear Zeidy', ['Dear, Zeidy', 'Dear Zeidy,', ',Dear Zeidy'], 1, 'After the greeting: <b>Dear Zeidy,</b>'),
    P(PL, '', ['him', 'me', 'them'], 2, '<b>Them</b> is more than one.')
  ],
  check: [
    So('Sort the pronouns.', BINS, [['I', 0], ['we', 1], ['him', 0], ['them', 1], ['you', 2], ['it', 0]], 'One: <b>I, him, it</b>. More than one: <b>we, them</b>. One or more: <b>you</b>.'),
    T('They gave it to me.', ['it', 'me'], 'Tap every singular pronoun.', 'Singular: <b>it</b> and <b>me</b>. They is more than one.'),
    B('We looked under the bench.', 'Make I plural. Build it.', 'More than one: <b>We looked under the bench.</b>', ['us'], { show: S('<b>I</b> looked under the bench.') }),
    P(SG, '', ['us', 'he', 'they'], 1, '<b>He</b> is one.'),
    W(SP, S('Abba told <b>them</b> a secret.'), ['Chaim', 'Singular. Abba is one man.'], ['Dovid', 'Plural. Them is more than one.'], 1, '<b>Them</b> is more than one: plural.', { c: ['Avi', 'Singular. A secret is one thing.'] }),
    P(FT, S('Shmuli and I sat. Abba sat with ___.'), ['us', 'we', 'they'], 0, 'Shmuli and me: Abba sat with <b>us</b>.'),
    B('Zeidy thanked them.', 'Make him plural. Build it.', 'More than one: <b>Zeidy thanked them.</b>', ['they'], { show: S('Zeidy thanked <b>him</b>.') }),
    T('We met them.', ['We', 'them'], 'Tap every plural pronoun.', 'Plural: <b>We</b> and <b>them</b>.'),
    P(FT, S('The drips were pink. ___ led to the den.'), ['It', 'They', 'He'], 1, 'The drips are more than one: <b>They</b> led to the den.'),
    P(SG, '', ['we', 'me', 'they'], 1, '<b>Me</b> is one.'),
    P(FT, S('Eli and I looked. ___ found Hop.'), ['We', 'They', 'He'], 0, 'Eli and I: <b>We</b> found Hop.'),
    B('Abba saw us.', 'Make me plural. Build it.', 'More than one: <b>Abba saw us.</b>', ['we'], { show: S('Abba saw <b>me</b>.') })
  ],
  done: { say: 'I can tell singular and plural pronouns!', pic: '/pics/g2-cup-p10.webp', alt: 'Abba holds a small plate with one pink cupcake and points toward the hallway as Eli and Shmuli look up, surprised and happy',
    made: 'The cupcake note', home: 'Say a sentence with I. Then say it again with we.' }
});
