#!/bin/bash
set -eo pipefail
f=node_modules/@ffmpeg-installer/linux-x64/ffmpeg
$f -loglevel error -f image2pipe -framerate 240 -i - -vf 'format=yuv420p,tmix=frames=4,select=eq(mod(n\,4)\,3)' -vsync 0 -f rawvideo - | $f -loglevel error -y -f rawvideo -pix_fmt yuv420p -s 1080x1920 -framerate 60 -i - -vf 'noise=alls=4:allf=t+u' -c:v libx264 -preset veryfast -b:v 14M -minrate 14M -maxrate 14M -bufsize 14M -x264-params nal-hrd=cbr -pix_fmt yuv420p out/video.mp4
