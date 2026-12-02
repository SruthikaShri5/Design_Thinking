@echo off
echo ========================================
echo    RootsReconnect Full-Stack Setup
echo ========================================
echo.

echo [1/3] Installing Backend Dependencies...
cd python-backend
pip install -r requirements.txt
cd ..

echo [2/3] Installing Frontend Dependencies...
cd frontend-react
npm install
cd ..

echo [3/3] Starting Services...
echo.

echo Starting Backend API Server...
start "Backend" cmd /k "cd python-backend && uvicorn app.main:app --reload --port 8000"

timeout /t 3 /nobreak > nul

echo Starting React Frontend...
start "Frontend" cmd /k "cd frontend-react && npm start"

echo.
echo ========================================
echo   RootsReconnect Full-Stack Ready!
echo ========================================
echo.
echo Backend API: http://localhost:8000
echo Frontend UI: http://localhost:3000
echo API Docs: http://localhost:8000/docs
echo.
echo Press any key to exit...
pause > nul