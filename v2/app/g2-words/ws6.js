/* v2/app/g2-words/ws6.js: Grade 2 Word Study, Unit 6 (Short o and long o).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 6: her word list, review and heart words, word sort, rhymes, meanings, sentences and spelling test.
   Changes from the book: boys' names; Ima/Abba in sentences; her unit has no proofread page, so the note is written in her style. Builds on: Unit 5: short i and long i (silent e). Engine: ws-unit.js. */
WSU({
"id": "g2-ws6",
"skill": "I can spell short o, and long o with a silent e.",
"builds": "Unit 5: short i and long i (silent e)",
"groups": [
{
"bin": "short o (as in on)",
"tap": "short o",
"words": [
"box",
"fox",
"dog",
"lock",
"pot"
]
},
{
"bin": "long o, o_e (as in note)",
"tap": "long o",
"words": [
"cone",
"home",
"nose",
"poke",
"rope"
]
}
],
"SENT": {
"box": "The game came in a square ___.",
"dog": "Ron has a pet ___ and a lamb.",
"cone": "My ice cream fell off the ___!",
"rope": "Tie the bag with a ___.",
"lock": "Bob used a key to ___ the door.",
"nose": "A dog has a wet ___.",
"fox": "A ___ ran into the woods.",
"poke": "Do not ___ the baby.",
"pot": "Ima cooks soup in a big ___.",
"home": "We walk ___ after shul."
},
"CLUE": {
"nose": "part of a face",
"fox": "a wild animal",
"poke": "push with a finger",
"pot": "a round, deep pan",
"home": "the place where you live"
},
"RHY": [
[
"ox",
[
"box",
"fox"
],
[
"home",
"nose"
]
],
[
"log",
[
"dog",
"fog"
],
[
"poke",
"cone"
]
],
[
"rock",
[
"lock",
"sock"
],
[
"rope",
"pot"
]
],
[
"joke",
[
"poke",
"woke"
],
[
"lock",
"box"
]
],
[
"hope",
[
"rope",
"slope"
],
[
"pot",
"dog"
]
]
],
"warm": [
[
"five",
"I have five fingers."
],
[
"pick",
"I pick a flower."
]
],
"review": [
[
"side",
"Stand on this side."
],
[
"line",
"Stand in line."
]
],
"heart": [
[
"have",
"I have a hat."
],
[
"off",
"Turn off the light."
],
[
"took",
"He took a book."
]
],
"sortSay": "Short o or long o?",
"sortHint": "Silent e at the end? Then o says its name.",
"hook": {
"label": "The dog",
"title": "Dovid's <em>dog</em> runs <em>home</em>!",
"pic": "/pics/ws-u06-dog.webp",
"alt": "Dovid runs after his brown dog",
"lines": [
"His <b>dog</b> has a cold, wet <b>nose</b>.",
"He runs <b>home</b> for his food.",
"Say <b>dog</b>, then <b>home</b>. Hear the o change?"
]
},
"hookb": {
"kind": "pick",
"say": "Which word says the name of o?",
"show": "<p class=\"spsent\">o says its name: /ō/ as in <b>note</b></p>",
"opts": [
"dog",
"home"
],
"right": 1,
"n": "home",
"why": "h · <b>o</b> · m · e. The silent e makes o say its name. <b>home</b>.",
"pay": "home has long o!"
},
"teach": [
{
"label": "short o",
"title": "Watch me spell <em>pot</em>.",
"parts": [
"p",
"o",
"t"
],
"notes": [
"/p/. Write <b>p</b>.",
"Short o, like on. Write <b>o</b>.",
"/t/. Write <b>t</b>."
],
"end": "Short o: pot."
},
{
"label": "silent e",
"title": "Now <em>rope</em>.",
"parts": [
"r",
"o",
"p",
"e"
],
"notes": [
"/r/. Write <b>r</b>.",
"o says its name: /ō/. Write <b>o</b>.",
"/p/. Write <b>p</b>.",
"Add a silent <b>e</b>. It makes o say its name."
],
"end": "Silent e: o says its name. rope."
},
{
"label": "ck or k_e",
"title": "<em>lock</em> or <em>poke</em>?",
"parts": [
"l",
"o",
"ck"
],
"notes": [
"/l/. Write <b>l</b>.",
"Short o. Write <b>o</b>.",
"Short vowel, then /k/? Write <b>ck</b>. Long o? Write k + silent e: poke."
],
"end": "lock has ck. poke has k and a silent e."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"nose\"? Who's right?",
"show": "<p class=\"spsent\">A dog has a wet ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "nos"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "nose"
}
],
"right": 1,
"why": "Long o: add a silent <b>e</b>. <b>nose</b>.",
"pay": "Avi added the silent e!",
"hint": "Long o needs a silent e."
},
"we3": {
"w": "lock",
"hint": "Short vowel, then /k/ at the end: ck."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "My dogg likes to run. He sniffs with his nos. He found a foxe in a boks! I held his roap. Then we went hoam for lunch.",
"fix": [
[
"dogg",
"dog"
],
[
"nos",
"nose"
],
[
"foxe",
"fox"
],
[
"boks",
"box"
],
[
"roap",
"rope"
],
[
"hoam",
"home"
]
]
},
"oops": {
"say": "Avi spelled cone as con. Why?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "My ice cream fell off the <b>con</b>!",
"opts": [
"He forgot the silent e. Cone has long o.",
"Cone needs two n's.",
"He wrote short a."
],
"right": 0,
"n": "silent e",
"why": "Cone says /ō/. Long o needs a silent e: <b>cone</b>.",
"pay": "cone has a silent e!",
"w": "cone"
},
"done": {
"say": "I can spell short o and long o!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "ask someone to read you the 10 words. Spell each one."
}
});
