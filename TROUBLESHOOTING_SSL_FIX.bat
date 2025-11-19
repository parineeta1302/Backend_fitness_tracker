@echo off
echo ===================================================
echo  Kaizen SSL Certificate Fixer
echo ===================================================
echo.
echo This script will open the backend URLs in your default browser.
echo.
echo INSTRUCTIONS:
echo 1. For each tab that opens:
echo 2. Click "Advanced" or "More Information"
echo 3. Click "Proceed to localhost (unsafe)" or "Accept Risk"
echo 4. Once you see a white page or error message, close the tab.
echo.
echo Press any key to open the URLs...
pause >nul

start https://localhost:8081/auth/test
start https://localhost:8082/api/workouts
start https://localhost:8083/api/diets

echo.
echo Done! After accepting the certificates, try Signup/Login again.
echo.
pause
