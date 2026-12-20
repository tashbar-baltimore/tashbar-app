/* v2/app/g7-words/ws2.js: Level 7 Word Study, Unit 2 (Latin cede, ceed, cess: go). Code WS.G7.U02.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 1 (spir, flect and fract).
   New rule: cede, ceed and cess mean go. Only three words end in ceed: exceed, proceed, succeed. Most end in cede (precede, recede).
   The thing word uses cess: succeed, success; proceed, process.
   The sort hides the ending: pro? can be proceed or process, so he must hear it. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 places: [ { x: 36, y: 5, w: 12, h: 12, top: true }, { x: 48, y: 5, w: 12, h: 12, top: true }, { x: 60, y: 5, w: 12, h: 12, top: true } ],
 at: { x: 45, y: 25, w: 34 },
 grows: { pieces: ['/pics/ws6-cut-score.webp'], size: 6, n: 12, path: [[22,60],[78,60],0] } },
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g7-ws2', skill: 'I can spell words with cede, ceed and cess.', builds: 'Unit 1: spir, flect and fract', teams: 'cede|ceed|cess',
say: { precede: 'pre + cede', recede: 're + cede', concede: 'con + cede', secede: 'se + cede',
 exceed: 'ex + ceed', proceed: 'pro + ceed', succeed: 'suc + ceed',
 process: 'pro + cess', success: 'suc + cess', access: 'ac + cess', recess: 're + cess', excess: 'ex + cess',
 forgotten: 'for + got + t + en', admitted: 'ad + mit + t + ed', reflect: 're + flect', fragile: 'frag + ile' },
groups: [
 { blank: 'cede$', bin: 'cede', tap: 'cede', tapSay: 'Tap the words that end in cede.', words: ['precede', 'recede', 'concede', 'secede'] },
 { blank: 'ceed$', bin: 'ceed (only 3)', tap: 'ceed', tapSay: 'Tap the three ceed words.', words: ['exceed', 'proceed', 'succeed'] },
 { blank: 'cess$', bin: 'cess', tap: 'cess', tapSay: 'Tap the words that end in cess.', words: ['process', 'success', 'access', 'recess', 'excess'] }
],
SENT: {
 precede: 'A short talk will ___ the game.', recede: 'The water will ___ when the tide goes out.', concede: 'The losing team had to ___ the game.', secede: 'Some states tried to ___ from the country.',
 exceed: 'Do not ___ the speed limit.', proceed: 'Please ___ to the next room.', succeed: 'If you practice, you will ___.',
 process: 'Baking bread is a long ___.', success: 'The siyum was a big ___.', access: 'You need a key to get ___ to the room.', recess: 'We play ball at ___.', excess: 'Wipe off the ___ glue.'
},
CLUE: { recede: 'to move back, like the tide', exceed: 'to go past a limit', secede: 'to break away from a country', access: 'a way to get in', recess: 'a break from class', concede: 'to admit that you lost' },
RHY: [ ['need', ['succeed', 'proceed'], ['nod', 'success']], ['dress', ['success', 'excess'], ['dish', 'recede']], ['seed', ['exceed', 'precede'], ['said', 'access']] ],
warm: [ ['forgotten', 'I have forgotten my lunch.'], ['admitted', 'He admitted that he broke the cup.'] ],
review: [ ['reflect', 'A mirror can reflect light.'], ['fragile', 'Eggs are fragile.'] ],
heart: [ ['guarantee', 'The toaster has a guarantee.'], ['raspberry', 'I picked a ripe raspberry.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Is it one of the three ceed words?',
hook: { label: 'Go', title: 'Cede, ceed or cess?', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 pair: [ { text: 'The camels <b>proceed</b> across the sand.', pic: '/pics/camel-caravan-desert.webp', alt: 'A long line of camels with riders and loads walking across the desert sand' },
         { text: 'The chick hatched. What a <b>success</b>!', pic: '/pics/chick-hatching-egg.webp', alt: 'A baby chick coming out of a brown egg' } ],
 point: 'Cede, ceed and cess mean go. Only three words end in ceed.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Do not ___ the speed limit.</p>', opts: ['excede', 'exceed'], right: 1, n: 'exceed',
 why: 'Exceed is one of the three ceed words. <b>exceed</b>.', pay: 'exceed!' },
teach: [
 { label: 'cede', title: 'Watch me spell <em>precede</em>.', parts: ['pre', 'cede'], notes: ['Prefix: <b>pre</b>, before.', 'Root: <b>cede</b>, go.'], end: 'pre + cede: precede. Go before.' },
 { label: 'ceed', title: 'Now <em>succeed</em>.', parts: ['suc', 'ceed'], notes: ['Only three words end in <b>ceed</b>.', 'Exceed, proceed, succeed.'], end: 'suc + ceed: succeed.' },
 { label: 'cess', title: 'Now <em>success</em>.', parts: ['suc', 'cess'], notes: ['The name of the thing uses <b>cess</b>.', 'Succeed, success.'], end: 'suc + cess: success.' }
],
who: { kind: 'who', say: 'How do you spell "recede"? Who’s right?', show: '<p class="spsent">The water will ___ when the tide goes out.</p>',
 opts: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'recede' }, { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'receed' } ], right: 0, c: 'recead',
 why: 'Only exceed, proceed and succeed use ceed. <b>recede</b>.', pay: 'Eli knew the three!', hint: 'Is it one of the three ceed words?' },
we3: { w: 'proceed', hint: 'It is pro, then ceed.' },
par: { who: 'Pinny', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 text: 'We watched a chick hatch. The proces was slow. First the shell had a crack. Then the chick tried to succede. One crack had to preceed the next. At last it got axess to the air. What a sucess! We waited for resess to tell our friends.',
 fix: [['proces', 'process'], ['succede', 'succeed'], ['preceed', 'precede'], ['axess', 'access'], ['sucess', 'success'], ['resess', 'recess']] },
oops: { say: 'Akiva spelled proceed as procede. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'Please <b>procede</b> to the next room.', opts: ['Proceed is one of the three ceed words.', 'Proceed starts with b.', 'Proceed ends in ss.'], right: 0, n: 'e',
 why: 'pro + ceed: <b>proceed</b>.', pay: 'One of the three!', w: 'proceed' },
done: { say: 'I can spell cede, ceed and cess words!', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards', home: 'Spell the three ceed words: exceed, proceed, succeed.' }
});
