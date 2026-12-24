/* v2/app/grammar/g6-16.js: Grammar Level 6, Lesson 16: Indefinite pronouns and agreement (GRAM.L06.16). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the chesed sale).
   The rules taught, each checked against words that could break it:
   - everyone, everybody, someone, somebody, nobody, each, either, neither mean one: a verb for one (has, is, was).
   - both, few, many, several mean more than one: a verb for more (have, are, were).
   - all, some, most follow the noun after of (some of the cake is; some of the cookies are).
   - Each of / one of / neither of: cover the of words; the pronoun is the subject.
   - Breakers: none (books differ): never used; his or their after everyone (usage differs): never asked, only verbs are asked;
     a past verb choice in a sentence with no time word (each had / each has both right): every choice set is checked, a past
     choice only where a time word (this morning, by noon, yesterday) rules out the present, or where no form of it fits.
   TWO-RIGHT TEST: every blank checked with each choice; every choice is right somewhere in the lesson (MISTAKES 47); every fix
   build checked for another order the tiles allow (MISTAKES 96). Who's right?: Yehuda right in Together, Avrumi in the check.
   Builds on: Level 6, Lesson 15 (possessive pronouns and contractions). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var FIXV = 'Fix the verb. Build it.';
var TIP = 'Tap the indefinite pronoun.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-16', code: 'GRAM.L06.16', per: 5, shufPicks: true,
  skill: 'I can match verbs to indefinite pronouns.',
  builds: 'Level 6, Lesson 15: possessive pronouns and contractions',
  game: { game: 'switch-yard', skill: 'GRAM.L06.16' },
  alt: { 'Several are on the table.': ['On the table are several.'], 'Nobody was at the door.': ['At the door was nobody.'],
    'Some of the money goes to the food bank.': ['To the food bank goes some of the money.'] },
  photos: [['/pics/lang-mech7-chesed-sale.webp', 'Boys set out blankets, scarves and hats at a school chesed sale'], ['/pics/lang-mech7-coat-rack.webp', 'A boy holds up a warm coat from the rack']],
  hook: { label: 'Has or have', title: 'Has or <em>have</em>?',
    pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out blankets, scarves and hats at a school chesed sale',
    pair: [{ text: 'Each of the boys <b>have</b> a box.' }, { text: 'Each of the boys <b>has</b> a box.' }],
    point: 'Cover <b>of the boys</b>. Each has a box. So: <b>has</b>.',
    lines: ['Each of the boys have a box.', 'Each of the boys has a box.'] },
  hookb: P(FIT, '<b>Everyone ___ ready for the sale.</b>', ['is', 'are', 'were'], 0, 'Everyone means every one. One: <b>is</b>.', { pay: 'Is!' }),
  warm: [
    P(FIT, '<b>The bird fed ___ babies.</b>', ['its', 'it\'s', 'is'], 0, 'It is babies? No. Whose babies: <b>its</b>.'),
    P(FIT, '<b>Look, ___ snowing again!</b>', ['its', 'it\'s', 'is'], 1, 'Say the long way: <b>it is</b> snowing. So: <b>it\'s</b>.')
  ],
  teach: [
    { label: 'pronouns that mean one', title: 'They mean <em>one</em>', text: 'Everyone has a job.',
      steps: [['<b>Everyone</b> is an indefinite pronoun.', [0], 'hA'], ['It means every one, so: <b>has</b>.', [1], 'hB']],
      end: 'These mean one: everyone, everybody, someone, somebody, nobody, each, either, neither.' },
    { label: 'pronouns that mean more', title: 'They mean <em>more</em>', text: 'Both have a job.',
      steps: [['<b>Both</b> means two.', [0], 'hA'], ['More than one, so: <b>have</b>.', [1], 'hB']],
      end: 'These mean more than one: both, few, many, several.' },
    { label: 'look past of', title: 'Look past <em>of</em>', vs: 'Some of the cookies is gone.', text: 'Some of the cookies are gone.',
      steps: [['<b>Some</b> can be one or more.', [0], 'hA'], ['Look at <b>cookies</b>: more than one. So: <b>are</b>.', [3, 4], 'hB']],
      end: 'All, some and most follow the noun after of. Some of the cake is gone.' }
  ],
  we: [
    P(FIT, '<b>Several of the boys ___ helping.</b>', ['is', 'are', 'was'], 1, 'Several means more than one: <b>are</b>.', { hint: 'Several: one, or more than one?' }),
    P(FIT, '<b>Each of the scarves ___ a tag.</b>', ['has', 'have', 'are'], 0, 'Cover of the scarves. Each <b>has</b> a tag.', { hint: 'Cover of the scarves.' }),
    F('Tap every pronoun that means one.', ['everyone', 'both', 'each', 'several'], ['everyone', 'each'], '<b>Everyone</b> and <b>each</b> mean one. Both and several mean more.', { hint: 'Every one, each one.' }),
    W('Who is right?', '<b>Most of the soup ___ gone.</b> Which fits?', ['Avrumi', 'Are. Most means more than one.'], ['Yehuda', 'Is. Soup is one thing.'], 1, 'Most follows soup. Soup is one thing: <b>is</b>.', { c: ['Binyamin', 'Were. It was eaten before.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: one or more than one', 'Level 2: look past of', 'Level 3: fix the verb'],
  L1: [
    P(FIT, '<b>Everybody ___ a coat on.</b>', ['has', 'have', 'are'], 0, 'Everybody means every one: <b>has</b>.'),
    P(FIT, '<b>Both ___ at the sale today.</b>', ['is', 'are', 'was'], 1, 'Both means two: <b>are</b>.'),
    P(FIT, '<b>Nobody ___ late this morning.</b>', ['was', 'were', 'are'], 0, 'Nobody means no one. One: <b>was</b>.'),
    F('Tap every pronoun that means more than one.', ['many', 'someone', 'few', 'either'], ['many', 'few'], '<b>Many</b> and <b>few</b> mean more than one.'),
    P(FIT, '<b>Many ___ come to buy hats.</b>', ['has', 'have', 'is'], 1, 'Many means more than one: <b>have</b>.'),
    P(FIT, '<b>Someone ___ left a glove here.</b>', ['has', 'have', 'were'], 0, 'Someone means some one: <b>has</b>.'),
    T('Few were left by noon.', ['Few'], TIP, '<b>Few</b> is the subject. It means not many.')
  ],
  L2: [
    P(FIT, '<b>Each of the boys ___ a box.</b>', ['carries', 'carry', 'are'], 0, 'Cover of the boys. Each <b>carries</b> a box.'),
    P(FIT, '<b>One of the hats ___ red.</b>', ['is', 'are', 'were'], 0, 'Cover of the hats. One <b>is</b> red.'),
    P(FIT, '<b>Some of the cake ___ left.</b>', ['is', 'are', 'have'], 0, 'Some follows cake. Cake is one thing: <b>is</b>.'),
    P(FIT, '<b>Some of the cookies ___ left.</b>', ['is', 'are', 'has'], 1, 'Some follows cookies. More than one: <b>are</b>.'),
    P(FIT, '<b>All of the money ___ for chesed.</b>', ['is', 'are', 'were'], 0, 'All follows money. Money is one thing: <b>is</b>.'),
    P(FIT, '<b>Both of them ___ the boxes.</b>', ['carry', 'carries', 'is'], 0, 'Both means two: <b>carry</b>.'),
    P(FIT, '<b>Most of the scarves ___ sold.</b>', ['was', 'were', 'is'], 1, 'Most follows scarves. More than one: <b>were</b>.')
  ],
  L3: [
    B('Everyone has a ticket.', FIXV, 'Everyone means every one: <b>has</b>.', ['have'], { show: S('Everyone have a ticket.') }),
    B('Each of the boys was early.', FIXV, 'Cover of the boys. Each <b>was</b> early.', ['were'], { show: S('Each of the boys were early.') }),
    B('Several are on the table.', FIXV, 'Several means more than one: <b>are</b>.', ['is'], { show: S('Several is on the table.') }),
    B('Some of the soup is hot.', FIXV, 'Some follows soup. Soup is one thing: <b>is</b>.', ['are'], { show: S('Some of the soup are hot.') }),
    B('Nobody was at the door.', FIXV, 'Nobody means no one: <b>was</b>.', ['were'], { show: S('Nobody were at the door.') }),
    B('Many of the hats are blue.', FIXV, 'Many means more than one: <b>are</b>.', ['is'], { show: S('Many of the hats is blue.') })
  ],
  big: { label: 'Fix the chesed sale sign', pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out blankets, scarves and hats at a school chesed sale',
    lines: ['<b>Akiva\'s chesed sale sign:</b>', 'Everyone are welcome. Each of the hats have a tag. Some of the money go to the food bank. Both of our classes is helping.'],
    steps: [
      B('Everyone is welcome.', FIXV, 'Everyone means every one: <b>is</b>.', ['are'], { from: 'Everyone are welcome.', to: 'Everyone is welcome.' }),
      B('Each of the hats has a tag.', FIXV, 'Cover of the hats. Each <b>has</b> a tag.', ['have'], { from: 'Each of the hats have a tag.', to: 'Each of the hats has a tag.' }),
      B('Some of the money goes to the food bank.', FIXV, 'Some follows money. One thing: <b>goes</b>.', ['go'], { from: 'Some of the money go to the food bank.', to: 'Some of the money goes to the food bank.' }),
      B('Both of our classes are helping.', FIXV, 'Both means two: <b>are</b>.', ['is'], { from: 'Both of our classes is helping.', to: 'Both of our classes are helping.' }),
      P('Which word in the sign means two?', '', ['welcome', 'money', 'both'], 2, '<b>Both</b> means two.')   /* REV-GR6A 2026-12-22: the only capital gave the answer away */
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Each of the boys have a scarf.</b>',
    opts: ['Cover of the boys. Each has.', 'Boys needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Cover of the boys: each has. <b>Each of the boys has a scarf.</b>', pay: 'Has!',
    fix: B('Each of the boys has a scarf.', 'Fix it. Build it.', 'Cover of the boys. Each <b>has</b>.', ['have']) },
  mixed: [
    P(FIT, '<b>Is this ___ glove, Akiva?</b>', ['your', 'you\'re', 'is'], 0, 'Whose glove: <b>your</b>.'),
    P(FIT, '<b>Akiva, ___ late for the bus!</b>', ['your', 'you\'re', 'is'], 1, '<b>You are</b> late: <b>you\'re</b>.'),
    P(FIT, '<b>Everyone ___ a job at the sale.</b>', ['has', 'have', 'are'], 0, 'Everyone means every one: <b>has</b>.'),
    T('Akiva sold the hat and wrapped it.', ['hat', 'it'], 'Tap the pronoun and its antecedent.', '<b>It</b> stands for the <b>hat</b>.')
  ],
  check: [
    P(FIT, '<b>Everybody ___ a scarf today.</b>', ['wears', 'wear', 'are'], 0, 'Everybody means every one: <b>wears</b>.'),
    P(FIT, '<b>Few ___ left by the end.</b>', ['was', 'were', 'is'], 1, 'Few means more than one: <b>were</b>.'),
    P(FIT, '<b>Each of the coats ___ warm.</b>', ['is', 'are', 'were'], 0, 'Cover of the coats. Each <b>is</b> warm.'),
    F('Tap every pronoun that means one.', ['nobody', 'several', 'someone', 'both'], ['nobody', 'someone'], '<b>Nobody</b> and <b>someone</b> mean one.'),
    B('Somebody has my hat.', FIXV, 'Somebody means some one: <b>has</b>.', ['have'], { show: S('Somebody have my hat.') }),
    P(FIT, '<b>Some of the pie ___ gone.</b>', ['is', 'are', 'were'], 0, 'Some follows pie. One pie: <b>is</b>.'),
    P(FIT, '<b>Some of the mittens ___ gone.</b>', ['is', 'are', 'was'], 1, 'Some follows mittens. More than one: <b>are</b>.'),
    W('Who is right?', '<b>Neither of the boys ___ tired.</b> Which fits?', ['Avrumi', 'Is. Cover of the boys: neither is.'], ['Yehuda', 'Are. Boys is more than one.'], 0, 'Cover of the boys. Neither <b>is</b> tired.', { c: ['Binyamin', 'Were. They worked all day.'] }),
    B('Many of the boxes are heavy.', FIXV, 'Many means more than one: <b>are</b>.', ['is'], { show: S('Many of the boxes is heavy.') }),
    P(FIT, '<b>Many of the boys ___ hats.</b>', ['wear', 'wears', 'is'], 0, 'Many means more than one: <b>wear</b>.'),
    T('Several of the boys stayed late.', ['Several'], TIP, '<b>Several</b> is the subject. Boys is a noun.'),
    B('All of the cake is gone.', FIXV, 'All follows cake. One cake: <b>is</b>.', ['are'], { show: S('All of the cake are gone.') })
  ],
  done: { say: 'I can match verbs to indefinite pronouns!', pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out blankets, scarves and hats at a school chesed sale',
    made: 'Akiva\'s chesed sale sign, fixed', home: 'Write two sentences: one with everyone, one with both.' }
});
