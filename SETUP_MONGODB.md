# Configuration MongoDB pour ProjectFlow

## Option 1 : MongoDB Local (Recommandé pour le développement)

### Windows

1. **Installer MongoDB Community Server**
   - Téléchargez depuis : https://www.mongodb.com/try/download/community
   - Installez avec les options par défaut

2. **Démarrer MongoDB**
   ```powershell
   # En tant qu'administrateur
   net start MongoDB
   ```

3. **Vérifier la connexion**
   - MongoDB devrait être accessible sur `mongodb://127.0.0.1:27017`

### Alternative : MongoDB via Docker
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Option 2 : MongoDB Atlas (Cloud - Gratuit)

1. **Créer un compte**
   - Allez sur https://www.mongodb.com/cloud/atlas/register
   - Créez un compte gratuit

2. **Créer un cluster**
   - Choisissez le plan gratuit (M0)
   - Sélectionnez une région proche
   - Créez le cluster

3. **Configurer l'accès**
   - Database Access : Créez un utilisateur avec mot de passe
   - Network Access : Ajoutez `0.0.0.0/0` pour autoriser toutes les IPs (ou votre IP)

4. **Obtenir l'URI de connexion**
   - Cliquez sur "Connect" → "Connect your application"
   - Copiez l'URI (format : `mongodb+srv://username:password@cluster.mongodb.net/`)
   - Remplacez `<password>` par votre mot de passe

5. **Configurer dans le projet**
   - Créez/modifiez `backend/.env` :
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/projectflow?retryWrites=true&w=majority
   ```

## Vérification

Une fois MongoDB configuré, redémarrez le serveur :
```bash
npm start
```

Vous devriez voir : `MongoDB connecté ✅`



