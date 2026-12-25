#!/bin/bash
# independent mock-only attacks on adapter.js/kit.js at 77c756dc3 (no audio, no model, no real data)
K=/tmp/claude-0/s/410353458362/scratchpad/sp/kriah-site/tools/speech-bench
D=$(mktemp -d /tmp/claude-0/s/410353458362/scratchpad/rt/D.XXXX); cd $K
for v in 1 2 3; do node adapter.js --make-mock $D/MOCK-V$v.jsonl --seed $((10+v)) --speaker MOCK-V$v >/dev/null; done
for v in 1 2 3; do node kit.js mock-session --out $D/t$v --speaker MOCK-V$v --seed $((20+v)) >/dev/null; done
python3 - $D <<'PY'
import json,sys;D=sys.argv[1];s=json.load(open('/tmp/claude-0/s/410353458362/scratchpad/sp/docs/kriah/royal/speech-kit/SPLIT.json'))
s['speakers']['calibration']=['MOCK-V1','MOCK-V2'];s['speakers']['heldout']=['MOCK-V3'];json.dump(s,open(D+'/split.json','w'))
PY
echo $D
