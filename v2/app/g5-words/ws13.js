/* v2/app/g5-words/ws13.js: Grade 5 Word Study, Unit 13 (Vowel team syllables). Code WS.G5.U13.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 13: her skill and all 20 words (footprint fairground although laughter appoint coastal bleachers grownup encounter grouchy flawless lawyer entertain applause faucet caution boundary doubting southern roughness); review poet radio fuel nowadays distraught.
   New rule: a vowel team stays together in one syllable: coast · al, not co · astal. Sorted by team family. fairground has two teams (ai and ou), so it is spelled in the "We do" step, not sorted.
   Tricky ones taught: ou says short u in southern; ough says long o in although and /uf/ in roughness; augh says /af/ in laughter. Builds on: Unit 12. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws13', skill: 'I can keep a vowel team in one syllable.', builds: 'Unit 12: two vowels that are not a team', teams: 'ough|augh|ou|ow|aw|au|oo|ai|oi|oa|ea|er|ar|ch|sh|th|ng|tion',
scene: { pic: '/pics/ws3-u16-ballfield.webp', alt: 'A park ball field: a scoreboard with blank panels, a bench and a base; two boys',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each team pile goes on the infield; he spells each word on the scoreboard; a piece is added with each first-try right answer */
 places: [{ x: 18, y: 62, w: 18, h: 16 }, { x: 40, y: 62, w: 18, h: 16 }, { x: 62, y: 62, w: 18, h: 16 }],
 at: { x: 19, y: 20, w: 28 },
 grows: { pieces: ['/pics/ws-w-footprint.webp', '/pics/ws-w-faucet.webp'], size: 7, n: 8, path: [[60,92],[96,92],0] } },
say: { grownup: 'grown · up (ow)', encounter: 'en · coun · ter (ou)', grouchy: 'grouch · y (ou)', boundary: 'bound · a · ry (ou)', doubting: 'doubt · ing (ou; silent b)', southern: 'south · ern (here ou says short u)', although: 'al · though (ough says long o)', roughness: 'rough · ness (ough says /uf/)',
 flawless: 'flaw · less (aw)', lawyer: 'law · yer (aw)', applause: 'ap · plause (au; s says /z/)', faucet: 'fau · cet (au; c says /s/)', caution: 'cau · tion (au; tion says /shun/)', laughter: 'laugh · ter (augh says /af/)',
 footprint: 'foot · print (oo)', appoint: 'ap · point (oi)', coastal: 'coast · al (oa)', bleachers: 'bleach · ers (ea)', entertain: 'en · ter · tain (ai)', fairground: 'fair · ground (ai, then ou)',
 poet: 'po · et', radio: 'ra · di · o', fuel: 'fu · el', nowadays: 'now · a · days (ow, ay)', distraught: 'dis · traught (augh says /aw/)', taught: 'taught (augh says /aw/)', cough: 'cough (ough says /awf/)' },
groups: [
 { blank: 'ough|ou|ow', bin: 'ou, ow, ough', tap: 'ou, ow or ough', tapSay: 'Tap words with ou, ow or ough.', words: ['grownup', 'encounter', 'grouchy', 'boundary', 'doubting', 'southern', 'although', 'roughness'] },
 { blank: 'augh|aw|au', bin: 'aw, au, augh', tap: 'aw, au or augh', tapSay: 'Tap words with aw, au or augh.', words: ['flawless', 'lawyer', 'applause', 'faucet', 'caution', 'laughter'] },
 { blank: 'oo|oi|oa|ea|ai', bin: 'oo, oi, oa, ea, ai', tap: 'oo, oi, oa, ea or ai', tapSay: 'Tap words with oo, oi, oa, ea, ai.', words: ['footprint', 'appoint', 'coastal', 'bleachers', 'entertain'] }
],
SENT: {
 grownup: 'Ask a ___ to light the candles.', encounter: 'On the hike we may ___ a deer.', grouchy: 'He was ___ because he was tired.', boundary: 'The fence marks the ___ of our yard.', doubting: 'Stop ___ yourself; you can do it!', southern: 'Florida is a ___ state.', although: 'We went out, ___ it was cold.', roughness: 'Feel the ___ of the tree bark.',
 flawless: 'His reading was ___, with no mistakes.', lawyer: 'The ___ spoke to the judge.', applause: 'The crowd broke into ___.', faucet: 'Turn off the ___ when you are done.', caution: 'Walk with ___ on the ice.', laughter: 'We heard ___ from the next room.',
 footprint: 'A muddy ___ was on the floor.', appoint: 'Rebbi will ___ a new class leader.', coastal: 'We drove through a ___ town by the sea.', bleachers: 'The fans sat in the ___.', entertain: 'The clown came to ___ the children in the hospital.', fairground: 'The ___ was full of rides and food.'
},
CLUE: { flawless: 'perfect, with no mistakes', appoint: 'to choose someone for a job', coastal: 'near the sea', boundary: 'the line where a place ends', caution: 'being careful', bleachers: 'rows of seats at a ball game' },
RHY: [ ['laughter', ['after', 'rafter'], ['later', 'lawyer']], ['appoint', ['joint', 'point'], ['paint', 'faucet']], ['applause', ['pause', 'cause'], ['apples', 'caution']], ['doubting', ['shouting', 'pouting'], ['dotting', 'coastal']] ],
warm: [ ['poet', 'The poet wrote a song.'], ['radio', 'Tatty heard it on the radio.'] ],
review: [ ['fuel', 'The truck needs more fuel.'], ['nowadays', 'Nowadays we send emails.'] ],
heart: [ ['laugh', 'We laugh at the funny story.'], ['ocean', 'The ocean is deep.'], ['cough', 'Cover your mouth when you cough.'] ],
sortSay: 'Sort by the vowel team.', sortHint: 'Find the team. Augh and ough are not the same!',
hook: { label: 'Footprints', title: 'A team stays together.', pic: '/pics/animal-prints-in-concrete.webp', alt: 'Small animal footprints pressed into a concrete sidewalk',
 pair: [ { text: 'Who left this <b>footprint</b>?', pic: '/pics/ws-w-footprint.webp', alt: 'A muddy boot print on a floor' },
         { text: 'We drank at the <b>fountain</b>.', pic: '/pics/ws-w-fountain.webp', alt: 'A stone water fountain in a park, no statues' } ],
 point: 'Foot · print and foun · tain: the team oo or ou stays in one part.' },
hookb: { kind: 'pick', say: 'Which way do you clap it?', show: '<p class="spsent">We drove through a ___ town by the sea.</p>', opts: ['co · astal', 'coast · al'], right: 1, n: 'oa',
 why: 'The team <b>oa</b> stays together: <b>coast · al</b>.', pay: 'coast · al!' },
teach: [
 { label: 'ough', title: 'Watch me spell <em>although</em>.', parts: ['al', 'though'], notes: ['First part: <b>al</b>.', 'Next: <b>though</b>. Here ough says long o.'], end: 'al · though: although.' },
 { label: 'augh', title: 'Now <em>laughter</em>.', parts: ['laugh', 'ter'], notes: ['First part: <b>laugh</b>. Here augh says /af/.', 'Next: <b>ter</b>.'], end: 'laugh · ter: laughter.' },
 { label: 'ou', title: 'Now <em>southern</em>.', parts: ['south', 'ern'], notes: ['First part: <b>south</b>. Say it slowly: south · ern.', 'In southern, ou says short u. Tricky!'], end: 'south · ern: southern.' }
],
who: { kind: 'who', say: 'How do you spell "grouchy"? Who’s right?', show: '<p class="spsent">He was ___ because he was tired.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'growchy' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'grouchy' } ], right: 1, c: 'grouchey',
 why: 'grouch · y: the team is <b>ou</b>. <b>Grouchy</b>.', pay: 'Eli used ou!', hint: 'Think of the word grouch.' },
we3: { w: 'fairground', hint: 'Fair, then ground. Two teams!' },
par: { who: 'Yehuda', pic: '/pics/animal-prints-in-concrete.webp', alt: 'Animal footprints in a sidewalk',
 text: 'We sat high in the bleechers. The crowd gave loud aplause. A grouchey man sat near us. He was a lawer from the city. A ball flew over the bowndary. Then we washed up at the fawcet.',
 fix: [['bleechers', 'bleachers'], ['aplause', 'applause'], ['grouchey', 'grouchy'], ['lawer', 'lawyer'], ['bowndary', 'boundary'], ['fawcet', 'faucet']] },
oops: { say: 'Avi spelled caution as cawtion. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Walk with <b>cawtion</b> on the ice.', opts: ['Caution is spelled with au, like cause.', 'Caution has a long a.', 'Caution ends with shun.'], right: 0, n: 'au',
 why: 'cau · tion: au, like cause. <b>Caution</b>.', pay: 'It is au in caution!', w: 'caution' },
done: { say: 'I can keep vowel teams together!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
