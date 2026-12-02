@echo off
echo ========================================
echo   RootsReconnect - Development Server
echo ========================================
echo.

echo Starting Backend Server...
start "Backend" cmd /k "cd python-backend && python -m uvicorn app.main:app --reload --port 8000"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "Frontend" cmd /k "cd frontend-react && npm start"

echo.
echo ========================================
echo   Servers Starting...
echo ========================================
echo.
echo ✅ Backend: http://localhost:8000
echo ✅ Frontend: http://localhost:3000
echo ✅ API Docs: http://localhost:8000/docs
echo.
echo Press any key to close this window...
pause >nul