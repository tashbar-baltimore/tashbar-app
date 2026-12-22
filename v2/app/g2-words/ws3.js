/* PLAIN-WORDS-TAUGHT: blend (the opening shows gr in grass: two sounds side by side)
   v2/app/g2-words/ws3.js: Grade 2 Word Study, Unit 3 (Two-letter blends).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 3: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names in sentences. Builds on: Units 1 and 2: the five short vowels. Engine: ws-unit.js. */
WSU({
"notFix": ["crap"],
"id": "g2-ws3",
"skill": "I can spell words with two-letter blends.",
"builds": "Units 1 and 2: the five short vowels",
"scene": {"pic": "/pics/ws-u03-purim.webp", "alt": "Naftali tries on his Purim costume at a mirror; mishloach manos bags on the table", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 38, "y": 52, "w": 26}, "grows": {"pieces": ["/pics/ws2-g-mishloach.webp"], "size": 7, "n": 10, "at": [[22, 80, 0], [30, 84, 0], [38, 80, 0], [46, 84, 0], [54, 80, 0], [26, 90, 0], [34, 93, 0], [42, 90, 0], [50, 93, 0], [18, 92, 0]]}},
"today": "Two sounds side by side: gr, st, cl.",
"reteach": {"way": "take away the first sound, then put it back", "teach": [{"label": "grass", "title": "Say <em>grass</em> without the g.", "parts": ["g", "r", "a", "ss"], "notes": ["Without g it says rass.", "Put g back: g, r. Two sounds.", "a.", "ss."], "end": "You hear g and r: <b>grass</b>."}, {"label": "mask", "title": "Say <em>mask</em>. Hear the end.", "parts": ["m", "a", "s", "k"], "notes": ["m.", "a.", "s.", "k. s and k, side by side."], "end": "Two sounds at the end: <b>mask</b>."}]},
"tryActs": ["gap:0", "sort", "gap:1", "sent", "gap:2", "fix:1"],
"groups": [
{
"blank": "gr|cr|tr",
"bin": "r-blend (gr, cr, tr)",
"tap": "an r-blend",
"words": [
"grass",
"trips",
"crack"
]
},
{
"blank": "st|sk",
"bin": "s-blend (st, sk)",
"tap": "an s-blend",
"words": [
"still",
"west",
"mask"
]
},
{
"blank": "cl|pl|lk|lt",
"bin": "l-blend (cl, pl, lk, lt)",
"tap": "an l-blend",
"words": [
"clap",
"plans",
"milk",
"belt"
]
}
],
"SENT": {
"grass": "Cows like to eat ___.",
"milk": "Cows give us ___ to drink.",
"mask": "The ___ hid his nose and chin.",
"plans": "Our class ___ to go on a trip.",
"still": "Sit ___ in your seat.",
"west": "Does the sun set in the east or in the ___?",
"clap": "We ___ when the song ends.",
"crack": "There is a ___ in the cup.",
"trips": "Sam ___ on a rock in the path.",
"belt": "A ___ holds up his pants."
},
"CLUE": {
"clap": "hit your hands to make a sound",
"crack": "a thin break",
"trips": "bumps a rock and drops down",
"belt": "holds up pants"
},
"RHY": [
[
"jack",
[
"crack",
"back"
],
[
"clap",
"milk"
]
],
[
"map",
[
"clap",
"tap"
],
[
"west",
"belt"
]
],
[
"best",
[
"west",
"nest"
],
[
"mask",
"still"
]
],
[
"hill",
[
"still",
"fill"
],
[
"grass",
"plans"
]
],
[
"task",
[
"mask",
"ask"
],
[
"milk",
"west"
]
]
],
"warm": [
[
"pet",
"I have a pet."
],
[
"hut",
"The hut is not big."
]
],
"review": [
[
"fog",
"The fog is thick."
],
[
"tub",
"Eli had a bath in the tub."
]
],
"heart": [],
"sortSay": "Sort by the blend.",
"sortHint": "Find the two letters that go side by side.",
"hook": {
"label": "Purim fun",
"title": "Two sounds side by side.",
"pic": "/pics/ws-u03-purim.webp",
"alt": "Naftali tries on his Purim mask and belt",
"pair": [
{
"text": "Naftali has a <b>mask</b>.",
"pic": "/pics/ws-w-mask.webp",
"alt": "A colorful Purim mask with no face behind it"
},
{
"text": "He has a <b>belt</b> on.",
"pic": "/pics/ws-w-belt.webp",
"alt": "A brown leather belt with a buckle, curled"
}
],
"point": "In <b>mask</b>, s and k sit side by side. In <b>belt</b>, l and t do. Sound out both."
},
"hookb": {
"kind": "pick",
"say": "Which word starts with two sounds?",
"show": "<p class=\"spsent\">Two sounds, side by side: a <b>blend</b></p>",
"opts": [
"grass",
"hut"
],
"right": 0,
"n": "grass",
"why": "g + r: you hear both. <b>gr</b>ass.",
"pay": "It is the blend gr!"
},
"teach": [
{
"label": "blend at the start",
"title": "Watch me spell <em>grass</em>.",
"parts": [
"g",
"r",
"a",
"ss"
],
"notes": [
"Write <b>g</b>.",
"r right after it. Write <b>r</b>. You hear both: a blend.",
"Short a. Write <b>a</b>.",
"s at the end. Grass has two: <b>ss</b>."
],
"end": "It starts with gr. Grass ends in ss. Trips starts with tr."
},
{
"label": "blend at the end",
"title": "Now <em>mask</em>.",
"parts": [
"m",
"a",
"s",
"k"
],
"notes": [
"Write <b>m</b>.",
"Short a. Write <b>a</b>.",
"Write <b>s</b>.",
"k right after it. Write <b>k</b>. A blend at the end!"
],
"end": "sk is at the end: mask. st is too: still, west."
},
{
"label": "ck",
"title": "A rule for <em>crack</em>.",
"parts": [
"c",
"r",
"a",
"ck"
],
"notes": [
"You hear k and r. Write <b>c</b>.",
"Write <b>r</b>.",
"Short a. Write <b>a</b>.",
"Short a, e, i, o or u, then k at the end? Write <b>ck</b>."
],
"end": "Short a, then k at the end: ck. Clap and plans start with cl, pl. Milk and belt end with lk, lt.",
"we": {"w": "track", "hint": "Like crack: ck at the end."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"milk\"? Who's right?",
"show": "<p class=\"spsent\">Cows give us ___ to drink.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "mlk"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "milk"
}
],
"c": "mik",
"right": 1,
"why": "Say it slowly: m · <b>i</b> · l · k. Do not leave out the i. <b>milk</b>.",
"pay": "Chaim kept the i!",
"hint": "Say every sound. Write every sound."
},
"we3": {
"w": "clap",
"hint": "Say it slowly: c and l, side by side."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "Naftali plns for Purim fun. Ima makes him drink his mlk. He has on a black blt. He puts on a lion maks. On the path, Naftali trps on a rock. He lands in the gras.",
"fix": [
[
"plns",
"plans"
],
[
"mlk",
"milk"
],
[
"blt",
"belt"
],
[
"maks",
"mask"
],
[
"trps",
"trips"
],
[
"gras",
"grass"
]
]
},
"oops": {
"say": "Dovid spelled grass as gras. Why?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Cows like to eat <b>gras</b>.",
"opts": [
"Grass ends in ss.",
"He left out the r.",
"Grass needs an e at the end."
],
"right": 0,
"n": "ss",
"why": "Grass ends in two s's: <b>ss</b>, like class and dress.",
"pay": "Grass has ss!",
"w": "grass"
},
"done": {
"say": "I can spell words with blends!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask someone to read you the 10 words. Spell each one."
}
});
