#!/bin/bash
# SPEECH-TRUTH-STRICT reproduction: made-up tokens and made-up listener sheets only (no audio, no model, no real people).
# usage: repro.sh <speech-bench tool dir> <empty work dir>
K=$1; D=$2; cd "$K" || exit 2
for v in 1 2 3; do node adapter.js --make-mock $D/m$v.jsonl --seed $((10+v)) --speaker MOCK-V$v >/dev/null; node kit.js mock-session --out $D/t$v --speaker MOCK-V$v --seed $((20+v)) >/dev/null; done
# re-flag the made-up files in the real-run format (codes V1..V3, mock false): still made up, only the format changes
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
fz=json.load(open(S))
def sp(name,pairs,sc,sh): json.dump({'pairs':pairs,'speakers':{'calibration':sc,'heldout':sh}},open(f'{D}/{name}.json','w'))
sp('frozen',fz['pairs'],['V1','V3'],['V2'])
sp('swapped',{'calibration':fz['pairs']['heldout'],'heldout':fz['pairs']['calibration']},['V1','V3'],['V2'])
sp('evencal',fz['pairs'],['V2','V3'],['V1'])
PY
run(){ node adapter.js --phones $D/$1.jsonl --out $D/p.csv --split $D/$2.json --calibrate-from $3 --truth $4 2>&1; }
TR=$D/T1.csv,$D/T2.csv,$D/T3.csv
echo "== MUST 1a: frozen pairs, odd codes calibrate (V1 V3), V2 held out"; run V2 frozen $D/V1.jsonl,$D/V3.jsonl $TR | grep -E "REFUSED|tau|HEADLINE" | cut -c1-170
echo "== MUST 1b: pairs swapped after the results"; run V2 swapped $D/V1.jsonl,$D/V3.jsonl $TR | grep -E "REFUSED|tau [^ ]+ from|HEADLINE" | cut -c1-170
echo "== MUST 1c: an even code (V2) calibrates, V1 held out"; run V1 evencal $D/V2.jsonl,$D/V3.jsonl $TR | grep -E "REFUSED|tau [^ ]+ from|HEADLINE" | cut -c1-170
# MUST 2: tampered listener sheets in a made-up session
res(){ node kit.js resolve --mock --dir $1 --adjudicated $1/ADJUDICATE.csv --havara yeshivish --speaker MOCK-V1 2>&1 | cut -c1-170; }
fresh(){ rm -rf $D/s; node kit.js mock-session --out $D/s --speaker MOCK-V1 --seed 5 >/dev/null; python3 - "$D/s" <<'PY'
import csv,sys
d=sys.argv[1]
def rd(n): return list(csv.DictReader(open(f'{d}/{n}',encoding='utf-8')))
def wr(n,cols,rows):
    with open(f'{d}/{n}','w',encoding='utf-8',newline='') as f: w=csv.DictWriter(f,fieldnames=cols,quoting=csv.QUOTE_ALL,lineterminator='\n'); w.writeheader(); w.writerows(rows)
ag=rd('AGREED.csv'); keep=[r for r in ag if r['id']!='P02-A']   # the two listeners "disagreed" on P02-A
wr('AGREED.csv',['id','heard'],keep); wr('KEY-ADJ.csv',['code','id'],[{'code':'JAAAAA','id':'P02-A'}])
wr('ADJUDICATE.csv',['code','heard_a','heard_b','decision'],[{'code':'JAAAAA','heard_a':'מָ','heard_b':'מַ','decision':'A'}])
PY
}
echo "== MUST 2 control: an untouched made-up session"; fresh; res $D/s
echo "== MUST 2a: AGREED has P01-A twice (second row NO_SPEECH)"; fresh; echo '"P01-A","NO_SPEECH"' >> $D/s/AGREED.csv; res $D/s; grep -h '"P01-A"' $D/s/actual-truth.csv 2>/dev/null
echo "== MUST 2b: AGREED has a clip that does not exist (Q01-A)"; fresh; echo '"Q01-A","בָּ"' >> $D/s/AGREED.csv; res $D/s
echo "== MUST 2c: the adjudicated clip P02-A is also in AGREED (NO_SPEECH)"; fresh; echo '"P02-A","NO_SPEECH"' >> $D/s/AGREED.csv; res $D/s; grep -h '"P02-A"' $D/s/actual-truth.csv 2>/dev/null
echo "== MUST 2d: KEY-ADJ names a clip that does not exist (Q99-A)"; fresh; sed -i 's/"P02-A"/"Q99-A"/' $D/s/KEY-ADJ.csv; res $D/s
echo "== MUST 2e: KEY-ADJ gives the code JAAAAA twice (P02-A, then P03-A)"; fresh; echo '"JAAAAA","P03-A"' >> $D/s/KEY-ADJ.csv; res $D/s; grep -h '"P0[23]-A"' $D/s/actual-truth.csv 2>/dev/null
