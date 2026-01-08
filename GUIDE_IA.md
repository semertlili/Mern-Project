# 🤖 Guide des Fonctionnalités IA dans ProjectFlow

## Vue d'ensemble

ProjectFlow intègre **Google Gemini AI** pour vous aider à gérer vos projets de manière plus intelligente et efficace. L'IA utilise le modèle **Gemini Pro** pour générer du contenu, analyser vos projets et vous fournir des recommandations personnalisées.

## 🎯 Fonctionnalités IA disponibles

### 1. ✨ Génération automatique de descriptions de projets
**Où :** Dashboard → Formulaire de création de projet

**Comment ça marche :**
- Entrez un titre pour votre projet
- Cliquez sur le bouton **"✨ IA"** à côté du champ description
- L'IA génère automatiquement une description professionnelle (150-200 mots) en français
- La description inclut les objectifs principaux et les bénéfices attendus

**Exemple d'utilisation :**
```
Titre : "Application mobile e-commerce"
→ L'IA génère une description complète avec objectifs, fonctionnalités, etc.
```

---

### 2. 🎯 Suggestions de tâches intelligentes
**Où :** Dashboard → Projet → "Voir les tâches" → Bouton "✨ Suggestions IA"

**Comment ça marche :**
- L'IA analyse le titre et la description de votre projet
- Génère automatiquement 5-8 tâches pertinentes avec :
  - Titre court et clair
  - Description brève (1-2 phrases)
  - Priorité suggérée (low, medium, high, urgent)
- Vous pouvez cliquer sur "Utiliser" pour chaque suggestion et l'ajouter directement

**Exemple :**
```
Projet : "Refonte du site web"
→ Suggestions IA :
  - Analyser les besoins utilisateurs (high)
  - Créer les maquettes (high)
  - Développer le frontend (medium)
  - Tests et validation (medium)
  ...
```

---

### 3. 📊 Analyse de sentiment et progression
**Où :** Dashboard → Projet → Bouton "✨ Analyser (IA)"

**Comment ça marche :**
- L'IA analyse l'état global de votre projet
- Examine les tâches, commentaires, statuts
- Fournit :
  - **Résumé** : État actuel du projet (1-2 phrases)
  - **Progression** : Pourcentage estimé de complétion
  - **Risques** : Problèmes potentiels identifiés
  - **Recommandations** : Actions pour améliorer le projet

**Exemple de résultat :**
```
Résumé : Le projet est en bonne voie avec 60% des tâches complétées...
Progression : 60%
Risques : 
  - Retard possible sur les tâches urgentes
  - Manque de communication sur certaines tâches
Recommandations :
  - Prioriser les tâches urgentes
  - Organiser une réunion d'équipe
```

---

### 4. 💡 Recommandations personnalisées
**Où :** Page Profil → Section "✨ Recommandations IA"

**Comment ça marche :**
- L'IA analyse tous vos projets (titres, statuts)
- Génère 3-5 recommandations personnalisées pour améliorer votre gestion
- Suggestions basées sur vos projets actuels

**Exemple :**
```
Recommandations :
- Priorisez les projets en cours avant de démarrer de nouveaux projets
- Répartissez équitablement les tâches entre les collaborateurs
- Communiquez régulièrement avec votre équipe sur les projets bloqués
```

---

## ⚙️ Configuration requise

### Obtenir une clé API Gemini (gratuite)

1. **Aller sur Google AI Studio**
   - Visitez : https://makersuite.google.com/app/apikey
   - Connectez-vous avec votre compte Google

2. **Créer une nouvelle clé API**
   - Cliquez sur "Create API Key"
   - Choisissez un projet Google Cloud (ou créez-en un)
   - Copiez la clé générée

3. **Ajouter la clé dans le projet**
   - Ouvrez le fichier `backend/.env`
   - Ajoutez ou modifiez la ligne :
     ```
     GEMINI_API_KEY=votre_cle_api_ici
     ```
   - Redémarrez le serveur backend

### ⚠️ Important

- **Sans clé API** : Les fonctionnalités IA ne seront pas disponibles, mais l'application fonctionnera normalement
- **Avec clé API** : Toutes les fonctionnalités IA seront actives
- La clé API est **gratuite** avec des limites généreuses pour un usage personnel

---

## 🔧 Utilisation sans clé API

Si vous n'avez pas de clé API Gemini, l'application fonctionne normalement :
- ✅ Création et gestion de projets
- ✅ Gestion des tâches
- ✅ Commentaires
- ✅ Profil utilisateur
- ❌ Les boutons IA afficheront "Service IA non disponible"

---

## 📝 Notes techniques

- **Modèle utilisé** : Gemini Pro (via @google/generative-ai)
- **Langue** : Français (toutes les réponses sont en français)
- **Sécurité** : La clé API est stockée dans `.env` et n'est jamais exposée au frontend
- **Performance** : Les requêtes IA prennent généralement 2-5 secondes

---

## 🚀 Démarrer avec l'IA

1. **Configurez votre clé API** (voir section Configuration)
2. **Redémarrez le serveur** : `npm start`
3. **Connectez-vous** à l'application
4. **Créez un projet** et testez le bouton "✨ IA" pour générer une description
5. **Explorez les autres fonctionnalités** IA dans les projets et le profil

---

## 💡 Conseils d'utilisation

- **Descriptions de projets** : Plus le titre est descriptif, meilleure sera la description générée
- **Suggestions de tâches** : L'IA fonctionne mieux avec des projets bien décrits
- **Analyse de projet** : Plus vous avez de tâches et commentaires, plus l'analyse est précise
- **Recommandations** : Créez plusieurs projets pour obtenir des recommandations plus pertinentes

---

**Besoin d'aide ?** Consultez la documentation de Google Gemini : https://ai.google.dev/docs

