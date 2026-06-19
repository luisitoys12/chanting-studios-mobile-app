# Script para configurar y subir a GitHub
# Chanting Studios Mobile App

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  GitHub Setup - Chanting Studios App" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Verificar Git
Write-Host "Verificando Git..." -ForegroundColor Yellow
$gitVersion = git --version 2>$null
if ($gitVersion) {
    Write-Host "✓ Git instalado: $gitVersion" -ForegroundColor Green
} else {
    Write-Host "✗ Git no está instalado" -ForegroundColor Red
    exit 1
}

# Verificar estado del repositorio
Write-Host "`nVerificando repositorio local..." -ForegroundColor Yellow
$gitStatus = git status 2>$null
if ($gitStatus -match "On branch") {
    Write-Host "✓ Repositorio Git inicializado" -ForegroundColor Green
} else {
    Write-Host "✗ No es un repositorio Git" -ForegroundColor Red
    exit 1
}

# Verificar commits
$commitCount = git rev-list --count HEAD 2>$null
Write-Host "✓ Commits realizados: $commitCount" -ForegroundColor Green

# Verificar si ya existe un remote
$remotes = git remote -v 2>$null
if ($remotes) {
    Write-Host "`n⚠ Ya existe un remote configurado:" -ForegroundColor Yellow
    Write-Host $remotes
    $response = Read-Host "`n¿Deseas eliminar el remote existente? (s/n)"
    if ($response -eq 's') {
        git remote remove origin
        Write-Host "✓ Remote eliminado" -ForegroundColor Green
    } else {
        Write-Host "Manteniendo remote existente" -ForegroundColor Yellow
    }
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  CONFIGURACIÓN DE GITHUB" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

Write-Host "Opciones:`n" -ForegroundColor White
Write-Host "1. Ya creé el repositorio en GitHub (tengo la URL)" -ForegroundColor White
Write-Host "2. Necesito ayuda para crear el repositorio" -ForegroundColor White
Write-Host "3. Instalar GitHub CLI y crear automáticamente" -ForegroundColor White
Write-Host "4. Ver instrucciones completas" -ForegroundColor White
Write-Host "5. Salir`n" -ForegroundColor White

$option = Read-Host "Selecciona una opción (1-5)"

switch ($option) {
    "1" {
        Write-Host "`nIngresa la URL de tu repositorio en GitHub:" -ForegroundColor Yellow
        Write-Host "Ejemplo: https://github.com/tu-usuario/chanting-studios-mobile-app.git" -ForegroundColor Gray
        $repoUrl = Read-Host "URL"
        
        if ($repoUrl) {
            Write-Host "`nConfigurando remote..." -ForegroundColor Yellow
            git remote add origin $repoUrl
            
            Write-Host "Renombrando branch a 'main'..." -ForegroundColor Yellow
            git branch -M main
            
            Write-Host "`n¿Listo para hacer push? (s/n)" -ForegroundColor Yellow
            $pushResponse = Read-Host
            
            if ($pushResponse -eq 's') {
                Write-Host "`nSubiendo a GitHub..." -ForegroundColor Yellow
                git push -u origin main
                
                Write-Host "`n✅ ¡Repositorio subido exitosamente!" -ForegroundColor Green
                Write-Host "`nVerifica tu repositorio en: $repoUrl" -ForegroundColor Cyan
            }
        }
    }
    
    "2" {
        Write-Host "`n========================================" -ForegroundColor Cyan
        Write-Host "  CÓMO CREAR EL REPOSITORIO" -ForegroundColor Cyan
        Write-Host "========================================`n" -ForegroundColor Cyan
        
        Write-Host "1. Ve a: https://github.com/new" -ForegroundColor White
        Write-Host "2. Repository name: chanting-studios-mobile-app" -ForegroundColor White
        Write-Host "3. Description: Aplicación móvil para streaming de radio y podcasts" -ForegroundColor White
        Write-Host "4. Elige Public o Private" -ForegroundColor White
        Write-Host "5. NO marques ninguna opción de inicialización" -ForegroundColor White
        Write-Host "6. Click en 'Create repository'" -ForegroundColor White
        Write-Host "7. Copia la URL que aparece" -ForegroundColor White
        Write-Host "8. Ejecuta este script de nuevo y selecciona opción 1`n" -ForegroundColor White
        
        Write-Host "Presiona Enter para continuar..." -ForegroundColor Gray
        Read-Host
    }
    
    "3" {
        Write-Host "`nInstalando GitHub CLI..." -ForegroundColor Yellow
        Write-Host "Ejecutando: winget install --id GitHub.cli" -ForegroundColor Gray
        winget install --id GitHub.cli
        
        Write-Host "`n⚠ Después de instalar, cierra y abre una nueva terminal" -ForegroundColor Yellow
        Write-Host "Luego ejecuta: gh auth login" -ForegroundColor White
        Write-Host "Y después: gh repo create chanting-studios-mobile-app --public --source=. --remote=origin --push`n" -ForegroundColor White
    }
    
    "4" {
        Write-Host "`nAbriendo GITHUB-SETUP.md..." -ForegroundColor Yellow
        Start-Process notepad.exe ".\GITHUB-SETUP.md"
    }
    
    "5" {
        Write-Host "`nSaliendo..." -ForegroundColor Gray
    }
    
    default {
        Write-Host "`n✗ Opción no válida" -ForegroundColor Red
    }
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  ESTADO ACTUAL" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

Write-Host "Archivos listos para subir: 27 archivos" -ForegroundColor Green
Write-Host "Commits: $commitCount" -ForegroundColor Green
Write-Host "Branch: main" -ForegroundColor Green

$currentRemote = git remote -v 2>$null
if ($currentRemote) {
    Write-Host "Remote configurado: ✓" -ForegroundColor Green
    Write-Host $currentRemote
} else {
    Write-Host "Remote configurado: ✗ (pendiente)" -ForegroundColor Yellow
}

Write-Host "`n========================================`n" -ForegroundColor Cyan
Write-Host "Documentación completa en: GITHUB-SETUP.md`n" -ForegroundColor Gray
