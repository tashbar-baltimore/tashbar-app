/* v2/app/grammar/g6-3.js: Grammar Level 6, Lesson 3: Compound subjects, predicates and sentences (GRAM.L06.03). Seat 3L4.
   GR6-FIX (2026-12-22, S1): 'What does it have?' rows are sorts (three lines into the three kinds); 'Which one is right?' comma rows are
   builds with a spare comma tile (he decides if it needs one).
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the Chanukah concert).
   The rules taught, each checked against words that could break it:
   - A compound subject is two or more subjects joined by and or or, sharing one predicate. Breaker: 'We thanked Ezra and
     Akiva.' (and joins objects, not subjects): no 'What does it have?' item has and anywhere but the part it names.
     Verb agreement with or waits for GRAM.L06.33: every or item uses a past verb or will, so agreement never decides it.
   - A compound predicate is two or more predicates with one subject.
   - A compound sentence is two sentences joined by a comma and a joining word (and, but, or, so).
   - The comma: with two predicates, no comma before and; with two sentences, a comma before and. Breakers: three predicates
     in a list take commas (sang, clapped, and smiled): never shown; very short sentences joined without a comma ('It
     rained and we left.'): the grade-book rule is taught, and no item asks him to judge such a line as right.
   TWO-RIGHT TEST: no item has both a compound subject and a compound predicate, or a compound subject inside a compound
   sentence, so 'What does it have?' has one answer; every 'Which one is right?' has one comma placement that is right;
   every join build that can be built the other way round has that order in alt (MISTAKES 65).
   Builds on: Level 6, Lesson 2 (fixing run-ons with a comma and and, but, so). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find, So = GR.sort;
var SORTC = 'Sort each one: what does it have?', CB = ['Compound subject', 'Compound predicate', 'Compound sentence'];
var HAS = 'What does it have?';
var C3 = ['a compound subject', 'a compound predicate', 'a compound sentence'];
var RIGHT = 'Which one is right?';
var JS = 'Join the subjects with and.';
var JP = 'Join the predicates with and.';
var JA = 'Join them with a comma and and.';
var JB = 'Join them with a comma and but.';
var V2 = 'Tap the 2 verbs.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-3', code: 'GRAM.L06.03', per: 5,
  skill: 'I can build compound subjects, predicates and sentences.',
  builds: 'Level 6, Lesson 2: fragments and run-ons',
  game: { game: 'switch-yard', skill: 'GRAM.L06.03' },
  alt: {   /* the other order of every join (MISTAKES 65) */
    'Ezra and Akiva set up the chairs.': ['Akiva and Ezra set up the chairs.'],
    'Yisroel listened and took notes.': ['Yisroel took notes and listened.'],
    'The choir sang, and the fathers clapped.': ['The fathers clapped, and the choir sang.'],
    'The lights dimmed, but the menorah glowed.': ['The menorah glowed, but the lights dimmed.'],
    'Donuts and latkes sat on the table.': ['Latkes and donuts sat on the table.'],
    'The boys bowed and walked off the stage.': ['The boys walked off the stage and bowed.'],
    'The choir sang three songs and lit up the stage.': ['The choir lit up the stage and sang three songs.'],
    'Ezra and Akiva sang the last song.': ['Akiva and Ezra sang the last song.'],
    'The fathers clapped and smiled.': ['The fathers smiled and clapped.'],
    'The lights dimmed, and the menorah glowed.': ['The menorah glowed, and the lights dimmed.'],
    'The boys bowed, and the fathers cheered.': ['The boys bowed, and the fathers clapped.', 'The fathers cheered, and the boys bowed.', 'The fathers clapped, and the boys bowed.', 'The fathers bowed, and the boys cheered.', 'The fathers bowed, and the boys clapped.', 'The boys cheered, and the fathers bowed.', 'The boys clapped, and the fathers bowed.', 'The boys cheered, and the fathers clapped.', 'The boys clapped, and the fathers cheered.', 'The fathers cheered, and the boys clapped.', 'The fathers clapped, and the boys cheered.'],   /* his own line: every compound sentence the tiles can make */
    'The boys sang and clapped.': ['The boys clapped and sang.'],
    'Ezra and Menachem folded the programs.': ['Menachem and Ezra folded the programs.'],
    'The menorah glowed, but the hall was dark.': ['The hall was dark, but the menorah glowed.'],
    'The fathers stood and cheered.': ['The fathers cheered and stood.'] },
  photos: [['/pics/lang-mech7-choir-concert.webp', 'A boys\' choir sings at the Chanukah concert while fathers clap'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy marks the newsletter page with a red pen']],
  hook: { label: 'Compound parts', title: 'Two boys, one <em>song</em>',
    pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at the Chanukah concert while fathers clap',
    pair: [{ text: 'Ezra sang. Akiva sang.' }, { text: '<b>Ezra and Akiva</b> sang.' }],
    point: 'Number 2 joins the two subjects with <b>and</b>. It has a <b>compound subject</b>.',
    lines: ['Ezra sang. Akiva sang.', 'Ezra and Akiva sang.'] },
  hookb: P(HAS, '<b>Yisroel and Menachem sang.</b>', C3, 0, 'Two subjects share one verb: a <b>compound subject</b>.', { pay: 'Compound subject!' }),
  warm: [
    P('What is it?', '<b>The doors opened, the boys came in.</b>', ['a sentence', 'a fragment', 'a run-on'], 2, 'Two sentences with only a comma: a <b>run-on</b>.'),
    P('Which fix is right?', '<b>The hall was full we stood in the back.</b>', ['The hall was full, we stood in the back.', 'The hall was full, so we stood in the back.', 'The hall was full so, we stood in the back.'], 1, 'A comma and <b>so</b>: <b>The hall was full, so we stood in the back.</b>')
  ],
  teach: [
    { label: 'compound subject', title: 'A compound <em>subject</em>', text: 'Ezra and Yisroel sang in the choir.',
      steps: [['Who sang? <b>Ezra</b> and <b>Yisroel</b>.', [0, 2], 'hA'], ['They share one predicate: <b>sang in the choir</b>.', [3, 4, 5, 6], 'hB']],
      end: 'A compound subject is two or more subjects joined by and or or. They share one predicate.' },
    { label: 'compound predicate', title: 'A compound <em>predicate</em>', text: 'The fathers clapped and smiled.',
      steps: [['Who did it? <b>The fathers</b>: one subject.', [0, 1], 'hA'], ['What did they do? <b>Clapped</b> and <b>smiled</b>.', [2, 4], 'hB']],
      end: 'A compound predicate is two or more predicates that share one subject.' },
    { label: 'compound sentence', title: 'A compound <em>sentence</em>', text: 'The choir sang, and the fathers clapped.',
      steps: [['<b>The choir sang</b> is a sentence.', [0, 1, 2], 'hA'], ['<b>The fathers clapped</b> is a sentence too.', [5, 6, 7], 'hB'], ['A comma and <b>and</b> join them.', [3, 4], 'hD']],
      end: 'A compound sentence is two sentences joined by a comma and a joining word: and, but, or, so.' },
    { label: 'comma or no comma', title: 'Comma or <em>no comma</em>?', vs: 'The choir sang, and the fathers clapped.', text: 'The choir sang and clapped.',
      steps: [['After <b>and</b>, is there a new subject? No.', [3], 'hA'], ['One subject, two predicates. So there is no comma.', [2, 4], 'hB']],
      end: 'Two predicates: no comma before and. Two sentences: a comma before and.' }
  ],
  we: [
    P(HAS, '<b>Ezra and Yisroel sang the last song.</b>', C3, 0, 'Two subjects share one predicate: a <b>compound subject</b>.', { hint: 'Who sang? Count them.' }),
    T('The fathers clapped and smiled.', ['clapped', 'smiled'], V2, 'Two verbs, one subject: <b>clapped</b> and <b>smiled</b>.', { hint: 'What did the fathers do?' }),
    P(RIGHT, '', ['The lights went out, and the menorah glowed.', 'The lights went out and, the menorah glowed.', 'The lights, went out and the menorah glowed.'], 0, 'Two sentences: the comma comes before <b>and</b>.', { hint: 'Two sentences need a comma before and.' }),
    W('Who is right?', '<b>The boys sang and clapped.</b> Does it need a comma?', ['Avrumi', 'Yes. And always takes a comma.'], ['Yehuda', 'No. One subject has two predicates.'], 1, 'One subject, two predicates: <b>no comma</b>.', { c: ['Binyamin', 'Yes. It is two sentences.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: which compound?', 'Level 2: comma or no comma', 'Level 3: join them'],
  L1: [
    So(SORTC, CB, [['Ezra and Yisroel sang in the choir.', 0], ['The fathers clapped and smiled.', 1], ['The choir sang, and the fathers clapped.', 2]], 'Two subjects: a compound subject. Two predicates: a compound predicate. Two sentences joined: a compound sentence.'),
    So(SORTC, CB, [['The boys or their fathers will carry the chairs.', 0], ['Yisroel took notes and drew the stage.', 1], ['The song ended, but nobody moved.', 2]], 'Two subjects joined by <b>or</b>. One subject, two predicates. Two sentences joined by a comma and <b>but</b>.'),
    So(SORTC, CB, [['Akiva and Ezra lit the candles.', 0], ['The fathers stood and sang.', 1], ['The lights went out, so the boys waited.', 2]], 'Two subjects share <b>lit</b>. One subject, two verbs. Two sentences joined by a comma and <b>so</b>.'),
    P(HAS, '<b>Ezra and Yisroel sang in the choir.</b>', C3, 0, 'Two subjects, one predicate: a <b>compound subject</b>.'),
    P(HAS, '<b>The song ended, but nobody moved.</b>', C3, 2, 'Two sentences joined by a comma and <b>but</b>: a <b>compound sentence</b>.'),
    T('Ezra and Yisroel sang in the front row.', ['Ezra', 'Yisroel'], 'Tap the 2 simple subjects.', 'Who sang? <b>Ezra</b> and <b>Yisroel</b>.')
  ],
  L2: [
    B('The boys sang and swayed.', 'Build it. Use a comma only if it needs one.', 'One subject, two predicates: <b>no comma</b>.', [','], { show: S('The boys sang. The boys swayed.'), alt: ['The boys swayed and sang.'] }),
    P(RIGHT, '', ['The choir bowed, and the fathers cheered.', 'The choir bowed and, the fathers cheered.', 'The choir, bowed and the fathers cheered.'], 0, 'Two sentences: the comma comes before <b>and</b>.'),
    T('The boys sang and swayed.', ['sang', 'swayed'], V2, 'One subject, two verbs: <b>sang</b> and <b>swayed</b>.'),
    F('Tap every line that needs a comma.', ['The boys sang and the fathers clapped.', 'The boys sang and clapped.', 'It was late but nobody left.', 'Ezra and Akiva sang.'], ['The boys sang and the fathers clapped.', 'It was late but nobody left.'], 'Two sentences need a comma before the joining word. The other two are not two sentences, so they need no comma.'),
    P(HAS, '<b>Akiva set up chairs and handed out programs.</b>', C3, 1, 'One subject, two predicates: a <b>compound predicate</b>.'),
    P(HAS, '<b>The menorah glowed, and the boys sang.</b>', C3, 2, 'Two sentences joined: a <b>compound sentence</b>.'),
    B('Ezra and Akiva sang.', 'Build it. Use a comma only if it needs one.', 'Two subjects joined by <b>and</b>: no comma.', [','], { show: S('Ezra sang. Akiva sang.'), alt: ['Akiva and Ezra sang.'] })
  ],
  L3: [
    B('Ezra and Akiva set up the chairs.', JS, 'Two subjects share one predicate.', [','], { show: S('Ezra set up the chairs. Akiva set up the chairs.') }),
    B('Yisroel listened and took notes.', JP, 'One subject, two predicates, no comma.', [','], { show: S('Yisroel listened. Yisroel took notes.') }),
    B('The choir sang, and the fathers clapped.', JA, 'Two sentences: a comma and <b>and</b>.', [], { show: S('The choir sang. The fathers clapped.') }),
    B('The lights dimmed, but the menorah glowed.', JB, 'Two sentences: a comma and <b>but</b>.', [], { show: S('The lights dimmed. The menorah glowed.') }),
    B('Donuts and latkes sat on the table.', JS, 'Two subjects share one predicate.', [','], { show: S('Donuts sat on the table. Latkes sat on the table.') }),
    B('The boys bowed and walked off the stage.', JP, 'One subject, two predicates, no comma.', [','], { show: S('The boys bowed. The boys walked off the stage.') })
  ],
  big: { label: 'Fix the concert report', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at the Chanukah concert while fathers clap',
    lines: ['<b>Yisroel\'s concert report:</b>', 'The choir sang three songs. The choir lit up the stage. Ezra sang the last song. Akiva sang the last song. The fathers clapped, and smiled. The lights dimmed the menorah glowed.'],
    steps: [
      B('The choir sang three songs and lit up the stage.', 'Join them. One subject, two predicates.', 'One subject, two predicates, no comma.', [','], { from: 'The choir sang three songs. The choir lit up the stage.', to: 'The choir sang three songs and lit up the stage.' }),
      B('Ezra and Akiva sang the last song.', JS, 'Two subjects share one predicate.', [','], { from: 'Ezra sang the last song. Akiva sang the last song.', to: 'Ezra and Akiva sang the last song.' }),
      B('The fathers clapped and smiled.', 'Fix the comma.', 'One subject, two predicates: <b>no comma</b>.', [','], { from: 'The fathers clapped, and smiled.', to: 'The fathers clapped and smiled.' }),
      B('The lights dimmed, and the menorah glowed.', 'Fix the run-on. Use a comma and and.', 'Two sentences: a comma and <b>and</b>.', [], { from: 'The lights dimmed the menorah glowed.', to: 'The lights dimmed, and the menorah glowed.' }),
      B('The boys bowed, and the fathers cheered.', 'Add a compound sentence. Pick cheered or clapped.', 'Two sentences: a comma and <b>and</b>.', ['clapped'], { to: '*', show: S('The boys bowed, and the fathers ___. (Pick cheered or clapped.)') })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>The boys sang, and clapped.</b>',
    opts: ['One subject, two predicates: no comma.', 'It needs a comma after and too.', 'Nothing is wrong with it.'], right: 0,
    why: 'One subject has two predicates, so no comma: <b>The boys sang and clapped.</b>', pay: 'No comma!',
    fix: B('The boys sang and clapped.', 'Fix it. Build it.', 'One subject, two predicates: <b>no comma</b>.', [',']) },
  mixed: [
    P('Which one is a fragment?', '', ['Because the hall was dark.', 'The hall was dark.', 'Turn on the lights.'], 0, '<b>Because the hall was dark</b> needs more.'),
    P('Which word is the simple subject?', '<b>The boys in the choir bowed.</b>', ['boys', 'choir', 'bowed'], 0, 'Who bowed? The <b>boys</b>.'),
    P('Which one is a command?', '', ['Ezra asked us to bow.', 'Bow to the fathers.', 'The boys bowed.'], 1, 'It tells you to do something: <b>Bow to the fathers.</b>')
  ],
  check: [
    P(HAS, '<b>Donuts and latkes sat on the table.</b>', C3, 0, 'Two subjects, one predicate: a <b>compound subject</b>.'),
    So(SORTC, CB, [['Rabbi Rosen lit the menorah and smiled.', 1], ['Donuts and latkes sat on the table.', 0], ['The lights dimmed, and the boys walked on stage.', 2]], 'One subject, two predicates. Two subjects share one predicate. Two sentences joined by a comma and <b>and</b>.'),
    P(HAS, '<b>The lights dimmed, and the boys walked on stage.</b>', C3, 2, 'Two sentences joined: a <b>compound sentence</b>.'),
    P(HAS, '<b>Ezra or Akiva will hand out the songs.</b>', C3, 0, 'Two subjects joined by <b>or</b>: a <b>compound subject</b>.'),
    T('Yisroel listened and wrote.', ['listened', 'wrote'], V2, 'One subject, two verbs: <b>listened</b> and <b>wrote</b>.'),
    P(RIGHT, '', ['The boys sang, and the fathers clapped.', 'The boys sang and, the fathers clapped.', 'The boys, sang and the fathers clapped.'], 0, 'Two sentences: the comma comes before <b>and</b>.'),
    B('The fathers smiled and clapped.', 'Build it. Use a comma only if it needs one.', 'One subject, two predicates: <b>no comma</b>.', [','], { show: S('The fathers smiled. The fathers clapped.'), alt: ['The fathers clapped and smiled.'] }),
    B('Ezra and Menachem folded the programs.', JS, 'Two subjects share one predicate.', [','], { show: S('Ezra folded the programs. Menachem folded the programs.') }),
    B('The menorah glowed, but the hall was dark.', JB, 'Two sentences: a comma and <b>but</b>.', [], { show: S('The menorah glowed. The hall was dark.') }),
    W('Who is right?', '<b>Ezra and Akiva sang.</b> What does it have?', ['Avrumi', 'A compound predicate. It has and in it.'], ['Yehuda', 'A compound sentence. Two names are joined.'], 2, 'Two subjects share one verb: a <b>compound subject</b>. One verb, so no compound predicate. No second sentence, so no compound sentence.', { c: ['Binyamin', 'A compound subject. Two boys share sang.'] }),
    F('Tap every compound sentence.', ['The boys sang, and the fathers clapped.', 'The boys sang and clapped.', 'It was late, but nobody left.', 'Ezra and Akiva sang.', 'The lights dimmed, so the hall grew quiet.'], ['The boys sang, and the fathers clapped.', 'It was late, but nobody left.', 'The lights dimmed, so the hall grew quiet.'], 'Each joins two sentences with a comma and <b>and</b>, <b>but</b> or <b>so</b>.'),
    B('The fathers stood and cheered.', JP, 'One subject, two predicates, no comma.', [','], { show: S('The fathers stood. The fathers cheered.') })
  ],
  done: { say: 'I can build compound subjects, predicates and sentences!', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy marks the newsletter page with a red pen',
    made: 'Yisroel\'s concert report, fixed', home: 'Join two things you did today with and.' }
});
