/* v2/app/grammar/g5-7.js: Grammar Level 5, Lesson 7: Run-on sentences (GRAM.L05.06). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 8. Our own sentences (her rule).
   One step past Lesson 6 (joining two sentences the right way): here he finds two sentences joined the WRONG way
   and fixes them, two ways.
   The rules taught (each checked against sentences that could break them):
   - A run-on is two whole sentences run together with nothing between them, or with only a comma (her book counts
     the comma-only kind as a run-on too).
   - Fix 1: a period after the first sentence and a capital to start the next.
   - Fix 2: keep the comma and add a joining word (and, but, or).
   - A compound sentence joined with a comma and a joining word is ONE whole sentence, not a run-on; one subject with
     two verbs is one whole sentence too.
   Break cases kept out: two parts joined by and with no comma (some books call it a run-on, some do not: never asked);
   a semicolon; "so", "then", "because" as joins; very short pairs (Zeidy laughed, we laughed: never in a pick).
   Two-right test: every "Which one fixes it?" has exactly one right fix (the others keep the run-on or break the
   sentence); every build names its fix ("Fix it with a period." / "with a comma and and"), so the other fix is ruled
   out; no build has two "The" tiles (one would show small and one big, and a boy could place them either way);
   pronouns never start a part whose noun comes later.
   Who's right?: Binyamin right in Together (after g5-6 Yehuda), Tzvi Hirsch in the check.
   Builds on: Level 5, Lesson 6: compound sentences. Engine: gr-unit.js.
   Story: Book B4, The Map in Zeidy's Attic (the library machine and the 1904 newspaper on film, the archive). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var NS = 'Tap where sentences 2 and 3 start.';
var FW = 'Put in the right fix.';
var RO = 'What is it?', ROO = ['a run-on', 'one whole sentence', 'a fragment'];
var FX = 'Which one fixes it?', WHY = 'What is wrong with it?', WO = ['It has two sentences and only a comma.', 'It has two sentences and no stop.', 'It has no subject.'];
var JW = 'Which joining word fits the meaning?', JWO = ['and', 'but', 'or'];
var sp = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  alt: { 'The archive was closed, but the guard let us in.': ['The guard let us in, but the archive was closed.'],
    'The date was right, and we cheered.': ['We cheered, and the date was right.'],
    'Zeidy waited, but the bus never came.': ['The bus never came, but Zeidy waited.'] },
  id: 'gr-g5-7', code: 'GRAM.L05.06', shufPicks: true,
  skill: 'I can find and fix a run-on.',
  builds: 'Level 5, Lesson 6: compound sentences',
  game: { game: 'switch-yard', skill: 'GRAM.L05.06' },
  photos: [['/pics/core-c45-b4-ch3-microfilm.webp', 'Reading a 1904 newspaper on microfilm'], ['/pics/core-c45-b4-ch4-archive.webp', 'The archivist opens a water-stained minute book'], ['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map']],
  hook: { label: 'Too much at once', title: 'Where does it stop?',
    pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'Reading a 1904 newspaper on microfilm',
    pair: [{ text: 'The film was dark we could not read it.' }, { text: 'The film was dark<b>.</b> <b>W</b>e could not read it.' }], point: 'Two sentences need a stop between them.',
    lines: ['The film was dark we could not read it.', 'The film was dark<b>.</b> <b>W</b>e could not read it.'] },
  hookb: P('Which one is written right?', '', ['The film was dark we could not read it.', 'The film was dark. We could not read it.', 'The film was dark, we could not read it.'], 1, 'A period ends the first sentence, and a capital starts the next: <b>dark. We</b>.', { pay: 'Stopped right!' }),
  warm: [
    P(JW, '<b>The film was dark, ___ the letters were clear.</b> (the other way)', JWO, 1, 'Dark, and still clear: <b>but</b>.'),
    P('Is it a compound sentence?', '<b>Nosson turned the knob and leaned in.</b>', ['Yes: two whole sentences.', 'No: one subject, two verbs.', 'No: it is a fragment.'], 1, 'Only Nosson does both: one subject, two verbs.')
  ],
  teach: [
    { label: 'run together', title: 'Two sentences, no stop', text: 'The film was dark we could not read it.',
      steps: [['<b>The film was dark</b> is a whole sentence.', [0, 1, 2, 3], 'hA'],
        ['The part <b>we could not read it</b> is whole too.', [4, 5, 6, 7, 8], 'hB'],
        ['Nothing stops the first one. They run together.', [3, 4], 'hD']],
      end: 'Two sentences run together make a run-on.' },
    { label: 'a comma alone', title: 'A comma alone is not enough.', text: 'The archive opened at ten, we got there early.',
      steps: [['<b>The archive opened at ten</b> is a whole sentence.', [0, 1, 2, 3, 4], 'hA'],
        ['The part <b>we got there early</b> is whole too.', [6, 7, 8, 9], 'hB'],
        ['Only a comma is between them.', [5], 'hD']],
      end: 'A comma alone cannot join two sentences. It is a run-on too.' },
    { label: 'fix 1: a period', title: 'Fix it with a period.', text: 'The film was dark. We could not read it.',
      steps: [['Put a period after <b>dark</b>.', [3, 4], 'hD'],
        ['Start the next sentence with a capital: <b>We</b>.', [5], 'hA'],
        ['Now each sentence stands by itself.', [5, 6, 7, 8, 9], 'hB']],
      end: 'Fix a run-on with a period and a capital.' },
    { label: 'fix 2: a joining word', title: 'Or add a joining word.', text: 'The archive opened at ten, and we got there early.',
      steps: [['Keep the comma.', [5], 'hA'],
        ['Add a joining word after it: <b>and</b>.', [6], 'hD'],
        ['Now it is one compound sentence, joined right.', [7, 8, 9, 10], 'hB']],
      end: 'Or fix it with a comma and and, but or or.' }
  ],
  we: [
    W('Who is right?', '<b>Zeidy found the box he gave it to Nosson.</b> What is it?', ['Avrumi', 'One sentence<br>It ends with a period.'], ['Binyamin', 'A run-on<br>Two sentences with no stop.'], 1, '<b>Zeidy found the box</b> and <b>he gave it to Nosson</b>: two whole sentences with nothing between. A <b>run-on</b>.', { c: ['Tzvi Hirsch', 'A fragment<br>It is missing a part.'], hint: 'How many whole sentences are in it?', pay: 'Binyamin got it!' }),
    P(RO, '<b>The archivist smiled, he opened the book.</b>', ROO, 0, 'Two whole sentences with only a comma: a <b>run-on</b>.', { hint: 'Is a comma enough to join two sentences?' }),
    P(FX, '<b>The minute book was wet the pages stuck.</b>', ['The minute book was wet, the pages stuck.', 'The minute book was wet. The pages stuck.', 'The minute book was wet the pages, stuck.'], 1, 'A period and a capital: <b>wet. The pages stuck.</b>', { hint: 'A comma alone is not enough.' }),
    B('The map was torn. We taped it.', 'Fix it with a period.', 'End the first sentence: <b>torn.</b> Then <b>We</b>.', ['and'], { show: sp('The map was torn we taped it.'), hint: 'Where does the first sentence end?' })
  ],
  levels: ['Level 1: find the run-on', 'Level 2: pick the fix', 'Level 3: fix it yourself'],
  L1: [
    P(RO, '<b>The newspaper was from 1904 the print was tiny.</b>', ROO, 0, 'Two whole sentences with no stop: a <b>run-on</b>.'),
    P(RO, '<b>Nosson read the newspaper, and Avrumi took notes.</b>', ROO, 1, 'A comma and <b>and</b> join them right: <b>one whole sentence</b>.'),
    P(RO, '<b>Because the film was dark.</b>', ROO, 2, 'It has a subject and a verb, but it is not whole: a <b>fragment</b>.'),
    P(RO, '<b>The light was bright, we shaded our eyes.</b>', ROO, 0, 'Two whole sentences with only a comma: a <b>run-on</b>.'),
    F('Tap every run-on.', ['The bus was late we waited', 'The bus was late. We waited', 'It rained, we stayed inside', 'It rained, and we stayed inside', 'Zeidy laughed we laughed too'], ['The bus was late we waited', 'It rained, we stayed inside', 'Zeidy laughed we laughed too'], 'Run-ons: <b>late we</b> (no stop), <b>rained, we</b> (only a comma), <b>laughed we</b> (no stop).'),
    P(RO, '<b>Yehuda wound the film and found the page.</b>', ROO, 1, 'One subject, two verbs: <b>one whole sentence</b>.'),
    So('Sort: what is it?', ROO, [['The lamp was dim we read slowly.', 0], ['The lamp was dim, but we read on.', 1], ['After the lamp went dim.', 2]], 'Run-on: <b>The lamp was dim we read slowly</b> (no stop). Whole: joined with a comma and <b>but</b>. Fragment: <b>After the lamp went dim</b> (then what?).', { hint: 'Two sentences with no right stop? A piece? Or one whole?' }),
    So('Sort: what is it?', ROO, [['Avrumi read the page and smiled.', 1], ['The ink was faded, we could not read it.', 0], ['Because the page was torn.', 2]], 'Whole: <b>Avrumi read the page and smiled</b> (one subject, two verbs). Run-on: only a comma between two sentences. Fragment: <b>Because the page was torn</b>.', { hint: 'Two sentences with no right stop? A piece? Or one whole?' })
  ],
  L2: [
    P(FX, '<b>The archive was quiet we whispered.</b>', ['The archive was quiet, we whispered.', 'The archive was quiet. We whispered.', 'The archive was quiet we, whispered.'], 1, 'A period and a capital: <b>quiet. We whispered.</b>'),
    P(FX, '<b>The page was torn, Zeidy fixed it.</b>', ['The page was torn, but Zeidy fixed it.', 'The page was torn, Zeidy, fixed it.', 'The page was torn Zeidy fixed it.'], 0, 'Keep the comma and add a joining word: <b>, but</b>.'),
    P(FX, '<b>We found the date it was May 3.</b>', ['We found the date. It was May 3.', 'We found the date, it was May 3.', 'We found, the date it was May 3.'], 0, 'A period and a capital: <b>date. It was May 3.</b>'),
    P(WHY, '<b>The trunk was heavy, we pushed it.</b>', WO, 0, '<b>The trunk was heavy</b> and <b>we pushed it</b> are whole. A comma alone cannot join them.'),
    P(WHY, '<b>Climbed up to the attic.</b>', WO, 2, 'Who climbed? It has no subject, so it is a fragment.'),
    P(WHY, '<b>Zeidy opened the lid the hinges creaked.</b>', WO, 1, '<b>Zeidy opened the lid</b> and <b>the hinges creaked</b> run together with no stop.'),
    P(FX, '<b>The key was gold it was tiny.</b>', ['The key was gold, and it was tiny.', 'The key was gold, it was tiny.', 'The key was gold and, it was tiny.'], 0, 'A comma, then a joining word: <b>gold, and it was tiny.</b>'),
    T('The trunk was heavy we pushed it a hinge creaked.', ['we', 'a'], NS, 'The trunk was heavy. <b>We</b> pushed it. <b>A</b> hinge creaked. Each new sentence needs a period before it and a capital.', { mark: 'find', hint: 'Find each new subject: who or what did something?' }),
    P(FW, '<b>The page was torn ___ Zeidy fixed it.</b>', [', but', ',', 'but,'], 0, 'Torn, yet fixed: a comma, then <b>but</b>. A comma alone is a run-on.', { hint: 'A comma alone cannot join two sentences.' }),
    P(FW, '<b>The film was dark ___ we could still read it.</b>', ['but,', ', but', 'but'], 1, 'Dark, yet we could read it: a comma, then <b>but</b>. <b>The film was dark, but we could still read it.</b>', { hint: 'Where does the comma go: before or after the joining word?' })
  ],
  L3: [
    B('The film was old. Its words were faint.', 'Fix it with a period.', 'End the first sentence: <b>old.</b> Then <b>Its</b>.', ['and'], { show: sp('The film was old its words were faint.') }),
    B('The archive was closed, but the guard let us in.', 'Fix it with a comma and but.', 'Keep the comma and add <b>but</b>.', ['and'], { show: sp('The archive was closed, the guard let us in.') }),
    B('Yehuda knocked. Nobody came.', 'Fix it with a period.', 'End the first sentence: <b>knocked.</b> Then <b>Nobody</b>.', [','], { show: sp('Yehuda knocked, nobody came.') }),
    P('Which one is written right?', '', ['Nosson found the key, he smiled.', 'Nosson found the key and smiled.', 'Nosson found the key he smiled.'], 1, 'One subject, two verbs, joined by and: <b>found the key and smiled</b>.'),
    B('The box was small, but it held a big secret.', 'Fix it. Pick the word that fits.', 'Small, and still a big secret: <b>, but</b>.', ['and', 'or'], { show: sp('The box was small, it held a big secret. (the other way)') })
  ],
  big: { label: 'Fix Yehuda\'s diary', pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'Reading a 1904 newspaper on microfilm',
    lines: ['<b>Yehuda\'s diary, Sunday:</b>', 'We went to the library the machine was old. Nosson turned the knob, the pages flew by. We found the newspaper. The page was torn Zeidy taped it. The date was right we cheered. Zeidy smiled at us.'],
    steps: [
      F('Tap the 4 run-ons.', ['We went to the library the machine was old.', 'Nosson turned the knob, the pages flew by.', 'We found the newspaper.', 'The page was torn Zeidy taped it.', 'The date was right we cheered.', 'Zeidy smiled at us.'], ['We went to the library the machine was old.', 'Nosson turned the knob, the pages flew by.', 'The page was torn Zeidy taped it.', 'The date was right we cheered.'], '<b>We found the newspaper.</b> and <b>Zeidy smiled at us.</b> are whole sentences.', { pay: 'Found them!' }),
      B('We went to the library. The machine was old.', 'Fix it with a period.', 'End the first sentence: <b>library.</b> Then <b>The</b>.', ['and'], { from: 'We went to the library the machine was old.', to: 'We went to the library. The machine was old.' }),
      B('Nosson turned the knob, and the pages flew by.', 'Fix it with a comma and and.', 'Keep the comma and add <b>and</b>.', ['but'], { from: 'Nosson turned the knob, the pages flew by.', to: 'Nosson turned the knob, and the pages flew by.' }),
      B('The page was torn, but Zeidy taped it.', 'Fix it with a comma and but.', 'Add a comma and <b>but</b>.', ['or'], { from: 'The page was torn Zeidy taped it.', to: 'The page was torn, but Zeidy taped it.' }),
      B('The date was right, and we cheered.', 'Fix it with a comma and and.', 'Add a comma and <b>and</b>.', ['but'], { from: 'The date was right we cheered.', to: 'The date was right, and we cheered.' })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>The guard opened the door, we walked in.</b>',
    opts: ['It is a run-on. A comma alone cannot join them.', 'It needs a question mark.', 'Nothing. It is right.'], right: 0,
    why: '<b>The guard opened the door</b> and <b>we walked in</b> are whole sentences. A comma alone cannot join them.', pay: 'Fixed!',
    fix: B('The guard opened the door, and we walked in.', 'Fix it with a comma and and.', 'Keep the comma and add <b>and</b>.', ['but']) },
  mixed: [
    P(JW, '<b>Zeidy can drive us, ___ we can take the train.</b> (a choice)', JWO, 2, 'One or the other: <b>or</b>.'),
    P(JW, '<b>The film was old, ___ it was very long.</b> (one more thing)', JWO, 0, 'One more thing: <b>and</b>.'),
    P('What is compound here?', '<b>Avrumi and Tzvi Hirsch wound the film.</b>', ['the subject', 'the predicate', 'nothing'], 0, 'Two subjects, one verb: a compound <b>subject</b>.'),
    P(RO, '<b>The screen was dim we leaned closer.</b>', ROO, 0, 'Two whole sentences with no stop: a <b>run-on</b>.'),
    P('Which one is a command?', '', ['You will turn the knob.', 'Turn the knob slowly.', 'Who turned the knob?'], 1, '<b>Turn the knob slowly.</b> It tells you what to do.')
  ],
  check: [
    P(RO, '<b>The pages were yellow the ink was brown.</b>', ROO, 0, 'Two whole sentences with no stop: a <b>run-on</b>.'),
    P(RO, '<b>The pages were yellow, but the ink was dark.</b>', ROO, 1, 'Joined right with a comma and <b>but</b>: one whole sentence.'),
    P(RO, '<b>When the lights went out.</b>', ROO, 2, 'It is not whole: a <b>fragment</b>.'),
    P(RO, '<b>Avrumi found the name, he called Zeidy.</b>', ROO, 0, 'Two whole sentences with only a comma: a <b>run-on</b>.'),
    P(FX, '<b>The room was cold we wore our coats.</b>', ['The room was cold. We wore our coats.', 'The room was cold, we wore our coats.', 'The room, was cold we wore our coats.'], 0, 'A period and a capital: <b>cold. We</b>.'),
    P(FX, '<b>Nosson was tired, he kept reading.</b>', ['Nosson was tired, he, kept reading.', 'Nosson was tired, but he kept reading.', 'Nosson was tired he kept reading.'], 1, 'Keep the comma and add <b>but</b>.'),
    P(WHY, '<b>The film ended, we went home.</b>', WO, 0, 'Two whole sentences with only a comma between them.'),
    F('Tap every run-on.', ['The van came we got in', 'The van came, and we got in', 'The van was full, we squeezed in', 'We got in the van'], ['The van came we got in', 'The van was full, we squeezed in'], 'Run-ons: <b>came we</b> (no stop) and <b>full, we</b> (only a comma).'),
    B('It was late. The street was dark.', 'Fix it with a period.', 'End the first sentence: <b>late.</b> Then <b>The</b>.', [','], { show: sp('It was late the street was dark.') }),
    B('Zeidy waited, but the bus never came.', 'Fix it with a comma and but.', 'Keep the comma and add <b>but</b>.', ['and'], { show: sp('Zeidy waited, the bus never came.') }),
    W('Who is right?', '<b>The archive was big, the room was quiet.</b> How do you fix it?', ['Avrumi', 'Take out the comma.<br>Then it is one sentence.'], ['Tzvi Hirsch', 'Add and after the comma.<br>A comma alone cannot join them.'], 1, 'Keep the comma and add a joining word: <b>big, and the room was quiet</b>.', { c: ['Yehuda', 'Add another comma.<br>More commas make it clear.'] }),
    So('Sort: what is it?', ROO, [['The bell rang we ran outside.', 0], ['The bell rang, and we ran outside.', 1], ['When the bell rang.', 2]], 'Run-on: <b>The bell rang we ran outside</b>. Whole: <b>The bell rang, and we ran outside</b>. Fragment: <b>When the bell rang</b>.')
  ],
  done: { say: 'I can find and fix a run-on!', pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The archivist opens a water-stained minute book',
    made: 'Yehuda\'s diary, fixed', home: 'Say two sentences about your day. Stop between them.' }
});
