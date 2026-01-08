# ============================================
# Script de redémarrage pour ProjectFlow
# ============================================

Write-Host ""
Write-Host "🔄 Redémarrage de ProjectFlow..." -ForegroundColor Cyan
Write-Host ""

# Étape 1: Arrêter les processus Node.js
Write-Host "⏹️  Arrêt des processus Node.js en cours..." -ForegroundColor Yellow
$nodeProcesses = Get-Process node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    $nodeProcesses | Stop-Process -Force
    Write-Host "   ✅ Processus arrêtés" -ForegroundColor Green
    Start-Sleep -Seconds 2
} else {
    Write-Host "   ℹ️  Aucun processus Node.js trouvé" -ForegroundColor Gray
}

# Étape 2: Vérifier la configuration
Write-Host ""
Write-Host "🔍 Vérification de la configuration..." -ForegroundColor Yellow
$envFile = "backend\.env"
if (Test-Path $envFile) {
    $content = Get-Content $envFile -Raw
    if ($content -match "JWT_SECRET=\S+" -and $content -match "JWT_REFRESH_SECRET=\S+") {
        Write-Host "   ✅ Configuration JWT OK" -ForegroundColor Green
    } else {
        Write-Host "   ❌ Configuration JWT incomplète" -ForegroundColor Red
        exit 1
    }
    
    if ($content -match "GEMINI_API_KEY=\S+") {
        Write-Host "   ✅ Clé API Gemini configurée" -ForegroundColor Green
    } else {
        Write-Host "   ⚠️  Clé API Gemini non configurée (optionnel)" -ForegroundColor Yellow
    }
} else {
    Write-Host "   ❌ Fichier .env introuvable" -ForegroundColor Red
    exit 1
}

# Étape 3: Vérifier MongoDB
Write-Host ""
Write-Host "🔍 Vérification de MongoDB..." -ForegroundColor Yellow
$mongo = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
if ($mongo -and $mongo.Status -eq "Running") {
    Write-Host "   ✅ MongoDB est en cours d'exécution" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  MongoDB n'est pas démarré" -ForegroundColor Yellow
    Write-Host "      Pour démarrer: net start MongoDB (en tant qu'admin)" -ForegroundColor Gray
}

# Étape 4: Démarrer le serveur
Write-Host ""
Write-Host "🚀 Démarrage du serveur..." -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "   Backend:  http://localhost:5000" -ForegroundColor White
Write-Host ""
Write-Host "   Appuyez sur Ctrl+C pour arrêter" -ForegroundColor Gray
Write-Host ""

# Démarrer
npm start

