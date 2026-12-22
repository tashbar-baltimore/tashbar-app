/* v2/app/g8-words/ws6.js: Level 8 Word Study, Unit 6 (words from French: que, ette, ch says sh). Code WS.G8.U06.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 5.
   Words that came from French keep French spellings: the k sound at the end is que (unique), a small thing ends in ette (kitchenette),
   and the sh sound can be ch (chef).
   New rule: Words from French keep French spellings. A k sound at the end is que. Some words end in ette. The sh sound can be ch.
   Engine: ../g2-words/ws-unit.js. Scene: P10, the fundraiser cafe menu board (WS6-2). */
WSU({ perLevel: 5,
todayPair: true,
scene: { pic: '/pics/ws6-sc-cafe.webp', alt: 'The bake-sale cafe: a chalkboard with blank lines, cookies and muffins',
 places: [ { x: 45, y: 5, w: 12, h: 12, top: true }, { x: 58.5, y: 5, w: 12, h: 12, top: true }, { x: 72, y: 5, w: 12, h: 12, top: true } ],
 at: { x: 58.5, y: 24, w: 24 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[18,94],[84,94],0] } },
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp' } ],
id: 'g8-ws6', skill: 'I can spell words from French: que, ette and ch that says sh.', builds: 'Unit 5: compare, contrast, cause, consequence', teams: 'que|ette|ch',
say: { boutique: 'bou + tique: k is que', antique: 'an + tique', unique: 'u + nique', technique: 'tech + nique', plaque: 'plaque: k is que',
 baguette: 'ba + guette: ette', palette: 'pal + ette', silhouette: 'sil + hou + ette', kitchenette: 'kitch + en + ette: a small kitchen',
 chef: 'chef: sh is ch', machine: 'ma + chine: sh is ch', brochure: 'bro + chure', parachute: 'par + a + chute', mustache: 'mus + tache',
 compare: 'com + pare', consequence: 'con + se + quence', bicycle: 'bi + cy + cle', evaluate: 'e + val + u + ate' },
groups: [
 { blank: 'que$', bin: 'que: says k', tap: 'que', tapSay: 'Tap the words that end in que.', words: ['boutique', 'antique', 'unique', 'technique', 'plaque'] },
 { blank: 'ette$', bin: 'ette: at the end', tap: 'ette', tapSay: 'Tap the words that end in ette.', words: ['baguette', 'palette', 'silhouette', 'kitchenette'] },
 { blank: 'ch', bin: 'ch: says sh', tap: 'ch for sh', tapSay: 'Tap the words where ch says sh.', words: ['chef', 'machine', 'brochure', 'parachute', 'mustache'] }
],
SENT: {
 boutique: 'The small ___ sells fancy hats.', antique: 'Zeidy\u2019s old clock is an ___.', unique: 'Every snowflake is ___: no two are the same.', technique: 'The coach showed us a new ___ for throwing.', plaque: 'A brass ___ on the wall tells who built the shul.',
 baguette: 'A ___ is a long, thin loaf of bread.', palette: 'The painter mixed his colors on a ___.', silhouette: 'We saw his dark ___ against the bright window.', kitchenette: 'The small apartment has a ___ with a tiny stove.',
 chef: 'The ___ cooked the food for the wedding.', machine: 'The washing ___ is very loud.', brochure: 'The museum gave us a ___ with a map.', parachute: 'The ___ opened, and he floated down.', mustache: 'Zeidy has a white beard and ___.'
},
CLUE: { boutique: 'a small shop', unique: 'one of a kind', technique: 'a way of doing a skill', silhouette: 'a dark outline against light', brochure: 'a thin booklet with facts', palette: 'a board for mixing paint' },
RHY: [ ['peek', ['unique', 'boutique'], ['unit', 'pick']], ['set', ['baguette', 'silhouette'], ['bag', 'sit']], ['clean', ['machine', 'green'], ['match', 'chin']] ],
warm: [ ['compare', 'Let us compare the two maps.'], ['consequence', 'Getting wet was the consequence.'] ],
review: [ ['bicycle', 'He rides his bicycle to school.'], ['evaluate', 'Evaluate the facts.'] ],
heart: [ ['bouquet', 'He brought Bubby a bouquet of flowers.'], ['ballet', 'Ballet is a kind of dance.'] ],
sortSay: 'Sort by the French spelling.', sortHint: 'Tap 🔊. Que, ette, or ch that says sh?',
hook: { label: 'Words from French', title: 'Some words came from France.', pic: '/pics/ws6-sc-cafe.webp', alt: 'The bake-sale cafe: a chalkboard with blank lines, cookies and muffins',
 pair: [ { text: 'Zeidy has an <b>antique</b> telescope.', pic: '/pics/brass-telescope-on-stand.webp', alt: 'An old brass telescope on a three-legged stand' },
         { text: 'A small kitchen is a <b>kitchenette</b>.', pic: '/pics/kitchen-white-fridge.webp', alt: 'A small kitchen with a sink, a stove and a tall white fridge' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Every snowflake is ___.</p>', opts: ['unique', 'uneek'], right: 0, n: 'que',
 why: 'A French word: k at the end is que. <b>unique</b>.', pay: 'unique!' },
teach: [
 { label: 'que', title: 'Watch me spell <em>antique</em>.', parts: ['an', 'tique'], notes: ['You hear k at the end.', 'In French words, k at the end is <b>que</b>.'], end: 'an + tique: antique.' },
 { label: 'ette', title: 'Now <em>kitchenette</em>.', parts: ['kitch', 'en', 'ette'], notes: ['In kitchenette, <b>ette</b> means small.', 'A kitchenette is a small kitchen.'], end: 'kitchen + ette: kitchenette.' },
 { label: 'ch', title: 'Now <em>chef</em>.', parts: ['ch', 'e', 'f'], notes: ['You hear sh.', 'In French words, sh can be <b>ch</b>.'], end: 'ch + e + f: chef.' }
],
reteach: { way: 'Hear the French ending', teach: [
 { title: 'k at the end: <em>plaque</em>.', parts: ['pla', 'que'], notes: ['Say it: plak.', 'The k sound at the end is <b>que</b>.'], end: 'k at the end: que.' },
 { title: 'sh: <em>machine</em>.', parts: ['ma', 'chine'], notes: ['Say it: ma-sheen.', 'The sh sound is <b>ch</b>.'], end: 'sh in a French word: ch.' } ] },
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">The museum gave us a ___ with a map.</p>',
 opts: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'broshure' }, { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'brochure' } ], right: 1, c: 'brochur',
 why: 'A French word: sh is ch. <b>brochure</b>.', pay: 'Akiva wrote ch!', hint: 'The sh sound is ch.' },
we3: { w: 'silhouette', hint: 'Sil, hou, then ette.' },
par: { who: 'Benny', pic: '/pics/ws6-sc-cafe.webp', alt: 'The bake-sale cafe: a chalkboard with blank lines, cookies and muffins',
 text: 'Our fundraiser cafe opens on Sunday. A real shef will bake for us. He will make a long bagett for each table. We made a brosure with the menu. The coffee masheen is new. Our cafe will be uneek. We will hang a plak with the names of everyone who helps.',
 fix: [['shef', 'chef'], ['bagett', 'baguette'], ['brosure', 'brochure'], ['masheen', 'machine'], ['uneek', 'unique'], ['plak', 'plaque']] },
oops: { say: 'Gavriel spelled technique as tecneek. Why is it wrong?', pic: '/pics/ws6-cast-gavriel.webp', alt: 'Gavriel',
 wrote: 'The coach showed us a new <b>tecneek</b>.', opts: ['Tech, then nique: k at the end is que.', 'K at the end is ke: techneke.', 'K at the end is ette.'], right: 0, n: 'que',
 why: 'tech + nique: <b>technique</b>.', pay: 'que at the end!', w: 'technique' },
done: { say: 'I can spell words from French!', pic: '/pics/ws6-sc-cafe.webp', alt: 'The bake-sale cafe: a chalkboard with blank lines, cookies and muffins', home: 'Find a machine at home. Spell machine.' }
});
