/* v2/app/grammar/g4-35.js: Grammar Level 4, Lesson 35: to, too, two (GRAM.L04.34). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - two is the number 2 (it has a w, like twin and twelve);
   - too means also, or more than enough (too hot); it has an extra o;
   - to points the way: to a place (to the office) or to an action (to look).
   Two-right test on every blank: "came to" (woke up) and "looked to" are real English, so no blank ends a sentence after
   came or a verb that takes to; every "too = also" blank comes after a thing (a turn too, one too). Every sort card ends with a mark.
   Each of to, too and two is the answer in practice and in the check.
   Builds on: Level 4, Lesson 34: joining sentences; their, there, they're (Lesson 24) in the mixed review.
   Engine: gr-unit.js. Story: Book B1, The Missing Esrog (Yehuda writes a note to the rebbe). */
var B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?';
var TTT = ['to', 'too', 'two'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-35', code: 'GRAM.L04.34',
  skill: 'I can choose to, too or two.',
  builds: 'Level 4, Lesson 34: joining sentences',
  game: { game: 'switch-yard', skill: 'GRAM.L04.34' },
  alt: {},
  photos: [['/pics/core-c45-b1-ch7.webp', 'The boys look at Avrumi\'s drawing of an esrog with one dark dot'], ['/pics/core-c45-b1-ch1-silverbox.webp', 'The rebbe shows the esrog in a silver box'], ['/pics/core-c45-b1-ch9b.webp', 'Rabbi Feldman and the boys lean in around his desk']],
  hook: { label: 'to, too, two', title: 'Three words, <em>one</em> sound',
    pic: '/pics/core-c45-b1-ch7.webp', alt: 'The boys look at Avrumi\'s drawing of an esrog with one dark dot',
    pair: [{ text: 'We found <b>two</b> clues.' }, { text: 'The dot is <b>too</b> small <b>to</b> see.' }], point: 'They sound the same. The meaning tells you which one.',
    lines: ['We found <b>two</b> clues.', 'The dot is <b>too</b> small <b>to</b> see.', 'Today: to, too and two.'] },
  hookb: P(FIT, '<b>Avrumi found ___ dots.</b>', TTT, 2, 'The number 2: <b>two</b>.', { pay: 'Two!' }),
  warm: [
    P('Which joins them best?', '<b>Dovid sat. Dovid read.</b>', ['Dovid sat and read.', 'Dovid sat, Dovid read.', 'Dovid and sat read.'], 0, 'Say Dovid once: <b>Dovid sat and read.</b>'),
    P('What do the two share?', '<b>Yehuda sang. Nosson sang.</b>', ['the same doer', 'the same action', 'two different ideas'], 1, 'Both sang: <b>the same action</b>.')
  ],
  teach: [
    { label: 'two', title: '<em>Two</em> is a number.', text: 'We found two clues.',
      steps: [['<b>Two</b> means 2.', [2], 'hB'], ['It has a w, like twin.', []]],
      end: 'Two is the number 2.' },
    { label: 'too: also', title: '<em>Too</em> can mean also.', text: 'Nosson wants a turn too.',
      steps: [['<b>Too</b> means also.', [4], 'hB'], ['Nosson wants one also.', []]],
      end: 'Too can mean also.' },
    { label: 'too: very', title: '<em>Too</em> can mean too much.', text: 'The box was too heavy.',
      steps: [['<b>Too heavy</b>: more than he can lift.', [3, 4], 'hB'], ['Too has an extra o: more than enough.', []]],
      end: 'Too can mean more than enough.' },
    { label: 'to', title: '<em>To</em> points the way.', text: 'We walked to the office to ask.',
      steps: [['<b>To the office</b>: where we walked.', [2], 'hB'], ['<b>To ask</b>: what we did there.', [5], 'hA']],
      end: 'To points to a place or to an action.' }
  ],
  we: [
    P(FIT, '<b>Binyamin has ___ brothers.</b>', TTT, 2, 'The number 2: <b>two</b>.', { hint: 'Is it a number?' }),
    P(FIT, '<b>Dovid looked upstairs. Nosson looked upstairs ___.</b>', TTT, 1, 'Also: <b>too</b>.', { hint: 'Nosson did it also.' }),
    So('Sort them. Which word fits?', TTT, [['We have ___ eyes.', 2], ['I am ___ tired.', 1], ['Go ___ bed.', 0], ['Walk ___ shul.', 0], ['I see ___ cats.', 2], ['The soup is ___ hot.', 1]], 'to: <b>Go to bed. Walk to shul.</b> too: <b>too tired, too hot</b>. two: <b>two eyes, two cats</b>.'),
    W('Who is right?', '<b>It is ___ cold to swim.</b> Which word fits?', ['Avrumi', 'to'], ['Yehuda', 'two'], 2, 'More than enough: <b>too</b> cold.', { c: ['Dovid', 'too'], pay: 'Dovid got it!' })
  ],
  levels: ['Level 1: which one?', 'Level 2: sort and spot', 'Level 3: build it'],
  L1: [
    P(FIT, '<b>Tzvi has ___ hats.</b>', TTT, 2, 'The number 2: <b>two</b>.'),
    P(FIT, '<b>The tea is ___ hot.</b>', TTT, 1, 'More than enough: <b>too</b> hot.'),
    P(FIT, '<b>Yehuda wants a drawing ___.</b>', TTT, 1, 'Also: <b>too</b>.'),
    P(FIT, '<b>We walked ___ the sukkah.</b>', TTT, 0, 'Where we walked: <b>to</b> the sukkah.'),
    P(FIT, '<b>The rebbe gave us ___ minutes.</b>', TTT, 2, 'The number 2: <b>two</b>.'),
    P(FIT, '<b>Dovid needs ___ find his pen.</b>', TTT, 0, 'To an action: <b>to</b> find.')
  ],
  L2: [
    So('Sort them. Which word fits?', TTT, [['Run ___ the van.', 0], ['It is ___ big.', 1], ['I have ___ hands.', 2], ['I want ___ eat.', 0], ['The bag is ___ full.', 1], ['We need ___ more.', 2]], 'to: <b>to the van, to eat</b>. too: <b>too big, too full</b>. two: <b>two hands, two more</b>.'),
    P('Which one is right?', '', ['I want to go too.', 'I want too go to.', 'I want two go too.'], 0, '<b>To</b> go (an action), <b>too</b> (also).'),
    P(FIT, '<b>Nosson ran ___ the door.</b>', TTT, 0, 'Where he ran: <b>to</b> the door.'),
    P(FIT, '<b>It is ___ late to play.</b>', TTT, 1, 'More than enough: <b>too</b> late.'),
    P('Which one is right?', '', ['Two boys came too.', 'Too boys came to.', 'To boys came two.'], 0, '<b>Two</b> boys (2), came <b>too</b> (also).'),
    P(FIT, '<b>Avrumi has ___ pens.</b>', TTT, 2, 'The number 2: <b>two</b>.')
  ],
  L3: [
    B('We have two clues.', 'Build it. Use the right word.', 'The number 2: <b>two</b>.', ['to'], { show: S('We have ___ clues. (2)') }),
    B('Avrumi wants a turn too.', 'Build it. Use the right word.', 'Also: <b>too</b>.', ['two'], { show: S('Avrumi wants a turn ___. (also)') }),
    B('We walked to the office.', 'Build it. Use the right word.', 'Where: <b>to</b> the office.', ['two'], { show: S('We walked ___ the office. (where?)') }),
    B('The box was too heavy.', 'Build it. Use the right word.', 'More than enough: <b>too</b> heavy.', ['to'], { show: S('The box was ___ heavy. (more than he could lift)') }),
    B('I want to look too.', 'Build it. Use the right words.', '<b>To</b> look (an action), <b>too</b> (also).', ['two'], { show: S('I want ___ look ___. (also)') }),
    B('Two boys went to the office.', 'Build it. Use the right words.', '<b>Two</b> boys, <b>to</b> the office.', ['to'], { show: S('___ boys went ___ the office. (2)') })
  ],
  big: { label: 'Fix the note to the rebbe', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'Rabbi Feldman and the boys lean in around his desk',
    lines: ['<b>Yehuda\'s note:</b>', 'Rebbe, we found a clue. The dot is two small to see. Can we come too your office?'],
    steps: [
      GR.tap('Rebbe, we found a clue. The dot is two small to see. Can we come too your office?', ['two', 'too'], 'Tap the 2 wrong words.', '<b>Two</b> should be too (too small). <b>Too</b> should be to (to your office).', { pay: 'Found both!' }),
      B('The dot is too small to see.', 'Fix the line. Build it.', '<b>Too</b> small (more than enough), <b>to</b> see (an action).', ['two'], { from: 'The dot is two small to see.', to: '*' }),
      B('Can we come to your office?', 'Fix the line. Build it.', 'Where: <b>to</b> your office.', ['two'], { from: 'Can we come too your office?', to: '*' }),
      B('We have two questions.', 'Add a line. How many? (2)', 'The number 2: <b>two</b>.', ['to'], { to: '*', show: S('We have ___ questions. (2)') }),
      B('Nosson wants to come too.', 'Add a line. Nosson wants to come also.', '<b>To</b> come, <b>too</b> (also).', ['two'], { to: '*', show: S('Nosson wants ___ come ___. (also)') })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>I want to come two.</b>',
    opts: ['It means also. Use too.', 'Take out to.', 'Nothing is wrong with it.'], right: 0,
    why: 'Also: <b>I want to come too.</b>', pay: 'Too!',
    fix: B('I want to come too.', 'Fix it. Build it.', '<b>Too</b> means also.', ['two']) },
  mixed: [
    P(FIT, '<b>The boys left ___ coats here.</b>', ['their', 'there', 'they\'re'], 0, 'The coats belong to them: <b>their</b>.'),
    P('Which joins them best?', '<b>Avrumi sat. Avrumi drew.</b>', ['Avrumi sat, Avrumi drew.', 'Avrumi sat and drew.', 'Avrumi and sat drew.'], 1, 'Say Avrumi once: <b>Avrumi sat and drew.</b>'),
    P('Which is the whole phrase?', '<b>The note was under the door.</b>', ['under the door', 'under the', 'The note was under the'], 0, 'From the preposition to its noun: <b>under the door</b>.')
  ],
  check: [
    P(FIT, '<b>Avrumi has ___ hats.</b>', TTT, 2, 'The number 2: <b>two</b>.'),
    P(FIT, '<b>I want ___ help.</b>', TTT, 0, 'To an action: <b>to</b> help.'),
    P(FIT, '<b>The bag is ___ small.</b>', TTT, 1, 'More than enough: <b>too</b> small.'),
    P(FIT, '<b>Nosson wants one ___.</b>', TTT, 1, 'Also: <b>too</b>.'),
    So('Sort them. Which word fits?', TTT, [['I have ___ feet.', 2], ['Run ___ the bus.', 0], ['It is ___ big.', 1]], 'two feet, to the bus, too big.'),
    B('We saw two birds.', 'Build it. Use the right word.', 'The number 2: <b>two</b>.', ['to'], { show: S('We saw ___ birds. (2)') }),
    B('The tea is too hot.', 'Build it. Use the right word.', 'More than enough: <b>too</b> hot.', ['to'], { show: S('The tea is ___ hot. (more than enough)') }),
    W('Who is right?', '<b>Let\'s walk ___ the park.</b> Which word fits?', ['Dovid', 'too'], ['Yehuda', 'to'], 1, 'Where: <b>to</b> the park.', { c: ['Avrumi', 'two'] }),
    P('Which one is right?', '', ['I have two pens too.', 'I have too pens two.', 'I have to pens too.'], 0, '<b>Two</b> pens (2), <b>too</b> (also).'),
    B('I need to eat.', 'Build it. Use the right word.', 'To an action: <b>to</b> eat.', ['two'], { show: S('I need ___ eat.') }),
    P(FIT, '<b>Tzvi has ___ brothers.</b>', TTT, 2, 'The number 2: <b>two</b>.'),
    P(FIT, '<b>Walk ___ the door.</b>', TTT, 0, 'Where: <b>to</b> the door.')
  ],
  done: { say: 'I can choose to, too or two!', pic: '/pics/core-c45-b1-ch1-silverbox.webp', alt: 'The rebbe shows the esrog in a silver box',
    made: 'Yehuda\'s note to the rebbe, fixed', home: 'Write one sentence with to, too and two.' }
});
