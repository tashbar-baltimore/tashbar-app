/* v2/app/grammar/g5-46.js: Grammar Level 5, Lesson 46: Pronouns and homophones (GRAM.L05.37). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 57. Our own sentences (her rule).
   Story: Book B4, The Map in Zeidy's Attic: an old letter in the box tells of a ship.
   The rules taught (three tests, one screen each):
   - they're = they are: say they are; if it fits, they're.
   - their = owned by them: a noun they own comes next (their map).
   - there = a place (up there), or it starts a sentence that tells what is (There is a key).
   Then the pairs from Lesson 44 mixed in: its/it's, your/you're, whose/who's.
   Break cases kept out: 's for has; There's (there is) as a choice; a blank that "It's" and "There's" could both fill.
   Two-right test: every blank has one word that passes its test; builds that could start with the place have it in alt; tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Binyamin in the check (plan grammar-3L4-G5C-PLAN.md).
   Builds on: Level 5, Lesson 44: its/it's, your/you're, their/they're, whose/who's. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?', WR = 'Which one is written right?', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var THREE = ['they\'re', 'their', 'there'];
GRU({
  id: 'gr-g5-46', code: 'GRAM.L05.37', shufPicks: true,
  skill: 'I can pick there, their or they\'re.',
  builds: 'Level 5, Lesson 44: its or it\'s, your or you\'re',
  game: { game: 'switch-yard', skill: 'GRAM.L05.37' },
  alt: {
    'There is a ship on the map.': ['On the map there is a ship.', 'There is their ship on the map.', 'On the map there is their ship.'],   /* REV3 must-fix: their ship is right too */
    'Their key is up there.': ['Up there is their key.'],
    'The boys and their Zeidy went up.': ['Their Zeidy and the boys went up.', 'The boys and their Zeidy went up there.', 'Their Zeidy and the boys went up there.']   /* REV3 must-fix (GR-B 2026-12-22): up there is right too */
  },
  photos: [['/pics/core-c45-b4-ch5-box.webp', 'After Havdalah, Zeidy gives back the box'], ['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night']],
  hook: { label: 'Three that sound alike', title: '<em>they\'re</em>, <em>their</em>, <em>there</em>',
    pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    pair: [{ text: '<b>Their</b> going up <b>they\'re</b>.' }, { text: '<b>They\'re</b> going up <b>there</b>.' }], point: 'Three words sound the same. Test each one: they are? owned by them? a place?',
    lines: ['Their going up they\'re.', '<b>They\'re</b> going up <b>there</b>.'] },
  hookb: P(FIT, S('___ going up to the attic.'), ['They\'re', 'Their', 'There'], 0, 'They are going: <b>They\'re</b>.', { pay: 'They\'re!' }),
  warm: [
    P('Which title is written right?', '', ['The Box in the Attic', 'The box in the attic', 'the Box in the Attic'], 0, 'First, last and big words: <b>The Box in the Attic</b>.'),
    P(FIT, S('The box lost ___ key.'), ['its', 'it\'s', 'its\'s'], 0, 'It is key? No. <b>its</b> key.')
  ],
  teach: [
    { label: 'they\'re', title: '<em>they\'re</em> = they are', text: 'They\'re in the attic.',
      steps: [['<b>They\'re</b> = they are. They are in the attic.', [0], 'hA']],
      end: 'Test it: say they are. If it fits, write they\'re.' },
    { label: 'their', title: '<em>their</em> = owned by them', text: 'Their map is old.',
      steps: [['<b>Their</b>: owned by them. A noun comes next.', [0, 1], 'hA']],
      end: 'Their map, their box, their Zeidy.' },
    { label: 'there', title: '<em>there</em> = a place', text: 'The box is up there, and there is a key.',
      steps: [['<b>there</b>: a place.', [3, 4], 'hA'], ['<b>there is</b> tells what is.', [7, 8], 'hB']],
      end: 'There has here inside it: here and there.' }
  ],
  we: [
    P(FIT, S('The boys climbed up ___.'), ['there', 'their', 'they\'re'], 0, 'A place: up <b>there</b>.', { hint: 'Is it a place?' }),
    So('Which one fits?', THREE, [['___ in the attic.', 0], ['___ map is old.', 1], ['up ___', 2], ['___ happy.', 0], ['___ Zeidy', 1], ['over ___', 2]], 'They are: <b>they\'re</b>. Owned: <b>their</b>. A place: <b>there</b>.', { hint: 'Test each: they are? owned? a place?' }),
    B('They\'re looking at the map.', 'They are: use a short form. Build it.', '<b>They\'re</b> = they are.', ['their'], { show: S('They are looking at the map.'), hint: 'Where is the missing letter?' }),
    W('Who is right?', 'Which word fits? <b>The boys showed Zeidy ___ map.</b>', ['Yehuda', 'they\'re<br>It is about them.'], ['Tzvi Hirsch', 'their<br>The map is owned by them.'], 1, 'Owned by them: <b>their</b> map.', { c: ['Binyamin', 'there<br>The map is over there.'], pay: 'Tzvi Hirsch got it!' })
  ],
  levels: ['Level 1: they\'re, their, there', 'Level 2: all the pairs', 'Level 3: build it'],
  L1: [
    P(FIT, S('___ is a key under the box.'), ['There', 'Their', 'They\'re'], 0, 'It tells what is: <b>There</b> is.'),
    P(FIT, S('The boys put on ___ coats.'), ['their', 'there', 'they\'re'], 0, 'Owned by them: <b>their</b> coats.'),
    P(FIT, S('___ Zeidy has a map.'), ['Their', 'There', 'They\'re'], 0, 'Owned by them: <b>Their</b> Zeidy.'),
    T('They\'re up there with their Zeidy.', ['They\'re'], 'Tap the word that means they are.', '<b>They\'re</b> = they are.'),
    P(FIT, S('Put the box over ___.'), ['there', 'their', 'they\'re'], 0, 'A place: over <b>there</b>.'),
    P(FIT, S('Zeidy says ___ brave boys.'), ['they\'re', 'their', 'there'], 0, 'They are brave: <b>they\'re</b>.')
  ],
  L2: [
    P(FIT, S('Is this ___ map?'), ['your', 'you\'re', 'youre'], 0, 'You are map? No. <b>your</b> map.'),
    P(FIT, S('Zeidy says ___ a real map.'), ['it\'s', 'its', 'it'], 0, 'It is a real map: <b>it\'s</b>.'),
    P(FIT, S('___ map is this?'), ['Whose', 'Who\'s', 'Who'], 0, 'Who is map? No. <b>Whose</b> map.'),
    P(WR, '', ['They\'re sure it\'s Zeidy\'s map.', 'Their sure it\'s Zeidy\'s map.', 'They\'re sure its Zeidy\'s map.'], 0, 'They are sure, it is Zeidy\'s: <b>They\'re</b>, <b>it\'s</b>.'),
    So('Which one fits?', ['you\'re', 'your'], [['___ right.', 0], ['___ map', 1], ['___ late.', 0], ['___ coat', 1]], 'You are: <b>you\'re</b> right, late. Owned: <b>your</b> map, coat.'),
    B('It\'s under their box.', 'Build it. It is under the box they own.', '<b>It\'s</b> = it is. Owned by them: <b>their</b>.', ['its', 'there'], { show: S('It is under the box they own.') })
  ],
  L3: [
    B('They\'re happy with the map.', 'They are: use a short form. Build it.', '<b>They\'re</b> = they are.', ['there'], { show: S('They are happy with the map.') }),
    B('There is a ship on the map.', 'Start with There is. Build it.', '<b>There</b> is: it tells what is.', ['they\'re'], { show: S('A ship is on the map.') }),
    B('Their key is up there.', 'Use their. Build it.', 'Owned: <b>Their</b>. A place: <b>there</b>.', ['they\'re'], { show: S('The key they own is up there.') }),
    B('Who\'s up there?', 'Who is: use a short form. Build it.', '<b>Who\'s</b> = who is.', ['whose'], { show: S('Who is up there?') })
  ],
  big: { label: 'Copy Zeidy\'s old letter', pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    lines: ['<b>Zeidy found an old letter in the box.</b>', 'The boys copied it, but mixed up some words. Fix each line.'],
    steps: [
      P(WR, S('<b>There ship is in the harbor.</b>'), ['Their ship is in the harbor.', 'There ship is in the harbor.', 'They\'re ship is in the harbor.'], 0, 'Owned by them: <b>Their</b> ship.', { from: 'There ship is in the harbor.', to: 'Their ship is in the harbor.', pay: 'Copied!' }),
      P(WR, S('<b>Their sailing at dawn.</b>'), ['They\'re sailing at dawn.', 'Their sailing at dawn.', 'There sailing at dawn.'], 0, 'They are sailing: <b>They\'re</b>.', { from: 'Their sailing at dawn.', to: 'They\'re sailing at dawn.' }),
      P(WR, S('<b>The key is hidden their.</b>'), ['The key is hidden there.', 'The key is hidden their.', 'The key is hidden they\'re.'], 0, 'A place: <b>there</b>.', { from: 'The key is hidden their.', to: 'The key is hidden there.' }),
      P(WR, S('<b>Its under the box.</b>'), ['It\'s under the box.', 'Its under the box.', 'Its\' under the box.'], 0, 'It is under: <b>It\'s</b>.', { from: 'Its under the box.', to: 'It\'s under the box.' }),
      W('Who is right?', 'How do you test <b>they\'re</b>?', ['Avrumi', 'Say they are.<br>If it fits, use they\'re.'], ['Yehuda', 'Look for a place.<br>A place means they\'re.'], 0, 'Say the long form: <b>they are</b>.', { c: ['Tzvi Hirsch', 'Look for a noun.<br>A noun means they\'re.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The boys and there Zeidy went up.</b>',
    opts: ['Their: the Zeidy is theirs.', 'Up should be upstairs.', 'Nothing. It is right.'], right: 0,
    why: 'Owned by them: <b>The boys and their Zeidy went up.</b>', pay: 'Their Zeidy!',
    fix: B('The boys and their Zeidy went up.', FIX, 'Owned by them: <b>their</b>.', ['they\'re']) },
  mixed: [
    P('Which title is written right?', '', ['A Map and a Key', 'A map and a key', 'a Map and a Key'], 0, 'First, last and big words: <b>A Map and a Key</b>.'),
    P(FIT, S('The attic was ___ dark to read.'), ['too', 'two', 'to'], 0, 'Very much: <b>too</b> dark.'),
    P('Which one is right?', S('<b>Six</b> boys own the flashlights.'), ['the boys\' flashlights', 'the boy\'s flashlights', 'the boys flashlight\'s'], 0, 'More than one, ending in s: <b>boys\'</b>.'),
    P(WR, '', ['Zeidy came at 8 p.m. on Sun. with the box.', 'Zeidy came at 8 pm. on Sun. with the box.', 'Zeidy came at 8 p.m. on sun. with the box.'], 0, 'Every short form has its period and capital.')
  ],
  check: [
    P(FIT, S('___ waiting for Zeidy.'), ['They\'re', 'Their', 'There'], 0, 'They are waiting: <b>They\'re</b>.'),
    P(FIT, S('The map is up ___.'), ['there', 'their', 'they\'re'], 0, 'A place: up <b>there</b>.'),
    B('Their map is torn.', 'The map is owned by them. Build it.', 'Owned by them: <b>Their</b>.', ['they\'re']),
    P(FIT, S('The ship lost ___ sail.'), ['its', 'it\'s', 'itts'], 0, 'It is sail? No. <b>its</b> sail.'),
    T('They\'re sure their map is right.', ['their'], 'Tap the owner word.', '<b>their</b> map.'),
    W('Who is right?', 'Which word fits? <b>___ is a ship on the map.</b>', ['Tzvi Hirsch', 'They\'re<br>It sounds right.'], ['Binyamin', 'There<br>There is tells what is.'], 1, 'It tells what is: <b>There</b> is.', { c: ['Yehuda', 'Their<br>The ship is theirs.'] }),
    So('Which one fits?', THREE, [['___ ready.', 0], ['___ box', 1], ['in ___', 2]], '<b>they\'re</b> ready, <b>their</b> box, in <b>there</b>.'),
    P(FIT, S('___ up in the attic?'), ['Who\'s', 'Whose', 'Whos'], 0, 'Who is up there: <b>Who\'s</b>.'),
    P(WR, '', ['You\'re right about your map.', 'Your right about your map.', 'You\'re right about you\'re map.'], 0, 'You are right: <b>You\'re</b>. Owned: <b>your</b> map.'),
    P(FIT, S('Did they leave ___ bags here?'), ['their', 'there', 'they\'re'], 0, 'Owned by them: <b>their</b> bags.')
  ],
  done: { say: 'I can pick there, their or they\'re!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    made: 'Zeidy\'s old letter', home: 'Say one sentence with there, one with their, one with they\'re.' }
});
