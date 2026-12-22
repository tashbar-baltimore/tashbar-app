/* v2/app/g7-words/ws11.js: Level 7 Word Study, Unit 11 (often mixed up: advice, advise, breath, breathe). Code WS.G7.U11.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 10 (than, then, lose, loose).
   New rule: some pairs are a thing and an action. The thing ends in ce or has no e: advice, device, prophecy, breath.
   The action ends in se or adds an e: advise, devise, prophesy, breathe. The sort is by meaning (thing / action / describing word);
   the real work is choosing the spelling the sentence needs. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 places: [ { x: 46, y: 5, w: 13, h: 12, top: true }, { x: 63, y: 5, w: 13, h: 12, top: true }, { x: 82.5, y: 5, w: 13, h: 12, top: true } ],
 at: { x: 55, y: 16, w: 36 },
 grows: { pieces: ['/pics/ws6-cut-poster.webp'], size: 6, n: 12, path: [[6,93],[60,93],0] } },
cast: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp' } ],
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws11', skill: 'I can choose advice or advise, breath or breathe.', builds: 'Unit 10: than, then, lose, loose', teams: 'ce|se|th|cy|sy',
say: { advice: 'ad · vice: a thing, says ice', breath: 'breath: a thing, short e', device: 'de · vice: a thing, says ice', prophecy: 'proph · e · cy: a thing, ends see',
 advise: 'ad · vise: an action, says eyes', breathe: 'breathe: an action, long e, then e', devise: 'de · vise: an action, says eyes', prophesy: 'proph · e · sy: an action, ends sigh',
 breathless: 'breath + less', advisable: 'advise, drop the e, + able', breathtaking: 'breath + taking',
 loose: 'loose: two o’s, not tight', quite: 'quite: it means very', memory: 'memory: memorial', effect: 'effect: a thing, the result' },
groups: [
 { bin: 'things', tap: 'a thing', tapSay: 'Tap the words for things.', words: ['advice', 'breath', 'device', 'prophecy'] },
 { bin: 'actions', tap: 'an action', tapSay: 'Tap the action words.', words: ['advise', 'breathe', 'devise', 'prophesy'] },
 { bin: 'describing words', tap: 'a describing word', tapSay: 'Tap the describing words.', words: ['breathless', 'advisable', 'breathtaking'] }
],
SENT: {
 advice: 'Zeidy gave me good ___.', breath: 'Take a deep ___.', device: 'A flashlight is a handy ___.', prophecy: 'The navi said a ___ about peace.',
 advise: 'I ___ you to wear a coat.', breathe: 'Fish ___ through their gills.', devise: 'We must ___ a plan to win.', prophesy: 'A navi would ___ about what will come.',
 breathless: 'After the race, he was ___.', advisable: 'It is ___ to bring water on a hike.', breathtaking: 'The view from the mountain was ___.'
},
CLUE: { advice: 'words that help you decide', device: 'a tool or machine', devise: 'to think up a plan', breathless: 'out of breath', breathtaking: 'so beautiful it amazes you', advisable: 'a smart thing to do' },
RHY: [ ['nice', ['advice', 'rice'], ['advise', 'nose']], ['wise', ['advise', 'prize'], ['advice', 'was']], ['ice', ['device', 'price'], ['devise', 'ace']] ],
warm: [ ['loose', 'My front tooth is loose.'], ['quite', 'The test was quite easy.'] ],
review: [ ['effect', 'The medicine had a good effect.'], ['memory', 'I have a good memory of that trip.'] ],
heart: [ ['rhythm', 'Clap to the rhythm.'], ['sword', 'The knight held a sword.'] ],
cue: { advice: 'help', advise: 'to help', breath: 'air', breathe: 'to take in air', device: 'a tool', devise: 'to plan' },
sortSay: 'Sort by what each word means.', sortHint: 'Thing, action or describing word?',
hook: { label: 'Thing or action?', title: 'Advice is a thing. Advise is what you do.', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 pair: [ { text: 'The rabbi gives <b>advice</b>. He <b>advises</b> the boys.', pic: '/pics/ws6-sc-courthouse.webp', alt: 'A rabbi talks with the boys on the courthouse steps' },
         { text: 'The boys sing. They take a deep <b>breath</b>, then they <b>breathe</b> out.', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys’ choir sings on a small stage' } ] },
hookb: { kind: 'pick', say: 'Which word fits?', show: '<p class="spsent">Zeidy gave me good ___.</p>', opts: ['advise', 'advice'], right: 1, n: 'c',
 why: 'A thing he gave: <b>advice</b>, with c.', pay: 'advice!' },
teach: [
 { label: 'advice, advise', title: 'Watch me spell <em>advice</em>.', parts: ['ad', 'vi', 'ce'], notes: ['A thing: <b>advice</b>, ends ce.', 'It says ice.', 'The action is <b>advise</b>: it says eyes.'], end: 'He gave advice. I advise you.' },
 { label: 'breath, breathe', title: 'Now <em>breath</em> and <em>breathe</em>.', parts: ['breath', 'e'], notes: ['A thing: <b>breath</b>, short e.', 'The action adds e: <b>breathe</b>, long e.'], end: 'Take a breath. Breathe in.' },
 { label: 'device, devise', title: 'Now <em>device</em> and <em>devise</em>.', parts: ['de', 'vi', 'ce'], notes: ['A thing: <b>device</b>, ends ce.', 'The action: <b>devise</b>, ends se.', 'Thing: c. Action: s.'], end: 'We devised a new device.' }
],
who: { kind: 'who', say: 'Which word fits? Who’s right?', show: '<p class="spsent">Take a deep ___.</p>',
 opts: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'breathe' }, { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'breath' } ], right: 1, c: 'breth',
 why: 'A thing you take: <b>breath</b>, no e.', pay: 'Yoni read the sentence!', hint: 'Is it a thing or an action?' },
twins: { advice: ['advise', 'advize'], advise: ['advice', 'advize'], breath: ['breathe', 'breth'], breathe: ['breath', 'breeth'], device: ['devise', 'devize'], devise: ['device', 'devize'], prophecy: ['prophesy', 'profecy'], prophesy: ['prophecy', 'profesy'] },
we3: { w: 'breathless', hint: 'Breath, then less.' },
par: { who: 'Moshe', pic: '/pics/alaska-snowy-mountain-forest.webp', alt: 'A huge snowy mountain in Alaska above a green forest and a lake',
 text: 'We went on a hike up a mountain. Abba gave us good advise. He said to breath slowly. At the top I was out of breathe. The view was breathtakeing. We had to devize a way down. Abba used a small devise to find the trail.',
 fix: [['advise', 'advice'], ['breath', 'breathe'], ['breathe', 'breath'], ['breathtakeing', 'breathtaking'], ['devize', 'devise'], ['devise', 'device']] },
oops: { say: 'Gavriel wrote advice for an action. Why is it wrong?', pic: '/pics/ws6-cast-gavriel.webp', alt: 'Gavriel',
 wrote: 'I <b>advice</b> you to wear a coat.', opts: ['The action is advise, with s.', 'Advice is the action: I advice you.', 'Both are spelled with c.'], right: 0, n: 's',
 why: 'An action: <b>advise</b>.', pay: 'advise!', w: 'advise' },
done: { say: 'I can choose advice or advise!', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box', home: 'Say one sentence with breath and one with breathe.' }
});
