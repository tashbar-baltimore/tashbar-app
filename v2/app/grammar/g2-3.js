/* v2/app/grammar/g2-3.js: Grammar Grade 2, Lesson 3: Commands and exclamations.
   SOURCE: skill and order from her grammar books (Grade 3 book lessons 5-8: Commands, Exclamations, their punctuation). Our own sentences (her rule).
   The rule taught: a command tells someone to do something; its naming part, "you", is hidden; it ends with a period (or ! when said strongly).
   An exclamation shows a strong feeling and ends with an exclamation mark. Now he knows all four kinds of sentences.
   Builds on: Lesson 2, statements and questions. Engine: gr-unit.js. Story: Shmuli and Eli's rainy sukkah.
   Command-or-exclamation sorts show NO end mark (MISTAKES 32): he sorts by the words (do it, or a strong feeling), never by the period or the !. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var CE = ['Command (do it)', 'Exclamation (strong feeling)'], EM = ['.', '?', '!'], K4 = ['a statement', 'a question', 'a command', 'an exclamation'];
GRU({
  id: 'gr-g2-3', code: 'GRAM.L02.03',
  skill: 'I can write commands and exclamations.',
  builds: 'Lesson 2: statements and questions',
  photos: [['/pics/g1-sukkah-p3.webp', 'Shmuli, Eli and Abba run through the rain with a box'], ['/pics/g1-sukkah-p6.webp', 'Shmuli and Eli point at a rainbow over the sukkah'], ['/pics/g1-sukkah-p1.webp', 'Shmuli and Eli hold up a long paper chain']],
  hook: { label: 'Run!', title: 'Do it, or a feeling?',
    pic: '/pics/g1-sukkah-p3.webp', alt: 'Shmuli, Eli and Abba run through the pouring rain holding a box over their heads',
    pair: [{ text: '<b>Bring</b> the box inside.' }, { text: 'What a storm<b>!</b>' }], point: 'A command tells you to do something. An exclamation shows a big feeling.',
    lines: ['Abba said: <b>Bring the box inside.</b>', 'Eli said: <b>What a storm!</b>', 'One tells you to <b>do</b> something. One shows a <b>feeling</b>.'] },
  hookb: P('Which one tells you to do something?', '', ['What a storm!', 'Bring the box inside.', 'Is the box inside?'], 1, '<b>Bring the box inside.</b> tells Eli what to do.', { pay: 'That is a command!' }),
  warm: [
    B('Where is my coat?', 'Build it. End it the right way.', '<b>Where</b> asks. <b>Where is my coat?</b>', ['.']),
    B('Is the box wet?', 'Turn it into a question.', 'Move <b>is</b> to the front: <b>Is the box wet?</b>', ['.'], { show: '<p class="spsent">Statement: The box is wet.</p>' })
  ],
  teach: [
    { label: 'a command', title: 'A <em>command</em> tells someone what to do.', text: 'Please pass the towel.',
      steps: [['It tells someone to <b>do</b> something.', [1, 2, 3], 'hB'], ['Who passes it? <b>You</b> do. The naming part <b>you</b> is hidden.', []], ['A command ends with a <b>period</b>.', [4], 'hA']],
      end: 'A command: do it! The hidden naming part is you.' },
    { label: 'an exclamation', title: 'An <em>exclamation</em> shows a strong feeling.', text: 'What a big rainbow!',
      steps: [['It shows a strong feeling: surprise, joy or fear.', [0, 1, 2, 3], 'hD'], ['It ends with an <b>exclamation mark</b>.', [4], 'hA'], ['Read it with feeling!', []]],
      end: 'A strong feeling? End with an exclamation mark.' },
    { label: 'four kinds', title: 'Now you know <em>four</em> kinds of sentences.', text: 'Look at the sky!',
      steps: [['It tells you to do something. It is a command.', [0, 1, 2, 3], 'hB'], ['Said very strongly, a command can end with <b>!</b>', [4], 'hA'], ['Tell <b>.</b> Ask <b>?</b> Command <b>.</b> or <b>!</b> Feeling <b>!</b>', []]],
      end: 'Statement, question, command, exclamation.' }
  ],
  we: [
    So('Command or exclamation? Sort.', CE, [['Close the door', 0], ['What a storm', 1], ['Get the towels', 0], ['How cold it is', 1]], 'Commands: <b>Close the door. Get the towels.</b> Feelings: <b>What a storm! How cold it is!</b>', { hint: 'Does it tell you to do something?' }),
    W('Which end mark? Who\'s right?', 'Hang up your wet coat ___', ['Naftali', 'a period'], ['Avi', 'a question mark'], 0, 'It tells you to do something. It does not ask. A command: <b>Hang up your wet coat.</b>', { hint: 'Does it ask, or tell you to do?', pay: 'Naftali knows a command!' }),
    F('Tap every command.', ['Eli, come inside.', 'It is so cold.', 'Bring the chairs.', 'We will eat soon.', 'Is the sukkah dry?', 'Wipe the table.'], ['Eli, come inside.', 'Bring the chairs.', 'Wipe the table.'], 'Commands tell someone to do: <b>come inside, bring the chairs, wipe the table</b>.', { hint: 'Who must do something?' }),
    B('Please bring the soup.', 'Make a command. Build it.', 'Start with please or with the thing to do: <b>Please bring the soup.</b>', ['?'], { hint: 'Who brings it? You! Start with please.' })
  ],
  levels: ['Level 1: which kind?', 'Level 2: the end mark', 'Level 3: write them'],
  L1: [
    So('Command or exclamation? Sort.', CE, [['Wipe your feet', 0], ['What a mess', 1], ['Shut the window', 0], ['How loud the thunder is', 1]], 'Commands: <b>Wipe your feet. Shut the window.</b>'),
    So('Command or exclamation? Sort.', CE, [['Hold the umbrella', 0], ['Oh no, the soup spilled', 1], ['Put on your boots', 0], ['What a long chain', 1]], 'Commands: <b>Hold the umbrella. Put on your boots.</b>'),
    P('What kind of sentence is it?', '<b>Help me carry the pot.</b>', K4, 2, 'It tells you to do something. A command.'),
    P('What kind of sentence is it?', '<b>Wow, the sun is out!</b>', K4, 3, 'It shows surprise and joy. An exclamation.'),
    P('What kind of sentence is it?', '<b>Who hung the chain?</b>', K4, 1, '<b>Who</b> asks. A question.'),
    P('What kind of sentence is it?', '<b>The chain is long.</b>', K4, 0, 'It tells something. A statement.')
  ],
  L2: [
    P('Which end mark?', 'What a loud storm ___', EM, 2, 'A strong feeling: <b>What a loud storm!</b>'),
    P('Which end mark?', 'Abba says it calmly: Please hand me a towel ___', EM, 0, 'Said calmly, a command ends with a period.'),
    P('Which end mark?', 'Are the chairs dry ___', EM, 1, '<b>Are</b> is at the front. It asks.'),
    P('Which end mark?', 'How happy Zeidy is ___', EM, 2, 'A strong feeling: <b>How happy Zeidy is!</b>'),
    P('Which end mark?', 'Abba hung a lamp ___', EM, 0, 'It tells something. A period.'),
    W('Which end mark? Who\'s right?', 'Oh no, my kippah is wet ___', ['Chaim', 'An exclamation mark. Oh no is a big feeling.'], ['Naftali', 'A question mark. He asks something.'], 0, '<b>Oh no</b> shows a strong feeling. An exclamation mark.', { c: ['Dovid', 'An exclamation mark. It tells you to do it.'] })
  ],
  L3: [
    B('Wipe the wet chairs.', 'Build the command.', 'The action comes first: <b>Wipe the wet chairs.</b>', ['?'], { show: '<p class="spsent">Tell Eli to wipe the chairs.</p>' }),
    B('What a loud storm!', 'Build the exclamation.', 'Strong feeling: <b>What a loud storm!</b>', ['?'], { show: '<p class="spsent">Show surprise at the storm.</p>' }),
    B('How happy we are!', 'Build the exclamation.', 'Strong feeling: <b>How happy we are!</b>', ['?'], { show: '<p class="spsent">Show joy.</p>' }),
    B('Please shut the window.', 'Build the command.', 'A polite command: <b>Please shut the window.</b>', ['?'], { show: '<p class="spsent">Ask Shmuli to shut the window, politely.</p>' }),
    B('Come see the rainbow!', 'Build the strong command.', 'A command said strongly ends with <b>!</b>', ['?'], { show: '<p class="spsent">Call Zeidy outside, fast!</p>' }),
    B('Hold the umbrella.', 'Build the command.', 'The action comes first: <b>Hold the umbrella.</b>', ['?'], { show: '<p class="spsent">Tell Eli to hold the umbrella.</p>' })
  ],
  big: { label: 'Fix the sukkah sign', pic: '/pics/g1-sukkah-p2.webp', alt: 'Shmuli hangs a paper chain in the sukkah',
    lines: ['<b>Eli\'s sign for the sukkah door:</b>', 'Wipe your feet? Shake off the rain. Close the door? Is it dry inside? What a great sukkah. Please come in.'],
    steps: [
      F('Three lines have the wrong end mark. Tap them.', ['Wipe your feet?', 'Shake off the rain.', 'Close the door?', 'Is it dry inside?', 'What a great sukkah.', 'Please come in.'], ['Wipe your feet?', 'Close the door?', 'What a great sukkah.'], 'Commands end with a period: <b>Wipe your feet. Close the door.</b> A feeling ends with <b>!</b>', { pay: 'You found all three!' }),
      B('Wipe your feet.', 'It is a command. Fix it.', 'It tells you to do something. A period.', ['?'], { from: 'Wipe your feet?', to: 'Wipe your feet.' }),
      B('Close the door.', 'It is a command. Fix it.', 'It tells you to do something. A period.', ['?'], { from: 'Close the door?', to: 'Close the door.' }),
      B('What a great sukkah!', 'It shows a feeling. Fix it.', 'A strong feeling: <b>What a great sukkah!</b>', ['.'], { from: 'What a great sukkah.', to: 'What a great sukkah!' }),
      B('Shake the rain off.', 'Add your own command to the sign.', 'A command tells someone to do something: <b>Shake the rain off.</b> or <b>Take a towel.</b>', ['take', 'towel', 'a'], { alt: ['Take a towel.', 'Take the towel.', 'Shake the towel.', 'Shake a towel.', 'Shake off the rain.', 'Shake the towel off.', 'Shake off the towel.', 'Take the towel off.', 'Take off the towel.'], to: '*', show: '<p class="spsent">Use some of the words. Start with the thing to do.</p>' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali says this has no naming part. Is he right?', wrote: 'Naftali read: <b>Sit down.</b>',
    opts: ['No. The naming part is a hidden you.', 'Yes. It is a fragment.', 'Yes. It needs a question mark.'], right: 0,
    why: '<b>Sit down.</b> means <b>You</b> sit down. A command hides its naming part.', pay: 'The hidden you!',
    fix: F('Tap every command.', ['Sit down.', 'The soup.', 'Eat slowly.', 'In the sukkah.', 'Abba is here.', 'Pass the salt.'], ['Sit down.', 'Eat slowly.', 'Pass the salt.'], 'Commands: <b>Sit down. Eat slowly. Pass the salt.</b> The others do not tell you to do something.') },
  mixed: [
    P('Which one asks?', '', ['The boots are wet', 'Are the boots wet', 'Wipe the boots'], 1, '<b>Are</b> moved to the front. It asks.'),
    B('Can Zeidy come in?', 'Turn it into a question.', 'Move <b>can</b> to the front: <b>Can Zeidy come in?</b>', ['.'], { show: '<p class="spsent">Statement: Zeidy can come in.</p>' }),
    So('Sort: sentence or fragment?', ['Sentence', 'Fragment'], [['Eli sneezed.', 0], ['A big wet towel.', 1], ['The lamp went out.', 0], ['Behind the chair.', 1]], 'Sentences: <b>Eli sneezed. The lamp went out.</b>'),
    T('Abba sat down. Who wants soup? I do. Where is the bread?', ['Who', 'Where'], 'Tap the words that start questions.', '<b>Who</b> and <b>Where</b> start questions.')
  ],
  check: [
    So('Command or exclamation? Sort.', CE, [['Pass the salt', 0], ['What a cold night', 1], ['Bring a spoon', 0], ['How good it smells', 1]], 'Commands: <b>Pass the salt. Bring a spoon.</b>'),
    P('What kind of sentence is it?', '<b>Put the cups away.</b>', K4, 2, 'It tells you to do something. A command.'),
    P('What kind of sentence is it?', '<b>What a huge rainbow!</b>', K4, 3, 'A strong feeling. An exclamation.'),
    P('Which end mark?', 'Abba asks in a quiet voice: Please close the box ___', EM, 0, 'A quiet, calm command ends with a period.'),
    P('Which end mark?', 'How wet we got ___', EM, 2, 'A strong feeling: <b>How wet we got!</b>'),
    B('Dry your hands.', 'Build the command.', 'The action comes first: <b>Dry your hands.</b>', ['?'], { show: '<p class="spsent">Tell Eli to dry his hands.</p>' }),
    B('What a big puddle!', 'Build the exclamation.', 'Strong feeling: <b>What a big puddle!</b>', ['?'], { show: '<p class="spsent">Show surprise at the puddle.</p>' }),
    F('Tap every command.', ['Take your boots off.', 'The boots are wet.', 'Hang your coat up.', 'Is it still raining?', 'Shut the door.', 'We are home.'], ['Take your boots off.', 'Hang your coat up.', 'Shut the door.'], 'Commands: <b>Take your boots off. Hang your coat up. Shut the door.</b>'),
    W('Which end mark? Who\'s right?', 'Oh, what a mess ___', ['Shmuli', 'A period. It just tells.'], ['Eli', 'An exclamation mark. What a mess is a big feeling.'], 1, 'A strong feeling. An exclamation mark.', { c: ['Avi', 'An exclamation mark. It tells you to do it.'] }),
    P('What kind of sentence is it?', '<b>Is the door shut?</b>', K4, 1, '<b>Is</b> is at the front. It asks.'),
    P('Which end mark?', 'Did you see the lightning ___', EM, 1, '<b>Did</b> starts a question.'),
    So('Command or exclamation? Sort.', CE, [['Open the door', 0], ['Oh no, it broke', 1], ['Sweep the floor', 0], ['What a surprise', 1]], 'Commands: <b>Open the door. Sweep the floor.</b>')
  ],
  done: { say: 'I can write commands and exclamations!', pic: '/pics/g1-sukkah-p6.webp', alt: 'Shmuli and Eli run out and point up at a rainbow over the sukkah',
    made: 'The sign lines you fixed', home: 'Say one command and one exclamation. Say the exclamation with feeling!' }
});
