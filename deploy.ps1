# ============================================
# DEPLOY A GITHUB PAGES - POWERSHELL
# ============================================
# Ejecuta: .\deploy.ps1
# ============================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DEPLOY A GITHUB PAGES" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Pedir token
$token = Read-Host "Pega tu token de GitHub"
if (-not $token) {
    Write-Host "Necesitas un token. Crealo en:" -ForegroundColor Red
    Write-Host "https://github.com/settings/tokens/new?scopes=repo&name=sismos" -ForegroundColor Yellow
    exit
}

# Pedir usuario
$username = Read-Host "Tu usuario de GitHub"
if (-not $username) {
    Write-Host "Escribe tu usuario de GitHub" -ForegroundColor Red
    exit
}

$repo = "sismos-mexico"
$base = Split-Path -Parent $MyInvocation.MyCommand.Path

$headers = @{
    "Authorization" = "token $token"
    "Accept" = "application/vnd.github.v3+json"
    "User-Agent" = "PowerShell"
}

# 1. Crear repositorio
Write-Host ""
Write-Host "1/4 Creando repositorio..." -ForegroundColor Yellow
$body = @{
    name = $repo
    public = $true
    auto_init = $false
    description = "Registro de Sismos y Modelos de Prediccion - Mexico 2000-2025"
} | ConvertTo-Json

try {
    $r = Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $headers -Body $body -ContentType "application/json"
    Write-Host "  Repositorio: https://github.com/$username/$repo" -ForegroundColor Green
} catch {
    Write-Host "  ERROR: $($_.Exception.Message)" -ForegroundColor Red
    exit
}

# 2. Subir archivos
Write-Host ""
Write-Host "2/4 Subiendo archivos..." -ForegroundColor Yellow

$files = @(
    @{ local = "index.html"; remote = "index.html" },
    @{ local = "package.json"; remote = "package.json" },
    @{ local = "css\styles.css"; remote = "css/styles.css" },
    @{ local = "js\data.js"; remote = "js/data.js" },
    @{ local = "olap\index.html"; remote = "olap/index.html" }
)

foreach ($f in $files) {
    $localPath = Join-Path $base $f.local
    if (Test-Path $localPath) {
        $content = [Convert]::ToBase64String([IO.File]::ReadAllBytes($localPath))
        $body = @{
            message = "Add $($f.remote)"
            content = $content
        } | ConvertTo-Json

        try {
            Invoke-RestMethod -Uri "https://api.github.com/repos/$username/$repo/contents/$($f.remote)" -Method Put -Headers $headers -Body $body -ContentType "application/json" | Out-Null
            Write-Host "  [OK] $($f.remote)" -ForegroundColor Green
        } catch {
            Write-Host "  [FAIL] $($f.remote)" -ForegroundColor Red
        }
    }
}

# 3. Activar GitHub Pages
Write-Host ""
Write-Host "3/4 Activando GitHub Pages..." -ForegroundColor Yellow
$body = @{
    source = @{
        branch = "main"
        path = "/"
    }
} | ConvertTo-Json

try {
    Invoke-RestMethod -Uri "https://api.github.com/repos/$username/$repo/pages" -Method Put -Headers $headers -Body $body -ContentType "application/json" | Out-Null
    Write-Host "  GitHub Pages activado" -ForegroundColor Green
} catch {
    Write-Host "  Pages se activa automaticamente, espera 2 minutos" -ForegroundColor Yellow
}

# 4. Listo
Write-Host ""
Write-Host "4/4 LISTO!" -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  TU SITIO ESTA EN:" -ForegroundColor Cyan
Write-Host "  https://$username.github.io/$repo" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Espera 1-2 minutos y recarga la pagina" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
