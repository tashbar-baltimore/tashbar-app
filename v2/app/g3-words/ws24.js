/* v2/app/g3-words/ws24.js: Level 3 Word Study, Unit 24 (Homophones).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Units 2 and 5: long a and long o. Engine: ws-unit.js. Code: WS.G3.U24. */
WSU({
"id": "g3-ws24",
"skill": "I can pick the right spelling for words that sound the same.",
"builds": "Level 3, Units 2 and 5: long a and long o",
"twins": { "blue": ["blew", "bloo"], "blew": ["blue", "bloo"], "son": ["sun", "sunn"], "sun": ["son", "sunn"], "road": ["rode", "rowd"], "rode": ["road", "rowd"], "meet": ["meat", "meit"], "meat": ["meet", "meit"], "wait": ["weight", "wate"], "weight": ["wait", "wate"] },
"scene": {
"pic": "/pics/ws3-u24-market.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-basket.webp",
"/pics/ws-w-bag.webp",
"/pics/ws-w-jam.webp",
"/pics/ws-w-honey.webp",
"/pics/ws-w-basket.webp",
"/pics/ws-w-bag.webp",
"/pics/ws-w-jam.webp",
"/pics/ws-w-honey.webp"
],
"size": 6,
"n": 8,
"at": [
[
8,
48
],
[
18,
48
],
[
28,
38
],
[
36,
38
],
[
74,
38
],
[
80,
38
],
[
12,
44
],
[
32,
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
"bin": "something you do",
"tap": "do",
"tapSay": "Tap the words for something you do.",
"words": [
"blew",
"rode",
"meet",
"wait"
],
"reTry": "Something you do, like #."
},
{
"bin": "not something you do",
"tap": "not",
"tapSay": "Tap the things, people and colors.",
"words": [
"blue",
"road",
"meat",
"son",
"sun",
"weight"
],
"reTry": "Not something you do, like #."
}
],
"SENT": {
"blue": "The sky is ___.",
"blew": "The wind ___ hard.",
"son": "Zaidy has one ___.",
"sun": "The ___ is high in the sky.",
"road": "Cross the ___ with Abba.",
"rode": "He ___ his bike.",
"meet": "Come ___ my friend.",
"meat": "We eat ___ on Shabbos.",
"wait": "___ for the bus.",
"weight": "What is the ___ of the box?"
},
"CLUE": {
"blew": "what the wind did",
"weight": "how heavy it is",
"son": "a boy in the family",
"rode": "went on a bike or a horse",
"meet": "to see someone new"
},
"RHY": [
[
"flew",
[
"blew",
"grew"
],
[
"wait",
"road"
]
],
[
"fun",
[
"sun",
"run"
],
[
"meet",
"weight"
]
],
[
"toad",
[
"road",
"load"
],
[
"blue",
"son"
]
]
],
"warm": [
[
"helpful",
"Be helpful."
],
[
"quickly",
"Come quickly."
]
],
"review": [
[
"tray",
"Hold the tray."
],
[
"coast",
"The coast is near."
]
],
"heart": [
[
"to",
"Go to shul."
],
[
"too",
"I want some too."
],
[
"two",
"I have two hands."
]
],
"sortSay": "Tap 🔊 to hear it. Is it something you do?",
"sortHint": "Read the spelling. What does it mean?",
"hook": {
"label": "Market",
"title": "The market signs are mixed up!",
"pic": "/pics/ws3-u24-market.webp",
"alt": "An outdoor market with blank signs",
"pair": [
{
"text": "He <b>rode</b> his bike."
},
{
"text": "On the <b>road</b>."
}
],
"point": "Same sound, two meanings, two spellings."
},
"hookb": {
"kind": "pick",
"say": "Which one fits?",
"show": "<p class=\"spsent\">The ___ is hot.</p>",
"opts": [
"son",
"sun"
],
"right": 1,
"n": "sun",
"why": "<b>sun</b> is in the sky. <b>son</b> is a boy.",
"pay": "The sun is hot!"
},
"teach": [
{
"label": "road",
"title": "<em>road</em> or <em>rode</em>?",
"parts": [
"road",
"rode"
],
"notes": [
"road: you drive on it. oa.",
"rode: he went on a bike. o_e."
],
"end": "rode is what he did."
},
{
"label": "wait",
"title": "Now <em>wait</em> or <em>weight</em>?",
"parts": [
"wait",
"weight"
],
"notes": [
"wait: stay until. ai.",
"weight: how heavy. eigh."
],
"end": "Picture it first. Then spell."
},
{
"label": "meet",
"title": "Now <em>meet</em> or <em>meat</em>?",
"parts": [
"meet",
"meat"
],
"notes": [
"meet: see someone. ee.",
"meat: food. ea."
],
"end": "Eat meat: both have ea."
}
],
"who": {
"kind": "who",
"say": "He went on his bike. How do you spell \"rode\"? Who's right?",
"show": "<p class=\"spsent\">He ___ his bike.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "road"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "rode"
}
],
"c": "rowd",
"right": 1,
"why": "He went: <b>rode</b>. A road is the street.",
"pay": "Chaim picked rode!",
"hint": "Is it a street, or what he did?"
},
"we3": {
"w": "blew",
"hint": "The wind did it: ew."
},
"par": {
"who": "Avi",
"pic": "/pics/ws3-u24-market.webp",
"alt": "The market",
"text": "The son was hot. We road to the market. We had to weight in line. The wind blue the signs. We bought meet for Shabbos. I met Zaidy and his sun.",
"fix": [
[
"son",
"sun"
],
[
"road",
"rode"
],
[
"weight",
"wait"
],
[
"blue",
"blew"
],
[
"meet",
"meat"
],
[
"sun",
"son"
]
]
},
"oops": {
"say": "Dovid wrote meat. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Come <b>meat</b> my friend.",
"opts": [
"To see someone is meet, with ee.",
"It needs two t's.",
"It ends with e."
],
"right": 0,
"n": "ee",
"why": "<b>meet</b> a friend. <b>meat</b> is food.",
"pay": "Meet a friend!",
"w": "meet"
},
"done": {
"say": "I can pick the right spelling!",
"pic": "/pics/ws3-u24-market.webp",
"alt": "The market, every stand full",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "eigh|ue|ew|ai|oa|ee|ea|bl",
"reteach": {
"way": "a picture for each spelling",
"teach": [
{
"label": "pic",
"title": "<em>road</em>: the street. <em>rode</em>: he went.",
"parts": [
"road",
"rode"
],
"notes": [
"road: think of a street.",
"rode: think of him on a bike."
],
"end": "Picture it first. Then spell."
},
{
"label": "pic2",
"title": "<em>meat</em>: you eat it.",
"parts": [
"meat",
"eat"
],
"notes": [
"meat.",
"eat is inside meat!"
],
"end": "Eat meat."
}
]
}
});
