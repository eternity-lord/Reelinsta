#!/bin/bash
set -eu
mkdir -p out/media
for i in assets/recordings/*.mp4; do
 node_modules/@ffmpeg-installer/linux-x64/ffmpeg -loglevel error -y -i "$i" -vf fps=60 -an -c:v libvpx-vp9 -threads 6 -row-mt 1 -speed 5 -crf 15 -b:v 0 -g 30 "out/media/$(basename "$i" .mp4).webm"
done
