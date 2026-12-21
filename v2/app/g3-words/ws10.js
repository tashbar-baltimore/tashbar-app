/* v2/app/g3-words/ws10.js: Level 3 Word Study, Unit 10 (r-controlled ar, or, ore).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 18: or, ore, oar, ar. Engine: ws-unit.js. Code: WS.G3.U10. */
WSU({
"id": "g3-ws10",
"skill": "I can spell words with ar, or and ore.",
"builds": "Level 2, Unit 18: or, ore, oar, ar",
"scene": {
"pic": "/pics/ws3-u10-farmstand.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-hay.webp",
"/pics/ws-w-potatoes.webp",
"/pics/ws-w-plum.webp",
"/pics/ws-w-apple.webp",
"/pics/ws-w-basket.webp",
"/pics/ws-w-lemon.webp",
"/pics/ws-w-peach.webp",
"/pics/ws-w-barrel.webp"
],
"size": 6,
"n": 8,
"at": [
[
13,
35
],
[
23,
35
],
[
33,
35
],
[
43,
35
],
[
53,
35
],
[
18,
30
],
[
38,
30
],
[
48,
30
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
"bin": "ar",
"tap": "ar",
"tapSay": "Tap the words with ar.",
"blank": "ar",
"words": [
"farm",
"sharp",
"yard",
"barn"
],
"reTry": "ar, like #."
},
{
"bin": "or",
"tap": "or",
"tapSay": "Tap the words with or.",
"blank": "or",
"words": [
"corn",
"horse",
"fork"
],
"reTry": "or, like #."
},
{
"bin": "ore",
"tap": "ore",
"tapSay": "Tap the words that end with ore.",
"blank": "ore$",
"words": [
"shore",
"score",
"chore"
],
"reTry": "ore at the end, like #."
}
],
"SENT": {
"farm": "Cows live on the ___.",
"sharp": "The knife is ___.",
"yard": "We play in the ___.",
"barn": "The hay is in the ___.",
"corn": "We ate ___ on the cob.",
"horse": "The ___ ran fast.",
"fork": "Eat with a ___.",
"shore": "Waves hit the ___.",
"score": "What is the ___?",
"chore": "My ___ is to set the table."
},
"CLUE": {
"chore": "a job you do at home",
"shore": "land at the edge of the sea",
"barn": "a farm building for animals",
"score": "the points in a game",
"sharp": "it can cut"
},
"RHY": [
[
"more",
[
"shore",
"score"
],
[
"corn",
"yard"
]
],
[
"torn",
[
"corn",
"horn"
],
[
"farm",
"chore"
]
],
[
"card",
[
"yard",
"hard"
],
[
"fork",
"barn"
]
]
],
"warm": [
[
"knock",
"Knock two times."
],
[
"wrap",
"Wrap it up."
]
],
"review": [
[
"car",
"The car is red."
],
[
"store",
"We went to the store."
]
],
"heart": [
[
"four",
"I have four pens."
],
[
"door",
"Shut the door."
],
[
"warm",
"The soup is warm."
]
],
"sortSay": "Tap 🔊 to hear it. ar, or, or ore?",
"sortHint": "At the very end, or is often ore.",
"hook": {
"label": "Farm",
"title": "The farm crates are empty!",
"pic": "/pics/ws3-u10-farmstand.webp",
"alt": "A farm stand with empty crates and a red barn",
"pair": [
{
"text": "Corn from the <b>farm</b>."
},
{
"text": "A <b>horse</b> in the <b>barn</b>."
}
],
"point": "r changes the vowel: <b>ar</b> in farm, <b>or</b> in corn."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">Waves hit the ___.</p>",
"opts": [
"shore",
"shor"
],
"right": 0,
"n": "shore",
"why": "At the end, or is most often <b>ore</b>: sh-ore.",
"pay": "Shore ends with ore!"
},
"teach": [
{
"label": "ar",
"title": "<em>barn</em>.",
"parts": [
"b",
"ar",
"n"
],
"notes": [
"b.",
"ar, like car.",
"n."
],
"end": "ar says what you hear in car."
},
{
"label": "or",
"title": "Now <em>horse</em>.",
"parts": [
"h",
"or",
"se"
],
"notes": [
"h.",
"or, like for.",
"s, with an e at the end."
],
"end": "Horse ends with se."
},
{
"label": "ore",
"title": "Now <em>chore</em>.",
"parts": [
"ch",
"ore"
],
"notes": [
"ch.",
"or at the very end: most often ore."
],
"end": "At the end: most often ore."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"fork\"? Who's right?",
"show": "<p class=\"spsent\">Eat with a ___.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "fork"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "forke"
}
],
"c": "fark",
"right": 0,
"why": "or in the middle, then k: <b>fork</b>.",
"pay": "Avi wrote fork!",
"hint": "Is or at the very end?"
},
"we3": {
"w": "sharp",
"hint": "sh, ar, p."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws3-u10-farmstand.webp",
"alt": "The farm stand",
"text": "We went to a farme. A hors was in the barne. We ate corne with a forke. My chor was to sweep. The score was ten to two.",
"fix": [
[
"farme",
"farm"
],
[
"hors",
"horse"
],
[
"barne",
"barn"
],
[
"corne",
"corn"
],
[
"forke",
"fork"
],
[
"chor",
"chore"
]
]
},
"oops": {
"say": "Naftali wrote scor. Why is it wrong?",
"pic": "/pics/ws-pose-naftali-write.webp",
"alt": "Naftali",
"wrote": "What is the <b>scor</b>?",
"opts": [
"At the end, or is most often ore.",
"It needs two c's.",
"It needs ar."
],
"right": 0,
"n": "ore",
"why": "Like more and shore: <b>score</b>.",
"pay": "Score ends with ore!",
"w": "score"
},
"done": {
"say": "I can spell ar, or and ore!",
"pic": "/pics/ws3-u10-farmstand.webp",
"alt": "The farm stand, crates full",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "ar|ore|or",
"reteach": {
"way": "one key word for each sound",
"teach": [
{
"label": "key",
"title": "<em>Car</em> and <em>fork</em>.",
"parts": [
"c-ar",
"f-or-k"
],
"notes": [
"car: ar.",
"fork: or."
],
"end": "Sounds like car: ar. Like fork: or."
},
{
"label": "end",
"title": "Or at the very end.",
"parts": [
"m",
"ore"
],
"notes": [
"m.",
"ore."
],
"end": "more, shore, score, chore."
}
]
}
});
