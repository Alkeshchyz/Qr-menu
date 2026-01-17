@echo off
REM Quick Start Script for QR Menu System (Windows)

echo.
echo 4️  Royal Cafe QR Menu System - Quick Start
echo ==========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo X Python is not installed. Please install Python 3.7+ first.
    pause
    exit /b 1
)

echo + Python found
echo.

REM Navigate to backend
cd backend

REM Check if virtual environment exists
if not exist "venv" (
    echo + Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo 4 Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo + Installing dependencies...
pip install -r requirements.txt

REM Run Flask server
echo.
echo + Setup complete!
echo.
echo 🚀 Starting Flask server...
echo API will be available at: http://127.0.0.1:5000
echo.
echo Next steps:
echo 1. Open http://127.0.0.1:5000 in your browser (or open index.html)
echo 2. Admin: http://127.0.0.1:5000/admin/login.html
echo 3. Press CTRL+C to stop the server
echo.

python app.py

pause
