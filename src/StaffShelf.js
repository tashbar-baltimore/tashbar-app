/* StaffShelf.js — THE LESSON SHELF (staff seat, HoS 2026-12-01: "how do I find the lesson? There's nothing to look through. I have to
   know everything by heart"; plan docs/staff/INDEPENDENT-STUDY-PLAN.md, part 3).
   Every place a teacher picks a lesson (Assign work, Work for a day, Start a class lesson, Pin a lesson) can now be LOOKED THROUGH:
   subject, then level, then the units in teaching order, then each lesson as one plain line (its name and the skill in plain words).
   sgShelf(token): the whole shelf, built from the same lessons the pickers already accept (StaffNotes.js sgdCatalog_), in the order the
     boys' maps use (Placement.js plList_), grouped by unit (the id's strand, named as the map names it: KidMap.js kmStrandName_).
   sgShelfNext(token, sids): "Next for these boys": the lesson each picked boy is up to in each subject (ClassesBucket.js ycNowIds_, the
     rule his map uses), counted. At most 40 boys a call.
   Read only. Nothing here assigns, pays or changes a boy. */
var SH_ORDER = ['MATH', 'READ', 'LANG', 'SCI', 'SOC', 'COMP', 'HEB', 'K:KRI', 'K:CHU', 'K:RAS', 'K:MSH', 'K:GEM', 'LIFE', 'ELEC', 'VOC'];
var SH_NAMES = { MATH: 'Math', READ: 'Reading', LANG: 'Writing', SCI: 'Science', SOC: 'Social Studies', COMP: 'Computing', HEB: 'Lashon Hakodesh',
  'K:KRI': 'Kriyah', 'K:CHU': 'Chumash', 'K:RAS': 'Rashi', 'K:MSH': 'Mishnayos', 'K:GEM': 'Gemara', LIFE: 'Life & Money', ELEC: 'Electives', VOC: 'Trades' };
function shSubj_(id) { var p = String(id || '').split('.'); if (p[0] === 'LK') return 'K:' + p[1]; if (p[0] === 'WRIT') return 'LANG'; if (p[0] === 'SS') return 'SOC'; return p[0]; }
/* a subject's name in plain words, never a code (HoS 2026-12-01: Kodesh is its own row on the shelf) */
function shName_(k) {
  if (SH_NAMES[k]) return SH_NAMES[k];
  if (/^K:/.test(k)) { var t = k.slice(2); return (typeof SGP_TRACK_NAMES !== 'undefined' && SGP_TRACK_NAMES[t]) || 'More Kodesh'; }
  return (typeof SG_SUBJ !== 'undefined' && (SG_SUBJ.filter(function (x) { return x[0] === k; })[0] || [])[1]) || 'More lessons';
}
function shUnitName_(k, id) {
  if (/^K:/.test(k)) return shName_(k);
  var s = typeof kmStrand_ === 'function' ? kmStrand_(id) : String(id).split('.')[1] || '';
  var n = typeof kmStrandName_ === 'function' ? kmStrandName_(k, s) : s; return n || s || 'Lessons';
}
function sgShelf(token) {
  sgStaff_(token);
  var cat = sgdCatalog_(), pos = {};
  ['MATH', 'READ', 'LANG', 'SCI', 'SOC', 'COMP', 'HEB'].forEach(function (k) { (plList_(k) || []).forEach(function (y, i) { if (pos[y[0]] == null) pos[y[0]] = i; }); });
  var S = {};
  cat.forEach(function (x) {
    var id = String(x[0] || ''); if (!id || /^(TCH|SHEET|SIM)\./.test(id)) return;
    var k = shSubj_(id), lv = plMathLevel_(id) || Number(x[3]) || 0; if (!lv) return;
    var s = S[k] = S[k] || { k: k, name: shName_(k), lv: {} }, L = s.lv[lv] = s.lv[lv] || {};
    var u = (typeof kmStrand_ === 'function' ? kmStrand_(id) : String(id).split('.')[1]) || '', U = L[u] = L[u] || { name: shUnitName_(k, id), ids: [] };
    U.ids.push([id, plLessonLabel_(id, x[1]), pos[id] != null ? pos[id] : 1e6]);
  });
  var rank = function (k) { var i = SH_ORDER.indexOf(k); if (i >= 0) return i; var t = /^K:/.test(k) && typeof SGP_TRACK_ORDER !== 'undefined' ? SGP_TRACK_ORDER.indexOf(k.slice(2)) : -1; return t >= 0 ? 20 + t : 99; };
  var cmp = function (a, b) { return a[2] - b[2] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0); };
  return { subjects: Object.keys(S).sort(function (a, b) { return rank(a) - rank(b) || (a < b ? -1 : 1); }).map(function (k) {
    var s = S[k];
    return { k: k, name: s.name, kodesh: /^K:/.test(k) || k === 'HEB', levels: Object.keys(s.lv).map(Number).sort(function (a, b) { return a - b; }).map(function (lv) {
      var units = Object.keys(s.lv[lv]).map(function (u) { var U = s.lv[lv][u]; U.ids.sort(cmp); return U; });
      units.sort(function (a, b) { return cmp(a.ids[0], b.ids[0]); });
      return { lv: lv, units: units.map(function (U) { return { name: U.name, lessons: U.ids.map(function (z) { return [z[0], z[1]]; }) }; }) };
    }) };
  }) };
}
function sgShelfNext(token, sids) {
  sgStaff_(token);
  sids = (Array.isArray(sids) ? sids : [sids]).map(String).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).slice(0, 40);
  if (sids.length && typeof tlGuard_ === 'function') tlGuard_(token, sids);
  var c = {};
  sids.forEach(function (sid) { var N = {}; try { N = ycNowIds_(sid) || {}; } catch (e) { N = {}; }
    var now = N.now || {}; Object.keys(now).forEach(function (k) { var id = now[k]; if (!id) return; var kk = shSubj_(id); (c[kk] = c[kk] || {})[id] = (c[kk][id] || 0) + 1; }); });
  var out = {};
  /* only lessons a teacher can really assign (Assign work refuses one that is not in the pickers' list: Library.js libApply) */
  Object.keys(c).forEach(function (k) { var L = Object.keys(c[k]).map(function (id) { var nm = sgdLessonName_(id); return nm ? [id, plLessonLabel_(id, nm), c[k][id], plMathLevel_(id)] : null; })
    .filter(Boolean).sort(function (a, b) { return b[2] - a[2]; }).slice(0, 6); if (L.length) out[k] = L; });
  var names = {}; Object.keys(out).forEach(function (k) { names[k] = shName_(k); });
  return { next: out, names: names, boys: sids.length };
}
