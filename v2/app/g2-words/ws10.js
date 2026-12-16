/* v2/app/g2-words/ws10.js: Grade 2 Word Study, Unit 10 (Three-letter blends).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 10: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names; Ima/Abba in sentences. Builds on: Unit 3: two-letter blends; Unit 9: letter teams. Engine: ws-unit.js. */
WSU({
"id": "g2-ws10",
"skill": "I can spell words with three-letter blends.",
"builds": "Unit 3: two-letter blends",
"groups": [
{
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
"bin": "spr, spl",
"tap": "spr or spl",
"words": [
"spring",
"splash",
"split"
]
},
{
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
"scratch": "That cat can ___ you with its claws.",
"shrub": "Gedalya planted a small ___ in his yard.",
"splash": "The duck landed with a big ___.",
"spring": "Flowers grow in the ___.",
"throne": "The king sat on his ___.",
"stripe": "The bug had a green ___.",
"strange": "What a ___ noise!",
"split": "We ___ the apple in half.",
"scrape": "I fell and got a ___ on my knee.",
"shred": "We ___ the old papers."
},
"CLUE": {
"strange": "odd",
"shred": "to cut into strips",
"split": "to divide",
"scrape": "to hurt or skin your knee",
"stripe": "a line on something",
"throne": "a chair for a king"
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
"A thin book is not fat."
],
[
"phone",
"Call me on the phone."
]
],
"review": [
[
"catch",
"Did you catch the dish?"
],
[
"sting",
"Do wasps sting?"
]
],
"heart": [
[
"far",
"The shul is not far."
],
[
"flower",
"Smell the flower."
],
[
"until",
"Wait until I come."
]
],
"sortSay": "Sort by the blend.",
"sortHint": "Say the first three sounds.",
"hook": {
"label": "Spring night",
"title": "One <em>spring</em> night, a skunk went out.",
"pic": "/pics/ws-u10-skunk.webp",
"alt": "A skunk family sniffs under a bush at night",
"lines": [
"He looked under a <b>shrub</b>.",
"He found a <b>strange</b> bug!",
"Say <b>spring</b>: s · p · r. Three sounds!"
]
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
"pay": "spr has three sounds!"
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
"/s/. Write <b>s</b>.",
"/t/. Write <b>t</b>.",
"/r/. Write <b>r</b>. Three sounds: str!",
"Long i. Write <b>i</b>.",
"/p/. Write <b>p</b>.",
"Add a silent <b>e</b>."
],
"end": "str is a three-letter blend: stripe."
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
"/sh/. Two letters, one sound. Write <b>sh</b>.",
"/r/. Write <b>r</b>.",
"Short u. Write <b>u</b>.",
"/b/. Write <b>b</b>."
],
"end": "sh + r: shrub."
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
"/s/. Write <b>s</b>.",
"/k/. Write <b>c</b>.",
"/r/. Write <b>r</b>.",
"Short a. Write <b>a</b>.",
"Short vowel, then /ch/? Write <b>tch</b>."
],
"end": "scr at the start, tch at the end: scratch."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"spring\"? Who's right?",
"show": "<p class=\"spsent\">Flowers grow in the ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "spring"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "sping"
}
],
"right": 0,
"why": "Say it slowly: s · p · <b>r</b> · i · ng. Don't lose the r! <b>spring</b>.",
"pay": "Dovid kept all three!",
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
"text": "One sping night, a skunk family went out to find food. They splite nuts with their teeth. One little skunk ate a strang bug. The bug had a green stipe. \"Come scatch at the ground,\" said the big skunk. \"We can look under this srub for more.\"",
"fix": [
[
"sping",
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
"wrote": "We <b>spit</b> the apple in half.",
"opts": [
"He lost the l. Say all three: s, p, l.",
"He forgot the silent e.",
"Split needs two t's."
],
"right": 0,
"n": "spl",
"why": "Say it slowly: s · p · <b>l</b> · i · t. <b>split</b>.",
"pay": "split has spl!",
"w": "split"
},
"done": {
"say": "I can spell three-letter blends!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "ask someone to read you the 10 words. Spell each one."
}
});
