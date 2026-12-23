/* v2/app/reading/r1-2.js: Reading Level 1, Lesson 2: Where and when (RDG.L01.02). Seat RD (session_01T4M7XmBPAWixA958vhZtTx).
   SOURCE: her Stories for You and Me and her decodable readers (canva.md section 4). Our own telling (plan:
   docs/v2-all/pieces/reading-L1-plan.md, Lesson 2, Ten Men), with "time for Shacharis", "Now" and "Then" added so there is more than
   one "when" to find. Zeidy as the cast spells it.
   Engine: gr-unit.js as it is (the story part goes in each question's show), as in r1-1.
   Rule 11 (Level 1): every word he reads is taught by the end of Word Study Level 1, a heart word, a name or a Hebrew word
   (shul, minyan, Shacharis, mitzvah). Questions and why lines are spoken. Told in the present.
   Rules taught: where is a place (in shul, at home); when is a time (the sun is up, time for Shacharis, now, then).
   Break-tested: each pick asks about the one part on the screen and its decoys are not in that part ('How many sit?': nine, six,
   two, not ten, which is in the same part); the oops build has one true line (Zeidy is at home).
   Who's right?: Shimon (we), Dovid (L1), Moshe (check). Builds on: r1-1 (who and what). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?';
var CH = [
  'The sun is up. Abba and Avi go to shul.',
  'Nine men sit in shul. They need ten for a minyan.',
  'It is time for Shacharis. Avi runs home fast.',
  'Zeidy is at home. Avi gets him.',
  'Zeidy comes to shul. Now they have ten!',
  'Then Abba smiles at Avi. “You did a big mitzvah,” he said.'
];
/* RD-NEWCHECK2 2026-12-23 (Meir's r7-2 review: "a check on a new story"): the check is mostly a NEW short story he has not seen,
   told on the library picture g2-bear-c1p3 (night, the moon in the window; Eli in pajamas shakes Shmuli awake), the same skill
   (the spot and the time, and the word that shows it: night, then, yet), then 2 review questions on Ten Men. Level 1 words only (rd-read.js). */
var NS = { title: 'Get Up, Shmuli!', pic: '/pics/g2-bear-c1p3.webp',
  alt: 'At night, with the moon in the window, Eli in his pajamas shakes Shmuli awake in his bed; Shmuli\'s glasses lie by the lamp',
  text: 'It is night. The moon is up. Eli is in bed, but he can not sleep. He gets up and steps to Shmuli\'s bed. Eli shakes him. \u201cGet up! It is time!\u201d he said. Then Shmuli sits up. \u201cIt is not time yet,\u201d he said. \u201cGo back to bed!\u201d' };
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/read-comp-lost-siddur.webp','/pics/read-comp-lost-siddur.webp','/pics/read-comp-lost-siddur.webp','/pics/core-math-ops0406-today.webp','/pics/core-math-ops0406-today.webp','/pics/core-math-ops0406-today.webp'],
  id: 'rd-r1-2', code: 'RDG.L01.02', game: { game: 'word-tower', skill: 'RDG.L01.02' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell the spot and the time.',
  builds: 'Reading Level 1, Lesson 1: who and what',
  photos: [['/pics/core-math-ops0406-today.webp', 'Boys look down long rows of wooden shtenders in a beis medrash']],
  hook: { label: 'Ten Men', title: 'Read it. What spot? What time?',
    pic: '/pics/read-comp-lost-siddur.webp', alt: 'In a shul lobby an older man with a white beard hands a dark blue siddur to a happy boy',
    lines: ['<b>Nine men in shul. They need ten!</b>', 'Who can help?', 'Look for the spot and the time.'] },
  hookb: P('Where do Abba and Avi go?', CH[0], ['to shul', 'to the park', 'to bed'], 0, 'It says: Abba and Avi go <b>to shul</b>.', { pay: 'You got it!' }),
  warm: [
    P('When is it?', 'The moon is up. Dov is in bed.', ['The moon is up.', 'The sun is up.', 'It is time for lunch.'], 0, 'It says: <b>the moon is up</b>. It is night.'),
    P('Where is Dov?', 'The moon is up. Dov is in bed.', ['in bed', 'in the van', 'in shul'], 0, 'It says: Dov is <b>in bed</b>.')
  ],
  teach: [
    { label: 'where', title: 'What spot is it?', text: 'Abba and Avi go to shul.',
      steps: [['Who goes? <b>Abba and Avi</b>.', [0, 1, 2], 'hB'], ['What spot? <b>To shul</b>.', [4, 5], 'hA']],
      end: 'The spot: in shul, at home.' },
    { label: 'when', title: 'When is it?', text: 'The sun is up. It is time for Shacharis.',
      steps: [['When? <b>The sun is up</b>. It is day.', [0, 1, 2, 3], 'hA'], ['It is <b>time for Shacharis</b>.', [7, 8, 9], 'hB']],
      end: 'The time: the sun is up, now, then.' },
    { label: 'show it', title: 'Show it in the words.', text: 'Avi runs home fast.',
      steps: [['Where does he run? <b>Home</b>.', [2], 'hA'], ['The words show it: <b>runs home</b>.', [1, 2], 'hD']],
      end: 'The answer is in the words. Read them.' }
  ],
  we: [
    P('Where do the nine men sit?', CH[1], ['in shul', 'in the van', 'at home'], 0, 'It says: nine men sit <b>in shul</b>.', { hint: 'Read the start of it.' }),
    W(RT, CH[1] + ' Why do they need one more man?', ['Shimon', 'They need ten for a minyan.'], ['Yehuda', 'They need a big bag.'], 0, 'It says: they need <b>ten for a minyan</b>.', { c: ['Chaim', 'It is time for bed.'], hint: 'Read it. Do not guess.', pay: 'Shimon got it!' }),
    T(CH[2], ['Shacharis', 'home'], 'When is it? Where does Avi run? Tap the 2 words.', 'Time for <b>Shacharis</b>. He runs <b>home</b>.', { hint: 'When: a time. Where: a place.' }),
    P('Who is at home?', CH[3], ['Zeidy', 'Abba', 'the nine men'], 0, 'It says: <b>Zeidy</b> is at home.', { hint: 'Read the start of it.' })
  ],
  levels: ['Level 1: where', 'Level 2: when', 'Level 3: show it'],
  L1: [
    P('Where do Abba and Avi go?', CH[0], ['to shul', 'to the shop', 'to the lake'], 0, 'It says: they go <b>to shul</b>.'),
    P('Where do the nine men sit?', CH[1], ['in shul', 'in the van', 'on a bench'], 0, 'It says: nine men sit <b>in shul</b>.'),
    P('Where does Avi run?', CH[2], ['home', 'to the bus stop', 'to the pond'], 0, 'It says: Avi runs <b>home</b> fast.'),
    P('Where is Zeidy?', CH[3], ['at home', 'in shul', 'at the shop'], 0, 'It says: Zeidy is <b>at home</b>.'),
    P('Where does Zeidy go?', CH[4], ['to shul', 'to bed', 'to the shop'], 0, 'It says: Zeidy comes <b>to shul</b>.'),
    W(RT, CH[4] + ' The ten men are in what spot now?', ['Dovid', 'in shul'], ['Yehuda', 'at home'], 0, 'Zeidy comes <b>to shul</b>. Now they have ten in shul.', { c: ['Moshe', 'in the van'], pay: 'Dovid got it!' })
  ],
  L2: [
    P('When is it?', CH[0], ['The sun is up.', 'The moon is up.', 'It is late at night.'], 0, 'It says: <b>the sun is up</b>. It is day.'),
    P('What is up?', CH[0], ['the sun', 'the moon', 'a kite'], 0, 'It says: <b>the sun</b> is up.'),
    P('What is it time for?', CH[2], ['Shacharis', 'lunch', 'bed'], 0, 'It says: it is time for <b>Shacharis</b>.'),
    P('When does Avi run home?', CH[2], ['It is time for Shacharis.', 'It is time for bed.', 'The moon is up.'], 0, 'It says: it is <b>time for Shacharis</b>.'),
    P('When do they have ten?', CH[4], ['now', 'at night', 'last week'], 0, 'It says: <b>now</b> they have ten!'),
    P('Is it night?', CH[0], ['No. The sun is up.', 'Yes. The moon is up.', 'Yes. It is late.'], 0, 'The sun is up, so it is <b>day</b>, not night.')
  ],
  L3: [
    T(CH[0], ['sun', 'up'], 'Is it day? Tap the 2 words that show it.', 'It says: the <b>sun</b> is <b>up</b>.'),
    T(CH[1], ['minyan'], 'What do they need ten for? Tap the word that shows it.', 'They need ten for a <b>minyan</b>.'),
    T('Avi runs home fast.', ['home'], 'Where does Avi run? Tap the word that shows it.', 'Avi runs <b>home</b>.'),
    T('Zeidy comes to shul.', ['shul'], 'Where does Zeidy go? Tap the word that shows it.', 'Zeidy comes to <b>shul</b>.'),
    T('Nine men sit in shul.', ['Nine'], 'How many men sit? Tap the word that shows it.', '<b>Nine</b> men sit.'),
    T(CH[5], ['mitzvah'], 'What did Avi do? Tap the word that shows it.', 'You did a big <b>mitzvah</b>.')
  ],
  big: { label: 'The spot and time card', pic: '/pics/core-math-ops0406-today.webp', alt: 'Boys look down long rows of wooden shtenders in a beis medrash',
    lines: ['<b>Make a card for Ten Men.</b>', 'Then hunt for i-e.'],
    steps: [
      P('Where does it start?', '', ['in shul', 'at home', 'in the park'], 0, 'At the start, Abba and Avi go <b>to shul</b>.', { to: 'Start: in shul' }),
      P('Where does Avi run?', '', ['home, to get Zeidy', 'to the shop, for a snack', 'to bed, for a nap'], 0, 'Avi runs <b>home, to get Zeidy</b>.', { to: 'Then: home, to get Zeidy' }),
      P('Where does it end?', '', ['in shul, with ten men', 'at home, in bed', 'in the van, with Dov and Eli'], 0, 'At the end, they are <b>in shul, with ten men</b>.', { to: 'End: in shul, ten men' }),
      P('When is it?', '', ['The sun is up.', 'The moon is up.', 'It is late at night, in bed.'], 0, '<b>The sun is up.</b> It is time for Shacharis.', { to: 'When: the sun is up. Time for Shacharis.' }),
      T('Nine men sit in a line. Avi rides his bike.', ['Nine', 'line', 'rides', 'bike'], 'Tap every word with i-e.', 'i-e: <b>Nine, line, rides, bike</b>.', { pay: 'All four!' }),
      So('Sort the words.', ['i-e', 'i', 'igh'], [['nine', 0], ['time', 0], ['sit', 1], ['did', 1], ['night', 2], ['light', 2]], 'i-e: <b>nine, time</b>. i: <b>sit, did</b>. igh: <b>night, light</b>.')
    ] },
  oops: { who: 'Yosef', say: 'Yosef read the story. What went wrong?', wrote: 'Zeidy is <b>in shul</b>. Avi gets him.',
    opts: ['Zeidy is at home, not in shul.', 'Zeidy needs a big Z.', 'It needs a dot at the end.'], right: 0,
    why: 'The words say: <b>Zeidy is at home.</b> Avi runs home to get him.', pay: 'Zeidy is at home!',
    fix: B('Zeidy is at home.', 'Fix it. Build it.', 'Avi runs home: <b>Zeidy is at home.</b>', ['shul'], { show: fixit('Zeidy is in shul.') }) },
  mixed: [
    P('What comes first?', '', ['Abba and Avi go to shul.', 'Zeidy comes to shul.', 'Abba smiles at Avi.'], 0, 'First, <b>Abba and Avi go to shul</b>. The rest comes after.'),
    P('Which word has i-e?', '', ['nine', 'nap', 'night'], 0, '<b>nine</b>: n, i-e. Night has igh.'),
    P('Where is Dov?', 'Dov is in the van. The sun is up.', ['in the van', 'in shul', 'at the shop'], 0, 'It says: Dov is <b>in the van</b>.'),
    P('What comes last?', '', ['Abba smiles at Avi.', 'Nine men sit in shul.', 'Avi runs home fast.'], 0, 'Last, <b>Abba smiles at Avi</b>.')
  ],
  check: [
    P('When is the story?', NS.text, ['at night', 'on Shabbos day', 'at lunch'], 0, 'It says: <b>It is night</b>.'),
    P('What is up in the sky?', NS.text, ['the moon', 'the sun', 'a kite'], 0, 'It says: <b>The moon is up</b>.'),
    P('Where is Eli at the start?', NS.text, ['in bed', 'in shul', 'at the park'], 0, 'It says: <b>Eli is in bed</b>.'),
    P('Where does Eli go?', NS.text, ['to Shmuli\'s bed', 'to the sink', 'to shul'], 0, 'It says: he <b>steps to Shmuli\'s bed</b>.'),
    P('What does Eli do to Shmuli?', NS.text, ['He shakes him.', 'He hugs him.', 'He reads to him.'], 0, 'It says: <b>Eli shakes him</b>.'),
    P('What does Eli say?', NS.text, ['Get up!', 'Go to bed!', 'I am sad.'], 0, 'It says: <b>\u201cGet up!</b> It is time!\u201d'),
    P('Who sits up?', NS.text, ['Shmuli', 'Eli', 'Abba'], 0, 'It says: <b>Then Shmuli sits up</b>.'),
    P('Is it time to get up?', NS.text, ['No, it is not time yet.', 'Yes, it is time.', 'Yes, the sun is up.'], 0, 'Shmuli said: <b>It is not time yet</b>.'),
    P('Where does Shmuli tell Eli to go?', NS.text, ['back to bed', 'to shul', 'to the park'], 0, 'He said: <b>Go back to bed</b>!'),
    P('Where are the boys?', NS.text, ['at home, in bed', 'in shul', 'on the bus'], 0, 'It says: <b>Eli is in bed</b>. They are home.'),
    T(NS.text, ['night'], 'When is it? Tap the word that shows it.', 'It is <b>night</b>.'),
    T(NS.text, ['Then'], 'When does Shmuli sit up? Tap the word that shows it.', '<b>Then</b> Shmuli sits up: after Eli shakes him.'),
    P('In Ten Men, where is Zeidy?', CH[3], ['at home', 'in shul', 'on the bus'], 0, 'It says: Zeidy is <b>at home</b>.'),
    P('In Ten Men, when is it?', CH[0], ['The sun is up.', 'It is night.', 'The moon is up.'], 0, 'It says: <b>the sun is up</b>.')
  ],
  done: { say: 'I can tell the spot and the time!', pic: '/pics/read-comp-lost-siddur.webp', alt: 'In a shul lobby an older man with a white beard hands a dark blue siddur to a happy boy',
    made: 'The spot and time card', home: 'Tell it at home. Say the spot and the time.' }
});
