@echo off
echo Starting Prashikshan Platform...
echo.

echo Step 1: Starting Backend Server...
cd /d "C:\SIH 25\server"
echo Current directory: %CD%
echo Starting backend server...
start "Backend Server" cmd /k "npm start"

echo.
echo Step 2: Waiting 10 seconds for backend to start...
timeout /t 10 /nobreak > nul

echo Step 3: Starting Frontend Client...
cd /d "C:\SIH 25\client"
echo Current directory: %CD%
echo Starting frontend client...
start "Frontend Client" cmd /k "npm start"

echo.
echo Both servers are starting in separate windows...
echo.
echo Backend Server: http://localhost:5000
echo Frontend Website: http://localhost:3000
echo.
echo The website will open automatically in your browser!
echo.
echo Press any key to exit this launcher...
pause > nul
