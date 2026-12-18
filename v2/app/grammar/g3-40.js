/* v2/app/grammar/g3-40.js: Grammar Level 3, Lesson 40: Linking verbs (GRAM.L03.30).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 47). Our own sentences.
   The rules taught (one point a screen): (1) a linking verb does not show an action; it links the doer to a word that tells about
   him (Robo-Hop is shiny.); (2) now: am with I, is with one, are with more than one; (3) before: was with one (and I), were with
   more than one.
   Break-tested: only is, am, are, was, were (seem, feel, look, become link or act, so they are never in an item); never an -ing word
   after is or was (there the verb only helps); no where-phrases after the verb (is in the basket); you is never a doer here; a time
   word (now, yesterday) or a past verb in the line always decides the time, so is and was are never both right.
   Two-right test: each pick has one right word; every tap target is in its line once.
   Who's right?: Eli (we), Chaim (L2), Shmuli (check).
   Builds on: Lesson 37 (verbs that match the doer). Engine: gr-unit.js. Story: Robot Rabbit (g2-robot pages). Seat 3L2. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var FIT = 'Which linking verb fits?', TL = 'Tap the linking verb.', ONE = 'Which one is written right?';
var BINS = ['Action verb', 'Linking verb'];
GRU({
  id: 'gr-g3-40', shufPicks: true, code: 'GRAM.L03.30', game: { game: 'fix', skill: 'GRAM.L03.30' },
  alt: {},
  skill: 'I can use is, am, are, was and were.',
  builds: 'Lesson 37: verbs that match the doer',
  photos: [['/pics/g2-robot-c2p2.webp', 'The boys build Robo-Hop: a tin-can body, paper-cup ears with one brown, a pink nose, while Hop watches'], ['/pics/g2-robot-c3p1.webp', 'In class Shmuli proudly holds up the basket with Robo-Hop while Dov and the boys watch and Rabbi Gold looks on'], ['/pics/g2-robot-c3p4.webp', 'The boys clap, Rabbi Gold smiles and holds Hop, and Shmuli hugs Robo-Hop']],
  hook: { label: 'Robot Rabbit', title: 'Verbs that <em>link</em>.',
    pic: '/pics/g2-robot-cover.webp', alt: 'In a bright classroom Shmuli holds a basket with a homemade tin-can robot rabbit and Hop peeking out beside it, while Dov and classmates grin',
    pair: [{ text: 'Robo-Hop jumps.' }, { text: 'Robo-Hop <b>is</b> shiny.' }], point: 'Jumps is an action. Is links Robo-Hop to shiny.',
    lines: ['<b>Shmuli and Dov built a robot bunny!</b>', 'What is it like?', 'Today: is, am, are, was, were.'] },
  hookb: P(FIT, S('<b>Robo-Hop ___ shiny.</b>'), ['is', 'are', 'am'], 0, 'One robot: <b>Robo-Hop is shiny.</b>', { pay: 'Is!' }),
  warm: [
    P('Which sentence joins them right?', S('Dov cut. Dov taped.'), ['Dov cut and taped.', 'Dov cut taped.', 'Dov cut and Dov taped.'], 0, 'Say Dov once: <b>Dov cut and taped.</b>'),
    P('Which verb fits?', S('<b>Now Dov ___ a tin can.</b>'), ['holds', 'hold', 'will held'], 0, 'One boy, now: <b>holds</b>.')
  ],
  teach: [
    { label: 'linking verbs', title: 'A verb that <em>links</em>.', vs: 'Robo-Hop jumps.', text: 'Robo-Hop is shiny.',
      steps: [['Is shows no action.', [2], 'hA'], ['It links Robo-Hop to shiny.', [0, 1, 3], 'hB']],
      end: 'A linking verb links the doer to a word that tells about him.' },
    { label: 'now', title: 'Now: <em>am, is, are</em>.', vs: 'I am proud. Dov is proud. The boys are proud.', text: 'I am glad. The boys are glad.',
      steps: [['I goes with am.', [0, 1], 'hA'], ['More than one goes with are.', [5, 6], 'hB']],
      end: 'Now: I am. One is. More than one are.' },
    { label: 'before', title: 'Before: <em>was, were</em>.', vs: 'Now Dov is tired. Yesterday he was tired.', text: 'Shmuli was sad. The boys were happy.',
      steps: [['One boy, before: was.', [0, 1], 'hA'], ['More than one, before: were.', [5, 6], 'hB']],
      end: 'Before: one was. More than one were.' }
  ],
  we: [
    P(FIT, S('<b>I ___ proud of my robot.</b>'), ['am', 'is', 'are'], 0, 'I goes with <b>am</b>.', { hint: 'Who is the doer?' }),
    W('Which verb fits? Who\'s right?', S('The paper cups ___ white.'), ['Eli', 'Are. More than one cup.'], ['Dovid', 'Is. Cups is one word.'], 0, 'More than one cup: <b>The paper cups are white.</b>', { c: ['Chaim', 'Am. It sounds nice.'], hint: 'One cup, or more?', pay: 'Eli is right!' }),
    T('The red button was big.', ['was'], TL, '<b>Was</b> links the button to big.', { hint: 'Find is, am, are, was or were.' }),
    So('Action verb, or linking verb?', BINS, [['taped', 0], ['pressed', 0], ['built', 0], ['is', 1], ['were', 1], ['am', 1]], 'Action: taped, pressed, built. Linking: is, were, am.', { hint: 'Can you act it out?' })
  ],
  levels: ['Level 1: find the linking verb', 'Level 2: pick the verb', 'Level 3: now and before'],
  L1: [
    T('Shmuli is happy.', ['is'], TL, '<b>Is</b> links Shmuli to happy.'),
    T('The boys were excited.', ['were'], TL, '<b>Were</b> links the boys to excited.'),
    So('Action verb, or linking verb?', BINS, [['hid', 0], ['clapped', 0], ['jumped', 0], ['was', 1], ['are', 1], ['is', 1]], 'Action: hid, clapped, jumped. Linking: was, are, is.'),
    T('I am the helper.', ['am'], TL, '<b>Am</b> links I to the helper.'),
    P('Which word is a linking verb?', S('Dov sketched a plan. It was neat.'), ['was', 'sketched', 'plan'], 0, '<b>Was</b> links it to neat.'),
    T('The tin can is cold.', ['is'], TL, '<b>Is</b> links the tin can to cold.')
  ],
  L2: [
    P(FIT, S('<b>Dov ___ a good builder.</b>'), ['is', 'are', 'am'], 0, 'One boy: <b>is</b>.'),
    P(FIT, S('<b>Shmuli and Dov ___ partners.</b>'), ['are', 'is', 'am'], 0, 'Two boys: <b>are</b>.'),
    W('Which verb fits? Who\'s right?', S('I ___ ready for show and tell.'), ['Naftali', 'Is. It is one boy.'], ['Chaim', 'Am. I goes with am.'], 1, '<b>I am ready.</b>', { c: ['Dovid', 'Are. There is a class.'], pay: 'Chaim is right!' }),
    P(FIT, S('<b>The ears ___ paper cups.</b>'), ['are', 'is', 'am'], 0, 'More than one ear: <b>are</b>.'),
    P(FIT, S('<b>Hop ___ curious.</b>'), ['is', 'are', 'am'], 0, 'One bunny: <b>is</b>.'),
    P(FIT, S('<b>We ___ proud of Robo-Hop.</b>'), ['are', 'is', 'am'], 0, 'We is more than one: <b>are</b>.')
  ],
  L3: [
    P(FIT, S('<b>Yesterday Shmuli ___ sad.</b>'), ['was', 'were', 'is'], 0, 'One boy, before: <b>was</b>.'),
    P(FIT, S('<b>Yesterday the boys ___ busy.</b>'), ['were', 'was', 'are'], 0, 'More than one, before: <b>were</b>.'),
    P(ONE, '', ['Last week the robot was new.', 'Last week the robot were new.', 'Last week the robot is new.'], 0, 'One robot, before: <b>was</b>.'),
    P(FIT, S('<b>Now the class ___ quiet.</b>'), ['is', 'was', 'are'], 0, 'Now, one class: <b>is</b>.'),
    T('Rabbi Gold smiled. The boys were glad.', ['were'], TL, '<b>Were</b> links the boys to glad.'),
    P(ONE, '', ['Shmuli pressed the button. He was brave.', 'Shmuli pressed the button. He were brave.', 'Shmuli pressed the button. He am brave.'], 0, 'One boy, before: <b>He was brave.</b>')
  ],
  big: { label: 'Show and tell', pic: '/pics/g2-robot-c3p3.webp', alt: 'The real Hop leaps out of the basket and Robo-Hop tips over on the rug while Shmuli and the class gasp and smile',
    lines: ['<b>Shmuli tells about the big day.</b>', 'Pick the right verb for his talk.'],
    steps: [
      P(FIT, S('<b>Yesterday I ___ excited.</b>'), ['was', 'were', 'am'], 0, 'I, before: <b>was</b>.', { to: '1. Yesterday I was excited.' }),
      P(FIT, S('<b>Robo-Hop\'s ears ___ paper cups.</b>'), ['are', 'is', 'was'], 0, 'More than one ear, now: <b>are</b>.', { to: '2. Robo-Hop\'s ears are paper cups.' }),
      P(FIT, S('<b>Yesterday the class ___ surprised.</b>'), ['was', 'were', 'is'], 0, 'One class, before: <b>was</b>.', { to: '3. Yesterday the class was surprised.' }),
      P(FIT, S('<b>Now Dov and I ___ happy.</b>'), ['are', 'am', 'was'], 0, 'Two boys, now: <b>are</b>.', { to: '4. Now Dov and I are happy.' }),
      T('Hop jumped out. He was the real bunny!', ['was'], TL, '<b>Was</b> links Hop to the real bunny.')
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote about Robo-Hop. What went wrong?', wrote: 'Chaim wrote <b>The ears is brown.</b>',
    opts: ['Ears is more than one: are.', 'It needs am.', 'Brown should have a capital.'], right: 0,
    why: 'More than one ear: <b>The ears are brown.</b>', pay: 'Are!',
    fix: P('Fix it. Which one is right?', S('The ears is brown.'), ['The ears are brown.', 'The ears am brown.', 'The ears was brown.'], 0, 'More than one, now: <b>are</b>.') },
  mixed: [
    P('Which sentence joins them right?', S('Shmuli smiled. Shmuli waved. Shmuli sat.'), ['Shmuli smiled, waved, and sat.', 'Shmuli smiled waved and sat.', 'Shmuli smiled, waved, and sits.'], 0, '<b>Shmuli smiled, waved, and sat.</b>'),
    P('Which title is written right?', '', ['The Robot in the Basket', 'The Robot In The Basket', 'The robot in the basket'], 0, 'In and the stay small: <b>The Robot in the Basket</b>.'),
    P('Which verb fits?', S('<b>Tomorrow Dov ___ a new robot.</b>'), ['will build', 'built', 'will builds'], 0, 'Tomorrow: <b>will build</b>.'),
    P('Which past verb is spelled right?', S('<b>Shmuli ___ the button. (tap)</b>'), ['tapped', 'taped', 'tappd'], 0, 'Short vowel: double the p. <b>tapped</b>.')
  ],
  check: [
    T('The basket is big.', ['is'], TL, '<b>Is</b> links the basket to big.'),
    P(FIT, S('<b>I ___ a builder.</b>'), ['am', 'is', 'are'], 0, 'I goes with <b>am</b>.'),
    So('Action verb, or linking verb?', BINS, [['shook', 0], ['am', 1], ['were', 1]], 'Action: shook. Linking: am, were.'),
    P(FIT, S('<b>The boys ___ friends.</b>'), ['are', 'is', 'am'], 0, 'More than one: <b>are</b>.'),
    W('Which verb fits? Who\'s right?', S('Yesterday Dov ___ tired.'), ['Shmuli', 'Was. One boy, before.'], ['Naftali', 'Were. Yesterday is before.'], 0, 'One boy, before: <b>was</b>.', { c: ['Eli', 'Is. Dov is one boy.'] }),
    P(FIT, S('<b>Yesterday the cups ___ empty.</b>'), ['were', 'was', 'are'], 0, 'More than one, before: <b>were</b>.'),
    T('Dov cut the tape. It was sticky.', ['was'], TL, '<b>Was</b> links it to sticky.'),
    P(ONE, '', ['Rabbi Gold is kind.', 'Rabbi Gold are kind.', 'Rabbi Gold am kind.'], 0, 'One man: <b>is</b>.'),
    P('Which word is a linking verb?', S('Hop hopped away. He is fast.'), ['is', 'hopped', 'fast'], 0, '<b>Is</b> links he to fast.'),
    P(FIT, S('<b>Now my robot ___ broken.</b>'), ['is', 'are', 'were'], 0, 'One robot, now: <b>is</b>.'),
    P(ONE, '', ['Yesterday we were in a hurry.', 'Yesterday we was in a hurry.', 'Yesterday we are in a hurry.'], 0, 'We, before: <b>were</b>.'),
    P(FIT, S('<b>Last night I ___ sleepy.</b>'), ['was', 'were', 'am'], 0, 'I, before: <b>was</b>.')
  ],
  done: { say: 'I can use linking verbs!', pic: '/pics/g2-robot-c3p4.webp', alt: 'The boys clap, Rabbi Gold smiles and holds Hop, and Shmuli hugs Robo-Hop',
    made: 'Shmuli\'s show and tell talk', home: 'Tell how you feel today. Use am.' }
});
