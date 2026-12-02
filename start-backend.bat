@echo off
echo Starting RootsReconnect Backend...
echo.
cd python-backend
python -m uvicorn app.main:app --reload --port 8000
