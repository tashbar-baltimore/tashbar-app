import sys,json
for l in sys.stdin:
  if l.startswith('-- '):
    lab,js=l[3:].split(' ',1); d=json.loads(js); print(lab,'|',d['fb'],'|',d['mission'][:70].replace(chr(10),' '),'|',[x for x in d['ledger'].split(chr(10)) if 'first' in x or 'grown' in x][:3],'|',d['btns'][-3:])
  else: print(l.strip()[:200])
