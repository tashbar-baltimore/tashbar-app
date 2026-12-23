/* v2/app/grammar/g2-19.js: Grammar Level 2, Lesson 19: has, have, had (GRAM.L02.18).
   SOURCE: skill and order from her grammar books (Grade 2 map row 18, "helping verbs"). Our own sentences (her rule).
   The rule taught: one (Abba, Hop, Dov): has. More than one, and I and you: have. Before: had, for all.
   Then one teaching screen: has and have can help another verb (Hop has jumped).
   Checked against breaking words: I and you take have (taught by name); two names joined by and take have;
   "had" is right for one and for more (never marked wrong for a number); a group word (the class has) is not used.
   Builds on: Lesson 18, is, are, was, were. Engine: gr-unit.js. Story: Hop in Abba's hat (g1-hop). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var HH = ['has', 'have'];
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Yesterday Shmuli had a bunny.":["Shmuli had a bunny yesterday."],"Now Abba has a black hat.":["Abba has a black hat now."],"Yesterday Dov had a box.":["Dov had a box yesterday."],"Now the boys have rolls.":["The boys have rolls now."],"Now I have a bag.":["I have a bag now."],"Now I have a bunny.":["I have a bunny now."],"Yesterday Hop had a nap.":["Hop had a nap yesterday."],"Now Hop has a nap.":["Hop has a nap now."],"Yesterday the boys had a box of rugelach.":["The boys had a box of rugelach yesterday."]},
  id: 'gr-g2-19', code: 'GRAM.L02.18',
  skill: 'I can use has, have and had.',
  builds: 'Lesson 18: is, are, was, were',
  photos: [['/pics/g1-hop-p1.webp', 'Shmuli sits on a flour sack hugging Hop the bunny'], ['/pics/g1-hop-p5.webp', 'Shmuli and Dov open a box of rugelach while Abba searches his pockets'], ['/pics/g1-hop-p8.webp', 'Abba holds his hat upside down with Hop inside while Shmuli and Dov laugh']],
  hook: { label: 'In the bakery', title: 'Has, or have?',
    pic: '/pics/g1-hop-p1.webp', alt: 'Shmuli sits on a flour sack in the bakery, hugging Hop the bunny and smiling',
    pair: [{ text: 'Shmuli <b>has</b> a bunny.' }, { text: 'The boys <b>have</b> a bunny.' }], point: 'Use has for one. Use have for more, and for I and you.',
    lines: ['<b>Shmuli has a bunny.</b>', '<b>The boys have a bunny.</b>', 'Today: has, have, had.'] },
  hookb: P('Which one is right?', '', ['Abba have a hat.', 'Abba has a hat.', 'Abba haves a hat.'], 1, 'Abba is one: <b>has</b>.', { pay: 'Abba has a hat!' }),
  warm: [
    F('Tap every one that is right.', ['the tooth is', 'the tooth are', 'the boys are', 'the boys is', 'Hop is', 'Hop are'], ['the tooth is', 'the boys are', 'Hop is'], 'One: is. More than one: are.'),
    So('One or more than one? Sort.', ['One', 'More than one'], [['the bunny', 0], ['the rolls', 1], ['Abba and Dov', 1], ['the hat', 0]], 'One: <b>the bunny, the hat</b>. More: <b>the rolls, Abba and Dov</b>.')
  ],
  teach: [
    { label: 'has or have', title: 'One: <em>has</em>. More: <em>have</em>.', text: 'Shmuli has a bunny. The boys have rolls.',
      steps: [['One boy: <b>has</b>.', [0, 1], 'hA'], ['More than one boy: <b>have</b>.', [6, 7], 'hD']],
      end: 'One: has. More than one: have.' },
    { label: 'I and you', title: '<em>I</em> and <em>you</em>: have.', text: 'I have a hat. You have a bag.',
      steps: [['With <b>I</b>: have.', [0, 1], 'hB'], ['With <b>you</b>: have.', [5, 6], 'hA']],
      end: 'I have. You have. Never I has.' },
    { label: 'had', title: 'Before: <em>had</em>, for all.', text: 'Yesterday Abba had a hat.',
      steps: [['When? <b>Yesterday</b>. Before.', [0], 'hA'], ['Before, for one or more: <b>had</b>.', [2], 'hD']],
      end: 'Had is for before, for one or more.' },
    { label: 'has helps', title: '<em>Has</em> can help a verb.', text: 'Now Hop has jumped in the hat.',
      steps: [['The action verb: <b>jumped</b>.', [3], 'hA'], ['<b>Has</b> and <b>jumped</b> go together: <b>has jumped</b>.', [2, 3], 'hD']],
      end: 'Has and have can help a verb.' }
  ],
  we: [
    F('Tap every one that is right.', ['Abba has', 'Abba have', 'the boys have', 'the boys has', 'Hop has', 'Hop have'], ['Abba has', 'the boys have', 'Hop has'], 'One: has. More than one: have.', { hint: 'One, or more than one?' }),
    B('Yesterday Shmuli had a bunny.', 'Build it. Pick the right word.', 'Before: <b>had</b>.', ['has'], { show: S('Yesterday Shmuli ___ a bunny.'), hint: 'Now or before?' }),
    F('Tap every one that is right.', ['I have', 'I has', 'you have', 'you has', 'Dov has', 'Dov have'], ['I have', 'you have', 'Dov has'], 'I and you: have. Dov is one: has.', { hint: 'I and you take have.' }),
    W('Who\'s right?', 'Now Shmuli and Dov ___ rolls.', ['Avi', 'Shmuli and Dov has rolls.'], ['Naftali', 'Shmuli and Dov have rolls.'], 1, 'Two boys, now: <b>have</b>.', { hint: 'How many boys?', pay: 'Naftali got it!' })
  ],
  levels: ['Level 1: has or have?', 'Level 2: pick the word', 'Level 3: build it right'],
  L1: [
    So('Has or have? Sort.', HH, [['Abba', 0], ['the boys', 1], ['I', 1], ['Hop', 0]], 'Has: <b>Abba, Hop</b>. Have: <b>the boys, I</b>.'),
    So('Has or have? Sort.', HH, [['you', 1], ['Dov', 0], ['Shmuli and Dov', 1], ['the bunny', 0]], 'Has: <b>Dov, the bunny</b>. Have: <b>you, Shmuli and Dov</b>.'),
    F('Tap every one that is right.', ['the bakers have', 'the bakers has', 'Hop has', 'Hop have', 'I have', 'I has'], ['the bakers have', 'Hop has', 'I have'], 'More than one, and I: have. One: has.'),
    F('Tap every one that tells before.', ['Abba had', 'Abba has', 'the boys had', 'the boys have', 'I had', 'I have'], ['Abba had', 'the boys had', 'I had'], 'Before, for all: <b>had</b>.'),
    F('Tap every one that is right.', ['you have', 'you has', 'Abba has', 'Abba have', 'we have', 'we has'], ['you have', 'Abba has', 'we have'], 'You and we: have. Abba is one: has.'),
    F('Tap every word that fits.', ['had', 'has', 'have', 'packed', 'packs', 'pack'], ['had', 'packed'], 'Yesterday is before: <b>had, packed</b>.', { show: S('Yesterday the boys ___ rolls.') })
  ],
  L2: [
    P('Which word fits?', 'Now Abba ___ a black hat.', ['have', 'has', 'had'], 1, 'Abba is one, now: <b>has</b>.'),
    P('Which word fits?', 'Now I ___ a bunny.', ['has', 'have', 'had', 'having'], 1, 'With I: <b>have</b>.'),
    P('Which word fits?', 'Yesterday the boys ___ a box.', ['has', 'have', 'had'], 2, 'Before: <b>had</b>.'),
    W('Who\'s right?', 'Now you ___ the bag.', ['Dovid', 'You has the bag.'], ['Naftali', 'You have the bag.'], 1, 'With you, now: <b>have</b>.', { c: ['Avi', 'You had the bag.'] }),
    F('Tap every one that is right.', ['Hop has jumped', 'Hop have jumped', 'the boys have looked', 'the boys has looked', 'Abba has looked', 'Abba have looked'], ['Hop has jumped', 'the boys have looked', 'Abba has looked'], 'Has and have help a verb. One: has. More: have.'),
    P('Which word fits?', 'Now Dov and Shmuli ___ rolls.', ['has', 'have', 'had', 'having'], 1, 'Two boys, now: <b>have</b>.')
  ],
  L3: [
    B('Now Abba has a black hat.', 'Build it. Pick the right word.', 'Abba is one: <b>has</b>.', ['have'], { show: S('Now Abba ___ a black hat.') }),
    B('Yesterday Dov had a box.', 'Build it. Pick the right word.', 'Before: <b>had</b>.', ['has'], { show: S('Yesterday Dov ___ a box.') }),
    B('Now the boys have rolls.', 'Build it. Pick the right word.', 'More than one: <b>have</b>.', ['has'], { show: S('Now the boys ___ rolls.') }),
    B('Now I have a bag.', 'Build it. Pick the right word.', 'With I: <b>have</b>.', ['has'], { show: S('Now I ___ a bag.') }),
    GR.spell('has', 'Spell the word.', 'Now Abba ___ a hat.', 'Abba is one: <b>has</b>.'),
    GR.spell('had', 'Spell the word.', 'Yesterday Abba ___ a hat.', 'Before: <b>had</b>.')
  ],
  big: { label: 'Fix Shmuli\'s bakery note', pic: '/pics/g1-hop-p3.webp', alt: 'Shmuli bends over and looks puzzled at an empty round mat while Abba in his hat and coat looks on',
    lines: ['<b>Shmuli\'s bakery note:</b>', 'Now I has a bunny. Abba have a big hat. The rolls has jam. Yesterday Hop has a nap.'],
    steps: [
      T('Now I has a bunny. Abba have a big hat. The rolls has jam. Yesterday Hop has a nap.', ['has', 'have', 'has', 'has'], 'Four words are wrong. Tap them.', 'Fix: <b>I have, Abba has, the rolls have, Hop had</b>.', { pay: 'You found all four!' }),
      B('Now I have a bunny.', 'Fix it. Build it right.', 'With I: <b>have</b>.', ['has'], { from: 'Now I has a bunny.', to: 'Now I have a bunny.' }),
      B('Abba has a big hat.', 'Fix it. Build it right.', 'Abba is one: <b>has</b>.', ['have'], { from: 'Abba have a big hat.', to: 'Abba has a big hat.' }),
      B('The rolls have jam.', 'Fix it. Build it right.', 'More than one roll: <b>have</b>.', ['has'], { from: 'The rolls has jam.', to: 'The rolls have jam.' }),
      B('Yesterday Hop had a nap.', 'Fix it. Build it right.', 'Yesterday is before: <b>had</b>.', ['has'], { from: 'Yesterday Hop has a nap.', to: 'Yesterday Hop had a nap.' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote this. What went wrong?', wrote: 'Avi wrote: <b>Now I has a bunny.</b>',
    opts: ['Nothing is wrong.', 'With I, use have: I have a bunny.', 'It needs had: Now I had a bunny.'], right: 1,
    why: 'With I, always <b>have</b>: <b>Now I have a bunny.</b>', pay: 'I have!',
    fix: B('Now I have a bunny.', 'Fix it. Build it right.', 'With I: <b>have</b>.', ['has']) },
  mixed: [
    P('Which word fits?', 'Now the rolls ___ hot.', ['is', 'are', 'was'], 1, 'More than one, now: <b>are</b>.'),
    F('Tap every verb that fits.', ['looked', 'looks', 'searched', 'searches', 'hunted', 'hunts'], ['looked', 'searched', 'hunted'], 'Yesterday is over: <b>looked, searched, hunted</b>.', { show: S('Yesterday Shmuli ___ for Hop.') }),
    P('Which is right?', 'Tomorrow Abba ___ his hat.', ['will finds', 'will find', 'will found'], 1, 'After will, no -s: <b>will find</b>.')
  ],
  check: [
    F('Tap every one that is right.', ['the boys have', 'the boys has', 'Abba has', 'Abba have', 'I have', 'I has'], ['the boys have', 'Abba has', 'I have'], 'One: has. More than one, and I: have.'),
    So('Has or have? Sort.', HH, [['Dov', 0], ['we', 1], ['you', 1], ['the bunny', 0]], 'Has: <b>Dov, the bunny</b>. Have: <b>we, you</b>.'),
    B('Now Hop has a nap.', 'Build it. Pick the right word.', 'Hop is one: <b>has</b>.', ['have'], { show: S('Now Hop ___ a nap.') }),
    W('Who\'s right?', 'Now Abba ___ the bunny.', ['Chaim', 'Abba have the bunny.'], ['Dovid', 'Abba has the bunny.'], 1, 'Abba is one, now: <b>has</b>.', { c: ['Avi', 'Abba had the bunny.'] }),
    P('Which word fits?', 'Last night we ___ hot rolls.', ['have', 'had', 'has'], 1, 'Last night is before: <b>had</b>.'),
    F('Tap every one that tells before.', ['Dov had', 'Dov has', 'you had', 'you have', 'Hop had', 'Hop has'], ['Dov had', 'you had', 'Hop had'], 'Before, for all: <b>had</b>.'),
    P('Which word fits?', 'Now you ___ a hat.', ['has', 'had', 'have', 'having'], 2, 'With you, now: <b>have</b>.'),
    B('Yesterday the boys had a box of rugelach.', 'Build it. Pick the right word.', 'Before: <b>had</b>.', ['have'], { show: S('Yesterday the boys ___ a box of rugelach.') }),
    F('Tap every one that is right.', ['Hop has jumped', 'Hop have jumped', 'we have looked', 'we has looked', 'Dov has looked', 'Dov have looked'], ['Hop has jumped', 'we have looked', 'Dov has looked'], 'Has and have help a verb. One: has. We: have.'),
    GR.spell('have', 'Spell the word.', 'Now I ___ a bunny.', 'With I: <b>have</b>.'),
    So('Has or have? Sort.', HH, [['Abba and Dov', 1], ['Shmuli', 0], ['I', 1], ['Hop', 0]], 'Has: <b>Shmuli, Hop</b>. Have: <b>Abba and Dov, I</b>.'),
    W('Who\'s right?', 'Yesterday Shmuli ___ a bunny.', ['Avi', 'Shmuli has a bunny.'], ['Naftali', 'Shmuli had a bunny.'], 1, 'Yesterday is before: <b>had</b>.', { c: ['Chaim', 'Shmuli have a bunny.'] })
  ],
  done: { say: 'I can use has, have and had!', pic: '/pics/g1-hop-p8.webp', alt: 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh',
    made: 'Shmuli\'s note you fixed', home: 'Say one with has and one with have: Abba has a hat. I have a hat.' }
});
