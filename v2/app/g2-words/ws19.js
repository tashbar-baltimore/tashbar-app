/* v2/app/g2-words/ws19.js: Grade 2 Word Study, Unit 19 (eer, ear, ere).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 19: her word list (deer cheers steer here jeer near ear dear clear spear), review words (store north) and heart words.
   Changes from the book: her heart words "house" (ou) and "inside" (in + side) follow the rules, so only "again" is a heart word (MISTAKES 2).
   Builds on: Unit 18: or, ore and oar. Two piles: eer, and ear or ere ("here" is the only ere word, so it shares a pile and never makes a one-card tap).
   deer and dear sound the same, so their cards carry a short cue (MISTAKES 3b); the oops teaches the pair.
   Engine: ws-unit.js. Code: WS.G2.U19. */
WSU({
"id": "g2-ws19",
"skill": "I can spell the sound in ear with eer, ear and ere.",
"builds": "Unit 18: or, ore and oar (more, roar)",
"scene": {"pic": "/pics/ws-u19-lake.webp", "alt": "Avi and Abba on a wooden dock by a lake; a deer drinks", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 22, "y": 24, "w": 34}, "grows": {"pieces": ["/pics/ws2-g-duck.webp"], "size": 5, "n": 10, "at": [[8, 45, 0], [18, 50, 0], [28, 44, 0], [38, 50, 0], [10, 62, 0], [22, 68, 0], [34, 64, 0], [8, 80, 0], [20, 86, 0], [32, 82, 0]]}},
"today": "The sound in ear: eer, ear, ere.",
"reteach": {"way": "the same sound, two spellings, each with its word", "teach": [{"label": "deer", "title": "Say <em>deer</em>, the animal.", "parts": ["d", "eer"], "notes": ["d.", "eer."], "end": "The animal: <b>deer</b>."}, {"label": "dear", "title": "Say <em>dear</em>, as in my dear friend.", "parts": ["d", "ear"], "notes": ["d.", "ear."], "end": "A dear friend: <b>dear</b>."}]},
"tryActs": ["gap:0", "sort", "gap:1", "sent", "fix:1", "clue"],
"groups": [
{
"bin": "eer",
"tap": "eer",
"blank": "eer",
"words": [
"deer",
"cheers",
"steer",
"jeer"
]
},
{
"bin": "ear or ere",
"tap": "ear or ere",
"blank": "ear|ere$",
"words": [
"near",
"ear",
"dear",
"clear",
"spear",
"here"
]
}
],
"cue": {
"deer": "with horns",
"dear": "Dear Zeidy"
},
"SENT": {
"deer": "A ___ ate the plants in the yard.",
"cheers": "The class ___ when we win.",
"steer": "Abba will ___ the van.",
"jeer": "It is not nice to ___ at a pal.",
"here": "Come ___ and sit with me.",
"near": "We live ___ the shul.",
"ear": "I hurt my ___.",
"dear": "Zeidy is very ___ to me.",
"clear": "The glass is ___.",
"spear": "He held a ___ to catch fish."
},
"CLUE": {
"jeer": "to make fun of",
"steer": "to turn the wheel of a van",
"near": "not far",
"clear": "like clean glass",
"dear": "you like him a lot"
},
"RHY": [
[
"fear",
[
"near",
"steer"
],
[
"north",
"start"
]
],
[
"year",
[
"ear",
"deer"
],
[
"more",
"park"
]
],
[
"gear",
[
"clear",
"spear"
],
[
"board",
"part"
]
],
[
"rear",
[
"dear",
"here"
],
[
"roar",
"store"
]
]
],
"warm": [
[
"roar",
"The big cat can roar."
],
[
"part",
"Eli has a part in the play."
]
],
"review": [
[
"store",
"We got milk at the store."
],
[
"north",
"The wind blows from the north."
]
],
"heart": [
[
"again",
"Do it again."
]
],
"sortSay": "Tap 🔊 to hear it. eer, ear or ere?",
"sortHint": "Think of the word. Are two e's side by side?",
"hook": {
"label": "A trip",
"title": "Deer and dear.",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"pair": [
{
"text": "A <b>deer</b> ate the plants."
},
{
"text": "Zeidy is <b>dear</b> to me."
}
],
"point": "<b>Deer</b> has eer. <b>Dear</b> has ear. They sound the same."
},
"hookb": {
"kind": "pick",
"say": "Which word has eer?",
"show": "<p class=\"spsent\">The sound in ear, with <b>eer</b>: deer.</p>",
"opts": [
"steer",
"near"
],
"right": 0,
"n": "steer",
"why": "st · <b>eer</b>.",
"pay": "Steer has eer!"
},
"teach": [
{
"label": "eer",
"title": "Watch me spell <em>deer</em>.",
"parts": [
"d",
"eer"
],
"notes": [
"Write <b>d</b>.",
"The sound in ear. In deer it is <b>eer</b>."
],
"end": "Deer: d · eer."
},
{
"label": "ear",
"title": "Now <em>clear</em>.",
"we": {"w": "near", "hint": "ear, like clear."},
"parts": [
"c",
"l",
"ear"
],
"notes": [
"You hear k. Write <b>c</b>.",
"Write <b>l</b>.",
"The sound in ear. In clear it is <b>ear</b>."
],
"end": "Clear ends with ear."
},
{
"label": "ere",
"title": "Now <em>here</em>.",
"parts": [
"h",
"ere"
],
"notes": [
"Write <b>h</b>.",
"The sound in ear. In here it is <b>ere</b>. The last e is silent."
],
"end": "Here ends with ere.",
"we": {"w": "here", "hint": "Here ends with ere. The last e is silent."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"steer\"? Who's right?",
"show": "<p class=\"spsent\">Abba will ___ the van.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "stear"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "steer"
}
],
"c": "stere",
"right": 1,
"why": "Steer has <b>eer</b>: st · eer.",
"pay": "Avi wrote eer!",
"hint": "It has two e's in a row."
},
"we3": {
"w": "near",
"hint": "It has ear, like your ear."
},
"par": {
"who": "Avi",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"text": "Abba and I went on a trip to a lake. We sat neer the dock. The sky was cleer. A deer came to drink. It had a bug on its eer! Abba said, \"Sit hear and do not jump up.\" Then a man with a fish speer came by, and the deer ran off. At six, Abba let me stear the boat home.",
"fix": [
[
"neer",
"near"
],
[
"cleer",
"clear"
],
[
"eer",
"ear"
],
[
"hear",
"here"
],
[
"speer",
"spear"
],
[
"stear",
"steer"
]
]
},
"oops": {
"say": "Dovid wrote deer. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Zeidy is very <b>deer</b> to me.",
"opts": [
"Deer with eer is the one with horns.",
"He left out the r.",
"Dear needs an e at the end."
],
"right": 0,
"n": "ear",
"why": "Zeidy is <b>dear</b> to me: <b>ear</b>. A <b>deer</b> has horns.",
"pay": "Dear has ear!",
"w": "dear"
},
"done": {
"say": "I can spell eer, ear and ere!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "eer|ear|ere"
});
