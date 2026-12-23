/* v2/app/grammar/g4-37.js: Grammar Level 4, Lesson 37: Quotation marks and dialogue (MECH.L04.03). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against cases that could break them):
   - Quotation marks go around the exact words someone says.
   - The first word he says starts with a capital.
   - Said after his words: his words end with a comma (or ? or !) inside the marks: "We need a plan," said Tzvi.
     Said first: a comma after said, and the end mark inside the marks: Tzvi said, "We need a plan."
   Two-right test: "said Tzvi" and "Tzvi said" after the words are both right, so every pick keeps one order in all its choices
   and no ask is about where "said" goes; the end mark outside the marks ("plan".) is wrong here (American English, her book).
   No word-tile builds: the stage splits words with PV.WTOK, which drops quotation marks (MISTAKES 74), so the boy chooses
   whole written sentences, taps the words said, and picks the mark; no teach line has quotation marks (the point box shows them).
   Each of , . ? as "what goes after his words" is right at least once in practice and in the check.
   Builds on: Level 4, Lesson 36: commas.
   Engine: gr-unit.js. Story: Book B2, Lost on Ridge Trail (what the boys said under the ledge). */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var WR = 'Which one is right?';
var IN = 'Which words go inside the quotation marks?';
var WM = 'What goes after his words?';
var MK = [',', '.', '?'];
GRU({
  id: 'gr-g4-37', code: 'MECH.L04.03',
  skill: 'I can use quotation marks when someone talks.',
  builds: 'Level 4, Lesson 36: commas',
  game: { game: 'switch-yard', skill: 'MECH.L04.03' },
  alt: {},
  photos: [['/pics/core-c45-b2-ch5.webp', 'Night under the ledge; the Big Dipper and a far light'], ['/pics/core-c45-b2-ch2.webp', 'Tzvi Hirsch slides down a slope after his red cap in the rain'], ['/pics/core-c45-b2-ch8.webp', 'Scout the search dog licks Tzvi Hirsch; the ranger arrives']],
  hook: { label: 'Quotation marks', title: 'Who said <em>what</em>?',
    pic: '/pics/core-c45-b2-ch5.webp', alt: 'Night under the ledge; the Big Dipper and a far light',
    pair: [{ text: 'Tzvi said that they were lost.' }, { text: 'Tzvi said, <b>“</b>We are lost.<b>”</b>' }], point: 'In the second line, we write his own words. Quotation marks go around them.',
    lines: ['Tzvi said that they were lost.', 'Tzvi said, “We are lost.”', 'Today: quotation marks around the words someone says.'] },
  hookb: P(IN, '<b>We are lost, said Tzvi.</b>', ['We are lost', 'said Tzvi', 'lost, said'], 0, 'His own words: <b>“We are lost,” said Tzvi.</b>', { pay: 'His words!' }),
  warm: [
    P('Which one needs a comma?', '', ['Avrumi sit here.', 'Avrumi sat here.', 'Avrumi is here.'], 0, 'We talk to Avrumi: <b>Avrumi, sit here.</b>'),
    P('Where does the comma go?', '<b>Yes we have a map.</b>', ['after Yes', 'after we', 'after have'], 0, 'Yes opens it: <b>Yes, we have a map.</b>')
  ],
  teach: [
    { label: 'his words', title: 'Quotation marks go around <em>his words</em>.', text: 'We need a plan.',
      steps: [['These are the words Tzvi said.', [0, 1, 2, 3], 'hB'], ['Quotation marks go around them, at the start and the end.', []], ['Said first? Put a comma after <b>said</b>.', []], ['His words end with a period, inside the quotation marks.', []]],
      end: '<b>Tzvi said, “We need a plan.”</b>' },
    { label: 'a capital', title: 'His first word gets a <em>capital</em>.', text: 'Look at the cloud!',
      steps: [['<b>Look</b> is the first word Avrumi said.', [0], 'hA'], ['So it starts with a capital.', []], ['The <b>!</b> stays inside the quotation marks.', [4], 'hD']],
      end: '<b>“Look at the cloud!” said Avrumi.</b>' },
    { label: 'said after', title: 'Said after? End his words with a <em>comma</em>.', text: 'We need a plan, said Tzvi.',
      steps: [['<b>We need a plan</b>: his words.', [0, 1, 2, 3], 'hB'], ['A comma ends his words, not a period.', [4], 'hD'], ['The comma goes inside the quotation marks.', []], ['A question? A <b>?</b> ends his words instead.', []], ['“Is it far<b>?</b>” <b>asked</b> Tzvi. Asked stays small.', []]],   /* LOOK-34: the ? inside and a small asked were checked (check items 1 and 3) but only met in feedback */
      end: '<b>“We need a plan,” said Tzvi.</b>' }
  ],
  we: [
    T('We must hurry, said Avrumi.', ['We', 'must', 'hurry'], 'Tap the words Avrumi said.', 'His words: <b>“We must hurry,” said Avrumi.</b>', { hint: 'Not said Avrumi. What did he say?' }),
    P(WM, '<b>“We must hurry___” said Avrumi.</b>', MK, 0, 'Said comes after: a comma. <b>“We must hurry,” said Avrumi.</b>', { hint: 'Said comes after his words.' }),
    P(WR, '', ['Tzvi said, “we are lost.”', 'Tzvi said, “We are lost.”', 'Tzvi said “We are lost.”'], 1, 'A comma after said, and a capital: <b>Tzvi said, “We are lost.”</b>'),
    W('Who is right?', '<b>Which one is right?</b>', ['Yehuda', '“Is it far?” asked Tzvi.'], ['Dovid', '“Is it far” asked Tzvi?'], 0, 'The ? is part of his words, so it goes inside: <b>“Is it far?” asked Tzvi.</b>', { c: ['Binyamin', '“Is it far?” Asked Tzvi.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find his words', 'Level 2: the quotation marks', 'Level 3: pick the right one'],
  L1: [
    T('The cap is gone, said Tzvi.', ['The', 'cap', 'is', 'gone'], 'Tap the words Tzvi said.', 'His words: <b>“The cap is gone,” said Tzvi.</b>'),
    P(IN, '<b>Stay close, said Reb Akiva.</b>', ['Stay close', 'said Reb Akiva', 'close, said'], 0, 'His words: <b>“Stay close,” said Reb Akiva.</b>'),
    T('Avrumi said, I see a light.', ['I', 'see', 'a', 'light'], 'Tap the words Avrumi said.', 'His words: <b>Avrumi said, “I see a light.”</b>'),
    P(IN, '<b>Is help coming? asked Avrumi.</b>', ['Is help coming?', 'asked Avrumi', 'Is help'], 0, 'His words: <b>“Is help coming?” asked Avrumi.</b>'),
    T('Look at the drone, said Dovid.', ['Look', 'at', 'the', 'drone'], 'Tap the words Dovid said.', 'His words: <b>“Look at the drone,” said Dovid.</b>'),
    So('Who is talking?', ['said first', 'said after', 'no one talks'], [['Tzvi said, “Wait.”', 0], ['“Wait,” said Tzvi.', 1], ['Tzvi waited.', 2], ['Avrumi said, “Look!”', 0], ['“Look!” said Avrumi.', 1], ['Avrumi looked up.', 2]], 'Said first: <b>Tzvi said, Avrumi said</b>. Said after: <b>said Tzvi, said Avrumi</b>. No marks when no one talks.')
  ],
  L2: [
    P(WM, '<b>“The rock is dry___” said Tzvi.</b>', MK, 0, 'Said comes after: a comma. <b>“The rock is dry,” said Tzvi.</b>'),
    P(WM, '<b>Tzvi said, “The rock is dry___”</b>', MK, 1, 'Said came first, so his words end the sentence: a period. <b>Tzvi said, “The rock is dry.”</b>'),
    P(WM, '<b>“Can you see the arrow___” asked Dovid.</b>', MK, 2, 'He asks: a question mark. <b>“Can you see the arrow?” asked Dovid.</b>'),
    P(WM, '<b>Avrumi said, “The rain stopped___”</b>', MK, 1, 'Said came first: a period. <b>Avrumi said, “The rain stopped.”</b>'),
    P(WM, '<b>“We will wait here___” said Reb Akiva.</b>', MK, 0, 'Said comes after: a comma. <b>“We will wait here,” said Reb Akiva.</b>'),
    P(WM, '<b>“Where is my cap___” asked Tzvi.</b>', MK, 2, 'He asks: a question mark. <b>“Where is my cap?” asked Tzvi.</b>')
  ],
  L3: [
    P(WR, '', ['“We need a plan” said Tzvi.', '“We need a plan,” said Tzvi.', 'We need “a plan,” said Tzvi.'], 1, '<b>“We need a plan,” said Tzvi.</b>'),
    P(WR, '', ['Avrumi said, “Look up.”', 'Avrumi said, “look up.”', 'Avrumi said “Look up.”'], 0, '<b>Avrumi said, “Look up.”</b>'),
    P(WR, '', ['“Is it far,” asked Dovid.', '“Is it far?” asked Dovid.', '“Is it far” asked Dovid?'], 1, '<b>“Is it far?” asked Dovid.</b>'),
    P(WR, '', ['“The dog is here!” said the ranger.', '“The dog is here”! said the ranger.', 'The dog is here! “said the ranger.”'], 0, '<b>“The dog is here!” said the ranger.</b>'),
    P(WR, '', ['Tzvi said, “We are safe”.', 'Tzvi said, “We are safe.”', 'Tzvi said, We are safe.'], 1, '<b>Tzvi said, “We are safe.”</b>'),
    P(WR, '', ['“Thank you,” said Avrumi.', '“thank you,” said Avrumi.', '“Thank you” said Avrumi.'], 0, '<b>“Thank you,” said Avrumi.</b>')
  ],
  big: { label: 'Fix Avrumi\'s story', pic: '/pics/core-c45-b2-ch8.webp', alt: 'Scout the search dog licks Tzvi Hirsch; the ranger arrives',
    lines: ['<b>Avrumi\'s story:</b>', 'We are lost, said Tzvi. Look at that cloud! said Avrumi. Tzvi said, Stay under the rock.'],
    steps: [
      T('We are lost, said Tzvi. Look at that cloud! said Avrumi. Tzvi said, Stay under the rock.', ['We', 'are', 'lost'], 'Tap the words Tzvi said first.', 'His first words: <b>We are lost</b>.', { pay: 'His words!' }),
      P(WR, '<b>We are lost, said Tzvi.</b>', ['“We are lost” said Tzvi.', '“We are lost,” said Tzvi.', '“We are lost, said Tzvi.”'], 1, '<b>“We are lost,” said Tzvi.</b>', { to: '“We are lost,” said Tzvi.' }),
      P(WR, '<b>Look at that cloud! said Avrumi.</b>', ['“Look at that cloud”! said Avrumi.', 'Look at “that cloud!” said Avrumi.', '“Look at that cloud!” said Avrumi.'], 2, '<b>“Look at that cloud!” said Avrumi.</b>', { to: '“Look at that cloud!” said Avrumi.' }),
      P(WR, '<b>Tzvi said, Stay under the rock.</b>', ['Tzvi said, “Stay under the rock.”', 'Tzvi said, “stay under the rock.”', 'Tzvi said “Stay under the rock.”'], 0, '<b>Tzvi said, “Stay under the rock.”</b>', { to: 'Tzvi said, “Stay under the rock.”' }),
      P('Add a line. Which words go inside the quotation marks?', '<b>Will Scout find us? asked Avrumi.</b>', ['Will Scout find us?', 'asked Avrumi', 'Will Scout'], 0, '<b>“Will Scout find us?” asked Avrumi.</b>', { to: '“Will Scout find us?” asked Avrumi.' })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>“We need a plan”, said Avrumi.</b>',
    opts: ['The comma goes inside the quotation marks.', 'Take out the quotation marks.', 'Nothing is wrong with it.'], right: 0,
    why: 'Inside: <b>“We need a plan,” said Avrumi.</b>', pay: 'Inside!',
    fix: P('Fix it. Which one is right?', '', ['“We need a plan,” said Avrumi.', '“We need a plan”, said Avrumi.', '“We need a plan.” said Avrumi.'], 0, '<b>“We need a plan,” said Avrumi.</b>') },
  mixed: [
    P('Which word fits?', '<b>We have ___ ponchos.</b>', ['to', 'too', 'two'], 2, 'The number 2: <b>two</b>.'),
    P('Which word fits?', '<b>We did not see ___.</b>', ['anything', 'nothing', 'none'], 0, 'Not is the no-word, so: <b>anything</b>.'),
    P('Which joins them best?', '<b>Avrumi waved. Tzvi waved.</b>', ['Avrumi waved and Tzvi.', 'Avrumi and Tzvi waved.', 'Avrumi, Tzvi waved.'], 1, 'Same action: <b>Avrumi and Tzvi waved.</b>')
  ],
  check: [
    T('I am cold, said Avrumi.', ['I', 'am', 'cold'], 'Tap the words Avrumi said.', 'His words: <b>“I am cold,” said Avrumi.</b>'),
    P('Which words tell who is talking?', '<b>Get the poncho, said Tzvi.</b>', ['Get the poncho', 'said Tzvi', 'poncho, said'], 1, 'These words stay outside: <b>“Get the poncho,” said Tzvi.</b>'),
    P(WM, '<b>“The fog is thick___” said Dovid.</b>', MK, 0, 'Said comes after: a comma.'),
    P(WM, '<b>Reb Akiva said, “Everyone is here___”</b>', MK, 1, 'Said came first: a period.'),
    P(WM, '<b>“Did you hear that___” asked Avrumi.</b>', MK, 2, 'He asks: a question mark.'),
    P(WR, '', ['“We found them!” said the ranger.', '“We found them”! said the ranger.', '“we found them!” said the ranger.'], 0, '<b>“We found them!” said the ranger.</b>'),
    P(WR, '', ['Tzvi said “Thank you.”', 'Tzvi said, “thank you.”', 'Tzvi said, “Thank you.”'], 2, '<b>Tzvi said, “Thank you.”</b>'),
    W('Who is right?', '<b>Which one is right?</b>', ['Avrumi', '“Is the trail wet?” asked Dovid.'], ['Yehuda', '“Is the trail wet” asked Dovid?'], 0, 'The ? goes inside: <b>“Is the trail wet?” asked Dovid.</b>', { c: ['Binyamin', '“Is the trail wet?” Asked Dovid.'] }),
    So('Who is talking?', ['said first', 'said after', 'no one talks'], [['Dovid said, “Go.”', 0], ['“Go,” said Dovid.', 1], ['Dovid went home.', 2]], 'Said first, said after, and no marks when no one talks.'),
    T('Tzvi said, My cap is wet.', ['My', 'cap', 'is', 'wet'], 'Tap the words Tzvi said.', 'His words: <b>Tzvi said, “My cap is wet.”</b>'),
    P(WR, '', ['“We are safe” said Tzvi.', '“We are safe,” said Tzvi.', 'We are “safe,” said Tzvi.'], 1, '<b>“We are safe,” said Tzvi.</b>'),
    P('Which words tell who is talking?', '<b>Where is Scout? asked Avrumi.</b>', ['Where is Scout?', 'asked Avrumi', 'Where is'], 1, 'These words stay outside: <b>“Where is Scout?” asked Avrumi.</b>')
  ],
  done: { say: 'I can write what someone says!', pic: '/pics/core-c45-b2-ch2.webp', alt: 'Tzvi Hirsch slides down a slope after his red cap in the rain',
    made: 'Avrumi\'s story, with every mark in', home: 'Write one thing your Abba said today. Use quotation marks.' }
});
