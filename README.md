# ProjectFlow - Application de Gestion de Projets MERN

Application web complète de gestion de projets développée avec le stack MERN (MongoDB, Express.js, React, Node.js) selon les spécifications du cahier des charges.

## 🚀 Fonctionnalités

### Backend
- ✅ **5 Entités** avec relations complètes :
  - **User** : Utilisateurs de l'application
  - **Profile** : Profil utilisateur (relation 1-to-1 avec User)
  - **Project** : Projets de gestion
  - **Task** : Tâches associées aux projets
  - **Comment** : Commentaires sur les tâches
  - **Category** : Catégories pour organiser les projets (relation Many-to-Many)

- ✅ **Relations de base de données** :
  - **1-to-1** : User ↔ Profile
  - **1-to-Many** : User → Projects, Project → Tasks, Task → Comments
  - **Many-to-Many** : Project ↔ Category, Project ↔ User (collaborators)

- ✅ **API REST complète** avec CRUD pour toutes les entités
- ✅ **Authentification JWT** avec refresh tokens
- ✅ **Sécurité** : bcrypt pour les mots de passe, validation des données, CORS configuré
- ✅ **Intégration IA** avec Gemini API :
  - Génération automatique de descriptions de projets
  - Suggestions de tâches intelligentes
  - Analyse de sentiment et progression des projets
  - Recommandations personnalisées

### Frontend
- ✅ **Interface moderne et responsive** avec design glassmorphism
- ✅ **Pages** : Login, Register, Dashboard, Profile
- ✅ **Fonctionnalités** :
  - Gestion complète des projets (CRUD)
  - Gestion des tâches avec statuts et priorités
  - Système de commentaires
  - Profil utilisateur avec compétences
  - Intégration des fonctionnalités IA
  - Refresh token automatique

## 📋 Prérequis

- Node.js (v16 ou supérieur)
- MongoDB (local ou Atlas)
- Clé API Gemini (optionnel, pour les fonctionnalités IA)

## 🛠️ Installation

### 1. Cloner le projet

```bash
git clone <repository-url>
cd projet-mern-gestion-projets
```

### 2. Installer les dépendances

```bash
# Installer toutes les dépendances (backend + frontend)
npm run install:all

# Ou individuellement :
cd backend && npm install
cd ../frontend && npm install
```

### 3. Configuration Backend

Créer un fichier `.env` dans le dossier `backend/` :

```env
MONGO_URI=mongodb://127.0.0.1:27017/projectflow
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_REFRESH_SECRET=your_super_secret_refresh_token_key_change_this_in_production
FRONTEND_URL=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key_here
```

**Note** : Pour obtenir une clé API Gemini :
1. Allez sur [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Créez une nouvelle clé API
3. Ajoutez-la dans le fichier `.env`

### 4. Démarrer l'application

```bash
# Démarrer backend et frontend ensemble
npm start

# Ou individuellement :
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

L'application sera accessible sur :
- Frontend : http://localhost:5173
- Backend API : http://localhost:5000

## 📁 Structure du Projet

```
projet-mern-gestion-projets/
├── backend/
│   ├── config/          # Configuration
│   ├── controllers/      # Contrôleurs (auth, project, task, comment, profile, category, ai)
│   ├── models/           # Modèles Mongoose (User, Profile, Project, Task, Comment, Category)
│   ├── routes/           # Routes API
│   ├── middleware/       # Middleware (auth, validation)
│   ├── server.js         # Point d'entrée du serveur
│   ├── package.json
│   └── .env.example      # Exemple de variables d'environnement
├── frontend/
│   ├── src/
│   │   ├── components/   # Composants React
│   │   ├── pages/        # Pages de l'application
│   │   ├── services/     # Services API
│   │   ├── App.jsx       # Composant principal
│   │   └── index.css     # Styles globaux
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🔐 Endpoints API

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `POST /api/auth/logout` - Déconnexion
- `POST /api/auth/refresh` - Rafraîchir le token
- `GET /api/auth/me` - Utilisateur actuel

### Projets
- `GET /api/projects` - Liste des projets
- `POST /api/projects` - Créer un projet
- `GET /api/projects/:id` - Détails d'un projet
- `PUT /api/projects/:id` - Modifier un projet
- `DELETE /api/projects/:id` - Supprimer un projet

### Tâches
- `GET /api/tasks/:projectId` - Tâches d'un projet
- `POST /api/tasks` - Créer une tâche
- `PUT /api/tasks/:id` - Modifier une tâche
- `DELETE /api/tasks/:id` - Supprimer une tâche

### Commentaires
- `GET /api/comments/:taskId` - Commentaires d'une tâche
- `POST /api/comments` - Ajouter un commentaire
- `PUT /api/comments/:id` - Modifier un commentaire
- `DELETE /api/comments/:id` - Supprimer un commentaire

### Profil
- `GET /api/profile/me` - Profil actuel
- `PUT /api/profile/me` - Modifier le profil
- `GET /api/profile/:userId` - Profil d'un utilisateur

### Catégories
- `GET /api/categories` - Liste des catégories
- `POST /api/categories` - Créer une catégorie
- `GET /api/categories/:id` - Détails d'une catégorie
- `PUT /api/categories/:id` - Modifier une catégorie
- `DELETE /api/categories/:id` - Supprimer une catégorie
- `POST /api/categories/:id/projects` - Ajouter catégorie à un projet

### IA (Gemini)
- `POST /api/ai/generate-description` - Générer description de projet
- `GET /api/ai/projects/:projectId/task-suggestions` - Suggestions de tâches
- `GET /api/ai/projects/:projectId/analyze` - Analyser un projet
- `GET /api/ai/recommendations` - Recommandations personnalisées

## 🎨 Technologies Utilisées

### Backend
- **Node.js** + **Express.js** - Serveur API
- **MongoDB** + **Mongoose** - Base de données
- **JWT** - Authentification
- **bcryptjs** - Hashage des mots de passe
- **express-validator** - Validation des données
- **@google/generative-ai** - Intégration Gemini AI

### Frontend
- **React** - Bibliothèque UI
- **React Router** - Navigation
- **Axios** - Client HTTP
- **Vite** - Build tool

## 📝 Notes

- Toutes les routes (sauf auth) nécessitent une authentification JWT
- Le refresh token est géré automatiquement par le frontend
- Les fonctionnalités IA nécessitent une clé API Gemini valide
- Le projet respecte toutes les spécifications du cahier des charges

## 👥 Auteurs

Développé dans le cadre du projet final MERN - Ecole Polytechnique Sousse

## 📄 Licence

ISC
