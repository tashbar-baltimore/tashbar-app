/* v2/app/grammar/g3-9.js: Grammar Level 3, Lesson 9: Complete sentences and fragments (going deeper).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 11, Complete Sentences and Fragments). Our own sentences.
   The rules taught: a sentence needs a subject (who or what) and a predicate (what happened). A fragment is missing one.
   A fragment often belongs to the sentence next to it: Hop hid. In the hay. -> Hop hid in the hay. Fix it by joining, or by adding the missing part.
   Kept out (MISTAKES): no because/when fragments (a later level); every card and choice shows its real end mark and capital as it was written,
   so marks never tell sentence from fragment (both have them); joins never add a word, so the fix is the join itself.
   Builds on: Level 3, Lessons 7-8 (subjects) and Level 3, Lesson 1. Engine: gr-unit.js. Story: Zeidy's barn party (g1-barn pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var SF = ['A whole sentence', 'A fragment'], SF2 = ['a sentence', 'a fragment', 'a question'];
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var WF = 'Which part is the fragment?', JN = 'Join the fragment to its sentence. Build it.';
GRU({
  id: 'gr-g3-9', code: 'GRAM.L03.07', game: { game: 'switch-yard', skill: 'GRAM.L03.07' },
  alt: { 'We laughed all night.': ['We sang all night.', 'We played all night.'] },
  skill: 'I can fix a fragment by joining it to a sentence.',
  builds: 'Level 3, Lesson 8: multiword subjects',
  photos: [['/pics/g1-barn-p1.webp', 'Zeidy ties a string of lights to a tree while a donkey in a party hat looks on'], ['/pics/g1-barn-p6.webp', 'Shmuli and Eli kneel in the hay as Zeidy holds up a lantern by a mother goat and her baby'], ['/pics/g1-barn-p4.webp', 'Zeidy points into the open barn while Shmuli and Eli look nervous']],
  hook: { label: 'A broken note', title: 'A piece <em>broke off</em>',
    pic: '/pics/g1-barn-p6.webp', alt: 'Shmuli and Eli kneel in the hay with wide eyes as Zeidy holds up a lantern by a mother goat and her new baby',
    pair: [{ text: '<b>We saw a baby goat. In the hay.</b>' }, { text: '<b>We saw a baby goat in the hay.</b>' }], point: '"In the hay" is a fragment. Join it to the sentence next to it.',
    lines: ['<b>We saw a baby goat. In the hay.</b>', 'In the hay. Who? What happened?', 'It broke off the sentence before it.'] },
  hookb: P('How can Eli fix it?', sh('We saw a baby goat. In the hay.'), ['Join them: We saw a baby goat in the hay.', 'Take away the first sentence. Keep In the hay.', 'Add a question mark after hay.'], 0, 'In the hay belongs to the sentence before it. Join them.', { pay: 'Fixed!' }),
  warm: [
    T('The happy little goat jumped.', ['The', 'happy', 'little', 'goat'], 'Tap every word of the whole subject.', 'Who jumped? <b>The happy little goat</b>.'),
    P('Which is the subject?', sh('Abba and Zeidy laughed.'), ['laughed', 'Abba and Zeidy', 'and Zeidy laughed'], 1, 'Who laughed? <b>Abba and Zeidy</b>.')
  ],
  teach: [
    { label: 'what it needs', title: 'A sentence needs <em>two</em> parts.', text: 'The baby goat slept.',
      steps: [['Who or what? The baby goat. The subject.', [0, 1, 2], 'hA'], ['What happened? Slept. The predicate.', [3], 'hB'], ['It has both parts. A whole sentence.', []]],
      end: 'A whole sentence tells who or what, and what happened.' },
    { label: 'a fragment', title: 'A <em>fragment</em> is missing a part.', text: 'Hop hid. In the hay.',
      steps: [['Hop hid. Who? Hop. What happened? Hid. A sentence.', [0, 1], 'hA'], ['In the hay. Who? What happened? It does not say.', [3, 4, 5], 'hB'], ['In the hay is a fragment.', [3, 4, 5], 'hB']],
      end: 'A fragment is missing who or what happened.' },
    { label: 'join it', title: 'Join it to the sentence <em>next to it</em>.', text: 'Hop hid in the hay.',
      steps: [['Where did Hop hide? In the hay.', [2, 3, 4], 'hB'], ['So it belongs with Hop hid.', [0, 1], 'hA'], ['Take away the period in the middle. Now it is one sentence.', []]],
      end: 'A fragment often belongs to the sentence next to it. Join them.' }
  ],
  we: [
    P(WF, sh('Zeidy hung the lights. On the tree.'), ['Zeidy hung the lights.', 'On the tree.', 'Both are whole.'], 1, 'On the tree. Who? What happened? It does not say. A fragment.', { hint: 'Which part does not tell who?' }),
    B('Zeidy hung the lights on the tree.', JN, 'Join them: <b>Zeidy hung the lights on the tree.</b>', ['.'], { show: sh('Zeidy hung the lights. On the tree.'), hint: 'Where did he hang them?' }),
    W('Sentence or fragment? Who\'s right?', sh('Ran to the barn.'), ['Avi', 'A fragment. It does not say who ran.'], ['Dovid', 'A sentence. It tells us what happened at the barn.'], 0, 'Who ran? It does not say. It is a fragment.', { hint: 'Who ran?', pay: 'Avi is right!' }),
    So('Sort them.', SF, [['The donkey ate.', 0], ['With his hat on.', 1], ['After the party.', 1], ['Abba waved.', 0]], 'A whole sentence tells who and what happened: <b>The donkey ate. Abba waved.</b>', { hint: 'Who? What happened?' })
  ],
  levels: ['Level 1: find the fragment', 'Level 2: join it', 'Level 3: fix the note'],
  L1: [
    P(WF, sh('We ate sweet yellow corn. At the table.'), ['We ate sweet yellow corn.', 'At the table.', 'Both are whole.'], 1, 'At the table. Who? What happened? It does not say.'),
    P(WF, sh('Up the path. We ran as fast as we could.'), ['Up the path.', 'We ran as fast as we could.', 'Both are whole.'], 0, 'Up the path. Who? What happened? It does not say.'),
    P(WF, sh('The two little goats slept. Their mother sat by them.'), ['The two little goats slept.', 'Their mother sat by them.', 'Both are whole.'], 2, 'Each part tells who and what happened. Both are whole sentences.'),
    P('What is it?', sh('With jam on top.'), SF2, 1, 'Who? What happened? It does not say. A fragment.'),
    P('What is it?', sh('Did the lantern swing?'), SF2, 2, 'It asks something. It ends with a question mark: a question.'),
    So('Sort them.', SF, [['Under the table.', 1], ['Hop hid.', 0], ['The lights blinked.', 0], ['By the old gate.', 1]], 'Fragments do not tell who and what happened: <b>Under the table. By the old gate.</b>'),
    So('Sort them.', SF, [['After lunch.', 1], ['The rooster crowed.', 0], ['Ran to the barn.', 1], ['Zeidy fed the hens.', 0]], 'Fragments miss who or what happened: <b>After lunch. Ran to the barn.</b>', { hint: 'Does it say who? Does it say what happened?' }),
    So('Sort them.', SF2, [['Can we pet the goat?', 2], ['In the tall grass.', 1], ['The calf mooed.', 0], ['Where is Hop?', 2], ['Over the fence.', 1]], 'Questions end with ?: <b>Can we pet the goat? Where is Hop?</b> Fragments: <b>In the tall grass. Over the fence.</b>', { hint: 'Does it ask? Does it say who and what happened?' })
  ],
  L2: [
    B('The donkey stood by the gate.', JN, 'Join them: <b>The donkey stood by the gate.</b>', ['.'], { show: sh('The donkey stood. By the gate.') }),
    B('Shmuli petted the goat with care.', JN, 'Join them: <b>Shmuli petted the goat with care.</b>', ['.'], { show: sh('Shmuli petted the goat. With care.') }),
    P('Which fixes it?', sh('Eli climbed. Up the hay.'), ['Eli climbed. Up, the hay.', 'Eli climbed up the hay.', 'Eli. Climbed up the hay.'], 1, 'Join them: <b>Eli climbed up the hay.</b>'),
    B('We went home in the morning.', JN, 'Join them: <b>We went home in the morning.</b>', ['.'], { show: sh('We went home. In the morning.') }),
    P('Which fixes it?', sh('Zeidy rested. After the party.'), ['Zeidy rested after the party.', 'Zeidy. Rested after the party.', 'Zeidy rested. After, the party.'], 0, 'Join them: <b>Zeidy rested after the party.</b>'),
    W('How do we fix it? Who\'s right?', sh('The baby goat drank. From her mother.'), ['Naftali', 'Take away From her mother. Keep the rest.'], ['Chaim', 'Join them into one sentence.'], 1, 'From her mother belongs with the baby goat drank: <b>The baby goat drank from her mother.</b>', { c: ['Avi', 'Keep both parts. Two parts are fine.'] })
  ],
  L3: [
    P('Which part is a fragment?', sh('We came to the farm. On Sunday. Zeidy met us.'), ['We came to the farm.', 'Zeidy met us.', 'On Sunday.'], 2, 'On Sunday. Who? What happened? It does not say.'),
    B('We came to the farm on Sunday.', JN, 'Join them: <b>We came to the farm on Sunday.</b>', ['.'], { show: sh('We came to the farm. On Sunday.') }),
    P('Which part is a fragment?', sh('Abba sat down at the table. Ate two ears of corn. Then he smiled.'), ['Then he smiled.', 'Ate two ears of corn.', 'Abba sat down at the table.'], 1, 'Ate two ears of corn. Who ate? It does not say.'),
    P('Which fixes it?', sh('Abba sat down. Ate two ears of corn.'), ['Abba sat down and. Ate two ears of corn.', 'Abba sat down and ate two ears of corn.', 'Abba sat. Down ate two ears of corn.'], 1, 'Join them with and: <b>Abba sat down and ate two ears of corn.</b>'),
    B('The moon came up over the barn.', JN, 'Join them: <b>The moon came up over the barn.</b>', ['.'], { show: sh('The moon came up. Over the barn.') }),
    P('Which part is a fragment?', sh('The lights were on. All night long. We had fun.'), ['All night long.', 'The lights were on.', 'We had fun.'], 0, 'All night long. Who? What happened? It does not say.'),
    T('The hens woke up. At dawn. Zeidy fed them.', ['At', 'dawn'], 'Tap the words of the fragment.', '<b>At dawn.</b> Who? What happened? It does not say.', { hint: 'Find the part with no who and no what happened.' }),
    T('We picked apples. Filled two baskets. Abba was proud.', ['Filled', 'two', 'baskets'], 'Tap the words of the fragment.', '<b>Filled two baskets.</b> Who filled them? It does not say.', { hint: 'Find the part with no who.' })
  ],
  big: { label: 'Fix Eli\'s note', pic: '/pics/g1-barn-p4.webp', alt: 'Zeidy winks and points into the open barn while Shmuli and Eli look nervous',
    lines: ['<b>Eli\'s note</b> has pieces that broke off.', 'Join each piece to its sentence.'],
    steps: [
      So('First, sort the parts of Eli\'s note.', SF, [['Zeidy opened the barn.', 0], ['With a big smile.', 1], ['Inside the dark barn.', 1], ['We stood still.', 0]], 'The fragments: <b>With a big smile. Inside the dark barn.</b>', { pay: 'All four!' }),
      B('Zeidy opened the barn with a big smile.', JN, 'Join them: <b>Zeidy opened the barn with a big smile.</b>', ['.'], { from: 'Zeidy opened the barn. With a big smile.', to: 'Zeidy opened the barn with a big smile.', show: sh('Zeidy opened the barn. With a big smile.') }),
      B('We stood still inside the dark barn.', JN, 'Join them: <b>We stood still inside the dark barn.</b>', ['.'], { from: 'We stood still. Inside the dark barn.', to: 'We stood still inside the dark barn.', show: sh('We stood still. Inside the dark barn.') }),
      B('A baby goat slept in the hay.', JN, 'Join them: <b>A baby goat slept in the hay.</b>', ['.'], { from: 'A baby goat slept. In the hay.', to: 'A baby goat slept in the hay.', show: sh('A baby goat slept. In the hay.') }),
      B('We laughed all night.', 'Add a part. Build a sentence.', 'Any of them works: <b>We laughed all night.</b>', ['sang', 'played'], { to: '*', show: sh('All night. (Who? What did they do?)') })
    ] },
  oops: { who: 'Avi', say: 'Avi fixed a fragment. What went wrong?', wrote: 'Avi had: <b>We fed the goats. In the barn.</b><br>He wrote: <b>We fed the goats.</b>',
    opts: ['He threw away a part. He should join them.', 'He needs a question mark.', 'We fed the goats is a fragment.'], right: 0,
    why: 'In the barn tells where. Keep it. Join it: <b>We fed the goats in the barn.</b>', pay: 'Nothing lost!',
    fix: B('We fed the goats in the barn.', JN, 'Join them: <b>We fed the goats in the barn.</b>', ['.'], { show: sh('We fed the goats. In the barn.') }) },
  mixed: [
    P('Which end mark fits?', '<p class="spsent">Eli yells fast:<br><b>Catch the goat___</b></p>', ['.', '?', '!'], 2, 'He yells it fast. A strong command: an exclamation mark.'),
    P('Which is the main word of the subject?', sh('The shiny red wagon rolled.'), ['shiny', 'wagon', 'red'], 1, 'The thing itself is the <b>wagon</b>.'),
    P('Which is the subject?', sh('Is the barn warm?'), ['the barn', 'warm', 'is the barn'], 0, 'Tell it: The barn is warm. The subject is <b>the barn</b>.')
  ],
  check: [
    P(WF, sh('Little Hop ran off fast. Into the corn.'), ['Little Hop ran off fast.', 'Into the corn.', 'Both are whole.'], 1, 'Into the corn. Who? What happened? It does not say.'),
    P('What is it?', sh('Is the big tree near the barn?'), SF2, 2, 'It asks something. It ends with a question mark: a question.'),
    P('What is it?', sh('The hens clucked.'), SF2, 0, 'Who? The hens. What happened? Clucked. A whole sentence.'),
    B('Eli sat on the fence.', JN, 'Join them: <b>Eli sat on the fence.</b>', ['.'], { show: sh('Eli sat. On the fence.') }),
    So('Sort them.', SF, [['The goat yawned.', 0], ['In the warm hay.', 1], ['Before dinner.', 1], ['Zeidy sang.', 0]], 'Fragments do not tell who and what happened: <b>In the warm hay. Before dinner.</b>'),
    P('Which fixes it?', sh('We drank cider. With Zeidy.'), ['We drank cider. With, Zeidy.', 'We drank. Cider with Zeidy.', 'We drank cider with Zeidy.'], 2, 'Join them: <b>We drank cider with Zeidy.</b>'),
    W('Sentence or fragment? Who\'s right?', sh('Fed the hungry hens.'), ['Dovid', 'A sentence. It tells us what happened to the hens.'], ['Avi', 'A fragment. It does not say who fed them.'], 1, 'Who fed them? It does not say. A fragment.', { c: ['Chaim', 'A question. It asks about the hens.'] }),
    P(WF, sh('The moon was big. We walked home.'), ['The moon was big.', 'We walked home.', 'Both are whole.'], 2, 'Each part tells who or what, and what happened. Both are whole.'),
    B('The donkey slept by the door.', JN, 'Join them: <b>The donkey slept by the door.</b>', ['.'], { show: sh('The donkey slept. By the door.') }),
    P('Which part is a fragment?', sh('We packed up our bags. Said goodbye to Zeidy. Then we all left for home.'), ['We packed up our bags.', 'Said goodbye to Zeidy.', 'Then we all left for home.'], 1, 'Said goodbye to Zeidy. Who said it? It does not say.'),
    P('Which fixes it?', sh('Shmuli waved. From the car.'), ['Shmuli waved from the car.', 'Shmuli. Waved from the car.', 'Shmuli waved. From, the car.'], 0, 'Join them: <b>Shmuli waved from the car.</b>'),
    B('Abba drove us home at night.', JN, 'Join them: <b>Abba drove us home at night.</b>', ['.'], { show: sh('Abba drove us home. At night.') })
  ],
  done: { say: 'I can fix fragments!', pic: '/pics/g1-barn-p1.webp', alt: 'Zeidy ties a string of lights to a tree while a donkey in a party hat looks on',
    made: 'Eli\'s note, all joined', home: 'Write two sentences about your day. Check: does each one tell who and what happened?' }
});
