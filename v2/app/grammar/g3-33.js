/* v2/app/grammar/g3-33.js: Grammar Level 3, Lesson 33: Subject-verb agreement (GRAM.L03.25).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 39). Our own sentences.
   The rules taught (one point a screen): (1) find the subject first, then make the verb match it; (2) only one s: one boy runs, two boys
   run (more than one: the verb has no s; never 'the s goes on one word', since The bus stops); (3) two subjects joined with and are more than one: Abba and Dov look (no s).
   Builds on Level 2, Lesson 18 (is/are, was/were, joined names), now with action verbs.
   Break-tested: I and you take no -s (pronouns are Lesson 51: no I, you, he, she, they subjects); joined with or (Eli or Dov looks), group
   words (the class, the family), "there is/are", a phrase between (the box of rolls smells), everyone and nobody, and pairs that are one
   thing (bread and butter): all left out; nouns that stay the same for one or more (sheep, fish) never as a subject (MISTAKES 89);
   -es verbs (washes) are Lesson 32 and appear only as review; no past or future form is ever a choice.
   Two-right test: every pick says "(every day)" or "now" only where the plain, -s and bare -ing forms are the choices (no is + -ing:
   MISTAKES 61); each sort card is wrong in one way only (an s missing on the verb, or an s too many), and the bins name the fix; builds
   keep their decoy to the wrong form of the same verb.
   Builds on: Level 3, Lesson 32 (present-tense verbs). Engine: gr-unit.js. Story: Where Is Hop? (g1-hop pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var FIT = 'Which verb matches? (every day)', SUB = 'Which word is the subject?';
var BINS = ['Right', 'Wrong: add -s', 'Wrong: take off the -s'], BU = 'Build it. Make the verb match.';
GRU({
  id: 'gr-g3-33', shufPicks: true, code: 'GRAM.L03.25', game: { game: 'switch-yard', skill: 'GRAM.L03.25' },
  alt: { 'Shmuli and Dov look in the bag.': ['Dov and Shmuli look in the bag.'], 'Shmuli and Dov open the box.': ['Dov and Shmuli open the box.'] },
  skill: 'I can make the verb match the subject.',
  builds: 'Level 3, Lesson 32: present-tense verbs',
  photos: [['/pics/g1-hop-p2.webp', 'Shmuli laughs while Hop the bunny bounces in three joyful hops across the bakery floor'], ['/pics/g1-hop-p5.webp', 'Shmuli and his friend Dov open a box of rugelach while Abba searches his pockets'], ['/pics/g1-hop-p6.webp', 'Shmuli lifts the cover of a pan of golden rolls while Abba\'s hat jumps off his head']],
  hook: { label: 'Where is Hop?', title: 'Where is the s?',
    pic: '/pics/g1-hop-cover.webp', alt: 'Shmuli, a boy with glasses and a green kippah, laughs as he holds up Hop the bunny in the bakery',
    pair: [{ text: 'The boy <b>looks</b>.' }, { text: 'The boys <b>look</b>.' }], point: 'One boy: the s goes on looks. Two boys: the s is on boys, not on look.',
    lines: ['<b>The boys look for Hop.</b>', 'Why is there no s on look?', 'Today: make the verb match.'] },
  hookb: P(FIT, sh('The boys ___ for Hop.'), ['looks', 'look', 'looking'], 1, 'More than one boy: <b>The boys look</b>.', { pay: 'Look!' }),
  warm: [
    P('Which word fits? (every day)', sh('Abba ___ the bread.'), ['bakes', 'bake', 'baking'], 0, 'One man: <b>Abba bakes</b>.'),
    P('Which word fits? (every day)', sh('Abba ___ the pans.'), ['washs', 'wash', 'washes'], 2, 'Wash ends in sh: <b>Abba washes</b>.')
  ],
  teach: [
    { label: 'subject first', title: 'Find the <em>subject</em> first.', text: 'The rolls smell good.',
      steps: [['Who or what? The rolls. That is the subject.', [0, 1], 'hA'], ['Rolls is more than one. So: smell, no s.', [2], 'hB']],
      end: 'Find the subject. Then make the verb match it.' },
    { label: 'more than one', title: 'More than one? <em>No s</em> on the verb.', vs: 'The boy <b>looks</b>.', text: 'The boys look.',
      steps: [['Boys: more than one.', [1], 'hA'], ['So look has no s.', [2], 'hB']],
      end: 'One boy looks. Two boys look. More than one: the verb has no s.' },
    { label: 'joined with and', title: 'Joined with <em>and</em>? More than one.', vs: 'Abba <b>looks</b>.', text: 'Abba and Dov look.',
      steps: [['Abba and Dov: two people.', [0, 1, 2], 'hA'], ['More than one, so: look, no s.', [3], 'hB']],
      end: 'Two subjects joined with and are more than one. The verb gets no s.' }
  ],
  we: [
    P(SUB, sh('The rolls cool on the rack.'), ['rolls', 'cool', 'rack'], 0, 'What cools? <b>The rolls</b>. More than one, so: cool.', { hint: 'Who or what does it?' }),
    W('Which verb matches? Who\'s right?', sh('Shmuli and Dov ___ the box. (every day)'), ['Dovid', 'Opens. Dov is one boy.'], ['Avi', 'Open. Shmuli and Dov are two.'], 1, 'Joined with and: two boys. <b>Shmuli and Dov open the box.</b>', { c: ['Chaim', 'Opening. They do it now.'], hint: 'How many boys open it?', pay: 'Avi is right!' }),
    So('Is the verb right?', BINS, [['Hop hides.', 0], ['The boys runs.', 2], ['Abba bake bread.', 1], ['The rolls smell good.', 0], ['Shmuli and Dov looks.', 2], ['Hop hop away.', 1]], 'Right: Hop hides, the rolls smell. Add -s: Abba bakes, Hop hops. Take off the -s: the boys run, Shmuli and Dov look.', { hint: 'Find the subject. One, or more than one?' }),
    P(FIT, sh('The bunnies ___ fast.'), ['hops', 'hop', 'hopping'], 1, 'Bunnies is more than one: <b>The bunnies hop</b>.', { hint: 'One bunny, or more than one?' })
  ],
  levels: ['Level 1: find the subject', 'Level 2: right or wrong?', 'Level 3: build and fix'],
  L1: [
    P(SUB, sh('The bakers mix the dough.'), ['mix', 'bakers', 'dough'], 1, 'Who mixes? <b>The bakers</b>. More than one: mix.'),
    P(FIT, sh('The baker ___ the dough.'), ['mix', 'mixes', 'mixing'], 1, 'One baker, and mix ends in x: <b>mixes</b>.'),
    P(FIT, sh('Abba and Shmuli ___ for Hop.'), ['look', 'looks', 'looking'], 0, 'Two people joined with and: <b>look</b>.'),
    P(SUB, sh('Hop sniffs the flour.'), ['sniffs', 'flour', 'Hop'], 2, 'Who sniffs? <b>Hop</b>. One bunny: sniffs.'),
    P(FIT, sh('The boys ___ the rugelach.'), ['shares', 'share', 'sharing'], 1, 'More than one boy: <b>share</b>.'),
    P(FIT, sh('Dov ___ a roll.'), ['eats', 'eat', 'eating'], 0, 'One boy: <b>Dov eats</b>.')
  ],
  L2: [
    So('Is the verb right?', BINS, [['Dov laughs.', 0], ['Abba and Dov laughs.', 2], ['The baker sing.', 1], ['The bakers sing.', 0]], 'Right: Dov laughs, the bakers sing. Add -s: the baker sings. Take off the -s: Abba and Dov laugh.'),
    P('Which one is right?', '', ['The boys looks under the table.', 'The boys look under the table.', 'The boy look under the table.'], 1, 'More than one boy: <b>The boys look</b>.'),
    W('Is it right? Who\'s right?', sh('The rolls smells good.'), ['Naftali', 'Wrong. Rolls is more than one, so smell.'], ['Dovid', 'Right. The s on smells is for every day.'], 0, 'Rolls is more than one: <b>The rolls smell good.</b>', { c: ['Chaim', 'Wrong. It should say The roll smell good.'] }),
    P(FIT, sh('Abba and Dov ___ in the shop.'), ['works', 'working', 'work'], 2, 'Two people joined with and: <b>work</b>.'),
    P('Which one is right?', '', ['Hop jump on the hat.', 'Hop jumping on the hat.', 'Hop jumps on the hat.'], 2, 'One bunny: <b>Hop jumps</b>.'),
    P(FIT, sh('The pans ___ in the oven.'), ['sit', 'sits', 'sitting'], 0, 'Pans is more than one: <b>sit</b>.')
  ],
  L3: [
    B('The boys look up.', BU, 'More than one boy: <b>look</b>.', ['looks'], { show: sh('The boys ___ up. (look)') }),
    P('Fix it. Which one is right?', fixit('Abba and Dov laughs.'), ['Abba and Dov laugh.', 'Abba and Dov laughing.', 'Abba and Dov laughes.'], 0, 'Two people joined with and: <b>laugh</b>.'),
    B('Hop sleeps in the hat.', BU, 'One bunny: <b>sleeps</b>.', ['sleep'], { show: sh('Hop ___ in the hat. (sleep)') }),
    W('Which verb matches? Who\'s right?', sh('The baker and his son ___ bread. (every day)'), ['Chaim', 'Bake. The baker and his son are two.'], ['Avi', 'Bakes. Son is one boy.'], 0, 'Joined with and: two people. <b>The baker and his son bake bread.</b>', { c: ['Dovid', 'Bakes. The baker is one man.'] }),
    B('The bakers fill the pans.', BU, 'More than one baker: <b>fill</b>.', ['fills'], { show: sh('The bakers ___ the pans. (fill)') }),
    P('Fix it. Which one is right?', fixit('Shmuli peek in the bag.'), ['Shmuli peeking in the bag.', 'Shmuli peeks in the bag.', 'Shmuli peekes in the bag.'], 1, 'One boy: <b>peeks</b>.')
  ],
  big: { label: 'Fix Shmuli\'s Hop note', pic: '/pics/g1-hop-p8.webp', alt: 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh',
    lines: ['<b>Shmuli wrote what happens when Hop hides.</b>', 'Some verbs do not match. Fix them.'],
    steps: [
      T('Hop hides. The boys looks. Abba search his coat. Dov laughs.', ['looks', 'search'], 'Tap the 2 verbs that do not match.', '<b>The boys look</b> (no s) and <b>Abba searches</b> (one man, -es).', { pay: 'Found them!' }),
      B('The boys look under the table.', 'Fix the verb. More than one boy.', 'More than one: <b>look</b>.', ['looks'], { from: 'The boys looks under the table.', to: 'The boys look under the table.' }),
      B('Abba searches his coat.', 'Fix the verb. Abba is one man.', 'One man, and search ends in ch: <b>searches</b>.', ['search'], { from: 'Abba search his coat.', to: 'Abba searches his coat.' }),
      B('Shmuli and Dov open the box.', 'Fix the verb. Two boys, joined with and.', 'Joined with and: <b>open</b>.', ['opens'], { from: 'Shmuli and Dov opens the box.', to: 'Shmuli and Dov open the box.' }),
      B('The hat jumps off his head.', 'Fix the verb. The hat is one thing.', 'One hat: <b>jumps</b>.', ['jump'], { from: 'The hat jump off his head.', to: 'The hat jumps off his head.' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this line. What went wrong?', wrote: 'Shmuli and Dov <b>looks</b> in the bag.',
    opts: ['Two boys: look, with no s.', 'It needs -es: lookes.', 'Bag needs an s.'], right: 0,
    why: 'Shmuli and Dov are joined with and: two boys. <b>Shmuli and Dov look in the bag.</b>', pay: 'Right!',
    fix: B('Shmuli and Dov look in the bag.', 'Fix it. Two boys, joined with and.', 'Joined with and: <b>look</b>.', ['looks'], { show: fixit('Shmuli and Dov looks in the bag.') }) },
  mixed: [
    P('Which word fits? (every day)', sh('Eli ___ the gate.'), ['fixs', 'fixes', 'fix'], 1, 'Fix ends in x: <b>Eli fixes</b>.'),
    P('Which time is written right?', '<p class="spsent">It is <b>nine fifteen</b>.</p>', ['9:15', '915', '9;15'], 0, 'The hour, a colon, the minutes: <b>9:15</b>.'),
    P('Which word is the action verb?', sh('Abba is happy. He hugs Hop.'), ['is', 'happy', 'hugs'], 2, '<b>Hugs</b> tells what Abba does. Is is not an action.'),
    P('Where does the apostrophe go? (one baker)', sh('the bakers hat'), ['baker\'s', 'bakers\'', 'no apostrophe'], 0, 'One baker: <b>baker\'s</b>.')
  ],
  check: [
    P(SUB, sh('The pans cool on the shelf.'), ['cool', 'pans', 'shelf'], 1, 'What cools? <b>The pans</b>. More than one: cool.'),
    P(FIT, sh('The boys ___ for Hop.'), ['call', 'calls', 'calling'], 0, 'More than one boy: <b>call</b>.'),
    P(FIT, sh('Abba and Dov ___ the dough.'), ['rolls', 'roll', 'rolling'], 1, 'Two people joined with and: <b>roll</b>.'),
    So('Is the verb right?', BINS, [['The bunnies hops.', 2], ['Hop nap in the hat.', 1], ['Abba smiles.', 0]], 'Right: Abba smiles. Add -s: Hop naps. Take off the -s: the bunnies hop.'),
    W('Which verb matches? Who\'s right?', sh('The bakers ___ early. (every day)'), ['Naftali', 'Wakes. Every day needs an s.'], ['Chaim', 'Waking. They do it now.'], 2, 'Bakers is more than one: <b>The bakers wake early.</b>', { c: ['Dovid', 'Wake. Bakers is more than one.'] }),
    P(FIT, sh('The baker ___ a song.'), ['hum', 'hums', 'humming'], 1, 'One baker: <b>hums</b>.'),
    P('Which one is right?', '', ['Shmuli and Dov runs home.', 'Shmuli and Dov run home.', 'Shmuli and Dov running home.'], 1, 'Joined with and: <b>run</b>, no s.'),
    B('Hop hides in the flour.', BU, 'One bunny: <b>hides</b>.', ['hide'], { show: sh('Hop ___ in the flour. (hide)') }),
    P('Who is the subject?', sh('Hop and Dov hide.'), ['Hop and Dov', 'hide', 'Dov hide'], 0, 'Who hides? <b>Hop and Dov</b>: two, so hide.'),
    P('Fix it. Which one is right?', fixit('The rolls smells sweet.'), ['The rolls smell sweet.', 'The roll smell sweet.', 'The rolls smelling sweet.'], 0, 'Rolls is more than one: <b>smell</b>.'),
    P(FIT, sh('Dov ___ a hat.'), ['wear', 'wearing', 'wears'], 2, 'One boy: <b>wears</b>.'),
    P(FIT, sh('Two bunnies ___ in the bag.'), ['sleeps', 'sleep', 'sleeping'], 1, 'Bunnies is more than one: <b>sleep</b>.')
  ],
  done: { say: 'I can make the verb match!', pic: '/pics/g1-hop-p8.webp', alt: 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh',
    made: 'Shmuli\'s Hop note', home: 'Say two sentences: one boy runs, two boys run.' }
});
