/* v2/app/g4-words/ws6.js: Grade 4 Word Study, Unit 6 (Prefixes). Code WS.G4.U06.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 6: her skill and words (unblock unlock rewash incorrect subway).
   Added (same pattern, until the full list is in): unpack, unsafe, refill, retell, redo, incomplete, submarine. Our own sentences.
   PLAIN-WORDS-TAUGHT: prefix (the first Watch me: a part at the front is a prefix).
   New rule: a prefix goes in front of a base word and changes its meaning. Spell the prefix, then spell the base word the same as always.
   un- means "not" or "undo", in- means "not", re- means "again", sub- means "under". Builds on: Unit 5 (long o). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws6', skill: 'I can spell words with prefixes.', builds: 'Unit 1: short vowels (un, re, in, sub go in front of words he can spell)',
say: { unblock: 'un + block', unlock: 'un + lock', unpack: 'un + pack', unsafe: 'un + safe', rewash: 're + wash', refill: 're + fill', retell: 're + tell', redo: 're + do',
 incorrect: 'in + correct', incomplete: 'in + complete', subway: 'sub + way', submarine: 'sub + marine' },
groups: [
 { bin: 'not, undo', tap: 'a prefix that means not or undo', tapSay: 'Tap words whose prefix means not or undo.', words: ['unblock', 'unlock', 'unpack', 'unsafe', 'incorrect', 'incomplete'] },
 { bin: 'again', tap: 'a prefix that means again', tapSay: 'Tap words whose prefix means again.', words: ['rewash', 'refill', 'retell', 'redo'] },
 { bin: 'under', tap: 'a prefix that means under', tapSay: 'Tap words whose prefix means under.', words: ['subway', 'submarine'] }
],
SENT: {
 unblock: 'Move the bikes to ___ the door.', unlock: 'Abba will ___ the shul in the morning.', unpack: 'We ___ our bags after the trip.', unsafe: 'It is ___ to cross on a red light.',
 rewash: 'The cup is still dirty. Please ___ it.', refill: 'Can you ___ my cup with water?', retell: 'Can you ___ the story in your own words?', redo: 'I made a mistake, so I will ___ it.',
 incorrect: 'One answer was ___, so I fixed it.', incomplete: 'My work is ___. I need two more lines.', subway: 'We rode the ___ under the city.', submarine: 'A ___ can go deep under the sea.'
},
CLUE: { unlock: 'to open with a key', refill: 'to fill again', incorrect: 'not right', subway: 'a train under the ground', unsafe: 'not safe', retell: 'to tell again', submarine: 'a boat that goes under water', incomplete: 'not finished' },
RHY: [ ['clock', ['unlock', 'block'], ['black', 'redo']], ['hill', ['refill', 'still'], ['hall', 'unsafe']], ['bell', ['retell', 'spell'], ['ball', 'subway']], ['back', ['unpack', 'snack'], ['book', 'refill']], ['will', ['refill', 'still'], ['wall', 'unlock']] ],
warm: [ ['coach', 'Our coach taught us to throw.'], ['bolt', 'Lock the door with the bolt.'] ],
review: [ ['height', 'Measure the height of the door.'], ['valley', 'A river runs through the valley.'] ],
heart: [ ['answer', 'Write the answer.'], ['wrong', 'That answer is wrong.'], ['through', 'We walked through the park.'] ],
sortSay: 'Sort by what the prefix means.', sortHint: 'Un means not or undo. In means not. Re means again. Sub means under.',
/* THE SCENE (WS4, order WS4-1 #6, arrived 2026-12-21): the basement workshop. He puts each word on the panel of what its front part means and writes each word on the green mat. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-basement-lab.webp', alt: 'A basement workshop: a boy in goggles points at five blank panels on a pegboard',
 places: [ { x: 30.5, y: 38, w: 18, h: 22 }, { x: 56.5, y: 38, w: 18, h: 22 }, { x: 82, y: 38, w: 18, h: 22 } ],
 at: { x: 51, y: 87, w: 40 },
 grows: { pieces: ['/pics/ws-w-submarine.webp', '/pics/ws-w-screw.webp', '/pics/ws-w-robot.webp', '/pics/ws-w-radio.webp'], size: 7, n: 10, path: [[60, 96], [96, 96], 0] } },
today: 'Add a part to the front.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' }, { name: 'Dovid', pic: '/pics/ws4-pose-dovid-cheer.webp' } ],
hook: { label: 'The locked door', title: 'A part at the front.', pic: '/pics/ws4-sc-basement-lab.webp', alt: 'A boy points at blank panels in a basement workshop',
 pair: [ { text: 'Abba will <b>unlock</b> the door.', pic: '/pics/ws-w-lock.webp', alt: 'A closed brass padlock' },
         { text: 'The <b>submarine</b> goes under the sea.', pic: '/pics/ws-w-submarine.webp', alt: 'A yellow submarine under the sea' } ],
 point: 'Un and sub are prefixes. Un means not, or undo it. Sub means under.' },
hookb: { kind: 'pick', say: 'Which word means to open with a key?', show: '<p class="spsent">The prefix un means undo.</p>', opts: ['unlock', 'relock'], right: 0, n: 'unlock',
 why: '<b>un</b> + lock: undo the lock. <b>Unlock</b>.', pay: 'The prefix un means undo!' },
teach: [
 { label: 'un-', title: 'Watch me spell <em>unlock</em>.', parts: ['un', 'l', 'o', 'ck'], notes: ['A part at the front is a prefix. Here: <b>un</b>. It means undo.', '/l/. Write <b>l</b>.', 'Short o. Write <b>o</b>.', '/k/ at the end of a short word, after a short vowel. Usually <b>ck</b>.'], end: 'un + lock: unlock. The prefix in means not too: incorrect.', we: { w: 'unpack', hint: 'un + pack. Keep pack whole.' } },
 { label: 're-', title: 'Now <em>refill</em>.', parts: ['re', 'f', 'i', 'll'], notes: ['The prefix: <b>re</b>. It means again.', '/f/. Write <b>f</b>.', 'Short i. Write <b>i</b>.', '/l/ at the end of a short word, after a short vowel. Usually <b>ll</b>.'], end: 're + fill: fill again. Refill.', we: { w: 'retell', hint: 're + tell: tell again.' } },
 { label: 'sub-', title: 'Now <em>subway</em>.', parts: ['sub', 'w', 'ay'], notes: ['The prefix: <b>sub</b>. It means under.', '/w/. Write <b>w</b>.', 'Long a at the end. Write <b>ay</b>.'], end: 'sub + way: a train under the ground. Subway.', we: { w: 'submarine', hint: 'sub + marine. Marine ends with ine.' } }
],
who: { kind: 'who', say: 'How do you spell "incorrect"? Who\u2019s right?', show: '<p class="spsent">One answer was ___, so I fixed it.</p>',
 opts: [ { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'incorrect' }, { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'incorect' } ], right: 0, c: 'encorrect',
 why: 'Spell the prefix, then the whole word: in + <b>correct</b>. Two r\u2019s: <b>incorrect</b>.', pay: 'Avrumi kept correct whole!', hint: 'in + correct. Spell correct the usual way.' },
we3: { w: 'unpack', hint: 'Spell it: un, then pack.' },
par: { who: 'Yehuda', pic: '/pics/blue-front-door-yellow-house.webp', alt: 'A blue front door',
 text: 'We came home on the subwey. I had to unlok the door. Then I had to unpak my bag. My homework was uncomplete. I had one incorect answer. I had to reddo it.',
 fix: [['subwey', 'subway'], ['unlok', 'unlock'], ['unpak', 'unpack'], ['uncomplete', 'incomplete'], ['incorect', 'incorrect'], ['reddo', 'redo']] },
oops: { say: 'Binyamin spelled refill as reefill. Why is it wrong?', pic: '/pics/core-c45-cast-binyamin.webp', alt: 'Binyamin',
 wrote: 'Can you <b>reefill</b> my cup with water?', opts: ['The prefix is re: just r and e.', 'refill needs a silent e.', 'refill has one l.'], right: 0, n: 're',
 why: 're + fill: <b>refill</b>.', pay: 'The prefix re is just r, e!', w: 'refill' },
done: { say: 'I can spell words with prefixes!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one. Tell what the prefix means.' }
});
