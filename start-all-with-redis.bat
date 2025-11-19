@echo off
REM Redis Setup and Services Start Script
REM This script helps you setup Redis and start all services with HTTPS

echo.
echo ====================================
echo  Kaizen Fitness Tracker - Full Setup
echo ====================================
echo.

REM Kill any existing processes on ports 8081-8083
echo [INFO] Clearing existing processes on ports 8081-8083...
for /L %%p in (8081,1,8083) do (
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :%%p') do (
        echo Killing process %%a on port %%p
        taskkill /F /PID %%a >nul 2>&1
    )
)

REM Check if Docker is installed
where docker >nul 2>nul
if %errorlevel% neq 0 (
    echo [WARNING] Docker not found. Redis setup will be skipped.
    echo [INFO] To use Redis, install Docker or Redis manually.
    echo.
    pause
) else (
    echo [INFO] Starting Redis container...
    docker run -d -p 6379:6379 --name kaizen-redis redis:alpine 2>nul
    if %errorlevel% equ 0 (
        echo [SUCCESS] Redis started on port 6379
    ) else (
        echo [INFO] Checking if Redis is already running...
        docker ps | findstr kaizen-redis >nul 2>nul
        if %errorlevel% equ 0 (
            echo [INFO] Redis is already running
        ) else (
            echo [ERROR] Could not start Redis
        )
    )
)

echo.
echo [INFO] Starting Auth Service (Port: 8081 - HTTP)...
cd backend\auth-service
start "Auth Service" cmd /k "mvn clean spring-boot:run"

echo [INFO] Starting Workout Service (Port: 8082 - HTTP)...
cd ..\workout-service
start "Workout Service" cmd /k "mvn clean spring-boot:run"

echo [INFO] Starting Diet Service (Port: 8083 - HTTP)...
cd ..\diet-service
start "Diet Service" cmd /k "mvn clean spring-boot:run"

cd ..\..\

echo.
echo ====================================
echo  Services Starting...
echo ====================================
echo.
echo Auth Service:    http://localhost:8081
echo Workout Service: http://localhost:8082
echo Diet Service:    http://localhost:8083
echo Redis:           localhost:6379
echo.
echo [NOTE] Running in HTTP mode (No SSL issues)
echo [NOTE] First startup may take 2-3 minutes
echo.
pause
