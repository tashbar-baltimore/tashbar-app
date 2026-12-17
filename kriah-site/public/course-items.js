/* Kriyah Kingdom: THE FIXED ITEM LISTS (THE ONE SYSTEM, PROMPT B6 and B9; ITEMS seat).
   Every item a boy reads in a lesson comes from here: nothing is made up at random on the day. Each list was proposed by
   tools/draft-course-items.js once, then read and checked by hand, letter by letter and nekudah by nekudah (Ashkenazi),
   and frozen. CHANGE ITEMS HERE, by hand, and run node kriah-site/tests/check-items.js; never re-run the draft maker.
   Per lesson (key = the lesson's lasting id in course.js): wedo (with the guide), youdo (he reads, 8+), check (6+, none
   from his you-do), check2 (a second check, 6+, for when the lesson comes back).
   An item: show (what he sees), say (how it sounds, for the grown-up), kind:
     beat (one letter with its nekudah) | made (a made-up word, printed-page rules) | real (a real word; mean = its meaning)
     | row (beats or words in a row, read one by one) | name (say the letter's name) | part / line (siddur)
     | pick (the grown-up asks "ask"; he points to "answer"; the other one is its look-alike). */
(function(root){
"use strict";
const ITEMS = {
 "n:kometz+א+בּ": {
  wedo: [
    {"show":"אָ","say":"aw","kind":"beat"},
    {"show":"בָּ","say":"baw","kind":"beat"},
    {"show":"בָּאָ","say":"baw-aw","kind":"made"}
  ],
  youdo: [
    {"show":"בָּ  אָ","say":"baw aw","kind":"row"},
    {"show":"אָ  בָּ","say":"aw baw","kind":"row"},
    {"show":"בָּ  אָ  בָּ","say":"baw aw baw","kind":"row"},
    {"show":"אָ  בָּ  אָ","say":"aw baw aw","kind":"row"},
    {"show":"בָּאָ  בָּ","say":"baw-aw baw","kind":"row"},
    {"show":"א","say":"Alef","kind":"name"},
    {"show":"בּ","say":"Beis","kind":"name"},
    {"show":"בּ   כּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"}
  ],
  check: [
    {"show":"אָ  בָּאָ","say":"aw baw-aw","kind":"row"},
    {"show":"בָּ  בָּאָ","say":"baw baw-aw","kind":"row"},
    {"show":"כּ   בּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"א   בּ","say":"Alef","kind":"pick","ask":"Which one is Alef?","answer":"א"},
    {"show":"אָ   בָּ","say":"baw","kind":"pick","ask":"Which one says \"baw\"?","answer":"בָּ"},
    {"show":"בָּ   אָ","say":"aw","kind":"pick","ask":"Which one says \"aw\"?","answer":"אָ"}
  ],
  check2: [
    {"show":"בָּאָ  אָ","say":"baw-aw aw","kind":"row"},
    {"show":"בָּאָ  בָּאָ","say":"baw-aw baw-aw","kind":"row"},
    {"show":"בּ   א","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"בּ   כּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"בָּ   אָ","say":"baw","kind":"pick","ask":"Which one says \"baw\"?","answer":"בָּ"},
    {"show":"בָּ  בָּ  אָ","say":"baw baw aw","kind":"row"}
  ],
 },
 "n:ב": {
  wedo: [
    {"show":"בָּבָ","say":"baw-vaw","kind":"made"},
    {"show":"אָבָ","say":"aw-vaw","kind":"made"},
    {"show":"בּ   ב","say":"Beis, Veis","kind":"name"}
  ],
  youdo: [
    {"show":"בָּבָ","say":"baw-vaw","kind":"made"},
    {"show":"אָבָ","say":"aw-vaw","kind":"made"},
    {"show":"בָּאָבָ","say":"baw-aw-vaw","kind":"made"},
    {"show":"בָּבָאָ","say":"baw-vaw-aw","kind":"made"},
    {"show":"אָבָאָ","say":"aw-vaw-aw","kind":"made"},
    {"show":"ב","say":"Veis","kind":"name"},
    {"show":"ב   בּ","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"בָּ  אָבָ","say":"baw aw-vaw","kind":"row"}
  ],
  check: [
    {"show":"אָבָ  בָּבָ","say":"aw-vaw baw-vaw","kind":"row"},
    {"show":"בָּאָבָ  אָ","say":"baw-aw-vaw aw","kind":"row"},
    {"show":"בּ   ב","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"ב   כ","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"בָּבָ   אָבָ","say":"aw-vaw","kind":"pick","ask":"Which one says \"aw-vaw\"?","answer":"אָבָ"},
    {"show":"ב","say":"Veis","kind":"name"}
  ],
  check2: [
    {"show":"בָּבָאָ  בָּ","say":"baw-vaw-aw baw","kind":"row"},
    {"show":"אָבָאָ  בָּבָ","say":"aw-vaw-aw baw-vaw","kind":"row"},
    {"show":"כ   ב","say":"Veis","kind":"pick","ask":"Which one is Veis?","answer":"ב"},
    {"show":"ב   בּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"אָבָ   בָּבָ","say":"baw-vaw","kind":"pick","ask":"Which one says \"baw-vaw\"?","answer":"בָּבָ"},
    {"show":"בָּ  בָּבָ  אָבָ","say":"baw baw-vaw aw-vaw","kind":"row"}
  ],
 },
 "n:ג": {
  wedo: [
    {"show":"גָּ","say":"gaw","kind":"beat"},
    {"show":"גָּבָ","say":"gaw-vaw","kind":"made"},
    {"show":"בָּגָ","say":"baw-gaw","kind":"made"}
  ],
  youdo: [
    {"show":"גָּאָ","say":"gaw-aw","kind":"made"},
    {"show":"אָגָ","say":"aw-gaw","kind":"made"},
    {"show":"גָּבָאָ","say":"gaw-vaw-aw","kind":"made"},
    {"show":"בָּגָאָ","say":"baw-gaw-aw","kind":"made"},
    {"show":"גָּ  בָּ  אָ","say":"gaw baw aw","kind":"row"},
    {"show":"ג","say":"Gimmel","kind":"name"},
    {"show":"ג   נ","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"אָגָ  גָּבָ","say":"aw-gaw gaw-vaw","kind":"row"}
  ],
  check: [
    {"show":"אָבָגָ","say":"aw-vaw-gaw","kind":"made"},
    {"show":"גָּבָ  בָּגָ","say":"gaw-vaw baw-gaw","kind":"row"},
    {"show":"בָּ  גָּ  אָבָ","say":"baw gaw aw-vaw","kind":"row"},
    {"show":"נ   ג","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"גָּ   בָּ","say":"gaw","kind":"pick","ask":"Which one says \"gaw\"?","answer":"גָּ"},
    {"show":"ג","say":"Gimmel","kind":"name"}
  ],
  check2: [
    {"show":"גָּאָבָ","say":"gaw-aw-vaw","kind":"made"},
    {"show":"אָגָ  בָּבָ","say":"aw-gaw baw-vaw","kind":"row"},
    {"show":"גָּ  אָבָ  בָּגָ","say":"gaw aw-vaw baw-gaw","kind":"row"},
    {"show":"ג   ו","say":"Gimmel","kind":"pick","ask":"Which one is Gimmel?","answer":"ג"},
    {"show":"בָּגָ   גָּבָ","say":"gaw-vaw","kind":"pick","ask":"Which one says \"gaw-vaw\"?","answer":"גָּבָ"},
    {"show":"גָּאָ  אָגָ","say":"gaw-aw aw-gaw","kind":"row"}
  ],
 },
 "n:closed": {
  wedo: [
    {"show":"אָב","say":"awv","kind":"real","mean":"a father"},
    {"show":"בָּג","say":"bawg","kind":"made"},
    {"show":"אָגָב","say":"aw-gawv","kind":"made"}
  ],
  youdo: [
    {"show":"גָּג","say":"gawg","kind":"real","mean":"a roof"},
    {"show":"אָג","say":"awg","kind":"made"},
    {"show":"אָגָב  אָבָג  גָּב","say":"aw-gawv aw-vawg gawv","kind":"row"},
    {"show":"אָבָג  אָגָב  אָג","say":"aw-vawg aw-gawv awg","kind":"row"},
    {"show":"בָּאָג  בָּג  בָּ","say":"baw-awg bawg baw","kind":"row"},
    {"show":"בָּג  אָ  אָגָב","say":"bawg aw aw-gawv","kind":"row"},
    {"show":"גָּב  אָבָג  אָ","say":"gawv aw-vawg aw","kind":"row"},
    {"show":"גָּב  אָגָב  בָּ","say":"gawv aw-gawv baw","kind":"row"}
  ],
  check: [
    {"show":"אָבָג","say":"aw-vawg","kind":"made"},
    {"show":"גָּב","say":"gawv","kind":"made"},
    {"show":"בָּאָג","say":"baw-awg","kind":"made"},
    {"show":"גָּאָב","say":"gaw-awv","kind":"made"},
    {"show":"בָּבָג","say":"baw-vawg","kind":"made"},
    {"show":"בָּגָג","say":"baw-gawg","kind":"made"}
  ],
  check2: [
    {"show":"בָּגָב","say":"baw-gawv","kind":"made"},
    {"show":"גָּבָב","say":"gaw-vawv","kind":"made"},
    {"show":"בָּב","say":"bawv","kind":"made"},
    {"show":"בָּבָב","say":"baw-vawv","kind":"made"},
    {"show":"אָבָב","say":"aw-vawv","kind":"made"},
    {"show":"גָּגָג","say":"gaw-gawg","kind":"made"}
  ],
 },
 "n:ד": {
  wedo: [
    {"show":"דָּ","say":"daw","kind":"beat"},
    {"show":"דָּג","say":"dawg","kind":"real","mean":"a fish"},
    {"show":"אָדָג","say":"aw-dawg","kind":"made"}
  ],
  youdo: [
    {"show":"דָּגָ","say":"daw-gaw","kind":"made"},
    {"show":"גָּדָב","say":"gaw-dawv","kind":"made"},
    {"show":"ד","say":"Daled","kind":"name"},
    {"show":"ד   ר","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"בָּ  אָ  דָּ","say":"baw aw daw","kind":"row"},
    {"show":"אָ  דָּ  גָּ","say":"aw daw gaw","kind":"row"},
    {"show":"גָּ  בָּ  דָּ","say":"gaw baw daw","kind":"row"},
    {"show":"אָ  דָּ  בָּ","say":"aw daw baw","kind":"row"}
  ],
  check: [
    {"show":"גָּבָד","say":"gaw-vawd","kind":"made"},
    {"show":"דָּבָ","say":"daw-vaw","kind":"made"},
    {"show":"דָּבָג","say":"daw-vawg","kind":"made"},
    {"show":"ר   ד","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"בָּדָג","say":"baw-dawg","kind":"made"},
    {"show":"דָּגָב","say":"daw-gawv","kind":"made"}
  ],
  check2: [
    {"show":"אָד","say":"awd","kind":"made"},
    {"show":"בָּדָ","say":"baw-daw","kind":"made"},
    {"show":"אָדָ","say":"aw-daw","kind":"made"},
    {"show":"אָבָד","say":"aw-vawd","kind":"made"},
    {"show":"דָּב","say":"dawv","kind":"made"},
    {"show":"אָדָב","say":"aw-dawv","kind":"made"}
  ],
 },
 "n:ה": {
  wedo: [
    {"show":"הָ","say":"haw","kind":"beat"},
    {"show":"הָג","say":"hawg","kind":"made"},
    {"show":"גָּהָב","say":"gaw-hawv","kind":"made"}
  ],
  youdo: [
    {"show":"גָּהָ","say":"gaw-haw","kind":"made"},
    {"show":"ה","say":"Hei","kind":"name"},
    {"show":"ה   ח","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"גָּ  הָ  דָּ","say":"gaw haw daw","kind":"row"},
    {"show":"דָּ  הָ  בָּ","say":"daw haw baw","kind":"row"},
    {"show":"גָּ  דָּ  הָ","say":"gaw daw haw","kind":"row"},
    {"show":"אָ  בָּ  הָ","say":"aw baw haw","kind":"row"},
    {"show":"הָ  גָּ  דָּ","say":"haw gaw daw","kind":"row"}
  ],
  check: [
    {"show":"הָד","say":"hawd","kind":"made"},
    {"show":"בָּהָ","say":"baw-haw","kind":"made"},
    {"show":"הָדָ","say":"haw-daw","kind":"made"},
    {"show":"ח   ה","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"הָדָג","say":"haw-dawg","kind":"made"},
    {"show":"גָּהָד","say":"gaw-hawd","kind":"made"}
  ],
  check2: [
    {"show":"הָדָב","say":"haw-dawv","kind":"made"},
    {"show":"הָבָג","say":"haw-vawg","kind":"made"},
    {"show":"אָהָ","say":"aw-haw","kind":"made"},
    {"show":"הָבָד","say":"haw-vawd","kind":"made"},
    {"show":"אָהָד","say":"aw-hawd","kind":"made"},
    {"show":"בָּהָד","say":"baw-hawd","kind":"made"}
  ],
 },
 "n:ו": {
  wedo: [
    {"show":"וָ","say":"vaw","kind":"beat"},
    {"show":"וָו","say":"vawv","kind":"real","mean":"a hook"},
    {"show":"וָדָ","say":"vaw-daw","kind":"made"}
  ],
  youdo: [
    {"show":"וָג","say":"vawg","kind":"made"},
    {"show":"בָּוָ","say":"baw-vaw","kind":"made"},
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"ו   ז","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"וָ  בָּ  אָ","say":"vaw baw aw","kind":"row"},
    {"show":"וָ  אָ  הָ","say":"vaw aw haw","kind":"row"},
    {"show":"בָּ  וָ  אָ","say":"baw vaw aw","kind":"row"},
    {"show":"אָ  וָ  גָּ","say":"aw vaw gaw","kind":"row"}
  ],
  check: [
    {"show":"אָוָד","say":"aw-vawd","kind":"made"},
    {"show":"בָּוָד","say":"baw-vawd","kind":"made"},
    {"show":"גָּוָ","say":"gaw-vaw","kind":"made"},
    {"show":"ז   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"גָּוָד","say":"gaw-vawd","kind":"made"},
    {"show":"דָּוָג","say":"daw-vawg","kind":"made"}
  ],
  check2: [
    {"show":"וָד","say":"vawd","kind":"made"},
    {"show":"וָגָב","say":"vaw-gawv","kind":"made"},
    {"show":"וָהָד","say":"vaw-hawd","kind":"made"},
    {"show":"אָוָג","say":"aw-vawg","kind":"made"},
    {"show":"וָדָג","say":"vaw-dawg","kind":"made"},
    {"show":"וָבָד","say":"vaw-vawd","kind":"made"}
  ],
 },
 "n:ז": {
  wedo: [
    {"show":"זָ","say":"zaw","kind":"beat"},
    {"show":"זָז","say":"zawz","kind":"real","mean":"moves"},
    {"show":"דָּגָז","say":"daw-gawz","kind":"made"}
  ],
  youdo: [
    {"show":"זָהָב","say":"zaw-hawv","kind":"real","mean":"gold"},
    {"show":"זָוָב","say":"zaw-vawv","kind":"made"},
    {"show":"בָּזָד","say":"baw-zawd","kind":"made"},
    {"show":"ז","say":"Zayin","kind":"name"},
    {"show":"ז   ו","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"בָּ  גָּ  זָ","say":"baw gaw zaw","kind":"row"},
    {"show":"הָ  זָ  דָּ","say":"haw zaw daw","kind":"row"},
    {"show":"בָּ  זָ  וָ","say":"baw zaw vaw","kind":"row"}
  ],
  check: [
    {"show":"הָזָג","say":"haw-zawg","kind":"made"},
    {"show":"וָבָז","say":"vaw-vawz","kind":"made"},
    {"show":"זָד","say":"zawd","kind":"made"},
    {"show":"ו   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"דָּבָז","say":"daw-vawz","kind":"made"},
    {"show":"דָּזָ","say":"daw-zaw","kind":"made"}
  ],
  check2: [
    {"show":"אָדָז","say":"aw-dawz","kind":"made"},
    {"show":"הָגָז","say":"haw-gawz","kind":"made"},
    {"show":"בָּהָז","say":"baw-hawz","kind":"made"},
    {"show":"וָזָ","say":"vaw-zaw","kind":"made"},
    {"show":"זָהָד","say":"zaw-hawd","kind":"made"},
    {"show":"הָזָב","say":"haw-zawv","kind":"made"}
  ],
 },
 "n:ח": {
  wedo: [
    {"show":"חָ","say":"chaw","kind":"beat"},
    {"show":"אָח","say":"awch","kind":"real","mean":"a brother"},
    {"show":"חָוָג","say":"chaw-vawg","kind":"made"}
  ],
  youdo: [
    {"show":"חָד","say":"chawd","kind":"made"},
    {"show":"בָּחָג","say":"baw-chawg","kind":"made"},
    {"show":"ח","say":"Ches","kind":"name"},
    {"show":"ח   ה","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"גָּ  בָּ  חָ","say":"gaw baw chaw","kind":"row"},
    {"show":"חָ  זָ  גָּ","say":"chaw zaw gaw","kind":"row"},
    {"show":"חָ  בָּ  הָ","say":"chaw baw haw","kind":"row"},
    {"show":"דָּ  חָ  אָ","say":"daw chaw aw","kind":"row"}
  ],
  check: [
    {"show":"וָגָח","say":"vaw-gawch","kind":"made"},
    {"show":"חָהָג","say":"chaw-hawg","kind":"made"},
    {"show":"חָז","say":"chawz","kind":"made"},
    {"show":"ה   ח","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"הָחָב","say":"haw-chawv","kind":"made"},
    {"show":"אָזָח","say":"aw-zawch","kind":"made"}
  ],
  check2: [
    {"show":"גָּחָד","say":"gaw-chawd","kind":"made"},
    {"show":"הָחָג","say":"haw-chawg","kind":"made"},
    {"show":"חָגָ","say":"chaw-gaw","kind":"made"},
    {"show":"הָח","say":"hawch","kind":"made"},
    {"show":"דָּח","say":"dawch","kind":"made"},
    {"show":"חָדָב","say":"chaw-dawv","kind":"made"}
  ],
 },
 "n:ט": {
  wedo: [
    {"show":"טָ","say":"taw","kind":"beat"},
    {"show":"טָב","say":"tawv","kind":"made"},
    {"show":"זָטָ","say":"zaw-taw","kind":"made"}
  ],
  youdo: [
    {"show":"טָוָג","say":"taw-vawg","kind":"made"},
    {"show":"ט","say":"Tes","kind":"name"},
    {"show":"ט   מ","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"טָ  וָ  בָּ","say":"taw vaw baw","kind":"row"},
    {"show":"טָ  חָ  הָ","say":"taw chaw haw","kind":"row"},
    {"show":"בָּ  טָ  גָּ","say":"baw taw gaw","kind":"row"},
    {"show":"טָ  דָּ  גָּ","say":"taw daw gaw","kind":"row"},
    {"show":"חָ  גָּ  טָ","say":"chaw gaw taw","kind":"row"}
  ],
  check: [
    {"show":"אָטָ","say":"aw-taw","kind":"made"},
    {"show":"דָּחָט","say":"daw-chawt","kind":"made"},
    {"show":"בָּהָט","say":"baw-hawt","kind":"made"},
    {"show":"מ   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"טָדָ","say":"taw-daw","kind":"made"},
    {"show":"זָטָד","say":"zaw-tawd","kind":"made"}
  ],
  check2: [
    {"show":"טָזָח","say":"taw-zawch","kind":"made"},
    {"show":"דָּטָ","say":"daw-taw","kind":"made"},
    {"show":"הָבָט","say":"haw-vawt","kind":"made"},
    {"show":"גָּבָט","say":"gaw-vawt","kind":"made"},
    {"show":"טָחָג","say":"taw-chawg","kind":"made"},
    {"show":"טָבָד","say":"taw-vawd","kind":"made"}
  ],
 },
 "check:fortress": {
  wedo: [

  ],
  youdo: [
    {"show":"גָּג","say":"gawg","kind":"real","mean":"a roof"},
    {"show":"זָהָב","say":"zaw-hawv","kind":"real","mean":"gold"},
    {"show":"אָח","say":"awch","kind":"real","mean":"a brother"},
    {"show":"וָו","say":"vawv","kind":"real","mean":"a hook"},
    {"show":"דָּג","say":"dawg","kind":"real","mean":"a fish"},
    {"show":"אָב","say":"awv","kind":"real","mean":"a father"},
    {"show":"זָז","say":"zawz","kind":"real","mean":"moves"},
    {"show":"טָהָ","say":"taw-haw","kind":"made"},
    {"show":"זָוָג","say":"zaw-vawg","kind":"made"},
    {"show":"וָוָח","say":"vaw-vawch","kind":"made"}
  ],
  check: [
    {"show":"טָהָב","say":"taw-hawv","kind":"made"},
    {"show":"וָאָט","say":"vaw-awt","kind":"made"},
    {"show":"וָטָט","say":"vaw-tawt","kind":"made"},
    {"show":"דָּדָד","say":"daw-dawd","kind":"made"},
    {"show":"חָטָ","say":"chaw-taw","kind":"made"},
    {"show":"וָזָב","say":"vaw-zawv","kind":"made"}
  ],
  check2: [
    {"show":"גָּוָט","say":"gaw-vawt","kind":"made"},
    {"show":"דָּזָד","say":"daw-zawd","kind":"made"},
    {"show":"דָּזָב","say":"daw-zawv","kind":"made"},
    {"show":"בָּוָג","say":"baw-vawg","kind":"made"},
    {"show":"טָטָח","say":"taw-tawch","kind":"made"},
    {"show":"דָּחָד","say":"daw-chawd","kind":"made"}
  ],
 },
 "n:י": {
  wedo: [
    {"show":"יָ","say":"yaw","kind":"beat"},
    {"show":"יָד","say":"yawd","kind":"real","mean":"a hand"},
    {"show":"יָט","say":"yawt","kind":"made"}
  ],
  youdo: [
    {"show":"יָוָח","say":"yaw-vawch","kind":"made"},
    {"show":"יָוָט","say":"yaw-vawt","kind":"made"},
    {"show":"י","say":"Yud","kind":"name"},
    {"show":"י   ו","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"יָ  טָ  הָ","say":"yaw taw haw","kind":"row"},
    {"show":"יָ  חָ  בָּ","say":"yaw chaw baw","kind":"row"},
    {"show":"יָ  וָ  בָּ","say":"yaw vaw baw","kind":"row"},
    {"show":"דָּ  גָּ  יָ","say":"daw gaw yaw","kind":"row"}
  ],
  check: [
    {"show":"יָגָח","say":"yaw-gawch","kind":"made"},
    {"show":"יָזָח","say":"yaw-zawch","kind":"made"},
    {"show":"וָיָז","say":"vaw-yawz","kind":"made"},
    {"show":"ו   י","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"יָגָט","say":"yaw-gawt","kind":"made"},
    {"show":"יָדָט","say":"yaw-dawt","kind":"made"}
  ],
  check2: [
    {"show":"בָּיָ","say":"baw-yaw","kind":"made"},
    {"show":"יָחָז","say":"yaw-chawz","kind":"made"},
    {"show":"הָיָד","say":"haw-yawd","kind":"made"},
    {"show":"יָחָד","say":"yaw-chawd","kind":"made"},
    {"show":"יָח","say":"yawch","kind":"made"},
    {"show":"יָטָח","say":"yaw-tawch","kind":"made"}
  ],
 },
 "n:כּ": {
  wedo: [
    {"show":"כָּ","say":"kaw","kind":"beat"},
    {"show":"כָּטָב","say":"kaw-tawv","kind":"made"},
    {"show":"כָּבָט","say":"kaw-vawt","kind":"made"}
  ],
  youdo: [
    {"show":"כָּטָד","say":"kaw-tawd","kind":"made"},
    {"show":"כּ","say":"Kaf","kind":"name"},
    {"show":"כּ   בּ","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"אָ  כָּ  חָ","say":"aw kaw chaw","kind":"row"},
    {"show":"אָ  כָּ  וָ","say":"aw kaw vaw","kind":"row"},
    {"show":"בָּ  טָ  כָּ","say":"baw taw kaw","kind":"row"},
    {"show":"אָ  כָּ  בָּ","say":"aw kaw baw","kind":"row"},
    {"show":"בָּ  דָּ  כָּ","say":"baw daw kaw","kind":"row"}
  ],
  check: [
    {"show":"כָּזָח","say":"kaw-zawch","kind":"made"},
    {"show":"כָּט","say":"kawt","kind":"made"},
    {"show":"כָּדָ","say":"kaw-daw","kind":"made"},
    {"show":"בּ   כּ","say":"Kaf","kind":"pick","ask":"Which one is Kaf?","answer":"כּ"},
    {"show":"כָּיָז","say":"kaw-yawz","kind":"made"},
    {"show":"כָּגָב","say":"kaw-gawv","kind":"made"}
  ],
  check2: [
    {"show":"כָּחָג","say":"kaw-chawg","kind":"made"},
    {"show":"כָּבָז","say":"kaw-vawz","kind":"made"},
    {"show":"כָּד","say":"kawd","kind":"made"},
    {"show":"כָּחָ","say":"kaw-chaw","kind":"made"},
    {"show":"כָּזָט","say":"kaw-zawt","kind":"made"},
    {"show":"כָּיָט","say":"kaw-yawt","kind":"made"}
  ],
 },
 "n:כ": {
  wedo: [
    {"show":"הָכָב","say":"haw-chawv","kind":"made"},
    {"show":"יָכָט","say":"yaw-chawt","kind":"made"}
  ],
  youdo: [
    {"show":"חָכָב","say":"chaw-chawv","kind":"made"},
    {"show":"כ","say":"Chaf","kind":"name"},
    {"show":"כ   ב","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"זָכָג  אָכָט  יָכָט","say":"zaw-chawg aw-chawt yaw-chawt","kind":"row"},
    {"show":"דָּ  הָ  אָכָט","say":"daw haw aw-chawt","kind":"row"},
    {"show":"הָכָב  וָ  כָּ","say":"haw-chawv vaw kaw","kind":"row"},
    {"show":"גָּכָ  דָּ  טָ","say":"gaw-chaw daw taw","kind":"row"},
    {"show":"זָכָג  חָכָב  יָ","say":"zaw-chawg chaw-chawv yaw","kind":"row"}
  ],
  check: [
    {"show":"אָכָט","say":"aw-chawt","kind":"made"},
    {"show":"גָּכָ","say":"gaw-chaw","kind":"made"},
    {"show":"זָכָג","say":"zaw-chawg","kind":"made"},
    {"show":"ב   כ","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"זָכָח","say":"zaw-chawch","kind":"made"},
    {"show":"חָכָט","say":"chaw-chawt","kind":"made"}
  ],
  check2: [
    {"show":"טָכָב","say":"taw-chawv","kind":"made"},
    {"show":"זָכָד","say":"zaw-chawd","kind":"made"},
    {"show":"בָּכָז","say":"baw-chawz","kind":"made"},
    {"show":"אָכָח","say":"aw-chawch","kind":"made"},
    {"show":"גָּכָד","say":"gaw-chawd","kind":"made"},
    {"show":"חָכָג","say":"chaw-chawg","kind":"made"}
  ],
 },
 "n:ך": {
  wedo: [
    {"show":"גָּךָ","say":"gaw-chaw","kind":"made"},
    {"show":"הָךָ","say":"haw-chaw","kind":"made"},
    {"show":"בָּאָךָ","say":"baw-aw-chaw","kind":"made"}
  ],
  youdo: [
    {"show":"זָךָ","say":"zaw-chaw","kind":"made"},
    {"show":"טָבָךָ","say":"taw-vaw-chaw","kind":"made"},
    {"show":"יָדָךָ","say":"yaw-daw-chaw","kind":"made"},
    {"show":"חָגָךָ","say":"chaw-gaw-chaw","kind":"made"},
    {"show":"דָּבָךָ","say":"daw-vaw-chaw","kind":"made"},
    {"show":"ך","say":"Chaf at the end","kind":"name"},
    {"show":"ך   ן","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"},
    {"show":"כָּ  גָּךָ","say":"kaw gaw-chaw","kind":"row"}
  ],
  check: [
    {"show":"אָחָךָ","say":"aw-chaw-chaw","kind":"made"},
    {"show":"וָזָךָ","say":"vaw-zaw-chaw","kind":"made"},
    {"show":"בָּגָךָ","say":"baw-gaw-chaw","kind":"made"},
    {"show":"כָּךָ  הָ","say":"kaw-chaw haw","kind":"row"},
    {"show":"ד   ך","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"},
    {"show":"ך","say":"Chaf at the end","kind":"name"}
  ],
  check2: [
    {"show":"הָבָךָ","say":"haw-vaw-chaw","kind":"made"},
    {"show":"יָטָךָ","say":"yaw-taw-chaw","kind":"made"},
    {"show":"גָּאָךָ","say":"gaw-aw-chaw","kind":"made"},
    {"show":"טָ  חָךָ","say":"taw chaw-chaw","kind":"row"},
    {"show":"ן   ך","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"},
    {"show":"גָּבָךָ  כָּ","say":"gaw-vaw-chaw kaw","kind":"row"}
  ],
 },
 "n:ל": {
  wedo: [
    {"show":"לָ","say":"law","kind":"beat"},
    {"show":"חָלָב","say":"chaw-lawv","kind":"real","mean":"milk"},
    {"show":"הָזָל","say":"haw-zawl","kind":"made"}
  ],
  youdo: [
    {"show":"לָטָ","say":"law-taw","kind":"made"},
    {"show":"בָּלָ","say":"baw-law","kind":"made"},
    {"show":"ל","say":"Lamed","kind":"name"},
    {"show":"ל   ך","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"דָּ  לָ  יָ","say":"daw law yaw","kind":"row"},
    {"show":"חָ  לָ  דָּ","say":"chaw law daw","kind":"row"},
    {"show":"כָּ  טָ  לָ","say":"kaw taw law","kind":"row"},
    {"show":"לָ  כָּ  אָ","say":"law kaw aw","kind":"row"}
  ],
  check: [
    {"show":"לָדָ","say":"law-daw","kind":"made"},
    {"show":"כָּלָז","say":"kaw-lawz","kind":"made"},
    {"show":"טָהָל","say":"taw-hawl","kind":"made"},
    {"show":"ך   ל","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"חָכָל","say":"chaw-chawl","kind":"made"},
    {"show":"חָבָל","say":"chaw-vawl","kind":"made"}
  ],
  check2: [
    {"show":"טָיָל","say":"taw-yawl","kind":"made"},
    {"show":"כָּלָח","say":"kaw-lawch","kind":"made"},
    {"show":"גָּחָל","say":"gaw-chawl","kind":"made"},
    {"show":"גָּלָב","say":"gaw-lawv","kind":"made"},
    {"show":"דָּבָל","say":"daw-vawl","kind":"made"},
    {"show":"כָּלָד","say":"kaw-lawd","kind":"made"}
  ],
 },
 "n:מ": {
  wedo: [
    {"show":"מָ","say":"maw","kind":"beat"},
    {"show":"גָּמָל","say":"gaw-mawl","kind":"real","mean":"a camel"},
    {"show":"מָלָט","say":"maw-lawt","kind":"made"}
  ],
  youdo: [
    {"show":"מָדָח","say":"maw-dawch","kind":"made"},
    {"show":"אָמָט","say":"aw-mawt","kind":"made"},
    {"show":"מ","say":"Mem","kind":"name"},
    {"show":"מ   ט","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"מָ  חָ  זָ","say":"maw chaw zaw","kind":"row"},
    {"show":"כָּ  יָ  מָ","say":"kaw yaw maw","kind":"row"},
    {"show":"חָ  מָ  דָּ","say":"chaw maw daw","kind":"row"},
    {"show":"אָ  מָ  זָ","say":"aw maw zaw","kind":"row"}
  ],
  check: [
    {"show":"דָּמָג","say":"daw-mawg","kind":"made"},
    {"show":"מָטָל","say":"maw-tawl","kind":"made"},
    {"show":"חָמָט","say":"chaw-mawt","kind":"made"},
    {"show":"ט   מ","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"טָמָב","say":"taw-mawv","kind":"made"},
    {"show":"מָבָד","say":"maw-vawd","kind":"made"}
  ],
  check2: [
    {"show":"מָיָט","say":"maw-yawt","kind":"made"},
    {"show":"מָיָ","say":"maw-yaw","kind":"made"},
    {"show":"אָמָז","say":"aw-mawz","kind":"made"},
    {"show":"בָּמָל","say":"baw-mawl","kind":"made"},
    {"show":"חָמָז","say":"chaw-mawz","kind":"made"},
    {"show":"מָכָג","say":"maw-chawg","kind":"made"}
  ],
 },
 "n:ם": {
  wedo: [
    {"show":"יָם","say":"yawm","kind":"real","mean":"the sea"},
    {"show":"בָּלָם","say":"baw-lawm","kind":"made"},
    {"show":"מָזָם","say":"maw-zawm","kind":"made"}
  ],
  youdo: [
    {"show":"אָדָם","say":"aw-dawm","kind":"real","mean":"a person"},
    {"show":"חָכָם","say":"chaw-chawm","kind":"real","mean":"wise"},
    {"show":"מָכָם","say":"maw-chawm","kind":"made"},
    {"show":"ם","say":"Mem at the end","kind":"name"},
    {"show":"ם   ס","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"},
    {"show":"מָזָם  מָכָם  דָּ","say":"maw-zawm maw-chawm daw","kind":"row"},
    {"show":"מָזָם  לָחָם  בָּלָם","say":"maw-zawm law-chawm baw-lawm","kind":"row"},
    {"show":"לָ  מָכָם  מָזָם","say":"law maw-chawm maw-zawm","kind":"row"}
  ],
  check: [
    {"show":"וָבָם","say":"vaw-vawm","kind":"made"},
    {"show":"לָחָם","say":"law-chawm","kind":"made"},
    {"show":"לָם","say":"lawm","kind":"made"},
    {"show":"ס   ם","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"},
    {"show":"אָם","say":"awm","kind":"made"},
    {"show":"בָּגָם","say":"baw-gawm","kind":"made"}
  ],
  check2: [
    {"show":"לָוָם","say":"law-vawm","kind":"made"},
    {"show":"יָבָם","say":"yaw-vawm","kind":"made"},
    {"show":"גָּזָם","say":"gaw-zawm","kind":"made"},
    {"show":"אָבָם","say":"aw-vawm","kind":"made"},
    {"show":"וָזָם","say":"vaw-zawm","kind":"made"},
    {"show":"חָגָם","say":"chaw-gawm","kind":"made"}
  ],
 },
 "n:נ": {
  wedo: [
    {"show":"נָ","say":"naw","kind":"beat"},
    {"show":"מָנָח","say":"maw-nawch","kind":"made"},
    {"show":"חָנָב","say":"chaw-nawv","kind":"made"}
  ],
  youdo: [
    {"show":"נָיָז","say":"naw-yawz","kind":"made"},
    {"show":"נ","say":"Nun","kind":"name"},
    {"show":"נ   ג","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"יָ  נָ  חָ","say":"yaw naw chaw","kind":"row"},
    {"show":"טָ  חָ  נָ","say":"taw chaw naw","kind":"row"},
    {"show":"כָּ  לָ  נָ","say":"kaw law naw","kind":"row"},
    {"show":"אָ  נָ  מָ","say":"aw naw maw","kind":"row"},
    {"show":"וָ  בָּ  נָ","say":"vaw baw naw","kind":"row"}
  ],
  check: [
    {"show":"לָנָד","say":"law-nawd","kind":"made"},
    {"show":"הָנָל","say":"haw-nawl","kind":"made"},
    {"show":"חָנָד","say":"chaw-nawd","kind":"made"},
    {"show":"ג   נ","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"נָהָ","say":"naw-haw","kind":"made"},
    {"show":"נָכָם","say":"naw-chawm","kind":"made"}
  ],
  check2: [
    {"show":"זָנָג","say":"zaw-nawg","kind":"made"},
    {"show":"וָנָד","say":"vaw-nawd","kind":"made"},
    {"show":"נָטָ","say":"naw-taw","kind":"made"},
    {"show":"נָוָט","say":"naw-vawt","kind":"made"},
    {"show":"נָלָט","say":"naw-lawt","kind":"made"},
    {"show":"נָטָח","say":"naw-tawch","kind":"made"}
  ],
 },
 "n:ן": {
  wedo: [
    {"show":"דָּן","say":"Dawn","kind":"real","mean":"Dan, a shevet"},
    {"show":"כָּדָן","say":"kaw-dawn","kind":"made"},
    {"show":"וָזָן","say":"vaw-zawn","kind":"made"}
  ],
  youdo: [
    {"show":"מָן","say":"mawn","kind":"real","mean":"the mon in the midbar"},
    {"show":"לָבָן","say":"law-vawn","kind":"real","mean":"white"},
    {"show":"וָלָן","say":"vaw-lawn","kind":"made"},
    {"show":"ן","say":"Nun at the end","kind":"name"},
    {"show":"ן   ו","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"וָ  נָבָן  גָּטָן","say":"vaw naw-vawn gaw-tawn","kind":"row"},
    {"show":"וָלָן  גָּ  וָ","say":"vaw-lawn gaw vaw","kind":"row"},
    {"show":"גָּטָן  גָּזָן  נָבָן","say":"gaw-tawn gaw-zawn naw-vawn","kind":"row"}
  ],
  check: [
    {"show":"גָּזָן","say":"gaw-zawn","kind":"made"},
    {"show":"נָבָן","say":"naw-vawn","kind":"made"},
    {"show":"גָּטָן","say":"gaw-tawn","kind":"made"},
    {"show":"ו   ן","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"גָּהָן","say":"gaw-hawn","kind":"made"},
    {"show":"נָלָן","say":"naw-lawn","kind":"made"}
  ],
  check2: [
    {"show":"טָהָן","say":"taw-hawn","kind":"made"},
    {"show":"כָּבָן","say":"kaw-vawn","kind":"made"},
    {"show":"נָיָן","say":"naw-yawn","kind":"made"},
    {"show":"כָּגָן","say":"kaw-gawn","kind":"made"},
    {"show":"הָבָן","say":"haw-vawn","kind":"made"},
    {"show":"יָגָן","say":"yaw-gawn","kind":"made"}
  ],
 },
 "n:ס": {
  wedo: [
    {"show":"סָ","say":"saw","kind":"beat"},
    {"show":"טָהָס","say":"taw-haws","kind":"made"},
    {"show":"טָמָס","say":"taw-maws","kind":"made"}
  ],
  youdo: [
    {"show":"זָסָט","say":"zaw-sawt","kind":"made"},
    {"show":"ס","say":"Samech","kind":"name"},
    {"show":"ס   ם","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"סָ  וָ  מָ","say":"saw vaw maw","kind":"row"},
    {"show":"סָ  מָ  טָ","say":"saw maw taw","kind":"row"},
    {"show":"חָ  יָ  סָ","say":"chaw yaw saw","kind":"row"},
    {"show":"גָּ  טָ  סָ","say":"gaw taw saw","kind":"row"},
    {"show":"וָ  סָ  דָּ","say":"vaw saw daw","kind":"row"}
  ],
  check: [
    {"show":"וָחָס","say":"vaw-chaws","kind":"made"},
    {"show":"לָבָס","say":"law-vaws","kind":"made"},
    {"show":"סָנָט","say":"saw-nawt","kind":"made"},
    {"show":"ם   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"סָכָט","say":"saw-chawt","kind":"made"},
    {"show":"מָסָן","say":"maw-sawn","kind":"made"}
  ],
  check2: [
    {"show":"מָטָס","say":"maw-taws","kind":"made"},
    {"show":"יָסָל","say":"yaw-sawl","kind":"made"},
    {"show":"סָהָז","say":"saw-hawz","kind":"made"},
    {"show":"סָזָל","say":"saw-zawl","kind":"made"},
    {"show":"לָדָס","say":"law-daws","kind":"made"},
    {"show":"סָחָט","say":"saw-chawt","kind":"made"}
  ],
 },
 "check:fortress2": {
  wedo: [

  ],
  youdo: [
    {"show":"מָן","say":"mawn","kind":"real","mean":"the mon in the midbar"},
    {"show":"אָדָם","say":"aw-dawm","kind":"real","mean":"a person"},
    {"show":"גָּמָל","say":"gaw-mawl","kind":"real","mean":"a camel"},
    {"show":"לָבָן","say":"law-vawn","kind":"real","mean":"white"},
    {"show":"חָלָב","say":"chaw-lawv","kind":"real","mean":"milk"},
    {"show":"דָּן","say":"Dawn","kind":"real","mean":"Dan, a shevet"},
    {"show":"יָם","say":"yawm","kind":"real","mean":"the sea"},
    {"show":"יָד","say":"yawd","kind":"real","mean":"a hand"},
    {"show":"חָכָם","say":"chaw-chawm","kind":"real","mean":"wise"},
    {"show":"לָטָס","say":"law-taws","kind":"made"}
  ],
  check: [
    {"show":"כָּאָג","say":"kaw-awg","kind":"made"},
    {"show":"זָסָם","say":"zaw-sawm","kind":"made"},
    {"show":"בָּהָן","say":"baw-hawn","kind":"made"},
    {"show":"נָיָס","say":"naw-yaws","kind":"made"},
    {"show":"יָטָד","say":"yaw-tawd","kind":"made"},
    {"show":"גָּמָג","say":"gaw-mawg","kind":"made"}
  ],
  check2: [
    {"show":"יָמָן","say":"yaw-mawn","kind":"made"},
    {"show":"וָמָד","say":"vaw-mawd","kind":"made"},
    {"show":"כָּחָן","say":"kaw-chawn","kind":"made"},
    {"show":"לָוָס","say":"law-vaws","kind":"made"},
    {"show":"בָּכָל","say":"baw-chawl","kind":"made"},
    {"show":"סָחָ","say":"saw-chaw","kind":"made"}
  ],
 },
 "n:ע": {
  wedo: [
    {"show":"עָ","say":"aw","kind":"beat"},
    {"show":"עָנָן","say":"aw-nawn","kind":"real","mean":"a cloud"},
    {"show":"עָנָח","say":"aw-nawch","kind":"made"}
  ],
  youdo: [
    {"show":"עָטָם","say":"aw-tawm","kind":"made"},
    {"show":"עָבָס","say":"aw-vaws","kind":"made"},
    {"show":"ע","say":"Ayin","kind":"name"},
    {"show":"ע   צ","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"},
    {"show":"עָ  כָּ  זָ","say":"aw kaw zaw","kind":"row"},
    {"show":"סָ  טָ  עָ","say":"saw taw aw","kind":"row"},
    {"show":"גָּ  לָ  עָ","say":"gaw law aw","kind":"row"},
    {"show":"טָ  כָּ  עָ","say":"taw kaw aw","kind":"row"}
  ],
  check: [
    {"show":"עָטָח","say":"aw-tawch","kind":"made"},
    {"show":"עָיָם","say":"aw-yawm","kind":"made"},
    {"show":"עָם","say":"awm","kind":"made"},
    {"show":"צ   ע","say":"Ayin","kind":"pick","ask":"Which one is Ayin?","answer":"ע"},
    {"show":"עָסָג","say":"aw-sawg","kind":"made"},
    {"show":"עָלָב","say":"aw-lawv","kind":"made"}
  ],
  check2: [
    {"show":"עָכָל","say":"aw-chawl","kind":"made"},
    {"show":"עָלָם","say":"aw-lawm","kind":"made"},
    {"show":"עָוָ","say":"aw-vaw","kind":"made"},
    {"show":"עָוָד","say":"aw-vawd","kind":"made"},
    {"show":"עָמָם","say":"aw-mawm","kind":"made"},
    {"show":"עָט","say":"awt","kind":"made"}
  ],
 },
 "n:פּ": {
  wedo: [
    {"show":"פָּ","say":"paw","kind":"beat"},
    {"show":"פָּבָג","say":"paw-vawg","kind":"made"},
    {"show":"פָּחָס","say":"paw-chaws","kind":"made"}
  ],
  youdo: [
    {"show":"פָּכָז","say":"paw-chawz","kind":"made"},
    {"show":"פּ","say":"Pei","kind":"name"},
    {"show":"פּ   פ","say":"Pei","kind":"pick","ask":"Which one is Pei?","answer":"פּ"},
    {"show":"עָ  יָ  פָּ","say":"aw yaw paw","kind":"row"},
    {"show":"יָ  פָּ  בָּ","say":"yaw paw baw","kind":"row"},
    {"show":"הָ  פָּ  דָּ","say":"haw paw daw","kind":"row"},
    {"show":"פָּ  מָ  אָ","say":"paw maw aw","kind":"row"},
    {"show":"מָ  פָּ  גָּ","say":"maw paw gaw","kind":"row"}
  ],
  check: [
    {"show":"פָּמָב","say":"paw-mawv","kind":"made"},
    {"show":"פָּנָב","say":"paw-nawv","kind":"made"},
    {"show":"פָּסָם","say":"paw-sawm","kind":"made"},
    {"show":"פ   פּ","say":"Pei","kind":"pick","ask":"Which one is Pei?","answer":"פּ"},
    {"show":"פָּטָם","say":"paw-tawm","kind":"made"},
    {"show":"פָּלָב","say":"paw-lawv","kind":"made"}
  ],
  check2: [
    {"show":"פָּזָט","say":"paw-zawt","kind":"made"},
    {"show":"פָּדָט","say":"paw-dawt","kind":"made"},
    {"show":"פָּיָד","say":"paw-yawd","kind":"made"},
    {"show":"פָּנָח","say":"paw-nawch","kind":"made"},
    {"show":"פָּדָז","say":"paw-dawz","kind":"made"},
    {"show":"פָּהָט","say":"paw-hawt","kind":"made"}
  ],
 },
 "n:פ": {
  wedo: [
    {"show":"בָּפָל","say":"baw-fawl","kind":"made"},
    {"show":"מָפָח","say":"maw-fawch","kind":"made"}
  ],
  youdo: [
    {"show":"וָפָם","say":"vaw-fawm","kind":"made"},
    {"show":"פ","say":"Fei","kind":"name"},
    {"show":"פ   פּ","say":"Fei","kind":"pick","ask":"Which one is Fei?","answer":"פ"},
    {"show":"וָפָז  וָפָם  מָ","say":"vaw-fawz vaw-fawm maw","kind":"row"},
    {"show":"סָפָב  מָפָח  וָפָם","say":"saw-fawv maw-fawch vaw-fawm","kind":"row"},
    {"show":"מָפָח  נָפָם  יָ","say":"maw-fawch naw-fawm yaw","kind":"row"},
    {"show":"בָּפָל  וָ  נָפָם","say":"baw-fawl vaw naw-fawm","kind":"row"},
    {"show":"וָ  מָפָח  וָפָם","say":"vaw maw-fawch vaw-fawm","kind":"row"}
  ],
  check: [
    {"show":"וָפָז","say":"vaw-fawz","kind":"made"},
    {"show":"נָפָם","say":"naw-fawm","kind":"made"},
    {"show":"סָפָב","say":"saw-fawv","kind":"made"},
    {"show":"פּ   פ","say":"Fei","kind":"pick","ask":"Which one is Fei?","answer":"פ"},
    {"show":"גָּפָב","say":"gaw-fawv","kind":"made"},
    {"show":"מָפָט","say":"maw-fawt","kind":"made"}
  ],
  check2: [
    {"show":"חָפָן","say":"chaw-fawn","kind":"made"},
    {"show":"בָּפָם","say":"baw-fawm","kind":"made"},
    {"show":"הָפָם","say":"haw-fawm","kind":"made"},
    {"show":"הָפָן","say":"haw-fawn","kind":"made"},
    {"show":"חָפָם","say":"chaw-fawm","kind":"made"},
    {"show":"חָפָב","say":"chaw-fawv","kind":"made"}
  ],
 },
 "n:ף": {
  wedo: [
    {"show":"עָף","say":"awf","kind":"real","mean":"flies"},
    {"show":"הָוָף","say":"haw-vawf","kind":"made"},
    {"show":"נָמָף","say":"naw-mawf","kind":"made"}
  ],
  youdo: [
    {"show":"כָּנָף","say":"kaw-nawf","kind":"real","mean":"a wing"},
    {"show":"לָזָף","say":"law-zawf","kind":"made"},
    {"show":"ף","say":"Fei at the end","kind":"name"},
    {"show":"ף   ך","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"},
    {"show":"מָ  חָ  חָיָף","say":"maw chaw chaw-yawf","kind":"row"},
    {"show":"עָ  כָּ  הָוָף","say":"aw kaw haw-vawf","kind":"row"},
    {"show":"סָ  לָזָף  נָמָף","say":"saw law-zawf naw-mawf","kind":"row"},
    {"show":"סָחָף  יָ  לָזָף","say":"saw-chawf yaw law-zawf","kind":"row"}
  ],
  check: [
    {"show":"יָסָף","say":"yaw-sawf","kind":"made"},
    {"show":"חָיָף","say":"chaw-yawf","kind":"made"},
    {"show":"סָחָף","say":"saw-chawf","kind":"made"},
    {"show":"ך   ף","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"},
    {"show":"בָּגָף","say":"baw-gawf","kind":"made"},
    {"show":"עָיָף","say":"aw-yawf","kind":"made"}
  ],
  check2: [
    {"show":"מָסָף","say":"maw-sawf","kind":"made"},
    {"show":"אָגָף","say":"aw-gawf","kind":"made"},
    {"show":"וָיָף","say":"vaw-yawf","kind":"made"},
    {"show":"סָפָף","say":"saw-fawf","kind":"made"},
    {"show":"הָזָף","say":"haw-zawf","kind":"made"},
    {"show":"טָדָף","say":"taw-dawf","kind":"made"}
  ],
 },
 "n:צ": {
  wedo: [
    {"show":"צָ","say":"tzaw","kind":"beat"},
    {"show":"צָכָן","say":"tzaw-chawn","kind":"made"},
    {"show":"צָיָז","say":"tzaw-yawz","kind":"made"}
  ],
  youdo: [
    {"show":"פָּצָן","say":"paw-tzawn","kind":"made"},
    {"show":"צ","say":"Tzadik","kind":"name"},
    {"show":"צ   ע","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"נָ  צָ  סָ","say":"naw tzaw saw","kind":"row"},
    {"show":"צָ  לָ  בָּ","say":"tzaw law baw","kind":"row"},
    {"show":"יָ  מָ  צָ","say":"yaw maw tzaw","kind":"row"},
    {"show":"דָּ  זָ  צָ","say":"daw zaw tzaw","kind":"row"},
    {"show":"צָ  דָּ  יָ","say":"tzaw daw yaw","kind":"row"}
  ],
  check: [
    {"show":"צָנָף","say":"tzaw-nawf","kind":"made"},
    {"show":"צָגָף","say":"tzaw-gawf","kind":"made"},
    {"show":"צָחָף","say":"tzaw-chawf","kind":"made"},
    {"show":"ע   צ","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"צָזָם","say":"tzaw-zawm","kind":"made"},
    {"show":"יָצָח","say":"yaw-tzawch","kind":"made"}
  ],
  check2: [
    {"show":"צָסָב","say":"tzaw-sawv","kind":"made"},
    {"show":"עָצָס","say":"aw-tzaws","kind":"made"},
    {"show":"מָצָם","say":"maw-tzawm","kind":"made"},
    {"show":"חָצָג","say":"chaw-tzawg","kind":"made"},
    {"show":"צָזָג","say":"tzaw-zawg","kind":"made"},
    {"show":"צָטָן","say":"tzaw-tawn","kind":"made"}
  ],
 },
 "n:ץ": {
  wedo: [
    {"show":"זָפָץ","say":"zaw-fawtz","kind":"made"},
    {"show":"סָחָץ","say":"saw-chawtz","kind":"made"}
  ],
  youdo: [
    {"show":"נָוָץ","say":"naw-vawtz","kind":"made"},
    {"show":"ץ","say":"Tzadik at the end","kind":"name"},
    {"show":"ץ   ן","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"נָוָץ  סָחָץ  אָ","say":"naw-vawtz saw-chawtz aw","kind":"row"},
    {"show":"בָּ  כָּ  דָּכָץ","say":"baw kaw daw-chawtz","kind":"row"},
    {"show":"הָ  הָץ  דָּכָץ","say":"haw hawtz daw-chawtz","kind":"row"},
    {"show":"עָ  דָּכָץ  וָ","say":"aw daw-chawtz vaw","kind":"row"},
    {"show":"סָחָץ  צָ  זָפָץ","say":"saw-chawtz tzaw zaw-fawtz","kind":"row"}
  ],
  check: [
    {"show":"גָּטָץ","say":"gaw-tawtz","kind":"made"},
    {"show":"דָּכָץ","say":"daw-chawtz","kind":"made"},
    {"show":"הָץ","say":"hawtz","kind":"made"},
    {"show":"ן   ץ","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"בָּדָץ","say":"baw-dawtz","kind":"made"},
    {"show":"חָצָץ","say":"chaw-tzawtz","kind":"made"}
  ],
  check2: [
    {"show":"זָוָץ","say":"zaw-vawtz","kind":"made"},
    {"show":"זָגָץ","say":"zaw-gawtz","kind":"made"},
    {"show":"בָּץ","say":"bawtz","kind":"made"},
    {"show":"דָּפָץ","say":"daw-fawtz","kind":"made"},
    {"show":"אָוָץ","say":"aw-vawtz","kind":"made"},
    {"show":"צָטָץ","say":"tzaw-tawtz","kind":"made"}
  ],
 },
 "n:ק": {
  wedo: [
    {"show":"קָ","say":"kaw","kind":"beat"},
    {"show":"קָם","say":"kawm","kind":"real","mean":"got up"},
    {"show":"קָלָז","say":"kaw-lawz","kind":"made"}
  ],
  youdo: [
    {"show":"אָבָק","say":"aw-vawk","kind":"real","mean":"dust"},
    {"show":"בָּצָק","say":"baw-tzawk","kind":"real","mean":"dough"},
    {"show":"זָקָן","say":"zaw-kawn","kind":"real","mean":"an old man"},
    {"show":"לָקָף","say":"law-kawf","kind":"made"},
    {"show":"זָלָק","say":"zaw-lawk","kind":"made"},
    {"show":"ק","say":"Kuf","kind":"name"},
    {"show":"ק   ה","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"},
    {"show":"קָ  דָּ  יָ","say":"kaw daw yaw","kind":"row"}
  ],
  check: [
    {"show":"חָזָק","say":"chaw-zawk","kind":"real","mean":"strong"},
    {"show":"קָהָל","say":"kaw-hawl","kind":"real","mean":"a crowd"},
    {"show":"קָטָן","say":"kaw-tawn","kind":"real","mean":"small"},
    {"show":"קָחָס","say":"kaw-chaws","kind":"made"},
    {"show":"ה   ק","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"},
    {"show":"קָף","say":"kawf","kind":"made"}
  ],
  check2: [
    {"show":"יָקָף","say":"yaw-kawf","kind":"made"},
    {"show":"עָקָל","say":"aw-kawl","kind":"made"},
    {"show":"פָּצָק","say":"paw-tzawk","kind":"made"},
    {"show":"קָפָץ","say":"kaw-fawtz","kind":"made"},
    {"show":"זָיָק","say":"zaw-yawk","kind":"made"},
    {"show":"לָקָ","say":"law-kaw","kind":"made"}
  ],
 },
 "n:ר": {
  wedo: [
    {"show":"רָ","say":"raw","kind":"beat"},
    {"show":"דָּר","say":"dawr","kind":"real","mean":"lives"},
    {"show":"רָף","say":"rawf","kind":"made"}
  ],
  youdo: [
    {"show":"הָר","say":"hawr","kind":"real","mean":"a mountain"},
    {"show":"מָר","say":"mawr","kind":"real","mean":"bitter"},
    {"show":"רָם","say":"rawm","kind":"real","mean":"high"},
    {"show":"חָקָר","say":"chaw-kawr","kind":"made"},
    {"show":"זָרָ","say":"zaw-raw","kind":"made"},
    {"show":"ר","say":"Reish","kind":"name"},
    {"show":"ר   ד","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"דָּ  רָ  עָ","say":"daw raw aw","kind":"row"}
  ],
  check: [
    {"show":"רָן","say":"rawn","kind":"real","mean":"sings with joy"},
    {"show":"בָּקָר","say":"baw-kawr","kind":"real","mean":"cattle"},
    {"show":"בָּרָד","say":"baw-rawd","kind":"real","mean":"hail"},
    {"show":"רָל","say":"rawl","kind":"made"},
    {"show":"ד   ר","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"דָּבָר","say":"daw-vawr","kind":"real","mean":"a thing"}
  ],
  check2: [
    {"show":"הָדָר","say":"haw-dawr","kind":"real","mean":"beauty"},
    {"show":"נָהָר","say":"naw-hawr","kind":"real","mean":"a river"},
    {"show":"רָמָס","say":"raw-maws","kind":"made"},
    {"show":"נָרָף","say":"naw-rawf","kind":"made"},
    {"show":"רָחָב","say":"raw-chawv","kind":"real","mean":"wide"},
    {"show":"רָעָב","say":"raw-awv","kind":"real","mean":"hungry"}
  ],
 },
 "n:שׁ": {
  wedo: [
    {"show":"שָׁ","say":"shaw","kind":"beat"},
    {"show":"שָׁם","say":"shawm","kind":"real","mean":"there"},
    {"show":"שָׁף","say":"shawf","kind":"made"}
  ],
  youdo: [
    {"show":"שָׁר","say":"shawr","kind":"real","mean":"he sings"},
    {"show":"חָדָשׁ","say":"chaw-dawsh","kind":"real","mean":"new"},
    {"show":"יָשָׁר","say":"yaw-shawr","kind":"real","mean":"straight"},
    {"show":"שָׁצָס","say":"shaw-tzaws","kind":"made"},
    {"show":"חָשָׁף","say":"chaw-shawf","kind":"made"},
    {"show":"שׁ","say":"Shin","kind":"name"},
    {"show":"שׁ   שׂ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"שָׁ  הָ  צָ","say":"shaw haw tzaw","kind":"row"}
  ],
  check: [
    {"show":"מָשָׁל","say":"maw-shawl","kind":"real","mean":"a mashal"},
    {"show":"נָחָשׁ","say":"naw-chawsh","kind":"real","mean":"a snake"},
    {"show":"עָשָׁן","say":"aw-shawn","kind":"real","mean":"smoke"},
    {"show":"שָׁלָס","say":"shaw-laws","kind":"made"},
    {"show":"שׂ   שׁ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"שָׁלָם","say":"shaw-lawm","kind":"real","mean":"whole"}
  ],
  check2: [
    {"show":"שָׁקָל","say":"shaw-kawl","kind":"made"},
    {"show":"נָשָׁף","say":"naw-shawf","kind":"made"},
    {"show":"קָפָשׁ","say":"kaw-fawsh","kind":"made"},
    {"show":"שָׁחָף","say":"shaw-chawf","kind":"made"},
    {"show":"פָּשָׁן","say":"paw-shawn","kind":"made"},
    {"show":"טָפָשׁ","say":"taw-fawsh","kind":"made"}
  ],
 },
 "n:שׂ": {
  wedo: [
    {"show":"שָׂ","say":"saw","kind":"beat"},
    {"show":"בָּשָׂר","say":"baw-sawr","kind":"real","mean":"meat"},
    {"show":"שָׂז","say":"sawz","kind":"made"}
  ],
  youdo: [
    {"show":"צָשָׂן","say":"tzaw-sawn","kind":"made"},
    {"show":"שָׂחָם","say":"saw-chawm","kind":"made"},
    {"show":"שׂ","say":"Sin","kind":"name"},
    {"show":"שׂ   שׁ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"},
    {"show":"חָ  שָׂ  לָ","say":"chaw saw law","kind":"row"},
    {"show":"יָ  כָּ  שָׂ","say":"yaw kaw saw","kind":"row"},
    {"show":"מָ  פָּ  שָׂ","say":"maw paw saw","kind":"row"},
    {"show":"רָ  זָ  שָׂ","say":"raw zaw saw","kind":"row"}
  ],
  check: [
    {"show":"יָרָשׂ","say":"yaw-raws","kind":"made"},
    {"show":"שָׂמָב","say":"saw-mawv","kind":"made"},
    {"show":"טָשָׂץ","say":"taw-sawtz","kind":"made"},
    {"show":"שׁ   שׂ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"},
    {"show":"בָּשָׂק","say":"baw-sawk","kind":"made"},
    {"show":"שָׂסָף","say":"saw-sawf","kind":"made"}
  ],
  check2: [
    {"show":"הָשָׂן","say":"haw-sawn","kind":"made"},
    {"show":"כָּרָשׂ","say":"kaw-raws","kind":"made"},
    {"show":"שָׂגָח","say":"saw-gawch","kind":"made"},
    {"show":"יָכָשׂ","say":"yaw-chaws","kind":"made"},
    {"show":"מָבָשׂ","say":"maw-vaws","kind":"made"},
    {"show":"לָשָׂק","say":"law-sawk","kind":"made"}
  ],
 },
 "n:תּ": {
  wedo: [
    {"show":"תָּ","say":"taw","kind":"beat"},
    {"show":"תָּם","say":"tawm","kind":"real","mean":"whole and simple"},
    {"show":"תָּטָז","say":"taw-tawz","kind":"made"}
  ],
  youdo: [
    {"show":"תָּזָשׁ","say":"taw-zawsh","kind":"made"},
    {"show":"תָּנָז","say":"taw-nawz","kind":"made"},
    {"show":"תּ","say":"Tuf","kind":"name"},
    {"show":"תּ   ת","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תָּ  וָ  חָ","say":"taw vaw chaw","kind":"row"},
    {"show":"בָּ  פָּ  תָּ","say":"baw paw taw","kind":"row"},
    {"show":"תָּ  יָ  קָ","say":"taw yaw kaw","kind":"row"},
    {"show":"אָ  תָּ  שָׁ","say":"aw taw shaw","kind":"row"}
  ],
  check: [
    {"show":"תָּשָׂג","say":"taw-sawg","kind":"made"},
    {"show":"תָּד","say":"tawd","kind":"made"},
    {"show":"תָּסָץ","say":"taw-sawtz","kind":"made"},
    {"show":"ת   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תָּגָ","say":"taw-gaw","kind":"made"},
    {"show":"תָּרָף","say":"taw-rawf","kind":"made"}
  ],
  check2: [
    {"show":"תָּיָם","say":"taw-yawm","kind":"made"},
    {"show":"תָּהָז","say":"taw-hawz","kind":"made"},
    {"show":"תָּרָ","say":"taw-raw","kind":"made"},
    {"show":"תָּצָץ","say":"taw-tzawtz","kind":"made"},
    {"show":"תָּזָן","say":"taw-zawn","kind":"made"},
    {"show":"תָּכָשׂ","say":"taw-chaws","kind":"made"}
  ],
 },
 "n:ת": {
  wedo: [
    {"show":"חָתָן","say":"chaw-sawn","kind":"real","mean":"a chosson"},
    {"show":"כָּתָשׂ","say":"kaw-saws","kind":"made"},
    {"show":"נָוָת","say":"naw-vaws","kind":"made"}
  ],
  youdo: [
    {"show":"בָּנָת","say":"baw-naws","kind":"made"},
    {"show":"ת","say":"Suf","kind":"name"},
    {"show":"ת   תּ","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"בָּנָת  קָטָת  עָ","say":"baw-naws kaw-taws aw","kind":"row"},
    {"show":"סָ  דָּ  נָוָת","say":"saw daw naw-vaws","kind":"row"},
    {"show":"כָּתָשׂ  פָּזָת  קָטָת","say":"kaw-saws paw-zaws kaw-taws","kind":"row"},
    {"show":"הָ  קָטָת  צָ","say":"haw kaw-taws tzaw","kind":"row"},
    {"show":"קָטָת  יָ  פָּזָת","say":"kaw-taws yaw paw-zaws","kind":"row"}
  ],
  check: [
    {"show":"וָצָת","say":"vaw-tzaws","kind":"made"},
    {"show":"קָטָת","say":"kaw-taws","kind":"made"},
    {"show":"פָּזָת","say":"paw-zaws","kind":"made"},
    {"show":"תּ   ת","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"הָתָם","say":"haw-sawm","kind":"made"},
    {"show":"חָכָת","say":"chaw-chaws","kind":"made"}
  ],
  check2: [
    {"show":"סָתָן","say":"saw-sawn","kind":"made"},
    {"show":"אָתָם","say":"aw-sawm","kind":"made"},
    {"show":"בָּלָת","say":"baw-laws","kind":"made"},
    {"show":"כָּתָט","say":"kaw-sawt","kind":"made"},
    {"show":"כָּוָת","say":"kaw-vaws","kind":"made"},
    {"show":"נָתָץ","say":"naw-sawtz","kind":"made"}
  ],
 },
 "check:letters3": {
  wedo: [

  ],
  youdo: [
    {"show":"שָׁר","say":"shawr","kind":"real","mean":"he sings"},
    {"show":"חָזָק","say":"chaw-zawk","kind":"real","mean":"strong"},
    {"show":"הָדָר","say":"haw-dawr","kind":"real","mean":"beauty"},
    {"show":"שָׁלָם","say":"shaw-lawm","kind":"real","mean":"whole"},
    {"show":"שָׁם","say":"shawm","kind":"real","mean":"there"},
    {"show":"רָם","say":"rawm","kind":"real","mean":"high"},
    {"show":"יָשָׁר","say":"yaw-shawr","kind":"real","mean":"straight"},
    {"show":"בָּקָר","say":"baw-kawr","kind":"real","mean":"cattle"},
    {"show":"מָשָׁל","say":"maw-shawl","kind":"real","mean":"a mashal"},
    {"show":"נָהָר","say":"naw-hawr","kind":"real","mean":"a river"}
  ],
  check: [
    {"show":"בָּרָד","say":"baw-rawd","kind":"real","mean":"hail"},
    {"show":"עָנָן","say":"aw-nawn","kind":"real","mean":"a cloud"},
    {"show":"בָּצָק","say":"baw-tzawk","kind":"real","mean":"dough"},
    {"show":"קָם","say":"kawm","kind":"real","mean":"got up"},
    {"show":"רָן","say":"rawn","kind":"real","mean":"sings with joy"},
    {"show":"חָדָשׁ","say":"chaw-dawsh","kind":"real","mean":"new"}
  ],
  check2: [
    {"show":"עָף","say":"awf","kind":"real","mean":"flies"},
    {"show":"דָּר","say":"dawr","kind":"real","mean":"lives"},
    {"show":"רָעָב","say":"raw-awv","kind":"real","mean":"hungry"},
    {"show":"נָחָשׁ","say":"naw-chawsh","kind":"real","mean":"a snake"},
    {"show":"כָּנָף","say":"kaw-nawf","kind":"real","mean":"a wing"},
    {"show":"הָר","say":"hawr","kind":"real","mean":"a mountain"}
  ],
 },
 "n:pasach": {
  wedo: [
    {"show":"אַ","say":"ah","kind":"beat"},
    {"show":"בַּ","say":"bah","kind":"beat"},
    {"show":"אַל","say":"al","kind":"real","mean":"do not"}
  ],
  youdo: [
    {"show":"אַף","say":"af","kind":"real","mean":"a nose"},
    {"show":"בַּר","say":"bar","kind":"real","mean":"a son (bar mitzvah)"},
    {"show":"גַּם","say":"gam","kind":"real","mean":"also"},
    {"show":"וַנַח","say":"va-nach","kind":"made"},
    {"show":"צָטַף","say":"tzaw-taf","kind":"made"},
    {"show":"כָּפַץ","say":"kaw-fatz","kind":"made"},
    {"show":"בַּ   בָּ","say":"bah","kind":"pick","ask":"Which one says \"bah\"?","answer":"בַּ"},
    {"show":"קָ  חָ  אַ","say":"kaw chaw ah","kind":"row"}
  ],
  check: [
    {"show":"גַּן","say":"gan","kind":"real","mean":"a garden"},
    {"show":"דַּל","say":"dal","kind":"real","mean":"poor"},
    {"show":"דַּף","say":"daf","kind":"real","mean":"a page"},
    {"show":"רַשַׁד","say":"ra-shad","kind":"made"},
    {"show":"מָ   מַ","say":"mah","kind":"pick","ask":"Which one says \"mah\"?","answer":"מַ"},
    {"show":"חַג","say":"chag","kind":"real","mean":"a Yom Tov"}
  ],
  check2: [
    {"show":"חַם","say":"cham","kind":"real","mean":"hot"},
    {"show":"טַל","say":"tal","kind":"real","mean":"dew"},
    {"show":"וַכָן","say":"va-chawn","kind":"made"},
    {"show":"תַּדָח","say":"ta-dawch","kind":"made"},
    {"show":"כַּף","say":"kaf","kind":"real","mean":"a spoon"},
    {"show":"סַל","say":"sal","kind":"real","mean":"a basket"}
  ],
 },
 "n:quiet": {
  wedo: [
    {"show":"בָּא","say":"baw","kind":"real","mean":"came"},
    {"show":"מָדָה","say":"maw-daw","kind":"made"},
    {"show":"עָכָה","say":"aw-chaw","kind":"made"}
  ],
  youdo: [
    {"show":"מַה","say":"mah","kind":"real","mean":"what"},
    {"show":"מָה","say":"maw","kind":"real","mean":"what"},
    {"show":"בָּנָה","say":"baw-naw","kind":"real","mean":"he built"},
    {"show":"סָשָׁה","say":"saw-shaw","kind":"made"},
    {"show":"פַּ  וַ  עָכָה","say":"pah vah aw-chaw","kind":"row"},
    {"show":"עָ  עָכָה  דַּ","say":"aw aw-chaw dah","kind":"row"},
    {"show":"חָבָה  עָכָה  טַ","say":"chaw-vaw aw-chaw tah","kind":"row"},
    {"show":"תָּ  בַּ  טָחָה","say":"taw bah taw-chaw","kind":"row"}
  ],
  check: [
    {"show":"יָפָה","say":"yaw-faw","kind":"real","mean":"pretty"},
    {"show":"יָצָא","say":"yaw-tzaw","kind":"real","mean":"went out"},
    {"show":"מָצָא","say":"maw-tzaw","kind":"real","mean":"found"},
    {"show":"חָבָה","say":"chaw-vaw","kind":"made"},
    {"show":"עָשָׂה","say":"aw-saw","kind":"real","mean":"he did"},
    {"show":"קָרָא","say":"kaw-raw","kind":"real","mean":"he read"}
  ],
  check2: [
    {"show":"רָאָה","say":"raw-aw","kind":"real","mean":"he saw"},
    {"show":"בָּטָה","say":"baw-taw","kind":"made"},
    {"show":"עָגָה","say":"aw-gaw","kind":"made"},
    {"show":"שָׂוָה","say":"saw-vaw","kind":"made"},
    {"show":"שָׁנָה","say":"shaw-naw","kind":"real","mean":"a year"},
    {"show":"שָׂפָה","say":"saw-faw","kind":"real","mean":"a language"}
  ],
 },
 "n:chirik": {
  wedo: [
    {"show":"אִ","say":"ee","kind":"beat"},
    {"show":"בִּ","say":"bee","kind":"beat"},
    {"show":"אִם","say":"im","kind":"real","mean":"if"}
  ],
  youdo: [
    {"show":"מִן","say":"min","kind":"real","mean":"from"},
    {"show":"עִם","say":"im","kind":"real","mean":"with"},
    {"show":"בַּיִת","say":"ba-yis","kind":"real","mean":"a house"},
    {"show":"רָזִץ","say":"raw-zitz","kind":"made"},
    {"show":"כִּרָס","say":"kee-raws","kind":"made"},
    {"show":"עָתִשׂ","say":"aw-sis","kind":"made"},
    {"show":"בִּ   בֵּ","say":"bee","kind":"pick","ask":"Which one says \"bee\"?","answer":"בִּ"},
    {"show":"זִ  רָ  עִ","say":"zee raw ee","kind":"row"}
  ],
  check: [
    {"show":"דָּוִד","say":"Daw-vid","kind":"real","mean":"Dovid"},
    {"show":"מַיִם","say":"ma-yim","kind":"real","mean":"water"},
    {"show":"שָׁמַיִם","say":"shaw-ma-yim","kind":"real","mean":"the sky"},
    {"show":"שָׁדִן","say":"shaw-din","kind":"made"},
    {"show":"מֵ   מִ","say":"mee","kind":"pick","ask":"Which one says \"mee\"?","answer":"מִ"},
    {"show":"מָגִח","say":"maw-gich","kind":"made"}
  ],
  check2: [
    {"show":"כִּתִם","say":"kee-sim","kind":"made"},
    {"show":"מָבִן","say":"maw-vin","kind":"made"},
    {"show":"רִקִשׂ","say":"ree-kis","kind":"made"},
    {"show":"שִׂפָל","say":"see-fawl","kind":"made"},
    {"show":"צַהִ","say":"tza-hee","kind":"made"},
    {"show":"שָׁצִם","say":"shaw-tzim","kind":"made"}
  ],
 },
 "n:yud": {
  wedo: [
    {"show":"אִישׁ","say":"eesh","kind":"real","mean":"a man"},
    {"show":"שִׂיד","say":"seed","kind":"made"},
    {"show":"נִיט","say":"neet","kind":"made"}
  ],
  youdo: [
    {"show":"גִּיל","say":"geel","kind":"real","mean":"joy"},
    {"show":"דִּין","say":"deen","kind":"real","mean":"a law"},
    {"show":"כִּי","say":"kee","kind":"real","mean":"because"},
    {"show":"זִישׂ","say":"zees","kind":"made"},
    {"show":"שַׂ  שָׂ  רִים","say":"sah saw reem","kind":"row"},
    {"show":"דִּ  מָ  נִיט","say":"dee maw neet","kind":"row"},
    {"show":"עַ  פִּין  מִ","say":"ah peen mee","kind":"row"},
    {"show":"כִּ  תִּ  פִּין","say":"kee tee peen","kind":"row"}
  ],
  check: [
    {"show":"מִי","say":"mee","kind":"real","mean":"who"},
    {"show":"עִיר","say":"eer","kind":"real","mean":"a city"},
    {"show":"פִּיל","say":"peel","kind":"real","mean":"an elephant"},
    {"show":"פִּין","say":"peen","kind":"made"},
    {"show":"שִׁיר","say":"sheer","kind":"real","mean":"a song"},
    {"show":"בִּימָה","say":"bee-maw","kind":"real","mean":"the bimah"}
  ],
  check2: [
    {"show":"דִּירָה","say":"dee-raw","kind":"real","mean":"an apartment"},
    {"show":"גִּיז","say":"geez","kind":"made"},
    {"show":"הִיב","say":"heev","kind":"made"},
    {"show":"עִין","say":"een","kind":"made"},
    {"show":"שִׁירָה","say":"shee-raw","kind":"real","mean":"singing"},
    {"show":"סִיז","say":"seez","kind":"made"}
  ],
 },
 "check:tower": {
  wedo: [

  ],
  youdo: [
    {"show":"שַׁעַר","say":"sha-ar","kind":"real","mean":"a gate"},
    {"show":"עַם","say":"am","kind":"real","mean":"a nation"},
    {"show":"נַעַר","say":"na-ar","kind":"real","mean":"a boy"},
    {"show":"אָמַר","say":"aw-mar","kind":"real","mean":"he said"},
    {"show":"צַד","say":"tzad","kind":"real","mean":"a side"},
    {"show":"קַל","say":"kal","kind":"real","mean":"easy"},
    {"show":"קַר","say":"kar","kind":"real","mean":"cold"},
    {"show":"דָּוִד","say":"Daw-vid","kind":"real","mean":"Dovid"},
    {"show":"אַל","say":"al","kind":"real","mean":"do not"},
    {"show":"יָצָא","say":"yaw-tzaw","kind":"real","mean":"went out"}
  ],
  check: [
    {"show":"שִׁיר","say":"sheer","kind":"real","mean":"a song"},
    {"show":"יָפָה","say":"yaw-faw","kind":"real","mean":"pretty"},
    {"show":"בָּנָה","say":"baw-naw","kind":"real","mean":"he built"},
    {"show":"עָשָׂה","say":"aw-saw","kind":"real","mean":"he did"},
    {"show":"בָּא","say":"baw","kind":"real","mean":"came"},
    {"show":"קָרָא","say":"kaw-raw","kind":"real","mean":"he read"}
  ],
  check2: [
    {"show":"אִם","say":"im","kind":"real","mean":"if"},
    {"show":"בַּיִת","say":"ba-yis","kind":"real","mean":"a house"},
    {"show":"מָצָא","say":"maw-tzaw","kind":"real","mean":"found"},
    {"show":"טַל","say":"tal","kind":"real","mean":"dew"},
    {"show":"סַל","say":"sal","kind":"real","mean":"a basket"},
    {"show":"גִּיל","say":"geel","kind":"real","mean":"joy"}
  ],
 },
 "n:segol": {
  wedo: [
    {"show":"אֶ","say":"eh","kind":"beat"},
    {"show":"בֶּ","say":"beh","kind":"beat"},
    {"show":"זֶה","say":"zeh","kind":"real","mean":"this"}
  ],
  youdo: [
    {"show":"אֶרֶץ","say":"e-retz","kind":"real","mean":"land"},
    {"show":"בֶּגֶד","say":"be-ged","kind":"real","mean":"clothes"},
    {"show":"גֶּשֶׁם","say":"ge-shem","kind":"real","mean":"rain"},
    {"show":"תַּמֶף","say":"ta-mef","kind":"made"},
    {"show":"בֶּוַן","say":"be-van","kind":"made"},
    {"show":"כֶּגַר","say":"ke-gar","kind":"made"},
    {"show":"בֶּ   בֵּ","say":"beh","kind":"pick","ask":"Which one says \"beh\"?","answer":"בֶּ"},
    {"show":"שֶׂ  לָ  גֶּ","say":"seh law geh","kind":"row"}
  ],
  check: [
    {"show":"דֶּלֶת","say":"de-les","kind":"real","mean":"a door"},
    {"show":"חֶסֶד","say":"che-sed","kind":"real","mean":"kindness"},
    {"show":"יֶלֶד","say":"ye-led","kind":"real","mean":"a child"},
    {"show":"עָחֶק","say":"aw-chek","kind":"made"},
    {"show":"מֵ   מֶ","say":"meh","kind":"pick","ask":"Which one says \"meh\"?","answer":"מֶ"},
    {"show":"כֶּלֶב","say":"ke-lev","kind":"real","mean":"a dog"}
  ],
  check2: [
    {"show":"לֶחֶם","say":"le-chem","kind":"real","mean":"bread"},
    {"show":"עֶשֶׂר","say":"e-ser","kind":"real","mean":"ten"},
    {"show":"בִּגֶק","say":"bee-gek","kind":"made"},
    {"show":"קֶזָשׂ","say":"ke-zaws","kind":"made"},
    {"show":"פֶּסַח","say":"pe-sach","kind":"real","mean":"Pesach"},
    {"show":"רֶגֶל","say":"re-gel","kind":"real","mean":"a foot"}
  ],
 },
 "n:tzeirei": {
  wedo: [
    {"show":"אֵ","say":"ay","kind":"beat"},
    {"show":"בֵּ","say":"bay","kind":"beat"},
    {"show":"אֵם","say":"aym","kind":"real","mean":"a mother"}
  ],
  youdo: [
    {"show":"אֵשׁ","say":"aysh","kind":"real","mean":"fire"},
    {"show":"בֵּן","say":"bayn","kind":"real","mean":"a son"},
    {"show":"עֵץ","say":"aytz","kind":"real","mean":"a tree"},
    {"show":"בַּמֵם","say":"ba-maym","kind":"made"},
    {"show":"כָּבֵן","say":"kaw-vayn","kind":"made"},
    {"show":"פֵּהִף","say":"pay-hif","kind":"made"},
    {"show":"בֵּ   בֶּ","say":"bay","kind":"pick","ask":"Which one says \"bay\"?","answer":"בֵּ"},
    {"show":"גֶּ  מַ  בֵּ","say":"geh mah bay","kind":"row"}
  ],
  check: [
    {"show":"שֵׁם","say":"shaym","kind":"real","mean":"a name"},
    {"show":"סֵפֶר","say":"say-fer","kind":"real","mean":"a sefer"},
    {"show":"בֵּהֶח","say":"bay-hech","kind":"made"},
    {"show":"שֵׂוֶח","say":"say-vech","kind":"made"},
    {"show":"מֶ   מֵ","say":"may","kind":"pick","ask":"Which one says \"may\"?","answer":"מֵ"},
    {"show":"אֵגִד","say":"ay-gid","kind":"made"}
  ],
  check2: [
    {"show":"צֶהֵשׁ","say":"tze-haysh","kind":"made"},
    {"show":"יֵלִב","say":"yay-liv","kind":"made"},
    {"show":"רֵהֶח","say":"ray-hech","kind":"made"},
    {"show":"לַכֵח","say":"la-chaych","kind":"made"},
    {"show":"עֵבִז","say":"ay-viz","kind":"made"},
    {"show":"זֵתֶח","say":"zay-sech","kind":"made"}
  ],
 },
 "check:tower2": {
  wedo: [

  ],
  youdo: [
    {"show":"שָׂדֶה","say":"saw-deh","kind":"real","mean":"a field"},
    {"show":"חֶסֶד","say":"che-sed","kind":"real","mean":"kindness"},
    {"show":"אֵשׁ","say":"aysh","kind":"real","mean":"fire"},
    {"show":"יֶלֶד","say":"ye-led","kind":"real","mean":"a child"},
    {"show":"דֶּלֶת","say":"de-les","kind":"real","mean":"a door"},
    {"show":"עֵץ","say":"aytz","kind":"real","mean":"a tree"},
    {"show":"רֶגֶל","say":"re-gel","kind":"real","mean":"a foot"},
    {"show":"זֶה","say":"zeh","kind":"real","mean":"this"},
    {"show":"כֶּלֶב","say":"ke-lev","kind":"real","mean":"a dog"},
    {"show":"בֶּגֶד","say":"be-ged","kind":"real","mean":"clothes"}
  ],
  check: [
    {"show":"שֵׁם","say":"shaym","kind":"real","mean":"a name"},
    {"show":"סֵפֶר","say":"say-fer","kind":"real","mean":"a sefer"},
    {"show":"לֶחֶם","say":"le-chem","kind":"real","mean":"bread"},
    {"show":"עֶשֶׂר","say":"e-ser","kind":"real","mean":"ten"},
    {"show":"פֶּסַח","say":"pe-sach","kind":"real","mean":"Pesach"},
    {"show":"בֵּן","say":"bayn","kind":"real","mean":"a son"}
  ],
  check2: [
    {"show":"אֵם","say":"aym","kind":"real","mean":"a mother"},
    {"show":"גֶּשֶׁם","say":"ge-shem","kind":"real","mean":"rain"},
    {"show":"אֶרֶץ","say":"e-retz","kind":"real","mean":"land"},
    {"show":"חִדֶן","say":"chee-den","kind":"made"},
    {"show":"שֶׂגֶג","say":"se-geg","kind":"made"},
    {"show":"קֶזֵס","say":"ke-zays","kind":"made"}
  ],
 },
 "n:cholam": {
  wedo: [
    {"show":"אֹ","say":"o","kind":"beat"},
    {"show":"בֹּ","say":"bo","kind":"beat"},
    {"show":"לֹא","say":"lo","kind":"real","mean":"no"}
  ],
  youdo: [
    {"show":"צֹאן","say":"tzon","kind":"real","mean":"sheep"},
    {"show":"רֹאשׁ","say":"rosh","kind":"real","mean":"a head"},
    {"show":"אֹהֶל","say":"o-hel","kind":"real","mean":"a tent"},
    {"show":"שֹׂדֵס","say":"so-days","kind":"made"},
    {"show":"רֹסֶן","say":"ro-sen","kind":"made"},
    {"show":"לִכֹף","say":"lee-chof","kind":"made"},
    {"show":"בֹּ   בִּ","say":"bo","kind":"pick","ask":"Which one says \"bo\"?","answer":"בֹּ"},
    {"show":"גִּ  פֹּ  לֶ","say":"gee po leh","kind":"row"}
  ],
  check: [
    {"show":"אֹזֶן","say":"o-zen","kind":"real","mean":"an ear"},
    {"show":"אֹכֶל","say":"o-chel","kind":"real","mean":"food"},
    {"show":"בֹּקֶר","say":"bo-ker","kind":"real","mean":"morning"},
    {"show":"זַלֹם","say":"za-lom","kind":"made"},
    {"show":"מִ   מֹ","say":"mo","kind":"pick","ask":"Which one says \"mo\"?","answer":"מֹ"},
    {"show":"חֹדֶשׁ","say":"cho-desh","kind":"real","mean":"a month"}
  ],
  check2: [
    {"show":"כֹּהֵן","say":"ko-hayn","kind":"real","mean":"a kohen"},
    {"show":"מֹשֶׁה","say":"Mo-sheh","kind":"real","mean":"Moshe"},
    {"show":"עַכֹ","say":"a-cho","kind":"made"},
    {"show":"הֹרֹן","say":"ho-ron","kind":"made"},
    {"show":"קֹדֶשׁ","say":"ko-desh","kind":"real","mean":"holy"},
    {"show":"סֹנָשׂ","say":"so-naws","kind":"made"}
  ],
 },
 "n:cholamvav": {
  wedo: [
    {"show":"אוֹ","say":"o","kind":"beat"},
    {"show":"בּוֹ","say":"bo","kind":"beat"},
    {"show":"אוֹר","say":"or","kind":"real","mean":"light"}
  ],
  youdo: [
    {"show":"דּוֹד","say":"dod","kind":"real","mean":"an uncle"},
    {"show":"טוֹב","say":"tov","kind":"real","mean":"good"},
    {"show":"יוֹם","say":"yom","kind":"real","mean":"a day"},
    {"show":"טוֹרֵ","say":"to-ray","kind":"made"},
    {"show":"דֵּמוֹ","say":"day-mo","kind":"made"},
    {"show":"זֵמוֹ","say":"zay-mo","kind":"made"},
    {"show":"רוֹ  בַּ  יוֹ","say":"ro bah yo","kind":"row"},
    {"show":"אֵ  בֹּ  דּוֹ","say":"ay bo do","kind":"row"}
  ],
  check: [
    {"show":"סוֹף","say":"sof","kind":"real","mean":"the end"},
    {"show":"קוֹל","say":"kol","kind":"real","mean":"a voice"},
    {"show":"גָּדוֹל","say":"gaw-dol","kind":"real","mean":"big"},
    {"show":"שׁוֹגָ","say":"sho-gaw","kind":"made"},
    {"show":"יוֹסֵף","say":"Yo-sayf","kind":"real","mean":"Yosef"},
    {"show":"עוֹלָם","say":"o-lawm","kind":"real","mean":"the world"}
  ],
  check2: [
    {"show":"שׁוֹפָר","say":"sho-fawr","kind":"real","mean":"a shofar"},
    {"show":"סֹבוֹ","say":"so-vo","kind":"made"},
    {"show":"גַּבוֹ","say":"ga-vo","kind":"made"},
    {"show":"צוֹהִ","say":"tzo-hee","kind":"made"},
    {"show":"שָׁלוֹם","say":"shaw-lom","kind":"real","mean":"peace, hello"},
    {"show":"תּוֹרָה","say":"to-raw","kind":"real","mean":"Torah"}
  ],
 },
 "n:kubutz": {
  wedo: [
    {"show":"אֻ","say":"oo","kind":"beat"},
    {"show":"בֻּ","say":"boo","kind":"beat"},
    {"show":"לֹרֻץ","say":"lo-rootz","kind":"made"}
  ],
  youdo: [
    {"show":"זִקֻב","say":"zee-koov","kind":"made"},
    {"show":"תֹּטֻב","say":"to-toov","kind":"made"},
    {"show":"גֻּ","say":"goo","kind":"beat"},
    {"show":"דֻּ","say":"doo","kind":"beat"},
    {"show":"הֻ","say":"hoo","kind":"beat"},
    {"show":"וֻ","say":"voo","kind":"beat"},
    {"show":"בֻּ   בֶּ","say":"boo","kind":"pick","ask":"Which one says \"boo\"?","answer":"בֻּ"},
    {"show":"טֶ  חַ  תֻּ","say":"teh chah too","kind":"row"}
  ],
  check: [
    {"show":"רֶחֻט","say":"re-choot","kind":"made"},
    {"show":"קֹשֻׁף","say":"ko-shoof","kind":"made"},
    {"show":"מָגֻז","say":"maw-gooz","kind":"made"},
    {"show":"זֻ","say":"zoo","kind":"beat"},
    {"show":"מֶ   מֻ","say":"moo","kind":"pick","ask":"Which one says \"moo\"?","answer":"מֻ"},
    {"show":"בֶּגֻם","say":"be-goom","kind":"made"}
  ],
  check2: [
    {"show":"אַרֻס","say":"a-roos","kind":"made"},
    {"show":"סֵרֻם","say":"say-room","kind":"made"},
    {"show":"אַגֻס","say":"a-goos","kind":"made"},
    {"show":"לִקֻשׁ","say":"lee-koosh","kind":"made"},
    {"show":"מֹדֻל","say":"mo-dool","kind":"made"},
    {"show":"רַיֻד","say":"ra-yood","kind":"made"}
  ],
 },
 "n:shuruk": {
  wedo: [
    {"show":"אוּ","say":"oo","kind":"beat"},
    {"show":"בּוּ","say":"boo","kind":"beat"},
    {"show":"הוּא","say":"hoo","kind":"real","mean":"he"}
  ],
  youdo: [
    {"show":"סוּס","say":"soos","kind":"real","mean":"a horse"},
    {"show":"צוּר","say":"tzoor","kind":"real","mean":"a rock"},
    {"show":"רוּת","say":"Roos","kind":"real","mean":"Rus"},
    {"show":"נוּשָׁ","say":"noo-shaw","kind":"made"},
    {"show":"הֵצוּ","say":"hay-tzoo","kind":"made"},
    {"show":"חוּז","say":"chooz","kind":"made"},
    {"show":"צוּ  עֻ  תַּ","say":"tzoo oo tah","kind":"row"},
    {"show":"מָ  גֻּ  קוּ","say":"maw goo koo","kind":"row"}
  ],
  check: [
    {"show":"שׁוּם","say":"shoom","kind":"real","mean":"garlic"},
    {"show":"שׁוּק","say":"shook","kind":"real","mean":"a market"},
    {"show":"תּוּת","say":"toos","kind":"real","mean":"a strawberry"},
    {"show":"שׂוּנֵ","say":"soo-nay","kind":"made"},
    {"show":"אוּלָם","say":"oo-lawm","kind":"real","mean":"a hall"},
    {"show":"פּוּרִים","say":"Poo-reem","kind":"real","mean":"Purim"}
  ],
  check2: [
    {"show":"רֹשׁוּ","say":"ro-shoo","kind":"made"},
    {"show":"סוּזִ","say":"soo-zee","kind":"made"},
    {"show":"צוּלֵ","say":"tzoo-lay","kind":"made"},
    {"show":"גֶּטוּ","say":"ge-too","kind":"made"},
    {"show":"יֶקוּ","say":"ye-koo","kind":"made"},
    {"show":"מַשׁוּ","say":"ma-shoo","kind":"made"}
  ],
 },
 "check:tower3": {
  wedo: [

  ],
  youdo: [
    {"show":"עוֹלָם","say":"o-lawm","kind":"real","mean":"the world"},
    {"show":"גָּדוֹל","say":"gaw-dol","kind":"real","mean":"big"},
    {"show":"אוֹר","say":"or","kind":"real","mean":"light"},
    {"show":"בֹּקֶר","say":"bo-ker","kind":"real","mean":"morning"},
    {"show":"שׁוֹפָר","say":"sho-fawr","kind":"real","mean":"a shofar"},
    {"show":"צוּר","say":"tzoor","kind":"real","mean":"a rock"},
    {"show":"שׁוּק","say":"shook","kind":"real","mean":"a market"},
    {"show":"אוּלָם","say":"oo-lawm","kind":"real","mean":"a hall"},
    {"show":"צֹאן","say":"tzon","kind":"real","mean":"sheep"},
    {"show":"אֹכֶל","say":"o-chel","kind":"real","mean":"food"}
  ],
  check: [
    {"show":"חֹדֶשׁ","say":"cho-desh","kind":"real","mean":"a month"},
    {"show":"סוּס","say":"soos","kind":"real","mean":"a horse"},
    {"show":"סוֹף","say":"sof","kind":"real","mean":"the end"},
    {"show":"טוֹב","say":"tov","kind":"real","mean":"good"},
    {"show":"הוּא","say":"hoo","kind":"real","mean":"he"},
    {"show":"מֹשֶׁה","say":"Mo-sheh","kind":"real","mean":"Moshe"}
  ],
  check2: [
    {"show":"דּוֹד","say":"dod","kind":"real","mean":"an uncle"},
    {"show":"כֹּהֵן","say":"ko-hayn","kind":"real","mean":"a kohen"},
    {"show":"שׁוּם","say":"shoom","kind":"real","mean":"garlic"},
    {"show":"יוֹסֵף","say":"Yo-sayf","kind":"real","mean":"Yosef"},
    {"show":"רוּת","say":"Roos","kind":"real","mean":"Rus"},
    {"show":"אֹזֶן","say":"o-zen","kind":"real","mean":"an ear"}
  ],
 },
 "n:sheva": {
  wedo: [
    {"show":"דְּבַשׁ","say":"d'vash","kind":"real","mean":"honey"},
    {"show":"מְלֵ","say":"m'lay","kind":"made"},
    {"show":"שְׁבָץ","say":"sh'vawtz","kind":"made"}
  ],
  youdo: [
    {"show":"זְמַן","say":"z'man","kind":"real","mean":"time"},
    {"show":"לְךָ","say":"l'chaw","kind":"real","mean":"to you"},
    {"show":"שְׁמַע","say":"sh'ma","kind":"real","mean":"hear"},
    {"show":"מְחֵת","say":"m'chays","kind":"made"},
    {"show":"זְגֹב  חֻ  טֶ","say":"z'gov choo teh","kind":"row"},
    {"show":"צֹ  מְלֵ  רוֹ","say":"tzo m'lay ro","kind":"row"},
    {"show":"תְּסֵף  בָּ  תָּ","say":"t'sayf baw taw","kind":"row"},
    {"show":"שׁוּ  מְלֵ  בֵּ","say":"shoo m'lay bay","kind":"row"}
  ],
  check: [
    {"show":"בְּרָכָה","say":"b'raw-chaw","kind":"real","mean":"a bracha"},
    {"show":"נְשָׁמָה","say":"n'shaw-maw","kind":"real","mean":"a neshamah"},
    {"show":"סְפָרִים","say":"s'faw-reem","kind":"real","mean":"sefarim"},
    {"show":"זְגֹב","say":"z'gov","kind":"made"},
    {"show":"שְׁנַיִם","say":"sh'na-yim","kind":"real","mean":"two"},
    {"show":"תְּסֵף","say":"t'sayf","kind":"made"}
  ],
  check2: [
    {"show":"גְּבָף","say":"g'vawf","kind":"made"},
    {"show":"תְּשֵׂם","say":"t'saym","kind":"made"},
    {"show":"לְתֹשׁ","say":"l'sosh","kind":"made"},
    {"show":"שְׂתֹס","say":"s'sos","kind":"made"},
    {"show":"שְׁדָב","say":"sh'dawv","kind":"made"},
    {"show":"שְׁחָף","say":"sh'chawf","kind":"made"}
  ],
 },
 "n:sheva2": {
  wedo: [
    {"show":"יִצְחָק","say":"Yitz-chawk","kind":"real","mean":"Yitzchak"},
    {"show":"דֻּלְנֹ","say":"dool-no","kind":"made"},
    {"show":"וִתְבֹּ","say":"vis-bo","kind":"made"}
  ],
  youdo: [
    {"show":"מִדְבָּר","say":"mid-bawr","kind":"real","mean":"the midbar"},
    {"show":"מִזְרָח","say":"miz-rawch","kind":"real","mean":"the east"},
    {"show":"מַלְכָּה","say":"mal-kaw","kind":"real","mean":"a queen"},
    {"show":"דֶּגְלָ","say":"deg-law","kind":"made"},
    {"show":"רוֹ  דֻּ  דֻּלְנֹ","say":"ro doo dool-no","kind":"row"},
    {"show":"סַ  וֶ  עֶקְפֵּ","say":"sah veh ek-pay","kind":"row"},
    {"show":"וִתְבֹּ  עוֹ  וֻשְׂגֹּ","say":"vis-bo o voos-go","kind":"row"},
    {"show":"אֻ  פָּ  דֻּלְנֹ","say":"oo paw dool-no","kind":"row"}
  ],
  check: [
    {"show":"מִנְחָה","say":"min-chaw","kind":"real","mean":"Minchah"},
    {"show":"מִנְיָן","say":"min-yawn","kind":"real","mean":"a minyan"},
    {"show":"מִצְוָה","say":"mitz-vaw","kind":"real","mean":"a mitzvah"},
    {"show":"וֻשְׂגֹּ","say":"voos-go","kind":"made"},
    {"show":"מִקְדָּשׁ","say":"mik-dawsh","kind":"real","mean":"the Beis Hamikdash"},
    {"show":"מִשְׁנָה","say":"mish-naw","kind":"real","mean":"Mishnah"}
  ],
  check2: [
    {"show":"שֻׁלְחָן","say":"shool-chawn","kind":"real","mean":"a table"},
    {"show":"אַקְזָ","say":"ak-zaw","kind":"made"},
    {"show":"בַּשְׂפָּ","say":"bas-paw","kind":"made"},
    {"show":"לִבְזָ","say":"liv-zaw","kind":"made"},
    {"show":"שִׂמְחָה","say":"sim-chaw","kind":"real","mean":"joy"},
    {"show":"תַּלְמִיד","say":"tal-meed","kind":"real","mean":"a talmid"}
  ],
 },
 "n:kaf-sheva": {
  wedo: [
    {"show":"אֵיךְ","say":"aych","kind":"real","mean":"how"},
    {"show":"רָדֶךְ","say":"raw-dech","kind":"made"},
    {"show":"וָקָךְ","say":"vaw-kawch","kind":"made"}
  ],
  youdo: [
    {"show":"לֵךְ","say":"laych","kind":"real","mean":"go"},
    {"show":"בָּרוּךְ","say":"baw-rooch","kind":"real","mean":"blessed"},
    {"show":"דֶּרֶךְ","say":"de-rech","kind":"real","mean":"a road"},
    {"show":"גָּקֹךְ","say":"gaw-koch","kind":"made"},
    {"show":"זוּ  סָ  טָוַךְ","say":"zoo saw taw-vach","kind":"row"},
    {"show":"אָתִךְ  קִ  יֹ","say":"aw-sich kee yo","kind":"row"},
    {"show":"וָקָךְ  גֹּ  מֶ","say":"vaw-kawch go meh","kind":"row"},
    {"show":"פַּ  מָחֹךְ  סוּ","say":"pah maw-choch soo","kind":"row"}
  ],
  check: [
    {"show":"הָלַךְ","say":"haw-lach","kind":"real","mean":"he went"},
    {"show":"חֹשֶׁךְ","say":"cho-shech","kind":"real","mean":"darkness"},
    {"show":"מֶלֶךְ","say":"me-lech","kind":"real","mean":"a king"},
    {"show":"מָחֹךְ","say":"maw-choch","kind":"made"},
    {"show":"אָתִךְ","say":"aw-sich","kind":"made"},
    {"show":"טָוַךְ","say":"taw-vach","kind":"made"}
  ],
  check2: [
    {"show":"שָׁזֶךְ","say":"shaw-zech","kind":"made"},
    {"show":"יָגִךְ","say":"yaw-gich","kind":"made"},
    {"show":"שָׁפִךְ","say":"shaw-fich","kind":"made"},
    {"show":"עָהִךְ","say":"aw-hich","kind":"made"},
    {"show":"וָחֵךְ","say":"vaw-chaych","kind":"made"},
    {"show":"נָרֵךְ","say":"naw-raych","kind":"made"}
  ],
 },
 "check:bridge": {
  wedo: [

  ],
  youdo: [
    {"show":"יִשְׂרָאֵל","say":"Yis-raw-ayl","kind":"real","mean":"Yisrael"},
    {"show":"אַבְרָהָם","say":"Av-raw-hawm","kind":"real","mean":"Avraham"},
    {"show":"בְּרָכָה","say":"b'raw-chaw","kind":"real","mean":"a bracha"},
    {"show":"יִצְחָק","say":"Yitz-chawk","kind":"real","mean":"Yitzchak"},
    {"show":"שְׁמַע","say":"sh'ma","kind":"real","mean":"hear"},
    {"show":"מִקְדָּשׁ","say":"mik-dawsh","kind":"real","mean":"the Beis Hamikdash"},
    {"show":"לֵךְ","say":"laych","kind":"real","mean":"go"},
    {"show":"מִדְבָּר","say":"mid-bawr","kind":"real","mean":"the midbar"},
    {"show":"דְּבַשׁ","say":"d'vash","kind":"real","mean":"honey"},
    {"show":"שְׁנַיִם","say":"sh'na-yim","kind":"real","mean":"two"}
  ],
  check: [
    {"show":"שֻׁלְחָן","say":"shool-chawn","kind":"real","mean":"a table"},
    {"show":"מַלְכָּה","say":"mal-kaw","kind":"real","mean":"a queen"},
    {"show":"מִזְרָח","say":"miz-rawch","kind":"real","mean":"the east"},
    {"show":"בָּרוּךְ","say":"baw-rooch","kind":"real","mean":"blessed"},
    {"show":"מֶלֶךְ","say":"me-lech","kind":"real","mean":"a king"},
    {"show":"מִנְיָן","say":"min-yawn","kind":"real","mean":"a minyan"}
  ],
  check2: [
    {"show":"אֵיךְ","say":"aych","kind":"real","mean":"how"},
    {"show":"חֹשֶׁךְ","say":"cho-shech","kind":"real","mean":"darkness"},
    {"show":"נְשָׁמָה","say":"n'shaw-maw","kind":"real","mean":"a neshamah"},
    {"show":"מִשְׁנָה","say":"mish-naw","kind":"real","mean":"Mishnah"},
    {"show":"שִׂמְחָה","say":"sim-chaw","kind":"real","mean":"joy"},
    {"show":"מִצְוָה","say":"mitz-vaw","kind":"real","mean":"a mitzvah"}
  ],
 },
 "n:chataf": {
  wedo: [
    {"show":"אֱמֶת","say":"e-mes","kind":"real","mean":"truth"},
    {"show":"אֱכֹ","say":"e-cho","kind":"made"},
    {"show":"אֱוֵ","say":"e-vay","kind":"made"}
  ],
  youdo: [
    {"show":"אֲנִי","say":"a-nee","kind":"real","mean":"I"},
    {"show":"אֲרוֹן","say":"a-ron","kind":"real","mean":"an aron"},
    {"show":"אֲרִי","say":"a-ree","kind":"real","mean":"a lion"},
    {"show":"אֲוָ","say":"a-vaw","kind":"made"},
    {"show":"אֱסֵ  מֵ  צֶ","say":"e-say may tzeh","kind":"row"},
    {"show":"טֹ  אֱכֹ  קֶ","say":"to e-cho keh","kind":"row"},
    {"show":"אֱסֵ  רֻ  בִּ","say":"e-say roo bee","kind":"row"},
    {"show":"כַּ  חֲגֹ  חוֹ","say":"kah cha-go cho","kind":"row"}
  ],
  check: [
    {"show":"אֲשֶׁר","say":"a-sher","kind":"real","mean":"that"},
    {"show":"חֲלוֹם","say":"cha-lom","kind":"real","mean":"a dream"},
    {"show":"חֲמוֹר","say":"cha-mor","kind":"real","mean":"a donkey"},
    {"show":"אֲרָ","say":"a-raw","kind":"made"},
    {"show":"אַהֲרֹן","say":"A-ha-ron","kind":"real","mean":"Aharon"},
    {"show":"עֲבוֹדָה","say":"a-vo-daw","kind":"real","mean":"work"}
  ],
  check2: [
    {"show":"עֲנָנִים","say":"a-naw-neem","kind":"real","mean":"clouds"},
    {"show":"אֲטָ","say":"a-taw","kind":"made"},
    {"show":"עֲלֹ","say":"a-lo","kind":"made"},
    {"show":"עֲסֹ","say":"a-so","kind":"made"},
    {"show":"חֲגֹ","say":"cha-go","kind":"made"},
    {"show":"אֱסֵ","say":"e-say","kind":"made"}
  ],
 },
 "n:endpasach": {
  wedo: [
    {"show":"כֹּחַ","say":"ko-ach","kind":"real","mean":"strength"},
    {"show":"כֵּחַ","say":"kay-ach","kind":"made"},
    {"show":"וֹחַ","say":"vo-ach","kind":"made"}
  ],
  youdo: [
    {"show":"לוּחַ","say":"loo-ach","kind":"real","mean":"a board"},
    {"show":"מֹחַ","say":"mo-ach","kind":"real","mean":"a brain"},
    {"show":"נֹחַ","say":"No-ach","kind":"real","mean":"Noach"},
    {"show":"טֵחַ","say":"tay-ach","kind":"made"},
    {"show":"טֵחַ  דֶּ  דֹּ","say":"tay-ach deh do","kind":"row"},
    {"show":"טֵחַ  שֻׁ  עֹ","say":"tay-ach shoo o","kind":"row"},
    {"show":"טֶ  פֶּ  וֹחַ","say":"teh peh vo-ach","kind":"row"},
    {"show":"קֵ  חַ  וֹחַ","say":"kay chah vo-ach","kind":"row"}
  ],
  check: [
    {"show":"רוּחַ","say":"roo-ach","kind":"real","mean":"the wind"},
    {"show":"יָרֵחַ","say":"yaw-ray-ach","kind":"real","mean":"the moon"},
    {"show":"מָשִׁיחַ","say":"Maw-shee-ach","kind":"real","mean":"Moshiach"},
    {"show":"טוּחַ","say":"too-ach","kind":"made"},
    {"show":"פָּתוּחַ","say":"paw-soo-ach","kind":"real","mean":"open"},
    {"show":"שָׁבוּעַ","say":"shaw-voo-a","kind":"real","mean":"a week"}
  ],
  check2: [
    {"show":"שָׂמֵחַ","say":"saw-may-ach","kind":"real","mean":"happy"},
    {"show":"שֵׂחַ","say":"say-ach","kind":"made"},
    {"show":"סוּחַ","say":"soo-ach","kind":"made"},
    {"show":"כּוּחַ","say":"koo-ach","kind":"made"},
    {"show":"הֵחַ","say":"hay-ach","kind":"made"},
    {"show":"סֵחַ","say":"say-ach","kind":"made"}
  ],
 },
 "n:dagesh": {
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
    {"show":"חֲנֻכָּה","say":"Cha-nook-kaw","kind":"real","mean":"Chanukah"},
    {"show":"תַּפּוּחַ","say":"tap-poo-ach","kind":"real","mean":"an apple"},
    {"show":"אֲרִי","say":"a-ree","kind":"real","mean":"a lion"},
    {"show":"נֹחַ","say":"No-ach","kind":"real","mean":"Noach"},
    {"show":"פָּתוּחַ","say":"paw-soo-ach","kind":"real","mean":"open"},
    {"show":"שָׂמֵחַ","say":"saw-may-ach","kind":"real","mean":"happy"},
    {"show":"חֲלוֹם","say":"cha-lom","kind":"real","mean":"a dream"},
    {"show":"מָשִׁיחַ","say":"Maw-shee-ach","kind":"real","mean":"Moshiach"},
    {"show":"לוּחַ","say":"loo-ach","kind":"real","mean":"a board"},
    {"show":"כָּל","say":"kol","kind":"real","mean":"all"}
  ],
  check: [
    {"show":"יָרֵחַ","say":"yaw-ray-ach","kind":"real","mean":"the moon"},
    {"show":"אַהֲרֹן","say":"A-ha-ron","kind":"real","mean":"Aharon"},
    {"show":"רוּחַ","say":"roo-ach","kind":"real","mean":"the wind"},
    {"show":"חָכְמָה","say":"choch-maw","kind":"real","mean":"wisdom"},
    {"show":"מֹחַ","say":"mo-ach","kind":"real","mean":"a brain"},
    {"show":"עֲבוֹדָה","say":"a-vo-daw","kind":"real","mean":"work"}
  ],
  check2: [
    {"show":"אֲרוֹן","say":"a-ron","kind":"real","mean":"an aron"},
    {"show":"חֲמוֹר","say":"cha-mor","kind":"real","mean":"a donkey"},
    {"show":"שָׁבוּעַ","say":"shaw-voo-a","kind":"real","mean":"a week"},
    {"show":"אֱמֶת","say":"e-mes","kind":"real","mean":"truth"},
    {"show":"עֲנָנִים","say":"a-naw-neem","kind":"real","mean":"clouds"},
    {"show":"אֲנִי","say":"a-nee","kind":"real","mean":"I"}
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
    {"show":"וְקַיָּם","say":"v'kay-yawm","kind":"part"}
  ],
  youdo: [
    {"show":"מֶלֶךְ","say":"me-lech","kind":"part"},
    {"show":"חַי","say":"chai","kind":"part"},
    {"show":"וְקַיָּם","say":"v'kay-yawm","kind":"part"},
    {"show":"מֶלֶךְ חַי וְקַיָּם","say":"me-lech chai v'kay-yawm","kind":"line","mean":"King who lives forever"},
    {"show":"בְּחֶמְלָה","say":"b'chem-law","kind":"part"},
    {"show":"רַבָּה","say":"rab-baw","kind":"part"},
    {"show":"אֱמוּנָתֶךָ","say":"e-moo-naw-se-chaw","kind":"part"},
    {"show":"בְּחֶמְלָה רַבָּה אֱמוּנָתֶךָ","say":"b'chem-law rab-baw e-moo-naw-se-chaw","kind":"line","mean":"with mercy; great is Your faithfulness"}
  ],
  check: [
    {"show":"מֶלֶךְ חַי וְקַיָּם","say":"me-lech chai v'kay-yawm","kind":"line","mean":"King who lives forever"},
    {"show":"בְּחֶמְלָה רַבָּה אֱמוּנָתֶךָ","say":"b'chem-law rab-baw e-moo-naw-se-chaw","kind":"line","mean":"with mercy; great is Your faithfulness"},
    {"show":"מֶלֶךְ","say":"me-lech","kind":"part"},
    {"show":"חַי","say":"chai","kind":"part"},
    {"show":"בְּחֶמְלָה","say":"b'chem-law","kind":"part"},
    {"show":"רַבָּה","say":"rab-baw","kind":"part"}
  ],
  check2: [
    {"show":"בְּחֶמְלָה רַבָּה אֱמוּנָתֶךָ","say":"b'chem-law rab-baw e-moo-naw-se-chaw","kind":"line","mean":"with mercy; great is Your faithfulness"},
    {"show":"מֶלֶךְ חַי וְקַיָּם","say":"me-lech chai v'kay-yawm","kind":"line","mean":"King who lives forever"},
    {"show":"חַי","say":"chai","kind":"part"},
    {"show":"וְקַיָּם","say":"v'kay-yawm","kind":"part"},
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
    {"show":"מֶלֶךְ חַי וְקַיָּם","say":"me-lech chai v'kay-yawm","kind":"line","mean":"King who lives forever"},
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
    {"show":"מֶלֶךְ חַי וְקַיָּם","say":"me-lech chai v'kay-yawm","kind":"line","mean":"King who lives forever"},
    {"show":"מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל","say":"mish-k'no-se-chaw yis-raw-ayl","kind":"line","mean":"your homes, Yisrael"},
    {"show":"תּוֹרָה צִוָּה לָנוּ מֹשֶׁה","say":"to-raw tziv-vaw law-noo mo-sheh","kind":"line","mean":"Moshe commanded us the Torah"}
  ],
 },
};
const API = {ITEMS, of: id => ITEMS[id] || null};
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.KriahItems = API;
})(typeof self !== 'undefined' ? self : this);
