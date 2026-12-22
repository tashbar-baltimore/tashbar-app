/* v2/app/grammar/g4-5.js: Grammar Level 4, Lesson 5: Complex sentences (GRAM.L04.05). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against sentences that could break them):
   - A complex sentence is a sentence plus a part that cannot stand alone. That part has a subject and a verb, and it starts with a word
     like because, if, when, after, before, until or while ("Other words like it", not a closed list).
   - If that part comes first, put a comma after it. If it comes last, most of the time there is no comma ("most of the time": although-parts often take one).
   - Compound (Lesson 4): two parts that can each stand alone. Complex: one part cannot.
   Compound-or-complex items show a comma in BOTH kinds (the complex part comes first), so the comma never gives the answer (MISTAKES 32).
   Every part he finds has a subject and a verb (no "before dinner" phrases). Joining-word items offer two words, and the wrong one
   makes no sense in the sentence (never two words that both fit). Built sentences start both orders with a small word, so alt orders can be built.
   Builds on: Level 4, Lesson 4: compound sentences. Engine: gr-unit.js. Story: Lost on the Ridge Trail (B2), the campfire at the end. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var WD = 'Which word fits?';
var CC = 'What kind of sentence is it?', CX = ['simple', 'compound', 'complex'];
var PART = 'Tap the part that cannot stand alone.';
var ALONE = ['A sentence', 'Cannot stand alone'];
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Because the trail was dark, the boys stayed put.":["The boys stayed put because the trail was dark."],"When the drone beeped, Dovid looked up.":["Dovid looked up when the drone beeped."],"When the rain stopped, the stars came out.":["The stars came out when the rain stopped."],"Because the fog was thick, the drone flew low.":["The drone flew low because the fog was thick."],"Because the rock was wet, Tzvi Hirsch slipped.":["Tzvi Hirsch slipped because the rock was wet."]},
  id: 'gr-g4-5', shufPicks: true, code: 'GRAM.L04.05',
  skill: 'I can write complex sentences with because, when, if and until.',
  builds: 'Level 4, Lesson 4: compound sentences',
  game: { game: 'switch-yard', skill: 'GRAM.L04.05' },
  alt: {
    'The boys stayed put because the trail was dark.': ['Because the trail was dark, the boys stayed put.'],
    'The boys waved when the drone flew over.': ['When the drone flew over, the boys waved.'],
    'The boys cheered when Scout came.': ['When Scout came, the boys cheered.'],
    'The dog barked because he found the cap.': ['Because he found the cap, the dog barked.']
  },
  photos: [['/pics/core-c45-b2-ch10.webp', 'The story told at the campfire'], ['/pics/core-c45-b2-ch5.webp', 'Night under the rock ledge, stars above'], ['/pics/core-c45-b2-ch8-wide.webp', 'Scout licks Tzvi Hirsch; the ranger arrives']],
  hook: { label: 'The campfire story', title: 'Why did they stay?',
    pic: '/pics/core-c45-b2-ch10.webp', alt: 'At the campfire Tzvi Hirsch tells the story; the ranger holds up the red cap',
    pair: [{ text: 'We stayed put.' }, { text: 'We stayed put <b>because it was dark</b>.' }], point: 'The because part tells why. It cannot stand alone.',
    lines: ['At the campfire, Reb Akiva asks why.', 'Tzvi Hirsch says, <b>We stayed put because it was dark.</b>', 'One part tells <b>why</b>.', 'Today: <b>complex</b> sentences.'] },
  hookb: P('Is this a whole sentence?', '<b>because it was dark</b>', ['Yes, it is a whole sentence.', 'No, it is not done.', 'It is a question.'], 1, 'Because it was dark ... Then what? It <b>cannot stand alone</b>.', { pay: 'Not done!', keep: true }),
  warm: [
    P('Which joining word fits?', '<b>Do you want to sing, ___ do you want to rest?</b>', ['but', 'or', 'because'], 1, 'It asks him to choose. Use <b>or</b>.'),
    P('Which one has the comma right?', '', ['The fire crackled and, the boys sang.', 'The fire crackled, and the boys sang.', 'The fire, crackled and the boys sang.'], 1, 'Two sentences: the comma goes before <b>and</b>.')
  ],
  teach: [
    { label: 'a part that cannot stand alone', title: 'A part that <em>cannot stand alone</em>.', text: 'The boys stayed put because the trail was dark.',
      steps: [['<b>The boys stayed put</b> can stand alone. It is a sentence.', [0, 1, 2, 3], 'hA'],
        ['<b>Because the trail was dark</b> has a subject and a verb. But say it alone: it is not done!', [4, 5, 6, 7, 8], 'hB'],
        ['Together they make a <b>complex sentence</b>.', [0, 1, 2, 3, 4, 5, 6, 7, 8], 'hD']],
      end: 'A complex sentence: a sentence plus a part that cannot stand alone.' },
    { label: 'the words that start it', title: 'Watch for the <em>starting word</em>.', text: 'When thunder boomed, Avrumi ducked.',
      steps: [['<b>When</b> starts the part that cannot stand alone.', [0], 'hD'],
        ['Other words like it: <b>because, if, after, before, until, while</b>.', [0, 1, 2], 'hB'],
        ['<b>Avrumi ducked</b> can stand alone.', [4, 5], 'hA']],
      end: 'because, if, when, after, before, until, while' },
    { label: 'where the comma goes', title: 'Where does the <em>comma</em> go?', text: 'When thunder boomed, Avrumi ducked. Avrumi ducked when thunder boomed.',
      steps: [['The <b>when</b> part comes first. Put a comma after it.', [0, 1, 2, 3], 'hB'],
        ['The <b>when</b> part comes last. Most of the time, no comma.', [9, 10, 11], 'hB'],
        ['Both sentences say the same thing.', []]],
      end: 'Does that part come first? Put a comma after it.' }
  ],
  we: [
    T('Because the map was wet, Avrumi drew a new one.', ['Because', 'the', 'map', 'was', 'wet'], PART, 'It cannot stand alone: <b>Because the map was wet</b>. It ends at the comma.', { hint: 'Start at Because. Stop at the comma.' }),
    W('Which one is a complex sentence?', '', ['Avrumi', 'The rain fell all night, and the boys waited.'], ['Binyamin', 'Until the rain stopped, the boys waited.'], 1, '<b>Until the rain stopped</b> cannot stand alone. The other is two whole sentences: compound.', { c: ['Yehuda', 'The rain fell all night.'], hint: 'Can both parts stand alone?', pay: 'Complex!' }),
    P(WD, '<b>Stay under the ledge ___ the storm passes.</b>', ['because', 'until', 'if'], 1, 'Stay there up to the time the storm passes: <b>until</b>.', { hint: 'Say the sentence with each word.' }),
    P('Which one has the comma right?', '', ['If we stay together we will be safe.', 'If we stay together, we will be safe.', 'If, we stay together we will be safe.'], 1, 'The if part comes first, so the comma goes after it: <b>together,</b>', { hint: 'Find where the if part ends.' })
  ],
  levels: ['Level 1: find the part', 'Level 2: pick the starting word', 'Level 3: join them, add the comma'],
  L1: [
    T('After the rain stopped, Scout found their tracks.', ['After', 'the', 'rain', 'stopped'], PART, 'It cannot stand alone: <b>After the rain stopped</b>.'),
    T('Avrumi drew a map while Tzvi Hirsch held the light.', ['while', 'Tzvi', 'Hirsch', 'held', 'the', 'light'], PART, 'It cannot stand alone: <b>while Tzvi Hirsch held the light</b>.'),
    T('Hikers are safe if they stay together.', ['if', 'they', 'stay', 'together'], PART, 'It cannot stand alone: <b>if they stay together</b>.'),
    So('Can it stand alone?', ALONE, [['the boys waited', 0], ['until the boys waited', 1], ['when the drone flew over', 1], ['the drone flew over', 0]], 'Sentences: <b>the boys waited, the drone flew over</b>. Not done: <b>until ..., when ...</b>'),
    T('Tzvi Hirsch slipped on the steep wet rock because it rained.', ['because', 'it', 'rained'], PART, '<b>Because it rained</b> is not done by itself.'),
    T('Before the sun rose, Avrumi woke up.', ['Before', 'the', 'sun', 'rose'], PART, '<b>Before the sun rose</b> is not done by itself.')
  ],
  L2: [
    P(WD, '<b>Tzvi Hirsch slid down the hill ___ he chased his cap.</b>', ['until', 'because', 'without'], 1, 'Why did he slide? He chased his cap: <b>because</b>.'),
    P(WD, '<b>We will be safe ___ we stay together.</b>', ['if', 'until', 'but'], 0, 'Safe, but only if we stay together: <b>if</b>.'),
    P(WD, '<b>The map tore ___ it was soaking wet.</b>', ['because', 'until', 'without'], 0, 'Why did it tear? It was wet: <b>because</b>.'),
    P(WD, '<b>Dovid shouted with joy ___ he saw the arrow.</b>', ['but', 'when', 'unless'], 1, 'At the time he saw it: <b>when</b>. <b>But</b> makes no sense here.'),
    P(WD, '<b>Wait here ___ the ranger comes.</b>', ['until', 'but', 'because'], 0, 'Wait up to the time he comes: <b>until</b>. <b>But</b> makes no sense here.'),
    P(WD, '<b>The boys whispered ___ Avrumi drew a new map.</b>', ['if', 'while', 'unless'], 1, 'At the same time: <b>while</b>.')
  ],
  L3: [
    B('Because the trail was dark, the boys stayed put.', 'Move the because part to the front.', 'The because part comes first, so a comma goes after it.', [], { show: '<p class="spsent">The boys stayed put because the trail was dark.</p>' }),
    B('When the drone beeped, Dovid looked up.', 'Move the when part to the front.', 'The when part comes first, so a comma goes after it.', [], { show: '<p class="spsent">Dovid looked up when the drone beeped.</p>' }),
    B('The dog barked because he found the cap.', 'Join them with because.', 'Why did he bark? <b>Because he found the cap</b>.', [','], { show: '<p class="spsent">The dog barked. He found the cap.</p>' }),
    P('Which one has the comma right?', '', ['After the boys ate they, packed up.', 'After, the boys ate they packed up.', 'After the boys ate, they packed up.'], 2, 'The after part comes first, so the comma goes after it: <b>ate,</b>'),
    P(CC, '<b>The rain stopped at dawn.</b>', CX, 0, 'One subject and one verb, and no joined part: a <b>simple</b> sentence.', { keep: true }),
    P(CC, '<b>After the rain stopped, the stars came out.</b>', CX, 2, '<b>After the rain stopped</b> cannot stand alone: <b>complex</b>.', { keep: true })
  ],
  big: { label: 'Fix the campfire story', pic: '/pics/core-c45-b2-ch5.webp', alt: 'Night under the rock ledge; the boys look up at the Big Dipper',
    lines: ['<b>The campfire story:</b>', 'The boys stayed put. The trail was dark. The rain stopped. The stars came out. The drone flew over. The boys waved.'],
    steps: [
      P('Which word joins these two?', '<b>The boys stayed put. The trail was dark.</b>', ['or', 'because', 'but'], 1, 'The dark trail is why they stayed: <b>because</b>.', { pay: 'Because!' }),
      B('The boys stayed put because the trail was dark.', 'Join them with because.', 'One part tells why. Either order is right; a because part first needs a comma.', [','], { from: 'The boys stayed put. The trail was dark.', to: '*' }),
      B('When the rain stopped, the stars came out.', 'Join them. Start with When.', 'The when part comes first, so a comma goes after it.', [], { from: 'The rain stopped. The stars came out.', to: 'When the rain stopped, the stars came out.' }),
      B('The boys waved when the drone flew over.', 'Join them with when.', 'One part tells when. Either order is right; a when part first needs a comma.', [','], { from: 'The drone flew over. The boys waved.', to: '*' }),
      B('The boys cheered when Scout came.', 'Add a complex sentence for the end.', 'One part cannot stand alone: <b>when Scout came</b>. Either order is right.', [','], { to: '*', show: '<p class="spsent">The boys cheered. Scout came. Join them with when.</p>' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Because the fog was thick the drone flew low.</b>',
    opts: ['It needs a comma after Because.', 'Nothing is wrong.', 'It needs a comma after thick.'], right: 2,
    why: 'The because part comes first. Put a comma where it ends: <b>thick,</b>', pay: 'Comma!',
    fix: B('Because the fog was thick, the drone flew low.', 'Fix it. Build it.', 'A comma after the because part: <b>thick,</b>', []) },
  mixed: [
    P('Which joining word fits?', '<b>The ledge was dry, ___ the trail was wet.</b>', ['but', 'or', 'so'], 0, 'Dry, yet wet: something different. Use <b>but</b>.'),
    P('What is compound here?', '<b>The ranger and Scout walked back.</b>', ['the subject', 'the predicate', 'nothing'], 0, 'Two subjects share one verb: a compound <b>subject</b>.'),
    P('What is the simple subject?', '<b>The long cold night ended.</b>', ['cold', 'night', 'ended'], 1, 'What ended? The <b>night</b>.')
  ],
  check: [
    T('Until the sun rose, Avrumi kept watch.', ['Until', 'the', 'sun', 'rose'], PART, 'It cannot stand alone: <b>Until the sun rose</b>.'),
    T('Scout wagged his tail when he saw the boys.', ['when', 'he', 'saw', 'the', 'boys'], PART, 'It cannot stand alone: <b>when he saw the boys</b>.'),
    P(WD, '<b>The boys were hungry ___ they had not eaten.</b>', ['because', 'until', 'without'], 0, 'Why were they hungry? They had not eaten: <b>because</b>.'),
    P(WD, '<b>Blow the whistle three times ___ you are lost.</b>', ['until', 'if', 'but'], 1, 'Only when you are lost: <b>if</b>.'),
    P('Which one has the comma right?', '', ['While Avrumi slept, Tzvi Hirsch kept watch.', 'While Avrumi slept Tzvi Hirsch, kept watch.', 'While, Avrumi slept Tzvi Hirsch kept watch.'], 0, 'The while part comes first, so the comma goes after it: <b>slept,</b>'),
    P(CC, '<b>Avrumi slept, and Tzvi Hirsch kept watch.</b>', CX, 1, 'Both parts can stand alone: <b>compound</b>.', { keep: true }),
    P(CC, '<b>While Tzvi Hirsch kept watch, Avrumi slept.</b>', CX, 2, '<b>While Tzvi Hirsch kept watch</b> cannot stand alone: <b>complex</b>.', { keep: true }),
    B('Because the rock was wet, Tzvi Hirsch slipped.', 'Move the because part to the front.', 'The because part comes first, so a comma goes after it.', [], { show: '<p class="spsent">Tzvi Hirsch slipped because the rock was wet.</p>' }),
    So('Can it stand alone?', ALONE, [['the rain stopped', 0], ['after the rain stopped', 1], ['if the dog barks', 1], ['the dog barks', 0]], 'Sentences: <b>the rain stopped, the dog barks</b>. Not done: <b>after ..., if ...</b>'),
    W('Which one is a complex sentence?', '', ['Yehuda', 'Until Scout came, we waited.'], ['Binyamin', 'We waited, and Scout came.'], 0, '<b>Until Scout came</b> cannot stand alone: complex. The other is two whole sentences.', { c: ['Avrumi', 'We waited for Scout.'] }),
    T('Avrumi cheered when the drone landed.', ['when', 'the', 'drone', 'landed'], PART, '<b>When the drone landed</b> is not done by itself.'),
    P(WD, '<b>Pack your poncho ___ it rains.</b>', ['if', 'until', 'but'], 0, 'You need it only if it rains: <b>if</b>.')
  ],
  done: { say: 'I can write complex sentences!', pic: '/pics/core-c45-b2-ch8-wide.webp', alt: 'Scout the search dog licks Tzvi Hirsch while Ranger Morales arrives',
    made: 'The campfire story, joined', home: 'Tell what you did today. Use because.' }
});
