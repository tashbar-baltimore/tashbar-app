/* v2/app/grammar/g6-15.js: Grammar Level 6, Lesson 15: Possessive pronouns and contractions (GRAM.L06.15). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the lost and found).
   The rules taught, each checked against words that could break it:
   - A possessive pronoun (its, your, their, whose) never has an apostrophe. In a contraction (it's, you're, they're, who's) the
     apostrophe stands for missing letters. Test: say the long way (it is); if it makes sense, use the apostrophe.
   - Breakers: one's (an apostrophe): never; who's and it's can also mean who has / it has: every item uses 'is' (said in no rule,
     so the rule 'missing letters' stays true); there is a place word, not a pronoun: offered as the third word, called a place
     word; group nouns (choir: its or their): never an owner.
   TWO-RIGHT TEST: every 'Which word fits?' offers the pair and a third word that makes no sense there ('Look! Their time for',
   'The dog wagged your tail' is a wrong meaning, checked one by one); no choice is a word spelled wrong (MISTAKES 69): all are real
   words, and the ask is 'Which word fits?'. Each fix build offers the sound-alike as the extra tile, lowercase when the right
   first word is lowercased by the maker. Who's right?: Avrumi right in Together, Binyamin in the check (MISTAKES 85).
   Builds on: Level 6, Lesson 14 (pronouns and antecedents). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var FIXW = 'Fix the word. Build it.';
var CONQ = 'Tap every contraction.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-15', code: 'GRAM.L06.15', per: 5, shufPicks: true,
  skill: 'I can choose the right possessive or contraction.',
  builds: 'Level 6, Lesson 14: pronouns and antecedents',
  game: { game: 'switch-yard', skill: 'GRAM.L06.15' },
  alt: { 'It\'s blue and soft.': ['It\'s soft and blue.'], 'If you\'re missing it, ask Ezra.': ['Ask Ezra if you\'re missing it.'] },   /* REV-GR6A: the if part at the end is right too (CHECK2 B5) */
  photos: [['/pics/lang-mech7-coat-rack.webp', 'A boy holds up a warm coat from the rack'], ['/pics/core-c45-p-snow.webp', 'A quiet snowy street of rowhouses while a father shovels']],
  hook: { label: 'Its or it\'s', title: 'Its or <em>it\'s</em>?',
    pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    pair: [{ text: 'The sled lost <b>it\'s</b> rope.' }, { text: 'The sled lost <b>its</b> rope.' }],
    point: '<b>It\'s</b> means it is. The sled lost it is rope? No. So: <b>its</b>.',
    lines: ['The sled lost it\'s rope.', 'The sled lost its rope.'] },
  hookb: P(FIT, '<b>Look! ___ snowing again.</b>', ['Its', 'It\'s', 'Whose'], 1, 'Say the long way: <b>it is</b> snowing. So: <b>It\'s</b>.', { pay: 'It\'s!' }),
  warm: [
    P('Which word fits?', '<b>The boys lost ___ own mittens.</b>', ['their', 'his', 'its'], 0, 'Boys is more than one: <b>their</b>.'),
    P('What does the bold word stand for?', 'Yisroel wrote Zeidy a note and mailed <b>it</b>.', ['Yisroel', 'note', 'Zeidy'], 1, 'Mailed what? The <b>note</b>.')
  ],
  teach: [
    { label: 'possessive pronouns', title: 'No <em>apostrophe</em>', text: 'The sled lost its rope.',
      steps: [['<b>Its</b> tells whose rope.', [3], 'hA'], ['A possessive pronoun has no apostrophe.', [], 'hB']],
      end: 'Possessive pronouns: its, your, their, whose. They never have an apostrophe.' },
    { label: 'contractions', title: 'Missing <em>letters</em>', text: 'It\'s cold, and you\'re late.',
      steps: [['<b>It\'s</b> means it is.', [0], 'hA'], ['<b>You\'re</b> means you are.', [4], 'hB']],
      end: 'The apostrophe stands for missing letters. They\'re is they are. Who\'s is who is.' },
    { label: 'the long way', title: 'Say the long <em>way</em>', vs: 'They\'re coats are wet.', text: 'Their coats are wet.',
      steps: [['Say the long way: they are coats? No.', [0], 'hA'], ['So it is <b>their</b>: it tells whose coats.', [0, 1], 'hB'],
        ['<b>There</b> is different. It tells a place: over there.', [], 'hB']],   /* REV-GR6A 2026-12-22: there was asked in 6 items and never taught */
      end: 'Test: say the long way. If it makes sense, use the apostrophe. There tells a place.' }
  ],
  we: [
    P(FIT, '<b>___ coming to the concert tonight?</b>', ['Whose', 'Who\'s', 'Their'], 1, 'Say the long way: <b>who is</b> coming? Yes: <b>Who\'s</b>.', { hint: 'Say the long way: who is.' }),
    P(FIT, '<b>Please hang up ___ coat, Ezra.</b>', ['your', 'you\'re', 'there'], 0, 'You are coat? No. Whose coat: <b>your</b>.', { hint: 'Say the long way: you are.' }),
    F('Tap every sentence that is right.', ['The sled lost its rope.', 'It\'s snowing.', 'The sled lost it\'s rope.', 'Its snowing.'], ['The sled lost its rope.', 'It\'s snowing.'], '<b>Its rope</b> tells whose. <b>It\'s snowing</b> means it is snowing.', { hint: 'Say each it\'s the long way.' }),
    W('Who is right?', '<b>The boys took off ___ boots.</b> Which fits?', ['Avrumi', 'Their. It tells whose boots.'], ['Yehuda', 'They\'re. The boots are theirs.'], 0, 'They are boots? No. Whose boots: <b>their</b>.', { c: ['Binyamin', 'There. The boots are over there.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: its, it\'s, your, you\'re', 'Level 2: their, they\'re, there, whose', 'Level 3: fix the word'],
  L1: [
    P(FIT, '<b>The dog wagged ___ tail.</b>', ['its', 'it\'s', 'your'], 0, 'It is tail? No. Whose tail: <b>its</b>.'),
    P(FIT, '<b>Look! ___ time for the concert.</b>', ['Its', 'It\'s', 'Their'], 1, '<b>It is</b> time: <b>It\'s</b>.'),
    P(FIT, '<b>Ezra, ___ late for the bus!</b>', ['your', 'you\'re', 'its'], 1, '<b>You are</b> late: <b>you\'re</b>.'),
    P(FIT, '<b>Is this ___ scarf, Akiva?</b>', ['your', 'you\'re', 'it\'s'], 0, 'You are scarf? No. Whose scarf: <b>your</b>.'),
    P(FIT, '<b>The bird left ___ nest.</b>', ['it\'s', 'its', 'you\'re'], 1, 'It is nest? No. Whose nest: <b>its</b>.'),
    F(CONQ, ['it\'s', 'its', 'you\'re', 'your'], ['it\'s', 'you\'re'], '<b>It\'s</b> is it is. <b>You\'re</b> is you are.'),
    P(FIT, '<b>Menachem, ___ pictures came out great.</b>', ['you\'re', 'your', 'it\'s'], 1, 'Whose pictures: <b>your</b>.')
  ],
  L2: [
    P(FIT, '<b>The boys packed ___ lunches.</b>', ['there', 'they\'re', 'their'], 2, 'Whose lunches: <b>their</b>.'),
    P(FIT, '<b>Put the sleds over ___.</b>', ['there', 'their', 'they\'re'], 0, 'A place: <b>there</b>.'),
    P(FIT, '<b>Look! ___ shoveling the path.</b>', ['They\'re', 'Their', 'Whose'], 0, '<b>They are</b> shoveling: <b>They\'re</b>.'),
    P(FIT, '<b>___ hat is this?</b>', ['Who\'s', 'Whose', 'Their'], 1, 'Who is hat? No. <b>Whose</b> hat.'),
    P(FIT, '<b>___ ready to go home?</b>', ['Whose', 'Who\'s', 'Their'], 1, '<b>Who is</b> ready: <b>Who\'s</b>.'),
    P(FIT, '<b>The fathers parked ___ cars outside.</b>', ['they\'re', 'their', 'there'], 1, 'Whose cars: <b>their</b>.'),
    P(FIT, '<b>___ coats are wet. Hang them up.</b>', ['Their', 'They\'re', 'There'], 0, 'They are coats? No. Whose coats: <b>Their</b>.')
  ],
  L3: [
    B('It\'s cold outside.', FIXW, '<b>It is</b> cold: <b>It\'s</b>.', ['its'], { show: S('Its cold outside.') }),
    B('The cat licked its paw.', FIXW, 'Whose paw: <b>its</b>. No apostrophe.', ['it\'s'], { show: S('The cat licked it\'s paw.') }),
    B('You\'re my best friend.', FIXW, '<b>You are</b> my friend: <b>You\'re</b>.', ['your'], { show: S('Your my best friend.') }),
    B('The boys hung up their coats.', FIXW, 'Whose coats: <b>their</b>.', ['they\'re'], { show: S('The boys hung up they\'re coats.') }),
    B('Whose sled is this?', FIXW, 'Who is sled? No. <b>Whose</b> sled.', ['who\'s'], { show: S('Who\'s sled is this?') }),
    B('Leave the boxes there.', FIXW, 'A place: <b>there</b>.', ['their'], { show: S('Leave the boxes their.') })
  ],
  big: { label: 'Fix the lost and found notice', pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the rack',
    lines: ['<b>Yisroel\'s lost and found notice:</b>', 'Who\'s scarf is this? Its blue and soft. If your missing it, ask Ezra. The boys left they\'re boots by the door.'],
    steps: [
      B('Whose scarf is this?', FIXW, 'Who is scarf? No. <b>Whose</b> scarf.', ['who\'s'], { from: 'Who\'s scarf is this?', to: 'Whose scarf is this?' }),
      B('It\'s blue and soft.', FIXW, '<b>It is</b> blue: <b>It\'s</b>.', ['its'], { from: 'Its blue and soft.', to: 'It\'s blue and soft.' }),
      B('If you\'re missing it, ask Ezra.', FIXW, '<b>You are</b> missing it: <b>you\'re</b>.', ['your'], { from: 'If your missing it, ask Ezra.', to: 'If you\'re missing it, ask Ezra.' }),
      B('The boys left their boots by the door.', FIXW, 'Whose boots: <b>their</b>.', ['they\'re'], { from: 'The boys left they\'re boots by the door.', to: 'The boys left their boots by the door.' }),
      P('Which word in the notice is a contraction?', '', ['their', 'whose', 'it\'s'], 2, '<b>It\'s</b> means it is.')
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>The snowman lost it\'s hat.</b>',
    opts: ['It\'s means it is. Use its.', 'It needs a comma after lost.', 'Nothing is wrong with it.'], right: 0,
    why: 'It is hat? No. Whose hat: <b>The snowman lost its hat.</b>', pay: 'Its!',
    fix: B('The snowman lost its hat.', 'Fix it. Build it.', 'Whose hat: <b>its</b>. No apostrophe.', ['it\'s']) },
  mixed: [
    P('Which word fits?', '<b>Ezra shoveled ___ own steps.</b>', ['their', 'its', 'his'], 2, 'Ezra is one boy: <b>his</b>.'),
    P('Which word fits?', '<b>Ezra and ___ carried the chairs.</b>', ['him', 'he', 'them'], 1, 'Cover Ezra: <b>he</b> carried the chairs.'),
    P('Which words fit?', '<b>Look! The snow ___ again.</b>', ['is falling', 'was falling', 'will be falling'], 0, '<b>Look!</b> It is going on now.'),
    P(FIT, '<b>Please take off ___ wet boots.</b>', ['your', 'you\'re', 'there'], 0, 'Whose boots: <b>your</b>.')
  ],
  check: [
    P(FIT, '<b>The shul raised ___ roof.</b>', ['it\'s', 'its', 'your'], 1, 'Whose roof: <b>its</b>.'),
    P(FIT, '<b>___ the last day of Chanukah.</b>', ['Its', 'It\'s', 'Whose'], 1, '<b>It is</b> the last day: <b>It\'s</b>.'),
    P(FIT, '<b>The boys said ___ ready.</b>', ['their', 'they\'re', 'there'], 1, '<b>They are</b> ready: <b>they\'re</b>.'),
    F(CONQ, ['who\'s', 'whose', 'they\'re', 'their'], ['who\'s', 'they\'re'], '<b>Who\'s</b> is who is. <b>They\'re</b> is they are.'),
    B('You\'re on the list.', FIXW, '<b>You are</b> on the list: <b>You\'re</b>.', ['your'], { show: S('Your on the list.') }),
    P(FIT, '<b>Is this ___ glove, Yisroel?</b>', ['you\'re', 'your', 'its'], 1, 'Whose glove: <b>your</b>.'),
    P(FIT, '<b>Stack the chairs over ___.</b>', ['they\'re', 'their', 'there'], 2, 'A place: <b>there</b>.'),
    W('Who is right?', '<b>___ turn is it?</b> Which fits?', ['Avrumi', 'Who\'s. It asks about a person.'], ['Yehuda', 'Your. It is your turn.'], 2, 'It asks who owns the turn: <b>Whose</b> turn is it?', { c: ['Binyamin', 'Whose. It asks who owns the turn.'] }),
    B('The fathers parked their cars.', FIXW, 'Whose cars: <b>their</b>.', ['there'], { show: S('The fathers parked there cars.') }),
    P(FIT, '<b>___ coming to help?</b>', ['Whose', 'Who\'s', 'Its'], 1, '<b>Who is</b> coming: <b>Who\'s</b>.'),
    P(FIT, '<b>The sled is old. ___ rope is too short.</b>', ['Its', 'It\'s', 'Whose'], 0, 'It is rope? No. Whose rope: <b>Its</b>.'),
    B('Is this your sled?', FIXW, 'Whose sled: <b>your</b>.', ['you\'re'], { show: S('Is this you\'re sled?') })
  ],
  done: { say: 'I can choose the right possessive or contraction!', pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the rack',
    made: 'Yisroel\'s lost and found notice, fixed', home: 'Write it\'s and its in two sentences.' }
});
