/* v2/app/grammar/g3-56.js: Grammar Level 3, Lesson 56: Pronoun-verb agreement (GRAM.L03.42).
   SOURCE: skill and order from her Grade 3 grammar book (lessons 72-73, Pronoun-Verb Agreement; the second, a review, goes to
   the game). Our own sentences.
   The rules taught: in a sentence about now, he and it take an action word that ends in -s (He hears. It creaks.).
   I, you, we and they take no -s (They hear.). Is and has go with he and it; are and have go with you, we and they.
   Break-tested: I is one but takes no -s, so I and you are named in the rule; verbs that add -es (watch, fix, go) or change y (fly)
   are never used; read, put, cut, hit are never used (the same word is the past, so 'Every night he read' is right);
   Two-right test: every choice set is NOW forms only: the plain word, the -s word, the -ing word (He climbing is wrong without is);
   no past form is ever a choice, so a blank with no time word still has one answer. Find cards are whole sentences.
   Who's right?: Dovid (we), Binyamin (L2), Yehuda (check).
   Builds on: Level 3, Lesson 54 (subject pronouns). Engine: gr-unit.js. Story: Bear on the Stairs (g2-bear). Seat 3L. */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WF = 'Which word fits?', RS = 'Which one is right?', TR = 'Tap every sentence that is right.', RT = 'Which one is right? Who\'s right?', BE = ['is', 'are', 'am'];
GRU({
  id: 'gr-g3-56', code: 'GRAM.L03.42', game: { game: 'switch-yard', skill: 'GRAM.L03.42' },
  skill: 'I can match the verb to the pronoun.',
  builds: 'Level 3, Lesson 54: subject pronouns',
  photos: [['/pics/g2-bear-c1p1.webp', 'Eli lies awake in bed with a pear on the night table while Shmuli sleeps'], ['/pics/g2-bear-c2p3.webp', 'At the banister Shmuli holds the pear out toward the dark stairs as Eli peeks from behind him'], ['/pics/g2-bear-c3p1.webp', 'Abba in his robe holds a giant teddy bear in the hall as Shmuli and Eli stare']],
  hook: { label: 'Bear on the Stairs', title: 'Climb, or <em>climbs</em>?',
    pic: '/pics/g2-bear-c2p1.webp', alt: 'On the dim stairs a big furry brown shape climbs up as Shmuli and Eli stare from the doorway',
    pair: [{ text: 'It <b>climb</b> the stairs.' }, { text: 'It <b>climbs</b> the stairs.' }], point: 'He or it, now: the action word ends in -s.',
    lines: ['<b>Something is on the stairs!</b>', '<b>It climbs</b> up slowly.', 'Today: the action word that matches.'] },
  hookb: P(RS, '', ['It climbs up the stairs.', 'It climb up the stairs.', 'They climbs up the stairs.'], 0, 'It: the action word ends in -s. <b>It climbs</b> up the stairs.', { pay: 'Climbs!' }),
  warm: [
    P('Which pronoun fits?', S('Abba called ___. (Eli)'), ['they', 'he', 'him'], 2, 'After called: <b>him</b>.'),
    P('Which pronoun fits?', S('___ woke up. (Eli)'), ['Him', 'He', 'Them'], 1, 'Eli does it: <b>He</b> woke up.')
  ],
  teach: [
    { label: 'add -s', title: 'He or it: add -s.', text: 'Eli hears a creak. He sits up.',
      steps: [['One boy, now: <b>He sits</b>.', [5, 6], 'hA'], ['The action word ends in -s.', [6], 'hD']],
      end: 'He or it, now: the action word ends in -s.' },
    { label: 'no -s', title: 'They, we: no -s.', text: 'They peek out. We peek too.',
      steps: [['<b>They peek</b>: no -s.', [0, 1], 'hA'], ['<b>We peek</b>: no -s.', [4, 5], 'hB']],
      end: 'With I, you, we and they: no -s.' },
    { label: 'is and has', title: 'Words that change', text: 'He is up. He has a pear.',
      steps: [['He: <b>is</b>.', [1], 'hA'], ['He: <b>has</b>.', [5], 'hB']],
      end: 'I am. He or it: is and has. You, we, they: are and have.' }
  ],
  we: [
    P(RS, '', ['We opens the door.', 'You opens the door.', 'He opens the door.'], 2, 'He: the action word ends in -s. <b>He opens</b> the door.', { hint: 'He is one. Add -s.' }),
    W(RT, S('Eli and Shmuli peek out.'), ['Dovid', 'They peek out. They is more than one: no -s.'], ['Avi', 'They peeks out. Peeks has the -s.'], 0, 'With they: no -s. <b>They peek out.</b>', { c: ['Naftali', 'They peeking out. It is now.'], hint: 'They: no -s.', pay: 'Dovid got it!' }),
    F(TR, ['He hides.', 'He hide.', 'They hide.', 'They hides.', 'It creaks.'], ['He hides.', 'They hide.', 'It creaks.'], 'Right: <b>He hides. They hide. It creaks.</b> He hide and They hides do not match.', { hint: 'He and it: -s. They: no -s.' }),
    B('He hugs the bear.', 'Use he. Build it.', 'He: <b>He hugs the bear.</b>', ['hug'], { show: S('<b>They</b> hug the bear.'), hint: 'He: add -s.' })
  ],
  levels: ['Level 1: -s or no -s?', 'Level 2: is, are, has, have', 'Level 3: build it'],
  L1: [
    P(RS, '', ['They stare at the stairs.', 'They stares at the stairs.', 'He stare at the stairs.'], 0, 'They: no -s. <b>They stare</b> at the stairs.'),
    P(RS, '', ['I creaks on the step.', 'It creaks on the step.', 'They creaks on the step.'], 1, 'It: -s. <b>It creaks</b> on the step.'),
    F(TR, ['We wait.', 'We waits.', 'I hear it.', 'It shake.', 'He shakes.'], ['We wait.', 'I hear it.', 'He shakes.'], 'Right: <b>We wait. I hear it. He shakes.</b>'),
    P(RS, '', ['I hold the pear.', 'I holds the pear.', 'He hold the pear.'], 0, 'I: no -s. <b>I hold</b> the pear.'),
    P(RS, '', ['We wakes Shmuli.', 'You wakes Shmuli.', 'He wakes Shmuli.'], 2, 'He: -s. <b>He wakes</b> Shmuli.'),
    P(RS, '', ['He jump up.', 'We jump up.', 'We jumps up.'], 1, 'We: no -s. <b>We jump</b> up.')
  ],
  L2: [
    P(WF, S('I ___ scared.'), BE, 2, 'I: <b>am</b>. I am scared.'),
    P(WF, S('They ___ in the hall.'), BE, 1, 'They: <b>are</b>. They are in the hall.'),
    P(RS, '', ['They has a big bear.', 'I has a big bear.', 'He has a big bear.'], 2, 'He: <b>has</b>. He has a big bear.'),
    W(RT, S('Eli and I have a pear.'), ['Avi', 'We has a pear. We is one group.'], ['Binyamin', 'We have a pear. With we: have.'], 1, 'With we: <b>have</b>. We have a pear.', { c: ['Yehuda', 'We haves a pear. Add -s.'], pay: 'Binyamin got it!' }),
    P(WF, S('It ___ soft.'), BE, 0, 'It: <b>is</b>. It is soft.'),
    P(WF, S('They ___ a quilt.'), ['have', 'haves', 'has'], 0, 'They: <b>have</b>. They have a quilt.')
  ],
  L3: [
    B('They laugh.', 'Use they. Build it.', 'They: no -s. <b>They laugh.</b>', ['laughs'], { show: S('<b>He</b> laughs.') }),
    B('He holds the bear.', 'Use he. Build it.', 'He: -s. <b>He holds the bear.</b>', ['hold'], { show: S('<b>They</b> hold the bear.') }),
    B('We are awake.', 'Use we. Build it.', 'We: are. <b>We are awake.</b>', ['is'], { show: S('<b>He</b> is awake.') }),
    B('It has a red bow.', 'Use it. Build it.', 'It: has. <b>It has a red bow.</b>', ['have'], { show: S('<b>They</b> have a red bow.') }),
    B('I peek out.', 'Use I. Build it.', 'I: no -s. <b>I peek out.</b>', ['peeks'], { show: S('<b>He</b> peeks out.') }),
    B('He sleeps.', 'Use he. Build it.', 'He: -s. <b>He sleeps.</b>', ['sleep'], { show: S('<b>They</b> sleep.') })
  ],
  big: { label: 'The night note', pic: '/pics/g2-bear-c3p1.webp', alt: 'Abba in his robe holds a giant teddy bear with a red bow in the hall as Shmuli and Eli stare',
    lines: ['<b>Eli wrote about the night.</b>', 'Four action words do not match. Fix them.'],
    steps: [
      T('I hears a creak. He wake up. It climb the stairs. We is scared. Then Abba comes in.', ['hears', 'wake', 'climb', 'is'], 'Tap the 4 wrong action words.', 'Wrong: <b>hears</b> (I), <b>wake</b> (he), <b>climb</b> (it), <b>is</b> (we).', { mark: 'fix', pay: 'All four!' }),
      B('I hear a creak.', 'Fix it.', 'I: no -s. <b>I hear a creak.</b>', ['hears'], { from: 'I hears a creak.', to: 'I hear a creak.' }),
      B('He wakes up.', 'Fix it.', 'He: -s. <b>He wakes up.</b>', ['wake'], { from: 'He wake up.', to: 'He wakes up.' }),
      B('It climbs the stairs.', 'Fix it.', 'It: -s. <b>It climbs the stairs.</b>', ['climb'], { from: 'It climb the stairs.', to: 'It climbs the stairs.' }),
      B('We are scared.', 'Fix it.', 'We: are. <b>We are scared.</b>', ['is'], { from: 'We is scared.', to: 'We are scared.' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote about the bear. What went wrong?', wrote: 'They <b>hugs</b> the bear.',
    opts: ['They: no -s. They hug.', 'Bear needs a capital.', 'It needs a comma after They.'], right: 0,
    why: 'With they: no -s. <b>They hug the bear.</b>', pay: 'Hug!',
    fix: B('They hug the bear.', 'Fix it. Build it.', 'They: no -s. <b>They hug the bear.</b>', ['hugs'], { show: fixit('They hugs the bear.') }) },
  mixed: [
    P('Which pronoun fits?', S('Abba hugged ___. (Eli and me)'), ['we', 'us', 'they'], 1, 'After hugged: <b>us</b>.'),
    P('Which pronoun is plural?', '', ['we', 'it', 'he'], 0, '<b>We</b> is more than one.'),
    P('Which pronoun matches?', S('The pear was big. ___ was sweet.'), ['They', 'He', 'It'], 2, 'A pear is a thing: <b>It</b> was sweet.'),
    P(RS, '', ['They hugs the bear.', 'He hugs the bear.', 'He hug the bear.'], 1, 'He: -s. <b>He hugs</b> the bear.')
  ],
  check: [
    F(TR, ['They yawn.', 'They yawns.', 'He yawns.', 'I yawns.', 'We yawn.'], ['They yawn.', 'He yawns.', 'We yawn.'], 'Right: <b>They yawn. He yawns. We yawn.</b>'),
    P(RS, '', ['We sits on the floor.', 'You sits on the floor.', 'It sits on the floor.'], 2, 'It: -s. <b>It sits</b> on the floor.'),
    B('We hear it.', 'Use we. Build it.', 'We: no -s. <b>We hear it.</b>', ['hears'], { show: S('<b>He</b> hears it.') }),
    P(WF, S('They ___ brave.'), BE, 1, 'They: <b>are</b>. They are brave.'),
    W(RT, S('Shmuli has a pear.'), ['Chaim', 'He have a pear. Have is right.'], ['Naftali', 'He haves a pear. Add -s.'], 2, 'He: <b>has</b>. He has a pear.', { c: ['Yehuda', 'He has a pear. With he: has.'] }),
    P(RS, '', ['I see the light.', 'I sees the light.', 'He see the light.'], 0, 'I: no -s. <b>I see</b> the light.'),
    B('He smiles.', 'Use he. Build it.', 'He: -s. <b>He smiles.</b>', ['smile'], { show: S('<b>They</b> smile.') }),
    P(WF, S('It ___ two round ears.'), ['have', 'has', 'am'], 1, 'It: <b>has</b>. It has two round ears.'),
    P(RS, '', ['We grin at Abba.', 'He grin at Abba.', 'It grin at Abba.'], 0, 'We: no -s. <b>We grin</b> at Abba.'),
    B('They are happy.', 'Use they. Build it.', 'They: are. <b>They are happy.</b>', ['is'], { show: S('<b>He</b> is happy.') }),
    P(RS, '', ['He stand in the hall.', 'They stands in the hall.', 'He stands in the hall.'], 2, 'He: -s. <b>He stands</b> in the hall.'),
    P(WF, S('You ___ funny.'), BE, 1, 'You: <b>are</b>. You are funny.')
  ],
  done: { say: 'I can match the verb to the pronoun!', pic: '/pics/g2-bear-c3p4.webp', alt: 'Shmuli puts the pear in the giant teddy bear\'s paws while Eli hugs the bear and Abba smiles',
    made: 'The night note', home: 'Tell what your family does at night. Use he and they.' }
});
