/* v2/app/grammar/g5-43.js: Grammar Level 5, Lesson 43: Homophones (GRAM.L05.35). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 54. Our own sentences (her rule).
   Story: Book B1, the silver esrog box: the boys write a note to the Rav about what they found.
   The rules taught (one pair a screen): homophones sound the same but are spelled differently and mean different things; pick by meaning.
   - to (toward a place), two (the number 2), too (also, or very much).
   - there (a place; it has here inside it), their (who owns it).
   - hear (with your ear), here (this place); write (with a pen), right (correct); knew (was sure), new (not old).
   Break cases kept out: they're, it's/its, you're/your, who's/whose (Lesson 44); right as a direction (both meanings are spelled right,
   so a right/write blank always means correct or a pen); a tap that asks for "the homophones" (we, I, see, be all have one): every tap
   asks for one meaning (the word that means also, the word that tells a place).
   Two-right test: every blank has one word whose meaning fits; the wrong choices are the other homophones or a misspelling; builds
   that could start another way have it in alt; tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Tzvi Hirsch in the check (plan grammar-3L4-G5B-PLAN.md).
   Builds on: Level 5, Lesson 41: possessive pronouns (their). Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?', WR = 'Which one is written right?', PICK = 'Build it. Pick the right homophones.', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-43', code: 'GRAM.L05.35', shufPicks: true,
  skill: 'I can pick the right homophone.',
  builds: 'Level 5, Lesson 41: possessive pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.35' },
  alt: {
    'There are two clues.': ['Two clues are there.']
  },
  photos: [['/pics/core-c45-b1-ch8.webp', 'The boys crowd the doorway of the Rav\'s office holding a notebook, a drawing and a tiny plastic bag'], ['/pics/core-c45-b1-ch3-leaves.webp', 'Leaves on the stairs going up']],
  hook: { label: 'Sounds the same', title: '<em>here</em> or <em>hear</em>?',
    pic: '/pics/core-c45-b1-ch8.webp', alt: 'The boys crowd the doorway of the Rav\'s office holding a notebook, a drawing and a tiny plastic bag',
    pair: [{ text: 'I can <b>here</b> the Rav.' }, { text: 'I can <b>hear</b> the Rav.' }], point: 'Homophones sound the same but mean different things. Pick by meaning.',
    lines: ['I can here the Rav.', 'I can <b>hear</b> the Rav.'] },
  hookb: P(FIT, S('Avrumi drew ___ dots.'), ['two', 'to', 'too'], 0, 'A number: <b>two</b>.', { pay: 'Two!' }),
  warm: [
    P('Which one is right?', S('<b>Six</b> boys own the bags.'), ['the boys\' bags', 'the boy\'s bags', 'the boys bag\'s'], 0, 'More than one, ending in s: <b>boys\'</b>.'),
    P('Which owner word fits?', S('The boys packed ___ lunches.'), ['their', 'theirs', 'them'], 0, 'Before the noun lunches: <b>their</b>.')
  ],
  teach: [
    { label: 'to, two, too', title: '<em>to</em>, <em>two</em>, <em>too</em>', text: 'Two boys went to the office too.',
      steps: [['<b>Two</b> is a number.', [0], 'hA'], ['<b>to</b> shows where. <b>too</b> means also.', [3, 6], 'hB']],
      end: 'Too can also mean very much: too hot.' },
    { label: 'there, their', title: '<em>there</em> or <em>their</em>?', text: 'Their notebook is over there.',
      steps: [['<b>Their</b> shows who owns it.', [0, 1], 'hA'], ['<b>there</b> tells a place. It has here inside it.', [4], 'hB']],
      end: 'Their is an owner word. There is a place.' },
    { label: 'hear, here', title: '<em>hear</em> or <em>here</em>?', text: 'Come here and hear the clue.',
      steps: [['<b>here</b>: this place.', [1], 'hA'], ['<b>hear</b>: you hear with your ear.', [3], 'hB']],
      end: 'Write with a pen; right means correct. New is not old; knew means you were sure.' }
  ],
  we: [
    P(FIT, S('The box was ___ heavy to lift.'), ['too', 'to', 'two'], 0, 'Very much: <b>too</b> heavy.', { hint: 'Which one means very much?' }),
    So('A place or an owner?', ['A place: there', 'An owner: their'], [['over ___', 0], ['___ map', 1], ['sit ___', 0], ['___ coats', 1], ['out ___', 0], ['___ idea', 1]], 'A place: over <b>there</b>, sit <b>there</b>, out <b>there</b>. An owner: <b>their</b> map, coats, idea.', { hint: 'Does a noun they own come next?' }),
    B('I can hear the bell.', 'Use the word for listening. Build it.', 'With your ear: <b>hear</b>.', ['here'], { hint: 'Hear has ear inside it.' }),
    W('Who is right?', WR, ['Avrumi', 'I knew the answer.<br>Knew means I was sure.'], ['Binyamin', 'I new the answer.<br>New sounds the same.'], 0, 'Was sure: <b>knew</b>.', { c: ['Tzvi Hirsch', 'I knewd the answer.<br>It is in the past.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: which word fits?', 'Level 2: written right', 'Level 3: build it'],
  L1: [
    P(FIT, S('Please ___ your name on the list.'), ['write', 'right', 'wrihte'], 0, 'With a pen: <b>write</b>.'),
    P(FIT, S('We put the map over ___.'), ['there', 'their', 'thier'], 0, 'A place: <b>there</b>.'),
    P(FIT, S('The boys packed ___ bags.'), ['their', 'there', 'theyr'], 0, 'Who owns the bags: <b>their</b>.'),
    T('The Rav came to the office too.', ['too'], 'Tap the word that means also.', '<b>too</b> means also.'),
    P(FIT, S('Mr. Gomez had a ___ key.'), ['new', 'knew', 'nue'], 0, 'Not old: <b>new</b>.'),
    P(FIT, S('Can you ___ the bell?'), ['hear', 'here', 'heer'], 0, 'With your ear: <b>hear</b>.')
  ],
  L2: [
    P(WR, '', ['We went to the office at two.', 'We went too the office at two.', 'We went to the office at to.'], 0, 'Where: <b>to</b>. The number: <b>two</b>.'),
    P(WR, '', ['Their drawing is over there.', 'There drawing is over their.', 'Their drawing is over their.'], 0, 'Owner: <b>Their</b>. Place: <b>there</b>.'),
    So('Which word is it?', ['hear', 'here'], [['listen with your ear', 0], ['in this place', 1], ['___ the bell', 0], ['come over ___', 1]], '<b>hear</b>: with your ear. <b>here</b>: this place.'),
    B('We knew the answer.', 'Use the word that means we were sure. Build it.', 'Were sure: <b>knew</b>.', ['new']),
    P(WR, '', ['You got the right answer.', 'You got the write answer.', 'You got the rite answer.'], 0, 'Correct: <b>right</b>.'),
    T('Please come here and sit.', ['here'], 'Tap the word that tells a place.', '<b>here</b>: this place.')
  ],
  L3: [
    B('There are two clues.', PICK, 'No one owns them: <b>There</b>, not their. The number: <b>two</b>.', ['their', 'too']),
    B('I can hear the Rav.', PICK, 'With your ear: <b>hear</b>.', ['here']),
    B('Write your name on the board.', 'Use the word for a pen. Build it.', 'With a pen: <b>Write</b>.', ['right']),
    B('The lock was new.', 'New means not old. Build it.', 'Not old: <b>new</b>.', ['knew'])
  ],
  big: { label: 'Fix the note to the Rav', pic: '/pics/core-c45-b1-ch8.webp', alt: 'The boys crowd the doorway of the Rav\'s office holding a notebook, a drawing and a tiny plastic bag',
    lines: ['<b>The boys wrote a note to the Rav.</b>', 'Some words sound right but are spelled wrong. Fix each line.'],
    steps: [
      P(WR, S('<b>We new the box was missing.</b>'), ['We knew the box was missing.', 'We new the box was missing.', 'We gnew the box was missing.'], 0, 'Were sure: <b>knew</b>.', { from: 'We new the box was missing.', to: 'We knew the box was missing.', pay: 'Fixed!' }),
      P(WR, S('<b>Avrumi drew too pictures.</b>'), ['Avrumi drew two pictures.', 'Avrumi drew to pictures.', 'Avrumi drew too pictures.'], 0, 'The number: <b>two</b>.', { from: 'Avrumi drew too pictures.', to: 'Avrumi drew two pictures.' }),
      P(WR, S('<b>We found a dot their.</b>'), ['We found a dot there.', 'We found a dot their.', 'We found a dot thear.'], 0, 'A place: <b>there</b>.', { from: 'We found a dot their.', to: 'We found a dot there.' }),
      P(WR, S('<b>Please come hear and see.</b>'), ['Please come here and see.', 'Please come hear and see.', 'Please come heer and see.'], 0, 'This place: <b>here</b>.', { from: 'Please come hear and see.', to: 'Please come here and see.' }),
      W('Who is right?', 'Which word fits? <b>Is this the ___ esrog?</b>', ['Tzvi Hirsch', 'write<br>It sounds the same.'], ['Yehuda', 'right<br>Right means correct.'], 1, 'Correct: <b>right</b>.', { c: ['Binyamin', 'rite<br>Short and simple.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>The boys left there bags here.</b>',
    opts: ['Their shows who owns the bags.', 'Here should be hear.', 'Nothing. It is right.'], right: 0,
    why: 'Who owns the bags: <b>The boys left their bags here.</b>', pay: 'Their bags!',
    fix: B('The boys left their bags here.', FIX, 'Who owns them: <b>their</b>.', ['there']) },
  mixed: [
    P('Which word fits?', S('We did it all by ___.'), ['ourselves', 'ourself', 'us'], 0, 'It points back to we: <b>ourselves</b>.'),
    P('Which owner word fits?', S('The prize is ___.'), ['ours', 'our', 'we'], 0, 'No noun after it: <b>ours</b>.'),
    P('Which one is written right?', '', ['Rabbi Y. Feldman left at 3 p.m. today.', 'Rabbi Y Feldman left at 3 p.m. today.', 'Rabbi Y. Feldman left at 3 pm. today.'], 0, 'Every short form has its period: <b>Y.</b> and <b>p.m.</b>'),
    P('What does it mean?', S('You\'re right.'), ['You are right.', 'You were right.', 'You will be right.'], 0, '<b>You\'re</b> = you are.')
  ],
  check: [
    P(FIT, S('We walked ___ the Rav\'s office.'), ['to', 'too', 'two'], 0, 'Where: <b>to</b>.'),
    P(FIT, S('Put the box over ___.'), ['there', 'their', 'theyre'], 0, 'A place: <b>there</b>.'),
    B('I knew the answer.', 'Knew means you were sure. Build it.', 'Was sure: <b>knew</b>.', ['new']),
    P(FIT, S('The boys lost ___ map.'), ['their', 'there', 'thare'], 0, 'Who owns the map: <b>their</b>.'),
    T('Come here and see the clue.', ['here'], 'Tap the word that tells a place.', '<b>here</b>: this place.'),
    W('Who is right?', 'Which word fits? <b>I can ___ the bell.</b>', ['Avrumi', 'here<br>The bell is here.'], ['Tzvi Hirsch', 'hear<br>You hear with your ear.'], 1, 'With your ear: <b>hear</b>.', { c: ['Yehuda', 'heer<br>Like cheer.'] }),
    So('Which word is it?', ['to', 'two', 'too'], [['toward a place', 0], ['the number 2', 1], ['also', 2]], '<b>to</b>: toward. <b>two</b>: 2. <b>too</b>: also.'),
    P(WR, '', ['Please write your name.', 'Please right your name.', 'Please wright your name.'], 0, 'With a pen: <b>write</b>.'),
    P(FIT, S('Avrumi ___ the answer.'), ['knew', 'new', 'gnew'], 0, 'Was sure: <b>knew</b>.'),
    B('Two boys went to the office.', PICK, 'The number: <b>Two</b>. Where: <b>to</b>.', ['too'])
  ],
  done: { say: 'I can pick the right homophone!', pic: '/pics/core-c45-b1-ch3-leaves.webp', alt: 'Leaves on the stairs going up',
    made: 'The note to the Rav', home: 'Say a sentence with two and one with too.' }
});
