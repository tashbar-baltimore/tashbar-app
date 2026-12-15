#!/usr/bin/env node
// node play-record.js T-xxxx [T-yyyy ...]   (needs the Review Room served at localhost:8768)
// STOP-THE-FAILS rule 1c: plays the lesson start to finish at 1366x768 and at phone size (390x844),
// missing answers on purpose (shoot.js: one wrong pick, wrong proof taps, twins after two misses).
// Only when BOTH runs reach the end with 0 errors and 2+ misses does it write the play record into the
// lesson: meta.playedVersion, meta.playedBy, meta.playedDate. It never changes meta.status.
'use strict';
const { execFileSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const RR = process.env.RR || path.dirname(__dirname);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'play-'));
let bad = 0;
for (const job of process.argv.slice(2)) {
  const f = `${RR}/lessons/${job}.json`, L = JSON.parse(fs.readFileSync(f, 'utf8'));
  const runs = [[], ['phone']].map(x => {
    let out = '';
    try { out = execFileSync('node', [path.join(__dirname, 'shoot.js'), job, tmp, '', ...x], { encoding: 'utf8', timeout: 600000 }); } catch (e) { out = String(e.stdout || e.message); }
    const m = out.match(/(REACHED END|STUCK at \d+).*wrongPick (\d+) wrongProof (\d+) errors (\d+)/);
    return { size: x.length ? 'phone 390x844' : 'laptop 1366x768', ok: !!m && m[1] === 'REACHED END' && +m[4] === 0 && (+m[2] + +m[3]) >= 2, line: out.trim().split('\n').pop().slice(0, 160) };
  });
  if (runs.every(r => r.ok)) {
    L.meta.playedVersion = L.meta.version; L.meta.playedBy = 'session play robot (build-kit/play-record.js): laptop 1366x768 and phone 390x844, 2+ misses on purpose';
    L.meta.playedDate = new Date().toISOString().slice(0, 10);
    fs.writeFileSync(f, JSON.stringify(L, null, 1) + '\n');
    console.log(job, 'PLAYED v' + L.meta.version, 'recorded');
  } else { bad++; console.log(job, 'NOT RECORDED:', runs.map(r => r.size + ': ' + r.line).join(' | ')); }
}
fs.rmSync(tmp, { recursive: true, force: true });
process.exit(bad ? 1 : 0);
