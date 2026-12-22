/* v2/app/g3-words/ws25.js: Level 3 Word Study, Unit 25 (Closed syllables: split between two consonants).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 26: closed and open parts. Engine: ws-unit.js. Code: WS.G3.U25. */
WSU({
"id": "g3-ws25",
"skill": "I can split a word between two consonants: rab · bit.",
"builds": "Level 2, Unit 26: closed and open parts",
"scene": {
"pic": "/pics/ws3-u25-picnic.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-basket.webp",
"/pics/ws-w-napkin.webp",
"/pics/ws-w-apple.webp",
"/pics/ws-w-pickle.webp",
"/pics/ws-w-blanket.webp",
"/pics/ws-w-basket.webp",
"/pics/ws-w-napkin.webp",
"/pics/ws-w-apple.webp"
],
"size": 7,
"n": 8,
"at": [
[
20,
68
],
[
28,
66
],
[
36,
64
],
[
14,
74
],
[
26,
74
],
[
38,
70
],
[
8,
64
],
[
22,
60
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
"bin": "two of the same",
"tap": "same",
"tapSay": "Tap the words with two same letters.",
"blank": "(?<=[aeiou])([^aeiou])\\1",
"words": [
"rabbit",
"tennis",
"muffin",
"kitten",
"sudden"
],
"reTry": "Two same letters in the middle, like #."
},
{
"bin": "two different",
"tap": "different",
"tapSay": "Tap the words with two different letters.",
"blank": "(?<=^[^aeiou]*[aeiou])[^aeiou]{2}",
"words": [
"napkin",
"picnic",
"insect",
"basket",
"problem"
],
"reTry": "Two letters in the middle, like #."
}
],
"SENT": {
"rabbit": "The ___ hopped away.",
"napkin": "Wipe your mouth with a ___.",
"picnic": "We had a ___ lunch in the park.",
"tennis": "Abba plays ___.",
"muffin": "I ate a ___.",
"insect": "An ___ has six legs.",
"kitten": "The ___ will grow into a cat.",
"basket": "Fill the ___.",
"problem": "I can solve the ___.",
"sudden": "There was a ___ noise."
},
"CLUE": {
"insect": "a bug with six legs",
"kitten": "a baby cat",
"sudden": "fast, with no warning",
"napkin": "you wipe your mouth with it",
"problem": "something to solve"
},
"RHY": [
[
"bitten",
[
"kitten",
"mitten"
],
[
"basket",
"insect"
]
],
[
"habit",
[
"rabbit"
],
[
"picnic",
"sudden",
"basket"
]
],
[
"puffin",
[
"muffin"
],
[
"napkin",
"tennis",
"problem"
]
]
],
"warm": [
[
"sale",
"It is on sale."
],
[
"rode",
"He rode fast."
]
],
"review": [
[
"magnet",
"A magnet sticks."
],
[
"pencil",
"Use a pencil."
]
],
"heart": [
[
"little",
"A little boy."
],
[
"begin",
"Let us begin."
],
[
"open",
"Open the door."
]
],
"sortSay": "Tap 🔊 to hear it. Two same letters, or two different?",
"sortHint": "Clap it. Both parts are short.",
"hook": {
"label": "Picnic",
"title": "Unpack the picnic!",
"pic": "/pics/ws3-u25-picnic.webp",
"alt": "A picnic blanket in the park with an empty basket",
"pair": [
{
"text": "<b>rab</b> | <b>bit</b>"
},
{
"text": "<b>nap</b> | <b>kin</b>"
}
],
"point": "Two consonants in the middle: cut between them."
},
"hookb": {
"kind": "pick",
"say": "Where do you cut it?",
"show": "<p class=\"spsent\">basket</p>",
"opts": [
"bas | ket",
"ba | sket"
],
"right": 0,
"n": "bas | ket",
"why": "s and k in the middle: cut between them. bas | ket.",
"pay": "bas | ket!"
},
"teach": [
{
"label": "same",
"title": "Cut <em>kitten</em>.",
"parts": [
"kit",
"ten"
],
"notes": [
"t, t in the middle. Cut between them. kit.",
"ten."
],
"end": "Each part has a short vowel."
},
{
"label": "diff",
"title": "Now <em>insect</em>.",
"parts": [
"in",
"sect"
],
"notes": [
"n, s in the middle. Cut between. in.",
"sect."
],
"end": "in | sect."
},
{
"label": "spell",
"title": "Now spell <em>muffin</em>.",
"parts": [
"muf",
"fin"
],
"notes": [
"muf: short u, f.",
"fin."
],
"end": "Spell each part. Two f's."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"tennis\"? Who's right?",
"show": "<p class=\"spsent\">Abba plays ___.</p>",
"opts": [
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "tennis"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "tenis"
}
],
"c": "tennes",
"right": 0,
"why": "ten | nis: each part has its own n.",
"pay": "Naftali wrote both n's!",
"hint": "Spell ten, then nis."
},
"we3": {
"w": "problem",
"hint": "prob | lem."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws3-u25-picnic.webp",
"alt": "The picnic",
"text": "We had a picnik. I ate a mufin. A rabit hopped by. An insekt sat on my napin. There was a suden noise.",
"fix": [
[
"picnik",
"picnic"
],
[
"mufin",
"muffin"
],
[
"rabit",
"rabbit"
],
[
"insekt",
"insect"
],
[
"napin",
"napkin"
],
[
"suden",
"sudden"
]
]
},
"oops": {
"say": "Chaim wrote baskit. Why is it wrong?",
"pic": "/pics/ws-pose-chaim-think.webp",
"alt": "Chaim",
"wrote": "Fill the <b>baskit</b>.",
"opts": [
"The second part is ket: bas | ket.",
"It needs two s's.",
"It starts with p."
],
"right": 0,
"n": "ket",
"why": "bas | <b>ket</b>.",
"pay": "bas | ket!",
"w": "basket"
},
"done": {
"say": "I can split a word into parts!",
"pic": "/pics/ws3-u25-picnic.webp",
"alt": "The picnic, all set out",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"say": {
"rabbit": "rab · bit",
"napkin": "nap · kin",
"picnic": "pic · nic",
"tennis": "ten · nis",
"muffin": "muf · fin",
"insect": "in · sect",
"kitten": "kit · ten",
"basket": "bas · ket",
"problem": "prob · lem",
"sudden": "sud · den"
},
"reteach": {
"way": "put a dot under each vowel first",
"teach": [
{
"label": "dots",
"title": "Dot the vowels in <em>napkin</em>.",
"parts": [
"n",
"a",
"pk",
"i",
"n"
],
"notes": [
"n.",
"a: dot.",
"p, k: two letters between the dots.",
"i: dot.",
"n."
],
"end": "Cut between p and k: nap | kin."
},
{
"label": "dots2",
"title": "Dot the vowels in <em>rabbit</em>.",
"parts": [
"r",
"a",
"bb",
"i",
"t"
],
"notes": [
"r.",
"a: dot.",
"b, b between.",
"i: dot.",
"t."
],
"end": "rab | bit."
}
]
}
});
