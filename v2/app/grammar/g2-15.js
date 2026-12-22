/* v2/app/grammar/g2-15.js: Grammar Level 2, Lesson 15: Present-tense verbs, -s with one (GRAM.L02.14).
   SOURCE: skill and order from her grammar books (Grade 2 map row 14). Our own sentences (her rule).
   The rule taught: for something happening now, when the subject is one person, animal or thing (he, it, Eli, the snow),
   the verb gets -s (Hop sniffs). More than one, or I or you: no -s (the boys sniff, I sniff, you sniff).
   Checked against common verbs: only verbs that simply add -s are used (no verbs ending in s, x, z, ch, sh or y, and no be, have, do or go),
   so the rule as taught holds for every item. Every blank says "(now)" so a past form is never a second answer.
   Builds on: Lesson 14, action verbs. Engine: gr-unit.js. Story: the snowman and the plum nose (g1-snow). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var SN = ['Verb gets -s', 'No -s'];   /* rule 12: no 2-choice verb picks: he taps every verb that fits (3 of 6) or every doer that fits (3 of 6) */
GRU({
  id: 'gr-g2-15', code: 'GRAM.L02.14',
  skill: 'I can make the verb match: one gets -s, more than one gets no -s.',
  builds: 'Lesson 14: action verbs',
  photos: [['/pics/g1-snow-p3.webp', 'Shmuli and Eli set a black hat on a snowman'], ['/pics/g1-snow-p5.webp', 'Shmuli presses a round purple plum onto the snowman as a nose while Eli laughs'], ['/pics/g1-snow-p8.webp', 'Hop the bunny sits on the snowman\'s face like a nose while Shmuli and Eli laugh']],
  hook: { label: 'Now!', title: 'Verbs for now.',
    pic: '/pics/g1-snow-p3.webp', alt: 'Shmuli and Eli in knitted hats reach up to set a black hat on a snowman',
    pair: [{ text: 'Eli <b>builds</b>.' }, { text: 'The boys <b>build</b>.' }], point: 'One boy: the verb gets -s. Two boys: no -s.',
    lines: ['<b>Eli builds.</b> One boy: the verb gets -s.', '<b>The boys build.</b> Two boys: no -s.', 'Today: verbs for <b>now</b>.'] },
  hookb: P('Which sounds right?', '', ['Hop sniff the plum.', 'Hop sniffs the plum.', 'Hop and Eli sniffs the plum.'], 1, 'One bunny, now: <b>Hop sniffs</b>.', { pay: 'Sniff, sniff!' }),
  warm: [
    T('Eli rolled the snow and patted it.', ['rolled', 'patted'], 'Tap the two action verbs.', 'What did Eli do? He <b>rolled</b> and <b>patted</b>.'),
    So('Sort: action verb or not?', ['Action verb', 'Not an action verb'], [['shivered', 0], ['mitten', 1], ['waved', 0], ['cold', 1]], 'Action verbs: <b>shivered, waved</b>.')
  ],
  teach: [
    { label: 'one does it', title: 'One does it now? Add <em>-s</em>.', text: 'Hop sniffs the plum.',
      steps: [['One bunny: <b>Hop</b>.', [0], 'hA'], ['He does it now: <b>sniffs</b>.', [1], 'hD'], ['One, now: the verb gets <b>-s</b>.', []]],
      end: 'One person, animal or thing, now: the verb gets -s.' },
    { label: 'more than one', title: 'More than one? <em>No</em> -s.', text: 'The boys roll a big ball.',
      steps: [['<b>The boys</b>: more than one.', [0, 1], 'hA'], ['<b>Roll</b>: no -s on the verb!', [2], 'hD'], ['The s is on <b>boys</b>, not on the verb.', [1], 'hB']],
      end: 'More than one: no -s on the verb.' },
    { label: 'I and you', title: 'With <em>I</em> and <em>you</em>: no -s.', text: 'I build and you push.',
      steps: [['<b>I build</b>. No -s.', [0, 1], 'hA'], ['<b>You push</b>. No -s.', [3, 4], 'hB'], ['Only one person or thing (not I or you) gets -s.', []]],
      end: 'I and you: no -s. One other person or thing: -s.' }
  ],
  we: [
    F('Tap every verb that fits.', ['sniffs', 'sniff', 'eat', 'eats', 'holds', 'hold'], ['sniffs', 'eats', 'holds'], 'One bunny, now: the verb gets -s. <b>sniffs, eats, holds</b>.', { show: S('Hop ___ the plum. (now)'), hint: 'One or more than one?' }),
    So('Does the verb get -s? Sort.', SN, [['Eli', 0], ['The boys', 1], ['Hop', 0], ['I', 1]], 'One (not I): <b>Eli, Hop</b> get -s. <b>The boys</b> and <b>I</b>: no -s.', { hint: 'Is it one? Is it I?' }),
    B('Shmuli rolls the ball.', 'Build it. Pick the right verb.', 'One boy, now: <b>rolls</b>.', ['roll'], { show: S('Shmuli ___ the ball. (now)'), hint: 'One boy or more?' }),
    W('Who\'s right?', 'The boys ___ in the snow. (now)', ['Avi', 'The boys jumps.'], ['Naftali', 'The boys jump.'], 1, 'More than one boy: no -s. <b>The boys jump.</b>', { hint: 'One boy or more?', pay: 'Naftali got it!' })
  ],
  levels: ['Level 1: one or more?', 'Level 2: pick the verb', 'Level 3: build it right'],
  L1: [
    So('Does the verb get -s? Sort.', SN, [['Abba', 0], ['We', 1], ['The snowman', 0], ['You', 1]], 'One: <b>Abba, the snowman</b> get -s. <b>We, you</b>: no -s.'),
    So('Does the verb get -s? Sort.', SN, [['They', 1], ['Zeidy', 0], ['Two boys', 1], ['It', 0]], 'One: <b>Zeidy, it</b> get -s. <b>They, two boys</b>: no -s.'),
    So('Does the verb get -s? Sort.', SN, [['Hop', 0], ['Eli and I', 1], ['The bunny', 0], ['The hats', 1]], 'One: <b>Hop, the bunny</b> get -s. <b>Eli and I, the hats</b>: no -s.'),
    F('Who fits? Tap every one.', ['I', 'Hop', 'the boys', 'Zeidy', 'we', 'the snowman'], ['Hop', 'Zeidy', 'the snowman'], '<b>Jumps</b> has -s, so one fits, but not I or you: <b>Hop, Zeidy, the snowman</b>.', { show: S('___ jumps in the snow. (now)') }),
    F('Who fits? Tap every one.', ['Shmuli', 'the boys', 'I', 'Hop', 'we', 'Abba'], ['the boys', 'I', 'we'], '<b>Build</b> has no -s: more than one, or I, or you. <b>the boys, I, we</b>.', { show: S('___ build a snowman. (now)') }),
    F('Who fits? Tap every one.', ['Shmuli and Eli', 'Avi', 'they', 'Zeidy', 'you', 'Hop'], ['Avi', 'Zeidy', 'Hop'], '<b>Runs</b> has -s, so one fits, but not I or you: <b>Avi, Zeidy, Hop</b>.', { show: S('___ runs to the door. (now)') })
  ],
  L2: [
    F('Tap every verb that fits.', ['hold', 'holds', 'wants', 'want', 'pick', 'picks'], ['hold', 'want', 'pick'], 'Two of us: no -s. <b>hold, want, pick</b>.', { show: S('Eli and I ___ a plum. (now)') }),
    F('Tap every verb that fits.', ['builds', 'build', 'pat', 'pats', 'see', 'sees'], ['build', 'pat', 'see'], 'More than one: no -s. <b>build, pat, see</b>.', { show: S('The boys ___ the snowman. (now)') }),
    F('Tap every verb that fits.', ['jumps', 'jump', 'play', 'plays', 'sits', 'sit'], ['jump', 'play', 'sit'], 'With <b>I</b>: no -s. <b>jump, play, sit</b>.', { show: S('I ___ in the snow. (now)') }),
    F('Tap every verb that fits.', ['fall', 'falls', 'melts', 'melt', 'sits', 'sit'], ['falls', 'melts', 'sits'], 'One thing, the snow: the verb gets -s. <b>falls, melts, sits</b>.', { show: S('The snow ___ on the hill. (now)') }),
    F('Tap every verb that fits.', ['set', 'sets', 'puts', 'put', 'place', 'places'], ['set', 'put', 'place'], 'With <b>you</b>: no -s. <b>set, put, place</b>.', { show: S('You ___ the hat on top. (now)') }),
    F('Tap every verb that fits.', ['eat', 'eats', 'washes', 'wash', 'cut', 'cuts'], ['eat', 'wash', 'cut'], 'More than one: no -s. <b>eat, wash, cut</b>.', { show: S('The boys ___ the plums. (now)') })
  ],
  L3: [
    B('Shmuli stacks the snow.', 'Build it. Pick the right verb.', 'One boy, now: <b>stacks</b>.', ['stack'], { show: S('Shmuli ___ the snow. (now)') }),
    B('The boys run inside.', 'Build it. Pick the right verb.', 'More than one: no -s. <b>run</b>.', ['runs'], { show: S('The boys ___ inside. (now)') }),
    B('I want a hot drink.', 'Build it. Pick the right verb.', 'With <b>I</b>: no -s. <b>want</b>.', ['wants'], { show: S('I ___ a hot drink. (now)') }),
    B('Hop hides in the snow.', 'Build it. Pick the right verb.', 'One bunny, now: <b>hides</b>.', ['hide'], { show: S('Hop ___ in the snow. (now)') }),
    B('We pat the snowman.', 'Build it. Pick the right verb.', 'With <b>we</b>: no -s. <b>pat</b>.', ['pats'], { show: S('We ___ the snowman. (now)') }),
    B('The snowman melts.', 'Build it. Pick the right verb.', 'One snowman, now: <b>melts</b>.', ['melt'], { show: S('The snowman ___. (now)') })
  ],
  big: { label: 'Fix Eli\'s snow story', pic: '/pics/g1-snow-p5.webp', alt: 'Shmuli presses a round purple plum onto the snowman as a nose while Eli laughs',
    lines: ['<b>Eli\'s snow story:</b>', 'Snow fall. Shmuli build a snowman. We puts on a plum nose. Hop eat it!'],
    steps: [
      T('Snow fall. Shmuli build a snowman. We puts on a plum nose. Hop eat it!', ['fall', 'build', 'puts', 'eat'], 'Four verbs are wrong. Tap them.', 'Fix: <b>falls, builds, put, eats</b>.', { pay: 'You found all four!' }),
      B('Snow falls.', 'Fix it. Build it right.', 'One thing, snow, now: <b>falls</b>.', ['fall'], { from: 'Snow fall.', to: 'Snow falls.' }),
      B('Shmuli builds a snowman.', 'Fix it. Build it right.', 'One boy, now: <b>builds</b>.', ['build'], { from: 'Shmuli build a snowman.', to: 'Shmuli builds a snowman.' }),
      B('We put on a plum nose.', 'Fix it. Build it right.', 'With <b>we</b>: no -s. <b>put</b>.', ['puts'], { from: 'We puts on a plum nose.', to: 'We put on a plum nose.' }),
      B('Hop eats it!', 'Fix it. Build it right.', 'One bunny, now: <b>eats</b>.', ['eat'], { from: 'Hop eat it!', to: 'Hop eats it!' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>I jumps in the snow.</b>',
    opts: ['Nothing is wrong.', 'He needs -es: I jumpes.', 'With I, no -s: I jump.'], right: 2,
    why: 'With <b>I</b>, the verb gets no -s: <b>I jump</b>.', pay: 'I jump!',
    fix: B('I jump in the snow.', 'Fix it. Build it right.', 'With <b>I</b>: no -s.', ['jumps']) },
  mixed: [
    P('Which word is the action verb?', '<b>Eli patted the snowman.</b>', ['snowman', 'patted', 'Eli'], 1, 'What did Eli do? He <b>patted</b>.'),
    P('Which list is written right?', '', ['hats, coats, and scarves', 'hats coats, and scarves', 'hats, coats and, scarves'], 0, 'A comma after each thing but the last: <b>hats, coats, and scarves</b>.'),
    P('Which word needs a mark?', '<b>Shmulis mittens are wet.</b>', ['mittens', 'Shmulis', 'wet'], 1, "The mittens belong to Shmuli: <b>Shmuli's</b>.")
  ],
  check: [
    So('Does the verb get -s? Sort.', SN, [['Eli', 0], ['The boys', 1], ['Hop', 0], ['You', 1]], 'One: <b>Eli, Hop</b> get -s. <b>The boys, you</b>: no -s.'),
    F('Tap every verb that fits.', ['opens', 'open', 'shut', 'shuts', 'locks', 'lock'], ['opens', 'shuts', 'locks'], 'One person, now: the verb gets -s. <b>opens, shuts, locks</b>.', { show: S('Zeidy ___ the door. (now)') }),
    F('Tap every verb that fits.', ['rolls', 'roll', 'push', 'pushes', 'kicks', 'kick'], ['roll', 'push', 'kick'], 'With <b>we</b>: no -s. <b>roll, push, kick</b>.', { show: S('We ___ a big ball. (now)') }),
    F('Tap every verb that fits.', ['dig', 'digs', 'hops', 'hop', 'nap', 'naps'], ['digs', 'hops', 'naps'], 'One bunny: the verb gets -s. <b>digs, hops, naps</b>.', { show: S('Hop ___ in the snow. (now)') }),
    B('Eli points at the snowman.', 'Build it. Pick the right verb.', 'One boy, now: <b>points</b>.', ['point'], { show: S('Eli ___ at the snowman. (now)') }),
    W('Who\'s right?', 'I ___ my hat. (now)', ['Dovid', 'I finds my hat.'], ['Avi', 'I find my hat.'], 1, 'With <b>I</b>: no -s. <b>I find my hat.</b>', { c: ['Naftali', 'I findes my hat.'] }),
    F('Who fits? Tap every one.', ['the boys', 'Hop', 'we', 'Eli', 'I', 'Abba'], ['the boys', 'we', 'I'], '<b>Eat</b> has no -s: more than one, or I, or you. <b>the boys, we, I</b>.', { show: S('___ eat the plums. (now)') }),
    B('The boys shiver.', 'Build it. Pick the right verb.', 'More than one: no -s. <b>shiver</b>.', ['shivers'], { show: S('The boys ___. (now)') }),
    F('Tap every verb that fits.', ['want', 'wants', 'eats', 'eat', 'get', 'gets'], ['want', 'eat', 'get'], 'With <b>you</b>: no -s. <b>want, eat, get</b>.', { show: S('You ___ the plum. (now)') }),
    So('Does the verb get -s? Sort.', SN, [['Abba and I', 1], ['Abba', 0], ['We', 1], ['It', 0]], 'One: <b>Abba, it</b> get -s. <b>Abba and I, we</b>: no -s.'),
    B('The bunny sits still.', 'Build it. Pick the right verb.', 'One bunny, now: <b>sits</b>.', ['sit'], { show: S('The bunny ___ still. (now)') }),
    F('Tap every verb that fits.', ['laughs', 'laugh', 'sing', 'sings', 'clap', 'claps'], ['laugh', 'sing', 'clap'], 'Two boys: no -s. <b>laugh, sing, clap</b>.', { show: S('Shmuli and Eli ___. (now)') })
  ],
  done: { say: 'I can make the verb match!', pic: '/pics/g1-snow-p8.webp', alt: 'Hop the bunny sits on the snowman\'s face like a nose while Shmuli and Eli laugh',
    made: 'The snow story you fixed', home: 'Tell what each person at home does now: Abba reads. I help.' }
});
