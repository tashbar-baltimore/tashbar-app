/* v2/app/grammar/g5-44.js: Grammar Level 5, Lesson 44: Possessive pronouns and contractions that sound alike (GRAM.L05.36). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 55. Our own sentences (her rule).
   Story: Book B1, the silver esrog box: the boys write a thank-you letter to Mr. Gomez.
   The rules taught: its / it's, your / you're, their / they're, whose / who's. The test: say the long form (it is, you are, they are,
   who is). If it fits, use the apostrophe. If not, it is the owner word, with no apostrophe.
   Break cases kept out: 's for has (it's been, who's been: two long forms); there as a choice only where it is plainly wrong
   (Lesson 43 taught it); its' and whos as wrong spellings at most once each.
   Two-right test: every blank has one word whose long form fits or does not; owner blanks have a noun right after them; builds use a
   short form shown in its long form; tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Avrumi in the check (plan grammar-3L4-G5B-PLAN.md).
   Builds on: Level 5, Lesson 39: pronoun-verb contractions, and Lesson 41: possessive pronouns. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?', WR = 'Which one is written right?', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var ITS = ['it\'s (it is)', 'its (owned by it)'];
GRU({
  id: 'gr-g5-44', code: 'GRAM.L05.36', shufPicks: true,
  skill: 'I can tell owner words from short forms.',
  builds: 'Level 5, Lesson 41: possessive pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.36' },
  photos: [['/pics/core-c45-b1-ch4-gomez.webp', 'The custodian finds boys on the third floor'], ['/pics/core-c45-b1-ch10.webp', 'In a sukkah on a windy day, a boy shows a homemade wind alarm to Rabbi Feldman and the boys; the silver box sits on a white cloth']],
  hook: { label: 'Sounds the same', title: '<em>its</em> or <em>it\'s</em>?',
    pic: '/pics/core-c45-b1-ch1-empty.webp', alt: 'After recess, the silver box is open and empty',
    pair: [{ text: 'The box lost <b>it\'s</b> lid.' }, { text: 'The box lost <b>its</b> lid.' }], point: 'Say it is. If it fits, use the apostrophe. If not, no apostrophe.',
    lines: ['The box lost it is lid? No.', 'The box lost <b>its</b> lid.'] },
  hookb: P(FIT, S('___ a clue!'), ['It\'s', 'Its', 'Its\''], 0, 'It is a clue: <b>It\'s</b>.', { pay: 'It\'s a clue!' }),
  warm: [
    P(FIT, S('We put the box over ___.'), ['there', 'their', 'thier'], 0, 'A place: <b>there</b>.'),
    P('Which one is right?', S('<b>One</b> Rav owns it.'), ['the Rav\'s esrog', 'the Ravs\' esrog', 'the Ravs esrog'], 0, 'One owner: <b>Rav\'s</b>.')
  ],
  teach: [
    { label: 'its, it\'s', title: '<em>it\'s</em> or <em>its</em>?', text: 'It\'s late, and the box lost its lid.',
      steps: [['<b>It\'s</b> = it is. It is late.', [0, 1], 'hA'], ['<b>its</b> = owned by it. No apostrophe.', [7, 8], 'hB']],
      end: 'Test it: say it is. If it fits, write it\'s.' },
    { label: 'your, you\'re', title: '<em>you\'re</em> or <em>your</em>?', text: 'You\'re right about your drawing.',
      steps: [['<b>You\'re</b> = you are.', [0], 'hA'], ['<b>your</b> = owned by you.', [3, 4], 'hB']],
      end: 'Their and they\'re work the same way: they\'re = they are.' },
    { label: 'whose, who\'s', title: '<em>who\'s</em> or <em>whose</em>?', text: 'Who\'s coming, and whose coat is this?',
      steps: [['<b>Who\'s</b> = who is.', [0, 1], 'hA'], ['<b>whose</b> asks who owns it.', [4, 5], 'hB']],
      end: 'The apostrophe means a letter is missing.' }
  ],
  we: [
    P(FIT, S('The box lost ___ lid.'), ['its', 'it\'s', 'its\'s'], 0, 'It is lid? No. Owned by the box: <b>its</b>.', { hint: 'Say it is. Does it fit?' }),
    So('It is, or owned by it?', ITS, [['___ raining.', 0], ['the dog wags ___ tail', 1], ['___ a clue.', 0], ['the box and ___ lid', 1]], 'It is: <b>it\'s</b> raining, <b>it\'s</b> a clue. Owned: <b>its</b> tail, <b>its</b> lid.', { hint: 'Say it is in the blank.' }),
    B('You\'re right about the dot.', 'You are: use a short form. Build it.', '<b>You\'re</b> = you are.', ['your'], { show: S('You are right about the dot.'), hint: 'Where is the missing letter?' }),
    W('Who is right?', 'Which word fits? <b>___ coat is this?</b>', ['Binyamin', 'Who\'s<br>It asks about a person.'], ['Yehuda', 'Whose<br>It asks who owns it.'], 1, 'Who is coat? No. <b>Whose</b> coat.', { c: ['Tzvi Hirsch', 'Whos<br>No apostrophe needed.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: which word fits?', 'Level 2: written right', 'Level 3: build it'],
  L1: [
    P(FIT, S('___ waiting at the door.'), ['They\'re', 'Their', 'There'], 0, 'They are waiting: <b>They\'re</b>.'),
    P(FIT, S('Is this ___ notebook?'), ['your', 'you\'re', 'youre'], 0, 'You are notebook? No. <b>your</b> notebook.'),
    P(FIT, S('___ turn is it?'), ['Whose', 'Who\'s', 'Whos'], 0, 'Who is turn? No. <b>Whose</b> turn.'),
    T('It\'s cold, and the dog hid in its house.', ['It\'s'], 'Tap the word that means it is.', '<b>It\'s</b> = it is.'),
    P(FIT, S('The boys forgot ___ coats.'), ['their', 'they\'re', 'theyr'], 0, 'They are coats? No. <b>their</b> coats.'),
    P(FIT, S('___ coming to the siyum?'), ['Who\'s', 'Whose', 'Whose\''], 0, 'Who is coming: <b>Who\'s</b>.')
  ],
  L2: [
    P(WR, '', ['It\'s time to go.', 'Its time to go.', 'Its\' time to go.'], 0, 'It is time: <b>It\'s</b>.'),
    P(WR, '', ['The box lost its lid.', 'The box lost it\'s lid.', 'The box lost its\'s lid.'], 0, 'Owned by the box: <b>its</b>.'),
    So('You are, or owned by you?', ['you\'re (you are)', 'your (owned by you)'], [['___ late.', 0], ['___ map', 1], ['___ the best.', 0], ['___ hat', 1]], 'You are: <b>you\'re</b> late, the best. Owned: <b>your</b> map, hat.'),
    B('They\'re in the office.', 'They are: use a short form. Build it.', '<b>They\'re</b> = they are.', ['their'], { show: S('They are in the office.') }),
    P(WR, '', ['Your drawing is great.', 'You\'re drawing is great.', 'Youre drawing is great.'], 0, 'Owned by you: <b>Your</b> drawing.'),
    T('Whose key is this, and who\'s coming?', ['Whose'], 'Tap the word that asks who owns it.', '<b>Whose</b> key.')
  ],
  L3: [
    B('It\'s a clue.', 'It is: use a short form. Build it.', '<b>It\'s</b> = it is.', ['its'], { show: S('It is a clue.') }),
    B('The dog wagged its tail.', 'The tail is owned by the dog. Build it.', 'Owned by it: <b>its</b>.', ['it\'s']),
    B('You\'re the first one here.', 'You are: use a short form. Build it.', '<b>You\'re</b> = you are.', ['your'], { show: S('You are the first one here.') }),
    B('Their map is in the box.', 'The boys own the map. Build it.', 'Owned by them: <b>Their</b>.', ['they\'re'])
  ],
  big: { label: 'Check the thank-you letter', pic: '/pics/core-c45-b1-ch4-gomez.webp', alt: 'The custodian finds boys on the third floor',
    lines: ['<b>The boys wrote a thank-you letter to Mr. Gomez.</b>', 'Fix each mix-up.'],
    steps: [
      P(WR, S('<b>Your the best custodian.</b>'), ['You\'re the best custodian.', 'Your the best custodian.', 'Youre the best custodian.'], 0, 'You are the best: <b>You\'re</b>.', { from: 'Your the best custodian.', to: 'You\'re the best custodian.', pay: 'Fixed!' }),
      P(WR, S('<b>Its a good thing you found us.</b>'), ['It\'s a good thing you found us.', 'Its a good thing you found us.', 'Its\' a good thing you found us.'], 0, 'It is a good thing: <b>It\'s</b>.', { from: 'Its a good thing you found us.', to: 'It\'s a good thing you found us.' }),
      P(WR, S('<b>We know who\'s key opened the door.</b>'), ['We know whose key opened the door.', 'We know who\'s key opened the door.', 'We know whos key opened the door.'], 0, 'Who is key? No. <b>whose</b> key.', { from: 'We know who\'s key opened the door.', to: 'We know whose key opened the door.' }),
      P(WR, S('<b>The boys and they\'re rebbe thank you.</b>'), ['The boys and their rebbe thank you.', 'The boys and they\'re rebbe thank you.', 'The boys and there rebbe thank you.'], 0, 'They are rebbe? No. <b>their</b> rebbe.', { from: 'The boys and they\'re rebbe thank you.', to: 'The boys and their rebbe thank you.' }),
      W('Who is right?', 'How do you check <b>it\'s</b>?', ['Avrumi', 'See if it owns something.<br>Then add an apostrophe.'], ['Binyamin', 'Say it is.<br>If it fits, use the apostrophe.'], 1, 'Say the long form: <b>it is</b>.', { c: ['Yehuda', 'Look at the next word.<br>A noun means it\'s.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>The esrog is back in it\'s box.</b>',
    opts: ['It is box does not fit: its, no apostrophe.', 'Box should be boxes.', 'Nothing. It is right.'], right: 0,
    why: 'Owned by the esrog: <b>The esrog is back in its box.</b>', pay: 'Its box!',
    fix: B('The esrog is back in its box.', FIX, 'Owned by it: <b>its</b>.', ['it\'s']) },
  mixed: [
    P(FIT, S('The cocoa was ___ hot.'), ['too', 'two', 'to'], 0, 'Very much: <b>too</b> hot.'),
    P('Which one is right?', S('<b>All</b> the boys have hats.'), ['the boys\' hats', 'the boy\'s hats', 'the boys hat\'s'], 0, 'More than one, ending in s: <b>boys\'</b>.'),
    P('Which owner word fits?', S('Is the flashlight ___?'), ['yours', 'your', 'yourself'], 0, 'No noun after it: <b>yours</b>.'),
    P(WR, '', ['Mr. Gomez came at 6 p.m. today.', 'Mr Gomez came at 6 p.m. today.', 'Mr. Gomez came at 6 pm. today.'], 0, 'Every short form has its period: <b>Mr.</b> and <b>p.m.</b>')
  ],
  check: [
    P(FIT, S('I think ___ under the desk.'), ['it\'s', 'its', 'it'], 0, 'I think it is: <b>it\'s</b>.'),
    P(FIT, S('___ going to the siyum.'), ['They\'re', 'Theire', 'Theyre'], 0, 'They are going: <b>They\'re</b>.'),
    B('It\'s raining hard.', 'It is: use a short form. Build it.', '<b>It\'s</b> = it is.', ['its'], { show: S('It is raining hard.') }),
    P(FIT, S('___ hat is on the floor?'), ['Whose', 'Who\'s', 'Who'], 0, 'Who is hat? No. <b>Whose</b> hat.'),
    T('You\'re late, but your seat is saved.', ['You\'re'], 'Tap the word that means you are.', '<b>You\'re</b> = you are.'),
    W('Who is right?', 'Which word fits? <b>___ at the door.</b>', ['Avrumi', 'They\'re<br>They are at the door.'], ['Tzvi Hirsch', 'Their<br>It is about them.'], 0, 'They are at the door: <b>They\'re</b>.', { c: ['Binyamin', 'There<br>It is a place word.'] }),
    So('It is, or owned by it?', ITS, [['___ late.', 0], ['the box and ___ lid', 1], ['___ a secret.', 0], ['the dog and ___ bone', 1]], 'It is: <b>it\'s</b> late, a secret. Owned: <b>its</b> lid, bone.'),
    P(WR, '', ['Your map is great.', 'You\'re map is great.', 'Youre map is great.'], 0, 'Owned by you: <b>Your</b> map.'),
    B('Who\'s at the door?', 'Who is: use a short form. Build it.', '<b>Who\'s</b> = who is.', ['whose'], { show: S('Who is at the door?') }),
    P(FIT, S('Is this ___ seat?'), ['your', 'you', 'yours'], 0, 'Before the noun seat: <b>your</b>.')
  ],
  done: { say: 'I can tell owner words from short forms!', pic: '/pics/core-c45-b1-ch10.webp', alt: 'In a sukkah on a windy day, a boy shows a homemade wind alarm to Rabbi Feldman and the boys; the silver box sits on a white cloth',
    made: 'The thank-you letter', home: 'Write one line with it\'s and one with its.' }
});
