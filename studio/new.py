import shutil
import sys
from pathlib import Path

if len(sys.argv) != 2:
    raise SystemExit('Usage: python studio/new.py Project_Name')
project = Path(sys.argv[1])
shutil.copytree(Path(__file__).resolve().parent / 'template', project,
                ignore=shutil.ignore_patterns('__pycache__', '.venv'))
for folder in 'videos images music sfx models textures fonts logos'.split():
    (project / 'assets' / folder).mkdir(parents=True)
for folder in ('src/scenes', 'output'):
    (project / folder).mkdir()
