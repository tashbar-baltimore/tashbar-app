/* v2/app/grammar/g3-49.js: Grammar Level 3, Lesson 49: Irregular past verbs (GRAM.L03.35).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 61). Our own sentences.
   The rules taught (one point a screen): (1) most verbs add -ed in the past, but some change their spelling: go, went; (2) see, saw;
   eat, ate; (3) come, came; sit, sat; these are learned by heart: went, saw, ate, came, sat, ran, gave, took, made, wrote.
   Break-tested: gone, eaten, seen, taken, given, written never a choice (has + those is not taught); the wrong forms are the -ed
   form (goed, runned) and the present (goes, runs) beside a past cue (Yesterday, Last night), never a form that could be right
   with that cue; builds show the plain verb and the time cue in the show line, with no time word in the tiles, so the order is one
   way; no I, you, he, we or they (pronouns are Lesson 51).
   Two-right test: each pick has one right answer; every tap target is in its line once; every sort card is a plain verb with one past.
   Who's right?: Naftali (we), Avi (L2), Chaim (check).
   Builds on: Level 3, Lesson 34: past-tense verbs with -ed. Engine: gr-unit.js. Story: the barn party (g1-barn pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var FIT = 'Which verb fits?', TP = 'Tap the past-tense verb.', PAST = function (v) { return 'What is the past of ' + v + '?'; },
  BINS = ['Adds -ed', 'Changes its spelling'], SORT = 'How does it show the past?',
  BU = function (v) { return 'Build it. Use the past of ' + v + '.'; };
GRU({
  id: 'gr-g3-49', shufPicks: true, code: 'GRAM.L03.35', game: { game: 'switch-yard', skill: 'GRAM.L03.35' },
  alt: {},
  skill: 'I can use verbs that change in the past.',
  builds: 'Level 3, Lesson 34: past-tense verbs',
  photos: [['/pics/g1-barn-p2.webp', 'Abba and two boys run down a dirt path toward the farm'], ['/pics/g1-barn-p3.webp', 'Two boys and Abba eat corn at a table with jam and challah'], ['/pics/g1-barn-p6.webp', 'Two boys kneel in the hay. A mother goat lies with her new baby goat']],
  hook: { label: 'The Barn Party', title: 'Not <em>goed</em>. Went!',
    pic: '/pics/g1-barn-cover.webp', alt: 'Two boys, Abba and Zeidy peek over a fence at a red barn with string lights and a long table',
    pair: [{ text: 'Eli jumped. Eli <b>goed</b>.' }, { text: 'Eli jumped. Eli <b>went</b>.' }], point: 'Jump adds -ed. Go changes: went.',
    lines: ['<b>Zeidy made a party at the barn.</b>', 'Something new was waiting inside!', 'Today: verbs that change in the past.'] },
  hookb: P(PAST('go'), '', ['went', 'goed', 'wented'], 0, 'Go changes: <b>went</b>.', { pay: 'Went!' }),
  warm: [
    P('Which one is spelled right?', S('Yesterday Eli (hop) on one foot.'), ['hopped', 'hopd', 'hopt'], 0, 'One short vowel, one last letter: double it. <b>hopped</b>.'),
    P(FIT, S('<b>Yesterday Zeidy ___ the lights.</b>'), ['fixed', 'fixes', 'fixing'], 0, 'Yesterday: <b>fixed</b>.')
  ],
  teach: [
    { label: 'go, went', title: 'Some verbs <em>change</em> in the past.', vs: 'Yesterday Eli jumped.', text: 'Yesterday Eli went to the barn.',
      steps: [['Jump adds -ed. Go does not.', [2], 'hB'], ['Go changes to went.', [2], 'hA']],
      end: 'Not goed: <b>went</b>.' },
    { label: 'see, eat', title: 'More verbs that <em>change</em>', text: 'Shmuli saw a goat and ate corn.',
      steps: [['See changes to saw.', [1], 'hA'], ['Eat changes to ate.', [5], 'hB']],
      end: 'Not seed, not eated: <b>saw</b>, <b>ate</b>.' },
    { label: 'learn them', title: 'Learn them <em>by heart</em>.', text: 'Zeidy came in and sat by the goat.',
      steps: [['Come changes to came.', [1], 'hA'], ['Sit changes to sat.', [4], 'hB']],
      end: 'went, saw, ate, came, sat, ran, gave, took, made, wrote' }
  ],
  we: [
    P(FIT, S('<b>Last night Eli ___ to the farm.</b>'), ['ran', 'runned', 'runs'], 0, 'Run changes: <b>ran</b>.', { hint: 'Does run add -ed?' }),
    T('Yesterday Zeidy took a lantern.', ['took'], TP, 'Take changes: <b>took</b>.', { hint: 'Which word is the action?' }),
    W('What is the past of eat? Who\'s right?', '', ['Naftali', 'Ate. Eat changes.'], ['Chaim', 'Eated. Add -ed.'], 0, 'Eat changes: <b>ate</b>.', { c: ['Eli', 'Eats. It ends in s.'], hint: 'Does eat add -ed?', pay: 'Naftali is right!' }),
    So(SORT, BINS, [['jump', 0], ['go', 1], ['look', 0], ['see', 1]], 'jumped, looked: -ed. went, saw: they change.', { hint: 'Say it with yesterday.' })
  ],
  levels: ['Level 1: find them', 'Level 2: pick the past', 'Level 3: build them'],
  L1: [
    T('Yesterday Shmuli ate an ear of corn.', ['ate'], TP, 'Eat changes: <b>ate</b>.'),
    P(PAST('see'), '', ['saw', 'seed', 'sawed'], 0, 'See changes: <b>saw</b>.'),
    T('Last night Zeidy made jam.', ['made'], TP, 'Make changes: <b>made</b>.'),
    P(PAST('sit'), '', ['sat', 'sitted', 'sits'], 0, 'Sit changes: <b>sat</b>.'),
    So(SORT, BINS, [['play', 0], ['come', 1], ['help', 0], ['eat', 1]], 'played, helped: -ed. came, ate: they change.'),
    T('Yesterday Eli gave the goat some hay.', ['gave'], TP, 'Give changes: <b>gave</b>.')
  ],
  L2: [
    P(FIT, S('<b>Yesterday Abba ___ to the barn.</b>'), ['came', 'comed', 'sat'], 0, 'Come changes: <b>came</b>.'),
    P(FIT, S('<b>Last night the boys ___ a baby goat.</b>'), ['saw', 'see', 'went'], 0, 'See changes: <b>saw</b>.'),
    W('Which verb fits? Who\'s right?', S('<b>Yesterday Zeidy ___ a note.</b>'), ['Shmuli', 'Writed.'], ['Avi', 'Wrote.'], 1, 'Write changes: <b>wrote</b>.', { c: ['Dovid', 'Writes.'], pay: 'Avi is right!' }),
    P(FIT, S('<b>Last night Shmuli ___ the baby goat.</b>'), ['hugged', 'hug', 'hugs'], 0, 'Hug adds -ed, with a double g: <b>hugged</b>.'),
    P(FIT, S('<b>Yesterday the goat ___ the corn.</b>'), ['ate', 'eats', 'went'], 0, 'Eat changes: <b>ate</b>.'),
    P(FIT, S('<b>Last night Eli ___ Abba a cup of milk.</b>'), ['gave', 'gived', 'gives'], 0, 'Give changes: <b>gave</b>.')
  ],
  L3: [
    B('Eli went to the barn.', BU('go'), 'Go changes: <b>went</b>.', ['goed'], { show: S('Yesterday: Eli (go) to the barn.') }),
    P(PAST('take'), '', ['took', 'taked', 'takes'], 0, 'Take changes: <b>took</b>.'),
    B('Zeidy gave the boys corn.', BU('give'), 'Give changes: <b>gave</b>.', ['gived'], { show: S('Yesterday: Zeidy (give) the boys corn.') }),
    P('Fix it. Which one is right?', S('Yesterday Shmuli runned to the goat.'), ['Yesterday Shmuli ran to the goat.', 'Yesterday Shmuli runs to the goat.', 'Yesterday Shmuli runned to the goat.'], 0, 'Run changes: <b>ran</b>.'),
    B('Abba made a fire.', BU('make'), 'Make changes: <b>made</b>.', ['maked'], { show: S('Last night: Abba (make) a fire.') }),
    P('Fix it. Which one is right?', S('Last night Eli seed a lantern.'), ['Last night Eli saw a lantern.', 'Last night Eli sees a lantern.', 'Last night Eli seed a lantern.'], 0, 'See changes: <b>saw</b>.')
  ],
  big: { label: 'Eli\'s letter', pic: '/pics/g1-barn-p7.webp', alt: 'A boy pets a soft baby goat while another boy claps and the mother goat smiles',
    lines: ['<b>Eli writes a letter about the party.</b>', 'Help him pick each past verb.'],
    steps: [
      P(FIT, S('<b>Yesterday the boys ___ to Zeidy\'s farm.</b>'), ['went', 'ate', 'sat'], 0, 'Go changes: <b>went</b>.', { to: 'Yesterday the boys went to Zeidy\'s farm.' }),
      P(FIT, S('<b>Shmuli ___ two ears of corn.</b>'), ['ate', 'eated', 'sat'], 0, 'Eat changes: <b>ate</b>.', { to: 'Shmuli ate two ears of corn.' }),
      B('Zeidy took the boys into the barn.', BU('take'), 'Take changes: <b>took</b>.', ['taked'], { show: S('Then: Zeidy (take) the boys into the barn.'), to: 'Zeidy took the boys into the barn.' }),
      P(FIT, S('<b>Then the boys ___ a new baby goat!</b>'), ['saw', 'sat', 'sees'], 0, 'See changes: <b>saw</b>.', { to: 'Then the boys saw a new baby goat!' }),
      T('Shmuli sat in the hay and petted the goat.', ['sat'], 'Tap the verb that changes in the past.', 'Sit changes: <b>sat</b>. Petted just adds -ed.')
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote this. What went wrong?', wrote: 'Chaim wrote <b>Yesterday Eli goed to the barn.</b>',
    opts: ['Go changes in the past: went.', 'Barn needs a capital.', 'It needs a question mark.'], right: 0,
    why: 'Go does not add -ed: <b>Yesterday Eli went to the barn.</b>', pay: 'Went!',
    fix: P('Fix it. Which one is right?', '', ['Yesterday Eli went to the barn.', 'Yesterday Eli goes to the barn.', 'Yesterday Eli goed to the barn.'], 0, '<b>Yesterday Eli went to the barn.</b>') },
  mixed: [
    P('Which one is written right?', '', ['When the lights came on, the boys cheered.', 'When the lights came on the boys cheered.', 'When, the lights came on the boys cheered.'], 0, 'The when part is first: a comma after <b>on</b>.'),
    P('This part tells why. Which word fits?', S('<b>Eli clapped ___ the goat was so small.</b>'), ['because', 'if', 'or'], 0, 'It tells why: <b>because</b>.'),
    P('Which word is the helping verb?', S('The goat was sleeping in the hay.'), ['was', 'sleeping', 'hay'], 0, '<b>Was</b> helps the main verb, sleeping.'),
    P('Which one is written right?', '', ['Zeidy\'s barn has lights.', 'Zeidys barn has lights.', 'Zeidys\' barn has lights.'], 0, 'The barn belongs to Zeidy: <b>Zeidy\'s barn</b>.')
  ],
  check: [
    P(FIT, S('<b>Yesterday Shmuli ___ to the farm.</b>'), ['went', 'sat', 'goes'], 0, 'Go changes: <b>went</b>.'),
    T('Last night the goat ate some hay.', ['ate'], TP, 'Eat changes: <b>ate</b>.'),
    P(PAST('come'), '', ['came', 'camed', 'comes'], 0, 'Come changes: <b>came</b>.'),
    So(SORT, BINS, [['clap', 0], ['run', 1], ['sit', 1]], 'clapped: -ed. ran, sat: they change.'),
    W('Which verb fits? Who\'s right?', S('<b>Yesterday Eli ___ the baby goat.</b>'), ['Chaim', 'Saw.'], ['Naftali', 'Seed.'], 0, 'See changes: <b>saw</b>.', { c: ['Dovid', 'Sees.'] }),
    B('Eli ran to the barn.', BU('run'), 'Run changes: <b>ran</b>.', ['runned'], { show: S('Yesterday: Eli (run) to the barn.') }),
    P(FIT, S('<b>Last night Zeidy ___ a note to Abba.</b>'), ['wrote', 'writed', 'writes'], 0, 'Write changes: <b>wrote</b>.'),
    T('Yesterday Abba sat by the fire.', ['sat'], TP, 'Sit changes: <b>sat</b>.'),
    P('Fix it. Which one is right?', S('Yesterday Zeidy gived the goat a name.'), ['Yesterday Zeidy gave the goat a name.', 'Yesterday Zeidy gives the goat a name.', 'Yesterday Zeidy gived the goat a name.'], 0, 'Give changes: <b>gave</b>.'),
    P(PAST('make'), '', ['made', 'maked', 'makes'], 0, 'Make changes: <b>made</b>.'),
    P(FIT, S('<b>Last night the boys ___ the lantern home.</b>'), ['took', 'tooked', 'sat'], 0, 'Take changes: <b>took</b>.'),
    P(FIT, S('<b>Yesterday Eli ___ the hay.</b>'), ['raked', 'rake', 'rakes'], 0, 'Rake adds -d: <b>raked</b>.')
  ],
  done: { say: 'I can use verbs that change!', pic: '/pics/g1-barn-p8.webp', alt: 'Two boys and Zeidy laugh in the barn beside the mother goat and her little ones',
    made: 'Eli\'s letter', home: 'Tell what you ate and saw yesterday.' }
});
