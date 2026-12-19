"""Read the bundled reference manuals without installing or running the pack."""
import sys
from pathlib import Path
from zipfile import ZipFile

sys.stdout.reconfigure(encoding='utf-8')
with ZipFile(Path(__file__).resolve().parents[1] / 'video-editing-skills-pack.zip') as pack:
    manuals = {Path(p).parent.name: p for p in pack.namelist() if p.endswith('/SKILL.md')}
    for name in sys.argv[1:] or sorted(manuals):
        if name not in manuals:
            raise SystemExit(f'Unknown skill: {name}')
        text = pack.read(manuals[name]).decode('utf-8-sig')
        if sys.argv[1:]:
            print(manuals[name], text, sep='\n')
        else:
            desc = text.partition('description:')[2].split('\n---')[0].strip().lstrip('> |\n')
            print(name, ' '.join(desc.split())[:180], sep=' — ')
