@echo off
REM Food Waste Zero-Point Planner - Quick Start Script

echo.
echo ===============================================
echo 🍽️  Food Waste Zero-Point Planner
echo ===============================================
echo.

REM Check if node is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install it from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found: $(node --version)
echo.

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)
cd ..

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo ✅ Installation complete!
echo.
echo 🚀 Starting services...
echo.
echo    Backend:  http://localhost:5000
echo    Frontend: http://localhost:3000
echo.
echo Opening 2 terminal windows...
echo.

REM Start backend in new window
start "Food Waste Planner - Backend API" cmd /k "cd backend && npm start"

REM Wait a moment for backend to start
timeout /t 2 /nobreak

REM Start frontend in new window
start "Food Waste Planner - Frontend UI" cmd /k "cd frontend && python -m http.server 3000"

echo.
echo ✅ Services are starting...
echo    - Backend will be available at: http://localhost:5000/api/health
echo    - Frontend will open at: http://localhost:3000
echo.
echo Press Ctrl+C in either terminal to stop the service.
echo.
pause
