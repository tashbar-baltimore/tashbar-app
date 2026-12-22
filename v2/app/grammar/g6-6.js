/* v2/app/grammar/g6-6.js: Grammar Level 6, Lesson 6: Direct and indirect objects (GRAM.L06.06). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the chesed sale: coats, scarves and mittens for families).
   The rules taught, each checked against words that could break it:
   - A direct object gets the action of an action verb. Ask: what? or whom? after the verb. Breakers: a word after a linking verb
     ('Akiva is the editor': no linking verb in this lesson); a word that tells where or when ('We sent a card home', 'carried
     boxes inside'): used only as wrong choices, never as an object.
   - An indirect object tells to whom or for whom. It comes between the verb and the direct object, and only when there is one.
   - With to or for in front, the word is not an indirect object ('Ezra sold a coat to Akiva'): the grade-book rule, taught in
     teach 3 and checked in the Who's right?.
   TWO-RIGHT TEST: every 'What job does the bold word do?' sentence has one subject, one action verb, at most one indirect and
   one direct object, so each bold word has one job; every 'Which one has an indirect object?' has exactly one line without to or
   for in front of the person; the builds ask for an indirect object, so the to/for line is wrong there, but the oops fix
   ('Fix it.') accepts both right fixes (alt); every build that starts with a name has no turned-round right order (MISTAKES 80).
   Who's right?: Avrumi right in Together, Yehuda in the check (MISTAKES 85). Builds on: Level 6, Lesson 1 (subjects and
   predicates). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var JOB = 'What job does the bold word do?';
var OBJ3 = ['the direct object', 'the indirect object', 'the subject'];
var HASIO = 'Which one has an indirect object?';
var IOB = 'Build it with an indirect object.';
var DO2 = 'Tap the 2 direct objects.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-6', code: 'GRAM.L06.06', per: 5,
  skill: 'I can find direct and indirect objects.',
  builds: 'Level 6, Lesson 1: subjects and predicates',
  game: { game: 'switch-yard', skill: 'GRAM.L06.06' },
  alt: {
    'Ezra sold Akiva a coat.': ['Akiva sold Ezra a coat.'], 'Yisroel sent Zeidy a letter.': ['Zeidy sent Yisroel a letter.'], 'Yisroel handed Rabbi Rosen the list.': ['Rabbi Rosen handed Yisroel the list.'],
    'Ezra gave Akiva a coat.': ['Ezra gave a coat to Akiva.'],   /* the oops fix: both fixes are right */
    'Akiva sold Menachem a hat.': ['Akiva sold Menachem a coat.', 'Menachem sold Akiva a hat.', 'Menachem sold Akiva a coat.'] },   /* his own line */
  photos: [['/pics/lang-mech7-coat-rack.webp', 'A boy holds up a warm coat from the rack'], ['/pics/lang-mech7-chesed-sale.webp', 'Boys set out blankets, scarves and rugelach at the chesed sale']],
  hook: { label: 'Objects', title: 'Who got the <em>coat</em>?',
    pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the rack',
    pair: [{ text: 'Ezra sold a coat.' }, { text: 'Ezra sold <b>Yisroel</b> a coat.' }],
    point: 'Number 2 tells who got the coat: <b>Yisroel</b>. He is the indirect object.',
    lines: ['Ezra sold a coat.', 'Ezra sold Yisroel a coat.'] },
  hookb: P(JOB, 'Ezra sold Yisroel a <b>coat</b>.', OBJ3, 0, 'Sold what? A <b>coat</b>: the direct object.', { pay: 'Direct object!' }),
  warm: [
    P('Which word is the simple subject?', '<b>The boys at the sale folded coats.</b>', ['boys', 'sale', 'coats'], 0, 'Who folded? The <b>boys</b>.'),
    P('Which word is the simple predicate?', '<b>Yisroel wrapped the warm gloves.</b>', ['Yisroel', 'wrapped', 'gloves'], 1, 'What did Yisroel do? He <b>wrapped</b>: the verb is the simple predicate.')
  ],
  teach: [
    { label: 'direct object', title: 'The direct <em>object</em>', text: 'Ezra sold a warm coat.',
      steps: [['The action verb is <b>sold</b>.', [1], 'hA'], ['Sold what? A <b>coat</b>. The coat gets the action.', [4], 'hB']],
      end: 'The direct object gets the action. Ask: what? or whom? after the verb.' },
    { label: 'indirect object', title: 'The indirect <em>object</em>', text: 'Ezra handed Yisroel a warm coat.',
      steps: [['Handed what? A <b>coat</b>: the direct object.', [5], 'hA'], ['Handed it to whom? <b>Yisroel</b>: the indirect object.', [2], 'hB']],
      end: 'The indirect object tells to whom or for whom. It comes between the verb and the direct object.' },
    { label: 'to or for', title: 'With <em>to</em>, no indirect object', vs: 'Ezra handed Yisroel a coat.', text: 'Ezra handed a coat to Yisroel.',
      steps: [['Handed what? A <b>coat</b>: still the direct object.', [3], 'hA'], ['Now <b>to</b> comes before Yisroel.', [4, 5], 'hB']],
      end: 'With to or for in front, the word is not an indirect object.' }
  ],
  we: [
    P(JOB, 'Akiva sold <b>Menachem</b> a scarf.', OBJ3, 1, 'Sold a scarf to whom? <b>Menachem</b>: the indirect object.', { hint: 'Sold what? Sold it to whom?' }),
    T('We packed hats and mittens.', ['hats', 'mittens'], DO2, 'Packed what? <b>Hats</b> and <b>mittens</b>.', { hint: 'Ask: packed what?' }),
    P(HASIO, '', ['Ezra gave the coat to Akiva.', 'Ezra gave Akiva the coat.', 'Ezra gave the coat away.'], 1, '<b>Akiva</b> comes between the verb and the coat, with no <b>to</b>.', { hint: 'Look for a person right after the verb.' }),
    W('Who is right?', '<b>Yisroel brought the boys hot cocoa.</b> What is boys?', ['Avrumi', 'The indirect object. The boys got the cocoa.'], ['Yehuda', 'The direct object. It comes right after brought.'], 0, 'Brought what? <b>Cocoa</b>: the direct object. For whom? <b>The boys</b>: the indirect object.', { c: ['Binyamin', 'The subject. The boys did it.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: find the direct object', 'Level 2: find the indirect object', 'Level 3: build it'],
  L1: [
    T('Menachem folded the scarves.', ['scarves'], 'Tap the direct object.', 'Folded what? The <b>scarves</b>: the direct object.'),
    P(JOB, 'The <b>fathers</b> bought coats.', OBJ3, 2, 'Who bought? The <b>fathers</b>: the subject.'),
    T('Rabbi Rosen thanked Akiva.', ['Akiva'], 'Tap the direct object.', 'Thanked whom? <b>Akiva</b>: the direct object.'),
    T('The boys sorted hats and gloves.', ['hats', 'gloves'], DO2, 'Sorted what? <b>Hats</b> and <b>gloves</b>.'),
    T('Akiva hung the coats and the scarves.', ['coats', 'scarves'], DO2, 'Hung what? The <b>coats</b> and the <b>scarves</b>.'),
    T('Yisroel counted the money.', ['money'], 'Tap the direct object.', 'Counted what? The <b>money</b>.'),
    T('The fathers carried boxes inside.', ['boxes'], 'Tap the direct object.', 'Carried what? <b>Boxes</b>. <b>Inside</b> tells where.')
  ],
  L2: [
    T('Akiva sold Menachem mittens.', ['Menachem'], 'Tap the indirect object.', 'Sold mittens to whom? <b>Menachem</b>: the indirect object.'),
    T('Ezra handed the boys programs.', ['boys'], 'Tap the indirect object.', 'Handed programs to whom? The <b>boys</b>: the indirect object.'),
    T('Yisroel gave Zeidy a scarf.', ['scarf'], 'Tap the direct object.', 'Gave what? A <b>scarf</b>: the direct object.'),
    P(HASIO, '', ['We sent a card to Zeidy.', 'We sent Zeidy a card.', 'We sent a card home.'], 1, '<b>Zeidy</b> comes right after the verb, with no <b>to</b>.'),
    P(HASIO, '', ['Rabbi Rosen gave the choir a prize.', 'Rabbi Rosen gave a prize to the choir.', 'Rabbi Rosen gave a speech.'], 0, '<b>The choir</b> comes right after the verb, with no <b>to</b>.'),
    T('Akiva gave Ezra and Menachem scarves.', ['Ezra', 'Menachem'], 'Tap the 2 indirect objects.', 'Gave scarves to whom? <b>Ezra</b> and <b>Menachem</b>.'),
    T('Abba bought us new gloves.', ['us'], 'Tap the indirect object.', 'Bought gloves for whom? <b>Us</b>.')
  ],
  L3: [
    B('Ezra sold Akiva a coat.', IOB, '<b>Akiva</b> goes right after <b>sold</b>. No <b>to</b>.', ['to'], { show: S('Ezra sold a coat to Akiva.') }),
    B('Menachem handed the boys programs.', IOB, '<b>The boys</b> go right after <b>handed</b>. No <b>to</b>.', ['to'], { show: S('Menachem handed programs to the boys.') }),
    B('Abba bought us hot cocoa.', IOB, '<b>Us</b> goes right after <b>bought</b>. No <b>for</b>.', ['for'], { show: S('Abba bought hot cocoa for us.') }),
    B('Rabbi Rosen gave the choir a prize.', IOB, '<b>The choir</b> goes right after <b>gave</b>. No <b>to</b>.', ['to'], { show: S('Rabbi Rosen gave a prize to the choir.') }),
    B('Yisroel sent Zeidy a letter.', IOB, '<b>Zeidy</b> goes right after <b>sent</b>. No <b>to</b>.', ['to'], { show: S('Yisroel sent a letter to Zeidy.') }),
    B('We made the fathers a sign.', IOB, '<b>The fathers</b> go right after <b>made</b>. No <b>for</b>.', ['for'], { show: S('We made a sign for the fathers.') })
  ],
  big: { label: 'Fix the sale report', pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out blankets, scarves and rugelach at the chesed sale',
    lines: ['<b>Akiva\'s sale report:</b>', 'We sold coats and mittens. Ezra handed a scarf to every boy. Rabbi Rosen gave a note to the fathers. Abba bought cocoa for the workers.'],
    steps: [
      B('Ezra handed every boy a scarf.', IOB, '<b>Every boy</b> goes right after <b>handed</b>. No <b>to</b>.', ['to'], { from: 'Ezra handed a scarf to every boy.', to: 'Ezra handed every boy a scarf.' }),
      B('Rabbi Rosen gave the fathers a note.', IOB, '<b>The fathers</b> go right after <b>gave</b>. No <b>to</b>.', ['to'], { from: 'Rabbi Rosen gave a note to the fathers.', to: 'Rabbi Rosen gave the fathers a note.' }),
      B('Abba bought the workers cocoa.', IOB, '<b>The workers</b> go right after <b>bought</b>. No <b>for</b>.', ['for'], { from: 'Abba bought cocoa for the workers.', to: 'Abba bought the workers cocoa.' }),
      T('We sold coats and mittens.', ['coats', 'mittens'], DO2, 'Sold what? <b>Coats</b> and <b>mittens</b>.', { show: S('The note says: <b>We sold coats and mittens.</b>') }),
      B('Akiva sold Menachem a hat.', 'Add a line. Pick hat or coat.', 'Sold to whom? <b>Menachem</b>: the indirect object.', ['coat'], { to: '*', show: S('Akiva sold Menachem a ___. (Pick hat or coat.)') })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Ezra gave to Akiva a coat.</b>',
    opts: ['The to is in the wrong place.', 'It needs a comma after gave.', 'Nothing is wrong with it.'], right: 0,
    why: 'Drop <b>to</b>: <b>Ezra gave Akiva a coat.</b> Or move it: <b>Ezra gave a coat to Akiva.</b>', pay: 'Fixed!',
    fix: B('Ezra gave Akiva a coat.', 'Fix it. Build it.', 'An indirect object has no <b>to</b>: <b>Ezra gave Akiva a coat.</b>', ['to']) },
  mixed: [
    P('Which one is a compound sentence?', '', ['The boys sold coats and hats.', 'The boys sold coats, and the fathers paid.', 'The boys and fathers sold coats.'], 1, 'Two sentences joined by a comma and <b>and</b>.'),
    P('Which noun is a collective noun?', '<b>The choir sold scarves to the boys.</b>', ['choir', 'scarves', 'boys'], 0, 'A <b>choir</b> names a group as one.'),
    P('Which word is the indirect object?', '<b>Menachem handed Zeidy a program.</b>', ['Menachem', 'Zeidy', 'program'], 1, 'Handed a program to whom? <b>Zeidy</b>.'),
    P('Which one is right?', '', ['The boys\' coats hung by the door.', 'The boys coats hung by the door.', 'The boys\'s coats hung by the door.'], 0, 'Coats of the boys: <b>boys\'</b>.')
  ],
  check: [
    T('Akiva sold Ezra a hat.', ['Ezra'], 'Tap the indirect object.', 'Sold a hat to whom? <b>Ezra</b>: the indirect object.'),
    T('Menachem brought the boys cocoa.', ['cocoa'], 'Tap the direct object.', 'Brought what? <b>Cocoa</b>: the direct object.'),
    P(HASIO, '', ['Menachem gave the choir cocoa.', 'Menachem gave cocoa to the choir.', 'Menachem gave a speech.'], 0, '<b>The choir</b> comes right after the verb, with no <b>to</b>.'),
    T('The boys folded shirts and sweaters.', ['shirts', 'sweaters'], DO2, 'Folded what? <b>Shirts</b> and <b>sweaters</b>.'),
    B('Yisroel handed Rabbi Rosen the list.', IOB, '<b>Rabbi Rosen</b> goes right after <b>handed</b>. No <b>to</b>.', ['to'], { show: S('Yisroel handed the list to Rabbi Rosen.') }),
    P(JOB, 'The <b>workers</b> packed boxes.', OBJ3, 2, 'Who packed? The <b>workers</b>: the subject.'),
    T('Ezra wrapped the gloves.', ['gloves'], 'Tap the direct object.', 'Wrapped what? The <b>gloves</b>.'),
    T('Zeidy made us a sign.', ['us'], 'Tap the indirect object.', 'Made a sign for whom? <b>Us</b>.'),
    T('Rabbi Rosen thanked Ezra and Akiva.', ['Ezra', 'Akiva'], DO2, 'Thanked whom? <b>Ezra</b> and <b>Akiva</b>.'),
    W('Who is right?', '<b>Ezra sold a coat to Akiva.</b> What is Akiva?', ['Avrumi', 'The indirect object. He got the coat.'], ['Yehuda', 'Not an indirect object. To comes before him.'], 1, 'With <b>to</b> in front, <b>Akiva</b> is not an indirect object.', { c: ['Binyamin', 'The direct object. Sold whom? Akiva.'] }),
    B('We sent the families a letter.', IOB, '<b>The families</b> go right after <b>sent</b>. No <b>to</b>.', ['to'], { show: S('We sent a letter to the families.') }),
    P(HASIO, '', ['Akiva bought a hat for Ezra.', 'Akiva bought a hat.', 'Akiva bought Ezra a hat.'], 2, '<b>Ezra</b> comes right after the verb, with no <b>for</b>.')
  ],
  done: { say: 'I can find direct and indirect objects!', pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the rack',
    made: 'Akiva\'s sale report, fixed', home: 'Say a sentence: I gave ___ a ___.' }
});
