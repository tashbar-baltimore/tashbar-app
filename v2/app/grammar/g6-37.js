/* v2/app/grammar/g6-37.js: Grammar Level 6, Lesson 37: Semicolons and colons (MECH.L06.03).
   Seat 3L4. SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); season: Shemos and
   Va'eira, Teves into Shvat (snow, the coat drive, a thank-you letter). Story: The Winter Newsletter goes on: the boys fix the marks
   in the thank-you letter to Mr. Stein, who gave the coats.
   The rules taught, each checked against words that could break it:
   - A semicolon joins two whole sentences with no and or but (The snow fell; we stayed home.). Wrong lines are only: a comma alone
     between two whole sentences, or a semicolon before a part that is not a whole sentence. "however" and "therefore" after a
     semicolon, and semicolons in long lists, are kept out.
   - A colon comes after a whole sentence, before a list (We need three things: ...). Never right after a verb (We need: ...). "such
     as" is kept out.
   - A colon between two whole sentences can be right in some books (when the second explains the first), so no item ever offers a
     colon between two whole sentences as the wrong choice, and every semicolon pair is two things side by side, not a reason.
   - Time (6:15) and a letter to a store or someone you do not know (Dear Mr. Stein:). A letter to Zeidy or a friend takes a comma.
     A comma after the greeting of a letter to a store is also seen, so no choice set holds a comma after a store greeting.
   ENGINE: builds show only . ? ! , so builds here are the "with and" way and the "take out the colon" fix; the marks themselves
   are picks and taps. Teach cards keep ; and : (gr-unit.js, 3L4).
   TWO-RIGHT TEST: every choice put in; every "Which one needs ...?" set has one line that needs it and two that need nothing;
   tworight.js run.
   Who's right?: Yehuda right in Together, Avrumi in the check.
   Builds on: Level 6, Lesson 36 (commas). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FR = 'Tap every sentence written right.', FW = 'Tap every sentence written wrong.', COLT = 'Tap the word a colon goes after.';
var RIGHTW = 'Which one is written right?', WRONG = 'Which one is written wrong?', SEMI = 'Tap the word a semicolon goes after.',
  COLW = 'Where does the colon go?', SEMIW = 'Where does the semicolon go?', OR = 'What goes in the blank?', NAME = 'What goes after the name?', OO = ['a semicolon', 'a colon', 'no mark here'];
var WHERE = 'Where does the comma go?', K = 'What kind of sentence is it?', KO = ['simple', 'compound', 'complex'], FIT = 'Which verb fits?',
  NEED = 'Which word needs a capital?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-37', code: 'MECH.L06.03', per: 5, shufPicks: true,
  skill: 'I can use semicolons and colons.',
  builds: 'Level 6, Lesson 36: commas',
  game: { game: 'case', skill: 'MECH.L06.03' },
  notRight: { 'We stayed home, and the snow fell.': 'the ask keeps the order of the two sentences (the snow fell first)',
    'The door slammed, and the wind blew.': 'the ask keeps the order of the two sentences (the wind blew first)',
    'After the fast ended we ate.': 'a long opening part needs a comma (Lesson 36)' },
  alt: { 'We need a broom, a mop, and a pail.': ['We need a broom, a pail, and a mop.', 'We need a mop, a broom, and a pail.', 'We need a mop, a pail, and a broom.', 'We need a pail, a broom, and a mop.', 'We need a pail, a mop, and a broom.'] },
  photos: [['/pics/lang-mech7-coat-rack.webp', 'At the chesed sale a boy in a navy sweater holds up a warm winter coat to show a younger boy'], ['/pics/lang-mech-writing-back.webp', 'At night in a shul library a boy with a fountain pen rests his chin on his hand and thinks']],
  hook: { label: 'Join them', title: '<em>It snowed, we stayed home.</em> Is it right?',
    pic: '/pics/lang-mech7-coat-rack.webp', alt: 'At the chesed sale a boy in a navy sweater holds up a warm winter coat to show a younger boy',
    pair: [{ text: '<b>It snowed, we stayed home.</b> A comma alone cannot join them.' }, { text: '<b>It snowed; we stayed home.</b> A semicolon can.' }],
    point: 'A semicolon joins two whole sentences.',
    lines: ['It snowed, we stayed home. A comma alone cannot join them.', 'It snowed; we stayed home. A semicolon can.'] },
  hookb: P(RIGHTW, '', ['We need three things: a broom, a mop, and a pail.', 'We need: three things a broom, a mop, and a pail.', 'We need three things; a broom, a mop, and a pail.'], 0, 'A whole sentence, then a colon, then the list.', { pay: 'A colon!' }),
  warm: [
    P(WHERE, S('Yes the bus is here.'), ['after Yes', 'after bus', 'after is'], 0, 'An opening word: <b>Yes,</b> the bus is here.'),
    P(RIGHTW, '', ['We bought eggs, milk, and jam.', 'We bought, eggs milk and jam.', 'We bought eggs milk, and, jam.'], 0, 'A list: a comma after each thing but the last.')
  ],
  teach: [
    { label: 'semicolons', title: 'A semicolon joins two whole sentences', text: 'The snow fell; we stayed home.',
      steps: [['One whole sentence: <b>The snow fell</b>', [0, 1, 2], 'hA'], ['Another whole sentence: <b>we stayed home</b>', [4, 5, 6], 'hB'], ['No <b>and</b>, no <b>but</b>? A semicolon joins them.', [3], 'hA']],
      end: 'Or use a comma and <b>and</b>: The snow fell, and we stayed home.' },
    { label: 'colons', title: 'A colon before a list', text: 'We need three things: a broom, a mop, and a pail.',
      steps: [['First, a whole sentence: <b>We need three things</b>', [0, 1, 2, 3], 'hA'], ['Then a colon, then the list.', [4], 'hB']],
      end: 'Never a colon right after <b>need</b> or <b>are</b>: We need a broom and a mop.' },
    { label: 'letters and time', title: 'Letters and time', text: 'Dear Mr. Stein:',
      steps: [['A letter to a store, or to someone you do not know: a colon after the name.', [3, 4], 'hA']],
      end: 'Time has a colon too: 6:15. A letter to Zeidy gets a comma: Dear Zeidy,' }
  ],
  we: [
    T('It is cold we will wear scarves.', ['cold'], SEMI, 'Two whole sentences: <b>It is cold; we will wear scarves.</b>', { hint: 'Where does the first sentence end?' }),
    P(RIGHTW, '', ['The bus leaves at 7:45.', 'The bus leaves at 7;45.', 'The bus leaves at 7,45.'], 0, 'Time: a colon between the hour and the minutes.', { hint: 'Which mark goes in a time?' }),
    P(COLW, S('Bring two things a hat and gloves.'), ['after things', 'after Bring', 'after hat'], 0, 'A whole sentence first: <b>Bring two things:</b> a hat and gloves.', { hint: 'Where does the whole sentence end?' }),
    W('Who is right?', '<b>We need: hats, gloves, and scarves.</b> Is the colon right?', ['Yehuda', 'No. We need is not a whole sentence.'], ['Avrumi', 'Yes. A list comes after it.'], 0, 'No colon right after need: <b>We need hats, gloves, and scarves.</b>', { c: ['Binyamin', 'No. Put a semicolon there.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: semicolons', 'Level 2: colons before a list', 'Level 3: time, letters, and both'],
  L1: [
    F(FR, ['The wind blew; the snow piled up.', 'The wind blew, the snow piled up.', 'Ezra baked the cake; Dov iced it.', 'Ezra baked; the cake Dov iced it.'], ['The wind blew; the snow piled up.', 'Ezra baked the cake; Dov iced it.'], 'Two whole sentences, no and: a semicolon between them.'),
    T('Dov shoveled the walk Ezra salted the steps.', ['walk'], SEMI, 'Two whole sentences: <b>Dov shoveled the walk;</b> Ezra salted the steps.'),
    P('Which one needs a semicolon?', '', ['Avi swept Dov mopped.', 'Avi swept and mopped the whole floor.', 'Avi and Dov swept the floor.'], 0, 'Two whole sentences, no and: <b>Avi swept; Dov mopped.</b>'),
    T('The bus was late we waited in the snow.', ['late'], SEMI, 'Two whole sentences: <b>The bus was late;</b> we waited in the snow.'),
    T('The shul was warm we stayed inside.', ['warm'], SEMI, 'Two whole sentences: <b>The shul was warm;</b> we stayed inside.'),
    F(FW, ['Avi ran; to the bus.', 'Avi ran; he was late.', 'The bus came; Avi ran.', 'Dov sang; and clapped.'], ['Avi ran; to the bus.', 'Dov sang; and clapped.'], '<b>to the bus</b> and <b>and clapped</b> are not whole sentences: no semicolon.'),
    B('The snow fell, and we stayed home.', 'Say it with and. Keep the order. Build it.', 'With and: a comma before <b>and</b>.', [], { show: S('The snow fell; we stayed home.') })
  ],
  L2: [
    T('We packed three things hats, mittens, and scarves.', ['things'], COLT, 'A whole sentence first: <b>We packed three things:</b>'),
    P(RIGHTW, '', ['Buy two things: milk and eggs.', 'Buy: two things milk and eggs.', 'Buy two; things milk and eggs.'], 0, 'A whole sentence, then a colon, then the list.'),
    F(FW, ['The list has: bread and fish.', 'We need two things: bread and fish.', 'We bought: rolls and eggs.', 'Bring two things: a pen and a pad.'], ['The list has: bread and fish.', 'We bought: rolls and eggs.'], 'No colon right after <b>has</b> or <b>bought</b>: the words before it are not a whole sentence.'),
    T('Bring these things a hat, a scarf, and gloves.', ['things'], 'Tap the word a colon goes after.', 'A whole sentence first: <b>Bring these things:</b>'),
    B('We need a broom, a mop, and a pail.', 'Take out the colon. Build it.', 'No colon right after <b>need</b>.', [], { show: S('We need: a broom, a mop, and a pail.') }),
    F('Tap every sentence that needs a colon.', ['Pack three things hats, gloves, and scarves.', 'Pack your hat and gloves.', 'We need three things bread, eggs, and milk.', 'We need bread and milk.'], ['Pack three things hats, gloves, and scarves.', 'We need three things bread, eggs, and milk.'], 'A whole sentence, then a list: a colon after <b>things</b>.'),
    P(OR, S('Bring three things ___ a pen, a pad, and a book.'), OO, 1, 'A whole sentence, then a list: a colon. <b>Bring three things:</b>')
  ],
  L3: [
    P(RIGHTW, '', ['Maariv is at 6:15.', 'Maariv is at 6;15.', 'Maariv is at 6,15.'], 0, 'Time: a colon between the hour and the minutes.'),
    P('Which mark goes after the name?', S('A letter to a store: <b>Dear Mr. Stein</b>'), OO, 1, 'A letter to a store: a colon. <b>Dear Mr. Stein:</b>'),
    P(NAME, S('A letter to Zeidy: <b>Dear Zeidy</b>'), ['a comma', 'a colon', 'a semicolon'], 0, 'A letter to Zeidy: a comma. <b>Dear Zeidy,</b>'),
    T('We need two things soap and towels.', ['things'], COLT, 'A whole sentence, then a list: <b>We need two things:</b>'),
    P(OR, S('Dov read a book ___ Ezra played chess.'), OO, 0, 'Two whole sentences, no and: a semicolon.'),
    P(OR, S('We need ___ soap and towels.'), OO, 2, 'No mark right after <b>need</b>: We need soap and towels.'),
    T('Avi swept the floor Eli washed the dishes.', ['floor'], SEMI, 'Two whole sentences: <b>Avi swept the floor;</b> Eli washed the dishes.')
  ],
  big: { label: 'Fix the thank-you letter', pic: '/pics/lang-mech-writing-back.webp', alt: 'At night in a shul library a boy with a fountain pen rests his chin on his hand and thinks',
    lines: ['<b>The letter to Mr. Stein is missing five marks:</b>', 'Dear Mr. Stein / The coats came on Sunday they kept the boys warm. We gave out three things coats, hats, and scarves. The sale opened at 9 30. Many boys came the coats were gone by noon.'],
    steps: [
      P('What goes after Dear Mr. Stein?', '', OO, 1, 'A letter to a store: <b>Dear Mr. Stein:</b>', { from: 'Dear Mr. Stein', to: 'Dear Mr. Stein:' }),
      P(SEMIW, '', ['after Sunday', 'after came', 'after kept'], 0, 'Two whole sentences: <b>The coats came on Sunday;</b>', { from: 'The coats came on Sunday they kept the boys warm.', to: 'The coats came on Sunday; they kept the boys warm.' }),
      P(RIGHTW, '', ['We gave out three things: coats, hats, and scarves.', 'We gave out: three things coats, hats, and scarves.', 'We gave out three things; coats, hats, and scarves.'], 0, 'A whole sentence, then the list: <b>three things:</b>', { from: 'We gave out three things coats, hats, and scarves.', to: 'We gave out three things: coats, hats, and scarves.' }),
      P('What goes between 9 and 30?', '', ['a colon', 'a semicolon', 'a comma'], 0, 'Time: <b>9:30</b>.', { from: 'The sale opened at 9 30.', to: 'The sale opened at 9:30.' }),
      P(RIGHTW, '', ['Many boys came; the coats were gone by noon.', 'Many boys came, the coats were gone by noon.', 'Many boys; came the coats were gone by noon.'], 0, 'Two whole sentences, no and: a semicolon.', { from: 'Many boys came the coats were gone by noon.', to: 'Many boys came; the coats were gone by noon.' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>We ate; after the fast ended.</b>',
    opts: ['After the fast ended is not a whole sentence.', 'Ate needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'A semicolon needs a whole sentence on each side. <b>We ate after the fast ended.</b>', pay: 'No semicolon!',
    fix: B('We ate after the fast ended.', 'Fix it. Build it.', 'One sentence: no semicolon.', []) },
  mixed: [
    P(NEED, S('We met rabbi Gold in Shvat.'), ['rabbi', 'met', 'in'], 0, 'A title before a name: <b>Rabbi Gold</b>.'),
    P(WHERE, S('When the snow stopped we went out.'), ['after stopped', 'after snow', 'after went'], 0, 'A long opening part: <b>When the snow stopped,</b>'),
    P(FIT, S('Each of the boys ___ a scarf.'), ['has', 'have', 'having'], 0, 'Each is one: <b>has</b>.'),
    P(K, S('Dov read; Ezra wrote.'), KO, 1, 'Two whole sentences: <b>compound</b>.')
  ],
  check: [
    F(FR, ['The bell rang; we ran to class.', 'The bell rang, we ran to class.', 'The bell; rang we ran to class.', 'The door shut; the room got quiet.'], ['The bell rang; we ran to class.', 'The door shut; the room got quiet.'], 'Two whole sentences, no and: a semicolon between them.'),
    T('We have three rules be kind, be quiet, and be on time.', ['rules'], COLT, 'A whole sentence first: <b>We have three rules:</b>'),
    P(RIGHTW, '', ['Shacharis is at 7:30.', 'Shacharis is at 7;30.', 'Shacharis is at 7,30.'], 0, 'Time: a colon.'),
    W('Who is right?', '<b>Ezra read a book Dov played chess.</b> What does it need?', ['Yehuda', 'A colon after book.'], ['Avrumi', 'A semicolon after book.'], 1, 'Two whole sentences, no and: <b>Ezra read a book; Dov played chess.</b>', { c: ['Binyamin', 'A semicolon after Ezra.'] }),
    F(FW, ['We bought: rolls and fish.', 'We bought two things: rolls and fish.', 'We bought rolls and fish.', 'We need: soap and towels.'], ['We bought: rolls and fish.', 'We need: soap and towels.'], 'No colon right after <b>bought</b> or <b>need</b>.'),
    T('The snow stopped we went sledding.', ['stopped'], SEMI, 'Two whole sentences: <b>The snow stopped;</b> we went sledding.'),
    P('Which mark ends the greeting?', S('A letter to a store: <b>Dear Mr. Katz</b>'), OO, 1, 'A letter to a store: a colon. <b>Dear Mr. Katz:</b>'),
    B('The wind blew, and the door slammed.', 'Say it with and. Keep the order. Build it.', 'With and: a comma before <b>and</b>.', [], { show: S('The wind blew; the door slammed.') }),
    F('Tap every sentence that needs a semicolon.', ['Dov sang Ezra clapped.', 'Dov sang and clapped.', 'Dov and Ezra sang.', 'The tea was hot Avi sipped it slowly.'], ['Dov sang Ezra clapped.', 'The tea was hot Avi sipped it slowly.'], 'Two whole sentences with no and: a semicolon. <b>Dov sang; Ezra clapped.</b>'),
    T('Pack three things a coat, a hat, and boots.', ['things'], COLT, 'A whole sentence, then a list: <b>Pack three things:</b>'),
    F(FW, ['The cocoa was hot; and sweet.', 'The cocoa was hot; we sipped it.', 'The cocoa was hot and sweet.', 'The tea was warm; and good.'], ['The cocoa was hot; and sweet.', 'The tea was warm; and good.'], '<b>and sweet</b> and <b>and good</b> are not whole sentences: no semicolon.'),
    P(RIGHTW, '', ['Bring two things: a pen and a pad.', 'Bring: two things a pen and a pad.', 'Bring two things; a pen and a pad.'], 0, 'A whole sentence, then a colon, then the list.')
  ],
  done: { say: 'I can use semicolons and colons!', pic: '/pics/lang-mech-writing-back.webp', alt: 'At night in a shul library a boy with a fountain pen rests his chin on his hand and thinks',
    made: 'The thank-you letter, fixed', home: 'Write a list for a trip. Start with a whole sentence and a colon.' }
});
