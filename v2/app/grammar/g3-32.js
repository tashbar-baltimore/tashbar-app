/* v2/app/grammar/g3-32.js: Grammar Level 3, Lesson 32: Present-tense verbs (GRAM.L03.24).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 38). Our own sentences.
   The rules taught (one point a screen): (1) a present-tense verb tells what happens now or every day; (2) one person or thing
   (Pita, Zeidy, the boy) adds -s: Pita rolls; (3) more than one (the boys, Eli and Shmuli) adds nothing: the boys roll;
   (4) a verb that ends in s, x, ch or sh adds -es: Zeidy washes, Eli fixes.
   Break-tested: I and you take no -s (I run, you run): pronouns are Lesson 51, so no I, you, he or they subject anywhere; go/do (goes,
   does), y to ies (cries, carries) and have/has, is/are are left out; "now" never sits beside a plain verb when an is + -ing form could be
   a choice (MISTAKES 61): choices are only the -s form, the plain form and a bare -ing form (never right alone).
   Two-right test: no past or future form is ever a choice next to an "every day" cue (a past habit, 'Every day Pita rolled', is right
   English); the "which one tells about now or every day" picks set one present sentence against a past and a will sentence; every sort card
   is a subject + the verb in brackets, and each subject is plainly one or more than one; builds keep the time cue out of the tiles
   (no "every day" tiles that could move), and their decoys are the wrong form only.
   Builds on: Level 3, Lesson 30 (action verbs). Engine: gr-unit.js. Story: Pita in the Mud (g1-pita pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var FIT = 'Which word fits? (every day)', NOW = 'Which one tells about every day?', TN = 'Tap the 2 verbs that tell about now.';
var BINS = ['Add -s', 'Add -es', 'Add nothing'], BU = 'Build it. It happens every day.';
GRU({
  id: 'gr-g3-32', shufPicks: true, code: 'GRAM.L03.24', game: { game: 'switch-yard', skill: 'GRAM.L03.24' },
  alt: {},
  skill: 'I can use present-tense verbs.',
  builds: 'Level 3, Lesson 30: action verbs',
  photos: [['/pics/g1-pita-p2.webp', 'Pita rolls on her back in the mud with a big grin and mud flying'], ['/pics/g1-pita-p4.webp', 'Shmuli and Eli pull hard on Pita\'s red rope while Pita sits still in the mud'], ['/pics/g1-pita-p5.webp', 'Eli holds up a purple fig while Pita looks up eagerly and Zeidy laughs']],
  hook: { label: 'Pita in the mud', title: 'One, or more than one?',
    pic: '/pics/g1-pita-cover.webp', alt: 'Pita the donkey sits happily in a mud puddle while Zeidy, Shmuli and Eli laugh at the fence',
    pair: [{ text: 'Pita <b>rolls</b> in the mud.' }, { text: 'The boys <b>roll</b> in the mud.' }], point: 'One donkey: rolls, with an s. More than one: roll, with no s.',
    lines: ['<b>Pita rolls in the mud every day.</b>', 'Why does rolls have an s?', 'Today: verbs that tell about now.'] },
  hookb: P(FIT, sh('Pita ___ in the mud.'), ['sit', 'sits', 'sitting'], 1, 'One donkey: <b>Pita sits</b>.', { pay: 'Sits!' }),
  warm: [
    P('Which word is the action verb?', sh('Zeidy fixed the gate.'), ['Zeidy', 'gate', 'fixed'], 2, '<b>Fixed</b> tells what Zeidy did.'),
    P('Which word is the action verb?', sh('Eli hopes for rain.'), ['hopes', 'Eli', 'rain'], 0, '<b>Hopes</b> is an action in Eli\'s head.')
  ],
  teach: [
    { label: 'now', title: 'It happens <em>now</em> or <em>every day</em>.', vs: 'Pita rolled in the mud.', text: 'Pita rolls in the mud.',
      steps: [['Rolls: it happens now, or every day.', [1], 'hA'], ['This is the present tense.', []]],
      end: 'A present-tense verb tells what happens now or every day.' },
    { label: 'one', title: 'One? Add <em>-s</em>.', text: 'Zeidy laughs at Pita.',
      steps: [['Zeidy is one man.', [0], 'hA'], ['So the verb gets an s: laughs.', [1], 'hB']],
      end: 'One person or thing: the verb adds -s.' },
    { label: 'more than one', title: 'More than one? <em>No s</em>.', vs: 'Shmuli pulls.', text: 'Shmuli and Eli pull.',
      steps: [['Shmuli and Eli: two boys.', [0, 1, 2], 'hA'], ['So the verb has no s: pull.', [3], 'hB']],
      end: 'More than one: the verb adds nothing.' },
    { label: 'add -es', title: 'Ends in s, x, ch, sh? Add <em>-es</em>.', text: 'Zeidy washes the boots.',
      steps: [['Wash ends in sh.', [1], 'hA'], ['So one man washes, with -es.', [1], 'hB']],
      end: 'If the verb ends in s, x, ch or sh, add -es: washes, fixes, catches.' }
  ],
  we: [
    P(FIT, sh('The boys ___ the rope.'), ['pull', 'pulls', 'pulling'], 0, 'Two boys, more than one: <b>The boys pull</b>.', { hint: 'One, or more than one?' }),
    W('Which word fits? Who\'s right?', sh('Zeidy ___ the gate. (every day)'), ['Avi', 'Fixs. One man, so add s.'], ['Chaim', 'Fixes. Fix ends in x, so add -es.'], 1, 'Fix ends in x: <b>Zeidy fixes the gate.</b>', { c: ['Naftali', 'Fix. Zeidy is one man.'], hint: 'What does fix end with?', pay: 'Chaim is right!' }),
    So('What does the verb need?', BINS, [['Pita ___ (roll)', 0], ['Zeidy ___ (wash)', 1], ['The boys ___ (roll)', 2], ['Hop ___ (jump)', 0], ['Eli ___ (fix)', 1], ['Two boys ___ (jump)', 2]], 'One: -s (Pita rolls, Hop jumps). Ends in sh or x: -es (washes, fixes). More than one: nothing (the boys roll).', { hint: 'One or more? Does it end in s, x, ch or sh?' }),
    T('Pita sat in the mud. Now Eli pulls. Shmuli pushes.', ['pulls', 'pushes'], TN, '<b>Pulls</b> and <b>pushes</b> tell about now. Sat tells about before.', { hint: 'Which ones happen now?' })
  ],
  levels: ['Level 1: now, one or more', 'Level 2: -s, -es or nothing', 'Level 3: build and fix'],
  L1: [
    P(NOW, '', ['Pita rolled in the mud.', 'Pita rolls in the mud.', 'Pita will roll in the mud.'], 1, '<b>Rolls</b> tells about now and every day.'),
    P(FIT, sh('Hop ___ on the hay.'), ['hops', 'hop', 'hopping'], 0, 'One bunny: <b>Hop hops</b>.'),
    T('Zeidy sat down. Now Shmuli feeds Pita. Eli helps.', ['feeds', 'helps'], TN, '<b>Feeds</b> and <b>helps</b> tell about now.'),
    P(FIT, sh('Shmuli and Eli ___ hard.'), ['tugs', 'tugging', 'tug'], 2, 'Two boys: <b>Shmuli and Eli tug</b>.'),
    P(NOW, '', ['Zeidy will laugh.', 'Zeidy laughed.', 'Zeidy laughs.'], 2, '<b>Laughs</b> tells about now and every day.'),
    P(FIT, sh('The donkey ___ the hay.'), ['eats', 'eat', 'eating'], 0, 'One donkey: <b>The donkey eats</b>.')
  ],
  L2: [
    P(FIT, sh('Abba ___ the dishes.'), ['washs', 'washes', 'wash'], 1, 'Wash ends in sh: <b>Abba washes</b>.'),
    So('What does the verb need?', BINS, [['Eli ___ (catch)', 1], ['The donkeys ___ (sit)', 2], ['Zeidy ___ (sit)', 0], ['Abba ___ (pass)', 1]], 'Ends in ch or s: -es (catches, passes). One: -s (sits). More than one: nothing (the donkeys sit).'),
    W('Which word fits? Who\'s right?', sh('The boys ___ the fig. (every day)'), ['Dovid', 'Share. More than one boy, so no s.'], ['Naftali', 'Shares. Every day needs an s.'], 0, 'More than one boy: <b>The boys share the fig.</b>', { c: ['Avi', 'Sharing. It is happening now.'] }),
    P(FIT, sh('Pita ___ the fig.'), ['grab', 'grabs', 'grabbing'], 1, 'One donkey: <b>Pita grabs</b>.'),
    P(FIT, sh('Eli ___ the ball.'), ['catches', 'catchs', 'catch'], 0, 'Catch ends in ch: <b>Eli catches</b>.'),
    P(FIT, sh('Two bunnies ___ in the hay.'), ['hide', 'hides', 'hiding'], 0, 'More than one: <b>Two bunnies hide</b>.')
  ],
  L3: [
    B('Pita rolls in the mud.', BU, 'One donkey: <b>rolls</b>.', ['roll'], { show: sh('Pita ___ in the mud. (roll)') }),
    B('The boys pull the rope.', BU, 'More than one: <b>pull</b>.', ['pulls'], { show: sh('The boys ___ the rope. (pull)') }),
    P('Fix it. Which one is right?', fixit('Zeidy wash his boots.'), ['Zeidy washs his boots.', 'Zeidy washes his boots.', 'Zeidy washing his boots.'], 1, 'Wash ends in sh: <b>Zeidy washes</b>.'),
    B('Eli fixes the gate.', BU, 'Fix ends in x: <b>fixes</b>.', ['fixs'], { show: sh('Eli ___ the gate. (fix)') }),
    P('Fix it. Which one is right?', fixit('Shmuli and Eli runs home.'), ['Shmuli and Eli run home.', 'Shmuli and Eli running home.', 'Shmuli and Eli runes home.'], 0, 'Two boys: <b>run</b>, no s.'),
    B('Hop hides in a pot.', BU, 'One bunny: <b>hides</b>.', ['hide'], { show: sh('Hop ___ in a pot. (hide)') })
  ],
  big: { label: 'Fix Eli\'s Pita page', pic: '/pics/g1-pita-p6.webp', alt: 'Pita leaps out of the mud toward Eli and his fig, splashing mud on a surprised Shmuli',
    lines: ['<b>Eli wrote what happens every day.</b>', 'Some verbs are wrong. Fix them.'],
    steps: [
      T('Pita sat in the mud. Now Zeidy fixes the gate. Eli brings a fig.', ['fixes', 'brings'], TN, '<b>Fixes</b> and <b>brings</b>. Sat tells about before.', { pay: 'Both!' }),
      B('Pita rolls in the mud.', 'Fix the verb. Pita is one donkey.', 'One donkey: <b>rolls</b>.', ['roll'], { from: 'Pita roll in the mud.', to: 'Pita rolls in the mud.' }),
      B('The boys pull the rope.', 'Fix the verb. The boys are more than one.', 'More than one: <b>pull</b>.', ['pulls'], { from: 'The boys pulls the rope.', to: 'The boys pull the rope.' }),
      B('Zeidy washes his boots.', 'Fix the verb. Wash ends in sh.', 'Wash ends in sh: <b>washes</b>.', ['washs'], { from: 'Zeidy washs his boots.', to: 'Zeidy washes his boots.' }),
      B('Eli brings a fig.', 'Fix the verb. Eli is one boy.', 'One boy: <b>brings</b>.', ['bring'], { from: 'Eli bring a fig.', to: 'Eli brings a fig.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this line. What went wrong?', wrote: 'The boys <b>pulls</b> the rope.',
    opts: ['The boys are more than one: no s.', 'It needs -es: pulles.', 'Pull needs a capital.'], right: 0,
    why: 'More than one boy, so the verb adds nothing: <b>The boys pull the rope.</b>', pay: 'Right!',
    fix: B('The boys pull the rope.', 'Fix it. More than one boy.', 'More than one: <b>pull</b>.', ['pulls'], { show: fixit('The boys pulls the rope.') }) },
  mixed: [
    P('Which time is written right?', '<p class="spsent">It is <b>five thirty</b>.</p>', ['530', '5:30', '5;30'], 1, 'The hour, a colon, the minutes: <b>5:30</b>.'),
    P('Which word is the action verb?', sh('Eli climbed the fence.'), ['climbed', 'Eli', 'fence'], 0, '<b>Climbed</b> tells what Eli did.'),
    P('Which one is written right?', '', ['Zeidy said, “Pita is muddy!”', 'Zeidy said “Pita is muddy!”', 'Zeidy said, “pita is muddy!”'], 0, 'A comma, a capital, and the ! inside: <b>Zeidy said, “Pita is muddy!”</b>'),
    P('Where does the mark go? (two boys)', sh('the boys boots'), ['boy\'s', 'boys\'', 'no mark'], 1, 'Two boys: <b>boys\'</b>.')
  ],
  check: [
    P(FIT, sh('Pita ___ in the mud.'), ['sit', 'sitting', 'sits'], 2, 'One donkey: <b>Pita sits</b>.'),
    P(NOW, '', ['Eli pulls the rope.', 'Eli pulled the rope.', 'Eli will pull the rope.'], 0, '<b>Pulls</b> tells about now and every day.'),
    P(FIT, sh('The boys ___ Pita.'), ['feeds', 'feed', 'feeding'], 1, 'More than one: <b>The boys feed</b>.'),
    So('What does the verb need?', BINS, [['Zeidy ___ (fix)', 1], ['Hop ___ (sleep)', 0], ['The boys ___ (sleep)', 2]], 'Ends in x: -es (fixes). One: -s (sleeps). More than one: nothing (sleep).'),
    W('Which word fits? Who\'s right?', sh('Abba ___ the plates. (every day)'), ['Naftali', 'Wash. Abba is one man.'], ['Dovid', 'Washs. One man, so add s.'], 2, 'Wash ends in sh: <b>Abba washes the plates.</b>', { c: ['Avi', 'Washes. Wash ends in sh, so -es.'] }),
    T('Pita ran away. Now Zeidy calls. Eli waves.', ['calls', 'waves'], TN, '<b>Calls</b> and <b>waves</b> tell about now.'),
    P(FIT, sh('Shmuli and Eli ___ the gate.'), ['opens', 'open', 'opening'], 1, 'Two boys: <b>open</b>, no s.'),
    B('Eli catches the fig.', BU, 'Catch ends in ch: <b>catches</b>.', ['catchs'], { show: sh('Eli ___ the fig. (catch)') }),
    P(FIT, sh('Zeidy ___ the hay.'), ['bringing', 'bring', 'brings'], 2, 'One man: <b>Zeidy brings</b>.'),
    P('Fix it. Which one is right?', fixit('Hop hop on the hay.'), ['Hop hops on the hay.', 'Hop hopping on the hay.', 'Hop hopes on the hay.'], 0, 'One bunny: <b>hops</b>.'),
    P(FIT, sh('Two donkeys ___ in the mud.'), ['rolls', 'roll', 'rolling'], 1, 'More than one: <b>roll</b>, no s.'),
    P(NOW, '', ['Pita jumped out.', 'Pita will jump out.', 'Pita jumps out.'], 2, '<b>Jumps</b> tells about now and every day.')
  ],
  done: { say: 'I can use present-tense verbs!', pic: '/pics/g1-pita-p8.webp', alt: 'Pita eats the fig while Shmuli, covered in mud, laughs with Eli and Zeidy',
    made: 'Eli\'s Pita page', home: 'Tell your family three things you do every day.' }
});
