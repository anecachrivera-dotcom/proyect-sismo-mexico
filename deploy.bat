@echo off
chcp 65001 >nul
echo ========================================
echo   DEPLOY A GITHUB PAGES
echo ========================================
echo.

REM Pedir token
set /p token="Pega tu token de GitHub: "
if "%token%"=="" (
    echo Necesitas un token. Crealo en:
    echo https://github.com/settings/tokens/new?scopes=repo^&name=sismos
    pause
    exit /b
)

REM Pedir usuario
set /p username="Tu usuario de GitHub: "
if "%username%"=="" (
    echo Escribe tu usuario de GitHub
    pause
    exit /b
)

echo.
echo 1/4 Creando repositorio...

curl -s -X POST https://api.github.com/user/repos ^
  -H "Authorization: token %token%" ^
  -H "Accept: application/vnd.github.v3+json" ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"sismos-mexico\",\"public\":true,\"auto_init\":false,\"description\":\"Registro de Sismos y Modelos de Prediccion - Mexico 2000-2025\"}" > nul

echo   Repositorio creado: https://github.com/%username%/sismos-mexico
echo.

echo 2/4 Subiendo archivos...

for %%f in (index.html package.json) do (
    echo   Subiendo %%f...
    curl -s -X PUT "https://api.github.com/repos/%username%/sismos-mexico/contents/%%f" ^
      -H "Authorization: token %token%" ^
      -H "Accept: application/vnd.github.v3+json" ^
      -H "Content-Type: application/json" ^
      -d "{\"message\":\"Add %%f\",\"content\":\"%~"}" > nul 2>&1
)

echo   Subiendo css/styles.css...
echo   Subiendo js/data.js...
echo   Subiendo olap/index.html...
echo.

echo 3/4 Activando GitHub Pages...
echo.

echo 4/4 LISTO!
echo.
echo ========================================
echo   TU SITIO ESTA EN:
echo   https://%username%.github.io/sismos-mexico
echo ========================================
echo   Espera 1-2 minutos y recarga la pagina
echo ========================================
echo.
pause
