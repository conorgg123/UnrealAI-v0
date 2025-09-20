@echo off
echo Starting AI Unreal Tech IDE...

REM Start backend in new window
start "Backend" cmd /k "cd backend && conda run -n ue5-ide uvicorn main:app --reload --host 0.0.0.0 --port 8000"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend in new window
start "Frontend" cmd /k "cd AIUnrealTechStart && npm run dev"

echo IDE started! Backend on port 8000, Frontend on port 5173.
echo Open http://localhost:5173 in browser.