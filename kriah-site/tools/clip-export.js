#!/usr/bin/env node
/* The listener's clip export (docs/kriah/LISTENER-PLAN.md, "Chatter in a clip"; seat LISTENER).
   Run by the school on an export of the recordings; never in the app, never on a boy's device.

     node kriah-site/tools/clip-export.js <clips.json> <audio folder> <out folder> [--optouts optouts.json] [--sample 30] [--seed 1]

   STEP 4 (Meir 2026-12-22): training only with the parent's or guardian's separate yes. A clip is used only when it carries
   train:true and a reader key rk (consent.js), and its rk has no later "no" in optouts.json (the Firestore `optouts/` documents,
   {rk, what:'train'|'all'}). Old clips from the bundled one-line agreement have no train answer and are never used.

   clips.json   the Firestore `clips/` documents: a JSON array, or one JSON object per line.
                Each: {item, say, step, mark, ms, type, path, talk}. `talk` = [start, end, start, end ...] in ms (voice.js talkWatch).
   audio folder the Storage `clips/` files (only each document's file NAME is used: a path can never leave this folder).

   A clip holds everything said while the card was up: often a grown-up coaxing him ("Come on, look at it ..."), then his reading.
   His reading is almost always the LAST stretch of talk before the grown-up's tap, so only that stretch is kept (with 0.15 s either side).
   A clip is skipped when it has no grown-up mark, no talk, more than 4 stretches (mostly chatter), or a last stretch shorter than
   0.2 s or longer than 6 s.

   Writes, in <out folder>:
     0001.wav ...   the cut pieces (16 kHz, mono), numbered in a shuffled order (the order never shows when a clip was made)
     clips.csv      file, item, say, step, mark, ms: nothing else is copied (no document id, path, date or account; a clip has no name)
     skipped.csv    how many clips were skipped, by reason
     sample.csv     a random sample of the pieces for a rebbe to listen to BEFORE any training: does the rule pick the boy's reading?
   Needs ffmpeg. Tested only on made-up clips: kriah-site/tests/clip-export.test.js. */
'use strict';
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');

const PAD = 150, MIN = 200, MAX = 6000, MOST = 4, LONGEST = 20000;

/* one clip -> {from, to} in ms, or {why} it is skipped */
function cut(c){
  if(!c || typeof c !== 'object') return {why:'not a clip'};
  if(!c.mark) return {why:'no grown-up mark'};
  const ms = Number(c.ms) || 0;
  if(ms > LONGEST) return {why:'longer than 20 s'};
  const t = Array.isArray(c.talk) ? c.talk.map(Number) : [];
  if(t.some(x => !Number.isFinite(x) || x < 0) || t.length % 2) return {why:'talk times unreadable'};
  if(!t.length) return {why:'no talk'};
  if(t.length / 2 > MOST) return {why:'more than 4 stretches of talk (chatter)'};
  const a = t[t.length-2], b = t[t.length-1], len = b - a;
  if(len < 0) return {why:'talk times unreadable'};
  if(len < MIN) return {why:'last stretch shorter than 0.2 s'};
  if(len > MAX) return {why:'last stretch longer than 6 s'};
  return {from: Math.max(0, a - PAD), to: ms ? Math.min(ms, b + PAD) : b + PAD};
}

/* the documents, from a JSON array or one object per line */
function readDocs(text){
  const s = String(text).trim(); if(!s) return [];
  if(s[0] === '[') return JSON.parse(s);
  return s.split(/\r?\n/).filter(l => l.trim()).map(l => JSON.parse(l));
}

/* a small seeded shuffle, so a run can be repeated exactly (--seed) */
function rng(seed){ let x = (seed >>> 0) || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }
function shuffle(a, r){ for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const csvCell = v => { const s = v == null ? '' : String(v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const csv = rows => rows.map(r => r.map(csvCell).join(',')).join('\n') + '\n';

/* STEP 4: may this clip be used for training at all? (before any cutting) */
function allowed(c, no){
  if(!c || c.train !== true || !/^[A-Za-z0-9]{20}$/.test(String(c.rk || ''))) return {why:'no training permission'};
  if(no && no.has(c.rk)) return {why:'parent said no later'};
  return {};
}
const noSet = docs => new Set(docs.filter(d => d && (d.what === 'train' || d.what === 'all')).map(d => String(d.rk)));

function run(docsFile, audioDir, outDir, opt = {}){
  const docs = readDocs(fs.readFileSync(docsFile, 'utf8')), r = rng(opt.seed || Date.now());
  const no = noSet(opt.optouts ? readDocs(fs.readFileSync(opt.optouts, 'utf8')) : []);
  fs.mkdirSync(outDir, {recursive: true});
  const keep = [], skipped = {};
  const skip = why => { skipped[why] = (skipped[why] || 0) + 1; };
  for(const c of docs){
    const p = allowed(c, no); if(p.why){ skip(p.why); continue; }
    const k = cut(c); if(k.why){ skip(k.why); continue; }
    const file = path.join(audioDir, path.basename(String(c.path || '')));   // never a path outside the audio folder
    if(!c.path || !fs.existsSync(file)){ skip('audio file missing'); continue; }
    keep.push({c, k, file});
  }
  shuffle(keep, r);
  const rows = [['file', 'item', 'say', 'step', 'mark', 'ms']];
  keep.forEach((x, i) => {
    const name = String(i + 1).padStart(4, '0') + '.wav';
    try{
      execFileSync(opt.ffmpeg || 'ffmpeg', ['-v', 'error', '-y', '-i', x.file, '-ss', (x.k.from / 1000).toFixed(3), '-to', (x.k.to / 1000).toFixed(3),
        '-map_metadata', '-1', '-ac', '1', '-ar', '16000', path.join(outDir, name)], {stdio: 'pipe'});
    }catch(e){ skip('audio could not be read'); return; }
    rows.push([name, x.c.item, x.c.say, x.c.step, x.c.mark, x.k.to - x.k.from]);
  });
  fs.writeFileSync(path.join(outDir, 'clips.csv'), csv(rows));
  fs.writeFileSync(path.join(outDir, 'skipped.csv'), csv([['reason', 'clips']].concat(Object.entries(skipped).sort((a, b) => b[1] - a[1]))));
  const n = Math.min(rows.length - 1, opt.sample == null ? 30 : opt.sample);
  fs.writeFileSync(path.join(outDir, 'sample.csv'), csv([rows[0].concat('rebbe: is this the boy reading? (yes / no / both)')].concat(shuffle(rows.slice(1), r).slice(0, n))));
  return {docs: docs.length, kept: rows.length - 1, skipped, sample: n};
}

if(require.main === module){
  const a = process.argv.slice(2), flag = k => { const i = a.indexOf(k); if(i < 0) return null; const v = a[i + 1]; a.splice(i, 2); return v; };
  const sample = flag('--sample'), seed = flag('--seed'), optouts = flag('--optouts');
  if(a.length < 3){ console.error('Use: node kriah-site/tools/clip-export.js <clips.json> <audio folder> <out folder> [--optouts optouts.json] [--sample 30] [--seed 1]'); process.exit(2); }
  const out = run(a[0], a[1], a[2], {sample: sample == null ? 30 : +sample, seed: seed == null ? 0 : +seed, optouts});
  console.log(`${out.kept} of ${out.docs} clips cut into ${a[2]}; ${out.sample} in sample.csv for the rebbe.`);
  for(const [why, n] of Object.entries(out.skipped)) console.log(`  skipped ${n}: ${why}`);
}

module.exports = {cut, allowed, noSet, readDocs, run, PAD, MIN, MAX, MOST};
