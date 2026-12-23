/* v2/app/grammar/g5-8.js: Grammar Level 5, Lesson 8: Punctuation in compound sentences (MECH.L05.02). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lessons 9-10 (the book's review lesson goes to the game). Our own sentences.
   One step past Lessons 6-7 (joining sentences, fixing run-ons): here he decides for every and, but or or whether a
   comma goes before it, and puts it in the right place.
   The rules taught (each checked against sentences that could break them):
   - Two whole sentences joined by and, but or or: a comma goes right before the joining word.
   - One subject with two verbs (Zeidy opened the box and smiled.): no comma.
   - Two subjects with one verb (Zeidy and Nosson taped the key.): no comma.
   - The test: cover the joining word; if both sides are whole sentences, use the comma.
   Break cases kept out: short pairs where the comma may be left out (Zeidy read and we sat): every compound sentence
   asked here is long enough that the comma is expected; lists of three (the last comma is right both ways); "then".
   Two-right test: every "Which one is punctuated right?" has one right line (the others put the comma in the wrong
   place or add one); every "Use a comma only if needed" build gives a comma tile and wants none; no compound sentence
   is ever offered without its comma as a right answer. Each of the three comma answers (yes / no: two verbs /
   no: two subjects) is right in practice and in the check; the place picks name words in the sentence.
   Who's right?: Tzvi Hirsch right in Together (after g5-7 Binyamin), Avrumi in the check (wrong in g5-6 and g5-7).
   Builds on: Level 5, Lesson 6: compound sentences. Engine: gr-unit.js.
   Story: Book B4, The Map in Zeidy's Attic (after Havdalah, the box; the key taped under it in the attic). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var NC = ['Needs a comma', 'No comma'];
var TA = 'Tap each word a comma goes after.';
var CQ = 'Does it need a comma?', CQO = ['Yes: two whole sentences.', 'No: one subject, two verbs.', 'No: two subjects, one verb.'];
var PR = 'Which one is punctuated right?', WG = 'Where does the comma go?', PUT = 'Build it. Put the comma where it goes.', ONLY = 'Build it. Use a comma only if needed.';
var RO = 'What is it?', ROO = ['a run-on', 'one whole sentence', 'a fragment'];
var JW = 'Which joining word fits the meaning?', JWO = ['and', 'but', 'or'];
var sp = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-8', code: 'MECH.L05.02', shufPicks: true,
  skill: 'I can put the comma in a compound sentence.',
  builds: 'Level 5, Lesson 6: compound sentences',
  game: { game: 'case', skill: 'MECH.L05.02' },
  notRight: {"Avrumi hid the key and locked the trunk.": "the ask is to fix this sentence as it is written, not to move its words"},   /* CHECK2 2026-12-23: orders tworight.js flags that the ask rules out */
  alt: { 'Yehuda and Avrumi carried the trunk.': ['Avrumi and Yehuda carried the trunk.'],
    'Yehuda and Avrumi closed the lid.': ['Avrumi and Yehuda closed the lid.'],
    'Binyamin and Yehuda carried the box down.': ['Yehuda and Binyamin carried the box down.'],
    'The key was gold, and the box was silver.': ['The box was silver, and the key was gold.'],
    'The key was under the box, and the box was in the trunk.': ['The box was in the trunk, and the key was under the box.'],
    'The trunk was old, but the lock still worked.': ['The lock still worked, but the trunk was old.'],
    'The map was old, but the ink was bright.': ['The ink was bright, but the map was old.'] },
  photos: [['/pics/core-c45-b4-ch5-box.webp', 'After Havdalah, Zeidy gives back the box'], ['/pics/core-c45-b4-ch6-tape.webp', 'Taping the key back under the box in the attic'], ['/pics/core-c45-b4-cover.webp', 'The Map in Zeidy\'s Attic']],
  hook: { label: 'One small mark', title: 'Where does the comma go?',
    pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    pair: [{ text: 'Zeidy opened the old box and the boys leaned in.' }, { text: 'Zeidy opened the old box<b>,</b> and the boys leaned in.' }], point: 'Two whole sentences joined by and need a comma.',
    lines: ['Zeidy opened the old box and the boys leaned in.', 'Zeidy opened the old box<b>,</b> and the boys leaned in.'] },
  hookb: P(PR, '', ['Zeidy opened the box, and the boys leaned in.', 'Zeidy opened the box and, the boys leaned in.', 'Zeidy, opened the box and the boys leaned in.'], 0, 'The comma goes right before <b>and</b>: <b>box, and</b>.', { pay: 'Right spot!' }),
  warm: [
    P(RO, '<b>We found the key under the box.</b>', ROO, 1, 'One subject, one predicate, a whole thought: <b>one whole sentence</b>.'),
    P(JW, '<b>The key was small, ___ it was very old.</b> (one more thing)', JWO, 0, 'One more thing: <b>and</b>.')
  ],
  teach: [
    { label: 'comma before the join', title: 'A comma before the joining word', text: 'Zeidy opened the box, and the boys leaned in.',
      steps: [['One whole sentence: <b>Zeidy opened the box</b>.', [0, 1, 2, 3], 'hA'],
        ['Another whole sentence: <b>the boys leaned in</b>.', [6, 7, 8, 9], 'hB'],
        ['The comma goes right before <b>and</b>.', [4, 5], 'hD']],
      end: 'Two whole sentences: put a comma before and, but or or.' },
    { label: 'one subject, two verbs', title: 'One subject: no comma', text: 'Zeidy opened the box and smiled.',
      steps: [['One subject: <b>Zeidy</b>.', [0], 'hA'],
        ['Two verbs: <b>opened</b> and <b>smiled</b>.', [1, 5], 'hB'],
        ['The part <b>and smiled</b> is not a whole sentence. No comma.', [4, 5], 'hD']],
      end: 'One subject with two verbs: no comma before and.' },
    { label: 'two subjects, one verb', title: 'Two subjects: no comma', text: 'Zeidy and Nosson taped the key.',
      steps: [['Two subjects: <b>Zeidy</b> and <b>Nosson</b>.', [0, 2], 'hA'],
        ['One verb: <b>taped</b>.', [3], 'hB'],
        ['No comma before this <b>and</b>.', [1], 'hD']],
      end: 'Two subjects with one verb: no comma.' },
    { label: 'the test', title: 'Cover the joining word.', text: 'Nosson found the tape, and Yehuda held the box.',
      steps: [['Cover <b>and</b>.', [5], 'hD'],
        ['Is each side whole? <b>Nosson found the tape.</b> Yes.', [0, 1, 2, 3], 'hA'],
        ['<b>Yehuda held the box.</b> Yes. Both are whole, so use the comma.', [6, 7, 8, 9], 'hB']],
      end: 'Both sides whole? Use a comma. One side not whole? No comma.' }
  ],
  we: [
    W('Who is right?', '<b>Nosson lifted the box and carried it upstairs.</b> Does it need a comma?', ['Binyamin', 'Yes<br>It has the word and.'], ['Tzvi Hirsch', 'No<br>One subject, two verbs.'], 1, 'Cover <b>and</b>: <b>carried it upstairs</b> is not whole. One subject, two verbs: <b>no comma</b>.', { c: ['Yehuda', 'Yes<br>It is a long sentence.'], hint: 'Cover and. Is each side whole?', pay: 'Tzvi Hirsch got it!' }),
    P(CQ, '<b>The attic was dark and the stairs were steep.</b>', CQO, 0, '<b>The attic was dark</b> and <b>the stairs were steep</b>: both whole. Comma before <b>and</b>.', { hint: 'Cover and. Is each side whole?' }),
    P(PR, '', ['Nosson held the light, and taped the key.', 'Nosson held the light and taped the key.', 'Nosson, held the light and taped the key.'], 1, 'One subject, two verbs: <b>no comma</b>.', { hint: 'Who taped the key?' }),
    B('The tape was old, but it still held.', PUT, 'Both sides are whole: <b>old, but</b>.', [','], { show: sp('The tape was old but it still held.'), hint: 'The comma goes right before but.' })
  ],
  levels: ['Level 1: comma or not?', 'Level 2: pick the right one', 'Level 3: build it right'],
  L1: [
    P(CQ, '<b>The rain stopped and the stars came out.</b>', CQO, 0, 'Both sides are whole: a comma before <b>and</b>.'),
    P(CQ, '<b>Yehuda climbed the ladder and opened the hatch.</b>', CQO, 1, 'One subject, two verbs: <b>no comma</b>.'),
    P(CQ, '<b>Avrumi and Binyamin swept the attic.</b>', CQO, 2, 'Two subjects, one verb: <b>no comma</b>.'),
    P(CQ, '<b>The trunk was heavy but the boys lifted it.</b>', CQO, 0, 'Both sides are whole: a comma before <b>but</b>.'),
    P(CQ, '<b>Zeidy read the note and laughed.</b>', CQO, 1, 'One subject, two verbs: <b>no comma</b>.'),
    T('The wind howled and the windows shook. Nosson held the lamp and Yehuda read the map.', ['howled', 'lamp'], 'Tap each word a comma goes after.', 'Two compound sentences: <b>howled, and</b> and <b>lamp, and</b>.'),
    So('Sort: does it need a comma?', NC, [['The bell rang and the boys ran in.', 0], ['The bell rang and woke Zeidy.', 1], ['Avrumi and Nosson ran in.', 1], ['The lamp was lit but the room was cold.', 0]], 'A comma when both sides are whole: <b>rang, and the boys ran in</b>; <b>lit, but the room was cold</b>. No comma for one subject with two verbs, or two subjects with one verb.', { hint: 'Cover the joining word. Is each side a whole sentence?' }),
    So('Sort: does it need a comma?', NC, [['Yehuda swept the floor and Tzvi washed the window.', 0], ['Yehuda swept the floor and washed the window.', 1], ['We can stay or we can go home.', 0], ['Zeidy and Abba carried the trunk.', 1]], 'A comma: <b>floor, and Tzvi washed</b>; <b>stay, or we can go</b>. No comma: one subject with two verbs, or two subjects with one verb.', { hint: 'Cover the joining word. Is each side a whole sentence?' })
  ],
  L2: [
    P(PR, '', ['The box was small, but the key was heavy.', 'The box was small but, the key was heavy.', 'The box, was small but the key was heavy.'], 0, 'The comma goes right before <b>but</b>.'),
    P(PR, '', ['Zeidy and Nosson, went up the stairs.', 'Zeidy, and Nosson went up the stairs.', 'Zeidy and Nosson went up the stairs.'], 2, 'Two subjects, one verb: <b>no comma</b>.'),
    P(PR, '', ['We can wait, or we can go up now.', 'We can wait or, we can go up now.', 'We can wait or we, can go up now.'], 0, 'The comma goes right before <b>or</b>.'),
    P(PR, '', ['Avrumi grabbed his coat, and ran out.', 'Avrumi grabbed his coat and ran out.', 'Avrumi, grabbed his coat and ran out.'], 1, 'One subject, two verbs: <b>no comma</b>.'),
    P(WG, '<b>Zeidy found the photo and Yehuda found the map.</b>', ['after photo', 'after Zeidy', 'after and'], 0, 'Right before <b>and</b>: <b>photo, and</b>.'),
    P(WG, '<b>The ink had faded but the date was clear.</b>', ['after ink', 'after faded', 'after but'], 1, 'Right before <b>but</b>: <b>faded, but</b>.'),
    T('The map was torn but Zeidy fixed it. Nosson found the key and opened the box. The box was empty and the boys were sad.', ['torn', 'empty'], TA, 'Two compound sentences: <b>torn, but</b> and <b>empty, and</b>. <b>Nosson found the key and opened the box</b> has one subject: no comma.', { mark: 'find', hint: 'A comma only when both sides are whole sentences.' }),
    T('Avrumi and Binyamin climbed up. The attic was dark and the floor creaked. We could go back or we could look around.', ['dark', 'back'], TA, 'Two compound sentences: <b>dark, and</b> and <b>back, or</b>. <b>Avrumi and Binyamin climbed up</b> has two subjects and one verb: no comma.', { mark: 'find', hint: 'A comma only when both sides are whole sentences.' }),
    T('Zeidy opened the trunk and smiled. The photo was old but the faces were clear. Yehuda held the lamp and Tzvi read the date.', ['old', 'lamp'], TA, 'Two compound sentences: <b>old, but</b> and <b>lamp, and</b>. <b>Zeidy opened the trunk and smiled</b> has one subject: no comma.', { mark: 'find', hint: 'A comma only when both sides are whole sentences.' })
  ],
  L3: [
    B('The key was gold, and the box was silver.', PUT, 'Both sides are whole: <b>gold, and</b>.', [','], { show: sp('The key was gold and the box was silver.') }),
    B('Nosson found the key and taped it back.', ONLY, 'One subject, two verbs: <b>no comma</b>.', [','], { show: sp('Nosson found the key and taped it back.') }),
    B('Yehuda and Avrumi carried the trunk.', ONLY, 'Two subjects, one verb: <b>no comma</b>.', [','], { show: sp('Yehuda and Avrumi carried the trunk.') }),
    B('Zeidy smiled at us, but he said nothing.', PUT, 'Both sides are whole: <b>us, but</b>.', [','], { show: sp('Zeidy smiled at us but he said nothing.') }),
    P(CQ, '<b>We looked in the trunk but the map was gone.</b>', CQO, 0, 'Both sides are whole: a comma before <b>but</b>.')
  ],
  big: { label: 'Punctuate the attic note', pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Taping the key back under the box in the attic',
    lines: ['<b>Zeidy\'s note in the attic:</b>', 'The key was under the box and the box was in the trunk. Nosson found the key, and taped it back. The trunk was old but the lock still worked. Yehuda, and Avrumi closed the lid.'],
    steps: [
      F('Tap the 2 lines that need a comma.', ['The key was under the box and the box was in the trunk.', 'Nosson found the key and taped it back.', 'The trunk was old but the lock still worked.', 'Yehuda and Avrumi closed the lid.'], ['The key was under the box and the box was in the trunk.', 'The trunk was old but the lock still worked.'], 'Two whole sentences each: <b>box, and</b> and <b>old, but</b>.', { pay: 'Found them!' }),
      B('The key was under the box, and the box was in the trunk.', 'Put the comma where it goes.', 'Both sides are whole: <b>box, and</b>.', [','], { from: 'The key was under the box and the box was in the trunk.', to: 'The key was under the box, and the box was in the trunk.' }),
      B('The trunk was old, but the lock still worked.', 'Put the comma where it goes.', 'Both sides are whole: <b>old, but</b>.', [','], { from: 'The trunk was old but the lock still worked.', to: 'The trunk was old, but the lock still worked.' }),
      B('Nosson found the key and taped it back.', 'Use a comma only if needed.', 'One subject, two verbs: <b>no comma</b>.', [','], { from: 'Nosson found the key, and taped it back.', to: 'Nosson found the key and taped it back.' }),
      B('Yehuda and Avrumi closed the lid.', 'Use a comma only if needed.', 'Two subjects, one verb: <b>no comma</b>.', [','], { from: 'Yehuda, and Avrumi closed the lid.', to: 'Yehuda and Avrumi closed the lid.' })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Avrumi locked the trunk, and hid the key.</b>',
    opts: ['Take out the comma. One subject, two verbs.', 'Add another comma after key.', 'Nothing. It is right.'], right: 0,
    why: 'Only Avrumi does both: one subject, two verbs. <b>No comma</b>.', pay: 'No comma!',
    fix: B('Avrumi locked the trunk and hid the key.', 'Fix it. Build it.', 'One subject, two verbs: <b>no comma</b>.', [',']) },
  mixed: [
    P(RO, '<b>The lid was stuck we pulled hard.</b>', ROO, 0, 'Two whole sentences with no stop: a <b>run-on</b>.'),
    P(RO, '<b>Under the heavy lid.</b>', ROO, 2, 'No subject and no verb: a <b>fragment</b>.'),
    P(JW, '<b>Should we tell Zeidy, ___ should we keep it a surprise?</b> (a choice)', JWO, 2, 'One or the other: <b>or</b>.'),
    P(JW, '<b>The key was small, ___ it opened the big trunk.</b> (the other way)', JWO, 1, 'Small, and still it opened a big trunk: <b>but</b>.'),
    P(CQ, '<b>The stairs creaked and the boys froze.</b>', CQO, 0, 'Both sides are whole: a comma before <b>and</b>.'),
    P('What is compound here?', '<b>Nosson read the note and smiled.</b>', ['the subject', 'the predicate', 'nothing'], 1, 'One subject, two verbs: a compound <b>predicate</b>.')
  ],
  check: [
    P(CQ, '<b>The snow fell and the street turned white.</b>', CQO, 0, 'Both sides are whole: a comma before <b>and</b>.'),
    P(CQ, '<b>Binyamin opened the door and looked out.</b>', CQO, 1, 'One subject, two verbs: <b>no comma</b>.'),
    P(CQ, '<b>Yehuda and Tzvi Hirsch shoveled the steps.</b>', CQO, 2, 'Two subjects, one verb: <b>no comma</b>.'),
    P(CQ, '<b>The box was empty but the note was there.</b>', CQO, 0, 'Both sides are whole: a comma before <b>but</b>.'),
    P(PR, '', ['Avrumi found a coin and, showed Zeidy.', 'Avrumi found a coin and showed Zeidy.', 'Avrumi found a coin, and showed Zeidy.'], 1, 'One subject, two verbs: <b>no comma</b>.'),
    P(PR, '', ['The trunk was locked but, we had the key.', 'The trunk, was locked but we had the key.', 'The trunk was locked, but we had the key.'], 2, 'The comma goes right before <b>but</b>.'),
    P(WG, '<b>We can read now or we can wait until morning.</b>', ['after read', 'after now', 'after or'], 1, 'Right before <b>or</b>: <b>now, or</b>.'),
    T('The light went out and the attic was dark. Avrumi found the switch and the bulb came on.', ['out', 'switch'], 'Tap each word a comma goes after.', 'Two compound sentences: <b>out, and</b> and <b>switch, and</b>.'),
    B('The map was old, but the ink was bright.', PUT, 'Both sides are whole: <b>old, but</b>.', [','], { show: sp('The map was old but the ink was bright.') }),
    B('Binyamin and Yehuda carried the box down.', ONLY, 'Two subjects, one verb: <b>no comma</b>.', [','], { show: sp('Binyamin and Yehuda carried the box down.') }),
    W('Who is right?', '<b>Zeidy closed the trunk and the boys went home.</b> Does it need a comma?', ['Avrumi', 'Yes, after trunk<br>Both sides are whole sentences.'], ['Binyamin', 'No<br>And never gets a comma.'], 0, 'Cover <b>and</b>: <b>Zeidy closed the trunk</b> and <b>the boys went home</b> are both whole. <b>trunk, and</b>.', { c: ['Tzvi Hirsch', 'Yes, after Zeidy<br>A name needs a comma.'] }),
    So('Sort: does it need a comma?', NC, [['The snow stopped and the sun came out.', 0], ['Binyamin and Yehuda built a snowman.', 1], ['Avrumi put on his boots and ran out.', 1], ['It was cold but we stayed outside.', 0]], 'A comma: <b>stopped, and the sun</b>; <b>cold, but we stayed</b>. No comma: two subjects with one verb, or one subject with two verbs.')
  ],
  done: { say: 'I can put the comma in its place!', pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Taping the key back under the box in the attic',
    made: 'Zeidy\'s attic note, punctuated', home: 'Say a sentence with two whole parts. Where does the comma go?' }
});
