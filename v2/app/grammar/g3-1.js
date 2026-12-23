/* v2/app/grammar/g3-1.js: Grammar Level 3, Lesson 1: Sentences and fragments (deeper than Level 2): find what a fragment is missing, then add it.
   SOURCE: skill and order from her Grade 3 grammar book (lessons 1 and 4, Sentences and Sentence Fragments). Our own sentences (her rule).
   The rule taught: a sentence tells a whole thought. Most sentences have a subject (who or what) and a predicate (what happened).
   ("Most": commands hide their subject, Lesson 4 teaches that.) A fragment is missing one: no subject? add who. No predicate? add what happened.
   Length is not the test: "Hop hid." is a sentence; "The big bowl of sweet batter." is a fragment.
   Builds on: Level 2, Lesson 1 (sentences and fragments) and Lessons 4-5 (subjects, predicates). Engine: gr-unit.js. Story: Shmuli's cake for Zeidy (g1-cake pages).
   Seat 3L2 (Level 3). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var SF = ['Sentence', 'Fragment'], MS = ['Who or what (the subject)', 'What happened (predicate)'], MS3 = ['Who or what (the subject)', 'What happened (predicate)', 'Nothing: it is whole'];
var fr = function (f, q) { return '<p class="spsent">Fragment: <b>' + f + '</b><br>' + q + '</p>'; };
GRU({
  id: 'gr-g3-1', shufPicks: true, code: 'GRAM.L03.01', game: { game: 'switch-yard', skill: 'GRAM.L03.01' },
  alt: { 'Eli and Shmuli laughed.': ['Shmuli and Eli laughed.'], 'Zeidy said it was yummy.': ['Abba said it was yummy.', 'Eli said it was yummy.'] },
  skill: 'I can fix a fragment by adding the missing part.',
  builds: 'Level 2, Lesson 1: sentences and fragments',
  photos: [['/pics/g1-cake-p1.webp', 'Shmuli and Abba pour flour and eggs into a big mixing bowl'], ['/pics/g1-cake-p4.webp', 'Hop leaps toward the cake as Shmuli and Abba look on'], ['/pics/g1-cake-p8.webp', 'Zeidy holds up a piece of the flat cake while everyone laughs']],
  hook: { label: 'The flat cake', title: 'Whole or <em>missing</em>?',
    pic: '/pics/g1-cake-p5.webp', alt: 'Shmuli and Hop stare at a flat cake splattered on the table',
    pair: [{ text: '<b>Hop jumped.</b>' }, { text: '<b>The big flat cake.</b>' }], point: 'Number 1 tells who and what happened: a sentence. Number 2 is missing what happened: a fragment.',
    lines: ['Shmuli wrote a note:', '<b>Jumped on the cake. The big flat cake.</b>', 'Who jumped? What about the cake?', 'Today: fix what is missing.'] },
  hookb: P('Which one tells a whole thought?', '', ['The big bowl of sweet batter.', 'Hop jumped.', 'Into the bowl of batter.'], 1, '<b>Hop jumped.</b> It says who and what happened. Short can be whole!', { pay: 'A whole thought!' }),
  warm: [
    So('Sort: sentence or fragment?', SF, [['Abba got the eggs.', 0], ['A bag of flour.', 1], ['Shmuli smiled.', 0], ['On the top shelf.', 1]], 'Sentences tell a whole thought: <b>Abba got the eggs. Shmuli smiled.</b>'),
    T('The happy baker cracked two eggs.', ['The', 'happy', 'baker'], 'Tap every word of the subject.', 'Who cracked the eggs? <b>The happy baker</b>.')
  ],
  teach: [
    { label: 'two parts', title: 'A sentence tells a <em>whole</em> thought.', text: 'Shmuli stirred the batter.',
      steps: [['Who? <b>Shmuli</b>. That is the subject.', [0], 'hA'], ['What did he do? <b>stirred the batter</b>. That is the predicate.', [1, 2, 3], 'hB'], ['Both parts are here. It is a sentence.', []]],
      end: 'Most sentences need both parts: who, and what happened.' },
    { label: 'no subject', title: 'No subject? Add <em>who</em>.', text: 'Hop jumped on the cake.', vs: 'Jumped on the cake.',
      steps: [['Shmuli wrote sentence 1. Who jumped? It does not say.', []], ['Add the subject: <b>Hop</b>.', [0], 'hA'], ['Now it is a whole thought.', [1, 2, 3, 4], 'hB']],
      end: 'No subject? Add who or what.' },
    { label: 'no predicate', title: 'No predicate? Add <em>what happened</em>.', text: 'The big cake fell flat.', vs: 'The big cake.',
      steps: [['Shmuli wrote sentence 1. What about it? It does not say.', []], ['Keep the subject: <b>The big cake</b>.', [0, 1, 2], 'hA'], ['Add the predicate: <b>fell flat</b>.', [3, 4], 'hB']],
      end: 'No predicate? Add what happened.' }
  ],
  we: [
    P('What is missing?', '<p class="spsent"><b>Licked the frosting.</b></p>', MS3, 0, 'Who licked it? It does not say. Add a subject: <b>Hop licked the frosting.</b>', { hint: 'Ask: who did it?' }),
    W('What does it need? Who\'s right?', '<p class="spsent"><b>The flour on the floor.</b></p>', ['Chaim', 'It needs a subject.'], ['Avi', 'It needs a predicate.'], 1, 'It names a thing: <b>the flour</b>. It does not say what happened. Add a predicate: <b>The flour spilled on the floor.</b>', { hint: 'Does it say what happened?', pay: 'Avi is right!' }),
    B('Shmuli licked the spoon.', 'Add who. Build the sentence.', 'Add the subject: <b>Shmuli</b> licked the spoon.', ['licking'], { show: fr('Licked the spoon.', 'Who? Shmuli.'), hint: 'Start with who did it.' }),
    T('Abba and Shmuli frosted the cake.', ['frosted', 'the', 'cake'], 'Tap every word of the predicate.', 'What did they do? <b>frosted the cake</b>.', { hint: 'What did they do?' })
  ],
  levels: ['Level 1: sentence or fragment?', 'Level 2: what is missing?', 'Level 3: fix it'],
  L1: [
    So('Sort: sentence or fragment?', SF, [['Hop hid.', 0], ['The bag of flour on the shelf.', 1], ['Zeidy came in.', 0], ['Mixed the eggs and the sugar.', 1]], 'Sentences: <b>Hop hid. Zeidy came in.</b> Short can be whole. Long can still miss a part.'),
    So('Sort: sentence or fragment?', SF, [['The cake rose.', 0], ['A big bowl of batter.', 1], ['Abba smiled.', 0], ['Stirred and stirred.', 1]], 'Sentences: <b>The cake rose. Abba smiled.</b>'),
    P('Which one is a sentence?', '', ['Under the big wooden kitchen table.', 'Hop ran under the table.', 'Ran under the table.'], 1, 'Only one says who and what happened: <b>Hop ran under the table.</b>'),
    P('Which one is a sentence?', '', ['The oven was hot.', 'The hot oven in the corner.', 'Was very hot.'], 0, 'What? <b>The oven</b>. What about it? <b>was hot</b>.'),
    P('Which one is a fragment?', '', ['Zeidy laughed.', 'Shmuli cried out loud.', 'The flat, sad cake.'], 2, 'It names a thing, <b>the flat, sad cake</b>, but says nothing about it.'),
    W('Is it a sentence? Who\'s right?', '<p class="spsent"><b>Abba washed the bowls.</b></p>', ['Naftali', 'It is a sentence. It has who and what happened.'], ['Chaim', 'It is a fragment. It has no subject, so it is not whole.'], 0, 'Who? <b>Abba</b>. What did he do? <b>washed the bowls</b>. A whole sentence.', { c: ['Avi', 'It is a fragment. It has no predicate.'] })
  ],
  L2: [
    P('What is missing?', '<p class="spsent"><b>Cracked three eggs.</b></p>', MS3, 0, 'Who cracked them? It does not say. Add a subject.'),
    P('What is missing?', '<p class="spsent"><b>The sticky wooden spoon.</b></p>', MS3, 1, 'What about the spoon? It does not say. Add a predicate.'),
    P('What is missing?', '<p class="spsent"><b>Shmuli and Zeidy.</b></p>', MS3, 1, 'It names two people. What did they do? It does not say. Add a predicate.'),
    P('What is missing?', '<p class="spsent"><b>Hopped onto the table.</b></p>', MS3, 0, 'Who hopped? It does not say. Add a subject: <b>Hop</b>.'),
    P('What is missing?', '<p class="spsent"><b>Then the cake slid off the plate.</b></p>', MS3, 2, 'Who or what? <b>The cake</b>. What happened? <b>Slid off the plate</b>. Nothing is missing: it is whole.'),
    P('What is missing?', '<p class="spsent"><b>The pan in the hot oven.</b></p>', MS3, 1, 'What about the pan? It does not say. Add a predicate.'),
    So('What is missing? Sort them.', MS, [['Cracked three eggs.', 0], ['The sticky wooden spoon.', 1], ['Hopped onto the table.', 0], ['Shmuli and Zeidy.', 1]], 'No who: <b>Cracked three eggs. Hopped onto the table.</b> No what happened: <b>The sticky wooden spoon. Shmuli and Zeidy.</b>', { hint: 'Ask: who did it? Then ask: what happened?' }),
    So('What is missing? Sort them.', MS, [['Licked the spoon.', 0], ['The big blue bowl.', 1], ['Ran to the door.', 0], ['Abba and Eli.', 1]], 'No who: <b>Licked the spoon. Ran to the door.</b> No what happened: <b>The big blue bowl. Abba and Eli.</b>', { hint: 'Ask: who did it? Then ask: what happened?' }),
    So('What is missing? Sort them.', MS3, [['Fell on the floor.', 0], ['The warm, soft rolls.', 1], ['Hop ate a crumb.', 2], ['Mixed in the sugar.', 0], ['Zeidy came in.', 2]], 'No who: <b>Fell on the floor. Mixed in the sugar.</b> No what happened: <b>The warm, soft rolls.</b> Whole: <b>Hop ate a crumb. Zeidy came in.</b>', { hint: 'Does it say who? Does it say what happened?' })
  ],
  L3: [
    B('Hop sniffed the batter.', 'Add who. Build the sentence.', 'Add the subject: <b>Hop</b> sniffed the batter.', ['sniffing'], { show: fr('Sniffed the batter.', 'Who? Hop.') }),
    B('The cake pan was hot.', 'Add what happened. Build the sentence.', 'Add the predicate: The cake pan <b>was hot</b>.', ['being'], { show: fr('The cake pan.', 'What about it? It was hot.') }),
    B('Abba wiped the table.', 'Add who. Build the sentence.', 'Add the subject: <b>Abba</b> wiped the table.', ['wiping'], { show: fr('Wiped the table.', 'Who? Abba.') }),
    B('The frosting dripped down.', 'Add what happened. Build the sentence.', 'Add the predicate: The frosting <b>dripped down</b>.', ['dripping'], { show: fr('The frosting.', 'What happened? It dripped down.') }),
    B('Eli and Shmuli laughed.', 'Add who. Build the sentence.', 'Add the subject: <b>Eli and Shmuli</b> laughed.', ['laughing'], { show: fr('Laughed.', 'Who? Eli and Shmuli.') }),
    B('The door opened wide.', 'Add what happened. Build the sentence.', 'Add the predicate: The door <b>opened wide</b>.', ['opening'], { show: fr('The door.', 'What happened? It opened wide.') })
  ],
  big: { label: 'Fix Shmuli\'s cake note', pic: '/pics/g1-cake-p6.webp', alt: 'Shmuli throws up his arms at the flat cake while Abba laughs',
    lines: ['<b>Shmuli\'s note to Zeidy:</b>', 'Abba and I baked a cake. Jumped on it. The flat cake. Laughed and laughed. Zeidy ate a piece.'],
    steps: [
      So('Sort each line: sentence or fragment?', SF, [['Abba and I baked a cake.', 0], ['Jumped on it.', 1], ['The flat cake.', 1], ['Laughed and laughed.', 1], ['Zeidy ate a piece.', 0]], 'Three fragments: <b>Jumped on it. The flat cake. Laughed and laughed.</b>', { pay: 'You found all three!' }),
      B('Hop jumped on it.', 'Who jumped? Hop. Build it.', 'Add the subject: <b>Hop</b> jumped on it.', ['jumping'], { from: 'Jumped on it.', to: 'Hop jumped on it.' }),
      B('The flat cake looked sad.', 'Add what happened. Build it.', 'Add the predicate: The flat cake <b>looked sad</b>.', ['looking'], { from: 'The flat cake.', to: 'The flat cake looked sad.', show: '<p class="spsent">The note says: <b>The flat cake.</b><br>Add: <b>looked sad</b>.</p>' }),
      B('Abba laughed and laughed.', 'Who laughed? Abba. Build it.', 'Add the subject: <b>Abba</b> laughed and laughed.', ['laughing'], { from: 'Laughed and laughed.', to: 'Abba laughed and laughed.' }),
      B('Zeidy said it was yummy.', 'Who said it? Pick one. Build it.', 'Any of them works: <b>Zeidy said it was yummy.</b>', ['Abba', 'Eli'], { to: '*', show: '<p class="spsent">Last line: <b>___ said it was yummy.</b> Pick who.</p>' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim fixed a fragment. What went wrong?', wrote: 'Fragment: <b>The sweet smell.</b><br>Chaim wrote: <b>The sweet smell of the cake.</b>',
    opts: ['He still did not say what happened.', 'He needs a question mark.', 'He should not start a sentence with the word The.'], right: 0,
    why: 'It is still a fragment. Add a predicate: <b>The sweet smell filled the room.</b>', pay: 'Sharp eyes!',
    fix: B('The sweet smell filled the room.', 'Fix it. Build it.', 'Add what happened: <b>filled the room</b>.', ['filling']) },
  mixed: [
    P('What kind of sentence is it?', '<p class="spsent"><b>Did Hop eat the cake</b></p>', ['a statement', 'a question', 'a command', 'an exclamation'], 1, 'It asks if Hop ate it. It is a question.'),
    T('Zeidy and Abba ate the flat cake.', ['Zeidy', 'Abba'], 'Tap the two people in the subject.', 'Who ate it? <b>Zeidy</b> and <b>Abba</b>.'),
    P('Which says it in one sentence?', '', ['Eli smiled. Eli waved.', 'Eli smiled and waved.', 'Eli smiled, Eli waved.'], 1, 'Say <b>Eli</b> once. Join what he did with and: <b>Eli smiled and waved.</b>')
  ],
  check: [
    So('Sort: sentence or fragment?', SF, [['The oven beeped.', 0], ['A cup of sugar.', 1], ['Hop ran away.', 0], ['Fell off the stool.', 1]], 'Sentences: <b>The oven beeped. Hop ran away.</b>'),
    P('What is missing?', '<p class="spsent"><b>Washed the big bowl.</b></p>', MS3, 0, 'Who washed it? Add a subject.'),
    P('What is missing?', '<p class="spsent"><b>Eli and his cousin.</b></p>', MS3, 1, 'What did they do? Add a predicate.'),
    B('Shmuli tasted the frosting.', 'Add who. Build the sentence.', 'Add the subject: <b>Shmuli</b> tasted the frosting.', ['tasting'], { show: fr('Tasted the frosting.', 'Who? Shmuli.') }),
    B('The cookies smelled sweet.', 'Add what happened. Build the sentence.', 'Add the predicate: The cookies <b>smelled sweet</b>.', ['smelling'], { show: fr('The cookies.', 'What about them? They smelled sweet.') }),
    W('Is it a sentence? Who\'s right?', '<p class="spsent"><b>Zeidy sat down.</b></p>', ['Avi', 'It is a fragment. It is much too short to be a sentence.'], ['Dovid', 'It is a sentence. It has who and what happened.'], 1, 'Who? <b>Zeidy</b>. What did he do? <b>sat down</b>. Short, but whole.', { c: ['Chaim', 'It is a fragment. It does not say where he sat.'] }),
    P('Which one is a sentence?', '', ['After the big mess.', 'Abba cleaned up.', 'Cleaned up the mess.'], 1, 'Who? <b>Abba</b>. What did he do? <b>cleaned up</b>.'),
    P('Which one is a fragment?', '', ['Hop sat in the big flour sack.', 'The bunny in the flour sack.', 'Hop sneezed.'], 1, 'It names <b>the bunny</b> but says nothing about him.'),
    P('What is missing?', '<p class="spsent"><b>Then wiped his glasses.</b></p>', MS3, 0, 'Who wiped them? Add a subject.'),
    P('What is missing?', '<p class="spsent"><b>Zeidy ate the last piece of cake.</b></p>', MS3, 2, 'Who? <b>Zeidy</b>. What happened? <b>Ate the last piece</b>. It is whole.'),
    B('Abba opened the window.', 'Add who. Build the sentence.', 'Add the subject: <b>Abba</b> opened the window.', ['opening'], { show: fr('Opened the window.', 'Who? Abba.') }),
    So('Sort: sentence or fragment?', SF, [['Eli clapped.', 0], ['Ran to the door.', 1], ['The plate was empty.', 0], ['A bowl of jam.', 1]], 'Sentences: <b>Eli clapped. The plate was empty.</b>')
  ],
  done: { say: 'I can fix a fragment!', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds up a piece of the flat cake while everyone laughs',
    made: 'Shmuli\'s note, fixed', home: 'Say a fragment to someone at home. Let them add the missing part.' }
});
