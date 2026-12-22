/* v2/app/g2-words/ws7.js: Grade 2 Word Study, Unit 7 (Short u and long u).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 7: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names; Ima/Abba in sentences. Builds on: Unit 6: short o and long o (silent e). Engine: ws-unit.js. */
WSU({
"id": "g2-ws7",
"skill": "I can spell short u, and long u with a silent e.",
"builds": "Unit 6: short o and long o (silent e)",
"scene": {"pic": "/pics/ws-u07-mule.webp", "alt": "Long ago, a bearded sock maker loads a sack of socks onto a mule; a boy holds the rope", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 60, "y": 42, "w": 24}, "grows": {"pieces": ["/pics/ws2-g-sock.webp"], "size": 5, "n": 10, "at": [[38, 92, 0], [44, 95, 0], [50, 92, 0], [56, 95, 0], [62, 92, 0], [68, 95, 0], [74, 92, 0], [41, 88, 0], [53, 88, 0], [65, 88, 0]]}},
"today": "Short u, or long u with silent e.",
"reteach": {"way": "the picture changes when the e comes", "teach": [{"label": "cub", "title": "Say <em>cub</em>.", "parts": ["c", "u", "b"], "notes": ["c.", "u, like up.", "b."], "end": "A bear cub: <b>cub</b>."}, {"label": "cube", "title": "Put e at the end.", "parts": ["c", "u", "b", "e"], "notes": ["c.", "u says its name.", "b.", "e."], "end": "Now it is a cube: <b>cube</b>."}]},
"tryActs": ["sent", "hear", "sort", "clue", "hear", "sortBig"],
"groups": [
{
"blank": "u[^aeiou]+$",
"bin": "short u (as in up)",
"tap": "short u",
"words": [
"plum",
"dug",
"cub",
"hum",
"must",
"fun"
]
},
{
"blank": "u(?<k>[^aeiou]+)e",
"bin": "long u + silent e (as in mule)",
"tap": "long u",
"words": [
"mule",
"fuse",
"use",
"huge"
]
}
],
"SENT": {
"mule": "A ___ can pull a big cart.",
"hum": "Can you ___ a tune?",
"use": "I ___ a pen in class.",
"fun": "We had ___ at the lake.",
"dug": "The mole ___ a hole.",
"huge": "A whale is ___.",
"cub": "The fox has a ___ in its den.",
"plum": "I ate a sweet ___.",
"must": "We ___ wash our hands.",
"fuse": "Heat can ___ two bits of tin."
},
"CLUE": {
"dug": "made a hole in the ground",
"huge": "so big",
"cub": "a fox that is not big yet",
"plum": "you can eat it; it has a pit",
"must": "have to",
"fuse": "join two things"
},
"RHY": [
[
"gum",
[
"hum",
"plum"
],
[
"huge",
"mule"
]
],
[
"tub",
[
"cub",
"rub"
],
[
"fun",
"use"
]
],
[
"run",
[
"fun",
"sun"
],
[
"dug",
"must"
]
],
[
"rug",
[
"dug",
"mug"
],
[
"cub",
"fuse"
]
],
[
"dust",
[
"must",
"rust"
],
[
"mule",
"fun"
]
]
],
"warm": [
[
"box",
"The game came in a box."
],
[
"home",
"We run home."
]
],
"review": [
[
"rope",
"The rope is long."
],
[
"nose",
"Rub your nose."
]
],
"heart": [
[
"look",
"Look at the bird."
],
[
"their",
"This is their house."
]
],
"sortSay": "Short u or long u?",
"sortHint": "Silent e at the end? Then u says its name.",
"hook": {
"label": "The sock man",
"title": "Short u, long u.",
"pic": "/pics/ws-u07-mule.webp",
"alt": "Long ago, a sock maker loads a big sack on his mule",
"pair": [
{
"text": "A <b>cub</b> naps.",
"pic": "/pics/ws-w-cub.webp",
"alt": "A little bear cub sitting"
},
{
"text": "The <b>mule</b> has a big bag.",
"pic": "/pics/ws-w-mule.webp",
"alt": "A grey mule with long ears"
}
],
"point": "<b>Cub</b> has short u. <b>Mule</b> has long u. The e at the end makes the u long."
},
"hookb": {
"kind": "pick",
"say": "Which word says the name of u?",
"show": "<p class=\"spsent\">u says its name, as in <b>mule</b></p>",
"opts": [
"hum",
"huge"
],
"right": 1,
"n": "huge",
"why": "h · <b>u</b> · g · e. The silent e makes u say its name. <b>huge</b>.",
"pay": "Huge has long u!"
},
"teach": [
{
"label": "short u",
"title": "Watch me spell <em>cub</em>.",
"parts": [
"c",
"u",
"b"
],
"notes": [
"You hear k. Write <b>c</b>.",
"Short u, like up. Write <b>u</b>.",
"Write <b>b</b>."
],
"end": "Short u: cub."
},
{
"label": "silent e",
"title": "Now <em>mule</em>.",
"parts": [
"m",
"u",
"l",
"e"
],
"notes": [
"Write <b>m</b>.",
"The u says its name. Write <b>u</b>.",
"Write <b>l</b>.",
"Add a silent <b>e</b>. It makes u say its name."
],
"end": "Silent e: the u says its name: mule."
},
{
"label": "blend at the end",
"title": "Now <em>must</em>.",
"parts": [
"m",
"u",
"s",
"t"
],
"notes": [
"Write <b>m</b>.",
"Short u. Write <b>u</b>.",
"Write <b>s</b>.",
"t right after it. Write <b>t</b>. A blend!"
],
"end": "It ends with st: must."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"use\"? Who's right?",
"show": "<p class=\"spsent\">I ___ a pen in class.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "us"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "use"
}
],
"c": "uze",
"right": 1,
"why": "Long u: add a silent <b>e</b>. <b>use</b>.",
"pay": "Avi added the silent e!",
"hint": "Long u needs a silent e."
},
"we3": {
"w": "mule",
"hint": "Long u: add a silent e."
},
"par": {
"who": "Zevi",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "A man made socks. He likes to hume a tune as he makes them. Then he has a huj bag of socks. He says, \"I muste take them to the shop. What can I uss to tote them?\" He put the bag on his mul. Then he fed it a plumm.",
"fix": [
[
"hume",
"hum"
],
[
"huj",
"huge"
],
[
"muste",
"must"
],
[
"uss",
"use"
],
[
"mul",
"mule"
],
[
"plumm",
"plum"
]
]
},
"oops": {
"say": "Dovid spelled huge as hug. Why?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "A whale is <b>hug</b>.",
"opts": [
"He left out the e at the end. Huge has long u.",
"Huge needs two g's.",
"He left out the h."
],
"right": 0,
"n": "silent e",
"why": "Huge has long u. Long u needs a silent e: <b>huge</b>.",
"pay": "Huge has a silent e!",
"w": "huge"
},
"done": {
"say": "I can spell short u and long u!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask someone to read you the 10 words. Spell each one."
}
});
