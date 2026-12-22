/* v2/app/g7-words/ws3.js: Level 7 Word Study, Unit 3 (Latin voc, voke: call; cap, cept: take). Code WS.G7.U03.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 2 (cede, ceed and cess).
   New roots: voc and voke mean call (vocal, provoke); cap means take or hold (capture, capacity); cept means take (accept, intercept).
   The sort hides the root: he hears re? (revoke or receptive) and picks the root. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-election.webp', alt: 'A school hallway on election day: four blank posters and a ballot box',
 places: [ { x: 57, y: 5, w: 14, h: 12, top: true }, { x: 72, y: 5, w: 14, h: 12, top: true }, { x: 88, y: 5, w: 14, h: 12, top: true } ],
 at: { x: 66, y: 84, w: 16 },
 grows: { pieces: ['/pics/ws6-cut-poster.webp'], size: 6, n: 12, path: [[6,93],[60,93],0] } },
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws3', skill: 'I can spell words with voc, cap and cept.', builds: 'Unit 2: cede, ceed and cess', teams: 'voc|voke|cap|cept',
say: { vocal: 'voc + al', vocabulary: 'voc + ab + u + lar + y', advocate: 'ad + voc + ate', provoke: 'pro + voke', revoke: 're + voke',
 capture: 'cap + ture', capable: 'cap + able', capacity: 'cap + a + ci + ty', captive: 'cap + tive',
 accept: 'ac + cept', except: 'ex + cept', concept: 'con + cept', intercept: 'in + ter + cept', receptive: 're + cept + ive',
 flexible: 'flex + i + ble', fraction: 'fract + ion', success: 'suc + cess', exceed: 'ex + ceed' },
groups: [
 { blank: 'voke|voc', bin: 'voc, voke: call', tap: 'voc, voke (call)', tapSay: 'Tap the words with voc or voke.', words: ['vocal', 'vocabulary', 'advocate', 'provoke', 'revoke'] },
 { blank: 'cap', bin: 'cap: take', tap: 'cap (take)', tapSay: 'Tap the words with cap.', words: ['capture', 'capable', 'capacity', 'captive'] },
 { blank: 'cept', bin: 'cept: take', tap: 'cept (take)', tapSay: 'Tap the words with cept.', words: ['accept', 'except', 'concept', 'intercept', 'receptive'] }
],
SENT: {
 vocal: 'You speak with your ___ cords.', vocabulary: 'Reading builds your ___.', advocate: 'A lawyer is an ___ for the person he helps.', provoke: 'Do not ___ the angry dog.', revoke: 'They may ___ his library card.',
 capture: 'The bear tried to ___ a fish.', capable: 'He is ___ of doing hard math.', capacity: 'The bus has a ___ of forty seats.', captive: 'The bird was kept ___ in a cage.',
 accept: 'Please ___ this gift.', except: 'Everyone came ___ Moshe.', concept: 'Fractions are a hard ___ to learn.', intercept: 'He jumped up to ___ the pass.', receptive: 'The class was ___ to the new idea.'
},
CLUE: { capacity: 'how much something can hold', revoke: 'to take back a right', vocabulary: 'all the words you know', intercept: 'to stop a pass before it arrives', captive: 'kept and not free', concept: 'an idea' },
RHY: [ ['nap', ['cap', 'map'], ['nip', 'cape']], ['joke', ['provoke', 'revoke'], ['job', 'vocal']], ['slept', ['accept', 'except'], ['sleep', 'capture']] ],
warm: [ ['success', 'The siyum was a big success.'], ['exceed', 'Do not exceed the speed limit.'] ],
review: [ ['flexible', 'A rubber band is flexible.'], ['fraction', 'One half is a fraction.'] ],
heart: [ ['sword', 'The old sword hung on the wall.'], ['doubt', 'I have no doubt that you can do it.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Is it voc, cap or cept?',
hook: { label: 'Call and take', title: 'Voc, cap or cept?', pic: '/pics/ws6-sc-election.webp', alt: 'A school hallway on election day: four blank posters and a ballot box',
 pair: [ { text: 'The bear can <b>capture</b> a fish.', pic: '/pics/brown-bear-catching-fish.webp', alt: 'A brown bear standing in a waterfall with a fish in its mouth' },
         { text: 'Benny thinks of a new <b>vocabulary</b> word.', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny holds his book and thinks' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Please ___ this gift.</p>', opts: ['acsept', 'accept'], right: 1, n: 'accept',
 why: 'ac + cept: cept means take. <b>accept</b>.', pay: 'accept!' },
teach: [
 { label: 'voke', title: 'Watch me spell <em>provoke</em>.', parts: ['pro', 'voke'], notes: ['Prefix: <b>pro</b>, forward.', 'Root: <b>voke</b>, call.'], end: 'pro + voke: provoke.', we: { w: 'revoke', hint: 'Re, then voke, like provoke.' } },
 { label: 'cap', title: 'Now <em>capable</em>.', parts: ['cap', 'able'], notes: ['Root: <b>cap</b>, take or hold.', 'Then <b>able</b>.'], end: 'cap + able: capable.' },
 { label: 'cept', title: 'Now <em>intercept</em>.', parts: ['inter', 'cept'], notes: ['Prefix: <b>inter</b>, between.', 'Root: <b>cept</b>, take.'], end: 'inter + cept: intercept. Take it in between.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">Fractions are a hard ___ to learn.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'consept' }, { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'concept' } ], right: 1, c: 'concipt',
 why: 'con + cept: cept means take. <b>concept</b>.', pay: 'Akiva used cept!', hint: 'The root is cept.' },
we3: { w: 'advocate', hint: 'It is ad, then voc, then ate.' },
par: { who: 'Beni', pic: '/pics/brown-bear-catching-fish.webp', alt: 'A brown bear standing in a waterfall with a fish in its mouth',
 text: 'We read about bears in science. A bear is capible of catching fish. It can captur one with its mouth. Its belly has a big capasity. We learned new vocabulery words. Now I acsept that bears are smart. Everyone liked it exsept my little brother.',
 fix: [['capible', 'capable'], ['captur', 'capture'], ['capasity', 'capacity'], ['vocabulery', 'vocabulary'], ['acsept', 'accept'], ['exsept', 'except']] },
oops: { say: 'Benny spelled vocal as vokal. Why is it wrong?', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny',
 wrote: 'You speak with your <b>vokal</b> cords.', opts: ['The root voc is spelled with a c: vocal.', 'The root is vok, with a k.', 'The root is cap: capal.'], right: 0, n: 'c',
 why: 'voc + al: <b>vocal</b>.', pay: 'Voc with a c!', w: 'vocal' },
done: { say: 'I can spell voc, cap and cept words!', pic: '/pics/ws6-sc-election.webp', alt: 'A school hallway on election day: four blank posters and a ballot box', home: 'Find something with a big capacity. Spell capacity and accept.' }
});
