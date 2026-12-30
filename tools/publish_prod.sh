#!/bin/bash
# Боевая версия для разработчицы НЭН: ветка prod в этом же репозитории (GitHub Pages показывает main).
# Без noindex; адрес страницы берется из tools/page-url.txt, если файла нет — __PAGE_URL__.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; REPO="NancyKhacha/nen-mts-terracotta"
python3 "$ROOT/tools/build.py"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
git clone -q --depth 1 --no-single-branch "https://github.com/$REPO" "$TMP"; cd "$TMP"
git config user.name "$(git -C "$ROOT" config user.name)"; git config user.email "$(git -C "$ROOT" config user.email)"
if git show-ref -q refs/remotes/origin/prod; then git checkout -q prod; else git checkout -q --orphan prod; fi
find "$TMP" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -R "$ROOT/index.html" "$ROOT/styles.css" "$ROOT/app.js" "$ROOT/assets" .; cp "$ROOT/tools/README.prod.md" README.md
rm -f assets/img/logo-nen-mts-gim.svg # логотип уже вшит в index.html
python3 - "$ROOT" <<'P'
import sys,pathlib,hashlib
u=pathlib.Path(sys.argv[1],'tools/page-url.txt'); u=u.read_text().strip().rstrip('/') if u.exists() else '__PAGE_URL__'
p=pathlib.Path('index.html'); s=p.read_text(); v=hashlib.sha1(b''.join(pathlib.Path(f).read_bytes() for f in('styles.css','app.js'))).hexdigest()[:8]
for a,b in (('<meta name="robots" content="noindex, nofollow">',f'<link rel="canonical" href="{u}/">\n<meta property="og:url" content="{u}/">'),
  ('https://nancykhacha.github.io/nen-mts-terracotta/',u+'/'),('href="styles.css"',f'href="styles.css?v={v}"'),('src="app.js"',f'src="app.js?v={v}"')):
    assert s.count(a)==1,a; s=s.replace(a,b)
p.write_text(s)
P
git add -A; if git diff --cached --quiet; then echo "Изменений нет"; exit 0; fi
git commit -q -m "${1:-Боевая версия}" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
git push -q -u origin prod; echo "https://github.com/$REPO/tree/prod"
