@echo off
cd /d "%~dp0"
where ffmpeg || exit /b 1
python -m venv .venv || exit /b 1
.venv\Scripts\python -m pip install -r requirements.txt || exit /b 1
.venv\Scripts\python -m playwright install chromium
