/* v2/app/grammar/g4-21.js: Grammar Level 4, Lesson 21: I or me? He or him? (subject and object pronouns, GRAM.L04.20). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - I, he, we, they do the action: they come before the verb (We rowed).
   - Me, him, us, them get the action: they come after the verb, or after to, for, with (Reb Shimon called us; a gift for me).
   - Two names? Cover the other name and say it alone: Cody and I rowed (I rowed); he thanked Cody and me (he thanked me).
   Left out on purpose: it and you (the same word both ways); she and her (not in this app's stories);
   "than I", "It is I" (grown-up rules); who and whom. Builds with two boys accept both orders where both are right (alt).
   Builds on: Level 4, Lesson 20: pronouns and the nouns they stand for.
   Engine: gr-unit.js. Story: Book B5, The Lighthouse (rowing out, the storm, the thank-you). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which pronoun fits?';
var TW = 'Tap every pronoun that is wrong.';
var PB = 'Build it. Pick the right pronoun.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-21', code: 'GRAM.L04.20',
  skill: 'I can choose I or me, he or him.',
  builds: 'Level 4, Lesson 20: pronouns and the nouns they stand for',
  game: { game: 'switch-yard', skill: 'GRAM.L04.20' },
  alt: {},
  photos: [['/pics/core-c45-b5-ch6.webp', 'The boys spot a tiny green boat light far out on the water'], ['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys; Cody beside him']],
  hook: { label: 'I or me', title: '<em>Before</em> the verb, or <em>after</em> it?',
    pic: '/pics/core-c45-b5-ch6.webp', alt: 'The boys spot a tiny green boat light far out on the water',
    pair: [{ text: '<b>We</b> saw a light.' }, { text: 'The light saw <b>us</b>.' }], point: '<b>We</b> does the action. <b>Us</b> gets the action.',
    lines: ['<b>We</b> saw a light.', 'The light saw <b>us</b>.', 'Today: I or me, he or him, we or us.'] },
  hookb: P('Which pronoun fits?', '<b>The captain waved to ___.</b>', ['we', 'us', 'they'], 1, 'After <b>to</b>: <b>us</b>.', { pay: 'Us!' }),
  warm: [
    P('Who is they?', '<b>The boys were wet, so they went in.</b>', ['The boys', 'The rain', 'Cody'], 0, '<b>They</b>: more than one, <b>the boys</b>.', { keep: true }),
    T('Cody had a rope, and he tied it.', ['he', 'it'], 'Tap every pronoun.', 'Pronouns: <b>he</b> and <b>it</b>.')
  ],
  teach: [
    { label: 'before the verb', title: '<em>I, he, we, they</em> do the action.', text: 'We rowed, and they waved.',
      steps: [['<b>We</b> comes before the verb <b>rowed</b>.', [0, 1], 'hA'], ['<b>They</b> comes before <b>waved</b>.', [4, 5], 'hB'], ['These words do the action.', []]],
      end: 'Before the verb: I, he, we, they.' },
    { label: 'after the verb', title: '<em>Me, him, us, them</em> get the action.', text: 'Reb Shimon called us and thanked them.',
      steps: [['<b>Us</b> comes after <b>called</b>.', [2, 3], 'hA'], ['<b>Them</b> comes after <b>thanked</b>.', [5, 6], 'hB'], ['These words get the action.', []]],
      end: 'After the verb, or after to, for, with: me, him, us, them.' },
    { label: 'cover one', title: 'Two names? <em>Cover one.</em>', text: 'Cody and I fixed the net.',
      steps: [['Cover <b>Cody and</b>.', [0, 1], 'hD'], ['<b>I fixed the net.</b> That sounds right.', [2, 3], 'hA'], ['So it is <b>Cody and I</b>.', []]],
      end: 'Say it alone. Then put the name back.' }
  ],
  we: [
    P(FIT, '<b>___ climbed the stairs.</b>', ['Him', 'He', 'Them'], 1, 'Before the verb: <b>He</b>.', { hint: 'It does the action.' }),
    T('Reb Shimon thanked we, and them smiled.', ['we', 'them'], TW, 'After thanked: <b>us</b>. Before smiled: <b>they</b>.', { hint: 'Before or after the verb?' }),
    B('Reb Shimon gave me a lamp.', PB, 'After the verb: <b>me</b>.', ['I'], { show: S('Reb Shimon gave ___ a lamp. (I or me)'), hint: 'Gave who? Say it alone.' }),
    W('Who is right?', '<b>Cody and ___ swam.</b>', ['Nosson', 'me'], ['Binyamin', 'I'], 1, 'Cover <b>Cody and</b>: <b>I swam</b>. So: Cody and <b>I</b>.', { c: ['Dovid', 'him'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: one pronoun', 'Level 2: two names', 'Level 3: build and fix'],
  L1: [
    P(FIT, '<b>___ waved from the shore.</b>', ['Them', 'They', 'Us'], 1, 'Before the verb: <b>They</b>.'),
    P(FIT, '<b>Cody gave ___ a rope.</b>', ['me', 'I', 'we'], 0, 'After gave: <b>me</b>.'),
    P(FIT, '<b>___ lit the lamp.</b>', ['Us', 'Him', 'We'], 2, 'Before the verb: <b>We</b>.'),
    P(FIT, '<b>The boys helped ___.</b>', ['he', 'him', 'they'], 1, 'After helped: <b>him</b>.'),
    P(FIT, '<b>After the storm, ___ went home.</b>', ['us', 'we', 'them'], 1, 'Before went: <b>we</b>.'),
    P(FIT, '<b>___ rowed the boat.</b>', ['Him', 'Them', 'I'], 2, 'Before the verb: <b>I</b>.')
  ],
  L2: [
    P(FIT, '<b>Dovid and ___ found a shell.</b>', ['me', 'I', 'us'], 1, 'Cover <b>Dovid and</b>: <b>I found</b>.'),
    T('Cody and me rowed, and Reb Shimon thanked Cody and I.', ['me', 'I'], TW, 'Cover the names: <b>I rowed</b>, <b>thanked me</b>.'),
    P(FIT, '<b>The captain thanked Nosson and ___.</b>', ['him', 'he', 'they'], 0, 'Cover <b>Nosson and</b>: <b>thanked him</b>.'),
    P(FIT, '<b>Avrumi and ___ ran to the dock.</b>', ['him', 'them', 'he'], 2, 'Cover <b>Avrumi and</b>: <b>he ran</b>.'),
    T('Him and Tzvi fished, and the gulls watched Tzvi and he.', ['Him', 'he'], TW, 'Cover the names: <b>He fished</b>, <b>watched him</b>.'),
    P(FIT, '<b>Reb Shimon called Cody and ___.</b>', ['I', 'me', 'we'], 1, 'Cover <b>Cody and</b>: <b>called me</b>.')
  ],
  L3: [
    B('Cody and I fixed the net.', PB, 'Cover <b>Cody and</b>: <b>I fixed</b>.', ['me'], { alt: ['I and Cody fixed the net.'], show: S('Cody and ___ fixed the net. (I or me)') }),
    B('Reb Shimon thanked us.', PB, 'After thanked: <b>us</b>.', ['we'], { show: S('Reb Shimon thanked ___. (we or us)') }),
    B('They waved to him.', PB, 'Before waved: <b>They</b>. After to: <b>him</b>.', ['Them', 'he'], { show: S('___ waved to ___. (they or them, he or him)') }),
    B('Dovid and he rowed fast.', PB, 'Cover <b>Dovid and</b>: <b>he rowed</b>.', ['him'], { alt: ['He and Dovid rowed fast.'], show: S('Dovid and ___ rowed fast. (he or him)') }),
    B('The captain gave them a map.', PB, 'After gave: <b>them</b>.', ['they'], { show: S('The captain gave ___ a map. (they or them)') }),
    B('We helped Nosson and him.', PB, 'Before helped: <b>We</b>. Cover <b>Nosson and</b>: <b>helped him</b>.', ['Us', 'he'], { alt: ['We helped him and Nosson.'], show: S('___ helped Nosson and ___. (we or us, he or him)') })
  ],
  big: { label: 'Fix the thank-you', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    lines: ['<b>The captain\'s thank-you note:</b>', 'Your light saved Cody and I. Him and me were lost in the fog. We will never forget you. Please come and visit us.'],
    steps: [
      T('Your light saved Cody and I. Him and me were lost in the fog. We will never forget you. Please come and visit us.', ['I', 'Him', 'me'], 'Tap the 3 pronouns that are wrong.', 'Cover the names: <b>saved me</b>, <b>He and I were lost</b>. <b>We</b> and <b>us</b> are right.', { pay: 'All three!' }),
      B('Your light saved Cody and me.', 'Fix it. Saved who?', 'Cover <b>Cody and</b>: <b>saved me</b>.', ['I'], { from: 'Your light saved Cody and I.', to: 'Your light saved Cody and me.', alt: ['Your light saved me and Cody.'] }),
      B('He and I were lost in the fog.', 'Fix it. Who was lost?', 'Before the verb: <b>He and I</b>.', ['Him', 'me'], { from: 'Him and me were lost in the fog.', to: 'He and I were lost in the fog.', alt: ['I and he were lost in the fog.'] }),
      B('We will never forget you.', 'Build the line that was right.', '<b>We</b> does the action. It was right.', ['Us'], { to: 'We will never forget you.' }),
      B('Please come and visit us.', 'Add the end. Visit who?', 'After visit: <b>us</b>.', ['we'], { to: '*', show: S('Please come and visit ___. (we or us)') })
    ] },
  oops: { who: 'Nosson', say: 'Nosson wrote this. What went wrong?', wrote: 'Nosson wrote: <b>Me and Dovid saw the light.</b>',
    opts: ['Cover Dovid: me saw is wrong. It should be Dovid and I.', 'It should be Me and Dovid seen.', 'Nothing is wrong with it.'], right: 0,
    why: 'Before the verb: <b>Dovid and I saw the light.</b>', pay: 'Dovid and I!',
    fix: B('Dovid and I saw the light.', 'Fix it. Build it.', 'Cover <b>Dovid and</b>: <b>I saw</b>.', ['Me', 'me'], { alt: ['I and Dovid saw the light.'] }) },
  mixed: [
    P('Who or what does it stand for?', '<b>The rope was wet, so Cody dried it.</b>', ['Cody', 'The rope', 'The boat'], 1, '<b>It</b>: one thing, <b>the rope</b>.', { keep: true }),
    P('Which helper fits?', '<b>It is the rule. Everyone ___ wear a vest.</b>', ['can', 'may', 'must'], 2, 'A rule: <b>must</b>.'),
    P('Which past verb is right?', '<b>Yesterday, Cody ___ a crab.</b> (catch)', ['caught', 'catched', 'catches'], 0, 'Catch changes: <b>caught</b>.')
  ],
  check: [
    P(FIT, '<b>___ sailed home.</b>', ['Them', 'Us', 'They'], 2, 'Before the verb: <b>They</b>.'),
    T('Nosson and me swam, and the captain called Nosson and I.', ['me', 'I'], TW, 'Cover the names: <b>I swam</b>, <b>called me</b>.'),
    B('Reb Shimon thanked Cody and me.', PB, 'Cover <b>Cody and</b>: <b>thanked me</b>.', ['I'], { alt: ['Reb Shimon thanked me and Cody.'], show: S('Reb Shimon thanked Cody and ___. (I or me)') }),
    P(FIT, '<b>The boys were cold, so ___ went in.</b>', ['them', 'they', 'us'], 1, 'Before went: <b>they</b>.'),
    W('Who is right?', '<b>Tzvi and ___ held the rope.</b>', ['Avrumi', 'he'], ['Yehuda', 'him'], 0, 'Cover <b>Tzvi and</b>: <b>he held</b>.', { c: ['Dovid', 'them'] }),
    P(FIT, '<b>Binyamin and ___ ate the fish.</b>', ['I', 'me', 'us'], 0, 'Cover <b>Binyamin and</b>: <b>I ate</b>.'),
    B('They found him on the rocks.', PB, 'Before found: <b>They</b>. After found: <b>him</b>.', ['Them', 'he'], { show: S('___ found ___ on the rocks. (they or them, he or him)') }),
    P(FIT, '<b>The captain gave a map to ___.</b>', ['he', 'they', 'him'], 2, 'After to: <b>him</b>.'),
    T('Him rowed, and the waves rocked we.', ['Him', 'we'], TW, 'Before rowed: <b>He</b>. After rocked: <b>us</b>.'),
    P(FIT, '<b>___ rang the fog bell.</b>', ['We', 'Us', 'Them'], 0, 'Before the verb: <b>We</b>.'),
    W('Who is right?', '<b>Reb Shimon called Dovid and ___.</b>', ['Nosson', 'I'], ['Binyamin', 'we'], 2, 'Cover <b>Dovid and</b>: <b>called me</b>.', { c: ['Tzvi', 'me'] }),
    P(FIT, '<b>Cody waved to ___.</b>', ['they', 'them', 'he'], 1, 'After to: <b>them</b>.')
  ],
  done: { say: 'I can choose I or me, he or him!', pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    made: 'The thank-you note, fixed', home: 'Say a sentence with a friend\'s name and I. Then with me.' }
});
