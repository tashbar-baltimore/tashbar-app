/* v2/app/g2-words/ws6.js: Grade 2 Word Study, Unit 6 (Short o and long o).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 6: her word list, review and heart words, word sort, rhymes, meanings, sentences and spelling test.
   Changes from the book: boys' names; Ima/Abba in sentences; her unit has no proofread page, so the note is written in her style. Builds on: Unit 5: short i and long i (silent e). Engine: ws-unit.js. */
WSU({
"id": "g2-ws6",
"skill": "I can spell short o, and long o with a silent e.",
"builds": "Unit 5: short i and long i (silent e)",
"scene": {"pic": "/pics/ws-u06-dog.webp", "alt": "Dovid runs after his brown dog on a rope leash toward a brick house", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 26, "y": 86, "w": 36}, "grows": {"pieces": ["/pics/ws2-g-pawprint.webp"], "size": 4, "n": 10, "at": [[48, 94, 0], [53, 90, 0], [58, 94, 0], [63, 90, 0], [68, 94, 0], [73, 90, 0], [78, 94, 0], [83, 90, 0], [88, 94, 0], [93, 90, 0]]}},
"today": "Short o, or long o with silent e.",
"reteach": {"way": "two words that differ only by the e", "teach": [{"label": "not", "title": "Say <em>not</em>.", "parts": ["n", "o", "t"], "notes": ["n.", "o, like on.", "t."], "end": "<b>not</b>: short o."}, {"label": "note", "title": "Now <em>note</em>.", "parts": ["n", "o", "t", "e"], "notes": ["n.", "o says its name.", "t.", "e at the end."], "end": "The e makes o say its name: <b>note</b>."}]},
"tryActs": ["sent", "sort", "hear", "clue", "sortBig", "sent"],
"groups": [
{
"blank": "o[^aeiou]+$",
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
"blank": "o(?<k>[^aeiou]+)e$",
"bin": "long o + silent e (as in note)",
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
"box": "The game came in a big ___.",
"dog": "Ron has a pet ___ that barks.",
"cone": "A pine tree drops a ___.",
"rope": "Tie the box with a ___.",
"lock": "Bob will ___ the gate.",
"nose": "A dog has a wet ___.",
"fox": "A red ___ ran into its den.",
"poke": "Do not ___ him with a stick.",
"pot": "Ima has a big ___ on the stove.",
"home": "We walk ___ after shul."
},
"CLUE": {
"nose": "you smell with it",
"fox": "it has red fur and digs a den",
"poke": "tap hard with a stick",
"pot": "a round, deep pan",
"home": "The place where you live"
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
"I have five pens."
],
[
"pick",
"I pick a fig."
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
"took",
"He took my pen."
]
],
"sortSay": "Short o or long o?",
"sortHint": "Silent e at the end? Then o says its name.",
"hook": {
"label": "The dog",
"title": "Short o, long o.",
"pic": "/pics/ws-u06-dog.webp",
"alt": "Dovid runs after his brown dog",
"pair": [
{
"text": "Dovid has a <b>dog</b>.",
"pic": "/pics/ws-w-dog.webp",
"alt": "A friendly brown dog with a wet black nose"
},
{
"text": "The dog has a wet <b>nose</b>.",
"pic": "/pics/ws-w-nose.webp",
"alt": "A cartoon puppy's face up close, the wet nose in front"
}
],
"point": "<b>Dog</b> has short o. <b>Nose</b> has long o. The e at the end makes the o long."
},
"hookb": {
"kind": "pick",
"say": "Which word says the name of o?",
"show": "<p class=\"spsent\">o says its name, as in <b>note</b></p>",
"opts": [
"dog",
"home"
],
"right": 1,
"n": "home",
"why": "h · <b>o</b> · m · e. The silent e makes o say its name. <b>home</b>.",
"pay": "Home has long o!"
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
"Write <b>p</b>.",
"Short o, like on. Write <b>o</b>.",
"Write <b>t</b>."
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
"Write <b>r</b>.",
"The o says its name. Write <b>o</b>.",
"Write <b>p</b>.",
"Add a silent <b>e</b>. It makes o say its name."
],
"end": "Silent e: o says its name. rope."
},
{
"label": "ck or k_e",
"title": "<em>Lock</em> or <em>poke</em>?",
"parts": [
"l",
"o",
"ck"
],
"notes": [
"Write <b>l</b>.",
"Short o. Write <b>o</b>.",
"Short a, e, i, o or u, then k? Write <b>ck</b>. Long o? Write k + silent e: poke."
],
"end": "Lock has ck. Poke has k and a silent e."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"nose\"? Who's right?",
"show": "<p class=\"spsent\">A dog has a wet ___.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "nose"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "nos"
}
],
"c": "noze",
"right": 0,
"why": "Long o: add a silent <b>e</b>. <b>nose</b>.",
"pay": "Chaim added the silent e!",
"hint": "Long o needs a silent e."
},
"we3": {
"w": "lock",
"hint": "Short a, e, i, o or u, then k at the end: ck."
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
"wrote": "A pine tree drops a <b>con</b>.",
"opts": [
"He left out the e at the end. Cone has long o.",
"Cone needs two n's.",
"He put short a."
],
"right": 0,
"n": "silent e",
"why": "Cone has long o. Long o needs a silent e: <b>cone</b>.",
"pay": "Cone has a silent e!",
"w": "cone"
},
"done": {
"say": "I can spell short o and long o!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask someone to read you the 10 words. Spell each one."
}
});
