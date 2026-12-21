/* v2/app/g8-words/ws11.js: Level 8 Word Study, Unit 11 (words people often misspell). Code WS.G8.U11.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 10.
   Words even grown-ups get wrong, sorted by their hard part: a double letter (accommodate), ie or ei (receive: i before e, except
   after c), or a letter you hardly hear (separate: there is a rat in it). He finds the hard part, then writes it. Scene: P14, the
   letters-to-the-editor wall (WS6-2); the scene, its places and the page are in.
   New rule: Find the hard part, then spell it. Necessary has one c and two s. After c, write ei: receive. Say the quiet letter: sep a rate.
   Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 places: [ { x: 28.6, y: 5, w: 13, h: 12, top: true }, { x: 55.3, y: 5, w: 13, h: 12, top: true }, { x: 82.5, y: 5, w: 13, h: 12, top: true } ],
 at: { x: 55.3, y: 15, w: 14 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[24,94],[76,94],0] } },
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
todayPair: true,
id: 'g8-ws11', skill: 'I can spell words people often misspell.', builds: 'Unit 10: ance and ence', teams: 'ie|ei|cc|mm|ss|rr|tt',
say: { necessary: 'ne + ces + sar + y: one c, two s', accommodate: 'ac + com + mo + date: two c, two m', embarrass: 'em + bar + rass: two r, two s', occasion: 'oc + ca + sion: two c, one s', committee: 'com + mit + tee: two m, two t, two e', recommend: 're + com + mend: one c, two m',
 receive: 're + ceive: e before i after c', believe: 'be + lieve: i before e', weird: 'weird: e before i, a rule breaker', seize: 'seize: e before i, a rule breaker', achieve: 'a + chieve: i before e', ceiling: 'ceil + ing: e before i after c',
 separate: 'sep + a + rate: a rat inside', definitely: 'def + i + nite + ly: finite inside', environment: 'en + vi + ron + ment: n before ment', government: 'gov + ern + ment: govern inside', privilege: 'priv + i + lege: no d',
 importance: 'im + por + tance', patience: 'pa + tience', history: 'his + to + ry', machine: 'ma + chine' },
groups: [
 { blank: '(.)\\1.*$', bin: 'double letter', tap: 'a double letter', tapSay: 'Tap the words with a hard double letter.', words: ['necessary', 'accommodate', 'embarrass', 'occasion', 'committee', 'recommend'] },
 { blank: '[ie][ie].*$', bin: 'ie or ei', tap: 'ie or ei', tapSay: 'Tap the words with ie or ei.', words: ['receive', 'believe', 'weird', 'seize', 'achieve', 'ceiling'] },
 { blank: '(?:a(?=rate$)|ite(?=ly$)|n(?=ment$)|i(?=lege$)).*$', bin: 'quiet letter', tap: 'a quiet letter', tapSay: 'Tap the words with a quiet letter.', words: ['separate', 'definitely', 'environment', 'government', 'privilege'] }
],
SENT: {
 necessary: 'A warm coat is ___ in the snow.', accommodate: 'The hall can ___ two hundred guests.', embarrass: 'Please do not ___ him in front of the class.', occasion: 'A bar mitzvah is a happy ___.', committee: 'The ___ planned the school dinner.', recommend: 'I ___ this book; it is great.',
 receive: 'Did you ___ my letter?', believe: 'I ___ you; you always tell the truth.', weird: 'The old house made a ___ sound at night.', seize: 'The goalie jumped to ___ the ball.', achieve: 'If you work hard, you will ___ your goal.', ceiling: 'A lamp hung from the ___.',
 separate: 'Please ___ the white socks from the dark ones.', definitely: 'I will ___ come; you can count on me.', environment: 'Do not litter; keep the ___ clean.', government: 'The ___ makes the laws of the country.', privilege: 'It is a ___ to learn Torah.'
},
CLUE: { accommodate: 'to have room for', committee: 'a small group that plans something', seize: 'to grab fast', separate: 'to keep apart', privilege: 'a special right', environment: 'the world around us: air, land, water' },
RHY: [ ['leave', ['believe', 'achieve'], ['live', 'belief']], ['feeling', ['ceiling', 'healing'], ['felling', 'cell']] ],
warm: [ ['importance', 'Rebbi spoke about the importance of the truth.'], ['patience', 'Waiting in line takes patience.'] ],
review: [ ['history', 'In history class we learn about long ago.'], ['machine', 'The washing machine is loud.'] ],
heart: [ ['conscience', 'His conscience told him to return the money.'], ['February', 'Purim is sometimes in February.'] ],
sortSay: 'Sort by the hard part.', sortHint: 'Tap 🔊. A double letter, ie or ei, or a letter you hardly hear?',
hook: { label: 'Often misspelled', title: 'Find the hard part.', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 pair: [ { text: 'A boy checks his letter for words like <b>necessary</b>.', pic: '/pics/lang-gram-thank-you-letter.webp', alt: 'A boy at a wooden desk by a window rereads his letter' },
         { text: 'Did you <b>receive</b> my letter? E before i after c.', pic: '/pics/fanned-white-envelopes.webp', alt: 'A row of plain white envelopes spread out on a table' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Please ___ the white socks from the dark ones.</p>', opts: ['seperate', 'separate'], right: 1, n: 'a',
 why: 'There is a rat in separate: sep + a + rate. <b>separate</b>.', pay: 'separate!' },
teach: [
 { label: 'double', title: 'Watch me spell <em>necessary</em>.', parts: ['ne', 'ces', 'sar', 'y'], notes: ['The hard part: one c, two s.', 'Say it slowly: ne, ces, sar, y.'], end: 'ne + ces + sar + y: necessary.', we: { w: 'accommodate', hint: 'Two c, two m: ac, com, mo, date.' } },
 { label: 'ie, ei', title: 'Now <em>receive</em>.', parts: ['re', 'ceive'], notes: ['The hard part: ie or ei?', 'After c, write <b>ei</b>.'], end: 're + ceive: receive.', we: { w: 'ceiling', hint: 'After c, write ei: ceil, ing.' } },
 { label: 'quiet', title: 'Now <em>separate</em>.', parts: ['sep', 'a', 'rate'], notes: ['The hard part: the a you hardly hear.', 'There is <b>a rat</b> in separate.'], end: 'sep + a + rate: separate.', we: { w: 'definitely', hint: 'Finite is inside: def, i, nite, ly.' } }
],
reteach: { way: 'Find the hard part, then write it twice', teach: [
 { title: 'The hard part of <em>occasion</em>.', parts: ['oc', 'ca', 'sion'], notes: ['Two c, one s.', 'Say it: oc, ca, sion. Write it twice.'], end: 'oc + ca + sion.' },
 { title: 'The hard part of <em>definitely</em>.', parts: ['def', 'i', 'nite', 'ly'], notes: ['Inside is <b>finite</b>: it ends in ite.', 'Def + i + nite + ly. Write it twice.'], end: 'definite + ly.' } ] },
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">I ___ you; you always tell the truth.</p>',
 opts: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'believe' }, { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'beleive' } ], right: 0, c: 'beleve',
 why: 'No c before it: i before e. <b>believe</b>.', pay: 'Benny wrote ie!', hint: 'I before e, except after c.' },
we3: { w: 'accommodate', hint: 'Two c, two m: ac, com, mo, date.' },
par: { who: 'Yoni', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 text: 'Dear Editor, I recieved your paper today. I beleive it is the best one yet. The new sports page is definately good. The comittee did great work. Please print a seperate page for jokes. It is not neccessary, but it would be fun. From a happy reader.',
 fix: [['recieved', 'received'], ['beleive', 'believe'], ['definately', 'definitely'], ['comittee', 'committee'], ['seperate', 'separate'], ['neccessary', 'necessary']] },
oops: { say: 'Gavriel spelled embarrass as embarass. Why is it wrong?', pic: '/pics/ws6-cast-gavriel.webp', alt: 'Gavriel',
 wrote: 'Please do not <b>embarass</b> him.', opts: ['The hard part: two r and two s.', 'It needs two r’s and one s.', 'It needs one r and one s.'], right: 0, n: 'rr',
 why: 'em + bar + rass: <b>embarrass</b>.', pay: 'Two r, two s!', w: 'embarrass' },
done: { say: 'I can spell words people often misspell!', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box', home: 'Write a short letter. Use necessary and receive.' }
});
