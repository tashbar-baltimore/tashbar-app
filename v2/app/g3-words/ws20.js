/* v2/app/g3-words/ws20.js: Level 3 Word Study, Unit 20 (Compound words).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Units 2-5: long vowels. Engine: ws-unit.js. Code: WS.G3.U20. */
WSU({
"id": "g3-ws20",
"skill": "I can join two words into one word.",
"builds": "Level 3, Units 2-5: long vowels",
"scene": {
"pic": "/pics/ws3-u20-crane.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-wood.webp",
"/pics/ws-w-ladder.webp",
"/pics/ws-w-nail.webp",
"/pics/ws-w-hay.webp",
"/pics/ws-w-wood.webp",
"/pics/ws-w-ladder.webp",
"/pics/ws-w-wood.webp",
"/pics/ws-w-hay.webp"
],
"size": 7,
"n": 8,
"at": [
[
34,
30
],
[
42,
30
],
[
50,
30
],
[
58,
30
],
[
66,
30
],
[
38,
18
],
[
50,
18
],
[
62,
18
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
"bin": "first word: short",
"tap": "short",
"tapSay": "Tap the words that start with a short-vowel word, like cup.",
"words": [
"cupcake",
"backpack",
"bedtime",
"sunlight"
],
"reTry": "Spell both words, like #."
},
{
"bin": "first word: long or r",
"tap": "long or r",
"tapSay": "Tap the words that start with a long-vowel word or an r word, like snow or bird.",
"words": [
"snowman",
"homework",
"airplane",
"goldfish",
"birthday",
"doorbell"
],
"reTry": "Spell both words, like #."
}
],
"SENT": {
"sunlight": "The ___ is warm.",
"cupcake": "I ate a ___.",
"backpack": "Zip your ___.",
"snowman": "We rolled snow and made a ___.",
"homework": "Do your ___.",
"airplane": "The ___ took off.",
"bedtime": "It is ___.",
"goldfish": "The ___ swims.",
"birthday": "Today is my ___.",
"doorbell": "Ring the ___."
},
"CLUE": {
"backpack": "a bag you wear on your back",
"bedtime": "the time you go to bed",
"doorbell": "you ring it at a door",
"goldfish": "a small orange fish",
"homework": "school work you do at home"
},
"RHY": [
[
"bake",
[
"cupcake",
"pancake"
],
[
"sunlight",
"bedtime"
]
],
[
"bell",
[
"doorbell",
"farewell"
],
[
"snowman",
"backpack"
]
],
[
"fish",
[
"goldfish",
"starfish"
],
[
"airplane",
"homework"
]
]
],
"warm": [
[
"cried",
"The baby cried."
],
[
"carried",
"He carried it."
]
],
"review": [
[
"rainbow",
"See the rainbow."
],
[
"rowboat",
"Row the rowboat."
]
],
"heart": [
[
"something",
"I see something."
],
[
"anyone",
"Is anyone home?"
],
[
"inside",
"Come inside."
]
],
"sortSay": "Tap 🔊 to hear it. Find the first word. Is its vowel short?",
"sortHint": "Cover the second word. Say the first.",
"hook": {
"label": "Sukkah",
"title": "The sukkah needs walls!",
"pic": "/pics/ws3-u20-crane.webp",
"alt": "A sukkah frame with no walls and a small crane",
"pair": [
{
"text": "<b>Sun</b> + <b>light</b> = sunlight."
},
{
"text": "<b>Back</b> + <b>pack</b> = backpack."
}
],
"point": "Two words join to make one new word."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">Ring the ___.</p>",
"opts": [
"door bell",
"doorbell"
],
"right": 1,
"n": "doorbell",
"why": "door + bell join into one word, no space: <b>doorbell</b>.",
"pay": "Doorbell is one word!"
},
"teach": [
{
"label": "join",
"title": "<em>bed</em> + <em>time</em>.",
"parts": [
"bed",
"time"
],
"notes": [
"bed.",
"time."
],
"end": "bedtime: the time for bed."
},
{
"label": "join2",
"title": "Now <em>gold</em> + <em>fish</em>.",
"parts": [
"gold",
"fish"
],
"notes": [
"gold.",
"fish."
],
"end": "goldfish: a gold fish."
},
{
"label": "join3",
"title": "Now <em>air</em> + <em>plane</em>.",
"parts": [
"air",
"plane"
],
"notes": [
"air: spell it like the word air.",
"plane: a_e."
],
"end": "Spell each word just as it is."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"homework\"? Who's right?",
"show": "<p class=\"spsent\">Do your ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "homwork"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "homework"
}
],
"c": "home work",
"right": 1,
"why": "home keeps its e: home + work.",
"pay": "Chaim kept both words whole!",
"hint": "Spell home, then work."
},
"we3": {
"w": "birthday",
"hint": "birth + day."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws3-u20-crane.webp",
"alt": "The sukkah yard",
"text": "It was my berthday. I ate a cupcak. The sunlite was warm. I put my homwork in my bakpack. Then it was bedtim.",
"fix": [
[
"berthday",
"birthday"
],
[
"cupcak",
"cupcake"
],
[
"sunlite",
"sunlight"
],
[
"homwork",
"homework"
],
[
"bakpack",
"backpack"
],
[
"bedtim",
"bedtime"
]
]
},
"oops": {
"say": "Dovid wrote snoman. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "We made a <b>snoman</b>.",
"opts": [
"snow keeps its w: snow + man.",
"It needs two n's.",
"It is two words."
],
"right": 0,
"n": "w",
"why": "snow + man = <b>snowman</b>.",
"pay": "Snowman keeps snow whole!",
"w": "snowman"
},
"done": {
"say": "I can join two words!",
"pic": "/pics/ws3-u20-crane.webp",
"alt": "The sukkah with its walls up",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "igh|ow|ai|oo|ir|ay|ck|sh",
"say": {
"sunlight": "sun · light",
"cupcake": "cup · cake",
"backpack": "back · pack",
"snowman": "snow · man",
"homework": "home · work",
"airplane": "air · plane",
"bedtime": "bed · time",
"goldfish": "gold · fish",
"birthday": "birth · day",
"doorbell": "door · bell"
},
"reteach": {
"way": "cover one word at a time",
"teach": [
{
"label": "cover",
"title": "Cover <em>light</em>. What is left?",
"parts": [
"sun",
"light"
],
"notes": [
"sun.",
"Now light."
],
"end": "Two words you know, side by side."
},
{
"label": "cover2",
"title": "Now <em>cupcake</em>.",
"parts": [
"cup",
"cake"
],
"notes": [
"cup.",
"cake."
],
"end": "cupcake."
}
]
}
});
