/* v2/app/grammar/g3-21.js: Grammar Level 3, Lesson 21: Irregular plurals and collective nouns.
   SOURCE: skill and order from her Grade 3 grammar book (lessons 25-26; the second, a review, goes to the game). Our own sentences.
   The rules taught: some nouns do not add s for more than one. Many change inside (man, men; foot, feet; tooth, teeth; goose, geese;
   mouse, mice; child, children). A few stay the same (sheep, deer). A collective noun names a whole group as one thing (a flock of geese,
   a herd of cows, a swarm of bees, a bunch of grapes, a team, a class).
   Break-tested (two-right test): fish (fishes is also said), person (persons is also said) and deer as a pick (deers is in some
   dictionaries) are left out of every pick; deer is only shown in teach 2. No "mouses" as a pick choice (a computer has mouses); it appears only in Shmuli's note about animals. Group words never
   share an animal in one pick (a flock or a herd of sheep; a hive or a swarm of bees), so each blank has one group word that fits.
   Left out: whether a group word takes is or are (Level 4), women (our pictures show boys and men).
   Builds on: Level 3, Lesson 19 (plurals with y to ies). Engine: gr-unit.js. Story: the gold star badge by the creek (g2-badge pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find, Sp = GR.spell;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var PL = function (w) { return 'Which is the plural of ' + w + '?'; }, GW = 'Which group word fits?', BP = 'Build it. Use the plural.', TP = 'Tap every plural noun.';
GRU({
  id: 'gr-g3-21', code: 'GRAM.L03.16', game: { game: 'switch-yard', skill: 'GRAM.L03.16' },
  alt: {},
  skill: 'I can use plurals that change and group words.',
  builds: 'Level 3, Lesson 19: plurals with y to ies',
  photos: [['/pics/g2-badge-c1p3.webp', 'Shmuli, Dov and Shaul walk over an old stone bridge by a creek'], ['/pics/g2-badge-c2p2.webp', 'Three boys lean over the bridge and see the badge on a rock ledge above the water'], ['/pics/g2-badge-c3p4.webp', 'Shmuli holds up his gold star badge as the boys laugh at a little frog on Dov\'s head']],
  hook: { label: 'Geese over the creek', title: 'One goose, two <em>geese</em>.',
    pic: '/pics/geese-flying-v.webp', alt: 'Canada geese flying across the sky in a V shape',
    pair: [{ text: 'One <b>goose</b> swam.' }, { text: 'Ten <b>geese</b> flew.' }], point: 'Some plurals do not add s. The word changes inside.',
    lines: ['<b>One goose swam. Ten geese flew.</b>', 'Not gooses! The word changed.', 'Today: plurals that change, and group words.'] },
  hookb: P(PL('goose'), '', ['gooses', 'geese', 'geeses'], 1, 'Goose changes inside: <b>geese</b>. No s.', { pay: 'Geese!' }),
  warm: [
    P(PL('city'), '', ['citys', 'cityes', 'cities'], 2, 'T before y: change y to i, add es. <b>Cities</b>.'),
    P(PL('key'), '', ['keys', 'kies', 'keyes'], 0, 'E before y is a vowel. Just add s: <b>keys</b>.')
  ],
  teach: [
    { label: 'it changes', title: 'Some plurals <em>change</em> inside.', text: 'The men washed their feet in the creek.',
      steps: [['One man, two men. The a turns to e.', [1], 'hA'], ['One foot, two feet. No s at all.', [4], 'hB']],
      end: 'Man, men. Foot, feet. Tooth, teeth. Child, children.' },
    { label: 'the same', title: 'Some stay the <em>same</em>.', text: 'Three sheep and two deer drank.',
      steps: [['One sheep, three sheep.', [1], 'hA'], ['One deer, two deer.', [4], 'hB'], ['The word does not change at all.', []]],
      end: 'Sheep and deer stay the same.' },
    { label: 'group words', title: 'A word for a <em>group</em>.', text: 'A flock of geese flew over the bridge.',
      steps: [['Flock names the whole group as one.', [1], 'hA'], ['A flock of geese is one group of many birds.', [1, 2, 3], 'hD']],
      end: 'A group word names many things as one group: a flock, a herd, a team.' }
  ],
  we: [
    P(PL('tooth'), '', ['tooths', 'teeth', 'teeths'], 1, 'Tooth changes inside: <b>teeth</b>.', { hint: 'Think of foot and feet.' }),
    W('What is the plural of child? Who\'s right?', sh('Five ___ walked over the bridge.'), ['Dovid', 'Childs. Just add s.'], ['Avi', 'Children. The word changes.'], 1, 'Child changes: <b>children</b>.', { c: ['Chaim', 'Childrens. Add s to children.'], hint: 'Does child just add s?', pay: 'Avi is right!' }),
    P(GW, sh('A ___ of cows stood by the creek.'), ['swarm', 'herd', 'bunch'], 1, 'A group of cows is a <b>herd</b>.', { hint: 'Which word goes with cows?' }),
    B('Two mice ran under the bridge.', BP, 'Mouse changes: <b>mice</b>.', ['mouse', 'mices'], { show: sh('Two ___ ran under the bridge. (mouse)'), hint: 'Mouse changes inside.' })
  ],
  levels: ['Level 1: pick the plural', 'Level 2: group words', 'Level 3: build it'],
  L1: [
    P(PL('man'), '', ['mans', 'mens', 'men'], 2, 'Man changes: <b>men</b>.'),
    P(PL('foot'), '', ['feet', 'foots', 'feets'], 0, 'Foot changes: <b>feet</b>.'),
    P(PL('mouse'), '', ['mouse', 'mice', 'mices'], 1, 'Mouse changes: <b>mice</b>.'),
    P(PL('sheep'), '', ['sheeps', 'sheepes', 'sheep'], 2, 'Sheep stays the same: <b>sheep</b>.'),
    P(PL('child'), '', ['children', 'childs', 'childrens'], 0, 'Child changes: <b>children</b>.'),
    W('What is the plural of goose? Who\'s right?', sh('Six ___ swam in the creek.'), ['Naftali', 'Gooses. Just add s.'], ['Chaim', 'Goose. It stays the same.'], 2, 'Goose changes inside: <b>geese</b>.', { c: ['Avi', 'Geese. The word changes.'] })
  ],
  L2: [
    P(GW, sh('A ___ of bees buzzed by the flowers.'), ['swarm', 'herd', 'class'], 0, 'A group of bees is a <b>swarm</b>.'),
    P(GW, sh('Abba bought a ___ of grapes.'), ['flock', 'bunch', 'herd'], 1, 'Grapes that grow together are a <b>bunch</b>.'),
    F('Tap every group word.', ['team', 'bridge', 'flock', 'creek', 'class', 'badge'], ['team', 'flock', 'class'], 'Team, flock and class each name a group. Bridge, creek and badge name one thing.'),
    P(GW, sh('A ___ of geese flew south.'), ['bunch', 'swarm', 'flock'], 2, 'A group of birds is a <b>flock</b>.'),
    P(GW, sh('Our ___ won the ball game.'), ['team', 'herd', 'swarm'], 0, 'Players who play together are a <b>team</b>.'),
    So('Change it, or keep it the same?', ['It changes', 'It stays the same'], [['man', 0], ['sheep', 1], ['tooth', 0], ['deer', 1]], 'Man, men. Tooth, teeth. Sheep and deer stay the same.')
  ],
  L3: [
    B('The children waved to Abba.', BP, 'Child changes: <b>children</b>.', ['childs', 'child'], { show: sh('The ___ waved to Abba. (child)') }),
    Sp('teeth', 'Spell the word for more than one.', 'Brush your ___ at night.', 'Tooth changes: <b>teeth</b>.'),
    B('Three men fixed the bridge.', BP, 'Man changes: <b>men</b>.', ['mans', 'man'], { show: sh('Three ___ fixed the bridge. (man)') }),
    T('The geese and three sheep ate by the bridge.', ['geese', 'sheep'], TP, 'More than one: <b>geese, sheep</b>.'),
    B('A flock of geese swam by.', 'Build it. Use the group word.', 'A group of birds: <b>a flock of geese</b>.', ['herd', 'gooses'], { show: sh('A ___ of ___ swam by. (flock, goose)') }),
    Sp('feet', 'Spell the word for more than one.', 'Dov got his ___ wet.', 'Foot changes: <b>feet</b>.')
  ],
  big: { label: 'Shmuli\'s creek notes', pic: '/pics/g2-badge-c1p3.webp', alt: 'Shmuli, Dov and Shaul, with backpacks, walk over an old stone bridge by a creek',
    lines: ['<b>Shmuli wrote what the boys saw at the creek.</b>', 'Some plurals are wrong. Fix them.'],
    steps: [
      T('We saw two gooses, three mouses and a herd of cows. Our foots got wet.', ['gooses', 'mouses', 'foots'], 'Tap the 3 plurals that are wrong.', '<b>Geese, mice, feet</b>. A herd of cows is right.', { pay: 'All three!' }),
      B('We saw two geese.', 'Fix it. Goose changes.', 'Goose changes: <b>We saw two geese.</b>', ['gooses'], { from: 'We saw two gooses.', to: 'We saw two geese.' }),
      B('We saw three mice.', 'Fix it. Mouse changes.', 'Mouse changes: <b>We saw three mice.</b>', ['mouses'], { from: 'We saw three mouses.', to: 'We saw three mice.' }),
      B('Our feet got wet.', 'Fix it. Foot changes.', 'Foot changes: <b>Our feet got wet.</b>', ['foots'], { from: 'Our foots got wet.', to: 'Our feet got wet.' }),
      B('We saw a herd of cows.', 'Build the line that was right.', 'A group of cows: <b>We saw a herd of cows.</b>', ['flock'], { to: 'We saw a herd of cows.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote about the bridge. What went wrong?', wrote: 'Two <b>mans</b> fixed the old bridge.',
    opts: ['Man changes inside: two men.', 'It needs es at the end.', 'Man needs a capital letter.'], right: 0,
    why: 'Man does not add s. It changes: <b>Two men fixed the old bridge.</b>', pay: 'Men!',
    fix: B('Two men fixed the old bridge.', 'Fix it. Build it.', 'Man changes: <b>men</b>.', ['mans'], { show: fixit('Two mans fixed the old bridge.') }) },
  mixed: [
    P('Which end mark fits?', '<p class="spsent">Dov asks:<br><b>Can we cross the bridge___</b></p>', ['.', '?', '!'], 1, 'It asks. A question mark.'),
    P('Which noun is abstract?', sh('Shmuli felt hope on the bridge.'), ['bridge', 'hope', 'Shmuli'], 1, 'You cannot touch <b>hope</b>. It is a feeling.'),
    P(PL('baby'), '', ['babys', 'babies', 'babyes'], 1, 'B before y: change y to i, add es. <b>Babies</b>.'),
    P('Which line is written right?', '', ['We crossed the bridge on Sunday.', 'we crossed the bridge on Sunday.', 'We crossed the bridge on sunday.'], 0, 'A capital at the start and for the day: <b>We crossed the bridge on Sunday.</b>')
  ],
  check: [
    P(PL('tooth'), '', ['teeth', 'tooths', 'teeths'], 0, 'Tooth changes: <b>teeth</b>.'),
    P(GW, sh('A ___ of cows ate the grass.'), ['flock', 'swarm', 'herd'], 2, 'A group of cows is a <b>herd</b>.'),
    B('The children crossed the creek.', BP, 'Child changes: <b>children</b>.', ['childs', 'child'], { show: sh('The ___ crossed the creek. (child)') }),
    P(PL('sheep'), '', ['sheep', 'sheeps', 'sheepes'], 0, 'Sheep stays the same: <b>sheep</b>.'),
    W('What is the plural of mouse? Who\'s right?', sh('Two ___ hid in the barn.'), ['Dovid', 'Mice. The word changes.'], ['Avi', 'Mices. Add s to mice.'], 0, 'Mouse changes: <b>mice</b>.', { c: ['Chaim', 'Mouse. It stays the same.'] }),
    F('Tap every group word.', ['herd', 'rock', 'team', 'frog', 'swarm'], ['herd', 'team', 'swarm'], 'Herd, team and swarm each name a group.'),
    P(PL('foot'), '', ['foots', 'feets', 'feet'], 2, 'Foot changes: <b>feet</b>.'),
    P(GW, sh('Twenty boys sat in our ___.'), ['herd', 'class', 'flock'], 1, 'Boys who learn together are a <b>class</b>.'),
    Sp('geese', 'Spell the word for more than one.', 'The ___ flew over the bridge.', 'Goose changes: <b>geese</b>.'),
    So('Change it, or keep it the same?', ['It changes', 'It stays the same'], [['child', 0], ['deer', 1], ['goose', 0], ['sheep', 1]], 'Child, children. Goose, geese. Deer and sheep stay the same.'),
    P(PL('man'), '', ['men', 'mans', 'mens'], 0, 'Man changes: <b>men</b>.'),
    P(GW, sh('A ___ of bees flew out of the tree.'), ['bunch', 'swarm', 'team'], 1, 'A group of bees is a <b>swarm</b>.')
  ],
  done: { say: 'I can use plurals that change!', pic: '/pics/g2-badge-c3p4.webp', alt: 'Shmuli holds up his gold star badge as Shaul laughs at a little frog sitting on Dov\'s head',
    made: 'Shmuli\'s creek notes', home: 'Find two group words at home. A bunch of what? A team of who?' }
});
