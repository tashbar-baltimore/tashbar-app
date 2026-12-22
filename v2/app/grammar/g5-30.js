/* v2/app/grammar/g5-30.js: Grammar Level 5, Lesson 30: Linking verbs (GRAM.L05.26). Seat G5-TAIL (plan grammar-3L3-G5D-PLAN.md, rows of seat GR-B split 2026-12-22).
   SOURCE: skill and order from her Grade 5 grammar book, lessons 35-36 (the review lesson goes to the game). Our own sentences (her rule).
   One step past Level 4, Lesson 17 (linking verbs: is, are, was, were): he finds seem, feel, look and become as links too, and tells a
   link from the same verb used as an action.
   The rules taught (each checked against words that could break them):
   - A linking verb joins the subject to a word that names it or tells about it (The box was silver. Dovid became a detective.).
   - Linking verbs: is, am, are, was, were, seem, feel, look, become.
   - The same verb can be an action: Dovid felt the radiator (he did it) / Dovid felt cold (cold tells about him). The test: put in
     was. If it still makes sense, it links.
   Break cases kept out: smell, taste, sound, grow, appear (books differ); look at / look under (the was-test is unclear); is, was as
   helpers (g5-28) except in the mixed review.
   Two-right test: builds keep the subject first; decoys are the other form of be and a -ly word. tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Tzvi Hirsch in the check.
   Builds on: Level 4, Lesson 17: linking verbs. Engine: gr-unit.js.
   Story: Book B1, the lost esrog: the boys write the case notes. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TL = 'Tap the linking verb and its word.', LV = 'Which word is the linking verb?', TA = 'Tap every linking verb.',
  LA = 'A link or an action?', LB = ['link', 'action'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-30', code: 'GRAM.L05.26', shufPicks: true,
  skill: 'I can find a linking verb.',
  builds: 'Level 4, Lesson 17: linking verbs',
  game: { game: 'switch-yard', skill: 'GRAM.L05.26' },
  photos: [['/pics/core-c45-b1-ch1-silverbox.webp', 'The rebbe shows the esrog in a silver box'], ['/pics/core-c45-b1-ch7.webp', 'The boys lean close over a pencil drawing of an esrog']],
  hook: { label: 'Did or is?', title: 'Which verb is something he did?',
    pic: '/pics/core-c45-b1-ch1-silverbox.webp', alt: 'The rebbe shows the esrog in a silver box',
    pair: [{ text: 'The rebbe <b>opened</b> the box.' }, { text: 'The box <b>was</b> silver.' }], point: 'Opened is an action. Was links box to silver.',
    lines: ['The rebbe opened the box.', 'The box was silver.'] },
  hookb: P('Which one has a linking verb?', '', ['The box seemed empty.', 'Dovid opened the old box.', 'Yehuda ran to the Rav.'], 0, '<b>seemed</b> links box to <b>empty</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which word fits?', S('The boys have ___ the stairs.'), ['checked', 'checking', 'check'], 0, 'Have, then the past form: <b>checked</b>.'),
    P('Which word is the helping verb?', S('Nosson was writing the list.'), ['was', 'writing', 'Nosson'], 0, '<b>was</b> helps. <b>writing</b> is the main verb.')
  ],
  teach: [
    { label: 'a link', title: 'Joins the subject to a word', text: 'The box was silver.',
      steps: [['<b>was</b> joins the box to a word about it.', [2], 'hA'],
        ['<b>silver</b> tells about the box.', [3], 'hB']],
      end: 'A linking verb joins the subject to a word.' },
    { label: 'more links', title: 'Seem, feel, look, become', text: 'Rabbi Feldman seemed worried.',
      steps: [['<b>seemed</b> is a linking verb.', [2], 'hA'],
        ['<b>worried</b> tells about him.', [3], 'hB']],
      end: 'Is, am, are, was, were, seem, feel, look, become.' },
    { label: 'link or action', title: 'Put in was', text: 'Dovid felt cold. He felt the radiator.',
      steps: [['Dovid <b>was</b> cold. It makes sense: a link.', [1, 2], 'hA'],
        ['He <b>was</b> the radiator? No: an action.', [4, 5, 7], 'hB']],
      end: 'Put in was. If it makes sense, it links.' }
  ],
  we: [
    T('The esrog was perfect.', ['was', 'perfect'], TL, '<b>was</b> links the esrog to <b>perfect</b>.', { hint: 'Find is, was or seem.' }),
    P(LV, S('The boys became quiet.'), ['became', 'quiet', 'the boys'], 0, '<b>became</b> links the boys to <b>quiet</b>.', { hint: 'Put in were. The boys were quiet.' }),
    W('Who is right?', S('Avrumi felt the soft cloth.'), ['Yehuda', '<b>felt</b> is an action.<br>He touched the cloth.'], ['Tzvi Hirsch', '<b>felt</b> is a link.<br>Feel always links.'], 0, 'Avrumi was the cloth? No. <b>felt</b> is an action here.', { c: ['Binyamin', '<b>cloth</b> is the linking verb.<br>It comes last.'], hint: 'Put in was. Does it make sense?', pay: 'Yehuda got it!' }),
    So(LA, LB, [['Dovid felt cold.', 0], ['Dovid felt the radiator.', 1], ['The boys seemed tired.', 0], ['The boys found a clue.', 1]], 'Put in was. If it makes sense, it links.')
  ],
  levels: ['Level 1: find the link', 'Level 2: link or action', 'Level 3: what it links'],
  L1: [
    T('The stairs were wet.', ['were', 'wet'], TL, '<b>were</b> links the stairs to <b>wet</b>.'),
    F(TA, ['is', 'seem', 'ran', 'became', 'took'], ['is', 'seem', 'became'], '<b>is, seem, became</b> link. Ran and took are actions.'),
    P(LV, S('Mr. Gomez looked tired.'), ['looked', 'tired', 'Mr. Gomez'], 0, '<b>looked</b> links him to <b>tired</b>.'),
    T('I am a detective.', ['am', 'detective'], TL, '<b>am</b> links I to <b>detective</b>.'),
    F(TA, ['are', 'wrote', 'seemed', 'was', 'climbed'], ['are', 'seemed', 'was'], '<b>are, seemed, was</b> link. Wrote and climbed are actions.')
  ],
  L2: [
    So(LA, LB, [['The Rav looked surprised.', 0], ['The Rav opened the door.', 1], ['Yehuda felt proud.', 0], ['Yehuda felt the bag.', 1]], 'Put in was. If it makes sense, it links.'),
    F('Which ones link? Tap each one.', ['felt cold', 'felt the shelf', 'seemed sad', 'looked happy', 'took the bag'], ['felt cold', 'seemed sad', 'looked happy'], 'He was cold, sad, happy: they link. Felt the shelf and took the bag are actions.'),
    T('The bag seemed tiny.', ['seemed', 'tiny'], TL, '<b>seemed</b> links the bag to <b>tiny</b>.'),
    T('The boys felt happy.', ['felt', 'happy'], TL, 'The boys were happy. <b>felt</b> links to <b>happy</b>.')
  ],
  L3: [
    T('Dovid became a real detective.', ['became', 'detective'], TL, '<b>became</b> links Dovid to <b>detective</b>.'),
    P('Which word does the verb link to?', S('The esrog looked fresh.'), ['fresh', 'esrog', 'the'], 0, '<b>fresh</b> tells about the esrog.'),
    B('The silver box is empty.', 'Build it. Use the linking verb.', '<b>is</b> links the box to <b>empty</b>.', ['are', 'emptily'], { show: S('The silver box ___ empty. (is or are?)') }),
    T('Rabbi Feldman was our rebbe.', ['was', 'rebbe'], TL, '<b>was</b> links him to <b>rebbe</b>: it names him.')
  ],
  big: { label: 'Fix the case notes', pic: '/pics/core-c45-b1-ch7.webp', alt: 'The boys lean close over a pencil drawing of an esrog',
    lines: ['<b>The case notes, first try:</b>', 'The box empty. The dot dark. The Rav surprised. The boys proud.'],
    steps: [
      B('The box was empty.', 'Add the missing linking verb. Build it.', '<b>was</b> links the box to <b>empty</b>.', ['were', 'emptily'], { from: 'The box empty.', to: '*', pay: 'In the notes!' }),
      B('The dot looked dark.', 'Add the missing linking verb. Build it.', '<b>looked</b> links the dot to <b>dark</b>.', ['darkly', 'were'], { from: 'The dot dark.', to: '*' }),
      B('The Rav seemed surprised.', 'Add the missing linking verb. Build it.', '<b>seemed</b> links the Rav to <b>surprised</b>.', ['were', 'surprise'], { from: 'The Rav surprised.', to: '*' }),
      B('The boys felt proud.', 'Add the missing linking verb. Build it.', '<b>felt</b> links the boys to <b>proud</b>.', ['proudly', 'was'], { from: 'The boys proud.', to: '*' }),
      W('Who is right?', S('Yehuda felt the esrog.'), ['Binyamin', '<b>felt</b> is an action.<br>He touched it.'], ['Avrumi', '<b>felt</b> is a link.<br>Feel always links.'], 0, 'Yehuda was the esrog? No. <b>felt</b> is an action here.', { c: ['Tzvi Hirsch', '<b>esrog</b> is the linking verb.<br>It comes last.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>In "Dovid felt the radiator," felt links.</b>',
    opts: ['Felt is an action there. He touched it.', 'Radiator is the linking verb.', 'Nothing is wrong. It is right.'], right: 0,
    why: 'Dovid was the radiator? No. So <b>felt</b> is an action.', pay: 'You got it!',
    fix: So(LA, LB, [['Dovid felt the radiator.', 1], ['Dovid felt cold.', 0]], 'Put in was. If it makes sense, it links.') },
  mixed: [
    P('Which word fits?', S('Scout has ___ the cap.'), ['found', 'finding', 'find'], 0, 'Has, then the past form: <b>found</b>.'),
    P('Which word is the main verb?', S('The boys were looking everywhere.'), ['looking', 'were', 'boys'], 0, '<b>were</b> helps. <b>looking</b> is the main verb.'),
    P('Which one tells about yesterday?', '', ['We searched.', 'We will search.', 'We search.'], 0, 'Past: <b>searched</b>.'),
    P('Which word is the subject?', S('The leaves on the stairs were wet.'), ['leaves', 'stairs', 'wet'], 0, 'Cover <b>on the stairs</b>. The leaves were wet.')
  ],
  check: [
    T('The drawing was clear.', ['was', 'clear'], TL, '<b>was</b> links the drawing to <b>clear</b>.'),
    F(TA, ['seem', 'carried', 'were', 'became', 'found'], ['seem', 'were', 'became'], '<b>seem, were, became</b> link. Carried and found are actions.'),
    So(LA, LB, [['The boys looked worried.', 0], ['The boys climbed the stairs.', 1], ['Nosson felt sick.', 0], ['Nosson felt the shelf.', 1]], 'Put in was. If it makes sense, it links.'),
    W('Who is right?', S('The Rav became calm.'), ['Tzvi Hirsch', '<b>became</b> links.<br>The Rav was calm.'], ['Yehuda', '<b>became</b> is an action.<br>He did it.'], 0, 'The Rav was calm. It makes sense: <b>became</b> links.', { c: ['Avrumi', '<b>calm</b> is the linking verb.<br>It comes last.'] }),
    T('The rebbe seemed glad.', ['seemed', 'glad'], TL, '<b>seemed</b> links the rebbe to <b>glad</b>.'),
    T('Dovid looked tired.', ['looked', 'tired'], TL, 'Dovid was tired. <b>looked</b> links to <b>tired</b>.'),
    B('The esrog looked fine.', 'Build it. Use the linking verb.', '<b>looked</b> links the esrog to <b>fine</b>.', ['finely', 'were'], { show: S('The esrog ___ fine. (look)') }),
    T('We are the Glen Avenue Crew.', ['are', 'Crew'], TL, '<b>are</b> links we to <b>the Crew</b>: it names us.'),
    P(LV, S('The bag felt light.'), ['felt', 'light', 'the bag'], 0, 'The bag was light. <b>felt</b> links.'),
    F(TA, ['am', 'became', 'wrote', 'is', 'drew'], ['am', 'became', 'is'], '<b>am, became, is</b> link. Wrote and drew are actions.'),
    P('Which word does the verb link to?', S('Mr. Gomez seemed puzzled.'), ['puzzled', 'Gomez', 'Mr.'], 0, '<b>puzzled</b> tells about Mr. Gomez.'),
    T('The silver box was heavy.', ['was', 'heavy'], TL, '<b>was</b> links the box to <b>heavy</b>.')
  ],
  done: { say: 'I can find a linking verb!', pic: '/pics/core-c45-b1-ch10.webp', alt: 'A boy shows a homemade wind alarm to Rabbi Feldman and the boys in a sukkah',
    made: 'The case notes', home: 'Say three things about your room. Use is, looks or seems.' }
});
