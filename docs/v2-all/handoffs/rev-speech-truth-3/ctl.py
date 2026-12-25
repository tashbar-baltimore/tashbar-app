# Positive control: calibration-pair truth of V1,V3 moves tau; held-out-pair truth does not.
# usage: python3 ctl.py <speech-bench tool dir abs> <work dir made by sprobe.py abs>
import json,csv,subprocess,sys
T,D=sys.argv[1],sys.argv[2]
cal=set(json.load(open(f'{D}/frozen.json'))['pairs']['calibration'])
def mk(src,dst,f):
    rows=list(csv.DictReader(open(f'{D}/{src}',encoding='utf-8')))
    for r in rows: f(r)
    w=csv.DictWriter(open(f'{D}/{dst}','w',encoding='utf-8',newline=''),fieldnames=list(rows[0]),lineterminator='\n',quoting=csv.QUOTE_ALL); w.writeheader(); w.writerows(rows)
def run(t1,t3):
    o=subprocess.run(['node','adapter.js','--phones',f'{D}/V2.jsonl','--out',f'{D}/pc.csv','--split',f'{D}/frozen.json','--calibrate-from',f'{D}/V1.jsonl,{D}/V3.jsonl','--truth',f'{D}/{t1},{D}/T2.csv,{D}/{t3}'],cwd=T,capture_output=True,text=True)
    return o.returncode,[l for l in (o.stdout+o.stderr).splitlines() if 'tau' in l or 'HEADLINE' in l or 'REFUSED' in l][:2]
print('base',run('T1.csv','T3.csv'))
def a(r):
    if r['id'][:3] in cal and r['actual_label']=='NOT_YET': r['actual_label']='RIGHT'
def b(r):
    if r['id'][:3] in cal and r['actual_label']=='RIGHT': r['actual_label']='NOT_YET'
def h(r):
    if r['id'][:3] not in cal: r['actual_label']={'RIGHT':'NOT_YET','NOT_YET':'RIGHT'}.get(r['actual_label'],r['actual_label'])
for n,f in (('cal NOT_YET->RIGHT',a),('cal RIGHT->NOT_YET',b),('held-out pairs inverted',h)):
    mk('T1.csv','T1q.csv',f); mk('T3.csv','T3q.csv',f); print(n,run('T1q.csv','T3q.csv'))
