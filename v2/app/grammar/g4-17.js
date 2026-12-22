/* v2/app/grammar/g4-17.js: Grammar Level 4, Lesson 17: Linking verbs (GRAM.L04.16). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - A linking verb shows no action: it links the subject to a word that names it (Reb Shimon is a keeper) or tells
     about it (the sea was calm).
   - Linking verbs here: am, is, are, was, were. They match the subject (I am; one: is, was; many: are, were).
   - The same word can be a helper: an -ing verb after it means it helps (were eating, Lesson 16); no -ing, it links.
   Left out on purpose: seem, feel, look, become (they can be action verbs: he felt the rope); a place after is
   (was in the tower: not a name or a describing word); there is / there are. No sentence has the same linking word
   twice (a tap of two same words is unclear).
   Builds on: Level 4, Lesson 16: verbs that show an action going on.
   Engine: gr-unit.js. Story: Book B5, The Lighthouse (the stormy night, sunrise at the light). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var LINKT = 'Tap every linking verb.';
var DOES = 'What does the verb do here?';
var D3 = ['It links.', 'It helps an -ing verb.', 'It is an action.'];
var SORTL = 'Sort: what does the verb do?';
var B3L = ['It links', 'It helps -ing', 'It is an action'];
var LB = 'Build it. Add the linking verb.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-17', code: 'GRAM.L04.16',
  skill: 'I can find linking verbs.',
  builds: 'Level 4, Lesson 16: verbs that show an action going on',
  game: { game: 'switch-yard', skill: 'GRAM.L04.16' },
  alt: { 'The sky was pink.': ['The sky was orange.'] },
  photos: [['/pics/core-c45-b5-cover.webp', 'A lighthouse on iron legs in a stormy bay at night'], ['/pics/core-c45-b5-ch7.webp', 'Reb Shimon davens at sunrise while the boys sleep on the floor'], ['/pics/core-c45-b5-ch4.webp', 'The Shabbos meal and zemiros in the lighthouse']],
  hook: { label: 'A link', title: 'Verbs that <em>link</em>',
    pic: '/pics/core-c45-b5-cover.webp', alt: 'A lighthouse on iron legs in a stormy bay at night',
    pair: [{ text: 'The night <b>was</b> stormy.' }, { text: 'The waves <b>were</b> crashing.' }], point: '<b>Was</b> links the night to stormy. <b>Were</b> helps crashing.',
    lines: ['The night <b>was</b> stormy.', 'The waves <b>were</b> crashing.', 'Today: verbs that <b>link</b>.'] },
  hookb: P('What does was do here?', '<b>The night was stormy.</b>', ['It is an action you can see.', 'It helps an -ing verb.', 'It links night to stormy.'], 2, 'No action and no -ing verb: <b>was</b> links the night to <b>stormy</b>.', { keep: true, pay: 'It links!' }),
  warm: [
    T('The boys were watching the light.', ['were', 'watching'], 'Tap every word of the verb.', 'The verb: <b>were watching</b>.'),
    P('Which verb fits?', '<b>Yesterday, Cody ___ a fish.</b>', ['catches', 'caught', 'will catch'], 1, 'Yesterday: the past. Catch becomes <b>caught</b>.')
  ],
  teach: [
    { label: 'a link', title: 'A <em>linking verb</em> joins two parts.', text: 'Reb Shimon is a lighthouse keeper.',
      steps: [['<b>Is</b> shows no action.', [2], 'hA'], ['It links <b>Reb Shimon</b> to what he is.', [0, 1], 'hB'], ['He is a <b>lighthouse keeper</b>.', [4, 5], 'hD']],
      end: 'A linking verb tells what the subject is.' },
    { label: 'how it is', title: 'It can link to a <em>describing word</em>.', text: 'The sea was calm and gray.',
      steps: [['<b>Was</b> links the sea to how it was.', [2], 'hA'], ['The sea was <b>calm</b> and <b>gray</b>.', [3, 5], 'hD'], ['Linking verbs: am, is, are, was, were.', []]],
      end: 'Am, is, are, was and were can link.' },
    { label: 'link or helper', title: 'Linking verb, or <em>helper</em>?', text: 'The boys were hungry. They were eating.',
      steps: [['<b>Were hungry</b>: were links them to hungry.', [2, 3], 'hB'], ['<b>Were eating</b>: were helps an -ing verb.', [6, 7], 'hA'], ['An -ing verb after it? Then it helps.', []]],
      end: 'No -ing verb after it? Then it links.' }
  ],
  we: [
    T('The lamp was bright, and the boys were happy.', ['was', 'were'], LINKT, '<b>Was</b> links the lamp to bright. <b>Were</b> links the boys to happy.', { hint: 'Which words show no action?' }),
    P('Which word tells about Cody?', '<b>Cody is brave.</b>', ['is', 'Cody', 'brave'], 2, '<b>Is</b> links Cody to <b>brave</b>.', { hint: 'What is Cody?' }),
    So(SORTL, B3L, [['The sea was calm.', 0], ['The boys were rowing.', 1], ['Cody rowed the boat.', 2], ['I am tired.', 0]], 'Links: <b>was calm, am tired</b>. Helps: <b>were rowing</b>. Action: <b>rowed</b>.', { hint: 'Is there an -ing verb after it?' }),
    W('Who is right?', '<b>The boys were tired.</b>', ['Binyamin', 'Were links boys to tired.'], ['Dovid', 'Were helps an action.'], 0, 'No -ing verb after it: <b>were</b> links the boys to <b>tired</b>.', { c: ['Yehuda', 'Tired is the action.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: find the linking verbs', 'Level 2: link, help, or action?', 'Level 3: build it with a link'],
  L1: [
    T('The night was dark, and the boys were cold.', ['was', 'were'], LINKT, 'Links: <b>was</b> dark, <b>were</b> cold.'),
    T('I am hungry, and you are tired.', ['am', 'are'], LINKT, 'Links: <b>am</b> hungry, <b>are</b> tired.'),
    T('The boat was small, and the waves were big.', ['was', 'were'], LINKT, 'Links: <b>was</b> small, <b>were</b> big.'),
    T('Cody is a fisherman, and we are his guests.', ['is', 'are'], LINKT, 'Links: <b>is</b> a fisherman, <b>are</b> his guests.'),
    T('The bell was loud, and the boys were happy.', ['was', 'were'], LINKT, 'Links: <b>was</b> loud, <b>were</b> happy.'),
    T('I am ready, and the crew is ready too.', ['am', 'is'], LINKT, 'Links: <b>am</b> ready, <b>is</b> ready.')
  ],
  L2: [
    So(SORTL, B3L, [['The lamp is bright.', 0], ['The lamp is turning.', 1], ['Reb Shimon lit the lamp.', 2], ['We were sleepy.', 0]], 'Links: <b>is bright, were sleepy</b>. Helps: <b>is turning</b>. Action: <b>lit</b>.'),
    P(DOES, '<b>The keeper is busy.</b>', D3, 0, 'No -ing verb after it: <b>is</b> links him to busy.', { keep: true }),
    P(DOES, '<b>The keeper is climbing.</b>', D3, 1, 'An -ing verb after it: <b>is</b> helps <b>climbing</b>.', { keep: true }),
    P(DOES, '<b>The keeper climbed.</b>', D3, 2, '<b>Climbed</b> is an action. No helper.', { keep: true }),
    So(SORTL, B3L, [['Cody was cold.', 0], ['Cody was shivering.', 1], ['Cody shook.', 2], ['The boys are brave.', 0]], 'Links: <b>was cold, are brave</b>. Helps: <b>was shivering</b>. Action: <b>shook</b>.'),
    P('Which word tells about the lighthouse?', '<b>The lighthouse was old.</b>', ['lighthouse', 'old', 'was'], 1, '<b>Was</b> links the lighthouse to <b>old</b>.')
  ],
  L3: [
    B('The waves were huge.', LB, 'Many waves, before: <b>were</b>.', ['was', 'is'], { show: S('(before) The waves ___ huge.') }),
    B('I am a good sailor.', LB, 'With I, now: <b>am</b>.', ['is', 'are'], { show: S('(now) I ___ a good sailor.') }),
    B('Reb Shimon is a kind man.', LB, 'One man, now: <b>is</b>.', ['are', 'am'], { show: S('(now) Reb Shimon ___ a kind man.') }),
    B('The boys are proud.', LB, 'Many boys, now: <b>are</b>.', ['is', 'was'], { show: S('(now) The boys ___ proud.') }),
    B('The fog was thick.', LB, 'One fog, before: <b>was</b>.', ['were', 'are'], { show: S('(before) The fog ___ thick.') }),
    B('We were safe.', LB, 'We, before: <b>were</b>.', ['was', 'is'], { show: S('(before) We ___ safe.') })
  ],
  big: { label: 'Fix the postcard', pic: '/pics/core-c45-b5-ch7.webp', alt: 'Reb Shimon davens at sunrise while the boys sleep on the floor',
    lines: ['<b>Nosson\'s postcard home:</b>', 'The lighthouse are old. Reb Shimon is kind. The boys was sleepy. The sea were calm at sunrise.'],
    steps: [
      T('The lighthouse are old. Reb Shimon is kind. The boys was sleepy. The sea were calm at sunrise.', ['are', 'was', 'were'], 'Tap the 3 linking verbs that are wrong.', '<b>The lighthouse is</b>. <b>The boys were</b>. <b>The sea was</b>. <b>Reb Shimon is</b> is right.', { pay: 'All three!' }),
      B('The lighthouse is old.', 'Fix it. One lighthouse: is.', 'One lighthouse: <b>is</b>.', ['are'], { from: 'The lighthouse are old.', to: 'The lighthouse is old.' }),
      B('The boys were sleepy.', 'Fix it. Many boys: were.', 'Many boys: <b>were</b>.', ['was'], { from: 'The boys was sleepy.', to: 'The boys were sleepy.' }),
      B('The sea was calm at sunrise.', 'Fix it. One sea: was.', 'One sea: <b>was</b>.', ['were'], { from: 'The sea were calm at sunrise.', to: 'The sea was calm at sunrise.' }),
      B('The sky was pink.', 'Add a line. How was the sky?', 'One sky, before: <b>was</b>.', ['were', 'orange'], { to: '*', show: S('(before) The sky ___ pink or orange.') })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>The lamp were bright.</b>',
    opts: ['One lamp: it should be was.', 'It should be the lamps bright.', 'Nothing is wrong with it.'], right: 0,
    why: 'One lamp: <b>The lamp was bright.</b>', pay: 'Was!',
    fix: B('The lamp was bright.', 'Fix it. Build it.', 'One lamp: <b>was</b>.', ['were']) },
  mixed: [
    P('Which verb fits?', '<b>Right now, the boys ___ the net.</b>', ['is pulling', 'are pulling', 'was pulling'], 1, 'Now, many boys: <b>are pulling</b>.'),
    P('Which is the main verb?', '<b>Cody has cleaned the deck.</b>', ['has', 'deck', 'cleaned'], 2, '<b>Cleaned</b> tells the action. <b>Has</b> helps.'),
    P('Which verb fits?', '<b>The crew ___ the boat.</b>', ['ties', 'tie', 'tying'], 0, 'A crew is one group: <b>ties</b>.')
  ],
  check: [
    T('The wind was strong, and the boys were brave.', ['was', 'were'], LINKT, 'Links: <b>was</b> strong, <b>were</b> brave.'),
    P(DOES, '<b>Reb Shimon is tired.</b>', D3, 0, 'No -ing verb after it: <b>is</b> links.', { keep: true }),
    So(SORTL, B3L, [['The boat was fast.', 0], ['The boat was rocking.', 1], ['The boat rocked.', 2], ['I am cold.', 0]], 'Links: <b>was fast, am cold</b>. Helps: <b>was rocking</b>. Action: <b>rocked</b>.'),
    B('The waves were tall.', LB, 'Many waves, before: <b>were</b>.', ['was', 'is'], { show: S('(before) The waves ___ tall.') }),
    W('Who is right?', '<b>Cody is a fisherman.</b>', ['Avrumi', 'Is helps an action.'], ['Binyamin', 'Is links Cody to fisherman.'], 1, '<b>Is</b> links Cody to what he is: <b>a fisherman</b>.', { c: ['Dovid', 'Fisherman is the action.'] }),
    P('Which word tells about the ocean?', '<b>The ocean was gray.</b>', ['gray', 'was', 'ocean'], 0, '<b>Was</b> links the ocean to <b>gray</b>.'),
    T('I am tired, and the crew is hungry.', ['am', 'is'], LINKT, 'Links: <b>am</b> tired, <b>is</b> hungry.'),
    P(DOES, '<b>The boys were singing.</b>', D3, 1, 'An -ing verb after it: <b>were</b> helps <b>singing</b>.', { keep: true }),
    P(DOES, '<b>The boys sang.</b>', D3, 2, '<b>Sang</b> is an action.', { keep: true }),
    B('I am a good sailor.', LB, 'With I: <b>am</b>.', ['is', 'are'], { show: S('(now) I ___ a good sailor.') }),
    W('Who is right?', '<b>The lamp was bright.</b>', ['Yehuda', 'Was links lamp to bright.'], ['Tzvi Hirsch', 'Bright is the action.'], 0, 'No action here: <b>was</b> links the lamp to <b>bright</b>.', { c: ['Avrumi', 'Was helps an -ing verb.'] }),
    B('Reb Shimon is a kind man.', LB, 'One man, now: <b>is</b>.', ['are', 'were'], { show: S('(now) Reb Shimon ___ a kind man.') })
  ],
  done: { say: 'I can find linking verbs!', pic: '/pics/core-c45-b5-ch4.webp', alt: 'The Shabbos meal and zemiros in the lighthouse',
    made: 'Nosson\'s postcard, fixed', home: 'Say two things about your home with is and are.' }
});
