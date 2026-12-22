/* v2/app/g8-words/ws8.js: Level 8 Word Study, Unit 8 (silent letters shown by a family word). Code WS.G8.U08.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 7
   and on Level 7 Unit 6 (sign, signal). A letter you cannot hear is heard in a word of its family: column (columnist), soften (soft),
   muscle (muscular). He says the family word to find the letter. Scene: P3, the layout table, column heads (WS6-2); the scene, its places and the page are in. Engine: ../g2-words/ws-unit.js.
   New rule: A letter you cannot hear is heard in its family word: column, columnist; soften, soft; muscle, muscular; resign, resignation. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns',
 places: [ { x: 22, y: 34, w: 24, h: 12, top: true }, { x: 50, y: 34, w: 24, h: 12, top: true }, { x: 78, y: 34, w: 24, h: 12, top: true } ],
 at: { x: 50, y: 74, w: 40 },
 grows: { pieces: ['/pics/ws6-cut-photo.webp'], size: 6, n: 12, path: [[12,96],[88,96],0] } },
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
todayPair: true,
id: 'g8-ws8', skill: 'I can spell a silent letter by its family word.', builds: 'Unit 7: words from Greek', teams: 'mn|sc|gn|ten',
say: { column: 'col + umn: you hear the n in columnist', autumn: 'au + tumn: you hear the n in autumnal', solemn: 'sol + emn: you hear the n in solemnity',
 soften: 'sof + ten: you hear the t in soft', fasten: 'fas + ten: you hear the t in fast', moisten: 'mois + ten: you hear the t in moist',
 muscle: 'mus + cle: you hear the c in muscular', malign: 'ma + lign: you hear the g in malignant', resign: 're + sign: you hear the g in resignation',
 rhythm: 'rhy + thm', chorus: 'cho + rus', antique: 'an + tique', sequence: 'se + quence' },
groups: [
 { blank: 'n$', bin: 'silent n', tap: 'silent n', tapSay: 'Tap the words with a silent n.', words: ['column', 'autumn', 'solemn'] },
 { blank: 't(?=en$)', bin: 'silent t', tap: 'silent t', tapSay: 'Tap the words with a silent t.', words: ['soften', 'fasten', 'moisten'] },
 { blank: 'c(?=le$)|g(?=n$)', bin: 'silent c or g', tap: 'silent c or g', tapSay: 'Tap words with a silent c or g.', words: ['muscle', 'malign', 'resign'] }
],
SENT: {
 column: 'Yoni writes a sports ___ in every issue of the paper.', autumn: 'Red leaves fall in the ___.', solemn: 'Yom Kippur is a ___ day.',
 soften: 'Butter will ___ if you leave it out of the fridge.', fasten: 'Please ___ your seat belt.', moisten: 'Use a wet sponge to ___ the stamp.',
 muscle: 'Lifting heavy boxes makes a ___ strong.', malign: 'It is lashon hara to ___ a person with lies.', resign: 'The coach will ___ after this year.'
},
CLUE: { column: 'an article that comes in every issue', solemn: 'serious and quiet', moisten: 'to make a little wet', malign: 'to say bad, untrue things about someone', resign: 'to quit a job', muscle: 'a part of the body that moves it' },
RHY: [ ['bustle', ['muscle', 'hustle'], ['muster', 'mustard']], ['line', ['malign', 'resign'], ['lion', 'resin']] ],
warm: [ ['rhythm', 'Clap to the rhythm of the song.'], ['chorus', 'The chorus sang together.'] ],
review: [ ['antique', 'Zeidy\u2019s clock is an antique.'], ['sequence', 'Put the pictures in sequence.'] ],
heart: [ ['knowledge', 'Reading gives you knowledge.'], ['wrestle', 'The boys like to wrestle on the grass.'] ],
sortSay: 'Sort by the silent letter.', sortHint: 'Tap 🔊. Say the family word. Which letter is silent: n, t, or c or g?',
hook: { label: 'Silent letters', title: 'Say the family word. Hear the letter.', pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns',
 pair: [ { text: 'Tall rock <b>columns</b>. Say <b>columnar</b>: hear the n.', pic: '/pics/basalt-columns.webp', alt: 'Rock standing in tall columns with six-sided tops' },
         { text: 'Leaves fall in <b>autumn</b>. Say <b>autumnal</b>: you hear the n.', pic: '/pics/autumn-forest-path-red-leaves.webp', alt: 'A path through a forest of trees with red and orange leaves' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Please ___ your seat belt.</p>', opts: ['fasen', 'fasten'], right: 1, n: 't',
 why: 'Fast + en: the t of fast stays. <b>fasten</b>.', pay: 'fasten!' },
teach: [
 { label: 'silent n', title: 'Watch me spell <em>column</em>.', parts: ['col', 'umn'], notes: ['You do not hear the n.', 'Say <b>columnist</b>: now you hear it.'], end: 'col + umn: column.' },
 { label: 'silent t', title: 'Now <em>soften</em>.', parts: ['sof', 'ten'], notes: ['You do not hear the t.', 'Say <b>soft</b>: now you hear it.'], end: 'sof + ten: soften. Soft keeps its t.' },
 { label: 'silent c, g', title: 'Now <em>muscle</em>.', parts: ['mus', 'cle'], notes: ['You do not hear the c.', 'Say <b>muscular</b>: now you hear it.', 'Resign: say <b>resignation</b>. Hear the g.'], end: 'mus + cle: muscle.', we: { w: 'resign', hint: 'Say resignation: you hear the g.' } }
],
reteach: { way: 'Family word first, every time', teach: [
 { title: '<em>moist</em>, then <em>moisten</em>.', parts: ['moist', 'en'], notes: ['Say moist: you hear the t.', 'Moisten keeps it: <b>moist + en</b>.'], end: 'Family word first.' },
 { title: '<em>resignation</em>, then <em>resign</em>.', parts: ['re', 'sign'], notes: ['Say resignation: you hear the g.', 'Resign keeps it: <b>re + sign</b>.'], end: 'Family word first.' } ] },
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">Yom Kippur is a ___ day.</p>',
 opts: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'solem' }, { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'solemn' } ], right: 1, c: 'sollemn',
 why: 'Say solemnity: you hear the n. <b>solemn</b>.', pay: 'Yoni kept the n!', hint: 'Say solemnity.' },
we3: { w: 'muscle', hint: 'Say muscular: mus, then cle.' },
par: { who: 'Akiva', pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns',
 text: 'This autum I started a new colum in our paper. It is about health. First, a strong musle needs rest. Second, do not let your shoes sofen in the rain. Third, always fassen your helmet. Last week the coach said he will resine, so this week is about him.',
 fix: [['autum', 'autumn'], ['colum', 'column'], ['musle', 'muscle'], ['sofen', 'soften'], ['fassen', 'fasten'], ['resine', 'resign']] },
oops: { say: 'Benny spelled malign as maline. Why is it wrong?', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny',
 wrote: 'Do not <b>maline</b> a person with lies.', opts: ['Say malignant: you hear the g.', 'Say maline: you hear no g.', 'Say malignant: you hear a t.'], right: 0, n: 'g',
 why: 'ma + lign: <b>malign</b>.', pay: 'The silent g!', w: 'malign' },
done: { say: 'I can spell words with silent letters!', pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns', home: 'Say soft, then soften. Which letter goes quiet?' }
});
