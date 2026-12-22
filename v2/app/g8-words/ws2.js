/* v2/app/g8-words/ws2.js: Level 8 Word Study, Unit 2 (Latin roots grad, gress, sequ, secu). Code WS.G8.U02.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 1.
   New roots: grad and gress mean step or go (gradual: step by step; progress: go forward); sequ and secu mean follow
   (sequence: one follows the next). The hard part: sequ says kw (sequel), secu says ku (consecutive). Scene: P9, the election
   hallway (WS6-2); the scene, its places and the page are in. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 places: [ { x: 20, y: 5, w: 18, h: 12, top: true }, { x: 40, y: 5, w: 18, h: 12, top: true }, { x: 60, y: 5, w: 18, h: 12, top: true }, { x: 80, y: 5, w: 18, h: 12, top: true } ],
 at: { x: 55.3, y: 15, w: 14 },
 grows: { pieces: ['/pics/ws6-cut-poster.webp'], size: 6, n: 12, path: [[6,93],[60,93],0] } },
shufPicks: true,
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
todayPair: true,
id: 'g8-ws2', skill: 'I can spell words with grad, gress, sequ and secu.', builds: 'Unit 1: ten, tain and ver', teams: 'grad|gress|sequ|secu',
say: { gradual: 'grad + u + al: step by step', graduate: 'grad + u + ate', graduation: 'grad + u + a + tion', gradient: 'grad + i + ent: a slope',
 progress: 'pro + gress: go forward', congress: 'con + gress: go together', aggressive: 'ag + gress + ive', regress: 're + gress: go back',
 sequence: 'sequ + ence: kw', sequel: 'sequ + el: kw', consequence: 'con + sequ + ence', subsequent: 'sub + sequ + ent',
 consecutive: 'con + secu + tive: k-yoo', persecute: 'per + secu + te', prosecute: 'pro + secu + te',
 maintain: 'main + tain', verify: 'ver + i + fy', autograph: 'auto + graph', biology: 'bi + ol + o + gy' },
groups: [
 { blank: '^grad', bin: 'grad: step', tap: 'grad', tapSay: 'Tap the words with grad.', words: ['gradual', 'graduate', 'graduation', 'gradient'] },
 { blank: 'gress', bin: 'gress: go', tap: 'gress', tapSay: 'Tap the words with gress.', words: ['progress', 'congress', 'aggressive', 'regress'] },
 { blank: 'sequ', bin: 'sequ: follow (kw)', tap: 'sequ', tapSay: 'Tap the words with sequ.', words: ['sequence', 'sequel', 'consequence', 'subsequent'] },
 { blank: 'secu', bin: 'secu: follow (k-yoo)', tap: 'secu', tapSay: 'Tap the words with secu.', words: ['consecutive', 'persecute', 'prosecute'] }
],
SENT: {
 gradual: 'The path up the hill had a ___ slope, so it was easy.', graduate: 'My brother will ___ from eighth grade in June.', graduation: 'Bubby came to my ___ in June.', gradient: 'A steep road has a big ___.',
 progress: 'The chart shows our ___ in reading.', congress: 'The members of ___ make the laws of the country.', aggressive: 'The ___ dog barked and pulled at its leash.', regress: 'If you stop practicing, your skills may ___.',
 sequence: 'Put the pictures in the right ___: first, next, last.', sequel: 'The second book is a ___ to the first.', consequence: 'Getting wet was the ___ of forgetting an umbrella.', subsequent: 'First came the storm. The ___ flood came a day later.',
 consecutive: 'We won five ___ games in a row.', persecute: 'In Mitzrayim, Paroh chose to ___ Bnei Yisrael.', prosecute: 'The lawyer will ___ the thief in court.'
},
CLUE: { gradual: 'slow, step by step', gradient: 'how steep a slope is', regress: 'to go back to an earlier, weaker point', sequel: 'the next book in a series', subsequent: 'coming after', consecutive: 'one after another, with no break' },
RHY: [ ['less', ['progress', 'regress'], ['grass', 'loss']], ['mute', ['persecute', 'prosecute'], ['secure', 'consecutive']], ['equal', ['sequel', 'prequel'], ['sequence', 'eagle']] ],
warm: [ ['maintain', 'The custodian will maintain the boiler.'], ['verify', 'Call to verify the time.'] ],
review: [ ['autograph', 'The author signed his autograph.'], ['biology', 'In biology we learn about plants.'] ],
heart: [ ['queue', 'We stood in a long queue.'], ['league', 'Our team plays in a league.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Grad, gress, sequ or secu?',
hook: { label: 'Step, go, follow', title: 'Grad and gress mean step or go. Sequ and secu mean follow.', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 pair: [ { text: 'The stairs go up a step at a time: a <b>gradual</b> climb.', pic: '/pics/core-c45-b1-ch3-leaves.webp', alt: 'Leaves on the stairs going up' },
         { text: 'The boys carry the bundles, one by one. They go forward: <b>progress</b>.', pic: '/pics/ws6-sc-bindery.webp', alt: 'Boys carry bundles of newspapers' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">We won five ___ games in a row.</p>', opts: ['consequtive', 'consecutive'], right: 1, n: 'secu',
 why: 'You hear k-yoo: secu. <b>consecutive</b>.', pay: 'consecutive!' },
teach: [
 { label: 'grad', title: 'Watch me spell <em>gradual</em>.', parts: ['grad', 'u', 'al'], notes: ['The root <b>grad</b> means step.', 'Gradual: step by step.'], end: 'grad + u + al: gradual.' },
 { label: 'gress', title: 'Now <em>progress</em>.', parts: ['pro', 'gress'], notes: ['The root <b>gress</b> means go.', 'Pro means forward. Progress: go forward.'], end: 'pro + gress: progress, double s.' },
 { label: 'sequ', title: 'Now <em>sequel</em>.', parts: ['sequ', 'el'], notes: ['The root <b>sequ</b> means follow. You hear kw: write qu.', 'Then <b>el</b>.'], end: 'sequ + el: sequel.' },
 { label: 'secu', title: 'Now <em>consecutive</em>.', parts: ['con', 'secu', 'tive'], notes: ['First <b>con</b>.', 'The root <b>secu</b> means follow too. You hear k-yoo: write cu.'], end: 'con + secu + tive: consecutive.' }
],
reteach: { way: 'Listen for kw or k-yoo', teach: [
 { title: 'kw: <em>sequence</em>.', parts: ['sequ', 'ence'], notes: ['Say it slowly: see, kwence.', 'kw is spelled <b>qu</b>: sequ.'], end: 'kw: sequ.' },
 { title: 'k-yoo: <em>prosecute</em>.', parts: ['pro', 'secu', 'te'], notes: ['Say it slowly: pro, se, kyoot.', 'k-yoo is spelled <b>cu</b>: secu.'], end: 'k-yoo: secu.' } ] },
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">Put the pictures in the right ___.</p>',
 opts: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'sequence' }, { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'secuence' } ], right: 0, c: 'seqence',
 why: 'You hear kw: qu. <b>sequence</b>.', pay: 'Akiva heard kw!', hint: 'Say it: se, kwence.' },
we3: { w: 'aggressive', hint: 'Ag, then gress, then ive.' },
par: { who: 'Yoni', pic: '/pics/ws6-sc-election.webp', alt: 'A school hallway on election day: four blank posters and a ballot box',
 text: 'The school election is next week. Each boy made a poster. Benny’s poster shows his progres on the chess team. He won three consequtive games. His climb to the top was graduel, one win at a time. First we put the speeches in seqence. The subsecuent vote is on Friday. Mr. Gross said the race is not agressive.',
 fix: [['progres', 'progress'], ['consequtive', 'consecutive'], ['graduel', 'gradual'], ['seqence', 'sequence'], ['subsecuent', 'subsequent'], ['agressive', 'aggressive']] },
oops: { say: 'Gavriel spelled sequel as secuel. Why is it wrong?', pic: '/pics/ws6-cast-gavriel.webp', alt: 'Gavriel',
 wrote: 'The second book is a <b>secuel</b>.', opts: ['You hear kw, so write qu.', 'You hear k-yoo, so write secu.', 'You hear kw, so write cw.'], right: 0, n: 'qu',
 why: 'se + quel: <b>sequel</b>.', pay: 'kw is qu!', w: 'sequel' },
done: { say: 'I can spell grad, gress, sequ, secu words!', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box', home: 'Tell the sequence of your morning: first, next, last.' }
});
