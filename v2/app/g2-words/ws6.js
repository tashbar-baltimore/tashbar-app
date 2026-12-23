/* v2/app/g2-words/ws6.js: Grade 2 Word Study, Unit 6 (Short o and long o).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 6: her word list, review and heart words, word sort, rhymes, meanings, sentences and spelling test.
   Changes from the book: boys' names; dock for dog and a harbor scene (school rule 2026-11-28: no pet dogs or puppies in K-2); Ima/Abba in sentences; her unit has no proofread page, so the note is written in her style. Builds on: Unit 5: short i and long i (silent e). Engine: ws-unit.js. */
WSU({
"id": "g2-ws6",
"skill": "I can spell short o, and long o with a silent e.",
"builds": "Unit 5: short i and long i (silent e)",
"scene": {"pic": "/pics/g1-harbor-bg.webp", "alt": "A sunny harbor with a wooden dock, rope on the posts, boats, and homes on the far shore", "places": [{"x": 40, "y": 48, "w": 26, "h": 20}, {"x": 74, "y": 48, "w": 26, "h": 20}], "at": {"x": 62, "y": 86, "w": 40}, "grows": {"pieces": ["/pics/ws2-g-rowboat.webp"], "size": 5, "n": 10, "at": [[34, 62, 0], [44, 66, 0], [54, 62, 0], [64, 66, 0], [74, 62, 0], [84, 66, 0], [39, 72, 0], [59, 72, 0], [79, 72, 0], [92, 58, 0]]}},
"today": "Short o, or long o with silent e.",
"reteach": {"way": "two words that differ only by the e", "teach": [{"label": "not", "title": "Say <em>not</em>.", "parts": ["n", "o", "t"], "notes": ["n.", "o, like on.", "t."], "end": "<b>not</b>: short o."}, {"label": "note", "title": "Now <em>note</em>.", "parts": ["n", "o", "t", "e"], "notes": ["n.", "o says its name.", "t.", "e at the end."], "end": "The e makes o say its name: <b>note</b>."}]},
"tryActs": ["sort", "sent", "hear", "sortBig", "sent", "hear"],
"groups": [
{
"blank": "o[^aeiou]+$",
"bin": "short o (as in on)",
"tap": "short o",
"words": [
"box",
"fox",
"dock",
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
"dock": "Pull the boat up to the ___.",
"cone": "An orange ___ stands in the road.",
"rope": "Max can jump ___ ten times.",
"lock": "Bob will ___ the gate.",
"nose": "I smell with my ___.",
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
"fog",
"jog"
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
"dock"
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
"label": "At the dock",
"title": "Short o, long o.",
"pic": "/pics/g1-harbor-bg.webp",
"alt": "A sunny harbor with a wooden dock and rope on the posts",
"pair": [
{
"text": "Dovid has a <b>box</b>.",
"pic": "/pics/ws-w-box.webp",
"alt": "A closed cardboard box"
},
{
"text": "He ties it with a <b>rope</b>.",
"pic": "/pics/ws-w-rope.webp",
"alt": "A coil of thick brown rope"
}
],
"point": "<b>Box</b> has short o. <b>Rope</b> has long o. The e at the end makes the o long."
},
"hookb": {
"kind": "pick",
"say": "Which word says the name of o?",
"show": "<p class=\"spsent\">o says its name, as in <b>note</b></p>",
"opts": [
"dock",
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
"show": "<p class=\"spsent\">I smell with my ___.</p>",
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
"text": "We went to the dok. A fish smell hit my nos. There was a foxe by a boks! Abba tied the boat with a roap. Then we went hoam for lunch.",
"fix": [
[
"dok",
"dock"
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
