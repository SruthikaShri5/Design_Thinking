@echo off
echo Testing Backend Endpoints...
echo.

echo 1. Testing root endpoint...
curl -s http://localhost:8000/ 
echo.
echo.

echo 2. Testing /docs endpoint...
curl -s -o nul -w "Status: %%{http_code}\n" http://localhost:8000/docs
echo.

echo 3. Testing /api/auth/register endpoint (POST)...
curl -X POST http://localhost:8000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"quicktest@test.com\",\"password\":\"test123\",\"full_name\":\"Test User\",\"role\":\"student\",\"sector\":\"technology\",\"graduation_year\":2020,\"skills\":[\"Python\"],\"interests\":[\"AI\"],\"looking_for\":[\"networking\"],\"company\":\"\",\"position\":\"\"}"
echo.
echo.

echo 4. Testing /api/auth/login endpoint (POST)...
curl -X POST http://localhost:8000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"admin@rootsreconnect.com\",\"password\":\"admin123\"}"
echo.
echo.

echo Done!
pause
