@echo off
echo ========================================
echo   RootsReconnect - LLM Setup
echo ========================================
echo.

echo [1/3] Installing LLM dependencies...
cd python-backend
pip install google-generativeai==0.3.2 openai==1.6.1 anthropic==0.8.1

echo.
echo [2/3] LLM API Key Setup Instructions:
echo.
echo 🔥 GOOGLE GEMINI (FREE):
echo    1. Go to: https://makersuite.google.com/app/apikey
echo    2. Sign in with Google account
echo    3. Click "Create API Key"
echo    4. Copy the key and add to .env file
echo.
echo 💰 OPENAI GPT-4 (PAID):
echo    1. Go to: https://platform.openai.com/api-keys
echo    2. Sign up/login
echo    3. Add payment method
echo    4. Create API key
echo    5. Copy key to .env file
echo.
echo 🤖 ANTHROPIC CLAUDE (PAID):
echo    1. Go to: https://console.anthropic.com/
echo    2. Sign up/login
echo    3. Add payment method
echo    4. Create API key
echo    5. Copy key to .env file
echo.

echo [3/3] Opening .env file for editing...
timeout /t 2 /nobreak >nul
notepad .env

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo ✅ LLM libraries installed
echo ✅ .env file opened for API key setup
echo.
echo NEXT STEPS:
echo 1. Add at least one API key to .env file
echo 2. Save and close .env file
echo 3. Restart the backend server
echo 4. Test AI chat in the app!
echo.
echo TIP: Start with free Gemini API key
echo.
pause