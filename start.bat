@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js tidak ditemukan di PATH. Muat Node.js dari https://nodejs.org
  pause
  exit /b 1
)
if not defined PORT start "" http://localhost:3757
node serve.js
if errorlevel 1 pause
