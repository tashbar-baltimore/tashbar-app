/* v2/app/g6-words/ws6.js: Level 6 Word Study, Unit 6 (Latin roots ject, duct and duce). Code WS.G6.U06.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 5 (Latin roots).
   New rule: ject = throw; duct and duce = lead. Each keeps its spelling. The sort hides each root and what follows it:
   pro? can be project, product or produce, so he must hear it. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 places: [ { x: 34, y: 5, w: 11, h: 12, top: true }, { x: 45, y: 5, w: 11, h: 12, top: true }, { x: 56, y: 5, w: 11, h: 12, top: true } ],
 at: { x: 50, y: 80, w: 44 },
 grows: { pieces: ['/pics/ws6-cut-score.webp'], size: 6, n: 12, path: [[22,60],[78,60],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g6-ws6', skill: 'I can spell words with the Latin roots ject, duct and duce.', builds: 'Unit 5: Latin roots vis, vid and aud', teams: 'ject|duct|duce|tion|ion',
say: { project: 'pro + ject', reject: 're + ject', inject: 'in + ject', eject: 'e + ject', object: 'ob + ject', projector: 'pro + ject + or',
 conductor: 'con + duct + or', product: 'pro + duct', deduct: 'de + duct', aqueduct: 'aque + duct', production: 'pro + duct + ion',
 produce: 'pro + duce', reduce: 're + duce', introduce: 'intro + duce',
 audience: 'aud + i + ence', evidence: 'e + vid + ence', structure: 'struct + ure', describe: 'de + scribe' },
groups: [
 { blank: 'ject', bin: 'ject: throw', tap: 'ject (throw)', tapSay: 'Tap the words with ject. Ject means throw.', words: ['project', 'reject', 'inject', 'eject', 'object', 'projector'] },
 { blank: 'duct', bin: 'duct: lead', tap: 'duct (lead)', tapSay: 'Tap the words spelled with duct.', words: ['conductor', 'product', 'deduct', 'aqueduct', 'production'] },
 { blank: 'duce', bin: 'duce: lead', tap: 'duce (lead)', tapSay: 'Tap the words spelled with duce.', words: ['produce', 'reduce', 'introduce'] }
],
SENT: {
 project: 'Our science ___ is about magnets.', reject: 'The teacher will ___ an answer that is wrong.', inject: 'The nurse will ___ the medicine.', eject: 'In danger, the pilot can ___ from the plane.', object: 'A ball is an ___ you can hold in your hand.', projector: 'Rebbi turned on the ___ to show the map.',
 conductor: 'The train ___ took our tickets.', product: 'The ___ of 3 and 4 is 12.', deduct: 'The store will ___ two dollars from the price.', aqueduct: 'Long ago, people built an ___ to carry water.', production: 'The factory raised its ___ of bikes.',
 produce: 'Our garden will ___ many tomatoes.', reduce: 'Turn off the lights to ___ the bill.', introduce: 'Let me ___ my cousin to you.'
},
CLUE: { aqueduct: 'a bridge that carries water', deduct: 'to subtract an amount from a total', eject: 'to throw out with force', conductor: 'the person in charge of a train', introduce: 'to tell two people each other’s names', projector: 'a machine that shows a picture on a wall' },
RHY: [ ['checked', ['reject', 'inject'], ['check', 'product']], ['loose', ['reduce', 'introduce'], ['lose', 'deduct']], ['plucked', ['deduct', 'tucked'], ['pluck', 'reject']] ],
warm: [ ['audience', 'The audience clapped at the end.'], ['evidence', 'His muddy shoes were evidence.'] ],
review: [ ['structure', 'A bridge is a strong structure.'], ['describe', 'Can you describe the new shul?'] ],
heart: [ ['answer', 'Write the answer here.'], ['scissors', 'Cut the paper with scissors.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Do you hear ject, duct or duce?',
hook: { label: 'Throw and lead', title: 'Ject means throw. Duct and duce mean lead.', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 pair: [ { text: 'A <b>projector</b> throws a picture on the wall.', pic: '/pics/black-video-projector.webp', alt: 'A black video projector' },
         { text: 'The garden will <b>produce</b> cucumbers.', pic: '/pics/cucumbers-growing-on-soil.webp', alt: 'Green cucumbers growing on a plant in the garden' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Our science ___ is about magnets.</p>', opts: ['projeck', 'project'], right: 1, n: 'project',
 why: 'pro + ject: <b>project</b>.', pay: 'project!' },
teach: [
 { label: 'ject', title: 'Watch me spell <em>reject</em>.', parts: ['re', 'ject'], notes: ['First part: <b>re</b>, back.', 'Root: <b>ject</b>, throw. It starts with j.'], end: 're + ject: reject. To throw it back.' },
 { label: 'duct', title: 'Now <em>conductor</em>.', parts: ['con', 'duct', 'or'], notes: ['First part: <b>con</b>, with.', 'Root: <b>duct</b>, lead. It ends in ct.', 'Ending: <b>or</b>, a person who does it.'], end: 'con + duct + or: conductor. The one who leads.' },
 { label: 'duce', title: 'Now <em>produce</em>.', parts: ['pro', 'duce'], notes: ['First part: <b>pro</b>, forward.', 'Root: <b>duce</b>, lead. It ends in ce.'], end: 'pro + duce: produce. To bring it forward.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">Let me ___ my cousin to you.</p>',
 opts: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'introduce' }, { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'introduse' } ], right: 0, c: 'intraduce',
 why: 'intro + duce: the root ends in ce. <b>Introduce</b>.', pay: 'Benny kept the root!', hint: 'The root duce ends in ce.' },
we3: { w: 'aqueduct', hint: 'It is aque, then duct.' },
par: { who: 'Mendy', pic: '/pics/black-video-projector.webp', alt: 'A black video projector with a round lens',
 text: 'My science projeck is about plants. I will introduse it to the class. Rebbi will turn on the projecter for my pictures. I will show how a seed can produse food. The last part is the prodect we made. I hope nobody will rejekt my idea!',
 fix: [['projeck', 'project'], ['introduse', 'introduce'], ['projecter', 'projector'], ['produse', 'produce'], ['prodect', 'product'], ['rejekt', 'reject']] },
oops: { say: 'Yoni spelled reduce as reduse. Why is it wrong?', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni',
 wrote: 'Turn off the lights to <b>reduse</b> the bill.', opts: ['The root is duce: it ends in ce.', 'The root is duse: reduse.', 'The root is duct: reduct.'], right: 0, n: 'c',
 why: 're + duce: <b>reduce</b>.', pay: 'Keep the root whole!', w: 'reduce' },
done: { say: 'I can spell ject, duct and duce words!', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards', home: 'Find 3 products in your kitchen. Spell product and produce.' }
});
