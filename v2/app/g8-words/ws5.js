/* v2/app/g8-words/ws5.js: Level 8 Word Study, Unit 5 (compare, contrast, cause, consequence: the words of an essay). Code WS.G8.U05.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 4.
   The words that tell how two things go together, sorted by what they tell: the same (compare, similar), different (contrast,
   differ), why it happened (cause, because) and what came after (consequence, consequently). Each sentence lets only one word fit.
   Scene: P3, the layout table, a two-column article (WS6-2); the scene, its places and the page are in. Engine: ../g2-words/ws-unit.js.
   New rule: Compare words: compare, similar. Contrast words: contrast, different. Cause words: because, reason. After words: consequence, afterward. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns',
 places: [ { x: 19, y: 34, w: 19, h: 12, top: true }, { x: 39.5, y: 34, w: 19, h: 12, top: true }, { x: 60.5, y: 34, w: 19, h: 12, top: true }, { x: 81, y: 34, w: 19, h: 12, top: true } ],
 at: { x: 50, y: 74, w: 40 },
 grows: { pieces: ['/pics/ws6-cut-photo.webp'], size: 6, n: 12, path: [[12,96],[88,96],0] } },
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp' } ],
todayPair: true,
id: 'g8-ws5', skill: 'I can spell compare, contrast and cause words.', builds: 'Unit 4: the words in test directions', teams: 'are|ar|ast|ence|ause',
say: { compare: 'com + pare: tell how they are the same', comparison: 'com + par + i + son: no e', similar: 'sim + i + lar', similarity: 'sim + i + lar + i + ty',
 contrast: 'con + trast: tell how they are different', difference: 'dif + fer + ence', differ: 'dif + fer: double f', unlike: 'un + like',
 cause: 'cause: why it happened', because: 'be + cause', reason: 'rea + son', motive: 'mo + tive: the reason a person acts',
 consequence: 'con + se + quence: what came after', consequently: 'con + se + quent + ly', afterward: 'af + ter + ward', result: 're + sult',
 summarize: 'sum + ma + rize', identify: 'i + den + ti + fy', physical: 'phys + i + cal', disaster: 'dis + as + ter' },
groups: [
 { bin: 'the same', tap: 'tells the same', tapSay: 'Tap the words that say things are alike.', words: ['compare', 'comparison', 'similar', 'similarity'] },
 { bin: 'different', tap: 'tells different', tapSay: 'Tap the words that say things are different.', words: ['contrast', 'difference', 'differ', 'unlike'] },
 { bin: 'why it happened', tap: 'tells why', tapSay: 'Tap the words that tell why it happened.', words: ['cause', 'because', 'reason', 'motive'] },
 { bin: 'what came after', tap: 'tells what came after', tapSay: 'Tap the words that tell what came after.', words: ['consequence', 'consequently', 'afterward', 'result'] }
],
SENT: {
 compare: 'Let us ___ the two maps to see what is the same.', comparison: 'The chart makes a ___ of the two teams.', similar: 'The two brothers look very ___.', similarity: 'One ___ between them: both have red hair.',
 contrast: 'Black letters on white paper make a strong ___.', difference: 'Tell one ___: a frog has smooth skin, and a toad has bumpy skin.', differ: 'The two stories ___ in their endings.', unlike: '___ his brother, Yoni is very tall.',
 cause: 'A spark was the ___ of the fire.', because: 'We stayed inside ___ it rained.', reason: 'Give one ___ for your answer.', motive: 'The detective asked about the thief\u2019s ___: why did he do it?',
 consequence: 'Getting wet was the ___ of forgetting my umbrella.', consequently: 'He did not study; ___, he failed the test.', afterward: 'We ate lunch, and ___ we played ball.', result: 'Too much rain can ___ in a flood.'
},
CLUE: { comparison: 'looking at how two things are the same', contrast: 'a big difference you can see', motive: 'the reason a person does something', consequence: 'what happens because of something', consequently: 'so, because of that', similar: 'almost the same' },
RHY: [ ['bear', ['compare', 'share'], ['comb', 'cause']], ['pause', ['cause', 'because'], ['case', 'reason']], ['bike', ['unlike', 'hike'], ['unlock', 'lake']] ],
warm: [ ['summarize', 'Summarize the story in two lines.'], ['identify', 'Identify the parts of the microscope.'] ],
review: [ ['physical', 'Running is good physical exercise.'], ['disaster', 'The flood was a disaster for the town.'] ],
heart: [ ['although', 'Although it rained, we played.'], ['therefore', 'It rained; therefore, we stayed in.'] ],
sortSay: 'Sort by what the word tells.', sortHint: 'Alike, different, why, or what came after?',
hook: { label: 'Essay words', title: 'Same? Different? Why? What next?', pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns',
 pair: [ { text: 'The storm was the <b>cause</b>. A flooded camp was the <b>consequence</b>.', pic: '/pics/lightning.webp', alt: 'Lightning flashes from a dark cloud' },
         { text: '<b>Contrast</b>: at night the sky is dark; in the day it is bright.', pic: '/pics/milky-way-night-sky.webp', alt: 'A dark night sky full of stars above tall trees' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The chart makes a ___ of the two teams.</p>', opts: ['comparison', 'compareson'], right: 0, n: 'i',
 why: 'Compare drops its e and takes i: <b>comparison</b>.', pay: 'comparison!' },
teach: [
 { label: 'the same', title: 'Watch me spell <em>comparison</em>.', parts: ['com', 'par', 'i', 'son'], notes: ['From <b>compare</b>.', 'Drop the e. The middle sound is i.'], end: 'com + par + i + son: comparison.' },
 { label: 'different', title: 'Now <em>difference</em>.', parts: ['dif', 'fer', 'ence'], notes: ['From <b>differ</b>: double f.', 'The ending is <b>ence</b>.'], end: 'dif + fer + ence: difference.' },
 { label: 'why', title: 'Now <em>because</em>.', parts: ['be', 'cause'], notes: ['Inside is <b>cause</b>.', 'Cause ends in a silent e.'], end: 'be + cause: because.' },
 { label: 'after', title: 'Now <em>consequence</em>.', parts: ['con', 'se', 'quence'], notes: ['The root <b>sequ</b>: follow.', 'It follows: what came after.'], end: 'con + se + quence: consequence.' }
],
reteach: { way: 'One example of each', teach: [
 { title: 'Same and different.', parts: ['com', 'pare'], notes: ['Two balls: both are round. Compare.', 'One is red, one is blue. Contrast.'], end: 'Same: compare. Different: contrast.' },
 { title: 'Why and after.', parts: ['cause'], notes: ['The glass fell: why? The cat pushed it. Cause.', 'What came after? It broke. Consequence.'], end: 'Why: cause. After: consequence.' } ] },
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">The two brothers look very ___.</p>',
 opts: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'similar' }, { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'similer' } ], right: 0, c: 'simular',
 why: 'sim + i + lar: it ends in ar. <b>similar</b>.', pay: 'Eli wrote ar!', hint: 'Think of similarity: you hear the a.' },
we3: { w: 'consequently', hint: 'Con, se, quent, then ly.' },
par: { who: 'Gavriel', pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns',
 text: 'Our article has two columns. The first column will compair the two camps. Both have a lake, so that is one similerity. The second column shows the diffrence. One camp is in the woods. A big storm was the cuase of a flood at one camp. As a consequense, that camp closed. The boys there consequantly went home early.',
 fix: [['compair', 'compare'], ['similerity', 'similarity'], ['diffrence', 'difference'], ['cuase', 'cause'], ['consequense', 'consequence'], ['consequantly', 'consequently']] },
oops: { say: 'Benny spelled differ as difer. Why is it wrong?', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny',
 wrote: 'The two stories <b>difer</b> in their endings.', opts: ['Dif + fer: differ has a double f.', 'Differ has one f: dif + er.', 'Differ has one f and two r’s.'], right: 0, n: 'ff',
 why: 'dif + fer: <b>differ</b>.', pay: 'Double f!', w: 'differ' },
done: { say: 'I can spell compare and cause words!', pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns', home: 'Compare two cups at home. Tell one way they are the same and one difference.' }
});
