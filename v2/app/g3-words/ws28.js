/* v2/app/g3-words/ws28.js: Level 3 Word Study, Unit 28 (Consonant + le syllables).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Units 25-26: cutting words into parts. Engine: ws-unit.js. Code: WS.G3.U28. */
WSU({
"id": "g3-ws28",
"skill": "I can split a word before the last consonant and le.",
"builds": "Level 3, Units 25-26: cutting words into parts",
"scene": {
"pic": "/pics/ws3-u28-candleshop.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-candle.webp",
"/pics/ws-w-marble.webp",
"/pics/ws-w-candle.webp",
"/pics/ws-w-bubble.webp",
"/pics/ws-w-candle.webp",
"/pics/ws-w-marble.webp",
"/pics/ws-w-candle.webp",
"/pics/ws-w-table.webp"
],
"size": 6,
"n": 8,
"at": [
[
9,
22
],
[
17,
22
],
[
9,
34
],
[
17,
34
],
[
9,
46
],
[
17,
46
],
[
40,
66
],
[
60,
66
]
],
"path": [
[
6,
12
],
[
94,
12
],
0
]
},
"at": {
"x": 50,
"y": 46,
"w": 44
},
"places": [
{
"x": 29.0,
"y": 64,
"w": 40.0,
"h": 30
},
{
"x": 71.0,
"y": 64,
"w": 40.0,
"h": 30
}
]
},
"groups": [
{
"bin": "first part short",
"tap": "short",
"tapSay": "Tap: the first part is short.",
"blank": "(?<=^[^aeiou]*[aeiou])[^aeiou]+(?=[^aeiou]le$)",
"words": [
"apple",
"candle",
"puzzle",
"simple",
"giggle"
],
"reTry": "Short first part, like #."
},
{
"bin": "first part says its name",
"tap": "long",
"tapSay": "Tap: the first part says its name.",
"blank": "(?<=^[^aeiou]*[aeiou]{1,2})(?=[^aeiou]le$)",
"words": [
"title",
"bugle",
"maple",
"cable",
"needle"
],
"reTry": "First part says its name, like #."
}
],
"SENT": {
"apple": "I ate an ___.",
"candle": "Light the ___.",
"puzzle": "We did a ___.",
"simple": "The game is ___.",
"title": "Read the ___ of the book.",
"bugle": "He blew the ___.",
"maple": "A ___ tree has red leaves.",
"cable": "Plug in the ___.",
"needle": "Sew with a ___.",
"giggle": "The baby will ___."
},
"CLUE": {
"title": "the name of a book",
"bugle": "a horn you blow",
"needle": "it has a tiny hole for thread",
"maple": "a tree with sweet sap",
"simple": "easy"
},
"RHY": [
[
"handle",
[
"candle",
"sandal"
],
[
"bugle",
"title"
]
],
[
"wiggle",
[
"giggle",
"jiggle"
],
[
"maple",
"needle"
]
],
[
"table",
[
"cable",
"fable"
],
[
"puzzle",
"apple"
]
]
],
"warm": [
[
"peanut",
"A peanut snack."
],
[
"corner",
"At the corner."
]
],
"review": [
[
"tiger",
"A tiger runs."
],
[
"muffin",
"A muffin for you."
]
],
"heart": [
[
"people",
"Many people came."
],
[
"whole",
"The whole class."
],
[
"done",
"I am done."
]
],
"sortSay": "Tap 🔊 to hear it. Is the first part short or long?",
"sortHint": "Cut before the last three letters. Say the first part.",
"hook": {
"label": "Shop",
"title": "The shop is ready for Chanukah!",
"pic": "/pics/ws3-u28-candleshop.webp",
"alt": "A candle and toy shop with empty shelves and snow outside",
"pair": [
{
"text": "can | <b>dle</b>"
},
{
"text": "ta | <b>ble</b>"
}
],
"point": "The le takes the letter before it."
},
"hookb": {
"kind": "pick",
"say": "Where do you cut it?",
"show": "<p class=\"spsent\">candle</p>",
"opts": [
"can | dle",
"cand | le"
],
"right": 0,
"n": "can | dle",
"why": "le takes the letter before it: dle. can | dle.",
"pay": "can | dle!"
},
"teach": [
{
"label": "closed",
"title": "Cut <em>puzzle</em>.",
"parts": [
"puz",
"zle"
],
"notes": [
"zle: le takes the z.",
"puz: short u."
],
"end": "puz | zle: two z's."
},
{
"label": "open",
"title": "Now <em>maple</em>.",
"parts": [
"ma",
"ple"
],
"notes": [
"ple: le takes the p.",
"ma: the a says its name."
],
"end": "ma | ple: one p."
},
{
"label": "team",
"title": "Now <em>needle</em>.",
"parts": [
"nee",
"dle"
],
"notes": [
"dle.",
"nee: ee is a team, long e."
],
"end": "nee | dle."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"giggle\"? Who's right?",
"show": "<p class=\"spsent\">The baby will ___.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "gigle"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "giggle"
}
],
"c": "giggel",
"right": 1,
"why": "gig | gle: short i, so two g's.",
"pay": "Avi wrote two g's!",
"hint": "Is the i short?"
},
"we3": {
"w": "cable",
"hint": "ca | ble: long a."
},
"par": {
"who": "Avi",
"pic": "/pics/ws3-u28-candleshop.webp",
"alt": "The candle shop",
"text": "We went to the shop. I saw a red candel. There was a big puzle. I ate an appel. The tittle of the book was funny. Zaidy blew a bugel. I took a neadle for Bubby.",
"fix": [
[
"candel",
"candle"
],
[
"puzle",
"puzzle"
],
[
"appel",
"apple"
],
[
"tittle",
"title"
],
[
"bugel",
"bugle"
],
[
"neadle",
"needle"
]
]
},
"oops": {
"say": "Dovid wrote mapple. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "A <b>mapple</b> tree has red leaves.",
"opts": [
"ma says its name: only one p.",
"It ends with el.",
"It needs ai."
],
"right": 0,
"n": "p",
"why": "ma | ple: long a, one p.",
"pay": "Maple has one p!",
"w": "maple"
},
"done": {
"say": "I can split words with le!",
"pic": "/pics/ws3-u28-candleshop.webp",
"alt": "The shop shelves full for Chanukah",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"say": {
"apple": "ap · ple",
"candle": "can · dle",
"puzzle": "puz · zle",
"simple": "sim · ple",
"title": "ti · tle",
"bugle": "bu · gle",
"maple": "ma · ple",
"cable": "ca · ble",
"needle": "nee · dle",
"giggle": "gig · gle"
},
"reteach": {
"way": "count back three letters from the end",
"teach": [
{
"label": "back3",
"title": "Count back 3 in <em>simple</em>.",
"parts": [
"sim",
"ple"
],
"notes": [
"e, l, p: three back. Cut there.",
"sim: short i."
],
"end": "sim | ple."
},
{
"label": "back3b",
"title": "Count back 3 in <em>title</em>.",
"parts": [
"ti",
"tle"
],
"notes": [
"e, l, t: cut there.",
"ti: long i."
],
"end": "ti | tle: one t."
}
]
}
});
