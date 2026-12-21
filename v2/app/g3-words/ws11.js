/* v2/app/g3-words/ws11.js: Level 3 Word Study, Unit 11 (r-controlled er, ir, ur).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 17: er, ir, ur, or. Engine: ws-unit.js. Code: WS.G3.U11. */
WSU({
"id": "g3-ws11",
"skill": "I can spell words with er, ir and ur.",
"builds": "Level 2, Unit 17: er, ir, ur, or",
"scene": {
"pic": "/pics/ws3-u11-birdpark.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-bird.webp",
"/pics/ws-w-robin.webp",
"/pics/ws-w-eagle.webp",
"/pics/ws-w-heron.webp",
"/pics/ws-w-bird.webp",
"/pics/ws-w-robin.webp",
"/pics/ws-w-eagle.webp",
"/pics/ws-w-heron.webp"
],
"size": 6,
"n": 8,
"at": [
[
8,
18
],
[
14,
18
],
[
44,
18
],
[
52,
18
],
[
76,
18
],
[
84,
18
],
[
11,
12
],
[
48,
12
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
"bin": "er",
"tap": "er",
"tapSay": "Tap the words with er.",
"blank": "er",
"words": [
"fern",
"germ",
"perch"
],
"reTry": "er, like #."
},
{
"bin": "ir",
"tap": "ir",
"tapSay": "Tap the words with ir.",
"blank": "ir",
"words": [
"bird",
"dirt",
"third"
],
"reTry": "ir, like #."
},
{
"bin": "ur",
"tap": "ur",
"tapSay": "Tap the words with ur.",
"blank": "ur",
"words": [
"burn",
"nurse",
"purse",
"turtle"
],
"reTry": "ur, like #."
}
],
"SENT": {
"fern": "A green ___ grew by the rock.",
"germ": "A ___ can make you sick.",
"perch": "The bird sat on its ___.",
"bird": "A ___ sang.",
"dirt": "Plant it in the ___.",
"third": "I came in ___.",
"burn": "Do not ___ the toast.",
"nurse": "The ___ gave me a shot.",
"purse": "Bubby keeps her money in her ___.",
"turtle": "The ___ is slow."
},
"CLUE": {
"germ": "a tiny thing that can make you sick",
"perch": "a branch where a bird sits",
"third": "after second",
"turtle": "it has a shell on its back",
"fern": "a green plant with soft leaves"
},
"RHY": [
[
"heard",
[
"third",
"bird"
],
[
"fern",
"purse"
]
],
[
"turn",
[
"burn",
"churn"
],
[
"dirt",
"germ"
]
],
[
"worse",
[
"nurse",
"purse"
],
[
"perch",
"turtle"
]
]
],
"warm": [
[
"barn",
"The barn is red."
],
[
"shore",
"Walk on the shore."
]
],
"review": [
[
"her",
"I gave her a pen."
],
[
"fur",
"The cat has soft fur."
]
],
"heart": [
[
"early",
"Wake up early."
],
[
"word",
"Read the word."
],
[
"work",
"I did my work."
]
],
"sortSay": "Tap 🔊 to hear it. Which nest: er, ir or ur?",
"sortHint": "They sound the same. Think of the word.",
"hook": {
"label": "Birds",
"title": "The birds lost their nests!",
"pic": "/pics/ws3-u11-birdpark.webp",
"alt": "A bird park with three empty nests",
"pair": [
{
"text": "A <b>bird</b> on a <b>perch</b>."
},
{
"text": "A slow <b>turtle</b>."
}
],
"point": "<b>er</b>, <b>ir</b>, <b>ur</b> all sound the same."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">A ___ sang.</p>",
"opts": [
"burd",
"bird"
],
"right": 1,
"n": "bird",
"why": "Bird is spelled with <b>ir</b>. You must know the word.",
"pay": "Bird has ir!"
},
"teach": [
{
"label": "er",
"title": "<em>fern</em>.",
"parts": [
"f",
"er",
"n"
],
"notes": [
"f.",
"er.",
"n."
],
"end": "Fern has er."
},
{
"label": "ir",
"title": "Now <em>third</em>.",
"parts": [
"th",
"ir",
"d"
],
"notes": [
"th.",
"ir, like first.",
"d."
],
"end": "First, third: ir."
},
{
"label": "ur",
"title": "Now <em>turtle</em>.",
"parts": [
"tur",
"tle"
],
"notes": [
"tur: ur.",
"tle."
],
"end": "Turtle has ur."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"nurse\"? Who's right?",
"show": "<p class=\"spsent\">The ___ helped me.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "nerse"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "nurse"
}
],
"c": "nirse",
"right": 1,
"why": "Nurse and purse: <b>ur</b>.",
"pay": "Dovid wrote ur!",
"hint": "It rhymes with purse."
},
"we3": {
"w": "perch",
"hint": "p, er, ch."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws3-u11-birdpark.webp",
"alt": "The bird park",
"text": "A burd sat on a pirch. A turtel came by. I got durt on my hands. Wash off the jerm! I came in therd in the race.",
"fix": [
[
"burd",
"bird"
],
[
"pirch",
"perch"
],
[
"turtel",
"turtle"
],
[
"durt",
"dirt"
],
[
"jerm",
"germ"
],
[
"therd",
"third"
]
]
},
"oops": {
"say": "Avi wrote birn. Why is it wrong?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "Do not <b>birn</b> the toast.",
"opts": [
"Burn is spelled with ur, like turn.",
"It needs two n's.",
"It ends with e."
],
"right": 0,
"n": "ur",
"why": "Burn, turn: <b>ur</b>.",
"pay": "Burn has ur!",
"w": "burn"
},
"done": {
"say": "I can spell er, ir and ur!",
"pic": "/pics/ws3-u11-birdpark.webp",
"alt": "Every nest has its bird",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "er|ir|ur",
"reteach": {
"way": "one word family for each nest",
"teach": [
{
"label": "fam",
"title": "Her, first, turn.",
"parts": [
"her",
"first",
"turn"
],
"notes": [
"her: er.",
"first: ir.",
"turn: ur."
],
"end": "Does it rhyme with one you know?"
},
{
"label": "fam2",
"title": "<em>Burn</em> rhymes with turn.",
"parts": [
"b",
"ur",
"n"
],
"notes": [
"b.",
"ur, like turn.",
"n."
],
"end": "Burn goes in the ur nest."
}
]
}
});
