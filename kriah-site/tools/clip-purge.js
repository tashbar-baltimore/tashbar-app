#!/usr/bin/env node
/* Which recordings must be deleted (FIX-PROMPT "STEP 4": the parent is told how long they are kept and that he may ask sooner).
   Run by the school on an export of the recordings; never in the app. It only LISTS; the school deletes the listed files and documents.

     node kriah-site/tools/clip-purge.js <clips.json> <optouts.json> [--now 2027-01-01] [--old]

   clips.json    the Firestore `clips/` documents with their ids: a JSON array, or one object per line. Each: {id, path, at, rk, cv, ...}
                 (at: an ISO date, a number of ms, or Firestore's {seconds}).
   optouts.json  the Firestore `optouts/` documents: {rk, what:'train'|'all'}. Only 'all' (delete his recordings) deletes.
   Deleted: a clip older than consent.js KEEP_YEARS, or one whose reader key has an 'all' note.
   --old        also lists the clips saved under the old one-line agreement (no cv 3). HOS QUESTION: delete those too? (proposed: yes)
   Prints one line per clip to delete: id <tab> path <tab> why. Tested on made-up documents: kriah-site/tests/clip-purge.test.js. */
'use strict';
const fs = require('fs'), path = require('path');
const {KEEP_YEARS} = require(path.join(__dirname, '../public/consent.js'));
const {readDocs} = require(path.join(__dirname, 'clip-export.js'));

const ms = at => at == null ? NaN : typeof at === 'number' ? at : typeof at === 'object' ? (at.seconds != null ? at.seconds * 1000 : at._seconds != null ? at._seconds * 1000 : NaN) : Date.parse(at);

function purge(clips, optouts, opt = {}){
  const now = opt.now || Date.now(), limit = now - KEEP_YEARS * 365.25 * 864e5;
  const all = new Set((optouts || []).filter(d => d && d.what === 'all').map(d => String(d.rk)));
  const out = [];
  for(const c of clips || []){
    if(!c) continue; const t = ms(c.at);
    const why = c.rk && all.has(String(c.rk)) ? 'parent asked to delete' : Number.isFinite(t) && t < limit ? `older than ${KEEP_YEARS} years`
      : opt.old && c.cv !== 3 ? 'old one-line agreement' : null;
    if(why) out.push({id:c.id || '', path:c.path || '', why});
  }
  return out;
}

if(require.main === module){
  const a = process.argv.slice(2), flag = k => { const i = a.indexOf(k); if(i < 0) return null; const v = a[i + 1]; a.splice(i, 2); return v; };
  const now = flag('--now'), oi = a.indexOf('--old'), old = oi >= 0; if(old) a.splice(oi, 1);
  if(a.length < 2){ console.error('Use: node kriah-site/tools/clip-purge.js <clips.json> <optouts.json> [--now 2027-01-01] [--old]'); process.exit(2); }
  const list = purge(readDocs(fs.readFileSync(a[0], 'utf8')), readDocs(fs.readFileSync(a[1], 'utf8')), {now: now ? Date.parse(now) : Date.now(), old});
  list.forEach(x => console.log([x.id, x.path, x.why].join('\t')));
  console.error(`${list.length} recordings to delete.`);
}
module.exports = {purge};
