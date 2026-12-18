# Makes art/pics/abp-nek-kometz-alef: the KRIAH-NEK-1 Kometz picture (abp-nek-kometz) with its Mem replaced by an Alef in the
# same cream wood (seat PICTURES-TRUE, 2026-12-18: lesson 1 teaches Kometz with Alef; Mem comes in lesson 17). Needs numpy, scipy, Pillow.
# Run: python3 kriah-site/tools/nek-alef.py art/originals/abp-nek-kometz.jpg kriah-site/public/pegs.js art/originals/abp-nek-kometz-alef.jpg 1.95 6 -68
#      then: convert art/originals/abp-nek-kometz-alef.jpg -quality 82 art/pics/abp-nek-kometz-alef.webp
import re, json, sys, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
src, pegs, out = sys.argv[1], sys.argv[2], sys.argv[3]
im = np.asarray(Image.open(src).convert('RGB')).astype(float); H, W, _ = im.shape; k = W/400
js = open(pegs, encoding='utf8').read(); P = json.loads(js[js.index('{"letters"'):js.rindex('}; })')+1])
d = re.search(r'class="glyph ghost" d="([^"]+)"', P['letters']['א']['svg']).group(1)
# 1. clean plate: take the Mem away (x 98-310, y 14-248 in 400 units) and rebuild the smooth background row by row
x0,x1,y0,y1 = int(98*k),int(310*k),int(14*k),int(250*k)
plate = im.copy()
for y in range(y0,y1):
    L = im[y, x0-14:x0].mean(0); R = im[y, x1:x1+14].mean(0)
    t = np.linspace(0,1,x1-x0)[:,None]; plate[y,x0:x1] = L*(1-t)+R*t
plate[y0-20:y1+20,x0-20:x1+20] = ndimage.gaussian_filter(plate[y0-20:y1+20,x0-20:x1+20], (5,5,0))
# 2. the Alef outline (Noto Serif Hebrew, the app's own letter), flattened to polygons, placed where the Mem stood
def polys(d, f):
    toks = re.findall(r'[MLQZ]|-?[\d.]+', d); i=0; out=[]; cur=[]; p=(0.,0.); cmd=None
    while i < len(toks):
        if toks[i] in 'MLQZ':
            cmd = toks[i]; i += 1
            if cmd == 'Z':
                if cur: out.append(cur); cur = []
                continue
        if cmd == 'M':
            p = (float(toks[i]), float(toks[i+1])); i += 2
            if cur: out.append(cur)
            cur = [f(*p)]; cmd = 'L'
        elif cmd == 'L':
            p = (float(toks[i]), float(toks[i+1])); i += 2; cur.append(f(*p))
        elif cmd == 'Q':
            c = (float(toks[i]), float(toks[i+1])); e = (float(toks[i+2]), float(toks[i+3])); i += 4
            for s in np.linspace(0,1,10)[1:]:
                cur.append(f((1-s)**2*p[0]+2*(1-s)*s*c[0]+s*s*e[0], (1-s)**2*p[1]+2*(1-s)*s*c[1]+s*s*e[1]))
            p = e
    if cur: out.append(cur)
    return out
# glyph space (200 units, letter ~x45-155, y50-152) -> the Mem's place (400 units x105-302, y22-235)
S = float(sys.argv[4]) if len(sys.argv)>4 else 1.95; TX = float(sys.argv[5]) if len(sys.argv)>5 else 6; TY = float(sys.argv[6]) if len(sys.argv)>6 else -76
f = lambda x,y: ((x*S+TX)*k, (y*S+TY)*k)
mask = Image.new('L', (W,H), 0); dr = ImageDraw.Draw(mask)
for pg in polys(d, f): dr.polygon(pg, fill=255)
m = np.asarray(mask).astype(float)/255
m = ndimage.gaussian_filter(ndimage.grey_dilation(m, size=(7,7)), 1.2)
# 3. wood: the Mem's own cream colour, lit from the top left like the poster letters (a soft bevel), a faint grain, a soft shadow
base = np.array([240,216,176.]); dark = np.array([214,184,140.])
h = ndimage.gaussian_filter(m, 9*k/2.75)
gy, gx = np.gradient(h); light = (gx*0.6+gy*0.8)*-1*-1; light = light/ (np.abs(light).max()+1e-9)
rng = np.random.default_rng(7); grain = ndimage.gaussian_filter(rng.standard_normal((H,W)), (14,1.5))
grain = grain/np.abs(grain).max()
wood = base[None,None,:] + (light[...,None]*70) + grain[...,None]*7
edge = np.clip(m*(1-m)*4,0,1)
wood = wood*(1-0.25*edge[...,None]) + dark*0.25*edge[...,None]
wood = np.clip(wood,0,255)
sh = ndimage.gaussian_filter(np.roll(np.roll(m, int(8*k/2.75), 0), int(6*k/2.75), 1), 10*k/2.75)*0.38
res = plate*(1-sh[...,None]) + np.array([150,110,70.])*sh[...,None]
res = res*(1-m[...,None]) + wood*m[...,None]
Image.fromarray(np.clip(res,0,255).astype(np.uint8)).save(out, quality=92)
print('saved', out)
