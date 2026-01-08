// 1️⃣ Import des modules
const authRoutes = require("./routes/auth");
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const cors = require("cors");
const projectRoutes = require("./routes/project");
const taskRoutes = require("./routes/task");
const commentRoutes = require("./routes/comment");
const profileRoutes = require("./routes/profile");
const categoryRoutes = require("./routes/category");
const aiRoutes = require("./routes/ai");

// 2️⃣ Charger les variables d'environnement
dotenv.config({ path: path.join(__dirname, '.env') });

// 3️⃣ Créer l'application Express
const app = express();

// 4️⃣ Middleware pour lire JSON et gérer CORS
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));

// Register routes after middleware
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/ai", aiRoutes);

// 5️⃣ Route de test
app.get("/", (req, res) => {
  res.send("API ProjectFlow en marche 🚀");
});

// 6️⃣ Connexion à MongoDB
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/projectflow";
console.log("Using MongoDB URI:", mongoUri);

mongoose.connect(mongoUri, {
  serverSelectionTimeoutMS: 5000, // Timeout après 5s au lieu de 30s
})
  .then(() => {
    console.log("MongoDB connecté ✅");
  })
  .catch((err) => {
    console.error("❌ Erreur MongoDB :", err.message);
    console.error("\n💡 Solutions possibles :");
    console.error("   1. Démarrer MongoDB localement : net start MongoDB (Windows, en tant qu'admin)");
    console.error("   2. Utiliser MongoDB Atlas : Configurez MONGO_URI dans .env");
    console.error("   3. Vérifier que MongoDB est installé et en cours d'exécution");
    console.error("\n⚠️  L'application continuera mais les opérations de base de données échoueront.\n");
  });

// 7️⃣ Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
