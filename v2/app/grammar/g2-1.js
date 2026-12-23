/* v2/app/grammar/g2-1.js: Grammar Grade 2, Lesson 1: Sentences and fragments.
   SOURCE: skill and order from her grammar books (Grade 3 book lesson 1 "Sentences and Sentence Fragments"; her Grade 2 book opens the same way). Our own sentences (her rule).
   Builds on: Grade 1: a sentence starts with a capital and ends with a period. Engine: gr-unit.js. Story: Shmuli and Eli's rainy sukkah. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var SF = ['Sentence', 'Fragment'], WM = ['who (the naming part)', 'what happened (the telling part)', 'Nothing is missing. It is a sentence.'];   /* a third choice longer than both: the right one is never just the longest (MISTAKES 7c) */
GRU({
  id: 'gr-g2-1', code: 'GRAM.L02.01',
  skill: 'I can tell a sentence from a fragment.',
  builds: 'Level 1: a capital to start, a period to stop',
  photos: [['/pics/g1-sukkah-p1.webp', 'Shmuli and Eli hold up a long paper chain'], ['/pics/g1-sukkah-p3.webp', 'Shmuli, Eli and Abba run through the rain with a box'], ['/pics/g1-sukkah-p6.webp', 'Shmuli and Eli point at a rainbow over the sukkah']],
  hook: { label: 'The sukkah note', title: 'Sentence or not?',
    pic: '/pics/g1-sukkah-p2.webp', alt: 'Shmuli stands on a step stool and hangs a paper chain in the sukkah',
    pair: [{ text: 'Hung the paper chain.' }, { text: '<b>Shmuli</b> hung the paper chain.' }], point: 'A sentence tells who and what happened. The first one does not tell who.',
    lines: ['Shmuli wrote: <b>Hung the paper chain.</b>', 'Who hung it? The note does not say!', 'Today: what makes a <b>sentence</b>.'] },
  hookb: P('Which one tells who and what?', '', ['Hung the paper chain.', 'Shmuli hung the paper chain.', 'Shmuli and the paper chain.'], 1, '<b>Shmuli</b> tells who. <b>hung the paper chain</b> tells what he did.', { pay: 'Now we know who did it!' }),
  warm: [
    T('eli and shmuli ran in the rain.', ['eli', 'shmuli'], 'Tap the words that need a capital.', 'A sentence starts with a capital: <b>Eli</b>. A name gets one too: <b>Shmuli</b>.'),
    B('Abba made soup.', 'Build it. Start with the capital.', 'Capital first, period last: <b>Abba made soup.</b>')
  ],
  teach: [
    { label: 'a whole idea', title: 'A sentence tells a <em>whole</em> idea.', text: 'Shmuli hung the paper chain.',
      steps: [['<b>Who?</b> Shmuli. That is the <b>naming part</b>.', [0], 'hA'], ['<b>What did he do?</b> Hung the paper chain. That is the <b>telling part</b>.', [1, 2, 3, 4], 'hB'], ['It has both parts. It is a sentence!', []]],
      end: 'Naming part + telling part = a sentence.' },
    { label: 'start and stop', title: 'A sentence has a <em>start</em> and a <em>stop</em>.', text: 'Eli held the box.',
      steps: [['It starts with a capital letter: <b>E</b>li.', [0], 'hA'], ['It ends with an end mark. Here, a period.', [4], 'hB'], ['The end mark says: stop, the idea is done.', []]],
      end: 'Capital to start. End mark to stop.' },
    { label: 'a fragment', title: 'Some word groups are <em>not</em> sentences.', text: 'Ran in the rain.',
      steps: [['What happened? Ran in the rain.', [0, 1, 2, 3], 'hB'], ['Who ran? It does not say!', []], ['No naming part. It is a <b>fragment</b>, a broken piece.', []]],
      end: 'A fragment is missing a part. A sentence has both.' }
  ],
  we: [
    So('Sort: sentence or fragment?', SF, [['Eli got wet.', 0], ['The big sukkah.', 1], ['Abba made soup.', 0], ['Ran to the door.', 1]], 'Sentences: <b>Eli got wet. Abba made soup.</b> Fragments miss a part: <b>The big sukkah. Ran to the door.</b>', { hint: 'Ask: who? What did he do?' }),
    W('Is it a sentence? Who\'s right?', '<b>Shmuli and Eli.</b>', ['Dovid', 'It is a sentence.'], ['Avi', 'It is a fragment.'], 1, '<b>Shmuli and Eli</b> tells who. It does not say what they did. It is a fragment.', { hint: 'Look for both parts.', pay: 'Avi looked for both parts!' }),
    B('Shmuli hung the chain.', 'Add who did it. Build the sentence.', 'Who? <b>Shmuli</b>. What did he do? <b>hung the chain</b>.', [], { show: '<p class="spsent">Fragment: <s>hung the chain.</s></p>', hint: 'Start with who did it.' }),
    T('Shmuli and Eli ran out.', ['ran', 'out'], 'Tap what they did.', 'What did they do? <b>ran out</b>. That is the telling part.', { hint: 'Ask: what did they do? Tap every word that tells it.' })
  ],
  levels: ['Level 1: sentence or fragment?', 'Level 2: what is missing?', 'Level 3: make it whole'],
  L1: [
    So('Sort: sentence or fragment?', SF, [['The chairs got wet.', 0], ['Under the table.', 1], ['Zeidy came to eat.', 0], ['A bowl of soup.', 1]], 'Sentences: <b>The chairs got wet. Zeidy came to eat.</b> The others miss a part.'),
    So('Sort: sentence or fragment?', SF, [['Eli laughed.', 0], ['Jumped in a puddle.', 1], ['The rain stopped.', 0], ['My little brother.', 1]], 'Sentences: <b>Eli laughed. The rain stopped.</b> The others miss a part.'),
    P('Which one is a sentence?', '', ['The wet chairs in the sukkah.', 'The chairs got wet.', 'Got wet in the rain.'], 1, '<b>The chairs</b> (who) <b>got wet</b> (what happened). Both parts!'),
    P('Which one is a fragment?', '', ['Eli hid under the table.', 'Under the table.', 'The cat sat on the bench.'], 1, '<b>Under the table.</b> Who? What happened? It does not say.'),
    GR.find('Tap every sentence.', ['Zeidy came to eat.', 'Shmuli and Abba.', 'The sukkah shook.', 'Under the wet roof.', 'A big blue bowl.'], ['Zeidy came to eat.', 'The sukkah shook.'], 'Both parts: <b>Zeidy came to eat. The sukkah shook.</b> The others miss a part.'),
    GR.find('Tap every fragment.', ['Shmuli and Abba.', 'Eli hung a chain.', 'Ran to the sukkah.', 'The wind blew.', 'Abba sat down.'], ['Shmuli and Abba.', 'Ran to the sukkah.'], 'Fragments miss a part: <b>Shmuli and Abba.</b> (what did they do?) <b>Ran to the sukkah.</b> (who ran?)')
  ],
  L2: [
    P('What is missing?', '<b>Fell on the roof.</b>', WM, 0, 'What fell on the roof? It does not say who. The naming part is missing.'),
    P('What is missing?', '<b>The little boys.</b>', WM, 1, 'What did the little boys do? The telling part is missing.'),
    T('My big brother hung the lights.', ['My', 'big', 'brother'], 'Tap who did it.', 'Who hung the lights? <b>My big brother</b>.'),
    T('Eli shook the wet chairs.', ['shook', 'the', 'wet', 'chairs'], 'Tap what he did.', 'What did Eli do? <b>shook the wet chairs</b>.'),
    P('What is missing?', '<b>Eli ate soup in the sukkah.</b>', WM, 2, '<b>Eli</b> tells who. <b>ate soup in the sukkah</b> tells what he did. Nothing is missing.'),
    P('What is missing?', '<b>Zeidy and Shmuli.</b>', WM, 1, 'What did they do? It does not say. The telling part is missing.')
  ],
  L3: [
    B('Eli shook the wet chairs.', 'Fix the fragment. Build the sentence.', 'Add who: <b>Eli shook the wet chairs.</b>', ['shake'], { show: '<p class="spsent">Fragment: <s>Shook the wet chairs.</s></p>' }),
    B('The rain stopped.', 'Fix the fragment. Build the sentence.', 'Add what happened: <b>The rain stopped.</b>', ['rains'], { show: '<p class="spsent">Fragment: <s>The rain.</s></p>' }),
    B('Abba carried the pot.', 'Fix the fragment. Build the sentence.', 'Add who: <b>Abba carried the pot.</b>', ['pots'], { show: '<p class="spsent">Fragment: <s>Carried the pot.</s></p>' }),
    B('Shmuli saw a rainbow.', 'Fix the fragment. Build the sentence.', 'Add what he did: <b>Shmuli saw a rainbow.</b>', ['see'], { show: '<p class="spsent">Fragment: <s>Shmuli.</s></p>' }),
    B('The boys ran inside.', 'Fix the fragment. Build the sentence.', 'Add who: <b>The boys ran inside.</b>', ['run'], { show: '<p class="spsent">Fragment: <s>Ran inside.</s></p>' }),
    B('Zeidy ate the challah.', 'Fix the fragment. Build the sentence.', 'Add what he did: <b>Zeidy ate the challah.</b>', ['eat'], { show: '<p class="spsent">Fragment: <s>Zeidy and the challah.</s></p>' })
  ],
  big: { label: 'Fix Eli\'s note',
    pic: '/pics/g1-sukkah-p5.webp', alt: 'Shmuli and Eli lean on the table and look out at the rain',
    lines: ['<b>Eli\'s note:</b>', 'We made a chain. Hung it up. The rain. Abba came in. Wet boots. we ate soup'],
    steps: [
      { kind: 'findall', say: 'Tap every fragment in Eli\'s note.', cards: ['We made a chain.', 'Hung it up.', 'The rain.', 'Abba came in.', 'Wet boots.', 'we ate soup'], find: ['Hung it up.', 'The rain.', 'Wet boots.'], why: '<b>Hung it up.</b> has no who. <b>The rain.</b> and <b>Wet boots.</b> have no what happened.', pay: 'You found all three fragments!' },
      B('Shmuli hung it up.', 'Who hung it? Build the sentence.', 'Add who: <b>Shmuli hung it up.</b>', ['hang'], { from: 'Hung it up.', to: 'Shmuli hung it up.', show: '<p class="spsent">Eli wrote: <s>Hung it up.</s></p>' }),
      B('The rain came down.', 'What did the rain do? Build it.', 'Add what happened: <b>The rain came down.</b>', ['come'], { from: 'The rain.', to: 'The rain came down.', show: '<p class="spsent">Eli wrote: <s>The rain.</s></p>' }),
      B('Abba took off his wet boots.', 'What did Abba do? Build it.', 'Add who and what he did: <b>Abba took off his wet boots.</b>', ['take'], { from: 'Wet boots.', to: 'Abba took off his wet boots.', show: '<p class="spsent">Eli wrote: <s>Wet boots.</s></p>' }),
      B('We ate soup.', 'Fix the start and the stop.', 'Capital to start: <b>We</b>. A period to stop: <b>soup.</b>', ['we'], { low: false, from: 'we ate soup', to: 'We ate soup.', show: '<p class="spsent">Eli wrote: <s>we ate soup</s></p>' }),
      B('The rain stopped.', 'Add your own last line. Make a sentence.', 'Tell what, and what happened: <b>The rain stopped.</b> or <b>The wind stopped.</b>', ['wind'], { alt: ['The wind stopped.'], to: '*', show: '<p class="spsent">Use some of the words. Tell who or what, and what happened.</p>' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid says this is a sentence. Why is it not?', wrote: 'Dovid wrote: <b>The paper chain.</b>',
    opts: ['It has no telling part.', 'It needs a question mark.', 'It is too short.'], right: 0,
    why: '<b>The paper chain</b> tells what thing. It does not say what happened. No telling part.', pay: 'Every sentence needs a telling part!',
    fix: B('The paper chain fell down.', 'Add a telling part. Build it.', 'What happened? <b>The paper chain fell down.</b>', ['falls']) },
  mixed: [
    T('i saw zeidy in shul.', ['i', 'zeidy'], 'Tap the words that need a capital.', '<b>I</b> is always a capital. A name too: <b>Zeidy</b>.'),
    GR.find('Tap every line that is written right.', ['Eli got wet.', 'eli got wet.', 'The rain stopped.', 'the soup is hot.', 'Abba made soup'], ['Eli got wet.', 'The rain stopped.'], 'A capital to start and a period to stop: <b>Eli got wet. The rain stopped.</b> The others miss a capital or a period.'),
    So('Sort: does it need a capital?', ['Needs a capital', 'No capital'], [['Eli', 0], ['sukkah', 1], ['Zeidy', 0], ['soup', 1]], 'Names get capitals: <b>Eli, Zeidy</b>.'),
    B('I helped Abba.', 'Build it. Start with the capital.', '<b>I</b> is a capital. <b>Abba</b> is a name. A period to stop.')
  ],
  check: [
    So('Sort: sentence or fragment?', SF, [['The sukkah got wet.', 0], ['Over the fence.', 1], ['Eli smiled.', 0], ['Two wet boys.', 1]], 'Sentences: <b>The sukkah got wet. Eli smiled.</b>'),
    P('What is missing?', '<b>Abba lifted the pot.</b>', WM, 2, '<b>Abba</b> (who) <b>lifted the pot</b> (what he did). Nothing is missing.'),
    P('What is missing?', '<b>Hung the lights.</b>', WM, 0, 'Who hung the lights? The naming part is missing.'),
    B('Eli found his hat.', 'Fix the fragment. Build the sentence.', '<b>Eli found his hat.</b>', ['find'], { show: '<p class="spsent">Fragment: <s>Found his hat.</s></p>' }),
    T('The tired boys went to sleep.', ['went', 'to', 'sleep'], 'Tap what they did.', 'What did they do? <b>went to sleep</b>.'),
    W('Is it a sentence? Who\'s right?', '<b>Zeidy sang.</b>', ['Chaim', 'A sentence. It tells who and what.'], ['Naftali', 'A fragment. It is too short.'], 0, '<b>Zeidy</b> (who) <b>sang</b> (what he did). Two words, both parts!', { c: ['Avi', 'A fragment. It has no who.'] }),
    So('Sort: sentence or fragment?', SF, [['Shmuli ran fast.', 0], ['In the big puddle.', 1], ['The sun came out.', 0], ['A wet paper chain.', 1]], 'Sentences: <b>Shmuli ran fast. The sun came out.</b>'),
    P('Which one is a fragment?', '', ['We ate in the sukkah.', 'The soup was hot.', 'Ate in the sukkah.'], 2, '<b>Ate in the sukkah.</b> Who ate? It does not say.'),
    P('What is missing?', '<b>My cousin Avi.</b>', WM, 1, 'What did Avi do? The telling part is missing.'),
    B('The wind blew hard.', 'Fix the fragment. Build the sentence.', '<b>The wind blew hard.</b>', ['blow'], { show: '<p class="spsent">Fragment: <s>The wind.</s></p>' }),
    T('Zeidy and Eli washed the cups.', ['Zeidy', 'and', 'Eli'], 'Tap who did it.', 'Who washed the cups? <b>Zeidy and Eli</b>.'),
    W('Is it a sentence? Who\'s right?', '<b>Under the wet roof.</b>', ['Shmuli', 'A sentence. It tells where.'], ['Eli', 'A fragment. No who, no what happened.'], 1, 'Who? What happened? It does not say. A fragment.', { c: ['Dovid', 'A sentence. It ends with a period.'] })
  ],
  done: { say: 'I can tell a sentence from a fragment!', pic: '/pics/g1-sukkah-p7.webp', alt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah',
    made: 'The lines you fixed in Eli\'s note', home: 'Say one sentence about your day. Tell who, and what he did.' }
});
