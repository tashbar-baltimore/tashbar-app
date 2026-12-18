# Game banks: MISTAKES.md checks (generated)

Made by `node docs/v2-all/program/game-mistakes.js --md docs/v2-all/GAME-MISTAKE-CHECKS.md` (seat claude/claim-v2fix-1). Codes: G0b two choices (MISTAKES 0b, 43) · G3 right answer missing or two same choices (3, 3b) · G3d one answer most of the time (3d, 94) · G118 a fixed button almost never right (118) · G7c right is the only longest (7c) · G3f the same question twice in a level (3f) · G3c fixed order, right always one place (3c, 97). Each game's owner fixes its own lines; the baseline (`game-mistakes-baseline.json`) may only go down.

## case: 45 levels, 1016 items: G7c 2

- G7c F1: the right choice is the only longest in 6 of 10 items
- G7c W2: the right choice is the only longest in 13 of 20 items

## switch-yard: 91 levels, 2017 items: clean


## sky-bridges: 61 levels, 2267 items: clean


## yard: 69 levels, 25456 items: G3f 19

- G3f Q2: items 25 and 27 are the same: cmp [3333,3333]
- G3f Q2: items 74 and 76 are the same: cmp [7764,7764]
- G3f R2: items 54 and 79 are the same: near [709,700,800]
- G3f Q7: items 2 and 169 are the same: sum [20,20]
- G3f Q7: items 17 and 171 are the same: sum [20,80]
- G3f X1: items 15 and 43 are the same: sum [1,5,3,4]
- G3f X1: items 11 and 47 are the same: sum [1,9,3,4]
- G3f X1: items 23 and 51 are the same: sum [1,6,4,4]
- G3f X1: items 19 and 55 are the same: sum [1,2,4,4]
- G3f X1: items 31 and 59 are the same: sum [1,7,5,4]
- G3f X1: items 27 and 63 are the same: sum [1,3,5,4]
- G3f X1: items 65 and 69 are the same: sum [3,4,4,2]
- G3f X1: items 71 and 75 are the same: sum [3,4,5,3]
- G3f X1: items 77 and 81 are the same: sum [3,4,2,4]
- G3f X1: items 83 and 87 are the same: sum [3,4,3,5]
- G3f X1: items 89 and 93 are the same: sum [3,4,4,6]
- G3f X1: items 95 and 99 are the same: sum [3,4,5,4]
- G3f X1: items 101 and 105 are the same: sum [3,4,2,5]
- G3f X1: items 107 and 111 are the same: sum [3,4,3,6]

## snowline: 30 levels, 1366 items: clean


## market: 7 levels, 420 items: clean


## bakery: 7 levels, 74 items: clean


## word-tower: 19 levels, 152 items: G7c 1

- G7c R3-5: the right choice is the only longest in 4 of 7 items

## quiz-show: 1756 levels, 11051 items: G3c 1

- G3c spoken choices: the right one is number 1 in 739 of 862 items

## midbar-dash: 1 levels, 388 items: clean

