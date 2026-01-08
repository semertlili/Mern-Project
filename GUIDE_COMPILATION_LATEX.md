# Guide de Compilation du Rapport LaTeX

## 📄 Fichier du Rapport

Le rapport LaTeX se trouve dans : `rapport_projectflow.tex`

## 🔧 Prérequis

Pour compiler le rapport LaTeX, vous devez avoir installé :

1. **LaTeX Distribution** :
   - **Windows** : [MiKTeX](https://miktex.org/download) ou [TeX Live](https://www.tug.org/texlive/)
   - **macOS** : [MacTeX](https://www.tug.org/mactex/)
   - **Linux** : `sudo apt-get install texlive-full` (Ubuntu/Debian)

2. **Éditeur LaTeX** (optionnel mais recommandé) :
   - [TeXstudio](https://www.texstudio.org/)
   - [Overleaf](https://www.overleaf.com/) (en ligne)
   - [VS Code](https://code.visualstudio.com/) avec extension LaTeX Workshop

## 📝 Compilation

### Option 1 : Compilation Manuelle (Ligne de Commande)

#### Windows (PowerShell)
```powershell
# Naviguer vers le dossier du projet
cd C:\Users\tlili\projet-mern-gestion-projets

# Compiler le document
pdflatex rapport_projectflow.tex
pdflatex rapport_projectflow.tex  # Deuxième compilation pour les références
```

#### macOS / Linux
```bash
# Naviguer vers le dossier du projet
cd ~/projet-mern-gestion-projets

# Compiler le document
pdflatex rapport_projectflow.tex
pdflatex rapport_projectflow.tex  # Deuxième compilation pour les références
```

### Option 2 : Utiliser un Éditeur LaTeX

1. **TeXstudio** :
   - Ouvrir `rapport_projectflow.tex`
   - Cliquer sur "Build & View" (F5)

2. **Overleaf** (En ligne) :
   - Créer un nouveau projet
   - Uploader `rapport_projectflow.tex`
   - Cliquer sur "Recompile"

3. **VS Code** :
   - Installer l'extension "LaTeX Workshop"
   - Ouvrir `rapport_projectflow.tex`
   - Utiliser Ctrl+Alt+B pour compiler

### Option 3 : Script de Compilation Automatique

#### Windows (PowerShell)
Créer un fichier `compile.ps1` :
```powershell
# Compiler le rapport LaTeX
pdflatex -interaction=nonstopmode rapport_projectflow.tex
pdflatex -interaction=nonstopmode rapport_projectflow.tex

# Nettoyer les fichiers temporaires
Remove-Item *.aux, *.log, *.out, *.toc -ErrorAction SilentlyContinue

Write-Host "Compilation terminée ! Ouvrez rapport_projectflow.pdf"
```

Exécuter :
```powershell
powershell -ExecutionPolicy Bypass -File compile.ps1
```

#### macOS / Linux
Créer un fichier `compile.sh` :
```bash
#!/bin/bash
# Compiler le rapport LaTeX
pdflatex -interaction=nonstopmode rapport_projectflow.tex
pdflatex -interaction=nonstopmode rapport_projectflow.tex

# Nettoyer les fichiers temporaires
rm -f *.aux *.log *.out *.toc

echo "Compilation terminée ! Ouvrez rapport_projectflow.pdf"
```

Rendre exécutable et exécuter :
```bash
chmod +x compile.sh
./compile.sh
```

## 📦 Packages LaTeX Requis

Le document utilise les packages suivants (généralement inclus dans les distributions LaTeX complètes) :

- `inputenc` (utf8)
- `babel` (french)
- `fontenc` (T1)
- `geometry`
- `graphicx`
- `hyperref`
- `listings`
- `xcolor`
- `amsmath`, `amsfonts`, `amssymb`
- `fancyhdr`
- `titlesec`
- `enumitem`
- `float`
- `array`
- `longtable`
- `booktabs`

Si un package manque, votre distribution LaTeX devrait l'installer automatiquement.

## 📄 Résultat

Après compilation, vous obtiendrez :
- `rapport_projectflow.pdf` : Le rapport final en PDF

## 🔍 Dépannage

### Erreur "Package not found"
```bash
# MiKTeX (Windows)
miktex-package-manager

# TeX Live
tlmgr install <package-name>
```

### Erreur de compilation
- Vérifiez que tous les packages sont installés
- Assurez-vous d'utiliser une distribution LaTeX complète
- Compilez deux fois pour résoudre les références croisées

### Fichiers temporaires
Les fichiers suivants sont générés lors de la compilation :
- `.aux` : Fichier auxiliaire
- `.log` : Fichier de log
- `.out` : Fichier pour les liens hypertexte
- `.toc` : Table des matières

Vous pouvez les supprimer après compilation.

## 💡 Astuces

1. **Compilation rapide** : Utilisez `pdflatex -interaction=nonstopmode` pour éviter les pauses
2. **Vérification** : Compilez toujours deux fois pour les références croisées
3. **Nettoyage** : Supprimez les fichiers temporaires après compilation
4. **Version en ligne** : Utilisez Overleaf pour éviter les problèmes d'installation

## 📚 Ressources

- [LaTeX Documentation](https://www.latex-project.org/help/documentation/)
- [Overleaf Learn](https://www.overleaf.com/learn)
- [TeX Stack Exchange](https://tex.stackexchange.com/)

---

**Bon courage pour la compilation ! 🚀**

