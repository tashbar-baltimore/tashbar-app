/* v2/app/grammar/g2-20.js: Grammar Level 2, Lesson 20: Verbs that change for the past (GRAM.L02.19).
   SOURCE: skill and order from her grammar books (Grade 2 map row 19). Our own sentences (her rule).
   The rule taught: some verbs do not add -ed. They change: go/went, see/saw, come/came, run/ran, sit/sat, eat/ate, get/got, make/made.
   Checked against breaking words: the rule says "some", so the -ed verbs of Lesson 16 stay right and are mixed in;
   no verb is used that can also take -ed (dream/dreamed, light/lit); "read" is never used (same spelling now and before);
   "rang" and "hung" appear only in the story, as right words.
   Builds on: Lesson 19, has, have, had. Engine: gr-unit.js. Story: Zeidy's bell (g1-ding). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var NP = ['Now', 'Already happened'];
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Yesterday Eli went to Zeidy.":["Eli went to Zeidy yesterday."],"Yesterday Shmuli ran to the bell.":["Shmuli ran to the bell yesterday."],"Yesterday Eli saw Pita by the bell.":["Eli saw Pita by the bell yesterday."],"Yesterday we ran to the bell.":["We ran to the bell yesterday."],"Yesterday Shmuli went home.":["Shmuli went home yesterday."],"Yesterday Zeidy came to the bell.":["Zeidy came to the bell yesterday."]},
  id: 'gr-g2-20', code: 'GRAM.L02.19',
  skill: 'I can use verbs that change for the past.',
  builds: 'Lesson 19: has, have, had',
  photos: [['/pics/g1-ding-p1.webp', 'Zeidy hangs a big brass bell while Shmuli and Eli clap'], ['/pics/g1-ding-p5.webp', 'Shmuli and Eli run and run toward the swinging bell'], ['/pics/g1-ding-p8.webp', 'The family laughs at the table while Pita tugs the bell rope']],
  hook: { label: 'The bell', title: 'Run, or ran?',
    pic: '/pics/g1-ding-p5.webp', alt: 'Shmuli and Eli run and run toward the swinging bell with their tongues out, while Hop watches from a watering can',
    pair: [{ text: 'Now the boys <b>run</b>.' }, { text: 'Yesterday the boys <b>ran</b>.' }], point: 'Some verbs do not add -ed. They change.',
    lines: ['<b>Now the boys run.</b>', '<b>Yesterday the boys ran.</b>', 'Today: verbs that change for the past.'] },
  hookb: P('Which one already happened?', '', ['The boys run to the bell.', 'The boys ran to the bell.', 'The boys will run to the bell.'], 1, '<b>Ran</b>: it already happened.', { pay: 'Ran is past!' }),
  warm: [
    F('Tap every one that is right.', ['Zeidy has', 'Zeidy have', 'the boys have', 'the boys has', 'I have', 'I has'], ['Zeidy has', 'the boys have', 'I have'], 'One: has. More than one, and I: have.'),
    F('Tap every verb that tells the past.', ['pulled', 'pulls', 'laughed', 'laughs', 'kicked', 'kicks'], ['pulled', 'laughed', 'kicked'], 'They add -ed: <b>pulled, laughed, kicked</b>.')
  ],
  teach: [
    { label: 'no -ed', title: 'Some verbs <em>change</em>.', text: 'Yesterday the boys ran to the bell.',
      steps: [['When? <b>Yesterday</b>. Before.', [0], 'hA'], ['Run does not add -ed. It changes: <b>ran</b>.', [3], 'hD']],
      end: 'Never runned. Run changes to ran.' },
    { label: 'went and saw', title: 'See: <em>saw</em>. Go: <em>went</em>.', text: 'Eli saw Pita and went to Zeidy.',
      steps: [['See changes to <b>saw</b>.', [1], 'hA'], ['Go changes to <b>went</b>.', [4], 'hB']],
      end: 'Never seed. Never goed.' },
    { label: 'more that change', title: 'Came, sat, <em>ate</em>.', text: 'Zeidy came, sat and ate a carrot.',
      steps: [['Come changes to <b>came</b>.', [1], 'hA'], ['Sit changes to <b>sat</b>.', [3], 'hB'], ['Eat changes to <b>ate</b>.', [5], 'hD']],
      end: 'Most verbs add -ed. Some change. Learn the ones that change.' }
  ],
  we: [
    F('Tap every verb that tells the past.', ['ran', 'run', 'saw', 'see', 'went', 'go'], ['ran', 'saw', 'went'], 'They changed: <b>ran, saw, went</b>.', { hint: 'Which ones already happened?' }),
    B('Yesterday Eli went to Zeidy.', 'Build it. Pick the right verb.', 'Go changes to <b>went</b>.', ['goed'], { show: S('Yesterday Eli ___ to Zeidy.'), hint: 'Go does not add -ed.' }),
    F('Tap every word that is spelled right.', ['came', 'comed', 'sat', 'sitted', 'ate', 'eated'], ['came', 'sat', 'ate'], 'They change: <b>came, sat, ate</b>.', { hint: 'These verbs do not add -ed.' }),
    W('Who\'s right?', 'Last night Shmuli ___ the bell.', ['Avi', 'Shmuli seed the bell.'], ['Chaim', 'Shmuli saw the bell.'], 1, 'See changes to <b>saw</b>.', { hint: 'Does see add -ed?', pay: 'Chaim got it!' })
  ],
  levels: ['Level 1: which one changed?', 'Level 2: pick the verb', 'Level 3: build it right'],
  L1: [
    So('Now or already happened? Sort.', NP, [['Eli runs', 0], ['Eli ran', 1], ['Pita eats', 0], ['Pita ate', 1]], 'Already happened: <b>ran, ate</b>. Now: <b>runs, eats</b>.'),
    So('Now or already happened? Sort.', NP, [['the boys sat', 1], ['the boys sit', 0], ['Zeidy comes', 0], ['Zeidy came', 1]], 'Already happened: <b>sat, came</b>. Now: <b>sit, comes</b>.'),
    F('Tap every verb that tells the past.', ['got', 'get', 'made', 'make', 'came', 'comes'], ['got', 'made', 'came'], 'They changed: <b>got, made, came</b>.'),
    F('Tap every word that is spelled right.', ['ran', 'runned', 'went', 'goed', 'saw', 'seed'], ['ran', 'went', 'saw'], 'They change: <b>ran, went, saw</b>.'),
    F('Tap every word that is spelled right.', ['got', 'getted', 'made', 'maked', 'ate', 'eated'], ['got', 'made', 'ate'], 'They change: <b>got, made, ate</b>.'),
    F('Tap every verb that tells the past.', ['jumped', 'jump', 'went', 'go', 'laughed', 'laugh'], ['jumped', 'went', 'laughed'], 'Some add -ed: <b>jumped, laughed</b>. Some change: <b>went</b>.')
  ],
  L2: [
    P('Which verb fits?', 'Yesterday the boys ___ to the bell.', ['runned', 'run', 'ran'], 2, 'Run changes to <b>ran</b>.'),
    P('Which verb fits?', 'Last night Zeidy ___ a cake.', ['made', 'maked', 'makes'], 0, 'Make changes to <b>made</b>.'),
    F('Tap every verb that fits.', ['ate', 'eated', 'eats', 'got', 'getted', 'gets'], ['ate', 'got'], 'Yesterday is over: <b>ate, got</b>.', { show: S('Yesterday Pita ___ a carrot.') }),
    W('Who\'s right?', 'Yesterday Eli ___ to Zeidy.', ['Dovid', 'Eli goed to Zeidy.'], ['Naftali', 'Eli went to Zeidy.'], 1, 'Go changes to <b>went</b>.', { c: ['Avi', 'Eli goes to Zeidy.'] }),
    P('Which verb fits?', 'Last week Abba ___ to the farm.', ['comed', 'came', 'comes'], 1, 'Come changes to <b>came</b>.'),
    F('Tap every verb that fits.', ['sat', 'sitted', 'sits', 'rested', 'rests', 'restted'], ['sat', 'rested'], 'Some change: <b>sat</b>. Some add -ed: <b>rested</b>.', { show: S('Last night the boys ___ by the bell.') })
  ],
  L3: [
    B('Yesterday Shmuli ran to the bell.', 'Build it. Pick the right verb.', 'Run changes to <b>ran</b>.', ['runned'], { show: S('Yesterday Shmuli ___ to the bell.') }),
    B('Last night Pita ate a carrot.', 'Build it. Pick the right verb.', 'Eat changes to <b>ate</b>.', ['eated'], { show: S('Last night Pita ___ a carrot.') }),
    B('Yesterday Eli saw Pita by the bell.', 'Build it. Pick the right verb.', 'See changes to <b>saw</b>.', ['seed'], { show: S('Yesterday Eli ___ Pita by the bell.') }),
    B('Last week Zeidy got a big bell.', 'Build it. Pick the right verb.', 'Get changes to <b>got</b>.', ['getted'], { show: S('Last week Zeidy ___ a big bell.') }),
    GR.spell('went', 'Spell the past verb.', 'Yesterday Eli ___ to Zeidy.', 'Go changes to <b>went</b>.'),
    GR.spell('saw', 'Spell the past verb.', 'Yesterday Shmuli ___ the bell.', 'See changes to <b>saw</b>.')
  ],
  big: { label: 'Fix Eli\'s bell story', pic: '/pics/g1-ding-p7.webp', alt: 'Eli points and laughs as Pita pulls the bell rope with its teeth, making the bell ring',
    lines: ['<b>Eli\'s bell story:</b>', 'Yesterday we runned to the bell. We seed no one. I goed to Zeidy. Then Pita comed and rang it!'],
    steps: [
      T('Yesterday we runned to the bell. We seed no one. I goed to Zeidy. Then Pita comed and rang it!', ['runned', 'seed', 'goed', 'comed'], 'Four verbs are wrong. Tap them.', 'These verbs change. Fix: <b>ran, saw, went, came</b>. Rang is right!', { pay: 'You found all four!' }),
      B('Yesterday we ran to the bell.', 'Fix it. Build it right.', 'Run changes to <b>ran</b>.', ['runned'], { from: 'Yesterday we runned to the bell.', to: 'Yesterday we ran to the bell.' }),
      B('We saw no one.', 'Fix it. Build it right.', 'See changes to <b>saw</b>.', ['seed'], { from: 'We seed no one.', to: 'We saw no one.' }),
      B('I went to Zeidy.', 'Fix it. Build it right.', 'Go changes to <b>went</b>.', ['goed'], { from: 'I goed to Zeidy.', to: 'I went to Zeidy.' }),
      B('Then Pita came and rang it!', 'Fix it. Build it right.', 'Come changes to <b>came</b>.', ['comed'], { from: 'Then Pita comed and rang it!', to: 'Then Pita came and rang it!' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>Yesterday Shmuli goed home.</b>',
    opts: ['Nothing is wrong.', 'Go changes: Shmuli went home.', 'It needs -s: Yesterday Shmuli goes home.'], right: 1,
    why: 'Go does not add -ed. It changes: <b>went</b>.', pay: 'Shmuli went home!',
    fix: B('Yesterday Shmuli went home.', 'Fix it. Build it right.', 'Go changes to <b>went</b>.', ['goed']) },
  mixed: [
    F('Tap every one that is right.', ['Pita has', 'Pita have', 'we have', 'we has', 'you have', 'you has'], ['Pita has', 'we have', 'you have'], 'One: has. We and you: have.'),
    P('Which word fits?', 'Yesterday the boys ___ at the bell.', ['was', 'were', 'is'], 1, 'More than one, before: <b>were</b>.'),
    P('Which is right?', 'Tomorrow Pita ___ the bell.', ['will rings', 'will ring', 'will rang'], 1, 'After will, no -s: <b>will ring</b>.')
  ],
  check: [
    F('Tap every verb that tells the past.', ['came', 'come', 'sat', 'sit', 'ate', 'eat'], ['came', 'sat', 'ate'], 'They changed: <b>came, sat, ate</b>.'),
    So('Now or already happened? Sort.', NP, [['Pita ran', 1], ['Pita runs', 0], ['Eli sees', 0], ['Eli saw', 1]], 'Already happened: <b>ran, saw</b>. Now: <b>runs, sees</b>.'),
    B('Yesterday Zeidy came to the bell.', 'Build it. Pick the right verb.', 'Come changes to <b>came</b>.', ['comed'], { show: S('Yesterday Zeidy ___ to the bell.') }),
    W('Who\'s right?', 'Last night Pita ___ a carrot.', ['Chaim', 'Pita eated a carrot.'], ['Dovid', 'Pita ate a carrot.'], 1, 'Eat changes to <b>ate</b>.', { c: ['Avi', 'Pita eats a carrot.'] }),
    F('Tap every word that is spelled right.', ['went', 'goed', 'made', 'maked', 'got', 'getted'], ['went', 'made', 'got'], 'They change: <b>went, made, got</b>.'),
    P('Which verb fits?', 'Yesterday Shmuli ___ the bell.', ['seed', 'saw', 'sees'], 1, 'See changes to <b>saw</b>.'),
    F('Tap every verb that fits.', ['ran', 'runned', 'walked', 'walkt', 'went', 'goes'], ['ran', 'walked', 'went'], 'Some change: <b>ran, went</b>. Some add -ed: <b>walked</b>.', { show: S('Yesterday Eli ___ to the bell.') }),
    B('Last week Abba made a carrot cake.', 'Build it. Pick the right verb.', 'Make changes to <b>made</b>.', ['maked'], { show: S('Last week Abba ___ a carrot cake.') }),
    F('Tap every verb that tells the past.', ['looked', 'got', 'sat', 'see', 'jump', 'come'], ['looked', 'got', 'sat'], 'Add -ed: <b>looked</b>. Changed: <b>got, sat</b>.'),
    GR.spell('ran', 'Spell the past verb.', 'Yesterday the boys ___ to the bell.', 'Run changes to <b>ran</b>.'),
    So('Now or already happened? Sort.', NP, [['the boys came', 1], ['the boys sit', 0], ['Zeidy got', 1], ['Zeidy eats', 0]], 'Already happened: <b>came, got</b>. Now: <b>sit, eats</b>.'),
    W('Who\'s right?', 'Yesterday the boys ___ by the bell.', ['Avi', 'The boys sitted by the bell.'], ['Naftali', 'The boys sat by the bell.'], 1, 'Sit changes to <b>sat</b>.', { c: ['Chaim', 'The boys sit by the bell.'] })
  ],
  done: { say: 'I can use verbs that change!', pic: '/pics/g1-ding-p8.webp', alt: 'Abba, Zeidy, Shmuli and Eli laugh at the table while Pita, wearing a napkin, tugs the bell rope',
    made: 'Eli\'s bell story you fixed', home: 'Tell what you did yesterday: I went. I ate. I saw.' }
});
