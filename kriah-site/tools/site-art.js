/* Copies the shared library's pictures and sounds that the site uses into public/art and public/sfx for publishing.
   They live once in art/ (art/README.md); these copies are never committed (.gitignore). Run: node kriah-site/tools/site-art.js */
const fs=require('fs'), path=require('path');
const pub=path.join(__dirname,'../public'), lib=path.join(__dirname,'../../art');
const code=fs.readdirSync(pub).filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync(path.join(pub,f),'utf8')).join('\n');
/* require('./site-art.js').used lists the library files the site uses and copies nothing (tests/check-items.js: the Hebrew in each picture) */
const main = require.main === module, used = []; if(!main) module.exports = {used};
const copy = (from, to) => { used.push(path.basename(from)); if(main) fs.copyFileSync(from, to); };
const out=(dir)=>{ if(main) fs.mkdirSync(path.join(pub,dir),{recursive:true}); return path.join(pub,dir); };
let n=0;
// pictures: every 'ycw-...' or 'ycb-...' name in the code; a wide one comes in slices -1, -2, -3
const pics=new Set(code.match(/'yc[wb]-[a-z0-9-]+'/g).map(s=>s.slice(1,-1)));
for(const p of pics){ const one=path.join(lib,'pics',p+'.webp');
  const files=fs.existsSync(one)?[p+'.webp']:[1,2,3].map(i=>p+'-'+i+'.webp');
  for(const f of files){ copy(path.join(lib,'pics',f), path.join(out('art'),f)); n++; } }
// the school Aleph-Beis poster pictures used as memory pictures (pegs.js: art/abp-....webp)
for(const p of new Set(code.match(/abp-[a-z0-9-]+(?=\.webp|")/g)||[])){ copy(path.join(lib,'pics',p+'.webp'), path.join(out('art'),p+'.webp')); n++; }
// the 2.0 K Kriyah pictures brought into the library (ONE-COURSE, docs/kriah/INTO-2.0.md): every 'kkriyah-...' name in the code or the style sheet
for(const p of new Set(((code+fs.readFileSync(path.join(pub,'site.css'),'utf8')).match(/kkriyah-[a-z0-9-]+/g))||[])){ const f=path.join(lib,'pics',p+'.webp'); if(fs.existsSync(f)){ copy(f, path.join(out('art'),p+'.webp')); n++; } }
// the Kriyah Kingdom front door pictures (orders KRIAH-GATE-1 and -2): every 'kk-...' or 'kk2-...' name in the code or the style sheet
const css=fs.readFileSync(path.join(pub,'site.css'),'utf8');
for(const p of new Set((code+css).match(/kk2?-[a-z0-9-]+/g)||[])){ const f=path.join(lib,'pics',p+'.webp'); if(fs.existsSync(f)){ copy(f, path.join(out('art'),p+'.webp')); n++; } }
// the people of the walk (order KRIAH-WALK-1): world.js builds their names, so copy every kk-walk-* and kk-guard-* sheet
// the reading rooms, their doors and the floating icons (orders KRIAH-ROOMS-1 and -2), and the teaching pieces and land landscapes (KRIAH-ROOMS-3): their names are built in code, so copy every kk-room-*, kk-door-*, kk-icon-*, kk-teach-*, kk-land-*
for(const f of fs.readdirSync(path.join(lib,'pics'))) if(/^kk-(walk-[a-e]-|guard-|word-|room-|door-|icon-|teach-|land-)/.test(f)){ copy(path.join(lib,'pics',f), path.join(out('art'),f)); n++; }
// the 3D walk (world.js): the Royal Road pieces, every 'world-...' name; a wide one comes in slices -1, -2 ...; and three.js from web/vendor
for(const p of new Set((code.match(/'world-[a-z0-9-]+'/g)||[]).map(s=>s.slice(1,-1)))){ const one=path.join(lib,'pics',p+'.webp');
  const files=fs.existsSync(one)?[p+'.webp']:[1,2,3,4].map(i=>p+'-'+i+'.webp').filter(f=>fs.existsSync(path.join(lib,'pics',f)));
  for(const f of files){ copy(path.join(lib,'pics',f), path.join(out('art'),f)); n++; } }
for(const f of ['three.module.min.js','LICENSE']){ copy(path.join(__dirname,'../../web/vendor/three',f), path.join(out('lib'),f)); n++; }
// sounds: every 'sfx-...' name; a name ending in '-' is a numbered set (sfx-right-1 ... )
const all=fs.readdirSync(path.join(lib,'sounds'));
for(const s of new Set(code.match(/sfx-[a-z0-9-]+/g))){ for(const f of all.filter(f=>f.endsWith('.mp3')&&(s.endsWith('-')?f.startsWith(s)&&/^\d+\.mp3$/.test(f.slice(s.length)):f===s+'.mp3'))){
  copy(path.join(lib,'sounds',f), path.join(out('sfx'),f)); n++; } }
// the General's recorded lines (VOICE-LINES.md, REBBE-LIST.md): every kk-say-<id>.mp3 in the library; say.js plays it once its id is in REC
for(const f of all.filter(f=>/^kk-say-[a-z0-9-]+\.mp3$/.test(f))){ copy(path.join(lib,'sounds',f), path.join(out('sfx'),f)); n++; }
if(main) console.log('copied', n, 'library files into kriah-site/public/art and /sfx');
