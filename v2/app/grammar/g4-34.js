/* v2/app/grammar/g4-34.js: Grammar Level 4, Lesson 34: Sentence combining (GRAM.L04.33). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against cases that could break them):
   - Same doer, two actions: say his name once and join the actions with and (Dovid ran and hid).
   - Same action, two doers: join the doers with and (Yehuda and Nosson looked).
   - Two whole ideas: a comma, then and or but (The box was there, but the esrog was gone).
   Every comma + and/but item joins two different doers, so it never clashes with the same-doer rule (GRAM-G4-G review).
   Two-right test: there is never a pick between and, but and so (and is often right too); every "Which joins them best?"
   has one right join and two that break a rule (a name said twice, a missing comma, a comma after the joining word, words out of order).
   "What do the two share?" offers the same doer / the same action / two different ideas, and each is right in practice and in the check;
   the two-ideas pairs never use the same verb twice (so "the same action" is never right too).
   Every build of two names or two actions has the swapped order in alt (MISTAKES 65); no decoy tile is a joining word.
   Builds on: Level 4, Lesson 33: prepositions.
   Engine: gr-unit.js. Story: Book B1, The Missing Esrog (Nosson's clue list). */
var B = GR.build, P = GR.pick, W = GR.who, So = GR.sort;
var JW = 'Put in the right join.';
var BJ = 'Which joins them best?';
var SH = 'What do the two share?';
var SO = ['the same doer', 'the same action', 'two different ideas'];
var JB = 'Join them. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {},
  oneOrder: {"Yehuda opened the door and looked in.":"time order: he opens the door before he can look in"},
  id: 'gr-g4-34', code: 'GRAM.L04.33',
  skill: 'I can join two short sentences into one.',
  builds: 'Level 4, Lesson 33: prepositions',
  game: { game: 'switch-yard', skill: 'GRAM.L04.33' },
  alt: {},
  photos: [['/pics/core-c45-b1-ch2-list.webp', 'Boys whisper over a hidden notebook'], ['/pics/core-c45-b1-ch5.webp', 'Rabbi Feldman stands by his desk beside the silver esrog box'], ['/pics/core-c45-b1-ch8.webp', 'The boys bring a notebook, a drawing and a tiny bag to the Rav\'s office']],
  hook: { label: 'Joining sentences', title: 'Two short lines, <em>one</em> sentence',
    pic: '/pics/core-c45-b1-ch2-list.webp', alt: 'Boys whisper over a hidden notebook',
    pair: [{ text: 'Dovid looked. Dovid found it.' }, { text: 'Dovid looked <b>and</b> found it.' }], point: 'Say Dovid once. <b>And</b> joins the two actions.',
    lines: ['Dovid looked. Dovid found it.', 'Dovid looked <b>and</b> found it.', 'Today: join two short sentences.'] },
  hookb: P(BJ, '<b>Dovid looked. Dovid found it.</b>', ['Dovid looked and found it.', 'Dovid looked, Dovid found it.', 'Dovid and looked found it.'], 0, 'Say Dovid once: <b>Dovid looked and found it.</b>', { pay: 'One sentence!' }),
  warm: [
    P('Which word is the preposition?', '<b>The cap was on the hook.</b>', ['cap', 'on', 'hook'], 1, '<b>On</b> shows where.'),
    P('Which is the whole phrase?', '<b>We sat near the door.</b>', ['near the door', 'near the', 'We sat near the'], 0, 'From the preposition to its noun: <b>near the door</b>.')
  ],
  teach: [
    { label: 'same doer', title: 'Same doer? Join the <em>actions</em>.', vs: 'Dovid found a ruler. Dovid slid it in.', text: 'Dovid found a ruler and slid it in.',
      steps: [['<b>Dovid</b> is said once.', [0], 'hA'], ['<b>And</b> joins the two actions.', [4], 'hB']],
      end: 'Same doer: say his name once. Join the actions with and.' },
    { label: 'same action', title: 'Same action? Join the <em>doers</em>.', vs: 'Yehuda looked. Nosson looked.', text: 'Yehuda and Nosson looked.',
      steps: [['<b>And</b> joins the two boys.', [1], 'hB'], ['<b>Looked</b> is said once.', [3], 'hA']],
      end: 'Same action: join the doers with and.' },
    { label: 'two ideas', title: 'Two ideas? A comma, then <em>but</em>.', vs: 'The box was there. The esrog was gone.', text: 'The box was there, but the esrog was gone.',
      steps: [['<b>But</b> joins two ideas that do not match.', [5], 'hB'], ['The comma goes before <b>but</b>.', [4], 'hD']],
      end: 'Two whole ideas: a comma, then and or but.' }
  ],
  we: [
    P(BJ, '<b>Dovid ran. Dovid hid.</b>', ['Dovid ran and hid.', 'Dovid ran, Dovid hid.', 'Dovid and ran hid.'], 0, 'Say Dovid once: <b>Dovid ran and hid.</b>', { hint: 'Say his name once.' }),
    B('Yehuda and Nosson looked upstairs.', JB, 'Same action: <b>Yehuda and Nosson looked upstairs.</b>', ['looks'], { show: S('Yehuda looked upstairs. Nosson looked upstairs.'), alt: ['Nosson and Yehuda looked upstairs.'], hint: 'Say looked upstairs once.' }),
    P(BJ, '<b>The box was there. The esrog was gone.</b>', ['The box was there, but the esrog was gone.', 'The box was there but, the esrog was gone.', 'The box was there the esrog was gone.'], 0, 'A comma, then but: <b>The box was there, but the esrog was gone.</b>'),
    W('Who is right?', '<b>Tzvi ate. Tzvi left.</b> How do you join them?', ['Avrumi', 'Tzvi ate and left.'], ['Binyamin', 'Tzvi ate, Tzvi left.'], 0, 'Say Tzvi once: <b>Tzvi ate and left.</b>', { c: ['Dovid', 'Tzvi and ate left.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: pick the best join', 'Level 2: what do they share?', 'Level 3: build it'],
  L1: [
    P(BJ, '<b>Binyamin sat down. Binyamin opened his notebook.</b>', ['Binyamin sat down and opened his notebook.', 'Binyamin sat down, Binyamin opened his notebook.', 'Binyamin and sat down opened his notebook.'], 0, 'Say Binyamin once: <b>Binyamin sat down and opened his notebook.</b>'),
    P(BJ, '<b>Yehuda saw the leaves. Dovid saw the leaves.</b>', ['Yehuda saw and Dovid the leaves.', 'Yehuda and Dovid saw the leaves.', 'Yehuda, Dovid saw the leaves.'], 1, 'Same action: <b>Yehuda and Dovid saw the leaves.</b>'),
    P(BJ, '<b>The rebbe looked. The esrog was gone.</b>', ['The rebbe looked but, the esrog was gone.', 'The rebbe looked the esrog was gone.', 'The rebbe looked, but the esrog was gone.'], 2, 'A comma, then but: <b>The rebbe looked, but the esrog was gone.</b>'),
    P(BJ, '<b>Avrumi drew the esrog. Avrumi showed the rebbe.</b>', ['Avrumi drew the esrog and showed the rebbe.', 'Avrumi drew the esrog, showed the rebbe Avrumi.', 'Avrumi drew and the esrog showed the rebbe.'], 0, 'Say Avrumi once: <b>Avrumi drew the esrog and showed the rebbe.</b>'),
    P(BJ, '<b>Nosson wrote the list. Tzvi wrote the list.</b>', ['Nosson wrote and Tzvi the list.', 'Nosson and Tzvi wrote the list.', 'Nosson, Tzvi wrote, the list.'], 1, 'Same action: <b>Nosson and Tzvi wrote the list.</b>'),
    P(BJ, '<b>It was windy. We stayed in the sukkah.</b>', ['It was windy, but we stayed in the sukkah.', 'It was windy but, we stayed in the sukkah.', 'It was windy we stayed in the sukkah.'], 0, 'A comma, then but: <b>It was windy, but we stayed in the sukkah.</b>'),
    P(JW, '<b>Avrumi read the clue ___ smiled.</b>', ['and', ', Avrumi', 'Avrumi'], 0, 'Same doer: say Avrumi once. <b>Avrumi read the clue and smiled.</b>', { hint: 'Who did both things? Say his name once.' }),
    P(JW, '<b>Yehuda ___ Nosson looked upstairs.</b>', ['and', ',', 'but'], 0, 'Same action, two doers: <b>Yehuda and Nosson looked upstairs.</b>', { hint: 'Both of them looked. Join the two doers.' }),
    P(JW, '<b>The rebbe looked ___ the esrog was gone.</b>', [', but', 'but', 'but,'], 0, 'Two whole ideas: a comma, then <b>but</b>. <b>The rebbe looked, but the esrog was gone.</b>', { hint: 'Two whole ideas need a comma before the joining word.' }),
    P(JW, '<b>The door was open ___ nobody was home.</b>', ['but,', ', but', ','], 1, 'Two whole ideas: a comma, then <b>but</b>. A comma alone is not enough.', { hint: 'Where does the comma go: before or after the joining word?' })
  ],
  L2: [
    P(SH, '<b>Dovid looked. Dovid found it.</b>', SO, 0, 'Dovid did both: <b>the same doer</b>.'),
    P(SH, '<b>Yehuda ran. Nosson ran.</b>', SO, 1, 'Both ran: <b>the same action</b>.'),
    P(SH, '<b>The bell rang. The esrog was gone.</b>', SO, 2, 'Not the same doer, not the same action: <b>two different ideas</b>.'),
    P(SH, '<b>Avrumi drew. Avrumi wrote.</b>', SO, 0, 'Avrumi did both: <b>the same doer</b>.'),
    P(SH, '<b>Binyamin waited. Tzvi waited.</b>', SO, 1, 'Both waited: <b>the same action</b>.'),
    P(SH, '<b>Nosson knocked. The rebbe opened the door.</b>', SO, 2, 'Not the same doer, not the same action: <b>two different ideas</b>.'),
    So('Sort: what do the two share?', SO, [['Dovid looked. Dovid found it.', 0], ['Yehuda ran. Nosson ran.', 1], ['The bell rang. The esrog was gone.', 2]], 'Dovid did both: <b>the same doer</b>. Both ran: <b>the same action</b>. The bell and the esrog: <b>two different ideas</b>.', { hint: 'Same name twice? Same action word twice? Or neither?' }),
    So('Sort: what do the two share?', SO, [['Binyamin waited. Tzvi waited.', 1], ['Avrumi drew. Avrumi wrote.', 0], ['The wind blew. The boys ate.', 2]], 'Both waited: <b>the same action</b>. Avrumi did both: <b>the same doer</b>. The wind and the boys: <b>two different ideas</b>.', { hint: 'Same name twice? Same action word twice? Or neither?' }),
    So('Sort: what do the two share?', SO, [['Nosson knocked. The rebbe opened the door.', 2], ['Yehuda sat. Binyamin sat.', 1], ['Nosson swept. Nosson mopped.', 0]], 'Different doers, different actions: <b>two different ideas</b>. Both sat: <b>the same action</b>. Nosson did both: <b>the same doer</b>.', { hint: 'Same name twice? Same action word twice? Or neither?' })
  ],
  L3: [
    B('Dovid ran and hid.', JB, 'Say Dovid once: <b>Dovid ran and hid.</b>', ['hides'], { show: S('Dovid ran. Dovid hid.'), alt: ['Dovid hid and ran.'] }),
    B('Yehuda and Nosson looked upstairs.', JB, 'Same action: <b>Yehuda and Nosson looked upstairs.</b>', ['looks'], { show: S('Yehuda looked upstairs. Nosson looked upstairs.'), alt: ['Nosson and Yehuda looked upstairs.'] }),
    B('The box was there, but the esrog was gone.', JB, 'A comma, then but.', ['goes'], { show: S('The box was there. The esrog was gone. (but)'), alt: ['The esrog was gone, but the box was there.'] }),
    B('Avrumi drew the esrog and showed the rebbe.', JB, 'Say Avrumi once.', ['shows'], { show: S('Avrumi drew the esrog. Avrumi showed the rebbe.'), alt: ['Avrumi showed the rebbe and drew the esrog.'] }),
    B('Binyamin and Tzvi waited outside.', JB, 'Same action: <b>Binyamin and Tzvi waited outside.</b>', ['waits'], { show: S('Binyamin waited outside. Tzvi waited outside.'), alt: ['Tzvi and Binyamin waited outside.'] }),
    B('Nosson knocked, and the rebbe opened the door.', JB, 'Two ideas: a comma, then and.', ['opens'], { show: S('Nosson knocked. The rebbe opened the door. (and)') })
  ],
  big: { label: 'Join the clue list', pic: '/pics/core-c45-b1-ch5.webp', alt: 'Rabbi Feldman stands by his desk beside the silver esrog box',
    lines: ['<b>Nosson\'s clue list:</b>', 'The bell rang. The box was empty. Dovid looked upstairs. Yehuda looked upstairs. Avrumi drew the esrog. Avrumi found a dot.'],
    steps: [
      P('Which two lines have the same action?', '', ['Dovid looked upstairs. Yehuda looked upstairs.', 'Avrumi drew the esrog. Avrumi found a dot.', 'The bell rang. The box was empty.'], 0, 'Both looked upstairs: <b>the same action</b>.', { pay: 'Same action!' }),
      B('Dovid and Yehuda looked upstairs.', 'Join them. Build it.', 'Same action: join the two boys.', ['looks'], { from: 'Dovid looked upstairs. Yehuda looked upstairs.', to: '*', alt: ['Yehuda and Dovid looked upstairs.'] }),
      B('Avrumi drew the esrog and found a dot.', 'Join them. Build it.', 'Same doer: say Avrumi once.', ['finds'], { from: 'Avrumi drew the esrog. Avrumi found a dot.', to: '*', alt: ['Avrumi found a dot and drew the esrog.'] }),
      B('The bell rang, and the box was empty.', 'Join them with a comma and and.', 'Two ideas: a comma, then and.', ['empties'], { from: 'The bell rang. The box was empty.', to: '*', alt: ['The box was empty, and the bell rang.'] }),
      B('Tzvi found a bag and gave it to the rebbe.', 'Add a line. Join them.', 'Same doer: say Tzvi once.', ['gives'], { to: '*', show: S('Tzvi found a bag. Tzvi gave it to the rebbe.') })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Yehuda looked, Nosson looked.</b>',
    opts: ['Same action: Yehuda and Nosson looked.', 'Put but between them.', 'Nothing is wrong with it.'], right: 0,
    why: 'Join the doers: <b>Yehuda and Nosson looked.</b>', pay: 'Joined!',
    fix: B('Yehuda and Nosson looked.', 'Fix it. Build it.', 'Same action: join the doers with and.', ['looks'], { alt: ['Nosson and Yehuda looked.'] }) },
  mixed: [
    P('Which word is the preposition?', '<b>The paper was under the radiator.</b>', ['paper', 'under', 'radiator'], 1, '<b>Under</b> shows where.'),
    P('Which word fits?', '<b>Nobody ___ the box.</b>', ['opened', 'didn\'t open', 'never opened'], 0, 'Nobody is the no-word, so: <b>opened</b>.'),
    P('Which word fits?', '<b>Dovid ran ___ than Tzvi.</b>', ['fast', 'faster', 'fastest'], 1, 'Two boys: <b>faster</b> than.')
  ],
  check: [
    P(BJ, '<b>Avrumi read. Avrumi smiled.</b>', ['Avrumi read, Avrumi smiled.', 'Avrumi read and smiled.', 'Avrumi and read smiled.'], 1, 'Say Avrumi once: <b>Avrumi read and smiled.</b>'),
    P(BJ, '<b>Dovid sang. Tzvi sang.</b>', ['Dovid and Tzvi sang.', 'Dovid sang and Tzvi.', 'Dovid, Tzvi, sang.'], 0, 'Same action: <b>Dovid and Tzvi sang.</b>'),
    P(BJ, '<b>We looked. The box was empty.</b>', ['We looked but, the box was empty.', 'We looked the box was empty.', 'We looked, but the box was empty.'], 2, 'A comma, then but: <b>We looked, but the box was empty.</b>'),
    P(SH, '<b>Nosson ran. Nosson jumped.</b>', SO, 0, 'Nosson did both: <b>the same doer</b>.'),
    P(SH, '<b>Yehuda sat. Binyamin sat.</b>', SO, 1, 'Both sat: <b>the same action</b>.'),
    P(SH, '<b>The wind blew. The boys ate.</b>', SO, 2, 'Not the same doer, not the same action: <b>two different ideas</b>.'),
    B('Dovid and Avrumi waited.', JB, 'Same action: join the doers.', ['waits'], { show: S('Dovid waited. Avrumi waited.'), alt: ['Avrumi and Dovid waited.'] }),
    B('Nosson swept the floor and fixed the chair.', JB, 'Say Nosson once.', ['fixes'], { show: S('Nosson swept the floor. Nosson fixed the chair.'), alt: ['Nosson fixed the chair and swept the floor.'] }),
    B('The bell rang, but nobody came.', JB, 'Two ideas: a comma, then but.', ['comes'], { show: S('The bell rang. Nobody came. (but)') }),
    W('Who is right?', '<b>Binyamin swept. Binyamin mopped.</b> How do you join them?', ['Yehuda', 'Binyamin swept, Binyamin mopped.'], ['Dovid', 'Binyamin swept and mopped.'], 1, 'Say Binyamin once: <b>Binyamin swept and mopped.</b>', { c: ['Avrumi', 'Binyamin and swept mopped.'] }),
    P(BJ, '<b>The box was shut. The esrog was safe.</b>', ['The box was shut and, the esrog was safe.', 'The box was shut, and the esrog was safe.', 'The box was shut the esrog was safe.'], 1, 'A comma, then and: <b>The box was shut, and the esrog was safe.</b>'),
    B('Yehuda opened the door and looked in.', JB, 'Say Yehuda once.', ['looks'], { show: S('Yehuda opened the door. Yehuda looked in.') })
  ],
  done: { say: 'I can join sentences!', pic: '/pics/core-c45-b1-ch8.webp', alt: 'The boys bring a notebook, a drawing and a tiny bag to the Rav\'s office',
    made: 'Nosson\'s clue list, joined', home: 'Join two short sentences about your day.' }
});
