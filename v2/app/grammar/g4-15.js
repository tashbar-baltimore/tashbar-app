/* v2/app/grammar/g4-15.js: Grammar Level 4, Lesson 15: Main verbs and helping verbs (GRAM.L04.14). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - Two verbs can work together: the main verb tells the action; the helping verb comes before it and helps.
   - Helpers: has, have, had, is, are, was, were, will, can.
   - A word can sit between them (not): it is not a verb.
   - The helper matches the subject (Zeidy has, the boys have; Yehuda is, the boys are), as in Lesson 14.
   Left out on purpose: is, was, has alone (then it is the main verb or a linking verb, Lesson 16): every helper he
   meets has a main verb after it, and no card shows a helper alone. Never a sort of single words (has can be a main
   verb). Builds on: Level 4, Lessons 12 to 14: action verbs, tenses, agreement.
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (Zeidy has kept the box; the crew will find the shul). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var HELP = 'Tap the helping verb.';
var BOTH = 'Tap the helping verb and the main verb.';
var MAIN = 'Which is the main verb?';
var WHELP = 'Which is the helping verb?';
var ADDH = 'Build it. Add the helping verb.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Tomorrow we will visit the shul.":["We will visit the shul tomorrow."],"Yesterday the boys were climbing the stairs.":["The boys were climbing the stairs yesterday."],"We will tell Zeidy soon.":["Soon we will tell Zeidy."]},
  id: 'gr-g4-15', code: 'GRAM.L04.14',
  skill: 'I can find the helping verb and the main verb.',
  builds: 'Level 4, Lessons 12 to 14: action verbs, tenses and agreement',
  game: { game: 'switch-yard', skill: 'GRAM.L04.14' },
  alt: { 'We have kept the key safe.': ['We had kept the key safe.'] },
  photos: [['/pics/core-c45-b4-ch5-box.webp', 'After Havdalah, Zeidy gives the box back to Yehuda'], ['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night'], ['/pics/core-c45-b4-cover.webp', 'In the attic, Yehuda points to the star on the old map as Zeidy thinks']],
  hook: { label: 'Two verbs', title: 'Verbs that <em>help</em>',
    pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives the box back to Yehuda',
    pair: [{ text: 'Zeidy <b>kept</b> the box.' }, { text: 'Zeidy <b>has kept</b> the box for years.' }], point: '<b>Kept</b> is the main verb. <b>Has</b> helps it.',
    lines: ['Zeidy <b>has kept</b> the box for years.', '<b>Kept</b> is the main verb. <b>Has</b> helps it.', 'Today: find the <b>helper</b> and the <b>main verb</b>.'] },
  hookb: P('Which word helps the main verb?', '<b>Zeidy has kept the box for years.</b>', ['kept', 'box', 'has'], 2, '<b>Has</b> helps. <b>Kept</b> tells the action.', { pay: 'Has!' }),
  warm: [
    P('When does it happen?', '<b>Avrumi will draw a map.</b>', ['Past', 'Present', 'Future'], 2, '<b>Will draw</b>: not yet. Future.', { keep: true }),
    T('Nosson remembered the date and smiled.', ['remembered', 'smiled'], 'Tap every action verb.', 'Inside: <b>remembered</b>. You can see: <b>smiled</b>.')
  ],
  teach: [
    { label: 'two verbs', title: 'Sometimes <em>two verbs</em> work together.', text: 'Yehuda was holding the key.',
      steps: [['<b>Holding</b> tells the action. It is the <b>main verb</b>.', [2], 'hD'], ['<b>Was</b> helps it. It is the <b>helping verb</b>.', [1], 'hA'], ['The helper comes first.', [1, 2], 'hB']],
      end: 'Helping verb first, then the main verb.' },
    { label: 'the helpers', title: 'Know the <em>helpers</em>.', text: 'The boys have found the street.',
      steps: [['<b>Have</b> helps. <b>Found</b> is the action.', [2, 3], 'hD'], ['Helpers: has, have, had, is, are, was, were.', []], ['<b>Will</b> and <b>can</b> help too.', []]],
      end: 'A helper always has a main verb after it.' },
    { label: 'a word between', title: 'A word can sit <em>between</em> them.', text: 'Zeidy has not opened the box.',
      steps: [['<b>Has</b> is the helper.', [1], 'hA'], ['<b>Not</b> sits between. It is not a verb.', [2], 'hB'], ['<b>Opened</b> is the main verb.', [3], 'hD']],
      end: 'Skip not. Find the helper and the main verb.' }
  ],
  we: [
    T('The boys were climbing the stairs.', ['were', 'climbing'], BOTH, 'Helper: <b>were</b>. Main verb: <b>climbing</b>.', { hint: 'Which word comes before the action?' }),
    P(MAIN, '<b>Avrumi has drawn a map.</b>', ['Avrumi', 'has', 'drawn'], 2, '<b>Drawn</b> tells the action. <b>Has</b> helps.', { hint: 'Which word tells the action?' }),
    B('Zeidy has kept the box.', ADDH, 'One person: <b>has</b>.', ['have', 'is'], { show: S('Zeidy ___ kept the box. (has or have)'), hint: 'Zeidy is one person.' }),
    W('Who is right?', '<b>The crew will visit the shul.</b> Which is the main verb?', ['Avrumi', 'visit'], ['Dovid', 'will'], 0, '<b>Will</b> helps. <b>Visit</b> is the action.', { c: ['Yehuda', 'shul'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: find the helper', 'Level 2: helper or main verb?', 'Level 3: add the helper'],
  L1: [
    T('Nosson is reading the map.', ['is', 'reading'], BOTH, 'Helper: <b>is</b>. Main verb: <b>reading</b>.'),
    T('The boys have looked everywhere.', ['have', 'looked'], BOTH, 'Helper: <b>have</b>. Main verb: <b>looked</b>.'),
    T('Dovid can fix the lamp.', ['can', 'fix'], BOTH, 'Helper: <b>can</b>. Main verb: <b>fix</b>.'),
    T('We will find the shul.', ['will', 'find'], BOTH, 'Helper: <b>will</b>. Main verb: <b>find</b>.'),
    T('Avrumi had packed a flashlight.', ['had', 'packed'], BOTH, 'Helper: <b>had</b>. Main verb: <b>packed</b>.'),
    T('The archivists are helping us.', ['are', 'helping'], BOTH, 'Helper: <b>are</b>. Main verb: <b>helping</b>.')
  ],
  L2: [
    P(MAIN, '<b>Yehuda has found a clue.</b>', ['found', 'has', 'Yehuda'], 0, '<b>Found</b> tells the action. <b>Has</b> helps.'),
    P(MAIN, '<b>The boys were waiting outside.</b>', ['waiting', 'were', 'outside'], 0, '<b>Waiting</b> tells the action. <b>Were</b> helps.'),
    P(MAIN, '<b>Zeidy will show us the shul.</b>', ['will', 'shul', 'show'], 2, '<b>Show</b> tells the action. <b>Will</b> helps.'),
    P(MAIN, '<b>Nosson had not seen the harbor.</b>', ['not', 'seen', 'harbor'], 1, '<b>Seen</b> tells the action. <b>Not</b> is not a verb.'),
    P(WHELP, '<b>Avrumi is drawing the streets.</b>', ['drawing', 'is', 'streets'], 1, '<b>Is</b> helps. <b>Drawing</b> is the main verb.'),
    P(WHELP, '<b>The crew has checked the docks.</b>', ['checked', 'docks', 'has'], 2, '<b>Has</b> helps. <b>Checked</b> is the main verb.')
  ],
  L3: [
    B('The boys have found the key.', ADDH, 'Many boys: <b>have</b>.', ['has', 'is'], { show: S('The boys ___ found the key. (has or have)') }),
    B('Zeidy has kept the old map.', ADDH, 'One person: <b>has</b>.', ['have', 'are'], { show: S('Zeidy ___ kept the old map. (has or have)') }),
    B('Tomorrow we will visit the shul.', ADDH, 'Tomorrow: the future. <b>Will</b>.', ['was', 'had'], { show: S('Tomorrow we ___ visit the shul.') }),
    B('Yehuda is reading the note.', ADDH, 'One boy, now: <b>is</b>.', ['are', 'were'], { show: S('Yehuda ___ reading the note. (is or are)') }),
    B('Yesterday the boys were climbing the stairs.', ADDH, 'Many boys, in the past: <b>were</b>.', ['was', 'is'], { show: S('Yesterday the boys ___ climbing the stairs. (was or were)') }),
    B('Last night Nosson was holding the lamp.', ADDH, 'One boy, in the past: <b>was</b>.', ['were', 'are'], { show: S('Last night Nosson ___ holding the lamp. (was or were)') })
  ],
  big: { label: 'Check the notes', pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    lines: ['<b>Yehuda\'s notes:</b>', 'We has found the street. The crew is looking for the shul. We will tells Zeidy soon. Zeidy have waited so long.'],
    steps: [
      T('We has found the street. The crew is looking for the shul. We will tells Zeidy soon. Zeidy have waited so long.', ['has', 'is', 'will', 'have'], 'Tap the 4 helping verbs.', 'Helpers: <b>has, is, will, have</b>. Two of them do not match yet.', { pay: 'All four helpers!' }),
      B('We have found the street.', 'Fix it. We goes with have.', 'With <b>we</b>, use <b>have</b>.', ['has'], { from: 'We has found the street.', to: 'We have found the street.' }),
      B('We will tell Zeidy soon.', 'Fix it. After will, no -s.', 'After <b>will</b>, the main verb has no -s: <b>will tell</b>.', ['tells'], { from: 'We will tells Zeidy soon.', to: 'We will tell Zeidy soon.' }),
      B('Zeidy has waited so long.', 'Fix it. Zeidy goes with has.', 'One person: <b>has waited</b>.', ['have'], { from: 'Zeidy have waited so long.', to: 'Zeidy has waited so long.' }),
      B('We have kept the key safe.', 'Add a line with a helping verb.', 'We: <b>have kept</b> (or <b>had kept</b>).', ['has', 'had'], { to: '*', show: S('We ___ kept the key safe.') })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>In "Zeidy has kept the box," the main verb is has.</b>',
    opts: ['Has is the helper. The main verb is kept.', 'The main verb is box.', 'Nothing is wrong with it.'], right: 0,
    why: '<b>Has</b> helps. <b>Kept</b> tells the action.', pay: 'Kept!',
    fix: T('Zeidy has kept the box.', ['has', 'kept'], BOTH, '<b>Kept</b> tells the action. <b>Has</b> helps.') },
  mixed: [
    P('Which verb fits?', '<b>Avrumi ___ the streets.</b>', ['draws', 'draw', 'drawes'], 0, 'One boy: <b>draws</b>.'),
    P('Which verb fits?', '<b>Last night, we ___ the key.</b>', ['find', 'found', 'will find'], 1, 'Last night: the past. <b>Found</b>.'),
    P('Which word is the action verb?', '<b>Binyamin wondered about the shul.</b>', ['Binyamin', 'shul', 'wondered'], 2, 'He did it in his mind: <b>wondered</b>.')
  ],
  check: [
    T('Yehuda is opening the box.', ['is', 'opening'], BOTH, 'Helper: <b>is</b>. Main verb: <b>opening</b>.'),
    P(MAIN, '<b>The boys have studied the newspaper.</b>', ['newspaper', 'have', 'studied'], 2, '<b>Studied</b> tells the action.'),
    B('Nosson has found the date.', ADDH, 'One boy: <b>has</b>.', ['have', 'are'], { show: S('Nosson ___ found the date. (has or have)') }),
    W('Who is right?', '<b>Dovid can fix it.</b> Which is the helper?', ['Binyamin', 'can'], ['Tzvi Hirsch', 'fix'], 0, '<b>Can</b> helps. <b>Fix</b> is the main verb.', { c: ['Yehuda', 'it'] }),
    T('We had waited all day.', ['had', 'waited'], BOTH, 'Helper: <b>had</b>. Main verb: <b>waited</b>.'),
    P(WHELP, '<b>Zeidy was singing softly.</b>', ['singing', 'was', 'softly'], 1, '<b>Was</b> helps. <b>Singing</b> is the main verb.'),
    T('The crew will check the docks.', ['will', 'check'], BOTH, 'Helper: <b>will</b>. Main verb: <b>check</b>.'),
    P(MAIN, '<b>Avrumi has not finished the notebook.</b>', ['finished', 'not', 'notebook'], 0, '<b>Finished</b> tells the action. <b>Not</b> is not a verb.'),
    B('The boys are reading the paper.', ADDH, 'Many boys, now: <b>are</b>.', ['is', 'was'], { show: S('The boys ___ reading the paper. (is or are)') }),
    W('Who is right?', '<b>The boys were laughing.</b> Which is the main verb?', ['Yehuda', 'were'], ['Avrumi', 'laughing'], 1, '<b>Laughing</b> tells the action. <b>Were</b> helps.', { c: ['Dovid', 'boys'] }),
    T('Dovid can carry the lamp.', ['can', 'carry'], BOTH, 'Helper: <b>can</b>. Main verb: <b>carry</b>.'),
    P(WHELP, '<b>The archivist had opened the book.</b>', ['opened', 'had', 'book'], 1, '<b>Had</b> helps. <b>Opened</b> is the main verb.')
  ],
  done: { say: 'I can find both verbs!', pic: '/pics/core-c45-b4-cover.webp', alt: 'In the attic, Yehuda points to the star on the old map as Zeidy thinks',
    made: 'Yehuda\'s notes, checked', home: 'Say two sentences with will. Name the main verb.' }
});
