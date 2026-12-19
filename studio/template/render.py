import json
import os
import subprocess
from pathlib import Path


def render(preview=False):
    from playwright.sync_api import sync_playwright
    root = Path(__file__).resolve().parent
    os.chdir(root)
    c = json.loads(Path('config.json').read_text(encoding='utf8'))
    fps = min(30, c['fps']) if preview else c['fps']
    scale = c['previewScale'] if preview else 1
    dest = Path('output') / ('preview.mp4' if preview else 'final.mp4')
    dest.parent.mkdir(exist_ok=True)
    cmd = ['ffmpeg', '-y', '-f', 'image2pipe', '-framerate', str(fps), '-c:v', 'png', '-i', '-']
    if c['audio']:
        cmd += ['-i', c['audio'], '-map', '0:v', '-map', '1:a:0', '-af', 'apad', '-shortest', '-c:a', 'aac', '-b:a', '192k']
    cmd += ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', str(c['crf']), '-movflags', '+faststart', str(dest)]
    data = {p.stem: json.loads(p.read_text(encoding='utf8')) for p in Path('data').glob('*.json')}
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(viewport={k: c[k] for k in ('width','height')}, device_scale_factor=scale)
        page.goto((root/'src/index.html').as_uri())
        page.evaluate('d => window.project = d', dict(data, config=c))
        page.evaluate('document.fonts.ready')
        with subprocess.Popen(cmd, stdin=subprocess.PIPE) as encoder:
            for i in range(round(fps*c['duration'])):
                page.evaluate('t => window.seek(t)', i/fps)
                encoder.stdin.write(page.screenshot())
        if encoder.returncode:
            raise SystemExit(encoder.returncode)
        browser.close()


if __name__ == '__main__':
    render()
