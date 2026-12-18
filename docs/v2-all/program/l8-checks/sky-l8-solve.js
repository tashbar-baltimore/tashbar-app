const d=require(process.argv[2]);const M='\u2212';
const sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const un=s=>+[...s].map(c=>sup.indexOf(c)).join('');
const N=s=>+String(s).replace(/,/g,'').replace(M,'-');
let bad=0,miss=0;const noEx=new Set();
for(const c of d){const t=c.t.replace(/\u2212/g,'-');let r=null,m;
 if(m=t.match(/^y = (\d+)x \+ (\d+)\. When x = (\d+), y = \{in\}$/))r=m[1]*m[3]+ +m[2];
 else if(m=t.match(/^y = (\d+)x \+ (\d+)\. y is (\d+) when x = \{in\}$/))r=(m[3]-m[2])/m[1];
 else if(m=t.match(/^(\d+), (\d+), (\d+), (\d+), \{in\}$/)){const s=m[2]-m[1];if(m[3]-m[2]!==s||m[4]-m[3]!==s)console.log('notarith',t);r=+m[4]+s;}
 else if(m=t.match(/^Jar 1 has (\d+) coins\. Each jar has (\d+) more\. Jar (\d+) has \{in\}$/))r=+m[1]+(m[3]-1)*m[2];
 else if(m=t.match(/^\((\d+), (\d+)\) and \((\d+), (\d+)\)\. The slope is \{in\}$/))r=(m[4]-m[2])/(m[3]-m[1]);
 else if(m=t.match(/^x: 0, 1, 2, 3\. y: (\d+), (\d+), (\d+), (\d+)\. The slope is \{in\}$/)){r=m[2]-m[1];if(m[3]-m[2]!==r||m[4]-m[3]!==r)console.log('notlin',t);}
 else if(m=t.match(/^At (\d+) min the tank holds (\d+) L\. At (\d+) min: (\d+) L\. Liters a minute: \{in\}$/))r=(m[4]-m[2])/(m[3]-m[1]);
 else if(m=t.match(/^A path climbs (\d+) m over (\d+) m across\. The slope is \{in\}$/))r=m[1]/m[2];
 else if(m=t.match(/^y = (\d+)x \+ (\d+)\. The slope m is \{in\}$/))r=+m[1];
 else if(m=t.match(/^y = (\d+)x \+ (\d+)\. It crosses the y-axis at y = \{in\}$/))r=+m[2];
 else if(m=t.match(/^Slope (\d+), through \((\d+), (\d+)\)\. y = (\d+)x \+ \{in\}$/)){r=m[3]-m[1]*m[2];if(m[4]!==m[1])console.log('mm',t)}
 else if(m=t.match(/^A ride: \$(\d+) to start, \$(\d+) a mile\. (\d+) miles cost \$\{in\}$/))r=m[2]*m[3]+ +m[1];
 else if(m=t.match(/^(\d+)x \+ (\d+)x \+ (\d+) = (\d+), so x = \{in\}$/))r=(m[4]-m[3])/(+m[1]+ +m[2]);
 else if(m=t.match(/^(\d+)\(x \+ (\d+)\) = (\d+), so x = \{in\}$/))r=m[3]/m[1]-m[2];
 else if(m=t.match(/^(\d+)\(x - (\d+)\) = (\d+), so x = \{in\}$/))r=m[3]/m[1]+ +m[2];
 else if(m=t.match(/^(\d+)\(x \+ (\d+)\) \+ x = (\d+), so x = \{in\}$/))r=(m[3]-m[1]*m[2])/(+m[1]+1);
 else if(m=t.match(/^y = (\d+)x - (\d+) and y = x \+ (\d+)\. They meet at x = \{in\}$/))r=(+m[3]+ +m[2])/(m[1]-1);
 else if(m=t.match(/^y = (\d+)x \+ (\d+) and y = x \+ (\d+)\. Where they meet, y = \{in\}$/)){const x=(m[3]-m[2])/(m[1]-1);r=x+ +m[3];}
 else if(m=t.match(/^y = (\d+)x and x \+ y = (\d+)\. x = \{in\}$/))r=m[2]/(1+ +m[1]);
 else if(m=t.match(/^x \+ y = (\d+) and x - y = (\d+)\. x = \{in\}$/))r=(+m[1]+ +m[2])/2;
 else if(m=t.match(/^(\d+)([⁰-⁹¹²³]+) × (\d+)([⁰-⁹¹²³]+) = (\d+)ⁿ\. n = \{in\}$/)){if(m[1]!==m[3]||m[3]!==m[5])console.log('base',t);r=un(m[2])+un(m[4]);}
 else if(m=t.match(/^(\d+)([⁰-⁹¹²³]+) ÷ (\d+)([⁰-⁹¹²³]+) = (\d+)ⁿ\. n = \{in\}$/)){r=un(m[2])-un(m[4]);}
 else if(m=t.match(/^\((\d+)([⁰-⁹¹²³]+)\)([⁰-⁹¹²³]+) = (\d+)ⁿ\. n = \{in\}$/)){r=un(m[2])*un(m[3]);}
 else if(m=t.match(/^([\d,]+) = ([\d.]+) × 10ⁿ\. n = \{in\}$/)){const v=N(m[1]),a=+m[2];r=Math.round(Math.log10(v/a));if(Math.abs(a*10**r-v)>1e-6)console.log('sci',t);}
 else {miss++;console.log('NOPARSE',t);continue;}
 if(String(r)!==c.key||r<=0||r%1){bad++;console.log('BAD',c.id,c.i,t,'mine',r,'key',c.key);}
 if(!c.ch.includes(c.key))console.log('nokey choice',c.id,c.i);
 if(!c.ex)noEx.add(c.id);
 if(c.ex && c.ex.includes(c.t.split(' = {in}')[0]))console.log('ex gives away',c.id,c.i);
}
console.log('cards',d.length,'bad',bad,'noparse',miss,'no example',[...noEx]);
