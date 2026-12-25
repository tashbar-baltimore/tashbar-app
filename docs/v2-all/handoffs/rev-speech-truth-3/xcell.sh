T=$1; W=$2; rm -rf $W; mkdir -p $W; cd $T
node kit.js blind --mock --out $W/d --seed 9 >/dev/null || exit 1
node -e '
const fs=require("fs"),W=process.argv[1];const k=fs.readFileSync(W+"/d/KEY.csv","utf8").trim().split("\n");const h=k[0].split(",").map(s=>s.replace(/"/g,""));
const ci=h.indexOf("code"),li=h.indexOf("listener");let n=0;
for(const L of ["L1","L2"]){const out=["code,heard"];k.slice(1).forEach(r=>{const c=r.split(",");if(c[li].replace(/"/g,"")!==L)return;let v="בָּ";if(L==="L2"&&n<2){v="מַ";n++;}out.push(c[ci]+",\""+v+"\"");});fs.writeFileSync(W+"/"+L+".csv",out.join("\n")+"\n");}' $W
node kit.js merge --mock --key $W/d/KEY.csv --l1 $W/L1.csv --l2 $W/L2.csv --havara yeshivish --out $W/d >/dev/null; echo merge $?
wc -l $W/d/ADJUDICATE.csv $W/d/KEY-ADJ.csv | head -2
cp -r $W/d $W/base
run(){ node kit.js resolve --mock --dir $W/t --adjudicated $W/t/ADJUDICATE.csv --havara yeshivish --speaker MOCK-V1 2>&1 | tail -1 | cut -c1-140; }
for c in good adjcell kadjcell; do rm -rf $W/t; cp -r $W/base $W/t
 sed -i '2,$ s/,""$/,"A"/' $W/t/ADJUDICATE.csv
 [ $c = adjcell ] && sed -i '2 s/$/,"x"/' $W/t/ADJUDICATE.csv
 [ $c = kadjcell ] && sed -i '2 s/$/,"x"/' $W/t/KEY-ADJ.csv
 echo "== $c: $(run)"; done
