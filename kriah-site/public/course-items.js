/* Kriyah Kingdom: THE FIXED ITEM LISTS (THE ONE SYSTEM, PROMPT B6 and B9; ITEMS seat).
   Every item a boy reads in a lesson comes from here: nothing is made up at random on the day. Each list was proposed by
   tools/draft-course-items.js once, then read and checked by hand, letter by letter and nekudah by nekudah (Ashkenazi),
   and frozen. CHANGE ITEMS HERE, by hand, and run node kriah-site/tests/check-items.js; never re-run the draft maker.
   Per lesson (key = the lesson's lasting id in course.js): ido (the guide's models: parts slide together; partsSay their
   sounds), wedo (with the guide), youdo (he reads, 8+), check (6+, none
   from his you-do), check2 (a second check, 6+, for when the lesson comes back).
   An item: show (what he sees), say (how it sounds, for the grown-up), kind:
     beat (one letter with its nekudah) | made (a made-up word, printed-page rules) | real (a real word; mean = its meaning)
     | row (beats or words in a row, read one by one) | name (say the letter's name) | part / line (siddur)
     | pick (the grown-up asks "ask"; he points to "answer"; the other one is its look-alike). */
(function(root){
"use strict";
const ITEMS = {
 "n:א+בּ": {
  ido: [
    {"show":"א","say":"Alef","kind":"name"},
    {"show":"בּ","say":"Beis","kind":"name"}
  ],
  wedo: [
    {"show":"א   בּ","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"בּ   א","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"}
  ],
  youdo: [
    {"show":"א","say":"Alef","kind":"name"},
    {"show":"בּ","say":"Beis","kind":"name"},
    {"show":"בּ   א","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"א   בּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"א   ל","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"בּ   ל","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"ל   א","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"ל   בּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"א   שׁ","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"}
  ],
  check: [
    {"show":"א","say":"Alef","kind":"name"},
    {"show":"בּ","say":"Beis","kind":"name"},
    {"show":"ק   בּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"ק   א","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"בּ   ק","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"א   ק","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"}
  ],
  check2: [
    {"show":"ל   א","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"ל   בּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"א   שׁ","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"בּ   שׁ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"שׁ   א","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"שׁ   בּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"}
  ],
 },
 "n:ג+ד": {
  ido: [
    {"show":"ג","say":"Gimmel","kind":"name"},
    {"show":"ד","say":"Daled","kind":"name"}
  ],
  wedo: [
    {"show":"ג   א","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"ד   א","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"}
  ],
  youdo: [
    {"show":"ג","say":"Gimmel","kind":"name"},
    {"show":"ד","say":"Daled","kind":"name"},
    {"show":"א   ג","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"א   ד","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"ג   בּ","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"ד   בּ","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"בּ   ג","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"בּ","say":"Beis","kind":"name"},
    {"show":"א","say":"Alef","kind":"name"}
  ],
  check: [
    {"show":"ג","say":"Gimmel","kind":"name"},
    {"show":"ד","say":"Daled","kind":"name"},
    {"show":"ג   ד","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"ד   ג","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"ד   ג","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"ג   ד","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"}
  ],
  check2: [
    {"show":"בּ   ג","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"בּ   ד","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"ג   א","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"ד   א","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"א   ג","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"א   ד","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"}
  ],
 },
 "n:ה+ו": {
  ido: [
    {"show":"ה","say":"Hei","kind":"name"},
    {"show":"ו","say":"Vov","kind":"name"}
  ],
  wedo: [
    {"show":"ה   א","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ו   א","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"}
  ],
  youdo: [
    {"show":"ה","say":"Hei","kind":"name"},
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"א   ה","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"א   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ה   בּ","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ו   בּ","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"בּ   ה","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ד","say":"Daled","kind":"name"},
    {"show":"ג","say":"Gimmel","kind":"name"}
  ],
  check: [
    {"show":"ה","say":"Hei","kind":"name"},
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"ה   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ו   ה","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ו   ה","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ה   ו","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"}
  ],
  check2: [
    {"show":"בּ   ה","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"בּ   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ה   ג","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ו   ג","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ג   ה","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ג   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"}
  ],
 },
 "n:ז+ח": {
  ido: [
    {"show":"ז","say":"Zayin","kind":"name"},
    {"show":"ח","say":"Ches","kind":"name"}
  ],
  wedo: [
    {"show":"ז   א","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ח   א","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"}
  ],
  youdo: [
    {"show":"ז","say":"Zayin","kind":"name"},
    {"show":"ח","say":"Ches","kind":"name"},
    {"show":"א   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"א   ח","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"ז   בּ","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ח   בּ","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"בּ   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"ה","say":"Hei","kind":"name"}
  ],
  check: [
    {"show":"ז","say":"Zayin","kind":"name"},
    {"show":"ח","say":"Ches","kind":"name"},
    {"show":"ז   ח","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"ח   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ח   ז","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"ז   ח","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"}
  ],
  check2: [
    {"show":"בּ   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"בּ   ח","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"ז   ג","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ח   ג","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"ג   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ג   ח","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"}
  ],
 },
 "n:ט": {
  ido: [
    {"show":"ט","say":"Tes","kind":"name"}
  ],
  wedo: [
    {"show":"ט   א","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"א   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"}
  ],
  youdo: [
    {"show":"ט","say":"Tes","kind":"name"},
    {"show":"א   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ט   בּ","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"בּ   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ט   ג","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ג   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ט   ד","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ח","say":"Ches","kind":"name"},
    {"show":"ז","say":"Zayin","kind":"name"}
  ],
  check: [
    {"show":"ט","say":"Tes","kind":"name"},
    {"show":"ח   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ט   ח","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ז   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ט   ז","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ו   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"}
  ],
  check2: [
    {"show":"בּ   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ט   ג","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ג   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ט   ד","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ד   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ט   ה","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"}
  ],
 },
 "cmp:ו+ז": {
  ido: [
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"ז","say":"Zayin","kind":"name"}
  ],
  wedo: [
    {"show":"ו   ז","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ז   ו","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"}
  ],
  youdo: [
    {"show":"ו   ז","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ז   ו","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"ז","say":"Zayin","kind":"name"},
    {"show":"ו   א","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ז   א","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"א   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"א   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ו   בּ","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"}
  ],
  check: [
    {"show":"ז   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ו   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"ז","say":"Zayin","kind":"name"},
    {"show":"ז   בּ","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"בּ   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"בּ   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ו   ג","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"}
  ],
  check2: [
    {"show":"ו   ז","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ז   ו","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"ז","say":"Zayin","kind":"name"},
    {"show":"ז   ג","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ג   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ג   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ו   ד","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"}
  ],
 },
 "check:fortress": {
  ido: [
    {"show":"א","say":"Alef","kind":"name"},
    {"show":"בּ","say":"Beis","kind":"name"},
    {"show":"ג","say":"Gimmel","kind":"name"}
  ],
  wedo: [
    {"show":"א   בּ","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"בּ   א","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"ג   א","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"ד   א","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"}
  ],
  youdo: [
    {"show":"א","say":"Alef","kind":"name"},
    {"show":"א   בּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"ג","say":"Gimmel","kind":"name"},
    {"show":"א   ד","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"ה","say":"Hei","kind":"name"},
    {"show":"ז   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ז","say":"Zayin","kind":"name"},
    {"show":"א   ח","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"ט","say":"Tes","kind":"name"}
  ],
  check: [
    {"show":"א   ג","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"בּ","say":"Beis","kind":"name"},
    {"show":"ג   בּ","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"ד","say":"Daled","kind":"name"},
    {"show":"ה   בּ","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"ז   א","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ח","say":"Ches","kind":"name"},
    {"show":"ט   בּ","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"}
  ],
  check2: [
    {"show":"ג   א","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"בּ   ד","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"בּ   ג","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"ד   ג","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"בּ   ה","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ו   בּ","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"א   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ח   ג","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"בּ   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"}
  ],
 },
 "n:י+כּ+ך": {
  ido: [
    {"show":"י","say":"Yud","kind":"name"},
    {"show":"כּ","say":"Kaf","kind":"name"},
    {"show":"ך","say":"Chaf at the end","kind":"name"}
  ],
  wedo: [
    {"show":"י   א","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"כּ   ך","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"ך   כּ","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"}
  ],
  youdo: [
    {"show":"י","say":"Yud","kind":"name"},
    {"show":"כּ","say":"Kaf","kind":"name"},
    {"show":"ך","say":"Chaf at the end","kind":"name"},
    {"show":"א   י","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"ך   כּ","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"כּ   ך","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"},
    {"show":"י   בּ","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"ט","say":"Tes","kind":"name"},
    {"show":"ח","say":"Ches","kind":"name"}
  ],
  check: [
    {"show":"י","say":"Yud","kind":"name"},
    {"show":"כּ","say":"Kaf","kind":"name"},
    {"show":"ך","say":"Chaf at the end","kind":"name"},
    {"show":"ח   ך","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"},
    {"show":"ח   כּ","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"ט   י","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"}
  ],
  check2: [
    {"show":"בּ   י","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"א   כּ","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"א   ך","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"},
    {"show":"י   ג","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"כּ   ג","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"ך   בּ","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"}
  ],
 },
 "n:ל+מ+ם": {
  ido: [
    {"show":"ל","say":"Lamed","kind":"name"},
    {"show":"מ","say":"Mem","kind":"name"},
    {"show":"ם","say":"Mem at the end","kind":"name"}
  ],
  wedo: [
    {"show":"ל   א","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"מ   ם","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"ם   מ","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"}
  ],
  youdo: [
    {"show":"ל","say":"Lamed","kind":"name"},
    {"show":"מ","say":"Mem","kind":"name"},
    {"show":"ם","say":"Mem at the end","kind":"name"},
    {"show":"א   ל","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"ם   מ","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"מ   ם","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"},
    {"show":"ל   בּ","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"ך","say":"Chaf at the end","kind":"name"},
    {"show":"כּ","say":"Kaf","kind":"name"}
  ],
  check: [
    {"show":"ל","say":"Lamed","kind":"name"},
    {"show":"מ","say":"Mem","kind":"name"},
    {"show":"ם","say":"Mem at the end","kind":"name"},
    {"show":"ז   ם","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"},
    {"show":"ז   מ","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"ח   ל","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"}
  ],
  check2: [
    {"show":"בּ   ל","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"א   מ","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"א   ם","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"},
    {"show":"ל   ג","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"מ   בּ","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"ם   בּ","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"}
  ],
 },
 "n:נ+ן": {
  ido: [
    {"show":"נ","say":"Nun","kind":"name"},
    {"show":"ן","say":"Nun at the end","kind":"name"}
  ],
  wedo: [
    {"show":"נ   ן","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"ן   נ","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"}
  ],
  youdo: [
    {"show":"נ","say":"Nun","kind":"name"},
    {"show":"ן","say":"Nun at the end","kind":"name"},
    {"show":"ן   נ","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"נ   ן","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"נ   א","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"ן   א","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"א   נ","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"ם","say":"Mem at the end","kind":"name"},
    {"show":"מ","say":"Mem","kind":"name"}
  ],
  check: [
    {"show":"נ","say":"Nun","kind":"name"},
    {"show":"ן","say":"Nun at the end","kind":"name"},
    {"show":"ט   ן","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"ח   נ","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"ן   ט","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"נ   ח","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"}
  ],
  check2: [
    {"show":"א   נ","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"א   ן","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"נ   בּ","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"ן   בּ","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"בּ   נ","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"בּ   ן","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"}
  ],
 },
 "n:ס": {
  ido: [
    {"show":"ס","say":"Samech","kind":"name"}
  ],
  wedo: [
    {"show":"ס   א","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"א   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"}
  ],
  youdo: [
    {"show":"ס","say":"Samech","kind":"name"},
    {"show":"א   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ס   בּ","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"בּ   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ס   ג","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ג   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ס   ד","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ן","say":"Nun at the end","kind":"name"},
    {"show":"נ","say":"Nun","kind":"name"}
  ],
  check: [
    {"show":"ס","say":"Samech","kind":"name"},
    {"show":"ח   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ס   ח","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ז   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ס   ז","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ו   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"}
  ],
  check2: [
    {"show":"בּ   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ס   ג","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ג   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ס   ד","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ד   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ס   ה","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"}
  ],
 },
 "cmp:בּ+כּ": {
  ido: [
    {"show":"בּ","say":"Beis","kind":"name"},
    {"show":"כּ","say":"Kaf","kind":"name"},
    {"show":"ג","say":"Gimmel","kind":"name"}
  ],
  wedo: [
    {"show":"בּ   כּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"כּ   בּ","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"ג   נ","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"נ   ג","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"}
  ],
  youdo: [
    {"show":"בּ   כּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"כּ   בּ","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"ג   נ","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"נ   ג","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"ט   מ","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"מ   ט","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"בּ","say":"Beis","kind":"name"},
    {"show":"כּ","say":"Kaf","kind":"name"},
    {"show":"ג","say":"Gimmel","kind":"name"}
  ],
  check: [
    {"show":"כּ   בּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"בּ   כּ","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"נ   ג","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"ג   נ","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"מ   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"ט   מ","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"בּ","say":"Beis","kind":"name"},
    {"show":"כּ","say":"Kaf","kind":"name"}
  ],
  check2: [
    {"show":"בּ   כּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"כּ   בּ","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"ג   נ","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"נ   ג","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"ט   מ","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"מ   ט","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"בּ","say":"Beis","kind":"name"},
    {"show":"כּ","say":"Kaf","kind":"name"}
  ],
 },
 "cmp:ן+ם": {
  ido: [
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"ז","say":"Zayin","kind":"name"},
    {"show":"ן","say":"Nun at the end","kind":"name"}
  ],
  wedo: [
    {"show":"ו   ז","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ז   ו","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ן   ו","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"ס   ם","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"}
  ],
  youdo: [
    {"show":"ו   ז","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ו   ן","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ז   ו","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ז   ן","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ן   ו","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"ן   ז","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"ס   ם","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ם   ס","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"},
    {"show":"ו","say":"Vov","kind":"name"}
  ],
  check: [
    {"show":"ז   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ן   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ו   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ן   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ו   ן","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"ז   ן","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"ם   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ס   ם","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"}
  ],
  check2: [
    {"show":"ו   ז","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ו   ן","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"ז   ו","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ז   ן","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"ן   ו","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"ן   ז","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"ס   ם","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"ם   ס","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"}
  ],
 },
 "check:fortress2": {
  ido: [
    {"show":"י","say":"Yud","kind":"name"},
    {"show":"כּ","say":"Kaf","kind":"name"},
    {"show":"ך","say":"Chaf at the end","kind":"name"}
  ],
  wedo: [
    {"show":"י   א","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"כּ   ך","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"ך   כּ","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"},
    {"show":"ל   א","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"}
  ],
  youdo: [
    {"show":"י","say":"Yud","kind":"name"},
    {"show":"ך   כּ","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"ך","say":"Chaf at the end","kind":"name"},
    {"show":"א   ל","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"מ","say":"Mem","kind":"name"},
    {"show":"מ   ם","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"},
    {"show":"נ","say":"Nun","kind":"name"},
    {"show":"נ   ן","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"ס","say":"Samech","kind":"name"}
  ],
  check: [
    {"show":"י   בּ","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"כּ","say":"Kaf","kind":"name"},
    {"show":"ך   א","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"},
    {"show":"ל","say":"Lamed","kind":"name"},
    {"show":"מ   ט","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"ם","say":"Mem at the end","kind":"name"},
    {"show":"נ   ג","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"ן","say":"Nun at the end","kind":"name"},
    {"show":"ס   א","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"}
  ],
  check2: [
    {"show":"בּ   י","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"כּ   א","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"א   ך","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"},
    {"show":"ל   ג","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"ט   מ","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"ם   א","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"},
    {"show":"ג   נ","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"ן   ז","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"א   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"}
  ],
 },
 "n:ע+פּ+ף": {
  ido: [
    {"show":"ע","say":"Ayin","kind":"name"},
    {"show":"פּ","say":"Pei","kind":"name"},
    {"show":"ף","say":"Fei at the end","kind":"name"}
  ],
  wedo: [
    {"show":"ע   בּ","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"},
    {"show":"פּ   ף","say":"Pei","kind":"pick","ask":"Which one is Pei?","answer":"פּ"},
    {"show":"ף   פּ","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"}
  ],
  youdo: [
    {"show":"ע","say":"Ayin","kind":"name"},
    {"show":"פּ","say":"Pei","kind":"name"},
    {"show":"ף","say":"Fei at the end","kind":"name"},
    {"show":"בּ   ע","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"},
    {"show":"ף   פּ","say":"Pei","kind":"pick","ask":"Which one is Pei?","answer":"פּ"},
    {"show":"פּ   ף","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"},
    {"show":"ע   ג","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"},
    {"show":"ס","say":"Samech","kind":"name"},
    {"show":"ן","say":"Nun at the end","kind":"name"}
  ],
  check: [
    {"show":"ע","say":"Ayin","kind":"name"},
    {"show":"פּ","say":"Pei","kind":"name"},
    {"show":"ף","say":"Fei at the end","kind":"name"},
    {"show":"ז   ף","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"},
    {"show":"ז   פּ","say":"Pei","kind":"pick","ask":"Which one is Pei?","answer":"פּ"},
    {"show":"ט   ע","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"}
  ],
  check2: [
    {"show":"ג   ע","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"},
    {"show":"א   פּ","say":"Pei","kind":"pick","ask":"Which one is Pei?","answer":"פּ"},
    {"show":"א   ף","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"},
    {"show":"ע   ד","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"},
    {"show":"פּ   בּ","say":"Pei","kind":"pick","ask":"Which one is Pei?","answer":"פּ"},
    {"show":"ף   בּ","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"}
  ],
 },
 "n:צ+ץ+ק": {
  ido: [
    {"show":"צ","say":"Tzadik","kind":"name"},
    {"show":"ץ","say":"Tzadik at the end","kind":"name"},
    {"show":"ק","say":"Kuf","kind":"name"}
  ],
  wedo: [
    {"show":"צ   ץ","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"ץ   צ","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"ק   א","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"}
  ],
  youdo: [
    {"show":"צ","say":"Tzadik","kind":"name"},
    {"show":"ץ","say":"Tzadik at the end","kind":"name"},
    {"show":"ק","say":"Kuf","kind":"name"},
    {"show":"ץ   צ","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"צ   ץ","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"א   ק","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"},
    {"show":"צ   א","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"ף","say":"Fei at the end","kind":"name"},
    {"show":"פּ","say":"Pei","kind":"name"}
  ],
  check: [
    {"show":"צ","say":"Tzadik","kind":"name"},
    {"show":"ץ","say":"Tzadik at the end","kind":"name"},
    {"show":"ק","say":"Kuf","kind":"name"},
    {"show":"ט   ק","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"},
    {"show":"ז   ץ","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"ז   צ","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"}
  ],
  check2: [
    {"show":"א   צ","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"א   ץ","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"בּ   ק","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"},
    {"show":"צ   בּ","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"ץ   בּ","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"ק   ג","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"}
  ],
 },
 "n:ר+שׁ": {
  ido: [
    {"show":"ר","say":"Reish","kind":"name"},
    {"show":"שׁ","say":"Shin","kind":"name"}
  ],
  wedo: [
    {"show":"ר   א","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"שׁ   א","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"}
  ],
  youdo: [
    {"show":"ר","say":"Reish","kind":"name"},
    {"show":"שׁ","say":"Shin","kind":"name"},
    {"show":"א   ר","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"א   שׁ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"ר   בּ","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"שׁ   בּ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"בּ   ר","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"ק","say":"Kuf","kind":"name"},
    {"show":"ץ","say":"Tzadik at the end","kind":"name"}
  ],
  check: [
    {"show":"ר","say":"Reish","kind":"name"},
    {"show":"שׁ","say":"Shin","kind":"name"},
    {"show":"ח   שׁ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"י   ר","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"שׁ   ח","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"ר   י","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"}
  ],
  check2: [
    {"show":"בּ   ר","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"בּ   שׁ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"ר   ג","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"שׁ   ג","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"ג   ר","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"ג   שׁ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"}
  ],
 },
 "n:תּ": {
  ido: [
    {"show":"תּ","say":"Tuf","kind":"name"}
  ],
  wedo: [
    {"show":"תּ   א","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"א   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"}
  ],
  youdo: [
    {"show":"תּ","say":"Tuf","kind":"name"},
    {"show":"א   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תּ   בּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"בּ   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תּ   ג","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"ג   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תּ   ד","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"שׁ","say":"Shin","kind":"name"},
    {"show":"ר","say":"Reish","kind":"name"}
  ],
  check: [
    {"show":"תּ","say":"Tuf","kind":"name"},
    {"show":"י   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תּ   י","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"ט   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תּ   ט","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"ז   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"}
  ],
  check2: [
    {"show":"בּ   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תּ   ג","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"ג   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תּ   ד","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"ד   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תּ   ו","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"}
  ],
 },
 "cmp:ר+ת": {
  ido: [
    {"show":"ד","say":"Daled","kind":"name"},
    {"show":"ר","say":"Reish","kind":"name"},
    {"show":"ה","say":"Hei","kind":"name"}
  ],
  wedo: [
    {"show":"ד   ר","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"ר   ד","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"ה   ח","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ח   ה","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"}
  ],
  youdo: [
    {"show":"ד   ר","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"ר   ד","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"ה   ח","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ה   תּ","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ח   ה","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"ח   תּ","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"תּ   ה","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תּ   ח","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"ע   צ","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"}
  ],
  check: [
    {"show":"ר   ד","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"ד   ר","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"ח   ה","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"תּ   ה","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ה   ח","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"תּ   ח","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"ה   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"ח   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"}
  ],
  check2: [
    {"show":"ד   ר","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"ר   ד","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"ה   ח","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ה   תּ","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"ח   ה","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"ח   תּ","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"תּ   ה","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תּ   ח","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"}
  ],
 },
 "n:ב+כ": {
  ido: [
    {"show":"ב","say":"Veis","kind":"name"},
    {"show":"כ","say":"Chaf","kind":"name"}
  ],
  wedo: [
    {"show":"ב   בּ","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"כ   כּ","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"}
  ],
  youdo: [
    {"show":"ב","say":"Veis","kind":"name"},
    {"show":"כ","say":"Chaf","kind":"name"},
    {"show":"בּ   ב","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"כּ   כ","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"ב   א","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"כ   א","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"א   ב","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"תּ","say":"Tuf","kind":"name"},
    {"show":"שׁ","say":"Shin","kind":"name"}
  ],
  check: [
    {"show":"ב","say":"Veis","kind":"name"},
    {"show":"כ","say":"Chaf","kind":"name"},
    {"show":"ז   כ","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"ח   ב","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"כ   ז","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"ב   ח","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"}
  ],
  check2: [
    {"show":"א   ב","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"א   כ","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"ב   ג","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"כ   בּ","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"ג   ב","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"בּ   כ","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"}
  ],
 },
 "n:פ+ת+שׂ": {
  ido: [
    {"show":"פ","say":"Fei","kind":"name"},
    {"show":"ת","say":"Suf","kind":"name"},
    {"show":"שׂ","say":"Sin","kind":"name"}
  ],
  wedo: [
    {"show":"פ   פּ","say":"Fei","kind":"pick","ask":"Which one is Fei?","answer":"פ"},
    {"show":"ת   תּ","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"שׂ   שׁ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"}
  ],
  youdo: [
    {"show":"פ","say":"Fei","kind":"name"},
    {"show":"ת","say":"Suf","kind":"name"},
    {"show":"שׂ","say":"Sin","kind":"name"},
    {"show":"פּ   פ","say":"Fei","kind":"pick","ask":"Which one is Fei?","answer":"פ"},
    {"show":"תּ   ת","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"שׁ   שׂ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"},
    {"show":"פ   א","say":"Fei","kind":"pick","ask":"Which one is Fei?","answer":"פ"},
    {"show":"כ","say":"Chaf","kind":"name"},
    {"show":"ב","say":"Veis","kind":"name"}
  ],
  check: [
    {"show":"פ","say":"Fei","kind":"name"},
    {"show":"ת","say":"Suf","kind":"name"},
    {"show":"שׂ","say":"Sin","kind":"name"},
    {"show":"ז   שׂ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"},
    {"show":"ז   ת","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"ז   פ","say":"Fei","kind":"pick","ask":"Which one is Fei?","answer":"פ"}
  ],
  check2: [
    {"show":"א   פ","say":"Fei","kind":"pick","ask":"Which one is Fei?","answer":"פ"},
    {"show":"א   ת","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"א   שׂ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"},
    {"show":"פ   בּ","say":"Fei","kind":"pick","ask":"Which one is Fei?","answer":"פ"},
    {"show":"ת   בּ","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"שׂ   בּ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"}
  ],
 },
 "check:letters3": {
  ido: [
    {"show":"ע","say":"Ayin","kind":"name"},
    {"show":"פּ","say":"Pei","kind":"name"},
    {"show":"ף","say":"Fei at the end","kind":"name"}
  ],
  wedo: [
    {"show":"ע   צ","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"},
    {"show":"פּ   ף","say":"Pei","kind":"pick","ask":"Which one is Pei?","answer":"פּ"},
    {"show":"ף   פּ","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"},
    {"show":"צ   ץ","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"}
  ],
  youdo: [
    {"show":"ע","say":"Ayin","kind":"name"},
    {"show":"ף   פּ","say":"Pei","kind":"pick","ask":"Which one is Pei?","answer":"פּ"},
    {"show":"ף","say":"Fei at the end","kind":"name"},
    {"show":"ץ   צ","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"ץ","say":"Tzadik at the end","kind":"name"},
    {"show":"א   ק","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"},
    {"show":"ר","say":"Reish","kind":"name"},
    {"show":"שׂ   שׁ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"תּ","say":"Tuf","kind":"name"},
    {"show":"בּ   ב","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"כ","say":"Chaf","kind":"name"},
    {"show":"פּ   פ","say":"Fei","kind":"pick","ask":"Which one is Fei?","answer":"פ"},
    {"show":"ת","say":"Suf","kind":"name"},
    {"show":"שׁ   שׂ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"}
  ],
  check: [
    {"show":"ע   בּ","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"},
    {"show":"פּ","say":"Pei","kind":"name"},
    {"show":"ף   א","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"},
    {"show":"צ","say":"Tzadik","kind":"name"},
    {"show":"ץ   א","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"ק","say":"Kuf","kind":"name"},
    {"show":"ר   א","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"שׁ","say":"Shin","kind":"name"},
    {"show":"תּ   ה","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"ב","say":"Veis","kind":"name"},
    {"show":"כ   א","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"פ","say":"Fei","kind":"name"},
    {"show":"ת   א","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"שׂ","say":"Sin","kind":"name"}
  ],
  check2: [
    {"show":"בּ   ע","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"},
    {"show":"פּ   א","say":"Pei","kind":"pick","ask":"Which one is Pei?","answer":"פּ"},
    {"show":"א   ף","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"},
    {"show":"צ   א","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"א   ץ","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"ק   ג","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"},
    {"show":"א   ר","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"שׁ   בּ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"ה   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"ב   ג","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"א   כ","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"פ   בּ","say":"Fei","kind":"pick","ask":"Which one is Fei?","answer":"פ"},
    {"show":"א   ת","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"שׂ   בּ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"}
  ],
 },
 "n:kometz+pasach": {
  ido: [
    {"show":"אָ","say":"aw","parts":["א","ָ"],"partsSay":["(quiet)","aw"],"kind":"beat"},
    {"show":"אַ","say":"ah","parts":["א","ַ"],"partsSay":["(quiet)","ah"],"kind":"beat"},
    {"parts":["aw","gaw"],"show":"אָגָ","say":"aw-gaw","kind":"made"}
  ],
  wedo: [
    {"show":"בָּ","say":"baw","kind":"beat"},
    {"show":"בַּ","say":"bah","kind":"beat"},
    {"show":"אַדָ","say":"a-daw","kind":"made"}
  ],
  youdo: [
    {"show":"אָ","say":"aw","kind":"beat"},
    {"show":"אַ","say":"ah","kind":"beat"},
    {"show":"בָּ","say":"baw","kind":"beat"},
    {"show":"בַּ","say":"bah","kind":"beat"},
    {"show":"אַ   אָ","say":"ah","kind":"pick","ask":"Which one says \"ah\"?","answer":"אַ"},
    {"show":"אָ  בַּ  גָּ","say":"aw bah gaw","kind":"row"},
    {"show":"בָּדָ","say":"baw-daw","kind":"made"},
    {"show":"דַּגָ","say":"da-gaw","kind":"made"},
    {"show":"הָדָ","say":"haw-daw","kind":"made"}
  ],
  check: [
    {"show":"גָּ","say":"gaw","kind":"beat"},
    {"show":"גַּ","say":"gah","kind":"beat"},
    {"show":"דָּ","say":"daw","kind":"beat"},
    {"show":"דַּ","say":"dah","kind":"beat"},
    {"show":"הָ","say":"haw","kind":"beat"},
    {"show":"הַ","say":"hah","kind":"beat"}
  ],
  check2: [
    {"show":"בָּ   בַּ","say":"baw","kind":"pick","ask":"Which one says \"baw\"?","answer":"בָּ"},
    {"show":"גַּ   גָּ","say":"gah","kind":"pick","ask":"Which one says \"gah\"?","answer":"גַּ"},
    {"show":"דָּ   דַּ","say":"daw","kind":"pick","ask":"Which one says \"daw\"?","answer":"דָּ"},
    {"show":"הַ   הָ","say":"hah","kind":"pick","ask":"Which one says \"hah\"?","answer":"הַ"},
    {"show":"בָּ  גַּ  דָּ","say":"baw gah daw","kind":"row"},
    {"show":"גָּ  דַּ  הָ","say":"gaw dah haw","kind":"row"}
  ],
 },
 "set:b1:2": {
  ido: [
    {"show":"וָ","say":"vaw","parts":["ו","ָ"],"partsSay":["v","aw"],"kind":"beat"},
    {"show":"וַ","say":"vah","parts":["ו","ַ"],"partsSay":["v","ah"],"kind":"beat"},
    {"parts":["vaw","gaw"],"show":"וָגָ","say":"vaw-gaw","kind":"made"}
  ],
  wedo: [
    {"show":"זָ","say":"zaw","kind":"beat"},
    {"show":"זַ","say":"zah","kind":"beat"},
    {"show":"וַדָ","say":"va-daw","kind":"made"}
  ],
  youdo: [
    {"show":"וָ","say":"vaw","kind":"beat"},
    {"show":"וַ","say":"vah","kind":"beat"},
    {"show":"זָ","say":"zaw","kind":"beat"},
    {"show":"זַ","say":"zah","kind":"beat"},
    {"show":"וַ   וָ","say":"vah","kind":"pick","ask":"Which one says \"vah\"?","answer":"וַ"},
    {"show":"וָ  זַ  חָ","say":"vaw zah chaw","kind":"row"},
    {"show":"וָחָ","say":"vaw-chaw","kind":"made"},
    {"show":"וַטָ","say":"va-taw","kind":"made"},
    {"show":"זָדָ","say":"zaw-daw","kind":"made"}
  ],
  check: [
    {"show":"חָ","say":"chaw","kind":"beat"},
    {"show":"חַ","say":"chah","kind":"beat"},
    {"show":"טָ","say":"taw","kind":"beat"},
    {"show":"טַ","say":"tah","kind":"beat"},
    {"show":"זָ   זַ","say":"zaw","kind":"pick","ask":"Which one says \"zaw\"?","answer":"זָ"},
    {"show":"זַוָ","say":"za-vaw","kind":"made"}
  ],
  check2: [
    {"show":"חַ   חָ","say":"chah","kind":"pick","ask":"Which one says \"chah\"?","answer":"חַ"},
    {"show":"טָ   טַ","say":"taw","kind":"pick","ask":"Which one says \"taw\"?","answer":"טָ"},
    {"show":"זָ  חַ  טָ","say":"zaw chah taw","kind":"row"},
    {"show":"חָ  טַ  זָ","say":"chaw tah zaw","kind":"row"},
    {"show":"חַזָ","say":"cha-zaw","kind":"made"},
    {"show":"טָגָ","say":"taw-gaw","kind":"made"}
  ],
 },
 "set:b1:3": {
  ido: [
    {"show":"יָ","say":"yaw","parts":["י","ָ"],"partsSay":["y","aw"],"kind":"beat"},
    {"show":"יַ","say":"yah","parts":["י","ַ"],"partsSay":["y","ah"],"kind":"beat"},
    {"parts":["yaw","gaw"],"show":"יָגָ","say":"yaw-gaw","kind":"made"}
  ],
  wedo: [
    {"show":"כָּ","say":"kaw","kind":"beat"},
    {"show":"כַּ","say":"kah","kind":"beat"},
    {"show":"יַדָ","say":"ya-daw","kind":"made"}
  ],
  youdo: [
    {"show":"יָ","say":"yaw","kind":"beat"},
    {"show":"יַ","say":"yah","kind":"beat"},
    {"show":"כָּ","say":"kaw","kind":"beat"},
    {"show":"כַּ","say":"kah","kind":"beat"},
    {"show":"יַ   יָ","say":"yah","kind":"pick","ask":"Which one says \"yah\"?","answer":"יַ"},
    {"show":"יָ  כַּ  לָ","say":"yaw kah law","kind":"row"},
    {"show":"לָ  מַ  נָ","say":"law mah naw","kind":"row"},
    {"show":"לַ  סָ  מָ","say":"lah saw maw","kind":"row"},
    {"show":"נַ  סַ  יָ","say":"nah sah yaw","kind":"row"},
    {"show":"לָךָ","say":"law-chaw","kind":"made"}
  ],
  check: [
    {"show":"לָ","say":"law","kind":"beat"},
    {"show":"לַ","say":"lah","kind":"beat"},
    {"show":"מָ","say":"maw","kind":"beat"},
    {"show":"מַ","say":"mah","kind":"beat"},
    {"show":"נָ","say":"naw","kind":"beat"},
    {"show":"נַ","say":"nah","kind":"beat"}
  ],
  check2: [
    {"show":"סָ","say":"saw","kind":"beat"},
    {"show":"סַ","say":"sah","kind":"beat"},
    {"show":"כָּ   כַּ","say":"kaw","kind":"pick","ask":"Which one says \"kaw\"?","answer":"כָּ"},
    {"show":"לַ   לָ","say":"lah","kind":"pick","ask":"Which one says \"lah\"?","answer":"לַ"},
    {"show":"מָ   מַ","say":"maw","kind":"pick","ask":"Which one says \"maw\"?","answer":"מָ"},
    {"show":"נַ   נָ","say":"nah","kind":"pick","ask":"Which one says \"nah\"?","answer":"נַ"}
  ],
 },
 "set:b1:4": {
  ido: [
    {"show":"עָ","say":"aw","parts":["ע","ָ"],"partsSay":["(quiet)","aw"],"kind":"beat"},
    {"show":"עַ","say":"ah","parts":["ע","ַ"],"partsSay":["(quiet)","ah"],"kind":"beat"},
    {"parts":["aw","gaw"],"show":"עָגָ","say":"aw-gaw","kind":"made"}
  ],
  wedo: [
    {"show":"פָּ","say":"paw","kind":"beat"},
    {"show":"פַּ","say":"pah","kind":"beat"},
    {"show":"עַדָ","say":"a-daw","kind":"made"}
  ],
  youdo: [
    {"show":"עָ","say":"aw","kind":"beat"},
    {"show":"עַ","say":"ah","kind":"beat"},
    {"show":"פָּ","say":"paw","kind":"beat"},
    {"show":"פַּ","say":"pah","kind":"beat"},
    {"show":"עַ   עָ","say":"ah","kind":"pick","ask":"Which one says \"ah\"?","answer":"עַ"},
    {"show":"עָ  פַּ  צָ","say":"aw pah tzaw","kind":"row"},
    {"show":"צָ  קַ  רָ","say":"tzaw kah raw","kind":"row"},
    {"show":"צַ  קָ  רַ","say":"tzah kaw rah","kind":"row"},
    {"show":"שָׁ  תַּ  שַׁ","say":"shaw tah shah","kind":"row"},
    {"show":"תָּ  צָ  קַ","say":"taw tzaw kah","kind":"row"}
  ],
  check: [
    {"show":"צָ","say":"tzaw","kind":"beat"},
    {"show":"צַ","say":"tzah","kind":"beat"},
    {"show":"קָ","say":"kaw","kind":"beat"},
    {"show":"קַ","say":"kah","kind":"beat"},
    {"show":"רָ","say":"raw","kind":"beat"},
    {"show":"רַ","say":"rah","kind":"beat"}
  ],
  check2: [
    {"show":"שָׁ","say":"shaw","kind":"beat"},
    {"show":"שַׁ","say":"shah","kind":"beat"},
    {"show":"תָּ","say":"taw","kind":"beat"},
    {"show":"תַּ","say":"tah","kind":"beat"},
    {"show":"פָּ   פַּ","say":"paw","kind":"pick","ask":"Which one says \"paw\"?","answer":"פָּ"},
    {"show":"צַ   צָ","say":"tzah","kind":"pick","ask":"Which one says \"tzah\"?","answer":"צַ"}
  ],
 },
 "set:b1:5": {
  ido: [
    {"show":"שָׂ","say":"saw","parts":["שׂ","ָ"],"partsSay":["s","aw"],"kind":"beat"},
    {"show":"שַׂ","say":"sah","parts":["שׂ","ַ"],"partsSay":["s","ah"],"kind":"beat"},
    {"show":"מָכָדָ","say":"maw-chaw-daw","parts":["maw","chaw","daw"],"kind":"made"}
  ],
  wedo: [
    {"show":"אַבָ","say":"a-vaw","kind":"made"},
    {"show":"לָפָגָ","say":"law-faw-gaw","kind":"made"},
    {"show":"נָתָ","say":"naw-saw","kind":"made"}
  ],
  youdo: [
    {"show":"שָׂ","say":"saw","kind":"beat"},
    {"show":"שַׂ","say":"sah","kind":"beat"},
    {"show":"שָׂ   שָׁ","say":"saw","kind":"pick","ask":"Which one says \"saw\"?","answer":"שָׂ"},
    {"show":"דַּכָלָ","say":"da-chaw-law","kind":"made"},
    {"show":"יָפָטָ","say":"yaw-faw-taw","kind":"made"},
    {"show":"אָבָ  אַכָרָ  אָפָלָ","say":"aw-vaw a-chaw-raw aw-faw-law","kind":"row"},
    {"show":"אָבַגָ","say":"aw-va-gaw","kind":"made"},
    {"show":"יָכַדָ","say":"yaw-cha-daw","kind":"made"},
    {"show":"מָפַזָ","say":"maw-fa-zaw","kind":"made"},
    {"show":"רָתַגָ","say":"raw-sa-gaw","kind":"made"}
  ],
  check: [
    {"show":"שָׂחָ","say":"saw-chaw","kind":"made"},
    {"show":"מַבָ","say":"ma-vaw","kind":"made"},
    {"show":"קָכָזָ","say":"kaw-chaw-zaw","kind":"made"},
    {"show":"סַפָדָ","say":"sa-faw-daw","kind":"made"},
    {"show":"דָּתָ","say":"daw-saw","kind":"made"},
    {"show":"שַׁ   שַׂ","say":"sah","kind":"pick","ask":"Which one says \"sah\"?","answer":"שַׂ"}
  ],
  check2: [
    {"show":"צָבָ","say":"tzaw-vaw","kind":"made"},
    {"show":"טַכָגָ","say":"ta-chaw-gaw","kind":"made"},
    {"show":"עָפָלָ","say":"aw-faw-law","kind":"made"},
    {"show":"זַתָ","say":"za-saw","kind":"made"},
    {"show":"שָׂרָ","say":"saw-raw","kind":"made"},
    {"show":"שָׂבָ","say":"saw-vaw","kind":"made"}
  ],
 },
 "n:closed": {
  ido: [
    {"show":"אָב","say":"awv","parts":["awv"],"mean":"a father","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אָב","say":"awv","kind":"real","mean":"a father"},
    {"show":"אָבָג","say":"aw-vawg","kind":"made"},
    {"show":"אָג","say":"awg","kind":"made"}
  ],
  youdo: [
    {"show":"גָּג","say":"gawg","kind":"real","mean":"a roof"},
    {"show":"בָּג","say":"bawg","kind":"made"},
    {"show":"בָּג  גָּאָב  אָבָג","say":"bawg gaw-awv aw-vawg","kind":"row"},
    {"show":"בָּ  גָּאָב  אָג","say":"baw gaw-awv awg","kind":"row"},
    {"show":"גָּ  בָּג  גָּב","say":"gaw bawg gawv","kind":"row"},
    {"show":"גָּ  אָבָג  בָּג","say":"gaw aw-vawg bawg","kind":"row"},
    {"show":"אָג  גָּאָב  גָּב","say":"awg gaw-awv gawv","kind":"row"},
    {"show":"אָבָג  גָּב  גָּאָב","say":"aw-vawg gawv gaw-awv","kind":"row"}
  ],
  check: [
    {"show":"אָגָב","say":"aw-gawv","kind":"made"},
    {"show":"גָּב","say":"gawv","kind":"made"},
    {"show":"גָּאָב","say":"gaw-awv","kind":"made"},
    {"show":"גָּבָב","say":"gaw-vawv","kind":"made"},
    {"show":"אָגָג","say":"aw-gawg","kind":"made"},
    {"show":"בָּב","say":"bawv","kind":"made"}
  ],
  check2: [
    {"show":"בָּגָב","say":"baw-gawv","kind":"made"},
    {"show":"בָּבָב","say":"baw-vawv","kind":"made"},
    {"show":"בָּבָג","say":"baw-vawg","kind":"made"},
    {"show":"אָבָב","say":"aw-vawv","kind":"made"},
    {"show":"גָּבָג","say":"gaw-vawg","kind":"made"},
    {"show":"בָּגָג","say":"baw-gawg","kind":"made"}
  ],
 },
 "set:b1:words": {
  ido: [
    {"show":"יָפָה","say":"yaw-faw","parts":["yaw","faw"],"mean":"pretty","real":true,"kind":"real"},
    {"show":"קָנָה","say":"kaw-naw","parts":["kaw","naw"],"mean":"he bought","real":true,"kind":"real"},
    {"show":"שָׁתָה","say":"shaw-saw","parts":["shaw","saw"],"mean":"he drank","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"רָאָה","say":"raw-aw","kind":"real","mean":"he saw"},
    {"show":"עָנָה","say":"aw-naw","kind":"real","mean":"he answered"},
    {"show":"בָּנָה","say":"baw-naw","kind":"real","mean":"he built"}
  ],
  youdo: [
    {"show":"מַה","say":"mah","kind":"real","mean":"what"},
    {"show":"נָא","say":"naw","kind":"real","mean":"please"},
    {"show":"קָרָא","say":"kaw-raw","kind":"real","mean":"he read"},
    {"show":"מָצָא","say":"maw-tzaw","kind":"real","mean":"he found"},
    {"show":"עָשָׂה","say":"aw-saw","kind":"real","mean":"he did"},
    {"show":"רָצָה","say":"raw-tzaw","kind":"real","mean":"he wanted"},
    {"show":"חָיָה","say":"chaw-yaw","kind":"real","mean":"he lived"},
    {"show":"זָכָה","say":"zaw-chaw","kind":"real","mean":"he won"}
  ],
  check: [
    {"show":"יָצָא","say":"yaw-tzaw","kind":"real","mean":"he went out"},
    {"show":"בָּכָה","say":"baw-chaw","kind":"real","mean":"he cried"},
    {"show":"הָיָה","say":"haw-yaw","kind":"real","mean":"it was"},
    {"show":"פָּנָה","say":"paw-naw","kind":"real","mean":"he turned"},
    {"show":"נָשָׂא","say":"naw-saw","kind":"real","mean":"he carried"},
    {"show":"שָׁנָה","say":"shaw-naw","kind":"real","mean":"a year"}
  ],
  check2: [
    {"show":"מָלָא","say":"maw-law","kind":"real","mean":"full"},
    {"show":"צָמָא","say":"tzaw-maw","kind":"real","mean":"thirsty"},
    {"show":"תָּלָה","say":"taw-law","kind":"real","mean":"he hung it up"},
    {"show":"כָּלָה","say":"kaw-law","kind":"real","mean":"it was used up"},
    {"show":"נָטָה","say":"naw-taw","kind":"real","mean":"he stretched out"},
    {"show":"מָה","say":"maw","kind":"real","mean":"what"}
  ]
 },
 "n:quiet": {
  ido: [
    {"show":"שָׁנָה","say":"shaw-naw","parts":["shaw","naw"],"mean":"a year","real":true,"kind":"real"},
    {"show":"מָה","say":"maw","parts":["maw"],"mean":"what","real":true,"kind":"real"},
    {"show":"בָּא","say":"baw","parts":["baw"],"mean":"came","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"בָּא","say":"baw","kind":"real","mean":"came"},
    {"show":"קַה","say":"kah","kind":"made"},
    {"show":"זָפָה","say":"zaw-faw","kind":"made"}
  ],
  youdo: [
    {"show":"מַה","say":"mah","kind":"real","mean":"what"},
    {"show":"מָה","say":"maw","kind":"real","mean":"what"},
    {"show":"בָּנָה","say":"baw-naw","kind":"real","mean":"he built"},
    {"show":"בָּכָה","say":"baw-chaw","kind":"made"},
    {"show":"רַ  צָכָה  הַ","say":"rah tzaw-chaw hah","kind":"row"},
    {"show":"קַה  טַ  שַׂ","say":"kah tah sah","kind":"row"},
    {"show":"סַ  בָּכָה  בַּ","say":"sah baw-chaw bah","kind":"row"},
    {"show":"כָּ  נָבָה  חַ","say":"kaw naw-vaw chah","kind":"row"}
  ],
  check: [
    {"show":"יָפָה","say":"yaw-faw","kind":"real","mean":"pretty"},
    {"show":"יָצָא","say":"yaw-tzaw","kind":"real","mean":"went out"},
    {"show":"מָצָא","say":"maw-tzaw","kind":"real","mean":"found"},
    {"show":"צָכָה","say":"tzaw-chaw","kind":"made"},
    {"show":"עָשָׂה","say":"aw-saw","kind":"real","mean":"he did"},
    {"show":"קָרָא","say":"kaw-raw","kind":"real","mean":"he read"}
  ],
  check2: [
    {"show":"רָאָה","say":"raw-aw","kind":"real","mean":"he saw"},
    {"show":"דָּנָה","say":"daw-naw","kind":"made"},
    {"show":"שָׁרָה","say":"shaw-raw","kind":"made"},
    {"show":"נָחָה","say":"naw-chaw","kind":"made"},
    {"show":"שָׁנָה","say":"shaw-naw","kind":"real","mean":"a year"},
    {"show":"שָׂפָה","say":"saw-faw","kind":"real","mean":"a language"}
  ],
 },
 "n:chirik": {
  ido: [
    {"show":"אִ","say":"ee","parts":["א","ִ"],"partsSay":["(quiet)","ee"],"kind":"beat"},
    {"show":"אִגָ","say":"ee-gaw","kind":"made","parts":["ee","gaw"]},
    {"show":"בָּא","say":"baw","kind":"real","mean":"came","parts":["baw"],"real":true}
  ],
  wedo: [
    {"show":"בִּ","say":"bee","kind":"beat"},
    {"show":"גִּ","say":"gee","kind":"beat"},
    {"show":"דָּוִדִ","say":"daw-vee-dee","kind":"made"}
  ],
  youdo: [
    {"show":"דִּ","say":"dee","kind":"beat"},
    {"show":"הִ","say":"hee","kind":"beat"},
    {"show":"וִ","say":"vee","kind":"beat"},
    {"show":"זִ","say":"zee","kind":"beat"},
    {"show":"אַ   אִ","say":"ee","kind":"pick","ask":"Which one says \"ee\"?","answer":"אִ"},
    {"show":"אִ  בִּ  גִּ","say":"ee bee gee","kind":"row"},
    {"show":"בִּלָ","say":"bee-law","kind":"made"},
    {"show":"הָדִ","say":"haw-dee","kind":"made"},
    {"show":"דִּוָ","say":"dee-vaw","kind":"made"}
  ],
  check: [
    {"show":"חִ","say":"chee","kind":"beat"},
    {"show":"טִ","say":"tee","kind":"beat"},
    {"show":"בִּ   בָּ","say":"bee","kind":"pick","ask":"Which one says \"bee\"?","answer":"בִּ"},
    {"show":"דִּבָ","say":"dee-vaw","kind":"made"},
    {"show":"טָדִ","say":"taw-dee","kind":"made"},
    {"show":"בָּכָה","say":"baw-chaw","kind":"real","mean":"he cried"}
  ],
  check2: [
    {"show":"אִ","say":"ee","kind":"beat"},
    {"show":"גַּ   גִּ","say":"gee","kind":"pick","ask":"Which one says \"gee\"?","answer":"גִּ"},
    {"show":"הִסָ","say":"hee-saw","kind":"made"},
    {"show":"וִחָ","say":"vee-chaw","kind":"made"},
    {"show":"לָטִ","say":"law-tee","kind":"made"},
    {"show":"זִ  חִ  טִ","say":"zee chee tee","kind":"row"}
  ]
 },
 "set:b2:2": {
  ido: [
    {"show":"יִ","say":"yee","parts":["י","ִ"],"partsSay":["y","ee"],"kind":"beat"},
    {"show":"בָּנָה","say":"baw-naw","kind":"real","mean":"he built","parts":["baw","naw"],"real":true},
    {"show":"אָבִ","say":"aw-vee","kind":"made","parts":["aw","vee"]}
  ],
  wedo: [
    {"show":"כִּ","say":"kee","kind":"beat"},
    {"show":"לִ","say":"lee","kind":"beat"},
    {"show":"בָּרָא","say":"baw-raw","kind":"real","mean":"He created"}
  ],
  youdo: [
    {"show":"סִ  נִ  שִׂ","say":"see nee see","kind":"row"},
    {"show":"עִ  צִ  קִ","say":"ee tzee kee","kind":"row"},
    {"show":"רִ  שִׁ  תִּ","say":"ree shee tee","kind":"row"},
    {"show":"כִּ  יִ  לִ","say":"kee yee lee","kind":"row"},
    {"show":"שִׁ   שִׂ","say":"see","kind":"pick","ask":"Which one says \"see\"?","answer":"שִׂ"},
    {"show":"מַיִ","say":"ma-yee","kind":"made"},
    {"show":"לָכִדָ","say":"law-chee-daw","kind":"made"},
    {"show":"סָפִרָ","say":"saw-fee-raw","kind":"made"},
    {"show":"גָּתִ","say":"gaw-see","kind":"made"}
  ],
  check: [
    {"show":"זַיִתִ","say":"za-yee-see","kind":"made"},
    {"show":"עַיִ","say":"a-yee","kind":"made"},
    {"show":"נִחָ","say":"nee-chaw","kind":"made"},
    {"show":"רָבִ","say":"raw-vee","kind":"made"},
    {"show":"תִּ   תָּ","say":"tee","kind":"pick","ask":"Which one says \"tee\"?","answer":"תִּ"},
    {"show":"מִדָ","say":"mee-daw","kind":"made"}
  ],
  check2: [
    {"show":"בַּיִתִ","say":"ba-yee-see","kind":"made"},
    {"show":"שִׂ","say":"see","kind":"beat"},
    {"show":"צִלָ","say":"tzee-law","kind":"made"},
    {"show":"שָׁתִ","say":"shaw-see","kind":"made"},
    {"show":"חַיִלִ","say":"cha-yee-lee","kind":"made"},
    {"show":"פִּ   פַּ","say":"pee","kind":"pick","ask":"Which one says \"pee\"?","answer":"פִּ"}
  ]
 },
 "n:yud": {
  ido: [
    {"show":"כִּי","say":"kee","parts":["kee"],"mean":"because","real":true,"kind":"real"},
    {"show":"בִּי","say":"bee","parts":["bee"],"mean":"in me","real":true,"kind":"real"},
    {"show":"בִּימָה","say":"bee-maw","parts":["bee","maw"],"mean":"the bimah","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"בִּינָה","say":"bee-naw","kind":"real","mean":"understanding"},
    {"show":"צִי","say":"tzee","kind":"made"},
    {"show":"הִידָ","say":"hee-daw","kind":"made"}
  ],
  youdo: [
    {"show":"חִידָה","say":"chee-daw","kind":"real","mean":"a riddle"},
    {"show":"חִיטָה","say":"chee-taw","kind":"real","mean":"wheat"},
    {"show":"כִּי","say":"kee","kind":"real","mean":"because"},
    {"show":"סִי","say":"see","kind":"made"},
    {"show":"הִידָ  אָ  רָ","say":"hee-daw aw raw","kind":"row"},
    {"show":"שָׂ  הִ  אִיטָ","say":"saw hee ee-taw","kind":"row"},
    {"show":"שִׂי  הָ  דִּ","say":"see haw dee","kind":"row"},
    {"show":"תָּ  לִי  מִ","say":"taw lee mee","kind":"row"}
  ],
  check: [
    {"show":"מִי","say":"mee","kind":"real","mean":"who"},
    {"show":"כִּירָה","say":"kee-raw","kind":"real","mean":"a stove"},
    {"show":"לִי","say":"lee","kind":"real","mean":"to me"},
    {"show":"שִׂי","say":"see","kind":"made"},
    {"show":"מִיטָה","say":"mee-taw","kind":"real","mean":"a bed"},
    {"show":"בִּימָה","say":"bee-maw","kind":"real","mean":"the bimah"}
  ],
  check2: [
    {"show":"דִּירָה","say":"dee-raw","kind":"real","mean":"an apartment"},
    {"show":"שִׂיקָ","say":"see-kaw","kind":"made"},
    {"show":"דִּיתָ","say":"dee-saw","kind":"made"},
    {"show":"סִיזָ","say":"see-zaw","kind":"made"},
    {"show":"שִׁירָה","say":"shee-raw","kind":"real","mean":"singing"},
    {"show":"נִיטָ","say":"nee-taw","kind":"made"}
  ],
 },
 "set:b2:words": {
  ido: [
    {"show":"מִילָה","say":"mee-law","kind":"real","mean":"a word","parts":["mee","law"],"real":true},
    {"show":"סִיבָה","say":"see-vaw","kind":"real","mean":"a reason","parts":["see","vaw"],"real":true},
    {"show":"מִי","say":"mee","kind":"real","mean":"who","parts":["mee"],"real":true}
  ],
  wedo: [
    {"show":"לִי","say":"lee","kind":"real","mean":"to me"},
    {"show":"כִּי","say":"kee","kind":"real","mean":"because"},
    {"show":"סִירָה","say":"see-raw","kind":"real","mean":"a boat"}
  ],
  youdo: [
    {"show":"רִיבָה","say":"ree-vaw","kind":"real","mean":"jam"},
    {"show":"רִינָה","say":"ree-naw","kind":"real","mean":"a song of joy"},
    {"show":"בִּי","say":"bee","kind":"real","mean":"in me"},
    {"show":"בִּינָה","say":"bee-naw","kind":"real","mean":"understanding"},
    {"show":"חִידָה","say":"chee-daw","kind":"real","mean":"a riddle"},
    {"show":"חִיטָה","say":"chee-taw","kind":"real","mean":"wheat"},
    {"show":"כִּירָה","say":"kee-raw","kind":"real","mean":"a stove"},
    {"show":"מִיטָה","say":"mee-taw","kind":"real","mean":"a bed"}
  ],
  check: [
    {"show":"דָּגָה","say":"daw-gaw","kind":"real","mean":"a fish"},
    {"show":"שִׁירָה","say":"shee-raw","kind":"real","mean":"singing"},
    {"show":"זָכָה","say":"zaw-chaw","kind":"real","mean":"he won"},
    {"show":"דִּירָה","say":"dee-raw","kind":"real","mean":"a home"},
    {"show":"יָפָה","say":"yaw-faw","kind":"real","mean":"pretty"},
    {"show":"יָצָא","say":"yaw-tzaw","kind":"real","mean":"he went out"}
  ],
  check2: [
    {"show":"בִּימָה","say":"bee-maw","kind":"real","mean":"a bimah"},
    {"show":"כָּלָה","say":"kaw-law","kind":"real","mean":"it was used up"},
    {"show":"מַה","say":"mah","kind":"real","mean":"what"},
    {"show":"מָה","say":"maw","kind":"real","mean":"what"},
    {"show":"לִי","say":"lee","kind":"real","mean":"to me"},
    {"show":"מָלָא","say":"maw-law","kind":"real","mean":"full"}
  ]
 },
 "check:tower": {
  wedo: [

  ],
  youdo: [
    {"show":"קָנָה","say":"kaw-naw","kind":"real","mean":"he bought"},
    {"show":"שָׁתָה","say":"shaw-saw","kind":"real","mean":"he drank"},
    {"show":"רָאָה","say":"raw-aw","kind":"real","mean":"he saw"},
    {"show":"עָנָה","say":"aw-naw","kind":"real","mean":"he answered"},
    {"show":"מַה","say":"mah","kind":"real","mean":"what"},
    {"show":"רָצָה","say":"raw-tzaw","kind":"real","mean":"he wanted"},
    {"show":"הָיָה","say":"haw-yaw","kind":"real","mean":"it was"},
    {"show":"שָׁנָה","say":"shaw-naw","kind":"real","mean":"a year"},
    {"show":"מָלָא","say":"maw-law","kind":"real","mean":"full"},
    {"show":"יָצָא","say":"yaw-tzaw","kind":"real","mean":"went out"}
  ],
  check: [
    {"show":"זָכָה","say":"zaw-chaw","kind":"real","mean":"he won"},
    {"show":"יָפָה","say":"yaw-faw","kind":"real","mean":"pretty"},
    {"show":"בָּנָה","say":"baw-naw","kind":"real","mean":"he built"},
    {"show":"עָשָׂה","say":"aw-saw","kind":"real","mean":"he did"},
    {"show":"בָּא","say":"baw","kind":"real","mean":"came"},
    {"show":"קָרָא","say":"kaw-raw","kind":"real","mean":"he read"}
  ],
  check2: [
    {"show":"נָשָׂא","say":"naw-saw","kind":"real","mean":"he carried"},
    {"show":"פָּנָה","say":"paw-naw","kind":"real","mean":"he turned"},
    {"show":"מָצָא","say":"maw-tzaw","kind":"real","mean":"found"},
    {"show":"צָמָא","say":"tzaw-maw","kind":"real","mean":"thirsty"},
    {"show":"תָּלָה","say":"taw-law","kind":"real","mean":"he hung it up"},
    {"show":"שָׂפָה","say":"saw-faw","kind":"real","mean":"a language"}
  ],
 },
 "n:tzeirei+segol": {
  ido: [
    {"show":"אֵ","say":"ay","parts":["א","ֵ"],"partsSay":["(quiet)","ay"],"kind":"beat"},
    {"show":"אֶ","say":"eh","parts":["א","ֶ"],"partsSay":["(quiet)","eh"],"kind":"beat"},
    {"show":"זֶה","say":"zeh","kind":"real","mean":"this","parts":["zeh"],"real":true}
  ],
  wedo: [
    {"show":"בֵּ","say":"bay","kind":"beat"},
    {"show":"בֶּ","say":"beh","kind":"beat"},
    {"show":"בֵּיצָה","say":"bay-tzaw","kind":"real","mean":"an egg"}
  ],
  youdo: [
    {"show":"דֶּ  הֵ  זֶ","say":"deh hay zeh","kind":"row"},
    {"show":"וֶ  זֵ  חֶ","say":"veh zay cheh","kind":"row"},
    {"show":"טֵ  גֶּ  דֵּ","say":"tay geh day","kind":"row"},
    {"show":"הֶ  וֵ  אֶ","say":"heh vay eh","kind":"row"},
    {"show":"אֵ   אֶ","say":"ay","kind":"pick","ask":"Which one says \"ay\"?","answer":"אֵ"},
    {"show":"בֵּיתָה","say":"bay-saw","kind":"real","mean":"to the house"},
    {"show":"אֶחָ","say":"e-chaw","kind":"made"},
    {"show":"חֵגָ","say":"chay-gaw","kind":"made"},
    {"show":"דֶּטָ","say":"de-taw","kind":"made"}
  ],
  check: [
    {"show":"דֵּעָה","say":"day-aw","kind":"real","mean":"an idea"},
    {"show":"אֵ  בֶּ  טֶ","say":"ay beh teh","kind":"row"},
    {"show":"אֵשָׁ","say":"ay-shaw","kind":"made"},
    {"show":"בֵּ   בֶּ","say":"beh","kind":"pick","ask":"Which one says \"beh\"?","answer":"בֶּ"},
    {"show":"חֶטָ","say":"che-taw","kind":"made"},
    {"show":"זֵדָ","say":"zay-daw","kind":"made"}
  ],
  check2: [
    {"show":"אֶ  חֵ  טֵ","say":"eh chay tay","kind":"row"},
    {"show":"הֵנָה","say":"hay-naw","kind":"real","mean":"to here"},
    {"show":"חֵיפָה","say":"Chay-faw","kind":"real","mean":"Haifa"},
    {"show":"דֵּזָ","say":"day-zaw","kind":"made"},
    {"show":"וֶזָ","say":"ve-zaw","kind":"made"},
    {"show":"גֵּ   גֶּ","say":"geh","kind":"pick","ask":"Which one says \"geh\"?","answer":"גֶּ"}
  ]
 },
 "set:b3:2": {
  ido: [
    {"show":"יֵ","say":"yay","parts":["י","ֵ"],"partsSay":["y","ay"],"kind":"beat"},
    {"show":"יֶ","say":"yeh","parts":["י","ֶ"],"partsSay":["y","eh"],"kind":"beat"},
    {"show":"לֵבֵ","say":"lay-vay","kind":"made","parts":["lay","vay"]}
  ],
  wedo: [
    {"show":"כֵּ","say":"kay","kind":"beat"},
    {"show":"כֶּ","say":"keh","kind":"beat"},
    {"show":"דֶּשֶׁא","say":"de-she","kind":"real","mean":"grass"}
  ],
  youdo: [
    {"show":"יֵ  כֶּ  לֵ  מֶ","say":"yay keh lay meh","kind":"row"},
    {"show":"נֵ  סֶ  עֵ  פֶּ","say":"nay seh ay peh","kind":"row"},
    {"show":"צֵ  קֶ  רֵ  שֶׁ","say":"tzay keh ray sheh","kind":"row"},
    {"show":"תֵּ  שֶׂ  יֶ  כֵּ","say":"tay seh yeh kay","kind":"row"},
    {"show":"לֶ  מֵ  נֶ  סֵ","say":"leh may neh say","kind":"row"},
    {"show":"עֶ  פֵּ  צֶ  קֵ","say":"eh pay tzeh kay","kind":"row"},
    {"show":"שֵׁ   שֵׂ","say":"say","kind":"pick","ask":"Which one says \"say\"?","answer":"שֵׂ"},
    {"show":"סֵפֶרֵ","say":"say-fe-ray","kind":"made"},
    {"show":"אָבֶ","say":"aw-veh","kind":"made"}
  ],
  check: [
    {"show":"רֶ  שֵׁ  תֶּ  שֵׂ","say":"reh shay teh say","kind":"row"},
    {"show":"לָבֵ","say":"law-vay","kind":"made"},
    {"show":"מָכֶדָ","say":"maw-che-daw","kind":"made"},
    {"show":"סָפֵרָ","say":"saw-fay-raw","kind":"made"},
    {"show":"לָתֵ","say":"law-say","kind":"made"},
    {"show":"רָכֵתֶ","say":"raw-chay-seh","kind":"made"}
  ],
  check2: [
    {"show":"נֵרֵ","say":"nay-ray","kind":"made"},
    {"show":"זֶה","say":"zeh","kind":"real","mean":"this"},
    {"show":"יֵשֵׁ","say":"yay-shay","kind":"made"},
    {"show":"מֵסָ","say":"may-saw","kind":"made"},
    {"show":"קֶלָ","say":"ke-law","kind":"made"},
    {"show":"צֵרָ","say":"tzay-raw","kind":"made"}
  ]
 },
 "set:b3:words": {
  ido: [
    {"show":"יֵצֵא","say":"yay-tzay","kind":"real","mean":"he will go out","parts":["yay","tzay"],"real":true},
    {"show":"לֵוִי","say":"Lay-vee","kind":"real","mean":"a Levi","parts":["Lay","vee"],"real":true},
    {"show":"מֵאָה","say":"may-aw","kind":"real","mean":"a hundred","parts":["may","aw"],"real":true}
  ],
  wedo: [
    {"show":"עֵדָה","say":"ay-daw","kind":"real","mean":"a group"},
    {"show":"עֵצָה","say":"ay-tzaw","kind":"real","mean":"advice"},
    {"show":"פֵּאָה","say":"pay-aw","kind":"real","mean":"a peyah"}
  ],
  youdo: [
    {"show":"פֶּה","say":"peh","kind":"real","mean":"a mouth"},
    {"show":"צֵידָה","say":"tzay-daw","kind":"real","mean":"food for a trip"},
    {"show":"קָנֶה","say":"kaw-ne","kind":"real","mean":"a reed"},
    {"show":"שֵׂה","say":"say","kind":"real","mean":"a lamb"},
    {"show":"שֵׁנָה","say":"shay-naw","kind":"real","mean":"sleep"},
    {"show":"בֵּיצָה","say":"bay-tzaw","kind":"real","mean":"an egg"},
    {"show":"תֵּצֵא","say":"tay-tzay","kind":"real","mean":"you will go out"},
    {"show":"בֵּיתָה","say":"bay-saw","kind":"real","mean":"to the house"}
  ],
  check: [
    {"show":"דֵּעָה","say":"day-aw","kind":"real","mean":"an idea"},
    {"show":"דֶּשֶׁא","say":"de-she","kind":"real","mean":"grass"},
    {"show":"הֵנָה","say":"hay-naw","kind":"real","mean":"to here"},
    {"show":"תֵּבָה","say":"tay-vaw","kind":"real","mean":"an ark"},
    {"show":"חֵיפָה","say":"Chay-faw","kind":"real","mean":"Haifa"},
    {"show":"מָצָא","say":"maw-tzaw","kind":"real","mean":"he found"}
  ],
  check2: [
    {"show":"נָא","say":"naw","kind":"real","mean":"please"},
    {"show":"נָטָה","say":"naw-taw","kind":"real","mean":"he stretched out"},
    {"show":"נָשָׂא","say":"naw-saw","kind":"real","mean":"he carried"},
    {"show":"עָלָה","say":"aw-law","kind":"real","mean":"he went up"},
    {"show":"עָנָה","say":"aw-naw","kind":"real","mean":"he answered"},
    {"show":"זֶה","say":"zeh","kind":"real","mean":"this"}
  ]
 },
 "check:tower2": {
  wedo: [

  ],
  youdo: [
    {"show":"כִּי","say":"kee","kind":"real","mean":"because"},
    {"show":"שִׁירָה","say":"shee-raw","kind":"real","mean":"singing"},
    {"show":"מִילָה","say":"mee-law","kind":"real","mean":"a word"},
    {"show":"שָׂדֶה","say":"saw-deh","kind":"real","mean":"a field"},
    {"show":"תֵּבָה","say":"tay-vaw","kind":"real","mean":"an ark"},
    {"show":"בֵּיצָה","say":"bay-tzaw","kind":"real","mean":"an egg"},
    {"show":"יֵצֵא","say":"yay-tzay","kind":"real","mean":"he will go out"},
    {"show":"לֵוִי","say":"Lay-vee","kind":"real","mean":"a Levi"},
    {"show":"מֵאָה","say":"may-aw","kind":"real","mean":"a hundred"},
    {"show":"עֵדָה","say":"ay-daw","kind":"real","mean":"a group"},
    {"show":"זֶה","say":"zeh","kind":"real","mean":"this"},
    {"show":"עֵצָה","say":"ay-tzaw","kind":"real","mean":"advice"},
    {"show":"פֵּאָה","say":"pay-aw","kind":"real","mean":"a peyah"}
  ],
  check: [
    {"show":"רִיבָה","say":"ree-vaw","kind":"real","mean":"jam"},
    {"show":"פֶּה","say":"peh","kind":"real","mean":"a mouth"},
    {"show":"צֵידָה","say":"tzay-daw","kind":"real","mean":"food for a trip"},
    {"show":"קָנֶה","say":"kaw-ne","kind":"real","mean":"a reed"},
    {"show":"שֵׂה","say":"say","kind":"real","mean":"a lamb"},
    {"show":"שֵׁנָה","say":"shay-naw","kind":"real","mean":"sleep"},
    {"show":"תֵּצֵא","say":"tay-tzay","kind":"real","mean":"you will go out"}
  ],
  check2: [
    {"show":"בִּינָה","say":"bee-naw","kind":"real","mean":"understanding"},
    {"show":"בֵּיתָה","say":"bay-saw","kind":"real","mean":"to the house"},
    {"show":"דֵּעָה","say":"day-aw","kind":"real","mean":"an idea"},
    {"show":"דֶּשֶׁא","say":"de-she","kind":"real","mean":"grass"},
    {"show":"סֶבִלֵ","say":"se-vee-lay","kind":"made"},
    {"show":"לַכֵתֵ","say":"la-chay-say","kind":"made"},
    {"show":"צֶסִ","say":"tze-see","kind":"made"}
  ],
 },
 "n:cholam": {
  ido: [
    {"show":"אֹ","say":"o","parts":["א","ֹ"],"partsSay":["(quiet)","o"],"kind":"beat"},
    {"show":"אֹגָ","say":"o-gaw","kind":"made","parts":["o","gaw"]},
    {"show":"בֹּדָ","say":"bo-daw","kind":"made","parts":["bo","daw"]}
  ],
  wedo: [
    {"show":"בֹּ","say":"bo","kind":"beat"},
    {"show":"גֹּ","say":"go","kind":"beat"},
    {"show":"אֹזֶ","say":"o-zeh","kind":"made"}
  ],
  youdo: [
    {"show":"דֹּ  הֹ  זֹ","say":"do ho zo","kind":"row"},
    {"show":"חֹ  טֹ  אֹ","say":"cho to o","kind":"row"},
    {"show":"אֹ   אָ","say":"o","kind":"pick","ask":"Which one says \"o\"?","answer":"אֹ"},
    {"show":"חֹטָ","say":"cho-taw","kind":"made"},
    {"show":"אֹדָ","say":"o-daw","kind":"made"},
    {"show":"דֹּזָ","say":"do-zaw","kind":"made"},
    {"show":"חֹגָ","say":"cho-gaw","kind":"made"},
    {"show":"גֹּלָ","say":"go-law","kind":"made"}
  ],
  check: [
    {"show":"זֹ","say":"zo","kind":"beat"},
    {"show":"טֹ","say":"to","kind":"beat"},
    {"show":"טֹבָ","say":"to-vaw","kind":"made"},
    {"show":"בֹּ   בִּ","say":"bo","kind":"pick","ask":"Which one says \"bo\"?","answer":"בֹּ"},
    {"show":"הֹדָ","say":"ho-daw","kind":"made"},
    {"show":"אֹטֶ","say":"o-teh","kind":"made"}
  ],
  check2: [
    {"show":"גֹּ  חֹ  הֹ","say":"go cho ho","kind":"row"},
    {"show":"עָשָׂה","say":"aw-saw","kind":"real","mean":"he did"},
    {"show":"פָּנָה","say":"paw-naw","kind":"real","mean":"he turned"},
    {"show":"זֹגָ","say":"zo-gaw","kind":"made"},
    {"show":"טֹגֶ","say":"to-geh","kind":"made"},
    {"show":"דֹּ   דֵּ","say":"do","kind":"pick","ask":"Which one says \"do\"?","answer":"דֹּ"}
  ]
 },
 "set:b4:2": {
  ido: [
    {"show":"יֹ","say":"yo","parts":["י","ֹ"],"partsSay":["y","o"],"kind":"beat"},
    {"show":"מֹשֶׁה","say":"mo-sheh","kind":"real","mean":"Moshe","parts":["mo","sheh"],"real":true},
    {"show":"לֹא","say":"lo","kind":"real","mean":"no","parts":["lo"],"real":true}
  ],
  wedo: [
    {"show":"כֹּ","say":"ko","kind":"beat"},
    {"show":"לֹ","say":"lo","kind":"beat"},
    {"show":"עֹמֶרֹ","say":"o-me-ro","kind":"made"}
  ],
  youdo: [
    {"show":"יֹ  כֹּ  לֹ","say":"yo ko lo","kind":"row"},
    {"show":"מֹ  נֹ  סֹ","say":"mo no so","kind":"row"},
    {"show":"עֹ  פֹּ  צֹ","say":"o po tzo","kind":"row"},
    {"show":"קֹ  רֹ  שֹׁ","say":"ko ro sho","kind":"row"},
    {"show":"תֹּ  שֹׂ  מֹ","say":"to so mo","kind":"row"},
    {"show":"שֹׁ   שֹׂ","say":"so","kind":"pick","ask":"Which one says \"so\"?","answer":"שֹׂ"},
    {"show":"קֹדֶשֹׁ","say":"ko-de-sho","kind":"made"},
    {"show":"כֹּלֵ","say":"ko-lay","kind":"made"},
    {"show":"אָבֹ","say":"aw-vo","kind":"made"}
  ],
  check: [
    {"show":"לָכֹדָ","say":"law-cho-daw","kind":"made"},
    {"show":"סָפֹרָ","say":"saw-fo-raw","kind":"made"},
    {"show":"דָּתֹ","say":"daw-so","kind":"made"},
    {"show":"שֹׁמֵרֹ","say":"sho-may-ro","kind":"made"},
    {"show":"רֹ   רִ","say":"ro","kind":"pick","ask":"Which one says \"ro\"?","answer":"רֹ"},
    {"show":"נֹסָ","say":"no-saw","kind":"made"}
  ],
  check2: [
    {"show":"לֹא","say":"lo","kind":"real","mean":"no"},
    {"show":"עֹמֶרָ","say":"o-me-raw","kind":"made"},
    {"show":"צֹלָ","say":"tzo-law","kind":"made"},
    {"show":"יֹרֶ","say":"yo-reh","kind":"made"},
    {"show":"קֹדָ","say":"ko-daw","kind":"made"},
    {"show":"נֹ  עֹ  רֹ","say":"no o ro","kind":"row"}
  ]
 },
 "n:cholamvav": {
  ido: [
    {"show":"מוֹ","say":"mo","parts":["מ","וֹ"],"partsSay":["m","o"],"kind":"made"},
    {"show":"שׁוֹ","say":"sho","parts":["שׁ","וֹ"],"partsSay":["sh","o"],"kind":"made"},
    {"show":"תּוֹרָה","say":"to-raw","parts":["to","raw"],"mean":"Torah","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אוֹ","say":"o","kind":"beat"},
    {"show":"בּוֹ","say":"bo","kind":"beat"},
    {"show":"בּוֹנֶה","say":"bo-ne","kind":"real","mean":"he builds"}
  ],
  youdo: [
    {"show":"בּוֹרֵא","say":"bo-ray","kind":"real","mean":"He creates"},
    {"show":"דּוֹדִי","say":"do-dee","kind":"real","mean":"my uncle"},
    {"show":"חוֹלֶה","say":"cho-le","kind":"real","mean":"sick"},
    {"show":"יִרוֹ","say":"yee-ro","kind":"made"},
    {"show":"יוֹתֵ","say":"yo-say","kind":"made"},
    {"show":"סוֹלֹ","say":"so-lo","kind":"made"},
    {"show":"בּוֹ  עָ  מַ","say":"bo aw mah","kind":"row"},
    {"show":"רֶ  חֵ  סוֹ","say":"reh chay so","kind":"row"}
  ],
  check: [
    {"show":"חוֹמָה","say":"cho-maw","kind":"real","mean":"a wall"},
    {"show":"טוֹבָה","say":"to-vaw","kind":"real","mean":"a good thing"},
    {"show":"יוֹנָה","say":"yo-naw","kind":"real","mean":"a dove"},
    {"show":"תֶּסוֹ","say":"te-so","kind":"made"},
    {"show":"יוֹסִי","say":"Yo-see","kind":"real","mean":"Yossi"},
    {"show":"לוֹ","say":"lo","kind":"real","mean":"to him"}
  ],
  check2: [
    {"show":"מוֹרֶה","say":"mo-re","kind":"real","mean":"a teacher"},
    {"show":"הַשׂוֹ","say":"ha-so","kind":"made"},
    {"show":"טוֹשֵׂ","say":"to-say","kind":"made"},
    {"show":"חָבוֹ","say":"chaw-vo","kind":"made"},
    {"show":"מוֹרָה","say":"mo-raw","kind":"real","mean":"a teacher"},
    {"show":"תּוֹרָה","say":"to-raw","kind":"real","mean":"Torah"}
  ],
 },
 "n:kubutz+shuruk": {
  ido: [
    {"show":"אֻ","say":"oo","parts":["א","ֻ"],"partsSay":["(quiet)","oo"],"kind":"beat"},
    {"show":"אוּ","say":"oo","parts":["א","וּ"],"partsSay":["(quiet)","oo"],"kind":"beat"},
    {"show":"הוּא","say":"hoo","kind":"real","mean":"he","parts":["hoo"],"real":true}
  ],
  wedo: [
    {"show":"בֻּ","say":"boo","kind":"beat"},
    {"show":"בּוּ","say":"boo","kind":"beat"},
    {"show":"חוּטֻ","say":"choo-too","kind":"made"}
  ],
  youdo: [
    {"show":"גֻּ  דּוּ  הֻ","say":"goo doo hoo","kind":"row"},
    {"show":"זוּ  חֻ  טוּ","say":"zoo choo too","kind":"row"},
    {"show":"בֻּ   בֶּ","say":"boo","kind":"pick","ask":"Which one says \"boo\"?","answer":"בֻּ"},
    {"show":"גּוּ","say":"goo","kind":"made"},
    {"show":"אוּלָ","say":"oo-law","kind":"made"},
    {"show":"דֻּזָ","say":"doo-zaw","kind":"made"},
    {"show":"חוּגָ","say":"choo-gaw","kind":"made"},
    {"show":"טֻבָ","say":"too-vaw","kind":"made"}
  ],
  check: [
    {"show":"אוּ  גֻּ  הוּ","say":"oo goo hoo","kind":"row"},
    {"show":"בּוּלָ","say":"boo-law","kind":"made"},
    {"show":"גּוּ   גּוֹ","say":"goo","kind":"pick","ask":"Which one says \"goo\"?","answer":"גּוּ"},
    {"show":"הֻטָ","say":"hoo-taw","kind":"made"},
    {"show":"זוּדָ","say":"zoo-daw","kind":"made"},
    {"show":"דֻּ","say":"doo","kind":"beat"}
  ],
  check2: [
    {"show":"טֻ  חוּ  זֻ","say":"too choo zoo","kind":"row"},
    {"show":"הוּא","say":"hoo","kind":"real","mean":"he"},
    {"show":"אֻגָ","say":"oo-gaw","kind":"made"},
    {"show":"בּוּטָ","say":"boo-taw","kind":"made"},
    {"show":"גֻּ","say":"goo","kind":"beat"},
    {"show":"אוּ   אוֹ","say":"oo","kind":"pick","ask":"Which one says \"oo\"?","answer":"אוּ"}
  ]
 },
 "set:b6:2": {
  ido: [
    {"show":"יֻ","say":"yoo","parts":["י","ֻ"],"partsSay":["y","oo"],"kind":"beat"},
    {"show":"יוּ","say":"yoo","parts":["י","וּ"],"partsSay":["y","oo"],"kind":"beat"},
    {"show":"סוּסָ","say":"soo-saw","kind":"made","parts":["soo","soo"]}
  ],
  wedo: [
    {"show":"כֻּ","say":"koo","kind":"beat"},
    {"show":"כּוּ","say":"koo","kind":"beat"},
    {"show":"שׁוּקֻ","say":"shoo-koo","kind":"made"}
  ],
  youdo: [
    {"show":"יֻ  כּוּ  לֻ  מוּ","say":"yoo koo loo moo","kind":"row"},
    {"show":"נֻ  סוּ  עֻ  צוּ","say":"noo soo oo tzoo","kind":"row"},
    {"show":"קֻ  רוּ  שֻׁ  תּוּ","say":"koo roo shoo too","kind":"row"},
    {"show":"שֻׂ  יוּ  כֻּ  לוּ","say":"soo yoo koo loo","kind":"row"},
    {"show":"מֻ  נוּ  סֻ  עוּ","say":"moo noo soo oo","kind":"row"},
    {"show":"צֻ  קוּ  רֻ  שׁוּ","say":"tzoo koo roo shoo","kind":"row"},
    {"show":"סוּ   סוֹ","say":"soo","kind":"pick","ask":"Which one says \"soo\"?","answer":"סוּ"},
    {"show":"צוּרֻ","say":"tzoo-roo","kind":"made"},
    {"show":"קוּ","say":"koo","kind":"made"}
  ],
  check: [
    {"show":"תֻּ  שׂוּ  רֻ","say":"too soo roo","kind":"row"},
    {"show":"לָבֻכוּ","say":"law-voo-choo","kind":"made"},
    {"show":"סָפֻתוּ","say":"saw-foo-soo","kind":"made"},
    {"show":"רָכֻבוּ","say":"raw-choo-voo","kind":"made"},
    {"show":"מָתֻפוּ","say":"maw-soo-foo","kind":"made"},
    {"show":"סוּסָ","say":"soo-saw","kind":"made"}
  ],
  check2: [
    {"show":"תּוּתֻ","say":"too-soo","kind":"made"},
    {"show":"עוּגָה","say":"oo-gaw","kind":"real","mean":"a cake"},
    {"show":"שׁוּרָה","say":"shoo-raw","kind":"real","mean":"a row"},
    {"show":"כּוּרָ","say":"koo-raw","kind":"made"},
    {"show":"רוּתֻ","say":"roo-soo","kind":"made"},
    {"show":"נֻלָ","say":"noo-law","kind":"made"}
  ]
 },
 "set:b6:words": {
  ido: [
    {"show":"תּוֹרָה","say":"to-raw","kind":"real","mean":"the Torah","parts":["to","raw"],"real":true},
    {"show":"גּוּמִי","say":"goo-mee","kind":"real","mean":"an eraser","parts":["goo","mee"],"real":true},
    {"show":"חוּמָה","say":"choo-maw","kind":"real","mean":"brown","parts":["choo","maw"],"real":true}
  ],
  wedo: [
    {"show":"מוּזִיקָה","say":"moo-zee-kaw","kind":"real","mean":"music"},
    {"show":"סוּסָה","say":"soo-saw","kind":"real","mean":"a mare"},
    {"show":"צוּרָה","say":"tzoo-raw","kind":"real","mean":"a shape"}
  ],
  youdo: [
    {"show":"קוּמָה","say":"koo-maw","kind":"real","mean":"a floor of a building"},
    {"show":"קוּפָה","say":"koo-faw","kind":"real","mean":"a pushka"},
    {"show":"שׁוּרָה","say":"shoo-raw","kind":"real","mean":"a row"},
    {"show":"אֵיפֹה","say":"ay-fo","kind":"real","mean":"where"},
    {"show":"בּוֹ","say":"bo","kind":"real","mean":"in it"},
    {"show":"כֹּה","say":"ko","kind":"real","mean":"so"},
    {"show":"נוֹרָא","say":"no-raw","kind":"real","mean":"awesome"},
    {"show":"סוֹפָה","say":"so-faw","kind":"real","mean":"a storm"}
  ],
  check: [
    {"show":"עוֹשֶׂה","say":"o-se","kind":"real","mean":"he does"},
    {"show":"עוּגָה","say":"oo-gaw","kind":"real","mean":"a cake"},
    {"show":"פֹּה","say":"po","kind":"real","mean":"here"},
    {"show":"מֹשֶׁה","say":"mo-sheh","kind":"real","mean":"Moshe"},
    {"show":"צָמָא","say":"tzaw-maw","kind":"real","mean":"thirsty"},
    {"show":"קוֹנֶה","say":"ko-ne","kind":"real","mean":"he buys"}
  ],
  check2: [
    {"show":"קוֹרָה","say":"ko-raw","kind":"real","mean":"a beam"},
    {"show":"קָנָה","say":"kaw-naw","kind":"real","mean":"he bought"},
    {"show":"קָרָא","say":"kaw-raw","kind":"real","mean":"he read"},
    {"show":"קָשָׁה","say":"kaw-shaw","kind":"real","mean":"hard"},
    {"show":"הוּא","say":"hoo","kind":"real","mean":"he"},
    {"show":"לֹא","say":"lo","kind":"real","mean":"no"}
  ]
 },
 "check:tower3": {
  wedo: [

  ],
  youdo: [
    {"show":"עוּגָה","say":"oo-gaw","kind":"real","mean":"a cake"},
    {"show":"גּוּמִי","say":"goo-mee","kind":"real","mean":"an eraser"},
    {"show":"חוּמָה","say":"choo-maw","kind":"real","mean":"brown"},
    {"show":"מוּזִיקָה","say":"moo-zee-kaw","kind":"real","mean":"music"},
    {"show":"סוּסָה","say":"soo-saw","kind":"real","mean":"a mare"},
    {"show":"צוּרָה","say":"tzoo-raw","kind":"real","mean":"a shape"},
    {"show":"קוּמָה","say":"koo-maw","kind":"real","mean":"a floor of a building"},
    {"show":"קוּפָה","say":"koo-faw","kind":"real","mean":"a pushka"},
    {"show":"שׁוּרָה","say":"shoo-raw","kind":"real","mean":"a row"},
    {"show":"לֹא","say":"lo","kind":"real","mean":"no"}
  ],
  check: [
    {"show":"רָאָה","say":"raw-aw","kind":"real","mean":"he saw"},
    {"show":"רוֹאֶה","say":"ro-e","kind":"real","mean":"he sees"},
    {"show":"רוֹעֶה","say":"ro-e","kind":"real","mean":"a shepherd"},
    {"show":"רָצָה","say":"raw-tzaw","kind":"real","mean":"he wanted"},
    {"show":"הוּא","say":"hoo","kind":"real","mean":"he"},
    {"show":"מֹשֶׁה","say":"Mo-sheh","kind":"real","mean":"Moshe"}
  ],
  check2: [
    {"show":"שׁוֹתֶה","say":"sho-se","kind":"real","mean":"he drinks"},
    {"show":"שָׁנָה","say":"shaw-naw","kind":"real","mean":"a year"},
    {"show":"שָׂפָה","say":"saw-faw","kind":"real","mean":"a language"},
    {"show":"שָׁתָה","say":"shaw-saw","kind":"real","mean":"he drank"},
    {"show":"תּוֹדָה","say":"to-daw","kind":"real","mean":"thank you"},
    {"show":"תּוֹרָה","say":"to-raw","kind":"real","mean":"Torah"}
  ],
 },
 "n:sheva": {
  ido: [
    {"show":"לְךָ","say":"l'chaw","parts":["l'chaw"],"mean":"to you","real":true,"kind":"real"},
    {"show":"בְּרָכָה","say":"b'raw-chaw","parts":["b'raw","chaw"],"mean":"a bracha","real":true,"kind":"real"},
    {"show":"גְּדוֹלָה","say":"g'do-law","parts":["g'do","law"],"mean":"big","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"לְבָנָה","say":"l'vaw-naw","kind":"real","mean":"the moon"},
    {"show":"בְּגֹ","say":"b'go","kind":"made"},
    {"show":"שְׂגָ","say":"s'gaw","kind":"made"}
  ],
  youdo: [
    {"show":"מְנוֹרָה","say":"m'no-raw","kind":"real","mean":"a menorah"},
    {"show":"לְךָ","say":"l'chaw","kind":"real","mean":"to you"},
    {"show":"סְעוּדָה","say":"s'oo-daw","kind":"real","mean":"a meal"},
    {"show":"מְקֵ","say":"m'kay","kind":"made"},
    {"show":"זָ  בְּגֹ  שֻׂ","say":"zaw b'go soo","kind":"row"},
    {"show":"בָּ  לְרֵשָׂ  קְזֵשָׂ","say":"baw l'ray-saw k'zay-saw","kind":"row"},
    {"show":"תֶּ  בְּשָׁגָ  שָׂ","say":"teh b'shaw-gaw saw","kind":"row"},
    {"show":"צוּ  בְּשָׁגָ  סָ","say":"tzoo b'shaw-gaw saw","kind":"row"}
  ],
  check: [
    {"show":"בְּרָכָה","say":"b'raw-chaw","kind":"real","mean":"a bracha"},
    {"show":"נְשָׁמָה","say":"n'shaw-maw","kind":"real","mean":"a neshamah"},
    {"show":"שְׁאֵלָה","say":"sh'ay-law","kind":"real","mean":"a question"},
    {"show":"לְרֵשָׂ","say":"l'ray-saw","kind":"made"},
    {"show":"שְׁלֹמֹה","say":"Sh'lo-mo","kind":"real","mean":"Shlomo"},
    {"show":"בְּשָׁגָ","say":"b'shaw-gaw","kind":"made"}
  ],
  check2: [
    {"show":"סְטֹשָׂ","say":"s'to-saw","kind":"made"},
    {"show":"בְּשֹׁזָ","say":"b'sho-zaw","kind":"made"},
    {"show":"קְפָשָׁ","say":"k'faw-shaw","kind":"made"},
    {"show":"קְזֵשָׂ","say":"k'zay-saw","kind":"made"},
    {"show":"פְּמֹדָ","say":"p'mo-daw","kind":"made"},
    {"show":"דְּטָתָ","say":"d'taw-saw","kind":"made"}
  ],
 },
 "c:א+ב": {
  ido: [
    {"parts":["בּ","ַ"],"partsSay":["b","ah"],"show":"בַּ","say":"bah","kind":"beat"},
    {"parts":["baw"],"show":"בָּא","say":"baw","kind":"real","mean":"came","real":true},
    {"parts":["ee","veh"],"show":"אִבֶ","say":"ee-veh","kind":"made"}
  ],
  wedo: [
    {"show":"בֹּ  בַּ  בֻּ  בֵּ","say":"bo bah boo bay","kind":"row"},
    {"show":"בֻּאוּ","say":"boo-oo","kind":"made"},
    {"show":"בּוֹאוֹ","say":"bo-o","kind":"made"}
  ],
  youdo: [
    {"show":"אוּ  אִ  אֶ  אָ","say":"oo ee eh aw","kind":"row"},
    {"show":"בּוֹ  בֵּ  בַּ  בֹּ","say":"bo bay bah bo","kind":"row"},
    {"show":"אוֹבוֹ","say":"o-vo","kind":"made"},
    {"show":"אִבַ","say":"ee-vah","kind":"made"},
    {"show":"אוֹבָ","say":"o-vaw","kind":"made"},
    {"show":"אֵבִ","say":"ay-vee","kind":"made"},
    {"show":"אוֹבֻ","say":"o-voo","kind":"made"},
    {"show":"אֵבֻ","say":"ay-voo","kind":"made"}
  ],
  check: [
    {"show":"בֶּ  בֻּ  בִּ  בּוּ","say":"beh boo bee boo","kind":"row"},
    {"show":"אוּבִ","say":"oo-vee","kind":"made"},
    {"show":"אֶבֵ","say":"e-vay","kind":"made"},
    {"show":"אוּבֶ","say":"oo-veh","kind":"made"},
    {"show":"אֶבֶ","say":"e-veh","kind":"made"},
    {"show":"אוּבֹ","say":"oo-vo","kind":"made"}
  ],
  check2: [
    {"show":"אָ  אֹ  אֵ  אֶ","say":"aw o ay eh","kind":"row"},
    {"show":"אֶבָ","say":"e-vaw","kind":"made"},
    {"show":"אִבוֹ","say":"ee-vo","kind":"made"},
    {"show":"אַבֹ","say":"a-vo","kind":"made"},
    {"show":"אֵבוּ","say":"ay-voo","kind":"made"},
    {"show":"אָבִ","say":"aw-vee","kind":"made"}
  ]
 },
 "c:ג": {
  ido: [
    {"parts":["גּ","ֶ"],"partsSay":["(quiet)","eh"],"show":"גֶּ","say":"geh","kind":"beat"},
    {"parts":["ee","gaw"],"show":"אִגָ","say":"ee-gaw","kind":"made"},
    {"parts":["go","vaw"],"show":"גּוֹבָ","say":"go-vaw","kind":"made"}
  ],
  wedo: [
    {"show":"גֻּ  גֶּ  גּוּ  גִּ","say":"goo geh goo gee","kind":"row"},
    {"show":"גִּבֶ","say":"gee-veh","kind":"made"},
    {"show":"בּוֹגוֹ","say":"bo-go","kind":"made"}
  ],
  youdo: [
    {"show":"גּוֹ  גַּ  גֹּ","say":"go gah go","kind":"row"},
    {"show":"גָּ  גִּ  גֶּ  גֻּ","say":"gaw gee geh goo","kind":"row"},
    {"show":"אוֹגוּ","say":"o-goo","kind":"made"},
    {"show":"גַּבוֹ","say":"ga-vo","kind":"made"},
    {"show":"גּוֹאוּ","say":"go-oo","kind":"made"},
    {"show":"גּוֹבוֹ","say":"go-vo","kind":"made"},
    {"show":"גֻּאוֹ","say":"goo-o","kind":"made"},
    {"show":"אֵגֹ","say":"ay-go","kind":"made"}
  ],
  check: [
    {"show":"גַּ  גֻּ  גִּ","say":"gah goo gee","kind":"row"},
    {"show":"גּוּבִ","say":"goo-vee","kind":"made"},
    {"show":"גִּבַ","say":"gee-vah","kind":"made"},
    {"show":"גַּבוּ","say":"ga-voo","kind":"made"},
    {"show":"אֻגוֹ","say":"oo-go","kind":"made"},
    {"show":"אֶגַ","say":"e-gah","kind":"made"}
  ],
  check2: [
    {"show":"גּוֹ  גַּ  גֹּ","say":"go gah go","kind":"row"},
    {"show":"גּוּבֹ","say":"goo-vo","kind":"made"},
    {"show":"גֶּבֵ","say":"ge-vay","kind":"made"},
    {"show":"בּוֹגָ","say":"bo-gaw","kind":"made"},
    {"show":"אַגֻ","say":"a-goo","kind":"made"},
    {"show":"גֶּבֶ","say":"ge-veh","kind":"made"}
  ]
 },
 "c:ד": {
  ido: [
    {"parts":["דּ","ֵ"],"partsSay":["(quiet)","ay"],"show":"דֵּ","say":"day","kind":"beat"},
    {"parts":["daw","gaw"],"show":"דָּגָה","say":"daw-gaw","kind":"real","mean":"a fish","real":true},
    {"parts":["do","vah"],"show":"דּוֹבַ","say":"do-vah","kind":"made"}
  ],
  wedo: [
    {"show":"דּוּ  דֵּ  דּוֹ","say":"doo day do","kind":"row"},
    {"show":"דּוֹגֶ","say":"do-geh","kind":"made"},
    {"show":"אִדַ","say":"ee-dah","kind":"made"}
  ],
  youdo: [
    {"show":"דָּ  דֻּ  דִּ  דֶּ","say":"daw doo dee deh","kind":"row"},
    {"show":"דַּ  דֹּ  דֵּ  דּוּ","say":"dah do day doo","kind":"row"},
    {"show":"דִּבֵ","say":"dee-vay","kind":"made"},
    {"show":"דִּגִ","say":"dee-gee","kind":"made"},
    {"show":"בֹּדוּ","say":"bo-doo","kind":"made"},
    {"show":"דּוֹאוֹ","say":"do-o","kind":"made"},
    {"show":"דַּאוּ","say":"da-oo","kind":"made"},
    {"show":"דּוּגוּ","say":"doo-goo","kind":"made"}
  ],
  check: [
    {"show":"דִּ  דּוֹ  דֻּ  דָּ","say":"dee do doo daw","kind":"row"},
    {"show":"דֹּגוֹ","say":"do-go","kind":"made"},
    {"show":"אוֹדוֹ","say":"o-do","kind":"made"},
    {"show":"גּוּדוּ","say":"goo-doo","kind":"made"},
    {"show":"דּוֹבָ","say":"do-vaw","kind":"made"},
    {"show":"אֵדֻ","say":"ay-doo","kind":"made"}
  ],
  check2: [
    {"show":"דֶּ  דּוּ  דֹּ  דִּ","say":"deh doo do dee","kind":"row"},
    {"show":"גּוֹדֶ","say":"go-deh","kind":"made"},
    {"show":"אוּדִ","say":"oo-dee","kind":"made"},
    {"show":"דִּבֶ","say":"dee-veh","kind":"made"},
    {"show":"דֵּגָ","say":"day-gaw","kind":"made"},
    {"show":"דֵּבוֹ","say":"day-vo","kind":"made"}
  ]
 },
 "c:ה": {
  ido: [
    {"parts":["ה","ִ"],"partsSay":["h","ee"],"show":"הִ","say":"hee","kind":"beat"},
    {"parts":["haw","yaw"],"show":"הָיָה","say":"haw-yaw","kind":"real","mean":"it was","real":true},
    {"parts":["ho","veh"],"show":"הוֹבֶ","say":"ho-veh","kind":"made"}
  ],
  wedo: [
    {"show":"הוֹ  הִ  הָ  הֻ","say":"ho hee haw hoo","kind":"row"},
    {"show":"הוֹדִ","say":"ho-dee","kind":"made"},
    {"show":"הִבִ","say":"hee-vee","kind":"made"}
  ],
  youdo: [
    {"show":"הַ  הוּ  הֹ  הֵ","say":"hah hoo ho hay","kind":"row"},
    {"show":"הֶ  הֻ  הִ  הוֹ","say":"heh hoo hee ho","kind":"row"},
    {"show":"הִגֹ","say":"hee-go","kind":"made"},
    {"show":"הִדֻ","say":"hee-doo","kind":"made"},
    {"show":"בֹּהוֹ","say":"bo-ho","kind":"made"},
    {"show":"הוּבוּ","say":"hoo-voo","kind":"made"},
    {"show":"הוּגוֹ","say":"hoo-go","kind":"made"},
    {"show":"דֶּהוּ","say":"de-hoo","kind":"made"}
  ],
  check: [
    {"show":"הֹ  הָ  הוּ  הַ","say":"ho haw hoo hah","kind":"row"},
    {"show":"בּוּהוּ","say":"boo-hoo","kind":"made"},
    {"show":"הֵאוּ","say":"hay-oo","kind":"made"},
    {"show":"הָגוּ","say":"haw-goo","kind":"made"},
    {"show":"גּוּהוֹ","say":"goo-ho","kind":"made"},
    {"show":"הוֹבַ","say":"ho-vah","kind":"made"}
  ],
  check2: [
    {"show":"הֵ  הוֹ  הֻ  הֹ","say":"hay ho hoo ho","kind":"row"},
    {"show":"הוּדָ","say":"hoo-daw","kind":"made"},
    {"show":"הִבֵ","say":"hee-vay","kind":"made"},
    {"show":"הֵגַ","say":"hay-gah","kind":"made"},
    {"show":"הֵדֶ","say":"hay-deh","kind":"made"},
    {"show":"בֹּהוּ","say":"bo-hoo","kind":"made"}
  ]
 },
 "c:ו": {
  ido: [
    {"parts":["ו","ָ"],"partsSay":["v","aw"],"show":"וָ","say":"vaw","kind":"beat"},
    {"parts":["hoo"],"show":"הוּא","say":"hoo","kind":"real","mean":"he","real":true},
    {"parts":["bee","vee"],"show":"בִּוִ","say":"bee-vee","kind":"made"}
  ],
  wedo: [
    {"show":"וָ  וַ  וֵ","say":"vaw vah vay","kind":"row"},
    {"show":"וִדוּ","say":"vee-doo","kind":"made"},
    {"show":"וִהוֹ","say":"vee-ho","kind":"made"}
  ],
  youdo: [
    {"show":"וֶ  וֵ  וִ","say":"veh vay vee","kind":"row"},
    {"show":"וֵ  וִ  וָ","say":"vay vee vaw","kind":"row"},
    {"show":"וֵאוֹ","say":"vay-o","kind":"made"},
    {"show":"וֶגוּ","say":"ve-goo","kind":"made"},
    {"show":"אִוֵ","say":"ee-vay","kind":"made"},
    {"show":"הֵוִ","say":"hay-vee","kind":"made"},
    {"show":"בֵּוַ","say":"bay-vah","kind":"made"},
    {"show":"וֶדוֹ","say":"ve-do","kind":"made"}
  ],
  check: [
    {"show":"וֵ  וַ  וָ  וֶ","say":"vay vah vaw veh","kind":"row"},
    {"show":"וָגוֹ","say":"vaw-go","kind":"made"},
    {"show":"אֶוִ","say":"e-vee","kind":"made"},
    {"show":"הֶוָ","say":"he-vaw","kind":"made"},
    {"show":"וִגֻ","say":"vee-goo","kind":"made"},
    {"show":"וֵדֵ","say":"vay-day","kind":"made"}
  ],
  check2: [
    {"show":"וִ  וָ  וַ  וֶ","say":"vee vaw vah veh","kind":"row"},
    {"show":"בֵּוָ","say":"bay-vaw","kind":"made"},
    {"show":"אַוָ","say":"a-vaw","kind":"made"},
    {"show":"הָוַ","say":"haw-vah","kind":"made"},
    {"show":"וֵגֶ","say":"vay-geh","kind":"made"},
    {"show":"וַדִ","say":"va-dee","kind":"made"}
  ]
 },
 "c:ז": {
  ido: [
    {"parts":["ז","ֻ"],"partsSay":["z","oo"],"show":"זֻ","say":"zoo","kind":"beat"},
    {"parts":["zeh"],"show":"זֶה","say":"zeh","kind":"real","mean":"this","real":true},
    {"parts":["zo","vee"],"show":"זוֹבִ","say":"zo-vee","kind":"made"}
  ],
  wedo: [
    {"show":"זַ  זֻ  זֶ  זוֹ","say":"zah zoo zeh zo","kind":"row"},
    {"show":"זוֹגֹ","say":"zo-go","kind":"made"},
    {"show":"זוֹדֻ","say":"zo-doo","kind":"made"}
  ],
  youdo: [
    {"show":"זֵ  זָ  זוּ  זֹ","say":"zay zaw zoo zo","kind":"row"},
    {"show":"זִ  זוֹ  זֻ  זַ","say":"zee zo zoo zah","kind":"row"},
    {"show":"דּוֹזֻ","say":"do-zoo","kind":"made"},
    {"show":"הוּזֵ","say":"hoo-zay","kind":"made"},
    {"show":"אִזִ","say":"ee-zee","kind":"made"},
    {"show":"הִזָ","say":"hee-zaw","kind":"made"},
    {"show":"וִזַ","say":"vee-zah","kind":"made"},
    {"show":"זֵדִ","say":"zay-dee","kind":"made"}
  ],
  check: [
    {"show":"זוּ  זֶ  זָ  זֵ","say":"zoo zeh zaw zay","kind":"row"},
    {"show":"זַגִ","say":"za-gee","kind":"made"},
    {"show":"בִּזֹ","say":"bee-zo","kind":"made"},
    {"show":"בָּזוֹ","say":"baw-zo","kind":"made"},
    {"show":"הוֹזוּ","say":"ho-zoo","kind":"made"},
    {"show":"זִגוּ","say":"zee-goo","kind":"made"}
  ],
  check2: [
    {"show":"זֹ  זַ  זוֹ  זוּ","say":"zo zah zo zoo","kind":"row"},
    {"show":"בּוּזוֹ","say":"boo-zo","kind":"made"},
    {"show":"זֹאוֹ","say":"zo-o","kind":"made"},
    {"show":"זוֹהוּ","say":"zo-hoo","kind":"made"},
    {"show":"וַזוּ","say":"va-zoo","kind":"made"},
    {"show":"זוּאוּ","say":"zoo-oo","kind":"made"}
  ]
 },
 "c:ח": {
  ido: [
    {"parts":["ח","וּ"],"partsSay":["ch","oo"],"show":"חוּ","say":"choo","kind":"beat"},
    {"parts":["chaw","yaw"],"show":"חָיָה","say":"chaw-yaw","kind":"real","mean":"he lived","real":true},
    {"parts":["doo","chay"],"show":"דּוּחֵ","say":"doo-chay","kind":"made"}
  ],
  wedo: [
    {"show":"חֶ  חוּ  חֵ  חָ","say":"cheh choo chay chaw","kind":"row"},
    {"show":"אִחֹ","say":"ee-cho","kind":"made"},
    {"show":"הֵחֻ","say":"hay-choo","kind":"made"}
  ],
  youdo: [
    {"show":"חִ  חַ  חוֹ  חֻ","say":"chee chah cho choo","kind":"row"},
    {"show":"חֹ  חָ  חוּ  חֶ","say":"cho chaw choo cheh","kind":"row"},
    {"show":"וִחֶ","say":"vee-cheh","kind":"made"},
    {"show":"זִחֵ","say":"zee-chay","kind":"made"},
    {"show":"חִבֻ","say":"chee-voo","kind":"made"},
    {"show":"חִדָ","say":"chee-daw","kind":"made"},
    {"show":"חֵגִ","say":"chay-gee","kind":"made"},
    {"show":"חוֹבִ","say":"cho-vee","kind":"made"}
  ],
  check: [
    {"show":"חוֹ  חֵ  חַ  חִ","say":"cho chay chah chee","kind":"row"},
    {"show":"חוֹגֻ","say":"cho-goo","kind":"made"},
    {"show":"חוֹזַ","say":"cho-zah","kind":"made"},
    {"show":"חוּדֵ","say":"choo-day","kind":"made"},
    {"show":"בָּחוֹ","say":"baw-cho","kind":"made"},
    {"show":"הוֹחוֹ","say":"ho-cho","kind":"made"}
  ],
  check2: [
    {"show":"חֻ  חֶ  חָ  חוֹ","say":"choo cheh chaw cho","kind":"row"},
    {"show":"חִגוֹ","say":"chee-go","kind":"made"},
    {"show":"חֵזוֹ","say":"chay-zo","kind":"made"},
    {"show":"חַהוּ","say":"cha-hoo","kind":"made"},
    {"show":"דּוֹחוּ","say":"do-choo","kind":"made"},
    {"show":"חָאוּ","say":"chaw-oo","kind":"made"}
  ]
 },
 "c:ט": {
  ido: [
    {"parts":["ט","וֹ"],"partsSay":["t","o"],"show":"טוֹ","say":"to","kind":"beat"},
    {"parts":["to","vaw"],"show":"טוֹבָה","say":"to-vaw","kind":"real","mean":"a good thing","real":true},
    {"parts":["zo","teh"],"show":"זוֹטֶ","say":"zo-teh","kind":"made"}
  ],
  wedo: [
    {"show":"טֵ  טוֹ  טִ  טַ","say":"tay to tee tah","kind":"row"},
    {"show":"אִטֻ","say":"ee-too","kind":"made"},
    {"show":"הִטֶ","say":"hee-teh","kind":"made"}
  ],
  youdo: [
    {"show":"טֹ  טֶ  טָ  טוּ","say":"to teh taw too","kind":"row"},
    {"show":"טֻ  טַ  טוֹ  טֵ","say":"too tah to tay","kind":"row"},
    {"show":"וִטֵ","say":"vee-tay","kind":"made"},
    {"show":"זִטִ","say":"zee-tee","kind":"made"},
    {"show":"חִטֹ","say":"chee-to","kind":"made"},
    {"show":"טִגָ","say":"tee-gaw","kind":"made"},
    {"show":"טִדַ","say":"tee-dah","kind":"made"},
    {"show":"טֵבִ","say":"tay-vee","kind":"made"}
  ],
  check: [
    {"show":"טָ  טִ  טֶ  טֹ","say":"taw tee teh to","kind":"row"},
    {"show":"טוֹבֹ","say":"to-vo","kind":"made"},
    {"show":"טוֹזֶ","say":"to-zeh","kind":"made"},
    {"show":"טוֹחֵ","say":"to-chay","kind":"made"},
    {"show":"טוּדִ","say":"too-dee","kind":"made"},
    {"show":"טֶאוּ","say":"te-oo","kind":"made"}
  ],
  check2: [
    {"show":"טוּ  טֵ  טַ  טָ","say":"too tay tah taw","kind":"row"},
    {"show":"טֶבוֹ","say":"te-vo","kind":"made"},
    {"show":"טַדוּ","say":"ta-doo","kind":"made"},
    {"show":"טַהוֹ","say":"ta-ho","kind":"made"},
    {"show":"טָחוּ","say":"taw-choo","kind":"made"},
    {"show":"דּוֹטוֹ","say":"do-to","kind":"made"}
  ]
 },
 "c:י": {
  ido: [
    {"parts":["י","ָ"],"partsSay":["y","aw"],"show":"יָ","say":"yaw","kind":"beat"},
    {"parts":["do","yaw"],"show":"דּוֹיָ","say":"do-yaw","kind":"made"},
    {"parts":["ho","yah"],"show":"הוֹיַ","say":"ho-yah","kind":"made"}
  ],
  wedo: [
    {"show":"יִ  יָ  יֹ  יֶ","say":"yee yaw yo yeh","kind":"row"},
    {"show":"אֵיֵ","say":"ay-yay","kind":"made"},
    {"show":"הִיֵ","say":"hee-yay","kind":"made"}
  ],
  youdo: [
    {"show":"יֻ  יֵ  יַ  יוֹ","say":"yoo yay yah yo","kind":"row"},
    {"show":"יוּ  יֶ  יָ  יִ","say":"yoo yeh yaw yee","kind":"row"},
    {"show":"וִיִ","say":"vee-yee","kind":"made"},
    {"show":"זִיֹ","say":"zee-yo","kind":"made"},
    {"show":"חִיֻ","say":"chee-yoo","kind":"made"},
    {"show":"גּוּיִ","say":"goo-yee","kind":"made"},
    {"show":"טֵיֵ","say":"tay-yay","kind":"made"},
    {"show":"יִבָ","say":"yee-vaw","kind":"made"}
  ],
  check: [
    {"show":"יַ  יֹ  יֵ  יֻ","say":"yah yo yay yoo","kind":"row"},
    {"show":"יִגַ","say":"yee-gah","kind":"made"},
    {"show":"יִדֶ","say":"yee-deh","kind":"made"},
    {"show":"אוֹיֹ","say":"o-yo","kind":"made"},
    {"show":"יוֹבֻ","say":"yo-voo","kind":"made"},
    {"show":"יוֹדָ","say":"yo-daw","kind":"made"}
  ],
  check2: [
    {"show":"יוֹ  יִ  יֶ  יַ","say":"yo yee yeh yah","kind":"row"},
    {"show":"יוֹזֵ","say":"yo-zay","kind":"made"},
    {"show":"יוֹחִ","say":"yo-chee","kind":"made"},
    {"show":"יוֹטֹ","say":"yo-to","kind":"made"},
    {"show":"יוּגִ","say":"yoo-gee","kind":"made"},
    {"show":"יָזוּ","say":"yaw-zoo","kind":"made"}
  ]
 },
 "c:כ": {
  ido: [
    {"parts":["כּ","ַ"],"partsSay":["k","ah"],"show":"כַּ","say":"kah","kind":"beat"},
    {"parts":["ko"],"show":"כֹּה","say":"ko","kind":"real","mean":"so","real":true},
    {"parts":["ko","vaw"],"show":"כּוֹבָ","say":"ko-vaw","kind":"made"}
  ],
  wedo: [
    {"show":"כֹּ  כַּ  כֻּ  כֵּ","say":"ko kah koo kay","kind":"row"},
    {"show":"כּוֹגַ","say":"ko-gah","kind":"made"},
    {"show":"כּוֹדֶ","say":"ko-deh","kind":"made"}
  ],
  youdo: [
    {"show":"כּוּ  כִּ  כֶּ  כָּ","say":"koo kee keh kaw","kind":"row"},
    {"show":"כּוֹ  כֵּ  כַּ  כֹּ","say":"ko kay kah ko","kind":"row"},
    {"show":"כּוֹזִ","say":"ko-zee","kind":"made"},
    {"show":"כּוֹחֹ","say":"ko-cho","kind":"made"},
    {"show":"כּוֹטֻ","say":"ko-too","kind":"made"},
    {"show":"כּוּיִ","say":"koo-yee","kind":"made"},
    {"show":"כִּבֶ","say":"kee-veh","kind":"made"},
    {"show":"כִּגֶ","say":"kee-geh","kind":"made"}
  ],
  check: [
    {"show":"כֶּ  כֻּ  כִּ  כּוּ","say":"keh koo kee koo","kind":"row"},
    {"show":"כִּדִ","say":"kee-dee","kind":"made"},
    {"show":"כִּזֻ","say":"kee-zoo","kind":"made"},
    {"show":"כִּטָ","say":"kee-taw","kind":"made"},
    {"show":"כִּיַ","say":"kee-yah","kind":"made"},
    {"show":"כֵּוֶ","say":"kay-veh","kind":"made"}
  ],
  check2: [
    {"show":"כָּ  כֹּ  כֵּ  כֶּ","say":"kaw ko kay keh","kind":"row"},
    {"show":"כֵּחִ","say":"kay-chee","kind":"made"},
    {"show":"בֻּכוֹ","say":"boo-cho","kind":"made"},
    {"show":"יֻכוֹ","say":"yoo-cho","kind":"made"},
    {"show":"הוּכוֹ","say":"hoo-cho","kind":"made"},
    {"show":"זִכוּ","say":"zee-choo","kind":"made"}
  ]
 },
 "c:ל": {
  ido: [
    {"parts":["ל","ֶ"],"partsSay":["l","eh"],"show":"לֶ","say":"leh","kind":"beat"},
    {"parts":["lo"],"show":"לֹא","say":"lo","kind":"real","mean":"no","real":true},
    {"parts":["zo","lo"],"show":"זוֹלֹ","say":"zo-lo","kind":"made"}
  ],
  wedo: [
    {"show":"לֻ  לֶ  לוּ  לִ","say":"loo leh loo lee","kind":"row"},
    {"show":"דּוֹלֶ","say":"do-leh","kind":"made"},
    {"show":"כּוֹלַ","say":"ko-lah","kind":"made"}
  ],
  youdo: [
    {"show":"לוֹ  לֵ  לֹ  לַ","say":"lo lay lo lah","kind":"row"},
    {"show":"לָ  לִ  לֶ  לֻ","say":"law lee leh loo","kind":"row"},
    {"show":"הוֹלֵ","say":"ho-lay","kind":"made"},
    {"show":"הִלֹ","say":"hee-lo","kind":"made"},
    {"show":"וִלֻ","say":"vee-loo","kind":"made"},
    {"show":"זֵלֵ","say":"zay-lay","kind":"made"},
    {"show":"חֵלִ","say":"chay-lee","kind":"made"},
    {"show":"גּוֹלַ","say":"go-lah","kind":"made"}
  ],
  check: [
    {"show":"לֵ  לוּ  לֹ","say":"lay loo lo","kind":"row"},
    {"show":"טִלָ","say":"tee-law","kind":"made"},
    {"show":"יִלַ","say":"yee-lah","kind":"made"},
    {"show":"אוּלֵ","say":"oo-lay","kind":"made"},
    {"show":"דִּלִ","say":"dee-lee","kind":"made"},
    {"show":"לִבֶ","say":"lee-veh","kind":"made"}
  ],
  check2: [
    {"show":"לַ  לֻ  לִ  לֵ","say":"lah loo lee lay","kind":"row"},
    {"show":"לֶגִ","say":"le-gee","kind":"made"},
    {"show":"לוֹבָ","say":"lo-vaw","kind":"made"},
    {"show":"לוֹגַ","say":"lo-gah","kind":"made"},
    {"show":"לוֹדֶ","say":"lo-deh","kind":"made"},
    {"show":"לוֹזֹ","say":"lo-zo","kind":"made"}
  ]
 },
 "c:מ": {
  ido: [
    {"parts":["מ","ֵ"],"partsSay":["m","ay"],"show":"מֵ","say":"may","kind":"beat"},
    {"parts":["maw"],"show":"מָה","say":"maw","kind":"real","mean":"what","real":true},
    {"parts":["bee","maw"],"show":"בִּימָה","say":"bee-maw","kind":"real","mean":"the bimah","real":true}
  ],
  wedo: [
    {"show":"מוּ  מֵ  מוֹ","say":"moo may mo","kind":"row"},
    {"show":"מוֹבַ","say":"mo-vah","kind":"made"},
    {"show":"מוֹגֶ","say":"mo-geh","kind":"made"}
  ],
  youdo: [
    {"show":"מָ  מֻ  מִ  מֶ","say":"maw moo mee meh","kind":"row"},
    {"show":"מַ  מֹ  מֵ  מוּ","say":"mah mo may moo","kind":"row"},
    {"show":"מוֹדֵ","say":"mo-day","kind":"made"},
    {"show":"מוֹזֻ","say":"mo-zoo","kind":"made"},
    {"show":"מוֹיָ","say":"mo-yaw","kind":"made"},
    {"show":"מוֹלֵ","say":"mo-lay","kind":"made"},
    {"show":"מוּחֵ","say":"moo-chay","kind":"made"},
    {"show":"מוּטִ","say":"moo-tee","kind":"made"}
  ],
  check: [
    {"show":"מִ  מוֹ  מֻ  מָ","say":"mee mo moo maw","kind":"row"},
    {"show":"מִבֵ","say":"mee-vay","kind":"made"},
    {"show":"מִגִ","say":"mee-gee","kind":"made"},
    {"show":"מִדֹ","say":"mee-do","kind":"made"},
    {"show":"מִחָ","say":"mee-chaw","kind":"made"},
    {"show":"מִטַ","say":"mee-tah","kind":"made"}
  ],
  check2: [
    {"show":"מֶ  מוּ  מֹ  מִ","say":"meh moo mo mee","kind":"row"},
    {"show":"מִיֶ","say":"mee-yeh","kind":"made"},
    {"show":"מִלֹ","say":"mee-lo","kind":"made"},
    {"show":"מֵוֵ","say":"may-vay","kind":"made"},
    {"show":"מֵזִ","say":"may-zee","kind":"made"},
    {"show":"בֹּמוּ","say":"bo-moo","kind":"made"}
  ]
 },
 "c:נ": {
  ido: [
    {"parts":["נ","ִ"],"partsSay":["n","ee"],"show":"נִ","say":"nee","kind":"beat"},
    {"parts":["baw","naw"],"show":"בָּנָה","say":"baw-naw","kind":"real","mean":"he built","real":true},
    {"parts":["naw"],"show":"נָא","say":"naw","kind":"real","mean":"please","real":true}
  ],
  wedo: [
    {"show":"נוֹ  נִ  נָ  נֻ","say":"no nee naw noo","kind":"row"},
    {"show":"נוֹבֶ","say":"no-veh","kind":"made"},
    {"show":"נוֹדִ","say":"no-dee","kind":"made"}
  ],
  youdo: [
    {"show":"נַ  נוּ  נֹ  נֵ","say":"nah noo no nay","kind":"row"},
    {"show":"נֶ  נֻ  נִ  נוֹ","say":"neh noo nee no","kind":"row"},
    {"show":"נוֹטָ","say":"no-taw","kind":"made"},
    {"show":"נוֹיַ","say":"no-yah","kind":"made"},
    {"show":"נוֹלִ","say":"no-lee","kind":"made"},
    {"show":"נוּזֵ","say":"noo-zay","kind":"made"},
    {"show":"נוּחִ","say":"noo-chee","kind":"made"},
    {"show":"נִבִ","say":"nee-vee","kind":"made"}
  ],
  check: [
    {"show":"נֹ  נָ  נוּ  נַ","say":"no naw noo nah","kind":"row"},
    {"show":"נִגֹ","say":"nee-go","kind":"made"},
    {"show":"נִזָ","say":"nee-zaw","kind":"made"},
    {"show":"נִטֶ","say":"nee-teh","kind":"made"},
    {"show":"נִיֵ","say":"nee-yay","kind":"made"},
    {"show":"נִלֻ","say":"nee-loo","kind":"made"}
  ],
  check2: [
    {"show":"נֵ  נוֹ  נֻ  נֹ","say":"nay no noo no","kind":"row"},
    {"show":"נֵוִ","say":"nay-vee","kind":"made"},
    {"show":"נֵחֻ","say":"nay-choo","kind":"made"},
    {"show":"טֵנוּ","say":"tay-noo","kind":"made"},
    {"show":"בֹּנוֹ","say":"bo-no","kind":"made"},
    {"show":"יֹנוּ","say":"yo-noo","kind":"made"}
  ]
 },
 "c:ס": {
  ido: [
    {"parts":["ס","ֹ"],"partsSay":["s","o"],"show":"סֹ","say":"so","kind":"beat"},
    {"parts":["soo","saw"],"show":"סוּסָה","say":"soo-saw","kind":"real","mean":"a mare","real":true},
    {"parts":["zoo","see"],"show":"זוּסִ","say":"zoo-see","kind":"made"}
  ],
  wedo: [
    {"show":"סָ  סֹ  סַ  סוּ","say":"saw so sah soo","kind":"row"},
    {"show":"דּוֹסֹ","say":"do-so","kind":"made"},
    {"show":"הוֹסֻ","say":"ho-soo","kind":"made"}
  ],
  youdo: [
    {"show":"סֶ  סוֹ  סֻ  סִ","say":"seh so soo see","kind":"row"},
    {"show":"סֵ  סוּ  סֹ  סָ","say":"say soo so saw","kind":"row"},
    {"show":"סוֹבֵ","say":"so-vay","kind":"made"},
    {"show":"סוֹגִ","say":"so-gee","kind":"made"},
    {"show":"סוֹדֹ","say":"so-do","kind":"made"},
    {"show":"סוֹחָ","say":"so-chaw","kind":"made"},
    {"show":"סוֹטַ","say":"so-tah","kind":"made"},
    {"show":"סוֹיֶ","say":"so-yeh","kind":"made"}
  ],
  check: [
    {"show":"סֻ  סַ  סוֹ  סֶ","say":"soo sah so seh","kind":"row"},
    {"show":"סוֹלֹ","say":"so-lo","kind":"made"},
    {"show":"סוּזִ","say":"soo-zee","kind":"made"},
    {"show":"אִסֵ","say":"ee-say","kind":"made"},
    {"show":"נוּסֵ","say":"noo-say","kind":"made"},
    {"show":"הֵסִ","say":"hay-see","kind":"made"}
  ],
  check2: [
    {"show":"סִ  סָ  סוּ","say":"see saw soo","kind":"row"},
    {"show":"וִסָ","say":"vee-saw","kind":"made"},
    {"show":"זִסַ","say":"zee-sah","kind":"made"},
    {"show":"חִסֶ","say":"chee-seh","kind":"made"},
    {"show":"טִסֵ","say":"tee-say","kind":"made"},
    {"show":"יִסִ","say":"yee-see","kind":"made"}
  ]
 },
 "c:ע": {
  ido: [
    {"parts":["ע","ֻ"],"partsSay":["(quiet)","oo"],"show":"עֻ","say":"oo","kind":"beat"},
    {"parts":["aw","law"],"show":"עָלָה","say":"aw-law","kind":"real","mean":"he went up","real":true},
    {"parts":["aw","naw"],"show":"עָנָה","say":"aw-naw","kind":"real","mean":"he answered","real":true}
  ],
  wedo: [
    {"show":"עַ  עֻ  עֶ  עוֹ","say":"ah oo eh o","kind":"row"},
    {"show":"זוֹעָ","say":"zo-aw","kind":"made"},
    {"show":"דּוֹעֻ","say":"do-oo","kind":"made"}
  ],
  youdo: [
    {"show":"עֵ  עָ  עוּ  עֹ","say":"ay aw oo o","kind":"row"},
    {"show":"עִ  עוֹ  עֻ  עַ","say":"ee o oo ah","kind":"row"},
    {"show":"כּוֹעִ","say":"ko-ee","kind":"made"},
    {"show":"עוֹבִ","say":"o-vee","kind":"made"},
    {"show":"עוֹגֹ","say":"o-go","kind":"made"},
    {"show":"עוֹדֻ","say":"o-doo","kind":"made"},
    {"show":"עוֹזָ","say":"o-zaw","kind":"made"},
    {"show":"עוֹטֶ","say":"o-teh","kind":"made"}
  ],
  check: [
    {"show":"עוּ  עֶ  עָ  עֵ","say":"oo eh aw ay","kind":"row"},
    {"show":"עוֹיֵ","say":"o-yay","kind":"made"},
    {"show":"עוֹלֻ","say":"o-loo","kind":"made"},
    {"show":"עוֹסָ","say":"o-saw","kind":"made"},
    {"show":"עוּחֻ","say":"oo-choo","kind":"made"},
    {"show":"הוּעֵ","say":"hoo-ay","kind":"made"}
  ],
  check2: [
    {"show":"עֹ  עַ  עוֹ  עוּ","say":"o ah o oo","kind":"row"},
    {"show":"סוֹעָ","say":"so-aw","kind":"made"},
    {"show":"אֶעֹ","say":"e-o","kind":"made"},
    {"show":"הִעָ","say":"hee-aw","kind":"made"},
    {"show":"וֵעֻ","say":"vay-oo","kind":"made"},
    {"show":"זִעֶ","say":"zee-eh","kind":"made"}
  ]
 },
 "c:פ": {
  ido: [
    {"parts":["פּ","וֹ"],"partsSay":["p","o"],"show":"פּוֹ","say":"po","kind":"beat"},
    {"parts":["peh"],"show":"פֶּה","say":"peh","kind":"real","mean":"a mouth","real":true},
    {"parts":["po"],"show":"פֹּה","say":"po","kind":"real","mean":"here","real":true}
  ],
  wedo: [
    {"show":"פֶּ  פֵּ  פָּ","say":"peh pay paw","kind":"row"},
    {"show":"פֵּבִ","say":"pay-vee","kind":"made"},
    {"show":"פֵּגִ","say":"pay-gee","kind":"made"}
  ],
  youdo: [
    {"show":"פֹּ  פָּ  פֶּ","say":"po paw peh","kind":"row"},
    {"show":"פּוֹ  פֵּ  פַּ","say":"po pay pah","kind":"row"},
    {"show":"פֵּדֹ","say":"pay-do","kind":"made"},
    {"show":"פֵּזָ","say":"pay-zaw","kind":"made"},
    {"show":"פֵּחָ","say":"pay-chaw","kind":"made"},
    {"show":"פֵּטֶ","say":"pay-teh","kind":"made"},
    {"show":"פֵּיֵ","say":"pay-yay","kind":"made"},
    {"show":"פֵּלֹ","say":"pay-lo","kind":"made"}
  ],
  check: [
    {"show":"פֶּ  פָּ  פּוֹ","say":"peh paw po","kind":"row"},
    {"show":"פֵּסָ","say":"pay-saw","kind":"made"},
    {"show":"פֵּעָ","say":"pay-aw","kind":"made"},
    {"show":"פֶּוִ","say":"pe-vee","kind":"made"},
    {"show":"פּוֹבִ","say":"po-vee","kind":"made"},
    {"show":"פּוֹגֻ","say":"po-goo","kind":"made"}
  ],
  check2: [
    {"show":"פֹּ  פָּ  פֶּ","say":"po paw peh","kind":"row"},
    {"show":"פּוֹזֶ","say":"po-zeh","kind":"made"},
    {"show":"פּוֹחֵ","say":"po-chay","kind":"made"},
    {"show":"פּוֹטִ","say":"po-tee","kind":"made"},
    {"show":"פּוֹיִ","say":"po-yee","kind":"made"},
    {"show":"פּוֹסֶ","say":"po-seh","kind":"made"}
  ]
 },
 "c:צ": {
  ido: [
    {"parts":["צ","וֹ"],"partsSay":["tz","o"],"show":"צוֹ","say":"tzo","kind":"beat"},
    {"parts":["maw","tzaw"],"show":"מָצָא","say":"maw-tzaw","kind":"real","mean":"he found","real":true},
    {"parts":["yaw","tzaw"],"show":"יָצָא","say":"yaw-tzaw","kind":"real","mean":"he went out","real":true}
  ],
  wedo: [
    {"show":"צֵ  צוֹ  צִ  צַ","say":"tzay tzo tzee tzah","kind":"row"},
    {"show":"צוֹבֹ","say":"tzo-vo","kind":"made"},
    {"show":"צוֹזֶ","say":"tzo-zeh","kind":"made"}
  ],
  youdo: [
    {"show":"צֹ  צֶ  צָ  צוּ","say":"tzo tzeh tzaw tzoo","kind":"row"},
    {"show":"צֻ  צַ  צוֹ  צֵ","say":"tzoo tzah tzo tzay","kind":"row"},
    {"show":"צוֹחֵ","say":"tzo-chay","kind":"made"},
    {"show":"צוֹיֹ","say":"tzo-yo","kind":"made"},
    {"show":"צוֹסֶ","say":"tzo-seh","kind":"made"},
    {"show":"צוֹעֵ","say":"tzo-ay","kind":"made"},
    {"show":"צוּדִ","say":"tzoo-dee","kind":"made"},
    {"show":"צוּלִ","say":"tzoo-lee","kind":"made"}
  ],
  check: [
    {"show":"צָ  צִ  צֶ  צֹ","say":"tzaw tzee tzeh tzo","kind":"row"},
    {"show":"צִגָ","say":"tzee-gaw","kind":"made"},
    {"show":"צִדַ","say":"tzee-dah","kind":"made"},
    {"show":"צִוֵ","say":"tzee-vay","kind":"made"},
    {"show":"צִזִ","say":"tzee-zee","kind":"made"},
    {"show":"צִחֹ","say":"tzee-cho","kind":"made"}
  ],
  check2: [
    {"show":"צוּ  צֵ  צַ  צָ","say":"tzoo tzay tzah tzaw","kind":"row"},
    {"show":"צִלַ","say":"tzee-lah","kind":"made"},
    {"show":"צִסִ","say":"tzee-see","kind":"made"},
    {"show":"צִעֹ","say":"tzee-o","kind":"made"},
    {"show":"צֵבִ","say":"tzay-vee","kind":"made"},
    {"show":"צֵיֵ","say":"tzay-yay","kind":"made"}
  ]
 },
 "c:ק": {
  ido: [
    {"parts":["ק","ָ"],"partsSay":["k","aw"],"show":"קָ","say":"kaw","kind":"beat"},
    {"parts":["kaw","naw"],"show":"קָנָה","say":"kaw-naw","kind":"real","mean":"he bought","real":true},
    {"parts":["choo","kaw"],"show":"חוּקָ","say":"choo-kaw","kind":"made"}
  ],
  wedo: [
    {"show":"קִ  קָ  קֹ  קֶ","say":"kee kaw ko keh","kind":"row"},
    {"show":"זוֹקֵ","say":"zo-kay","kind":"made"},
    {"show":"דּוֹקָ","say":"do-kaw","kind":"made"}
  ],
  youdo: [
    {"show":"קֻ  קֵ  קַ  קוֹ","say":"koo kay kah ko","kind":"row"},
    {"show":"קוּ  קֶ  קָ  קִ","say":"koo keh kaw kee","kind":"row"},
    {"show":"עוֹקִ","say":"o-kee","kind":"made"},
    {"show":"הוֹקַ","say":"ho-kah","kind":"made"},
    {"show":"סוֹקֵ","say":"so-kay","kind":"made"},
    {"show":"אֵקֵ","say":"ay-kay","kind":"made"},
    {"show":"פֵּקִ","say":"pay-kee","kind":"made"},
    {"show":"נוֹקֶ","say":"no-keh","kind":"made"}
  ],
  check: [
    {"show":"קַ  קֹ  קֵ  קֻ","say":"kah ko kay koo","kind":"row"},
    {"show":"הִקֵ","say":"hee-kay","kind":"made"},
    {"show":"וִקִ","say":"vee-kee","kind":"made"},
    {"show":"זִקֹ","say":"zee-ko","kind":"made"},
    {"show":"חִקֻ","say":"chee-koo","kind":"made"},
    {"show":"מוֹקַ","say":"mo-kah","kind":"made"}
  ],
  check2: [
    {"show":"קוֹ  קִ  קֶ  קַ","say":"ko kee keh kah","kind":"row"},
    {"show":"גּוּקִ","say":"goo-kee","kind":"made"},
    {"show":"טֵקֵ","say":"tay-kay","kind":"made"},
    {"show":"יֵקִ","say":"yay-kee","kind":"made"},
    {"show":"אוֹקֹ","say":"o-ko","kind":"made"},
    {"show":"דִּקֶ","say":"dee-keh","kind":"made"}
  ]
 },
 "c:ר": {
  ido: [
    {"parts":["ר","ַ"],"partsSay":["r","ah"],"show":"רַ","say":"rah","kind":"beat"},
    {"parts":["mo","raw"],"show":"מוֹרָה","say":"mo-raw","kind":"real","mean":"a teacher","real":true},
    {"parts":["raw","aw"],"show":"רָאָה","say":"raw-aw","kind":"real","mean":"he saw","real":true}
  ],
  wedo: [
    {"show":"רֹ  רַ  רֻ  רֵ","say":"ro rah roo ray","kind":"row"},
    {"show":"בְּרָכָה","say":"b'raw-chaw","kind":"real","mean":"a bracha"},
    {"show":"חוּרַ","say":"choo-rah","kind":"made"}
  ],
  youdo: [
    {"show":"רוּ  רִ  רֶ  רָ","say":"roo ree reh raw","kind":"row"},
    {"show":"רוֹ  רֵ  רַ  רֹ","say":"ro ray rah ro","kind":"row"},
    {"show":"זוֹרִ","say":"zo-ree","kind":"made"},
    {"show":"דּוֹרַ","say":"do-rah","kind":"made"},
    {"show":"כּוֹרָ","say":"ko-raw","kind":"made"},
    {"show":"עוֹרֹ","say":"o-ro","kind":"made"},
    {"show":"הוֹרֶ","say":"ho-reh","kind":"made"},
    {"show":"סוֹרִ","say":"so-ree","kind":"made"}
  ],
  check: [
    {"show":"רֶ  רֻ  רִ  רוּ","say":"reh roo ree roo","kind":"row"},
    {"show":"אֵרִ","say":"ay-ree","kind":"made"},
    {"show":"פֵּרִ","say":"pay-ree","kind":"made"},
    {"show":"נוֹרֵ","say":"no-ray","kind":"made"},
    {"show":"הִרִ","say":"hee-ree","kind":"made"},
    {"show":"וִרֹ","say":"vee-ro","kind":"made"}
  ],
  check2: [
    {"show":"רָ  רֹ  רֵ  רֶ","say":"raw ro ray reh","kind":"row"},
    {"show":"זִרֻ","say":"zee-roo","kind":"made"},
    {"show":"חֵרֵ","say":"chay-ray","kind":"made"},
    {"show":"מוֹרֶ","say":"mo-reh","kind":"made"},
    {"show":"גּוֹרָ","say":"go-raw","kind":"made"},
    {"show":"טֵרִ","say":"tay-ree","kind":"made"}
  ]
 },
 "c:ש": {
  ido: [
    {"parts":["שׁ","ֶ"],"partsSay":["sh","eh"],"show":"שֶׁ","say":"sheh","kind":"beat"},
    {"parts":["aw","saw"],"show":"עָשָׂה","say":"aw-saw","kind":"real","mean":"he did","real":true},
    {"parts":["shaw","naw"],"show":"שָׁנָה","say":"shaw-naw","kind":"real","mean":"a year","real":true}
  ],
  wedo: [
    {"show":"שֻׁ  שֶׁ  שׁוּ  שִׁ","say":"shoo sheh shoo shee","kind":"row"},
    {"show":"צַשָׂ","say":"tza-saw","kind":"made"},
    {"show":"חוּשֶׁ","say":"choo-sheh","kind":"made"}
  ],
  youdo: [
    {"show":"שׂוֹ  שֵׂ  שֹׂ  שַׂ","say":"so say so sah","kind":"row"},
    {"show":"שָׁ  שִׁ  שֶׁ  שֻׁ","say":"shaw shee sheh shoo","kind":"row"},
    {"show":"פֹּשִׁ","say":"po-shee","kind":"made"},
    {"show":"טֵשֹׁ","say":"tay-sho","kind":"made"},
    {"show":"שִׁבֶ","say":"shee-veh","kind":"made"},
    {"show":"שִׁיַ","say":"shee-yah","kind":"made"},
    {"show":"שִׁלִ","say":"shee-lee","kind":"made"},
    {"show":"שִׁקֵ","say":"shee-kay","kind":"made"}
  ],
  check: [
    {"show":"שֵׂ  שׂוּ  שֹׂ","say":"say soo so","kind":"row"},
    {"show":"שִׁרִ","say":"shee-ree","kind":"made"},
    {"show":"שֵׁוֶ","say":"shay-veh","kind":"made"},
    {"show":"שֵׁזֵ","say":"shay-zay","kind":"made"},
    {"show":"שֵׁחִ","say":"shay-chee","kind":"made"},
    {"show":"שֵׁעִ","say":"shay-ee","kind":"made"}
  ],
  check2: [
    {"show":"שַׁ  שֻׁ  שִׁ  שֵׁ","say":"shah shoo shee shay","kind":"row"},
    {"show":"שֶׁגִ","say":"she-gee","kind":"made"},
    {"show":"הוֹשֵׁ","say":"ho-shay","kind":"made"},
    {"show":"לוֹשֶׁ","say":"lo-sheh","kind":"made"},
    {"show":"קוּשֻׁ","say":"koo-shoo","kind":"made"},
    {"show":"דִּשִׁ","say":"dee-shee","kind":"made"}
  ]
 },
 "c:ת": {
  ido: [
    {"parts":["תּ","ֵ"],"partsSay":["t","ay"],"show":"תֵּ","say":"tay","kind":"beat"},
    {"parts":["shaw","saw"],"show":"שָׁתָה","say":"shaw-saw","kind":"real","mean":"he drank","real":true},
    {"parts":["to","raw"],"show":"תּוֹרָה","say":"to-raw","kind":"real","mean":"Torah","real":true}
  ],
  wedo: [
    {"show":"תּוּ  תֵּ  תּוֹ","say":"too tay to","kind":"row"},
    {"show":"חוּתִ","say":"choo-see","kind":"made"},
    {"show":"זוֹתֻ","say":"zo-soo","kind":"made"}
  ],
  youdo: [
    {"show":"תָּ  תֻּ  תִּ  תֶּ","say":"taw too tee teh","kind":"row"},
    {"show":"תַּ  תֹּ  תֵּ  תּוּ","say":"tah to tay too","kind":"row"},
    {"show":"דּוֹתִ","say":"do-see","kind":"made"},
    {"show":"כּוֹתֵ","say":"ko-say","kind":"made"},
    {"show":"עוּתִ","say":"oo-see","kind":"made"},
    {"show":"הוֹתִ","say":"ho-see","kind":"made"},
    {"show":"אִתֶ","say":"ee-seh","kind":"made"},
    {"show":"פֵּתֻ","say":"pay-soo","kind":"made"}
  ],
  check: [
    {"show":"תִּ  תּוֹ  תֻּ  תָּ","say":"tee to too taw","kind":"row"},
    {"show":"נוֹתֹ","say":"no-so","kind":"made"},
    {"show":"הִתֻ","say":"hee-soo","kind":"made"},
    {"show":"וֵתִ","say":"vay-see","kind":"made"},
    {"show":"זִתָ","say":"zee-saw","kind":"made"},
    {"show":"חִתַ","say":"chee-sah","kind":"made"}
  ],
  check2: [
    {"show":"תֶּ  תּוּ  תֹּ  תִּ","say":"teh too to tee","kind":"row"},
    {"show":"גּוֹתֵ","say":"go-say","kind":"made"},
    {"show":"טִתֶ","say":"tee-seh","kind":"made"},
    {"show":"יִתֵ","say":"yee-say","kind":"made"},
    {"show":"אוֹתָ","say":"o-saw","kind":"made"},
    {"show":"דִּתֹ","say":"dee-so","kind":"made"}
  ]
 },
 "d:6": {
  ido: [
    {"show":"אָ  אָב","say":"aw awv","kind":"row","parts":["aw","awv"]},
    {"show":"זָ  זָז","say":"zaw zawz","kind":"row","parts":["zaw","zawz"]},
    {"show":"לֵ  לֵב","say":"lay layv","kind":"row","parts":["lay","layv"]}
  ],
  wedo: [
    {"show":"יֵ  יֵשׁ","say":"yay yaysh","kind":"row"},
    {"show":"אַ  אַף","say":"ah af","kind":"row"},
    {"show":"עִ  עִם","say":"ee im","kind":"row"}
  ],
  youdo: [
    {"show":"גַּ  גַּם","say":"gah gam","kind":"row"},
    {"show":"דָּ  דָּג","say":"daw dawg","kind":"row"},
    {"show":"קַ  קַל","say":"kah kal","kind":"row"},
    {"show":"קָ  קָם","say":"kaw kawm","kind":"row"},
    {"show":"סִ  סִיר","say":"see seer","kind":"row"},
    {"show":"שֵׁ  שֵׁם","say":"shay shaym","kind":"row"},
    {"show":"לֹא","say":"lo","kind":"real","mean":"no"},
    {"show":"עָף","say":"awf","kind":"real","mean":"it flies"}
  ],
  check: [
    {"show":"קַ  קַר","say":"kah kar","kind":"row"},
    {"show":"בַּ  בַּר","say":"bah bar","kind":"row"},
    {"show":"אֵ  אֵיךְ","say":"ay aych","kind":"row"},
    {"show":"מַה","say":"mah","kind":"real","mean":"what"},
    {"show":"אוֹר","say":"or","kind":"real","mean":"light"},
    {"show":"דּוֹד","say":"dod","kind":"real","mean":"an uncle"}
  ],
  check2: [
    {"show":"עִ  עִיר","say":"ee eer","kind":"row"},
    {"show":"חֵ  חֵן","say":"chay chayn","kind":"row"},
    {"show":"אִ  אִם","say":"ee im","kind":"row"},
    {"show":"מָה","say":"maw","kind":"real","mean":"what"},
    {"show":"מִן","say":"min","kind":"real","mean":"from"},
    {"show":"לֵב","say":"layv","kind":"real","mean":"a heart"}
  ]
 },
 "d:7": {
  ido: [
    {"show":"קַיִץ","say":"ka-yitz","kind":"real","mean":"summer","parts":["ka","yitz"],"real":true},
    {"show":"זַיִת","say":"za-yis","kind":"real","mean":"an olive","parts":["za","yis"],"real":true},
    {"show":"גָּדוֹל","say":"gaw-dol","kind":"real","mean":"big","parts":["gaw","dol"],"real":true}
  ],
  wedo: [
    {"show":"אֶרֶץ","say":"e-retz","kind":"real","mean":"a land"},
    {"show":"אֲרוֹן","say":"a-ron","kind":"real","mean":"an aron"},
    {"show":"סֶבִל","say":"se-vil","kind":"made"}
  ],
  youdo: [
    {"show":"לֶחֶם","say":"le-chem","kind":"real","mean":"bread"},
    {"show":"מֶלֶךְ","say":"me-lech","kind":"real","mean":"a king"},
    {"show":"חֹמֶשׁ","say":"cho-mesh","kind":"real","mean":"a Chumash"},
    {"show":"אוּלָם","say":"oo-lawm","kind":"real","mean":"a hall"},
    {"show":"אָמַר","say":"aw-mar","kind":"real","mean":"he said"},
    {"show":"חֹדֶשׁ","say":"cho-desh","kind":"real","mean":"a month"},
    {"show":"אָבָב","say":"aw-vawv","kind":"made"},
    {"show":"אִכֻד","say":"ee-chood","kind":"made"}
  ],
  check: [
    {"show":"גֶּשֶׁם","say":"ge-shem","kind":"real","mean":"rain"},
    {"show":"אֱמֶת","say":"e-mes","kind":"real","mean":"truth"},
    {"show":"שְׁמַע","say":"sh'ma","kind":"real","mean":"hear"},
    {"show":"נַעַר","say":"na-ar","kind":"real","mean":"a boy"},
    {"show":"גָּבָג","say":"gaw-vawg","kind":"made"},
    {"show":"אִתֻג","say":"ee-soog","kind":"made"}
  ],
  check2: [
    {"show":"זֵיתִים","say":"zay-seem","kind":"real","mean":"olives"},
    {"show":"קֹדֶשׁ","say":"ko-desh","kind":"real","mean":"holy"},
    {"show":"הָלַךְ","say":"haw-lach","kind":"real","mean":"he went"},
    {"show":"אֹזֶן","say":"o-zen","kind":"real","mean":"an ear"},
    {"show":"אִתֹב","say":"ee-sov","kind":"made"},
    {"show":"אִבֻט","say":"ee-voot","kind":"made"}
  ]
 },
 "d:8": {
  ido: [
    {"show":"עֵינַיִם","say":"ay-na-yim","kind":"real","mean":"eyes","parts":["ay","na","yim"],"real":true},
    {"show":"מְנוֹרוֹת","say":"m'no-ros","kind":"real","mean":"menorahs","parts":["m'no","ros"],"real":true},
    {"show":"מוּזִיקָה","say":"moo-zee-kaw","kind":"real","mean":"music","parts":["moo","zee","kaw"],"real":true}
  ],
  wedo: [
    {"show":"עֲנָבִים","say":"a-naw-veem","kind":"real","mean":"grapes"},
    {"show":"שׁוֹפָרוֹת","say":"sho-faw-ros","kind":"real","mean":"shofars"},
    {"show":"לְבָנָה","say":"l'vaw-naw","kind":"real","mean":"the moon"}
  ],
  youdo: [
    {"show":"שָׁמַיִם","say":"shaw-ma-yim","kind":"real","mean":"the sky"},
    {"show":"מְלָכִים","say":"m'law-cheem","kind":"real","mean":"kings"},
    {"show":"כּוֹכָבִים","say":"ko-chaw-veem","kind":"real","mean":"stars"},
    {"show":"סְפָרִים","say":"s'faw-reem","kind":"real","mean":"sefarim"},
    {"show":"יְרוּשָׁלַיִם","say":"Y'roo-shaw-la-yim","kind":"real","mean":"Yerushalayim"},
    {"show":"שְׁאֵלָה","say":"sh'ay-law","kind":"real","mean":"a question"},
    {"show":"שְׁלֹמֹה","say":"Sh'lo-mo","kind":"real","mean":"Shlomo"},
    {"show":"יְלָדִים","say":"y'law-deem","kind":"real","mean":"children"}
  ],
  check: [
    {"show":"אֲנָשִׁים","say":"a-naw-sheem","kind":"real","mean":"people"},
    {"show":"אַהֲרֹן","say":"A-ha-ron","kind":"real","mean":"Aharon"},
    {"show":"אֲבָנִים","say":"a-vaw-neem","kind":"real","mean":"stones"},
    {"show":"שְׁנַיִם","say":"sh'na-yim","kind":"real","mean":"two"},
    {"show":"בְּרָכָה","say":"b'raw-chaw","kind":"real","mean":"a bracha"},
    {"show":"בְּרָכוֹת","say":"b'raw-chos","kind":"real","mean":"brachos"}
  ],
  check2: [
    {"show":"עֲנָנִים","say":"a-naw-neem","kind":"real","mean":"clouds"},
    {"show":"חֲבֵרִים","say":"cha-vay-reem","kind":"real","mean":"friends"},
    {"show":"סְעוּדָה","say":"s'oo-daw","kind":"real","mean":"a meal"},
    {"show":"תְּשׁוּבָה","say":"t'shoo-vaw","kind":"real","mean":"an answer"},
    {"show":"אֱמוּנָה","say":"e-moo-naw","kind":"real","mean":"emunah"},
    {"show":"מְנוֹרָה","say":"m'no-raw","kind":"real","mean":"a menorah"}
  ]
 },
 "d:9": {
  ido: [
    {"show":"כֶּלֶב שָׁמַר בַּיִת","say":"ke-lev shaw-mar ba-yis","mean":"A dog guarded a house.","kind":"row","parts":["ke-lev","shaw-mar","ba-yis"]},
    {"show":"גַּן דָּג יָד","say":"gan dawg yawd","mean":"garden, fish, hand","kind":"row","parts":["gan","dawg","yawd"]},
    {"show":"אָח זָז","say":"awch zawz","mean":"A brother moves.","kind":"row","parts":["awch","zawz"]}
  ],
  wedo: [
    {"show":"אֲנִי שָׁר","say":"a-nee shawr","mean":"I sing.","kind":"row"},
    {"show":"שֶׁלֶג לָבָן","say":"she-leg law-vawn","mean":"White snow.","kind":"row"},
    {"show":"גַּל רַב חֵן","say":"gal rav chayn","mean":"wave, rabbi, grace","kind":"row"}
  ],
  youdo: [
    {"show":"נַעַר רָעָב","say":"na-ar raw-awv","mean":"A hungry boy.","kind":"row"},
    {"show":"תִּיק כָּבֵד","say":"teek kaw-vayd","mean":"A heavy bag.","kind":"row"},
    {"show":"יֶלֶד קָטָן","say":"ye-led kaw-tawn","mean":"A small boy.","kind":"row"},
    {"show":"דַּף פַּח חַד","say":"daf pach chad","mean":"page, can, sharp","kind":"row"},
    {"show":"עָנָן זָז","say":"aw-nawn zawz","mean":"A cloud moves.","kind":"row"},
    {"show":"לֵב בֵּן שֵׁם","say":"layv bayn shaym","mean":"heart, son, name","kind":"row"},
    {"show":"גָּמָל זָז","say":"gaw-mawl zawz","mean":"A camel moves.","kind":"row"},
    {"show":"קִיר לָבָן","say":"keer law-vawn","mean":"A white wall.","kind":"row"}
  ],
  check: [
    {"show":"עֶרֶב טוֹב","say":"e-rev tov","mean":"Good evening.","kind":"row"},
    {"show":"סְפָרִים יָפִים","say":"s'faw-reem yaw-feem","mean":"Beautiful books.","kind":"row"},
    {"show":"בֵּית סֵפֶר","say":"bays say-fer","mean":"A school (a house of books).","kind":"row"},
    {"show":"אֲבָנִים עַל הָאֲדָמָה","say":"a-vaw-neem al haw-a-daw-maw","mean":"Stones on the ground.","kind":"row"},
    {"show":"פֶּרַח לָבָן","say":"pe-rach law-vawn","mean":"A white flower.","kind":"row"},
    {"show":"פִּיל חָזָק","say":"peel chaw-zawk","mean":"A strong elephant.","kind":"row"}
  ],
  check2: [
    {"show":"אוֹר גָּדוֹל","say":"or gaw-dol","mean":"A great light.","kind":"row"},
    {"show":"יֶלֶד לָקַח סֵפֶר","say":"ye-led law-kach say-fer","mean":"A boy took a book.","kind":"row"},
    {"show":"דָּג זָז","say":"dawg zawz","mean":"A fish moves.","kind":"row"},
    {"show":"בָּשָׂר מָשָׁל דָּר","say":"baw-sawr maw-shawl dawr","mean":"meat, a mashal, lives","kind":"row"},
    {"show":"זָהָב וְכֶסֶף","say":"zaw-hawv v'che-sef","mean":"Gold and silver.","kind":"row"},
    {"show":"מְלָכִים בָּאִים","say":"m'law-cheem baw-eem","mean":"Kings are coming.","kind":"row"}
  ]
 },
 "n:sheva2": {
  ido: [
    {"show":"שֻׁלְחָן","say":"shool-chawn","parts":["shool","chawn"],"mean":"a table","real":true,"kind":"real"},
    {"show":"מִדְבָּר","say":"mid-bawr","parts":["mid","bawr"],"mean":"the midbar","real":true,"kind":"real"},
    {"show":"מִצְוָה","say":"mitz-vaw","parts":["mitz","vaw"],"mean":"a mitzvah","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"יִצְחָק","say":"Yitz-chawk","kind":"real","mean":"Yitzchak"},
    {"show":"צֻחְדֹּ","say":"tzooch-do","kind":"made"},
    {"show":"בִּטְשֵׂ","say":"bit-say","kind":"made"}
  ],
  youdo: [
    {"show":"מִדְבָּר","say":"mid-bawr","kind":"real","mean":"the midbar"},
    {"show":"מִזְרָח","say":"miz-rawch","kind":"real","mean":"the east"},
    {"show":"מַלְכָּה","say":"mal-kaw","kind":"real","mean":"a queen"},
    {"show":"זַקְתֹּ","say":"zak-to","kind":"made"},
    {"show":"תֶּ  בִּטְשֵׂ  רָ","say":"teh bit-say raw","kind":"row"},
    {"show":"בַּ  סֹ  צֻכְלֹ","say":"bah so tzooch-lo","kind":"row"},
    {"show":"צֻחְדֹּ  דֹּ  בֻּ","say":"tzooch-do do boo","kind":"row"},
    {"show":"זַקְתֹּ  נִ  יִ","say":"zak-to nee yee","kind":"row"}
  ],
  check: [
    {"show":"מִנְחָה","say":"min-chaw","kind":"real","mean":"Minchah"},
    {"show":"מִנְיָן","say":"min-yawn","kind":"real","mean":"a minyan"},
    {"show":"מִצְוָה","say":"mitz-vaw","kind":"real","mean":"a mitzvah"},
    {"show":"אֶדְיֹ","say":"ed-yo","kind":"made"},
    {"show":"מִקְדָּשׁ","say":"mik-dawsh","kind":"real","mean":"the Beis Hamikdash"},
    {"show":"מִשְׁנָה","say":"mish-naw","kind":"real","mean":"Mishnah"}
  ],
  check2: [
    {"show":"שֻׁלְחָן","say":"shool-chawn","kind":"real","mean":"a table"},
    {"show":"חַצְסָ","say":"chatz-saw","kind":"made"},
    {"show":"נֻגְשֵׁ","say":"noog-shay","kind":"made"},
    {"show":"שֶׂמְקָ","say":"sem-kaw","kind":"made"},
    {"show":"שִׂמְחָה","say":"sim-chaw","kind":"real","mean":"joy"},
    {"show":"תַּלְמִיד","say":"tal-meed","kind":"real","mean":"a talmid"}
  ],
 },
 "d:3:kp": {
  ido: [
    {"show":"אָב","say":"awv","parts":["awv"],"mean":"a father","real":true,"kind":"real"},
    {"show":"תָּם","say":"tawm","parts":["tawm"],"mean":"whole and simple","real":true,"kind":"real"},
    {"show":"כַּף","say":"kaf","parts":["kaf"],"mean":"a spoon","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"יָד","say":"yawd","kind":"real","mean":"a hand"},
    {"show":"עַם","say":"am","kind":"real","mean":"a nation"},
    {"show":"אָג","say":"awg","kind":"made"}
  ],
  youdo: [
    {"show":"זְמַן","say":"z'man","kind":"real","mean":"time"},
    {"show":"דַּף","say":"daf","kind":"real","mean":"a page"},
    {"show":"זָז","say":"zawz","kind":"real","mean":"moves"},
    {"show":"שָׁפָן","say":"shaw-fawn","kind":"real","mean":"a rock badger (in the Torah)"},
    {"show":"בָּשָׂר","say":"baw-sawr","kind":"real","mean":"meat"},
    {"show":"שַׁעַר","say":"sha-ar","kind":"real","mean":"a gate"},
    {"show":"אָגָג","say":"aw-gawg","kind":"made"},
    {"show":"שְׂגָץ","say":"s'gawtz","kind":"made"}
  ],
  check: [
    {"show":"חַג","say":"chag","kind":"real","mean":"a Yom Tov"},
    {"show":"צַד","say":"tzad","kind":"real","mean":"a side"},
    {"show":"חָכָם","say":"chaw-chawm","kind":"real","mean":"wise"},
    {"show":"מָשָׁל","say":"maw-shawl","kind":"real","mean":"a mashal"},
    {"show":"בָּגָב","say":"baw-gawv","kind":"made"},
    {"show":"אָבָב","say":"aw-vawv","kind":"made"}
  ],
  check2: [
    {"show":"יָם","say":"yawm","kind":"real","mean":"the sea"},
    {"show":"חַם","say":"cham","kind":"real","mean":"hot"},
    {"show":"אָמַר","say":"aw-mar","kind":"real","mean":"he said"},
    {"show":"חָלָב","say":"chaw-lawv","kind":"real","mean":"milk"},
    {"show":"אָגָב","say":"aw-gawv","kind":"made"},
    {"show":"בָּבָב","say":"baw-vawv","kind":"made"}
  ]
 },
 "d:3:i": {
  ido: [
    {"show":"כִּיס","say":"kees","parts":["kees"],"mean":"a pocket","real":true,"kind":"real"},
    {"show":"קִיר","say":"keer","parts":["keer"],"mean":"a wall","real":true,"kind":"real"},
    {"show":"גִּיל","say":"geel","parts":["geel"],"mean":"joy","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אִישׁ","say":"eesh","kind":"real","mean":"a man"},
    {"show":"דִּין","say":"deen","kind":"real","mean":"a law"},
    {"show":"אִבִג","say":"ee-vig","kind":"made"}
  ],
  youdo: [
    {"show":"מִן","say":"min","kind":"real","mean":"from"},
    {"show":"עִם","say":"im","kind":"real","mean":"with"},
    {"show":"שִׁיר","say":"sheer","kind":"real","mean":"a song"},
    {"show":"קַיִץ","say":"ka-yitz","kind":"real","mean":"summer"},
    {"show":"צִיצִית","say":"tzee-tzees","kind":"real","mean":"tzitzis"},
    {"show":"סְפָרִים","say":"s'faw-reem","kind":"real","mean":"sefarim"},
    {"show":"זִג","say":"zig","kind":"made"},
    {"show":"בִּד","say":"bid","kind":"made"}
  ],
  check: [
    {"show":"אִם","say":"im","kind":"real","mean":"if"},
    {"show":"עִיר","say":"eer","kind":"real","mean":"a city"},
    {"show":"חַיִל","say":"cha-yil","kind":"real","mean":"strength"},
    {"show":"עַיִן","say":"a-yin","kind":"real","mean":"an eye"},
    {"show":"טִב","say":"tiv","kind":"made"},
    {"show":"סִב","say":"siv","kind":"made"}
  ],
  check2: [
    {"show":"סִיר","say":"seer","kind":"real","mean":"a pot"},
    {"show":"פִּיל","say":"peel","kind":"real","mean":"an elephant"},
    {"show":"נִיסָן","say":"nee-sawn","kind":"real","mean":"Nisan"},
    {"show":"שְׁנַיִם","say":"sh'na-yim","kind":"real","mean":"two"},
    {"show":"פִּב","say":"piv","kind":"made"},
    {"show":"לִב","say":"liv","kind":"made"}
  ]
 },
 "d:3:ey": {
  ido: [
    {"show":"אֵשׁ","say":"aysh","parts":["aysh"],"mean":"fire","real":true,"kind":"real"},
    {"show":"יֵשׁ","say":"yaysh","parts":["yaysh"],"mean":"there is","real":true,"kind":"real"},
    {"show":"גֵּר","say":"gayr","parts":["gayr"],"mean":"a ger","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"בֵּית","say":"bays","kind":"real","mean":"the house of"},
    {"show":"עֵץ","say":"aytz","kind":"real","mean":"a tree"},
    {"show":"אִכֵג","say":"ee-chayg","kind":"made"}
  ],
  youdo: [
    {"show":"לֵב","say":"layv","kind":"real","mean":"a heart"},
    {"show":"אֵין","say":"ayn","kind":"real","mean":"there is no"},
    {"show":"שֵׁם","say":"shaym","kind":"real","mean":"a name"},
    {"show":"הֵיכָל","say":"hay-chawl","kind":"real","mean":"a palace"},
    {"show":"פֶּסַח","say":"pe-sach","kind":"real","mean":"Pesach"},
    {"show":"כֶּלֶב","say":"ke-lev","kind":"real","mean":"a dog"},
    {"show":"סֶג","say":"seg","kind":"made"},
    {"show":"סֶד","say":"sed","kind":"made"}
  ],
  check: [
    {"show":"חֵן","say":"chayn","kind":"real","mean":"charm"},
    {"show":"אֵם","say":"aym","kind":"real","mean":"a mother"},
    {"show":"שֶׁמֶשׁ","say":"she-mesh","kind":"real","mean":"the sun"},
    {"show":"אֶרֶץ","say":"e-retz","kind":"real","mean":"a land"},
    {"show":"אִבֶט","say":"ee-vet","kind":"made"},
    {"show":"אִפֵג","say":"ee-fayg","kind":"made"}
  ],
  check2: [
    {"show":"בֵּן","say":"bayn","kind":"real","mean":"a son"},
    {"show":"הֵם","say":"haym","kind":"real","mean":"they"},
    {"show":"מֶלַח","say":"me-lach","kind":"real","mean":"salt"},
    {"show":"זֵיתִים","say":"zay-seem","kind":"real","mean":"olives"},
    {"show":"מֵב","say":"mayv","kind":"made"},
    {"show":"קְזֵשׂ","say":"k'zays","kind":"made"}
  ]
 },
 "d:3:o": {
  ido: [
    {"show":"דּוֹד","say":"dod","parts":["dod"],"mean":"an uncle","real":true,"kind":"real"},
    {"show":"חוֹל","say":"chol","parts":["chol"],"mean":"sand","real":true,"kind":"real"},
    {"show":"קוֹל","say":"kol","parts":["kol"],"mean":"a voice","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"יוֹם","say":"yom","kind":"real","mean":"a day"},
    {"show":"צֹאן","say":"tzon","kind":"real","mean":"sheep"},
    {"show":"אִפֹב","say":"ee-fov","kind":"made"}
  ],
  youdo: [
    {"show":"אוֹר","say":"or","kind":"real","mean":"light"},
    {"show":"סוֹף","say":"sof","kind":"real","mean":"the end"},
    {"show":"טוֹב","say":"tov","kind":"real","mean":"good"},
    {"show":"חֹמֶשׁ","say":"cho-mesh","kind":"real","mean":"a Chumash"},
    {"show":"אֹכֶל","say":"o-chel","kind":"real","mean":"food"},
    {"show":"קֹדֶשׁ","say":"ko-desh","kind":"real","mean":"holy"},
    {"show":"שֹׁב","say":"shov","kind":"made"},
    {"show":"אִכוֹז","say":"ee-choz","kind":"made"}
  ],
  check: [
    {"show":"בֹּקֶר","say":"bo-ker","kind":"real","mean":"morning"},
    {"show":"אֹזֶן","say":"o-zen","kind":"real","mean":"an ear"},
    {"show":"גֹּז","say":"goz","kind":"made"},
    {"show":"תֹּג","say":"tog","kind":"made"},
    {"show":"אִכוֹב","say":"ee-chov","kind":"made"},
    {"show":"זֹד","say":"zod","kind":"made"}
  ],
  check2: [
    {"show":"שֹׁמֵר","say":"sho-mayr","kind":"real","mean":"a guard"},
    {"show":"עֹמֶר","say":"o-mer","kind":"real","mean":"the Omer"},
    {"show":"אִפֹז","say":"ee-foz","kind":"made"},
    {"show":"פֹּז","say":"poz","kind":"made"},
    {"show":"זֹג","say":"zog","kind":"made"},
    {"show":"בֹּב","say":"bov","kind":"made"}
  ]
 },
 "d:3:u": {
  ido: [
    {"show":"סוּס","say":"soos","parts":["soos"],"mean":"a horse","real":true,"kind":"real"},
    {"show":"תּוּת","say":"toos","parts":["toos"],"mean":"a strawberry","real":true,"kind":"real"},
    {"show":"בּוּל","say":"bool","parts":["bool"],"mean":"a stamp","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"חוּט","say":"choot","kind":"real","mean":"a thread"},
    {"show":"צוּר","say":"tzoor","kind":"real","mean":"a rock"},
    {"show":"לוּב","say":"loov","kind":"made"}
  ],
  youdo: [
    {"show":"גּוּף","say":"goof","kind":"real","mean":"a body"},
    {"show":"שׁוּם","say":"shoom","kind":"real","mean":"garlic"},
    {"show":"שׁוּק","say":"shook","kind":"real","mean":"a market"},
    {"show":"אוּלָם","say":"oo-lawm","kind":"real","mean":"a hall"},
    {"show":"חוּב","say":"choov","kind":"made"},
    {"show":"סֻז","say":"sooz","kind":"made"},
    {"show":"בּוּט","say":"boot","kind":"made"},
    {"show":"כֻּז","say":"kooz","kind":"made"}
  ],
  check: [
    {"show":"רוּת","say":"roos","kind":"real","mean":"Rus"},
    {"show":"זֻז","say":"zooz","kind":"made"},
    {"show":"כּוּב","say":"koov","kind":"made"},
    {"show":"לֻב","say":"loov","kind":"made"},
    {"show":"אִפֻט","say":"ee-foot","kind":"made"},
    {"show":"בּוּד","say":"bood","kind":"made"}
  ],
  check2: [
    {"show":"יוּב","say":"yoov","kind":"made"},
    {"show":"רֻד","say":"rood","kind":"made"},
    {"show":"צֻז","say":"tzooz","kind":"made"},
    {"show":"מוּג","say":"moog","kind":"made"},
    {"show":"אֻג","say":"oog","kind":"made"},
    {"show":"שׁוּב","say":"shoov","kind":"made"}
  ]
 },
 "d:4": {
  ido: [
    {"show":"דַּל","say":"dal","parts":["dal"],"mean":"poor","real":true,"kind":"real"},
    {"show":"תִּיק","say":"teek","parts":["teek"],"mean":"a bag","real":true,"kind":"real"},
    {"show":"חֵן","say":"chayn","parts":["chayn"],"mean":"charm","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"חַם","say":"cham","kind":"real","mean":"hot"},
    {"show":"חוּט","say":"choot","kind":"real","mean":"a thread"},
    {"show":"צֵב","say":"tzayv","kind":"made"}
  ],
  youdo: [
    {"show":"גּוּף","say":"goof","kind":"real","mean":"a body"},
    {"show":"אֵם","say":"aym","kind":"real","mean":"a mother"},
    {"show":"גֵּר","say":"gayr","kind":"real","mean":"a ger"},
    {"show":"יוֹסֵף","say":"Yo-sayf","kind":"real","mean":"Yosef"},
    {"show":"רֶגֶל","say":"re-gel","kind":"real","mean":"a foot"},
    {"show":"זָהָב","say":"zaw-hawv","kind":"real","mean":"gold"},
    {"show":"דֵּז","say":"dayz","kind":"made"},
    {"show":"לוּג","say":"loog","kind":"made"}
  ],
  check: [
    {"show":"יָם","say":"yawm","kind":"real","mean":"the sea"},
    {"show":"בּוּל","say":"bool","kind":"real","mean":"a stamp"},
    {"show":"שׁוֹפָר","say":"sho-fawr","kind":"real","mean":"a shofar"},
    {"show":"כֶּלֶב","say":"ke-lev","kind":"real","mean":"a dog"},
    {"show":"תֻּב","say":"toov","kind":"made"},
    {"show":"דְּטָת","say":"d'taws","kind":"made"}
  ],
  check2: [
    {"show":"רוּת","say":"roos","kind":"real","mean":"Rus"},
    {"show":"יוֹם","say":"yom","kind":"real","mean":"a day"},
    {"show":"שֶׁמֶשׁ","say":"she-mesh","kind":"real","mean":"the sun"},
    {"show":"נִיסָן","say":"nee-sawn","kind":"real","mean":"Nisan"},
    {"show":"לַכֵת","say":"la-chays","kind":"made"},
    {"show":"חוֹד","say":"chod","kind":"made"}
  ]
 },
 "n:kaf-sheva": {
  ido: [
    {"show":"מֶלֶךְ","say":"me-lech","parts":["me","lech"],"mean":"a king","real":true,"kind":"real"},
    {"show":"חֹשֶׁךְ","say":"cho-shech","parts":["cho","shech"],"mean":"darkness","real":true,"kind":"real"},
    {"show":"דֶּרֶךְ","say":"de-rech","parts":["de","rech"],"mean":"a road","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אֵיךְ","say":"aych","kind":"real","mean":"how"},
    {"show":"דָּתִךְ","say":"daw-sich","kind":"made"},
    {"show":"טָתִךְ","say":"taw-sich","kind":"made"}
  ],
  youdo: [
    {"show":"לֵךְ","say":"laych","kind":"real","mean":"go"},
    {"show":"בָּרוּךְ","say":"baw-rooch","kind":"real","mean":"blessed"},
    {"show":"דֶּרֶךְ","say":"de-rech","kind":"real","mean":"a road"},
    {"show":"תָּטֹךְ","say":"taw-toch","kind":"made"},
    {"show":"נוּ  הַ  גָּרֶךְ","say":"noo hah gaw-rech","kind":"row"},
    {"show":"שֹׁ  זוֹ  גָּרֶךְ","say":"sho zo gaw-rech","kind":"row"},
    {"show":"עַ  סֻ  אָטִךְ","say":"ah soo aw-tich","kind":"row"},
    {"show":"דָּתִךְ  בֻּ  תִּ","say":"daw-sich boo tee","kind":"row"}
  ],
  check: [
    {"show":"הָלַךְ","say":"haw-lach","kind":"real","mean":"he went"},
    {"show":"חֹשֶׁךְ","say":"cho-shech","kind":"real","mean":"darkness"},
    {"show":"מֶלֶךְ","say":"me-lech","kind":"real","mean":"a king"},
    {"show":"גָּרֶךְ","say":"gaw-rech","kind":"made"},
    {"show":"תָּגֹךְ","say":"taw-goch","kind":"made"},
    {"show":"אָטִךְ","say":"aw-tich","kind":"made"}
  ],
  check2: [
    {"show":"תָּחֵךְ","say":"taw-chaych","kind":"made"},
    {"show":"לָרַךְ","say":"law-rach","kind":"made"},
    {"show":"פָּשַׂךְ","say":"paw-sach","kind":"made"},
    {"show":"פָּלֹךְ","say":"paw-loch","kind":"made"},
    {"show":"צָקֵךְ","say":"tzaw-kaych","kind":"made"},
    {"show":"אָהִךְ","say":"aw-hich","kind":"made"}
  ],
 },
 "check:bridge": {
  wedo: [

  ],
  youdo: [
    {"show":"תְּשׁוּבָה","say":"t'shoo-vaw","kind":"real","mean":"an answer"},
    {"show":"אֱמוּנָה","say":"e-moo-naw","kind":"real","mean":"emunah"},
    {"show":"בְּרָכָה","say":"b'raw-chaw","kind":"real","mean":"a bracha"},
    {"show":"אֲרוּחָה","say":"a-roo-chaw","kind":"real","mean":"a meal"},
    {"show":"הוּא","say":"hoo","kind":"real","mean":"he"},
    {"show":"סְעוּדָה","say":"s'oo-daw","kind":"real","mean":"a meal"},
    {"show":"עוּגָה","say":"oo-gaw","kind":"real","mean":"a cake"},
    {"show":"גּוּמִי","say":"goo-mee","kind":"real","mean":"an eraser"},
    {"show":"חוּמָה","say":"choo-maw","kind":"real","mean":"brown"},
    {"show":"מוּזִיקָה","say":"moo-zee-kaw","kind":"real","mean":"music"}
  ],
  check: [
    {"show":"סוּסָה","say":"soo-saw","kind":"real","mean":"a mare"},
    {"show":"צוּרָה","say":"tzoo-raw","kind":"real","mean":"a shape"},
    {"show":"קוּמָה","say":"koo-maw","kind":"real","mean":"a floor of a building"},
    {"show":"קוּפָה","say":"koo-faw","kind":"real","mean":"a pushka"},
    {"show":"שׁוּרָה","say":"shoo-raw","kind":"real","mean":"a row"},
    {"show":"אֲנִי","say":"a-nee","kind":"real","mean":"I"}
  ],
  check2: [
    {"show":"אֲרִי","say":"a-ree","kind":"real","mean":"a lion"},
    {"show":"עֲבוֹדָה","say":"a-vo-daw","kind":"real","mean":"work"},
    {"show":"נְשָׁמָה","say":"n'shaw-maw","kind":"real","mean":"a neshamah"},
    {"show":"אֲדָמָה","say":"a-daw-maw","kind":"real","mean":"the ground"},
    {"show":"אֵיפֹה","say":"ay-fo","kind":"real","mean":"where"},
    {"show":"בָּא","say":"baw","kind":"real","mean":"came"}
  ],
 },
 "n:chataf": {
  ido: [
    {"show":"אֲדָמָה","say":"a-daw-maw","parts":["a","daw","maw"],"mean":"the ground","real":true,"kind":"real"},
    {"show":"אֱמוּנָה","say":"e-moo-naw","parts":["e","moo","naw"],"mean":"emunah","real":true,"kind":"real"},
    {"show":"אֲרוּחָה","say":"a-roo-chaw","parts":["a","roo","chaw"],"mean":"a meal","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"חֲצִי","say":"cha-tzee","kind":"real","mean":"half"},
    {"show":"אֱחֵ","say":"e-chay","kind":"made"},
    {"show":"אֱשֵׂ","say":"e-say","kind":"made"}
  ],
  youdo: [
    {"show":"אֲנִי","say":"a-nee","kind":"real","mean":"I"},
    {"show":"בְּרָכָה","say":"b'raw-chaw","kind":"real","mean":"a bracha"},
    {"show":"אֲרִי","say":"a-ree","kind":"real","mean":"a lion"},
    {"show":"אֲקֹ","say":"a-ko","kind":"made"},
    {"show":"חוּ  מֹ  אֲקֹ","say":"choo mo a-ko","kind":"row"},
    {"show":"חֲטֵ  מֵ  צֶ","say":"cha-tay may tzeh","kind":"row"},
    {"show":"טֹ  אֱחֵ  קֵ","say":"to e-chay kay","kind":"row"},
    {"show":"חֲטֵ  רֻ  בִּ","say":"cha-tay roo bee","kind":"row"}
  ],
  check: [
    {"show":"הוּא","say":"hoo","kind":"real","mean":"he"},
    {"show":"לְךָ","say":"l'chaw","kind":"real","mean":"to you"},
    {"show":"מֹשֶׁה","say":"mo-sheh","kind":"real","mean":"Moshe"},
    {"show":"חֲשָׁ","say":"cha-shaw","kind":"made"},
    {"show":"נְשָׁמָה","say":"n'shaw-maw","kind":"real","mean":"a neshamah"},
    {"show":"עֲבוֹדָה","say":"a-vo-daw","kind":"real","mean":"work"}
  ],
  check2: [
    {"show":"תָּלָה","say":"taw-law","kind":"real","mean":"he hung it up"},
    {"show":"עֲלֵ","say":"a-lay","kind":"made"},
    {"show":"אֱטָ","say":"e-taw","kind":"made"},
    {"show":"אֲטָ","say":"a-taw","kind":"made"},
    {"show":"עֲשֵׁ","say":"a-shay","kind":"made"},
    {"show":"חֲטֵ","say":"cha-tay","kind":"made"}
  ],
 },
 "n:endyud": {
  ido: [
    {"show":"חַי","say":"chai","kind":"real","mean":"alive","parts":["chai"],"real":true},
    {"show":"דַּי","say":"dai","kind":"real","mean":"enough","parts":["dai"],"real":true},
    {"show":"גּוֹי","say":"goy","kind":"real","mean":"a nation","parts":["goy"],"real":true}
  ],
  wedo: [
    {"show":"עָלַי","say":"aw-lai","kind":"real","mean":"on me"},
    {"show":"אוֹי","say":"oy","kind":"real","mean":"oy"},
    {"show":"לַי","say":"lai","kind":"made"}
  ],
  youdo: [
    {"show":"שַׁי","say":"shai","kind":"real","mean":"a gift"},
    {"show":"סִינַי","say":"see-nai","kind":"real","mean":"Sinai"},
    {"show":"יָדַי","say":"yaw-dai","kind":"real","mean":"my hands"},
    {"show":"לִי","say":"lee","kind":"real","mean":"to me"},
    {"show":"עֵינַי","say":"ay-nai","kind":"real","mean":"my eyes"},
    {"show":"מוֹי","say":"moy","kind":"made"},
    {"show":"אַחֲרַי","say":"a-cha-rai","kind":"real","mean":"after me"},
    {"show":"מִי","say":"mee","kind":"real","mean":"who"}
  ],
  check: [
    {"show":"בָּנַי","say":"baw-nai","kind":"real","mean":"my sons"},
    {"show":"לְפָנַי","say":"l'faw-nai","kind":"real","mean":"in front of me"},
    {"show":"בִּי","say":"bee","kind":"real","mean":"in me"},
    {"show":"תַּי","say":"tai","kind":"made"},
    {"show":"אֵלַי","say":"ay-lai","kind":"real","mean":"to me"},
    {"show":"רוֹי","say":"roy","kind":"made"}
  ],
  check2: [
    {"show":"רַגְלַי","say":"rag-lai","kind":"real","mean":"my feet"},
    {"show":"בַּי","say":"bai","kind":"made"},
    {"show":"כִּי","say":"kee","kind":"real","mean":"because"},
    {"show":"נוֹי","say":"noy","kind":"made"},
    {"show":"פַּי","say":"pai","kind":"made"},
    {"show":"חַי","say":"chai","kind":"real","mean":"alive"}
  ]
 },
 "n:mapik": {
  ido: [
    {"show":"לָהּ","say":"lawh","kind":"real","mean":"to her","parts":["lawh"],"real":true},
    {"show":"בָּהּ","say":"bawh","kind":"real","mean":"in her","parts":["bawh"],"real":true},
    {"show":"שְׁמָהּ","say":"sh'mawh","kind":"real","mean":"her name","parts":["sh'mawh"],"real":true}
  ],
  wedo: [
    {"show":"יָדָהּ","say":"yaw-dawh","kind":"real","mean":"her hand"},
    {"show":"מָה","say":"maw","kind":"real","mean":"what"},
    {"show":"סָהּ","say":"sawh","kind":"made"}
  ],
  youdo: [
    {"show":"בֵּיתָהּ","say":"bay-sawh","kind":"real","mean":"her house"},
    {"show":"שָׁנָה","say":"shaw-naw","kind":"real","mean":"a year"},
    {"show":"אַרְצָהּ","say":"ar-tzawh","kind":"real","mean":"her land"},
    {"show":"רָהּ","say":"rawh","kind":"made"},
    {"show":"בְּנָהּ","say":"b'nawh","kind":"real","mean":"her son"},
    {"show":"יָפָה","say":"yaw-faw","kind":"real","mean":"nice"},
    {"show":"נָהּ","say":"nawh","kind":"made"},
    {"show":"תּוֹרָה","say":"to-raw","kind":"real","mean":"the Torah"}
  ],
  check: [
    {"show":"לָהּ","say":"lawh","kind":"real","mean":"to her"},
    {"show":"עוּגָה","say":"oo-gaw","kind":"real","mean":"a cake"},
    {"show":"דָּהּ","say":"dawh","kind":"made"},
    {"show":"שְׁמָהּ","say":"sh'mawh","kind":"real","mean":"her name"},
    {"show":"טָהּ","say":"tawh","kind":"made"},
    {"show":"שֵׁנָה","say":"shay-naw","kind":"real","mean":"sleep"}
  ],
  check2: [
    {"show":"בָּהּ","say":"bawh","kind":"real","mean":"in her"},
    {"show":"גָּהּ","say":"gawh","kind":"made"},
    {"show":"יָדָהּ","say":"yaw-dawh","kind":"real","mean":"her hand"},
    {"show":"טוֹבָה","say":"to-vaw","kind":"real","mean":"good"},
    {"show":"זָהּ","say":"zawh","kind":"made"},
    {"show":"בְּרָכָה","say":"b'raw-chaw","kind":"real","mean":"a bracha"}
  ]
 },
 "n:yo": {
  ido: [
    {"show":"עָלָיו","say":"aw-lawv","kind":"real","mean":"on him","parts":["aw","lawv"],"real":true},
    {"show":"אֵלָיו","say":"ay-lawv","kind":"real","mean":"to him","parts":["ay","lawv"],"real":true},
    {"show":"יָדָיו","say":"yaw-dawv","kind":"real","mean":"his hands","parts":["yaw","dawv"],"real":true}
  ],
  wedo: [
    {"show":"בָּנָיו","say":"baw-nawv","kind":"real","mean":"his sons"},
    {"show":"אָבִיו","say":"aw-veev","kind":"real","mean":"his father"},
    {"show":"סָיו","say":"sawv","kind":"made"}
  ],
  youdo: [
    {"show":"עֵינָיו","say":"ay-nawv","kind":"real","mean":"his eyes"},
    {"show":"אֶחָיו","say":"e-chawv","kind":"real","mean":"his brothers"},
    {"show":"לְפָנָיו","say":"l'faw-nawv","kind":"real","mean":"in front of him"},
    {"show":"תָּיו","say":"tawv","kind":"made"},
    {"show":"דְּבָרָיו","say":"d'vaw-rawv","kind":"real","mean":"his words"},
    {"show":"אָבִיו","say":"aw-veev","kind":"real","mean":"his father"},
    {"show":"מָיו","say":"mawv","kind":"made"},
    {"show":"רַגְלָיו","say":"rag-lawv","kind":"real","mean":"his feet"}
  ],
  check: [
    {"show":"עֲבָדָיו","say":"a-vaw-dawv","kind":"real","mean":"his servants"},
    {"show":"עָלָיו","say":"aw-lawv","kind":"real","mean":"on him"},
    {"show":"לָיו","say":"lawv","kind":"made"},
    {"show":"אַחֲרָיו","say":"a-cha-rawv","kind":"real","mean":"after him"},
    {"show":"נָיו","say":"nawv","kind":"made"},
    {"show":"יָדָיו","say":"yaw-dawv","kind":"real","mean":"his hands"}
  ],
  check2: [
    {"show":"אֵלָיו","say":"ay-lawv","kind":"real","mean":"to him"},
    {"show":"דָּיו","say":"dawv","kind":"made"},
    {"show":"בָּנָיו","say":"baw-nawv","kind":"real","mean":"his sons"},
    {"show":"רָיו","say":"rawv","kind":"made"},
    {"show":"עֵינָיו","say":"ay-nawv","kind":"real","mean":"his eyes"},
    {"show":"זָיו","say":"zawv","kind":"made"}
  ]
 },
 "e:mid": {
  ido: [
    {"show":"רֹאשׁ","say":"rosh","kind":"real","mean":"a head","parts":["rosh"],"real":true},
    {"show":"צֹאן","say":"tzon","kind":"real","mean":"sheep","parts":["tzon"],"real":true},
    {"show":"מְאֹד","say":"m'od","kind":"real","mean":"very","parts":["m'od"],"real":true}
  ],
  wedo: [
    {"show":"יִשְׂרָאֵל","say":"yis-raw-ayl","kind":"real","mean":"Yisrael"},
    {"show":"בָּאִים","say":"baw-eem","kind":"real","mean":"coming"},
    {"show":"לֵאמֹר","say":"lay-mor","kind":"real","mean":"saying"}
  ],
  youdo: [
    {"show":"רִאשׁוֹן","say":"ree-shon","kind":"real","mean":"first"},
    {"show":"שׁוֹאֵל","say":"sho-ayl","kind":"real","mean":"asks"},
    {"show":"קוֹרֵא","say":"ko-ray","kind":"real","mean":"reads"},
    {"show":"בְּרֵאשִׁית","say":"b'ray-shees","kind":"real","mean":"Bereishis"},
    {"show":"מְלָאכָה","say":"m'law-chaw","kind":"real","mean":"work"},
    {"show":"יֹאמַר","say":"yo-mar","kind":"real","mean":"he will say"},
    {"show":"רָאשֵׁי","say":"raw-shay","kind":"real","mean":"the heads of"},
    {"show":"תֹּאמַר","say":"to-mar","kind":"real","mean":"you will say"}
  ],
  check: [
    {"show":"רֹאשׁ","say":"rosh","kind":"real","mean":"a head"},
    {"show":"מְאֹד","say":"m'od","kind":"real","mean":"very"},
    {"show":"יִשְׂרָאֵל","say":"yis-raw-ayl","kind":"real","mean":"Yisrael"},
    {"show":"זֹאת","say":"zos","kind":"real","mean":"this"},
    {"show":"נֹאמַר","say":"no-mar","kind":"real","mean":"we will say"},
    {"show":"צֹאן","say":"tzon","kind":"real","mean":"sheep"}
  ],
  check2: [
    {"show":"לֵאמֹר","say":"lay-mor","kind":"real","mean":"saying"},
    {"show":"בָּאִים","say":"baw-eem","kind":"real","mean":"coming"},
    {"show":"קוֹרֵא","say":"ko-ray","kind":"real","mean":"reads"},
    {"show":"רִאשׁוֹן","say":"ree-shon","kind":"real","mean":"first"},
    {"show":"מְלָאכָה","say":"m'law-chaw","kind":"real","mean":"work"},
    {"show":"בְּרֵאשִׁית","say":"b'ray-shees","kind":"real","mean":"Bereishis"}
  ]
 },
 "n:ui": {
  ido: [
    {"show":"קָנוּי","say":"kaw-nooy","kind":"real","mean":"bought","parts":["kaw","nooy"],"real":true},
    {"show":"בָּנוּי","say":"baw-nooy","kind":"real","mean":"built","parts":["baw","nooy"],"real":true},
    {"show":"רָאוּי","say":"raw-ooy","kind":"real","mean":"right for it","parts":["raw","ooy"],"real":true}
  ],
  wedo: [
    {"show":"קָנוּ","say":"kaw-noo","kind":"real","mean":"they bought"},
    {"show":"גָּלוּי","say":"gaw-looy","kind":"real","mean":"open"},
    {"show":"לָמוּי","say":"law-mooy","kind":"made"}
  ],
  youdo: [
    {"show":"עָשׂוּי","say":"aw-sooy","kind":"real","mean":"made"},
    {"show":"בָּנוּ","say":"baw-noo","kind":"real","mean":"they built"},
    {"show":"פָּנוּי","say":"paw-nooy","kind":"real","mean":"free"},
    {"show":"רָאוּ","say":"raw-oo","kind":"real","mean":"they saw"},
    {"show":"אָפוּי","say":"aw-fooy","kind":"real","mean":"baked"},
    {"show":"סָדוּי","say":"saw-dooy","kind":"made"},
    {"show":"שָׁרוּ","say":"shaw-roo","kind":"real","mean":"they sang"},
    {"show":"צָפוּי","say":"tzaw-fooy","kind":"real","mean":"expected"}
  ],
  check: [
    {"show":"קָנוּי","say":"kaw-nooy","kind":"real","mean":"bought"},
    {"show":"עָשׂוּ","say":"aw-soo","kind":"real","mean":"they did"},
    {"show":"בָּנוּי","say":"baw-nooy","kind":"real","mean":"built"},
    {"show":"תָּמוּי","say":"taw-mooy","kind":"made"},
    {"show":"קָנוּ","say":"kaw-noo","kind":"real","mean":"they bought"},
    {"show":"רָצוּי","say":"raw-tzooy","kind":"real","mean":"wanted"}
  ],
  check2: [
    {"show":"גָּלוּי","say":"gaw-looy","kind":"real","mean":"open"},
    {"show":"רָאוּ","say":"raw-oo","kind":"real","mean":"they saw"},
    {"show":"חָבוּי","say":"chaw-vooy","kind":"real","mean":"hidden"},
    {"show":"פָּנוּי","say":"paw-nooy","kind":"real","mean":"free"},
    {"show":"בָּנוּ","say":"baw-noo","kind":"real","mean":"they built"},
    {"show":"אָפוּי","say":"aw-fooy","kind":"real","mean":"baked"}
  ]
 },
 "h:mix": {
  ido: [
    {"show":"בָּנַי","say":"baw-nai","kind":"real","mean":"my sons","parts":["baw","nai"],"real":true},
    {"show":"שְׁמָהּ","say":"sh'mawh","kind":"real","mean":"her name","parts":["sh'mawh"],"real":true},
    {"show":"דְּבָרָיו","say":"d'vaw-rawv","kind":"real","mean":"his words","parts":["d'vaw","rawv"],"real":true}
  ],
  wedo: [
    {"show":"גָּלוּי","say":"gaw-looy","kind":"real","mean":"open"},
    {"show":"מָשִׁיחַ","say":"Maw-shee-ach","kind":"real","mean":"Moshiach"},
    {"show":"עֻגָּה","say":"oog-gaw","kind":"real","mean":"a cake"}
  ],
  youdo: [
    {"show":"אָזְנַיִם","say":"oz-na-yim","kind":"real","mean":"ears"},
    {"show":"בָּרוּךְ","say":"baw-rooch","kind":"real","mean":"blessed"},
    {"show":"מִדְבָּר","say":"mid-bawr","kind":"real","mean":"the midbar"},
    {"show":"אַהֲרֹן","say":"A-ha-ron","kind":"real","mean":"Aharon"},
    {"show":"זְמַן","say":"z'man","kind":"real","mean":"time"},
    {"show":"שְׁנַיִם","say":"sh'na-yim","kind":"real","mean":"two"},
    {"show":"לְבָנָה","say":"l'vaw-naw","kind":"real","mean":"the moon"},
    {"show":"בִּימָה","say":"bee-maw","kind":"real","mean":"the bimah"}
  ],
  check: [
    {"show":"חַי","say":"chai","kind":"real","mean":"alive"},
    {"show":"בָּהּ","say":"bawh","kind":"real","mean":"in her"},
    {"show":"עֵינָיו","say":"ay-nawv","kind":"real","mean":"his eyes"},
    {"show":"רָאוּי","say":"raw-ooy","kind":"real","mean":"right for it"},
    {"show":"לוּחַ","say":"loo-ach","kind":"real","mean":"a board"},
    {"show":"עַתָּה","say":"at-taw","kind":"real","mean":"now"}
  ],
  check2: [
    {"show":"קָרְבָּן","say":"kor-bawn","kind":"real","mean":"a korban"},
    {"show":"מֶלֶךְ","say":"me-lech","kind":"real","mean":"a king"},
    {"show":"מִנְיָן","say":"min-yawn","kind":"real","mean":"a minyan"},
    {"show":"אֲרוֹן","say":"a-ron","kind":"real","mean":"an aron"},
    {"show":"תְּפִלָּה","say":"t'fil-law","kind":"real","mean":"tefillah"},
    {"show":"קַיִץ","say":"ka-yitz","kind":"real","mean":"summer"}
  ]
 },
 "n:endpasach": {
  ido: [
    {"show":"שָׂמֵחַ","say":"saw-may-ach","parts":["saw","may","ach"],"mean":"happy","real":true,"kind":"real"},
    {"show":"רוּחַ","say":"roo-ach","parts":["roo","ach"],"mean":"the wind","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"כֹּחַ","say":"ko-ach","kind":"real","mean":"strength"},
    {"show":"יֹחַ","say":"yo-ach","kind":"made"},
    {"show":"שֹׁחַ","say":"sho-ach","kind":"made"}
  ],
  youdo: [
    {"show":"לוּחַ","say":"loo-ach","kind":"real","mean":"a board"},
    {"show":"מֹחַ","say":"mo-ach","kind":"real","mean":"a brain"},
    {"show":"נֹחַ","say":"No-ach","kind":"real","mean":"Noach"},
    {"show":"סוּחַ","say":"soo-ach","kind":"made"},
    {"show":"לֵחַ  כֶּ  דֹּ","say":"lay-ach keh do","kind":"row"},
    {"show":"סֶ  יֵחַ  טַ","say":"seh yay-ach tah","kind":"row"},
    {"show":"סוּחַ  דֶּ  דֹּ","say":"soo-ach deh do","kind":"row"},
    {"show":"סוּחַ  שׁוּ  עֻ","say":"soo-ach shoo oo","kind":"row"}
  ],
  check: [
    {"show":"רוּחַ","say":"roo-ach","kind":"real","mean":"the wind"},
    {"show":"יָרֵחַ","say":"yaw-ray-ach","kind":"real","mean":"the moon"},
    {"show":"מָשִׁיחַ","say":"Maw-shee-ach","kind":"real","mean":"Moshiach"},
    {"show":"יֵחַ","say":"yay-ach","kind":"made"},
    {"show":"פָּתוּחַ","say":"paw-soo-ach","kind":"real","mean":"open"},
    {"show":"שָׁבוּעַ","say":"shaw-voo-a","kind":"real","mean":"a week"}
  ],
  check2: [
    {"show":"שָׂמֵחַ","say":"saw-may-ach","kind":"real","mean":"happy"},
    {"show":"תֹּחַ","say":"to-ach","kind":"made"},
    {"show":"הֵחַ","say":"hay-ach","kind":"made"},
    {"show":"תֵּחַ","say":"tay-ach","kind":"made"},
    {"show":"לֵחַ","say":"lay-ach","kind":"made"},
    {"show":"נוּחַ","say":"noo-ach","kind":"made"}
  ],
 },
 "n:dagesh": {
  ido: [
    {"show":"תַּפּוּחַ","say":"tap-poo-ach","parts":["tap","poo","ach"],"mean":"an apple","real":true,"kind":"real"},
    {"show":"מַצָּה","say":"matz-tzaw","parts":["matz","tzaw"],"mean":"matzah","real":true,"kind":"real"},
    {"show":"שַׁבָּת","say":"shab-baws","parts":["shab","baws"],"mean":"Shabbos","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אַבָּא","say":"ab-baw","kind":"real","mean":"Abba"}
  ],
  youdo: [
    {"show":"אִמָּא","say":"im-maw","kind":"real","mean":"Ima"},
    {"show":"אַתָּה","say":"at-taw","kind":"real","mean":"you"},
    {"show":"חַלָּה","say":"chal-law","kind":"real","mean":"challah"},
    {"show":"חַלּוֹן","say":"chal-lon","kind":"real","mean":"a window"},
    {"show":"כַּדּוּר","say":"kad-door","kind":"real","mean":"a ball"},
    {"show":"כֻּלָּם","say":"kool-lawm","kind":"real","mean":"everyone"},
    {"show":"כִּסֵּא","say":"kis-say","kind":"real","mean":"a chair"},
    {"show":"כִּפָּה","say":"kip-paw","kind":"real","mean":"a yarmulke"}
  ],
  check: [
    {"show":"כִּתָּה","say":"kit-taw","kind":"real","mean":"a class"},
    {"show":"מִטָּה","say":"mit-taw","kind":"real","mean":"a bed"},
    {"show":"מַצָּה","say":"matz-tzaw","kind":"real","mean":"matzah"},
    {"show":"נִסִּים","say":"nis-seem","kind":"real","mean":"miracles"},
    {"show":"סַבָּא","say":"sab-baw","kind":"real","mean":"Zaidy"},
    {"show":"סִדּוּר","say":"sid-door","kind":"real","mean":"a siddur"}
  ],
  check2: [
    {"show":"סֻכָּה","say":"sook-kaw","kind":"real","mean":"a sukkah"},
    {"show":"סֻלָּם","say":"sool-lawm","kind":"real","mean":"a ladder"},
    {"show":"עֻגָּה","say":"oog-gaw","kind":"real","mean":"a cake"},
    {"show":"עַתָּה","say":"at-taw","kind":"real","mean":"now"},
    {"show":"צַדִּיק","say":"tzad-deek","kind":"real","mean":"a tzaddik"},
    {"show":"שַׁבָּת","say":"shab-baws","kind":"real","mean":"Shabbos"}
  ],
 },
 "n:katan": {
  ido: [
    {"show":"חָכְמָה","say":"choch-maw","parts":["choch","maw"],"mean":"wisdom","real":true,"kind":"real"},
    {"show":"כָּל","say":"kol","parts":["kol"],"mean":"all","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"כָּל","say":"kol","kind":"real","mean":"all"},
    {"show":"חָכְמָה","say":"choch-maw","kind":"real","mean":"wisdom"},
    {"show":"כָּל  שָׁם","say":"kol shawm","kind":"row"}
  ],
  youdo: [
    {"show":"קָרְבָּן","say":"kor-bawn","kind":"real","mean":"a korban"},
    {"show":"אָזְנַיִם","say":"oz-na-yim","kind":"real","mean":"ears"},
    {"show":"חָפְשִׁי","say":"chof-shee","kind":"real","mean":"free"},
    {"show":"כָּל  יוֹם","say":"kol yom","kind":"row"},
    {"show":"כָּל  שָׁנָה","say":"kol shaw-naw","kind":"row"},
    {"show":"חָכְמָה  טוֹבָה","say":"choch-maw to-vaw","kind":"row"},
    {"show":"קָרְבָּן  חָדָשׁ","say":"kor-bawn chaw-dawsh","kind":"row"},
    {"show":"שָׁלוֹם  כָּל","say":"shaw-lom kol","kind":"row"}
  ],
  check: [
    {"show":"חָדְשִׁי","say":"chod-shee","kind":"real","mean":"every month"},
    {"show":"כָּל  דָּבָר","say":"kol daw-vawr","kind":"row"},
    {"show":"קָרְבָּן  גָּדוֹל","say":"kor-bawn gaw-dol","kind":"row"},
    {"show":"חָכְמָה  רַבָּה","say":"choch-maw rab-baw","kind":"row"},
    {"show":"אָזְנַיִם  טוֹבוֹת","say":"oz-na-yim to-vos","kind":"row"},
    {"show":"כָּל  אִישׁ","say":"kol eesh","kind":"row"}
  ],
  check2: [
    {"show":"כָּל  מָקוֹם","say":"kol maw-kom","kind":"row"},
    {"show":"חָכְמָה  חֲדָשָׁה","say":"choch-maw cha-daw-shaw","kind":"row"},
    {"show":"קָרְבָּן  שָׁלֵם","say":"kor-bawn shaw-laym","kind":"row"},
    {"show":"חָפְשִׁי  לָלֶכֶת","say":"chof-shee law-le-ches","kind":"row"},
    {"show":"אָזְנַיִם  גְּדוֹלוֹת","say":"oz-na-yim g'do-los","kind":"row"},
    {"show":"חָדְשִׁי  וְשָׁנָה","say":"chod-shee v'shaw-naw","kind":"row"}
  ],
 },
 "check:secrets": {
  wedo: [

  ],
  youdo: [
    {"show":"תַּפּוּחַ","say":"tap-poo-ach","kind":"real","mean":"an apple"},
    {"show":"מַתָּנָה","say":"mat-taw-naw","kind":"real","mean":"a present"},
    {"show":"חֲנֻכָּה","say":"Cha-nook-kaw","kind":"real","mean":"Chanukah"},
    {"show":"תְּפִלָּה","say":"t'fil-law","kind":"real","mean":"tefillah"},
    {"show":"חַלָּה","say":"chal-law","kind":"real","mean":"challah"},
    {"show":"אֱמֶת","say":"e-mes","kind":"real","mean":"truth"},
    {"show":"אַהֲרֹן","say":"A-ha-ron","kind":"real","mean":"Aharon"},
    {"show":"כָּל","say":"kol","kind":"real","mean":"all"},
    {"show":"סַבָּא","say":"sab-baw","kind":"real","mean":"Zaidy"},
    {"show":"נִסִּים","say":"nis-seem","kind":"real","mean":"miracles"}
  ],
  check: [
    {"show":"מֹחַ","say":"mo-ach","kind":"real","mean":"a brain"},
    {"show":"כִּסֵּא","say":"kis-say","kind":"real","mean":"a chair"},
    {"show":"עַתָּה","say":"at-taw","kind":"real","mean":"now"},
    {"show":"אֲשֶׁר","say":"a-sher","kind":"real","mean":"that"},
    {"show":"כַּדּוּר","say":"kad-door","kind":"real","mean":"a ball"},
    {"show":"אֲרוֹן","say":"a-ron","kind":"real","mean":"an aron"}
  ],
  check2: [
    {"show":"לוּחַ","say":"loo-ach","kind":"real","mean":"a board"},
    {"show":"כִּפָּה","say":"kip-paw","kind":"real","mean":"a yarmulke"},
    {"show":"חַלּוֹן","say":"chal-lon","kind":"real","mean":"a window"},
    {"show":"שַׁבָּת","say":"shab-baws","kind":"real","mean":"Shabbos"},
    {"show":"עֲבוֹדָה","say":"a-vo-daw","kind":"real","mean":"work"},
    {"show":"חָכְמָה","say":"choch-maw","kind":"real","mean":"wisdom"}
  ],
 },
 "ph:0": {
  wedo: [
    {"show":"מוֹדֶה אֲנִי","say":"mo-deh a-nee","kind":"part"},
    {"show":"לְפָנֶיךָ","say":"l'faw-ne-chaw","kind":"part"}
  ],
  youdo: [
    {"show":"מוֹדֶה","say":"mo-deh","kind":"part"},
    {"show":"אֲנִי","say":"a-nee","kind":"part"},
    {"show":"לְפָנֶיךָ","say":"l'faw-ne-chaw","kind":"part"},
    {"show":"מוֹדֶה אֲנִי לְפָנֶיךָ","say":"mo-deh a-nee l'faw-ne-chaw","kind":"line","mean":"I thank You"},
    {"show":"שֶׁהֶחֱזַרְתָּ","say":"she-he-che-zar-taw","kind":"part"},
    {"show":"בִּי","say":"bee","kind":"part"},
    {"show":"נִשְׁמָתִי","say":"nish-maw-see","kind":"part"},
    {"show":"שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי","say":"she-he-che-zar-taw bee nish-maw-see","kind":"line","mean":"that You gave my soul back to me"}
  ],
  check: [
    {"show":"מוֹדֶה אֲנִי לְפָנֶיךָ","say":"mo-deh a-nee l'faw-ne-chaw","kind":"line","mean":"I thank You"},
    {"show":"שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי","say":"she-he-che-zar-taw bee nish-maw-see","kind":"line","mean":"that You gave my soul back to me"},
    {"show":"מוֹדֶה","say":"mo-deh","kind":"part"},
    {"show":"אֲנִי","say":"a-nee","kind":"part"},
    {"show":"שֶׁהֶחֱזַרְתָּ","say":"she-he-che-zar-taw","kind":"part"},
    {"show":"בִּי","say":"bee","kind":"part"}
  ],
  check2: [
    {"show":"שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי","say":"she-he-che-zar-taw bee nish-maw-see","kind":"line","mean":"that You gave my soul back to me"},
    {"show":"מוֹדֶה אֲנִי לְפָנֶיךָ","say":"mo-deh a-nee l'faw-ne-chaw","kind":"line","mean":"I thank You"},
    {"show":"אֲנִי","say":"a-nee","kind":"part"},
    {"show":"לְפָנֶיךָ","say":"l'faw-ne-chaw","kind":"part"},
    {"show":"בִּי","say":"bee","kind":"part"},
    {"show":"נִשְׁמָתִי","say":"nish-maw-see","kind":"part"}
  ],
 },
 "ph:1": {
  wedo: [
    {"show":"מֶלֶךְ חַי","say":"me-lech chai","kind":"part"},
    {"show":"וְקַיָּם","say":"v'kai-yawm","kind":"part"}
  ],
  youdo: [
    {"show":"מֶלֶךְ","say":"me-lech","kind":"part"},
    {"show":"חַי","say":"chai","kind":"part"},
    {"show":"וְקַיָּם","say":"v'kai-yawm","kind":"part"},
    {"show":"מֶלֶךְ חַי וְקַיָּם","say":"me-lech chai v'kai-yawm","kind":"line","mean":"King who lives forever"},
    {"show":"בְּחֶמְלָה","say":"b'chem-law","kind":"part"},
    {"show":"רַבָּה","say":"rab-baw","kind":"part"},
    {"show":"אֱמוּנָתֶךָ","say":"e-moo-naw-se-chaw","kind":"part"},
    {"show":"בְּחֶמְלָה רַבָּה אֱמוּנָתֶךָ","say":"b'chem-law rab-baw e-moo-naw-se-chaw","kind":"line","mean":"with mercy; great is Your faithfulness"}
  ],
  check: [
    {"show":"מֶלֶךְ חַי וְקַיָּם","say":"me-lech chai v'kai-yawm","kind":"line","mean":"King who lives forever"},
    {"show":"בְּחֶמְלָה רַבָּה אֱמוּנָתֶךָ","say":"b'chem-law rab-baw e-moo-naw-se-chaw","kind":"line","mean":"with mercy; great is Your faithfulness"},
    {"show":"מֶלֶךְ","say":"me-lech","kind":"part"},
    {"show":"חַי","say":"chai","kind":"part"},
    {"show":"בְּחֶמְלָה","say":"b'chem-law","kind":"part"},
    {"show":"רַבָּה","say":"rab-baw","kind":"part"}
  ],
  check2: [
    {"show":"בְּחֶמְלָה רַבָּה אֱמוּנָתֶךָ","say":"b'chem-law rab-baw e-moo-naw-se-chaw","kind":"line","mean":"with mercy; great is Your faithfulness"},
    {"show":"מֶלֶךְ חַי וְקַיָּם","say":"me-lech chai v'kai-yawm","kind":"line","mean":"King who lives forever"},
    {"show":"חַי","say":"chai","kind":"part"},
    {"show":"וְקַיָּם","say":"v'kai-yawm","kind":"part"},
    {"show":"רַבָּה","say":"rab-baw","kind":"part"},
    {"show":"אֱמוּנָתֶךָ","say":"e-moo-naw-se-chaw","kind":"part"}
  ],
 },
 "ph:2": {
  wedo: [
    {"show":"מַה טֹּבוּ","say":"mah to-voo","kind":"part"},
    {"show":"אֹהָלֶיךָ","say":"o-haw-le-chaw","kind":"part"},
    {"show":"יַעֲקֹב","say":"ya-a-kov","kind":"part"}
  ],
  youdo: [
    {"show":"מַה","say":"mah","kind":"part"},
    {"show":"טֹּבוּ","say":"to-voo","kind":"part"},
    {"show":"אֹהָלֶיךָ","say":"o-haw-le-chaw","kind":"part"},
    {"show":"יַעֲקֹב","say":"ya-a-kov","kind":"part"},
    {"show":"מַה טֹּבוּ אֹהָלֶיךָ יַעֲקֹב","say":"mah to-voo o-haw-le-chaw ya-a-kov","kind":"line","mean":"How good are your tents, Yaakov"},
    {"show":"מִשְׁכְּנֹתֶיךָ","say":"mish-k'no-se-chaw","kind":"part"},
    {"show":"יִשְׂרָאֵל","say":"yis-raw-ayl","kind":"part"},
    {"show":"מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל","say":"mish-k'no-se-chaw yis-raw-ayl","kind":"line","mean":"your homes, Yisrael"}
  ],
  check: [
    {"show":"מַה טֹּבוּ אֹהָלֶיךָ יַעֲקֹב","say":"mah to-voo o-haw-le-chaw ya-a-kov","kind":"line","mean":"How good are your tents, Yaakov"},
    {"show":"מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל","say":"mish-k'no-se-chaw yis-raw-ayl","kind":"line","mean":"your homes, Yisrael"},
    {"show":"מַה","say":"mah","kind":"part"},
    {"show":"טֹּבוּ","say":"to-voo","kind":"part"},
    {"show":"מִשְׁכְּנֹתֶיךָ","say":"mish-k'no-se-chaw","kind":"part"},
    {"show":"יִשְׂרָאֵל","say":"yis-raw-ayl","kind":"part"}
  ],
  check2: [
    {"show":"מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל","say":"mish-k'no-se-chaw yis-raw-ayl","kind":"line","mean":"your homes, Yisrael"},
    {"show":"מַה טֹּבוּ אֹהָלֶיךָ יַעֲקֹב","say":"mah to-voo o-haw-le-chaw ya-a-kov","kind":"line","mean":"How good are your tents, Yaakov"},
    {"show":"אֹהָלֶיךָ","say":"o-haw-le-chaw","kind":"part"},
    {"show":"יַעֲקֹב","say":"ya-a-kov","kind":"part"},
    {"show":"מִשְׁכְּנֹתֶיךָ","say":"mish-k'no-se-chaw","kind":"part"},
    {"show":"יִשְׂרָאֵל","say":"yis-raw-ayl","kind":"part"}
  ],
 },
 "ph:3": {
  wedo: [
    {"show":"תּוֹרָה צִוָּה","say":"to-raw tziv-vaw","kind":"part"},
    {"show":"לָנוּ מֹשֶׁה","say":"law-noo mo-sheh","kind":"part"}
  ],
  youdo: [
    {"show":"תּוֹרָה","say":"to-raw","kind":"part"},
    {"show":"צִוָּה","say":"tziv-vaw","kind":"part"},
    {"show":"לָנוּ","say":"law-noo","kind":"part"},
    {"show":"מֹשֶׁה","say":"mo-sheh","kind":"part"},
    {"show":"תּוֹרָה צִוָּה לָנוּ מֹשֶׁה","say":"to-raw tziv-vaw law-noo mo-sheh","kind":"line","mean":"Moshe commanded us the Torah"},
    {"show":"מוֹרָשָׁה","say":"mo-raw-shaw","kind":"part"},
    {"show":"קְהִלַּת","say":"k'hil-las","kind":"part"},
    {"show":"יַעֲקֹב","say":"ya-a-kov","kind":"part"},
    {"show":"מוֹרָשָׁה קְהִלַּת יַעֲקֹב","say":"mo-raw-shaw k'hil-las ya-a-kov","kind":"line","mean":"an inheritance for Yaakov's people"}
  ],
  check: [
    {"show":"תּוֹרָה צִוָּה לָנוּ מֹשֶׁה","say":"to-raw tziv-vaw law-noo mo-sheh","kind":"line","mean":"Moshe commanded us the Torah"},
    {"show":"מוֹרָשָׁה קְהִלַּת יַעֲקֹב","say":"mo-raw-shaw k'hil-las ya-a-kov","kind":"line","mean":"an inheritance for Yaakov's people"},
    {"show":"תּוֹרָה","say":"to-raw","kind":"part"},
    {"show":"צִוָּה","say":"tziv-vaw","kind":"part"},
    {"show":"מוֹרָשָׁה","say":"mo-raw-shaw","kind":"part"},
    {"show":"קְהִלַּת","say":"k'hil-las","kind":"part"}
  ],
  check2: [
    {"show":"מוֹרָשָׁה קְהִלַּת יַעֲקֹב","say":"mo-raw-shaw k'hil-las ya-a-kov","kind":"line","mean":"an inheritance for Yaakov's people"},
    {"show":"תּוֹרָה צִוָּה לָנוּ מֹשֶׁה","say":"to-raw tziv-vaw law-noo mo-sheh","kind":"line","mean":"Moshe commanded us the Torah"},
    {"show":"לָנוּ","say":"law-noo","kind":"part"},
    {"show":"מֹשֶׁה","say":"mo-sheh","kind":"part"},
    {"show":"קְהִלַּת","say":"k'hil-las","kind":"part"},
    {"show":"יַעֲקֹב","say":"ya-a-kov","kind":"part"}
  ],
 },
 "check:siddur": {
  wedo: [

  ],
  youdo: [
    {"show":"מוֹדֶה אֲנִי לְפָנֶיךָ","say":"mo-deh a-nee l'faw-ne-chaw","kind":"line","mean":"I thank You"},
    {"show":"מֶלֶךְ חַי וְקַיָּם","say":"me-lech chai v'kai-yawm","kind":"line","mean":"King who lives forever"},
    {"show":"מַה טֹּבוּ אֹהָלֶיךָ יַעֲקֹב","say":"mah to-voo o-haw-le-chaw ya-a-kov","kind":"line","mean":"How good are your tents, Yaakov"},
    {"show":"תּוֹרָה צִוָּה לָנוּ מֹשֶׁה","say":"to-raw tziv-vaw law-noo mo-sheh","kind":"line","mean":"Moshe commanded us the Torah"},
    {"show":"שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי","say":"she-he-che-zar-taw bee nish-maw-see","kind":"line","mean":"that You gave my soul back to me"},
    {"show":"בְּחֶמְלָה רַבָּה אֱמוּנָתֶךָ","say":"b'chem-law rab-baw e-moo-naw-se-chaw","kind":"line","mean":"with mercy; great is Your faithfulness"},
    {"show":"מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל","say":"mish-k'no-se-chaw yis-raw-ayl","kind":"line","mean":"your homes, Yisrael"},
    {"show":"מוֹרָשָׁה קְהִלַּת יַעֲקֹב","say":"mo-raw-shaw k'hil-las ya-a-kov","kind":"line","mean":"an inheritance for Yaakov's people"}
  ],
  check: [
    {"show":"מוֹדֶה אֲנִי לְפָנֶיךָ","say":"mo-deh a-nee l'faw-ne-chaw","kind":"line","mean":"I thank You"},
    {"show":"בְּחֶמְלָה רַבָּה אֱמוּנָתֶךָ","say":"b'chem-law rab-baw e-moo-naw-se-chaw","kind":"line","mean":"with mercy; great is Your faithfulness"},
    {"show":"מַה טֹּבוּ אֹהָלֶיךָ יַעֲקֹב","say":"mah to-voo o-haw-le-chaw ya-a-kov","kind":"line","mean":"How good are your tents, Yaakov"},
    {"show":"מוֹרָשָׁה קְהִלַּת יַעֲקֹב","say":"mo-raw-shaw k'hil-las ya-a-kov","kind":"line","mean":"an inheritance for Yaakov's people"}
  ],
  check2: [
    {"show":"שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי","say":"she-he-che-zar-taw bee nish-maw-see","kind":"line","mean":"that You gave my soul back to me"},
    {"show":"מֶלֶךְ חַי וְקַיָּם","say":"me-lech chai v'kai-yawm","kind":"line","mean":"King who lives forever"},
    {"show":"מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל","say":"mish-k'no-se-chaw yis-raw-ayl","kind":"line","mean":"your homes, Yisrael"},
    {"show":"תּוֹרָה צִוָּה לָנוּ מֹשֶׁה","say":"to-raw tziv-vaw law-noo mo-sheh","kind":"line","mean":"Moshe commanded us the Torah"}
  ],
 },
};
/* THE CHUMASH LAND's lists, written ahead (ITEMS 2026-12-17) for SPINE's Chumash land (PROMPT 5b). Keys are the proposed lesson ids
   ('ch:<k>' as keyOf would give a {chumash:k} lesson, and 'check:chumash'). When SPINE adds the land to SEQ, move these into ITEMS
   (or Object.assign(ITEMS, CHUMASH)) and tests/check-items.js checks them as lessons; until then it checks them here. */
const CHUMASH = {
 /* THE CHUMASH LAND (PROMPT seat 5b), written ahead for SPINE: one lesson per day of creation, as the live chumash step
    (brain.js CWORD, PASUK) has them, Bereishis 1:1-19 (1:11-12 and 1:14-19 added 12-18, checked against a second text; rebbe: ITEMS-SPELLED). Every word spelled back
    against the printed pasuk. A part that starts with a soft ב כ פ ת keeps the word before it (הָיְתָה תֹהוּ), as the page has it. */
 "ch:0": {
  wedo: [
    {"show":"בְּרֵאשִׁית בָּרָא אֱלֹקִים","say":"b'ray-shees baw-raw e-lo-keem","kind":"part"},
    {"show":"אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ","say":"ays hash-shaw-ma-yim v'ays haw-aw-retz","kind":"part"}
  ],
  youdo: [
    {"show":"בְּרֵאשִׁית","say":"b'ray-shees","kind":"part"},
    {"show":"בָּרָא","say":"baw-raw","kind":"part"},
    {"show":"אֱלֹקִים","say":"e-lo-keem","kind":"part"},
    {"show":"הַשָּׁמַיִם","say":"hash-shaw-ma-yim","kind":"part"},
    {"show":"וְאֵת הָאָרֶץ","say":"v'ays haw-aw-retz","kind":"part"},
    {"show":"בְּרֵאשִׁית בָּרָא אֱלֹקִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ","say":"b'ray-shees baw-raw e-lo-keem ays hash-shaw-ma-yim v'ays haw-aw-retz","kind":"line","mean":"Bereishis 1:1"},
    {"show":"וְהָאָרֶץ","say":"v'haw-aw-retz","kind":"part"},
    {"show":"הָיְתָה תֹהוּ","say":"haw-y'saw so-hoo","kind":"part"},
    {"show":"וָבֹהוּ","say":"vaw-vo-hoo","kind":"part"},
    {"show":"וְחֹשֶׁךְ","say":"v'cho-shech","kind":"part"},
    {"show":"עַל־פְּנֵי תְהוֹם","say":"al-p'nay s'hom","kind":"part"},
    {"show":"וְרוּחַ אֱלֹקִים","say":"v'roo-ach e-lo-keem","kind":"part"},
    {"show":"מְרַחֶפֶת","say":"m'ra-che-fes","kind":"part"},
    {"show":"עַל־פְּנֵי הַמָּיִם","say":"al-p'nay ham-maw-yim","kind":"part"},
    {"show":"וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹקִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם","say":"v'haw-aw-retz haw-y'saw so-hoo vaw-vo-hoo v'cho-shech al-p'nay s'hom v'roo-ach e-lo-keem m'ra-che-fes al-p'nay ham-maw-yim","kind":"line","mean":"Bereishis 1:2"}
  ],
  check: [
    {"show":"בְּרֵאשִׁית בָּרָא אֱלֹקִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ","say":"b'ray-shees baw-raw e-lo-keem ays hash-shaw-ma-yim v'ays haw-aw-retz","kind":"line","mean":"Bereishis 1:1"},
    {"show":"וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹקִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם","say":"v'haw-aw-retz haw-y'saw so-hoo vaw-vo-hoo v'cho-shech al-p'nay s'hom v'roo-ach e-lo-keem m'ra-che-fes al-p'nay ham-maw-yim","kind":"line","mean":"Bereishis 1:2"},
    {"show":"בְּרֵאשִׁית","say":"b'ray-shees","kind":"part"},
    {"show":"וָבֹהוּ","say":"vaw-vo-hoo","kind":"part"},
    {"show":"מְרַחֶפֶת","say":"m'ra-che-fes","kind":"part"},
    {"show":"עַל־פְּנֵי תְהוֹם","say":"al-p'nay s'hom","kind":"part"}
  ],
  check2: [
    {"show":"וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹקִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם","say":"v'haw-aw-retz haw-y'saw so-hoo vaw-vo-hoo v'cho-shech al-p'nay s'hom v'roo-ach e-lo-keem m'ra-che-fes al-p'nay ham-maw-yim","kind":"line","mean":"Bereishis 1:2"},
    {"show":"בְּרֵאשִׁית בָּרָא אֱלֹקִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ","say":"b'ray-shees baw-raw e-lo-keem ays hash-shaw-ma-yim v'ays haw-aw-retz","kind":"line","mean":"Bereishis 1:1"},
    {"show":"הַשָּׁמַיִם","say":"hash-shaw-ma-yim","kind":"part"},
    {"show":"וְחֹשֶׁךְ","say":"v'cho-shech","kind":"part"},
    {"show":"וְרוּחַ אֱלֹקִים","say":"v'roo-ach e-lo-keem","kind":"part"},
    {"show":"הָיְתָה תֹהוּ","say":"haw-y'saw so-hoo","kind":"part"}
  ],
 },
 "ch:1": {
  wedo: [
    {"show":"וַיֹּאמֶר אֱלֹקִים","say":"vai-yo-mer e-lo-keem","kind":"part"},
    {"show":"יְהִי אוֹר וַיְהִי־אוֹר","say":"y'hee or vai-hee-or","kind":"part"}
  ],
  youdo: [
    {"show":"וַיֹּאמֶר","say":"vai-yo-mer","kind":"part"},
    {"show":"יְהִי אוֹר","say":"y'hee or","kind":"part"},
    {"show":"וַיְהִי־אוֹר","say":"vai-hee-or","kind":"part"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי אוֹר וַיְהִי־אוֹר","say":"vai-yo-mer e-lo-keem y'hee or vai-hee-or","kind":"line","mean":"Bereishis 1:3"},
    {"show":"וַיַּרְא","say":"vai-yar","kind":"part"},
    {"show":"אֶת־הָאוֹר","say":"es-haw-or","kind":"part"},
    {"show":"כִּי־טוֹב","say":"kee-tov","kind":"part"},
    {"show":"וַיַּבְדֵּל","say":"vai-yav-dayl","kind":"part"},
    {"show":"וּבֵין הַחֹשֶׁךְ","say":"oo-vayn ha-cho-shech","kind":"part"},
    {"show":"וַיַּרְא אֱלֹקִים אֶת־הָאוֹר כִּי־טוֹב וַיַּבְדֵּל אֱלֹקִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ","say":"vai-yar e-lo-keem es-haw-or kee-tov vai-yav-dayl e-lo-keem bayn haw-or oo-vayn ha-cho-shech","kind":"line","mean":"Bereishis 1:4"},
    {"show":"וַיִּקְרָא","say":"vai-yik-raw","kind":"part"},
    {"show":"לָאוֹר יוֹם","say":"law-or yom","kind":"part"},
    {"show":"וְלַחֹשֶׁךְ","say":"v'la-cho-shech","kind":"part"},
    {"show":"קָרָא לָיְלָה","say":"kaw-raw law-y'law","kind":"part"},
    {"show":"וַיְהִי־עֶרֶב","say":"vai-hee-e-rev","kind":"part"},
    {"show":"וַיְהִי־בֹקֶר","say":"vai-hee-vo-ker","kind":"part"},
    {"show":"יוֹם אֶחָד","say":"yom e-chawd","kind":"part"},
    {"show":"וַיִּקְרָא אֱלֹקִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד","say":"vai-yik-raw e-lo-keem law-or yom v'la-cho-shech kaw-raw law-y'law vai-hee-e-rev vai-hee-vo-ker yom e-chawd","kind":"line","mean":"Bereishis 1:5"}
  ],
  check: [
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי אוֹר וַיְהִי־אוֹר","say":"vai-yo-mer e-lo-keem y'hee or vai-hee-or","kind":"line","mean":"Bereishis 1:3"},
    {"show":"וַיַּרְא אֱלֹקִים אֶת־הָאוֹר כִּי־טוֹב וַיַּבְדֵּל אֱלֹקִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ","say":"vai-yar e-lo-keem es-haw-or kee-tov vai-yav-dayl e-lo-keem bayn haw-or oo-vayn ha-cho-shech","kind":"line","mean":"Bereishis 1:4"},
    {"show":"וַיִּקְרָא אֱלֹקִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד","say":"vai-yik-raw e-lo-keem law-or yom v'la-cho-shech kaw-raw law-y'law vai-hee-e-rev vai-hee-vo-ker yom e-chawd","kind":"line","mean":"Bereishis 1:5"},
    {"show":"וַיַּבְדֵּל","say":"vai-yav-dayl","kind":"part"},
    {"show":"וַיְהִי־בֹקֶר","say":"vai-hee-vo-ker","kind":"part"},
    {"show":"וְלַחֹשֶׁךְ","say":"v'la-cho-shech","kind":"part"}
  ],
  check2: [
    {"show":"וַיִּקְרָא אֱלֹקִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד","say":"vai-yik-raw e-lo-keem law-or yom v'la-cho-shech kaw-raw law-y'law vai-hee-e-rev vai-hee-vo-ker yom e-chawd","kind":"line","mean":"Bereishis 1:5"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי אוֹר וַיְהִי־אוֹר","say":"vai-yo-mer e-lo-keem y'hee or vai-hee-or","kind":"line","mean":"Bereishis 1:3"},
    {"show":"וַיַּרְא אֱלֹקִים אֶת־הָאוֹר כִּי־טוֹב וַיַּבְדֵּל אֱלֹקִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ","say":"vai-yar e-lo-keem es-haw-or kee-tov vai-yav-dayl e-lo-keem bayn haw-or oo-vayn ha-cho-shech","kind":"line","mean":"Bereishis 1:4"},
    {"show":"וַיִּקְרָא","say":"vai-yik-raw","kind":"part"},
    {"show":"כִּי־טוֹב","say":"kee-tov","kind":"part"},
    {"show":"קָרָא לָיְלָה","say":"kaw-raw law-y'law","kind":"part"}
  ],
 },
 "ch:2": {
  wedo: [
    {"show":"יְהִי רָקִיעַ","say":"y'hee raw-kee-a","kind":"part"},
    {"show":"בְּתוֹךְ הַמָּיִם","say":"b'soch ham-maw-yim","kind":"part"}
  ],
  youdo: [
    {"show":"רָקִיעַ","say":"raw-kee-a","kind":"part"},
    {"show":"בְּתוֹךְ","say":"b'soch","kind":"part"},
    {"show":"וִיהִי","say":"vee-hee","kind":"part"},
    {"show":"מַבְדִּיל","say":"mav-deel","kind":"part"},
    {"show":"בֵּין מַיִם לָמָיִם","say":"bayn ma-yim law-maw-yim","kind":"part"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי רָקִיעַ בְּתוֹךְ הַמָּיִם וִיהִי מַבְדִּיל בֵּין מַיִם לָמָיִם","say":"vai-yo-mer e-lo-keem y'hee raw-kee-a b'soch ham-maw-yim vee-hee mav-deel bayn ma-yim law-maw-yim","kind":"line","mean":"Bereishis 1:6"},
    {"show":"וַיַּעַשׂ","say":"vai-ya-as","kind":"part"},
    {"show":"אֶת־הָרָקִיעַ","say":"es-haw-raw-kee-a","kind":"part"},
    {"show":"אֲשֶׁר","say":"a-sher","kind":"part"},
    {"show":"מִתַּחַת","say":"mit-ta-chas","kind":"part"},
    {"show":"לָרָקִיעַ","say":"law-raw-kee-a","kind":"part"},
    {"show":"מֵעַל","say":"may-al","kind":"part"},
    {"show":"וַיְהִי־כֵן","say":"vai-hee-chayn","kind":"part"},
    {"show":"וַיַּעַשׂ אֱלֹקִים אֶת־הָרָקִיעַ וַיַּבְדֵּל בֵּין הַמַּיִם אֲשֶׁר מִתַּחַת לָרָקִיעַ וּבֵין הַמַּיִם אֲשֶׁר מֵעַל לָרָקִיעַ וַיְהִי־כֵן","say":"vai-ya-as e-lo-keem es-haw-raw-kee-a vai-yav-dayl bayn ham-ma-yim a-sher mit-ta-chas law-raw-kee-a oo-vayn ham-ma-yim a-sher may-al law-raw-kee-a vai-hee-chayn","kind":"line","mean":"Bereishis 1:7"},
    {"show":"שָׁמָיִם","say":"shaw-maw-yim","kind":"part"},
    {"show":"יוֹם שֵׁנִי","say":"yom shay-nee","kind":"part"},
    {"show":"וַיִּקְרָא אֱלֹקִים לָרָקִיעַ שָׁמָיִם וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי","say":"vai-yik-raw e-lo-keem law-raw-kee-a shaw-maw-yim vai-hee-e-rev vai-hee-vo-ker yom shay-nee","kind":"line","mean":"Bereishis 1:8"}
  ],
  check: [
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי רָקִיעַ בְּתוֹךְ הַמָּיִם וִיהִי מַבְדִּיל בֵּין מַיִם לָמָיִם","say":"vai-yo-mer e-lo-keem y'hee raw-kee-a b'soch ham-maw-yim vee-hee mav-deel bayn ma-yim law-maw-yim","kind":"line","mean":"Bereishis 1:6"},
    {"show":"וַיַּעַשׂ אֱלֹקִים אֶת־הָרָקִיעַ וַיַּבְדֵּל בֵּין הַמַּיִם אֲשֶׁר מִתַּחַת לָרָקִיעַ וּבֵין הַמַּיִם אֲשֶׁר מֵעַל לָרָקִיעַ וַיְהִי־כֵן","say":"vai-ya-as e-lo-keem es-haw-raw-kee-a vai-yav-dayl bayn ham-ma-yim a-sher mit-ta-chas law-raw-kee-a oo-vayn ham-ma-yim a-sher may-al law-raw-kee-a vai-hee-chayn","kind":"line","mean":"Bereishis 1:7"},
    {"show":"וַיִּקְרָא אֱלֹקִים לָרָקִיעַ שָׁמָיִם וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי","say":"vai-yik-raw e-lo-keem law-raw-kee-a shaw-maw-yim vai-hee-e-rev vai-hee-vo-ker yom shay-nee","kind":"line","mean":"Bereishis 1:8"},
    {"show":"מַבְדִּיל","say":"mav-deel","kind":"part"},
    {"show":"מִתַּחַת","say":"mit-ta-chas","kind":"part"},
    {"show":"יוֹם שֵׁנִי","say":"yom shay-nee","kind":"part"}
  ],
  check2: [
    {"show":"וַיִּקְרָא אֱלֹקִים לָרָקִיעַ שָׁמָיִם וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי","say":"vai-yik-raw e-lo-keem law-raw-kee-a shaw-maw-yim vai-hee-e-rev vai-hee-vo-ker yom shay-nee","kind":"line","mean":"Bereishis 1:8"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי רָקִיעַ בְּתוֹךְ הַמָּיִם וִיהִי מַבְדִּיל בֵּין מַיִם לָמָיִם","say":"vai-yo-mer e-lo-keem y'hee raw-kee-a b'soch ham-maw-yim vee-hee mav-deel bayn ma-yim law-maw-yim","kind":"line","mean":"Bereishis 1:6"},
    {"show":"וַיַּעַשׂ אֱלֹקִים אֶת־הָרָקִיעַ וַיַּבְדֵּל בֵּין הַמַּיִם אֲשֶׁר מִתַּחַת לָרָקִיעַ וּבֵין הַמַּיִם אֲשֶׁר מֵעַל לָרָקִיעַ וַיְהִי־כֵן","say":"vai-ya-as e-lo-keem es-haw-raw-kee-a vai-yav-dayl bayn ham-ma-yim a-sher mit-ta-chas law-raw-kee-a oo-vayn ham-ma-yim a-sher may-al law-raw-kee-a vai-hee-chayn","kind":"line","mean":"Bereishis 1:7"},
    {"show":"וַיַּעַשׂ","say":"vai-ya-as","kind":"part"},
    {"show":"מֵעַל","say":"may-al","kind":"part"},
    {"show":"לָרָקִיעַ","say":"law-raw-kee-a","kind":"part"}
  ],
 },
 "ch:3": {
  wedo: [
    {"show":"יִקָּווּ הַמַּיִם","say":"yik-kaw-voo ham-ma-yim","kind":"part"},
    {"show":"אֶל־מָקוֹם אֶחָד","say":"el-maw-kom e-chawd","kind":"part"}
  ],
  youdo: [
    {"show":"יִקָּווּ","say":"yik-kaw-voo","kind":"part"},
    {"show":"הַמַּיִם","say":"ham-ma-yim","kind":"part"},
    {"show":"אֶל־מָקוֹם","say":"el-maw-kom","kind":"part"},
    {"show":"וְתֵרָאֶה","say":"v'say-raw-eh","kind":"part"},
    {"show":"הַיַּבָּשָׁה","say":"hai-yab-baw-shaw","kind":"part"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יִקָּווּ הַמַּיִם מִתַּחַת הַשָּׁמַיִם אֶל־מָקוֹם אֶחָד וְתֵרָאֶה הַיַּבָּשָׁה וַיְהִי־כֵן","say":"vai-yo-mer e-lo-keem yik-kaw-voo ham-ma-yim mit-ta-chas hash-shaw-ma-yim el-maw-kom e-chawd v'say-raw-eh hai-yab-baw-shaw vai-hee-chayn","kind":"line","mean":"Bereishis 1:9"},
    {"show":"לַיַּבָּשָׁה","say":"lai-yab-baw-shaw","kind":"part"},
    {"show":"אֶרֶץ","say":"e-retz","kind":"part"},
    {"show":"וּלְמִקְוֵה","say":"oo-l'mik-vay","kind":"part"},
    {"show":"יַמִּים","say":"yam-meem","kind":"part"},
    {"show":"וַיִּקְרָא אֱלֹקִים לַיַּבָּשָׁה אֶרֶץ וּלְמִקְוֵה הַמַּיִם קָרָא יַמִּים וַיַּרְא אֱלֹקִים כִּי־טוֹב","say":"vai-yik-raw e-lo-keem lai-yab-baw-shaw e-retz oo-l'mik-vay ham-ma-yim kaw-raw yam-meem vai-yar e-lo-keem kee-tov","kind":"line","mean":"Bereishis 1:10"},
    {"show":"יוֹם שְׁלִישִׁי","say":"yom sh'lee-shee","kind":"part"},
    {"show":"וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי","say":"vai-hee-e-rev vai-hee-vo-ker yom sh'lee-shee","kind":"line","mean":"Bereishis 1:13"}
  ],
  check: [
    {"show":"וַיֹּאמֶר אֱלֹקִים יִקָּווּ הַמַּיִם מִתַּחַת הַשָּׁמַיִם אֶל־מָקוֹם אֶחָד וְתֵרָאֶה הַיַּבָּשָׁה וַיְהִי־כֵן","say":"vai-yo-mer e-lo-keem yik-kaw-voo ham-ma-yim mit-ta-chas hash-shaw-ma-yim el-maw-kom e-chawd v'say-raw-eh hai-yab-baw-shaw vai-hee-chayn","kind":"line","mean":"Bereishis 1:9"},
    {"show":"וַיִּקְרָא אֱלֹקִים לַיַּבָּשָׁה אֶרֶץ וּלְמִקְוֵה הַמַּיִם קָרָא יַמִּים וַיַּרְא אֱלֹקִים כִּי־טוֹב","say":"vai-yik-raw e-lo-keem lai-yab-baw-shaw e-retz oo-l'mik-vay ham-ma-yim kaw-raw yam-meem vai-yar e-lo-keem kee-tov","kind":"line","mean":"Bereishis 1:10"},
    {"show":"וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי","say":"vai-hee-e-rev vai-hee-vo-ker yom sh'lee-shee","kind":"line","mean":"Bereishis 1:13"},
    {"show":"יִקָּווּ","say":"yik-kaw-voo","kind":"part"},
    {"show":"וְתֵרָאֶה","say":"v'say-raw-eh","kind":"part"},
    {"show":"וּלְמִקְוֵה","say":"oo-l'mik-vay","kind":"part"}
  ],
  check2: [
    {"show":"וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי","say":"vai-hee-e-rev vai-hee-vo-ker yom sh'lee-shee","kind":"line","mean":"Bereishis 1:13"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יִקָּווּ הַמַּיִם מִתַּחַת הַשָּׁמַיִם אֶל־מָקוֹם אֶחָד וְתֵרָאֶה הַיַּבָּשָׁה וַיְהִי־כֵן","say":"vai-yo-mer e-lo-keem yik-kaw-voo ham-ma-yim mit-ta-chas hash-shaw-ma-yim el-maw-kom e-chawd v'say-raw-eh hai-yab-baw-shaw vai-hee-chayn","kind":"line","mean":"Bereishis 1:9"},
    {"show":"וַיִּקְרָא אֱלֹקִים לַיַּבָּשָׁה אֶרֶץ וּלְמִקְוֵה הַמַּיִם קָרָא יַמִּים וַיַּרְא אֱלֹקִים כִּי־טוֹב","say":"vai-yik-raw e-lo-keem lai-yab-baw-shaw e-retz oo-l'mik-vay ham-ma-yim kaw-raw yam-meem vai-yar e-lo-keem kee-tov","kind":"line","mean":"Bereishis 1:10"},
    {"show":"הַיַּבָּשָׁה","say":"hai-yab-baw-shaw","kind":"part"},
    {"show":"יַמִּים","say":"yam-meem","kind":"part"},
    {"show":"יוֹם שְׁלִישִׁי","say":"yom sh'lee-shee","kind":"part"}
  ],
 },
 "check:chumash": {
  wedo: [

  ],
  youdo: [
    {"show":"בְּרֵאשִׁית בָּרָא אֱלֹקִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ","say":"b'ray-shees baw-raw e-lo-keem ays hash-shaw-ma-yim v'ays haw-aw-retz","kind":"line","mean":"Bereishis 1:1"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי אוֹר וַיְהִי־אוֹר","say":"vai-yo-mer e-lo-keem y'hee or vai-hee-or","kind":"line","mean":"Bereishis 1:3"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי רָקִיעַ בְּתוֹךְ הַמָּיִם וִיהִי מַבְדִּיל בֵּין מַיִם לָמָיִם","say":"vai-yo-mer e-lo-keem y'hee raw-kee-a b'soch ham-maw-yim vee-hee mav-deel bayn ma-yim law-maw-yim","kind":"line","mean":"Bereishis 1:6"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יִקָּווּ הַמַּיִם מִתַּחַת הַשָּׁמַיִם אֶל־מָקוֹם אֶחָד וְתֵרָאֶה הַיַּבָּשָׁה וַיְהִי־כֵן","say":"vai-yo-mer e-lo-keem yik-kaw-voo ham-ma-yim mit-ta-chas hash-shaw-ma-yim el-maw-kom e-chawd v'say-raw-eh hai-yab-baw-shaw vai-hee-chayn","kind":"line","mean":"Bereishis 1:9"},
    {"show":"וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹקִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם","say":"v'haw-aw-retz haw-y'saw so-hoo vaw-vo-hoo v'cho-shech al-p'nay s'hom v'roo-ach e-lo-keem m'ra-che-fes al-p'nay ham-maw-yim","kind":"line","mean":"Bereishis 1:2"},
    {"show":"וַיִּקְרָא אֱלֹקִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד","say":"vai-yik-raw e-lo-keem law-or yom v'la-cho-shech kaw-raw law-y'law vai-hee-e-rev vai-hee-vo-ker yom e-chawd","kind":"line","mean":"Bereishis 1:5"},
    {"show":"וַיִּקְרָא אֱלֹקִים לָרָקִיעַ שָׁמָיִם וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי","say":"vai-yik-raw e-lo-keem law-raw-kee-a shaw-maw-yim vai-hee-e-rev vai-hee-vo-ker yom shay-nee","kind":"line","mean":"Bereishis 1:8"},
    {"show":"וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי","say":"vai-hee-e-rev vai-hee-vo-ker yom sh'lee-shee","kind":"line","mean":"Bereishis 1:13"}
  ],
  check: [
    {"show":"בְּרֵאשִׁית בָּרָא אֱלֹקִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ","say":"b'ray-shees baw-raw e-lo-keem ays hash-shaw-ma-yim v'ays haw-aw-retz","kind":"line","mean":"Bereishis 1:1"},
    {"show":"וַיַּרְא אֱלֹקִים אֶת־הָאוֹר כִּי־טוֹב וַיַּבְדֵּל אֱלֹקִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ","say":"vai-yar e-lo-keem es-haw-or kee-tov vai-yav-dayl e-lo-keem bayn haw-or oo-vayn ha-cho-shech","kind":"line","mean":"Bereishis 1:4"},
    {"show":"וַיַּעַשׂ אֱלֹקִים אֶת־הָרָקִיעַ וַיַּבְדֵּל בֵּין הַמַּיִם אֲשֶׁר מִתַּחַת לָרָקִיעַ וּבֵין הַמַּיִם אֲשֶׁר מֵעַל לָרָקִיעַ וַיְהִי־כֵן","say":"vai-ya-as e-lo-keem es-haw-raw-kee-a vai-yav-dayl bayn ham-ma-yim a-sher mit-ta-chas law-raw-kee-a oo-vayn ham-ma-yim a-sher may-al law-raw-kee-a vai-hee-chayn","kind":"line","mean":"Bereishis 1:7"},
    {"show":"וַיִּקְרָא אֱלֹקִים לַיַּבָּשָׁה אֶרֶץ וּלְמִקְוֵה הַמַּיִם קָרָא יַמִּים וַיַּרְא אֱלֹקִים כִּי־טוֹב","say":"vai-yik-raw e-lo-keem lai-yab-baw-shaw e-retz oo-l'mik-vay ham-ma-yim kaw-raw yam-meem vai-yar e-lo-keem kee-tov","kind":"line","mean":"Bereishis 1:10"}
  ],
  check2: [
    {"show":"וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹקִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם","say":"v'haw-aw-retz haw-y'saw so-hoo vaw-vo-hoo v'cho-shech al-p'nay s'hom v'roo-ach e-lo-keem m'ra-che-fes al-p'nay ham-maw-yim","kind":"line","mean":"Bereishis 1:2"},
    {"show":"וַיִּקְרָא אֱלֹקִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד","say":"vai-yik-raw e-lo-keem law-or yom v'la-cho-shech kaw-raw law-y'law vai-hee-e-rev vai-hee-vo-ker yom e-chawd","kind":"line","mean":"Bereishis 1:5"},
    {"show":"וַיִּקְרָא אֱלֹקִים לָרָקִיעַ שָׁמָיִם וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי","say":"vai-yik-raw e-lo-keem law-raw-kee-a shaw-maw-yim vai-hee-e-rev vai-hee-vo-ker yom shay-nee","kind":"line","mean":"Bereishis 1:8"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יִקָּווּ הַמַּיִם מִתַּחַת הַשָּׁמַיִם אֶל־מָקוֹם אֶחָד וְתֵרָאֶה הַיַּבָּשָׁה וַיְהִי־כֵן","say":"vai-yo-mer e-lo-keem yik-kaw-voo ham-ma-yim mit-ta-chas hash-shaw-ma-yim el-maw-kom e-chawd v'say-raw-eh hai-yab-baw-shaw vai-hee-chayn","kind":"line","mean":"Bereishis 1:9"}
  ],
 },
};
/* THE NEXT CHUMASH LESSONS, ready but not on the road (12-18): kept apart so ITEMS only holds lessons the course has.
   check-reader2.js, sim-system.js (exact runs of brain.js PASUK) and spell-items.js (the rebbe's list) check them like the rest. */
const CHUMASH_NEXT = {
 /* READY, NOT ON THE ROAD YET (12-18; course.js land 9 says how to add them): 1:11-12 and 1:14-19, every word checked mark by mark against
    a second text (the Leningrad Codex). ch:4 repeats 1:13 so the days come in the Torah's order once ch:3 is [9,10]. */
 "ch:4": {
  wedo: [
    {"show":"תַּדְשֵׁא הָאָרֶץ","say":"tad-shay haw-aw-retz","kind":"part"},
    {"show":"עֵץ פְּרִי","say":"aytz p'ree","kind":"part"}
  ],
  youdo: [
    {"show":"תַּדְשֵׁא","say":"tad-shay","kind":"part"},
    {"show":"דֶּשֶׁא","say":"de-sheh","kind":"part"},
    {"show":"עֵשֶׂב","say":"ay-sev","kind":"part"},
    {"show":"מַזְרִיעַ זֶרַע","say":"maz-ree-a ze-ra","kind":"part"},
    {"show":"עֵץ פְּרִי","say":"aytz p'ree","kind":"part"},
    {"show":"עֹשֶׂה פְּרִי","say":"o-seh p'ree","kind":"part"},
    {"show":"לְמִינוֹ","say":"l'mee-no","kind":"part"},
    {"show":"זַרְעוֹ־בוֹ","say":"zar-o-vo","kind":"part"},
    {"show":"וַיֹּאמֶר אֱלֹקִים תַּדְשֵׁא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע עֵץ פְּרִי עֹשֶׂה פְּרִי לְמִינוֹ אֲשֶׁר זַרְעוֹ־בוֹ עַל־הָאָרֶץ וַיְהִי־כֵן","say":"vai-yo-mer e-lo-keem tad-shay haw-aw-retz de-sheh ay-sev maz-ree-a ze-ra aytz p'ree o-seh p'ree l'mee-no a-sher zar-o-vo al-haw-aw-retz vai-hee-chayn","kind":"line","mean":"Bereishis 1:11"},
    {"show":"וַתּוֹצֵא הָאָרֶץ","say":"vat-to-tzay haw-aw-retz","kind":"part"},
    {"show":"לְמִינֵהוּ","say":"l'mee-nay-hoo","kind":"part"},
    {"show":"וְעֵץ עֹשֶׂה־פְּרִי","say":"v'aytz o-seh-p'ree","kind":"part"},
    {"show":"וַתּוֹצֵא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע לְמִינֵהוּ וְעֵץ עֹשֶׂה־פְּרִי אֲשֶׁר זַרְעוֹ־בוֹ לְמִינֵהוּ וַיַּרְא אֱלֹקִים כִּי־טוֹב","say":"vat-to-tzay haw-aw-retz de-sheh ay-sev maz-ree-a ze-ra l'mee-nay-hoo v'aytz o-seh-p'ree a-sher zar-o-vo l'mee-nay-hoo vai-yar e-lo-keem kee-tov","kind":"line","mean":"Bereishis 1:12"},
    {"show":"יוֹם שְׁלִישִׁי","say":"yom sh'lee-shee","kind":"part"},
    {"show":"וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי","say":"vai-hee-e-rev vai-hee-vo-ker yom sh'lee-shee","kind":"line","mean":"Bereishis 1:13"}
  ],
  check: [
    {"show":"וַיֹּאמֶר אֱלֹקִים תַּדְשֵׁא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע עֵץ פְּרִי עֹשֶׂה פְּרִי לְמִינוֹ אֲשֶׁר זַרְעוֹ־בוֹ עַל־הָאָרֶץ וַיְהִי־כֵן","say":"vai-yo-mer e-lo-keem tad-shay haw-aw-retz de-sheh ay-sev maz-ree-a ze-ra aytz p'ree o-seh p'ree l'mee-no a-sher zar-o-vo al-haw-aw-retz vai-hee-chayn","kind":"line","mean":"Bereishis 1:11"},
    {"show":"וַתּוֹצֵא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע לְמִינֵהוּ וְעֵץ עֹשֶׂה־פְּרִי אֲשֶׁר זַרְעוֹ־בוֹ לְמִינֵהוּ וַיַּרְא אֱלֹקִים כִּי־טוֹב","say":"vat-to-tzay haw-aw-retz de-sheh ay-sev maz-ree-a ze-ra l'mee-nay-hoo v'aytz o-seh-p'ree a-sher zar-o-vo l'mee-nay-hoo vai-yar e-lo-keem kee-tov","kind":"line","mean":"Bereishis 1:12"},
    {"show":"וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי","say":"vai-hee-e-rev vai-hee-vo-ker yom sh'lee-shee","kind":"line","mean":"Bereishis 1:13"},
    {"show":"תַּדְשֵׁא","say":"tad-shay","kind":"part"},
    {"show":"מַזְרִיעַ","say":"maz-ree-a","kind":"part"},
    {"show":"וַתּוֹצֵא","say":"vat-to-tzay","kind":"part"}
  ],
  check2: [
    {"show":"וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי","say":"vai-hee-e-rev vai-hee-vo-ker yom sh'lee-shee","kind":"line","mean":"Bereishis 1:13"},
    {"show":"וַתּוֹצֵא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע לְמִינֵהוּ וְעֵץ עֹשֶׂה־פְּרִי אֲשֶׁר זַרְעוֹ־בוֹ לְמִינֵהוּ וַיַּרְא אֱלֹקִים כִּי־טוֹב","say":"vat-to-tzay haw-aw-retz de-sheh ay-sev maz-ree-a ze-ra l'mee-nay-hoo v'aytz o-seh-p'ree a-sher zar-o-vo l'mee-nay-hoo vai-yar e-lo-keem kee-tov","kind":"line","mean":"Bereishis 1:12"},
    {"show":"וַיֹּאמֶר אֱלֹקִים תַּדְשֵׁא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע עֵץ פְּרִי עֹשֶׂה פְּרִי לְמִינוֹ אֲשֶׁר זַרְעוֹ־בוֹ עַל־הָאָרֶץ וַיְהִי־כֵן","say":"vai-yo-mer e-lo-keem tad-shay haw-aw-retz de-sheh ay-sev maz-ree-a ze-ra aytz p'ree o-seh p'ree l'mee-no a-sher zar-o-vo al-haw-aw-retz vai-hee-chayn","kind":"line","mean":"Bereishis 1:11"},
    {"show":"דֶּשֶׁא עֵשֶׂב","say":"de-sheh ay-sev","kind":"part"},
    {"show":"אֲשֶׁר זַרְעוֹ־בוֹ","say":"a-sher zar-o-vo","kind":"part"},
    {"show":"לְמִינֵהוּ","say":"l'mee-nay-hoo","kind":"part"}
  ],
 },
 "ch:5": {
  wedo: [
    {"show":"יְהִי מְאֹרֹת","say":"y'hee m'o-ros","kind":"part"},
    {"show":"בִּרְקִיעַ הַשָּׁמַיִם","say":"bir-kee-a hash-shaw-ma-yim","kind":"part"}
  ],
  youdo: [
    {"show":"מְאֹרֹת","say":"m'o-ros","kind":"part"},
    {"show":"בִּרְקִיעַ","say":"bir-kee-a","kind":"part"},
    {"show":"לְהַבְדִּיל","say":"l'hav-deel","kind":"part"},
    {"show":"וּבֵין הַלָּיְלָה","say":"oo-vayn hal-law-y'law","kind":"part"},
    {"show":"לְאֹתֹת","say":"l'o-sos","kind":"part"},
    {"show":"וּלְמוֹעֲדִים","say":"oo-l'mo-a-deem","kind":"part"},
    {"show":"וּלְיָמִים וְשָׁנִים","say":"oo-l'yaw-meem v'shaw-neem","kind":"part"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי מְאֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהַבְדִּיל בֵּין הַיּוֹם וּבֵין הַלָּיְלָה וְהָיוּ לְאֹתֹת וּלְמוֹעֲדִים וּלְיָמִים וְשָׁנִים","say":"vai-yo-mer e-lo-keem y'hee m'o-ros bir-kee-a hash-shaw-ma-yim l'hav-deel bayn hai-yom oo-vayn hal-law-y'law v'haw-yoo l'o-sos oo-l'mo-a-deem oo-l'yaw-meem v'shaw-neem","kind":"line","mean":"Bereishis 1:14"},
    {"show":"לִמְאוֹרֹת","say":"lim-o-ros","kind":"part"},
    {"show":"לְהָאִיר","say":"l'haw-eer","kind":"part"},
    {"show":"וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהָאִיר עַל־הָאָרֶץ וַיְהִי־כֵן","say":"v'haw-yoo lim-o-ros bir-kee-a hash-shaw-ma-yim l'haw-eer al-haw-aw-retz vai-hee-chayn","kind":"line","mean":"Bereishis 1:15"},
    {"show":"הַמְּאֹרֹת הַגְּדֹלִים","say":"ham-m'o-ros hag-g'do-leem","kind":"part"},
    {"show":"לְמֶמְשֶׁלֶת","say":"l'mem-she-les","kind":"part"},
    {"show":"הַקָּטֹן","say":"hak-kaw-ton","kind":"part"},
    {"show":"הַכּוֹכָבִים","say":"hak-ko-chaw-veem","kind":"part"},
    {"show":"וַיַּעַשׂ אֱלֹקִים אֶת־שְׁנֵי הַמְּאֹרֹת הַגְּדֹלִים אֶת־הַמָּאוֹר הַגָּדֹל לְמֶמְשֶׁלֶת הַיּוֹם וְאֶת־הַמָּאוֹר הַקָּטֹן לְמֶמְשֶׁלֶת הַלַּיְלָה וְאֵת הַכּוֹכָבִים","say":"vai-ya-as e-lo-keem es-sh'nay ham-m'o-ros hag-g'do-leem es-ham-maw-or hag-gaw-dol l'mem-she-les hai-yom v'es-ham-maw-or hak-kaw-ton l'mem-she-les hal-lai-law v'ays hak-ko-chaw-veem","kind":"line","mean":"Bereishis 1:16"}
  ],
  check: [
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי מְאֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהַבְדִּיל בֵּין הַיּוֹם וּבֵין הַלָּיְלָה וְהָיוּ לְאֹתֹת וּלְמוֹעֲדִים וּלְיָמִים וְשָׁנִים","say":"vai-yo-mer e-lo-keem y'hee m'o-ros bir-kee-a hash-shaw-ma-yim l'hav-deel bayn hai-yom oo-vayn hal-law-y'law v'haw-yoo l'o-sos oo-l'mo-a-deem oo-l'yaw-meem v'shaw-neem","kind":"line","mean":"Bereishis 1:14"},
    {"show":"וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהָאִיר עַל־הָאָרֶץ וַיְהִי־כֵן","say":"v'haw-yoo lim-o-ros bir-kee-a hash-shaw-ma-yim l'haw-eer al-haw-aw-retz vai-hee-chayn","kind":"line","mean":"Bereishis 1:15"},
    {"show":"וַיַּעַשׂ אֱלֹקִים אֶת־שְׁנֵי הַמְּאֹרֹת הַגְּדֹלִים אֶת־הַמָּאוֹר הַגָּדֹל לְמֶמְשֶׁלֶת הַיּוֹם וְאֶת־הַמָּאוֹר הַקָּטֹן לְמֶמְשֶׁלֶת הַלַּיְלָה וְאֵת הַכּוֹכָבִים","say":"vai-ya-as e-lo-keem es-sh'nay ham-m'o-ros hag-g'do-leem es-ham-maw-or hag-gaw-dol l'mem-she-les hai-yom v'es-ham-maw-or hak-kaw-ton l'mem-she-les hal-lai-law v'ays hak-ko-chaw-veem","kind":"line","mean":"Bereishis 1:16"},
    {"show":"וּלְמוֹעֲדִים","say":"oo-l'mo-a-deem","kind":"part"},
    {"show":"לִמְאוֹרֹת","say":"lim-o-ros","kind":"part"},
    {"show":"לְמֶמְשֶׁלֶת","say":"l'mem-she-les","kind":"part"}
  ],
  check2: [
    {"show":"וַיַּעַשׂ אֱלֹקִים אֶת־שְׁנֵי הַמְּאֹרֹת הַגְּדֹלִים אֶת־הַמָּאוֹר הַגָּדֹל לְמֶמְשֶׁלֶת הַיּוֹם וְאֶת־הַמָּאוֹר הַקָּטֹן לְמֶמְשֶׁלֶת הַלַּיְלָה וְאֵת הַכּוֹכָבִים","say":"vai-ya-as e-lo-keem es-sh'nay ham-m'o-ros hag-g'do-leem es-ham-maw-or hag-gaw-dol l'mem-she-les hai-yom v'es-ham-maw-or hak-kaw-ton l'mem-she-les hal-lai-law v'ays hak-ko-chaw-veem","kind":"line","mean":"Bereishis 1:16"},
    {"show":"וַיֹּאמֶר אֱלֹקִים יְהִי מְאֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהַבְדִּיל בֵּין הַיּוֹם וּבֵין הַלָּיְלָה וְהָיוּ לְאֹתֹת וּלְמוֹעֲדִים וּלְיָמִים וְשָׁנִים","say":"vai-yo-mer e-lo-keem y'hee m'o-ros bir-kee-a hash-shaw-ma-yim l'hav-deel bayn hai-yom oo-vayn hal-law-y'law v'haw-yoo l'o-sos oo-l'mo-a-deem oo-l'yaw-meem v'shaw-neem","kind":"line","mean":"Bereishis 1:14"},
    {"show":"וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהָאִיר עַל־הָאָרֶץ וַיְהִי־כֵן","say":"v'haw-yoo lim-o-ros bir-kee-a hash-shaw-ma-yim l'haw-eer al-haw-aw-retz vai-hee-chayn","kind":"line","mean":"Bereishis 1:15"},
    {"show":"מְאֹרֹת","say":"m'o-ros","kind":"part"},
    {"show":"הַמְּאֹרֹת הַגְּדֹלִים","say":"ham-m'o-ros hag-g'do-leem","kind":"part"},
    {"show":"וְאֵת הַכּוֹכָבִים","say":"v'ays hak-ko-chaw-veem","kind":"part"}
  ],
 },
 "ch:6": {
  wedo: [
    {"show":"וַיִּתֵּן אֹתָם","say":"vai-yit-tayn o-sawm","kind":"part"},
    {"show":"וְלִמְשֹׁל בַּיּוֹם וּבַלַּיְלָה","say":"v'lim-shol bai-yom oo-val-lai-law","kind":"part"}
  ],
  youdo: [
    {"show":"וַיִּתֵּן","say":"vai-yit-tayn","kind":"part"},
    {"show":"אֹתָם","say":"o-sawm","kind":"part"},
    {"show":"בִּרְקִיעַ הַשָּׁמָיִם","say":"bir-kee-a hash-shaw-maw-yim","kind":"part"},
    {"show":"לְהָאִיר עַל־הָאָרֶץ","say":"l'haw-eer al-haw-aw-retz","kind":"part"},
    {"show":"וַיִּתֵּן אֹתָם אֱלֹקִים בִּרְקִיעַ הַשָּׁמָיִם לְהָאִיר עַל־הָאָרֶץ","say":"vai-yit-tayn o-sawm e-lo-keem bir-kee-a hash-shaw-maw-yim l'haw-eer al-haw-aw-retz","kind":"line","mean":"Bereishis 1:17"},
    {"show":"וְלִמְשֹׁל","say":"v'lim-shol","kind":"part"},
    {"show":"בַּיּוֹם וּבַלַּיְלָה","say":"bai-yom oo-val-lai-law","kind":"part"},
    {"show":"וּלֲהַבְדִּיל","say":"oo-la-hav-deel","kind":"part"},
    {"show":"בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ","say":"bayn haw-or oo-vayn ha-cho-shech","kind":"part"},
    {"show":"וְלִמְשֹׁל בַּיּוֹם וּבַלַּיְלָה וּלֲהַבְדִּיל בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ וַיַּרְא אֱלֹקִים כִּי־טוֹב","say":"v'lim-shol bai-yom oo-val-lai-law oo-la-hav-deel bayn haw-or oo-vayn ha-cho-shech vai-yar e-lo-keem kee-tov","kind":"line","mean":"Bereishis 1:18"},
    {"show":"יוֹם רְבִיעִי","say":"yom r'vee-ee","kind":"part"},
    {"show":"וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם רְבִיעִי","say":"vai-hee-e-rev vai-hee-vo-ker yom r'vee-ee","kind":"line","mean":"Bereishis 1:19"}
  ],
  check: [
    {"show":"וַיִּתֵּן אֹתָם אֱלֹקִים בִּרְקִיעַ הַשָּׁמָיִם לְהָאִיר עַל־הָאָרֶץ","say":"vai-yit-tayn o-sawm e-lo-keem bir-kee-a hash-shaw-maw-yim l'haw-eer al-haw-aw-retz","kind":"line","mean":"Bereishis 1:17"},
    {"show":"וְלִמְשֹׁל בַּיּוֹם וּבַלַּיְלָה וּלֲהַבְדִּיל בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ וַיַּרְא אֱלֹקִים כִּי־טוֹב","say":"v'lim-shol bai-yom oo-val-lai-law oo-la-hav-deel bayn haw-or oo-vayn ha-cho-shech vai-yar e-lo-keem kee-tov","kind":"line","mean":"Bereishis 1:18"},
    {"show":"וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם רְבִיעִי","say":"vai-hee-e-rev vai-hee-vo-ker yom r'vee-ee","kind":"line","mean":"Bereishis 1:19"},
    {"show":"וְלִמְשֹׁל","say":"v'lim-shol","kind":"part"},
    {"show":"וּלֲהַבְדִּיל","say":"oo-la-hav-deel","kind":"part"},
    {"show":"וַיִּתֵּן אֹתָם","say":"vai-yit-tayn o-sawm","kind":"part"}
  ],
  check2: [
    {"show":"וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם רְבִיעִי","say":"vai-hee-e-rev vai-hee-vo-ker yom r'vee-ee","kind":"line","mean":"Bereishis 1:19"},
    {"show":"וְלִמְשֹׁל בַּיּוֹם וּבַלַּיְלָה וּלֲהַבְדִּיל בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ וַיַּרְא אֱלֹקִים כִּי־טוֹב","say":"v'lim-shol bai-yom oo-val-lai-law oo-la-hav-deel bayn haw-or oo-vayn ha-cho-shech vai-yar e-lo-keem kee-tov","kind":"line","mean":"Bereishis 1:18"},
    {"show":"וַיִּתֵּן אֹתָם אֱלֹקִים בִּרְקִיעַ הַשָּׁמָיִם לְהָאִיר עַל־הָאָרֶץ","say":"vai-yit-tayn o-sawm e-lo-keem bir-kee-a hash-shaw-maw-yim l'haw-eer al-haw-aw-retz","kind":"line","mean":"Bereishis 1:17"},
    {"show":"בַּיּוֹם וּבַלַּיְלָה","say":"bai-yom oo-val-lai-law","kind":"part"},
    {"show":"לְהָאִיר עַל־הָאָרֶץ","say":"l'haw-eer al-haw-aw-retz","kind":"part"},
    {"show":"רְבִיעִי","say":"r'vee-ee","kind":"part"}
  ],
 },
};
/* THE BANK: for each skill whose lessons have fewer than 4 items for it, more fixed items made only of what was taught by its
   lesson, for its warm-ups and repair lesson (key = the skill id in course.js: B:<beat>, L:<letter>, N:<nekudah>, RU:<rule>). */
const BANK = {
 "B:אִ": [
  {"show":"אִב","say":"iv","kind":"made"},
  {"show":"אִג","say":"ig","kind":"made"}
 ],
 "B:בִּ": [
  {"show":"בִּב","say":"biv","kind":"made"},
  {"show":"בִּג","say":"big","kind":"made"},
  {"show":"בִּד","say":"bid","kind":"made"},
  {"show":"בִּז","say":"biz","kind":"made"}
 ],
 "B:בִ": [
  {"show":"נָבִ","say":"naw-vee","kind":"made"},
  {"show":"רָבִ","say":"raw-vee","kind":"made"},
  {"show":"לָבִ","say":"law-vee","kind":"made"},
  {"show":"מָבִ","say":"maw-vee","kind":"made"},
  {"show":"סָבִ","say":"saw-vee","kind":"made"},
  {"show":"אִבִ","say":"ee-vee","kind":"made"},
  {"show":"אִבִב","say":"ee-viv","kind":"made"},
  {"show":"אִבִג","say":"ee-vig","kind":"made"},
  {"show":"אִבִד","say":"ee-vid","kind":"made"},
  {"show":"אִבִז","say":"ee-viz","kind":"made"}
 ],
 "B:גִ": [
  {"show":"אִגִ","say":"ee-gee","kind":"made"},
  {"show":"גִּב","say":"giv","kind":"made"},
  {"show":"גִּז","say":"giz","kind":"made"},
  {"show":"גִּל","say":"gil","kind":"made"}
 ],
 "B:דִ": [
  {"show":"אִדִ","say":"ee-dee","kind":"made"},
  {"show":"דִּב","say":"div","kind":"made"},
  {"show":"דִּג","say":"dig","kind":"made"},
  {"show":"דִּז","say":"diz","kind":"made"}
 ],
 "B:הִ": [
  {"show":"הִב","say":"hiv","kind":"made"},
  {"show":"הִג","say":"hig","kind":"made"}
 ],
 "B:וִ": [
  {"show":"אִוִ","say":"ee-vee","kind":"made"},
  {"show":"וִב","say":"viv","kind":"made"},
  {"show":"וִג","say":"vig","kind":"made"}
 ],
 "B:זִ": [
  {"show":"אִזִ","say":"ee-zee","kind":"made"},
  {"show":"זִג","say":"zig","kind":"made"}
 ],
 "B:חִ": [
  {"show":"אִחִ","say":"ee-chee","kind":"made"},
  {"show":"חִב","say":"chiv","kind":"made"},
  {"show":"חִג","say":"chig","kind":"made"},
  {"show":"חִד","say":"chid","kind":"made"}
 ],
 "B:טִ": [
  {"show":"אִטִ","say":"ee-tee","kind":"made"},
  {"show":"טִב","say":"tiv","kind":"made"},
  {"show":"טִג","say":"tig","kind":"made"},
  {"show":"טִד","say":"tid","kind":"made"}
 ],
 "B:כִּ": [
  {"show":"כִּב","say":"kiv","kind":"made"},
  {"show":"כִּג","say":"kig","kind":"made"},
  {"show":"כִּד","say":"kid","kind":"made"},
  {"show":"כִּז","say":"kiz","kind":"made"}
 ],
 "B:כִ": [
  {"show":"לָכִלָ","say":"law-chee-law","kind":"made"},
  {"show":"מָכִלָ","say":"maw-chee-law","kind":"made"},
  {"show":"סָכִלָ","say":"saw-chee-law","kind":"made"},
  {"show":"אִכִב","say":"ee-chiv","kind":"made"},
  {"show":"אִכִג","say":"ee-chig","kind":"made"},
  {"show":"אִכִד","say":"ee-chid","kind":"made"}
 ],
 "B:לִ": [
  {"show":"בִּלִ","say":"bee-lee","kind":"made"},
  {"show":"לִב","say":"liv","kind":"made"},
  {"show":"לִג","say":"lig","kind":"made"}
 ],
 "B:מִ": [
  {"show":"מִב","say":"miv","kind":"made"}
 ],
 "B:נִ": [
  {"show":"נִב","say":"niv","kind":"made"},
  {"show":"נִז","say":"niz","kind":"made"}
 ],
 "B:סִ": [
  {"show":"אִסִ","say":"ee-see","kind":"made"},
  {"show":"סִב","say":"siv","kind":"made"},
  {"show":"סִג","say":"sig","kind":"made"},
  {"show":"סִד","say":"sid","kind":"made"}
 ],
 "B:עִ": [
  {"show":"עִב","say":"iv","kind":"made"},
  {"show":"עִג","say":"ig","kind":"made"},
  {"show":"עִד","say":"id","kind":"made"}
 ],
 "B:פִּ": [
  {"show":"פִּב","say":"piv","kind":"made"},
  {"show":"פִּד","say":"pid","kind":"made"},
  {"show":"פִּל","say":"pil","kind":"made"}
 ],
 "B:פִ": [
  {"show":"לָפִלָ","say":"law-fee-law","kind":"made"},
  {"show":"מָפִלָ","say":"maw-fee-law","kind":"made"},
  {"show":"סָפִלָ","say":"saw-fee-law","kind":"made"},
  {"show":"אִפִב","say":"ee-fiv","kind":"made"},
  {"show":"אִפִג","say":"ee-fig","kind":"made"},
  {"show":"אִפִד","say":"ee-fid","kind":"made"},
  {"show":"אִפִז","say":"ee-fiz","kind":"made"}
 ],
 "B:צִ": [
  {"show":"צִב","say":"tziv","kind":"made"},
  {"show":"צִג","say":"tzig","kind":"made"}
 ],
 "B:קִ": [
  {"show":"אִקִ","say":"ee-kee","kind":"made"},
  {"show":"קִב","say":"kiv","kind":"made"},
  {"show":"קִג","say":"kig","kind":"made"}
 ],
 "B:רִ": [
  {"show":"אִרִ","say":"ee-ree","kind":"made"},
  {"show":"רִב","say":"riv","kind":"made"}
 ],
 "B:שִׁ": [
  {"show":"אִשִׁ","say":"ee-shee","kind":"made"},
  {"show":"שִׁב","say":"shiv","kind":"made"},
  {"show":"שִׁג","say":"shig","kind":"made"},
  {"show":"שִׁז","say":"shiz","kind":"made"}
 ],
 "B:שִׂ": [
  {"show":"אִשִׂ","say":"ee-see","kind":"made"},
  {"show":"שִׂב","say":"siv","kind":"made"},
  {"show":"שִׂג","say":"sig","kind":"made"},
  {"show":"שִׂז","say":"siz","kind":"made"}
 ],
 "B:תִּ": [
  {"show":"תִּב","say":"tiv","kind":"made"},
  {"show":"תִּג","say":"tig","kind":"made"},
  {"show":"תִּד","say":"tid","kind":"made"},
  {"show":"תִּז","say":"tiz","kind":"made"}
 ],
 "B:תִ": [
  {"show":"רָתִ","say":"raw-see","kind":"made"},
  {"show":"לָתִ","say":"law-see","kind":"made"},
  {"show":"סָתִ","say":"saw-see","kind":"made"},
  {"show":"נָתִ","say":"naw-see","kind":"made"},
  {"show":"אִתִ","say":"ee-see","kind":"made"},
  {"show":"אִתִב","say":"ee-siv","kind":"made"},
  {"show":"אִתִג","say":"ee-sig","kind":"made"},
  {"show":"אִתִד","say":"ee-sid","kind":"made"},
  {"show":"אִתִז","say":"ee-siz","kind":"made"}
 ],
 "B:אֶ": [
  {"show":"אֶב","say":"ev","kind":"made"},
  {"show":"אֶג","say":"eg","kind":"made"}
 ],
 "B:בֶּ": [
  {"show":"בֶּב","say":"bev","kind":"made"},
  {"show":"בֶּג","say":"beg","kind":"made"},
  {"show":"בֶּד","say":"bed","kind":"made"}
 ],
 "B:בֶ": [
  {"show":"נָבֶ","say":"naw-veh","kind":"made"},
  {"show":"רָבֶ","say":"raw-veh","kind":"made"},
  {"show":"לָבֶ","say":"law-veh","kind":"made"},
  {"show":"מָבֶ","say":"maw-veh","kind":"made"},
  {"show":"סָבֶ","say":"saw-veh","kind":"made"},
  {"show":"אִבֶב","say":"ee-vev","kind":"made"},
  {"show":"אִבֶג","say":"ee-veg","kind":"made"},
  {"show":"אִבֶד","say":"ee-ved","kind":"made"},
  {"show":"אִבֶז","say":"ee-vez","kind":"made"},
  {"show":"אִבֶט","say":"ee-vet","kind":"made"}
 ],
 "B:דֶ": [
  {"show":"דֶּב","say":"dev","kind":"made"},
  {"show":"דֶּג","say":"deg","kind":"made"}
 ],
 "B:הֶ": [
  {"show":"הֶב","say":"hev","kind":"made"},
  {"show":"הֶג","say":"heg","kind":"made"},
  {"show":"הֶד","say":"hed","kind":"made"},
  {"show":"הֶז","say":"hez","kind":"made"}
 ],
 "B:וֶ": [
  {"show":"וֶב","say":"vev","kind":"made"},
  {"show":"וֶג","say":"veg","kind":"made"},
  {"show":"וֶד","say":"ved","kind":"made"},
  {"show":"וֶז","say":"vez","kind":"made"}
 ],
 "B:זֶ": [
  {"show":"זֶג","say":"zeg","kind":"made"},
  {"show":"זֶד","say":"zed","kind":"made"},
  {"show":"זֶז","say":"zez","kind":"made"}
 ],
 "B:חֶ": [
  {"show":"חֶב","say":"chev","kind":"made"},
  {"show":"חֶג","say":"cheg","kind":"made"}
 ],
 "B:טֶ": [
  {"show":"טֶב","say":"tev","kind":"made"},
  {"show":"טֶג","say":"teg","kind":"made"},
  {"show":"טֶד","say":"ted","kind":"made"},
  {"show":"טֶז","say":"tez","kind":"made"}
 ],
 "B:יֶ": [
  {"show":"יֶב","say":"yev","kind":"made"},
  {"show":"יֶג","say":"yeg","kind":"made"},
  {"show":"יֶד","say":"yed","kind":"made"}
 ],
 "B:כֶּ": [
  {"show":"כֶּב","say":"kev","kind":"made"},
  {"show":"כֶּג","say":"keg","kind":"made"},
  {"show":"כֶּד","say":"ked","kind":"made"}
 ],
 "B:כֶ": [
  {"show":"לָכֶלָ","say":"law-che-law","kind":"made"},
  {"show":"מָכֶלָ","say":"maw-che-law","kind":"made"},
  {"show":"סָכֶלָ","say":"saw-che-law","kind":"made"},
  {"show":"אִכֶב","say":"ee-chev","kind":"made"},
  {"show":"אִכֶג","say":"ee-cheg","kind":"made"},
  {"show":"אִכֶד","say":"ee-ched","kind":"made"}
 ],
 "B:מֶ": [
  {"show":"מֶב","say":"mev","kind":"made"},
  {"show":"מֶג","say":"meg","kind":"made"}
 ],
 "B:נֶ": [
  {"show":"נֶב","say":"nev","kind":"made"},
  {"show":"נֶז","say":"nez","kind":"made"},
  {"show":"נֶט","say":"net","kind":"made"}
 ],
 "B:סֶ": [
  {"show":"סֶב","say":"sev","kind":"made"},
  {"show":"סֶג","say":"seg","kind":"made"},
  {"show":"סֶד","say":"sed","kind":"made"}
 ],
 "B:עֶ": [
  {"show":"עֶב","say":"ev","kind":"made"},
  {"show":"עֶג","say":"eg","kind":"made"},
  {"show":"עֶד","say":"ed","kind":"made"}
 ],
 "B:פֶּ": [
  {"show":"פֶּב","say":"pev","kind":"made"},
  {"show":"פֶּג","say":"peg","kind":"made"}
 ],
 "B:פֶ": [
  {"show":"לָפֶלָ","say":"law-fe-law","kind":"made"},
  {"show":"מָפֶלָ","say":"maw-fe-law","kind":"made"},
  {"show":"סָפֶלָ","say":"saw-fe-law","kind":"made"},
  {"show":"אִפֶב","say":"ee-fev","kind":"made"},
  {"show":"אִפֶד","say":"ee-fed","kind":"made"},
  {"show":"אִפֶז","say":"ee-fez","kind":"made"},
  {"show":"אִפֶט","say":"ee-fet","kind":"made"}
 ],
 "B:צֶ": [
  {"show":"צֶב","say":"tzev","kind":"made"},
  {"show":"צֶג","say":"tzeg","kind":"made"},
  {"show":"צֶד","say":"tzed","kind":"made"},
  {"show":"צֶז","say":"tzez","kind":"made"}
 ],
 "B:קֶ": [
  {"show":"קֶב","say":"kev","kind":"made"},
  {"show":"קֶג","say":"keg","kind":"made"},
  {"show":"קֶד","say":"ked","kind":"made"},
  {"show":"קֶז","say":"kez","kind":"made"}
 ],
 "B:שֶׁ": [
  {"show":"שֶׁב","say":"shev","kind":"made"},
  {"show":"שֶׁג","say":"sheg","kind":"made"},
  {"show":"שֶׁז","say":"shez","kind":"made"}
 ],
 "B:שֶׂ": [
  {"show":"שֶׂב","say":"sev","kind":"made"},
  {"show":"שֶׂג","say":"seg","kind":"made"},
  {"show":"שֶׂז","say":"sez","kind":"made"}
 ],
 "B:תֶּ": [
  {"show":"תֶּב","say":"tev","kind":"made"},
  {"show":"תֶּג","say":"teg","kind":"made"},
  {"show":"תֶּד","say":"ted","kind":"made"}
 ],
 "B:תֶ": [
  {"show":"רָתֶ","say":"raw-seh","kind":"made"},
  {"show":"לָתֶ","say":"law-seh","kind":"made"},
  {"show":"סָתֶ","say":"saw-seh","kind":"made"},
  {"show":"נָתֶ","say":"naw-seh","kind":"made"},
  {"show":"אִתֶב","say":"ee-sev","kind":"made"},
  {"show":"אִתֶג","say":"ee-seg","kind":"made"},
  {"show":"אִתֶד","say":"ee-sed","kind":"made"},
  {"show":"אִתֶז","say":"ee-sez","kind":"made"},
  {"show":"אִתֶט","say":"ee-set","kind":"made"}
 ],
 "B:אֵ": [
  {"show":"אֵב","say":"ayv","kind":"made"},
  {"show":"אֵג","say":"ayg","kind":"made"}
 ],
 "B:בֵּ": [
  {"show":"בֵּב","say":"bayv","kind":"made"},
  {"show":"בֵּג","say":"bayg","kind":"made"}
 ],
 "B:בֵ": [
  {"show":"נָבֵ","say":"naw-vay","kind":"made"},
  {"show":"רָבֵ","say":"raw-vay","kind":"made"},
  {"show":"לָבֵ","say":"law-vay","kind":"made"},
  {"show":"מָבֵ","say":"maw-vay","kind":"made"},
  {"show":"סָבֵ","say":"saw-vay","kind":"made"},
  {"show":"אִבֵ","say":"ee-vay","kind":"made"},
  {"show":"אִבֵב","say":"ee-vayv","kind":"made"},
  {"show":"אִבֵג","say":"ee-vayg","kind":"made"},
  {"show":"אִבֵד","say":"ee-vayd","kind":"made"},
  {"show":"אִבֵז","say":"ee-vayz","kind":"made"}
 ],
 "B:גֵ": [
  {"show":"גֵּב","say":"gayv","kind":"made"},
  {"show":"גֵּג","say":"gayg","kind":"made"},
  {"show":"גֵּן","say":"gayn","kind":"made"}
 ],
 "B:דֵ": [
  {"show":"אִדֵ","say":"ee-day","kind":"made"},
  {"show":"דֵּב","say":"dayv","kind":"made"},
  {"show":"דֵּג","say":"dayg","kind":"made"},
  {"show":"דֵּז","say":"dayz","kind":"made"}
 ],
 "B:הֵ": [
  {"show":"הֵב","say":"hayv","kind":"made"},
  {"show":"הֵג","say":"hayg","kind":"made"},
  {"show":"הֵד","say":"hayd","kind":"made"}
 ],
 "B:וֵ": [
  {"show":"אִוֵ","say":"ee-vay","kind":"made"},
  {"show":"וֵב","say":"vayv","kind":"made"},
  {"show":"וֵג","say":"vayg","kind":"made"},
  {"show":"וֵד","say":"vayd","kind":"made"}
 ],
 "B:זֵ": [
  {"show":"אִזֵ","say":"ee-zay","kind":"made"},
  {"show":"זֵג","say":"zayg","kind":"made"},
  {"show":"זֵד","say":"zayd","kind":"made"}
 ],
 "B:חֵ": [
  {"show":"אִחֵ","say":"ee-chay","kind":"made"},
  {"show":"חֵב","say":"chayv","kind":"made"},
  {"show":"חֵג","say":"chayg","kind":"made"}
 ],
 "B:טֵ": [
  {"show":"אִטֵ","say":"ee-tay","kind":"made"},
  {"show":"טֵב","say":"tayv","kind":"made"},
  {"show":"טֵג","say":"tayg","kind":"made"}
 ],
 "B:יֵ": [
  {"show":"אִיֵ","say":"ee-yay","kind":"made"},
  {"show":"יֵב","say":"yayv","kind":"made"},
  {"show":"יֵג","say":"yayg","kind":"made"}
 ],
 "B:כֵּ": [
  {"show":"כֵּב","say":"kayv","kind":"made"},
  {"show":"כֵּג","say":"kayg","kind":"made"},
  {"show":"כֵּד","say":"kayd","kind":"made"},
  {"show":"כֵּז","say":"kayz","kind":"made"}
 ],
 "B:כֵ": [
  {"show":"לָכֵלָ","say":"law-chay-law","kind":"made"},
  {"show":"מָכֵלָ","say":"maw-chay-law","kind":"made"},
  {"show":"סָכֵלָ","say":"saw-chay-law","kind":"made"},
  {"show":"אִכֵב","say":"ee-chayv","kind":"made"},
  {"show":"אִכֵג","say":"ee-chayg","kind":"made"}
 ],
 "B:לֵ": [
  {"show":"בִּלֵ","say":"bee-lay","kind":"made"},
  {"show":"לֵב","say":"layv","kind":"made"},
  {"show":"לֵג","say":"layg","kind":"made"}
 ],
 "B:מֵ": [
  {"show":"מֵב","say":"mayv","kind":"made"}
 ],
 "B:נֵ": [
  {"show":"נֵב","say":"nayv","kind":"made"},
  {"show":"נֵג","say":"nayg","kind":"made"},
  {"show":"נֵז","say":"nayz","kind":"made"}
 ],
 "B:סֵ": [
  {"show":"אִסֵ","say":"ee-say","kind":"made"},
  {"show":"סֵב","say":"sayv","kind":"made"}
 ],
 "B:פֵּ": [
  {"show":"פֵּב","say":"payv","kind":"made"},
  {"show":"פֵּג","say":"payg","kind":"made"},
  {"show":"פֵּד","say":"payd","kind":"made"},
  {"show":"פֵּז","say":"payz","kind":"made"}
 ],
 "B:פֵ": [
  {"show":"לָפֵלָ","say":"law-fay-law","kind":"made"},
  {"show":"מָפֵלָ","say":"maw-fay-law","kind":"made"},
  {"show":"סָפֵלָ","say":"saw-fay-law","kind":"made"},
  {"show":"אִפֵב","say":"ee-fayv","kind":"made"},
  {"show":"אִפֵג","say":"ee-fayg","kind":"made"},
  {"show":"אִפֵד","say":"ee-fayd","kind":"made"},
  {"show":"אִפֵז","say":"ee-fayz","kind":"made"}
 ],
 "B:צֵ": [
  {"show":"צֵב","say":"tzayv","kind":"made"},
  {"show":"צֵג","say":"tzayg","kind":"made"},
  {"show":"צֵד","say":"tzayd","kind":"made"}
 ],
 "B:קֵ": [
  {"show":"אִקֵ","say":"ee-kay","kind":"made"},
  {"show":"קֵב","say":"kayv","kind":"made"},
  {"show":"קֵג","say":"kayg","kind":"made"}
 ],
 "B:רֵ": [
  {"show":"אִרֵ","say":"ee-ray","kind":"made"},
  {"show":"רֵב","say":"rayv","kind":"made"},
  {"show":"רֵג","say":"rayg","kind":"made"},
  {"show":"רֵד","say":"rayd","kind":"made"}
 ],
 "B:שֵׂ": [
  {"show":"אִשֵׂ","say":"ee-say","kind":"made"},
  {"show":"שֵׂב","say":"sayv","kind":"made"},
  {"show":"שֵׂג","say":"sayg","kind":"made"},
  {"show":"שֵׂז","say":"sayz","kind":"made"}
 ],
 "B:תֵּ": [
  {"show":"תֵּב","say":"tayv","kind":"made"},
  {"show":"תֵּג","say":"tayg","kind":"made"},
  {"show":"תֵּד","say":"tayd","kind":"made"}
 ],
 "B:תֵ": [
  {"show":"רָתֵ","say":"raw-say","kind":"made"},
  {"show":"לָתֵ","say":"law-say","kind":"made"},
  {"show":"סָתֵ","say":"saw-say","kind":"made"},
  {"show":"נָתֵ","say":"naw-say","kind":"made"},
  {"show":"אִתֵ","say":"ee-say","kind":"made"},
  {"show":"אִתֵב","say":"ee-sayv","kind":"made"},
  {"show":"אִתֵג","say":"ee-sayg","kind":"made"},
  {"show":"אִתֵד","say":"ee-sayd","kind":"made"},
  {"show":"אִתֵז","say":"ee-sayz","kind":"made"}
 ],
 "B:בֹּ": [
  {"show":"בֹּב","say":"bov","kind":"made"},
  {"show":"בֹּג","say":"bog","kind":"made"},
  {"show":"בֹּד","say":"bod","kind":"made"}
 ],
 "B:בֹ": [
  {"show":"נָבֹ","say":"naw-vo","kind":"made"},
  {"show":"רָבֹ","say":"raw-vo","kind":"made"},
  {"show":"לָבֹ","say":"law-vo","kind":"made"},
  {"show":"מָבֹ","say":"maw-vo","kind":"made"},
  {"show":"סָבֹ","say":"saw-vo","kind":"made"},
  {"show":"אִבֹ","say":"ee-vo","kind":"made"},
  {"show":"אִבֹב","say":"ee-vov","kind":"made"},
  {"show":"אִבֹג","say":"ee-vog","kind":"made"},
  {"show":"אִבֹד","say":"ee-vod","kind":"made"},
  {"show":"אִבֹז","say":"ee-voz","kind":"made"}
 ],
 "B:גֹ": [
  {"show":"אִגֹ","say":"ee-go","kind":"made"},
  {"show":"גֹּב","say":"gov","kind":"made"},
  {"show":"גֹּז","say":"goz","kind":"made"},
  {"show":"גֹּל","say":"gol","kind":"made"}
 ],
 "B:דֹ": [
  {"show":"אִדֹ","say":"ee-do","kind":"made"},
  {"show":"דֹּב","say":"dov","kind":"made"},
  {"show":"דֹּג","say":"dog","kind":"made"}
 ],
 "B:הֹ": [
  {"show":"הֹז","say":"hoz","kind":"made"},
  {"show":"הֹב","say":"hov","kind":"made"},
  {"show":"הֹד","say":"hod","kind":"made"}
 ],
 "B:זֹ": [
  {"show":"אִזֹ","say":"ee-zo","kind":"made"},
  {"show":"זֹג","say":"zog","kind":"made"},
  {"show":"זֹד","say":"zod","kind":"made"},
  {"show":"זֹל","say":"zol","kind":"made"}
 ],
 "B:חֹ": [
  {"show":"אִחֹ","say":"ee-cho","kind":"made"},
  {"show":"חֹב","say":"chov","kind":"made"},
  {"show":"חֹג","say":"chog","kind":"made"}
 ],
 "B:טֹ": [
  {"show":"אִטֹ","say":"ee-to","kind":"made"},
  {"show":"טֹב","say":"tov","kind":"made"},
  {"show":"טֹג","say":"tog","kind":"made"},
  {"show":"טֹד","say":"tod","kind":"made"}
 ],
 "B:יֹ": [
  {"show":"אִיֹ","say":"ee-yo","kind":"made"},
  {"show":"יֹב","say":"yov","kind":"made"},
  {"show":"יֹג","say":"yog","kind":"made"},
  {"show":"יֹד","say":"yod","kind":"made"}
 ],
 "B:כֹּ": [
  {"show":"כֹּב","say":"kov","kind":"made"},
  {"show":"כֹּג","say":"kog","kind":"made"},
  {"show":"כֹּד","say":"kod","kind":"made"}
 ],
 "B:כֹ": [
  {"show":"לָכֹלָ","say":"law-cho-law","kind":"made"},
  {"show":"מָכֹלָ","say":"maw-cho-law","kind":"made"},
  {"show":"סָכֹלָ","say":"saw-cho-law","kind":"made"},
  {"show":"אִכֹב","say":"ee-chov","kind":"made"},
  {"show":"אִכֹג","say":"ee-chog","kind":"made"},
  {"show":"אִכֹד","say":"ee-chod","kind":"made"},
  {"show":"אִכֹז","say":"ee-choz","kind":"made"}
 ],
 "B:לֹ": [
  {"show":"בִּלֹ","say":"bee-lo","kind":"made"},
  {"show":"לֹב","say":"lov","kind":"made"},
  {"show":"לֹג","say":"log","kind":"made"}
 ],
 "B:מֹ": [
  {"show":"מֹב","say":"mov","kind":"made"}
 ],
 "B:נֹ": [
  {"show":"נֹב","say":"nov","kind":"made"},
  {"show":"נֹג","say":"nog","kind":"made"},
  {"show":"נֹז","say":"noz","kind":"made"}
 ],
 "B:סֹ": [
  {"show":"אִסֹ","say":"ee-so","kind":"made"},
  {"show":"סֹב","say":"sov","kind":"made"},
  {"show":"סֹג","say":"sog","kind":"made"}
 ],
 "B:עֹ": [
  {"show":"עֹב","say":"ov","kind":"made"},
  {"show":"עֹג","say":"og","kind":"made"},
  {"show":"עֹד","say":"od","kind":"made"},
  {"show":"עֹז","say":"oz","kind":"made"}
 ],
 "B:פֹּ": [
  {"show":"פֹּב","say":"pov","kind":"made"},
  {"show":"פֹּג","say":"pog","kind":"made"},
  {"show":"פֹּד","say":"pod","kind":"made"},
  {"show":"פֹּז","say":"poz","kind":"made"}
 ],
 "B:פֹ": [
  {"show":"לָפֹלָ","say":"law-fo-law","kind":"made"},
  {"show":"מָפֹלָ","say":"maw-fo-law","kind":"made"},
  {"show":"סָפֹלָ","say":"saw-fo-law","kind":"made"},
  {"show":"אִפֹב","say":"ee-fov","kind":"made"},
  {"show":"אִפֹג","say":"ee-fog","kind":"made"},
  {"show":"אִפֹד","say":"ee-fod","kind":"made"},
  {"show":"אִפֹז","say":"ee-foz","kind":"made"}
 ],
 "B:צֹ": [
  {"show":"צֹב","say":"tzov","kind":"made"},
  {"show":"צֹג","say":"tzog","kind":"made"}
 ],
 "B:קֹ": [
  {"show":"אִקֹ","say":"ee-ko","kind":"made"},
  {"show":"קֹב","say":"kov","kind":"made"}
 ],
 "B:רֹ": [
  {"show":"אִרֹ","say":"ee-ro","kind":"made"},
  {"show":"רֹב","say":"rov","kind":"made"},
  {"show":"רֹג","say":"rog","kind":"made"}
 ],
 "B:שֹׁ": [
  {"show":"אִשֹׁ","say":"ee-sho","kind":"made"},
  {"show":"שֹׁב","say":"shov","kind":"made"}
 ],
 "B:שֹׂ": [
  {"show":"אִשֹׂ","say":"ee-so","kind":"made"},
  {"show":"שֹׂב","say":"sov","kind":"made"},
  {"show":"שֹׂג","say":"sog","kind":"made"},
  {"show":"שֹׂז","say":"soz","kind":"made"}
 ],
 "B:תֹּ": [
  {"show":"תֹּב","say":"tov","kind":"made"},
  {"show":"תֹּג","say":"tog","kind":"made"},
  {"show":"תֹּד","say":"tod","kind":"made"},
  {"show":"תֹּז","say":"toz","kind":"made"}
 ],
 "B:תֹ": [
  {"show":"רָתֹ","say":"raw-so","kind":"made"},
  {"show":"לָתֹ","say":"law-so","kind":"made"},
  {"show":"סָתֹ","say":"saw-so","kind":"made"},
  {"show":"נָתֹ","say":"naw-so","kind":"made"},
  {"show":"אִתֹ","say":"ee-so","kind":"made"},
  {"show":"אִתֹב","say":"ee-sov","kind":"made"},
  {"show":"אִתֹג","say":"ee-sog","kind":"made"},
  {"show":"אִתֹז","say":"ee-soz","kind":"made"}
 ],
 "B:אוֹ": [
  {"show":"אוֹב","say":"ov","kind":"made"},
  {"show":"אוֹג","say":"og","kind":"made"},
  {"show":"אוֹד","say":"od","kind":"made"}
 ],
 "B:בּוֹ": [
  {"show":"בּוֹב","say":"bov","kind":"made"},
  {"show":"בּוֹג","say":"bog","kind":"made"},
  {"show":"בּוֹד","say":"bod","kind":"made"}
 ],
 "B:בוֹ": [
  {"show":"נָבוֹ","say":"naw-vo","kind":"made"},
  {"show":"רָבוֹ","say":"raw-vo","kind":"made"},
  {"show":"לָבוֹ","say":"law-vo","kind":"made"},
  {"show":"מָבוֹ","say":"maw-vo","kind":"made"},
  {"show":"סָבוֹ","say":"saw-vo","kind":"made"},
  {"show":"אִבוֹ","say":"ee-vo","kind":"made"},
  {"show":"אִבוֹב","say":"ee-vov","kind":"made"},
  {"show":"אִבוֹג","say":"ee-vog","kind":"made"},
  {"show":"אִבוֹד","say":"ee-vod","kind":"made"}
 ],
 "B:גוֹ": [
  {"show":"אִגוֹ","say":"ee-go","kind":"made"},
  {"show":"גּוֹב","say":"gov","kind":"made"},
  {"show":"גּוֹג","say":"gog","kind":"made"},
  {"show":"גּוֹז","say":"goz","kind":"made"}
 ],
 "B:דוֹ": [
  {"show":"אִדוֹ","say":"ee-do","kind":"made"},
  {"show":"דּוֹב","say":"dov","kind":"made"}
 ],
 "B:הוֹ": [
  {"show":"אִהוֹ","say":"ee-ho","kind":"made"},
  {"show":"הוֹב","say":"hov","kind":"made"},
  {"show":"הוֹד","say":"hod","kind":"made"}
 ],
 "B:זוֹ": [
  {"show":"אִזוֹ","say":"ee-zo","kind":"made"},
  {"show":"זוֹב","say":"zov","kind":"made"},
  {"show":"זוֹג","say":"zog","kind":"made"},
  {"show":"זוֹד","say":"zod","kind":"made"}
 ],
 "B:חוֹ": [
  {"show":"אִחוֹ","say":"ee-cho","kind":"made"},
  {"show":"חוֹב","say":"chov","kind":"made"},
  {"show":"חוֹג","say":"chog","kind":"made"},
  {"show":"חוֹד","say":"chod","kind":"made"}
 ],
 "B:טוֹ": [
  {"show":"אִטוֹ","say":"ee-to","kind":"made"},
  {"show":"טוֹג","say":"tog","kind":"made"}
 ],
 "B:כּוֹ": [
  {"show":"כּוֹב","say":"kov","kind":"made"},
  {"show":"כּוֹג","say":"kog","kind":"made"},
  {"show":"כּוֹד","say":"kod","kind":"made"},
  {"show":"כּוֹז","say":"koz","kind":"made"}
 ],
 "B:כוֹ": [
  {"show":"לָכוֹלָ","say":"law-cho-law","kind":"made"},
  {"show":"מָכוֹלָ","say":"maw-cho-law","kind":"made"},
  {"show":"סָכוֹלָ","say":"saw-cho-law","kind":"made"},
  {"show":"לָכוֹ","say":"law-cho","kind":"made"},
  {"show":"מָכוֹ","say":"maw-cho","kind":"made"},
  {"show":"סָכוֹ","say":"saw-cho","kind":"made"},
  {"show":"אִכוֹ","say":"ee-cho","kind":"made"},
  {"show":"אִכוֹב","say":"ee-chov","kind":"made"},
  {"show":"אִכוֹג","say":"ee-chog","kind":"made"},
  {"show":"אִכוֹד","say":"ee-chod","kind":"made"},
  {"show":"אִכוֹז","say":"ee-choz","kind":"made"}
 ],
 "B:לוֹ": [
  {"show":"אִלוֹ","say":"ee-lo","kind":"made"},
  {"show":"לוֹב","say":"lov","kind":"made"},
  {"show":"לוֹג","say":"log","kind":"made"}
 ],
 "B:מוֹ": [
  {"show":"אִמוֹ","say":"ee-mo","kind":"made"},
  {"show":"מוֹב","say":"mov","kind":"made"},
  {"show":"מוֹג","say":"mog","kind":"made"},
  {"show":"מוֹד","say":"mod","kind":"made"}
 ],
 "B:נוֹ": [
  {"show":"אִנוֹ","say":"ee-no","kind":"made"},
  {"show":"נוֹב","say":"nov","kind":"made"},
  {"show":"נוֹג","say":"nog","kind":"made"},
  {"show":"נוֹד","say":"nod","kind":"made"}
 ],
 "B:עוֹ": [
  {"show":"עוֹב","say":"ov","kind":"made"},
  {"show":"עוֹג","say":"og","kind":"made"},
  {"show":"עוֹד","say":"od","kind":"made"}
 ],
 "B:פּוֹ": [
  {"show":"פּוֹב","say":"pov","kind":"made"},
  {"show":"פּוֹג","say":"pog","kind":"made"},
  {"show":"פּוֹד","say":"pod","kind":"made"},
  {"show":"פּוֹז","say":"poz","kind":"made"}
 ],
 "B:פוֹ": [
  {"show":"לָפוֹלָ","say":"law-fo-law","kind":"made"},
  {"show":"מָפוֹלָ","say":"maw-fo-law","kind":"made"},
  {"show":"סָפוֹלָ","say":"saw-fo-law","kind":"made"},
  {"show":"לָפוֹ","say":"law-fo","kind":"made"},
  {"show":"מָפוֹ","say":"maw-fo","kind":"made"},
  {"show":"סָפוֹ","say":"saw-fo","kind":"made"},
  {"show":"אִפוֹ","say":"ee-fo","kind":"made"},
  {"show":"אִפוֹב","say":"ee-fov","kind":"made"},
  {"show":"אִפוֹג","say":"ee-fog","kind":"made"},
  {"show":"אִפוֹד","say":"ee-fod","kind":"made"},
  {"show":"אִפוֹז","say":"ee-foz","kind":"made"}
 ],
 "B:צוֹ": [
  {"show":"אִצוֹ","say":"ee-tzo","kind":"made"},
  {"show":"צוֹב","say":"tzov","kind":"made"},
  {"show":"צוֹג","say":"tzog","kind":"made"},
  {"show":"צוֹד","say":"tzod","kind":"made"}
 ],
 "B:קוֹ": [
  {"show":"אִקוֹ","say":"ee-ko","kind":"made"},
  {"show":"קוֹב","say":"kov","kind":"made"},
  {"show":"קוֹג","say":"kog","kind":"made"}
 ],
 "B:רוֹ": [
  {"show":"אִרוֹ","say":"ee-ro","kind":"made"},
  {"show":"רוֹב","say":"rov","kind":"made"},
  {"show":"רוֹג","say":"rog","kind":"made"}
 ],
 "B:שׁוֹ": [
  {"show":"אִשׁוֹ","say":"ee-sho","kind":"made"},
  {"show":"שׁוֹב","say":"shov","kind":"made"},
  {"show":"שׁוֹג","say":"shog","kind":"made"}
 ],
 "B:שׂוֹ": [
  {"show":"אִשׂוֹ","say":"ee-so","kind":"made"},
  {"show":"שׂוֹב","say":"sov","kind":"made"},
  {"show":"שׂוֹג","say":"sog","kind":"made"}
 ],
 "B:תּוֹ": [
  {"show":"תּוֹב","say":"tov","kind":"made"},
  {"show":"תּוֹג","say":"tog","kind":"made"},
  {"show":"תּוֹד","say":"tod","kind":"made"}
 ],
 "B:תוֹ": [
  {"show":"נָתוֹ","say":"naw-so","kind":"made"},
  {"show":"רָתוֹ","say":"raw-so","kind":"made"},
  {"show":"לָתוֹ","say":"law-so","kind":"made"},
  {"show":"מָתוֹ","say":"maw-so","kind":"made"},
  {"show":"סָתוֹ","say":"saw-so","kind":"made"},
  {"show":"אִתוֹ","say":"ee-so","kind":"made"},
  {"show":"אִתוֹב","say":"ee-sov","kind":"made"},
  {"show":"אִתוֹג","say":"ee-sog","kind":"made"},
  {"show":"אִתוֹז","say":"ee-soz","kind":"made"},
  {"show":"אִתוֹט","say":"ee-sot","kind":"made"}
 ],
 "B:אֻ": [
  {"show":"אֻב","say":"oov","kind":"made"},
  {"show":"אֻג","say":"oog","kind":"made"},
  {"show":"אֻד","say":"ood","kind":"made"},
  {"show":"אֻז","say":"ooz","kind":"made"}
 ],
 "B:בֻּ": [
  {"show":"בֻּב","say":"boov","kind":"made"},
  {"show":"בֻּד","say":"bood","kind":"made"},
  {"show":"בֻּל","say":"bool","kind":"made"},
  {"show":"בֻּט","say":"boot","kind":"made"}
 ],
 "B:בֻ": [
  {"show":"נָבֻ","say":"naw-voo","kind":"made"},
  {"show":"רָבֻ","say":"raw-voo","kind":"made"},
  {"show":"לָבֻ","say":"law-voo","kind":"made"},
  {"show":"מָבֻ","say":"maw-voo","kind":"made"},
  {"show":"סָבֻ","say":"saw-voo","kind":"made"},
  {"show":"אִבֻב","say":"ee-voov","kind":"made"},
  {"show":"אִבֻג","say":"ee-voog","kind":"made"},
  {"show":"אִבֻד","say":"ee-vood","kind":"made"},
  {"show":"אִבֻז","say":"ee-vooz","kind":"made"},
  {"show":"אִבֻט","say":"ee-voot","kind":"made"}
 ],
 "B:גֻ": [
  {"show":"גֻּב","say":"goov","kind":"made"},
  {"show":"גֻּג","say":"goog","kind":"made"},
  {"show":"גֻּז","say":"gooz","kind":"made"}
 ],
 "B:דֻ": [
  {"show":"דֻּב","say":"doov","kind":"made"},
  {"show":"דֻּג","say":"doog","kind":"made"},
  {"show":"דֻּד","say":"dood","kind":"made"}
 ],
 "B:הֻ": [
  {"show":"הֻב","say":"hoov","kind":"made"},
  {"show":"הֻג","say":"hoog","kind":"made"},
  {"show":"הֻד","say":"hood","kind":"made"}
 ],
 "B:זֻ": [
  {"show":"זֻג","say":"zoog","kind":"made"},
  {"show":"זֻד","say":"zood","kind":"made"},
  {"show":"זֻז","say":"zooz","kind":"made"}
 ],
 "B:חֻ": [
  {"show":"חֻב","say":"choov","kind":"made"},
  {"show":"חֻג","say":"choog","kind":"made"},
  {"show":"חֻד","say":"chood","kind":"made"},
  {"show":"חֻז","say":"chooz","kind":"made"}
 ],
 "B:טֻ": [
  {"show":"טֻב","say":"toov","kind":"made"},
  {"show":"טֻג","say":"toog","kind":"made"},
  {"show":"טֻד","say":"tood","kind":"made"},
  {"show":"טֻז","say":"tooz","kind":"made"}
 ],
 "B:יֻ": [
  {"show":"יֻב","say":"yoov","kind":"made"},
  {"show":"יֻג","say":"yoog","kind":"made"},
  {"show":"יֻד","say":"yood","kind":"made"},
  {"show":"יֻז","say":"yooz","kind":"made"}
 ],
 "B:כֻּ": [
  {"show":"כֻּב","say":"koov","kind":"made"},
  {"show":"כֻּג","say":"koog","kind":"made"},
  {"show":"כֻּד","say":"kood","kind":"made"},
  {"show":"כֻּז","say":"kooz","kind":"made"}
 ],
 "B:כֻ": [
  {"show":"לָכֻלָ","say":"law-choo-law","kind":"made"},
  {"show":"מָכֻלָ","say":"maw-choo-law","kind":"made"},
  {"show":"סָכֻלָ","say":"saw-choo-law","kind":"made"},
  {"show":"אִכֻב","say":"ee-choov","kind":"made"},
  {"show":"אִכֻג","say":"ee-choog","kind":"made"},
  {"show":"אִכֻד","say":"ee-chood","kind":"made"},
  {"show":"אִכֻז","say":"ee-chooz","kind":"made"},
  {"show":"אִכֻט","say":"ee-choot","kind":"made"}
 ],
 "B:לֻ": [
  {"show":"לֻב","say":"loov","kind":"made"},
  {"show":"לֻג","say":"loog","kind":"made"},
  {"show":"לֻד","say":"lood","kind":"made"}
 ],
 "B:נֻ": [
  {"show":"נֻב","say":"noov","kind":"made"},
  {"show":"נֻג","say":"noog","kind":"made"},
  {"show":"נֻז","say":"nooz","kind":"made"},
  {"show":"נֻט","say":"noot","kind":"made"}
 ],
 "B:סֻ": [
  {"show":"סֻב","say":"soov","kind":"made"},
  {"show":"סֻג","say":"soog","kind":"made"},
  {"show":"סֻד","say":"sood","kind":"made"},
  {"show":"סֻז","say":"sooz","kind":"made"}
 ],
 "B:עֻ": [
  {"show":"עֻב","say":"oov","kind":"made"},
  {"show":"עֻג","say":"oog","kind":"made"},
  {"show":"עֻד","say":"ood","kind":"made"},
  {"show":"עֻז","say":"ooz","kind":"made"}
 ],
 "B:פֻּ": [
  {"show":"פֻּב","say":"poov","kind":"made"},
  {"show":"פֻּר","say":"poor","kind":"made"},
  {"show":"פֻּל","say":"pool","kind":"made"},
  {"show":"פֻּם","say":"poom","kind":"made"}
 ],
 "B:פֻ": [
  {"show":"לָפֻלָ","say":"law-foo-law","kind":"made"},
  {"show":"מָפֻלָ","say":"maw-foo-law","kind":"made"},
  {"show":"סָפֻלָ","say":"saw-foo-law","kind":"made"},
  {"show":"אִפֻב","say":"ee-foov","kind":"made"},
  {"show":"אִפֻג","say":"ee-foog","kind":"made"},
  {"show":"אִפֻד","say":"ee-food","kind":"made"},
  {"show":"אִפֻז","say":"ee-fooz","kind":"made"},
  {"show":"אִפֻט","say":"ee-foot","kind":"made"}
 ],
 "B:צֻ": [
  {"show":"צֻב","say":"tzoov","kind":"made"},
  {"show":"צֻג","say":"tzoog","kind":"made"},
  {"show":"צֻד","say":"tzood","kind":"made"},
  {"show":"צֻז","say":"tzooz","kind":"made"}
 ],
 "B:קֻ": [
  {"show":"קֻב","say":"koov","kind":"made"},
  {"show":"קֻג","say":"koog","kind":"made"},
  {"show":"קֻד","say":"kood","kind":"made"}
 ],
 "B:רֻ": [
  {"show":"רֻב","say":"roov","kind":"made"},
  {"show":"רֻג","say":"roog","kind":"made"},
  {"show":"רֻד","say":"rood","kind":"made"},
  {"show":"רֻז","say":"rooz","kind":"made"}
 ],
 "B:שֻׁ": [
  {"show":"שֻׁב","say":"shoov","kind":"made"},
  {"show":"שֻׁג","say":"shoog","kind":"made"},
  {"show":"שֻׁז","say":"shooz","kind":"made"}
 ],
 "B:שֻׂ": [
  {"show":"שֻׂב","say":"soov","kind":"made"},
  {"show":"שֻׂג","say":"soog","kind":"made"},
  {"show":"שֻׂז","say":"sooz","kind":"made"}
 ],
 "B:תֻּ": [
  {"show":"תֻּב","say":"toov","kind":"made"},
  {"show":"תֻּג","say":"toog","kind":"made"},
  {"show":"תֻּד","say":"tood","kind":"made"},
  {"show":"תֻּז","say":"tooz","kind":"made"}
 ],
 "B:תֻ": [
  {"show":"רָתֻ","say":"raw-soo","kind":"made"},
  {"show":"לָתֻ","say":"law-soo","kind":"made"},
  {"show":"סָתֻ","say":"saw-soo","kind":"made"},
  {"show":"נָתֻ","say":"naw-soo","kind":"made"},
  {"show":"אִתֻב","say":"ee-soov","kind":"made"},
  {"show":"אִתֻג","say":"ee-soog","kind":"made"},
  {"show":"אִתֻד","say":"ee-sood","kind":"made"}
 ],
 "B:בּוּ": [
  {"show":"בּוּב","say":"boov","kind":"made"},
  {"show":"בּוּד","say":"bood","kind":"made"},
  {"show":"בּוּל","say":"bool","kind":"made"},
  {"show":"בּוּט","say":"boot","kind":"made"}
 ],
 "B:בוּ": [
  {"show":"נָבוּ","say":"naw-voo","kind":"made"},
  {"show":"רָבוּ","say":"raw-voo","kind":"made"},
  {"show":"לָבוּ","say":"law-voo","kind":"made"},
  {"show":"מָבוּ","say":"maw-voo","kind":"made"},
  {"show":"סָבוּ","say":"saw-voo","kind":"made"},
  {"show":"אִבוּ","say":"ee-voo","kind":"made"},
  {"show":"אִבוּב","say":"ee-voov","kind":"made"},
  {"show":"אִבוּג","say":"ee-voog","kind":"made"}
 ],
 "B:גוּ": [
  {"show":"אִגוּ","say":"ee-goo","kind":"made"},
  {"show":"גּוּב","say":"goov","kind":"made"},
  {"show":"גּוּג","say":"goog","kind":"made"}
 ],
 "B:דוּ": [
  {"show":"אִדוּ","say":"ee-doo","kind":"made"},
  {"show":"דּוּב","say":"doov","kind":"made"},
  {"show":"דּוּג","say":"doog","kind":"made"},
  {"show":"דּוּד","say":"dood","kind":"made"}
 ],
 "B:הוּ": [
  {"show":"אִהוּ","say":"ee-hoo","kind":"made"},
  {"show":"הוּב","say":"hoov","kind":"made"},
  {"show":"הוּג","say":"hoog","kind":"made"}
 ],
 "B:זוּ": [
  {"show":"אִזוּ","say":"ee-zoo","kind":"made"},
  {"show":"זוּב","say":"zoov","kind":"made"},
  {"show":"זוּג","say":"zoog","kind":"made"}
 ],
 "B:חוּ": [
  {"show":"אִחוּ","say":"ee-choo","kind":"made"},
  {"show":"חוּב","say":"choov","kind":"made"},
  {"show":"חוּג","say":"choog","kind":"made"}
 ],
 "B:טוּ": [
  {"show":"אִטוּ","say":"ee-too","kind":"made"},
  {"show":"טוּב","say":"toov","kind":"made"},
  {"show":"טוּג","say":"toog","kind":"made"},
  {"show":"טוּד","say":"tood","kind":"made"}
 ],
 "B:יוּ": [
  {"show":"אִיוּ","say":"ee-yoo","kind":"made"},
  {"show":"יוּב","say":"yoov","kind":"made"},
  {"show":"יוּג","say":"yoog","kind":"made"}
 ],
 "B:כּוּ": [
  {"show":"כּוּב","say":"koov","kind":"made"},
  {"show":"כּוּג","say":"koog","kind":"made"},
  {"show":"כּוּד","say":"kood","kind":"made"},
  {"show":"כּוּז","say":"kooz","kind":"made"}
 ],
 "B:כוּ": [
  {"show":"לָכוּלָ","say":"law-choo-law","kind":"made"},
  {"show":"מָכוּלָ","say":"maw-choo-law","kind":"made"},
  {"show":"סָכוּלָ","say":"saw-choo-law","kind":"made"},
  {"show":"לָכוּ","say":"law-choo","kind":"made"},
  {"show":"מָכוּ","say":"maw-choo","kind":"made"},
  {"show":"סָכוּ","say":"saw-choo","kind":"made"},
  {"show":"אִכוּ","say":"ee-choo","kind":"made"},
  {"show":"אִכוּב","say":"ee-choov","kind":"made"},
  {"show":"אִכוּג","say":"ee-choog","kind":"made"},
  {"show":"אִכוּד","say":"ee-chood","kind":"made"},
  {"show":"אִכוּז","say":"ee-chooz","kind":"made"}
 ],
 "B:לוּ": [
  {"show":"אִלוּ","say":"ee-loo","kind":"made"},
  {"show":"לוּב","say":"loov","kind":"made"},
  {"show":"לוּג","say":"loog","kind":"made"},
  {"show":"לוּד","say":"lood","kind":"made"}
 ],
 "B:מוּ": [
  {"show":"אִמוּ","say":"ee-moo","kind":"made"},
  {"show":"מוּב","say":"moov","kind":"made"},
  {"show":"מוּג","say":"moog","kind":"made"},
  {"show":"מוּד","say":"mood","kind":"made"}
 ],
 "B:נוּ": [
  {"show":"אִנוּ","say":"ee-noo","kind":"made"},
  {"show":"נוּב","say":"noov","kind":"made"},
  {"show":"נוּג","say":"noog","kind":"made"}
 ],
 "B:סוּ": [
  {"show":"אִסוּ","say":"ee-soo","kind":"made"},
  {"show":"סוּב","say":"soov","kind":"made"},
  {"show":"סוּג","say":"soog","kind":"made"}
 ],
 "B:עוּ": [
  {"show":"עוּב","say":"oov","kind":"made"},
  {"show":"עוּג","say":"oog","kind":"made"},
  {"show":"עוּד","say":"ood","kind":"made"},
  {"show":"עוּז","say":"ooz","kind":"made"}
 ],
 "B:פּוּ": [
  {"show":"פּוּב","say":"poov","kind":"made"},
  {"show":"פּוּם","say":"poom","kind":"made"},
  {"show":"פּוּל","say":"pool","kind":"made"}
 ],
 "B:פוּ": [
  {"show":"לָפוּלָ","say":"law-foo-law","kind":"made"},
  {"show":"מָפוּלָ","say":"maw-foo-law","kind":"made"},
  {"show":"סָפוּלָ","say":"saw-foo-law","kind":"made"},
  {"show":"לָפוּ","say":"law-foo","kind":"made"},
  {"show":"מָפוּ","say":"maw-foo","kind":"made"},
  {"show":"סָפוּ","say":"saw-foo","kind":"made"},
  {"show":"אִפוּ","say":"ee-foo","kind":"made"},
  {"show":"אִפוּב","say":"ee-foov","kind":"made"},
  {"show":"אִפוּג","say":"ee-foog","kind":"made"},
  {"show":"אִפוּד","say":"ee-food","kind":"made"}
 ],
 "B:צוּ": [
  {"show":"אִצוּ","say":"ee-tzoo","kind":"made"},
  {"show":"צוּב","say":"tzoov","kind":"made"},
  {"show":"צוּג","say":"tzoog","kind":"made"}
 ],
 "B:קוּ": [
  {"show":"אִקוּ","say":"ee-koo","kind":"made"},
  {"show":"קוּב","say":"koov","kind":"made"},
  {"show":"קוּג","say":"koog","kind":"made"},
  {"show":"קוּד","say":"kood","kind":"made"}
 ],
 "B:רוּ": [
  {"show":"אִרוּ","say":"ee-roo","kind":"made"},
  {"show":"רוּב","say":"roov","kind":"made"}
 ],
 "B:שׁוּ": [
  {"show":"אִשׁוּ","say":"ee-shoo","kind":"made"},
  {"show":"שׁוּב","say":"shoov","kind":"made"}
 ],
 "B:שׂוּ": [
  {"show":"אִשׂוּ","say":"ee-soo","kind":"made"},
  {"show":"שׂוּב","say":"soov","kind":"made"},
  {"show":"שׂוּג","say":"soog","kind":"made"},
  {"show":"שׂוּד","say":"sood","kind":"made"}
 ],
 "B:תּוּ": [
  {"show":"תּוּב","say":"toov","kind":"made"},
  {"show":"תּוּג","say":"toog","kind":"made"},
  {"show":"תּוּד","say":"tood","kind":"made"}
 ],
 "B:תוּ": [
  {"show":"נָתוּ","say":"naw-soo","kind":"made"},
  {"show":"רָתוּ","say":"raw-soo","kind":"made"},
  {"show":"לָתוּ","say":"law-soo","kind":"made"},
  {"show":"מָתוּ","say":"maw-soo","kind":"made"},
  {"show":"סָתוּ","say":"saw-soo","kind":"made"},
  {"show":"אִתוּ","say":"ee-soo","kind":"made"},
  {"show":"אִתוּב","say":"ee-soov","kind":"made"},
  {"show":"אִתוּג","say":"ee-soog","kind":"made"},
  {"show":"אִתוּד","say":"ee-sood","kind":"made"}
 ],
 "B:וַ": [
  {"show":"וַדָ","say":"va-daw","kind":"made"},
  {"show":"וַזָ","say":"va-zaw","kind":"made"}
 ],
 "B:זַ": [
  {"show":"זַדָ","say":"za-daw","kind":"made"},
  {"show":"זַזָ","say":"za-zaw","kind":"made"}
 ],
 "B:חַ": [
  {"show":"חַדָ","say":"cha-daw","kind":"made"},
  {"show":"חַזָ","say":"cha-zaw","kind":"made"}
 ],
 "B:טַ": [
  {"show":"טַדָ","say":"ta-daw","kind":"made"},
  {"show":"טַזָ","say":"ta-zaw","kind":"made"}
 ],
 "B:יָ": [
  {"show":"יָלָ","say":"yaw-law","kind":"made"},
  {"show":"לָיָלָ","say":"law-yaw-law","kind":"made"}
 ],
 "B:יַ": [
  {"show":"יַלָ","say":"ya-law","kind":"made"},
  {"show":"לָיַלָ","say":"law-ya-law","kind":"made"},
  {"show":"לָיַדָ","say":"law-ya-daw","kind":"made"}
 ],
 "B:ךָ": [
  {"show":"לַךָ","say":"la-chaw","kind":"made"}
 ],
 "B:לַ": [
  {"show":"לַלָ","say":"la-law","kind":"made"},
  {"show":"לָלַלָ","say":"law-la-law","kind":"made"}
 ],
 "B:מָ": [
  {"show":"מָלָ","say":"maw-law","kind":"made"},
  {"show":"לָמָלָ","say":"law-maw-law","kind":"made"}
 ],
 "B:מַ": [
  {"show":"מַלָ","say":"ma-law","kind":"made"},
  {"show":"לָמַלָ","say":"law-ma-law","kind":"made"}
 ],
 "B:נָ": [
  {"show":"נָלָ","say":"naw-law","kind":"made"},
  {"show":"לָנָלָ","say":"law-naw-law","kind":"made"}
 ],
 "B:נַ": [
  {"show":"נַלָ","say":"na-law","kind":"made"},
  {"show":"לָנַלָ","say":"law-na-law","kind":"made"}
 ],
 "B:סָ": [
  {"show":"סָלָ","say":"saw-law","kind":"made"},
  {"show":"לָסָלָ","say":"law-saw-law","kind":"made"}
 ],
 "B:סַ": [
  {"show":"סַלָ","say":"sa-law","kind":"made"},
  {"show":"לָסַלָ","say":"law-sa-law","kind":"made"}
 ],
 "B:עָ": [
  {"show":"עָלָ","say":"aw-law","kind":"made"},
  {"show":"עָרָ","say":"aw-raw","kind":"made"}
 ],
 "B:עַ": [
  {"show":"עַלָ","say":"a-law","kind":"made"},
  {"show":"עַרָ","say":"a-raw","kind":"made"},
  {"show":"עַדָ","say":"a-daw","kind":"made"}
 ],
 "B:צַ": [
  {"show":"צַלָ","say":"tza-law","kind":"made"},
  {"show":"לָצַלָ","say":"law-tza-law","kind":"made"}
 ],
 "B:קָ": [
  {"show":"קָלָ","say":"kaw-law","kind":"made"},
  {"show":"לָקָלָ","say":"law-kaw-law","kind":"made"}
 ],
 "B:קַ": [
  {"show":"קַלָ","say":"ka-law","kind":"made"},
  {"show":"לָקַלָ","say":"law-ka-law","kind":"made"}
 ],
 "B:רָ": [
  {"show":"רָלָ","say":"raw-law","kind":"made"},
  {"show":"לָרָלָ","say":"law-raw-law","kind":"made"}
 ],
 "B:רַ": [
  {"show":"רַלָ","say":"ra-law","kind":"made"},
  {"show":"לָרַלָ","say":"law-ra-law","kind":"made"}
 ],
 "B:שָׁ": [
  {"show":"שָׁלָ","say":"shaw-law","kind":"made"},
  {"show":"לָשָׁלָ","say":"law-shaw-law","kind":"made"}
 ],
 "B:שַׁ": [
  {"show":"שַׁלָ","say":"sha-law","kind":"made"},
  {"show":"לָשַׁלָ","say":"law-sha-law","kind":"made"}
 ],
 "B:בַ": [
  {"show":"נָבַ","say":"naw-vah","kind":"made"},
  {"show":"רָבַ","say":"raw-vah","kind":"made"},
  {"show":"לָבַ","say":"law-vah","kind":"made"},
  {"show":"מָבַ","say":"maw-vah","kind":"made"},
  {"show":"סָבַ","say":"saw-vah","kind":"made"},
  {"show":"לָבַלָ","say":"law-va-law","kind":"made"},
  {"show":"לָבַרָ","say":"law-va-raw","kind":"made"},
  {"show":"לָבַדָ","say":"law-va-daw","kind":"made"}
 ],
 "B:כַ": [
  {"show":"מָכַלָ","say":"maw-cha-law","kind":"made"},
  {"show":"סָכַלָ","say":"saw-cha-law","kind":"made"},
  {"show":"נָכַלָ","say":"naw-cha-law","kind":"made"},
  {"show":"לָכַלָ","say":"law-cha-law","kind":"made"},
  {"show":"לָכַרָ","say":"law-cha-raw","kind":"made"},
  {"show":"לָכַדָ","say":"law-cha-daw","kind":"made"}
 ],
 "B:פַ": [
  {"show":"מָפַלָ","say":"maw-fa-law","kind":"made"},
  {"show":"סָפַלָ","say":"saw-fa-law","kind":"made"},
  {"show":"נָפַלָ","say":"naw-fa-law","kind":"made"},
  {"show":"לָפַלָ","say":"law-fa-law","kind":"made"},
  {"show":"לָפַרָ","say":"law-fa-raw","kind":"made"},
  {"show":"לָפַדָ","say":"law-fa-daw","kind":"made"}
 ],
 "B:שַׂ": [
  {"show":"שַׂלָ","say":"sa-law","kind":"made"},
  {"show":"לָשַׂלָ","say":"law-sa-law","kind":"made"},
  {"show":"לָשַׂרָ","say":"law-sa-raw","kind":"made"}
 ],
 "B:תָ": [
  {"show":"לָתָ","say":"law-saw","kind":"made"},
  {"show":"נָתָ","say":"naw-saw","kind":"made"},
  {"show":"רָתָ","say":"raw-saw","kind":"made"},
  {"show":"לָתָלָ","say":"law-saw-law","kind":"made"},
  {"show":"לַתָ","say":"la-saw","kind":"made"}
 ],
 "B:תַ": [
  {"show":"רָתַ","say":"raw-sah","kind":"made"},
  {"show":"לָתַ","say":"law-sah","kind":"made"},
  {"show":"סָתַ","say":"saw-sah","kind":"made"},
  {"show":"נָתַ","say":"naw-sah","kind":"made"},
  {"show":"לָתַלָ","say":"law-sa-law","kind":"made"},
  {"show":"לָתַרָ","say":"law-sa-raw","kind":"made"},
  {"show":"לָתַדָ","say":"law-sa-daw","kind":"made"}
 ],
 "B:כָּ": [
  {"show":"כָּלָ","say":"kaw-law","kind":"made"},
  {"show":"כָּדָ","say":"kaw-daw","kind":"made"}
 ],
 "B:כַּ": [
  {"show":"כַּלָ","say":"ka-law","kind":"made"},
  {"show":"כַּדָ","say":"ka-daw","kind":"made"}
 ],
 "B:פָּ": [
  {"show":"פָּלָ","say":"paw-law","kind":"made"},
  {"show":"פָּרָ","say":"paw-raw","kind":"made"}
 ],
 "B:פַּ": [
  {"show":"פַּלָ","say":"pa-law","kind":"made"},
  {"show":"פַּרָ","say":"pa-raw","kind":"made"}
 ],
 "B:תָּ": [
  {"show":"תָּלָ","say":"taw-law","kind":"made"},
  {"show":"תָּרָ","say":"taw-raw","kind":"made"}
 ],
 "B:תַּ": [
  {"show":"תַּלָ","say":"ta-law","kind":"made"},
  {"show":"תַּרָ","say":"ta-raw","kind":"made"}
 ]
};
/* NOT ALONE (ITEMS 2026-12-17): beats the system must never show by themselves (system.js poolOf builds a lone beat for a B: skill).
   A printed page never has an end letter alone with a nekudah or a lone וֹ; and a few lone beats sound rude in English (the RUDE list
   in tools/item-check.js). They are still read inside words (the lists and the BANK). tests/check-items.js keeps this list whole. */
const NOT_ALONE = ['ךָ','םָ','ןָ','ףָ','ץָ','ךַ','םַ','ןַ','ףַ','ץַ','וֹ','וּ','וֻ','פִּ','פֻּ','פּוּ','גֵּ'].map(w=>w.normalize('NFC'));
Object.assign(ITEMS, CHUMASH);   // the Chumash Hall's lessons (course.js land 9) read these like every other lesson
const API = {ITEMS, BANK, CHUMASH, CHUMASH_NEXT, NOT_ALONE, LESSONS: ITEMS, of: id => ITEMS[id] || null};   // LESSONS: the name SPINE's system.js reads
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.KriahItems = API;
})(typeof self !== 'undefined' ? self : this);
