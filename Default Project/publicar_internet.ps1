$nodePath = "C:\Users\Idiomas\AppData\Local\Temp\opencode\node\node-v20.18.0-win-x64"
$npxPath = "$nodePath\node_modules\npm\bin\npx-cli.js"
$projectDir = "C:\Users\Idiomas\Documents\Default Project"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SITIO PUBLICADO EN INTERNET" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Iniciar servidor HTTP
Write-Host "Iniciando servidor..." -ForegroundColor Yellow
Start-Process -FilePath "py" -ArgumentList "-m http.server 8000" -WorkingDirectory $projectDir -WindowStyle Hidden

# Esperar
Start-Sleep -Seconds 2

# Iniciar tunel
Write-Host "Creando tunel publico..." -ForegroundColor Yellow
$proc = Start-Process -FilePath "$nodePath\node.exe" -ArgumentList $npxPath, "--yes", "localtunnel", "--port", "8000" -WorkingDirectory $projectDir -RedirectStandardOutput "$projectDir\tunnel_url.txt" -NoNewWindow -PassThru

Start-Sleep -Seconds 8

$url = Get-Content "$projectDir\tunnel_url.txt" -ErrorAction SilentlyContinue

if ($url) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  TU SITIO ESTA EN INTERNET:" -ForegroundColor Green
    Write-Host "  $url" -ForegroundColor White
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "  Sitio: $url/index.html" -ForegroundColor White
    Write-Host "  Cubo OLAP: $url/olap/index.html" -ForegroundColor White
    Write-Host ""
    Write-Host "  Comparte ese link con cualquiera!" -ForegroundColor Yellow
    Write-Host "  (Mientras esta ventana este abierta)" -ForegroundColor Yellow
    Write-Host "========================================" -ForegroundColor Green
} else {
    Write-Host "Error al crear el tunel" -ForegroundColor Red
}

Write-Host ""
Write-Host "Presiona Ctrl+C para apagar" -ForegroundColor DarkGray
Wait-Process -Id $proc.Id -ErrorAction SilentlyContinue
