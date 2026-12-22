/* v2/app/reading/r8-5.js: Reading Level 8, Lesson 5: Check-round skills (RDG.L08.05). Seat RD-BUILD-78.
   SOURCE: her test-taking card (canva.md section 4, DAHBgC0pQI0): read carefully, read again, cross out anything surely
   wrong, then choose; skip and come back. Her draft's wrong answer set (312 / 6) is not used; every answer here is worked.
   The passage "The Mezuzah Check" is our own (Binyamin, C45-map section 5). Facts kept plain: mezuzos are checked every
   few years because ink fades and letters crack; a sofer checks each word; a cracked letter in a mezuzah cannot be fixed
   (it must be written in order), so a new one is bought; it goes on the right side of the door, with a bracha.
   Kodesh: reviewed by a rebbe once live.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r7-1..r8-4.
   Rules taught: read the question first, then read the text again to find where it says so; cross out choices that are
   surely wrong (not in the text, or the opposite of it); choose the best of what is left; skip a hard one and come back.
   The act: he sorts choices into "surely wrong" and "could be right" before he chooses.
   The oops: choosing the longest answer without reading again.
   Two-right test: every "could be right" card is said or shown in the passage; every "surely wrong" card is not in it or
   the opposite of it. Who's right?: Avrumi (we), Tzvi Hirsch (L2), Yehuda (check); oops Chaim.
   Builds on: Level 8, Lesson 4 (nonfiction and story side by side). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', CX = 'Cross out what is surely wrong.';
var BINS = ['surely wrong', 'could be right'];
var CH = [
  'Every few years, Binyamin\'s family has their mezuzos checked. Ink can fade, and letters can crack.',
  'This year, Binyamin carried each mezuzah to the sofer in a soft cloth bag.',
  'The sofer read every word slowly. In the kitchen mezuzah, one letter had cracked in two.',
  'A cracked letter in a mezuzah cannot be fixed. So the family bought a new mezuzah for the kitchen.',
  'Binyamin put the new one up himself, on the right side of the door. He said the bracha first.'
];
var QS = function (q) { return '<p class="spsent"><b>Question:</b> ' + q + '</p>'; };
/* not mezuzah-klaf-shema: that photo shows the parshiyos with the Divine Name (picture rules); flagged in the handoff */
var PIC = '/pics/kkriyah-torah.webp', ALT = 'A sefer Torah in a plain blue velvet cover with gold bands';
GRU({
  id: 'rd-r8-5', code: 'RDG.L08.05', game: { game: 'word-tower', skill: 'RDG.L08.05' }, shufPicks: true, per: 5,
  grower: { label: 'Check round', slots: 40 },
  skill: 'I can answer check questions: read, read again, cross out, choose.',
  builds: 'Level 8, Lesson 4: nonfiction and story side by side',
  photos: [[PIC, ALT], ['/pics/core-gm-world-chumash.webp', 'A closed sefer with a blue velvet cover and gold edges']],
  hook: { label: 'The Mezuzah Check', title: 'Check-round skills', pic: PIC, alt: ALT,
    lines: ['<b>The Mezuzah Check</b>', 'One letter has cracked.', 'Today: how to answer check questions well.'] },
  hookb: P('Why are mezuzos checked?', CH[0], ['Ink can fade and letters can crack.', 'They get much too heavy for the door to hold.', 'The door is painted.'], 0, 'The text says: <b>ink fades, letters crack</b>.', { pay: 'You read it right!' }),
  warm: [
    P('What does nonfiction give?', '', ['true facts', 'made-up people and how they feel', 'only pictures'], 0, 'Nonfiction gives <b>true facts</b>.'),
    P('Why read them side by side?', '', ['The facts explain the story.', 'They are the very same text, word for word.', 'Both are made up.'], 0, '<b>The facts explain the story.</b>')
  ],
  teach: [
    { label: 'read, read again', title: 'Read, then read again', text: 'Read the question. Then read the text again.',
      steps: [['First, <b>read the question</b>.', [0, 1, 2], 'hA'], ['Then <b>read again</b> to find where it says so.', [5, 8], 'hA']],
      end: 'Find the line that answers it.' },
    { label: 'cross out', title: 'Cross out what is surely wrong', text: 'The sofer was a baker.',
      steps: [['The text says he is a <b>sofer</b>.', [1], 'hD'], ['A baker? <b>Surely wrong</b>. Cross it out.', [4], 'hB']],
      end: 'Cross out what is not in the text, or the opposite.' },
    { label: 'choose', title: 'Choose the best one left', text: 'One letter had cracked in two.',
      steps: [['Check each choice that is left with the text.', [], 'hA'], ['The text says <b>cracked</b>. Choose that one.', [3], 'hA']],
      end: 'Choose the best one left. Skip a hard one and come back.' }
  ],
  we: [
    T(CH[1], ['cloth', 'bag'], 'What did he carry them in? Tap 2 words.', 'In a soft <b>cloth bag</b>.', { show: QS('How did Binyamin carry the mezuzos?'), hint: 'Read the line about carrying.' }),
    So(CX, BINS, [['The mezuzah was lost.', 0], ['A letter had cracked.', 1], ['Binyamin wanted a bigger one.', 0], ['It could not be fixed.', 1]], 'Surely wrong: <b>lost, bigger</b>. Could be right: <b>cracked, not fixed</b>.', { show: QS('Why did they buy a new mezuzah?'), hint: 'Is it in the text?' }),
    P('Now choose the best answer.', QS('Why did they buy a new mezuzah?'), ['A cracked letter could not be fixed.', 'Binyamin wanted a much bigger and nicer one.', 'The mezuzah was lost.'], 0, 'Both lines say it: <b>a cracked letter cannot be fixed</b>.', { hint: 'Two were crossed out.' }),
    W(RT, 'A question is very hard. What do you do?', ['Avrumi', 'Skip it, and come back at the end.'], ['Naftali', 'Choose the longest answer.'], 0, 'Avrumi skips it and <b>comes back</b>, with fresh eyes.', { c: ['Chaim', 'Stop the whole test.'], pay: 'Avrumi has a plan!' })
  ],
  levels: ['Level 1: read again', 'Level 2: cross out', 'Level 3: choose and check'],
  L1: [
    T(CH[2], ['slowly'], 'How did the sofer read? Tap the word.', 'He read every word <b>slowly</b>.', { show: QS('How did the sofer read the words?') }),
    T(CH[2], ['kitchen'], 'Which mezuzah had a crack? Tap the word.', 'The <b>kitchen</b> mezuzah.', { show: QS('Which mezuzah had a cracked letter?') }),
    T(CH[4], ['right'], 'Which side of the door? Tap the word.', 'On the <b>right</b> side.', { show: QS('Where did Binyamin put the new mezuzah?') }),
    P('What do you read first?', '', ['the question', 'the last choice', 'the title of the next story'], 0, 'First, read <b>the question</b>.'),
    T(CH[4], ['bracha'], 'What did he say first? Tap the word.', 'He said the <b>bracha</b> first.', { show: QS('What did Binyamin say before he put it up?') }),
    P('Why read the text again?', '', ['to find where it says so', 'to read faster than everyone', 'to count the words'], 0, 'Read again <b>to find where it says so</b>.'),
    T(CH[0], ['fade'], 'What can ink do? Tap the word.', 'Ink can <b>fade</b>.', { show: QS('What can happen to the ink?') })
  ],
  L2: [
    So(CX, BINS, [['in a box of toys', 0], ['in a soft cloth bag', 1], ['in his pocket with candy', 0], ['in a bag, gently', 1]], 'Surely wrong: <b>toys, candy</b>. Could be right: <b>a cloth bag</b>.', { show: QS('How did Binyamin carry them?') }),
    So(CX, BINS, [['The sofer read slowly.', 1], ['The sofer did not read it.', 0], ['He checked every word.', 1], ['He read only the first line.', 0]], 'Surely wrong: <b>did not read, only the first line</b>. Could be right: <b>slowly, every word</b>.', { show: QS('How did the sofer check?') }),
    W(RT, 'Choice: The letter was fixed. Is it surely wrong?', ['Tzvi Hirsch', 'Yes. The text says it cannot be fixed.'], ['Chaim', 'No. Letters are always fixed.'], 0, 'Tzvi Hirsch reads again: it is <b>the opposite</b> of the text.', { c: ['Avrumi', 'No. It sounds right.'], pay: 'Tzvi Hirsch crossed it out!' }),
    P('Which choice is surely wrong?', QS('Who put up the new mezuzah?'), ['Reb Shimon did it.', 'Binyamin did it himself.', 'Binyamin put it up.'], 0, 'The text says <b>Binyamin, himself</b>. Reb Shimon is not in it.'),
    So(CX, BINS, [['on the left side', 0], ['on the right side', 1], ['on the window', 0], ['by the door, on the right', 1]], 'Surely wrong: <b>left, window</b>. Could be right: <b>the right side</b>.', { show: QS('Where did he put it up?') }),
    P('What makes a choice surely wrong?', '', ['It is not in the text, or the opposite.', 'It is short.', 'It is the first choice you see on the page.'], 0, 'Not in the text, or <b>the opposite of it</b>.'),
    T(CH[3], ['new'], 'What did they buy? Tap the word.', 'A <b>new</b> mezuzah.', { show: QS('What did the family buy for the kitchen?') })
  ],
  L3: [
    So(CX, BINS, [['Ink can fade.', 1], ['Mezuzos get too heavy.', 0], ['Letters can crack.', 1], ['The door needs paint.', 0]], 'Surely wrong: <b>heavy, paint</b>. Could be right: <b>fade, crack</b>.', { show: QS('Why are mezuzos checked?') }),
    P('Now choose the best answer.', QS('Why are mezuzos checked?'), ['Ink can fade and letters can crack.', 'Mezuzos get much too heavy to hang.', 'The door needs a new coat of paint.'], 0, 'The two left were crossed out. <b>Ink fades, letters crack.</b>'),
    P('Two choices are left. What now?', '', ['Check each one with the text.', 'Pick the one on top.', 'Pick the longest one, because long ones win.'], 0, '<b>Check each one with the text</b>, then choose.'),
    W(RT, 'Why could the letter not be fixed?', ['Yehuda', 'A mezuzah is written in order.'], ['Naftali', 'The sofer was too busy.'], 0, 'Yehuda knows the reason: a mezuzah must be <b>written in order</b>.', { c: ['Chaim', 'Binyamin lost the ink.'] }),
    B('Read again and cross out wrong ones.', 'Build the plan.', 'The plan: <b>read again and cross out wrong ones</b>.', ['longest']),
    P('You skipped one. When do you go back?', '', ['at the end', 'never', 'the next day, at home'], 0, 'Come back <b>at the end</b>.'),
    P('Which is the best order?', '', ['read, read again, cross out, choose', 'choose, then read', 'cross out first, then read the question, then read the text'], 0, '<b>Read, read again, cross out, choose.</b>')
  ],
  big: { label: 'My check-round plan', pic: PIC, alt: ALT,
    lines: ['<b>Answer one question, step by step.</b>', 'Read, read again, cross out, choose.'],
    steps: [
      P('Read the question. What does it ask?', QS('What was wrong with the kitchen mezuzah?'), ['what was wrong with it', 'where the kitchen is in the house', 'who the sofer is'], 0, 'It asks <b>what was wrong</b> with it.', { to: '1. Read: what was wrong?' }),
      T(CH[2], ['cracked'], 'Read again. Tap the answer word.', 'One letter had <b>cracked</b> in two.', { show: QS('What was wrong with the kitchen mezuzah?'), to: '2. Read again: a letter cracked.' }),
      So(CX, BINS, [['It was too small.', 0], ['A letter cracked.', 1], ['It fell off the door.', 0], ['One letter broke in two.', 1]], 'Surely wrong: <b>small, fell off</b>. Could be right: <b>cracked, broke in two</b>.', { show: QS('What was wrong with the kitchen mezuzah?'), to: '3. Cross out: small, fell off.' }),
      P('Choose the best answer.', QS('What was wrong with the kitchen mezuzah?'), ['One letter had cracked in two.', 'It was too small for the door.', 'It fell off the door.'], 0, 'Just as the text says: <b>one letter had cracked in two</b>.', { to: '4. Choose: a letter cracked in two.' }),
      T(CH[2], ['two'], 'Check it. Cracked in how many? Tap it.', 'Cracked in <b>two</b>: your answer matches the text.', { show: QS('What was wrong with the kitchen mezuzah?'), to: '5. Check: it matches the text.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim answered a check question. What went wrong?', wrote: 'Chaim says: <b>I chose the longest answer. Long ones are always right.</b>',
    opts: ['He did not read again or cross out.', 'He answered too slowly and ran out of time.', 'He read the question.'], right: 0,
    why: 'Long is not always right. <b>Read again, cross out what is wrong, then choose.</b>', pay: 'Now he has a plan!',
    fix: B('Read again and cross out wrong ones.', 'Fix it. Build the plan.', 'The plan: <b>read again and cross out wrong ones</b>.', ['longest'], { show: fixit('I chose the longest answer.') }) },
  mixed: [
    P('Where does it say so?', 'A Sefer Torah has 304,805 letters.', ['only in the nonfiction', 'only in the story', 'in both'], 0, 'The count is <b>only in the nonfiction</b>.'),
    P('In the 1492 novel, who is made up?', '', ['Yosef', 'Queen Isabella', 'the Sultan of Turkey'], 0, '<b>Yosef</b> is made up by the author.'),
    P('Which is a theme?', '', ['Every letter matters.', 'a mezuzah', 'the kitchen door in the house'], 0, 'A lesson: <b>every letter matters</b>.'),
    P('What do quote marks show?', '', ['a person\u2019s exact words', 'the name of a book', 'where a chapter ends in a book'], 0, 'Quote marks hold <b>exact words</b>.')
  ],
  check: [
    T(CH[1], ['sofer'], 'Who did he take them to? Tap the word.', 'He took them to the <b>sofer</b>.', { show: QS('Who checked the mezuzos?') }),
    So(CX, BINS, [['the bedroom mezuzah', 0], ['the kitchen mezuzah', 1], ['the shul mezuzah', 0], ['the one in the kitchen', 1]], 'Surely wrong: <b>bedroom, shul</b>. Could be right: <b>the kitchen</b>.', { show: QS('Which mezuzah had a cracked letter?') }),
    T(CH[0], ['crack'], 'What can letters do? Tap the word.', 'Letters can <b>crack</b>.', { show: QS('What can happen to the letters?') }),
    W(RT, 'Choice: Binyamin forgot the bracha. Surely wrong?', ['Yehuda', 'Yes. He said the bracha first.'], ['Avrumi', 'No. It could be.'], 0, 'Yehuda reads again: <b>he said the bracha first</b>.', { c: ['Naftali', 'No. It is a long choice.'] }),
    P('Which choice is surely wrong?', QS('How did the sofer read?'), ['He read it very fast.', 'He read every single word.', 'He read slowly.'], 0, 'The text says <b>slowly</b>. Fast is the opposite.'),
    T(CH[4], ['himself'], 'Who put it up? Tap the word.', 'Binyamin put it up <b>himself</b>.', { show: QS('Did someone help Binyamin put it up?') }),
    P('What do you read first?', '', ['the question', 'the answer choices', 'the last line of the text'], 0, 'First, read <b>the question</b>.'),
    So(CX, BINS, [['It cannot be fixed.', 1], ['The sofer fixed it.', 0], ['It must be written in order.', 1], ['Glue can fix it.', 0]], 'Surely wrong: <b>fixed it, glue</b>. Could be right: <b>cannot be fixed, in order</b>.', { show: QS('What happens to a cracked letter in a mezuzah?') }),
    P('A question is too hard. What do you do?', '', ['Skip it and come back.', 'Stop the whole test and go home.', 'Pick the longest one.'], 0, '<b>Skip it and come back</b> at the end.'),
    P('Why cross out?', '', ['Fewer choices are left to check.', 'Crossing is fun.', 'The teacher likes to see lots of lines.'], 0, 'Cross out, and <b>fewer choices are left</b> to check.'),
    P('Choose the best answer.', QS('What did Binyamin do with the new mezuzah?'), ['He put it up and said the bracha.', 'He put it in a bag.', 'He gave it back to the sofer to check it again.'], 0, 'The text: he put it up and <b>said the bracha</b>.'),
    P('Which is the best order?', '', ['read, read again, cross out, choose', 'choose, then read', 'skip every question and come back to all of them'], 0, '<b>Read, read again, cross out, choose.</b>')
  ],
  done: { say: 'I can answer check questions!', pic: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf',
    made: 'My check-round plan', home: 'Teach someone at home: read, read again, cross out, choose.' }
});
