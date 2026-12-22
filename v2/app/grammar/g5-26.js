/* v2/app/grammar/g5-26.js: Grammar Level 5, Lesson 26: Past, present and future (GRAM.L05.22). Seat G5-TAIL (took GR-B over 2026-12-22; plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 30. Our own sentences (her rule).
   One step past Level 4, Lesson 13 (verb tenses): the time word decides the verb; past -ed with its spelling; will + verb for later.
   The rules taught (each checked against words that could break them):
   - The time word decides: yesterday, last week = past; every day, now = present; tomorrow, next week = future.
   - Past: add -ed. Short word ending in one vowel and one consonant: double it (stop, stopped). Ends in consonant + y: y to i (carry, carried).
   - Six verbs change instead: go went, come came, see saw, make made, take took, find found.
   - Future: will + the plain verb (will look, never will looked).
   Break cases kept out: -ing forms; any other irregular past; a time that fits two tenses (this morning, today); verbs ending in e (-d only).
   Two-right test: every build has one time word, and its decoys are the wrong time or the wrong spelling. tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Tzvi Hirsch in the check.
   Builds on: Level 4, Lesson 13: verb tenses. Engine: gr-unit.js.
   Story: Book B1, the lost esrog: the boys keep the case notes. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var VF = 'Which verb fits?', TT = 'Tap the time word and the verb.', BT = 'Look at the time word. Build it.', SP = 'Which is spelled right?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-26', code: 'GRAM.L05.22', shufPicks: true,
  skill: 'I can use the past, present and future.',
  builds: 'Level 4, Lesson 13: verb tenses',
  game: { game: 'switch-yard', skill: 'GRAM.L05.22' },
  alt: {
    'Yesterday Nosson stopped at the door.': ['Nosson stopped at the door yesterday.'],
    'Yesterday Yehuda carried the box.': ['Yehuda carried the box yesterday.'],
    'Tomorrow Avrumi will ask the Rav.': ['Avrumi will ask the Rav tomorrow.'],
    'Last week Avrumi found a dark dot.': ['Avrumi found a dark dot last week.'],
    'Yesterday the boys took the notebook.': ['The boys took the notebook yesterday.'],
    'Next week Dovid will draw the esrog.': ['Dovid will draw the esrog next week.'],
    'Yesterday Tzvi Hirsch hurried up the stairs.': ['Tzvi Hirsch hurried up the stairs yesterday.'],
    'Yesterday we searched every room.': ['We searched every room yesterday.'],
    'Every day Rabbi Feldman checks the box.': ['Rabbi Feldman checks the box every day.'],
    'Yesterday Dovid dropped the ruler.': ['Dovid dropped the ruler yesterday.'],
    'Tomorrow we will look again.': ['We will look again tomorrow.'],
    'Yesterday Dovid stopped by the radiator.': ['Dovid stopped by the radiator yesterday.'],
    'Yesterday we went to the Rav.': ['We went to the Rav yesterday.']
  },
  photos: [['/pics/core-c45-b1-ch1-empty.webp', 'After recess, the silver box is open and empty'], ['/pics/core-c45-b1-ch6.webp', 'Dovid lies flat on the floor sliding a taped ruler behind an old radiator']],
  hook: { label: 'Look at the time word', title: 'Which one is right?',
    pic: '/pics/core-c45-b1-ch1-empty.webp', alt: 'After recess, the silver box is open and empty',
    pair: [{ text: 'Yesterday the esrog is gone.' }, { text: '<b>Yesterday</b> the esrog <b>was</b> gone.' }], point: 'Yesterday is the past. Was is the past.',
    lines: ['Yesterday the esrog is gone.', 'Yesterday the esrog was gone.'] },
  hookb: P(VF, S('Yesterday we ___ the box.'), ['opened', 'open', 'will open'], 0, '<b>Yesterday</b> is the past: <b>opened</b>.', { pay: 'Yes!' }),
  warm: [
    P(VF, S('The box of maps ___ heavy.'), ['is', 'are', 'were'], 0, 'Cover <b>of maps</b>. The box <b>is</b>.'),
    P('Which verb is stronger?', S('Dovid ___ up the stairs. (went very fast)'), ['dashed', 'walked slowly', 'went'], 0, 'Went very fast: <b>dashed</b>.')
  ],
  teach: [
    { label: 'past', title: 'Yesterday: the past', text: 'Yesterday Dovid looked in the box.',
      steps: [['The time word: <b>Yesterday</b>. It already happened.', [0], 'hA'],
        ['Past: add <b>-ed</b>. look, <b>looked</b>.', [2], 'hB']],
      end: 'Yesterday, last week: add -ed.' },
    { label: 'now, later', title: 'Every day and tomorrow', text: 'Every day Dovid looks. Tomorrow Dovid will look.',
      steps: [['<b>Every day</b>: now. <b>looks</b>.', [0, 1, 3], 'hA'],
        ['<b>Tomorrow</b>: later. <b>will look</b>.', [4, 6, 7], 'hB']],
      end: 'Later: will and the plain verb.' },
    { label: 'spell it', title: 'Spell the past', text: 'stop stopped carry carried go went',
      steps: [['stop: double the p. <b>stopped</b>.', [0, 1], 'hA'],
        ['carry: y turns to i. <b>carried</b>.', [2, 3], 'hB'],
        ['Some verbs change: go, <b>went</b>.', [4, 5], 'hC']],
      end: 'These change: went, came, saw, made, took, found.' }
  ],
  we: [
    P(VF, S('Tomorrow Avrumi ___ the Rav.'), ['will ask', 'asked', 'will asked'], 0, '<b>Tomorrow</b> is later: <b>will ask</b>.', { hint: 'Find the time word first.' }),
    T('Yesterday Dovid searched the stairs.', ['Yesterday', 'searched'], TT, '<b>Yesterday</b>: past. <b>searched</b>.', { hint: 'Yesterday tells when.' }),
    W('Who is right?', S('Every day Rabbi Feldman ___ the box.'), ['Yehuda', '<b>checks</b>.<br>Every day is now.'], ['Binyamin', '<b>checked</b>.<br>It already happened.'], 0, '<b>Every day</b> is now: <b>checks</b>.', { c: ['Tzvi Hirsch', '<b>will check</b>.<br>He does it later.'], hint: 'Find the time word.', pay: 'Yehuda got it!' }),
    B('Yesterday Nosson stopped at the door.', BT, 'stop: double the p. <b>stopped</b>.', ['stoped', 'stops'], { show: S('Yesterday Nosson ___ at the door. (stop)'), hint: 'stop: double the p.' })
  ],
  levels: ['Level 1: the time word', 'Level 2: spell the past', 'Level 3: verbs that change'],
  L1: [
    So('When did it happen?', ['past', 'now', 'later'], [['Yesterday we looked.', 0], ['Every day we look.', 1], ['Tomorrow we will look.', 2], ['Last week we looked.', 0], ['Next week we will look.', 2]], 'Yesterday, last week: past. Every day: now. Tomorrow, next week: later.'),
    P(VF, S('Next week Dovid ___ the esrog.'), ['will draw', 'drawed', 'draws'], 0, '<b>Next week</b> is later: <b>will draw</b>.'),
    B('Every day Rabbi Feldman checks the box.', BT, '<b>Every day</b> is now: <b>checks</b>.', ['checked', 'check'], { show: S('Every day Rabbi Feldman ___ the box. (check)') }),
    T('Last week Avrumi asked the rebbe.', ['Last', 'week', 'asked'], TT, '<b>Last week</b>: past. <b>asked</b>.'),
    P(VF, S('Yesterday the boys ___ the room.'), ['cleaned', 'clean', 'will clean'], 0, '<b>Yesterday</b> is the past: <b>cleaned</b>.')
  ],
  L2: [
    P(SP, S('Yesterday Dovid ___ the ruler. (drop)'), ['dropped', 'droped', 'dropt'], 0, 'drop: double the p. <b>dropped</b>.'),
    B('Yesterday Yehuda carried the box.', BT, 'carry: y turns to i. <b>carried</b>.', ['carryed', 'carries'], { show: S('Yesterday Yehuda ___ the box. (carry)') }),
    So('Spelled right or wrong?', ['right', 'wrong'], [['stopped', 0], ['stoped', 1], ['carried', 0], ['carryed', 1], ['hurried', 0], ['hurryed', 1]], 'Double the last letter: stopped. y turns to i: carried, hurried.'),
    B('Yesterday Tzvi Hirsch hurried up the stairs.', BT, 'hurry: y turns to i. <b>hurried</b>.', ['hurryed', 'hurries'], { show: S('Yesterday Tzvi Hirsch ___ up the stairs. (hurry)') }),
    P(SP, S('Last week we ___ the leaves. (try)'), ['tried', 'tryed', 'tryd'], 0, 'try: y turns to i. <b>tried</b>.')
  ],
  L3: [
    P(VF, S('Yesterday we ___ leaves on the stairs. (see)'), ['saw', 'seed', 'seen'], 0, 'see changes: <b>saw</b>.'),
    B('Last week Avrumi found a dark dot.', BT, 'find changes: <b>found</b>.', ['finded', 'finds'], { show: S('Last week Avrumi ___ a dark dot. (find)') }),
    F('Tap every verb that changes in the past.', ['go', 'look', 'take', 'stop', 'make', 'carry'], ['go', 'take', 'make'], 'go, <b>went</b>. take, <b>took</b>. make, <b>made</b>.'),
    B('Yesterday the boys took the notebook.', BT, 'take changes: <b>took</b>.', ['taked', 'take'], { show: S('Yesterday the boys ___ the notebook. (take)') }),
    P(VF, S('Last week the boys ___ to the Rav. (go)'), ['went', 'goed', 'will go'], 0, 'go changes: <b>went</b>.')
  ],
  big: { label: 'Fix the case notes', pic: '/pics/core-c45-b1-ch6.webp', alt: 'Dovid lies flat on the floor sliding a taped ruler behind an old radiator',
    lines: ['<b>The case notes, first try:</b>', 'Yesterday Dovid stoped by the radiator. He finded a yellow paper. Tomorrow we will looked again.'],
    steps: [
      B('Yesterday Dovid stopped by the radiator.', 'Fix the verb. Build it.', 'stop: double the p. <b>stopped</b>.', ['stoped', 'stops'], { from: 'Yesterday Dovid stoped by the radiator.', to: '*', pay: 'In the notes!' }),
      B('He found a yellow paper.', 'Fix the verb. Build it.', 'find changes: <b>found</b>.', ['finded', 'finds'], { from: 'He finded a yellow paper.', to: '*' }),
      B('Tomorrow we will look again.', 'Fix the verb. Build it.', 'Later: will and the plain verb. <b>will look</b>.', ['looked', 'looks'], { from: 'Tomorrow we will looked again.', to: '*' }),
      W('Who is right?', S('Yesterday the rebbe ___ the window. (close)'), ['Binyamin', '<b>closed</b>.<br>Yesterday is the past.'], ['Tzvi Hirsch', '<b>will close</b>.<br>He closes it later.'], 0, '<b>Yesterday</b> is the past: <b>closed</b>.', { c: ['Yehuda', '<b>closes</b>.<br>He closes it every day.'] })
    ] },
  oops: { who: 'Nosson', say: 'Nosson wrote this. What went wrong?', wrote: 'Nosson wrote: <b>Yesterday we goed to the Rav.</b>',
    opts: ['go changes: went.', 'It needs will go.', 'Nothing is wrong with this sentence.'], right: 0,
    why: 'go changes: <b>Yesterday we went to the Rav.</b>', pay: 'Sharp!',
    fix: B('Yesterday we went to the Rav.', BT, 'go changes: <b>went</b>.', ['goed', 'go'], { show: S('Yesterday we ___ to the Rav. (go)') }) },
  mixed: [
    P(VF, S('Avrumi and Yehuda ___ ready.'), ['are', 'is', 'was'], 0, 'Two subjects joined by and: <b>are</b>.'),
    P('Which verb is stronger?', S('Nosson ___ the news. (said it softly)'), ['whispered', 'said it', 'shouted out loud'], 0, 'Said softly: <b>whispered</b>.'),
    P('Which word is the subject?', S('The leaves on the stairs were wet.'), ['leaves', 'stairs', 'the stairs'], 0, 'Cover <b>on the stairs</b>. The leaves were wet.'),
    P('Which words are the prepositional phrase?', S('Dovid looked behind the radiator.'), ['behind the radiator', 'Dovid looked', 'looked behind the radiator'], 0, '<b>behind</b> starts it. <b>radiator</b> ends it.')
  ],
  check: [
    P(VF, S('Yesterday Yehuda ___ the window.'), ['opened', 'opens', 'will open'], 0, '<b>Yesterday</b> is the past: <b>opened</b>.'),
    T('Tomorrow Dovid will ask the custodian.', ['Tomorrow', 'will', 'ask'], TT, '<b>Tomorrow</b>: later. <b>will ask</b>.'),
    B('Yesterday Dovid dropped the ruler.', BT, 'drop: double the p. <b>dropped</b>.', ['droped', 'drops'], { show: S('Yesterday Dovid ___ the ruler. (drop)') }),
    W('Who is right?', S('Last week Avrumi ___ a drawing. (make)'), ['Tzvi Hirsch', '<b>made</b>.<br>make changes in the past.'], ['Yehuda', '<b>maked</b>.<br>Past adds -ed.'], 0, 'make changes: <b>made</b>.', { c: ['Binyamin', '<b>makes</b>.<br>He makes it every day.'] }),
    So('When did it happen?', ['past', 'now', 'later'], [['Yesterday he came.', 0], ['Every day he comes.', 1], ['Tomorrow he will come.', 2], ['Next week he will come.', 2]], 'Yesterday: past. Every day: now. Tomorrow, next week: later.'),
    P(SP, S('Yesterday the boys ___ the box. (carry)'), ['carried', 'carryed', 'carred'], 0, 'carry: y turns to i. <b>carried</b>.'),
    B('Yesterday we searched every room.', BT, '<b>Yesterday</b> is the past: <b>searched</b>.', ['search', 'searches'], { show: S('Yesterday we ___ every room. (search)') }),
    P(VF, S('Last week Nosson ___ to the third floor. (come)'), ['came', 'comed', 'will come'], 0, 'come changes: <b>came</b>.'),
    F('Tap every verb that changes in the past.', ['see', 'hop', 'find', 'try', 'come', 'ask'], ['see', 'find', 'come'], 'see, <b>saw</b>. find, <b>found</b>. come, <b>came</b>.'),
    B('Tomorrow Avrumi will ask the Rav.', BT, 'Later: will and the plain verb. <b>will ask</b>.', ['asked', 'asks'], { show: S('Tomorrow Avrumi ___ the Rav. (ask)') }),
    P(VF, S('Every day the boys ___ the window. (check)'), ['check', 'checked', 'will checked'], 0, '<b>Every day</b> is now: <b>check</b>.'),
    P(SP, S('Last week we ___ by the stairs. (stop)'), ['stopped', 'stoped', 'stopd'], 0, 'stop: double the p. <b>stopped</b>.')
  ],
  done: { say: 'I can use the past, present and future!', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'Rabbi Feldman and the six boys lean in, delighted',
    made: 'The case notes', home: 'Tell one thing you did yesterday. Then one thing you will do tomorrow.' }
});
