/* v2/app/g2-words/ws4.js: Grade 2 Word Study, Unit 4 (Short a and long a).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 4: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names in sentences; "ham" is replaced by "jam" (kosher rule). Builds on: Unit 1: short a. Engine: ws-unit.js. */
WSU({
"id": "g2-ws4",
"skill": "I can spell short a, and long a with a silent e.",
"builds": "Unit 1: short a",
"scene": {"pic": "/pics/ws-u04-park.webp", "alt": "Three boys rake autumn leaves into a bag in a city park", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 22, "y": 55, "w": 34}, "grows": {"pieces": ["/pics/ws-w-leaf.webp"], "size": 5, "n": 10, "at": [[60, 88, 0], [65, 92, 0], [70, 87, 0], [75, 91, 0], [80, 86, 0], [85, 90, 0], [63, 82, 0], [73, 82, 0], [83, 82, 0], [90, 93, 0]]}},
"today": "Short a, or long a with silent e.",
"reteach": {"way": "the silent e jumps on and changes the word", "teach": [{"label": "cap", "title": "Look: <em>cap</em>.", "parts": ["c", "a", "p"], "notes": ["c.", "a, like apple.", "p."], "end": "<b>cap</b>: short a."}, {"label": "cape", "title": "Now put e at the end.", "parts": ["c", "a", "p", "e"], "notes": ["c.", "a now says its name.", "p.", "Write e. You do not hear it."], "end": "The e makes a say its name: <b>cape</b>."}]},
"tryActs": ["sort", "hear", "sent", "sortBig", "clue", "hear"],
"groups": [
{
"blank": "a[^aeiou]+$",
"bin": "short a (as in plan)",
"tap": "short a",
"words": [
"bag",
"cap",
"jam",
"mad",
"back"
]
},
{
"blank": "a(?<k>[^aeiou]+)e$",
"bin": "long a + silent e (as in plane)",
"tap": "long a",
"words": [
"bake",
"ate",
"cape",
"made",
"rake"
]
}
],
"SENT": {
"cape": "A ___ hangs from his neck to his feet.",
"rake": "We ___ the leaves into a pile.",
"bag": "Shimon put the leaves into a big ___.",
"made": "Who ___ this mess?",
"bake": "Dan will help me ___ challah.",
"back": "I sat in the ___ of the van.",
"cap": "He has on a ___ to keep the sun off.",
"ate": "We ___ lunch at one.",
"mad": "Do not get ___. Help clean up!",
"jam": "I like grape ___ on my bun."
},
"CLUE": {
"cap": "a hat that keeps the sun off",
"ate": "had lunch",
"mad": "angry, not glad",
"jam": "sweet, from grapes; put it on a bun"
},
"RHY": [
[
"take",
[
"bake",
"rake"
],
[
"back",
"cap"
]
],
[
"sad",
[
"mad",
"had"
],
[
"made",
"cape"
]
],
[
"tag",
[
"bag",
"wag"
],
[
"bake",
"ate"
]
],
[
"late",
[
"ate",
"gate"
],
[
"mad",
"cap"
]
],
[
"shape",
[
"cape",
"tape"
],
[
"cap",
"jam"
]
]
],
"warm": [
[
"clap",
"We clap our hands."
],
[
"milk",
"I drink milk."
]
],
"review": [
[
"still",
"Sit still."
],
[
"belt",
"A belt holds up his pants."
]
],
"heart": [
[
"into",
"Go into the house."
],
[
"done",
"My work is done."
],
[
"your",
"Is this your hat?"
]
],
"sortSay": "Short a or long a?",
"sortHint": "Silent e at the end? Then a says its name.",
"hook": {
"label": "Clean the park",
"title": "Short a, long a.",
"pic": "/pics/ws-u04-park.webp",
"alt": "Three boys in caps rake leaves in the park",
"pair": [
{"text": "He has a <b>cap</b> on.", "pic": "/pics/ws-w-cap.webp", "alt": "A boy's blue baseball cap with no logo"},
{"text": "The king has a red <b>cape</b>.", "pic": "/pics/ws-w-cape.webp", "alt": "A king's long red velvet cape on its own, laid flat"}
],
"point": "<b>Cap</b> has short a. <b>Cape</b> has long a. The e at the end makes the a long."
},
"hookb": {
"kind": "pick",
"say": "Which word says the name of a?",
"show": "<p class=\"spsent\">a says its name, as in <b>plane</b></p>",
"opts": [
"cap",
"cape"
],
"right": 1,
"n": "cape",
"why": "c · <b>a</b> · p · e. The silent e makes a say its name. <b>cape</b>.",
"pay": "Cape has long a!"
},
"teach": [
{
"label": "short a",
"title": "Watch me spell <em>cap</em>.",
"parts": [
"c",
"a",
"p"
],
"notes": [
"You hear k. Write <b>c</b>.",
"Short a, like plan. Write <b>a</b>.",
"Write <b>p</b>."
],
"end": "Short a: cap."
},
{
"label": "silent e",
"title": "Now add one letter: <em>cape</em>.",
"parts": [
"c",
"a",
"p",
"e"
],
"notes": [
"You hear k. Write <b>c</b>.",
"Now a says its name. Write <b>a</b>.",
"Write <b>p</b>.",
"Add <b>e</b>. You don't hear it. It makes a say its name."
],
"end": "Silent e: cap becomes cape."
},
{
"label": "ck or k_e",
"title": "<em>Back</em> or <em>bake</em>?",
"parts": [
"b",
"a",
"ck"
],
"notes": [
"Write <b>b</b>.",
"Short a. Write <b>a</b>.",
"Short a, e, i, o or u, then k? Write <b>ck</b>. Long a? Write k + silent e: bake."
],
"end": "Back has ck. Bake has k and a silent e."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"bake\"? Who's right?",
"show": "<p class=\"spsent\">Dan will help me ___ challah.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "bak"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "bake"
}
],
"c": "baik",
"right": 1,
"why": "Long a: add a silent <b>e</b>. <b>bake</b>.",
"pay": "Avi added the silent e!",
"hint": "Long a needs a silent e."
},
"we3": {
"w": "rake",
"hint": "Long a: add a silent e."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "Do not get madd when a park is a mess. Get the class to help clean it up. Put on a capp to keep the sun out of your eyes. Then rak the leaves. Put the trash in a bagg. Bring a snack you have madde. You can bak a cake, too!",
"fix": [
[
"madd",
"mad"
],
[
"capp",
"cap"
],
[
"rak",
"rake"
],
[
"bagg",
"bag"
],
[
"madde",
"made"
],
[
"bak",
"bake"
]
]
},
"oops": {
"say": "Avi wrote mad, but he meant made. Why?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "Who <b>mad</b> this mess?",
"opts": [
"He left out the e at the end. Made has long a.",
"Made needs two d's.",
"The m at the start is not right."
],
"right": 0,
"n": "silent e",
"why": "Made has long a. Long a needs a silent e: <b>made</b>.",
"pay": "Made has a silent e!",
"w": "made"
},
"done": {
"say": "I can spell short a and long a!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask someone to read you the 10 words. Spell each one."
}
});
