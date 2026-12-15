#!/usr/bin/env python3
"""after-shots.py T-xxxx [...]: retakes shots/<job>-after-teach.png and -after-check.png (laptop size) with shoot.js.
teach = the first teaching scene (watch/teach/rule/makewatch/learn/model), check = the first check scene."""
import json, os, subprocess, sys, glob, shutil
RR = '/home/user/review-room'; T = RR + '/build-kit/.shots-tmp'
env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip())
for job in sys.argv[1:]:
    S = json.load(open(f'{RR}/lessons/{job}.json'))['scenes']
    ti = next((i for i, s in enumerate(S) if s.get('type') in ('watch', 'teach', 'rule', 'makewatch', 'learn', 'model', 'demo')), None)
    ci = next((i for i, s in enumerate(S) if s.get('type') == 'check'), None)
    shutil.rmtree(T, ignore_errors=True); os.makedirs(T)
    want = ','.join(str(i) for i in (ti, ci) if i is not None)
    r = subprocess.run(['node', RR + '/build-kit/shoot.js', job, T, want], capture_output=True, text=True, env=env, cwd=RR, timeout=600)
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr[-300:])
    for name, i in (('teach', ti), ('check', ci)):
        f = glob.glob(f'{T}/{job}-{str(i).zfill(2)}-*.png') if i is not None else []
        if f: shutil.move(f[0], f'{RR}/shots/{job}-after-{name}.png'); print(' ', name, 'scene', i)
        else: print('  MISSING', name)
shutil.rmtree(T, ignore_errors=True)
