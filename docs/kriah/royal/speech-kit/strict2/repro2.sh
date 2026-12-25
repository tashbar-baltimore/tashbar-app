#!/bin/bash
# SPEECH-TRUTH-2 reproduction: made-up tokens and made-up listener sheets only (no audio, no model, no real people, no accuracy claim).
# usage: repro2.sh <speech-bench tool dir> <empty work dir>
K=$1; D=$2; cd "$K" || exit 2
for v in 1 2 3; do node adapter.js --make-mock $D/m$v.jsonl --seed $((10+v)) --speaker MOCK-V$v >/dev/null; node kit.js mock-session --out $D/t$v --speaker MOCK-V$v --seed $((20+v)) >/dev/null; done
# the same made-up files re-flagged in the real-run format (codes V1..V3, mock false) only to reach the real-run path
python3 - "$D" "$K/../../../docs/kriah/royal/speech-kit/SPLIT.json" <<'PY'
import json,sys,csv
D,S=sys.argv[1],sys.argv[2]
for v in (1,2,3):
    rows=[json.loads(l) for l in open(f'{D}/m{v}.jsonl') if l.strip()]
    for r in rows: r.update(speaker=f'V{v}',mock=False,model='made-up tokens (not a model)',model_sha256='none')
    open(f'{D}/V{v}.jsonl','w').write('\n'.join(json.dumps(r,ensure_ascii=False) for r in rows)+'\n')
    t=list(csv.DictReader(open(f'{D}/t{v}/actual-truth.csv',encoding='utf-8')))
    with open(f'{D}/T{v}.csv','w',encoding='utf-8',newline='') as f:
        w=csv.DictWriter(f,fieldnames=['speaker','id','havara','actual_label','mock'],lineterminator='\n');w.writeheader()
        for r in t: r.update(speaker=f'V{v}',mock='false'); w.writerow(r)
fz=json.load(open(S))['pairs']
def sp(name,obj): open(f'{D}/{name}.json','w').write(obj if isinstance(obj,str) else json.dumps(obj))
ok={'calibration':['V1','V3'],'heldout':['V2']}
sp('frozen',{'pairs':fz,'speakers':ok}); sp('swapped',{'pairs':{'calibration':fz['heldout'],'heldout':fz['calibration']},'speakers':ok})
sp('pairstring',{'pairs':{'calibration':','.join(fz['calibration']),'heldout':fz['heldout']},'speakers':ok}); sp('null','null')
sp('extrakey',{'pairs':dict(fz,extra=['P51']),'speakers':ok}); sp('v03',{'pairs':fz,'speakers':{'calibration':['V1','V03'],'heldout':['V2']}})
sp('vbare',{'pairs':fz,'speakers':{'calibration':['V1','V3'],'heldout':['V2','V']}}); sp('twice',{'pairs':fz,'speakers':{'calibration':['V1','V3','V1'],'heldout':['V2']}})
PY
TR=$D/T1.csv,$D/T2.csv,$D/T3.csv
run(){ node adapter.js --phones $D/V2.jsonl --out $D/p.csv --split $D/$1.json --calibrate-from $D/V1.jsonl,$D/V3.jsonl --truth $TR 2>&1 | grep -E "REFUSED|HEADLINE|Error|TypeError" | head -1 | cut -c1-150; }
echo "== MUST 1: a good run writes p.csv, then a refused run (pairs swapped) with the same --out"
run frozen; echo "   p.csv after the good run: $( [ -f $D/p.csv ] && echo present )"; run swapped; echo "   p.csv after the refused run: $( [ -f $D/p.csv ] && echo STILL THERE || echo gone )"
echo "== MUST 2a: real format, hand-picked --tau 0.4, no split"; node adapter.js --phones $D/V2.jsonl --out $D/q.csv --tau 0.4 --truth $D/T2.csv 2>&1 | grep -E "REFUSED|scored against" | cut -c1-150
echo "== MUST 2b: real format, --calibrate on its own speaker, no split"; node adapter.js --phones $D/V2.jsonl --out $D/q.csv --calibrate --truth $D/T2.csv 2>&1 | grep -E "REFUSED|scored against" | cut -c1-150
for s in pairstring null extrakey v03 vbare twice; do echo "== SPLIT $s"; run $s; done
res(){ node kit.js resolve --mock --dir $D/s --adjudicated $D/s/ADJUDICATE.csv --havara yeshivish --speaker MOCK-V1 2>&1 | cut -c1-150; echo "   truth files left: $(ls $D/s/actual-truth.csv 2>/dev/null | wc -l)"; }
fresh(){ rm -rf $D/s; node kit.js mock-session --out $D/s --speaker MOCK-V1 --seed 5 >/dev/null; }
echo "== AGREED control (untouched made-up session)"; fresh; res
echo "== AGREED with an extra column (notes)"; fresh; sed -i '1s/^\(.*\)$/\1,"notes"/' $D/s/AGREED.csv; res
echo "== AGREED with a row that has an extra cell"; fresh; echo '"P50-B","NO_SPEECH","a note"' >> $D/s/AGREED.csv; res
