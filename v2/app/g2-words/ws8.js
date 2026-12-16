/* v2/app/g2-words/ws8.js: Grade 2 Word Study, Unit 8 (Soft c and soft g).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 8: her word list, review and heart words, word sort, rhymes, meanings, sentences and spelling test.
   Changes from the book: boys' names; Ima/Abba in sentences; her unit has no proofread page, so the note is written in her style. Builds on: Units 4-7: the silent e. Engine: ws-unit.js. */
WSU({
"id": "g2-ws8",
"skill": "I can spell words with soft c and soft g.",
"builds": "Units 1-7: c as in cat and g as in got",
"groups": [
{
"bin": "soft c: ce (as in spice)",
"tap": "soft c",
"words": [
"trace",
"place",
"space",
"ice",
"mice"
]
},
{
"bin": "soft g: ge, dge (as in page)",
"tap": "soft g",
"words": [
"badge",
"cage",
"bulge",
"range",
"barge"
]
}
],
"SENT": {
"badge": "The police officer wore a ___ on his jacket.",
"trace": "You can ___ around the box to draw a square.",
"place": "School is a busy ___.",
"range": "The cows roam on the open ___.",
"space": "The stars are out in ___.",
"ice": "The pond froze into ___.",
"cage": "The bird sings in its ___.",
"mice": "Two little ___ ran by.",
"barge": "A ___ floats down the river.",
"bulge": "His bag has a ___ from all the books."
},
"CLUE": {
"barge": "a kind of boat",
"ice": "frozen water",
"bulge": "a bump that sticks out",
"cage": "a pen for an animal",
"mice": "small animals that squeak"
},
"RHY": [
[
"nice",
[
"ice",
"mice"
],
[
"cage",
"badge"
]
],
[
"page",
[
"cage",
"stage"
],
[
"place",
"ice"
]
],
[
"face",
[
"place",
"space"
],
[
"range",
"barge"
]
],
[
"large",
[
"barge",
"charge"
],
[
"trace",
"mice"
]
],
[
"race",
[
"trace",
"lace"
],
[
"bulge",
"cage"
]
]
],
"warm": [
["fun", "We had fun."],
["plum", "I ate a plum."]
],
"review": [
[
"mule",
"The mule carried the bag."
],
[
"huge",
"He had a huge bag."
]
],
"heart": [
[
"out",
"Go out to play."
],
[
"wash",
"Wash your hands."
],
[
"saw",
"I saw a bird."
]
],
"sortSay": "Soft c or soft g?",
"sortHint": "c before e says /s/. g before e says /j/.",
"hook": {
"label": "The stars",
"title": "The stars are out in <em>space</em>!",
"pic": "/pics/big-dipper-and-north-star.webp",
"alt": "Night sky with bright stars above mountains",
"lines": [
"Space is a huge <b>place</b>.",
"Say <b>space</b>. The c says /s/.",
"Say <b>page</b>. The g says /j/."
]
},
"hookb": {
"kind": "pick",
"say": "In which word does c say /s/?",
"show": "<p class=\"spsent\">soft c: c says /s/ before e</p>",
"opts": [
"cub",
"ice"
],
"right": 1,
"n": "ice",
"why": "i · <b>c</b> · e. c before e says /s/. <b>ice</b>.",
"pay": "ice has soft c!"
},
"teach": [
{
"label": "soft c",
"title": "Watch me spell <em>ice</em>.",
"parts": [
"i",
"c",
"e"
],
"notes": [
"Long i: /ī/. Write <b>i</b>.",
"/s/. Before e, c says /s/. Write <b>c</b>.",
"Add <b>e</b>. It makes c soft and i long."
],
"end": "c before e says /s/: ice."
},
{
"label": "soft g",
"title": "Now <em>cage</em>.",
"parts": [
"c",
"a",
"g",
"e"
],
"notes": [
"/k/. Write <b>c</b>.",
"Long a. Write <b>a</b>.",
"/j/. Before e, g says /j/. Write <b>g</b>.",
"Add <b>e</b>. It makes g soft."
],
"end": "g before e says /j/: cage."
},
{
"label": "dge",
"title": "A rule for <em>badge</em>.",
"parts": [
"b",
"a",
"dge"
],
"notes": [
"/b/. Write <b>b</b>.",
"Short a. Write <b>a</b>.",
"Short vowel, then /j/ at the end? Write <b>dge</b>."
],
"end": "Short vowel, then /j/: dge. badge."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"badge\"? Who's right?",
"show": "<p class=\"spsent\">The officer wore a ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "baje"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "badge"
}
],
"right": 1,
"why": "Short a, then /j/ at the end: write <b>dge</b>. <b>badge</b>.",
"pay": "Avi used the dge rule!",
"hint": "Short vowel, then /j/ at the end."
},
"we3": {
"w": "space",
"hint": "c before e says /s/."
},
"par": {
"who": "Shmuli",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "My class has two pet myce. They live in a cajge. It is a nice plase for them. They have lots of spase to run. They get fresh water, not ise. My teacher gave me a bajge for taking care of them.",
"fix": [
[
"myce",
"mice"
],
[
"cajge",
"cage"
],
[
"plase",
"place"
],
[
"spase",
"space"
],
[
"ise",
"ice"
],
[
"bajge",
"badge"
]
]
},
"oops": {
"say": "Dovid spelled place as plase. Why?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "School is a busy <b>plase</b>.",
"opts": [
"/s/ at the end after long a: write ce.",
"He forgot the l.",
"Place needs two a's."
],
"right": 0,
"n": "ce",
"why": "In <b>place</b>, c before e says /s/. Write <b>ce</b>.",
"pay": "place has ce!",
"w": "place"
},
"done": {
"say": "I can spell soft c and soft g!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "ask someone to read you the 10 words. Spell each one."
}
});
