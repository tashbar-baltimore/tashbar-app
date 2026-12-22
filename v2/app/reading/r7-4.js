/* v2/app/reading/r7-4.js: Reading Level 7, Lesson 4: Summarize a chapter (RDG.L07.04). Seat RD-BUILD-78.
   SOURCE: her Summarizing in 5 steps (canva.md section 4: read for the idea, note the key phrases, review, own words, check
   the main points; 2.0: tap the key phrases, order them, choose the best summary, which point is missing). The chapter
   "Rain on Opening Day" is our own and goes on from r7-3 "The New Shelf" (the Sunday after; same boys).
   Middah: helping out without being asked.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r7-1..r7-3.
   Rules taught: keep the big points (what went wrong, what they did, how it ended); leave out small details (a colour, a
   time, a cushion); say it in a few words of your own; check that no big point is missing.
   The oops: a "summary" that is only small details.
   Two-right test: each "big point or small detail" card was checked against the chapter: a big point changes what happens
   next; a detail does not. Summary choices: one has every big point; the others miss one, add a made-up event, or list
   details. Who's right?: Avrumi (we), Binyamin (L2), Yehuda (check); oops Chaim.
   Builds on: Level 7, Lesson 3 (read a play). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', BD = 'Big point or small detail?';
var BINS = ['big point', 'small detail'];
var CH = [
  'Sunday was opening day for the new shul. The whole street was coming. They would hang the mezuzah in a big tent in the yard.',
  'In the morning, dark clouds rolled in. By ten o\'clock, rain poured down on the tent.',
  'The tent began to sag with water. Tzvi Hirsch saw the folding chairs getting soaked. Some had blue cushions.',
  'Avrumi had an idea. The boys carried every chair into the new hall, one row at a time. Nobody had asked them to.',
  'At noon, everyone crowded inside the warm hall. Reb Shimon put up the mezuzah, and the boys sang the loudest of all.'
];
var ALL = CH.join(' ');
GRU({
  id: 'rd-r7-4', code: 'RDG.L07.04', game: { game: 'word-tower', skill: 'RDG.L07.04' }, shufPicks: true, per: 5,
  grower: { label: 'Summary card', slots: 40 },
  skill: 'I can summarize a chapter: the big points in a few words.',
  builds: 'Level 7, Lesson 3: read a play',
  photos: [['/pics/core-gm-world-chumash.webp', 'A closed sefer with a blue velvet cover and gold edges'], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'Rain on Opening Day', title: 'Summarize a chapter',
    pic: '/pics/core-gm-world-chumash.webp', alt: 'A closed sefer with a blue velvet cover and gold edges',
    lines: ['<b>Rain on Opening Day</b>', 'The new shul opens. Then it rains.', 'Today: tell a chapter in a few words.'] },
  hookb: P('What went wrong on opening day?', CH[1], ['Rain poured down.', 'The shul was locked.', 'Nobody came.'], 0, 'The big problem: <b>rain poured down</b>.', { pay: 'You found the big point!' }),
  warm: [
    P('Who says it?', '<b>AVI:</b> <i>(tugging at his sleeve)</i> Can I help too?', ['Avi', 'Binyamin', 'Reb Shimon'], 0, 'The name before the words: <b>AVI</b>.'),
    P('What do words in brackets tell you?', '', ['what he does', 'what he says aloud', 'who wrote it'], 0, 'Brackets tell <b>what he does</b>. They are not said.')
  ],
  teach: [
    { label: 'big point', title: 'Find the big points', text: 'Rain poured down on the tent.',
      steps: [['Big news: <b>rain poured down</b>.', [0, 1, 2], 'hA'], ['It changes what happens next. Keep it.', [], 'hA']],
      end: 'A big point changes what happens next.' },
    { label: 'small detail', title: 'Leave out small details', text: 'Some chairs had blue cushions.',
      steps: [['<b>Blue cushions</b> is a small detail.', [3, 4], 'hB'], ['The story is the same without it. Leave it out.', [], 'hB']],
      end: 'Keep the big points. Leave out small details.' },
    { label: 'a few words', title: 'Say it in a few words', text: 'Rain came so the boys moved the chairs inside.',
      steps: [['What went wrong: <b>rain came</b>.', [0, 1], 'hD'], ['What they did: <b>moved the chairs inside</b>.', [5, 6, 7, 8], 'hA']],
      end: 'A summary tells the big points in a few words.' }
  ],
  we: [
    T(CH[1], ['rain', 'poured'], 'Tap 2 words for the big point.', 'The big point: <b>rain poured</b> down.', { hint: 'What went wrong?' }),
    So(BD, BINS, [['Rain poured on the tent.', 0], ['Some chairs had blue cushions.', 1], ['The boys moved the chairs inside.', 0], ['It was ten o\'clock.', 1]], 'Big points: <b>the rain, the boys moved the chairs</b>. Details: <b>cushions, the time</b>.', { hint: 'Does it change what happens next?' }),
    T(CH[3], ['carried', 'every', 'chair'], 'What did the boys do? Tap 3 words.', 'They <b>carried every chair</b> inside.', { hint: 'Read what the boys did.' }),
    W(RT, 'Which is the best summary?', ['Avrumi', 'Rain came, so the boys moved the chairs inside. The shul opened in the hall.'], ['Naftali', 'Clouds rolled in at ten. Some chairs had blue cushions.'], 0, 'Avrumi tells <b>the big points</b>: the rain, what they did, how it ended.', { c: ['Chaim', 'The shul opened.'], hint: 'Find all the big points.', pay: 'Avrumi summed it up!' })
  ],
  levels: ['Level 1: big point or detail', 'Level 2: Rain on Opening Day', 'Level 3: the best summary'],
  L1: [
    T('Eli lost his siddur. He looked under his red chair. He found it in his bag.', ['lost', 'found'], 'Tap the 2 big point words.', 'The big points: he <b>lost</b> it and <b>found</b> it.'),
    So(BD, BINS, [['Moshe missed the bus.', 0], ['The bus was yellow.', 1], ['His Abba drove him to school.', 0], ['It was a Tuesday.', 1]], 'Big points: <b>missed the bus, Abba drove him</b>. Details: <b>yellow, Tuesday</b>.'),
    P('Which is a small detail?', 'Dovi fell and hurt his knee. He wore a green coat. His friend helped him up.', ['He wore a green coat.', 'Dovi fell and hurt his knee.', 'His friend helped him up.'], 0, 'The coat does not change what happens: <b>a small detail</b>.'),
    T('The pot boiled over. Mommy turned down the fire. She wiped the stove clean.', ['boiled', 'over'], 'What went wrong? Tap 2 words.', 'The pot <b>boiled over</b>.'),
    P('What is a summary?', '', ['the big points in a few words', 'every single detail in the whole story', 'a new end for the story'], 0, 'A summary: <b>the big points in a few words</b>.'),
    So(BD, BINS, [['The power went out.', 0], ['The lamp was round.', 1], ['They lit candles.', 0], ['The candles were white.', 1]], 'Big points: <b>power out, candles lit</b>. Details: <b>round, white</b>.'),
    P('What does a summary leave out?', '', ['small details', 'what went wrong', 'how it ended'], 0, 'Leave out <b>small details</b>.')
  ],
  L2: [
    T(CH[0], ['opening', 'day'], 'What day was Sunday? Tap 2 words.', 'Sunday was <b>opening day</b>.'),
    T(CH[2], ['sag'], 'What did the tent do? Tap the word.', 'The tent began to <b>sag</b>.'),
    So(BD, BINS, [['The tent began to sag.', 0], ['Clouds rolled in.', 0], ['The cushions were blue.', 1], ['The chairs were the folding kind.', 1]], 'Big points: <b>the tent sagged, clouds came</b>. Details: <b>blue, folding</b>.'),
    W(RT, CH[3] + ' What is the big point?', ['Binyamin', 'The boys moved the chairs inside.'], ['Chaim', 'They moved one row at a time.'], 0, 'Binyamin keeps the big point: <b>they moved the chairs inside</b>.', { c: ['Avrumi', 'Avrumi has red hair.'], pay: 'Binyamin kept the big point!' }),
    T(CH[3], ['Nobody', 'asked'], 'Did anyone ask them? Tap 2 words.', '<b>Nobody asked</b> them. They just helped.'),
    T(CH[4], ['put', 'up'], 'What did Reb Shimon do? Tap 2 words.', 'He <b>put up</b> the mezuzah.'),
    P('How did the chapter end?', CH[4], ['The mezuzah went up inside the hall.', 'Everyone went home wet in the pouring rain.', 'They waited for the next Sunday.'], 0, 'It ended well: <b>the mezuzah went up inside</b>.')
  ],
  L3: [
    P('Which is the best summary?', ALL, ['Rain came, so the boys moved the chairs in. The shul opened inside.', 'It rained on Sunday. The end.', 'Clouds came at ten. Some chairs had blue cushions. Everyone sang loudly.'], 0, 'It has <b>every big point</b>, and no small details.'),
    P('Which big point is missing?', 'Summary: It was opening day. Rain poured down. The mezuzah went up inside.', ['The boys moved the chairs in.', 'Some of the chair cushions were blue.', 'It was ten o\'clock.'], 0, 'It skips <b>what the boys did</b>. That is a big point.'),
    So(BD, BINS, [['The boys helped without being asked.', 0], ['They went one row at a time.', 1], ['Everyone crowded inside.', 0], ['The hall was warm.', 1]], 'Big points: <b>they helped, everyone came in</b>. Details: <b>one row, warm</b>.'),
    P('What is wrong with this summary?', 'Summary: The boys sang loudly. The cushions were blue.', ['It has only small details.', 'It is far too long for a summary.', 'It names Reb Shimon.'], 0, 'It has <b>only small details</b>. No big point.'),
    T('Rain came. The boys moved the chairs in. The shul opened inside.', ['moved'], 'Tap what the boys did.', 'The boys <b>moved</b> the chairs in.'),
    P('About how long is a summary?', '', ['a few sentences', 'as long as the chapter', 'one word'], 0, 'A summary is short: <b>a few sentences</b>.'),
    P('What is the last step?', '', ['Check: are all the big points in?', 'Add more small details about colours.', 'Change how it ends.'], 0, 'Last, <b>check</b> that every big point is in.')
  ],
  big: { label: 'My summary card', pic: '/pics/core-gm-world-chumash.webp', alt: 'A closed sefer with a blue velvet cover and gold edges',
    lines: ['<b>Make a summary card.</b>', 'Big points only, in a few words.'],
    steps: [
      T(CH[0], ['opening', 'day'], 'What was the day? Tap 2 words.', 'It was <b>opening day</b>.', { to: 'It was opening day.' }),
      T(CH[1], ['rain', 'poured'], 'What went wrong? Tap 2 words.', '<b>Rain poured</b> down.', { to: 'Rain poured down.' }),
      So(BD, BINS, [['The tent sagged.', 0], ['Some cushions were blue.', 1], ['The boys moved the chairs.', 0], ['It was ten o\'clock.', 1]], 'Keep: <b>the tent, the chairs</b>. Leave out: <b>blue, ten</b>.', { to: 'The boys moved the chairs in.' }),
      P('How did it end?', CH[4], ['The shul opened inside.', 'Everyone went home.', 'The tent fell down.'], 0, '<b>The shul opened inside</b> the warm hall.', { to: 'The shul opened inside.' }),
      B('They saved the chairs from the rain.', 'Build the big point.', 'The big point: <b>they saved the chairs from the rain</b>.', ['blue'], { to: 'My summary is done.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote a summary. What went wrong?', wrote: 'Chaim writes: <b>Some chairs had blue cushions. It was ten o\'clock.</b>',
    opts: ['It has only small details.', 'It is the wrong chapter.', 'It needs the word Sunday.'], right: 0,
    why: 'Blue cushions and ten o\'clock do not change the story. <b>The big points are missing.</b>', pay: 'Keep the big points!',
    fix: B('Rain came, so the boys moved the chairs inside.', 'Fix it. Build the big points.', 'Rain came, so <b>the boys moved the chairs inside</b>.', ['blue'], { show: fixit('Some chairs had blue cushions.') }) },
  mixed: [
    P('How did Binyamin change in The Last Box?', '', ['careless, then careful', 'careful, then careless', 'sad, then angry'], 0, 'He dropped boxes, then set them down gently: <b>careless, then careful</b>.'),
    P('What does port mean in import?', '<b>import</b>', ['carry', 'before', 'again'], 0, 'Import: <b>carry</b> in.'),
    P('Who speaks?', '<b>REB SHIMON:</b> <i>(smiling quietly)</i> Now two boys know.', ['Reb Shimon', 'Avi', 'Binyamin'], 0, 'The name before the words: <b>REB SHIMON</b>.'),
    P('Why did the boys help?', CH[3], ['Avrumi had an idea.', 'Reb Shimon paid them.', 'Their rebbe told them to.'], 0, '<b>Avrumi had an idea.</b> Nobody asked them.')
  ],
  check: [
    T(CH[1], ['dark', 'clouds'], 'What rolled in? Tap 2 words.', '<b>Dark clouds</b> rolled in.'),
    So(BD, BINS, [['The tent filled with water.', 0], ['Some cushions were blue.', 1], ['The boys carried the chairs in.', 0], ['The clock said ten.', 1]], 'Big points: <b>the tent, the boys</b>. Details: <b>blue, ten</b>.'),
    W(RT, 'Which big point is missing? Rain came. The shul opened inside.', ['Yehuda', 'The boys moved the chairs in.'], ['Naftali', 'The cushions were blue.'], 0, 'Yehuda finds it: <b>what the boys did</b> is missing.', { c: ['Chaim', 'Nothing is missing.'] }),
    T(CH[2], ['soaked'], 'What was happening to the chairs? Tap the word.', 'The chairs were getting <b>soaked</b>.'),
    P('Which is the best summary?', ALL, ['It rained, so the boys moved the chairs in. The shul opened inside.', 'The boys sang loudly at noon, and the cushions on the chairs were blue.', 'It rained a lot on the tent in the yard.'], 0, 'It has <b>the problem, what they did, and the end</b>.'),
    P('Which is a small detail?', CH[2], ['Some had blue cushions.', 'The tent began to sag.', 'The chairs got soaked.'], 0, 'Blue cushions do not change the story: <b>a small detail</b>.'),
    T(CH[4], ['crowded', 'inside'], 'Where did everyone go? Tap 2 words.', 'Everyone <b>crowded inside</b>.'),
    P('Whose idea was it?', CH[3], ['Avrumi', 'Tzvi Hirsch', 'Reb Shimon'], 0, '<b>Avrumi</b> had an idea.'),
    P('What does a summary keep?', '', ['the big points', 'every small detail', 'only the first line'], 0, 'A summary keeps <b>the big points</b>.'),
    P('What is wrong with this summary?', 'Summary: Rain came. The shul opened.', ['A big point is missing.', 'It has far too many small details.', 'It is far too long.'], 0, 'It skips <b>what the boys did</b>.'),
    P('What did the boys show?', CH[3], ['They help without being asked.', 'They like to play out in the rain.', 'They want to go home.'], 0, 'Nobody asked them: <b>they help without being asked</b>.'),
    P('After a summary, what do you do?', '', ['Check that every big point is in.', 'Add the colours of all the things.', 'Read only the title again.'], 0, '<b>Check</b> that every big point is in.')
  ],
  done: { say: 'I can summarize a chapter!', pic: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf',
    made: 'My summary card', home: 'Tell someone at home a story you read. Only the big points, in three sentences.' }
});
