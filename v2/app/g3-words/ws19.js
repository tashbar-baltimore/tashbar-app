/* v2/app/g3-words/ws19.js: Level 3 Word Study, Unit 19 (y to i before -ed, -es, -er, -est).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Unit 15: y to ies. Engine: ws-unit.js. Code: WS.G3.U19. */
WSU({
"id": "g3-ws19",
"skill": "I can change y to i before an ending.",
"builds": "Level 3, Unit 15: y to ies",
"scene": {
"pic": "/pics/ws3-u19-laundry.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-shirt.webp",
"/pics/ws-w-blanket.webp",
"/pics/ws-w-napkin.webp",
"/pics/ws-w-sleeve.webp",
"/pics/ws-w-shirt.webp",
"/pics/ws-w-blanket.webp",
"/pics/ws-w-napkin.webp",
"/pics/ws-w-shirt.webp"
],
"size": 7,
"n": 8,
"at": [
[
18,
31
],
[
26,
31
],
[
34,
31
],
[
42,
31
],
[
50,
31
],
[
58,
31
],
[
66,
31
],
[
72,
31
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
"bin": "y changed to i",
"tap": "i",
"tapSay": "Tap the words where y became i.",
"blank": "[iy](ed|er|est|ing)$",
"words": [
"cried",
"tried",
"carried",
"hurried",
"happier",
"busiest"
],
"reTry": "y becomes i, like #."
},
{
"bin": "kept the y",
"tap": "y",
"tapSay": "Tap the words that kept the y.",
"blank": "[iy](ed|er|est|ing)$",
"words": [
"crying",
"carrying",
"studying",
"stayed"
],
"reTry": "Keep the y, like #."
}
],
"SENT": {
"cried": "The baby ___ when he fell.",
"tried": "I ___ my best.",
"stayed": "We ___ home on Sunday.",
"carried": "He ___ the bag.",
"hurried": "We ___ to shul.",
"happier": "Now I am ___ than before.",
"busiest": "Friday is our ___ day.",
"crying": "Why is the baby ___? Is he sad?",
"carrying": "He is ___ a box.",
"studying": "I am ___ my words."
},
"CLUE": {
"hurried": "went fast",
"studying": "learning for a test",
"busiest": "with the most to do",
"carried": "held and took along",
"happier": "more glad"
},
"RHY": [
[
"spied",
[
"tried",
"cried"
],
[
"busiest",
"carrying"
]
],
[
"frying",
[
"crying",
"drying"
],
[
"stayed",
"happier"
]
],
[
"worried",
[
"hurried",
"scurried"
],
[
"studying",
"tried"
]
]
],
"warm": [
[
"baking",
"Ima is baking."
],
[
"smiled",
"He smiled."
]
],
"review": [
[
"pennies",
"I have pennies."
],
[
"days",
"Two days left."
]
],
"heart": [
[
"carry",
"Can you carry it?"
],
[
"study",
"We study Chumash."
],
[
"happy",
"I am happy."
]
],
"sortSay": "Tap 🔊 to hear it. Did the y change?",
"sortHint": "Vowel before y, or ing: keep y.",
"hook": {
"label": "Laundry",
"title": "Everything on the line is wet!",
"pic": "/pics/ws3-u19-laundry.webp",
"alt": "A backyard with an empty clothesline",
"pair": [
{
"text": "Cry, <b>cried</b>."
},
{
"text": "Cry, <b>crying</b>."
}
],
"point": "Change y to <b>i</b> before an ending. Keep y before <b>ing</b>."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">I ___ my best.</p>",
"opts": [
"tryed",
"tried"
],
"right": 1,
"n": "tried",
"why": "try: r before y. Change y to i, add ed: <b>tried</b>.",
"pay": "Tried has i!"
},
"teach": [
{
"label": "ed",
"title": "<em>carry</em> + ed.",
"parts": [
"carr",
"ied"
],
"notes": [
"carry: r before y. y goes. carr.",
"Put i, then ed."
],
"end": "carried."
},
{
"label": "er",
"title": "Now <em>happy</em> + er.",
"parts": [
"happ",
"ier"
],
"notes": [
"happy: p before y. y goes. happ.",
"Put i, then er."
],
"end": "happier."
},
{
"label": "ing",
"title": "But <em>carry</em> + ing.",
"parts": [
"carry",
"ing"
],
"notes": [
"carry.",
"ing: keep the y! No i next to i."
],
"end": "carrying keeps the y."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"studying\"? Who's right?",
"show": "<p class=\"spsent\">I am ___ my words.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "studiing"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "studying"
}
],
"c": "studing",
"right": 1,
"why": "Before ing, keep the y: study + ing.",
"pay": "Dovid kept the y!",
"hint": "Which ending is it?"
},
"we3": {
"w": "hurried",
"hint": "hurry: y to i, add ed."
},
"par": {
"who": "Avi",
"pic": "/pics/ws3-u19-laundry.webp",
"alt": "The laundry line",
"text": "Friday is the busyest day. We hurryed home. I caried the bag. I was carriing a box too. We stayd home to rest. I was happyer than ever.",
"fix": [
[
"busyest",
"busiest"
],
[
"hurryed",
"hurried"
],
[
"caried",
"carried"
],
[
"carriing",
"carrying"
],
[
"stayd",
"stayed"
],
[
"happyer",
"happier"
]
]
},
"oops": {
"say": "Chaim wrote cryed. Why is it wrong?",
"pic": "/pics/ws-pose-chaim-think.webp",
"alt": "Chaim",
"wrote": "The baby <b>cryed</b>.",
"opts": [
"r comes before y: change y to i, then ed.",
"It needs two r's.",
"It ends with ing."
],
"right": 0,
"n": "i",
"why": "cry: y to i, add ed: <b>cried</b>.",
"pay": "Cried has i!",
"w": "cried"
},
"done": {
"say": "I can change y to i!",
"pic": "/pics/ws3-u19-laundry.webp",
"alt": "Everything dry on the line",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "ied|ier|iest|ing|rr|cr|tr|dr",
"say": {
"carried": "car · ried",
"hurried": "hur · ried",
"happier": "hap · pi · er",
"busiest": "bus · i · est",
"carrying": "car · ry · ing",
"studying": "stud · y · ing"
},
"reteach": {
"way": "cover the y, look left, then look right",
"teach": [
{
"label": "left",
"title": "Look left of the y in <em>hurry</em>.",
"parts": [
"hurr",
"y"
],
"notes": [
"r: not a vowel.",
"So y will change."
],
"end": "hurried."
},
{
"label": "right",
"title": "Now look right: <em>cry</em> + ing.",
"parts": [
"cry",
"ing"
],
"notes": [
"cry.",
"ing starts with i: keep the y."
],
"end": "crying."
}
]
}
});
