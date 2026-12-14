import json, os
RR = os.environ.get('RR', '/home/user/review-room')

BYLINE = "An editorial by Akiva Feldman, editor of The Beacon. (An editorial is a newspaper article that gives the editor's opinion.)\n\n"
P1 = (BYLINE + "This year, a question has divided our newsroom. Should The Beacon stop printing on paper and appear only online? "
      "Eli Mizrahi, our sports editor, says yes. I say no. "
      "Before I explain why, I want to give Eli's side the fair hearing it deserves, because it is a strong side.")
P2 = ("Akiva tells Eli's side first.\n\n"
      "Eli's first reason is money. Printing costs the yeshiva about eight hundred dollars a year. "
      "That money could buy seforim for the library or a new table for the lunchroom. "
      "His second reason is speed. Online, a story about Sunday's game could appear on Sunday night, not two weeks later. "
      "His third reason is waste. Every issue uses three hundred sheets of paper, and some copies end up on the floor of the bus.")
P2b = ("I agree with Eli on one point completely: we waste too many copies. "
       "We should print fewer, perhaps two hundred instead of three hundred, and stop leaving piles on the bus. "
       "That change alone would save about a third of the paper and a good part of the cost.")
P3 = ("But I do not agree that the answer is to give up paper altogether. Here is why.\n\n"
      "First, a paper copy reaches people that a website does not. "
      "Many of our grandparents read The Beacon at the Shabbos table. "
      "Rabbi Rosen, our menahel, told me that his father keeps every issue in a drawer. "
      "A website cannot be read on Shabbos, and a link is not something a Zaidy keeps in a drawer.")
P4 = ("Second, Eli says online is faster. That is true, but faster is not always better for a newspaper like ours. "
      "We are not a news service racing to be first. Our job is to be careful. "
      "Every story in The Beacon is checked twice, by the writer and by an editor, before it is printed. "
      "When a story can be posted in five minutes, the checking is the first thing to go.")
P5 = ("Third, consider the money. Eight hundred dollars is real money, and I do not want to wave it away. "
      "But a website is not free either. Someone must build it, keep it running and fix it when it breaks. "
      "Mr. Gross, our adviser, asked a company for a price. The answer was about six hundred dollars a year. "
      "If we print fewer copies, the paper Beacon will cost only a little more than a website would.")
P6 = ("Some readers will say that I love paper because I am old-fashioned. Maybe I am. "
      "But this is not a question of what I love. It is a question of who we write for. "
      "We write for the whole yeshiva family: the boys, their parents and their grandparents.\n\n"
      "So here is my proposal. We print fewer copies, so the waste stops. "
      "We post a short online page each week with scores and dates, so Eli's speed problem is solved. "
      "And we keep the full Beacon on paper, checked twice, ready for the Shabbos table.")
ELI = ("Eli answers: a reply by Eli Mizrahi, sports editor.\n\n"
       "He says faster is not better, because quick posting means careless checking. Here I disagree. "
       "Speed and care are not enemies. A score is a score. "
       "The game ended, the numbers are known, and there is nothing to check twice.\n\n"
       "He says a website costs about six hundred dollars a year. "
       "That number surprised me, so I asked my cousin, who builds websites. "
       "He said a simple page like ours could cost much less, perhaps one hundred dollars a year. "
       "I have asked Mr. Gross to get a second price before we decide.")
GARDEN = ("A letter to The Beacon, by Nosson Gold, Grade 6.\n\n"
          "Our yeshiva should plant a vegetable garden behind the gym. "
          "First, a garden teaches real science. Last spring, Rabbi Weiss's class grew beans in cups, and every boy learned how a seed sprouts. "
          "Second, a garden can help others. Each summer, the garden on Park Street gives forty pounds of tomatoes to the food pantry. "
          "Third, every boy in the yeshiva wants a garden.\n\n"
          "Some will say the ground behind the gym is too shady. But Mr. Gross checked the sun there in May. "
          "It gets six hours of sun a day.")
FOUNTAIN = ("From the student council.\n\n"
            "The yeshiva should buy a second water fountain for the upper hall. "
            "At lunch last Tuesday, we counted 23 boys waiting in one line. Some gave up and went back to class thirsty. "
            "Everyone knows the old fountain is the worst in Baltimore.\n\n"
            "Some will say a fountain costs too much. But the hardware store sells one for $350, and the bake sale raised $500.")

L = {
 "templateVersion": "4",
 "kind": "story-case",
 "NOTE": "Strand 6 'Comparing texts and arguments', Grade 6 step (RI.6.8). He traces a real argument, Akiva Feldman's editorial 'Keep The Beacon on Paper' (library text C68.ARG.01): the claim, each reason, the evidence behind each reason, how the writer answers the other side, and the one claim that has nothing behind it. Then Eli's reply with help, and a new letter alone.",
 "meta": {
  "jobId": "T-0041", "version": 1, "status": "DRAFT, not reviewed",
  "subject": "READ", "grade": "6", "unit": "6.7 Arguments",
  "pathPosition": "Grade 6 reading comprehension, READ.COMP.L07.04 Claim Spotter",
  "builder": "Claude Code session (Dec 14)", "reviewer": "", "lastChanged": "2026-12-14",
  "from1": {"lessonId": "READ.COMP.L07.04", "title": "Claim Spotter",
            "sourceFile": "packs/ReadMore.html (Claim Spotter: Avrohom's 'Our Yeshiva Needs a Lending Library', the fish tank practice and the bike-helmet check)",
            "sourceVersion": "tashbar-app origin/main, 2026-12-14", "seenHow": "source only; no live playthrough"}
 },
 "doneLabel": "Your argument map",
 "skill": {
  "iCan": "I can trace an argument: find the claim, the reasons and the evidence for each reason, and tell which claims are backed and which are not.",
  "buildsOn": ["G5 T-0040 One Event, Many Accounts (which account to trust for which fact)",
               "1.0 Claim Spotter: the claim is the engine, reasons and evidence are the cars"],
  "ladder": {
   "skill": "Comparing texts and arguments (Common Core RL/RI.x.9, RI.x.6, RI.x.8)",
   "steps": ["G2 T-0037 New: two versions of one story, side by side (RL.2.9)",
             "G3 T-0038 New: the most important points and key details of two texts on one topic (RI.3.9)",
             "G4 T-0039 READ.COMP.L05.23 Two Accounts, One Event: firsthand and secondhand (RI.4.6)",
             "G5 T-0040 READ.COMP.L06.14 One Event, Many Accounts: several accounts and their points of view (RI.5.6)",
             "G6 T-0041 READ.COMP.L07.04 Claim Spotter (RI.6.8)",
             "G7 T-0042 READ.COMP.L08.01 Side by Side (RI.7.9)",
             "G8 T-0043 READ.COMP.L09.19 Check a Claim (RI.8.8)"]
  },
  "ladderStep": "Grade 6 step (RI.6.8). Grade 5 (T-0040) asked which account to trust for which fact. Grade 6 (this lesson) traces one argument: claim, reasons, evidence, the answer to the other side, and which claims are not backed. Grade 7 (T-0042) compares how two authors shape one topic; Grade 8 (T-0043) judges whether reasoning is sound and evidence is enough.",
  "notThisLesson": ["judging whether evidence is enough or relevant (Grade 8, only touched here when Eli asks for a second price)",
                    "comparing two authors on one topic (Grade 7)",
                    "writing his own argument (writing lessons)"]
 },
 "book": {
  "title": "Keep The Beacon on Paper",
  "texts": ["C68.ARG.01 (texts/C68/C68.ARG.01.txt)"],
  "also": ["The 'Eli answers' reply in the same library file, for the new case"],
  "author": "Tashbar (original library text, The Beacon newsroom)",
  "art": "Tashbar art library",
  "note": "Akiva's editorial is read in his words, one part a page; two short parts (his agreement on waste and his closing plan) are left out to keep each page short. The fish tank, review, twins, garden letter and fountain note were written for this lesson."
 },
 "caseCard": {"title": "Akiva's argument", "slots": [
   {"id": "claim", "label": "Claim:", "icon": "what"},
   {"id": "backed", "label": "Backed by:", "icon": "glass"},
   {"id": "other", "label": "Other side:", "icon": "who"},
   {"id": "weak", "label": "Not backed:", "icon": "when"}]},
 "scenes": [
  {"type": "hook", "pic": "w48-g8u1-opener",
   "alt": "Two boys check a page proof with red pens beside stacks of the finished school newspaper.",
   "title": "Keep The Beacon on Paper",
   "say": "Should the school paper stop printing and go online only? Two Beacon editors disagree. Both sound sure. Whose reasons are really backed?",
   "button": "Read the argument"},
  {"type": "tip", "say": "How to trace an argument",
   "rows": [
    {"slot": "what", "say": "Claim: what the writer wants you to believe. It is the engine. Reasons and evidence are the cars it pulls."},
    {"slot": "who", "say": "Reasons: why he believes it. Look for First, Second, Third."},
    {"slot": "glass", "say": "Evidence: facts, numbers, examples or real people that back a reason. Could you check it?"},
    {"slot": "when", "say": "Not backed: a claim with no fact or example behind it. It may be true, but he has not shown it."}],
   "button": "Show me", "pic": "w48-glue-words",
   "alt": "A boy links paper notes on a corkboard with red string while a friend points to one link."},
  {"type": "page", "title": "Quick review from Grade 5", "pic": "w48-check-source",
   "alt": "A boy compares two open books and a printed page with a magnifying glass while a friend looks on.",
   "text": "Eli, in his diary: The bell rang, and I grabbed my coat. Outside, my hands froze.\n\nThe menahel's note to parents: All 310 boys were outside in four minutes. The fire drill went well.",
   "ask": {"q": "Which account would you trust for how fast the whole yeshiva got out?",
           "choices": ["The menahel's note: he timed every boy.",
                       "Eli's diary: he was in the drill himself.",
                       "Eli's diary: he tells how cold it was."],
           "answer": "The menahel's note: he timed every boy.",
           "proof": ["All 310 boys were outside in four minutes."],
           "review": True,
           "pickHint": "Eli saw his own class. Who could count the whole yeshiva?",
           "hint": "Find the line with a time for everyone.",
           "showWhy": "Eli was there, but he saw only his part. The menahel counted all 310 boys. For the whole yeshiva, trust the note. Today: is a claim backed at all?",
           "kind": "review: which account to trust for which fact (G5)"}},
  {"type": "watch", "pic": "aquarium-with-plants",
   "alt": "A fish tank with green water plants and small fish.",
   "text": "Moshe wrote to his rebbe:\n\nOur class should get a fish tank. First, caring for fish teaches us to be responsible. Last year, 4B fed their fish every day and never missed once. Second, fish help us stay calm. A science article we read said watching fish can slow your heartbeat. Third, fish are the best pets in the world.",
   "say": "Watch me trace Moshe's argument.",
   "demo": [
    {"say": "First, the claim: what does Moshe want? A fish tank. That is the engine.", "mark": "Our class should get a fish tank."},
    {"say": "Reason one: fish teach us to be responsible. Is it backed? Yes: 4B fed their fish every day.", "mark": "caring for fish teaches us to be responsible.|Last year, 4B fed their fish every day and never missed once."},
    {"say": "Reason two: fish keep us calm. Its evidence is a science article.", "mark": "fish help us stay calm.|A science article we read said watching fish can slow your heartbeat."},
    {"say": "Reason three: the best pets in the world. Nothing backs it. It is only his feeling. Not backed.", "mark": "Third, fish are the best pets in the world."},
    {"say": "Claim, reasons, evidence, and one weak link. Now you try, on a real newspaper argument!", "mark": "Our class should get a fish tank."}]},
  {"type": "page", "title": "The question", "pic": "w48-g7u1-opener",
   "alt": "A friendly school debate: two boys at small podiums while a teacher judges and classmates watch.",
   "text": P1,
   "ask": {"q": "What is Akiva's claim, the main thing he wants you to believe?",
           "choices": ["The Beacon should keep printing on paper.",
                       "The Beacon should go online only.",
                       "Eli's side is strong and fair."],
           "answer": "The Beacon should keep printing on paper.",
           "proof": ["I say no."],
           "pickHint": "Who says yes and who says no? Which side is Akiva on?",
           "hint": "Find the very short sentence where Akiva gives his own answer.",
           "showWhy": "Eli says yes to going online. Akiva says no. So his claim is: keep The Beacon on paper. Calling Eli's side strong is fair play, not his claim.",
           "slot": "claim", "fill": "keep it on paper",
           "kind": "find the claim (trap: the other side's claim)",
           "twin": {"text": "Shimmy wrote: Should our class trip be to the zoo or the science museum? Dovi wants the zoo. I want the museum. Dovi has good reasons, so I will tell them first.",
                    "q": "What is Shimmy's claim?",
                    "choices": ["The trip should be to the museum.", "The trip should be to the zoo.", "Dovi has good reasons."],
                    "answer": "The trip should be to the museum.",
                    "proof": ["I want the museum."],
                    "hint": "Which side does Shimmy pick for himself?"}}},
  {"type": "page", "title": "Eli's side", "pic": "w48-beacon-cast",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera, a notebook and a book.",
   "text": P2,
   "ask": {"q": "Eli's first reason is money. Which evidence backs that reason?",
           "choices": ["A yearly bill of about $800",
                       "Copies left on the floor of the bus",
                       "Game stories online the same night"],
           "answer": "A yearly bill of about $800",
           "proof": ["Printing costs the yeshiva about eight hundred dollars a year."],
           "pickHint": "Eli gives three reasons: money, speed and waste. Each has its own evidence. Which fact goes with money?",
           "hint": "Find the sentence with a dollar amount.",
           "showWhy": "A reason says why. Evidence is the fact that backs it. The money reason is backed by the cost: about $800 a year. The bus floor backs waste, not money.",
           "kind": "match evidence to its reason",
           "twin": {"text": "Dovi wrote: The zoo is cheaper. A zoo ticket costs $8, and the museum costs $15. It also has a picnic area for lunch.",
                    "q": "Which evidence backs Dovi's reason that the zoo is cheaper?",
                    "choices": ["The two ticket prices", "The picnic area", "That there is space for lunch"],
                    "answer": "The two ticket prices",
                    "proof": ["A zoo ticket costs $8, and the museum costs $15."],
                    "hint": "Cheaper is about money. Find the numbers about money."}}},
  {"type": "page", "title": "Where Akiva agrees", "pic": "lang-use7-red-pen-cut",
   "alt": "At a newsroom desk under a lamp, a boy with glasses draws red lines through extra words on a draft while a friend points.",
   "text": P2b,
   "ask": {"q": "Which of Eli's reasons does Akiva fully agree with here?",
           "choices": ["Waste: The Beacon throws paper away.",
                       "Money: printing costs too much.",
                       "Speed: the paper comes out too late."],
           "answer": "Waste: The Beacon throws paper away.",
           "proof": ["I agree with Eli on one point completely: we waste too many copies.",
                     "We should print fewer, perhaps two hundred instead of three hundred, and stop leaving piles on the bus."],
           "pickHint": "He saves some money too, but is money the point he agrees with? Find the one point he names.",
           "hint": "Find where Akiva says he agrees, and what about.",
           "showWhy": "Akiva gives Eli one point: waste. A fair writer admits what the other side gets right. Then he shows why it still does not mean going online.",
           "kind": "find the point he concedes (trap: a side effect)",
           "twin": {"text": "Shimmy wrote: Dovi is right about one thing. The museum costs more to get in. So we should go on a Sunday, when it costs less.",
                    "q": "What does Shimmy agree with Dovi about?",
                    "choices": ["Getting in there is pricier.", "The trip should be on a Sunday.", "The museum is the better trip."],
                    "answer": "Getting in there is pricier.",
                    "proof": ["Dovi is right about one thing.", "The museum costs more to get in."],
                    "hint": "Find the words that tell he agrees. What comes right after?"}}},
  {"type": "page", "title": "Akiva's first reason", "pic": "core-math-frac0405-today",
   "alt": "Two boys at a Shabbos table each hold a piece of kugel from two pans.",
   "text": P3,
   "ask": {"q": "What backs Akiva's first reason?",
           "choices": ["What real readers do with the paper",
                       "What Akiva likes best about paper",
                       "A count of copies that go to grandparents"],
           "answer": "What real readers do with the paper",
           "proof": ["Many of our grandparents read The Beacon at the Shabbos table.",
                     "Rabbi Rosen, our menahel, told me that his father keeps every issue in a drawer."],
           "pickHint": "Evidence is something you could check. Does he give a number, or tell about real people?",
           "hint": "Find a sentence about a real reader and what he does with The Beacon.",
           "showWhy": "He backs it with real readers: grandparents at the Shabbos table, and the menahel's father, who keeps every issue. There is no count, but real people are evidence too.",
           "slot": "backed", "fill": "real readers keep it",
           "kind": "kind of evidence (trap: a number that is not there)",
           "twin": {"text": "Dovi wrote: Second, the zoo teaches us about Hashem's creatures. Last year Rabbi Weiss's class went, and they wrote twenty pages about animals.",
                    "q": "What backs Dovi's second reason?",
                    "choices": ["What another class did after its trip", "How many pages the class wrote", "That animals are Hashem's creatures"],
                    "answer": "What another class did after its trip",
                    "proof": ["Last year Rabbi Weiss's class went, and they wrote twenty pages about animals."],
                    "hint": "Find what really happened when a class went."}}},
  {"type": "page", "title": "Akiva's second reason", "pic": "w48-qualify-claim",
   "alt": "A boy draws a long arrow and a shorter, careful arrow on a whiteboard while two friends watch.",
   "text": P4,
   "ask": {"q": "Which claim here has nothing behind it, no fact or example?",
           "choices": ["Speed will make the paper careless.",
                       "Each Beacon story is read by two people.",
                       "A website is faster than paper."],
           "answer": "Speed will make the paper careless.",
           "proof": ["When a story can be posted in five minutes, the checking is the first thing to go.", "That is true, but faster is not always better for a newspaper like ours."],
           "pickHint": "The editors know each story is read twice. Eli showed online is faster. Which line only guesses what will happen?",
           "hint": "Find the sentence about what will happen online. Does he show it ever happened?",
           "showWhy": "He gives no example of an online story that was checked less. It may be true, but here it is not backed. Watch for Eli to push back on it.",
           "slot": "weak", "fill": "fast means careless",
           "kind": "spot the claim that is not backed (trap: facts he can know)",
           "twin": {"text": "Dovi wrote: The museum is boring. Everyone falls asleep there. The zoo has 400 kinds of animals.",
                    "q": "Which claim has nothing behind it?",
                    "choices": ["Nobody stays awake on that trip.", "The zoo has many kinds of animals.", "The zoo has a lot to see."],
                    "answer": "Nobody stays awake on that trip.",
                    "proof": ["Everyone falls asleep there.", "The museum is boring."],
                    "hint": "Which line is a number you could check, and which is only a feeling?"}}},
  {"type": "page", "title": "Akiva's third reason", "pic": "w48-best-evidence",
   "alt": "Two boys sort evidence cards: a folder with a chart on one side, a crumpled flyer on the other.",
   "text": P5,
   "ask": {"q": "How does Akiva answer Eli's money reason?",
           "choices": ["A real price: going online is not free either.",
                       "He shows that paper costs less than a website.",
                       "He says the money does not matter."],
           "answer": "A real price: going online is not free either.",
           "proof": ["Mr. Gross, our adviser, asked a company for a price.",
                     "The answer was about six hundred dollars a year.",
                     "If we print fewer copies, the paper Beacon will cost only a little more than a website would."],
           "pickHint": "Read the last sentence slowly. Does paper cost less, or a little more?",
           "hint": "Find the price Mr. Gross got.",
           "showWhy": "Akiva does not say paper is cheaper. He found a real price: a website costs about $600 a year. So paper costs only a little more. A checked fact backs his answer.",
           "slot": "other", "fill": "a website costs $600",
           "kind": "answer to the other side, backed (traps: overstated, opposite)",
           "twin": {"text": "Shimmy wrote: Dovi says the zoo is cheaper. But I called the museum. On Sundays, a ticket costs only $9.",
                    "q": "How does Shimmy answer the reason that the zoo is cheaper?",
                    "choices": ["With a real Sunday price", "By saying money does not matter", "By saying the zoo costs more"],
                    "answer": "With a real Sunday price",
                    "proof": ["On Sundays, a ticket costs only $9.", "But I called the museum."],
                    "hint": "What did Shimmy find out when he called?"}}},
  {"type": "page", "title": "The other side", "pic": "w48-close-case",
   "alt": "A boy finishes a short speech to his class, one hand open, while classmates listen.",
   "text": P6,
   "ask": {"q": "How does Akiva answer readers who call him old-fashioned?",
           "choices": ["He says it is about the readers, not him.",
                       "He says they are wrong about him.",
                       "He gives evidence that paper is modern."],
           "answer": "He says it is about the readers, not him.",
           "proof": ["It is a question of who we write for.",
                     "We write for the whole yeshiva family: the boys, their parents and their grandparents.",
                     "But this is not a question of what I love."],
           "pickHint": "Does he say they are wrong? Read what he says right after their claim.",
           "hint": "Find where he says what the question is really about.",
           "showWhy": "A strong writer answers the other side. Akiva even admits he may be old-fashioned. Then he shows it does not matter: the paper is for its readers.",
           "kind": "how the writer answers the other side (trap: denial)",
           "twin": {"text": "Dovi wrote: Some will say the zoo is too far. It is farther, yes. But the bus ride is only 20 minutes, and we can daven Mincha there.",
                    "q": "How does Dovi answer people who say the zoo is too far?",
                    "choices": ["He admits it, then shows the ride is short.", "He says the zoo is closer.", "He says the zoo is not far at all."],
                    "answer": "He admits it, then shows the ride is short.",
                    "proof": ["It is farther, yes.", "But the bus ride is only 20 minutes, and we can daven Mincha there."],
                    "hint": "Does Dovi say they are wrong? What does he add?"}}},
  {"type": "twins"},
  {"type": "because", "pic": "w48-g6u1-opener",
   "alt": "Five boys around a newsroom table covered in papers and photos, talking over which story to run.",
   "q": "Is Akiva's answer about money backed? Say it with his exact words.",
   "answers": [
    {"t": "Yes: he got a real price for a website", "ok": True},
    {"t": "No: he only says websites are bad", "why": "He never says that. He got a price from a company."},
    {"t": "Yes: he proves paper costs less", "why": "Read again: paper costs a little more, not less."}],
   "proofs": [
    {"t": "The answer was about six hundred dollars a year.", "ok": True, "why": "A real price from a company is a fact you can check."},
    {"t": "Eight hundred dollars is real money, and I do not want to wave it away.", "why": "That is how he feels about the money, not a fact he found."},
    {"t": "Some readers will say that I love paper because I am old-fashioned.", "why": "That is about the other side, not about money."}]},
  {"type": "solved", "say": "You traced the whole argument!", "stamp": "Traced!", "button": "A new case ▶",
   "pic": "w48-beacon-cast", "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera, a notebook and a book."},
  {"type": "case", "title": "New case: Eli answers", "pic": "desktop-computer-desk",
   "alt": "A computer desk with a screen, a keyboard, a mouse and speakers.",
   "text": ELI,
   "asks": [
    {"q": "Why does Eli say scores can go online fast?",
     "choices": ["A final result is settled; no one needs to look again.", "Long stories need no care at all.", "His cousin can post them for free."],
     "answer": "A final result is settled; no one needs to look again.",
     "proof": ["The game ended, the numbers are known, and there is nothing to check twice.", "A score is a score."],
     "pickHint": "Eli is not talking about long stories. What is different about a score?",
     "hint": "Find the sentence about a game that has ended.",
     "showWhy": "Eli backs his point with a reason: once the game ends, the score is known. Akiva's 'fast means careless' had no example, and Eli answers it.",
     "slot": "speed", "label": "Eli on speed:", "icon": "what", "kind": "reason behind a counterclaim"},
    {"q": "What evidence does Eli give that a website costs less?",
     "choices": ["A guess from someone in his family", "A price Mr. Gross got from a company", "What Akiva said a website costs"],
     "answer": "A guess from someone in his family",
     "proof": ["He said a simple page like ours could cost much less, perhaps one hundred dollars a year.", "That number surprised me, so I asked my cousin, who builds websites."],
     "pickHint": "Mr. Gross's price was Akiva's evidence. Where did Eli's number come from?",
     "hint": "Find who Eli asked.",
     "showWhy": "Eli's evidence is his cousin's guess: perhaps $100. It is evidence, but weaker than a price from a company.",
     "slot": "cost", "label": "Eli on cost:", "icon": "glass", "kind": "find the evidence (trap: the other writer's evidence)"},
    {"q": "Is Eli sure his cousin's number is enough proof?",
     "choices": ["No: he wants one more check first.", "Yes: someone who knows said so, so it is settled.", "No: he thinks the number was made up."],
     "answer": "No: he wants one more check first.",
     "proof": ["I have asked Mr. Gross to get a second price before we decide."],
     "pickHint": "Read his last sentence. Is he done checking?",
     "hint": "Find what Eli plans to do next.",
     "showWhy": "'Perhaps' means a guess. A careful writer knows when evidence is thin, so Eli asks for a second price.",
     "slot": "fair", "label": "Enough?", "icon": "who", "kind": "is the evidence enough (preview of Grade 8)"}]},
  {"type": "check", "title": "A new letter. You do it alone!", "unseen": True,
   "pic": "garden-with-wooden-fence", "picAfter": True,
   "alt": "A green garden with a wooden fence around it.",
   "text": GARDEN,
   "asks": [
    {"q": "What is Nosson's claim?",
     "choices": ["There should be a place to grow food at school.", "Every class needs more science.", "The food pantry needs tomatoes."],
     "answer": "There should be a place to grow food at school.",
     "proof": ["Our yeshiva should plant a vegetable garden behind the gym."],
     "slot": "claim", "label": "Claim:", "icon": "what"},
    {"q": "Which reason has nothing behind it?",
     "choices": ["All the boys want one.", "It teaches real science.", "It can help others."],
     "answer": "All the boys want one.",
     "proof": ["Third, every boy in the yeshiva wants a garden."],
     "slot": "weak", "label": "Not backed:", "icon": "when"},
    {"q": "How does he answer the other side?",
     "choices": ["With a measurement someone took", "By saying shade does not matter", "With food the garden would give"],
     "answer": "With a measurement someone took",
     "proof": ["But Mr. Gross checked the sun there in May.", "It gets six hours of sun a day."],
     "slot": "other", "label": "Other side:", "icon": "who"}]},
  {"type": "done", "say": "You can trace an argument and spot what is not backed!",
   "pic": "w48-g6u1-opener", "alt": "Five boys around a newsroom table covered in papers and photos, talking over which story to run."}
 ],
 "nextDay": {
  "title": "Tomorrow's argument", "unseen": True, "pic": "long-white-hallway-wood-floor", "picAfter": True,
  "alt": "A long, empty white hallway with a wooden floor.",
  "text": FOUNTAIN,
  "asks": [
   {"q": "Which claim has nothing behind it?",
    "choices": ["The old one is the worst in the city.", "Too many boys wait in one line.", "A new one costs less than the bake sale raised."],
    "answer": "The old one is the worst in the city.",
    "proof": ["Everyone knows the old fountain is the worst in Baltimore."],
    "slot": "weak", "label": "Not backed:", "icon": "when"},
   {"q": "What answers the money worry?",
    "choices": ["A price, and what was already raised", "A count of boys in line", "Boys who went back thirsty"],
    "answer": "A price, and what was already raised",
    "proof": ["But the hardware store sells one for $350, and the bake sale raised $500."],
    "slot": "other", "label": "Other side:", "icon": "who"}]
 },
 "pictures": {
  "note": "Every screen has a picture, all from the school art library: the Beacon newsroom boys (C68 W48 pictures: page proofs and newspaper stacks, the cast, the newsroom table, evidence cards, a careful arrow, a debate, a speech, red string on a corkboard, a boy checking sources), a fish tank (watch), a Shabbos table (the grandparents' reason), a computer desk (Eli's website), a garden (check, shown after he answers) and a hallway (tomorrow, shown after he answers). Nothing to order.",
  "orders": []
 },
 "credits": [
  "Keep The Beacon on Paper and Eli Answers: Tashbar original library text C68.ARG.01 (The Beacon newsroom).",
  "The review, the fish tank, the twins, the garden letter and the fountain note: written for this lesson (source: original).",
  "Pictures: Tashbar art library (made for Tashbar Baltimore with an AI image tool, owned by the school; photos under the Pixabay Content License or public domain)."
 ],
 "reviewGame": {"decision": "skill pack", "why": "Sorting short lines into claim, reason, evidence or not backed gets quick with many short arguments."},
 "gates": {'g1_skill': 4, 'g2_learningNotInstructions': 4, 'g3_understandsRightAway': 4, 'g4_clearWords': 4, 'g5_noConfusion': 3, 'g6_flow': 4, 'g7_realTeaching': 4, 'g8_fairContent': 3, 'g9_graphics': 3, 'g10_interesting': 4, 'g11_connection': 4, 'g12_independentProof': 4, 'scoredBy': 'fresh reviewer', 'scoredVersion': 1, 'date': '2026-12-14', 'notes': {'g5_noConfusion': "Twins said the zoo was closer and then farther; 'accept' was loose; twin writers shared Beacon cast names.", 'g8_fairContent': 'Answer keys right, but several wrong choices were silly or off-text, and some proof lists were off.', 'g9_graphics': "The Shabbos-table reading picture showed the 'real readers' answer before he answered."}, 'wrongAnswers': [], 'mustFix': [], 'fixedAfterScoring': ["Twins: the zoo's second reason is now a picnic area, so near/far no longer clash; twin writers renamed Shimmy and Dovi.", "Akiva's first reason: picture changed to a Shabbos-table scene with no reading in it (no empty box); the 'website cannot be read on Shabbos' line left out of the proof (it is reasoning, not readers).", "Akiva's second reason: 'That is true, but faster is not always better...' added to the proof.", "Eli's side: proof is the $800 sentence only.", "'Where Akiva agrees' asks which reason he fully agrees with here.", "Case: the speed key follows the text (a final result is settled; no one needs to look again); 'last year's page' choice replaced by 'What Akiva said a website costs'.", "Silly or off-text wrong choices replaced in every twin, check ask 3 ('With food the garden would give') and the case.", "Should-fix done: the engine pulls the cars; 'What is Nosson's claim?'; 'A real price' instead of 'A checked fact'.", 'Not done: the review page keeps its picture (it does not show the answer, and the HoS wants no empty picture boxes).']}
}
json.dump(L, open(RR + '/lessons/T-0041.json', 'w'), ensure_ascii=False, indent=1)
print('ok')
