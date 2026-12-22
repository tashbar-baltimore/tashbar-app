/* v2/app/grammar/g5-5.js: Grammar Level 5, Lesson 5: Commas (MECH.L05.01). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 5. Our own sentences (her rule).
   One step past Level 4 (Lesson 36: after yes, no or well; a name at the start or the end; lists): here a name in the
   MIDDLE takes a comma on each side, a tag question (isn't it?) takes a comma before it, and wow and oh act like yes.
   The rules taught (each checked against sentences that could break them):
   - Talking to someone by name in the middle of a sentence: a comma on each side (Thank you, Reb Shimon, for the soup.).
     A name that is the doer (Reb Shimon cooked) gets no comma; every item that names a person says who is talking to whom.
   - A tag question at the end (isn't it, didn't you, won't we): a comma before it.
   - Wow or oh at the start, said lightly: a comma after it (Wow, the light is bright.). "Wow!" as its own sentence is
     right too, so no item offers Wow! as a wrong choice and no build has a ! tile.
   Two-right test: a sentence with a name in the middle can also be said with the name at the start or the end, so every
   such build lists those orders in alt; no list items (the last comma is right both ways); no "after a short opening"
   items (a short opening may go without a comma).
   Builds on: Level 5, Lesson 4: compound subjects and predicates (and Level 4, Lesson 36: commas).
   Engine: gr-unit.js. Story: Book B5, the lighthouse (Reb Shimon). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var CA = 'Tap the 2 words a comma goes after.';
var SAYS = function (t) { return '<p>' + t + '</p>'; };
var CR = 'Which one has the commas right?';
GRU({
  id: 'gr-g5-5', code: 'MECH.L05.01',
  skill: 'I can use commas with names, tag questions, wow and oh.',
  builds: 'Level 5, Lesson 4: compound subjects and predicates',
  game: { game: 'case', skill: 'MECH.L05.01' },
  alt: { 'Thank you, Reb Shimon, for a great Shabbos.': ['Reb Shimon, thank you for a great Shabbos.', 'Thank you for a great Shabbos, Reb Shimon.'],
    'Thank you, Captain Turner, for the ride.': ['Captain Turner, thank you for the ride.', 'Thank you for the ride, Captain Turner.'],
    'Please, Dovid, hold the light.': ['Dovid, please hold the light.', 'Please hold the light, Dovid.'],
    'Look, Avrumi, at the stars.': ['Avrumi, look at the stars.', 'Look at the stars, Avrumi.'] },
  photos: [['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys'], ['/pics/core-c45-b5-ch4.webp', 'The Shabbos meal in the lighthouse'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'A thank-you', title: 'Where do the commas go?',
    pic: '/pics/core-c45-b5-ch4.webp', alt: 'The Shabbos meal and zemiros in the lighthouse',
    pair: [{ text: 'Reb Shimon<b>,</b> thank you.' }, { text: 'Thank you<b>,</b> Reb Shimon<b>,</b> for the soup.' }], point: 'A name at the start: one comma. A name in the middle: two.',
    lines: ['Reb Shimon, thank you.', 'Thank you, Reb Shimon, for the soup.'] },
  hookb: P('Avrumi talks to Reb Shimon. Which one is right?', '', ['Thank you Reb Shimon, for the soup.', 'Thank you, Reb Shimon, for the soup.', 'Thank you, Reb Shimon for the soup.'], 1, 'The name is in the middle, so a comma goes on each side.', { pay: 'Two commas!' }),
  warm: [
    P('Which verb fits?', '<b>Dovid and Binyamin ___ the boat every week.</b>', ['washes', 'washing', 'wash'], 2, 'Two boys joined by and: <b>wash</b>.'),
    P(CR, 'Avrumi talks to Dovid.', ['Dovid, look at the boat.', 'Dovid look, at the boat.', 'Dovid look at, the boat.'], 0, 'A name at the start: a comma after it. <b>Dovid, look at the boat.</b>')
  ],
  teach: [
    { label: 'a name in the middle', title: 'A name in the middle', text: 'Thank you, Reb Shimon, for the soup.',
      steps: [['Avrumi talks to <b>Reb Shimon</b>. Reb Shimon is not the doer.', [3, 4], 'hA'],
        ['The name is in the middle. A comma goes on each side.', [2, 5], 'hB'],
        ['Take the name out. It still works: <b>Thank you for the soup.</b>', [0, 1, 6, 7, 8, 9], 'hD']],
      end: 'A name in the middle gets a comma on each side.' },
    { label: 'tag questions', title: 'A question tag at the end', text: 'The lamp is hot, isn\'t it?',
      steps: [['<b>The lamp is hot</b> tells something.', [0, 1, 2, 3], 'hA'],
        ['<b>isn\'t it?</b> asks at the end. It is a <b>tag</b>.', [5, 6, 7], 'hB'],
        ['A comma goes before the tag.', [4], 'hD']],
      end: 'Put a comma before a tag like isn\'t it or didn\'t you.' },
    { label: 'wow and oh', title: 'Wow and oh at the start', text: 'Wow, the light is bright. Oh, I see the boat.',
      steps: [['<b>Wow</b> and <b>oh</b> show a little feeling at the start.', [0, 7], 'hA'],
        ['A comma goes right after them.', [1, 8], 'hB'],
        ['It is like <b>yes</b>, <b>no</b> and <b>well</b> from Level 4.', [0, 1, 7, 8], 'hD']],
      end: 'After wow, oh, yes, no or well at the start: a comma.' }
  ],
  we: [
    W('Who is right?', 'Yehuda talks to Reb Shimon. <b>Thank you Reb Shimon for the soup.</b>', ['Avrumi', 'Thank you Reb Shimon, for the soup.<br>One comma is enough.'], ['Dovid', 'Thank you, Reb Shimon, for the soup.<br>A name in the middle gets two.'], 1, 'The name is in the middle, so a comma goes on each side: <b>Thank you, Reb Shimon, for the soup.</b>', { c: ['Binyamin', 'Thank you, Reb Shimon for the soup.<br>A comma goes before a name.'], hint: 'Where is the name? Start, middle or end?', pay: 'Dovid got it!' }),
    P(CR, '', ['The sea is calm isn\'t, it?', 'The sea is calm, isn\'t it?', 'The sea, is calm isn\'t it?'], 1, 'A comma goes before the tag: <b>, isn\'t it?</b>', { hint: 'Find the tag at the end.' }),
    P('Which word needs a comma after it?', '<b>Oh I see the green light.</b>', ['see', 'Oh', 'green'], 1, '<b>Oh</b> at the start: a comma after it. <b>Oh, I see the green light.</b>', { hint: 'Which word shows a little feeling?' }),
    B('Look, Avrumi, at the stars.', 'Dovid talks to Avrumi. Put in the commas.', 'The name is in the middle: a comma on each side.', [], { show: '<p class="spsent">Look Avrumi at the stars.</p>', hint: 'A comma on each side of the name.' })
  ],
  levels: ['Level 1: where does it go?', 'Level 2: names and tags', 'Level 3: put them in'],
  L1: [
    P(CR, 'Tzvi Hirsch talks to Dovid.', ['Can you, Dovid, ring the bell?', 'Can you Dovid, ring the bell?', 'Can, you Dovid ring the bell?'], 0, 'The name is in the middle: <b>, Dovid,</b>'),
    P(CR, '', ['The boat is late, isn\'t it?', 'The boat, is late isn\'t it?', 'The boat is late isn\'t, it?'], 0, 'A comma goes before the tag: <b>, isn\'t it?</b>'),
    P(CR, '', ['Wow the waves, are high.', 'Wow, the waves are high.', 'Wow the, waves are high.'], 1, '<b>Wow</b> at the start: a comma after it.'),
    F('Tap every sentence with its commas right.', ['Oh, the fog is back.', 'You saw it, didn\'t you?', 'Oh the fog, is back.', 'Thank you, Captain, for the ride.', 'You saw it didn\'t, you?'], ['Oh, the fog is back.', 'You saw it, didn\'t you?', 'Thank you, Captain, for the ride.'], 'Right: <b>Oh, the fog ...</b>, <b>... it, didn\'t you?</b>, <b>Thank you, Captain, for ...</b>'),
    P('Which word needs a comma after it?', '<b>Oh I left my hat on the boat.</b>', ['Oh', 'hat', 'left'], 0, '<b>Oh</b> at the start: <b>Oh, I left ...</b>'),
    P(CR, 'Reb Shimon talks to Binyamin.', ['Please Binyamin, pass the salt.', 'Please, Binyamin pass the salt.', 'Please, Binyamin, pass the salt.'], 2, 'The name is in the middle: a comma on each side.'),
    T('Oh the fog is thick isn\'t it?', ['Oh', 'thick'], CA, '<b>Oh,</b> at the start, and a comma before the tag: <b>thick, isn\'t it?</b>', { mark: 'find', hint: 'A word like oh at the start? A tag at the end?' }),
    T('Thank you Captain for the ride.', ['you', 'Captain'], CA, 'Avrumi talks to the captain, and the name is in the middle: <b>Thank you, Captain, for the ride.</b>', { mark: 'find', show: SAYS('Avrumi talks to the captain.'), hint: 'The name he talks to is in the middle. A comma on each side.' })
  ],
  L2: [
    P('Who is he talking to?', '<b>Thank you, Yehuda, for the tea Dovid made.</b>', ['Yehuda', 'Dovid', 'the tea'], 0, 'The name between the commas is the one he talks to: <b>Yehuda</b>. Dovid made the tea.'),
    P('Does Dovid need commas?', '<b>Dovid rang the bell at sunset.</b>', ['Yes, after Dovid.', 'Yes, on each side.', 'No. Dovid is the doer.'], 2, 'Dovid rang the bell. He is the doer, not someone being talked to. <b>No comma.</b>', { keep: true }),
    P('Does Dovid need commas?', 'Avrumi talks to Dovid. <b>Ring the bell Dovid at sunset.</b>', ['Yes, after Dovid.', 'Yes, on each side.', 'No. Dovid is the doer.'], 1, 'Avrumi talks to Dovid, and the name is in the middle: <b>Ring the bell, Dovid, at sunset.</b>', { keep: true }),
    P('Which tag ends it right?', '<b>You lit the lamp ___</b>', [', didn\'t you?', ' didn\'t you?', ', didn\'t you.'], 0, 'A comma before the tag, and a question mark after it: <b>, didn\'t you?</b>'),
    P('Which tag ends it right?', '<b>We will sail home soon ___</b>', [' won\'t we?', ', won\'t we.', ', won\'t we?'], 2, 'A comma before the tag, and a question mark: <b>, won\'t we?</b>'),
    P('Does Dovid need commas?', 'Yehuda talks to Dovid. <b>Dovid hold the rail.</b>', ['Yes, after Dovid.', 'Yes, on each side.', 'No. Dovid is the doer.'], 0, 'The name is at the start, so one comma after it: <b>Dovid, hold the rail.</b>', { keep: true }),
    T('Ring the bell Dovid at sunset.', ['bell', 'Dovid'], CA, 'Avrumi talks to Dovid, in the middle: <b>Ring the bell, Dovid, at sunset.</b>', { mark: 'find', show: SAYS('Avrumi talks to Dovid.'), hint: 'The name he talks to is in the middle. A comma on each side.' }),
    T('Yes I lit the lamp didn\'t I?', ['Yes', 'lamp'], CA, '<b>Yes,</b> at the start, and a comma before the tag: <b>lamp, didn\'t I?</b>', { mark: 'find', hint: 'A word like yes at the start? A tag at the end?' }),
    T('Well Yehuda the soup is ready.', ['Well', 'Yehuda'], CA, 'Tzvi Hirsch talks to Yehuda: <b>Well, Yehuda, the soup is ready.</b>', { mark: 'find', show: SAYS('Tzvi Hirsch talks to Yehuda.'), hint: 'A word like well at the start, then the name he talks to.' })
  ],
  L3: [
    B('Thank you, Captain Turner, for the ride.', 'Avrumi talks to the captain. Put in the commas.', 'The name is in the middle: a comma on each side.', [], { show: '<p class="spsent">Thank you Captain Turner for the ride.</p>' }),
    B('The water is cold, isn\'t it?', 'Put in the comma.', 'A comma goes before the tag.', [], { show: '<p class="spsent">The water is cold isn\'t it?</p>' }),
    B('Wow, the stars are bright.', 'Put in the comma.', '<b>Wow</b> at the start: a comma after it.', [], { show: '<p class="spsent">Wow the stars are bright.</p>' }),
    B('Please, Dovid, hold the light.', 'Yehuda talks to Dovid. Put in the commas.', 'The name is in the middle: a comma on each side.', [], { show: '<p class="spsent">Please Dovid hold the light.</p>' }),
    B('You fixed the radio, didn\'t you?', 'Put in the comma.', 'A comma goes before the tag.', [], { show: '<p class="spsent">You fixed the radio didn\'t you?</p>' }),
    B('Oh, the boat is here.', 'Put in the comma.', '<b>Oh</b> at the start: a comma after it.', [], { show: '<p class="spsent">Oh the boat is here.</p>' })
  ],
  big: { label: 'Fix Avrumi\'s letter', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    lines: ['<b>Avrumi\'s thank-you letter to Reb Shimon:</b>', 'Thank you Reb Shimon for a great Shabbos. Wow the soup was good. You were up all night weren\'t you? We hope to come back soon. The boys say thank you too.'],
    steps: [
      GR.find('Tap the 3 lines that need commas.', ['Thank you Reb Shimon for a great Shabbos.', 'Wow the soup was good.', 'You were up all night weren\'t you?', 'We hope to come back soon.', 'The boys say thank you too.'], ['Thank you Reb Shimon for a great Shabbos.', 'Wow the soup was good.', 'You were up all night weren\'t you?'], 'A name in the middle, <b>Wow</b> at the start, and a tag at the end all need commas.', { pay: 'You found all three!' }),
      B('Thank you, Reb Shimon, for a great Shabbos.', 'Fix it. Put in both commas.', 'The name is in the middle: a comma on each side.', [], { from: 'Thank you Reb Shimon for a great Shabbos.', to: 'Thank you, Reb Shimon, for a great Shabbos.' }),
      B('Wow, the soup was good.', 'Fix it. Put in the comma.', '<b>Wow</b> at the start: a comma after it.', [], { from: 'Wow the soup was good.', to: 'Wow, the soup was good.' }),
      B('You were up all night, weren\'t you?', 'Fix it. Put in the comma.', 'A comma goes before the tag.', [], { from: 'You were up all night weren\'t you?', to: 'You were up all night, weren\'t you?' }),
      B('We will come back, won\'t we?', 'Add a line that ends with a tag.', 'A comma before the tag, and a question mark.', ['.'], { to: '*', show: '<p class="spsent">We will come back ___ won\'t we</p>' })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The bell is loud isn\'t it?</b>',
    opts: ['Nothing. It is right.', 'It needs a comma after The.', 'It needs a comma before isn\'t it.'], right: 2,
    why: '<b>isn\'t it?</b> is a tag. A comma goes before it.', pay: 'Right!',
    fix: B('The bell is loud, isn\'t it?', 'Fix it. Put in the comma.', 'A comma goes before the tag.', []) },
  mixed: [
    P('What is compound here?', '<b>Dovid and Avrumi rowed home.</b>', ['the subject', 'the predicate', 'nothing'], 0, 'Two subjects, one verb: a compound <b>subject</b>.'),
    P('What is the simple predicate?', '<b>The captain was tying the rope.</b>', ['tying', 'was tying', 'was tying the rope'], 1, 'The verb <b>tying</b> and its helper: <b>was tying</b>.'),
    P('What kind is it?', '<b>How calm the water is today</b>', ['Command', 'Exclamation', 'Question'], 1, 'It does not ask. It shows feeling. It is an <b>exclamation</b>.')
  ],
  check: [
    P(CR, 'Dovid talks to Yehuda.', ['Can you Yehuda, hand me the rope?', 'Can you, Yehuda, hand me the rope?', 'Can you, Yehuda hand me the rope?'], 1, 'The name is in the middle: a comma on each side.'),
    P(CR, '', ['The fog is thick isn\'t, it?', 'The fog, is thick isn\'t it?', 'The fog is thick, isn\'t it?'], 2, 'A comma goes before the tag.'),
    P(CR, '', ['Oh, the boat is leaving.', 'Oh the boat, is leaving.', 'Oh the, boat is leaving.'], 0, '<b>Oh</b> at the start: a comma after it.'),
    P('Does Avrumi need commas?', '<b>Avrumi carried the soup up the stairs.</b>', ['Yes, after Avrumi.', 'Yes, on each side.', 'No. Avrumi is the doer.'], 2, 'Avrumi is the doer, not someone being talked to. No comma.', { keep: true }),
    P('Does Avrumi need commas?', 'Dovid talks to Avrumi. <b>Please Avrumi close the door.</b>', ['Yes, after Avrumi.', 'Yes, on each side.', 'No. Avrumi is the doer.'], 1, 'Dovid talks to Avrumi, and the name is in the middle: <b>Please, Avrumi, close the door.</b>', { keep: true }),
    P('Which tag ends it right?', '<b>The soup was good ___</b>', [', wasn\'t it?', ' wasn\'t it?', ', wasn\'t it.'], 0, 'A comma before the tag, and a question mark after it.'),
    P('Who is he talking to?', '<b>Look, Binyamin, at the gulls Avrumi fed.</b>', ['Avrumi', 'Binyamin', 'the gulls'], 1, 'The name between the commas: <b>Binyamin</b>. Avrumi fed the gulls.'),
    P('Which word needs a comma after it?', '<b>Wow the lamp is so bright.</b>', ['so', 'lamp', 'Wow'], 2, '<b>Wow</b> at the start: <b>Wow, the lamp ...</b>'),
    B('Thank you, Captain Turner, for the ride.', 'Yehuda talks to the captain. Put in the commas.', 'The name is in the middle: a comma on each side.', [], { show: '<p class="spsent">Thank you Captain Turner for the ride.</p>' }),
    B('The bay is calm, isn\'t it?', 'Put in the comma.', 'A comma goes before the tag.', [], { show: '<p class="spsent">The bay is calm isn\'t it?</p>' }),
    B('Oh, I see the light.', 'Put in the comma.', '<b>Oh</b> at the start: a comma after it.', [], { show: '<p class="spsent">Oh I see the light.</p>' }),
    W('Who is right?', 'Is a comma needed? <b>Binyamin rang the bell.</b>', ['Yehuda', 'No comma<br>Binyamin is the one who rang.'], ['Tzvi Hirsch', 'Binyamin, rang the bell.<br>A name gets a comma.'], 0, 'Binyamin is the doer. Nobody is talking to him. <b>No comma.</b>', { c: ['Avrumi', 'Binyamin, rang the bell,<br>A name gets two commas.'] }),
    T('No Binyamin the boat is not here yet.', ['No', 'Binyamin'], CA, 'Dovid talks to Binyamin: <b>No, Binyamin, the boat is not here yet.</b>', { mark: 'find', show: SAYS('Dovid talks to Binyamin.') })
  ],
  done: { say: 'I can use commas with names and tags!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'Avrumi\'s letter, fixed', home: 'Say a sentence to someone at home with his name in the middle.' }
});
