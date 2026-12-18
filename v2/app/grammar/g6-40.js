/* v2/app/grammar/g6-40.js: Grammar Level 6, Lesson 40: Words people mix up (GRAM.L06.35): accept and except, affect and effect,
   than and then. The last lesson of Level 6.
   Seat 3L4. SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); season: Shvat, winter
   (the coat drive, cocoa, sleds). Story: The Winter Newsletter, last page: the boys fix the mixed-up words in the coat drive notice.
   The rules taught, each checked against words that could break it:
   - accept: to take, or to agree to. except: but not. "expect" is never a choice where it would also make sense.
   - affect: a verb, to change something. effect: a noun, the result (a big effect, the effect, an effect). "effect" as a verb (to
     bring about) and "affect" as a noun are kept out, so "will effect the game" is the usual wrong line, as in her book.
   - than compares (taller than, more than). then tells when (and then, back then, first ... then).
   TWO-RIGHT TEST: every blank has one meaning tag (the sort labels say what each word means); every choice put in; builds name what
   to say in the ask; comparison builds name who is taller in the show; tworight.js run.
   Who's right?: Yehuda right in Together, Avrumi in the check.
   Builds on: Level 6, Lesson 39 (apostrophes). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, So = GR.sort;
var FIT = 'Which word fits?', WRONG = 'Which one is written wrong?', MEAN = 'What does it mean?', RIGHTW = 'Which one is written right?',
  WHEN = 'Tap the word that tells when.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-40', code: 'GRAM.L06.35', per: 5, shufPicks: true,
  skill: 'I can pick between words that sound alike.',
  builds: 'Level 6, Lesson 39: apostrophes',
  game: { game: 'switch-yard', skill: 'GRAM.L06.35' },
  notRight: { 'Ezra is taller than Dov.': 'the show says Dov is 5 feet and Ezra is 4 feet', 'Avi is taller than Eli.': 'Avrumi wrote that Eli is taller; the fix keeps his meaning',
    'First we ate, then we lit candles.': 'the show says the candles came first',
    'First bring the coat, we will hang it then.': 'two whole sentences joined by a comma alone (Lesson 37)', 'First we lit candles, we ate then.': 'two whole sentences joined by a comma alone (Lesson 37)' },
  photos: [['/pics/lang-mech7-coat-rack.webp', 'At the chesed sale a boy in a navy sweater holds up a warm winter coat to show a younger boy'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy with glasses marks a printed newsletter page with a red pen while a friend leans over his shoulder']],
  hook: { label: 'One letter', title: '<em>accept</em> or <em>except</em>?',
    pic: '/pics/lang-mech7-coat-rack.webp', alt: 'At the chesed sale a boy in a navy sweater holds up a warm winter coat to show a younger boy',
    pair: [{ text: '<b>We accept the coats.</b> We take them.' }, { text: '<b>We took every coat except the red one.</b> All but the red one.' }],
    point: 'Two words that sound alike can mean very different things.',
    lines: ['We accept the coats. We take them.', 'We took every coat except the red one. All but the red one.'] },
  hookb: P(FIT, S('Dov is taller ___ Ezra.'), ['than', 'then', 'that'], 0, 'Comparing: <b>than</b>.', { pay: 'Than!' }),
  warm: [
    P('Which one shows many owners?', '', ['the boys\' sleds', 'the boy\'s sleds', 'the boys sleds'], 0, 'Many boys: <b>boys\'</b>.'),
    P(FIT, S('The sled lost ___ rope.'), ['its', 'it\'s', 'it'], 0, 'The sled owns it: <b>its</b>.')
  ],
  teach: [
    { label: 'accept and except', title: 'accept or except', text: 'We accept every coat except torn ones.',
      steps: [['<b>accept</b>: to take it.', [1], 'hA'], ['<b>except</b>: but not.', [4], 'hB']],
      end: '<b>Ex</b>cept sounds like <b>ex</b>it: it leaves something out.' },
    { label: 'affect and effect', title: 'affect or effect', text: 'The cold can affect the pipes, and the effect is a leak.',
      steps: [['<b>affect</b> is a verb: it changes something.', [3], 'hA'], ['<b>effect</b> is a noun: the result. Look for <b>the</b>, <b>a</b> or <b>an</b> before it.', [8, 9], 'hB']],
      end: '<b>A</b> for action: affect. <b>E</b> for end result: effect.' },
    { label: 'than and then', title: 'than or then', text: 'Dov ran faster than Avi, and then he rested.',
      steps: [['<b>than</b> compares: faster than.', [2, 3], 'hA'], ['<b>then</b> tells when: next, after that.', [7], 'hB']],
      end: '<b>Then</b> and <b>when</b> both have e: then tells time.' }
  ],
  we: [
    P(FIT, S('Everyone came ___ Dov.'), ['except', 'accept', 'expert'], 0, 'All but Dov: <b>except</b>.', { hint: 'Does it mean take, or but not?' }),
    T('First we ate, then we sang.', ['then'], WHEN, 'Next, after that: <b>then</b>.', { hint: 'Which word means next?' }),
    P(FIT, S('The cold had a big ___ on the plants.'), ['effect', 'affect', 'effort'], 0, 'A big ___ is a noun, the result: <b>effect</b>.', { hint: 'Is it a thing, or a doing word?' }),
    W('Who is right?', '<b>Please except this gift.</b> Is it right?', ['Yehuda', 'No. To take it is accept.'], ['Avrumi', 'Yes. Except means take.'], 0, 'To take it: <b>Please accept this gift.</b>', { c: ['Binyamin', 'No. It should be expect.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: accept and except', 'Level 2: affect and effect', 'Level 3: than and then'],
  L1: [
    P(FIT, S('Rabbi Gold will ___ our thank-you note.'), ['accept', 'except', 'exact'], 0, 'To take it: <b>accept</b>.'),
    So(FIT, ['accept: take or agree to', 'except: but not'], [['Please ___ my thanks.', 0], ['He will ___ the job.', 0], ['Will you ___ the gift?', 0], ['All the boys ___ Avi came.', 1], ['Every day ___ Shabbos.', 1], ['We ate all ___ the crust.', 1]], 'Take: <b>accept</b>. But not: <b>except</b>.'),
    B('Everyone came except Dov.', 'Everyone came, but not Dov. Build it.', 'But not: <b>except</b>.', ['accept']),
    P(WRONG, '', ['I except your offer.', 'I accept your offer.', 'All came except Eli.'], 0, 'To agree to it: <b>accept</b>.'),
    P(FIT, S('We packed all the food ___ the soup.'), ['except', 'accept', 'extra'], 0, 'All but the soup: <b>except</b>.'),
    P(MEAN, S('accept'), ['to take or agree to', 'but not', 'to wait for'], 0, '<b>accept</b>: to take or agree to.')
  ],
  L2: [
    P(FIT, S('Loud noise can ___ your sleep.'), ['affect', 'effect', 'afford'], 0, 'To change it, a verb: <b>affect</b>.'),
    So(FIT, ['affect: to change (a verb)', 'effect: the result (a noun)'], [['The snow will ___ the trip.', 0], ['Will the cold ___ the plants?', 0], ['Does noise ___ you?', 0], ['The medicine had a good ___.', 1], ['What was the ___ of the storm?', 1], ['The ___ was a big puddle.', 1]], 'A doing word: <b>affect</b>. A thing, the result: <b>effect</b>.'),
    P(WRONG, '', ['The rain will effect the game.', 'The rain will affect the game.', 'The rain had an effect on the game.'], 0, 'To change it, a verb: <b>affect</b>.'),
    B('The cold had an effect on the pipes.', 'Fill the blank. Build it.', 'An ___: a noun, <b>effect</b>.', ['affect'], { show: S('The cold had an ___ on the pipes.') }),
    P(FIT, S('Did the fast ___ how you felt?'), ['affect', 'effect', 'effects'], 0, 'To change it, a verb: <b>affect</b>.'),
    P(MEAN, S('effect'), ['the result', 'to change', 'but not'], 0, '<b>effect</b>: the result.')
  ],
  L3: [
    P(FIT, S('Avi is older ___ Eli.'), ['than', 'then', 'thin'], 0, 'Comparing: <b>than</b>.'),
    P(FIT, S('We davened, and ___ we ate.'), ['then', 'than', 'them'], 0, 'Next: <b>then</b>.'),
    So(FIT, ['than: compares', 'then: tells when'], [['This hill is bigger ___ that one.', 0], ['I like cocoa more ___ tea.', 0], ['Snow is colder ___ rain.', 0], ['First wash, ___ eat.', 1], ['We left, and ___ it snowed.', 1], ['Back ___, Zeidy was a boy.', 1]], 'Comparing: <b>than</b>. Time: <b>then</b>.'),
    B('Dov is taller than Ezra.', 'Compare them. Build it.', 'Comparing: <b>than</b>.', ['then'], { show: S('Dov: 5 feet tall. Ezra: 4 feet tall.') }),
    P(WRONG, '', ['My sled is faster then yours.', 'My sled is faster than yours.', 'We sledded, then we rested.'], 0, 'Comparing: <b>than</b>.'),
    T('First we shoveled, then we drank cocoa.', ['then'], WHEN, 'Next: <b>then</b>.')
  ],
  big: { label: 'Fix the coat drive notice', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy with glasses marks a printed newsletter page with a red pen while a friend leans over his shoulder',
    lines: ['<b>The coat drive notice has five mixed-up words:</b>', 'We except coats every day. We take them every day accept Shabbos. The cold can effect the little ones. A warm coat has a good affect. First bring the coat, than we will hang it.'],
    steps: [
      P(FIT, '', ['accept', 'except', 'exit'], 0, 'To take them: <b>accept</b>.', { from: 'We except coats every day.', to: 'We accept coats every day.' }),
      P(FIT, '', ['except', 'accept', 'exist'], 0, 'All days but Shabbos: <b>except</b>.', { from: 'We take them every day accept Shabbos.', to: 'We take them every day except Shabbos.' }),
      B('The cold can affect the little ones.', 'Fix it. Build it.', 'To change, a verb: <b>affect</b>.', ['effect'], { from: 'The cold can effect the little ones.', to: 'The cold can affect the little ones.' }),
      P(FIT, '', ['effect', 'affect', 'effective'], 0, 'A good ___ is a noun: <b>effect</b>.', { from: 'A warm coat has a good affect.', to: 'A warm coat has a good effect.' }),
      B('First bring the coat, then we will hang it.', 'Fix it. Build it.', 'Next: <b>then</b>.', ['than'], { from: 'First bring the coat, than we will hang it.', to: 'First bring the coat, then we will hang it.' })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Eli is taller then Avi.</b>',
    opts: ['Comparing needs than, not then.', 'Taller needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'He compares the two boys: <b>Eli is taller than Avi.</b>', pay: 'Than!',
    fix: B('Eli is taller than Avi.', 'Fix it. Build it.', 'Comparing: <b>than</b>.', ['then']) },
  mixed: [
    P('Which one shows many owners?', '', ['the men\'s hats', 'the mens\' hats', 'the mens hats'], 0, 'Men has no s at the end: <b>men\'s</b>.'),
    P(RIGHTW, '', ['“Is it cold?” Dov asked.', '“Is it cold”? Dov asked.', '“Is it cold,” Dov asked?'], 0, 'He asks: the question mark goes inside.'),
    P('What goes in the blank?', S('Bring three things ___ a hat, a scarf, and gloves.'), ['a colon', 'a semicolon', 'nothing'], 0, 'A whole sentence, then a list: a colon.'),
    P('Which verb fits?', S('Neither Dov nor the boys ___ late.'), ['were', 'was', 'is'], 0, 'The boys is nearer: <b>were</b>.')
  ],
  check: [
    P(FIT, S('Everyone sang ___ Eli.'), ['except', 'accept', 'exam'], 0, 'All but Eli: <b>except</b>.'),
    P(FIT, S('Did the snow ___ the bus?'), ['affect', 'effect', 'after'], 0, 'To change it, a verb: <b>affect</b>.'),
    P(FIT, S('This coat is warmer ___ that one.'), ['than', 'then', 'thank'], 0, 'Comparing: <b>than</b>.'),
    W('Who is right?', '<b>The storm had a big affect.</b> Is it right?', ['Yehuda', 'Yes. Affect means change.'], ['Avrumi', 'No. A big ___ is a noun: effect.'], 1, 'A thing, the result: <b>The storm had a big effect.</b>', { c: ['Binyamin', 'No. Write effort.'] }),
    B('We will accept the prize.', 'We will take the prize. Build it.', 'To take: <b>accept</b>.', ['except']),
    P(FIT, S('Shovel the snow, and ___ come in.'), ['then', 'than', 'when'], 0, 'Next: <b>then</b>.'),
    P(WRONG, '', ['The noise did not effect him.', 'The noise did not affect him.', 'The noise had no effect.'], 0, 'To change, a verb: <b>affect</b>.'),
    P(MEAN, S('except'), ['but not', 'to take', 'the result'], 0, '<b>except</b>: but not.'),
    B('First we lit candles, then we ate.', 'Tell what came next. Build it.', 'Next: <b>then</b>.', ['than'], { show: S('First we lit candles. Next we ate.') }),
    P(FIT, S('What ___ did the fast have on you?'), ['effect', 'affect', 'event'], 0, 'A thing, the result: <b>effect</b>.'),
    P(WRONG, '', ['Avi is older then Dov.', 'Avi is older than Dov.', 'We ate, then we left.'], 0, 'Comparing: <b>than</b>.'),
    P(FIT, S('Will you ___ my thanks?'), ['accept', 'except', 'expel'], 0, 'To take it: <b>accept</b>.')
  ],
  done: { say: 'I can pick the right word!', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy with glasses marks a printed newsletter page with a red pen while a friend leans over his shoulder',
    made: 'The coat drive notice, fixed', home: 'Write one sentence with than and one with then.' }
});
