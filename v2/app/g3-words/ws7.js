/* v2/app/g3-words/ws7.js: Level 3 Word Study, Unit 7 (Soft c and g; tch and dge).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 8: soft c and g. Engine: ws-unit.js. Code: WS.G3.U07. */
WSU({
"id": "g3-ws7",
"skill": "I can tell when c says s and g says j, and spell dge.",
"builds": "Level 2, Unit 8: soft c and g",
"scene": {
"pic": "/pics/ws3-u07-bridge.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws3-g-plank.webp",
"/pics/ws3-g-plank.webp",
"/pics/ws3-g-plank.webp",
"/pics/ws3-g-plank.webp",
"/pics/ws3-g-plank.webp",
"/pics/ws3-g-plank.webp",
"/pics/ws3-g-plank.webp",
"/pics/ws3-g-plank.webp"
],
"size": 10,
"n": 8,
"at": [
[
10,
39,
-12
],
[
18,
37,
-12
],
[
26,
35,
-12
],
[
34,
33,
-10
],
[
42,
32,
-10
],
[
50,
31,
-8
],
[
58,
30,
-8
],
[
66,
29,
-6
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
"bin": "c says s",
"tap": "c",
"tapSay": "Tap the words where c says s.",
"blank": "c(?=[eiy])",
"words": [
"cell",
"cider",
"fence",
"price"
],
"reTry": "c says s, like #."
},
{
"bin": "g says j",
"tap": "g",
"tapSay": "Tap the words where g says j.",
"blank": "g(?=[eiy])",
"words": [
"gem",
"giant",
"page"
],
"reTry": "g says j, like #."
},
{
"bin": "dge",
"tap": "dge",
"tapSay": "Tap the words that end with dge.",
"blank": "dge$",
"words": [
"bridge",
"fudge",
"judge"
],
"reTry": "dge at the end, like #."
}
],
"SENT": {
"cell": "A bee lives in a ___ of wax.",
"cider": "We drank apple ___.",
"fence": "A ___ goes around the yard.",
"price": "What is the ___?",
"gem": "The ___ shines.",
"giant": "The tree is a ___.",
"page": "Turn the ___.",
"bridge": "We walked over the ___.",
"fudge": "Ima made chocolate ___.",
"judge": "The ___ said who was right."
},
"CLUE": {
"gem": "a shiny stone",
"giant": "very, very big",
"judge": "the one who decides who is right",
"price": "how much it costs",
"cider": "apple juice"
},
"RHY": [
[
"nudge",
[
"fudge",
"judge"
],
[
"page",
"gem"
]
],
[
"rice",
[
"price",
"nice"
],
[
"fence",
"cell"
]
],
[
"cage",
[
"page",
"stage"
],
[
"bridge",
"giant"
]
]
],
"warm": [
[
"tune",
"Hum the tune."
],
[
"crew",
"The crew is here."
]
],
"review": [
[
"ice",
"The ice is cold."
],
[
"badge",
"He has a badge."
]
],
"heart": [
[
"once",
"I went once."
],
[
"minute",
"Wait a minute."
],
[
"enough",
"I have enough."
]
],
"sortSay": "Tap 🔊 to hear it. c says s? g says j? Or dge?",
"sortHint": "Look after c or g. Is it e, i or y?",
"hook": {
"label": "Bridge",
"title": "The bridge is missing planks!",
"pic": "/pics/ws3-u07-bridge.webp",
"alt": "A creek with a wooden footbridge missing its planks",
"pair": [
{
"text": "Cross the <b>bridge</b>."
},
{
"text": "Past the <b>fence</b>."
}
],
"point": "<b>c</b> says s before e, i, y. <b>g</b> often says j."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">We walked over the ___.</p>",
"opts": [
"brige",
"bridge"
],
"right": 1,
"n": "bridge",
"why": "Right after a short vowel, the j sound is <b>dge</b>: bri-dge.",
"pay": "Bridge has dge!"
},
"teach": [
{
"label": "c",
"title": "<em>fence</em>.",
"parts": [
"f",
"e",
"n",
"ce"
],
"notes": [
"f.",
"Short e.",
"n.",
"The s sound: c, then e. The e makes c say s."
],
"end": "c before e says s."
},
{
"label": "g",
"title": "Now <em>giant</em>.",
"parts": [
"gi",
"ant"
],
"notes": [
"g before i says j.",
"ant."
],
"end": "g before i says j."
},
{
"label": "dge",
"title": "Now <em>fudge</em>.",
"parts": [
"f",
"u",
"dge"
],
"notes": [
"f.",
"Short u.",
"Right after a short vowel: dge."
],
"end": "Short vowel, then dge."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"judge\"? Who's right?",
"show": "<p class=\"spsent\">The ___ was fair.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "judge"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "juge"
}
],
"c": "jug",
"right": 0,
"why": "Short u, then the j sound: <b>dge</b>.",
"pay": "Avi wrote dge!",
"hint": "Is the u short?"
},
"we3": {
"w": "price",
"hint": "Long i, then c says s."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws3-u07-bridge.webp",
"alt": "The bridge over the creek",
"text": "We fixed the brige. A jiant tree was by the fense. I found a shiny jem. We read a paje of a book. Then we ate fuj.",
"fix": [
[
"brige",
"bridge"
],
[
"jiant",
"giant"
],
[
"fense",
"fence"
],
[
"jem",
"gem"
],
[
"paje",
"page"
],
[
"fuj",
"fudge"
]
]
},
"oops": {
"say": "Naftali wrote sider. Why is it wrong?",
"pic": "/pics/ws-pose-naftali-write.webp",
"alt": "Naftali",
"wrote": "We drank apple <b>sider</b>.",
"opts": [
"Cider starts with c; c before i says s.",
"It needs two d's.",
"It ends with re."
],
"right": 0,
"n": "c",
"why": "<b>ci</b>der: c before i says s.",
"pay": "Cider starts with c!",
"w": "cider"
},
"done": {
"say": "I can spell fence, giant and bridge!",
"pic": "/pics/ws3-u07-bridge.webp",
"alt": "The bridge, whole again",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "dge|ce",
"say": {
"cider": "ci · der",
"giant": "gi · ant"
},
"reteach": {
"way": "look at the next letter",
"teach": [
{
"label": "next",
"title": "Look right after the c.",
"parts": [
"c",
"e"
],
"notes": [
"c.",
"Next is e: so c says s."
],
"end": "e, i, y after c: it says s."
},
{
"label": "short",
"title": "Short vowel, then j sound.",
"parts": [
"br",
"i",
"dge"
],
"notes": [
"br.",
"i is short.",
"So the j sound is dge."
],
"end": "Bridge, fudge, judge."
}
]
}
});
