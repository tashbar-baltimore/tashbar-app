/* v2/app/g4-words/ws19.js: Grade 4 Word Study, Unit 19 (Diphthongs /oi/ and /ou/). Code WS.G4.U19.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 19: her skill and words (noises destroy pound wound frown).
   Added (same pattern, until the full list is in): coin, point, enjoy, loud, cloud, crowd, town. Our own sentences.
   New rule: /oi/ is oi in the middle of a word (coin) and oy at the end (enjoy). /ou/ is ou in the middle, often before nd or d (pound, loud); ow at the end or before just n or l (frown, growl). crowd is a word to learn.
   wound here means "turned the key" (/ou/), not a cut. Builds on: Unit 18. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws19', skill: 'I can spell oi, oy, ou and ow.', builds: 'Unit 18: the oo sounds in moon and book', teams: 'oi|oy|ou|ow|es|nd',
say: { destroy: 'd · e · s · t · r · oy', crowd: 'c · r · ow · d (learn this one: ow before d)', wound: 'w · ou · n · d (wound up, like a clock)', noises: 'n · oi · s · es' },
groups: [
 { blank: 'oi|oy', bin: 'oi, oy', tap: 'oi or oy', tapSay: 'Tap the words with oi or oy.', reSay: 'Look. oy at the end, oi inside.', reTry: 'Where does the sound sit? Spell it like #.', words: ['noises', 'coin', 'point', 'destroy', 'enjoy'] },
 { blank: 'ou', bin: 'ou', tap: 'ou', tapSay: 'Tap the words with ou.', reSay: 'Look. ou inside the word.', reTry: 'Spell it with ou, like #.', words: ['pound', 'sound', 'loud', 'cloud'] },
 { blank: 'ow', bin: 'ow', tap: 'ow', tapSay: 'Tap the words with ow.', reSay: 'Look. ow at the end, or before n or l.', reTry: 'Spell it with ow, like #.', words: ['frown', 'crowd', 'town', 'growl'] }
],
SENT: {
 sound: 'I heard a loud ___.',
 noises: 'We heard strange ___ in the attic.', coin: 'I put a ___ in the tzedakah box.', point: 'Don’t ___ at people.', destroy: 'A big wave can ___ a sand castle.', enjoy: 'I ___ learning with my chavrusa.',
 pound: 'Buy a ___ of apples.', wound: 'Zeidy ___ up the old clock.', loud: 'The music is too ___.', cloud: 'A dark ___ hid the sun.',
 frown: 'Why the ___? Are you sad?', crowd: 'A big ___ came to the parade.', town: 'We live in a small ___.', growl: 'I heard the dog ___.'
},
CLUE: { destroy: 'to wreck or ruin', wound: 'turned around and around', pound: 'a weight, 16 ounces', frown: 'a sad or angry face', crowd: 'lots of people together', noises: 'sounds' },
RHY: [ ['boy', ['enjoy', 'toy'], ['bay', 'coin']], ['boil', ['soil', 'coil'], ['bowl', 'point']], ['round', ['pound', 'found'], ['rind', 'cloud']], ['down', ['frown', 'town'], ['dawn', 'loud']], ['proud', ['loud', 'cloud'], ['prod', 'growl']] ],
warm: [ ['mood', 'I am in a good mood.'], ['stew', 'The stew is hot.'] ],
review: [ ['easily', 'He won easily.'], ['wrist', 'My wrist hurts.'] ],
heart: [ ['young', 'My brother is young.'], ['country', 'We love our country.'], ['touch', 'Don’t touch it.'] ],
/* THE SCENE (WS4): the Lag BaOmer parade on Glen Avenue (order WS4-1 #19). Each word goes on the banner of its sound team; he
   writes each word on the last banner; flags and coins for tzedakah gather on the street. */
scene: { pic: '/pics/ws4-sc-parade.webp', alt: 'The Lag BaOmer parade on Glen Avenue: boys carry four blank banners, a crowd watches, a float behind',
 places: [ { x: 20, y: 22, w: 21, h: 22 }, { x: 41, y: 22, w: 21, h: 22 }, { x: 64, y: 22, w: 21, h: 22 } ],
 at: { x: 84, y: 24, w: 26 },
 grows: { pieces: ['/pics/ws4-cut-flag.webp', '/pics/ws-w-coin.webp', '/pics/ws-w-cloud.webp'], size: 6, n: 9, path: [[30, 93], [80, 93], 0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word on its banner.', sortHint: 'Tap 🔊. Is it oi, oy, ou or ow?',
hook: { label: 'The parade', title: 'Two teams, two sounds.', pic: '/pics/ws4-sc-parade.webp', alt: 'The Lag BaOmer parade',
 pair: [ { text: 'Moshe found a <b>coin</b>.', pic: '/pics/ws-w-coin.webp', alt: 'A plain gold coin with no writing' },
         { text: 'The <b>cow</b> eats grass.', pic: '/pics/brown-white-cow-field.webp', alt: 'A brown and white cow standing in a green field' } ],
 point: 'Coin has oi, the sound in boy. Cow has ow, the sound in out.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">I ___ learning with my chavrusa.</p>', opts: ['enjoi', 'enjoy'], right: 1, n: 'enjoy',
 why: 'At the end of a word, /oi/ is <b>oy</b>: <b>enjoy</b>.', pay: 'It is oy at the end!' },
teach: [
 { label: 'oi, oy', title: 'Watch me spell <em>destroy</em>.', parts: ['d', 'e', 's', 't', 'r', 'oy'], notes: ['/d/. Write <b>d</b>.', 'A quick e. Write <b>e</b>.', '/s/. Write <b>s</b>.', '/t/. Write <b>t</b>.', '/r/. Write <b>r</b>.', '/oi/ at the end. Write <b>oy</b>.'], end: 'At the end: oy. Destroy.' },
 { label: 'ou', title: 'Now <em>pound</em>.', parts: ['p', 'ou', 'n', 'd'], notes: ['/p/. Write <b>p</b>.', '/ou/ in the middle, before nd. Write <b>ou</b>.', '/n/. Write <b>n</b>.', '/d/. Write <b>d</b>.'], end: 'The ou is often in the middle: pound. (Crowd and flower use ow.)' },
 { label: 'ow', title: 'Now <em>frown</em>.', parts: ['f', 'r', 'ow', 'n'], notes: ['/f/. Write <b>f</b>.', '/r/. Write <b>r</b>.', '/ou/ before just n. Here it is <b>ow</b>. Like town and growl.', '/n/. Write <b>n</b>.'], end: 'Before just n or l, often ow: frown. (Noun and foul use ou.)' }
],
who: { kind: 'who', say: 'How do you spell "noises"? Who’s right?', show: '<p class="spsent">We heard strange ___ in the attic.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-c45-cast-dovid.webp', say: 'noises' }, { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'noyses' } ], right: 0, c: 'noizes',
 why: 'Here /oi/ is in the middle, so <b>oi</b>: <b>noises</b>. (Royal is a rare one with oy.)', pay: 'Dovid used oi!', hint: 'Is /oi/ in the middle or at the end?' },
we3: { w: 'cloud', hint: 'Spell it: c, l, then ou, then d.' },
par: { who: 'Yehuda', pic: '/pics/ws4-sc-parade.webp', alt: 'The parade',
 text: 'I put a coyn in the tzedakah box. It made a lowd clink. A big crowed was in shul. I did not frawn. I enjoi giving. Zeidy wownd up the old clock.',
 fix: [['coyn', 'coin'], ['lowd', 'loud'], ['crowed', 'crowd'], ['frawn', 'frown'], ['enjoi', 'enjoy'], ['wownd', 'wound']] },
oops: { say: 'Dovid spelled town as toun. Why is it wrong?', pic: '/pics/core-c45-cast-dovid.webp', alt: 'Dovid',
 wrote: 'We live in a small <b>toun</b>.', opts: ['/ou/ before just n is usually ow, like frown.', 'Town ends with e.', 'Town has oi.'], right: 0, n: 'ow',
 why: 'Before just n: ow. <b>Town</b>, like down and frown.', pay: 'It is ow before n!', w: 'town' },
done: { say: 'I can spell oi, oy, ou and ow!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
