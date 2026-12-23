/* PLAIN-WORDS-TAUGHT: blend (taught in Unit 3; Watch me here shows s-t-r side by side)
   v2/app/g2-words/ws10.js: Grade 2 Word Study, Unit 10 (Three-letter blends).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 10: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names; Ima/Abba in sentences. Builds on: Unit 3: two-letter blends; Unit 9: letter teams. Engine: ws-unit.js. */
WSU({
"id": "g2-ws10",
"skill": "I can spell words with three-letter blends.",
"builds": "Unit 3: two-letter blends",
"scene": {"pic": "/pics/ws-u10-skunk.webp", "alt": "A skunk family sniffs under a flowering bush at night", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 24, "y": 15, "w": 36}, "grows": {"pieces": ["/pics/ws2-g-blossom.webp"], "size": 4, "n": 10, "at": [[85, 10, 0], [92, 20, 0], [96, 8, 0], [88, 32, 0], [95, 40, 0], [82, 45, 0], [90, 55, 0], [98, 28, 0], [84, 22, 0], [93, 62, 0]]}},
"today": "Three sounds side by side: str, spl, scr.",
"reteach": {"way": "add one sound at a time", "teach": [{"label": "strip", "title": "Say <em>rip</em>. Now <em>trip</em>. Now <em>strip</em>.", "parts": ["s", "t", "r", "i", "p"], "notes": ["s.", "t.", "r.", "i.", "p."], "end": "s, t, r: three sounds. <b>strip</b>."}, {"label": "split", "title": "Say <em>lit</em>. Now <em>split</em>: s, p, l.", "parts": ["s", "p", "l", "i", "t"], "notes": ["s.", "p.", "l.", "i.", "t."], "end": "<b>split</b>."}]},
"tryActs": ["gap:0", "sent", "gap:1", "hear", "gap:2", "clue"],
"groups": [
{
"blank": "^(scr|str)",
"bin": "scr, str",
"tap": "scr or str",
"words": [
"scratch",
"scrape",
"stripe",
"strange"
]
},
{
"blank": "^(spr|spl)",
"bin": "spr, spl",
"tap": "spr or spl",
"words": [
"spring",
"splash",
"split"
]
},
{
"blank": "^(shr|thr)",
"bin": "shr, thr",
"tap": "shr or thr",
"words": [
"shred",
"shrub",
"throne"
]
}
],
"SENT": {
"scratch": "That cat can ___ you!",
"shrub": "Gedalya dug a hole for the ___.",
"splash": "The duck hit the pond with a big ___.",
"spring": "Plants grow in the ___.",
"throne": "The king sat on his ___.",
"stripe": "The bug had a green ___.",
"strange": "What a ___ noise!",
"split": "We ___ the plum with Avi.",
"scrape": "___ the mud off the mat.",
"shred": "We ___ the cheese for the dish."
},
"CLUE": {
"strange": "odd, not like the rest",
"shred": "to cut into strips",
"split": "to cut in two",
"scrape": "to rub mud off a mat",
"stripe": "a long line, like on a flag",
"throne": "the seat of a king"
},
"RHY": [
[
"ring",
[
"spring",
"string"
],
[
"split",
"shrub"
]
],
[
"flash",
[
"splash",
"crash"
],
[
"stripe",
"shred"
]
],
[
"grape",
[
"scrape",
"tape"
],
[
"scratch",
"throne"
]
],
[
"bone",
[
"throne",
"stone"
],
[
"spring",
"split"
]
],
[
"pipe",
[
"stripe",
"ripe"
],
[
"strange",
"shred"
]
]
],
"warm": [
[
"thin",
"A thin stick is not fat."
],
[
"phone",
"Ring me on the phone."
]
],
"review": [
[
"catch",
"Did you catch the dish?"
],
[
"sting",
"Can a bee sting?"
]
],
"heart": [],
"sortSay": "Sort by the blend.",
"sortHint": "Say the start slowly. Which letters do you hear?",
"hook": {
"label": "Spring night",
"title": "Three sounds at the start.",
"pic": "/pics/ws-u10-skunk.webp",
"alt": "A skunk family sniffs under a bush at night",
"pair": [
{
"text": "The skunk hid by a <b>shrub</b>.",
"pic": "/pics/ws-w-shrub.webp",
"alt": "A round green bush"
},
{
"text": "The fish made a <b>splash</b>.",
"pic": "/pics/px-splash.webp",
"alt": "Drops of water falling and splashing, black and white drawing"
}
],
"point": "<b>Shrub</b> starts with s, h, r. <b>Splash</b> starts with s, p, l. Sound out all three, fast."
},
"hookb": {
"kind": "pick",
"say": "Which word starts with three sounds?",
"show": "<p class=\"spsent\">Three sounds, side by side: s · p · r</p>",
"opts": [
"spring",
"sting"
],
"right": 0,
"n": "spring",
"why": "s + p + r: <b>spr</b>ing.",
"pay": "The spr has three sounds!"
},
"teach": [
{
"label": "str",
"title": "Watch me spell <em>stripe</em>.",
"parts": [
"s",
"t",
"r",
"i",
"p",
"e"
],
"notes": [
"Write <b>s</b>.",
"Write <b>t</b>.",
"Write <b>r</b>. Three sounds: str!",
"Long i. Write <b>i</b>.",
"Write <b>p</b>.",
"Add a silent <b>e</b>."
],
"end": "s, t, r: three sounds blend. <b>stripe</b>.", "we": {"w": "spring", "hint": "s, p, r: three sounds blend."}
},
{
"label": "shr",
"title": "Now <em>shrub</em>.",
"parts": [
"sh",
"r",
"u",
"b"
],
"notes": [
"You hear sh. Two letters, one sound. Write <b>sh</b>.",
"Write <b>r</b>.",
"Short u. Write <b>u</b>.",
"Write <b>b</b>."
],
"end": "sh, then r: <b>shrub</b>.", "we": {"w": "throne", "hint": "th, then r. Like shrub."}
},
{
"label": "scr + tch",
"title": "Now <em>scratch</em>.",
"parts": [
"s",
"c",
"r",
"a",
"tch"
],
"notes": [
"Write <b>s</b>.",
"You hear k. Write <b>c</b>.",
"Write <b>r</b>.",
"Short a. Write <b>a</b>.",
"Short a, e, i, o or u, then ch? Here it is <b>tch</b>."
],
"end": "It is scr at the start, tch at the end: scratch."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"spring\"? Who's right?",
"show": "<p class=\"spsent\">Plants grow in the ___.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "spring"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "sping"
}
],
"c": "sprin",
"right": 0,
"why": "Say it slowly: s · p · <b>r</b> · i · ng. Don't lose the r! <b>spring</b>.",
"pay": "Avi kept all three!",
"hint": "Say all three: s, p, r."
},
"we3": {
"w": "splash",
"hint": "Say all three: s, p, l."
},
"par": {
"who": "Gedalya",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "One sprin night, a skunk went out to get a snack. He splite a nut with his teeth. Then he ate a strang bug. The bug had a green stipe. \"Come scatch at the ground,\" said the big skunk. \"We can dig by this srub.\"",
"fix": [
[
"sprin",
"spring"
],
[
"splite",
"split"
],
[
"strang",
"strange"
],
[
"stipe",
"stripe"
],
[
"scatch",
"scratch"
],
[
"srub",
"shrub"
]
]
},
"oops": {
"say": "Avi spelled split as spit. Why?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "We <b>spit</b> the plum with Avi.",
"opts": [
"He left out the l. Split has s, p, l.",
"He left out the e at the end.",
"Split needs two t's."
],
"right": 0,
"n": "spl",
"why": "Say it slowly: s · p · <b>l</b> · i · t. <b>split</b>.",
"pay": "Split has spl!",
"w": "split"
},
"done": {
"say": "I can spell three-letter blends!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
}
});
