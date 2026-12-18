/* v2/app/grammar/g5-6.js: Grammar Level 5, Lesson 6: Compound sentences and conjunctions (GRAM.L05.05). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 7. Our own sentences (her rule).
   One step past Lesson 4 (which joined two subjects or two verbs): here he joins two WHOLE sentences into one
   with a comma and a joining word, and picks the joining word by what it means.
   The rules taught (each checked against sentences that could break them):
   - A compound sentence is two whole sentences joined by a comma and and, but or or.
   - and adds one more thing; but shows the second part goes the other way; or gives a choice.
   - One subject with two verbs (Nosson found the key and smiled.) is not a compound sentence: it takes no comma.
   Break cases kept out: two short parts with no comma (Zeidy read and we sat: the comma may be left out; never asked);
   "so", "yet", "for" (not taught here); a "when/because" part (Lesson 10); a list of three.
   Two-right test: and, but and or can each make right English in most blanks ("The map was torn, and he could
   still read it"), so every joining-word blank carries its meaning in brackets: (one more thing), (the other way),
   (a choice), and each of the three words is the answer somewhere in practice and in the check. Every build lists
   the other order of its two parts in alt when it still reads right; parts never start with a pronoun for the other
   part's noun. Builds that name the word to use ("with a comma and but") rule out the decoy word.
   Who's right?: Yehuda right in Together (rotation after g5-5 Dovid), Tzvi Hirsch in the big step, Binyamin in the check.
   Builds on: Level 5, Lesson 4: compound subjects and predicates. Engine: gr-unit.js.
   Story: Book B4, The Map in Zeidy's Attic (Zeidy, Nosson, Yehuda and the Glen Avenue Crew; the harbor map, the 1904 newspaper, the trunk). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var IC = 'What is it?', ICO = ['two whole sentences joined', 'one subject, two verbs', 'two subjects, one verb'];
var JW = 'Which joining word fits the meaning?', JWO = ['and', 'but', 'or'];
var sp = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-6', code: 'GRAM.L05.05', shufPicks: true,
  skill: 'I can join two sentences with a comma and and, but or or.',
  builds: 'Level 5, Lesson 4: compound subjects and predicates',
  game: { game: 'switch-yard', skill: 'GRAM.L05.05' },
  alt: { 'Yehuda found a box, and the lid was stuck.': ['The lid was stuck, and Yehuda found a box.'],
    'The archive was small, but the shelves were full.': ['The shelves were full, but the archive was small.'],
    'The lamp was on, and the attic was warm.': ['The attic was warm, and the lamp was on.'],
    'The boys can walk home, or the van can come.': ['The van can come, or the boys can walk home.'],
    'The key was tiny, but the trunk was huge.': ['The trunk was huge, but the key was tiny.'],
    'Zeidy can tell the story, or Nosson can read the letter.': ['Nosson can read the letter, or Zeidy can tell the story.'],
    'The harbor was busy, and the ships were small.': ['The ships were small, and the harbor was busy.'],
    'The map was old, but the lines were sharp.': ['The lines were sharp, but the map was old.'],
    'We can ask the archive, or we can read the newspaper.': ['We can read the newspaper, or we can ask the archive.'],
    'The trunk was locked, but Zeidy had the key.': ['Zeidy had the key, but the trunk was locked.'],
    'The attic was cold, but the boys stayed.': ['The boys stayed, but the attic was cold.'],
    'Nosson found the photo, and Zeidy smiled.': ['Zeidy smiled, and Nosson found the photo.'],
    'Nosson found the key, and Yehuda opened the trunk.': ['Yehuda opened the trunk, and Nosson found the key.'] },
  photos: [['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night'], ['/pics/core-c45-b4-ch5-box.webp', 'After Havdalah, Zeidy gives back the box']],
  hook: { label: 'Two in one', title: 'Two sentences become one.',
    pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    pair: [{ text: 'Zeidy found a photo. It was very old.' }, { text: 'Zeidy found a photo<b>, and</b> it was very old.' }], point: 'A comma and a joining word make two sentences one.',
    lines: ['Zeidy found a photo. It was very old.', 'Zeidy found a photo<b>, and</b> it was very old.'] },
  hookb: P('Which one joins them the right way?', '', ['Zeidy found a photo and, it was old.', 'Zeidy found a photo, and it was old.', 'Zeidy found a photo it was old.'], 1, 'The comma comes first, then <b>and</b>: <b>Zeidy found a photo, and it was old.</b>', { pay: 'Joined!' }),
  warm: [
    P('What is compound here?', '<b>Yehuda and Nosson climbed to the attic.</b>', ['the subject', 'the predicate', 'nothing'], 0, 'Two subjects share one verb: a compound <b>subject</b>.'),
    P('Which one is a whole sentence?', '', ['Found a map in the attic.', 'Zeidy found a map in the attic.', 'Because Zeidy found a map.'], 1, 'It has a subject (Zeidy) and a predicate, and it is whole: <b>Zeidy found a map in the attic.</b>')
  ],
  teach: [
    { label: 'two whole sentences', title: 'Two whole sentences', text: 'Yehuda opened the box, and Nosson held the lamp.',
      steps: [['<b>Yehuda opened the box</b> is a whole sentence.', [0, 1, 2, 3], 'hA'],
        ['<b>Nosson held the lamp</b> is a whole sentence too.', [6, 7, 8, 9], 'hB'],
        ['A comma and <b>and</b> join them into one.', [4, 5], 'hD']],
      end: 'This is a compound sentence: two whole sentences, joined.' },
    { label: 'but', title: 'But goes the other way.', text: 'The map was old, but the ink was clear.',
      steps: [['<b>The map was old.</b> You think it is hard to read.', [0, 1, 2, 3], 'hA'],
        ['<b>But</b> tells you: get ready for the other way.', [5], 'hD'],
        ['<b>The ink was clear.</b> It was easy to read!', [6, 7, 8, 9], 'hB']],
      end: 'Use but when the second part goes the other way.' },
    { label: 'or', title: 'Or gives a choice.', text: 'We can look in the attic, or we can ask Zeidy.',
      steps: [['One choice: <b>look in the attic</b>.', [2, 3, 4, 5], 'hA'],
        ['Another choice: <b>ask Zeidy</b>.', [10, 11], 'hB'],
        ['<b>Or</b> means one or the other.', [7], 'hD']],
      end: 'Use or when there is a choice. Use and for one more thing.' },
    { label: 'not every and', title: 'Look for two subjects.', text: 'Nosson found the key and smiled. Nosson found the key, and Yehuda smiled.',
      steps: [['<b>Nosson found the key and smiled.</b> One subject, two verbs. No comma.', [0, 1, 2, 3, 4, 5], 'hA'],
        ['Here <b>Yehuda smiled</b> has its own subject.', [13, 14], 'hB'],
        ['Two whole sentences, so a comma goes before <b>and</b>.', [11, 12], 'hD']],
      end: 'Each part has its own subject and verb? Join them with a comma.' }
  ],
  we: [
    W('Who is right?', '<b>The map was torn, ___ Zeidy could still read it.</b> (the other way)', ['Avrumi', 'and<br>It adds one more thing.'], ['Yehuda', 'but<br>The second part goes the other way.'], 1, 'Torn, and still he could read it: that goes the other way. <b>but</b>.', { c: ['Binyamin', 'or<br>It gives a choice.'], hint: 'Is the second part a surprise?', pay: 'Yehuda got it!' }),
    P('Is it a compound sentence?', '<b>Nosson held the lamp, and Yehuda read the map.</b>', ['Yes: two whole sentences.', 'No: one subject, two verbs.', 'No: it is a fragment.'], 0, '<b>Nosson held</b> and <b>Yehuda read</b>: each part has its own subject and verb.', { hint: 'Find each subject and its verb.' }),
    P(JW, '<b>We can go up now, ___ we can wait for Zeidy.</b> (a choice)', JWO, 2, 'Go up now, or wait: a choice. <b>or</b>.', { hint: 'Can you do both, or only one?' }),
    B('Yehuda found a box, and the lid was stuck.', 'Join them with a comma and and.', 'A comma, then <b>and</b>: <b>Yehuda found a box, and the lid was stuck.</b>', ['but'], { show: sp('Yehuda found a box. The lid was stuck.'), hint: 'The comma goes right before and.' })
  ],
  levels: ['Level 1: two sentences or one?', 'Level 2: pick the joining word', 'Level 3: join them'],
  L1: [
    P(IC, '<b>The boys climbed the stairs and opened the trunk.</b>', ICO, 1, 'One subject (the boys), two verbs: <b>climbed and opened</b>. No comma.'),
    P(IC, '<b>Zeidy and Nosson looked at the photo.</b>', ICO, 2, 'Two subjects, one verb: <b>Zeidy and Nosson looked</b>.'),
    P(IC, '<b>The photo was old, but the faces were clear.</b>', ICO, 0, '<b>The photo was</b> and <b>the faces were</b>: two whole sentences.'),
    P(IC, '<b>Avrumi spread the map, and Binyamin held the corners.</b>', ICO, 0, '<b>Avrumi spread</b> and <b>Binyamin held</b>: two whole sentences.'),
    F('Tap every compound sentence.', ['The wind blew, and the window shook', 'Yehuda read and wrote', 'It was late, but no one was tired', 'Nosson and Zeidy laughed', 'We can stay, or we can go home'], ['The wind blew, and the window shook', 'It was late, but no one was tired', 'We can stay, or we can go home'], 'Each has two whole sentences: <b>the wind blew / the window shook</b>, <b>it was late / no one was tired</b>, <b>we can stay / we can go home</b>.'),
    P(IC, '<b>Tzvi Hirsch found a coin and showed it to Zeidy.</b>', ICO, 1, 'One subject, two verbs: <b>found and showed</b>.')
  ],
  L2: [
    P(JW, '<b>The newspaper was from 1904, ___ the print was still sharp.</b> (the other way)', JWO, 1, 'Very old, and still sharp: the other way. <b>but</b>.'),
    P(JW, '<b>Zeidy told a story, ___ the boys listened.</b> (one more thing)', JWO, 0, 'One more thing happened: <b>and</b>.'),
    P(JW, '<b>Do you want the lamp, ___ do you want the flashlight?</b> (a choice)', JWO, 2, 'One or the other: <b>or</b>.'),
    P(JW, '<b>The key was tiny, ___ it opened the big trunk.</b> (the other way)', JWO, 1, 'Tiny, and it opened a big trunk: a surprise. <b>but</b>.'),
    P(JW, '<b>Nosson held the light, ___ Avrumi read the clue.</b> (one more thing)', JWO, 0, 'One more thing: <b>and</b>.'),
    P(JW, '<b>We can take the bus, ___ Abba can drive us.</b> (a choice)', JWO, 2, 'One or the other: <b>or</b>.')
  ],
  L3: [
    B('The archive was small, but the shelves were full.', 'Join them with a comma and but.', 'Small, and still full: <b>, but</b>.', ['and'], { show: sp('The archive was small. The shelves were full.') }),
    B('The lamp was on, and the attic was warm.', 'Join them with a comma and and.', 'One more thing: <b>, and</b>.', ['or'], { show: sp('The lamp was on. The attic was warm.') }),
    B('The boys can walk home, or the van can come.', 'Join them with a comma and or.', 'A choice: <b>, or</b>.', ['but'], { show: sp('The boys can walk home. The van can come.') }),
    P('Which one is written right?', '', ['The photo was faded but, the faces were clear.', 'The photo was faded, but the faces were clear.', 'The photo was faded the faces were clear.'], 1, 'The comma comes before the joining word: <b>faded, but</b>.'),
    B('The key was tiny, but the trunk was huge.', 'Join them. Pick the word that fits.', 'Tiny and huge go the other way: <b>but</b>.', ['and', 'or'], { show: sp('The key was tiny. The trunk was huge. (the other way)') }),
    B('Zeidy can tell the story, or Nosson can read the letter.', 'Join them. Pick the word that fits.', 'One or the other: <b>or</b>.', ['and', 'but'], { show: sp('Zeidy can tell the story. Nosson can read the letter. (a choice)') })
  ],
  big: { label: 'Join Zeidy\'s notes', pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    lines: ['<b>Zeidy\'s notes on the old map:</b>', 'The harbor was busy. The ships were small. The map was old. The lines were sharp. We can ask the archive. We can read the newspaper. Nosson found the key. Yehuda opened the trunk.'],
    steps: [
      B('The harbor was busy, and the ships were small.', 'Join them. Pick the word that fits.', 'One more thing: <b>, and</b>.', ['but', 'or'], { show: sp('The harbor was busy. The ships were small. (one more thing)'), pay: 'Joined!', from: 'The harbor was busy. The ships were small.', to: 'The harbor was busy, and the ships were small.' }),
      B('The map was old, but the lines were sharp.', 'Join them. Pick the word that fits.', 'Old, and still sharp: <b>, but</b>.', ['and', 'or'], { show: sp('The map was old. The lines were sharp. (the other way)'), from: 'The map was old. The lines were sharp.', to: 'The map was old, but the lines were sharp.' }),
      B('We can ask the archive, or we can read the newspaper.', 'Join them. Pick the word that fits.', 'One or the other: <b>, or</b>.', ['and', 'but'], { show: sp('We can ask the archive. We can read the newspaper. (a choice)'), from: 'We can ask the archive. We can read the newspaper.', to: 'We can ask the archive, or we can read the newspaper.' }),
      B('Nosson found the key, and Yehuda opened the trunk.', 'Join them. Pick the word that fits.', 'One more thing: <b>, and</b>.', ['but', 'or'], { show: sp('Nosson found the key. Yehuda opened the trunk. (one more thing)'), from: 'Nosson found the key. Yehuda opened the trunk.', to: 'Nosson found the key, and Yehuda opened the trunk.' }),
      W('Who is right?', '<b>Zeidy found the map and smiled.</b> Does it need a comma before and?', ['Yehuda', 'Yes<br>Every and gets a comma.'], ['Tzvi Hirsch', 'No<br>One subject, two verbs.'], 1, 'Only Zeidy does both. One subject, two verbs: <b>no comma</b>.', { c: ['Avrumi', 'Yes<br>It has two verbs.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>The trunk was locked, or Zeidy had the key.</b>',
    opts: ['Or should be but. It goes the other way.', 'It needs no comma.', 'Nothing. It is right.'], right: 0,
    why: 'Locked, and still Zeidy had the key: that goes the other way. Use <b>but</b>.', pay: 'Joined!',
    fix: B('The trunk was locked, but Zeidy had the key.', 'Fix it. Build it.', 'The other way: <b>but</b>.', ['or']) },
  mixed: [
    P('What is compound here?', '<b>Yehuda lifted the heavy lid.</b>', ['the subject', 'the predicate', 'nothing'], 2, 'One subject, one verb: <b>nothing</b> is compound.'),
    P('What is compound here?', '<b>Avrumi found the map and smiled.</b>', ['the subject', 'the predicate', 'nothing'], 1, 'One subject, two verbs: a compound <b>predicate</b>.'),
    P('Who is the subject?', '<b>Hold the lamp up high.</b>', ['the lamp', 'you (not said)', 'high'], 1, 'Who must hold it? <b>You</b>. It is a command.'),
    P(JW, '<b>The stairs were steep, ___ Zeidy climbed them fast.</b> (the other way)', JWO, 1, 'Steep, and still fast: <b>but</b>.'),
    P('Which one is a whole sentence?', '', ['Because the attic was cold.', 'The attic was cold.', 'In the cold attic.'], 1, 'It has a subject and a predicate, and it is whole: <b>The attic was cold.</b>')
  ],
  check: [
    P(IC, '<b>Nosson read the clue, and Avrumi wrote it down.</b>', ICO, 0, '<b>Nosson read</b> and <b>Avrumi wrote</b>: two whole sentences.'),
    P(IC, '<b>Binyamin opened the trunk and looked inside.</b>', ICO, 1, 'One subject, two verbs: <b>opened and looked</b>.'),
    P(IC, '<b>Zeidy and Yehuda carried the box.</b>', ICO, 2, 'Two subjects, one verb.'),
    P(JW, '<b>The paper was thin, ___ it did not tear.</b> (the other way)', JWO, 1, 'Thin, and still it did not tear: <b>but</b>.'),
    P(JW, '<b>Should we open it now, ___ should we wait?</b> (a choice)', JWO, 2, 'One or the other: <b>or</b>.'),
    P(JW, '<b>The bell rang, ___ the boys ran to the door.</b> (one more thing)', JWO, 0, 'One more thing: <b>and</b>.'),
    P('Which one is written right?', '', ['The box was old, and the hinges creaked.', 'The box was old and, the hinges creaked.', 'The box was old the hinges creaked.'], 0, 'The comma comes before <b>and</b>.'),
    F('Tap every compound sentence.', ['The rain stopped, and the sun came out', 'Avrumi ran and jumped', 'The key was lost, but Zeidy found it', 'Binyamin and Yehuda sang'], ['The rain stopped, and the sun came out', 'The key was lost, but Zeidy found it'], 'Two whole sentences each: <b>the rain stopped / the sun came out</b>, <b>the key was lost / Zeidy found it</b>.'),
    B('The attic was cold, but the boys stayed.', 'Join them with a comma and but.', 'Cold, and still they stayed: <b>, but</b>.', ['and'], { show: sp('The attic was cold. The boys stayed.') }),
    B('Nosson found the photo, and Zeidy smiled.', 'Join them with a comma and and.', 'One more thing: <b>, and</b>.', ['but'], { show: sp('Nosson found the photo. Zeidy smiled.') }),
    W('Who is right?', '<b>Nosson wrote the date and signed his name.</b> Is it a compound sentence?', ['Yehuda', 'Yes<br>It has the word and.'], ['Binyamin', 'No<br>One subject, two verbs.'], 1, 'Only Nosson does both: one subject, two verbs. It is <b>not</b> a compound sentence.', { c: ['Tzvi Hirsch', 'Yes<br>It has two verbs.'] })
  ],
  done: { say: 'I can join two sentences into one!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    made: 'Zeidy\'s notes, joined', home: 'Tell two things about your day. Join them with but.' }
});
