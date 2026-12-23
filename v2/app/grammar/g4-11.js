/* v2/app/grammar/g4-11.js: Grammar Level 4, Lesson 11: Plurals or possessives (MECH.L04.01). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - A word that owns the next word gets the mark: one owner 's (Zeidy's map), many owners ending in s just ' (the boys' notes),
     many owners with no s 's (the men's caps).
   - A plural that owns nothing has no mark at all (two maps, three photos, the boxes).
   Left out on purpose: its / it's (pronouns, later), years and letters (1900s, two A's: books differ), owners that end
   in s when there is one of him (James). Every blank that needs an owner says who owns it in brackets, so he decides
   by the meaning. Sorts and taps show the words with no marks (MISTAKES 32), so the answer never shows by its look.
   Builds on: Level 4, Lesson 10: possessive nouns.
   MONDAY QA (Meir, 2026-12-22, seat GR4-11-QA): a fourth Watch me teaches many owners on real words (boys', men's) before any task uses it;
   Together adds a men's item; builds show the first word with its capital, have an Undo, and take Backspace and Enter; archivists -> sailors.
   Line edit (Meir 10:56-10:59 ET, session_01BjE2DZPMKpxchupFR7xAEX): the real word apostrophe every time, never "mark"; "belongs to", never
   "a word owns the next word"; the rule is shown with the long way and the short way side by side (the map that belongs to Zeidy / Zeidy's map).
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (the box, the map, the old photo). */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
/* MONDAY QA (Meir): every build shows its first word with its real capital, has an Undo, and takes keys (Backspace, Enter) */
var B = function () { var it = GR.build.apply(null, arguments); it.low = false; it.undo = true; return it; };
var BINS = ['Add \'s', 'Add just \'', 'No apostrophe'];
var SORT = 'Sort: what does each one need?';
var FITS = 'Which word fits?';
var NEEDT = 'Tap every word that needs an apostrophe.';
var FIXB = 'Fix the apostrophes. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-11', shufPicks: true, code: 'MECH.L04.01',
  skill: 'I can tell when a word needs an apostrophe.',
  builds: 'Level 4, Lesson 10: possessive nouns',
  game: { game: 'case', skill: 'MECH.L04.01' },
  alt: { "Zeidy's photo shows a young man.": ["Zeidy's photo shows a young man in a cap.", "Yehuda's photo shows a young man."] },
  photos: [['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night'], ['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-ch6-tape.webp', 'Two boys tape the key back under the box in the attic']],
  hook: { label: 'Belongs, or just many?', title: 'Does it <em>belong</em> to someone?',
    pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    pair: [{ text: '<b>Zeidy\'s</b> photo' }, { text: '<b>Two photos</b>' }], point: 'The photo belongs to Zeidy, so we write Zeidy\'s photo. Two photos are just more than one: no apostrophe.',
    lines: ['The photo belongs to Zeidy. We write <b>Zeidy\'s</b> photo.', 'This small sign <b>\'</b> is an <b>apostrophe</b>. It shows the photo belongs to him.', '<b>Two photos</b>: just more than one. No apostrophe.'] },
  hookb: P('Whose box is it?', '<b>Zeidy\'s box</b>', ['Zeidy', 'Yehuda', 'we cannot tell'], 0, 'The apostrophe and s in <b>Zeidy\'s</b> show the box belongs to Zeidy.', { pay: 'Zeidy\'s box!', keep: true }),
  warm: [
    P('Pick the word for more than one box.', '', ['boxs', 'boxes', 'box\'s'], 1, '<b>Box</b> ends in x: add -es. <b>Boxes</b>. No apostrophe.'),
    P(FITS, '<b>The ___ cap was gray.</b> (one man)', ['man\'s', 'mans', 'mans\''], 0, 'The cap belongs to one man: add an apostrophe and s. <b>Man\'s</b>.')
  ],
  teach: [
    { label: 'more than one', title: 'Just more than one? <em>No</em> apostrophe.', text: 'Zeidy kept two maps in the attic.',
      steps: [['Two <b>maps</b>: more than one map.', [3], 'hA'], ['Does something belong to the maps? No.', [3], 'hB'], ['So no apostrophe. Just add s: <b>maps</b>.', [3], 'hD']],
      end: 'Just more than one? Add s. No apostrophe.' },
    { label: 'it belongs to him', title: 'It belongs to him? Add an <em>apostrophe</em>.', text: 'Zeidy\'s map showed the harbor.',
      vs: 'The map that belongs to Zeidy showed the harbor.',
      steps: [['The map belongs to <b>Zeidy</b>. That is a long way to say it.', [1], 'hB'], ['The short way: <b>Zeidy\'s</b> map. Add <b>\'s</b> to Zeidy.', [0], 'hD'], ['This small sign <b>\'</b> is an apostrophe. It shows the map belongs to him.', [0], 'hA']],
      end: 'Something belongs to him? Add an apostrophe and s: Zeidy\'s.' },
    { label: 'belongs to many', title: 'Belongs to many? Look at the <em>last letter</em>.', text: 'The boys\' notes and the men\'s caps were on the table.',
      steps: [['The notes belong to many <b>boys</b>. <b>Boys</b> ends in s, so add just an apostrophe: <b>boys\'</b>.', [1], 'hA'],
        ['The caps belong to many <b>men</b>. <b>Men</b> does not end in s, so add <b>\'s</b>: <b>men\'s</b>.', [5], 'hD'],
        ['<b>Notes</b> and <b>caps</b>: just more than one. No apostrophe.', [2, 6], 'hB']],
      end: 'It belongs to many? Ends in s: add just \'. No s at the end: add \'s.' },
    { label: 'both in one', title: 'Ask: does something <em>belong</em> to it?', text: 'The boys\' notes filled two pages.',
      steps: [['The notes belong to the boys. Add an apostrophe to boys: <b>boys\'</b>.', [1], 'hD'], ['Nothing belongs to the <b>notes</b>. No apostrophe.', [2], 'hB'], ['<b>Pages</b>: just more than one. No apostrophe.', [5], 'hB']],
      end: 'Something belongs to it? Apostrophe. Just more than one? No apostrophe.' }
  ],
  we: [
    P(FITS, '<b>Yehuda found three ___ in the box.</b>', ['photo\'s', 'photos', 'photos\''], 1, 'Nothing belongs to the photos. Just more than one: <b>photos</b>.', { hint: 'Does something belong to the photos?' }),
    T('Zeidys box had two of Yehudas maps.', ['Zeidys', 'Yehudas'], NEEDT, 'The box belongs to Zeidy: <b>Zeidy\'s</b>. The maps belong to Yehuda: <b>Yehuda\'s</b>. <b>Maps</b> is just more than one.', { hint: 'Who does each thing belong to?' }),
    P(FITS, '<b>The ___ coats hung by the door.</b> (many men)', ['men\'s', 'mens\'', 'mens'], 0, '<b>Men</b> does not end in s: add \'s. <b>Men\'s</b>.', { hint: 'Does men end in s?' }),
    B('The boys\' questions filled two pages.', FIXB, 'The questions belong to many boys: <b>boys\'</b>. <b>Pages</b> is just more than one.', ['boys', 'pages\''], { show: S('(Many boys asked the questions.) The boys questions filled two pages.'), hint: 'Who do the questions belong to?' }),
    W('Who is right?', '<b>Two ___ were in the attic.</b>', ['Binyamin', 'boxes'], ['Tzvi Hirsch', 'box\'s'], 0, 'Nothing belongs to the boxes: <b>boxes</b>, no apostrophe.', { c: ['Dovid', 'boxes\''], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: find whose it is', 'Level 2: pick the right word', 'Level 3: build it right'],
  L1: [
    T('Two lamps lit Zeidys attic and Avrumis map.', ['Zeidys', 'Avrumis'], NEEDT, 'The attic belongs to Zeidy: <b>Zeidy\'s</b>. The map belongs to Avrumi: <b>Avrumi\'s</b>. <b>Lamps</b> is just more than one.'),
    T('Nosson filled the babys bottle from two cups.', ['babys'], NEEDT, 'The bottle belongs to the baby: <b>baby\'s</b>. Nothing belongs to <b>Nosson</b> here. <b>Cups</b> is just more than one.'),
    T('The boys found two keys under Zeidys box and Yehudas bag.', ['Zeidys', 'Yehudas'], NEEDT, 'The box belongs to Zeidy: <b>Zeidy\'s</b>. The bag belongs to Yehuda: <b>Yehuda\'s</b>. <b>Boys</b> and <b>keys</b>: just more than one.'),
    T('Avrumi put the mens caps on Zeidys bed.', ['mens', 'Zeidys'], NEEDT, 'The caps belong to the men: <b>men\'s</b> (men has no s). The bed belongs to Zeidy: <b>Zeidy\'s</b>. Nothing belongs to <b>Avrumi</b> or the <b>caps</b> here.'),
    So(SORT, BINS, [['Zeidys box', 0], ['the two boys hats', 1], ['two boxes', 2], ['Yehudas map', 0]], 'Belongs to one: <b>Zeidy\'s, Yehuda\'s</b>. Belongs to many boys: <b>boys\'</b>. Just more than one: <b>boxes</b>.'),
    W('Who is right?', '<b>The photos were old.</b>', ['Dovid', 'It needs photo\'s.'], ['Binyamin', 'It needs no apostrophe.'], 1, 'Nothing belongs to the photos: no apostrophe.', { c: ['Yehuda', 'It needs photos\'.'] })
  ],
  L2: [
    P(FITS, '<b>Zeidy opened the ___ lid.</b> (one box)', ['boxes', 'box\'s', 'boxes\''], 1, 'The lid belongs to one box: <b>box\'s</b>.'),
    P(FITS, '<b>Six ___ sat at the table.</b>', ['boy\'s', 'boys\'', 'boys'], 2, 'Nothing belongs to the boys here: <b>boys</b>, no apostrophe.'),
    P(FITS, '<b>The ___ bikes were by the door.</b> (many boys)', ['boys', 'boys\'', 'boy\'s'], 1, 'The bikes belong to many boys: <b>boys\'</b>.'),
    P(FITS, '<b>Zeidy kept old ___ in the attic.</b>', ['letter\'s', 'letters', 'letters\''], 1, 'Nothing belongs to the letters: <b>letters</b>, no apostrophe.'),
    P(FITS, '<b>The ___ pages were brown.</b> (one newspaper)', ['newspapers', 'newspaper\'s', 'newspapers\''], 1, 'The pages belong to one newspaper: <b>newspaper\'s</b>.'),
    P(FITS, '<b>Two ___ helped the boys.</b>', ['sailor\'s', 'sailors\'', 'sailors'], 2, 'Nothing belongs to the sailors here: <b>sailors</b>, no apostrophe.')
  ],
  L3: [
    B('Zeidy\'s box held two maps.', FIXB, 'The box belongs to Zeidy: <b>Zeidy\'s</b>. <b>Maps</b> is just more than one.', ['Zeidys', 'map\'s'], { show: S('Zeidys box held two maps.') }),
    B('The boys\' bikes were wet.', FIXB, 'The bikes belong to many boys: <b>boys\'</b>.', ['boy\'s', 'bikes\''], { show: S('(They belong to many boys.) The boys bikes were wet.') }),
    B('Yehuda found three photos.', FIXB, 'Nothing belongs to the photos: <b>photos</b>, no apostrophe.', ['photo\'s', 'photos\''], { show: S('Yehuda found three photo\'s.') }),
    B('Nosson\'s notes had two dates.', FIXB, 'The notes belong to Nosson: <b>Nosson\'s</b>. <b>Dates</b> is just more than one.', ['Nossons', 'date\'s'], { show: S('Nossons notes had two date\'s.') }),
    B('The men\'s caps were gray.', FIXB, 'The caps belong to the men. <b>Men</b> has no s: <b>men\'s</b>. <b>Caps</b> is just more than one.', ['mens\'', 'cap\'s'], { show: S('(They belong to many men.) The mens caps were gray.') }),
    B('Avrumi drew the harbor\'s docks.', FIXB, 'The docks belong to one harbor: <b>harbor\'s</b>. <b>Docks</b> is just more than one.', ['harbors', 'dock\'s'], { show: S('(They belong to one harbor.) Avrumi drew the harbors docks.') })
  ],
  big: { label: 'Fix the clue card', pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    lines: ['<b>Yehuda\'s clue card:</b>', 'Zeidys map has a star. The star is near the docks. Two photo\'s were in the box. The boys notes fill a page.'],
    steps: [
      T('Zeidys map has a star. The star is near the docks. Two photo\'s were in the box. The boys notes fill a page.', ['Zeidys', 'photo\'s', 'boys'], 'Tap the 3 mistakes.', 'The map and the notes belong to someone: <b>Zeidy\'s, the boys\'</b>. <b>Photos</b> is just more than one: no apostrophe.', { pay: 'You found all three!' }),
      B('Zeidy\'s map has a star.', 'Fix it. The map belongs to Zeidy.', 'It belongs to one: <b>Zeidy\'s</b>.', ['Zeidys'], { from: 'Zeidys map has a star.', to: 'Zeidy\'s map has a star.' }),
      B('Two photos were in the box.', 'Fix it. The photos are just more than one.', 'Just more than one: <b>photos</b>, no apostrophe.', ['photo\'s'], { from: 'Two photo\'s were in the box.', to: 'Two photos were in the box.' }),
      B('The boys\' notes fill a page.', 'Fix it. The notes belong to many boys.', 'Many boys, and boys ends in s: <b>boys\'</b>.', ['boy\'s', 'boys'], { from: 'The boys notes fill a page.', to: 'The boys\' notes fill a page.' }),
      B('Zeidy\'s photo shows a young man.', 'Add a clue. Show whose it is.', 'The photo belongs to Zeidy: <b>Zeidy\'s</b>.', ['Zeidys', 'photo\'s'], { to: '*', show: S('(The photo belongs to Zeidy.) Zeidys photo shows a young man.') })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>The old map\'s were in Zeidy\'s attic.</b>',
    opts: ['The maps are just more than one. It should be maps.', 'Zeidy\'s needs no apostrophe. It should be Zeidys.', 'Nothing is wrong with it.'], right: 0,
    why: 'The maps are just more than one: <b>The old maps were in Zeidy\'s attic.</b>', pay: 'Maps!',
    fix: B('The old maps were in Zeidy\'s attic.', 'Fix it. Build it.', 'The maps are just more than one: <b>maps</b>. The attic belongs to Zeidy: <b>Zeidy\'s</b>.', ['map\'s', 'Zeidys']) },
  mixed: [
    P('Pick the plural of mouse.', '', ['mouses', 'mice', 'mices'], 1, '<b>Mouse</b> changes to <b>mice</b>.'),
    P('Which verb fits?', '<b>The crew ___ ready.</b>', ['is', 'are', 'be'], 0, 'A crew is one group: <b>is</b>.', { keep: true }),
    P('Which one fixes the run-on?', '<b>The lid was stuck we pulled hard.</b>', ['The lid was stuck. We pulled hard.', 'The lid was stuck, we pulled hard.', 'The lid. Was stuck we pulled hard.'], 0, 'A period after <b>stuck</b>, and a capital on <b>We</b>.')
  ],
  check: [
    T('Yehudas map showed Zeidys old street.', ['Yehudas', 'Zeidys'], NEEDT, 'The map belongs to Yehuda: <b>Yehuda\'s</b>. The street belongs to Zeidy: <b>Zeidy\'s</b>.'),
    P(FITS, '<b>Zeidy found two ___.</b>', ['key\'s', 'keys', 'keys\''], 1, 'Nothing belongs to the keys: <b>keys</b>, no apostrophe.'),
    So(SORT, BINS, [['Dovids desk', 0], ['three desks', 2], ['the two boys coats', 1], ['two coats', 2]], 'Belongs to one: <b>Dovid\'s</b>. Belongs to many boys: <b>boys\'</b>. Just more than one: <b>desks, coats</b>.'),
    B('Nosson\'s cap was wet.', FIXB, 'The cap belongs to Nosson: <b>Nosson\'s</b>.', ['Nossons', 'cap\'s'], { show: S('Nossons cap was wet.') }),
    W('Who is right?', '<b>Two ___ fell on the floor.</b>', ['Dovid', 'photo\'s'], ['Binyamin', 'photos'], 1, 'Nothing belongs to the photos: <b>photos</b>.', { c: ['Yehuda', 'photos\''] }),
    P(FITS, '<b>The ___ coats hung up.</b> (many men)', ['mens\'', 'men\'s', 'mans'], 1, '<b>Men</b> has no s: add \'s. <b>Men\'s</b>.'),
    T('Yehuda found the mens hats in Dovids bag.', ['mens', 'Dovids'], NEEDT, 'The hats belong to the men: <b>men\'s</b>. The bag belongs to Dovid: <b>Dovid\'s</b>. Nothing belongs to <b>Yehuda</b> or the <b>hats</b> here.'),
    P(FITS, '<b>Three ___ rang at once.</b>', ['phone\'s', 'phones\'', 'phones'], 2, 'Nothing belongs to the phones: <b>phones</b>.'),
    So(SORT, BINS, [['Avrumis pencil', 0], ['two pencils', 2], ['the three sailors boat', 1], ['three boats', 2]], 'Belongs to one: <b>Avrumi\'s</b>. Belongs to many sailors: <b>sailors\'</b>. Just more than one: <b>pencils, boats</b>.'),
    B('The boxes were dusty.', FIXB, 'Nothing belongs to the boxes: <b>boxes</b>, no apostrophe.', ['box\'s', 'boxes\''], { show: S('The box\'s were dusty.') }),
    W('Who is right?', '<b>One boy: the ___ hat</b>', ['Yehuda', 'boy\'s'], ['Avrumi', 'boys\''], 0, 'The hat belongs to one boy: <b>boy\'s</b>.', { c: ['Dovid', 'boys'] }),
    P(FITS, '<b>The ___ pages were torn.</b> (one book)', ['books', 'book\'s', 'books\''], 1, 'The pages belong to one book: <b>book\'s</b>.')
  ],
  done: { say: 'I know when to add an apostrophe!', pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Two boys tape the key back under the box in the attic',
    made: 'Yehuda\'s clue card, fixed', home: 'Find one word with an apostrophe on a page at home. Whose is it?' }
});
