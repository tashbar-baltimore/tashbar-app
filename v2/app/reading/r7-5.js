/* v2/app/reading/r7-5.js: Reading Level 7, Lesson 5: Ask your own questions (RDG.L07.05). Seat RD-BUILD-78.
   SOURCE: her Context Words booklet (canva.md section 4: two questions from starter words What, Why, How, Since when, Who).
   The chapter "The Lost Key" is our own and goes on from r7-4 (the Monday after opening day; same boys; Yehuda is the
   detective of the crew, C45-map section 5). Middah: helping and not giving up.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r7-1..r7-4.
   Rules taught: a question starts with a question word and ends with a question mark; Who asks for a person, Where for a
   place, When for a time, Why for a reason, How for the way; some answers are right there in one line, some need you to
   put clues together; good readers ask what they wonder, then read on. The oops: a sentence that is not a question.
   Two-right test: "right there or think" cards were checked against the chapter: right there = the answer is in one
   line; think = clues from two lines or more. Each question word was checked against its answer.
   Who's right?: Binyamin (we), Tzvi Hirsch (L2), Avrumi (check); oops Chaim.
   Builds on: Level 7, Lesson 4 (summarize a chapter). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', RQ = 'Right there, or must you think?', QW = 'Which question word fits?';
var BINS = ['right there', 'I must think'];
var CH = [
  'On Monday, Reb Shimon came early to open the new shul. He reached into his coat. The key was gone.',
  'Men waited on the steps in the cold. Shacharis would start in ten minutes.',
  'Yehuda took out his notebook. He asked Reb Shimon where he had walked last night.',
  'Reb Shimon had locked up after Maariv. Then he walked home past the bakery and stopped for rolls.',
  'Yehuda and Tzvi Hirsch ran to the bakery. The key hung on a hook by the door. The baker had found it in the snow.'
];
GRU({
  id: 'rd-r7-5', code: 'RDG.L07.05', game: { game: 'word-tower', skill: 'RDG.L07.05' }, shufPicks: true, per: 5,
  grower: { label: 'Question notebook', slots: 40 },
  skill: 'I can ask my own questions as I read, and find the answers.',
  builds: 'Level 7, Lesson 4: summarize a chapter',
  photos: [['/pics/core-gm-world-chumash.webp', 'A closed sefer with a blue velvet cover and gold edges'], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'The Lost Key', title: 'Ask your own questions',
    pic: '/pics/core-gm-world-chumash.webp', alt: 'A closed sefer with a blue velvet cover and gold edges',
    lines: ['<b>The Lost Key</b>', 'The shul key is gone!', 'Today: ask questions as you read.'] },
  hookb: P('What do you wonder?', CH[0], ['What happened to the key?', 'Is Monday a day?', 'Is a coat warm?'], 0, 'The big question: <b>what happened to the key?</b>', { pay: 'A good question!' }),
  warm: [
    P('What does a summary keep?', '', ['the big points', 'every small detail', 'only the title'], 0, 'A summary keeps <b>the big points</b>.'),
    P('Which is a small detail?', 'Rain came. The boys moved the chairs in. Some cushions were blue.', ['Some cushions were blue.', 'Rain came.', 'The boys moved the chairs in.'], 0, 'Blue cushions do not change the story: <b>a small detail</b>.')
  ],
  teach: [
    { label: 'question words', title: 'Start with a question word', text: 'Who came early to open the shul?',
      steps: [['A question starts with a question word: <b>Who</b>.', [0], 'hD'], ['Who asks for a person. The answer: <b>Reb Shimon</b>.', [], 'hA']],
      end: 'Who, What, Where, When, Why, How.' },
    { label: 'right there or think', title: 'Right there, or think?', text: 'Why did Yehuda ask where he walked?',
      steps: [['<b>Why</b> asks for a reason.', [0], 'hB'], ['No one line says why. Put clues together.', [], 'hB']],
      end: 'Some answers are right there. Some need you to think.' },
    { label: 'ask your own', title: 'Ask what you wonder', text: 'Where did the key go?',
      steps: [['Ask what you wonder: <b>where</b> did <b>the key</b> go?', [0, 3], 'hA'], ['Then read on to find the answer.', [], 'hA']],
      end: 'Good readers ask questions, then read on.' }
  ],
  we: [
    P(QW, 'Answer: <b>the bakery</b>', ['Where', 'Who', 'When'], 0, 'A place: <b>Where</b>.', { hint: 'Is the answer a person, a place, or a time?' }),
    B('Who has the shul key now?', 'Build a question.', 'A question word, then a question mark: <b>Who has the shul key now?</b>', ['was'], { hint: 'Start with the question word.' }),
    T(CH[4], ['hook'], 'Where was the key? Tap the word.', 'It hung on a <b>hook</b> by the door.', { hint: 'Read the bakery part.' }),
    W(RT, 'Why did Yehuda ask where he walked?', ['Binyamin', 'The key might have fallen on the way.'], ['Naftali', 'Yehuda wanted some rolls.'], 0, 'Binyamin puts clues together: the key <b>fell on the way home</b>.', { c: ['Chaim', 'He forgot the way to the shul.'], hint: 'Think: what could fall from a coat?', pay: 'Binyamin put clues together!' })
  ],
  levels: ['Level 1: question words', 'Level 2: The Lost Key', 'Level 3: right there or think'],
  L1: [
    P(QW, 'Answer: <b>Zeidy</b>', ['Who', 'Where', 'How'], 0, 'A person: <b>Who</b>.'),
    P(QW, 'Answer: <b>at night</b>', ['When', 'Who', 'Where'], 0, 'A time: <b>When</b>.'),
    P(QW, 'Answer: <b>because it was cold</b>', ['Why', 'When', 'Who'], 0, 'A reason: <b>Why</b>.'),
    P(QW, 'Answer: <b>by bus</b>', ['How', 'Who', 'Why'], 0, 'The way: <b>How</b>.'),
    B('Who lost the key?', 'Build a question.', 'A question word first: <b>Who lost the key?</b>', ['the']),
    P('Which one is a question?', '', ['Why is the door locked?', 'The door is locked.', 'Lock the door now.'], 0, 'A question word and a question mark: <b>Why is the door locked?</b>'),
    T('When did the bus come? Where did it stop?', ['When', 'Where'], 'Tap the 2 question words.', 'The question words: <b>When, Where</b>.')
  ],
  L2: [
    T(CH[0], ['gone'], 'What was wrong? Tap the word.', 'The key was <b>gone</b>.'),
    T(CH[1], ['ten', 'minutes'], 'When would Shacharis start? Tap 2 words.', 'In <b>ten minutes</b>.'),
    W(RT, CH[2] + ' What did Yehuda wonder?', ['Tzvi Hirsch', 'Where did the key fall?'], ['Chaim', 'Who is Reb Shimon?'], 0, 'Tzvi Hirsch sees Yehuda\'s question: <b>where did it fall?</b>', { c: ['Avrumi', 'Why is it cold?'], pay: 'Tzvi Hirsch got it!' }),
    T(CH[3], ['bakery'], 'Where did he stop? Tap the word.', 'He stopped at the <b>bakery</b>.'),
    B('Did the key fall at the bakery?', 'Build Yehuda\'s question.', 'Yehuda wonders: <b>did the key fall at the bakery?</b>', ['when']),
    T(CH[4], ['snow'], 'Where did the baker find it? Tap the word.', 'He found it in the <b>snow</b>.'),
    P('Who found the key?', CH[4], ['the baker', 'Reb Shimon', 'Yehuda'], 0, '<b>The baker</b> found it in the snow.')
  ],
  L3: [
    So(RQ, BINS, [['Where did the key hang?', 0], ['Why did the key fall?', 1], ['When did he lock up?', 0], ['How did Yehuda solve it?', 1]], 'Right there: <b>on a hook, after Maariv</b>. Think: <b>why it fell, how he solved it</b>.'),
    P('Is this answer right there?', 'Who ran to the bakery?', ['yes, in one line', 'no, I must think', 'no answer at all'], 0, 'One line says it: <b>Yehuda and Tzvi Hirsch</b>.'),
    P('Is this answer right there?', 'Why did the key fall out?', ['no, I must think', 'yes, in one line', 'no answer at all'], 0, 'No line says why. He reached into his coat for rolls: <b>you must think</b>.'),
    B('How did the key get there?', 'Build a think question.', 'A <b>How</b> question makes you think.', ['why']),
    P('Which is a good question to ask here?', 'He reached into his coat. The key was gone.', ['Where did the key go?', 'What color is a coat?', 'Is today Monday?'], 0, 'Ask about what matters: <b>where did the key go?</b>'),
    So(RQ, BINS, [['Why did the men wait outside?', 1], ['What did the baker find?', 0], ['Where did the men wait?', 0], ['Why did Yehuda bring his notebook?', 1]], 'Right there: <b>the key, on the steps</b>. Think: <b>why outside, why the notebook</b>.'),
    P('Is this answer right there?', 'What color was the key?', ['no answer at all', 'yes, in one line', 'no, I must think'], 0, 'The story never says its color: <b>no answer at all</b>. Some questions stay open.'),
    P('When should you ask questions?', '', ['as you read', 'only at the very end', 'never, just read'], 0, 'Good readers ask <b>as they read</b>.')
  ],
  big: { label: 'My question notebook', pic: '/pics/core-gm-world-chumash.webp', alt: 'A closed sefer with a blue velvet cover and gold edges',
    lines: ['<b>Read like a detective.</b>', 'Ask, then find the answer.'],
    steps: [
      B('Where did the key go?', 'Build your first question.', 'You wonder: <b>where did the key go?</b>', ['was'], { to: 'Question: where did the key go?' }),
      T(CH[3], ['walked', 'home'], 'What did he do after Maariv? Tap 2 words.', 'He <b>walked home</b> past the bakery.', { to: 'Clue: he walked home past the bakery.' }),
      B('Did it fall at the bakery?', 'Build your next question.', 'Next you wonder: <b>did it fall at the bakery?</b>', ['when'], { to: 'Question: did it fall at the bakery?' }),
      T(CH[4], ['hook'], 'Find the answer. Tap the word.', 'It hung on a <b>hook</b> by the bakery door.', { to: 'Answer: on a hook at the bakery.' }),
      P('Why did the key fall?', CH[3], ['It fell out when he paid.', 'Reb Shimon threw it far away.', 'The men waiting took it.'], 0, 'Put clues together: he reached into his coat <b>to pay for rolls</b>.', { to: 'Think: it fell when he paid for rolls.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote a question. What went wrong?', wrote: 'Chaim writes: <b>The key was gone.</b>',
    opts: ['It is not a question. It needs a question word.', 'The word gone is spelled wrong.', 'The key was not gone.'], right: 0,
    why: 'A question starts with a <b>question word</b> and ends with a <b>question mark</b>.', pay: 'Now it is a question!',
    fix: B('Where is the key now?', 'Fix it. Build a question.', 'A question: <b>Where is the key now?</b>', ['gone'], { show: fixit('The key was gone.') }) },
  mixed: [
    P('What does a summary leave out?', '', ['small details', 'what went wrong', 'how it ended'], 0, 'Leave out <b>small details</b>.'),
    P('Who speaks?', '<b>YEHUDA:</b> <i>(opening his notebook)</i> Where did you walk?', ['Yehuda', 'Reb Shimon', 'the baker'], 0, 'The name before the words: <b>YEHUDA</b>.'),
    P('What does port mean in portable?', '<b>portable</b>', ['carry', 'before', 'again'], 0, 'Portable: can be <b>carried</b>.'),
    P('How did Binyamin change?', '', ['careless, then careful', 'careful, then careless', 'sad, then angry'], 0, 'He dropped boxes, then set them down gently: <b>careless, then careful</b>.')
  ],
  check: [
    P(QW, 'Answer: <b>Yehuda</b>', ['Who', 'When', 'Where'], 0, 'A person: <b>Who</b>.'),
    P(QW, 'Answer: <b>after Maariv</b>', ['When', 'Who', 'How'], 0, 'A time: <b>When</b>.'),
    B('Why was the key gone?', 'Build a question.', 'A question word first: <b>Why was the key gone?</b>', ['the']),
    T(CH[2], ['notebook'], 'What did Yehuda take out? Tap the word.', 'He took out his <b>notebook</b>.'),
    So(RQ, BINS, [['Where did the men wait?', 0], ['Why did they run to the bakery?', 1], ['What did the key hang on?', 0], ['How did Yehuda think of the bakery?', 1]], 'Right there: <b>the steps, a hook</b>. Think: <b>why the bakery, how he thought of it</b>.'),
    W(RT, 'How did Yehuda think of the bakery?', ['Avrumi', 'He asked where Reb Shimon walked.'], ['Yehuda', 'He smelled the rolls.'], 0, 'Avrumi puts clues together: Yehuda <b>asked where he walked</b>.', { c: ['Naftali', 'The baker called him.'] }),
    T(CH[1], ['steps'], 'Where did the men wait? Tap the word.', 'They waited on the <b>steps</b>.'),
    P('Which one is a question?', '', ['How did the key fall?', 'The key fell out.', 'Find the key now.'], 0, 'A question word and a question mark: <b>How did the key fall?</b>'),
    P(QW, 'Answer: <b>because the shul was locked</b>', ['Why', 'Who', 'Where'], 0, 'A reason: <b>Why</b> did the men wait outside?'),
    P('Is this answer right there?', 'Where did the key hang?', ['yes, in one line', 'no, I must think', 'no answer at all'], 0, 'One line says it: <b>on a hook by the door</b>.'),
    P('What do good readers do?', '', ['Ask questions, then read on.', 'Skip the hard parts.', 'Read only the title.'], 0, 'They <b>ask questions, then read on</b> to find answers.'),
    P(QW, 'Answer: <b>he ran</b>', ['How', 'Who', 'When'], 0, 'The way he went: <b>How</b>.')
  ],
  done: { say: 'I can ask my own questions!', pic: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf',
    made: 'My question notebook', home: 'Read a page at home. Ask two questions: one Who, one Why.' }
});
