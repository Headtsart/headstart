@echo off
REM Double-click this file to run HeadStart on your computer.
REM It starts a small local web server and opens the app in your browser.
REM Close this black window to stop the server.
cd /d "%~dp0"
echo Starting HeadStart at http://localhost:8000
echo Close this window to stop it.
start "" "http://localhost:8000"
python -m http.server 8000 --bind 127.0.0.1
if errorlevel 1 (
  echo.
  echo Could not start. Make sure Python is installed: https://www.python.org/downloads/
  pause
)
