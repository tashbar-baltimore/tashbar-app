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
/* Z-READ 2026-12-22: rebuilt against the faults Meir found in r7-2 (MONDAY START HERE, section 3). SHAPE (TEACH-PRACTICE-DEEPEN
   1b, a game follows: The Word Tower floor R8-5): warm-up, ONE walk through one check question on the story (Watch me then
   Together: 1 read the question, read again to find the line; 2 cross out what is surely wrong; 3 choose the best one left),
   a short try of 6, the check on a NEW story (CK, The Sukkah Wall), never the taught one (gr-unit.js C.short).
   Fixes: every question now shows the text it asks about (before, only the question was shown, so "read again" could not be
   done); "It must be written in order" is now in the story (CH[3]), so its key is right by the lesson's own rule (REV-RD78
   MUST; halacha simplified, a rebbe reviews it once live); copy taps gone. */

var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var RT = 'Who\'s right?', CX = 'Cross out what is surely wrong.', TA = 'Tap the words that answer it.';
var BINS = ['surely wrong', 'could be right'];
/* the story he is taught on */
var CH = [
  'Every few years, Binyamin\'s family has their mezuzos checked. Ink can fade, and letters can crack.',
  'This year, Binyamin carried each mezuzah to the sofer in a soft cloth bag.',
  'The sofer read every word slowly. In the kitchen mezuzah, one letter had cracked in two.',
  'A mezuzah must be written in order, so a cracked letter in a mezuzah cannot be fixed. The family bought a new mezuzah for the kitchen.',
  'Binyamin put the new one up himself, on the right side of the door. He said the bracha first.'
];
/* a new story for the check */
var CK = [
  'Before Sukkos, Moshe and his Abba built their sukkah in the yard. It had three wooden walls and a roof of branches.',
  'The night before Yom Tov, a strong wind blew. In the morning, one wall had fallen down.',
  'Abba and Moshe lifted the wall back up. They tied it to the posts with thick rope.',
  'Moshe tied the last knot himself. That night, the family ate in the sukkah, and the wall did not move.'
];
var QS = function (q, t) { return (t ? '<p class="spsent">' + t + '</p>' : '') + '<p class="spsent"><b>Question:</b> ' + q + '</p>'; };
/* not mezuzah-klaf-shema: that photo shows the parshiyos with the Divine Name (picture rules); flagged in the handoff */
var PIC = '/pics/mezuzah-case.jpg', ALT = 'A mezuzah case';
GRU({
  id: 'rd-r8-5', code: 'RDG.L08.05', game: { game: 'word-tower', skill: 'RDG.L08.05' }, shufPicks: true, short: true,
  grower: { label: 'Check round', slots: 24 },
  scene: { pic: '/pics/mezuzah-on-stone-doorpost.webp', alt: 'An old dark metal mezuzah case on a stone doorpost' }  /* REV-RD1278: a landscape picture, so the question stays on a phone screen (the tall case photo filled it) */,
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
  /* one walk through one check question, on the story */
  teach: [
    { label: 'read, read again', title: 'Step 1: read, then read again', text: 'In the kitchen mezuzah, one letter had cracked in two.',
      steps: [['The question: <b>why did they buy a new mezuzah?</b> Read it first.', [], 'hA'], ['Then read the story again. Find where it says so.', [2, 3], 'hD'], ['Here: <b>one letter had cracked</b>.', [5, 6, 7, 8], 'hA']],
      end: 'Step 1: read the question. Then read again to find the line.' },
    { label: 'cross out', title: 'Step 2: cross out what is surely wrong', text: 'A cracked letter in a mezuzah cannot be fixed.',
      steps: [['A choice says: <b>the mezuzah was lost</b>. Not in the story. Cross it out.', [], 'hB'], ['A choice says: <b>the sofer fixed it</b>. The story says the opposite.', [6, 7, 8], 'hB']],
      end: 'Step 2: cross out what is not in the text, or is its opposite.' },
    { label: 'choose', title: 'Step 3: choose the best one left', text: 'The family bought a new mezuzah for the kitchen.',
      steps: [['One choice is left: <b>a cracked letter could not be fixed</b>.', [], 'hA'], ['Check it with the story once more. It fits. Choose it.', [2, 3, 4, 5], 'hA']],
      end: 'Step 3: choose the best one left. Skip a hard one and come back.' }
  ],
  we: [
    T(CH[1], ['cloth', 'bag'], TA, 'In a soft <b>cloth bag</b>.', { show: QS('How did Binyamin carry the mezuzos?'), hint: 'Step 1: read again. Find the line about carrying.' }),
    So(CX, BINS, [['The mezuzah was lost.', 0], ['A letter had cracked.', 1], ['Binyamin wanted a bigger one.', 0], ['It could not be fixed.', 1]], 'Surely wrong: <b>lost, bigger</b>. Could be right: <b>cracked, not fixed</b>.', { show: QS('Why did they buy a new mezuzah?', CH[2] + ' ' + CH[3]), hint: 'Step 2: is it in the text?' }),
    P('Now choose the best answer.', QS('Why did they buy a new mezuzah?', CH[3]), ['A cracked letter could not be fixed.', 'Binyamin wanted a much bigger and nicer one.', 'The mezuzah was lost.'], 0, 'The story says it: <b>a cracked letter cannot be fixed</b>.', { hint: 'Step 3: two can be crossed out.' })
  ],
  levels: ['Level 1: read again', 'Level 2: cross out', 'Level 3: choose and check'],
  L1: [
    T(CH[4], ['right', 'side'], TA, 'On the <b>right side</b> of the door.', { show: QS('Where did Binyamin put the new one?') }),
    T(CH[0], ['letters', 'crack'], TA, 'Ink can fade, and <b>letters</b> can <b>crack</b>.', { show: QS('What can happen to the letters?') }),
    P('What do you read first?', '', ['the question', 'the answer choices', 'the last line of the text'], 0, 'First, read <b>the question</b>.'),
    So(CX, BINS, [['the bedroom mezuzah', 0], ['the kitchen mezuzah', 1], ['the shul mezuzah', 0], ['the one in the kitchen', 1]], 'Surely wrong: <b>bedroom, shul</b>. Could be right: <b>the kitchen</b>.', { show: QS('Which mezuzah had a cracked letter?', CH[2]) })
  ],
  L2: [
    So(CX, BINS, [['It cannot be fixed.', 1], ['The sofer fixed it.', 0], ['It must be written in order.', 1], ['Glue can fix it.', 0]], 'Surely wrong: <b>fixed it, glue</b>. Could be right: <b>cannot be fixed, in order</b>.', { show: QS('What about a cracked letter in a mezuzah?', CH[3]) }),
    P('Which choice is surely wrong?', QS('How did the sofer read?', CH[2]), ['He read it very fast.', 'He read every single word.', 'He read slowly.'], 0, 'The text says <b>slowly</b>. Fast is the opposite.'),
    W(RT, CH[4] + ' Choice: Binyamin forgot the bracha. Surely wrong?', ['Avrumi', 'Yes. He said the bracha first.'], ['Dovid', 'No. It could be.'], 0, 'Avrumi reads again: <b>he said the bracha first</b>.', { c: ['Naftali', 'No. It is a long choice.'] }),
    P('Why cross out?', '', ['Fewer choices are left to check.', 'Crossing out is fun to do.', 'The teacher likes to see lots of lines.'], 0, 'Cross out, and <b>fewer choices are left</b> to check.')
  ],
  L3: [
    P('Choose the best answer.', QS('What did Binyamin do with the new mezuzah?', CH[4]), ['He put it up and said the bracha.', 'He put it in a bag.', 'He gave it back to the sofer to check it again.'], 0, 'The text: he put it up and <b>said the bracha</b>.'),
    P('A question is too hard. What do you do?', '', ['Skip it and come back.', 'Stop the whole test and go home.', 'Pick the longest one.'], 0, '<b>Skip it and come back</b> at the end.'),
    P('Which is the best order?', '', ['read, read again, cross out, choose', 'choose, then read', 'skip every question and come back to all of them'], 0, '<b>Read, read again, cross out, choose.</b>'),
    W(RT, 'Choose the longest answer. Is that a good plan?', ['Yehuda', 'No. Check each one with the text.'], ['Chaim', 'Yes. The longest is always right.'], 0, 'Yehuda checks <b>with the text</b>. Length proves nothing.', { c: ['Naftali', 'Yes. Long answers have more words.'] })
  ],
  check: [
    So(CX, BINS, [['A strong wind blew.', 1], ['It snowed all night.', 0], ['One wall fell down.', 1], ['The roof caught fire.', 0]], 'Surely wrong: <b>snow, fire</b>. Could be right: <b>wind, a wall fell</b>.', { show: QS('What happened in the night?', CK[1]) }),
    So(CX, BINS, [['They tied it with rope.', 1], ['They bought a new sukkah.', 0], ['They lifted it back up.', 1], ['They left it on the ground.', 0]], 'Surely wrong: <b>a new sukkah, left it down</b>. Could be right: <b>lifted, tied</b>.', { show: QS('How did they fix the wall?', CK[2]) }),
    So(CX, BINS, [['branches', 1], ['a metal sheet', 0], ['a cloth tent', 0], ['cut branches', 1]], 'Surely wrong: <b>metal, cloth</b>. Could be right: <b>branches</b>.', { show: QS('What was the roof made of?', CK[0]) }),
    T(CK[3], ['tied', 'last', 'knot'], TA, 'Moshe <b>tied the last knot</b> himself.', { show: QS('What did Moshe do by himself?') }),
    T(CK[1], ['strong', 'wind'], TA, 'A <b>strong wind</b> blew in the night.', { show: QS('What made the wall fall?') }),
    P('Choose the best answer.', QS('Why did they tie the wall to the posts?', CK[1] + ' ' + CK[2]), ['So it would stay up in the wind.', 'So Moshe could practice his knots.', 'So the sukkah would look new.'], 0, 'The wind knocked it down. Tied, <b>it stays up</b>.'),
    P('Which choice is surely wrong?', QS('Where did the family eat that night?', CK[0] + ' ' + CK[3]), ['in the kitchen', 'in the sukkah', 'outside in the yard'], 0, 'The text says <b>in the sukkah</b>, in the yard. The kitchen is surely wrong.'),
    W(RT, CK[3] + ' Choice: Abba tied the last knot. Surely wrong?', ['Tzvi Hirsch', 'Yes. Moshe tied it himself.'], ['Avrumi', 'No. It could be.'], 0, 'Tzvi Hirsch reads again: <b>Moshe tied the last knot himself</b>.', { c: ['Naftali', 'No. It is a short choice.'] }),
    P('What do you read first?', '', ['the question', 'the answer choices', 'the last line of the text'], 0, 'First, read <b>the question</b>.'),
    P('A question is too hard. What do you do?', '', ['Skip it and come back.', 'Stop the whole test and go home.', 'Pick the longest one.'], 0, '<b>Skip it and come back</b> at the end.'),
    P('Why cross out?', '', ['Fewer choices are left to check.', 'Crossing out is fun to do.', 'The teacher likes to see lots of lines.'], 0, 'Cross out, and <b>fewer choices are left</b> to check.'),
    P('Which is the best order?', '', ['read, read again, cross out, choose', 'choose, then read', 'skip every question and come back to all of them'], 0, '<b>Read, read again, cross out, choose.</b>')
  ],
  done: { say: 'I can answer check questions!', pic: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf',
    made: 'My check-round plan', home: 'Teach someone at home: read, read again, cross out, choose.' }
});
