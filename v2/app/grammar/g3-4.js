/* v2/app/grammar/g3-4.js: Grammar Level 3, Lesson 4: Commands (the hidden subject "you"; command or fragment?).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 5, Commands). Our own sentences (her rule).
   The rules taught: a command tells someone to do something. Its subject is "you", and most of the time it is hidden (not written; "You stay here." writes it), so a command is a whole sentence.
   Most commands start with an action word; "Please" makes one polite. Most end with a period (a strong one can end with !, Lesson 5).
   Command or fragment? "Lick the spoon." tells you to do it now: a command. "Licked the spoon." already happened and says no who: a fragment.
   No action word here has the same past form (cut, put, shut, set, let, hit), so every command / fragment card has one answer.
   Builds on: Lesson 3 (capitals and end marks) and Lesson 1 (fragments). Engine: gr-unit.js. Story: Shmuli's cake (g1-cake pages). Seat 3L2. */
var B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var K3 = ['a statement', 'a question', 'a command'], CF = ['a command (do it now)', 'a fragment (no who)', 'a question (it asks)'], CF2 = ['Command', 'Fragment'], SC = ['Statement (tells)', 'Command (tells you to do)'],
  MS = ['Who or what (the subject)', 'What happened (predicate)'], MS3 = ['Who or what (the subject)', 'What happened (predicate)', 'Nothing: it is whole'];
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, tell = function (s) { return '<p class="spsent">' + s + '</p>'; };
var BC = 'Build the command.', PO = 'Make it polite. Build the command.';
GRU({
  id: 'gr-g3-4', code: 'GRAM.L03.03', game: { game: 'switch-yard', skill: 'GRAM.L03.03' },
  alt: { 'Bring the cake to Zeidy.': ['Give the cake to Zeidy.', 'Show the cake to Zeidy.'] },
  skill: 'I can write commands and find the hidden you.',
  builds: 'Level 3, Lesson 3: capitals and end marks',
  photos: [['/pics/g1-cake-p2.webp', 'Shmuli stirs the batter while Abba slides a pan into the oven'], ['/pics/g1-cake-p4.webp', 'Hop leaps toward the cake as Shmuli and Abba look on'], ['/pics/g1-cake-p6.webp', 'Shmuli throws up his arms at the flat cake while Abba laughs']],
  hook: { label: 'Catch Hop!', title: 'Do it <em>now</em>!',
    pic: '/pics/g1-cake-p4.webp', alt: 'Hop leaps through the air toward the cake as Shmuli and Abba look on',
    pair: [{ text: '<b>Hop jumps.</b>' }, { text: '<b>Catch Hop.</b>' }], point: 'Sentence 1 tells what Hop does: a statement. Sentence 2 tells you to do something: a command.',
    lines: ['Abba calls out: <b>Catch Hop.</b>', 'Who should catch him? <b>You!</b>', 'Today: commands.'] },
  hookb: P('What does this line do?', sh('Catch Hop.'), ['It tells someone to do something.', 'It asks a question.', 'It tells us what Hop did in the bakery.'], 0, '<b>Catch Hop.</b> tells someone to do something. It is a command.', { pay: 'You got it!' }),
  warm: [
    P('Which line is written right?', '', ['Did eli see Hop?', 'Did Eli see Hop?', 'did Eli see Hop?'], 1, 'Capital start, capital names, and it asks: <b>Did Eli see Hop?</b>'),
    P('Which end mark does it need?', sh('Shmuli and I ran to the door'), ['.', '?', ','], 0, 'It tells. It needs a period.')
  ],
  teach: [
    { label: 'commands', title: 'A <em>command</em> tells someone to do something.', text: 'Stir the batter.',
      steps: [['It tells someone to do something. It is a command.', []], ['Most commands start with an action word: <b>Stir</b>.', [0], 'hB'], ['Most end with a period.', [3], 'hB']],
      end: 'A command tells someone to do something.' },
    { label: 'the hidden you', title: 'The subject is <em>you</em>. It is hidden.', text: 'Please pass the eggs.',
      steps: [['Who should pass the eggs? <b>You</b>, the one I talk to.', []], ['Most of the time, <b>you</b> is not written. It is hidden.', []], ['<b>Please</b> makes a command polite.', [0], 'hA'], ['The action: <b>pass the eggs</b>.', [1, 2, 3], 'hB']],
      end: 'The hidden subject is you. So a command is a whole sentence.' },
    { label: 'command or fragment', title: 'Command or <em>fragment</em>?', text: 'Lick the spoon.', vs: 'Licked the spoon.',
      steps: [['Sentence 1: who licked it? It does not say. A fragment.', []], ['Sentence 2 tells you to do it now.', [0], 'hB'], ['The hidden subject is you. It is a command.', [0, 1, 2], 'hA']],
      end: 'Tells you to do it now? A command. Already done, with no who? A fragment.' }
  ],
  we: [
    P('What kind of sentence is it?', sh('Close the oven door.'), K3, 2, 'It tells someone to do something. It is a command.', { hint: 'Does it tell someone to do something?' }),
    W('Who is the subject? Who\'s right?', sh('Please wipe the table.'), ['Dovid', 'There is no subject. It is a fragment.'], ['Chaim', 'The subject is you. It is hidden.'], 1, 'Who should wipe the table? <b>You</b>. The subject is hidden. It is a command.', { hint: 'Who should do it?', pay: 'Chaim is right!' }),
    B('Please hold the bowl.', PO, 'Please, then the action: <b>Please hold the bowl.</b>', ['held'], { show: tell('Ask Eli to hold the bowl. Start with please.'), hint: 'Start with please.' }),
    P('What is it?', sh('Washed the bowls.'), CF, 1, 'It already happened, and it does not say who. A fragment. A command says <b>Wash the bowls.</b>', { hint: 'Does it tell you to do it now?' })
  ],
  levels: ['Level 1: tell or command?', 'Level 2: what is it?', 'Level 3: write the command'],
  L1: [
    So('Sort: statement or command?', SC, [['Please sit down.', 1], ['Abba told Eli to sit down.', 0], ['Open the window.', 1], ['The window is open.', 0]], '<b>Abba told Eli to sit down.</b> tells what Abba did. It is a statement.'),
    So('Sort: statement or command?', SC, [['Stir the batter.', 1], ['Shmuli stirs the batter.', 0], ['Pass the sugar.', 1], ['Abba passed the sugar.', 0]], 'Commands: <b>Stir the batter. Pass the sugar.</b>'),
    P('What kind of sentence is it?', sh('Can you open the door'), K3, 1, 'It asks if you can. It is a question.'),
    P('What kind of sentence is it?', sh('Place the cake on the shelf.'), K3, 2, 'It tells someone to do something. It is a command.'),
    P('What kind of sentence is it?', sh('Hop sat on the shelf.'), K3, 0, 'It tells what Hop did. It is a statement.'),
    W('What kind is it? Who\'s right?', sh('Shmuli will wash the pan.'), ['Avi', 'A command. It has an action word in it: wash.'], ['Naftali', 'A statement. It tells what Shmuli will do.'], 1, 'It tells what Shmuli will do. It is a statement. A command would be <b>Wash the pan.</b>', { c: ['Dovid', 'A fragment. It has no subject.'] })
  ],
  L2: [
    P('What is it?', sh('Lick the spoon.'), CF, 0, 'It tells you to do it now. It is a command.'),
    P('What is it?', sh('Dropped the eggs.'), CF, 1, 'It already happened, and it does not say who. A fragment.'),
    P('What is it?', sh('Can you sweep the floor?'), CF, 2, 'It asks you something. It ends with a question mark. A question.'),
    P('What is it?', sh('Mixed in the flour.'), CF, 1, 'It already happened, and it does not say who. A fragment.'),
    So('Sort: command or fragment?', CF2, [['Wash your hands.', 0], ['Washed his hands.', 1], ['Bring the plates.', 0], ['Brought the plates.', 1]], 'Commands: <b>Wash your hands. Bring the plates.</b>'),
    W('Who is the subject? Who\'s right?', sh('Turn off the mixer.'), ['Dovid', 'The subject is you. It is hidden.'], ['Chaim', 'The subject is the mixer. It gets turned off.'], 0, 'Who should turn it off? <b>You</b>. The mixer is what you turn off.', { c: ['Avi', 'There is no subject. It is a fragment.'] })
  ],
  L3: [
    B('Hold the bowl.', BC, 'The action first: <b>Hold the bowl.</b>', ['held'], { show: tell('Tell Eli to hold the bowl.') }),
    B('Please pass the jam.', PO, 'Please, then the action: <b>Please pass the jam.</b>', ['passed'], { show: tell('Ask Zeidy to pass the jam. Start with please.') }),
    B('Wash the pan.', BC, 'The action first: <b>Wash the pan.</b>', ['washed'], { show: tell('Tell Shmuli to wash the pan.') }),
    B('Please wipe the table.', PO, 'Please, then the action: <b>Please wipe the table.</b>', ['wiped'], { show: tell('Ask Eli to wipe the table. Start with please.') }),
    B('Get the broom.', BC, 'The action first: <b>Get the broom.</b>', ['got'], { show: tell('Tell Shmuli to get the broom.') }),
    B('Please catch Hop.', PO, 'Please, then the action: <b>Please catch Hop.</b>', ['caught'], { show: tell('Ask Eli to catch Hop. Start with please.') })
  ],
  big: { label: 'Fix Shmuli\'s recipe', pic: '/pics/g1-cake-p2.webp', alt: 'Shmuli stirs the batter while Abba slides a cake pan into the oven',
    lines: ['<b>Shmuli\'s cake recipe:</b> (a recipe tells you what to do)', '1. Cracked two eggs. 2. Add the flour. 3. Stirred it well. 4. Bake it. 5. Frosted the top.'],
    steps: [
      So('Sort the recipe lines.', CF2, [['Cracked two eggs.', 1], ['Add the flour.', 0], ['Stirred it well.', 1], ['Bake it.', 0], ['Frosted the top.', 1]], 'Three fragments: <b>Cracked two eggs. Stirred it well. Frosted the top.</b>', { pay: 'You found all three!' }),
      B('Crack two eggs.', 'Make it a command. Build it.', 'Tell what to do now: <b>Crack two eggs.</b>', ['cracked'], { from: 'Cracked two eggs.', to: 'Crack two eggs.' }),
      B('Stir it well.', 'Make it a command. Build it.', 'Tell what to do now: <b>Stir it well.</b>', ['stirred'], { from: 'Stirred it well.', to: 'Stir it well.' }),
      B('Frost the top.', 'Make it a command. Build it.', 'Tell what to do now: <b>Frost the top.</b>', ['frosted'], { from: 'Frosted the top.', to: 'Frost the top.' }),
      B('Bring the cake to Zeidy.', 'Add the last step. Pick an action.', 'Any of them works: <b>Bring the cake to Zeidy.</b>', ['give', 'show', 'brought'], { to: '*', show: tell('Last step: <b>___ the cake to Zeidy.</b>') })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote a recipe step. What went wrong?', wrote: 'Dovid wrote: <b>Poured the milk.</b>',
    opts: ['It is a fragment. A command says Pour.', 'It needs a question mark.', 'It needs the word you written at the very start.'], right: 0,
    why: 'A recipe tells you what to do now: <b>Pour the milk.</b> The subject you stays hidden.', pay: 'Sharp eyes!',
    fix: B('Pour the milk.', 'Fix it. Build it.', 'Tell what to do now: <b>Pour the milk.</b>', ['poured']) },
  mixed: [
    P('Which line is written right?', '', ['Can Eli help?', 'can Eli help?', 'Can eli help?'], 0, 'Capital start, capital name, question mark: <b>Can Eli help?</b>'),
    P('Which question matches?', sh('The pan is hot.'), ['Is the pan hot?', 'The pan is hot?', 'Hot is the pan?'], 0, 'Move <b>is</b> to the front: <b>Is the pan hot?</b>'),
    P('What is missing?', sh('The big wooden spoon.'), MS3, 1, 'What about the spoon? It does not say. Add a predicate.'),
    P('What is missing?', sh('Slid off the table.'), MS3, 0, 'What slid off? It does not say. Add a subject.'),
    P('What is missing?', sh('The big wooden spoon fell.'), MS3, 2, 'What fell? The spoon. What happened? It fell. Nothing is missing.')
  ],
  check: [
    So('Sort: statement or command?', SC, [['Close the door.', 1], ['Eli closed the door.', 0], ['Please sit here.', 1], ['Zeidy sat here.', 0]], 'Commands: <b>Close the door. Please sit here.</b>'),
    P('What kind of sentence is it?', sh('Hand me the spoon.'), K3, 2, 'It tells someone to do something. It is a command.'),
    P('What kind of sentence is it?', sh('Will you hand me the spoon'), K3, 1, 'It asks if you will. It is a question.'),
    P('What is it?', sh('Spilled the milk.'), CF, 1, 'It already happened, and it does not say who. A fragment.'),
    P('What is it?', sh('Pour the milk.'), CF, 0, 'It tells you to do it now. It is a command.'),
    W('Who is the subject? Who\'s right?', sh('Please feed Hop.'), ['Avi', 'The subject is Hop, the bunny who eats.'], ['Naftali', 'The subject is you. It is hidden.'], 1, 'Who should feed Hop? <b>You</b>. Hop is the one you feed.', { c: ['Chaim', 'There is no subject. It is a fragment.'] }),
    B('Rinse the cups.', BC, 'The action first: <b>Rinse the cups.</b>', ['rinsed'], { show: tell('Tell Eli to rinse the cups.') }),
    B('Please open the box.', PO, 'Please, then the action: <b>Please open the box.</b>', ['opened'], { show: tell('Ask Abba to open the box. Start with please.') }),
    So('Sort: command or fragment?', CF2, [['Taste the frosting.', 0], ['Tasted the frosting.', 1], ['Fill the pan.', 0], ['Licked the plate.', 1]], 'Commands: <b>Taste the frosting. Fill the pan.</b>'),
    P('What is it?', sh('Did Hop brush off the flour?'), CF, 2, 'It asks. It ends with a question mark. A question.'),
    B('Get the eggs.', BC, 'The action first: <b>Get the eggs.</b>', ['got'], { show: tell('Tell Eli to get the eggs.') }),
    P('What kind of sentence is it?', sh('Abba told Eli to get the eggs.'), K3, 0, 'It tells what Abba did. It is a statement.')
  ],
  done: { say: 'I can write a command!', pic: '/pics/g1-cake-p2.webp', alt: 'Shmuli stirs the batter while Abba slides a cake pan into the oven',
    made: 'Shmuli\'s recipe, as commands', home: 'Give someone at home a polite command with please. Then do one they give you.' }
});
