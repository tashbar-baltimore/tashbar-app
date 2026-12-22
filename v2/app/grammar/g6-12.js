/* v2/app/grammar/g6-12.js: Grammar Level 6, Lesson 12: lie and lay, sit and set, rise and raise (GRAM.L06.12). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (getting the hall ready for the concert).
   The rules taught, each checked against words that could break it:
   - lay, set and raise take a direct object (you lay something down); lie, sit and rise do not.
   - Breakers: lay is also the past of lie ('Yesterday Zeidy lay down'), so every item is about now (lies/lays, is lying/is
     laying, please lie/lay, will lie/lay) and no item with I or you in a plain blank (I lay could be the past); 'lie' meaning
     'not tell the truth': every lie item has a place (down, on the couch); 'the sun sets', 'set out', 'hens lay': never;
     'sit the boy down': never. Each blank offers the pair and a wrong form (lying, sitting): never two of lie/sit/rise.
   TWO-RIGHT TEST: each 'Which word fits?' has one verb of the pair that fits (an object after it: lay/set/raise; none: lie/sit/
   rise) and a third that is not a whole verb ('The box sitting'); every fix build offers the other verb of the pair only.
   Who's right?: Avrumi right in Together, Binyamin in the check (MISTAKES 85). Builds on: Level 6, Lesson 11 (progressive
   forms; the -ing items) and Lesson 7 (direct objects). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var FIXV = 'Fix the verb. Build it.';
var DOQ = 'Which word is the direct object?';
var HASDO = 'Tap every sentence with a direct object.';
var PROG = ['present progressive', 'past progressive', 'future progressive'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-12', code: 'GRAM.L06.12', per: 5, shufPicks: true,
  alt: {   /* REV-GR6A 2026-12-22: the when part moved to the end is right too (CHECK2 B5) */
    'When the rebbe walks in, everyone rises.': ['Everyone rises when the rebbe walks in.'] },
  skill: 'I can choose lie or lay, sit or set, rise or raise.',
  builds: 'Level 6, Lesson 11: progressive forms',
  game: { game: 'switch-yard', skill: 'GRAM.L06.12' },
  photos: [['/pics/lang-mech7-coat-rack.webp', 'A boy holds up a warm coat from the rack'], ['/pics/lang-mech7-choir-concert.webp', 'A boys\' choir sings at the Chanukah concert while fathers clap']],
  hook: { label: 'Lie or lay', title: 'Lay or <em>lie</em>?',
    pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the rack',
    pair: [{ text: 'Ezra <b>lays</b> the coats on the bed.' }, { text: 'Ezra <b>lies</b> on the bed.' }],
    point: 'In number 1, <b>lays</b> has a direct object: the coats. In number 2, <b>lies</b> has none.',
    lines: ['Ezra lays the coats on the bed.', 'Ezra lies on the bed.'] },
  hookb: P(FIT, '<b>Please ___ the coats on the bed.</b>', ['lie', 'lay', 'sit'], 1, 'Lay what? <b>The coats</b>: a direct object, so <b>lay</b>.', { pay: 'Lay!' }),
  warm: [
    P('Which words fit?', '<b>Look! The boys ___ the snow.</b>', ['are shoveling', 'were shoveling', 'will be shoveling'], 0, '<b>Look!</b> It is going on now: <b>are shoveling</b>.'),
    T('Akiva will be mailing the newsletter.', ['will', 'be', 'mailing'], 'Tap the 3 words of the future progressive.', '<b>Will be mailing</b>: will be plus -ing.')
  ],
  teach: [
    { label: 'lay and lie', title: 'Lay and <em>lie</em>', text: 'Ezra lays the coats on the bed.',
      steps: [['Lays what? <b>The coats</b>: a direct object.', [2, 3], 'hA'], ['<b>Lay</b> takes a direct object. <b>Lie</b> does not.', [1], 'hB']],
      end: 'Lay: you lay something down. Lie: you rest. Lie has no direct object.' },
    { label: 'set and sit', title: 'Set and <em>sit</em>', vs: 'Akiva sits on the bench.', text: 'Akiva sets the box on the bench.',
      steps: [['Sets what? <b>The box</b>: a direct object.', [2, 3], 'hA'], ['So the verb is <b>set</b>, not sit.', [1], 'hB']],
      end: 'Set: you set something down. Sit: you sit. Sit has no direct object.' },
    { label: 'raise and rise', title: 'Raise and <em>rise</em>', text: 'Menachem raises the flag. The sun rises.',
      steps: [['Raises what? <b>The flag</b>.', [2, 3], 'hA'], ['Rises what? Nothing. <b>Rises</b> has no direct object.', [7], 'hB']],
      end: 'Raise: you raise something. Rise: it goes up by itself.' }
  ],
  we: [
    P(FIT, '<b>Zeidy ___ on the couch after lunch.</b>', ['lies', 'lays', 'sets'], 0, 'Lies what? Nothing. No direct object: <b>lies</b>.', { hint: 'Is there a direct object after the blank?' }),
    P(FIT, '<b>Please ___ the box on the table.</b>', ['sit', 'set', 'lie'], 1, 'Set what? <b>The box</b>: <b>set</b>.', { hint: 'Ask: what? after the blank.' }),
    F(HASDO, ['Ezra sets the cups down.', 'Ezra sits down.', 'The boys raise their hands.', 'The bread rises.'], ['Ezra sets the cups down.', 'The boys raise their hands.'], 'Sets what? <b>The cups</b>. Raise what? <b>Their hands</b>.', { hint: 'Ask what? after each verb.' }),
    W('Who is right?', '<b>The dough is ___ in the warm kitchen.</b> Which fits?', ['Avrumi', 'Rising. It goes up by itself.'], ['Yehuda', 'Raising. Dough goes up.'], 0, 'Rising what? Nothing: it goes up by itself. <b>Rising</b>.', { c: ['Binyamin', 'Rise. Dough always rises.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: lie or lay', 'Level 2: sit or set, rise or raise', 'Level 3: fix the verb'],
  L1: [
    P(FIT, '<b>Akiva ___ the papers on the desk.</b>', ['lies', 'lays', 'sits'], 1, 'Lays what? <b>The papers</b>.'),
    P(FIT, '<b>The cat ___ in the sun every day.</b>', ['lies', 'lays', 'sets'], 0, 'No direct object: <b>lies</b>.'),
    P(FIT, '<b>Please ___ the blanket on the bed.</b>', ['lie', 'lay', 'sit'], 1, 'Lay what? <b>The blanket</b>.'),
    P(FIT, '<b>Zeidy is ___ down for a nap.</b>', ['lying', 'laying', 'setting'], 0, 'No direct object: <b>lying</b>.'),
    P(FIT, '<b>Ezra is ___ the plates on the table.</b>', ['lying', 'laying', 'sitting'], 1, 'Laying what? <b>The plates</b>.'),
    P(DOQ, '<b>Menachem lays his camera on the shelf.</b>', ['Menachem', 'camera', 'shelf'], 1, 'Lays what? His <b>camera</b>.'),
    P(FIT, '<b>Tonight, Abba will ___ down early.</b>', ['lie', 'lay', 'raise'], 0, 'No direct object: <b>lie</b> down.')
  ],
  L2: [
    P(FIT, '<b>The boys ___ in the front row.</b>', ['sit', 'set', 'raise'], 0, 'No direct object: <b>sit</b>.'),
    P(FIT, '<b>Yisroel ___ the chairs in rows.</b>', ['sits', 'sets', 'rises'], 1, 'Sets what? <b>The chairs</b>.'),
    P(FIT, '<b>Rabbi Rosen ___ his hand to speak.</b>', ['rises', 'raises', 'sits'], 1, 'Raises what? <b>His hand</b>.'),
    P(FIT, '<b>Steam ___ from the hot cocoa.</b>', ['rises', 'raises', 'lays'], 0, 'It goes up by itself: <b>rises</b>.'),
    P(FIT, '<b>Please ___ your hand to answer.</b>', ['rise', 'raise', 'sit'], 1, 'Raise what? <b>Your hand</b>.'),
    P(FIT, '<b>Everyone ___ when the rebbe walks in.</b>', ['rises', 'raises', 'sets'], 0, 'No direct object: everyone <b>rises</b>.'),
    F(HASDO, ['The boys raise the flag.', 'The flag rises.', 'Zeidy sits by the window.', 'Zeidy sets his cup down.'], ['The boys raise the flag.', 'Zeidy sets his cup down.'], 'Raise what? <b>The flag</b>. Sets what? <b>His cup</b>.')
  ],
  L3: [
    B('Ezra lies on the couch.', FIXV, 'No direct object: <b>lies</b>.', ['lays'], { show: S('Ezra lays on the couch.') }),
    B('Akiva sets the box down.', FIXV, 'Sets what? <b>The box</b>.', ['sits'], { show: S('Akiva sits the box down.') }),
    B('The boys raise their hands.', FIXV, 'Raise what? <b>Their hands</b>.', ['rise'], { show: S('The boys rise their hands.') }),
    B('The bread rises in the oven.', FIXV, 'It goes up by itself: <b>rises</b>.', ['raises'], { show: S('The bread raises in the oven.') }),
    B('Please lay the coats on the bed.', FIXV, 'Lay what? <b>The coats</b>.', ['lie'], { show: S('Please lie the coats on the bed.') }),
    B('We sit by the window.', FIXV, 'No direct object: <b>sit</b>.', ['set'], { show: S('We set by the window.') })
  ],
  big: { label: 'Fix the concert notes', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at the Chanukah concert while fathers clap',
    lines: ['<b>Ezra\'s notes for the concert:</b>', 'First, we sit the chairs in rows. The choir sets on the stage. Akiva lies the programs on each chair. When the rebbe walks in, everyone raises.'],
    steps: [
      B('First, we set the chairs in rows.', FIXV, 'Set what? <b>The chairs</b>.', ['sit'], { from: 'First, we sit the chairs in rows.', to: 'First, we set the chairs in rows.' }),
      B('The choir sits on the stage.', FIXV, 'No direct object: <b>sits</b>.', ['sets'], { from: 'The choir sets on the stage.', to: 'The choir sits on the stage.' }),
      B('Akiva lays the programs on each chair.', FIXV, 'Lays what? <b>The programs</b>.', ['lies'], { from: 'Akiva lies the programs on each chair.', to: 'Akiva lays the programs on each chair.' }),
      B('When the rebbe walks in, everyone rises.', FIXV, 'No direct object: <b>rises</b>.', ['raises'], { from: 'When the rebbe walks in, everyone raises.', to: 'When the rebbe walks in, everyone rises.' }),
      P('Which verb here takes a direct object?', '', ['sits', 'rises', 'lays'], 2, '<b>Lays</b> what? The programs.')
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Zeidy lays down after lunch.</b>',
    opts: ['No direct object. Use lies.', 'It needs a comma after Zeidy.', 'Nothing is wrong with it.'], right: 0,
    why: 'Lays what? Nothing. With no direct object: <b>Zeidy lies down after lunch.</b>', pay: 'Lies!',
    fix: B('Zeidy lies down after lunch.', 'Fix it. Build it.', 'No direct object: <b>lies</b>.', ['lays']) },
  mixed: [
    P('Which form is it?', 'The boys <b>were singing</b> when Abba came.', PROG, 1, '<b>Were</b> + singing: the past progressive.'),
    P('Which word fits?', '<b>Akiva has ___ the article.</b>', ['wrote', 'written', 'writing'], 1, 'With <b>has</b>: <b>written</b>.'),
    P(DOQ, '<b>Ezra raised the flag.</b>', ['Ezra', 'raised', 'flag'], 2, 'Raised what? The <b>flag</b>.'),
    P(FIT, '<b>Please ___ the cups on the shelf.</b>', ['sit', 'set', 'lie'], 1, 'Set what? <b>The cups</b>.')
  ],
  check: [
    P(FIT, '<b>Ezra ___ the books on the table.</b>', ['lies', 'lays', 'sits'], 1, 'Lays what? <b>The books</b>.'),
    P(FIT, '<b>The dog ___ by the door all day.</b>', ['lies', 'lays', 'raises'], 0, 'No direct object: <b>lies</b>.'),
    P(FIT, '<b>The choir ___ on the stage.</b>', ['sits', 'sets', 'raises'], 0, 'No direct object: <b>sits</b>.'),
    P(FIT, '<b>Yehuda ___ the flag every morning.</b>', ['rises', 'raises', 'sits'], 1, 'Raises what? <b>The flag</b>.'),
    B('The smoke rises from the chimney.', FIXV, 'It goes up by itself: <b>rises</b>.', ['raises'], { show: S('The smoke raises from the chimney.') }),
    F(HASDO, ['Akiva lays the map down.', 'Akiva lies down.', 'We set the cups out.', 'We sit outside.'], ['Akiva lays the map down.', 'We set the cups out.'], 'Lays what? <b>The map</b>. Set what? <b>The cups</b>.'),
    P(FIT, '<b>Zeidy is ___ on the couch.</b>', ['lying', 'laying', 'setting'], 0, 'No direct object: <b>lying</b>.'),
    P(FIT, '<b>Menachem is ___ the cups on the tray.</b>', ['lying', 'setting', 'rising'], 1, 'Setting what? <b>The cups</b>.'),
    W('Who is right?', '<b>Ezra ___ his hand to ask.</b> Which fits?', ['Avrumi', 'Rises. His hand goes up.'], ['Yehuda', 'Rising. It is going up now.'], 2, 'Raises what? <b>His hand</b>: a direct object, so <b>raises</b>.', { c: ['Binyamin', 'Raises. Raises what? His hand.'] }),
    B('Please set the box on the shelf.', FIXV, 'Set what? <b>The box</b>.', ['sit'], { show: S('Please sit the box on the shelf.') }),
    P(FIT, '<b>The sun ___ at six.</b>', ['rises', 'raises', 'lays'], 0, 'It goes up by itself: <b>rises</b>.'),
    P(DOQ, '<b>Yisroel sets the plates down.</b>', ['Yisroel', 'plates', 'down'], 1, 'Sets what? The <b>plates</b>.')
  ],
  done: { say: 'I can choose lie or lay, sit or set, rise or raise!', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at the Chanukah concert while fathers clap',
    made: 'Ezra\'s concert notes, fixed', home: 'Say one sentence with lay and one with lie.' }
});
