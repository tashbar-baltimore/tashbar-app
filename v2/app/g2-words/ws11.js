/* v2/app/g2-words/ws11.js: Grade 2 Word Study, Unit 11 (Long a teams).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 11: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names, Ima and Abba. Builds on: Unit 4: long a with a silent e. Engine: ws-unit.js. Code: WS.G2.U11. */
WSU({
"id": "g2-ws11",
"skill": "I can spell long a with ai, ay, ea, eigh and ey.",
"builds": "Unit 4: long a with a silent e (cake)",
"groups": [
{
"bin": "ai (as in rain)",
"tap": "ai",
"words": [
"nail",
"train",
"main"
]
},
{
"bin": "ay (as in day)",
"tap": "ay",
"words": [
"hay",
"stay"
]
},
{
"bin": "ea, eigh, ey",
"tap": "ea, eigh or ey",
"words": [
"break",
"steak",
"weigh",
"sleigh",
"prey"
]
}
],
"SENT": {
"nail": "Abba hammered a ___ to hang the picture.",
"train": "A ___ runs on tracks.",
"weigh": "How much does the box ___?",
"prey": "Cats like to hunt for ___.",
"sleigh": "The ___ moved over the ice.",
"steak": "We ate ___ for dinner.",
"stay": "Please ___ in your seat.",
"break": "Do not ___ the cup.",
"main": "This is the ___ road.",
"hay": "Horses eat ___."
},
"CLUE": {
"steak": "a kind of meat",
"stay": "not go",
"break": "to crack into pieces",
"main": "most important",
"hay": "cut and dried grass"
},
"RHY": [
[
"rain",
[
"train",
"main"
],
[
"hay",
"break"
]
],
[
"day",
[
"hay",
"stay"
],
[
"nail",
"train"
]
],
[
"tail",
[
"nail",
"mail"
],
[
"prey",
"steak"
]
],
[
"make",
[
"break",
"steak"
],
[
"main",
"sleigh"
]
],
[
"way",
[
"prey",
"stay"
],
[
"train",
"nail"
]
]
],
"warm": [
[
"splash",
"The duck made a big splash."
],
[
"throne",
"The king sat on his throne."
]
],
"review": [
[
"scrape",
"I fell and got a scrape."
],
[
"strange",
"What a strange noise!"
]
],
"heart": [
[
"good",
"This is good."
],
[
"often",
"We often play."
],
[
"two",
"I have two hands."
]
],
"sortSay": "Sort by how long a is spelled.",
"sortHint": "Look for ai, ay, or the rest.",
"hook": {
"label": "The train",
"title": "All aboard the <em>train</em>!",
"pic": "/pics/ws-u11-train.webp",
"alt": "Naftali and Zaidy wait for a steam train",
"lines": [
"Long ago, the <b>main</b> way to travel was a <b>train</b>.",
"Say <b>train</b>. Hear a say its name?",
"Long a has many spellings!"
]
},
"hookb": {
"kind": "pick",
"say": "Which word has long a spelled ai?",
"show": "<p class=\"spsent\">long a: <b>ai</b> as in rain</p>",
"opts": [
"train",
"hay"
],
"right": 0,
"n": "train",
"why": "tr · <b>ai</b> · n. Long a spelled <b>ai</b>.",
"pay": "train has ai!"
},
"teach": [
{
"label": "ai and ay",
"title": "Watch me spell <em>nail</em>.",
"parts": [
"n",
"ai",
"l"
],
"notes": [
"/n/. Write <b>n</b>.",
"Long a in the middle? Often <b>ai</b>.",
"/l/. Write <b>l</b>."
],
"end": "ai in the middle: nail. ay at the end: hay."
},
{
"label": "ay at the end",
"title": "Now <em>stay</em>.",
"parts": [
"s",
"t",
"ay"
],
"notes": [
"/s/. Write <b>s</b>.",
"/t/. Write <b>t</b>.",
"Long a at the end? Write <b>ay</b>."
],
"end": "Long a at the end of a word: ay."
},
{
"label": "eigh",
"title": "A tricky one: <em>weigh</em>.",
"parts": [
"w",
"eigh"
],
"notes": [
"/w/. Write <b>w</b>.",
"Long a here is spelled <b>eigh</b>. Learn it by heart."
],
"end": "weigh: long a spelled eigh."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"hay\"? Who's right?",
"show": "<p class=\"spsent\">Horses eat ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "hai"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "hay"
}
],
"right": 1,
"why": "Long a at the end: write <b>ay</b>. <b>hay</b>.",
"pay": "Avi used ay at the end!",
"hint": "Long a at the end of a word."
},
"we3": {
"w": "train",
"hint": "Long a in the middle: ai."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "There are many ways to travel. A sleagh ride is fun. A horse will need to eat some hai. It is fun to take a trayn. You don't have to stai in your seat. Long ago, the train was the mayn way to travel. Some trains served staik for dinner.",
"fix": [
[
"sleagh",
"sleigh"
],
[
"hai",
"hay"
],
[
"trayn",
"train"
],
[
"stai",
"stay"
],
[
"mayn",
"main"
],
[
"staik",
"steak"
]
]
},
"oops": {
"say": "Dovid wrote trayn. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "A <b>trayn</b> runs on tracks.",
"opts": [
"ay goes at the end. In the middle, write ai.",
"He forgot the r.",
"Train needs a silent e."
],
"right": 0,
"n": "ai",
"why": "Long a in the middle of a word: <b>ai</b>. <b>train</b>.",
"pay": "train has ai!",
"w": "train"
},
"done": {
"say": "I can spell long a teams!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "ask someone to read you the 10 words. Spell each one."
},
"teams": "eigh|ai|ay|ey|ea"
});
