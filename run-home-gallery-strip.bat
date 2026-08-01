@echo off
setlocal
cd /d "%~dp0"

where py >nul 2>nul
if %errorlevel%==0 (
  py -3 add-home-gallery-strip.py
) else (
  python add-home-gallery-strip.py
)

echo.
pause
