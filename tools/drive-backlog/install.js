#!/usr/bin/env node
/* Install one Drive "paste block" into a lesson pack in the repo.
   usage: node install.js <Pack> <blockFile> <sha256> <mode> [marker] [note]
     mode = before   -> insert the block right before the first line that starts with <marker>
            end      -> append the block at the end of the pack's LAST <script> (right before its final </script>)
            replace  -> (not supported; do by hand)
   Then updates the pack's TL_PACKS row in src/ContentPacks.js (sha256, bytes, source 'github-only', note). */
const fs = require('fs'), crypto = require('crypto'), path = require('path'), vm = require('vm');
const REPO = path.resolve(__dirname, '../..');
const [pack, file, sha, mode, marker, note] = process.argv.slice(2);
if (!pack || !file || !sha || !mode) { console.error('usage: install.js Pack file sha mode [marker] [note]'); process.exit(2); }
const sh = b => crypto.createHash('sha256').update(b).digest('hex');
const block = fs.readFileSync(file);
if (!sh(block).startsWith(sha.toLowerCase())) { console.error('SHA MISMATCH: got ' + sh(block) + ' want ' + sha); process.exit(1); }
const text = block.toString('utf8');
if (/<\/script/i.test(text)) { console.error('block contains a closing script tag'); process.exit(1); }
try { new vm.Script(text, { filename: path.basename(file) }); } catch (e) { console.error('BLOCK SYNTAX ERROR: ' + e.message); process.exit(1); }
const pf = path.join(REPO, 'packs', pack + '.html');
let html = fs.readFileSync(pf, 'utf8');
const ins = '\n' + text.replace(/\s+$/, '') + '\n';
if (mode === 'before') {
  const lines = html.split('\n'); const i = lines.findIndex(l => l.trimStart().startsWith(marker));
  if (i < 0) { console.error('MARKER NOT FOUND: ' + marker); process.exit(1); }
  lines.splice(i, 0, ins.replace(/^\n|\n$/g, ''));
  html = lines.join('\n');
} else if (mode === 'end') {
  const j = html.lastIndexOf('</script>'); if (j < 0) { console.error('no </script> in pack'); process.exit(1); }
  html = html.slice(0, j) + ins + html.slice(j);
} else { console.error('bad mode'); process.exit(2); }
/* syntax-check every script in the pack after the change */
const re = /<script[^>]*>([\s\S]*?)<\/script>/gi; let m, k = 0;
while ((m = re.exec(html))) { k++; try { new vm.Script(m[1]); } catch (e) { console.error('PACK SCRIPT ' + k + ' SYNTAX ERROR after insert: ' + e.message); process.exit(1); } }
fs.writeFileSync(pf, html);
const buf = fs.readFileSync(pf), nsha = sh(buf), nb = buf.length;
const cp = path.join(REPO, 'src/ContentPacks.js'); let c = fs.readFileSync(cp, 'utf8');
const rowRe = new RegExp('(\\n\\s*' + pack + ':\\s*\\[)\\s*\'[^\']*\',\\s*\'[0-9a-f]{64}\',\\s*(\\d+)\\s*\\]');
const r = rowRe.exec(c); if (!r) { console.error('TL_PACKS row not found for ' + pack); process.exit(1); }
const oldSha = /'([0-9a-f]{64})'/.exec(r[0])[1];
c = c.replace(rowRe, (all, head) => head + "'github-only', '" + nsha + "', " + nb + ']' + '   /* ' + new Date().toISOString().slice(0, 10) + ' Drive backlog: + ' + (note || path.basename(file)).replace(/\*\//g, '') + '. WAS ' + oldSha.slice(0, 8) + ' */');
fs.writeFileSync(cp, c);
console.log('OK ' + pack + ' ' + nsha.slice(0, 8) + ' ' + nb + ' bytes');
