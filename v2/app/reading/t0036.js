/* v2/app/reading/t0036.js: Reading Grade 8, Review Room T-0036 (version 3) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0036.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0036.L08', game: { game: 'word-tower', skill: 'RDG.RR0036.L08' } }, {
 "id": "rd-t0036",
 "rr": "T-0036",
 "version": 3,
 "skill": "I can compare how two texts are built, and explain how each build shapes what the text means, and prove it with the text.",
 "builds": [
  "Grade 7: READ.LIT.L08.10 How the Parts Fit (T-0035)",
  "Grade 6: READ.COMP.L07.03 Author's Build (T-0034)"
 ],
 "grade": "8",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/t2c-red-suspension-bridge-bay.webp",
   "alt": "A tall red suspension bridge across a bay, with cables hanging between its towers.",
   "title": "Two Disasters, Two Builds",
   "say": "A bridge falls into the water. A flu sweeps two cities. Two writers tell two true stories, and build them in very different ways. Find each build, and what it does to the meaning.",
   "button": "Open the first text"
  },
  {
   "type": "tip",
   "say": "The same kind of facts can be built many ways",
   "rows": [
    {
     "slot": "where",
     "say": "Look at the opening. Does it give away the ending, or keep you waiting?"
    },
    {
     "slot": "what",
     "say": "Look at the plan of the middle: time order, cause and effect, two things side by side, or labeled parts."
    },
    {
     "slot": "glass",
     "say": "Look at the ending. Does it hand you rules, a lesson, or a warning?"
    },
    {
     "slot": "when",
     "say": "Then ask the big question: how does this build shape what the text means?"
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-open-steel-truss-walkway.webp",
   "alt": "A walkway inside an open frame of crossed steel beams, in black and white."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 7",
   "pic": "/pics/kkriyah-torah.webp",
   "alt": "A sefer Torah in a blue velvet cover with gold bands and wooden handles.",
   "picAfter": true,
   "text": "Our shul's sefer Torah needed a new cover. The old one was torn at the bottom.\n\nThe boys of Grade 7 saved their allowance for two months. Together they raised enough to buy a new one.\n\nLast Shabbos, the gabbai dressed the sefer Torah in its new blue cover.",
   "ask": {
    "q": "What job does the middle section do?",
    "choices": [
     "It tells what was wrong with the old one.",
     "It shows how the need was met.",
     "It shows the sefer Torah on Shabbos."
    ],
    "answer": "It shows how the need was met.",
    "proof": [
     "The boys of Grade 7 saved their allowance for two months.",
     "Together they raised enough to buy a new one."
    ],
    "pickHint": "Section 1 gives a need. Section 3 gives the end. What links them?",
    "hint": "Find what the boys did, and what it was for.",
    "showWhy": "Section 1: the cover is torn. Section 2: the boys save and raise enough. Section 3: the new cover. The middle meets the need.",
    "kind": "review: Grade 7 job of a section",
    "twin": {
     "text": "The class garden had no hose.\n\nSo the boys dug a ditch from the rain barrel.\n\nBy summer, the tomatoes were red.",
     "q": "What job does the middle section do?",
     "choices": [
      "It shows how the problem was solved.",
      "It tells what grew.",
      "It names the problem."
     ],
     "answer": "It shows how the problem was solved.",
     "proof": [
      "So the boys dug a ditch from the rain barrel."
     ],
     "hint": "What was missing? What did the boys do about it?"
    }
   }
  },
  {
   "type": "watch",
   "pic": "/pics/t2c-pink-twisted-ribbon.webp",
   "alt": "A pink ribbon twisted around and around into a spiral.",
   "text": "# Report: Why the Bridge Fell\n\nA REPORT FOR STUDENTS, written in the style of an engineers' report. It tells the true story of the Tacoma Narrows Bridge in the state of Washington, which fell into the water in 1940, and what engineers learned from it.\n\nSECTION 1: SUMMARY. On November 7, 1940, the main span of the Tacoma Narrows Bridge twisted itself apart in a steady wind of about 40 miles per hour and fell into the water below. The bridge had been open for only four months. No person was killed. The failure was caused by the shape of the bridge's deck, which was too thin and too flexible for the wind at that place. The lessons from this failure changed the way bridges are designed all over the world.",
   "say": "Watch me find how this report is built.",
   "demo": [
    {
     "say": "It tells you what it is: a report. Reports follow a set plan, in numbered sections.",
     "mark": "A REPORT FOR STUDENTS, written in the style of an engineers' report."
    },
    {
     "say": "Look! Section 1 gives away the whole story. The main span, the long middle part of the bridge, fell.",
     "mark": "On November 7, 1940, the main span of the Tacoma Narrows Bridge twisted itself apart in a steady wind of about 40 miles per hour and fell into the water below."
    },
    {
     "say": "It even names the cause, right at the start: the deck, the flat road part of the bridge.",
     "mark": "The failure was caused by the shape of the bridge's deck, which was too thin and too flexible for the wind at that place."
    },
    {
     "say": "No surprise is left. So I will not read to find out what happened. I will read for why, and for what was learned. The build sets my purpose.",
     "mark": "The lessons from this failure changed the way bridges are designed all over the world."
    }
   ],
   "fill": {
    "slot": "r1",
    "with": "ending first"
   }
  },
  {
   "type": "page",
   "title": "The report, section 2",
   "pic": "/pics/t2c-open-steel-truss-walkway.webp",
   "alt": "A walkway inside an open frame of crossed steel beams, in black and white.",
   "text": "SECTION 2: THE BRIDGE. The Tacoma Narrows Bridge was a suspension bridge: its road hung from steel cables strung between two tall towers. When it opened on July 1, 1940, its main span was the third longest in the world. To save money, its designer chose a deck that was very narrow and very shallow, with solid steel girders along its sides only eight feet deep. Most long suspension bridges of that time had much deeper, open frameworks of steel, called trusses, under the road. The thin deck looked graceful, and it cost far less to build. Some engineers questioned the design before it was built, but their concerns were set aside.",
   "ask": {
    "q": "Why does section 2 tell so much about how the bridge was made?",
    "choices": [
     "To show it was the longest bridge in the world",
     "To give the evidence behind the cause the summary named",
     "To praise the designer for saving money"
    ],
    "answer": "To give the evidence behind the cause the summary named",
    "proof": [
     "To save money, its designer chose a deck that was very narrow and very shallow, with solid steel girders along its sides only eight feet deep.",
     "Most long suspension bridges of that time had much deeper, open frameworks of steel, called trusses, under the road.",
     "The thin deck looked graceful, and it cost far less to build.",
     "Some engineers questioned the design before it was built, but their concerns were set aside."
    ],
    "pickHint": "The summary said the deck was too thin. Does this section back that up, or praise it? Compare it with other bridges.",
    "hint": "Find what the designer chose, and how most other big bridges were built back then.",
    "showWhy": "The summary gave the cause in one line. Section 2 backs it up: a thin, cheap deck, unlike other bridges, and warnings set aside.",
    "kind": "job of a section in a report: evidence for the summary (traps: misread, ruled out)",
    "twin": {
     "text": "Our sukkah blew over in the storm. Its walls were thin cloth, tied with string. The sukkah next door had wooden walls and stood fine.",
     "q": "Why does the text describe the walls?",
     "choices": [
      "To show why it blew over",
      "To say the sukkah blew over",
      "To praise the cloth walls"
     ],
     "answer": "To show why it blew over",
     "proof": [
      "Its walls were thin cloth, tied with string.",
      "The sukkah next door had wooden walls and stood fine."
     ],
     "hint": "The first sentence tells what happened. Do the next ones explain why?"
    }
   }
  },
  {
   "type": "page",
   "title": "The report, section 3",
   "pic": "/pics/open-sea-waves.webp",
   "alt": "The open sea with waves, stretching far away.",
   "text": "SECTION 3: WHAT WITNESSES SAW. Even while the bridge was being built, workers noticed that its deck rose and fell in waves when the wind blew, even in a gentle breeze. Drivers said that cars ahead of them disappeared and reappeared as the road rippled. People began to call the bridge \"Galloping Gertie,\" and some drove across it just for the thrill. The engineers tried several fixes, including extra cables to hold the deck down, but the motion continued.\n\nOn the morning of November 7, the wind was steady but not unusual. The deck began to move in a new way. Instead of rising and falling, it began to twist, one side going up while the other went down, like a ribbon being turned. The twisting grew larger and larger. A little after eleven o'clock, a large section of the deck broke away and crashed into the water.",
   "ask": {
    "q": "Section 1 already gave the ending. What does section 3 add?",
    "choices": [
     "Warning signs people saw long before the end",
     "A new cause that the summary got wrong",
     "Why the builders chose such a thin deck for the bridge"
    ],
    "answer": "Warning signs people saw long before the end",
    "proof": [
     "Even while the bridge was being built, workers noticed that its deck rose and fell in waves when the wind blew, even in a gentle breeze.",
     "The engineers tried several fixes, including extra cables to hold the deck down, but the motion continued.",
     "Drivers said that cars ahead of them disappeared and reappeared as the road rippled.",
     "Galloping Gertie"
    ],
    "pickHint": "You already know how it ends. Look at when this section starts: before or after the bridge opened?",
    "hint": "Find what workers noticed while it was being built, and whether the fixes worked.",
    "showWhy": "Section 3 goes back in time: the deck waved from the start, and the fixes failed. The report shows the signs were there all along.",
    "kind": "job of a section: goes back for the signs (G8: one wrong choice is another section's job)",
    "twin": {
     "text": "Our ceiling fell in on Tuesday. For a month before, we heard creaking. A brown spot grew on the paint, and Abba's patch did not help.",
     "q": "The first sentence gives the ending. What do the next sentences add?",
     "choices": [
      "Warning signs that came before",
      "When the ceiling fell in",
      "That Abba's patch fixed the brown spot"
     ],
     "answer": "Warning signs that came before",
     "proof": [
      "For a month before, we heard creaking.",
      "A brown spot grew on the paint, and Abba's patch did not help."
     ],
     "hint": "Do the next sentences come before or after Tuesday? What did people notice?"
    }
   }
  },
  {
   "type": "page",
   "title": "The report, sections 4 and 5",
   "pic": "/pics/t2c-wind-tunnel-plane-model.webp",
   "alt": "A white model airplane on tall stands inside a huge wind tunnel; a man stands below it.",
   "text": "SECTION 4: THE CAUSE. A board of leading engineers studied the failure. They found that the thin, solid sides of the deck caught the wind like a wall. As the wind flowed past, it formed swirls of air that pushed on the deck again and again. Once the deck began to twist, the wind pushed each twist a little further, adding energy faster than the bridge could lose it. Engineers call this kind of motion flutter. A deeper, open truss would have let the wind pass through and would have resisted twisting.\n\nSECTION 5: WHAT CHANGED. After 1940, engineers also had to study how the wind moves around a bridge's shape. Engineers began to test models of new bridges in wind tunnels.",
   "ask": {
    "q": "How does section 4 build on section 2?",
    "choices": [
     "It shows how section 2's cheap design brought it down.",
     "It shows that the extra cables caused the twisting.",
     "It tells how fast the wind blew that day."
    ],
    "answer": "It shows how section 2's cheap design brought it down.",
    "proof": [
     "They found that the thin, solid sides of the deck caught the wind like a wall.",
     "A deeper, open truss would have let the wind pass through and would have resisted twisting."
    ],
    "pickHint": "Section 2 described a thin deck with solid sides. Does section 4 come back to that?",
    "hint": "Find what the engineers found about the deck's sides, and what a different deck would have done.",
    "showWhy": "Section 2 showed the thin, solid deck. Section 4 explains why that mattered: it caught the wind like a wall. An open truss would have let it through.",
    "kind": "link between sections: cause ties back to the design (traps: ruled out, another section's fact)",
    "twin": {
     "text": "The tent was made of thin plastic. In the storm, that plastic caught the wind like a sail and ripped.",
     "q": "How does the second sentence build on the first?",
     "choices": [
      "It shows how the tent's material led to the damage.",
      "It says again that the tent was made of thin plastic.",
      "It shows the plastic held strong."
     ],
     "answer": "It shows how the tent's material led to the damage.",
     "proof": [
      "In the storm, that plastic caught the wind like a sail and ripped."
     ],
     "hint": "What did the first sentence say about the tent? Does the second come back to it?"
    }
   }
  },
  {
   "type": "page",
   "title": "The report, sections 6 and 7",
   "pic": "/pics/w48-check-source.webp",
   "alt": "In a library, one boy leans over a desk with open books while another boy writes in a notebook.",
   "text": "SECTION 6: RECOMMENDATIONS FOR FUTURE BUILDERS.\n1. Test every new design of an unusual shape in a wind tunnel before it is built.\n2. Take early warning signs seriously. Strange motion is a message, not a joke.\n3. Never let saving money outweigh safety in a part of a structure that people depend on.\n4. Share every failure openly, so that others can learn from it.\n\nSECTION 7: CONCLUSION. The Tacoma Narrows Bridge is remembered as a failure, but it may have saved many lives. Because its collapse was filmed and studied, and because engineers shared what they learned, the bridges built after it were safer. A failure that is hidden teaches no one. A failure that is studied can protect the next generation.",
   "ask": {
    "q": "Look at how the report ends: a list of rules, then a conclusion. What is the whole report built to do?",
    "choices": [
     "To show the bridge was filmed as it fell",
     "To show that saving money is always wrong",
     "To turn one disaster into lessons for later builders"
    ],
    "answer": "To turn one disaster into lessons for later builders",
    "proof": [
     "Share every failure openly, so that others can learn from it.",
     "Because its collapse was filmed and studied, and because engineers shared what they learned, the bridges built after it were safer.",
     "A failure that is hidden teaches no one.",
     "A failure that is studied can protect the next generation.",
     "Test every new design of an unusual shape in a wind tunnel before it is built.",
     "Take early warning signs seriously.",
     "Strange motion is a message, not a joke.",
     "Never let saving money outweigh safety in a part of a structure that people depend on."
    ],
    "pickHint": "The report never tries to surprise you. So what does it want you to walk away with?",
    "hint": "Ask what a reader, or a builder, is meant to do with what he learned here.",
    "showWhy": "The report tells the ending first, digs for the cause, and ends with rules. Every part points to one meaning: study a failure so it protects the builders who come next.",
    "slot": "r2",
    "fill": "lessons for builders",
    "kind": "how the build shapes the meaning (wrong: one true but weaker, one a misreading of rule 3)",
    "twin": {
     "text": "Our report on the flooded basement told what went wrong. It ends with rules for next year. Check the drain each fall. Keep boxes off the floor.",
     "q": "What is this report built to do?",
     "choices": [
      "Help us avoid the same trouble again",
      "Tell what went wrong in the basement",
      "Show the drain never needs checking"
     ],
     "answer": "Help us avoid the same trouble again",
     "proof": [
      "It ends with rules for next year."
     ],
     "hint": "Why would a report end with rules? Who are they for?"
    }
   }
  },
  {
   "type": "page",
   "title": "The second text",
   "pic": "/pics/old-globe-on-stand.webp",
   "alt": "An old globe of the earth on a wooden stand.",
   "text": "# Two Cities and the 1918 Flu\n\nIn the fall of 1918, as the First World War was ending, a new and deadly kind of flu swept around the world. It spread from army camps to cities, from cities to farms, and across oceans on crowded ships. By the time it faded in 1920, it had killed tens of millions of people around the world, and about 675,000 in the United States alone.\n\nThere were no flu vaccines in 1918, and no medicines that could kill the virus. What cities could do was decide how people would gather. The choices made by two American cities, Philadelphia and St. Louis, have been studied ever since.",
   "ask": {
    "q": "Compare this opening with the report's Section 1. How is it built differently?",
    "choices": [
     "It gives away the ending, just like the report does.",
     "It sets up two places to compare, and saves the results.",
     "It tells how many people died in each of the two cities."
    ],
    "answer": "It sets up two places to compare, and saves the results.",
    "proof": [
     "The choices made by two American cities, Philadelphia and St. Louis, have been studied ever since."
    ],
    "pickHint": "Does this opening tell you how each city did? Or only that two cities made choices?",
    "hint": "Find the sentence that names the two places. Does it say how things turned out for them?",
    "showWhy": "The report's summary told the ending at once. This opening only says two cities made choices. You must read on to find out how each did.",
    "slot": "c1",
    "fill": "side by side, ending saved",
    "kind": "compare openings (trap: the world numbers look like an ending)",
    "twin": {
     "text": "Two brothers each got a puppy last spring. One brother trained his every day. The other did not. Here is what happened by winter.",
     "q": "What does this opening set up?",
     "choices": [
      "A comparison, with the results saved for later",
      "The ending of both stories",
      "That only one of the two brothers got a puppy last spring"
     ],
     "answer": "A comparison, with the results saved for later",
     "proof": [
      "One brother trained his every day.",
      "The other did not.",
      "Here is what happened by winter."
     ],
     "hint": "Does it tell you how each puppy turned out yet?"
    }
   }
  },
  {
   "type": "page",
   "title": "The second text, Philadelphia",
   "pic": "/pics/big-bass-drum-drawing.webp",
   "alt": "A drawing of a big round drum standing on its side.",
   "text": "In September 1918, Philadelphia was planning a giant parade to sell war bonds, a way for citizens to lend money to the government to pay for the war. Not long before the parade, sailors in the city began to fall sick with the flu. Some doctors warned that a crowd of hundreds of thousands of people, packed shoulder to shoulder, would spread the disease. City leaders went ahead. On September 28, about 200,000 people lined the streets to watch the marching bands and soldiers.\n\nWithin three days, every hospital bed in the city was full. Within a week, thousands of people were sick. The city closed its schools, houses of worship, theaters and other gathering places on October 3, but by then the flu was everywhere. In the worst week of October, more than 4,500 people in Philadelphia died.",
   "ask": {
    "q": "Why does the author tell Philadelphia's part step by step, in order?",
    "choices": [
     "To explain what war bonds are",
     "To show that the doctors caused the flu",
     "So you watch one choice grow into harm"
    ],
    "answer": "So you watch one choice grow into harm",
    "proof": [
     [
      "Some doctors warned that a crowd of hundreds of thousands of people, packed shoulder to shoulder, would spread the disease.",
      "City leaders went ahead."
     ],
     [
      "Within three days, every hospital bed in the city was full.",
      "Within a week, thousands of people were sick.",
      "The city closed its schools, houses of worship, theaters and other gathering places on October 3, but by then the flu was everywhere.",
      "In the worst week of October, more than 4,500 people in Philadelphia died."
     ]
    ],
    "pickHint": "Look at what came first: a warning. Then what did leaders do, and what came within days?",
    "hint": "Find the warning, the leaders' choice, and the first thing that happened after.",
    "showWhy": "Warning, choice, then three days, a week, the worst week. Time order lets you watch the cost of one choice grow.",
    "kind": "how time order shapes the meaning (traps: misread, ruled out)",
    "twin": {
     "text": "Dovi was told to take a coat. He went out without it. By noon he was shivering, and by night he had a fever.",
     "q": "Why tell it in order, step by step?",
     "choices": [
      "So you see one choice lead to what followed",
      "To show that Dovi was told to take his coat when he went out",
      "To show the weather was warm"
     ],
     "answer": "So you see one choice lead to what followed",
     "proof": [
      "He went out without it.",
      "By noon he was shivering, and by night he had a fever."
     ],
     "hint": "What did Dovi choose? What came after, step by step?"
    },
    "proofAll": true,
    "partNote": "Yes, that is the choice. Now find what came of it."
   }
  },
  {
   "type": "page",
   "title": "The second text, St. Louis",
   "pic": "/pics/t2c-empty-red-theater-seats.webp",
   "alt": "Rows of empty red seats in a theater.",
   "text": "St. Louis acted differently. The flu reached the city a little later, and by then its leaders had read the frightening reports from the cities in the east. When the first cases appeared, the city's health commissioner, Dr. Max Starkloff, moved quickly. Within days, St. Louis closed its schools, theaters, movie houses and pool halls, and it stopped large public gatherings. Business owners complained. Some newspapers called the rules too strict. Dr. Starkloff held firm.\n\nSt. Louis did not escape the flu. More than a thousand of its people died too. But the deaths came more slowly, and the hospitals were not overwhelmed in the same way.",
   "ask": {
    "q": "Why does the author put St. Louis right after Philadelphia?",
    "choices": [
     "To show that St. Louis did everything right",
     "To set the two cities side by side",
     "To show that Philadelphia's leaders were foolish"
    ],
    "answer": "To set the two cities side by side",
    "proof": [
     "St. Louis acted differently.",
     "Within days, St. Louis closed its schools, theaters, movie houses and pool halls, and it stopped large public gatherings.",
     "But the deaths came more slowly, and the hospitals were not overwhelmed in the same way."
    ],
    "pickHint": "Read the first sentence of this part. What does it tell you to do with Philadelphia's story?",
    "hint": "Think about why a writer tells two stories one after the other. What does putting them together let you see?",
    "showWhy": "St. Louis acted differently. Side by side, the two cities show what one choice can do: fast closing, slower deaths.",
    "kind": "how side-by-side shapes the meaning (traps: ruled out, misread)",
    "twin": {
     "text": "The first team practiced only on the day of the game, and lost. The second team practiced every day for a month. It won by ten points.",
     "q": "Why put the second team right after the first?",
     "choices": [
      "To make the difference between them stand out",
      "To show both teams lost",
      "To say the first team practiced only once, on game day"
     ],
     "answer": "To make the difference between them stand out",
     "proof": [
      "The second team practiced every day for a month.",
      "It won by ten points."
     ],
     "hint": "What did each team do? Why tell them one after the other?"
    }
   }
  },
  {
   "type": "page",
   "title": "The second text, the ending",
   "pic": "/pics/t2c-glasses-on-open-book.webp",
   "alt": "A pair of glasses resting on an open book.",
   "text": "Should we conclude, then, that the parade alone caused Philadelphia's disaster, and that closing gathering places alone saved St. Louis? Careful historians say it is not quite so simple. St. Louis had a few extra weeks to watch what was happening in eastern cities and prepare. A single comparison of two cities can show a pattern, but it cannot prove what caused it.\n\nThe lesson for a careful reader is a double one. First, the choices that leaders make in a crisis can save or cost many lives. Second, when someone tells a dramatic story with a clear lesson, a careful reader asks: is that the whole story, and what do the other sources say?",
   "ask": {
    "q": "The report ends with sure rules. How does this text's ending shape its meaning differently?",
    "choices": [
     "It ends with sure rules for closing schools early.",
     "It warns that one neat example is not enough.",
     "It proves the parade alone caused the disaster."
    ],
    "answer": "It warns that one neat example is not enough.",
    "proof": [
     "A single comparison of two cities can show a pattern, but it cannot prove what caused it.",
     "Second, when someone tells a dramatic story with a clear lesson, a careful reader asks: is that the whole story, and what do the other sources say?"
    ],
    "pickHint": "Does the author say the two-city story settles it? Read what careful historians say.",
    "hint": "Ask: does the author trust a story built on just two cities? Why or why not?",
    "showWhy": "The report ends sure of itself, with rules. This text ends careful: two cities show a pattern, but one comparison cannot prove the cause. Its build makes you question a neat story.",
    "slot": "c2",
    "fill": "a caution",
    "kind": "compare endings: how each shapes the meaning (traps: misread, ruled out)",
    "twin": {
     "text": "Our class tried a new seating plan, and test scores went up. But careful teachers said the tests were also easier that month. One change and one month cannot prove the plan worked.",
     "q": "What does the last sentence add?",
     "choices": [
      "A caution not to trust one example too much",
      "Proof that the plan worked",
      "The news that scores went up"
     ],
     "answer": "A caution not to trust one example too much",
     "proof": [
      "One change and one month cannot prove the plan worked."
     ],
     "hint": "Does the text say the plan surely worked? What do the teachers point out?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/w48-close-case.webp",
   "alt": "In a classroom, a boy stands and explains while three boys listen from their seats.",
   "q": "How is the report built, and why? Say it with proof.",
   "answers": [
    {
     "t": "Ending first, so you read to find why",
     "ok": true
    },
    {
     "t": "Time order, to build suspense",
     "why": "Section 1 already tells you the bridge fell. No suspense is left."
    },
    {
     "t": "Two bridges set side by side",
     "why": "The report is about one bridge. It compares it with others only in one sentence."
    }
   ],
   "proofs": [
    {
     "t": "On November 7, 1940, the main span of the Tacoma Narrows Bridge twisted itself apart in a steady wind of about 40 miles per hour and fell into the water below.",
     "ok": true,
     "why": "The first section already gives the ending. So you read the rest for why."
    },
    {
     "t": "The bridge had been open for only four months.",
     "why": "That is one fact. It does not show the plan of the report."
    },
    {
     "t": "Engineers call this kind of motion flutter.",
     "why": "That names a kind of motion. It does not show the plan of the report."
    }
   ]
  },
  {
   "type": "because",
   "pic": "/pics/w48-g8u1-opener.webp",
   "alt": "Two boys check a page with red pens beside stacks of a finished school newspaper.",
   "q": "How is Two Cities built, and why? Say it with proof.",
   "answers": [
    {
     "t": "Two cities side by side, so you weigh their choices",
     "ok": true
    },
    {
     "t": "Ending first, like the report",
     "why": "Its opening names two cities but keeps their results for later."
    },
    {
     "t": "A list of rules for future leaders",
     "why": "It ends with a caution, not a list of rules."
    }
   ],
   "proofs": [
    {
     "t": "St. Louis acted differently.",
     "ok": true,
     "why": "This line turns from one city to the other, so the two stand side by side."
    },
    {
     "t": "City leaders went ahead.",
     "why": "That is one step in Philadelphia's story. It does not show the plan of the whole."
    },
    {
     "t": "Business owners complained.",
     "why": "That is one detail about St. Louis. It does not show the plan of the whole."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Two blueprints compared! You saw how each build shapes its meaning.",
   "stamp": "Compared!",
   "button": "Two new openings ▶",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera and notebooks."
  },
  {
   "type": "case",
   "title": "Two new openings",
   "pic": "/pics/apple-barrels-orchard.webp",
   "alt": "Wooden barrels full of red apples in an apple orchard.",
   "unseen": true,
   "text": "# From Barter to Coins\n\nImagine you have a basket of apples and you need a pair of shoes. Long ago, before money, you would have to find a shoemaker who wanted apples. If the shoemaker wanted wool instead, you were stuck. Trading one thing straight for another is called barter, and for thousands of years it was how people got what they needed.\n\n# How a Bank Lends\n\nWhen a family puts money in a bank, where does the money go? Many people picture a giant vault, with every family's dollars stacked on their own shelf. That picture is wrong. Most of the money in a bank is not sitting in the bank at all. It has been lent to other people.",
   "asks": [
    {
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
    },
    {
     "q": "How is How a Bank Lends built differently?",
     "choices": [
      "It tells a story about a family in time order.",
      "It lists the steps a bank takes to lend.",
      "It asks a question, then clears up a mistake."
     ],
     "answer": "It asks a question, then clears up a mistake.",
     "proofAll": true,
     "partNote": "That is one part of its build. Now find the other.",
     "proof": [
      [
       "When a family puts money in a bank, where does the money go?"
      ],
      [
       "That picture is wrong.",
       "Many people picture a giant vault, with every family's dollars stacked on their own shelf."
      ]
     ],
     "pickHint": "Look at the mark at the end of its first sentence. Then read what it says about the picture in people's heads.",
     "hint": "What kind of sentence opens it? Then what does the author say about what most people imagine?",
     "showWhy": "It opens with a question, then says what most people picture, and that the picture is not right. You read on to learn the truth.",
     "slot": "t2",
     "label": "Text 2:",
     "icon": "glass",
     "kind": "compare openings (trap: the other text's build)",
     "twin": {
      "text": "Why do cats purr? Most people think a purr always means a cat is happy. That is not true. Cats also purr when they are hurt.",
      "q": "How is this text built?",
      "choices": [
       "A question, then a common mistake cleared up",
       "A story in time order",
       "A list of steps"
      ],
      "answer": "A question, then a common mistake cleared up",
      "proof": [
       [
        "Why do cats purr?"
       ],
       [
        "That is not true."
       ]
      ],
      "hint": "Find the question. Then find the sentence that says what most people think is not right.",
      "proofAll": true,
      "partNote": "That is one part. Find the other."
     }
    },
    {
     "q": "Why does the first text put you inside the problem?",
     "choices": [
      "So the problem feels like your own.",
      "So you learn what the word barter means.",
      "So you can picture how money sits in a bank."
     ],
     "answer": "So the problem feels like your own.",
     "proof": [
      "Imagine you have a basket of apples and you need a pair of shoes.",
      "If the shoemaker wanted wool instead, you were stuck."
     ],
     "pickHint": "Who is the you in the opening? What happens to a reader who has to stand in his shoes?",
     "hint": "Think about what it does to you when the problem is yours, not someone else's.",
     "showWhy": "The author says you, not some people. So you feel stuck with your apples, and you see why barter was a problem.",
     "slot": "t3",
     "label": "Why inside:",
     "icon": "what",
     "kind": "how an opening build shapes the meaning",
     "twin": {
      "text": "Picture yourself at the back of a long line at the bakery on Friday morning. Everyone ahead of you is ordering for ten people. The challah is almost gone.",
      "q": "Why does the author put you in the line?",
      "choices": [
       "So you feel the worry as your own",
       "So you learn how a bakery is run",
       "So you see why challah costs so much"
      ],
      "answer": "So you feel the worry as your own",
      "proof": [
       "Picture yourself at the back of a long line at the bakery on Friday morning."
      ],
      "hint": "Who is you? Why would an author make you stand there?"
     }
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last text. You do it alone!",
   "pic": "/pics/hurricane-seen-from-space.webp",
   "alt": "A giant swirl of white clouds over the blue ocean, seen from space.",
   "picAfter": true,
   "unseen": true,
   "text": "HURRICANE READY: A FAMILY GUIDE. Prepared by a coastal town's emergency office for the families it serves. Read this guide before hurricane season begins on June 1, and keep it where everyone in your home can find it.\n\nPART 1: THE WATER IS THE GREATEST DANGER. In most hurricanes, more people are hurt by water than by wind. Never walk or drive through flood water. Just six inches of moving water can knock a grown man off his feet. Turn around; do not drown.\n\nPART 2: MAKE A KIT. Pack a kit now, before any storm appears, and keep it in a waterproof bin. It should hold:\n1. Water: one gallon for each person for each day, for at least three days.\n2. Food that will not spoil: canned and packaged food, with a manual can opener. Families who keep kosher should pack kosher food, since a shelter may not have any.",
   "asks": [
    {
     "q": "How is this guide built?",
     "choices": [
      "As a story of one storm, told in time order",
      "As two towns set side by side and compared",
      "In labeled chunks, each telling a family what to do"
     ],
     "answer": "In labeled chunks, each telling a family what to do",
     "proof": [
      "PART 1: THE WATER IS THE GREATEST DANGER.",
      "PART 2: MAKE A KIT.",
      "PART 1",
      "PART 2"
     ],
     "slot": "g1",
     "label": "Its build:",
     "icon": "where",
     "kind": "name a build"
    },
    {
     "q": "What does Part 1 add to the guide?",
     "choices": [
      "It names the worst danger and what to avoid.",
      "It says wind hurts more people than water.",
      "It tells what to pack in your kit before the storm comes."
     ],
     "answer": "It names the worst danger and what to avoid.",
     "proof": [
      "In most hurricanes, more people are hurt by water than by wind.",
      "Never walk or drive through flood water."
     ],
     "slot": "g2",
     "label": "Part 1:",
     "icon": "what",
     "kind": "job of a section"
    },
    {
     "q": "The bridge report ends with lessons from the past. How is this guide's purpose different?",
     "choices": [
      "It explains why one storm went so wrong.",
      "It gets a family ready well ahead of time.",
      "It compares the choices of two towns."
     ],
     "answer": "It gets a family ready well ahead of time.",
     "proof": [
      "Read this guide before hurricane season begins on June 1, and keep it where everyone in your home can find it.",
      "Pack a kit now, before any storm appears, and keep it in a waterproof bin."
     ],
     "slot": "g3",
     "label": "Its purpose:",
     "icon": "when",
     "kind": "compare purpose and build with the report"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can compare how texts are built, and how each build shapes its meaning!",
   "pic": "/pics/w48-g6u1-opener.webp",
   "alt": "Five boys talk around a round table covered with papers and photos."
  }
 ],
 "next": [
  {
   "text": "News report: A boy who was lost on Ridge Mountain was found safe on Sunday. He had been missing for two days. Rescuers found him by following the sound of his whistle.\n\nStory: The sun was going down, and Avi's water was gone. He had walked in circles for two days. Then, far below, he heard voices. He grabbed his whistle and blew with all his might.",
   "pic": "/pics/autumn-forest-path-red-leaves.webp",
   "alt": "A path through a forest of trees with red and orange leaves.",
   "asks": [
    {
     "q": "Which text tells you the ending in its first sentence?",
     "choices": [
      "The news report",
      "The story",
      "Neither one gives the ending first"
     ],
     "answer": "The news report",
     "proof": [
      "A boy who was lost on Ridge Mountain was found safe on Sunday."
     ],
     "slot": "n1",
     "label": "Ending first:",
     "icon": "where"
    },
    {
     "q": "What does the story give you that the news report does not?",
     "choices": [
      "The day he was found",
      "How it felt to be lost, moment by moment",
      "Who found him in the woods, and how they did it"
     ],
     "answer": "How it felt to be lost, moment by moment",
     "proof": [
      "The sun was going down, and Avi's water was gone.",
      "He had walked in circles for two days.",
      "Then, far below, he heard voices.",
      "He grabbed his whistle and blew with all his might."
     ],
     "slot": "n2",
     "label": "Story adds:",
     "icon": "when"
    }
   ]
  }
 ],
 "mix": [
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
  },
  {
   "from": "T-0015",
   "text": "Rabbi Stern gave Moshe the clipboard for the class trip. \"You are in charge of the van list,\" he said. Moshe felt very important. He checked off names fast, laughing with his friends, and told the drivers to go. Halfway to the park, Rabbi Stern's phone rang. Shloimy had been in the office getting his inhaler, and the vans had left without him. Moshe's face went hot. At the park he did not run to the ball field. He stood by the gate until the last van came with Shloimy, and he walked him over himself. On the way home, Moshe counted every boy twice before he let the vans move, even when his friends groaned.",
   "pic": "/pics/core-math-ops0505-today.webp",
   "alt": "A rebbe with a clipboard watches boys climb into vans; two boys wave from the last van.",
   "ask": {
    "q": "A reader says, 'Moshe just had bad luck.' What does the story show?",
    "choices": [
     "He rushed the list, and he changes how he does it.",
     "It was only bad luck that the phone rang at a bad time.",
     "Shloimy just happened to be getting his inhaler when the vans left."
    ],
    "answer": "He rushed the list, and he changes how he does it.",
    "proof": [
     "He checked off names fast, laughing with his friends,",
     "On the way home, Moshe counted every boy twice before he let the vans move, even when his friends groaned."
    ],
    "hint": "Find how Moshe did the job the first time.",
    "pickHint": "Was it luck, or something Moshe did?",
    "slot": "what",
    "twin": {
     "text": "Yanky was in charge of the shul's candle sale. He wrote the orders on scraps of paper and lost three of them. The next year he kept every order in one notebook and checked it twice.",
     "q": "A reader says, 'Yanky just had bad luck.' What does the story show?",
     "choices": [
      "Three of the orders simply got lost, by bad luck.",
      "Being in charge of a whole sale is just too hard for a boy.",
      "His careless way caused it, and he fixed it."
     ],
     "answer": "His careless way caused it, and he fixed it.",
     "proof": [
      "He wrote the orders on scraps of paper and lost three of them."
     ],
     "hint": "Was it something that happened to Yanky, or something he did? Find how he kept the orders."
    }
   }
  }
 ]
}));
