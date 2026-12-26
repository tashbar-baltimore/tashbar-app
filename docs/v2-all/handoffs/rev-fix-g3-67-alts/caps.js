const fs=require('fs');const lines=fs.readFileSync(0,'utf8').trim().split('\n').filter(l=>l.includes(' -> '));
const tok=s=>s.match(/[A-Za-z']+|[.,!?]/g).map(w=>w.toLowerCase()).sort().join(' ');
let caps=[],other=[];for(const l of lines){const m=l.match(/^(\S+): (".*") -> (".*")$/);const a=JSON.parse(m[2]),b=JSON.parse(m[3]);(tok(a)===tok(b)?caps:other).push(l);}
console.log('capital-only (same words, a boy CAN place them, judged wrong):',caps.length,'in',new Set(caps.map(l=>l.split(':')[0])).size,'lessons');console.log('different words (dead alt, no harm):',other.length);
console.log(caps.filter(l=>/^g3-67/.test(l)).join('\n'));
fs.writeFileSync('/tmp/claude-0/s/181680722616/scratchpad/g367/caps.txt',caps.join('\n'));
