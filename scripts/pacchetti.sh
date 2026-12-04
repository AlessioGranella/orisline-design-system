#!/bin/sh
# Rigenera gli zip scaricabili e copia il brand book, così non vanno fuori sincrono.
set -e
cd "$(dirname "$0")/../public/brand"
mkdir -p zip
rm -f zip/orisline-marchio.zip zip/orisline-favicon.zip zip/orisline-font.zip zip/orisline-icone.zip
zip -qr zip/orisline-marchio.zip loghi
zip -qr zip/orisline-favicon.zip favicon
zip -qr zip/orisline-font.zip font
zip -qr zip/orisline-icone.zip icone
[ -f ../../../Brandbook/OrisLine_Brandbook_v0.3.pdf ] && cp ../../../Brandbook/OrisLine_Brandbook_v0.3.pdf . || true
echo "pacchetti: $(ls zip | wc -l | tr -d ' ') zip"
