@echo off
chcp 65001 >nul
title Thiep cuoi - server local
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Chua cai Python. Tai tai https://www.python.org/downloads/ ^(tick "Add Python to PATH"^)
  pause
  exit /b 1
)
python server\server.py --open %*
pause
