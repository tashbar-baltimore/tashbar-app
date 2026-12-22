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
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (the box, the map, the old photo). */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
/* MONDAY QA (Meir): every build shows its first word with its real capital, has an Undo, and takes keys (Backspace, Enter) */
var B = function () { var it = GR.build.apply(null, arguments); it.low = false; it.undo = true; return it; };
var BINS = ['Add \'s', 'Add just \'', 'No mark'];
var SORT = 'Sort: what mark does each one need?';
var FITS = 'Which word fits?';
var NEEDT = 'Tap every word that needs an apostrophe.';
var FIXB = 'Fix the marks. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-11', shufPicks: true, code: 'MECH.L04.01',
  skill: 'I can tell when a word needs an apostrophe.',
  builds: 'Level 4, Lesson 10: possessive nouns',
  game: { game: 'case', skill: 'MECH.L04.01' },
  alt: { "Zeidy's photo shows a young man.": ["Zeidy's photo shows a young man in a cap.", "Yehuda's photo shows a young man."] },
  photos: [['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night'], ['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-ch6-tape.webp', 'Two boys tape the key back under the box in the attic']],
  hook: { label: 'Owner or many?', title: 'Does it <em>own</em> something?',
    pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    pair: [{ text: '<b>Zeidy\'s</b> photo' }, { text: '<b>Two photos</b>' }], point: 'Zeidy owns the photo, so it gets a mark. Two photos own nothing: no mark.',
    lines: ['<b>Zeidy\'s</b> photo: Zeidy owns it. Add the mark <b>\'</b>. It is called an <b>apostrophe</b>.', '<b>Two photos</b>: just more than one. No mark.', 'Today: a mark only for an <b>owner</b>.'] },
  hookb: P('Who owns the box?', '<b>Zeidy\'s box</b>', ['Zeidy', 'Yehuda', 'we cannot tell'], 0, 'The <b>\'s</b> on <b>Zeidy\'s</b> shows it belongs to Zeidy.', { pay: 'Zeidy\'s box!', keep: true }),
  warm: [
    P('Pick the plural of box.', '', ['boxs', 'boxes', 'box\'s'], 1, '<b>Box</b> ends in x: add -es. <b>Boxes</b>. No mark.'),
    P(FITS, '<b>The ___ cap was gray.</b> (one man)', ['man\'s', 'mans', 'mans\''], 0, 'One owner: add \'s. <b>Man\'s</b>.')
  ],
  teach: [
    { label: 'more than one', title: 'More than one? <em>No</em> mark.', text: 'Zeidy kept two maps in the attic.',
      steps: [['Two <b>maps</b>: more than one.', [3], 'hA'], ['Do the maps own something? No.', [3], 'hB'], ['So no mark. Just <b>maps</b>.', [3], 'hD']],
      end: 'A plural that owns nothing gets no mark.' },
    { label: 'an owner', title: 'An owner gets the <em>mark</em>.', text: 'Zeidy\'s map showed the harbor.',
      steps: [['Who owns the map? <b>Zeidy</b>.', [0], 'hA'], ['The owner gets <b>\'s</b>: <b>Zeidy\'s</b>.', [0], 'hD'], ['The next word is what he owns: <b>map</b>.', [1], 'hB']],
      end: 'Does it own the next word? Then add the mark.' },
    { label: 'many owners', title: 'Many owners? Look at the <em>end</em>.', text: 'The boys\' notes and the men\'s caps were on the table.',
      steps: [['Many <b>boys</b> own the notes. <b>Boys</b> ends in s, so add just <b>\'</b>: <b>boys\'</b>.', [1], 'hA'],
        ['Many <b>men</b> own the caps. <b>Men</b> does not end in s, so add <b>\'s</b>: <b>men\'s</b>.', [5], 'hD'],
        ['<b>Notes</b> and <b>caps</b> own nothing. No mark.', [2, 6], 'hB']],
      end: 'Many owners: ends in s, add just \'. No s at the end, add \'s.' },
    { label: 'both in one', title: 'Ask: does it own the <em>next word</em>?', text: 'The boys\' notes filled two pages.',
      steps: [['<b>Boys\'</b> owns <b>notes</b>. It gets a mark.', [1], 'hD'], ['<b>Notes</b> owns nothing. No mark.', [2], 'hB'], ['<b>Pages</b> owns nothing. No mark.', [5], 'hB']],
      end: 'An owner gets a mark. Just more than one gets none.' }
  ],
  we: [
    P(FITS, '<b>Yehuda found three ___ in the box.</b>', ['photo\'s', 'photos', 'photos\''], 1, 'The photos own nothing. Just more than one: <b>photos</b>.', { hint: 'Do the photos own something?' }),
    T('Zeidys box had two of Yehudas maps.', ['Zeidys', 'Yehudas'], NEEDT, 'Owners: <b>Zeidy\'s</b> box, <b>Yehuda\'s</b> maps. <b>Maps</b> owns nothing.', { hint: 'Which word owns the next word?' }),
    P(FITS, '<b>The ___ coats hung by the door.</b> (many men)', ['men\'s', 'mens\'', 'mens'], 0, '<b>Men</b> does not end in s: add \'s. <b>Men\'s</b>.', { hint: 'Does men end in s?' }),
    B('The boys\' questions filled two pages.', FIXB, 'Many boys own the questions: <b>boys\'</b>. <b>Pages</b> owns nothing.', ['boys', 'pages\''], { show: S('(Many boys asked them.) The boys questions filled two pages.'), hint: 'Which word owns the next word?' }),
    W('Who is right?', '<b>Two ___ were in the attic.</b>', ['Binyamin', 'boxes'], ['Tzvi Hirsch', 'box\'s'], 0, 'The boxes own nothing: <b>boxes</b>, no mark.', { c: ['Dovid', 'boxes\''], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: find the owner', 'Level 2: pick the right word', 'Level 3: build it right'],
  L1: [
    T('Two lamps lit Zeidys attic and Avrumis map.', ['Zeidys', 'Avrumis'], NEEDT, 'Owners: <b>Zeidy\'s</b> attic, <b>Avrumi\'s</b> map. <b>Lamps</b> owns nothing.'),
    T('Nossons gloves sat on Dovids desk.', ['Nossons', 'Dovids'], NEEDT, 'Owners: <b>Nosson\'s</b> gloves, <b>Dovid\'s</b> desk.'),
    T('The boys found two keys under Zeidys box and Yehudas bag.', ['Zeidys', 'Yehudas'], NEEDT, 'Owners: <b>Zeidy\'s</b> box, <b>Yehuda\'s</b> bag. <b>Boys</b> and <b>keys</b> own nothing.'),
    T('Avrumi put the mens caps on Zeidys bed.', ['mens', 'Zeidys'], NEEDT, 'Owners: the <b>men\'s</b> caps (men has no s), <b>Zeidy\'s</b> bed. <b>Avrumi</b> and <b>caps</b> own nothing.'),
    So(SORT, BINS, [['Zeidys box', 0], ['the two boys hats', 1], ['two boxes', 2], ['Yehudas map', 0]], 'One owner: <b>Zeidy\'s, Yehuda\'s</b>. Many owners: <b>boys\'</b>. Owns nothing: <b>boxes</b>.'),
    W('Who is right?', '<b>The photos were old.</b>', ['Dovid', 'It needs photo\'s.'], ['Binyamin', 'It needs no mark.'], 1, 'The photos own nothing: no mark.', { c: ['Yehuda', 'It needs photos\'.'] })
  ],
  L2: [
    P(FITS, '<b>Zeidy opened the ___ lid.</b> (one box)', ['boxes', 'box\'s', 'boxes\''], 1, 'One box owns the lid: <b>box\'s</b>.'),
    P(FITS, '<b>Six ___ sat at the table.</b>', ['boy\'s', 'boys\'', 'boys'], 2, 'The boys own nothing here: <b>boys</b>, no mark.'),
    P(FITS, '<b>The ___ bikes were by the door.</b> (many boys)', ['boys', 'boys\'', 'boy\'s'], 1, 'Many boys own the bikes: <b>boys\'</b>.'),
    P(FITS, '<b>Zeidy kept old ___ in the attic.</b>', ['letter\'s', 'letters', 'letters\''], 1, 'The letters own nothing: <b>letters</b>, no mark.'),
    P(FITS, '<b>The ___ pages were brown.</b> (one newspaper)', ['newspapers', 'newspaper\'s', 'newspapers\''], 1, 'One newspaper owns the pages: <b>newspaper\'s</b>.'),
    P(FITS, '<b>Two ___ helped the boys.</b>', ['sailor\'s', 'sailors\'', 'sailors'], 2, 'The sailors own nothing here: <b>sailors</b>, no mark.')
  ],
  L3: [
    B('Zeidy\'s box held two maps.', FIXB, 'Zeidy owns the box: <b>Zeidy\'s</b>. <b>Maps</b> owns nothing.', ['Zeidys', 'map\'s'], { show: S('Zeidys box held two maps.') }),
    B('The boys\' bikes were wet.', FIXB, 'Many boys own the bikes: <b>boys\'</b>.', ['boy\'s', 'bikes\''], { show: S('(Many boys own them.) The boys bikes were wet.') }),
    B('Yehuda found three photos.', FIXB, 'The photos own nothing: <b>photos</b>, no mark.', ['photo\'s', 'photos\''], { show: S('Yehuda found three photo\'s.') }),
    B('Nosson\'s notes had two dates.', FIXB, 'Nosson owns the notes: <b>Nosson\'s</b>. <b>Dates</b> owns nothing.', ['Nossons', 'date\'s'], { show: S('Nossons notes had two date\'s.') }),
    B('The men\'s caps were gray.', FIXB, '<b>Men</b> has no s: <b>men\'s</b>. <b>Caps</b> owns nothing.', ['mens\'', 'cap\'s'], { show: S('(Many men own them.) The mens caps were gray.') }),
    B('Avrumi drew the harbor\'s docks.', FIXB, 'One harbor owns the docks: <b>harbor\'s</b>. <b>Docks</b> owns nothing.', ['harbors', 'dock\'s'], { show: S('(One harbor owns them.) Avrumi drew the harbors docks.') })
  ],
  big: { label: 'Fix the clue card', pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    lines: ['<b>Yehuda\'s clue card:</b>', 'Zeidys map has a star. The star is near the docks. Two photo\'s were in the box. The boys notes fill a page.'],
    steps: [
      T('Zeidys map has a star. The star is near the docks. Two photo\'s were in the box. The boys notes fill a page.', ['Zeidys', 'photo\'s', 'boys'], 'Tap the 3 mistakes.', 'Owners need a mark: <b>Zeidy\'s, the boys\'</b>. <b>Photos</b> owns nothing, so no mark.', { pay: 'You found all three!' }),
      B('Zeidy\'s map has a star.', 'Fix it. Zeidy owns the map.', 'One owner: <b>Zeidy\'s</b>.', ['Zeidys'], { from: 'Zeidys map has a star.', to: 'Zeidy\'s map has a star.' }),
      B('Two photos were in the box.', 'Fix it. The photos own nothing.', 'Just more than one: <b>photos</b>, no mark.', ['photo\'s'], { from: 'Two photo\'s were in the box.', to: 'Two photos were in the box.' }),
      B('The boys\' notes fill a page.', 'Fix it. Many boys own them.', 'Many boys, ends in s: <b>boys\'</b>.', ['boy\'s', 'boys'], { from: 'The boys notes fill a page.', to: 'The boys\' notes fill a page.' }),
      B('Zeidy\'s photo shows a young man.', 'Add a clue. Use an owner word.', 'Zeidy owns the photo: <b>Zeidy\'s</b>.', ['Zeidys', 'photo\'s'], { to: '*', show: S('(Zeidy owns the photo.) Zeidys photo shows a young man.') })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>The old map\'s were in Zeidy\'s attic.</b>',
    opts: ['The maps own nothing. It should be maps.', 'Zeidy\'s needs no mark. It should be Zeidys.', 'Nothing is wrong with it.'], right: 0,
    why: 'The maps own nothing: <b>The old maps were in Zeidy\'s attic.</b>', pay: 'Maps!',
    fix: B('The old maps were in Zeidy\'s attic.', 'Fix it. Build it.', 'The maps own nothing: <b>maps</b>. Zeidy owns the attic: <b>Zeidy\'s</b>.', ['map\'s', 'Zeidys']) },
  mixed: [
    P('Pick the plural of mouse.', '', ['mouses', 'mice', 'mices'], 1, '<b>Mouse</b> changes to <b>mice</b>.'),
    P('Which verb fits?', '<b>The crew ___ ready.</b>', ['is', 'are', 'be'], 0, 'A crew is one group: <b>is</b>.', { keep: true }),
    P('Which one fixes the run-on?', '<b>The lid was stuck we pulled hard.</b>', ['The lid was stuck. We pulled hard.', 'The lid was stuck, we pulled hard.', 'The lid. Was stuck we pulled hard.'], 0, 'A period after <b>stuck</b>, and a capital on <b>We</b>.')
  ],
  check: [
    T('Yehudas map showed Zeidys old street.', ['Yehudas', 'Zeidys'], NEEDT, 'Owners: <b>Yehuda\'s</b> map, <b>Zeidy\'s</b> street.'),
    P(FITS, '<b>Zeidy found two ___.</b>', ['key\'s', 'keys', 'keys\''], 1, 'The keys own nothing: <b>keys</b>, no mark.'),
    So(SORT, BINS, [['Dovids desk', 0], ['three desks', 2], ['the two boys coats', 1], ['two coats', 2]], 'One owner: <b>Dovid\'s</b>. Many owners: <b>boys\'</b>. Owns nothing: <b>desks, coats</b>.'),
    B('Nosson\'s cap was wet.', FIXB, 'Nosson owns the cap: <b>Nosson\'s</b>.', ['Nossons', 'cap\'s'], { show: S('Nossons cap was wet.') }),
    W('Who is right?', '<b>Two ___ fell on the floor.</b>', ['Dovid', 'photo\'s'], ['Binyamin', 'photos'], 1, 'The photos own nothing: <b>photos</b>.', { c: ['Yehuda', 'photos\''] }),
    P(FITS, '<b>The ___ coats hung up.</b> (many men)', ['mens\'', 'men\'s', 'mans'], 1, '<b>Men</b> has no s: add \'s. <b>Men\'s</b>.'),
    T('Yehuda found the mens hats in Dovids bag.', ['mens', 'Dovids'], NEEDT, 'Owners: the <b>men\'s</b> hats, <b>Dovid\'s</b> bag. <b>Yehuda</b> and <b>hats</b> own nothing.'),
    P(FITS, '<b>Three ___ rang at once.</b>', ['phone\'s', 'phones\'', 'phones'], 2, 'The phones own nothing: <b>phones</b>.'),
    So(SORT, BINS, [['Avrumis pencil', 0], ['two pencils', 2], ['the three sailors boat', 1], ['three boats', 2]], 'One owner: <b>Avrumi\'s</b>. Many owners: <b>sailors\'</b>. Owns nothing: <b>pencils, boats</b>.'),
    B('The boxes were dusty.', FIXB, 'The boxes own nothing: <b>boxes</b>, no mark.', ['box\'s', 'boxes\''], { show: S('The box\'s were dusty.') }),
    W('Who is right?', '<b>One boy: the ___ hat</b>', ['Yehuda', 'boy\'s'], ['Avrumi', 'boys\''], 0, 'One owner: <b>boy\'s</b>.', { c: ['Dovid', 'boys'] }),
    P(FITS, '<b>The ___ pages were torn.</b> (one book)', ['books', 'book\'s', 'books\''], 1, 'One book owns the pages: <b>book\'s</b>.')
  ],
  done: { say: 'I know when to add the mark!', pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Two boys tape the key back under the box in the attic',
    made: 'Yehuda\'s clue card, fixed', home: 'Find one owner word on a page at home.' }
});
