/* v2/app/grammar/g5-22.js: Grammar Level 5, Lesson 22: The noun in a prepositional phrase (GRAM.L05.19). Seat GR-B (plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 26. Our own sentences (her rule).
   One step past Lesson 21 (find the phrase): he finds the noun at its end, and learns that the subject is never inside a phrase
   (cover the phrase, the subject is left).
   The rules taught (each checked against words that could break them):
   - The noun at the end of the phrase belongs to the phrase.
   - The subject is never in a phrase: cover every phrase, and the subject is left.
   Break cases kept out: a pronoun at the end of the phrase (Lesson 68); a phrase inside a phrase (the box on the shelf in the room).
   Two-right test: each "cover the phrase" build has the noun of the phrase as its decoy; "The esrogim is silver." and the like are
   listed in notRight (the noun of the phrase is never the subject). tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Avrumi in the check.
   Builds on: Level 5, Lesson 21: prepositional phrases. Engine: gr-unit.js.
   Story: Book B1, the lost esrog: the boys write a clue list. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TN = 'Tap the last noun of each phrase.', COV = 'Cover the phrase. Build what is left.', SUB = 'What is the subject?',
  SORT = 'Sort each noun.', BN = ['the subject', 'in a phrase'], NIN = 'Which noun is in the phrase?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var NOT = 'The noun in the phrase is never the subject.';
GRU({
  id: 'gr-g5-22', code: 'GRAM.L05.19', shufPicks: true,
  skill: 'I can find the noun in a phrase.',
  builds: 'Level 5, Lesson 21: prepositional phrases',
  game: { game: 'switch-yard', skill: 'GRAM.L05.19' },
  notRight: { 'The esrogim is silver.': NOT, 'The esrog was new.': NOT, 'The class looked everywhere.': NOT, 'The Rav was short.': NOT,
    'The sukkah sang.': NOT, 'The boys was kind.': NOT, 'The shelf was empty.': NOT, 'The door was long.': NOT, 'The office was open.': NOT,
    'The stairs were wet.': NOT, 'The stem was dark.': NOT, 'The office was tiny.': NOT, 'The radiator was long.': NOT },
  photos: [['/pics/core-c45-b1-ch1-silverbox.webp', 'The rebbe shows the esrog in a silver box'], ['/pics/core-c45-b1-ch3-leaves.webp', 'Leaves on the stairs going up']],
  hook: { label: 'Cover it', title: 'What is it about?',
    pic: '/pics/core-c45-b1-ch1-silverbox.webp', alt: 'The rebbe shows the esrog in a silver box',
    pair: [{ text: 'The box <b>of esrogim</b> is silver.' }, { text: 'The box is silver.' }], point: 'Cover the phrase. The subject is left: box.',
    lines: ['The box of esrogim is silver.', 'The box is silver.'] },
  hookb: P(SUB, 'The box of esrogim is silver.', ['box', 'esrogim', 'is'], 0, 'Cover <b>of esrogim</b>. The box is silver.', { pay: 'Yes!' }),
  warm: [
    T('Dovid looked under the radiator.', ['under', 'the', 'radiator'], 'Tap every word in the phrase.', '<b>under</b> starts it. <b>radiator</b> ends it.'),
    P('Which word is a preposition?', 'The esrog was in the box.', ['in', 'was', 'box'], 0, '<b>in</b> tells where the esrog was.')
  ],
  teach: [
    { label: 'the noun', title: 'The noun at the end', text: 'The leaves on the stairs were wet.',
      steps: [['<b>on the stairs</b> is the phrase.', [2, 3, 4], 'hA'],
        ['The noun at its end: <b>stairs</b>.', [4], 'hB']],
      end: 'The noun at the end belongs to the phrase.' },
    { label: 'the subject', title: 'Cover the phrase', text: 'The box of esrogim is silver.',
      steps: [['Cover the phrase: <b>of esrogim</b>.', [2, 3], 'hA'],
        ['What is left? The box is silver. The subject: <b>box</b>.', [1], 'hB']],
      end: 'The subject is never in a phrase.' },
    { label: 'two phrases', title: 'Cover them all', text: 'A note from the boys was on the desk.',
      steps: [['Two phrases: <b>from the boys</b>, <b>on the desk</b>.', [2, 3, 4, 6, 7, 8], 'hA'],
        ['Cover them. The subject: <b>note</b>.', [1], 'hB']],
      end: 'Cover every phrase. The subject is left.' }
  ],
  we: [
    T('The boys in our class ran up the stairs.', ['class', 'stairs'], TN, '<b>in our class</b>, <b>up the stairs</b>: class and stairs end them.', { hint: 'Find in and up. Go to the noun after each.' }),
    B('The box is silver.', COV, 'Cover <b>of esrogim</b>. The subject: <b>box</b>.', ['esrogim'], { show: S('The box of esrogim is silver.'), hint: 'Which noun is not in the phrase?' }),
    W('Who is right?', 'The leaves on the stairs were wet.', ['Yehuda', 'The subject is <b>leaves</b>.<br>stairs is in the phrase.'], ['Binyamin', 'The subject is <b>stairs</b>.<br>It is right before were.'], 0, 'Cover <b>on the stairs</b>. The leaves were wet.', { c: ['Tzvi Hirsch', 'The subject is <b>on</b>.<br>It starts the phrase.'], hint: 'Cover the phrase first.', pay: 'Yehuda got it!' }),
    So(SORT, BN, [['note', 0], ['desk', 1], ['boys', 0], ['floor', 1]], 'Desk and floor end the phrases. Note and boys are the subjects.', { show: S('The note on the desk was new. The boys on the floor waited.'), hint: 'Cover each phrase first.' })
  ],
  levels: ['Level 1: the noun in the phrase', 'Level 2: cover it', 'Level 3: two phrases'],
  L1: [
    T('After recess, the box on the shelf was empty.', ['recess', 'shelf'], TN, '<b>After recess</b>, <b>on the shelf</b>: recess and shelf end them.'),
    T('The rebbe put the esrog in the box before Sukkos.', ['box', 'Sukkos'], TN, '<b>in the box</b>, <b>before Sukkos</b>: box and Sukkos end them.'),
    P(NIN, 'The esrog in the silver box was gone.', ['box', 'esrog', 'gone'], 0, '<b>in the silver box</b>: the noun at the end is box.'),
    T('During reading, a boy with a notebook whispered.', ['reading', 'notebook'], TN, '<b>During reading</b>, <b>with a notebook</b>.'),
    B('The drawing was new.', COV, 'Cover <b>of the esrog</b>. The subject: <b>drawing</b>.', ['esrog'], { show: S('The drawing of the esrog was new.') })
  ],
  L2: [
    B('The boys looked everywhere.', COV, 'Cover <b>in our class</b>. The subject: <b>boys</b>.', ['class'], { show: S('The boys in our class looked everywhere.') }),
    So(SORT, BN, [['leaves', 0], ['stairs', 1], ['ruler', 0], ['radiator', 1]], 'Stairs and radiator end the phrases. Leaves and ruler are the subjects.', { show: S('The leaves on the stairs were red. The ruler behind the radiator was long.') }),
    P(SUB, 'The door of the office was open.', ['door', 'office', 'open'], 0, 'Cover <b>of the office</b>. The door was open.'),
    B('The note was short.', COV, 'Cover <b>from the Rav</b>. The subject: <b>note</b>.', ['Rav'], { show: S('The note from the Rav was short.') }),
    P(SUB, 'A dot near the stem was dark.', ['dot', 'stem', 'dark'], 0, 'Cover <b>near the stem</b>. A dot was dark.')
  ],
  L3: [
    T('The boys in the hall ran to the office.', ['hall', 'office'], TN, '<b>in the hall</b>, <b>to the office</b>: hall and office end them.'),
    So(SORT, BN, [['box', 0], ['shelf', 1], ['custodian', 0], ['door', 1]], 'Shelf and door end the phrases. Box and custodian are the subjects.', { show: S('The box on the shelf was empty. The custodian at the door waved.') }),
    B('The crew sang.', COV, 'Cover <b>in the sukkah</b>. The subject: <b>crew</b>.', ['sukkah'], { show: S('The crew in the sukkah sang.') }),
    P(SUB, 'The wind in the sukkah was strong.', ['wind', 'sukkah', 'strong'], 0, 'Cover <b>in the sukkah</b>. The wind was strong.')
  ],
  big: { label: 'Make the clue list', pic: '/pics/core-c45-b1-ch3-leaves.webp', alt: 'Leaves on the stairs going up',
    lines: ['<b>Our clue list, first try:</b>', 'The leaves on the stairs were wet. The dot near the stem was dark. The bag from the office was tiny. The ruler behind the radiator was long.'],
    steps: [
      B('The leaves were wet.', COV, 'Cover <b>on the stairs</b>. The clue is about the leaves.', ['stairs'], { from: 'The leaves on the stairs were wet.', to: '*', pay: 'On the list!' }),
      B('The dot was dark.', COV, 'Cover <b>near the stem</b>. The clue is about the dot.', ['stem'], { from: 'The dot near the stem was dark.', to: '*' }),
      B('The bag was tiny.', COV, 'Cover <b>from the office</b>. The clue is about the bag.', ['office'], { from: 'The bag from the office was tiny.', to: '*' }),
      B('The ruler was long.', COV, 'Cover <b>behind the radiator</b>. The clue is about the ruler.', ['radiator'], { from: 'The ruler behind the radiator was long.', to: '*' }),
      W('Who is right?', 'The esrog in the silver box was safe.', ['Binyamin', 'The subject is <b>esrog</b>.<br>box is in the phrase.'], ['Tzvi Hirsch', 'The subject is <b>box</b>.<br>It is right before was.'], 0, 'Cover <b>in the silver box</b>. The esrog was safe.', { c: ['Avrumi', 'The subject is <b>in</b>.<br>It starts the phrase.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'The note from the boys was kind.<br>Tzvi Hirsch wrote: the subject is <b>boys</b>.',
    opts: ['boys is in the phrase. The subject is note.', 'The subject is kind.', 'Nothing. It is right.'], right: 0,
    why: 'Cover <b>from the boys</b>. The note was kind.', pay: 'You got it!',
    fix: B('The note was kind.', COV, 'Cover <b>from the boys</b>. The subject: <b>note</b>.', ['boys'], { show: S('The note from the boys was kind.') }) },
  mixed: [
    P('Which one is a prepositional phrase?', '', ['under the desk', 'the wooden desk', 'he sat'], 0, '<b>under</b> starts it. <b>desk</b> ends it.'),
    P('Which one is right?', 'Many boys own the coats.', ['the boys\' coats', 'the boy\'s coats', 'the boys coats'], 0, 'Many owners that end in s: <b>boys\'</b>.'),
    P('Which one is right?', '', ['Sukkos comes in Tishrei.', 'Sukkos comes in tishrei.', 'sukkos comes in Tishrei.'], 0, 'Names and months get capitals.'),
    P('Which plural is right?', 'one shelf, two ___', ['shelves', 'shelfs', 'shelfes'], 0, 'One shelf, two <b>shelves</b>.')
  ],
  check: [
    T('The boys in our class looked under the rug.', ['class', 'rug'], TN, '<b>in our class</b>, <b>under the rug</b>: class and rug end them.'),
    B('The box was empty.', COV, 'Cover <b>on the shelf</b>. The subject: <b>box</b>.', ['shelf'], { show: S('The box on the shelf was empty.') }),
    So(SORT, BN, [['esrog', 0], ['box', 1], ['rebbe', 0], ['sukkah', 1]], 'Box and sukkah end the phrases. Esrog and rebbe are the subjects.', { show: S('The esrog in the box was green. The rebbe in the sukkah smiled.') }),
    W('Who is right?', 'The bell over the door rang.', ['Avrumi', 'The subject is <b>bell</b>.<br>door is in the phrase.'], ['Yehuda', 'The subject is <b>door</b>.<br>It is right before rang.'], 0, 'Cover <b>over the door</b>. The bell rang.', { c: ['Binyamin', 'The subject is <b>over</b>.<br>It starts the phrase.'] }),
    P(SUB, 'The lamp on the desk was bright.', ['lamp', 'desk', 'bright'], 0, 'Cover <b>on the desk</b>. The lamp was bright.'),
    T('After lunch, a boy from the office came.', ['lunch', 'office'], TN, '<b>After lunch</b>, <b>from the office</b>.'),
    B('The rope was long.', COV, 'Cover <b>behind the door</b>. The subject: <b>rope</b>.', ['door'], { show: S('The rope behind the door was long.') }),
    P(NIN, 'The key under the mat was rusty.', ['mat', 'key', 'rusty'], 0, '<b>under the mat</b>: the noun at the end is mat.'),
    So(SORT, BN, [['custodian', 0], ['hall', 1], ['notebook', 0], ['bag', 1]], 'Hall and bag end the phrases. Custodian and notebook are the subjects.', { show: S('The custodian in the hall smiled. The notebook in the bag was wet.') }),
    T('The rebbe walked to the shul with Avrumi.', ['shul', 'Avrumi'], TN, '<b>to the shul</b>, <b>with Avrumi</b>.'),
    B('The window was open.', COV, 'Cover <b>of the office</b>. The subject: <b>window</b>.', ['office'], { show: S('The window of the office was open.') }),
    P(SUB, 'The boys near the gate waited.', ['boys', 'gate', 'waited'], 0, 'Cover <b>near the gate</b>. The boys waited.')
  ],
  done: { say: 'I can find the noun in a phrase!', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'Rabbi Feldman and the boys lean in, delighted',
    made: 'Our clue list', home: 'Say: The cup on the table is red. What is it about?' }
});
