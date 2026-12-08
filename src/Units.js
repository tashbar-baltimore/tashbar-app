/* Units.js (HoS 2026-11-29: "do any other upgrades and switches that can make this go very fast").
   ONE FILE PER UNIT. Every Round 2 unit on docs/lesson-redesign/BOARD.md has its own lesson file, src/U_<row>.html
   (row G2-MATH.GEO -> U_G2_MATH_GEO.html), holding that unit's lessons and its "How to do it" fixes. Two builders never
   edit the same file, so a batch never clashes with another batch. The list below already names every unit: a builder
   only CREATES his unit's file (copy docs/lesson-redesign/UNIT-FILE-TEMPLATE.html); no list is ever edited for it.
   A file that does not exist yet is skipped. Unit files load after every other lesson file and after the Core Growth
   files (Photos.js msQuestToolsBody_ and Speed.js '@units', in the same place), so a unit file's lesson replaces any older
   version of the same lesson id. A new unit row added to BOARD.md adds its name here (the coordinator does that). */
var TL_UNIT_FILES = [
  'U_G2_MATH_GEO', 'U_G2_MATH_MEAS', 'U_G2_MATH_NUM', 'U_G2_MATH_OPS', 'U_G2_MATH_PV', 'U_G2_MATH_STAT', 'U_G2_READ_COMP', 'U_G2_READ_FLU',
  'U_G2_READ_LIT', 'U_G2_READ_BOOKS', 'U_G2_READ_LV', 'U_G2_READ_PHON', 'U_G2_READ_VOC', 'U_G2_LANG_GRAM', 'U_G2_LANG_MECH', 'U_G2_LANG_SENT', 'U_G2_LANG_USE',
  'U_G2_WRIT_ESSAY', 'U_G2_WRIT_HAND', 'U_G2_WRIT_PARA', 'U_G2_WRIT_RES', 'U_G2_WRIT_SENT', 'U_G3_MATH_ALG', 'U_G3_MATH_FRAC', 'U_G3_MATH_GEO',
  'U_G3_MATH_MEAS', 'U_G3_MATH_OPS', 'U_G3_MATH_PV', 'U_G3_MATH_STAT', 'U_G3_READ_COMP', 'U_G3_READ_FLU', 'U_G3_READ_LIT', 'U_G3_READ_BOOKS', 'U_G3_READ_VOC',
  'U_G3_LANG_GRAM', 'U_G3_LANG_MECH', 'U_G3_LANG_SENT', 'U_G3_LANG_USE', 'U_G3_WRIT_ESSAY', 'U_G3_WRIT_PARA', 'U_G3_WRIT_RES', 'U_G4_MATH_ALG',
  'U_G4_MATH_FRAC', 'U_G4_MATH_GEO', 'U_G4_MATH_MEAS', 'U_G4_MATH_NUM', 'U_G4_MATH_OPS', 'U_G4_MATH_PV', 'U_G4_MATH_STAT', 'U_G4_READ_BOOKS', 'U_G4_READ_COMP',
  'U_G4_READ_FLU', 'U_G4_READ_LIT', 'U_G4_READ_VOC', 'U_G4_LANG_GRAM', 'U_G4_LANG_MECH', 'U_G4_LANG_SENT', 'U_G4_LANG_USE', 'U_G4_WRIT_ESSAY',
  'U_G4_WRIT_PARA', 'U_G4_WRIT_RES', 'U_G4_SS_GEO', 'U_G4_SS_HIST', 'U_G4_SS_JHIST', 'U_G4_SCI_SKY', 'U_G5_READ_COMP', 'U_G5_READ_FLU',
  'U_G5_READ_LIT', 'U_G5_READ_VOC', 'U_G5_LANG_GRAM', 'U_G5_LANG_MECH', 'U_G5_LANG_SENT', 'U_G5_WRIT_ESSAY', 'U_G5_WRIT_PARA', 'U_G5_WRIT_RES',
  'U_G5_SS_CIV', 'U_G5_SS_HIST', 'U_G5_SS_JHIST', 'U_G5_SCI_LAND', 'U_G6_READ_COMP', 'U_G6_READ_FLU', 'U_G6_READ_LIT', 'U_G6_READ_VOC',
  'U_G6_LANG_GRAM', 'U_G6_LANG_MECH', 'U_G6_LANG_SENT', 'U_G6_LANG_USE', 'U_G6_WRIT_ESSAY', 'U_G6_WRIT_PARA', 'U_G6_WRIT_RES', 'U_G6_SS_GEO',
  'U_G6_SS_HIST', 'U_G6_SS_JHIST', 'U_G6_SCI_LAND', 'U_G7_READ_COMP', 'U_G7_READ_LIT', 'U_G7_READ_VOC', 'U_G7_LANG_GRAM', 'U_G7_LANG_MECH',
  'U_G7_LANG_SENT', 'U_G7_LANG_USE', 'U_G7_WRIT_ESSAY', 'U_G7_WRIT_PARA', 'U_G7_WRIT_RES', 'U_G7_SS_HIST', 'U_G7_SS_JHIST', 'U_G7_SCI_PLANT',
  'U_G8_MATH_ALG', 'U_G8_MATH_FUNC', 'U_G8_MATH_GEO', 'U_G8_MATH_NUM', 'U_G8_MATH_STAT', 'U_G8_READ_COMP', 'U_G8_READ_FLU', 'U_G8_READ_LIT',
  'U_G8_READ_VOC', 'U_G8_LANG_GRAM', 'U_G8_LANG_MECH', 'U_G8_LANG_SENT', 'U_G8_LANG_USE', 'U_G8_WRIT_ESSAY', 'U_G8_WRIT_PARA', 'U_G8_WRIT_RES',
  'U_G8_SS_CIV', 'U_G8_SS_ECON', 'U_G8_SS_HIST', 'U_G8_SS_JHIST', 'U_G8_SCI_MATT', 'U_GK_MATH_GEO', 'U_GK_MATH_MEAS', 'U_GK_MATH_NUM',
  'U_GK_MATH_OPS', 'U_GK_MATH_PV', 'U_GK_MATH_STAT', 'U_GK_READ_COMP', 'U_GK_READ_FLU', 'U_GK_READ_PA', 'U_GK_READ_PHON', 'U_G1_MATH_GEO',
  'U_G1_MATH_MEAS', 'U_G1_MATH_NUM', 'U_G1_MATH_OPS', 'U_G1_MATH_PV', 'U_G1_MATH_STAT', 'U_G1_READ_COMP', 'U_G1_READ_FLU', 'U_G1_READ_LIT',
  'U_G1_READ_LV', 'U_G1_READ_PA', 'U_G1_READ_PHON', 'U_G1_READ_VOC', 'U_GK_LK_HAL', 'U_GK_LK_KRI', 'U_GK_LK_MID', 'U_GK_LK_NAV', 'U_GK_LK_TEF',
  'U_G1_LK_CHU', 'U_G1_LK_KRI', 'U_G2_LK_CHU', 'U_G2_LK_KRI', 'U_G3_LK_CHU'
];
function unitHasFile_(n) { try { HtmlService.createHtmlOutputFromFile(n).getContent(); return true; } catch (e) { return false; } }
function unitFiles_() { return TL_UNIT_FILES.filter(unitHasFile_); }
/* the same text msQuestToolsBody_ and Speed.js put for each unit file (one try/catch eval each, like the Core Growth files) */
function unitToolsJs_() {
  return unitFiles_().map(function (n) { var t = ''; try { t = tlStrip_(tlFileText_(n)); } catch (e) {} return tlWrap_(n, t); }).join('');
}
