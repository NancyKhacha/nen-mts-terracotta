"""Рисует три узора отпечатка как svg-символы."""
import math,random
def symbol(k,seed):
    """Завиток: ровные бороздки вокруг центра, снизу дуги, кое-где разрывы."""
    r=random.Random(seed*11); out=[]; ph=r.random()*6
    def add(f,t0,t1,gap):
        seg=[]
        for i in range(61):
            u=i/60; t=t0+(t1-t0)*u; x,y=f(t)
            ok=((x-50)/43)**2+((y-62)/57)**2<1 and not gap<u<gap+.035
            if ok: seg.append(f'{x:.1f} {y:.1f}')
            elif seg:
                if len(seg)>2: out.append(seg)
                seg=[]
        if len(seg)>2: out.append(seg)
    for n in range(1,14):
        def f(t,n=n):
            w=1+.05*math.sin(2*t+ph)*min(1,n/5); c=math.cos(t); q=math.sin(t)
            return 50+k*3*(1-n/13)+n*5.2*w*c, 50+n*5.2*w*q*(1.12 if q<0 else .92)+(0 if q<0 else abs(c)**3*n*1.1)
        add(f,-math.pi/2,1.5*math.pi,r.random()*.9 if n>1 else 2)
    d=''.join('M'+'L'.join(s) for s in out)
    return f'<symbol id="p{seed}" viewBox="0 0 100 124"><path d="{d}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>'
def defs(): return '<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+''.join(symbol(k,s) for s,k in((1,1),(2,-1),(3,2.4)))+'</svg>'
def wall():
    r=random.Random(7); l=['m']*45+['w']*33+['k']*22; r.shuffle(l)
    return ''.join(f'<svg class="p p--{c}" style="--r:{r.randint(-28,28)}deg;--d:{r.randint(0,900)}ms"><use href="#p{r.randint(1,3)}"/></svg>' for c in l)
