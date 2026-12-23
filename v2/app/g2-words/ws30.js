/* v2/app/g2-words/ws30.js: Grade 2 Word Study, Unit 30 (r parts).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 30: her word list (jumper higher star starry garden better dinner doctor market hairy), review words (enjoy display) and heart words.
   Changes: her heart words afternoon (af · ter · noon) and everything (ev · er · y · thing) follow the rules, so only anyone is a heart word. The sort adds chair and hair (Unit 20 words) so the /air/ pile has three cards.
   Builds on: Unit 29 (parts) and Units 17-20 (r-controlled vowels). New rule: /er/ at the end of a long word is most often er (din · ner); doctor has or. Keep the r team in one part (gar · den).
   The sort is by ear: each card hides its r team (jump?, doct?, g?den, h?y), and he hears /er/, /ar/ or /air/.
   Engine: ws-unit.js. Code: WS.G2.U30. */
WSU({
"id": "g2-ws30",
"skill": "I can spell long words with an r part.",
"builds": "Unit 29: long words with ai and ay; Units 17-20: er, ir, ur, or, ar",
"scene": {"pic": "/pics/ws-u30-garden.webp", "alt": "Zaidy points up at the stars from a garden table with a lantern", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 22, "y": 30, "w": 36}, "grows": {"pieces": ["/pics/ws-cut-star.webp"], "size": 3, "n": 10, "at": [[5, 8, 0], [15, 15, 0], [28, 6, 0], [38, 20, 0], [10, 30, 0], [25, 48, 0], [45, 8, 0], [8, 55, 0], [32, 62, 0], [18, 72, 0]]}},
"today": "Long words with er, ar and air.",
"reteach": {"way": "clap the parts; find the r part", "teach": [{"label": "garden", "title": "Clap <em>gar-den</em>.", "parts": ["gar", "den"], "notes": ["gar: ar, as in car.", "den."], "end": "<b>garden</b>."}, {"label": "dinner", "title": "Clap <em>din-ner</em>.", "parts": ["din", "ner"], "notes": ["din.", "ner: er at the end."], "end": "<b>dinner</b>."}]},
"say": {
"jumper": "jum · per",
"higher": "high · er",
"starry": "star · ry",
"garden": "gar · den",
"better": "bet · ter",
"dinner": "din · ner",
"doctor": "doc · tor",
"market": "mar · ket",
"hairy": "hair · y"
},
"tryActs": ["parts", "gap:0", "sort", "sent", "parts", "fix:2"],
"groups": [
{
"bin": "er, as in her",
"tap": "the er sound",
"tapSay": "Tap the words that end like her.",
"blank": "(er|or)$",
"words": [
"jumper",
"higher",
"better",
"dinner",
"doctor"
]
},
{
"bin": "ar, as in car",
"tap": "ar",
"tapSay": "Tap the words with ar, like car.",
"blank": "ar",
"words": [
"star",
"starry",
"garden",
"market"
]
},
{
"bin": "air, as in pair",
"tap": "air",
"tapSay": "Tap the words with air, like pair.",
"blank": "air",
"words": [
"hairy",
"chair",
"hair"
]
}
],
"SENT": {
"jumper": "A good ___ can jump very high.",
"higher": "Jump ___ than me!",
"star": "I see a bright ___.",
"starry": "It is a ___ night.",
"garden": "We grow mint in the ___.",
"better": "I feel ___ now.",
"dinner": "We eat ___ at six.",
"doctor": "The ___ checks my ears.",
"market": "We get fruit at the ___.",
"hairy": "The bear is big and ___."
},
"CLUE": {
"market": "a place to buy food",
"doctor": "someone who helps the sick",
"jumper": "a boy who jumps",
"starry": "the night sky, with many lights"
},
"RHY": [
[
"car",
[
"star",
"far"
],
[
"hair",
"dinner"
]
],
[
"winner",
[
"dinner",
"thinner"
],
[
"better",
"doctor"
]
],
[
"letter",
[
"better",
"wetter"
],
[
"hairy",
"market"
]
],
[
"fairy",
[
"hairy",
"dairy"
],
[
"starry",
"garden"
]
]
],
"warm": [
[
"balloon",
"He let go of the balloon."
],
[
"explain",
"Can you explain the rule?"
]
],
"review": [
[
"enjoy",
"I enjoy my lunch."
],
[
"display",
"Put the art on display."
]
],
"heart": [
[
"anyone",
"Can anyone help me?"
]
],
"sortSay": "Tap 🔊 to hear it. Which r sound?",
"sortHint": "er, ar or air?",
"hook": {
"label": "The garden",
"title": "Star and garden.",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"pair": [
{
"text": "I see a <b>star</b>."
},
{
"text": "Plant it in the <b>garden</b>."
}
],
"point": "<b>Star</b> has ar. <b>Gar</b> · den has ar in its first part."
},
"hookb": {
"kind": "pick",
"say": "Which word has ar?",
"show": "<p class=\"spsent\">ar, as in car.</p>",
"opts": [
"market",
"better"
],
"right": 0,
"n": "market",
"why": "<b>mar</b> · ket: ar.",
"pay": "Market has ar!"
},
"teach": [
{
"label": "ar",
"title": "Watch me spell <em>garden</em>.",
"parts": [
"gar",
"den"
],
"notes": [
"You hear gar. The sound in car: write <b>ar</b>.",
"You hear den. Short e. Write <b>den</b>."
],
"end": "Keep ar in one part: <b>gar · den</b>."
},
{
"label": "er",
"title": "Now <em>dinner</em>.",
"parts": [
"din",
"ner"
],
"notes": [
"You hear din. It ends with n. Short i.",
"You hear ner. Write <b>ner</b>."
],
"end": "The er sound at the end: most often er."
},
{
"label": "or",
"title": "Now <em>doctor</em>.",
"parts": [
"doc",
"tor"
],
"notes": [
"You hear doc. It ends with c. Short o.",
"You hear tor. The er sound here is <b>or</b>."
],
"end": "Doctor ends in or. Learn it."
},
{
"label": "air",
"title": "Now <em>hairy</em>.",
"parts": [
"hair",
"y"
],
"notes": [
"You hear hair. The sound in air: write <b>air</b>, like chair.",
"Here y says long e. Write <b>y</b>."
],
"end": "hair + y = <b>hairy</b>.",
"we": {"w": "chair", "hint": "The sound in air: air."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"better\"? Who's right?",
"show": "<p class=\"spsent\">I feel ___ now.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "better"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "beter"
}
],
"c": "bettur",
"right": 0,
"why": "Short e: close it with t. Then ter: bet · ter.",
"pay": "Chaim wrote tt and er!",
"hint": "Is the e short?"
},
"we3": {
"w": "starry",
"hint": "star · ry. Two r's."
},
"par": {
"who": "Shmuli",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"text": "We went to the markit. We got mint for the gardin. The docter came for dinnur. It was a starey night. Dovid said, \"I am the best jumpur!\"",
"fix": [
[
"markit",
"market"
],
[
"gardin",
"garden"
],
[
"docter",
"doctor"
],
[
"dinnur",
"dinner"
],
[
"starey",
"starry"
],
[
"jumpur",
"jumper"
]
]
},
"oops": {
"say": "Dovid wrote hiyer. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Jump <b>hiyer</b> than me!",
"opts": [
"Higher has igh, then er.",
"He left out the r.",
"Higher needs two r's."
],
"right": 0,
"n": "igh",
"why": "<b>High</b> · <b>er</b>: high has igh.",
"pay": "Higher has igh!",
"w": "higher"
},
"done": {
"say": "I can spell ar, er, or and air!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "ar|er|or|air|igh"
});
