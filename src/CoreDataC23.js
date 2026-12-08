/* CoreDataC23.js: Core Growth job C23, its NEW skills in teaching order (docs/core-growth/HOW-TO-ADD-A-SKILL.md).
   One row per skill: [id, game name, plain objective, { after or before: where it goes on the ladder, std: Common Core code, file: its lesson data file, min: minutes for a typical boy }].
   A row with no after/before comes right after the row above it. Add rows with: node tools/core/add-skill.js C23 ...
   CoreSkills.js puts these into the ladders (Placement.js), the curriculum index and the boy's page at start-up. */
var CORE_SKILLS = (typeof CORE_SKILLS !== 'undefined' && CORE_SKILLS) || {};
CORE_SKILLS.C23 = [
  ["READ.COMP.L03.04", "Ask As You Read", "Ask questions before and while you read, then read on to find the answers", { before: "READ.LIT.L03.01", std: "RL.2.1", file: "CoreDataC231", min: 8 }],
  ["READ.COMP.L03.05", "Who, What, Where, When", "Find who, what, where and when in a story", { std: "RL.2.1", file: "CoreDataC231", min: 8 }],
  ["READ.COMP.L03.06", "Why and How", "Answer why and how questions with the words of the story", { std: "RL.2.1", file: "CoreDataC231", min: 8 }],
  ["READ.COMP.L04.02", "Prove It: Clock Tower", "Read chapters 1 to 3 of the Clock Tower Mystery and prove what you know with a sentence", { after: "READ.COMP.L04.01", std: "RL.3.1", file: "CoreDataC23H1", min: 14 }],
  ["READ.LIT.L04.04", "Why They Act: Clock Tower", "Read chapters 4 to 6 and tell why a character feels and acts that way", { after: "READ.LIT.L04.02", std: "RL.3.3", file: "CoreDataC23H1", min: 14 }],
  ["READ.LIT.L04.09", "Who Is Telling: Clock Tower", "Read chapters 7 to 9 and tell who is telling and what each one knows", { after: "READ.LIT.L04.04", std: "RL.3.6", file: "CoreDataC23H1", min: 14 }],
  ["READ.LIT.L04.13", "The Big Lesson: Clock Tower", "Read chapters 10 to 12 and find the big lesson of the whole book, with proof", { after: "READ.LIT.L04.01", std: "RL.3.2", file: "CoreDataC23H1", min: 14 }]
];
