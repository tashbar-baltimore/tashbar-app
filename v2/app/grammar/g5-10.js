/* v2/app/grammar/g5-10.js: Grammar Level 5, Lesson 10: Complex sentences (GRAM.L05.08). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 12. Our own sentences (her rule).
   One step past Lesson 1 (a part with a subject and verb that is still not whole) and Lesson 6 (joining two whole
   sentences): here a joining word (because, when, after, before, if) makes a part that cannot stand alone, and that
   part joins a whole sentence.
   The rules taught (each checked against sentences that could break them):
   - A part that starts with because, when, after, before or if is not a sentence alone, even with a subject and a verb.
   - It must join a whole sentence.
   - When the part comes first, put a comma after it. When it comes last, no comma.
   - The word tells the meaning: because = why, when = the time, after/before = the order, if = only maybe.
   Break cases kept out: "after" and "before" as plain place/time words with no verb (after lunch: never asked as a
   part); "when" asking a question (When is it?); "since", "while", "until" (not taught); a part in the middle.
   Two-right test: every "Which word fits?" has a cue in brackets that pins one meaning, and the two other choices do
   not fit that cue. "Does it need a comma?" has one fact that decides (part first, part last, no joining part).
   Builds with a ',' tile that ask only "Join them with because" list the other order in alt; builds that say
   "Start with ..." accept only that order, with its comma.
   Who's right?: Yehuda right in Together, Tzvi Hirsch in the big step, Avrumi in the check (after g5-9 Avrumi, Binyamin).
   Builds on: Level 5, Lesson 1 (whole sentences) and Lesson 6 (compound sentences). Engine: gr-unit.js.
   Story: Book B4, The Map in Zeidy's Attic (the microfilm, the archive, the box after Havdalah: the map's last clue). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var JW = 'Which word fits the meaning?';
var WS = 'What is it?', WSO = ['a whole sentence', 'a fragment', 'a run-on'];
var CQ = 'Does it need a comma?', CQO = ['Yes: the joining part comes first.', 'No: the joining part comes last.', 'No: there is no joining part.'];
var CB = 'Join them with because.';
var sp = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-10', code: 'GRAM.L05.08', shufPicks: true,
  skill: 'I can join a part with because, when or if to a whole sentence.',
  builds: 'Level 5, Lesson 6: compound sentences',
  game: { game: 'switch-yard', skill: 'GRAM.L05.08' },
  notRight: {"We read slowly because the book was wet.": "the ask says to start with Because", "We waited when the lamp went out.": "the ask says to start with When", "We open the trunk if the key fits.": "the ask says to start with If", "The boys ran outside after the bell rang.": "the ask says to start with After"},   /* CHECK2 2026-12-23: orders tworight.js flags that the ask rules out */
  alt: { 'Zeidy wrapped the map because it was torn.': ['Because it was torn, Zeidy wrapped the map.'],
    'Zeidy taped the key back because he wanted another hunt.': ['Because he wanted another hunt, Zeidy taped the key back.'],
    'Because the archive was closed, we went home.': ['We went home because the archive was closed.'],
    'When Yehuda lifted the box, he found the key.': ['When he lifted the box, Yehuda found the key.'],
    'Nosson smiled because the key fit.': ['Because the key fit, Nosson smiled.'] },
  photos: [['/pics/core-c45-b4-ch3-microfilm.webp', 'Reading a 1904 newspaper on microfilm'], ['/pics/core-c45-b4-ch4-archive.webp', 'The archivist opens a water-stained minute book'], ['/pics/wpara3-havdalah-wide.webp', 'After Havdalah, Zeidy sets a box on the table']],
  hook: { label: 'Whole or not?', title: 'Because ... what?',
    pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The archivist opens a water-stained minute book',
    pair: [{ text: 'Because the book was wet.' }, { text: 'Because the book was wet, <b>we read slowly</b>.' }], point: 'A because part needs a whole sentence.',
    lines: ['Because the book was wet.', 'Because the book was wet, <b>we read slowly</b>.'] },
  hookb: P(WS, '<b>Because the book was wet.</b>', WSO, 1, 'It leaves you asking: because the book was wet, <b>what</b>? A <b>fragment</b>.', { pay: 'Sharp!' }),
  warm: [
    P('Which joining word fits the meaning?', '<b>The box was old, ___ the key was new.</b> (the other way)', ['and', 'but', 'or'], 1, 'Old, and the other way, new: <b>but</b>.'),
    P(WS, '<b>Rolled under the table.</b>', WSO, 1, 'Who rolled? No subject: a <b>fragment</b>.')
  ],
  teach: [
    { label: 'not whole', title: 'A part that is not whole', text: 'Because the map was old. Zeidy wrapped it.',
      steps: [['<b>The map was old</b> has a subject and a verb.', [1, 2, 3, 4], 'hA'],
        ['But <b>because</b> leaves you asking: then what?', [0], 'hB'],
        ['It needs a whole sentence: <b>Zeidy wrapped it</b>.', [6, 7, 8], 'hD']],
      end: 'A because part cannot stand alone.' },
    { label: 'join it', title: 'Join it to a whole sentence.', text: 'Zeidy wrapped the map because it was old.',
      steps: [['First the whole sentence.', [0, 1, 2, 3], 'hD'],
        ['Then the because part.', [4, 5, 6, 7], 'hB'],
        ['<b>Because</b> tells why.', [4], 'hA']],
      end: 'This is a complex sentence: a whole sentence and a part.' },
    { label: 'the comma', title: 'Part first? Add a comma.', text: 'Because it was old, Zeidy wrapped the map.',
      steps: [['Now the because part comes first.', [0, 1, 2, 3], 'hB'],
        ['Put a comma right after it.', [4], 'hA'],
        ['Then the whole sentence.', [5, 6, 7, 8], 'hD']],
      end: 'Part first? Comma after it. Part last? No comma.' },
    { label: 'the words', title: 'Each word has a meaning.', text: 'When tells the time. After and before tell the order. If means only maybe.',
      steps: [['<b>When</b> tells the time.', [0, 3], 'hA'],
        ['<b>After</b> and <b>before</b> tell what came first.', [5, 7, 10], 'hB'],
        ['<b>If</b> means it only maybe happens.', [12, 14, 15], 'hD']],
      end: 'Pick the word that fits the meaning.' }
  ],
  we: [
    W('Who is right?', 'Fix it: <b>Because the key fit. Nosson smiled.</b>', ['Binyamin', 'Because the key fit Nosson smiled.<br>Just take out the period.'], ['Yehuda', 'Because the key fit, Nosson smiled.<br>The part comes first, so add a comma.'], 1, 'The because part comes first, so it gets a comma: <b>Because the key fit, Nosson smiled.</b>', { c: ['Tzvi Hirsch', 'Because the key fit. Nosson smiled.<br>It is already right.'], hint: 'Is the because part whole by itself?', pay: 'Yehuda got it!' }),
    P(JW, '<b>Yehuda wore gloves ___ the box was dusty.</b> (the reason)', ['because', 'before', 'after'], 0, 'The reason is <b>because</b>.', { hint: 'Which word tells why?' }),
    P(CQ, '<b>When the lamp went out we waited.</b>', CQO, 0, 'The when part comes first: <b>When the lamp went out, we waited.</b>', { hint: 'Where is the when part?' }),
    B('Zeidy wrapped the map because it was torn.', CB, '<b>Zeidy wrapped the map because it was torn.</b> Because tells why.', ['and'], { show: sp('Zeidy wrapped the map. It was torn.'), hint: 'Start with the whole sentence.' })
  ],
  levels: ['Level 1: whole or not?', 'Level 2: the word and the comma', 'Level 3: build them'],
  L1: [
    P(WS, '<b>When the archive opened.</b>', WSO, 1, 'When the archive opened, what? A <b>fragment</b>.'),
    P(WS, '<b>Zeidy smiled when he saw the map.</b>', WSO, 0, 'A whole sentence with a when part: <b>one whole sentence</b>.'),
    P(WS, '<b>If the key fits.</b>', WSO, 1, 'If the key fits, then what? A <b>fragment</b>.'),
    P(WS, '<b>The archive opened we went in.</b>', WSO, 2, 'Two whole sentences and no stop: a <b>run-on</b>.'),
    P(WS, '<b>After Havdalah ended, Zeidy brought the box.</b>', WSO, 0, 'A part and a whole sentence: <b>one whole sentence</b>.'),
    P(WS, '<b>Before the boys went home.</b>', WSO, 1, 'Before they went home, what? A <b>fragment</b>.')
  ],
  L2: [
    P(JW, '<b>We will open the trunk ___ Zeidy says yes.</b> (only maybe)', ['if', 'because', 'before'], 0, 'Only maybe: <b>if</b>.'),
    P(JW, '<b>Avrumi made a bracha ___ he ate the apple.</b> (the bracha came first)', ['before', 'after', 'because'], 0, 'The bracha comes first: <b>before</b>.'),
    P(JW, '<b>The boys went home ___ the archive closed.</b> (the closing came first)', ['after', 'before', 'if'], 0, 'The archive closed first: <b>after</b>.'),
    P(JW, '<b>Nosson held the lamp ___ Zeidy read the clue.</b> (the same time)', ['when', 'before', 'because'], 0, 'At the same time: <b>when</b>.'),
    P(CQ, '<b>Zeidy opened the box after Havdalah ended.</b>', CQO, 1, 'The after part comes last: no comma.'),
    P(CQ, '<b>If the map is torn we will fix it.</b>', CQO, 0, 'The if part comes first: <b>If the map is torn, we will fix it.</b>'),
    P(CQ, '<b>The key was under the box.</b>', CQO, 2, 'No because, when, after, before or if: no comma.'),
    T('After the book dried we turned the page.', ['dried'], 'Tap the word a comma goes after.', 'The after part ends at <b>dried</b>: <b>After the book dried, we turned the page.</b>')
  ],
  L3: [
    B('Because the book was wet, we read slowly.', 'Start with Because. Build it.', 'Part first, then a comma: <b>Because the book was wet, we read slowly.</b>', ['and'], { show: sp('We read slowly. The book was wet.') }),
    B('Nosson smiled because the key fit.', CB, '<b>Nosson smiled because the key fit.</b>', ['but'], { show: sp('Nosson smiled. The key fit.') }),
    B('When the lamp went out, we waited.', 'Start with When. Build it.', 'Part first, then a comma: <b>When the lamp went out, we waited.</b>', ['if'], { show: sp('The lamp went out. Then we waited.') }),
    B('Binyamin read the clue before he went to sleep.', 'Join them with before.', 'He read first: <b>before he went to sleep</b>.', ['after'], { show: sp('Binyamin read the clue. Then he went to sleep.') })
  ],
  big: { label: 'Finish the last clue', pic: '/pics/wpara3-havdalah-wide.webp', alt: 'After Havdalah, Zeidy sets a box on the table',
    lines: ['<b>The Crew\'s notes on the last clue:</b>', 'Havdalah ended. The boys ran to the attic. Yehuda lifted the box. He found the key. The key fits. We open the trunk. Zeidy taped the key back. He wanted another hunt.'],
    steps: [
      B('The boys ran to the attic after Havdalah ended.', 'Join them with after.', 'Havdalah ended first: <b>after Havdalah ended</b>.', ['before'], { from: 'Havdalah ended. The boys ran to the attic.', to: 'The boys ran to the attic after Havdalah ended.', pay: 'Joined!' }),
      B('When Yehuda lifted the box, he found the key.', 'Start with When. Build it.', 'Part first, then a comma.', ['and'], { from: 'Yehuda lifted the box. He found the key.', to: 'When Yehuda lifted the box, he found the key.' }),
      B('If the key fits, we open the trunk.', 'Start with If. Build it.', 'Only maybe: <b>if</b>. Part first, then a comma.', ['because'], { from: 'The key fits. We open the trunk.', to: 'If the key fits, we open the trunk.' }),
      B('Zeidy taped the key back because he wanted another hunt.', CB, 'Because tells why he taped it back.', ['if'], { from: 'Zeidy taped the key back. He wanted another hunt.', to: 'Zeidy taped the key back because he wanted another hunt.' }),
      W('Who is right?', 'Which one is a whole sentence?', ['Binyamin', 'Because Zeidy wanted another hunt.<br>It has a subject and a verb.'], ['Tzvi Hirsch', 'Zeidy smiled because he wanted another hunt.<br>The part joins a whole sentence.'], 1, 'A because part alone is a fragment. <b>Zeidy smiled because he wanted another hunt.</b> is whole.', { c: ['Avrumi', 'Because Zeidy smiled.<br>It is short and clear.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Because the archive was closed. We went home.</b>',
    opts: ['The because part cannot stand alone.', 'It needs the word and.', 'Nothing. It is right.'], right: 0,
    why: '<b>Because the archive was closed</b> is a fragment. Join it: <b>Because the archive was closed, we went home.</b>', pay: 'Whole now!',
    fix: B('Because the archive was closed, we went home.', 'Fix it. Build it.', 'Part first, then a comma.', ['and']) },
  mixed: [
    P('Which one says it all, with no repeats?', '<b>Zeidy found a box. The box was old.</b>', ['Zeidy found an old box.', 'Zeidy found a box.', 'Zeidy found a box, the box was old.'], 0, '<b>Zeidy found an old box.</b>'),
    P('Does it need a comma?', '<b>The lid was stuck but Yehuda pulled it open.</b>', ['Yes: two whole sentences.', 'No: one subject, two verbs.', 'No: two subjects, one verb.'], 0, 'Both sides are whole: a comma before <b>but</b>.'),
    P(WS, '<b>The trunk was heavy, we pushed it.</b>', WSO, 2, 'Two sentences and only a comma: a <b>run-on</b>.'),
    P('Which joining word fits the meaning?', '<b>We can read the map, ___ we can read the newspaper.</b> (a choice)', ['or', 'and', 'but'], 0, 'A choice: <b>or</b>.'),
    P('Which joining word fits the meaning?', '<b>The lamp was bright, ___ it was warm.</b> (one more thing)', ['and', 'but', 'or'], 0, 'One more thing: <b>and</b>.')
  ],
  check: [
    P(WS, '<b>Because the page was torn.</b>', WSO, 1, 'Because it was torn, what? A <b>fragment</b>.'),
    P(WS, '<b>Yehuda laughed when he saw the photo.</b>', WSO, 0, '<b>One whole sentence</b> with a when part.'),
    P(JW, '<b>Tzvi Hirsch washed his hands ___ he ate bread.</b> (washing came first)', ['before', 'after', 'if'], 0, 'Washing comes first: <b>before</b>.'),
    P(JW, '<b>We will go to the archive ___ it is open.</b> (only maybe)', ['if', 'because', 'after'], 0, 'Only maybe: <b>if</b>.'),
    P(JW, '<b>Binyamin yawned ___ it was late.</b> (the reason)', ['because', 'before', 'if'], 0, 'The reason: <b>because</b>.'),
    P(CQ, '<b>When Zeidy came home we showed him the map.</b>', CQO, 0, 'The when part comes first: a comma after <b>home</b>.'),
    P(CQ, '<b>We showed Zeidy the map when he came home.</b>', CQO, 1, 'The when part comes last: no comma.'),
    T('If it rains tomorrow we will read in the attic.', ['tomorrow'], 'Tap the word a comma goes after.', 'The if part ends at <b>tomorrow</b>.'),
    B('After the bell rang, the boys ran outside.', 'Start with After. Build it.', 'Part first, then a comma.', ['before'], { show: sp('The bell rang. Then the boys ran outside.') }),
    W('Who is right?', 'Which one is right?', ['Yehuda', 'Because it was dark we lit the lamp.<br>No comma is needed.'], ['Avrumi', 'Because it was dark, we lit the lamp.<br>The part comes first, so a comma.'], 1, 'The because part comes first, so a comma: <b>Because it was dark, we lit the lamp.</b>', { c: ['Tzvi Hirsch', 'Because it was dark. We lit the lamp.<br>Two sentences are clearer.'] })
  ],
  done: { say: 'I can build complex sentences!', pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'Reading a 1904 newspaper on microfilm',
    made: 'The Crew\'s last clue', home: 'Tell one thing you did because of the weather.' }
});
