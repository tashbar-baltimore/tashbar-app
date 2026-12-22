/* REPORT CARDS (HoS 2026-12-01: "click report cards, and then just click ... report cards are constantly daily being updated, so everything's
   in real time ... if the kid does very well the 3 days before report card season, it wouldn't be reflected in the last 3 days, be reflected over
   the whole last many months ... say it's being graded from this month to that month, and what the basis is ... a real data-based report card,
   and an analysis also of the work patterns and of grading the things that matter." Main need now: a boy moving to another school; later,
   reports for parents).
   rcCard(token, sid, from, to): one boy, any period (default: the school year so far). Built fresh from the data every time it is opened:
   - Attendance and lateness from the teachers' daily sign-off (present, late, absent; on time, work and middos goals).
   - Per subject: his level now and against his grade, steps mastered in the period, and his SCORE: the average of his WEEKLY accuracy, every
     week with work counting the same, so a few strong or weak days cannot swing it. Check questions (the questions that decide mastery) are
     shown on their own. A subject with too little data says so instead of a grade.
   - Work patterns: days he worked out of school days, minutes on an active day, steady weeks, first-try rate, hints, trying again after a
     miss, rushing (fast wrong answers), and how the second half of the period compares with the first.
   - The notes his rebbe and teachers wrote to him (praise, goals, star of the week, Torah moments) in the period.
   - The basis: the dates, how many weeks, answers and sign-offs it rests on, and how every grade was worked out.
   Read only: nothing is saved, nothing pays money. Staff only, and only for a boy the staff member may see (tlGuard_). */
var RC = { MIN_WEEKS: 4, MIN_ANSWERS: 60, WEEK_MIN: 5, FAST_SECS: 2, MAX_SECS: 180 };
function rcYmd_(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '')); return m ? m[0] : ''; }
function rcYearStart_(today) { var y = Number(today.slice(0, 4)), mo = Number(today.slice(5, 7)); return (mo >= 8 ? y : y - 1) + '-09-01'; }
function rcDay_(d) { return Utilities.formatDate(d, 'America/New_York', 'yyyy-MM-dd'); }
function rcSubj_(id) { var p = String(id || '').split('.'); if (p[0] === 'LK' && p[1]) return 'K:' + p[1]; return sgSubjOf_(id); }
function rcWeek_(ymd) { var p = ymd.split('-'), d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); d.setUTCDate(d.getUTCDate() - d.getUTCDay()); return d.toISOString().slice(0, 10); }   /* weeks start on Sunday */
/* a lesson's name in plain words (never a code on a staff screen); '' when there is no name */
function rcName_(id, names) { var n = names && names[id] && names[id][0]; if (n) return n;
  try { if (!rcName_.k) rcName_.k = (sgpKodeshLessons_() || {}).names || {}; if (rcName_.k[id]) return rcName_.k[id]; } catch (e) {}   /* read the Kodesh names once */
  try { if (typeof CI_INDEX !== 'undefined' && CI_INDEX.sk && CI_INDEX.sk[id]) return CI_INDEX.sk[id][0]; } catch (e) {}
  return ''; }
function rcMark_(pct) { return pct >= 90 ? 'Excellent' : pct >= 80 ? 'Very good' : pct >= 70 ? 'Good' : pct >= 60 ? 'Developing' : 'Needs support'; }
function rcCard(token, sid, from, to) {
  tlGuard_(token, sid); sgStaff_(token); sid = String(sid || '');
  var r = msRoster_().filter(function (x) { return x.id === sid; })[0]; if (!r) throw new Error('That student is not on the list.');
  var today = sgToday_(); to = rcYmd_(to) || today; if (to > today) to = today; from = rcYmd_(from) || rcYearStart_(today);
  if (from > to) throw new Error('The start date must be before the end date.');
  var grade = ''; msRows_('roster').some(function (x) { if (String(x[0]) === sid) { grade = slGradeOf_(x[8]); return true; } return false; });
  /* every school day in the period (Sunday to Friday) */
  var days = 0, wk = {}; for (var d = new Date(from + 'T12:00:00Z'); rcDay_(d) <= to && days < 800; d.setUTCDate(d.getUTCDate() + 1)) { var y = d.toISOString().slice(0, 10); if (d.getUTCDay() !== 6) { days++; wk[rcWeek_(y)] = 1; } }
  var weeks = Object.keys(wk).length;
  /* his answers in the period */
  var S = {}, act = {}, W = {}, all = { n: 0, ok: 0, first: 0, hints: 0, secs: 0, fastWrong: 0, retry: 0, retryOk: 0 }, lastMiss = {}, half = {}, mid = rcDay_(new Date((new Date(from + 'T12:00:00Z').getTime() + new Date(to + 'T12:00:00Z').getTime()) / 2));
  msRows_('evidence').forEach(function (e) {
    if (String(e[1]) !== sid) return; var at = e[0] instanceof Date ? e[0] : new Date(e[0]); if (isNaN(at)) return; var day = rcDay_(at); if (day < from || day > to) return;
    var sk = String(e[2] || ''), k = rcSubj_(sk), ok = Number(e[5]) === 1, first = Number(e[6]) === 1, secs = Math.min(RC.MAX_SECS, Math.max(0, Number(e[9]) || 0)), w = rcWeek_(day);
    var s = S[k] = S[k] || { n: 0, ok: 0, cn: 0, cok: 0, weeks: {} }, sw = s.weeks[w] = s.weeks[w] || { n: 0, ok: 0 };
    s.n++; sw.n++; if (ok) { s.ok++; sw.ok++; } if (String(e[3]) === 'check') { s.cn++; if (ok) s.cok++; }
    all.n++; if (ok) all.ok++; if (ok && first) all.first++; if (Number(e[8]) > 0) all.hints++; all.secs += secs; if (!ok && secs > 0 && secs < RC.FAST_SECS) all.fastWrong++;
    if (lastMiss[sk]) { all.retry++; if (ok) all.retryOk++; } lastMiss[sk] = !ok;
    act[day] = 1; (W[w] = W[w] || { n: 0, ok: 0 }).n++; if (ok) W[w].ok++;
    var hk = day <= mid ? 'a' : 'b', h = half[hk] = half[hk] || { n: 0, ok: 0 }; h.n++; if (ok) h.ok++;
  });
  /* weekly average: every week with enough work counts the same */
  function weekly(ws) { var L = Object.keys(ws).filter(function (w) { return ws[w].n >= RC.WEEK_MIN; }).map(function (w) { return ws[w].ok / ws[w].n; }); return { weeks: L.length, pct: L.length ? Math.round(100 * L.reduce(function (a, b) { return a + b; }, 0) / L.length) : null }; }
  /* mastered in the period, and his level now */
  var st = {}; msRows_('state').some(function (x) { if (String(x[0]) === sid) { try { st = JSON.parse(x[1]); } catch (e) {} return true; } return false; });
  var sk = st.skills || {}, M = {}, t0 = new Date(from + 'T00:00:00').getTime(), t1 = new Date(to + 'T23:59:59').getTime() + 18e6;
  Object.keys(sk).forEach(function (id) { var x = sk[id]; if (x && x.m && Number(x.at) >= t0 && Number(x.at) <= t1) { var k = rcSubj_(id); (M[k] = M[k] || []).push(id); } });
  var cells = {}; try { cells = sgRow_(r, sgCtxFor_(sid)).cells || {}; } catch (e) {}
  var K = {}; try { K = (typeof sgKodeshFor_ === 'function' && typeof sgpKodeshLessons_ === 'function') ? sgKodeshFor_(sid, sk, sgpKodeshLessons_(), (typeof libKpAll_ === 'function' ? libKpAll_() : {})) : {}; } catch (e) {}
  var names = {}; try { names = sgNames_(); } catch (e) {}
  var TRK = { KRI: 'Kriyah', CHU: 'Chumash', RAS: 'Rashi', MSH: 'Mishnayos', GEM: 'Gemara' };
  var gNum = grade === 'K' ? 0 : grade === '' ? null : Number(grade);
  var subjects = SG_SUBJ.map(function (x) { return [x[0], x[1].replace('Limudei Kodesh · ', '')]; }).concat(Object.keys(TRK).map(function (t) { return ['K:' + t, TRK[t]]; }));
  var out = subjects.map(function (x) {
    var k = x[0], s = S[k] || { n: 0, ok: 0, cn: 0, cok: 0, weeks: {} }, c = /^K:/.test(k) ? (K[k.slice(2)] || {}) : (cells[k] || {}), wv = weekly(s.weeks), m = M[k] || [];
    if (!s.n && !c.level && !m.length) return null;
    var enough = wv.weeks >= RC.MIN_WEEKS && s.n >= RC.MIN_ANSWERS, exp = gNum == null || /^K:/.test(k) ? null : gNum + 1, vs = exp != null && c.level ? c.level - exp : null;
    return { k: k, name: x[1], level: c.level || 0, vsGrade: vs, now: c.now ? rcName_(c.now, names) : '', mastered: m.length,
      answers: s.n, pct: wv.pct, weeks: wv.weeks, checkPct: s.cn ? Math.round(100 * s.cok / s.cn) : null, checks: s.cn,
      mark: enough && wv.pct != null ? rcMark_(wv.pct) : '', early: !enough };
  }).filter(Boolean);
  /* attendance and the daily goals (the teachers' sign-off) */
  var att = null;
  try { if (typeof cnLatest_ === 'function') { var L = cnLatest_(from, to), a = { sessions: 0, P: 0, L: 0, A: 0, ot: 0, wk: 0, md: 0, goals: 0 };
    Object.keys(L).forEach(function (k) { var x = L[k]; if (x.sid !== sid) return; a.sessions++; a[x.att] = (a[x.att] || 0) + 1; if (x.att !== 'A') { a.goals++; a.ot += x.ot; a.wk += x.wk; a.md += x.md; } });
    if (a.sessions) att = { sessions: a.sessions, present: a.P || 0, late: a.L || 0, absent: a.A || 0, attendPct: Math.round(100 * ((a.P || 0) + (a.L || 0)) / a.sessions), onTimePct: (a.P || 0) + (a.L || 0) ? Math.round(100 * (a.P || 0) / ((a.P || 0) + (a.L || 0))) : null,
      goals: a.goals ? { onTime: Math.round(100 * a.ot / a.goals) / 100, work: Math.round(100 * a.wk / a.goals) / 100, middos: Math.round(100 * a.md / a.goals) / 100 } : null }; } } catch (e) {}
  /* work patterns */
  var activeDays = Object.keys(act).length, weekKeys = Object.keys(W), steady = weekKeys.filter(function (w) { return W[w].n >= RC.WEEK_MIN; }).length, ha = half.a, hb = half.b;
  var trend = ha && hb && ha.n >= 20 && hb.n >= 20 ? Math.round(100 * hb.ok / hb.n) - Math.round(100 * ha.ok / ha.n) : null;
  var patterns = { schoolDays: days, activeDays: activeDays, weeks: weeks, steadyWeeks: steady, minutesPerDay: activeDays ? Math.round(all.secs / 60 / activeDays) : 0,
    firstTryPct: all.n ? Math.round(100 * all.first / all.n) : null, hintPct: all.n ? Math.round(100 * all.hints / all.n) : null,
    retryOkPct: all.retry >= 10 ? Math.round(100 * all.retryOk / all.retry) : null, rushPct: all.n ? Math.round(100 * all.fastWrong / all.n) : null, trend: trend,
    overallPct: weekly(W).pct, answers: all.n };
  /* the notes he was shown */
  var notes = []; try { notes = sgdNotes_().filter(function (n) { return n.sid === sid && n.toBoy && n.at >= t0 && n.at <= t1 && /^(praise|goal|star|torah)$/.test(n.kind); }).slice(-8).map(function (n) { return { kind: n.kind, text: n.text, by: n.by, at: n.at }; }); } catch (e) {}
  return { sid: sid, name: r.name, grade: grade, from: from, to: to, made: Date.now(), subjects: out, attendance: att, patterns: patterns, notes: notes,
    basis: { weeks: weeks, schoolDays: days, answers: all.n, sessions: att ? att.sessions : 0, early: weeks < RC.MIN_WEEKS || all.n < RC.MIN_ANSWERS,
      rule: 'Each subject’s score is the average of his weekly scores: every week with at least ' + RC.WEEK_MIN + ' answers counts the same, so a few strong or weak days cannot change it much. A grade is given once a subject has at least ' + RC.MIN_WEEKS + ' such weeks and ' + RC.MIN_ANSWERS + ' answers. Excellent 90% and up, Very good 80%, Good 70%, Developing 60%, Needs support below 60%. Check questions are the ones that decide when a lesson is mastered. Level against grade compares his level with the level for his grade.' } };
}
