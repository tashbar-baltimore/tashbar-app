/* v2/app/grammar/g5-52.js: Grammar Level 5, Lesson 52: Adjectives (GRAM.L05.42). Seat GR-B (plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 63. Our own sentences (her rule).
   One step past Level 4, Lesson 25 (adjectives before a noun): what each one tells (what kind, which one, how many), and
   adjectives after is, was, were that still tell about the noun.
   The rules taught (each checked against words that could break them):
   - An adjective tells about a noun: what kind (old, wet), which one (this, that, these, those before a noun), how many (three, many, few).
   - It can come before the noun (the old keeper) or after is, was, were (The keeper was old.).
   Break cases kept out: a, an, the (we call them articles); nouns used as adjectives (the fog bell); this or those standing alone
   (a pronoun: Lesson 34); a word card that is an adjective or another part only by its sentence.
   Two-right test: every "tell it with is" build gives the wrong verb (is or are, was or were) as its decoy; tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Avrumi in the check.
   Builds on: Level 4, Lesson 25: adjectives. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: the boys write the sign for the lighthouse. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TA = 'Tap every adjective.', WT = 'What does it tell?', WB = ['What kind', 'How many', 'Which one'], TELL = 'Tell it with is, are, was or were. Build it.',
  TN = 'Which noun does it tell about?', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-52', code: 'GRAM.L05.42', shufPicks: true,
  skill: 'I can find adjectives.',
  builds: 'Level 4, Lesson 25: adjectives',
  game: { game: 'switch-yard', skill: 'GRAM.L05.42' },
  photos: [['/pics/core-c45-b5-ch5.webp', 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch'], ['/pics/core-c45-b5-cover.webp', 'A screwpile lighthouse in a stormy bay at night']],
  hook: { label: 'Tell more', title: 'Which one tells more?',
    pic: '/pics/core-c45-b5-ch5.webp', alt: 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch',
    pair: [{ text: 'The keeper climbed the stairs.' }, { text: 'The <b>old</b> keeper climbed the <b>steep</b> stairs.' }], point: 'Adjectives tell about a noun.',
    lines: ['The keeper climbed the stairs.', 'The old keeper climbed the steep stairs.'] },
  hookb: P(TN, S('The steep stairs went up.'), ['stairs', 'went', 'up'], 0, '<b>steep</b> tells about the <b>stairs</b>.', { pay: 'Yes!' }),
  warm: [
    So('Does it need a comma?', ['Needs a comma', 'No comma'], [['When the bell rang we ran.', 0], ['We ran when the bell rang.', 1], ['If it rains we stay in.', 0], ['We stay in if it rains.', 1]], 'The clause first: a comma. Last: no comma.'),
    P('Which word fits?', S('We will sail ___ the sea is calm. (it must happen first)'), ['if', 'although', 'because'], 0, 'It must happen first: <b>if</b>.')
  ],
  teach: [
    { label: 'what kind', title: 'An <em>adjective</em>', text: 'The old keeper climbed the steep stairs.',
      steps: [['<b>old</b> tells about the keeper.', [1, 2], 'hA'],
        ['<b>steep</b> tells about the stairs.', [5, 6], 'hB']],
      end: 'An adjective tells about a noun: what kind.' },
    { label: 'how many, which one', title: 'How many? Which one?', text: 'Three boys climbed that tower.',
      steps: [['<b>Three</b> tells how many boys.', [0, 1], 'hA'],
        ['<b>that</b> tells which tower.', [3, 4], 'hB']],
      end: 'Adjectives tell what kind, which one, or how many.' },
    { label: 'after is', title: 'After is or was', text: 'The sea was calm. The lamp is bright.',
      steps: [['<b>calm</b> tells about the sea.', [1, 3], 'hA'],
        ['It comes after <b>was</b>.', [2], 'hB'],
        ['<b>bright</b> tells about the lamp.', [6, 8], 'hD']],
      end: 'An adjective can come after is, was or were.' }
  ],
  we: [
    T('Two tired boys sat on the wet dock.', ['Two', 'tired', 'wet'], TA, '<b>Two</b> (how many), <b>tired</b> and <b>wet</b> (what kind).', { hint: 'Which words tell about boys and dock?' }),
    So(WT, WB, [['old', 0], ['four', 1], ['this boat', 2], ['wet', 0]], 'What kind: <b>old, wet</b>. How many: <b>four</b>. Which one: <b>this</b> boat.', { hint: 'Say it with a noun: four boats.' }),
    W('Who is right?', 'Which word is an adjective?<br><b>The lamp was bright.</b>', ['Yehuda', 'bright<br>It tells about the lamp.'], ['Tzvi Hirsch', 'was<br>It comes after lamp.'], 0, '<b>bright</b> tells what kind of lamp.', { c: ['Avrumi', 'lamp<br>It is a thing.'], hint: 'Which word tells about the lamp?', pay: 'Yehuda got it!' }),
    B('The sea is calm.', TELL, 'the calm sea: <b>The sea is calm.</b>', ['are'], { show: S('the calm sea'), hint: 'Start with The sea.' })
  ],
  levels: ['Level 1: find them', 'Level 2: what they tell', 'Level 3: tell it with is'],
  L1: [
    T('Many gulls flew over the gray rocks.', ['Many', 'gray'], TA, '<b>Many</b> (how many), <b>gray</b> (what kind).'),
    T('The lamp was bright and warm.', ['bright', 'warm'], TA, '<b>bright</b> and <b>warm</b> tell about the lamp.'),
    F(TA, ['old', 'boat', 'three', 'sing', 'shiny'], ['old', 'three', 'shiny'], 'Adjectives: <b>old, three, shiny</b>.'),
    P(WT, S('A <b>huge</b> wave hit the dock.'), ['what kind', 'how many', 'which one'], 0, '<b>huge</b> tells what kind of wave.'),
    T('Those boys found five shells.', ['Those', 'five'], TA, '<b>Those</b> (which one), <b>five</b> (how many).')
  ],
  L2: [
    So(WT, WB, [['tall', 0], ['few', 1], ['that tower', 2], ['six', 1]], 'What kind: <b>tall</b>. How many: <b>few, six</b>. Which one: <b>that</b> tower.'),
    T('The night was dark and cold.', ['dark', 'cold'], TA, '<b>dark</b> and <b>cold</b> tell about the night.'),
    So(WT, WB, [['these shells', 2], ['seven', 1], ['shiny', 0], ['many', 1]], 'What kind: <b>shiny</b>. How many: <b>seven, many</b>. Which one: <b>these</b> shells.'),
    P(WT, S('We saw <b>three</b> ships.'), ['how many', 'what kind', 'which one'], 0, '<b>three</b> tells how many.'),
    T('Reb Shimon is kind and wise.', ['kind', 'wise'], TA, '<b>kind</b> and <b>wise</b> tell about Reb Shimon.')
  ],
  L3: [
    B('The lamp is bright.', TELL, 'the bright lamp: <b>The lamp is bright.</b>', ['are'], { show: S('the bright lamp') }),
    B('The stairs were steep.', TELL, 'the steep stairs: <b>The stairs were steep.</b>', ['was'], { show: S('the steep stairs') }),
    B('The boys were tired.', TELL, 'the tired boys: <b>The boys were tired.</b>', ['was'], { show: S('the tired boys') }),
    B('The night was cold.', TELL, 'the cold night: <b>The night was cold.</b>', ['were'], { show: S('the cold night') })
  ],
  big: { label: 'Write the lighthouse sign', pic: '/pics/core-c45-b5-cover.webp', alt: 'A screwpile lighthouse in a stormy bay at night',
    lines: ['<b>Binyamin\'s notes for the lighthouse sign:</b>', 'the tall lighthouse · the old keeper · the bright lamp · the steep stairs'],
    steps: [
      B('The lighthouse is tall.', TELL, '<b>tall</b> tells about the lighthouse.', ['are'], { from: 'the tall lighthouse', to: '*', pay: 'On the sign!' }),
      B('The keeper is old.', TELL, '<b>old</b> tells about the keeper.', ['are'], { from: 'the old keeper', to: '*' }),
      B('The lamp is bright.', TELL, '<b>bright</b> tells about the lamp.', ['are'], { from: 'the bright lamp', to: '*' }),
      B('The stairs are steep.', TELL, '<b>steep</b> tells about the stairs.', ['is'], { from: 'the steep stairs', to: '*' }),
      W('Who is right?', 'How many adjectives?<br><b>The two old boats were red.</b>', ['Binyamin', 'Three.<br>two, old, red.'], ['Yehuda', 'Two.<br>two, old.'], 0, '<b>two</b>, <b>old</b> and <b>red</b> tell about the boats.', { c: ['Avrumi', 'Four.<br>two, old, boats, red.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>The boat red rocked.</b>',
    opts: ['Red goes before boat: the red boat.', 'Red needs a capital.', 'Nothing. It is right.'], right: 0,
    why: 'An adjective goes before the noun, or after is: <b>The red boat rocked.</b>', pay: 'Sharp!',
    fix: B('The red boat rocked.', FIX, '<b>red</b> goes before the noun.', []) },
  mixed: [
    P('Which one has the comma right?', '', ['When the fog came, we waited.', 'When the fog came we, waited.', 'When, the fog came we waited.'], 0, 'The when clause is first: a comma after it.'),
    P('Which word fits?', S('We swam ___ the water was cold. (a surprise)'), ['although', 'because', 'if'], 0, 'A surprise: <b>although</b>.'),
    P('Which one is a phrase?', '', ['on the steep stairs', 'we climbed the stairs', 'the stairs were steep'], 0, 'No subject and verb: a <b>phrase</b>.'),
    P('Which one has the commas right?', '', ['Reb Shimon, the keeper, smiled.', 'Reb Shimon the keeper, smiled.', 'Reb Shimon, the keeper smiled.'], 0, 'A comma on each side of the appositive.')
  ],
  check: [
    T('Six small boats sailed past.', ['Six', 'small'], TA, '<b>Six</b> (how many), <b>small</b> (what kind).'),
    So(WT, WB, [['wet', 0], ['ten', 1], ['that rope', 2], ['brave', 0]], 'What kind: <b>wet, brave</b>. How many: <b>ten</b>. Which one: <b>that</b> rope.'),
    B('The dock was wet.', TELL, 'the wet dock: <b>The dock was wet.</b>', ['were'], { show: S('the wet dock') }),
    W('Who is right?', 'Which word is an adjective?<br><b>The crew was brave.</b>', ['Avrumi', 'brave<br>It tells about the crew.'], ['Binyamin', 'crew<br>It is a group.'], 0, '<b>brave</b> tells what kind of crew.', { c: ['Tzvi Hirsch', 'was<br>It comes after crew.'] }),
    T('The fog was thick and gray.', ['thick', 'gray'], TA, '<b>thick</b> and <b>gray</b> tell about the fog.'),
    F(TA, ['gentle', 'sea', 'four', 'rang', 'tall'], ['gentle', 'four', 'tall'], 'Adjectives: <b>gentle, four, tall</b>.'),
    B('The ropes were long.', TELL, 'the long ropes: <b>The ropes were long.</b>', ['was'], { show: S('the long ropes') }),
    P(WT, S('We climbed <b>that</b> tower.'), ['which one', 'how many', 'what kind'], 0, '<b>that</b> tells which tower.'),
    T('Those two boys were cold.', ['Those', 'two', 'cold'], TA, '<b>Those</b> (which one), <b>two</b> (how many), <b>cold</b> (what kind).'),
    B('The bell is loud.', TELL, 'the loud bell: <b>The bell is loud.</b>', ['are'], { show: S('the loud bell') }),
    P(TN, S('The sky was dark.'), ['sky', 'was', 'dark'], 0, '<b>dark</b> tells about the <b>sky</b>.'),
    So(WT, WB, [['this lamp', 2], ['many', 1], ['soft', 0]], 'What kind: <b>soft</b>. How many: <b>many</b>. Which one: <b>this</b> lamp.')
  ],
  done: { say: 'I can find adjectives!', pic: '/pics/core-c45-b5-ch5.webp', alt: 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch',
    made: 'The lighthouse sign', home: 'Tell about your house with two adjectives: My house is ...' }
});
