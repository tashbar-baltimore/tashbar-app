/* v2/app/grammar/g5-39.js: Grammar Level 5, Lesson 39: Subject pronoun-verb contractions (GRAM.L05.33). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 49. Our own sentences (her rule).
   Story: Book B2, lost on Ridge Trail: the boys make the sign for the bunk door when they come home.
   The rules taught (each checked against words that could break them):
   - A contraction joins a pronoun and a verb into one short word. The apostrophe takes the place of the missing letters.
   - I'm (I am); he's, it's (he is, it is); we're, they're, you're (we are, they are, you are); I've, we've, they've, you've
     (have); I'll, he'll, we'll, they'll (will).
   Break cases kept out: 's for has (he's been: two meanings), 'd (had or would); its or it's, their or they're, your or you're as
   a choice (Lesson 44 teaches the words that sound alike); she's (words only); won't, can't (not a pronoun).
   Two-right test: every build's decoy is the same word with no apostrophe or in the wrong place; every "what does it mean" has one
   long form; every choice put in; tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Tzvi Hirsch in the check (plan in grammar-3L4-G5A-PLAN.md).
   Builds on: Level 5, Lesson 38: pronoun-verb agreement. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var MEAN = 'What does it mean?', SPELL = 'Which one is spelled right?', TAPC = 'Tap the short form.', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-39', code: 'GRAM.L05.33', shufPicks: true,
  skill: 'I can write pronoun-verb contractions.',
  builds: 'Level 5, Lesson 38: pronoun-verb agreement',
  game: { game: 'switch-yard', skill: 'GRAM.L05.33' },
  photos: [['/pics/core-c45-b2-ch1.webp', 'The bunk on Ridge Trail while Avrumi points at an anvil cloud'], ['/pics/core-c45-b2-ch7.webp', 'A search drone flies over the white stone arrow']],
  hook: { label: 'Shorter', title: '<em>We are</em> or <em>We\'re</em>?',
    pic: '/pics/core-c45-b2-ch7.webp', alt: 'A search drone flies over the white stone arrow',
    pair: [{ text: 'We are here!' }, { text: '<b>We\'re</b> here!' }], point: 'Two words become one. The apostrophe takes the place of the missing a.',
    lines: ['We are here!', 'We\'re here!'] },
  hookb: P(MEAN, S('They\'re safe.'), ['They are safe.', 'They were safe.', 'They will be safe.'], 0, '<b>They\'re</b> = they are.', { pay: 'They are!' }),
  warm: [
    P('Which verb fits?', S('He ___ up the slope.'), ['climbs', 'climb', 'climbing'], 0, 'He: add -s. <b>climbs</b>.'),
    P('Which verb fits?', S('We ___ glad to be home.'), ['are', 'is', 'am'], 0, 'We: <b>are</b>.')
  ],
  teach: [
    { label: 'am, is, are', title: 'Two words, one short word', text: 'I\'m cold, and we\'re wet.',
      steps: [['<b>I\'m</b> = I am. The \' takes the place of the a.', [0], 'hA'], ['<b>we\'re</b> = we are. The \' takes the place of the a.', [4], 'hB']],
      end: 'He\'s = he is. It\'s = it is. They\'re = they are. You\'re = you are.' },
    { label: 'have and will', title: 'Have and will', text: 'We\'ve walked far, and we\'ll rest.',
      steps: [['<b>We\'ve</b> = we have. The \' takes the place of ha.', [0], 'hA'], ['<b>we\'ll</b> = we will. The \' takes the place of wi.', [5], 'hB']],
      end: 'I\'ve, they\'ve, you\'ve. I\'ll, he\'ll, they\'ll.' },
    { label: 'where it goes', title: 'Where the apostrophe goes', text: 'They\'re here.',
      steps: [['The \' goes just where the letters were taken out.', [0], 'hA']],
      end: 'They + are, take out the a: they\'re.' }
  ],
  we: [
    T('They\'re waiting at the trailhead.', ['They\'re'], TAPC, '<b>They\'re</b> = they are.', { hint: 'Look for the apostrophe.' }),
    So('What is the missing word?', ['is', 'are', 'will'], [['he\'s', 0], ['it\'s', 0], ['we\'re', 1], ['they\'re', 1], ['we\'ll', 2], ['they\'ll', 2]], 'Is: <b>he\'s, it\'s</b>. Are: <b>we\'re, they\'re</b>. Will: <b>we\'ll, they\'ll</b>.', { hint: 'Say the two long words.' }),
    B('We\'re almost home.', 'We are: use a short form. Build it.', '<b>We\'re</b> = we are.', ['were'], { show: S('We are almost home.'), hint: 'Where do the missing letters go?' }),
    W('Who is right?', 'Which one is spelled right?', ['Avrumi', 'I\'ve<br>The \' takes the place of ha.'], ['Yehuda', 'Iv\'e<br>The \' goes before the e.'], 0, '<b>I\'ve</b> = I have.', { c: ['Binyamin', 'Ive<br>No apostrophe needed.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: what does it mean?', 'Level 2: spell it', 'Level 3: build it'],
  L1: [
    P(MEAN, S('I\'m hungry.'), ['I am hungry.', 'I was hungry.', 'I will be hungry.'], 0, '<b>I\'m</b> = I am.'),
    P(MEAN, S('He\'s on the trail.'), ['He is on the trail.', 'He was on the trail.', 'He will be on the trail.'], 0, '<b>He\'s</b> = he is.'),
    P(MEAN, S('We\'ll find the way.'), ['We will find the way.', 'We were finding the way.', 'We are the way.'], 0, '<b>We\'ll</b> = we will.'),
    T('I think you\'re right.', ['you\'re'], TAPC, '<b>you\'re</b> = you are.'),
    P(MEAN, S('They\'ve seen the drone.'), ['They have seen the drone.', 'They are the drone.', 'They will see the drone.'], 0, '<b>They\'ve</b> = they have.'),
    P(MEAN, S('It\'s getting dark.'), ['It is getting dark.', 'It was getting dark.', 'It will get dark.'], 0, '<b>It\'s</b> = it is.'),
    So('What is the missing word?', ['am', 'is', 'will'], [['I\'m', 0], ['he\'s', 1], ['it\'s', 1], ['we\'ll', 2], ['you\'ll', 2], ['I\'ll', 2]], 'Am: <b>I\'m</b>. Is: <b>he\'s, it\'s</b>. Will: <b>we\'ll, you\'ll, I\'ll</b>.', { hint: 'Say it the long way. Which word came back?' }),
    T('We\'re sure they\'ve found the cap.', ['We\'re', 'they\'ve'], 'Tap the 2 short forms.', '<b>We\'re</b> = we are. <b>They\'ve</b> = they have.', { mark: 'find', hint: 'A short form has an apostrophe.' })
  ],
  L2: [
    P(SPELL, '', ['they\'ll', 'theyll', 'the\'yll'], 0, 'They will: the \' takes the place of wi.'),
    P(SPELL, '', ['you\'re', 'your\'e', 'youre'], 0, 'You are: the \' takes the place of a.'),
    P(SPELL, '', ['we\'ve', 'wev\'e', 'weve'], 0, 'We have: the \' takes the place of ha.'),
    P(SPELL, '', ['he\'ll', 'hel\'l', 'h\'ell'], 0, 'He will: the \' takes the place of wi.'),
    So('What is the missing word?', ['am', 'have', 'will'], [['I\'m', 0], ['I\'ve', 1], ['they\'ve', 1], ['I\'ll', 2], ['he\'ll', 2], ['you\'ll', 2]], 'Am: <b>I\'m</b>. Have: <b>I\'ve, they\'ve</b>. Will: <b>I\'ll, he\'ll, you\'ll</b>.'),
    T('Avrumi says we\'ve walked ten miles.', ['we\'ve'], TAPC, '<b>we\'ve</b> = we have.'),
    T('Avrumi says hes sure well find it.', ['hes', 'well'], 'Tap the 2 short forms missing the apostrophe.', '<b>he\'s</b> = he is. <b>we\'ll</b> = we will.', { mark: 'fix', hint: 'Say each word the long way. Does it make sense?' })
  ],
  L3: [
    B('I\'m ready for bed.', 'I am: use a short form. Build it.', '<b>I\'m</b> = I am.', ['im'], { show: S('I am ready for bed.') }),
    B('They\'ll bring the dog.', 'They will: use a short form. Build it.', '<b>They\'ll</b> = they will.', ['theyll'], { show: S('They will bring the dog.') }),
    B('He\'s a kind ranger.', 'He is: use a short form. Build it.', '<b>He\'s</b> = he is.', ['hes'], { show: S('He is a kind ranger.') }),
    B('You\'ve been very brave.', 'You have: use a short form. Build it.', '<b>You\'ve</b> = you have.', ['youve'], { show: S('You have been very brave.') })
  ],
  big: { label: 'Make the bunk door sign', pic: '/pics/core-c45-b2-ch1.webp', alt: 'The bunk on Ridge Trail while Avrumi points at an anvil cloud',
    lines: ['<b>The sign for the bunk door, too long:</b>', 'We are back safe. They are at the ranger station. I will bring the map. You have been brave.'],
    steps: [
      B('We\'re back safe.', 'We are: use a short form. Build it.', '<b>We\'re</b> = we are.', ['were'], { from: 'We are back safe.', to: 'We\'re back safe.', pay: 'On the sign!' }),
      B('They\'re at the ranger station.', 'They are: use a short form. Build it.', '<b>They\'re</b> = they are.', ['theyre'], { from: 'They are at the ranger station.', to: 'They\'re at the ranger station.' }),
      B('I\'ll bring the map.', 'I will: use a short form. Build it.', '<b>I\'ll</b> = I will.', ['ill'], { from: 'I will bring the map.', to: 'I\'ll bring the map.' }),
      B('You\'ve been brave.', 'You have: use a short form. Build it.', '<b>You\'ve</b> = you have.', ['youve'], { from: 'You have been brave.', to: 'You\'ve been brave.' }),
      W('Who is right?', 'Which one means <b>he is</b>?', ['Avrumi', 'he\'ll<br>It has an apostrophe.'], ['Yehuda', 'he\'s<br>The \'s stands for is.'], 1, '<b>He\'s</b> = he is.', { c: ['Tzvi Hirsch', 'hes<br>No apostrophe needed.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Were going home now.</b>',
    opts: ['It means we are: we\'re needs an apostrophe.', 'Home needs a capital letter.', 'Nothing. It is right.'], right: 0,
    why: 'We are: <b>We\'re going home now.</b>', pay: 'We\'re!',
    fix: B('We\'re going home now.', FIX, '<b>We\'re</b> = we are.', ['were']) },
  mixed: [
    P('Which verb fits?', S('Nobody ___ the way.'), ['knows', 'know', 'knowing'], 0, 'Nobody is one: <b>knows</b>.'),
    T('Everyone cheered for Scout.', ['Everyone'], 'Tap the indefinite pronoun.', 'It does not name who: <b>Everyone</b>.'),
    P('Which word fits?', S('The ranger helped Avrumi and ___.'), ['me', 'I', 'mine'], 0, 'Take Avrumi out: helped <b>me</b>.'),
    P('Where does the new line start?', S('Avrumi asked, “Are we home?” Dovid said, “Yes!”'), ['before Dovid', 'before home', 'before Yes'], 0, 'A new speaker: a new line.')
  ],
  check: [
    P(MEAN, S('We\'re on the trail.'), ['We are on the trail.', 'We were on the trail.', 'We will be on the trail.'], 0, '<b>We\'re</b> = we are.'),
    P(SPELL, '', ['I\'ll', 'Il\'l', 'Ill'], 0, 'I will: the \' takes the place of wi.'),
    T('He says they\'ll come soon.', ['they\'ll'], TAPC, '<b>they\'ll</b> = they will.'),
    B('It\'s very cold.', 'It is: use a short form. Build it.', '<b>It\'s</b> = it is.', ['its\''], { show: S('It is very cold.') }),
    P(MEAN, S('I\'ve lost my cap.'), ['I have lost my cap.', 'I am lost.', 'I will lose my cap.'], 0, '<b>I\'ve</b> = I have.'),
    W('Who is right?', '<b>Theyre at the trailhead.</b> What is missing?', ['Binyamin', 'A comma after Theyre.'], ['Tzvi Hirsch', 'An apostrophe: They\'re.'], 1, 'They are: <b>They\'re at the trailhead.</b>', { c: ['Yehuda', 'A capital on trailhead.'] }),
    P(SPELL, '', ['we\'ll', 'wel\'l', 'well'], 0, 'We will: the \' takes the place of wi.'),
    B('You\'re a good friend.', 'You are: use a short form. Build it.', '<b>You\'re</b> = you are.', ['youre'], { show: S('You are a good friend.') }),
    So('What is the missing word?', ['is', 'are', 'have'], [['it\'s', 0], ['he\'s', 0], ['you\'re', 1], ['we\'re', 1], ['we\'ve', 2], ['they\'ve', 2]], 'Is: <b>it\'s, he\'s</b>. Are: <b>you\'re, we\'re</b>. Have: <b>we\'ve, they\'ve</b>.'),
    P(MEAN, S('He\'ll call the ranger.'), ['He will call the ranger.', 'He is the ranger.', 'He has called the ranger.'], 0, '<b>He\'ll</b> = he will.')
  ],
  done: { say: 'I can write pronoun-verb contractions!', pic: '/pics/core-c45-b2-ch7.webp', alt: 'A search drone flies over the white stone arrow',
    made: 'The bunk door sign', home: 'Say three short forms at dinner: I\'m, we\'re and they\'ll.' }
});
