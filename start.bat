@echo off
echo ========================================
echo   CyberShield Frontend - Local Server
echo ========================================
echo.
echo Starting server on http://localhost:8000
echo Press Ctrl+C to stop the server
echo.

python -m http.server 8000

pause

