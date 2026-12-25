/* v2/app/g2-words/ws11.js: Grade 2 Word Study, Unit 11 (Long a teams).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 11: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names, Ima and Abba. Builds on: Unit 4: long a with a silent e. Engine: ws-unit.js. Code: WS.G2.U11. */
WSU({
"id": "g2-ws11",
"skill": "I can spell long a with ai, ay, ea, eigh and ey.",
"builds": "Unit 4: long a with a silent e (cake)",
"scene": {"pic": "/pics/ws-u11-train.webp", "alt": "Naftali with a suitcase and Zaidy wait on a country platform as a steam train comes in", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 22, "y": 15, "w": 36}, "grows": {"pieces": ["/pics/ws2-g-suitcase.webp"], "size": 6, "n": 10, "at": [[46, 90, 0], [52, 93, 0], [58, 90, 0], [44, 96, 0], [50, 97, 0], [56, 96, 0], [93, 90, 0], [97, 94, 0], [62, 95, 0], [40, 93, 0]]}},
"today": "Long a: ai inside, ay at the end.",
"reteach": {"way": "where the sound is: inside or at the end", "teach": [{"label": "rain", "title": "Say <em>rain</em>. Long a is inside.", "parts": ["r", "ai", "n"], "notes": ["r.", "ai: long a inside.", "n."], "end": "<b>rain</b>."}, {"label": "stay", "title": "Say <em>stay</em>. Long a is at the end.", "parts": ["s", "t", "ay"], "notes": ["s.", "t.", "ay: long a at the end."], "end": "<b>stay</b>."}]},
"tryActs": ["gap:0", "sort", "gap:1", "sent", "fix:2", "clue"],
"groups": [
{
"blank": "ai",
"bin": "ai (as in rain)",
"tap": "ai",
"words": [
"nail",
"train",
"main"
]
},
{
"blank": "ay",
"bin": "ay (as in day)",
"tap": "ay",
"words": [
"hay",
"stay"
]
},
{
"blank": "eigh|ea|ey",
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
"nail": "Abba can hang his hat on a ___.",
"train": "A ___ runs on tracks.",
"weigh": "How much does the box ___?",
"prey": "Cats like to hunt for ___.",
"sleigh": "The ___ slid on the snow.",
"steak": "We ate ___ and rice.",
"stay": "Please ___ in your seat.",
"break": "Do not ___ the cup.",
"main": "This is the ___ road.",
"hay": "Horses eat ___."
},
"CLUE": {
"steak": "meat you can grill",
"stay": "not go",
"break": "to crack into pieces",
"main": "the big one, the top one",
"hay": "grass for a horse to eat"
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
"cue": {
"hay": "horses eat it",
"prey": "what a cat hunts",
"weigh": "on a scale",
"sleigh": "it slides on snow"
},
"sortHint": "ai in the middle? ay at the end? If not: ea, eigh or ey.",
"hook": {
"label": "The train",
"title": "Long a, many ways.",
"pic": "/pics/ws-u11-train.webp",
"alt": "Naftali and Zeidy wait for a steam train",
"pair": [
{"text": "Get on the <b>train</b>.", "pic": "/pics/ws-w-train.webp", "alt": "A red steam train engine"},
{"text": "The <b>sleigh</b> is in the snow.", "pic": "/pics/ws-w-sleigh.webp", "alt": "A wooden sleigh on snow, no rider"}
],
"point": "<b>Train</b> has ai. <b>Sleigh</b> has eigh. Both say long a."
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
"pay": "Train has ai!"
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
"Write <b>n</b>.",
"Long a in the middle? Often <b>ai</b>.",
"Write <b>l</b>."
],
"end": "Long a in the middle is often ai. <b>nail</b>.",
"we": {"w": "train", "hint": "Like nail: ai."}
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
"Write <b>s</b>.",
"Write <b>t</b>.",
"Long a at the end? Most often <b>ay</b>."
],
"end": "Long a at the end is most often ay: stay. Sometimes it is ey: prey.",
"we": {"w": "hay", "hint": "Like stay: ay at the end."}
},
{
"label": "eigh",
"title": "A tricky one: <em>weigh</em>.",
"parts": [
"w",
"eigh"
],
"notes": [
"Write <b>w</b>.",
"Long a here is spelled <b>eigh</b>."
],
"end": "Weigh has eigh. Learn it by heart.",
"we": {"w": "sleigh", "hint": "Like weigh: eigh."}
},
{
"label": "ea",
"title": "One more tricky one: <em>steak</em>.",
"parts": [
"s",
"t",
"ea",
"k"
],
"notes": [
"Write <b>s</b>.",
"Write <b>t</b>.",
"Long a here is spelled <b>ea</b>.",
"Write <b>k</b>."
],
"end": "Steak has ea. Learn it by heart.",
"we": {"w": "break", "hint": "Like steak: ea."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"hay\"? Who's right?",
"show": "<p class=\"spsent\">Horses eat ___.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "hai"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "hay"
}
],
"c": "hae",
"right": 1,
"why": "Long a at the end is most often <b>ay</b>. <b>hay</b>.",
"pay": "Dovid used ay at the end!",
"hint": "Long a at the end: most often ay."
},
"we3": {
"w": "train",
"hint": "Long a in the middle: ai."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "A sleagh ride is fun. A horse will need to eat some hai. It is fun to ride a trayn, as well. You do not have to stai in your seat. Back then, the train was the mayn way to go. Some trains had staik for lunch.",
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
"In train, the long a is ai.",
"He left out the r.",
"Train needs an e at the end."
],
"right": 0,
"n": "ai",
"why": "In the middle, long a is often <b>ai</b>. <b>train</b>.",
"pay": "Train has ai!",
"w": "train"
},
"done": {
"say": "I can spell long a words!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "eigh|ai|ay|ey|ea"
});
