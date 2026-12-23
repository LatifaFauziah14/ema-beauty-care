@echo off
cd /d "%~dp0"
set PORT=8000

py -3 --version >nul 2>&1
if %errorlevel%==0 goto serve_py

python --version >nul 2>&1
if %errorlevel%==0 goto serve_python

echo Python not found. Opening index.html directly...
start "" "%~dp0index.html"
exit /b 0

:serve_py
echo Starting EMA Beauty Care at http://localhost:%PORT%
echo Close this window to stop the server.
start "" /min cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:%PORT%"
py -3 -m http.server %PORT%
exit /b 0

:serve_python
echo Starting EMA Beauty Care at http://localhost:%PORT%
echo Close this window to stop the server.
start "" /min cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:%PORT%"
python -m http.server %PORT%
exit /b 0
