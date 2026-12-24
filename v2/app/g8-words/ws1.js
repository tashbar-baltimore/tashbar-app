/* v2/app/g8-words/ws1.js: Level 8 Word Study, Unit 1 (Latin roots ten, tain, ver). Code WS.G8.U01.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Level 7 Unit 14.
   New roots: ten and tain both mean hold (tenant holds a home; contain holds things in); ver means true (verify: show it is true).
   The sort hides the root: he hears ten, tain or ver and writes it. Engine: ../g2-words/ws-unit.js. Scene: P11, the courthouse plaques (docs/art-orders/WS6.md, WS6-2); the scene, its places and the page are in. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 places: [ { x: 56, y: 5, w: 15, h: 12, top: true }, { x: 73.5, y: 5, w: 15, h: 12, top: true }, { x: 91, y: 5, w: 15, h: 12, top: true } ],
 at: { x: 33, y: 13, w: 24 },
 grows: { pieces: ['/pics/ws6-cut-paper.webp'], size: 6, n: 12, path: [[8,94],[60,94],0] } },
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
todayPair: true,
id: 'g8-ws1', skill: 'I can spell words with the Latin roots ten, tain and ver.', builds: 'Level 7, Unit 14: mono, poly, multi, kilo, milli', teams: 'ten|tain|ver',
say: { tenant: 'ten + ant: holds a home', tenacious: 'ten + a + cious: holds on', retention: 're + ten + tion', detention: 'de + ten + tion',
 contain: 'con + tain: hold in', maintain: 'main + tain: hold up', obtain: 'ob + tain: get and hold', retain: 're + tain: hold back', sustain: 'sus + tain: hold up', entertain: 'en + ter + tain',
 verify: 'ver + i + fy: show it is true', verdict: 'ver + dict: say what is true', veracity: 'ver + a + ci + ty: truth', verifiable: 'ver + i + fi + a + ble',
 monorail: 'mono + rail: one', kilometer: 'kilo + me + ter', paragraph: 'para + graph', describe: 'de + scribe' },
groups: [
 { blank: 'ten', bin: 'ten: hold', tap: 'ten', tapSay: 'Tap the words with ten.', words: ['tenant', 'tenacious', 'retention', 'detention'] },
 { blank: 'tain', bin: 'tain: hold', tap: 'tain', tapSay: 'Tap the words with tain.', words: ['contain', 'maintain', 'obtain', 'retain', 'sustain', 'entertain'] },
 { blank: '^ver', bin: 'ver: true', tap: 'ver', tapSay: 'Tap the words with ver.', words: ['verify', 'verdict', 'veracity', 'verifiable'] }
],
SENT: {
 tenant: 'The ___ pays rent for the apartment.', tenacious: 'The ___ dog would not let go of the rope.', retention: 'Review every night for better ___ of the words.', detention: 'He was late again, so he got ___.',
 contain: 'These boxes ___ old newspapers.', maintain: 'The custodian will ___ the boiler all winter.', obtain: 'You must ___ a pass to visit the archive.', retain: 'Read the words three times to ___ them in your head.', sustain: 'Food and water ___ the hikers on the long trail.', entertain: 'The clown came to ___ the children in the hospital.',
 verify: 'Call the shul to ___ the time of the shiur.', verdict: 'The judge read the ___: not guilty.', veracity: 'The editor checked the ___ of every fact.', verifiable: 'A good news story uses facts that are ___.'
},
CLUE: { tenant: 'a person who rents a home', tenacious: 'holding on and not giving up', sustain: 'to keep something going', verify: 'to check that it is true', verdict: 'what a judge decides', veracity: 'truth' },
RHY: [ ['rain', ['contain', 'maintain'], ['content', 'captain']], ['fly', ['verify', 'deny'], ['very', 'verb']], ['mention', ['retention', 'detention'], ['tenant', 'mansion']] ],
warm: [ ['monorail', 'We rode a monorail at the zoo.'], ['kilometer', 'We ran one kilometer in the race.'] ],
review: [ ['paragraph', 'Read the first paragraph of the story.'], ['describe', 'Can you describe the new shul?'] ],
heart: [ ['guarantee', 'The new watch has a guarantee.'], ['rhythm', 'Clap to the rhythm of the song.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Do you hear ten, tain or ver?',
hook: { label: 'Roots ten, tain, ver', title: 'Ten and tain mean hold. Ver means true.', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 pair: [ { text: 'The judge reads the <b>verdict</b>.', pic: '/pics/courtroom-judge-bench-wood.webp', alt: 'An empty courtroom with the judge\u2019s tall wooden bench' },
         { text: 'Oil the chain to <b>maintain</b> the bike.', pic: '/pics/bicycle-chain-back-wheel.webp', alt: 'The back wheel of a bicycle, with the chain and a pedal' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The custodian will ___ the boiler.</p>', opts: ['maintane', 'maintain'], right: 1, n: 'tain',
 why: 'Main + tain: hold it up. <b>maintain</b>.', pay: 'maintain!' },
teach: [
 { label: 'ten', title: 'Watch me spell <em>tenant</em>.', parts: ['ten', 'ant'], notes: ['The root <b>ten</b> means hold.', 'A tenant holds a home he rents.'], end: 'ten + ant: tenant.' },
 { label: 'tain', title: 'Now <em>contain</em>.', parts: ['con', 'tain'], notes: ['The root <b>tain</b> also means hold.', 'A box contains: it holds things in.'], end: 'con + tain: contain.' },
 { label: 'ver', title: 'Now <em>verify</em>.', parts: ['ver', 'i', 'fy'], notes: ['The root <b>ver</b> means true.', 'Verify: show that it is true.'], end: 'ver + i + fy: verify.' }
],
reteach: { way: 'Hold it, then check it', teach: [
 { title: 'Hold: <em>retain</em>.', parts: ['re', 'tain'], notes: ['A sponge holds water.', 'Hold back: <b>re + tain</b>.'], end: 'Hold: ten or tain.' },
 { title: 'True: <em>verdict</em>.', parts: ['ver', 'dict'], notes: ['The judge says what is true.', 'True + say: <b>ver + dict</b>.'], end: 'True: ver.' } ] },
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">You must ___ a pass to visit the archive.</p>',
 opts: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'obtane' }, { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'obtain' } ], right: 1, c: 'obtian',
 why: 'Ob + tain: the root tain. <b>obtain</b>.', pay: 'Benny wrote tain!', hint: 'The root is tain.' },
we3: { w: 'entertain', hint: 'En, ter, then the root tain.' },
par: { who: 'Akiva', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 text: 'Our class visited the old courthouse. A guide came to entertane us with stories. One plaque told of a tennant who went to court. The judge gave his verdick fast. Our editor wanted to verafy every fact. He asked us to retane our notes. Each page must contane the date.',
 fix: [['entertane', 'entertain'], ['tennant', 'tenant'], ['verdick', 'verdict'], ['verafy', 'verify'], ['retane', 'retain'], ['contane', 'contain']] },
oops: { say: 'Eli spelled sustain as sustane. Why is it wrong?', pic: '/pics/ws6-cast-eli.webp', alt: 'Eli',
 wrote: 'Food and water <b>sustane</b> the hikers.', opts: ['The root is tain: it holds up.', 'The root is tane: it holds up.', 'The root is ten: susten.'], right: 0, n: 'tain',
 why: 'sus + tain: <b>sustain</b>.', pay: 'The root tain!', w: 'sustain' },
done: { say: 'I can spell ten, tain and ver words!', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques', home: 'Find a word with tain in a newspaper. What does it hold?' }
});
