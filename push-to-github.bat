@echo off
echo.
echo ========================================
echo   Push to GitHub Helper
echo ========================================
echo.
echo This script will help you push your code to GitHub.
echo.
echo IMPORTANT: Make sure you've created a repository on GitHub first!
echo Go to: https://github.com/new
echo.
echo ========================================
echo.

set /p username="Enter your GitHub username: "
set /p reponame="Enter your repository name (e.g., resume-bullet-improver): "

echo.
echo ========================================
echo   Connecting to GitHub...
echo ========================================
echo.

git remote add origin https://github.com/%username%/%reponame%.git
git branch -M main

echo.
echo ========================================
echo   Pushing to GitHub...
echo ========================================
echo.

git push -u origin main

echo.
echo ========================================
echo   Done!
echo ========================================
echo.
echo Your code is now on GitHub!
echo Visit: https://github.com/%username%/%reponame%
echo.
pause
