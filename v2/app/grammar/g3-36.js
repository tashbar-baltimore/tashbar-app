/* v2/app/grammar/g3-36.js: Grammar Level 3, Lesson 36: Future-tense verbs (GRAM.L03.27).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 43). Our own sentences.
   The rules taught (one point a screen): (1) a future-tense verb tells what will happen: will + the plain verb (will look);
   (2) the verb tells when: past (walked), present (walks), future (will walk); (3) tomorrow, soon and next week tell it is later: use will.
   Break-tested: "is going to look" is also future: never a choice; the plain present is right English for a plan beside a later cue
   ("Tomorrow the boys look in the shed", MISTAKES 61), so beside tomorrow / soon / next week a choice is never the plain present of a
   plural subject, and a one-subject blank offers the bare verb (Eli look: wrong) only where it can not be a plan; is + -ing is never a
   choice; irregular pasts (went, ate, came: Lesson 49) are never asked and never a choice; "will looks / will looked" are the next
   lesson's point and only stand as wrong choices here.
   Two-right test: every "when" pick has one time the verb shows; builds carry no time word (it could move: "... the pen tomorrow"),
   except the oops fix, whose moved order is in alt; no build has two names or two nouns that swap and stay true; the decoy is the
   past of the same verb, and the ask says "It will happen".
   Who's right?: Naftali (we), Shmuli (L2), Avi (check).
   Builds on: Level 3, Lesson 34 (past-tense verbs). Engine: gr-unit.js. Story: Where Is Pita? (g1-pita2 pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var FU = 'Which verb fits?', TF = 'Tap the 2 words of the future verb.', BU = 'Build it. It will happen.', WH = 'When does it happen?';
var WHEN = ['It already happened.', 'It happens now.', 'It will happen.'], BINS = ['Already happened', 'Happens now', 'Will happen'];
GRU({
  id: 'gr-g3-36', shufPicks: true, code: 'GRAM.L03.27', game: { game: 'switch-yard', skill: 'GRAM.L03.27' },
  alt: { 'Tomorrow Zeidy will fix the pen.': ['Zeidy will fix the pen tomorrow.'], 'The boys will wait by the shed.': ['By the shed the boys will wait.'], 'We will look in the shed.': ['In the shed we will look.'] },
  skill: 'I can write verbs that tell the future.',
  builds: 'Level 3, Lesson 34: past-tense verbs',
  photos: [['/pics/g1-pita2-p2.webp', 'Shmuli and Eli stand in a sunny meadow with their hands out, asking where Pita is, while Pita trots up behind them'], ['/pics/g1-pita2-p3.webp', 'Shmuli and Eli look into a brick shed full of tools, where Hop peeks out from a flower pot and Pita peeks around the corner'], ['/pics/g1-pita2-p6.webp', 'Eli reaches up to pick a ripe fig from a tree as Zeidy smiles and Pita licks his lips']],
  hook: { label: 'Where is Pita?', title: 'It will <em>happen</em>.',
    pic: '/pics/g1-pita2-p1.webp', alt: 'Zeidy holds a mug and strokes his beard beside an open pen full of straw, puzzled that it is empty, while Pita and Hop watch from the sides',
    pair: [{ text: 'Zeidy looked for Pita.' }, { text: 'Zeidy <b>will look</b> for Pita.' }], point: 'Will look: it has not happened yet.',
    lines: ['<b>Pita\'s pen is empty!</b>', 'Where will the boys look?', 'Today: verbs that tell the future.'] },
  hookb: P(FU, sh('Tomorrow Zeidy ___ the gate.'), ['will fix', 'fixed', 'will fixes'], 0, 'Tomorrow is later: <b>will fix</b>.', { pay: 'Will fix!' }),
  warm: [
    P('Which past verb is spelled right?', sh('Yesterday Pita ___ in the meadow. (trot)'), ['troted', 'trotted', 'trotd'], 1, 'Short o, one t: double it. <b>trotted</b>.'),
    P('Which verb matches? (every day)', sh('Pita ___ figs.'), ['eats', 'eat', 'eating'], 0, 'One donkey: <b>Pita eats</b>.')
  ],
  teach: [
    { label: 'will', title: 'Later? Use <em>will</em>.', vs: 'Now Eli looks.', text: 'Tomorrow Eli will look.',
      steps: [['Tomorrow: it has not happened yet.', [0], 'hA'], ['Will, then the plain verb: will look.', [2, 3], 'hB']],
      end: 'A future-tense verb tells what will happen. Use will and the plain verb.' },
    { label: 'past, now, later', title: 'The verb tells <em>when</em>.', text: 'Yesterday Pita walked. Today Pita walks. Tomorrow Pita will walk.',
      steps: [['Already happened: walked.', [2], 'hA'], ['Happens now: walks.', [6], 'hB'], ['Will happen: will walk.', [10, 11], 'hD']],
      end: 'Past, present, future: the verb tells when.' },
    { label: 'time words', title: 'Tomorrow, soon, <em>next week</em>.', text: 'Next week Zeidy will plant figs.',
      steps: [['Next week: it is later.', [0, 1], 'hA'], ['So the verb is will plant.', [3, 4], 'hB']],
      end: 'Tomorrow, soon, next week: they tell it is later. Use will.' }
  ],
  we: [
    P(FU, sh('Soon the boys ___ in the shed.'), ['will look', 'looked', 'will looked'], 0, 'Soon is later: <b>will look</b>.', { hint: 'Soon means later.' }),
    W('Which verb fits? Who\'s right?', sh('Tomorrow Eli ___ a fig. (pick)'), ['Avi', 'Picked. Verbs end in -ed.'], ['Naftali', 'Will pick. Tomorrow is later.'], 1, 'Tomorrow is later: <b>Eli will pick a fig.</b>', { c: ['Chaim', 'Pick. Just the verb.'], hint: 'Has it happened yet?', pay: 'Naftali is right!' }),
    So('When does it happen?', BINS, [['looked', 0], ['looks', 1], ['will look', 2], ['hopped', 0], ['hops', 1], ['will hop', 2]], 'Already: looked, hopped. Now: looks, hops. Will happen: will look, will hop.', { hint: 'Look for -ed and for will.' }),
    T('Yesterday Pita walked. Tomorrow Pita will walk home.', ['will', 'walk'], TF, '<b>Will walk</b> tells the future. Walked already happened.', { hint: 'Find will.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the verb', 'Level 3: build and fix'],
  L1: [
    T('Soon Zeidy will open the pen.', ['will', 'open'], TF, '<b>Will open</b> tells the future.'),
    P(WH, sh('Eli will pick a fig.'), WHEN, 2, '<b>Will pick</b>: it will happen.'),
    T('Pita munched hay. Next week Pita will munch figs.', ['will', 'munch'], TF, '<b>Will munch</b> tells the future. Munched already happened.'),
    P(WH, sh('Shmuli looked in the shed.'), WHEN, 0, '<b>Looked</b> ends in -ed: it already happened.'),
    So('When does it happen?', BINS, [['fixed', 0], ['fixes', 1], ['will fix', 2], ['planted', 0], ['plants', 1], ['will plant', 2]], 'Already: fixed, planted. Now: fixes, plants. Will happen: will fix, will plant.'),
    P(WH, sh('Every day Zeidy fixes the gate.'), WHEN, 1, '<b>Every day</b> and fixes: it happens now.')
  ],
  L2: [
    P(FU, sh('Tomorrow Shmuli ___ the truck.'), ['will check', 'checked', 'will checks'], 0, 'Tomorrow is later: <b>will check</b>.'),
    P(FU, sh('Next week the boys ___ the farm.'), ['will visit', 'visited', 'will visits'], 0, 'Will, then the plain verb: <b>will visit</b>.'),
    W('Which verb fits? Who\'s right?', sh('Soon Pita ___ home. (trot)'), ['Shmuli', 'Will trot. Soon means later.'], ['Chaim', 'Trotted. It has -ed.'], 0, 'Soon is later: <b>Pita will trot home.</b>', { c: ['Dovid', 'Trot. Just the verb.'], pay: 'Shmuli is right!' }),
    P(FU, sh('Soon Eli ___ for Pita.'), ['will call', 'called', 'will called'], 0, 'Soon is later: <b>will call</b>.'),
    P('Which one tells the future?', '', ['Zeidy will fill the pen.', 'Zeidy filled the pen.', 'Zeidy fills the pen.'], 0, '<b>Will fill</b> tells what will happen.'),
    P(FU, sh('Tomorrow we ___ the hay.'), ['will carry', 'carried', 'will carries'], 0, 'Will, then the plain verb: <b>will carry</b>.')
  ],
  L3: [
    B('Zeidy will fix the gate.', BU, 'Will, then fix: <b>Zeidy will fix the gate.</b>', ['fixed'], { show: sh('Zeidy ___ the gate. (fix)') }),
    B('Eli will pick a fig.', BU, 'Will, then pick: <b>Eli will pick a fig.</b>', ['picked'], { show: sh('Eli ___ a fig. (pick)') }),
    P('Fix it. Which one is right?', fixit('Tomorrow Shmuli looked in the shed.'), ['Tomorrow Shmuli will look in the shed.', 'Tomorrow Shmuli will looked in the shed.', 'Tomorrow Shmuli look in the shed.'], 0, 'Tomorrow is later: <b>will look</b>.'),
    B('Pita will trot home.', BU, 'Will, then trot: <b>Pita will trot home.</b>', ['trotted'], { show: sh('Pita ___ home. (trot)') }),
    P('Fix it. Which one is right?', fixit('Soon the boys waited by the shed.'), ['Soon the boys will wait by the shed.', 'Soon the boys will waited by the shed.', 'Soon the boys waits by the shed.'], 0, 'Soon is later: <b>will wait</b>.'),
    B('The boys will wait by the shed.', BU, 'Will, then wait: <b>The boys will wait by the shed.</b>', ['waited'], { show: sh('The boys ___ by the shed. (wait)') })
  ],
  big: { label: 'Fix Eli\'s plan', pic: '/pics/g1-pita2-p3.webp', alt: 'Shmuli and Eli look into a brick shed full of tools, where Hop peeks out from a flower pot and Pita peeks around the corner',
    lines: ['<b>Eli wrote a plan for tomorrow.</b>', 'Make every verb tell the future.'],
    steps: [
      T('We looked in the shed. We will check the truck. Zeidy picked figs.', ['looked', 'picked'], 'Tap the 2 verbs that are not future.', '<b>Looked</b> and <b>picked</b> already happened. A plan needs will.', { pay: 'Both!' }),
      B('We will look in the shed.', 'Make it tell the future.', 'Will, then look: <b>We will look in the shed.</b>', ['looked'], { from: 'We looked in the shed.', to: 'We will look in the shed.' }),
      B('Zeidy will pick figs.', 'Make it tell the future.', 'Will, then pick: <b>Zeidy will pick figs.</b>', ['picked'], { from: 'Zeidy picked figs.', to: 'Zeidy will pick figs.' }),
      B('Pita will smell the figs.', 'Make it tell the future.', 'Will, then smell: <b>Pita will smell the figs.</b>', ['smelled'], { from: 'Pita smelled the figs.', to: 'Pita will smell the figs.' }),
      B('Pita will trot to the pen.', 'Make it tell the future.', 'Will, then trot: <b>Pita will trot to the pen.</b>', ['trotted'], { from: 'Pita trotted to the pen.', to: 'Pita will trot to the pen.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this line. What went wrong?', wrote: 'Tomorrow Zeidy <b>fixed</b> the pen.',
    opts: ['Tomorrow is later: use will fix.', 'Fixed needs two x\'s.', 'Zeidy needs a small letter.'], right: 0,
    why: 'It has not happened yet: <b>Tomorrow Zeidy will fix the pen.</b>', pay: 'Will fix!',
    fix: B('Tomorrow Zeidy will fix the pen.', 'Fix it. It will happen.', 'Tomorrow is later: <b>will fix</b>.', ['fixed'], { show: fixit('Tomorrow Zeidy fixed the pen.') }) },
  mixed: [
    P('Which past verb is spelled right?', sh('Yesterday Eli ___ his hands.'), ['clapped', 'claped', 'clapd'], 0, 'Short a, one p: <b>clapped</b>.'),
    P('Which verb matches? (every day)', sh('The boys ___ hay to Pita.'), ['carry', 'carries', 'carrying'], 0, 'More than one boy: <b>carry</b>.'),
    P('Which one is written right?', '', ['Mr. Katz has a farm.', 'Mr Katz has a farm.', 'mr. Katz has a farm.'], 0, 'A capital and a period: <b>Mr.</b>'),
    P('Which one is written right?', '', ['Eli said, “Pita is here!”', 'Eli said “Pita is here!”', 'Eli said, “pita is here!”'], 0, 'A comma, the marks, a capital: <b>Eli said, “Pita is here!”</b>')
  ],
  check: [
    P(FU, sh('Tomorrow Zeidy ___ the hay.'), ['will stack', 'stacked', 'will stacked'], 0, 'Tomorrow is later: <b>will stack</b>.'),
    T('Next week Eli will plant a seed.', ['will', 'plant'], TF, '<b>Will plant</b> tells the future.'),
    P(WH, sh('Pita will rest in the pen.'), WHEN, 2, '<b>Will rest</b>: it will happen.'),
    B('Shmuli will open the gate.', BU, 'Will, then open: <b>Shmuli will open the gate.</b>', ['opened'], { show: sh('Shmuli ___ the gate. (open)') }),
    W('Which verb fits? Who\'s right?', sh('Soon the boys ___ the farm. (visit)'), ['Dovid', 'Visited. It has -ed.'], ['Naftali', 'Will visits. Add an s.'], 2, 'Will, then the plain verb: <b>will visit</b>.', { c: ['Avi', 'Will visit. Soon is later.'] }),
    So('When does it happen?', BINS, [['jumped', 0], ['jumps', 1], ['will jump', 2]], 'Already: jumped. Now: jumps. Will happen: will jump.'),
    P('Which one tells the future?', '', ['Abba will bake rolls.', 'Abba baked rolls.', 'Abba bakes rolls.'], 0, '<b>Will bake</b> tells what will happen.'),
    P(FU, sh('Next week we ___ to the farm.'), ['will walk', 'walked', 'will walks'], 0, 'Will, then the plain verb: <b>will walk</b>.'),
    P('Fix it. Which one is right?', fixit('Soon Pita munched a fig.'), ['Soon Pita will munch a fig.', 'Soon Pita will munched a fig.', 'Soon Pita munchs a fig.'], 0, 'Soon is later: <b>will munch</b>.'),
    P(WH, sh('Zeidy fixed the gate.'), WHEN, 0, '<b>Fixed</b> ends in -ed: it already happened.'),
    B('Eli will brush Pita\'s coat.', BU, 'Will, then brush: <b>Eli will brush Pita\'s coat.</b>', ['brushed'], { show: sh('Eli ___ Pita\'s coat. (brush)') }),
    P(WH, sh('Every day Pita eats hay.'), WHEN, 1, '<b>Every day</b> and eats: it happens now.')
  ],
  done: { say: 'I can write verbs that tell the future!', pic: '/pics/g1-pita2-p8.webp', alt: 'Zeidy, Shmuli and Eli laugh and point at Pita, who is happily eating a fig, while Hop rides on his back',
    made: 'Eli\'s plan', home: 'Tell your family three things you will do tomorrow.' }
});
