@echo off
cd /d "%~dp0"
echo Dang khoi dong Arcana Viet Tarot tai http://127.0.0.1:3456 ...
start "" http://127.0.0.1:3456
node server.js
pause
