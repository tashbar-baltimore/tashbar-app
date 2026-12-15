import json, os
RR = os.environ.get('RR', '/home/user/review-room')

CLAIM = ("From The Beacon, opinion page. By Akiva Feldman, editor.\n\n"
         "Last week, our class finished reading about the race to defeat polio. Eli asked a question that stuck with me. "
         "“If Jonas Salk's vaccine was ready in 1953,” he said, “why did they make children wait almost two more years? "
         "Every summer they waited, thousands more got sick.”\n\n"
         "It is a fair question. When you know that a child somewhere is about to catch a terrible disease, waiting for more tests feels cruel.\n\n"
         "But after reading more about what happened, I have come to the opposite view. I believe the waiting was not cruel at all. "
         "I believe it was the most responsible choice the scientists could have made, and that the story of polio proves it.")
R1 = ("Here is my first reason. A vaccine is not given to a few sick people. It is given to millions of healthy children. "
      "If a medicine for a sick patient has a small risk, the patient may decide it is worth it. "
      "But when you give a shot to a healthy child, even a tiny risk is multiplied by millions. "
      "A mistake that harms one child in ten thousand would harm hundreds of children across the country. "
      "Doctors have to be far more certain about a vaccine than about almost any other medicine.")
R2 = ("My second reason is what happened when something did go wrong. "
      "In April 1955, just days after the vaccine was approved, a problem was found at one of the companies making it. "
      "Some of its batches had not been treated properly, and the virus in them had not been fully killed. "
      "Thousands of children who received those batches became sick, and the virus spread to some of their families. About two hundred people were left with some paralysis, and ten died.\n\n"
      "Think about that. Even after the biggest test in history, a mistake in one factory hurt hundreds of children. "
      "Now imagine how much worse it might have been if the vaccine had been rushed out in 1953, before anyone knew how to make it safely in huge amounts.")
R3 = ("My third reason is trust. A vaccine only works if people agree to take it. After the factory mistake, many parents were afraid. "
      "What brought them back? The evidence. "
      "Scientists could point to the giant field trial, with its careful records from almost two million children. "
      "They could show that the vaccine itself was safe and that the problem had come from one company's mistakes. "
      "New rules were written so that every batch would be tested before it left the factory. "
      "Within two years, cases of polio in America dropped by more than three quarters.")
OTHER = ("I want to be fair to the other side. The people who wanted the vaccine sooner were not foolish. "
         "They had seen what polio did. Some of them had children in leg braces or in iron lungs. "
         "Their impatience came from love. "
         "I just think that love for children is exactly the reason to test carefully, not the reason to skip it.")
END = ("When I told this to Eli, he thought for a moment and then said, “So the waiting was a kind of protection too.” I think that is right.\n\n"
       "Rabbi Rosen once told our class that a wise person thinks about where his actions will lead before he takes them. "
       "The polio scientists did that. They felt the pressure of every summer that passed, and they still insisted on proof.")
SUMMER = ("From “The Summer Fear: What Polio Did,” an article.\n\n"
          "Polio is caused by a tiny germ, a virus, that spreads from person to person. "
          "Most people who caught it never knew they had it. "
          "Some felt sick for a few days, with a fever and an upset stomach, and then got better. "
          "But in a small number of cases, the virus attacked the nerves in the spine that tell the muscles to move.\n\n"
          "Doctors could not predict who would be hurt. Two brothers could catch the virus in the same week. "
          "One might have a mild fever, while the other might never walk again.\n\n"
          "In 1916, a terrible epidemic struck the northeastern United States. New York City was hit the hardest. About 27,000 people became sick, and about 6,000 died. "
          "Most of them were young children. Families who could afford it fled the city.")
READ = ("A statement in the yeshiva newsletter: “Our new reading program made every boy a better reader.”\n\n"
        "First, the yeshiva's test results: In September and again in May, 120 boys took the same reading test. "
        "In May, 96 of them scored higher. The other 24 scored the same or lower.\n\n"
        "Second, the company's flyer: Boys love our colorful books! One father wrote, “My son reads at the Shabbos table now.”\n\n"
        "Third, the menahel's note: This year, the yeshiva also opened a new library, and boys borrowed twice as many books.")
ZOOM = ("A poster: “Drinking ZoomUp makes you run faster.”\n\n"
        "A small study: Twelve runners drank ZoomUp and ran a mile. The next week, they drank water and ran again. "
        "Their times were almost the same.\n\n"
        "An ad: Star runner Avi Klein drinks ZoomUp every day, and he won the city race.")

L = {
 "templateVersion": "4",
 "kind": "story-case",
 "NOTE": "Strand 6 'Comparing texts and arguments', Grade 8 step (RI.8.8). He judges a real argument, Akiva Feldman's editorial 'Test First: Why a Cure Must Wait for Proof' (library text C68.POL.05): the claim, whether the reasoning is sound, whether the evidence is real, relevant and enough, what is only a guess, which lines add no evidence, and a fair verdict. Then he checks claims against an article with help, and a new claim with three sources alone.",
 "meta": {
  "jobId": "T-0043", "version": 1, "status": "DRAFT, not reviewed",
  "subject": "READ", "grade": "8", "unit": "8.9 Judging arguments",
  "pathPosition": "Grade 8 reading comprehension, READ.COMP.L09.19 Check a Claim",
  "builder": "Claude Code session (Dec 14)", "reviewer": "", "lastChanged": "2026-12-14",
  "from1": {"lessonId": "READ.COMP.L09.19", "title": "Check a Claim",
            "sourceFile": "src/CoreDataC68H2.html (READ.COMP.L09.19: check a claim against two sources and give a fair verdict; 1918 flu passages)",
            "sourceVersion": "tashbar-app origin/main, 2026-12-14", "seenHow": "source only; no live playthrough"}
 },
 "doneLabel": "Your verdict card",
 "skill": {
  "iCan": "I can judge an argument: is the reasoning sound, is the evidence real and enough, what is only a guess, and what verdict is fair.",
  "buildsOn": ["G7 T-0042 Side by Side (how two authors shape one topic)",
               "G6 T-0041 Claim Spotter (claim, reasons, evidence, backed or not)",
               "READ.COMP.L09.03 Fact Checker"],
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
  "ladderStep": "Grade 8 step (RI.8.8), the top of the ladder. Grade 6 (T-0041) asked whether a claim is backed at all. Grade 8 (this lesson) asks whether the reasoning is sound and the evidence is relevant and enough, spots a guess and lines that add no evidence, looks for another cause, and gives a fair verdict: backed, partly backed or not backed.",
  "notThisLesson": ["writing his own argument (writing lessons)",
                    "comparing two authors' shaping (Grade 7, only reviewed here)"]
 },
 "book": {
  "title": "Test First: Why a Cure Must Wait for Proof",
  "texts": ["C68.POL.05 (texts/C68/C68.POL.05.txt)"],
  "also": ["C68.POL.01 The Summer Fear: What Polio Did (first part), for the new case"],
  "author": "Tashbar (original library texts, The Beacon newsroom and the polio set)",
  "art": "Tashbar art library",
  "note": "Akiva's editorial is read in his words, one part a page; a few lines are cut to keep pages short, Dr. Salk is named Jonas Salk, and one long sentence on the field trial is split in two. The heater, the review, the twins, the reading-program check and the ZoomUp next-day texts were written for this lesson; ZoomUp and Avi Klein are made up."
 },
 "caseCard": {"title": "Judge Akiva's case", "slots": [
   {"id": "claim", "label": "Claim:", "icon": "what"},
   {"id": "reason", "label": "Reasoning:", "icon": "who"},
   {"id": "proof", "label": "Evidence:", "icon": "glass"},
   {"id": "weak", "label": "Only a guess:", "icon": "when"}]},
 "scenes": [
  {"type": "hook", "pic": "g7-lit-polio-line",
   "alt": "In a 1954 school hallway, boys in kippot wait in line while a doctor in a white coat gives a boy a shot.",
   "title": "Test First",
   "say": "Jonas Salk had a polio vaccine in 1953, but children waited almost two more years. Akiva Feldman says waiting was right. Is his case strong? Today you are the judge.",
   "button": "Read the case"},
  {"type": "tip", "say": "How to judge an argument",
   "rows": [
    {"slot": "what", "say": "Claim: what exactly is he saying? Watch for big words like all, every and proves."},
    {"slot": "glass", "say": "Evidence: is it real (records, numbers, events)? Is it about this claim? Is there enough?"},
    {"slot": "who", "say": "Reasoning: do the steps follow? Or is a guess dressed up as a fact?"},
    {"slot": "when", "say": "Verdict: backed, partly backed or not backed. Could something else explain it?"}],
   "button": "Show me", "pic": "w48-qualify-claim",
   "alt": "A boy draws a long arrow and a shorter, careful arrow on a whiteboard while two friends watch."},
  {"type": "page", "title": "Quick review from Grade 7", "pic": "baltimore-skyline",
   "alt": "Tall city buildings lit up in the evening, reflected in harbor water.",
   "text": "A guidebook: The Inner Harbor has a science center, an aquarium and ships you can tour.\n\nA sailor's diary: I have docked here for thirty years. The gulls still wake me before dawn.",
   "ask": {"q": "What does each writer put in front?",
           "choices": ["Things to see; his own life there", "Ships; birds", "The aquarium; the early morning"],
           "answer": "Things to see; his own life there",
           "proof": [["The Inner Harbor has a science center, an aquarium and ships you can tour."],
                     ["I have docked here for thirty years.", "The gulls still wake me before dawn."]],
           "proofAll": True, "partNote": "Yes, that is one writer. Now find what the other puts in front.",
           "review": True,
           "pickHint": "Ships and birds are details. What does each writer care about most?",
           "hint": "Find one line from each writer that shows his focus.",
           "showWhy": "The guidebook puts places to visit in front. The sailor puts his own years there in front. Today: not how a writer shapes it, but whether his case holds up.",
           "kind": "review: two authors' focus (G7)"}},
  {"type": "watch", "pic": "glowing-electric-room-heater",
   "alt": "An electric room heater with its coils glowing orange in a dark room.",
   "text": "Claim, in the shul newsletter: “Our new heater cut the electric bill in half.”\n\nThe gabbai's records: Last January's electric bill was $800. This January's bill was $420.\n\nThe weather report: This January was the warmest in twenty years.",
   "say": "Watch me judge a claim.",
   "demo": [
    {"say": "First, the exact claim: the new heater cut the bill in half.", "mark": "Our new heater cut the electric bill in half."},
    {"say": "Check the evidence: $800 down to $420. That is about half. The numbers are real.", "mark": "Last January's electric bill was $800.|This January's bill was $420."},
    {"say": "Now look for another cause. A warm January needs less heat anyway.", "mark": "This January was the warmest in twenty years."},
    {"say": "Verdict: partly backed. The bill did drop by half, but the weather may explain some of it. To be sure, compare a cold month.", "mark": "This January's bill was $420.|warmest in twenty years."},
    {"say": "Claim, evidence, another cause, verdict. Now judge a real editorial!", "mark": "Our new heater cut the electric bill in half."}]},
  {"type": "page", "title": "The claim", "pic": "w48-g7u1-opener",
   "alt": "A friendly school debate: two boys at small podiums while a teacher judges and classmates watch.",
   "text": CLAIM,
   "ask": {"q": "What exactly is Akiva claiming?",
           "choices": ["Holding the shots back was the right call.",
                       "The vaccine should have come out in 1953.",
                       "Waiting for tests feels cruel to parents."],
           "answer": "Holding the shots back was the right call.",
           "proof": ["I believe it was the most responsible choice the scientists could have made, and that the story of polio proves it.",
                     "I believe the waiting was not cruel at all.", "But after reading more about what happened, I have come to the opposite view."],
           "pickHint": "Eli asks the question, and Akiva grants that waiting feels cruel. What does Akiva himself believe?",
           "hint": "Find where Akiva says what he himself thinks.",
           "showWhy": "Akiva's claim is that the wait was the most responsible choice. Notice the big word: he says the story “proves” it. Now we test that.",
           "slot": "claim", "fill": "waiting was right",
           "kind": "state the exact claim (traps: the question; a point he grants)",
           "twin": {"text": "Mendy wrote: Some say our team lost because of the rain. But I think we lost because we stopped practicing. That is the real reason.",
                    "q": "What is Mendy claiming?",
                    "choices": ["Too little practice cost them the game.", "The rain made them lose.", "They stopped practicing because of the rain."],
                    "answer": "Too little practice cost them the game.",
                    "proof": ["But I think we lost because we stopped practicing.", "That is the real reason."],
                    "hint": "Some say one thing. What does Mendy think?"}}},
  {"type": "page", "title": "Reason 1: the math of risk", "pic": "classic-microscope",
   "alt": "A black and silver microscope on a wooden table.",
   "text": R1,
   "ask": {"q": "What kind of support is his first reason, and does it hold?",
           "choices": ["Sound math, but not a real case yet",
                       "A real event where many children were hurt",
                       "A weak guess with no numbers behind it"],
           "answer": "Sound math, but not a real case yet",
           "proof": ["A mistake that harms one child in ten thousand would harm hundreds of children across the country.",
                     "But when you give a shot to a healthy child, even a tiny risk is multiplied by millions."],
           "pickHint": "Does he tell about something that happened, or work it out step by step? Do the steps follow?",
           "hint": "Find the sentence that works out a number.",
           "showWhy": "The math holds: one in ten thousand, times millions of children, is hundreds. That is sound reasoning. But it is not yet a real event. His next reason gives one.",
           "slot": "reason", "fill": "sound: risk times millions",
           "kind": "reasoning vs. evidence; is it sound",
           "twin": {"text": "If one egg in a hundred has a blood spot, a bakery that uses ten thousand eggs a week will find about a hundred. So every egg must be checked.",
                    "q": "What kind of support is this?",
                    "choices": ["Reasoning with numbers, not a real case", "A real bakery that had a problem", "A rule a rabbi gave the bakery"],
                    "answer": "Reasoning with numbers, not a real case",
                    "proof": ["If one egg in a hundred has a blood spot, a bakery that uses ten thousand eggs a week will find about a hundred."],
                    "hint": "Did something happen, or is it worked out?"}}},
  {"type": "page", "title": "Reason 2: the factory mistake", "pic": "w48-check-source",
   "alt": "A boy compares two open books and a printed page with a magnifying glass while a friend looks on.",
   "text": R2,
   "ask": {"q": "Does the factory mistake prove that rushing in 1953 would have been worse?",
           "choices": ["Partly: the mistake is real, but the 1953 part is a guess.",
                       "Fully: it shows exactly what rushing would have done.",
                       "Not at all: a factory mistake has nothing to do with testing."],
           "answer": "Partly: the mistake is real, but the 1953 part is a guess.",
           "proof": [["Even after the biggest test in history, a mistake in one factory hurt hundreds of children.",
                      "About two hundred people were left with some paralysis, and ten died.",
                      "In April 1955, just days after the vaccine was approved, a problem was found at one of the companies making it."],
                     ["Now imagine how much worse it might have been if the vaccine had been rushed out in 1953, before anyone knew how to make it safely in huge amounts."]],
           "proofAll": True,
           "partNote": "Yes, that is the real event. Now find the part that is only his guess.",
           "pickHint": "One part happened. One part asks you to imagine. Which is which?",
           "hint": "Find a real fact about the mistake. Then find where he asks you to picture something that never happened.",
           "showWhy": "The mistake really happened, and it is about making the vaccine safely, so it is relevant. But no one can know how much worse 1953 would have been: a guess. Notice too: the mistake came after the big test, so testing alone did not stop it.",
           "slot": "weak", "fill": "“how much worse” in 1953",
           "kind": "relevant evidence vs. a guess (proofAll; traps: overstated, irrelevant)",
           "twin": {"text": "Last winter, one bus with bald tires slid into a ditch. So if the camp had used old buses all winter, dozens of crashes would have happened.",
                    "q": "Is the one slide enough to prove dozens of crashes?",
                    "choices": ["No: one real event cannot predict a whole winter.", "Yes: it proves exactly what would happen.", "No: a slide has nothing to do with tires."],
                    "answer": "No: one real event cannot predict a whole winter.",
                    "proof": [["Last winter, one bus with bald tires slid into a ditch."], ["So if the camp had used old buses all winter, dozens of crashes would have happened."]],
                    "proofAll": True, "partNote": "Now find the part that is only a guess.",
                    "hint": "What really happened? What is only imagined?"}}},
  {"type": "page", "title": "Reason 3: trust", "pic": "g7-lit-polio-line",
   "alt": "In a 1954 school hallway, boys in kippot wait in line while a doctor in a white coat gives a boy a shot.",
   "text": R3,
   "ask": {"q": "What evidence backs his point that testing won back parents' trust?",
           "choices": ["Data gathered on a huge number of children",
                       "Parents who were afraid after the mistake",
                       "A promise from the company that made it"],
           "answer": "Data gathered on a huge number of children",
           "proof": ["Scientists could point to the giant field trial, with its careful records from almost two million children.",
                     "They could show that the vaccine itself was safe and that the problem had come from one company's mistakes."],
           "pickHint": "Afraid parents are the problem, not the evidence. What could scientists point to?",
           "hint": "Find the proof he says brought parents back. Is it a feeling or a record?",
           "showWhy": "Records from almost two million children are real, relevant and large. This is his strongest evidence.",
           "slot": "proof", "fill": "records of 2 million children",
           "kind": "find the strongest evidence (traps: the problem; evidence not given)",
           "twin": {"text": "Some parents worried the new lunch was unhealthy. The yeshiva shared the menu and a nurse's report on every meal. Soon, 90 percent of families signed up.",
                    "q": "What evidence won the parents over?",
                    "choices": ["A health expert's check of the food", "The families who signed up", "Parents who worried the lunch was unhealthy"],
                    "answer": "A health expert's check of the food",
                    "proof": ["The yeshiva shared the menu and a nurse's report on every meal."],
                    "hint": "What did the yeshiva show the parents?"}}},
  {"type": "page", "title": "The other side", "pic": "writ-para3-doctor-letter",
   "alt": "A boy with a cast hands a thank-you letter to his doctor.",
   "text": OTHER,
   "ask": {"q": "How does Akiva answer the people who wanted the vaccine sooner?",
           "choices": ["He honors their reason, then shows it points the other way.",
                       "He says they did not really care about children.",
                       "He agrees with them that the wait was a mistake."],
           "answer": "He honors their reason, then shows it points the other way.",
           "proof": ["I just think that love for children is exactly the reason to test carefully, not the reason to skip it.",
                     "Their impatience came from love.",
                     "The people who wanted the vaccine sooner were not foolish."],
           "pickHint": "Does he call them foolish? Read his last sentence: what does he do with their love?",
           "hint": "Find where he turns their reason around.",
           "showWhy": "A fair judge of an argument checks how it treats the other side. Akiva honors their love, then shows that love is a reason to test. That makes his case stronger.",
           "kind": "how the other side is answered (traps: insult, giving in)",
           "twin": {"text": "Some say the trip is too expensive. They are right to worry: money is tight for many families. That is exactly why we found a free museum day.",
                    "q": "How does the writer answer the worry?",
                    "choices": ["He agrees it matters, then shows his plan solves it.", "He says money does not matter.", "He says the worry is wrong."],
                    "answer": "He agrees it matters, then shows his plan solves it.",
                    "proof": ["That is exactly why we found a free museum day.", "They are right to worry: money is tight for many families."],
                    "hint": "Does he say they are wrong? What does he do about it?"}}},
  {"type": "page", "title": "What adds no evidence?", "pic": "w48-beacon-cast",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera, a notebook and a book.",
   "text": END,
   "ask": {"q": "Which line is only someone agreeing with Akiva?",
           "choices": ["Eli's reply when Akiva told him",
                       "The records from almost two million children",
                       "The April 1955 factory mistake"],
           "answer": "Eli's reply when Akiva told him",
           "proof": ["When I told this to Eli, he thought for a moment and then said, “So the waiting was a kind of protection too.”"],
           "pickHint": "A friend nodding along feels good. Does it show anything new about the vaccine?",
           "hint": "Find the line where someone says he agrees.",
           "showWhy": "Eli agreeing is nice, but it is not evidence. A careful judge sets it aside and weighs only what shows something.",
           "kind": "spot what adds no evidence",
           "twin": {"text": "Chaim wrote: The new schedule saves ten minutes a day; the office timed it. My brother says it's great. The office also counted fewer late boys.",
                    "q": "Which line adds no real evidence?",
                    "choices": ["His brother liking it", "The office timing it", "Fewer boys coming late"],
                    "answer": "His brother liking it",
                    "proof": ["My brother says it's great."],
                    "hint": "Which line is only someone's opinion?"}}},
  {"type": "twins"},
  {"type": "because", "pic": "w48-best-evidence",
   "alt": "Two boys sort evidence cards: a folder with a chart on one side, a crumpled flyer on the other.",
   "q": "Your verdict: is Akiva's claim backed? Pick your answer. Then pick the line that proves it best.",
   "answers": [
    {"t": "Partly backed: real records back it, with one guess", "ok": True},
    {"t": "Backed: every line is a proven fact", "why": "His “imagine how much worse” is a guess, not a fact."},
    {"t": "Not backed: it is only his opinion", "why": "Records from almost two million children are real evidence."}],
   "proofs": [
    {"t": "Scientists could point to the giant field trial, with its careful records from almost two million children.", "ok": True, "why": "Real records from a huge trial are strong evidence."},
    {"t": "It is a fair question.", "why": "That is about Eli's question. It is not evidence."},
    {"t": "When I told this to Eli, he thought for a moment and then said, “So the waiting was a kind of protection too.”", "why": "A friend agreeing is not evidence."}]},
  {"type": "solved", "say": "You judged a real argument!", "stamp": "Judged!", "button": "A new case ▶",
   "pic": "w48-close-case", "alt": "A boy finishes a short speech to his class, one hand open, while classmates listen."},
  {"type": "case", "title": "New case: Check three claims", "pic": "core-c45-b4-ch3-microfilm",
   "alt": "Boys of the crew crowd around an old microfilm reader in a library while a father points at the screen.",
   "text": SUMMER,
   "asks": [
    {"q": "Claim to check: “Polio always crippled the people who caught it.” What does the article show?",
     "choices": ["Not backed: most cases passed without anyone noticing.", "Backed: it attacked the nerves in the spine.", "Backed: two brothers could catch it."],
     "answer": "Not backed: most cases passed without anyone noticing.",
     "proof": ["Most people who caught it never knew they had it.", "Some felt sick for a few days, with a fever and an upset stomach, and then got better.", "But in a small number of cases, the virus attacked the nerves in the spine that tell the muscles to move.", "One might have a mild fever, while the other might never walk again."],
     "pickHint": "Watch the big word “always.” Does the article say it happened to everyone?",
     "hint": "Find what happened in most cases.",
     "showWhy": "Only a small number were paralyzed. Most never knew they had it. One word, “always,” makes the claim false.",
     "slot": "always", "label": "Always crippled?", "icon": "when", "kind": "check a claim with a big word"},
    {"q": "Claim to check: “Doctors could tell which children polio would hurt.” Verdict?",
     "choices": ["Not backed: the article says the opposite.", "Backed: doctors knew the virus hit the spine.", "Partly backed: they could tell for brothers."],
     "answer": "Not backed: the article says the opposite.",
     "proof": ["Doctors could not predict who would be hurt.", "One might have a mild fever, while the other might never walk again."],
     "pickHint": "Knowing how polio hurts is not knowing whom it will hurt. Read the sentence about doctors.",
     "hint": "Find what the article says doctors could or could not do.",
     "showWhy": "The article says doctors could not predict it. The brothers show why: same virus, very different results.",
     "slot": "doctors", "label": "Doctors knew?", "icon": "who", "kind": "claim the source contradicts"},
    {"q": "Claim to check: “In 1916, most people polio struck were young children.” Is it backed?",
     "choices": ["Backed: most of the victims were small kids.", "Not backed: the article gives no ages.", "Partly: only for families who fled."],
     "answer": "Backed: most of the victims were small kids.",
     "proof": ["Most of them were young children."],
     "pickHint": "Read the 1916 part to the end. Does it name an age group?",
     "hint": "Find the line that says which age group was hit.",
     "showWhy": "The article says most of them were young children. That backs the claim.",
     "slot": "kids", "label": "1916:", "icon": "glass", "kind": "claim the source backs"}]},
  {"type": "check", "title": "A new claim, three sources. You do it alone!", "unseen": True,
   "pic": "core-math-ops0401-today", "picAfter": True,
   "alt": "Two boys point at chumashim standing in neat rows on a long bookshelf.",
   "text": READ,
   "asks": [
    {"q": "Do the numbers support it all the way?",
     "choices": ["No: most improved, but a fifth did not.", "Yes: 96 out of 120 is close enough.", "No: hardly anyone improved."],
     "answer": "No: most improved, but a fifth did not.",
     "proof": ["The other 24 scored the same or lower.", "In May, 96 of them scored higher."],
     "slot": "nums", "label": "Numbers:", "icon": "glass"},
    {"q": "Which piece of evidence is weakest?",
     "choices": ["One parent's words about his child", "Scores from 120 students, twice", "A count of who did worse"],
     "answer": "One parent's words about his child",
     "proof": ["One father wrote, “My son reads at the Shabbos table now.”"],
     "slot": "weak", "label": "Weakest:", "icon": "when"},
    {"q": "What other cause might explain the gains?",
     "choices": ["A second change made that same year", "Pictures in the program's books", "Families reading on Shabbos"],
     "answer": "A second change made that same year",
     "proof": ["This year, the yeshiva also opened a new library, and boys borrowed twice as many books."],
     "slot": "cause", "label": "Other cause:", "icon": "who"}]},
  {"type": "done", "say": "You can judge whether a claim really holds up!",
   "pic": "w48-glue-words", "alt": "A boy links paper notes on a corkboard with red string while a friend points to one link."}
 ],
 "nextDay": {
  "title": "Tomorrow's claim", "unseen": True, "pic": "runner-on-track", "picAfter": True,
  "alt": "A man running fast in his lane on a red running track, with empty stands behind him.",
  "text": ZOOM,
  "asks": [
   {"q": "Is the champion's habit good proof?",
    "choices": ["No: one winner who drinks it does not show it helped.", "Yes: he won, so it works.", "Yes: he has it daily, so it must help."],
    "answer": "No: one winner who drinks it does not show it helped.",
    "proof": ["Star runner Avi Klein drinks ZoomUp every day, and he won the city race."],
    "slot": "fan", "label": "The champion:", "icon": "who"},
   {"q": "What did the trial find?",
    "choices": ["No real gain over plain water", "A big jump in speed", "That water slows you down"],
    "answer": "No real gain over plain water",
    "proof": ["Their times were almost the same."],
    "slot": "study", "label": "The study:", "icon": "glass"}]
 },
 "pictures": {
  "note": "Every screen has a picture, all from the school art library: a 1954 polio-shot line (hook, trust), a microscope (risk), the Beacon boys (debate, sources, evidence cards, speech, cast, red string, careful arrows), a heater (watch), the Inner Harbor at night (review), a boy thanking his doctor (the other side), an old microfilm reader (the article), a bookshelf (check, shown after he answers) and a runner (tomorrow, shown after he answers). Nothing to order.",
  "orders": []
 },
 "credits": [
  "Test First and The Summer Fear: Tashbar original library texts C68.POL.05 and C68.POL.01 (the polio set).",
  "The review, heater, twins, reading-program and ZoomUp texts: written for this lesson (source: original). ZoomUp and Avi Klein are made up.",
  "Pictures: Tashbar art library (made for Tashbar Baltimore with an AI image tool, owned by the school; photos under the Pixabay Content License or public domain)."
 ],
 "reviewGame": {"decision": "skill pack", "why": "Sorting short evidence lines into real, only a guess or not evidence, and giving a verdict, gets quick with many short claims."},
 "gates": {'g1_skill': 5, 'g2_learningNotInstructions': 5, 'g3_understandsRightAway': 4, 'g4_clearWords': 4, 'g5_noConfusion': 4, 'g6_flow': 5, 'g7_realTeaching': 5, 'g8_fairContent': 4, 'g9_graphics': 4, 'g10_interesting': 4, 'g11_connection': 5, 'g12_independentProof': 5, 'scoredBy': 'fresh reviewer (re-check)', 'scoredVersion': 1, 'date': '2026-12-14', 'firstScoring': {'scoredBy': 'fresh reviewer', 'scores': '4,4,4,4,3,4,4,2,3,4,4,4', 'why': "A true proof sentence was missing (case: 'a small number of cases'), and the trust page reworded the source so the 1954 trial seemed to explain a 1955 factory problem. Also off-text twin choices and a yes/no question with a muddy key."}, 'notes': {}, 'wrongAnswers': [], 'mustFix': [], 'fixedAfterScoring': ["Trust page: 'They could show that the vaccine itself was safe...', as in the source; proof updated.", "Case: missing proof sentences added; 'New York City was hit the hardest.' restored, so 'fled the city' makes sense.", 'Reason 2 key and choices say Partly / Fully / Not at all; showWhy adds that the mistake came after the big test.', "'What adds no evidence?' asks which line is only someone agreeing; the wrong choices are real evidence.", "Off-text twin choices replaced; the cut words 'and the virus spread to some of their families' restored; the hook no longer states Eli's view as fact; hints teach the move instead of giving the opening words; Watch me is an electric bill, to match the heater picture.", "After the re-check: the verdict uses backed / partly backed / not backed; 'I think that is right.' left out of the agreeing proof; the 1916 claim says 'most people polio struck were young children'.", 'Not done: the review page keeps its picture (it does not show the answer, and the HoS wants no empty picture boxes).']}
}
json.dump(L, open(RR + '/lessons/T-0043.json', 'w'), ensure_ascii=False, indent=1)
print('ok')
