/* v2/app/g2-words/ws5.js: Grade 2 Word Study, Unit 5 (Short i and long i).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 5: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names in sentences. Builds on: Unit 4: short a and long a (silent e). Engine: ws-unit.js. */
WSU({
"id": "g2-ws5",
"skill": "I can spell short i, and long i with a silent e.",
"builds": "Unit 4: short a and long a (silent e)",
"scene": {"pic": "/pics/ws-u05-paint.webp", "alt": "Avi paints a long green line on an easel; paint jars on a table", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 86, "y": 30, "w": 22}, "grows": {"pieces": ["/pics/ws2-g-paintjar.webp"], "size": 6, "n": 8, "at": [[58, 92, 0], [64, 95, 0], [70, 92, 0], [76, 95, 0], [82, 92, 0], [88, 95, 0], [94, 92, 0], [97, 96, 0]]}},
"today": "Short i, or long i with silent e.",
"reteach": {"way": "count the sounds: the silent e gets no sound", "teach": [{"label": "fin", "title": "Say <em>fin</em>. Three sounds.", "parts": ["f", "i", "n"], "notes": ["f.", "i, like igloo.", "n."], "end": "Three sounds: <b>fin</b>."}, {"label": "line", "title": "Say <em>line</em>. Three sounds, four letters.", "parts": ["l", "i", "n", "e"], "notes": ["l.", "i says its name.", "n.", "e: no sound. It makes i long."], "end": "<b>line</b>."}]},
"tryActs": ["hear", "sort", "sent", "clue", "sortBig", "hear"],
"groups": [
{
"blank": "i[^aeiou]+$",
"bin": "short i (as in big)",
"tap": "short i",
"words": [
"did",
"fin",
"pick",
"tip",
"mix"
]
},
{
"blank": "i(?<k>[^aeiou]+)e$",
"bin": "long i + silent e (as in time)",
"tap": "long i",
"words": [
"line",
"pipe",
"five",
"side",
"hike"
]
}
],
"SENT": {
"pick": "Yossi will ___ a ripe fig from the tree.",
"line": "Ben and Dov stand in ___ for the bus.",
"tip": "Dip the ___ of the stick in the mud.",
"side": "Plants grow well on this ___ of the hill.",
"did": "I ___ my math last night.",
"fin": "A fish swims with its ___.",
"pipe": "Abba will fix the ___ by the sink. It drips.",
"mix": "I will ___ the eggs in a dish.",
"five": "Four and one make ___.",
"hike": "We went on a long ___."
},
"CLUE": {
"hike": "a long trip up a hill",
"five": "four and one more",
"pipe": "a long tube that runs to a sink",
"mix": "to stir it up",
"fin": "part of a fish"
},
"RHY": [
[
"bike",
[
"hike",
"like"
],
[
"pick",
"fin"
]
],
[
"pin",
[
"fin",
"win"
],
[
"line",
"five"
]
],
[
"ride",
[
"side",
"wide"
],
[
"did",
"tip"
]
],
[
"lick",
[
"pick",
"kick"
],
[
"hike",
"side"
]
],
[
"dive",
[
"five",
"hive"
],
[
"fin",
"mix"
]
]
],
"warm": [
[
"bake",
"We bake challah."
],
[
"back",
"Come back home."
]
],
"review": [
[
"cape",
"The king has a red cape."
],
[
"made",
"Who made this mess?"
]
],
"heart": [
[
"all",
"We all sang."
],
[
"any",
"Do you have any milk?"
],
[
"says",
"Abba says it is time."
]
],
"sortSay": "Short i or long i?",
"sortHint": "Silent e at the end? Then i says its name.",
"hook": {
"label": "Art time",
"title": "Short i, long i.",
"pic": "/pics/ws-u05-paint.webp",
"alt": "Avi paints a long green line",
"pair": [
{
"text": "A fish has a <b>fin</b>.",
"pic": "/pics/ws-w-fin.webp",
"alt": "A goldfish swimming, its big tail fin clear"
},
{
"text": "Abba can fix the <b>pipe</b>.",
"pic": "/pics/ws-w-pipe.webp",
"alt": "A short grey metal water pipe with a bend"
}
],
"point": "<b>Fin</b> has short i. <b>Pipe</b> has long i. The e at the end makes the i long."
},
"hookb": {
"kind": "pick",
"say": "Which word says the name of i?",
"show": "<p class=\"spsent\">i says its name, as in <b>time</b></p>",
"opts": [
"fin",
"five"
],
"right": 1,
"n": "five",
"why": "f · <b>i</b> · v · e. The silent e makes i say its name. <b>five</b>.",
"pay": "Five has long i!"
},
"teach": [
{
"label": "short i",
"title": "Watch me spell <em>fin</em>.",
"parts": [
"f",
"i",
"n"
],
"notes": [
"Write <b>f</b>.",
"Short i, like big. Write <b>i</b>.",
"Write <b>n</b>."
],
"end": "Short i: fin."
},
{
"label": "silent e",
"title": "Now <em>line</em>.",
"parts": [
"l",
"i",
"n",
"e"
],
"notes": [
"Write <b>l</b>.",
"The i says its name. Write <b>i</b>.",
"Write <b>n</b>.",
"Add a silent <b>e</b>. It makes i say its name."
],
"end": "Silent e: i says its name. line."
},
{
"label": "ck",
"title": "A rule for <em>pick</em>.",
"parts": [
"p",
"i",
"ck"
],
"notes": [
"Write <b>p</b>.",
"Short i. Write <b>i</b>.",
"Short a, e, i, o or u, then k at the end? Write <b>ck</b>."
],
"end": "Short a, e, i, o or u, then k: ck. pick.",
"we": {"w": "kick", "hint": "Like pick: ck at the end."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"pick\"? Who's right?",
"show": "<p class=\"spsent\">Yossi will ___ a ripe fig from the tree.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "pick"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "pik"
}
],
"c": "pikc",
"right": 0,
"why": "Short i, then k at the end: write <b>ck</b>. <b>pick</b>.",
"pay": "Dovid used the ck rule!",
"hint": "Short a, e, i, o or u, then k at the end."
},
"we3": {
"w": "hike",
"hint": "Long i: add a silent e."
},
"par": {
"who": "Avi",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "I like to make art. First, I picke red and white. Then I mixe them to make pink. I use the tipe of my brush to make dots. Then I use the flat sid of my brush. I make a thick lin. Last, I show Abba what I dide.",
"fix": [
[
"picke",
"pick"
],
[
"mixe",
"mix"
],
[
"tipe",
"tip"
],
[
"sid",
"side"
],
[
"lin",
"line"
],
[
"dide",
"did"
]
]
},
"oops": {
"say": "Dovid spelled five as fiv. Why?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "I have <b>fiv</b> pens.",
"opts": [
"He left out the e at the end. Five has long i.",
"Five needs two v's.",
"He put a, not i."
],
"right": 0,
"n": "silent e",
"why": "Five has long i. Long i needs a silent e: <b>five</b>.",
"pay": "Five has a silent e!",
"w": "five"
},
"done": {
"say": "I can spell short i and long i!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask someone to read you the 10 words. Spell each one."
}
});
