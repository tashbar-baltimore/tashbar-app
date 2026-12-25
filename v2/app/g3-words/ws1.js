/* v2/app/g3-words/ws1.js: Level 3 Word Study, Unit 1 (Short vowels in words with blends).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 3: two-letter blends. Engine: ws-unit.js. Code: WS.G3.U01. */
WSU({
"id": "g3-ws1",
"skill": "I can spell short-vowel words with two sounds together.",
"builds": "Level 2, Unit 3: two-letter blends",
"scene": {
"pic": "/pics/ws3-u01-hardware.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-screw.webp",
"/pics/ws-w-nail.webp",
"/pics/ws-w-rope.webp",
"/pics/ws-w-pipe.webp",
"/pics/ws-w-key.webp",
"/pics/ws-w-lock.webp",
"/pics/ws-w-ladder.webp",
"/pics/ws-w-wedge.webp"
],
"size": 6,
"n": 8,
"at": [
[
22,
16
],
[
34,
16
],
[
46,
16
],
[
58,
16
],
[
22,
34
],
[
34,
34
],
[
46,
34
],
[
58,
34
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
"x": 22.0,
"y": 64,
"w": 26.0,
"h": 30
},
{
"x": 50.0,
"y": 64,
"w": 26.0,
"h": 30
},
{
"x": 78.0,
"y": 64,
"w": 26.0,
"h": 30
}
]
},
"groups": [
{
"bin": "short i",
"tap": "i",
"tapSay": "Tap the words with short i.",
"blank": "(?<=^[^aeiou]+)[aeiou]",
"words": [
"crisp",
"cliff",
"drift"
],
"reTry": "Short i, like #."
},
{
"bin": "short u",
"tap": "u",
"tapSay": "Tap the words with short u.",
"blank": "(?<=^[^aeiou]+)[aeiou]",
"words": [
"chunk",
"plump",
"trunk"
],
"reTry": "Short u, like #."
},
{
"bin": "short a, e, o",
"tap": "aeo",
"tapSay": "Tap the short a, e and o words.",
"blank": "(?<=^[^aeiou]+)[aeiou]",
"words": [
"stamp",
"blend",
"swept",
"frost"
],
"reTry": "Short a, e or o, like #."
}
],
"SENT": {
"stamp": "Put a ___ on the letter.",
"blend": "Mix and ___ the paint.",
"crisp": "The apple is ___.",
"chunk": "He ate a ___ of cheese.",
"plump": "The ___ hen sat still.",
"frost": "There is ___ on the grass.",
"swept": "Dovid ___ the floor.",
"cliff": "Do not go near the ___.",
"trunk": "The tree has a thick ___.",
"drift": "The boat will ___ away."
},
"CLUE": {
"stamp": "it goes on a letter you mail",
"frost": "ice on the grass on a cold day",
"cliff": "a high wall of rock",
"trunk": "the thick part of a tree",
"swept": "cleaned with a broom"
},
"RHY": [
[
"lamp",
[
"stamp",
"damp"
],
[
"trunk",
"blend"
]
],
[
"skunk",
[
"chunk",
"trunk"
],
[
"crisp",
"cliff"
]
],
[
"send",
[
"blend",
"spend"
],
[
"frost",
"plump"
]
]
],
"warm": [
[
"wish",
"Make a wish."
],
[
"clap",
"Clap your hands."
]
],
"review": [
[
"grass",
"Sit on the grass."
],
[
"milk",
"Pour the milk."
]
],
"heart": [
[
"again",
"Do it again."
],
[
"very",
"It is very cold."
],
[
"would",
"Would you help me?"
]
],
"sortSay": "Tap 🔊 to hear it. Which short vowel?",
"sortHint": "Say it slowly. Listen to the middle.",
"hook": {
"label": "Bins",
"title": "The bins are mixed up!",
"pic": "/pics/ws3-u01-hardware.webp",
"alt": "An empty hardware store with blank bin tags",
"pair": [
{
"text": "Stamp the tag."
},
{
"text": "Fill the <b>trunk</b>."
}
],
"point": "Listen for every sound: <b>s-t-a-m-p</b>."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">Put a ___ on the letter.</p>",
"opts": [
"stamp",
"stap"
],
"right": 0,
"n": "stamp",
"why": "<b>s-t-a-m-p</b>: five sounds. Stap leaves out the m.",
"pay": "Every sound has a letter!"
},
"teach": [
{
"label": "start",
"title": "<em>frost</em>.",
"parts": [
"fr",
"o",
"st"
],
"notes": [
"f, r: two sounds at the start.",
"Short o.",
"s, t: two sounds at the end."
],
"end": "Five sounds, five letters."
},
{
"label": "end",
"title": "Now <em>trunk</em>.",
"parts": [
"tr",
"u",
"nk"
],
"notes": [
"t, r at the start.",
"Short u.",
"n, k at the end. Hear the n."
],
"end": "Do not leave out the n."
},
{
"label": "ff",
"title": "Now <em>cliff</em>.",
"parts": [
"cl",
"i",
"ff"
],
"notes": [
"c, l at the start.",
"Short i.",
"f at the end. Write two f's. But the word <b>if</b> has one f."
],
"end": "Short vowel, then f at the end: most often ff."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"plump\"? Who's right?",
"show": "<p class=\"spsent\">The ___ hen sat still.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "plup"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "plump"
}
],
"c": "pump",
"right": 1,
"why": "p-l-u-m-p: hear the l and the m.",
"pay": "Chaim heard every sound!",
"hint": "Say it slowly. How many sounds?"
},
"we3": {
"w": "swept",
"hint": "Five sounds: s-w-e-p-t."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws3-u01-hardware.webp",
"alt": "The hardware store",
"text": "I swet the floor. A cold frot was on the glass. I had a crip apple. I sat on a big truk. Then I put a stap on a note. I ate a chuk of cheese.",
"fix": [
[
"swet",
"swept"
],
[
"frot",
"frost"
],
[
"crip",
"crisp"
],
[
"truk",
"trunk"
],
[
"stap",
"stamp"
],
[
"chuk",
"chunk"
]
]
},
"oops": {
"say": "Dovid wrote clif. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Do not go near the <b>clif</b>.",
"opts": [
"Short vowel, then f at the end: most often ff.",
"He left out the l.",
"Cliff ends with e."
],
"right": 0,
"n": "ff",
"why": "Short i, then f: most often <b>ff</b>. cl-i-ff. But the word <b>if</b> has one f.",
"pay": "Cliff has ff!",
"w": "cliff"
},
"done": {
"say": "I can spell two sounds together!",
"pic": "/pics/ws3-u01-hardware.webp",
"alt": "The hardware store, bins full",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "st|sp|mp|nk|nd|ft|fr|tr|cl|bl|sw|pl|ch",
"reteach": {
"way": "tap a finger for each sound",
"teach": [
{
"label": "fingers",
"title": "Count the sounds on your fingers.",
"parts": [
"d",
"r",
"i",
"f",
"t"
],
"notes": [
"One finger: d.",
"Two: r.",
"Three: i.",
"Four: f.",
"Five: t."
],
"end": "Five fingers, five letters: drift."
},
{
"label": "fingers2",
"title": "Now <em>chunk</em>.",
"parts": [
"ch",
"u",
"n",
"k"
],
"notes": [
"ch: one sound, two letters.",
"u.",
"n. Do not skip it.",
"k."
],
"end": "Four sounds: ch-u-n-k."
}
]
}
});
