/* v2/app/reading/r4-8.js: Reading Level 4, Lesson 8: Sum it up: tap the key phrases, then pick the best summary (RDG.L04.08).
   Seat RD. SOURCE: her Summarizing in 5 steps (canva.md section 4, DAF1SSxITas): read once for the basic idea; reread and note
   the most important phrases; review the notes; write it in your own words; check that it has the main points. 2.0 shape (canva.md):
   tap the key phrases, order them, choose the best summary, which point is missing? Frame: who, wanted, but, so, then.
   Our own story, The Rainy Day Sale (Yehuda and Binyamin of the Glen Avenue Crew). Engine: ../grammar/gr-unit.js as it is.
   Two-right test: each wrong summary misses a key part (too short) or swaps one in for a detail that does not matter;
   'which point is missing' picks offer only one point the shown summary lacks.
   Strand: words that show order and turn (but, so, then, after).
   Who's right?: Avrumi (we), Tzvi Hirsch (L2), Dovid (check); oops Chaim. Yehuda and Binyamin, the story's boys, never.
   Builds on: Level 4, Lesson 7 (a biography card). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var ix = function (t, ph) { var w = t.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g), p = ph.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g);
  for (var i = 0; i <= w.length - p.length; i++) { if (p.every(function (x, k) { return w[i + k] === x; })) return p.map(function (_, k) { return i + k; }); }
  throw new Error('ix: ' + ph); };
var RT = 'Who\'s right?', BS = 'Which is the best summary?', WF = 'Which word fits?';
var CH = [
  'Yehuda heard sad news. A fire had hurt the Gold family\'s house. They needed help.',
  'Yehuda wanted to raise money for them. He and Binyamin planned a lemonade sale.',
  'They mixed the lemonade and made a big sign. They set up a table by the street.',
  'But on the day of the sale, it rained hard. No one wanted cold lemonade.',
  'Yehuda did not give up. So the boys made hot cocoa instead.',
  'They moved the table onto the porch, out of the rain. Neighbors came for a warm cup.',
  'Then the boys counted the money. They had fifty dollars!',
  'They gave it all to the Gold family. Mr. Gold thanked them with a big smile.'
];
var SUM = 'Yehuda wanted to raise money for the Gold family. But it rained on his lemonade sale. So he sold hot cocoa. Then he gave the money to the family.';
var t1 = 'Yehuda wanted to raise money. But it rained. So the boys made cocoa.',
  t2 = 'They made a big sign. They raised fifty dollars for the family.',
  t3 = 'Yehuda helped a family after a fire. He raised money for them.';
var NS = { title: 'The Second Try', pic: '/pics/g4-bridge-c9.webp', alt: 'At the gym testing station the teacher pours a scoop of sand into the red bucket hanging from the crew’s craft-stick bridge while the boys and the grown-ups hold their breath',
  text: 'The crew wanted their bridge to win the class test. But their first bridge broke in the basement. So they read a library book about bridges. They learned that triangles are strong. They built a new bridge full of triangles. On the day of the test, everyone came to the gym. Their teacher, Mr. Halpern, poured sand into the red bucket, scoop after scoop. Everyone held their breath. Then Mr. Halpern said, \u201cIt held the most sand of all!\u201d' };
RDU({
  pages: CH, pics: ['/pics/rd4-lemonade-rain.webp','/pics/rd4-lemonade-rain.webp','/pics/rd4-lemonade-rain.webp','/pics/rd4-lemonade-rain.webp','/pics/rd4-cocoa-porch.webp','/pics/rd4-cocoa-porch.webp','/pics/rd4-cocoa-porch.webp','/pics/rd4-gift-to-gold.webp'],
  alts: ['Yehuda and Binyamin wait under an umbrella at their lemonade table in the rain', 'Yehuda and Binyamin wait under an umbrella at their lemonade table in the rain', 'Yehuda and Binyamin wait under an umbrella at their lemonade table in the rain', 'Yehuda and Binyamin wait under an umbrella at their lemonade table in the rain', 'Yehuda and Binyamin pour hot cocoa for neighbors on a porch', 'Yehuda and Binyamin pour hot cocoa for neighbors on a porch', 'Yehuda and Binyamin pour hot cocoa for neighbors on a porch', 'Yehuda and Binyamin hand Mr. Gold an envelope in front of his burned window'],
  id: 'rd-r4-8', code: 'RDG.L04.08', game: { game: 'word-tower', skill: 'RDG.L04.08' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can sum up a story in a few sentences.',
  builds: 'Level 4, Lesson 7: a biography card',
  photos: [['/pics/rd4-lemonade-rain.webp', 'Yehuda and Binyamin wait under an umbrella at their lemonade table in the rain'], ['/pics/rd4-cocoa-porch.webp', 'Yehuda and Binyamin pour hot cocoa for neighbors on a porch'], ['/pics/rd4-gift-to-gold.webp', 'Yehuda and Binyamin hand Mr. Gold an envelope in front of his burned window']],
  hook: { label: 'The Rainy Day Sale', title: 'Sum it up',
    pic: '/pics/rd4-lemonade-rain.webp', alt: 'Yehuda and Binyamin wait under an umbrella at their lemonade table in the rain',
    lines: ['<b>A sale for a family in need. Then: rain!</b>', 'Can you tell it in a few sentences?', 'Today: sum up a story.'] },
  hookb: P('Why did the Gold family need help?', CH[0], ['A fire hurt their house.', 'They lost their dog.', 'Their car was very old and broke down.'], 0, '<b>A fire had hurt their house.</b>', { pay: 'A fire!' }),
  warm: [
    P('What is a biography?', '', ['the true story of a real person', 'a made-up tale', 'a list'], 0, '<b>The true story of a real person.</b>'),
    P('Which one needs a capital?', '', ['Radin', 'town', 'store'], 0, '<b>Radin</b> is a town name.')
  ],
  teach: [
    { label: 'the key parts', title: 'Wanted, but, so', text: t1,
      steps: [['Who and <b>wanted</b>: Yehuda wanted to raise money.', ix(t1, 'Yehuda wanted to raise money'), 'hA'], ['<b>But</b> shows the problem. <b>So</b> shows what he did.', ix(t1, 'But it rained'), 'hD']],
      end: 'Who, wanted, but, so, then: the key parts of a story.' },
    { label: 'key or detail', title: 'A key part or a detail?', text: t2,
      steps: [['A big sign? A <b>small detail</b>. Leave it out.', ix(t2, 'They made a big sign'), 'hA'], ['Fifty dollars for the family: a <b>key part</b>.', ix(t2, 'They raised fifty dollars for the family'), 'hD']],
      end: 'A summary keeps the key parts and leaves out small details.' },
    { label: 'your own words', title: 'Say it short', text: t3,
      steps: [['Use <b>your own words</b>.', ix(t3, 'Yehuda helped a family after a fire'), 'hA'], ['Then check: <b>are the main points there?</b>', ix(t3, 'He raised money for them'), 'hD']],
      end: 'Say it in your own words. Check that the main points are there.' }
  ],
  we: [
    T(CH[1], ['wanted'], 'Tap the word that shows his goal.', 'Yehuda <b>wanted</b> to raise money.', { hint: 'What did Yehuda want?' }),
    T(CH[3], ['rained'], 'Tap the problem.', 'The problem: <b>it rained</b>.', { hint: 'Look after the word But.' }),
    P('What kind of part is this?', '<b>They mixed the lemonade and made a big sign.</b>', ['a small detail', 'a key part', 'the end of the story'], 0, 'A sign is <b>a small detail</b>.', { hint: 'Do you need it to tell the story?' }),
    W(RT, SUM + ' Is this a good summary?', ['Avrumi', 'Yes. It has wanted, but, so and then.'], ['Naftali', 'No. It needs the sign and the table.'], 0, 'Avrumi checks: <b>the main points are there</b>.', { c: ['Chaim', 'No. It must tell every sentence.'], hint: 'Who checks for the key parts?', pay: 'Avrumi checked it!' })
  ],
  levels: ['Level 1: key part or detail', 'Level 2: The Rainy Day Sale', 'Level 3: but, so, then'],
  L1: [
    P(BS, 'Eli wanted to win the race. But he fell. So he got up and ran. He came in second.', ['Eli fell in a race, got up, and came in second.', 'Eli ran.', 'Eli had blue shoes on in the race.'], 0, 'It has the key parts: <b>fell, got up, came in second</b>.'),
    P('What kind of part is this?', '<b>Shmuli\'s coat was green.</b>', ['a small detail', 'a key part', 'the problem'], 0, 'The coat\'s color: <b>a small detail</b>.'),
    P('What does but often show?', '', ['the problem', 'the end', 'a name'], 0, '<b>But</b> often shows the problem.'),
    P('What does so often show?', '', ['what he did about it', 'where it was', 'a small detail about the weather'], 0, '<b>So</b> shows what he did about it.'),
    P(BS, 'Dov wanted to bake a cake. But there were no eggs. So he asked a neighbor. Then he baked it.', ['Dov had no eggs, so he asked a neighbor and baked.', 'Dov baked.', 'The neighbor had a red door and a cat.'], 0, 'It has the key parts: <b>no eggs, asked, baked</b>.'),
    P('What does a summary leave out?', '', ['small details', 'the problem', 'the main person'], 0, 'A summary leaves out <b>small details</b>.')
  ],
  L2: [
    P('What did Yehuda want?', CH[1], ['to raise money for them', 'to get a new bike', 'to sell all of his old toys at a big sale'], 0, 'Yehuda wanted <b>to raise money for them</b>.'),
    P('What was the problem?', CH[3], ['It rained hard.', 'They had no cups.', 'The sign fell down in the wind.'], 0, '<b>But</b> it rained hard.'),
    P('What did the boys do about it?', CH[4], ['made hot cocoa', 'went home sad', 'sold more cold lemonade'], 0, '<b>So</b> the boys made hot cocoa.'),
    W(RT, CH[5] + ' What matters most here?', ['Tzvi Hirsch', 'The porch is a detail. People came: that matters.'], ['Dovid', 'The porch is the most important part.'], 0, 'Tzvi Hirsch keeps the key part: <b>neighbors came</b>.', { c: ['Avrumi', 'None of it matters at all.'], pay: 'Tzvi Hirsch found the key part!' }),
    P('How much money did they raise?', CH[6], ['fifty dollars', 'ten dollars', 'five dollars and a cup'], 0, '<b>They had fifty dollars!</b>'),
    P('What did they do with the money?', CH[7], ['gave it to the Gold family', 'kept it', 'bought more lemonade for the next sale'], 0, '<b>They gave it all to the Gold family.</b>')
  ],
  L3: [
    So('What does it show?', ['the problem', 'what he did', 'the end'], [['But it rained.', 0], ['But no one came.', 0], ['So he made cocoa.', 1], ['So he asked for help.', 1], ['Then they gave the money.', 2], ['At last they went home.', 2]], 'But: <b>the problem</b>. So: <b>what he did</b>. Then, at last: <b>the end</b>.'),
    P(WF, '<b>He wanted to play. ___ it rained.</b>', ['But', 'So', 'Then'], 0, 'A problem: <b>But</b> it rained.'),
    P(WF, '<b>It was cold. ___ he wore a coat.</b>', ['So', 'But', 'Before'], 0, 'What he did about it: <b>So</b>.'),
    P(WF, '<b>First he ate. ___ he went to bed.</b>', ['Then', 'But', 'So'], 0, 'What came next: <b>Then</b>.'),
    P(WF, '<b>He was tired. ___ he kept going.</b>', ['But', 'So', 'First'], 0, 'Tired, yet he kept going: <b>But</b>.'),
    B('It rained, so they made cocoa.', 'Build it.', 'What they did about it: <b>so</b>.', ['but'])
  ],
  big: { label: 'The summary card', pic: '/pics/rd4-cocoa-porch.webp', alt: 'Yehuda and Binyamin pour hot cocoa for neighbors on a porch',
    lines: ['<b>Sum up The Rainy Day Sale.</b>', 'Tap, order, pick, check.'],
    steps: [
      T(CH[3], ['rained'], 'Tap the key word in the problem.', 'The problem: <b>it rained</b>.'),
      P('Which came first?', '', ['They planned a lemonade sale.', 'It rained hard.', 'They made hot cocoa on the porch.'], 0, 'First <b>they planned the sale</b>.', { to: 'Wanted: a sale for the Golds.' }),
      P('What came right after the rain?', '', ['They made hot cocoa.', 'They planned a sale.', 'They gave the money to the Golds.'], 0, 'So <b>they made hot cocoa</b>.', { to: 'So: hot cocoa.' }),
      P(BS, '', [SUM, 'Yehuda sold hot cocoa.', 'Yehuda and Binyamin mixed lemonade, made a sign, set up a table, and moved it to the porch.'], 0, 'It has <b>wanted, but, so, then</b>.', { to: 'The best summary: wanted, but, so, then.' }),
      P('What point is missing?', 'Yehuda wanted to raise money. So he sold hot cocoa. Then he gave the money away.', ['But it rained.', 'He sold cocoa.', 'He gave the money.'], 0, 'It has no problem: <b>But it rained.</b>', { to: 'Check: the but is there.' }),
      B('They gave the money to the family.', 'Build the end.', 'The end: <b>they gave the money to the family</b>.', ['kept'])
    ] },
  oops: { who: 'Chaim', say: 'Chaim has a summary. What went wrong?', wrote: 'Sum it up. Chaim says: <b>They made a big sign.</b>',
    opts: ['That is a small detail, not the main points.', 'Sign needs a capital.', 'It is too long.'], right: 0,
    why: 'A summary keeps the key parts. <b>The sign is a detail.</b>', pay: 'Keep the key parts!',
    fix: B('Yehuda raised money for the family.', 'Fix it. Build it.', 'A key part: <b>he raised money for the family</b>.', ['sign'], { show: fixit('They made a big sign.') }) },
  mixed: [
    P('When did the Chofetz Chaim die?', 'Born: 1838. Died: 1933.', ['1933', '1838', '1923'], 0, 'Died: <b>1933</b>.'),
    P('What happens first?', 'Last, the bees cap the cells. First, a bee sips nectar.', ['A bee sips nectar.', 'The bees cap the cells.', 'The bees fan all the cells.'], 0, 'The step word <b>First</b>.'),
    P('What is the message?', 'Dov told the truth. Abba thanked him.', ['Tell the truth.', 'Abba is tall.', 'Dov has a brother.'], 0, 'Abba thanked him: <b>tell the truth</b>.'),
    P(WF, '<b>The bee is ___ nectar.</b>', ['sipping', 'siping', 'sipeing'], 0, 'Double the p: <b>sipping</b>.')
  ],
  checkStory: NS,
  check: [
    P('What did the crew want? Find it.', NS.text, ['to win the class test', 'to play ball in the big gym', 'to read a book'], 0, 'The wanted part: <b>The crew wanted their bridge to win the class test.</b>'),
    P('What was the problem? Find it.', NS.text, ['The first bridge broke.', 'The gym was closed.', 'They had no sand.'], 0, 'The but part: <b>But their first bridge broke in the basement.</b>'),
    P('What did they do about it? Find it.', NS.text, ['They read a book about bridges.', 'They gave up on bridges.', 'They went home to sleep.'], 0, 'The so part: <b>So they read a library book about bridges.</b>', { also: [4] }),
    P('How did it end? Find it.', NS.text, ['Their bridge held the most sand.', 'Their new bridge broke again in the gym.', 'The test was the next week.'], 0, 'The then part: <b>Then Mr. Halpern said, \u201cIt held the most sand of all!\u201d</b>'),
    P('What did they learn from the book?', NS.text, ['Triangles are strong.', 'Squares are strong.', 'Sand is very heavy to carry.'], 0, 'It says: <b>They learned that triangles are strong.</b>'),
    P('What was new about the bridge?', NS.text, ['It was full of triangles.', 'It was made of stone.', 'It was painted red.'], 0, 'It says: <b>They built a new bridge full of triangles.</b>'),
    P('Who poured the sand? Find it.', NS.text, ['Mr. Halpern', 'the crew', 'a man from the library'], 0, 'It says: <b>Their teacher, Mr. Halpern, poured sand into the red bucket, scoop after scoop.</b> A summary can skip this detail.'),
    P('Who came to the gym for the test? Find it.', NS.text, ['everyone', 'only the crew', 'no one at all'], 0, 'It says: <b>On the day of the test, everyone came to the gym.</b> A summary can skip this detail.'),
    P(BS, NS.text, ['The crew wanted to win, but their bridge broke. So they learned about triangles. Then their new bridge won.', 'Mr. Halpern poured sand, scoop after scoop, into the red bucket in the gym.', 'The boys all came to the big gym on the day of the class test, and everyone there held their breath to see.'], 0, 'Wanted, but, so, then: <b>The crew wanted to win, but their bridge broke. So they learned about triangles. Then their new bridge won.</b>', { proof: false }),
    P('Key part or small detail?', '<b>Everyone held their breath.</b>', ['a small detail', 'a key part of the story', 'the problem'], 0, 'A summary can leave it out: <b>a small detail</b>.'),
    P('What point is missing?', 'Yehuda wanted to help. But it rained. Then he gave the money.', ['So he made hot cocoa.', 'It rained.', 'He wanted to help a family.'], 0, 'What he did is missing: <b>So he made hot cocoa.</b>'),
    P('How did it end?', CH[7], ['They gave the money to the Golds.', 'They went to sleep.', 'It rained again the next day, and the next.'], 0, '<b>They gave it all to the Gold family.</b>')
  ],
  done: { say: 'I can sum up a story!', pic: '/pics/core-c45-cast-yehuda.webp', alt: 'Yehuda, a boy of the Glen Avenue Crew',
    made: 'The summary card', home: 'At home, sum up a story. Wanted, but, so, then.' }
});
