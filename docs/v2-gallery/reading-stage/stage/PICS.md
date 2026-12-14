# How to run the reading stage (v3)

- `index.html` plays every Story Case lesson (lesson format v4 from the Review Room branch claude/focused-cerf-9arl4f:
  page, watch, because, twins, suspects, guess, solved, case, check, done; sentence-tap proofs, proofAll, picAfter).
- Put next to it: `art.js` (from review-room/), `lessons/<job>.json` (from review-room/lessons, unchanged),
  `lessons/list.json` (the lesson cards: job, grade, title, skill, cover pic) and `lessons/stage.json` (optional, per lesson:
  `guide` {name, pic}, `boardPics` {slot id: pic}, `lines` {scene type: {guide, short}}). Without stage.json a lesson still plays
  (magnifier guide, icons on the board, guide lines taken from the lesson's own text).
- `pics/<name>.webp`: every picture the lessons name, from art/pics (or the review-room branch). Stage-only pictures:
  guide-naftali = art g3-clock-naftali-guide, guide-eli = g2-cup-eli-guide, guide-avrumi = core-c45-avrumi-guide,
  clock-face = kabc-pic-clock-nohands, feather = feather-black-quill, sun = kabc-pic-sun.
- Test: serve the folder, then `node play-test.js` (port 8772; JOBS=T-0001,T-0003 to choose; PH=1 for phone size).
  It plays each lesson to the end with wrong answers on purpose and saves pictures. `?fast` shortens the watch timers.
