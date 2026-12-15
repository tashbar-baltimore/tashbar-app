#!/usr/bin/env node
// node check-all.js [--fix-labels]
// STOP-THE-FAILS rule 2: runs check-lesson.js on every lesson and writes build-kit/status.json, one line per
// lesson: job, title, room, version, FAIL count, reviewed (fresh review of this version, gates 3+, no wrong
// answers, proof check all yes), played (play record for this version), and the status the rooms show.
// Run it after every change to the checker or the rules, before every republish, and nightly.
// --fix-labels: writes the shown status into each lesson's meta.status and lessons/index.json lessonStatus.
'use strict';
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const RR = path.dirname(__dirname), fix = process.argv.includes('--fix-labels');
const idxP = `${RR}/lessons/index.json`, I = JSON.parse(fs.readFileSync(idxP, 'utf8')), byJob = Object.fromEntries(I.map(e => [e.job, e]));
let rooms = {}; try { for (const r of JSON.parse(fs.readFileSync(`${__dirname}/rooms.json`, 'utf8')).rooms) for (const j of (r.live || [])) rooms[j] = r.id; } catch (e) {}
const rows = [];
for (const f of fs.readdirSync(`${RR}/lessons`).filter(f => /^T-\d+\.json$/.test(f)).sort()) {
  const p = `${RR}/lessons/${f}`; let out;
  try { out = execFileSync('node', [`${__dirname}/check-lesson.js`, p, '--json'], { encoding: 'utf8' }); } catch (e) { out = e.stdout; }
  const R = JSON.parse(out), job = f.replace('.json', ''), st = R.status;
  const fails = R.results.filter(r => r.level === 'FAIL' && r.rule !== 'status');
  rows.push({ job, title: (byJob[job] || {}).title || '', room: rooms[job] || '', version: st.version, fails: fails.length,
    failRules: [...new Set(fails.map(r => r.rule))], reviewed: st.reviewed ? 'yes' : 'no', played: st.played ? 'yes' : 'no', shown: st.shown });
  if (fix) {
    const L = JSON.parse(fs.readFileSync(p, 'utf8'));
    if (L.meta.status !== st.shown) { L.meta.status = st.shown; fs.writeFileSync(p, JSON.stringify(L, null, 1) + '\n'); }
    if (byJob[job]) byJob[job].lessonStatus = st.shown;
  }
}
if (fix) fs.writeFileSync(idxP, JSON.stringify(I, null, 1));
const ready = rows.filter(r => r.shown === 'PREVIEW READY').length;
const S = { checked: new Date().toISOString(), checker: 'build-kit/check-lesson.js', ready, drafts: rows.length - ready, lessons: rows };
fs.writeFileSync(`${__dirname}/status.json`, JSON.stringify(S, null, 1) + '\n');
if (fs.existsSync(`${RR}/lessons`)) fs.writeFileSync(`${RR}/lessons/status.json`, JSON.stringify(S, null, 1) + '\n');
console.log(`${rows.length} lessons: ${ready} PREVIEW READY, ${rows.length - ready} DRAFT. Lessons with FAILs: ${rows.filter(r => r.fails).map(r => r.job + '(' + r.failRules.join(',') + ')').join(' ') || 'none'}`);
