#!/bin/bash
# usage: bash tools/finish.sh <storyFrames N> <mascot.png> <out.mp4>   (frames/f0000..f(N-1) rendered; tools/cues.py + work/music.json present)
set -e
N=$1; MASCOT=$2; OUT=$3
export TOTAL_FRAMES=$((N + 54))
python3 tools/endcard.py $((N - 1)) $MASCOT
python3 tools/cues.py
python3 tools/music_lib.py "$(cat work/music.json)"
python3 tools/mix.py
ffmpeg -v error -y -framerate 30 -i frames/f%04d.jpg -i work/mix.wav -c:v libx264 -profile:v main -level 4.1 -pix_fmt yuv420p -crf 18 -preset veryfast -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
# post-audit contact sheets: every 8th frame, 40 per sheet
mkdir -p audit; rm -f audit/*.jpg
ls frames/f*.jpg | awk 'NR % 8 == 1' > work/every8.txt
split -l 40 -d work/every8.txt work/chunk_
for c in work/chunk_*; do python3 tools/sheet.py x audit/sheet_$(basename $c).jpg 8 $(cat $c) >/dev/null; done
rm -f work/chunk_*
# freeze / black check
ffmpeg -v info -i "$OUT" -vf "freezedetect=n=0.001:d=0.6,blackdetect=d=0.2:pix_th=0.05" -an -f null - 2>&1 | grep -E "freeze_start|black_start" || echo "no freeze/black"
ls audit
