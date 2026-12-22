/* v2/app/grammar/g3-6.js: Grammar Level 3, Lesson 6: Punctuating commands and exclamations.
   SOURCE: skill and order from her Grade 3 grammar book (lessons 7-8, Punctuation in Commands and Exclamations; the second, a review, goes to the game). Our own sentences.
   The rules taught: a calm command ends with a period. A strong command (said fast, loud, in fear or with joy) ends with an exclamation mark,
   and it is still a command: it tells someone to do something. An exclamation shows strong feeling and does not tell anyone to do anything; it ends with !
   Every end-mark item says HOW it is said, so it has one right mark (MISTAKES 4). Command-or-exclamation picks show only lines that end with !,
   so the mark never decides the kind (MISTAKES 32). Every exclamation is a whole sentence (no "What a mess!").
   Builds on: Level 3, Lessons 4-5 (commands, exclamations). Engine: gr-unit.js. Story: Zeidy's barn party (g1-barn pages). Seat 3L2. */
var B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var EM3 = ['.', '?', '!'], CE = ['a command', 'an exclamation', 'a question'], CE2 = ['Command', 'Exclamation'];
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, ctx = function (w, s) { return '<p class="spsent">' + w + '<br><b>' + s + '</b></p>'; },
  ctxg = function (w, s) { return '<p class="spsent">' + w + '<br><b>' + s + '___</b></p>'; };   /* GR-FIX 2026-12-22: he puts the end mark on the sentence (the gap act, check S1) */
var WM = 'Which end mark fits?', CQ = 'What is it?';
GRU({
  id: 'gr-g3-6', code: 'MECH.L03.02', game: { game: 'case', skill: 'MECH.L03.02' },
  alt: { 'Pet the baby goat!': ['Feed the baby goat!', 'Hug the baby goat!'] },
  skill: 'I can end a command or an exclamation with the right mark.',
  builds: 'Level 3, Lesson 5: exclamations',
  photos: [['/pics/g1-barn-p3.webp', 'Shmuli, Eli and Abba laugh and eat at a long table with jam jars and challah'], ['/pics/g1-barn-p6.webp', 'Shmuli and Eli kneel in the hay as Zeidy holds up a lantern by a mother goat and her baby'], ['/pics/g1-barn-p7.webp', 'Shmuli gently pets a soft baby goat while Eli claps']],
  hook: { label: 'The barn party', title: 'Calm or <em>strong</em>?',
    pic: '/pics/g1-barn-cover.webp', alt: 'Shmuli, Eli, Abba and Zeidy peek over a fence at a red barn glowing with string lights',
    pair: [{ text: '<b>Come in.</b> (softly)' }, { text: '<b>Watch out!</b> (shouted)' }], point: 'Both are commands. A calm one ends with a period. A strong one ends with !',
    lines: ['Zeidy says softly: <b>Come in.</b>', 'Eli shouts: <b>Watch out!</b>', 'Both are commands. Why different end marks?'] },
  hookb: P('Why does Eli use an exclamation mark?', sh('Watch out!'), ['He shouts it.', 'He asks Zeidy a question about it.', 'It is not a command at all.'], 0, 'He shouts it fast. A strong command ends with an exclamation mark.', { pay: 'You heard it!' }),
  warm: [
    P('Which one is an exclamation? The end marks are hidden.', '', ['How big is the barn', 'How big the barn is', 'Is the barn big'], 1, 'The word <b>is</b> at the end and strong feeling: <b>How big the barn is!</b>'),
    P(WM, ctxg('Abba says it calmly:', 'The goats are asleep'), EM3, 0, 'Abba says it calmly. It tells. A period.')
  ],
  teach: [
    { label: 'calm command', title: 'A <em>calm</em> command ends with a period.', text: 'Please hold the lantern.',
      steps: [['Zeidy says it softly. It tells Eli what to do.', [0, 1, 2, 3], 'hA'], ['A calm command ends with a period.', [4], 'hB']],
      end: 'Calm command: a period.' },
    { label: 'strong command', title: 'A <em>strong</em> command ends with !', text: 'Watch out for the goat!',
      steps: [['Eli shouts it fast. It tells Shmuli what to do.', [0, 1, 2, 3, 4], 'hA'], ['A strong command ends with an exclamation mark.', [5], 'hB'], ['It still tells you to do something. It is still a command.', []]],
      end: 'Strong command: an exclamation mark. Still a command.' },
    { label: 'Which kind?', title: 'Command or <em>exclamation</em>?', text: 'The baby goat is so tiny!',
      steps: [['Does it tell anyone to do something? No.', []], ['It shows strong feeling.', [3, 4, 5], 'hA'], ['So it is an exclamation. It ends with !', [6], 'hB']],
      end: 'Tells you to do it? A command. Only shows feeling? An exclamation.' }
  ],
  we: [
    P(WM, ctxg('Zeidy says it softly:', 'Come into the barn'), EM3, 0, 'Zeidy says it softly. A calm command: a period.', { hint: 'How does Zeidy say it?' }),
    W('Which end mark? Who\'s right?', ctx('Eli yells fast:', 'Grab Hop'), ['Avi', 'A period. It is a command.'], ['Dovid', 'An exclamation mark. It is a strong command.'], 1, 'Eli yells it fast. A strong command ends with an exclamation mark: <b>Grab Hop!</b>', { hint: 'How does Eli say it?', pay: 'Dovid is right!' }),
    P(CQ, sh('Hold on tight!'), CE, 0, 'It tells you to do something. It is a strong command.', { hint: 'Does it tell you to do something?' }),
    B('Close the gate!', 'Eli shouts. Build the strong command.', 'Eli shouts it: <b>Close the gate!</b>', ['.'], { show: ctx('Eli shouts:', 'close the gate'), hint: 'He shouts. Which end mark?' })
  ],
  levels: ['Level 1: which end mark?', 'Level 2: what kind is it?', 'Level 3: build it right'],
  L1: [
    P(WM, ctxg('Zeidy says calmly:', 'Sit by the table'), EM3, 0, 'Zeidy says it calmly. A calm command: a period.'),
    P(WM, ctxg('Shmuli shouts in fear:', 'Look out for the goat'), EM3, 2, 'Shmuli shouts in fear. A strong command: an exclamation mark.'),
    P(WM, ctxg('Abba asks:', 'Can you see the barn'), EM3, 1, 'Abba asks. A question mark.'),
    P(WM, ctxg('Eli whispers:', 'Follow me into the barn'), EM3, 0, 'Eli whispers. A calm command: a period.'),
    P(WM, ctxg('Zeidy cheers:', 'The baby goat is here'), EM3, 2, 'Zeidy cheers. Strong feeling: an exclamation mark.'),
    W('Which end mark? Who\'s right?', ctx('Abba calls out fast:', 'Catch the donkey'), ['Naftali', 'An exclamation mark. It is a strong command.'], ['Chaim', 'A period. Every command ends with a period.'], 0, 'Abba calls it out fast. A strong command ends with an exclamation mark.', { c: ['Avi', 'A question mark. Abba wants to know.'] })
  ],
  L2: [
    P(CQ, sh('Hold the lantern up high!'), CE, 0, 'It tells you to do something. A strong command.'),
    P(CQ, sh('What a cute baby goat this is!'), CE, 1, 'It does not tell anyone to do anything. It shows feeling: an exclamation.'),
    P(CQ, sh('Can we run to the barn?'), CE, 2, 'It asks something. It ends with a question mark: a question.'),
    P(CQ, sh('The barn is so dark!'), CE, 1, 'It shows feeling. It tells no one to do anything: an exclamation.'),
    So('Sort: command or exclamation?', CE2, [['Hurry up!', 0], ['How soft the goat is!', 1], ['Come and see!', 0], ['This party is the best!', 1]], 'Commands tell you to do something: <b>Hurry up! Come and see!</b>'),
    W('Command or exclamation? Who\'s right?', sh('Pet the goat gently!'), ['Dovid', 'An exclamation. It ends with an exclamation mark.'], ['Avi', 'A command. It tells you what to do.'], 1, 'It tells you to pet the goat. A command can end with ! too.', { c: ['Naftali', 'A question. It asks you to pet the goat.'] })
  ],
  L3: [
    B('Look at the baby goat!', 'Eli is so excited. Build it.', 'Said with joy: <b>Look at the baby goat!</b>', ['.'], { show: ctx('Eli says it with joy:', 'look at the baby goat') }),
    B('Please pass the jam.', 'Zeidy asks calmly. Build it.', 'A calm command: <b>Please pass the jam.</b>', ['!'], { show: ctx('Zeidy asks calmly:', 'please pass the jam') }),
    B('How big the barn is!', 'Shmuli is amazed. Build it.', 'Strong feeling: <b>How big the barn is!</b>', ['.', '?'], { show: ctx('Shmuli is amazed:', 'how big the barn is') }),
    B('Stay close to me.', 'Abba says it softly. Build it.', 'A calm command: <b>Stay close to me.</b>', ['!'], { show: ctx('Abba says it softly:', 'stay close to me') }),
    B('Get the donkey!', 'Eli shouts. Build it.', 'A strong command: <b>Get the donkey!</b>', ['.'], { show: ctx('Eli shouts:', 'get the donkey') }),
    B('What a fun party this is!', 'Zeidy laughs. Build it.', 'Strong feeling: <b>What a fun party this is!</b>', ['.'], { show: ctx('Zeidy laughs:', 'what a fun party this is') })
  ],
  big: { label: 'What everyone said', pic: '/pics/g1-barn-p4.webp', alt: 'Zeidy winks and points into the open barn while Shmuli and Eli look nervous',
    lines: ['<b>Shmuli\'s party story:</b> the end marks fell off!', 'Each step says how it was said. Put them back.'],
    steps: [
      So('Sort the lines. The end marks are hidden.', CE2, [['come into the barn', 0], ['how dark it is', 1], ['hold the lantern', 0], ['what a cute goat she is', 1]], 'Commands tell you to do something: <b>come into the barn, hold the lantern</b>.', { pay: 'All four!' }),
      B('Come into the barn.', 'Zeidy says it softly. Build it.', 'Said softly: a calm command, <b>Come into the barn.</b>', ['!'], { from: 'come into the barn', to: 'Come into the barn.', show: ctx('Zeidy says it softly:', 'come into the barn') }),
      B('Watch out for Hop!', 'Eli shouts fast. Build it.', 'Shouted fast: a strong command, <b>Watch out for Hop!</b>', ['.'], { from: 'watch out for Hop', to: 'Watch out for Hop!', show: ctx('Eli shouts fast:', 'watch out for Hop') }),
      B('How tiny the baby goat is!', 'Shmuli is amazed. Build it.', 'Strong feeling: <b>How tiny the baby goat is!</b>', ['.'], { from: 'how tiny the baby goat is', to: 'How tiny the baby goat is!', show: ctx('Shmuli is amazed:', 'how tiny the baby goat is') }),
      B('Pet the baby goat!', 'Pick an action. Build a strong command.', 'Any of them works: <b>Pet the baby goat!</b>', ['feed', 'hug', '.'], { to: '*', show: '<p class="spsent">You are so excited: <b>___ the baby goat!</b></p>' })
    ] },
  oops: { who: 'Naftali', say: 'Abba shouted fast. What went wrong?', wrote: 'Naftali wrote what Abba shouted:<br><b>Grab the rope.</b>',
    opts: ['It needs !, because Abba shouted it.', 'It needs a question mark at the end.', 'A command can never end with an exclamation mark.'], right: 0,
    why: 'Abba shouted it fast. A strong command ends with an exclamation mark: <b>Grab the rope!</b>', pay: 'Sharp ears!',
    fix: B('Grab the rope!', 'Fix it. Build it.', 'A strong command: <b>Grab the rope!</b>', ['.']) },
  mixed: [
    P('What is it?', sh('Fed the goats.'), ['a command (do it now)', 'a fragment (no who)', 'a question (it asks)'], 1, 'It already happened, and it does not say who. A fragment.'),
    P('Which line is written right?', '', ['Can Eli pet the goat?', 'can Eli pet the goat?', 'Can eli pet the goat?'], 0, 'Capital start, capital name, question mark: <b>Can Eli pet the goat?</b>'),
    P('Which question matches?', sh('The barn is warm.'), ['The barn is warm?', 'Is the barn warm?', 'Warm is the barn?'], 1, 'Move <b>is</b> to the front: <b>Is the barn warm?</b>')
  ],
  check: [
    P(WM, ctxg('Abba says calmly:', 'Wash your hands'), EM3, 0, 'Abba says it calmly. A calm command: a period.'),
    P(WM, ctxg('Eli yells in fear:', 'Watch out for the donkey'), EM3, 2, 'Eli yells in fear. A strong command: an exclamation mark.'),
    P(WM, ctxg('Zeidy laughs:', 'What a happy goat she is'), EM3, 2, 'Zeidy laughs. Strong feeling: an exclamation mark.'),
    P(CQ, sh('Bring the lantern!'), CE, 0, 'It tells you to do something. A strong command.'),
    P(CQ, sh('How warm the hay is!'), CE, 1, 'It shows feeling. It tells no one to do anything: an exclamation.'),
    So('Sort: command or exclamation?', CE2, [['Open the door!', 0], ['What a big barn this is!', 1], ['Sit down!', 0], ['How tiny she is!', 1]], 'Commands tell you to do something: <b>Open the door! Sit down!</b>'),
    B('Hold my hand!', 'Shmuli is scared. Build it.', 'Said in fear: a strong command, <b>Hold my hand!</b>', ['.'], { show: ctx('Shmuli says in fear:', 'hold my hand') }),
    B('Please sit here.', 'Zeidy asks calmly. Build it.', 'A calm command: <b>Please sit here.</b>', ['!'], { show: ctx('Zeidy asks calmly:', 'please sit here') }),
    W('Which end mark? Who\'s right?', ctx('Abba says softly:', 'Close the gate'), ['Dovid', 'A period. Abba says it softly.'], ['Avi', 'An exclamation mark. Every command needs one.'], 0, 'Abba says it softly. A calm command ends with a period.', { c: ['Chaim', 'A question mark. Abba is asking.'] }),
    P(WM, ctxg('Shmuli asks:', 'May I pet the goat'), EM3, 1, 'Shmuli asks. A question mark.'),
    B('How cute the donkey is!', 'Eli is so happy. Build it.', 'Strong feeling: <b>How cute the donkey is!</b>', ['.'], { show: ctx('Eli is so happy:', 'how cute the donkey is') }),
    P(CQ, sh('Will you come back here?'), CE, 2, 'It asks something. It ends with a question mark: a question.')
  ],
  done: { say: 'I can end commands and exclamations!', pic: '/pics/g1-barn-p8.webp', alt: 'Shmuli, Eli and Zeidy laugh together in the barn beside the mother goat',
    made: 'What everyone said at the barn', home: 'Say one calm command and one strong command. Which end mark fits each?' }
});
