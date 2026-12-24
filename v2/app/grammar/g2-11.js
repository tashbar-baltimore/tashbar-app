/* v2/app/grammar/g2-11.js: Grammar Grade 2, Lesson 11: Collective nouns.
   SOURCE: skill and order from her grammar books (Grade 2 map row 11). Our own sentences (her rule).
   The rule taught: a collective noun is one word that names a whole group (a flock of sheep, a herd of cows, a class, a team, a family).
   Each group has its own word. Builds on: Lesson 7, nouns. Engine: gr-unit.js. Story: a day at Zeidy's farm. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var OG = ['One thing', 'A group'];   /* rule 12: no 2-choice 'Does it name a group?': he taps every word that names a group (or just one) from 6 */
GRU({
  id: 'gr-g2-11', code: 'GRAM.L02.11',
  skill: 'I can name a group with one word.',
  builds: 'Lesson 7: nouns',
  alt: { 'Come meet our flock of hens.': ['Come meet our flock of ducks.'] },
  photos: [['/pics/g1-barn-p8.webp', 'Shmuli, Eli and Zeidy laugh in the barn beside the mother goat and her little ones'], ['/pics/g1-barn-p2.webp', 'Abba, Shmuli and Eli run down a dirt path toward the farm'], ['/pics/g1-barn-p6.webp', 'Shmuli and Eli kneel in the hay beside a mother goat and her new baby']],
  hook: { label: 'One word, many', title: 'One word for a group.',
    pic: '/pics/g1-barn-p8.webp', alt: 'Shmuli, Eli and Zeidy laugh in the barn beside the mother goat and her little ones',
    pair: [{ text: 'Many sheep together: a <b>flock</b>.' }, { text: 'Many boys learning together: a <b>class</b>.' }], point: 'One word can name a whole group.',
    lines: ['Many sheep together: a <b>flock</b>.', 'Many boys learning together: a <b>class</b>.', 'Today: words that name a <b>group</b>.'] },
  hookb: P('Which word names a group?', '', ['goat', 'herd', 'grass'], 1, 'A <b>herd</b> is many animals together.', { pay: 'One word, many animals!' }),
  warm: [
    T('The goats ate hay in the barn.', ['goats', 'hay', 'barn'], 'Tap the three nouns.', 'Nouns: <b>goats, hay, barn</b>.'),
    So('Sort: noun or not a noun?', ['Noun', 'Not a noun'], [['barn', 0], ['munched', 1], ['fence', 0], ['quickly', 1]], 'Nouns: <b>barn, fence</b>.')
  ],
  teach: [
    { label: 'a group', title: 'A <em>collective noun</em> names a group.', text: 'A flock of sheep ran past.',
      steps: [['<b>Sheep</b>: many animals.', [3], 'hB'], ['<b>Flock</b>: one word for the whole group.', [1], 'hA'], ['<b>Flock</b> is a collective noun.', []]],
      end: 'A collective noun names a whole group.' },
    { label: 'groups of people', title: 'Groups of people have names too.', text: 'Our class sang with the whole family.',
      steps: [['A <b>class</b>: boys who learn together.', [1], 'hA'], ['A <b>family</b>: people who live together.', [6], 'hA'], ['A <b>team</b>: boys who play together.', []]],
      end: 'Class, family, team: groups of people.' },
    { label: 'match it', title: 'Each group has its <em>own</em> word.', text: 'Zeidy has a herd of cows.',
      steps: [['Many <b>cows</b> together...', [5], 'hB'], ['...make a <b>herd</b>.', [3], 'hA'], ['Birds: a <b>flock</b>. Bees: a <b>swarm</b>. Fish: a <b>school</b>.', []], ['Grapes: a <b>bunch</b>. Many people: a <b>crowd</b>.', []]],
      end: 'Match the group word to what is in the group.' }
  ],
  we: [
    So('Sort: one thing or a group?', OG, [['goat', 0], ['herd', 1], ['boy', 0], ['class', 1]], 'Groups: <b>herd, class</b>.', { hint: 'Does it name many as one?' }),
    P('Which word fits?', 'A ___ of bees buzzed by.', ['swarm', 'herd', 'class'], 0, 'Many bees: a <b>swarm</b>.', { hint: 'Think of bees flying together.' }),
    T('The team ran past a flock of birds.', ['team', 'flock'], 'Tap the two collective nouns.', 'Groups: <b>team, flock</b>.', { hint: 'Which words name a group?' }),
    W('Two of them. Who\'s right?', 'a ___ of fish', ['Eli', 'a herd of fish'], ['Naftali', 'a school of fish'], 1, 'Fish swim in a <b>school</b>. A herd is cows or goats.', { hint: 'Fish swim together in a...', pay: 'Naftali knows his fish!' })
  ],
  levels: ['Level 1: a group or one?', 'Level 2: find the group words', 'Level 3: match the group'],
  L1: [
    So('Sort: one thing or a group?', OG, [['team', 1], ['ball', 0], ['family', 1], ['cup', 0]], 'Groups: <b>team, family</b>.'),
    So('Sort: one thing or a group?', OG, [['flock', 1], ['bird', 0], ['crowd', 1], ['hat', 0]], 'Groups: <b>flock, crowd</b>.'),
    F('Tap every word that names a group.', ['crowd', 'chair', 'bunch', 'tree', 'flock', 'cow'], ['crowd', 'bunch', 'flock'], 'A <b>crowd</b> of people, a <b>bunch</b> of grapes, a <b>flock</b> of birds: groups.'),
    F('Tap every word that names a group.', ['team', 'goat', 'class', 'hen', 'herd', 'bee'], ['team', 'class', 'herd'], 'A <b>team</b>, a <b>class</b>, a <b>herd</b>: each names a group.'),
    F('Tap every word that names just one thing.', ['chair', 'swarm', 'tree', 'crowd', 'apple', 'herd'], ['chair', 'tree', 'apple'], 'A <b>chair</b>, a <b>tree</b>, an <b>apple</b>: just one thing each.'),
    F('Tap every word that names a group.', ['bunch', 'cow', 'team', 'boy', 'flock', 'plum'], ['bunch', 'team', 'flock'], 'A <b>bunch</b>, a <b>team</b>, a <b>flock</b>: each names a group.')
  ],
  L2: [
    T('A crowd watched the team play.', ['crowd', 'team'], 'Tap the two collective nouns.', 'Groups: <b>crowd, team</b>.'),
    T('Our class saw a herd of goats.', ['class', 'herd'], 'Tap the two collective nouns.', 'Groups: <b>class, herd</b>.'),
    T('My family ate a bunch of grapes.', ['family', 'bunch'], 'Tap the two collective nouns.', 'Groups: <b>family, bunch</b>.'),
    P('Which is the collective noun?', '<b>A swarm of bees buzzed by.</b>', ['bees', 'swarm', 'buzzed'], 1, '<b>Swarm</b> names the whole group.'),
    P('Which is the collective noun?', '<b>The class visited the farm.</b>', ['farm', 'visited', 'class'], 2, '<b>Class</b> names a group of boys.'),
    P('Which is the collective noun?', '<b>Eli fed a flock of chickens.</b>', ['chickens', 'flock', 'Eli'], 1, '<b>Flock</b> names the whole group of chickens.')
  ],
  L3: [
    P('Which word fits?', 'A ___ of cows ate grass.', ['swarm', 'class', 'herd'], 2, 'Cows in a group: a <b>herd</b>.'),
    P('Which word fits?', 'A ___ of birds flew away.', ['team', 'flock', 'herd'], 1, 'Birds in a group: a <b>flock</b>.'),
    P('Which word fits?', 'Abba bought a ___ of bananas.', ['herd', 'bunch', 'crowd'], 1, 'Bananas grow in a <b>bunch</b>.'),
    P('Which word fits?', 'Our ___ won the game!', ['swarm', 'flock', 'team'], 2, 'Boys who play together: a <b>team</b>.'),
    B('A school of fish swam by.', 'Build it. Pick the right group word.', 'Fish swim in a <b>school</b>.', ['herd'], { show: S('A ___ of fish swam by.') }),
    B('A herd of goats ran up.', 'Build it. Pick the right group word.', 'Goats in a group: a <b>herd</b>.', ['swarm'], { show: S('A ___ of goats ran up.') })
  ],
  big: { label: 'Fix the farm sign', pic: '/pics/g1-barn-p2.webp', alt: 'Abba, Shmuli and Eli run down a dirt path toward the farm',
    lines: ['<b>Zeidy\'s farm sign:</b>', 'See our swarm of goats. Pet our team of sheep. Hear our class of bees.'],
    steps: [
      T('See our swarm of goats. Pet our team of sheep. Hear our class of bees.', ['swarm', 'team', 'class'], 'Three group words are wrong. Tap them.', 'Goats: a <b>herd</b>. Sheep: a <b>flock</b>. Bees: a <b>swarm</b>.', { pay: 'You found all three!' }),
      B('See our herd of goats.', 'Fix it. Build it right.', 'Goats in a group: a <b>herd</b>.', ['swarm'], { from: 'See our swarm of goats.', to: 'See our herd of goats.' }),
      B('Pet our flock of sheep.', 'Fix it. Build it right.', 'Sheep in a group: a <b>flock</b>.', ['team'], { from: 'Pet our team of sheep.', to: 'Pet our flock of sheep.' }),
      B('Hear our swarm of bees.', 'Fix it. Build it right.', 'Bees in a group: a <b>swarm</b>.', ['class'], { from: 'Hear our class of bees.', to: 'Hear our swarm of bees.' }),
      B('Come meet our flock of hens.', 'Add one more line to the sign.', 'Hens or ducks in a group: a <b>flock</b>.', ['ducks', 'herd'], { to: '*', show: S('Come meet our flock of ___. (hens or ducks)') })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote a herd of bees. What went wrong?', wrote: 'Avi wrote: <b>A herd of bees flew by.</b>',
    opts: ['Bees in a group are a swarm.', 'Bees cannot be a group.', 'He should write a bees.'], right: 0,
    why: 'A <b>herd</b> is cows or goats. Bees fly in a <b>swarm</b>.', pay: 'Bees make a swarm!',
    fix: B('A swarm of bees flew by.', 'Fix it. Build it right.', 'Bees in a group: a <b>swarm</b>.', ['herd']) },
  mixed: [
    T('The boys fed three geese.', ['boys', 'geese'], 'Tap the two plural nouns.', 'More than one: <b>boys, geese</b>.'),
    P('Which is written right?', '', ['We came on Monday.', 'We came on monday.', 'we came on Monday.'], 0, 'A day of the week gets a capital: <b>Monday</b>.'),
    P('Which is the subject?', '<b>Zeidy milked the cow.</b>', ['Zeidy', 'milked', 'cow'], 0, 'Who milked? <b>Zeidy</b>. He is the subject.'),
    So('Sort: sentence or fragment?', ['Sentence', 'Fragment'], [['The hens clucked.', 0], ['A flock of hens.', 1], ['Pita ran.', 0], ['In the barn.', 1]], 'Sentences: <b>The hens clucked. Pita ran.</b>')
  ],
  check: [
    So('Sort: one thing or a group?', OG, [['swarm', 1], ['bee', 0], ['crowd', 1], ['shoe', 0]], 'Groups: <b>swarm, crowd</b>.'),
    P('Which word fits?', 'A ___ of birds sat on the barn.', ['flock', 'herd', 'team'], 0, 'Birds in a group: a <b>flock</b>.'),
    P('Which word fits?', 'Our ___ learns in Room 4.', ['herd', 'class', 'swarm'], 1, 'Boys who learn together: a <b>class</b>.'),
    T('The family watched a herd of cows.', ['family', 'herd'], 'Tap the two collective nouns.', 'Groups: <b>family, herd</b>.'),
    P('Which is the collective noun?', '<b>A crowd walked to the farm.</b>', ['walked', 'crowd', 'farm'], 1, '<b>Crowd</b> names many people.'),
    W('Two of them. Who\'s right?', 'a ___ of grapes', ['Chaim', 'a bunch of grapes'], ['Naftali', 'a flock of grapes'], 0, 'Grapes grow in a <b>bunch</b>. A flock is birds. A herd is cows.', { c: ['Avi', 'a herd of grapes'] }),
    B('A herd of cows ate hay.', 'Build it. Pick the right group word.', 'Cows in a group: a <b>herd</b>.', ['class'], { show: S('A ___ of cows ate hay.') }),
    F('Tap every word that names a group.', ['team', 'goat', 'swarm', 'desk', 'class', 'egg'], ['team', 'swarm', 'class'], 'A <b>team</b>, a <b>swarm</b>, a <b>class</b>: each names a group.'),
    F('Tap every word that names just one thing.', ['goat', 'herd', 'cup', 'crowd', 'hat', 'flock'], ['goat', 'cup', 'hat'], 'A <b>goat</b>, a <b>cup</b>, a <b>hat</b>: just one each.'),
    T('A swarm of bees chased the team.', ['swarm', 'team'], 'Tap the two collective nouns.', 'Groups: <b>swarm, team</b>.'),
    P('Which word fits?', 'A ___ of fish swam by.', ['herd', 'team', 'school'], 2, 'Fish swim in a <b>school</b>.'),
    B('Our class went to the farm.', 'Build it. Pick the right group word.', 'Boys who learn together: a <b>class</b>.', ['herd'], { show: S('Our ___ went to the farm.') })
  ],
  done: { say: 'I can name a group with one word!', pic: '/pics/g1-barn-p6.webp', alt: 'Shmuli and Eli kneel in the hay beside a mother goat and her new baby',
    made: 'The farm sign you fixed', home: 'Name three groups at home: a family, a bunch, a stack.' }
});
