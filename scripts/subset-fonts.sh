#!/bin/sh
# Урезает Tektur до букв и знаков, которые нужны сайту: scripts/subset-fonts.sh
# Полные файлы лежат в lib/fonts/source. Понадобился другой знак: добавьте его здесь и запустите ещё раз.
# Инструменты: pip install fonttools brotli
set -eu
cd "$(dirname "$0")/../lib/fonts"

# Латиница, русский, украинский, белорусский, кавычки, тире, валюты, стрелки, знаки сравнения
chars="U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+0401,U+0404,U+0406-0407,U+040E,U+0410-044F,U+0451,U+0454,U+0456-0457,U+045E,U+0490-0491,U+2009,U+2010-2015,U+2018-201A,U+201C-201E,U+2020-2022,U+2026,U+202F,U+2030,U+2032-2033,U+2039-203A,U+2044,U+20AC,U+20BD,U+2116,U+2122,U+2190-2199,U+2212,U+2215,U+2248,U+2260,U+2264-2265"
features="kern,mark,mkmk,ccmp,locl,liga,calt,rvrn,rlig,tnum,lnum,pnum,frac,numr,dnom,case"
for style in Regular Bold; do
	pyftsubset "source/Tektur-$style.ttf" --unicodes="$chars" --layout-features="$features" --no-hinting --flavor=woff2 --output-file="Tektur-$style.woff2"
done
