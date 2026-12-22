/* v2/app/reading/r6-t0041.js: Reading Review Room lesson T-0041 ("Keep The Beacon on Paper", Grade 6) on the shared stage.
   WRITTEN by docs/v2-all/program/rr-port.py from review-room/lessons/T-0041.json (version 5): do not edit here;
   change the Review Room file and run the port again. The maker: rr-stage.js. */
RRS({
"meta": {
"jobId": "T-0041",
"version": 5,
"status": "PREVIEW READY",
"subject": "READ",
"grade": "6",
"unit": "6.7 Arguments",
"pathPosition": "Grade 6 reading comprehension, READ.COMP.L07.04 Claim Spotter",
"builder": "Claude Code session (Dec 14)",
"reviewer": "",
"lastChanged": "2026-12-14",
"from1": {
"lessonId": "READ.COMP.L07.04",
"title": "Claim Spotter",
"sourceFile": "packs/ReadMore.html (Claim Spotter: Avrohom's 'Our Yeshiva Needs a Lending Library', the fish tank practice and the bike-helmet check)",
"sourceVersion": "tashbar-app origin/main, 2026-12-14",
"seenHow": "source only; no live playthrough"
},
"playedVersion": 5,
"playedBy": "session play robot (build-kit/play-record.js): laptop 1366x768 and phone 390x844, 2+ misses on purpose",
"playedDate": "2026-12-18"
},
"skill": {
"iCan": "I can trace an argument: find the claim, the reasons and the evidence for each reason, and tell which claims are backed and which are not.",
"buildsOn": [
"G5 T-0040 One Event, Many Accounts (which account to trust for which fact)",
"1.0 Claim Spotter: the claim is the engine, reasons and evidence are the cars"
],
"ladder": {
"skill": "Comparing texts and arguments (Common Core RL/RI.x.9, RI.x.6, RI.x.8)",
"steps": [
"G2 T-0037 New: two versions of one story, side by side (RL.2.9)",
"G3 T-0038 New: the most important points and key details of two texts on one topic (RI.3.9)",
"G4 T-0039 READ.COMP.L05.23 Two Accounts, One Event: firsthand and secondhand (RI.4.6)",
"G5 T-0040 READ.COMP.L06.14 One Event, Many Accounts: several accounts and their points of view (RI.5.6)",
"G6 T-0041 READ.COMP.L07.04 Claim Spotter (RI.6.8)",
"G7 T-0042 READ.COMP.L08.01 Side by Side (RI.7.9)",
"G8 T-0043 READ.COMP.L09.19 Check a Claim (RI.8.8)"
]
},
"ladderStep": "Grade 6 step (RI.6.8). Grade 5 (T-0040) asked which account to trust for which fact. Grade 6 (this lesson) traces one argument: claim, reasons, evidence, the answer to the other side, and which claims are not backed. Grade 7 (T-0042) compares how two authors shape one topic; Grade 8 (T-0043) judges whether reasoning is sound and evidence is enough.",
"notThisLesson": [
"judging whether evidence is enough or relevant (Grade 8, only touched here when Eli asks for a second price)",
"comparing two authors on one topic (Grade 7)",
"writing his own argument (writing lessons)"
]
},
"book": {
"title": "Keep The Beacon on Paper",
"texts": [
"C68.ARG.01 (texts/C68/C68.ARG.01.txt)"
],
"also": [
"The 'Eli answers' reply in the same library file, for the new case"
],
"author": "Tashbar (original library text, The Beacon newsroom)",
"art": "Tashbar art library",
"note": "Akiva's editorial is read in his words, one part a page; two short parts (his agreement on waste and his closing plan) are left out to keep each page short. The fish tank, review, twins, garden letter and fountain note were written for this lesson."
},
"caseCard": {
"title": "Akiva's argument",
"slots": [
{
"id": "claim",
"label": "Claim:",
"icon": "what"
},
{
"id": "backed",
"label": "Backed by:",
"icon": "glass"
},
{
"id": "other",
"label": "Other side:",
"icon": "who"
},
{
"id": "weak",
"label": "Not backed:",
"icon": "when"
}
]
},
"scenes": [
{
"type": "hook",
"pic": "/pics/w48-g8u1-opener.webp",
"alt": "Two boys check a page proof with red pens beside stacks of the finished school newspaper.",
"title": "Keep The Beacon on Paper",
"say": "Should the school paper stop printing and go online only? Two Beacon editors disagree. Both sound sure. Whose reasons are really backed?",
"button": "Read the argument"
},
{
"type": "tip",
"say": "How to trace an argument",
"rows": [
{
"slot": "what",
"say": "Claim: what the writer wants you to believe. It is the engine. Reasons and evidence are the cars it pulls."
},
{
"slot": "who",
"say": "Reasons: why he believes it. Look for First, Second, Third."
},
{
"slot": "glass",
"say": "Evidence: facts, numbers, examples or real people that back a reason. Could you check it?"
},
{
"slot": "when",
"say": "Not backed: a claim with no fact or example behind it. It may be true, but he has not shown it."
}
],
"button": "Show me",
"pic": "/pics/w48-glue-words.webp",
"alt": "A boy links paper notes on a corkboard with red string while a friend points to one link."
},
{
"type": "page",
"title": "Quick review from Grade 5",
"pic": "/pics/w48-check-source.webp",
"alt": "A boy compares two open books and a printed page with a magnifying glass while a friend looks on.",
"text": "Eli, in his diary: The bell rang, and I grabbed my coat. Outside, my hands froze.\n\nThe menahel's note to parents: All 310 boys were outside in four minutes. The fire drill went well.",
"ask": {
"q": "Which account would you trust for how fast the whole yeshiva got out?",
"choices": [
"The menahel's note: he timed every boy.",
"Eli's diary: he was in the drill himself.",
"Both: each one tells about the same drill."
],
"answer": "The menahel's note: he timed every boy.",
"proof": [
"All 310 boys were outside in four minutes."
],
"review": true,
"pickHint": "Eli saw his own class. Who could count the whole yeshiva?",
"hint": "Find the line with a time for everyone.",
"showWhy": "Eli was there, but he saw only his part. The menahel counted all 310 boys. For the whole yeshiva, trust the note. Today: is a claim backed at all?",
"kind": "review: which account to trust for which fact (G5)"
}
},
{
"type": "watch",
"pic": "/pics/aquarium-with-plants.webp",
"alt": "A fish tank with green water plants and small fish.",
"text": "Moshe wrote to his rebbe:\n\nOur class should get a fish tank. First, caring for fish teaches us to be responsible. Last year, 4B fed their fish every day and never missed once. Second, fish help us stay calm. A science article we read said watching fish can slow your heartbeat. Third, fish are the best pets in the world.",
"say": "Watch me trace Moshe's argument.",
"demo": [
{
"say": "First, the claim: what does Moshe want? A fish tank. That is the engine.",
"mark": "Our class should get a fish tank."
},
{
"say": "Reason one: fish teach us to be responsible. Is it backed? Yes: 4B fed their fish every day.",
"mark": "caring for fish teaches us to be responsible.|Last year, 4B fed their fish every day and never missed once."
},
{
"say": "Reason two: fish keep us calm. Its evidence is a science article.",
"mark": "fish help us stay calm.|A science article we read said watching fish can slow your heartbeat."
},
{
"say": "Reason three: the best pets in the world. Nothing backs it. It is only his feeling. Not backed.",
"mark": "Third, fish are the best pets in the world."
},
{
"say": "Claim, reasons, evidence, and one weak link. Now you try, on a real newspaper argument!",
"mark": "Our class should get a fish tank."
}
]
},
{
"type": "page",
"title": "The question",
"pic": "/pics/w48-g7u1-opener.webp",
"alt": "A friendly school debate: two boys at small podiums while a teacher judges and classmates watch.",
"text": "An editorial by Akiva Feldman, editor of The Beacon. (An editorial is a newspaper article that gives the editor's opinion.)\n\nThis year, a question has divided our newsroom. Should The Beacon stop printing on paper and appear only online? Eli Mizrahi, our sports editor, says yes. I say no. Before I explain why, I want to give Eli's side the fair hearing it deserves, because it is a strong side.",
"ask": {
"q": "What is Akiva's claim, the main thing he wants you to believe?",
"choices": [
"The paper copies should go on.",
"The Beacon should go online only.",
"Eli's side is strong and fair."
],
"answer": "The paper copies should go on.",
"proof": [
"Should The Beacon stop printing on paper and appear only online?",
"I say no."
],
"pickHint": "Who says yes and who says no? Which side is Akiva on?",
"hint": "Find the question he asks. Then find the very short sentence with his own answer.",
"showWhy": "Eli says yes to going online. Akiva says no. So his claim is: keep The Beacon on paper. Calling Eli's side strong is fair play, not his claim.",
"slot": "claim",
"fill": "keep it on paper",
"kind": "find the claim (trap: the other side's claim)",
"twin": {
"text": "Shimmy wrote: Should our class trip be to the zoo or the science museum? Dovi wants the zoo. I want the museum. Dovi has good reasons, so I will tell them first.",
"q": "What is Shimmy's claim?",
"choices": [
"The trip should be to the museum.",
"The trip should be to the zoo.",
"Dovi has good reasons."
],
"answer": "The trip should be to the museum.",
"proof": [
"I want the museum."
],
"hint": "Which side does Shimmy pick for himself?"
},
"proofAll": true
}
},
{
"type": "page",
"title": "Eli's side",
"pic": "/pics/w48-beacon-cast.webp",
"alt": "Five older boys stand together in their school newsroom with a clipboard, a camera, a notebook and a book.",
"text": "Akiva tells Eli's side first.\n\nEli's first reason is money. Printing costs the yeshiva about eight hundred dollars a year. That money could buy seforim for the library or a new table for the lunchroom. His second reason is speed. Online, a story about Sunday's game could appear on Sunday night, not two weeks later. His third reason is waste. Every issue uses three hundred sheets of paper, and some copies end up on the floor of the bus.",
"ask": {
"q": "Eli's first reason is money. Which evidence backs that reason?",
"choices": [
"A yearly bill of about $800",
"Copies left on the floor of the bus",
"Game stories online the same night"
],
"answer": "A yearly bill of about $800",
"proof": [
"Printing costs the yeshiva about eight hundred dollars a year."
],
"pickHint": "Eli gives three reasons: money, speed and waste. Each has its own evidence. Which fact goes with money?",
"hint": "Find the sentence with a dollar amount.",
"showWhy": "A reason says why. Evidence is the fact that backs it. The money reason is backed by the cost: about $800 a year. The bus floor backs waste, not money.",
"kind": "match evidence to its reason",
"twin": {
"text": "Dovi wrote: The zoo is cheaper. A zoo ticket costs $8, and the museum costs $15. It also has a picnic area for lunch. And it is open late on Sundays.",
"q": "Which evidence backs Dovi's reason that the zoo is cheaper?",
"choices": [
"The two ticket prices",
"The picnic area",
"That it is open late on Sundays"
],
"answer": "The two ticket prices",
"proof": [
"A zoo ticket costs $8, and the museum costs $15."
],
"hint": "Cheaper is about money. Find the numbers about money."
}
}
},
{
"type": "page",
"title": "Where Akiva agrees",
"pic": "/pics/lang-use7-red-pen-cut.webp",
"alt": "At a newsroom desk under a lamp, a boy with glasses draws red lines through extra words on a draft while a friend points.",
"text": "I agree with Eli on one point completely: we waste too many copies. We should print fewer, perhaps two hundred instead of three hundred, and stop leaving piles on the bus. That change alone would save about a third of the paper and a good part of the cost.",
"ask": {
"q": "Which of Eli's reasons does Akiva fully agree with here?",
"choices": [
"Waste: The Beacon throws paper away.",
"Money: printing costs too much.",
"Speed: the paper comes out too late."
],
"answer": "Waste: The Beacon throws paper away.",
"proof": [
"I agree with Eli on one point completely: we waste too many copies.",
"We should print fewer, perhaps two hundred instead of three hundred, and stop leaving piles on the bus."
],
"pickHint": "He saves some money too, but is money the point he agrees with? Find the one point he names.",
"hint": "Find where Akiva says he agrees, and what about.",
"showWhy": "Akiva gives Eli one point: waste. A fair writer admits what the other side gets right. Then he shows why it still does not mean going online.",
"kind": "find the point he concedes (trap: a side effect)",
"twin": {
"text": "Shimmy wrote: Dovi is right about one thing. The museum costs more to get in. So we should go on a Sunday, when it costs less.",
"q": "What does Shimmy agree with Dovi about?",
"choices": [
"Getting in there is pricier.",
"The trip should be on a Sunday.",
"The museum is the better trip."
],
"answer": "Getting in there is pricier.",
"proof": [
"The museum costs more to get in."
],
"hint": "Find the words that tell he agrees. What comes right after?"
}
}
},
{
"type": "page",
"title": "Akiva's first reason",
"pic": "/pics/core-math-frac0405-today.webp",
"alt": "Two boys at a Shabbos table each hold a piece of kugel from two pans.",
"text": "But I do not agree that the answer is to give up paper altogether. Here is why.\n\nFirst, a paper copy reaches people that a website does not. Many of our grandparents read The Beacon at the Shabbos table. Rabbi Rosen, our menahel, told me that his father keeps every issue in a drawer. A website cannot be read on Shabbos, and a link is not something a Zeidy keeps in a drawer.",
"ask": {
"q": "What backs Akiva's first reason?",
"choices": [
"What real readers do with the paper",
"What Akiva likes best about paper",
"A count of copies that go to grandparents"
],
"answer": "What real readers do with the paper",
"proof": [
"Many of our grandparents read The Beacon at the Shabbos table.",
"Rabbi Rosen, our menahel, told me that his father keeps every issue in a drawer."
],
"pickHint": "Evidence is something you could check. Does he give a number, or tell about real people?",
"hint": "Find a sentence about a real reader and what he does with The Beacon.",
"showWhy": "He backs it with real readers: grandparents at the Shabbos table, and the menahel's father, who keeps every issue. There is no count, but real people are evidence too.",
"slot": "backed",
"fill": "real readers keep it",
"kind": "kind of evidence (trap: a number that is not there)",
"twin": {
"text": "Dovi wrote: Second, the zoo teaches us about Hashem's creatures. Last year Rabbi Weiss's class went, and they wrote twenty pages about animals.",
"q": "What backs Dovi's second reason?",
"choices": [
"What another class did after its trip",
"What Rabbi Weiss said about the zoo",
"That animals are Hashem's creatures"
],
"answer": "What another class did after its trip",
"proof": [
"Last year Rabbi Weiss's class went, and they wrote twenty pages about animals."
],
"hint": "Find what really happened when a class went."
}
}
},
{
"type": "page",
"title": "Akiva's second reason",
"pic": "/pics/w48-qualify-claim.webp",
"alt": "A boy draws a long arrow and a shorter, careful arrow on a whiteboard while two friends watch.",
"text": "Second, Eli says online is faster. That is true, but faster is not always better for a newspaper like ours. We are not a news service racing to be first. Our job is to be careful. Every story in The Beacon is checked twice, by the writer and by an editor, before it is printed. When a story can be posted in five minutes, the checking is the first thing to go.",
"ask": {
"q": "Which claim here has nothing behind it, no fact or example?",
"choices": [
"Speed will make the paper careless.",
"Each Beacon story is read by two people.",
"A website is faster than paper."
],
"answer": "Speed will make the paper careless.",
"proof": [
"When a story can be posted in five minutes, the checking is the first thing to go."
],
"pickHint": "The editors know each story is read twice. Eli showed online is faster. Which line only guesses what will happen?",
"hint": "Find the sentence about what will happen online. Does he show it ever happened?",
"showWhy": "He gives no example of an online story that was checked less. It may be true, but here it is not backed. Watch for Eli to push back on it.",
"slot": "weak",
"fill": "fast means careless",
"kind": "spot the claim that is not backed (trap: facts he can know)",
"twin": {
"text": "Dovi wrote: The museum is boring. Everyone falls asleep there. The zoo has 400 kinds of animals. A zoo ticket costs only $8.",
"q": "Which claim has nothing behind it?",
"choices": [
"Nobody stays awake on that trip.",
"The zoo has many kinds of animals.",
"A zoo ticket costs $8."
],
"answer": "Nobody stays awake on that trip.",
"proof": [
"Everyone falls asleep there."
],
"hint": "Which lines give something you could check? Which one only says something big?"
}
}
},
{
"type": "page",
"title": "Akiva's third reason",
"pic": "/pics/w48-best-evidence.webp",
"alt": "Two boys sort evidence cards: a folder with a chart on one side, a crumpled flyer on the other.",
"text": "Third, consider the money. Eight hundred dollars is real money, and I do not want to wave it away. But a website is not free either. Someone must build it, keep it running and fix it when it breaks. Mr. Gross, our adviser, asked a company for a price. The answer was about six hundred dollars a year. If we print fewer copies, the paper Beacon will cost only a little more than a website would.",
"ask": {
"q": "How does Akiva answer Eli's money reason?",
"choices": [
"He found a real price for going online.",
"He shows that paper costs less than a website.",
"He says the money does not matter."
],
"answer": "He found a real price for going online.",
"proof": [
"The answer was about six hundred dollars a year.",
"If we print fewer copies, the paper Beacon will cost only a little more than a website would."
],
"pickHint": "Read the last sentence slowly. Does paper cost less, or a little more?",
"hint": "Find the price Mr. Gross got.",
"showWhy": "Akiva does not say paper is cheaper. He found a real price: a website costs about $600 a year. So paper costs only a little more. A checked fact backs his answer.",
"slot": "other",
"fill": "a website costs $600",
"kind": "answer to the other side, backed (traps: overstated, opposite)",
"twin": {
"text": "Shimmy wrote: Dovi says the zoo is cheaper. But I called the museum. On Sundays, a ticket costs only $9.",
"q": "How does Shimmy answer the reason that the zoo is cheaper?",
"choices": [
"By finding a real Sunday price",
"By saying money does not matter",
"By saying the zoo costs more"
],
"answer": "By finding a real Sunday price",
"proof": [
"On Sundays, a ticket costs only $9."
],
"hint": "What did Shimmy find out when he called?"
}
}
},
{
"type": "page",
"title": "The other side",
"pic": "/pics/w48-close-case.webp",
"alt": "A boy finishes a short speech to his class, one hand open, while classmates listen.",
"text": "Some readers will say that I love paper because I am old-fashioned. Maybe I am. But this is not a question of what I love. It is a question of who we write for. We write for the whole yeshiva family: the boys, their parents and their grandparents.\n\nSo here is my proposal. We print fewer copies, so the waste stops. We post a short online page each week with scores and dates, so Eli's speed problem is solved. And we keep the full Beacon on paper, checked twice, ready for the Shabbos table.",
"ask": {
"q": "How does Akiva answer readers who call him old-fashioned?",
"choices": [
"He says it is about the readers, not him.",
"He insists he is not old-fashioned.",
"He gives evidence that paper is modern."
],
"answer": "He says it is about the readers, not him.",
"proof": [
"It is a question of who we write for.",
"We write for the whole yeshiva family: the boys, their parents and their grandparents.",
"But this is not a question of what I love."
],
"pickHint": "Does he say they are wrong? Read what he says right after their claim.",
"hint": "Find where he says what the question is really about.",
"showWhy": "A strong writer answers the other side. Akiva even admits he may be old-fashioned. Then he shows it does not matter: the paper is for its readers.",
"kind": "how the writer answers the other side (trap: denial)",
"twin": {
"text": "Dovi wrote: Some will say the zoo is too far. It is farther, yes. But the bus ride is only 20 minutes, and we can daven Mincha there.",
"q": "How does Dovi answer people who say the zoo is too far?",
"choices": [
"He admits it, then shows the ride is short.",
"He agrees, so the class should pick the museum.",
"He says the zoo is not far at all."
],
"answer": "He admits it, then shows the ride is short.",
"proof": [
"It is farther, yes.",
"But the bus ride is only 20 minutes, and we can daven Mincha there."
],
"hint": "Does Dovi say they are wrong? What does he add?",
"proofAll": true
}
}
},
{
"type": "twins"
},
{
"type": "because",
"pic": "/pics/w48-g6u1-opener.webp",
"alt": "Five boys around a newsroom table covered in papers and photos, talking over which story to run.",
"q": "Is Akiva's answer about money backed? Say it with his exact words.",
"answers": [
{
"t": "Yes: he got a real price for a website",
"ok": true
},
{
"t": "No: he only says websites are bad",
"why": "He never says that. He got a price from a company."
},
{
"t": "Yes: he proves paper costs less",
"why": "Read again: paper costs a little more, not less."
}
],
"proofs": [
{
"t": "The answer was about six hundred dollars a year.",
"ok": true,
"why": "A real price from a company is a fact you can check."
},
{
"t": "Eight hundred dollars is real money, and I do not want to wave it away.",
"why": "That is how he feels about the money, not a fact he found."
},
{
"t": "Some readers will say that I love paper because I am old-fashioned.",
"why": "That is about the other side, not about money."
}
]
},
{
"type": "solved",
"say": "You traced the whole argument!",
"stamp": "Traced!",
"button": "A new case ▶",
"pic": "/pics/w48-beacon-cast.webp",
"alt": "Five older boys stand together in their school newsroom with a clipboard, a camera, a notebook and a book."
},
{
"type": "case",
"title": "New case: Eli answers",
"pic": "/pics/desktop-computer-desk.webp",
"alt": "A computer desk with a screen, a keyboard, a mouse and speakers.",
"text": "Eli answers: a reply by Eli Mizrahi, sports editor.\n\nHe says faster is not better, because quick posting means careless checking. Here I disagree. Speed and care are not enemies. A score is a score. The game ended, the numbers are known, and there is nothing to check twice.\n\nHe says a website costs about six hundred dollars a year. That number surprised me, so I asked my cousin, who builds websites. He said a simple page like ours could cost much less, perhaps one hundred dollars a year. I have asked Mr. Gross to get a second price before we decide.",
"asks": [
{
"q": "Why does Eli say scores can go online fast?",
"choices": [
"A final score needs no second check.",
"Quick posting means careless checking.",
"His cousin can post the scores for free."
],
"answer": "A final score needs no second check.",
"proof": [
"The game ended, the numbers are known, and there is nothing to check twice."
],
"pickHint": "Eli is not talking about long stories. What is different about a score?",
"hint": "Find the sentence about a game that has ended.",
"showWhy": "Eli backs his point with a reason: once the game ends, the score is known. Akiva's 'fast means careless' had no example, and Eli answers it.",
"slot": "speed",
"label": "Eli on speed:",
"icon": "what",
"kind": "reason behind a counterclaim",
"twin": {
"text": "Some say the shul's new clock should not ring on the hour, because a bell will bother people who are learning. I disagree. The bell rings only once, softly, at the start of each hour. Most learners stop then anyway to check the time, so it breaks nothing.",
"q": "Why does the writer say the bell will not bother learners?",
"choices": [
"It rings softly, so no one can hear it.",
"He says the clock will not ring at all.",
"It rings just when they take a break."
],
"answer": "It rings just when they take a break.",
"proof": [
"Most learners stop then anyway to check the time, so it breaks nothing."
],
"hint": "Soft is not silent. What do learners already do when the hour begins?"
}
},
{
"q": "What evidence does Eli give that a website costs less?",
"choices": [
"A guess from someone in his family",
"A price Mr. Gross got from a company",
"What Akiva said a website costs"
],
"answer": "A guess from someone in his family",
"proof": [
"He said a simple page like ours could cost much less, perhaps one hundred dollars a year.",
"That number surprised me, so I asked my cousin, who builds websites."
],
"pickHint": "Mr. Gross's price was Akiva's evidence. Where did Eli's number come from?",
"hint": "Find who Eli asked.",
"showWhy": "Eli's evidence is his cousin's guess: perhaps $100. It is evidence, but weaker than a price from a company.",
"slot": "cost",
"label": "Eli on cost:",
"icon": "glass",
"kind": "find the evidence (trap: the other writer's evidence)",
"twin": {
"text": "Our class wants a fish tank. Ari says a tank costs too much. Dovi answers: “My uncle keeps fish. He thinks a small tank might cost about forty dollars. I asked our rebbe to call the pet store for a real price.”",
"q": "What evidence does Dovi give that a tank costs less?",
"choices": [
"A guess from a relative who keeps fish",
"A real price the pet store gave the rebbe",
"What Ari said a fish tank would cost"
],
"answer": "A guess from a relative who keeps fish",
"proof": [
"He thinks a small tank might cost about forty dollars."
],
"hint": "Has the pet store answered yet? Who did Dovi's number come from?"
}
},
{
"q": "Is Eli sure his cousin's number is enough proof?",
"choices": [
"No: he wants one more check first.",
"Yes: someone who knows said so, so it is settled.",
"No: he thinks the number was made up."
],
"answer": "No: he wants one more check first.",
"proof": [
"I have asked Mr. Gross to get a second price before we decide."
],
"pickHint": "Read his last sentence. Is he done checking?",
"hint": "Find what Eli plans to do next.",
"showWhy": "'Perhaps' means a guess. A careful writer knows when evidence is thin, so Eli asks for a second price.",
"slot": "fair",
"label": "Enough?",
"icon": "who",
"kind": "is the evidence enough (preview of Grade 8)"
}
]
},
{
"type": "check",
"title": "A new letter. You do it alone!",
"unseen": true,
"pic": "/pics/garden-with-wooden-fence.webp",
"picAfter": true,
"alt": "A green garden with a wooden fence around it.",
"text": "A letter to The Beacon, by Nosson Gold, Grade 6.\n\nOur yeshiva should plant a vegetable garden behind the gym. First, a garden teaches real science. Last spring, Rabbi Weiss's class grew beans in cups, and every boy learned how a seed sprouts. Second, a garden can help others. Each summer, the garden on Park Street gives forty pounds of tomatoes to the food pantry. Third, every boy in the yeshiva wants a garden.\n\nSome will say the ground behind the gym is too shady. But Mr. Gross checked the sun there in May. It gets six hours of sun a day.",
"asks": [
{
"q": "What is Nosson's claim?",
"choices": [
"There should be a place to grow food at school.",
"Every class needs more science.",
"The food pantry needs tomatoes."
],
"answer": "There should be a place to grow food at school.",
"proof": [
"Our yeshiva should plant a vegetable garden behind the gym."
],
"slot": "claim",
"label": "Claim:",
"icon": "what"
},
{
"q": "Which reason has nothing behind it?",
"choices": [
"All the boys want one.",
"It teaches real science.",
"It can help others."
],
"answer": "All the boys want one.",
"proof": [
"Third, every boy in the yeshiva wants a garden."
],
"slot": "weak",
"label": "Not backed:",
"icon": "when"
},
{
"q": "How does he answer the other side?",
"choices": [
"With a measurement someone took",
"By saying shade does not matter",
"With food the garden would give"
],
"answer": "With a measurement someone took",
"proof": [
"But Mr. Gross checked the sun there in May.",
"It gets six hours of sun a day."
],
"slot": "other",
"label": "Other side:",
"icon": "who"
}
]
},
{
"type": "done",
"say": "You can trace an argument and spot what is not backed!",
"pic": "/pics/w48-g6u1-opener.webp",
"alt": "Five boys around a newsroom table covered in papers and photos, talking over which story to run."
}
]
});
