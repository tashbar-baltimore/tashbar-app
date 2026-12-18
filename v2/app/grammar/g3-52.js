/* v2/app/grammar/g3-52.js: Grammar Level 3, Lesson 52: Pronoun agreement (GRAM.L03.38), with the capital I.
   SOURCE: skill and order from her Grade 3 grammar book (lessons 65-66, Pronoun Agreement; Capitalizing I). Our own sentences.
   The rules taught: a pronoun must match its noun. More than one: they, them. One boy or man: he, him. One thing: it.
   The word I is always a capital letter, even in the middle of a sentence.
   A 'he' blank after two boys is pinned with 'both' (He could be one of them).
   Break-tested: group words (the class, the crowd) are said with it and with they, so none is ever a noun here; animals take he or it,
   so no animal is ever the noun (Hop, Pickle, the frog); you is left out (one or more); she is left out (boys-only cast).
   Two-right test: every blank has exactly one noun it can match. A him blank never has a boy who could be him (Dov hugged ___ after
   'Shmuli was sad': him is Shmuli, Dov cannot be him); a they blank follows two people with a plural pin ('hugged ___ both')
   or a sentence where he has no one to stand for ('The boys came. He ran.' is wrong: he stands for no one).
   'Abba and me watched' is never offered (people say it): the decoy is 'us'.
   Who's right?: Avrumi (we), Binyamin (L2), Yehuda (check, the third person).
   Builds on: Level 3, Lesson 51 (pronouns). Engine: gr-unit.js. Story: the gold badge on the bridge (g2-badge). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var MT = 'Which pronoun matches?', FB = 'Fix the bold. Build it.', RT = 'Which one is right?';
var HIT = ['He', 'It', 'They'], OBJ = ['him', 'it', 'them'], BINS = ['he or him', 'it', 'they or them'];
GRU({
  id: 'gr-g3-52', code: 'GRAM.L03.38', game: { game: 'switch-yard', skill: 'GRAM.L03.38' },
  alt: { 'Abba and I watched.': ['I and Abba watched.'] },
  skill: 'I can pick the pronoun that matches its noun.',
  builds: 'Level 3, Lesson 51: pronouns',
  photos: [['/pics/g2-badge-c1p3.webp', 'Shmuli, Dov and Shaul walk over an old stone bridge by a creek'], ['/pics/g2-badge-c2p3b.webp', 'Dov stretches his arm down toward the gold badge on the ledge as Shmuli and Eli watch'], ['/pics/g2-badge-c3p3.webp', 'Shmuli scoops up the gold badge with the net on a stick while the boys and men cheer']],
  hook: { label: 'The gold badge', title: 'He, or <em>it</em>?',
    pic: '/pics/g2-badge-c2p2b.webp', alt: 'Three boys lean over the stone bridge wall and stare down at the gold star badge on a rock ledge above the water',
    pair: [{ text: 'The badge fell. <b>He</b> landed on a rock.' }, { text: 'The badge fell. <b>It</b> landed on a rock.' }], point: 'A pronoun must match its noun. A badge is a thing: it.',
    lines: ['<b>Shmuli\'s badge fell.</b>', '<b>It</b> landed on a rock.', 'Today: the pronoun that matches.'] },
  hookb: P(MT, S('The badge fell. ___ landed on a rock.'), HIT, 1, 'A badge is a thing: <b>It</b> landed on a rock.', { pay: 'It matches!' }),
  warm: [
    P('Which pronoun takes the place of the bold?', S('<b>Rabbi Gold</b> smiled.'), HIT, 0, 'Rabbi Gold is one man: <b>he</b>.'),
    T('Dov saw us. We waved.', ['us', 'We'], 'Tap every pronoun.', 'The pronouns: <b>us</b> and <b>We</b>.')
  ],
  teach: [
    { label: 'one or more', title: 'One, or more than one?', text: 'The boys ran. They raced to the bridge.',
      steps: [['The noun: <b>the boys</b>, more than one.', [0, 1], 'hA'], ['So the pronoun is <b>they</b>.', [4], 'hD']],
      end: 'More than one: they or them.' },
    { label: 'boy or thing', title: 'A boy, or a thing?', text: 'Shmuli has a badge. He holds it up.',
      steps: [['<b>Shmuli</b> is a boy: he.', [0, 5], 'hA'], ['<b>A badge</b> is a thing: it.', [2, 3, 7], 'hB']],
      end: 'One boy or man: he or him. One thing: it.' },
    { label: 'I', title: 'The word I', text: 'Dov and I looked down.',
      steps: [['<b>I</b> stands for me, the one talking.', [2], 'hA'], ['It is a capital, even in the middle.', [2], 'hD']],
      end: 'The word I is always a capital letter.' }
  ],
  we: [
    P(MT, S('Shaul had an idea. ___ drew it.'), HIT, 0, 'Shaul is one boy: <b>He</b> drew it.', { hint: 'Who had the idea?' }),
    W('Which pronoun matches? Who\'s right?', S('Dov and Shaul looked down. ___ both saw the badge.'), ['Avrumi', 'They. Two boys looked down.'], ['Chaim', 'He. Dov saw it first.'], 0, 'Two boys, both: <b>They</b> both saw the badge.', { c: ['Naftali', 'It. The badge is one thing.'], hint: 'Who looked down? One, or more?', pay: 'Avrumi got it!' }),
    T('Shaul made a net. Dov held it.', ['net', 'it'], 'Tap the pronoun and its noun.', '<b>It</b> stands for the <b>net</b>.', { hint: 'What did Dov hold?' }),
    P(RT, '', ['Dov and I ran.', 'Dov and me ran.', 'Dov and i ran.'], 0, 'I is always a capital: <b>Dov and I ran.</b>', { hint: 'Look at the word I.' })
  ],
  levels: ['Level 1: one or more?', 'Level 2: the pronoun that matches', 'Level 3: fix the pronoun'],
  L1: [
    So('Sort by the pronoun that matches.', BINS, [['Shmuli', 0], ['the badge', 1], ['the boys', 2], ['Zeidy', 0], ['the net', 1], ['Abba and Zeidy', 2]], 'Shmuli, Zeidy: <b>he</b>. The badge, the net: <b>it</b>. The boys, Abba and Zeidy: <b>they</b>.'),
    P(MT, S('The rock was wet. ___ was slippery.'), HIT, 1, 'A rock is a thing: <b>It</b> was slippery.'),
    P(MT, S('Rabbi Gold came. ___ looked down.'), HIT, 0, 'Rabbi Gold is one man: <b>He</b> looked down.'),
    T('Abba and Zeidy came. They helped.', ['Abba', 'Zeidy', 'They'], 'Tap the pronoun and its two nouns.', '<b>They</b> stands for <b>Abba</b> and <b>Zeidy</b>.'),
    P(MT, S('The boys ran. ___ were fast.'), HIT, 2, 'The boys are more than one: <b>They</b> were fast.'),
    P(RT, '', ['Can me help?', 'Can i help?', 'Can I help?'], 2, 'I is always a capital: <b>Can I help?</b>')
  ],
  L2: [
    P(MT, S('The badge fell. Dov saw ___ fall.'), OBJ, 1, 'The badge is a thing: Dov saw <b>it</b> fall.'),
    P(MT, S('Dov and Shaul were scared. Abba hugged ___ both.'), OBJ, 2, 'Two boys: Abba hugged <b>them</b> both.'),
    P(MT, S('Shmuli cried. Shaul sat by ___.'), OBJ, 0, 'Shmuli is one boy: Shaul sat by <b>him</b>.'),
    W('Which pronoun matches? Who\'s right?', S('Shaul made a net. Shmuli used ___.'), ['Yehuda', 'Him. Shaul made it.'], ['Binyamin', 'It. A net is a thing.'], 1, 'A net is one thing: Shmuli used <b>it</b>.', { c: ['Dovid', 'Them. He used it two times.'], hint: 'What did Shmuli use?', pay: 'Binyamin got it!' }),
    P(MT, S('Rabbi Gold called the boys. He thanked ___.'), OBJ, 2, 'The boys are more than one: He thanked <b>them</b>.'),
    P(RT, '', ['Abba gave I a hug.', 'Abba gave me a hug.', 'Abba gave i a hug.'], 1, 'After the action: <b>Abba gave me a hug.</b>')
  ],
  L3: [
    B('It is gold.', FB, 'A badge is a thing: <b>It is gold.</b>', ['he'], { show: S('Shmuli has a badge. <b>He</b> is gold.') }),
    B('They ran to the bridge.', FB, 'The boys are more than one: <b>They ran to the bridge.</b>', ['he'], { show: S('The boys came. <b>He</b> ran to the bridge.') }),
    B('Shmuli held it up.', FB, 'The badge is a thing: <b>Shmuli held it up.</b>', ['him'], { show: S('Shmuli got the badge. Shmuli held <b>him</b> up.') }),
    B('Abba and I watched.', 'Fix it. Build it.', 'I is always a capital: <b>Abba and I watched.</b>', ['us'], { show: fixit('Abba and i watched.') }),
    B('They clapped for him.', FB, 'The men are more than one: <b>They clapped for him.</b>', ['he'], { show: S('The men saw Shmuli. <b>He</b> clapped for him.') }),
    B('Dov held it.', FB, 'The string is one thing: <b>Dov held it.</b>', ['them'], { show: S('Shaul tied the string. Dov held <b>them</b>.') })
  ],
  big: { label: 'The bridge note', pic: '/pics/g2-badge-c3p3.webp', alt: 'Shmuli scoops up the gold badge with the net on a stick while the boys and men cheer from the bridge',
    lines: ['<b>Eli wrote a note about the bridge.</b>', 'Four pronouns do not match. Fix them.'],
    steps: [
      T('The boys ran ahead. He waited on the bridge. Shmuli dropped his badge. They landed on a rock. i was sad for him. Shaul made a net. Shmuli got them out.', ['He', 'They', 'i', 'them'], 'Tap the 4 wrong pronouns.', 'Wrong: <b>He</b> (the boys), <b>They</b> (one badge), <b>i</b> (a capital), <b>them</b> (one badge).', { mark: 'fix', pay: 'All four!' }),
      B('They waited on the bridge.', 'Fix it: the boys.', 'More than one: <b>They waited on the bridge.</b>', ['he'], { from: 'He waited on the bridge.', to: 'They waited on the bridge.' }),
      B('It landed on a rock.', 'Fix it: the badge.', 'One thing: <b>It landed on a rock.</b>', ['they'], { from: 'They landed on a rock.', to: 'It landed on a rock.' }),
      B('I was sad for him.', 'Fix it: the word I.', 'I is always a capital: <b>I was sad for him.</b>', ['me'], { from: 'i was sad for him.', to: 'I was sad for him.' }),
      B('Shmuli got it out.', 'Fix it: the badge.', 'One thing: <b>Shmuli got it out.</b>', ['they'], { from: 'Shmuli got them out.', to: 'Shmuli got it out.' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote about the boys. What went wrong?', wrote: 'The boys looked down. <b>He</b> saw the badge.',
    opts: ['The boys are more than one: they.', 'Badge needs a capital.', 'It needs a comma after down.'], right: 0,
    why: 'The boys are more than one: <b>They saw the badge.</b>', pay: 'They!',
    fix: B('They saw the badge.', 'Fix it. Build it.', 'More than one: <b>They saw the badge.</b>', ['he'], { show: fixit('The boys looked down. He saw the badge.') }) },
  mixed: [
    P('Which is the plural of man?', '', ['manes', 'mans', 'men'], 2, 'Man changes: <b>men</b>.'),
    P('Where does the comma go?', 'Baltimore Maryland', ['Baltimore, Maryland', ',Baltimore Maryland', 'Baltimore Maryland,'], 0, 'Between the city and the state: <b>Baltimore, Maryland</b>.'),
    P('Which pronoun takes the place of the bold?', S('<b>Abba and Zeidy</b> smiled.'), HIT, 2, 'Two men: <b>they</b>.'),
    P(MT, S('The net was wet. ___ dripped.'), HIT, 1, 'A net is a thing: <b>It</b> dripped.')
  ],
  check: [
    So('Sort by the pronoun that matches.', BINS, [['Eli', 0], ['the rock', 1], ['the men', 2], ['Abba', 0], ['the stick', 1], ['Shmuli and Eli', 2]], 'Eli, Abba: <b>he</b>. The rock, the stick: <b>it</b>. The men, Shmuli and Eli: <b>they</b>.'),
    P(MT, S('The water was cold. ___ ran fast.'), HIT, 1, 'Water is a thing: <b>It</b> ran fast.'),
    W('Which pronoun matches? Who\'s right?', S('Abba and Zeidy came. ___ both cheered.'), ['Naftali', 'He. Abba cheered first.'], ['Avi', 'It. The crowd is one.'], 2, 'Two men, both: <b>They</b> both cheered.', { c: ['Yehuda', 'They. Two men came.'] }),
    B('It fell.', FB, 'The badge is one thing: <b>It fell.</b>', ['they'], { show: S('The badge slipped. <b>They</b> fell.') }),
    P(RT, '', ['Eli and me sang.', 'Eli and I sang.', 'Eli and i sang.'], 1, 'I is always a capital: <b>Eli and I sang.</b>'),
    P(MT, S('Shmuli was sad. Dov hugged ___.'), OBJ, 0, 'Shmuli is one boy: Dov hugged <b>him</b>.'),
    T('Abba made tea. Eli drank it.', ['tea', 'it'], 'Tap the pronoun and its noun.', '<b>It</b> stands for the <b>tea</b>.'),
    B('They found a frog.', FB, 'The boys are more than one: <b>They found a frog.</b>', ['he'], { show: S('The boys looked. <b>He</b> found a frog.') }),
    P(MT, S('The string broke. Dov fixed ___.'), OBJ, 1, 'The string is a thing: Dov fixed <b>it</b>.'),
    P(MT, S('The men waited. Rabbi Gold thanked ___.'), OBJ, 2, 'The men are more than one: Rabbi Gold thanked <b>them</b>.'),
    P(RT, '', ['Can I go?', 'Can i go?', 'Can me go?'], 0, 'I is always a capital: <b>Can I go?</b>'),
    P(MT, S('Zeidy came late. ___ had a cane.'), HIT, 0, 'Zeidy is one man: <b>He</b> had a cane.')
  ],
  done: { say: 'I can match a pronoun to its noun!', pic: '/pics/g2-badge-c3p4.webp', alt: 'Shmuli holds up his gold star badge as the boys laugh at a little frog sitting on Dov\'s head',
    made: 'The bridge note', home: 'Tell about two friends. Use they for both of them.' }
});
