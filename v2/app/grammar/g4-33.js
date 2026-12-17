/* v2/app/grammar/g4-33.js: Grammar Level 4, Lesson 33: Prepositions and prepositional phrases (GRAM.L04.32). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - A preposition shows where (in, on, under, behind, near, across, into, around) or when (before, after).
   - The phrase starts with the preposition and ends with its noun: behind the radiator.
   Left out on purpose: words that are prepositions only with a noun after them (inside, outside, up, down) are never asked alone;
   to before a verb (to see); before and after joining two sentences (after we ate). Every sentence he taps in has no
   other preposition than the ones he must find (no of, to, at, for, with, from), so "tap the 2" is always exactly 2.
   Builds (GRAM-G4-G review): the brackets give the meaning (where? at the back of the radiator), never the phrase, and the decoy
   tile is a preposition that the meaning rules out (under), so he chooses the preposition by meaning. A phrase that can move to the front has that order in alt.
   Builds on: Level 4, Lesson 32: one no-word.
   Engine: gr-unit.js. Story: Book B1, The Missing Esrog (Dovid slides a ruler behind the radiator). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var PR = 'Which word is the preposition?';
var PH = 'Which is the whole phrase?';
var TP = 'Tap the 2 prepositions.';
var AP = 'Build it. Add the phrase.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-33', shufPicks: true, code: 'GRAM.L04.32',
  skill: 'I can find prepositions and their phrases.',
  builds: 'Level 4, Lesson 32: one no-word',
  game: { game: 'switch-yard', skill: 'GRAM.L04.32' },
  alt: {},
  photos: [['/pics/core-c45-b1-ch6.webp', 'Dovid slides a taped ruler behind an old radiator'], ['/pics/core-c45-b1-ch3-leaves.webp', 'Leaves on the stairs going up'], ['/pics/core-c45-b1-ch7.webp', 'The boys look at Avrumi\'s drawing of an esrog with one dark dot']],
  hook: { label: 'Prepositions', title: 'Where is the <em>paper</em>?',
    pic: '/pics/core-c45-b1-ch6.webp', alt: 'Dovid slides a taped ruler behind an old radiator',
    pair: [{ text: 'A paper was there.' }, { text: 'A paper was <b>behind</b> the radiator.' }], point: '<b>Behind</b> shows where the paper was.',
    lines: ['A paper was there.', 'A paper was <b>behind</b> the radiator.', 'Today: words that show where and when.'] },
  hookb: P('Which word shows where?', '<b>A paper was behind the radiator.</b>', ['paper', 'behind', 'radiator'], 1, '<b>Behind</b> shows where.', { pay: 'Behind!' }),
  warm: [
    P('Which word fits?', '<b>We did not see ___.</b>', ['anybody', 'nobody', 'no one'], 0, 'Not is the no-word, so: <b>anybody</b>.'),
    P('Which word is the no-word?', '<b>Yehuda never left.</b>', ['Yehuda', 'never', 'left'], 1, '<b>Never</b> says no.')
  ],
  teach: [
    { label: 'where', title: 'Some show <em>where</em>.', text: 'The box sat on the desk.',
      steps: [['<b>On</b> shows where the box sat.', [3], 'hB'], ['Where: in, on, under, behind, near.', []]],
      end: 'A preposition can show where something is.' },
    { label: 'when', title: 'Some show <em>when</em>.', text: 'The box was empty after recess.',
      steps: [['<b>After</b> shows when.', [4], 'hB'], ['When: before, after.', []]],
      end: 'A preposition can show when.' },
    { label: 'the phrase', title: 'The phrase ends with a <em>noun</em>.', text: 'Dovid slid the ruler behind the radiator.',
      steps: [['<b>Behind</b> starts the phrase.', [4], 'hA'], ['<b>The radiator</b> ends it.', [5, 6], 'hB'], ['<b>Behind the radiator</b> is the phrase.', []]],
      end: 'A phrase: the preposition up to its noun.' }
  ],
  we: [
    P(PR, '<b>The leaves were on the stairs.</b>', ['leaves', 'on', 'were'], 1, '<b>On</b> shows where.', { hint: 'Which word shows where?' }),
    T('The paper was behind the radiator near the window.', ['behind', 'near'], TP, '<b>Behind</b> and <b>near</b> show where.'),
    P(PH, '<b>Avrumi hid the notebook under his desk.</b>', ['under his desk', 'under his', 'hid the notebook under his'], 0, 'From the preposition to its noun: <b>under his desk</b>.', { hint: 'End with the noun.' }),
    W('Who is right?', '<b>We met in the hall before lunch.</b> Which word shows when?', ['Avrumi', 'in'], ['Yehuda', 'before'], 1, '<b>Before</b> shows when. <b>In</b> shows where.', { c: ['Dovid', 'lunch'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find the preposition', 'Level 2: find the phrase', 'Level 3: build it'],
  L1: [
    P(PR, '<b>The esrog was in a silver box.</b>', ['esrog', 'in', 'silver'], 1, '<b>In</b> shows where.'),
    T('A note was under the door, and a key was on the mat.', ['under', 'on'], TP, '<b>Under</b> and <b>on</b> show where.'),
    P(PR, '<b>Binyamin walked across the room.</b>', ['walked', 'across', 'room'], 1, '<b>Across</b> shows where he walked.'),
    T('Before recess the box was near the window.', ['Before', 'near'], TP, '<b>Before</b>: when. <b>Near</b>: where.'),
    P('Which word shows where?', '<b>Yehuda sat behind Dovid.</b>', ['sat', 'behind', 'Dovid'], 1, '<b>Behind</b> shows where.'),
    T('The boys walked into the office after lunch.', ['into', 'after'], TP, '<b>Into</b>: where. <b>After</b>: when.')
  ],
  L2: [
    P(PH, '<b>Dovid found a paper behind the radiator.</b>', ['behind the radiator', 'behind the', 'found a paper behind the'], 0, 'From the preposition to its noun: <b>behind the radiator</b>.'),
    P(PH, '<b>We met in the hall.</b>', ['in the hall', 'We met in the', 'in the'], 0, 'From the preposition to its noun: <b>in the hall</b>.'),
    P('Which word shows when?', '<b>The box was full before recess.</b>', ['full', 'before', 'box'], 1, '<b>Before</b> shows when.'),
    P(PH, '<b>Nosson put the drawing on the rebbe\'s desk.</b>', ['on the rebbe\'s desk', 'on the rebbe\'s', 'put the drawing on the rebbe\'s'], 0, 'From the preposition to its noun: <b>on the rebbe\'s desk</b>.'),
    P(PH, '<b>Avrumi drew a dot near the stem.</b>', ['near the stem', 'drew a dot near the', 'near the'], 0, 'From the preposition to its noun: <b>near the stem</b>.'),
    P('Which word shows when?', '<b>We went home after recess.</b>', ['home', 'after', 'went'], 1, '<b>After</b> shows when.')
  ],
  L3: [
    B('The box sat on the desk.', AP, 'Where: <b>on the desk</b>.', ['under'], { show: S('The box sat ___. (where? on top of the desk)') }),
    B('Dovid looked behind the radiator.', AP, 'Where: <b>behind the radiator</b>.', ['under'], { show: S('Dovid looked ___. (where? at the back of the radiator)') }),
    B('We ate lunch after recess.', AP, 'When: <b>after recess</b>.', ['before'], { show: S('We ate lunch ___. (when? once recess was over)'), alt: ['After recess we ate lunch.'] }),
    B('The leaves were on the stairs.', AP, 'Where: <b>on the stairs</b>.', ['under'], { show: S('The leaves were ___. (where? lying on the steps)') }),
    B('Avrumi sat near the window.', AP, 'Where: <b>near the window</b>.', ['behind'], { show: S('Avrumi sat ___. (where? close to the window)') }),
    B('We met in the hall before lunch.', 'Build it. Add both phrases.', 'Where: <b>in the hall</b>. When: <b>before lunch</b>.', ['after'], { show: S('We met ___ ___. (where? inside the hall) (when? earlier than lunch)'), alt: ['Before lunch we met in the hall.', 'We met before lunch in the hall.'] })
  ],
  big: { label: 'The clue trail', pic: '/pics/core-c45-b1-ch7.webp', alt: 'The boys look at Avrumi\'s drawing of an esrog with one dark dot',
    lines: ['<b>Nosson\'s clue trail:</b>', 'The esrog was in the silver box. After recess the box was empty. Leaves were on the stairs. A paper was behind the radiator.'],
    steps: [
      T('The esrog was in the silver box. After recess the box was empty. Leaves were on the stairs. A paper was behind the radiator.', ['in', 'After', 'on', 'behind'], 'Tap the 4 prepositions.', 'Where: <b>in, on, behind</b>. When: <b>After</b>.', { pay: 'All four!' }),
      B('A tiny bag was under the desk.', 'Add a clue. Where was the bag?', 'Where: <b>under the desk</b>.', ['on'], { to: '*', show: S('A tiny bag was ___. (where? below the desk)') }),
      B('The dot was near the stem.', 'Add a clue. Where was the dot?', 'Where: <b>near the stem</b>.', ['behind'], { to: '*', show: S('The dot was ___. (where? close to the stem)') }),
      B('The boys waited near the office.', 'Add a clue. Where did they wait?', 'Where: <b>near the office</b>.', ['in'], { to: '*', show: S('The boys waited ___. (where? close to the office)') }),
      B('After lunch we walked into the office.', 'Add the last clue. Use both phrases.', 'When: <b>after lunch</b>. Where: <b>into the office</b>.', ['before'], { to: '*', alt: ['We walked into the office after lunch.'], show: S('___ we walked ___. (when? once lunch was over) (where? inside the office)') })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Dovid found a paper the radiator behind.</b>',
    opts: ['The preposition goes first: behind the radiator.', 'Take out the word paper.', 'Nothing is wrong with it.'], right: 0,
    why: 'The phrase starts with the preposition: <b>Dovid found a paper behind the radiator.</b>', pay: 'Behind the radiator!',
    fix: B('Dovid found a paper behind the radiator.', 'Fix it. Build it.', 'Behind starts the phrase.', ['radiators']) },
  mixed: [
    P('Which word fits?', '<b>Dovid ran ___ than Nosson.</b>', ['fast', 'faster', 'fastest'], 1, 'Two boys: <b>faster</b> than.'),
    P('Which word fits?', '<b>Nobody ___ the box.</b>', ['opened', 'didn\'t open', 'never opened'], 0, 'Nobody is the no-word, so: <b>opened</b>.'),
    P('Which word tells how?', '<b>Avrumi drew the esrog carefully.</b>', ['drew', 'esrog', 'carefully'], 2, '<b>Carefully</b> tells how he drew.')
  ],
  check: [
    P(PR, '<b>The key was under the mat.</b>', ['key', 'under', 'mat'], 1, '<b>Under</b> shows where.'),
    T('The note was in the box behind the door.', ['in', 'behind'], TP, '<b>In</b> and <b>behind</b> show where.'),
    P(PH, '<b>Binyamin sat near the window.</b>', ['near the window', 'near the', 'Binyamin sat near the'], 0, 'From the preposition to its noun: <b>near the window</b>.'),
    P('Which word shows when?', '<b>We played ball after supper.</b>', ['played', 'after', 'ball'], 1, '<b>After</b> shows when.'),
    B('The ruler was behind the radiator.', AP, 'Where: <b>behind the radiator</b>.', ['on'], { show: S('The ruler was ___. (where? at the back of the radiator)') }),
    W('Who is right?', '<b>Yehuda walked across the hall.</b> Which is the whole phrase?', ['Tzvi Hirsch', 'across the'], ['Dovid', 'across the hall'], 1, 'To its noun: <b>across the hall</b>.', { c: ['Avrumi', 'walked across'] }),
    P(PR, '<b>Avrumi waited before Mincha.</b>', ['waited', 'before', 'Mincha'], 1, '<b>Before</b> shows when.'),
    T('Before recess the esrog was on the desk.', ['Before', 'on'], TP, '<b>Before</b>: when. <b>On</b>: where.'),
    B('Dovid hid behind the door.', AP, 'Where: <b>behind the door</b>.', ['under'], { show: S('Dovid hid ___. (where? at the back of the door)') }),
    P(PH, '<b>The drawing was in Avrumi\'s notebook.</b>', ['in Avrumi\'s notebook', 'in Avrumi\'s', 'the drawing was in Avrumi\'s'], 0, 'From the preposition to its noun: <b>in Avrumi\'s notebook</b>.'),
    P('Which word shows where?', '<b>The boys sat around the table.</b>', ['sat', 'around', 'table'], 1, '<b>Around</b> shows where.'),
    B('After lunch we met in the hall.', 'Build it. Add both phrases.', 'When: <b>after lunch</b>. Where: <b>in the hall</b>.', ['before'], { show: S('___ we met ___. (when? once lunch was over) (where? inside the hall)'), alt: ['We met in the hall after lunch.', 'We met after lunch in the hall.'] })
  ],
  done: { say: 'I can find prepositions!', pic: '/pics/core-c45-b1-ch8.webp', alt: 'The boys bring a notebook, a drawing and a tiny bag to the Rav\'s office',
    made: 'Nosson\'s clue trail', home: 'Tell where three things are in your room.' }
});
