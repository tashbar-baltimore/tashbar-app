/* v2/app/grammar/g4-10.js: Grammar Level 4, Lesson 10: Possessive nouns (GRAM.L04.10). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - One owner: add 's (the rebbe's box, Avrumi's drawing, the crew's boat).
   - More than one owner, and the plural ends in s: add only ' (the boys' notebook, the sailors' ropes).
   - More than one owner, and the plural has no s: add 's (the men's coats, the children's books, the geese's pond).
   - A plural that owns nothing has no apostrophe (the boys ran; coats).
   No owner ends in s when there is one of him (no James or bus): books differ on James' and James's.
   No "its" (a pronoun, Level 4 pronoun lessons). Every "which word fits" says how many owners in brackets, so the
   answer comes from the meaning, not a guess. Builds on: Level 4, Lessons 8 and 9: plural nouns.
   Engine: gr-unit.js. Story: Book B1, The Empty Silver Box (the clues go to the Rav). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var OM = ['One owner', 'Many owners'];
var OMS = 'Sort: one owner or many?';
var FITS = 'Which word fits?';
var NEEDA = 'Which word needs an apostrophe?';
var OWN = 'Build it. Pick the owner word.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-10', code: 'GRAM.L04.10',
  skill: 'I can write possessive nouns for one owner and for many.',
  builds: 'Level 4, Lessons 8 and 9: plural nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L04.10' },
  alt: { "Here is the rebbe's esrog box.": ["Here is our rebbe's esrog box."] },
  photos: [['/pics/core-c45-b1-cover.webp', 'Four boys stare into an empty silver box'], ['/pics/core-c45-b1-ch8.webp', 'The boys crowd the doorway of the Rav\'s office with a notebook and a drawing'], ['/pics/core-c45-b1-ch9b.webp', 'Rabbi Feldman and the six boys lean in, delighted, around his desk']],
  hook: { label: 'Whose is it?', title: 'Who <em>owns</em> it?',
    pic: '/pics/core-c45-b1-cover.webp', alt: 'Four boys stare into an empty silver box',
    pair: [{ text: 'The <b>rebbe\'s</b> box' }, { text: 'The <b>boys\'</b> notebook' }], point: 'The apostrophe shows who owns it: one rebbe, or all the boys.',
    lines: ['The <b>rebbe\'s</b> box: it belongs to the rebbe.', 'The <b>boys\'</b> notebook: it belongs to all the boys.', 'Today: show who <b>owns</b> it.'] },
  hookb: P('Who owns the silver box?', '<b>the rebbe\'s silver box</b>', ['the rebbe', 'the boys', 'the custodian'], 0, 'The <b>\'s</b> on <b>rebbe\'s</b> shows it belongs to the rebbe.', { pay: 'The rebbe\'s box!' }),
  warm: [
    P('Pick the plural of child.', '', ['children', 'childrens', 'childs'], 0, '<b>Child</b> changes to <b>children</b>.'),
    P('Pick the plural of class.', '', ['classs', 'classes', 'classies'], 1, '<b>Class</b> ends in s: add -es. <b>Classes</b>.')
  ],
  teach: [
    { label: 'one owner', title: 'One owner: add <em>\'s</em>.', text: 'The rebbe\'s box was empty.',
      steps: [['Who owns the box? The <b>rebbe</b>, one person.', [1], 'hA'], ['One owner: add an apostrophe and s: <b>rebbe\'s</b>.', [1], 'hD'], ['The box belongs to the rebbe.', [2], 'hB']],
      end: 'One owner: add \'s. The rebbe\'s box.' },
    { label: 'many owners', title: 'Many owners? Add just an <em>apostrophe</em>.', text: 'The boys\' notebook was hidden.',
      steps: [['Who owns it? The <b>boys</b>, more than one.', [1], 'hA'], ['<b>Boys</b> already ends in s. Add just <b>\'</b>: <b>boys\'</b>.', [1], 'hD'], ['The notebook belongs to all the boys.', [2], 'hB']],
      end: 'A plural that ends in s: add just \'. The boys\' notebook.' },
    { label: 'men\'s and children\'s', title: 'A plural with no s? Add <em>\'s</em>.', text: 'The men\'s coats were wet.',
      steps: [['<b>Men</b> is plural, but it has no s.', [1], 'hA'], ['So add <b>\'s</b>: <b>men\'s</b>.', [1], 'hD'], ['<b>Coats</b> just means more than one coat. No apostrophe.', [2], 'hB']],
      end: 'Men\'s, children\'s: a plural with no s adds \'s.' }
  ],
  we: [
    P('Who owns the notebook?', '<b>the boys\' notebook</b>', ['just one boy', 'many boys', 'we cannot tell'], 1, 'The apostrophe comes after the s: <b>boys\'</b>. Many boys own it.', { keep: true, hint: 'Where is the apostrophe?' }),
    P(FITS, '<b>The ___ keys jingled.</b> (one custodian)', ['custodians\'', 'custodian\'s', 'custodians'], 1, 'One owner: add \'s. <b>Custodian\'s</b>.', { hint: 'One owner or many?' }),
    B('The boys\' notebook was hidden.', OWN, 'Many boys, and boys ends in s: add just \'. <b>Boys\'</b>.', ['boy\'s', 'boys'], { show: S('(Many boys own it.) The ___ notebook was hidden.'), hint: 'Many owners. Does the word end in s?' }),
    W('Who is right?', '<b>Two dogs: the ___ bones</b>', ['Yehuda', 'dogs\''], ['Avrumi', 'dog\'s'], 0, 'Two dogs, and dogs ends in s: <b>dogs\'</b>.', { c: ['Tzvi Hirsch', 'dogs'], hint: 'How many dogs?', pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: one owner or many?', 'Level 2: pick the owner word', 'Level 3: build it right'],
  L1: [
    So(OMS, OM, [['the boy\'s hat', 0], ['the boys\' hats', 1], ['the rebbe\'s desk', 0], ['the sailors\' boat', 1]], 'One owner: <b>boy\'s, rebbe\'s</b>. Many: <b>boys\', sailors\'</b>.'),
    So(OMS, OM, [['the men\'s coats', 1], ['the man\'s coat', 0], ['the children\'s toys', 1], ['the child\'s toy', 0]], 'Many: <b>men\'s, children\'s</b> (plurals with no s). One: <b>man\'s, child\'s</b>.'),
    P('Who owns the boat?', '<b>the sailors\' boat</b>', ['just one sailor', 'many sailors', 'we cannot tell'], 1, 'The apostrophe comes after the s: many sailors.', { keep: true }),
    P('Who owns the drawing?', '<b>Avrumi\'s drawing</b>', ['one boy', 'many boys', 'we cannot tell'], 0, '<b>Avrumi\'s</b>: one boy owns it.', { keep: true }),
    P('How many dogs own the bowls?', '<b>the dogs\' bowls</b>', ['just one dog', 'two or more', 'we cannot tell'], 1, 'The apostrophe comes after the s: more than one dog.', { keep: true }),
    W('Who is right?', '<b>the geese\'s pond</b>', ['Avrumi', 'It is just one goose.'], ['Binyamin', 'It is many geese.'], 1, '<b>Geese</b> means many. A plural with no s adds \'s.', { c: ['Dovid', 'We cannot tell.'] })
  ],
  L2: [
    P(FITS, '<b>The ___ box was silver.</b> (one rebbe)', ['rebbes\'', 'rebbe\'s', 'rebbes'], 1, 'One owner: <b>rebbe\'s</b>.'),
    P(FITS, '<b>The ___ lunches were packed.</b> (many boys)', ['boy\'s', 'boyses', 'boys\''], 2, 'Many boys, ends in s: <b>boys\'</b>.'),
    P(FITS, '<b>The ___ coats hung up.</b> (many men)', ['mens\'', 'men\'s', 'mans\''], 1, '<b>Men</b> has no s: add \'s. <b>Men\'s</b>.'),
    P(FITS, '<b>The ___ room was full.</b> (many children)', ['children\'s', 'childrens\'', 'childs\''], 0, '<b>Children</b> has no s: add \'s. <b>Children\'s</b>.'),
    P(NEEDA, '<b>The custodians keys jingled.</b>', ['custodians', 'keys', 'jingled'], 0, 'The keys belong to the custodian. <b>Keys</b> owns nothing.'),
    P(NEEDA, '<b>Dovids ruler slid under the radiator.</b>', ['ruler', 'Dovids', 'radiator'], 1, 'The ruler belongs to Dovid: <b>Dovid\'s</b>.')
  ],
  L3: [
    B('The rebbe\'s box was empty.', OWN, 'One owner: <b>rebbe\'s</b>.', ['rebbes', 'rebbes\''], { show: S('(One rebbe owns it.) The ___ box was empty.') }),
    B('The boys\' coats were wet.', OWN, 'Many boys, ends in s: <b>boys\'</b>.', ['boy\'s', 'boys'], { show: S('(Many boys own them.) The ___ coats were wet.') }),
    B('The men\'s boat was big.', OWN, '<b>Men</b> has no s: <b>men\'s</b>.', ['mens\'', 'man\'s'], { show: S('(Many men own it.) The ___ boat was big.') }),
    B('Avrumi\'s drawing had a dot.', OWN, 'One owner: <b>Avrumi\'s</b>.', ['Avrumis', 'Avrumis\''], { show: S('(Avrumi owns it.) ___ drawing had a dot.') }),
    B('The children\'s books fell.', OWN, '<b>Children</b> has no s: <b>children\'s</b>.', ['childrens\'', 'childs'], { show: S('(Many children own them.) The ___ books fell.') }),
    B('The custodian\'s keys jingled.', OWN, 'One owner: <b>custodian\'s</b>.', ['custodians\'', 'custodians'], { show: S('(One custodian owns them.) The ___ keys jingled.') })
  ],
  big: { label: 'Label the clues', pic: '/pics/core-c45-b1-ch8.webp', alt: 'The boys crowd the doorway of the Rav\'s office with a notebook and a drawing',
    lines: ['<b>Clues for the Rav:</b>', 'We came to the Ravs office. We have Avrumis drawing. We have the boys notebook. Here is the rebbes esrog box.'],
    steps: [
      T('We came to the Ravs office. We have Avrumis drawing. We have the boys notebook. Here is the rebbes esrog box.', ['Ravs', 'Avrumis', 'boys', 'rebbes'], 'Tap the 4 owner words missing an apostrophe.', 'Owners: <b>the Rav\'s, Avrumi\'s, the boys\', the rebbe\'s</b>.', { pay: 'You found all four!' }),
      B('We came to the Rav\'s office.', 'Fix it. One Rav owns it.', 'One owner: <b>Rav\'s</b>.', ['Ravs', 'Ravs\''], { from: 'We came to the Ravs office.', to: 'We came to the Rav\'s office.' }),
      B('We have Avrumi\'s drawing.', 'Fix it. Avrumi owns it.', 'One owner: <b>Avrumi\'s</b>.', ['Avrumis'], { from: 'We have Avrumis drawing.', to: 'We have Avrumi\'s drawing.' }),
      B('We have the boys\' notebook.', 'Fix it. Many boys own it.', 'Many boys, ends in s: <b>boys\'</b>.', ['boy\'s', 'boys'], { from: 'We have the boys notebook.', to: 'We have the boys\' notebook.' }),
      B('Here is the rebbe\'s esrog box.', 'Fix the last line. One rebbe owns it.', 'One owner: <b>rebbe\'s</b>. You may say <b>our</b> rebbe.', ['our', 'rebbes', 'rebbes\''], { from: 'Here is the rebbes esrog box.', to: '*' })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The two boy\'s hats were wet.</b>',
    opts: ['Two boys own them. It should be boys\'.', 'It needs no apostrophe at all: just boys hats.', 'Nothing is wrong with it.'], right: 0,
    why: 'Two boys, and boys ends in s: <b>The two boys\' hats were wet.</b>', pay: 'Boys\'!',
    fix: B('The two boys\' hats were wet.', 'Fix it. Build it.', 'Many owners, ends in s: <b>boys\'</b>.', ['boy\'s', 'boys']) },
  mixed: [
    P('Pick the plural of goose.', '', ['gooses', 'geese', 'geeses'], 1, '<b>Goose</b> changes to <b>geese</b>.'),
    P('Which one fixes the run-on?', '<b>The box was empty we looked everywhere.</b>', ['The box was empty. We looked everywhere.', 'The box was empty, we looked everywhere.', 'The box. Was empty we looked everywhere.'], 0, 'A period after <b>empty</b>, and a capital on <b>We</b>.'),
    P('Which part needs capitals?', '<b>We gave the drawing to rabbi feldman.</b>', ['gave the drawing', 'rabbi feldman', 'we'], 1, '<b>Rabbi Feldman</b> is a special name.')
  ],
  check: [
    So(OMS, OM, [['the sailor\'s rope', 0], ['the sailors\' ropes', 1], ['the boy\'s cap', 0], ['the boys\' caps', 1]], 'One owner: <b>sailor\'s, boy\'s</b>. Many: <b>sailors\', boys\'</b>.'),
    P(FITS, '<b>The ___ desk was neat.</b> (one rebbe)', ['rebbe\'s', 'rebbes\'', 'rebbes'], 0, 'One owner: <b>rebbe\'s</b>.'),
    P('Who owns the toys?', '<b>the children\'s toys</b>', ['just one child', 'many children', 'we cannot tell'], 1, '<b>Children</b> means many. A plural with no s adds \'s.', { keep: true }),
    B('The boys\' bikes were outside.', OWN, 'Many boys, ends in s: <b>boys\'</b>.', ['boy\'s', 'boys'], { show: S('(Many boys own them.) The ___ bikes were outside.') }),
    W('Who is right?', '<b>One cat: the ___ bowl</b>', ['Dovid', 'cat\'s'], ['Avrumi', 'cats\''], 0, 'One owner: <b>cat\'s</b>.', { c: ['Yehuda', 'cats'] }),
    P(NEEDA, '<b>Nossons cap fell downstairs.</b>', ['Nossons', 'cap', 'downstairs'], 0, 'The cap belongs to Nosson: <b>Nosson\'s</b>.'),
    So(OMS, OM, [['the geese\'s pond', 1], ['the goose\'s egg', 0], ['the men\'s boat', 1], ['the man\'s net', 0]], 'Many: <b>geese\'s, men\'s</b>. One: <b>goose\'s, man\'s</b>.'),
    P(FITS, '<b>The ___ coats were warm.</b> (many men)', ['mens\'', 'man\'s', 'men\'s'], 2, '<b>Men</b> has no s: add \'s. <b>Men\'s</b>.'),
    B('Dovid\'s ruler was long.', OWN, 'One owner: <b>Dovid\'s</b>.', ['Dovids', 'Dovids\''], { show: S('(Dovid owns it.) ___ ruler was long.') }),
    P(FITS, '<b>The ___ lunches smelled good.</b> (many boys)', ['boys\'', 'boy\'s', 'boyses'], 0, 'Many boys, ends in s: <b>boys\'</b>.'),
    B('The children\'s room was quiet.', OWN, '<b>Children</b> has no s: <b>children\'s</b>.', ['childrens\'', 'childs'], { show: S('(Many children own it.) The ___ room was quiet.') }),
    P(NEEDA, '<b>The rebbes desk was spotless.</b>', ['rebbes', 'desk', 'spotless'], 0, 'The desk belongs to the rebbe. <b>Desk</b> owns nothing.')
  ],
  done: { say: 'I can show who owns it!', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'Rabbi Feldman and the six boys lean in, delighted, around his desk',
    made: 'The clues, labeled for the Rav', home: 'Name three things at home and who owns them: Abba\'s chair.' }
});
