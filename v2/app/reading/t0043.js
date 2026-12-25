/* v2/app/reading/t0043.js: Reading Grade 8, Review Room T-0043 (version 3) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0043.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0043.L08', game: { game: 'word-tower', skill: 'RDG.RR0043.L08' } }, {
 "id": "rd-t0043",
 "rr": "T-0043",
 "version": 3,
 "skill": "I can judge an argument: does the reasoning work, is the evidence real and enough, what is only a guess, and what verdict is fair.",
 "builds": [
  "G7 T-0042 Side by Side (how two authors shape one topic)",
  "G6 T-0041 Claim Spotter (claim, reasons, evidence, backed or not)",
  "READ.COMP.L09.03 Fact Checker"
 ],
 "grade": "8",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/g7-lit-polio-line.webp",
   "alt": "In a 1954 school hallway, boys in kippot wait in line while a doctor in a white coat gives a boy a shot.",
   "title": "Test First",
   "say": "Jonas Salk had a polio vaccine in 1953, but children waited almost two more years. Akiva Feldman says waiting was right. Is his case strong? Today you are the judge.",
   "button": "Read the case"
  },
  {
   "type": "tip",
   "say": "How to judge an argument",
   "rows": [
    {
     "slot": "what",
     "say": "Claim: what exactly is he saying? Watch for big words like all, every and proves."
    },
    {
     "slot": "glass",
     "say": "Evidence: is it real (records, numbers, events)? Is it about this claim? Is there enough?"
    },
    {
     "slot": "who",
     "say": "Reasoning: do the steps follow? Or is a guess dressed up as a fact?"
    },
    {
     "slot": "when",
     "say": "Verdict: backed, partly backed or not backed. Could something else explain it?"
    }
   ],
   "button": "Show me",
   "pic": "/pics/w48-qualify-claim.webp",
   "alt": "A boy draws a long arrow and a shorter, careful arrow on a whiteboard while two friends watch."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 7",
   "pic": "/pics/baltimore-skyline.webp",
   "alt": "Tall city buildings lit up in the evening, reflected in harbor water.",
   "text": "A guidebook: The Inner Harbor has a science center, an aquarium and ships you can tour.\n\nA sailor's diary: I have docked here for thirty years. The gulls still wake me before dawn.",
   "ask": {
    "q": "What does each writer put in front?",
    "choices": [
     "Things to see; his own life there",
     "Ships; birds",
     "The aquarium; the early morning"
    ],
    "answer": "Things to see; his own life there",
    "proof": [
     [
      "The Inner Harbor has a science center, an aquarium and ships you can tour."
     ],
     [
      "I have docked here for thirty years.",
      "The gulls still wake me before dawn."
     ]
    ],
    "proofAll": true,
    "partNote": "Yes, that is one writer. Now find what the other puts in front.",
    "review": true,
    "pickHint": "Ships and birds are details. What does each writer care about most?",
    "hint": "Find one line from each writer that shows his focus.",
    "showWhy": "The guidebook puts places to visit in front. The sailor puts his own years there in front. Today: not how a writer shapes it, but whether his case holds up.",
    "kind": "review: two authors' focus (G7)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/glowing-electric-room-heater.webp",
   "alt": "An electric room heater with its coils glowing orange in a dark room.",
   "text": "Claim, in the shul newsletter: “Our new heater cut the electric bill in half.”\n\nThe gabbai's records: Last January's electric bill was $800. This January's bill was $420.\n\nThe weather report: This January was the warmest in twenty years.",
   "say": "Watch me judge a claim.",
   "demo": [
    {
     "say": "First, the exact claim: the new heater cut the bill in half.",
     "mark": "Our new heater cut the electric bill in half."
    },
    {
     "say": "Check the evidence: $800 down to $420. That is about half. The numbers are real.",
     "mark": "Last January's electric bill was $800.|This January's bill was $420."
    },
    {
     "say": "Now look for another cause. A warm January needs less heat anyway.",
     "mark": "This January was the warmest in twenty years."
    },
    {
     "say": "Verdict: partly backed. The bill did drop by half, but the weather may explain some of it. To be sure, compare a cold month.",
     "mark": "This January's bill was $420.|warmest in twenty years."
    },
    {
     "say": "Claim, evidence, another cause, verdict. Now judge a real editorial!",
     "mark": "Our new heater cut the electric bill in half."
    }
   ]
  },
  {
   "type": "page",
   "title": "The claim",
   "pic": "/pics/w48-g7u1-opener.webp",
   "alt": "A friendly school debate: two boys at small podiums while a teacher judges and classmates watch.",
   "text": "From The Beacon, opinion page. By Akiva Feldman, editor.\n\nLast week, our class finished reading about the race to defeat polio. Eli asked a question that stuck with me. “If Jonas Salk's vaccine was ready in 1953,” he said, “why did they make children wait almost two more years? Every summer they waited, thousands more got sick.”\n\nIt is a fair question. When you know that a child somewhere is about to catch a terrible disease, waiting for more tests feels cruel.\n\nBut after reading more about what happened, I have come to the opposite view. I believe the waiting was not cruel at all. I believe it was the most responsible choice the scientists could have made, and that the story of polio proves it.",
   "ask": {
    "q": "What exactly is Akiva claiming?",
    "choices": [
     "Holding the shots back was right.",
     "The vaccine should have come out in 1953.",
     "Waiting for tests feels cruel to parents."
    ],
    "answer": "Holding the shots back was right.",
    "proof": [
     "I believe it was the most responsible choice the scientists could have made, and that the story of polio proves it.",
     "I believe the waiting was not cruel at all."
    ],
    "pickHint": "Eli asks the question, and Akiva grants that waiting feels cruel. What does Akiva himself believe?",
    "hint": "Find where Akiva says what he himself thinks.",
    "showWhy": "Akiva's claim is that the wait was the most responsible choice. Notice the big word: he says the story “proves” it. Now we test that.",
    "slot": "claim",
    "fill": "waiting was right",
    "kind": "state the exact claim (traps: the question; a point he grants)",
    "twin": {
     "text": "Mendy wrote: Some say our team lost because of the rain. But I think we lost because we stopped practicing. That is the real reason.",
     "q": "What is Mendy claiming?",
     "choices": [
      "Too little practice cost them the game.",
      "The rain made them lose.",
      "They stopped practicing because of the rain."
     ],
     "answer": "Too little practice cost them the game.",
     "proof": [
      "But I think we lost because we stopped practicing."
     ],
     "hint": "Some say one thing. What does Mendy think?",
     "pic": "/pics/read-lit-cheering-the-winners.webp",
     "alt": "A boy in a red jersey claps for the cheering team in blue while his own teammates look down"
    }
   }
  },
  {
   "type": "page",
   "title": "Reason 1: the math of risk",
   "pic": "/pics/classic-microscope.webp",
   "alt": "A black and silver microscope on a wooden table.",
   "text": "Here is my first reason. A vaccine is not given to a few sick people. It is given to millions of healthy children. If a medicine for a sick patient has a small risk, the patient may decide it is worth it. But when you give a shot to a healthy child, even a tiny risk is multiplied by millions. A mistake that harms one child in ten thousand would harm hundreds of children across the country. Doctors have to be far more certain about a vaccine than about almost any other medicine.",
   "ask": {
    "q": "What kind of support is his first reason, and does it hold?",
    "choices": [
     "Math that works, but not a real event yet",
     "A real event where many children were hurt",
     "A weak guess with no numbers behind it"
    ],
    "answer": "Math that works, but not a real event yet",
    "proof": [
     "A mistake that harms one child in ten thousand would harm hundreds of children across the country.",
     "But when you give a shot to a healthy child, even a tiny risk is multiplied by millions."
    ],
    "pickHint": "Does he tell about something that happened, or work it out step by step? Do the steps follow?",
    "hint": "Find the sentence that works out a number.",
    "showWhy": "One in ten thousand, times millions of children, is hundreds. The math works. But it is not yet a real event. His next reason gives one.",
    "slot": "reason",
    "fill": "works: risk times millions",
    "kind": "reasoning vs. evidence; is it sound",
    "twin": {
     "text": "If one egg in a hundred has a blood spot, a bakery that uses ten thousand eggs a week will find about a hundred. So every egg must be checked.",
     "q": "What kind of support is this?",
     "choices": [
      "Reasoning with numbers, not a real case",
      "A real bakery that had a problem",
      "A count of spots the bakery found"
     ],
     "answer": "Reasoning with numbers, not a real case",
     "proof": [
      "If one egg in a hundred has a blood spot, a bakery that uses ten thousand eggs a week will find about a hundred."
     ],
     "hint": "Did something happen, or is it worked out?"
    }
   }
  },
  {
   "type": "page",
   "title": "Reason 2: the factory mistake",
   "pic": "/pics/w48-check-source.webp",
   "alt": "A boy compares two open books and a printed page with a magnifying glass while a friend looks on.",
   "text": "My second reason is what happened when something did go wrong. In April 1955, just days after the vaccine was approved, a problem was found at one of the companies making it. Some of its batches had not been treated properly, and the virus in them had not been fully killed. Thousands of children who received those batches became sick, and the virus spread to some of their families. About two hundred people were left with some paralysis, and ten died.\n\nThink about that. Even after the biggest test in history, a mistake in one factory hurt hundreds of children. Now imagine how much worse it might have been if the vaccine had been rushed out in 1953, before anyone knew how to make it safely in huge amounts.",
   "ask": {
    "q": "Does the factory mistake prove that rushing in 1953 would have been worse?",
    "choices": [
     "Partly: the event is real, but the “worse” part is a guess.",
     "Fully: it shows exactly what rushing would have done.",
     "Not at all: a factory mistake has nothing to do with testing."
    ],
    "answer": "Partly: the event is real, but the “worse” part is a guess.",
    "proof": [
     [
      "Even after the biggest test in history, a mistake in one factory hurt hundreds of children.",
      "About two hundred people were left with some paralysis, and ten died.",
      "In April 1955, just days after the vaccine was approved, a problem was found at one of the companies making it.",
      "Some of its batches had not been treated properly, and the virus in them had not been fully killed.",
      "Thousands of children who received those batches became sick, and the virus spread to some of their families."
     ],
     [
      "Now imagine how much worse it might have been if the vaccine had been rushed out in 1953, before anyone knew how to make it safely in huge amounts."
     ]
    ],
    "proofAll": true,
    "partNote": "Yes, that is the real event. Now find the part that is only his guess.",
    "pickHint": "One part happened. One part asks you to imagine. Which is which?",
    "hint": "Find a real fact about the mistake. Then find where he asks you to picture something that never happened.",
    "showWhy": "The mistake is real and about making the vaccine safely, so it counts. How much worse 1953 would have been is a guess. And the test did not stop it.",
    "slot": "weak",
    "fill": "“how much worse” in 1953",
    "kind": "relevant evidence vs. a guess (proofAll; traps: overstated, irrelevant)",
    "twin": {
     "text": "Last winter, one bus with bald tires slid into a ditch. So if the camp had used old buses all winter, dozens of crashes would have happened.",
     "q": "Is the one slide enough to prove dozens of crashes?",
     "choices": [
      "No: one real event cannot predict a whole winter.",
      "Yes: it proves exactly what would happen.",
      "No: a slide has nothing to do with tires."
     ],
     "answer": "No: one real event cannot predict a whole winter.",
     "proof": [
      [
       "Last winter, one bus with bald tires slid into a ditch."
      ],
      [
       "So if the camp had used old buses all winter, dozens of crashes would have happened."
      ]
     ],
     "proofAll": true,
     "partNote": "Now find the part that is only a guess.",
     "hint": "What really happened? What is only imagined?",
     "pic": "/pics/row-of-yellow-buses.webp",
     "alt": "A long row of yellow buses parked under trees"
    }
   }
  },
  {
   "type": "page",
   "title": "Reason 3: trust",
   "pic": "/pics/g7-lit-polio-line.webp",
   "alt": "In a 1954 school hallway, boys in kippot wait in line while a doctor in a white coat gives a boy a shot.",
   "text": "My third reason is trust. A vaccine only works if people agree to take it. After the factory mistake, many parents were afraid. What brought them back? The evidence. Scientists could point to the giant field trial, with its careful records from almost two million children. They could show that the vaccine itself was safe and that the problem had come from one company's mistakes. New rules were written so that every batch would be tested before it left the factory. Within two years, cases of polio in America dropped by more than three quarters.",
   "ask": {
    "q": "What evidence backs his point that testing won back parents' trust?",
    "choices": [
     "Data from a huge number of children",
     "Parents who were afraid after the mistake",
     "A promise from the company that made it"
    ],
    "answer": "Data from a huge number of children",
    "proof": [
     "Scientists could point to the giant field trial, with its careful records from almost two million children."
    ],
    "pickHint": "Afraid parents are the problem, not the evidence. What could scientists point to?",
    "hint": "Find the proof he says brought parents back. Is it a feeling or a record?",
    "showWhy": "Records from almost two million children are real, relevant and large. This is his strongest evidence.",
    "slot": "proof",
    "fill": "records of 2 million children",
    "kind": "find the strongest evidence (traps: the problem; evidence not given)",
    "twin": {
     "text": "Some parents worried the new lunch was unhealthy. The yeshiva shared the menu and a nurse's report on every meal. Soon, 90 percent of families signed up.",
     "q": "What evidence won the parents over?",
     "choices": [
      "A health expert's check of the food",
      "The families who signed up",
      "Parents who worried the lunch was unhealthy"
     ],
     "answer": "A health expert's check of the food",
     "proof": [
      "The yeshiva shared the menu and a nurse's report on every meal."
     ],
     "hint": "What did the yeshiva show the parents?"
    }
   }
  },
  {
   "type": "page",
   "title": "The other side",
   "pic": "/pics/writ-para3-doctor-letter.webp",
   "alt": "A boy with a cast hands a thank-you letter to his doctor.",
   "text": "I want to be fair to the other side. The people who wanted the vaccine sooner were not foolish. They had seen what polio did. Some of them had children in leg braces or in iron lungs. Their impatience came from love. I just think that love for children is exactly the reason to test carefully, not the reason to skip it.",
   "ask": {
    "q": "How does Akiva answer the people who wanted the vaccine sooner?",
    "choices": [
     "He honors their reason, then turns it around.",
     "He says they did not really care about children.",
     "He agrees with them that the wait was a mistake."
    ],
    "answer": "He honors their reason, then turns it around.",
    "proof": [
     "I just think that love for children is exactly the reason to test carefully, not the reason to skip it."
    ],
    "pickHint": "Does he call them foolish? Read his last sentence: what does he do with their love?",
    "hint": "Find where he turns their reason around.",
    "showWhy": "A fair judge of an argument checks how it treats the other side. Akiva honors their love, then shows that love is a reason to test. That makes his case stronger.",
    "kind": "how the other side is answered (traps: insult, giving in)",
    "twin": {
     "text": "Some say the trip is too expensive. They are right to worry: money is tight for many families. That is exactly why we found a free museum day.",
     "q": "How does the writer answer the worry?",
     "choices": [
      "He agrees it matters, then shows his plan solves it.",
      "He says money does not matter.",
      "He agrees, so the trip should be called off."
     ],
     "answer": "He agrees it matters, then shows his plan solves it.",
     "proof": [
      "That is exactly why we found a free museum day."
     ],
     "hint": "Does he say they are wrong? What does he do about it?"
    }
   }
  },
  {
   "type": "page",
   "title": "What adds no evidence?",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera, a notebook and a book.",
   "text": "When I told this to Eli, he thought for a moment and then said, “So the waiting was a kind of protection too.” I think that is right.\n\nRabbi Rosen once told our class that a wise person thinks about where his actions will lead before he takes them. The polio scientists did that. They felt the pressure of every summer that passed, and they still insisted on proof.",
   "ask": {
    "q": "Which line is only someone agreeing with Akiva?",
    "choices": [
     "Eli's reply when Akiva told him",
     "What Rabbi Rosen once told the class",
     "The scientists still insisting on proof"
    ],
    "answer": "Eli's reply when Akiva told him",
    "proof": [
     "When I told this to Eli, he thought for a moment and then said, “So the waiting was a kind of protection too.”"
    ],
    "pickHint": "A friend nodding along feels good. Does it show anything new about the vaccine?",
    "hint": "Find the line where someone says he agrees.",
    "showWhy": "Eli agreeing is nice, but it is not evidence. A careful judge sets it aside and weighs only what shows something.",
    "kind": "spot what adds no evidence",
    "twin": {
     "text": "Chaim wrote: The new schedule saves ten minutes a day; the office timed it. My brother says it's great. The office also counted fewer late boys.",
     "q": "Which line adds no real evidence?",
     "choices": [
      "His brother liking it",
      "The office timing it",
      "Fewer boys coming late"
     ],
     "answer": "His brother liking it",
     "proof": [
      "My brother says it's great."
     ],
     "hint": "Which line is only someone's opinion?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/w48-best-evidence.webp",
   "alt": "Two boys sort evidence cards: a folder with a chart on one side, a crumpled flyer on the other.",
   "q": "Your verdict: is Akiva's claim backed? Pick your answer. Then pick the line that proves it best.",
   "answers": [
    {
     "t": "Partly backed: real records back it, with one guess",
     "ok": true
    },
    {
     "t": "Backed: every line is a proven fact",
     "why": "His “imagine how much worse” is a guess, not a fact."
    },
    {
     "t": "Not backed: it is only his opinion",
     "why": "Records from almost two million children are real evidence."
    }
   ],
   "proofs": [
    {
     "t": "Scientists could point to the giant field trial, with its careful records from almost two million children.",
     "ok": true,
     "why": "Real records from a huge trial are strong evidence."
    },
    {
     "t": "It is a fair question.",
     "why": "That is about Eli's question. It is not evidence."
    },
    {
     "t": "When I told this to Eli, he thought for a moment and then said, “So the waiting was a kind of protection too.”",
     "why": "A friend agreeing is not evidence."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You judged a real argument!",
   "stamp": "Judged!",
   "button": "A new case ▶",
   "pic": "/pics/w48-close-case.webp",
   "alt": "A boy finishes a short speech to his class, one hand open, while classmates listen."
  },
  {
   "type": "case",
   "title": "New case: Check three claims",
   "pic": "/pics/core-c45-b4-ch3-microfilm.webp",
   "alt": "Boys of the crew crowd around an old microfilm reader in a library while a father points at the screen.",
   "text": "From “The Summer Fear: What Polio Did,” an article.\n\nPolio is caused by a tiny germ, a virus, that spreads from person to person. Most people who caught it never knew they had it. Some felt sick for a few days, with a fever and an upset stomach, and then got better. But in a small number of cases, the virus attacked the nerves in the spine that tell the muscles to move.\n\nDoctors could not predict who would be hurt. Two brothers could catch the virus in the same week. One might have a mild fever, while the other might never walk again.\n\nIn 1916, a terrible epidemic struck the northeastern United States. New York City was hit the hardest. Across the whole country, about 27,000 people became sick, and about 6,000 died. Most of them were young children. Families who could afford it fled the city.",
   "asks": [
    {
     "q": "Claim to check: “Polio always crippled the people who caught it.” What does the article show?",
     "choices": [
      "Not backed: only a few ended up paralyzed.",
      "Backed: it attacked the nerves in the spine.",
      "Partly backed: two brothers could catch it."
     ],
     "answer": "Not backed: only a few ended up paralyzed.",
     "proof": [
      "Most people who caught it never knew they had it.",
      "Some felt sick for a few days, with a fever and an upset stomach, and then got better.",
      "But in a small number of cases, the virus attacked the nerves in the spine that tell the muscles to move.",
      "One might have a mild fever, while the other might never walk again."
     ],
     "pickHint": "Watch the big word “always.” Does the article say it happened to everyone?",
     "hint": "Find what happened in most cases.",
     "showWhy": "Only a small number were paralyzed. Most never knew they had it. One word, “always,” makes the claim false.",
     "slot": "always",
     "label": "Always crippled?",
     "icon": "when",
     "kind": "check a claim with a big word",
     "twin": {
      "text": "From an article about lightning: Lightning strikes the earth about 100 times every second. Most people who are struck by lightning live through it. Many have burns or trouble hearing for a while, and then they heal. A small number are hurt for the rest of their lives.",
      "q": "Claim to check: “A lightning strike always kills.” What does the article show?",
      "choices": [
       "Backed: lightning hits about 100 times a second.",
       "Not backed: most who are hit survive it.",
       "Partly backed: some are hurt for life."
      ],
      "answer": "Not backed: most who are hit survive it.",
      "proof": [
       "Most people who are struck by lightning live through it.",
       "Many have burns or trouble hearing for a while, and then they heal."
      ],
      "hint": "Watch the big word “always.” Does the article say that everyone dies?",
      "pic": "/pics/lightning.webp",
      "alt": "Bright lightning bolts flashing from a dark cloud at night"
     }
    },
    {
     "q": "Claim to check: “Doctors could tell which children polio would hurt.” Verdict?",
     "choices": [
      "Not backed: the article says the opposite.",
      "Backed: doctors knew the virus hit the spine.",
      "Partly backed: they could tell for brothers."
     ],
     "answer": "Not backed: the article says the opposite.",
     "proof": [
      "Doctors could not predict who would be hurt.",
      "One might have a mild fever, while the other might never walk again."
     ],
     "pickHint": "Knowing how polio hurts is not knowing whom it will hurt. Read the sentence about doctors.",
     "hint": "Find what the article says doctors could or could not do.",
     "showWhy": "The article says doctors could not predict it. The brothers show why: same virus, very different results.",
     "slot": "doctors",
     "label": "Doctors knew?",
     "icon": "who",
     "kind": "claim the source contradicts",
     "twin": {
      "text": "From an article about storms: Weather experts watch the sky with radar and satellites. They can say when a tornado may form in an area. But they cannot say which street it will hit. Two houses on one block can stand side by side. One may lose its roof, while the other loses only a few leaves.",
      "q": "Claim to check: “Experts know which houses a tornado will hit.” Verdict?",
      "choices": [
       "Backed: they watch the sky with radar.",
       "Partly backed: they can tell for one block.",
       "Not backed: the article says they cannot."
      ],
      "answer": "Not backed: the article says they cannot.",
      "proof": [
       "But they cannot say which street it will hit.",
       "One may lose its roof, while the other loses only a few leaves."
      ],
      "hint": "Knowing a storm may come is not knowing where it lands. Read what the experts cannot do.",
      "pic": "/pics/storm-clouds-over-america-from-space.webp",
      "alt": "Satellite photo of North America with a big curl of storm clouds over the middle of the country"
     }
    },
    {
     "q": "Claim to check: “In 1916, most people polio struck were young children.” Is it backed?",
     "choices": [
      "Backed: the article names the age group.",
      "Not backed: the article never gives any ages.",
      "Partly: only for families who fled."
     ],
     "answer": "Backed: the article names the age group.",
     "proof": [
      "Most of them were young children."
     ],
     "pickHint": "Read the 1916 part to the end. Does it name an age group?",
     "hint": "Find the line that says which age group was hit.",
     "showWhy": "The article says most of them were young children. That backs the claim.",
     "slot": "kids",
     "label": "1916:",
     "icon": "glass",
     "kind": "claim the source backs",
     "twin": {
      "text": "From an article about a flood: In 1972, a great storm brought floods to Maryland. Rivers rose higher than anyone had seen. Many roads and bridges were washed away. Most of the damage was to homes near the water. Families who lived up on hills were mostly safe.",
      "q": "Claim to check: “In 1972, homes near the water took most of the damage.” Is it backed?",
      "choices": [
       "Not backed: the article gives no places.",
       "Backed: the article says just that.",
       "Partly: only for families on hills."
      ],
      "answer": "Backed: the article says just that.",
      "proof": [
       "Most of the damage was to homes near the water."
      ],
      "hint": "Read the 1972 part to the end. Where did the worst damage happen?",
      "pic": "/pics/game-river-open-2.webp",
      "alt": "A brown flooded river at dawn with floating branches and a red and white buoy washed loose, a harbour town behind."
     }
    }
   ]
  },
  {
   "type": "check",
   "title": "A new claim, three sources. You do it alone!",
   "unseen": true,
   "pic": "/pics/core-math-ops0401-today.webp",
   "picAfter": true,
   "alt": "Two boys point at chumashim standing in neat rows on a long bookshelf.",
   "text": "A statement in the yeshiva newsletter: “Our new reading program made every boy a better reader.”\n\nFirst, the yeshiva's test results: In September and again in May, 120 boys took the same reading test. In May, 96 of them scored higher. The other 24 scored the same or lower.\n\nSecond, the company's flyer: Boys love our colorful books! One father wrote, “My son reads at the Shabbos table now.”\n\nThird, the menahel's note: This year, the yeshiva also opened a new library, and boys borrowed twice as many books.",
   "asks": [
    {
     "q": "Do the numbers support it all the way?",
     "choices": [
      "No: most improved, but a fifth did not.",
      "Yes: 96 out of 120 is close enough to all.",
      "No: hardly anyone improved."
     ],
     "answer": "No: most improved, but a fifth did not.",
     "proof": [
      "The other 24 scored the same or lower.",
      "In May, 96 of them scored higher."
     ],
     "slot": "nums",
     "label": "Numbers:",
     "icon": "glass"
    },
    {
     "q": "Which piece of evidence is weakest?",
     "choices": [
      "One parent's words about his child",
      "Scores from 120 students, twice",
      "A count of who did worse"
     ],
     "answer": "One parent's words about his child",
     "proof": [
      "One father wrote, “My son reads at the Shabbos table now.”"
     ],
     "slot": "weak",
     "label": "Weakest:",
     "icon": "when"
    },
    {
     "q": "What other cause might explain the gains?",
     "choices": [
      "A second change made that same year",
      "Pictures in the program's books",
      "Families reading on Shabbos"
     ],
     "answer": "A second change made that same year",
     "proof": [
      "This year, the yeshiva also opened a new library, and boys borrowed twice as many books."
     ],
     "slot": "cause",
     "label": "Other cause:",
     "icon": "who"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can judge whether a claim really holds up!",
   "pic": "/pics/w48-glue-words.webp",
   "alt": "A boy links paper notes on a corkboard with red string while a friend points to one link."
  }
 ],
 "next": [
  {
   "text": "A poster: “Drinking ZoomUp makes you run faster.”\n\nA small study: Twelve runners drank ZoomUp and ran a mile. The next week, they drank water and ran again. Their times were almost the same.\n\nAn ad: Star runner Avi Klein drinks ZoomUp every day, and he won the city race.",
   "pic": "/pics/runner-on-track.webp",
   "alt": "A man running fast in his lane on a red running track, with empty stands behind him.",
   "asks": [
    {
     "q": "Is the champion's habit good proof?",
     "choices": [
      "No: one winner does not show the drink helped.",
      "Yes: he won, so it works.",
      "No: the ad does not say how fast he ran."
     ],
     "answer": "No: one winner does not show the drink helped.",
     "proof": [
      "Star runner Avi Klein drinks ZoomUp every day, and he won the city race."
     ],
     "slot": "fan",
     "label": "The champion:",
     "icon": "who"
    },
    {
     "q": "What did the trial find?",
     "choices": [
      "No real gain over plain water",
      "A big jump in speed for every runner",
      "That water slows you down"
     ],
     "answer": "No real gain over plain water",
     "proof": [
      "Their times were almost the same."
     ],
     "slot": "study",
     "label": "The study:",
     "icon": "glass"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0036",
   "text": "# From Barter to Coins\n\nImagine you have a basket of apples and you need a pair of shoes. Long ago, before money, you would have to find a shoemaker who wanted apples. If the shoemaker wanted wool instead, you were stuck. Trading one thing straight for another is called barter, and for thousands of years it was how people got what they needed.\n\n# How a Bank Lends\n\nWhen a family puts money in a bank, where does the money go? Many people picture a giant vault, with every family's dollars stacked on their own shelf. That picture is wrong. Most of the money in a bank is not sitting in the bank at all. It has been lent to other people.",
   "pic": "/pics/apple-barrels-orchard.webp",
   "alt": "Wooden barrels full of red apples in an apple orchard.",
   "ask": {
    "q": "How does From Barter to Coins begin?",
    "choices": [
     "It gives the date the first coins were made.",
     "It puts you inside a problem from the past.",
     "It gives the long history of banks and loans."
    ],
    "answer": "It puts you inside a problem from the past.",
    "proof": [
     "Imagine you have a basket of apples and you need a pair of shoes.",
     "Long ago, before money, you would have to find a shoemaker who wanted apples."
    ],
    "pickHint": "Who is the you in the first sentence? Where does the author send you?",
    "hint": "Who is the reader asked to be, and when?",
    "showWhy": "It begins: Imagine you. You stand with apples, needing shoes, long ago. The problem of barter becomes your problem.",
    "slot": "t1",
    "label": "Text 1:",
    "icon": "where",
    "kind": "how an opening is built (trap: the other text's build)",
    "twin": {
     "text": "Picture yourself in a cold castle, a thousand years ago. There is no heater. The only warmth comes from one smoky fire.",
     "q": "How does this text begin?",
     "choices": [
      "It puts you inside a scene from the past.",
      "It asks a question and answers it.",
      "It describes the smoky fire first, before anything else."
     ],
     "answer": "It puts you inside a scene from the past.",
     "proof": [
      "Picture yourself in a cold castle, a thousand years ago."
     ],
     "hint": "Who does the first sentence talk to? Where does it send him?"
    }
   }
  },
  {
   "from": "T-0029",
   "text": "Yaakov hid the birthday present, a new pair of tefillin straps, in the hall closet behind the winter coats. He told no one, not even his little brother.\n\nThat evening his father came home shivering. \"Freezing out there,\" he said. \"I'd better find my heavy coat.\" He opened the hall closet.\n\nFrom the kitchen, Yaakov heard the hinge creak, dropped his fork, and ran. He threw himself in front of the coats. \"Wait! Tatty! I'll get it for you!\"\n\nTatty blinked. \"Get what? It is only a coat.\" He shrugged. \"Never mind. I'll find a sweater.\"\n\nHe walked off down the hall, humming. Yaakov slumped against the coats and let out a long breath.",
   "pic": "/pics/coats-on-hangers-rail.webp",
   "alt": "Winter coats hang close together on wooden hangers.",
   "ask": {
    "q": "What does the reader know that Tatty does not, when he opens the door?",
    "choices": [
     "A secret gift is hidden in that closet.",
     "His heavy coat is missing from the closet.",
     "Yaakov forgot something of his own in the closet."
    ],
    "answer": "A secret gift is hidden in that closet.",
    "proof": [
     "Yaakov hid the birthday present, a new pair of tefillin straps, in the hall closet behind the winter coats."
    ],
    "hint": "Go back to the first sentence. What did Yaakov do that no one saw?",
    "pickHint": "What is behind the coats?",
    "slot": "know",
    "twin": {
     "text": "Dani hid the model plane he built for his uncle under his bed. That night, his uncle came to say good night. \"I dropped my pen,\" he said, and bent down to look under the bed.",
     "q": "What does the reader know that the uncle does not?",
     "choices": [
      "A surprise for him is right there",
      "Dani took his uncle's pen",
      "The bed is broken underneath"
     ],
     "answer": "A surprise for him is right there",
     "proof": [
      "Dani hid the model plane he built for his uncle under his bed."
     ],
     "hint": "Go back to the first sentence. What did Dani do that no one saw?"
    }
   }
  },
  {
   "from": "T-0022",
   "text": "NARRATOR: The vans to the Shabbaton leave in ten minutes. Shloime, the head counselor, is counting heads.\n\nSHLOIME: (worried) Twenty-three. We should have twenty-four.\n\nMOTTY: (shrugging) Then someone's late. Let's just go. We'll lose our spot on the highway.\n\nNARRATOR: The driver of the first van honks twice. Some of the boys start to groan.\n\nMOTTY: (annoyed) It's his own fault. He knew what time we were leaving. Everybody else made it.\n\nSHLOIME: (firmly) We are not leaving anyone in a parking lot.\n\nMOTTY: (grumbling) Fine. But we don't even know where he is.\n\nAVROHOM: (slowly) Dani was here before. He ran back inside for his tefillin.\n\nSHLOIME: (to the driver) Five more minutes, please.\n\nNARRATOR: Dani runs out, out of breath, the tefillin bag in his hand.\n\nDANI: (gasping) I almost forgot them. Thank you for waiting. I thought you would be gone.\n\nMOTTY: (quietly, to Shloime) I would have left him. I'm glad you didn't.",
   "pic": "/pics/core-math-ops0505-today.webp",
   "alt": "A rebbe with a clipboard watches boys climb into vans, two boys waving from the last van.",
   "ask": {
    "q": "Which line moves the action toward a solution?",
    "choices": [
     "Avrohom remembers where Dani went.",
     "Motty says to just go before they lose their spot.",
     "Dani says thank you."
    ],
    "answer": "Avrohom remembers where Dani went.",
    "proof": [
     "He ran back inside for his tefillin."
    ],
    "hint": "Before this line nobody knows where the missing boy is. Find the line that tells them.",
    "pickHint": "Which line gives them a new fact they can act on?",
    "slot": "what",
    "label": "Line?",
    "twin": {
     "text": "LEIBY: (panicking) The shul key is lost, and Maariv starts in ten minutes!\n\nYECHIEL: (calmly) Abba keeps a spare under the flowerpot by the side door.\n\nLEIBY: (running) I'll get it!",
     "q": "Which line moves the action toward a solution?",
     "choices": [
      "Yechiel tells where a spare key is kept",
      "Leiby says that the shul key is lost",
      "Leiby says Maariv starts in ten minutes"
     ],
     "answer": "Yechiel tells where a spare key is kept",
     "proof": [
      "Abba keeps a spare under the flowerpot by the side door."
     ],
     "hint": "Before this, nobody knows how to get in. Find the line that gives them a way."
    }
   }
  }
 ]
}));
