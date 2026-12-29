"""Сборка index.html: логотип, отпечатки, неразрывные пробелы."""
import re,pathlib,sys
sys.path.insert(0,str(pathlib.Path(__file__).parent)); import prints
R=pathlib.Path(__file__).resolve().parents[1]
s=(R/'src/index.src.html').read_text()
def nb(t):
    for _ in range(2): t=re.sub(r'(?<![\w-])([А-Яа-яA-Za-z]{1,2}|для|без|или|при|под|над|все|что|как|они) (?=\S)','\\1\u00a0',t)
    t=re.sub(r'(\d) (?=[А-Яа-я])','\\1\u00a0',t); return re.sub(r' (—|бы|же|ли)(?=\W)','\u00a0\\1',t)
h,b=s.split('<body>'); b=''.join(x if x.startswith('<') else nb(x) for x in re.split(r'(<[^>]+>)',b)); s=h+'<body>'+b
s=s.replace('{{DEFS}}',prints.defs()).replace('{{WALL}}',prints.wall()).replace('{{LOGO}}',(R/'assets/img/logo-nen-mts.svg').read_text())
(R/'index.html').write_text(s)
