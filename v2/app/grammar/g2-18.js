/* v2/app/grammar/g2-18.js: Grammar Level 2, Lesson 18: is, are, was, were (GRAM.L02.17).
   SOURCE: skill and order from her grammar books (Grade 2 map row 17). Our own sentences (her rule).
   The rule taught: one thing: is (now), was (before). More than one: are (now), were (before).
   Checked against breaking words: "you" (one boy) takes are/were, and "I" takes am/was, so no item uses I or you;
   two names joined by "and" are more than one (Eli and Abba are); "teeth" has no -s but is more than one (checked on purpose);
   a group word is one (the class is, as in Lesson 11): not used here. Never "if I were".
   Builds on: Lesson 17, future with will. Engine: gr-unit.js. Story: the loose tooth (g1-tooth). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var OM = ['One', 'More than one'], NB = ['Now', 'Before'];
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Yesterday the tooth was loose.":["The tooth was loose yesterday."],"Now the tooth is in the jam.":["The tooth is in the jam now.","The tooth is now in the jam."],"Yesterday the boys were at the table.":["The boys were at the table yesterday."],"Eli and Abba are glad.":["Abba and Eli are glad."],"Yesterday my tooth was loose.":["My tooth was loose yesterday."],"Abba and Eli were at the table.":["Eli and Abba were at the table."],"Now the tooth is in a cup.":["The tooth is in a cup now.","The tooth is now in a cup."],"Yesterday Shmuli was at the table.":["Shmuli was at the table yesterday."],"Now the cups are on the table.":["The cups are on the table now.","The cups are now on the table."]},
  id: 'gr-g2-18', code: 'GRAM.L02.17',
  skill: 'I can use is, are, was and were.',
  builds: 'Lesson 17: future with will',
  photos: [['/pics/g1-tooth-p1.webp', 'Shmuli wiggles a loose front tooth while Eli watches'], ['/pics/g1-tooth-p5.webp', 'Shmuli, Abba and Eli search for the tooth'], ['/pics/g1-tooth-p8.webp', 'Shmuli grins with a gap in his teeth and holds up the tiny tooth']],
  hook: { label: 'The loose tooth', title: 'One, or more than one?',
    pic: '/pics/g1-tooth-p1.webp', alt: 'Shmuli, eyes crossed, wiggles a loose front tooth with his finger while Eli watches and Hop peeks over the bread box',
    pair: [{ text: 'The tooth <b>is</b> loose.' }, { text: 'The boys <b>are</b> glad.' }], point: 'One: is or was. More than one: are or were.',
    lines: ['<b>The tooth is loose.</b>', '<b>The boys are glad.</b>', 'Today: is, are, was, were.'] },
  hookb: P('Which one is right?', '', ['The boys is glad.', 'The boys are glad.', 'The boys was glad.'], 1, 'The boys: more than one, now. <b>Are</b>.', { pay: 'The boys are!' }),
  warm: [
    F('Tap every one that is right.', ['will read', 'will reads', 'will hop', 'will hops', 'will look', 'will looked'], ['will read', 'will hop', 'will look'], 'After will, no -s, no -ed: <b>will read, will hop, will look</b>.'),
    So('Already happened or not yet? Sort.', ['Already happened', 'Not yet'], [['Eli jumped', 0], ['Eli will jump', 1], ['Abba will help', 1], ['Abba looked', 0]], 'Not yet: <b>will jump, will help</b>. Already: <b>jumped, looked</b>.')
  ],
  teach: [
    { label: 'is or are', title: 'One: <em>is</em>. More: <em>are</em>.', text: 'The tooth is loose. The boys are glad.',
      steps: [['One tooth: <b>is</b>.', [1, 2], 'hA'], ['More than one boy: <b>are</b>.', [6, 7], 'hD']],
      end: 'Now: one thing, is. More than one, are.' },
    { label: 'was or were', title: 'Before: <em>was</em> or <em>were</em>.', text: 'Yesterday the tooth was loose. The boys were sad.',
      steps: [['When? <b>Yesterday</b>. Before.', [0], 'hB'], ['One tooth, before: <b>was</b>.', [2, 3], 'hA'], ['More than one boy, before: <b>were</b>.', [7, 8], 'hD']],
      end: 'Before: one thing, was. More than one, were.' },
    { label: 'joined by and', title: 'Two names? <em>More than one</em>.', text: 'Eli and Shmuli were at the table.',
      steps: [['<b>Eli and Shmuli</b>: two boys.', [0, 1, 2], 'hB'], ['More than one, before: <b>were</b>.', [3], 'hD']],
      end: 'Two names joined by and are more than one.' }
  ],
  we: [
    F('Tap every one that is right.', ['the tooth is', 'the tooth are', 'the boys are', 'the boys is', 'Abba is', 'Abba are'], ['the tooth is', 'the boys are', 'Abba is'], 'One: is. More than one: are. <b>the tooth is, the boys are, Abba is</b>.', { hint: 'One, or more than one?' }),
    B('Yesterday the tooth was loose.', 'Build it. Pick the right word.', 'One tooth, before: <b>was</b>.', ['were'], { show: S('Yesterday the tooth ___ loose.'), hint: 'One or more? Now or before?' }),
    F('Tap every one that is right.', ['the boys were', 'the boys was', 'the jam was', 'the jam were', 'Eli was', 'Eli were'], ['the boys were', 'the jam was', 'Eli was'], 'One: was. More than one: were. <b>the boys were, the jam was, Eli was</b>.', { hint: 'One, or more than one?' }),
    W('Who\'s right?', 'Now Shmuli and Eli ___ glad.', ['Avi', 'Shmuli and Eli is glad.'], ['Dovid', 'Shmuli and Eli are glad.'], 1, 'Two boys, now: <b>are</b>.', { hint: 'How many boys?', pay: 'Dovid got it!' })
  ],
  levels: ['Level 1: one or more?', 'Level 2: pick the word', 'Level 3: build it right'],
  L1: [
    So('One or more than one? Sort.', OM, [['the tooth', 0], ['the boys', 1], ['Eli and Abba', 1], ['the toast', 0]], 'One: <b>the tooth, the toast</b>. More: <b>the boys, Eli and Abba</b>.'),
    So('Now or before? Sort.', NB, [['is', 0], ['was', 1], ['are', 0], ['were', 1]], 'Now: <b>is, are</b>. Before: <b>was, were</b>.'),
    F('Tap every one that is right.', ['the cups are', 'the cups is', 'Hop is', 'Hop are', 'the plates are', 'the plate are'], ['the cups are', 'Hop is', 'the plates are'], 'One: is. More than one: are.'),
    F('Tap every one that is right.', ['Abba was', 'Abba were', 'the boys were', 'the boys was', 'the cup was', 'the cups was'], ['Abba was', 'the boys were', 'the cup was'], 'One: was. More than one: were.'),
    F('Tap every one that tells now.', ['the jam is', 'the jam was', 'the boys are', 'the boys were', 'Hop is', 'Hop was'], ['the jam is', 'the boys are', 'Hop is'], 'Now: <b>is, are</b>. Before: was, were.'),
    F('Tap every one that is right.', ['Eli and Shmuli are', 'Eli and Shmuli is', 'Abba and Eli were', 'Abba and Eli was', 'Hop and Pita are', 'Hop and Pita is'], ['Eli and Shmuli are', 'Abba and Eli were', 'Hop and Pita are'], 'Two names joined by and: more than one. <b>are, were</b>.')
  ],
  L2: [
    P('Which word fits?', 'Now the tooth ___ loose.', ['is', 'are', 'were'], 0, 'One tooth, now: <b>is</b>.'),
    P('Which word fits?', 'Yesterday the boys ___ sad.', ['was', 'is', 'were'], 2, 'More than one, before: <b>were</b>.'),
    P('Which word fits?', 'Now Abba and Eli ___ at the table.', ['is', 'are', 'was'], 1, 'Two names, now: <b>are</b>.'),
    P('Which word fits?', 'Last night the toast ___ on the plate.', ['were', 'are', 'was'], 2, 'One toast, before: <b>was</b>.'),
    W('Who\'s right?', 'Yesterday Eli ___ under the table.', ['Dovid', 'Eli were under the table.'], ['Naftali', 'Eli was under the table.'], 1, 'One boy, before: <b>was</b>.', { c: ['Avi', 'Eli is under the table.'] }),
    F('Tap every one that is right.', ['the teeth are', 'the teeth is', 'the tooth is', 'the tooth are', 'the jars were', 'the jar were'], ['the teeth are', 'the tooth is', 'the jars were'], 'Teeth means more than one, even with no -s! <b>the teeth are, the tooth is, the jars were</b>.')
  ],
  L3: [
    B('Now the tooth is in the jam.', 'Build it. Pick the right word.', 'One tooth, now: <b>is</b>.', ['are'], { show: S('Now the tooth ___ in the jam.') }),
    B('Yesterday the boys were at the table.', 'Build it. Pick the right word.', 'More than one, before: <b>were</b>.', ['was'], { show: S('Yesterday the boys ___ at the table.') }),
    B('Eli and Abba are glad.', 'Build it. Pick the right word.', 'Two names, now: <b>are</b>.', ['is'], { show: S('Eli and Abba ___ glad.') }),
    B('Last night the toast was on the plate.', 'Build it. Pick the right word.', 'One toast, before: <b>was</b>.', ['were'], { show: S('Last night the toast ___ on the plate.') }),
    GR.spell('were', 'Spell the word.', 'Yesterday the boys ___ sad.', 'More than one, before: <b>were</b>.'),
    GR.spell('was', 'Spell the word.', 'Yesterday the tooth ___ loose.', 'One, before: <b>was</b>.')
  ],
  big: { label: 'Fix Shmuli\'s tooth story', pic: '/pics/g1-tooth-p5.webp', alt: 'Shmuli crawls under the table, Abba lifts the tablecloth and Eli peers into a cup, all searching for the tooth',
    lines: ['<b>Shmuli\'s tooth story:</b>', 'Yesterday my tooth were loose. Abba and Eli was at the table. Now the tooth are in a cup. We is glad!'],
    steps: [
      T('Yesterday my tooth were loose. Abba and Eli was at the table. Now the tooth are in a cup. We is glad!', ['were', 'was', 'are', 'is'], 'Four words are wrong. Tap them.', 'One or more? Now or before? Fix: <b>was, were, is, are</b>.', { pay: 'You found all four!' }),
      B('Yesterday my tooth was loose.', 'Fix it. Build it right.', 'One tooth, before: <b>was</b>.', ['were'], { from: 'Yesterday my tooth were loose.', to: 'Yesterday my tooth was loose.' }),
      B('Abba and Eli were at the table.', 'Fix it. Build it right.', 'Two names, before: <b>were</b>.', ['was'], { from: 'Abba and Eli was at the table.', to: 'Abba and Eli were at the table.' }),
      B('Now the tooth is in a cup.', 'Fix it. Build it right.', 'One tooth, now: <b>is</b>.', ['are'], { from: 'Now the tooth are in a cup.', to: 'Now the tooth is in a cup.' }),
      B('We are glad!', 'Fix it. Build it right.', '<b>We</b> means more than one, now: <b>are</b>.', ['is'], { from: 'We is glad!', to: 'We are glad!' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>The boys is glad.</b>',
    opts: ['Nothing is wrong.', 'The boys is more than one. It needs are.', 'It needs was: The boys was glad.'], right: 1,
    why: 'The boys: more than one, now. <b>The boys are glad.</b>', pay: 'The boys are!',
    fix: B('The boys are glad.', 'Fix it. Build it right.', 'More than one, now: <b>are</b>.', ['is']) },
  mixed: [
    F('Tap every verb that fits.', ['looked', 'looks', 'laughed', 'laughs', 'pointed', 'points'], ['looked', 'laughed', 'pointed'], 'Yesterday is over: <b>looked, laughed, pointed</b>.', { show: S('Yesterday Abba ___ at the tooth.') }),
    P('Which is right?', 'Tomorrow Shmuli ___ the tooth.', ['will shows', 'will show', 'will showed'], 1, 'After will, no -s, no -ed: <b>will show</b>.'),
    F('Tap every word that means more than one.', ['cups', 'cup', 'plates', 'plate', 'jars', 'jar'], ['cups', 'plates', 'jars'], 'More than one: <b>cups, plates, jars</b>.')
  ],
  check: [
    F('Tap every one that is right.', ['the boys are', 'the boys is', 'the jam is', 'the jam are', 'Abba is', 'Abba are'], ['the boys are', 'the jam is', 'Abba is'], 'One: is. More than one: are.'),
    So('Now or before? Sort.', NB, [['the tooth was', 1], ['the boys are', 0], ['Hop is', 0], ['the cups were', 1]], 'Now: <b>are, is</b>. Before: <b>was, were</b>.'),
    B('Yesterday Shmuli was at the table.', 'Build it. Pick the right word.', 'One boy, before: <b>was</b>.', ['were'], { show: S('Yesterday Shmuli ___ at the table.') }),
    W('Who\'s right?', 'Now the boys ___ glad.', ['Chaim', 'The boys is glad.'], ['Dovid', 'The boys are glad.'], 1, 'More than one, now: <b>are</b>.', { c: ['Avi', 'The boys was glad.'] }),
    P('Which word fits?', 'Last night Eli and Abba ___ sad.', ['was', 'were', 'are'], 1, 'Two names, before: <b>were</b>.'),
    F('Tap every one that is right.', ['Eli was', 'Eli were', 'the plates were', 'the plates was', 'the cup was', 'the cup were'], ['Eli was', 'the plates were', 'the cup was'], 'One: was. More than one: were.'),
    So('One or more than one? Sort.', OM, [['the teeth', 1], ['the toast', 0], ['Eli and Shmuli', 1], ['Abba', 0]], 'One: <b>the toast, Abba</b>. More: <b>the teeth, Eli and Shmuli</b>.'),
    B('Now the cups are on the table.', 'Build it. Pick the right word.', 'More than one, now: <b>are</b>.', ['is'], { show: S('Now the cups ___ on the table.') }),
    P('Which word fits?', 'Now the jam ___ red.', ['are', 'is', 'were'], 1, 'The jam is one thing, now: <b>is</b>.'),
    GR.spell('are', 'Spell the word.', 'Now the boys ___ glad.', 'More than one, now: <b>are</b>.'),
    F('Tap every one that is right.', ['Hop and Pita are', 'Hop and Pita is', 'the tooth is', 'the tooth are', 'the boys were', 'the boys was'], ['Hop and Pita are', 'the tooth is', 'the boys were'], 'One: is, was. More than one: are, were.'),
    W('Who\'s right?', 'Yesterday the plates ___ on the table.', ['Avi', 'The plates was on the table.'], ['Naftali', 'The plates were on the table.'], 1, 'More than one, before: <b>were</b>.', { c: ['Chaim', 'The plates is on the table.'] })
  ],
  done: { say: 'I can use is, are, was and were!', pic: '/pics/g1-tooth-p8.webp', alt: 'Shmuli grins with a gap in his front teeth and holds up the tiny tooth while Eli and Abba laugh',
    made: 'Shmuli\'s tooth story you fixed', home: 'Say one with is and one with are: The cup is red. The cups are red.' }
});
