/* Builds the Natural Earth part of src/MapData.html (row G-E6, docs/games/designs/G-E6.md "Map data list").
   Natural Earth (naturalearthdata.com) is in the public domain. Download the GeoJSON files first (from the
   nvkelso/natural-earth-vector repository, folder geojson):
     ne_110m_admin_0_countries, ne_110m_geography_marine_polys, ne_50m_admin_1_states_provinces_lakes
   then:  node tools/mapdata-ne.js <folder with the .geojson files>
   It rewrites the block between the NE-START and NE-END marks in src/MapData.html: window.TLMAPDATA.world, every
   outline simplified and rounded to 0.01 degree, as [lat, lon] points (the same order as the hand-drawn outlines). */
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
if (!dir) { console.error('usage: node tools/mapdata-ne.js <folder with the Natural Earth .geojson files>'); process.exit(1); }
const J = f => JSON.parse(fs.readFileSync(path.join(dir, f + '.geojson'), 'utf8')).features;
const polys = g => !g ? [] : g.type === 'Polygon' ? [g.coordinates[0]] : g.type === 'MultiPolygon' ? g.coordinates.map(p => p[0]) : [];
const area = r => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return Math.abs(a / 2); };
function dp(pts, tol) {   /* Douglas-Peucker on [lon, lat] points */
  if (pts.length < 4) return pts.slice();
  const keep = new Array(pts.length).fill(false); keep[0] = keep[pts.length - 1] = true; const st = [[0, pts.length - 1]];
  while (st.length) { const [a, b] = st.pop(); let mx = 0, at = -1; const [x1, y1] = pts[a], [x2, y2] = pts[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1e-9;
    for (let i = a + 1; i < b; i++) { const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / L; if (d > mx) { mx = d; at = i; } }
    if (mx > tol && at > 0) { keep[at] = true; st.push([a, at], [at, b]); } }
  return pts.filter((p, i) => keep[i]);
}
function clipLon(r, lon, keepEast) {   /* Sutherland-Hodgman against the line lon = const (to cut Russia at the Urals) */
  const inside = p => keepEast ? p[0] >= lon : p[0] < lon, out = [];
  for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length];
    if (inside(p)) out.push(p);
    if (inside(p) !== inside(q)) { const t = (lon - p[0]) / (q[0] - p[0]); out.push([lon, p[1] + t * (q[1] - p[1])]); } }
  return out;
}
const R2 = x => Math.round(x * 100) / 100;
function shape(rings, tol, minArea) {   /* -> [[ [lat, lon], ... ], ...] */
  return rings.filter(r => area(r) >= minArea).map(r => { let o = r.slice(); if (o.length > 1 && o[0][0] === o[o.length - 1][0] && o[0][1] === o[o.length - 1][1]) o.pop();   /* a closed ring: cut it at the point farthest from its start */
    let far = 0, fd = -1; o.forEach((p, i) => { const d = Math.hypot(p[0] - o[0][0], p[1] - o[0][1]); if (d > fd) { fd = d; far = i; } });
    const s = dp(o.slice(0, far + 1), tol).concat(dp(o.slice(far).concat([o[0]]), tol).slice(1, -1)); return s.map(p => [R2(p[1]), R2(p[0])]); })
    .filter(r => r.length >= 3);
}
const out = {};
const add = (id, k, n, rings, tol, minArea) => { const ps = shape(rings, tol, minArea); if (!ps.length) throw new Error('no outline for ' + id); out[id] = { k, n, src: 'ne', ps }; };

/* countries the rungs name (design section 6), by their GM_PLACES ids in src/GameMaps.js */
const C = J('ne_110m_admin_0_countries'), byName = n => { const f = C.find(x => x.properties.ADMIN === n); if (!f) throw new Error('no country ' + n); return polys(f.geometry); };
const COUNTRIES = { britain: ['United Kingdom', 'Great Britain'], belgium: ['Belgium', 'Belgium'], australia: ['Australia', 'Australia'], canada: ['Canada', 'Canada'],
  spain: ['Spain', 'Spain'], portugal: ['Portugal', 'Portugal'], france: ['France', 'France'], germany: ['Germany', 'Germany'], poland: ['Poland', 'Poland'],
  lithuania: ['Lithuania', 'Lithuania'], italy: ['Italy', 'Italy'], greece: ['Greece', 'Greece'], egypt: ['Egypt', 'Mitzrayim (Egypt)'], lebanon: ['Lebanon', 'Lebanon'],
  syria: ['Syria', 'Syria'], jordan: ['Jordan', 'Jordan'], russia: ['Russia', 'Russia'], japan: ['Japan', 'Japan'], america: ['United States of America', 'the United States'],
  turkey: ['Turkey', 'Turkey'], brazil: ['Brazil', 'Brazil'], iraq: ['Iraq', 'Iraq'], iran: ['Iran', 'Iran'] };
Object.keys(COUNTRIES).forEach(id => { let rings = byName(COUNTRIES[id][0]);
  if (id === 'britain') rings = [rings.slice().sort((a, b) => area(b) - area(a))[0]];   /* the island of Great Britain (England is its south) */
  if (id === 'france') rings = rings.filter(r => r.every(p => p[1] > 35));   /* France in Europe, not French Guiana */
  const big = /^(canada|russia|america|brazil|australia)$/.test(id);   /* big countries: coarser, small islands left out */
  add(id, 'country', COUNTRIES[id][1], rings, big ? 0.25 : 0.08, big ? 1 : 0.02); });

/* the 7 continents: every country of each, Russia cut at the Ural Mountains (60 degrees east) */
const CONT = { na: ['North America', 'North America'], sa: ['South America', 'South America'], eu: ['Europe', 'Europe'], af: ['Africa', 'Africa'], as: ['Asia', 'Asia'], au: ['Oceania', 'Australia'], an: ['Antarctica', 'Antarctica'] };
Object.keys(CONT).forEach(id => { let rings = [];
  C.forEach(f => { const p = f.properties; let rs = polys(f.geometry);
    if (p.ADMIN === 'Russia') { rs = rs.map(r => id === 'eu' ? clipLon(r, 60, false) : id === 'as' ? clipLon(r, 60, true) : []).filter(r => r.length >= 3); if (id === 'eu' || id === 'as') rings = rings.concat(rs); return; }
    if (p.CONTINENT === CONT[id][0]) rings = rings.concat(rs); });
  if (id === 'au') rings = rings.filter(r => area(r) > 50);   /* Australia itself (and New Guinea), not every Pacific island */
  add(id, 'continent', CONT[id][1], rings, 0.6, 4); });

/* the 5 oceans */
const M = J('ne_110m_geography_marine_polys').filter(f => f.properties.featurecla === 'ocean'), ocean = re => M.filter(f => re.test(f.properties.name)).reduce((a, f) => a.concat(polys(f.geometry)), []);
add('pacific', 'ocean', 'the Pacific Ocean', ocean(/pacific/i), 0.6, 5); add('atlantic', 'ocean', 'the Atlantic Ocean', ocean(/atlantic/i), 0.6, 5);
add('indian', 'ocean', 'the Indian Ocean', ocean(/indian/i), 0.6, 5); add('arctic', 'ocean', 'the Arctic Ocean', ocean(/arctic/i), 0.6, 5); add('southern', 'ocean', 'the Southern Ocean', ocean(/southern/i), 0.6, 5);

/* the 50 states */
const S = J('ne_50m_admin_1_states_provinces_lakes').filter(f => f.properties.admin === 'United States of America' && f.properties.type_en === 'State');
S.forEach(f => { const n = f.properties.name, id = n.toLowerCase().replace(/[^a-z]/g, ''); add(id, 'state', n, polys(f.geometry), /^(Alaska|Texas|California|Montana)$/.test(n) ? 0.12 : 0.03, n === 'Alaska' ? 0.5 : 0.004); });
if (S.length !== 50) throw new Error('want 50 states, got ' + S.length);

/* checks: a known point sits inside the right outline, and outside a neighbour (so the outlines are not swapped or cut wrong) */
const inRing = (r, q) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [yi, xi] = r[i], [yj, xj] = r[j]; if ((yi > q[0]) !== (yj > q[0]) && q[1] < (xj - xi) * (q[0] - yi) / (yj - yi) + xi) c = !c; } return c; };
const inside = (id, q) => out[id].ps.some(r => inRing(r, q));
[['maryland', [39.29, -76.61]], ['maryland', [39.41, -77.41]], ['pennsylvania', [39.95, -75.17]], ['massachusetts', [42.26, -71.8]], ['virginia', [37.54, -77.44]],
 ['florida', [28.54, -81.38]], ['texas', [31, -99]], ['arizona', [33.45, -112.07]], ['california', [36.5, -119.5]], ['newyork', [42.65, -73.75]], ['hawaii', [19.6, -155.5]],
 ['britain', [51.51, -0.13]], ['belgium', [50.6, 4.5]], ['australia', [-25, 134]], ['canada', [50, -100]], ['spain', [40.42, -3.7]], ['portugal', [39.5, -8]],
 ['france', [48.86, 2.35]], ['germany', [52.52, 13.4]], ['poland', [50.06, 19.94]], ['lithuania', [54.69, 25.28]], ['italy', [41.9, 12.5]], ['greece', [37.98, 23.73]],
 ['egypt', [30.04, 31.24]], ['lebanon', [33.85, 35.9]], ['syria', [33.51, 36.29]], ['jordan', [31.95, 35.93]], ['russia', [55.76, 37.62]], ['japan', [36.2, 138.25]],
 ['america', [39.29, -76.61]], ['turkey', [39.93, 32.86]], ['brazil', [-10, -50]], ['iraq', [33.31, 44.36]], ['iran', [35.69, 51.39]],
 ['na', [39.29, -76.61]], ['sa', [-15.8, -47.9]], ['eu', [48.86, 2.35]], ['eu', [55.76, 37.62]], ['af', [0, 25]], ['as', [55, 100]], ['as', [36.2, 138.25]], ['au', [-25, 134]], ['an', [-80, 0]],
 ['atlantic', [30, -40]], ['atlantic', [-20, -15]], ['pacific', [0, -150]], ['pacific', [30, 170]], ['indian', [-15, 75]], ['arctic', [85, 0]], ['southern', [-62, 60]]]
  .forEach(([id, q]) => { if (!inside(id, q)) throw new Error(q + ' must be inside ' + id); });
[['maryland', [39.95, -75.17]], ['eu', [55, 100]], ['as', [48.86, 2.35]], ['spain', [39.5, -8]], ['lebanon', [33.51, 36.29]], ['atlantic', [0, -150]], ['na', [-15.8, -47.9]]]
  .forEach(([id, q]) => { if (inside(id, q)) throw new Error(q + ' must not be inside ' + id); });

const body = '  window.TLMAPDATA.world = ' + JSON.stringify(out).replace(/\},"/g, '},\n    "') + ';';
if (/\/\//.test(body)) throw new Error('a double slash in the data (HtmlService rule)');
const f = path.join(__dirname, '..', 'src', 'MapData.html'), s = fs.readFileSync(f, 'utf8'), a = s.indexOf('/* NE-START'), b = s.indexOf('/* NE-END */');
if (a < 0 || b < a) throw new Error('src/MapData.html has no NE-START / NE-END marks');
const line = s.indexOf('\n', s.indexOf('*/', a)) + 1;
fs.writeFileSync(f, s.slice(0, line) + body + '\n  ' + s.slice(b));
console.log(Object.keys(out).length + ' outlines, ' + body.length + ' bytes');
