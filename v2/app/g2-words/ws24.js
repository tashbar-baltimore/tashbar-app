/* v2/app/g2-words/ws24.js: Grade 2 Word Study, Unit 24 (aw, au, augh, al).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 24: her word list (ball small paw jaw pause sauce taught chalk walk sought), review words (new fruit) and heart words.
   Changes from the book: her heart words city, own and read all follow rules he has learned (soft c, y, ow, ea), so this unit has none (MISTAKES 2; the mixed review uses a review word).
   Builds on: Unit 23. The au tap names "not augh" (taught has the letters a-u: MISTAKES 62); sauce and pause have their own say lines (the silent-e rule would say "it makes u say its name").
   Engine: ws-unit.js. Code: WS.G2.U24. */
WSU({
"id": "g2-ws24",
"skill": "I can spell the sound in saw.",
"builds": "Unit 23: the sounds in moon and book",
"scene": {"pic": "/pics/g2-draw-c2p2.webp", "alt": "A boy kneels on a stone path and draws a big chalk hawk while a white bunny watches", "places": [{"x": 24, "y": 90, "w": 13, "h": 15}, {"x": 38, "y": 90, "w": 13, "h": 15}, {"x": 52, "y": 90, "w": 13, "h": 15}, {"x": 66, "y": 90, "w": 13, "h": 15}, {"x": 80, "y": 90, "w": 13, "h": 15}], "at": {"x": 25, "y": 15, "w": 38}, "grows": {"pieces": ["/pics/ws-w-footprint.webp"], "size": 6, "n": 10, "at": [[29, 46, -20], [34, 38, -20], [39, 46, -20], [44, 38, -20], [49, 46, -20], [54, 38, -20], [93, 66, 10], [96, 74, 10], [62, 82, 0], [68, 78, 0]]}},
"today": "The sound in saw: aw, au, all, alk.",
"reteach": {"way": "all and alk keep their a", "teach": [{"label": "ball", "title": "Say <em>ball</em>.", "parts": ["b", "all"], "notes": ["b.", "all."], "end": "<b>ball</b>."}, {"label": "paw", "title": "Say <em>paw</em>. At the end: aw.", "parts": ["p", "aw"], "notes": ["p.", "aw at the end."], "end": "<b>paw</b>."}]},
"cue": {
"taught": "Rebbe taught us"
},
"say": {
"sauce": "s · au · c · e (the e makes c say s)",
"pause": "p · au · s · e (the s says z, the e is silent)"
},
"tryActs": ["gap:0", "gap:2", "sent", "gap:4", "fix:1", "sort"],
"groups": [
{
"bin": "all",
"tap": "all",
"blank": "all$",
"words": [
"ball",
"small"
]
},
{
"bin": "aw",
"tap": "aw",
"blank": "aw",
"words": [
"paw",
"jaw"
]
},
{
"bin": "au",
"tap": "au",
"blank": "au",
"words": [
"pause",
"sauce"
],
"tapSay": "Tap the au words, not augh."
},
{
"bin": "augh or ough",
"tap": "augh or ough",
"blank": "augh|ough",
"words": [
"taught",
"sought"
]
},
{
"bin": "alk",
"tap": "alk",
"blank": "alk",
"words": [
"chalk",
"walk"
]
}
],
"SENT": {
"ball": "Kick the ___ to me.",
"small": "The bug is ___.",
"paw": "The cat licks its ___.",
"jaw": "The shark has a big ___.",
"pause": "Take a ___ and then go on.",
"sauce": "Put ___ on the fish.",
"taught": "Rebbe ___ us a new song.",
"chalk": "Write on the board with ___.",
"walk": "We ___ to shul.",
"sought": "He ___ the lost ball until he found it."
},
"CLUE": {
"pause": "a short stop",
"jaw": "the part of your face that chews",
"chalk": "you write on a board with it",
"small": "not big",
"paw": "the foot of a cat or a pet",
"sought": "went to find"
},
"RHY": [
[
"tall",
[
"ball",
"small"
],
[
"paw",
"chalk"
]
],
[
"saw",
[
"paw",
"jaw"
],
[
"ball",
"sauce"
]
],
[
"talk",
[
"chalk",
"walk"
],
[
"taught",
"pause"
]
],
[
"caught",
[
"taught",
"sought"
],
[
"walk",
"ball"
]
],
[
"claws",
[
"pause"
],
[
"sauce",
"walk",
"ball"
]
]
],
"warm": [
[
"room",
"Clean your room."
],
[
"glue",
"Use glue to stick it."
]
],
"review": [
[
"new",
"I got a new hat."
],
[
"fruit",
"A plum is a fruit."
]
],
"heart": [],
"sortSay": "Tap 🔊 to hear it. Put it with its spelling.",
"sortHint": "Think of the word. Which letters make aw?",
"hook": {
"label": "A walk",
"title": "Walk, paw: one sound.",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"pair": [
{
"text": "Take a <b>walk</b>."
},
{
"text": "The pet lifts a <b>paw</b>."
}
],
"point": "<b>Walk</b> has al. <b>Paw</b> has aw. Both say aw."
},
"hookb": {
"kind": "pick",
"say": "Which word has aw?",
"show": "<p class=\"spsent\">The sound in saw, spelled <b>aw</b>.</p>",
"opts": [
"jaw",
"ball"
],
"right": 0,
"n": "jaw",
"why": "j · <b>aw</b>.",
"pay": "Jaw has aw!"
},
"teach": [
{
"label": "aw",
"title": "Watch me spell <em>paw</em>.",
"parts": [
"p",
"aw"
],
"notes": [
"Write <b>p</b>.",
"aw at the end. In paw it is <b>aw</b>."
],
"end": "Paw ends with aw."
},
{
"label": "au",
"title": "Now <em>sauce</em>.",
"parts": [
"s",
"au",
"c",
"e"
],
"notes": [
"Write <b>s</b>.",
"You hear aw. In sauce it is <b>au</b>.",
"s again. This time write <b>c</b>.",
"Add <b>e</b>. It makes the c say s."
],
"end": "Sauce: s · au · c · e."
},
{
"label": "augh",
"title": "Now <em>taught</em>.",
"parts": [
"t",
"augh",
"t"
],
"notes": [
"Write <b>t</b>.",
"You hear aw. In taught it is <b>augh</b>. The g and h are silent.",
"Write <b>t</b>."
],
"end": "Taught has augh.", "we": {"w": "sought", "hint": "Like taught, but with ough."}
},
{
"label": "all",
"title": "Now <em>ball</em>.",
"parts": [
"b",
"all"
],
"notes": [
"Write <b>b</b>.",
"You hear all. Write <b>all</b>: a, l, l."
],
"end": "Ball has all.", "we": {"w": "chalk", "hint": "You hear aw, then k. In chalk it is alk."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"chalk\"? Who's right?",
"show": "<p class=\"spsent\">Write on the board with ___.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "chawk"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "chalk"
}
],
"c": "chok",
"right": 1,
"why": "Chalk has <b>al</b>, and the l is silent. Walk and talk have it too.",
"pay": "Chaim wrote al!",
"hint": "Think of walk."
},
"we3": {
"w": "ball",
"hint": "It ends with all, like tall."
},
"par": {
"who": "Shmuli",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"text": "We went for a wawk in the park. I drew a hawk on the path with chawk. A pet put its pau on it! We sat on a bench for a pawse. Then we had fish with sawce. At home, I threw my bal.",
"fix": [
[
"wawk",
"walk"
],
[
"chawk",
"chalk"
],
[
"pau",
"paw"
],
[
"pawse",
"pause"
],
[
"sawce",
"sauce"
],
[
"bal",
"ball"
]
]
},
"oops": {
"say": "Dovid wrote tot. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Rebbe <b>tot</b> us a new song.",
"opts": [
"Taught has augh.",
"He left out the s.",
"Taught needs two t's at the end."
],
"right": 0,
"n": "augh",
"why": "<b>Taught</b> has <b>augh</b>: the g and h are silent.",
"pay": "Taught has augh!",
"w": "taught"
},
"done": {
"say": "I can spell aw, au, augh and al!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "augh|ough|alk|all|aw|au"
});
