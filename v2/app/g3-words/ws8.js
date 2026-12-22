/* v2/app/g3-words/ws8.js: Level 3 Word Study, Unit 8 (Three-letter blends: shr, thr, scr, spl, squ, str).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 10: three-letter blends. Engine: ws-unit.js. Code: WS.G3.U08. */
WSU({
"id": "g3-ws8",
"skill": "I can spell words that start with shr, thr, scr, spl, squ and str.",
"builds": "Level 2, Unit 10: three-letter blends",
"scene": {
"pic": "/pics/ws3-u08-trainyard.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws3-g-traincar.webp",
"/pics/ws3-g-traincar.webp",
"/pics/ws3-g-traincar.webp",
"/pics/ws3-g-traincar.webp",
"/pics/ws3-g-traincar.webp",
"/pics/ws3-g-traincar.webp",
"/pics/ws3-g-traincar.webp",
"/pics/ws3-g-traincar.webp"
],
"size": 10,
"n": 5,
"at": [
[
35,
46
],
[
45,
46
],
[
55,
46
],
[
65,
46
],
[
75,
46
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
"y": 76,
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
"bin": "shr, thr",
"tap": "shr, thr",
"tapSay": "Tap the words with shr or thr.",
"blank": "^[st]hr",
"words": [
"shrank",
"shrink",
"thrill",
"throw"
],
"reTry": "shr or thr, like #."
},
{
"bin": "scr, spl",
"tap": "scr, spl",
"tapSay": "Tap the words with scr or spl.",
"blank": "^s[cp][rl]",
"words": [
"scrub",
"scrap",
"splat"
],
"reTry": "scr or spl, like #."
},
{
"bin": "squ, str",
"tap": "squ, str",
"tapSay": "Tap the words with squ or str.",
"blank": "^s(qu|tr)",
"words": [
"squint",
"squash",
"stream"
],
"reTry": "squ or str, like #."
}
],
"SENT": {
"shrank": "My shirt ___ in the wash.",
"shrink": "Hot water can ___ wool.",
"thrill": "The ride was a ___.",
"throw": "___ the ball to me.",
"scrub": "___ the pot clean.",
"scrap": "Write it on a ___ of paper.",
"splat": "The egg fell, ___!",
"squint": "I ___ in the sun.",
"squash": "Ima cooked ___ for supper.",
"stream": "Fish swim in the ___."
},
"CLUE": {
"stream": "a small river",
"squint": "to close your eyes part way",
"scrap": "a small piece",
"thrill": "a happy, excited feeling",
"shrink": "to get smaller"
},
"RHY": [
[
"grow",
[
"throw",
"snow"
],
[
"scrub",
"squint"
]
],
[
"tub",
[
"scrub",
"rub"
],
[
"stream",
"splat"
]
],
[
"wink",
[
"shrink",
"pink"
],
[
"thrill",
"squash"
]
]
],
"warm": [
[
"fence",
"Paint the fence."
],
[
"bridge",
"Cross the bridge."
]
],
"review": [
[
"shrub",
"The shrub is green."
],
[
"three",
"I have three books."
]
],
"heart": [
[
"water",
"Drink the water."
],
[
"answer",
"Say the answer."
],
[
"against",
"Lean against the wall."
]
],
"sortSay": "Tap 🔊 to hear it. How does the word start?",
"sortHint": "Say the start slowly: s... c... r...",
"hook": {
"label": "Train",
"title": "The train lost its cars!",
"pic": "/pics/ws3-u08-trainyard.webp",
"alt": "A train yard with an engine and empty track",
"pair": [
{
"text": "Clean it: <b>scrub</b>."
},
{
"text": "Down the <b>stream</b>."
}
],
"point": "Three sounds at the start: <b>s-c-r</b>, <b>s-t-r</b>."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">Fish swim in the ___.</p>",
"opts": [
"steam",
"stream"
],
"right": 1,
"n": "stream",
"why": "<b>s-t-r</b>: three sounds at the start. Steam leaves out the r.",
"pay": "Stream starts with str!"
},
"teach": [
{
"label": "scr",
"title": "<em>scrub</em>.",
"parts": [
"scr",
"u",
"b"
],
"notes": [
"s, c, r: three sounds.",
"Short u.",
"b."
],
"end": "Hear all three at the start."
},
{
"label": "thr",
"title": "Now <em>throw</em>.",
"parts": [
"thr",
"ow"
],
"notes": [
"th, then r.",
"Long o at the end: ow."
],
"end": "th is one sound, r is the next."
},
{
"label": "squ",
"title": "Now <em>squint</em>.",
"parts": [
"squ",
"i",
"nt"
],
"notes": [
"s, then qu: q always has u.",
"Short i.",
"n, t."
],
"end": "q is always with u."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"splat\"? Who's right?",
"show": "<p class=\"spsent\">The egg fell, ___!</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "splat"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "spat"
}
],
"c": "plat",
"right": 0,
"why": "s-p-l: three sounds at the start.",
"pay": "Chaim heard the l!",
"hint": "Say the start slowly."
},
"we3": {
"w": "shrink",
"hint": "sh, r, short i, nk."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws3-u08-trainyard.webp",
"alt": "The train yard",
"text": "We had to scub the train. I had to squnt in the sun. It was a thill to ride. I saw a steam by the track. My hat srank in the rain. I wrote on a scap of paper.",
"fix": [
[
"scub",
"scrub"
],
[
"squnt",
"squint"
],
[
"thill",
"thrill"
],
[
"steam",
"stream"
],
[
"srank",
"shrank"
],
[
"scap",
"scrap"
]
]
},
"oops": {
"say": "Naftali wrote sqush. Why is it wrong?",
"pic": "/pics/ws-pose-naftali-write.webp",
"alt": "Naftali",
"wrote": "Ima cooked <b>sqush</b> for supper.",
"opts": [
"The a is missing: s-qu-a-sh.",
"It ends with ch.",
"It needs a silent e."
],
"right": 0,
"n": "qua",
"why": "s-qu-a-sh: <b>squash</b>.",
"pay": "Squash has qu and a!",
"w": "squash"
},
"done": {
"say": "I can spell shr, thr, scr, spl, squ and str!",
"pic": "/pics/ws3-u08-trainyard.webp",
"alt": "The long train, all cars on",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "shr|thr|scr|spl|squ|str|nk|nt|ow|ea",
"reteach": {
"way": "stretch the start like a rubber band",
"teach": [
{
"label": "stretch",
"title": "Stretch the start of <em>stream</em>.",
"parts": [
"s",
"t",
"r",
"ea",
"m"
],
"notes": [
"sss.",
"t.",
"rrr.",
"long e: ea.",
"m."
],
"end": "Three letters before the vowel."
},
{
"label": "stretch2",
"title": "Now <em>splat</em>.",
"parts": [
"s",
"p",
"l",
"a",
"t"
],
"notes": [
"s.",
"p.",
"l.",
"a.",
"t."
],
"end": "s-p-l, then at."
}
]
}
});
