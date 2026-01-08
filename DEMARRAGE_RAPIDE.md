# 🚀 Guide de Démarrage Rapide - ProjectFlow

## ✅ Vérifications avant de démarrer

### 1. MongoDB doit être en cours d'exécution
```powershell
# Vérifier si MongoDB est actif
# Si non, démarrer MongoDB (Windows) :
net start MongoDB
```

### 2. Configuration `.env` vérifiée
Le fichier `backend/.env` doit contenir :
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/projectflow
JWT_SECRET=supersecretkey
JWT_REFRESH_SECRET=supersecretrefreshkey
GEMINI_API_KEY=  (optionnel - pour les fonctionnalités IA)
```

---

## 🎯 Démarrer l'application

### Option 1 : Démarrer tout (Backend + Frontend)
```powershell
npm start
```

### Option 2 : Démarrer séparément

**Terminal 1 - Backend :**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend :**
```powershell
cd frontend
npm run dev
```

---

## 🌐 Accès à l'application

- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:5000

---

## 🔐 Première utilisation

1. **Créer un compte** : Cliquez sur "S'inscrire"
2. **Se connecter** : Utilisez vos identifiants
3. **Accéder au Dashboard** : Vous serez redirigé automatiquement

---

## ✨ Tester les fonctionnalités IA (optionnel)

1. **Obtenir une clé API Gemini** :
   - Allez sur : https://makersuite.google.com/app/apikey
   - Créez une clé API (gratuite)
   
2. **Ajouter la clé dans `.env`** :
   ```
   GEMINI_API_KEY=votre_cle_api_ici
   ```

3. **Redémarrer le serveur**

4. **Tester** :
   - Créez un projet → Cliquez sur "✨ IA" pour générer une description
   - Ouvrez un projet → Cliquez sur "✨ Suggestions IA" pour des tâches
   - Cliquez sur "✨ Analyser (IA)" pour analyser un projet

---

## ⚠️ Problèmes courants

### Erreur "secretOrPrivateKey must have a value"
✅ **Résolu** : Les secrets JWT sont maintenant configurés. Redémarrez le serveur.

### Erreur MongoDB
- Vérifiez que MongoDB est démarré : `net start MongoDB`
- Ou utilisez MongoDB Atlas (changez `MONGO_URI` dans `.env`)

### Le bouton Dashboard ne fonctionne pas
✅ **Résolu** : La navigation a été améliorée. Si le problème persiste :
- Videz le cache du navigateur
- Vérifiez la console (F12) pour les erreurs

### Service IA non disponible
- Normal si `GEMINI_API_KEY` n'est pas configuré
- L'application fonctionne sans IA
- Pour activer l'IA, ajoutez votre clé API (voir section ci-dessus)

---

## 📚 Documentation

- **Guide IA complet** : Voir `GUIDE_IA.md`
- **README principal** : Voir `README.md`

---

## 🎉 C'est parti !

Votre application est prête. Bonne gestion de projets ! 🚀

