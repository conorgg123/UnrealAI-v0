# PowerShell script to run the AI Unreal Tech IDE
Write-Host "Starting AI Unreal Tech IDE..."

# Start backend
Write-Host "Starting Backend..."
Start-Process -WindowStyle Normal -WorkingDirectory "backend" -ArgumentList "conda", "run", "-n", "ue5-ide", "uvicorn", "main:app", "--reload", "--host", "0.0.0.0", "--port", "8000"

Start-Sleep -Seconds 5

# Start frontend
Write-Host "Starting Frontend..."
Start-Process -WindowStyle Normal -WorkingDirectory "AIUnrealTechStart" -ArgumentList "npm", "run", "dev"

Write-Host "IDE started! Backend on port 8000, Frontend on port 5173."
Write-Host "Open http://localhost:5173 in browser."