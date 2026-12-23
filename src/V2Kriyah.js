/* V2Kriyah.js: KRIYAH KINGDOM's record for a 2.0 boy (docs/kriah/INTO-2.0.md section 4, step 5, branch claude/kriyah-system).
   HoS 2026-12-18: Kriyah Kingdom is THE K-1 Kriyah course in 2.0. Inside 2.0 the kingdom runs in school mode (kriah-site store.js SchoolStore,
   ?from=v2): his 2.0 sign-in is the only one, and the 2.0 page (v2/app/royal/kriyah.js) keeps his kingdom record here, under his 2.0 id.
   - ONLY a 2.0 boy (role 'kid2', src/V2Boys.js) reads or saves his own record; it never takes a boy id, so he cannot reach anyone else's.
     Staff or a parent opening it only look: nothing is saved.
   - The record is the kingdom's own packed record (the same as its cloud state/main), kept whole as JSON in one row per boy (tab V2_Kriyah).
     Nothing here reads what a skill or a lesson is: the kingdom stays the one place that decides that.
   - At most V2K.MAX characters (the kingdom trims its oldest tries to fit). No money here: amounts are set only in V2Money.js.
   Calls (API_ALLOW):
     v2kriyahState(token) -> { ok, boy:{ id, name, grade }, state }        his record (state null the first time)
     v2kriyahState(token, S) -> { ok, saved:true, bytes }                  saves it (S: the packed record) */
var V2K = { TAB: 'V2_Kriyah', H: ['boy_id', 'json', 'updated', 'bytes'], MAX: 45000 };
function v2kTab_() {
  var ss = msBook_(), sh = ss.getSheetByName(V2K.TAB);
  if (!sh) { sh = ss.insertSheet(V2K.TAB); sh.getRange(1, 1, 1, V2K.H.length).setValues([V2K.H]).setFontWeight('bold'); sh.setFrozenRows(1); }
  return sh;
}
function v2kFind_(bid) {
  var sh = msBook_().getSheetByName(V2K.TAB), n = sh ? sh.getLastRow() : 0; if (n < 2) return null;
  var rows = sh.getRange(2, 1, n - 1, V2K.H.length).getValues();
  for (var i = 0; i < rows.length; i++) if (String(rows[i][0]) === bid) return { row: i + 2, json: String(rows[i][1] || '') };
  return null;
}
function v2kriyahState(token, S) {
  var s = msSession_(token);
  if (s.role !== 'kid2') { if (s.role === 'staff' || s.role === 'parent') return { ok: true, look: true, boy: { id: 'look', name: 'Reader', grade: 'K' }, state: null }; throw new Error('Please sign in with your code.'); }
  var b = v2bBoys_().filter(function (x) { return x.id === String(s.sid); })[0]; if (!b || !b.active) throw new Error('Please sign in again.');
  if (S === undefined || S === null) {
    var f = v2kFind_(b.id), st = null; if (f && f.json) { try { st = JSON.parse(f.json); } catch (e) { st = null; } }
    return { ok: true, boy: { id: b.id, name: b.first, grade: b.grade === 0 ? 'K' : String(b.grade) }, state: st };
  }
  if (typeof S !== 'object' || Array.isArray(S)) throw new Error('Bad record.');
  var json = JSON.stringify(S); if (json.length > V2K.MAX) throw new Error('The record is too big.');
  return sgLock_(function () {
    var f2 = v2kFind_(b.id), vals = [[b.id, json, new Date(gcNow_()), json.length]];
    if (f2) v2kTab_().getRange(f2.row, 1, 1, V2K.H.length).setValues(vals); else v2kTab_().appendRow(vals[0]);
    return { ok: true, saved: true, bytes: json.length };
  });
}
