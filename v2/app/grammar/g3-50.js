/* v2/app/grammar/g3-50.js: Grammar Level 3, Lesson 50: Forms of have and do (GRAM.L03.36).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 62-63; the second book lesson, a review, goes to the game). Our own sentences.
   The rules taught (one point a screen): (1) one person or thing: has, does (Zeidy has a mug. Eli does the dishes.); (2) more than
   one: have, do (The boys have a plan. The boys do the dishes.); (3) before, for one or more: had, did (Yesterday the boys had figs.).
   Break-tested: had and did beside "every day" are right (a past habit, MISTAKES 61), so no present item has a time cue and had or
   did is never a choice in a present item (its choices are has, have, having or does, do, doing); every past item has a past cue
   (Yesterday, Last week) and its wrong choices are has, have or does, do; "today" is never a cue (it can be past); no I or you
   subject (I have, you have: pronouns are Lesson 51), and no he, it, they; do and does questions only with a plain subject
   (Does Pita like figs?); has + a main verb (has eaten) is Lesson 44's helper, left out here.
   Two-right test: each pick has one right answer; every tap target is in its line once; every sort card is a whole subject.
   Who's right?: Dovid (we), Shmuli (L2), Chaim (check).
   Builds on: Level 3, Lesson 33: making the verb agree. Engine: gr-unit.js. Story: Where is Pita? (g1-pita2 pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var FIT = 'Which verb fits?', HV = ['has', 'have', 'having'], DV = ['does', 'do', 'doing'], TV = 'Tap the form of have or do.',
  ONEM = 'One, or more than one?', BINS = ['One: has, does', 'More than one: have, do'];
GRU({
  id: 'gr-g3-50', shufPicks: true, code: 'GRAM.L03.36', game: { game: 'switch-yard', skill: 'GRAM.L03.36' },
  alt: {},
  skill: 'I can use has, have, had, does, do and did.',
  builds: 'Level 3, Lesson 33: making the verb agree',
  photos: [['/pics/g1-pita2-p1.webp', 'Zeidy holds a mug beside an empty pen of straw'], ['/pics/g1-pita2-p3.webp', 'Two boys look into a brick shed full of tools'], ['/pics/g1-pita2-p6.webp', 'A boy reaches up to pick a ripe fig as Zeidy smiles']],
  hook: { label: 'Where is Pita?', title: '<em>Has</em> or <em>have</em>?',
    pic: '/pics/g1-pita2-cover.webp', alt: 'Two boys shade their eyes to look around the farm while a donkey peeks over their shoulders',
    pair: [{ text: 'Zeidy <b>has</b> a mug.' }, { text: 'The boys <b>have</b> a plan.' }], point: 'One: has. More than one: have.',
    lines: ['<b>Pita\'s pen is empty!</b>', 'The boys look all over the farm.', 'Today: has, have, had, does, do, did.'] },
  hookb: P(FIT, S('<b>The boys ___ a plan.</b>'), ['has', 'have', 'do'], 1, 'More than one boy: <b>have</b>.', { pay: 'Have!' }),
  warm: [
    P(FIT, S('<b>Pita ___ in the meadow.</b>'), ['runs', 'run', 'running'], 0, 'One donkey: <b>runs</b>.'),
    P('Which verb fits?', S('<b>Yesterday Shmuli ___ to the farm.</b>'), ['went', 'goed', 'goes'], 0, 'Go changes: <b>went</b>.')
  ],
  teach: [
    { label: 'has, have', title: 'One <em>has</em>. More <em>have</em>.', vs: 'Zeidy has a mug.', text: 'The boys have a plan.',
      steps: [['Zeidy is one person: has.', [], 'hA'], ['The boys are more than one: have.', [0, 1, 2], 'hB']],
      end: 'One: has. More than one: have.' },
    { label: 'does, do', title: 'One <em>does</em>. More <em>do</em>.', vs: 'Eli does the dishes.', text: 'The boys do the dishes.',
      steps: [['Eli is one boy: does.', [], 'hA'], ['The boys are more than one: do.', [0, 1, 2], 'hB']],
      end: 'One: does. More than one: do.' },
    { label: 'had, did', title: 'Before? <em>Had</em> and <em>did</em>.', text: 'Yesterday the boys had figs and did the dishes.',
      steps: [['Yesterday tells it is before.', [0], 'hB'], ['Had and did are the same for one or more.', [3, 6], 'hA']],
      end: 'Before: had, did. For one boy or for many.' }
  ],
  we: [
    P(FIT, S('<b>Zeidy ___ a big mug.</b>'), ['has', 'have', 'does'], 0, 'One person: <b>has</b>.', { hint: 'One, or more than one?' }),
    T('Yesterday Pita had a fig.', ['had'], TV, '<b>Had</b>: before.', { hint: 'Which word is a form of have?' }),
    W('Which verb fits? Who\'s right?', S('<b>The boys ___ the chores.</b>'), ['Avi', 'Does. Chores is more than one.'], ['Dovid', 'Do. The boys are more than one.'], 1, 'More than one boy: <b>do</b>.', { c: ['Naftali', 'Doing. It sounds nice.'], hint: 'Look at who does it.', pay: 'Dovid is right!' }),
    So(ONEM, BINS, [['Zeidy', 0], ['the boys', 1], ['Pita', 0], ['Eli and Shmuli', 1]], 'One: has, does. More than one: have, do.', { hint: 'Count who it is about: one, or two or more?' })
  ],
  levels: ['Level 1: has and have', 'Level 2: does and do', 'Level 3: had, did, and all of them'],
  L1: [
    P(FIT, S('<b>Eli and Shmuli ___ a map.</b>'), ['has', 'have', 'do'], 1, 'Two boys: <b>have</b>.'),
    T('Pita has a soft gray nose.', ['has'], TV, '<b>Has</b>: one donkey.'),
    P(FIT, S('<b>The shed ___ many tools.</b>'), ['has', 'have', 'does'], 0, 'One shed: <b>has</b>.'),
    B('The boys have a plan.', 'Fill the blank. Build it.', 'More than one boy: <b>have</b>.', ['has'], { show: S('The boys ___ a plan.') }),
    P(FIT, S('<b>The trees ___ ripe figs.</b>'), ['has', 'have', 'do'], 1, 'More than one tree: <b>have</b>.'),
    P(FIT, S('<b>Hop ___ a sack to sit on.</b>'), ['has', 'have', 'does'], 0, 'One bunny: <b>has</b>.')
  ],
  L2: [
    P(FIT, S('<b>Zeidy ___ the farm work.</b>'), ['does', 'do', 'doing'], 0, 'One person: <b>does</b>.'),
    P(FIT, S('<b>The boys ___ a search.</b>'), ['does', 'do', 'doing'], 1, 'More than one boy: <b>do</b>.'),
    W('Which verb fits? Who\'s right?', S('<b>___ Pita like figs?</b>'), ['Shmuli', 'Does. Pita is one.'], ['Chaim', 'Do. It is a question.'], 0, 'One donkey: <b>Does</b> Pita like figs?', { c: ['Avi', 'Doing. It asks.'], pay: 'Shmuli is right!' }),
    T('Eli does a little dance.', ['does'], TV, '<b>Does</b>: one boy.'),
    P(FIT, S('<b>___ the boys see Pita?</b>'), ['Do', 'Does', 'Doing'], 0, 'More than one boy: <b>Do</b> the boys see Pita?'),
    So(ONEM, BINS, [['Hop', 0], ['the trees', 1], ['the shed', 0], ['the boys', 1]], 'One: has, does. More than one: have, do.')
  ],
  L3: [
    P(FIT, S('<b>Yesterday the pen ___ no donkey in it.</b>'), ['had', 'has', 'have'], 0, 'Yesterday: <b>had</b>.'),
    P(FIT, S('<b>Last week Eli ___ the dishes.</b>'), ['did', 'does', 'do'], 0, 'Last week: <b>did</b>.'),
    B('The boys had a picnic.', 'Fill the blank. Build it.', 'Yesterday: <b>had</b>.', ['have'], { show: S('Yesterday: the boys ___ a picnic.') }),
    P('Fix it. Which one is right?', S('Yesterday Zeidy has a fig.'), ['Yesterday Zeidy had a fig.', 'Yesterday Zeidy have a fig.', 'Yesterday Zeidy has a fig.'], 0, 'Yesterday: <b>had</b>.'),
    P(FIT, S('<b>Shmuli ___ a good idea.</b>'), ['has', 'have', 'does'], 0, 'One boy: <b>has</b>.'),
    P('Fix it. Which one is right?', S('The boys does the chores.'), ['The boys do the chores.', 'The boys does the chores.', 'The boys doing the chores.'], 0, 'More than one boy: <b>do</b>.')
  ],
  big: { label: 'Zeidy\'s farm list', pic: '/pics/g1-pita2-p8.webp', alt: 'Zeidy and two boys laugh and point at a donkey eating a fig while a bunny rides on his back',
    lines: ['<b>Zeidy writes a list about the farm.</b>', 'Pick the right verb for each line.'],
    steps: [
      P(FIT, S('<b>1. Pita ___ a pen full of straw.</b>'), ['has', 'have', 'does'], 0, 'One donkey: <b>has</b>.', { to: '1. Pita has a pen full of straw.' }),
      P(FIT, S('<b>2. The fig trees ___ ripe figs.</b>'), ['has', 'have', 'do'], 1, 'More than one tree: <b>have</b>.', { to: '2. The fig trees have ripe figs.' }),
      P(FIT, S('<b>3. The boys ___ the chores.</b>'), ['does', 'do', 'doing'], 1, 'More than one boy: <b>do</b>.', { to: '3. The boys do the chores.' }),
      P(FIT, S('<b>4. Yesterday Pita ___ a fig party!</b>'), ['had', 'has', 'have'], 0, 'Yesterday: <b>had</b>.', { to: '4. Yesterday Pita had a fig party!' }),
      T('Eli does a dance when Pita comes home.', ['does'], TV, '<b>Does</b>: one boy.')
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote <b>The boys has a plan.</b>',
    opts: ['The boys are more than one, so have.', 'Plan needs a capital.', 'It needs a question mark.'], right: 0,
    why: 'More than one boy: <b>The boys have a plan.</b>', pay: 'Have!',
    fix: B('The boys have a plan.', 'Fix it. Build it.', 'More than one boy: <b>have</b>.', ['has'], { show: S('The boys has a plan.') }) },
  mixed: [
    P('Which verb fits?', S('<b>Last night Eli ___ a ripe fig.</b>'), ['ate', 'eated', 'eats'], 0, 'Eat changes: <b>ate</b>.'),
    P('Which one is written right?', '', ['When Pita came back, Eli cheered.', 'When Pita came back Eli cheered.', 'When, Pita came back Eli cheered.'], 0, 'The when part is first: a comma after <b>back</b>.'),
    P('This part tells why. Which word fits?', S('<b>Eli was sad ___ Pita was gone.</b>'), ['because', 'if', 'or'], 0, 'It tells why: <b>because</b>.'),
    P('Which word is the helping verb?', S('Pita is eating a fig.'), ['is', 'eating', 'fig'], 0, '<b>Is</b> helps the main verb, eating.')
  ],
  check: [
    P(FIT, S('<b>Zeidy ___ a gray beard.</b>'), ['has', 'have', 'does'], 0, 'One person: <b>has</b>.'),
    P(FIT, S('<b>The boys ___ the dishes.</b>'), ['does', 'do', 'done'], 1, 'More than one boy: <b>do</b>.'),
    T('Yesterday Shmuli did a search of the shed.', ['did'], TV, '<b>Did</b>: before.'),
    So(ONEM, BINS, [['Eli', 0], ['the figs', 1], ['Zeidy and Pita', 1]], 'One: has, does. More than one: have, do.'),
    W('Which verb fits? Who\'s right?', S('<b>Yesterday the boys ___ a long walk.</b>'), ['Chaim', 'Had. Yesterday is before.'], ['Avi', 'Have. The boys are more than one.'], 0, 'Yesterday: <b>had</b>.', { c: ['Eli', 'Has. It is one walk.'] }),
    T('Hop does the funniest hop.', ['does'], TV, '<b>Does</b>: one bunny.'),
    B('Eli has a basket.', 'Fill the blank. Build it.', 'One boy: <b>has</b>.', ['have'], { show: S('Eli ___ a basket.') }),
    P(FIT, S('<b>Last week the boys ___ the chores.</b>'), ['did', 'do', 'does'], 0, 'Last week: <b>did</b>.'),
    P(FIT, S('<b>___ Zeidy see Pita?</b>'), ['Does', 'Do', 'Done'], 0, 'One person: <b>Does</b> Zeidy see Pita?'),
    P('Fix it. Which one is right?', S('Pita have a fig.'), ['Pita has a fig.', 'Pita have a fig.', 'Pita having a fig.'], 0, 'One donkey: <b>has</b>.'),
    P(FIT, S('<b>The figs ___ a sweet smell.</b>'), ['has', 'have', 'do'], 1, 'More than one fig: <b>have</b>.'),
    T('Last week Pita had a big nap.', ['had'], TV, '<b>Had</b>: before.')
  ],
  done: { say: 'I can use has, have, do and did!', pic: '/pics/g1-pita2-p7.webp', alt: 'Two boys jump back in surprise as a happy donkey runs past them',
    made: 'Zeidy\'s farm list', home: 'Say what your family has and does.' }
});
