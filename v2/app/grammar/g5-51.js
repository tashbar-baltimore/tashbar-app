/* v2/app/grammar/g5-51.js: Grammar Level 5, Lesson 51: Commas with clauses (MECH.L05.10). Seat GR-B (plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 62. Our own sentences (her rule).
   One step past Lesson 50 (the joining word in the middle, no comma): now the clause with the joining word moves to the front.
   The rules taught (each checked against words that could break them):
   - The clause with when, if, after, before or because comes first: a comma after it.
   - It comes last: no comma.
   - Same words, moved: first, a comma; last, no comma.
   Break cases kept out: although or because at the end (some writers use a comma: two ways); and/but joins (Lesson 8);
   a phrase first (After the storm, ...: a phrase, not a clause, and the comma there is two ways); a tap word that is in the
   sentence twice.
   Two-right test: every "add the comma" build takes the other order (clause last, no comma) in alt, because he may leave the comma
   tile out; a "move it" build asks for the front only.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Tzvi Hirsch in the check.
   Builds on: Level 5, Lesson 50: complex sentences. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: the old logbook and the crew's own page in it. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TD = 'Tap the clause that cannot stand alone.', CM = 'Add the comma. Build it.', MOVE = 'Move the clause to the front. Build it.',
  NC = 'Does it need a comma?', NB = ['Needs a comma', 'No comma'], CR = 'Which one has the comma right?', FIX = 'Fix it. Build it.',
  FN = 'Tap every one that needs a comma.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-51', code: 'MECH.L05.10', shufPicks: true,
  skill: 'I can put a comma after a clause.',
  builds: 'Level 5, Lesson 50: complex sentences',
  game: { game: 'case', skill: 'MECH.L05.10' },
  alt: {
    'When the boat came, we cheered.': ['We cheered when the boat came.'],
    'If the fog lifts, we will sail.': ['We will sail if the fog lifts.'],
    'Before we slept, we davened.': ['We davened before we slept.'],
    'After Cody waved, the boat left.': ['The boat left after Cody waved.'],
    'When the fog came, we rang the bell.': ['We rang the bell when the fog came.'],
    'We ate after the storm ended.': ['After the storm ended, we ate.'],
    'If the light flashes, we answer.': ['We answer if the light flashes.'],
    'We slept when the sun came up.': ['When the sun came up, we slept.'],
    'If we hurry, we can catch the boat.': ['We can catch the boat if we hurry.'],
    'When the bell rang, we woke up.': ['We woke up when the bell rang.'],
    'If the wind is strong, the boat rocks.': ['The boat rocks if the wind is strong.'],
    'We rested when the boat docked.': ['When the boat docked, we rested.']
  },
  notRight: { 'We ate after Reb Shimon lit the candles.': 'the ask is to move the clause to the front; this is the line he was shown', 'The boys ran when the bell rang.': 'the ask is to move the clause to the front; this is the line he was shown', 'We will stay inside if it rains.': 'the ask is to move the clause to the front; this is the line he was shown', 'We climbed down before the sun set.': 'the ask is to move the clause to the front; this is the line he was shown', 'We went out after the rain stopped.': 'the ask is to move the clause to the front; this is the line he was shown', 'We talked before we slept.': 'the ask is to move the clause to the front; this is the line he was shown' },
  photos: [['/pics/core-c45-b5-ch11.webp', 'Two boys read the old 1904 logbook'], ['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio']],
  hook: { label: 'First or last?', title: 'Where is the comma?',
    pic: '/pics/core-c45-b5-ch11.webp', alt: 'Two boys read the old 1904 logbook',
    pair: [{ text: 'When the fog came<b>,</b> we rang the bell.' }, { text: 'We rang the bell when the fog came.' }], point: 'The clause first: a comma. Last: no comma.',
    lines: ['When the fog came, we rang the bell.', 'We rang the bell when the fog came.'] },
  hookb: P('Which one needs a comma?', '', ['If it rains we stay in.', 'We stay in if it rains.', 'We stay in.'], 0, 'The if clause is first: a comma after it.', { pay: 'Yes!' }),
  warm: [
    P('Which word fits?', S('We swam ___ the water was cold. (a surprise)'), ['although', 'because', 'if'], 0, 'A surprise: <b>although</b>.'),
    T('Reb Shimon smiled when the boys came in.', ['when', 'the', 'boys', 'came', 'in'], TD, '<b>when the boys came in</b> cannot stand alone.')
  ],
  teach: [
    { label: 'clause first', title: 'The clause comes first.', text: 'When the fog came, we rang the bell.',
      steps: [['<b>When the fog came</b> comes first.', [0, 1, 2, 3], 'hA'],
        ['A comma after it.', [4], 'hB']],
      end: 'A clause with when, if, after, before or because first: a comma after it.' },
    { label: 'clause last', title: 'The clause comes last.', text: 'We rang the bell when the fog came.',
      steps: [['<b>when the fog came</b> comes last.', [4, 5, 6, 7], 'hA'],
        ['No comma before it.', [3, 4], 'hB']],
      end: 'It comes last: no comma.' },
    { label: 'move it', title: 'Move it to the front.', vs: 'We ate after Reb Shimon lit the candles.', text: 'After Reb Shimon lit the candles, we ate.',
      steps: [['The clause moved to the front.', [0, 1, 2, 3, 4, 5], 'hA'],
        ['Now it needs a comma.', [6], 'hB']],
      end: 'Same words. First: a comma. Last: no comma.' }
  ],
  we: [
    So(NC, NB, [['When the bell rang we ran.', 0], ['We ran when the bell rang.', 1], ['If it rains we stay in.', 0], ['We stay in if it rains.', 1]], 'The clause first: a comma. Last: no comma.', { hint: 'Where is the joining word: first or in the middle?' }),
    T('After the storm ended, we slept.', ['After', 'the', 'storm', 'ended'], TD, '<b>After the storm ended</b> comes first, so a comma after it.', { hint: 'Start at the joining word.' }),
    W('Who is right?', 'Where does the comma go?<br><b>If the sea is calm we will sail.</b>', ['Avrumi', 'If the sea is calm, we will sail.<br>After the first clause.'], ['Binyamin', 'If, the sea is calm we will sail.<br>After the joining word.'], 0, 'The if clause is first: a comma after it.', { c: ['Yehuda', 'If the sea is calm we will sail.<br>No comma at all.'], hint: 'Where does the if clause end?', pay: 'Avrumi got it!' }),
    B('When the boat came, we cheered.', CM, 'The when clause is first: a comma after it.', [], { show: S('When the boat came we cheered.'), hint: 'Put it where the first clause ends.' })
  ],
  levels: ['Level 1: comma or not?', 'Level 2: add the comma', 'Level 3: move it'],
  L1: [
    So(NC, NB, [['Before we ate we washed.', 0], ['We washed before we ate.', 1], ['After the rain stopped we went out.', 0], ['We went out after the rain stopped.', 1]], 'The clause first: a comma. Last: no comma.'),
    F(FN, ['When we ate we sang.', 'We sang when we ate.', 'If it snows we sled.', 'Before we left we packed.', 'We packed before we left.'], ['When we ate we sang.', 'If it snows we sled.', 'Before we left we packed.'], 'The clause first: a comma after it.'),
    T('When the lamp turned, we cheered.', ['When', 'the', 'lamp', 'turned'], TD, '<b>When the lamp turned</b> is first, so a comma after it.'),
    P(CR, '', ['If you call, we will come.', 'If you call we, will come.', 'If, you call we will come.'], 0, 'After the if clause.'),
    P('Which word starts the clause?', S('We stay in if it rains.'), ['if', 'we', 'stay'], 0, '<b>if</b> starts the clause. It is last, so no comma.'),
    T('Because the bell was loud, Cody woke up.', ['Because', 'the', 'bell', 'was', 'loud'], TD, '<b>Because the bell was loud</b> is first, so a comma after it.')
  ],
  L2: [
    B('If the fog lifts, we will sail.', CM, 'The if clause is first: a comma after it.', [], { show: S('If the fog lifts we will sail.') }),
    B('Before we slept, we davened.', CM, 'The before clause is first: a comma after it.', [], { show: S('Before we slept we davened.') }),
    So(NC, NB, [['When Zeidy came we stood up.', 0], ['We stood up when Zeidy came.', 1], ['If the boat is late we wait.', 0], ['We wait if the boat is late.', 1]], 'The clause first: a comma. Last: no comma.'),
    B('After Cody waved, the boat left.', CM, 'The after clause is first: a comma after it.', [], { show: S('After Cody waved the boat left.') })
  ],
  L3: [
    B('After Reb Shimon lit the candles, we ate.', MOVE, 'First: <b>After Reb Shimon lit the candles,</b>', [], { show: S('We ate after Reb Shimon lit the candles.') }),
    B('When the bell rang, the boys ran.', MOVE, 'First: <b>When the bell rang,</b>', [], { show: S('The boys ran when the bell rang.') }),
    B('If it rains, we will stay inside.', MOVE, 'First: <b>If it rains,</b>', [], { show: S('We will stay inside if it rains.') }),
    B('Before the sun set, we climbed down.', MOVE, 'First: <b>Before the sun set,</b>', [], { show: S('We climbed down before the sun set.') })
  ],
  big: { label: 'Fix the logbook page', pic: '/pics/core-c45-b5-ch11.webp', alt: 'Two boys read the old 1904 logbook',
    lines: ['<b>Yehuda\'s logbook page, first try:</b>', 'When the fog came we rang the bell. We ate, after the storm ended. If the light flashes we answer. We slept, when the sun came up.'],
    steps: [
      B('When the fog came, we rang the bell.', FIX, 'The when clause is first: a comma after it.', [], { from: 'When the fog came we rang the bell.', to: '*', pay: 'Page fixed!' }),
      B('We ate after the storm ended.', FIX, 'The clause is last: no comma.', [','], { from: 'We ate, after the storm ended.', to: '*' }),
      B('If the light flashes, we answer.', FIX, 'The if clause is first: a comma after it.', [], { from: 'If the light flashes we answer.', to: '*' }),
      B('We slept when the sun came up.', FIX, 'The clause is last: no comma.', [','], { from: 'We slept, when the sun came up.', to: '*' }),
      W('Who is right?', 'Which one is right?', ['Yehuda', 'We sang when the meal was over.<br>The clause is last: no comma.'], ['Tzvi Hirsch', 'We sang, when the meal was over.<br>A clause always gets a comma.'], 0, 'The clause is last: no comma.', { c: ['Avrumi', 'We sang when, the meal was over.<br>A comma after when.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>If we hurry we can catch the boat.</b>',
    opts: ['It needs a comma after hurry.', 'It needs a comma after If.', 'Nothing. It is right.'], right: 0,
    why: 'The if clause is first: <b>If we hurry, we can catch the boat.</b>', pay: 'You got it!',
    fix: B('If we hurry, we can catch the boat.', FIX, 'The if clause is first: a comma after it.', []) },
  mixed: [
    P('Which word fits?', S('We stayed inside ___ it was raining. (why)'), ['because', 'although', 'if'], 0, 'Why: <b>because</b>.'),
    P('Which one is a clause?', '', ['the boat came in', 'into the harbor', 'by the old dock'], 0, '<b>boat came</b>: a subject and a verb.'),
    P('Which one has the commas right?', '', ['The bell rang, and we ran.', 'The bell, rang and we ran.', 'The bell rang and, we ran.'], 0, 'Two whole sentences with and: a comma before and.'),
    P('Which one has the commas right?', '', ['Cody, our friend, waved.', 'Cody our, friend, waved.', 'Cody, our friend waved.'], 0, 'A comma on each side of the appositive.')
  ],
  check: [
    So(NC, NB, [['When Cody called we came.', 0], ['We came when Cody called.', 1], ['If the lamp breaks we fix it.', 0], ['We fix the lamp if it breaks.', 1]], 'The clause first: a comma. Last: no comma.'),
    B('When the bell rang, we woke up.', CM, 'The when clause is first: a comma after it.', [], { show: S('When the bell rang we woke up.') }),
    T('If the boat is late, we will wait.', ['If', 'the', 'boat', 'is', 'late'], TD, '<b>If the boat is late</b> is first, so a comma after it.'),
    W('Who is right?', 'Where does the comma go?<br><b>Before we left we thanked Reb Shimon.</b>', ['Tzvi Hirsch', 'Before we left, we thanked Reb Shimon.<br>After the first clause.'], ['Yehuda', 'Before, we left we thanked Reb Shimon.<br>After the joining word.'], 0, 'The before clause is first: a comma after it.', { c: ['Binyamin', 'Before we left we, thanked Reb Shimon.<br>After we.'] }),
    B('After the rain stopped, we went out.', MOVE, 'First: <b>After the rain stopped,</b>', [], { show: S('We went out after the rain stopped.') }),
    F(FN, ['When we sang we clapped.', 'We clapped when we sang.', 'After we ate we rested.', 'If it is cold we wear coats.', 'We rest after we eat.'], ['When we sang we clapped.', 'After we ate we rested.', 'If it is cold we wear coats.'], 'The clause first: a comma after it.'),
    P(CR, '', ['When Zeidy came, we stood up.', 'When Zeidy came we, stood up.', 'When, Zeidy came we stood up.'], 0, 'After the when clause.'),
    B('If the wind is strong, the boat rocks.', CM, 'The if clause is first: a comma after it.', [], { show: S('If the wind is strong the boat rocks.') }),
    B('Before we slept, we talked.', MOVE, 'First: <b>Before we slept,</b>', [], { show: S('We talked before we slept.') }),
    T('When the sun rose, Reb Shimon davened.', ['When', 'the', 'sun', 'rose'], TD, '<b>When the sun rose</b> is first, so a comma after it.'),
    P('Which one is right?', '', ['We sang after we ate.', 'We sang, after we ate.', 'We sang after, we ate.'], 0, 'The clause is last: no comma.'),
    B('We rested when the boat docked.', FIX, 'The clause is last: no comma.', [','], { show: S('We rested, when the boat docked.') })
  ],
  done: { say: 'I can put a comma after a clause!', pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    made: 'Yehuda\'s logbook page', home: 'Say it two ways: When I eat, I ... / I ... when I eat.' }
});
