/* Sky Command proof 9b: real-key landing tests that must be REFUSED, for valley-play.js and relief-play.js (keys and number pad only).
   BADLINE ('line'): out to a point 170 m before the runway on a line parallel to it, OFF metres beside the middle line, then along that line,
     slow (Slower held) and pointing the runway's way, past the far end. Only the side offset b is wrong: the game must not land him.
   BADCROSS ('cross'): out to the side, then straight across the runway's middle line 60 m before it (where a landing could start: Relief from 36 m, Valley from 40 m), slow. Only the heading is wrong: no landing.
   Each returns where to steer, and keeps a record: rec = { mode, ph, n (frames inside the landing zone), slowN (of those, slow enough to land: Relief 19, Valley its landV), vMax, minB, maxB, minDh (line) / off90 (cross), landed, cards, done }.
   After done, the driver lands as usual (he comes round), so the record also shows he still lands after. */
module.exports = function offStep(s, R, e, mode, rec, OFF, reach = 95, back = 190) {   /* back: how far before the runway the parallel run starts */   /* reach: how far out to the side the cross starts (the valley walls are 66-82 m from the middle) */
  const ux = R.dx * e, uz = R.dz * e, ax = s.x - R.cx, az = s.z - R.cz, a = ax * ux + az * uz, b = -ax * uz + az * ux;
  const pt = (pa, pb) => [R.cx + pa * ux - pb * uz, R.cz + pa * uz + pb * ux], near = (p, r) => Math.hypot(p[0] - s.x, p[1] - s.z) < r;
  const hd = Math.atan2(ux, -uz), dh = Math.abs(Math.atan2(Math.sin(s.h - hd), Math.cos(s.h - hd)));
  if (mode === 'line') {
    if (!rec.ph) { const p = pt(-back, OFF); if (near(p, 24)) rec.ph = 1; return { t: p, slow: false, zone: false }; }   /* proof 9c: full speed on the way out (Slower now stays on along the way in, and a slow pass down the lane there is a fair landing), slow only on his off-centre line */
    const zone = a > -140 && a < -12; if (zone) { rec.n++; rec.vMax = Math.max(rec.vMax || 0, s.v); rec.slowN = (rec.slowN || 0) + (s.v <= (s.landV || 19) ? 1 : 0); rec.minB = Math.min(rec.minB, Math.abs(b)); rec.maxB = Math.max(rec.maxB, Math.abs(b)); rec.minDh = Math.min(rec.minDh, dh); }
    if (a > 30) { rec.done = true; return null; }
    return { t: pt(a + 45, OFF), slow: true, zone };
  }
  if (mode === 'cross') {
    const side = rec.side || (rec.side = b >= 0 ? 1 : -1);
    if (!rec.ph) { const p = pt(-60, side * reach); if (near(p, 22)) rec.ph = 1; return { t: p, slow: Math.abs(b) > 22, zone: false }; }   /* proof 9c: slow only out beside the lane (slow down the lane is a fair landing) */
    const zone = Math.abs(b) < 30; if (zone && Math.abs(b) < rec.minB) { rec.vAtCross = s.v; rec.dhAtCross = +dh.toFixed(2); }   /* his speed and heading where he crosses the middle line */
    if (zone) { rec.n++; rec.vMax = Math.max(rec.vMax || 0, s.v); rec.slowN = (rec.slowN || 0) + (s.v <= (s.landV || 19) ? 1 : 0); rec.minB = Math.min(rec.minB, Math.abs(b)); rec.off90 = Math.min(rec.off90 == null ? 9 : rec.off90, Math.abs(Math.PI / 2 - dh)); }   /* how square he crosses: 0 = straight across */
    if (-side * b > reach - 5) { rec.done = true; return null; }
    return { t: pt(-60, -side * (reach + 45)), slow: true, zone };
  }
  return null;
};
module.exports.rec = (mode) => ({ mode, ph: 0, n: 0, minB: 1e9, maxB: 0, minDh: 1e9, landed: false, cards: [], done: false });
