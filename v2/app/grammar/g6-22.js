/* v2/app/grammar/g6-22.js: Grammar Level 6, Lesson 22: Adjective or adverb (good, well; bad, badly) (GRAM.L06.22). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Mikeitz: Pharaoh's dreams, the famine; Chanukah). Story: The Winter Newsletter.
   The rules taught, each checked against words that could break it:
   - After an action verb, an adverb tells how (sang well, slept badly, lit it carefully).
   - After a linking verb (is, are, was, be, seems, looks, tastes, smells), an adjective tells about the subject (the latkes are good).
   - Good and bad are adjectives; well and badly tell how.
   - Breakers: well meaning healthy (I am well: two right): never 'is/feels/looks ___' about a person with well offered; feel
     bad / feel badly (books differ): never; smell, taste, look as actions (he smelled the soup carefully): only foods and things
     as their subject; flat adverbs (talk quiet): the choice beside them is plainly wrong; a meaning that rules out the other word
     (slept badly / slept well): each such blank says why (He had bad dreams).
   TWO-RIGHT TEST: every blank checked with each choice; every choice right somewhere (MISTAKES 47); builds checked for other
   orders ('Now the room is quiet.' in alt). Who's right?: Yehuda right in Together, Avrumi in the check.
   Builds on: Level 6, Lesson 21 (adverbs). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var FIXW = 'Fix the word. Build it.', TL = 'Tap the linking verb.', TA = 'Tap the adverb.';
var RIGHT = 'Tap every one that is right.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-22', code: 'GRAM.L06.22', per: 5, shufPicks: true,
  skill: 'I can choose an adjective or an adverb.',
  builds: 'Level 6, Lesson 21: adverbs',
  game: { game: 'switch-yard', skill: 'GRAM.L06.22' },
  alt2: {"The hall is quiet tonight.": ["Tonight the hall is quiet."]},   /* check2-rest-rev1: accepted like its alt "Now the room is quiet." */
  notRight: {"Quietly the boys davened.": "the ask is to fix this sentence as it is written, not to move its words"},   /* CHECK2 2026-12-23: orders tworight.js flags that the ask rules out */
  alt: { 'The hall is quiet tonight.': ['Tonight the hall is quiet.'] },
  photos: [['/pics/lang-mech7-choir-concert.webp', 'A boys\' choir sings at a school Chanukah concert by a lit menorah'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy writes at the newsletter desk']],
  hook: { label: 'Good or well', title: 'Good or <em>well</em>?',
    pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at a school Chanukah concert by a lit menorah',
    pair: [{ text: 'The choir sang <b>good</b>.' }, { text: 'The choir sang <b>well</b>.' }],
    point: 'Sang is an action. How did they sing? <b>well</b>.',
    lines: ['The choir sang good.', 'The choir sang well.'] },
  hookb: P(FIT, '<b>The latkes are ___.</b>', ['good', 'well', 'badly'], 0, 'Are links latkes to a word about them: <b>good</b>.', { pay: 'Good!' }),
  warm: [
    T('Yaakov cried bitterly.', ['bitterly'], TA, '<b>Bitterly</b> tells how he cried.'),
    P(FIT, '<b>Akiva sang ___ than last year.</b>', ['well', 'better', 'best'], 1, 'Well, <b>better</b>, best. Two: better.')
  ],
  teach: [
    { label: 'after an action', title: 'After an <em>action</em>', text: 'Yosef answered Pharaoh well.',
      steps: [['<b>Answered</b> is an action.', [1], 'hA'], ['How did he answer? An adverb: <b>well</b>.', [3], 'hB']],
      end: 'After an action verb, use an adverb: sang well, slept badly.' },
    { label: 'after a linking verb', title: 'After a <em>linking</em> verb', vs: 'The latkes taste well.', text: 'The latkes taste good.',
      steps: [['<b>Taste</b> links the latkes to a word about them.', [1, 2], 'hA'], ['Use an adjective: <b>good</b>.', [3], 'hB']],
      end: 'After is, are, was, seems, looks, tastes or smells, use an adjective: good, bad, quiet.' },
    { label: 'good and well', title: 'Good or <em>well</em>?', vs: 'Akiva sang good.', text: 'Akiva sang well.',
      steps: [['<b>Sang</b> is an action.', [1], 'hA'], ['So: <b>well</b>. Good tells about a noun.', [2], 'hB']],
      end: 'Good and bad are adjectives. Well and badly tell how.' }
  ],
  we: [
    P(FIT, '<b>Akiva lit the menorah ___.</b>', ['carefully', 'careful', 'bad'], 0, 'Lit is an action. How? <b>carefully</b>.', { hint: 'Is lit an action or a linking verb?' }),
    T('The room was quiet.', ['was'], TL, '<b>Was</b> links the room to quiet.', { hint: 'Which word links room to quiet?' }),
    F(RIGHT, ['sang well', 'sang good', 'looks good', 'ran good'], ['sang well', 'looks good'], 'Sang is an action: <b>well</b>. Looks links: <b>good</b>.', { hint: 'Action verb: well. Linking verb: good.' }),
    W('Who is right?', '<b>The soup tastes ___.</b> Which fits?', ['Avrumi', 'Well. It tells how it tastes.'], ['Yehuda', 'Good. Tastes links soup to a word about it.'], 1, 'Tastes links the soup to <b>good</b>.', { c: ['Binyamin', 'Badly. It needs more salt.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: after an action verb', 'Level 2: after a linking verb', 'Level 3: fix the word'],
  L1: [
    P(FIT, '<b>Yosef answered Pharaoh ___.</b>', ['well', 'good', 'bad'], 0, 'Answered is an action: <b>well</b>.'),
    P(FIT, '<b>The brothers were worried. They slept ___.</b>', ['badly', 'bad', 'careful'], 0, 'Slept is an action. Worried: <b>badly</b>.'),
    T('Yosef ruled Egypt wisely.', ['wisely'], TA, '<b>Wisely</b> tells how he ruled.'),
    P(FIT, '<b>The boys sang ___ so the baby could sleep.</b>', ['quietly', 'quiet', 'careful'], 0, 'Sang is an action: <b>quietly</b>.'),
    P(FIT, '<b>Menachem practiced, so he plays ___.</b>', ['well', 'good', 'careful'], 0, 'Plays is an action: <b>well</b>.'),
    F(RIGHT, ['slept badly', 'slept bad', 'ran quickly', 'ran quick'], ['slept badly', 'ran quickly'], 'After an action: <b>badly</b>, <b>quickly</b>.'),
    P(FIT, '<b>Pharaoh had scary dreams. He slept ___.</b>', ['badly', 'bad', 'careful'], 0, 'Slept is an action. Scary dreams: <b>badly</b>.')
  ],
  L2: [
    P(FIT, '<b>The storm was ___.</b>', ['bad', 'badly', 'well'], 0, 'Was links: <b>bad</b>.'),
    P(FIT, '<b>Be ___ with the hot oil.</b>', ['careful', 'carefully', 'well'], 0, 'Be links: <b>careful</b>.'),
    P(FIT, '<b>The room is ___ now.</b>', ['quiet', 'quietly', 'well'], 0, 'Is links: <b>quiet</b>.'),
    T('The sufganiyos were warm.', ['were'], TL, '<b>Were</b> links sufganiyos to warm.'),
    P(FIT, '<b>Pharaoh\'s dream was ___ news.</b>', ['bad', 'badly', 'well'], 0, 'Bad tells about the noun news.'),
    P(FIT, '<b>The sufganiyos smell ___.</b>', ['good', 'well', 'badly'], 0, 'Smell links: <b>good</b>.'),
    P(FIT, '<b>The famine was ___.</b>', ['bad', 'badly', 'well'], 0, 'Was links: <b>bad</b>.')
  ],
  L3: [
    B('Akiva sang well.', FIXW, 'Sang is an action: <b>well</b>.', ['good'], { show: S('Akiva sang good.') }),
    B('The latkes taste good.', FIXW, 'Taste links: <b>good</b>.', ['well'], { show: S('The latkes taste well.') }),
    B('Pharaoh slept badly.', FIXW, 'Slept is an action: <b>badly</b>.', ['bad'], { show: S('Pharaoh slept bad.') }),
    B('Be careful with the oil.', FIXW, 'Be links: <b>careful</b>.', ['carefully'], { show: S('Be carefully with the oil.') }),
    B('The boys davened quietly.', FIXW, 'Davened is an action: <b>quietly</b>.', ['quiet'], { show: S('The boys davened quiet.') }),
    B('Ezra did well on the test.', FIXW, 'Did is an action: <b>well</b>.', ['good'], { show: S('Ezra did good on the test.') })
  ],
  big: { label: 'Fix the Chanukah notes', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at a school Chanukah concert by a lit menorah',
    lines: ['<b>Yisroel\'s Chanukah notes:</b>', 'The choir sang beautiful. The sufganiyos tasted well. Akiva lit the candles careful. The hall was quietly when the rebbe spoke.'],
    steps: [
      B('The choir sang beautifully.', FIXW, 'Sang is an action: <b>beautifully</b>.', ['beautiful'], { from: 'The choir sang beautiful.', to: 'The choir sang beautifully.' }),
      B('The sufganiyos tasted good.', FIXW, 'Tasted links: <b>good</b>.', ['well'], { from: 'The sufganiyos tasted well.', to: 'The sufganiyos tasted good.' }),
      B('Akiva lit the candles carefully.', FIXW, 'Lit is an action: <b>carefully</b>.', ['careful'], { from: 'Akiva lit the candles careful.', to: 'Akiva lit the candles carefully.' }),
      B('The hall was quiet when the rebbe spoke.', FIXW, 'Was links: <b>quiet</b>.', ['quietly'], { from: 'The hall was quietly when the rebbe spoke.', to: 'The hall was quiet when the rebbe spoke.' }),
      P('Which word in the notes tells how?', '', ['carefully', 'quiet', 'good'], 0, '<b>Carefully</b> tells how Akiva lit them.')
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Yosef explained the dream good.</b>',
    opts: ['Explained is an action. Use well.', 'Dream needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'How did he explain it? <b>Yosef explained the dream well.</b>', pay: 'Well!',
    fix: B('Yosef explained the dream well.', 'Fix it. Build it.', 'Explained is an action: <b>well</b>.', ['good']) },
  mixed: [
    P(FIT, '<b>Of all the brothers, Binyamin was the ___.</b>', ['young', 'younger', 'youngest'], 2, 'Of all: <b>youngest</b>.'),
    T('Yosef spoke kindly to his brothers.', ['kindly'], TA, '<b>Kindly</b> tells how he spoke.'),
    F(RIGHT, ['an egg', 'a egg', 'a cow', 'an cow'], ['an egg', 'a cow'], '<b>An</b> egg: a vowel sound. <b>A</b> cow: a consonant sound.'),
    P(FIT, '<b>The menorah looks ___.</b>', ['good', 'well', 'badly'], 0, 'Looks links: <b>good</b>.')
  ],
  check: [
    P(FIT, '<b>Ezra read the pasuk ___.</b>', ['carefully', 'careful', 'bad'], 0, 'Read is an action: <b>carefully</b>.'),
    P(FIT, '<b>The road was ___ after the snow.</b>', ['bad', 'badly', 'well'], 0, 'Was links: <b>bad</b>.'),
    T('The latkes smell good.', ['smell'], TL, '<b>Smell</b> links latkes to good.'),
    B('The boys played well.', FIXW, 'Played is an action: <b>well</b>.', ['good'], { show: S('The boys played good.') }),
    P(FIT, '<b>The baby is asleep. Talk ___.</b>', ['quietly', 'quiet', 'careful'], 0, 'Talk is an action: <b>quietly</b>.'),
    P(FIT, '<b>The sufganiyos look ___.</b>', ['good', 'well', 'badly'], 0, 'Look links: <b>good</b>.'),
    F(RIGHT, ['did well', 'did good', 'is quiet', 'is quietly'], ['did well', 'is quiet'], 'Did is an action: <b>well</b>. Is links: <b>quiet</b>.'),
    W('Who is right?', '<b>Yosef ruled Egypt ___.</b> Which fits?', ['Avrumi', 'Well. Ruled is an action.'], ['Yehuda', 'Good. He was a good ruler.'], 0, 'Ruled is an action: <b>well</b>.', { c: ['Binyamin', 'Careful. He was careful.'] }),
    P(FIT, '<b>Akiva studied, so he did ___ on the test.</b>', ['well', 'good', 'bad'], 0, 'Did is an action: <b>well</b>.'),
    T('Yosef spoke wisely.', ['wisely'], TA, '<b>Wisely</b> tells how he spoke.'),
    P(FIT, '<b>Yosef\'s plan for the famine was ___.</b>', ['good', 'well', 'badly'], 0, 'Was links: <b>good</b>.'),
    B('The hall is quiet tonight.', FIXW, 'Is links: <b>quiet</b>.', ['quietly'], { show: S('The hall is quietly tonight.') })
  ],
  done: { say: 'I can choose an adjective or an adverb!', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at a school Chanukah concert by a lit menorah',
    made: 'Yisroel\'s Chanukah notes, fixed', home: 'Write one sentence with good and one with well.' }
});
