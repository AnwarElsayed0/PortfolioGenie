@echo off
setlocal
if not exist node_modules (
  echo Dependencies are missing. Please run npm install first.
  pause
  exit /b 1
)
start "Portfolio Genie API" cmd /k "npm run api"
start "Portfolio Genie Frontend" cmd /k "npm run dev"
echo Both services are starting in separate windows.
echo Open the local Vite address shown in the Frontend window.
