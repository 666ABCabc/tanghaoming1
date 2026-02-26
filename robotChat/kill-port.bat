@echo off
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3001 ^| findstr LISTENING') do (
    echo Killing PID %%a
    taskkill /f /pid %%a
)
echo Done.
