"""Картинка превью для соцсетей: assets/img/og-soldiers.jpg, 1200×630. Цветной генерал и логотипы, без текста.
Запуск: python3 tools/make_og.py (нужен Google Chrome)."""
import pathlib,subprocess,tempfile
from PIL import Image
R=pathlib.Path(__file__).resolve().parents[1]; logo=(R/'assets/img/logo-nen-mts.svg').read_text()
html=f'''<!doctype html><meta charset="utf-8"><style>body{{margin:0;background:#0d0a09}}
.og{{position:relative;width:1200px;height:630px;overflow:hidden}}
.og>img{{position:absolute;left:0;top:-30px;width:1200px}}
.logo{{position:absolute;left:48px;top:40px}} .logo svg{{display:block;height:88px;width:auto}}</style>
<div class="og"><img src="{(R/'assets/img/color.webp').as_uri()}"><div class="logo">{logo}</div></div>'''
with tempfile.TemporaryDirectory() as t:
    t=pathlib.Path(t); (t/'og.html').write_text(html)
    subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless=new',f'--user-data-dir={t}/p','--no-first-run','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files','--force-device-scale-factor=2','--window-size=1200,630','--virtual-time-budget=4000',f'--screenshot={t}/s.png',(t/'og.html').as_uri()],check=True,capture_output=True,timeout=50)
    im=Image.open(t/'s.png').convert('RGB').resize((1200,630),Image.LANCZOS); im.save(R/'assets/img/og-soldiers.jpg',quality=90,optimize=True,progressive=True)
