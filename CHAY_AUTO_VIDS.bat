@echo off
chcp 65001 >nul
cd /d "d:\pixel-yt"
python channel\scripts\auto_vids.py %*
echo.
pause
