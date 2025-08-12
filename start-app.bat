@echo off
echo ===================================
echo Posteamelo - Starting Application
echo ===================================

echo Installing dependencies...
call npm run install:all

echo.
echo Starting servers...
call npm start
