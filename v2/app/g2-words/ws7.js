/* v2/app/g2-words/ws7.js: Grade 2 Word Study, Unit 7 (Short u and long u).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 7: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names; Ima/Abba in sentences. Builds on: Unit 6: short o and long o (silent e). Engine: ws-unit.js. */
WSU({
"id": "g2-ws7",
"skill": "I can spell short u, and long u with a silent e.",
"builds": "Unit 6: short o and long o (silent e)",
"groups": [
{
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
"bin": "long u, u_e (as in mule)",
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
"mule": "A ___ is an animal with long ears.",
"hum": "Can you ___ a tune?",
"use": "I ___ a pen to write my name.",
"fun": "We had ___ at the birthday party.",
"dug": "The dog ___ a hole.",
"huge": "An elephant is ___.",
"cub": "The bear has a little ___.",
"plum": "I ate a sweet ___.",
"must": "We ___ wash our hands.",
"fuse": "Glue can ___ two pieces together."
},
"CLUE": {
"dug": "made a hole in the ground",
"huge": "very big",
"cub": "a young bear",
"plum": "a sweet fruit",
"must": "have to",
"fuse": "join two things together"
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
"rule",
[
"mule",
"pool"
],
[
"hum",
"plum"
]
]
],
"warm": [
["box", "The game came in a box."],
["home", "We walk home."]
],
"review": [
[
"rope",
"Tie the bag with a rope."
],
[
"nose",
"Touch your nose."
]
],
"heart": [
[
"look",
"Look at the bird."
],
[
"yes",
"Yes, I can."
],
[
"their",
"This is their house."
]
],
"sortSay": "Short u or long u?",
"sortHint": "Silent e at the end? Then u says its name.",
"hook": {
"label": "The sock maker",
"title": "The sock maker had a <em>huge</em> bag!",
"pic": "/pics/ws-u07-mule.webp",
"alt": "Long ago, a sock maker loads a big sack on his mule",
"lines": [
"He loads it on his <b>mule</b>.",
"He likes to <b>hum</b> as he works.",
"Say <b>hum</b>, then <b>huge</b>. Hear the u change?"
]
},
"hookb": {
"kind": "pick",
"say": "Which word says the name of u?",
"show": "<p class=\"spsent\">u says its name: /ū/ as in <b>mule</b></p>",
"opts": [
"hum",
"huge"
],
"right": 1,
"n": "huge",
"why": "h · <b>u</b> · g · e. The silent e makes u say its name. <b>huge</b>.",
"pay": "huge has long u!"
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
"/k/. Write <b>c</b>.",
"Short u, like up. Write <b>u</b>.",
"/b/. Write <b>b</b>."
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
"/m/. Write <b>m</b>.",
"u says its name: /ū/. Write <b>u</b>.",
"/l/. Write <b>l</b>.",
"Add a silent <b>e</b>. It makes u say its name."
],
"end": "Silent e: u says its name. mule."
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
"/m/. Write <b>m</b>.",
"Short u. Write <b>u</b>.",
"/s/. Write <b>s</b>.",
"/t/ right after it. Write <b>t</b>. A blend!"
],
"end": "st at the end: must."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"use\"? Who's right?",
"show": "<p class=\"spsent\">I ___ a pen to write my name.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "use"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "us"
}
],
"right": 0,
"why": "Long u: add a silent <b>e</b>. <b>use</b>.",
"pay": "Dovid added the silent e!",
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
"text": "A man made socks. He liked to hume a tune as he worked. Soon he had a hueg bag of socks. He said, \"I muste take them to the shop. What can I uss to carry them?\" He put the bag on his muel. Then he fed it a plumm.",
"fix": [
[
"hume",
"hum"
],
[
"hueg",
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
"muel",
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
"wrote": "An elephant is <b>hug</b>.",
"opts": [
"He forgot the silent e. Huge has long u.",
"Huge needs two g's.",
"He forgot the h."
],
"right": 0,
"n": "silent e",
"why": "Huge says /ū/. Long u needs a silent e: <b>huge</b>.",
"pay": "huge has a silent e!",
"w": "huge"
},
"done": {
"say": "I can spell short u and long u!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "ask someone to read you the 10 words. Spell each one."
}
});
