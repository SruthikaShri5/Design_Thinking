@echo off
echo ========================================
echo   RootsReconnect - System Check
echo ========================================
echo.

echo Checking system requirements...
echo.

REM Check Python
echo [1/5] Checking Python...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python not found! Please install Python 3.8+
) else (
    python --version
    echo ✅ Python installed
)
echo.

REM Check Node.js
echo [2/5] Checking Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found! Please install Node.js 14+
) else (
    node --version
    echo ✅ Node.js installed
)
echo.

REM Check npm
echo [3/5] Checking npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm not found! Please install npm
) else (
    npm --version
    echo ✅ npm installed
)
echo.

REM Check backend files
echo [4/5] Checking backend files...
if exist "python-backend\app\main.py" (
    echo ✅ Backend files found
) else (
    echo ❌ Backend files missing!
)
echo.

REM Check frontend files
echo [5/5] Checking frontend files...
if exist "frontend-react\package.json" (
    echo ✅ Frontend files found
) else (
    echo ❌ Frontend files missing!
)
echo.

echo ========================================
echo   Port Check
echo ========================================
echo.

echo Checking if ports are available...
netstat -ano | findstr ":8000" >nul 2>&1
if %errorlevel% equ 0 (
    echo ⚠️  Port 8000 is in use (Backend port)
    echo    You may need to stop the existing process
) else (
    echo ✅ Port 8000 is available
)

netstat -ano | findstr ":3000" >nul 2>&1
if %errorlevel% equ 0 (
    echo ⚠️  Port 3000 is in use (Frontend port)
    echo    You may need to stop the existing process
) else (
    echo ✅ Port 3000 is available
)
echo.

echo ========================================
echo   Backend Dependencies
echo ========================================
echo.

if exist "python-backend\requirements.txt" (
    echo Checking Python packages...
    cd python-backend
    pip list | findstr "fastapi" >nul 2>&1
    if %errorlevel% equ 0 (
        echo ✅ FastAPI installed
    ) else (
        echo ❌ FastAPI not installed
        echo    Run: pip install -r requirements.txt
    )
    
    pip list | findstr "uvicorn" >nul 2>&1
    if %errorlevel% equ 0 (
        echo ✅ Uvicorn installed
    ) else (
        echo ❌ Uvicorn not installed
        echo    Run: pip install -r requirements.txt
    )
    cd ..
) else (
    echo ❌ requirements.txt not found
)
echo.

echo ========================================
echo   Frontend Dependencies
echo ========================================
echo.

if exist "frontend-react\node_modules" (
    echo ✅ Node modules installed
) else (
    echo ❌ Node modules not installed
    echo    Run: cd frontend-react ^&^& npm install
)
echo.

echo ========================================
echo   Summary
echo ========================================
echo.
echo If all checks passed, you can run:
echo   start-app.bat
echo.
echo Or manually:
echo   Terminal 1: cd python-backend ^&^& python -m uvicorn app.main:app --reload --port 8000
echo   Terminal 2: cd frontend-react ^&^& npm start
echo.
echo For detailed testing instructions, see TEST_AUTH.md
echo For fix summary, see AUTH_FIX_SUMMARY.md
echo.
pause
