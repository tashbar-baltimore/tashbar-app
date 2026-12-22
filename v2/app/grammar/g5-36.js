/* v2/app/grammar/g5-36.js: Grammar Level 5, Lesson 36: Quotation marks in dialogue (MECH.L05.06). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 46. Our own sentences (her rule).
   Story: Book B2, lost on Ridge Trail: Tzvi Hirsch writes the talk at the campfire for the newsletter.
   The rules taught (each checked against words that could break them):
   - Quotation marks go around a speaker's exact words. A comma after said (or asked) before the marks. The first word he says gets
     a capital. The period or question mark goes inside the closing mark.
   - His words first: a comma inside the marks, then said ("We are lost," said Avrumi.). A question keeps its ? inside.
   - A new speaker gets a new line.
   - Not his exact words (said that, asked if): no marks.
   Break cases kept out: split quotes ("We," said Avrumi, "are lost."); a ! line where a comma could also go; ? outside the marks;
   a quote inside a quote.
   ENGINE: builds show only words and . ? ! , so the marks are picks and taps; builds are the told way (said that), with the line
   without "that" in alt. Teach cards keep quote marks (gr-unit.js).
   Two-right test: every "written right" set has one line with every rule kept; every choice put in; tworight.js run.
   Who's right?: Yehuda right in Together, Tzvi Hirsch in the big step, Avrumi in the check (plan in grammar-3L4-G5A-PLAN.md).
   Builds on: Level 5, Lesson 35: subject and object pronouns. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var PM = 'Put in the right mark.';
var RIGHTW = 'Which one is written right?', WRONG = 'Which one is written wrong?', IN = 'Which words go inside the marks?',
  SETOUT = 'Where does the new line start?', NOQ = 'Say it with no marks. Build it.', NEEDQ = 'Which one needs quotation marks?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-36', code: 'MECH.L05.06', shufPicks: true,
  skill: 'I can write talk with quotation marks.',
  builds: 'Level 5, Lesson 35: subject and object pronouns',
  game: { game: 'case', skill: 'MECH.L05.06' },
  alt: { 'Avrumi said that they were lost.': ['Avrumi said they were lost.'], 'Dovid said that they could go home.': ['Dovid said they could go home.'],
    'Avrumi said that he was cold.': ['Avrumi said he was cold.'] },
  photos: [['/pics/core-c45-b2-ch10.webp', 'Tzvi Hirsch tells the story at the campfire while the ranger holds up the red cap'], ['/pics/core-c45-b2-ch5.webp', 'Night under the ledge: the Big Dipper and a far light']],
  hook: { label: 'Who said it?', title: 'Who said what?',
    pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire while the ranger holds up the red cap',
    pair: [{ text: 'Avrumi said we are lost Tzvi Hirsch said stay calm' }, { text: 'Avrumi said, “We are lost.”<br>Tzvi Hirsch said, “Stay calm.”' }], point: 'Marks and a new line show who said what.',
    lines: ['Avrumi said we are lost Tzvi Hirsch said stay calm', 'Avrumi said, “We are lost.” Tzvi Hirsch said, “Stay calm.”'] },
  hookb: P(IN, S('Tzvi Hirsch said, My cap fell.'), ['My cap fell.', 'Tzvi Hirsch said,', 'said, My cap'], 0, 'His exact words: <b>Tzvi Hirsch said, “My cap fell.”</b>', { pay: 'His words!' }),
  warm: [
    P('Which word fits?', S('Avrumi and ___ got lost.'), ['I', 'me', 'us'], 0, 'Take Avrumi out: <b>I</b> got lost.'),
    P('Which plural is spelled right?', S('We heard two loud ___.'), ['crashes', 'crashs', 'crashies'], 0, 'Crash ends in sh: <b>crashes</b>.')
  ],
  teach: [
    { label: 'his words', title: 'Marks go around his words', text: 'Dovid said, “Look at the sky.”',
      steps: [['A comma after <b>said</b>.', [2], 'hA'], ['Marks around his exact words. His first word gets a capital.', [3, 4, 9], 'hB'], ['The period goes inside.', [8], 'hA']],
      end: 'Dovid said, “Look at the sky.”' },
    { label: 'words first', title: 'His words can come first', text: '“We are lost,” said Avrumi.',
      steps: [['His words come first.', [1, 2, 3], 'hA'], ['A comma inside the marks, not a period.', [4, 5], 'hB']],
      end: 'A question keeps its ? inside: “Where are we?” asked Avrumi.' },
    { label: 'new speaker', title: 'A new speaker, a new line', vs: 'Avrumi asked, “Where are we?”', text: 'Tzvi Hirsch said, “I do not know.”',
      steps: [['Line 1: Avrumi talks. His ? goes inside.', [], 'hA'], ['Now Tzvi Hirsch talks: he starts a new line.', [0, 1], 'hB']],
      end: 'Not his exact words? No marks: Avrumi asked where they were.' }
  ],
  we: [
    T('Avrumi said, The storm is coming.', ['The', 'storm', 'is', 'coming'], 'Tap the words Avrumi said.', 'His exact words: <b>Avrumi said, “The storm is coming.”</b>', { hint: 'Which words came out of his mouth?' }),
    P(RIGHTW, '', ['Dovid said, “I see a light.”', 'Dovid said “I see a light.”', 'Dovid said, “i see a light.”'], 0, 'A comma after said, a capital first, the period inside.', { hint: 'Check the comma and the capital.' }),
    P(SETOUT, S('Avrumi asked, “Are you cold?” Tzvi Hirsch said, “Yes.”'), ['before Tzvi Hirsch', 'before asked', 'before Yes'], 0, 'A new speaker, a new line: <b>Tzvi Hirsch</b> starts it.', { hint: 'Who talks second?' }),
    W('Who is right?', '<b>“We need help” said Avrumi.</b> What is missing?', ['Yehuda', 'A comma inside the marks, after help.'], ['Binyamin', 'A period after help.'], 0, 'His words come first: <b>“We need help,” said Avrumi.</b>', { c: ['Tzvi Hirsch', 'A question mark after Avrumi.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: his words, said, and a comma', 'Level 2: his words first, and questions', 'Level 3: a new line, and told words'],
  L1: [
    P(IN, S('Ranger Morales said, You are safe now.'), ['You are safe now.', 'Ranger Morales said,', 'said, You are'], 0, 'His exact words: <b>“You are safe now.”</b>'),
    P(RIGHTW, '', ['Avrumi said, “The rain stopped.”', 'Avrumi said, “the rain stopped.”', 'Avrumi said “The rain stopped.”'], 0, 'A comma after said, a capital first.'),
    P(WRONG, '', ['Dovid said, “Look up”.', 'Dovid said, “Look up.”', '“Look up,” Dovid said.'], 0, 'The period goes inside: <b>“Look up.”</b>'),
    T('Tzvi Hirsch said, I lost my red cap.', ['I', 'lost', 'my', 'red', 'cap'], 'Tap the words Tzvi Hirsch said.', 'His exact words: <b>“I lost my red cap.”</b>'),
    P(PM, S('Yehuda said___ “Wait for me.”'), [',', '.', ':'], 0, 'A comma after said: <b>Yehuda said, “Wait for me.”</b>'),
    P(NEEDQ, '', ['Avrumi said, I am hungry.', 'Avrumi said that he was hungry.', 'Avrumi was hungry.'], 0, 'His exact words: <b>Avrumi said, “I am hungry.”</b>'),
    T('Binyamin said, The dog found us.', ['The', 'dog', 'found', 'us'], 'Tap the words Binyamin said.', 'His exact words: <b>“The dog found us.”</b> Said is not his word.', { mark: 'find', hint: 'Which words came out of his mouth?' })
  ],
  L2: [
    P(RIGHTW, '', ['“We are lost,” said Avrumi.', '“We are lost.” said Avrumi.', '“We are lost”, said Avrumi.'], 0, 'His words first: a comma inside the marks.'),
    P(RIGHTW, '', ['Dovid asked, “Is that a drone?”', 'Dovid asked, “Is that a drone”?', 'Dovid asked, “is that a drone?”'], 0, 'He asks: the ? goes inside.'),
    P(WRONG, '', ['“Stay here.” said the ranger.', '“Stay here,” said the ranger.', 'The ranger said, “Stay here.”'], 0, 'His words first: a comma, not a period.'),
    B('Avrumi said that they were lost.', NOQ, 'Not his exact words: no marks.', [], { show: S('Avrumi said, “We are lost.”') }),
    P(RIGHTW, '', ['“Where is my cap?” asked Tzvi Hirsch.', '“Where is my cap,” asked Tzvi Hirsch.', '“Where is my cap”? asked Tzvi Hirsch.'], 0, 'A question keeps its ? inside.'),
    P(NEEDQ, '', ['Dovid said, Good dog!', 'Dovid patted the good dog.', 'Dovid said that Scout was good.'], 0, 'His exact words: <b>Dovid said, “Good dog!”</b>'),
    P(PM, S('“The trail is wet___” said Avrumi.'), [',', '.', '?'], 0, 'His words first, then said: a comma inside the marks. <b>“The trail is wet,” said Avrumi.</b>', { hint: 'His words come first. Is it the end of the sentence?' }),
    P(PM, S('“Is that a drone___” asked Dovid.'), ['.', '?', ','], 1, 'He asks: the <b>?</b> goes inside the marks.', { hint: 'Is he telling or asking?' }),
    T('The ranger said, Stay on this trail.', ['Stay', 'on', 'this', 'trail'], 'Tap the words the ranger said.', 'His exact words: <b>“Stay on this trail.”</b> <b>The ranger said</b> is not his words.', { mark: 'find', hint: 'Only the words inside the marks.' })
  ],
  L3: [
    P(SETOUT, S('Dovid said, “Look!” Yehuda asked, “What is it?”'), ['before Yehuda', 'before Look', 'before What'], 0, 'A new speaker: a new line.'),
    P('Who says the second line?', S('“Are you hurt?” asked the ranger.<br>“No, just wet,” said Tzvi Hirsch.'), ['Tzvi Hirsch', 'the ranger', 'Avrumi'], 0, 'A new line, a new speaker: <b>Tzvi Hirsch</b>.'),
    P(SETOUT, S('Yehuda said, “I am cold.” Binyamin said, “Take my coat.”'), ['before Binyamin', 'before cold', 'before Take'], 0, 'Two speakers: two lines.'),
    B('The ranger asked if they were hurt.', NOQ, 'Not his exact words: no marks.', [], { show: S('“Are you hurt?” asked the ranger.') }),
    P(RIGHTW, '', ['“Is it far?” asked Dovid.', '“Is it far,” asked Dovid.', '“Is it far”? asked Dovid.'], 0, 'A question keeps its ? inside.'),
    P(PM, S('“Are you hurt___” asked the ranger.'), [',', '?', '.'], 1, 'He asks: the <b>?</b> goes inside the marks.', { hint: 'Is he telling or asking?' }),
    P(PM, S('Tzvi Hirsch said___ “I can walk.”'), [':', '.', ','], 2, 'A comma after said: <b>Tzvi Hirsch said, “I can walk.”</b>', { hint: 'What comes right after said?' })
  ],
  big: { label: 'Set out the campfire talk', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire while the ranger holds up the red cap',
    lines: ['<b>Tzvi Hirsch\'s campfire talk for the newsletter, first try:</b>', 'The ranger said we found you Avrumi said thank you Tzvi Hirsch asked can I have my cap'],
    steps: [
      P(IN, '', ['We found you.', 'The ranger said', 'said we found'], 0, 'His exact words: <b>We found you.</b>', { from: 'The ranger said we found you', to: 'The ranger said, “We found you.”', pay: 'In the talk!' }),
      P(RIGHTW, '', ['Avrumi said, “Thank you.”', 'Avrumi said, “thank you.”', 'Avrumi said “Thank you”.'], 0, 'A comma, a capital, the period inside.', { from: 'Avrumi said thank you', to: 'Avrumi said, “Thank you.”' }),
      P(RIGHTW, '', ['Tzvi Hirsch asked, “Can I have my cap?”', 'Tzvi Hirsch asked, “Can I have my cap”?', 'Tzvi Hirsch asked, “can I have my cap?”'], 0, 'He asks: the ? goes inside.', { from: 'Tzvi Hirsch asked can I have my cap', to: 'Tzvi Hirsch asked, “Can I have my cap?”' }),
      P('How do you set out three speakers?', '', ['three lines, one for each', 'one long line', 'two lines'], 0, 'A new line for each speaker.', { from: 'Three speakers on one line', to: 'A new line for each speaker' }),
      W('Who is right?', '<b>“Here it is,” said the ranger.</b> Is it right?', ['Avrumi', 'No.<br>Use a period after is.'], ['Tzvi Hirsch', 'Yes.<br>His words come first: a comma inside.'], 1, 'His words first: a comma inside. It is right.', { c: ['Binyamin', 'No.<br>The comma goes after the marks.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Dovid said, “We can go home”.</b>',
    opts: ['The period goes inside the marks.', 'Home needs a capital letter.', 'Nothing. It is right.'], right: 0,
    why: 'The period goes inside: <b>Dovid said, “We can go home.”</b>', pay: 'Inside!',
    fix: P('Fix it. Which one is written right?', '', ['Dovid said, “We can go home.”', 'Dovid said, “We can go home”.', 'Dovid said “We can go home.”'], 0, 'A comma before the marks, the period inside: <b>Dovid said, “We can go home.”</b>') },
  mixed: [
    P('Which word fits?', S('The ranger thanked Dovid and ___.'), ['me', 'I', 'myself'], 0, 'Take Dovid out: thanked <b>me</b>.'),
    P('Which plural is spelled right?', S('We saw three ___ in the woods.'), ['foxes', 'foxs', 'foxies'], 0, 'Fox ends in x: <b>foxes</b>.'),
    P('What is it?', S('<b>The fog lifted we saw the trail.</b>'), ['a run-on', 'a fragment', 'a whole sentence'], 0, 'Two whole sentences, no stop: a <b>run-on</b>.'),
    P(RIGHTW, '', ['We hiked Ridge Trail in July.', 'We hiked Ridge Trail in july.', 'We hiked ridge Trail in July.'], 0, 'A trail\'s name and a month get capitals.')
  ],
  check: [
    P(IN, S('Yehuda said, The fog is lifting.'), ['The fog is lifting.', 'Yehuda said,', 'said, The fog'], 0, 'His exact words: <b>“The fog is lifting.”</b>'),
    P(RIGHTW, '', ['Binyamin said, “I hear a dog.”', 'Binyamin said, “I hear a dog”.', 'Binyamin said “I hear a dog.”'], 0, 'A comma after said, the period inside.'),
    P(RIGHTW, '', ['“We made an arrow,” said Dovid.', '“We made an arrow.” said Dovid.', '“We made an arrow”, said Dovid.'], 0, 'His words first: a comma inside.'),
    P(RIGHTW, '', ['Avrumi asked, “Is the trail near?”', 'Avrumi asked, “Is the trail near”?', 'Avrumi asked, “is the trail near?”'], 0, 'He asks: the ? goes inside.'),
    T('The ranger said, Follow the dog.', ['Follow', 'the', 'dog'], 'Tap the words the ranger said.', 'His exact words: <b>“Follow the dog.”</b>'),
    P(SETOUT, S('Binyamin asked, “Can you walk?” Tzvi Hirsch said, “I think so.”'), ['before Tzvi Hirsch', 'before walk', 'before I'], 0, 'A new speaker: a new line.'),
    W('Who is right?', '<b>Dovid said, “come with me.”</b> What is wrong?', ['Tzvi Hirsch', 'The period goes outside.'], ['Avrumi', 'Come needs a capital: it starts his words.'], 1, 'His first word gets a capital: <b>Dovid said, “Come with me.”</b>', { c: ['Binyamin', 'The comma goes after the marks.'] }),
    B('Avrumi said that he was cold.', NOQ, 'Not his exact words: no marks.', [], { show: S('Avrumi said, “I am cold.”') }),
    P(WRONG, '', ['“Hurry up” said Yehuda.', '“Hurry up,” said Yehuda.', 'Yehuda said, “Hurry up.”'], 0, 'His words first: a comma inside.'),
    P('What is missing?', S('The ranger said “Stay close.”'), ['a comma after said', 'a period after said', 'a capital on close'], 0, 'A comma after said: <b>The ranger said, “Stay close.”</b>'),
    P(PM, S('“My feet are wet___” said Yehuda.'), ['.', ',', '?'], 1, 'His words first, then said: a comma inside the marks.'),
    T('Dovid said, We found the cap.', ['We', 'found', 'the', 'cap'], 'Tap the words Dovid said.', 'His exact words: <b>“We found the cap.”</b>', { mark: 'find' })
  ],
  done: { say: 'I can write talk with quotation marks!', pic: '/pics/core-c45-b2-ch5.webp', alt: 'Night under the ledge: the Big Dipper and a far light',
    made: 'The campfire talk', home: 'Write two lines a friend and you said today.' }
});
