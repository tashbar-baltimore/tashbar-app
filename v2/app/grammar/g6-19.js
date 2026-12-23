/* v2/app/grammar/g6-19.js: Grammar Level 6, Lesson 19: Adjectives and articles; proper adjectives (GRAM.L06.19). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (writing back to Zeidy and Bubby).
   The rules taught, each checked against words that could break it:
   - An adjective tells about a noun: what kind, which one, how many.
   - Articles: a, an, the. A before a consonant sound, an before a vowel sound: the sound, not the letter (an hour, an honest
     answer, a uniform, a useful gift, a one-day trip).
   - A proper adjective comes from a proper noun and gets a capital (Israel, Israeli).
   - Breakers: 'the' fits almost any blank (two right): never a choice next to a and an; a/an asked only by find or build;
     historic (a or an, books differ): never; tap kinds never ask 'every adjective' (a and the are adjectives too): they ask
     'the word that tells what kind / how many'; an inverted build (An hour we waited) is in alt.
   TWO-RIGHT TEST: every blank checked with each choice; every choice right somewhere (MISTAKES 47); every build checked for
   another order (MISTAKES 96). Who's right?: Yehuda right in Together, Avrumi in the check.
   Builds on: Level 6, Lesson 18 (interrogative and demonstrative pronouns). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var TELL = 'What does the bold word tell?';
var FIXA = 'Fix the article. Build it.', FIXC = 'Fix the capital. Build it.';
var KIND = 'Tap the word that tells what kind.', MANY = 'Tap the word that tells how many.';
var RIGHT = 'Tap every one that is right.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-19', code: 'GRAM.L06.19', per: 5, shufPicks: true,
  skill: 'I can use adjectives, articles and proper adjectives.',
  builds: 'Level 6, Lesson 18: interrogative and demonstrative pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L06.19' },
  alt: { 'We waited an hour.': ['An hour we waited.'], 'I ate one in an hour!': ['In an hour I ate one!'] },
  photos: [['/pics/lang-mech-writing-back.webp', 'A boy with a fountain pen thinks about his letter'], ['/pics/lang-mech-bubby-letter.webp', 'A boy smiles as he opens a letter at the kitchen table']],
  hook: { label: 'A or an', title: 'A or <em>an</em>?',
    pic: '/pics/lang-mech-bubby-letter.webp', alt: 'A boy smiles as he opens a letter at the kitchen table',
    pair: [{ text: 'We waited <b>a</b> hour.' }, { text: 'We waited <b>an</b> hour.' }],
    point: 'Hour starts with a vowel sound, ow. So: <b>an</b> hour.',
    lines: ['We waited a hour.', 'We waited an hour.'] },
  hookb: P(TELL, S('Zeidy sent a <b>warm</b> letter.'), ['what kind', 'how many', 'which one'], 0, '<b>Warm</b> tells what kind of letter.', { pay: 'What kind!' }),
  warm: [
    T('Who wrote this letter?', ['Who'], 'Tap the interrogative pronoun.', '<b>Who</b> asks for the doer.'),
    T('Those are from Bubby.', ['Those'], 'Tap the demonstrative pronoun.', '<b>Those</b> points at more than one, far.')
  ],
  teach: [
    { label: 'adjectives', title: 'What <em>kind</em>?', text: 'Zeidy sent three warm letters.',
      steps: [['<b>Warm</b> tells what kind of letters.', [3, 4], 'hA'], ['<b>Three</b> tells how many.', [2], 'hB']],
      end: 'An adjective tells about a noun: what kind, which one, how many.' },
    { label: 'a or an', title: 'Listen to the <em>sound</em>', vs: 'We waited a hour.', text: 'We waited an hour.',
      steps: [['<b>Hour</b> starts with a vowel sound: ow.', [3], 'hA'], ['So: <b>an</b> hour.', [2, 3], 'hB'], ['But <b>uniform</b> starts with a you sound. So: <b>a</b> uniform.', []]],
      end: 'A, an and the are articles. A before a consonant sound, an before a vowel sound: a uniform, an hour.' },
    { label: 'proper adjectives', title: 'A <em>capital</em> adjective', vs: 'We ate israeli dates.', text: 'We ate Israeli dates.',
      steps: [['<b>Israeli</b> comes from Israel.', [2], 'hA'], ['So it needs a capital letter.', [2], 'hB']],
      end: 'A proper adjective comes from a proper noun: Israel, Israeli.' }
  ],
  we: [
    P(TELL, S('Akiva read the <b>last</b> page.'), ['which one', 'what kind', 'how many'], 0, '<b>Last</b> tells which page.', { hint: 'Which page? The last one.' }),
    F(RIGHT, ['an hour', 'a hour', 'a uniform', 'an uniform'], ['an hour', 'a uniform'], 'Listen: <b>an</b> ow-er, <b>a</b> you-niform.', { hint: 'Say each one. Listen to the first sound.' }),
    T('Zeidy has a Canadian coin.', ['Canadian'], 'Tap the proper adjective.', '<b>Canadian</b> comes from Canada. It has a capital.', { hint: 'Which word comes from the name of a place?' }),
    W('Who is right?', '<b>Bubby sent ___ umbrella.</b> Which fits?', ['Avrumi', 'A. Umbrella is one thing.'], ['Yehuda', 'An. Umbrella starts with a vowel sound.'], 1, 'Umbrella starts with a vowel sound: <b>an</b> umbrella.', { c: ['Binyamin', 'A. A goes before every noun.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: what kind, which one, how many', 'Level 2: a, an, the and capitals', 'Level 3: fix it'],
  L1: [
    P(TELL, S('We ate <b>five</b> rugelach.'), ['how many', 'what kind', 'which one'], 0, '<b>Five</b> tells how many.'),
    P(TELL, S('Zeidy wrote with a <b>blue</b> pen.'), ['what kind', 'which one', 'how many'], 0, '<b>Blue</b> tells what kind of pen.'),
    T('Akiva drank hot cocoa.', ['hot'], KIND, '<b>Hot</b> tells what kind of cocoa.'),
    P(TELL, S('Bubby called on the <b>first</b> night.'), ['which one', 'how many', 'what kind'], 0, '<b>First</b> tells which night.'),
    T('Two letters came today.', ['Two'], MANY, '<b>Two</b> tells how many letters.'),
    P(TELL, S('Akiva wore his <b>wool</b> scarf.'), ['what kind', 'how many', 'which one'], 0, '<b>Wool</b> tells what kind of scarf.'),
    F('Tap every adjective that tells what kind.', ['sweet', 'ran', 'soft', 'table'], ['sweet', 'soft'], '<b>Sweet</b> and <b>soft</b> tell what kind. Ran is a verb; table is a noun.')
  ],
  L2: [
    F(RIGHT, ['an egg', 'a egg', 'a cup', 'an cup'], ['an egg', 'a cup'], '<b>An</b> egg: a vowel sound. <b>A</b> cup: a consonant sound.'),
    F(RIGHT, ['a one-day trip', 'an one-day trip', 'an honest boy', 'a honest boy'], ['a one-day trip', 'an honest boy'], 'One starts with a w sound: <b>a</b>. Honest starts with an o sound: <b>an</b>.'),
    F('Which ones need a capital? Tap every proper adjective.', ['israeli', 'warm', 'canadian', 'tall'], ['israeli', 'canadian'], '<b>Israeli</b> and <b>Canadian</b> come from names of places, so they get capitals.'),
    P(TELL, S('Akiva read the <b>next</b> letter.'), ['which one', 'what kind', 'how many'], 0, '<b>Next</b> tells which letter.'),
    T('Akiva sent an Israeli stamp.', ['Israeli'], 'Tap the proper adjective.', '<b>Israeli</b> comes from Israel.'),
    F('Tap every article.', ['a', 'warm', 'soft', 'the'], ['a', 'the'], '<b>A</b> and <b>the</b> are articles. Warm and soft tell what kind.'),
    F(RIGHT, ['a useful gift', 'an useful gift', 'an old coat', 'a old coat'], ['a useful gift', 'an old coat'], 'Useful starts with a you sound: <b>a</b>. Old starts with a vowel sound: <b>an</b>.')
  ],
  L3: [
    B('We waited an hour.', FIXA, 'Hour starts with a vowel sound: <b>an</b>.', ['a'], { show: S('We waited a hour.') }),
    B('Akiva has a uniform.', FIXA, 'Uniform starts with a you sound: <b>a</b>.', ['an'], { show: S('Akiva has an uniform.') }),
    B('We ate Israeli dates.', FIXC, 'Israeli comes from Israel: a capital.', ['israeli'], { show: S('We ate israeli dates.') }),
    B('Bubby sent an orange scarf.', FIXA, 'Orange starts with a vowel sound: <b>an</b>.', ['a'], { show: S('Bubby sent a orange scarf.') }),
    B('Zeidy read an American paper.', FIXA, 'American starts with a vowel sound: <b>an</b>.', ['a'], { show: S('Zeidy read a American paper.') }),
    B('He has a Canadian coin.', FIXC, 'Canadian comes from Canada: a capital.', ['canadian'], { show: S('He has a canadian coin.') })
  ],
  big: { label: 'Fix the letter to Zeidy', pic: '/pics/lang-mech-writing-back.webp', alt: 'A boy with a fountain pen thinks about his letter',
    lines: ['<b>Akiva\'s letter to Zeidy:</b>', 'Thank you for the israeli dates. I ate one in a hour! Rabbi Gold gave me an useful book. I wore my new canadian hat.'],
    steps: [
      B('Thank you for the Israeli dates.', FIXC, 'Israeli comes from Israel: a capital.', ['israeli'], { from: 'Thank you for the israeli dates.', to: 'Thank you for the Israeli dates.' }),
      B('I ate one in an hour!', FIXA, 'Hour starts with a vowel sound: <b>an</b>.', ['a'], { from: 'I ate one in a hour!', to: 'I ate one in an hour!' }),
      B('Rabbi Gold gave me a useful book.', FIXA, 'Useful starts with a you sound: <b>a</b>.', ['an'], { from: 'Rabbi Gold gave me an useful book.', to: 'Rabbi Gold gave me a useful book.' }),
      B('I wore my new Canadian hat.', FIXC, 'Canadian comes from Canada: a capital.', ['canadian'], { from: 'I wore my new canadian hat.', to: 'I wore my new Canadian hat.' }),
      P('Which word in the letter tells what kind?', '', ['useful', 'Thank', 'one'], 0, '<b>Useful</b> tells what kind of book.')
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Bubby sent a apple pie.</b>',
    opts: ['Apple starts with a vowel sound. Use an.', 'Pie needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Apple starts with a vowel sound: <b>Bubby sent an apple pie.</b>', pay: 'An!',
    fix: B('Bubby sent an apple pie.', 'Fix it. Build it.', 'Apple starts with a vowel sound: <b>an</b>.', ['a']) },
  mixed: [
    T('Who sent the dates?', ['Who'], 'Tap the interrogative pronoun.', '<b>Who</b> asks for the doer.'),
    T('Ezra himself mailed the letter.', ['himself'], 'Tap the intensive pronoun.', 'Take it out: Ezra mailed the letter. Still works.'),
    P(TELL, S('Bubby baked <b>six</b> pies.'), ['how many', 'what kind', 'which one'], 0, '<b>Six</b> tells how many pies.'),
    F(RIGHT, ['an inch', 'a inch', 'a box', 'an box'], ['an inch', 'a box'], '<b>An</b> inch: a vowel sound. <b>A</b> box: a consonant sound.')
  ],
  check: [
    P(TELL, S('Akiva wrote a <b>long</b> letter.'), ['what kind', 'how many', 'which one'], 0, '<b>Long</b> tells what kind of letter.'),
    F(RIGHT, ['an idea', 'a idea', 'a used book', 'an used book'], ['an idea', 'a used book'], 'Idea starts with a vowel sound: <b>an</b>. Used starts with a you sound: <b>a</b>.'),
    T('Zeidy sent four stamps.', ['four'], MANY, '<b>Four</b> tells how many stamps.'),
    B('Akiva ate an egg.', FIXA, 'Egg starts with a vowel sound: <b>an</b>.', ['a'], { show: S('Akiva ate a egg.') }),
    P(TELL, S('Read the <b>second</b> page.'), ['which one', 'what kind', 'how many'], 0, '<b>Second</b> tells which page.'),
    F('Which ones need a capital? Tap every proper adjective.', ['jewish', 'small', 'mexican', 'cold'], ['jewish', 'mexican'], '<b>Jewish</b> and <b>Mexican</b> come from names, so they get capitals.'),
    B('We bought Swiss cheese.', FIXC, 'Swiss comes from Switzerland: a capital.', ['swiss'], { show: S('We bought swiss cheese.') }),
    W('Who is right?', '<b>Zeidy gave me ___ honest answer.</b> Which fits?', ['Avrumi', 'An. Honest starts with an o sound.'], ['Yehuda', 'A. Honest starts with h.'], 0, 'The h is quiet: <b>an</b> honest answer.', { c: ['Binyamin', 'A. H is not a vowel.'] }),
    T('The red sled is mine.', ['red'], KIND, '<b>Red</b> tells what kind of sled.'),
    P(TELL, S('<b>Many</b> boys wrote back.'), ['how many', 'which one', 'what kind'], 0, '<b>Many</b> tells how many boys.'),
    B('Bubby sent a useful gift.', FIXA, 'Useful starts with a you sound: <b>a</b>.', ['an'], { show: S('Bubby sent an useful gift.') }),
    F('Tap every article.', ['the', 'cold', 'an', 'box'], ['the', 'an'], 'The articles are <b>a, an, the</b>.')
  ],
  done: { say: 'I can use adjectives, articles and proper adjectives!', pic: '/pics/lang-mech-writing-back.webp', alt: 'A boy with a fountain pen thinks about his letter',
    made: 'Akiva\'s letter to Zeidy, fixed', home: 'Write three adjectives about your winter coat.' }
});
