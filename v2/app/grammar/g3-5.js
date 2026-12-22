/* v2/app/grammar/g3-5.js: Grammar Level 3, Lesson 5: Exclamations (strong feeling; "How sweet is it?" asks, "How sweet it is!" shows feeling).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 6, Exclamations). Our own sentences (her rule).
   The rules taught: an exclamation shows strong feeling and ends with an exclamation mark. The same words can be calm (a period) or strong (!),
   so every end-mark item says HOW it is said ("Abba says it calmly:", "Eli yells in surprise:"): one right mark each (MISTAKES 4).
   How/What: "How sweet is the frosting?" asks (is before the frosting); "How sweet the frosting is!" shows feeling (is at the end).
   Strong commands ("Stop!") are Lesson 6 (punctuating commands and exclamations): none here. Every exclamation is a whole sentence (no "What a mess!").
   Builds on: Lesson 4 (commands) and Lesson 2 (questions). Engine: gr-unit.js. Story: Shmuli's cake (g1-cake pages). Seat 3L2. */
var B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var EM3 = ['.', '?', '!'], K4 = ['Statement', 'Question', 'Command', 'Exclamation'], QE = ['Question', 'Exclamation'];
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, tell = function (s) { return '<p class="spsent">' + s + '</p>'; },
  ctx = function (w, s) { return '<p class="spsent">' + w + '<br><b>' + s + '</b></p>'; },
  ctxg = function (w, s) { return '<p class="spsent">' + w + '<br><b>' + s + '___</b></p>'; };   /* GR-FIX 2026-12-22: with ___ he puts the end mark on the sentence (the gap act, check S1) */
var BE = 'Build the exclamation.', BEH = 'Build the exclamation. Start with How.', BEW = 'Build the exclamation. Start with What.', WM = 'Which end mark fits?';
GRU({
  id: 'gr-g3-5', code: 'GRAM.L03.04', game: { game: 'switch-yard', skill: 'GRAM.L03.04' },
  alt: { 'How good this cake is!': ['How sweet this cake is!', 'How soft this cake is!'], 'What a big mess this is!': ['What a mess this is!'], 'This cake is so flat!': ['This cake is flat!'], 'Hop is so fast!': ['Hop is fast!'], 'The cake is flat now.': ['Now the cake is flat.', 'The cake is now flat.'] },
  skill: 'I can tell an exclamation from a question.',
  builds: 'Level 3, Lesson 4: commands',
  photos: [['/pics/g1-cake-p4.webp', 'Hop leaps toward the cake as Shmuli and Abba look on'], ['/pics/g1-cake-p7.webp', 'Zeidy opens the bakery door with a big smile'], ['/pics/g1-cake-p8.webp', 'Zeidy holds up a piece of the flat cake while everyone laughs']],
  hook: { label: 'Zeidy comes in', title: 'Strong <em>feeling</em>',
    pic: '/pics/g1-cake-p7.webp', alt: 'Zeidy opens the bakery door with his arms wide and a big smile',
    pair: [{ text: '<b>The cake is funny.</b>' }, { text: '<b>What a funny cake this is!</b>' }], point: 'Same idea. The second one shows strong feeling: an exclamation.',
    lines: ['Zeidy sees the flat cake.', 'He laughs: <b>What a funny cake this is!</b>', 'Today: exclamations.'] },
  hookb: P('How does Zeidy feel?', sh('What a funny cake this is!'), ['very calm and very quiet', 'full of strong feeling', 'sleepy'], 1, 'He laughs out loud. Strong feeling ends with an exclamation mark.', { pay: 'You felt it!' }),
  warm: [
    P('What is it?', sh('Rinse the bowl.'), ['a command (do it now)', 'not whole (no who)', 'a question (it asks)'], 0, 'It tells you to do it now. It is a command.'),
    W('Who is the subject? Who\'s right?', sh('Please close the door.'), ['Chaim', 'The subject is you. It is hidden.'], ['Dovid', 'The subject is the door. It gets closed.'], 0, 'Who should close it? <b>You</b>. The door is what you close.', { c: ['Avi', 'There is no subject. It is a fragment.'] })
  ],
  teach: [
    { label: 'strong feeling', title: 'An <em>exclamation</em> shows strong feeling.', text: 'The cake is so flat!',
      steps: [['Shmuli is very surprised.', []], ['It shows strong feeling. It is an exclamation.', [3, 4], 'hA'], ['An exclamation ends with an exclamation mark.', [5], 'hB']],
      end: 'Strong feeling? End with an exclamation mark.' },
    { label: 'calm or strong', title: 'The <em>feeling</em> picks the end mark.', text: 'Hop ate the frosting!', vs: 'Hop ate the frosting.',
      steps: [['Abba says sentence 1 calmly. A statement.', []], ['Shmuli shouts sentence 2 in shock.', [0, 1, 2, 3], 'hA'], ['Same words. Strong feeling: an exclamation mark.', [4], 'hB']],
      end: 'Calm: a period. Strong feeling: an exclamation mark.' },
    { label: 'How...!', title: '<em>How</em> can ask, or show feeling.', text: 'How sweet the frosting is!', vs: 'How sweet is the frosting?',
      steps: [['Sentence 1 asks. The word <b>is</b> comes before <b>the frosting</b>.', []], ['In sentence 2, the word <b>is</b> comes at the end.', [4], 'hA'], ['It shows strong feeling. It is an exclamation.', [5], 'hB']],
      end: 'How sweet is it? asks. How sweet it is! shows feeling.' }
  ],
  we: [
    P(WM, ctxg('Shmuli shouts with joy:', 'Zeidy is here'), EM3, 2, 'Shmuli shouts with joy. Strong feeling: <b>Zeidy is here!</b>', { hint: 'How does Shmuli say it?' }),
    W('Which end mark? Who\'s right?', ctx('Abba says it calmly:', 'The oven is hot'), ['Dovid', 'An exclamation mark. Ovens are hot!'], ['Avi', 'A period. Abba says it calmly.'], 1, 'Abba says it calmly. A calm statement ends with a period.', { hint: 'How does Abba say it?', pay: 'Avi is right!' }),
    B('How big the cake is!', BEH, 'The word <b>is</b> goes at the end, then the exclamation mark: <b>How big the cake is!</b>', ['?'], { show: tell('Eli is amazed. He is not asking. Show strong feeling.'), hint: 'Put is at the end.' }),
    P('Which one is an exclamation? The end marks are hidden.', '', ['How fast is Hop', 'How fast Hop is', 'Is Hop in the hall'], 1, '<b>How fast Hop is!</b> shows feeling. <b>How fast is Hop?</b> asks.', { hint: 'Where is the word is?' })
  ],
  levels: ['Level 1: which end mark?', 'Level 2: ask or feel?', 'Level 3: all four kinds'],
  L1: [
    P(WM, ctxg('Eli yells in surprise:', 'The cake fell'), EM3, 2, 'Eli yells in surprise. Strong feeling: an exclamation mark.'),
    P(WM, ctxg('Abba says it calmly:', 'The cake fell'), EM3, 0, 'Abba says it calmly. It tells. A period.'),
    P(WM, ctxg('Shmuli wants to know:', 'Did the cake fall'), EM3, 1, 'Shmuli asks. A question mark.'),
    P(WM, ctxg('Zeidy laughs with joy:', 'This cake is the best'), EM3, 2, 'Zeidy laughs with joy. Strong feeling: an exclamation mark.'),
    P(WM, ctxg('Abba tells Eli the plan:', 'We will bake again on Sunday'), EM3, 0, 'Abba tells the plan. A calm statement: a period.'),
    W('Which end mark? Who\'s right?', ctx('Shmuli gasps:', 'Hop is on the table'), ['Naftali', 'An exclamation mark. Shmuli gasps.'], ['Chaim', 'A question mark. It has the word is.'], 0, 'A gasp is strong feeling: <b>Hop is on the table!</b> It does not ask.', { c: ['Dovid', 'A period. It tells where Hop is.'] })
  ],
  L2: [
    P('Which one is an exclamation? The end marks are hidden.', '', ['How tall the cake is', 'How tall is the cake', 'Is the cake tall'], 0, 'The word <b>is</b> at the end and strong feeling: <b>How tall the cake is!</b>'),
    P('Which one asks? The end marks are hidden.', '', ['How soft the bun is', 'The bun is soft', 'How soft is the bun'], 2, 'The word <b>is</b> before the bun: it asks. <b>How soft is the bun?</b>'),
    P('Which one is an exclamation? The end marks are hidden.', '', ['What is in the bowl', 'What a big mess this is', 'Is the big bowl empty now'], 1, '<b>What a big mess this is!</b> shows strong feeling.'),
    So('Sort: question or exclamation?', QE, [['How sweet is it', 0], ['How sweet it is', 1], ['How fast Hop runs', 1], ['How fast does Hop run', 0]], 'Questions put the helper word before the subject: <b>is it, does Hop</b>.'),
    P('Which one shows strong feeling? The end marks are hidden.', '', ['Oh no, we made a huge mess', 'We used two big blue bowls', 'Will we clean up'], 0, '<b>Oh no, we made a huge mess!</b> shows strong feeling.'),
    W('What kind is it? The end mark is hidden.', sh('How hot the oven is'), ['Dovid', 'A question. It starts with the word How.'], ['Avi', 'An exclamation. It shows strong feeling.'], 1, 'The word <b>is</b> comes at the end. It shows feeling. It does not ask: How hot the oven is!', { c: ['Chaim', 'A command. It tells you about the oven.'] })
  ],
  L3: [
    So('Sort the four kinds.', K4, [['The cake is in the oven', 0], ['Is the cake ready', 1], ['Open the oven', 2], ['What a great smell this is', 3]], 'Tells, asks, tells you to do, shows strong feeling.'),
    So('Sort the four kinds.', K4, [['How big the cake is', 3], ['Pass me a plate', 2], ['Zeidy took a plate', 0], ['Who wants cake', 1]], 'Exclamation: <b>How big the cake is!</b> Command: <b>Pass me a plate.</b>'),
    B('How soft the frosting is!', BEH, 'The word <b>is</b> at the end, then the exclamation mark: <b>How soft the frosting is!</b>', ['?'], { show: tell('Shmuli loves the frosting. Show strong feeling.') }),
    B('What a big mess this is!', BEW, 'Strong feeling: <b>What a big mess this is!</b>', ['?'], { show: tell('Abba sees the flat cake. Show strong feeling.') }),
    B('How fast Hop is!', BEH, 'The word <b>is</b> at the end, then the exclamation mark: <b>How fast Hop is!</b>', ['?'], { show: tell('Eli sees Hop zoom by. Show strong feeling.') }),
    B('This cake is so flat!', BE, 'Strong feeling: <b>This cake is so flat!</b>', ['.'], { show: tell('Shmuli is shocked. Show strong feeling.') })
  ],
  big: { label: 'Shmuli\'s day, out loud', pic: '/pics/g1-cake-p4.webp', alt: 'Hop leaps through the air toward the cake as Shmuli and Abba look on',
    lines: ['<b>Shmuli\'s story:</b> the lines lost their end marks!', 'Each step says how it was said. Put the end marks back.'],
    steps: [
      So('Sort the four kinds.', K4, [['Shmuli and Abba baked', 0], ['Is it ready', 1], ['Hold the bowl', 2], ['How tall it is', 3]], 'Tells, asks, tells you to do, shows strong feeling.', { pay: 'All four kinds!' }),
      B('Hop jumped on the cake!', 'Shmuli shouts. Build it with the end mark.', 'Shmuli shouts in shock. Strong feeling: <b>Hop jumped on the cake!</b>', ['.'], { from: 'Hop jumped on the cake', to: 'Hop jumped on the cake!', show: ctx('Shmuli shouts in shock:', 'Hop jumped on the cake') }),
      B('Why did Hop jump?', 'Eli wants to know. Build it.', 'Eli asks. A question mark: <b>Why did Hop jump?</b>', ['!'], { from: 'why did Hop jump', to: 'Why did Hop jump?', show: ctx('Eli wants to know:', 'why did Hop jump') }),
      B('The cake is flat now.', 'Abba says it calmly. Build it.', 'Abba says it calmly. A period: <b>The cake is flat now.</b>', ['!'], { from: 'the cake is flat now', to: 'The cake is flat now.', show: ctx('Abba says it calmly:', 'the cake is flat now') }),
      B('How good this cake is!', 'Pick a word. Build what Zeidy says.', 'Any of them works: <b>How good this cake is!</b>', ['sweet', 'soft', '?'], { to: '*', show: tell('Zeidy tastes it and is so happy: <b>How ___ this cake is!</b>') })
    ] },
  oops: { who: 'Chaim', say: 'Zeidy laughed with joy. What went wrong?', wrote: 'Chaim wrote what Zeidy said:<br><b>What a funny cake this is.</b>',
    opts: ['It needs an exclamation mark.', 'It needs a question mark, because it starts with What.', 'It is not whole. It has no doing part.'], right: 0,
    why: 'Zeidy laughed with joy. Strong feeling: <b>What a funny cake this is!</b>', pay: 'Sharp eyes!',
    fix: B('What a funny cake this is!', 'Fix it. Build it.', 'Strong feeling: an exclamation mark.', ['.']) },
  mixed: [
    P('What is it?', sh('Can you fill the cup?'), ['a command (do it now)', 'not whole (no who)', 'a question (it asks)'], 2, 'It asks you something. It ends with a question mark. A question.'),
    P('Which line is written right?', '', ['Eli and I sang.', 'Eli and i sang.', 'eli and I sang.'], 0, 'A capital name and a capital <b>I</b>: <b>Eli and I sang.</b>'),
    P('Which question matches?', sh('Zeidy is hungry.'), ['Zeidy is hungry?', 'Is Zeidy hungry?', 'Hungry is Zeidy?'], 1, 'Move <b>is</b> to the front: <b>Is Zeidy hungry?</b>')
  ],
  check: [
    P(WM, ctxg('Eli cheers:', 'Our cake won first prize'), EM3, 2, 'Eli cheers. Strong feeling: an exclamation mark.'),
    P(WM, ctxg('Abba says it calmly:', 'The plates are in the sink'), EM3, 0, 'Abba says it calmly. A period.'),
    P(WM, ctxg('Shmuli asks:', 'Where is the frosting'), EM3, 1, 'Shmuli asks. A question mark.'),
    P('Which one is an exclamation? The end marks are hidden.', '', ['How long is the line', 'Is the line long', 'How long the line is'], 2, 'The word <b>is</b> at the end and strong feeling: <b>How long the line is!</b>'),
    So('Sort: question or exclamation?', QE, [['How big is Hop', 0], ['How big Hop is', 1], ['How warm the bun is', 1], ['How warm is the bun', 0]], 'Questions put <b>is</b> before the subject.'),
    W('Which end mark? Who\'s right?', ctx('Zeidy laughs out loud:', 'That bunny is so silly'), ['Avi', 'A period. It just tells us about the bunny.'], ['Naftali', 'An exclamation mark. Zeidy laughs out loud.'], 1, 'Zeidy laughs out loud. Strong feeling: an exclamation mark.', { c: ['Chaim', 'A question mark. It starts with That.'] }),
    B('How sweet this jam is!', BEH, 'The word <b>is</b> at the end, then the exclamation mark: <b>How sweet this jam is!</b>', ['?'], { show: tell('Eli loves the jam. Show strong feeling.') }),
    So('Sort the four kinds.', K4, [['Hop hid under the bench', 0], ['Where did Hop go', 1], ['Look under the bench', 2], ['What a sneaky bunny he is', 3]], 'Tells, asks, tells you to do, shows strong feeling.'),
    P('Which one shows strong feeling? The end marks are hidden.', '', ['Is the oven warm', 'The oven is on the left side', 'This oven is so hot'], 2, '<b>This oven is so hot!</b> shows strong feeling.'),
    B('Hop is so fast!', BE, 'Strong feeling: <b>Hop is so fast!</b>', ['.'], { show: tell('Shmuli is amazed. Show strong feeling.') }),
    P('What kind is it? The end mark is hidden.', sh('How tall is the cake'), ['a question', 'an exclamation', 'a command'], 0, 'The word <b>is</b> comes before the cake. It asks. A question.'),
    P(WM, ctxg('Abba wants to know:', 'Who ate the frosting'), EM3, 1, 'Abba asks. A question mark.')
  ],
  done: { say: 'I can write an exclamation!', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds up a piece of the flat cake while everyone laughs',
    made: 'Shmuli\'s story, with its end marks', home: 'Say one line calmly, then with strong feeling. Which end mark fits each?' }
});
