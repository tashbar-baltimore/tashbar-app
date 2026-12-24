/* v2/app/reading/t0030.js: Reading Grade 2, Review Room T-0030 (version 4) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0030.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0030.L02', game: { game: 'word-tower', skill: 'RDG.RR0030.L02' } }, {
 "id": "rd-t0030",
 "rr": "T-0030",
 "version": 4,
 "skill": "I can use headings, bold words and captions to find facts fast on a fact page.",
 "builds": [
  "Grade 2: READ.COMP.L03.01 Main Topic",
  "Grade 2: Prove it with the text (T-0001)"
 ],
 "grade": "2",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-w13-findit-today.webp",
   "alt": "Two boys in a library hold up a book with a picture of a red bird.",
   "title": "Birds at the Feeder",
   "say": "A fact page has headings, bold words and captions. They help you find facts fast!",
   "button": "Open the page"
  },
  {
   "type": "tip",
   "say": "Three text tools",
   "rows": [
    {
     "slot": "where",
     "say": "A heading is a short name for a part. Read the headings first."
    },
    {
     "slot": "glass",
     "say": "A bold word is dark and thick. Its meaning is close by, or in the word box."
    },
    {
     "slot": "what",
     "say": "A caption is the sentence by a picture. It tells about the picture."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/old-binoculars-on-books.webp",
   "alt": "Old brass binoculars resting on two closed books by a window."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 1",
   "pic": "/pics/t2c-nest-two-blue-eggs.webp",
   "alt": "Two small blue eggs in a bird's nest.",
   "picAfter": true,
   "text": "A robin makes a nest. She lays blue eggs. She sits on them. The eggs stay warm.",
   "ask": {
    "q": "What is this page all about?",
    "choices": [
     "a bird and her eggs",
     "blue things",
     "how to keep yourself warm"
    ],
    "answer": "a bird and her eggs",
    "proof": [
     "A robin makes a nest.",
     "She lays blue eggs."
    ],
    "pickHint": "All about means what every line tells about. Who is in every line?",
    "hint": "Find a line that tells who the page is about, and a line that tells what she does.",
    "showWhy": "Every line is about the robin and her eggs. Blue and warm are small parts.",
    "kind": "review (Grade 1): main topic",
    "proofAll": true,
    "partNote": "Good. Now find what she lays."
   }
  },
  {
   "type": "watch",
   "pic": "/pics/small-bird-puffed-on-snow.webp",
   "alt": "A small yellow and black bird sits on the snow.",
   "text": "# Winter Is Hard\n\nSnow covers the ground. Bugs are hard to find. A *feeder* holds seeds for birds.",
   "say": "Watch me use the tools.",
   "demo": [
    {
     "say": "First I read the heading: Winter Is Hard. It names this part. So this part tells why winter is hard.",
     "mark": "Winter Is Hard"
    },
    {
     "say": "This word is dark and thick: feeder. It is a bold word. Bold means: learn this word.",
     "mark": "feeder"
    },
    {
     "say": "Its meaning is right here: it holds seeds for birds. I found it fast!",
     "mark": "holds seeds for birds."
    },
    {
     "say": "So: a heading names a part. A bold word is a word to learn.",
     "mark": "Winter Is Hard"
    }
   ],
   "fill": {
    "slot": "head",
    "with": "names a part"
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-w13-findit-today.webp",
   "alt": "Two boys look at a book open to a picture of a red bird.",
   "text": "What is on this page?\n\n# Winter Is Hard\n\n# Food for Birds\n\n# Keep Birds Safe\n\n# Word Box",
   "ask": {
    "q": "You want to know what cardinals eat. Which part should you read? Tap its heading.",
    "answer": "Food for Birds",
    "hint": "Read the headings. Which one is about eating?",
    "showWhy": "Food is what birds eat. So read the part called Food for Birds.",
    "kind": "use a heading to pick the part",
    "twin": {
     "text": "# Where Frogs Live\n\n# What Frogs Eat\n\n# How Frogs Grow",
     "q": "You want to know about frog food. Which part should you read? Tap its heading.",
     "answer": "What Frogs Eat",
     "hint": "Read the headings like road signs. Which one is about food?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-cardinal-on-snowy-branch.webp",
   "alt": "A red cardinal sits on a thin branch while snow falls.",
   "text": "# Food for Birds\n\nCardinals love big seeds. Blue jays love nuts. Wrens eat bugs.\n\n^ A cardinal in snow.",
   "ask": {
    "q": "What does a cardinal love to eat?",
    "choices": [
     "one kind of seed",
     "nuts, just like the blue jays",
     "bugs, just like the wrens"
    ],
    "answer": "one kind of seed",
    "proof": [
     "Cardinals love big seeds."
    ],
    "pickHint": "The heading says this part is about food. Each bird has its own food.",
    "hint": "Find the line that names the cardinal's food.",
    "showWhy": "Cardinals love big seeds. Nuts are for blue jays. Bugs are for wrens.",
    "kind": "right there, found with the heading",
    "twin": {
     "text": "# Pond Food\n\nDucks eat plants. Birds with long legs eat fish. Frogs eat bugs.",
     "q": "What do the birds with long legs eat?",
     "choices": [
      "food that swims",
      "green plants, like ducks",
      "bugs, like a frog"
     ],
     "answer": "food that swims",
     "proof": [
      "Birds with long legs eat fish."
     ],
     "hint": "Each animal has its own food. Find the long-legged birds' food.",
     "pic": "/pics/calm-pond-green-trees.webp",
     "alt": "A calm pond with green trees and grass around it"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-cardinal-on-snowy-branch.webp",
   "alt": "A red cardinal sits on a thin branch while snow falls.",
   "text": "# Food for Birds\n\nA cardinal has a thick *beak*. It cracks the hard *shell* of a seed."
  },
  {
   "type": "page",
   "pic": "/pics/evening-grosbeak-feeder.webp",
   "alt": "A yellow and black bird with a big pale beak sits on the edge of a feeder.",
   "text": "# Word Box\n\n*beak*: the hard, pointed mouth of a bird\n\n*shell*: the hard outside of a seed",
   "ask": {
    "q": "Beak was a bold word. What is a beak?",
    "choices": [
     "the part a bird eats with",
     "the hard outside of a seed",
     "a seed that a bird cracks"
    ],
    "answer": "the part a bird eats with",
    "proof": [
     "the hard, pointed mouth of a bird"
    ],
    "pickHint": "A bold word is in the word box. Find beak in the box.",
    "hint": "Find the line that starts with the bold word. Read what comes after it.",
    "showWhy": "The word box says a beak is a bird's mouth. A bird eats with its mouth.",
    "slot": "bold",
    "fill": "see the word box",
    "kind": "bold word + word box",
    "twin": {
     "text": "# Word Box\n\n*fin*: a flat part a fish swims with\n\n*gill*: the part a fish breathes with",
     "q": "Fin is a bold word. What is a fin?",
     "choices": [
      "what it uses to swim",
      "what it breathes with",
      "a kind of flat fish"
     ],
     "answer": "what it uses to swim",
     "proof": [
      "a flat part a fish swims with"
     ],
     "hint": "Find the line that starts with the bold word. Read what comes after it.",
     "pic": "/pics/aquarium-with-plants.webp",
     "alt": "A fish tank with green water plants and small fish"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-blue-jay-on-branch.webp",
   "alt": "A blue jay with a white chest sits on a bare branch.",
   "text": "# Keep Birds Safe\n\nA *hawk* hunts birds. Blue jays yell if a hawk is near. Then small birds hide.",
   "ask": {
    "q": "Why do blue jays yell when a hawk is near?",
    "choices": [
     "to warn the others",
     "to tell the hawk where the nest is",
     "to call the other jays to eat"
    ],
    "answer": "to warn the others",
    "proof": [
     [
      "Blue jays yell if a hawk is near."
     ],
     [
      "Then small birds hide."
     ]
    ],
    "proofAll": true,
    "partNote": "Good. Now find what the small birds do.",
    "pickHint": "Hawk is a bold word. What do the small birds do after the jays yell?",
    "hint": "Read when the jays yell. Then read what the small birds do.",
    "showWhy": "The jays yell when a hawk is near. Then small birds hide. So the yell warns the others.",
    "kind": "bold word helps the meaning",
    "twin": {
     "text": "A fox hunts hens. The dog barks if a fox is near. Then the hens run in.",
     "q": "Why does the dog bark when a fox is near?",
     "choices": [
      "to keep the hens safe",
      "to call the fox over",
      "to tell the fox where the hens are"
     ],
     "answer": "to keep the hens safe",
     "proof": [
      [
       "The dog barks if a fox is near."
      ],
      [
       "Then the hens run in."
      ]
     ],
     "proofAll": true,
     "partNote": "Good. Now find what the hens do.",
     "hint": "Read when the dog barks. Then read what the hens do."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/evening-grosbeak-feeder.webp",
   "alt": "A yellow and black bird with a big pale beak sits on the edge of a feeder.",
   "text": "# Keep Birds Safe\n\nHang your feeder by a bush. Then birds can hide there.\n\n^ This bird eats seeds.",
   "ask": {
    "q": "Which line tells what the bird in the picture does? Tap it.",
    "answer": "This bird eats seeds.",
    "hint": "A heading names a part. A caption tells about the picture. Which line is about the bird you see?",
    "showWhy": "The caption is the line by the picture. It tells about the bird you see.",
    "slot": "cap",
    "fill": "tells about the picture",
    "kind": "caption vs heading",
    "twin": {
     "text": "# Goats in Winter\n\nGoats grow thick fur. It keeps them warm.\n\n^ A white goat stands still.",
     "pic": "/pics/kabc-pic-goat.webp",
     "alt": "A white goat with curved horns stands still.",
     "q": "Which line tells about the one goat in the picture? Tap it.",
     "answer": "A white goat stands still.",
     "hint": "A heading names a part. A caption tells about a picture. Find the line set apart at the end."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/evening-grosbeak-feeder.webp",
   "alt": "A yellow and black bird with a big pale beak sits on the edge of a feeder.",
   "text": "# Keep Birds Safe\n\nHang your feeder by a bush. Then birds can hide there.\n\n^ This bird eats seeds.",
   "ask": {
    "q": "What does the caption tell you that the other lines do not?",
    "choices": [
     "what the bird in the picture eats",
     "where you should hang a feeder in the yard",
     "where small birds can hide in the winter"
    ],
    "answer": "what the bird in the picture eats",
    "proof": [
     "This bird eats seeds."
    ],
    "pickHint": "Read the caption. Then read the rest. What is only in the caption?",
    "hint": "The caption tells about the picture. What does it tell about this bird?",
    "showWhy": "Only the caption tells what the bird in the picture eats. The rest tells where to hang a feeder.",
    "kind": "fact only in the caption",
    "twin": {
     "text": "# Help the Ducks\n\nDo not feed ducks bread. Give them peas.\n\n^ A duck swims.",
     "q": "What does the caption tell you that the other lines do not?",
     "choices": [
      "what the duck in the picture does",
      "what to feed ducks",
      "what not to give ducks"
     ],
     "answer": "what the duck in the picture does",
     "proof": [
      "A duck swims."
     ],
     "hint": "Read the caption. Then read the rest. What is only in the caption?",
     "pic": "/pics/mallard-duck-on-pond.webp",
     "alt": "A mallard duck with a green head on a pond"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-cardinal-at-snowy-birdbath.webp",
   "alt": "A red cardinal stands on the edge of a stone dish of water in the snow.",
   "text": "# Keep Birds Safe\n\nIn winter, ponds freeze. Birds need water too. Set out a dish."
  },
  {
   "type": "page",
   "pic": "/pics/t2c-cardinal-at-snowy-birdbath.webp",
   "alt": "A red cardinal stands on the edge of a stone dish of water in the snow.",
   "text": "Keep the water fresh. Keep the feeder full. Then birds will come back each day.",
   "ask": {
    "q": "What will happen if you do these two jobs?",
    "choices": [
     "You will get lots of bird visits.",
     "The birds will drink up all the water.",
     "The feeder will get too full."
    ],
    "answer": "You will get lots of bird visits.",
    "proof": [
     "Then birds will come back each day."
    ],
    "pickHint": "Look for the word Then. It tells what comes after the jobs.",
    "hint": "Find what the birds will do after you do your jobs.",
    "showWhy": "Birds will come back each day. So you will see lots of birds.",
    "kind": "right there",
    "twin": {
     "text": "Fill a dish with nuts. Set it by the tree. Then squirrels will come each day.",
     "q": "What will happen if you do these two jobs?",
     "choices": [
      "You will see lots of squirrels.",
      "The squirrels will fill the dish.",
      "The tree will get lots of nuts."
     ],
     "answer": "You will see lots of squirrels.",
     "proof": [
      "Then squirrels will come each day."
     ],
     "hint": "Find the word Then. What will the squirrels do after your jobs?",
     "pic": "/pics/squirrel-carrying-nut.webp",
     "alt": "A squirrel running along the top of a wooden fence"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-blue-jay-on-branch.webp",
   "alt": "A blue jay with a white chest sits on a bare branch.",
   "q": "Why do blue jays yell when a hawk is near? Say it with proof.",
   "answers": [
    {
     "t": "To warn the small birds",
     "ok": true
    },
    {
     "t": "To call the hawk over",
     "why": "A hawk hunts small birds. No bird wants it near."
    },
    {
     "t": "To call the other jays to eat",
     "why": "The jays yell at a hawk, not at food."
    }
   ],
   "proofs": [
    {
     "t": "Blue jays yell if a hawk is near. Then small birds hide.",
     "ok": true,
     "why": "The jays yell, and then the small birds hide. So the yell warns them."
    },
    {
     "t": "Blue jays love nuts.",
     "why": "That tells what they eat, not why they yell."
    },
    {
     "t": "Then birds can hide there.",
     "why": "That is about the bush by the feeder."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You used every tool!",
   "stamp": "Found it!",
   "button": "A new page ▶",
   "pic": "/pics/t2c-chickadee-on-feeder-tray.webp",
   "alt": "A small black and white bird stands on a hanging feeder tray."
  },
  {
   "type": "case",
   "title": "New page: How Owls Hunt",
   "unseen": true,
   "pic": "/pics/core-c45-p-owls.webp",
   "alt": "A barn owl swoops down over the snow toward a small mouse at night.",
   "text": "# How Owls Hunt\n\nOwls grab mice with *talons*.\n\n^ An owl spots a mouse.\n\n*talons*: an owl's sharp claws",
   "asks": [
    {
     "q": "Talons is a bold word. What are talons?",
     "choices": [
      "the parts it grabs with",
      "the mice that owls grab",
      "a kind of owl that hunts"
     ],
     "answer": "the parts it grabs with",
     "proof": [
      "an owl's sharp claws"
     ],
     "pickHint": "Find the bold word in the word box. Its meaning is right next to it.",
     "hint": "Find the line that starts with the bold word. Read what it means.",
     "showWhy": "The word box says talons are an owl's sharp claws. Owls grab with them.",
     "slot": "bold",
     "label": "Bold word:",
     "icon": "glass",
     "kind": "bold word + word box",
     "twin": {
      "text": "# Crabs\n\nA crab grabs food with its *pincers*.\n\n*pincers*: a crab's big claws",
      "q": "Pincers is a bold word. What are pincers?",
      "choices": [
       "the big parts it grabs with",
       "the food a crab grabs",
       "a kind of small crab"
      ],
      "answer": "the big parts it grabs with",
      "proof": [
       "a crab's big claws"
      ],
      "hint": "Find the line that starts with the bold word. Read what it means."
     }
    },
    {
     "q": "Which line tells what the owl in the picture is doing? Tap it.",
     "answer": "An owl spots a mouse.",
     "hint": "The caption tells about the picture. Which line is about the owl you see?",
     "showWhy": "The caption tells what the owl in the picture is doing: it spots a mouse.",
     "slot": "cap",
     "label": "Caption:",
     "icon": "what",
     "kind": "caption",
     "twin": {
      "text": "# Penguins\n\nPenguins swim in cold seas. Fat keeps them warm.\n\n^ A penguin stands on the ice.",
      "pic": "/pics/ws-w-penguin.webp",
      "alt": "A penguin stands on a piece of ice.",
      "q": "Which line tells about the one penguin in the picture? Tap it.",
      "answer": "A penguin stands on the ice.",
      "hint": "The caption tells about a picture. Which line is about the penguin you see?"
     }
    }
   ],
   "more": [
    {
     "text": "# Ducks\n\nDucks swim with *webbed* feet.\n\n^ A duck swims on a pond.\n\n*webbed*: with skin between the toes",
     "pic": "/pics/mallard-duck-on-pond.webp",
     "alt": "A mallard duck with a green head on a pond.",
     "asks": [
      {
       "q": "Webbed is a bold word. What does webbed mean?",
       "choices": [
        "toes joined by skin",
        "the pond where ducks swim",
        "a kind of duck that swims"
       ],
       "answer": "toes joined by skin",
       "proof": [
        "with skin between the toes"
       ],
       "pickHint": "Find the bold word in the word box. Its meaning is right next to it.",
       "hint": "Find the line that starts with the bold word. Read what it means.",
       "slot": "bold",
       "icon": "glass",
       "label": "Bold word:",
       "kind": "bold word + word box"
      },
      {
       "q": "Which line tells what the duck in the picture is doing? Tap it.",
       "answer": "A duck swims on a pond.",
       "hint": "The caption tells about the picture. Which line is about the duck you see?",
       "slot": "cap",
       "icon": "what",
       "label": "Caption:",
       "kind": "caption"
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
   "title": "Last page. You do it alone!",
   "pic": "/pics/core-c45-p-bees.webp",
   "alt": "Inside a snowy beehive, the bees huddle in a big ball on the honeycomb.",
   "picAfter": true,
   "unseen": true,
   "text": "# Food\n\nBees eat honey.\n\n# Homes\n\nA hive.\n\n# Keeping Warm\n\nBees huddle.\n\n^ Bees in a ball.",
   "asks": [
    {
     "q": "You want to know how bees do not freeze. Tap the heading of the part to read.",
     "answer": "Keeping Warm",
     "slot": "head",
     "label": "Heading:",
     "icon": "where",
     "kind": "use a heading"
    },
    {
     "q": "How do the bees sit in the picture?",
     "choices": [
      "close together in a round shape",
      "in a long line on a branch",
      "far apart, each in its own spot"
     ],
     "answer": "close together in a round shape",
     "proof": [
      "Bees in a ball."
     ],
     "slot": "cap",
     "label": "Caption:",
     "icon": "what",
     "kind": "fact from the caption"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can use text tools to find facts fast!",
   "pic": "/pics/core-f-cast-b23.webp",
   "alt": "The four boys of the Shabbos Street Club and their grandfather in their clubhouse."
  }
 ],
 "next": [
  {
   "text": "# Seeds Fly\n\nEach seed has a *parachute*.\n\n^ A dandelion has many seeds.\n\n*parachute*: a soft top that floats",
   "pic": "/pics/dandelion-seed-head.webp",
   "alt": "A white, fluffy dandelion seed head on its stem in the grass.",
   "asks": [
    {
     "q": "What is a parachute on a seed?",
     "choices": [
      "a fluffy top that drifts",
      "one of the many seeds it has",
      "a kind of dandelion flower"
     ],
     "answer": "a fluffy top that drifts",
     "proof": [
      "a soft top that floats"
     ],
     "slot": "bold",
     "label": "Bold word:",
     "icon": "glass"
    },
    {
     "q": "What does the caption tell you that the other lines do not?",
     "choices": [
      "which plant the seeds come from",
      "what a parachute on a seed is",
      "what a seed needs to grow well"
     ],
     "answer": "which plant the seeds come from",
     "proof": [
      "A dandelion has many seeds."
     ],
     "slot": "cap",
     "label": "Caption:",
     "icon": "what"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0023",
   "text": "It snowed all night. “We can make a snowman!” said Yanky. Abba sighed. “I must dig out the steps.”",
   "pic": "/pics/core-c45-p-snow.webp",
   "alt": "A quiet snowy street of rowhouses. A father shovels snowy steps while a boy watches from a window.",
   "ask": {
    "q": "How does Yanky see all the snow?",
    "choices": [
     "As a fun day to play.",
     "As a job for Abba to do.",
     "As a time to dig the steps."
    ],
    "answer": "As a fun day to play.",
    "proof": [
     "“We can make a snowman!” said Yanky."
    ],
    "pickHint": "What does Yanky want to do in the snow?",
    "hint": "Find Yanky's words.",
    "slot": "yanky",
    "icon": "who",
    "label": "Yanky:",
    "showWhy": "Yanky wants to make a snowman. He sees the snow as fun.",
    "twin": {
     "text": "It was a hot day. “Let's swim!” said Gavi. Abba wiped his head. “I must cut the grass.”",
     "q": "How does Gavi see the hot day?",
     "choices": [
      "As a fun day to play.",
      "As a job for Abba to do.",
      "As a time to cut the grass."
     ],
     "answer": "As a fun day to play.",
     "proof": [
      "“Let's swim!” said Gavi."
     ],
     "hint": "Find Gavi's words. What does he want to do?"
    }
   }
  },
  {
   "from": "T-0016",
   "text": "The bag tore. Eli stomped his foot. “A mess!” said Eli. Ari got a broom. “I can sweep,” said Ari.",
   "pic": "/pics/core-math-frac0503-today.webp",
   "alt": "In a kitchen, a boy scoops flour into a big bowl while his friend holds the flour bag.",
   "ask": {
    "q": "What does Eli do when the bag tears?",
    "choices": [
     "He gets upset.",
     "He gets the broom.",
     "He sweeps it all up."
    ],
    "answer": "He gets upset.",
    "proof": [
     "Eli stomped his foot.",
     "“A mess!” said Eli."
    ],
    "pickHint": "What does Eli do with his foot? What does he say?",
    "hint": "Find the words that show what Eli does.",
    "slot": "eli",
    "icon": "who",
    "label": "Eli:",
    "showWhy": "Eli stomped his foot. That shows he is upset. Ari got the broom, not Eli.",
    "twin": {
     "text": "The milk spilled. Shua hit the table hard. “Now it is all wet!” he said.",
     "q": "What does Shua do when the milk spills?",
     "choices": [
      "He gets upset.",
      "He wipes up the milk.",
      "He drinks the milk."
     ],
     "answer": "He gets upset.",
     "proof": [
      "Shua hit the table hard.",
      "Now it is all wet!"
     ],
     "hint": "Find what Shua does with his hand, and what he says."
    }
   }
  },
  {
   "from": "T-0009",
   "text": "Dovid read too fast. He mixed up the words. “Go slow,” said Naftali. Dovid did. Every word was right!",
   "pic": "/pics/core-w13-readaloud-today.webp",
   "alt": "Boys sit on a couch. A small boy reads his page out loud, pointing, while his friend listens.",
   "ask": {
    "q": "What goes wrong at the start?",
    "choices": [
     "He goes so fast, he gets it wrong.",
     "Naftali reads too fast and mixes up words.",
     "Dovid reads too slow."
    ],
    "answer": "He goes so fast, he gets it wrong.",
    "proof": [
     "Dovid read too fast.",
     "He mixed up the words."
    ],
    "pickHint": "What did Dovid do the first time he read?",
    "hint": "Find the words that tell how he read the first time.",
    "slot": "first",
    "icon": "when",
    "label": "First:",
    "showWhy": "Dovid read too fast, so he mixed up the words. That is the trouble.",
    "twin": {
     "text": "Ari ran to the bus. He ran too fast. He fell down!",
     "q": "What goes wrong at the start?",
     "choices": [
      "He rushes, so he trips.",
      "The bus goes too fast.",
      "Ari runs too slow."
     ],
     "answer": "He rushes, so he trips.",
     "proof": [
      "He ran too fast.",
      "He fell down!"
     ],
     "hint": "Find how Ari ran, and what happened.",
     "proofAll": true,
     "partNote": "Good. Now find what happened."
    },
    "proofAll": true,
    "partNote": "Good. Now find what went wrong when he read fast."
   }
  }
 ]
}));
