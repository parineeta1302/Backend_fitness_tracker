@echo off
echo =====================================
echo    KAIZEN FITNESS TRACKER STARTUP    
echo =====================================
echo.

REM Kill any existing processes on ports 8081-8083
echo [1/6] Clearing existing processes...
for /L %%p in (8081,1,8083) do (
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :%%p') do (
        echo Killing process %%a on port %%p
        taskkill /F /PID %%a >nul 2>&1
    )
)

echo [2/6] Testing MySQL connection...
mysql -u root -p"Pingi_lalli*8" -e "SELECT 'MySQL OK' as status;" 2>nul
if %errorlevel% neq 0 (
    echo ERROR: MySQL connection failed! Please check if MySQL is running.
    pause
    exit /b 1
)

echo [3/6] Starting Auth Service (Port 8081)...
start "Auth Service" cmd /c "cd /d C:\Users\Aavishka\OneDrive\Desktop\miu\backend\auth-service && mvn spring-boot:run"

echo [4/6] Waiting for Auth Service to start...
timeout /t 15 /nobreak >nul

echo [5/6] Testing Auth Service...
powershell -Command "try { Invoke-RestMethod -Uri 'http://localhost:8081/api/auth/signup' -Method POST -ContentType 'application/json' -Body '{\"username\":\"testuser\",\"email\":\"test@example.com\",\"password\":\"password123\"}' } catch { Write-Host 'Auth service not ready yet' }"

echo.
echo =====================================
echo   MANUAL COMMANDS FOR EACH SERVICE   
echo =====================================
echo.
echo AUTH SERVICE (Port 8081):
echo cd "C:\Users\Aavishka\OneDrive\Desktop\miu\backend\auth-service"
echo mvn spring-boot:run
echo.
echo WORKOUT SERVICE (Port 8082):
echo cd "C:\Users\Aavishka\OneDrive\Desktop\miu\backend\workout-service"  
echo mvn spring-boot:run
echo.
echo DIET SERVICE (Port 8083):
echo cd "C:\Users\Aavishka\OneDrive\Desktop\miu\backend\diet-service"
echo mvn spring-boot:run
echo.
echo FRONTEND:
echo cd "C:\Users\Aavishka\OneDrive\Desktop\miu"
echo npm start
echo.
echo =====================================
echo Auth service is running on port 8081
echo =====================================
pause