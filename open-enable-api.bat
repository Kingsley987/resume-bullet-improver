@echo off
echo.
echo ========================================
echo   Opening Generative Language API Page
echo ========================================
echo.
echo This will open the page where you can enable the API.
echo.
echo IMPORTANT:
echo 1. Select the SAME project as your API key
echo 2. Click the ENABLE button
echo 3. Wait 1-2 minutes
echo 4. Run: npm run test-api
echo.
echo Press any key to open the page...
pause > nul

start https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com

echo.
echo Page opened in your browser!
echo.
echo After enabling the API:
echo 1. Wait 1-2 minutes
echo 2. Run: npm run test-api
echo 3. You should see SUCCESS message
echo.
pause
