/* v2/app/g2-words/ws8.js: Grade 2 Word Study, Unit 8 (Soft c and soft g).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 8: her word list, review and heart words, word sort, rhymes, meanings, sentences and spelling test.
   Changes from the book: boys' names; Ima/Abba in sentences; her unit has no proofread page, so the note is written in her style. Builds on: Units 4-7: the silent e. Engine: ws-unit.js. */
WSU({
"id": "g2-ws8",
"skill": "I can spell words like ice and cage.",
"builds": "Units 1-7: c as in cat and g as in got",
"scene": {"pic": "/pics/ws-u08-mice.webp", "alt": "Naftali and Chaim watch two white pet mice in a cage on a class shelf", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 76, "y": 86, "w": 32}, "grows": {"pieces": ["/pics/ws2-g-peanut.webp"], "size": 3, "n": 10, "at": [[72, 63, 0], [75, 62, 0], [78, 63, 0], [81, 62, 0], [84, 63, 0], [87, 62, 0], [90, 63, 0], [93, 62, 0], [96, 63, 0], [74, 60, 0]]}},
"today": "c can sound like s. g can sound like j.",
"reteach": {"way": "look at the letter after c or g", "teach": [{"label": "ice", "title": "Look at <em>ice</em>.", "parts": ["i", "c", "e"], "notes": ["i.", "c, then e: c says s.", "e."], "end": "e after c: c says s. <b>ice</b>."}, {"label": "cage", "title": "Look at <em>cage</em>.", "parts": ["c", "a", "g", "e"], "notes": ["c, then a: c says k.", "a.", "g, then e: g says j.", "e."], "end": "<b>cage</b>."}]},
"tryActs": ["gap:0", "sort", "gap:0", "sent", "fix:0", "hear"],
"groups": [
{
"blank": "ce$",
"bin": "c says s: ce (as in spice)",
"tap": "c says s",
"words": [
"trace",
"place",
"space",
"ice",
"mice"
]
},
{
"blank": "d?ge$",
"bin": "g says j: ge, dge (as in page)",
"tap": "g says j",
"words": [
"badge",
"cage",
"bulge",
"range",
"barge"
]
}
],
"SENT": {
"badge": "The cop has a ___ on his vest.",
"trace": "___ the line with your pen.",
"place": "Avi won first ___ in the race.",
"range": "The cows ran on the open ___.",
"space": "The stars shine in ___.",
"ice": "The pond froze into ___.",
"cage": "The bird sings in its ___.",
"mice": "Two ___ ran from the cat.",
"barge": "A ___ is a flat boat for big loads.",
"bulge": "His bag has a ___ from his big lunch."
},
"CLUE": {
"barge": "a big flat boat for coal",
"ice": "it can melt in the sun",
"bulge": "a bump that sticks out",
"cage": "a pen with bars for a pet",
"mice": "a cat hunts them"
},
"RHY": [
[
"nice",
[
"ice",
"mice"
],
[
"cage",
"badge"
]
],
[
"page",
[
"cage",
"stage"
],
[
"place",
"ice"
]
],
[
"face",
[
"place",
"space"
],
[
"range",
"barge"
]
],
[
"large",
[
"barge",
"charge"
],
[
"trace",
"mice"
]
],
[
"race",
[
"trace",
"lace"
],
[
"bulge",
"cage"
]
]
],
"warm": [
[
"fun",
"We had fun."
],
[
"plum",
"I ate a plum."
]
],
"review": [
[
"mule",
"The mule has the bag."
],
[
"huge",
"He had a huge bag."
]
],
"heart": [
[
"wash",
"Wash your hands."
],
[
"saw",
"I saw a bird."
]
],
"sortSay": "c says s, or g says j?",
"sortHint": "The c before e says s. The g before e often says j.",
"hook": {
"label": "The stars",
"title": "c can sound like s. g can sound like j.",
"pic": "/pics/big-dipper-and-north-star.webp",
"alt": "Night sky with bright stars above mountains",
"pair": [
{
"text": "The <b>mice</b> ran.",
"pic": "/pics/ws-w-mice.webp",
"alt": "Two small grey mice"
},
{
"text": "The bird is in a <b>cage</b>.",
"pic": "/pics/ws-w-cage.webp",
"alt": "An empty round birdcage"
}
],
"point": "In <b>mice</b>, the c says s. In <b>cage</b>, the g says j."
},
"hookb": {
"kind": "pick",
"say": "In which word does c say s?",
"show": "<p class=\"spsent\">c says s before e</p>",
"opts": [
"cub",
"ice"
],
"right": 1,
"n": "ice",
"why": "i · <b>c</b> · e. c before e says s. <b>ice</b>.",
"pay": "In ice, c says s!"
},
"teach": [
{
"label": "c says s",
"title": "Watch me spell <em>ice</em>.",
"parts": [
"i",
"c",
"e"
],
"notes": [
"You hear i say its name. Write <b>i</b>.",
"You hear s. Before e, c says s. Write <b>c</b>.",
"Add <b>e</b>. It makes c say s, and i say its name."
],
"end": "The c before e says s: ice."
},
{
"label": "g says j",
"title": "Now <em>cage</em>.",
"parts": [
"c",
"a",
"g",
"e"
],
"notes": [
"You hear k. Write <b>c</b>.",
"Long a. Write <b>a</b>.",
"You hear j. Here g says j. Write <b>g</b>.",
"Add <b>e</b>. Now g says j."
],
"end": "Before e, g often says j: cage. (Not always: get.)"
},
{
"label": "dge",
"title": "A rule for <em>badge</em>.",
"parts": [
"b",
"a",
"dge"
],
"notes": [
"Write <b>b</b>.",
"Short a. Write <b>a</b>.",
"Short a, e, i, o or u, then j at the end? Write <b>dge</b>."
],
"end": "Short a, e, i, o or u, then j: dge, as in badge.",
"we": {"w": "fudge", "hint": "Like badge: dge at the end."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"badge\"? Who's right?",
"show": "<p class=\"spsent\">The cop has a ___ on his vest.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "baje"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "badge"
}
],
"c": "bage",
"right": 1,
"why": "Short a, then j at the end: write <b>dge</b>. <b>badge</b>.",
"pay": "Dovid used the dge rule!",
"hint": "Short a, e, i, o or u, then j at the end."
},
"we3": {
"w": "space",
"hint": "The c before e says s."
},
"par": {
"who": "Shmuli",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "My class has two pet myce. They live in a cajge. It is a nice plase for them. They have lots of spase to run. They like a cold drink with ise in it. My rebbe gave me a bajge for my job with them.",
"fix": [
[
"myce",
"mice"
],
[
"cajge",
"cage"
],
[
"plase",
"place"
],
[
"spase",
"space"
],
[
"ise",
"ice"
],
[
"bajge",
"badge"
]
]
},
"oops": {
"say": "Dovid spelled place as plase. Why?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Avi won first <b>plase</b>.",
"opts": [
"Place ends in ce, like space.",
"He left out the l.",
"Place needs two a's."
],
"right": 0,
"n": "ce",
"why": "In <b>place</b>, c before e says s. Write <b>ce</b>.",
"pay": "Place has ce!",
"w": "place"
},
"done": {
"say": "I can spell words like ice and cage!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask someone to read you the 10 words. Spell each one."
}
});
