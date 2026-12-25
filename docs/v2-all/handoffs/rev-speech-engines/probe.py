# REV-SPEECH-ENGINES probes: made-up sessions, silent WAVs only (no voice, no mic, no model).
import os, sys, json, datetime, threading, struct, tempfile, urllib.request, time
sys.path.insert(0, os.path.expanduser('~/rb/se/kriah-site/tools/speech-bench/pilot'))
base = tempfile.mkdtemp(prefix='rse-'); os.environ['KRIYAH_PILOT_DATA'] = os.path.join(base, 'data')
import pilot
R = []
def rec(name, ok, detail=''): R.append((name, ok, detail)); print(('PASS ' if ok else 'FAIL ') + name, detail)
print('online() here:', pilot.online())
wav = lambda sec: b"RIFF" + struct.pack("<I", 36 + int(sec*16000)*2) + b"WAVE" + b"fmt " + struct.pack("<IHHIIHH", 16, 1, 1, 16000, 32000, 2, 16) + b"data" + struct.pack("<I", int(sec*16000)*2) + b"\0"*(int(sec*16000)*2)
d = pilot.data_root()
# P1: per-volunteer delete must remove every copy of that adult's audio (listen/<code> holds the blind copies per COPY-PLAN)
pilot.team(['yes']*7)
pilot.session('V1', 'yeshivish', (datetime.date.today()+datetime.timedelta(days=10)).isoformat(), ['yes']*3)
sd = os.path.join(d, 'sessions', 'V1'); open(os.path.join(sd, 'P01-A.wav'), 'wb').write(wav(1))
L = os.path.join(d, 'listen', 'V1'); os.makedirs(os.path.join(L, 'L1')); os.makedirs(os.path.join(L, 'L2'))
open(os.path.join(L, 'L1', 'ABC234.wav'), 'wb').write(wav(1)); open(os.path.join(L, 'L2', 'XYZ567.wav'), 'wb').write(wav(1))
open(os.path.join(L, 'BLIND-L1.csv'), 'w').write('code,heard\nABC234,made-up\n')
pilot.delete('V1')
left = [os.path.relpath(os.path.join(r, f), d) for r, _, fs in os.walk(d) for f in fs if 'V1' in os.path.join(r, f)]
rec('P1 delete V1 leaves none of V1\'s audio or sheets', not left, 'left: %s' % left)
# P2: a TEST session (no team, no consent) records from the real recorder while the machine is online
os.remove(os.path.join(d, 'team.json'))
pilot.session('TEST', 'yeshivish', datetime.date.today().isoformat(), test=True)
srv_holder = {}
orig = pilot.make_server
def spy(*a, **k): s = orig(*a, **k); srv_holder['s'] = s; return s
pilot.make_server = spy
pilot.need_offline = lambda what: (_ for _ in ()).throw(pilot.Refused('pretend ONLINE: ' + what))   # make the machine count as online
th = threading.Thread(target=lambda: pilot.record('TEST', test=True, open_browser=False), daemon=True); th.start(); time.sleep(1)
s = srv_holder.get('s')
if s:
    u = 'http://127.0.0.1:%d/clip/P01-A' % s.server_address[1]
    code = urllib.request.urlopen(urllib.request.Request(u, data=wav(1), method='POST')).status
    rec('P2 TEST recording refused while online / without team', False, 'recorder opened with no team.json while need_offline refuses; clip POST -> %s' % code)
    s.shutdown()
else:
    rec('P2 TEST recording refused while online / without team', True)
# P3: Host header (DNS rebinding) - a request whose Host is not 127.0.0.1 is still served
pilot.make_server = orig
s = pilot.make_server(os.path.join(d, 'sessions', 'TEST')); threading.Thread(target=s.serve_forever, daemon=True).start()
req = urllib.request.Request('http://127.0.0.1:%d/state' % s.server_address[1], headers={'Host': 'evil.example:80', 'Origin': 'http://evil.example'})
try: st = urllib.request.urlopen(req).status
except urllib.error.HTTPError as e: st = e.code
rec('P3 foreign Host/Origin refused by the card server', st != 200, 'status %s' % st)
req = urllib.request.Request('http://127.0.0.1:%d/skip/P02-A' % s.server_address[1], data=b'', method='POST', headers={'Origin': 'http://evil.example'})
try: st = urllib.request.urlopen(req).status
except urllib.error.HTTPError as e: st = e.code
rec('P3b cross-origin POST (skip) refused', st != 200, 'status %s' % st); s.shutdown()
# P4: TEST manifest names consent_ref V1
m = pilot.finish('TEST', test=True); rec('P4 TEST manifest does not claim a volunteer consent ref', m['consent_ref'] != 'V1', 'consent_ref=%r' % m['consent_ref'])
json.dump(R, open('probe-result.json', 'w'), indent=1)
