/* v2/app/reading/r3-9.js: Reading Level 3, Lesson 9: Find the clue: a frum mystery (RDG.L03.09). Seat RD.
   SOURCE: her Reaching Higher (canva.md section 4): a mystery with clues; her homophone review (this lesson: write, right).
   Our own story, Where Is Hop?, on the library's g1-hop pictures (Hop naps in Abba's hat; the hat jumps). Engine:
   ../grammar/gr-unit.js as it is. Rule 11: present tense, with a few plain past words he can read (was, went, had); no -ed/-ing/-est word over 4 letters.
   Rules taught: a clue is a small fact that helps solve a mystery; put clues together; a strange thing is a big clue.
   Two-right test: every 'who / where' item in a little mystery has one answer its clue points to and two with no clue; in the story,
   places they look and find no Hop are never right; write/right blanks offer write, right and ride, each blank pinned (a pen or a
   list: write; correct or a turn: right).
   Fix it: a Fix it build has one answer, the shown line with the one word fixed (reviews rd-l3-b-fix2-2l); where right/write
   could tag onto the line, the item is a tap on the wrong word instead.
   Who's right?: Avi (we), Tzvi Hirsch (L2), Dovid (check). Builds on: Level 3, Lesson 8 (a mashal). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WF = 'Which word fits?';
var CH = [
  'Shmuli sits in the bakery with Hop. Hop likes to nap in warm, dark spots. Abba sets his hat on the bench.',
  'Hop hops off: one, two, three hops, to the bench. Shmuli goes to write a list for Abba.',
  'When Shmuli is done, Hop is not on his mat. “Where is Hop?”',
  'Shmuli looks in the bag of flour. No Hop. Abba puts on his hat. He checks his coat. No Hop.',
  'Dov comes in. He looks in a box of rolls. No Hop there, just rolls.',
  'Shmuli lifts the lid of a big pan. No Hop. Then Abba\'s hat jumps up on his head!',
  'Shmuli sits on a stool, sad. Then the hat jumps again. Shmuli thinks: Hop hops to the bench. The hat was on the bench.',
  'Shmuli says, “Abba, look in your hat!” Abba lifts it. There is Hop, snug inside. “You are right!” says Abba. “Good job.”'
];
/* RD-NEWCHECK2: the check is on a NEW little mystery, "Where Is Eli's Apple?" (library picture g2-clue-c2p4, unused elsewhere): the
   story never says who ate it; hoof prints, the open gate, red peel and Pita who still chews solve it. Then 2 questions on Where Is Hop?. */
var NS = { title: 'Where Is Eli\'s Apple?', pic: '/pics/g2-clue-c2p4.webp',
  alt: 'Eli sits glumly on a hay bale with Shmuli\'s hand on his shoulder; behind them Pita the donkey trots out of his open pen, still chewing',
  text: 'Eli puts his red apple on the hay bale. He runs to help Zeidy. When he comes back, the apple is gone! Eli sits on the bale. He is sad. Shmuli puts a hand on his back. \u201cLet us look for clues,\u201d he says. There are hoof prints in the mud. The gate of Pita\'s pen is open. A bit of red peel is by the gate. Then Shmuli points. Pita trots out of his pen. He still chews! \u201cNow we know,\u201d says Shmuli.' };
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/g1-hop-p1.webp','/pics/g1-hop-p2.webp','/pics/g1-hop-p3.webp','/pics/g1-hop-p4.webp','/pics/g1-hop-p5.webp','/pics/g1-hop-p6.webp','/pics/g1-hop-p7.webp','/pics/g1-hop-p8.webp'],
  alts: ['Shmuli sits on a flour sack in the bakery, hugging Hop the bunny and smiling', 'Shmuli laughs while Hop the bunny bounces in three joyful hops across the bakery floor', 'Shmuli bends over and looks puzzled at an empty round mat while Abba in his hat and coat looks on', 'Shmuli peeks into a big paper bag of flour while Abba searches his coat pocket behind him', 'Shmuli and his friend Dov open a box of rugelach while Abba searches his pockets behind them', 'Shmuli lifts the cover of a pan of golden rolls and makes a face while Abba\'s hat jumps off his head', 'Shmuli sits sadly on a stool with his chin in his hands while Abba sits beside him and looks up at his hat floating in the air', 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh'],
  id: 'rd-r3-9', code: 'RDG.L03.09', game: { game: 'word-tower', skill: 'RDG.L03.09' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can find the clues and solve a mystery.',
  builds: 'Level 3, Lesson 8: a mashal',
  photos: [['/pics/g1-hop-p2.webp', 'Hop the bunny bounces in three hops across the bakery floor while Shmuli laughs'], ['/pics/g1-hop-p4.webp', 'Shmuli peeks into a big bag of flour while Abba searches his coat pocket'], ['/pics/g1-hop-p6.webp', 'Shmuli lifts the lid of a pan of rolls and makes a face while Abba\'s hat jumps off his head']],
  hook: { label: 'Where Is Hop?', title: 'Find the clues',
    pic: '/pics/g1-hop-cover.webp', alt: 'Shmuli laughs as he holds up Hop the bunny in the bakery, with trays of challah behind them',
    lines: ['<b>Hop is lost in the bakery!</b>', 'The story hides clues.', 'Today: find the clues and solve it.'] },
  hookb: P('Where are Shmuli and Hop?', CH[0], ['in the bakery', 'in the sukkah', 'in the barn'], 0, 'It says: <b>in the bakery</b>.', { pay: 'The bakery!' }),
  warm: [
    P('Who is the boy like?', 'A tree needs deep roots to stand. A boy needs Torah to stand strong.', ['the tree', 'the wind', 'the sun'], 0, 'Both need something deep to stand: <b>the tree</b>.'),
    P('What comes first?', 'First, Shmuli looks in the flour. Next, Dov looks in the rolls.', ['Shmuli looks in the flour.', 'Dov looks in the box of rolls.', 'Abba lifts his hat.'], 0, 'It says <b>First</b>: the flour.')
  ],
  teach: [
    { label: 'a clue', title: 'A clue can look small', text: 'Abba sets his hat on the bench.',
      steps: [['A clue can look small: a <b>hat</b>.', [3], 'hA'], ['Keep it in mind: the hat is <b>on the bench</b>.', [4, 5, 6], 'hD']],
      end: 'A clue is a small fact that helps you solve a mystery.' },
    { label: 'put them together', title: 'Put clues together', text: 'Hop hops off to the bench.',
      steps: [['Where does Hop go?', [1, 2], 'hA'], ['<b>To the bench</b>, where the hat is!', [3, 4, 5], 'hD']],
      end: 'Put clues together: Hop and the hat are both at the bench.' },
    { label: 'a strange thing', title: 'Look for a strange thing', text: 'Abba\'s hat jumps up on his head!',
      steps: [['Hats can not <b>jump</b>!', [2], 'hA'], ['So something is in the <b>hat</b>.', [1], 'hD']],
      end: 'Ask: what is strange? A strange thing is a big clue.' }
  ],
  we: [
    P('Where does Abba set his hat?', CH[0], ['on the bench', 'on the shelf', 'in a box'], 0, 'It says: <b>on the bench</b>.', { hint: 'Read the last sentence.' }),
    P('Where does Hop like to nap?', CH[0], ['in warm, dark spots', 'on a cold floor', 'in the sun'], 0, 'It says: <b>in warm, dark spots</b>.', { hint: 'Find the word nap.' }),
    T('Then Abba\'s hat jumps up on his head!', ['jumps'], 'Tap the strange word.', 'Hats can not <b>jump</b>. Something is inside!', { hint: 'What can a hat not do?' }),
    W(RT, CH[5] + ' What is the best clue?', ['Avi', 'The hat jumps. Hats can not jump.'], ['Yehuda', 'The pan is big. Big pans have lids.'], 0, 'A hat that jumps is strange: <b>the best clue</b>.', { c: ['Naftali', 'Dov has rolls. Rolls are good.'], hint: 'What is strange here?', pay: 'Avi got it!' })
  ],
  levels: ['Level 1: little mysteries', 'Level 2: Where Is Hop?', 'Level 3: write or right?'],
  L1: [
    P('Who had the milk?', 'The milk is gone. Avi has a white line on his lip.', ['Avi', 'Zeidy', 'the cat'], 0, 'The white line is the clue: <b>Avi</b>.'),
    P('Where was Chaim?', 'There are wet tracks on the floor. Chaim has an umbrella.', ['out in the rain', 'in bed with a cold', 'in the bakery'], 0, 'Wet tracks and an umbrella: <b>out in the rain</b>.'),
    P('What does the bell tell Abba?', 'The bell on the shop door rings. Abba looks up and smiles.', ['Someone came in.', 'It is time to sleep.', 'The cake is done.'], 0, 'The door bell rings: <b>someone came in</b>.'),
    P('What is wrong?', 'Naftali smells smoke. The toast is black.', ['The toast is burnt.', 'The milk is too cold.', 'The jam is sweet.'], 0, 'Smoke and black toast: <b>The toast is burnt.</b>'),
    P('What is it like out?', 'Avi has a red nose and a scarf. He rubs his hands.', ['very cold', 'very hot', 'very windy'], 0, 'A red nose and a scarf: <b>very cold</b>.'),
    P('Who made the mess?', 'Mud is on the rug. The dog has muddy feet.', ['the dog', 'Abba', 'the baby'], 0, 'Muddy feet are the clue: <b>the dog</b>.'),
    P('What is a clue?', '', ['a small fact that helps you solve a mystery', 'a kind of cake or a roll from the bakery', 'a long story'], 0, 'A clue is <b>a small fact that helps you solve a mystery</b>.')
  ],
  L2: [
    P('How does Shmuli know where Hop is?', CH[6], ['The hat jumps, and Hop went to the bench.', 'Abba likes to wear his black hat.', 'The hat is black.'], 0, 'He puts the clues together: <b>the hat jumps</b>, and Hop went to the bench.'),
    P('Which clue comes first in the story?', '', ['Abba sets his hat on the bench.', 'The hat jumps.', 'Dov looks in the box of rolls.'], 0, 'At the start: <b>Abba sets his hat on the bench.</b>'),
    W(RT, CH[0] + ' Why is the hat a good spot for Hop?', ['Tzvi Hirsch', 'It is warm and dark. Hop likes that.'], ['Chaim', 'It is big. Hop is big.'], 0, 'Hop likes <b>warm, dark spots</b>. A hat is one.', { c: ['Avrumi', 'It is black. Hop likes black.'], pay: 'Tzvi Hirsch got it!' }),
    P('Where does Hop go when he hops off?', CH[1], ['to the bench', 'to the hot oven', 'to the door'], 0, 'It says: <b>to the bench</b>.'),
    P('Where do they look and find no Hop?', CH[3] + ' ' + CH[4], ['in the flour and the rolls', 'in the hat', 'on the bench'], 0, 'No Hop <b>in the flour</b> and no Hop <b>in the rolls</b>.'),
    P('Where is Hop at the end?', CH[7], ['in Abba\'s hat', 'in the bag of flour', 'in the pan'], 0, 'There is Hop: <b>in Abba\'s hat</b>.')
  ],
  L3: [
    So('Sort them.', ['write: with a pen', 'right: not wrong', 'right: not left'], [['I ___ a list.', 0], ['___ your name.', 0], ['You are ___!', 1], ['That is the ___ answer.', 1], ['Turn ___ at the door.', 2], ['Lift your ___ hand.', 2]], 'With a pen: <b>write</b>. Not wrong: <b>right</b>. Not left: <b>right</b>.'),
    P(WF, '<b>Shmuli goes to ___ a list.</b>', ['write', 'right', 'wrote'], 0, 'With a pen: <b>write</b>.'),
    P(WF, '<b>You are ___, Shmuli!</b>', ['right', 'write', 'ride'], 0, 'Not wrong: <b>right</b>.'),
    P(WF, '<b>Turn ___ at the door.</b>', ['right', 'write', 'ride'], 0, 'Not left: <b>right</b>.'),
    P(WF, '<b>I ___ with a pen.</b>', ['write', 'right', 'white'], 0, 'With a pen: <b>write</b>.'),
    B('You are right!', 'Fix it. Build it.', 'Not wrong: <b>right</b>.', ['write'], { show: fixit('You are write!') })
  ],
  big: { label: 'The clue card', pic: '/pics/g1-hop-p8.webp', alt: 'Abba holds out his hat with Hop inside while Shmuli and Dov laugh',
    lines: ['<b>Make a clue card for Where Is Hop?</b>', 'Then fix write and right.'],
    steps: [
      P('What is the first clue?', '', ['Abba sets his hat on the bench.', 'Dov has a big box of warm rolls.', 'The pan is big.'], 0, '<b>The hat is on the bench.</b>', { to: 'Clue 1: the hat is on the bench.' }),
      P('What is the next clue?', '', ['Hop hops to the bench.', 'Shmuli has a list for Abba.', 'The flour is white.'], 0, '<b>Hop hops to the bench</b>, by the hat.', { to: 'Clue 2: Hop hops to the bench.' }),
      P('What is the best clue?', '', ['The hat jumps.', 'Dov comes in.', 'Abba checks his coat.'], 0, 'Hats can not jump: <b>the hat jumps</b>.', { to: 'Clue 3: the hat jumps!' }),
      P('So where is Hop?', '', ['in Abba\'s hat', 'in the bag of flour', 'in the pan'], 0, 'Put the clues together: <b>in Abba\'s hat</b>.', { to: 'Hop is in the hat!' }),
      T('Abba says you are write.', ['write'], 'Tap the wrong word.', 'Not wrong: it should be <b>right</b>. Abba says you are right.'),
      So('Sort them.', ['a clue to where Hop is', 'the mystery', 'not a clue'], [['The hat jumps.', 0], ['Hop hops to the bench.', 0], ['Where is Hop?', 1], ['Hop is not on his mat.', 1], ['Dov has rolls.', 2], ['The pan has a lid.', 2]], 'Clues: <b>the hat jumps; Hop hops to the bench</b>. The mystery: <b>where is Hop?</b>')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda has an answer. What went wrong?', wrote: 'Yehuda says: <b>Hop is in the flour.</b>',
    opts: ['They look in the flour, and there is no Hop.', 'Flour needs a capital.', 'Hop needs an s.'], right: 0,
    why: 'The story says: <b>No Hop</b> in the flour. Use the clues: the hat jumps!', pay: 'Use the clues!',
    fix: B('Hop is in the hat.', 'Fix it. Build it.', 'The hat jumps: <b>Hop is in the hat.</b>', ['flour'], { show: fixit('Hop is in the flour.') }) },
  mixed: [
    P('What does snug mean?', 'There is Hop, snug inside the warm hat.', ['warm and cozy', 'wet and very cold', 'big and loud'], 0, 'Inside a warm hat: <b>warm and cozy</b>.'),
    P('How does Shmuli feel on the stool?', CH[6], ['sad', 'glad', 'sleepy'], 0, 'It says: Shmuli sits on a stool, <b>sad</b>.'),
    P(WF, '<b>Come ___, Hop!</b>', ['here', 'hear', 'hair'], 0, 'A place: <b>here</b>.'),
    P('What is the message?', 'Dov thinks first. Then he finds his lost pen.', ['Stop and think.', 'Pens are blue or black.', 'Dov has a pen.'], 0, 'He thinks first: <b>Stop and think.</b>')
  ],
  check: [
    P('What is the mystery?', NS.text, ['Where is Eli\'s apple?', 'Where is Zeidy?', 'Who opens the barn?'], 0, 'Eli comes back: <b>When he comes back, the apple is gone!</b>'),
    P('Who ate the apple?', NS.text, ['Pita', 'Shmuli', 'Zeidy'], 0, 'Pita trots out, and the big clue: <b>He still chews!</b>'),
    P('Which clue shows an animal came?', NS.text, ['hoof prints in the mud', 'Eli is sad', 'Zeidy needs help'], 0, 'The clue: <b>There are hoof prints in the mud.</b>'),
    P('What clue is by the gate?', NS.text, ['a bit of red peel', 'a hat', 'a card'], 0, 'The clue: <b>A bit of red peel is by the gate.</b>'),
    P('How can Pita get out?', NS.text, ['His gate is open.', 'He jumps the wall.', 'Zeidy lets him out.'], 0, 'The clue: <b>The gate of Pita\'s pen is open.</b>'),
    W(RT, 'Pita trots out of his pen. He still chews! Eli is sad. Who ate it? Which clue tells you most?', ['Dovid', 'Pita still chews.'], ['Binyamin', 'Eli is sad.'], 0, 'A strange thing is a big clue: <b>Pita still chews</b>.', { c: ['Chaim', 'The apple is red.'] }),
    T(NS.text, ['open'], 'How is the gate? Tap the clue word.', 'The gate is <b>open</b>.'),
    T('I right a list.', ['right'], 'Tap the wrong word.', 'With a pen: it should be <b>write</b>. I write a list.'),
    W(RT, 'The cookie jar is empty. Dov has crumbs on his shirt. Who ate the cookies?', ['Dovid', 'Dov. The crumbs are a clue.'], ['Binyamin', 'The cat. Cats like cookies.'], 0, 'Crumbs on his shirt: <b>Dov</b>.', { c: ['Chaim', 'Abba. He is big.'] }),
    P('Where was Dov?', 'Dov has sand in his shoes and a pail.', ['at the beach', 'in shul', 'in bed with a cold'], 0, 'Sand and a pail: <b>at the beach</b>.'),
    P('Back to the hat story. What is the mystery?', CH[2], ['Where is Hop?', 'Who ate the rolls?', 'Where is the hat?'], 0, 'Shmuli asks: <b>Where is Hop?</b>'),
    P('Back to the hat story. Why does Hop go in the hat?', CH[0], ['He likes warm, dark spots.', 'He wants a warm roll to eat.', 'He is wet.'], 0, 'It says: Hop likes to nap in <b>warm, dark spots</b>.')
  ],
  done: { say: 'I can solve a mystery!', pic: '/pics/g1-hop-p8.webp', alt: 'Abba holds out his hat with Hop inside while Shmuli and Dov laugh',
    made: 'The clue card', home: 'Hide a toy at home. Give your family clues to find it.' }
});
