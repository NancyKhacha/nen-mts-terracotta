"""Орнаменты эпохи Цинь: торец черепицы с облаками, пластины доспеха, план гробницы, пояс из пластин. Рисуются кодом в assets/img."""
import math,pathlib
O=pathlib.Path(__file__).resolve().parents[1]/'assets/img'; RED='#ff0032'; INK='#0d0a09'
P=lambda pts:'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)
def volute(cx,cy,R,side,rot,turns=1.6):
    """Завиток облака: спираль у внешнего кольца, side — зеркальность."""
    a0=math.radians(rot+side*20); ox,oy=cx+R*.68*math.cos(a0),cy+R*.68*math.sin(a0); pts=[]
    for i in range(61):
        t=i/60; r=R*.2*(1-t*.88); a=math.radians(rot+180)-side*t*turns*2*math.pi
        pts.append((ox+r*math.cos(a),oy+r*math.sin(a)))
    base=math.radians(rot); return P([(cx+R*.3*math.cos(base),cy+R*.3*math.sin(base))]+pts)
def cloud(cx,cy,R,w,c):
    s=f'<g fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"><circle cx="{cx}" cy="{cy}" r="{R*.96:.1f}"/><circle cx="{cx}" cy="{cy}" r="{R*.26:.1f}"/>'
    for q in range(4):
        for side in(-1,1): s+=f'<path d="{volute(cx,cy,R,side,q*90+45)}"/>'
        a=math.radians(q*90); s+=f'<path d="{P([(cx+R*k*math.cos(a),cy+R*k*math.sin(a)) for k in(.26,.96)])}"/>'
    return s+f'</g><circle cx="{cx}" cy="{cy}" r="{R*.12:.1f}" fill="{c}"/>'
def svg(n,w,h,b): (O/n).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{b}</svg>')
# карниз: круглые торцы черепицы, между ними вогнутые плоские черепицы
svg('eave.svg',96,88,f'<path d="M0 0H96V20Q88 34 84 34H12Q8 34 0 20Z" fill="{RED}"/><circle cx="48" cy="44" r="42" fill="{RED}"/>'+cloud(48,44,37,2.4,INK))
svg('tile.svg',400,400,cloud(200,200,196,8,INK))
# доспех: ряды пластин с заклепками и шнурами
b=''
for r in range(4):
    for c in range(4):
        x,y=8+c*97,8+r*97
        b+=f'<rect x="{x}" y="{y}" width="93" height="93" rx="6" fill="none" stroke="{INK}" stroke-width="8"/>'+''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="6" fill="{INK}"/>' for dx,dy in((24,24),(69,24),(24,69),(69,69)))+f'<path d="M{x+46.5} {y+34}v26" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
svg('armor.svg',400,400,b)
# план гробницы сверху: две прямоугольные стены и ступенчатый холм в южной части
r=lambda x,y,w,h,sw:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="{INK}" stroke-width="{sw}"/>'
svg('plan.svg',400,400,r(92,4,216,392,8)+r(142,66,116,268,8)+''.join(r(160+k,236+k,80-2*k,80-2*k,5) for k in(0,12,24))+f'<rect x="194" y="270" width="12" height="12" fill="{INK}"/>')
# пояс из пластин доспеха: внахлест, с заклепками
def plate(c): return f'<path d="M2 1.5H30V18Q30 22.5 25.5 22.5H6.5Q2 22.5 2 18Z" fill="none" stroke="{c}" stroke-width="2"/>'+''.join(f'<circle cx="{x}" cy="{y}" r="1.7" fill="{c}"/>' for x in(8.5,23.5) for y in(7.5,16.5))
svg('plates-sand.svg',32,24,plate('#e8d6b0'))
svg('plates-ink.svg',32,24,plate(INK))
