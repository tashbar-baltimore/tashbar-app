/* v2/app/g3-words/ws13.js: Level 3 Word Study, Unit 13 (aw, au, al).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 24: a, aw, au, augh, al, ough. Engine: ws-unit.js. Code: WS.G3.U13. */
WSU({
"id": "g3-ws13",
"skill": "I can spell aw, au and al.",
"builds": "Level 2, Unit 24: a, aw, au, augh, al, ough",
"scene": {
"pic": "/pics/ws3-u13-garden.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-fern.webp",
"/pics/ws-w-shrub.webp",
"/pics/ws-w-leaf.webp",
"/pics/ws-w-oak.webp",
"/pics/ws-w-fern.webp",
"/pics/ws-w-shrub.webp",
"/pics/ws-w-leaf.webp",
"/pics/ws-w-oak.webp"
],
"size": 9,
"n": 8,
"at": [
[
8,
45
],
[
17,
40
],
[
26,
36
],
[
35,
32
],
[
44,
29
],
[
5,
58
],
[
14,
52
],
[
52,
27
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
"bin": "aw",
"tap": "aw",
"tapSay": "Tap the words with aw.",
"blank": "aw",
"words": [
"crawl",
"yawn",
"hawk",
"lawn"
],
"reTry": "aw, like #."
},
{
"bin": "au",
"tap": "au",
"tapSay": "Tap the words with au.",
"blank": "au",
"words": [
"author",
"launch",
"fault"
],
"reTry": "au, like #."
},
{
"bin": "al",
"tap": "al",
"tapSay": "Tap the words with al.",
"blank": "a(?=l)",
"words": [
"tall",
"salt",
"bald"
],
"reTry": "a before l, like #."
}
],
"SENT": {
"crawl": "Babies ___ before they walk.",
"yawn": "I ___ when I am tired.",
"hawk": "A ___ flew high.",
"lawn": "Abba cut the ___.",
"author": "The ___ wrote this book.",
"launch": "They ___ the rocket.",
"fault": "It was not my ___.",
"tall": "The tree is ___.",
"salt": "Pass the ___.",
"bald": "He has no hair. He is ___."
},
"CLUE": {
"author": "the one who writes a book",
"hawk": "a big bird that hunts",
"launch": "to send off",
"fault": "when it is because of you",
"bald": "with no hair on top"
},
"RHY": [
[
"dawn",
[
"lawn",
"yawn"
],
[
"author",
"salt"
]
],
[
"ball",
[
"tall",
"wall"
],
[
"hawk",
"fault"
]
],
[
"shawl",
[
"crawl",
"drawl"
],
[
"bald",
"launch"
]
]
],
"warm": [
[
"couch",
"Sit on the couch."
],
[
"boil",
"Boil the water."
]
],
"review": [
[
"walk",
"We walk to shul."
],
[
"straw",
"Drink with a straw."
]
],
"heart": [
[
"bought",
"Abba bought bread."
],
[
"caught",
"I caught the ball."
],
[
"talk",
"We talk at lunch."
]
],
"sortSay": "Tap 🔊 to hear it. aw, au or al?",
"sortHint": "Like lawn, hawk, crawl: aw. Like tall, salt: a.",
"hook": {
"label": "Garden",
"title": "The garden markers are wrong!",
"pic": "/pics/ws3-u13-garden.webp",
"alt": "A garden with blank plant markers",
"pair": [
{
"text": "Mow the <b>lawn</b>."
},
{
"text": "A <b>tall</b> tree."
}
],
"point": "<b>aw</b>, <b>au</b> and <b>al</b> can say the same sound."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">Abba cut the ___.</p>",
"opts": [
"laun",
"lawn"
],
"right": 1,
"n": "lawn",
"why": "Lawn has <b>aw</b>, like dawn and yawn.",
"pay": "Lawn has aw!"
},
"teach": [
{
"label": "aw",
"title": "<em>hawk</em>.",
"parts": [
"h",
"aw",
"k"
],
"notes": [
"h.",
"aw.",
"k."
],
"end": "aw: hawk, lawn, crawl. a: tall, salt."
},
{
"label": "au",
"title": "Now <em>launch</em>.",
"parts": [
"l",
"au",
"nch"
],
"notes": [
"l.",
"au in the middle.",
"n, ch."
],
"end": "au in the middle: author, fault."
},
{
"label": "al",
"title": "Now <em>salt</em>.",
"parts": [
"s",
"al",
"t"
],
"notes": [
"s.",
"al sounds like aw.",
"t."
],
"end": "a before l: tall, salt, bald."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"author\"? Who's right?",
"show": "<p class=\"spsent\">The ___ wrote this book.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "author"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "awthor"
}
],
"c": "other",
"right": 0,
"why": "Author has <b>au</b> in the middle.",
"pay": "Dovid wrote au!",
"hint": "Which one is in the middle?"
},
"we3": {
"w": "crawl",
"hint": "cr, aw, l."
},
"par": {
"who": "Avi",
"pic": "/pics/ws3-u13-garden.webp",
"alt": "The garden",
"text": "I saw a hauk over the laun. A bug began to croll. The tree is tawl. I had to yaun. It was not my fawlt.",
"fix": [
[
"hauk",
"hawk"
],
[
"laun",
"lawn"
],
[
"croll",
"crawl"
],
[
"tawl",
"tall"
],
[
"yaun",
"yawn"
],
[
"fawlt",
"fault"
]
]
},
"oops": {
"say": "Naftali wrote sawlt. Why is it wrong?",
"pic": "/pics/ws-pose-naftali-write.webp",
"alt": "Naftali",
"wrote": "Pass the <b>sawlt</b>.",
"opts": [
"Before l, the a alone makes the sound.",
"It needs two l's.",
"It ends with e."
],
"right": 0,
"n": "al",
"why": "s-<b>al</b>-t: salt.",
"pay": "Salt has al!",
"w": "salt"
},
"done": {
"say": "I can spell aw, au and al!",
"pic": "/pics/ws3-u13-garden.webp",
"alt": "The garden, every plant up",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "aw|au|al|nch|ll",
"reteach": {
"way": "rhyme families",
"teach": [
{
"label": "aw",
"title": "Saw, lawn, yawn.",
"parts": [
"s-aw",
"l-aw-n",
"y-aw-n"
],
"notes": [
"saw.",
"lawn.",
"yawn."
],
"end": "All aw."
},
{
"label": "al",
"title": "Ball, tall, wall.",
"parts": [
"b-all",
"t-all",
"w-all"
],
"notes": [
"ball.",
"tall.",
"wall."
],
"end": "a before l."
}
]
}
});
