/* MIDBAR DASH, the rebbe's view (HoS 2026-11-30; docs/games/midbar-dash.md). The game itself is web/games/midbar-dash/ (opened by src/MidbarDash.html).
   - dashClass(token): staff only. Every boy the staff member may see (TEST- boys left out): his world, level and stars (the summary the game saves),
     his Midbar Dash progress (the game's compact save, read in the rebbe's view by learn.js; older saves: st.dash.it per sound [strength, due, last right day, misses, met]) and whether Calm run (Focus Mode) is turned on for him.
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
    /* his saved progress as the game keeps it (compact since 2026-12-01: z/r/zb strings and level flags; older saves: it); the rebbe's view reads it with the game's own learn.js */
    var pr = { v: 1, it: d.it && typeof d.it === 'object' ? d.it : {}, z: String(d.z || '').slice(0, 4000), r: String(d.r || '').slice(0, 4000), zb: +d.zb || 0, fd: +d.fd || 0, lv: d.lv && typeof d.lv === 'object' ? d.lv : {} };
    by[sid] = { sum: sum, it: pr.it, p: pr, cur: String(d.cur || '').slice(0, 12), self: d.fm ? 1 : 0 }; });
  return { ok: true, all: boys.length, boys: boys.map(function (b) { var x = by[b.id] || null; return { id: b.id, name: b.name, started: !!x, sum: x ? x.sum : null, it: x ? x.it : {}, p: x ? x.p : null, cur: x ? x.cur : '', self: x ? x.self : 0, focus: !!F[b.id] }; }) };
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
/* a rebbe may put Midbar Dash on a boy's day only once a real boy can play it: World 1's recordings are in (the same as TL_DASH_CLIPS.W1 in
   src/MidbarDash.html; tests/lib/midbardash.js checks they match) (audit 2026-12-01) */
var MD_DAY_READY = false;
function mdDayReady_() { return MD_DAY_READY; }
