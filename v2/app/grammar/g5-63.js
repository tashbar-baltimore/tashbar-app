/* v2/app/grammar/g5-63.js: Grammar Level 5, Lesson 63: Fix a double negative (GRAM.L05.51). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-62 (no-words): one no-word in an idea. Two no-words is a double negative; fix it one of two ways.
   The rules taught (each checked against words that could break them):
   - One no-word in an idea. didn't + nothing is two: a double negative.
   - Fix it two ways: keep not and change the other word (didn't see anything), or take not out (saw nothing). Both are right.
   - The swaps: nothing/anything, nobody/anybody, nowhere/anywhere, never/ever, none/any.
   Break cases kept out: hardly and barely; not un- (not unkind); ain't.
   Two-right test: every fix build lists BOTH right fixes in alt. tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Binyamin in the check.
   Builds on: g5-62: no-words and their short forms. Engine: gr-unit.js.
   Story: Book B2, Ridge Trail: Tzvi Hirsch tells the ranger what happened. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TT = 'Tap the two no-words.', OK = 'One no-word or two?', FX = 'Use one no-word. Build it.', WR = 'Which one is right?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-63', code: 'GRAM.L05.51', shufPicks: true,
  skill: 'I can fix a double negative.',
  builds: 'g5-62: no-words and their short forms',
  game: { game: 'switch-yard', skill: 'GRAM.L05.51' },
  notRight: { 'We gave up.': 'they never gave up: keep never', 'Tzvi Hirsch ate.': 'he ate nothing: keep nothing', 'We never see anything.': 'keep the past: it already happened', 'We never give up.': 'keep the past: it already happened' },
  alt: {
    'Avrumi didn\'t hear anything.': ['Avrumi heard nothing.', 'Avrumi didn\'t hear.'],
    'We didn\'t see anything.': ['We saw nothing.', 'We didn\'t see.'],
    'We saw nothing.': ['We didn\'t see anything.', 'We didn\'t see.'],
    'Nobody saw the arrow.': ['Nobody saw.'],
    'I didn\'t see anybody.': ['I saw nobody.', 'I didn\'t see.'],
    'We couldn\'t go anywhere.': ['We could go nowhere.', 'We couldn\'t go.'],
    'Tzvi Hirsch didn\'t eat anything.': ['Tzvi Hirsch ate nothing.'],
    'Scout didn\'t find anybody.': ['Scout found nobody.', 'Scout didn\'t find.'],
    'We didn\'t have any food.': ['We had no food.', 'We didn\'t have food.'],
    'We didn\'t ever give up.': ['We never gave up.', 'We didn\'t give up.'],
    'I don\'t have any water.': ['I have no water.', 'I don\'t have water.']
  },
  photos: [['/pics/core-c45-b2-ch8.webp', 'Scout the search dog licks Tzvi Hirsch; Ranger Morales arrives'], ['/pics/core-c45-b2-ch5.webp', 'Night under the ledge, the Big Dipper, a far light']],
  hook: { label: 'Two no-words', title: 'Which one is right?',
    pic: '/pics/core-c45-b2-ch8.webp', alt: 'Scout the search dog licks Tzvi Hirsch; Ranger Morales arrives',
    pair: [{ text: 'We didn\'t see nothing.' }, { text: 'We <b>didn\'t</b> see <b>anything</b>.' }], point: 'One no-word in an idea. didn\'t is enough.',
    lines: ['We didn\'t see nothing.', 'We didn\'t see anything.'] },
  hookb: P(WR, '', ['I didn\'t hear anybody.', 'I didn\'t hear nobody.', 'I never didn\'t hear anybody.'], 0, 'One no-word: <b>didn\'t</b>, then <b>anybody</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which short form is right?', S('We ___ find the trail. (could not)'), ['couldn\'t', 'could\'nt', 'couldnt'], 0, 'could not: <b>couldn\'t</b>.'),
    P('Which no-word fits?', S('___ came to help at first. (no person)'), ['Nobody', 'Nothing', 'Nowhere'], 0, 'no person: <b>Nobody</b>.')
  ],
  teach: [
    { label: 'two', title: 'Two no-words', text: 'We didn\'t see nothing.',
      steps: [['<b>didn\'t</b> says no.', [1], 'hA'],
        ['<b>nothing</b> says no too. Two is too many.', [3], 'hB']],
      end: 'One no-word in an idea.' },
    { label: 'fix 1', title: 'Keep not', text: 'We didn\'t see anything.',
      steps: [['Keep <b>didn\'t</b>.', [1], 'hA'],
        ['nothing becomes <b>anything</b>.', [3], 'hB']],
      end: 'nothing, anything. nobody, anybody.' },
    { label: 'fix 2', title: 'Take not out', text: 'We saw nothing.',
      steps: [['Take out not: <b>saw</b>.', [1], 'hA'],
        ['Keep <b>nothing</b>.', [2], 'hB']],
      end: 'Both ways are right.' }
  ],
  we: [
    T('Scout didn\'t find nobody.', ['didn\'t', 'nobody'], TT, '<b>didn\'t</b> and <b>nobody</b>: two no-words.', { hint: 'Find every word that says no.' }),
    So(OK, ['one', 'two'], [['We saw nothing.', 0], ['We didn\'t see nothing.', 1], ['I can\'t go anywhere.', 0], ['I can\'t go nowhere.', 1]], 'One no-word is right. Two is a double negative.'),
    W('Who is right?', S('We didn\'t have no food.'), ['Avrumi', 'Two no-words.<br>Say: We didn\'t have any food.'], ['Yehuda', 'It is right.<br>Two no-words make it strong.'], 0, 'One no-word: <b>We didn\'t have any food.</b>', { c: ['Binyamin', 'Take out food.<br>Say: We didn\'t have no.'], hint: 'Count the no-words.', pay: 'Avrumi got it!' }),
    B('We didn\'t see anything.', FX, 'Keep didn\'t. nothing becomes <b>anything</b>.', ['nothing', 'never'], { from: 'We didn\'t see nothing.', show: S('We didn\'t see nothing.'), hint: 'Keep didn\'t. Change nothing.' })
  ],
  levels: ['Level 1: find the two', 'Level 2: fix it', 'Level 3: both ways'],
  L1: [
    T('I didn\'t see nobody on the trail.', ['didn\'t', 'nobody'], TT, '<b>didn\'t</b> and <b>nobody</b>.'),
    So(OK, ['one', 'two'], [['We never gave up.', 0], ['We didn\'t never give up.', 1], ['I don\'t have any water.', 0], ['I don\'t have no water.', 1]], 'One no-word is right.'),
    T('We couldn\'t go nowhere.', ['couldn\'t', 'nowhere'], TT, '<b>couldn\'t</b> and <b>nowhere</b>.'),
    P(WR, '', ['Avrumi heard nothing.', 'Avrumi didn\'t hear nothing.', 'Avrumi never heard nothing.'], 0, 'One no-word: <b>nothing</b>.')
  ],
  L2: [
    B('I didn\'t see anybody.', FX, 'Keep didn\'t. nobody becomes <b>anybody</b>.', ['nobody', 'no'], { from: 'I didn\'t see nobody.', show: S('I didn\'t see nobody.') }),
    P('Which word fits?', S('We didn\'t find ___. (one no-word only)'), ['anything', 'nothing', 'nobody'], 0, 'didn\'t is the no-word. Then <b>anything</b>.'),
    B('Tzvi Hirsch ate nothing.', FX, 'Take out didn\'t: <b>ate nothing</b>.', ['no', 'eats'], { from: 'Tzvi Hirsch didn\'t eat nothing.', show: S('Tzvi Hirsch didn\'t eat nothing.') }),
    F('Tap every one that is right.', ['We saw nothing.', 'We didn\'t see nothing.', 'I can\'t go anywhere.', 'I can\'t go nowhere.', 'Nobody came.', 'Nobody didn\'t come.'], ['We saw nothing.', 'I can\'t go anywhere.', 'Nobody came.'], 'One no-word in each.')
  ],
  L3: [
    W('Who is right?', S('Scout didn\'t find nobody.'), ['Avrumi', 'Both fixes are right:<br>didn\'t find anybody, or found nobody.'], ['Binyamin', 'Only one fix is right:<br>Scout found nobody.'], 0, 'Both ways have one no-word.', { c: ['Yehuda', 'It is right.<br>Two no-words make it strong.'] }),
    B('We didn\'t ever give up.', FX, 'Keep didn\'t. never becomes <b>ever</b>.', ['never', 'no'], { from: 'We didn\'t never give up.', show: S('We didn\'t never give up.') }),
    P('Which word fits?', S('I don\'t have ___ water. (one no-word only)'), ['any', 'no', 'none'], 0, 'don\'t is the no-word. Then <b>any</b>.'),
    B('We couldn\'t go anywhere.', FX, 'Keep couldn\'t. nowhere becomes <b>anywhere</b>.', ['nowhere', 'no'], { from: 'We couldn\'t go nowhere.', show: S('We couldn\'t go nowhere.') })
  ],
  big: { label: 'Tell the ranger', pic: '/pics/core-c45-b2-ch5.webp', alt: 'Night under the ledge, the Big Dipper, a far light',
    lines: ['<b>Tzvi Hirsch tells the ranger, first try:</b>', 'We didn\'t have no food. Avrumi didn\'t hear nothing. We didn\'t never give up.'],
    steps: [
      B('We didn\'t have any food.', 'Use one no-word. Build it.', 'Keep didn\'t. no becomes <b>any</b>.', ['no', 'none'], { from: 'We didn\'t have no food.', to: '*', pay: 'He told it!' }),
      B('Avrumi didn\'t hear anything.', 'Use one no-word. Build it.', 'Keep didn\'t. nothing becomes <b>anything</b>.', ['nothing', 'never'], { from: 'Avrumi didn\'t hear nothing.', to: '*' }),
      B('We never gave up.', 'Use one no-word. Build it.', 'Take out didn\'t: <b>never gave up</b>.', ['not', 'gives'], { from: 'We didn\'t never give up.', to: '*' }),
      W('Who is right?', S('I don\'t want nothing.'), ['Yehuda', 'Two no-words.<br>Say: I don\'t want anything.'], ['Binyamin', 'It is right.<br>don\'t and nothing agree.'], 0, 'One no-word: <b>I don\'t want anything.</b>', { c: ['Avrumi', 'Take out want.<br>Say: I don\'t nothing.'] })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this. What went wrong?', wrote: 'Dovid wrote: <b>Nobody didn\'t see the arrow.</b>',
    opts: ['Two no-words: Nobody saw the arrow.', 'It needs nothing too.', 'Nothing is wrong with this sentence.'], right: 0,
    why: 'One no-word: <b>Nobody saw the arrow.</b>', pay: 'You got it!',
    fix: B('Nobody saw the arrow.', FX, 'Keep Nobody. Take out didn\'t.', ['didn\'t', 'see'], { from: 'Nobody didn\'t see the arrow.', show: S('Nobody didn\'t see the arrow.') }) },
  mixed: [
    P('Which short form is right?', S('The drone ___ come back. (will not)'), ['won\'t', 'willn\'t', 'wont'], 0, 'will not: <b>won\'t</b>.'),
    P('Which word tells how much?', S('The night was so cold.'), ['so', 'cold', 'the night'], 0, '<b>so</b> tells how cold.'),
    P('Which word fits?', S('This trail is ___ than that one. (bad)'), ['worse', 'worst', 'more bad'], 0, 'Two trails: <b>worse</b>.'),
    P('Which verb fits?', S('The boys on the ledge ___ cold.'), ['were', 'was', 'is'], 0, 'Cover <b>on the ledge</b>. The boys <b>were</b>.')
  ],
  check: [
    T('The ranger didn\'t find nothing.', ['didn\'t', 'nothing'], TT, '<b>didn\'t</b> and <b>nothing</b>.'),
    P(WR, '', ['I didn\'t see anybody.', 'I didn\'t see nobody.', 'I never didn\'t see anybody.'], 0, 'One no-word: <b>didn\'t</b>.'),
    B('Scout didn\'t find anybody.', FX, 'Keep didn\'t. nobody becomes <b>anybody</b>.', ['nobody', 'no'], { from: 'Scout didn\'t find nobody.', show: S('Scout didn\'t find nobody.') }),
    W('Who is right?', S('We can\'t go nowhere.'), ['Binyamin', 'Two no-words.<br>Say: We can\'t go anywhere.'], ['Avrumi', 'It is right.<br>Two no-words make it strong.'], 0, 'One no-word: <b>We can\'t go anywhere.</b>', { c: ['Yehuda', 'Take out go.<br>Say: We can\'t nowhere.'] }),
    So(OK, ['one', 'two'], [['Nobody came.', 0], ['Nobody didn\'t come.', 1], ['We had no food.', 0], ['We didn\'t have no food.', 1]], 'One no-word is right.'),
    P('Which word fits?', S('Tzvi Hirsch didn\'t eat ___. (one no-word only)'), ['anything', 'nothing', 'none'], 0, 'didn\'t is the no-word. Then <b>anything</b>.'),
    B('We saw nothing.', FX, 'Take out didn\'t: <b>saw nothing</b>.', ['didn\'t', 'see'], { from: 'We didn\'t see nothing.', show: S('We didn\'t see nothing.') }),
    T('I don\'t have no water.', ['don\'t', 'no'], TT, '<b>don\'t</b> and <b>no</b>.'),
    F('Tap every one that is right.', ['We never gave up.', 'We didn\'t never give up.', 'Avrumi heard nothing.', 'Avrumi didn\'t hear nothing.', 'I don\'t have any water.', 'I don\'t have no water.'], ['We never gave up.', 'Avrumi heard nothing.', 'I don\'t have any water.'], 'One no-word in each.'),
    B('I don\'t have any water.', FX, 'Keep don\'t. no becomes <b>any</b>.', ['no', 'none'], { from: 'I don\'t have no water.', show: S('I don\'t have no water.') }),
    P('Which word fits?', S('We didn\'t go ___. (one no-word only)'), ['anywhere', 'nowhere', 'nobody'], 0, 'didn\'t is the no-word. Then <b>anywhere</b>.'),
    P(WR, '', ['Nobody saw the drone.', 'Nobody didn\'t see the drone.', 'Nobody never saw the drone.'], 0, 'One no-word: <b>Nobody</b>.')
  ],
  done: { say: 'I can fix a double negative!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    made: 'Tzvi Hirsch\'s story', home: 'Say: I didn\'t see anything. Then say it another way.' }
});
