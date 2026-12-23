/* v2/app/reading/r3-5.js: Reading Level 3, Lesson 5: The message of the story (RDG.L03.05). Seat RD.
   SOURCE: her Reaching Higher (canva.md section 4): "Each story ends with: What is the message?"; her synonym strand (she asks for three
   words that mean cry; this story is a search, so: words that mean look). Our own story, The Lost Tooth, on the library's g1-tooth
   pictures. Its message is a middah: do not blame before you know (judge others favorably). Engine: ../grammar/gr-unit.js as it is.
   Rule 11: present tense; no -ed/-ing/-est word over 4 letters ('blame', never 'blamed').
   Rules taught: the message is a lesson the story teaches us; look at what a person learns at the end; a message fits all of us, not
   just the people in the story.
   Two-right test: every 'What is the message?' offers one lesson and two details or facts from the little story (a detail is never a
   lesson); 'Which story has the same message?' offers one story with that lesson and two plain facts; the words-that-mean-look sort has
   3 bins of 2 cards and no card that fits two bins (peek, spot / dash, race / munch, bite).
   Who's right?: Yehuda (we), Naftali (L2), Avrumi (check). Builds on: Level 3, Lesson 4 (what do you think, and why). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WM = 'What is the message?', SM = 'Which story has the same message?';
var CH = [
  'Shmuli has a loose tooth. He wiggles it with his finger. Eli looks on.',
  'At lunch, Shmuli bites his toast with jam. Pop! The tooth is out.',
  'Shmuli puts his hands on his mouth. He looks at his plate. But the tooth is not there!',
  'They all hunt for it. Shmuli looks under the table. Abba lifts the cloth. Eli peeks in a cup.',
  'Then Shmuli looks at Hop. “Did Hop eat my tooth?” Eli says, “Wait. Do not blame Hop yet. We do not know.”',
  'Shmuli checks Hop with care. Hop is fine. He just wants a pat.',
  'Eli picks up the toast. He looks at it close. There, stuck in the jam, is the tiny tooth!',
  'Shmuli grins and holds up his tooth. “I am glad we did not blame Hop,” he says. “You were right, Eli.”'
];
/* RD-NEWCHECK2: the check is on a NEW story, "The Hard Page" (library picture g2-story-c1p4, unused elsewhere); its message is
   "keep trying, even when it is hard", and the story never says the message, he finds it. Then 2 questions back on The Lost Tooth. */
var NS = { title: 'The Hard Page', pic: '/pics/g2-story-c1p4.webp',
  alt: 'Shmuli, frowning, erases his page while two crumpled papers sit on the desk, with Hop in a basket behind him',
  text: 'Shmuli has to write a story for Rebbe. He writes a line, but he does not like it. He crumples the page. He tries again. Still not good! Now two balls of paper sit on the desk. Shmuli frowns and rubs out a word. Hop peeks from his basket. Shmuli wants to quit. Then he thinks, \u201cJust one line at a time.\u201d He tries one more time. At last his page is full. Rebbe smiles at the page. Shmuli is glad he did not give up.' };
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/g1-tooth-p1.webp','/pics/g1-tooth-p2.webp','/pics/g1-tooth-p3.webp','/pics/g1-tooth-p5.webp','/pics/g1-tooth-p6.webp','/pics/g1-tooth-p6.webp','/pics/g1-tooth-p7.webp','/pics/g1-tooth-p8.webp'],
  alts: ['Close-up of Shmuli, eyes crossed, wiggling a loose front tooth with his finger while Eli watches; Hop peeks over the top of the bread box', 'Shmuli, smiling with his eyes shut, bites a slice of toast with jam and a tiny white tooth sticks out of the bite, with pop lines; Eli watches with his chin on his hands and Hop hides under the tablecloth', 'Shmuli covers his mouth with both hands in surprise and Eli gasps while Abba, in an apron at the counter, turns around smiling; Hop peeks from under the tablecloth', 'Shmuli crawls on the floor under the table, Abba lifts the tablecloth and Eli peers into a cup, all searching; Hop\'s eyes show from under a chair', 'Eli lifts the lid of the jam jar and peers in while Shmuli gently checks Hop, who lies on a cloth on the table looking ticklish and happy', 'Eli lifts the lid of the jam jar and peers in while Shmuli gently checks Hop, who lies on a cloth on the table looking ticklish and happy', 'Eli holds up the bitten toast and points at a tiny tooth stuck in the jam while Shmuli and Abba lean in with delight; Hop peeks over the table edge', 'Shmuli grins with a gap in his front teeth and holds up the tiny tooth on his fingertip while Eli and Abba laugh; Hop peeks from Abba\'s apron pocket'],
  id: 'rd-r3-5', code: 'RDG.L03.05', game: { game: 'word-tower', skill: 'RDG.L03.05' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell the message of a story.',
  builds: 'Level 3, Lesson 4: what do you think, and why?',
  photos: [['/pics/g1-tooth-p1.webp', 'Shmuli, eyes crossed, wiggles a loose front tooth with his finger while Eli watches'], ['/pics/g1-tooth-p5.webp', 'Shmuli crawls under the table, Abba lifts the tablecloth and Eli peers into a cup, all searching'], ['/pics/g1-tooth-p7.webp', 'Eli holds up the bitten toast and points at a tiny tooth stuck in the jam while Shmuli and Abba lean in']],
  hook: { label: 'The Lost Tooth', title: 'What is the message?',
    pic: '/pics/g1-tooth-cover.webp', alt: 'Shmuli grins at the table showing a gap in his front teeth and holding a bitten slice of toast with jam while Eli looks amazed',
    lines: ['<b>Shmuli loses a tooth at lunch.</b>', 'Then the tooth is lost too!', 'Today: find the lesson of the story.'] },
  hookb: P('What does Shmuli have?', CH[0], ['a loose tooth', 'a new red pen', 'a bad cold'], 0, 'It says: <b>Shmuli has a loose tooth.</b>', { pay: 'A loose tooth!' }),
  warm: [
    P('Abba is kind. Which reason fits?', '', ['He helps look for the tooth.', 'He has a blue apron on today.', 'He is tall.'], 0, 'It shows he cares: <b>He helps look for the tooth.</b>'),
    P('How does Shmuli feel now?', CH[2], ['upset', 'sleepy', 'hungry'], 0, 'Hands on his mouth, and the tooth is gone: he is <b>upset</b>.')
  ],
  teach: [
    { label: 'the message', title: 'A lesson for us', text: 'Do not blame Hop yet.',
      steps: [['Eli says: <b>Do not blame Hop yet</b>.', [0, 1, 2, 3, 4], 'hA'], ['That is a lesson for us too.', [2], 'hD']],
      end: 'The message is a lesson the story teaches us.' },
    { label: 'the end', title: 'What does he learn?', text: 'I am glad we did not blame Hop.',
      steps: [['At the end, Shmuli is <b>glad</b>.', [2], 'hA'], ['He learns: <b>do not blame</b> before you know.', [5, 6], 'hD']],
      end: 'Look at what he learns at the end.' },
    { label: 'for all of us', title: 'Not just about Hop', text: 'Do not blame before you know.',
      steps: [['It is not just about Hop.', [2], 'hB'], ['It is for all of us: <b>do not blame before you know</b>.', [0, 1, 2, 3, 4, 5], 'hD']],
      end: 'A message fits all of us, not just the story.' }
  ],
  we: [
    P('What does Eli tell Shmuli?', CH[4], ['Do not blame Hop yet.', 'Give Hop a carrot to eat.', 'Look in the oven.'], 0, 'Eli says: <b>Do not blame Hop yet.</b>', { hint: 'Find what Eli says.' }),
    W(RT, 'Shmuli says, “I am glad we did not blame Hop. You were right, Eli.” What is the message?', ['Yehuda', 'Do not blame before you know. Shmuli learns it.'], ['Avi', 'Teeth are small. The tooth is tiny.'], 0, 'The lesson: <b>do not blame before you know</b>.', { c: ['Naftali', 'Jam is sweet. They eat toast.'], hint: 'A message is a lesson, not a fact.', pay: 'Yehuda got it!' }),
    P('Which line shows the message?', '', ['Do not blame Hop yet.', 'The tooth is out.', 'Abba lifts the cloth.'], 0, '<b>Do not blame Hop yet.</b> That is the lesson.', { hint: 'Which one is a lesson?' }),
    P('Is the message just about Hop?', '', ['No. It is for all of us.', 'Yes. It is just for Hop.', 'Yes. It is for bunnies.'], 0, '<b>No. It is for all of us.</b>', { hint: 'Who can learn it?' })
  ],
  levels: ['Level 1: the message of a little story', 'Level 2: the message of The Lost Tooth', 'Level 3: message or detail?'],
  L1: [
    P(WM, 'Dov wants to quit. He tries again. At last, he can ride his bike!', ['Try and try again.', 'Bikes are fun to ride.', 'Dov has a bike.'], 0, 'He tries again and rides: <b>Try and try again.</b>'),
    P(WM, 'Avi has two apples. His friend has none. Avi gives him one. They both smile.', ['Share with others.', 'Apples are red and sweet.', 'Avi likes fruit.'], 0, 'He gives one away: <b>Share with others.</b>'),
    P(WM, 'Chaim says a mean thing. Then he says sorry. His friend forgives him.', ['Say sorry when you are wrong.', 'Chaim has a friend next door.', 'Friends play ball in the yard.'], 0, 'He says sorry: <b>Say sorry when you are wrong.</b>'),
    P(WM, 'Naftali sees an old man drop his hat. Naftali picks it up for him.', ['Help others.', 'Hats are big.', 'The man is old.'], 0, 'He picks it up: <b>Help others.</b>'),
    P(WM, 'Eli says thank you to Abba for the soup. Abba smiles.', ['Say thank you.', 'Soup is hot.', 'Abba makes soup.'], 0, 'He thanks Abba: <b>Say thank you.</b>'),
    P(WM, 'Dovid broke a cup. He tells Abba the truth. Abba hugs him.', ['Tell the truth.', 'Cups can break.', 'Abba is home.'], 0, 'He tells the truth: <b>Tell the truth.</b>')
  ],
  L2: [
    P('What does Shmuli learn?', CH[7], ['Do not blame before you know.', 'Toast is good.', 'Teeth come out.'], 0, 'He is glad they did not blame Hop: <b>do not blame before you know</b>.'),
    P('Who teaches the message?', CH[4], ['Eli', 'Abba', 'Hop'], 0, '<b>Eli</b> says: Do not blame Hop yet.'),
    P('Why was it right not to blame Hop?', CH[6], ['Hop did not eat the tooth.', 'Hop is a bunny with long ears.', 'Hop is sleepy.'], 0, 'The tooth is in the jam: <b>Hop did not eat it</b>.'),
    W(RT, 'Eli picks up the toast. There, stuck in the jam, is the tiny tooth! Shmuli thinks Hop ate the tooth. Was he right?', ['Naftali', 'No. The tooth is in the jam.'], ['Dovid', 'Yes. Hop eats a lot.'], 0, 'The tooth is <b>in the jam</b>. Hop did not eat it.', { c: ['Yehuda', 'Yes. Hop is near the plate.'], pay: 'Naftali got it!' }),
    P('How does the story show the message?', '', ['They find the tooth in the jam, not in Hop.', 'Shmuli wiggles his tooth.', 'They eat lunch.'], 0, '<b>The tooth is in the jam.</b> Hop did not do it.'),
    P('What can you do to keep the message?', '', ['Find out first, then talk.', 'Blame the bunny when a thing is lost.', 'Hide your toast.'], 0, '<b>Find out first, then talk.</b>')
  ],
  L3: [
    So('Sort them.', ['the message', 'a detail from the story', 'not in the story'], [['Do not blame before you know.', 0], ['The tooth is in the jam.', 1], ['Hop eats the tooth.', 2], ['Shmuli bites his toast.', 1], ['Find out first.', 0], ['Abba bakes a cake.', 2]], 'Message: <b>Do not blame before you know. Find out first.</b> Details: <b>the tooth is in the jam; Shmuli bites his toast</b>.'),
    P('Which one is a message, not a detail?', '', ['Find out before you blame.', 'Eli peeks in a cup on the table.', 'The tooth is tiny.'], 0, '<b>Find out before you blame.</b> It is a lesson.'),
    P('Which one is a detail, not the message?', '', ['Abba lifts the cloth.', 'Do not blame before you know.', 'Find out first.'], 0, '<b>Abba lifts the cloth.</b> It is a fact from the story.'),
    P('A boy says Dov took his pen. What should he do?', '', ['Find out first.', 'Yell at Dov.', 'Take Dov\'s pen.'], 0, 'The message: <b>find out first</b>.'),
    P(SM, '', ['Avi thinks Dov broke the cup. He asks first. The cat did it!', 'Avi eats a big lunch.', 'Dov rides his bike.'], 0, 'Avi <b>asks first</b>. He does not blame Dov.'),
    P('Which one says the message best?', '', ['Do not blame before you know.', 'Teeth can get lost in the jam pot.', 'Jam is sticky.'], 0, '<b>Do not blame before you know.</b>')
  ],
  big: { label: 'The message card', pic: '/pics/g1-tooth-p8.webp', alt: 'Shmuli grins with a gap in his front teeth and holds up the tiny tooth on his fingertip while Eli and Abba laugh',
    lines: ['<b>Make a message card for The Lost Tooth.</b>', 'Then find words that mean look.'],
    steps: [
      P('What goes wrong?', '', ['The tooth is lost.', 'The toast is cold.', 'Hop runs away.'], 0, '<b>The tooth is lost.</b>', { to: 'The problem: the tooth is lost.' }),
      P('What does Shmuli want to do?', '', ['Blame Hop.', 'Go to bed.', 'Eat more jam.'], 0, 'He asks: did Hop eat it? He wants to <b>blame Hop</b>.', { to: 'Shmuli wants to blame Hop.' }),
      P('What does Eli say?', '', ['Do not blame Hop yet.', 'Hop did it.', 'Look in the oven.'], 0, '<b>Do not blame Hop yet.</b>', { to: 'Eli says: do not blame Hop yet.' }),
      P(WM, '', ['Do not blame before you know.', 'Keep your teeth.', 'Bunnies like jam.'], 0, '<b>Do not blame before you know.</b>', { to: 'The message: do not blame before you know.' }),
      T('Eli peeks in a cup. Abba checks the floor. Shmuli spots the tooth.', ['peeks', 'checks', 'spots'], 'Tap 3 words that mean look.', 'Look words: <b>peeks, checks, spots</b>.', { pay: 'All three!' }),
      So('Sort the words.', ['means look', 'means run', 'means eat'], [['peek', 0], ['spot', 0], ['dash', 1], ['race', 1], ['munch', 2], ['bite', 2]], 'Look: <b>peek, spot</b>. Run: <b>dash, race</b>. Eat: <b>munch, bite</b>.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote the message. What went wrong?', wrote: 'The message: <b>the tooth is in the jam</b>.',
    opts: ['That is a detail, not a lesson.', 'Jam needs a capital.', 'Tooth needs an s.'], right: 0,
    why: 'A message is a lesson: <b>Do not blame before you know.</b>', pay: 'A lesson!',
    fix: B('Do not blame before you know.', 'Write the lesson. Build it.', 'A lesson for all of us: <b>Do not blame before you know.</b>', ['jam'], { show: fixit('The tooth is in the jam.') }) },
  mixed: [
    P('Where is the tooth?', CH[6], ['in the jam', 'under the table', 'in a cup'], 0, 'It says: stuck <b>in the jam</b>.'),
    P('Why does Shmuli look at Hop?', CH[4], ['He thinks Hop ate the tooth.', 'Hop wants a lick of the sweet jam.', 'Hop is in the cup.'], 0, 'He asks: <b>Did Hop eat my tooth?</b>'),
    P('How does Shmuli feel at the end?', CH[7], ['glad', 'upset', 'sleepy'], 0, 'He grins and says: <b>I am glad</b>.'),
    P('Eli is wise. Which reason fits?', '', ['He says to wait and find out.', 'He has a cup of milk at lunch.', 'He likes toast with lots of jam.'], 0, '<b>He says to wait and find out.</b>')
  ],
  check: [
    P(WM, NS.text, ['Keep trying, even when it is hard.', 'Shmuli has two balls of paper.', 'Rebbe likes to read.'], 0, 'He keeps going, and his page is full: <b>Shmuli is glad he did not give up.</b>'),
    P('Which one is a detail, not the message?', NS.text, ['Shmuli rubs out a word.', 'Keep trying.', 'Do not quit when it is hard.'], 0, 'It is a fact from the story: <b>Shmuli frowns and rubs out a word.</b>'),
    P('Why does Shmuli want to quit?', NS.text, ['It is hard to write.', 'He wants to eat.', 'Hop is in his basket.'], 0, 'Two pages are not good: <b>Still not good!</b>'),
    P('What helps Shmuli go on?', NS.text, ['He thinks, One line at a time.', 'Rebbe writes it for him.', 'Hop helps him.'], 0, 'He thinks: <b>\u201cJust one line at a time.\u201d</b>'),
    P('What does Shmuli learn at the end?', NS.text, ['If he keeps trying, he can do it.', 'Paper is hard to write on.', 'Rebbe does not like stories.'], 0, 'He tries one more time: <b>At last his page is full.</b>'),
    W(RT, 'Keep trying, even when it is hard. Who is this message for?', ['Avrumi', 'For all of us.'], ['Chaim', 'Only for Shmuli.'], 0, 'A message fits <b>all of us</b>, not just Shmuli.', { c: ['Naftali', 'Only for Rebbe.'] }),
    T(NS.text, ['peeks'], 'Tap the word that means look.', 'Hop <b>peeks</b>: he looks.'),
    P(SM, '', ['Avi falls off his bike. He gets back on.', 'Avi has a red bike.', 'Avi rides to shul.'], 0, 'Avi <b>gets back on</b>: he keeps trying.'),
    P(WM, 'Dov finds a lost coat. He gives it back.', ['Give back what is lost.', 'Coats are warm in the snow.', 'Dov has a coat.'], 0, 'He gives it back: <b>Give back what is lost.</b>'),
    P(WM, 'Avi wants to win. He plays fair. He loses, but he is proud.', ['Play fair.', 'Avi likes games.', 'Avi loses.'], 0, 'He plays fair and is proud: <b>Play fair.</b>'),
    P('Back to The Lost Tooth. What is its message?', CH[7], ['Do not blame before you know.', 'Toast is good with jam.', 'Teeth come out.'], 0, '<b>Do not blame before you know.</b>'),
    P('Back to The Lost Tooth. Who says to wait?', CH[4], ['Eli', 'Abba', 'Shmuli'], 0, '<b>Eli</b> says: Wait.')
  ],
  done: { say: 'I can find the message!', pic: '/pics/g1-tooth-p8.webp', alt: 'Shmuli grins with a gap in his front teeth and holds up the tiny tooth while Eli and Abba laugh',
    made: 'The message card', home: 'Tell your family the message: do not blame before you know.' }
});
