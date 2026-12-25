@echo off
rem Kriyah adult pilot: installs the kit on the pilot laptop from the copied bundle. Works OFFLINE. No voice, no data.
rem Before: install installers\python-3.13.17-amd64.exe (tick "Add python.exe to PATH") and installers\node-v22.24.0-x64.msi.
setlocal
cd /d "%~dp0"
if not exist "%~dp0..\pilot-bundle\wheels" ( echo Put the pilot-bundle folder next to this kit folder first. & pause & exit /b 1 )
py -3.13 -m venv .venv || ( echo Python 3.13 is not installed. & pause & exit /b 1 )
.venv\Scripts\python.exe -m pip install --no-index --find-links "%~dp0..\pilot-bundle\wheels" --no-deps --require-hashes -r requirements-windows.txt || ( echo Install failed: nothing else was changed. & pause & exit /b 1 )
.venv\Scripts\python.exe pilot.py --self-test
echo.
echo Next: START-PILOT verify   then   START-PILOT dry-run
pause
