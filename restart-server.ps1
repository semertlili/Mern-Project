# Script PowerShell pour redémarrer le serveur ProjectFlow

Write-Host "🛑 Arrêt des processus Node.js..." -ForegroundColor Yellow

# Arrêter tous les processus Node.js liés au projet
Get-Process node -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "*projet-mern-gestion-projets*" } | Stop-Process -Force -ErrorAction SilentlyContinue

# Attendre un peu
Start-Sleep -Seconds 2

Write-Host "✅ Processus arrêtés" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Démarrage du serveur..." -ForegroundColor Cyan
Write-Host ""

# Démarrer le serveur
npm start

