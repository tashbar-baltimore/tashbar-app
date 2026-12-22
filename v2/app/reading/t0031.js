/* v2/app/reading/t0031.js: Reading Grade 3, Review Room T-0031 (version 4) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0031.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0031.L03', game: { game: 'word-tower', skill: 'RDG.RR0031.L03' } }, {
 "id": "rd-t0031",
 "rr": "T-0031",
 "version": 4,
 "skill": "I can tell how the sentences and parts of an article link together: one causes the next, one comes after the next, or one compares.",
 "builds": [
  "Grade 2: READ.COMP.L03.02 Text Tools (T-0030)",
  "Grade 3: Prove it with the text (T-0003)"
 ],
 "grade": "3",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-w13-question-today.webp",
   "alt": "Four boys rake fall leaves on their street; one holds up a red leaf and wonders.",
   "title": "Why Do Leaves Change Color?",
   "say": "Every fall, the leaves turn red and gold. Why? This article answers in a chain of links. Find each link!",
   "button": "Open the article"
  },
  {
   "type": "tip",
   "say": "Three kinds of links",
   "rows": [
    {
     "slot": "what",
     "say": "Cause: one thing makes another happen. Look for because, so, that is why."
    },
    {
     "slot": "when",
     "say": "Order: one thing comes after another. Look for first, then, little by little, at last."
    },
    {
     "slot": "glass",
     "say": "Compare: the author says a thing is like something you know, so you can picture it."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-silver-chain-links.webp",
   "alt": "A silver metal chain, its links joined one to the next."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 2",
   "pic": "/pics/t2c-turtle-head-in-pond.webp",
   "picAfter": true,
   "alt": "A turtle pokes its head out of calm gray pond water.",
   "text": "# What Turtles Eat\n\nIn summer, a turtle swims in the pond. It eats bugs and plants.\n\n# Turtles in Winter\n\nIn winter, the turtle digs into the mud. It rests there until spring.",
   "ask": {
    "q": "Where does the turtle stay in winter? Use the headings.",
    "choices": [
     "Down in the mud",
     "Swimming in the warm summer sun",
     "Next to the bugs and plants it eats"
    ],
    "answer": "Down in the mud",
    "proof": [
     "In winter, the turtle digs into the mud."
    ],
    "pickHint": "Find the heading about winter first. Then read under it.",
    "hint": "Skip the part about food. Read the part whose heading says winter.",
    "showWhy": "Under Turtles in Winter, it says the turtle digs into the mud.",
    "kind": "review: use headings to find a fact fast (Grade 2)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/green-leaf-light-shining-through.webp",
   "alt": "A green leaf up close, with light shining through it.",
   "text": "A leaf is like a little kitchen. It makes food for the tree. To cook, the leaf needs sunlight, water and air.\n\nA green material inside the leaf catches the sunlight. This green material is called chlorophyll. Chlorophyll is what makes a leaf look green.",
   "say": "Watch me find the links.",
   "demo": [
    {
     "say": "Like is a compare word.",
     "mark": "A leaf is like a little kitchen."
    },
    {
     "say": "A leaf is compared to a kitchen, so I can picture it making food.",
     "mark": "A leaf is like a little kitchen."
    },
    {
     "say": "The next sentences keep the kitchen going: to cook, the leaf needs sunlight, water and air. Each sentence links to the one before it.",
     "mark": "To cook, the leaf needs sunlight, water and air."
    },
    {
     "say": "Now a cause: why is a leaf green? This sentence tells me. Chlorophyll makes it green.",
     "mark": "Chlorophyll is what makes a leaf look green."
    },
    {
     "say": "So the leaf is like a kitchen, and chlorophyll is the cause of the green. Two links found!",
     "mark": "A leaf is like a little kitchen.|Chlorophyll is what makes a leaf look green."
    }
   ],
   "fill": {
    "slot": "like",
    "with": "a kitchen"
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-w13-question-today.webp",
   "alt": "Boys in the fall leaves; one holds up a red leaf.",
   "text": "Every fall, the trees on our street put on a show. Green leaves turn yellow, orange and bright red. Then they float down to the ground.\n\nWhy does this happen?",
   "ask": {
    "q": "How does the author begin the article?",
    "choices": [
     "With the reason the leaves float down to the ground",
     "With a question the rest of the article answers",
     "With a list of colors: first yellow, then orange, then red"
    ],
    "answer": "With a question the rest of the article answers",
    "proof": [
     "Why does this happen?"
    ],
    "pickHint": "Look at the very last line. How does it end?",
    "hint": "Think about what the rest of the article does. What does the opening set up?",
    "kind": "how the opening links to the rest",
    "twin": {
     "text": "Some days, little balls of ice fall from the sky. They bounce on cars and on the grass. What makes hail?",
     "q": "How does the author begin this article?",
     "choices": [
      "With a question the article will answer",
      "With the reason hail bounces on cars",
      "With a list of what ice does: first cars, then grass"
     ],
     "answer": "With a question the article will answer",
     "proof": [
      "What makes hail?"
     ],
     "hint": "Look at the last line. What does the writer want you to wonder?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/lone-tree-in-field.webp",
   "alt": "A big green tree stands alone in a green field.",
   "text": "In the summer, the days are long and sunny. The leaf makes lots of chlorophyll, so the green covers up every other color.",
   "ask": {
    "q": "Why can't we see yellow or orange in a summer leaf?",
    "choices": [
     "A summer leaf has no other colors yet.",
     "So much chlorophyll hides them.",
     "The long sunny days make the other colors fade."
    ],
    "answer": "So much chlorophyll hides them.",
    "proof": [
     "so the green covers up every other color."
    ],
    "pickHint": "Find the link word so. What comes after it is the effect.",
    "hint": "The part before so is the cause. The part after so tells what we see.",
    "slot": "cause",
    "fill": "chlorophyll",
    "kind": "cause and effect (link word: so)",
    "twin": {
     "text": "Snow fell all night long. By morning, the snow was deep, so the grass was hidden under a white blanket.",
     "q": "Why can't we see the grass in the morning?",
     "choices": [
      "A thick white layer covers it",
      "The grass died in the cold of the night",
      "It is too dark to see it"
     ],
     "answer": "A thick white layer covers it",
     "proof": [
      "By morning, the snow was deep, so the grass was hidden under a white blanket."
     ],
     "hint": "Find the link word so. The part before it is the cause."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/leaf-green-turning-colours.webp",
   "alt": "A maple leaf that is part green, part red and part yellow.",
   "text": "In the fall, the days get shorter and the nights get cooler. The tree gets ready to rest for the winter. It stops making new chlorophyll.\n\nLittle by little, the green fades away.",
   "ask": {
    "q": "What happens to the green, once the tree stops making chlorophyll?",
    "choices": [
     "It fades away fast.",
     "It gets ready to rest for the winter.",
     "It slowly goes away."
    ],
    "answer": "It slowly goes away.",
    "proof": [
     "Little by little, the green fades away."
    ],
    "pickHint": "Does the green go fast or slow? Look for order words.",
    "hint": "Look for order words that tell how fast the change happens.",
    "slot": "order",
    "fill": "green fades",
    "kind": "sequence (link words: little by little)",
    "twin": {
     "text": "In spring, the sun shines on the snowman. First, its carrot nose falls off. Then, bit by bit, the snowman melts into a puddle.",
     "q": "What happens to the snowman once the sun shines?",
     "choices": [
      "It slowly turns into water",
      "It melts all at once",
      "It grows a new carrot nose"
     ],
     "answer": "It slowly turns into water",
     "proof": [
      "Then, bit by bit, the snowman melts into a puddle."
     ],
     "hint": "Look for order words that tell how fast it happens."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-yellow-orange-beech-leaves.webp",
   "alt": "A branch of leaves, some still green and many turned yellow and orange.",
   "text": "Now we can see colors that were hiding in the leaf all summer long. Yellow and orange were there the whole time! The green was just covering them up.",
   "ask": {
    "q": "How does this part link to the summer part?",
    "choices": [
     "It tells why the leaf made so much chlorophyll.",
     "It shows what was under the green all along.",
     "It shows that green was the leaf's only color."
    ],
    "answer": "It shows what was under the green all along.",
    "proof": [
     "Yellow and orange were there the whole time!",
     "The green was just covering them up."
    ],
    "proofAll": true,
    "partNote": "Yes, that is one. Find the other sentence that points back to summer.",
    "pickHint": "Remember summer: the green covered up every other color. What do we see now?",
    "hint": "Two sentences point back to summer. Think about what was covered up then.",
    "kind": "link back to an earlier part",
    "twin": {
     "text": "The rock by the river looked plain and gray. Then Shaul cracked it open. Inside, it was full of purple crystals! They were there all along, under the gray.",
     "q": "How does the end link back to the start?",
     "choices": [
      "It shows what was inside the plain rock",
      "It tells about a different rock",
      "It says the river washed the gray off the rock"
     ],
     "answer": "It shows what was inside the plain rock",
     "proof": [
      "Inside, it was full of purple crystals!",
      "They were there all along, under the gray."
     ],
     "hint": "The start says the rock looked plain. What did the end find?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-red-maple-leaves-branch.webp",
   "alt": "Bright red maple leaves on thin branches.",
   "text": "Some trees, like maples, also make a brand new color in the fall. Sugar gets trapped in their leaves, and the leaf uses it to make a new red color. That is why some maple trees turn bright red.",
   "ask": {
    "q": "Why do some maple trees turn bright red?",
    "choices": [
     "Red was hiding under the green all summer.",
     "Cold nights paint the leaves red.",
     "The leaf makes red from what is trapped inside it."
    ],
    "answer": "The leaf makes red from what is trapped inside it.",
    "proof": [
     "Sugar gets trapped in their leaves, and the leaf uses it to make a new red color."
    ],
    "pickHint": "That is why points back to a reason. Read the sentence just before it.",
    "hint": "Find what the maple leaf uses to make the red.",
    "kind": "cause and effect (link words: that is why); trap: red was hiding",
    "twin": {
     "text": "In the fall, a squirrel buries lots of nuts. In winter, it forgets some of them. In spring, those nuts sprout. That is why little oak trees pop up all over the yard.",
     "q": "Why do little oak trees pop up all over the yard?",
     "choices": [
      "Nuts the squirrel forgot start to grow",
      "The squirrel plants trees on purpose",
      "The squirrel eats every single nut that it buries"
     ],
     "answer": "Nuts the squirrel forgot start to grow",
     "proof": [
      "In winter, it forgets some of them.",
      "In spring, those nuts sprout."
     ],
     "hint": "That is why points back. Read the sentences just before it."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-leaf-falling-by-trunk.webp",
   "alt": "One brown leaf falls through the air beside a tree trunk.",
   "text": "At last, a thin wall grows where the leaf meets the branch. The leaf cannot get water anymore. It dries up and falls to the ground.",
   "ask": {
    "q": "What happens right after the thin wall grows?",
    "choices": [
     "The leaf gets nothing to drink.",
     "The leaf falls to the ground at once.",
     "The branch gives the leaf more water."
    ],
    "answer": "The leaf gets nothing to drink.",
    "proof": [
     "The leaf cannot get water anymore."
    ],
    "pickHint": "At last starts the last step. What comes next, right after the wall?",
    "hint": "Steps come in order. Find the step that comes before the leaf dries up.",
    "kind": "sequence (link words: at last)",
    "twin": {
     "text": "First, Shimi plants a bean seed in a cup. Next, he waters it every day. After a week, a tiny green shoot pokes out of the dirt.",
     "q": "What happens right after Shimi plants the seed?",
     "choices": [
      "He gives it a drink each day",
      "A green shoot comes up",
      "He picks out a big cup for the bean seed"
     ],
     "answer": "He gives it a drink each day",
     "proof": [
      "Next, he waters it every day."
     ],
     "hint": "Find the order words. Which one comes right after First?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-new-spring-leaves-twig.webp",
   "alt": "Small new green leaves opening on a twig.",
   "text": "Remember: a leaf is like a little kitchen.\n\nThe tree is not sick. It is resting. In the spring, new green leaves will grow, and the kitchen will start cooking again.",
   "ask": {
    "q": "The article ends with a kitchen. What does that link back to?",
    "choices": [
     "The part about the sugar trapped in maple leaves",
     "The first part, where the leaf is compared to a place that makes food",
     "The question about leaves at the very beginning of it"
    ],
    "answer": "The first part, where the leaf is compared to a place that makes food",
    "proof": [
     "Remember: a leaf is like a little kitchen.",
     "the kitchen will start cooking again."
    ],
    "pickHint": "Where else in the article did you read about a kitchen?",
    "hint": "The last sentence uses a word from much earlier. Which part used it first?",
    "kind": "compare carried to the end",
    "twin": {
     "text": "Our class planted a garden. At the start, Rebbi said it was like a tiny farm. We grew beans and peas. At the end of summer, our tiny farm gave a big basket of food.",
     "q": "The article ends with a tiny farm. What does that link back to?",
     "choices": [
      "The opening, where Rebbi says the garden is like a small place that grows food",
      "The beans and peas the class grew",
      "The big basket of food at the end"
     ],
     "answer": "The opening, where Rebbi says the garden is like a small place that grows food",
     "proof": [
      "At the start, Rebbi said it was like a tiny farm.",
      "At the end of summer, our tiny farm gave a big basket of food."
     ],
     "hint": "Where did you first read about a farm?",
     "proofAll": true
    },
    "proofAll": true,
    "partNote": "Yes, that is one. Find the sentence that gives the kitchen its start."
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-yellow-orange-beech-leaves.webp",
   "alt": "A branch of leaves, some still green and many turned yellow and orange.",
   "q": "Why do leaves turn yellow and orange in the fall? Say it with proof.",
   "answers": [
    {
     "t": "They had those colors all along, under the green",
     "ok": true
    },
    {
     "t": "Cold nights paint new colors on them",
     "why": "The colors were in the leaf all summer."
    },
    {
     "t": "The sun turns them yellow",
     "why": "The page says the colors were hiding all summer."
    }
   ],
   "proofs": [
    {
     "t": "Now we can see colors that were hiding in the leaf all summer long.",
     "ok": true,
     "why": "The colors were hiding, and now we see them."
    },
    {
     "t": "Then they float down to the ground.",
     "why": "That tells what happens after the colors change."
    },
    {
     "t": "That is why some maple trees turn bright red.",
     "why": "That is about red, not yellow and orange."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You found every link in the chain!",
   "stamp": "Linked!",
   "button": "A new article ▶",
   "pic": "/pics/core-w13-notes-today.webp",
   "alt": "Two boys at a library table: one writes notes, the other points to a book with leaf pictures."
  },
  {
   "type": "case",
   "title": "New article: Maple Seeds Fly",
   "pic": "/pics/maple-seeds-winged.webp",
   "alt": "A bunch of dry maple seeds with thin wings hanging from a twig.",
   "unseen": true,
   "text": "A maple tree cannot walk, so it sends its seeds away on wings. First, the seeds grow in pairs. In late spring, they dry out. Then the wind pulls them off.\n\nEach seed spins like a tiny helicopter. Because it spins, it falls slowly. The wind can carry it far away.",
   "asks": [
    {
     "q": "What problem do the wings solve?",
     "choices": [
      "It can't move, so its seeds have to travel.",
      "Its seeds dry out in late spring.",
      "The wind has to pull the seeds off the branch."
     ],
     "answer": "It can't move, so its seeds have to travel.",
     "proof": [
      "A maple tree cannot walk,"
     ],
     "pickHint": "Find the link word so in the first sentence. What comes before it is the cause.",
     "hint": "The part before so is the cause. What is the tree's problem?",
     "slot": "cause",
     "label": "Cause:",
     "icon": "what",
     "kind": "cause (link word: so)",
     "twin": {
      "text": "A baby bird cannot fly yet, so its father brings it food. He drops worms right into its open beak.",
      "q": "What problem does the father solve?",
      "choices": [
       "The baby can't go out to get food",
       "The worms are too big to eat",
       "The baby's beak is shut too tight to eat"
      ],
      "answer": "The baby can't go out to get food",
      "proof": [
       "A baby bird cannot fly yet,"
      ],
      "hint": "The part before so is the cause. What is the baby's problem?"
     }
    },
    {
     "q": "What does each seed spin like?",
     "choices": [
      "a bird flapping its wings",
      "a leaf floating to the ground",
      "a little spinning helicopter"
     ],
     "answer": "a little spinning helicopter",
     "proof": [
      "spins like a tiny helicopter"
     ],
     "pickHint": "Look for the word like.",
     "hint": "The word like starts a compare. What does the seed look like as it falls?",
     "slot": "like",
     "label": "Compare:",
     "icon": "glass",
     "kind": "compare (link word: like)",
     "twin": {
      "text": "A dandelion seed has soft white hairs. When it lets go, it floats like a tiny parachute.",
      "q": "The author helps you picture it. What is it like?",
      "choices": [
       "a small parachute drifting down",
       "a bird flying far away",
       "a ball bouncing on the grass"
      ],
      "answer": "a small parachute drifting down",
      "proof": [
       "it floats like a tiny parachute."
      ],
      "hint": "The word like starts a compare. What does the author compare the seed to?"
     }
    },
    {
     "q": "What is the result of that spin?",
     "choices": [
      "It falls fast and hard.",
      "It drifts down gently.",
      "It grows roots in the air."
     ],
     "answer": "It drifts down gently.",
     "proof": [
      "it falls slowly."
     ],
     "pickHint": "Find Because. The effect comes right after the comma.",
     "hint": "The spin is the cause. What does it change about the fall?",
     "slot": "eff",
     "label": "Effect:",
     "icon": "when",
     "kind": "cause and effect (link word: because)",
     "twin": {
      "text": "Because a duck's feathers are oily, water rolls right off. The duck stays dry in the rain.",
      "q": "What is the result of the oily feathers?",
      "choices": [
       "It does not get soaked",
       "The duck gets very wet",
       "The feathers fall out"
      ],
      "answer": "It does not get soaked",
      "proof": [
       "water rolls right off.",
       "The duck stays dry in the rain."
      ],
      "hint": "Because gives the cause. Find what happens because of it."
     }
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last article. You do it alone!",
   "pic": "/pics/brown-bear-catching-fish.webp",
   "alt": "A brown bear stands in a waterfall with a fish in its mouth.",
   "picAfter": true,
   "unseen": true,
   "text": "All fall, a brown bear eats and eats. It catches fish and picks berries. Because it eats so much, it grows a thick layer of fat.\n\nThen the snow comes, and the bear sleeps in a den for months. Its fat is like a pantry full of food. At last, in spring, a thin, hungry bear walks out.",
   "asks": [
    {
     "q": "Find a cause. Why does the bear get so big?",
     "choices": [
      "It sleeps all day long in its den in the summer.",
      "Its fur keeps the cold out.",
      "It eats a huge amount before winter."
     ],
     "answer": "It eats a huge amount before winter.",
     "proof": [
      "Because it eats so much,"
     ],
     "slot": "cause",
     "label": "Cause:",
     "icon": "what",
     "kind": "cause (link word: because)"
    },
    {
     "q": "The author says the bear's fat is like what?",
     "choices": [
      "a kitchen shelf stocked with food",
      "a warm, thick blanket over the bear",
      "a deep, dark cave"
     ],
     "answer": "a kitchen shelf stocked with food",
     "proof": [
      "Its fat is like a pantry full of food."
     ],
     "slot": "like",
     "label": "Compare:",
     "icon": "glass",
     "kind": "compare (link word: like)"
    },
    {
     "q": "What comes right before the bear walks out in spring?",
     "choices": [
      "It hunts for fish in the river.",
      "It rests through the cold, snowy months.",
      "It puts on its thick layer of fat."
     ],
     "answer": "It rests through the cold, snowy months.",
     "proof": [
      "Then the snow comes, and the bear sleeps in a den for months."
     ],
     "slot": "order",
     "label": "Last step:",
     "icon": "when",
     "kind": "sequence (link words: then, at last)"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can see how the parts of an article link together!",
   "pic": "/pics/core-w13-sortnotes-today.webp",
   "alt": "Two boys sit on the clubhouse floor and sort note cards into piles under a green, a yellow and a red leaf."
  }
 ],
 "next": [
  {
   "text": "In the fall, the fields up north freeze, so the cranes cannot find food. First, they gather in big flocks. Then they fly south in a long V, like a team on a trip. At last, they rest in warm fields where there is plenty to eat.",
   "pic": "/pics/cranes-in-field.webp",
   "alt": "A big flock of gray cranes resting in a green field.",
   "asks": [
    {
     "q": "Why do the cranes leave the north?",
     "choices": [
      "The frozen fields have no food for them.",
      "They want to rest in the warm fields.",
      "They want to join a big flock."
     ],
     "answer": "The frozen fields have no food for them.",
     "proof": [
      "the fields up north freeze,"
     ],
     "slot": "cause",
     "label": "Cause:",
     "icon": "what"
    },
    {
     "q": "What do the cranes do first?",
     "choices": [
      "They fly south alone.",
      "They rest in the warm fields down south.",
      "They meet in large groups."
     ],
     "answer": "They meet in large groups.",
     "proof": [
      "they gather in big flocks."
     ],
     "slot": "order",
     "label": "First:",
     "icon": "when"
    },
    {
     "q": "What is the long V of cranes like?",
     "choices": [
      "a group of players on a journey",
      "a flock gathering in a field",
      "a line of tired birds stopping to rest"
     ],
     "answer": "a group of players on a journey",
     "proof": [
      "Then they fly south in a long V, like a team on a trip."
     ]
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0024",
   "text": "Moishe saw a robin on the fence every morning. “That bird is lazy,” he said. “It just sits there.” But the robin was not resting. It was watching the grass for worms. Each time a worm came up, the robin flew down fast and caught it.",
   "pic": "/pics/american-robin.webp",
   "alt": "A robin with an orange breast sits on a branch with red berries.",
   "ask": {
    "q": "How does Moishe see the robin?",
    "choices": [
     "As a bird that does nothing.",
     "As a quick hunter that catches worms.",
     "As a bird that is afraid of worms."
    ],
    "answer": "As a bird that does nothing.",
    "proof": [
     "It just sits there."
    ],
    "pickHint": "Read Moishe's words. What does he call the bird?",
    "hint": "Find what Moishe says the bird does all day.",
    "slot": "moishe",
    "icon": "who",
    "label": "Moishe thinks:",
    "twin": {
     "text": "Every day, the cat lay in the sun by the window. “That cat is bored,” said Zevi. “It never does a thing.” But its ears were up. It was listening for mice in the wall.",
     "q": "How does Zevi see the cat?",
     "choices": [
      "As a pet with nothing to do",
      "As a cat that hunts for mice",
      "As a cat that is too hot in the sun"
     ],
     "answer": "As a pet with nothing to do",
     "proof": [
      "“That cat is bored,”",
      "“It never does a thing.”"
     ],
     "hint": "Find Zevi's own words. What does he say the cat does?"
    }
   }
  },
  {
   "from": "T-0017",
   "text": "Before the siyum, Shlomo and Boruch set up the tables. Shlomo wanted to push them together fast. Boruch took out a tape measure. “Let’s measure first,” he said. Shlomo rolled his eyes, but he held the tape. The tables were too short for the cloth! They found one more table just in time.",
   "pic": "/pics/core-math-meas0402-today.webp",
   "alt": "In a beis medrash, two boys stretch a measuring tape along a long table while friends watch.",
   "ask": {
    "q": "What is Boruch like?",
    "choices": [
     "Careful",
     "Fast: he pushes the tables",
     "Grumpy: he rolls his eyes"
    ],
    "answer": "Careful",
    "proof": [
     "Let’s measure first,"
    ],
    "pickHint": "What does Boruch want to do before they push the tables?",
    "hint": "Tap what Boruch says.",
    "slot": "boruch",
    "icon": "who",
    "label": "Boruch:",
    "twin": {
     "text": "Mendy and Avi made a model car. Avi wanted to paint it right away. Mendy said, “Let the glue dry first.” They waited, and the car held together.",
     "q": "What is Mendy like?",
     "choices": [
      "Patient",
      "In a rush to paint the car",
      "Sloppy"
     ],
     "answer": "Patient",
     "proof": [
      "Let the glue dry first."
     ],
     "hint": "Find what Mendy wants to do before they paint."
    }
   }
  },
  {
   "from": "T-0010",
   "text": "Naftali broke Zeidy's favorite mug. Nobody saw. He could hide the pieces in the trash. Instead, he wrote Zeidy a letter: “I broke your mug. I am sorry.” Zeidy read it and smiled. “The truth is worth more than any mug,” he said.",
   "pic": "/pics/core-w13-letter-today.webp",
   "alt": "A boy puts a letter into an envelope at the kitchen table while his grandfather smiles.",
   "ask": {
    "q": "What hard choice does Naftali face?",
    "choices": [
     "Hide what he did, or tell Zeidy",
     "Write to Zeidy, or tell him face to face",
     "Throw the pieces away, or glue them"
    ],
    "answer": "Hide what he did, or tell Zeidy",
    "proof": [
     "He could hide the pieces in the trash."
    ],
    "pickHint": "Nobody saw. What could Naftali do?",
    "hint": "Tap what Naftali could have done with the pieces.",
    "slot": "choice",
    "icon": "glass",
    "label": "The choice:",
    "twin": {
     "text": "Moshe spilled juice on Abba's papers. Nobody was home. He could wipe it up and say nothing. Instead, he told Abba what happened.",
     "q": "What hard choice does Moshe face?",
     "choices": [
      "Keep it quiet, or tell Abba",
      "Wipe the papers, or leave them wet",
      "Wait for Abba, or call him"
     ],
     "answer": "Keep it quiet, or tell Abba",
     "proof": [
      "He could wipe it up and say nothing."
     ],
     "hint": "Nobody saw. What could Moshe have done?"
    }
   }
  }
 ]
}));
