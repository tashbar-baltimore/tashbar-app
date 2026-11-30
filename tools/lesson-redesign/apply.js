/* New Lessons helper (HoS 2026-11-27, docs/lesson-redesign/DESIGN.md).
   node tools/lesson-redesign/apply.js NEW.js
   NEW.js exports { 'ID': { file:'src/CoreDataC451.html', hook, learn, play, done, today? } }.
   For each id it finds the lesson inside the file's BITE / ONE_BITE data, keeps its own fields (band, pic, today, why, bridge, watch, oops, board ...),
   drops do, your and ready, adds the new fields, and writes the lesson back in place (one readable block). Data only: nothing is run but the
   lesson's own object text. Run node tests/run.js afterwards (the quality gate checks the new rules). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const NEW = require(path.resolve(process.argv[2]));
const ORDER = ['band', 'pic', 'today', 'why', 'bridge', 'bridgeName', 'hook', 'learn', 'play', 'done', 'watch', 'oops', 'ways', 'board'];
const DROP = ['do', 'your', 'ready'];

function close(s, i) { /* index of the brace that closes the one at s[i] (strings and comments skipped) */
  let d = 0;
  for (let k = i; k < s.length; k++) { const c = s[k];
    if (c === '"' || c === "'" || c === '`') { for (k++; k < s.length && s[k] !== c; k++) if (s[k] === '\\') k++; continue; }
    if (c === '/' && s[k + 1] === '*') { k = s.indexOf('*/', k + 2) + 1; continue; }
    if (c === '{' || c === '[') d++; else if (c === '}' || c === ']') { d--; if (!d) return k; } }
  return -1; }
const q = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
const key = k => /^[A-Za-z_$][\w$]*$/.test(k) ? k : q(k);
function ser(v) { /* compact one-line JS */
  if (Array.isArray(v)) return '[' + v.map(ser).join(', ') + ']';
  if (v && typeof v === 'object') return '{ ' + Object.keys(v).filter(k => v[k] !== undefined).map(k => key(k) + ': ' + ser(v[k])).join(', ') + ' }';
  if (typeof v === 'string') return q(v);
  return JSON.stringify(v); }
function block(id, b, ind) { const I = ind + '  ', keys = ORDER.filter(k => k in b).concat(Object.keys(b).filter(k => ORDER.indexOf(k) < 0));
  return q(id) + ':{\n' + keys.map(k => { const v = b[k];
    if ((k === 'learn' || k === 'play') && Array.isArray(v)) return I + k + ': [\n' + v.map(x => I + '  ' + ser(x)).join(',\n') + ']';
    return I + k + ': ' + ser(v); }).join(',\n') + ' }'; }

const byFile = {};
Object.keys(NEW).forEach(id => { const f = NEW[id].file; (byFile[f] = byFile[f] || []).push(id); });
Object.keys(byFile).forEach(f => { let s = fs.readFileSync(f, 'utf8');
  const start = Math.max(s.indexOf('var BITE = {'), s.indexOf('BITE = {'));
  byFile[f].forEach(id => {
    const at = s.indexOf(q(id) + ':{', start < 0 ? 0 : start); if (at < 0) throw new Error(id + ' not found in ' + f);
    const open = at + q(id).length + 1, end = close(s, open); if (end < 0) throw new Error('no end for ' + id);
    const old = vm.runInNewContext('(' + s.slice(open, end + 1) + ')');
    const nw = Object.assign({}, old); DROP.forEach(k => delete nw[k]);
    const add = Object.assign({}, NEW[id]); delete add.file; Object.assign(nw, add);
    const lineStart = s.lastIndexOf('\n', at) + 1, ind = s.slice(lineStart, at);
    s = s.slice(0, at) + block(id, nw, ind) + s.slice(end + 1);
    console.log('rewrote', id, 'in', f); });
  fs.writeFileSync(f, s); });
