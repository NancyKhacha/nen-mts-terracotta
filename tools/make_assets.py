"""Нарезка фото МТС под страницу. Запуск: python3 tools/make_assets.py"""
from PIL import Image, ImageFilter, ImageDraw
import numpy as np, pathlib
S=pathlib.Path(__file__).resolve().parents[1]; O=S.parent/'orig'; D=S/'assets/img'
K=8000/1100
def im(n): return Image.open(O/f'IMG_{n}.JPG').convert('RGB')
def crop(i,x0,y0,x1,y1): return i.crop([int(v*K) for v in (x0,y0,x1,min(y1,733))])
def save(i,name,w,q=80): i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(D/name,quality=q,method=6)
h=im(3654)
save(h,'hero.webp',2400); save(crop(h,285,0,775,733),'hero-m.webp',1000)
for n,(x,y,w) in enumerate([(538,309,46),(246,355,34),(822,362,36),(632,390,29),(980,378,31),(177,383,29)],1):
    save(crop(h,x-w,y-w*1.25,x+w,y+w*1.25),f'face-{n}.webp',560)
c=im(3653)
def clay(i):
    a=np.asarray(i).astype(float)/255; l=a@[.3,.59,.11]
    l=np.where(l>.32,.32+(l-.32)*.3,l)          # гасим свет проектора
    return Image.fromarray((np.clip(np.stack([l*1.06,l*.98,l*.9],-1),0,1)*255).astype('uint8'))
for suf,i,w in (('',c.resize((2000,1333),Image.LANCZOS),2000),('-m',crop(c,425,0,865,733).resize((1000,1666),Image.LANCZOS),1000)):
    save(i,f'color{suf}.webp',w); save(clay(i),f'clay{suf}.webp',w)
p=im(3655); save(p,'portal.webp',2000); save(crop(p,200,20,870,680),'portal-m.webp',1100)
og=h.resize((1200,800),Image.LANCZOS).crop((0,60,1200,690)); og.save(D/'og-cover.jpg',quality=86)
