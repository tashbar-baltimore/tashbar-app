/* v2/app/reading/r6-3.js: Reading Level 6, Lesson 3: Three kinds of beginnings (RDG.L06.03). Seat RD2.
   SOURCE: her Story Map (Canva DAHXzkXT3N8, canva.md section 4: "three kinds of beginnings"). Her page names three kinds; the
   three used here are the ones most taught: an action, someone talking, a question (RD2 HANDOFF: picked, not asked).
   The story "The Word He Knew" is our own, written for the library's spelling bee picture (core-c45-p-spell, Glen Avenue Crew).
   Middah: a winner who honors the boy he beat.
   Engine: ../grammar/gr-unit.js as it is. Teach texts have no quote marks (MISTAKES 74): the talking line is shown as the words
   alone, and the step says where quote marks go.
   Rules taught: an action beginning starts with someone doing something; a talking beginning starts with words someone says;
   a question beginning asks the reader something; a beginning that only tells what the story is about ("This story is about
   ...") does not pull the reader in. Word strand: words for said (loud, soft, asking).
   Two-right test: every "Which kind?" item has one kind only (no line that both acts and talks, no question inside quote
   marks); said-words sort: shouted/yelled loud, whispered/murmured soft, asked/wondered asking (wondered aloud asks).
   Who's right?: Binyamin (we; Yehuda, Chaim wrong), Naftali (L2), Dovid (check); oops Yehuda. Avrumi is the story's boy, so he
   is not a Who's right? person here. Builds on: Level 6, Lesson 2 (what a character wants). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', KIND = 'Which kind of beginning is it?', WF = 'Which word fits?';
var K3 = ['an action', 'someone talking', 'a question'];
var BG = ['Avrumi\'s knees shook as he walked to the front of the stage.', '“Avrumi, your word is necessary,” said the judge.', 'Have you ever forgotten a word you knew well?'];
var CH = [
  'Avrumi\'s knees shook as he walked to the front of the stage. Two hundred faces looked up at him. Only one other boy was left in the spelling bee.',
  '“Avrumi, your word is necessary,” said the judge. Avrumi knew it. He had practiced it with Zeidy all week. But now his mind went blank. One c or two? One s or two?',
  'He closed his eyes. He thought of Zeidy\'s trick: a shirt has one collar and two sleeves. So necessary has one c and two s\'s!',
  '“N, e, c, e, s, s, a, r, y,” he spelled slowly. The hall was silent. Then the judge smiled. “That is correct.”',
  'The other boy, Shaul, missed his word. Avrumi had won! Before he took the prize, he walked over to Shaul and shook his hand. “You were great,” he whispered.'
];
RDU({
  pages: CH, pics: ['/pics/core-c45-p-spell.webp','/pics/core-c45-p-spell.webp','/pics/core-c45-p-spell.webp','/pics/headset-with-microphone.webp','/pics/headset-with-microphone.webp'],
  id: 'rd-r6-3', code: 'RDG.L06.03', game: { game: 'word-tower', skill: 'RDG.L06.03' }, shufPicks: true, per: 5,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can name three kinds of beginnings that pull a reader in.',
  builds: 'Level 6, Lesson 2: what a character wants and what stands in his way',
  photos: [['/pics/headset-with-microphone.webp', 'A headset with ear pieces and a small microphone on a bendable arm']],
  hook: { label: 'The Word He Knew', title: 'How does it start?',
    pic: '/pics/core-c45-p-spell.webp', alt: 'A school spelling bee on a stage',
    lines: ['<b>His knees shook. His mind went blank.</b>', 'Would you read on?', 'Today: three kinds of beginnings.'] },
  hookb: P('Which beginning makes you want to read on?', '', ['His knees shook as he walked up.', 'This story is about a spelling bee.', 'There was a boy. He was in school.'], 0, 'Shaking knees pull you in: <b>what happens next?</b>', { pay: 'You want to read on!' }),
  warm: [
    P('What stands in his way?', 'Yosef wants to read a whole book. But the words are hard for him.', ['The words are hard for him.', 'He wants to read a whole book.', 'He has a book.'], 0, 'After <b>But</b>: the words are hard.'),
    P('What does impossible mean?', '<b>impossible</b>', ['not possible', 'possible before', 'possible again'], 0, 'Im means not: <b>not possible</b>.')
  ],
  teach: [
    { label: 'an action', title: 'Start with an action', text: 'Avrumi ran up the steps to the stage.',
      steps: [['Someone is doing something: <b>ran up the steps</b>.', [1, 2, 3, 4], 'hA'], ['You want to know: <b>why the stage?</b>', [7], 'hD']],
      end: 'An action beginning starts with someone doing something.' },
    { label: 'someone talking', title: 'Start with someone talking', text: 'Avrumi, your word is necessary.',
      steps: [['These are words someone says. In a story, they go inside quote marks.', [0, 1, 2, 3, 4, 5], 'hA'], ['You want to know: <b>can he spell it?</b>', [5], 'hD']],
      end: 'A talking beginning starts with the words someone says.' },
    { label: 'a question', title: 'Start with a question', text: 'Have you ever forgotten a word you knew well?',
      steps: [['It asks <b>you</b>, the reader.', [1], 'hA'], ['The question mark shows it: <b>?</b>', [9], 'hD']],
      end: 'A question beginning asks the reader something.' }
  ],
  we: [
    P(KIND, BG[0], K3, 0, 'He <b>walked to the front</b>: someone doing something. An action.', { hint: 'Is he doing, talking or asking?' }),
    P(KIND, BG[1], ['someone talking', 'a question', 'an action'], 0, 'The judge <b>says</b> the words: someone talking.', { hint: 'Look for quote marks.' }),
    T(BG[1], ['Avrumi', 'your', 'word', 'is', 'necessary'], 'Tap the words the judge says.', 'Inside the quote marks: <b>Avrumi, your word is necessary</b>.', { hint: 'They sit inside the quote marks.' }),
    W(RT, 'This story is about a spelling bee. Is it a good beginning?', ['Binyamin', 'No. It only tells what the story is about. Nothing happens.'], ['Yehuda', 'Yes. It tells you the topic right away.'], 0, 'Binyamin is right: it <b>only tells</b>. An action, talking or a question pulls you in.', { c: ['Chaim', 'Yes. It is short, so it is good.'], hint: 'Does anything happen?', pay: 'Binyamin knows a real beginning!' })
  ],
  levels: ['Level 1: which kind?', 'Level 2: The Word He Knew', 'Level 3: words for said'],
  L1: [
    P(KIND, 'Crash! Eli dropped the whole tray of cups.', K3, 0, 'Eli <b>dropped</b> the tray: an action.'),
    P(KIND, '“Where is my tallis bag?” cried Abba.', ['someone talking', 'an action', 'a question'], 0, 'Abba\'s words are inside quote marks: <b>someone talking</b>.'),
    P(KIND, 'What would you do if you found a lost wallet?', ['a question', 'someone talking', 'an action'], 0, 'It asks <b>you</b>, the reader: a question.'),
    P(KIND, 'Dovid grabbed his coat and raced out the door.', K3, 0, 'He <b>grabbed</b> and <b>raced</b>: an action.'),
    P(KIND, '“Today we go to the lake,” said Zeidy.', ['someone talking', 'a question', 'an action'], 0, 'Zeidy says it: <b>someone talking</b>.'),
    P(KIND, 'Can a small boy make a big difference?', ['a question', 'an action', 'someone talking'], 0, 'It asks the reader: <b>a question</b>.'),
    P('Which one is not a good beginning?', '', ['This story is about a lost dog.', '“Where did Scout go?” Eli called.', 'Scout ran out the open gate.'], 0, 'It <b>only tells</b> what the story is about.')
  ],
  L2: [
    P('Why does Avrumi\'s mind go blank?', CH[1], ['He is nervous on the stage.', 'He never learned the word.', 'The judge talks much too fast for him.'], 0, 'He <b>knew it</b> and practiced all week. His shaking knees show he is nervous.'),
    P('How did Avrumi remember the spelling?', CH[2], ['He thought of Zeidy\'s shirt trick.', 'He asked the judge to help him a little.', 'He read it on the wall.'], 0, 'One collar, two sleeves: <b>one c, two s\'s</b>.'),
    W(RT, CH[0] + ' Which kind of beginning does the story have?', ['Naftali', 'An action. His knees shook as he walked.'], ['Dovid', 'A question. He wonders if he will win.'], 0, 'Naftali is right: Avrumi <b>walked to the front</b>. Nothing is asked or said.', { c: ['Avi', 'Someone talking. The judge talks first.'], pay: 'Naftali spotted the action!' }),
    P('What is the main character\'s problem?', CH[1], ['He forgets how to spell his word.', 'He lost his way to school.', 'The judge does not like him very much.'], 0, 'His <b>mind went blank</b> on a word he knew.'),
    T(CH[2], ['collar', 'sleeves'], 'Tap the two parts of Zeidy\'s trick.', 'A shirt has <b>one collar and two sleeves</b>.', { hint: 'What does a shirt have?' }),
    P('What did Avrumi do after he won?', CH[4], ['He shook Shaul\'s hand.', 'He ran home to tell Zeidy.', 'He asked for a harder word.'], 0, 'It says: <b>he walked over to Shaul and shook his hand</b>.'),
    P('Which new beginning is a question?', '', ['Could you spell necessary on a stage?', '“Please spell necessary now,” said the judge.', 'Avrumi walked to the stage.'], 0, 'It asks the reader, and ends with <b>?</b>')
  ],
  L3: [
    So('Sort them.', ['said in a loud voice', 'said in a soft voice', 'said as a question'], [['shouted', 0], ['yelled', 0], ['whispered', 1], ['murmured', 1], ['asked', 2], ['wondered', 2]], 'Loud: <b>shouted, yelled</b>. Soft: <b>whispered, murmured</b>. Question: <b>asked, wondered</b>.'),
    P(WF, '<b>“You were great,” he ___ so only Shaul could hear.</b>', ['whispered', 'shouted', 'asked'], 0, 'Only Shaul could hear: <b>whispered</b>.'),
    P(WF, '<b>“Is it one c or two?” he ___ the judge.</b>', ['asked', 'shouted', 'murmured'], 0, 'A question to the judge: he <b>asked</b> the judge.'),
    P(WF, '<b>“Fire! Get out!” the man ___ across the hall.</b>', ['yelled', 'whispered', 'asked'], 0, 'Loud, across a hall: <b>yelled</b>.'),
    P('What does murmured mean?', 'The boys murmured softly so they would not wake the baby.', ['said very softly', 'said very loudly', 'asked a long question'], 0, 'Softly, not to wake the baby: <b>said very softly</b>.'),
    T('Eli whispered, Dovid shouted, and Avi asked a question.', ['whispered', 'shouted', 'asked'], 'Tap every word for said.', 'Each one tells how it was said: <b>whispered, shouted, asked</b>.')
  ],
  big: { label: 'Three new beginnings', pic: '/pics/core-c45-p-spell.webp', alt: 'A school spelling bee on a stage',
    lines: ['<b>Pick a new beginning of each kind for The Word He Knew.</b>', 'Then name what makes it work.'],
    steps: [
      P('Pick an action beginning.', '', ['His hands gripped the microphone.', '“Step up, Avrumi,” said the judge.', 'Do you freeze up on a stage?'], 0, 'He <b>gripped</b> it: an action.', { to: 'Action: His hands gripped the microphone.' }),
      P('Pick a talking beginning.', '', ['“Step up, Avrumi,” said the judge.', 'His hands gripped the microphone.', 'Do you freeze up on a stage?'], 0, 'The judge\'s words are in quote marks: <b>someone talking</b>.', { to: 'Talking: “Step up, Avrumi,” said the judge.' }),
      P('Pick a question beginning.', '', ['Do you freeze up on a stage?', 'His hands gripped the microphone.', '“Step up, Avrumi,” said the judge.'], 0, 'It asks the reader: <b>a question</b>.', { to: 'Question: Do you freeze up on a stage?' }),
      P('What do all three good beginnings do?', '', ['They make you want to read on.', 'They tell you how the story will end.', 'They list every character.'], 0, 'They <b>pull the reader in</b>.', { to: 'All three make you want to read on.' }),
      P('Which beginning only tells?', '', ['This is a story about a spelling bee.', 'Avrumi walked slowly up to the front of the stage.', '“Spell it,” said the judge.'], 0, 'It <b>only tells</b> the topic. Nothing happens.', { to: 'Not a beginning: This is a story about a spelling bee.' }),
      So('Sort them.', K3, [['Avrumi gripped the microphone.', 0], ['Shaul ran to the stage.', 0], ['“Spell it,” said the judge.', 1], ['“You were great,” he whispered.', 1], ['Do you freeze up on a stage?', 2], ['Can you spell necessary?', 2]], 'Doing: <b>an action</b>. Words in quote marks: <b>someone talking</b>. Asks the reader: <b>a question</b>.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda named the kind. What went wrong?', wrote: 'Yehuda says: <b>“Who took my pen?” asked Eli.</b> is a question beginning.',
    opts: ['Eli says it in quote marks. It is someone talking.', 'Eli should start with a small letter, not a capital.', 'There is no question mark in it.'], right: 0,
    why: 'Eli asks it, inside quote marks, so it is <b>someone talking</b>. A question beginning asks <b>the reader</b>.', pay: 'Look for quote marks!',
    fix: B('Eli is talking.', 'Fix it. Build it.', 'The words are Eli\'s, in quote marks: <b>Eli is talking</b>.', ['reader'], { show: fixit('It is a question beginning.') }) },
  mixed: [
    P(KIND, 'Who has never lost something important?', ['a question', 'an action', 'someone talking'], 0, 'It asks the reader: <b>a question</b>.'),
    P('What stands in Avrumi\'s way?', CH[1], ['His mind goes blank.', 'The judge says his word.', 'He practiced with Zeidy.'], 0, 'After <b>But</b>: his mind went blank.'),
    P('What does impatient mean?', '<b>impatient</b>', ['not able to wait', 'able to wait', 'waiting again and again'], 0, 'Im means not: <b>not patient</b>.'),
    P('What does precut mean?', '<b>precut</b>', ['cut before', 'cut again', 'not cut at all'], 0, 'Pre means before: <b>cut before</b>.')
  ],
  check: [
    P(KIND, 'Yosef slammed the door and ran down the street.', K3, 0, 'He <b>slammed</b> and <b>ran</b>: an action.'),
    P(KIND, '“We are late for the bus!” said Avi.', ['someone talking', 'a question', 'an action'], 0, 'Avi\'s words are in quote marks: <b>someone talking</b>.'),
    P(KIND, 'Have you ever been the last one picked?', ['a question', 'someone talking', 'an action'], 0, 'It asks the reader: <b>a question</b>.'),
    W(RT, '“Is anyone home?” called Chaim. Which kind of beginning is it?', ['Dovid', 'Someone talking. Chaim\'s words are in quote marks.'], ['Avi', 'A question. It has a question mark.'], 0, 'Dovid is right: Chaim <b>says</b> it. A question beginning asks the reader.', { c: ['Shmuli', 'An action. Chaim walked in.'] }),
    P('Which one is not a good beginning?', '', ['This story is about my trip.', 'The plane shook, and my cup fell.', '“Hold on!” said Abba.'], 0, 'It <b>only tells</b> the topic.'),
    P('How did Avrumi remember the spelling?', CH[2], ['a trick about a shirt', 'a song about the stage', 'a note in his pocket'], 0, 'Zeidy\'s trick: <b>one collar and two sleeves</b>.'),
    P(WF, '<b>“Can I help?” Dovid ___ Zeidy.</b>', ['asked', 'yelled', 'murmured'], 0, 'A question to Zeidy: Dovid <b>asked</b> Zeidy.'),
    P('Why start with an action?', '', ['It pulls the reader right in.', 'It tells the whole story.', 'It is always the longest kind of line.'], 0, 'Something happens: <b>the reader wants to know more</b>.'),
    P(KIND, 'The bell rang, and Naftali jumped up.', K3, 0, 'He <b>jumped up</b>: an action.'),
    P('What did Avrumi do before the prize?', CH[4], ['He shook Shaul\'s hand.', 'He ran over to hug Zeidy.', 'He asked the judge for the prize.'], 0, 'He walked over and <b>shook Shaul\'s hand</b>.'),
    P(WF, '<b>He ___ so the baby would not wake up.</b>', ['whispered', 'shouted', 'asked'], 0, 'Softly: <b>whispered</b>.'),
    P('What makes a question beginning?', '', ['It asks the reader something.', 'It has a name in it.', 'It has a lot of action and noise.'], 0, 'It <b>asks the reader</b>.')
  ],
  done: { say: 'I can name three kinds of beginnings!', pic: '/pics/core-c45-p-spell.webp', alt: 'A school spelling bee on a stage',
    made: 'Three new beginnings', home: 'Look at the first line of a book at home. Is it an action, talking or a question?' }
});
