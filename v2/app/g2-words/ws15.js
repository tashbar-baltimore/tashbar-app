/* v2/app/g2-words/ws15.js: Grade 2 Word Study, Unit 15 (Long u teams).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 15: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names, Ima and Abba; "pew" is replaced by "mew" (no church words). Builds on: Unit 7: long u with a silent e. Engine: ws-unit.js. Code: WS.G2.U15. */
WSU({
"id": "g2-ws15",
"skill": "I can spell long u with u + silent e, u, ew and ue.",
"builds": "Unit 7: long u with a silent e (mule)",
"scene": {"pic": "/pics/ws-u15-canteen.webp", "alt": "Naftali points at a picture menu at the school canteen counter", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 68, "y": 84, "w": 36}, "grows": {"pieces": ["/pics/ws2-g-juice.webp"], "size": 5, "n": 8, "at": [[48, 60, 0], [55, 60, 0], [62, 60, 0], [69, 60, 0], [76, 60, 0], [83, 60, 0], [90, 60, 0], [97, 60, 0]]}},
"today": "Long u: cute, music, few, blue.",
"reteach": {"way": "where the sound is", "teach": [{"label": "cute", "title": "Say <em>cute</em>.", "parts": ["c", "u", "t", "e"], "notes": ["c.", "u says its name.", "t.", "e at the end."], "end": "<b>cute</b>."}, {"label": "few", "title": "Say <em>few</em>. Long u at the end.", "parts": ["f", "ew"], "notes": ["f.", "ew: long u at the end."], "end": "<b>few</b>."}]},
"tryActs": ["fix:0", "sort", "hear", "sent", "clue", "sortBig"],
"groups": [
{
"blank": "u(?<k>[^aeiou])e",
"bin": "u + silent e (as in fuse)",
"tap": "u + silent e",
"words": [
"cute",
"cube",
"fumes"
]
},
{
"blank": "u",
"bin": "u (as in music)",
"tap": "u alone",
"words": [
"music",
"unit",
"menu"
]
},
{
"blank": "ew|ue",
"bin": "ew or ue",
"tap": "ew or ue",
"words": [
"few",
"mew",
"fuel",
"cues"
]
}
],
"SENT": {
"music": "We sing songs and play ___.",
"fuel": "Gas is one kind of ___.",
"unit": "We did a ___ on time in math.",
"menu": "Pick a dish from the ___.",
"few": "I have a ___ dimes.",
"cute": "The cub is ___.",
"cube": "An ice ___ is cold.",
"fumes": "The car makes ___.",
"mew": "The cat will ___ for milk.",
"cues": "In the play, the boys wait for their ___."
},
"CLUE": {
"few": "not a lot",
"fumes": "gases or smoke",
"cute": "sweet and nice",
"cues": "hints that tell you when to start",
"cube": "a shape like a box"
},
"RHY": [
[
"mute",
[
"cute",
"flute"
],
[
"cube",
"few"
]
],
[
"tube",
[
"cube"
],
[
"cute",
"fuel",
"few"
]
],
[
"new",
[
"stew",
"chew"
],
[
"cube",
"unit"
]
],
[
"blues",
[
"cues",
"clues"
],
[
"fumes",
"music"
]
],
[
"dew",
[
"few",
"mew"
],
[
"fumes",
"cute"
]
]
],
"warm": [
[
"leaf",
"A leaf fell."
],
[
"keys",
"Abba has the keys."
]
],
"review": [
[
"pony",
"I rode a pony."
],
[
"queen",
"Esther was the queen."
]
],
"heart": [
[
"come",
"Come with me."
],
[
"give",
"Give me a hand."
]
],
"sortSay": "Sort by how long u is spelled.",
"sortHint": "Silent e, u alone, or ew and ue?",
"hook": {
"label": "Lunch time",
"title": "Long u, many ways.",
"pic": "/pics/ws-u15-canteen.webp",
"alt": "A boy points at the canteen menu, a cold drink with ice cubes on his tray",
"pair": [
{
"text": "Get an ice <b>cube</b>."
},
{
"text": "Pick a <b>few</b> good things."
}
],
"point": "<b>Cube</b> has u and an e at the end. <b>Few</b> has ew. Both say long u."
},
"hookb": {
"kind": "pick",
"say": "Which word has long u spelled ew?",
"show": "<p class=\"spsent\">long u: <b>ew</b> as in new</p>",
"opts": [
"few",
"cube"
],
"right": 0,
"n": "few",
"why": "f · <b>ew</b>. Long u spelled <b>ew</b>.",
"pay": "Few has ew!"
},
"teach": [
{
"label": "u + silent e",
"title": "Watch me spell <em>cube</em>.",
"parts": [
"c",
"u",
"b",
"e"
],
"notes": [
"You hear k. Write <b>c</b>.",
"Long u. Write <b>u</b>.",
"Write <b>b</b>.",
"Add a silent <b>e</b>."
],
"end": "Silent e: cube."
},
{
"label": "ew and ue",
"title": "Now <em>few</em>.",
"we": {"w": "cues", "hint": "Long u at the end, the other way: ue."},
"parts": [
"f",
"ew"
],
"notes": [
"Write <b>f</b>.",
"Long u at the end? Often <b>ew</b>. Sometimes <b>ue</b>: cues."
],
"end": "The ew is often at the end: few."
},
{
"label": "u alone",
"title": "Now <em>music</em>.",
"parts": [
"m",
"u",
"s",
"i",
"c"
],
"notes": [
"Write <b>m</b>.",
"Long u. Write just <b>u</b>.",
"You hear z. Write <b>s</b>.",
"Short i. Write <b>i</b>.",
"You hear k. Write <b>c</b>."
],
"end": "In mu · sic, u alone says long u."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"music\"? Who's right?",
"show": "<p class=\"spsent\">We sing songs and play ___.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "mewsic"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "music"
}
],
"c": "musik",
"right": 1,
"why": "In mu · sic, long u is just <b>u</b>. <b>music</b>.",
"pay": "Chaim wrote u alone!",
"hint": "Say mu · sic. What is at the end of mu?"
},
"we3": {
"w": "cute",
"hint": "Long u with a silent e."
},
"par": {
"who": "Yehuda",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "Our class has a fine spot to eat lunch. You can pick a fue things. A cold drink may come with a cueb of ice. You can smell the fuems from the grill. A kute cat sits by the gate. It will mue at you for a snack! When the bell rings, that is one of your kues to go back to class.",
"fix": [
[
"fue",
"few"
],
[
"cueb",
"cube"
],
[
"fuems",
"fumes"
],
[
"kute",
"cute"
],
[
"mue",
"mew"
],
[
"kues",
"cues"
]
]
},
"oops": {
"say": "Dovid wrote fule. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Gas is one kind of <b>fule</b>.",
"opts": [
"Fuel has ue.",
"He left out the f.",
"Fuel needs two l's."
],
"right": 0,
"n": "ue",
"why": "<b>Fuel</b> has <b>u</b>, then <b>e</b>.",
"pay": "Fuel has ue!",
"w": "fuel"
},
"done": {
"say": "I can spell long u words!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "ew|ue"
});
