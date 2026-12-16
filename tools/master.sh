#!/bin/bash
set -e
f=node_modules/@ffmpeg-installer/linux-x64/ffmpeg
$f -loglevel error -y -i out/mix.wav -af "loudnorm=I=-14:TP=-1:LRA=11:measured_I=-20.31:measured_TP=-1.62:measured_LRA=2.20:measured_thresh=-30.43:offset=0.21,aformat=sample_rates=48000:channel_layouts=stereo,alimiter=limit=0.848:attack=1:release=60:level=0,volume=${1:-0}dB" -c:a aac -b:a 192k -ar 48000 out/master.m4a
$f -i out/master.m4a -af ebur128=peak=true -f null - 2>&1|tail -13
