@echo off
echo ========================================
echo   RootsReconnect - Quick Start
echo ========================================
echo.

echo [1/3] Checking Python backend...
cd python-backend
if not exist "app\main.py" (
    echo ERROR: Backend files not found!
    pause
    exit /b 1
)

echo [2/3] Starting Backend Server on port 8000...
start "RootsReconnect Backend" cmd /k "python -m uvicorn app.main:app --reload --port 8000"
timeout /t 3 /nobreak >nul

echo [3/3] Starting React Frontend on port 3000...
cd ..\frontend-react
if not exist "package.json" (
    echo ERROR: Frontend files not found!
    pause
    exit /b 1
)

start "RootsReconnect Frontend" cmd /k "npm start"

echo.
echo ========================================
echo   Services Starting...
echo ========================================
echo.
echo Backend API:  http://localhost:8000
echo API Docs:     http://localhost:8000/docs
echo Frontend:     http://localhost:3000
echo.
echo Press any key to open the application...
pause >nul

start http://localhost:3000

echo.
echo Application opened in browser!
echo Close this window when done.
echo.
pause
