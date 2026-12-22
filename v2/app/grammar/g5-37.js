/* v2/app/grammar/g5-37.js: Grammar Level 5, Lesson 37: Indefinite and other pronouns (GRAM.L05.31). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 47. Our own sentences (her rule).
   Story: Book B2, lost on Ridge Trail: the ranger's notes after the search.
   The rules taught (each checked against words that could break them):
   - An indefinite pronoun stands for people or things without naming which ones: everyone, everybody, someone, somebody, anyone,
     nobody, no one, nothing, something, everything, each, both, many, few, several.
   - Some mean one (everyone, somebody, nobody, nothing, each); some mean more than one (both, many, few, several).
     "Everyone" talks about all the boys, but as one group word it means every one person: one.
   Break cases kept out: all, some, most, none (one or more than one by the noun after them); "each boy", "both boys", "many
   trees" (there they describe a noun, so no tap sentence has them); "one", "other", "another".
   Two-right test: every tap sentence has exactly one indefinite pronoun and no other pronoun-like word; every fill has its
   meaning in brackets; every choice put in; tworight.js run.
   Who's right?: Binyamin right in Together, Yehuda in the big step, Tzvi Hirsch in the check (plan in grammar-3L4-G5A-PLAN.md).
   Builds on: Level 5, Lesson 34: kinds of pronouns. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var TAPI = 'Tap the indefinite pronoun.', FIT = 'Which pronoun fits?', ONEM = 'One, or more than one?', OM = ['one', 'more than one', 'not a pronoun'],
  WHICH = 'Which word is an indefinite pronoun?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-37', code: 'GRAM.L05.31', shufPicks: true,
  skill: 'I can find indefinite pronouns.',
  builds: 'Level 5, Lesson 34: kinds of pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.31' },
  photos: [['/pics/core-c45-b2-ch9.webp', 'Dovid watches the drone screen at the trailhead'], ['/pics/core-c45-b2-ch4.webp', 'Everything from their packs laid out on a poncho while a deer runs off']],
  hook: { label: 'Who?', title: 'Who left the cap?',
    pic: '/pics/core-c45-b2-ch4.webp', alt: 'Everything from their packs laid out on a poncho while a deer runs off',
    pair: [{ text: '<b>Tzvi Hirsch</b> left a cap. We know who.' }, { text: '<b>Someone</b> left a cap. We do not know who.' }], point: 'Someone is a pronoun that does not name the person.',
    lines: ['Tzvi Hirsch left a cap. We know who.', 'Someone left a cap. We do not know who.'] },
  hookb: P(WHICH, S('Somebody found the red cap.'), ['Somebody', 'found', 'cap'], 0, 'It does not say who: <b>Somebody</b>.', { pay: 'Found it!' }),
  warm: [
    P('Which word fits?', S('The ranger found Avrumi and ___.'), ['me', 'I', 'mine'], 0, 'Take Avrumi out: found <b>me</b>.'),
    P('Which one is written right?', '', ['Dovid said, “Look up.”', 'Dovid said, “Look up”.', 'Dovid said “Look up.”'], 0, 'A comma after said, the period inside.')
  ],
  teach: [
    { label: 'no names', title: 'A pronoun with no name', text: 'Everyone heard the thunder.',
      steps: [['<b>Everyone</b> stands for people. It does not say which ones.', [0], 'hA'], ['That kind is an <b>indefinite</b> pronoun.', [0], 'hB']],
      end: 'More: someone, somebody, anyone, nobody, nothing, something, everything.' },
    { label: 'one', title: 'Some mean one', text: 'Nobody was hurt, and each got a blanket.',
      steps: [['<b>Nobody</b>: not one person.', [0], 'hA'], ['<b>each</b>: each one, one at a time.', [5], 'hB']],
      end: 'One: everyone, everybody, someone, nobody, nothing, each.' },
    { label: 'more than one', title: 'Some mean more than one', text: 'Many searched, and few slept.',
      steps: [['<b>Many</b>: a lot of people.', [0], 'hA'], ['<b>few</b>: not a lot, but more than one.', [4], 'hB']],
      end: 'More than one: both, many, few, several.' }
  ],
  we: [
    T('Nobody saw the deer.', ['Nobody'], TAPI, 'It names no one: <b>Nobody</b>.', { hint: 'Which word stands for people without names?' }),
    So(ONEM, ['one', 'more than one'], [['everyone', 0], ['nobody', 0], ['each', 0], ['both', 1], ['many', 1], ['several', 1]], 'One: <b>everyone, nobody, each</b>. More: <b>both, many, several</b>.', { hint: 'Does it mean a lot, or one at a time?' }),
    P(FIT, S('___ came back with a flashlight. (one person, not named)'), ['Someone', 'Many', 'Nothing'], 0, 'One person, not named: <b>Someone</b>.', { hint: 'One person, and a person.' }),
    W('Who is right?', 'Is <b>everyone</b> one, or more than one?', ['Avrumi', 'More than one.<br>It means all the boys.'], ['Binyamin', 'One.<br>It means every one person.'], 1, 'Every one person: <b>one</b>.', { c: ['Tzvi Hirsch', 'It is not a pronoun.<br>It is a noun.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: find it', 'Level 2: one or more than one?', 'Level 3: use it'],
  L1: [
    T('Everybody packed a poncho.', ['Everybody'], TAPI, 'It does not name who: <b>Everybody</b>.'),
    P(WHICH, S('The ranger said nothing at first.'), ['nothing', 'ranger', 'first'], 0, 'It names no thing: <b>nothing</b>.'),
    T('Dovid heard something in the woods.', ['something'], TAPI, 'It does not name the thing: <b>something</b>.'),
    P(WHICH, S('Many cheered at the trailhead.'), ['Many', 'cheered', 'trailhead'], 0, 'It stands for people: <b>Many</b>.'),
    T('Can anyone see the trail?', ['anyone'], TAPI, 'It does not name who: <b>anyone</b>.'),
    P('Which one is not an indefinite pronoun?', '', ['ranger', 'everyone', 'somebody'], 0, '<b>Ranger</b> names a person: a noun.')
  ],
  L2: [
    P(ONEM, S('<b>Both</b> slid down the hill.'), OM, 1, 'Two boys: <b>more than one</b>.'),
    P(ONEM, S('<b>Nobody</b> was cold.'), OM, 0, 'Not one person: <b>one</b>.'),
    P(ONEM, S('<b>Several</b> waved at the drone.'), OM, 1, 'A few people: <b>more than one</b>.'),
    So(ONEM, ['one', 'more than one'], [['somebody', 0], ['nothing', 0], ['everybody', 0], ['few', 1], ['both', 1], ['many', 1]], 'One: <b>somebody, nothing, everybody</b>. More: <b>few, both, many</b>.'),
    P(ONEM, S('<b>Each</b> got a cup of cocoa.'), OM, 0, 'Each one, one at a time: <b>one</b>.'),
    P(ONEM, S('The <b>trail</b> was wet.'), OM, 2, 'Trail names a thing: a noun, <b>not a pronoun</b>.')
  ],
  L3: [
    P(FIT, S('___ was left in the bunk. (no thing)'), ['Nothing', 'Nobody', 'Both'], 0, 'No thing: <b>Nothing</b>.'),
    P(FIT, S('___ cheered when Scout came. (all the people)'), ['Everyone', 'Nobody', 'Someone'], 0, 'All the people: <b>Everyone</b>.'),
    B('Nobody was hurt.', 'Change <b>no boy</b> to one pronoun. Build it.', 'Not one person: <b>Nobody</b>.', ['Everybody'], { show: S('No boy was hurt.') }),
    P(FIT, S('Avrumi and Tzvi Hirsch were wet. ___ were tired. (the two)'), ['Both', 'Each', 'Nobody'], 0, 'The two: <b>Both</b>.'),
    B('Everyone got a blanket.', 'Change <b>all the boys</b> to one pronoun. Build it.', 'All the people: <b>Everyone</b>.', ['Nobody'], { show: S('All the boys got a blanket.') })
  ],
  big: { label: 'Write the ranger\'s notes', pic: '/pics/core-c45-b2-ch9.webp', alt: 'Dovid watches the drone screen at the trailhead',
    lines: ['<b>Ranger Morales\'s notes, too long:</b>', 'All the boys were safe. No boy was hurt. One person, we do not know who, left a cap. Avrumi was wet, and Tzvi Hirsch was wet.'],
    steps: [
      P('Change <b>all the boys</b> to one pronoun.', '', ['Everyone', 'Nobody', 'Someone'], 0, 'All the people: <b>Everyone</b>.', { from: 'All the boys were safe.', to: 'Everyone was safe.', pay: 'Shorter!' }),
      P('Change <b>no boy</b> to one pronoun.', '', ['Nobody', 'Everybody', 'Several'], 0, 'Not one person: <b>Nobody</b>.', { from: 'No boy was hurt.', to: 'Nobody was hurt.' }),
      P('Which pronoun means one person, not named?', '', ['Someone', 'Everyone', 'Many'], 0, 'One person, not named: <b>Someone</b>.', { from: 'One person, we do not know who, left a cap.', to: 'Someone left a cap.' }),
      B('Both were wet.', 'Say the two boys with one pronoun. Build it.', 'The two: <b>Both</b>.', ['Each'], { from: 'Avrumi was wet, and Tzvi Hirsch was wet.', to: 'Both were wet.' }),
      W('Who is right?', 'Is <b>several</b> one, or more than one?', ['Binyamin', 'One.<br>It has no s at the end.'], ['Yehuda', 'More than one.<br>Several means a few.'], 1, 'A few: <b>more than one</b>.', { c: ['Avrumi', 'It is not a pronoun.<br>It is a verb.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>Everyone are here.</b>',
    opts: ['Everyone means every one person: one. Everyone is here.', 'Here needs a capital letter.', 'Nothing. It is right.'], right: 0,
    why: 'Everyone is one: <b>Everyone is here.</b>', pay: 'One!',
    fix: B('Everyone is here.', 'Fix it. Build it.', 'Everyone is one: <b>is</b>.', ['are']) },
  mixed: [
    P('Which word fits?', S('Avrumi and ___ built the arrow.'), ['I', 'me', 'us'], 0, 'Take Avrumi out: <b>I</b> built it.'),
    P('Where does the new line start?', S('Dovid asked, “Is it far?” Yehuda said, “No.”'), ['before Yehuda', 'before far', 'before No'], 0, 'A new speaker: a new line.'),
    P('Which plural is spelled right?', S('We found two ___.'), ['berries', 'berrys', 'berryes'], 0, 'An r before y: <b>berries</b>.'),
    P('What is it?', S('<b>After the long night.</b>'), ['a fragment', 'a run-on', 'a whole sentence'], 0, 'No subject and no verb: a <b>fragment</b>.')
  ],
  check: [
    T('Someone lit a small fire.', ['Someone'], TAPI, 'It does not name who: <b>Someone</b>.'),
    P(WHICH, S('Everything was wet after the storm.'), ['Everything', 'wet', 'storm'], 0, 'It does not name the things: <b>Everything</b>.'),
    P(ONEM, S('<b>Few</b> slept that night.'), OM, 1, 'Not a lot, but more than one: <b>more than one</b>.'),
    P(ONEM, S('<b>Somebody</b> called the ranger.'), OM, 0, 'One person: <b>one</b>.'),
    P(FIT, S('___ answered the radio. (no person)'), ['Nobody', 'Everyone', 'Many'], 0, 'No person: <b>Nobody</b>.'),
    W('Who is right?', 'Which word in <b>Both waved at Scout</b> is an indefinite pronoun?', ['Yehuda', 'Scout.<br>It is a name.'], ['Tzvi Hirsch', 'Both.<br>It stands for two, not named.'], 1, 'Two people, not named: <b>Both</b>.', { c: ['Avrumi', 'waved.<br>It is what they did.'] }),
    B('Everyone was safe.', 'Change <b>all the boys</b> to one pronoun. Build it.', 'All the people: <b>Everyone</b>.', ['Nobody'], { show: S('All the boys were safe.') }),
    P(ONEM, S('<b>Each</b> held a flashlight.'), OM, 0, 'Each one, one at a time: <b>one</b>.'),
    T('Did anybody see the drone?', ['anybody'], TAPI, 'It does not name who: <b>anybody</b>.'),
    P('Which one is not an indefinite pronoun?', '', ['poncho', 'nobody', 'several'], 0, '<b>Poncho</b> names a thing: a noun.')
  ],
  done: { say: 'I can find indefinite pronouns!', pic: '/pics/core-c45-b2-ch9.webp', alt: 'Dovid watches the drone screen at the trailhead',
    made: 'The ranger\'s notes', home: 'Say three things about your family with everyone, nobody and both.' }
});
