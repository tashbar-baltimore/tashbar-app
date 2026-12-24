/* v2/app/reading/r4-5.js: Reading Level 4, Lesson 5: The message, with a reason from the story (RDG.L04.05). Seat RD.
   SOURCE: her Reaching Higher shape (canva.md section 4): a story in short chunks, questions that climb from recall to why to
   what do you think and why, one word-study strand (here: words that mean said), the message at the end. Our own story,
   The Wallet on the Bench (Avrumi of the Glen Avenue Crew; hashavas aveidah). Engine: ../grammar/gr-unit.js as it is.
   Rules taught: the message is the lesson the story teaches you; often, what a person learns at the end shows the message;
   give a reason from the story for the message.
   Two-right test: message picks never offer a second good lesson ('be kind' is left out); the wrong ones are details or ideas
   the story never teaches. Said-words: each blank is pinned by its mark or its scene (a ? for asked, Shh and a sleeping baby
   for whispered, Fire! for shouted); 'cried' is never in the sort (it can mean called out).
   Who's right?: Binyamin (we), Chaim (L2), Dovid (check); oops Yehuda. Avrumi, the story's boy, is never a Who's right? person.
   Builds on: Level 4, Lesson 4 (what the clues show). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var ix = function (t, ph) { var w = t.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g), p = ph.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g);
  for (var i = 0; i <= w.length - p.length; i++) { if (p.every(function (x, k) { return w[i + k] === x; })) return p.map(function (_, k) { return i + k; }); }
  throw new Error('ix: ' + ph); };
var RT = 'Who\'s right?', WF = 'Which word fits?', MS = 'What is the message?';
var CH = [
  'Avrumi and his little brother Moshe walk home from the park. Moshe stops by a bench. “Look!” he shouts. “A brown wallet!”',
  'Avrumi picks it up. Inside are a lot of dollars and a card with a name: Mr. Levy, 12 Glen Avenue.',
  '“We can buy ice cream for a year!” Moshe whispers. Avrumi shakes his head. “It is not ours,” he explains. “Mr. Levy must be so worried.”',
  'The boys walk to 12 Glen Avenue. Avrumi knocks. An old man opens the door. His eyes are red, and he looks upset.',
  '“Is this your wallet?” Avrumi asks. Mr. Levy gasps. “My wallet! I looked everywhere,” he cries. “The money is for my rent.”',
  'Mr. Levy holds out ten dollars. “Please take this,” he says. “No, thank you,” Avrumi answers. “Returning it is a mitzvah.”',
  'On the walk home, Moshe is quiet. Then he says, “Next time I find something, I will give it back too.” Avrumi smiles.'
];
var t1 = 'It is not ours, Avrumi explains. He gives the wallet back.',
  t2 = 'At the end, Moshe says he will give things back too.',
  t3 = 'The money is for my rent. Returning it is a mitzvah.';
var NS = { title: 'One Stone Each', pic: '/pics/g4-bridge-c7b.webp', alt: 'A white-bearded Zeidy in a black hat tells a story with his hands over mint tea and a chessboard while Binyamin and the boys listen; a dream picture shows men and boys each carrying one stone to a stone bridge over a river',
  text: 'Binyamin was sad. The crew’s bridge had broken, and he wanted to quit. Zeidy poured mint tea and told a story. \u201cIn my old village, the river was wide and fast. No one could cross it. One day, every man and boy carried one stone to the river. One stone is small. But day after day, the stones made a bridge.\u201d Zeidy smiled. \u201cYour crew can do it the same way. Each boy does one small part.\u201d Binyamin looked at his friends and nodded. \u201cLet’s try again tomorrow,\u201d he said.' };
RDU({
  pages: CH, pics: ['/pics/rd4-wallet-bench.webp', '/pics/rd4-wallet-bench.webp', '/pics/rd4-wallet-bench.webp', '/pics/rd4-wallet-returned.webp', '/pics/rd4-wallet-returned.webp', '/pics/rd4-wallet-returned.webp', '/pics/rd4-wallet-returned.webp'],
  alts: ['Avrumi holds a found wallet; his little brother points at it.', 'Avrumi holds a found wallet; his little brother points at it.', 'Avrumi holds a found wallet; his little brother points at it.', 'An old man hugs his wallet; Avrumi says no thank you to money.', 'An old man hugs his wallet; Avrumi says no thank you to money.', 'An old man hugs his wallet; Avrumi says no thank you to money.', 'An old man hugs his wallet; Avrumi says no thank you to money.'],
  id: 'rd-r4-5', code: 'RDG.L04.05', game: { game: 'word-tower', skill: 'RDG.L04.05' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell the message of a story, with a reason from the story.',
  builds: 'Level 4, Lesson 4: what the clues show',
  photos: [['/pics/rd4-wallet-bench.webp', 'Avrumi holds a found wallet; his little brother points at it'], ['/pics/rd4-wallet-returned.webp', 'An old man hugs his wallet; Avrumi says no thank you to money'], ['/pics/core-c45-cast-avrumi.webp', 'Avrumi, a boy of the Glen Avenue Crew']],
  hook: { label: 'The Wallet on the Bench', title: 'The message',
    pic: '/pics/rd4-wallet-bench.webp', alt: 'Avrumi holds a found wallet; his little brother points at it',
    lines: ['<b>A wallet full of money, on a bench.</b>', 'What would you do?', 'Today: find the message of a story.'] },
  hookb: P('What does Moshe find?', CH[0], ['a brown wallet', 'a little toy car', 'a red ball'], 0, 'He shouts: <b>A brown wallet!</b>', { pay: 'A wallet!' }),
  warm: [
    P('How does Dov feel?', 'Dov sees the big dog. He hides behind Abba. His hands shake.', ['scared', 'glad', 'sleepy'], 0, 'He hides, his hands shake: <b>scared</b>.'),
    P(WF, '<b>This gift is ___ you.</b>', ['for', 'four', 'fur'], 0, 'To give to you: <b>for</b>.')
  ],
  teach: [
    { label: 'the lesson for you', title: 'The message is the lesson', text: t1,
      steps: [['What does Avrumi do? <b>He gives it back.</b>', ix(t1, 'He gives the wallet back'), 'hA'], ['Why? <b>It is not ours.</b> The message: give back what is not yours.', ix(t1, 'It is not ours'), 'hD']],
      end: 'The message is the lesson the story teaches you.' },
    { label: 'what he learns', title: 'Look at the end', text: t2,
      steps: [['At the end, Moshe <b>learns</b> something.', ix(t2, 'At the end'), 'hA'], ['What he learns: <b>he will give things back too</b>.', ix(t2, 'he will give things back too'), 'hD']],
      end: 'Often, what a person learns at the end shows the message.' },
    { label: 'back it up', title: 'Back it up', text: t3,
      steps: [['Message: give it back. <b>Why?</b> Mr. Levy needs it.', ix(t3, 'The money is for my rent'), 'hA'], ['Another reason: <b>it is a mitzvah</b>.', ix(t3, 'Returning it is a mitzvah'), 'hD']],
      end: 'Give a reason from the story for the message.' }
  ],
  we: [
    P('What is inside the wallet?', CH[1], ['dollars and a card with a name', 'a key and a map of the park', 'a letter from Bubby'], 0, 'It says: <b>a lot of dollars and a card with a name</b>.', { hint: 'Read the second sentence.' }),
    T(CH[2], ['whispers', 'explains'], 'Tap the 2 words that mean said.', 'Moshe <b>whispers</b>. Avrumi <b>explains</b>.', { hint: 'Look right after each “ ”.' }),
    P('Why does Avrumi want to give it back?', CH[2], ['It is not his. Mr. Levy is worried.', 'He does not like ice cream at all.', 'He wants to get a big prize for it.'], 0, 'He explains: <b>It is not ours. Mr. Levy must be so worried.</b>', { hint: 'Read what Avrumi explains.' }),
    W(RT, CH[6] + ' ' + MS, ['Binyamin', 'Give back what you find. Moshe learns it at the end.'], ['Yehuda', 'Do not go to the park. You may lose things.'], 0, 'Binyamin backs it up: <b>Moshe learns it at the end</b>.', { c: ['Tzvi Hirsch', 'Ice cream is a good treat.'], hint: 'Who gives a reason from the story?', pay: 'Binyamin backed it up!' })
  ],
  levels: ['Level 1: find the message', 'Level 2: The Wallet on the Bench', 'Level 3: words that mean said'],
  L1: [
    P(MS, 'Chaim did not study. He did badly on the test. Next time, he studied every night and did well.', ['Study, and you will do better.', 'Tests are not fair to boys.', 'Never take a test at all.'], 0, 'He studied and did well: <b>study, and you will do better</b>.'),
    P(MS, 'Eli shared his ball with the new boy. Now they play together every day.', ['Sharing can make a friend.', 'Balls are fun to play with.', 'New boys do not play.'], 0, 'Now they play every day: <b>sharing can make a friend</b>.'),
    P(MS, 'Dov rushed and spilled the paint. Then he went slowly and made a fine picture.', ['Slow down to do a good job.', 'Paint is messy.', 'Never paint a picture in school.'], 0, 'Slowly, a fine picture: <b>slow down to do a good job</b>.'),
    P(MS, 'Naftali told the truth about the broken cup. Abba hugged him and thanked him.', ['Tell the truth.', 'Cups break very easily.', 'Abba likes cups.'], 0, 'Abba thanked him: <b>tell the truth</b>.'),
    P('What is a message?', '', ['the lesson the story teaches you', 'the name of the boy in it', 'the place where the story happens'], 0, 'The message is <b>the lesson the story teaches you</b>.'),
    P('Where can you often find the message?', '', ['in what a person learns at the end', 'in the first word', 'in the title of the story only'], 0, 'Look at <b>what a person learns at the end</b>.'),
    P('How do you back up a message?', '', ['Give a reason from the story.', 'Say it again in a louder voice.', 'Pick the longest answer.'], 0, '<b>Give a reason from the story.</b>')
  ],
  L2: [
    P('Why did Moshe shout?', CH[0], ['He found a wallet.', 'He fell down on the path.', 'He saw a dog.'], 0, 'He shouts: <b>A brown wallet!</b>'),
    P('How did Mr. Levy feel before the boys came?', CH[3], ['upset', 'happy', 'silly'], 0, 'Red eyes: <b>upset</b>.'),
    P('Why was the money so important?', CH[4], ['It was for his rent.', 'It was for a new car.', 'It was for ice cream.'], 0, 'He cries: <b>The money is for my rent.</b>'),
    W(RT, CH[5] + ' Why did Avrumi say no to the ten dollars?', ['Chaim', 'He did it for the mitzvah, not for money.'], ['Naftali', 'Ten dollars is too little for him.'], 0, 'Chaim backs it up: <b>Returning it is a mitzvah.</b>', { c: ['Dovid', 'He did not like Mr. Levy.'], pay: 'Chaim backed it up!' }),
    P('What does Moshe learn at the end?', CH[6], ['to give back what he finds', 'to keep what he finds', 'to stay away from all parks'], 0, 'He says: <b>I will give it back too.</b>'),
    P(MS, CH[6], ['Give back what you find.', 'Always walk home very fast.', 'Wallets are brown.'], 0, 'Moshe learns it: <b>give back what you find</b>.')
  ],
  L3: [
    So('How did he say it?', ['loudly', 'softly', 'as a question'], [['shouted', 0], ['yelled', 0], ['whispered', 1], ['said quietly', 1], ['asked', 2], ['wanted to know', 2]], 'Loudly: <b>shouted, yelled</b>. Softly: <b>whispered, said quietly</b>. A question: <b>asked, wanted to know</b>.'),
    P(WF, '<b>“Shh!” he ___. “The baby is sleeping.”</b>', ['whispered', 'shouted', 'cheered'], 0, 'A sleeping baby: <b>whispered</b>.'),
    P(WF, '<b>“Where is my hat?” Eli ___.</b>', ['asked', 'answered', 'explained'], 0, 'A question mark: <b>asked</b>.'),
    P(WF, '<b>“Fire! Get out!” the man ___.</b>', ['shouted', 'whispered', 'asked'], 0, 'Fire! Get out!: <b>shouted</b>.'),
    P(WF, '<b>“Do you want cake?” asked Abba. “Yes, please,” Eli ___.</b>', ['answered', 'asked', 'explained'], 0, 'Abba asked. Eli <b>answered</b>.'),
    B('The man shouted.', 'Fix it. Build it.', 'Fire! Run!: <b>shouted</b>.', ['whispered'], { show: fixit('“Fire! Run!” the man whispered.') })
  ],
  big: { label: 'The message card', pic: '/pics/rd4-wallet-returned.webp', alt: 'An old man hugs his wallet; Avrumi says no thank you to money',
    lines: ['<b>Make a message card for The Wallet on the Bench.</b>', 'What is the message? Back it up.'],
    steps: [
      P('What did Avrumi do?', '', ['He gave the wallet back.', 'He kept the money.', 'He bought ice cream for Moshe.'], 0, '<b>He gave the wallet back.</b>', { to: 'He did: gave the wallet back.' }),
      P(MS, '', ['Give back what you find.', 'Parks are fun.', 'Always carry a wallet with you.'], 0, '<b>Give back what you find.</b>', { to: 'Message: give back what you find.' }),
      P('Which reason backs it up?', '', ['“The money is for my rent.”', '“Look! A brown wallet!”', 'The boys walk home from the park.'], 0, 'Mr. Levy needed it: <b>The money is for my rent.</b>', { to: 'Reason: Mr. Levy needed it for his rent.' }),
      P('Who learned it at the end?', '', ['Moshe', 'Mr. Levy', 'a man at the park'], 0, '<b>Moshe</b>: I will give it back too.', { to: 'At the end: Moshe learns it.' }),
      B('Return what is not yours.', 'Build the message.', 'The message: <b>Return what is not yours.</b>', ['lose']),
      So('Sort them.', ['the message', 'a reason from the story', 'not in the story'], [['Give back what you find.', 0], ['Return what is not yours.', 0], ['The money is for his rent.', 1], ['Mr. Levy must be so worried.', 1], ['Mr. Levy has a dog.', 2], ['The boys keep the money.', 2]], 'The message, backed up <b>with reasons from the story</b>.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda has an answer. What went wrong?', wrote: 'What is the message? Yehuda says: <b>Wallets are brown.</b>',
    opts: ['That is a detail, not the lesson the story teaches.', 'Brown needs a capital.', 'Wallets needs no s.'], right: 0,
    why: 'A detail is not a lesson. The message: <b>Give back what you find.</b>', pay: 'Find the lesson!',
    fix: B('Give back what you find.', 'Fix it. Build it.', 'The message: <b>Give back what you find.</b>', ['brown'], { show: fixit('Wallets are brown.') }) },
  mixed: [
    P('Which sentence proves Yossi is hungry?', 'Yossi sits down. He looks at the clock. His tummy rumbles.', ['His tummy rumbles.', 'Yossi sits down.', 'He looks at the clock.'], 0, 'A tummy that rumbles: <b>hungry</b>.'),
    P('Why did Shaya smile?', 'Shaya was alone at the stop. Then Binyamin sat with him. Shaya smiled.', ['Binyamin sat with him.', 'He was alone.', 'The bus was very late.'], 0, '<b>Binyamin sat with him.</b>'),
    P('What does “all ears” mean?', 'Tell me the joke. I am all ears!', ['listening closely', 'having very big ears', 'feeling sleepy'], 0, 'Tell me: <b>listening closely</b>.'),
    P(WF, '<b>We waited ___ the bus.</b>', ['for', 'four', 'fur'], 0, 'Wait for something: <b>for</b>.')
  ],
  checkStory: NS,
  check: [
    P('What is the message of Zeidy\'s story?', NS.text, ['Small parts together make big things.', 'Rivers are wide and fast.', 'Tea is good when you are sad.'], 0, 'The small stones made a bridge: <b>But day after day, the stones made a bridge.</b>', { proof: false }),
    P('Each one did a small part. Prove it.', NS.text, ['Each one carried one stone.', 'Zeidy poured tea.', 'The river was fast.'], 0, 'It says: <b>One day, every man and boy carried one stone to the river.</b>'),
    P('Why did Zeidy tell the story?', NS.text, ['Binyamin wanted to quit.', 'Binyamin asked for tea.', 'The river was wide.'], 0, 'It says: <b>The crew\u2019s bridge had broken, and he wanted to quit.</b>', { also: [0] }),
    P('Why could no one cross the river?', NS.text, ['It was wide and fast.', 'It was frozen.', 'It was too small.'], 0, 'It says: the river was <b>wide and fast</b>.'),
    P('Is one stone a lot? Prove it.', NS.text, ['No. One stone is small.', 'Yes. One stone is a lot.', 'Yes. It is a whole bridge.'], 0, 'It says: <b>One stone is small.</b>'),
    P('What should the crew do, says Zeidy?', NS.text, ['Each boy does one small part.', 'Each boy goes home.', 'One boy does it all.'], 0, 'He says: <b>Each boy does one small part.</b>', { also: [9] }),
    P('Binyamin learned the message. Prove it.', NS.text, ['He wants to try again tomorrow.', 'He drinks his tea.', 'He goes to sleep.'], 0, 'He says: <b>\u201cLet\u2019s try again tomorrow,\u201d he said.</b>', { also: [11] }),
    P('Find a reason for the message.', NS.text, ['The stones made a bridge.', 'Zeidy poured mint tea.', 'Binyamin was sad.'], 0, 'Small stones, a big bridge: <b>But day after day, the stones made a bridge.</b>', { also: [5] }),
    P('How did Binyamin feel at the start?', NS.text, ['sad', 'glad', 'silly'], 0, 'It says: <b>Binyamin was sad.</b>'),
    P('What did Binyamin do after the story?', NS.text, ['He looked at his friends and nodded.', 'He ran out to the river.', 'He told Zeidy to stop.'], 0, 'It says: <b>Binyamin looked at his friends and nodded.</b>'),
    W(RT, CH[4] + ' How does Mr. Levy feel now?', ['Dovid', 'Very glad. He gasps, “My wallet!”'], ['Naftali', 'Angry at the boys.'], 0, 'Dovid uses the clue: <b>My wallet! I looked everywhere.</b>', { c: ['Tzvi Hirsch', 'Bored. He looked everywhere.'] }),
    P('Which reason backs up the message?', CH[5], ['Returning it is a mitzvah.', 'Mr. Levy holds out ten dollars.', '“No, thank you,” Avrumi answers.'], 0, '<b>Returning it is a mitzvah.</b>'),
    P('How do you back up a message?', '', ['Give a reason from the story.', 'Say it two times.', 'Pick the very first answer you see.'], 0, '<b>Give a reason from the story.</b>')
  ],
  done: { say: 'I can find the message!', pic: '/pics/rd4-wallet-returned.webp', alt: 'An old man hugs his wallet; Avrumi says no thank you to money',
    made: 'The message card', home: 'At home, tell a story. What is its message?' }
});
