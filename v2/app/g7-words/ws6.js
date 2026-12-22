/* v2/app/g7-words/ws6.js: Level 7 Word Study, Unit 6 (word families: a silent letter you can hear). Code WS.G7.U06.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 5 (therm, hydr and path).
   New rule: some letters are silent, but a word from the same family lets you hear them: sign, signal (g); crumb, crumble (b);
   autumn, autumnal (n). Think of the family word to spell the silent letter.
   The sort hides the silent letter; the 🔊 cannot help (it is silent), so he must think of the family word. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 places: [ { x: 56, y: 5, w: 15, h: 12, top: true }, { x: 73.5, y: 5, w: 15, h: 12, top: true }, { x: 91, y: 5, w: 15, h: 12, top: true } ],
 at: { x: 22, y: 10, w: 24 },
 grows: { pieces: ['/pics/ws6-cut-paper.webp'], size: 6, n: 12, path: [[8,94],[60,94],0] } },
cast: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp' } ],
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws6', skill: 'I can spell a silent letter by its family word.', builds: 'Unit 5: therm, hydr and path', teams: 'gn|mb|mn|bt',
say: { sign: 'sign: silent g (signal)', design: 'design: silent g (designate)', resign: 'resign: silent g (resignation)', assign: 'assign: silent g (sign is inside: signal)',
 doubt: 'doubt: silent b (dubious)', crumb: 'crumb: silent b (crumble)', debt: 'debt: silent b (debit)',
 autumn: 'autumn: silent n (autumnal)', condemn: 'condemn: silent n (condemnation)', solemn: 'solemn: silent n (solemnity)',
 chronological: 'chron + o + log + i + cal', autograph: 'auto + graph', thermometer: 'therm + o + me + ter', hydrant: 'hydr + ant' },
groups: [
 { blank: 'g(?=n)', bin: 'silent g', tap: 'silent g', tapSay: 'Tap the words with a silent g.', words: ['sign', 'design', 'resign', 'assign'] },
 { blank: 'b(?=t|$)', bin: 'silent b', tap: 'silent b', tapSay: 'Tap the words with a silent b.', words: ['doubt', 'crumb', 'debt'] },
 { blank: 'n$', bin: 'silent n', tap: 'silent n', tapSay: 'Tap the words with a silent n.', words: ['autumn', 'condemn', 'solemn'] }
],
SENT: {
 sign: 'Stop at the red ___.', design: 'The ___ of our new sukkah was fancy.', resign: 'The coach will ___ after this year.', assign: 'The rebbe will ___ a page to read.',
 doubt: 'I have no ___ that he will come.', crumb: 'A ___ fell off the challah.', debt: 'He paid back his ___.',
 autumn: 'Leaves fall in the ___.', condemn: 'We all ___ stealing.', solemn: 'Yom Kippur is a ___ day.'
},
CLUE: { assign: 'to give someone a job to do', solemn: 'serious and quiet', condemn: 'to say something is very wrong', crumb: 'a tiny piece of bread', autumn: 'the season when leaves fall', debt: 'money you still owe' },
RHY: [ ['mine', ['sign', 'design'], ['sing', 'signal']], ['some', ['crumb', 'thumb'], ['crumble', 'same']], ['them', ['condemn', 'gem'], ['theme', 'solemn']] ],
warm: [ ['thermometer', 'The thermometer shows that it is cold.'], ['hydrant', 'The firefighters used the fire hydrant.'] ],
review: [ ['chronological', 'Put the events in chronological order.'], ['autograph', 'The author signed his autograph.'] ],
heart: [ ['listen', 'Listen to the story.'], ['wrist', 'He hurt his wrist.'] ],
sortSay: 'Sort by the silent letter.', sortHint: 'Think of the family word: signal, crumble, autumnal.',
hook: { label: 'Silent letters', title: 'Hear the silent letter.', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 pair: [ { text: 'A <b>sign</b> is painted on the road.', pic: '/pics/bike-lane-symbol-road.webp', alt: 'A white bicycle sign painted on a dark road' },
         { text: 'Red leaves fall in <b>autumn</b>.', pic: '/pics/autumn-forest-path-red-leaves.webp', alt: 'A path through a forest of trees with red and orange leaves' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ of our new sukkah was fancy.</p>', opts: ['desine', 'design'], right: 1, n: 'design',
 why: 'Think of designate: you hear the g. <b>design</b>.', pay: 'design!' },
teach: [
 { label: 'silent g', title: 'Watch me spell <em>sign</em>.', parts: ['si', 'g', 'n'], notes: ['You do not hear the g.', 'Think of <b>signal</b>: you hear the g.', 'So sign has a <b>g</b>.'], end: 'sign, signal: the g is there.' },
 { label: 'silent b', title: 'Now <em>crumb</em>.', parts: ['crum', 'b'], notes: ['You do not hear the b.', 'Think of <b>crumble</b>: you hear the b.'], end: 'crumb, crumble: the b is there.', we: { w: 'debt', hint: 'Think of debit: you hear the b.' } },
 { label: 'silent n', title: 'Now <em>solemn</em>.', parts: ['solem', 'n'], notes: ['You do not hear the n.', 'Think of <b>solemnity</b>: you hear the n.'], end: 'solemn, solemnity: the n is there.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">We all ___ stealing.</p>',
 opts: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'condemn' }, { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'condem' } ], right: 0, c: 'kondemn',
 why: 'Think of condemnation: you hear the n. <b>condemn</b>.', pay: 'Yoni heard the n!', hint: 'Think of condemnation.' },
we3: { w: 'resign', hint: 'It is re, then sign, with a silent g.' },
par: { who: 'Yosef', pic: '/pics/autumn-forest-path-red-leaves.webp', alt: 'A path through a forest of trees with red and orange leaves',
 text: 'In the autum we took a long walk. A sighn on the path showed the way. Abba brought challah, but only a crum was left. The trail had a pretty desine of red leaves. It was a quiet, solem walk. Nobody had to asine us a job.',
 fix: [['autum', 'autumn'], ['sighn', 'sign'], ['crum', 'crumb'], ['desine', 'design'], ['solem', 'solemn'], ['asine', 'assign']] },
oops: { say: 'Gavriel spelled debt as det. Why is it wrong?', pic: '/pics/ws6-cast-gavriel.webp', alt: 'Gavriel',
 wrote: 'He paid back his <b>det</b>.', opts: ['Think of debit: debt has a silent b.', 'Debt has a silent n, like autumn.', 'Debt has a silent g, like sign.'], right: 0, n: 'b',
 why: 'debt, debit: the b is there. <b>debt</b>.', pay: 'The b is silent!', w: 'debt' },
done: { say: 'I can spell silent letters in word families!', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques', home: 'Spell sign and signal. Which letter is silent?' }
});
