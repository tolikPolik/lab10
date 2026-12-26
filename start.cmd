@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Install Node.js first, then run this file again.
 pause
 exit /b 1
)
call npm ci --no-audit --no-fund
if errorlevel 1 (
 echo Installation failed. See the error above.
 pause
 exit /b 1
)
call npm run dev -- --open
pause
