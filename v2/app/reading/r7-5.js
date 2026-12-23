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
/* Z-READ 2026-12-22: rebuilt against the faults Meir found in r7-2 (MONDAY START HERE, section 3). SHAPE (TEACH-PRACTICE-DEEPEN
   1b, a game follows: The Word Tower floor R7-5): warm-up, ONE walk through the story in its order (Watch me then Together:
   1 stop and ask what you wonder, 2 read on for clues and ask the next question, 3 right there or think), a short try of 6,
   the check on a NEW story (CK, The Missing Siddur), never the taught one (gr-unit.js C.short).
   Fixes: "He asked Reb Shimon where he had walked" had two people for he (now names him); the story now says he paid with
   coins from his coat pocket, so "it fell out when he paid" is a clue chain, not an outside fact (REV-RD78 MUST); the
   check Who's right no longer names Yehuda as a choice about Yehuda (REV-RD78 MUST); the sort card "Why did Yehuda bring his
   notebook?" (no clue answers it) is gone; copy taps gone. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var RT = 'Who\'s right?', RQ = 'Right there, or must you think?', QW = 'Which question word fits?', RH = 'Is this answer right there?';
var BINS = ['right there', 'I must think'];
var RA = ['yes, in one line', 'no, I must think', 'no answer at all'];
var ST = function (q) { return '<b>' + q + '</b></p><p class="spsent">' + [].slice.call(arguments, 1).join(' '); };
var PIC = '/pics/house-keys-on-keyring.webp', ALT = 'A bunch of house keys on a key ring';
/* the story he is taught on */
var CH = [
  'On Monday, Reb Shimon came early to open the new shul. He reached into his coat. The key was gone.',
  'Men waited on the steps in the cold. Shacharis would start in ten minutes.',
  'Yehuda took out his notebook. He asked Reb Shimon one question: which way did Reb Shimon walk home last night?',
  'Reb Shimon had locked up after Maariv. Then he walked home past the bakery and stopped to buy rolls. He paid with coins from his coat pocket.',
  'Yehuda and Tzvi Hirsch ran to the bakery. The key hung on a hook by the door. The baker had found it in the snow.'
];
/* a new story for the check */
var CK = [
  'On Friday, Moshe could not find his new siddur. It had his name in gold on the cover.',
  'Moshe looked under his desk and in his bag. Then he asked his rebbe for help.',
  'The rebbe asked one question: where did Moshe daven that morning? Moshe had davened in the small room, by the window.',
  'Moshe ran to the small room. His siddur sat on the window sill, on top of a pile of seforim.',
  'A note was on the cover. It said: Moshe, I kept it safe for you. Eli.'
];
GRU({
  id: 'rd-r7-5', code: 'RDG.L07.05', game: { game: 'word-tower', skill: 'RDG.L07.05' }, shufPicks: true, short: true,
  grower: { label: 'Question notebook', slots: 24 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can ask my own questions as I read, and find the answers.',
  builds: 'Level 7, Lesson 4: summarize a chapter',
  photos: [[PIC, ALT], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'The Lost Key', title: 'Ask your own questions', pic: PIC, alt: ALT,
    lines: ['<b>The Lost Key</b>', 'The shul key is gone!', 'Today: ask questions as you read.'] },
  hookb: P('What do you wonder?', CH[0], ['What happened to the key?', 'Is Monday a day of the week?', 'Is a coat warm in winter?'], 0, 'The big question: <b>what happened to the key?</b>', { pay: 'A good question!' }),
  warm: [
    P('What does a summary keep?', '', ['the big points', 'every small detail', 'only the title'], 0, 'A summary keeps <b>the big points</b>.'),
    P('Which is a small detail?', 'Rain came. The boys moved the chairs in. Some cushions were blue.', ['Some cushions were blue.', 'Rain came down on the tent.', 'The boys moved the chairs in.'], 0, 'Blue cushions do not change the story: <b>a small detail</b>.')
  ],
  /* one walk through the story, in its order */
  teach: [
    { label: 'stop and ask', title: 'Step 1: stop and ask', text: 'He reached into his coat. The key was gone.',
      steps: [['Reb Shimon reaches into his coat. <b>The key was gone!</b>', [7, 8, 9], 'hB'], ['Stop. What do you wonder? Use a question word: <b>Where</b> did the key go?', [9], 'hD']],
      end: 'Step 1: stop and ask what you wonder. Who, What, Where, When, Why, How.' },
    { label: 'read on for clues', title: 'Step 2: read on for clues', text: 'Then he walked home past the bakery and stopped to buy rolls.',
      steps: [['Read on. A clue: he walked past the <b>bakery</b>.', [6], 'hA'], ['He <b>stopped to buy rolls</b> there.', [8, 9, 10, 11], 'hA'], ['A new question: did the key fall <b>at the bakery</b>?', [6], 'hD']],
      end: 'Step 2: read on. A clue can bring a new question.' },
    { label: 'right there or think', title: 'Step 3: right there, or think?', text: 'The key hung on a hook by the door.',
      steps: [['Where was the key? It is <b>right there</b>: on a hook by the door.', [3, 4, 5, 6, 7, 8], 'hA'], ['Why did it fall? No line says. Think: he paid with coins <b>from his coat</b>, where the key was.', [], 'hB']],
      end: 'Step 3: some answers are right there. Some you think out from clues.' }
  ],
  we: [
    P('What would a good reader wonder here?', CH[1], ['Will they get in before Shacharis?', 'How many steps does the shul have?', 'What color are the men\'s coats today?'], 0, 'What matters: ten minutes and no key. <b>Will they get in in time?</b>', { hint: 'Step 1: what matters in the story?' }),
    W(RT, CH[3] + ' What should Yehuda ask next?', ['Binyamin', 'Did the key fall at the bakery?'], ['Naftali', 'What kind of rolls did he buy?'], 0, 'Binyamin follows the clue: he paid from his coat at the bakery. <b>Did the key fall there?</b>', { c: ['Chaim', 'Who built the new shul?'], hint: 'Step 2: which clue is about the key?', pay: 'Binyamin followed the clue!' }),
    So(RQ, BINS, [['Where did the key hang?', 0], ['Why did the key fall?', 1], ['When did he lock up?', 0], ['How did Yehuda solve it?', 1]], 'Right there: <b>on a hook, after Maariv</b>. Think: <b>why it fell, how he solved it</b>.', { hint: 'Step 3: does one line say it?' })
  ],
  levels: ['Level 1: question words', 'Level 2: The Lost Key', 'Level 3: right there or think'],
  L1: [
    P(QW, 'Answer: <b>Zeidy</b>', ['Who', 'Where', 'How'], 0, 'A person: <b>Who</b>.'),
    P(QW, 'Answer: <b>at night</b>', ['When', 'Who', 'Where'], 0, 'A time: <b>When</b>.'),
    P(QW, 'Answer: <b>because it was cold</b>', ['Why', 'When', 'Who'], 0, 'A reason: <b>Why</b>.'),
    T('When did the bus come? Where did it stop?', ['When', 'Where'], 'Tap the 2 question words.', 'The question words: <b>When, Where</b>.'),
    B('Who lost the key?', 'Build a question.', 'A question word first: <b>Who lost the key?</b>', ['the'])
  ],
  L2: [
    P('Why did Yehuda ask about the way home?', CH[2], ['The key may have fallen on the way.', 'Yehuda wanted to buy some rolls.', 'Yehuda forgot the way to the shul.'], 0, 'Put clues together: <b>the key may have fallen on the way</b> home.'),
    P(RH, ST('Who found the key?', CH[4]), RA, 0, 'One line says it: <b>the baker</b> found it in the snow.'),
    So(RQ, BINS, [['Why did the men wait in the cold?', 1], ['What did the baker find?', 0], ['Where did the men wait?', 0], ['Why did the boys run to the bakery?', 1]], 'Right there: <b>the key, on the steps</b>. Think: <b>the shul was locked; the key might be there</b>.', { show: '<p class="spsent">' + CH[1] + ' ' + CH[4] + '</p>' }),
    B('Did the key fall at the bakery?', 'Build Yehuda\'s question.', 'Yehuda wonders: <b>did the key fall at the bakery?</b>', ['when'])
  ],
  L3: [
    P(RH, ST('Why did the key fall out?', CH[3], CH[4]), RA, 1, 'No line says why. He paid with coins from his coat: <b>you must think</b>.'),
    P(RH, ST('What color was the key?', CH[0], CH[4]), RA, 2, 'The story never says its color: <b>no answer at all</b>. Some questions stay open.'),
    So(RQ, BINS, [['When would Shacharis start?', 0], ['Why was the key in the snow?', 1], ['Who ran to the bakery?', 0], ['How did the baker know it was the shul key?', 1]], 'Right there: <b>in ten minutes, Yehuda and Tzvi Hirsch</b>. Think: <b>why in the snow, how he knew</b>.'),
    P('When should you ask questions?', '', ['as you read', 'only at the very end of it', 'never, just keep reading'], 0, 'Good readers ask <b>as they read</b>.')
  ],
  check: [
    P('What would a good reader wonder here?', CK[0], ['Where is the siddur?', 'How many pages are in a new siddur?', 'Is Friday a short day at school?'], 0, 'What matters: it is lost. <b>Where is the siddur?</b>'),
    So(RQ, BINS, [['Where did Moshe daven?', 0], ['Why did the rebbe ask where he davened?', 1], ['What was on the cover?', 0], ['Why was the siddur by the window?', 1]], 'Right there: <b>the small room, his name in gold</b>. Think: <b>why the rebbe asked, why it was there</b>.', { show: '<p class="spsent">' + CK[0] + ' ' + CK[2] + ' ' + CK[3] + '</p>' }),
    So(RQ, BINS, [['What day was it?', 0], ['Why did Moshe run to the small room?', 1], ['Where did Moshe look first?', 0], ['Why did he ask his rebbe for help?', 1]], 'Right there: <b>Friday, under his desk</b>. Think: <b>why he ran, why he asked</b>.', { show: '<p class="spsent">' + CK[0] + ' ' + CK[1] + '</p>' }),
    F('Tap every question the story answers.', ['Where was the siddur?', 'Who left the note?', 'What color was the siddur?', 'Where does Eli live?'], ['Where was the siddur?', 'Who left the note?'], 'The story says <b>on the window sill</b> and <b>Eli</b>. It never tells the color or where Eli lives.', { show: '<p class="spsent">' + CK[0] + ' ' + CK[3] + ' ' + CK[4] + '</p>' }),
    B('Where did Moshe leave his siddur?', 'Build a question.', 'A question word first: <b>Where did Moshe leave his siddur?</b>', ['was']),
    W(RT, CK[2] + ' What did the rebbe wonder?', ['Tzvi Hirsch', 'Did Moshe leave it where he davened?'], ['Avrumi', 'Did Moshe daven at all today?'], 0, 'Tzvi Hirsch put it together: the rebbe wondered if <b>it was still where Moshe davened</b>.', { c: ['Naftali', 'Is the window open?'] }),
    P(RH, ST('Where was the siddur?', CK[3]), RA, 0, 'One line says it: <b>on the window sill</b>.'),
    P(RH, ST('Why did the rebbe ask where Moshe davened?', CK[2], CK[3]), RA, 1, 'No line says why. Think: <b>a siddur stays where you daven</b>.'),
    P(RH, ST('What color was the siddur?', CK[0], CK[3]), RA, 2, 'The story says gold letters, but never its color: <b>no answer at all</b>.'),
    P('How did Eli know whose siddur it was?', CK[0] + ' ' + CK[4], ['He saw Moshe\'s name on it.', 'He saw Moshe put it on the sill.', 'The rebbe told Eli to look for it.'], 0, 'Put two clues together: his name is in gold on the cover, and Eli wrote to Moshe. <b>Eli saw the name.</b>'),
    P(QW, 'Answer: <b>in the small room</b>', ['Where', 'Who', 'When'], 0, 'A place: <b>Where</b>.'),
    P('What do good readers do?', '', ['Ask questions, then read on.', 'Skip the parts that are hard to read.', 'Read only the title.'], 0, 'They <b>ask questions, then read on</b> to find answers.')
  ],
  done: { say: 'I can ask my own questions!', pic: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf',
    made: 'My question notebook', home: 'Read a page at home. Ask two questions: one Who, one Why.' }
});
