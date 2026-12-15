import json,os,re,hashlib
from PIL import Image
S=os.environ.get('BOARD_WORK','/tmp/claude-0/s/920352494486/scratchpad');O=S+'/review-out';P=O+'/p';os.makedirs(P,exist_ok=True)
D=json.load(open(O+'/data.json'));FW,FH=640,360
def sp(shots):
    fs=[(x['f'] if isinstance(x,dict) else x) for x in shots]
    if not fs: return shots
    name='p/'+hashlib.md5('|'.join(fs).encode()).hexdigest()[:12]+'.jpg'
    if not os.path.exists(O+'/'+name):
        im=Image.new('RGB',(FW*len(fs),FH),'white')
        for i,f in enumerate(fs):
            x=Image.open(O+'/'+f).convert('RGB');x.thumbnail((FW,FH));im.paste(x,(i*FW+(FW-x.width)//2,(FH-x.height)//2))
        im.save(O+'/'+name,quality=58)
    return [{'sp':name,'i':i,'n':len(fs),'c':(x.get('c','') if isinstance(x,dict) else '')} for i,x in enumerate(shots)]
for s in D:
    if s['subj'].startswith('Left for later'):
        for st in s['strands']:
            for l in st['learn']: l['shots']=[]
        continue
    for st in s['strands']:
        for l in st['learn']: l['shots']=sp(l['shots'])
        for g in st['play']:
            g['shots']=sp([{'f':x['f'],'c':x.get('c','')} for x in g.get('shots') or []])
            for l in g.get('list') or []: l['shots']=sp(l['shots'])
json.dump(D,open(O+'/data-sp.json','w'))
used=set(json.dumps(D).split('"sp": "')[1:]) and {x.split('"')[0] for x in json.dumps(D).split('"sp": "')[1:]}
for f in os.listdir(P):
    if 'p/'+f not in used: os.remove(P+'/'+f)
print(len(os.listdir(P)))
