# Backend - ProjectFlow API

API REST développée avec Node.js, Express.js et MongoDB.

## Installation

```bash
npm install
```

## Configuration

Créez un fichier `.env` à la racine du dossier `backend/` :

```env
MONGO_URI=mongodb://127.0.0.1:27017/projectflow
PORT=5000
JWT_SECRET=your_super_secret_jwt_key
JWT_REFRESH_SECRET=your_super_secret_refresh_token_key
FRONTEND_URL=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key_here
```

## Démarrage

```bash
# Mode développement (avec nodemon)
npm run dev

# Mode production
npm start
```

## Structure

- `models/` - Modèles Mongoose (User, Profile, Project, Task, Comment, Category)
- `controllers/` - Logique métier
- `routes/` - Définition des routes API
- `middleware/` - Middleware (authentification, validation)
- `config/` - Configuration

## Relations de Base de Données

- **1-to-1** : User ↔ Profile
- **1-to-Many** : User → Projects, Project → Tasks, Task → Comments
- **Many-to-Many** : Project ↔ Category, Project ↔ User (collaborators)



