/* v2/app/grammar/g3-34.js: Grammar Level 3, Lesson 34: Past-tense verbs (GRAM.L03.26).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 40-41). Our own sentences.
   The rules taught (one point a screen): (1) a past-tense verb tells what already happened; most add -ed (looked); (2) a verb that ends
   in e adds only -d (smiled); (3) a short word with one short vowel and one last consonant doubles it, then -ed (drop, dropped);
   (4) a consonant before y: change y to i, then -ed (cry, cried).
   Break-tested: irregular pasts (went, saw, bit, ran: Lesson 49) are never asked and never a choice; a vowel before y (played, stayed)
   just adds -ed: left out, so rule 4 says "a consonant before y"; x and w never double (fixed, snowed): left out; long words (visited,
   opened) never double: left out; two last consonants (hunt, jump) or two vowels (look, need) just add -ed and are used as plain -ed words.
   Two-right test: every pick gives three spellings of ONE verb's past, two misspelled (never a real word like hoped beside hopped:
   MISTAKES 69); the time cue is "yesterday" and no present, is + -ing or will form is ever a choice; sort cards are plain verbs, each with
   one rule (bins named by the change); builds' decoys are a misspelled past of the same verb.
   Builds on: Level 3, Lesson 32 (present-tense verbs). Engine: gr-unit.js. Story: The Loose Tooth (g1-tooth pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var SP = 'Which past verb is spelled right?', TP = 'Tap the 2 verbs that tell the past.', BU = 'Build it. It already happened.';
var BIN1 = ['Just add -ed', 'Add only -d', 'Double it, add -ed'], BIN2 = ['Just add -ed', 'Double it, add -ed', 'Change y to i, add -ed'];
GRU({
  id: 'gr-g3-34', shufPicks: true, code: 'GRAM.L03.26', game: { game: 'switch-yard', skill: 'GRAM.L03.26' },
  alt: {},
  skill: 'I can spell past-tense verbs.',
  builds: 'Level 3, Lesson 32: present-tense verbs',
  photos: [['/pics/g1-tooth-p1.webp', 'Shmuli wiggles a loose front tooth with his finger while Eli watches'], ['/pics/g1-tooth-p5.webp', 'Shmuli crawls under the table, Abba lifts the tablecloth and Eli peers into a cup, all searching'], ['/pics/g1-tooth-p7.webp', 'Eli holds up the bitten toast and points at a tiny tooth stuck in the jam']],
  hook: { label: 'The loose tooth', title: 'It already happened.',
    pic: '/pics/g1-tooth-cover.webp', alt: 'Shmuli grins at the table, showing a gap in his front teeth and holding a bitten slice of toast with jam, while Eli looks amazed',
    pair: [{ text: 'Today the tooth <b>drops</b>.' }, { text: 'Yesterday the tooth <b>dropped</b>.' }], point: 'It already happened, so the verb ends in -ed. Drop got two p\'s.',
    lines: ['<b>Yesterday the tooth dropped.</b>', 'Why two p\'s?', 'Today: spell verbs that tell the past.'] },
  hookb: P(SP, sh('Yesterday the tooth ___ out.'), ['droped', 'dropped', 'dropd'], 1, 'Drop has a short o and one p: double it. <b>dropped</b>.', { pay: 'Dropped!' }),
  warm: [
    P('Which word fits? (every day)', sh('Shmuli ___ his tooth.'), ['wiggles', 'wiggle', 'wiggling'], 0, 'One boy: <b>Shmuli wiggles</b>.'),
    P('Which word fits? (every day)', sh('The boys ___ toast.'), ['eats', 'eat', 'eating'], 1, 'More than one: <b>The boys eat</b>.')
  ],
  teach: [
    { label: 'add -ed', title: 'The past? Add <em>-ed</em>.', vs: 'Now Eli looks.', text: 'Yesterday Eli looked.',
      steps: [['It already happened.', [0], 'hA'], ['Look, then -ed: looked.', [2], 'hB']],
      end: 'A past-tense verb tells what already happened. Most verbs add -ed.' },
    { label: 'ends in e', title: 'Ends in e? Add only <em>-d</em>.', vs: 'smile', text: 'Shmuli smiled.',
      steps: [['Smile ends in e.', [1], 'hA'], ['So add only -d: smiled.', [1], 'hB']],
      end: 'If the verb ends in e, add only -d.' },
    { label: 'double it', title: 'One short vowel, one last letter? <em>Double it</em>.', vs: 'drop', text: 'The tooth dropped.',
      steps: [['Drop: a short o, then one p.', [2], 'hA'], ['Double the p, then -ed: dropped.', [2], 'hB']],
      end: 'A short word with one short vowel and one last consonant: double it, then add -ed. Not x: fixed.' },
    { label: 'y to i', title: 'Consonant and y? <em>y to i</em>.', vs: 'carry', text: 'Abba carried the plates.',
      steps: [['Carry ends in r and y.', [1], 'hA'], ['Change y to i, then -ed: carried.', [1], 'hB']],
      end: 'A consonant before y: change y to i, then add -ed.' }
  ],
  we: [
    P(SP, sh('Yesterday Shmuli ___ his tooth.'), ['wiggleed', 'wiggld', 'wiggled'], 2, 'Wiggle ends in e: add only -d. <b>wiggled</b>.', { hint: 'Does wiggle end in e?' }),
    W('How do you spell it? Who\'s right?', sh('Yesterday Eli ___ the tooth. (spot)'), ['Dovid', 'Spotted. Short o, one t: double it.'], ['Naftali', 'Spoted. Just add -ed.'], 0, 'Spot has a short o and one t: <b>spotted</b>.', { c: ['Chaim', 'Spotd. Add only -d.'], hint: 'Short vowel and one last letter?', pay: 'Dovid is right!' }),
    So('How does it change?', BIN1, [['look', 0], ['smile', 1], ['hop', 2], ['bake', 1], ['jump', 0], ['clap', 2]], 'Just -ed: looked, jumped. Only -d: smiled, baked. Double it: hopped, clapped.', { hint: 'Ends in e? Short vowel and one last letter?' }),
    T('Shmuli wiggled his tooth. Now it hurts. Eli watched.', ['wiggled', 'watched'], TP, '<b>Wiggled</b> and <b>watched</b> already happened. Hurts is now.', { hint: 'Which ones already happened?' })
  ],
  levels: ['Level 1: -ed or -d', 'Level 2: double it, or y to i', 'Level 3: build and fix'],
  L1: [
    P(SP, sh('Yesterday Eli ___ at the tooth.'), ['looked', 'lookd', 'lookked'], 0, 'Look: just add -ed. <b>looked</b>.'),
    P(SP, sh('Yesterday Abba ___ bread.'), ['bakeed', 'baked', 'bakked'], 1, 'Bake ends in e: add only -d. <b>baked</b>.'),
    T('Shmuli smiled. Now he eats. Eli laughed.', ['smiled', 'laughed'], TP, '<b>Smiled</b> and <b>laughed</b> already happened.'),
    P(SP, sh('Yesterday Hop ___ by the bread box.'), ['wayted', 'waitted', 'waited'], 2, 'Wait has two vowels, a and i: just add -ed. <b>waited</b>.'),
    P(SP, sh('Yesterday Shmuli ___ his eyes.'), ['closeed', 'closed', 'closd'], 1, 'Close ends in e: add only -d. <b>closed</b>.'),
    P(SP, sh('Yesterday the boys ___ for the tooth.'), ['hunted', 'huntted', 'huntd'], 0, 'Hunt ends in two consonants: just add -ed. <b>hunted</b>.')
  ],
  L2: [
    P(SP, sh('Yesterday the boys ___ their hands.'), ['claped', 'clapped', 'clapd'], 1, 'Clap: short a, one p. Double it: <b>clapped</b>.'),
    So('How does it change?', BIN2, [['cry', 2], ['stop', 1], ['want', 0], ['try', 2], ['hug', 1], ['need', 0]], 'Just -ed: wanted, needed. Double it: stopped, hugged. y to i: cried, tried.'),
    W('How do you spell it? Who\'s right?', sh('Yesterday Shmuli ___ to find it. (try)'), ['Avi', 'Tryed. Just add -ed.'], ['Chaim', 'Tried. r before y: change y to i.'], 1, 'A consonant before y: <b>tried</b>.', { c: ['Naftali', 'Tryd. Add only -d.'] }),
    P(SP, sh('Yesterday Eli ___ Shmuli.'), ['huged', 'hugd', 'hugged'], 2, 'Hug: short u, one g. Double it: <b>hugged</b>.'),
    P(SP, sh('Yesterday the baby ___ at night.'), ['cried', 'cryed', 'cryd'], 0, 'r before y: change y to i. <b>cried</b>.'),
    P(SP, sh('Yesterday the clock ___.'), ['stoped', 'stopped', 'stopd'], 1, 'Stop: short o, one p. Double it: <b>stopped</b>.')
  ],
  L3: [
    B('The tooth dropped.', BU, 'Short o, one p: <b>dropped</b>.', ['droped'], { show: sh('The tooth ___. (drop)') }),
    P('Fix it. Which one is right?', fixit('Abba carryed the plates.'), ['Abba carried the plates.', 'Abba carryd the plates.', 'Abba carreid the plates.'], 0, 'r before y: <b>carried</b>.'),
    B('Shmuli smiled in the mirror.', BU, 'Smile ends in e: <b>smiled</b>.', ['smileed'], { show: sh('Shmuli ___ in the mirror. (smile)') }),
    P('Fix it. Which one is right?', fixit('Eli spoted the tooth.'), ['Eli spotd the tooth.', 'Eli spotted the tooth.', 'Eli spotied the tooth.'], 1, 'Short o, one t: <b>spotted</b>.'),
    B('Abba hugged the baby.', BU, 'Short u, one g: <b>hugged</b>.', ['huged'], { show: sh('Abba ___ the baby. (hug)') }),
    P('Fix it. Which one is right?', fixit('Hop hopd under the chair.'), ['Hop hopped under the chair.', 'Hop hoppid under the chair.', 'Hop hopid under the chair.'], 0, 'Short o, one p: <b>hopped</b>.')
  ],
  big: { label: 'Fix Shmuli\'s tooth story', pic: '/pics/g1-tooth-p8.webp', alt: 'Shmuli grins with a gap in his front teeth and holds up the tiny tooth while Eli and Abba laugh',
    lines: ['<b>Shmuli wrote what happened yesterday.</b>', 'Some verbs are spelled wrong. Fix them.'],
    steps: [
      T('The tooth droped. Abba carryed the plates. Eli looked. Eli spoted it.', ['droped', 'carryed', 'spoted'], 'Tap the 3 verbs spelled wrong.', '<b>dropped, carried, spotted</b>. Looked is right.', { pay: 'All three!' }),
      B('The tooth dropped on the plate.', 'Fix the verb. Drop has a short o.', 'Short o, one p: <b>dropped</b>.', ['droped'], { from: 'The tooth droped on the plate.', to: 'The tooth dropped on the plate.' }),
      B('Abba carried the plates.', 'Fix the verb. Carry has r before y.', 'r before y: <b>carried</b>.', ['carryed'], { from: 'Abba carryed the plates.', to: 'Abba carried the plates.' }),
      B('Eli spotted it in the jam.', 'Fix the verb. Spot has a short o.', 'Short o, one t: <b>spotted</b>.', ['spoted'], { from: 'Eli spoted it in the jam.', to: 'Eli spotted it in the jam.' }),
      B('Shmuli smiled in the mirror.', 'Fix the verb. Smile ends in e.', 'Smile ends in e: <b>smiled</b>.', ['smileed'], { from: 'Shmuli smileed in the mirror.', to: 'Shmuli smiled in the mirror.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote this line. What went wrong?', wrote: 'Hop <b>hoped</b> onto the table.',
    opts: ['Hop has a short o: double the p.', 'It needs only -d: hopd.', 'Table needs a capital.'], right: 0,
    why: 'Hop has a short o and one p: <b>hopped</b>. Hoped is from hope, a wish.', pay: 'Right!',
    fix: B('Hop hopped onto the table.', 'Fix it. Double the p.', 'Short o, one p: <b>hopped</b>.', ['hoped'], { show: fixit('Hop hoped onto the table.') }) },
  mixed: [
    P('Which verb matches? (every day)', sh('Shmuli and Eli ___ toast.'), ['eats', 'eat', 'eating'], 1, 'Two boys joined with and: <b>eat</b>.'),
    P('Which word fits? (every day)', sh('Abba ___ the cup.'), ['washs', 'washes', 'washing'], 1, 'Wash ends in sh: <b>washes</b>.'),
    P('Which one is written right?', '', ['Eli asked, “Where is it?”', 'Eli asked “Where is it?”', 'Eli asked, “where is it?”'], 0, 'A comma, a capital, the ? inside: <b>Eli asked, “Where is it?”</b>'),
    P('Which word is the action verb?', sh('The toast was warm. Shmuli bit it.'), ['was', 'warm', 'bit'], 2, '<b>Bit</b> tells what Shmuli did. Was is not an action.')
  ],
  check: [
    P(SP, sh('Yesterday Shmuli ___ his tooth.'), ['pulled', 'pullled', 'pulld'], 0, 'Pull ends in two l\'s: just add -ed. <b>pulled</b>.'),
    P(SP, sh('Yesterday Eli ___ the jam.'), ['tasteed', 'tasted', 'tastted'], 1, 'Taste ends in e: add only -d. <b>tasted</b>.'),
    P(SP, sh('Yesterday the boys ___ their hands.'), ['clapd', 'claped', 'clapped'], 2, 'Short a, one p: <b>clapped</b>.'),
    So('How does it change?', BIN2, [['cry', 2], ['grab', 1], ['help', 0]], 'y to i: cried. Double it: grabbed. Just -ed: helped.'),
    W('How do you spell it? Who\'s right?', sh('Yesterday Abba ___ a cup. (carry)'), ['Naftali', 'Carryed. Just add -ed.'], ['Dovid', 'Carryd. Add only -d.'], 2, 'r before y: change y to i. <b>carried</b>.', { c: ['Avi', 'Carried. r before y: y to i.'] }),
    T('Abba waved. Now Shmuli grins. Eli jumped.', ['waved', 'jumped'], TP, '<b>Waved</b> and <b>jumped</b> already happened.'),
    P(SP, sh('Yesterday the boys ___ a trip.'), ['plannd', 'planned', 'pland'], 1, 'Plan: short a, one n. Double it: <b>planned</b>.'),
    B('Eli grabbed the toast.', BU, 'Short a, one b: <b>grabbed</b>.', ['grabed'], { show: sh('Eli ___ the toast. (grab)') }),
    P(SP, sh('Yesterday Hop ___ to hide.'), ['tryed', 'tried', 'tryd'], 1, 'r before y: <b>tried</b>.'),
    P('Fix it. Which one is right?', fixit('Shmuli smileed.'), ['Shmuli smiled.', 'Shmuli smilled.', 'Shmuli smild.'], 0, 'Smile ends in e: <b>smiled</b>.'),
    P(SP, sh('Yesterday the boys ___ for Hop.'), ['looked', 'lookked', 'lookd'], 0, 'Look: just add -ed. <b>looked</b>.'),
    P(SP, sh('Yesterday Eli ___ Abba.'), ['huged', 'hugged', 'hugd'], 1, 'Short u, one g: <b>hugged</b>.')
  ],
  done: { say: 'I can spell past-tense verbs!', pic: '/pics/g1-tooth-p8.webp', alt: 'Shmuli grins with a gap in his front teeth and holds up the tiny tooth while Eli and Abba laugh',
    made: 'Shmuli\'s tooth story', home: 'Tell your family three things you did yesterday.' }
});
