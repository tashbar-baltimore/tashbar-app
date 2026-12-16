/* v2/app/grammar/g2-2.js: Grammar Grade 2, Lesson 2: Statements and questions.
   SOURCE: skill and order from her grammar books (Grade 3 book lesson 2 "Statements and Questions"). Our own sentences (her rule).
   The rule taught: a statement tells (period); a question asks (question mark); move is / are / can / will to the front to turn a statement into a question.
   Builds on: Lesson 1, sentences and fragments. Engine: gr-unit.js. Story: Shmuli and Eli's rainy sukkah. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TA = ['Tells (statement)', 'Asks (question)'], EM = ['.', '?'], KS = ['a statement', 'a question'];
GRU({
  id: 'gr-g2-2', code: 'GRAM.L02.02',
  skill: 'I can tell a statement from a question.',
  builds: 'Lesson 1: sentences and fragments',
  photos: [['/pics/g1-sukkah-p4.webp', 'Abba carries a pot and talks to Eli by the sukkah'], ['/pics/g1-sukkah-p8.webp', 'Eli laughs as a drop of rain lands on his kippah'], ['/pics/g1-sukkah-p6.webp', 'Shmuli and Eli point at a rainbow over the sukkah']],
  hook: { label: 'Questions for Zeidy', title: 'Shmuli has questions for Zeidy.',
    pic: '/pics/g1-sukkah-cover.webp', alt: 'Shmuli and Eli share an umbrella in the rain outside the sukkah',
    lines: ['Shmuli asks Zeidy: <b>Did it rain on your sukkah?</b>', 'Some sentences <b>tell</b>. Some sentences <b>ask</b>.', 'Today: how to tell them apart.'] },
  hookb: P('Which sentence asks something?', '', ['It rained on the sukkah.', 'Did it rain on the sukkah?'], 1, '<b>Did it rain on the sukkah?</b> asks. It wants an answer.', { pay: 'That one asks!' }),
  warm: [
    So('Sort: sentence or fragment?', ['Sentence', 'Fragment'], [['Eli got wet.', 0], ['The wet chairs.', 1], ['Abba made soup.', 0], ['Ran to the door.', 1]], 'Sentences have both parts: <b>Eli got wet. Abba made soup.</b>'),
    B('Zeidy hung the lamp.', 'Fix the fragment. Build the sentence.', 'Add who: <b>Zeidy hung the lamp.</b>', ['hang'], { show: '<p class="spsent">Fragment: <s>Hung the lamp.</s></p>' })
  ],
  teach: [
    { label: 'a statement', title: 'Some sentences <em>tell</em>.', text: 'The sukkah is wet.',
      steps: [['It <b>tells</b> something. It is a <b>statement</b>.', [0, 1, 2, 3], 'hA'], ['A statement ends with a <b>period</b>.', [4], 'hC']],
      end: 'Tells something? End with a period.' },
    { label: 'a question', title: 'Some sentences <em>ask</em>.', text: 'Is the sukkah wet?',
      steps: [['It <b>asks</b> something. It is a <b>question</b>.', [0, 1, 2, 3], 'hB'], ['A question ends with a <b>question mark</b>.', [4], 'hC'], ['Questions often start with <b>who, what, where, when, why, how</b>.', []]],
      end: 'Asks something? End with a question mark.' },
    { label: 'turn it around', title: 'Turn a statement into a <em>question</em>.', text: 'Can Eli come in?',
      steps: [['The statement was: Eli can come in.', []], ['Move <b>can</b> to the front.', [0], 'hD'], ['Now it asks. End with a question mark!', [4], 'hC']],
      end: 'Move is, are, can or will to the front. Now it asks.' }
  ],
  we: [
    So('Does it tell or ask? Sort.', TA, [['Eli is cold', 0], ['Where is Abba', 1], ['The soup is hot', 0], ['Can I help', 1]], 'Tells: <b>Eli is cold. The soup is hot.</b> Asks: <b>Where is Abba? Can I help?</b>', { hint: 'Does it want an answer?' }),
    W('Which end mark? Who\'s right?', 'Where is the box ___', ['Dovid', 'a period'], ['Avi', 'a question mark'], 1, '<b>Where</b> asks a question. <b>Where is the box?</b>', { hint: 'Where starts a question.', pay: 'Avi heard the question!' }),
    B('Is the soup hot?', 'Turn it into a question.', 'Move <b>is</b> to the front: <b>Is the soup hot?</b>', ['.'], { show: '<p class="spsent">Statement: The soup is hot.</p>', hint: 'Move is to the front.' }),
    T('Abba is here. Where is Eli? He is in the sukkah. Why is he wet?', ['Where', 'Why'], 'Tap the words that start questions.', '<b>Where</b> and <b>Why</b> start questions.', { hint: 'Look for who, what, where, why.' })
  ],
  levels: ['Level 1: tell or ask?', 'Level 2: find the question', 'Level 3: turn it around'],
  L1: [
    P('Which end mark?', 'Eli likes the rain ___', EM, 0, 'It tells something. A period: <b>Eli likes the rain.</b>'),
    P('Which end mark?', 'Why is Eli sad ___', EM, 1, '<b>Why</b> asks. A question mark: <b>Why is Eli sad?</b>'),
    P('Which end mark?', 'Did Zeidy bring the challah ___', EM, 1, 'It asks. A question mark: <b>Did Zeidy bring the challah?</b>'),
    P('Which end mark?', 'Abba fixed the roof ___', EM, 0, 'It tells something. A period: <b>Abba fixed the roof.</b>'),
    So('Does it tell or ask? Sort.', TA, [['The rain stopped', 0], ['When can we eat', 1], ['Shmuli has a towel', 0], ['Who has the cups', 1]], 'Asks: <b>When can we eat? Who has the cups?</b>'),
    So('Does it tell or ask? Sort.', TA, [['How wet is it', 1], ['Zeidy is here', 0], ['Are you cold', 1], ['We ate soup', 0]], 'Asks: <b>How wet is it? Are you cold?</b>')
  ],
  L2: [
    T('We sat down. What is for supper? It is soup. How hot is it?', ['What', 'How'], 'Tap the words that start questions.', '<b>What</b> and <b>How</b> start questions.'),
    T('Where are the cups? They are in the box. When can we eat?', ['Where', 'When'], 'Tap the words that start questions.', '<b>Where</b> and <b>When</b> start questions.'),
    P('Which one is a question?', '', ['The roof is dry.', 'Is the roof dry?'], 1, '<b>Is</b> moved to the front. It asks: <b>Is the roof dry?</b>'),
    P('Which one is a statement?', '', ['We can go out.', 'Can we go out?'], 0, '<b>We can go out.</b> tells. It ends with a period.'),
    P('What kind of sentence is it?', '<b>Will it rain today?</b>', KS, 1, '<b>Will</b> is at the front. It asks. A question.'),
    P('What kind of sentence is it?', '<b>The sun is out.</b>', KS, 0, 'It tells something. A statement.')
  ],
  L3: [
    B('Can Eli come in?', 'Turn it into a question.', 'Move <b>can</b> to the front: <b>Can Eli come in?</b>', ['.'], { show: '<p class="spsent">Statement: Eli can come in.</p>' }),
    B('Are the chairs wet?', 'Turn it into a question.', 'Move <b>are</b> to the front: <b>Are the chairs wet?</b>', ['.'], { show: '<p class="spsent">Statement: The chairs are wet.</p>' }),
    B('Will Zeidy eat with us?', 'Turn it into a question.', 'Move <b>will</b> to the front: <b>Will Zeidy eat with us?</b>', ['.'], { show: '<p class="spsent">Statement: Zeidy will eat with us.</p>' }),
    B('Is the lamp on?', 'Turn it into a question.', 'Move <b>is</b> to the front: <b>Is the lamp on?</b>', ['.'], { show: '<p class="spsent">Statement: The lamp is on.</p>' }),
    B('Shmuli is in the sukkah.', 'Turn it into a statement.', 'Move <b>is</b> back after Shmuli. End with a period.', ['?'], { show: '<p class="spsent">Question: Is Shmuli in the sukkah?</p>' }),
    B('Abba can fix it.', 'Turn it into a statement.', 'Move <b>can</b> back after Abba. End with a period.', ['?'], { show: '<p class="spsent">Question: Can Abba fix it?</p>' })
  ],
  big: { label: 'Fix Shmuli\'s questions', pic: '/pics/core-f-cast-zaidy.webp', alt: 'Zeidy',
    lines: ['<b>Shmuli\'s questions for Zeidy:</b>', 'When did you build a sukkah. Did it rain? It rained a lot? Where did you eat.'],
    steps: [
      F('Three lines have the wrong end mark. Tap them.', ['When did you build a sukkah.', 'Did it rain?', 'It rained a lot?', 'Where did you eat.'], ['When did you build a sukkah.', 'It rained a lot?', 'Where did you eat.'], '<b>When</b> and <b>Where</b> ask: question marks. <b>It rained a lot</b> tells: a period.', { pay: 'You found all three!' }),
      B('When did you build a sukkah?', 'It asks. Fix the end mark.', '<b>When</b> asks. End with a question mark.', ['.'], { from: 'When did you build a sukkah.', to: 'When did you build a sukkah?' }),
      B('It rained a lot.', 'It tells. Fix the end mark.', 'It tells something. End with a period.', ['?'], { from: 'It rained a lot?', to: 'It rained a lot.' }),
      B('Where did you eat?', 'It asks. Fix the end mark.', '<b>Where</b> asks. End with a question mark.', ['.'], { from: 'Where did you eat.', to: 'Where did you eat?' }),
      B('What did you eat?', 'Add your own question for Zeidy.', 'A question asks and ends with ?: <b>What did you eat?</b> or <b>Who did you eat with?</b>', ['who', 'with', '.'], { alt: ['Who did you eat with?', 'What did you eat with?'], to: '*', show: '<p class="spsent">Use some of the words. End it the right way.</p>' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim used a period here. What went wrong?', wrote: 'Chaim wrote: <b>Can I have more soup.</b>',
    opts: ['It asks. It needs a question mark.', 'Soup needs a capital letter.', 'It is a fragment.'], right: 0,
    why: '<b>Can</b> is at the front. It asks. A question needs a question mark.', pay: 'Asking? Use a question mark!',
    fix: B('Can I have more soup?', 'Fix it. Build it the right way.', '<b>Can I have more soup?</b>', ['.']) },
  mixed: [
    P('Which one is a fragment?', '', ['Under the wet roof.', 'Eli sat under the roof.'], 0, '<b>Under the wet roof.</b> Who? What happened? It does not say.'),
    B('The wind blew hard.', 'Fix the fragment. Build the sentence.', 'Add what happened: <b>The wind blew hard.</b>', ['blow'], { show: '<p class="spsent">Fragment: <s>The wind.</s></p>' }),
    T('shmuli and eli dried the chairs.', ['shmuli', 'eli'], 'Tap the words that need a capital.', 'The first word gets a capital: <b>Shmuli</b>. A name too: <b>Eli</b>.'),
    W('Is it a sentence? Who\'s right?', '<b>Zeidy laughed.</b>', ['Naftali', 'It is a sentence.'], ['Chaim', 'It is a fragment.'], 0, '<b>Zeidy</b> (who) <b>laughed</b> (what he did). A sentence.')
  ],
  check: [
    P('Which end mark?', 'Who took my towel ___', EM, 1, '<b>Who</b> asks. <b>Who took my towel?</b>'),
    P('Which end mark?', 'The lamp is bright ___', EM, 0, 'It tells. <b>The lamp is bright.</b>'),
    So('Does it tell or ask? Sort.', TA, [['Is it late', 1], ['Abba is tired', 0], ['What did you see', 1], ['The cups are clean', 0]], 'Asks: <b>Is it late? What did you see?</b>'),
    B('Are the boys home?', 'Turn it into a question.', 'Move <b>are</b> to the front: <b>Are the boys home?</b>', ['.'], { show: '<p class="spsent">Statement: The boys are home.</p>' }),
    T('Eli is up. Why is it so cold? It is late. Who opened the window?', ['Why', 'Who'], 'Tap the words that start questions.', '<b>Why</b> and <b>Who</b> start questions.'),
    W('Which end mark? Who\'s right?', 'How many cups do we need ___', ['Eli', 'a question mark'], ['Shmuli', 'a period'], 0, '<b>How many</b> asks. A question mark.'),
    P('What kind of sentence is it?', '<b>Can Zeidy stay?</b>', KS, 1, '<b>Can</b> is at the front. It asks.'),
    P('What kind of sentence is it?', '<b>The chairs are dry now.</b>', KS, 0, 'It tells something. A statement.'),
    B('Will Abba come soon?', 'Turn it into a question.', 'Move <b>will</b> to the front: <b>Will Abba come soon?</b>', ['.'], { show: '<p class="spsent">Statement: Abba will come soon.</p>' }),
    B('Eli is in bed.', 'Turn it into a statement.', 'Move <b>is</b> back. End with a period.', ['?'], { show: '<p class="spsent">Question: Is Eli in bed?</p>' }),
    P('Which one is a question?', '', ['Is the soup ready?', 'The soup is ready.'], 0, '<b>Is the soup ready?</b> asks.'),
    So('Does it tell or ask? Sort.', TA, [['Where did it go', 1], ['It fell down', 0], ['Can you see it', 1], ['I see it', 0]], 'Asks: <b>Where did it go? Can you see it?</b>')
  ],
  done: { say: 'I can tell a statement from a question!', pic: '/pics/g1-sukkah-p7.webp', alt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah',
    made: 'The questions you fixed for Zeidy', home: 'ask someone at home three questions. Start one with why.' }
});
