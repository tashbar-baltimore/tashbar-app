@echo off
rem Kriyah adult pilot launcher. Examples:  START-PILOT status   START-PILOT dry-run   START-PILOT record V1
setlocal
cd /d "%~dp0"
if not exist .venv\Scripts\python.exe ( echo Run SETUP-LAPTOP.bat first. & pause & exit /b 1 )
if "%~1"=="" (
  .venv\Scripts\python.exe pilot.py status
  echo.
  echo Steps: verify ^| dry-run ^| team ^| session V1 --havara yeshivish --delete-by YYYY-MM-DD ^| record V1 ^| finish V1 ^| listeners ^| score ^| export ^| delete V1
  pause
) else (
  .venv\Scripts\python.exe pilot.py %*
  pause
)
