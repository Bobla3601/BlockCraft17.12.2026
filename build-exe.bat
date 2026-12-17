@echo off
cd /d "%~dp0"
call npm install || goto end
call npm run dist || goto end
echo Gotovo: dist\BlockCraft.exe
:end
pause
