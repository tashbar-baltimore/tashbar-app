// summary of window.__ap: each event -> real sound starts within 60 ms, and the loudness before / after
module.exports = (P) => { const lv = P.lvl, at = (t0, t1) => { const xs = lv.filter((x) => x[0] >= t0 && x[0] < t1); return xs.length ? { rms: Math.max(...xs.map((x) => x[1])), pk: Math.max(...xs.map((x) => x[2])) } : null; };
  const rows = P.ev.map((e) => { const s = P.starts.filter((x) => !x.loop && x.t >= e.t - 5 && x.t <= e.t + 60); const b = at(e.t - 400, e.t - 20), a = at(e.t, e.t + 400);
    return { e: e.e, talk: e.talk, files: s.map((x) => x.f), before: b && b.rms, after: a && a.rms, pkAfter: a && a.pk, lift: b && a && b.rms > 0 ? +(a.rms / b.rms).toFixed(2) : null }; });
  const by = {}; rows.forEach((r) => { const k = r.e; by[k] = by[k] || { n: 0, silent: 0, lifts: [], pk: [] }; by[k].n++; if (!r.files.length) by[k].silent++; if (r.lift != null) by[k].lifts.push(r.lift); if (r.pkAfter != null) by[k].pk.push(r.pkAfter); });
  Object.values(by).forEach((v) => { v.lifts.sort((a, b) => a - b); v.liftMed = v.lifts[v.lifts.length >> 1]; v.liftMin = v.lifts[0]; v.pkMed = v.pk.sort((a, b) => a - b)[v.pk.length >> 1]; delete v.lifts; delete v.pk; });
  const loops = P.starts.filter((x) => x.loop).map((x) => x.f), states = [...new Set(lv.map((x) => x[3]))], firstStart = P.starts[0] && Math.round(P.starts[0].t);
  const quiet = lv.filter((x) => x[1] < 0.002).length, rmsMed = lv.map((x) => x[1]).sort((a, b) => a - b)[lv.length >> 1];
  return { dests: P.dests, fails: P.fails.slice(0, 8), loops, states, samples: lv.length, rmsMed, quietShare: lv.length ? +(quiet / lv.length).toFixed(2) : null, events: by, silentRows: rows.filter((r) => !r.files.length).slice(0, 12), starts: P.starts.length }; };
