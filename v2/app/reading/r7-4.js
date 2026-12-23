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
/* Z-READ 2026-12-22: rebuilt against the faults Meir found in r7-2 (MONDAY START HERE, section 3). SHAPE (TEACH-PRACTICE-DEEPEN
   1b, a game follows: The Word Tower floor R7-4): warm-up, ONE walk through the chapter in its order (Watch me then Together:
   1 what went wrong, keep it, leave the time out; 2 what they did about it, leave out how; 3 the big points in order in one
   sentence), a short try of 6, the check on a NEW chapter (CK, The Bus Home), never the taught one (gr-unit.js C.short).
   Copy taps gone ("What day was Sunday? Tap 2 words"); REV-RD78: colours -> colors. */
var So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var RT = 'Who\'s right?', BD = 'Big point or small detail?';
var BINS = ['big point', 'small detail'];
var PIC = '/pics/mezuzah-on-stone-doorpost.webp', ALT = 'An old dark metal mezuzah case on a stone doorpost';
/* the chapter he is taught on */
var CH = [
  'Sunday was opening day for the new shul. The whole street was coming. They would hang the mezuzah in a big tent in the yard.',
  'In the morning, dark clouds rolled in. By ten o\'clock, rain poured down on the tent.',
  'The tent began to sag with water. Tzvi Hirsch saw the folding chairs getting soaked. Some had blue cushions.',
  'Avrumi had an idea. The boys carried every chair into the new hall, one row at a time. Nobody had asked them to.',
  'At noon, everyone crowded inside the warm hall. Reb Shimon put up the mezuzah, and the boys sang the loudest of all.'
];
var ALL = CH.join(' ');
/* a new chapter for the check */
var CK = [
  'On Thursday the class went on a trip to the zoo. Mr. Gold, the bus driver, wore a brown hat.',
  'On the way home, the bus broke down on a busy road. Smoke came out of the front.',
  'The rebbe called the school. A new bus would take two hours to come.',
  'Yehuda had a plan. The boys said Tehillim and then sang while they waited on the grass. Some of the songs were very old.',
  'At six o\'clock the new bus came. The boys got home late, but everyone was safe and happy.'
];
var ALL2 = CK.join(' ');
GRU({
  id: 'rd-r7-4', code: 'RDG.L07.04', game: { game: 'word-tower', skill: 'RDG.L07.04' }, shufPicks: true, short: true,
  grower: { label: 'Summary card', slots: 24 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can summarize a chapter: the big points in a few words.',
  builds: 'Level 7, Lesson 3: read a play',
  photos: [[PIC, ALT], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'Rain on Opening Day', title: 'Summarize a chapter', pic: PIC, alt: ALT,
    lines: ['<b>Rain on Opening Day</b>', 'The new shul opens. Then it rains.', 'Today: tell a chapter in a few words.'] },
  hookb: P('What went wrong on opening day?', CH[1], ['Rain poured down.', 'The shul was locked.', 'Nobody came.'], 0, 'The big problem: <b>rain poured down</b>.', { pay: 'You found the big point!' }),
  warm: [
    P('Who says it?', '<b>AVI:</b> <i>(tugging at his sleeve)</i> Can I help too?', ['Avi', 'Binyamin', 'Reb Shimon'], 0, 'The name before the words: <b>AVI</b>.'),
    P('What do words in brackets tell you?', '', ['what he does', 'what he says aloud', 'who wrote it'], 0, 'Brackets tell <b>what he does</b>. They are not said.')
  ],
  /* one walk through the chapter, in its order */
  teach: [
    { label: 'what went wrong', title: 'Step 1: what went wrong?', text: 'By ten o\'clock, rain poured down on the tent.',
      steps: [['What went wrong? <b>Rain poured down</b>. It changes what happens next. Keep it.', [4, 5, 6], 'hA'], ['<b>Ten o\'clock</b> is a small detail. The story is the same without it.', [1, 2], 'hB']],
      end: 'Step 1: keep the big point. Leave out small details.' },
    { label: 'what they did', title: 'Step 2: what did they do?', text: 'The boys carried every chair into the new hall, one row at a time.',
      steps: [['What did they do? They <b>carried every chair into the new hall</b>. A big point.', [2, 3, 4, 5, 6, 7, 8], 'hA'], ['<b>One row at a time</b> tells how. A small detail.', [10, 11, 12, 13, 14], 'hB']],
      end: 'Step 2: keep what they did. Leave out how they did it.' },
    { label: 'a few words', title: 'Step 3: say it in a few words', text: 'Rain came, so the boys moved the chairs inside, and the shul opened there.',
      steps: [['The problem: <b>rain came</b>.', [0, 1], 'hD'], ['What they did: <b>moved the chairs inside</b>.', [6, 7, 8, 9], 'hA'], ['How it ended: <b>the shul opened there</b>.', [13, 14, 15], 'hB']],
      end: 'Step 3: the big points in order, in a few words. That is a summary.' }
  ],
  we: [
    So(BD, BINS, [['Rain poured on the tent.', 0], ['Some chairs had blue cushions.', 1], ['The tent began to sag.', 0], ['It was ten o\'clock.', 1]], 'Big points: <b>the rain, the sagging tent</b>. Details: <b>cushions, the time</b>.', { hint: 'Step 1: does it change what happens next?' }),
    W(RT, CH[3] + ' What is the big point here?', ['Binyamin', 'The boys moved the chairs inside.'], ['Chaim', 'They went one row at a time.'], 0, 'Binyamin keeps what they did: <b>they moved the chairs inside</b>. One row at a time is how.', { c: ['Avrumi', 'The chairs were the folding kind.'], hint: 'Step 2: what did they do about the rain?', pay: 'Binyamin kept the big point!' }),
    W(RT, 'Which is the best summary of the chapter?', ['Avrumi', 'Rain came, so the boys moved the chairs inside. The shul opened in the hall.'], ['Naftali', 'Dark clouds rolled in at ten, and some of the folding chairs had blue cushions.'], 0, 'Avrumi has the problem, what they did and the end: <b>every big point</b>.', { c: ['Chaim', 'The shul opened.'], hint: 'Step 3: the problem, what they did, how it ended.', pay: 'Avrumi summed it up!' })
  ],
  levels: ['Level 1: big point or detail', 'Level 2: Rain on Opening Day', 'Level 3: the best summary'],
  L1: [
    So(BD, BINS, [['Moshe missed the bus.', 0], ['The bus was yellow.', 1], ['His Abba drove him to school.', 0], ['It was a Tuesday.', 1]], 'Big points: <b>missed the bus, Abba drove him</b>. Details: <b>yellow, Tuesday</b>.'),
    So(BD, BINS, [['The power went out.', 0], ['The lamp was round.', 1], ['They lit candles.', 0], ['The candles were white.', 1]], 'Big points: <b>power out, candles lit</b>. Details: <b>round, white</b>.'),
    P('Which is a small detail?', 'Dovi fell and hurt his knee. He wore a green coat. His friend helped him up.', ['He wore a green coat.', 'Dovi fell and hurt his knee on the step.', 'His friend came over and helped him up.'], 0, 'The coat does not change what happens: <b>a small detail</b>.'),
    F('Tap every big point.', ['Eli lost his siddur.', 'His chair was red.', 'He found it in his bag.', 'It was a Monday.'], ['Eli lost his siddur.', 'He found it in his bag.'], 'Big points: <b>he lost it, he found it</b>. Red and Monday change nothing.')
  ],
  L2: [
    So(BD, BINS, [['The tent began to sag.', 0], ['Clouds rolled in.', 0], ['The cushions were blue.', 1], ['The chairs were the folding kind.', 1]], 'Big points: <b>the tent sagged, clouds came</b>. Details: <b>blue, folding</b>.'),
    P('Why did the boys move the chairs?', CH[2], ['The chairs were getting soaked.', 'Reb Shimon paid them to do it.', 'The hall was too cold to sit in.'], 0, 'The tent sagged and <b>the chairs were getting soaked</b>.'),
    P('Which big point is missing?', 'Summary: It was opening day. Rain poured down. The mezuzah went up inside.', ['The boys moved the chairs in.', 'Some of the chair cushions were blue.', 'Dark clouds came by ten o\'clock.'], 0, 'It skips <b>what the boys did</b>. That is a big point.'),
    P('How did the chapter end?', CH[4], ['The mezuzah went up inside.', 'Everyone went home wet in the pouring rain.', 'They waited for the next Sunday to try again.'], 0, 'It ended well: <b>the mezuzah went up inside</b> the hall.')
  ],
  L3: [
    P('Which is the best summary?', ALL, ['Rain came, so the boys moved the chairs in. The shul opened inside.', 'It rained on Sunday. The end.', 'Clouds came at ten. Some chairs had blue cushions. Everyone sang very loudly at noon.'], 0, 'It has <b>every big point</b>, and no small details.'),
    P('What is wrong with this summary?', 'Summary: The boys sang loudly. The cushions were blue.', ['It has only small details.', 'It is far too long for a summary of a chapter.', 'It names the boys in the chapter.'], 0, 'It has <b>only small details</b>. No big point.'),
    So(BD, BINS, [['The boys helped without being asked.', 0], ['They went one row at a time.', 1], ['Everyone crowded inside.', 0], ['The hall was warm.', 1]], 'Big points: <b>they helped, everyone came in</b>. Details: <b>one row, warm</b>.'),
    P('This summary leaves out a big point. Which one?', '<b>Summary:</b> Rain came. The shul opened in the hall.', ['The boys moved the chairs inside.', 'The clouds were dark and low.', 'It was ten o\'clock.'], 0, 'The middle is missing: <b>the boys moved the chairs inside</b>. Clouds and the time are small details.', { show: '<p class="spsent">' + ALL + '</p><p class="spsent"><b>Summary:</b> Rain came. The shul opened in the hall.</p>' })
  ],
  check: [
    So(BD, BINS, [['The bus broke down.', 0], ['Mr. Gold wore a brown hat.', 1], ['The boys sang while they waited.', 0], ['Some songs were very old.', 1]], 'Big points: <b>the bus broke down, they sang while they waited</b>. Details: <b>the hat, old songs</b>.', { show: '<p class="spsent">' + CK[1] + ' ' + CK[3] + '</p>' }),
    So(BD, BINS, [['A new bus came at six.', 0], ['The trip was on a Thursday.', 1], ['The boys waited two hours.', 0], ['The road was busy.', 1]], 'Big points: <b>they waited, a new bus came</b>. Details: <b>Thursday, a busy road</b>.', { show: '<p class="spsent">' + CK[2] + ' ' + CK[4] + '</p>' }),
    F('Tap every big point.', ['The bus broke down.', 'The hat was brown.', 'A new bus came.', 'Some songs were very old.'], ['The bus broke down.', 'A new bus came.'], 'Big points: <b>it broke down, a new bus came</b>.'),
    F('Tap every small detail.', ['The hat was brown.', 'The boys waited for a new bus.', 'The road was busy.', 'The boys got home safe.'], ['The hat was brown.', 'The road was busy.'], 'Details: <b>the brown hat, the busy road</b>. The story is the same without them.'),
    P('Which is the best summary?', ALL2, ['The bus broke down, so the boys waited and sang. A new bus took them home.', 'On Thursday the class went to the zoo, and the driver, Mr. Gold, wore a brown hat all day.', 'The class went to the zoo.'], 0, 'It has <b>the problem, what they did, and the end</b>.'),
    P('Which big point is missing?', 'Summary: The bus broke down. A new bus took the boys home.', ['The boys waited and sang.', 'The bus driver wore a brown hat on the trip.', 'Some of the songs they sang were very old.'], 0, 'It skips <b>what the boys did</b> while they waited.'),
    P('What is wrong with this summary?', 'Summary: Mr. Gold wore a brown hat. The road was busy.', ['It has only small details.', 'It is much too long to be a summary.', 'It tells how the chapter ends.'], 0, 'A hat and a busy road: <b>only small details</b>.'),
    P('Why did the boys wait so long?', CK[2], ['A new bus would take two hours.', 'They wanted to see the zoo again.', 'Mr. Gold went home for his hat.'], 0, 'The rebbe called: <b>a new bus would take two hours</b>.'),
    W(RT, CK[3] + ' What is the big point here?', ['Yehuda', 'The boys said Tehillim and sang while they waited.'], ['Naftali', 'Some of the songs were very old.'], 0, 'Yehuda keeps what they did: <b>they said Tehillim and sang</b>.', { c: ['Chaim', 'They sat on the grass.'] }),
    P('How did the chapter end?', CK[4], ['The boys got home safe.', 'The boys slept at the zoo that night.', 'Mr. Gold fixed the bus by himself.'], 0, 'Late, but <b>safe and happy</b>.'),
    P('What does a summary keep?', '', ['the big points', 'every small detail in it', 'only the first line'], 0, 'A summary keeps <b>the big points</b>.'),
    P('This summary leaves out a big point. Which one?', '<b>Summary:</b> The bus broke down on the way home. At six, a new bus came.', ['The boys said Tehillim and sang while they waited.', 'Mr. Gold wore a brown hat.', 'Some of the songs were very old.'], 0, 'The middle is missing: <b>what the boys did while they waited</b>. The hat and the old songs are small details.', { show: '<p class="spsent">' + ALL2 + '</p><p class="spsent"><b>Summary:</b> The bus broke down on the way home. At six, a new bus came.</p>' })
  ],
  done: { say: 'I can summarize a chapter!', pic: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf',
    made: 'My summary card', home: 'Tell someone at home a story you read. Only the big points, in three sentences.' }
});
