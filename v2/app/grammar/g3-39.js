/* v2/app/grammar/g3-39.js: Grammar Level 3, Lesson 39: Joining sentences with verbs (GRAM.L03.29).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 46). Our own sentences.
   The rules taught (one point a screen): (1) one doer, two actions: join the verbs with and (Eli ran and looked.); (2) three actions:
   commas between, and before the last (Eli looked, sniffed, and smiled.); (3) say the doer once; (4) the verbs match in time.
   Break-tested: books write the comma before and both ways, so no item is decided by that comma alone (it is shown in every right
   line here, and every wrong line breaks a different rule: no commas at all, the doer said twice, a verb in the wrong time, or two
   doers squeezed into one); the actions are in story order and a wrong line never only moves them; no word-tile builds (a list of
   verbs can be built in more than one right order); plain present with a later cue is never a choice (MISTAKES 61).
   Two-right test: each pick has one right line; tap items name the verbs, and every target word is in the text once.
   Who's right?: Chaim (we), Avi (L2), Naftali (check).
   Builds on: Lesson 37 (verbs that match). Engine: gr-unit.js. Story: The Missing Cupcake (g2-cup pages). Seat 3L2. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var J = 'Which sentence joins them right?', TV = 'Tap the action words (verbs).', TM = 'Tap the verb that does not match.', ONE = 'Which one is written right?';
var BINS = ['Already happened', 'Happens now'];
GRU({
  id: 'gr-g3-39', shufPicks: true, code: 'GRAM.L03.29', game: { game: 'fix', skill: 'GRAM.L03.29' },
  alt: {},
  skill: 'I can join sentences that have the same doer.',
  builds: 'Lesson 37: verbs that match',
  photos: [['/pics/g2-cup-p1.webp', 'Abba, smiling, sets a big plate with six cupcakes on a long wooden bench in a sunny kitchen'], ['/pics/g2-cup-p3.webp', 'Eli bends over the plate and looks at a small dab of pink frosting in the empty spot, with tiny pink drips across the floor'], ['/pics/g2-cup-p6.webp', 'Hop the bunny sits on the sofa with pink frosting on his nose while Eli points at him, eyebrows up']],
  hook: { label: 'The missing cupcake', title: 'One doer, <em>many</em> actions.',
    pic: '/pics/g2-cup-cover.webp', alt: 'Abba, Eli and Shmuli in a sunny kitchen around a plate of pink and green cupcakes with one empty spot, and Hop peeking over the bench',
    pair: [{ text: 'Abba mixed. Abba baked. Abba frosted.' }, { text: '<b>Abba mixed, baked, and frosted.</b>' }], point: 'One doer can do many actions in one sentence.',
    lines: ['<b>Abba baked six cupcakes.</b>', 'Now one is missing!', 'Today: join the actions.'] },
  hookb: P(J, S('Eli ran in. Eli stopped.'), ['Eli ran in and stopped.', 'Eli ran in and Eli stopped.', 'Eli ran in stopped.'], 0, 'One doer, two actions: <b>Eli ran in and stopped.</b>', { pay: 'Joined!' }),
  warm: [
    P('Which verb fits?', S('<b>Tomorrow Abba ___ more cupcakes.</b>'), ['will bake', 'will bakes', 'will baking'], 0, 'After will, the plain verb: <b>will bake</b>.'),
    T('Shmuli sat on the rug.', ['sat'], 'Tap the action word (verb).', 'The verb: <b>sat</b>.')
  ],
  teach: [
    { label: 'two actions', title: 'One doer, <em>two</em> actions.', vs: 'Eli ran. Eli looked.', text: 'Eli ran and looked.',
      steps: [['The doer: Eli. Say him once.', [0], 'hA'], ['Two verbs, joined with and.', [1, 2, 3], 'hB']],
      end: 'One doer did two actions. Join the verbs with and.' },
    { label: 'three actions', title: 'Three actions: <em>commas</em>.', text: 'Eli looked, sniffed, and smiled.',
      steps: [['Three verbs: looked, sniffed, smiled.', [1, 3, 6], 'hA'], ['Commas between them. And before the last.', [2, 4, 5], 'hB']],
      end: 'Three actions: put commas between them and and before the last one.' },
    { label: 'the same time', title: 'The verbs <em>match</em>.', vs: 'Abba mixed, poured, and <b>bakes</b>.', text: 'Abba mixed, poured, and baked.',
      steps: [['Mixed, poured: it already happened.', [1, 3], 'hA'], ['So the last verb is baked, too.', [6], 'hB']],
      end: 'All the verbs tell the same time.' }
  ],
  we: [
    P(J, S('Abba mixed the batter. Abba baked it.'), ['Abba mixed the batter and baked it.', 'Abba mixed the batter baked it.', 'Abba mixed the batter and Abba baked it.'], 0, 'Say Abba once: <b>Abba mixed the batter and baked it.</b>', { hint: 'Say the doer once.' }),
    W('How do you join them? Who\'s right?', S('Hop hopped. Hop sniffed. Hop hid.'), ['Avi', 'Hop hopped sniffed and hid.'], ['Chaim', 'Hop hopped, sniffed, and hid.'], 1, 'Commas between the actions: <b>Hop hopped, sniffed, and hid.</b>', { c: ['Dovid', 'Hop hopped, Hop sniffed, and hid.'], hint: 'Three actions need commas.', pay: 'Chaim is right!' }),
    T('Eli looked, sniffed, and smiled.', ['looked', 'sniffed', 'smiled'], TV, 'Three verbs: <b>looked, sniffed, smiled</b>.', { hint: 'What did Eli do?' }),
    T('Abba washed, dried, and stacks the cups.', ['stacks'], TM, '<b>Stacks</b> does not match: washed, dried, and stacked.', { hint: 'Washed and dried already happened.' })
  ],
  levels: ['Level 1: find the actions', 'Level 2: join two or three', 'Level 3: fix the sentence'],
  L1: [
    T('Shmuli sat and read.', ['sat', 'read'], TV, 'Two verbs: <b>sat</b> and <b>read</b>.'),
    So('When does it happen?', BINS, [['mixed', 0], ['baked', 0], ['frosted', 0], ['mixes', 1], ['bakes', 1], ['frosts', 1]], 'Already happened: mixed, baked, frosted. Now: mixes, bakes, frosts.'),
    T('Hop hopped, sniffed, and hid.', ['hopped', 'sniffed', 'hid'], TV, 'Three verbs: <b>hopped, sniffed, hid</b>.'),
    P('How many actions?', S('Eli ran in, stopped, and stared.'), ['three', 'two', 'one'], 0, '<b>Three</b>: ran, stopped, stared.'),
    T('Abba smiled and nodded.', ['smiled', 'nodded'], TV, 'Two verbs: <b>smiled</b> and <b>nodded</b>.'),
    P('Who is the doer?', S('Shmuli looked up, shook his head, and read.'), ['Shmuli', 'his head', 'the book'], 0, 'One doer: <b>Shmuli</b>.')
  ],
  L2: [
    P(J, S('Eli bent down. Eli looked.'), ['Eli bent down and looked.', 'Eli bent down and Eli looked.', 'Eli bent down looked.'], 0, '<b>Eli bent down and looked.</b>'),
    P(J, S('Abba filled the cups. Abba baked them. Abba frosted them.'), ['Abba filled the cups, baked them, and frosted them.', 'Abba filled the cups baked them and frosted them.', 'Abba filled the cups, Abba baked them, and frosted them.'], 0, 'Commas, and the doer once: <b>Abba filled the cups, baked them, and frosted them.</b>'),
    W('How do you join them? Who\'s right?', S('Shmuli sat. Shmuli read. Shmuli smiled.'), ['Avi', 'Shmuli sat, read, and smiled.'], ['Dovid', 'Shmuli sat, read, and smiles.'], 0, 'The verbs match: <b>Shmuli sat, read, and smiled.</b>', { c: ['Naftali', 'Shmuli sat read and smiled.'], pay: 'Avi is right!' }),
    P(J, S('Hop sat up. Hop licked his nose.'), ['Hop sat up and licked his nose.', 'Hop sat up and licks his nose.', 'Hop sat up, licked his nose.'], 0, '<b>Hop sat up and licked his nose.</b>'),
    P(J, S('Eli ran to the den. Eli asked Shmuli.'), ['Eli ran to the den and asked Shmuli.', 'Eli ran to the den and Eli asked Shmuli.', 'Eli ran to the den asked Shmuli.'], 0, 'Say Eli once: <b>Eli ran to the den and asked Shmuli.</b>'),
    P(J, S('Abba came in. Abba held a plate. Abba smiled.'), ['Abba came in, held a plate, and smiled.', 'Abba came in held a plate and smiled.', 'Abba came in, held a plate, and smiles.'], 0, '<b>Abba came in, held a plate, and smiled.</b>'),
    T('Eli bent down and looked.', ['bent', 'looked'], TV, '<b>Bent</b> and <b>looked</b>: one doer, two actions, joined with and.', { hint: 'What did Eli do? Find two actions.' }),
    T('Hop sat up, licks his nose, and hopped off.', ['licks'], TM, '<b>Licks</b> does not match: sat, licked, hopped.', { hint: 'Two verbs already happened. Which one happens now?' }),
    T('Abba came in, held a plate, and smiles.', ['smiles'], TM, '<b>Smiles</b> does not match: came, held, smiled.', { hint: 'Two verbs already happened. Which one happens now?' })
  ],
  L3: [
    T('Eli knelt, thought, and looks at Hop.', ['looks'], TM, '<b>Looks</b> does not match: knelt, thought, and looked.'),
    P(ONE, '', ['Shmuli shut his book, stood up, and ran.', 'Shmuli shut his book stood up and ran.', 'Shmuli shut his book, stood up, and runs.'], 0, '<b>Shmuli shut his book, stood up, and ran.</b>'),
    T('Abba walked in, sets the plate down, and smiled.', ['sets'], TM, '<b>Sets</b> does not match: walked, set, smiled.'),
    P(ONE, '', ['Hop sniffed the plate and hopped off.', 'Hop sniffed the plate and Hop hopped off.', 'Hop sniffed the plate hopped off.'], 0, '<b>Hop sniffed the plate and hopped off.</b>'),
    P('What is wrong?', S('Eli looked under the bench Eli looked on the sofa and smiled.'), ['Eli is said twice, and it needs commas.', 'Smiled should be smiles.', 'Nothing is wrong.'], 0, 'Say Eli once, with commas: <b>Eli looked under the bench, looked on the sofa, and smiled.</b>'),
    P(ONE, '', ['Zeidy tasted the cupcake, laughed, and said thank you.', 'Zeidy tasted the cupcake, laughed, and says thank you.', 'Zeidy tasted the cupcake laughed and said thank you.'], 0, '<b>Zeidy tasted the cupcake, laughed, and said thank you.</b>'),
    T('Shmuli shut his book, stood up, and ran.', ['shut', 'stood', 'ran'], TV, '<b>Shut</b>, <b>stood</b> and <b>ran</b>: one doer, three actions, with commas.')
  ],
  big: { label: 'Write the cupcake story', pic: '/pics/g2-cup-p9.webp', alt: 'Abba walks into the kitchen holding a small plate with one pink cupcake while Eli and Shmuli turn to look and Hop sits at their feet',
    lines: ['<b>Eli is writing what happened.</b>', 'Join his short sentences.'],
    steps: [
      P(J, S('Abba baked six cupcakes. Abba set them on the bench.'), ['Abba baked six cupcakes and set them on the bench.', 'Abba baked six cupcakes and Abba set them on the bench.', 'Abba baked six cupcakes set them on the bench.'], 0, '<b>Abba baked six cupcakes and set them on the bench.</b>', { to: '1. Abba baked six cupcakes and set them on the bench.' }),
      P(J, S('Eli ran in. Eli counted. Eli gasped.'), ['Eli ran in, counted, and gasped.', 'Eli ran in counted and gasped.', 'Eli ran in, counted, and gasps.'], 0, '<b>Eli ran in, counted, and gasped.</b>', { to: '2. Eli ran in, counted, and gasped.' }),
      P(J, S('Hop sat on the sofa. Hop licked his nose.'), ['Hop sat on the sofa and licked his nose.', 'Hop sat on the sofa and licks his nose.', 'Hop sat on the sofa licked his nose.'], 0, '<b>Hop sat on the sofa and licked his nose.</b>', { to: '3. Hop sat on the sofa and licked his nose.' }),
      P(J, S('Abba came back. Abba held one cupcake. Abba pointed to Zeidy\'s room.'), ['Abba came back, held one cupcake, and pointed to Zeidy\'s room.', 'Abba came back, Abba held one cupcake, and pointed to Zeidy\'s room.', 'Abba came back held one cupcake and pointed to Zeidy\'s room.'], 0, '<b>Abba came back, held one cupcake, and pointed to Zeidy\'s room.</b> It was for Zeidy!', { to: '4. Abba came back, held one cupcake, and pointed to Zeidy\'s room.' }),
      T('Eli laughed, hugged Abba, and ran to Zeidy.', ['laughed', 'hugged', 'ran'], TV, 'Three verbs: <b>laughed, hugged, ran</b>.')
    ] },
  oops: { who: 'Avi', say: 'Avi joined these. What went wrong?', wrote: 'Avi wrote <b>Eli looked, sniffed, and smiles.</b>',
    opts: ['Smiles does not match. It should be smiled.', 'It needs Eli two times.', 'It needs no commas.'], right: 0,
    why: 'The verbs match: <b>Eli looked, sniffed, and smiled.</b>', pay: 'Smiled!',
    fix: P('Fix it. Which one is right?', S('Eli looked, sniffed, and smiles.'), ['Eli looked, sniffed, and smiled.', 'Eli looked, sniffed, and smile.', 'Eli looks, sniffed, and smiles.'], 0, 'All already happened: <b>smiled</b>.') },
  mixed: [
    P('Which one is written right?', '', ['Our class read The Bell Mystery.', 'Our class read the bell mystery.', 'Our class read The Bell mystery.'], 0, 'A title keeps its capitals: <b>The Bell Mystery</b>.'),
    P('Which verb fits?', S('<b>Next week the boys ___ a cake.</b>'), ['will bake', 'baked', 'will baked'], 0, 'Next week is later: <b>will bake</b>.'),
    P('Which one is written right?', '', ['Dr. Fine lives on Elm St.', 'Dr Fine lives on Elm St.', 'dr. Fine lives on Elm St.'], 0, '<b>Dr.</b> and <b>St.</b>: a capital and a period.'),
    P('Which past verb is spelled right?', S('<b>Hop ___ under the bench. (hop)</b>'), ['hopped', 'hoped', 'hopd'], 0, 'Short vowel: double the p. <b>hopped</b>.')
  ],
  check: [
    P(J, S('Shmuli read. Shmuli smiled.'), ['Shmuli read and smiled.', 'Shmuli read and Shmuli smiled.', 'Shmuli read smiled.'], 0, '<b>Shmuli read and smiled.</b>'),
    T('Eli ran, jumped, and waved.', ['ran', 'jumped', 'waved'], TV, 'Three verbs: <b>ran, jumped, waved</b>.'),
    P(J, S('Abba mixed. Abba poured. Abba baked.'), ['Abba mixed, poured, and baked.', 'Abba mixed poured and baked.', 'Abba mixed, poured, and bakes.'], 0, '<b>Abba mixed, poured, and baked.</b>'),
    T('Hop hopped, sat, and licks his nose.', ['licks'], TM, '<b>Licks</b> does not match: licked.'),
    W('How do you join them? Who\'s right?', S('Eli knelt. Eli looked at Hop.'), ['Naftali', 'Eli knelt and looked at Hop.'], ['Dovid', 'Eli knelt and Eli looked at Hop.'], 0, 'Say Eli once: <b>Eli knelt and looked at Hop.</b>', { c: ['Chaim', 'Eli knelt looked at Hop.'] }),
    P('Who is the doer?', S('Zeidy sat up, ate the cupcake, and smiled.'), ['Zeidy', 'the cupcake', 'Abba'], 0, 'One doer: <b>Zeidy</b>.'),
    P(ONE, '', ['Shmuli closed the door and sat down.', 'Shmuli closed the door and sits down.', 'Shmuli closed the door sat down.'], 0, '<b>Shmuli closed the door and sat down.</b>'),
    P(J, S('Abba washed the bowl. Abba dried it. Abba put it away.'), ['Abba washed the bowl, dried it, and put it away.', 'Abba washed the bowl dried it and put it away.', 'Abba washed the bowl, Abba dried it, and put it away.'], 0, '<b>Abba washed the bowl, dried it, and put it away.</b>'),
    P('How many actions?', S('Hop sniffed and hid.'), ['two', 'three', 'four'], 0, '<b>Two</b>: sniffed, hid.'),
    T('Eli shouted, ran, and opens the door.', ['opens'], TM, '<b>Opens</b> does not match: opened.'),
    P('What is wrong?', S('Abba sliced the fruit Abba washed it and Abba served it.'), ['Abba is said three times, and it needs commas.', 'Served should be serves.', 'It needs and two times.'], 0, '<b>Abba sliced the fruit, washed it, and served it.</b>'),
    P(ONE, '', ['The boys sang, clapped, and danced.', 'The boys sang clapped and danced.', 'The boys sang, clapped, and dance.'], 0, '<b>The boys sang, clapped, and danced.</b>'),
    T('Eli opened the box, looked in, and laughs.', ['laughs'], TM, '<b>Laughs</b> does not match: opened, looked, laughed.')
  ],
  done: { say: 'I can join sentences!', pic: '/pics/g2-cup-p10.webp', alt: 'Abba, smiling, holds a small plate with one pink cupcake and points toward the hallway while Eli and Shmuli look up, surprised and happy',
    made: 'Eli\'s cupcake story', home: 'Tell what you did this morning in one sentence with three actions.' }
});
