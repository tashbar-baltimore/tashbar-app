/* BonusTests.js: BONUS TESTS, the server (HoS DECISION 2026-12-01).
   HoS: "I want the kids to be able to just start ... the learning right away ... I think we should have the assessment as like a whole
   nother element ... we can have a bonus pop up. Hey, earn yourself an extra $2, $5, $10 ... to take this test ... You want it or you
   want to skip it?" He approved: $5 for a Level Check and $5 for a unit check, set in ONE place (BONUS_TESTS below).
   Nothing opens before a lesson any more. After a lesson's Done screen the boy's page (src/BonusOffer.html) may offer ONE test:
     - the Level Check of the Math / Reading level he is in now (PathfinderLevel.js), once he has finished at least one lesson there;
     - the unit check of a unit whose lessons he has all finished and has not taken yet (CoreChecks.js, the page's src/CoreUnits.html).
   He taps Take it or Skip. THE MONEY RULES (the server sets every amount; nothing here is read from the page):
     - paid ONLY when the server itself saved that he finished that test: the Level Check in pfLevelCheckSave (scored here on the server),
       the unit check in cuSave (his first unit check of that unit);
     - ANY score pays: the bonus is for taking it. It is a normal lesson-pay ledger row ('earn', Money.js moneyPost_) with the reason
       "Bonus: Level Check (Math Level 5) · for taking it" / "Bonus: unit check (<title>) · for taking it";
     - once per test per boy (ledger key bt:<boy>:<kind>:<test>): a retake never pays again;
     - guards against fishing for money: a Level Check pays only at a level where he has finished a lesson and only when he answered at
       least half of it; a unit check pays only for a real unit (read from the lesson files themselves, btUnits_) whose lessons he has all
       finished (or skipped through its pre-check or a Level Check), and only on his FIRST unit check of it.
   Calls (API_ALLOW): btMine(token) -> { ok, on, amounts: {LEVEL_CHECK: cents, UNIT_CHECK: cents}, paid: ['LEVEL_CHECK:MATH5', ...],
     offers: [{kind:'LEVEL_CHECK', subject, level, cents} | {kind:'UNIT_CHECK', unit, cents}] }. Boys only. K-1 boys get no offers
     (HoS 2026-11-22: K-1 get games only, no pop-ups). */
var BONUS_TESTS = { LEVEL_CHECK: 5, UNIT_CHECK: 5 };   /* DOLLARS, the same money as lesson pay. HoS DECISION 2026-12-01: $5 and $5. Change amounts ONLY here. */
var BT = { ON: true, NAME: { LEVEL_CHECK: 'Level Check', UNIT_CHECK: 'unit check' }, SUBJ: { MATH: 'Math', READ: 'Reading' } };

function btCents_(kind) { var d = Number(BONUS_TESTS[kind]); return BT.ON && d > 0 ? Math.round(d * 100) : 0; }
function btKey_(sid, kind, id) { return 'bt:' + sid + ':' + kind + ':' + id; }
/* the bonuses he was already paid: ['LEVEL_CHECK:MATH5', 'UNIT_CHECK:C45.U01'] */
function btPaid_(sid) { var pre = 'bt:' + sid + ':'; return moneyRowsFor_(sid).filter(function (r) { return r.key.indexOf(pre) === 0; }).map(function (r) { return r.key.slice(pre.length); }); }
/* Caller holds the script lock (pfLevelCheckSave's pfLock_, cuSave's lock). Returns the cents paid now (0 when already paid or off). */
function btPay_(sid, kind, id, what) {
  var c = btCents_(kind); if (!c) return 0;
  var row = moneyPost_({ sid: sid, type: 'earn', cents: c, key: btKey_(sid, kind, id), reason: 'Bonus: ' + BT.NAME[kind] + (what ? ' (' + what + ')' : '') + ' · for taking it' });
  return row ? row.cents : 0;
}
function btState_(sid) { var st = {}; try { msStateRowOf_(sid).forEach(function (r) { if (String(r[0]) === sid) { try { st = JSON.parse(r[1]) || {}; } catch (e) { st = {}; } } }); } catch (e) {} return st; }
function btMastered_(sid) { try { return sgMastered_(btState_(sid)); } catch (e) { return {}; } }
function btLevelOf_(id) { var m = /^(MATH|READ)\.[A-Z]+\.L(\d\d)\./.exec(String(id || '')); return m ? m[1] + Number(m[2]) : ''; }
function btYoung_(sid) { var g = null; try { g = typeof kmGradeOf_ === 'function' ? kmGradeOf_(sid) : null; } catch (e) { g = null; } return g != null && g >= 0 && g <= 1; }

/* ---------- the units, read from the lesson files themselves (the same files the boy's page loads: CoreSkills.js coreFiles_, Units.js unitFiles_) ----------
   {unitId: {skills: [...], title, grade}}. Kept 6 hours; a unit id it does not know makes it read the files again (a unit added since). */
var BT_UNITS_ = null;
function btUnitsParse_(text, out) {
  String(text || '').split(/units\.add\(\s*\{/).slice(1).forEach(function (s0) {
    var s = s0.slice(0, 8000), id = /["']?id["']?\s*:\s*["']([A-Z][A-Z0-9]*\.U\d\d)["']/.exec(s), sk = /["']?skills["']?\s*:\s*\[([^\]]*)\]/.exec(s);
    if (!id || !sk || out[id[1]]) return;
    var ids = (sk[1].match(/["'][^"']+["']/g) || []).map(function (x) { return x.slice(1, -1); });
    var t = /["']?title["']?\s*:\s*(["'])((?:(?!\1).)*)\1/.exec(s), g = /["']?grade["']?\s*:\s*(\d+)/.exec(s);
    if (ids.length >= 2) out[id[1]] = { skills: ids, title: t ? t[2] : id[1], grade: g ? Number(g[1]) : null };
  });
  return out;
}
function btUnits_(fresh) {
  if (BT_UNITS_ && !fresh) return BT_UNITS_;
  var c = null; if (!fresh) { try { c = CacheService.getScriptCache(); var hit = c.get('bt_units'); if (hit) return (BT_UNITS_ = JSON.parse(hit)); } catch (e) {} }
  var out = {}, files = [];
  try { files = files.concat(typeof coreFiles_ === 'function' ? coreFiles_() : []); } catch (e) {}
  try { files = files.concat(typeof unitFiles_ === 'function' ? unitFiles_() : []); } catch (e) {}
  files.forEach(function (n) { var t = ''; try { t = HtmlService.createHtmlOutputFromFile(n).getContent(); } catch (e) { t = ''; } if (t.indexOf('units.add') >= 0) btUnitsParse_(t, out); });
  try { (c || CacheService.getScriptCache()).put('bt_units', JSON.stringify(out), 21600); } catch (e) {}
  return (BT_UNITS_ = out);
}
function btUnit_(id) {
  var u = btUnits_()[id]; if (u) return u;
  /* an id it does not know: read the files again, at most once in 10 minutes (a made-up id cannot make the server read them every time) */
  var c = null, fresh = true; try { c = CacheService.getScriptCache(); if (c.get('bt_units_fresh')) fresh = false; else c.put('bt_units_fresh', '1', 600); } catch (e) {}
  return fresh ? btUnits_(true)[id] || null : null;
}

/* everything he has finished or skipped for a reason the server saved: mastered lessons, pre-check "shown" skills, Level Check "known" skills */
function btFinished_(sid, cuRows) {
  var f = btMastered_(sid);
  try { (cuRows || cuRows_()).forEach(function (r) { if (String(r[0]) === sid) cuJson_(r[3], []).forEach(function (id) { f[id] = 1; }); }); } catch (e) {}
  try { Object.keys(pfLcPasses_(sid).known || {}).forEach(function (id) { f[id] = 1; }); } catch (e) {}
  return f;
}

/* ---------- paying (called from the two places the server saves a finished test) ---------- */
/* PathfinderLevel.js pfLevelCheckSave, inside its lock, after a NEW Level Pass was saved. answered = questions he answered (not blank). */
function btLevelPaid_(sid, subj, lvl, answered, of) {
  if (!btCents_('LEVEL_CHECK') || !(of > 0) || answered * 2 < of) return 0;
  var mast = btMastered_(sid), here = subj + Number(lvl);
  if (!Object.keys(mast).some(function (id) { return btLevelOf_(id) === here; })) return 0;   /* only a level where he has finished a lesson */
  return btPay_(sid, 'LEVEL_CHECK', here, (BT.SUBJ[subj] || subj) + ' Level ' + Number(lvl));
}
/* CoreChecks.js cuSave, inside its lock, after a unit check was saved. triesBefore = unit checks of this unit saved before this one. */
function btUnitPaid_(sid, unitId, triesBefore, total) {
  if (!btCents_('UNIT_CHECK') || triesBefore > 0 || !(total >= 2)) return 0;
  var u = btUnit_(unitId); if (!u) return 0;
  var f = btFinished_(sid); if (!u.skills.every(function (id) { return f[id]; })) return 0;
  return btPay_(sid, 'UNIT_CHECK', unitId, u.title);
}

/* ---------- what the page may offer ---------- */
function btMine(token) {
  var s = msSession_(token); if (!s || s.role !== 'kid' || !s.sid) throw new Error('This is for students only.');
  var sid = String(s.sid), amounts = { LEVEL_CHECK: btCents_('LEVEL_CHECK'), UNIT_CHECK: btCents_('UNIT_CHECK') }, paid = btPaid_(sid), offers = [];
  var out = { ok: true, on: BT.ON, amounts: amounts, paid: paid, offers: offers };
  if (!BT.ON || btYoung_(sid)) return out;
  var has = {}; paid.forEach(function (k) { has[k] = 1; });
  var mast = btMastered_(sid), lvls = {}; Object.keys(mast).forEach(function (id) { var l = btLevelOf_(id); if (l) lvls[l] = 1; });
  /* the Level Check of the level he is in now, once he has finished a lesson there */
  if (amounts.LEVEL_CHECK && typeof pfLcBank_ === 'function') {   /* the optional bonus check exists even while the gate is off (HoS 2026-12-02) */
    var pl = {}; try { pl = plPlacements_()[sid] || {}; } catch (e) {}
    var g = null; try { g = kmGradeOf_(sid); } catch (e) {}
    var appr = ''; try { appr = pfAppr_(sid); } catch (e) {}
    PF_LC.SUBJ.forEach(function (k) {
      var L = pl[k] && pl[k].level ? Number(pl[k].level) : (g != null && g >= 0 ? Math.min(9, g + 1) : 0);
      if (!L || has['LEVEL_CHECK:' + k + L] || !lvls[k + L]) return;
      try { if (pfLcBank_(k, L, appr) && !pfLcHas_(sid, k, L)) offers.push({ kind: 'LEVEL_CHECK', subject: k, level: L, cents: amounts.LEVEL_CHECK }); } catch (e) {}
    });
  }
  /* a unit check: every lesson of the unit finished, its check never taken */
  if (amounts.UNIT_CHECK && typeof cuRows_ === 'function' && (typeof cuOn_ !== 'function' || cuOn_(sid))) {
    var rows = []; try { rows = cuRows_(); } catch (e) {}
    var took = {}; rows.forEach(function (r) { if (String(r[0]) === sid && (Number(r[8]) > 0 || Number(r[4]))) took[String(r[1])] = 1; });
    var f = btFinished_(sid, rows), U = btUnits_();
    Object.keys(U).sort().forEach(function (id) { if (took[id] || has['UNIT_CHECK:' + id]) return;
      if (U[id].skills.every(function (x) { return f[x]; })) offers.push({ kind: 'UNIT_CHECK', unit: id, cents: amounts.UNIT_CHECK }); });
  }
  return out;
}
