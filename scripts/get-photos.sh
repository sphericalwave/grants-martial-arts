#!/bin/sh
# Downloads the photos listed in _data/photos.yml that aren't in images/photos yet.
# Needs cwebp (brew install webp). The Drive folder must be shared by link.
set -e
cd "$(dirname "$0")/.."
mkdir -p images/photos
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT

awk '$2 == "number:" { gsub(/"/, "", $3); n = $3 } $1 == "drive:" { print n, $2 }' _data/photos.yml |
while read -r number id; do
  out="images/photos/$number"
  [ -f "$out.webp" ] && [ -f "$out-small.webp" ] && continue
  curl -sSfL --retry 3 "https://drive.google.com/thumbnail?id=$id&sz=s2048" -o "$tmp"
  cwebp -quiet -q 75 -resize 0 800 "$tmp" -o "$out-small.webp"
  cwebp -quiet -q 78 -resize 0 1400 "$tmp" -o "$out.webp"
  echo "$number"
done
