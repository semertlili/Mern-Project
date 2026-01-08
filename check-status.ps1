# Script PowerShell pour vérifier le statut de l'application

Write-Host "📊 Vérification du statut de ProjectFlow" -ForegroundColor Cyan
Write-Host ""

# Vérifier MongoDB
Write-Host "🔍 Vérification MongoDB..." -ForegroundColor Yellow
$mongoService = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
if ($mongoService -and $mongoService.Status -eq "Running") {
    Write-Host "✅ MongoDB est en cours d'exécution" -ForegroundColor Green
} else {
    Write-Host "❌ MongoDB n'est pas en cours d'exécution" -ForegroundColor Red
    Write-Host "   Pour démarrer: net start MongoDB (en tant qu'administrateur)" -ForegroundColor Yellow
}
Write-Host ""

# Vérifier le fichier .env
Write-Host "🔍 Vérification de la configuration..." -ForegroundColor Yellow
$envPath = "backend\.env"
if (Test-Path $envPath) {
    Write-Host "✅ Fichier .env trouvé" -ForegroundColor Green
    
    $envContent = Get-Content $envPath -Raw
    $hasJwtSecret = $envContent -match "JWT_SECRET=" -and $envContent -notmatch "JWT_SECRET=$"
    $hasJwtRefresh = $envContent -match "JWT_REFRESH_SECRET=" -and $envContent -notmatch "JWT_REFRESH_SECRET=$"
    $hasGemini = $envContent -match "GEMINI_API_KEY=" -and $envContent -notmatch "GEMINI_API_KEY=$"
    
    if ($hasJwtSecret) {
        Write-Host "   ✅ JWT_SECRET configuré" -ForegroundColor Green
    } else {
        Write-Host "   ❌ JWT_SECRET manquant ou vide" -ForegroundColor Red
    }
    
    if ($hasJwtRefresh) {
        Write-Host "   ✅ JWT_REFRESH_SECRET configuré" -ForegroundColor Green
    } else {
        Write-Host "   ❌ JWT_REFRESH_SECRET manquant ou vide" -ForegroundColor Red
    }
    
    if ($hasGemini) {
        Write-Host "   ✅ GEMINI_API_KEY configuré" -ForegroundColor Green
    } else {
        Write-Host "   ⚠️  GEMINI_API_KEY non configuré (optionnel)" -ForegroundColor Yellow
    }
} else {
    Write-Host "❌ Fichier .env introuvable dans backend/" -ForegroundColor Red
}
Write-Host ""

# Vérifier les ports
Write-Host "🔍 Vérification des ports..." -ForegroundColor Yellow
$port5000 = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue
$port5173 = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue

if ($port5000) {
    Write-Host "✅ Port 5000 (Backend) est utilisé" -ForegroundColor Green
} else {
    Write-Host "⚠️  Port 5000 (Backend) n'est pas utilisé" -ForegroundColor Yellow
}

if ($port5173) {
    Write-Host "✅ Port 5173 (Frontend) est utilisé" -ForegroundColor Green
} else {
    Write-Host "⚠️  Port 5173 (Frontend) n'est pas utilisé" -ForegroundColor Yellow
}
Write-Host ""

Write-Host "📝 URLs de l'application:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "   Backend:  http://localhost:5000" -ForegroundColor White
Write-Host ""

