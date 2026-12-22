/* v2/app/grammar/g3-31.js: Grammar Level 3, Lesson 31: Quotation marks, and colons in time (MECH.L03.08).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 37). Our own sentences.
   The rules taught (one point a screen): (1) marks go around the exact words someone says, and his end mark goes inside them
   (review of Level 2, Lesson 32); (2) a comma comes after said or asked, before his words; (3) a time is written with the hour, a colon,
   then the minutes: 5:30.
   Break-tested: "Eli said that the bell was loud" (not his exact words: no marks) is a decoy only; said-after quotes ("We won!" said Eli)
   are right English but wait for Lesson 45, so no choice ever puts said after his words; single marks ('...') and British times (5.30) are
   never offered; times are always hour and minutes (never "at 5", never 24-hour, never 05:30); minutes under ten (5:05) are left out.
   MISTAKES 74: no quote marks or colons in a teach `text` (the stage drops them): those go in `vs` and in `end`; tap lines show no marks.
   Two-right test: in "which words go inside the marks" all three choices end with the same mark (the whole line, his words, part of them: MISTAKES 32); every "written right" pick keeps one end mark in all three choices (MISTAKES 78), so only the comma, the capital, the
   place of the mark or the colon decides; every time pick names the time in words in the ask or the line; the sort shows every card
   with no marks, and each card needs exactly one thing (marks, a colon, or nothing).
   Builds on: Level 2, Lesson 32 (marks around his own words). Engine: gr-unit.js. Story: The Bell (g1-ding pages). Seat 3L2. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var IN = 'Which words go inside the marks?', WR = 'Which one is written right?', TM = 'Which time is written right?';
var BINS = ['Needs quotation marks', 'Needs a colon', 'Needs nothing'];
GRU({
  id: 'gr-g3-31', shufPicks: true, code: 'MECH.L03.08', game: { game: 'case', skill: 'MECH.L03.08' },
  alt: {},
  skill: 'I can use quotation marks and colons.',
  builds: 'Level 2, Lesson 32: marks around his words',
  photos: [['/pics/g1-ding-p1.webp', 'Zeidy smiles as he hangs a big brass bell on a wooden frame while Shmuli and Eli clap their hands'], ['/pics/g1-ding-p4.webp', 'Eli asks Zeidy a question in the garden while Zeidy waters the vegetables'], ['/pics/g1-ding-p7.webp', 'Eli points and laughs as Pita pulls the bell rope with his teeth, making the bell ring']],
  hook: { label: 'The bell', title: 'Who talks? What time?',
    pic: '/pics/g1-ding-cover.webp', alt: 'Shmuli and Eli run across a green meadow toward a big brass bell on a wooden post, with Zeidy at the fence',
    pair: [{ text: 'Zeidy said<b>,</b> “Come at 5<b>:</b>30.”' }, { text: 'Zeidy said Come at 530.' }], point: 'Quotation marks show his words. A comma and a colon help you read them.',
    lines: ['<b>Zeidy said, “Come at 5:30.”</b>', 'Which one is easy to read?', 'Today: quotation marks for talking, and a colon for time.'] },
  hookb: P(IN, sh('Zeidy said, Come at 5:30.'), ['Zeidy said, Come at 5:30.', 'Come at 5:30.', 'at 5:30.'], 1, 'His own words: <b>Zeidy said, “Come at 5:30.”</b>', { pay: 'His words!' }),
  warm: [
    T('Eli said, The bell is big.', ['The', 'bell', 'is', 'big'], 'Tap the words Eli said.', 'His words: <b>Eli said, “The bell is big.”</b>'),
    P(WR, '', ['Abba said, “we can ring it.”', 'Abba said, “We can ring it.”', 'Abba said, We can “ring it.”'], 1, 'A capital first, and quotation marks around all his words: <b>Abba said, “We can ring it.”</b>')
  ],
  teach: [
    { label: 'his words', title: 'Quotation marks go around <em>his words</em>.', vs: 'Zeidy said, <b>“</b>Ring the bell!<b>”</b>', text: 'Ring the bell!',
      steps: [['Zeidy said these words.', [0, 1, 2], 'hA'], ['His ! goes inside the quotation marks.', [3], 'hB']],
      end: 'Quotation marks go around his exact words. His end mark goes inside.' },
    { label: 'a comma', title: 'A <em>comma</em> after said.', vs: 'Eli asked<b>,</b> “Who rang it?”', text: 'Eli asked,',
      steps: [['Eli asked tells who is talking.', [0, 1], 'hA'], ['Then a comma. Then his words.', [2], 'hB']],
      end: 'Put a comma after said or asked. Then come his words.' },
    { label: 'the time', title: 'A <em>colon</em> in the time.', vs: 'We eat at <b>5:30</b>.', text: 'We eat at five thirty.',
      steps: [['Five is the hour.', [3], 'hA'], ['Thirty is the minutes.', [4], 'hB']],
      end: 'Write the hour, then a colon, then the minutes: 5:30.' }
  ],
  we: [
    P(IN, sh('Eli asked, Who rang the bell?'), ['Eli asked, Who rang the bell?', 'the bell?', 'Who rang the bell?'], 2, 'His words, with his ?: <b>Eli asked, “Who rang the bell?”</b>', { hint: 'What did Eli ask?' }),
    W('How should Eli write it? Who\'s right?', sh('Eli asked, Who rang it?'), ['Avi', 'Eli asked “Who rang it?” No comma is needed.'], ['Naftali', 'Eli asked, “Who rang it?” A comma comes after asked.'], 1, 'A comma after asked, then his words in quotation marks: <b>Eli asked, “Who rang it?”</b>', { c: ['Dovid', 'Eli asked, “Who rang it”? The ? goes last.'], hint: 'What comes right after asked?', pay: 'Naftali is right!' }),
    P(TM, '<p class="spsent">It is <b>six thirty</b>.</p>', ['6:30', '630', '6;30'], 0, 'The hour, a colon, the minutes: <b>6:30</b>.', { hint: 'Find the two dots.' }),
    So('What does it need?', BINS, [['Shmuli said, The bell is loud.', 0], ['We eat at 5 30.', 1], ['The bell is loud.', 2], ['Eli said that it was loud.', 2]], 'Marks: his own words. A colon: the time 5:30. Nothing: no one talks, or not his own words.', { hint: 'Does someone talk? Is there a time?' })
  ],
  levels: ['Level 1: his words and the time', 'Level 2: the comma and the quotation marks', 'Level 3: fix the lines'],
  L1: [
    T('Shmuli said, Look at the bell.', ['Look', 'at', 'the', 'bell'], 'Tap the words Shmuli said.', 'His words: <b>Shmuli said, “Look at the bell.”</b>'),
    P(TM, '<p class="spsent">It is <b>four fifteen</b>.</p>', ['415', '4:15', '41:5'], 1, 'The hour, a colon, the minutes: <b>4:15</b>.'),
    P(IN, sh('Zeidy asked, Who is hungry?'), ['is hungry?', 'Who is hungry?', 'Zeidy asked, Who is hungry?'], 1, 'His words: <b>Zeidy asked, “Who is hungry?”</b>'),
    P('Which one says seven thirty?', '', ['3:70', '7:13', '7:30'], 2, 'Seven is the hour. Thirty is the minutes: <b>7:30</b>.'),
    T('Eli asked, Can I ring it?', ['Can', 'I', 'ring', 'it'], 'Tap the words Eli asked.', 'His words: <b>Eli asked, “Can I ring it?”</b>'),
    P('Where does the colon go?', '<p class="spsent">It is <b>twelve forty-five</b>.</p>', ['1:245', '12:45', '124:5'], 1, 'Twelve is the hour, then the colon: <b>12:45</b>.'),
    T('Zeidy said, The donkey is hungry.', ['The', 'donkey', 'is', 'hungry'], 'Tap the words Zeidy said.', 'His words: <b>Zeidy said, “The donkey is hungry.”</b>', { hint: 'Start after said. Tap every word he says.' })
  ],
  L2: [
    P(WR, '', ['Abba said “It is time to eat.”', 'Abba said, “It is time to eat.”', 'Abba said, “It is time to eat”.'], 1, 'A comma after said, and the period inside: <b>Abba said, “It is time to eat.”</b>'),
    P(WR, '', ['Eli asked, “Where is Pita?”', 'Eli asked, “where is Pita?”', 'Eli asked, “Where is Pita”?'], 0, 'A capital first, and the ? inside: <b>Eli asked, “Where is Pita?”</b>'),
    W('Is it written right? Who\'s right?', sh('The bell rings at 5:15.'), ['Chaim', 'Right. The hour, a colon, the minutes.'], ['Avi', 'Wrong. It should say 15:5.'], 0, 'The hour comes first: <b>5:15</b>.', { c: ['Naftali', 'Wrong. A time needs a comma: 5,15.'] }),
    P(WR, '', ['Shmuli said, “I hear it!”', 'Shmuli said, “I hear it”!', 'Shmuli said “I hear it!”'], 0, 'A comma, and the ! inside: <b>Shmuli said, “I hear it!”</b>'),
    So('What does it need?', BINS, [['Pita came at 6 15.', 1], ['Zeidy said, Pita rang it.', 0], ['Pita is a donkey.', 2], ['Zeidy said that Pita rang it.', 2]], 'Marks: his own words. A colon: the time 6:15. Nothing: not his own words, or no one talks.'),
    P(WR, '', ['We eat at 7;15.', 'We eat at 715.', 'We eat at 7:15.'], 2, 'The hour, a colon, the minutes: <b>7:15</b>.'),
    P('Put in the right mark.', 'Abba <span style="white-space:nowrap">said___ “It</span> is time to eat.”', [',', '.', '?'], 0, 'A comma comes after said, before his words: <b>Abba said, “It is time to eat.”</b>', { hint: 'What comes after said, before his words?' }),
    P('Put in the right mark.', 'Seven fifteen is written <span style="white-space:nowrap">7___15</span>', [':', ';', ','], 0, 'The hour, a colon, the minutes: <b>7:15</b>.', { hint: 'Which mark goes between the hour and the minutes?' }),
    So('What does it need?', BINS, [['Eli said, The bell is loud.', 0], ['We left at 3 45.', 1], ['Eli said that the bell was loud.', 2]], 'Marks: his own words. A colon: the time 3:45. Nothing: not his own words.', { hint: 'Are they his own words? Is there a time?' })
  ],
  L3: [
    P('Fix it. Which one is right?', fixit('Zeidy said “Supper is at 6:00.”'), ['Zeidy said, “Supper is at 6:00.”', 'Zeidy said, “Supper is at 600.”', 'Zeidy said, Supper is at “6:00.”'], 0, 'Add the comma after said: <b>Zeidy said, “Supper is at 6:00.”</b>'),
    P('Fix it. Which one is right?', fixit('Eli asked, “is it 5:30?”'), ['Eli asked, “Is it 5;30?”', 'Eli asked, “Is it 5:30?”', 'Eli asked “Is it 5:30?”'], 1, 'His first word gets a capital: <b>Eli asked, “Is it 5:30?”</b>'),
    T('Abba said, The bell rang at noon.', ['The', 'bell', 'rang', 'at', 'noon'], 'Tap the words Abba said.', 'His words: <b>Abba said, “The bell rang at noon.”</b>'),
    P('Fix it. Which one is right?', fixit('Shmuli said, “We came at 430.”'), ['Shmuli said, “We came at 43:0.”', 'Shmuli said “We came at 4:30.”', 'Shmuli said, “We came at 4:30.”'], 2, 'The colon goes after the hour: <b>4:30</b>.'),
    W('Which one is right? Who\'s right?', '', ['Dovid', 'Zeidy said, “Pita is smart!” Comma, capital, ! inside.'], ['Naftali', 'Zeidy said, “pita is smart!” His words start small.'], 0, 'A comma after said, a capital, and the ! inside: <b>Zeidy said, “Pita is smart!”</b>', { c: ['Chaim', 'Zeidy said, Pita is “smart!” Marks go on the last word.'] }),
    P('Fix it. Which one is right?', fixit('Abba asked, “Who rang the bell”?'), ['Abba asked, “who rang the bell?”', 'Abba asked, “Who rang the bell?”', 'Abba asked “Who rang the bell?”'], 1, 'The ? goes inside the quotation marks: <b>Abba asked, “Who rang the bell?”</b>'),
    P('Put in the right mark.', 'Eli asked, “Is it time for <span style="white-space:nowrap">supper___”</span>', ['?', '.', ','], 0, 'He asks, so a ? goes inside the quotation marks: <b>Eli asked, “Is it time for supper?”</b>', { hint: 'Does he tell or ask? The mark goes inside.' }),
    T('Shmuli asked, Can Pita come in?', ['Can', 'Pita', 'come', 'in'], 'Tap the words Shmuli asked.', 'His words: <b>Shmuli asked, “Can Pita come in?”</b>', { hint: 'Start after asked. Tap every word he asks.' }),
    P('Put in the right mark.', 'Zeidy said, “The bell rings at <span style="white-space:nowrap">4___30.”</span>', [':', ';', ','], 0, 'The hour, a colon, the minutes: <b>4:30</b>.', { hint: 'Which mark goes between the hour and the minutes?' })
  ],
  big: { label: 'Fix Eli\'s bell story', pic: '/pics/g1-ding-p7.webp', alt: 'Eli points and laughs as Pita pulls the bell rope with his teeth, making the bell ring',
    lines: ['<b>Eli wrote the bell story.</b>', 'He left out quotation marks. Fix each line.'],
    steps: [
      T('Shmuli asked, Who rang the bell?', ['Who', 'rang', 'the', 'bell'], 'Tap the words Shmuli asked.', 'His words: <b>Who rang the bell?</b>', { pay: 'His words!' }),
      P(WR, sh('Shmuli asked Who rang the bell?'), ['Shmuli asked, “Who rang the bell?”', 'Shmuli asked, “Who rang the bell”?', 'Shmuli asked “Who rang the bell?”'], 0, '<b>Shmuli asked, “Who rang the bell?”</b>', { to: 'Shmuli asked, “Who rang the bell?”' }),
      P(WR, sh('The bell rang at 3 15.'), ['The bell rang at 31:5.', 'The bell rang at 3:15.', 'The bell rang at 3;15.'], 1, 'The hour, a colon, the minutes: <b>3:15</b>.', { to: 'The bell rang at 3:15.' }),
      P(WR, sh('Eli said look at Pita!'), ['Eli said, “look at Pita!”', 'Eli said, Look at “Pita!”', 'Eli said, “Look at Pita!”'], 2, '<b>Eli said, “Look at Pita!”</b>', { to: 'Eli said, “Look at Pita!”' }),
      P(WR, sh('Zeidy said, Pita can ring it at 5 30.'), ['Zeidy said, “Pita can ring it at 5:30.”', 'Zeidy said, “Pita can ring it at 530.”', 'Zeidy said “Pita can ring it at 5:30.”'], 0, '<b>Zeidy said, “Pita can ring it at 5:30.”</b>', { to: 'Zeidy said, “Pita can ring it at 5:30.”' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote this line. What went wrong?', wrote: 'Abba said “We eat at 6:15.”',
    opts: ['The comma after said is missing.', 'The time needs no colon.', 'The quotation marks go around Abba said.'], right: 0,
    why: 'A comma comes after said, then his words: <b>Abba said, “We eat at 6:15.”</b>', pay: 'Right!',
    fix: P('Fix it. Which one is right?', fixit('Abba said “We eat at 6:15.”'), ['Abba said, “We eat at 615.”', 'Abba said, “We eat at 6:15.”', '“Abba said, We eat at 6:15.”'], 1, 'Comma, quotation marks, colon: <b>Abba said, “We eat at 6:15.”</b>', { to: 'Abba said, “We eat at 6:15.”' }) },
  mixed: [
    P('Which word is the action verb?', sh('Pita pulled the rope.'), ['Pita', 'pulled', 'rope'], 1, '<b>Pulled</b> tells what Pita did.'),
    P('Where does the apostrophe go? (one donkey)', sh('the donkeys rope'), ['donkey\'s', 'donkeys\'', 'no apostrophe'], 0, 'One donkey: <b>donkey\'s</b>.'),
    P('Where does the comma go?', sh('Baltimore Maryland'), ['Baltimore, Maryland', 'Baltimore Mary, land', ', Baltimore Maryland'], 0, 'A comma between the city and the state: <b>Baltimore, Maryland</b>.'),
    P('Which word is the verb?', sh('The bell was loud.'), ['bell', 'loud', 'was'], 2, '<b>Was</b> tells what the bell was.')
  ],
  check: [
    P(IN, sh('Eli said, The bell is shiny.'), ['Eli said, The bell is shiny.', 'The bell is shiny.', 'is shiny.'], 1, 'His words: <b>Eli said, “The bell is shiny.”</b>'),
    P(TM, '<p class="spsent">It is <b>eight thirty</b>.</p>', ['830', '8;30', '8:30'], 2, 'The hour, a colon, the minutes: <b>8:30</b>.'),
    P(WR, '', ['Zeidy asked “Is Pita in the barn?”', 'Zeidy asked, “Is Pita in the barn?”', 'Zeidy asked, “is Pita in the barn?”'], 1, 'A comma after asked, and a capital: <b>Zeidy asked, “Is Pita in the barn?”</b>'),
    T('Abba said, Pita is a good donkey.', ['Pita', 'is', 'a', 'good', 'donkey'], 'Tap the words Abba said.', 'His words: <b>Abba said, “Pita is a good donkey.”</b>'),
    So('What does it need?', BINS, [['Eli said, I like the bell.', 0], ['Come at 2 45.', 1], ['The bell is on a post.', 2]], 'Marks: his own words. A colon: the time 2:45. Nothing: no one talks.'),
    W('Which one is right? Who\'s right?', '', ['Avi', 'Shmuli said, “I can ring it”. The period goes last.'], ['Dovid', 'Shmuli said “I can ring it.” No comma is needed.'], 2, 'A comma after said, and the period inside: <b>Shmuli said, “I can ring it.”</b>', { c: ['Chaim', 'Shmuli said, “I can ring it.” Comma, then quotation marks.'] }),
    P('Which one says ten fifteen?', '', ['10:15', '1:015', '15:10'], 0, 'Ten is the hour. Fifteen is the minutes: <b>10:15</b>.'),
    P(WR, '', ['Eli said, “Pita rang it”!', 'Eli said, “Pita rang it!”', 'Eli said, “pita rang it!”'], 1, 'The ! goes inside the quotation marks: <b>Eli said, “Pita rang it!”</b>'),
    P('Fix it. Which one is right?', fixit('We eat at 1230.'), ['We eat at 12:30.', 'We eat at 1:230.', 'We eat at 12;30.'], 0, 'The hour is twelve: <b>12:30</b>.'),
    P(IN, sh('Shmuli asked, Can Pita stay?'), ['Pita stay?', 'Can Pita stay?', 'Shmuli asked, Can Pita stay?'], 1, 'His words: <b>Shmuli asked, “Can Pita stay?”</b>'),
    P(WR, '', ['Abba said, “Supper is at 6:00.”', 'Abba said, “Supper is at 600.”', 'Abba said “Supper is at 6:00.”'], 0, 'Comma, quotation marks and colon: <b>Abba said, “Supper is at 6:00.”</b>'),
    P(WR, '', ['Zeidy said, “The bell is old”.', 'Zeidy said, The bell “is old.”', 'Zeidy said, “The bell is old.”'], 2, 'Marks around all his words, the period inside: <b>Zeidy said, “The bell is old.”</b>'),
    P('Put in the right mark.', 'Shmuli <span style="white-space:nowrap">asked___ “Where</span> is Pita?”', [',', '.', '?'], 0, 'A comma comes after asked, before his words: <b>Shmuli asked, “Where is Pita?”</b>', { hint: 'What comes after asked, before his words?' }),
    T('Eli said, Pita likes the bell.', ['Pita', 'likes', 'the', 'bell'], 'Tap the words Eli said.', 'His words: <b>Eli said, “Pita likes the bell.”</b>')
  ],
  done: { say: 'I can use quotation marks and colons!', pic: '/pics/g1-ding-p8.webp', alt: 'Abba, Zeidy, Shmuli and Eli laugh at the table with challah, apples and carrots while Pita tugs the bell rope',
    made: 'The bell story', home: 'Write the time your family eats supper. Use a colon.' }
});
