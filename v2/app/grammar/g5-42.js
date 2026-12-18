/* v2/app/grammar/g5-42.js: Grammar Level 5, Lesson 42: Apostrophes, possessives and reflexive pronouns (MECH.L05.08). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 53. Our own sentences (her rule).
   Story: Book B1, the silver esrog box: the boys make a clue board in Room 12.
   The rules taught (each checked against words that could break them):
   - One owner: add 's (the boy's hat, Avrumi's drawing, the Rav's office).
   - More than one owner, the word already ends in s: add just ' (the boys' hats). A plural with no s adds 's (the men's coats).
   - Possessive pronouns never take an apostrophe (ours, theirs; Lesson 41).
   - A -self word points back to the doer: myself, yourself, himself, ourselves, themselves. Never hisself or theirselves.
   Two-right test: boy's and boys' are both real, so every owner item says how many own it (One, Six, All); a -self blank never offers
   him or them (he could mean someone else); builds that could start with the place word have it in alt; tworight.js run.
   Kept out: names ending in s (Moses' or Moses's: two ways); its and it's (Lesson 44); herself (our people are men and boys).
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Binyamin in the check (plan grammar-3L4-G5B-PLAN.md).
   Builds on: Level 5, Lesson 41: possessive pronouns. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var WHICH = 'Which one is right?', WR = 'Which one is written right?', FIT = 'Which word fits?', TO = 'Tap the 2 words that show an owner.',
  SELF = 'Build it with a -self word.', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var BINS = ['One owner', 'More than one'];
GRU({
  id: 'gr-g5-42', code: 'MECH.L05.08', shufPicks: true,
  skill: 'I can use apostrophes and -self words.',
  builds: 'Level 5, Lesson 41: possessive pronouns',
  game: { game: 'switch-yard', skill: 'MECH.L05.08' },
  alt: {
    'Dovid\'s ruler was under the radiator.': ['Under the radiator was Dovid\'s ruler.'],
    'The boys\' notes were on the desk.': ['On the desk were the boys\' notes.'],
    'The men\'s coats hung by the door.': ['By the door hung the men\'s coats.'],
    'We fixed it ourselves.': ['We ourselves fixed it.'],
    'They found it themselves.': ['They themselves found it.'],
    'We made the board ourselves.': ['We ourselves made the board.'],
    'They solved it themselves.': ['They themselves solved it.']
  },
  photos: [['/pics/core-c45-b1-ch7.webp', 'The boys lean close over Avrumi\'s drawing of an esrog as one points to a dark dot near the stem'], ['/pics/core-c45-b1-ch5.webp', 'Rabbi Feldman stands by his desk beside the silver esrog box as the boys listen and take notes']],
  hook: { label: 'One or six?', title: '<em>boy\'s</em> or <em>boys\'</em>?',
    pic: '/pics/core-c45-b1-ch7.webp', alt: 'The boys lean close over Avrumi\'s drawing of an esrog as one points to a dark dot near the stem',
    pair: [{ text: 'One boy: the <b>boy\'s</b> drawing' }, { text: 'Six boys: the <b>boys\'</b> drawings' }], point: 'One owner: add \'s. More than one, ending in s: add just \'.',
    lines: ['One boy: the boy\'s drawing.', 'Six boys: the boys\' drawings.'] },
  hookb: P(WHICH, S('<b>One</b> boy owns the notebook.'), ['the boy\'s notebook', 'the boys\' notebook', 'the boys notebook'], 0, 'One owner: <b>boy\'s</b>.', { pay: 'One boy!' }),
  warm: [
    P(FIT, S('The flashlight is ___.'), ['mine', 'my', 'me'], 0, 'No noun after it: <b>mine</b>.'),
    P(WR, '', ['Dr. Klein came at 4 p.m. today.', 'Dr Klein came at 4 p.m. today.', 'Dr. Klein came at 4 pm. today.'], 0, 'Every short form has its period: <b>Dr.</b> and <b>p.m.</b>')
  ],
  teach: [
    { label: 'one owner', title: 'One owner: <em>\'s</em>', text: 'Avrumi\'s drawing shows a dot.',
      steps: [['One owner: add \'s. <b>Avrumi\'s</b> drawing.', [0, 1], 'hA']],
      end: 'The Rav\'s office. The boy\'s hat.' },
    { label: 'more than one', title: 'More than one: <em>s\'</em>', text: 'The boys\' notebooks were full.',
      steps: [['Six boys. Boys ends in s, so add just \'.', [1, 2], 'hA']],
      end: 'No s at the end? Add \'s: the men\'s coats.' },
    { label: '-self words', title: 'Words that point back', text: 'Dovid hurt himself, and we helped ourselves.',
      steps: [['<b>himself</b> points back to Dovid.', [0, 2], 'hA'], ['<b>ourselves</b> points back to we.', [5, 7], 'hB']],
      end: 'myself, yourself, himself, ourselves, themselves. Never hisself.' }
  ],
  we: [
    P(WHICH, S('<b>Six</b> boys own the flashlights.'), ['the boys\' flashlights', 'the boy\'s flashlights', 'the boyes\' flashlights'], 0, 'More than one, ending in s: <b>boys\'</b>.', { hint: 'How many own them?' }),
    B('Avrumi\'s drawing shows a dot.', 'It is the drawing of Avrumi. Build it.', 'One owner: <b>Avrumi\'s</b>.', ['Avrumis'], { show: S('The drawing of Avrumi shows a dot.'), hint: 'One owner: add \'s.' }),
    P(FIT, S('Dovid taught ___ to whistle.'), ['himself', 'hisself', 'his'], 0, 'It points back to Dovid: <b>himself</b>.', { hint: 'Never hisself.' }),
    W('Who is right?', WR, ['Avrumi', 'The boys cleaned up theirselves.<br>Their is the owner word.'], ['Tzvi Hirsch', 'The boys cleaned up themselves.<br>Them plus selves.'], 1, 'Never theirselves: <b>themselves</b>.', { c: ['Binyamin', 'The boys cleaned up themself.<br>One -self word.'], pay: 'Tzvi Hirsch got it!' })
  ],
  levels: ['Level 1: one owner or more?', 'Level 2: write it right', 'Level 3: build it'],
  L1: [
    P(WHICH, S('<b>One</b> custodian has the keys.'), ['the custodian\'s keys', 'the custodians\' keys', 'the custodians keys'], 0, 'One owner: <b>custodian\'s</b>.'),
    P(WHICH, S('<b>Three</b> men have coats.'), ['the men\'s coats', 'the mens\' coats', 'the mens coats'], 0, 'Men has no s: add \'s. <b>men\'s</b>.'),
    T('Avrumi\'s drawing was in the boys\' room.', ['Avrumi\'s', 'boys\''], TO, '<b>Avrumi\'s</b> drawing, the <b>boys\'</b> room.'),
    P(WHICH, S('<b>All six</b> boys have bikes.'), ['the boys\' bikes', 'the boy\'s bikes', 'the boys bike\'s'], 0, 'More than one, ending in s: <b>boys\'</b>.'),
    P(FIT, S('The boys made the sign ___.'), ['themselves', 'theirselves', 'themself'], 0, 'It points back to the boys: <b>themselves</b>.'),
    P(FIT, S('I made ___ a sandwich.'), ['myself', 'meself', 'mine'], 0, 'It points back to I: <b>myself</b>.')
  ],
  L2: [
    P(WR, S('<b>One</b> Rav has an office.'), ['The Rav\'s office is upstairs.', 'The Ravs office is upstairs.', 'The Ravs\' office is upstairs.'], 0, 'One owner: <b>Rav\'s</b>.'),
    So('One owner or more than one?', BINS, [['the boy\'s hat', 0], ['the Rav\'s desk', 0], ['Dovid\'s ruler', 0], ['the boys\' hats', 1], ['the twins\' map', 1], ['the men\'s coats', 1]], 'One: <b>boy\'s, Rav\'s, Dovid\'s</b>. More than one: <b>boys\', twins\', men\'s</b>.'),
    B('We fixed it ourselves.', SELF, 'It points back to we: <b>ourselves</b>.', ['ourself'], { show: S('We fixed it with no help.') }),
    P(FIT, S('Yehuda told ___ to keep going.'), ['himself', 'himselves', 'he'], 0, 'It points back to Yehuda: <b>himself</b>.'),
    P(WR, S('<b>All</b> the boys have notebooks.'), ['the boys\' notebooks', 'the boys\'s notebooks', 'the boy\'s\' notebooks'], 0, 'More than one, ending in s: <b>boys\'</b>.'),
    T('The Rav\'s door and the boys\' bags were open.', ['Rav\'s', 'boys\''], TO, 'The <b>Rav\'s</b> door, the <b>boys\'</b> bags.')
  ],
  L3: [
    B('Dovid\'s ruler was under the radiator.', 'It is the ruler of Dovid. Build it.', 'One owner: <b>Dovid\'s</b>.', ['Dovids'], { show: S('The ruler of Dovid was under the radiator.') }),
    B('The boys\' notes were on the desk.', 'They are the notes of the boys. Build it.', 'More than one, ending in s: <b>boys\'</b>.', ['boy\'s'], { show: S('The notes of the boys were on the desk.') }),
    B('The men\'s coats hung by the door.', 'They are the coats of the men. Build it.', 'Men has no s: <b>men\'s</b>.', ['mens\''], { show: S('The coats of the men hung by the door.') }),
    B('They found it themselves.', SELF, 'It points back to they: <b>themselves</b>.', ['theirselves'], { show: S('They found it with no help.') })
  ],
  big: { label: 'Label the clue board', pic: '/pics/core-c45-b1-ch5.webp', alt: 'Rabbi Feldman stands by his desk beside the silver esrog box as the boys listen and take notes',
    lines: ['<b>The clue board in Room 12:</b>', 'Write each label. Show who owns it.'],
    steps: [
      B('This is the Rav\'s esrog.', 'One Rav owns it. Build the label.', 'One owner: <b>Rav\'s</b>.', ['Ravs'], { from: 'This is the esrog of the Rav.', to: 'This is the Rav\'s esrog.', pay: 'On the board!' }),
      B('These are the boys\' notes.', 'Six boys wrote them. Build the label.', 'More than one, ending in s: <b>boys\'</b>.', ['boy\'s'], { from: 'These are the notes of the boys.', to: 'These are the boys\' notes.' }),
      B('This is Dovid\'s ruler.', 'One boy owns it. Build the label.', 'One owner: <b>Dovid\'s</b>.', ['Dovids'], { from: 'This is the ruler of Dovid.', to: 'This is Dovid\'s ruler.' }),
      B('We made the board ourselves.', 'We needed no help. Build it.', 'It points back to we: <b>ourselves</b>.', ['ourself'], { from: 'We made the board with no help.', to: 'We made the board ourselves.' }),
      W('Who is right?', 'The twins share one map. Which label is right?', ['Avrumi', 'the twins\' map<br>Twins ends in s: just \'.'], ['Yehuda', 'the twin\'s map<br>Add \'s for an owner.'], 0, 'Two twins own it: <b>twins\'</b>.', { c: ['Tzvi Hirsch', 'the twins map<br>No apostrophe needed.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'All six boys were out in the rain. Binyamin wrote: <b>The boy\'s hats were wet.</b>',
    opts: ['Six boys own them: it should be boys\'.', 'Hats should be hat.', 'Nothing. It is right.'], right: 0,
    why: 'More than one owner: <b>The boys\' hats were wet.</b>', pay: 'Boys\'!',
    fix: B('The boys\' hats were wet.', FIX, 'More than one, ending in s: <b>boys\'</b>.', ['boy\'s']) },
  mixed: [
    P('Which owner word fits?', S('Is this ___ notebook?'), ['your', 'yours', 'you'], 0, 'Before the noun notebook: <b>your</b>.'),
    P(WR, '', ['Mr. Gomez came at 7 a.m. today.', 'Mr Gomez came at 7 a.m. today.', 'Mr. Gomez came at 7 a.m today.'], 0, 'Every short form has its period: <b>Mr.</b> and <b>a.m.</b>'),
    P('What does it mean?', S('They\'ll help.'), ['They will help.', 'They were helping.', 'They are a help.'], 0, '<b>They\'ll</b> = they will.'),
    P('Which verb fits?', S('Everybody ___ the clue board.'), ['likes', 'like', 'liking'], 0, 'Everybody is one: <b>likes</b>.')
  ],
  check: [
    P(WHICH, S('<b>One</b> boy has a flashlight.'), ['the boy\'s flashlight', 'the boys\' flashlight', 'the boys flashlight'], 0, 'One owner: <b>boy\'s</b>.'),
    P(WHICH, S('<b>All</b> the boys have pencils.'), ['the boys\' pencils', 'the boy\'s pencils', 'the boys pencil\'s'], 0, 'More than one, ending in s: <b>boys\'</b>.'),
    B('Yehuda\'s notebook was full.', 'It is the notebook of Yehuda. Build it.', 'One owner: <b>Yehuda\'s</b>.', ['Yehudas'], { show: S('The notebook of Yehuda was full.') }),
    P(FIT, S('Avrumi drew it ___.'), ['himself', 'his self', 'himselfs'], 0, 'It points back to Avrumi: <b>himself</b>.'),
    T('The Rav\'s office and the boys\' room are upstairs.', ['Rav\'s', 'boys\''], TO, 'The <b>Rav\'s</b> office, the <b>boys\'</b> room.'),
    W('Who is right?', 'Which one fits? <b>the ___ coats</b> (three men)', ['Tzvi Hirsch', 'mens\'<br>More than one: just \'.'], ['Binyamin', 'men\'s<br>Men has no s: add \'s.'], 1, 'Men has no s: <b>men\'s</b>.', { c: ['Yehuda', 'mens<br>No apostrophe.'] }),
    So('One owner or more than one?', BINS, [['the Rav\'s office', 0], ['the boys\' notes', 1], ['Avrumi\'s drawing', 0], ['the twins\' map', 1]], 'One: <b>Rav\'s, Avrumi\'s</b>. More than one: <b>boys\', twins\'</b>.'),
    P(FIT, S('We cleaned up the room ___.'), ['ourselves', 'ourself', 'ourselfs'], 0, 'It points back to we: <b>ourselves</b>.'),
    B('They solved it themselves.', SELF, 'It points back to they: <b>themselves</b>.', ['theirselves'], { show: S('They solved it with no help.') }),
    P(WR, '', ['The idea was ours.', 'The idea was our\'s.', 'The idea was ours\'.'], 0, 'A possessive pronoun has no apostrophe: <b>ours</b>.')
  ],
  done: { say: 'I can use apostrophes and -self words!', pic: '/pics/core-c45-b1-ch5.webp', alt: 'Rabbi Feldman stands by his desk beside the silver esrog box as the boys listen and take notes',
    made: 'The clue board labels', home: 'Name three things at home: Abba\'s, my brothers\', and one you made yourself.' }
});
