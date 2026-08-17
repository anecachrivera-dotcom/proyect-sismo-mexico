@echo off
chcp 65001 >nul
echo ========================================
echo   PUBLICANDO SITIO EN INTERNET...
echo ========================================
echo.

REM Iniciar servidor HTTP en background
start /min py -m http.server 8000

REM Esperar
timeout /t 2 >nul

REM Iniciar tunel
echo Creando URL publica...
echo.
echo ========================================
echo   ESPERA 10 SEGUNDOS...
echo ========================================
echo.

node "C:\Users\Idiomas\AppData\Local\Temp\opencode\node\node-v20.18.0-win-x64\node_modules\npm\bin\npx-cli.js" --yes localtunnel --port 8000

pause
