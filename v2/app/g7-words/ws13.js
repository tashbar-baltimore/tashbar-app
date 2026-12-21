/* v2/app/g7-words/ws13.js: Level 7 Word Study, Unit 13 (the prefix ad changes: acc, app, att). Code WS.G7.U13.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 12 (tion, sion, cian).
   New rule: the prefix ad (to, toward) changes its d to match the next letter, so that letter doubles:
   ad + count = account, ad + pear = appear, ad + tach = attach. The sort hides the doubled pair; he hears the sound after a
   and writes it twice. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 places: [ { x: 55, y: 5, w: 16, h: 12, top: true }, { x: 73, y: 5, w: 16, h: 12, top: true }, { x: 90, y: 5, w: 16, h: 12, top: true } ],
 at: { x: 48, y: 85, w: 36 },
 grows: { pieces: ['/pics/ws6-cut-type.webp'], size: 6, n: 12, path: [[30,60],[70,60],0] } },
cast: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp' } ],
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws13', skill: 'I can spell words where ad becomes acc, app, att.', builds: 'Unit 12: tion, sion and cian', teams: 'cc|pp|tt',
say: { account: 'ac + count: double c', accurate: 'ac + cu + rate: double c', accompany: 'ac + com + pa + ny: double c', accuse: 'ac + cuse: double c',
 appear: 'ap + pear: double p', approve: 'ap + prove: double p', applause: 'ap + plause: double p', appoint: 'ap + point: double p',
 attach: 'at + tach: double t', attempt: 'at + tempt: double t', attract: 'at + tract: double t', attend: 'at + tend: double t',
 musician: 'mu + si + cian: a person', vision: 'vi + sion: zhun', breathless: 'breath + less', advise: 'ad · vise: an action' },
groups: [
 { blank: '(?<=^a)cc', bin: 'acc', tap: 'acc', tapSay: 'Tap the words that start with acc.', words: ['account', 'accurate', 'accompany', 'accuse'] },
 { blank: '(?<=^a)pp', bin: 'app', tap: 'app', tapSay: 'Tap the words that start with app.', words: ['appear', 'approve', 'applause', 'appoint'] },
 { blank: '(?<=^a)tt', bin: 'att', tap: 'att', tapSay: 'Tap the words that start with att.', words: ['attach', 'attempt', 'attract', 'attend'] }
],
SENT: {
 account: 'Abba opened a bank ___.', accurate: 'His count was ___: not one mistake.', accompany: 'I will ___ Zeidy to shul.', accuse: 'Do not ___ him without proof.',
 appear: 'The stars ___ at night.', approve: 'Abba signed the form, so he did ___ of the trip.', applause: 'The crowd gave loud ___.', appoint: 'The rav will ___ Moshe to be the new gabbai.',
 attach: 'Please ___ the picture to the letter.', attempt: 'He will ___ to climb the rope.', attract: 'Flowers ___ bees.', attend: 'All the boys will ___ the siyum.'
},
CLUE: { accurate: 'exactly right', accompany: 'to go along with someone', applause: 'clapping', attract: 'to pull toward', appoint: 'to choose someone for a job', attempt: 'to try' },
RHY: [ ['count', ['account', 'amount'], ['accent', 'county']], ['peer', ['appear', 'cheer'], ['apple', 'pear']], ['pact', ['attract', 'fact'], ['attach', 'pack']] ],
warm: [ ['musician', 'The musician played the piano.'], ['vision', 'Glasses help his vision.'] ],
review: [ ['advise', 'I advise you to wear a coat.'], ['breathless', 'After the race, he was breathless.'] ],
heart: [ ['guarantee', 'The watch has a guarantee.'], ['yacht', 'A yacht sailed by.'] ],
sortSay: 'Sort by the doubled letter.', sortHint: 'Tap 🔊. After a, which sound do you hear?',
hook: { label: 'The prefix ad', title: 'Ad + count = account. The d turns into the next letter.', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 pair: [ { text: 'The boys <b>appear</b> on the stage.', pic: '/pics/read-flu-chanukah-play-rehearsal.webp', alt: 'Boys act a play on a stage while their rebbe watches' },
         { text: 'Flowers <b>attract</b> bees.', pic: '/pics/bees-on-flower-pollen.webp', alt: 'Two honey bees on a white flower with a yellow middle' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The crowd gave loud ___.</p>', opts: ['aplause', 'applause'], right: 1, n: 'pp',
 why: 'Ad + plause: the d turns to p. <b>applause</b>.', pay: 'applause!' },
teach: [
 { label: 'acc', title: 'Watch me spell <em>account</em>.', parts: ['ac', 'count'], notes: ['Ad + count.', 'The d turns into c: <b>ac</b>.'], end: 'ac + count: account, double c.' },
 { label: 'app', title: 'Now <em>appear</em>.', parts: ['ap', 'pear'], notes: ['Ad + pear.', 'The d turns into p: <b>ap</b>.'], end: 'ap + pear: appear, double p.' },
 { label: 'att', title: 'Now <em>attach</em>.', parts: ['at', 'tach'], notes: ['Ad + tach.', 'The d turns into t: <b>at</b>.'], end: 'at + tach: attach, double t.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">He will ___ to climb the rope.</p>',
 opts: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'attempt' }, { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'atempt' } ], right: 0, c: 'atemt',
 why: 'Ad + tempt: double t. <b>attempt</b>.', pay: 'Akiva doubled the t!', hint: 'Ad + tempt.' },
we3: { w: 'accompany', hint: 'Ac, then company.' },
par: { who: 'Aharon', pic: '/pics/grand-piano-on-stage.webp', alt: 'A shiny black grand piano and its bench alone on a lit stage',
 text: 'My brother played the piano at the concert. Many people came to atend. I came to acompany my Zeidy. My brother had to apear on the stage alone. His notes were very acurate. The crowd gave loud aplause. He will atempt a harder song next year.',
 fix: [['atend', 'attend'], ['acompany', 'accompany'], ['apear', 'appear'], ['acurate', 'accurate'], ['aplause', 'applause'], ['atempt', 'attempt']] },
oops: { say: 'Yoni spelled approve as aprove. Why is it wrong?', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni',
 wrote: 'Did the rebbe <b>aprove</b> the trip?', opts: ['Ad + prove: the d turns to p, so p doubles.', 'Ad + prove: keep the d: adprove.', 'Ap has one p, so aprove.'], right: 0, n: 'p',
 why: 'ap + prove: <b>approve</b>.', pay: 'Double p!', w: 'approve' },
done: { say: 'I can spell acc, app and att words!', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall', home: 'Find two words that start with app. Spell them.' }
});
