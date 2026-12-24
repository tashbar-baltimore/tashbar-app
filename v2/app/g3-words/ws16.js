/* v2/app/g3-words/ws16.js: Level 3 Word Study, Unit 16 (Endings -ed and -ing (no change)).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Unit 14: adding an ending (-s, -es). Engine: ws-unit.js. Code: WS.G3.U16. */
WSU({
"id": "g3-ws16",
"skill": "I can add -ed and -ing.",
"builds": "Level 3, Unit 14: adding an ending (-s, -es)",
"scene": {
"pic": "/pics/ws3-u16-ballfield.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-medal.webp",
"/pics/ws-w-cap.webp",
"/pics/ws-w-medal.webp",
"/pics/ws-w-cap.webp",
"/pics/ws-w-medal.webp",
"/pics/ws-w-cap.webp",
"/pics/ws-w-medal.webp",
"/pics/ws-w-cap.webp"
],
"size": 6,
"n": 8,
"at": [
[
18,
13
],
[
10,
24
],
[
20,
24
],
[
28,
24
],
[
44,
30
],
[
56,
30
],
[
66,
40
],
[
73,
40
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
"x": 18.5,
"y": 64,
"w": 19.0,
"h": 30
},
{
"x": 39.5,
"y": 64,
"w": 19.0,
"h": 30
},
{
"x": 60.5,
"y": 64,
"w": 19.0,
"h": 30
},
{
"x": 81.5,
"y": 64,
"w": 19.0,
"h": 30
}
]
},
"groups": [
{
"bin": "-ed says t",
"tap": "ed t",
"tapSay": "Tap the words where -ed says t.",
"blank": "ed$",
"words": [
"jumped",
"helped"
],
"reTry": "Add ed: it says t, like #."
},
{
"bin": "-ed says d",
"tap": "ed d",
"tapSay": "Tap the words where -ed says d.",
"blank": "ed$",
"words": [
"played",
"pulled"
],
"reTry": "Add ed: it says d, like #."
},
{
"bin": "-ed is a new beat",
"tap": "ed id",
"tapSay": "Tap the words where -ed adds a beat.",
"blank": "ed$",
"words": [
"rested",
"melted",
"ended"
],
"reTry": "Add ed: a new beat, like #."
},
{
"bin": "-ing",
"tap": "ing",
"tapSay": "Tap the words with -ing.",
"blank": "ing$",
"words": [
"jumping",
"fishing",
"asking"
],
"reTry": "Add ing, like #."
}
],
"SENT": {
"jumped": "He ___ over the rope.",
"jumping": "We are ___ rope.",
"played": "We ___ ball.",
"helped": "I ___ Abba.",
"fishing": "Zaidy went ___.",
"rested": "I was tired, so I ___.",
"melted": "The ice ___.",
"pulled": "He ___ the wagon.",
"asking": "He is ___ a question.",
"ended": "The game ___."
},
"CLUE": {
"melted": "turned from ice to water",
"rested": "stopped to sit and be still",
"ended": "came to a stop",
"pulled": "tugged toward you",
"fishing": "trying to catch fish"
},
"RHY": [
[
"bumped",
[
"jumped",
"dumped"
],
[
"played",
"ended"
]
],
[
"tested",
[
"rested",
"nested"
],
[
"pulled",
"asking"
]
],
[
"stayed",
[
"played",
"prayed"
],
[
"melted",
"helped"
]
]
],
"warm": [
[
"cities",
"Big cities are loud."
],
[
"toys",
"Pick up the toys."
]
],
"review": [
[
"stamp",
"Lick the stamp."
],
[
"drift",
"Snow can drift."
]
],
"heart": [
[
"said",
"He said yes."
],
[
"does",
"He does his work."
],
[
"goes",
"He goes to shul."
]
],
"sortSay": "Tap 🔊 to hear it. What does the end say?",
"sortHint": "Say it. t? d? Or a new beat?",
"hook": {
"label": "Game",
"title": "The scoreboard is blank!",
"pic": "/pics/ws3-u16-ballfield.webp",
"alt": "A ball field with an empty scoreboard",
"pair": [
{
"text": "He <b>jumped</b>."
},
{
"text": "We <b>played</b>."
}
],
"point": "<b>-ed</b> is always spelled e-d. It can say t, d, or a new beat."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">He ___ over the rope.</p>",
"opts": [
"jumpt",
"jumped"
],
"right": 1,
"n": "jumped",
"why": "It sounds like t, but it is spelled <b>ed</b>: jump + ed.",
"pay": "Jumped ends with ed!"
},
"teach": [
{
"label": "t",
"title": "<em>help</em> + ed.",
"parts": [
"help",
"ed"
],
"notes": [
"help.",
"Add ed. It sounds like t."
],
"end": "Sounds like t, spelled ed."
},
{
"label": "d",
"title": "Now <em>pull</em> + ed.",
"parts": [
"pull",
"ed"
],
"notes": [
"pull.",
"Add ed. It sounds like d."
],
"end": "Sounds like d, spelled ed."
},
{
"label": "id",
"title": "Now <em>rest</em> + ed.",
"parts": [
"rest",
"ed"
],
"notes": [
"rest ends with t.",
"Add ed. It is a new beat: rest-ed."
],
"end": "After t or d: a new beat."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"melted\"? Who's right?",
"show": "<p class=\"spsent\">The ice ___.</p>",
"opts": [
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "melted"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "meltid"
}
],
"c": "melt",
"right": 0,
"why": "melt + <b>ed</b>. The ending is always e-d.",
"pay": "Naftali wrote ed!",
"hint": "What is the ending always spelled?"
},
"we3": {
"w": "asking",
"hint": "ask + ing."
},
"par": {
"who": "Avi",
"pic": "/pics/ws3-u16-ballfield.webp",
"alt": "The ball field",
"text": "We playd ball. I jumpt high. Then I helpt Dovid. We restid on the grass. The game endid. Zaidy went fishin.",
"fix": [
[
"playd",
"played"
],
[
"jumpt",
"jumped"
],
[
"helpt",
"helped"
],
[
"restid",
"rested"
],
[
"endid",
"ended"
],
[
"fishin",
"fishing"
]
]
},
"oops": {
"say": "Chaim wrote pult. Why is it wrong?",
"pic": "/pics/ws-pose-chaim-explain.webp",
"alt": "Chaim",
"wrote": "He <b>pult</b> the wagon.",
"opts": [
"The ending is always spelled ed: pulled.",
"It needs one l.",
"It ends with ing."
],
"right": 0,
"n": "ed",
"why": "pull + ed = <b>pulled</b>.",
"pay": "Pulled ends with ed!",
"w": "pulled"
},
"done": {
"say": "I can add -ed and -ing!",
"pic": "/pics/ws3-u16-ballfield.webp",
"alt": "The scoreboard, full",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "ed|ing|ll|sh",
"say": {
"jumped": "jump · ed (says t)",
"helped": "help · ed (says t)",
"played": "play · ed (says d)",
"pulled": "pull · ed (says d)",
"rested": "rest · ed",
"melted": "melt · ed",
"ended": "end · ed",
"jumping": "jump · ing",
"fishing": "fish · ing",
"asking": "ask · ing"
},
"reteach": {
"way": "find the word inside first",
"teach": [
{
"label": "inside",
"title": "Find the word inside <em>jumped</em>.",
"parts": [
"jump",
"ed"
],
"notes": [
"jump: the word you know.",
"ed: the ending."
],
"end": "Write the word, then ed."
},
{
"label": "inside2",
"title": "Now <em>fishing</em>.",
"parts": [
"fish",
"ing"
],
"notes": [
"fish.",
"ing."
],
"end": "Write the word, then ing."
}
]
}
});
