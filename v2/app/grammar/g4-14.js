/* v2/app/grammar/g4-14.js: Grammar Level 4, Lesson 14: Subject-verb agreement (GRAM.L04.13). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them), all in the present:
   - One subject (one name, one thing, he): the verb adds -s (Zeidy sings). After s, x, ch or sh, -es (watches, fixes);
     a consonant before y, -ies (carries), as with plural nouns in Lesson 8.
   - More than one, and I, you, we, they: no -s (the boys sing, we clean).
   - Two subjects joined by and are more than one: no -s (Yehuda and Nosson tape).
   - A group word is one group: -s (the crew fixes, the family eats), as in Lesson 9.
   Left out on purpose: there is / there are, each of, either ... or, is / are / was / were (Lesson 16), past and future
   (they never change for agreement). Builds on: Level 4, Lesson 13: past, present and future.
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (the crew makes a plan; the key goes back). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var FITV = 'Which verb fits?';
var TW = 'Tap every verb that is wrong.';
var MATCHB = 'Build it. Make the verb match.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Yehuda and Nosson open the box.":["Nosson and Yehuda open the box."],"Yehuda and Nosson check the map.":["Nosson and Yehuda check the map."],"Yehuda and Dovid tape the key.":["Dovid and Yehuda tape the key."]},
  id: 'gr-g4-14', shufPicks: true, code: 'GRAM.L04.13',
  skill: 'I can make the verb match the subject.',
  builds: 'Level 4, Lesson 13: past, present and future',
  game: { game: 'switch-yard', skill: 'GRAM.L04.13' },
  alt: { 'Dovid brings the flashlight.': ['Dovid carries the flashlight.'] },
  photos: [['/pics/core-c45-b4-ch6-tape.webp', 'Two boys tape the key back under the box in the attic'], ['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-ch4-archive.webp', 'The archivist opens a water-stained old book for the boys']],
  hook: { label: 'One or more?', title: 'Make the verb <em>match</em>',
    pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Two boys tape the key back under the box in the attic',
    pair: [{ text: '<b>Yehuda tapes</b> the key.' }, { text: '<b>The boys tape</b> the key.' }], point: 'One boy: the verb gets -s. More than one: no -s.',
    lines: ['<b>Yehuda tapes</b> the key. One boy: the verb gets -s.', '<b>The boys tape</b> the key. More than one: no -s.', 'Today: make the verb <b>match</b> the subject.'] },
  hookb: P('Which verb fits?', '<b>The boys ___ the key.</b>', ['tapes', 'tape', 'tapies'], 1, 'Many boys: no -s. <b>The boys tape</b>.', { pay: 'Tape!' }),
  warm: [
    P(FITV, '<b>Yesterday, Nosson ___ the box.</b>', ['opens', 'opened', 'will open'], 1, 'Yesterday: the past. <b>Opened</b>.'),
    P('Which word is the action verb?', '<b>Binyamin remembered the neighborhood.</b>', ['Binyamin', 'remembered', 'neighborhood'], 1, 'He did it in his mind: <b>remembered</b>.')
  ],
  teach: [
    { label: 'one subject', title: 'One subject? The verb gets <em>-s</em>.', text: 'Zeidy sings, and Yehuda listens.',
      steps: [['One person, <b>Zeidy</b>: <b>sings</b>.', [0, 1], 'hD'], ['One person, <b>Yehuda</b>: <b>listens</b>.', [4, 5], 'hD'], ['One person or thing, now: add <b>-s</b>.', []], ['Ends in s, x, ch or sh? Add <b>-es</b>: watches, fixes.', []], ['Ends in a consonant and y? Change y to i, add -es: carries.', []]],
      end: 'One subject: the verb ends in -s.' },
    { label: 'more than one', title: 'More than one? <em>No</em> -s.', text: 'The boys look at the map.',
      steps: [['<b>Boys</b>: more than one.', [1], 'hA'], ['So the verb has no -s: <b>look</b>.', [2], 'hD'], ['<b>I, you, we, they</b> get no -s too.', []]],
      end: 'More than one: no -s on the verb.' },
    { label: 'joined with and', title: 'Two names with <em>and</em>? No -s.', text: 'Yehuda and Nosson tape the key.',
      steps: [['<b>Yehuda and Nosson</b>: two boys.', [0, 1, 2], 'hA'], ['Two is more than one: <b>tape</b>, no -s.', [3], 'hD'], ['A group word is one: <b>the crew tapes</b>.', []]],
      end: 'And makes more than one. A group is one.' }
  ],
  we: [
    P(FITV, '<b>Avrumi ___ a map.</b>', ['draw', 'draws', 'drawed'], 1, 'One boy: <b>draws</b>.', { hint: 'One boy or more?' }),
    F('Tap every subject that goes with <b>looks</b>.', ['Zeidy', 'the boys', 'the crew', 'Dovid and Avrumi', 'Nosson'], ['Zeidy', 'the crew', 'Nosson'], 'One: <b>Zeidy, Nosson</b>, and <b>the crew</b> (one group). <b>The boys</b> and <b>Dovid and Avrumi</b> look.', { hint: 'Looks is for one.' }),
    B('The boys look at the map.', MATCHB, 'Many boys: no -s. <b>Look</b>.', ['looks'], { show: S('The boys ___ at the map. (look)'), hint: 'One boy or more?' }),
    W('Who is right?', '<b>The crew ___ the boat.</b>', ['Binyamin', 'fix'], ['Dovid', 'fixes'], 1, 'A crew is one group: <b>fixes</b>.', { c: ['Yehuda', 'fixs'], pay: 'Dovid got it!' })
  ],
  levels: ['Level 1: pick the match', 'Level 2: find the wrong verb', 'Level 3: build it right'],
  L1: [
    F('Tap every subject that goes with <b>reads</b>.', ['Yehuda', 'the boys', 'Zeidy', 'we', 'the class'], ['Yehuda', 'Zeidy', 'the class'], 'One: <b>Yehuda, Zeidy</b>, and <b>the class</b> (one group). <b>The boys</b> and <b>we</b> read.'),
    P(FITV, '<b>The boys ___ the stairs.</b>', ['climbs', 'climb', 'climbes'], 1, 'Many boys: no -s. <b>Climb</b>.'),
    P(FITV, '<b>Zeidy ___ the lid.</b>', ['lift', 'liftes', 'lifts'], 2, 'One person: <b>lifts</b>.'),
    P(FITV, '<b>Nosson and Dovid ___ the key.</b>', ['find', 'finds', 'findes'], 0, 'Two boys joined by and: no -s. <b>Find</b>.'),
    F('Tap every subject that goes with <b>look</b>.', ['the boys', 'Avrumi', 'you', 'Dovid and Nosson', 'the crew'], ['the boys', 'you', 'Dovid and Nosson'], 'No -s: <b>the boys, you, Dovid and Nosson</b>. One: <b>Avrumi, the crew</b>.'),
    P(FITV, '<b>The family ___ dinner.</b>', ['eat', 'eats', 'eates'], 1, 'A family is one group: <b>eats</b>.')
  ],
  L2: [
    T('The boys looks at the photo and smiles.', ['looks', 'smiles'], TW, 'Many boys: no -s. <b>The boys look</b> and <b>smile</b>.'),
    T('Zeidy sing an old song and clap.', ['sing', 'clap'], TW, 'One person: <b>Zeidy sings</b> and <b>claps</b>.'),
    T('Yehuda and Avrumi draws a map and labels it.', ['draws', 'labels'], TW, 'Two boys joined by and: <b>draw</b> and <b>label</b>.'),
    T('The crew fix the old boat and paint it.', ['fix', 'paint'], TW, 'A crew is one group: <b>fixes</b> and <b>paints</b>.'),
    T('Nosson watch the door and wait.', ['watch', 'wait'], TW, 'One boy: <b>watches</b> and <b>waits</b>. Watch ends in ch: add -es.'),
    W('Who is right?', '<b>We ___ the attic.</b>', ['Tzvi Hirsch', 'clean'], ['Avrumi', 'cleans'], 0, '<b>We</b> gets no -s: <b>we clean</b>.', { c: ['Dovid', 'cleanes'] })
  ],
  L3: [
    B('Zeidy tells the story.', MATCHB, 'One person: <b>tells</b>.', ['tell'], { show: S('Zeidy ___ the story. (tell)') }),
    B('The boys climb the stairs.', MATCHB, 'Many boys: no -s. <b>Climb</b>.', ['climbs'], { show: S('The boys ___ the stairs. (climb)') }),
    B('Yehuda and Nosson open the box.', MATCHB, 'Two boys joined by and: <b>open</b>.', ['opens'], { show: S('Yehuda and Nosson ___ the box. (open)') }),
    B('The crew carries the box.', MATCHB, 'A crew is one group: <b>carries</b>. Y changes to i, add -es.', ['carry', 'carrys'], { show: S('The crew ___ the box. (carry)') }),
    B('We watch the old film.', MATCHB, '<b>We</b> gets no -s: <b>watch</b>.', ['watches'], { show: S('We ___ the old film. (watch)') }),
    B('Avrumi fixes the lamp.', MATCHB, 'One boy: <b>fixes</b>. Fix ends in x: add -es.', ['fix', 'fixs'], { show: S('Avrumi ___ the lamp. (fix)') })
  ],
  big: { label: 'Fix the plan', pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    lines: ['<b>The crew\'s plan:</b>', 'Yehuda and Nosson checks the map. Avrumi draw the streets. The boys walks to the harbor. Zeidy waits at home.'],
    steps: [
      T('Yehuda and Nosson checks the map. Avrumi draw the streets. The boys walks to the harbor. Zeidy waits at home.', ['checks', 'draw', 'walks'], 'Tap the 3 verbs that are wrong.', '<b>Yehuda and Nosson check</b>, <b>Avrumi draws</b>, <b>the boys walk</b>. <b>Zeidy waits</b> is right.', { pay: 'All three!' }),
      B('Yehuda and Nosson check the map.', 'Fix it. Two boys: no -s.', 'Two boys joined by and: <b>check</b>.', ['checks'], { from: 'Yehuda and Nosson checks the map.', to: 'Yehuda and Nosson check the map.' }),
      B('Avrumi draws the streets.', 'Fix it. One boy: add -s.', 'One boy: <b>draws</b>.', ['draw'], { from: 'Avrumi draw the streets.', to: 'Avrumi draws the streets.' }),
      B('The boys walk to the harbor.', 'Fix it. Many boys: no -s.', 'Many boys: <b>walk</b>.', ['walks'], { from: 'The boys walks to the harbor.', to: 'The boys walk to the harbor.' }),
      B('Dovid brings the flashlight.', 'Add a line. What does Dovid bring?', 'One boy: <b>brings</b> or <b>carries</b>.', ['bring', 'carries'], { to: '*', show: S('Dovid ___ the flashlight. (bring or carry)') })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>The crew look for the shul.</b>',
    opts: ['A crew is one group. It should be looks.', 'It should be the crews.', 'Nothing is wrong with it.'], right: 0,
    why: 'A crew is one group: <b>The crew looks for the shul.</b>', pay: 'Looks!',
    fix: B('The crew looks for the shul.', 'Fix it. Build it.', 'One group: <b>looks</b>.', ['look']) },
  mixed: [
    P(FITV, '<b>Tomorrow, the boys ___ Zeidy.</b>', ['asked', 'asks', 'will ask'], 2, 'Tomorrow: the future. <b>Will ask</b>.'),
    P('Which word fits?', '<b>The ___ lunches were packed.</b> (many boys)', ['boy\'s', 'boys', 'boys\''], 2, 'Many boys own them: <b>boys\'</b>.'),
    P('Pick the plural of child.', '', ['childs', 'children', 'childrens'], 1, '<b>Child</b> changes to <b>children</b>.')
  ],
  check: [
    P(FITV, '<b>Nosson ___ the key.</b>', ['find', 'finds', 'findes'], 1, 'One boy: <b>finds</b>.'),
    T('The boys carries the lamp and walks home.', ['carries', 'walks'], TW, 'Many boys: no -s. <b>The boys carry</b> and <b>walk</b>.'),
    F('Tap every subject that goes with <b>sings</b>.', ['Zeidy', 'the boys', 'the class', 'we', 'Avrumi'], ['Zeidy', 'the class', 'Avrumi'], 'One: <b>Zeidy, Avrumi</b>, and <b>the class</b> (one group).'),
    B('Yehuda and Dovid tape the key.', MATCHB, 'Two boys joined by and: <b>tape</b>.', ['tapes'], { show: S('Yehuda and Dovid ___ the key. (tape)') }),
    W('Who is right?', '<b>The team ___ fast.</b>', ['Yehuda', 'runs'], ['Binyamin', 'run'], 0, 'A team is one group: <b>runs</b>.', { c: ['Avrumi', 'runes'] }),
    P(FITV, '<b>We ___ the photo.</b>', ['studies', 'study', 'studys'], 1, '<b>We</b> gets no -s: <b>study</b>.'),
    T('Avrumi draw a star and color it.', ['draw', 'color'], TW, 'One boy: <b>Avrumi draws</b> and <b>colors</b>.'),
    P(FITV, '<b>Zeidy and Yehuda ___ the box.</b>', ['open', 'opens', 'openes'], 0, 'Two people joined by and: <b>open</b>.'),
    F('Tap every subject that goes with <b>walk</b>.', ['the boys', 'Dovid', 'they', 'Nosson and Avrumi', 'the crew'], ['the boys', 'they', 'Nosson and Avrumi'], 'No -s: <b>the boys, they, Nosson and Avrumi</b>. One: <b>Dovid, the crew</b>.'),
    B('The family eats together.', MATCHB, 'A family is one group: <b>eats</b>.', ['eat'], { show: S('The family ___ together. (eat)') }),
    W('Who is right?', '<b>Dovid ___ the lamp.</b>', ['Avrumi', 'fixes'], ['Tzvi Hirsch', 'fixs'], 0, 'Fix ends in x: add -es. <b>Fixes</b>.', { c: ['Yehuda', 'fix'] }),
    T('Yehuda and Nosson waits at the door and knocks.', ['waits', 'knocks'], TW, 'Two boys joined by and: <b>wait</b> and <b>knock</b>.')
  ],
  done: { say: 'I can make the verb match!', pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The archivist opens a water-stained old book for the boys',
    made: 'The crew\'s plan, fixed', home: 'Say what your family does every Shabbos. Make each verb match.' }
});
