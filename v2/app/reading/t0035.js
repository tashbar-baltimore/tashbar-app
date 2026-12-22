/* v2/app/reading/t0035.js: Reading Grade 7, Review Room T-0035 (version 5) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0035.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0035.L07', game: { game: 'word-tower', skill: 'RDG.RR0035.L07' } }, {
 "id": "rd-t0035",
 "rr": "T-0035",
 "version": 5,
 "skill": "I can explain how each major section of a text adds to the whole and to its ideas, and prove it with the text.",
 "builds": [
  "Grade 6: READ.COMP.L07.03 Author's Build (T-0034)",
  "Grade 5: READ.LIT.L06.11 Stanzas and Scenes (T-0033)"
 ],
 "grade": "7",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/t2c-test-tubes-green-rack.webp",
   "alt": "Rows of glass test tubes filled with bright green liquid, standing in a white rack.",
   "title": "The Biggest Test",
   "say": "In 1954, almost two million children helped answer one question. A long article tells how, in four big sections. Find the job of each section, and how the sections build the whole.",
   "button": "Open the article"
  },
  {
   "type": "tip",
   "say": "A long article is built in sections, like a train",
   "rows": [
    {
     "slot": "where",
     "say": "Each section is one car. It carries one load: one main job."
    },
    {
     "slot": "what",
     "say": "Sections have jobs like these: pull you in, ask a question, show a problem, give a plan, or tell what it all means."
    },
    {
     "slot": "glass",
     "say": "To find a section's job, read its first and last lines. Then ask: what would the article be missing without it?"
    },
    {
     "slot": "when",
     "say": "Each car is hooked to the next. A section often picks up what the section before it left open."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-wooden-toy-train-cars.webp",
   "alt": "A wooden toy train on a wooden floor: an engine pulling two cars hooked on behind it."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 6",
   "pic": "/pics/lang-gram-menahel-sink.webp",
   "alt": "In a washroom, a man with a beard and a kippah kneels and fixes the pipe under a sink. Two boys watch from the door.",
   "picAfter": true,
   "text": "The sink in our yeshiva washroom dripped all winter. Boys stepped around the puddle every day. On Monday, the menahel rolled up his sleeves and fixed the pipe himself. Now the floor stays dry.",
   "ask": {
    "q": "Why did the author put the last sentence at the end?",
    "choices": [
     "To tell when the menahel came",
     "To show that the repair really worked",
     "To show the sink still drips"
    ],
    "answer": "To show that the repair really worked",
    "proof": [
     "Now the floor stays dry."
    ],
    "pickHint": "Does the last sentence add a new problem? Or does it tell what changed?",
    "hint": "Read the first two sentences. Then read the last one. What is different now?",
    "showWhy": "The sink dripped and made a puddle. After the menahel's work, the floor is dry. The last sentence shows the job is done.",
    "kind": "review: Grade 6 job of a sentence",
    "twin": {
     "text": "The bus to camp was late every day. Then the driver started leaving ten minutes early. This week, the boys reached camp before davening.",
     "q": "Why is the last sentence at the end?",
     "choices": [
      "To show the change worked",
      "To tell when the driver left",
      "To show the bus is still late"
     ],
     "answer": "To show the change worked",
     "proof": [
      "This week, the boys reached camp before davening."
     ],
     "hint": "What was the trouble? Does the last sentence show it is fixed?"
    }
   }
  },
  {
   "type": "watch",
   "pic": "/pics/g7-lit-polio-line.webp",
   "alt": "In an old school hallway, boys in 1950s clothes wait in a line. A boy with a lollipop gets a shot from a man in a white coat.",
   "text": "# The Polio Pioneers: The Biggest Test in History\n\nOn the morning of April 26, 1954, a line of young children waited outside the nurse's office at an elementary school in McLean, Virginia. Some of them were nervous. A few were crying. One by one, they rolled up their sleeves and received a shot. When it was over, each child got a lollipop and a little button that read \"Polio Pioneer.\"\n\nThose children were the first of almost two million children who took part in the largest medical test in American history. They were helping to answer one question: did Jonas Salk's new vaccine really work?",
   "say": "Watch me find the job of section 1.",
   "demo": [
    {
     "say": "The article opens on one morning in 1954. Children line up for a shot. It starts with a real morning, so you want to read on.",
     "mark": "On the morning of April 26, 1954, a line of young children waited outside the nurse's office at an elementary school in McLean, Virginia."
    },
    {
     "say": "Why tell us about a little button? I will keep it in mind. It may come back later.",
     "mark": "When it was over, each child got a lollipop and a little button that read \"Polio Pioneer.\""
    },
    {
     "say": "Now the author tells how big the test was. That one line was a tiny part of something huge.",
     "mark": "Those children were the first of almost two million children who took part in the largest medical test in American history."
    },
    {
     "say": "Here is the big question. The whole article is built to answer it. Each section is one step toward the answer.",
     "mark": "They were helping to answer one question: did Jonas Salk's new vaccine really work?"
    }
   ],
   "fill": {
    "slot": "s1",
    "with": "scene + big question"
   }
  },
  {
   "type": "page",
   "title": "Section 1, last paragraph",
   "pic": "/pics/classic-microscope.webp",
   "alt": "An old black and silver microscope on a wooden table.",
   "text": "Salk had already tried his vaccine on thousands of people near Pittsburgh, including his own wife and three sons. None of them became sick, and their blood showed the defenders the body makes against polio. But a small test could not prove that the vaccine would protect children from the real disease. For that, scientists needed a huge test, and they needed to design it very carefully.",
   "ask": {
    "q": "Section 1 ends with Salk's first try. What job does this paragraph do in the article?",
    "choices": [
     "It proves the vaccine already worked, so no more trials were needed.",
     "It shows why a far bigger trial must come next.",
     "It shows that Salk trusted the vaccine with his own family."
    ],
    "answer": "It shows why a far bigger trial must come next.",
    "proof": [
     "But a small test could not prove that the vaccine would protect children from the real disease.",
     "For that, scientists needed a huge test, and they needed to design it very carefully."
    ],
    "pickHint": "He gave it to his own family. Is that the main point? Read on: what could his first try not do?",
    "hint": "Ask what the first try could show, and what it could not. Then ask what that means must come next.",
    "showWhy": "Salk's own trial was too small to prove anything. So the article must explain the huge, careful test. That is what the next sections do.",
    "kind": "job of a paragraph: ends a section and sets up the next (G7: one wrong choice is real but weaker)",
    "twin": {
     "text": "Our class planted one bean seed, and it grew. But one seed cannot prove that the new soil works. For that, we needed to plant fifty seeds.",
     "q": "What job does the last sentence do?",
     "choices": [
      "It sets up the bigger plan the text will explain next.",
      "It proves the soil works.",
      "It retells that the one bean seed our class planted grew well."
     ],
     "answer": "It sets up the bigger plan the text will explain next.",
     "proof": [
      "For that, we needed to plant fifty seeds."
     ],
     "hint": "Did one seed prove anything? What did the class need next?"
    }
   }
  },
  {
   "type": "page",
   "title": "Section 2 of 4",
   "pic": "/pics/core-map-us-five-regions.webp",
   "alt": "A painted map of the United States, split into five colored parts with mountains, farms, desert and beaches.",
   "text": "Here was the problem. Polio was frightening, but in any one year, only a small number of children caught the paralyzing form. If scientists gave the vaccine to a few thousand children and none of them got polio, that would prove nothing. Most of them would not have gotten polio anyway. To see a real difference, the test needed hundreds of thousands of children.\n\nThere was a second problem. Polio struck some towns hard one summer and left them almost untouched the next. If vaccinated children lived in one place and unvaccinated children lived in another, any difference could be caused by the place, not the vaccine.",
   "ask": {
    "q": "What does section 2 add to the article?",
    "choices": [
     "How polio spread from one town to the next",
     "Two problems that made a fair test hard",
     "Why the vaccine failed at first"
    ],
    "answer": "Two problems that made a fair test hard",
    "proof": [
     [
      "Here was the problem.",
      "If scientists gave the vaccine to a few thousand children and none of them got polio, that would prove nothing.",
      "To see a real difference, the test needed hundreds of thousands of children.",
      "Polio was frightening, but in any one year, only a small number of children caught the paralyzing form.",
      "Most of them would not have gotten polio anyway."
     ],
     [
      "There was a second problem.",
      "If vaccinated children lived in one place and unvaccinated children lived in another, any difference could be caused by the place, not the vaccine.",
      "Polio struck some towns hard one summer and left them almost untouched the next."
     ]
    ],
    "pickHint": "Look at how each paragraph begins. What is the author lining up before the plan comes?",
    "hint": "Each paragraph names one trouble. In each one, find what could go wrong.",
    "showWhy": "Paragraph 1: polio was rare, so the test needed huge numbers. Paragraph 2: polio hit towns unevenly, so the place could fool you. Two problems for the plan to solve.",
    "proofAll": true,
    "partNote": "Good, that is one problem. Now find the other one.",
    "slot": "s2",
    "fill": "two problems",
    "kind": "job of a section: shows the problems (proofAll: one proof per problem)",
    "twin": {
     "text": "Building a sukkah on our porch is not easy. First, the porch is small, so the walls must fit tight. Second, the wind is strong up there, so everything must be tied down.",
     "q": "What does this text set up?",
     "choices": [
      "Two things that make the job hard",
      "How small the porch is",
      "That the wind is soft and gentle up there"
     ],
     "answer": "Two things that make the job hard",
     "proof": [
      [
       "First, the porch is small, so the walls must fit tight."
      ],
      [
       "Second, the wind is strong up there, so everything must be tied down."
      ]
     ],
     "hint": "Find the two words that count. What does each one bring?",
     "proofAll": true,
     "partNote": "That is one. Find the other."
    }
   }
  },
  {
   "type": "page",
   "title": "Section 2, last paragraph",
   "pic": "/pics/microscope-parts-wide.webp",
   "alt": "A white school microscope with two eyepieces and a flat black stage.",
   "text": "The man chosen to solve these problems was Dr. Thomas Francis Jr., a respected scientist at the University of Michigan. He had once been Salk's teacher. Francis insisted that the test be run by an independent team, not by Salk himself, so that no one could say the inventor had judged his own work.",
   "ask": {
    "q": "Why does section 2 end by bringing in Dr. Francis?",
    "choices": [
     "To show that Salk judged his own work",
     "To show that Francis was once Salk's teacher",
     "To name the man who will fix both troubles"
    ],
    "answer": "To name the man who will fix both troubles",
    "proof": [
     "The man chosen to solve these problems was Dr. Thomas Francis Jr., a respected scientist at the University of Michigan."
    ],
    "pickHint": "Being Salk's teacher is true. But what was Francis chosen to do? Think about the two problems you just read.",
    "hint": "Find the sentence that says why Francis was chosen. Which problems does it point back to?",
    "showWhy": "Section 2 ends by naming the man picked to deal with both problems. So the next section will show his plan.",
    "kind": "job of a paragraph: links one section to the next (traps: misread, true but weaker)",
    "twin": {
     "text": "The yeshiva roof leaked, and the wind blew in through old windows. The man picked to fix all of it was Reb Shmuel, a builder from our shul.",
     "q": "Why does the text bring in Reb Shmuel?",
     "choices": [
      "To name the one who will fix the troubles",
      "To show the roof was new",
      "To show that Reb Shmuel is a man who goes to our shul"
     ],
     "answer": "To name the one who will fix the troubles",
     "proof": [
      "The man picked to fix all of it was Reb Shmuel, a builder from our shul."
     ],
     "hint": "What were the troubles? Who is chosen to deal with them?"
    }
   }
  },
  {
   "type": "page",
   "title": "Section 3 of 4",
   "pic": "/pics/t2c-rows-of-same-vials.webp",
   "alt": "Rows of small glass bottles with silver caps, all exactly alike, with no labels.",
   "text": "Francis designed the test with a powerful tool called a placebo. In many areas, half of the children received the real vaccine, and half received a shot that looked exactly the same but contained nothing that could protect them. The bottles were marked only with code numbers. Neither the children, nor their parents, nor the doctors giving the shots knew who got which. Only when the test was finished would the code be opened.",
   "ask": {
    "q": "How does the start of section 3 answer section 2?",
    "choices": [
     "It tells how the bottles were marked with code numbers.",
     "It shows half the children got no help, so the trial was unfair.",
     "It puts both halves in the same areas, so place can't fool it."
    ],
    "answer": "It puts both halves in the same areas, so place can't fool it.",
    "proof": [
     "In many areas, half of the children received the real vaccine, and half received a shot that looked exactly the same but contained nothing that could protect them."
    ],
    "pickHint": "Think back to the second problem in section 2. Where did the two groups need to live?",
    "hint": "Find the sentence that splits the children into two halves. Are the halves in different places, or the same ones?",
    "showWhy": "Section 2 warned that the place could fool you. So in the same areas, half got the real shot and half got the empty one. Now the place cannot explain a difference.",
    "slot": "s3",
    "fill": "the placebo plan",
    "kind": "link between sections: the plan answers the problem (G7: one wrong choice is real but weaker)",
    "twin": {
     "text": "Our class wanted to know if music helps plants grow. Last year, the plants by the window got music, and the plants in the dark hall did not. This year, we put both groups by the same window, and only one gets music.",
     "q": "How does the last sentence fix last year's problem?",
     "choices": [
      "Now light cannot explain a difference.",
      "It says the window plants got music last year.",
      "It moves all the plants to the hall."
     ],
     "answer": "Now light cannot explain a difference.",
     "proof": [
      "This year, we put both groups by the same window, and only one gets music."
     ],
     "hint": "What was different last year besides the music? What changes this year?"
    }
   }
  },
  {
   "type": "page",
   "title": "Section 3, next paragraph",
   "pic": "/pics/fanned-white-envelopes.webp",
   "alt": "A row of plain white envelopes spread out on a table.",
   "text": "Why go to so much trouble? Because people's hopes can change what they see. A doctor who knew a child had received the real vaccine might, without meaning to, describe a mild illness differently. By keeping everyone in the dark, Francis made sure that the only difference between the two groups was the vaccine itself. This kind of test, where neither the patients nor the doctors know who got what, is called a double-blind study.",
   "ask": {
    "q": "Why does the author stop here to ask a question and answer it?",
    "choices": [
     "To give the name for this kind of test",
     "To explain why the plan can be trusted",
     "To show the doctors made up results on purpose"
    ],
    "answer": "To explain why the plan can be trusted",
    "proof": [
     "Because people's hopes can change what they see.",
     "By keeping everyone in the dark, Francis made sure that the only difference between the two groups was the vaccine itself."
    ],
    "pickHint": "Did the doctors mean to get it wrong? Read the answer to the question, and what the plan made sure of.",
    "hint": "A question in an article is often answered right after it. Read the reply, then ask what the plan made sure of.",
    "showWhy": "Hopes can change what a doctor sees. If no one knows who got what, the only difference is the vaccine. That is why we can trust the results.",
    "kind": "job of a paragraph: explains the idea behind the plan (G8-style wrong: true but weaker; one ruled out by the text)",
    "twin": {
     "text": "Two boys judged the cake contest. They did not know who baked which cake. That way, no one could say they picked a friend's cake.",
     "q": "Why does the author add the last sentence?",
     "choices": [
      "To explain why the secret makes the contest fair",
      "To say there were two judges",
      "To show the judges knew who baked every single cake"
     ],
     "answer": "To explain why the secret makes the contest fair",
     "proof": [
      "That way, no one could say they picked a friend's cake."
     ],
     "hint": "Why would judges not be told who made each cake?"
    }
   }
  },
  {
   "type": "page",
   "title": "Section 3, last paragraph",
   "pic": "/pics/g7-lit-polio-line.webp",
   "alt": "A 1954 school hallway: boys in kippot wait in line; at the front a boy with a lollipop and a round button pin gets a shot from a doctor.",
   "text": "The work was enormous. About 20,000 doctors and public health workers, 64,000 school staff and about 220,000 volunteers took part. Teachers kept records, mothers drove children to clinics and the March of Dimes paid the bills with money collected one dime at a time. Each child needed three shots over several weeks, and blood samples were tested in laboratories across the country.",
   "ask": {
    "q": "Section 3 has explained the plan. What does this paragraph add?",
    "choices": [
     "Who paid for the trial, one dime at a time",
     "How huge the job was, with crowds of helpers",
     "That the helpers were mostly doctors"
    ],
    "answer": "How huge the job was, with crowds of helpers",
    "proof": [
     "The work was enormous.",
     "About 20,000 doctors and public health workers, 64,000 school staff and about 220,000 volunteers took part.",
     "Teachers kept records, mothers drove children to clinics and the March of Dimes paid the bills with money collected one dime at a time."
    ],
    "pickHint": "Is this paragraph about one person or one bill? Look at all the numbers. What do they add up to?",
    "hint": "Count the groups of helpers the paragraph names. What does that tell you about the size of the job?",
    "showWhy": "Thousands of doctors and school staff, over two hundred thousand helpers, teachers and parents. The paragraph shows a whole country running the test together.",
    "kind": "job of a paragraph: adds the size of the effort (traps: ruled out, misread)",
    "twin": {
     "text": "Our siyum took a lot of work. Ten boys learned every night for a month. Two fathers set up the tables, and the whole class brought food.",
     "q": "What do the last two sentences add?",
     "choices": [
      "How many people helped with the big job",
      "That only the fathers helped",
      "That just one boy did all the learning for the siyum"
     ],
     "answer": "How many people helped with the big job",
     "proof": [
      "Ten boys learned every night for a month.",
      "Two fathers set up the tables, and the whole class brought food."
     ],
     "hint": "Count who helped. What does that show about the job?"
    }
   }
  },
  {
   "type": "page",
   "title": "Section 4 of 4",
   "pic": "/pics/microphone-on-stand-warm-light.webp",
   "alt": "A microphone on a stand, with soft warm lights behind it.",
   "text": "Then everyone had to wait. Polio season came and went that summer. Francis and his team collected the records of every child who became sick, checked which code number each one had received and counted again and again. The work took almost a year.\n\nOn April 12, 1955, reporters crowded into a hall at the University of Michigan. Francis stepped to the microphone and read the results. The vaccine was safe. And it worked: it prevented most cases of paralytic polio, in the strongest results between 80 and 90 percent of them.",
   "ask": {
    "q": "How does section 4 link back to section 1?",
    "choices": [
     "It tells how long the counting took.",
     "It shows that Salk's small trial near Pittsburgh was enough.",
     "It gives the reply to the question the opening asked."
    ],
    "answer": "It gives the reply to the question the opening asked.",
    "proof": [
     "The vaccine was safe.",
     "And it worked: it prevented most cases of paralytic polio, in the strongest results between 80 and 90 percent of them."
    ],
    "pickHint": "What one question did section 1 ask? Find where section 4 gives the reply.",
    "hint": "Remember the big question from section 1. Find the sentences Francis read at the microphone.",
    "showWhy": "Section 1 asked: did the vaccine really work? Section 4 answers: it was safe, and it worked. The big question gets its answer.",
    "slot": "s4",
    "fill": "the answer: it worked",
    "kind": "link between sections: the last section answers the first (G7: one wrong choice is real but weaker)",
    "twin": {
     "text": "Our article began with Moshe wondering if his new bird feeder would bring birds. For a week, he watched and waited. On Friday, six sparrows landed on it at once.",
     "q": "How does the last sentence link back to the start?",
     "choices": [
      "It gives the reply to what Moshe wondered.",
      "It tells how long he waited.",
      "It shows the new feeder brought no birds at all."
     ],
     "answer": "It gives the reply to what Moshe wondered.",
     "proof": [
      "On Friday, six sparrows landed on it at once."
     ],
     "hint": "What did Moshe want to know at the start? Which sentence tells him?"
    }
   }
  },
  {
   "type": "page",
   "title": "Section 4, the ending",
   "pic": "/pics/g7-lit-polio-line.webp",
   "alt": "In an old school hallway, boys in 1950s clothes wait in a line. A boy with a lollipop gets a shot from a man in a white coat.",
   "picAfter": true,
   "text": "Across America, the news spread within minutes. Car horns honked. Factory whistles blew. Store owners put signs in their windows. In classrooms, teachers stopped the lesson to tell the children. Within hours, the government approved the vaccine, and soon millions of children were lining up for their shots.\n\nThe Polio Pioneers had done something remarkable. Most of them were six, seven and eight years old. Many of them received a shot that turned out to contain nothing at all, and they never complained, because the test needed them too. Without the children who got the placebo, nobody could have known what the vaccine really did. Every one of them helped to protect the children who came after them, including, perhaps, your own grandparents.",
   "ask": {
    "q": "The article could have ended with the cheering. Why does the author end with the Polio Pioneers instead?",
    "choices": [
     "To show how fast the news spread across America",
     "To return to the kids from the opening",
     "To show how young most of the Pioneers were"
    ],
    "answer": "To return to the kids from the opening",
    "proof": [
     "The Polio Pioneers had done something remarkable.",
     "Many of them received a shot that turned out to contain nothing at all, and they never complained, because the test needed them too.",
     "Without the children who got the placebo, nobody could have known what the vaccine really did.",
     "Every one of them helped to protect the children who came after them, including, perhaps, your own grandparents."
    ],
    "pickHint": "Careful: the cheering comes first. Which name from the very first paragraph comes back now?",
    "hint": "Find the name that was on the children's buttons. Then find why even the empty shots counted.",
    "showWhy": "The article opens with children in line and closes with the same Polio Pioneers. It also says what they did: without the empty shots, nobody would know the vaccine worked.",
    "kind": "job of the ending: closes the circle and gives the meaning (trap: the paragraph before)",
    "twin": {
     "text": "Yossi was scared of the deep end of the pool. The swim teacher helped him every day for a month. Last week, Yossi jumped in first.",
     "q": "Why does the text end with Yossi, not the teacher?",
     "choices": [
      "To come back to the boy from the start and show how far he came",
      "To show the teacher helped him",
      "To show Yossi is still scared"
     ],
     "answer": "To come back to the boy from the start and show how far he came",
     "proof": [
      "Last week, Yossi jumped in first."
     ],
     "hint": "Who was in the first sentence? What is different about him now?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/w48-check-source.webp",
   "alt": "In a library, one boy leans over a desk with open books while another boy writes in a notebook.",
   "q": "How is the whole article built? Say it with proof.",
   "answers": [
    {
     "t": "It is built to answer one big question, step by step",
     "ok": true
    },
    {
     "t": "Time order only, one day after the next, from the first test to the last",
     "why": "It jumps back to Salk's earlier test, and stops to explain the placebo. The sections go by job, not only by date."
    },
    {
     "t": "A list of separate facts about polio, one fact in each section",
     "why": "The sections do not just list facts. Each one does a job: problems, plan, work, result."
    }
   ],
   "proofs": [
    {
     "t": "They were helping to answer one question: did Jonas Salk's new vaccine really work?",
     "ok": true,
     "why": "The opening names the question. Every section after it moves toward the answer: the problems, the plan, the result."
    },
    {
     "t": "Some of them were nervous.",
     "why": "That is one detail of the opening scene. It does not show the plan of the whole."
    },
    {
     "t": "Car horns honked.",
     "why": "That is one detail of the cheering near the end."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Blueprint complete! You found the job of every section.",
   "stamp": "Built!",
   "button": "A new article ▶",
   "pic": "/pics/w48-g8u1-opener.webp",
   "alt": "Two boys check a page with red pens beside stacks of a finished school newspaper."
  },
  {
   "type": "case",
   "title": "New article: Three Letters Down",
   "pic": "/pics/s-u08-roman-stone-road.webp",
   "alt": "An old stone road crosses green hills, with a stone arch bridge over a stream.",
   "unseen": true,
   "text": "More than two thousand years ago, the Roman general Julius Caesar had a problem every leader has faced. He needed to send orders to his officers far away. A messenger could be captured. If an enemy read Caesar's plans, a whole army could be lost.\n\nCaesar's answer was simple. He wrote his secret letters with every letter of the alphabet moved three places down. A became D. B became E. A secret way of writing like this is called a cipher.\n\nBut a cipher that shifts every letter by the same amount has a serious weakness. There are only twenty-five possible shifts. An enemy with patience could simply try them all: shift by one, shift by two, shift by three, until a real word appeared.",
   "asks": [
    {
     "q": "Paragraph 1 tells Caesar's problem. What job does paragraph 2 do?",
     "choices": [
      "It tells how the messenger was captured.",
      "It shows how he solved it.",
      "It shows the weak spot in his plan."
     ],
     "answer": "It shows how he solved it.",
     "proof": [
      "Caesar's answer was simple.",
      "He wrote his secret letters with every letter of the alphabet moved three places down."
     ],
     "pickHint": "Paragraph 1 ends in danger. Does paragraph 2 add more danger, or deal with it?",
     "hint": "Find the sentence that turns from the problem to what Caesar did.",
     "showWhy": "Paragraph 1 gives the danger: stolen plans. Paragraph 2 gives Caesar's fix: move every letter three places.",
     "slot": "p2",
     "label": "Paragraph 2:",
     "icon": "what",
     "kind": "job of a section: the solution (trap: the next paragraph's job)",
     "twin": {
      "text": "Every morning, the boys' bikes blocked the yeshiva door. So the menahel built a bike rack by the fence.",
      "q": "What job does the second sentence do?",
      "choices": [
       "It shows how the trouble was solved.",
       "It shows the bikes still block the door.",
       "It says the bikes were left by the door."
      ],
      "answer": "It shows how the trouble was solved.",
      "proof": [
       "So the menahel built a bike rack by the fence."
      ],
      "hint": "What was the trouble? What did the menahel do about it?"
     }
    },
    {
     "q": "What job does paragraph 3 do in the article?",
     "choices": [
      "It repeats the danger from paragraph 1.",
      "It tells how Caesar's officers read the letters.",
      "It shows how someone could break his code."
     ],
     "answer": "It shows how someone could break his code.",
     "proof": [
      "But a cipher that shifts every letter by the same amount has a serious weakness.",
      "There are only twenty-five possible shifts.",
      "An enemy with patience could simply try them all: shift by one, shift by two, shift by three, until a real word appeared."
     ],
     "pickHint": "Does paragraph 3 agree with paragraph 2, or turn against it? What could an enemy do?",
     "hint": "Find what is wrong with Caesar's plan, and what a patient person could do about it.",
     "showWhy": "Paragraph 3 turns with But: the plan has a weak spot. An enemy can try every shift. So the article moves on to breaking codes.",
     "slot": "p3",
     "label": "Paragraph 3:",
     "icon": "glass",
     "kind": "job of a section: the turn (trap: ruled out by the text)",
     "twin": {
      "text": "Our new lock has only three numbers on its dial. A thief with time could try every number.",
      "q": "What job does the second sentence do?",
      "choices": [
       "It shows how the lock could be beaten.",
       "It shows the lock is safe.",
       "It says the dial has three numbers."
      ],
      "answer": "It shows how the lock could be beaten.",
      "proof": [
       "A thief with time could try every number."
      ],
      "hint": "Is the lock safe? What could a patient person do?"
     }
    }
   ],
   "more": [
    {
     "text": "Three hundred years ago, sailors had a problem that cost many lives. At sea, they could tell how far north or south they were by the sun and the stars. But they could not tell how far east or west they had gone. A ship that guessed wrong could crash on rocks in the dark.\n\nThe answer was a clock. A ship could carry a clock set to the time at its home port. At noon, when the sun was highest, sailors compared the two times. Each hour of difference meant the ship had gone a set distance east or west.\n\nBut a clock at sea has a serious weakness. A ship rocks, gets wet and sails from hot places to cold ones. A clock that ran fast or slow by just a few minutes could put a ship many miles off course.",
     "pic": "/pics/old-sailing-ship-at-sea.webp",
     "alt": "An old wooden sailing ship with big cloth sails out on the open sea.",
     "asks": [
      {
       "q": "Paragraph 1 tells the sailors' problem. What job does paragraph 2 do?",
       "choices": [
        "It tells how ships crashed on rocks.",
        "It shows how the problem was solved.",
        "It shows the weak spot in the plan."
       ],
       "answer": "It shows how the problem was solved.",
       "proof": [
        "The answer was a clock.",
        "A ship could carry a clock set to the time at its home port.",
        "At noon, when the sun was highest, sailors compared the two times.",
        "Each hour of difference meant the ship had gone a set distance east or west."
       ],
       "pickHint": "Paragraph 1 ends in danger. Does paragraph 2 add more danger, or deal with it?",
       "hint": "Find the sentence that turns from the problem to the answer.",
       "slot": "p2",
       "icon": "what",
       "label": "Paragraph 2:",
       "kind": "job of a section: the solution (trap: the next paragraph's job)"
      },
      {
       "q": "What job does paragraph 3 do in the article?",
       "choices": [
        "It repeats the danger from paragraph 1.",
        "It tells how sailors used the stars.",
        "It shows what could make the clock plan fail."
       ],
       "answer": "It shows what could make the clock plan fail.",
       "proof": [
        "But a clock at sea has a serious weakness.",
        "A ship rocks, gets wet and sails from hot places to cold ones.",
        "A clock that ran fast or slow by just a few minutes could put a ship many miles off course."
       ],
       "pickHint": "Does paragraph 3 agree with paragraph 2, or turn against it? What could go wrong?",
       "hint": "Find what is wrong with the clock plan, and what could happen to the ship.",
       "slot": "p3",
       "icon": "glass",
       "label": "Paragraph 3:",
       "kind": "job of a section: the turn (trap: ruled out by the text)"
      }
     ]
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last article. You do it alone!",
   "pic": "/pics/t2c-sugar-cubes-white.webp",
   "alt": "A small pile of white sugar cubes.",
   "picAfter": true,
   "unseen": true,
   "text": "# Two Doctors, Two Answers\n\nTwo scientists did more than anyone else to defeat polio: Jonas Salk and Albert Sabin. Both wanted, more than anything, to protect children. And for much of their lives, they disagreed sharply about the right way to do it.\n\nSalk's answer was a killed-virus vaccine. Salk's vaccine was given as a shot. Sabin's answer was a live-virus vaccine. His vaccine was swallowed, often on a sugar cube or as drops on the tongue.\n\nSo who was right? In a way, both of them were. Today, thanks to both vaccines, wild polio has been wiped out in almost every country on earth.",
   "asks": [
    {
     "q": "What job does the first paragraph do?",
     "choices": [
      "It tells how each vaccine was made.",
      "It tells which doctor was right.",
      "It sets up an argument that the rest will explain."
     ],
     "answer": "It sets up an argument that the rest will explain.",
     "proof": [
      "And for much of their lives, they disagreed sharply about the right way to do it."
     ],
     "slot": "p1",
     "label": "Paragraph 1:",
     "icon": "where",
     "kind": "job of a section: sets up the article"
    },
    {
     "q": "How does the middle paragraph build on the first?",
     "choices": [
      "It lays the two plans side by side.",
      "It explains why the two doctors disagreed.",
      "It tells how each vaccine was tested."
     ],
     "answer": "It lays the two plans side by side.",
     "proofAll": true,
     "partNote": "That is one doctor's plan. Now find the other one.",
     "proof": [
      [
       "Salk's answer was a killed-virus vaccine.",
       "Salk's vaccine was given as a shot."
      ],
      [
       "Sabin's answer was a live-virus vaccine.",
       "His vaccine was swallowed, often on a sugar cube or as drops on the tongue."
      ]
     ],
     "slot": "p2",
     "label": "Paragraph 2:",
     "icon": "what",
     "kind": "link between sections"
    },
    {
     "q": "What job does the last paragraph do?",
     "choices": [
      "It lists the countries that are free of polio.",
      "It repeats that the two doctors disagreed sharply.",
      "It settles the argument and shows each man's gift."
     ],
     "answer": "It settles the argument and shows each man's gift.",
     "proof": [
      "In a way, both of them were.",
      "Today, thanks to both vaccines, wild polio has been wiped out in almost every country on earth."
     ],
     "slot": "p3",
     "label": "Paragraph 3:",
     "icon": "when",
     "kind": "job of the ending"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can explain how each section adds to the whole!",
   "pic": "/pics/w48-closing-bow.webp",
   "alt": "At an outdoor table, a boy ties a red ribbon around a stack of finished pages."
  }
 ],
 "next": [
  {
   "text": "How does one bee tell the others where the flowers are?\n\nWhen a honeybee finds good flowers, it flies back to the hive. There, it does a dance. It runs in a straight line while shaking its body, then circles back and does it again. The direction of the run points the way to the flowers. The longer it shakes, the farther away they are.\n\nA scientist named Karl von Frisch spent years watching bees to work this out. In 1973, he won the Nobel Prize for it.\n\nSo the next time a bee buzzes past, remember: it may be on its way to tell the others.",
   "pic": "/pics/honey-bee-pollen-flower.webp",
   "alt": "A honey bee on a purple flower with a yellow center.",
   "asks": [
    {
     "q": "What job does the second paragraph do?",
     "choices": [
      "It tells who found out about the dance.",
      "It answers the opening question.",
      "It tells how a bee flies back to the hive."
     ],
     "answer": "It answers the opening question.",
     "proof": [
      "There, it does a dance.",
      "The direction of the run points the way to the flowers.",
      "The longer it shakes, the farther away they are."
     ],
     "slot": "p2",
     "label": "Paragraph 2:",
     "icon": "what"
    },
    {
     "q": "Why does the article add the paragraph about the scientist?",
     "choices": [
      "To explain how the dance works",
      "To show the facts are well studied",
      "To show that bees can win a Nobel Prize"
     ],
     "answer": "To show the facts are well studied",
     "proof": [
      "A scientist named Karl von Frisch spent years watching bees to work this out."
     ],
     "slot": "p3",
     "label": "Paragraph 3:",
     "icon": "glass"
    },
    {
     "q": "What job does the last paragraph do?",
     "choices": [
      "It brings the reader back to how bees share news.",
      "It adds one more fact about the dance.",
      "It tells how Karl von Frisch won his prize."
     ],
     "answer": "It brings the reader back to how bees share news.",
     "proof": [
      "So the next time a bee buzzes past, remember: it may be on its way to tell the others."
     ],
     "slot": "end",
     "label": "Ending:",
     "icon": "when"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0028",
   "text": "The bus to the Chesed Day was forty minutes late. Yehuda sat on the curb and checked his watch every thirty seconds. They would miss the opening. They would miss the breakfast. Probably the buses were always late on purpose.\n\nNext to him, Pinchas pulled his small Gemara out of his coat and opened it on his knees. \"Forty extra minutes,\" he said happily. \"Do you know how much you can learn in forty minutes?\"\n\nYehuda did not want to know. He wanted the bus. When it finally came around the corner, Pinchas looked almost disappointed. He closed his Gemara at the end of the sugya, not one line sooner.",
   "pic": "/pics/row-of-yellow-buses.webp",
   "alt": "A row of yellow buses parked in a lot.",
   "ask": {
    "q": "How does Yehuda see the wait?",
    "choices": [
     "As wasted time that will make them miss things.",
     "As a chance to learn some Gemara, the same as Pinchas.",
     "As a fun break, the same as Pinchas"
    ],
    "answer": "As wasted time that will make them miss things.",
    "proof": [
     "They would miss the opening.",
     "They would miss the breakfast.",
     "Yehuda sat on the curb and checked his watch every thirty seconds."
    ],
    "hint": "We are with Yehuda first. What does he keep thinking about?",
    "pickHint": "How often does he look at the time? Happy or upset?",
    "slot": "v1",
    "twin": {
     "text": "The rain started just as the boys reached the park. Shimon stamped his foot. \"Now the whole game is ruined!\" His brother Akiva pulled on his boots and ran for the biggest puddle.",
     "q": "How does Shimon see the rain?",
     "choices": [
      "As something that spoils their plans",
      "As a chance to splash in puddles",
      "As good weather for playing a ball game"
     ],
     "answer": "As something that spoils their plans",
     "proof": [
      "Shimon stamped his foot.",
      "Now the whole game is ruined!"
     ],
     "hint": "Look at what Shimon does and says when the rain starts."
    }
   }
  },
  {
   "from": "T-0021",
   "text": "The summer storm knocked out the power on Friday afternoon, two hours before Shabbos. The fridge went quiet. The oven, with the chicken half cooked, went cold. Out on the avenue the traffic lights were dark, and the cars crept through the rain.\n\nMendy's father looked at the clock, then at the sky, then at the chicken. \"We can't finish it here,\" he said. \"But the Golds have a gas stove.\" So Mendy carried the pan three blocks on foot, with a dish towel over it, while the rain came down.\n\nThat Shabbos, both families ate together by candlelight, because it was easier to keep one lit house than two dark ones. Mendy said it was the best Shabbos of the summer.",
   "pic": "/pics/core-math-frac0405-today.webp",
   "alt": "Two boys at a Shabbos table with candles and challah, each holding a piece of kugel.",
   "ask": {
    "q": "Which part of the setting creates the problem?",
    "choices": [
     "The power goes out before Shabbos.",
     "The Golds' stove is three blocks away.",
     "Mendy's family has no chicken to cook."
    ],
    "answer": "The power goes out before Shabbos.",
    "proof": [
     "The summer storm knocked out the power on Friday afternoon,"
    ],
    "hint": "Find the first thing that goes wrong, and when it happens.",
    "pickHint": "What happened to the house two hours before Shabbos?",
    "slot": "where",
    "label": "Setting?",
    "twin": {
     "text": "The heat wave hit on the first day of camp. By noon, the water fountain by the ball field had run dry. Two hundred thirsty boys lined up at the kitchen door.",
     "q": "Which part of the setting creates the problem?",
     "choices": [
      "Very hot weather that empties the fountain",
      "Two hundred boys waiting in line at the kitchen door",
      "The ball field far from the kitchen"
     ],
     "answer": "Very hot weather that empties the fountain",
     "proof": [
      "The heat wave hit on the first day of camp.",
      "By noon, the water fountain by the ball field had run dry."
     ],
     "hint": "Find the first thing that goes wrong, and what caused it."
    }
   }
  },
  {
   "from": "T-0014",
   "text": "Akiva wanted to carve his name into a wooden sign for his room, and he wanted it done by supper. Saba handed him a practice board instead. \"First the letters, then the sign,\" he said. Akiva rolled his eyes and carved the alef in three hard strokes. The wood split down the middle. He threw the knife onto the bench. Saba picked up the two pieces, fitted them together, and said nothing. The next day Akiva came back and asked for another board. He carved one letter all afternoon, shaving thin curls of wood, checking the line, then shaving again. It took him two weeks to finish the sign. It still hangs over his bed, and he says the alef is the best letter on it.",
   "pic": "/pics/read-comp-saba-aron-kodesh.webp",
   "alt": "An old man carves leaves into a wooden aron kodesh door while a boy watches.",
   "ask": {
    "q": "What is the test?",
    "choices": [
     "He hurries his first letter and ruins the board",
     "Saba hands him a practice board instead of the sign he wanted",
     "He rolls his eyes at Saba's advice"
    ],
    "answer": "He hurries his first letter and ruins the board",
    "proof": [
     "The wood split down the middle.",
     "carved the alef in three hard strokes"
    ],
    "hint": "Find the moment things go wrong because of how Akiva worked.",
    "pickHint": "The test is where he slips.",
    "slot": "what",
    "twin": {
     "text": "Yitzy wanted to bake challah alone for the first time. He did not wait for the dough to rise. The challah came out flat and hard as a brick. The next week he waited the whole hour.",
     "q": "What is the test?",
     "choices": [
      "He skips a step, and the bread fails",
      "He bakes challah alone for the first time",
      "He waits the whole hour the next week"
     ],
     "answer": "He skips a step, and the bread fails",
     "proof": [
      "He did not wait for the dough to rise.",
      "The challah came out flat and hard as a brick."
     ],
     "hint": "The test is where he slips. Find the moment things go wrong because of how he worked."
    },
    "proofAll": true
   }
  }
 ]
}));
