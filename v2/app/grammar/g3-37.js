/* v2/app/grammar/g3-37.js: Grammar Level 3, Lesson 37: Agreement with future-tense verbs (GRAM.L03.28).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 44). Our own sentences.
   The rules taught (one point a screen): (1) will is the same for one or more (Dov will pack; the boys will pack); (2) after will, the
   verb has no -s (will pack, not will packs); (3) after will, no -ed either: will and the plain verb.
   Break-tested: shall is left out; won't (contractions, Lesson 42) is left out; I, you, he and she wait for the pronoun lessons (we only
   in a plan line, never as a choice); a plural subject beside a later cue with the plain present ("Tomorrow the boys camp") is right
   English (MISTAKES 61), so it is never a choice; irregular pasts (slept, woke) are never a choice; "wills" stands only as a wrong fix.
   Two-right test: each "Is it right?" sentence has one mistake or none, and its three answers name the three cases; every blank has a
   later cue; builds have no time word and no two names or nouns that swap and stay true; the decoy is the -s form of the same verb, and
   the ask says "Use will".
   Who's right?: Dovid (we), Eli (L2), Chaim (check).
   Builds on: Level 3, Lesson 36 (future-tense verbs). Engine: gr-unit.js. Story: Dov's campout plan (g2-camp pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WF = 'Which verb fits?', TW = 'Tap the verb that is wrong.', BU = 'Build it. Use will.', IR = 'Is it right?';
var ISR = ['Yes, it is right.', 'No. Take off the s.', 'No. Take off the -ed.'], BINS = ['Right', 'Take off the s', 'Take off the -ed'];
var WHEN = ['It already happened.', 'It happens now.', 'It will happen.'];
GRU({
  id: 'gr-g3-37', shufPicks: true, code: 'GRAM.L03.28', game: { game: 'switch-yard', skill: 'GRAM.L03.28' },
  alt: { 'The boys will wake at sunrise.': ['At sunrise the boys will wake.'], 'Hop will nap in the tent.': ['In the tent Hop will nap.'] },
  skill: 'I can use will with the plain verb.',
  builds: 'Level 3, Lesson 36: future-tense verbs',
  photos: [['/pics/g2-camp-c1p1.webp', 'At Shmuli\'s front door, Dov with a backpack and rolled sleeping mat tells Shmuli about his campout plan'], ['/pics/g2-camp-c1p3.webp', 'Shmuli kneels by a blue backpack and packs a flashlight and a green sleeping bag while Eli hugs his blanket'], ['/pics/g2-camp-c2p1.webp', 'Eli is stuck giggling under a flopped tent while Dov and Shmuli hold up the poles in the backyard']],
  hook: { label: 'The campout plan', title: 'Will and the <em>plain</em> verb.',
    pic: '/pics/g2-camp-cover.webp', alt: 'Shmuli, Eli and Dov lie in a glowing orange tent at dusk holding cupcakes, with a lantern hanging above and Hop at the tent door',
    pair: [{ text: 'Dov <b>will packs</b> a bag.' }, { text: 'Dov <b>will pack</b> a bag.' }], point: 'After will, the plain verb: will pack.',
    lines: ['<b>Dov has a plan.</b>', 'A campout in the yard!', 'Today: will and the plain verb.'] },
  hookb: P('Which one is right?', sh('Soon Dov ___ the tent. (carry)'), ['will carries', 'will carry', 'will carried'], 1, 'After will, the plain verb: <b>will carry</b>.', { pay: 'Will carry!' }),
  warm: [
    P('Which verb fits?', sh('Tomorrow Eli ___ his blanket.'), ['will hug', 'hugged', 'hug'], 0, 'Tomorrow is later: <b>will hug</b>.'),
    P('Which verb matches? (every day)', sh('Dov and Shmuli ___ cupcakes.'), ['eat', 'eats', 'eating'], 0, 'Two boys joined with and: <b>eat</b>.')
  ],
  teach: [
    { label: 'one or more', title: 'Will is the <em>same</em> for all.', vs: 'Dov will pack.', text: 'The boys will pack.',
      steps: [['One boy: will. More boys: will.', [2], 'hA'], ['Will never gets an s.', [2], 'hB']],
      end: 'Will is the same for one boy or for many.' },
    { label: 'no s', title: 'After will: <em>no s</em>.', vs: 'Dov packs.', text: 'Dov will pack.',
      steps: [['Will comes first.', [1], 'hA'], ['So pack has no s.', [2], 'hB']],
      end: 'After will, the verb has no s. Not will packs.' },
    { label: 'no -ed', title: 'After will: <em>no -ed</em>.', vs: 'Dov packed.', text: 'Dov will pack the tent.',
      steps: [['Will: it is later.', [1], 'hA'], ['So no -ed: will pack.', [2], 'hB']],
      end: 'After will, the plain verb. No s and no -ed.' }
  ],
  we: [
    P(WF, sh('Tomorrow the boys ___ the mat.'), ['will fold', 'will folds', 'folds'], 0, 'After will, the plain verb: <b>will fold</b>.', { hint: 'Look right after will.' }),
    W('Which verb fits? Who\'s right?', sh('Soon Shmuli ___ the bag. (zip)'), ['Dovid', 'Will zip. After will, no s.'], ['Chaim', 'Will zips. Shmuli is one boy.'], 0, 'After will, the plain verb: <b>Shmuli will zip the bag.</b>', { c: ['Naftali', 'Will zipped. Add -ed.'], hint: 'What comes right after will?', pay: 'Dovid is right!' }),
    So('Fix the verb after will.', BINS, [['will pack', 0], ['will packs', 1], ['will packed', 2], ['will nap', 0], ['will naps', 1], ['will napped', 2]], 'Right: will pack, will nap. Take off the s: will packs, will naps. Take off -ed: will packed, will napped.', { hint: 'After will: no s and no -ed.' }),
    T('Dov will packs a bag. Eli will hug Hop.', ['packs'], TW, '<b>Packs</b> is wrong: will pack. Will hug is right.', { hint: 'Look right after each will.' })
  ],
  levels: ['Level 1: find the mistake', 'Level 2: pick the verb', 'Level 3: build and fix'],
  L1: [
    T('Shmuli will packs the flashlight.', ['packs'], TW, '<b>Packs</b>: after will, no s. Will pack.'),
    So('Fix the verb after will.', BINS, [['will camp', 0], ['will camps', 1], ['will camped', 2], ['will help', 0], ['will helps', 1], ['will helped', 2]], 'Right: will camp, will help. Take off the s: will camps, will helps. Take off -ed: will camped, will helped.'),
    T('Abba will bakes cupcakes. Dov will bring a mat.', ['bakes'], TW, '<b>Bakes</b> is wrong: will bake. Will bring is right.'),
    P(IR, sh('The boys will sleep in the tent.'), ISR, 0, 'Will, then the plain verb: <b>it is right</b>.'),
    T('Eli will hugged Hop. Dov will laugh.', ['hugged'], TW, '<b>Hugged</b> is wrong: will hug. Will laugh is right.'),
    P(IR, sh('Dov will wakes at sunrise.'), ISR, 1, 'After will, no s: <b>Dov will wake</b>.')
  ],
  L2: [
    P(WF, sh('Next week Dov ___ a tent.'), ['will pitch', 'will pitches', 'will pitched'], 0, 'After will, the plain verb: <b>will pitch</b>.'),
    P(WF, sh('Soon the boys ___ cupcakes.'), ['will munch', 'will munches', 'will munched'], 0, 'After will, the plain verb: <b>will munch</b>.'),
    W('Which verb fits? Who\'s right?', sh('Tomorrow Shmuli ___ at sunrise. (wake)'), ['Avi', 'Will wakes. Shmuli is one boy.'], ['Eli', 'Will wake. After will, no s.'], 1, 'After will, no s: <b>Shmuli will wake at sunrise.</b>', { c: ['Dovid', 'Will waked. Add -d.'], pay: 'Eli is right!' }),
    P(IR, sh('Eli will napped by the tent.'), ISR, 2, 'After will, no -ed: <b>Eli will nap</b>.'),
    P(WF, sh('Tomorrow Abba ___ the poles.'), ['will lift', 'will lifts', 'will lifted'], 0, 'After will, the plain verb: <b>will lift</b>.'),
    P('Which one is right?', '', ['Shmuli will pack.', 'Shmuli will packs.', 'Shmuli will packed.'], 0, 'After will, the plain verb: <b>Shmuli will pack.</b>')
  ],
  L3: [
    B('Dov will pack a bag.', BU, 'Will, then the plain verb: <b>Dov will pack a bag.</b>', ['packs'], { show: sh('Dov ___ a bag. (pack)') }),
    B('The boys will fold the mat.', BU, 'Will, then fold: <b>The boys will fold the mat.</b>', ['folds'], { show: sh('The boys ___ the mat. (fold)') }),
    P('Fix it. Which one is right?', fixit('Abba will bakes cupcakes.'), ['Abba will bake cupcakes.', 'Abba will baked cupcakes.', 'Abba wills bake cupcakes.'], 0, 'After will, no s: <b>will bake</b>.'),
    B('Eli will hug his blanket.', BU, 'Will, then hug: <b>Eli will hug his blanket.</b>', ['hugs'], { show: sh('Eli ___ his blanket. (hug)') }),
    P('Fix it. Which one is right?', fixit('Dov will waked at sunrise.'), ['Dov will wake at sunrise.', 'Dov will wakes at sunrise.', 'Dov wills wake at sunrise.'], 0, 'After will, no -d: <b>will wake</b>.'),
    B('Shmuli will zip the tent.', BU, 'Will, then zip: <b>Shmuli will zip the tent.</b>', ['zips'], { show: sh('Shmuli ___ the tent. (zip)') })
  ],
  big: { label: 'Fix Dov\'s campout plan', pic: '/pics/g2-camp-c1p3.webp', alt: 'Shmuli kneels by a blue backpack and packs a flashlight and a green sleeping bag while Eli hugs his blanket',
    lines: ['<b>Dov wrote the campout plan.</b>', 'Fix every verb after will.'],
    steps: [
      T('Dov will packs the tent. Eli will bring a quilt. Abba will baked cupcakes.', ['packs', 'baked'], 'Tap the 2 verbs that are wrong.', '<b>Packs</b> and <b>baked</b>. After will: pack, bake.', { pay: 'Both!' }),
      B('Dov will pack the tent.', 'Fix the verb after will.', 'No s: <b>Dov will pack the tent.</b>', ['packs'], { from: 'Dov will packs the tent.', to: 'Dov will pack the tent.' }),
      B('Abba will bake cupcakes.', 'Fix the verb after will.', 'No -ed: <b>Abba will bake cupcakes.</b>', ['baked'], { from: 'Abba will baked cupcakes.', to: 'Abba will bake cupcakes.' }),
      B('The boys will wake at sunrise.', 'Fix the verb after will.', 'No s: <b>The boys will wake at sunrise.</b>', ['wakes'], { from: 'The boys will wakes at sunrise.', to: 'The boys will wake at sunrise.' }),
      B('Hop will nap in the tent.', 'Fix the verb after will.', 'No -ed: <b>Hop will nap in the tent.</b>', ['napped'], { from: 'Hop will napped in the tent.', to: 'Hop will nap in the tent.' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this line. What went wrong?', wrote: 'Eli <b>will packs</b> his quilt.',
    opts: ['After will, no s: will pack.', 'Eli is one boy, so packs is right.', 'Quilt needs a capital.'], right: 0,
    why: 'Will comes first, so the plain verb: <b>Eli will pack his quilt.</b>', pay: 'Will pack!',
    fix: B('Eli will pack his quilt.', 'Fix it. After will, no s.', 'No s: <b>Eli will pack his quilt.</b>', ['packs'], { show: fixit('Eli will packs his quilt.') }) },
  mixed: [
    P('When does it happen?', sh('Dov will bring a mat.'), WHEN, 2, '<b>Will bring</b>: it will happen.'),
    P('Which past verb is spelled right?', sh('Yesterday the tent ___ over. (flop)'), ['floped', 'flopped', 'flopd'], 1, 'Short o, one p: <b>flopped</b>.'),
    P('Which one is written right?', '', ['Dov lives on Elm St.', 'Dov lives on Elm st.', 'Dov lives on Elm St'], 0, 'A capital and a period: <b>St.</b>'),
    P('Which time is written right?', '<p class="spsent">We wake at <b>six fifteen</b>.</p>', ['615', '6:15', '6;15'], 1, 'The hour, a colon, the minutes: <b>6:15</b>.')
  ],
  check: [
    P(WF, sh('Tomorrow Shmuli ___ the bag.'), ['will zip', 'will zips', 'zipped'], 0, 'After will, the plain verb: <b>will zip</b>.'),
    T('Abba will lifts the pole.', ['lifts'], TW, '<b>Lifts</b>: after will, no s. Will lift.'),
    P(IR, sh('The boys will eat cupcakes.'), ISR, 0, 'Will, then the plain verb: <b>it is right</b>.'),
    B('Dov will light the lantern.', BU, 'Will, then light: <b>Dov will light the lantern.</b>', ['lights'], { show: sh('Dov ___ the lantern. (light)') }),
    W('Which verb fits? Who\'s right?', sh('Soon Abba ___ a pole. (fix)'), ['Naftali', 'Will fixes. Abba is one.'], ['Avi', 'Will fixed. Add -ed.'], 2, 'After will, the plain verb: <b>Abba will fix a pole.</b>', { c: ['Chaim', 'Will fix. After will, the plain verb.'] }),
    So('Fix the verb after will.', BINS, [['will hug', 0], ['will hugs', 1], ['will hugged', 2]], 'Right: will hug. Take off the s: will hugs. Take off -ed: will hugged.'),
    P(IR, sh('Eli will sleeps in the tent.'), ISR, 1, 'After will, no s: <b>Eli will sleep</b>.'),
    P(WF, sh('Next week the boys ___ out.'), ['will camp', 'will camps', 'camps'], 0, 'After will, the plain verb: <b>will camp</b>.'),
    P('Fix it. Which one is right?', fixit('Hop will hopped in the yard.'), ['Hop will hop in the yard.', 'Hop will hops in the yard.', 'Hop wills hop in the yard.'], 0, 'After will, no -ed: <b>will hop</b>.'),
    P(IR, sh('Shmuli will packed the flashlight.'), ISR, 2, 'After will, no -ed: <b>Shmuli will pack</b>.'),
    B('The boys will watch the sunrise.', BU, 'Will, then watch: <b>The boys will watch the sunrise.</b>', ['watches'], { show: sh('The boys ___ the sunrise. (watch)') }),
    P('Which one is right?', '', ['Eli will nap.', 'Eli will naps.', 'Eli will napped.'], 0, 'After will, the plain verb: <b>Eli will nap.</b>')
  ],
  done: { say: 'I can use will with the plain verb!', pic: '/pics/g2-camp-c2p3.webp', alt: 'Inside the glowing tent at dusk, Dov, Eli and Shmuli sit on a blanket laughing and eating cupcakes by flashlight while Hop nibbles the crumbs',
    made: 'Dov\'s campout plan', home: 'Tell your family a plan. Use will and the plain verb.' }
});
