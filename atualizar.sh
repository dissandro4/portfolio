#!/bin/sh
# Copia a pasta "site" para cá, ajusta para o endereço público e envia ao GitHub.
set -e
cd "$(dirname "$0")"
rsync -a --delete --exclude .git --exclude .DS_Store --exclude atualizar.sh --exclude README.md --exclude .nojekyll --exclude .gitignore --exclude capa.jpg \
  --exclude 'img/skillastrum-[67].webp' --exclude img/tecelagem-eco.webp --exclude 'img/noun-[123].webp' --exclude 'img/oneplug-[23].webp' --exclude img/obscura-iris.webp ../site/ ./
python3 - <<'P'
import re
URL='https://dissandro4.github.io/portfolio/'   # trocar aqui quando houver domínio
s=open('index.html').read()
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
d='Software, inteligência artificial, livros e fotografia. Vinte e duas criações, da ideia ao produto.'
s=s.replace('<meta name="theme-color"',f'''<meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:title" content="Dissandro Santos"><meta property="og:description" content="{d}"><meta property="og:url" content="{URL}"><meta property="og:image" content="{URL}capa.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230b0b0c'/%3E%3Ccircle cx='16' cy='16' r='9' fill='none' stroke='%23e8c678' stroke-width='3'/%3E%3C/svg%3E">
<meta name="theme-color"''',1)
assert 'og:image' in s
open('index.html','w').write(s)
P
git add -A
if git diff --cached --quiet; then echo "Nada mudou."; else git commit -qm "${1:-Atualiza o portfólio}

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git push -q -u origin main; echo "Enviado."; fi
