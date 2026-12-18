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
 "n:kometz+א+בּ": {
  ido: [
    {"show":"אָ","say":"aw","parts":["א","ָ"],"partsSay":["(quiet)","aw"],"kind":"beat"},
    {"show":"בָּ","say":"baw","parts":["בּ","ָ"],"partsSay":["b","aw"],"kind":"beat"}
  ],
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
    {"show":"אָ  בָּאָ  בָּ","say":"aw baw-aw baw","kind":"row"},
    {"show":"בּ   א","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"בּ   כּ","say":"Beis","kind":"pick","ask":"Which one is Beis?","answer":"בּ"},
    {"show":"בָּ   אָ","say":"baw","kind":"pick","ask":"Which one says \"baw\"?","answer":"בָּ"},
    {"show":"בָּ  אָ  בָּאָ","say":"baw aw baw-aw","kind":"row"}
  ],
 },
 "n:ב": {
  ido: [
    {"show":"אָבָ","say":"aw-vaw","parts":["אָ","בָ"],"partsSay":["aw","vaw"],"kind":"made"}
  ],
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
  ido: [
    {"show":"גָּ","say":"gaw","parts":["גּ","ָ"],"partsSay":["g","aw"],"kind":"beat"}
  ],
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
 "n:ד": {
  ido: [
    {"show":"דָּ","say":"daw","parts":["דּ","ָ"],"partsSay":["d","aw"],"kind":"beat"},
    {"show":"דָּג","say":"dawg","parts":["dawg"],"mean":"a fish","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"דָּ","say":"daw","kind":"beat"},
    {"show":"דָּג","say":"dawg","kind":"real","mean":"a fish"},
    {"show":"אָדָג","say":"aw-dawg","kind":"made"}
  ],
  youdo: [
    {"show":"דָּגָב","say":"daw-gawv","kind":"made"},
    {"show":"גָּדָב","say":"gaw-dawv","kind":"made"},
    {"show":"ד","say":"Daled","kind":"name"},
    {"show":"ד   ר","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"גָּ  אָ  דָּ","say":"gaw aw daw","kind":"row"},
    {"show":"בָּ  דָּ  גָּ","say":"baw daw gaw","kind":"row"},
    {"show":"בָּ  גָּ  דָּ","say":"baw gaw daw","kind":"row"},
    {"show":"אָ  גָּ  דָּ","say":"aw gaw daw","kind":"row"}
  ],
  check: [
    {"show":"בָּדָ","say":"baw-daw","kind":"made"},
    {"show":"דָּגָ","say":"daw-gaw","kind":"made"},
    {"show":"דָּב","say":"dawv","kind":"made"},
    {"show":"ר   ד","say":"Daled","kind":"pick","ask":"Which one is Daled?","answer":"ד"},
    {"show":"דָּבָ","say":"daw-vaw","kind":"made"},
    {"show":"דָּבָג","say":"daw-vawg","kind":"made"}
  ],
  check2: [
    {"show":"גָּבָד","say":"gaw-vawd","kind":"made"},
    {"show":"אָד","say":"awd","kind":"made"},
    {"show":"אָדָ","say":"aw-daw","kind":"made"},
    {"show":"אָבָד","say":"aw-vawd","kind":"made"},
    {"show":"בָּדָג","say":"baw-dawg","kind":"made"},
    {"show":"אָדָב","say":"aw-dawv","kind":"made"}
  ],
 },
 "n:ה": {
  ido: [
    {"show":"הָ","say":"haw","parts":["ה","ָ"],"partsSay":["h","aw"],"kind":"beat"}
  ],
  wedo: [
    {"show":"הָ","say":"haw","kind":"beat"},
    {"show":"בָּהָד","say":"baw-hawd","kind":"made"},
    {"show":"דָּהָב","say":"daw-hawv","kind":"made"}
  ],
  youdo: [
    {"show":"אָהָד","say":"aw-hawd","kind":"made"},
    {"show":"ה","say":"Hei","kind":"name"},
    {"show":"ה   ח","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"בָּ  גָּ  הָ","say":"baw gaw haw","kind":"row"},
    {"show":"הָ  אָ  בָּ","say":"haw aw baw","kind":"row"},
    {"show":"אָ  הָ  גָּ","say":"aw haw gaw","kind":"row"},
    {"show":"בָּ  דָּ  הָ","say":"baw daw haw","kind":"row"},
    {"show":"בָּ  הָ  גָּ","say":"baw haw gaw","kind":"row"}
  ],
  check: [
    {"show": "אָהָב", "say": "aw-hawv", "kind": "made"},
    {"show":"הָבָ","say":"haw-vaw","kind":"made"},
    {"show":"הָגָ","say":"haw-gaw","kind":"made"},
    {"show":"ח   ה","say":"Hei","kind":"pick","ask":"Which one is Hei?","answer":"ה"},
    {"show":"הָד","say":"hawd","kind":"made"},
    {"show": "גָּהָד", "say": "gaw-hawd", "kind": "made"}
  ],
  check2: [
    {"show":"הָב","say":"hawv","kind":"made"},
    {"show":"גָּהָב","say":"gaw-hawv","kind":"made"},
    {"show": "בָּהָב", "say": "baw-hawv", "kind": "made"},
    {"show":"הָדָג","say":"haw-dawg","kind":"made"},
    {"show":"הָגָב","say":"haw-gawv","kind":"made"},
    {"show":"דָּהָד","say":"daw-hawd","kind":"made"}
  ],
 },
 "n:ו": {
  ido: [
    {"show":"וָ","say":"vaw","parts":["ו","ָ"],"partsSay":["v","aw"],"kind":"beat"},
    {"show":"וָו","say":"vawv","parts":["vawv"],"mean":"a hook","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"וָ","say":"vaw","kind":"beat"},
    {"show":"וָו","say":"vawv","kind":"real","mean":"a hook"},
    {"show":"הָוָג","say":"haw-vawg","kind":"made"}
  ],
  youdo: [
    {"show":"הָוָד","say":"haw-vawd","kind":"made"},
    {"show":"וָגָב","say":"vaw-gawv","kind":"made"},
    {"show":"ו","say":"Vov","kind":"name"},
    {"show":"ו   ז","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"דָּ  גָּ  וָ","say":"daw gaw vaw","kind":"row"},
    {"show":"וָ  אָ  בָּ","say":"vaw aw baw","kind":"row"},
    {"show":"וָ  בָּ  הָ","say":"vaw baw haw","kind":"row"},
    {"show":"אָ  הָ  וָ","say":"aw haw vaw","kind":"row"}
  ],
  check: [
    {"show":"בָּוָג","say":"baw-vawg","kind":"made"},
    {"show":"גָּוָד","say":"gaw-vawd","kind":"made"},
    {"show":"אָוָג","say":"aw-vawg","kind":"made"},
    {"show":"ז   ו","say":"Vov","kind":"pick","ask":"Which one is Vov?","answer":"ו"},
    {"show":"וָג","say":"vawg","kind":"made"},
    {"show":"וָהָב","say":"vaw-hawv","kind":"made"}
  ],
  check2: [
    {"show":"אָוָב","say":"aw-vawv","kind":"made"},
    {"show":"אָוָד","say":"aw-vawd","kind":"made"},
    {"show":"דָּוָ","say":"daw-vaw","kind":"made"},
    {"show": "וָהָד", "say": "vaw-hawd", "kind": "made"},
    {"show":"וָב","say":"vawv","kind":"made"},
    {"show":"דָּוָב","say":"daw-vawv","kind":"made"}
  ],
 },
 "n:ז": {
  ido: [
    {"show":"זָ","say":"zaw","parts":["ז","ָ"],"partsSay":["z","aw"],"kind":"beat"},
    {"show":"זָז","say":"zawz","parts":["zawz"],"mean":"moves","real":true,"kind":"real"},
    {"show":"זָהָב","say":"zaw-hawv","parts":["zaw","hawv"],"mean":"gold","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"זָ","say":"zaw","kind":"beat"},
    {"show":"זָז","say":"zawz","kind":"real","mean":"moves"},
    {"show":"בָּדָז","say":"baw-dawz","kind":"made"}
  ],
  youdo: [
    {"show":"זָהָב","say":"zaw-hawv","kind":"real","mean":"gold"},
    {"show":"וָז","say":"vawz","kind":"made"},
    {"show":"הָבָז","say":"haw-vawz","kind":"made"},
    {"show":"ז","say":"Zayin","kind":"name"},
    {"show":"ז   ו","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"הָ  זָ  וָ","say":"haw zaw vaw","kind":"row"},
    {"show":"בָּ  זָ  אָ","say":"baw zaw aw","kind":"row"},
    {"show":"זָ  דָּ  הָ","say":"zaw daw haw","kind":"row"}
  ],
  check: [
    {"show":"וָהָז","say":"vaw-hawz","kind":"made"},
    {"show":"דָּזָב","say":"daw-zawv","kind":"made"},
    {"show":"בָּז","say":"bawz","kind":"made"},
    {"show":"ו   ז","say":"Zayin","kind":"pick","ask":"Which one is Zayin?","answer":"ז"},
    {"show":"זָדָב","say":"zaw-dawv","kind":"made"},
    {"show":"דָּזָג","say":"daw-zawg","kind":"made"}
  ],
  check2: [
    {"show":"זָוָ","say":"zaw-vaw","kind":"made"},
    {"show":"זָהָד","say":"zaw-hawd","kind":"made"},
    {"show":"גָּז","say":"gawz","kind":"made"},
    {"show":"בָּוָז","say":"baw-vawz","kind":"made"},
    {"show":"גָּוָז","say":"gaw-vawz","kind":"made"},
    {"show":"הָוָז","say":"haw-vawz","kind":"made"}
  ],
 },
 "n:ח": {
  ido: [
    {"show":"חָ","say":"chaw","parts":["ח","ָ"],"partsSay":["ch","aw"],"kind":"beat"}
  ],
  wedo: [
    {"show":"חָ","say":"chaw","kind":"beat"},
    {"show":"אָח","say":"awch","kind":"real","mean":"a brother"},
    {"show":"אָזָח","say":"aw-zawch","kind":"made"}
  ],
  youdo: [
    {"show":"גָּחָב","say":"gaw-chawv","kind":"made"},
    {"show":"חָדָז","say":"chaw-dawz","kind":"made"},
    {"show":"ח","say":"Ches","kind":"name"},
    {"show":"ח   ה","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"וָ  חָ  דָּ","say":"vaw chaw daw","kind":"row"},
    {"show":"גָּ  חָ  הָ","say":"gaw chaw haw","kind":"row"},
    {"show":"הָ  גָּ  חָ","say":"haw gaw chaw","kind":"row"},
    {"show":"חָ  זָ  וָ","say":"chaw zaw vaw","kind":"row"}
  ],
  check: [
    {"show":"גָּח","say":"gawch","kind":"made"},
    {"show":"בָּדָח","say":"baw-dawch","kind":"made"},
    {"show":"חָבָד","say":"chaw-vawd","kind":"made"},
    {"show":"ה   ח","say":"Ches","kind":"pick","ask":"Which one is Ches?","answer":"ח"},
    {"show":"הָחָד","say":"haw-chawd","kind":"made"},
    {"show":"חָב","say":"chawv","kind":"made"}
  ],
  check2: [
    {"show":"דָּחָב","say":"daw-chawv","kind":"made"},
    {"show":"חָהָד","say":"chaw-hawd","kind":"made"},
    {"show":"בָּחָד","say":"baw-chawd","kind":"made"},
    {"show":"דָּבָח","say":"daw-vawch","kind":"made"},
    {"show":"זָדָח","say":"zaw-dawch","kind":"made"},
    {"show":"גָּחָ","say":"gaw-chaw","kind":"made"}
  ],
 },
 "n:ט": {
  ido: [
    {"show":"טָ","say":"taw","parts":["ט","ָ"],"partsSay":["t","aw"],"kind":"beat"}
  ],
  wedo: [
    {"show":"טָ","say":"taw","kind":"beat"},
    {"show":"טָגָ","say":"taw-gaw","kind":"made"},
    {"show":"בָּוָט","say":"baw-vawt","kind":"made"}
  ],
  youdo: [
    {"show":"הָטָז","say":"haw-tawz","kind":"made"},
    {"show":"ט","say":"Tes","kind":"name"},
    {"show":"ט   מ","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"וָ  טָ  אָ","say":"vaw taw aw","kind":"row"},
    {"show":"טָ  אָ  דָּ","say":"taw aw daw","kind":"row"},
    {"show":"הָ  דָּ  טָ","say":"haw daw taw","kind":"row"},
    {"show":"טָ  דָּ  חָ","say":"taw daw chaw","kind":"row"},
    {"show":"הָ  טָ  דָּ","say":"haw taw daw","kind":"row"}
  ],
  check: [
    {"show":"גָּוָט","say":"gaw-vawt","kind":"made"},
    {"show":"חָטָז","say":"chaw-tawz","kind":"made"},
    {"show":"דָּטָ","say":"daw-taw","kind":"made"},
    {"show":"מ   ט","say":"Tes","kind":"pick","ask":"Which one is Tes?","answer":"ט"},
    {"show":"טָוָז","say":"taw-vawz","kind":"made"},
    {"show":"טָהָב","say":"taw-hawv","kind":"made"}
  ],
  check2: [
    {"show": "דָּט", "say": "dawt", "kind": "made"},
    {"show":"גָּטָד","say":"gaw-tawd","kind":"made"},
    {"show":"בָּטָ","say":"baw-taw","kind":"made"},
    {"show":"טָגָז","say":"taw-gawz","kind":"made"},
    {"show":"הָטָח","say":"haw-tawch","kind":"made"},
    {"show":"וָטָג","say":"vaw-tawg","kind":"made"}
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
    {"show":"טָזָד","say":"taw-zawd","kind":"made"},
    {"show":"זָד","say":"zawd","kind":"made"},
    {"show":"טָדָב","say":"taw-dawv","kind":"made"}
  ],
  check: [
    {"show":"טָז","say":"tawz","kind":"made"},
    {"show":"דָּבָט","say":"daw-vawt","kind":"made"},
    {"show":"חָוָח","say":"chaw-vawch","kind":"made"},
    {"show":"דָּחָ","say":"daw-chaw","kind":"made"},
    {"show":"וָאָט","say":"vaw-awt","kind":"made"},
    {"show":"חָגָז","say":"chaw-gawz","kind":"made"}
  ],
  check2: [
    {"show":"אָזָט","say":"aw-zawt","kind":"made"},
    {"show":"וָח","say":"vawch","kind":"made"},
    {"show":"בָּזָט","say":"baw-zawt","kind":"made"},
    {"show":"הָד","say":"hawd","kind":"made"},
    {"show":"אָדָט","say":"aw-dawt","kind":"made"},
    {"show":"חָזָז","say":"chaw-zawz","kind":"made"}
  ],
 },
 "n:י": {
  ido: [
    {"show":"יָ","say":"yaw","parts":["י","ָ"],"partsSay":["y","aw"],"kind":"beat"},
    {"show":"יָד","say":"yawd","parts":["yawd"],"mean":"a hand","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"יָ","say":"yaw","kind":"beat"},
    {"show":"יָד","say":"yawd","kind":"real","mean":"a hand"},
    {"show":"וָיָ","say":"vaw-yaw","kind":"made"}
  ],
  youdo: [
    {"show":"גָּיָד","say":"gaw-yawd","kind":"made"},
    {"show":"יָוָ","say":"yaw-vaw","kind":"made"},
    {"show":"י","say":"Yud","kind":"name"},
    {"show":"י   ו","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"דָּ  יָ  גָּ","say":"daw yaw gaw","kind":"row"},
    {"show":"גָּ  יָ  הָ","say":"gaw yaw haw","kind":"row"},
    {"show":"יָ  וָ  בָּ","say":"yaw vaw baw","kind":"row"},
    {"show":"חָ  דָּ  יָ","say":"chaw daw yaw","kind":"row"}
  ],
  check: [
    {"show":"יָבָט","say":"yaw-vawt","kind":"made"},
    {"show":"יָדָז","say":"yaw-dawz","kind":"made"},
    {"show":"יָדָט","say":"yaw-dawt","kind":"made"},
    {"show":"ו   י","say":"Yud","kind":"pick","ask":"Which one is Yud?","answer":"י"},
    {"show":"דָּיָז","say":"daw-yawz","kind":"made"},
    {"show":"יָחָד","say":"yaw-chawd","kind":"made"}
  ],
  check2: [
    {"show":"טָיָ","say":"taw-yaw","kind":"made"},
    {"show":"זָיָב","say":"zaw-yawv","kind":"made"},
    {"show":"יָוָב","say":"yaw-vawv","kind":"made"},
    {"show":"יָחָג","say":"yaw-chawg","kind":"made"},
    {"show":"יָחָט","say":"yaw-chawt","kind":"made"},
    {"show":"אָיָח","say":"aw-yawch","kind":"made"}
  ],
 },
 "n:כּ": {
  ido: [
    {"show":"כָּ","say":"kaw","parts":["כּ","ָ"],"partsSay":["k","aw"],"kind":"beat"}
  ],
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
  ido: [
    {"show":"אָכָב","say":"aw-chawv","parts":["אָ","כָב"],"partsSay":["aw","chawv"],"kind":"made"}
  ],
  wedo: [
    {"show":"וָכָג","say":"vaw-chawg","kind":"made"},
    {"show":"יָכָז","say":"yaw-chawz","kind":"made"}
  ],
  youdo: [
    {"show":"בָּכָח","say":"baw-chawch","kind":"made"},
    {"show":"כ","say":"Chaf","kind":"name"},
    {"show":"כ   ב","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"כָּ  וָ  זָכָח","say":"kaw vaw zaw-chawch","kind":"row"},
    {"show":"וָכָג  וָ  דָּכָג","say":"vaw-chawg vaw daw-chawg","kind":"row"},
    {"show":"גָּ  כָּ  אָכָז","say":"gaw kaw aw-chawz","kind":"row"},
    {"show":"דָּ  דָּכָג  גָּ","say":"daw daw-chawg gaw","kind":"row"},
    {"show":"בָּכָח  יָכָז  וָ","say":"baw-chawch yaw-chawz vaw","kind":"row"}
  ],
  check: [
    {"show":"זָכָח","say":"zaw-chawch","kind":"made"},
    {"show":"אָכָז","say":"aw-chawz","kind":"made"},
    {"show":"דָּכָג","say":"daw-chawg","kind":"made"},
    {"show":"ב   כ","say":"Chaf","kind":"pick","ask":"Which one is Chaf?","answer":"כ"},
    {"show":"וָכָח","say":"vaw-chawch","kind":"made"},
    {"show":"דָּכָז","say":"daw-chawz","kind":"made"}
  ],
  check2: [
    {"show":"וָכָז","say":"vaw-chawz","kind":"made"},
    {"show":"הָכָט","say":"haw-chawt","kind":"made"},
    {"show":"הָכָח","say":"haw-chawch","kind":"made"},
    {"show":"וָכָט","say":"vaw-chawt","kind":"made"},
    {"show":"בָּכָג","say":"baw-chawg","kind":"made"},
    {"show":"טָכָז","say":"taw-chawz","kind":"made"}
  ],
 },
 "n:ך": {
  ido: [
    {"show":"דָּךָ","say":"daw-chaw","parts":["דָּ","ךָ"],"partsSay":["daw","chaw"],"kind":"made"}
  ],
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
    {"show":"אָזָךָ","say":"aw-zaw-chaw","kind":"made"},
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
    {"show":"טָ  זָךָ","say":"taw zaw-chaw","kind":"row"},
    {"show":"ן   ך","say":"Chaf at the end","kind":"pick","ask":"Which one is Chaf at the end?","answer":"ך"},
    {"show":"גָּבָךָ  כָּ","say":"gaw-vaw-chaw kaw","kind":"row"}
  ],
 },
 "n:ל": {
  ido: [
    {"show":"לָ","say":"law","parts":["ל","ָ"],"partsSay":["l","aw"],"kind":"beat"},
    {"show":"חָלָב","say":"chaw-lawv","parts":["chaw","lawv"],"mean":"milk","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"לָ","say":"law","kind":"beat"},
    {"show":"חָלָב","say":"chaw-lawv","kind":"real","mean":"milk"},
    {"show":"כָּלָג","say":"kaw-lawg","kind":"made"}
  ],
  youdo: [
    {"show":"אָטָל","say":"aw-tawl","kind":"made"},
    {"show":"הָכָל","say":"haw-chawl","kind":"made"},
    {"show":"ל","say":"Lamed","kind":"name"},
    {"show":"ל   ך","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"יָ  לָ  טָ","say":"yaw law taw","kind":"row"},
    {"show":"לָ  חָ  בָּ","say":"law chaw baw","kind":"row"},
    {"show":"לָ  כָּ  גָּ","say":"law kaw gaw","kind":"row"},
    {"show":"הָ  לָ  זָ","say":"haw law zaw","kind":"row"}
  ],
  check: [
    {"show":"הָדָל","say":"haw-dawl","kind":"made"},
    {"show":"יָלָ","say":"yaw-law","kind":"made"},
    {"show":"טָלָ","say":"taw-law","kind":"made"},
    {"show":"ך   ל","say":"Lamed","kind":"pick","ask":"Which one is Lamed?","answer":"ל"},
    {"show":"טָיָל","say":"taw-yawl","kind":"made"},
    {"show":"יָכָל","say":"yaw-chawl","kind":"made"}
  ],
  check2: [
    {"show":"לָכָז","say":"law-chawz","kind":"made"},
    {"show":"הָלָט","say":"haw-lawt","kind":"made"},
    {"show":"הָלָח","say":"haw-lawch","kind":"made"},
    {"show":"זָלָג","say":"zaw-lawg","kind":"made"},
    {"show":"בָּגָל","say":"baw-gawl","kind":"made"},
    {"show":"גָּזָל","say":"gaw-zawl","kind":"made"}
  ],
 },
 "n:מ": {
  ido: [
    {"show":"מָ","say":"maw","parts":["מ","ָ"],"partsSay":["m","aw"],"kind":"beat"}
  ],
  wedo: [
    {"show":"מָ","say":"maw","kind":"beat"},
    {"show":"גָּמָל","say":"gaw-mawl","kind":"real","mean":"a camel"},
    {"show":"מָוָז","say":"maw-vawz","kind":"made"}
  ],
  youdo: [
    {"show":"כָּמָט","say":"kaw-mawt","kind":"made"},
    {"show":"אָמָח","say":"aw-mawch","kind":"made"},
    {"show":"מ","say":"Mem","kind":"name"},
    {"show":"מ   ט","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"יָ  מָ  טָ","say":"yaw maw taw","kind":"row"},
    {"show":"מָ  וָ  זָ","say":"maw vaw zaw","kind":"row"},
    {"show":"זָ  מָ  הָ","say":"zaw maw haw","kind":"row"},
    {"show":"בָּ  הָ  מָ","say":"baw haw maw","kind":"row"}
  ],
  check: [
    {"show":"מָטָב","say":"maw-tawv","kind":"made"},
    {"show":"מָזָג","say":"maw-zawg","kind":"made"},
    {"show":"מָחָג","say":"maw-chawg","kind":"made"},
    {"show":"ט   מ","say":"Mem","kind":"pick","ask":"Which one is Mem?","answer":"מ"},
    {"show":"מָדָל","say":"maw-dawl","kind":"made"},
    {"show":"מָכָב","say":"maw-chawv","kind":"made"}
  ],
  check2: [
    {"show":"לָמָב","say":"law-mawv","kind":"made"},
    {"show":"וָמָב","say":"vaw-mawv","kind":"made"},
    {"show":"מָהָד","say":"maw-hawd","kind":"made"},
    {"show":"מָבָל","say":"maw-vawl","kind":"made"},
    {"show": "בָּמָג", "say": "baw-mawg", "kind": "made"},
    {"show":"בָּמָח","say":"baw-mawch","kind":"made"}
  ],
 },
 "n:ם": {
  ido: [
    {"show":"בָּם","say":"bawm","parts":["בָּ","ם"],"partsSay":["baw","m"],"kind":"made"},
    {"show":"חָכָם","say":"chaw-chawm","parts":["chaw","chawm"],"mean":"wise","real":true,"kind":"real"},
    {"show":"אָדָם","say":"aw-dawm","parts":["aw","dawm"],"mean":"a person","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"יָם","say":"yawm","kind":"real","mean":"the sea"},
    {"show":"זָיָם","say":"zaw-yawm","kind":"made"},
    {"show":"הָזָם","say":"haw-zawm","kind":"made"}
  ],
  youdo: [
    {"show":"אָדָם","say":"aw-dawm","kind":"real","mean":"a person"},
    {"show":"חָכָם","say":"chaw-chawm","kind":"real","mean":"wise"},
    {"show":"טָחָם","say":"taw-chawm","kind":"made"},
    {"show":"ם","say":"Mem at the end","kind":"name"},
    {"show":"ם   ס","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"},
    {"show":"טָבָם  לָמָם  טָחָם","say":"taw-vawm law-mawm taw-chawm","kind":"row"},
    {"show":"טָבָם  טָחָם  דָּ","say":"taw-vawm taw-chawm daw","kind":"row"},
    {"show":"יָ  טָבָם  כָּלָם","say":"yaw taw-vawm kaw-lawm","kind":"row"}
  ],
  check: [
    {"show":"טָבָם","say":"taw-vawm","kind":"made"},
    {"show":"לָמָם","say":"law-mawm","kind":"made"},
    {"show":"כָּלָם","say":"kaw-lawm","kind":"made"},
    {"show":"ס   ם","say":"Mem at the end","kind":"pick","ask":"Which one is Mem at the end?","answer":"ם"},
    {"show":"כָּגָם","say":"kaw-gawm","kind":"made"},
    {"show":"לָחָם","say":"law-chawm","kind":"made"}
  ],
  check2: [
    {"show":"מָלָם","say":"maw-lawm","kind":"made"},
    {"show":"בָּהָם","say":"baw-hawm","kind":"made"},
    {"show":"מָחָם","say":"maw-chawm","kind":"made"},
    {"show":"דָּיָם","say":"daw-yawm","kind":"made"},
    {"show":"גָּיָם","say":"gaw-yawm","kind":"made"},
    {"show":"אָהָם","say":"aw-hawm","kind":"made"}
  ],
 },
 "n:נ": {
  ido: [
    {"show":"נָ","say":"naw","parts":["נ","ָ"],"partsSay":["n","aw"],"kind":"beat"}
  ],
  wedo: [
    {"show":"נָ","say":"naw","kind":"beat"},
    {"show":"נָכָל","say":"naw-chawl","kind":"made"},
    {"show":"נָהָם","say":"naw-hawm","kind":"made"}
  ],
  youdo: [
    {"show":"גָּנָב","say":"gaw-nawv","kind":"real","mean":"a thief"},
    {"show":"נ","say":"Nun","kind":"name"},
    {"show":"נ   ג","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"כָּ  חָ  נָ","say":"kaw chaw naw","kind":"row"},
    {"show":"יָ  חָ  נָ","say":"yaw chaw naw","kind":"row"},
    {"show":"נָ  טָ  הָ","say":"naw taw haw","kind":"row"},
    {"show":"אָ  לָ  נָ","say":"aw law naw","kind":"row"},
    {"show":"נָ  הָ  טָ","say":"naw haw taw","kind":"row"}
  ],
  check: [
    {"show":"נָדָב","say":"Naw-dawv","kind":"real","mean":"Nadav, a son of Aharon"},
    {"show":"יָנָב","say":"yaw-nawv","kind":"made"},
    {"show":"נָמָז","say":"naw-mawz","kind":"made"},
    {"show":"ג   נ","say":"Nun","kind":"pick","ask":"Which one is Nun?","answer":"נ"},
    {"show":"הָנָט","say":"haw-nawt","kind":"made"},
    {"show":"נָיָז","say":"naw-yawz","kind":"made"}
  ],
  check2: [
    {"show":"מָנָם","say":"maw-nawm","kind":"made"},
    {"show":"נָחָ","say":"naw-chaw","kind":"made"},
    {"show":"נָזָב","say":"naw-zawv","kind":"made"},
    {"show":"נָהָב","say":"naw-hawv","kind":"made"},
    {"show":"נָוָב","say":"naw-vawv","kind":"made"},
    {"show":"חָנָג","say":"chaw-nawg","kind":"made"}
  ],
 },
 "n:ן": {
  ido: [
    {"show":"בָּן","say":"bawn","parts":["בָּ","ן"],"partsSay":["baw","n"],"kind":"made"},
    {"show":"דָּן","say":"Dawn","parts":["Dawn"],"mean":"Dan, a shevet","real":true,"kind":"real"},
    {"show":"מָן","say":"mawn","parts":["mawn"],"mean":"the mon in the midbar","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"דָּן","say":"Dawn","kind":"real","mean":"Dan, a shevet"},
    {"show":"טָנָן","say":"taw-nawn","kind":"made"},
    {"show":"זָדָן","say":"zaw-dawn","kind":"made"}
  ],
  youdo: [
    {"show":"מָן","say":"mawn","kind":"real","mean":"the mon in the midbar"},
    {"show":"לָבָן","say":"law-vawn","kind":"real","mean":"white"},
    {"show":"כָּמָן","say":"kaw-mawn","kind":"made"},
    {"show":"ן","say":"Nun at the end","kind":"name"},
    {"show":"ן   ו","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"חָמָן  דָּ  גָּכָן","say":"chaw-mawn daw gaw-chawn","kind":"row"},
    {"show":"זָדָן  דָּ  יָ","say":"zaw-dawn daw yaw","kind":"row"},
    {"show":"נָ  מָ  גָּכָן","say":"naw maw gaw-chawn","kind":"row"}
  ],
  check: [
    {"show":"נָלָן","say":"naw-lawn","kind":"made"},
    {"show":"חָמָן","say":"chaw-mawn","kind":"made"},
    {"show":"גָּכָן","say":"gaw-chawn","kind":"made"},
    {"show":"ו   ן","say":"Nun at the end","kind":"pick","ask":"Which one is Nun at the end?","answer":"ן"},
    {"show":"דָּגָן","say":"daw-gawn","kind":"made"},
    {"show":"מָיָן","say":"maw-yawn","kind":"made"}
  ],
  check2: [
    {"show":"וָחָן","say":"vaw-chawn","kind":"made"},
    {"show":"כָּיָן","say":"kaw-yawn","kind":"made"},
    {"show":"מָגָן","say":"maw-gawn","kind":"made"},
    {"show":"וָנָן","say":"vaw-nawn","kind":"made"},
    {"show":"גָּוָן","say":"gaw-vawn","kind":"made"},
    {"show":"הָחָן","say":"haw-chawn","kind":"made"}
  ],
 },
 "n:ס": {
  ido: [
    {"show":"סָ","say":"saw","parts":["ס","ָ"],"partsSay":["s","aw"],"kind":"beat"}
  ],
  wedo: [
    {"show":"סָ","say":"saw","kind":"beat"},
    {"show":"נָגָס","say":"naw-gaws","kind":"made"},
    {"show":"סָגָז","say":"saw-gawz","kind":"made"}
  ],
  youdo: [
    {"show":"דָּמָס","say":"daw-maws","kind":"made"},
    {"show":"ס","say":"Samech","kind":"name"},
    {"show":"ס   ם","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"דָּ  נָ  סָ","say":"daw naw saw","kind":"row"},
    {"show":"בָּ  זָ  סָ","say":"baw zaw saw","kind":"row"},
    {"show":"סָ  טָ  גָּ","say":"saw taw gaw","kind":"row"},
    {"show":"סָ  וָ  מָ","say":"saw vaw maw","kind":"row"},
    {"show":"סָ  מָ  טָ","say":"saw maw taw","kind":"row"}
  ],
  check: [
    {"show":"סָוָח","say":"saw-vawch","kind":"made"},
    {"show":"לָסָם","say":"law-sawm","kind":"made"},
    {"show":"טָסָם","say":"taw-sawm","kind":"made"},
    {"show":"ם   ס","say":"Samech","kind":"pick","ask":"Which one is Samech?","answer":"ס"},
    {"show":"הָלָס","say":"haw-laws","kind":"made"},
    {"show":"סָנָד","say":"saw-nawd","kind":"made"}
  ],
  check2: [
    {"show":"הָסָב","say":"haw-sawv","kind":"made"},
    {"show":"וָטָס","say":"vaw-taws","kind":"made"},
    {"show":"סָזָם","say":"saw-zawm","kind":"made"},
    {"show":"בָּגָס","say":"baw-gaws","kind":"made"},
    {"show":"הָטָס","say":"haw-taws","kind":"made"},
    {"show":"זָסָח","say":"zaw-sawch","kind":"made"}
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
    {"show":"סָאָן","say":"saw-awn","kind":"made"}
  ],
  check: [
    {"show":"חָגָם","say":"chaw-gawm","kind":"made"},
    {"show":"בָּיָם","say":"baw-yawm","kind":"made"},
    {"show":"וָהָל","say":"vaw-hawl","kind":"made"},
    {"show":"בָּיָג","say":"baw-yawg","kind":"made"},
    {"show":"חָהָן","say":"chaw-hawn","kind":"made"},
    {"show":"דָּלָח","say":"daw-lawch","kind":"made"}
  ],
  check2: [
    {"show":"זָמָם","say":"zaw-mawm","kind":"made"},
    {"show":"סָוָט","say":"saw-vawt","kind":"made"},
    {"show":"לָמָס","say":"law-maws","kind":"made"},
    {"show":"מָיָם","say":"maw-yawm","kind":"made"},
    {"show":"לָז","say":"lawz","kind":"made"},
    {"show":"לָמָל","say":"law-mawl","kind":"made"}
  ],
 },
 "n:ע": {
  ido: [
    {"show":"עָ","say":"aw","parts":["ע","ָ"],"partsSay":["(quiet)","aw"],"kind":"beat"}
  ],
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
  ido: [
    {"show":"פָּ","say":"paw","parts":["פּ","ָ"],"partsSay":["p","aw"],"kind":"beat"}
  ],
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
  ido: [
    {"show":"מָפָל","say":"maw-fawl","parts":["מָ","פָל"],"partsSay":["maw","fawl"],"kind":"made"}
  ],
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
  ido: [
    {"show":"בָּף","say":"bawf","parts":["בָּ","ף"],"partsSay":["baw","f"],"kind":"made"},
    {"show":"עָף","say":"awf","parts":["awf"],"mean":"it flies","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"עָף","say":"awf","kind":"real","mean":"it flies"},
    {"show":"הָמָף","say":"haw-mawf","kind":"made"},
    {"show":"אָגָף","say":"aw-gawf","kind":"made"}
  ],
  youdo: [
    {"show":"כָּנָף","say":"kaw-nawf","kind":"real","mean":"a wing"},
    {"show":"פָּהָף","say":"paw-hawf","kind":"made"},
    {"show":"ף","say":"Fei at the end","kind":"name"},
    {"show":"ף   ך","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"},
    {"show":"יָ  בָּוָף  גָּ","say":"yaw baw-vawf gaw","kind":"row"},
    {"show":"הָמָף  גָּ  עָ","say":"haw-mawf gaw aw","kind":"row"},
    {"show":"בָּוָף  פָּהָף  מָ","say":"baw-vawf paw-hawf maw","kind":"row"},
    {"show":"בָּ  כָּ  בָּגָף","say":"baw kaw baw-gawf","kind":"row"}
  ],
  check: [
    {"show":"נָף","say":"nawf","kind":"made"},
    {"show":"בָּוָף","say":"baw-vawf","kind":"made"},
    {"show":"בָּגָף","say":"baw-gawf","kind":"made"},
    {"show":"ך   ף","say":"Fei at the end","kind":"pick","ask":"Which one is Fei at the end?","answer":"ף"},
    {"show":"חָבָף","say":"chaw-vawf","kind":"made"},
    {"show":"אָחָף","say":"aw-chawf","kind":"made"}
  ],
  check2: [
    {"show":"סָחָף","say":"saw-chawf","kind":"made"},
    {"show":"פָּמָף","say":"paw-mawf","kind":"made"},
    {"show":"פָּגָף","say":"paw-gawf","kind":"made"},
    {"show":"מָוָף","say":"maw-vawf","kind":"made"},
    {"show":"סָהָף","say":"saw-hawf","kind":"made"},
    {"show":"נָיָף","say":"naw-yawf","kind":"made"}
  ],
 },
 "n:צ": {
  ido: [
    {"show":"צָ","say":"tzaw","parts":["צ","ָ"],"partsSay":["tz","aw"],"kind":"beat"}
  ],
  wedo: [
    {"show":"צָ","say":"tzaw","kind":"beat"},
    {"show":"צָבָג","say":"tzaw-vawg","kind":"made"},
    {"show": "גָּצָב", "say": "gaw-tzawv", "kind": "made"}
  ],
  youdo: [
    {"show":"צָב","say":"tzawv","kind":"real","mean":"a turtle"},
    {"show":"צ","say":"Tzadik","kind":"name"},
    {"show":"צ   ע","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"צָ  אָ  דָּ","say":"tzaw aw daw","kind":"row"},
    {"show":"יָ  נָ  צָ","say":"yaw naw tzaw","kind":"row"},
    {"show":"צָ  בָּ  עָ","say":"tzaw baw aw","kind":"row"},
    {"show":"בָּ  צָ  מָ","say":"baw tzaw maw","kind":"row"},
    {"show":"אָ  זָ  צָ","say":"aw zaw tzaw","kind":"row"}
  ],
  check: [
    {"show":"פָּצָף","say":"paw-tzawf","kind":"made"},
    {"show":"זָצָד","say":"zaw-tzawd","kind":"made"},
    {"show":"צָוָם","say":"tzaw-vawm","kind":"made"},
    {"show":"ע   צ","say":"Tzadik","kind":"pick","ask":"Which one is Tzadik?","answer":"צ"},
    {"show":"לָצָם","say":"law-tzawm","kind":"made"},
    {"show":"צָבָן","say":"tzaw-vawn","kind":"made"}
  ],
  check2: [
    {"show":"מָצָן","say":"maw-tzawn","kind":"made"},
    {"show":"עָצָט","say":"aw-tzawt","kind":"made"},
    {"show":"גָּצָם","say":"gaw-tzawm","kind":"made"},
    {"show":"צָס","say":"tzaws","kind":"made"},
    {"show":"צָנָן","say":"tzaw-nawn","kind":"made"},
    {"show":"בָּצָז","say":"baw-tzawz","kind":"made"}
  ],
 },
 "n:ץ": {
  ido: [
    {"show":"בָּץ","say":"bawtz","parts":["בָּ","ץ"],"partsSay":["baw","tz"],"kind":"made"}
  ],
  wedo: [
    {"show":"טָחָץ","say":"taw-chawtz","kind":"made"},
    {"show":"צָמָץ","say":"tzaw-mawtz","kind":"made"}
  ],
  youdo: [
    {"show":"דָּחָץ","say":"daw-chawtz","kind":"made"},
    {"show":"ץ","say":"Tzadik at the end","kind":"name"},
    {"show":"ץ   ן","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"וָ  טָחָץ  דָּחָץ","say":"vaw taw-chawtz daw-chawtz","kind":"row"},
    {"show":"דָּחָץ  אָ  חָ","say":"daw-chawtz aw chaw","kind":"row"},
    {"show":"נָצָץ  לָ  טָחָץ","say":"naw-tzawtz law taw-chawtz","kind":"row"},
    {"show":"בָּ  דָּטָץ  עָיָץ","say":"baw daw-tawtz aw-yawtz","kind":"row"},
    {"show":"חָ  דָּטָץ  דָּחָץ","say":"chaw daw-tawtz daw-chawtz","kind":"row"}
  ],
  check: [
    {"show":"דָּטָץ","say":"daw-tawtz","kind":"made"},
    {"show":"נָצָץ","say":"naw-tzawtz","kind":"made"},
    {"show":"עָיָץ","say":"aw-yawtz","kind":"made"},
    {"show":"ן   ץ","say":"Tzadik at the end","kind":"pick","ask":"Which one is Tzadik at the end?","answer":"ץ"},
    {"show":"גָּסָץ","say":"gaw-sawtz","kind":"made"},
    {"show":"כָּפָץ","say":"kaw-fawtz","kind":"made"}
  ],
  check2: [
    {"show":"גָּלָץ","say":"gaw-lawtz","kind":"made"},
    {"show":"לָנָץ","say":"law-nawtz","kind":"made"},
    {"show":"בָּץ","say":"bawtz","kind":"made"},
    {"show":"טָצָץ","say":"taw-tzawtz","kind":"made"},
    {"show":"סָגָץ","say":"saw-gawtz","kind":"made"},
    {"show":"עָסָץ","say":"aw-sawtz","kind":"made"}
  ],
 },
 "n:ק": {
  ido: [
    {"show":"קָ","say":"kaw","parts":["ק","ָ"],"partsSay":["k","aw"],"kind":"beat"},
    {"show":"קָם","say":"kawm","parts":["kawm"],"mean":"got up","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"קָ","say":"kaw","kind":"beat"},
    {"show":"קָם","say":"kawm","kind":"real","mean":"got up"},
    {"show":"קָפָט","say":"kaw-fawt","kind":"made"}
  ],
  youdo: [
    {"show":"אָבָק","say":"aw-vawk","kind":"real","mean":"dust"},
    {"show":"בָּצָק","say":"baw-tzawk","kind":"real","mean":"dough"},
    {"show":"זָקָן","say":"zaw-kawn","kind":"real","mean":"a beard"},
    {"show":"עָדָק","say":"aw-dawk","kind":"made"},
    {"show":"קָדָן","say":"kaw-dawn","kind":"made"},
    {"show":"ק","say":"Kuf","kind":"name"},
    {"show":"ק   ה","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"},
    {"show":"זָ  קָ  פָּ","say":"zaw kaw paw","kind":"row"}
  ],
  check: [
    {"show":"חָזָק","say":"chaw-zawk","kind":"real","mean":"strong"},
    {"show":"קָהָל","say":"kaw-hawl","kind":"real","mean":"a crowd"},
    {"show":"קָטָן","say":"kaw-tawn","kind":"real","mean":"small"},
    {"show":"לָבָק","say":"law-vawk","kind":"made"},
    {"show":"ה   ק","say":"Kuf","kind":"pick","ask":"Which one is Kuf?","answer":"ק"},
    {"show":"קָב","say":"kawv","kind":"made"}
  ],
  check2: [
    {"show":"טָהָק","say":"taw-hawk","kind":"made"},
    {"show":"קָמָן","say":"kaw-mawn","kind":"made"},
    {"show":"זָקָל","say":"zaw-kawl","kind":"made"},
    {"show":"וָקָד","say":"vaw-kawd","kind":"made"},
    {"show":"צָיָק","say":"tzaw-yawk","kind":"made"},
    {"show":"זָקָט","say":"zaw-kawt","kind":"made"}
  ],
 },
 "n:ר": {
  ido: [
    {"show":"רָ","say":"raw","parts":["ר","ָ"],"partsSay":["r","aw"],"kind":"beat"},
    {"show":"מָר","say":"mawr","parts":["mawr"],"mean":"bitter","real":true,"kind":"real"},
    {"show":"הָדָר","say":"haw-dawr","parts":["haw","dawr"],"mean":"beauty","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"רָ","say":"raw","kind":"beat"},
    {"show":"דָּר","say":"dawr","kind":"real","mean":"lives"},
    {"show":"רָיָל","say":"raw-yawl","kind":"made"}
  ],
  youdo: [
    {"show":"הָר","say":"hawr","kind":"real","mean":"a mountain"},
    {"show":"מָר","say":"mawr","kind":"real","mean":"bitter"},
    {"show":"רָם","say":"rawm","kind":"real","mean":"high"},
    {"show":"מָלָר","say":"maw-lawr","kind":"made"},
    {"show":"אָר","say":"awr","kind":"made"},
    {"show":"ר","say":"Reish","kind":"name"},
    {"show":"ר   ד","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"רָ  מָ  זָ","say":"raw maw zaw","kind":"row"}
  ],
  check: [
    {"show":"רָן","say":"rawn","kind":"real","mean":"sings with joy"},
    {"show":"בָּקָר","say":"baw-kawr","kind":"real","mean":"cattle"},
    {"show":"בָּרָד","say":"baw-rawd","kind":"real","mean":"hail"},
    {"show":"אָרָן","say":"aw-rawn","kind":"made"},
    {"show":"ד   ר","say":"Reish","kind":"pick","ask":"Which one is Reish?","answer":"ר"},
    {"show":"דָּבָר","say":"daw-vawr","kind":"real","mean":"a thing"}
  ],
  check2: [
    {"show":"הָדָר","say":"haw-dawr","kind":"real","mean":"beauty"},
    {"show":"נָהָר","say":"naw-hawr","kind":"real","mean":"a river"},
    {"show":"רָחָז","say":"raw-chawz","kind":"made"},
    {"show":"חָרָז","say":"chaw-rawz","kind":"made"},
    {"show":"רָחָב","say":"raw-chawv","kind":"real","mean":"wide"},
    {"show":"רָעָב","say":"raw-awv","kind":"real","mean":"hungry"}
  ],
 },
 "n:שׁ": {
  ido: [
    {"show":"שָׁ","say":"shaw","parts":["שׁ","ָ"],"partsSay":["sh","aw"],"kind":"beat"},
    {"show":"מָשָׁל","say":"maw-shawl","parts":["maw","shawl"],"mean":"a mashal","real":true,"kind":"real"},
    {"show":"שָׁפָן","say":"shaw-fawn","parts":["shaw","fawn"],"mean":"a rock badger (in the Torah)","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"שָׁ","say":"shaw","kind":"beat"},
    {"show":"שָׁם","say":"shawm","kind":"real","mean":"there"},
    {"show":"טָשָׁם","say":"taw-shawm","kind":"made"}
  ],
  youdo: [
    {"show":"שָׁר","say":"shawr","kind":"real","mean":"he sings"},
    {"show":"חָדָשׁ","say":"chaw-dawsh","kind":"real","mean":"new"},
    {"show":"יָשָׁר","say":"yaw-shawr","kind":"real","mean":"straight"},
    {"show":"שָׁלָן","say":"shaw-lawn","kind":"made"},
    {"show":"כָּשָׁק","say":"kaw-shawk","kind":"made"},
    {"show":"שׁ","say":"Shin","kind":"name"},
    {"show":"שׁ   שׂ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"שָׁ  קָ  צָ","say":"shaw kaw tzaw","kind":"row"}
  ],
  check: [
    {"show":"מָשָׁל","say":"maw-shawl","kind":"real","mean":"a mashal"},
    {"show":"נָחָשׁ","say":"naw-chawsh","kind":"real","mean":"a snake"},
    {"show":"עָשָׁן","say":"aw-shawn","kind":"real","mean":"smoke"},
    {"show":"פָּבָשׁ","say":"paw-vawsh","kind":"made"},
    {"show":"שׂ   שׁ","say":"Shin","kind":"pick","ask":"Which one is Shin?","answer":"שׁ"},
    {"show":"שָׁגָז","say":"shaw-gawz","kind":"made"}
  ],
  check2: [
    {"show":"רָשָׁם","say":"raw-shawm","kind":"made"},
    {"show":"פָּקָשׁ","say":"paw-kawsh","kind":"made"},
    {"show":"וָנָשׁ","say":"vaw-nawsh","kind":"made"},
    {"show":"שָׁיָק","say":"shaw-yawk","kind":"made"},
    {"show":"אָהָשׁ","say":"aw-hawsh","kind":"made"},
    {"show":"סָשׁ","say":"sawsh","kind":"made"}
  ],
 },
 "n:שׂ": {
  ido: [
    {"show":"שָׂ","say":"saw","parts":["שׂ","ָ"],"partsSay":["s","aw"],"kind":"beat"},
    {"show":"בָּשָׂר","say":"baw-sawr","parts":["baw","sawr"],"mean":"meat","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"שָׂ","say":"saw","kind":"beat"},
    {"show":"בָּשָׂר","say":"baw-sawr","kind":"real","mean":"meat"},
    {"show":"רָשָׂח","say":"raw-sawch","kind":"made"}
  ],
  youdo: [
    {"show":"שָׂגָף","say":"saw-gawf","kind":"made"},
    {"show":"לָשָׂג","say":"law-sawg","kind":"made"},
    {"show":"שׂ","say":"Sin","kind":"name"},
    {"show":"שׂ   שׁ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"},
    {"show":"נָ  שָׂ  עָ","say":"naw saw aw","kind":"row"},
    {"show":"דָּ  כָּ  שָׂ","say":"daw kaw saw","kind":"row"},
    {"show":"שָׁ  שָׂ  לָ","say":"shaw saw law","kind":"row"},
    {"show":"קָ  שָׂ  זָ","say":"kaw saw zaw","kind":"row"}
  ],
  check: [
    {"show":"עָשָׂס","say":"aw-saws","kind":"made"},
    {"show":"שָׂהָח","say":"saw-hawch","kind":"made"},
    {"show":"קָשָׂף","say":"kaw-sawf","kind":"made"},
    {"show":"שׁ   שׂ","say":"Sin","kind":"pick","ask":"Which one is Sin?","answer":"שׂ"},
    {"show":"הָבָשׂ","say":"haw-vaws","kind":"made"},
    {"show":"מָשָׂג","say":"maw-sawg","kind":"made"}
  ],
  check2: [
    {"show":"נָשָׂל","say":"naw-sawl","kind":"made"},
    {"show":"שָׂהָץ","say":"saw-hawtz","kind":"made"},
    {"show":"רָשָׂ","say":"raw-saw","kind":"made"},
    {"show":"וָשָׂן","say":"vaw-sawn","kind":"made"},
    {"show":"כָּשָׂם","say":"kaw-sawm","kind":"made"},
    {"show":"הָשָׂט","say":"haw-sawt","kind":"made"}
  ],
 },
 "n:תּ": {
  ido: [
    {"show":"תָּ","say":"taw","parts":["תּ","ָ"],"partsSay":["t","aw"],"kind":"beat"},
    {"show":"תָּם","say":"tawm","parts":["tawm"],"mean":"whole and simple","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"תָּ","say":"taw","kind":"beat"},
    {"show":"תָּם","say":"tawm","kind":"real","mean":"whole and simple"},
    {"show":"תָּהָל","say":"taw-hawl","kind":"made"}
  ],
  youdo: [
    {"show":"תָּגָשׂ","say":"taw-gaws","kind":"made"},
    {"show":"תָּזָג","say":"taw-zawg","kind":"made"},
    {"show":"תּ","say":"Tuf","kind":"name"},
    {"show":"תּ   ת","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"חָ  תָּ  הָ","say":"chaw taw haw","kind":"row"},
    {"show":"תָּ  חָ  בָּ","say":"taw chaw baw","kind":"row"},
    {"show":"כָּ  יָ  תָּ","say":"kaw yaw taw","kind":"row"},
    {"show":"פָּ  רָ  תָּ","say":"paw raw taw","kind":"row"}
  ],
  check: [
    {"show":"תָּחָג","say":"taw-chawg","kind":"made"},
    {"show": "תָּגָח", "say": "taw-gawch", "kind": "made"},
    {"show":"תָּלָח","say":"taw-lawch","kind":"made"},
    {"show":"ת   תּ","say":"Tuf","kind":"pick","ask":"Which one is Tuf?","answer":"תּ"},
    {"show":"תָּפָשׂ","say":"taw-faws","kind":"made"},
    {"show":"תָּוָץ","say":"taw-vawtz","kind":"made"}
  ],
  check2: [
    {"show":"תָּשָׁט","say":"taw-shawt","kind":"made"},
    {"show":"תָּוָז","say":"taw-vawz","kind":"made"},
    {"show":"תָּקָשׁ","say":"taw-kawsh","kind":"made"},
    {"show":"תָּקָ","say":"taw-kaw","kind":"made"},
    {"show":"תָּדָק","say":"taw-dawk","kind":"made"},
    {"show":"תָּד","say":"tawd","kind":"made"}
  ],
 },
 "n:ת": {
  ido: [
    {"show":"חָתָן","say":"chaw-sawn","parts":["chaw","sawn"],"mean":"a chosson","real":true,"kind":"real"},
    {"show":"חָתָ","say":"chaw-saw","parts":["חָ","תָ"],"partsSay":["chaw","saw"],"kind":"made"}
  ],
  wedo: [
    {"show":"חָתָן","say":"chaw-sawn","kind":"real","mean":"a chosson"},
    {"show":"לָשָׁת","say":"law-shaws","kind":"made"},
    {"show":"זָכָת","say":"zaw-chaws","kind":"made"}
  ],
  youdo: [
    {"show":"קָיָת","say":"kaw-yaws","kind":"made"},
    {"show":"ת","say":"Suf","kind":"name"},
    {"show":"ת   תּ","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"וָ  קָיָת  לָשָׁת","say":"vaw kaw-yaws law-shaws","kind":"row"},
    {"show":"זָכָת  עָ  בָּ","say":"zaw-chaws aw baw","kind":"row"},
    {"show":"עָ  לָתָם  יָ","say":"aw law-sawm yaw","kind":"row"},
    {"show":"לָתָם  לָ  דָּ","say":"law-sawm law daw","kind":"row"},
    {"show":"טָ  קָוָת  קָיָת","say":"taw kaw-vaws kaw-yaws","kind":"row"}
  ],
  check: [
    {"show":"קָוָת","say":"kaw-vaws","kind":"made"},
    {"show":"דָּמָת","say":"daw-maws","kind":"made"},
    {"show":"לָתָם","say":"law-sawm","kind":"made"},
    {"show":"תּ   ת","say":"Suf","kind":"pick","ask":"Which one is Suf?","answer":"ת"},
    {"show":"כָּמָת","say":"kaw-maws","kind":"made"},
    {"show":"בָּתָר","say":"baw-sawr","kind":"made"}
  ],
  check2: [
    {"show":"זָצָת","say":"zaw-tzaws","kind":"made"},
    {"show":"פָּכָת","say":"paw-chaws","kind":"made"},
    {"show":"סָפָת","say":"saw-faws","kind":"made"},
    {"show":"רָתָץ","say":"raw-sawtz","kind":"made"},
    {"show":"וָיָת","say":"vaw-yaws","kind":"made"},
    {"show":"גָּשָׁת","say":"gaw-shaws","kind":"made"}
  ],
 },
 "check:letters3": {
  wedo: [

  ],
  youdo: [
    {"show":"שָׁר","say":"shawr","kind":"real","mean":"he sings"},
    {"show":"חָזָק","say":"chaw-zawk","kind":"real","mean":"strong"},
    {"show":"הָדָר","say":"haw-dawr","kind":"real","mean":"beauty"},
    {"show":"שָׁפָן","say":"shaw-fawn","kind":"real","mean":"a rock badger (in the Torah)"},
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
    {"show":"עָף","say":"awf","kind":"real","mean":"it flies"},
    {"show":"דָּר","say":"dawr","kind":"real","mean":"lives"},
    {"show":"רָעָב","say":"raw-awv","kind":"real","mean":"hungry"},
    {"show":"נָחָשׁ","say":"naw-chawsh","kind":"real","mean":"a snake"},
    {"show":"כָּנָף","say":"kaw-nawf","kind":"real","mean":"a wing"},
    {"show":"הָר","say":"hawr","kind":"real","mean":"a mountain"}
  ],
 },
 "n:pasach": {
  ido: [
    {"show":"מַ","say":"mah","parts":["מ","ַ"],"partsSay":["m","ah"],"kind":"beat"},
    {"show":"שַׁ","say":"shah","parts":["שׁ","ַ"],"partsSay":["sh","ah"],"kind":"beat"},
    {"show":"טַל","say":"tal","parts":["tal"],"mean":"dew","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אַ","say":"ah","kind":"beat"},
    {"show":"בַּ","say":"bah","kind":"beat"},
    {"show":"אַל","say":"al","kind":"real","mean":"do not"}
  ],
  youdo: [
    {"show":"אַף","say":"af","kind":"real","mean":"a nose"},
    {"show":"בַּר","say":"bar","kind":"real","mean":"a son (bar mitzvah)"},
    {"show":"גַּם","say":"gam","kind":"real","mean":"also"},
    {"show":"שַׂמָח","say":"sa-mawch","kind":"made"},
    {"show":"גַּשָׁס","say":"ga-shaws","kind":"made"},
    {"show":"זָכַת","say":"zaw-chas","kind":"made"},
    {"show":"בַּ   בָּ","say":"bah","kind":"pick","ask":"Which one says \"bah\"?","answer":"בַּ"},
    {"show":"בָּ  עַ  פַּ","say":"baw ah pah","kind":"row"}
  ],
  check: [
    {"show":"גַּן","say":"gan","kind":"real","mean":"a garden"},
    {"show":"דַּל","say":"dal","kind":"real","mean":"poor"},
    {"show":"דַּף","say":"daf","kind":"real","mean":"a page"},
    {"show":"צַוָט","say":"tza-vawt","kind":"made"},
    {"show":"מָ   מַ","say":"mah","kind":"pick","ask":"Which one says \"mah\"?","answer":"מַ"},
    {"show":"חַג","say":"chag","kind":"real","mean":"a Yom Tov"}
  ],
  check2: [
    {"show":"חַם","say":"cham","kind":"real","mean":"hot"},
    {"show":"טַל","say":"tal","kind":"real","mean":"dew"},
    {"show":"פָּסַב","say":"paw-sav","kind":"made"},
    {"show":"שַׁתַם","say":"sha-sam","kind":"made"},
    {"show":"כַּף","say":"kaf","kind":"real","mean":"a spoon"},
    {"show":"סַל","say":"sal","kind":"real","mean":"a basket"}
  ],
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
    {"show":"מִ","say":"mee","parts":["מ","ִ"],"partsSay":["m","ee"],"kind":"beat"},
    {"show":"שִׁ","say":"shee","parts":["שׁ","ִ"],"partsSay":["sh","ee"],"kind":"beat"},
    {"show":"עִם","say":"im","parts":["im"],"mean":"with","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אִ","say":"ee","kind":"beat"},
    {"show":"בִּ","say":"bee","kind":"beat"},
    {"show":"אִם","say":"im","kind":"real","mean":"if"}
  ],
  youdo: [
    {"show":"מִן","say":"min","kind":"real","mean":"from"},
    {"show":"עִם","say":"im","kind":"real","mean":"with"},
    {"show":"בַּיִת","say":"ba-yis","kind":"real","mean":"a house"},
    {"show":"מָרִץ","say":"maw-ritz","kind":"made"},
    {"show":"שַׁלִת","say":"sha-lis","kind":"made"},
    {"show":"נִכָשׂ","say":"nee-chaws","kind":"made"},
    {"show":"בִּ   בֵּ","say":"bee","kind":"pick","ask":"Which one says \"bee\"?","answer":"בִּ"},
    {"show":"זִ  אַ  תָּ","say":"zee ah taw","kind":"row"}
  ],
  check: [
    {"show":"דָּוִד","say":"Daw-vid","kind":"real","mean":"Dovid"},
    {"show":"מַיִם","say":"ma-yim","kind":"real","mean":"water"},
    {"show":"שָׁמַיִם","say":"shaw-ma-yim","kind":"real","mean":"the sky"},
    {"show":"אִצַן","say":"ee-tzan","kind":"made"},
    {"show":"מֵ   מִ","say":"mee","kind":"pick","ask":"Which one says \"mee\"?","answer":"מִ"},
    {"show":"גָּרִף","say":"gaw-rif","kind":"made"}
  ],
  check2: [
    {"show": "צִגַל", "say": "tzee-gal", "kind": "made"},
    {"show":"עָכִז","say":"aw-chiz","kind":"made"},
    {"show":"תָּיִל","say":"taw-yil","kind":"made"},
    {"show":"זִקִס","say":"zee-kis","kind":"made"},
    {"show":"סָהִן","say":"saw-hin","kind":"made"},
    {"show":"וָמִן","say":"vaw-min","kind":"made"}
  ],
 },
 "n:yud": {
  ido: [
    {"show":"כִּי","say":"kee","parts":["kee"],"mean":"because","real":true,"kind":"real"},
    {"show":"שִׁיר","say":"sheer","parts":["sheer"],"mean":"a song","real":true,"kind":"real"},
    {"show":"בִּימָה","say":"bee-maw","parts":["bee","maw"],"mean":"the bimah","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אִישׁ","say":"eesh","kind":"real","mean":"a man"},
    {"show":"צִי","say":"tzee","kind":"made"},
    {"show":"הִיד","say":"heed","kind":"made"}
  ],
  youdo: [
    {"show":"גִּיל","say":"geel","kind":"real","mean":"joy"},
    {"show":"דִּין","say":"deen","kind":"real","mean":"a law"},
    {"show":"כִּי","say":"kee","kind":"real","mean":"because"},
    {"show":"סִיף","say":"seef","kind":"made"},
    {"show":"הִיד  אָ  רָ","say":"heed aw raw","kind":"row"},
    {"show":"שָׂ  הִ  אִיט","say":"saw hee eet","kind":"row"},
    {"show":"שִׂיף  הָ  דִּ","say":"seef haw dee","kind":"row"},
    {"show":"תָּ  לִיץ  מִ","say":"taw leetz mee","kind":"row"}
  ],
  check: [
    {"show":"מִי","say":"mee","kind":"real","mean":"who"},
    {"show":"עִיר","say":"eer","kind":"real","mean":"a city"},
    {"show":"פִּיל","say":"peel","kind":"real","mean":"an elephant"},
    {"show":"שִׂיף","say":"seef","kind":"made"},
    {"show":"שִׁיר","say":"sheer","kind":"real","mean":"a song"},
    {"show":"בִּימָה","say":"bee-maw","kind":"real","mean":"the bimah"}
  ],
  check2: [
    {"show":"דִּירָה","say":"dee-raw","kind":"real","mean":"an apartment"},
    {"show":"שִׂיק","say":"seek","kind":"made"},
    {"show":"דִּית","say":"dees","kind":"made"},
    {"show":"סִיז","say":"seez","kind":"made"},
    {"show":"שִׁירָה","say":"shee-raw","kind":"real","mean":"singing"},
    {"show":"לִיץ","say":"leetz","kind":"made"}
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
  ido: [
    {"show":"מֶ","say":"meh","parts":["מ","ֶ"],"partsSay":["m","eh"],"kind":"beat"},
    {"show":"שֶׁ","say":"sheh","parts":["שׁ","ֶ"],"partsSay":["sh","eh"],"kind":"beat"},
    {"show":"אֶרֶץ","say":"e-retz","parts":["e","retz"],"mean":"land","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אֶ","say":"eh","kind":"beat"},
    {"show":"בֶּ","say":"beh","kind":"beat"},
    {"show":"זֶה","say":"zeh","kind":"real","mean":"this"}
  ],
  youdo: [
    {"show":"אֶרֶץ","say":"e-retz","kind":"real","mean":"land"},
    {"show":"בֶּגֶד","say":"be-ged","kind":"real","mean":"clothes"},
    {"show":"גֶּשֶׁם","say":"ge-shem","kind":"real","mean":"rain"},
    {"show":"תָּמֶף","say":"taw-mef","kind":"made"},
    {"show":"פֶּכַק","say":"pe-chak","kind":"made"},
    {"show":"שַׂנֶט","say":"sa-net","kind":"made"},
    {"show":"בֶּ   בֵּ","say":"beh","kind":"pick","ask":"Which one says \"beh\"?","answer":"בֶּ"},
    {"show":"שִׁ  אֶ  רֶ","say":"shee eh reh","kind":"row"}
  ],
  check: [
    {"show":"דֶּלֶת","say":"de-les","kind":"real","mean":"a door"},
    {"show":"חֶסֶד","say":"che-sed","kind":"real","mean":"kindness"},
    {"show":"יֶלֶד","say":"ye-led","kind":"real","mean":"a child"},
    {"show":"מֶרַם","say":"me-ram","kind":"made"},
    {"show":"מֵ   מֶ","say":"meh","kind":"pick","ask":"Which one says \"meh\"?","answer":"מֶ"},
    {"show":"כֶּלֶב","say":"ke-lev","kind":"real","mean":"a dog"}
  ],
  check2: [
    {"show":"לֶחֶם","say":"le-chem","kind":"real","mean":"bread"},
    {"show":"עֶשֶׂר","say":"e-ser","kind":"real","mean":"ten"},
    {"show":"דִּכֶט","say":"dee-chet","kind":"made"},
    {"show":"תֶּכֶג","say":"te-cheg","kind":"made"},
    {"show":"פֶּסַח","say":"pe-sach","kind":"real","mean":"Pesach"},
    {"show":"רֶגֶל","say":"re-gel","kind":"real","mean":"a foot"}
  ],
 },
 "n:tzeirei": {
  ido: [
    {"show":"מֵ","say":"may","parts":["מ","ֵ"],"partsSay":["m","ay"],"kind":"beat"},
    {"show":"שֵׁ","say":"shay","parts":["שׁ","ֵ"],"partsSay":["sh","ay"],"kind":"beat"},
    {"show":"אֵם","say":"aym","parts":["aym"],"mean":"a mother","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אֵ","say":"ay","kind":"beat"},
    {"show":"בֵּ","say":"bay","kind":"beat"},
    {"show":"אֵם","say":"aym","kind":"real","mean":"a mother"}
  ],
  youdo: [
    {"show":"אֵשׁ","say":"aysh","kind":"real","mean":"fire"},
    {"show":"בֵּן","say":"bayn","kind":"real","mean":"a son"},
    {"show":"עֵץ","say":"aytz","kind":"real","mean":"a tree"},
    {"show":"עִשֵׁם","say":"ee-shaym","kind":"made"},
    {"show":"שֶׁכֵז","say":"she-chayz","kind":"made"},
    {"show":"מֵלִב","say":"may-liv","kind":"made"},
    {"show":"בֵּ   בֶּ","say":"bay","kind":"pick","ask":"Which one says \"bay\"?","answer":"בֵּ"},
    {"show":"עֵ  צָ  סֵ","say":"ay tzaw say","kind":"row"}
  ],
  check: [
    {"show":"שֵׁם","say":"shaym","kind":"real","mean":"a name"},
    {"show":"סֵפֶר","say":"say-fer","kind":"real","mean":"a sefer"},
    {"show":"תֵּגֵד","say":"tay-gayd","kind":"made"},
    {"show":"שֵׁסִב","say":"shay-siv","kind":"made"},
    {"show":"מֶ   מֵ","say":"may","kind":"pick","ask":"Which one says \"may\"?","answer":"מֵ"},
    {"show":"יֵמֵם","say":"yay-maym","kind":"made"}
  ],
  check2: [
    {"show":"עִזֵץ","say":"ee-zaytz","kind":"made"},
    {"show":"עֶחֵם","say":"e-chaym","kind":"made"},
    {"show":"עֵמֶם","say":"ay-mem","kind":"made"},
    {"show":"בֵּכֵס","say":"bay-chays","kind":"made"},
    {"show":"קֵלַם","say":"kay-lam","kind":"made"},
    {"show":"טֵלֵף","say":"tay-layf","kind":"made"}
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
    {"show":"סֶבִל","say":"se-vil","kind":"made"},
    {"show":"לַכֵת","say":"la-chays","kind":"made"},
    {"show":"צֶסִף","say":"tze-sif","kind":"made"}
  ],
 },
 "n:cholam": {
  ido: [
    {"show":"מֹ","say":"mo","parts":["מ","ֹ"],"partsSay":["m","o"],"kind":"beat"},
    {"show":"שֹׁ","say":"sho","parts":["שׁ","ֹ"],"partsSay":["sh","o"],"kind":"beat"},
    {"show":"מֹשֶׁה","say":"Mo-sheh","parts":["Mo","sheh"],"mean":"Moshe","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אֹ","say":"o","kind":"beat"},
    {"show":"בֹּ","say":"bo","kind":"beat"},
    {"show":"לֹא","say":"lo","kind":"real","mean":"no"}
  ],
  youdo: [
    {"show":"צֹאן","say":"tzon","kind":"real","mean":"sheep"},
    {"show":"רֹאשׁ","say":"rosh","kind":"real","mean":"a head"},
    {"show":"אֹהֶל","say":"o-hel","kind":"real","mean":"a tent"},
    {"show":"יִסֹט","say":"yee-sot","kind":"made"},
    {"show":"זֵשֹׁם","say":"zay-shom","kind":"made"},
    {"show":"חֶדֹג","say":"che-dog","kind":"made"},
    {"show":"בֹּ   בִּ","say":"bo","kind":"pick","ask":"Which one says \"bo\"?","answer":"בֹּ"},
    {"show":"מַ  אֹ  טֶ","say":"mah o teh","kind":"row"}
  ],
  check: [
    {"show":"אֹזֶן","say":"o-zen","kind":"real","mean":"an ear"},
    {"show":"אֹכֶל","say":"o-chel","kind":"real","mean":"food"},
    {"show":"בֹּקֶר","say":"bo-ker","kind":"real","mean":"morning"},
    {"show":"מֹפִץ","say":"mo-fitz","kind":"made"},
    {"show":"מִ   מֹ","say":"mo","kind":"pick","ask":"Which one says \"mo\"?","answer":"מֹ"},
    {"show":"חֹדֶשׁ","say":"cho-desh","kind":"real","mean":"a month"}
  ],
  check2: [
    {"show":"כֹּהֵן","say":"ko-hayn","kind":"real","mean":"a kohen"},
    {"show":"מֹשֶׁה","say":"Mo-sheh","kind":"real","mean":"Moshe"},
    {"show":"פֶּתֹן","say":"pe-son","kind":"made"},
    {"show":"קֹשֶׂס","say":"ko-ses","kind":"made"},
    {"show":"קֹדֶשׁ","say":"ko-desh","kind":"real","mean":"holy"},
    {"show":"נֶשֹׁג","say":"ne-shog","kind":"made"}
  ],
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
    {"show":"אוֹר","say":"or","kind":"real","mean":"light"}
  ],
  youdo: [
    {"show":"דּוֹד","say":"dod","kind":"real","mean":"an uncle"},
    {"show":"טוֹב","say":"tov","kind":"real","mean":"good"},
    {"show":"יוֹם","say":"yom","kind":"real","mean":"a day"},
    {"show":"יִרוֹ","say":"yee-ro","kind":"made"},
    {"show":"יוֹתֵ","say":"yo-say","kind":"made"},
    {"show": "סוֹלֹ", "say": "so-lo", "kind": "made"},
    {"show":"בּוֹ  עָ  מַ","say":"bo aw mah","kind":"row"},
    {"show":"רֶ  חֵ  סוֹ","say":"reh chay so","kind":"row"}
  ],
  check: [
    {"show":"סוֹף","say":"sof","kind":"real","mean":"the end"},
    {"show":"קוֹל","say":"kol","kind":"real","mean":"a voice"},
    {"show":"גָּדוֹל","say":"gaw-dol","kind":"real","mean":"big"},
    {"show":"תֶּסוֹ","say":"te-so","kind":"made"},
    {"show":"יוֹסֵף","say":"Yo-sayf","kind":"real","mean":"Yosef"},
    {"show":"עוֹלָם","say":"o-lawm","kind":"real","mean":"the world"}
  ],
  check2: [
    {"show":"שׁוֹפָר","say":"sho-fawr","kind":"real","mean":"a shofar"},
    {"show":"הַשׂוֹ","say":"ha-so","kind":"made"},
    {"show":"טוֹשֵׂ","say":"to-say","kind":"made"},
    {"show":"חָבוֹ","say":"chaw-vo","kind":"made"},
    {"show":"שָׁלוֹם","say":"shaw-lom","kind":"real","mean":"peace, hello"},
    {"show":"תּוֹרָה","say":"to-raw","kind":"real","mean":"Torah"}
  ],
 },
 "n:kubutz": {
  ido: [
    {"show":"מֻ","say":"moo","parts":["מ","ֻ"],"partsSay":["m","oo"],"kind":"beat"},
    {"show":"שֻׁ","say":"shoo","parts":["שׁ","ֻ"],"partsSay":["sh","oo"],"kind":"beat"}
  ],
  wedo: [
    {"show":"אֻ","say":"oo","kind":"beat"},
    {"show":"בֻּ","say":"boo","kind":"beat"},
    {"show":"וֶרֻם","say":"ve-room","kind":"made"}
  ],
  youdo: [
    {"show":"פֹּשֻׁל","say":"po-shool","kind":"made"},
    {"show":"וַזֻר","say":"va-zoor","kind":"made"},
    {"show":"גֻּ","say":"goo","kind":"beat"},
    {"show":"דֻּ","say":"doo","kind":"beat"},
    {"show":"הֻ","say":"hoo","kind":"beat"},
    {"show":"זֻ","say":"zoo","kind":"beat"},
    {"show":"בֻּ   בֶּ","say":"boo","kind":"pick","ask":"Which one says \"boo\"?","answer":"בֻּ"},
    {"show":"דֻּ  צֵ  סָ","say":"doo tzay saw","kind":"row"}
  ],
  check: [
    {"show":"תִּגֻק","say":"tee-gook","kind":"made"},
    {"show":"עֹקֻשׁ","say":"o-koosh","kind":"made"},
    {"show":"הִמֻן","say":"hee-moon","kind":"made"},
    {"show":"חֻ","say":"choo","kind":"beat"},
    {"show":"מֶ   מֻ","say":"moo","kind":"pick","ask":"Which one says \"moo\"?","answer":"מֻ"},
    {"show":"חָמֻד","say":"chaw-mood","kind":"made"}
  ],
  check2: [
    {"show":"עִהֻף","say":"ee-hoof","kind":"made"},
    {"show":"לָתֻץ","say":"law-sootz","kind":"made"},
    {"show":"תֹּמֻן","say":"to-moon","kind":"made"},
    {"show":"גָּלֻט","say":"gaw-loot","kind":"made"},
    {"show":"בָּתֻן","say":"baw-soon","kind":"made"},
    {"show":"הִשֻׂז","say":"hee-sooz","kind":"made"}
  ],
 },
 "n:shuruk": {
  ido: [
    {"show":"מוּ","say":"moo","parts":["מ","וּ"],"partsSay":["m","oo"],"kind":"made"},
    {"show":"שׁוּ","say":"shoo","parts":["שׁ","וּ"],"partsSay":["sh","oo"],"kind":"made"},
    {"show":"פּוּרִים","say":"Poo-reem","parts":["Poo","reem"],"mean":"Purim","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אוּ","say":"oo","kind":"beat"},
    {"show":"בּוּ","say":"boo","kind":"beat"},
    {"show":"הוּא","say":"hoo","kind":"real","mean":"he"}
  ],
  youdo: [
    {"show":"סוּס","say":"soos","kind":"real","mean":"a horse"},
    {"show":"צוּר","say":"tzoor","kind":"real","mean":"a rock"},
    {"show":"רוּת","say":"Roos","kind":"real","mean":"Rus"},
    {"show":"פֵּבוּ","say":"pay-voo","kind":"made"},
    {"show":"יֶחוּ","say":"ye-choo","kind":"made"},
    {"show":"טָרוּ","say":"taw-roo","kind":"made"},
    {"show":"זֶ  לִ  נוּ","say":"zeh lee noo","kind":"row"},
    {"show":"סֹ  זַ  גּוּ","say":"so zah goo","kind":"row"}
  ],
  check: [
    {"show":"שׁוּם","say":"shoom","kind":"real","mean":"garlic"},
    {"show":"שׁוּק","say":"shook","kind":"real","mean":"a market"},
    {"show":"תּוּת","say":"toos","kind":"real","mean":"a strawberry"},
    {"show":"אוּט","say":"oot","kind":"made"},
    {"show":"אוּלָם","say":"oo-lawm","kind":"real","mean":"a hall"},
    {"show":"פּוּרִים","say":"Poo-reem","kind":"real","mean":"Purim"}
  ],
  check2: [
    {"show":"אוּת","say":"oos","kind":"made"},
    {"show":"קַפוּ","say":"ka-foo","kind":"made"},
    {"show":"מִיוּ","say":"mee-yoo","kind":"made"},
    {"show":"מֵזוּ","say":"may-zoo","kind":"made"},
    {"show":"מֶבוּ","say":"me-voo","kind":"made"},
    {"show":"דִּתוּ","say":"dee-soo","kind":"made"}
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
  ido: [
    {"show":"לְךָ","say":"l'chaw","parts":["l'chaw"],"mean":"to you","real":true,"kind":"real"},
    {"show":"בְּרָכָה","say":"b'raw-chaw","parts":["b'raw","chaw"],"mean":"a bracha","real":true,"kind":"real"},
    {"show":"שְׁמַע","say":"sh'ma","parts":["sh'ma"],"mean":"hear","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"דְּבַשׁ","say":"d'vash","kind":"real","mean":"honey"},
    {"show":"בְּגֹץ","say":"b'gotz","kind":"made"},
    {"show":"שְׂגָץ","say":"s'gawtz","kind":"made"}
  ],
  youdo: [
    {"show":"זְמַן","say":"z'man","kind":"real","mean":"time"},
    {"show":"לְךָ","say":"l'chaw","kind":"real","mean":"to you"},
    {"show":"שְׁמַע","say":"sh'ma","kind":"real","mean":"hear"},
    {"show":"מְקֵם","say":"m'kaym","kind":"made"},
    {"show":"זָ  בְּגֹץ  שֻׂ","say":"zaw b'gotz soo","kind":"row"},
    {"show":"בָּ  לְרֵשׂ  קְזֵשׂ","say":"baw l'rays k'zays","kind":"row"},
    {"show":"תֶּ  בְּשָׁג  שָׂ","say":"teh b'shawg saw","kind":"row"},
    {"show":"זֹ  בְּשָׁג  סָ","say":"zo b'shawg saw","kind":"row"}
  ],
  check: [
    {"show":"בְּרָכָה","say":"b'raw-chaw","kind":"real","mean":"a bracha"},
    {"show":"נְשָׁמָה","say":"n'shaw-maw","kind":"real","mean":"a neshamah"},
    {"show":"סְפָרִים","say":"s'faw-reem","kind":"real","mean":"sefarim"},
    {"show":"לְרֵשׂ","say":"l'rays","kind":"made"},
    {"show":"שְׁנַיִם","say":"sh'na-yim","kind":"real","mean":"two"},
    {"show":"בְּשָׁג","say":"b'shawg","kind":"made"}
  ],
  check2: [
    {"show":"סְטֹשׂ","say":"s'tos","kind":"made"},
    {"show":"בְּשֹׁז","say":"b'shoz","kind":"made"},
    {"show":"קְפָשׁ","say":"k'fawsh","kind":"made"},
    {"show":"קְזֵשׂ","say":"k'zays","kind":"made"},
    {"show":"פְּמֹד","say":"p'mod","kind":"made"},
    {"show":"דְּטָת","say":"d'taws","kind":"made"}
  ],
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
  ido: [
    {"show":"אֲשֶׁר","say":"a-sher","parts":["a","sher"],"mean":"that","real":true,"kind":"real"},
    {"show":"אַהֲרֹן","say":"A-ha-ron","parts":["A","ha","ron"],"mean":"Aharon","real":true,"kind":"real"},
    {"show":"אֱמֶת","say":"e-mes","parts":["e","mes"],"mean":"truth","real":true,"kind":"real"}
  ],
  wedo: [
    {"show":"אֱמֶת","say":"e-mes","kind":"real","mean":"truth"},
    {"show":"אֱחֵ","say":"e-chay","kind":"made"},
    {"show":"אֱשֵׂ","say":"e-say","kind":"made"}
  ],
  youdo: [
    {"show":"אֲנִי","say":"a-nee","kind":"real","mean":"I"},
    {"show":"אֲרוֹן","say":"a-ron","kind":"real","mean":"an aron"},
    {"show":"אֲרִי","say":"a-ree","kind":"real","mean":"a lion"},
    {"show":"אֲקֹ","say":"a-ko","kind":"made"},
    {"show":"חוּ  מֹ  אֲקֹ","say":"choo mo a-ko","kind":"row"},
    {"show":"חֲטֵ  מֵ  צֶ","say":"cha-tay may tzeh","kind":"row"},
    {"show":"טֹ  אֱחֵ  קֵ","say":"to e-chay kay","kind":"row"},
    {"show":"חֲטֵ  רֻ  בִּ","say":"cha-tay roo bee","kind":"row"}
  ],
  check: [
    {"show":"אֲשֶׁר","say":"a-sher","kind":"real","mean":"that"},
    {"show":"חֲלוֹם","say":"cha-lom","kind":"real","mean":"a dream"},
    {"show":"חֲמוֹר","say":"cha-mor","kind":"real","mean":"a donkey"},
    {"show":"חֲשָׁ","say":"cha-shaw","kind":"made"},
    {"show":"אַהֲרֹן","say":"A-ha-ron","kind":"real","mean":"Aharon"},
    {"show":"עֲבוֹדָה","say":"a-vo-daw","kind":"real","mean":"work"}
  ],
  check2: [
    {"show":"עֲנָנִים","say":"a-naw-neem","kind":"real","mean":"clouds"},
    {"show": "עֲלֵ", "say": "a-lay", "kind": "made"},
    {"show":"אֱטָ","say":"e-taw","kind":"made"},
    {"show":"אֲטָ","say":"a-taw","kind":"made"},
    {"show":"עֲשֵׁ","say":"a-shay","kind":"made"},
    {"show":"חֲטֵ","say":"cha-tay","kind":"made"}
  ],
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
 "B:אַ": [
  {"show":"אַב","say":"av","kind":"made"},
  {"show":"אַג","say":"ag","kind":"made"}
 ],
 "B:בַּ": [
  {"show":"בַּב","say":"bav","kind":"made"},
  {"show":"בַּג","say":"bag","kind":"made"},
  {"show":"בַּד","say":"bad","kind":"made"}
 ],
 "B:בַ": [
  {"show":"אָבַב","say":"aw-vav","kind":"made"},
  {"show":"אָבַג","say":"aw-vag","kind":"made"},
  {"show":"אָבַד","say":"aw-vad","kind":"made"},
  {"show":"אָבַז","say":"aw-vaz","kind":"made"},
  {"show":"אָבַח","say":"aw-vach","kind":"made"}
 ],
 "B:דַ": [
  {"show":"דַּב","say":"dav","kind":"made"},
  {"show":"דַּג","say":"dag","kind":"made"}
 ],
 "B:הַ": [
  {"show":"הַב","say":"hav","kind":"made"},
  {"show":"הַד","say":"had","kind":"made"}
 ],
 "B:וַ": [
  {"show":"וַב","say":"vav","kind":"made"},
  {"show":"וַג","say":"vag","kind":"made"},
  {"show":"וַד","say":"vad","kind":"made"},
  {"show":"וַז","say":"vaz","kind":"made"}
 ],
 "B:זַ": [
  {"show":"זַג","say":"zag","kind":"made"},
  {"show":"זַד","say":"zad","kind":"made"},
  {"show":"זַז","say":"zaz","kind":"made"},
  {"show":"זַח","say":"zach","kind":"made"}
 ],
 "B:חַ": [
  {"show":"חַב","say":"chav","kind":"made"},
  {"show":"חַד","say":"chad","kind":"made"}
 ],
 "B:טַ": [
  {"show":"טַב","say":"tav","kind":"made"},
  {"show":"טַג","say":"tag","kind":"made"},
  {"show":"טַד","say":"tad","kind":"made"}
 ],
 "B:יַ": [
  {"show":"יַב","say":"yav","kind":"made"},
  {"show":"יַג","say":"yag","kind":"made"},
  {"show":"יַד","say":"yad","kind":"made"},
  {"show":"יַז","say":"yaz","kind":"made"}
 ],
 "B:כַּ": [
  {"show":"כַּב","say":"kav","kind":"made"},
  {"show":"כַּג","say":"kag","kind":"made"},
  {"show":"כַּד","say":"kad","kind":"made"}
 ],
 "B:כַ": [
  {"show":"אָכַב","say":"aw-chav","kind":"made"},
  {"show":"אָכַג","say":"aw-chag","kind":"made"},
  {"show":"אָכַד","say":"aw-chad","kind":"made"},
  {"show":"אָכַז","say":"aw-chaz","kind":"made"}
 ],
 "B:לַ": [
  {"show":"לַב","say":"lav","kind":"made"},
  {"show":"לַג","say":"lag","kind":"made"},
  {"show":"לַד","say":"lad","kind":"made"},
  {"show":"לַז","say":"laz","kind":"made"}
 ],
 "B:מַ": [
  {"show":"מַב","say":"mav","kind":"made"},
  {"show":"מַג","say":"mag","kind":"made"},
  {"show":"מַד","say":"mad","kind":"made"}
 ],
 "B:נַ": [
  {"show":"נַב","say":"nav","kind":"made"},
  {"show":"נַג","say":"nag","kind":"made"}
 ],
 "B:סַ": [
  {"show":"סַב","say":"sav","kind":"made"},
  {"show":"סַג","say":"sag","kind":"made"}
 ],
 "B:פַּ": [
  {"show":"פַּב","say":"pav","kind":"made"},
  {"show":"פַּג","say":"pag","kind":"made"},
  {"show":"פַּד","say":"pad","kind":"made"}
 ],
 "B:פַ": [
  {"show":"אָפַב","say":"aw-fav","kind":"made"},
  {"show":"אָפַד","say":"aw-fad","kind":"made"},
  {"show":"אָפַז","say":"aw-faz","kind":"made"},
  {"show":"אָפַח","say":"aw-fach","kind":"made"},
  {"show":"אָפַל","say":"aw-fal","kind":"made"}
 ],
 "B:צַ": [
  {"show":"צַב","say":"tzav","kind":"made"},
  {"show":"צַג","say":"tzag","kind":"made"}
 ],
 "B:קַ": [
  {"show":"קַב","say":"kav","kind":"made"},
  {"show":"קַג","say":"kag","kind":"made"}
 ],
 "B:רַ": [
  {"show":"רַב","say":"rav","kind":"made"},
  {"show":"רַג","say":"rag","kind":"made"},
  {"show":"רַד","say":"rad","kind":"made"},
  {"show":"רַז","say":"raz","kind":"made"}
 ],
 "B:שַׁ": [
  {"show":"שַׁב","say":"shav","kind":"made"},
  {"show":"שַׁז","say":"shaz","kind":"made"}
 ],
 "B:שַׂ": [
  {"show":"שַׂב","say":"sav","kind":"made"},
  {"show":"שַׂג","say":"sag","kind":"made"},
  {"show":"שַׂז","say":"saz","kind":"made"}
 ],
 "B:תַּ": [
  {"show":"תַּב","say":"tav","kind":"made"},
  {"show":"תַּג","say":"tag","kind":"made"},
  {"show":"תַּד","say":"tad","kind":"made"},
  {"show":"תַּז","say":"taz","kind":"made"}
 ],
 "B:תַ": [
  {"show":"אָתַב","say":"aw-sav","kind":"made"},
  {"show":"אָתַג","say":"aw-sag","kind":"made"},
  {"show":"אָתַד","say":"aw-sad","kind":"made"},
  {"show":"אָתַז","say":"aw-saz","kind":"made"}
 ],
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
  {"show":"אִתוּ","say":"ee-soo","kind":"made"},
  {"show":"אִתוּב","say":"ee-soov","kind":"made"},
  {"show":"אִתוּג","say":"ee-soog","kind":"made"},
  {"show":"אִתוּד","say":"ee-sood","kind":"made"}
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
