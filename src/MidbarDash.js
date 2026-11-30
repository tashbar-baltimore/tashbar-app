/* MIDBAR DASH, the rebbe's view (HoS 2026-11-30; docs/games/midbar-dash.md). The game itself is web/games/midbar-dash/ (opened by src/MidbarDash.html).
   - dashClass(token): staff only. Every boy the staff member may see (TEST- boys left out): his world, level and stars (the summary the game saves),
     his Midbar Dash progress (st.dash.it: per sound [strength, due, last right day, misses, met]) and whether Calm run (Focus Mode) is turned on for him.
   - dashSetFocus(token, sid, on): staff only, a boy he may see. Turns Calm run on or off for that boy. The switch lives on the server (script property
     MD_FOCUS) and msSave copies it into the boy's state every time (state.dashFocus), so his own saves never undo it.
   No money on this screen and no amounts here. */
var MD_FOCUS_KEY_ = 'MD_FOCUS';
function mdFocusAll_() { try { var v = PropertiesService.getScriptProperties().getProperty(MD_FOCUS_KEY_); var o = v ? JSON.parse(v) : {}; return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
function mdFocusOf_(sid) { return !!mdFocusAll_()[String(sid || '')]; }
function mdStaff_(token) { var s = msSession_(token); if (!s || s.role !== 'staff') throw new Error('Staff only.'); return s; }
function dashClass(token) {
  mdStaff_(token);
  var boys = msRoster_().filter(function (r) { return !msIsTest_(r.id); }), see = {}; boys.forEach(function (b) { see[b.id] = 1; });
  var F = mdFocusAll_(), by = {};
  msRows_('state').forEach(function (r) { var sid = String(r[0]); if (!see[sid] || by[sid]) return; var st = {}; try { st = JSON.parse(r[1]) || {}; } catch (e) { return; }
    var d = st.dash; if (!d || typeof d !== 'object') return;
    var sum = d.sum && typeof d.sum === 'object' ? { w: String(d.sum.w || '').slice(0, 40), lv: String(d.sum.lv || '').slice(0, 40), stars: Math.max(0, Math.min(3, +d.sum.stars || 0)) } : null;
    by[sid] = { sum: sum, it: d.it && typeof d.it === 'object' ? d.it : {}, cur: String(d.cur || '').slice(0, 12), self: d.fm ? 1 : 0 }; });
  return { ok: true, all: boys.length, boys: boys.map(function (b) { var x = by[b.id] || null; return { id: b.id, name: b.name, started: !!x, sum: x ? x.sum : null, it: x ? x.it : {}, cur: x ? x.cur : '', self: x ? x.self : 0, focus: !!F[b.id] }; }) };
}
function dashSetFocus(token, sid, on) {
  var sess = mdStaff_(token); sid = String(sid || ''); tlGuard_(token, sid);
  if (!msCanSee_(sess, sid) || !msRoster_().some(function (r) { return r.id === sid; })) throw new Error('Not allowed.');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var F = mdFocusAll_(); if (on) F[sid] = 1; else delete F[sid];
    PropertiesService.getScriptProperties().setProperty(MD_FOCUS_KEY_, JSON.stringify(F));
    /* his saved state shows it at once (his next sign-in or game open), before his next save */
    var sh = msTab_('state'), i = msStateIdx_(sh, sid);
    if (i >= 0) { var cell = sh.getRange(i + 2, 2), st = {}; try { st = JSON.parse(cell.getValue()) || {}; } catch (e) { st = null; } if (st) { st.dashFocus = !!on; cell.setValue(JSON.stringify(st)); } }
    return { ok: true, focus: !!on };
  } finally { lock.releaseLock(); }
}
