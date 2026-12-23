/* v2/app/reading/r4-3.js: Reading Level 4, Lesson 3: Explain a phrase that does not mean its plain words (RDG.L04.03). Seat RD.
   SOURCE: her Reaching Higher shape (canva.md section 4): a story in short chunks, questions that climb from recall to why to
   what do you think and why, one word-study strand (here: a figurative phrase), the message at the end. Our own story,
   Yehuda's Siyum (Yehuda of the Glen Avenue Crew, the Levels 4-5 cast). Engine: ../grammar/gr-unit.js as it is.
   Rules taught: some phrases do not mean their plain words; look at the words around the phrase for clues; put your
   meaning in its place and check that the sentence still makes sense.
   Two-right test: each meaning pick has one meaning the clue words pin; one wrong choice is the plain words (the mistake
   the lesson teaches), the other does not fit the clues. Every phrase sits next to its clue (hands shake, easy now, smiles).
   Who's right?: Avrumi (we), Tzvi Hirsch (L2), Chaim (check); oops Dovid. Yehuda, the story's boy, is never a Who's right? person.
   Builds on: Level 4, Lesson 2 (a character's reason; a word's meaning from the words around it). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var ix = function (t, ph) { var w = t.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g), p = ph.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g);
  for (var i = 0; i <= w.length - p.length; i++) { if (p.every(function (x, k) { return w[i + k] === x; })) return p.map(function (_, k) { return i + k; }); }
  throw new Error('ix: ' + ph); };
var RT = 'Who\'s right?', PR = 'Which sentence proves it?';
var CH = [
  'Tomorrow is the class siyum. Yehuda will say a long Mishnah in front of everyone. Tonight he has butterflies in his stomach. His hands shake, and he cannot sleep.',
  '“I am all ears,” says Abba. He sits down and looks right at Yehuda. “Say it for me.” Yehuda says the Mishnah. He mixes up two words.',
  '“Let\'s hit the books,” says Abba. They open the Mishnayos. They read the Mishnah again and again, for a whole hour.',
  'At last Yehuda says it with no mistakes. “That was a piece of cake!” he says. It is easy now.',
  'In the morning, little Moishy is sick in bed. Ima is busy. “Can you lend a hand?” she asks Yehuda. “Please keep an eye on Moishy while I make tea.”',
  'Yehuda sits by Moishy\'s bed. He watches him and reads him a story. Ima comes back with the tea. “Thank you for your help,” she says.',
  'At the siyum, Yehuda stands up. He sees Abba smile. He takes a deep breath and says the Mishnah. Every word is right!',
  'After the siyum, Yehuda is on cloud nine. He smiles and smiles. “I did it!” he says. Abba gives him a big hug.'
];
var t1 = 'Yehuda has butterflies in his stomach. His hands shake.',
  t2 = 'Now the Mishnah is a piece of cake. It is easy.',
  t3 = 'Yehuda is on cloud nine. He smiles and smiles.';
/* the check's new story (QA 2026-12-23 review: fresh phrases, each with its clue; he taps the clue sentence) */
var NS = { title: 'The Lost Paper', pic: '/pics/core-c45-b1-ch6.webp', alt: 'Dovid lies flat on the classroom floor and slides a taped ruler behind an old radiator toward a yellow paper while the other boys kneel around',
  text: 'Dovid dropped his homework paper. It slid behind the old radiator. His heart sank. He looked at the floor and almost cried. Now Dovid was in a pickle. He needed that paper for class. The boys put their heads together. They thought of a plan and tried it. Dovid taped a ruler to a stick. Getting the paper out was no walk in the park. It took ten tries. At last the paper slid out. Dovid was on top of the world. He jumped up and gave a big cheer. One minute later, the bell rang. That was a close call!' };
RDU({
  pages: CH, pics: ['/pics/rd4-yehuda-butterflies.webp','/pics/rd4-yehuda-butterflies.webp','/pics/rd4-yehuda-butterflies.webp','/pics/rd4-yehuda-butterflies.webp','/pics/rd4-yehuda-helps-moishy.webp','/pics/rd4-yehuda-helps-moishy.webp','/pics/rd4-yehuda-siyum.webp','/pics/rd4-yehuda-siyum.webp'],
  alts: ['Night at the table: Yehuda sits by an open Mishnayos, nervous, his hands shaking','Night at the table: Yehuda sits by an open Mishnayos, nervous, his hands shaking','Night at the table: Yehuda sits by an open Mishnayos, nervous, his hands shaking','Night at the table: Yehuda sits by an open Mishnayos, nervous, his hands shaking','Morning: Yehuda sits by little Moishy\'s bed and reads him a story','Morning: Yehuda sits by little Moishy\'s bed and reads him a story','The class siyum: Yehuda stands at the front and says his Mishnah with a proud smile','The class siyum: Yehuda stands at the front and says his Mishnah with a proud smile'],
  id: 'rd-r4-3', code: 'RDG.L04.03', game: { game: 'word-tower', skill: 'RDG.L04.03' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can explain a phrase that does not mean its plain words.',
  builds: 'Level 4, Lesson 2: a word\'s meaning from the words around it',
  photos: [['/pics/rd4-yehuda-butterflies.webp', 'Yehuda at night, nervous, by his Mishnayos'], ['/pics/rd4-yehuda-helps-moishy.webp', 'Yehuda reads to little Moishy'], ['/pics/rd4-yehuda-siyum.webp', 'Yehuda says his Mishnah at the siyum']],
  hook: { label: 'Yehuda\'s Siyum', title: 'What does the phrase mean?',
    pic: '/pics/rd4-yehuda-butterflies.webp', alt: 'Night at the table: Yehuda sits by an open Mishnayos, nervous, his hands shaking',
    lines: ['<b>Yehuda has butterflies in his stomach!</b>', 'Did he eat a bug? No!', 'Today: find what a phrase really means.'] },
  hookb: P('What will Yehuda do at the siyum?', CH[0], ['say a long Mishnah', 'sing a song alone', 'give out the cake'], 0, 'It says: <b>Yehuda will say a long Mishnah.</b>', { pay: 'A Mishnah!' }),
  warm: [
    P('Why did Eli bring a sweater?', 'The wind is cold today. Eli brings a sweater to school.', ['The wind was cold.', 'He wanted to give it away.', 'His shirt was torn.'], 0, 'It says: <b>The wind is cold.</b>'),
    P('What does benefactor mean?', 'Reb Chaim paid for the new sefarim. He was the shul\'s benefactor.', ['a person who helps', 'a person who reads a lot', 'a person who sells sefarim'], 0, 'He paid for the sefarim: <b>a person who helps</b>.')
  ],
  teach: [
    { label: 'not the plain words', title: 'Not the plain words', text: t1,
      steps: [['Real butterflies? <b>No!</b>', ix(t1, 'butterflies in his stomach'), 'hA'], ['A clue: <b>his hands shake</b>. He is nervous.', ix(t1, 'His hands shake'), 'hD']],
      end: 'Some phrases do not mean their plain words.' },
    { label: 'clues around it', title: 'Look at the words around it', text: t2,
      steps: [['<b>a piece of cake</b>: is there cake? No.', ix(t2, 'a piece of cake'), 'hA'], ['The words around it: <b>It is easy.</b>', ix(t2, 'It is easy'), 'hD']],
      end: 'Look at the words around the phrase for clues.' },
    { label: 'check it', title: 'Put your meaning in its place', text: t3,
      steps: [['Try a meaning: <b>very happy</b>.', ix(t3, 'on cloud nine'), 'hA'], ['Yehuda is very happy. He smiles and smiles. <b>It makes sense!</b>', ix(t3, 'He smiles and smiles'), 'hD']],
      end: 'Put your meaning in its place. Does the sentence still make sense?' }
  ],
  we: [
    P('What does “butterflies in his stomach” mean?', CH[0], ['He feels nervous.', 'He ate some bugs at supper.', 'He feels very sleepy.'], 0, 'His hands shake. He cannot sleep: <b>he feels nervous</b>.', { hint: 'Look at his hands. Can he sleep?' }),
    T(CH[0], ['shake', 'sleep'], 'Tap what his hands do. Tap what he cannot do.', 'His hands <b>shake</b>. He cannot <b>sleep</b>.', { hint: 'Read the last sentence.' }),
    P('What does “all ears” mean?', CH[1], ['listening closely', 'having very big ears', 'falling asleep'], 0, 'Abba sits and looks at him: <b>listening closely</b>.', { hint: 'What does Abba do next?' }),
    W(RT, CH[2] + ' What does “hit the books” mean?', ['Avrumi', 'Learn hard. They read it again and again.'], ['Naftali', 'Close the books and go to bed.'], 0, 'Avrumi uses the clue: <b>again and again, for a whole hour</b>.', { c: ['Binyamin', 'Read for one minute, then stop.'], hint: 'Who uses a clue?', pay: 'Avrumi used the clue!' })
  ],
  levels: ['Level 1: what does it mean?', 'Level 2: Yehuda\'s Siyum', 'Level 3: more phrases'],
  L1: [
    P('What does “a piece of cake” mean?', 'The spelling test was a piece of cake. Avi got every word right.', ['very easy', 'a snack at school', 'very hard'], 0, 'Every word right: <b>very easy</b>.'),
    P('What does “lend a hand” mean?', 'The boxes are heavy. “Can you lend a hand?” asks Abba.', ['help', 'give your hand away', 'clap'], 0, 'Heavy boxes: Abba wants <b>help</b>.'),
    P('What does “raining cats and dogs” mean?', 'It is raining cats and dogs. The street is full of big puddles.', ['raining very hard', 'pets falling from the sky', 'a little rain'], 0, 'Big puddles: <b>raining very hard</b>.'),
    P('What does “in hot water” mean?', 'Shmuli broke the window. Now he is in hot water.', ['in trouble', 'taking a bath', 'very warm'], 0, 'He broke a window: <b>in trouble</b>.'),
    P('What does “keep an eye on” mean?', 'Please keep an eye on the soup. Do not let it boil over.', ['watch', 'put your eye in it', 'taste'], 0, 'Do not let it boil over: <b>watch</b> it.'),
    P('How do you find what a phrase means?', '', ['Look at the words around it.', 'Read only the first word.', 'Skip it and go on.'], 0, '<b>Look at the words around it.</b>'),
    P('“I am all ears.” Are his ears big?', '', ['No. It means he is listening.', 'Yes. His ears are huge.', 'Yes. He has four ears.'], 0, 'It does not mean its plain words: <b>he is listening</b>.')
  ],
  L2: [
    P('Why was Yehuda nervous?', CH[0], ['He had to say a Mishnah in front of everyone.', 'He ate too much at supper.', 'He saw a bug in the yard.'], 0, 'It says: <b>in front of everyone</b>.'),
    P('How did Abba show he was all ears?', CH[1], ['He sat down and looked right at Yehuda.', 'He put his hands over his ears.', 'He went to read a book.'], 0, 'It says: <b>He sits down and looks right at Yehuda.</b>'),
    P('What does “hit the books” mean here?', CH[2], ['learn hard', 'close the books', 'buy new books'], 0, 'They read it <b>again and again</b>: learn hard.'),
    W(RT, CH[3] + ' What does “a piece of cake” mean here?', ['Tzvi Hirsch', 'Very easy. It says: It is easy now.'], ['Dovid', 'He ate some cake. It says cake.'], 0, 'Tzvi Hirsch uses the clue: <b>It is easy now.</b>', { c: ['Binyamin', 'It was still very hard to say.'], pay: 'Tzvi Hirsch used the clue!' }),
    P('What does “lend a hand” mean?', CH[4], ['help', 'give away a hand', 'wave'], 0, 'Ima is busy: she needs <b>help</b>.'),
    P('How did Yehuda keep an eye on Moishy?', CH[5], ['He watched him.', 'He put his eye on him.', 'He went out to play.'], 0, 'It says: <b>He watches him.</b>'),
    P('What does “on cloud nine” mean?', CH[7], ['very happy', 'up in the sky', 'very tired'], 0, 'He smiles and smiles: <b>very happy</b>.')
  ],
  L3: [
    P('What does “over the moon” mean?', 'Chaim got a new bike. He is over the moon!', ['very happy', 'up in space', 'sad'], 0, 'A new bike: <b>very happy</b>.'),
    P('What does “in a jam” mean?', 'Naftali lost his bus pass. Now he is in a jam.', ['in trouble', 'in a jar of jam', 'at home'], 0, 'He lost his pass: <b>in trouble</b>.'),
    P('What does “a breeze” mean?', 'The math test was a breeze. Dov was done in five minutes.', ['very easy', 'a cold wind', 'very long'], 0, 'Done in five minutes: <b>very easy</b>.'),
    P('What does “cold feet” mean?', 'Eli wanted to jump in the pool. Then he got cold feet and stepped back.', ['felt afraid', 'his feet were cold', 'felt happy'], 0, 'He stepped back: he <b>felt afraid</b>.'),
    B('Abba needs help.', 'Say it in plain words. Build it.', 'Lend a hand: <b>help</b>.', ['hand'], { show: '<p class="spsent">Abba says, “Can you lend a hand?”</p>' }),
    So('Read the clue. What does each phrase mean?', ['very happy', 'very easy', 'in trouble'], [['A new bike! Chaim is over the moon.', 0], ['He got a prize. He is on cloud nine.', 0], ['Done in five minutes. It was a breeze.', 1], ['No mistakes. It was a piece of cake.', 1], ['He broke a window. He is in hot water.', 2], ['He lost his bus pass. He is in a jam.', 2]], 'The clue tells you. Happy: <b>a new bike, a prize</b>. Easy: <b>done fast, no mistakes</b>. Trouble: <b>a broken window, a lost pass</b>.')
  ],
  big: { label: 'The phrase card', pic: '/pics/rd4-yehuda-siyum.webp', alt: 'The class siyum: Yehuda stands at the front and says his Mishnah with a proud smile',
    lines: ['<b>Make a phrase card for Yehuda\'s Siyum.</b>', 'Find each phrase and say it in plain words.'],
    steps: [
      P('Which phrase shows Yehuda was nervous?', '', ['butterflies in his stomach', 'a piece of cake', 'on cloud nine'], 0, '<b>Butterflies in his stomach</b>: nervous.', { to: 'Nervous: butterflies in his stomach.' }),
      P('What does “a piece of cake” mean?', 'Yehuda says, “That was a piece of cake!”', ['very easy', 'a snack', 'very slow'], 0, '<b>Very easy.</b>', { to: 'A piece of cake: very easy.' }),
      P('Which clue shows it was easy?', 'At last Yehuda says it with no mistakes. “That was a piece of cake!” he says. It is easy now.', ['It is easy now.', 'At last Yehuda says it.', 'Yehuda opens his Mishnah.'], 0, 'The clue: <b>It is easy now.</b>', { to: 'Clue: “It is easy now.”' }),
      P('What does “on cloud nine” mean?', '', ['very happy', 'high in a cloud', 'very sleepy'], 0, '<b>Very happy.</b>', { to: 'On cloud nine: very happy.' }),
      B('Yehuda is very happy.', 'Say it in plain words. Build it.', 'In plain words: <b>Yehuda is very happy.</b>', ['sad'], { show: '<p class="spsent">Yehuda is on cloud nine.</p>' }),
      So('Sort the clues.', ['nervous', 'easy', 'happy'], [['His hands shake.', 0], ['He cannot sleep.', 0], ['It is easy now.', 1], ['He says it with no mistakes.', 1], ['He smiles and smiles.', 2], ['“I did it!” he says.', 2]], 'Each clue shows what the phrase means.')
    ] },
  oops: { who: 'Dovid', say: 'Dovid has an answer. What went wrong?', wrote: 'What does “all ears” mean? Dovid says: <b>Abba has very big ears.</b>',
    opts: ['He read the plain words. It means Abba is listening.', 'Ears needs a capital.', 'Abba needs a small a.'], right: 0,
    why: 'Abba sits and looks right at Yehuda: <b>he is listening</b>.', pay: 'Not the plain words!',
    fix: B('Abba is listening.', 'Fix it. Build it.', 'All ears: <b>Abba is listening.</b>', ['ears'], { show: fixit('Abba has very big ears.') }) },
  mixed: [
    P('Why did he say he had no money?', 'The young man was rich. But he thought, “I do not want to embarrass him.”', ['He did not want to embarrass the man.', 'He had lost all of his money.', 'He did not like the man at all.'], 0, 'He thought: <b>I do not want to embarrass him.</b>'),
    P('What does disguised mean?', 'The servant was disguised as a merchant. No one knew him.', ['dressed up as someone else', 'very hungry', 'fast asleep'], 0, 'No one knew him: <b>dressed up as someone else</b>.'),
    P('Which word fits?', '<b>We have a test next ___.</b>', ['week', 'weak', 'wick'], 0, 'Seven days: <b>week</b>.'),
    P('Which sentence proves Avi is tired?', 'Avi yawns and rubs his eyes. Then he picks up a book. He sits on the couch.', ['Avi yawns and rubs his eyes.', 'Then he picks up a book.', 'He sits on the couch.'], 0, 'Yawns and rubs his eyes: <b>he is tired</b>.')
  ],
  checkStory: NS,
  check: [
    P('His heart sank. Which sentence proves he was sad?', NS.text, ['He looked at the floor and almost cried.', 'Dovid dropped his homework paper.', 'At last the paper slid out.'], 0, 'It says: <b>He looked at the floor and almost cried.</b>'),
    P('Dovid was in a pickle. Which sentence shows why?', NS.text, ['It slid behind the old radiator.', 'The boys put their heads together.', 'He jumped up and gave a big cheer.'], 0, 'It says: <b>It slid behind the old radiator.</b>', { also: [5] }),
    P('The boys put their heads together. What did they do?', NS.text, ['They thought of a plan and tried it.', 'They bumped their heads.', 'They went out to play.'], 0, 'It says: <b>They thought of a plan and tried it.</b>'),
    P('Getting it out was not easy. Prove it.', NS.text, ['It took ten tries.', 'At last the paper slid out.', 'Dovid taped a ruler to a stick.'], 0, 'It says: <b>It took ten tries.</b>'),
    P('Dovid was on top of the world. Prove he was happy.', NS.text, ['He jumped up and gave a big cheer.', 'He needed that paper for class.', 'It took ten tries.'], 0, 'It says: <b>He jumped up and gave a big cheer.</b>'),
    P('That was a close call! Which sentence shows why?', NS.text, ['One minute later, the bell rang.', 'Dovid taped a ruler to a stick.', 'His heart sank.'], 0, 'It says: <b>One minute later, the bell rang.</b>'),
    P('Where did the paper go?', NS.text, ['behind the old radiator', 'into the trash', 'out the window'], 0, 'It says: <b>It slid behind the old radiator.</b>'),
    P('How did the boys get the paper out?', NS.text, ['with a ruler taped to a stick', 'with a broom', 'with their hands'], 0, 'It says: <b>Dovid taped a ruler to a stick.</b>'),
    P('What does “under the weather” mean?', 'Moshe is under the weather. He has a cough and stays in bed.', ['sick', 'out in the rain', 'very happy'], 0, 'A cough, in bed: <b>sick</b>.'),
    P('What does “all ears” mean?', 'Tell me the story. I am all ears!', ['listening closely', 'having big ears', 'about to cry'], 0, 'Tell me: <b>listening closely</b>.'),
    W(RT, 'It is very late. Abba yawns. “Time to hit the hay,” he says. What does “hit the hay” mean?', ['Chaim', 'Go to sleep. It is late, and Abba yawns.'], ['Naftali', 'Hit a pile of hay.'], 0, 'Chaim uses the clues: <b>It is late. Abba yawns.</b>', { c: ['Avrumi', 'Eat a big supper.'] }),
    P('How can you tell what a phrase means?', '', ['Look at the words around it.', 'Read the first word only.', 'Look at the page number.'], 0, '<b>Look at the words around it.</b>'),
    P('What does “lend a hand” mean?', 'The table is heavy. Please lend a hand!', ['help', 'shake hands', 'wave hello'], 0, 'A heavy table: <b>help</b>.'),
    P('What does “break the ice” mean?', 'The new boy is quiet. Dovi tells a funny story to break the ice. Soon they all talk.', ['help everyone start to talk', 'crack some ice', 'make everyone quiet'], 0, 'Soon they all talk: <b>help everyone start to talk</b>.'),
    P('What does “in hot water” mean?', 'Dov did not do his homework. Now he is in hot water.', ['in trouble', 'in the bath', 'in the pool'], 0, 'No homework: <b>in trouble</b>.'),
    P('Which sentence is the clue?', 'The baby is asleep. “Zip your lip,” says Ima. Do not wake him.', ['The baby is asleep.', 'Ima says it.', 'Zip your lip.'], 0, 'The baby is asleep, so <b>be quiet</b>. That is the clue.'),
    P('What does “cold feet” mean?', 'Avi got cold feet and did not jump.', ['felt afraid', 'had wet socks', 'felt brave'], 0, 'He did not jump: he <b>felt afraid</b>.')
  ],
  done: { say: 'I can explain a phrase!', pic: '/pics/rd4-yehuda-siyum.webp', alt: 'The class siyum: Yehuda stands at the front and says his Mishnah with a proud smile',
    made: 'The phrase card', home: 'At home, find a phrase that does not mean its plain words.' }
});
