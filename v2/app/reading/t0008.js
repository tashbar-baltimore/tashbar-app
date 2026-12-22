/* v2/app/reading/t0008.js: Reading Grade 8, Review Room T-0008 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0008.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0008.L08', game: { game: 'word-tower', skill: 'RDG.RR0008.L08' } }, {
 "id": "rd-t0008",
 "rr": "T-0008",
 "version": 6,
 "skill": "I can pick the evidence that proves a point best, and leave out facts that are true but prove nothing.",
 "builds": [
  "READ.COMP.L09.01 Argument Judge",
  "Grade 7 step: READ.COMP.L08.14 Enough Evidence? (T-0005)"
 ],
 "grade": "8",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/g7-res-source-cards.webp",
   "alt": "A rebbe and two teenage boys lean over three source cards on a library table.",
   "title": "The Fact-Checker",
   "say": "Tomorrow The Beacon prints Yoni Kaplan's feature about a free-loan fund on Linden Street. You are the fact-checker. Every claim needs proof that really proves it. A fact can be true and still not belong.",
   "button": "Start reading"
  },
  {
   "type": "tip",
   "say": "How a fact-checker reads",
   "rows": [
    {
     "slot": "what",
     "say": "Find the claim: what does the writer want you to believe?"
    },
    {
     "slot": "glass",
     "say": "Test each piece of evidence: take it away. Is the claim any weaker? If not, it does not belong, even if it is true."
    },
    {
     "slot": "who",
     "say": "Pick the strongest proof: it speaks right to the claim. One person's story shows something CAN happen, not that it usually does."
    }
   ],
   "button": "Start checking",
   "pic": "/pics/w48-check-source.webp",
   "alt": "A boy compares two open books and a printed page with a magnifying glass while a friend looks on."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 7",
   "pic": "/pics/raindrops-on-window-glass.webp",
   "text": "“Did it rain?” Ima asked. Yossi's coat was wet. A dripping umbrella stood by the door, and the window was streaked with drops.",
   "ask": {
    "q": "Yossi's coat is wet. Is that alone enough to prove it rained?",
    "choices": [
     "No, but two more clues point to rain",
     "Yes: the wet coat proves it rained",
     "No, and nothing else points to rain"
    ],
    "answer": "No, but two more clues point to rain",
    "proof": [
     "A dripping umbrella stood by the door, and the window was streaked with drops."
    ],
    "pickHint": "A coat can get wet in many ways. Is there a second clue?",
    "hint": "One clue can be explained another way. Find more clues that point to rain.",
    "showWhy": "A wet coat could come from a hose. The umbrella and the window point the same way.",
    "kind": "review: is one quote enough (Grade 7)"
   },
   "alt": "Raindrops running down a window on a rainy day.",
   "picAfter": true
  },
  {
   "type": "watch",
   "pic": "/pics/brass-doorbell-on-brick.webp",
   "alt": "A round brass doorbell on an old brick wall.",
   "text": "A Beacon feature by Yoni Kaplan. There is no sign on the house at the corner of Linden Street. There is no office, no computer screen and no line of customers. But every week, three or four people ring the side doorbell, sit at Mr. Yosef Abergel's kitchen table, and leave with a loan. None of them will ever pay a cent of interest. Mr. Abergel runs a gemach, a free-loan fund. The word comes from the Hebrew words gemilus chassadim, acts of kindness.\n\n\"A loan can be a bigger chessed than a gift,\" he told me, pouring me a glass of tea.\n\n\"When you give a man money, he may feel ashamed. When you lend him money, you tell him: I trust you. You will stand on your own feet again.\"",
   "say": "Watch me check one claim: Mr. Abergel trusts the people who borrow from him.",
   "demo": [
    {
     "say": "The claim: Mr. Abergel trusts the people who borrow. I need proof of trust."
    },
    {
     "say": "He poured me a glass of tea. True! But take it away. Is the claim any weaker? No. It does not belong.",
     "mark": "pouring me a glass of tea."
    },
    {
     "say": "He may feel ashamed. Closer, but this is about gifts, not about trust.",
     "mark": "When you give a man money, he may feel ashamed."
    },
    {
     "say": "When you lend him money, you tell him: I trust you. Take this away and the claim falls. That is the strongest proof.",
     "mark": "When you lend him money, you tell him: I trust you."
    }
   ],
   "fill": {
    "slot": "trust",
    "with": "“When you lend him money, you tell him: I trust you.”"
   }
  },
  {
   "type": "page",
   "pic": "/pics/old-shul-interior-wooden-benches.webp",
   "alt": "Inside an old shul: rows of wooden benches, white pillars and a balcony all around.",
   "text": "His gemach began twenty-two years ago with three thousand dollars that his father left him.\n\n\"My father lent money to anyone in shul who asked,\"\n\nMr. Abergel said.\n\n\"He kept the records in a little notebook in his pocket. When he passed away, I found the notebook. Every loan in it had been paid back. Every single one.\"\n\nHe decided to keep his father's fund going. Today it has grown to about forty thousand dollars, mostly from neighbors who heard about it and added to it.",
   "ask": {
    "q": "Yoni wants to show that borrowers can be trusted. Which detail is true but proves nothing about trust?",
    "choices": [
     "How much money the fund began with",
     "Every loan in the old notebook came back",
     "His father lent to anyone in shul who asked, and wrote it down"
    ],
    "answer": "How much money the fund began with",
    "proof": [
     "His gemach began twenty-two years ago with three thousand dollars that his father left him."
    ],
    "hint": "Take each detail away, one at a time. Which one can go without making the claim about trust any weaker?",
    "pickHint": "All three are true. Which one says nothing about how people acted toward the gemach?",
    "slot": "out",
    "fill": "the $3,000 start: true, but proves nothing about trust",
    "kind": "off topic",
    "twin": {
     "text": "Reb Dov's lending library opened in a blue house in 2010. Neighbors leave the books on his porch when they finish. In fifteen years, not one book has gone missing.",
     "q": "The claim: people trust and respect this library. Which detail is true but proves nothing about that?",
     "choices": [
      "The year and place it opened",
      "Not one book has ever gone missing",
      "Neighbors return books to his porch"
     ],
     "answer": "The year and place it opened",
     "proof": [
      "Reb Dov's lending library opened in a blue house in 2010."
     ],
     "hint": "Take each detail away. Which one leaves the claim just as strong?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/dollar-bills-and-coins.webp",
   "alt": "Dollar bills with a few coins on top.",
   "text": "How does a fund with no interest keep going? The answer, Mr. Abergel says, is trust and careful rules. Each borrower signs a simple note that says how much he borrowed and when he will pay it back. Each borrower also brings a guarantor: a friend or relative who promises to pay if the borrower cannot.\n\n\"It is not because I do not trust the borrower,\" he explained.\n\n\"It is because I am taking care of other people's money. The fund belongs to the whole community.\"",
   "ask": {
    "q": "Every borrower must bring a guarantor. Does that mean Mr. Abergel does not trust borrowers? What does he say?",
    "choices": [
     "No. The money belongs to others, so he must guard it",
     "No. A guarantor is just a friend doing a favor",
     "Yes. He makes them sign a note because he does not trust them"
    ],
    "answer": "No. The money belongs to others, so he must guard it",
    "proof": [
     "It is because I am taking care of other people's money.",
     "The fund belongs to the whole community."
    ],
    "hint": "Find his answer after “It is not because I do not trust the borrower.” Whose money is it?",
    "pickHint": "Read his own words. Does he say he was cheated?",
    "kind": "reason",
    "twin": {
     "text": "The shul lends out folding tables for simchos. Each family signs a card when it takes one. “It is not that I do not trust anyone,” said the gabbai. “The tables belong to the whole shul, so I must know where they are.”",
     "q": "Families must sign a card. Does the gabbai distrust them? What does he say?",
     "choices": [
      "No. The tables are everyone's, so he keeps track",
      "No. The tables are his own, so he keeps track",
      "Yes. He makes families sign because he does not trust them"
     ],
     "answer": "No. The tables are everyone's, so he keeps track",
     "proof": [
      "The tables belong to the whole shul, so I must know where they are."
     ],
     "hint": "Find his answer after he says it is not about trust. Whose tables are they?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/brown-wallet-in-pocket.webp",
   "alt": "A brown wallet in a trouser pocket.",
   "text": "The loans are small, usually between five hundred and three thousand dollars. A young couple borrowed money to pay the first month's rent on an apartment. A father who lost his job borrowed enough to pay his bills while he looked for a new one. Three months later he had a new job, and he paid back the loan. A widow borrowed money to fix her roof before the winter. Most borrowers pay back in small amounts each month, often for a year or more.",
   "ask": {
    "q": "Yoni's point: a loan helps a person earn his own living again. Which detail proves it best?",
    "choices": [
     "A father paid his bills while he looked for a new job",
     "Most loans are between $500 and $3,000",
     "Most people pay back a little each month, for a year or more"
    ],
    "answer": "A father paid his bills while he looked for a new job",
    "proof": [
     "Three months later he had a new job, and he paid back the loan.",
     "A father who lost his job borrowed enough to pay his bills while he looked for a new one."
    ],
    "hint": "A size or a monthly payment is true, but does it show anyone earning his own living again? Find the person who got through a hard time and went on.",
    "pickHint": "Look for a person whose life the loan changed.",
    "kind": "strongest",
    "twin": {
     "text": "The tool gemach has lent over two hundred drills. Most tools come back within a week. Last spring, a man who lost his job borrowed a ladder and paint rollers, and started his own painting business.",
     "q": "The point: a gemach helps a person earn his own living again. Which detail proves it best?",
     "choices": [
      "A man used borrowed tools to start earning again",
      "The gemach has lent over two hundred drills",
      "Most tools come back within a week"
     ],
     "answer": "A man used borrowed tools to start earning again",
     "proof": [
      "Last spring, a man who lost his job borrowed a ladder and paint rollers, and started his own painting business."
     ],
     "hint": "Numbers are true, but do they show anyone earning his own living again? Look for one person whose life changed."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-glass-tea-cup-wood.webp",
   "alt": "A glass cup of tea on a wooden table.",
   "text": "The gemach keeps no list of who borrowed, except in Mr. Abergel's own records. Nobody in shul knows who sat at his kitchen table.\n\n\"That is part of the chessed,\" he said.\n\n\"A person who needs help should not also have to feel embarrassed. His secret is safe with me.\"\n\nEven his own children do not know the names in his notebook. I asked whether anyone ever fails to pay. Mr. Abergel was quiet for a moment.\n\n\"Twice in twenty-two years,\" he said.\n\n\"Both times the guarantor paid. Both times, later, the borrower came to me and paid back the guarantor himself. People want to be honest. You only have to give them the chance.\"",
   "ask": {
    "q": "Does the trust pay off? Pick the strongest proof that borrowers live up to it.",
    "choices": [
     "Even the two who failed made it right later",
     "Even his own children do not know the names",
     "The guarantor paid both times, so the fund lost nothing"
    ],
    "answer": "Even the two who failed made it right later",
    "proof": [
     "Both times, later, the borrower came to me and paid back the guarantor himself."
    ],
    "hint": "The guarantor paying proves the guarantor is honest. The claim is about the borrowers. What did the borrowers do later?",
    "pickHint": "Whose honesty is the claim about: the guarantor's or the borrower's?",
    "slot": "repay",
    "fill": "even the two who failed paid back later",
    "kind": "strongest",
    "twin": {
     "text": "The bakery leaves a box of rolls outside, with a jar for coins. Some mornings the jar is short. Often, the next day, a note appears with coins taped to it: “Sorry, I had no change yesterday.”",
     "q": "Does the trust pay off? Pick the strongest proof that customers live up to it.",
     "choices": [
      "Those who come up short make it right later",
      "Some mornings the jar is short",
      "The bakery leaves the rolls outside"
     ],
     "answer": "Those who come up short make it right later",
     "proof": [
      "Often, the next day, a note appears with coins taped to it",
      "“Sorry, I had no change yesterday.”"
     ],
     "hint": "Whose honesty is the claim about? Find what the customers do later."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/coin-stacks-and-jar-sprouts.webp",
   "alt": "Stacks of coins grow taller from left to right, next to a jar full of coins.",
   "text": "I asked him one more question: if no borrower ever pays interest, how did the fund grow from three thousand dollars to forty thousand?\n\n\"Two ways,\" he said, counting on his fingers.\n\n\"First, every dollar that comes back goes right out again to the next family. The same dollar has been lent maybe fifty times. Second, people add to the fund: neighbors who heard about it, and people who borrowed from us years ago, when things are good. They remember the day they sat at this table. That is the interest we collect,\" he smiled.\n\n\"Not money. Gratitude.\"",
   "ask": {
    "q": "The fund grew from $3,000 to $40,000. Which of these does NOT bring any new money into the fund?",
    "choices": [
     "The same dollar was lent again and again",
     "Neighbors who heard about it gave money",
     "Former borrowers later gave to the fund"
    ],
    "answer": "The same dollar was lent again and again",
    "proof": [
     "The same dollar has been lent maybe fifty times.",
     "\"First, every dollar that comes back goes right out again to the next family."
    ],
    "hint": "Lending the same dollar fifty times helps fifty families. But does it add a single new dollar to the fund? Which choices bring money in from outside?",
    "pickHint": "Growth means new money coming in. Which reason brings no new money?",
    "kind": "off topic (subtle)",
    "twin": {
     "text": "The toy gemach began with ten games. Now it has two hundred. “Each game goes out to a new family every week,” said Reb Leib. “But that does not add a single new game. We grew because families bring us the toys they outgrow, and neighbors buy new games for us, too.”",
     "q": "The gemach grew from ten games to two hundred. Which of these does NOT bring in any new games?",
     "choices": [
      "Lending the same games again",
      "Families bring toys they outgrow",
      "Neighbors buy new games for it"
     ],
     "answer": "Lending the same games again",
     "proof": [
      "But that does not add a single new game.",
      "“Each game goes out to a new family every week,” said Reb Leib."
     ],
     "hint": "Growth means new games coming in. Which reason brings in none?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/carpenter-tool-chest.webp",
   "alt": "A wooden tool chest with a saw, a plane and a hammer on top.",
   "text": "Gemachs are not only for money. In our own neighborhood, there are gemachs that lend wedding gowns, baby strollers, folding tables and chairs, medical equipment, and even pacifiers for babies who lose theirs at night. One family on Ridge Avenue runs a gemach that lends tools. Another lends seforim to bochurim who are traveling. Each one began when someone noticed that people around them had a need, and decided to fill it."
  },
  {
   "type": "page",
   "pic": "/pics/core-gm-world-gemara.webp",
   "alt": "A tall stack of brown leather seforim.",
   "text": "The idea is very old. The Torah commands us to lend money to a fellow Jew who needs it, and it forbids charging him interest. The Rambam writes that the highest level of tzedakah is helping a person before he falls, with a loan, or a job, or a partnership, so that he will not need to ask for help at all. A gemach does exactly that. It catches people before they fall.",
   "ask": {
    "q": "Yoni says a gemach is tzedakah at its highest. Which source proves that best?",
    "choices": [
     "The Rambam ranks a loan that stops a fall highest",
     "The Torah forbids charging interest on a loan",
     "The idea of lending goes back many hundreds of years"
    ],
    "answer": "The Rambam ranks a loan that stops a fall highest",
    "proof": [
     "The Rambam writes that the highest level of tzedakah is helping a person before he falls, with a loan, or a job, or a partnership, so that he will not need to ask for help at all."
    ],
    "hint": "The Torah's rule about interest is true, but does it say anything about which tzedakah is highest? Which source ranks the levels?",
    "pickHint": "Which source talks about the highest level?",
    "kind": "strongest source",
    "twin": {
     "text": "Our Sages teach that one who greets every person with a cheerful face is like one who gives him every gift in the world. The Mishnah tells us to receive every person cheerfully. Our school's welcome club greets every new boy at the door.",
     "q": "The claim: a cheerful greeting is worth as much as a big gift. Which source proves that best?",
     "choices": [
      "One teaching sets a smile equal to every gift",
      "The Mishnah says to greet people cheerfully",
      "Our welcome club greets each new boy"
     ],
     "answer": "One teaching sets a smile equal to every gift",
     "proof": [
      "Our Sages teach that one who greets every person with a cheerful face is like one who gives him every gift in the world."
     ],
     "hint": "Two sources say to greet people well. Which one compares a greeting to a gift?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-t-cover-m68.webp",
   "alt": "A study desk in the early morning with an open sefer, a notebook and a pen.",
   "text": "Before I left, I asked Mr. Abergel what he would say to a boy my age. He thought about it.\n\n\"Start small,\" he said.\n\n\"Lend your pencil. Lend your time. Pay back what you borrow, on the day you promised, even if nobody reminds you. When you are older, you will have something better than money. You will have a good name, and people will trust you.\"\n\nThen he took out his father's little notebook, and showed me the last page. In neat handwriting, the last line said: “Paid in full.”",
   "ask": {
    "q": "Why does Yoni end with the last line of the father's notebook? Pick what the ending suggests, then prove it.",
    "choices": [
     "Trust that is given is repaid, and builds a name",
     "It shows the fund is finished, since the last loan was paid",
     "It shows his father kept better records than he does"
    ],
    "answer": "Trust that is given is repaid, and builds a name",
    "proof": [
     "“Paid in full.”",
     "You will have a good name, and people will trust you."
    ],
    "hint": "Think about the whole feature: trust, then honesty. What does “Paid in full” say about the people his father trusted?",
    "pickHint": "What has the whole feature been about?",
    "kind": "author's ending",
    "proofAll": true,
    "partNote": "Good: that shows the trust was paid back. Now find the words about a good name.",
    "twin": {
     "text": "Yaakov's article about the shul's old clock ends this way. Reb Chaim wound it every Friday for forty years. On his last Friday, he handed the key to his grandson. “Now it is your turn,” he said.",
     "q": "Why does the writer end with the key? Pick what the ending suggests, then prove it.",
     "choices": [
      "A duty of care passes on to the next generation",
      "It shows Reb Chaim was tired and wanted a rest",
      "It shows the grandson needs a lesson in winding"
     ],
     "answer": "A duty of care passes on to the next generation",
     "proof": [
      "he handed the key to his grandson",
      "Now it is your turn"
     ],
     "proofAll": true,
     "partNote": "Good: that shows the key passing on. Now find what he tells his grandson.",
     "hint": "Think about who gets the key, and what Reb Chaim says when he gives it."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-glass-tea-cup-wood.webp",
   "alt": "A glass cup of tea on a wooden table.",
   "q": "Does Mr. Abergel's trust pay off? Say it with the strongest proof.",
   "answers": [
    {
     "t": "Yes: even borrowers who failed paid it back",
     "ok": true
    },
    {
     "t": "No: twice in twenty-two years, borrowers failed",
     "why": "They failed at first, but later paid back the guarantor."
    },
    {
     "t": "Yes: the guarantors pay, so he loses nothing",
     "why": "That proves the guarantors honest, not the borrowers."
    }
   ],
   "proofs": [
    {
     "t": "Both times, later, the borrower came to me and paid back the guarantor himself.",
     "ok": true,
     "why": "The borrowers themselves kept faith."
    },
    {
     "t": "Both times the guarantor paid.",
     "why": "True, but it is about the guarantors."
    },
    {
     "t": "He kept the records in a little notebook in his pocket.",
     "why": "True, but it says nothing about who pays back."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Case checked!",
   "stamp": "Checked!",
   "pic": "/pics/t2c-fountain-pen-blank-page.webp",
   "alt": "A fountain pen resting on a blank page."
  },
  {
   "type": "case",
   "title": "New case: Eli's credit card column",
   "pic": "/pics/credit-card-chip.webp",
   "alt": "A blue plastic bank card with a gold chip, close up.",
   "text": "Credit cards also have an interesting history. Cards are very popular. Millions of people carry one in their wallets. I will admit one thing. A card that is not paid in full costs a lot of interest. But the answer is simple: pay the whole bill every month, and the interest is zero. My brother has done this for four years and has never paid a cent of interest. A rule that simple can be taught in one afternoon.",
   "asks": [
    {
     "q": "Eli's claim: a credit card is a useful tool for a young man today. Which of his facts is true but proves nothing about that?",
     "choices": [
      "How many people carry a card",
      "Paying the whole bill means no interest",
      "His brother has never paid interest"
     ],
     "answer": "How many people carry a card",
     "proof": [
      "Millions of people carry one in their wallets.",
      "Cards are very popular."
     ],
     "hint": "Take each fact away, one at a time. Which one can go without making Eli's claim weaker?",
     "pickHint": "All three are true. Which one does not help a young man decide about a card today?",
     "slot": "hist",
     "label": "Does not belong",
     "icon": "what",
     "kind": "off topic",
     "twin": {
      "text": "Chaim writes that a bike is the best ride to yeshiva. Many boys in his class own a bike. A bike costs nothing to run, and the ride takes him only ten minutes.",
      "q": "Chaim's claim: a bike is the best ride to yeshiva. Which fact proves nothing about that?",
      "choices": [
       "How many boys own a bike",
       "A bike costs nothing to run",
       "His ride takes only ten minutes"
      ],
      "answer": "How many boys own a bike",
      "proof": [
       "Many boys in his class own a bike."
      ],
      "hint": "Take each fact away, one at a time. Which one can go without making Chaim's claim weaker?"
     }
    },
    {
     "q": "His brother has paid in full for four years. What does that story really show?",
     "choices": [
      "It can work for one careful person",
      "Most young men can pay in full every time",
      "Cards never charge interest to anyone"
     ],
     "answer": "It can work for one careful person",
     "proof": [
      "My brother has done this for four years and has never paid a cent of interest."
     ],
     "hint": "One brother is one story. Does one person show what most boys will do?",
     "pickHint": "Is it about one person, or about most people?",
     "slot": "one",
     "label": "What it shows",
     "icon": "who",
     "kind": "one story",
     "twin": {
      "text": "Reuven says boys do not need alarm clocks. His cousin has woken up on time without one for three years. So, Reuven writes, any boy can.",
      "q": "His cousin wakes on time without a clock. What does that story really show?",
      "choices": [
       "It can work for one person",
       "Most boys can wake without a clock",
       "Alarm clocks never work"
      ],
      "answer": "It can work for one person",
      "proof": [
       "His cousin has woken up on time without one for three years."
      ],
      "hint": "One cousin is one story. Does one person show what most boys will do?"
     }
    }
   ],
   "more": [
    {
     "text": "Swimming has been part of the Olympic Games since the first modern Games in 1896. Every boy should learn to swim before he turns ten. A boy who can swim is safer near any lake, pool or beach. Lessons at the community pool cost little and take only a few weeks. My cousin learned at seven, and he has never been afraid of the water since. A skill that keeps a boy safe for life is worth a few weeks.",
     "pic": "/pics/outdoor-swimming-pool.webp",
     "alt": "An empty outdoor swimming pool with clear blue water.",
     "asks": [
      {
       "q": "Avi's claim: every boy should learn to swim before he turns ten. Which of his facts is true but proves nothing about that?",
       "choices": [
        "How long swimming has been in the Olympics",
        "A boy who swims is safer near water",
        "His cousin is not afraid of the water"
       ],
       "answer": "How long swimming has been in the Olympics",
       "proof": [
        "Swimming has been part of the Olympic Games since the first modern Games in 1896."
       ],
       "pickHint": "All three are true. Which one does not help a boy decide about learning to swim?",
       "hint": "Take each fact away, one at a time. Which one can go without making Avi's claim weaker?",
       "slot": "hist",
       "icon": "what",
       "label": "Does not belong",
       "kind": "off topic"
      },
      {
       "q": "His cousin learned at seven. What does that story really show?",
       "choices": [
        "It worked for one boy",
        "Every boy who learns young loses his fear",
        "No boy can learn after age ten"
       ],
       "answer": "It worked for one boy",
       "proof": [
        "My cousin learned at seven, and he has never been afraid of the water since."
       ],
       "pickHint": "Is it about one boy, or about most boys?",
       "hint": "One cousin is one story. Does one boy show what most boys will do?",
       "slot": "one",
       "icon": "who",
       "label": "What it shows",
       "kind": "one story"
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
   "title": "Last case. You check it alone.",
   "pic": "/pics/core-math-pv0401-today.webp",
   "alt": "A boy on a step stool looks along a long shelf of seforim.",
   "picAfter": true,
   "unseen": true,
   "text": "Letter to The Beacon: Our Yeshiva Needs a Seforim Gemach, by Shimon Levi. Every Elul, new boys arrive without the seforim they need. Last year Rabbi Weiss counted nineteen boys sharing one Mishnah Berurah in the back of the beis medrash. A full set costs more than two hundred dollars, and a new boy's family has already paid for travel and dorm fees. Our yeshiva was founded ninety years ago by Rabbi Weiss's grandfather. When the Ridge Avenue shul opened a seforim gemach three years ago, the line of boys sharing seforim there disappeared within one month. The gabbai says not one sefer has been lost. A gemach would not cost the yeshiva a dollar: graduates have offered to donate their old sets.",
   "asks": [
    {
     "q": "One sentence in Shimon's letter is true but proves nothing for his case. Which one?",
     "choices": [
      "When the yeshiva was founded, and by whom",
      "The price of a full set",
      "What happened at the Ridge Avenue shul"
     ],
     "answer": "When the yeshiva was founded, and by whom",
     "proof": [
      "Our yeshiva was founded ninety years ago by Rabbi Weiss's grandfather."
     ],
     "slot": "out",
     "label": "Does not belong",
     "icon": "what",
     "kind": "off topic"
    },
    {
     "q": "Which detail is the strongest proof that a gemach would actually fix the problem?",
     "choices": [
      "A shul that tried it saw sharing end",
      "Nineteen boys had to share one sefer there",
      "Seforim cost a lot of money for a boy"
     ],
     "answer": "A shul that tried it saw sharing end",
     "proof": [
      "When the Ridge Avenue shul opened a seforim gemach three years ago, the line of boys sharing seforim there disappeared within one month."
     ],
     "slot": "best",
     "label": "Strongest proof",
     "icon": "glass",
     "kind": "strongest"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can tell proof from a fact that only looks like proof!",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five older boys in kippot stand together in their school newsroom with a clipboard and notebooks."
  }
 ],
 "next": [
  {
   "text": "The Chair Gemach on Glen Avenue, by Moshe Dahan. The Weisz family's chair gemach saves our neighborhood real money. Last spring Mr. Katz borrowed sixty chairs for his son's bar mitzvah, and he says it saved him three hundred dollars. The Weisz family has lived on Glen Avenue for twenty years. Their logbook shows 214 loans last year; a rental company would have charged those families more than twenty thousand dollars in all.",
   "pic": "/pics/core-math-num0501-today.webp",
   "alt": "Boys set up folding chairs in rows in a simcha hall.",
   "asks": [
    {
     "q": "Which evidence best shows the gemach helps many families, not only one?",
     "choices": [
      "The logbook of all last year's loans",
      "Mr. Katz's bar mitzvah",
      "The Weisz family's twenty years on the street"
     ],
     "answer": "The logbook of all last year's loans",
     "proof": [
      "Their logbook shows 214 loans last year; a rental company would have charged those families more than twenty thousand dollars in all."
     ],
     "slot": "whole",
     "label": "Strongest proof",
     "icon": "glass"
    },
    {
     "q": "Which detail is true but says nothing about saving money?",
     "choices": [
      "How long the Weisz family has lived on Glen Avenue",
      "What a rental company would charge",
      "The three hundred dollars Mr. Katz saved"
     ],
     "answer": "How long the Weisz family has lived on Glen Avenue",
     "proof": [
      "The Weisz family has lived on Glen Avenue for twenty years."
     ],
     "slot": "out",
     "label": "Does not belong",
     "icon": "what"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0049",
   "text": "Dovid's backpack weighed a ton. Up the hill he huffed and puffed: step, step, stop. Step, step, stop. At the top, he dropped it with a thud and flopped onto the grass.",
   "pic": "/pics/blue-school-backpack.webp",
   "alt": "A blue school backpack full of pencils and supplies.",
   "ask": {
    "q": "His backpack weighed a ton. What does that stretch tell you?",
    "choices": [
     "It felt very, very heavy to him.",
     "He packed every book he owned that day.",
     "He was carrying it for a friend."
    ],
    "answer": "It felt very, very heavy to him.",
    "proof": [
     "he dropped it with a thud and flopped onto the grass."
    ],
    "pickHint": "Could a boy carry a real ton? Read what he did at the top.",
    "hint": "Tap what Dovid did at the top.",
    "slot": "ton",
    "icon": "what",
    "label": "weighed a ton:",
    "twin": {
     "text": "Ari had waited forever for the bus. He tapped his foot and checked his watch again and again. It was ten minutes late.",
     "q": "Ari waited forever. What does that stretch tell you?",
     "choices": [
      "The wait felt very long to him.",
      "He really waited for years and years.",
      "The bus came right on time."
     ],
     "answer": "The wait felt very long to him.",
     "proof": [
      "He tapped his foot and checked his watch again and again."
     ],
     "hint": "Could anyone wait forever? Read what Ari did while he stood there."
    }
   }
  },
  {
   "from": "T-0042",
   "text": "Text A, from “Oyster Reefs: The Bay's Water Filter”: An oyster does not look like much. It is a lumpy gray shell that sits on the bottom of the bay and never moves. Yet this quiet creature does one of the most important jobs in the Chesapeake. It cleans the water. A single adult oyster can filter up to about 50 gallons of water a day. That is more than a bathtub full.\n\nText B, from “A Waterman's Year”: When the water turns cold, the crabs bury themselves in the mud, and oyster season begins. Standing at the edge of a rocking boat, the waterman opens the tongs, closes them on the bottom and pulls up a load of oysters and shell. Then he sorts them by hand, throwing back any that are too small.",
   "pic": "/pics/boat-on-tidal-flat.webp",
   "alt": "A wooden boat resting on the wet sand at the edge of the sea.",
   "ask": {
    "q": "What does each author put in front?",
    "choices": [
     "Text A: what the oyster does; Text B: the man's work",
     "Text A: the oyster's gray shell; Text B: the start of oyster season",
     "Text A: a bathtub of water; Text B: crabs in the mud"
    ],
    "answer": "Text A: what the oyster does; Text B: the man's work",
    "proof": [
     [
      "It cleans the water.",
      "Yet this quiet creature does one of the most important jobs in the Chesapeake.",
      "A single adult oyster can filter up to about 50 gallons of water a day."
     ],
     [
      "Standing at the edge of a rocking boat, the waterman opens the tongs, closes them on the bottom and pulls up a load of oysters and shell.",
      "Then he sorts them by hand, throwing back any that are too small."
     ]
    ],
    "proofAll": true,
    "partNote": "Yes, that is one author. Now find the other one's focus.",
    "pickHint": "Who or what is doing things in Text A? Who is doing things in Text B?",
    "hint": "Find one sentence about the oyster's work, and one about the man's.",
    "showWhy": "Text A follows the oyster and its job, cleaning water. Text B follows the man at work. Same animal, two focuses.",
    "slot": "focus",
    "label": "Focus:",
    "icon": "what",
    "kind": "focus of each author (proofAll)",
    "twin": {
     "text": "Text A, from a science page: A honeybee visits up to 100 flowers on one trip. It carries nectar home in a special stomach. Back in the hive, other bees fan the nectar with their wings until it turns into honey.\n\nText B, from a farmer's diary: Before sunrise I pull on my veil and gloves. I lift each frame from the hive slowly, so the bees stay calm. By noon my arms ache, but the jars on my shelf are full.",
     "q": "What does each author put in front?",
     "choices": [
      "Text A: the farmer's work; Text B: what bees do",
      "Text A: the bees' wings; Text B: the full jars",
      "Text A: what bees do; Text B: the farmer's work"
     ],
     "answer": "Text A: what bees do; Text B: the farmer's work",
     "proof": [
      [
       "Back in the hive, other bees fan the nectar with their wings until it turns into honey.",
       "A honeybee visits up to 100 flowers on one trip.",
       "It carries nectar home in a special stomach."
      ],
      [
       "I lift each frame from the hive slowly, so the bees stay calm.",
       "Before sunrise I pull on my veil and gloves.",
       "By noon my arms ache, but the jars on my shelf are full."
      ]
     ],
     "proofAll": true,
     "partNote": "Yes, that is one text. Now find the other one's focus.",
     "hint": "Text A comes first. Who is doing things in Text A, and who in Text B?"
    }
   }
  },
  {
   "from": "T-0035",
   "text": "More than two thousand years ago, the Roman general Julius Caesar had a problem every leader has faced. He needed to send orders to his officers far away. A messenger could be captured. If an enemy read Caesar's plans, a whole army could be lost.\n\nCaesar's answer was simple. He wrote his secret letters with every letter of the alphabet moved three places down. A became D. B became E. A secret way of writing like this is called a cipher.\n\nBut a cipher that shifts every letter by the same amount has a serious weakness. There are only twenty-five possible shifts. An enemy with patience could simply try them all: shift by one, shift by two, shift by three, until a real word appeared.",
   "pic": "/pics/s-u08-roman-stone-road.webp",
   "alt": "An old stone road crosses green hills, with a stone arch bridge over a stream.",
   "ask": {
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
   }
  }
 ]
}));
