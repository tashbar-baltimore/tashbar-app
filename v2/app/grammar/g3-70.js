/* v2/app/grammar/g3-70.js: Grammar Level 3, Lesson 70: Prepositions (GRAM.L03.55).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 94). Our own sentences.
   The rules taught: a preposition links a noun to the rest of the sentence. It comes before the noun (under the hay). Many
   prepositions tell where (in, on, under, over, behind, beside, near, across). Some tell when (before, after, during). Some tell
   how (with a fork).
   Break-tested: every tap and "which word" line has exactly one preposition (no to before a verb, no of, no out of, no two-word
   prepositions); a word like inside, away or there with no noun after it is an adverb (Lesson 67), so it is only ever a wrong
   choice in "Which one has a preposition?"; no fill-in blank of a place word (under and behind could both fit); builds and the
   big step pin the one right word by a meaning (above: over; next to: beside; at the back of: behind; earlier than: before), and
   the extra tile is a preposition that does not mean it. Every "What does it tell?" choice (where, when, how) is right at least once
   in practice and once in the check (MISTAKES 47).
   Two-right test: one preposition per line; every pinned build has one word for its meaning among the tiles.
   Who's right?: Avi (we), Shmuli (L2), Dovid (check).
   Builds on: Level 3, Lesson 67 (adverbs that tell where and when). Story: Zeidy's barn party (g1-barn). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var TP = 'Tap the preposition.', QP = 'Which word is the preposition?', RT = 'Which word is the preposition? Who\'s right?',
  WT = 'What does it tell?', HAS = 'Which one has a preposition?', WR = 'Which one is written right?';
var BINS = ['Tells where', 'Tells when'], TELL = ['where', 'when', 'how'];
var bw = function (w) { return (/ /.test(w) ? 'Use one word for <b>' : 'Use a word that means <b>') + w + '</b>. Build it.'; };   /* REV-GR3: above, below, inside are one word already */   /* REV-GR3: above, below, inside are one word already */
GRU({
  id: 'gr-g3-70', code: 'GRAM.L03.55', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.55' },
  alt: { "The table is beside the tree.": ["The tree is beside the table."], 'We ate corn before the party.': ['Before the party we ate corn.'] },
  skill: 'I can find prepositions.',
  builds: 'Level 3, Lesson 67: adverbs that tell where and when',
  photos: [['/pics/g1-barn-p1.webp', 'Zeidy ties a string of lights to a tree beside a picnic table, while a donkey wearing a party hat looks on'], ['/pics/g1-barn-p3.webp', 'Shmuli, Eli and Abba laugh and eat corn on the cob at a table with jam jars and challah'], ['/pics/g1-barn-p6.webp', 'Shmuli and Eli kneel in the hay with wide eyes as Zeidy holds up a lantern, and a mother goat lies with her new baby goat']],
  hook: { label: 'Zeidy\'s barn party', title: 'Where is <em>Hop</em>?',
    pic: '/pics/g1-barn-p5.webp', alt: 'Eli holds on to Shmuli\'s arm in the dark barn as Zeidy lifts a lantern, with Hop peeking out of a pile of hay',
    pair: [{ text: 'Hop hid.' }, { text: 'Hop hid <b>under</b> the hay.' }], point: 'Under links Hop to the hay.',
    lines: ['<b>Zeidy had a party at the barn.</b>', 'Hop hid somewhere.', 'Today: prepositions.'] },
  hookb: P(QP, S('Hop hid under the hay.'), ['hid', 'under', 'hay'], 1, 'Under links Hop to the hay: <b>under</b>.', { pay: 'Under!' }),
  warm: [
    P('Which word tells where?', S('The goats stayed inside.'), ['goats', 'stayed', 'inside'], 2, 'Where did they stay? <b>Inside</b>.'),
    P('Which words fit?', S('This barn is ___ than ours.'), ['more colorful', 'colorfuller', 'most colorful'], 0, 'A long word, two barns: <b>more colorful</b>.')
  ],
  teach: [
    { label: 'before a noun', title: 'A preposition comes before a <em>noun</em>.', text: 'Hop hid under the hay.',
      steps: [['<b>Under</b> is the preposition.', [2], 'hD'], ['It links Hop to <b>the hay</b>.', [3, 4], 'hB']],
      end: 'Preposition first, then the noun.' },
    { label: 'where', title: 'Many tell <em>where</em>.', text: 'Zeidy hung lights on the tree.',
      steps: [['<b>On</b> tells where the lights are.', [3], 'hD'], ['<b>The tree</b> comes after it.', [4, 5], 'hB']],
      end: 'In, on, under, behind, near.' },
    { label: 'when', title: 'Some tell <em>when</em>.', text: 'We ate corn before the party.',
      steps: [['<b>Before</b> tells when.', [3], 'hD'], ['<b>The party</b> comes after it.', [4, 5], 'hB']],
      end: 'Before, after, during: when. With a fork tells how.' }
  ],
  we: [
    T('The goat lay in the hay.', ['in'], TP, 'In links the goat to the hay: <b>in</b>.', { hint: 'Find the word before the hay.' }),
    W(RT, S('Eli stood behind Shmuli.'), ['Dovid', 'Stood. It is the action.'], ['Avi', 'Behind. It tells where.'], 1, 'Behind links Eli to Shmuli: <b>behind</b>.', { c: ['Chaim', 'Shmuli. He is in front.'], hint: 'Which word comes before Shmuli?', pay: 'Avi got it!' }),
    So('Where or when?', BINS, [['under the hay', 0], ['behind the barn', 0], ['before the party', 1], ['after supper', 1]], 'Where: <b>under, behind</b>. When: <b>before, after</b>.', { hint: 'Ask: where? or when?' }),
    B('The lantern hung over the door.', bw('above'), 'Above: <b>over</b>.', ['under'], { show: S('The lantern hung above the door.'), hint: 'Over means above.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick it', 'Level 3: build it'],
  L1: [
    T('Zeidy hung lights on the tree.', ['on'], TP, 'On links the lights to the tree: <b>on</b>.'),
    P(QP, S('Hop sat near the gate.'), ['sat', 'near', 'gate'], 1, 'Near links Hop to the gate: <b>near</b>.'),
    T('Eli held the lantern over the goat.', ['over'], TP, 'Over links the lantern to the goat: <b>over</b>.'),
    P(WT, S('We ate before the party.'), TELL, 1, 'Before the party tells <b>when</b>.'),
    T('The baby goat slept beside its mother.', ['beside'], TP, 'Beside links the goat to its mother: <b>beside</b>.'),
    P(WT, S('Hop hid under the table.'), TELL, 0, 'Under the table tells <b>where</b>.')
  ],
  L2: [
    P(HAS, '', ['Hop hid under the hay.', 'Hop hid there all day.', 'Hop hid very quickly.'], 0, 'Under comes before the hay: <b>Hop hid under the hay.</b>'),
    P(QP, S('The donkey looked in the window.'), ['looked', 'in', 'window'], 1, 'In links the donkey to the window: <b>in</b>.'),
    W(RT, S('We sang during the party.'), ['Shmuli', 'During. It tells when.'], ['Naftali', 'Sang. It is the action.'], 0, 'During links singing to the party: <b>during</b>.', { c: ['Dovid', 'Party. It is a thing.'], pay: 'Shmuli got it!' }),
    P(WT, S('Eli ate corn with a fork.'), TELL, 2, 'With a fork tells <b>how</b> he ate.'),
    P(HAS, '', ['Zeidy walked slowly home.', 'Zeidy walked to the barn.', 'Zeidy walked far away.'], 1, 'To comes before the barn: <b>Zeidy walked to the barn.</b>'),
    P(QP, S('Shmuli ran across the field.'), ['Shmuli', 'across', 'field'], 1, 'Across links running to the field: <b>across</b>.')
  ],
  L3: [
    B('Hop sat beside the pumpkin.', bw('next to'), 'Next to: <b>beside</b>.', ['under'], { show: S('Hop sat next to the pumpkin.') }),
    B('The goat hid behind the barn.', bw('at the back of'), 'At the back of: <b>behind</b>.', ['in'], { show: S('The goat hid at the back of the barn.') }),
    B('Hop slept under the table.', bw('below'), 'Below: <b>under</b>.', ['on'], { show: S('Hop slept below the table.') }),
    B('We ate corn before the party.', bw('earlier than'), 'Earlier than: <b>before</b>.', ['after'], { show: S('We ate corn earlier than the party.') })
  ],
  big: { label: 'Eli\'s barn list', pic: '/pics/g1-barn-p4.webp', alt: 'Zeidy winks and points into the open barn full of hay while Shmuli and Eli look nervous',
    lines: ['<b>Eli wrote where each thing was.</b>', 'Zeidy says where it really is. Fix each line.'],
    steps: [
      B("The lantern is over the door.", "Fix it. Build it.", "Above: <b>over</b>.", ["under", "in"], {"from": "The lantern is under the door.", "to": "*", "pay": "Fixed!", "show": "<p class=\"spsent\">Zeidy: The lantern is <b>above</b> the door.<br>Eli wrote: The lantern is under the door.</p>"}),
      T("The goats are on the barn.", ["on"], "Tap the wrong word.", "Inside: <b>in</b>.", {"from": "The goats are on the barn.", "to": "The goats are in the barn.", "show": "<p class=\"spsent\">Zeidy: The goats are <b>inside</b> the barn.<br>Eli wrote: The goats are on the barn.</p>"}),
      B("Hop is behind the pumpkin.", "Fix it. Build it.", "At the back of: <b>behind</b>.", ["on", "in"], {"from": "Hop is on the pumpkin.", "to": "*", "show": "<p class=\"spsent\">Zeidy: Hop is <b>at the back of</b> the pumpkin.<br>Eli wrote: Hop is on the pumpkin.</p>"}),
      T("We eat before the party.", ["before"], "Tap the wrong word.", "When it is over: <b>after</b>.", {"from": "We eat before the party.", "to": "We eat after the party.", "show": "<p class=\"spsent\">Zeidy: We eat <b>when the party is over</b>.<br>Eli wrote: We eat before the party.</p>"}),
      B("The table is beside the tree.", "Fix it. Build it.", "Next to: <b>beside</b>.", ["over", "under"], {"from": "The table is over the tree.", "to": "*", "show": "<p class=\"spsent\">Zeidy: The table is <b>next to</b> the tree.<br>Eli wrote: The table is over the tree.</p>"})
    ] },
  oops: { who: 'Dovid', say: 'Dovid looked for the preposition. What went wrong?', wrote: 'Hop sat near the gate. The preposition is <b>gate</b>.',
    opts: ['Near is the preposition. Gate comes after it.', 'Hop is the preposition.', 'There is no preposition.'], right: 0,
    why: 'The preposition comes before the noun: <b>near</b> the gate.', pay: 'Near!',
    fix: B('Hop sat near the gate.', bw('close to'), 'Close to: <b>near</b>.', ['under'], { show: S('Hop sat close to the gate.') }) },
  mixed: [
    P('Which word tells how?', S('Shmuli petted the goat gently.'), ['petted', 'goat', 'gently'], 2, 'How did he pet it? <b>Gently</b>.'),
    P('Which word fits?', S('Shmuli ran the ___ of all.'), ['fast', 'faster', 'fastest'], 2, 'Of all: <b>fastest</b>.'),
    P('Which word tells when?', S('The party will start soon.'), ['party', 'start', 'soon'], 2, 'When will it start? <b>Soon</b>.'),
    P('Which one is punctuated right?', '', ['We had corn, jam, and challah.', 'We had corn jam and challah.', 'We had, corn, jam and challah.'], 0, 'Commas between the three foods: <b>corn, jam, and challah</b>.')
  ],
  check: [
    T('Pita stood under the tree.', ['under'], TP, 'Under links Pita to the tree: <b>under</b>.'),
    P(QP, S('The goat stood near Zeidy.'), ['goat', 'near', 'Zeidy'], 1, 'Near links the goat to Zeidy: <b>near</b>.'),
    B('The lights hung over the table.', bw('above'), 'Above: <b>over</b>.', ['under'], { show: S('The lights hung above the table.') }),
    P(WT, S('We sang after supper.'), TELL, 1, 'After supper tells <b>when</b>.'),
    W(RT, S('Eli sat beside Abba.'), ['Shmuli', 'Sat. It is the action.'], ['Dovid', 'Beside. It tells where.'], 1, 'Beside links Eli to Abba: <b>beside</b>.', { c: ['Avi', 'Abba. He is next to Eli.'] }),
    So('Where or when?', BINS, [['in the barn', 0], ['on the tree', 0], ['near the gate', 0], ['before Shabbos', 1], ['after lunch', 1], ['during the party', 1]], 'Where: <b>in, on, near</b>. When: <b>before, after, during</b>.'),
    P(HAS, '', ['The goat ran away.', 'The goat ran fast.', 'The goat ran into the barn.'], 2, 'Into comes before the barn: <b>The goat ran into the barn.</b>'),
    T('Shmuli sat on the hay.', ['on'], TP, 'On links Shmuli to the hay: <b>on</b>.'),
    B('Hop slept in the basket.', bw('inside'), 'Inside: <b>in</b>.', ['on'], { show: S('Hop slept inside the basket.') }),
    P(WT, S('Abba cut the challah with a knife.'), TELL, 2, 'With a knife tells <b>how</b> he cut it.'),
    P(QP, S('Abba came after Mincha.'), ['came', 'after', 'Mincha'], 1, 'After links coming to Mincha: <b>after</b>.'),
    P(WT, S('Hop sat behind the door.'), TELL, 0, 'Behind the door tells <b>where</b>.')
  ],
  done: { say: 'I can find prepositions!', pic: '/pics/g1-barn-p8.webp', alt: 'Shmuli, Eli and Zeidy laugh together in the barn beside the mother goat and her little ones',
    made: 'Eli\'s barn list', home: 'At home, say where your shoes are: under, on, beside.' }
});
