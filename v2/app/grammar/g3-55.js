/* v2/app/grammar/g3-55.js: Grammar Level 3, Lesson 55: Object pronouns (GRAM.L03.41).
   SOURCE: skill and order from her Grade 3 grammar book (lessons 69-71, Object Pronouns; Pronoun Usage; Subject and Object
   Pronouns). Our own sentences.
   The rules taught: after the action, and after to, with, for, at, on, use an object pronoun: me, you, him, it, us, them.
   With two (Dov and me), take away the other name to test it: Abba gave me a box, not Abba gave I a box.
   Break-tested: 'It is I' and 'taller than me' are never used; you and it are the same as doers and after the action, so they are
   never a choice; after 'and' a polite 'me and Dov' is still right English, so it is in alt, never a wrong choice; she, her left out.
   Two-right test: every blank names who it is in a note and offers ONE object pronoun with two doer pronouns (he, they, we, I),
   which are wrong English after the action. Two doer blanks (___ fixed the tent) keep him looking at where the blank is.
   Who's right?: Chaim (we), Binyamin (L2), Dovid (check).
   Builds on: Level 3, Lesson 54 (subject pronouns). Engine: gr-unit.js. Story: the campout (g2-camp). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var FT = 'Which pronoun fits?', TO = 'Tap every object pronoun.', UP = 'Use a pronoun. Build it.', FX = 'Fix it. Build it.', RT = 'Which one is right? Who\'s right?';
var BINS = ['subject pronoun', 'object pronoun', 'noun'];
GRU({
  id: 'gr-g3-55', code: 'GRAM.L03.41', game: { game: 'switch-yard', skill: 'GRAM.L03.41' },
  alt: {
    'Abba helped Shmuli and me.': ['Abba helped me and Shmuli.'],
    'Dov asked Shmuli and me to camp.': ['Dov asked me and Shmuli to camp.'],
    'Abba made cupcakes for Dov and me.': ['Abba made cupcakes for me and Dov.'],
    'Abba thanked Dov and me.': ['Abba thanked me and Dov.']
  },
  skill: 'I can use an object pronoun after the action.',
  builds: 'Level 3, Lesson 54: subject pronouns',
  photos: [['/pics/g2-camp-c1p4.webp', 'Abba winks and hands the boys a box of homemade cupcakes as Shmuli and Dov cheer'], ['/pics/g2-camp-c2p1.webp', 'Eli giggles under a flopped tent while Dov and Shmuli hold up the poles'], ['/pics/g2-camp-c2p3.webp', 'Dov, Eli and Shmuli eat cupcakes by flashlight inside the glowing tent']],
  hook: { label: 'The campout', title: 'Me, or <em>I</em>?',
    pic: '/pics/g2-camp-c1p1.webp', alt: 'At the front door Dov, with a backpack and a sleeping mat, tells Shmuli about his campout plan',
    pair: [{ text: 'Dov asked <b>I</b> to come.' }, { text: 'Dov asked <b>me</b> to come.' }], point: 'After the action: me, not I.',
    lines: ['<b>Dov had a plan: a campout!</b>', 'He asked <b>me</b> to come.', 'Today: object pronouns.'] },
  hookb: P(FT, S('Dov asked ___ to come. (Shmuli)'), ['him', 'they', 'he'], 0, 'After the action: Dov asked <b>him</b> to come.', { pay: 'Him!' }),
  warm: [
    P(FT, S('___ packed a bag. (Shmuli)'), ['Them', 'Him', 'He'], 2, 'Shmuli does it: <b>He</b> packed a bag.'),
    P('Which pronoun is singular?', '', ['us', 'me', 'they'], 1, '<b>Me</b> is one.')
  ],
  teach: [
    { label: 'after the action', title: 'After the action: <em>him</em>.', text: 'Dov waved. Shmuli saw him.',
      steps: [['The action: <b>saw</b>.', [4], 'hA'], ['After it: <b>him</b>, an object pronoun.', [5], 'hD']],
      end: 'Object pronouns: me, you, him, it, us, them.' },
    { label: 'after for', title: 'After to, with or for.', text: 'Abba made cupcakes for us.',
      steps: [['The little word: <b>for</b>.', [3], 'hA'], ['After it: <b>us</b>, not we.', [4], 'hD']],
      end: 'After to, with, for or at: me, him, us, them.' },
    { label: 'two names', title: 'Dov and me', text: 'Abba gave Dov and me a box.',
      steps: [['Two after the action: <b>Dov and me</b>.', [2, 3, 4], 'hA'], ['Take away Dov: <b>Abba gave me a box.</b>', [0, 1, 4, 5, 6], 'hD']],
      end: 'Not sure? Take away the other name. Gave me, not gave I.' }
  ],
  we: [
    P(FT, S('Abba gave ___ a box. (the boys)'), ['we', 'they', 'them'], 2, 'After the action: Abba gave <b>them</b> a box.', { hint: 'The boys get the box.' }),
    W(RT, S('Shmuli tells what Abba did.'), ['Chaim', 'Abba helped Dov and me. Take away Dov: helped me.'], ['Naftali', 'Abba helped Dov and I. I sounds nice.'], 0, 'Take away Dov: <b>Abba helped me.</b> So: Abba helped Dov and me.', { c: ['Avi', 'Abba helped Dov and we. Dov and we are two.'], hint: 'Take away Dov. Read what is left.', pay: 'Chaim got it!' }),
    T('They called me. I called them.', ['me', 'them'], TO, 'After the action: <b>me</b> and <b>them</b>. They and I are doers.', { hint: 'Find the ones after called.' }),
    B('The tent fell on him.', UP, 'After on: <b>The tent fell on him.</b>', ['he'], { show: S('The tent fell on <b>Eli</b>.'), hint: 'After on: him.' })
  ],
  levels: ['Level 1: find the object pronoun', 'Level 2: pick the object pronoun', 'Level 3: build it'],
  L1: [
    T('He helped us. We thanked him.', ['us', 'him'], TO, 'After the action: <b>us</b> and <b>him</b>.'),
    So('Sort the words.', BINS, [['they', 0], ['them', 1], ['tent', 2], ['he', 0], ['him', 1], ['Eli', 2]], 'Subject: <b>they, he</b>. Object: <b>them, him</b>. Nouns: <b>tent, Eli</b>.'),
    P('Which one is an object pronoun?', '', ['us', 'I', 'we'], 0, '<b>Us</b> comes after the action.'),
    T('Abba gave me a box for them.', ['me', 'them'], TO, 'After gave: <b>me</b>. After for: <b>them</b>.'),
    P('Which one is an object pronoun?', '', ['he', 'him', 'they'], 1, '<b>Him</b> comes after the action.'),
    P('Which one is NOT an object pronoun?', '', ['we', 'them', 'me'], 0, '<b>We</b> is a doer. Me and them come after the action.')
  ],
  L2: [
    P(FT, S('Dov called ___. (Shmuli)'), ['they', 'he', 'him'], 2, 'After called: <b>him</b>.'),
    P(FT, S('Abba made cupcakes for ___. (Eli and me)'), ['we', 'us', 'they'], 1, 'After for: <b>us</b>.'),
    P(FT, S('Eli sat with ___. (Dov and Shmuli)'), ['he', 'they', 'them'], 2, 'After with: <b>them</b>.'),
    W(RT, S('Eli tells what Abba gave.'), ['Yehuda', 'Abba gave Shmuli and I a box. I is polite.'], ['Binyamin', 'Abba gave Shmuli and me a box. Take away Shmuli: gave me.'], 1, 'Take away Shmuli: <b>gave me a box</b>.', { c: ['Dovid', 'Abba gave Shmuli and we a box. We is two.'], pay: 'Binyamin got it!' }),
    P(FT, S('Dov held ___ up. (the poles)'), ['them', 'it', 'they'], 0, 'The poles are more than one, after held: <b>them</b>.'),
    P(FT, S('___ fixed the tent. (Dov\'s Abba)'), ['Him', 'He', 'Them'], 1, 'He does the action: <b>He</b> fixed the tent.')
  ],
  L3: [
    B('Abba gave them a box.', UP, 'After gave: <b>Abba gave them a box.</b>', ['they'], { show: S('Abba gave <b>the boys</b> a box.') }),
    B('Dov waved at me.', FX, 'After at: <b>Dov waved at me.</b>', ['I'], { show: fixit('Dov waved at I.') }),
    B('The tent fell on us.', FX, 'After on: <b>The tent fell on us.</b>', ['we'], { show: fixit('The tent fell on we.') }),
    B('Abba helped Shmuli and me.', FX, 'Take away Shmuli: helped me. <b>Abba helped Shmuli and me.</b>', ['I'], { show: fixit('Abba helped Shmuli and I.') }),
    B('Eli slept near them.', UP, 'After near: <b>Eli slept near them.</b>', ['they'], { show: S('Eli slept near <b>Dov and Shmuli</b>.') }),
    B('Dov woke him.', UP, 'After woke: <b>Dov woke him.</b>', ['he'], { show: S('Dov woke <b>Shmuli</b>.') })
  ],
  big: { label: 'The campout note', pic: '/pics/g2-camp-c2p3.webp', alt: 'Dov, Eli and Shmuli eat cupcakes by flashlight inside the glowing tent',
    lines: ['<b>Eli wrote about the campout.</b>', 'Four pronouns after the action are wrong. Fix them.'],
    steps: [
      T('Dov asked Shmuli and I to camp. Abba gave we cupcakes. The tent fell on me. Dov\'s Abba helped they. Dov woke he at sunrise.', ['I', 'we', 'they', 'he'], 'Tap the 4 wrong pronouns.', 'Wrong: <b>I, we, they, he</b>. Each comes after the action.', { mark: 'fix', pay: 'All four!' }),
      B('Dov asked Shmuli and me to camp.', 'Fix it.', 'Take away Shmuli: asked me. <b>Dov asked Shmuli and me to camp.</b>', ['I'], { from: 'Dov asked Shmuli and I to camp.', to: 'Dov asked Shmuli and me to camp.' }),
      B('Abba gave us cupcakes.', 'Fix it.', 'After gave: <b>Abba gave us cupcakes.</b>', ['we'], { from: 'Abba gave we cupcakes.', to: 'Abba gave us cupcakes.' }),
      B('Dov\'s Abba helped them.', 'Fix it.', 'After helped: <b>Dov\'s Abba helped them.</b>', ['they'], { from: 'Dov\'s Abba helped they.', to: 'Dov\'s Abba helped them.' }),
      B('Dov woke him at sunrise.', 'Fix it.', 'After woke: <b>Dov woke him at sunrise.</b>', ['he'], { from: 'Dov woke he at sunrise.', to: 'Dov woke him at sunrise.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote about the cupcakes. What went wrong?', wrote: 'Abba made cupcakes for Dov and <b>I</b>.',
    opts: ['Take away Dov: for me. Use me.', 'Cupcakes needs a capital.', 'It needs a comma after Abba.'], right: 0,
    why: 'Take away Dov: for me. <b>Abba made cupcakes for Dov and me.</b>', pay: 'Me!',
    fix: B('Abba made cupcakes for Dov and me.', FX, 'Take away Dov: for me. <b>Abba made cupcakes for Dov and me.</b>', ['I'], { show: fixit('Abba made cupcakes for Dov and I.') }) },
  mixed: [
    P(FT, S('___ ate a cupcake. (Eli)'), ['He', 'Them', 'Him'], 0, 'Eli does it: <b>He</b> ate a cupcake.'),
    P('Which pronoun is plural?', '', ['I', 'him', 'they'], 2, '<b>They</b> is more than one.'),
    P('Which one is right?', '', ['Dov and i ran.', 'Dov and I ran.', 'Dov and me ran.'], 1, 'I is a capital, and I is a doer: <b>Dov and I ran.</b>'),
    P(FT, S('Abba hugged ___. (Eli)'), ['they', 'he', 'him'], 2, 'After hugged: <b>him</b>.')
  ],
  check: [
    T('We saw them. They saw us.', ['them', 'us'], TO, 'After saw: <b>them</b> and <b>us</b>.'),
    P(FT, S('Dov gave ___ a flashlight. (Shmuli)'), ['him', 'they', 'he'], 0, 'After gave: <b>him</b>.'),
    B('Abba called them.', UP, 'After called: <b>Abba called them.</b>', ['they'], { show: S('Abba called <b>the boys</b>.') }),
    P(FT, S('Eli slept next to ___. (Dov and me)'), ['we', 'us', 'they'], 1, 'After to: <b>us</b>.'),
    W(RT, S('Shmuli tells what Dov did.'), ['Avi', 'Dov woke Eli and I. I is polite.'], ['Dovid', 'Dov woke Eli and me. Take away Eli: woke me.'], 1, 'Take away Eli: <b>Dov woke me.</b> So: Dov woke Eli and me.', { c: ['Naftali', 'Dov woke Eli and we. We is two.'] }),
    So('Sort the words.', BINS, [['we', 0], ['us', 1], ['lantern', 2], ['I', 0], ['me', 1], ['Shmuli', 2]], 'Subject: <b>we, I</b>. Object: <b>us, me</b>. Nouns: <b>lantern, Shmuli</b>.'),
    P('Which one is an object pronoun?', '', ['them', 'he', 'they'], 0, '<b>Them</b> comes after the action.'),
    B('The lantern shone on us.', FX, 'After on: <b>The lantern shone on us.</b>', ['we'], { show: fixit('The lantern shone on we.') }),
    P(FT, S('___ watched the sun. (Dov and Shmuli)'), ['Us', 'Them', 'They'], 2, 'They do the action: <b>They</b> watched the sun.'),
    B('Abba thanked Dov and me.', FX, 'Take away Dov: thanked me. <b>Abba thanked Dov and me.</b>', ['I'], { show: fixit('Abba thanked Dov and I.') }),
    T('Hop sat with them. Eli saw it.', ['them', 'it'], TO, 'After with: <b>them</b>. After saw: <b>it</b>.'),
    P(FT, S('The sun shone on ___. (the boys)'), ['they', 'them', 'he'], 1, 'After on: <b>them</b>.')
  ],
  done: { say: 'I can use object pronouns!', pic: '/pics/g2-camp-c3p3.webp', alt: 'Shmuli and Dov sit on a hill and watch the sun rise over red-roofed houses',
    made: 'The campout note', home: 'Say who helped you today. Use me or us.' }
});
