/* v2/app/grammar/g3-2.js: Grammar Level 3, Lesson 2: Statements and questions; turn a statement into a question.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 2, Statements and Questions). Our own sentences (her rule).
   The rules taught: a statement tells something and ends with a period. A question asks something and ends with a question mark.
   Many questions start with a word like is, can or will, or a question word (who, what, where, why, how). (Review GRAM-G3-A: is/was/are are not called helper words; Level 4 teaches helping and linking verbs.)
   ("Many": "Abba asked who ate the cake." has who and still tells; the practice has items like that, so a question word alone never decides it.)
   To turn a statement with is, are, was, can or will into a question: move that word to the front and end with a question mark.
   Builds on: Lesson 1 (fixing fragments). Engine: gr-unit.js. Story: Shmuli's cake for Zeidy (g1-cake pages). Seat 3L2 (Level 3). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var TQ = ['Statement (tells)', 'Question (asks)'], EM = ['.', '?', '!'], MS = ['Who or what (the subject)', 'What happened (predicate)'], MS3 = ['Who or what (the subject)', 'What happened (predicate)', 'Nothing: it is whole'];
var st = function (s) { return '<p class="spsent">Statement: <b>' + s + '</b></p>'; }, sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var Q = 'Make it a question. Build it.', MQ = 'Make it a question. Which word goes first?';
GRU({
  id: 'gr-g3-2', code: 'GRAM.L03.02', game: { game: 'switch-yard', skill: 'GRAM.L03.02' },
  alt: { 'Will Zeidy like the cake?': ['Does Zeidy like the cake?', 'Did Zeidy like the cake?'] },
  skill: 'I can turn a statement into a question.',
  builds: 'Level 3, Lesson 1: fixing fragments',
  photos: [['/pics/g1-cake-p2.webp', 'Shmuli stirs the batter while Abba slides a pan into the oven'], ['/pics/g1-cake-p3.webp', 'Shmuli thinks of Zeidy as he looks at a tall cake'], ['/pics/g1-cake-p7.webp', 'Zeidy opens the bakery door with a big smile']],
  hook: { label: 'A note for Zeidy', title: 'Tell or <em>ask</em>?',
    pic: '/pics/g1-cake-p3.webp', alt: 'Shmuli rests his chin on his hands and thinks of Zeidy',
    pair: [{ text: '<b>Zeidy can come today.</b>' }, { text: '<b>Can Zeidy come today?</b>' }], point: 'Move can to the front, and it asks. A question ends with a question mark.',
    lines: ['Shmuli wrote: <b>Zeidy can come today.</b>', 'But he wants to <b>ask</b> Zeidy!', 'Today: turn telling into asking.'] },
  hookb: P('Which one asks Zeidy?', '', ['Zeidy can come today.', 'Can Zeidy come today?', 'Zeidy came today.'], 1, '<b>Can Zeidy come today?</b> It asks. It ends with a question mark.', { pay: 'You asked!' }),
  warm: [
    So('Sort: sentence or fragment?', ['Sentence', 'Fragment'], [['Abba lit the oven.', 0], ['A cup of milk.', 1], ['Hop sniffed.', 0], ['Poured the milk.', 1]], 'Sentences: <b>Abba lit the oven. Hop sniffed.</b>'),
    P('What is missing?', sh('Ran out of the kitchen.'), MS3, 0, 'Who ran out? It does not say. Add a subject.')
  ],
  teach: [
    { label: 'statements', title: 'A <em>statement</em> tells something.', text: 'Hop is in the flour sack.',
      steps: [['It tells where Hop is. It is a statement.', [0, 1, 2, 3, 4, 5], 'hA'], ['A statement ends with a period.', [6], 'hB']],
      end: 'A statement tells. It ends with a period.' },
    { label: 'questions', title: 'A <em>question</em> asks something.', text: 'Is Hop in the flour sack?',
      steps: [['It asks where Hop is. It is a question.', []], ['Many questions start with a word like <b>is</b>, <b>can</b> or <b>will</b>.', [0], 'hA'], ['A question ends with a question mark.', [6], 'hB']],
      end: 'A question asks. It ends with a question mark.' },
    { label: 'turn it around', title: 'Move <em>is, can or will</em> to ask.', text: 'Can Abba cut the cake?', vs: 'Abba can cut the cake.',
      steps: [['Sentence 1 is a statement. It tells.', []], ['Move <b>can</b> to the front.', [0], 'hA'], ['Now it asks. End with a question mark.', [5], 'hB']],
      end: 'Move is, can or will to the front. End with a question mark.' }
  ],
  we: [
    P('What is it?', sh('Hop sat in the sack'), ['It tells: a statement.', 'It asks: a question.', 'It is a fragment.'], 0, 'It tells where Hop sat. A statement ends with a period.', { hint: 'Read it. Does it ask something?' }),
    W('Which end mark? Who\'s right?', sh('Where did Hop go ___'), ['Avi', 'It needs a period at the end.'], ['Dovid', 'It needs a question mark.'], 1, 'It asks where Hop went. It needs a question mark: <b>Where did Hop go?</b>', { hint: 'Does it ask?', pay: 'Dovid is right!' }),
    B('Is the oven hot?', Q, 'Move <b>is</b> to the front. End with a question mark.', ['.'], { show: st('The oven is hot.'), hint: 'Move is to the front first.' }),
    P('Which one asks? The end marks are hidden.', '', ['Abba asked who ate the cake', 'Who ate the cake', 'Abba knows who ate the cake'], 1, '<b>Abba asked who ate the cake.</b> tells what Abba did: a statement. <b>Who ate the cake?</b> asks.', { hint: 'Which one asks you something?' })
  ],
  levels: ['Level 1: tell or ask?', 'Level 2: which word moves?', 'Level 3: make the question'],
  L1: [
    So('Sort: does it tell or ask?', TQ, [['the cake is in the oven', 0], ['is the cake in the oven', 1], ['when will Zeidy come', 1], ['he will come at four', 0]], 'Questions: <b>is the cake in the oven, when will Zeidy come</b>.'),
    So('Sort: does it tell or ask?', TQ, [['can Hop jump', 1], ['the bunny can jump high', 0], ['who spilled the flour', 1], ['my brother knows who spilled it', 0]], '<b>My brother knows who spilled it</b> tells what he knows. It is a statement.'),
    P('Which end mark does it need?', 'Eli says calmly: <b>Why is the cake so <span style="white-space:nowrap">flat___</span></b>', EM, 1, 'It asks why. It needs a question mark.'),
    P('Which end mark does it need?', 'Abba says calmly: <b>Shmuli wonders why the cake <span style="white-space:nowrap">fell___</span></b>', EM, 0, 'It tells what Shmuli wonders. It is a statement. It needs a period.'),
    P('Which end mark does it need?', 'Eli says calmly: <b>Did Abba wash the <span style="white-space:nowrap">bowl___</span></b>', EM, 1, 'It asks about Abba. It needs a question mark.'),
    P('Which end mark does it need?', 'Shmuli shouts: <b>Oh no, the cake is <span style="white-space:nowrap">flat___</span></b>', EM, 2, 'Oh no shows a strong feeling, and Shmuli shouts. It needs an exclamation mark.', { hint: 'Does it ask or tell? Is he calm, or does he shout?' }),
    W('Which end mark? Who\'s right?', sh('Eli asked where Hop was'), ['Chaim', 'A question mark. It has the word where.'], ['Naftali', 'A period. It tells what Eli asked.'], 1, 'It tells what Eli did. It is a statement, so it ends with a period.', { c: ['Avi', 'No mark. It is a fragment with no subject.'] })
  ],
  L2: [
    P('Which question matches?', sh('Hop is hungry.'), ['Is Hop hungry?', 'Hop is hungry?', 'Is hungry Hop?'], 0, 'Move <b>is</b> to the front: <b>Is Hop hungry?</b>'),
    P('Which question matches?', sh('Abba can bake bread.'), ['Abba can bake bread?', 'Bake can Abba bread?', 'Can Abba bake bread?'], 2, 'Move <b>can</b> to the front: <b>Can Abba bake bread?</b>'),
    P('Which question matches?', sh('The cake was too soft.'), ['Was the cake too soft?', 'The cake was too soft?', 'Was too soft the cake?'], 0, 'Move <b>was</b> to the front: <b>Was the cake too soft?</b>'),
    P('Which question matches?', sh('Eli will help Abba.'), ['Help will Eli Abba?', 'Will Eli help Abba?', 'Eli will help Abba?'], 1, 'Move <b>will</b> to the front: <b>Will Eli help Abba?</b>'),
    P(MQ, 'The bowls are clean.<br><b>___ the bowls clean?</b>', ['Is', 'Are', 'Can'], 1, 'Move <b>are</b> to the front: <b>Are the bowls clean?</b>', { hint: 'Which word in the statement comes before clean?' }),
    P(MQ, 'Shmuli was sad.<br><b>___ Shmuli sad?</b>', ['Will', 'Is', 'Was'], 2, 'Move <b>was</b> to the front: <b>Was Shmuli sad?</b>', { hint: 'Find the word after Shmuli.' }),
    P(MQ, 'Zeidy can come today.<br><b>___ Zeidy come today?</b>', ['Can', 'Was', 'Are'], 0, 'Move <b>can</b> to the front: <b>Can Zeidy come today?</b>', { hint: 'Find the word after Zeidy.' }),
    P(MQ, 'The rolls will be soft.<br><b>___ the rolls be soft?</b>', ['Are', 'Will', 'Can'], 1, 'Move <b>will</b> to the front: <b>Will the rolls be soft?</b>', { hint: 'Find the word after rolls.' })
  ],
  L3: [
    B('Is Hop in the sack?', Q, 'Move <b>is</b> to the front. End with a question mark.', ['.'], { show: st('Hop is in the sack.') }),
    B('Can Shmuli frost the cake?', Q, 'Move <b>can</b> to the front. End with a question mark.', ['.'], { show: st('Shmuli can frost the cake.') }),
    B('Was the oven too hot?', Q, 'Move <b>was</b> to the front. End with a question mark.', ['.'], { show: st('The oven was too hot.') }),
    B('Will Abba bake again?', Q, 'Move <b>will</b> to the front. End with a question mark.', ['.'], { show: st('Abba will bake again.') }),
    B('Are the eggs fresh?', Q, 'Move <b>are</b> to the front. End with a question mark.', ['.'], { show: st('The eggs are fresh.') }),
    B('Is Zeidy at the door?', Q, 'Move <b>is</b> to the front. End with a question mark.', ['.'], { show: st('Zeidy is at the door.') })
  ],
  big: { label: 'Shmuli\'s questions for Zeidy', pic: '/pics/g1-cake-p7.webp', alt: 'Zeidy opens the bakery door with his arms wide and a big smile',
    lines: ['<b>Shmuli\'s note:</b> I want to ask Zeidy, but I wrote it all as telling!', 'Zeidy can come today. The cake is ready. Zeidy will taste it.'],
    steps: [
      T('Zeidy can come today. The cake is ready. Zeidy will taste it.', ['can', 'is', 'will'], 'Tap the three words that move.', 'These move to the front: <b>can, is, will</b>.', { pay: 'You found all three!' }),
      B('Can Zeidy come today?', Q, 'Move <b>can</b> to the front. End with a question mark.', ['.'], { from: 'Zeidy can come today.', to: 'Can Zeidy come today?' }),
      B('Is the cake ready?', Q, 'Move <b>is</b> to the front. End with a question mark.', ['.'], { from: 'The cake is ready.', to: 'Is the cake ready?' }),
      B('Will Zeidy taste it?', Q, 'Move <b>will</b> to the front. End with a question mark.', ['.'], { from: 'Zeidy will taste it.', to: 'Will Zeidy taste it?' }),
      B('Will Zeidy like the cake?', 'Pick a word to start. Build your question.', 'Any of them works: <b>Will Zeidy like the cake?</b>', ['does', 'did'], { to: '*', show: '<p class="spsent">Your own question: <b>___ Zeidy like the cake?</b></p>' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali made a question. What went wrong?', wrote: 'Naftali turned <b>Eli can help.</b> into:<br><b>Can Eli help.</b>',
    opts: ['He ended it with a period.', 'He moved the wrong word.', 'He left out the subject of the sentence.'], right: 0,
    why: 'It asks, so it ends with a question mark: <b>Can Eli help?</b>', pay: 'Sharp eyes!',
    fix: B('Can Eli help?', 'Fix it. Build it.', 'A question ends with a question mark: <b>Can Eli help?</b>', ['.']) },
  mixed: [
    P('What is missing?', sh('The little white bunny.'), MS3, 1, 'What about the bunny? It does not say. Add a predicate.'),
    P('What is missing?', sh('The little white bunny hid.'), MS3, 2, 'Who hid? The bunny. What did it do? It hid. Nothing is missing.'),
    T('The little white bunny hid.', ['The', 'little', 'white', 'bunny'], 'Tap every word of the subject.', 'Who hid? <b>The little white bunny</b>.'),
    P('Which says it in one sentence?', '', ['Abba and Eli baked bread.', 'Abba baked bread. Eli baked bread.', 'Abba baked bread, Eli baked bread.'], 0, 'Join the two people with and: <b>Abba and Eli baked bread.</b>')
  ],
  check: [
    So('Sort: does it tell or ask?', TQ, [['the cake is ready', 0], ['is the cake ready', 1], ['where is the frosting', 1], ['my cousin knows where it is', 0]], '<b>My cousin knows where it is</b> tells. It is a statement.'),
    P('Which end mark does it need?', 'Eli says calmly: <b>How many eggs do we <span style="white-space:nowrap">need___</span></b>', EM, 1, 'It asks how many. It needs a question mark.'),
    P('Which end mark does it need?', 'Abba says calmly: <b>Eli asked how many eggs we <span style="white-space:nowrap">need___</span></b>', EM, 0, 'It tells what Eli asked. It needs a period.'),
    P('Which question matches?', sh('The bunny is sorry.'), ['The bunny is sorry?', 'Is the bunny sorry?', 'Sorry is the bunny?'], 1, 'Move <b>is</b> to the front: <b>Is the bunny sorry?</b>'),
    B('Can Zeidy taste it?', Q, 'Move <b>can</b> to the front. End with a question mark.', ['.'], { show: st('Zeidy can taste it.') }),
    B('Is the cake flat?', Q, 'Move <b>is</b> to the front. End with a question mark.', ['.'], { show: st('The cake is flat.') }),
    W('Which end mark? Who\'s right?', sh('Did Hop eat the frosting'), ['Dovid', 'A question mark. It asks.'], ['Avi', 'A period. It tells about Hop.'], 0, 'It asks if Hop ate it. It needs a question mark.', { c: ['Chaim', 'No mark. It is a fragment.'] }),
    P('Which one asks? The end marks are hidden.', '', ['Shmuli asked what Zeidy wants', 'What does Zeidy want', 'Shmuli knows what Zeidy wants'], 1, '<b>What does Zeidy want?</b> asks. The other two tell: what Shmuli asked, and what he knows.'),
    P('Which word moves to the front?', sh('The plates are dry.'), ['The', 'plates', 'are', 'dry'], 2, 'Move <b>are</b> to the front: <b>Are the plates dry?</b>'),
    P('Which question matches?', sh('Abba was tired.'), ['Was Abba tired?', 'Abba was tired?', 'Tired was Abba?'], 0, 'Move <b>was</b> to the front: <b>Was Abba tired?</b>'),
    B('Will Eli wash the bowl?', Q, 'Move <b>will</b> to the front. End with a question mark.', ['.'], { show: st('Eli will wash the bowl.') }),
    So('Sort: does it tell or ask?', TQ, [['can we bake again', 1], ['we can bake again', 0], ['why did the cake fall', 1], ['the bunny knows why it fell', 0]], 'Questions: <b>can we bake again, why did the cake fall</b>.')
  ],
  done: { say: 'I can turn a statement into a question!', pic: '/pics/g1-cake-p7.webp', alt: 'Zeidy opens the bakery door with a big smile',
    made: 'Shmuli\'s questions for Zeidy', home: 'Say a statement, like <b>Abba is home.</b> Then turn it into a question.' }
});
